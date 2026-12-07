"""Suppliers: worked out from the phones' supplier name + the payments made to each supplier.
Still owed = value of the phones bought (purchase price) - payments made."""
from datetime import date, datetime, timezone
from decimal import Decimal
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from ...core import sb, current_user, audit, fetch_all
from ...payload import norm_model

router = APIRouter(prefix="/suppliers", tags=["suppliers"])


class PayIn(BaseModel):
    supplier_name: str = Field(min_length=1, max_length=200)
    amount: Decimal = Field(gt=0, le=100_000_000)
    paid_at: Optional[date] = None
    note: Optional[str] = Field(None, max_length=300)


def _data():
    devs = fetch_all(lambda: sb.table("devices").select("id,model,imei1,serial_number,status,purchase_price,purchase_date,supplier_name,sales(sale_price,sale_date,cancelled_at)")
                     .is_("deleted_at", "null").not_.is_("supplier_name", "null").order("id"))
    pays = fetch_all(lambda: sb.table("supplier_payments").select("*").is_("deleted_at", "null").order("id"))
    return devs, pays


def _sale(d):
    s = [x for x in (d.get("sales") or []) if not x.get("cancelled_at")]
    return max(s, key=lambda x: x["sale_date"]) if s and d["status"] == "sold" else None


@router.get("")
def list_suppliers(user=Depends(current_user)):
    devs, pays = _data()
    out = {}
    for d in devs:
        n = norm_model(d["supplier_name"])
        if not n:
            continue
        e = out.setdefault(n.lower(), {"name": n, "bought": 0, "bought_value": 0.0, "no_price": 0, "in_stock": 0, "sold": 0, "sold_value": 0.0, "margin": 0.0, "paid": 0.0, "last_purchase": None})
        e["name"] = min(e["name"], n)
        e["bought"] += 1
        if d["purchase_price"] is None:
            e["no_price"] += 1
        else:
            e["bought_value"] += float(d["purchase_price"])
        e["in_stock"] += d["status"] == "in_stock"
        s = _sale(d)
        if s:
            e["sold"] += 1; e["sold_value"] += float(s["sale_price"] or 0)
            if s["sale_price"] is not None and d["purchase_price"] is not None:
                e["margin"] += float(s["sale_price"]) - float(d["purchase_price"])
        if d["purchase_date"] and (not e["last_purchase"] or d["purchase_date"] > e["last_purchase"]):
            e["last_purchase"] = d["purchase_date"]
    for p in pays:
        n = norm_model(p["supplier_name"])
        e = out.setdefault(n.lower(), {"name": n, "bought": 0, "bought_value": 0.0, "no_price": 0, "in_stock": 0, "sold": 0, "sold_value": 0.0, "margin": 0.0, "paid": 0.0, "last_purchase": None})
        e["paid"] += float(p["amount"])
    rows = []
    for e in out.values():
        e = {k: round(v, 3) if isinstance(v, float) else v for k, v in e.items()}
        e["owed"] = round(e["bought_value"] - e["paid"], 3)
        rows.append(e)
    return sorted(rows, key=lambda e: (-e["owed"], e["name"].lower()))


@router.get("/detail")
def detail(name: str, user=Depends(current_user)):
    key = (norm_model(name) or "").lower()
    devs, pays = _data()
    phones = [{**{k: d[k] for k in ("id", "model", "imei1", "serial_number", "status", "purchase_price", "purchase_date")}, "sale": _sale(d)}
              for d in devs if (norm_model(d["supplier_name"]) or "").lower() == key]
    payments = [p for p in pays if (norm_model(p["supplier_name"]) or "").lower() == key]
    if not phones and not payments:
        raise HTTPException(404, "Supplier not found")
    return {"phones": sorted(phones, key=lambda x: x["purchase_date"] or "", reverse=True), "payments": sorted(payments, key=lambda p: p["paid_at"], reverse=True)}


@router.post("/payments", status_code=201)
def add_payment(p: PayIn, user=Depends(current_user)):
    data = p.model_dump(mode="json")
    data["supplier_name"] = norm_model(p.supplier_name)
    if not p.paid_at:
        data.pop("paid_at")
    row = sb.table("supplier_payments").insert(data).execute().data[0]
    audit(user, "supplier.pay", "supplier", row["id"], f"{data['supplier_name']}: {p.amount} TND")
    return row


@router.delete("/payments/{pid}")
def delete_payment(pid: str, user=Depends(current_user)):
    r = sb.table("supplier_payments").select("*").eq("id", pid).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Payment not found")
    sb.table("supplier_payments").update({"deleted_at": datetime.now(timezone.utc).isoformat()}).eq("id", pid).execute()
    audit(user, "supplier.unpay", "supplier", pid, f"{r[0]['supplier_name']}: {r[0]['amount']} TND removed")
    return {"ok": True}
