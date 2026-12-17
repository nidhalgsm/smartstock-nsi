"""Caisse (cash register) for any period + monthly report.
Cash = money really received: sales on their day (a sale on instalments counts through its payments),
delivered repairs, instalment payments; minus refunds of cancelled sales on the day they were cancelled."""
from collections import defaultdict
from datetime import date, datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, fetch_all, clean_date
from ...payload import norm_model

router = APIRouter(tags=["cash"])
TN = timezone(timedelta(hours=1))   # Tunisia, no daylight saving


def tn_day(ts):
    return datetime.fromisoformat(str(ts).replace("Z", "+00:00")).astimezone(TN).date().isoformat()


def bounds(a, b):
    return a + "T00:00:00+01:00", b + "T23:59:59+01:00"


def _period(a, b):
    if not (clean_date(a) and clean_date(b)) or a > b:
        raise HTTPException(400, "Invalid period")
    if (date.fromisoformat(b) - date.fromisoformat(a)).days > 1100:
        raise HTTPException(400, "Period too long (3 years maximum)")


def cash_data(a, b):
    lo, hi = bounds(a, b)
    on_credit = {p["sale_id"] for p in fetch_all(lambda: sb.table("instalment_plans").select("sale_id").not_.is_("sale_id", "null").is_("deleted_at", "null").order("id"))}
    days = defaultdict(lambda: {"sales": 0.0, "sales_count": 0, "repairs": 0.0, "repairs_count": 0, "instalments": 0.0, "instalments_count": 0, "refunds": 0.0, "refunds_count": 0})
    for s in fetch_all(lambda: sb.table("sales").select("id,sale_date,sale_price").gte("sale_date", lo).lte("sale_date", hi).order("id")):
        if s["id"] not in on_credit:
            d = days[tn_day(s["sale_date"])]; d["sales"] += float(s["sale_price"] or 0); d["sales_count"] += 1
    for s in fetch_all(lambda: sb.table("sales").select("id,cancelled_at,sale_price").gte("cancelled_at", lo).lte("cancelled_at", hi).order("id")):
        if s["id"] not in on_credit and s["sale_price"]:
            d = days[tn_day(s["cancelled_at"])]; d["refunds"] += float(s["sale_price"]); d["refunds_count"] += 1
    for r in fetch_all(lambda: sb.table("repairs").select("id,delivered_at,price").eq("status", "delivered").is_("deleted_at", "null").gte("delivered_at", lo).lte("delivered_at", hi).order("id")):
        d = days[tn_day(r["delivered_at"])]; d["repairs"] += float(r["price"] or 0); d["repairs_count"] += 1
    for p in fetch_all(lambda: sb.table("instalment_payments").select("id,paid_at,amount").is_("deleted_at", "null").gte("paid_at", lo).lte("paid_at", hi).order("id")):
        d = days[tn_day(p["paid_at"])]; d["instalments"] += float(p["amount"]); d["instalments_count"] += 1
    rows = []
    for k in sorted(days, reverse=True):  # most recent day first
        d = days[k]; rows.append({"date": k, **{x: round(v, 3) if isinstance(v, float) else v for x, v in d.items()},
                                  "total": round(d["sales"] + d["repairs"] + d["instalments"] - d["refunds"], 3)})
    tot = {x: round(sum(r[x] for r in rows), 3) for x in ("sales", "sales_count", "repairs", "repairs_count", "instalments", "instalments_count", "refunds", "refunds_count", "total")}
    return {"from": a, "to": b, "days": rows, "totals": tot}


@router.get("/cash")
def cash(date_from: str, date_to: str, user=Depends(current_user)):
    _period(date_from, date_to)
    return cash_data(date_from, date_to)


def month_bounds(m):
    y, mo = int(m[:4]), int(m[5:7])
    first = date(y, mo, 1)
    nxt = date(y + (mo == 12), mo % 12 + 1, 1)
    return first.isoformat(), (nxt - timedelta(days=1)).isoformat()


def month_stats(m):
    a, b = month_bounds(m)
    lo, hi = bounds(a, b)
    from .dashboard import revenue_sales, _iso  # instalments count in the month they were fully paid
    sales = revenue_sales(_iso(lo), _iso(hi), "id,sale_date,sale_price,devices(model,purchase_price)")
    revenue = sum(float(s["sale_price"] or 0) for s in sales)
    margin = sum(float(s["sale_price"]) - float(s["devices"]["purchase_price"]) for s in sales
                 if s["sale_price"] is not None and s.get("devices") and s["devices"].get("purchase_price") is not None)
    models = {}
    for s in sales:
        n = norm_model((s.get("devices") or {}).get("model")) or "—"
        e = models.setdefault(n.lower(), {"model": n, "count": 0, "revenue": 0.0}); e["count"] += 1; e["revenue"] += float(s["sale_price"] or 0)
    bought = fetch_all(lambda: sb.table("devices").select("id,purchase_price").is_("deleted_at", "null").eq("is_repair", False).gte("purchase_date", lo).lte("purchase_date", hi).order("id"))
    c = cash_data(a, b)["totals"]
    return {"month": m, "from": a, "to": b, "sales_count": len(sales), "revenue": round(revenue, 3), "margin": round(margin, 3),
            "no_price": sum(s["sale_price"] is None for s in sales), "cash": c["total"], "repairs_count": c["repairs_count"], "repairs": c["repairs"],
            "instalments": c["instalments"], "refunds": c["refunds"], "refunds_count": c["refunds_count"],
            "bought_count": len(bought), "bought_value": round(sum(float(d["purchase_price"] or 0) for d in bought), 3),
            "top_models": sorted(models.values(), key=lambda e: (-e["count"], -e["revenue"]))[:8]}


@router.get("/reports/monthly")
def monthly(month: str, user=Depends(current_user)):
    try:
        y, mo = int(month[:4]), int(month[5:7]); assert len(month) == 7 and month[4] == "-" and 1 <= mo <= 12 and 2000 <= y <= 2100
    except Exception:
        raise HTTPException(400, "Month must look like 2026-11")
    prev = f"{y - (mo == 1)}-{(mo - 2) % 12 + 1:02d}"
    stock = fetch_all(lambda: sb.table("devices").select("id,purchase_price,purchase_date,category,sajalni_status,is_repair").eq("status", "in_stock").is_("deleted_at", "null").order("id"))
    old = (datetime.now(timezone.utc) - timedelta(days=30)).isoformat()
    return {"this": month_stats(month), "prev": month_stats(prev),
            "stock": {"count": len(stock), "value": round(sum(float(d["purchase_price"] or 0) for d in stock), 3),
                      "slow": sum(str(d["purchase_date"]) < old for d in stock),
                      "to_check": sum(d["category"] == "parallele" and not d.get("is_repair") and not d["sajalni_status"] for d in stock)}}
