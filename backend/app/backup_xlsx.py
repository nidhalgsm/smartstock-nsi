"""The backup as an Excel file: one sheet per list (Stock, Ventes, Factures, Clients, ...), readable by anyone.
Input = the dict of build_backup() (tables of rows straight from the database)."""
import io
from datetime import datetime, timedelta, timezone
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.utils import get_column_letter

TN = timezone(timedelta(hours=1))
MONEY, DAY, STAMP, INT = "#,##0.000", "DD/MM/YYYY", "DD/MM/YYYY HH:MM", "0"
HEAD_FILL = PatternFill("solid", fgColor="F26B1F")
TYPES = {"tunisien": "Tunisien", "parallele": "Parallèle"}
STATUS = {"in_stock": "En stock", "sold": "Vendu", "repair": "En réparation", "defective": "Défectueux"}
SAJ = {"autorise": "Autorisé", "non_autorise": "Non autorisé", "bloque": "Non autorisé", "a_verifier": "À vérifier"}
DOCS = {"facture": ("Facture", "T"), "devis": ("Devis", "DV"), "avoir": ("Avoir", "AV")}
REPAIR = {"received": "Reçu", "in_repair": "En réparation", "ready": "Prêt", "delivered": "Livré"}


def _dt(v):
    """Database timestamp -> Tunis date-time without zone (Excel has no zones)."""
    if not v:
        return None
    try:
        d = datetime.fromisoformat(str(v).replace("Z", "+00:00"))
    except ValueError:
        return str(v)
    return d.astimezone(TN).replace(tzinfo=None) if d.tzinfo else d


def _day(v):
    d = _dt(v)
    return d.date() if isinstance(d, datetime) else d


FR_COLORS = {"Noir": "0A0A0C", "Blanc": "F7F7F5", "Gris": "8A8F98", "Gris foncé": "3A3A3C", "Argent": "C7CBD1", "Or": "D6B25E",
             "Rose doré": "E8B7A6", "Beige": "E8DCC4", "Bleu": "2F6FED", "Bleu marine": "1F3A5F", "Bleu ciel": "8FD0F0", "Bleu clair": "CFE8F3",
             "Turquoise": "30C9C0", "Vert": "2ECC71", "Vert foncé": "1E6B3A", "Vert menthe": "98E8C1", "Rouge": "E03A3A", "Bordeaux": "800020",
             "Rose": "FF6F91", "Violet": "7B3FBF", "Lavande": "C9B8F0", "Jaune": "F5D33B", "Orange": "F2862E", "Marron": "7B4A2A", "Titane": "8E8A84"}
EN_FR = {"black": "Noir", "white": "Blanc", "silver": "Argent", "gray": "Gris", "grey": "Gris", "space gray": "Gris foncé", "graphite": "Gris foncé",
         "gold": "Or", "rose gold": "Rose doré", "champagne": "Beige", "blue": "Bleu", "navy blue": "Bleu marine", "sky blue": "Bleu ciel",
         "ice blue": "Bleu clair", "midnight": "Bleu marine", "starlight": "Blanc", "green": "Vert", "mint": "Vert menthe", "olive": "Vert foncé",
         "forest green": "Vert foncé", "red": "Rouge", "crimson": "Rouge", "burgundy": "Bordeaux", "pink": "Rose", "purple": "Violet",
         "deep purple": "Violet", "lavender": "Lavande", "violet": "Violet", "yellow": "Jaune", "orange": "Orange", "coral": "Orange",
         "bronze": "Marron", "copper": "Marron", "brown": "Marron", "beige": "Beige", "cream": "Beige", "titanium": "Titane", "teal": "Turquoise",
         "turquoise": "Turquoise", "cyan": "Bleu ciel", "phantom black": "Noir", "iceberg blue": "Bleu clair"}


def _hex(v):
    v = str(v or "").strip().lstrip("#")
    if len(v) == 3:
        v = "".join(c * 2 for c in v)
    return v.upper() if len(v) in (6, 8) and all(c in "0123456789abcdefABCDEF" for c in v) else None


def color(v):
    """(name in French, hex for the cell fill) of a phone colour saved as '#012f7b' or 'Navy Blue'."""
    if not v:
        return None, None
    h = _hex(v)
    if not h:
        n = EN_FR.get(str(v).strip().lower())
        return (n or str(v)), (FR_COLORS.get(n) if n else None)
    r, g, b = (int(h[i:i + 2], 16) for i in (0, 2, 4))
    name = min(FR_COLORS, key=lambda k: sum((x - y) ** 2 for x, y in zip((r, g, b), (int(FR_COLORS[k][i:i + 2], 16) for i in (0, 2, 4)))))
    return name, h[:6]


def _num(v):
    try:
        return float(v) if v not in (None, "") else None
    except (TypeError, ValueError):
        return None


def _paint(ws, col, hexes):
    """Couleur column: the cell takes the phone's real colour (text stays readable)."""
    for i, h in enumerate(hexes, 2):
        if h:
            c = ws.cell(row=i, column=col)
            c.fill = PatternFill("solid", fgColor=h)
            dark = sum(int(h[j:j + 2], 16) * w for j, w in ((0, .299), (2, .587), (4, .114))) < 140
            c.font = Font(color="FFFFFF" if dark else "000000")


def _sheet(wb, title, cols, rows):
    """cols = [(header, width, format or None)]; rows = lists of values in the same order."""
    ws = wb.create_sheet(title)
    ws.append([c[0] for c in cols])
    for c in ws[1]:
        c.font, c.fill = Font(bold=True, color="FFFFFF"), HEAD_FILL
        c.alignment = Alignment(vertical="center")
    for r in rows:
        ws.append(r)
    for i, (_, width, fmt) in enumerate(cols, 1):
        ws.column_dimensions[get_column_letter(i)].width = width
        if fmt:
            for (cell,) in ws.iter_rows(min_row=2, min_col=i, max_col=i):
                cell.number_format = fmt
    ws.freeze_panes = "A2"
    if rows:
        ws.auto_filter.ref = f"A1:{get_column_letter(len(cols))}{len(rows) + 1}"
    return ws


def _type(d):
    return "Réparé" if d.get("is_repair") else TYPES.get(d.get("category"), d.get("category") or "")


def build_xlsx(data):
    t = data.get("tables", {})
    devices = [d for d in t.get("devices", [])]
    alive = [d for d in devices if not d.get("deleted_at")]
    by_id = {d["id"]: d for d in devices}
    sales = sorted(t.get("sales", []), key=lambda s: s.get("sale_date") or "", reverse=True)
    sale_of = {s["device_id"]: s for s in sales if not s.get("cancelled_at")}
    wb = Workbook()
    wb.remove(wb.active)

    # ---- Résumé
    stock = [d for d in alive if d.get("status") == "in_stock"]
    live_sales = [s for s in sales if not s.get("cancelled_at")]
    ws = _sheet(wb, "Résumé", [("Sauvegarde SmartStock", 34, None), ("", 22, None)], [
        ["Date de la sauvegarde", _dt(data.get("created_at"))],
        ["Téléphones en stock", len(stock)],
        ["Valeur du stock (prix d'achat)", sum(_num(d.get("purchase_price")) or 0 for d in stock)],
        ["Téléphones sans prix d'achat (stock)", sum(1 for d in stock if _num(d.get("purchase_price")) is None)],
        ["Ventes", len(live_sales)],
        ["Chiffre d'affaires (toutes les ventes)", sum(_num(s.get("sale_price")) or 0 for s in live_sales)],
        ["Ventes sans prix", sum(1 for s in live_sales if _num(s.get("sale_price")) is None)],
        [], ["Feuille", "Lignes"],
        *[[k, v] for k, v in data.get("counts", {}).items()]])
    ws["B2"].number_format, ws["B4"].number_format, ws["B7"].number_format = STAMP, MONEY, MONEY
    ws.auto_filter.ref = None
    ws["A10"].font = ws["B10"].font = Font(bold=True)

    phone_cols = [("Marque", 12, None), ("Modèle", 28, None), ("Type", 12, None), ("IMEI 1", 18, None), ("IMEI 2", 18, None), ("N° de série", 20, None),
                  ("Couleur", 12, None), ("RAM (Go)", 9, INT), ("ROM (Go)", 9, INT), ("Fournisseur", 18, None), ("Tél. fournisseur", 14, None),
                  ("Date d'achat", 12, DAY), ("Prix d'achat", 13, MONEY), ("Sajalni", 13, None)]

    def phone(d):
        return [d.get("brand"), d.get("model"), _type(d), d.get("imei1"), d.get("imei2"), d.get("serial_number"), color(d.get("color"))[0], d.get("ram"), d.get("rom"),
                d.get("supplier_name"), d.get("supplier_phone"), _day(d.get("purchase_date")), _num(d.get("purchase_price")), SAJ.get(d.get("sajalni_status"), "")]

    # ---- Stock (phones in the shop now)
    in_shop = sorted([d for d in alive if d.get("status") != "sold"], key=lambda d: ((d.get("model") or "").lower(), d.get("purchase_date") or ""))
    ws = _sheet(wb, "Stock", phone_cols + [("Statut", 14, None), ("Raison", 24, None), ("Propriétaire (réparé)", 20, None), ("Notes", 30, None)],
           [phone(d) + [STATUS.get(d.get("status"), d.get("status")), d.get("status_reason"), d.get("owner_name"), d.get("notes")] for d in in_shop])
    _paint(ws, 7, [color(d.get("color"))[1] for d in in_shop])

    # ---- Ventes
    rows = []
    for s in sales:
        d = by_id.get(s.get("device_id"), {})
        sp, pp = _num(s.get("sale_price")), _num(d.get("purchase_price"))
        rows.append([_dt(s.get("sale_date")), f"T{int(s['invoice_no']):03d}" if s.get("invoice_no") else "", d.get("model"), d.get("imei1"), d.get("serial_number"),
                     s.get("client_name"), sp, pp, sp - pp if sp is not None and pp is not None else None, s.get("seller_name"),
                     "Oui" if s.get("cancelled_at") else "", s.get("cancel_reason"), s.get("notes")])
    _sheet(wb, "Ventes", [("Date", 16, STAMP), ("N° facture", 10, None), ("Modèle", 28, None), ("IMEI 1", 18, None), ("N° de série", 20, None),
                          ("Client", 22, None), ("Prix de vente", 13, MONEY), ("Prix d'achat", 13, MONEY), ("Marge", 12, MONEY), ("Vendeur", 14, None),
                          ("Annulée", 9, None), ("Motif d'annulation", 24, None), ("Notes", 24, None)], rows)

    # ---- Tous les téléphones (stock + sold + deleted)
    every = sorted(devices, key=lambda d: d.get("created_at") or "", reverse=True)
    ws = _sheet(wb, "Tous les téléphones", phone_cols + [("Statut", 14, None), ("Date de vente", 16, STAMP), ("Prix de vente", 13, MONEY), ("Client", 20, None),
                                                    ("Supprimé", 9, None), ("Ajouté le", 16, STAMP)],
           [phone(d) + [STATUS.get(d.get("status"), d.get("status")), _dt((sale_of.get(d["id"]) or {}).get("sale_date")),
                        _num((sale_of.get(d["id"]) or {}).get("sale_price")), (sale_of.get(d["id"]) or {}).get("client_name"),
                        "Oui" if d.get("deleted_at") else "", _dt(d.get("created_at"))]
            for d in every])
    _paint(ws, 7, [color(d.get("color"))[1] for d in every])

    # ---- Factures, devis, avoirs
    rows = []
    for x in sorted(t.get("documents", []), key=lambda x: (x.get("kind") or "", -(x.get("number") or 0))):
        if x.get("deleted_at"):
            continue
        kind, pre = DOCS.get(x.get("kind"), (x.get("kind"), ""))
        items = x.get("items") or []
        decl = x.get("regime") == "declaree"
        rows.append([kind, x.get("manual_no") if decl else f"{pre}{int(x['number']):03d}" if x.get("number") else "",
                     "Déclarée" if decl else ("Normale" if x.get("kind") == "facture" else ""), _num(x.get("tva_rate")) if x.get("tva_rate") is not None else 19,
                     _day(x.get("doc_date")), x.get("client_name"), x.get("client_mf"),
                     x.get("client_phone"), x.get("client_address"),
                     " | ".join(f"{i.get('qty', 1)} x {i.get('desc', '')}" for i in items if isinstance(i, dict)),
                     _num(x.get("total_ttc")), "Oui" if x.get("timbre") else "", f"T{int(x['ref_number']):03d}" if x.get("ref_number") else "", x.get("notes")])
    _sheet(wb, "Factures", [("Type", 9, None), ("Numéro", 11, None), ("Facture", 10, None), ("TVA %", 7, "0.##"), ("Date", 12, DAY), ("Client", 24, None), ("MF", 16, None), ("Téléphone", 13, None),
                            ("Adresse", 22, None), ("Produits", 50, None), ("Total TTC", 13, MONEY), ("Timbre", 8, None), ("Facture d'origine", 12, None),
                            ("Notes", 30, None)], rows)

    # ---- Clients
    _sheet(wb, "Clients", [("Nom", 26, None), ("Téléphone", 14, None), ("Adresse", 30, None), ("MF", 18, None), ("Notes", 30, None), ("Ajouté le", 16, STAMP)],
           [[c.get("name"), c.get("phone"), c.get("address"), c.get("mf"), c.get("notes"), _dt(c.get("created_at"))]
            for c in sorted(t.get("customers", []), key=lambda c: (c.get("name") or "").lower()) if not c.get("deleted_at")])

    # ---- Réparations
    _sheet(wb, "Réparations", [("Reçu le", 16, STAMP), ("Client", 22, None), ("Téléphone client", 14, None), ("Modèle", 24, None), ("Couleur", 12, None),
                               ("IMEI", 18, None), ("Panne", 28, None), ("Prix", 12, MONEY), ("Statut", 14, None), ("Livré le", 16, STAMP), ("Notes", 28, None)],
           [[_dt(r.get("received_at")), r.get("owner_name"), r.get("owner_phone"), r.get("model"), r.get("color"), r.get("imei1"), r.get("issue"),
             _num(r.get("price")), REPAIR.get(r.get("status"), r.get("status")), _dt(r.get("delivered_at")), r.get("notes")]
            for r in sorted(t.get("repairs", []), key=lambda r: r.get("received_at") or "", reverse=True) if not r.get("deleted_at")])

    # ---- Facilités + paiements
    pays = [p for p in t.get("instalment_payments", []) if not p.get("deleted_at")]
    paid = {}
    for p in pays:
        paid[p.get("plan_id")] = paid.get(p.get("plan_id"), 0) + (_num(p.get("amount")) or 0)
    plans = [p for p in t.get("instalment_plans", []) if not p.get("deleted_at")]
    plan_name = {p["id"]: p.get("client_name") for p in plans}
    _sheet(wb, "Facilités", [("Client", 22, None), ("Téléphone", 14, None), ("Produit", 34, None), ("Total", 12, MONEY), ("Acompte", 12, MONEY),
                             ("Mois", 7, INT), ("1re échéance", 12, DAY), ("Payé", 12, MONEY), ("Reste", 12, MONEY), ("Clôturée", 9, None),
                             ("Créée le", 16, STAMP), ("Notes", 24, None)],
           [[p.get("client_name"), p.get("client_phone"), p.get("description"), _num(p.get("total")), _num(p.get("deposit")), p.get("months"),
             _day(p.get("first_due")), paid.get(p["id"], 0), (_num(p.get("total")) or 0) - paid.get(p["id"], 0), "Oui" if p.get("closed_at") else "",
             _dt(p.get("created_at")), p.get("notes")] for p in sorted(plans, key=lambda p: p.get("created_at") or "", reverse=True)])
    _sheet(wb, "Paiements facilités", [("Date", 16, STAMP), ("Client", 22, None), ("Montant", 12, MONEY), ("Note", 30, None)],
           [[_dt(p.get("paid_at")), plan_name.get(p.get("plan_id")), _num(p.get("amount")), p.get("note")]
            for p in sorted(pays, key=lambda p: p.get("paid_at") or "", reverse=True)])

    # ---- Fournisseurs: what was bought, paid, owed + the payments
    sup = {}
    for d in alive:
        n = (d.get("supplier_name") or "").strip()
        if n and not d.get("is_repair"):
            e = sup.setdefault(n.lower(), {"name": n, "count": 0, "bought": 0.0, "no_price": 0, "paid": 0.0})
            e["count"] += 1
            e["bought"] += _num(d.get("purchase_price")) or 0
            e["no_price"] += _num(d.get("purchase_price")) is None
    sp = [p for p in t.get("supplier_payments", []) if not p.get("deleted_at")]
    for p in sp:
        n = (p.get("supplier_name") or "").strip()
        sup.setdefault(n.lower(), {"name": n, "count": 0, "bought": 0.0, "no_price": 0, "paid": 0.0})["paid"] += _num(p.get("amount")) or 0
    _sheet(wb, "Fournisseurs", [("Fournisseur", 22, None), ("Téléphones achetés", 12, INT), ("Total acheté", 14, MONEY), ("Sans prix", 10, INT),
                                ("Payé", 14, MONEY), ("Reste à payer", 14, MONEY)],
           [[e["name"], e["count"], e["bought"], e["no_price"], e["paid"], e["bought"] - e["paid"]] for e in sorted(sup.values(), key=lambda e: e["name"].lower())])
    _sheet(wb, "Paiements fournisseurs", [("Date", 12, DAY), ("Fournisseur", 22, None), ("Montant", 14, MONEY), ("Note", 30, None)],
           [[_day(p.get("paid_at")), p.get("supplier_name"), _num(p.get("amount")), p.get("note")] for p in sorted(sp, key=lambda p: p.get("paid_at") or "", reverse=True)])

    # ---- Sajalni history
    _sheet(wb, "Sajalni", [("Date", 16, STAMP), ("Modèle", 26, None), ("IMEI vérifié", 18, None), ("N° de série", 20, None), ("Résultat", 13, None),
                           ("Source", 14, None), ("Message", 30, None)],
           [[_dt(c.get("checked_at")), by_id.get(c.get("device_id"), {}).get("model"), c.get("imei_checked"), c.get("serial_checked"),
             SAJ.get(c.get("result_status"), c.get("result_status")), c.get("source"), c.get("message")]
            for c in sorted(t.get("tasjil_checks", []), key=lambda c: c.get("checked_at") or "", reverse=True)])

    out = io.BytesIO()
    wb.save(out)
    return out.getvalue()


def xlsx_name(now=None):
    now = now or datetime.now(TN)
    return f"SmartStock-sauvegarde-{now:%Y-%m-%d-%H%M}.xlsx"
