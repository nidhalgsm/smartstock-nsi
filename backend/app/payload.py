"""Pure helpers (only the standard library) so they can be unit-tested anywhere."""
import re


def drop_repair_columns(data, is_repair, current=None):
    """A normal phone never writes the 'repaired phone' columns (is_repair, owner_name).
    So saving/editing an ordinary phone works even on a database where migration 005 was not run yet."""
    if not is_repair and not (current or {}).get("is_repair"):
        data.pop("is_repair", None)
        data.pop("owner_name", None)
    return data


def saj_of(result):
    """Sajalni status saved on the phone for a check result: only 3 states (None = À vérifier). "bloque" = "non_autorise"."""
    return {"autorise": "autorise", "non_autorise": "non_autorise", "bloque": "non_autorise"}.get(result or "")


def norm_model(v):
    """Model name as saved: no spaces at the ends, single spaces inside ("Honor  X7d " -> "Honor X7d")."""
    return (" ".join(str(v).split()) or None) if v is not None else None


def like_escape(s):
    """ilike without wildcards = case-insensitive equality: escape the characters that would act as wildcards."""
    return s.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_")


def group_models(names):
    """Python fallback of the SQL function stock_models (migration 008): one entry per name, case ignored."""
    out = {}
    for n in names:
        n = norm_model(n)
        if n:
            e = out.setdefault(n.lower(), {"model": n, "count": 0})
            e["count"] += 1
            e["model"] = min(e["model"], n)
    return sorted(out.values(), key=lambda e: e["model"].lower())


# ---------- same phone, different names: "Honor play20c" (4 GB / 64 GB) = "Honor Play20c 4/64" ----------
RAMS, ROMS = {1, 2, 3, 4, 6, 8, 12, 16}, {16, 32, 64, 128, 256, 512, 1024}
_RR = re.compile(r"(?<![\w.])(\d{1,2})\s*(?:gb|go|g)?\s*(?:ram)?\s*[/+\-]\s*(\d{2,4}|1\s*t[bo]?)\s*(?:gb|go|g)?(?!\w)", re.I)
_ROM_ONLY = re.compile(r"(?<![\w./+])(\d{2,4})\s*(?:gb|go)(?!\w)", re.I)


def _rom(v):
    v = re.sub(r"\s", "", v.lower())
    return 1024 if v.startswith("1t") else int(v)


def split_model(name):
    """'Galaxy A07 4GB/128GB' -> ('Galaxy A07', 4, 128); 'Honor play20c' -> ('Honor play20c', None, None).
    Only a RAM/ROM written at the END of the name is taken out (so '5G' or 'A17' stay in the name)."""
    n = norm_model(name) or ""
    m = list(_RR.finditer(n))
    if m and int(m[-1].group(1)) in RAMS and _rom(m[-1].group(2)) in ROMS and not n[m[-1].end():].strip(" -·|,"):
        return n[:m[-1].start()].rstrip(" -·|,("), int(m[-1].group(1)), _rom(m[-1].group(2))
    m = list(_ROM_ONLY.finditer(n))
    if m and int(m[-1].group(1)) in ROMS and not n[m[-1].end():].strip(" -·|,"):
        return n[:m[-1].start()].rstrip(" -·|,("), None, int(m[-1].group(1))
    return n, None, None


def model_key(base):
    """Spelling-proof key: 'HONOR PLAY 20C' = 'Honor play20c' = 'honor-play20c'."""
    return re.sub(r"[^a-z0-9+]", "", (base or "").lower())


def model_name(base, ram, rom):
    """Name shown everywhere: base + RAM/ROM ('Honor Play20c 4/64'); ROM in TB when 1024."""
    if ram and rom:
        return f"{base} {ram}/{'1T' if rom == 1024 else rom}"
    return f"{base} {'1T' if rom == 1024 else str(rom) + 'GB'}" if rom else base


def device_model(name, ram=None, rom=None):
    """(key, ram, rom, base, conflict) of a phone: RAM/ROM fields first, the name fills the gaps.
    conflict = the name says another RAM/ROM than the fields (left alone, shown to check)."""
    base, nram, nrom = split_model(name)
    conflict = bool((nram and ram and nram != ram) or (nrom and rom and nrom != rom))
    return model_key(base), ram or nram, rom or nrom, base, conflict


# ---------- brand of a phone, read from the first word of its model name (only when it is sure) ----------
BRAND_ALIASES = {"galaxy": "Samsung", "samsung": "Samsung", "redmi": "Xiaomi", "xiaomi": "Xiaomi", "poco": "Xiaomi", "mi": "Xiaomi",
                 "iphone": "Apple", "apple": "Apple", "ipad": "Apple", "honor": "Honor", "huawei": "Huawei", "infinix": "Infinix",
                 "infinixe": "Infinix", "itel": "Itel", "tecno": "Tecno", "oppo": "Oppo", "vivo": "Vivo", "realme": "Realme",
                 "alcatel": "Alcatel", "logicom": "Logicom", "evertek": "Evertek", "smartek": "Smartek", "nokia": "Nokia",
                 "motorola": "Motorola", "moto": "Motorola", "zte": "ZTE", "lenovo": "Lenovo", "oneplus": "OnePlus",
                 "pixel": "Google", "google": "Google"}  # same list as migration 013


def guess_brand(model):
    first = re.sub(r"[^a-z0-9]", "", ((model or "").strip().split() or [""])[0].lower())
    return BRAND_ALIASES.get(first)
