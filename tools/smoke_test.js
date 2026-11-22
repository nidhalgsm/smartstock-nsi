// Runs frontend/app.js with a fake DOM + fake API and opens every page. Run: node tools/smoke_test.js
const vm = require("vm"), fs = require("fs"), path = require("path");
const el = () => ({ innerHTML: "", style: {}, value: "", dataset: {}, checked: false, disabled: false, appendChild() {}, remove() {}, hasAttribute: () => false, focus() {} });
const els = {}; const created = []; const errs = [];
Object.assign(global, {
  document: { querySelector: () => null, head: el(), addEventListener() {}, getElementById: id => els[id] || (els[id] = el()), documentElement: { dataset: {}, lang: "", style: { setProperty() {} }, classList: { toggle() {} } }, body: el(), createElement: () => { const e = el(); created.push(e); return e; }, querySelectorAll: () => [] },
  localStorage: { getItem: () => null, setItem() {} }, MutationObserver: class { observe() {} }, window: { open() { return { document: { write() {}, close() {} }, focus() {}, print() {} }; } }, requestAnimationFrame() {},
  supabase: { createClient: () => ({ auth: { getSession: async () => ({ data: { session: null } }), onAuthStateChange() {}, signInWithPassword: async () => ({ error: null }), signOut: async () => {}, refreshSession: async () => {} } }) },
  location: { origin: "http://x" }, qrcode: () => ({ addData() {}, make() {}, createDataURL: () => "data:x" }), SUPABASE_URL: "u", SUPABASE_ANON_KEY: "k", API: "http://x", confirm: () => true });
Object.defineProperty(global, "navigator", { value: {}, configurable: true }); URL.createObjectURL = () => "";
const dev = { id: "1", model: "Galaxy", category: "parallele", imei1: "490154203237518", imei2: null, serial_number: "SN1", supplier_name: "S", color: "Black", ram: 8, rom: 128, purchase_price: 100, expected_sale_price: 150, sajalni_status: "autorise", status: "in_stock", created_at: "2026-01-01T00:00:00Z", purchase_date: "2026-01-01T00:00:00Z",
  sale: { sale_date: "2026-02-01T00:00:00Z", sale_price: 160, client_name: "Ali", seller_name: "me" } };
const rep = { id: "r1", owner_name: "Sam", owner_phone: "22123456", model: "A1", status: "ready", received_at: "2026-01-01T00:00:00Z", delivered_at: null, price: 50 };
const fx = p => p.startsWith("/system") ? { ok: true, missing: [] } : p.startsWith("/repairs/counts") ? { all: 1, ready: 1 } : p.startsWith("/repairs") ? { items: [rep], total: 1 } : p.startsWith("/warranty") ? dev : p.startsWith("/dashboard") ? { in_stock: 1, blocked_in_stock: 1, sold: 1, tunisien: 0, parallele: 1, stock_value_tnd: 100, revenue_tnd: 160, gross_margin_tnd: 60 }
  : p.startsWith("/alerts") ? { never: [dev], old: [dev], blocked: [dev], warranty: [{ kind: "phone" }], slow: [{ ...dev, days: 40 }] } : p.startsWith("/tasjil/last") ? { "1": { result_status: "autorise", checked_at: "2026-01-02T00:00:00Z", n: 2 } }
  : p.startsWith("/export") ? [{ model: "a", imei1: "1" }] : /history/.test(p) ? [{ at: "2026-01-01T00:00:00Z", text: "Added" }] : p.startsWith("/devices/lookup") ? dev : { items: [dev], total: 1 };
(async () => {
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", "frontend", "assets.js"), "utf8"));
  if (!/^data:image\/jpeg;base64,\/9j\//.test(ASSETS.bg) || !ASSETS.favicon.startsWith("data:image/svg+xml")) errs.push("assets.js broken");
  vm.runInThisContext(fs.readFileSync(path.join(__dirname, "..", "frontend", "app.js"), "utf8"));
  await new Promise(r => setTimeout(r, 20));
  const out = []; global.__errs = errs; global.__fx = fx;
  vm.runInThisContext(`toast = (m, ok) => { if (!ok) __errs.push(m); }; api = async p => __fx(p); session = { user: { email: "a@b.c" } };`);
  for (const k of ["dash", "stock", "add", "sell", "sold", "tasjil", "tools", "repairs", "warranty"]) { vm.runInThisContext(`page = "${k}"; shell();`); await new Promise(r => setTimeout(r, 20)); out.push(k + ":" + (els.v.innerHTML.length > 50 ? "ok" : "EMPTY")); }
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
  console.log(out.join("  ")); console.log(errs.length ? "ERRORS: " + errs.join(" | ") : "SMOKE OK");
  process.exit(errs.length || out.some(x => x.includes("EMPTY")) ? 1 : 0);
})().catch(e => { console.log("CRASH", e.stack.split("\n").slice(0, 4).join("\n")); process.exit(1); });
