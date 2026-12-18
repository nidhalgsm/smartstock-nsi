import re
import time
from typing import Dict, Literal, Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field
from ...core import sb, current_user, audit

router = APIRouter(prefix="/system", tags=["system"])
# (table, column, migration that adds it)
PROBES = [("devices", "sajalni_status", "002"), ("devices", "status_reason", "003"), ("devices", "color", "004"), ("devices", "ram", "004"), ("devices", "rom", "004"),
          ("sales", "client_name", "004"), ("devices", "owner_name", "005"), ("devices", "is_repair", "005"), ("repairs", "owner_name", "006"), ("sales", "invoice_no", "009"), ("documents", "id", "010"), ("sales", "cancelled_at", "011"), ("customers", "id", "011"), ("instalment_plans", "id", "011"),
          ("documents", "regime", "012"), ("app_settings", "key", "012"),
          ("brands", "id", "013"), ("devices", "brand", "013"), ("devices", "supplier_phone", "013")]
_CACHE = {}
OPTIONAL = ("007", "008")  # speed-ups only: the app works without them


# only these errors mean "not created yet"; anything else (network, Render waking up, timeout) is not a missing migration
_NOT_THERE = re.compile(r"42703|42P01|42883|PGRST20[0-9]|does not exist|could not find", re.I)


def _probe(call):
    """'ok', 'missing' (the database says it does not exist) or 'unknown' (could not ask: network...). Tried twice."""
    for i in range(2):
        try:
            call()
            return "ok", ""
        except Exception as e:
            msg = str(getattr(e, "message", None) or e)
            if _NOT_THERE.search(msg) or _NOT_THERE.search(str(getattr(e, "code", "") or "")):
                return "missing", msg[:120]
            if i == 0:
                time.sleep(0.4)
    return "unknown", msg[:120]


@router.get("/check")
def check(user=Depends(current_user)):
    """Tells which database migrations are missing (the app shows a red banner). A failed connection is not
    reported as a missing migration: the answer is then not kept, and the next check asks again."""
    if _CACHE and time.time() - _CACHE["t"] < 300:
        return _CACHE["v"]
    missing, unsure = [], 0
    for t, c, m in PROBES:
        state, err = _probe(lambda: sb.table(t).select(c).limit(1).execute())
        if state == "missing":
            missing.append({"table": t, "column": c, "migration": m, "error": err})
        unsure += state == "unknown"
    for fn, args, m, why in (("dashboard_summary", {}, "007", "optional: only makes the dashboard faster"),
                             ("stock_models", {"p_category": None}, "008", "optional: only makes the model filter faster")):
        state, _ = _probe(lambda: sb.rpc(fn, args).execute())
        if state == "missing":
            missing.append({"table": "function", "column": fn, "migration": m, "error": why})
    out = {"ok": not [x for x in missing if x["migration"] not in OPTIONAL], "missing": missing,
           "migrations_to_run": sorted({x["migration"] for x in missing}), "unsure": unsure}
    if not unsure:
        _CACHE.update(t=time.time(), v=out)
    return out


# ---------- Administration page: settings shared by every device (stored in app_settings, migration 012) ----------
FEATURES = {"suppliers": True, "customers": True}
# pages that can be hidden from the menu; Dashboard, Stock, Add, Sell, Sold and Administration always stay
HIDEABLE = {"brands", "suppliers", "billing", "customers", "warranty", "cash", "instalments", "tasjil", "repairs", "tools", "backups"}
SHOP = {"name": "Nidhal Services Informatiques", "line": "Vente Téléphones et Accessoires", "tel": "98 151 001 / 29 750 253", "mf": "1520349/E", "address": ""}
DEFAULTS = {"tva": 19, "warranty_phone": 12, "warranty_battery": 3, "page_size": 20}
_SET = {"t": 0.0, "v": None}


def _read():
    rows = sb.table("app_settings").select("key,value").in_("key", ["features", "shop", "defaults"]).execute().data
    got = {r["key"]: r.get("value") or {} for r in rows}
    return {"features": {**FEATURES, **got.get("features", {})}, "shop": {**SHOP, **got.get("shop", {})},
            "defaults": {**DEFAULTS, **got.get("defaults", {})}}


def app_defaults():
    """Default values (VAT, warranty months, lines per page), read at most once a minute; built-in values if the table is missing."""
    if _SET["v"] is None or time.time() - _SET["t"] > 60:
        try:
            _SET["v"] = _read()["defaults"]
        except Exception:
            _SET["v"] = dict(DEFAULTS)
        _SET["t"] = time.time()
    return _SET["v"]


@router.get("/settings")
def get_settings(user=Depends(current_user)):
    try:
        return {**_read(), "saved": True}
    except Exception:
        return {"features": dict(FEATURES), "shop": dict(SHOP), "defaults": dict(DEFAULTS), "saved": False}  # migration 012 not run


class ShopIn(BaseModel):
    name: Optional[str] = Field(None, max_length=80)
    line: Optional[str] = Field(None, max_length=120)
    tel: Optional[str] = Field(None, max_length=60)
    mf: Optional[str] = Field(None, max_length=40)
    address: Optional[str] = Field(None, max_length=160)


class DefaultsIn(BaseModel):
    tva: Optional[float] = Field(None, ge=0, le=100)
    warranty_phone: Optional[int] = Field(None, ge=0, le=60)
    warranty_battery: Optional[int] = Field(None, ge=0, le=60)
    page_size: Optional[Literal[10, 20, 30, 40, 50, 100]] = None


class FeaturesIn(BaseModel):
    suppliers: Optional[bool] = None   # older app versions send these two directly
    customers: Optional[bool] = None
    features: Optional[Dict[str, bool]] = None
    shop: Optional[ShopIn] = None
    defaults: Optional[DefaultsIn] = None


@router.put("/settings")
def put_settings(f: FeaturesIn, user=Depends(current_user)):
    cur = get_settings(user)
    feats = {k: v for k, v in (f.features or {}).items()}
    feats.update({k: v for k, v in (("suppliers", f.suppliers), ("customers", f.customers)) if v is not None})
    bad = sorted(set(feats) - HIDEABLE)
    if bad:
        raise HTTPException(400, "This page cannot be hidden: " + ", ".join(bad))
    out, notes = {}, []
    if feats:
        out["features"] = {**cur["features"], **feats}
        notes.append(", ".join(f"{k}: {'on' if v else 'off'}" for k, v in feats.items()))
    if f.shop:
        out["shop"] = {**cur["shop"], **{k: v.strip() for k, v in f.shop.model_dump().items() if v is not None}}
        if not out["shop"]["name"]:
            raise HTTPException(400, "The shop name cannot be empty")
        notes.append("shop details")
    if f.defaults:
        out["defaults"] = {**cur["defaults"], **{k: v for k, v in f.defaults.model_dump().items() if v is not None}}
        notes.append("default values")
    try:
        for k, v in out.items():
            sb.table("app_settings").upsert({"key": k, "value": v}).execute()
    except Exception:
        raise HTTPException(400, "Run database migration 012 first (settings)")
    _SET["v"] = None
    if out:
        audit(user, "settings.update", "settings", ",".join(out), "; ".join(notes))
    return {**cur, **out, "saved": True}
