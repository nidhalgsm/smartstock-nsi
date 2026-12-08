import time
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from ...core import sb, current_user, audit

router = APIRouter(prefix="/system", tags=["system"])
# (table, column, migration that adds it)
PROBES = [("devices", "sajalni_status", "002"), ("devices", "status_reason", "003"), ("devices", "color", "004"), ("devices", "ram", "004"), ("devices", "rom", "004"),
          ("sales", "client_name", "004"), ("devices", "owner_name", "005"), ("devices", "is_repair", "005"), ("repairs", "owner_name", "006"), ("sales", "invoice_no", "009"), ("documents", "id", "010"), ("sales", "cancelled_at", "011"), ("customers", "id", "011"), ("instalment_plans", "id", "011"),
          ("documents", "regime", "012"), ("app_settings", "key", "012")]
_CACHE = {}
OPTIONAL = ("007", "008")  # speed-ups only: the app works without them


@router.get("/check")
def check(user=Depends(current_user)):
    """Tells which database migrations are missing (the app shows a red banner)."""
    if _CACHE and time.time() - _CACHE["t"] < 300:
        return _CACHE["v"]
    missing = []
    for t, c, m in PROBES:
        try:
            sb.table(t).select(c).limit(1).execute()
        except Exception as e:
            missing.append({"table": t, "column": c, "migration": m, "error": str(getattr(e, "message", None) or e)[:120]})
    for fn, args, m, why in (("dashboard_summary", {}, "007", "optional: only makes the dashboard faster"),
                             ("stock_models", {"p_category": None}, "008", "optional: only makes the model filter faster")):
        try:
            sb.rpc(fn, args).execute()
        except Exception:
            missing.append({"table": "function", "column": fn, "migration": m, "error": why})
    out = {"ok": not [x for x in missing if x["migration"] not in OPTIONAL], "missing": missing, "migrations_to_run": sorted({x["migration"] for x in missing})}
    _CACHE.update(t=time.time(), v=out)
    return out


# ---------- shop settings shared by every device (Settings menu): which sections are switched on ----------
FEATURES = {"suppliers": True, "customers": True}


@router.get("/settings")
def get_settings(user=Depends(current_user)):
    try:
        r = sb.table("app_settings").select("value").eq("key", "features").execute().data
        return {"features": {**FEATURES, **(r[0]["value"] if r else {})}, "saved": True}
    except Exception:
        return {"features": dict(FEATURES), "saved": False}  # migration 012 not run: everything on


class FeaturesIn(BaseModel):
    suppliers: Optional[bool] = None
    customers: Optional[bool] = None


@router.put("/settings")
def put_settings(f: FeaturesIn, user=Depends(current_user)):
    cur = get_settings(user)["features"]
    cur.update({k: v for k, v in f.model_dump().items() if v is not None})
    try:
        sb.table("app_settings").upsert({"key": "features", "value": cur}).execute()
    except Exception:
        raise HTTPException(400, "Run database migration 012 first (settings)")
    audit(user, "settings.update", "settings", "features", ", ".join(f"{k}: {'on' if v else 'off'}" for k, v in cur.items()))
    return {"features": cur, "saved": True}
