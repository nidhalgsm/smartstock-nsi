"""Static cross-check: frontend API calls <-> backend routes <-> database columns. Run: python tools/check_contract.py"""
import glob, os, re, sys
root = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); R = lambda *p: open(os.path.join(root, *p), encoding="utf-8").read(); bad = []
routes = set()
for f in glob.glob(f"{root}/backend/app/api/v1/*.py"):
    s = open(f).read(); m = re.search(r'APIRouter\(([^)]*)\)', s); pre = (re.search(r'prefix="([^"]*)"', m.group(1)) or [0, ""])[1] if m else ""
    for _, p in re.findall(r'@router\.(get|post|patch|delete|put)\("([^"]*)"', s): routes.add(pre + re.sub(r"\{[^}]+\}", "{}", p))
js = R("frontend", "app.js")
for line in js.splitlines():
    if "api(" in line:
        for lit in re.findall(r'["`](/[a-zA-Z][^"`]*)["`]', line):
            c = re.sub(r"\$\{[^}]*\}", "{}", lit.split("?")[0])
            if not (c in routes or (c.endswith("/") and any(r.startswith(c) for r in routes))): bad.append(f"frontend calls unknown route {c}")
sql = R("database", "01_schema_fresh_install.sql"); sch = R("backend", "app", "schemas.py")
cols = set(re.findall(r"\b(\w+) (?:uuid|text|smallint|boolean|numeric\(\d+,\d+\)|timestamptz)(?!\w)", re.search(r"create table devices \((.*?)\n\);", sql, re.S).group(1)))
fields = re.findall(r"^    (\w+):", sch.split("class DeviceIn")[1].split("class SaleIn")[0], re.M)
bad += [f"DeviceIn field {f} is not a devices column" for f in fields if f not in cols]
body = re.search(r"const body = \{(.*?)\};", js, re.S).group(1); keys = re.findall(r"(\w+):", body)
bad += [f"frontend sends {k} not accepted by DeviceIn" for k in keys if k not in fields]
sale = re.search(r'api\("/sales", \{ method: "POST", body: JSON.stringify\(\{(.*?)\}\)', js, re.S).group(1)
bad += [f"frontend sale field {k} unknown" for k in re.findall(r"(\w+):", sale) if k not in re.findall(r"^    (\w+):", sch.split("class SaleIn")[1], re.M)]
rpc = set(re.findall(r'"(p_\w+)"', re.search(r'rpc\("sell_device", \{(.*?)\}\)', R("backend", "app", "api", "v1", "sales.py"), re.S).group(1))); fn = set(re.findall(r"\b(p_\w+) ", re.search(r"function sell_device\((.*?)\)", sql).group(1)))
if rpc != fn: bad.append(f"sell_device params differ: {rpc ^ fn}")
mig = "".join(open(f).read() for f in sorted(glob.glob(f"{root}/database/migrations/*.sql")))
for c in ("sajalni_status", "color", "ram", "rom", "owner_name", "is_repair", "status_reason", "client_name"):
    if c not in mig: bad.append(f"no migration adds {c}")
for w in ("delete from", "drop table", "truncate"):
    if w in (mig + sql).lower(): bad.append(f"SQL contains destructive statement: {w}")
print("routes:", len(routes)); print("\n".join(bad) if bad else "CONTRACT OK"); rc = 1 if bad else 0
# --- icons: every {{token}} has an SVG, and no colour emoji is left in the frontend
js = R("frontend", "app.js"); have = set(re.findall(r"^\s+(\w+): `<", js, re.M)); tok = set(re.findall(r"\{\{(\w+)\}\}", js))
left = re.findall(r"[\U0001F300-\U0001FAFF\u2600-\u27BF\u2B00-\u2BFF\u23E0-\u23FF\u2190-\u21FF\u25D0]", js + R("frontend", "index.html"))
print("icons:", len(have), "| tokens used:", len(tok)); e = [f"icon token without SVG: {t}" for t in tok - have] + ([f"emoji left: {left}"] if left else [])
print("\n".join(e) if e else "ICONS OK"); rc = 1 if (e or rc) else 0

# --- a property handler that returns an expression (x.onclick = e => a && b()) returns false -> the browser CANCELS the click/key (dead Save button)
bad_h = re.findall(r"\.on[a-z]+\s*=\s*(?:\(\w*\)|\w+)\s*=>\s*[^{;\n]*&&[^;\n]*;", js)
css = R("frontend", "styles.css") + "".join(re.findall(r"<style>(.*?)</style>", js, re.S)); used = set()  # + styles of printed pages (invoice)
for m in re.findall(r'class="([^"]+)"', js):
    if "${" in m and "}" not in m: continue
    used |= {c for c in m.split() if re.fullmatch(r"[a-z][\w-]*", c)}
no_style = {"hm", "sm", "donut"}; miss = sorted(c for c in used if "." + c not in css and c not in no_style and not c.startswith("b-"))
print("HANDLERS OK" if not bad_h else "BAD HANDLERS (return false cancels clicks): " + str(bad_h)); print("CSS CLASSES OK" if not miss else "classes used but not styled: " + str(miss))
sys.exit(1 if (bad_h or miss or rc) else 0)
