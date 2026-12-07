"""Customer file: name, phone, address, MF + everything the customer did (phones bought, invoices, repairs, facilités)."""
import re
from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, field_validator
from ...core import sb, current_user, audit, paged
from ...payload import like_escape

router = APIRouter(prefix="/customers", tags=["customers"])


class CustomerIn(BaseModel):
    name: str = Field(min_length=1, max_length=200)
    phone: Optional[str] = Field(None, max_length=60)
    address: Optional[str] = Field(None, max_length=400)
    mf: Optional[str] = Field(None, max_length=60)
    notes: Optional[str] = Field(None, max_length=1000)

    @field_validator("name", "phone", "address", "mf", "notes", mode="before")
    @classmethod
    def blank(cls, v):
        return None if v is None else (" ".join(str(v).split()) if "\n" not in str(v) else str(v).strip()) or None


def _search(qry, q):
    q = (q or "").strip()
    if not q:
        return qry
    if not re.fullmatch(r"[\w .'+-]{1,60}", q):
        raise HTTPException(400, "Invalid search")
    return qry.or_(f"name.ilike.*{q}*,phone.ilike.*{q}*,mf.ilike.*{q}*")


def _get(cid):
    r = sb.table("customers").select("*").eq("id", cid).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Customer not found")
    return r[0]


@router.get("")
def list_customers(q: Optional[str] = None, page: int = 1, page_size: int = 20, user=Depends(current_user)):
    qry = _search(sb.table("customers").select("*", count="exact").is_("deleted_at", "null").order("name"), q)
    items, total, page, page_size = paged(qry, page, page_size)
    return {"items": items, "total": total, "page": page, "page_size": page_size}


@router.get("/suggest")
def suggest(q: str = "", user=Depends(current_user)):
    """Autocomplete (Sell page, invoice form): up to 8 customers."""
    if len(q.strip()) < 2:
        return []
    return _search(sb.table("customers").select("id,name,phone,address,mf").is_("deleted_at", "null").order("name"), q).limit(8).execute().data


@router.post("", status_code=201)
def create_customer(c: CustomerIn, user=Depends(current_user)):
    if "*" not in c.name and sb.table("customers").select("id").ilike("name", like_escape(c.name)).is_("deleted_at", "null").limit(1).execute().data:
        raise HTTPException(409, "A customer with this name already exists")
    row = sb.table("customers").insert(c.model_dump()).execute().data[0]
    audit(user, "customer.create", "customer", row["id"], c.name)
    return row


@router.patch("/{cid}")
def update_customer(cid: str, c: CustomerIn, user=Depends(current_user)):
    _get(cid)
    row = sb.table("customers").update({**c.model_dump(), "updated_at": datetime.now(timezone.utc).isoformat()}).eq("id", cid).execute().data[0]
    audit(user, "customer.update", "customer", cid, c.name)
    return row


@router.delete("/{cid}")
def delete_customer(cid: str, user=Depends(current_user)):
    c = _get(cid)
    sb.table("customers").update({"deleted_at": datetime.now(timezone.utc).isoformat()}).eq("id", cid).execute()
    audit(user, "customer.delete", "customer", cid, c["name"])
    return {"ok": True}


@router.get("/{cid}/history")
def history(cid: str, user=Depends(current_user)):
    """Everything about this customer: linked records + records with exactly the same name (older sales)."""
    c = _get(cid)
    name = like_escape(c["name"]) if "*" not in c["name"] else None

    def both(table, cols, name_col):
        rows = {r["id"]: r for r in sb.table(table).select(cols).eq("customer_id", cid).execute().data}
        if name:
            rows.update({r["id"]: r for r in sb.table(table).select(cols).ilike(name_col, name).execute().data})
        return list(rows.values())

    sales = [s for s in both("sales", "id,sale_date,sale_price,cancelled_at,client_name,devices(id,model,imei1,serial_number)", "client_name")]
    docs = [d for d in both("documents", "id,kind,number,doc_date,total_ttc,pdf_size,items,client_name,deleted_at", "client_name") if not d.get("deleted_at")]
    plans = both("instalment_plans", "id,description,total,deposit,created_at,closed_at,deleted_at", "client_name")
    repairs = {r["id"]: r for r in (sb.table("repairs").select("id,model,issue,price,status,received_at").is_("deleted_at", "null").ilike("owner_name", name).execute().data if name else [])}
    if c.get("phone"):
        repairs.update({r["id"]: r for r in sb.table("repairs").select("id,model,issue,price,status,received_at").is_("deleted_at", "null").eq("owner_phone", c["phone"]).execute().data})
    return {"customer": c,
            "sales": sorted(sales, key=lambda s: s["sale_date"], reverse=True),
            "documents": sorted(docs, key=lambda d: (d["doc_date"], d["number"]), reverse=True),
            "repairs": sorted(repairs.values(), key=lambda r: r["received_at"], reverse=True),
            "instalments": [p for p in plans if not p.get("deleted_at")]}
