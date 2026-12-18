"""The backup as an Excel file: every table of the database on ONE sheet, one under the other, as real Excel tables
(filters, sorting, stripes), with a table of contents at the top that links to each table.
Each sheet starts with readable French columns; any other column of the database is added at the end, so no data is left out
(only internal ids and the PDFs, which are rebuilt from the invoice data). The .json.gz copy keeps the exact database for a restore.
Input = the dict of build_backup() (tables of rows straight from the database)."""
import io
import json
import re
from datetime import datetime, timedelta, timezone
from openpyxl import Workbook
from openpyxl.styles import Alignment, Font, PatternFill
from openpyxl.worksheet.table import Table, TableStyleInfo
from openpyxl.worksheet.hyperlink import Hyperlink
from openpyxl.utils import get_column_letter

TN = timezone(timedelta(hours=1))
MONEY, DAY, STAMP, INT = "#,##0.000", "DD/MM/YYYY", "DD/MM/YYYY HH:MM", "0"
HEAD_FILL = PatternFill("solid", fgColor="1C5DB5")
TYPES = {"tunisien": "Tunisien", "parallele": "Parallèle"}
STATUS = {"in_stock": "En stock", "sold": "Vendu", "repair": "En réparation", "defective": "Défectueux", "returned": "Retourné"}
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



def _val(v):
    """A database value as an Excel cell value (lists / objects as readable text, long text cut at Excel's limit)."""
    if isinstance(v, bool):
        return "Oui" if v else "Non"
    if isinstance(v, (dict, list)):
        v = json.dumps(v, ensure_ascii=False)
    if isinstance(v, str) and len(v) > 32000:
        v = v[:32000] + "…"
    return v


HIDDEN = re.compile(r"^(id|.*_id|pdf|created_by)$")   # internal ids and PDFs: kept in the .json.gz copy only
STAMPED = re.compile(r"(_at|_date|date|_due)$")
TNAMES = set()
# French names for database columns that have no column of their own on a sheet
EXTRA_FR = {"created_at": "Créé le", "updated_at": "Modifié le", "deleted_at": "Supprimé le", "checked_by": "Vérifié par", "seller_name": "Vendeur",
            "notes": "Notes", "note": "Note", "phone": "Téléphone", "email": "E-mail", "address": "Adresse", "status": "Statut", "price": "Prix",
            "description": "Description", "source": "Source", "message": "Message", "amount": "Montant", "paid_at": "Payé le", "closed_at": "Clôturé le",
            "client_phone": "Tél. client", "client_name": "Client", "owner_phone": "Tél. client", "imei2": "IMEI 2", "serial_number": "N° de série",
            "unit": "Unité", "remise": "Remise", "ht": "Prix HT"}


def _table(ws, row, title, what, cols, objs, extra_from=None, used=(), widths=None):
    """One table on the single sheet, starting at `row`: a title line, then an Excel table (header + rows).
    cols = [(header, width, format, getter)]; objs = the rows (database dicts).
    extra_from=True: every other column found in the rows is added at the end, so nothing is lost. Returns the next free row."""
    cols = list(cols)
    if extra_from:
        seen = set(used)
        keys = []
        for o in objs:
            for k in o:
                if k not in seen and not HIDDEN.match(k):
                    seen.add(k)
                    keys.append(k)
        for k in keys:
            h = EXTRA_FR.get(k, k)
            if STAMPED.search(k):
                cols.append((h, 16, STAMP, lambda o, k=k: _dt(o.get(k))))
            else:
                cols.append((h, 18, None, lambda o, k=k: o.get(k)))
    t = ws.cell(row=row, column=1, value=f"{title}  ·  {len(objs)}")
    t.font = Font(bold=True, size=13, color="1C5DB5")
    ws.cell(row=row + 1, column=1, value=what).font = Font(italic=True, color="7C8896")
    h0 = row + 2
    heads, n = [], {}
    for c in cols:   # Excel tables need different header names
        h = str(c[0]) or "-"
        n[h] = n.get(h, 0) + 1
        heads.append(h if n[h] == 1 else f"{h} ({n[h]})")
    for j, h in enumerate(heads, 1):
        c = ws.cell(row=h0, column=j, value=h)
        c.font, c.fill = Font(bold=True, color="FFFFFF"), HEAD_FILL
        c.alignment = Alignment(vertical="center", wrap_text=True)
    for i, o in enumerate(objs, h0 + 1):
        for j, c in enumerate(cols, 1):
            cell = ws.cell(row=i, column=j, value=_val(c[3](o)))
            if c[2]:
                cell.number_format = c[2]
    for j, c in enumerate(cols, 1):
        if widths is not None:
            widths[j] = max(widths.get(j, 8), c[1])
    if objs:
        name = "T_" + re.sub(r"\W", "_", title.encode("ascii", "ignore").decode())
        while name in TNAMES:
            name += "_"
        TNAMES.add(name)
        tb = Table(displayName=name, ref=f"A{h0}:{get_column_letter(len(cols))}{h0 + len(objs)}")
        tb.tableStyleInfo = TableStyleInfo(name="TableStyleMedium2", showRowStripes=True)
        ws.add_table(tb)
        return h0 + len(objs) + 3
    ws.cell(row=h0 + 1, column=1, value="Aucune donnée").font = Font(italic=True, color="7C8896")
    return h0 + 4


def _type(d):
    return "Réparé" if d.get("is_repair") else TYPES.get(d.get("category"), d.get("category") or "")


def _inv(n, pre="T"):
    try:
        return f"{pre}{int(n):03d}" if n not in (None, "") else ""
    except (TypeError, ValueError):
        return str(n)


# columns of a phone, used on the Stock, Sold and All phones sheets
PHONE = [("Marque", 12, None, lambda d: d.get("brand")), ("Modèle", 26, None, lambda d: d.get("model")), ("Type", 11, None, _type),
         ("RAM (Go)", 9, INT, lambda d: d.get("ram")), ("ROM (Go)", 9, INT, lambda d: d.get("rom")), ("Couleur", 12, None, lambda d: color(d.get("color"))[0]),
         ("IMEI 1", 18, None, lambda d: d.get("imei1")), ("IMEI 2", 18, None, lambda d: d.get("imei2")), ("N° de série", 18, None, lambda d: d.get("serial_number")),
         ("Fournisseur", 18, None, lambda d: d.get("supplier_name")), ("Tél. fournisseur", 14, None, lambda d: d.get("supplier_phone")),
         ("Date d'achat", 12, DAY, lambda d: _day(d.get("purchase_date"))), ("Prix d'achat", 13, MONEY, lambda d: _num(d.get("purchase_price"))),
         ("Prix de vente prévu", 13, MONEY, lambda d: _num(d.get("expected_sale_price"))), ("Sajalni", 13, None, lambda d: SAJ.get(d.get("sajalni_status"), ""))]
PHONE_KEYS = {"brand", "model", "category", "is_repair", "ram", "rom", "color", "imei1", "imei2", "serial_number", "supplier_name", "supplier_phone", "purchase_date",
              "purchase_price", "expected_sale_price", "sajalni_status", "status", "status_reason", "owner_name", "notes", "created_at", "updated_at", "deleted_at"}
PHONE_END = [("Propriétaire (réparé)", 18, None, lambda d: d.get("owner_name")), ("Notes", 28, None, lambda d: d.get("notes")),
             ("Ajouté le", 16, STAMP, lambda d: _dt(d.get("created_at"))), ("Modifié le", 16, STAMP, lambda d: _dt(d.get("updated_at")))]


def build_xlsx(data):
    TNAMES.clear()
    t = data.get("tables", {})
    devices = list(t.get("devices", []))
    alive = [d for d in devices if not d.get("deleted_at")]
    by_id = {d["id"]: d for d in devices if d.get("id")}
    sales = sorted(t.get("sales", []), key=lambda s: s.get("sale_date") or "", reverse=True)
    sale_of = {}
    for s in sales:   # latest sale that is not cancelled, for each phone
        if not s.get("cancelled_at") and s.get("device_id") not in sale_of:
            sale_of[s.get("device_id")] = s
    now = datetime.now(TN).replace(tzinfo=None)
    wb = Workbook()
    sheets = []   # (title, what, cols, rows, options): written after the summary, one under the other

    def add(title, what, cols, objs, **k):
        sheets.append((title, what, cols, objs, k))

    stock = sorted([d for d in alive if d.get("status") == "in_stock"], key=lambda d: ((d.get("brand") or "").lower(), (d.get("model") or "").lower()))
    sold = sorted([d for d in alive if d.get("status") == "sold"], key=lambda d: (sale_of.get(d.get("id")) or {}).get("sale_date") or "", reverse=True)
    live_sales = [s for s in sales if not s.get("cancelled_at")]

    def sale(d, k, f=None):
        v = (sale_of.get(d.get("id")) or {}).get(k)
        return f(v) if f else v

    def margin(sp, pp):
        sp, pp = _num(sp), _num(pp)
        return sp - pp if sp is not None and pp is not None else None

    add("Stock", "Téléphones en stock aujourd'hui, avec tous leurs détails", PHONE + [
        ("Jours en stock", 10, INT, lambda d: (now - _dt(d.get("purchase_date") or d.get("created_at"))).days if _dt(d.get("purchase_date") or d.get("created_at")) else None)] + PHONE_END,
        stock, extra_from=True, used=PHONE_KEYS)
    add("Téléphones vendus", "Chaque téléphone vendu : le téléphone et sa vente (date, facture, client, prix, marge)", PHONE + [
        ("Date de vente", 16, STAMP, lambda d: sale(d, "sale_date", _dt)), ("N° facture", 10, None, lambda d: sale(d, "invoice_no", _inv)),
        ("Client", 22, None, lambda d: sale(d, "client_name")), ("Prix de vente", 13, MONEY, lambda d: sale(d, "sale_price", _num)),
        ("Marge", 12, MONEY, lambda d: margin(sale(d, "sale_price"), d.get("purchase_price"))), ("Vendeur", 16, None, lambda d: sale(d, "seller_name")),
        ("Notes de vente", 24, None, lambda d: sale(d, "notes"))] + PHONE_END, sold, extra_from=True, used=PHONE_KEYS)
    every = sorted(devices, key=lambda d: d.get("created_at") or "", reverse=True)
    add("Tous les téléphones", "Tous les téléphones jamais enregistrés (en stock, vendus, retournés, défectueux, supprimés)", PHONE + [
        ("Statut", 13, None, lambda d: STATUS.get(d.get("status"), d.get("status"))), ("Raison du statut", 22, None, lambda d: d.get("status_reason")),
        ("Date de vente", 16, STAMP, lambda d: sale(d, "sale_date", _dt)), ("Prix de vente", 13, MONEY, lambda d: sale(d, "sale_price", _num)),
        ("Client", 20, None, lambda d: sale(d, "client_name"))] + PHONE_END + [("Supprimé le", 16, STAMP, lambda d: _dt(d.get("deleted_at")))],
        every, extra_from=True, used=PHONE_KEYS)
    dev = lambda s: by_id.get(s.get("device_id"), {})
    add("Ventes", "Toutes les ventes, y compris les ventes annulées (retours)", [
        ("Date", 16, STAMP, lambda s: _dt(s.get("sale_date"))), ("N° facture", 10, None, lambda s: _inv(s.get("invoice_no"))),
        ("Marque", 12, None, lambda s: dev(s).get("brand")), ("Modèle", 26, None, lambda s: dev(s).get("model")), ("IMEI 1", 18, None, lambda s: dev(s).get("imei1")),
        ("N° de série", 18, None, lambda s: dev(s).get("serial_number")), ("Client", 22, None, lambda s: s.get("client_name")),
        ("Prix de vente", 13, MONEY, lambda s: _num(s.get("sale_price"))), ("Prix d'achat", 13, MONEY, lambda s: _num(dev(s).get("purchase_price"))),
        ("Marge", 12, MONEY, lambda s: margin(s.get("sale_price"), dev(s).get("purchase_price"))), ("Vendeur", 16, None, lambda s: s.get("seller_name")),
        ("Annulée le", 16, STAMP, lambda s: _dt(s.get("cancelled_at"))), ("Motif d'annulation", 24, None, lambda s: s.get("cancel_reason")),
        ("Notes", 24, None, lambda s: s.get("notes")), ("Enregistrée le", 16, STAMP, lambda s: _dt(s.get("created_at")))],
        sales, extra_from=True, used={"sale_date", "invoice_no", "client_name", "sale_price", "seller_name", "cancelled_at", "cancel_reason", "notes", "created_at"})

    docs = sorted(t.get("documents", []), key=lambda x: (x.get("kind") or "", -(x.get("number") or 0)))
    def dno(x):
        kind, pre = DOCS.get(x.get("kind"), (x.get("kind"), ""))
        return x.get("manual_no") if x.get("regime") == "declaree" and x.get("manual_no") else _inv(x.get("number"), pre)
    add("Factures et devis", "Factures, devis et avoirs (un document par ligne)", [
        ("Type", 9, None, lambda x: DOCS.get(x.get("kind"), (x.get("kind"), ""))[0]), ("Numéro", 11, None, dno),
        ("Facture", 10, None, lambda x: "Déclarée" if x.get("regime") == "declaree" else ("Normale" if x.get("kind") == "facture" else "")),
        ("Date", 12, DAY, lambda x: _day(x.get("doc_date"))), ("Client", 24, None, lambda x: x.get("client_name")), ("MF client", 16, None, lambda x: x.get("client_mf")),
        ("Tél. client", 13, None, lambda x: x.get("client_phone")), ("Adresse client", 22, None, lambda x: x.get("client_address")),
        ("Nombre de lignes", 9, INT, lambda x: len(x.get("items") or [])), ("TVA %", 7, "0.##", lambda x: _num(x.get("tva_rate")) if x.get("tva_rate") is not None else 19),
        ("Note TVA", 18, None, lambda x: x.get("tva_note")), ("Timbre", 8, None, lambda x: "Oui" if x.get("timbre") else "Non"),
        ("Total TTC", 13, MONEY, lambda x: _num(x.get("total_ttc"))), ("Facture d'origine (avoir)", 12, None, lambda x: _inv(x.get("ref_number"))),
        ("Notes", 28, None, lambda x: x.get("notes")), ("Créé le", 16, STAMP, lambda x: _dt(x.get("created_at"))), ("Supprimé le", 16, STAMP, lambda x: _dt(x.get("deleted_at")))],
        docs, extra_from=True, used={"kind", "number", "manual_no", "regime", "doc_date", "client_name", "client_mf", "client_phone", "client_address", "items",
                                     "tva_rate", "tva_note", "timbre", "total_ttc", "ref_number", "notes", "created_at", "deleted_at"})
    lines = []
    for x in docs:
        for i, it in enumerate(x.get("items") or [], 1):
            if isinstance(it, dict):
                lines.append({"_d": x, "_n": i, **it})
    def lt(o):
        q, u = _num(o.get("qty")) or 1, _num(o.get("ttc"))
        return q * u if u is not None else None
    add("Lignes de factures", "Chaque produit de chaque facture / devis / avoir", [
        ("Document", 9, None, lambda o: DOCS.get(o["_d"].get("kind"), (o["_d"].get("kind"), ""))[0]), ("Numéro", 11, None, lambda o: dno(o["_d"])),
        ("Date", 12, DAY, lambda o: _day(o["_d"].get("doc_date"))), ("Client", 22, None, lambda o: o["_d"].get("client_name")), ("Ligne", 6, INT, lambda o: o["_n"]),
        ("Produit", 46, None, lambda o: o.get("desc")), ("Quantité", 9, "0.##", lambda o: _num(o.get("qty")) or 1), ("Prix unitaire TTC", 13, MONEY, lambda o: _num(o.get("ttc"))),
        ("Total TTC", 13, MONEY, lt)], lines, extra_from=True, used={"_d", "_n", "desc", "qty", "ttc"})

    add("Clients", "Le fichier clients", [("Nom", 26, None, lambda c: c.get("name")), ("Téléphone", 14, None, lambda c: c.get("phone")),
        ("Adresse", 28, None, lambda c: c.get("address")), ("MF", 18, None, lambda c: c.get("mf")), ("Notes", 28, None, lambda c: c.get("notes")),
        ("Ajouté le", 16, STAMP, lambda c: _dt(c.get("created_at"))), ("Supprimé le", 16, STAMP, lambda c: _dt(c.get("deleted_at")))],
        sorted(t.get("customers", []), key=lambda c: (c.get("name") or "").lower()), extra_from=True, used={"name", "phone", "address", "mf", "notes", "created_at", "deleted_at"})

    sup = {}
    for d in alive:
        n = (d.get("supplier_name") or "").strip()
        if n and not d.get("is_repair"):
            e = sup.setdefault(n.lower(), {"name": n, "phone": None, "count": 0, "stock": 0, "bought": 0.0, "no_price": 0, "paid": 0.0})
            e["count"] += 1
            e["stock"] += d.get("status") == "in_stock"
            e["bought"] += _num(d.get("purchase_price")) or 0
            e["no_price"] += _num(d.get("purchase_price")) is None
            e["phone"] = e["phone"] or d.get("supplier_phone")
    sp = sorted(t.get("supplier_payments", []), key=lambda p: p.get("paid_at") or "", reverse=True)
    for p in sp:
        if not p.get("deleted_at"):
            n = (p.get("supplier_name") or "").strip()
            sup.setdefault(n.lower(), {"name": n, "phone": None, "count": 0, "stock": 0, "bought": 0.0, "no_price": 0, "paid": 0.0})["paid"] += _num(p.get("amount")) or 0
    add("Fournisseurs", "Par fournisseur : téléphones achetés, payé, reste à payer", [("Fournisseur", 22, None, lambda e: e["name"]), ("Téléphone", 14, None, lambda e: e["phone"]),
        ("Téléphones achetés", 11, INT, lambda e: e["count"]), ("Encore en stock", 10, INT, lambda e: e["stock"]), ("Total acheté", 14, MONEY, lambda e: e["bought"]),
        ("Sans prix d'achat", 10, INT, lambda e: e["no_price"]), ("Payé", 14, MONEY, lambda e: e["paid"]), ("Reste à payer", 14, MONEY, lambda e: e["bought"] - e["paid"])],
        sorted(sup.values(), key=lambda e: e["name"].lower()))
    add("Paiements fournisseurs", "Chaque paiement fait à un fournisseur", [("Date", 12, DAY, lambda p: _day(p.get("paid_at"))), ("Fournisseur", 22, None, lambda p: p.get("supplier_name")),
        ("Montant", 14, MONEY, lambda p: _num(p.get("amount"))), ("Note", 30, None, lambda p: p.get("note")), ("Supprimé le", 16, STAMP, lambda p: _dt(p.get("deleted_at")))],
        sp, extra_from=True, used={"paid_at", "supplier_name", "amount", "note", "deleted_at"})

    pays = sorted(t.get("instalment_payments", []), key=lambda p: p.get("paid_at") or "", reverse=True)
    paid = {}
    for p in pays:
        if not p.get("deleted_at"):
            paid[p.get("plan_id")] = paid.get(p.get("plan_id"), 0) + (_num(p.get("amount")) or 0)
    plans = sorted(t.get("instalment_plans", []), key=lambda p: p.get("created_at") or "", reverse=True)
    plan_of = {p.get("id"): p for p in plans}
    add("Facilités", "Ventes en facilité : total, acompte, payé, reste", [("Client", 22, None, lambda p: p.get("client_name")), ("Téléphone", 14, None, lambda p: p.get("client_phone")),
        ("Produit", 32, None, lambda p: p.get("description")), ("Total", 12, MONEY, lambda p: _num(p.get("total"))), ("Acompte", 12, MONEY, lambda p: _num(p.get("deposit"))),
        ("Mois", 7, INT, lambda p: p.get("months")), ("1re échéance", 12, DAY, lambda p: _day(p.get("first_due"))), ("Payé", 12, MONEY, lambda p: paid.get(p.get("id"), 0)),
        ("Reste", 12, MONEY, lambda p: (_num(p.get("total")) or 0) - paid.get(p.get("id"), 0)), ("Clôturée le", 16, STAMP, lambda p: _dt(p.get("closed_at"))),
        ("Créée le", 16, STAMP, lambda p: _dt(p.get("created_at"))), ("Notes", 24, None, lambda p: p.get("notes")), ("Supprimée le", 16, STAMP, lambda p: _dt(p.get("deleted_at")))],
        plans, extra_from=True, used={"client_name", "client_phone", "description", "total", "deposit", "months", "first_due", "closed_at", "created_at", "notes", "deleted_at"})
    add("Paiements facilités", "Chaque paiement reçu pour une facilité", [("Date", 16, STAMP, lambda p: _dt(p.get("paid_at"))),
        ("Client", 22, None, lambda p: plan_of.get(p.get("plan_id"), {}).get("client_name")), ("Produit", 28, None, lambda p: plan_of.get(p.get("plan_id"), {}).get("description")),
        ("Montant", 12, MONEY, lambda p: _num(p.get("amount"))), ("Note", 28, None, lambda p: p.get("note")), ("Supprimé le", 16, STAMP, lambda p: _dt(p.get("deleted_at")))],
        pays, extra_from=True, used={"paid_at", "amount", "note", "deleted_at"})

    add("Réparations", "Tickets de réparation des clients", [("Reçu le", 16, STAMP, lambda r: _dt(r.get("received_at"))), ("Client", 22, None, lambda r: r.get("owner_name")),
        ("Tél. client", 14, None, lambda r: r.get("owner_phone")), ("Modèle", 24, None, lambda r: r.get("model")), ("Couleur", 12, None, lambda r: color(r.get("color"))[0]),
        ("IMEI", 18, None, lambda r: r.get("imei1")), ("Panne", 28, None, lambda r: r.get("issue")), ("Prix", 12, MONEY, lambda r: _num(r.get("price"))),
        ("Statut", 13, None, lambda r: REPAIR.get(r.get("status"), r.get("status"))), ("Livré le", 16, STAMP, lambda r: _dt(r.get("delivered_at"))),
        ("Notes", 28, None, lambda r: r.get("notes")), ("Supprimé le", 16, STAMP, lambda r: _dt(r.get("deleted_at")))],
        sorted(t.get("repairs", []), key=lambda r: r.get("received_at") or "", reverse=True), extra_from=True,
        used={"received_at", "owner_name", "owner_phone", "model", "color", "imei1", "issue", "price", "status", "delivered_at", "notes", "deleted_at"})
    add("Sajalni", "Chaque vérification Sajalni", [("Date", 16, STAMP, lambda c: _dt(c.get("checked_at"))), ("Modèle", 26, None, lambda c: by_id.get(c.get("device_id"), {}).get("model")),
        ("IMEI vérifié", 18, None, lambda c: c.get("imei_checked")), ("N° de série", 18, None, lambda c: c.get("serial_checked")),
        ("Résultat", 13, None, lambda c: SAJ.get(c.get("result_status"), c.get("result_status"))), ("Source", 14, None, lambda c: c.get("source")), ("Message", 30, None, lambda c: c.get("message"))],
        sorted(t.get("tasjil_checks", []), key=lambda c: c.get("checked_at") or "", reverse=True), extra_from=True,
        used={"checked_at", "imei_checked", "serial_checked", "result_status", "source", "message"})
    cnt = {}
    for d in alive:
        b = (d.get("brand") or "").strip().lower()
        e = cnt.setdefault(b, [0, 0])
        e[0] += d.get("status") == "in_stock"
        e[1] += 1
    add("Marques", "Les marques, avec le nombre de téléphones", [("Marque", 18, None, lambda b: b.get("name")), ("En stock", 9, INT, lambda b: cnt.get((b.get("name") or "").lower(), [0, 0])[0]),
        ("Total", 9, INT, lambda b: cnt.get((b.get("name") or "").lower(), [0, 0])[1]), ("Ajoutée le", 16, STAMP, lambda b: _dt(b.get("created_at")))],
        sorted(t.get("brands", []), key=lambda b: (b.get("name") or "").lower()), extra_from=True, used={"name", "created_at"})
    add("Activité", "Journal : qui a fait quoi, et quand", [("Date", 16, STAMP, lambda a: _dt(a.get("created_at"))), ("Action", 22, None, lambda a: a.get("action")),
        ("Sur", 12, None, lambda a: a.get("entity_type")), ("Détail", 60, None, lambda a: a.get("summary"))],
        sorted(t.get("audit_log", []), key=lambda a: a.get("created_at") or "", reverse=True), extra_from=True, used={"created_at", "action", "entity_type", "summary", "entity_id", "user_id"})
    add("Réglages", "Réglages de l'application (page Administration)", [("Réglage", 16, None, lambda r: r.get("key")), ("Valeur", 80, None, lambda r: r.get("value")),
        ("Modifié le", 16, STAMP, lambda r: _dt(r.get("updated_at")))], t.get("app_settings", []), extra_from=True, used={"key", "value", "updated_at"})

    # ---- the single sheet: key figures, table of contents (links), then every table
    ws = wb.active
    ws.title = "SmartStock"
    ws["A1"] = "Sauvegarde SmartStock : toutes les données"; ws["A1"].font = Font(bold=True, size=15, color="1C5DB5")
    figs = [("Date de la sauvegarde", _dt(data.get("created_at")), STAMP), ("Téléphones en stock", len(stock), INT),
            ("Valeur du stock (prix d'achat)", sum(_num(d.get("purchase_price")) or 0 for d in stock), MONEY),
            ("Téléphones vendus", len(sold), INT), ("Ventes (sans les annulées)", len(live_sales), INT),
            ("Chiffre d'affaires (toutes les ventes)", sum(_num(s.get("sale_price")) or 0 for s in live_sales), MONEY),
            ("Ventes sans prix", sum(1 for s in live_sales if _num(s.get("sale_price")) is None), INT)]
    for i, (k, v, f) in enumerate(figs, 3):
        ws.cell(row=i, column=1, value=k).font = Font(bold=True)
        c = ws.cell(row=i, column=2, value=v); c.number_format = f; c.alignment = Alignment(horizontal="left")
    r0 = len(figs) + 4
    ws.cell(row=r0, column=1, value="Sommaire : cliquez sur un nom pour aller au tableau").font = Font(bold=True, size=12)
    toc = r0 + 1
    row = toc + len(sheets) + 3
    widths = {1: 30, 2: 26}
    starts = []
    for title, what, cols, objs, k in sheets:
        starts.append(row)
        row = _table(ws, row, title, what, cols, objs, widths=widths, **k)
    for i, ((title, what, _c, objs, _k), at) in enumerate(zip(sheets, starts), toc):
        c = ws.cell(row=i, column=1, value=title); c.hyperlink = Hyperlink(ref=c.coordinate, location=f"'SmartStock'!A{at}", display=title); c.font = Font(color="1C5DB5", underline="single")
        ws.cell(row=i, column=2, value=f"{len(objs)} ligne{'s' if len(objs) > 1 else ''}").alignment = Alignment(horizontal="left")
        ws.cell(row=i, column=3, value=what).font = Font(color="566373")
    for j, w in widths.items():
        ws.column_dimensions[get_column_letter(j)].width = w
    ws.cell(row=row, column=1, value="Le fichier .json.gz de la même sauvegarde garde une copie exacte de la base de données (pour une restauration).").font = Font(italic=True, color="7C8896")
    ws.sheet_view.zoomScale = 90

    out = io.BytesIO()
    wb.save(out)
    return out.getvalue()


def xlsx_name(now=None):
    now = now or datetime.now(TN)
    return f"SmartStock-sauvegarde-{now:%Y-%m-%d-%H%M}.xlsx"
