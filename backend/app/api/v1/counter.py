"""Comptoir (counter): open the cash register, sell several phones in one ticket (cash, instalments or mixed),
close the register with the drawer count. Counter agents sell with a 4-digit PIN; the owner code protects
opening, closing and leaving the counter.

Agent mode is a kiosk lock: the shop device stays signed in with the owner's account, the agent's PIN
only says who is selling (every sale is stamped with the agent)."""
import hashlib
import hmac
import os
import time
import uuid
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal
from typing import List, Literal, Optional
from fastapi import APIRouter, Depends, Header, HTTPException
from pydantic import BaseModel, Field, field_validator, model_validator
from ...core import sb, settings, current_user, audit, fetch_all

router = APIRouter(prefix="/counter", tags=["counter"])
TN = timezone(timedelta(hours=1))
Q3 = Decimal("0.001")


# ---------------------------------------------------------------- PIN codes
def hash_pin(pin: str) -> str:
    salt = os.urandom(12).hex()
    return "pbkdf2$" + salt + "$" + hashlib.pbkdf2_hmac("sha256", pin.encode(), bytes.fromhex(salt), 60_000).hex()


def pin_ok(pin: str, stored: Optional[str]) -> bool:
    try:
        _, salt, h = (stored or "").split("$")
        return hmac.compare_digest(hashlib.pbkdf2_hmac("sha256", str(pin).encode(), bytes.fromhex(salt), 60_000).hex(), h)
    except Exception:
        return False


_TRIES = {}  # who -> (failures, locked_until): 5 wrong codes = 60 s pause (a 4-digit code cannot be guessed)


def _check(who, pin, stored):
    n, until = _TRIES.get(who, (0, 0))
    if until > time.time():
        raise HTTPException(429, f"Too many wrong codes. Wait {int(until - time.time()) + 1} s")
    if pin_ok(pin, stored):
        _TRIES.pop(who, None)
        return
    n += 1
    _TRIES[who] = (0, time.time() + 60) if n >= 5 else (n, 0)
    raise HTTPException(403, "Wrong code")


PIN = Field(pattern=r"^\d{4}$")


def _owner_hash():
    r = sb.table("app_settings").select("value").eq("key", "counter").execute().data
    return ((r[0].get("value") or {}) if r else {}).get("owner_pin")


def owner_check(pin):
    """The owner code, when one is set, is needed to open / close the register and to leave the counter."""
    h = _owner_hash()
    if not h:
        return
    if not pin:
        raise HTTPException(403, "Owner code needed")
    _check("owner", pin, h)


# signed agent token (12 h): sent back in the X-Agent header, so each sale carries the agent who made it
def _sign(s):
    return hmac.new(settings.supabase_service_key.encode(), s.encode(), hashlib.sha256).hexdigest()[:32]


def make_token(agent_id):
    body = f"{agent_id}.{int(time.time()) + 12 * 3600}"
    return body + "." + _sign(body)


def agent_of(token):
    """The agent of a token, or None (owner at the counter). A bad or expired token is refused."""
    if not token:
        return None
    try:
        aid, exp, sig = token.split(".")
        assert hmac.compare_digest(sig, _sign(f"{aid}.{exp}")) and int(exp) > time.time()
    except Exception:
        raise HTTPException(403, "Agent session ended: type your code again")
    r = sb.table("counter_agents").select("id,name,can_add,active").eq("id", aid).is_("deleted_at", "null").execute().data
    if not r or not r[0]["active"]:
        raise HTTPException(403, "This agent is switched off")
    return r[0]


# ---------------------------------------------------------------- sessions
def open_session():
    r = sb.table("cash_sessions").select("*").is_("closed_at", "null").execute().data
    return r[0] if r else None


def _f(v):
    return float(v or 0)


def drawer(sess, until=None):
    """What should be in the drawer: opening float + cash received since the opening (sales paid in cash, cash part
    of mixed payments, sales made elsewhere in the app without instalments, instalment payments and deposits,
    delivered repairs) - cash refunds of cancelled sales. Card / transfer / cheque are counted apart."""
    lo, hi = sess["opened_at"], until or datetime.now(timezone.utc).isoformat()
    on_credit = {p["sale_id"] for p in fetch_all(lambda: sb.table("instalment_plans").select("sale_id").not_.is_("sale_id", "null").is_("deleted_at", "null").order("id"))}

    def cash_of(s):
        m = s.get("payment_method")
        if m == "mixte":
            return _f(s.get("cash_part"))
        if m == "facilite" or s["id"] in on_credit:
            return 0.0
        return _f(s.get("sale_price"))
    out = {"opening": _f(sess["opening_float"]), "sales_cash": 0.0, "sales_count": 0, "sales_total": 0.0, "instalments": 0.0,
           "repairs": 0.0, "refunds": 0.0, "other": 0.0, "other_by": {"carte": 0.0, "virement": 0.0, "cheque": 0.0}}
    for s in fetch_all(lambda: sb.table("sales").select("id,sale_price,payment_method,cash_part,other_part,other_method,cancelled_at,sale_date").gte("sale_date", lo).lte("sale_date", hi).order("id")):
        if s.get("cancelled_at"):
            continue
        out["sales_count"] += 1
        out["sales_total"] += _f(s.get("sale_price"))
        out["sales_cash"] += cash_of(s)
        if s.get("payment_method") == "mixte" and s.get("other_part"):
            out["other"] += _f(s["other_part"])
            k = s.get("other_method") or "carte"
            out["other_by"][k] = out["other_by"].get(k, 0.0) + _f(s["other_part"])
    for s in fetch_all(lambda: sb.table("sales").select("id,sale_price,payment_method,cash_part,cancelled_at").gte("cancelled_at", lo).lte("cancelled_at", hi).order("id")):
        out["refunds"] += cash_of(s)
    for p in fetch_all(lambda: sb.table("instalment_payments").select("id,amount").is_("deleted_at", "null").gte("paid_at", lo).lte("paid_at", hi).order("id")):
        out["instalments"] += _f(p["amount"])
    for r in fetch_all(lambda: sb.table("repairs").select("id,price").eq("status", "delivered").is_("deleted_at", "null").gte("delivered_at", lo).lte("delivered_at", hi).order("id")):
        out["repairs"] += _f(r.get("price"))
    out["expected"] = out["opening"] + out["sales_cash"] + out["instalments"] + out["repairs"] - out["refunds"]
    return {k: (round(v, 3) if isinstance(v, float) else {a: round(b, 3) for a, b in v.items()} if isinstance(v, dict) else v) for k, v in out.items()}


def _last_closed():
    r = sb.table("cash_sessions").select("*").not_.is_("closed_at", "null").order("closed_at", desc=True).limit(1).execute().data
    if not r:
        return None
    return max(r, key=lambda x: str(x["closed_at"]))  # (the order is not guaranteed in tests)


@router.get("/state")
def state(x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    """Everything the counter screen needs: open session (+ drawer so far), last closing, agents (names only)."""
    sess = open_session()
    agents = sb.table("counter_agents").select("id,name,active,can_add").is_("deleted_at", "null").eq("active", True).order("name").execute().data
    agent = None
    if x_agent:
        try:
            agent = agent_of(x_agent)
        except HTTPException:
            agent = None
    return {"session": sess, "drawer": drawer(sess) if sess else None, "last": _last_closed(), "owner_pin": bool(_owner_hash()),
            "agents": sorted(agents, key=lambda a: a["name"].lower()), "agent": agent}


class OpenIn(BaseModel):
    opening_float: Decimal = Field(ge=0, le=10_000_000)
    owner_pin: Optional[str] = None


@router.post("/open", status_code=201)
def open_register(o: OpenIn, user=Depends(current_user)):
    if open_session():
        raise HTTPException(409, "The cash register is already open")
    owner_check(o.owner_pin)
    row = sb.table("cash_sessions").insert({"opened_at": datetime.now(timezone.utc).isoformat(), "opening_float": str(o.opening_float.quantize(Q3)), "opened_by": user.email if hasattr(user, "email") else None}).execute().data[0]
    audit(user, "cash.open", "cash_session", row["id"], f"fond de caisse {o.opening_float}")
    return row


class CloseIn(BaseModel):
    counted: Decimal = Field(ge=0, le=100_000_000)
    left_for_next: Decimal = Field(Decimal("0"), ge=0, le=100_000_000)
    details: Optional[dict] = None
    notes: Optional[str] = Field(None, max_length=500)
    owner_pin: Optional[str] = None

    @model_validator(mode="after")
    def left_ok(self):
        if self.left_for_next > self.counted:
            raise ValueError("You cannot leave more than what was counted")
        return self


@router.post("/close")
def close_register(c: CloseIn, user=Depends(current_user)):
    sess = open_session()
    if not sess:
        raise HTTPException(409, "The cash register is not open")
    owner_check(c.owner_pin)
    now = datetime.now(timezone.utc).isoformat()
    d = drawer(sess, now)
    diff = round(float(c.counted) - d["expected"], 3)
    data = {"closed_at": now, "closed_by": getattr(user, "email", None), "expected": str(d["expected"]), "counted": str(c.counted.quantize(Q3)),
            "difference": str(diff), "left_for_next": str(c.left_for_next.quantize(Q3)), "other_payments": str(d["other"]),
            "details": {"count": c.details or {}, "drawer": d}, "notes": c.notes}
    sb.table("cash_sessions").update(data).eq("id", sess["id"]).execute()
    audit(user, "cash.close", "cash_session", sess["id"], f"attendu {d['expected']} · compté {c.counted} · écart {diff}")
    return {**sess, **data}


@router.get("/sessions")
def sessions(limit: int = 30, user=Depends(current_user)):
    r = sb.table("cash_sessions").select("*").order("opened_at", desc=True).limit(min(max(limit, 1), 100)).execute().data
    return sorted(r, key=lambda x: str(x["opened_at"]), reverse=True)


# ---------------------------------------------------------------- agents
class UnlockIn(BaseModel):
    agent_id: str
    pin: str


@router.post("/unlock")
def unlock(u: UnlockIn, user=Depends(current_user)):
    r = sb.table("counter_agents").select("*").eq("id", u.agent_id).is_("deleted_at", "null").execute().data
    if not r or not r[0]["active"]:
        raise HTTPException(404, "Agent not found")
    _check("agent:" + u.agent_id, u.pin, r[0]["pin_hash"])
    a = {k: r[0][k] for k in ("id", "name", "can_add")}
    return {"token": make_token(a["id"]), "agent": a}


class PinIn(BaseModel):
    pin: str


@router.post("/owner-check")
def owner_check_route(p: PinIn, user=Depends(current_user)):
    owner_check(p.pin)
    return {"ok": True}


class OwnerPinIn(BaseModel):
    pin: str = PIN
    old_pin: Optional[str] = None


@router.put("/owner-pin")
def set_owner_pin(p: OwnerPinIn, x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    if x_agent:
        raise HTTPException(403, "Only the owner can do this")
    if _owner_hash():
        owner_check(p.old_pin)
    sb.table("app_settings").upsert({"key": "counter", "value": {"owner_pin": hash_pin(p.pin)}}).execute()
    audit(user, "counter.owner_pin", "settings", "counter", "code propriétaire changé")
    return {"ok": True}


class AgentIn(BaseModel):
    name: str = Field(min_length=1, max_length=60)
    phone: Optional[str] = Field(None, max_length=40)
    pin: str = PIN
    can_add: bool = True

    @field_validator("name", "phone", mode="before")
    @classmethod
    def tidy(cls, v):
        return None if v is None else (" ".join(str(v).split()) or None)


class AgentEdit(BaseModel):
    name: Optional[str] = Field(None, min_length=1, max_length=60)
    phone: Optional[str] = Field(None, max_length=40)
    pin: Optional[str] = Field(None, pattern=r"^\d{4}$")
    can_add: Optional[bool] = None
    active: Optional[bool] = None

    @field_validator("name", "phone", mode="before")
    @classmethod
    def tidy(cls, v):
        return None if v is None else (" ".join(str(v).split()) or None)


def _no_agent(x_agent):
    if x_agent:
        raise HTTPException(403, "Only the owner can manage the agents")


def _name_free(name, but=None):
    for a in sb.table("counter_agents").select("id,name").is_("deleted_at", "null").execute().data:
        if a["name"].lower() == name.lower() and a["id"] != but:
            raise HTTPException(409, f"An agent called {a['name']} already exists")


def _day_bounds(d: date):
    return d.isoformat() + "T00:00:00+01:00", d.isoformat() + "T23:59:59+01:00"


@router.get("/agents")
def agents(x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    """Agents with their sales today and this month (the PIN is never sent)."""
    _no_agent(x_agent)
    rows = sb.table("counter_agents").select("id,name,phone,can_add,active,created_at").is_("deleted_at", "null").execute().data
    today = datetime.now(TN).date()
    lo, _ = _day_bounds(today.replace(day=1))
    _, hi = _day_bounds(today)
    stats = {}
    for s in fetch_all(lambda: sb.table("sales").select("id,agent_id,sale_price,sale_date,cancelled_at").not_.is_("agent_id", "null").gte("sale_date", lo).lte("sale_date", hi).order("id")):
        if s.get("cancelled_at"):
            continue
        e = stats.setdefault(s["agent_id"], {"day_count": 0, "day_total": 0.0, "month_count": 0, "month_total": 0.0})
        e["month_count"] += 1
        e["month_total"] += _f(s.get("sale_price"))
        if _tn_day(s["sale_date"]) == today.isoformat():
            e["day_count"] += 1
            e["day_total"] += _f(s.get("sale_price"))
    for a in rows:
        a.pop("pin_hash", None)
        a.update({k: round(v, 3) for k, v in stats.get(a["id"], {"day_count": 0, "day_total": 0.0, "month_count": 0, "month_total": 0.0}).items()})
    return {"agents": sorted(rows, key=lambda a: (not a["active"], a["name"].lower())), "owner_pin": bool(_owner_hash())}


def _tn_day(ts):
    return datetime.fromisoformat(str(ts).replace("Z", "+00:00")).astimezone(TN).date().isoformat()


@router.post("/agents", status_code=201)
def add_agent(a: AgentIn, x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    _no_agent(x_agent)
    _name_free(a.name)
    row = sb.table("counter_agents").insert({"name": a.name, "phone": a.phone, "pin_hash": hash_pin(a.pin), "can_add": a.can_add, "active": True}).execute().data[0]
    audit(user, "agent.create", "counter_agent", row["id"], a.name)
    return {k: row.get(k) for k in ("id", "name", "phone", "can_add", "active")}


@router.patch("/agents/{aid}")
def edit_agent(aid: str, e: AgentEdit, x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    _no_agent(x_agent)
    r = sb.table("counter_agents").select("id,name").eq("id", aid).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Agent not found")
    data = e.model_dump(exclude_unset=True)
    if data.get("name"):
        _name_free(data["name"], aid)
    elif "name" in data:
        raise HTTPException(400, "Enter the agent's name")
    if "pin" in data:
        pin = data.pop("pin")
        if pin:
            data["pin_hash"] = hash_pin(pin)
            _TRIES.pop("agent:" + aid, None)
    if data:
        sb.table("counter_agents").update(data).eq("id", aid).execute()
    audit(user, "agent.update", "counter_agent", aid, ", ".join(("code" if k == "pin_hash" else k) for k in data))
    return {"ok": True}


@router.delete("/agents/{aid}")
def del_agent(aid: str, x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    """The agent disappears from the list; his sales keep his name."""
    _no_agent(x_agent)
    sb.table("counter_agents").update({"deleted_at": datetime.now(timezone.utc).isoformat(), "active": False}).eq("id", aid).execute()
    audit(user, "agent.delete", "counter_agent", aid, "")
    return {"ok": True}


# ---------------------------------------------------------------- checkout
class Line(BaseModel):
    device_id: str
    price: Decimal = Field(ge=0, le=100_000_000)


class CheckoutIn(BaseModel):
    items: List[Line] = Field(min_length=1, max_length=20)
    client_name: Optional[str] = Field(None, max_length=200)
    client_phone: Optional[str] = Field(None, max_length=60)
    customer_id: Optional[str] = None
    method: Literal["especes", "facilite", "mixte"] = "especes"
    cash_given: Optional[Decimal] = Field(None, ge=0, le=100_000_000)   # especes: money handed over (for the change)
    cash_part: Optional[Decimal] = Field(None, ge=0, le=100_000_000)    # mixte: part paid in cash
    other_method: Optional[Literal["carte", "virement", "cheque"]] = None
    deposit: Decimal = Field(Decimal("0"), ge=0, le=100_000_000)        # facilite
    months: Optional[int] = Field(None, ge=1, le=36)
    first_due: Optional[date] = None
    notes: Optional[str] = Field(None, max_length=500)

    @field_validator("client_name", "client_phone", "notes", mode="before")
    @classmethod
    def blank(cls, v):
        return None if v is None else (str(v).strip() or None)

    @model_validator(mode="after")
    def payment_ok(self):
        ids = [i.device_id for i in self.items]
        if len(set(ids)) != len(ids):
            raise ValueError("The same phone is twice in the cart")
        total = sum((i.price for i in self.items), Decimal("0"))
        if self.method == "especes" and self.cash_given is not None and self.cash_given < total:
            raise ValueError("The cash received is less than the total")
        if self.method == "mixte":
            if self.cash_part is None or not (0 < self.cash_part < total):
                raise ValueError("Mixed payment: the cash part must be more than 0 and less than the total")
            if not self.other_method:
                raise ValueError("Mixed payment: choose card, transfer or cheque for the rest")
        if self.method == "facilite":
            if not self.client_name:
                raise ValueError("Instalments: enter the client's name")
            if not self.months:
                raise ValueError("Instalments: enter the number of months")
            if self.deposit >= total:
                raise ValueError("The deposit must be smaller than the total")
        return self


def _add_months(d, m):
    y, mo = d.year + (d.month - 1 + m) // 12, (d.month - 1 + m) % 12 + 1
    for day in (d.day, 30, 29, 28):
        try:
            return date(y, mo, day)
        except ValueError:
            pass


def _split(total, parts):
    """Share an amount between the phones of the cart in proportion of their prices (the last one takes the rounding)."""
    whole = sum(parts) or Decimal("1")
    out, done = [], Decimal("0")
    for i, p in enumerate(parts):
        v = (total - done) if i == len(parts) - 1 else (total * p / whole).quantize(Q3)
        out.append(v)
        done += v
    return out


@router.post("/checkout", status_code=201)
def checkout(c: CheckoutIn, x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    agent = agent_of(x_agent)
    sess = open_session()
    if not sess:
        raise HTTPException(409, "Open the cash register first")
    devs = {d["id"]: d for d in sb.table("devices").select("id,model,imei1,imei2,serial_number,status,category,sajalni_status,color,ram,rom,brand,is_repair,deleted_at").in_("id", [i.device_id for i in c.items]).execute().data}
    for i in c.items:
        d = devs.get(i.device_id)
        if not d or d.get("deleted_at"):
            raise HTTPException(404, "A phone of the cart was not found")
        if d["status"] != "in_stock":
            raise HTTPException(409, f"{d.get('model') or 'A phone'} ({d.get('imei1') or d.get('serial_number') or '—'}) is no longer in stock")
    from .sales import find_customer
    total = sum((i.price for i in c.items), Decimal("0"))
    cid = c.customer_id or find_customer(c.client_name)
    if not cid and c.client_name and c.method == "facilite":
        try:
            cid = sb.table("customers").insert({"name": c.client_name, "phone": c.client_phone}).execute().data[0]["id"]
        except Exception:
            cid = None
    prices = [i.price for i in c.items]
    cash_parts = _split(c.cash_part, prices) if c.method == "mixte" else [None] * len(prices)
    order = str(uuid.uuid4())
    seller = agent["name"] if agent else (getattr(user, "email", None) or "Comptoir")
    done = []
    try:
        for i, cp in zip(c.items, cash_parts):
            sid = sb.rpc("sell_device", {"p_device_id": i.device_id, "p_price": str(i.price), "p_seller": seller, "p_notes": c.notes,
                                         "p_client": c.client_name}).execute().data
            done.append((sid, i))
            extra = {"payment_method": c.method, "order_id": order, "session_id": sess["id"],
                     "agent_id": agent["id"] if agent else None, "agent_name": agent["name"] if agent else None}
            if cid:
                extra["customer_id"] = cid
            if c.method == "mixte":
                extra.update(cash_part=str(cp), other_part=str(i.price - cp), other_method=c.other_method)
            elif c.method == "especes":
                extra.update(cash_part=str(i.price))
            sb.table("sales").update(extra).eq("id", sid).execute()
    except Exception as e:
        # put back the phones already sold: the cart is all or nothing
        now = datetime.now(timezone.utc).isoformat()
        for sid, i in done:
            sb.table("sales").update({"cancelled_at": now, "cancel_reason": "Vente au comptoir interrompue"}).eq("id", sid).execute()
            sb.table("devices").update({"status": "in_stock", "updated_at": now}).eq("id", i.device_id).execute()
        if "DEVICE_NOT_AVAILABLE" in str(e):
            raise HTTPException(409, "A phone of the cart was just sold on another screen")
        raise HTTPException(400, "Sale failed: " + str(getattr(e, "message", None) or e)[:200])
    plan = None
    if c.method == "facilite":
        desc = " + ".join(" ".join(x for x in [devs[i.device_id].get("model") or "Téléphone", devs[i.device_id].get("imei1") and "IMEI " + devs[i.device_id]["imei1"]] if x) for i in c.items)
        first = c.first_due or _add_months(datetime.now(TN).date(), 1)
        plan = sb.table("instalment_plans").insert({"sale_id": done[0][0], "customer_id": cid, "client_name": c.client_name, "client_phone": c.client_phone,
                                                     "description": desc[:400], "total": str(total), "deposit": str(c.deposit), "months": c.months,
                                                     "first_due": first.isoformat(), "notes": "Vente au comptoir"}).execute().data[0]
        if c.deposit > 0:
            sb.table("instalment_payments").insert({"plan_id": plan["id"], "amount": str(c.deposit), "note": "Acompte", "paid_at": datetime.now(timezone.utc).isoformat()}).execute()
    sales = sb.table("sales").select("id,invoice_no,sale_date,sale_price,device_id").in_("id", [s for s, _ in done]).execute().data
    by = {s["id"]: s for s in sales}
    out = [{**by.get(sid, {"id": sid}), "device": devs[i.device_id]} for sid, i in done]
    change = float(c.cash_given - total) if c.method == "especes" and c.cash_given is not None else 0.0
    audit(user, "counter.sale", "order", order, f"{len(done)} tél. · {total} TND · {c.method}" + (f" · agent {agent['name']}" if agent else ""))
    return {"order_id": order, "sales": out, "invoice_no": out[0].get("invoice_no"), "total": float(total), "change": round(change, 3),
            "customer_id": cid, "plan": plan, "agent": agent and {"id": agent["id"], "name": agent["name"]}, "method": c.method,
            "cash_part": float(c.cash_part) if c.cash_part is not None else None, "other_method": c.other_method}


@router.get("/my-sales")
def my_sales(x_agent: Optional[str] = Header(None), user=Depends(current_user)):
    """Today's sales: an agent sees only his own, the owner sees all of them."""
    agent = agent_of(x_agent)
    lo, hi = _day_bounds(datetime.now(TN).date())
    q = sb.table("sales").select("id,sale_date,sale_price,client_name,payment_method,agent_name,seller_name,cancelled_at,devices(model)").gte("sale_date", lo).lte("sale_date", hi)
    if agent:
        q = q.eq("agent_id", agent["id"])
    rows = [s for s in q.order("sale_date", desc=True).execute().data if not s.get("cancelled_at")]
    rows.sort(key=lambda s: str(s["sale_date"]), reverse=True)
    return {"items": rows, "count": len(rows), "total": round(sum(_f(s.get("sale_price")) for s in rows), 3), "agent": agent and agent["name"]}
