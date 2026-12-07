from datetime import datetime, timedelta, timezone
from fastapi import APIRouter, Depends, HTTPException
from ...core import sb, current_user, fetch_all, clean_date

TN = timezone(timedelta(hours=1))  # Tunisia, no daylight saving

router = APIRouter(prefix="/dashboard", tags=["dashboard"])


def _summary_python():  # fallback if migration 007 has not been run yet (slower: reads every row)
    devs = fetch_all(lambda: sb.table("devices").select("category,status,purchase_price,sajalni_status").is_("deleted_at", "null").order("id"))
    stock = [d for d in devs if d["status"] == "in_stock"]
    sales = fetch_all(lambda: sb.table("sales").select("sale_price, devices(purchase_price)").is_("cancelled_at", "null").order("id"))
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
    rows = fetch_all(lambda: sb.table("sales").select("id,sale_date,sale_price,devices(purchase_price)").is_("cancelled_at", "null")
                     .gte("sale_date", date_from + "T00:00:00+01:00").lte("sale_date", date_to + "T23:59:59+01:00").order("id"))
    days, revenue, margin = {}, 0.0, 0.0
    for s in rows:
        p = float(s["sale_price"] or 0)
        d = datetime.fromisoformat(s["sale_date"].replace("Z", "+00:00")).astimezone(TN).date().isoformat()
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
            return data
    except Exception:
        pass
    return _summary_python()
