"""Facturation: invoices (factures) and quotes (devis) for any product.
The browser builds the PDF (a few KB, compressed) and stores it here, next to the document's data."""
import base64
import re
from datetime import date, datetime, timezone
from decimal import Decimal
from typing import List, Literal, Optional
from fastapi import APIRouter, Depends, HTTPException
from fastapi.responses import Response
from pydantic import BaseModel, Field, field_validator
from ...core import sb, current_user, audit, paged, clean_date

router = APIRouter(prefix="/documents", tags=["documents"])
LIST_COLS = "id,kind,number,ref_number,doc_date,client_name,client_address,client_mf,client_phone,items,timbre,notes,total_ttc,sale_id,customer_id,pdf_size,created_at"
MAX_PDF = 400_000  # bytes: a normal document is 2-6 KB
TIMBRE = Decimal("1.000")


class Item(BaseModel):
    desc: str = Field(min_length=1, max_length=400)
    qty: int = Field(ge=1, le=9999)
    ttc: Decimal = Field(ge=0, le=100_000_000)  # unit price, TVA included

    @field_validator("desc", mode="before")
    @classmethod
    def tidy(cls, v):
        return str(v or "").strip()


class DocIn(BaseModel):
    kind: Literal["facture", "devis"]
    client_name: str = Field(min_length=1, max_length=200)
    client_address: Optional[str] = Field(None, max_length=400)
    client_mf: Optional[str] = Field(None, max_length=60)
    client_phone: Optional[str] = Field(None, max_length=60)
    items: List[Item] = Field(min_length=1, max_length=60)
    timbre: bool = False
    notes: Optional[str] = Field(None, max_length=1000)
    doc_date: Optional[date] = None
    sale_id: Optional[str] = None
    customer_id: Optional[str] = None

    @field_validator("client_name", "client_address", "client_mf", "client_phone", "notes", mode="before")
    @classmethod
    def blank(cls, v):
        return None if v is None else (str(v).strip() or None)


class PdfIn(BaseModel):
    pdf: str  # base64


def total_ttc(items, timbre):
    """Total TTC = sum of (quantity x unit price TTC) [+ timbre fiscal]. Prices are TTC: TVA is already inside."""
    t = sum((Decimal(str(i["ttc"])) * int(i["qty"]) for i in items), Decimal("0"))
    return (t + (TIMBRE if timbre else 0)).quantize(Decimal("0.001"))


def _doc(doc_id):
    r = sb.table("documents").select(LIST_COLS).eq("id", doc_id).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Document not found")
    return r[0]


@router.get("")
def list_docs(kind: Literal["facture", "devis", "avoir"] = "facture", q: Optional[str] = None, page: int = 1, page_size: int = 20,
              date_from: Optional[str] = None, date_to: Optional[str] = None, user=Depends(current_user)):
    qry = sb.table("documents").select(LIST_COLS, count="exact").eq("kind", kind).is_("deleted_at", "null").order("number", desc=True)
    if clean_date(date_from):
        qry = qry.gte("doc_date", date_from)
    if clean_date(date_to):
        qry = qry.lte("doc_date", date_to)
    q = (q or "").strip()
    if q:
        if not re.fullmatch(r"[\w .'-]{1,60}", q):
            raise HTTPException(400, "Invalid search")
        num = re.sub(r"^(T|DV|AV)-?", "", q, flags=re.I)
        qry = qry.or_(f"client_name.ilike.*{q}*,number.eq.{int(num)}") if num.isdigit() else qry.ilike("client_name", f"*{q}*")
    items, total, page, page_size = paged(qry, page, page_size)
    return {"items": items, "total": total, "page": page, "page_size": page_size}


@router.get("/by-sale/{sale_id}")
def by_sale(sale_id: str, user=Depends(current_user)):
    r = sb.table("documents").select(LIST_COLS).eq("sale_id", sale_id).eq("kind", "facture").execute().data
    if not r:
        raise HTTPException(404, "No invoice for this sale yet")
    return r[0]


@router.post("", status_code=201)
def create_doc(d: DocIn, user=Depends(current_user)):
    data = d.model_dump(mode="json", exclude={"doc_date"} if d.doc_date is None else set())
    data["items"] = [{"desc": i.desc, "qty": i.qty, "ttc": float(round(i.ttc, 3))} for i in d.items]
    number = None
    if d.sale_id:
        if d.kind != "facture":
            raise HTTPException(400, "A quote cannot be linked to a sale")
        sale = sb.table("sales").select("id,invoice_no").eq("id", d.sale_id).execute().data
        if not sale:
            raise HTTPException(404, "Sale not found")
        old = sb.table("documents").select(LIST_COLS).eq("sale_id", d.sale_id).eq("kind", "facture").execute().data
        if old:  # one invoice per sale: give back the one that exists
            return old[0]
        number = sale[0].get("invoice_no")
    if number is None:
        number = sb.rpc("next_doc_number", {"p_kind": d.kind}).execute().data
    data.update(number=number, total_ttc=str(total_ttc(data["items"], d.timbre)), created_by=user.id)
    data["customer_id"] = d.customer_id or upsert_customer(d)
    row = sb.table("documents").insert(data).execute().data[0]
    audit(user, f"{d.kind}.create", "document", row["id"], f"{d.kind} {number} {d.client_name}")
    row.pop("pdf", None)
    return row


def upsert_customer(d):
    """The customer file fills itself: an invoice or quote for a new client creates the customer; for a known one,
    empty fields (phone, address, MF) are completed."""
    try:
        name = d.client_name.strip()
        hit = sb.table("customers").select("*").ilike("name", name.replace("%", "\\%").replace("_", "\\_")).is_("deleted_at", "null").limit(1).execute().data
        info = {"phone": d.client_phone, "address": d.client_address, "mf": d.client_mf}
        if hit:
            fill = {k: v for k, v in info.items() if v and not hit[0].get(k)}
            if fill:
                sb.table("customers").update(fill).eq("id", hit[0]["id"]).execute()
            return hit[0]["id"]
        return sb.table("customers").insert({"name": name, **{k: v for k, v in info.items() if v}}).execute().data[0]["id"]
    except Exception:
        return None  # the document is saved even if the customer file cannot be updated


@router.put("/{doc_id}/pdf")
def save_pdf(doc_id: str, p: PdfIn, user=Depends(current_user)):
    _doc(doc_id)
    try:
        raw = base64.b64decode(p.pdf, validate=True)
    except Exception:
        raise HTTPException(400, "Invalid PDF")
    if not raw.startswith(b"%PDF-") or len(raw) > MAX_PDF:
        raise HTTPException(400, "Invalid PDF (or too big)")
    sb.table("documents").update({"pdf": "\\x" + raw.hex(), "pdf_size": len(raw)}).eq("id", doc_id).execute()
    return {"ok": True, "pdf_size": len(raw)}


@router.get("/{doc_id}/pdf")
def get_pdf(doc_id: str, user=Depends(current_user)):
    r = sb.table("documents").select("kind,number,pdf").eq("id", doc_id).is_("deleted_at", "null").execute().data
    if not r or not r[0].get("pdf"):
        raise HTTPException(404, "No PDF saved for this document")
    h = r[0]["pdf"]
    raw = bytes.fromhex(h[2:]) if isinstance(h, str) and h.startswith("\\x") else base64.b64decode(h)
    name = {"facture": "Facture-T", "devis": "Devis-DV", "avoir": "Avoir-AV"}[r[0]["kind"]] + str(r[0]["number"]).zfill(3) + ".pdf"
    return Response(raw, media_type="application/pdf", headers={"Content-Disposition": f'inline; filename="{name}"'})


@router.delete("/{doc_id}")
def delete_doc(doc_id: str, user=Depends(current_user)):
    d = _doc(doc_id)
    if d["kind"] != "devis":  # invoice and credit-note numbers must stay continuous
        raise HTTPException(400, "Invoices cannot be deleted")
    sb.table("documents").update({"deleted_at": datetime.now(timezone.utc).isoformat()}).eq("id", doc_id).execute()
    audit(user, "devis.delete", "document", doc_id, f"devis {d['number']}")
    return {"ok": True}
