"""Backup (all the shop's data in one file) and activity (who did what, when)."""
import gzip
import hmac
import json
import re
import time
import urllib.parse
import urllib.request
import uuid
from datetime import datetime, timedelta, timezone
from types import SimpleNamespace
from typing import Optional
from fastapi import APIRouter, Depends, Header, HTTPException
from fastapi.responses import Response
from ...core import sb, settings, current_user, audit, fetch_all, paged
from ...backup_xlsx import build_xlsx, xlsx_name

router = APIRouter(tags=["backup"])
# every table of the database (12); PDFs are left out (they are rebuilt from the documents' data)
TABLES = {"devices": "*", "sales": "*", "repairs": "*", "tasjil_checks": "*", "customers": "*", "supplier_payments": "*",
          "instalment_plans": "*", "instalment_payments": "*",
          "documents": "id,kind,number,ref_number,doc_date,client_name,client_address,client_mf,client_phone,items,timbre,notes,total_ttc,sale_id,customer_id,created_at,deleted_at,tva_rate,tva_note,regime,manual_no",
          "app_settings": "key,value,updated_at", "brands": "id,name,created_at", "audit_log": "*"}
# columns added by a later migration: if it is not run yet, the table is read without them
LATER = {"documents": ",tva_rate,tva_note,regime,manual_no"}
_EMAILS = {}


BUCKET = "backups"      # private Supabase Storage bucket (created on first use)
LINK_DAYS = 7           # the WhatsApp download link works this many days
KEEP_DAYS = 60          # older backup files are deleted from the bucket
ROBOT = SimpleNamespace(id=None)  # "user" of the weekly automatic backup


def build_backup():
    out, counts = {}, {}
    for t, cols in TABLES.items():
        key = "key" if t == "app_settings" else "id"
        try:
            out[t] = fetch_all(lambda: sb.table(t).select(cols).order(key))
        except Exception:
            try:  # migration 012 not run: same table without its new columns
                out[t] = fetch_all(lambda: sb.table(t).select(cols.replace(LATER[t], "")).order(key)) if t in LATER else []
            except Exception:
                out[t] = []  # table of a migration not run yet
        counts[t] = len(out[t])
    return {"app": "SmartStock TN", "version": 1, "created_at": datetime.now(timezone.utc).isoformat(), "counts": counts, "tables": out}


def _summary(counts):
    return ", ".join(f"{k} {v}" for k, v in counts.items())


@router.get("/backup")
def backup(user=Depends(current_user)):
    data = build_backup()
    audit(user, "backup.create", "backup", "-", _summary(data["counts"]))
    return data


XLSX = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"


@router.get("/backup/xlsx")
def backup_xlsx(user=Depends(current_user)):
    """Button "Télécharger": every list in one Excel file (one sheet each)."""
    data = build_backup()
    audit(user, "backup.create", "backup", "-", "Excel · " + _summary(data["counts"]))
    name = xlsx_name()
    return Response(build_xlsx(data), media_type=XLSX, headers={"Content-Disposition": f'attachment; filename="{name}"'})


def _get(url, timeout=30):
    with urllib.request.urlopen(url, timeout=timeout) as r:
        return r.read(4000).decode("utf-8", "replace")


def _phone():
    return "+" + re.sub(r"\D", "", settings.whatsapp_phone)


def channels():
    out = []
    if settings.textmebot_apikey:
        out.append("textmebot")
    if settings.telegram_bot_token and settings.telegram_chat_id:
        out.append("telegram")
    if settings.callmebot_apikey:
        out.append("callmebot")
    return out


def _textmebot(text, url):
    """WhatsApp from TextMeBot: the message, then the Excel file itself (by its link)."""
    base = "https://api.textmebot.com/send.php?"
    q = {"recipient": _phone(), "apikey": settings.textmebot_apikey}
    r = _get(base + urllib.parse.urlencode({**q, "text": text}))
    if re.search(r"(?i)error|invalid|not (connected|active)", r) and not re.search(r"(?i)success|sent|queued", r):
        raise RuntimeError(r[:160])
    time.sleep(3)  # leave time between two messages
    try:
        _get(base + urllib.parse.urlencode({**q, "document": url}), timeout=60)
    except Exception:
        pass  # the text already has the link


def _callmebot(text, url):
    r = _get("https://api.callmebot.com/whatsapp.php?" + urllib.parse.urlencode({"phone": _phone(), "text": text, "apikey": settings.callmebot_apikey}))
    if re.search(r"(?i)apikey is invalid|error|not activated", r) and not re.search(r"(?i)queued|sent", r):
        raise RuntimeError(r[:160])


def _telegram(text, raw, name):
    """Telegram bot: the Excel file itself, with the message as caption."""
    b = uuid.uuid4().hex
    body = b"".join([
        f'--{b}\r\nContent-Disposition: form-data; name="chat_id"\r\n\r\n{settings.telegram_chat_id}\r\n'.encode(),
        f'--{b}\r\nContent-Disposition: form-data; name="caption"\r\n\r\n'.encode(), text[:1000].encode(), b"\r\n",
        f'--{b}\r\nContent-Disposition: form-data; name="document"; filename="{name}"\r\nContent-Type: {XLSX}\r\n\r\n'.encode(), raw,
        f"\r\n--{b}--\r\n".encode()])
    req = urllib.request.Request(f"https://api.telegram.org/bot{settings.telegram_bot_token}/sendDocument", data=body,
                                 headers={"Content-Type": f"multipart/form-data; boundary={b}"})
    with urllib.request.urlopen(req, timeout=60) as r:
        if not json.loads(r.read()).get("ok"):
            raise RuntimeError("Telegram refused the file")


def _store(raw: bytes, name: str, mime: str):
    """Saves the file in the private bucket and returns a download link valid LINK_DAYS days."""
    st = sb.storage
    try:
        st.create_bucket(BUCKET, options={"public": False})
    except Exception:
        pass  # already exists
    b = st.from_(BUCKET)
    b.upload(name, raw, {"content-type": mime, "upsert": "true"})
    link = b.create_signed_url(name, LINK_DAYS * 86400)
    url = (link.get("signedURL") or link.get("signedUrl")) if isinstance(link, dict) else getattr(link, "signed_url", None)
    if url and url.startswith("/"):
        url = settings.supabase_url.rstrip("/") + "/storage/v1" + url
    try:  # clean old files
        limit = (datetime.now(timezone.utc) - timedelta(days=KEEP_DAYS)).strftime("%Y-%m-%d")
        old = [f["name"] for f in b.list() if (m := re.search(r"(\d{4}-\d{2}-\d{2})", f.get("name", ""))) and m.group(1) < limit]
        if old:
            b.remove(old)
    except Exception:
        pass
    return url


def push_backup(user, how):
    """Backup -> Excel file (+ technical JSON copy) in Supabase Storage -> sent to every channel that is set up."""
    chans = channels()
    if not chans:
        raise HTTPException(400, "Automatic sending is not set up yet (TEXTMEBOT_APIKEY, TELEGRAM_BOT_TOKEN or CALLMEBOT_APIKEY missing on Render)")
    data = build_backup()
    now = datetime.now(timezone(timedelta(hours=1)))  # Tunis time
    raw, name = build_xlsx(data), xlsx_name(now)
    try:
        url = _store(raw, name, XLSX)
        _store(gzip.compress(json.dumps(data, ensure_ascii=False, separators=(",", ":"), default=str).encode(), 9),
               name.replace(".xlsx", ".json.gz"), "application/gzip")  # exact copy, to restore everything if ever needed
    except Exception as e:
        raise HTTPException(500, f"Could not save the backup file in Supabase Storage ({str(e)[:150]})")
    c = data["counts"]
    text = (f"*Sauvegarde SmartStock* du {now:%d/%m/%Y à %H:%M} ({how})\n"
            f"{c.get('devices', 0)} téléphones, {c.get('sales', 0)} ventes, {c.get('documents', 0)} factures/devis, {c.get('customers', 0)} clients\n"
            f"Fichier Excel : {name} ({len(raw) // 1024 + 1} Ko)\n"
            f"Télécharger (lien valable {LINK_DAYS} jours) :\n{url}")
    sent, failed = [], []
    for ch in chans:
        try:
            {"textmebot": lambda: _textmebot(text, url), "callmebot": lambda: _callmebot(text, url), "telegram": lambda: _telegram(text, raw, name)}[ch]()
            sent.append(ch)
        except Exception as e:
            failed.append(f"{ch}: {str(e)[:100]}")
    if not sent:
        raise HTTPException(502, "Sending failed (" + "; ".join(failed) + "). The Excel file is saved in Supabase Storage")
    audit(user, "backup.create", "backup", name, f"Envoi {how} ({', '.join(sent)}) · " + _summary(c))
    return {"ok": True, "file": name, "size": len(raw), "link_days": LINK_DAYS, "counts": c, "sent": sent, "failed": failed}


@router.post("/backup/link")
def backup_link(user=Depends(current_user)):
    """Button "Envoyer sur WhatsApp" (computer): the Excel file is kept in Supabase Storage and the app gets a
    7-day download link to put in a WhatsApp message; you then choose the contact in WhatsApp."""
    data = build_backup()
    now = datetime.now(timezone(timedelta(hours=1)))  # Tunis time
    raw, name = build_xlsx(data), xlsx_name(now)
    try:
        url = _store(raw, name, XLSX)
    except Exception as e:
        raise HTTPException(500, f"Could not save the backup file in Supabase Storage ({str(e)[:150]})")
    audit(user, "backup.create", "backup", name, "WhatsApp (lien) · " + _summary(data["counts"]))
    return {"url": url, "file": name, "size": len(raw), "link_days": LINK_DAYS, "counts": data["counts"], "date": f"{now:%d/%m/%Y à %H:%M}"}


@router.post("/backup/send")
def backup_send(user=Depends(current_user)):
    """Button "Envoyer automatiquement sur WhatsApp"."""
    return push_backup(user, "manuel")


@router.post("/backup/cron")
def backup_cron(x_cron_key: str = Header(None)):
    """Called every week by GitHub Actions (.github/workflows/backup.yml) with the secret BACKUP_CRON_KEY."""
    if not settings.backup_cron_key or not x_cron_key or not hmac.compare_digest(x_cron_key, settings.backup_cron_key):
        raise HTTPException(401, "Wrong key")
    return push_backup(ROBOT, "automatique")


@router.get("/backup/config")
def backup_config(user=Depends(current_user)):
    p = re.sub(r"\D", "", settings.whatsapp_phone)
    return {"whatsapp": bool(channels()), "channels": channels(), "schedule": bool(settings.backup_cron_key),
            "phone": f"+{p[:3]} {p[3:5]} {p[5:8]} {p[8:]}" if len(p) == 11 else settings.whatsapp_phone}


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
