import calendar
import time
import re
from datetime import datetime, timedelta, timezone
from typing import Literal, Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from ...core import sb, current_user, audit, fetch_all, ALERTS
from ...payload import saj_of

router = APIRouter(tags=["extras"])
now = lambda: datetime.now(timezone.utc)
iso = lambda s: datetime.fromisoformat(s.replace("Z", "+00:00"))


def add_months(d, m):
    y, mo = divmod(d.month - 1 + m, 12)
    return d.replace(year=d.year + y, month=mo + 1, day=min(d.day, calendar.monthrange(d.year + y, mo + 1)[1]))


class TasjilIn(BaseModel):
    result_status: Literal["autorise", "non_autorise", "bloque", "enregistre_temporairement", "a_verifier", "erreur"]
    source: Optional[str] = None
    message: Optional[str] = None


class StatusIn(BaseModel):
    status: Literal["in_stock", "repair", "defective"]
    reason: str


class SajIn(BaseModel):
    sajalni_status: Optional[Literal["autorise", "non_autorise", "bloque"]] = None


def _dev(device_id):
    r = sb.table("devices").select("*").eq("id", device_id).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Phone not found")
    return r[0]


def record_saj(d, new, user, source, message=None):
    """ONE place for every Sajalni change: the phone's status (the only source of truth, used by the Sajalni page,
    Stock, the bell and the dashboard) + a line in its Sajalni history. new: autorise / non_autorise / None (= À vérifier)."""
    new = saj_of(new)
    row = sb.table("tasjil_checks").insert({"device_id": d["id"], "imei_checked": d.get("imei1"), "serial_checked": d.get("serial_number"),
                                            "result_status": new or "a_verifier", "source": source, "message": message,
                                            "checked_by": user.id}).execute().data[0]
    if saj_of(d.get("sajalni_status")) != new or d.get("sajalni_status") == "bloque":
        sb.table("devices").update({"sajalni_status": new, "updated_at": now().isoformat()}).eq("id", d["id"]).execute()
    audit(user, "tasjil.check", "tasjil_check", row["id"], new or "a_verifier")
    return row


@router.post("/devices/{device_id}/tasjil-checks", status_code=201)
def add_check(device_id: str, t: TasjilIn, user=Depends(current_user)):
    return record_saj(_dev(device_id), t.result_status, user, t.source, t.message)


@router.get("/devices/{device_id}/tasjil-checks")
def list_checks(device_id: str, user=Depends(current_user)):
    return sb.table("tasjil_checks").select("*").eq("device_id", device_id).order("checked_at", desc=True).execute().data


@router.patch("/devices/{device_id}/sajalni")
def set_sajalni(device_id: str, s: SajIn, user=Depends(current_user)):
    """Change ONLY the Sajalni status (quick buttons on the Sajalni page, sold phones)."""
    d = _dev(device_id)
    if saj_of(d.get("sajalni_status")) != saj_of(s.sajalni_status) or d.get("sajalni_status") == "bloque":
        record_saj(d, s.sajalni_status, user, "Manual change")
    return {"ok": True}


@router.post("/devices/{device_id}/status")
def set_status(device_id: str, s: StatusIn, user=Depends(current_user)):
    if not s.reason.strip():
        raise HTTPException(400, "A reason is required")
    _dev(device_id)
    sb.table("devices").update({"status": s.status, "status_reason": s.reason.strip(), "updated_at": now().isoformat()}).eq("id", device_id).execute()
    audit(user, "device.status", "device", device_id, f"Status → {s.status}: {s.reason.strip()}")
    return {"ok": True}


@router.get("/devices/{device_id}/history")
def history(device_id: str, user=Depends(current_user)):
    d = _dev(device_id)
    ev = [{"at": d["created_at"], "text": "Added" + (f" — {d['model']}" if d.get("model") else "")}]
    for a in sb.table("audit_log").select("*").eq("entity_id", device_id).execute().data:
        ev.append({"at": a["created_at"], "text": "Edited" if a["action"] == "device.update" else (a["summary"] or a["action"])})
    for s in sb.table("sales").select("*").eq("device_id", device_id).execute().data:
        ev.append({"at": s["sale_date"], "text": f"Sold to {s['client_name'] or '?'} by {s['seller_name'] or '?'}" +
                   (f" for {s['sale_price']} TND" if s["sale_price"] is not None else "")})
        if s.get("cancelled_at"):
            ev.append({"at": s["cancelled_at"], "text": "Sale cancelled (return)" + (f": {s['cancel_reason']}" if s.get("cancel_reason") else "")})
    for c in sb.table("tasjil_checks").select("*").eq("device_id", device_id).execute().data:
        ev.append({"at": c["checked_at"], "text": f"Sajalni check: {c['result_status']} ({c['source'] or '—'})"})
    return sorted(ev, key=lambda e: e["at"], reverse=True)


def _alerts_compute(days: int):
    cut = now() - timedelta(days=days)
    devs = fetch_all(lambda: sb.table("devices").select("*")
                     .eq("status", "in_stock").is_("deleted_at", "null").order("id"))
    slow = [{**d, "days": (now() - iso(d["purchase_date"])).days} for d in devs if iso(d["purchase_date"]) < cut]
    last = tasjil_last(None)  # latest Sajalni check of each phone
    old = sorted(({**d, "checked_at": last[d["id"]]["checked_at"], "days": (now() - iso(last[d["id"]]["checked_at"])).days} for d in devs
                  if d["category"] == "parallele" and not d.get("is_repair") and saj_of(d["sajalni_status"]) and d["id"] in last
                  and iso(last[d["id"]]["checked_at"]) < cut), key=lambda x: -x["days"])
    from .system import app_defaults  # warranty months set in Administration (default: phone 12, battery 3)
    dft = app_defaults(); wp, wb = int(dft.get("warranty_phone", 12)), int(dft.get("warranty_battery", 3))
    wl = []  # warranties ending soon
    for s in fetch_all(lambda: sb.table("sales").select("id,sale_date,client_name,devices(model,imei1)").is_("cancelled_at", "null")
                       .gte("sale_date", (now() - timedelta(days=31 * max(wp, wb) + 5)).isoformat()).order("id")):
        for kind, m in (("phone", wp), ("battery", wb)):
            end = add_months(iso(s["sale_date"]), m)
            if now() <= end <= now() + timedelta(days=days):
                dv = s.get("devices") or {}
                wl.append({"kind": kind, "model": dv.get("model"), "imei1": dv.get("imei1"), "client_name": s["client_name"],
                           "ends": end.isoformat(), "days": (end - now()).days})
    return {"to_check": [d for d in devs if needs_check(d)], "blocked": [d for d in devs if saj_of(d["sajalni_status"]) == "non_autorise"],
            "old": old, "slow": sorted(slow, key=lambda x: -x["days"]), "warranty": wl}


def needs_check(d):
    """À vérifier = parallel phone in stock with no Sajalni status yet (Tunisian and repaired phones need no check)."""
    return d["category"] == "parallele" and not d.get("is_repair") and saj_of(d["sajalni_status"]) is None


@router.get("/warranty/{code}")
def warranty(code: str, user=Depends(current_user)):
    """Warranty lookup by IMEI / serial: returns the sold phone with its latest sale."""
    if not re.fullmatch(r"[A-Za-z0-9._-]{4,40}", code):
        raise HTTPException(400, "Invalid code")
    rows = sb.table("devices").select("*, sales!inner(*)").is_("deleted_at", "null").is_("sales.cancelled_at", "null").or_(
        f"imei1.eq.{code},imei2.eq.{code},serial_number.eq.{code}").execute().data
    if not rows:
        raise HTTPException(404, "No sold phone with this IMEI / Serial Number")
    d = rows[0]
    s = d.pop("sales")
    d["sale"] = max(s, key=lambda x: x["sale_date"]) if isinstance(s, list) else s
    return d


@router.get("/alerts")
def alerts(days: int = 30, user=Depends(current_user)):
    hit = ALERTS.get(days)  # heavy computation: reused for 60 seconds, emptied by every change (see core.audit)
    if hit and time.time() - hit[0] < 60:
        return hit[1]
    data = _alerts_compute(days)
    ALERTS[days] = (time.time(), data)
    return data


@router.get("/tasjil/summary")
def tasjil_summary(user=Depends(current_user)):
    """Number of phones in stock in each Sajalni group (the 3 cards of the Sajalni page)."""
    from .devices import saj_filter
    out = {}
    for k in ("a_verifier", "autorise", "non_autorise"):
        q = saj_filter(sb.table("devices").select("id", count="exact").eq("status", "in_stock").is_("deleted_at", "null"), k)
        out[k] = q.limit(1).execute().count or 0
    return out


@router.get("/tasjil/last")
def tasjil_last(user=Depends(current_user)):
    try:
        data = sb.rpc("tasjil_last", {}).execute().data
        if isinstance(data, dict):
            return data
    except Exception:
        pass  # migration 007 not run yet: slower fallback below
    out = {}
    for c in fetch_all(lambda: sb.table("tasjil_checks").select("device_id,checked_at,result_status").order("checked_at", desc=True).order("id")):
        out.setdefault(c["device_id"], {**c, "n": 0})["n"] += 1
    return out


@router.get("/export/{kind}")
def export(kind: str, user=Depends(current_user)):
    cols = "category,model,color,ram,rom,imei1,imei2,serial_number,supplier_name,purchase_price,sajalni_status"
    if kind == "stock":
        return fetch_all(lambda: sb.table("devices").select(cols + ",purchase_date,expected_sale_price,notes")
                         .eq("status", "in_stock").is_("deleted_at", "null").order("id"))
    if kind == "sales":
        out = []
        for d in fetch_all(lambda: sb.table("devices").select(cols + ", sales!inner(sale_date,sale_price,seller_name,client_name)").is_("sales.cancelled_at", "null").eq("status", "sold").order("id")):
            s = d.pop("sales")
            out.append({**d, **(max(s, key=lambda x: x["sale_date"]) if isinstance(s, list) else s)})
        return out
    if kind == "tasjil":
        return fetch_all(lambda: sb.table("tasjil_checks").select("checked_at,imei_checked,serial_checked,result_status,source,message").order("checked_at", desc=True).order("id"))
    raise HTTPException(404, "Unknown export")
