"""Facilités (instalments): total, deposit, number of months, first due date, then the payments.
Every number shown (paid, remaining, next due date, late) is worked out here from the plan and its payments."""
import calendar
from datetime import date, datetime, timedelta, timezone
from decimal import Decimal
from typing import Literal, Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, Field, field_validator, model_validator
from ...core import sb, current_user, audit, fetch_all

router = APIRouter(prefix="/instalments", tags=["instalments"])
TN = timezone(timedelta(hours=1))
D3 = Decimal("0.001")


def today():
    return datetime.now(TN).date()


def add_months(d, m):
    y, mo = divmod(d.month - 1 + m, 12)
    return d.replace(year=d.year + y, month=mo + 1, day=min(d.day, calendar.monthrange(d.year + y, mo + 1)[1]))


class PlanIn(BaseModel):
    client_name: str = Field(min_length=1, max_length=200)
    client_phone: Optional[str] = Field(None, max_length=60)
    description: str = Field(min_length=1, max_length=400)
    total: Decimal = Field(gt=0, le=100_000_000)
    deposit: Decimal = Field(Decimal("0"), ge=0)
    months: int = Field(ge=1, le=36)
    first_due: Optional[date] = None     # default: one month from today
    notes: Optional[str] = Field(None, max_length=1000)
    sale_id: Optional[str] = None
    customer_id: Optional[str] = None

    @field_validator("client_name", "client_phone", "description", "notes", mode="before")
    @classmethod
    def blank(cls, v):
        return None if v is None else (str(v).strip() or None)

    @model_validator(mode="after")
    def deposit_ok(self):
        if self.deposit >= self.total:
            raise ValueError("The deposit must be smaller than the total")
        return self


class PayIn(BaseModel):
    amount: Decimal = Field(gt=0, le=100_000_000)
    paid_at: Optional[date] = None
    note: Optional[str] = Field(None, max_length=300)


def schedule(p):
    """Due dates and the amount due at each one (the last one takes the rounding)."""
    total, dep, n = Decimal(str(p["total"])), Decimal(str(p["deposit"] or 0)), int(p["months"])
    each = ((total - dep) / n).quantize(D3)
    first = date.fromisoformat(str(p["first_due"])[:10])
    rows = [{"due": add_months(first, k).isoformat(), "amount": float(each if k < n - 1 else total - dep - each * (n - 1))} for k in range(n)]
    return rows


def state(p, pays):
    """paid, remaining, next due date, amount late, status (active / late / closed)."""
    total, dep = Decimal(str(p["total"])), Decimal(str(p["deposit"] or 0))
    paid = sum((Decimal(str(x["amount"])) for x in pays), Decimal("0"))
    sch, t = schedule(p), today()
    due_now = dep + sum((Decimal(str(r["amount"])) for r in sch if date.fromisoformat(r["due"]) <= t), Decimal("0"))
    remaining = max(total - paid, Decimal("0"))
    covered, nxt = paid - dep, None
    for r in sch:  # first due date not fully covered by the payments
        covered -= Decimal(str(r["amount"]))
        if covered < 0:
            nxt = {"due": r["due"], "amount": float(min(-covered, Decimal(str(r["amount"]))))}
            break
    late = max(due_now - paid, Decimal("0"))
    closed = bool(p.get("closed_at")) or remaining == 0
    return {**p, "paid": float(paid), "remaining": float(remaining), "late_amount": float(late), "next_due": None if closed else nxt,
            "status": "closed" if closed else "late" if late > 0 else "active",
            "days_late": (t - date.fromisoformat(nxt["due"])).days if (not closed and late > 0 and nxt) else 0}


def _plans():
    plans = fetch_all(lambda: sb.table("instalment_plans").select("*").is_("deleted_at", "null").order("id"))
    pays = {}
    for x in fetch_all(lambda: sb.table("instalment_payments").select("*").is_("deleted_at", "null").order("id")):
        pays.setdefault(x["plan_id"], []).append(x)
    return [state(p, pays.get(p["id"], [])) for p in plans]


@router.get("")
def list_plans(status: Literal["active", "late", "closed", "all"] = "all", q: Optional[str] = None, page: int = 1, page_size: int = 20, user=Depends(current_user)):
    rows = _plans()
    counts = {k: sum(r["status"] == k for r in rows) for k in ("active", "late", "closed")}
    counts["to_collect"] = round(sum(r["remaining"] for r in rows if r["status"] != "closed"), 3)
    if status != "all":
        rows = [r for r in rows if r["status"] == status]
    ql = (q or "").strip().lower()
    if ql:
        rows = [r for r in rows if ql in " ".join(str(r.get(k) or "") for k in ("client_name", "client_phone", "description")).lower()]
    rows.sort(key=lambda r: (r["status"] == "closed", -r["days_late"], (r["next_due"] or {}).get("due") or "9999"))
    page, page_size = max(1, page), min(max(1, page_size), 100)
    return {"items": rows[(page - 1) * page_size: page * page_size], "total": len(rows), "page": page, "page_size": page_size, "counts": counts}


@router.get("/{pid}")
def get_plan(pid: str, user=Depends(current_user)):
    p = sb.table("instalment_plans").select("*").eq("id", pid).is_("deleted_at", "null").execute().data
    if not p:
        raise HTTPException(404, "Instalment plan not found")
    pays = sb.table("instalment_payments").select("*").eq("plan_id", pid).is_("deleted_at", "null").order("paid_at").execute().data
    return {**state(p[0], pays), "payments": pays, "schedule": schedule(p[0])}


@router.post("", status_code=201)
def create_plan(p: PlanIn, user=Depends(current_user)):
    data = p.model_dump(mode="json")
    data["first_due"] = (p.first_due or add_months(today(), 1)).isoformat()
    if p.sale_id and sb.table("instalment_plans").select("id").eq("sale_id", p.sale_id).is_("deleted_at", "null").execute().data:
        raise HTTPException(409, "This sale already has an instalment plan")
    row = sb.table("instalment_plans").insert(data).execute().data[0]
    if p.deposit > 0:  # the deposit is the first payment
        sb.table("instalment_payments").insert({"plan_id": row["id"], "amount": str(p.deposit), "note": "Acompte"}).execute()
    audit(user, "instalment.create", "instalment", row["id"], f"{p.client_name}: {p.total} TND / {p.months} mois")
    return row


@router.post("/{pid}/payments", status_code=201)
def add_payment(pid: str, x: PayIn, user=Depends(current_user)):
    plan = get_plan(pid, user)
    if plan["status"] == "closed":
        raise HTTPException(400, "This plan is already paid / closed")
    if float(x.amount) > plan["remaining"] + 0.0005:
        raise HTTPException(400, f"Too much: only {plan['remaining']:.3f} TND left to pay")
    data = {"plan_id": pid, "amount": str(x.amount), "note": x.note}
    if x.paid_at:
        data["paid_at"] = datetime.combine(x.paid_at, datetime.min.time(), TN).replace(hour=12).isoformat()
    row = sb.table("instalment_payments").insert(data).execute().data[0]
    if plan["remaining"] - float(x.amount) <= 0.0005:
        sb.table("instalment_plans").update({"closed_at": datetime.now(timezone.utc).isoformat()}).eq("id", pid).execute()
    audit(user, "instalment.pay", "instalment", pid, f"{x.amount} TND — {plan['client_name']}")
    return row


@router.delete("/payments/{pay_id}")
def delete_payment(pay_id: str, user=Depends(current_user)):
    r = sb.table("instalment_payments").select("*").eq("id", pay_id).is_("deleted_at", "null").execute().data
    if not r:
        raise HTTPException(404, "Payment not found")
    sb.table("instalment_payments").update({"deleted_at": datetime.now(timezone.utc).isoformat()}).eq("id", pay_id).execute()
    sb.table("instalment_plans").update({"closed_at": None}).eq("id", r[0]["plan_id"]).execute()   # money removed: the plan is open again
    audit(user, "instalment.unpay", "instalment", r[0]["plan_id"], f"{r[0]['amount']} TND removed")
    return {"ok": True}


@router.delete("/{pid}")
def delete_plan(pid: str, user=Depends(current_user)):
    plan = get_plan(pid, user)
    sb.table("instalment_plans").update({"deleted_at": datetime.now(timezone.utc).isoformat()}).eq("id", pid).execute()
    audit(user, "instalment.delete", "instalment", pid, plan["client_name"])
    return {"ok": True}
