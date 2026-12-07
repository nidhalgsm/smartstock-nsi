import re
from datetime import datetime, timezone
from typing import Literal, Optional
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, audit, apply_search, paged, clean_date, fetch_all
from ...schemas import DeviceIn
from ...payload import drop_repair_columns, norm_model, like_escape, group_models, saj_of

router = APIRouter(prefix="/devices", tags=["devices"])
now = lambda: datetime.now(timezone.utc).isoformat()


def _find_duplicate(d: DeviceIn, exclude_id=None):
    vals = [v for v in (d.imei1, d.imei2, d.serial_number) if v]
    if not vals:
        return None
    cond = ",".join(f"imei1.eq.{v},imei2.eq.{v},serial_number.eq.{v}" for v in vals)
    for h in sb.table("devices").select("id,imei1,imei2,serial_number").is_("deleted_at", "null").or_(cond).execute().data:
        if h["id"] != exclude_id:
            return next((v for v in vals if v in (h["imei1"], h["imei2"], h["serial_number"])), vals[0])
    return None


def _get(device_id):
    rows = sb.table("devices").select("*").eq("id", device_id).is_("deleted_at", "null").execute().data
    if not rows:
        raise HTTPException(404, "Phone not found")
    return rows[0]


@router.post("", status_code=201)
def create_device(d: DeviceIn, user=Depends(current_user)):
    dup = _find_duplicate(d)
    if dup:
        raise HTTPException(409, f"This phone already exists ({dup})")
    data = d.model_dump(exclude_none=True)
    if d.is_repair:  # repaired phone nobody collected: it is SOLD, so it stays in stock; no supplier / Sajalni status
        data.pop("supplier_name", None)
        data.pop("sajalni_status", None)
    data = drop_repair_columns(data, d.is_repair)
    row = sb.table("devices").insert(data).execute().data[0]
    audit(user, "device.create", "device", row["id"], d.model or "")
    if row.get("sajalni_status"):  # Sajalni status chosen when adding: start its history
        from .extras import record_saj
        record_saj(row, row["sajalni_status"], user, "Add phone")
    return row


@router.get("")
def list_devices(status: Optional[str] = None, category: Optional[str] = None, q: Optional[str] = None,
                 page: int = 1, page_size: int = 10, date_from: Optional[str] = None,
                 date_to: Optional[str] = None, is_repair: Optional[bool] = None, model: Optional[str] = None,
                 sajalni: Optional[Literal["a_verifier", "autorise", "non_autorise", "all"]] = None, supplier: Optional[str] = None,
                 user=Depends(current_user)):
    qry = sb.table("devices").select("*", count="exact").is_("deleted_at", "null").order("created_at", desc=True)
    if status:
        qry = qry.eq("status", status)
    if category:
        qry = qry.eq("category", category)
    if sajalni:
        qry = saj_filter(qry, sajalni)
    for col, val in (("model", norm_model(model)), ("supplier_name", norm_model(supplier))):
        if val:  # exact name, upper/lower case ignored
            qry = qry.eq(col, val) if "*" in val else qry.ilike(col, like_escape(val))
    if is_repair is not None:
        qry = qry.eq("is_repair", is_repair)
    if clean_date(date_from):
        qry = qry.gte("purchase_date", date_from)
    if clean_date(date_to):
        qry = qry.lte("purchase_date", date_to + "T23:59:59")
    items, total, page, page_size = paged(apply_search(qry, q), page, page_size)
    return {"items": items, "total": total, "page": page, "page_size": page_size}


def saj_filter(qry, group):
    """Phones of one Sajalni group (Sajalni page). À vérifier = parallel, not repaired, no status yet;
    "all" = every phone that has a Sajalni status or needs one."""
    if group == "a_verifier":
        return qry.eq("category", "parallele").eq("is_repair", False).is_("sajalni_status", "null")
    if group == "autorise":
        return qry.eq("sajalni_status", "autorise")
    if group == "non_autorise":
        return qry.in_("sajalni_status", ["non_autorise", "bloque"])
    return qry.or_("sajalni_status.not.is.null,and(category.eq.parallele,is_repair.eq.false)")


@router.get("/models")
def stock_models(category: Optional[Literal["tunisien", "parallele"]] = None, user=Depends(current_user)):
    """Model names of the phones in stock, with how many of each (for the Stock page filter)."""
    try:
        data = sb.rpc("stock_models", {"p_category": category}).execute().data
        if isinstance(data, list):
            return data
    except Exception:
        pass  # migration 008 not run yet: slower fallback below
    def q():
        x = sb.table("devices").select("model").eq("status", "in_stock").is_("deleted_at", "null").not_.is_("model", "null")
        return (x.eq("category", category) if category else x).order("id")
    return group_models(r["model"] for r in fetch_all(q))


@router.get("/values")
def values(field: Literal["model", "supplier"] = "model", status: Literal["in_stock", "sold"] = "in_stock",
           category: Optional[Literal["tunisien", "parallele"]] = None, user=Depends(current_user)):
    """Names that exist in the database, with how many phones each (filter lists: models, suppliers)."""
    if field == "model" and status == "in_stock":
        return [{"value": e["model"], "count": e["count"]} for e in stock_models(category, user)]
    col = "model" if field == "model" else "supplier_name"
    def q():
        x = sb.table("devices").select(col).eq("status", status).is_("deleted_at", "null").not_.is_(col, "null")
        return (x.eq("category", category) if category else x).order("id")
    return [{"value": e["model"], "count": e["count"]} for e in group_models(r[col] for r in fetch_all(q))]


@router.get("/lookup/{code}")
def lookup(code: str, user=Depends(current_user)):
    if not re.fullmatch(r"[A-Za-z0-9._-]{4,40}", code):
        raise HTTPException(400, "Invalid code")
    rows = sb.table("devices").select("*").is_("deleted_at", "null").or_(
        f"imei1.eq.{code},imei2.eq.{code},serial_number.eq.{code}").execute().data
    if not rows:
        raise HTTPException(404, "No phone with this IMEI / Serial Number")
    return rows[0]


@router.get("/{device_id}")
def read_device(device_id: str, user=Depends(current_user)):
    return _get(device_id)


@router.patch("/{device_id}")
def update_device(device_id: str, d: DeviceIn, user=Depends(current_user)):
    cur = _get(device_id)
    dup = _find_duplicate(d, exclude_id=device_id)
    if dup:
        raise HTTPException(409, f"Another phone already uses {dup}")
    data = d.model_dump()
    if d.is_repair:
        data["supplier_name"] = data["sajalni_status"] = None
    data["updated_at"] = now()
    data = drop_repair_columns(data, d.is_repair, cur)
    rows = sb.table("devices").update(data).eq("id", device_id).execute().data
    if not rows:
        raise HTTPException(404, "Phone not found (nothing was updated)")
    row = rows[0]
    audit(user, "device.update", "device", device_id, d.model or "")
    if not d.is_repair and saj_of(cur.get("sajalni_status")) != d.sajalni_status:  # Sajalni changed in "Edit phone"
        from .extras import record_saj
        record_saj(cur, d.sajalni_status, user, "Edit phone")  # history line (status itself is already saved above)
        row["sajalni_status"] = d.sajalni_status
    return row


@router.delete("/{device_id}")
def delete_device(device_id: str, user=Depends(current_user)):
    cur = _get(device_id)
    if cur["status"] not in ("in_stock", "repair"):
        raise HTTPException(409, "Sold phones are kept for the sales history")
    sb.table("devices").update({"deleted_at": now(), "updated_at": now()}).eq("id", device_id).execute()
    audit(user, "device.delete", "device", device_id, cur.get("model") or "")
    return {"ok": True}
