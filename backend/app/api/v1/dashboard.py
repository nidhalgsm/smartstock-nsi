from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, fetch_all, clean_date

TN = timezone(timedelta(hours=1))  # Tunisia, no daylight saving

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


def credit_plans():
    """Sales on instalments (facilités): sale_id -> date the client finished paying (None = still paying).
    Such a sale counts in the revenue only on that date, never before."""
    try:
        rows = fetch_all(lambda: sb.table("instalment_plans").select("id,sale_id,closed_at").not_.is_("sale_id", "null").is_("deleted_at", "null").order("id"))
    except Exception:
        return {}  # migration 011 not run: no instalments
    return {p["sale_id"]: p.get("closed_at") for p in rows}


def revenue_sales(lo, hi, cols="id,sale_date,sale_price,devices(purchase_price)"):
    """Sales that make the revenue between lo and hi (ISO times), each with the time it counts:
    a normal sale on its sale date, a sale on instalments on the day it was fully paid."""
    credit = credit_plans()
    rows = [dict(s, counted_at=s["sale_date"]) for s in fetch_all(lambda: sb.table("sales").select(cols).is_("cancelled_at", "null")
            .gte("sale_date", lo).lte("sale_date", hi).order("id")) if s["id"] not in credit]
    done = {sid: at for sid, at in credit.items() if at and lo <= _iso(at) <= hi}
    ids = list(done)
    for i in range(0, len(ids), 150):
        for s in sb.table("sales").select(cols).in_("id", ids[i:i + 150]).is_("cancelled_at", "null").execute().data:
            rows.append(dict(s, counted_at=done[s["id"]]))
    return rows


def _iso(ts):
    """Any database time -> comparable UTC ISO string."""
    return datetime.fromisoformat(str(ts).replace("Z", "+00:00")).astimezone(timezone.utc).isoformat()


def _summary_python():  # fallback if migration 007 has not been run yet (slower: reads every row)
    devs = fetch_all(lambda: sb.table("devices").select("category,status,purchase_price,sajalni_status").is_("deleted_at", "null").order("id"))
    stock = [d for d in devs if d["status"] == "in_stock"]
    open_credit = {k for k, v in credit_plans().items() if not v}
    sales = [s for s in fetch_all(lambda: sb.table("sales").select("id,sale_price, devices(purchase_price)").is_("cancelled_at", "null").order("id"))
             if s["id"] not in open_credit]  # instalments still being paid: not revenue yet
    priced = [s for s in sales if s["sale_price"] is not None and s["devices"] and s["devices"]["purchase_price"] is not None]
    return {
        "in_stock": len(stock),
        "blocked_in_stock": sum(d["sajalni_status"] in ("non_autorise", "bloque") for d in stock),
        "sold": sum(d["status"] == "sold" for d in devs),
        "tunisien": sum(d["category"] == "tunisien" for d in stock),
        "parallele": sum(d["category"] == "parallele" for d in stock),
        "stock_value_tnd": sum(float(d["purchase_price"] or 0) for d in stock),
        "revenue_tnd": sum(float(s["sale_price"]) for s in sales if s["sale_price"] is not None),
        "gross_margin_tnd": sum(float(s["sale_price"]) - float(s["devices"]["purchase_price"]) for s in priced),
    }


@router.get("/period")
def period(date_from: str, date_to: str, user=Depends(current_user)):
    """Sales of a period (dashboard filter): totals + revenue per day (Tunisia time)."""
    if not (clean_date(date_from) and clean_date(date_to)) or date_from > date_to:
        raise HTTPException(400, "Invalid period")
    rows = revenue_sales(_iso(date_from + "T00:00:00+01:00"), _iso(date_to + "T23:59:59+01:00"))
    days, revenue, margin = {}, 0.0, 0.0
    for s in rows:
        p = float(s["sale_price"] or 0)
        d = datetime.fromisoformat(str(s["counted_at"]).replace("Z", "+00:00")).astimezone(TN).date().isoformat()
        e = days.setdefault(d, {"revenue": 0.0, "count": 0})
        e["revenue"] += p
        e["count"] += 1
        revenue += p
        buy = (s.get("devices") or {}).get("purchase_price")
        if s["sale_price"] is not None and buy is not None:
            margin += p - float(buy)
    return {"from": date_from, "to": date_to, "count": len(rows), "revenue_tnd": revenue, "gross_margin_tnd": margin, "days": days}


@router.get("/summary")
def summary(user=Depends(current_user)):
    try:
        data = sb.rpc("dashboard_summary", {}).execute().data
        if isinstance(data, dict):  # migration 011 updates the function: cancelled sales excluded, "non autorisé" counted
            open_credit = [k for k, v in credit_plans().items() if not v]
            for i in range(0, len(open_credit), 150):  # instalments still being paid: not revenue yet
                for x in sb.table("sales").select("sale_price,devices(purchase_price)").in_("id", open_credit[i:i + 150]).is_("cancelled_at", "null").execute().data:
                    p, b = x.get("sale_price"), (x.get("devices") or {}).get("purchase_price")
                    if p is not None:
                        data["revenue_tnd"] = float(data.get("revenue_tnd") or 0) - float(p)
                        if b is not None:
                            data["gross_margin_tnd"] = float(data.get("gross_margin_tnd") or 0) - (float(p) - float(b))
            return data
    except Exception:
        pass
    return _summary_python()
