# SmartStock TN — final project
```
smartstock-final/
├── backend/    FastAPI (Render)   app/{main,core,schemas}.py, app/api/v1/{devices,sales,dashboard,extras}.py, tests/
├── frontend/   plain HTML/CSS/JS  index.html, styles.css, app.js, config.js   (Netlify)
├── database/   01_schema_fresh_install.sql + migrations/002..005   (Supabase)
├── tools/      check_contract.py, smoke_test.js
└── netlify.toml  (publish = "frontend", no build command)
```
## 1. Database (Supabase SQL Editor) — never deletes data
* Existing database: run `database/migrations/002` ... `007` in order (safe to re-run).
* Empty project: run `database/01_schema_fresh_install.sql` only.
## 2. Backend (Render)
Root Directory `backend` · Build `pip install -r requirements.txt` · Start `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
Env: `SUPABASE_URL`, `SUPABASE_SERVICE_KEY` (service_role / secret key), `CORS_ORIGINS` (your Netlify URL, no trailing slash), `PYTHON_VERSION=3.12.7`.
## 3. Frontend (Netlify)
Edit `frontend/config.js` (Supabase URL, **anon** key, Render URL ending `/api/v1`). Deploy the `frontend` folder (no build command).
## 4. Checks you can re-run
```
python tools/check_contract.py        # frontend calls <-> backend routes <-> DB columns
node tools/smoke_test.js              # opens every page with fake data
cd backend && pip install -r requirements.txt && python -m unittest discover -s tests
```

## Notes (v5)
* Blank-screen fix: `boot()` no longer calls Supabase inside `onAuthStateChange` (it could deadlock); `index.html` shows a loader / error / reload link instead of a black page, loads Supabase from a second CDN if the first fails, and `netlify.toml` sends `Cache-Control: no-cache` so old files are never mixed with new ones.
* Icons: monochrome line icons (inline SVG, `ICONS` in `frontend/app.js`) follow the text color. Add one by adding a name to `ICONS` and writing `{{name}}` in any rendered text.
* Keep your own `frontend/config.js` when updating.

## Notes (v6)
* New: Repairs (repair tickets, own table), Warranty lookup + QR on the receipt, notification bell, Ctrl+K quick search, accent colour, saved filters, blurred shop background (`frontend/bg.jpg`), installable on phones (bottom navigation bar, `manifest.json`).
* "Repaired phone" in Add phone = phones nobody collected: they stay in stock and are SOLD. Customer repairs live in the Repairs page.
* Scanning: camera (Chrome Android: built-in detector; PC/iPhone/Firefox: ZXing library) and USB/Bluetooth scanners (Enter moves to the next field).
* Database: run `database/migrations/006_repairs_and_sellable_repaired.sql`.

## Images are code now (v7)
`frontend/assets.js` contains the logo, app icons and background image as data URIs and applies them (background, favicon, phone home-screen icon, install manifest). No separate image files are needed.
To change an image: replace it in `design/` and run `python tools/build_assets.py` (then `--check` to verify).

## Speed notes (v8)
* Run `database/migrations/007_performance.sql` (search indexes + dashboard in one SQL call). The backend still works without it, only slower.
* Render free servers sleep after ~15 min: the first request then takes 30-60 s. The site now wakes the server as soon as the page opens; to keep it awake, create a free monitor (UptimeRobot / cron-job.org) that opens `https://YOUR-SERVICE.onrender.com/health` every 5 minutes.
* Keep Render and Supabase in the same region (EU), every request makes several database calls.
* Lite mode (lightning button, automatic on phones and weak PCs) removes blur and animations.
* When you edit `app.js`, `styles.css` or `assets.js`, change `?v=7` to `?v=8` in `index.html` (they are cached for a year).

## Edit-phone fixes (v9)
* The reason a save fails now stays visible inside the form (and the Save button shows "Saving…").
* Backend errors come back as readable messages instead of "Failed to fetch" / "Request failed".
* Enter only jumps to the next field inside IMEI / Serial fields (scanners); everywhere else Enter saves.
* RAM / ROM selects now share the row evenly (RAM was squeezed to a few pixels).
* Bump `?v=` in `index.html` whenever you change `app.js` / `styles.css` / `assets.js` (now `?v=8`).

## v10
* Normal phones never write the repair columns (`is_repair`, `owner_name`), so add/edit works even if migration 005 was not run. A red banner (from `/api/v1/system/check`) tells you which migrations are missing.
* After an edit the app compares what the server stored with what you typed and shows the difference instead of a silent "Saved".
* `https://YOUR-SERVICE.onrender.com/health` now shows `"version": "v10"`: open it to confirm the new backend is really live.

## v11 — Save button fix + new UI
* **Bug fixed:** the dark overlay behind every pop-up had a click handler that returned `false` when you clicked inside the pop-up; the browser treats that as "cancel the click", so the Save button of *Edit phone* and *New repair* never submitted and the "Repaired phone" checkbox could not be ticked. Handlers must not return values.
* Regression tests: `tools/check_contract.py` rejects that pattern and checks every CSS class used by the app exists; `tools/smoke_test.js` clicks inside a pop-up and replays an edit.
* New UI: simple dark dashboard (greeting, animated donut, 7-day sales bars, stat tiles), same functions. Accent colour picker in the top bar (default blue).

## v12 — Stock filters
* **Filters** button on Stock and Sold phones: all filters (type, model, dates) are inside it; the number on the button = filters in use; *Clear filters* resets them.
* **Model filter** (Stock): the list is built from the phone names in stock with their count, e.g. `Honor X7d (3)`. New names appear by themselves.
* Model names are saved tidy (no extra spaces); upper/lower case is ignored when filtering.
* Database: run `database/migrations/008_stock_models.sql` (optional: makes the model list faster; it also removes extra spaces in existing model names).
* `index.html` now uses `?v=13`. `/health` shows `"version": "v11"`.


## v13 — Sajalni fixed and simpler, page numbers
* **Sajalni has 3 statuses only:** À vérifier, Autorisé, Non autorisé ("Bloqué" is now shown and saved as "Non autorisé"; "Enregistré temporairement" counts as "À vérifier").
* **One source of truth:** the phone's Sajalni status. Changing it anywhere (Edit phone, Sajalni page, sold phones) updates the Sajalni page, Stock, the dashboard and the bell at once, and adds a line in the phone's Sajalni history.
* **Sajalni page:** the 3 cards are clickable and show their phones as a list (+ "Tous les téléphones"); each row has Vérifier, ✓ Autorisé, ✗ Non autorisé, ↺ À vérifier and History.
* **Bell:** "Non autorisés en stock" and "Parallèles à vérifier"; it refreshes right after every change.
* **Every list** (Stock, Vendus, Sajalni, Réparations): page numbers `‹ 1 2 3 4 5 … 11 ›` and **Par page** 10 / 20 / 30 / 40 / 50 / 100 (default 20, remembered).
* No database migration needed. `index.html` uses `?v=14`; `/health` shows `"version": "v12"`.

## v14 — New clean design + filters everywhere
* **Design:** flat white cards on a light grey background (inspired by modern finance dashboards), thin borders, soft shadows, one accent colour; the **Revenue** card is filled with the accent. No more glass, blur or moving light (`glass.js` is no longer loaded and can be deleted). Font: Onest. Light mode is the default on new devices; dark mode uses the same clean style (account menu → theme). Default accent: orange.
* **Filters on every list** (button *Filtres*): Stock = type, model, supplier, Sajalni, purchase date · Vendus = type, model, seller, sale date · Sajalni = type, model, supplier · Réparations = received date. Names come from the database with their counts.
* **Dashboard period:** Aujourd'hui / 7 jours / 30 jours / Ce mois / Cette année for revenue, margin, phones sold and the chart (the chart now counts every sale, not only the last 50).
* New routes: `/devices/values`, `/sales/sellers`, `/dashboard/period`. No database migration. `index.html` uses `?v=15`; `/health` shows `"version": "v13"`.

## v15 — Simpler dashboard
* 4 numbers (Chiffre d'affaires, Marge, Téléphones vendus, En stock + value), one sales chart, an **À faire** list (Sajalni à vérifier, non autorisés, réparations prêtes, garanties qui finissent) and the 5 latest sales. Each to-do line opens the right page already filtered. On phones, *À faire* comes before the chart.
* Frontend only: no backend or database change. `index.html` uses `?v=16`.

## v16 — Invoice (BL- FACTURE) instead of the warranty paper
* The receipt button on *Téléphones vendus* now prints a **BL- FACTURE T001, T002…** (A4) in the style of the shop's invoices: shop details, client, phone (model, colour, RAM/ROM, IMEI 1/2, S/N), warranty dates (phone 1 year, battery 3 months), HT / TVA 19% / timbre fiscal 1,000 / Total TTC, amount in words, QR code, stamp & signature box.
* The **T series** keeps app invoices apart from the handwritten **D** series. Numbers are given by the database (one per sale, never twice). Existing sales are numbered in date order.
* The sale price is treated as the **TTC** unit price (HT = TTC ÷ 1.19); the timbre fiscal is added on top, as on the reference invoice. Shop details, TVA and timbre are at the top of the invoice code in `app.js` (`SHOP`, `TVA`, `TIMBRE`).
* Database: run `database/migrations/009_invoice_numbers.sql` (required; without it the invoice has no number and the app shows the red banner). `index.html` uses `?v=17`; `/health` shows `"version": "v14"`.

## v17 — Facturation (factures + devis) and the invoice total fix
* **Fix:** prices are TTC (TVA 19% included): HT = TTC ÷ 1.19 (479 → HT 402,521, TVA 76,479) and **Total TTC = the price**. The timbre fiscal (1,000) is only added when *"Ajouter le timbre fiscal"* is ticked.
* **New page Facturation** (menu *Ventes*): tabs *Factures* / *Devis*, search, date filter, page numbers. *Nouvelle facture* / *Nouveau devis*: client (name, phone, MF, address), date, products (any product, quantity, price TTC — names already used are suggested with their price), conditions/notes, live totals → **Générer** creates the number, builds the PDF, saves it and opens it (downloads it on phones).
* Numbers: factures **T001…** (same series as phone sales, never twice), devis **DV001…**. A devis can be duplicated or **transformed into a facture**; factures cannot be deleted (continuous numbering), devis can.
* **Sold phones → receipt button**: opens the invoice form already filled with the phone (IMEI, S/N, warranty dates, QR). Once generated, the same button opens that invoice.
* PDFs are written directly by the browser (standard Helvetica, vector lines, deflate compression): **about 2 KB per document**, stored in the `documents` table (`pdf` column) with the document's data.
* Database: run `009_invoice_numbers.sql` (if not done) then **`010_documents.sql`**. New routes: `/documents`. `index.html` uses `?v=18`; `/health` shows `"version": "v15"`.

## v18 — Add phone default + new Outils page
* **Add phone:** a *Tunisien* phone gets the Sajalni status **Autorisé** by default (it can still be changed); switching to *Parallèle* puts it back to *À vérifier*. Editing a phone never changes its saved status.
* **Outils:** the exports (CSV / PDF) are on top; below, 5 cards with their count — *Parallèles jamais vérifiés*, *Vérifications anciennes (30 j+)* (last Sajalni check older than 30 days), *Stock lent (30 jours et plus)*, *Liste de réparation*, *Défectueux*. One tap on a card shows its list with the same list system as the other pages (search, page numbers, rows per page) and the same row buttons (Sajalni check / Autorisé / Non autorisé, view, edit, history, status, delete). Lists refresh after every change made from there.
* No database change. `index.html` uses `?v=19`.

## v19 — Security, backups, returns, customers, cash, suppliers, instalments, monthly report, activity
* **Security:** on Render set `ALLOWED_EMAILS=nidhalgsm2025@gmail.com` → any other account gets "not allowed" (403). In Supabase: Authentication → Sign In / Providers → turn off "Allow new users to sign up".
* **Sauvegardes** (left menu + account menu): one click = all data in one compressed file (`.json.gz`, a few KB), then shared to WhatsApp +216 98 151 001 (phone: share sheet; computer: download + WhatsApp opens). The dashboard reminds you after 7 days.
* **Returns:** sold phones → ↺ *Annuler la vente*: reason + where the phone goes (stock / repair / defective). The sale no longer counts (revenue, margin, warranty) and the cash register shows the refund that day. If the sale had an invoice, a credit note **AVOIR AV001…** is made (Facturation → Avoirs).
* **Sales without a price:** *Ajouter le prix* in the list, ✎ to correct price/client, filter *Seulement les ventes sans prix*, dashboard to-do line.
* **Clients:** customer file (name, phone, address, MF, notes) with history (phones, invoices/quotes, repairs, facilités); filled automatically by invoices; suggested while typing on Vendre, invoices and facilités.
* **Caisse:** 7 days / this month / this year / custom dates → per day: sales, repairs (delivered), instalment payments, refunds, total; PDF.
* **Fournisseurs:** per supplier: phones bought + value, in stock / sold, margin, payments, still owed; record payments.
* **Facilités:** cards (in progress / late / closed / to collect), list with progress, next due date, days late; payments (deposit = first payment), schedule, WhatsApp reminder; created from *Vendre* ("Vendre en facilité") or *Nouvelle facilité*.
* **Outils → Rapport mensuel (PDF):** month vs previous month, top models, stock today.
* **Activité** (account menu): who did what and when, by type.
* Database: run **`011_customers_cash_suppliers_instalments.sql`** (after 009 and 010). `index.html` uses `?v=20`; `/health` shows `"version": "v16"`.

## v20 — French by default, backups to WhatsApp, duplicate models, Print button
- **Language**: the app opens in French (English stays in the profile menu).
- **Sauvegardes** (the page was blank: its card shared the CSS class `.bk` with the login drawing, now `.bkp`):
  - *Télécharger*: the backup file goes to Downloads.
  - *Envoyer sur WhatsApp*: phone = share menu; computer = file downloaded + WhatsApp Web opens on +216 98 151 001.
  - *Envoi automatique*: the server stores the file in a private Supabase Storage bucket `backups` (kept 60 days)
    and sends a WhatsApp text with a 7-day download link through CallMeBot (free, text only, personal use).
  - Setup once: on the WhatsApp phone, activate CallMeBot (see callmebot.com) to get an apikey; on Render add
    `CALLMEBOT_APIKEY`, `BACKUP_CRON_KEY` (a long secret word), optional `WHATSAPP_PHONE` (default +21698151001).
  - Every Sunday 21:00: `.github/workflows/backup.yml`; GitHub secrets `BACKUP_URL` = `https://smartphone-manager.onrender.com/api/v1/backup/cron`, `BACKUP_KEY` = the same secret word.
- **Modèles en double** (Outils): "Honor play20c" with 4/64 and "Honor play20c 4/64" are one model. The name and the RAM/ROM
  are read together; one click renames every phone (stock and sold) to one name with its RAM/ROM ("Honor play20c 4/64").
  New and edited phones are saved with that name automatically. Name/RAM-ROM mismatches are listed to check, never merged.
- **Imprimer**: Facturation rows, the invoice of a sold phone, and after saving a facture/devis/avoir: sends the document
  straight to the printer (no PDF saved). On a phone it opens the PDF to print from its menu.
- No new SQL migration.

## v21 — Backup as Excel + more ways to send it
- **Télécharger Excel**: one `.xlsx` file, one sheet per list: Résumé, Stock, Ventes, Tous les téléphones, Factures, Clients,
  Réparations, Facilités, Paiements facilités, Fournisseurs, Paiements fournisseurs, Sajalni (French headers, filters,
  prices in TND, colour names). *Copie technique (JSON)* keeps the exact data for a database restore.
- **Automatic sending** (button + every Sunday): the Excel file is stored in Supabase Storage (60 days, with its JSON copy)
  and sent to every channel set up on Render:
  - `TEXTMEBOT_APIKEY` — TextMeBot, 1 $/month: message + the Excel file in WhatsApp (+216 98 151 001).
  - `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID` — free: the Excel file in Telegram.
  - `CALLMEBOT_APIKEY` — free, text with the download link (their bot is often full).
- New Python package `openpyxl` (requirements.txt): Render installs it on the next deploy.

## v22 — WhatsApp: you choose the contact
- **Envoyer sur WhatsApp** prepares the Excel backup, then **Ouvrir WhatsApp** opens WhatsApp's contact list:
  choose anyone and send. Phone: the Excel file itself is attached (share menu). Computer: browsers cannot attach a file
  to WhatsApp, so the message carries a 7-day download link (`POST /backup/link`, file kept 60 days in Supabase Storage).
- The automatic-sending block (TextMeBot / Telegram / CallMeBot) is removed from the page: no apikey needed.
  The weekly GitHub job now does nothing unless its secrets exist.

## v23 — TVA au choix, factures déclarées, suppression, sections, RAM/ROM
- **TVA** (nouvelle facture/devis): 19 % (taux normal), 13 % (taux intermédiaire), 7 % (taux réduit), 0 % (exonéré) or a custom
  rate with its own comment. Prices stay TTC: HT = TTC ÷ (1 + taux). The PDF shows the rate in the table and "TVA appliquée : 7 % (taux réduit)".
- **Type de facture**: Normale (T series, automatic) or Déclarée (number typed by hand, e.g. 2026/045, unique). Filter by type in Facturation.
- **Supprimer**: quotes, and the LAST invoice of each series only (its number is given back: no hole). Invoices of a phone sale
  and credit notes cannot be deleted (cancel the sale instead).
- **Sections** (profile menu): switch Fournisseurs and the Clients list off/on, saved for every device.
- **Stock / Vendus / Sajalni / Tableau de bord**: name, RAM/ROM and colour on one line ("Vivo y05e  4/64 Go ●"); RAM and ROM filters.
- Excel backup: Factures sheet has the invoice type, manual number and VAT rate.
- **Migration 012** (`database/migrations/012_invoice_vat_declared_settings.sql`). Deploy guide: `DEPLOY.md`.

## v24 — Model filter without duplicates
- Stock / Vendus / Sajalni model filter: one line per **name + RAM/ROM**, whatever the spelling or case
  ("Honor play10" with 3/64 + "HONOR PLAY10 3GB/64GB" → "Honor play10 3/64 (3)"). Choosing it shows every phone of the group.
  Same rule as Outils > Modèles en double (which renames the phones for good). No migration.

## v25 — No more false "database needs an update" banner
- `/system/check` only reports a migration as missing when the database answers that the column / table / function
  does not exist (42703, 42P01, PGRST20x). A network error (Render waking up, timeout) is retried once, never shown as a
  missing migration, and that uncertain answer is not cached. The banner is in French, ignores the optional 007/008,
  and disappears once the database is up to date.

## v26 — Marques, filtres propres, timbre, arabe dans les PDF, facilités
- **Marques** (migration 013): `brands` table + `devices.brand`, filled for existing phones from the model's first word
  (Galaxy → Samsung, Redmi → Xiaomi...). Phone form: brand list (guessed from the model until chosen). New page **Marques**
  (Inventaire): add, rename (renames the phones too), delete if unused.
- **Filtre Marque** replaces the Modèle filter (Stock, Vendus, Sajalni), with "Sans marque". Filters are no longer saved:
  they start empty after a refresh and each time you leave a page.
- **Timbre fiscal**: always on an invoice, never on a quote (server-side rule; no more checkbox).
- **Arabic in PDFs**: text Helvetica cannot write is drawn by the browser (joined letters, right to left) and placed as a sharp picture.
- **Caisse**: most recent day first.
- **Facilités**: a sale on instalments enters the revenue / margin (dashboard, monthly report) on the day it is fully paid.
- **Vendre**: suggestions while typing (IMEI, serial, model); instalment fields only show when "Vendre en facilité" is ticked
  (global fix: `[hidden]` now always hides).
- **Ajouter un téléphone**: supplier phone number; a Tunisian phone is always "Autorisé" (locked), only a Parallèle one is chosen.
- Search accepts "/" (e.g. "play20c 4/64").

## v27 — Nouveau design léger
- Fond clair et aéré, police DM Sans, une seule couleur d'accent (bleu).
- Menu sans cadre ni titres : les pages du quotidien, puis « Plus » pour Marques, Fournisseurs, Clients, Garantie, Outils, Sauvegardes.
- Accueil : grands chiffres sans cadre, courbe simple, « À faire » ne montre que ce qui demande une action.
- Listes : pastilles Tous / Tunisien / Parallèle / Réparés, un seul bouton (Vendre ou Facture) et les autres actions dans « ⋯ ».
- Téléphone : barre flottante avec Vendre au centre. Mode sombre revu.
- Aucun changement de base de données ni du serveur.

## v28 — Design « Sidi Bou Saïd »
- Menu bleu nuit avec les sections, fond papier clair, police Fira Sans, bleu de Sidi Bou Saïd.
- Tableau de bord : ticket du jour (caisse du jour), barres des ventes, chiffres sous le graphique, À faire en 6 cases, dernières ventes.
- Stock / Vendus : Tous / Tunisien / Parallèle / Réparés, Marque, RAM, ROM, Sajalni directement dans la barre ; « Plus » pour le reste. Statut et Supprimer sont dans « Voir ».
- Téléphone : barre flottante avec Vendre au centre.
- Aucun changement de base de données ni du serveur.

## v29 — Tableau de bord comptoir, panneau de détail, Administration
- Voir CHANGELOG.md (v29). Aucune migration. `/health` affiche "v22".
