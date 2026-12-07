"""Backup (all the shop's data in one file) and activity (who did what, when)."""
import re
from datetime import datetime, timezone
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, audit, fetch_all, paged

router = APIRouter(tags=["backup"])
# every table of the app; PDFs are left out (they are rebuilt from the documents' data)
TABLES = {"devices": "*", "sales": "*", "repairs": "*", "tasjil_checks": "*", "customers": "*", "supplier_payments": "*",
          "instalment_plans": "*", "instalment_payments": "*",
          "documents": "id,kind,number,ref_number,doc_date,client_name,client_address,client_mf,client_phone,items,timbre,notes,total_ttc,sale_id,customer_id,created_at,deleted_at"}
_EMAILS = {}


@router.get("/backup")
def backup(user=Depends(current_user)):
    out, counts = {}, {}
    for t, cols in TABLES.items():
        try:
            out[t] = fetch_all(lambda: sb.table(t).select(cols).order("id"))
        except Exception:
            out[t] = []  # table of a migration not run yet
        counts[t] = len(out[t])
    audit(user, "backup.create", "backup", "-", ", ".join(f"{k} {v}" for k, v in counts.items()))
    return {"app": "SmartStock TN", "version": 1, "created_at": datetime.now(timezone.utc).isoformat(), "counts": counts, "tables": out}


@router.get("/backup/last")
def last_backup(user=Depends(current_user)):
    r = sb.table("audit_log").select("created_at,summary").eq("action", "backup.create").order("created_at", desc=True).limit(1).execute().data
    return r[0] if r else {}


def _email(uid):
    if uid not in _EMAILS:
        try:
            _EMAILS[uid] = sb.auth.admin.get_user_by_id(uid).user.email
        except Exception:
            _EMAILS[uid] = None
    return _EMAILS[uid]


@router.get("/activity")
def activity(kind: Optional[str] = None, page: int = 1, page_size: int = 20, date_from: Optional[str] = None, user=Depends(current_user)):
    qry = sb.table("audit_log").select("*", count="exact").order("created_at", desc=True)
    if kind:
        if not re.fullmatch(r"[a-z_]{2,20}", kind):
            raise HTTPException(400, "Invalid filter")
        qry = qry.like("action", kind + ".%")
    if date_from:
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date_from):
            raise HTTPException(400, "Invalid date")
        qry = qry.gte("created_at", date_from + "T00:00:00+01:00")
    items, total, page, page_size = paged(qry, page, page_size)
    for a in items:
        a["email"] = _email(a["user_id"]) if a.get("user_id") else None
    return {"items": items, "total": total, "page": page, "page_size": page_size}
