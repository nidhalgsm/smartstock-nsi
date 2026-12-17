"""Marques (phone brands): the list offered when adding a phone and in the Stock filter. Migration 013."""
import re
from collections import Counter
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel, field_validator
from ...core import sb, current_user, audit, fetch_all

router = APIRouter(prefix="/brands", tags=["brands"])


class BrandIn(BaseModel):
    name: str

    @field_validator("name", mode="before")
    @classmethod
    def tidy(cls, v):
        v = re.sub(r"\s+", " ", str(v or "")).strip()
        if not re.fullmatch(r"[\w .&'+-]{1,40}", v):
            raise ValueError("Brand: 1 to 40 letters, digits, spaces and . & ' + -")
        return v


def _all():
    try:
        return sb.table("brands").select("id,name,created_at").order("name").execute().data
    except Exception:
        raise HTTPException(400, "Run database migration 013 first (brands)")


@router.get("")
def list_brands(user=Depends(current_user)):
    """Every brand, with how many phones use it (in stock / in total)."""
    rows = _all()
    stock, total = Counter(), Counter()
    for d in fetch_all(lambda: sb.table("devices").select("brand,status").is_("deleted_at", "null").not_.is_("brand", "null").order("id")):
        k = (d["brand"] or "").strip().lower()
        total[k] += 1
        stock[k] += d["status"] == "in_stock"
    return [dict(b, in_stock=stock[b["name"].lower()], total=total[b["name"].lower()]) for b in sorted(rows, key=lambda b: b["name"].lower())]


@router.post("")
def add_brand(b: BrandIn, user=Depends(current_user)):
    if any(x["name"].lower() == b.name.lower() for x in _all()):
        raise HTTPException(409, f"Brand {b.name} already exists")
    row = sb.table("brands").insert({"name": b.name}).execute().data[0]
    audit(user, "brand.create", "brand", row["id"], b.name)
    return row


@router.patch("/{bid}")
def rename_brand(bid: str, b: BrandIn, user=Depends(current_user)):
    """Renames the brand and the phones that use it."""
    cur = [x for x in _all() if x["id"] == bid]
    if not cur:
        raise HTTPException(404, "Brand not found")
    if any(x["name"].lower() == b.name.lower() and x["id"] != bid for x in _all()):
        raise HTTPException(409, f"Brand {b.name} already exists")
    sb.table("brands").update({"name": b.name}).eq("id", bid).execute()
    sb.table("devices").update({"brand": b.name}).ilike("brand", cur[0]["name"].replace("%", r"\%").replace("_", r"\_")).execute()
    audit(user, "brand.rename", "brand", bid, f"{cur[0]['name']} -> {b.name}")
    return {"ok": True, "id": bid, "name": b.name}


@router.delete("/{bid}")
def delete_brand(bid: str, user=Depends(current_user)):
    """Only a brand no phone uses can be deleted."""
    cur = [x for x in _all() if x["id"] == bid]
    if not cur:
        raise HTTPException(404, "Brand not found")
    used = sb.table("devices").select("id").ilike("brand", cur[0]["name"].replace("%", r"\%").replace("_", r"\_")).is_("deleted_at", "null").limit(1).execute().data
    if used:
        raise HTTPException(400, "This brand is used by phones: rename it instead")
    sb.table("brands").delete().eq("id", bid).execute()
    audit(user, "brand.delete", "brand", bid, cur[0]["name"])
    return {"ok": True}
