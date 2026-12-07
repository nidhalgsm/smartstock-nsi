"""Pure helpers (no imports) so they can be unit-tested anywhere."""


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
