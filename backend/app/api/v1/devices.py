import re
import time
from collections import Counter
from datetime import datetime, timezone
from typing import List, Literal, Optional
from pydantic import BaseModel
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, audit, apply_search, paged, clean_date, fetch_all
from ...schemas import DeviceIn
from ...payload import drop_repair_columns, norm_model, like_escape, group_models, saj_of, device_model, model_name, guess_brand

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
    data.update(canon_model(d.model, d.ram, d.rom))
    if not d.is_repair and d.category == "tunisien":
        data["sajalni_status"] = "autorise"  # a Tunisian phone is always "Autorisé" when it comes in (only a Parallèle one is chosen)
    data = with_brand(data)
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
                 ram: Optional[int] = None, rom: Optional[int] = None, brand: Optional[str] = None, user=Depends(current_user)):
    qry = sb.table("devices").select("*", count="exact").is_("deleted_at", "null").order("created_at", desc=True)
    qry = brand_filter(qry, brand)
    if status:
        qry = qry.eq("status", status)
    if category:
        qry = qry.eq("category", category)
    if sajalni:
        qry = saj_filter(qry, sajalni)
    if norm_model(model):  # one model = every way it is written ("Honor play10" 3/64 = "HONOR PLAY10 3GB/64GB")
        qry = qry.in_("id", model_ids(model, status))
    if norm_model(supplier):  # exact name, upper/lower case ignored
        val = norm_model(supplier)
        qry = qry.eq("supplier_name", val) if "*" in val else qry.ilike("supplier_name", like_escape(val))
    if ram:
        qry = qry.eq("ram", ram)
    if rom:
        qry = qry.eq("rom", rom)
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


NO_ID = "00000000-0000-0000-0000-000000000000"


def model_groups_of(rows):
    """Phones grouped as ONE model per name + RAM/ROM, whatever the spelling: {key: {"name": shown name, "ids": [...]}}."""
    groups = {}
    for r in rows:
        key, ram, rom, base, _ = device_model(r.get("model"), r.get("ram"), r.get("rom"))
        if key:
            g = groups.setdefault((key, ram, rom), {"bases": Counter(), "ids": [], "ram": ram, "rom": rom})
            g["bases"][base] += 1
            g["ids"].append(r["id"])
    for g in groups.values():
        g["name"] = model_name(_best_base(g["bases"]), g["ram"], g["rom"])
    return groups


def model_ids(model, status=None):
    """Ids of the phones of one model (filter): same name + RAM/ROM, any spelling. Never empty (no match = no phone)."""
    key, ram, rom, base, _ = device_model(norm_model(model))
    first = like_escape((base.split() or [""])[0][:20])

    def q():
        x = sb.table("devices").select("id,model,ram,rom").is_("deleted_at", "null").ilike("model", first + "*")
        return (x.eq("status", status) if status else x).order("id")
    g = model_groups_of(fetch_all(q)).get((key, ram, rom))
    return (g["ids"] if g else []) or [NO_ID]


@router.get("/values")
def values(field: Literal["model", "supplier", "brand"] = "model", status: Literal["in_stock", "sold"] = "in_stock",
           category: Optional[Literal["tunisien", "parallele"]] = None, user=Depends(current_user)):
    """Names that exist in the database, with how many phones each (filter lists: models, suppliers).
    Models: one entry per name + RAM/ROM, so "Honor play10" (3/64) and "HONOR PLAY10 3GB/64GB" are one line."""
    if field == "brand":
        if not has_brands():
            return []
        def qb():
            x = sb.table("devices").select("brand").eq("status", status).is_("deleted_at", "null")
            return (x.eq("category", category) if category else x).order("id")
        c = Counter((r.get("brand") or "").strip() for r in fetch_all(qb))
        out = sorted(({"value": k, "count": v} for k, v in c.items() if k), key=lambda e: e["value"].lower())
        return out + ([{"value": NO_BRAND, "count": c[""], "label": "no_brand"}] if c.get("") else [])
    if field == "model":
        def qm():
            x = sb.table("devices").select("id,model,ram,rom").eq("status", status).is_("deleted_at", "null").not_.is_("model", "null")
            return (x.eq("category", category) if category else x).order("id")
        groups = model_groups_of(fetch_all(qm)).values()
        return sorted(({"value": g["name"], "count": len(g["ids"])} for g in groups), key=lambda e: e["value"].lower())
    col = "supplier_name"
    def q():
        x = sb.table("devices").select(col).eq("status", status).is_("deleted_at", "null").not_.is_(col, "null")
        return (x.eq("category", category) if category else x).order("id")
    return [{"value": e["model"], "count": e["count"]} for e in group_models(r[col] for r in fetch_all(q))]


# ---------- one name per phone model: "Honor play20c" (4/64) and "Honor play20c 4/64" are the same model ----------
_SCHEMA_RAM, _SCHEMA_ROM = {2, 3, 4, 6, 8, 12, 16}, {32, 64, 128, 256, 512}  # values the phone form accepts


# ---------- brands (migration 013) ----------
NO_BRAND = "-"  # filter value for "phones without a brand"
_M13 = {"ok": None, "t": 0.0}


def has_brands():
    """True when migration 013 (brand, supplier_phone) has run; asked again every minute until it has."""
    if _M13["ok"] is None or (not _M13["ok"] and time.time() - _M13["t"] > 60):
        try:
            sb.table("devices").select("brand").limit(1).execute()
            _M13["ok"] = True
        except Exception:
            _M13["ok"] = False
        _M13["t"] = time.time()
    return _M13["ok"]


def with_brand(data):
    """Brand guessed from the model when not chosen; both new columns left out before migration 013."""
    if not has_brands():
        data.pop("brand", None)
        data.pop("supplier_phone", None)
        return data
    if not data.get("brand"):
        data["brand"] = guess_brand(data.get("model"))
    return data


def brand_filter(qry, brand):
    if not brand or not has_brands():
        return qry
    return qry.is_("brand", "null") if brand == NO_BRAND else qry.ilike("brand", like_escape(brand.strip()))


def _best_base(bases: Counter):
    """Spelling kept for a group: a normal-case one first ('Honor Play10' before 'HONOR PLAY10'), then the most used."""
    return max(bases.items(), key=lambda kv: (not kv[0].isupper(), kv[1], not kv[0].islower(), kv[0]))[0]


def canon_model(name, ram, rom):
    """Fields to save for a new or edited phone: the model name as the rest of the stock spells it, with RAM/ROM,
    and RAM/ROM taken from the name when the fields are empty."""
    if not name:
        return {}
    key, r, o, base, conflict = device_model(name, ram, rom)
    if conflict or not key:
        return {"model": name}  # name and fields disagree: saved as typed, listed in Tools to check
    out = {}
    if not ram and r in _SCHEMA_RAM:
        out["ram"] = r
    if not rom and o in _SCHEMA_ROM:
        out["rom"] = o
    try:  # same model already in the database: reuse its spelling
        first = like_escape(base.split()[0][:20])
        rows = sb.table("devices").select("model,ram,rom").is_("deleted_at", "null").ilike("model", first + "*").limit(500).execute().data
        same = Counter(b for k, *_, b, c in (device_model(x["model"], x.get("ram"), x.get("rom")) for x in rows) if k == key and not c)
        if same:
            base = _best_base(same)
    except Exception:
        pass
    out["model"] = model_name(base, r, o)
    return out


def _model_groups():
    rows = fetch_all(lambda: sb.table("devices").select("id,model,ram,rom,status").is_("deleted_at", "null").not_.is_("model", "null").order("id"))
    groups, conflicts = {}, {}
    for x in rows:
        key, r, o, base, conflict = device_model(x["model"], x.get("ram"), x.get("rom"))
        if not key:
            continue
        if conflict:
            c = conflicts.setdefault((x["model"], x.get("ram"), x.get("rom")), {"name": x["model"], "ram": x.get("ram"), "rom": x.get("rom"), "count": 0})
            c["count"] += 1
            continue
        g = groups.setdefault(f"{key}|{r or ''}|{o or ''}", {"ram": r, "rom": o, "bases": Counter(), "names": Counter(), "rows": [], "in_stock": 0})
        g["bases"][base] += 1
        g["names"][x["model"]] += 1
        g["rows"].append(x)
        g["in_stock"] += x.get("status") == "in_stock"
    out = []
    for gid, g in groups.items():
        name = model_name(_best_base(g["bases"]), g["ram"], g["rom"])
        fill = sum(1 for x in g["rows"] if (not x.get("ram") and g["ram"] in _SCHEMA_RAM) or (not x.get("rom") and g["rom"] in _SCHEMA_ROM))
        wrong = sum(n for v, n in g["names"].items() if v != name)
        if wrong or fill:
            out.append({"id": gid, "name": name, "ram": g["ram"], "rom": g["rom"], "total": len(g["rows"]), "in_stock": g["in_stock"], "to_fix": max(wrong, fill),
                        "names": [{"name": v, "count": n} for v, n in g["names"].most_common()], "_rows": g["rows"]})
    out.sort(key=lambda e: (-len(e["names"]), -e["total"], e["name"].lower()))
    return out, sorted(conflicts.values(), key=lambda c: c["name"].lower())


@router.get("/model-groups")
def model_groups(user=Depends(current_user)):
    """Models written in several ways (Tools page): what each group becomes once merged."""
    groups, conflicts = _model_groups()
    return {"groups": [{k: v for k, v in g.items() if k != "_rows"} for g in groups], "conflicts": conflicts,
            "phones": sum(g["to_fix"] for g in groups)}


class MergeIn(BaseModel):
    ids: Optional[List[str]] = None  # group ids from /model-groups; empty = every group


@router.post("/model-merge")
def model_merge(m: MergeIn, user=Depends(current_user)):
    groups, _ = _model_groups()
    pick = set(m.ids or [])
    done, phones = [], 0
    for g in groups:
        if pick and g["id"] not in pick:
            continue
        batches = {}
        for x in g["_rows"]:
            data = {"model": g["name"]}
            if not x.get("ram") and g["ram"] in _SCHEMA_RAM:
                data["ram"] = g["ram"]
            if not x.get("rom") and g["rom"] in _SCHEMA_ROM:
                data["rom"] = g["rom"]
            if data["model"] == x["model"] and len(data) == 1:
                continue
            batches.setdefault(tuple(sorted(data.items())), []).append(x["id"])
        for data, ids in batches.items():
            for i in range(0, len(ids), 150):
                sb.table("devices").update({**dict(data), "updated_at": now()}).in_("id", ids[i:i + 150]).execute()
                phones += len(ids[i:i + 150])
        done.append(g["name"])
    if done:
        audit(user, "device.model_merge", "device", "-", f"{phones} phones: " + ", ".join(done)[:400])
    return {"ok": True, "groups": len(done), "phones": phones, "names": done}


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
    data.update(canon_model(d.model, d.ram, d.rom))
    data = with_brand(data)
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
