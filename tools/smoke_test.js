// Runs frontend/app.js with a fake DOM + fake API and opens every page. Run: node tools/smoke_test.js
const vm = require("vm"), fs = require("fs"), path = require("path");
const el = () => ({ innerHTML: "", textContent: "", style: { setProperty() {}, removeProperty() {} }, value: "", dataset: {}, checked: false, disabled: false, hidden: false, children: [], childNodes: [], appendChild() {}, remove() {}, hasAttribute: () => false, getAttribute: () => null, setAttribute() {}, removeAttribute() {}, classList: { add() {}, remove() {}, toggle() {}, contains: () => false }, querySelector: () => null, querySelectorAll: () => [], addEventListener() {}, getBoundingClientRect: () => ({ left: 0, top: 0, width: 0, height: 0, right: 0, bottom: 0 }), focus() {} });
const els = {}; const created = []; const errs = [];
Object.assign(global, {
  document: { querySelector: () => null, head: el(), addEventListener() {}, getElementById: id => els[id] || (els[id] = el()), documentElement: { dataset: {}, lang: "", style: { setProperty() {} }, classList: { toggle() {} } }, body: el(), createElement: () => { const e = el(); created.push(e); return e; }, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }, MutationObserver: class { observe() {} }, window: { open() { return { document: { write() {}, close() {} }, focus() {}, print() {} }; } }, requestAnimationFrame() {},
  supabase: { createClient: () => ({ auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange() {}, signInWithPassword: async () => ({ error: null }), signOut: async () => {}, refreshSession: async () => {} } }) },
  addEventListener() {}, location: { origin: "http://x" }, qrcode: () => ({ addData() {}, make() {}, createDataURL: () => "data:x" }), SUPABASE_URL: "u", SUPABASE_ANON_KEY: "k", API: "http://x", confirm: () => true });
Object.defineProperty(global, "navigator", { value: {}, configurable: true }); URL.createObjectURL = () => "";
const dev = { id: "1", model: "Galaxy", category: "parallele", imei1: "490154203237518", imei2: null, serial_number: "SN1", supplier_name: "S", color: "Black", ram: 8, rom: 128, purchase_price: 100, expected_sale_price: 150, sajalni_status: "autorise", status: "in_stock", created_at: "2026-01-01T00:00:00Z", purchase_date: "2026-01-01T00:00:00Z",
  sale: { invoice_no: 7, sale_date: "2026-02-01T00:00:00Z", sale_price: 160, client_name: "Ali", seller_name: "me" } };
const rep = { id: "r1", owner_name: "Sam", owner_phone: "22123456", model: "A1", status: "ready", received_at: "2026-01-01T00:00:00Z", delivered_at: null, price: 50 };
const fx = p => p.startsWith("/documents/by-sale") ? Promise.reject(new Error("No invoice for this sale yet")) : p.startsWith("/documents") ? { items: [{ id: "d1", kind: "facture", number: 21, doc_date: "2026-12-06", client_name: "Fahmi", items: [{ desc: "Honor play20c | IMEI 1 : 1", qty: 1, ttc: 479 }], total_ttc: 479, pdf_size: 1800 }], total: 1 } : p.startsWith("/devices/values") ? [{ value: "Galaxy", count: 1 }, { value: "Honor X7d", count: 3 }] : p.startsWith("/sales/sellers") ? [{ value: "Nidhal", count: 4 }] : p.startsWith("/dashboard/period") ? { count: 2, revenue_tnd: 300, gross_margin_tnd: 50, days: { "2026-12-06": { revenue: 300, count: 2 } } } : p.startsWith("/system") ? { ok: true, missing: [] } : p.startsWith("/repairs/counts") ? { all: 1, ready: 1 } : p.startsWith("/repairs") ? { items: [rep], total: 1 } : p.startsWith("/warranty") ? dev : p.startsWith("/dashboard") ? { in_stock: 1, blocked_in_stock: 1, sold: 1, tunisien: 0, parallele: 1, stock_value_tnd: 100, revenue_tnd: 160, gross_margin_tnd: 60 }
  : p.startsWith("/alerts") ? { to_check: [dev], blocked: [dev], warranty: [{ kind: "phone" }], slow: [{ ...dev, days: 40 }] } : p.startsWith("/tasjil/summary") ? { a_verifier: 1, autorise: 34, non_autorise: 6 } : p.startsWith("/tasjil/last") ? { "1": { result_status: "autorise", checked_at: "2026-01-02T00:00:00Z", n: 2 } }
  : p.startsWith("/export") ? [{ model: "a", imei1: "1" }] : /history/.test(p) ? [{ at: "2026-01-01T00:00:00Z", text: "Added" }] : p.startsWith("/devices/lookup") ? dev : { items: [dev], total: 1 };
(async () => {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", "frontend", "assets.js"), "utf8"));
  if (!/^data:image\/jpeg;base64,\/9j\//.test(ASSETS.bg) || !ASSETS.favicon.startsWith("data:image/svg+xml")) errs.push("assets.js broken");
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", "frontend", "app.js"), "utf8"));
  await new Promise(r => setTimeout(r, 20));
  const out = []; global.__errs = errs; global.__fx = fx;
  vm.runInThisContext(`toast = (m, ok) => { if (!ok) __errs.push(m); }; api = async p => __fx(p); session = { user: { email: "a@b.c" } };`);
  for (const k of ["dash", "stock", "add", "sell", "sold", "tasjil", "tools", "repairs", "warranty", "billing"]) { vm.runInThisContext(`page = "${k}"; shell();`); await new Promise(r => setTimeout(r, 20)); out.push(k + ":" + (els.v.innerHTML.length > 50 ? "ok" : "EMPTY")); }
  if (!vm.runInThisContext(`ic("dash")`).includes("<svg")) errs.push("ic() broken"); await vm.runInThisContext(`(async()=>{toggleLang(); toggleLang(); bellOpen(); quick(); repairForm(); repairForm(0); repairReceipt(0); repairWa(0); receipt(0); $("wc").value = "123456"; await findWarranty(); cleanScan("imei1", "IMEI: 490 154 203 237 518") === "490154203237518" || errs.push("cleanScan"); formHtml({ is_repair: true, owner_name: "Sam" }); row(ROWS.stock[0], 0, "stock"); row(ROWS.sold[0], 0, "sold");})()`);
  for (const [k, v] of Object.entries({ category: "parallele", imei1: "869568089768622", imei2: "869568089768630", serial_number: "ASUDJV6119H00102", model: "Honor x7d", color: "#000000", ram: "8", rom: "256", purchase_price: "400", expected_sale_price: "450", notes: "", supplier_name: "Ahmed", sajalni_status: "" })) els[k] = Object.assign(el(), { value: v });
  els.is_repair = Object.assign(el(), { checked: false }); global.__sent = null;
  vm.runInThisContext(`api = async (p, o) => { if (o && o.method === "PATCH") __sent = { p, b: JSON.parse(o.body) }; return o && o.method ? {} : { items: [], total: 0 }; };`);
  await vm.runInThisContext(`saveForm({ preventDefault() {} }, "dev-1")`);
  const sb = (global.__sent || {}).b || {};
  if (!global.__sent || global.__sent.p !== "/devices/dev-1" || sb.ram !== 8 || sb.rom !== 256 || sb.purchase_price !== 400 || sb.model !== "Honor x7d" || sb.imei2 !== "869568089768630" || sb.supplier_name !== "Ahmed" || sb.sajalni_status !== null) errs.push("edit save body wrong: " + JSON.stringify(global.__sent));
  else out.push("edit-save:ok");
  els.formerr = el(); const before = errs.length;
  vm.runInThisContext(`api = async (p, o) => (o && o.method === "PATCH" ? { id: "dev-1", category: "parallele", imei1: "869568089768622", imei2: "869568089768630", serial_number: "ASUDJV6119H00102", model: "Honor x7d", color: "#000000", ram: null, rom: 256, purchase_price: 400, expected_sale_price: 450, notes: null, supplier_name: "Ahmed", sajalni_status: null } : { items: [], total: 0 });`);
  await vm.runInThisContext(`saveForm({ preventDefault() {} }, "dev-1")`);
  if (!String(els.formerr.innerHTML).includes("did not store: ram")) errs.push("silent non-save not detected: " + els.formerr.innerHTML); else out.push("verify:ok");
  errs.length = before;
  vm.runInThisContext(`modal("<p>x</p>")`); const ov = created.filter(e => e.id === "modal").pop(), clickInside = ov.onclick({ target: {} });
  if (clickInside === false) errs.push("pop-up overlay cancels clicks inside it (dead Save button)"); else out.push("popup-click:ok");
  // brand filter: the select is filled from /devices/values?field=brand and the choice is sent to /devices
  els.f_brand = el(); global.__calls = [];
  vm.runInThisContext(`api = async p => { __calls.push(p); return __fx(p); }; L.stock.brand = "honor x7d"; L.stock.cat = ""; page = "stock"; list("stock");`);
  await new Promise(r => setTimeout(r, 30));
  const sel = String(els.f_brand.innerHTML);
  if (!sel.includes("Honor X7d (3)") || !/value="Honor X7d" selected/.test(sel) || !/>(Brand|Marque)<\/option>/.test(sel) || !__calls.some(p => p.includes("field=brand"))) errs.push("brand select wrong: " + sel);
  else if (!__calls.some(p => p.startsWith("/devices?") && p.includes("brand=honor+x7d"))) errs.push("brand filter not sent: " + __calls.join(" "));
  else out.push("brand-filter:ok");
  vm.runInThisContext(`setF("stock", "from", "2026-01-01")`); if (String(els.fcnt.textContent) !== "1") errs.push("filter count wrong: " + els.fcnt.textContent); else out.push("filter-count:ok");
  vm.runInThisContext(`clearF("stock")`); if (vm.runInThisContext(`nFilters("stock")`) !== 0) errs.push("clear filters failed"); else out.push("clear:ok");
  // every list sends its filters to the server
  global.__calls = []; vm.runInThisContext(`Object.assign(L.sold, { cat: "parallele", brand: "Galaxy", seller: "Nidhal", from: "2026-12-01" }); page = "sold"; list("sold");`); await new Promise(r => setTimeout(r, 30));
  const sc = __calls.find(p => p.startsWith("/sales?")) || ""; if (!/category=parallele/.test(sc) || !/brand=Galaxy/.test(sc) || !/seller=Nidhal/.test(sc) || !/date_from=2026-12-01/.test(sc)) errs.push("sold filters not sent: " + sc); else out.push("sold-filters:ok");
  global.__calls = []; vm.runInThisContext(`Object.assign(L.stock, { supplier: "Ahmed", saj: "non_autorise" }); page = "stock"; list("stock");`); await new Promise(r => setTimeout(r, 30));
  const dc = __calls.find(p => p.startsWith("/devices?")) || ""; if (!/supplier=Ahmed/.test(dc) || !/sajalni=non_autorise/.test(dc) || vm.runInThisContext(`nFilters("stock")`) !== 2) errs.push("stock filters not sent: " + dc); else out.push("stock-filters:ok");
  vm.runInThisContext(`clearF("stock"); clearF("sold")`);
  global.__calls = []; vm.runInThisContext(`DP = "30d"; page = "dash"; dash();`); await new Promise(r => setTimeout(r, 30));
  if (!__calls.some(p => /^\/dashboard\/period\?date_from=\d{4}-\d\d-\d\d&date_to=/.test(p))) errs.push("dashboard period not asked"); else out.push("period:ok");
  // v29 counter dashboard: search + quick buttons, today, "To do" (same list as the bell), stock, sales
  const dv = Object.values(els).map(e => String(e.innerHTML || "")).join(" ");
  if (!/class="counter"/.test(dv) || !/id="dtodo"/.test(dv) || !/To do/.test(dv) || !/id="dsales"/.test(dv) || !__calls.some(p => p.startsWith("/repairs/counts")) || !__calls.some(p => p.startsWith("/cash?date_from="))) errs.push("counter dashboard incomplete"); else out.push("dash-todo:ok");
  // Sajalni page: the 3 cards show the counts, the chosen card is the list asked from the server
  global.__calls = []; vm.runInThisContext(`api = async p => { __calls.push(p); return __fx(p); }; L.tasjil.f = "non_autorise"; L.tasjil.page = 1; page = "tasjil"; tasjilPage();`);
  await new Promise(r => setTimeout(r, 30));
  if (String(els.tjn_autorise.textContent) !== "34" || String(els.tjn_non_autorise.textContent) !== "6") errs.push("sajalni counts wrong");
  else if (!__calls.some(p => p.includes("sajalni=non_autorise"))) errs.push("sajalni list not filtered: " + __calls.join(" "));
  else if (!/Not authorised|Non autoris/.test(String(els.v.innerHTML))) errs.push("sajalni labels missing");
  else out.push("sajalni:ok");
  // page numbers: 102 phones, 10 per page, on page 1 -> 1 2 3 4 5 … 11
  const pg = vm.runInThisContext(`localStorage.getItem = () => "10"; pager("stock", { page: 1 }, 102, () => {})`);
  const nums = [...pg.matchAll(/class="pg ?(?:on)?"[^>]*>(\d+)</g)].map(m => m[1]).join(",");
  if (nums !== "1,2,3,4,5,11" || !pg.includes("1–10 / 102") || !/value="100"/.test(pg)) errs.push("pager wrong: " + nums);
  else if (vm.runInThisContext(`pageList(6, 11).join(",")`) !== "1,0,5,6,7,0,11") errs.push("pageList middle wrong");
  else out.push("pager:ok");
  // invoice maths + PDF: 479 TTC -> HT 402,521 / TVA 76,479 / total 479,000 (timbre only when chosen); the PDF is a few KB
  const t1 = vm.runInThisContext(`docTotals({ items: [{ desc: "x", qty: 1, ttc: 479 }], timbre: false })`), t2 = vm.runInThisContext(`docTotals({ items: [{ desc: "a", qty: 3, ttc: 10 }, { desc: "b", qty: 1, ttc: 19.5 }], timbre: true })`);
  const pdf = await vm.runInThisContext(`docPdf({ kind: "devis", number: 3, doc_date: "2026-11-02", client_name: "Mawdy Services", client_address: "Centre Urbain Nord", items: [{ desc: "Oppo Reno 12 F", qty: 1, ttc: 1299 }], notes: "x" }).bytes()`);
  const head = Buffer.from(pdf.slice(0, 8)).toString("latin1");
  if (t1.ht !== 402521 || t1.tva !== 76479 || t1.total !== 479000) errs.push("invoice maths wrong: " + JSON.stringify(t1));
  else if (t2.total !== 50500 || t2.ht + t2.tva !== 49500) errs.push("totals with timbre wrong: " + JSON.stringify(t2));
  else if (!head.startsWith("%PDF-1.4") || pdf.length > 6000) errs.push("pdf wrong: " + head + " " + pdf.length);
  else if (vm.runInThisContext(`inWords(1299000)`) !== "mille deux cent quatre-vingt-dix-neuf dinars.") errs.push("words wrong: " + vm.runInThisContext(`inWords(1299000)`));
  else out.push("invoice:ok(" + pdf.length + "B)");
  console.log(out.join("  ")); console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "SMOKE OK");
  process.exit(errs.length || out.some(x => x.includes("EMPTY")) ? 1 : 0);
})().catch(e => { console.log("CRASH", e.stack.split("\n").slice(0, 4).join("\n")); process.exit(1); });
