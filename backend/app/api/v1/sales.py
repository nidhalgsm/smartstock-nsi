from datetime import datetime, timezone
from decimal import Decimal
from typing import Literal, Optional
from pydantic import BaseModel, Field
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, audit, apply_search, paged, clean_date, fetch_all
from ...payload import norm_model, like_escape, group_models
from ...schemas import SaleIn

router = APIRouter(prefix="/sales", tags=["sales"])


@router.post("", status_code=201)
def create_sale(s: SaleIn, user=Depends(current_user)):
    try:
        res = sb.rpc("sell_device", {"p_device_id": s.device_id, "p_price": s.sale_price,
                                     "p_seller": s.seller_name or user.email, "p_notes": s.notes,
                                     "p_client": (s.client_name or "").strip() or None}).execute()
    except Exception as e:
        if "DEVICE_NOT_AVAILABLE" in str(e):
            raise HTTPException(409, "This phone is not in stock (already sold?)")
        raise HTTPException(400, "Sale failed")
    cid = s.customer_id or find_customer(s.client_name)
    if cid:  # link the sale to the customer file
        sb.table("sales").update({"customer_id": cid}).eq("id", res.data).execute()
    audit(user, "sale.create", "sale", res.data, f"device {s.device_id}")
    return {"sale_id": res.data}


def find_customer(name):
    """Customer with exactly this name (upper/lower case ignored), if there is one."""
    name = norm_model(name)
    if not name or "*" in name:
        return None
    r = sb.table("customers").select("id").ilike("name", like_escape(name)).is_("deleted_at", "null").limit(1).execute().data
    return r[0]["id"] if r else None


class SaleEdit(BaseModel):
    sale_price: Optional[Decimal] = Field(None, ge=0, le=100_000_000)
    client_name: Optional[str] = Field(None, max_length=200)
    customer_id: Optional[str] = None


class CancelIn(BaseModel):
    reason: str = Field(min_length=1, max_length=300)
    status: Literal["in_stock", "repair", "defective"] = "in_stock"   # where the phone goes back


def _sale(sale_id):
    r = sb.table("sales").select("*").eq("id", sale_id).execute().data
    if not r:
        raise HTTPException(404, "Sale not found")
    return r[0]


@router.get("/missing-price")
def missing_price(user=Depends(current_user)):
    """Number of sales recorded without a price (they count as 0 in the revenue)."""
    r = sb.table("sales").select("id", count="exact").is_("sale_price", "null").is_("cancelled_at", "null").limit(1).execute()
    return {"count": r.count or 0}


@router.patch("/{sale_id}")
def edit_sale(sale_id: str, e: SaleEdit, user=Depends(current_user)):
    """Correct a sale: its price, the client's name, the linked customer."""
    s = _sale(sale_id)
    if s.get("cancelled_at"):
        raise HTTPException(400, "This sale was cancelled")
    data = {k: v for k, v in e.model_dump(mode="json", exclude_unset=True).items()}
    if "client_name" in data:
        data["client_name"] = (data["client_name"] or "").strip() or None
    if not data:
        return {"ok": True}
    sb.table("sales").update(data).eq("id", sale_id).execute()
    audit(user, "sale.update", "sale", sale_id, ", ".join(f"{k} → {v}" for k, v in data.items()))
    return {"ok": True}


@router.post("/{sale_id}/cancel")
def cancel_sale(sale_id: str, c: CancelIn, user=Depends(current_user)):
    """Return / cancelled sale: the phone goes back (stock, repair or defective), the sale stops counting
    (revenue, margin, warranty, cash). If the sale had an invoice, a credit note (avoir) is created."""
    s = _sale(sale_id)
    if s.get("cancelled_at"):
        raise HTTPException(400, "This sale is already cancelled")
    now = datetime.now(timezone.utc).isoformat()
    reason = c.reason.strip()
    sb.table("sales").update({"cancelled_at": now, "cancel_reason": reason}).eq("id", sale_id).execute()
    sb.table("devices").update({"status": c.status, "status_reason": "Retour : " + reason, "updated_at": now}).eq("id", s["device_id"]).execute()
    avoir = None
    inv = sb.table("documents").select("*").eq("sale_id", sale_id).eq("kind", "facture").is_("deleted_at", "null").execute().data
    if inv:
        f = inv[0]
        n = sb.rpc("next_doc_number", {"p_kind": "avoir"}).execute().data
        avoir = sb.table("documents").insert({k: f.get(k) for k in ("client_name", "client_address", "client_mf", "client_phone", "items", "timbre", "total_ttc", "customer_id")} | {
            "kind": "avoir", "number": n, "ref_number": f["number"], "sale_id": sale_id, "created_by": user.id,
            "notes": f"Avoir sur la facture T{str(f['number']).zfill(3)} — retour : {reason}"}).execute().data[0]
        avoir.pop("pdf", None)
    sb.table("instalment_plans").update({"closed_at": now, "notes": "Vente annulée : " + reason}).eq("sale_id", sale_id).is_("closed_at", "null").execute()
    audit(user, "sale.cancel", "sale", sale_id, f"device {s['device_id']} → {c.status}: {reason}")
    return {"ok": True, "avoir": avoir}


@router.get("/sellers")
def sellers(user=Depends(current_user)):
    """Seller names found in the sales, with how many sales each (filter list)."""
    names = (r["seller_name"] for r in fetch_all(lambda: sb.table("sales").select("seller_name").not_.is_("seller_name", "null").is_("cancelled_at", "null").order("id")))
    return [{"value": e["model"], "count": e["count"]} for e in group_models(names)]


@router.get("")
def list_sales(q: Optional[str] = None, page: int = 1, page_size: int = 10, date_from: Optional[str] = None,
               date_to: Optional[str] = None, model: Optional[str] = None, category: Optional[Literal["tunisien", "parallele"]] = None,
               seller: Optional[str] = None, no_price: bool = False, ram: Optional[int] = None, rom: Optional[int] = None,
               brand: Optional[str] = None, user=Depends(current_user)):
    """Sold phones: device data + latest sale, newest first, paginated."""
    qry = sb.table("devices").select("*, sales!inner(*)", count="exact").eq("status", "sold").is_("sales.cancelled_at", "null").order("updated_at", desc=True)
    if no_price:
        qry = qry.is_("sales.sale_price", "null")
    if category:
        qry = qry.eq("category", category)
    from .devices import brand_filter
    qry = brand_filter(qry, brand)
    if norm_model(model):  # one model = every way it is written
        from .devices import model_ids
        qry = qry.in_("id", model_ids(model, "sold"))
    if norm_model(seller):  # exact name, upper/lower case ignored
        val = norm_model(seller)
        qry = qry.eq("sales.seller_name", val) if "*" in val else qry.ilike("sales.seller_name", like_escape(val))
    if ram:
        qry = qry.eq("ram", ram)
    if rom:
        qry = qry.eq("rom", rom)
    if clean_date(date_from):
        qry = qry.gte("sales.sale_date", date_from)
    if clean_date(date_to):
        qry = qry.lte("sales.sale_date", date_to + "T23:59:59")
    items, total, page, page_size = paged(apply_search(qry, q), page, page_size)
    for d in items:
        s = d.pop("sales")
        d["sale"] = max(s, key=lambda x: x["sale_date"]) if isinstance(s, list) else s
    return {"items": items, "total": total, "page": page, "page_size": page_size}
