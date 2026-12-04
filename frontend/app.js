// ---------- line icons (monochrome, follow the text color) ----------
const ICONS = {
  dash: `<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>`,
  box: `<path d="M21 8 12 3 3 8v8l9 5 9-5z"/><path d="m3 8 9 5 9-5M12 13v8"/>`,
  plus: `<path d="M12 5v14M5 12h14"/>`,
  banknote: `<rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="2.5"/><path d="M6 12h.01M18 12h.01"/>`,
  receipt: `<path d="M5 3h14v18l-3-2-2 2-2-2-2 2-2-2-3 2z"/><path d="M9 8h6M9 12h6"/>`,
  shield: `<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/>`,
  toolbox: `<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5h6v3M3 13h18"/>`,
  eye: `<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>`,
  pencil: `<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>`,
  trash: `<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>`,
  clock: `<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>`,
  sliders: `<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>`,
  undo: `<path d="M9 14 4 9l5-5"/><path d="M4 9h10a6 6 0 0 1 0 12h-3"/>`,
  camera: `<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>`,
  copy: `<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>`,
  external: `<path d="M7 17 17 7M8 7h9v9"/>`,
  download: `<path d="M12 4v11m-5-4 5 5 5-5M4 20h16"/>`,
  printer: `<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3"/><rect x="7" y="14" width="10" height="7"/>`,
  check_circle: `<circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 5-6"/>`,
  alert: `<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17.5h.01"/>`,
  ban: `<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>`,
  hourglass: `<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>`,
  search: `<circle cx="11" cy="11" r="6"/><path d="m20 20-4.5-4.5"/>`,
  alert_circle: `<circle cx="12" cy="12" r="9"/><path d="M12 7v6M12 16.5h.01"/>`,
  user: `<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>`,
  heart: `<path d="M12 20s-8-5-8-11a4.5 4.5 0 0 1 8-2.5A4.5 4.5 0 0 1 20 9c0 6-8 11-8 11z"/>`,
  x_circle: `<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>`,
  wrench: `<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>`,
  phone: `<rect x="7" y="2" width="10" height="20" rx="2.5"/><path d="M11 18h2"/>`,
  check: `<path d="m5 12 5 5 9-10"/>`,
  x: `<path d="m6 6 12 12M18 6 6 18"/>`,
  arrow_left: `<path d="M19 12H5m6-6-6 6 6 6"/>`,
  arrow_right: `<path d="M5 12h14m-6-6 6 6-6 6"/>`,
  zap: `<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>`,
  bell: `<path d="M6 9a6 6 0 0 1 12 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4"/>`,
  message: `<path d="M4 5h16v11H9l-5 4z"/>`,
  award: `<circle cx="12" cy="9" r="6"/><path d="m8.5 14-1.5 7 5-3 5 3-1.5-7"/>`,
  menu: `<path d="M4 7h16M4 12h16M4 17h10"/>`,
  chev_left: `<path d="m15 6-6 6 6 6"/>`,
  chev_right: `<path d="m9 6 6 6-6 6"/>`,
  chev_ud: `<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>`,
  logout: `<path d="M15 4h4v16h-4M10 8l-4 4 4 4M6 12h10"/>`,
  sun: `<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>`,
  moon: `<path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/>`,
  globe: `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/>`,
  palette: `<path d="M12 3a9 9 0 0 0 0 18c1.5 0 2-1 2-2s-1-1.5-1-2.5 1-1.5 2-1.5h2a4 4 0 0 0 4-4c0-4.5-4-8-9-8z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>`,
  lock: `<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
  eye_off: `<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>`,
  wallet: `<path d="M4 7a2 2 0 0 1 2-2h12v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/>`,
  trend: `<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>`,
  stack: `<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>`,
  logo: `<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.5 18.5h3M9.5 9.5l2 2 3.5-4"/>`,
  contrast: `<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>`
};
const ic = n => ICONS[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>` : "";
// double-brace tokens in any HTML we render become icons
if (typeof Element !== "undefined") { const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
  Object.defineProperty(Element.prototype, "innerHTML", { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, typeof v === "string" ? v.replace(/\{\{(\w+)\}\}/g, (m, n) => ic(n)) : v); } }); }
const $ = id => document.getElementById(id), esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const fmt = n => n == null ? "—" : Number(n).toFixed(3) + " TND", fdate = s => s ? new Date(s).toLocaleString("fr-FR", { timeZone: "Africa/Tunis" }) : "—";
const SAJ = { autorise: "Autorisé", non_autorise: "Non autorisé", bloque: "Bloqué" }, RES = { ...SAJ, enregistre_temporairement: "Enregistré temporairement", a_verifier: "À vérifier", erreur: "Erreur de vérification" };
const ICON = { autorise: "{{check_circle}}", non_autorise: "{{alert}}", bloque: "{{ban}}", enregistre_temporairement: "{{hourglass}}", a_verifier: "{{search}}", erreur: "{{alert_circle}}" }, CAT = { tunisien: "Tunisien", parallele: "Parallèle" };
const COLORS = "Black,White,Silver,Gray,Space Gray,Graphite,Gold,Rose Gold,Champagne,Blue,Navy Blue,Sky Blue,Ice Blue,Midnight,Starlight,Green,Mint,Olive,Forest Green,Red,Crimson,Burgundy,Pink,Purple,Deep Purple,Lavender,Violet,Yellow,Orange,Coral,Bronze,Copper,Brown,Beige,Cream,Titanium,Natural Titanium,Desert Titanium,Blue Titanium,Teal,Turquoise,Cyan,Magenta,Lime,Aurora,Cosmic Orange,Phantom Black,Iceberg Blue".split(",");
const badge = s => s ? `<span class="b b-${s}">${ICON[s]} ${RES[s]}</span>` : "<small>—</small>";
const specs = x => [x.ram && x.ram + " GB RAM", x.rom && x.rom + " GB"].filter(Boolean).join(" · ") || "—";
// the phone colour is shown as a round swatch (hex code or colour name), never as text
const CN = { black: "#0A0A0C", white: "#F7F7F5", silver: "#C7CBD1", gray: "#8A8F98", grey: "#8A8F98", "space gray": "#4A4A4F", graphite: "#3A3A3C", gold: "#D6B25E", "rose gold": "#E8B7A6", champagne: "#F0E2C4", blue: "#2F6FED", "navy blue": "#1F3A5F", "sky blue": "#8FD0F0", "ice blue": "#CFE8F3", midnight: "#1B2735", starlight: "#F5F1E8", green: "#2ECC71", mint: "#98E8C1", olive: "#808000", "forest green": "#228B22", red: "#E03A3A", crimson: "#DC143C", burgundy: "#800020", pink: "#FF6F91", purple: "#800080", "deep purple": "#3F1D63", lavender: "#E6E6FA", violet: "#8F00FF", yellow: "#F5D33B", orange: "#FF8C1A", coral: "#FF7F50", bronze: "#CD7F32", copper: "#B87333", brown: "#8B4513", beige: "#F5F5DC", cream: "#FFFDD0", titanium: "#8E8E93", "natural titanium": "#C3C7CB", "desert titanium": "#A78B6D", "blue titanium": "#3B4A63", teal: "#008080", turquoise: "#40E0D0", cyan: "#00FFFF", magenta: "#FF00FF", lime: "#A6D609", aurora: "#7FD8C4", "cosmic orange": "#FF6B35", "phantom black": "#101014", "iceberg blue": "#A9C8DE" };
const cval = c => { const s = String(c).trim();
  if (/^#([0-9a-f]{3,8})$/i.test(s) || /^(rgb|hsl)a?\(/i.test(s)) return s.replace(/[;:{}]/g, "");   // hex / rgb() / hsl()
  const k = CN[s.toLowerCase()]; if (k) return k;
  if (/^[a-z ]+$/i.test(s) && typeof CSS !== "undefined" && CSS.supports("color", s)) return s;       // browser-known colour name
  return ""; };
const swatch = c => { if (!c) return ""; const v = cval(c);
  return `<i class="cdot${v ? "" : " unk"}" style="${v ? "background:" + v : ""}" title="${esc(c)}" aria-label="${esc(c)}"></i>`; };
const copy = (t, b) => { try { navigator.clipboard.writeText(t); } catch {}
  if (b && b.nodeType === 1) { const h = b.innerHTML; b.innerHTML = "{{check}}"; b.style.color = "var(--ok)"; setTimeout(() => { b.innerHTML = h; b.style.color = ""; }, 1300); toast("Copied " + t, true); } };
function toast(m, ok) { let w = $("toasts"); if (!w) { w = document.createElement("div"); w.id = "toasts"; w.className = "toasts"; document.body.appendChild(w); }
  const e = document.createElement("div"), t = document.createElement("span"); e.className = "toast" + (ok ? " ok" : ""); e.setAttribute("role", ok ? "status" : "alert");
  e.innerHTML = `<span class="t-ic">${ic(ok ? "check" : "alert_circle")}</span>`; t.textContent = m; e.appendChild(t); w.appendChild(e); while (w.children.length > 4) w.firstChild.remove();
  setTimeout(() => { e.classList.add("out"); setTimeout(() => e.remove(), 260); }, 3200); }
// NOTE: the overlay click handler must NOT return a value: returning false cancels clicks inside the pop-up (Save buttons, checkboxes)
let lastFocus = null;
const modal = h => { if (!$("modal")) lastFocus = document.activeElement; closeModal(true); const m = document.createElement("div"); m.id = "modal"; m.className = "ov"; m.onclick = e => { if (e.target === m) closeModal(); };
  m.innerHTML = `<div class="box" role="dialog" aria-modal="true"><button type="button" class="ico x" aria-label="Close" title="Close" onclick="closeModal()">{{x}}</button>${h}</div>`; document.body.appendChild(m);
  const f = m.querySelector(".box input:not([type=checkbox]):not([type=color]), .box select, .box textarea"); if (f && matchMedia("(pointer:fine)").matches) setTimeout(() => f.focus(), 40); };
const closeModal = instant => { const m = $("modal"); if (!m) return; m.removeAttribute("id"); if (instant === true) return m.remove(); m.classList.add("out"); setTimeout(() => m.remove(), 200);
  if (lastFocus && lastFocus.focus && document.contains(lastFocus)) lastFocus.focus(); };
// confirmation dialog (replaces the browser confirm box): resolves true / false
const ask = (msg, o = {}) => new Promise(res => { const m = document.createElement("div"); m.className = "ov"; m.style.zIndex = 80;
  const k = e => { if (e.key === "Escape") { e.stopPropagation(); done(false); } }, done = v => { document.removeEventListener("keydown", k, true); m.classList.add("out"); setTimeout(() => m.remove(), 200); res(v); };
  m.innerHTML = `<div class="box sm" role="alertdialog" aria-modal="true"><div class="q-ic ${o.danger ? "danger" : ""}">${ic(o.danger ? "trash" : "alert")}</div><h3 style="justify-content:center;margin:0 0 8px"></h3><p></p><div class="q-acts"><button type="button" class="pill g">Cancel</button><button type="button" class="pill ${o.danger ? "r" : ""}"></button></div></div>`;
  m.querySelector("h3").textContent = o.title || "Are you sure?"; m.querySelector("p").textContent = msg; const [c, y] = m.querySelectorAll("button"); y.textContent = o.ok || "Confirm";
  c.onclick = () => done(false); y.onclick = () => done(true); m.onclick = e => { if (e.target === m) done(false); }; document.addEventListener("keydown", k, true); document.body.appendChild(m); setTimeout(() => y.focus(), 40); });
// session is refreshed automatically: no forced logout, several devices at once
async function apiRaw(path, opts = {}) {
  const call = async () => { const { data } = await sb.auth.getSession(); if (!data.session) throw new Error("Session ended");
    return fetch(API + path, { ...opts, headers: { "Content-Type": "application/json", Authorization: "Bearer " + data.session.access_token } }); };
  let r = await call();
  if (r.status === 401) { await sb.auth.refreshSession(); r = await call(); if (r.status === 401) { await sb.auth.signOut(); throw new Error("Session expired"); } }
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(typeof j.detail === "string" ? j.detail : Array.isArray(j.detail) ? j.detail.map(x => x.msg.replace("Value error, ", "")).join("; ") : "Request failed");
  return j;
}
function toggleTheme() { const t = document.documentElement.dataset.theme === "light" ? "dark" : "light"; document.documentElement.dataset.theme = t; try { localStorage.setItem("theme", t); } catch {} syncThemeColor(); }
function syncThemeColor() { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = document.documentElement.dataset.theme === "light" ? "#E6E9F4" : "#06070C"; }
document.documentElement.dataset.theme = localStorage.getItem("theme") || "dark"; syncThemeColor();

// ---------- camera barcode scan (BarcodeDetector, ZXing fallback) + USB scanner support ----------
let stream, scanning = false, zx = null;
function stopScan() { scanning = false; if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; if (zx) { try { zx.reset(); } catch {} zx = null; } const o = $("scan"); if (o) o.remove(); }
const cleanScan = (id, v) => { v = String(v).trim(); if (/imei/.test(id)) { const d = v.replace(/\D/g, ""), m = d.match(/\d{15}/); return m ? m[0] : d; } return v.replace(/\s+/g, ""); };
async function scan(id, then) { stopScan(); const o = document.createElement("div"); o.id = "scan"; o.className = "ov";
  o.innerHTML = `<video id="vid" playsinline muted autoplay></video><small>Point the camera at the barcode</small><button class="pill w" onclick="stopScan()">{{x}} Cancel</button>`; document.body.appendChild(o);
  const done = raw => { const v = cleanScan(id, raw); if (!v) return; if (navigator.vibrate) navigator.vibrate(80); stopScan(); $(id).value = v; if (then) then(); };
  try {
    if (!(navigator.mediaDevices && navigator.mediaDevices.getUserMedia)) throw new Error("camera needs HTTPS");
    if ("BarcodeDetector" in window) { const det = new BarcodeDetector();
      stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } } });
      const v = $("vid"); v.srcObject = stream; await v.play(); scanning = true;
      while (scanning) { const r = await det.detect(v).catch(() => []); if (r.length) return done(r[0].rawValue); await new Promise(r => setTimeout(r, 150)); }
    } else { await lib("scanner library", ZX_URL, () => window.ZXing); zx = new ZXing.BrowserMultiFormatReader(); await zx.decodeFromVideoDevice(undefined, "vid", r => { if (r) done(r.getText()); }); }
  } catch (e) { stopScan(); toast("Camera scan failed: " + (e.message || "allow camera access") + ". Type the code or use a USB scanner."); } }
// a USB/Bluetooth scanner types the code then presses Enter: go to the next field instead of submitting the form
function scanEnter(e) { if (e.key !== "Enter") return; e.preventDefault(); const f = e.target.closest("form"), els = [...f.querySelectorAll("input:not([type=checkbox]):not([type=color]):not(:disabled),select:not(:disabled),textarea")], i = els.indexOf(e.target); if (els[i + 1]) els[i + 1].focus(); }

// ---------- auth ----------
let authed = null, session = null, page = "dash", arg = null;
async function boot(s) {
  try { if (s === undefined) { const { data } = await sb.auth.getSession(); s = data.session; }
    session = s; if (!!s === authed) return; authed = !!s; s ? shell() : login();
  } catch (e) { $("app").innerHTML = `<div class="boot">Could not start: ${esc(e.message)} <a href="">Reload</a></div>`; }
}
// calling Supabase methods inside this callback can deadlock (blank page): defer and use the session it gives us
sb.auth.onAuthStateChange((ev, s) => setTimeout(() => boot(s), 0));
function login() {
  $("app").innerHTML = `<div class="login"><div class="l-left"><div class="l-brand"><span class="mk">{{logo}}</span><b>SmartStock <span>TN</span></b></div>
  <h1>Your shop,<br><span>crystal clear.</span></h1><p>Stock, sales, repairs and Sajalni checks in one place.</p>
  <form class="glass lcard" onsubmit="doLogin(event)" novalidate><label class="fld"><span>Email</span>{{mail}}<input id="em" type="email" placeholder="you@shop.tn" autocomplete="username" required></label>
  <label class="fld"><span>Password</span>{{lock}}<input id="pw" type="password" placeholder="••••••••" autocomplete="current-password" required><button type="button" class="ico eye" aria-label="Show password" onclick="togglePw(this)">{{eye}}</button></label>
  <button class="pill lg" id="lb"><span>Sign in</span>{{arrow_right}}</button><div id="lm" aria-live="polite"></div></form>
  <div class="l-foot"><span>{{shield}} Sajalni checks</span><span>{{box}} Live stock</span><span>{{award}} Warranty</span></div></div>
  <div class="stage glass" aria-hidden="true"><div class="chip glass c1"><span class="k-ic ok">{{shield}}</span><div><b>Sajalni checks</b><small>Know before you sell</small></div></div>
  <div class="chip glass c2"><span class="k-ic">{{banknote}}</span><div><b>Fast checkout</b><small>Scan IMEI, sell, print</small></div></div>
  <div class="chip glass c3"><span class="k-ic info">{{award}}</span><div><b>Warranty</b><small>Phone 1 year · battery 3 months</small></div></div>
  <div class="float"><div class="phone"><div class="f fr"><div class="scr"><div><b>NSI</b><br><small>SmartStock</small></div></div></div><div class="f bk"><i></i></div><div class="f sd sl"></div><div class="f sd sr"></div></div></div></div></div>`;
}
function togglePw(b) { const p = $("pw"); p.type = p.type === "password" ? "text" : "password"; b.innerHTML = p.type === "password" ? "{{eye}}" : "{{eye_off}}"; b.setAttribute("aria-label", p.type === "password" ? "Show password" : "Hide password"); }
async function doLogin(e) { e.preventDefault(); const b = $("lb"), em = $("em").value.trim(), pw = $("pw").value, err = t => { b.classList.remove("is-loading"); $("lm").innerHTML = `<div class="msg">{{alert_circle}}<span>${t}</span></div>`; };
  if (!em || !pw) return err("Enter your email and password"); b.classList.add("is-loading"); $("lm").innerHTML = "";
  try { const { error } = await sb.auth.signInWithPassword({ email: em, password: pw });
    if (error) err(/fetch|network/i.test(error.message) ? "Cannot reach the server. Check config.js" : "Wrong email or password"); } catch (x) { err("Cannot reach the server. Check config.js"); } }

// ---------- shell ----------
const NAV = [["dash", "{{dash}}", "Dashboard", "Overview"], ["stock", "{{box}}", "Stock", "Inventory"], ["add", "{{plus}}", "Add phone", "Inventory"], ["sell", "{{banknote}}", "Sell", "Sales"], ["sold", "{{receipt}}", "Sold phones", "Sales"], ["warranty", "{{award}}", "Warranty", "Sales"], ["tasjil", "{{shield}}", "Tasjil Sajalni", "Verification"], ["repairs", "{{wrench}}", "Repairs", "Workshop"], ["tools", "{{toolbox}}", "Tools", "Workshop"]];
const crumb = n => `SmartStock {{chev_right}} <span>${n[3]}</span>`;
const go = (p, a = null) => { page = p; arg = a; if (!document.querySelector(".side") || !$("v")) return shell(); const n = NAV.find(n => n[0] === p);
  document.querySelectorAll(".nav button").forEach(b => { const on = b.dataset.k === p; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  $("ttl").textContent = tx(n[2]); $("crumb").innerHTML = crumb(n); moveInd(); closeSide(); renderPage(); window.scrollTo(0, 0); };
let MINI = localStorage.getItem("side_mini") === "1";
const meName = () => { const em = (session && session.user && session.user.email) || ""; return { em, nm: em.split("@")[0] || "User" }; };
function shell() { const { em, nm } = meName(), n = NAV.find(n => n[0] === page); let sec = "";
  const nav = NAV.map(([k, e, l, s]) => (s !== sec ? (sec = s, `<p class="nav-sec">${s}</p>`) : "") + `<button class="${k === page ? "on" : ""}" ${k === page ? 'aria-current="page"' : ""} data-k="${k}" title="${l}" onclick="go('${k}')">${e}<em>${l}</em></button>`).join("");
  $("app").innerHTML = `<div class="app ${MINI ? "mini" : ""}" id="shell"><aside class="side glass" aria-label="Main navigation"><div class="brand"><span class="mk">{{logo}}</span><div class="brand-t"><b>SmartStock</b><small>NSI · Tunis</small></div><button class="ico collapse" aria-label="Collapse sidebar" title="Collapse sidebar" onclick="toggleSide()">{{chev_left}}</button></div>
  <nav class="nav"><span class="nav-ind" id="navInd"></span>${nav}</nav>
  <div class="side-foot"><button class="me" onclick="profileMenu(this)" aria-label="Account menu" aria-haspopup="menu"><span class="av">${esc(nm.slice(0, 2))}</span><span class="me-t"><b>${esc(nm)}</b><small>${esc(em)}</small></span>{{chev_ud}}</button></div></aside>
  <div class="scrim" onclick="closeSide()"></div>
  <main><header class="top"><button class="ico mob" aria-label="Open menu" onclick="openSide()">{{menu}}</button><div class="ttl"><small class="crumb" id="crumb">${crumb(n)}</small><h1 id="ttl">${n[2]}</h1></div>
  <button class="search" onclick="quick()" aria-label="Search">{{search}}<span>Search phones, IMEI, owners…</span><kbd>Ctrl K</kbd></button>
  <button class="ico bell" title="Notifications" aria-label="Notifications" onclick="bellOpen()">{{bell}}<i id="bellN" class="dotn"></i></button>
  <button class="me" onclick="profileMenu(this)" aria-label="Account menu" aria-haspopup="menu" title="${esc(em)}"><span class="av">${esc(nm.slice(0, 2))}</span></button></header>
  <div id="sysbar"></div><div id="v" class="view"></div></main>
  <nav class="tabbar glass" aria-label="Quick navigation"><span class="tab-ind" id="tabInd"></span>${[["dash", "{{dash}}", "Home"], ["stock", "{{box}}", "Stock"], ["sell", "{{banknote}}", "Sell"], ["tasjil", "{{shield}}", "Sajalni"]].map(([k, i, l]) => `<button data-k="${k}" onclick="go('${k}')">${i}<span>${l}</span></button>`).join("")}<button data-k="more" onclick="openSide()">{{menu}}<span>More</span></button></nav></div>`;
  const ind = $("navInd"); ind.style.transition = "none"; moveInd(); requestAnimationFrame(() => { ind.style.transition = ""; });
  updateBell(); if (!window.BELL || Date.now() - window.bellAt > 300000) setTimeout(loadBell, 3000);
  if ($("sysbar")) $("sysbar").innerHTML = window.SYS || ""; if (window.SYS === undefined) { window.SYS = ""; setTimeout(checkSystem, 1500); }
  renderPage();
}
const jelly = el => { el.classList.remove("jelly"); void el.offsetWidth; el.classList.add("jelly"); };
function moveInd() { const b = document.querySelector(".nav button.on"), i = $("navInd"); if (b && i) { const y = b.offsetTop; if (i.dataset.y && +i.dataset.y !== y) jelly(i); i.dataset.y = y; i.style.transform = `translateY(${y}px)`; i.style.height = b.offsetHeight + "px"; } moveTab(); }
function moveTab() { const t = document.querySelector(".tabbar"), i = $("tabInd"); if (!t || !i) return; const b = t.querySelector(`button[data-k="${page}"]`) || t.querySelector('button[data-k="more"]');
  t.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); if (!b.offsetWidth) return; const x = b.offsetLeft; if (i.dataset.x && +i.dataset.x !== x) jelly(i); i.dataset.x = x; i.style.transform = `translateX(${x}px)`; i.style.width = b.offsetWidth + "px"; }
function toggleSide() { MINI = !MINI; try { localStorage.setItem("side_mini", MINI ? "1" : "0"); } catch {} const a = $("shell"); if (a) a.classList.toggle("mini", MINI); moveInd(); }
const openSide = () => { const a = $("shell"); if (a) { a.classList.add("open"); setTimeout(moveInd, 50); } }, closeSide = () => { const a = $("shell"); if (a) a.classList.remove("open"); };
addEventListener("resize", () => moveInd());
// account dropdown: language, theme, lite mode, accent colour, sign out
let MB = null;
function menuHtml() { const { em, nm } = meName(), dark = document.documentElement.dataset.theme !== "light";
  return `<div class="mh"><span class="av">${esc(nm.slice(0, 2))}</span><div><b>${esc(nm)}</b><small>${esc(em)}</small></div></div>
  <button class="mi" role="menuitem" onclick="closeMenu(true);toggleLang()">{{globe}}<span>Language</span><small>${LANG === "fr" ? "Français" : "English"}</small></button>
  <button class="mi" role="menuitem" onclick="toggleTheme();menuRefresh()">{{${dark ? "moon" : "sun"}}}<span>Theme</span><small>${dark ? "Dark" : "Light"}</small></button>
  <button class="mi" role="menuitemcheckbox" aria-checked="${LITE}" onclick="toggleLite();menuRefresh()">{{zap}}<span>Lite mode (faster)</span><i class="sw ${LITE ? "on" : ""}"></i></button>
  <label class="mi">{{palette}}<span>Accent colour</span><input type="color" id="acc" value="${ACC}" oninput="setAccent(this.value)" aria-label="Accent colour"></label>
  <hr><button class="mi danger" role="menuitem" onclick="closeMenu(true);sb.auth.signOut()">{{logout}}<span>Sign out</span></button>`; }
function profileMenu(b) { if (closeMenu()) return; MB = b; const r = b.getBoundingClientRect(), m = document.createElement("div"), mw = 280; m.className = "menu"; m.id = "menu"; m.setAttribute("role", "menu"); m.innerHTML = menuHtml();
  let left = r.left + mw > innerWidth - 12 ? r.right - mw : r.left; m.style.left = Math.max(12, left) + "px";
  if (r.top > innerHeight / 2) { m.style.bottom = (innerHeight - r.top + 8) + "px"; m.style.transformOrigin = "bottom left"; } else m.style.top = (r.bottom + 8) + "px";
  document.body.appendChild(m); const f = m.querySelector(".mi"); if (f) f.focus({ preventScroll: true }); }
function closeMenu(instant) { const m = $("menu"); if (!m) return false; m.removeAttribute("id"); if (instant === true) m.remove(); else { m.classList.add("out"); setTimeout(() => m.remove(), 150); } return true; }
function menuRefresh() { const m = $("menu"); if (m) m.innerHTML = menuHtml(); }
document.addEventListener("click", e => { if ($("menu") && !e.target.closest(".menu") && !e.target.closest(".me")) closeMenu(); });
function countUp() { document.querySelectorAll("[data-n]").forEach(el => { const n = +el.dataset.n, t0 = performance.now(), f = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - (1 - p) ** 3)).toLocaleString("fr-FR"); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }

// ---------- dashboard ----------
// smooth line through points (Catmull-Rom -> Bezier), used by the charts
const smooth = P => P.map((p, i) => { if (!i) return `M${p[0]},${p[1]}`; const p0 = P[i - 2] || P[i - 1], p1 = P[i - 1], p3 = P[i + 1] || p, f = v => v.toFixed(2);
  return `C${f(p1[0] + (p[0] - p0[0]) / 6)},${f(p1[1] + (p[1] - p0[1]) / 6)} ${f(p[0] - (p3[0] - p1[0]) / 6)},${f(p[1] - (p3[1] - p1[1]) / 6)} ${f(p[0])},${f(p[1])}`; }).join(" ");
const money = n => Number(n || 0).toLocaleString("fr-FR", { maximumFractionDigits: 0 });
async function dash() { $("v").innerHTML = `<div class="kpis">${'<div class="card sk h1"></div>'.repeat(5)}</div><div class="grid"><div class="card sk h2 s8"></div><div class="card sk h2 s4"></div></div>`;
  try { const [s, sl] = await Promise.all([api("/dashboard/summary"), api("/sales?page_size=50")]), name = (session.user.email || "").split("@")[0], h = new Date().getHours(), hi = h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening";
    const tot = (s.tunisien + s.parallele) || 1, C = 2 * Math.PI * 54, a = C * s.tunisien / tot, b = C * s.parallele / tot, key = d => new Date(d).toLocaleDateString("fr-FR", { timeZone: "Africa/Tunis" });
    const days = [...Array(7)].map((_, i) => { const d = new Date(); d.setDate(d.getDate() - (6 - i)); return { k: key(d), l: d.toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { weekday: "short" }), v: 0 }; });
    sl.items.forEach(x => { const z = x.sale || {}, d = days.find(q => q.k === key(z.sale_date)); if (d) d.v += +z.sale_price || 0; });
    const mx = Math.max(1, ...days.map(d => d.v)), wk = days.reduce((t, d) => t + d.v, 0), P = days.map((d, i) => [i * 100 / 6, 88 - d.v / mx * 74]), line = smooth(P), sline = smooth(days.map((d, i) => [i * 100 / 6, 27 - d.v / mx * 22]));
    const rate = s.revenue_tnd ? Math.round(s.gross_margin_tnd / s.revenue_tnd * 100) : null, grad = id => `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ac);stop-opacity:.34"/><stop offset="1" style="stop-color:var(--ac);stop-opacity:0"/></linearGradient></defs>`;
    const kpi = (n_, tone, l, n, u, sub, extra = "") => `<div class="card kpi lift"><div class="k-h"><span>${l}</span><span class="k-ic ${tone}">{{${n_}}}</span></div><div class="k-v"><span data-n="${n}">0</span>${u ? `<em>${u}</em>` : ""}</div><div class="k-s">${sub}</div>${extra}</div>`;
    $("v").innerHTML = `<div class="hello"><div><h2>${hi}, ${esc(name)}</h2><small>Here is what is happening in your shop</small></div><div class="acts"><button class="pill g" onclick="go('sell')">{{banknote}} Sell</button><button class="pill" onclick="go('add')">{{plus}} Add phone</button></div></div>
    <div class="kpis">${kpi("box", "", "In stock", s.in_stock, "", `<b>Tunisien</b> ${s.tunisien} · <b>Parallèle</b> ${s.parallele}`, `<div class="split"><i style="width:${s.tunisien / tot * 100}%;background:var(--info)"></i><i style="width:${s.parallele / tot * 100}%;background:var(--warn)"></i></div>`)}
    ${kpi("wallet", "info", "Stock value", s.stock_value_tnd, "TND", "At purchase price")}
    ${kpi("trend", "ok", "Revenue", s.revenue_tnd, "TND", `Last 7 days <b>${money(wk)} TND</b>`, `<svg class="spark" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">${grad("sg")}<path class="a" d="${sline} L100,30 L0,30 Z"/><path class="l" d="${sline}" vector-effect="non-scaling-stroke"/></svg>`)}
    ${kpi("stack", "", "Margin", s.gross_margin_tnd, "TND", rate == null ? "—" : `<b>${rate}%</b> of revenue`)}
    ${kpi("receipt", "warn", "Phones sold", s.sold, "", "Recorded sales")}</div>
    <div class="grid"><div class="card s8"><div class="chart-h"><div><h3>Sales, last 7 days</h3><div class="big">${money(wk)} <em>TND</em></div></div><button class="lnk" onclick="go('sold')">Sold phones {{arrow_right}}</button></div>
      <div class="chart"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">${grad("cg")}${[14, 51, 88].map(y => `<line class="gl" x1="0" x2="100" y1="${y}" y2="${y}" vector-effect="non-scaling-stroke"/>`).join("")}<path class="ar" d="${line} L100,100 L0,100 Z"/><path class="ln" d="${line}" vector-effect="non-scaling-stroke"/></svg>
      ${days.map((d, i) => `<button class="dot ${i === 0 ? "l" : i === 6 ? "r" : ""}" style="left:${P[i][0]}%;top:${P[i][1]}%;--i:${i}" data-t="${esc(d.l)}&#10;${fmt(d.v)}" aria-label="${esc(d.l)}: ${fmt(d.v)}"></button>`).join("")}</div>
      <div class="chart-x">${days.map(d => `<span>${esc(d.l)}</span>`).join("")}</div></div>
    <div class="card s4"><div class="card-h"><h3>Stock</h3><button class="lnk" onclick="go('stock')">View all {{arrow_right}}</button></div><div class="dn"><svg viewBox="0 0 140 140"><circle class="trk" cx="70" cy="70" r="54"/><circle class="arc" cx="70" cy="70" r="54" stroke-dasharray="${a} ${C - a}" style="stroke:var(--info)"/><circle class="arc" cx="70" cy="70" r="54" stroke-dasharray="${b} ${C - b}" stroke-dashoffset="${-a}" style="stroke:var(--warn)"/></svg><div class="dc"><b data-n="${s.in_stock}">0</b><small>in stock</small></div></div>
      <div class="leg"><span><i style="background:var(--info)"></i>Tunisien<b>${s.tunisien}</b></span><span><i style="background:var(--warn)"></i>Parallèle<b>${s.parallele}</b></span></div></div>
    <div class="card s8"><div class="card-h"><h3>Latest sales</h3><button class="lnk" onclick="go('sold')">View all {{arrow_right}}</button></div><div class="scroll"><table class="tbl flat"><tbody>${sl.items.slice(0, 5).map(d => { const z = d.sale || {}; return `<tr><td><div class="dev"><span class="d-ic">{{phone}}</span><div><b>${esc(d.model || "—")}</b><small>${esc(d.imei1 || d.serial_number || "")}${swatch(d.color)}</small></div></div></td><td class="hide-sm">${esc(z.client_name || "—")}<br><small>${fdate(z.sale_date)}</small></td><td style="text-align:right"><b class="pr">${fmt(z.sale_price)}</b></td></tr>`; }).join("") || `<tr><td><div class="empty">{{receipt}}<b>No sales yet</b><small>Sales you record will show here.</small></div></td></tr>`}</tbody></table></div></div>
    <div class="card s4 saj"><div><div class="card-h"><h3>Sajalni</h3><span class="k-ic ${s.blocked_in_stock ? "bad" : "ok"}">{{${s.blocked_in_stock ? "ban" : "shield"}}}</span></div><div class="big" style="color:var(--${s.blocked_in_stock ? "bad" : "ok"})">${s.blocked_in_stock}</div><small>phones blocked in stock</small></div><button class="pill g" style="margin-top:18px" onclick="go('tasjil')">Review {{arrow_right}}</button></div></div>`;
    countUp(); } catch (e) { toast(e.message); } }

// ---------- lists (stock + sold) ----------
const L = { stock: { page: 1, q: "", cat: "", from: "", to: "" }, sold: { page: 1, q: "", from: "", to: "" } }, ROWS = {};
for (const k of ["stock", "sold"]) { try { Object.assign(L[k], JSON.parse(localStorage.getItem("L_" + k) || "{}")); } catch {} }  // saved filters
function list(kind) { const st = L[kind], sold = kind === "sold";
  $("v").innerHTML = `<div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search IMEI, S/N, model…" value="${esc(st.q)}" oninput="clearTimeout(window.tq);window.tq=setTimeout(()=>{L.${kind}.q=this.value;L.${kind}.page=1;load('${kind}')},250)"></div>
  ${sold ? "" : '<div class="seg">' + [["", "All types"], ["tunisien", "Tunisien"], ["parallele", "Parallèle"], ["repaired", "{{wrench}} Repaired"]].map(([c, l]) => `<button class="pill ${st.cat === c ? "on" : "g"}" onclick="L.stock.cat='${c}';L.stock.page=1;list('stock')">${l}</button>`).join("") + '</div>'}
  <input type="date" aria-label="From date" title="From" value="${st.from}" onchange="L.${kind}.from=this.value;L.${kind}.page=1;load('${kind}')"><input type="date" aria-label="To date" title="To" value="${st.to}" onchange="L.${kind}.to=this.value;L.${kind}.page=1;load('${kind}')">
  ${sold ? "" : `<button class="pill" onclick="go('add')">{{plus}} Add phone</button>`}</div>
  <div class="scroll"><table class="tbl"><thead><tr><th>Phone</th><th>IMEI / S/N</th><th>Type &amp; supplier</th><th>Sajalni</th><th>${sold ? "Sale" : "Price"}</th><th></th></tr></thead><tbody id="tb"><tr><td colspan="6">…</td></tr></tbody></table></div><div class="pager" id="pg"></div></div>`; load(kind); }
async function load(kind) { const st = L[kind], sold = kind === "sold", p = new URLSearchParams({ page: st.page, page_size: 10 }); try { localStorage.setItem("L_" + kind, JSON.stringify(st)); } catch {}
  if (!sold) { p.set("status", "in_stock"); if (st.cat === "repaired") p.set("is_repair", "true"); else if (st.cat) p.set("category", st.cat); }
  if (st.q) p.set("q", st.q); if (st.from) p.set("date_from", st.from); if (st.to) p.set("date_to", st.to);
  try { const r = await api((sold ? "/sales?" : "/devices?") + p), pages = Math.max(1, Math.ceil(r.total / 10)); if (st.page > pages) { st.page = pages; return load(kind); }
    ROWS[kind] = r.items; $("tb").innerHTML = r.items.map((x, i) => row(x, i, kind)).join("") || '<tr><td colspan="6"><div class="empty">{{box}}<b>Nothing here yet</b><small>Add a phone or change the filters.</small></div></td></tr>';
    $("pg").innerHTML = `<button class="pill g" ${st.page <= 1 ? "disabled" : ""} onclick="L.${kind}.page--;load('${kind}')">{{arrow_left}}</button><span>Page ${st.page} / ${pages} · ${r.total}</span><button class="pill g" ${st.page >= pages ? "disabled" : ""} onclick="L.${kind}.page++;load('${kind}')">{{arrow_right}}</button>`;
  } catch (e) { toast(e.message); } }
function row(x, i, kind) { const s = x.sale || {}, rep = !!x.is_repair, sold = kind === "sold";
  const c1 = sold ? `<b>${esc(x.model || "—")}</b><br><small>${fdate(s.sale_date)}${s.client_name ? " · {{user}} " + esc(s.client_name) : ""}${swatch(x.color)}</small>` : `<b>${esc(x.model || "—")}</b><br><small>${rep && x.owner_name ? "{{user}} " + esc(x.owner_name) + " · " : ""}${esc(specs(x))}${swatch(x.color)}</small>`;
  const c5 = sold ? `<b class="pr">${fmt(s.sale_price)}</b><br><small>Margin: ${s.sale_price != null && x.purchase_price != null ? fmt(s.sale_price - x.purchase_price) : "—"}</small>` : `<b class="pr">${fmt(x.expected_sale_price)}</b><br><small>Buy: ${fmt(x.purchase_price)}</small>`;
  const acts = sold ? `<button class="pill w" title="Receipt" onclick="receipt(${i})">{{receipt}}</button><button class="ico" title="Edit Sajalni status" onclick="editSaj(${i})">{{shield}}</button><button class="ico" title="History" onclick="hist('${x.id}')">{{clock}}</button><button class="ico" title="Return / defective" onclick="statusForm('${x.id}')">{{undo}}</button>`
    : `${`<button class="pill w" title="Sell" onclick="go('sell','${esc(x.imei1 || x.serial_number || "")}')">{{banknote}}</button>`}<button class="ico" title="View" onclick="readDev(${i})">{{eye}}</button><button class="ico" title="Edit" onclick="editDev(${i})">{{pencil}}</button><button class="ico" title="History" onclick="hist('${x.id}')">{{clock}}</button><button class="ico" title="Status" onclick="statusForm('${x.id}')">{{sliders}}</button><button class="ico danger" title="Delete" onclick="delDev(${i})">{{trash}}</button>`;
  return `<tr><td>${c1}</td><td><code>${esc(x.imei1 || "—")}</code><br><small>S/N ${esc(x.serial_number || "—")}</small></td><td><b class="t-${x.category}">${CAT[x.category]}</b><br><small>${rep ? "{{wrench}} Repaired" : esc(x.supplier_name || "—")}</small></td><td>${rep ? "<small>—</small>" : badge(x.sajalni_status)}</td><td>${c5}</td><td><div class="acts">${acts}</div></td></tr>`; }
const readDev = i => { const x = ROWS.stock[i]; modal(`<h3>${esc(x.model || "—")}</h3><dl>${[["Owner", x.owner_name], ["Color", x.color], ["RAM / ROM", (x.ram || "—") + " / " + (x.rom || "—") + " GB"], ["IMEI 2", x.imei2], ["S/N", x.serial_number], ["Supplier", x.supplier_name], ["Purchase", fmt(x.purchase_price)], ["Expected", fmt(x.expected_sale_price)], ["Sajalni", SAJ[x.sajalni_status]], ["Notes", x.notes]].filter(([k, v]) => k !== "Owner" || v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v || "—")}</dd>`).join("")}</dl><button class="pill g" onclick="closeModal()">Close</button>`); };
const editDev = i => { modal(`<h3>Edit phone</h3>${formHtml(ROWS.stock[i])}`); toggleRepair(); };
async function delDev(i) { const x = ROWS.stock[i]; if (!await ask(`"${x.model || x.imei1 || "this phone"}" will be removed from your stock.`, { title: "Delete this phone?", ok: "Delete", danger: true })) return; try { await api("/devices/" + x.id, { method: "DELETE" }); load("stock"); } catch (e) { toast(e.message); } }
// edit the Sajalni status of a SOLD phone (only this field)
const editSaj = i => { const x = ROWS.sold[i]; modal(`<h3>{{shield}} ${esc(x.model || "—")}</h3><small>Sajalni status</small><select id="ss"><option value="">Not checked</option>${Object.entries(SAJ).map(([k, v]) => `<option value="${k}" ${x.sajalni_status === k ? "selected" : ""}>${v}</option>`).join("")}</select><button class="pill" onclick="saveSaj('${x.id}')">Save</button>`); };
async function saveSaj(id) { try { await api(`/devices/${id}/sajalni`, { method: "PATCH", body: JSON.stringify({ sajalni_status: $("ss").value || null }) }); closeModal(); toast("Saved", true); load("sold"); } catch (e) { toast(e.message); } }

// ---------- add / edit phone (with "Repaired phone" option) ----------
function formHtml(d = {}) { const rep = !!d.is_repair, v = k => esc(d[k] ?? ""), opt = (a, sel) => a.map(x => `<option value="${x}" ${sel == x ? "selected" : ""}>${x} GB</option>`).join("");
  const fld = (k, ph, sc) => `<div class="row"><input id="${k}" placeholder="${ph}" value="${v(k)}" ${/imei/.test(k) ? 'inputmode="numeric"' : ""}>${sc ? `<button type="button" class="ico" onclick="scan('${k}')">{{camera}}</button>` : ""}</div>`;
  return `<form class="grid2" onsubmit="saveForm(event,'${d.id || ""}')" onkeydown="if(/imei|serial/.test(event.target.id))scanEnter(event)">
  <label class="full chk"><input type="checkbox" id="is_repair" ${rep ? "checked" : ""} onchange="toggleRepair()"> Repaired phone (owner never collected it, it will be sold)</label>
  <div class="full" id="ownw" style="display:${rep ? "block" : "none"}"><input id="owner_name" placeholder="Owner name" value="${v("owner_name")}"></div>
  <small class="full mut" id="rh" style="display:none">IMEI 1, IMEI 2 and Serial Number are optional for repaired phones.</small>
  <select class="full" id="category"><option value="tunisien">Smartphone Tunisien</option><option value="parallele" ${d.category === "parallele" ? "selected" : ""}>Smartphone Parallèle</option></select>
  ${fld("imei1", "IMEI 1 (15 digits)", 1)}${fld("imei2", "IMEI 2 (optional)", 1)}<div class="full">${fld("serial_number", "Serial Number", 1)}</div>${fld("model", "Model")}${fld("supplier_name", "Supplier")}
  <div class="row"><div><input id="color" list="colors" placeholder="Color (pick or type)" value="${v("color")}"><datalist id="colors">${COLORS.map(c => `<option value="${c}">`).join("")}</datalist></div><input type="color" title="Pick any color" onchange="$('color').value=this.value"></div>
  <div class="row eq"><select id="ram"><option value="">RAM</option>${opt([2, 3, 4, 6, 8, 12, 16], d.ram)}</select><select id="rom"><option value="">ROM</option>${opt([32, 64, 128, 256, 512], d.rom)}</select></div>
  <input id="purchase_price" type="number" step="0.001" placeholder="Purchase price TND" value="${v("purchase_price")}"><input id="expected_sale_price" type="number" step="0.001" placeholder="Expected sale TND" value="${v("expected_sale_price")}">
  <select class="full" id="sajalni_status"><option value="">Sajalni status: not checked</option>${Object.entries(SAJ).map(([k, x]) => `<option value="${k}" ${d.sajalni_status === k ? "selected" : ""}>${x}</option>`).join("")}</select>
  <textarea class="full" id="notes" placeholder="Notes">${v("notes")}</textarea><button class="pill full">Save</button><div class="full" id="formerr"></div></form>`; }
function toggleRepair() { const r = $("is_repair").checked; $("ownw").style.display = r ? "block" : "none"; $("rh").style.display = r ? "block" : "none";
  for (const id of ["supplier_name", "sajalni_status"]) { $(id).disabled = r; if (r) $(id).value = ""; } }
function addPage() { $("v").innerHTML = `<div class="narrow-h"><h2>Add a phone</h2><small>Scan the barcode or type the IMEI, then fill in the details.</small></div><div class="card narrow">${formHtml()}</div>`; toggleRepair(); }
async function saveForm(e, id) { e.preventDefault(); const g = k => $(k).value, n = k => g(k) === "" ? null : +g(k), rep = $("is_repair").checked,
  btn = e.target && e.target.querySelector ? e.target.querySelector("button:not([type=button])") : null, err = $("formerr");
  const body = { is_repair: rep, owner_name: rep ? g("owner_name") : "", category: g("category"), imei1: g("imei1"), imei2: g("imei2"), serial_number: g("serial_number"), model: g("model"), color: g("color"),
    ram: n("ram"), rom: n("rom"), purchase_price: n("purchase_price"), expected_sale_price: n("expected_sale_price"), notes: g("notes"), supplier_name: rep ? null : g("supplier_name"), sajalni_status: rep ? null : (g("sajalni_status") || null) };
  if (btn) { btn.disabled = true; btn.textContent = "Saving…"; } if (err) err.innerHTML = "";
  try { const r = await api(id ? "/devices/" + id : "/devices", { method: id ? "PATCH" : "POST", body: JSON.stringify(body) });
    const bad = id && r && r.id ? ["category", "imei1", "imei2", "serial_number", "model", "color", "ram", "rom", "purchase_price", "expected_sale_price", "notes"].concat(rep ? [] : ["supplier_name", "sajalni_status"]).filter(k => !sameVal(body[k], r[k])) : [];
    if (bad.length) throw new Error("The server answered OK but did not store: " + bad.join(", ") + ". Run the database migrations (see the red banner) and reload.");
    toast("Saved", true); closeModal(); if (id) load("stock"); else { L.stock.cat = rep ? "repaired" : ""; go("stock"); } }
  catch (er) { if (btn) { btn.disabled = false; btn.textContent = "Save"; } if (err) err.innerHTML = `<div class="msg">${esc(er.message)}</div>`; toast(er.message); } }  // the reason stays visible inside the form

// ---------- sell + receipt ----------
let cur = null;
function sellPage(pre) { $("v").innerHTML = `<div class="narrow-h"><h2>Sell a phone</h2><small>Scan or type the IMEI or serial number to find it.</small></div><div class="card narrow"><div class="row"><input id="code" placeholder="Scan or type IMEI / Serial Number" onkeydown="if(event.key==='Enter')findDev()"><button class="ico" onclick="scan('code',findDev)">{{camera}}</button></div>
  <button class="pill" style="margin-top:8px" onclick="findDev()">Find phone</button><div id="found"></div></div>`; $("code").focus(); if (pre) { $("code").value = pre; findDev(); } }
async function findDev() { try { cur = await api("/devices/lookup/" + encodeURIComponent($("code").value.trim()));
    if (cur.status === "repair") throw new Error("This phone is in the repair list, not for sale"); if (cur.status !== "in_stock") throw new Error("This phone is already sold");
    $("found").innerHTML = `<div class="found"><b>${esc(cur.model || "—")}</b> ${badge(cur.sajalni_status)}<br><small>${esc(specs(cur))} · IMEI ${esc(cur.imei1 || "—")}</small>
    <input id="price" type="number" step="0.001" placeholder="Sale price TND" value="${cur.expected_sale_price ?? ""}"><input id="client" placeholder="Client name"><button class="pill" onclick="doSell()">Confirm sale</button></div>`;
  } catch (e) { $("found").innerHTML = ""; toast(e.message); } }
async function doSell() { const price = $("price").value;
  if (["non_autorise", "bloque"].includes(cur.sajalni_status) && !await ask(`Sajalni status: ${SAJ[cur.sajalni_status]}.`, { title: "Sell anyway?", ok: "Sell anyway", danger: true })) return; if (!price && !await ask("No sale price was entered.", { title: "Sell anyway?", ok: "Sell anyway" })) return;
  try { await api("/sales", { method: "POST", body: JSON.stringify({ device_id: cur.id, sale_price: price ? +price : null, client_name: $("client").value }) }); toast("Sale recorded", true);
    sellPage(); const c = document.createElement("div"); c.className = "check"; c.innerHTML = "{{check}}"; document.body.appendChild(c); setTimeout(() => c.remove(), 1200); } catch (e) { toast(e.message); } }
const NSI = (sz = 34) => `<div style="text-align:center;margin-bottom:12px"><div style="font:900 ${sz}px Montserrat,Arial;letter-spacing:8px;line-height:1">NSI</div><div style="font:600 12px Montserrat,Arial;letter-spacing:2px;margin-top:6px">NIDHAL SERVICES INFORMATIQUES</div></div>`;
function printDoc(title, body, wait = 700) { const w = window.open("", "_blank"); if (!w) return toast("Allow pop-ups to print");
  w.document.write(`<!doctype html><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;900&display=swap" rel="stylesheet"><style>body{font:14px Gotham,Montserrat,Arial,sans-serif;margin:28px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:8px;text-align:left}th{width:36%}.l{border-bottom:1px solid #000;display:inline-block;width:170px}</style>${body}`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), wait); }
const addM = (d, m) => { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; }, wdate = d => d.toLocaleDateString("fr-FR", { timeZone: "Africa/Tunis" });
const qrImg = t => { if (typeof qrcode === "undefined") return ""; const q = qrcode(0, "M"); q.addData(t); q.make(); return q.createDataURL(4); };
function warranty(s) { const sd = new Date(s.sale_date), end = addM(sd, 12), bat = addM(sd, 3), now = new Date(); return { end, bat, phoneOk: end > now, batOk: bat > now, dPhone: Math.ceil((end - now) / 864e5), dBat: Math.ceil((bat - now) / 864e5) }; }
async function receipt(i) { try { await lib("QR code", QR_URL, () => typeof qrcode !== "undefined"); } catch {} const d = ROWS.sold[i], s = d.sale || {}, w = warranty(s), r = (k, v) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`,
  qr = qrImg(`NSI|IMEI:${d.imei1 || ""}|SN:${d.serial_number || ""}|SOLD:${String(s.sale_date).slice(0, 10)}|PHONE-WARRANTY:${wdate(w.end)}|BATTERY-WARRANTY:${wdate(w.bat)}`);
  printDoc("Receipt", `${NSI()}<h2 style="text-align:center;margin:0 0 4px">Receipt / Warranty</h2><p style="text-align:center">Date: ${fdate(s.sale_date)}</p>
  <table>${r("Client", s.client_name)}${r("Model", d.model)}${r("Color", d.color)}${r("RAM / ROM", (d.ram || "—") + " / " + (d.rom || "—") + " GB")}${r("IMEI 1", d.imei1)}${r("IMEI 2", d.imei2)}${r("Serial Number", d.serial_number)}
  ${r("Phone warranty (1 year)", "until " + wdate(w.end))}${r("Battery warranty (3 months)", "until " + wdate(w.bat))}<tr><th>Price</th><td>&nbsp;</td></tr></table>
  <div style="display:flex;justify-content:space-between;align-items:flex-end;margin-top:36px"><p>Seller signature: <span class="l"></span><br><br>Customer signature: <span class="l"></span></p>${qr ? `<img src="${qr}" width="120" height="120" alt="QR">` : ""}</div>`, 1000); }

// ---------- Tasjil Sajalni ----------
let TJ = { d: [], last: {}, f: "all" };
const stt = x => ((TJ.last[x.id] || {}).result_status || x.sajalni_status) || "a_verifier", grp = s => ["bloque", "non_autorise"].includes(s) ? "bloque" : s === "autorise" ? "autorise" : s === "enregistre_temporairement" ? "temp" : "a_verifier";
const openSajalni = () => window.open("https://sajalni.tn", "_blank", "noopener");
async function tasjilPage() { $("v").innerHTML = '<div class="card sk"></div>'; try { const [r, l] = await Promise.all([api("/devices?status=in_stock&category=parallele&page_size=50"), api("/tasjil/last")]); TJ.d = r.items; TJ.last = l; tjRender(); } catch (e) { toast(e.message); } }
function tjRender() { const c = k => TJ.d.filter(x => grp(stt(x)) === k).length;
  $("v").innerHTML = `<div class="bento" style="margin-bottom:14px">${[["a_verifier", "search", "To check", ""], ["autorise", "check_circle", "Authorised", "ok"], ["temp", "hourglass", "Temporarily registered", "warn"], ["bloque", "ban", "Blocked", "bad"]].map(([k, n, l, t]) => `<div class="card"><small class="mut"><span>${l}</span><span class="k-ic ${t}">{{${n}}}</span></small><div class="big">${c(k)}</div></div>`).join("")}</div>
  <div class="bar"><div class="seg">${[["all", "All"], ["a_verifier", "To check"], ["autorise", "Authorised"], ["bloque", "Blocked"]].map(([k, l]) => `<button class="pill ${TJ.f === k ? "on" : "g"}" onclick="TJ.f='${k}';tjRender()">${l}</button>`).join("")}</div><button class="pill" style="margin-left:auto" onclick="openSajalni()">{{external}} Open sajalni.tn</button></div>
  <div class="tj">${TJ.d.map((x, i) => [x, i]).filter(([x]) => TJ.f === "all" || grp(stt(x)) === TJ.f).map(([x, i]) => `<div class="card"><div class="row"><b>${esc(x.model || "—")}</b>${badge(stt(x))}</div><small>${esc(x.supplier_name || "—")} · ${fmt(x.expected_sale_price)}</small>
  <div class="imei"><code>${esc(x.imei1 || x.serial_number || "—")}</code><button class="ico" title="Copy IMEI" aria-label="Copy IMEI" onclick="copy('${esc(x.imei1 || "")}',this)">{{copy}}</button></div><small>${TJ.last[x.id] ? fdate(TJ.last[x.id].checked_at) : "—"}</small>
  <div class="acts" style="margin-top:10px"><button class="pill" onclick="checkSaj(${i})">{{external}} Check on Sajalni</button></div></div>`).join("")}</div>`; }
function checkSaj(i) { const x = TJ.d[i]; openSajalni(); copy(x.imei1 || x.serial_number || ""); toast("IMEI copied. Paste it on Sajalni, then record the result.", true);
  setTimeout(() => modal(`<h3>${esc(x.model || "—")}</h3><select id="rs">${Object.entries(RES).map(([k, v]) => `<option value="${k}">${v}</option>`).join("")}</select><input id="rsrc" value="Official site (manual)"><input id="rmsg" placeholder="Reference / message (optional)"><button class="pill" onclick="saveCheck('${x.id}')">Record result</button>`), 400); }
async function saveCheck(id) { try { await api(`/devices/${id}/tasjil-checks`, { method: "POST", body: JSON.stringify({ result_status: $("rs").value, source: $("rsrc").value, message: $("rmsg").value }) }); closeModal(); toast("Saved", true); tasjilPage(); } catch (e) { toast(e.message); } }

// ---------- history, status change, tools (alerts, repair list, exports) ----------
const FN = { stock: "stock", sales: "ventes", tasjil: "tasjil" };
const hist = async id => { try { const h = await api(`/devices/${id}/history`); modal(`<h3>{{clock}} History</h3>${h.map(x => `<p class="hist"><small>${fdate(x.at)}</small><br>${esc(x.text)}</p>`).join("") || '<p class="mut">No history yet</p>'}<button class="pill g" onclick="closeModal()">Close</button>`); } catch (e) { toast(e.message); } };
const statusForm = id => modal(`<h3>{{sliders}} Change status</h3><select id="st"><option value="in_stock">Back to stock</option><option value="repair">Repair list</option><option value="defective">Defective</option></select><input id="sr" placeholder="Reason (required)"><button class="pill" onclick="saveStatus('${id}')">Save</button>`);
async function saveStatus(id) { try { await api(`/devices/${id}/status`, { method: "POST", body: JSON.stringify({ status: $("st").value, reason: $("sr").value }) }); closeModal(); toast("Saved", true); shell(); } catch (e) { toast(e.message); } }
async function toolsPage() { $("v").innerHTML = '<div class="card sk"></div>';
  try { const [a, r, d] = await Promise.all([api("/alerts?days=30"), api("/devices?status=repair&page_size=50"), api("/devices?status=defective&page_size=50")]);
    const sec = (t, arr, f) => `<h3 class="sec-h">${t} <span class="cnt">${arr.length}</span></h3><div class="tj">${arr.map(x => `<div class="card tool-card"><b>${esc(x.model || "—")}</b> <small>${CAT[x.category]}</small><br><code>${esc(x.imei1 || x.serial_number || "—")}</code><br><small>${f(x)}</small><div class="acts" style="margin-top:8px"><button class="ico" onclick="hist('${x.id}')">{{clock}}</button><button class="ico" onclick="statusForm('${x.id}')">{{sliders}}</button></div></div>`).join("") || '<small class="mut">Nothing here</small>'}</div>`;
    $("v").innerHTML = sec("{{search}} Parallel phones never checked", a.never, () => "") + sec("{{hourglass}} Old or unclear Sajalni checks", a.old, () => "") + sec("{{clock}} Slow movers (30+ days in stock)", a.slow, x => x.days + " days in stock")
      + sec("{{wrench}} Repair list", r.items, x => esc(x.owner_name || x.status_reason || "")) + sec("{{x_circle}} Defective", d.items, x => esc(x.status_reason || ""))
      + `<h3 class="sec-h">{{download}} Exports</h3><div class="exports">${["stock", "sales", "tasjil"].map(k => `<div class="card lift"><div class="dev"><span class="d-ic">{{download}}</span><div><b>${FN[k]}</b><small>${FN[k]}.csv · PDF</small></div></div><div class="acts"><button class="pill g" onclick="exportCsv('${k}')">{{download}} CSV</button><button class="pill g" onclick="exportPrint('${k}')">{{printer}} PDF</button></div></div>`).join("")}</div>`;
  } catch (e) { toast(e.message); } }
async function exportRows(k) { const r = await api("/export/" + k); if (!r.length) throw new Error("Nothing to export"); return r; }
async function exportCsv(k) { try { const r = await exportRows(k), h = Object.keys(r[0]), q = (v, c) => /imei|serial/.test(c) && v ? `="${v}"` : `"${String(v ?? "").replace(/"/g, '""')}"`;
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob(["\ufeff" + [h.join(","), ...r.map(x => h.map(c => q(x[c], c)).join(","))].join("\n")], { type: "text/csv" })); a.download = FN[k] + ".csv"; a.click(); } catch (e) { toast(e.message); } }
async function exportPrint(k) { try { const r = await exportRows(k), h = Object.keys(r[0]), w = window.open("", "_blank"); if (!w) return toast("Allow pop-ups to print");
  w.document.write(`<!doctype html><title>${FN[k]}</title><style>body{font:11px Arial;margin:20px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:3px;text-align:left}</style><h2>${FN[k]}</h2><table><tr>${h.map(c => `<th>${c}</th>`).join("")}</tr>${r.map(x => `<tr>${h.map(c => `<td>${esc(x[c])}</td>`).join("")}</tr>`).join("")}</table>`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), 500); } catch (e) { toast(e.message); } }

// ---------- FR / EN (main labels) ----------
const FR = { "Dashboard": "Tableau de bord", "Add phone": "Ajouter un téléphone", "Sell": "Vendre", "Sold phones": "Téléphones vendus", "Tools": "Outils", "Sign out": "Déconnexion", "Sign in": "Connexion", "Save": "Enregistrer", "Close": "Fermer",
  "Find phone": "Chercher le téléphone", "Confirm sale": "Confirmer la vente", "Phone": "Téléphone", "Price": "Prix", "Sale": "Vente", "Type & supplier": "Type et fournisseur", "Revenue": "Chiffre d'affaires", "Margin": "Marge", "Sold": "Vendus", "In stock": "En stock",
  "Stock split": "Répartition du stock", "Latest sales": "Dernières ventes", "Total stock value (purchase price)": "Valeur du stock (prix d'achat)", "phones blocked in stock": "téléphones bloqués en stock", "Review": "Examiner", "Add phone": "Ajouter un téléphone", "Scan to sell": "Scanner pour vendre",
  "All types": "Tous types", "Repaired": "Réparés", "To check": "À vérifier", "Authorised": "Autorisés", "Temporarily registered": "Enregistrés temp.", "Blocked": "Bloqués", "All": "Tous", "To check": "À vérifier", "Authorised": "Autorisés", "Blocked": "Bloqués",
  "Open sajalni.tn": "Ouvrir sajalni.tn", "Check on Sajalni": "Vérifier sur Sajalni", "Record result": "Enregistrer le résultat", "History": "Historique", "Change status": "Changer le statut", "Back to stock": "Retour en stock", "Repair list": "Liste de réparation", "Defective": "Défectueux", "Not checked": "Non vérifié",
  "Sajalni status": "Statut Sajalni", "Password": "Mot de passe", "Search…": "Rechercher…", "Model": "Modèle", "Owner name": "Nom du propriétaire", "Client name": "Nom du client", "Sale price TND": "Prix de vente TND", "Purchase price TND": "Prix d'achat TND", "Expected sale TND": "Prix de vente prévu TND", "Supplier": "Fournisseur", "Reason (required)": "Motif (obligatoire)",
  "Color (pick or type)": "Couleur (choisir ou saisir)", "Scan or type IMEI / Serial Number": "Scanner ou saisir IMEI / N° de série", "Repaired phone (owner never collected it, it will be sold)": "Téléphone réparé (le client ne l'a pas récupéré, il sera vendu)", "IMEI 1, IMEI 2 and Serial Number are optional for repaired phones.": "IMEI 1, IMEI 2 et N° de série sont facultatifs pour les téléphones réparés.", "Sajalni status: not checked": "Statut Sajalni : non vérifié" };
const RX = [[/^Welcome, (.*)$/, "Bienvenue, $1"]];
let LANG = localStorage.getItem("lang") || "en";
function tx(s) { const t = s.trim(); if (!t || LANG !== "fr") return s; if (FR[t]) return s.replace(t, FR[t]); for (const [r, v] of RX) if (r.test(t)) return s.replace(t, t.replace(r, v)); return s; }
function trNode(n) { if (n.nodeType === 3) { const v = tx(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; } if (n.nodeType !== 1) return;
  for (const a of ["placeholder", "title"]) if (n.hasAttribute(a)) { const v = tx(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); } n.childNodes.forEach(trNode); }
new MutationObserver(ms => { if (LANG === "fr") ms.forEach(m => m.addedNodes.forEach(trNode)); }).observe(document.body, { childList: true, subtree: true });
function toggleLang() { LANG = LANG === "fr" ? "en" : "fr"; try { localStorage.setItem("lang", LANG); } catch {} document.documentElement.lang = LANG; shell(); }
document.documentElement.lang = LANG;

// ---------- v6: repair tickets, warranty lookup, notifications, quick search, accent colour ----------
let ACC = localStorage.getItem("acc3") || "#8b7cff";
function setAccent(c) { ACC = c; document.documentElement.style.setProperty("--ac", c); try { localStorage.setItem("acc3", c); } catch {} }
setAccent(ACC);
const dshort = s => s ? new Date(s).toLocaleDateString("fr-FR", { timeZone: "Africa/Tunis" }) : "—";
const RS = { received: "Received", in_repair: "In repair", ready: "Ready", delivered: "Delivered" }, RNEXT = { received: "in_repair", in_repair: "ready", ready: "delivered" }, RP = { page: 1, q: "", status: "", from: "", to: "" };
function repairsPage() {
  $("v").innerHTML = `<div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search owner, phone, model, IMEI…" value="${esc(RP.q)}" oninput="clearTimeout(window.tr);window.tr=setTimeout(()=>{RP.q=this.value;RP.page=1;loadRepairs()},250)"></div>
  <input type="date" value="${RP.from}" onchange="RP.from=this.value;RP.page=1;loadRepairs()"><input type="date" value="${RP.to}" onchange="RP.to=this.value;RP.page=1;loadRepairs()"><button class="pill" onclick="repairForm()">{{plus}} New repair</button></div>
  <div class="seg" id="rchips" style="margin-bottom:14px"></div><div class="scroll"><table class="tbl"><thead><tr><th>Owner</th><th>Phone</th><th>Repair</th><th>Price</th><th>Dates</th><th>Status</th><th></th></tr></thead><tbody id="rb"></tbody></table></div><div class="pager" id="rpg"></div></div>`; loadRepairs(); }
async function loadRepairs() { const p = new URLSearchParams({ page: RP.page, page_size: 10 }); if (RP.status) p.set("status", RP.status); if (RP.q) p.set("q", RP.q); if (RP.from) p.set("date_from", RP.from); if (RP.to) p.set("date_to", RP.to);
  try { const [r, c] = await Promise.all([api("/repairs?" + p), api("/repairs/counts")]), pages = Math.max(1, Math.ceil(r.total / 10)); if (RP.page > pages) { RP.page = pages; return loadRepairs(); }
    ROWS.repairs = r.items;
    $("rchips").innerHTML = [["", "All"], ...Object.entries(RS)].map(([k, l]) => `<button class="pill ${RP.status === k ? "on" : "g"}" onclick="RP.status='${k}';RP.page=1;loadRepairs()">${l} ${k ? c[k] || 0 : c.all || 0}</button>`).join("");
    $("rb").innerHTML = r.items.map((x, i) => `<tr><td><b>${esc(x.owner_name)}</b><br><small>${esc(x.owner_phone || "—")}</small></td><td><b>${esc(x.model || "—")}</b><br><small>${x.imei1 ? esc(x.imei1) : ""}${swatch(x.color)}</small></td><td>${esc(x.issue || "—")}</td>
      <td><b class="pr">${fmt(x.price)}</b></td><td><small>In: ${dshort(x.received_at)}<br>Out: ${dshort(x.delivered_at)}</small></td><td><span class="b rb-${x.status}">${RS[x.status] || x.status}</span></td>
      <td><div class="acts">${RNEXT[x.status] ? `<button class="pill w" title="Next step" onclick="repairNext('${x.id}','${RNEXT[x.status]}')">{{arrow_right}} ${RS[RNEXT[x.status]]}</button>` : ""}<button class="ico" title="Edit" onclick="repairForm(${i})">{{pencil}}</button>
      <button class="ico" title="Receipt" onclick="repairReceipt(${i})">{{receipt}}</button><button class="ico" title="WhatsApp" onclick="repairWa(${i})">{{message}}</button><button class="ico danger" title="Delete" onclick="repairDel('${x.id}')">{{trash}}</button></div></td></tr>`).join("")
      || '<tr><td colspan="7"><div class="empty">{{wrench}}<b>No repairs here</b><small>Add the first repair with the button above.</small></div></td></tr>';
    $("rpg").innerHTML = `<button class="pill g" ${RP.page <= 1 ? "disabled" : ""} onclick="RP.page--;loadRepairs()">{{arrow_left}}</button><span>Page ${RP.page} / ${pages} · ${r.total}</span><button class="pill g" ${RP.page >= pages ? "disabled" : ""} onclick="RP.page++;loadRepairs()">{{arrow_right}}</button>`;
  } catch (e) { toast(e.message); } }
function repairForm(i) { const x = i === undefined ? { status: "received" } : ROWS.repairs[i], today = new Date().toISOString().slice(0, 10), d = s => s ? String(s).slice(0, 10) : "";
  modal(`<h3>${x.id ? "Edit repair" : "New repair"}</h3><form class="grid2" onsubmit="saveRepair(event,'${x.id || ""}')" onkeydown="if(/imei|serial/.test(event.target.id))scanEnter(event)">
  <input id="r_owner" placeholder="Owner name" value="${esc(x.owner_name)}" required><input id="r_phone" placeholder="Owner phone (WhatsApp)" value="${esc(x.owner_phone)}" inputmode="tel">
  <input id="r_model" placeholder="Model" value="${esc(x.model)}"><div><input id="r_color" list="colors" placeholder="Color" value="${esc(x.color)}"><datalist id="colors">${COLORS.map(c => `<option value="${c}">`).join("")}</datalist></div>
  <div class="full row"><input id="r_imei" placeholder="IMEI (optional)" value="${esc(x.imei1)}" inputmode="numeric"><button type="button" class="ico" onclick="scan('r_imei')">{{camera}}</button></div>
  <textarea class="full" id="r_issue" placeholder="What we will repair">${esc(x.issue)}</textarea>
  <input id="r_price" type="number" step="0.001" placeholder="Repair price TND" value="${esc(x.price)}"><select id="r_status">${Object.entries(RS).map(([k, v]) => `<option value="${k}" ${x.status === k ? "selected" : ""}>${v}</option>`).join("")}</select>
  <label><small>Date received</small><input id="r_in" type="date" value="${d(x.received_at) || today}"></label><label><small>Date given to client</small><input id="r_out" type="date" value="${d(x.delivered_at)}"></label>
  <textarea class="full" id="r_notes" placeholder="Notes">${esc(x.notes)}</textarea><button class="pill full">Save</button></form>`); }
async function saveRepair(e, id) { e.preventDefault(); const g = k => $(k).value;
  const body = { owner_name: g("r_owner"), owner_phone: g("r_phone"), model: g("r_model"), color: g("r_color"), imei1: g("r_imei"), issue: g("r_issue"), price: g("r_price") === "" ? null : +g("r_price"), status: g("r_status"), notes: g("r_notes"), received_date: g("r_in"), delivered_date: g("r_out") };
  try { await api(id ? "/repairs/" + id : "/repairs", { method: id ? "PATCH" : "POST", body: JSON.stringify(body) }); closeModal(); toast("Saved", true); loadRepairs(); } catch (er) { toast(er.message); } }
async function repairNext(id, st) { try { await api(`/repairs/${id}/status`, { method: "PATCH", body: JSON.stringify({ status: st }) }); loadRepairs(); } catch (e) { toast(e.message); } }
async function repairDel(id) { if (!await ask("This repair ticket will be deleted.", { title: "Delete this repair?", ok: "Delete", danger: true })) return; try { await api("/repairs/" + id, { method: "DELETE" }); loadRepairs(); } catch (e) { toast(e.message); } }
function repairReceipt(i) { const x = ROWS.repairs[i], r = (k, v) => `<tr><th>${k}</th><td>${esc(v)}</td></tr>`;
  printDoc("Repair receipt", `${NSI()}<h2 style="text-align:center;margin:0 0 4px">Repair receipt</h2><p style="text-align:center">Received: ${dshort(x.received_at)}${x.delivered_at ? " · Given to client: " + dshort(x.delivered_at) : ""}</p>
  <table>${r("Owner", x.owner_name)}${r("Phone number", x.owner_phone)}${r("Model", x.model)}${r("Color", x.color)}${r("IMEI", x.imei1)}${r("Repair", x.issue)}${r("Status", RS[x.status])}${r("Repair price", fmt(x.price))}${r("Notes", x.notes)}</table>
  <p style="margin-top:50px">Technician signature: <span class="l"></span> &nbsp; Customer signature: <span class="l"></span></p>`); }
function repairWa(i) { const x = ROWS.repairs[i]; let n = String(x.owner_phone || "").replace(/\D/g, ""); if (!n) return toast("No phone number for this owner");
  if (n.startsWith("00")) n = n.slice(2); else if (n.length === 8) n = "216" + n;
  const m = x.status === "ready" ? `Bonjour ${x.owner_name}, votre téléphone ${x.model || ""} est prêt. Prix de la réparation : ${fmt(x.price)}. NSI - Nidhal Services Informatiques` : `Bonjour ${x.owner_name}, au sujet de votre téléphone ${x.model || ""} (réparation : ${x.issue || "—"}). NSI - Nidhal Services Informatiques`;
  window.open("https://wa.me/" + n + "?text=" + encodeURIComponent(m), "_blank", "noopener"); }

// ---------- warranty lookup (phone 1 year, battery 3 months) ----------
const wline = (l, end, ok, days) => `<p><b>${l}</b>: <span class="b ${ok ? "b-autorise" : "b-bloque"}">${ok ? "Active, " + days + " days left" : "Expired"}</span> <small>until ${wdate(end)}</small></p>`;
function warrantyPage() { $("v").innerHTML = `<div class="narrow-h"><h2>Warranty check</h2><small>Phone: 1 year · Battery: 3 months from the sale date.</small></div><div class="card narrow"><div class="row"><input id="wc" placeholder="Scan or type IMEI / Serial Number" onkeydown="if(event.key==='Enter')findWarranty()"><button class="ico" onclick="scan('wc',findWarranty)">{{camera}}</button></div>
  <button class="pill" style="margin-top:8px" onclick="findWarranty()">Check warranty</button><div id="wr"></div></div>`; $("wc").focus(); }
async function findWarranty() { try { const d = await api("/warranty/" + encodeURIComponent($("wc").value.trim())), w = warranty(d.sale);
  $("wr").innerHTML = `<div class="found"><b>${esc(d.model || "—")}</b> <small>${esc(specs(d))}</small><br><small>IMEI ${esc(d.imei1 || "—")} · Client: ${esc(d.sale.client_name || "—")} · Sold ${wdate(new Date(d.sale.sale_date))}</small>${wline("Phone (1 year)", w.end, w.phoneOk, w.dPhone)}${wline("Battery (3 months)", w.bat, w.batOk, w.dBat)}</div>`;
} catch (e) { $("wr").innerHTML = ""; toast(e.message); } }

// ---------- notification bell ----------
function updateBell() { const a = window.BELL, b = $("bellN"); if (!a || !b) return; const n = ["blocked", "never", "old", "slow", "warranty"].reduce((t, k) => t + (a[k] || []).length, 0); b.textContent = n; b.style.display = n ? "grid" : "none"; }
async function loadBell() { try { window.BELL = await api("/alerts?days=30"); window.bellAt = Date.now(); updateBell(); } catch {} }
function bellOpen() { const a = window.BELL || {};
  modal(`<h3>Notifications</h3>${[["ban", "Blocked phones in stock", a.blocked, "tasjil"], ["search", "Parallel phones never checked", a.never, "tasjil"], ["hourglass", "Old or unclear Sajalni checks", a.old, "tasjil"], ["clock", "Slow movers (30+ days)", a.slow, "tools"], ["award", "Warranties ending within 30 days", a.warranty, "warranty"]]
    .map(([n, t, arr, pg]) => `<button class="notif ${(arr || []).length ? "hot" : ""}" onclick="closeModal();go('${pg}')"><i class="n-ic">{{${n}}}</i><span>${t}</span><b>${(arr || []).length}</b></button>`).join("")}<button class="pill g" onclick="closeModal()">Close</button>`); }

// ---------- quick search (Ctrl+K) ----------
function quick() { modal(`<div class="qk">{{search}}<input id="qk" aria-label="Search" placeholder="Search a page, IMEI, model, owner…" autocomplete="off"></div><div id="qr"></div>`); const inp = $("qk"); inp.focus();
  const btn = (act, label, sub) => `<button class="qi" onclick="closeModal();${act}">${label}${sub ? `<small>${esc(sub)}</small>` : ""}</button>`;
  const run = async () => { const q = inp.value.trim(); let h = NAV.filter(n => !q || n[2].toLowerCase().includes(q.toLowerCase())).map(n => btn(`go('${n[0]}')`, n[1] + " " + n[2])).join(""); $("qr").innerHTML = h;
    if (q.length >= 3 && /^[\w .+-]{1,40}$/.test(q)) { try { const [d, r] = await Promise.all([api("/devices?page_size=5&q=" + encodeURIComponent(q)), api("/repairs?page_size=5&q=" + encodeURIComponent(q))]); if (inp.value.trim() !== q) return;
      h += d.items.map(x => btn(`quickOpen('${esc(x.imei1 || x.serial_number || "")}','${x.status}')`, "{{phone}} " + esc(x.model || "—"), (x.imei1 || x.serial_number || "") + " · " + x.status)).join("");
      h += r.items.map(x => btn(`RP.q='${esc(q)}';RP.page=1;RP.status='';go('repairs')`, "{{wrench}} " + esc(x.owner_name), (x.model || "") + " · " + (RS[x.status] || ""))).join(""); $("qr").innerHTML = h; } catch {} } };
  let t; inp.oninput = () => { clearTimeout(t); t = setTimeout(run, 250); }; run();
  const items = () => [...$("qr").querySelectorAll(".qi")];   // keyboard: Enter opens the first result, arrows move
  inp.onkeydown = e => { const it = items(); if (e.key === "Enter" && it[0]) { e.preventDefault(); it[0].click(); } if (e.key === "ArrowDown" && it[0]) { e.preventDefault(); it[0].focus(); } };
  $("qr").onkeydown = e => { const it = items(), i = it.indexOf(document.activeElement); if (e.key === "ArrowDown") { e.preventDefault(); (it[i + 1] || it[0]).focus(); } if (e.key === "ArrowUp") { e.preventDefault(); i <= 0 ? inp.focus() : it[i - 1].focus(); } }; }
function quickOpen(code, status) { const k = status === "sold" ? "sold" : "stock"; L[k].q = code; L[k].page = 1; if (k === "stock") L.stock.cat = ""; go(k); }
document.addEventListener("keydown", e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); if (authed) quick(); }
  if (e.key === "Escape") { if ($("scan")) stopScan(); else if ($("menu")) closeMenu(); else if ($("modal")) closeModal(); else closeSide(); } });
Object.assign(FR, { "Repairs": "Réparations", "Warranty": "Garantie", "New repair": "Nouvelle réparation", "Owner": "Propriétaire", "Repair": "Réparation", "Dates": "Dates", "Status": "Statut", "Received": "Reçu", "In repair": "En réparation", "Ready": "Prêt", "Delivered": "Livré",
  "Check warranty": "Vérifier la garantie", "Notifications": "Notifications", "Search": "Rechercher", "Cancel": "Annuler", "Nothing here yet": "Rien pour le moment", "No repairs here": "Aucune réparation" });


// ---------- v8: speed ----------
try { fetch(API.replace(/\/api\/v1\/?$/, "") + "/health", { mode: "no-cors" }).catch(() => {}); } catch {}   // wake the free server while you type your password
const _C = new Map();   // GET cache (20 s), cleared by every write: going back and forth between pages is instant
let LB = null, LBt = 0; document.addEventListener("click", e => { const b = e.target.closest && e.target.closest("button"); if (b) { LB = b; LBt = Date.now(); } }, true);
async function api(path, opts = {}) { const get = !opts.method || opts.method === "GET";
  if (get) { const c = _C.get(path); if (c && Date.now() - c.t < 20000) return c.v; } else _C.clear();
  const btn = !get && LB && Date.now() - LBt < 1500 && document.contains(LB) ? LB : null; if (btn) btn.classList.add("is-loading");
  try { const v = await apiRaw(path, opts); if (get) _C.set(path, { t: Date.now(), v }); return v; } finally { if (!get) _C.clear(); if (btn) btn.classList.remove("is-loading"); } }   // a write also empties the cache AFTER it finishes
function renderPage() { ({ dash, stock: () => list("stock"), sold: () => list("sold"), add: addPage, sell: () => sellPage(arg), tasjil: tasjilPage, tools: toolsPage, repairs: repairsPage, warranty: warrantyPage })[page](); }
// big libraries are loaded only when needed (and in idle time), not at startup
const ZX_URL = "https://cdn.jsdelivr.net/npm/@zxing/library@0.21.3/umd/index.min.js", QR_URL = "https://cdn.jsdelivr.net/npm/qrcode-generator@1.4.4/qrcode.js";
const lib = (name, url, ready) => ready() ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement("script"); s.src = url; s.onload = ok; s.onerror = () => no(new Error("could not load " + name)); document.head.appendChild(s); });
const idle = f => ("requestIdleCallback" in window ? requestIdleCallback(f, { timeout: 4000 }) : setTimeout(f, 2500));
idle(() => { lib("QR code", QR_URL, () => typeof qrcode !== "undefined").catch(() => {}); if (!("BarcodeDetector" in window)) lib("scanner", ZX_URL, () => window.ZXing).catch(() => {}); });
// Lite mode: no blur / animations. On by default for phones and weak computers; switch it with the lightning button.
let LITE = localStorage.getItem("lite"); LITE = LITE === null ? ((navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2) : LITE === "1";
const applyLite = () => document.documentElement.classList.toggle("lite", LITE); applyLite();
function toggleLite() { LITE = !LITE; try { localStorage.setItem("lite", LITE ? "1" : "0"); } catch {} applyLite(); toast(LITE ? "Lite mode ON (faster)" : "Lite mode OFF (full effects)", true); }


// ---------- v10: save verification + database check ----------
const sameVal = (a, b) => { const x = a ?? "", y = b ?? ""; return String(x).trim() === String(y).trim() || (x !== "" && y !== "" && Number(x) === Number(y)); };
async function checkSystem() { try { const r = await api("/system/check"); if (!r || !r.missing || !r.missing.length) return;
  window.SYS = `<div class="alert"><span><b>The database needs an update.</b> In Supabase, open SQL Editor and run migration${r.migrations_to_run.length > 1 ? "s" : ""} <b>${r.migrations_to_run.join(", ")}</b> (files in <code>database/migrations</code>), then reload. Missing: ${r.missing.map(m => esc(m.table + "." + m.column)).join(", ")}</span></div>`;
  if ($("sysbar")) $("sysbar").innerHTML = window.SYS; } catch {} }

RX.push([/^Good morning, (.*)$/, "Bonjour, $1"], [/^Good afternoon, (.*)$/, "Bon après-midi, $1"], [/^Good evening, (.*)$/, "Bonsoir, $1"]);
Object.assign(FR, { "Stock": "Stock", "Sales, last 7 days": "Ventes des 7 derniers jours", "Stock value": "Valeur du stock", "Phones sold": "Téléphones vendus", "in stock": "en stock", "Here is what is happening in your shop": "Voici ce qui se passe dans votre boutique" });
Object.assign(FR, { "Overview": "Vue d'ensemble", "Inventory": "Inventaire", "Sales": "Ventes", "Verification": "Vérification", "Workshop": "Atelier", "Language": "Langue", "Theme": "Thème", "Dark": "Sombre", "Light": "Clair",
  "Lite mode (faster)": "Mode léger (plus rapide)", "Accent colour": "Couleur d'accent", "Search phones, IMEI, owners…": "Rechercher téléphones, IMEI, clients…", "At purchase price": "Au prix d'achat", "Recorded sales": "Ventes enregistrées", "Last 7 days": "7 derniers jours",
  "of revenue": "du chiffre d'affaires", "View all": "Tout voir", "No sales yet": "Aucune vente", "Sales you record will show here.": "Vos ventes apparaîtront ici.", "Add a phone": "Ajouter un téléphone", "Sell a phone": "Vendre un téléphone", "Warranty check": "Vérification de garantie",
  "Scan the barcode or type the IMEI, then fill in the details.": "Scannez le code-barres ou saisissez l'IMEI, puis complétez les détails.", "Scan or type the IMEI or serial number to find it.": "Scannez ou saisissez l'IMEI ou le N° de série.", "Phone: 1 year · Battery: 3 months from the sale date.": "Téléphone : 1 an · Batterie : 3 mois à partir de la vente.",
  "Delete": "Supprimer", "Confirm": "Confirmer", "Are you sure?": "Êtes-vous sûr ?", "Delete this phone?": "Supprimer ce téléphone ?", "Delete this repair?": "Supprimer cette réparation ?", "Sell anyway?": "Vendre quand même ?", "Sell anyway": "Vendre quand même", "No sale price was entered.": "Aucun prix de vente saisi.",
  "This repair ticket will be deleted.": "Ce ticket de réparation sera supprimé.", "Exports": "Exports", "No history yet": "Aucun historique", "Email": "E-mail", "Account menu": "Menu du compte", "Open menu": "Ouvrir le menu", "Collapse sidebar": "Réduire le menu", "View": "Voir", "Edit": "Modifier", "Copy IMEI": "Copier l'IMEI", "From": "Du", "To": "Au" });
Object.assign(FR, { "Home": "Accueil", "More": "Plus" });
boot();
