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
  filter: `<path d="M3 5h18l-7 8.5V19l-4 2v-7.5z"/>`,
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
  tag: `<path d="M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4z"/><circle cx="7.5" cy="7.5" r=".5" fill="currentColor"/>`,
  mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
  eye_off: `<path d="M3 3l18 18M10.6 5.1A10 10 0 0 1 12 5c6 0 10 7 10 7a17 17 0 0 1-3.2 3.9M6.6 6.6A17 17 0 0 0 2 12s4 7 10 7a9.7 9.7 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/>`,
  wallet: `<path d="M4 7a2 2 0 0 1 2-2h12v4"/><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M16 13.5h2"/>`,
  trend: `<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>`,
  users: `<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>`,
  truck: `<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2"/><path d="M15 18H9"/><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.62l-3.48-4.35A1 1 0 0 0 17.52 8H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>`,
  calendar: `<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>`,
  database: `<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5"/><path d="M3 12a9 3 0 0 0 18 0"/>`,
  activity: `<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>`,
  stack: `<path d="m12 3 9 5-9 5-9-5z"/><path d="m3 13 9 5 9-5"/>`,
  logo: `<rect x="7" y="2.5" width="10" height="19" rx="2.6"/><path d="M10.5 18.5h3M9.5 9.5l2 2 3.5-4"/>`,
  contrast: `<circle cx="12" cy="12" r="9"/><path d="M12 3v18a9 9 0 0 0 0-18z" fill="currentColor"/>`,
  refresh: `<path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/>`,
  send: `<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>`,
  info: `<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>`,
  merge: `<circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/><path d="M6 21V9a9 9 0 0 0 9 9"/>`,
  home: `<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>`,
  grid: `<rect x="3.5" y="3.5" width="7" height="7" rx="2"/><rect x="13.5" y="3.5" width="7" height="7" rx="2"/><rect x="3.5" y="13.5" width="7" height="7" rx="2"/><rect x="13.5" y="13.5" width="7" height="7" rx="2"/>`,
  sparkle: `<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6.3 6.3l2.5 2.5M15.2 15.2l2.5 2.5M6.3 17.7l2.5-2.5M15.2 8.8l2.5-2.5"/>`,
  settings: `<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>`,
  dots: `<circle cx="5" cy="12" r="1.3" fill="currentColor"/><circle cx="12" cy="12" r="1.3" fill="currentColor"/><circle cx="19" cy="12" r="1.3" fill="currentColor"/>`
};
const ic = n => ICONS[n] ? `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${ICONS[n]}</svg>` : "";
// double-brace tokens in any HTML we render become icons
if (typeof Element !== "undefined") { const d = Object.getOwnPropertyDescriptor(Element.prototype, "innerHTML");
  Object.defineProperty(Element.prototype, "innerHTML", { configurable: true, get() { return d.get.call(this); }, set(v) { d.set.call(this, typeof v === "string" ? v.replace(/\{\{(\w+)\}\}/g, (m, n) => ic(n)) : v); } }); }
const $ = id => document.getElementById(id), esc = s => String(s ?? "").replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const sb = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
const fmt = n => n == null ? "—" : Number(n).toFixed(3) + " TND", fdate = s => s ? new Date(s).toLocaleString("fr-FR", { timeZone: "Africa/Tunis" }) : "—";
const SAJ = { autorise: "Autorisé", non_autorise: "Non autorisé" }, RES = { ...SAJ, bloque: "Non autorisé", enregistre_temporairement: "À vérifier", a_verifier: "À vérifier", erreur: "Erreur de vérification" };
const sj = s => s === "bloque" ? "non_autorise" : s === "enregistre_temporairement" ? "a_verifier" : s;   // only 3 Sajalni statuses: À vérifier, Autorisé, Non autorisé
const ICON = { autorise: "{{check_circle}}", non_autorise: "{{alert}}", bloque: "{{ban}}", enregistre_temporairement: "{{hourglass}}", a_verifier: "{{search}}", erreur: "{{alert_circle}}" }, CAT = { tunisien: "Tunisien", parallele: "Parallèle" };
const COLORS = "Black,White,Silver,Gray,Space Gray,Graphite,Gold,Rose Gold,Champagne,Blue,Navy Blue,Sky Blue,Ice Blue,Midnight,Starlight,Green,Mint,Olive,Forest Green,Red,Crimson,Burgundy,Pink,Purple,Deep Purple,Lavender,Violet,Yellow,Orange,Coral,Bronze,Copper,Brown,Beige,Cream,Titanium,Natural Titanium,Desert Titanium,Blue Titanium,Teal,Turquoise,Cyan,Magenta,Lime,Aurora,Cosmic Orange,Phantom Black,Iceberg Blue".split(",");
const badge = s => (s = sj(s)) ? `<span class="b b-${s}">${ICON[s]} ${RES[s]}</span>` : "<small>—</small>";
const specs = x => [x.ram && x.ram + " GB RAM", x.rom && x.rom + " GB"].filter(Boolean).join(" · ") || "—";
// the phone colour is shown as a round swatch (hex code or colour name), never as text
const CN = { black: "#0A0A0C", white: "#F7F7F5", silver: "#C7CBD1", gray: "#8A8F98", grey: "#8A8F98", "space gray": "#4A4A4F", graphite: "#3A3A3C", gold: "#D6B25E", "rose gold": "#E8B7A6", champagne: "#F0E2C4", blue: "#2F6FED", "navy blue": "#1F3A5F", "sky blue": "#8FD0F0", "ice blue": "#CFE8F3", midnight: "#1B2735", starlight: "#F5F1E8", green: "#2ECC71", mint: "#98E8C1", olive: "#808000", "forest green": "#228B22", red: "#E03A3A", crimson: "#DC143C", burgundy: "#800020", pink: "#FF6F91", purple: "#800080", "deep purple": "#3F1D63", lavender: "#E6E6FA", violet: "#8F00FF", yellow: "#F5D33B", orange: "#FF8C1A", coral: "#FF7F50", bronze: "#CD7F32", copper: "#B87333", brown: "#8B4513", beige: "#F5F5DC", cream: "#FFFDD0", titanium: "#8E8E93", "natural titanium": "#C3C7CB", "desert titanium": "#A78B6D", "blue titanium": "#3B4A63", teal: "#008080", turquoise: "#40E0D0", cyan: "#00FFFF", magenta: "#FF00FF", lime: "#A6D609", aurora: "#7FD8C4", "cosmic orange": "#FF6B35", "phantom black": "#101014", "iceberg blue": "#A9C8DE" };
const cval = c => { const s = String(c).trim();
  if (/^#([0-9a-f]{3,8})$/i.test(s) || /^(rgb|hsl)a?\(/i.test(s)) return s.replace(/[;:{}]/g, "");   // hex / rgb() / hsl()
  const k = CN[s.toLowerCase()]; if (k) return k;
  if (/^[a-z ]+$/i.test(s) && typeof CSS !== "undefined" && CSS.supports("color", s)) return s;       // browser-known colour name
  return ""; };
// "Vivo y05e 4/64" + fields 4/64 -> name "Vivo y05e", spec "4/64 Go" (shown once, after the name, on the same line)
const RR_END = /\s*\(?\s*(\d{1,2})\s*(?:gb|go|g)?\s*(?:ram)?\s*[\/+\-]\s*(\d{2,4}|1\s*t[bo]?)\s*(?:gb|go|g)?\s*\)?\s*$/i;
function devSplit(x) { let name = String(x.model || "").trim(), ram = +x.ram || 0, rom = +x.rom || 0; const m = name.match(RR_END);
  if (m && m.index > 0) { const r = +m[1], o = /t/i.test(m[2]) ? 1024 : +m[2]; if ((!ram || ram === r) && (!rom || rom === o)) { name = name.slice(0, m.index).trim(); ram = ram || r; rom = rom || o; } }
  const R2 = v => v === 1024 ? "1T" : v; return { name, spec: ram && rom ? `${ram}/${R2(rom)} Go` : rom ? `${R2(rom)} Go` : ram ? `${ram} Go RAM` : "" }; }
// same model whatever the spelling: "HONOR PLAY20C 4GB/64GB" = "Honor play20c 4/64"
const mkey = v => { const d = devSplit({ model: v }); return d.name.toLowerCase().replace(/[^a-z0-9+]/g, "") + "|" + d.spec; };
const devLine = x => { const d = devSplit(x), tail = (d.spec ? `<span class="dsp">${d.spec}</span>` : "") + swatch(x.color);
  return `<span class="dname"><b>${esc(d.name || "—")}</b>${tail ? ` <span class="dtail">${tail}</span>` : ""}</span>`; };   // RAM/ROM + colour never split
// colour name in French for a colour saved as "#012f7b" (invoices, Excel)
const CNAMES = { "Noir": "0A0A0C", "Blanc": "F7F7F5", "Gris": "8A8F98", "Gris foncé": "3A3A3C", "Argent": "C7CBD1", "Or": "D6B25E", "Rose doré": "E8B7A6", "Beige": "E8DCC4", "Bleu": "2F6FED", "Bleu marine": "1F3A5F", "Bleu ciel": "8FD0F0", "Bleu clair": "CFE8F3", "Turquoise": "30C9C0", "Vert": "2ECC71", "Vert foncé": "1E6B3A", "Vert menthe": "98E8C1", "Rouge": "E03A3A", "Bordeaux": "800020", "Rose": "FF6F91", "Violet": "7B3FBF", "Lavande": "C9B8F0", "Jaune": "F5D33B", "Orange": "F2862E", "Marron": "7B4A2A", "Titane": "8E8A84" };
const cname = c => { const h = String(c || "").trim().replace(/^#/, ""); if (!/^[0-9a-f]{6}$/i.test(h)) return String(c || "").trim();
  const rgb = v => [0, 2, 4].map(i => parseInt(v.slice(i, i + 2), 16)), a = rgb(h); let best = "", bd = 1e9;
  for (const [n, v] of Object.entries(CNAMES)) { const b = rgb(v), dd = a.reduce((t, x, i) => t + (x - b[i]) ** 2, 0); if (dd < bd) { bd = dd; best = n; } } return best; };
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
function syncThemeColor() { const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = document.documentElement.dataset.theme === "light" ? "#EEF2F5" : "#0A1119"; }
document.documentElement.dataset.theme = localStorage.getItem("theme") || "light"; syncThemeColor();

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
    session = s; if (!!s === authed) return; authed = !!s; if (s) { shell(); loadFeat(); } else login();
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
const NAV = [["dash", "{{dash}}", "Dashboard", "Overview"], ["stock", "{{box}}", "Stock", "Inventory"], ["add", "{{plus}}", "Add phone", "Inventory"], ["brands", "{{tag}}", "Brands", "Inventory"], ["suppliers", "{{truck}}", "Suppliers", "Inventory"],
  ["sell", "{{banknote}}", "Sell", "Sales"], ["sold", "{{receipt}}", "Sold phones", "Sales"], ["billing", "{{printer}}", "Billing", "Sales"], ["customers", "{{users}}", "Customers", "Sales"], ["warranty", "{{award}}", "Warranty", "Sales"],
  ["cash", "{{wallet}}", "Cash register", "Finance"], ["instalments", "{{calendar}}", "Instalments", "Finance"],
  ["tasjil", "{{shield}}", "Tasjil Sajalni", "Verification"], ["repairs", "{{wrench}}", "Repairs", "Workshop"], ["tools", "{{toolbox}}", "Tools", "Workshop"],
  ["backups", "{{database}}", "Backups", "Data"], ["admin", "{{settings}}", "Administration", "Data"], ["activity", "{{activity}}", "Activity", "Settings", true]];
// sections the shop can switch off in the menu (saved on the server, so every PC / phone follows)
let FEAT = (() => { try { return { suppliers: true, customers: true, ...JSON.parse(localStorage.getItem("feat") || "{}") }; } catch { return { suppliers: true, customers: true }; } })();
const navOn = k => FEAT[k] !== false;
// shop details and default values (Administration page); the built-in values stay until the server answers
let DEF = (() => { try { return { tva: 19, warranty_phone: 12, warranty_battery: 3, page_size: 20, ...JSON.parse(localStorage.getItem("defs") || "{}") }; } catch { return { tva: 19, warranty_phone: 12, warranty_battery: 3, page_size: 20 }; } })();
function useSettings(r) { if (r.shop) { Object.assign(SHOP, r.shop); try { localStorage.setItem("shop", JSON.stringify(r.shop)); } catch {} }
  if (r.defaults) { DEF = { ...DEF, ...r.defaults }; TVA = +DEF.tva; try { localStorage.setItem("defs", JSON.stringify(DEF)); } catch {} } }
async function loadFeat() { try { const r = await api("/system/settings"), was = JSON.stringify(FEAT); FEAT = { ...FEAT, ...r.features }; localStorage.setItem("feat", JSON.stringify(FEAT)); useSettings(r);
    if (JSON.stringify(FEAT) !== was) { if (!navOn(page)) page = "dash"; shell(); } } catch {} }
async function setFeat(k) { const v = !navOn(k); try { const r = await api("/system/settings", { method: "PUT", body: JSON.stringify({ [k]: v }) }); FEAT = { ...FEAT, ...r.features }; localStorage.setItem("feat", JSON.stringify(FEAT));
    toast(`${tx(k === "suppliers" ? "Suppliers" : "Customers")} ${tx(v ? "switched on" : "switched off")}`, true); if (!navOn(page)) page = "dash"; closeMenu(true); shell(); } catch (e) { toast(e.message); } }
// small line under the page title (date on the dashboard, number of phones on the lists)
function subTitle(t, title) { const c = $("crumb"), h = $("ttl"); if (!c) return; c.textContent = t; c.classList.add("sub"); if (title && h) h.textContent = title; }
const crumb = n => `SmartStock {{chev_right}} <span>${n[3]}</span>`;
const go = (p, a = null) => { closePanel(); if (!navOn(p)) p = "dash"; if (page && page !== p) { resetF(page); FOPEN = false; } page = p; arg = a; if (!document.querySelector(".side") || !$("v")) return shell(); const n = NAV.find(n => n[0] === p);
  document.querySelectorAll(".nav button").forEach(b => { const on = b.dataset.k === p; b.classList.toggle("on", on); on ? b.setAttribute("aria-current", "page") : b.removeAttribute("aria-current"); });
  const nx = $("navx"); if (nx && nx.hidden && nx.querySelector(`[data-k="${p}"]`)) toggleMore(true);
  $("ttl").textContent = tx(n[2]); $("crumb").innerHTML = crumb(n); $("crumb").classList.remove("sub"); $("shell").dataset.p = p; $("topx").innerHTML = ""; moveInd(); closeSide(); renderPage(); window.scrollTo(0, 0); };
let MINI = localStorage.getItem("side_mini") === "1";
// side menu: the pages used every day, the others behind "More"
const MAIN = ["dash", "stock", "sell", "sold", "billing", 0, "cash", "instalments", "tasjil", "repairs"];
let MORE = localStorage.getItem("nav_more") === "1";
function toggleMore(v) { MORE = v === undefined ? !MORE : v; try { localStorage.setItem("nav_more", MORE ? "1" : "0"); } catch {} const x = $("navx"), b = $("navm"); if (x) x.hidden = !MORE; if (b) { b.setAttribute("aria-expanded", MORE); b.querySelector("em").textContent = tx(MORE ? "Less" : "More"); } moveInd(); }
const meName = () => { const em = (session && session.user && session.user.email) || ""; return { em, nm: em.split("@")[0] || "User" }; };
function shell() { const { em, nm } = meName(), n = NAV.find(n => n[0] === page);
  let sec = ""; const nav = NAV.filter(n => !n[4] && navOn(n[0])).map(([k, e, l, sc]) => (sc !== sec ? (sec = sc, `<p class="nav-sec">${sc}</p>`) : "") + `<button class="${k === page ? "on" : ""}" ${k === page ? 'aria-current="page"' : ""} data-k="${k}" title="${l}" onclick="go('${k}')">${e}<em>${l}</em></button>`).join("");
  $("app").innerHTML = `<div class="app ${MINI ? "mini" : ""}" id="shell" data-p="${page}"><aside class="side glass" aria-label="Main navigation"><div class="brand"><span class="mk">{{logo}}</span><div class="brand-t"><b>SmartStock</b><small>NSI · Tunis</small></div><button class="ico collapse" aria-label="Collapse sidebar" title="Collapse sidebar" onclick="toggleSide()">{{chev_left}}</button></div>
  <nav class="nav"><span class="nav-ind" id="navInd"></span>${nav}</nav>
  <div class="side-foot"><button class="me" onclick="profileMenu(this)" aria-label="Account menu" aria-haspopup="menu"><span class="av">${esc(nm.slice(0, 2))}</span><span class="me-t"><b>${esc(nm)}</b><small>${esc(em)}</small></span>{{chev_ud}}</button></div></aside>
  <div class="scrim" onclick="closeSide()"></div>
  <main><header class="top"><button class="ico mob" aria-label="Open menu" onclick="openSide()">{{menu}}</button><div class="ttl"><small class="crumb" id="crumb">${crumb(n)}</small><h1 id="ttl">${n[2]}</h1></div><div class="topx" id="topx"></div>
  <button class="search" onclick="quick()" aria-label="Search">{{search}}<span>Search phones, IMEI, owners…</span><kbd>Ctrl K</kbd></button>
  <button class="ico bell" title="Notifications" aria-label="Notifications" onclick="bellOpen(this)">{{bell}}<i id="bellN" class="dotn"></i></button>
  <button class="me" onclick="profileMenu(this)" aria-label="Account menu" aria-haspopup="menu" title="${esc(em)}"><span class="av">${esc(nm.slice(0, 2))}</span></button></header>
  <div id="sysbar"></div><div id="v" class="view"></div></main>
  <nav class="tabbar glass" aria-label="Quick navigation"><span class="tab-ind" id="tabInd"></span>${[["dash", "{{home}}", "Home"], ["stock", "{{box}}", "Stock"], ["sell", "{{banknote}}", "Sell"], ["billing", "{{receipt}}", "Invoices"]].map(([k, i, l]) => `<button data-k="${k}" class="${k === "sell" ? "tb-sell" : ""}" onclick="go('${k}')">${i}<span>${l}</span></button>`).join("")}<button data-k="more" onclick="openSide()">{{grid}}<span>More</span></button></nav></div>`;
  const ind = $("navInd"); ind.style.transition = "none"; moveInd(); requestAnimationFrame(() => { ind.style.transition = ""; });
  updateBell(); if (!window.BELL || Date.now() - window.bellAt > 300000) setTimeout(loadBell, 3000);
  if ($("sysbar")) $("sysbar").innerHTML = window.SYS || ""; if (window.SYS === undefined) { window.SYS = ""; setTimeout(checkSystem, 1500); }
  renderPage();
}
const jelly = el => { el.classList.remove("jelly"); void el.offsetWidth; el.classList.add("jelly"); };
function moveInd() { const b = document.querySelector(".nav button.on"), i = $("navInd"); if (b && i) { const y = b.offsetTop; if (i.dataset.y && +i.dataset.y !== y) jelly(i); i.dataset.y = y; i.style.transform = `translateY(${y}px)`; i.style.height = b.offsetHeight + "px"; } moveTab(); }
function moveTab() { const t = document.querySelector(".tabbar"), i = $("tabInd"); if (!t || !i) return; const b = t.querySelector(`button[data-k="${page}"]`) || t.querySelector('button[data-k="more"]');
  t.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b)); if (!b.offsetWidth || b.classList.contains("tb-sell")) { i.style.width = "0px"; return; } const x = b.offsetLeft; if (i.dataset.x && +i.dataset.x !== x) jelly(i); i.dataset.x = x; i.style.transform = `translateX(${x}px)`; i.style.width = b.offsetWidth + "px"; }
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
  <hr><button class="mi" role="menuitem" onclick="closeMenu(true);go('admin')">{{settings}}<span>Administration</span></button><button class="mi" role="menuitem" onclick="closeMenu(true);go('activity')">{{activity}}<span>Activity</span></button><button class="mi" role="menuitem" onclick="closeMenu(true);go('backups')">{{database}}<span>Backups</span></button>
  <hr><button class="mi danger" role="menuitem" onclick="closeMenu(true);sb.auth.signOut()">{{logout}}<span>Sign out</span></button>`; }
function profileMenu(b) { if (closeMenu()) return; MB = b; const r = b.getBoundingClientRect(), m = document.createElement("div"), mw = 280; m.className = "menu"; m.id = "menu"; m.setAttribute("role", "menu"); m.innerHTML = menuHtml();
  let left = r.left + mw > innerWidth - 12 ? r.right - mw : r.left; m.style.left = Math.max(12, left) + "px";
  if (r.top > innerHeight / 2) { m.style.bottom = (innerHeight - r.top + 8) + "px"; m.style.transformOrigin = "bottom left"; } else m.style.top = (r.bottom + 8) + "px";
  document.body.appendChild(m); const f = m.querySelector(".mi"); if (f) f.focus({ preventScroll: true }); }
// "..." on a list row: the less used actions in a small menu
function rowMenu(b, items) { if (closeMenu() && MB === b) { MB = null; return; } MB = b; const r = b.getBoundingClientRect(), m = document.createElement("div"), mw = 230; m.className = "menu rmenu"; m.id = "menu"; m.setAttribute("role", "menu");
  m.innerHTML = items.filter(Boolean).map(([icon, label, act, cls]) => `<button class="mi ${cls || ""}" role="menuitem" onclick="closeMenu(true);${act}">{{${icon}}}<span>${label}</span></button>`).join("");
  document.body.appendChild(m); m.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.right - mw)) + "px";
  if (r.bottom + m.offsetHeight + 12 > innerHeight) { m.style.bottom = (innerHeight - r.top + 6) + "px"; m.style.transformOrigin = "bottom right"; } else m.style.top = (r.bottom + 6) + "px";
  const f = m.querySelector(".mi"); if (f) f.focus({ preventScroll: true }); }
function closeMenu(instant) { const m = $("menu"); if (!m) return false; m.removeAttribute("id"); if (instant === true) m.remove(); else { m.classList.add("out"); setTimeout(() => m.remove(), 150); } return true; }
function menuRefresh() { const m = $("menu"); if (m) m.innerHTML = menuHtml(); }
document.addEventListener("click", e => { if ($("menu") && !e.target.closest(".menu") && !e.target.closest(".me") && !e.target.closest(".rmb") && !e.target.closest(".bell")) closeMenu(); });
function countUp() { document.querySelectorAll("[data-n]").forEach(el => { const n = +el.dataset.n, t0 = performance.now(), f = t => { const p = Math.min(1, (t - t0) / 900); el.textContent = Math.round(n * (1 - (1 - p) ** 3)).toLocaleString("fr-FR"); if (p < 1) requestAnimationFrame(f); }; requestAnimationFrame(f); }); }

// ---------- dashboard ----------
// smooth line through points (Catmull-Rom -> Bezier), used by the charts
const smooth = P => P.map((p, i) => { if (!i) return `M${p[0]},${p[1]}`; const p0 = P[i - 2] || P[i - 1], p1 = P[i - 1], p3 = P[i + 1] || p, f = v => v.toFixed(2);
  return `C${f(p1[0] + (p[0] - p0[0]) / 6)},${f(p1[1] + (p[1] - p0[1]) / 6)} ${f(p[0] - (p3[0] - p1[0]) / 6)},${f(p[1] - (p3[1] - p1[1]) / 6)} ${f(p[0])},${f(p[1])}`; }).join(" ");
const money = n => Number(n || 0).toLocaleString("fr-FR", { maximumFractionDigits: 0 });
// ---------- dashboard period (filter): today, 7 days, 30 days, this month, this year ----------
const PERIODS = [["today", "Today"], ["7d", "7 days"], ["30d", "30 days"], ["month", "This month"], ["year", "This year"]];
let DP = (() => { try { const v = localStorage.getItem("dp"); return PERIODS.some(p => p[0] === v) ? v : "7d"; } catch { return "7d"; } })();
const tnDay = d => d.toLocaleDateString("en-CA", { timeZone: "Africa/Tunis" });   // YYYY-MM-DD in Tunisia
function periodRange(k) { const now = new Date(), t = tnDay(now), back = n => { const d = new Date(now); d.setDate(d.getDate() - n); return tnDay(d); };
  return k === "today" ? [t, t] : k === "7d" ? [back(6), t] : k === "30d" ? [back(29), t] : k === "month" ? [t.slice(0, 8) + "01", t] : [t.slice(0, 5) + "01-01", t]; }
function setPeriod(k) { DP = k; try { localStorage.setItem("dp", k); } catch {} if ($("dsales")) dashSales(); else dash(); }
// points of the chart: one per day (up to 31 days) or one per month
function periodSeries(pr, k) { const [a, b] = periodRange(k), out = []; pr = { ...pr, days: pr.days || {} };
  if (k === "year") { for (let m = 1; m <= +b.slice(5, 7); m++) { const pre = `${b.slice(0, 4)}-${String(m).padStart(2, "0")}`; out.push({ l: new Date(+b.slice(0, 4), m - 1, 1).toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { month: "short" }), v: Object.entries(pr.days).filter(([d]) => d.startsWith(pre)).reduce((t, [, e]) => t + e.revenue, 0) }); } return out; }
  for (let d = new Date(a + "T12:00:00"); tnDay(d) <= b; d.setDate(d.getDate() + 1)) { const key = tnDay(d); out.push({ l: k === "7d" || k === "today" ? d.toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { weekday: "short" }) : d.toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { day: "2-digit", month: "2-digit" }), v: (pr.days[key] || {}).revenue || 0 }); }
  return out; }
// dashboard: 4 numbers, one chart, a to-do list, the latest sales
const TODO_SHORT = { search: "Sajalni checks", ban: "blocked phones", wrench: "repairs", award: "warranties", receipt: "prices", database: "backup" };
// ---------- "To do": the same list on the dashboard and in the bell ----------
async function todoData() { const Z = {}, [al, np, ip, rc, lb] = await Promise.all([api("/alerts?days=30").catch(() => Z), api("/sales/missing-price").catch(() => Z), api("/instalments?page_size=1").catch(() => Z), api("/repairs/counts").catch(() => Z), api("/backup/last").catch(() => Z)]);
  const bk = lb.created_at ? Math.floor((Date.now() - new Date(lb.created_at)) / 864e5) : null, ic = ip.counts || {};
  const all = [["bad", (al.blocked || []).length, "Not authorised in stock", tx("do not sell"), "View", "L.tasjil.f='non_autorise';L.tasjil.page=1;go('tasjil')", "tasjil"],
    ["warn", np.count || 0, "Sales without a price", tx("price to fill in"), "Fill in", "L.sold.noprice=true;L.sold.page=1;go('sold')"],
    ["warn", (al.to_check || []).length, "To check on Sajalni", tx("parallel phones"), "Check", "L.tasjil.f='a_verifier';L.tasjil.page=1;go('tasjil')", "tasjil"],
    ["bad", ic.late || 0, "Late instalments", `${tx("due date passed")}${ic.to_collect ? ` · ${money3(ic.to_collect)} ${tx("to collect")}` : ""}`, "Remind", "go('instalments')", "instalments"],
    ["ok", rc.ready || 0, "Repairs ready", tx("to give back to the client"), "View", "RP.status='ready';RP.page=1;go('repairs')", "repairs"],
    ["warn", bk == null ? "!" : bk > 7 ? `${bk} ${tx("d")}` : 0, "Backup", bk == null ? tx("no backup yet") : `${bk} ${tx("days ago")}`, "Back up", "go('backups')", "backups"],
    ["warn", (al.warranty || []).length, "Warranties ending", tx("within 30 days"), "View", "go('warranty')", "warranty"]].filter(t => !t[6] || navOn(t[6]));
  return { todo: all.filter(t => t[1]), done: all.filter(t => !t[1]).map(t => t[2]), slow: (al.slow || []).length }; }
const todoRow = ([c, n, t, sub, btn, act]) => `<li><span class="n ${c}">${n}</span><span class="tt">${tx(t)}<small>${sub}</small></span><button type="button" class="pill g sm" onclick="closeMenu(true);${act}">${tx(btn)}</button></li>`;
// ---------- dashboard: the shop counter (search, quick buttons), today, to do, stock, sales ----------
async function dash() { const name = meName().nm, h = +new Date().toLocaleString("en-GB", { hour: "numeric", hour12: false, timeZone: "Africa/Tunis" });
  subTitle(new Date().toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { weekday: "long", day: "numeric", month: "long" }), `${h < 18 ? "Hello" : "Good evening"}, ${name}`);
  $("v").innerHTML = `<section class="counter"><div class="sugw scanw"><label class="scan">{{search}}<input id="dq" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="dsug" autocomplete="off" placeholder="Scan or type an IMEI, a model, a client" oninput="dqType()" onkeydown="dqKey(event)" onblur="setTimeout(dqClose,150)"></label><button type="button" class="ico scanb" title="Scan" aria-label="Scan a barcode" onclick="scan('dq',dqType)">{{camera}}</button><div class="sug" id="dsug" role="listbox" hidden></div></div>
    <div class="quick"><button type="button" class="q main" onclick="go('sell')">{{banknote}}<span>Sell</span></button><button type="button" class="q" onclick="go('add')">{{plus}}<span>Add phone</span></button>${navOn("billing") ? `<button type="button" class="q" onclick="go('billing');setTimeout(()=>window.docForm&&docForm({}),300)">{{receipt}}<span>New invoice</span></button>` : ""}${navOn("repairs") ? `<button type="button" class="q" onclick="go('repairs');setTimeout(()=>window.repairForm&&repairForm(),300)">{{wrench}}<span>New repair</span></button>` : ""}</div></section>
    <section class="today" id="dtoday">${'<div class="tcell"><div class="sk h1"></div></div>'.repeat(4)}</section>
    <div class="grid2"><section class="card dtodo" id="dtodo"><div class="sk h2"></div></section><section class="card dstock" id="dstock"><div class="sk h2"></div></section></div>
    <div class="grid2"><section class="card dsales" id="dsales"><div class="sk h2"></div></section><section class="card dlast" id="dlast"><div class="sk h2"></div></section></div>`;
  const Z = {}, d0 = periodRange("today")[0], y0 = (() => { const d = new Date(); d.setDate(d.getDate() - 1); return tnDay(d); })();
  api(`/cash?date_from=${y0}&date_to=${d0}`).catch(() => Z).then(async cs => { const pt = await api(`/dashboard/period?date_from=${d0}&date_to=${d0}`).catch(() => Z); if (page !== "dash" || !$("dtoday")) return;
    const day = k => (cs.days || []).find(x => x.date === k) || {}, t = day(d0), y = day(y0), dl = y.total ? Math.round((((t.total || 0) - y.total) / Math.abs(y.total)) * 100) : null;
    const cell = (label, v, sub, cls = "", extra = "") => `<div class="tcell ${cls}"><small>${label}</small><b>${money(v || 0)}<em>TND</em></b><span ${extra}>${sub}</span></div>`;
    $("dtoday").innerHTML = cell(tx("Cash today"), t.total, dl == null ? tx("No figure for yesterday") : `${dl >= 0 ? "+" : "−"} ${Math.abs(dl)} % ${tx("vs yesterday")}`, "tc-main", `class="delta ${dl == null ? "" : dl >= 0 ? "up" : "down"}"`)
      + cell(tx("Sales"), t.sales, `${t.sales_count || 0} ${tx((t.sales_count || 0) > 1 ? "phones sold" : "phone sold")}`)
      + cell(tx("Margin"), pt.gross_margin_tnd, pt.revenue_tnd ? `${Math.round(pt.gross_margin_tnd / pt.revenue_tnd * 100)} % ${tx("of sales")}` : tx("on today's sales"))
      + cell(tx("Workshop"), t.repairs, `${t.repairs_count || 0} ${tx((t.repairs_count || 0) > 1 ? "repairs delivered" : "repair delivered")}`); });
  todoData().then(r => { if (page !== "dash" || !$("dtodo")) return; window.TODO = r; updateBell();
    $("dtodo").innerHTML = `<div class="card-h"><h3><span>To do</span> <small>${r.todo.length ? `${r.todo.length} ${tx(r.todo.length > 1 ? "things are waiting for you" : "thing is waiting for you")}` : tx("Nothing is waiting")}</small></h3></div>
      ${r.todo.length ? `<ul class="tasks">${r.todo.map(todoRow).join("")}</ul>` : `<div class="empty">{{check_circle}}<b>${tx("All clear")}</b><small>${tx("Nothing needs your attention right now.")}</small></div>`}
      ${r.done.length && r.todo.length ? `<p class="allok">{{check}} <span>${tx("Up to date")} : ${r.done.map(x => tx(x)).join(", ")}</span></p>` : ""}`; }).catch(() => {});
  Promise.all([api("/dashboard/summary"), api("/devices?status=in_stock&category=tunisien&is_repair=false&page_size=1").catch(() => Z), api("/devices?status=in_stock&category=parallele&is_repair=false&page_size=1").catch(() => Z),
    api("/devices?status=in_stock&is_repair=true&page_size=1").catch(() => Z), api("/devices/values?field=brand").catch(() => []), api("/alerts?days=30").catch(() => Z)]).then(([s, tn, pa, rp, br, al]) => { if (page !== "dash" || !$("dstock")) return;
    const n = [tn.total || 0, pa.total || 0, rp.total || 0], sum = n[0] + n[1] + n[2] || 1, list = (Array.isArray(br) ? br : []).filter(b => b.value !== "-").sort((a, b) => b.count - a.count);
    const top = list.slice(0, 4), rest = (s.in_stock || 0) - top.reduce((t, b) => t + b.count, 0), rows = top.map(b => [b.value, b.count]).concat(rest > 0 ? [[tx("Others"), rest]] : []), mx = Math.max(1, ...rows.map(r => r[1])), slow = (al.slow || []).length;
    $("dstock").innerHTML = `<div class="card-h"><h3>Stock</h3><button class="lnk" onclick="go('stock')">See the stock {{arrow_right}}</button></div>
      <div class="stk"><b>${s.in_stock || 0}</b><span>${tx("phones")}<small>${tx("purchase value")} ${money(s.stock_value_tnd)} TND</small></span></div>
      <div class="split" role="img" aria-label="${tx("By type")}">${[["var(--ac)", n[0]], ["color-mix(in oklab, var(--ac) 45%, var(--card))", n[1]], ["var(--warn)", n[2]]].map(([c, v]) => v ? `<i style="flex:${v / sum};background:${c}"></i>` : "").join("")}</div>
      <div class="legend">${[["tunisien", "Tunisien", "var(--ac)", n[0]], ["parallele", "Parallèle", "color-mix(in oklab, var(--ac) 45%, var(--card))", n[1]], ["repaired", "Repaired", "var(--warn)", n[2]]].map(([k, l, c, v]) => `<button type="button" onclick="L.stock.cat='${k}';L.stock.page=1;go('stock')"><i style="background:${c}"></i>${tx(l)} ${v}</button>`).join("")}</div>
      ${rows.length ? `<ul class="brands">${rows.map(([b, v]) => `<li><span>${esc(b)}</span><i><b style="width:${v / mx * 100}%"></b></i><em>${v}</em></li>`).join("")}</ul>` : ""}
      ${slow ? `<button type="button" class="slow" onclick="go('tools')">{{clock}} ${slow} ${tx(slow > 1 ? "phones in stock for more than 30 days" : "phone in stock for more than 30 days")}</button>` : ""}`; }).catch(e => toast(e.message));
  dashSales();
  api("/sales?page_size=5").then(sl => { if (page !== "dash" || !$("dlast")) return;
    $("dlast").innerHTML = `<div class="card-h"><h3>Latest sales</h3><button class="lnk" onclick="go('sold')">View all {{arrow_right}}</button></div>
      ${sl.items.length ? `<ul class="last">${sl.items.slice(0, 5).map(d => { const z = d.sale || {}; return `<li><span class="lm">${devLine(d)}<small dir="auto">${esc(z.client_name || "—")}</small></span><span class="lp"><b>${z.sale_price == null ? "—" : money3(z.sale_price)}</b><small>${dShort(z.sale_date)}</small></span></li>`; }).join("")}</ul>`
        : `<div class="empty">{{receipt}}<b>No sales yet</b><small>${tx("Your sales will show here.")}</small><button class="pill" onclick="go('sell')">{{banknote}} Sell a phone</button></div>`}`; }).catch(() => {}); }
async function dashSales() { const e = $("dsales"); if (!e) return; const [a0, b0] = periodRange(DP); let pr; try { pr = await api(`/dashboard/period?date_from=${a0}&date_to=${b0}`); } catch (er) { return toast(er.message); } if (page !== "dash" || !$("dsales")) return;
  const days = periodSeries(pr, DP), mx = Math.max(1, ...days.map(d => d.v)), every = Math.ceil(days.length / 14), last = days.length - 1;
  $("dsales").innerHTML = `<div class="card-h"><h3>Sales</h3><div class="period" role="group" aria-label="Period">${PERIODS.filter(p => p[0] !== "today").map(([k, l]) => `<button type="button" class="${k === DP ? "on" : ""}" aria-pressed="${k === DP}" onclick="setPeriod('${k}')">${l}</button>`).join("")}</div></div>
    <div class="sumline"><span><small>Revenue</small><b>${money(pr.revenue_tnd)} TND</b></span><span><small>Margin</small><b>${money(pr.gross_margin_tnd)} TND</b></span><span><small>Sold</small><b>${pr.sales_count ?? pr.count ?? "—"}</b></span></div>
    <div class="bars" style="--n:${days.length}">${days.map((d, i) => `<i class="${d.v ? i === last ? "hi" : "" : "zero"}" style="height:${d.v ? Math.max(3, d.v / mx * 100) : 0}%" title="${esc(d.l)} : ${money(d.v)} TND"></i>`).join("")}</div>
    <div class="axis" style="--n:${days.length}">${days.map((d, i) => `<span>${i % every && i !== last ? "" : esc(d.l)}</span>`).join("")}</div>`; }
// counter search: phones (in stock or sold) and repairs; Enter on a full IMEI opens the phone
let DQT;
function dqType() { clearTimeout(DQT); DQT = setTimeout(dqRun, 220); }
async function dqRun() { const inp = $("dq"), box = $("dsug"); if (!inp || !box) return; const q = inp.value.trim(); if (q.length < 2 || !/^[\w .+\/-]{1,40}$/.test(q)) return dqClose();
  try { const [d, r] = await Promise.all([api("/devices?page_size=6&q=" + encodeURIComponent(q)), navOn("repairs") ? api("/repairs?page_size=3&q=" + encodeURIComponent(q)).catch(() => ({ items: [] })) : { items: [] }]); if (inp.value.trim() !== q) return;
    const it = d.items.map(x => `<button type="button" class="sugi" role="option" onmousedown="event.preventDefault()" onclick="quickOpen('${esc(x.imei1 || x.serial_number || "")}','${x.status}','${x.id}')">${devLine(x)}<small>${esc(x.imei1 || x.serial_number || "")} · ${tx(x.status === "sold" ? "Sold" : x.status === "in_stock" ? "In stock" : x.status || "")}</small></button>`)
      .concat(r.items.map(x => `<button type="button" class="sugi" role="option" onmousedown="event.preventDefault()" onclick="RP.q='${esc(q)}';RP.page=1;RP.status='';go('repairs')">{{wrench}} ${esc(x.owner_name || "—")}<small>${esc(x.model || "")} · ${tx(RS[x.status] || "")}</small></button>`));
    box.innerHTML = it.join("") || `<p class="sug-none">${tx("Nothing found")}</p>`; box.hidden = false; inp.setAttribute("aria-expanded", "true"); } catch {} }
function dqKey(e) { const box = $("dsug"), it = box ? [...box.querySelectorAll(".sugi")] : [], i = it.indexOf(document.activeElement);
  if (e.key === "Enter") { e.preventDefault(); if (it[0]) it[0].click(); else dqRun(); } if (e.key === "ArrowDown" && it[0]) { e.preventDefault(); (it[i + 1] || it[0]).focus(); } if (e.key === "Escape") dqClose(); }
function dqClose() { const b = $("dsug"), i = $("dq"); if (b) b.hidden = true; if (i) i.setAttribute("aria-expanded", "false"); }
// 359,000 (3 decimals, comma) and 17/12 · 11:05, as on the receipts
const money3 = n => Number(n || 0).toLocaleString("fr-FR", { minimumFractionDigits: 3, maximumFractionDigits: 3 }).replace(/\s/g, " ");
const dDay = s => s ? new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", year: "numeric", timeZone: "Africa/Tunis" }) : "—";
const dShort = s => s ? new Date(s).toLocaleDateString("fr-FR", { day: "2-digit", month: "2-digit", timeZone: "Africa/Tunis" }) + " · " + new Date(s).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit", timeZone: "Africa/Tunis" }) : "—";
// ---------- lists (stock + sold) ----------
// filters start empty: after a refresh, and every time you leave a page (see go)
const L0 = { stock: { page: 1, q: "", cat: "", brand: "", supplier: "", saj: "", from: "", to: "", ram: "", rom: "" }, sold: { page: 1, q: "", cat: "", brand: "", seller: "", from: "", to: "", noprice: false, ram: "", rom: "" }, tasjil: { page: 1, q: "", f: "a_verifier", cat: "", brand: "", supplier: "" } };
const L = JSON.parse(JSON.stringify(L0)), ROWS = {};
try { for (const k of ["stock", "sold", "tasjil"]) localStorage.removeItem("L_" + k); } catch {}   // filters saved by older versions
function resetF(kind) { if (L0[kind]) Object.assign(L[kind], JSON.parse(JSON.stringify(L0[kind]))); else if (L[kind] && FSPEC[kind]) { for (const k of FSPEC[kind].flatMap(f => FKEYS[f])) L[kind][k] = ""; L[kind].page = 1; L[kind].q = ""; } }
// ---------- filters: one "Filters" button opens a panel with every filter of the page ----------
let FOPEN = false;
// which filters each list has; the values live in L[kind] and are kept between visits
const FSPEC = { stock: ["cat", "brand", "ram", "rom", "supplier", "saj", "dates"], sold: ["cat", "brand", "ram", "rom", "seller", "dates", "noprice"], tasjil: ["cat", "brand", "supplier"], repairs: ["dates"] };
const FKEYS = { noprice: ["noprice"], cat: ["cat"], brand: ["brand"], supplier: ["supplier"], seller: ["seller"], saj: ["saj"], dates: ["from", "to"], ram: ["ram"], rom: ["rom"], regime: ["regime"] };
const RAMS = [2, 3, 4, 6, 8, 12, 16], ROMS = [32, 64, 128, 256, 512];
const FSEL = { brand: ["Brand", "All brands"], supplier: ["Supplier", "All suppliers"], seller: ["Seller", "All sellers"] };
const DLABEL = { stock: "Purchase date", sold: "Sale date", repairs: "Received" };
const FRELOAD = { stock: () => load("stock"), sold: () => load("sold"), tasjil: () => tjLoad(), repairs: () => loadRepairs() };
const nFilters = kind => (FSPEC[kind] || []).flatMap(f => FKEYS[f]).filter(k => L[kind][k]).length;
// type chips (All / Tunisien / Parallèle / Repaired) sit above the list; the "Filters" button counts the other filters
const CHIPS = new Set(["stock", "sold"]);
const fTypes = kind => [["", "All kinds"], ["tunisien", "Tunisien"], ["parallele", "Parallèle"]].concat(kind === "stock" ? [["repaired", "Repaired"]] : []);
const INL = { stock: ["cat", "brand", "ram", "rom", "saj"], sold: ["cat", "brand", "ram", "rom"] };
const inl = (kind, f) => (INL[kind] || []).includes(f);
function fInline(kind) { const st = L[kind], on = f => st[f] ? "on" : "";
  const sel = (f, label, opts) => `<label class="sel ${on(f)}"><span>${tx(label)} :</span><select ${f === "brand" ? 'id="f_brand"' : ""} aria-label="${label}" onchange="setF('${kind}','${f}',this.value)">${opts}</select></label>`;
  const op = (v, l, cur) => `<option value="${v}" ${String(cur || "") === String(v) ? "selected" : ""}>${l}</option>`;
  const part = { cat: () => `<div class="seg">${fTypes(kind).map(([c, l]) => `<button type="button" class="pill ${(st.cat || "") === c ? "on" : "g"}" aria-pressed="${(st.cat || "") === c}" onclick="setF('${kind}','cat','${c}')">${l}</button>`).join("")}</div>`,
    brand: () => sel("brand", "Brand", `<option value="">${FSEL.brand[1]}</option>${st.brand ? `<option value="${esc(st.brand)}" selected>${esc(st.brand)}</option>` : ""}`),
    ram: () => sel("ram", "RAM", op("", "RAM", st.ram) + RAMS.map(v => op(v, v + " Go", st.ram)).join("")),
    rom: () => sel("rom", "ROM", op("", "ROM", st.rom) + ROMS.map(v => op(v, v + " Go", st.rom)).join("")),
    saj: () => sel("saj", "Sajalni", [["", "Sajalni"], ["a_verifier", "To check"], ["autorise", "Authorised"], ["non_autorise", "Not authorised"]].map(([v, l]) => op(v, l, st.saj)).join("")) };
  return INL[kind].map(f => part[f]()).join(""); }
const fChips = kind => fTypes(kind).map(([c, l]) => `<button type="button" class="chipb ${(L[kind].cat || "") === c ? "on" : ""}" aria-pressed="${(L[kind].cat || "") === c}" onclick="setF('${kind}','cat','${c}')">${l}</button>`).join("");
const nBtn = kind => (FSPEC[kind] || []).filter(f => !inl(kind, f)).flatMap(f => FKEYS[f]).filter(k => L[kind][k]).length;
const fButton = kind => { const n = nBtn(kind); return `<button type="button" class="pill g fbtn${n ? " act" : ""}" id="fbtn" aria-expanded="${FOPEN}" aria-controls="fpanel" onclick="toggleFilters()">{{filter}}<span>${INL[kind] ? tx("More") : tx("Filters")}</span><b class="fcount" id="fcnt">${n || ""}</b></button>`; };
const fPanel = kind => `<div class="fpanel" id="fpanel" ${FOPEN ? "" : "hidden"}>${fFields(kind)}</div>`;
function fFields(kind) { const st = L[kind], n = nFilters(kind);
  const types = [["", "All types"], ["tunisien", "Tunisien"], ["parallele", "Parallèle"]].concat(kind === "stock" ? [["repaired", "{{wrench}} Repaired"]] : []);
  const part = {
    cat: () => `<div class="fgrp wide"><span>Type</span><div class="seg">${types.map(([c, l]) => `<button type="button" class="pill ${(st.cat || "") === c ? "on" : "g"}" onclick="setF('${kind}','cat','${c}')">${l}</button>`).join("")}</div></div>`,
    saj: () => `<div class="fgrp"><span>Sajalni</span><select aria-label="Sajalni" onchange="setF('${kind}','saj',this.value)">${[["", "All statuses"], ["a_verifier", "To check"], ["autorise", "Authorised"], ["non_autorise", "Not authorised"]].map(([k, l]) => `<option value="${k}" ${(st.saj || "") === k ? "selected" : ""}>${l}</option>`).join("")}</select></div>`,
    ram: () => `<div class="fgrp sm"><span>RAM</span><select aria-label="RAM" onchange="setF('${kind}','ram',this.value)"><option value="">${tx("All")}</option>${RAMS.map(v => `<option value="${v}" ${String(st.ram) === String(v) ? "selected" : ""}>${v} Go</option>`).join("")}</select></div>`,
    rom: () => `<div class="fgrp sm"><span>ROM</span><select aria-label="ROM" onchange="setF('${kind}','rom',this.value)"><option value="">${tx("All")}</option>${ROMS.map(v => `<option value="${v}" ${String(st.rom) === String(v) ? "selected" : ""}>${v} Go</option>`).join("")}</select></div>`,
    regime: () => kind !== "billing" || BL.kind !== "facture" ? "" : `<div class="fgrp"><span>Invoice type</span><select aria-label="Invoice type" onchange="setF('${kind}','regime',this.value)">${[["", "All invoices"], ["normale", "Normal"], ["declaree", "Declared"]].map(([k, l]) => `<option value="${k}" ${(st.regime || "") === k ? "selected" : ""}>${tx(l)}</option>`).join("")}</select></div>`,
    noprice: () => `<div class="fgrp"><span>Price</span><label class="chk"><input type="checkbox" ${st.noprice ? "checked" : ""} onchange="setF('${kind}','noprice',this.checked)"><span>Only sales without a price</span></label></div>`,
    dates: () => `<div class="fgrp dgrp"><span>${DLABEL[kind]}</span><div class="fdates"><input type="date" aria-label="From date" title="From" value="${st.from || ""}" onchange="setF('${kind}','from',this.value)"><input type="date" aria-label="To date" title="To" value="${st.to || ""}" onchange="setF('${kind}','to',this.value)"></div></div>` };
  for (const f of Object.keys(FSEL)) part[f] = () => `<div class="fgrp"><span>${FSEL[f][0]}</span><select id="f_${f}" aria-label="${FSEL[f][0]}" onchange="setF('${kind}','${f}',this.value)"><option value="">${FSEL[f][1]}</option>${st[f] ? `<option value="${esc(st[f])}" selected>${esc(st[f])}</option>` : ""}</select></div>`;
  return FSPEC[kind].filter(f => (f !== "supplier" || FEAT.suppliers) && !inl(kind, f)).map(f => part[f]()).join("") + `<div class="fact"><button type="button" class="pill g" id="fclr" ${n ? "" : "disabled"} onclick="clearF('${kind}')">{{x}} Clear filters</button></div>`; }
function toggleFilters() { FOPEN = !FOPEN; const p = $("fpanel"), b = $("fbtn"); if (p) p.hidden = !FOPEN; if (b) b.setAttribute("aria-expanded", FOPEN); }
function setF(kind, k, v) { L[kind][k] = v; L[kind].page = 1; if (k === "cat" || inl(kind, k)) { const p = $("fpanel"), c = $("finl"); if (p) p.innerHTML = fFields(kind); if (c) c.innerHTML = fInline(kind); } updF(kind); FRELOAD[kind](); }
function clearF(kind) { for (const k of FSPEC[kind].flatMap(f => FKEYS[f])) L[kind][k] = ""; L[kind].page = 1; const p = $("fpanel"), c = $("finl"); if (p) p.innerHTML = fFields(kind); if (c) c.innerHTML = fInline(kind); updF(kind); FRELOAD[kind](); }
function updF(kind) { const n = nBtn(kind), b = $("fbtn"), c = $("fcnt"), x = $("fclr"); if (b) b.classList.toggle("act", !!n); if (c) c.textContent = n || ""; if (x) x.disabled = !n; }
// lists of names (models, suppliers, sellers) come from the database with their count, so every new name shows up by itself
async function fillOpts(kind) { const st = L[kind], cat = st.cat && st.cat !== "repaired" ? "&category=" + st.cat : "", status = kind === "sold" ? "sold" : "in_stock";
  await Promise.all(FSPEC[kind].filter(f => FSEL[f]).map(async f => { try {
    const r = await api(f === "seller" ? "/sales/sellers" : `/devices/values?field=${f}&status=${status}${cat}`), m = Array.isArray(r) ? r : [], sel = $("f_" + f); if (!sel) return;
    const same = f === "model" ? (a, b) => mkey(a) === mkey(b) : (a, b) => a.toLowerCase() === b.toLowerCase(); let found = false;
    const opts = m.map(x => { const on = !!st[f] && same(x.value, st[f]); if (on) { found = true; if (st[f] !== x.value) { st[f] = x.value; updF(kind); } } return `<option value="${esc(x.value)}" ${on ? "selected" : ""}>${esc(x.label === "no_brand" ? tx("No brand") : x.value)} (${x.count})</option>`; });
    if (st[f] && !found) opts.unshift(`<option value="${esc(st[f])}" selected>${esc(st[f])} (0)</option>`);   // chosen name has no phone left with these filters
    sel.innerHTML = `<option value="">${inl(kind, f) ? tx(FSEL[f][0]) : `${FSEL[f][1]} (${m.length})`}</option>` + opts.join("");
  } catch (e) { toast(e.message); } })); }
function list(kind) { const st = L[kind], sold = kind === "sold";
  const tp = $("topx"); if (tp) tp.innerHTML = sold ? "" : `<button class="pill" onclick="go('add')">{{plus}} Add phone</button>`;
  $("v").innerHTML = `<div class="card lst"><div class="bar tools"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search IMEI, S/N, model…" value="${esc(st.q)}" oninput="clearTimeout(window.tq);window.tq=setTimeout(()=>{L.${kind}.q=this.value;L.${kind}.page=1;load('${kind}')},250)"></div>
  <div class="finl" id="finl">${fInline(kind)}</div>${fButton(kind)}</div>${fPanel(kind)}
  <div class="scroll"><table class="tbl"><thead><tr><th>Phone</th><th>IMEI / S/N</th><th>Type · supplier</th><th>Sajalni</th><th class="r">${sold ? "Sale" : "Price"}</th><th></th></tr></thead><tbody id="tb"><tr><td colspan="6">…</td></tr></tbody></table></div><div class="pager" id="pg"></div></div>`;
  load(kind); }
// ---------- page numbers (‹ 1 2 3 … 11 ›) + phones per page, on every list ----------
const PG = {}, SIZES = [10, 20, 30, 40, 50, 100];
const psize = k => { const d = SIZES.includes(+DEF.page_size) ? +DEF.page_size : 20; try { const v = +localStorage.getItem("PS_" + k); return SIZES.includes(v) ? v : d; } catch { return d; } };
const pageList = (cur, n) => n <= 7 ? [...Array(n)].map((_, i) => i + 1) : cur <= 4 ? [1, 2, 3, 4, 5, 0, n] : cur >= n - 3 ? [1, 0, n - 4, n - 3, n - 2, n - 1, n] : [1, 0, cur - 1, cur, cur + 1, 0, n];
function pager(k, st, total, run) { PG[k] = { st, run }; const size = psize(k), pages = Math.max(1, Math.ceil(total / size)), cur = st.page, a = total ? (cur - 1) * size + 1 : 0, b = Math.min(total, cur * size);
  const nb = (n, label, icon) => `<button type="button" class="pg" aria-label="${label}" title="${label}" ${n < 1 || n > pages ? "disabled" : ""} onclick="pgGo('${k}',${n})">${icon}</button>`;
  return `<span class="pg-info">${a}–${b} / ${total}</span><nav class="pg-nums" aria-label="Pages">${nb(cur - 1, "Previous page", "{{chev_left}}")}${pageList(cur, pages).map(n => n ? `<button type="button" class="pg ${n === cur ? "on" : ""}" ${n === cur ? 'aria-current="page"' : ""} onclick="pgGo('${k}',${n})">${n}</button>` : '<span class="pg-gap">…</span>').join("")}${nb(cur + 1, "Next page", "{{chev_right}}")}</nav>
  <label class="pg-size"><span>Per page</span><select aria-label="Phones per page" onchange="pgSize('${k}',this.value)">${SIZES.map(n => `<option value="${n}" ${n === size ? "selected" : ""}>${n}</option>`).join("")}</select></label>`; }
function pgGo(k, n) { const p = PG[k]; if (!p) return; p.st.page = n; p.run(); const t = document.querySelector("#v .card"); if (t && t.getBoundingClientRect && t.getBoundingClientRect().top < 0) window.scrollTo({ top: 0, behavior: "smooth" }); }
function pgSize(k, v) { try { localStorage.setItem("PS_" + k, v); } catch {} const p = PG[k]; if (!p) return; p.st.page = 1; p.run(); }
async function load(kind) { if (page === "tools") return tlLoad(); const st = L[kind], sold = kind === "sold", size = psize(kind), p = new URLSearchParams({ page: st.page, page_size: size });
  if (!sold) { p.set("status", "in_stock"); if (st.cat === "repaired") p.set("is_repair", "true"); else if (st.cat) p.set("category", st.cat); }
  fillOpts(kind);   // name lists + counts follow every change (add / edit / delete / sell)
  if (sold && st.cat) p.set("category", st.cat); if (st.brand) p.set("brand", st.brand); if (st.ram) p.set("ram", st.ram); if (st.rom) p.set("rom", st.rom); if (!sold && st.supplier) p.set("supplier", st.supplier); if (!sold && st.saj) p.set("sajalni", st.saj); if (sold && st.seller) p.set("seller", st.seller); if (sold && st.noprice) p.set("no_price", "true"); if (st.q) p.set("q", st.q); if (st.from) p.set("date_from", st.from); if (st.to) p.set("date_to", st.to);
  try { const r = await api((sold ? "/sales?" : "/devices?") + p), pages = Math.max(1, Math.ceil(r.total / size)); if (st.page > pages) { st.page = pages; return load(kind); }
    ROWS[kind] = r.items; $("tb").innerHTML = r.items.map((x, i) => row(x, i, kind)).join("") || `<tr><td colspan="6">${nFilters(kind) || st.q ? emptyBox("search", "No phone matches", "Change the search or the filters.", `<button class="pill g" onclick="L.${kind}.q='';clearF('${kind}')">{{x}} ${tx("Clear the search and filters")}</button>`)
      : sold ? emptyBox("receipt", "No sale yet", "Every phone you sell shows here, with its invoice and warranty.", `<button class="pill" onclick="go('sell')">{{banknote}} ${tx("Sell a phone")}</button>`)
      : emptyBox("box", "No phone in stock", "Add your phones: scan the IMEI, the rest is filled in for known models.", `<button class="pill" onclick="go('add')">{{plus}} ${tx("Add phone")}</button>`)}</td></tr>`;
    if (PANEL_NEXT) { const j = r.items.findIndex(x => x.id === PANEL_NEXT); PANEL_NEXT = null; if (j >= 0) openPanel(kind, j); }
    else if (PANEL && PANEL.kind === kind) { const j = r.items.findIndex(x => x.id === PANEL.id); j >= 0 ? openPanel(kind, j) : closePanel(); }
    $("pg").innerHTML = pager(kind, st, r.total, () => load(kind)); if (page === kind) { const base = `${r.total} ${tx("phones")}`; if (kind === "stock" && !nFilters(kind) && !st.q) api("/dashboard/summary").then(x => { if (page === "stock") subTitle(`${base} · ${tx("value")} ${money(x.stock_value_tnd)} TND`); }).catch(() => subTitle(base)); else subTitle(base); }
  } catch (e) { toast(e.message); } }
function row(x, i, kind) { const s = x.sale || {}, rep = !!x.is_repair, sold = kind === "sold";
  const mline = `<small class="m-only">${[CAT[x.category], x.brand].filter(Boolean).map(esc).join(" · ")}</small>`;
  const c1 = sold ? `${devLine(x)}${mline}<br><small>${fdate(s.sale_date)}${s.client_name ? " · {{user}} " + esc(s.client_name) : ""}</small>` : `${devLine(x)}${mline}${rep && x.owner_name ? `<br><small>{{user}} ${esc(x.owner_name)}</small>` : ""}${x.days ? `<br><small class="tl-days">${x.days} days in stock</small>` : ""}${x.status && x.status !== "in_stock" && x.status_reason ? `<br><small>${esc(x.status_reason)}</small>` : ""}`;
  const c5 = sold ? s.sale_price == null ? `<button class="pill w addp" onclick="editSale(${i})">{{plus}} Add the price</button>` : `<b class="pr">${fmt(s.sale_price)}</b><br><small>Margin: ${s.sale_price != null && x.purchase_price != null ? fmt(s.sale_price - x.purchase_price) : "—"}</small>` : `<b class="pr">${fmt(x.expected_sale_price)}</b><br><small>Buy: ${fmt(x.purchase_price)}</small>`;
  const acts = (sold ? `<button class="pill w" title="Invoice" onclick="receipt(${i})">{{receipt}} Invoice</button>`
    : x.status && x.status !== "in_stock" ? "" : `<button class="pill w" onclick="go('sell','${esc(x.imei1 || x.serial_number || "")}')">{{banknote}} Sell</button>`) + `<button class="ico" title="Details" aria-label="Details" onclick="openPanel('${kind}',${i})">{{chev_right}}</button>`;
  return `<tr class="clk" tabindex="0" onclick="openPanel('${kind}',${i})" onkeydown="if(event.key==='Enter'&&event.target===this)openPanel('${kind}',${i})"><td>${c1}</td><td><code>${esc(x.imei1 || "—")}</code><br><small>S/N ${esc(x.serial_number || "—")}</small></td><td><b class="t-${x.category}">${CAT[x.category]}</b><br><small>${rep ? "{{wrench}} Repaired" : esc(x.supplier_name || "—")}</small></td><td>${rep ? "<small>—</small>" : badge(x.sajalni_status || (x.category === "parallele" ? "a_verifier" : null))}</td><td class="r">${c5}</td><td><div class="acts" onclick="event.stopPropagation()">${acts}</div></td></tr>`; }
const readDev = i => { const x = ROWS.stock[i]; modal(`<h3>${esc(x.model || "—")}</h3><dl>${[["Owner", x.owner_name], ["Color", x.color], ["RAM / ROM", (x.ram || "—") + " / " + (x.rom || "—") + " GB"], ["IMEI 2", x.imei2], ["S/N", x.serial_number], ["Supplier", x.supplier_name], ["Purchase", fmt(x.purchase_price)], ["Expected", fmt(x.expected_sale_price)], ["Sajalni", SAJ[x.sajalni_status]], ["Notes", x.notes]].filter(([k, v]) => k !== "Owner" || v).map(([k, v]) => `<dt>${k}</dt><dd>${esc(v || "—")}</dd>`).join("")}</dl><div class="acts"><button class="pill g" onclick="closeModal();statusForm('${x.id}')">{{sliders}} Status</button><button class="pill g" onclick="closeModal();delDev(${i})">{{trash}} Delete</button><button class="pill" onclick="closeModal()">Close</button></div>`); };
const editDev = i => { modal(`<h3>Edit phone</h3>${formHtml(ROWS.stock[i])}`); toggleRepair(); fillBrands(); };
async function delDev(i) { const x = ROWS.stock[i], tr = $("tb") && $("tb").children[i]; closePanel();
  undoable(`${x.model || x.imei1 || tx("Phone")} ${tx("removed from the stock")}`, async () => { await api("/devices/" + x.id, { method: "DELETE", keepalive: true }); if (page === "stock") load("stock"); }, hideTr(tr)); }
// edit the Sajalni status of a SOLD phone (only this field)
const editSaj = i => { const x = ROWS.sold[i]; modal(`<h3>{{shield}} ${esc(x.model || "—")}</h3><small>Sajalni status</small><select id="ss"><option value="">To check</option>${Object.entries(SAJ).map(([k, v]) => `<option value="${k}" ${sj(x.sajalni_status) === k ? "selected" : ""}>${v}</option>`).join("")}</select><button class="pill" onclick="saveSaj('${x.id}')">Save</button>`); };
async function saveSaj(id) { try { await api(`/devices/${id}/sajalni`, { method: "PATCH", body: JSON.stringify({ sajalni_status: $("ss").value || null }) }); closeModal(); toast("Saved", true); load("sold"); } catch (e) { toast(e.message); } }


// ---------- detail panel (right side; a sheet from the bottom on a phone): everything about one phone and all its actions ----------
let PANEL = null, PANEL_NEXT = null;
function openPanel(kind, i) { const x = (ROWS[kind] || [])[i]; if (!x) return; PANEL = { kind, i, id: x.id }; const sold = kind === "sold", s = x.sale || {}, rep = !!x.is_repair;
  document.querySelectorAll("#tb tr").forEach((t, j) => t.classList.toggle("picked", j === i));
  const dl = rows => `<dl>${rows.filter(r => r).map(([k, v]) => `<dt>${tx(k)}</dt><dd>${v}</dd>`).join("")}</dl>`, e = v => esc(v == null || v === "" ? "—" : v);
  const days = x.purchase_date ? Math.floor((Date.now() - new Date(x.purchase_date)) / 864e5) : null, buy = x.purchase_price, exp = sold ? s.sale_price : x.expected_sale_price;
  const mg = buy != null && exp != null ? exp - buy : null, pct = mg != null && exp ? Math.round(mg / exp * 100) : null, blocked = !sold && !rep && sj(x.sajalni_status) === "non_autorise";
  const acts = sold ? `<button class="pill" onclick="receipt(${i})">{{receipt}} Invoice</button><button class="pill g" onclick="closePanel();editSale(${i})">{{pencil}} Edit the sale</button><button class="pill g" onclick="closePanel();editSaj(${i})">{{shield}} Sajalni</button><button class="pill g danger" onclick="closePanel();cancelSale(${i})">{{undo}} Cancel the sale</button>`
    : `${x.status && x.status !== "in_stock" ? "" : `<button class="pill" onclick="closePanel();go('sell','${esc(x.imei1 || x.serial_number || "")}')">{{banknote}} Sell</button>`}<button class="pill g" onclick="closePanel();editDev(${i})">{{pencil}} Edit</button><button class="pill g" onclick="closePanel();statusForm('${x.id}')">{{sliders}} Status</button><button class="pill g danger" title="${tx("Delete")}" aria-label="${tx("Delete")}" onclick="delDev(${i})">{{trash}}</button>`;
  const html = `<div class="dr-h"><div><h2>${devLine(x)}</h2><div class="dr-sub">${[x.brand, CAT[x.category], rep ? tx("Repaired") : ""].filter(Boolean).map(esc).join(" · ")} ${rep ? "" : badge(x.sajalni_status || (x.category === "parallele" ? "a_verifier" : null))}</div></div><button class="ico dr-x" aria-label="${tx("Close")}" onclick="closePanel()">{{x}}</button></div>
    <div class="dr-acts">${acts}</div>
    ${blocked ? `<div class="dr-warn">{{shield}}<span>${tx("Not authorised on Sajalni: do not sell before a new check.")}</span><button class="lnk" onclick="closePanel();L.tasjil.f='non_autorise';L.tasjil.page=1;go('tasjil')">${tx("Check")}</button></div>` : ""}
    ${dl([["IMEI 1", `<code>${e(x.imei1)}</code>`], ["IMEI 2", `<code>${e(x.imei2)}</code>`], ["Serial number", `<code>${e(x.serial_number)}</code>`], rep && ["Owner", e(x.owner_name)], x.color && ["Color", e(x.color)]])}
    <h3>${tx("Purchase")}</h3>${dl([!rep && ["Supplier", `${e(x.supplier_name)}${x.supplier_phone ? ` · <a href="tel:${esc(String(x.supplier_phone).replace(/[^\d+]/g, ""))}">${esc(x.supplier_phone)}</a>` : ""}`], ["Purchase date", x.purchase_date ? `${dDay(x.purchase_date)}${days != null && !sold ? ` · ${days} ${tx("days in stock")}` : ""}` : "—"], ["Purchase price", fmt(buy)]])}
    <h3>${tx(sold ? "Sale" : "Expected sale")}</h3>${dl([sold && ["Date", dShort(s.sale_date)], sold && ["Client", e(s.client_name)], ["Sale price", `<b>${fmt(exp)}</b>`], ["Margin", mg == null ? "—" : `<span class="${mg >= 0 ? "ok" : "bad"}">${mg >= 0 ? "+" : "−"} ${fmt(Math.abs(mg))}${pct != null ? ` (${pct} %)` : ""}</span>`], sold && (s.seller_name || s.seller) && ["Seller", e(s.seller_name || s.seller)]])}
    ${x.notes ? `<h3>${tx("Notes")}</h3><p class="dr-notes">${esc(x.notes)}</p>` : ""}
    <h3>${tx("History")}</h3><ul class="dr-hist" id="phist"><li class="mut">…</li></ul>`;
  let d = $("panel"); if (!d) { d = document.createElement("aside"); d.id = "panel"; d.className = "drawer"; d.setAttribute("role", "dialog"); d.setAttribute("aria-modal", "false"); document.body.appendChild(d);
    const sc = document.createElement("div"); sc.id = "pscrim"; sc.className = "pscrim"; sc.onclick = closePanel; document.body.appendChild(sc); }
  d.setAttribute("aria-label", x.model || tx("Phone")); d.innerHTML = html; requestAnimationFrame(() => { d.classList.add("in"); $("pscrim").classList.add("in"); });
  api(`/devices/${x.id}/history`).then(h => { const u = $("phist"); if (!u || !PANEL || PANEL.id !== x.id) return; u.innerHTML = (h || []).slice(0, 12).map(z => `<li><b>${dShort(z.at)}</b> ${esc(z.text)}</li>`).join("") || `<li class="mut">${tx("No history yet")}</li>`; }).catch(() => { const u = $("phist"); if (u) u.innerHTML = ""; }); }
function closePanel() { const d = $("panel"), sc = $("pscrim"); PANEL = null; document.querySelectorAll("#tb tr.picked").forEach(t => t.classList.remove("picked")); if (d) d.remove(); if (sc) sc.remove(); }
document.addEventListener("keydown", e => { if (e.key === "Escape" && PANEL && !document.querySelector(".ov")) closePanel(); });
// ---------- "Undo" instead of "Are you sure?": the change waits a few seconds, one click cancels it ----------
const PEND = new Set();
function undoable(label, run, restore) { const t = { done: false }; PEND.add(t); let w = $("undos"); if (!w) { w = document.createElement("div"); w.id = "undos"; w.className = "undos"; w.setAttribute("aria-live", "polite"); document.body.appendChild(w); }
  const el = document.createElement("div"); el.className = "utoast"; el.innerHTML = `<span></span><button type="button">{{undo}} ${tx("Undo")}</button><i></i>`; el.querySelector("span").textContent = label; w.appendChild(el);
  const end = () => { t.done = true; PEND.delete(t); clearTimeout(t.timer); el.remove(); };
  t.fire = async () => { if (t.done) return; end(); try { await run(); } catch (e) { toast(e.message); if (restore) restore(); } };
  el.querySelector("button").onclick = () => { if (t.done) return; end(); if (restore) restore(); toast(tx("Undone"), true); };
  t.timer = setTimeout(t.fire, 6000); }
addEventListener("pagehide", () => PEND.forEach(t => t.fire()));   // leaving the page: the waiting changes are sent now (keepalive)
const trOf = s => { const b = document.querySelector(`[onclick*="${s}"]`); return b ? b.closest("tr, li, .pl-pay, .row") : null; };
const hideTr = t => { if (t) t.hidden = true; return () => { if (t) t.hidden = false; }; };
const emptyBox = (icon, title, sub, btn = "") => `<div class="empty">{{${icon}}}<b>${tx(title)}</b><small>${tx(sub)}</small>${btn}</div>`;
// ---------- add / edit phone (with "Repaired phone" option) ----------
function formHtml(d = {}) { const rep = !!d.is_repair, v = k => esc(d[k] ?? ""), opt = (a, sel) => a.map(x => `<option value="${x}" ${sel == x ? "selected" : ""}>${x} GB</option>`).join("");
  const fld = (k, ph, sc) => `<div class="row"><input id="${k}" placeholder="${ph}" value="${v(k)}" ${/imei/.test(k) ? 'inputmode="numeric"' : ""}>${sc ? `<button type="button" class="ico" onclick="scan('${k}')">{{camera}}</button>` : ""}</div>`;
  return `<form class="grid2" onsubmit="saveForm(event,'${d.id || ""}')" onkeydown="if(/imei|serial/.test(event.target.id))scanEnter(event)">
  <label class="full chk"><input type="checkbox" id="is_repair" ${rep ? "checked" : ""} onchange="toggleRepair()"> Repaired phone (owner never collected it, it will be sold)</label>
  <div class="full" id="ownw" style="display:${rep ? "block" : "none"}"><input id="owner_name" placeholder="Owner name" value="${v("owner_name")}"></div>
  <small class="full mut" id="rh" style="display:none">IMEI 1, IMEI 2 and Serial Number are optional for repaired phones.</small>
  <select class="full" id="category" onchange="catChange()"><option value="tunisien">Smartphone Tunisien</option><option value="parallele" ${d.category === "parallele" ? "selected" : ""}>Smartphone Parallèle</option></select>
  ${fld("imei1", "IMEI 1 (15 digits)", 1)}${fld("imei2", "IMEI 2 (optional)", 1)}<div class="full">${fld("serial_number", "Serial Number", 1)}</div>
  <div class="row"><select id="brand" aria-label="Brand" onchange="delete this.dataset.auto"><option value="">${tx("Brand")}…</option>${d.brand ? `<option value="${v("brand")}" selected>${v("brand")}</option>` : ""}</select><button type="button" class="ico" title="${tx("Manage brands")}" aria-label="${tx("Manage brands")}" onclick="closeModal(true);go('brands')">{{tag}}</button></div>
  <div><input id="model" placeholder="Model" value="${v("model")}" oninput="brandGuess();${d.id ? "" : "modelHint()"}" autocomplete="off"></div>
  <div class="full mhint" id="mhint" hidden></div>
  ${fld("supplier_name", "Supplier")}<div><input id="supplier_phone" inputmode="tel" maxlength="30" placeholder="Supplier phone" value="${v("supplier_phone")}"></div>
  <div class="row"><div><input id="color" list="colors" placeholder="Color (pick or type)" value="${v("color")}"><datalist id="colors">${COLORS.map(c => `<option value="${c}">`).join("")}</datalist></div><input type="color" title="Pick any color" onchange="$('color').value=this.value"></div>
  <div class="row eq"><select id="ram"><option value="">RAM</option>${opt([2, 3, 4, 6, 8, 12, 16], d.ram)}</select><select id="rom"><option value="">ROM</option>${opt([32, 64, 128, 256, 512], d.rom)}</select></div>
  <input id="purchase_price" type="number" step="0.001" placeholder="Purchase price TND" value="${v("purchase_price")}"><input id="expected_sale_price" type="number" step="0.001" placeholder="Expected sale TND" value="${v("expected_sale_price")}">
  <select class="full" id="sajalni_status" aria-label="Sajalni" ${d.id ? "" : 'data-new="1"'}><option value="">Sajalni: to check</option>${Object.entries(SAJ).map(([k, x]) => `<option value="${k}" ${(d.id ? sj(d.sajalni_status) : d.category === "parallele" ? "" : "autorise") === k ? "selected" : ""}>${x}</option>`).join("")}</select>
  <small class="full mut" id="sajh" hidden>{{lock}} <span>A Tunisian phone is always Autorisé</span></small>
  <textarea class="full" id="notes" placeholder="Notes">${v("notes")}</textarea>${d.id ? `<button class="pill full">Save</button>` : `<div class="full fbtns"><button class="pill g" name="again" value="1">{{plus}} Save and add another</button><button class="pill">Save</button></div><small class="full mut" id="againh">${tx("« Save and add another » keeps the model, supplier and prices: only the IMEI of the next phone is left to scan.")}</small>`}<div class="full" id="formerr"></div></form>`; }
function toggleRepair() { const r = $("is_repair").checked; $("ownw").style.display = r ? "block" : "none"; $("rh").style.display = r ? "block" : "none";
  for (const id of ["supplier_name", "supplier_phone", "sajalni_status"]) { const e = $(id); if (!e) continue; e.disabled = r; if (r) e.value = ""; } if (!r) catChange(); }
// new phone: a Tunisian phone is always "Autorisé" (locked); only a Parallèle phone gets its Sajalni status chosen
function catChange() { const c = $("category"), s = $("sajalni_status"); if (!c || !s || !s.dataset.new || $("is_repair").checked) return;
  const tn = c.value === "tunisien"; s.disabled = tn; if (tn) s.value = "autorise"; else if (s.dataset.locked) s.value = ""; s.dataset.locked = tn ? "1" : "";
  s.title = tn ? tx("A Tunisian phone is always Autorisé") : ""; const h = $("sajh"); if (h) h.hidden = !tn; }
function addPage() { $("v").innerHTML = `<div class="narrow-h"><h2>Add a phone</h2><small>Scan the barcode or type the IMEI, then fill in the details.</small></div><div class="card narrow">${formHtml()}</div>`; toggleRepair(); fillBrands(); }

// a model already in the database: offer to fill the form like the last phone of that model (brand, RAM/ROM, colour, supplier, prices)
let MHT, MH = null;
function modelHint() { clearTimeout(MHT); MHT = setTimeout(modelHintRun, 350); }
async function modelHintRun() { const m = $("model"), box = $("mhint"); if (!m || !box) return; const q = m.value.trim().replace(/\s+/g, " ");
  if (q.length < 3 || !/^[\w .+\/-]{1,40}$/.test(q)) { box.hidden = true; return; }
  try { const [all, inst] = await Promise.all([api("/devices?page_size=20&q=" + encodeURIComponent(q)), api("/devices?status=in_stock&page_size=100&q=" + encodeURIComponent(q))]); if (m.value.trim().replace(/\s+/g, " ") !== q) return;
    const same = x => (x.model || "").trim().replace(/\s+/g, " ").toLowerCase() === q.toLowerCase(), last = all.items.find(same), n = inst.items.filter(same).length;
    if (!last) { box.hidden = true; MH = null; return; } MH = last;
    box.innerHTML = `{{sparkle}}<div><b>${tx("Already known")} : ${n} ${esc(last.model)} ${tx("in stock")}</b><small>${tx("Last one added")} ${dDay(last.purchase_date || last.created_at)} : ${[last.brand, specs(last), last.color, last.supplier_name && `${tx("supplier")} ${last.supplier_name}`, last.purchase_price != null && `${tx("buy")} ${money3(last.purchase_price)}`, last.expected_sale_price != null && `${tx("sale")} ${money3(last.expected_sale_price)}`].filter(Boolean).map(esc).join(" · ")}</small></div><button type="button" class="pill sm" onclick="modelFill()">${tx("Use these details")}</button><button type="button" class="pill g sm" onclick="$('mhint').hidden=true">${tx("Ignore")}</button>`;
    box.hidden = false; } catch { box.hidden = true; } }
function modelFill() { const x = MH; if (!x) return; const set = (id, v) => { const e = $(id); if (!e || v == null || v === "" || e.disabled) return; if (e.tagName === "SELECT" && ![...e.options].some(o => o.value == v)) e.add(new Option(v, v)); e.value = v; e.classList.add("auto"); e.addEventListener("input", () => e.classList.remove("auto"), { once: true }); };
  set("brand", x.brand); if ($("brand")) delete $("brand").dataset.auto; set("ram", x.ram); set("rom", x.rom); set("color", x.color); set("supplier_name", x.supplier_name); set("supplier_phone", x.supplier_phone);
  set("purchase_price", x.purchase_price); set("expected_sale_price", x.expected_sale_price); $("mhint").hidden = true; const i = $("imei1"); if (i) i.focus(); toast(tx("Filled in like the last one: check and scan the IMEI"), true); }
// brands offered in the phone form (Marques page); the brand is guessed from the model until one is chosen
let BRANDS = null, ADDED = 0;
async function fillBrands() { const sel = $("brand"); if (!sel) return; const cur = sel.value; try { const r = await api("/brands"); BRANDS = Array.isArray(r) ? r : []; } catch { BRANDS = Array.isArray(BRANDS) ? BRANDS : []; }
  const has = (BRANDS || []).some(b => b.name.toLowerCase() === cur.toLowerCase());
  sel.innerHTML = `<option value="">${tx("Brand")}…</option>` + (BRANDS || []).map(b => `<option value="${esc(b.name)}" ${b.name.toLowerCase() === cur.toLowerCase() ? "selected" : ""}>${esc(b.name)}</option>`).join("")
    + (cur && !has ? `<option value="${esc(cur)}" selected>${esc(cur)}</option>` : "");
  if (cur) delete sel.dataset.auto; else sel.dataset.auto = "1"; brandGuess(); }
const BRAND_ALIASES = { galaxy: "Samsung", samsung: "Samsung", redmi: "Xiaomi", xiaomi: "Xiaomi", poco: "Xiaomi", mi: "Xiaomi", iphone: "Apple", apple: "Apple", ipad: "Apple", honor: "Honor", huawei: "Huawei", infinix: "Infinix", infinixe: "Infinix", itel: "Itel", tecno: "Tecno", oppo: "Oppo", vivo: "Vivo", realme: "Realme", alcatel: "Alcatel", logicom: "Logicom", evertek: "Evertek", smartek: "Smartek", nokia: "Nokia", motorola: "Motorola", moto: "Motorola", zte: "ZTE", lenovo: "Lenovo", oneplus: "OnePlus", pixel: "Google", google: "Google" };
function brandGuess() { const sel = $("brand"), m = $("model"); if (!sel || !m || !sel.dataset.auto) return;
  const opts = sel.options ? [...sel.options].map(o => o.value) : [], first = (m.value.trim().split(/\s+/)[0] || "").toLowerCase().replace(/[^a-z0-9]/g, "");
  const b = BRAND_ALIASES[first] || opts.find(v => v && v.toLowerCase() === first) || ""; sel.value = opts.includes(b) ? b : ""; }
async function saveForm(e, id) { e.preventDefault(); const g = k => $(k).value, n = k => g(k) === "" ? null : +g(k), rep = $("is_repair").checked,
  btn = e.submitter || (e.target && e.target.querySelector ? e.target.querySelector("button:not([type=button])") : null), err = $("formerr");
  const body = { is_repair: rep, owner_name: rep ? g("owner_name") : "", category: g("category"), imei1: g("imei1"), imei2: g("imei2"), serial_number: g("serial_number"), model: g("model"), color: g("color"),
    ram: n("ram"), rom: n("rom"), purchase_price: n("purchase_price"), expected_sale_price: n("expected_sale_price"), notes: g("notes"), supplier_name: rep ? null : g("supplier_name"), sajalni_status: rep ? null : (g("sajalni_status") || null),
    brand: g("brand") || null, supplier_phone: rep ? null : (g("supplier_phone") || null) };
  const lbl = btn ? btn.innerHTML : ""; if (btn) { btn.disabled = true; btn.textContent = tx("Saving…"); } if (err) err.innerHTML = "";
  try { const r = await api(id ? "/devices/" + id : "/devices", { method: id ? "PATCH" : "POST", body: JSON.stringify(body) });
    const bad = id && r && r.id ? ["category", "imei1", "imei2", "serial_number", "model", "color", "ram", "rom", "purchase_price", "expected_sale_price", "notes"].concat(rep ? [] : ["supplier_name", "sajalni_status"]).filter(k => !(k === "model" ? sameModel(body.model, r.model) : (k === "ram" || k === "rom") && body[k] == null ? true : sameVal(body[k], r[k]))) : [];
    if (bad.length) throw new Error("The server answered OK but did not store: " + bad.join(", ") + ". Run the database migrations (see the red banner) and reload.");
    if (!id && e.submitter && e.submitter.name === "again") { ADDED = (ADDED || 0) + 1; toast(`${tx("Saved")} · ${ADDED} ${tx(ADDED > 1 ? "phones added" : "phone added")}`, true);
      for (const k of ["imei1", "imei2", "serial_number"]) { const f = $(k); if (f) f.value = ""; } if (btn) { btn.disabled = false; btn.innerHTML = lbl; } const f = $("imei1"); if (f) f.focus(); return; }
    ADDED = 0; toast("Saved", true); closeModal(); if (id) load("stock"); else { Object.assign(L.stock, { cat: rep ? "repaired" : "", brand: "" }); go("stock"); } }
  catch (er) { if (btn) { btn.disabled = false; btn.innerHTML = lbl; } if (err) err.innerHTML = `<div class="msg">${esc(er.message)}</div>`; toast(er.message); } }  // the reason stays visible inside the form

// ---------- sell + receipt ----------
let cur = null;
function sellPage(pre) { $("v").innerHTML = `<div class="narrow-h"><h2>Sell a phone</h2><small>Type an IMEI, a serial number or a model: suggestions appear as you type.</small></div><div class="card narrow"><div class="sugw"><div class="row"><input id="code" role="combobox" aria-autocomplete="list" aria-expanded="false" aria-controls="sug" autocomplete="off" placeholder="Scan or type IMEI / Serial Number / model" oninput="sugType()" onkeydown="sugKey(event)" onblur="setTimeout(sugClose,150)"><button class="ico" onclick="scan('code',findDev)">{{camera}}</button></div>
  <ul class="sug" id="sug" role="listbox" hidden></ul></div>
  <button class="pill" style="margin-top:8px" onclick="findDev()">Find phone</button><div id="found"></div></div>`; $("code").focus(); if (pre) { $("code").value = pre; findDev(); } }
// suggestions: phones in stock matching what is typed (IMEI, serial, model), newest first
let SUG = [], SUGI = -1;
function sugType() { clearTimeout(window.tsug); const q = $("code").value.trim(); if (q.length < 1) return sugClose();
  window.tsug = setTimeout(async () => { try { const r = await api(`/devices?status=in_stock&page_size=8&q=${encodeURIComponent(q)}`); if ($("code").value.trim() !== q) return;
      SUG = (r.items || []).filter(x => !x.is_repair || x.status === "in_stock"); SUGI = -1; sugDraw(); } catch { sugClose(); } }, 200); }
function sugDraw() { const u = $("sug"); if (!u) return; const q = $("code").value.trim();
  if (!SUG.length) { u.innerHTML = `<li class="sug-none">${tx("No phone in stock matches")} “${esc(q)}”</li>`; u.hidden = false; $("code").setAttribute("aria-expanded", "true"); return; }
  u.innerHTML = SUG.map((x, i) => `<li role="option" id="sug${i}" aria-selected="${i === SUGI}" class="${i === SUGI ? "on" : ""}" onmousedown="event.preventDefault();sugPick(${i})">${devLine(x)}<small>${esc(x.imei1 || x.serial_number || "—")}${x.expected_sale_price ? " · " + fmtM(mil(x.expected_sale_price)) + " TND" : ""}${x.sajalni_status === "non_autorise" || x.sajalni_status === "bloque" ? ` · <span class="owe">${tx("Not authorised")}</span>` : ""}</small></li>`).join("");
  u.hidden = false; $("code").setAttribute("aria-expanded", "true"); if (SUGI >= 0) $("code").setAttribute("aria-activedescendant", "sug" + SUGI); else $("code").removeAttribute("aria-activedescendant"); }
function sugClose() { const u = $("sug"); if (u) u.hidden = true; const c = $("code"); if (c) { c.setAttribute("aria-expanded", "false"); c.removeAttribute("aria-activedescendant"); } SUGI = -1; }
function sugPick(i) { const x = SUG[i]; if (!x) return; $("code").value = x.imei1 || x.serial_number || ""; sugClose(); findDev(); }
function sugKey(e) { const open = $("sug") && !$("sug").hidden && SUG.length;
  if (e.key === "ArrowDown" && open) { e.preventDefault(); SUGI = (SUGI + 1) % SUG.length; sugDraw(); }
  else if (e.key === "ArrowUp" && open) { e.preventDefault(); SUGI = (SUGI - 1 + SUG.length) % SUG.length; sugDraw(); }
  else if (e.key === "Escape") sugClose();
  else if (e.key === "Enter") { e.preventDefault(); if (open && SUGI >= 0) sugPick(SUGI); else { sugClose(); findDev(); } } }
async function findDev() { sugClose(); try { cur = await api("/devices/lookup/" + encodeURIComponent($("code").value.trim()));
    if (cur.status === "repair") throw new Error("This phone is in the repair list, not for sale"); if (cur.status !== "in_stock") throw new Error("This phone is already sold");
    $("found").innerHTML = `<div class="found">${devLine(cur)} ${badge(cur.sajalni_status)}<br><small>IMEI ${esc(cur.imei1 || "—")}${cur.serial_number ? " · S/N " + esc(cur.serial_number) : ""}</small>
    <input id="price" type="number" step="0.001" placeholder="Sale price TND" value="${cur.expected_sale_price ?? ""}"><input id="client" placeholder="Client name"><button class="pill" onclick="doSell()">Confirm sale</button></div>`; sellExtras();
  } catch (e) { $("found").innerHTML = ""; toast(e.message); } }
async function doSell() { const price = $("price").value;
  if (["non_autorise", "bloque"].includes(cur.sajalni_status) && !await ask(`Sajalni status: ${RES[cur.sajalni_status]}.`, { title: "Sell anyway?", ok: "Sell anyway", danger: true })) return; if (!price && !await ask("No sale price was entered.", { title: "Sell anyway?", ok: "Sell anyway" })) return;
  const fac = $("fac") && $("fac").checked, dep = +($("fac_dep") || {}).value || 0, n = parseInt(($("fac_n") || {}).value) || 0;
  if (fac && (!(+price > 0) || !$("client").value.trim() || n < 1 || dep >= +price)) return toast("Instalments: enter the price, the client, the months, and a deposit smaller than the price");
  try { const r = await api("/sales", { method: "POST", body: JSON.stringify({ device_id: cur.id, sale_price: price ? +price : null, client_name: $("client").value, customer_id: custId("client") }) });
    if (fac) await api("/instalments", { method: "POST", body: JSON.stringify({ sale_id: r.sale_id, customer_id: custId("client"), client_name: $("client").value, client_phone: $("fac_tel").value || (CUST.client && CUST.client.picked || {}).phone || null,
      description: [cur.model, cur.imei1 && "IMEI " + cur.imei1].filter(Boolean).join(" · ") || "Téléphone", total: +price, deposit: dep, months: n, first_due: $("fac_first").value || null }) });
    toast(fac ? "Sale recorded on instalments" : "Sale recorded", true);
    sellPage(); const c = document.createElement("div"); c.className = "check"; c.innerHTML = "{{check}}"; document.body.appendChild(c); setTimeout(() => c.remove(), 1200); } catch (e) { toast(e.message); } }
const NSI = (sz = 34) => `<div style="text-align:center;margin-bottom:12px"><div style="font:900 ${sz}px Montserrat,Arial;letter-spacing:8px;line-height:1">NSI</div><div style="font:600 12px Montserrat,Arial;letter-spacing:2px;margin-top:6px">NIDHAL SERVICES INFORMATIQUES</div></div>`;
function printDoc(title, body, wait = 700) { const w = window.open("", "_blank"); if (!w) return toast("Allow pop-ups to print");
  w.document.write(`<!doctype html><title>${title}</title><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;900&display=swap" rel="stylesheet"><style>body{font:14px Gotham,Montserrat,Arial,sans-serif;margin:28px}table{border-collapse:collapse;width:100%}td,th{border:1px solid #999;padding:8px;text-align:left}th{width:36%}.l{border-bottom:1px solid #000;display:inline-block;width:170px}</style>${body}`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), wait); }
const addM = (d, m) => { const x = new Date(d); x.setMonth(x.getMonth() + m); return x; }, wdate = d => d.toLocaleDateString("fr-FR", { timeZone: "Africa/Tunis" });
const qrImg = t => { if (typeof qrcode === "undefined") return ""; const q = qrcode(0, "M"); q.addData(t); q.make(); return q.createDataURL(4); };
function warranty(s) { const sd = new Date(s.sale_date), end = addM(sd, +DEF.warranty_phone || 0), bat = addM(sd, +DEF.warranty_battery || 0), now = new Date(); return { end, bat, phoneOk: end > now, batOk: bat > now, dPhone: Math.ceil((end - now) / 864e5), dBat: Math.ceil((bat - now) / 864e5) }; }
// ---------- tiny PDF writer: standard Helvetica (not embedded), lines and boxes, deflate-compressed: a document weighs a few KB ----------
const HW = [[278,278,355,556,556,889,667,191,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,278,278,584,584,584,556,1015,667,667,722,722,667,611,778,722,278,500,667,556,833,722,778,667,778,722,667,611,722,667,944,667,667,611,278,278,278,469,556,333,556,556,500,556,556,278,556,556,222,222,500,222,833,556,556,556,556,333,500,278,556,500,722,500,500,500,334,260,334,584,761,556,0,222,556,333,1000,556,556,333,1000,667,333,1000,0,611,0,0,222,222,333,333,350,556,1000,333,1000,500,333,944,0,500,667,278,333,556,556,556,556,260,556,333,737,370,556,584,333,737,333,400,584,333,333,333,556,537,278,333,333,365,556,834,834,834,611,667,667,667,667,667,667,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,500,556,556,556,556,278,278,278,278,556,556,556,556,556,556,556,584,611,556,556,556,556,500,556,500],[278,333,474,556,556,889,722,238,333,333,389,584,278,333,278,278,556,556,556,556,556,556,556,556,556,556,333,333,584,584,584,611,975,722,722,722,722,667,611,778,722,278,556,722,611,833,722,778,667,778,722,667,611,722,667,944,667,667,611,333,278,333,584,556,333,556,611,556,611,556,333,611,611,278,278,556,278,889,611,611,611,611,389,556,333,611,556,778,556,556,500,389,280,389,584,761,556,0,278,556,500,1000,556,556,333,1000,667,333,1000,0,611,0,0,278,278,500,500,350,556,1000,333,1000,556,333,944,0,500,667,278,333,556,556,556,556,280,556,333,737,370,556,584,333,737,333,400,584,333,333,333,611,556,278,333,333,365,556,834,834,834,611,722,722,722,722,722,722,1000,722,667,667,667,667,278,278,278,278,722,722,778,778,778,778,778,584,778,722,722,722,722,667,667,611,556,556,556,556,556,556,889,556,556,556,556,556,278,278,278,278,611,611,611,611,611,611,611,584,611,611,611,611,611,556,611,556]];   // Helvetica / Helvetica-Bold widths (1/1000 em), Windows-1252 codes 32..255
const W1252 = { "€": 128, "‚": 130, "„": 132, "…": 133, "‰": 137, "Š": 138, "‹": 139, "Œ": 140, "Ž": 142, "‘": 145, "’": 146, "“": 147, "”": 148, "•": 149, "–": 150, "—": 151, "™": 153, "š": 154, "›": 155, "œ": 156, "ž": 158, "Ÿ": 159 };
const cp1252 = ch => { const c = ch.charCodeAt(0); return c >= 32 && c < 127 || c >= 160 && c <= 255 ? c : c === 0x202F || c === 0x2009 ? 32 : W1252[ch] || 63; };
// text Helvetica cannot write (Arabic...): drawn by the browser (letters joined, right to left) and placed as a small sharp picture
const needsImg = s => typeof document !== "undefined" && [...String(s)].some(ch => cp1252(ch) === 63 && ch !== "?");
const RTL = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/, PXPT = 5;   // pixels per point of the picture (sharp when printed)
function textCanvas(s, size, bold) { const c = document.createElement("canvas"), g = c.getContext("2d"), font = `${bold ? 700 : 400} ${size * PXPT}px Arial, Tahoma, "Segoe UI", "Noto Sans Arabic", sans-serif`;
  g.font = font; const w = Math.max(1, Math.ceil(g.measureText(s).width)), h = Math.ceil(size * PXPT * 1.45), base = Math.round(size * PXPT * 1.08);
  c.width = w + 2; c.height = h; g.font = font; g.direction = RTL.test(s) ? "rtl" : "ltr"; g.textAlign = g.direction === "rtl" ? "right" : "left"; g.fillStyle = "#000";
  g.fillText(s, g.direction === "rtl" ? w + 1 : 1, base); return { c, w: w + 2, h, base }; }
class Pdf {
  constructor() { this.pages = [[]]; this.H = 841.89; this.imgs = []; }
  get ops() { return this.pages[this.pages.length - 1]; }
  addPage() { this.pages.push([]); }
  pt(v) { return +(v * 72 / 25.4).toFixed(2); }   // millimetres -> points
  width(s, size = 10, bold = false) { if (needsImg(s)) { const g = document.createElement("canvas").getContext("2d"); g.font = `${bold ? 700 : 400} ${size * PXPT}px Arial, Tahoma, "Segoe UI", "Noto Sans Arabic", sans-serif`; return g.measureText(String(s)).width / PXPT * 25.4 / 72; }
    let w = 0; for (const ch of String(s)) w += HW[bold ? 1 : 0][cp1252(ch) - 32] || 556; return w * size / 1000 * 25.4 / 72; }
  text(x, y, s, o = {}) { s = String(s ?? ""); if (!s) return; const size = o.size || 9.5, bold = !!o.bold, w = this.width(s, size, bold);
    if (o.align === "right") x -= w; else if (o.align === "center") x -= w / 2;
    if (needsImg(s)) return this.textImg(x, y, s, size, bold, o.gray), w;
    const enc = [...s].map(ch => String.fromCharCode(cp1252(ch))).join("").replace(/[\\()]/g, m => "\\" + m);
    this.ops.push(`BT /F${bold ? 2 : 1} ${size} Tf ${o.gray != null ? o.gray + " g " : ""}${this.pt(x)} ${+(this.H - this.pt(y)).toFixed(2)} Td (${enc}) Tj ET${o.gray != null ? " 0 g" : ""}`); return w; }
  textImg(x, y, s, size, bold, gray) { const t = textCanvas(s, size, bold), a = t.c.getContext("2d").getImageData(0, 0, t.w, t.h).data, alpha = new Uint8Array(t.w * t.h);
    for (let i = 0; i < alpha.length; i++) alpha[i] = a[i * 4 + 3];
    const id = this.imgs.push({ w: t.w, h: t.h, alpha, gray: Math.round((gray ?? 0) * 255) }), wpt = t.w / PXPT, hpt = t.h / PXPT;
    const left = this.pt(x), bottom = +(this.H - this.pt(y) - (t.h - t.base) / PXPT).toFixed(2);   // the picture's baseline sits on the text line
    this.ops.push(`q ${wpt.toFixed(2)} 0 0 ${hpt.toFixed(2)} ${left} ${bottom} cm /Im${id} Do Q`); }
  wrap(s, maxW, size = 9.5, bold = false) { const out = []; for (const para of String(s ?? "").split(/\n/)) { let line = "";
      for (const word of para.split(/\s+/).filter(Boolean)) { const t = line ? line + " " + word : word; if (this.width(t, size, bold) <= maxW || !line) line = t; else { out.push(line); line = word; } }
      out.push(line); } return out; }
  line(x1, y1, x2, y2, lw = .5) { this.ops.push(`${lw} w ${this.pt(x1)} ${+(this.H - this.pt(y1)).toFixed(2)} m ${this.pt(x2)} ${+(this.H - this.pt(y2)).toFixed(2)} l S`); }
  rect(x, y, w, h, o = {}) { const r = `${this.pt(x)} ${+(this.H - this.pt(y + h)).toFixed(2)} ${this.pt(w)} ${this.pt(h)} re`;
    this.ops.push(o.fill != null ? `${o.fill} g ${r} f 0 g` + (o.stroke ? ` ${o.lw || .5} w ${r} S` : "") : `${o.lw || .5} w ${o.dash ? "[2 2] 0 d " : ""}${r} S${o.dash ? " [] 0 d" : ""}`); }
  rrect(x, y, w, h, r, lw = .6) { const k = .5523 * r, P = (a, b) => `${this.pt(a)} ${+(this.H - this.pt(b)).toFixed(2)}`;
    this.ops.push(`${lw} w ${P(x + r, y)} m ${P(x + w - r, y)} l ${P(x + w - r + k, y)} ${P(x + w, y + r - k)} ${P(x + w, y + r)} c ${P(x + w, y + h - r)} l ${P(x + w, y + h - r + k)} ${P(x + w - r + k, y + h)} ${P(x + w - r, y + h)} c ${P(x + r, y + h)} l ${P(x + r - k, y + h)} ${P(x, y + h - r + k)} ${P(x, y + h - r)} c ${P(x, y + r)} l ${P(x, y + r - k)} ${P(x + r - k, y)} ${P(x + r, y)} c S`); }
  qr(x, y, size, text) { if (typeof qrcode === "undefined" || !text) return; const q = qrcode(0, "M"); q.addData(text); q.make(); const n = q.getModuleCount(), m = size / n, r = [];
    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) r.push(`${this.pt(x + j * m)} ${+(this.H - this.pt(y + (i + 1) * m)).toFixed(2)} ${this.pt(m)} ${this.pt(m)} re`); this.ops.push(r.join(" ") + " f"); }
  async bytes() { const enc = s => Uint8Array.from(s, c => c.charCodeAt(0) & 255), chunks = [], offs = []; let len = 0;
    const put = b => { b = typeof b === "string" ? enc(b) : b; chunks.push(b); len += b.length; };
    const deflate = async s => { if (typeof CompressionStream === "undefined") return null; const st = new Blob([enc(s)]).stream().pipeThrough(new CompressionStream("deflate")); return new Uint8Array(await new Response(st).arrayBuffer()); };
    const n = this.pages.length, objs = [], img0 = 5 + n * 2;   // 1 catalog, 2 pages, 3-4 fonts, then per page: page + content, then pictures (picture + its transparency)
    const xo = this.imgs.length ? ` /XObject << ${this.imgs.map((_, i) => `/Im${i + 1} ${img0 + i * 2} 0 R`).join(" ")} >>` : "";
    objs.push("<< /Type /Catalog /Pages 2 0 R >>", `<< /Type /Pages /Count ${n} /Kids [${this.pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ")}] >>`,
      "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>", "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>");
    for (let i = 0; i < n; i++) { const s = this.pages[i].join("\n"), z = await deflate(s);
      objs.push(`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595.28 841.89] /Resources << /Font << /F1 3 0 R /F2 4 0 R >>${xo} >> /Contents ${6 + i * 2} 0 R >>`,
        z ? [`<< /Length ${z.length} /Filter /FlateDecode >>\nstream\n`, z, "\nendstream"] : [`<< /Length ${s.length} >>\nstream\n`, s, "\nendstream"]); }
    const bin = async u8 => { if (typeof CompressionStream === "undefined") return [u8, ""]; const st = new Blob([u8]).stream().pipeThrough(new CompressionStream("deflate")); return [new Uint8Array(await new Response(st).arrayBuffer()), " /Filter /FlateDecode"]; };
    for (let i = 0; i < this.imgs.length; i++) { const im = this.imgs[i], [ink, f1] = await bin(new Uint8Array(im.w * im.h).fill(im.gray)), [al, f2] = await bin(im.alpha);
      objs.push([`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceGray /BitsPerComponent 8 /SMask ${img0 + i * 2 + 1} 0 R /Length ${ink.length}${f1} >>\nstream\n`, ink, "\nendstream"],
        [`<< /Type /XObject /Subtype /Image /Width ${im.w} /Height ${im.h} /ColorSpace /DeviceGray /BitsPerComponent 8 /Length ${al.length}${f2} >>\nstream\n`, al, "\nendstream"]); }
    put("%PDF-1.4\n%\xE2\xE3\xCF\xD3\n");
    objs.forEach((o, i) => { offs.push(len); put(`${i + 1} 0 obj\n`); (Array.isArray(o) ? o : [o]).forEach(put); put("\nendobj\n"); });
    const x = len; put(`xref\n0 ${objs.length + 1}\n0000000000 65535 f \n` + offs.map(o => String(o).padStart(10, "0") + " 00000 n \n").join("") + `trailer\n<< /Size ${objs.length + 1} /Root 1 0 R >>\nstartxref\n${x}\n%%EOF\n`);
    const out = new Uint8Array(len); let p = 0; for (const c of chunks) { out.set(c, p); p += c.length; } return out; }
}
// ---------- facture / devis layouts (A4, millimetres from the top-left corner) ----------
const SHOP = { address: "", name: "Nidhal Services Informatiques", line: "Vente Téléphones et Accessoires", tel: "98 151 001 / 29 750 253", mf: "1520349/E" };   // printed on every document
let TVA = +DEF.tva || 19; const TIMBRE = 1000; try { Object.assign(SHOP, JSON.parse(localStorage.getItem("shop") || "{}")); } catch {}   // default VAT % (prices are TTC: VAT included) and timbre fiscal in millimes
// VAT rates offered on a document, each with its comment (printed in brackets); "custom" = any rate typed by hand
const TVA_OPTS = [[19, "taux normal"], [13, "taux intermédiaire"], [7, "taux réduit"], [0, "exonéré"]];
const rateOf = d => d.tva_rate == null || d.tva_rate === "" ? TVA : +d.tva_rate;
const pct = r => String(+(+r).toFixed(2)).replace(".", ",") + " %";
const tvaLabel = d => { const r = rateOf(d), note = d.tva_note || (TVA_OPTS.find(o => o[0] === r) || [])[1]; return pct(r) + (note ? ` (${note})` : ""); };
// number shown on a document: declared invoices keep the number typed by hand
const docNo = d => d.regime === "declaree" && d.manual_no ? d.manual_no : ({ devis: "DV", avoir: "AV" }[d.kind] || "T") + String(d.number).padStart(3, "0");
const mil = v => Math.round((+v || 0) * 1000);   // TND -> millimes (integers: totals are always exact)
const fmtM = m => { const a = Math.abs(m); return (m < 0 ? "-" : "") + String(Math.floor(a / 1000)).replace(/\B(?=(\d{3})+(?!\d))/g, " ") + "," + String(a % 1000).padStart(3, "0"); };
// amounts of a document: unit price HT = TTC ÷ (1 + rate), the VAT is what is left; Total TTC = sum of the lines (+ timbre fiscal: every invoice, never a quote)
function docTotals(d) { const rate = rateOf(d); const lines = d.items.map(i => { const u = mil(i.ttc), q = +i.qty || 1, htU = Math.round(u * 100 / (100 + rate)); return { ...i, q, u, htU, tvaU: u - htU, ht: htU * q, tva: (u - htU) * q, ttc: u * q }; });
  const ttc = lines.reduce((t, l) => t + l.ttc, 0), ht = lines.reduce((t, l) => t + l.ht, 0), timbre = d.timbre ? TIMBRE : 0;
  return { lines, ht, tva: ttc - ht, timbre, total: ttc + timbre, rate }; }
function frWords(n) { const U = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize"], T = { 2: "vingt", 3: "trente", 4: "quarante", 5: "cinquante", 6: "soixante" };
  const u99 = n => { if (n <= 16) return U[n]; if (n < 20) return "dix-" + U[n - 10]; const t = Math.floor(n / 10), r = n % 10;
    if (t === 7 || t === 9) { const b = t === 7 ? "soixante" : "quatre-vingt", x = 10 + r; return b + (t === 7 && r === 1 ? " et " : "-") + (x <= 16 ? U[x] : "dix-" + U[r]); }
    if (t === 8) return r ? "quatre-vingt-" + U[r] : "quatre-vingts"; return T[t] + (r === 1 ? " et un" : r ? "-" + U[r] : ""); };
  const u999 = (n, end) => { const c = Math.floor(n / 100), r = n % 100; let w = c ? (c > 1 ? U[c] + " cent" + (!r && end ? "s" : "") : "cent") : ""; if (r) w += (w ? " " : "") + u99(r); return w; };
  if (!n) return U[0]; const m = Math.floor(n / 1e6), k = Math.floor(n % 1e6 / 1000), r = n % 1000, p = [];
  if (m) p.push(u999(m, true) + (m > 1 ? " millions" : " million")); if (k) p.push(k === 1 ? "mille" : u999(k, false) + " mille"); if (r) p.push(u999(r, true)); return p.join(" "); }
const inWords = m => { const d = Math.floor(m / 1000), ml = m % 1000; return `${frWords(d)} dinar${d > 1 ? "s" : ""}${ml ? ` et ${ml} millimes` : ""}.`; };
const dFR = s => { const [y, m, d] = String(s).slice(0, 10).split("-"); return `${d}/${m}/${y}`; };
// builds the PDF of a facture or a devis
function docPdf(d) { const p = new Pdf(), t = docTotals(d), dev = d.kind === "devis", no = docNo(d), L = 15, R = 195, B = 270;
  const shop = (x, y) => { p.text(x, y, SHOP.name, { bold: true, size: 10 }); p.text(x, y + 4.6, SHOP.line); p.text(x, y + 9.2, "Tél : " + SHOP.tel); p.text(x, y + 13.8, "MF: " + SHOP.mf, { bold: !dev }); };
  const client = (x, y, w) => { let yy = y; const row = (label, val) => { if (!val) return; const lw = label ? p.text(x, yy, label, { bold: true }) + 1.5 : 0; p.wrap(val, w - lw).forEach((s, i) => { p.text(x + lw, yy, s, { bold: !label }); yy += 4.4; }); };
    row("", d.client_name); row("Adresse : ", d.client_address); row("MF : ", d.client_mf); row("Tél : ", d.client_phone); return yy; };
  let y;
  if (dev) {   // ---- devis: framed page, date box on the left, rounded client box on the right ----
    shop(L + 8, 22); p.text(152, 27, "DEVIS N° " + no, { bold: true, size: 16, align: "center" });
    p.rect(L + 2, 46, 86, 14); p.text(L + 5, 52, "Date : " + dFR(d.doc_date), { bold: true }); p.text(L + 5, 57, "N° Client : " + (d.client_phone || ""), { bold: true });
    p.rrect(112, 42, 80, 36, 5); p.text(115, 49, "A :", { bold: true }); client(124, 49, 66);
    p.text(L + 8, 70, "Conditions et modalités de paiement :", { bold: true, size: 10 });
    y = 75; p.wrap(d.notes || "", 90, 8.5).forEach(s => { p.text(L + 8, y, s, { size: 8.5, gray: .35 }); y += 3.8; }); y = Math.max(y + 4, 86);
  } else {      // ---- facture: shop on the left, title + details on the right ----
    const av = d.kind === "avoir"; shop(L, 20); p.text(R, 23, (av ? "AVOIR N° " : d.regime === "declaree" ? "FACTURE N° " : "BL- FACTURE ") + no, { bold: true, size: 13, align: "right" });
    (av ? [["Date :", dFR(d.doc_date)], ["Numéro d'avoir :", no], ["Facture d'origine :", d.ref_number ? "T" + String(d.ref_number).padStart(3, "0") : ""], ["", ""]] : [["Date :", dFR(d.doc_date)], ["Numéro de facture :", no], ["Échéance :", ""], ["Paiement :", ""]]).forEach(([k, v], i) => { p.text(122, 37 + i * 4.4, k, { bold: i === 2 }); p.text(162, 37 + i * 4.4, v); });
    p.text(L, 60, "Client :", { bold: true }); y = client(L, 64.5, 100);
    const info = [d.info, d.notes].filter(Boolean).join("\n"); if (info) { p.text(L, y + 1, "Informations additionnelles :", { bold: true }); y += 5.4; p.wrap(info, 175, 9).forEach(s => { p.text(L, y, s, { size: 9 }); y += 4.2; }); }
    y = Math.max(y + 5, 88);
  }
  // ---- lines table ----
  const C = dev ? [[L, "QT", 12, "center"], [L + 12, "Description", 72, "left"], [L + 84, "Prix uni HT", 21], [L + 105, "% TVA", 13], [L + 118, "Total TVA", 20], [L + 138, "Prix Uni TTC", 21], [L + 159, "Total HT", 21]]
               : [[L, "Description", 74, "left"], [L + 74, "Quantité", 15], [L + 89, "Prix uni HT", 20], [L + 109, "% TVA", 13], [L + 122, "Total TVA", 19], [L + 141, "Prix Uni TTC", 20], [L + 161, "Total HT", 19]];
  const head = () => { p.rect(L, y, R - L, 6, { fill: .88, stroke: true }); C.forEach(([x, l, w, a]) => { p.text(a === "left" ? x + 1.5 : a === "center" ? x + w / 2 : x + w - 1.5, y + 4.2, l, { bold: true, size: 8.5, align: a === "left" ? "left" : a === "center" ? "center" : "right" }); }); y += 6; };
  head(); let top = y; y += 4.5;
  const close = bottom => { C.slice(1).forEach(([x]) => p.line(x, top, x, bottom)); p.line(L, top, L, bottom); p.line(R, top, R, bottom); p.line(L, bottom, R, bottom); };
  const dc = C.find(c => c[1] === "Description");
  t.lines.forEach(l => { const rows = p.wrap(l.desc, dc[2] - 3, 8.5);
    if (y + rows.length * 3.9 > B - 40) { close(y); p.addPage(); y = 20; head(); top = y; y += 4.5; }
    const v = { "QT": l.q, "Quantité": l.q, "Prix uni HT": fmtM(l.htU), "% TVA": pct(t.rate).replace(" ", ""), "Total TVA": fmtM(l.tva), "Prix Uni TTC": fmtM(l.u), "Total HT": fmtM(l.ht) };
    C.forEach(([x, k, w, a]) => { if (k === "Description") rows.forEach((s, i) => p.text(x + 1.5, y + i * 3.9, s, { size: 8.5 })); else p.text(a === "center" ? x + w / 2 : x + w - 1.5, y, v[k], { size: 8.5, align: a === "center" ? "center" : "right", bold: k === "Prix Uni TTC" && dev }); });
    y += rows.length * 3.9 + 1.5; });
  const bottom = Math.max(y + 2, top + (dev ? 28 : 55)); close(bottom); y = bottom;
  // ---- totals ----
  if (y > B - 45) { p.addPage(); y = 20; }
  const tx = L + (dev ? 105 : 109), vx = R - 1.5; y += 6;
  if (t.rate !== TVA || d.tva_note) p.text(L, y, "TVA appliquée : " + tvaLabel(d), { size: 9, bold: true });
  p.rect(tx, y - 4.5, R - tx, 15); p.line(R - 24, y - 4.5, R - 24, y + 10.5);
  [["Total HT", t.ht], ["Total TVA", t.tva], ["Timbre Fiscal", t.timbre]].forEach(([k, v], i) => { p.text(tx + 3, y + i * 4.4, k, { bold: true, size: 9 }); p.text(vx, y + i * 4.4, k === "Timbre Fiscal" && !v ? "" : fmtM(v), { size: 9, align: "right" }); });
  y += 15; p.rect(tx, y - 1, R - tx, 6, { lw: .9 }); p.line(R - 24, y - 1, R - 24, y + 5); p.text(tx + (R - 24 - tx) / 2, y + 3.4, "Total TTC", { bold: true, size: 9.5, align: "center" }); p.text(vx, y + 3.4, fmtM(t.total), { bold: true, size: 9.5, align: "right" });
  y += 16;
  if (!dev) { p.text(L, y, d.kind === "avoir" ? "Arrêté le présent avoir à la somme de :" : "Arrêtée la présente facture à la somme de :", { size: 9.5 }); p.wrap(inWords(t.total), 120, 9.5, true).forEach((s, i) => p.text(L, y + 5 + i * 4.6, s, { bold: true })); y += 14; }
  if (y > B - 32) { p.addPage(); y = 20; }
  p.qr(L, y + 2, 24, d.qr); p.rect(R - 62, y, 62, 30, { dash: true, lw: .4 }); p.text(R - 59, y + 4.5, "Cachet et signature", { size: 8, gray: .4 });
  if (dev) { p.line(L + 10, y + 36, R - 10, y + 36, 1.2); p.rect(L - 7, 12, R - L + 14, y + 42 - 12, { lw: 1.2 }); }
  return p; }
// ---------- Facturation: factures and devis for any product; the PDF (a few KB) is saved in the database ----------
const BL = { kind: "facture", page: 1, q: "", from: "", to: "", regime: "" }; L.billing = BL;
FSPEC.billing = ["regime", "dates"]; DLABEL.billing = "Date"; FRELOAD.billing = () => billLoad();
const PRODS = () => { try { return JSON.parse(localStorage.getItem("prods") || "{}"); } catch { return {}; } };   // products already invoiced: name -> price TTC
let DF = null;   // the document being written
async function apiBlob(path) { const { data } = await sb.auth.getSession(); if (!data.session) throw new Error("Session ended");
  const r = await fetch(API + path, { headers: { Authorization: "Bearer " + data.session.access_token } }); if (!r.ok) throw new Error((await r.json().catch(() => ({}))).detail || "Request failed"); return r.blob(); }
function showPdf(blob, name) { const url = URL.createObjectURL(blob), a = document.createElement("a"); a.href = url; a.target = "_blank"; a.rel = "noopener";
  if (matchMedia("(pointer:coarse)").matches) a.download = name;   // phones: download the file; computers: open it in a new tab
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 120000); }
const b64 = u8 => { let s = ""; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
const pdfDoc = d => ({ ...d, items: d.items.map(x => ({ ...x, desc: String(x.desc).replace(/ \| /g, "\n") })) });   // " | " in a description = new line in the PDF
function billingPage() { const dev = BL.kind === "devis";
  $("v").innerHTML = `<div class="card"><div class="bar"><div class="seg">${[["facture", "Invoices"], ["devis", "Quotes"], ["avoir", "Credit notes"]].map(([x, l]) => `<button type="button" class="pill ${BL.kind === x ? "on" : "g"}" onclick="BL.kind='${x}';BL.page=1;billingPage()">${l}</button>`).join("")}</div>
  <div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search client or number…" value="${esc(BL.q)}" oninput="clearTimeout(window.tb);window.tb=setTimeout(()=>{BL.q=this.value;BL.page=1;billLoad()},250)"></div>
  ${fButton("billing")}${BL.kind === "avoir" ? "" : `<button class="pill" onclick="docForm({kind:'${BL.kind}'})">{{plus}} ${dev ? "New quote" : "New invoice"}</button>`}</div>${fPanel("billing")}
  <div class="scroll"><table class="tbl"><thead><tr><th>Number</th><th>Client</th><th>Products</th><th>Total TTC</th><th></th></tr></thead><tbody id="tb"><tr><td colspan="5">…</td></tr></tbody></table></div><div class="pager" id="pg"></div></div>`;
  billLoad(); }
async function billLoad() { const size = psize("billing"), p = new URLSearchParams({ kind: BL.kind, page: BL.page, page_size: size }); if (BL.q) p.set("q", BL.q); if (BL.kind === "facture" && BL.regime) p.set("regime", BL.regime); if (BL.from) p.set("date_from", BL.from); if (BL.to) p.set("date_to", BL.to);
  try { const r = await api("/documents?" + p), pages = Math.max(1, Math.ceil(r.total / size)); if (BL.page > pages) { BL.page = pages; return billLoad(); }
    ROWS.billing = r.items;
    $("tb").innerHTML = r.items.map((d, i) => `<tr><td><b>${esc(docNo(d))}</b>${d.regime === "declaree" ? ` <span class="tag decl">${tx("Declared")}</span>` : ""}<br><small>${dFR(d.doc_date)}${rateOf(d) !== TVA ? " · TVA " + pct(rateOf(d)) : ""}</small></td><td><b>${esc(d.client_name)}</b><br><small>${esc(d.client_phone || d.client_mf || "")}</small></td>
      <td><small>${esc(d.items.map(x => (x.qty > 1 ? x.qty + " × " : "") + String(x.desc).split(" | ")[0]).join(", ").slice(0, 90))}</small></td><td><b class="pr">${fmtM(mil(d.total_ttc))} TND</b></td>
      <td><div class="acts"><button class="pill w" title="Print" onclick="docPrint(${i})">{{printer}} Print</button><button class="ico" title="Open the PDF" aria-label="Open the PDF" onclick="docOpen(${i})">{{download}}</button>${d.kind === "avoir" ? "" : `<button class="ico" title="Duplicate" aria-label="Duplicate" onclick="docCopy(${i})">{{copy}}</button>`}${d.kind === "devis" ? `<button class="ico" title="Convert to invoice" aria-label="Convert to invoice" onclick="docConvert(${i})">{{receipt}}</button>` : ""}${d.deletable ? `<button class="ico danger" title="Delete" aria-label="Delete" onclick="docDel(${i})">{{trash}}</button>` : ""}</div></td></tr>`).join("")
      || `<tr><td colspan="5"><div class="empty">{{receipt}}<b>${BL.q || nFilters("billing") ? "Nothing matches" : BL.kind === "devis" ? "No quote yet" : BL.kind === "avoir" ? "No credit note" : "No invoice yet"}</b><small>${BL.q || nFilters("billing") ? "Change or clear the filters." : "Create the first one with the button above."}</small></div></td></tr>`;
    $("pg").innerHTML = pager("billing", BL, r.total, billLoad);
  } catch (e) { toast(e.message); } }
function docForm(pre = {}) { const dev = pre.kind === "devis", v = k => esc(pre[k] ?? ""), r0 = rateOf(pre), preset = TVA_OPTS.find(o => o[0] === r0 && (!pre.tva_note || pre.tva_note === o[1]));
  const canDecl = !dev && (pre.kind || "facture") === "facture" && !pre.sale_id;
  DF = { kind: pre.kind || "facture", sale_id: pre.sale_id || null, qr: pre.qr || "", regime: canDecl && pre.regime === "declaree" ? "declaree" : "normale", items: (pre.items || []).length ? pre.items.map(x => ({ desc: x.desc, qty: x.qty || 1, ttc: x.ttc ?? "" })) : [{ desc: "", qty: 1, ttc: "" }] };
  modal(`<h3>${pre.title || (dev ? "New quote" : "New invoice")}</h3><form class="docf" onsubmit="docSave(event)" novalidate>
    <div class="grid2"><label class="full"><span>Client name *</span><input id="df_name" maxlength="200" autocomplete="off" value="${v("client_name")}"></label>
    <label><span>Phone</span><input id="df_phone" maxlength="60" inputmode="tel" value="${v("client_phone")}"></label><label><span>MF (tax number)</span><input id="df_mf" maxlength="60" value="${v("client_mf")}"></label>
    <label class="full"><span>Address</span><textarea id="df_addr" rows="2" maxlength="400">${v("client_address")}</textarea></label>
    <label><span>Date</span><input type="date" id="df_date" value="${pre.doc_date || tnDay(new Date())}"></label>
    ${canDecl ? `<div class="full df-type"><span>Invoice type</span><div class="seg" role="radiogroup" aria-label="Invoice type"><button type="button" class="pill ${DF.regime === "normale" ? "on" : "g"}" data-r="normale" onclick="dfRegime('normale')">Normal</button><button type="button" class="pill ${DF.regime === "declaree" ? "on" : "g"}" data-r="declaree" onclick="dfRegime('declaree')">Declared</button></div>
      <label id="df_noW" ${DF.regime === "declaree" ? "" : "hidden"}><span>Invoice number *</span><input id="df_no" maxlength="40" placeholder="e.g. 2026/045" autocomplete="off" value=""></label>
      <small class="mut" id="df_typeH">${DF.regime === "declaree" ? tx("Declared invoice: you type its number (declaration).") : tx("Normal invoice: numbered automatically (T series).")}</small></div>` : ""}</div>
    <h4 class="df-h">Products <small>prices TTC (VAT included)</small></h4><div id="df_items"></div><button type="button" class="pill g" onclick="dfAdd()">{{plus}} Add a line</button>
    <datalist id="df_prods">${Object.keys(PRODS()).slice(0, 300).map(x => `<option value="${esc(x)}">`).join("")}</datalist>
    <div class="grid2 df-tva"><label><span>VAT rate</span><select id="df_tva" onchange="dfTva()">${TVA_OPTS.map(([r, n]) => `<option value="${r}" ${preset && preset[0] === r ? "selected" : ""}>${pct(r)} (${n})</option>`).join("")}<option value="custom" ${preset ? "" : "selected"}>${tx("Custom rate…")}</option></select></label>
      <div class="df-tvac" id="df_tvaC" ${preset ? "hidden" : ""}><label><span>Rate %</span><input type="number" id="df_rate" min="0" max="100" step="0.01" inputmode="decimal" value="${preset ? "" : r0}" oninput="dfTot()"></label><label><span>Comment</span><input id="df_tnote" maxlength="80" placeholder="${tx("e.g. special rate")}" value="${preset ? "" : esc(pre.tva_note || "")}" oninput="dfTot()"></label></div></div>
    ${dev ? `<p class="mut df-timbre">No timbre fiscal on a quote.</p>` : `<p class="mut df-timbre">{{receipt}} <span>Timbre fiscal 1,000 TND added to the total (required on an invoice).</span></p>`}
    <label><span>${dev ? "Conditions" : "Additional information"}</span><textarea id="df_notes" rows="3" maxlength="1000">${esc(pre.notes ?? (dev ? "*Paiement à la livraison\n* Validité du devis : 7 jours à compter de cette date" : "NB: Paiement à la livraison"))}</textarea></label>
    <div class="df-tot" id="df_tot"></div><p class="df-err" id="df_err" role="alert"></p>
    <button class="pill lg" type="submit">{{download}} ${dev ? "Generate the quote" : "Generate the invoice"}</button></form>`);
  const b = document.querySelector("#modal .box"); if (b) b.classList.add("wide"); dfRender();
  custAuto("df_name", c => { for (const [k, f] of [["phone", "df_phone"], ["mf", "df_mf"], ["address", "df_addr"]]) if (c[k] && !$(f).value) $(f).value = c[k]; }); }
function dfRender() { $("df_items").innerHTML = `<div class="df-row df-hd" aria-hidden="true"><span>Product</span><span>Qty</span><span>Unit price TTC</span><span>Total</span><span></span></div>` + DF.items.map((x, i) => `<div class="df-row"><input aria-label="Product" placeholder="Product (e.g. Câble USB-C 1 m)" list="df_prods" maxlength="400" value="${esc(x.desc)}" oninput="dfSet(${i},'desc',this.value)">
  <input type="number" aria-label="Quantity" title="Quantity" min="1" step="1" value="${x.qty}" oninput="dfSet(${i},'qty',this.value)"><input type="number" id="df_p${i}" aria-label="Unit price TTC" placeholder="Price TTC" min="0" step="0.001" value="${x.ttc}" oninput="dfSet(${i},'ttc',this.value)">
  <b class="df-lt" id="df_lt${i}"></b><button type="button" class="ico" aria-label="Remove the line" title="Remove the line" ${DF.items.length < 2 ? "disabled" : ""} onclick="dfDel(${i})">{{x}}</button></div>`).join(""); dfTot(); }
function dfSet(i, k, v) { const it = DF.items[i]; it[k] = v; if (k === "desc") { const p = PRODS()[v.trim()]; if (p != null && (it.ttc === "" || it.ttc == null)) { it.ttc = p; const e = $("df_p" + i); if (e) e.value = p; } } dfTot(); }
function dfAdd() { DF.items.push({ desc: "", qty: 1, ttc: "" }); dfRender(); const r = document.querySelectorAll(".df-row input"); if (r.length && r[r.length - 3].focus) r[r.length - 3].focus(); }
function dfDel(i) { DF.items.splice(i, 1); dfRender(); }
function dfVat() { const s = $("df_tva"); if (!s) return { tva_rate: TVA, tva_note: null };
  if (s.value !== "custom") { const o = TVA_OPTS.find(o => o[0] === +s.value); return { tva_rate: o[0], tva_note: o[1] }; }
  const r = $("df_rate").value.trim(); return { tva_rate: r === "" ? NaN : +r, tva_note: $("df_tnote").value.trim() || null }; }
function dfTva() { const c = $("df_tva").value === "custom"; $("df_tvaC").hidden = !c; if (c) $("df_rate").focus(); dfTot(); }
function dfRegime(r) { DF.regime = r; document.querySelectorAll(".df-type .seg .pill").forEach(b => { b.classList.toggle("on", b.dataset.r === r); b.classList.toggle("g", b.dataset.r !== r); });
  $("df_noW").hidden = r !== "declaree"; $("df_typeH").textContent = tx(r === "declaree" ? "Declared invoice: you type its number (declaration)." : "Normal invoice: numbered automatically (T series)."); if (r === "declaree") $("df_no").focus(); }
function dfTot() { const vat = dfVat(), ok = !isNaN(vat.tva_rate) && vat.tva_rate >= 0 && vat.tva_rate <= 100;
  const t = docTotals({ items: DF.items.map(x => ({ ...x, qty: Math.max(1, parseInt(x.qty) || 1) })), timbre: DF.kind === "facture", tva_rate: ok ? vat.tva_rate : TVA });
  t.lines.forEach((l, i) => { const e = $("df_lt" + i); if (e) e.textContent = fmtM(l.ttc); });
  const e = $("df_tot"); if (e) e.innerHTML = `<span>Total HT</span><b>${fmtM(t.ht)}</b><span>TVA ${esc(ok ? tvaLabel(vat) : "—")}</span><b>${fmtM(t.tva)}</b>${t.timbre ? `<span>Timbre fiscal</span><b>${fmtM(t.timbre)}</b>` : ""}<span class="t">Total TTC</span><b class="t">${fmtM(t.total)} TND</b>`; }
async function docSave(ev) { ev.preventDefault(); const err = m => { $("df_err").textContent = m; return false; }; err("");
  const items = DF.items.map(x => ({ desc: String(x.desc || "").trim(), qty: parseInt(x.qty) || 1, ttc: x.ttc === "" || x.ttc == null ? NaN : +x.ttc })).filter(x => x.desc || !isNaN(x.ttc));
  if (!$("df_name").value.trim()) { $("df_name").focus(); return err("Enter the client name."); }
  if (!items.length) return err("Add at least one product.");
  const bad = items.findIndex(x => !x.desc || isNaN(x.ttc) || x.ttc < 0 || x.qty < 1); if (bad >= 0) return err(`Line ${bad + 1}: enter the product and its price.`);
  const vat = dfVat(); if (isNaN(vat.tva_rate) || vat.tva_rate < 0 || vat.tva_rate > 100) { $("df_rate").focus(); return err("Enter a VAT rate between 0 and 100 %."); }
  const manual = DF.regime === "declaree" ? $("df_no").value.trim() : null; if (DF.regime === "declaree" && !manual) { $("df_no").focus(); return err("Enter the invoice number (declared invoice)."); }
  const body = { ...vat, regime: DF.regime, manual_no: manual, kind: DF.kind, client_name: $("df_name").value, client_phone: $("df_phone").value, client_mf: $("df_mf").value, client_address: $("df_addr").value, doc_date: $("df_date").value || null,
    items, timbre: DF.kind === "facture", notes: $("df_notes").value, sale_id: DF.sale_id, customer_id: custId("df_name") };
  try { const d = await api("/documents", { method: "POST", body: JSON.stringify(body) }), bytes = await docPdf(pdfDoc({ ...d, qr: DF.qr })).bytes(), name = docNo(d) + ".pdf";
    await api(`/documents/${d.id}/pdf`, { method: "PUT", body: JSON.stringify({ pdf: b64(bytes) }) });
    const pr = PRODS(); items.forEach(x => { if (!/ \| /.test(x.desc)) pr[x.desc] = x.ttc; }); try { localStorage.setItem("prods", JSON.stringify(Object.fromEntries(Object.entries(pr).slice(-300)))); } catch {}
    closeModal(); toast(`${tx(d.kind === "devis" ? "Quote saved:" : "Invoice saved:")} ${docNo(d)} (${(bytes.length / 1024).toFixed(1).replace(".", ",")} Ko)`, true);
    if (page === "billing") { BL.kind = d.kind; billingPage(); }
    docReady(d, new Blob([bytes], { type: "application/pdf" }));
  } catch (e) { err(e.message); } }
async function docBlob(d) {   // PDF of a document: the stored one, or made now and stored
  if (d.pdf_size) return new Blob([await apiBlob(`/documents/${d.id}/pdf`)], { type: "application/pdf" });
  const bytes = await docPdf(pdfDoc(d)).bytes(); await api(`/documents/${d.id}/pdf`, { method: "PUT", body: JSON.stringify({ pdf: b64(bytes) }) }); d.pdf_size = bytes.length; return new Blob([bytes], { type: "application/pdf" }); }
async function docOpen(i, d = ROWS.billing[i]) { try { showPdf(await docBlob(d), docNo(d) + ".pdf"); } catch (e) { toast(e.message); } }
async function docPrint(i, d = ROWS.billing[i]) { try { printPdf(await docBlob(d), docNo(d) + ".pdf"); } catch (e) { toast(e.message); } }
// print straight away: the PDF loads in a hidden frame and the print window opens (no file saved, no new tab)
function printPdf(blob, name) {
  if (matchMedia("(pointer:coarse)").matches) { showPdf(blob, name); return toast("Open the PDF, then Print from its menu", true); }   // phones cannot print from a hidden frame
  document.querySelectorAll("iframe.print-frame").forEach(f => f.remove());
  const url = URL.createObjectURL(blob), f = document.createElement("iframe"); f.className = "print-frame"; f.title = "Print"; f.src = url;
  f.onload = () => setTimeout(() => { try { f.contentWindow.focus(); f.contentWindow.print(); } catch { showPdf(blob, name); } }, 250);
  document.body.appendChild(f); setTimeout(() => { f.remove(); URL.revokeObjectURL(url); }, 10 * 60000); }
function docReady(d, blob) { window.DOCX = d; window.DOCB = blob;
  modal(`<h3>{{check_circle}} ${tx(d.kind === "devis" ? "Quote" : d.kind === "avoir" ? "Credit note" : "Invoice")} ${docNo(d)}</h3><p>${esc(d.client_name || "")} · ${fmtM(mil(d.total_ttc))} TND</p>
  <div class="acts"><button class="pill" onclick="closeModal();printPdf(DOCB,docNo(DOCX)+'.pdf')">{{printer}} Print</button><button class="pill w" onclick="closeModal();showPdf(DOCB,docNo(DOCX)+'.pdf')">{{download}} Open the PDF</button><button class="pill g" onclick="closeModal()">Close</button></div>`);
  setTimeout(() => { const b = document.querySelector("#modal .acts .pill"); if (b) b.focus(); }, 50); }
const docCopy = i => { const d = ROWS.billing[i]; docForm({ ...d, doc_date: null, sale_id: null, manual_no: null }); };
const docConvert = i => { const d = ROWS.billing[i]; docForm({ ...d, kind: "facture", regime: "normale", manual_no: null, notes: undefined, doc_date: null, sale_id: null, title: `Invoice from quote ${docNo(d)}` }); };
async function docDel(i) { const d = ROWS.billing[i], q = d.kind === "devis";
  undoable(q ? `${tx("Quote")} ${docNo(d)} ${tx("removed")}` : `${tx("Invoice")} ${docNo(d)} ${tx("deleted")} · ${tx("its number will be used again")}`,
    async () => { await api("/documents/" + d.id, { method: "DELETE", keepalive: true }); if (page === "billing") billLoad(); }, hideTr(trOf(`docDel(${i})`))); }
// invoice of a sold phone: open it if it exists, otherwise the invoice form already filled with the phone
async function receipt(i) { const d = ROWS.sold[i], s = d.sale || {}, w = warranty(s);
  try { const ex = await api(`/documents/by-sale/${s.id}`).catch(() => null);
    if (ex) { window.DOCX = ex; return modal(`<h3>{{receipt}} Invoice ${docNo(ex)}</h3><p>${esc(ex.client_name)} · ${fmtM(mil(ex.total_ttc))} TND · ${dFR(ex.doc_date)}</p><div class="acts"><button class="pill" onclick="closeModal();docPrint(0,DOCX)">{{printer}} Print</button><button class="pill w" onclick="closeModal();docOpen(0,DOCX)">{{download}} Open the PDF</button><button class="pill g" onclick="closeModal()">Close</button></div>`); }
    try { await lib("QR code", QR_URL, () => typeof qrcode !== "undefined"); } catch {}
    const dn = devSplit(d), desc = [dn.name || "Téléphone", [d.color && (cname(d.color) || d.color), dn.spec].filter(Boolean).join(" · ")].filter(Boolean).join(" — ") + [["IMEI 1", d.imei1], ["IMEI 2", d.imei2], ["S/N", d.serial_number]].filter(x => x[1]).map(([k, x]) => ` | ${k} : ${x}`).join("");
    docForm({ kind: "facture", sale_id: s.id, title: s.invoice_no ? `Invoice T${String(s.invoice_no).padStart(3, "0")}` : "Invoice", client_name: s.client_name || "Client de passage", doc_date: tnDay(new Date(s.sale_date)),
      items: [{ desc, qty: 1, ttc: s.sale_price ?? "" }], notes: `Service Après Vente : Garantie téléphone 1 an (jusqu'au ${wdate(w.end)}), batterie 3 mois (jusqu'au ${wdate(w.bat)}).\nNB: Paiement à la livraison`,
      qr: `NSI|IMEI:${d.imei1 || ""}|SN:${d.serial_number || ""}|DATE:${String(s.sale_date).slice(0, 10)}|GARANTIE:${wdate(w.end)}|BATTERIE:${wdate(w.bat)}` });
  } catch (e) { toast(e.message); } }

// ===================== v19: customers, suppliers, instalments, cash, backups, activity, returns =====================
const today = () => tnDay(new Date());
const plusMonths = (iso, m) => { const d = new Date(iso + "T12:00:00"); d.setMonth(d.getMonth() + m); return tnDay(d); };
const nTND = v => fmtM(mil(v));
const waNum = p => { const d = String(p || "").replace(/\D/g, ""); return d.length === 8 ? "216" + d : d; };   // Tunisian number: 8 digits -> +216
const wa = (phone, text) => window.open(`https://wa.me/${waNum(phone)}?text=${encodeURIComponent(text)}`, "_blank", "noopener");
function emptyRow(cols, icon, title, sub, btn = "") { return `<tr><td colspan="${cols}">${emptyBox(icon, title, sub, btn)}</td></tr>`; }

// ---------- customer autocomplete (Sell page, invoice form, instalment form) ----------
const CUST = {};   // input id -> {list, picked}
function custAuto(id, onPick) { const inp = $(id); if (!inp) return; const dl = id + "_dl"; if (!$(dl)) inp.insertAdjacentHTML("afterend", `<datalist id="${dl}"></datalist>`); inp.setAttribute("list", dl); inp.setAttribute("autocomplete", "off");
  CUST[id] = { list: [], picked: null };
  inp.addEventListener("input", () => { const v = inp.value.trim(), c = CUST[id], hit = c.list.find(x => x.name === v);
    if (hit) { c.picked = hit; return onPick && onPick(hit); } c.picked = null;
    clearTimeout(c.t); if (v.length < 2) return; c.t = setTimeout(async () => { try { c.list = await api("/customers/suggest?q=" + encodeURIComponent(v)); $(dl).innerHTML = c.list.map(x => `<option value="${esc(x.name)}">${esc([x.phone, x.mf].filter(Boolean).join(" · "))}</option>`).join(""); } catch {} }, 200); }); }
const custId = id => (CUST[id] && CUST[id].picked && CUST[id].picked.name === ($(id) || {}).value?.trim()) ? CUST[id].picked.id : null;

// ---------- sold phones: edit the sale (price, client) and cancel it (return) ----------
function editSale(i) { const d = ROWS.sold[i], s = d.sale || {};
  modal(`<h3>{{pencil}} ${esc(d.model || "Sale")}</h3><form class="docf" onsubmit="saveSale(event,'${s.id}')"><label><span>Sale price TND</span><input id="es_price" type="number" step="0.001" min="0" value="${s.sale_price ?? ""}" placeholder="Price TTC"></label>
  <label><span>Client</span><input id="es_client" maxlength="200" value="${esc(s.client_name || "")}"></label><p class="df-err" id="es_err" role="alert"></p><button class="pill lg" type="submit">Save</button></form>`); custAuto("es_client"); }
async function saveSale(ev, id) { ev.preventDefault(); const p = $("es_price").value;
  try { await api("/sales/" + id, { method: "PATCH", body: JSON.stringify({ sale_price: p === "" ? null : +p, client_name: $("es_client").value, ...(custId("es_client") ? { customer_id: custId("es_client") } : {}) }) }); closeModal(); toast("Saved", true); load("sold"); }
  catch (e) { $("es_err").textContent = e.message; } }
function cancelSale(i) { const d = ROWS.sold[i], s = d.sale || {};
  modal(`<h3>{{undo}} Cancel this sale?</h3><p>${esc(d.model || "—")} · ${esc(s.client_name || "—")} · ${s.sale_price != null ? fmt(s.sale_price) : "no price"}</p>
  <p class="mut">The sale stops counting in revenue, margin, warranty and the cash register (refund on today's date). If the sale has an invoice, a credit note (avoir) is made.</p>
  <form class="docf" onsubmit="doCancel(event,'${s.id}')"><label><span>Reason *</span><input id="cs_reason" maxlength="300" placeholder="e.g. Customer returned the phone"></label>
  <label><span>The phone goes back to</span><select id="cs_status"><option value="in_stock">Stock (it can be sold again)</option><option value="repair">Repair list</option><option value="defective">Defective</option></select></label>
  <p class="df-err" id="cs_err" role="alert"></p><button class="pill r lg" type="submit">{{undo}} Cancel the sale</button></form>`); }
async function doCancel(ev, id) { ev.preventDefault(); if (!$("cs_reason").value.trim()) return $("cs_err").textContent = tx("Enter the reason.");
  try { const r = await api(`/sales/${id}/cancel`, { method: "POST", body: JSON.stringify({ reason: $("cs_reason").value, status: $("cs_status").value }) }); closeModal();
    if (r.avoir) { const bytes = await docPdf(pdfDoc(r.avoir)).bytes(); await api(`/documents/${r.avoir.id}/pdf`, { method: "PUT", body: JSON.stringify({ pdf: b64(bytes) }) }); docReady(r.avoir, new Blob([bytes], { type: "application/pdf" })); toast(`Sale cancelled · credit note ${docNo(r.avoir)}`, true); }
    else toast("Sale cancelled", true); load("sold"); } catch (e) { $("cs_err").textContent = e.message; } }

// ---------- Sell page: customer file + "sell on instalments" ----------
function sellExtras() { custAuto("client");
  $("found").querySelector(".found").insertAdjacentHTML("beforeend", `<label class="chk"><input type="checkbox" id="fac" onchange="$('facw').hidden=!this.checked"><span>Sell on instalments (facilité)</span></label>
  <div id="facw" class="grid2 docf" hidden><label><span>Deposit TND</span><input id="fac_dep" type="number" step="0.001" min="0" value="0"></label><label><span>Number of months</span><input id="fac_n" type="number" min="1" max="36" value="3"></label>
  <label><span>Client phone</span><input id="fac_tel" inputmode="tel" maxlength="60"></label><label><span>First due date</span><input id="fac_first" type="date" value="${plusMonths(today(), 1)}"></label></div>`);
  const pill = $("found").querySelector(".found > .pill"); if (pill) $("found").querySelector(".found").appendChild(pill); }

// ---------- Marques: list of brands (offered when adding a phone, and in the Stock filter) ----------
async function brandsPage() { $("v").innerHTML = `<div class="narrow-h"><h2>Brands</h2><small>The brands offered when you add a phone, and in the Stock filter.</small></div>
  <div class="narrow"><form class="card bd-add" onsubmit="brAdd(event)"><label><span>New brand</span><input id="br_new" maxlength="40" autocomplete="off" placeholder="${tx("e.g. Ulefone")}" required></label><button class="pill">{{plus}} Add the brand</button><div id="br_err" class="full"></div></form>
  <div class="card"><table class="tbl flat"><thead><tr><th>Brand</th><th>In stock</th><th class="hide-sm">All phones</th><th></th></tr></thead><tbody id="br_tb"><tr><td colspan="4"><div class="sk"></div></td></tr></tbody></table></div></div>`;
  brLoad(); setTimeout(() => { const i = $("br_new"); if (i) i.focus(); }, 50); }
async function brLoad() { try { const r = await api("/brands"); BRANDS = Array.isArray(r) ? r : []; if (page !== "brands") return;
    $("br_tb").innerHTML = BRANDS.length ? BRANDS.map((b, i) => `<tr><td><b>${esc(b.name)}</b></td><td>${b.in_stock}</td><td class="hide-sm">${b.total}</td><td><div class="acts"><button class="ico" title="Rename" aria-label="Rename" onclick="brRename(${i})">{{pencil}}</button>${b.total ? "" : `<button class="ico danger" title="Delete" aria-label="Delete" onclick="brDel(${i})">{{trash}}</button>`}</div></td></tr>`).join("")
      : `<tr><td colspan="4"><div class="empty"><b>No brand yet</b><small>Add the first one above.</small></div></td></tr>`;
  } catch (e) { $("br_tb").innerHTML = `<tr><td colspan="4"><div class="msg">${esc(e.message)}</div></td></tr>`; } }
async function brAdd(e) { e.preventDefault(); const i = $("br_new"), name = i.value.trim(); if (!name) return;
  try { await api("/brands", { method: "POST", body: JSON.stringify({ name }) }); i.value = ""; $("br_err").innerHTML = ""; toast(`${tx("Brand added:")} ${name}`, true); brLoad(); i.focus(); }
  catch (er) { $("br_err").innerHTML = `<div class="msg">${esc(tx(er.message))}</div>`; } }
function brRename(i) { const b = BRANDS[i]; window.BRX = b; modal(`<h3>{{pencil}} ${tx("Rename the brand")}</h3><p class="mut">${tx("The phones of this brand are renamed too.")}</p>
  <form onsubmit="brRenameGo(event)"><label><span>Brand</span><input id="br_ren" maxlength="40" value="${esc(b.name)}" required></label><div id="br_rerr"></div><div class="acts"><button class="pill">{{check}} Save</button><button type="button" class="pill g" onclick="closeModal()">Close</button></div></form>`);
  setTimeout(() => { const x = $("br_ren"); if (x) { x.focus(); x.select(); } }, 50); }
async function brRenameGo(e) { e.preventDefault(); const name = $("br_ren").value.trim();
  try { await api("/brands/" + BRX.id, { method: "PATCH", body: JSON.stringify({ name }) }); closeModal(); toast("Saved", true); brLoad(); } catch (er) { $("br_rerr").innerHTML = `<div class="msg">${esc(tx(er.message))}</div>`; } }
async function brDel(i) { const b = BRANDS[i];
  undoable(`${tx("Brand")} ${b.name} ${tx("deleted")}`, async () => { await api("/brands/" + b.id, { method: "DELETE", keepalive: true }); if (page === "brands") brLoad(); }, hideTr(trOf(`brDel(${i})`))); }

// ---------- Clients ----------
const CU = { page: 1, q: "" };
function customersPage() { $("v").innerHTML = `<div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search name, phone, MF…" value="${esc(CU.q)}" oninput="clearTimeout(window.tcu);window.tcu=setTimeout(()=>{CU.q=this.value;CU.page=1;cuLoad()},250)"></div>
  <button class="pill" onclick="custForm()">{{plus}} New customer</button></div><div class="scroll"><table class="tbl"><thead><tr><th>Customer</th><th>Phone</th><th>Address</th><th>MF</th><th></th></tr></thead><tbody id="tb"></tbody></table></div><div class="pager" id="pg"></div></div>`; cuLoad(); }
async function cuLoad() { const size = psize("customers"), p = new URLSearchParams({ page: CU.page, page_size: size }); if (CU.q) p.set("q", CU.q);
  try { const r = await api("/customers?" + p); ROWS.customers = r.items;
    $("tb").innerHTML = r.items.map((c, i) => `<tr><td><b>${esc(c.name)}</b>${c.notes ? `<br><small>${esc(c.notes.slice(0, 60))}</small>` : ""}</td><td>${esc(c.phone || "—")}</td><td><small>${esc((c.address || "—").split("\n")[0])}</small></td><td><small>${esc(c.mf || "—")}</small></td>
      <td><div class="acts"><button class="pill w" onclick="custView(${i})">{{eye}} History</button><button class="ico" title="Edit" aria-label="Edit" onclick="custForm(${i})">{{pencil}}</button>${c.phone ? `<button class="ico" title="WhatsApp" aria-label="WhatsApp" onclick="wa('${esc(c.phone)}','')">{{message}}</button>` : ""}<button class="ico danger" title="Delete" aria-label="Delete" onclick="custDel(${i})">{{trash}}</button></div></td></tr>`).join("")
      || emptyRow(5, "users", CU.q ? "No customer matches" : "No customer yet", CU.q ? "Change or clear the search." : "Customers are added here, or automatically when you make an invoice.", CU.q ? "" : `<button class="pill" onclick="custForm()">{{plus}} ${tx("New customer")}</button>`);
    $("pg").innerHTML = pager("customers", CU, r.total, cuLoad); } catch (e) { toast(e.message); } }
function custForm(i) { const c = i == null ? {} : ROWS.customers[i], v = k => esc(c[k] || "");
  modal(`<h3>${c.id ? "Edit customer" : "New customer"}</h3><form class="docf" onsubmit="custSave(event,'${c.id || ""}')"><div class="grid2"><label class="full"><span>Name *</span><input id="cu_name" maxlength="200" value="${v("name")}"></label>
  <label><span>Phone</span><input id="cu_phone" inputmode="tel" maxlength="60" value="${v("phone")}"></label><label><span>MF (tax number)</span><input id="cu_mf" maxlength="60" value="${v("mf")}"></label>
  <label class="full"><span>Address</span><textarea id="cu_addr" rows="2" maxlength="400">${v("address")}</textarea></label><label class="full"><span>Notes</span><textarea id="cu_notes" rows="2" maxlength="1000">${v("notes")}</textarea></label></div>
  <p class="df-err" id="cu_err" role="alert"></p><button class="pill lg" type="submit">Save</button></form>`); }
async function custSave(ev, id) { ev.preventDefault(); if (!$("cu_name").value.trim()) return $("cu_err").textContent = tx("Enter the client name.");
  const body = { name: $("cu_name").value, phone: $("cu_phone").value, mf: $("cu_mf").value, address: $("cu_addr").value, notes: $("cu_notes").value };
  try { await api("/customers" + (id ? "/" + id : ""), { method: id ? "PATCH" : "POST", body: JSON.stringify(body) }); closeModal(); toast("Saved", true); cuLoad(); } catch (e) { $("cu_err").textContent = e.message; } }
async function custDel(i) { const c = ROWS.customers[i];
  undoable(`${c.name} ${tx("removed from the customer file")}`, async () => { await api("/customers/" + c.id, { method: "DELETE", keepalive: true }); if (page === "customers") cuLoad(); }, hideTr(trOf(`custDel(${i})`))); }
async function custView(i) { const c = ROWS.customers[i]; try { const h = await api(`/customers/${c.id}/history`); window.CDOCS = h.documents;
    const sec = (t, n, body) => `<h4 class="df-h">${t} <small>${n}</small></h4>${body || '<p class="mut">—</p>'}`;
    const tbl = rows => rows.length ? `<table class="tbl flat mini">${rows.join("")}</table>` : "";
    modal(`<h3>{{user}} ${esc(c.name)}</h3><p class="mut">${esc([c.phone, c.mf, (c.address || "").replace(/\n/g, ", ")].filter(Boolean).join(" · ") || "—")}</p>
    ${sec("Phones bought", h.sales.length, tbl(h.sales.map(s => `<tr><td><b>${esc((s.devices || {}).model || "—")}</b><br><small>${esc((s.devices || {}).imei1 || "")}</small></td><td><small>${dshort(s.sale_date)}</small></td><td style="text-align:right">${s.cancelled_at ? '<span class="b b-non_autorise">Cancelled</span>' : `<b>${fmt(s.sale_price)}</b>`}</td></tr>`)))}
    ${sec("Invoices and quotes", h.documents.length, tbl(h.documents.map((d, k) => `<tr><td><b>${docNo(d)}</b><br><small>${dFR(d.doc_date)}</small></td><td style="text-align:right"><b>${nTND(d.total_ttc)} TND</b></td><td style="text-align:right"><button class="pill w" onclick="closeModal();docOpen(0,CDOCS[${k}])">{{download}} PDF</button></td></tr>`)))}
    ${sec("Repairs", h.repairs.length, tbl(h.repairs.map(r => `<tr><td><b>${esc(r.model || "—")}</b><br><small>${esc(r.issue || "")}</small></td><td><small>${dshort(r.received_at)}</small></td><td style="text-align:right"><span class="b rb-${r.status}">${RS[r.status] || r.status}</span></td></tr>`)))}
    ${sec("Instalments", h.instalments.length, tbl(h.instalments.map(p => `<tr><td><b>${esc(p.description)}</b><br><small>${dshort(p.created_at)}</small></td><td style="text-align:right"><b>${nTND(p.total)} TND</b></td><td style="text-align:right"><small>${p.closed_at ? "Closed" : "In progress"}</small></td></tr>`)))}`);
    const b = document.querySelector("#modal .box"); if (b) b.classList.add("wide"); } catch (e) { toast(e.message); } }

// ---------- Fournisseurs ----------
const SU = { q: "" };
async function suppliersPage() { $("v").innerHTML = '<div class="card sk"></div>';
  try { const r = await api("/suppliers"); ROWS.suppliers = r; const T = k => r.reduce((t, x) => t + (x[k] || 0), 0);
    $("v").innerHTML = `<div class="kpis k4">${[["Bought (purchase value)", T("bought_value"), "TND"], ["Margin on sold phones", T("margin"), "TND"], ["Paid to suppliers", T("paid"), "TND"], ["Still owed", T("owed"), "TND", "hero"]].map(([l, v, u, c]) => `<div class="card kpi ${c || ""}"><span class="k-l">${l}</span><div class="k-v"><span data-n="${v}">0</span><em>${u}</em></div></div>`).join("")}</div>
    <div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search a supplier…" value="${esc(SU.q)}" oninput="SU.q=this.value;suRender()"></div><button class="pill" onclick="supPay()">{{plus}} Record a payment</button></div>
    <div class="scroll"><table class="tbl"><thead><tr><th>Supplier</th><th>Phones bought</th><th>In stock / sold</th><th>Margin</th><th>Paid</th><th>Still owed</th><th></th></tr></thead><tbody id="tb"></tbody></table></div></div>`; suRender(); countUp(); } catch (e) { toast(e.message); } }
function suRender() { const q = SU.q.trim().toLowerCase();
  $("tb").innerHTML = ROWS.suppliers.map((s, i) => [s, i]).filter(([s]) => !q || s.name.toLowerCase().includes(q)).map(([s, i]) => `<tr><td><b>${esc(s.name)}</b><br><small>${s.last_purchase ? "Last purchase " + dshort(s.last_purchase) : ""}</small></td>
    <td><b>${s.bought}</b><br><small>${nTND(s.bought_value)} TND${s.no_price ? ` · ${s.no_price} without price` : ""}</small></td><td>${s.in_stock} / ${s.sold}</td><td><b class="pr">${nTND(s.margin)}</b></td><td>${nTND(s.paid)}</td>
    <td><b class="${s.owed > 0 ? "owe" : ""}">${nTND(s.owed)} TND</b></td><td><div class="acts"><button class="pill w" onclick="supView(${i})">{{eye}} Details</button><button class="ico" title="Record a payment" aria-label="Record a payment" onclick="supPay(${i})">{{wallet}}</button></div></td></tr>`).join("")
    || emptyRow(7, "truck", "No supplier", "Suppliers come from the phones you add (field Supplier)."); }
function supPay(i) { const s = i == null ? null : ROWS.suppliers[i];
  modal(`<h3>{{wallet}} Payment to a supplier</h3><form class="docf" onsubmit="supPaySave(event)"><label><span>Supplier *</span><input id="sp_name" list="sp_list" maxlength="200" value="${esc(s ? s.name : "")}"><datalist id="sp_list">${(ROWS.suppliers || []).map(x => `<option value="${esc(x.name)}">`).join("")}</datalist></label>
  <div class="grid2"><label><span>Amount TND *</span><input id="sp_amt" type="number" step="0.001" min="0.001" ${s && s.owed > 0 ? `placeholder="Still owed: ${nTND(s.owed)}"` : ""}></label><label><span>Date</span><input id="sp_date" type="date" value="${today()}"></label></div>
  <label><span>Note</span><input id="sp_note" maxlength="300"></label><p class="df-err" id="sp_err" role="alert"></p><button class="pill lg" type="submit">Save the payment</button></form>`); }
async function supPaySave(ev) { ev.preventDefault(); const a = +$("sp_amt").value; if (!$("sp_name").value.trim() || !(a > 0)) return $("sp_err").textContent = tx("Enter the supplier and the amount.");
  try { await api("/suppliers/payments", { method: "POST", body: JSON.stringify({ supplier_name: $("sp_name").value, amount: a, paid_at: $("sp_date").value || null, note: $("sp_note").value || null }) }); closeModal(); toast("Saved", true); if (page === "suppliers") suppliersPage(); } catch (e) { $("sp_err").textContent = e.message; } }
async function supView(i) { const s = ROWS.suppliers[i]; try { const d = await api("/suppliers/detail?name=" + encodeURIComponent(s.name)); window.SPAY = d.payments;
    modal(`<h3>{{truck}} ${esc(s.name)}</h3><div class="df-tot sup-tot"><span>Phones bought</span><b>${s.bought} · ${nTND(s.bought_value)} TND</b><span>Paid</span><b>${nTND(s.paid)} TND</b><span class="t">Still owed</span><b class="t">${nTND(s.owed)} TND</b></div>
    <h4 class="df-h">Payments <small>${d.payments.length}</small></h4>${d.payments.length ? `<table class="tbl flat mini">${d.payments.map((p, k) => `<tr><td>${dFR(p.paid_at)}</td><td><small>${esc(p.note || "")}</small></td><td style="text-align:right"><b>${nTND(p.amount)} TND</b></td><td style="text-align:right"><button class="ico danger" title="Delete" aria-label="Delete" onclick="supPayDel(${k},${i})">{{trash}}</button></td></tr>`).join("")}</table>` : '<p class="mut">—</p>'}
    <button class="pill g" onclick="supPay(${i})">{{plus}} Record a payment</button>
    <h4 class="df-h">Phones <small>${d.phones.length}</small></h4><table class="tbl flat mini">${d.phones.map(p => `<tr><td><b>${esc(p.model || "—")}</b><br><small>${esc(p.imei1 || p.serial_number || "")}</small></td><td><small>${dshort(p.purchase_date)}</small></td><td style="text-align:right">${fmt(p.purchase_price)}<br><small>${p.sale ? "Sold " + fmt(p.sale.sale_price) : p.status === "in_stock" ? "In stock" : esc(p.status)}</small></td></tr>`).join("")}</table>`);
    const b = document.querySelector("#modal .box"); if (b) b.classList.add("wide"); } catch (e) { toast(e.message); } }
async function supPayDel(k, i) { const p = SPAY[k];
  undoable(`${tx("Payment of")} ${nTND(p.amount)} TND ${tx("removed")}`, async () => { await api("/suppliers/payments/" + p.id, { method: "DELETE", keepalive: true }); await suppliersPage(); const j = ROWS.suppliers.findIndex(x => x.name === ROWS.suppliers[i]?.name); supView(j < 0 ? i : j); }, hideTr(trOf(`supPayDel(${k},`))); }

// ---------- Facilités (instalments) ----------
const IN = { f: "all", page: 1, q: "" };
const ING = [["active", "calendar", "In progress", "info"], ["late", "alert", "Late", "bad"], ["closed", "check_circle", "Paid / closed", "ok"]];
function instalmentsPage() { $("v").innerHTML = `<div class="tl-cards in-cards">${ING.map(([k, n, l, t]) => `<button type="button" class="card tj-card ${t}${IN.f === k ? " on" : ""}" aria-pressed="${IN.f === k}" onclick="inSet('${k}')"><span class="k-ic ${t}">{{${n}}}</span><span class="tj-l">${l}</span><b class="big" id="inn_${k}">…</b></button>`).join("")}
  <div class="card tj-card"><span class="k-ic">{{wallet}}</span><span class="tj-l">To collect</span><b class="big"><span id="inn_due">…</span> <em>TND</em></b></div></div>
  <div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search client, phone, product…" value="${esc(IN.q)}" oninput="clearTimeout(window.tin);window.tin=setTimeout(()=>{IN.q=this.value;IN.page=1;inLoad()},250)"></div>
  <button type="button" class="pill ${IN.f === "all" ? "on" : "g"}" onclick="inSet('all')">All</button><button class="pill" onclick="planForm()">{{plus}} New instalment plan</button></div>
  <div class="scroll"><table class="tbl"><thead><tr><th>Client</th><th>Product</th><th>Paid</th><th>Next due</th><th></th></tr></thead><tbody id="tb"></tbody></table></div><div class="pager" id="pg"></div></div>`; inLoad(); }
function inSet(k) { IN.f = k; IN.page = 1; instalmentsPage(); }
async function inLoad() { const size = psize("instalments"), p = new URLSearchParams({ status: IN.f, page: IN.page, page_size: size }); if (IN.q) p.set("q", IN.q);
  try { const r = await api("/instalments?" + p); ROWS.instalments = r.items;
    for (const [k] of ING) { const e = $("inn_" + k); if (e) e.textContent = r.counts[k] ?? 0; } const e = $("inn_due"); if (e) e.textContent = nTND(r.counts.to_collect);
    $("tb").innerHTML = r.items.map((x, i) => { const pct = Math.min(100, Math.round(x.paid / x.total * 100)), nd = x.next_due;
      return `<tr><td><b>${esc(x.client_name)}</b><br><small>${esc(x.client_phone || "—")}</small></td><td>${esc(x.description)}<br><small>${nTND(x.total)} TND · ${x.months} months</small></td>
      <td><b>${nTND(x.paid)}</b> <small>/ ${nTND(x.total)}</small><div class="prog"><i style="width:${pct}%"></i></div><small>Remaining ${nTND(x.remaining)} TND</small></td>
      <td>${x.status === "closed" ? '<span class="b b-autorise">Paid</span>' : nd ? `<b class="${x.status === "late" ? "owe" : ""}">${dFR(nd.due)}</b><br><small>${nTND(nd.amount)} TND${x.status === "late" ? ` · ${x.days_late} days late` : ""}</small>` : "—"}</td>
      <td><div class="acts">${x.status !== "closed" ? `<button class="pill w" onclick="payForm(${i})">{{wallet}} Payment</button>` : ""}<button class="ico" title="Details" aria-label="Details" onclick="planView('${x.id}')">{{eye}}</button>${x.client_phone && x.status !== "closed" ? `<button class="ico" title="WhatsApp reminder" aria-label="WhatsApp reminder" onclick="planRemind(${i})">{{message}}</button>` : ""}<button class="ico danger" title="Delete" aria-label="Delete" onclick="planDel(${i})">{{trash}}</button></div></td></tr>`; }).join("")
      || emptyRow(5, "calendar", IN.q ? "Nothing matches" : "No instalment plan here", IN.q ? "Change or clear the search." : "Sell on instalments from the Sell page, or create a plan with the button above.", IN.q ? "" : `<button class="pill g" onclick="go('sell')">{{banknote}} ${tx("Sell on instalments")}</button>`);
    $("pg").innerHTML = pager("instalments", IN, r.total, inLoad); } catch (e) { toast(e.message); } }
function planForm(pre = {}) { modal(`<h3>{{calendar}} New instalment plan</h3><form class="docf" onsubmit="planSave(event)"><div class="grid2"><label class="full"><span>Client name *</span><input id="pl_name" maxlength="200" value="${esc(pre.client_name || "")}"></label>
  <label><span>Client phone</span><input id="pl_phone" inputmode="tel" maxlength="60" value="${esc(pre.client_phone || "")}"></label><label><span>Product *</span><input id="pl_desc" maxlength="400" value="${esc(pre.description || "")}"></label>
  <label><span>Total TND *</span><input id="pl_total" type="number" step="0.001" min="0.001" value="${pre.total ?? ""}" oninput="planCalc()"></label><label><span>Deposit TND</span><input id="pl_dep" type="number" step="0.001" min="0" value="0" oninput="planCalc()"></label>
  <label><span>Number of months *</span><input id="pl_n" type="number" min="1" max="36" value="3" oninput="planCalc()"></label><label><span>First due date</span><input id="pl_first" type="date" value="${plusMonths(today(), 1)}"></label>
  <label class="full"><span>Notes</span><textarea id="pl_notes" rows="2" maxlength="1000"></textarea></label></div><p class="mut" id="pl_calc"></p><p class="df-err" id="pl_err" role="alert"></p><button class="pill lg" type="submit">Create the plan</button></form>`);
  custAuto("pl_name", c => { if (c.phone) $("pl_phone").value = c.phone; }); planCalc(); }
function planCalc() { const t = mil($("pl_total").value), d = mil($("pl_dep").value), n = Math.max(1, parseInt($("pl_n").value) || 1); $("pl_calc").textContent = t > d ? tx("Monthly payment:") + " " + fmtM(Math.round((t - d) / n)) + " TND × " + n : ""; }
async function planSave(ev) { ev.preventDefault(); const t = +$("pl_total").value, d = +$("pl_dep").value || 0, n = parseInt($("pl_n").value);
  if (!$("pl_name").value.trim() || !$("pl_desc").value.trim() || !(t > 0) || !(n >= 1)) return $("pl_err").textContent = tx("Enter the client, the product, the total and the months.");
  if (d >= t) return $("pl_err").textContent = tx("The deposit must be smaller than the total");
  try { await api("/instalments", { method: "POST", body: JSON.stringify({ client_name: $("pl_name").value, client_phone: $("pl_phone").value || null, description: $("pl_desc").value, total: t, deposit: d, months: n, first_due: $("pl_first").value || null, notes: $("pl_notes").value || null, customer_id: custId("pl_name") }) });
    closeModal(); toast("Saved", true); if (page === "instalments") inLoad(); } catch (e) { $("pl_err").textContent = e.message; } }
function payForm(i) { const x = ROWS.instalments[i], nd = x.next_due || {};
  modal(`<h3>{{wallet}} Payment · ${esc(x.client_name)}</h3><p class="mut">${esc(x.description)} · ${tx("Remaining")} ${nTND(x.remaining)} TND</p><form class="docf" onsubmit="paySave(event,'${x.id}')"><div class="grid2">
  <label><span>Amount TND *</span><input id="py_amt" type="number" step="0.001" min="0.001" value="${nd.amount ? (x.status === "late" ? Math.min(x.late_amount, x.remaining) : nd.amount).toFixed(3) : ""}"></label><label><span>Date</span><input id="py_date" type="date" value="${today()}"></label></div>
  <label><span>Note</span><input id="py_note" maxlength="300"></label><p class="df-err" id="py_err" role="alert"></p><button class="pill lg" type="submit">Save the payment</button></form>`); }
async function paySave(ev, id) { ev.preventDefault(); const a = +$("py_amt").value; if (!(a > 0)) return $("py_err").textContent = tx("Enter the amount.");
  try { await api(`/instalments/${id}/payments`, { method: "POST", body: JSON.stringify({ amount: a, paid_at: $("py_date").value || null, note: $("py_note").value || null }) }); closeModal(); toast("Saved", true); inLoad(); } catch (e) { $("py_err").textContent = e.message; } }
async function planView(id) { try { const p = await api("/instalments/" + id); window.PPAY = p.payments; let left = p.paid - p.deposit;
    modal(`<h3>{{calendar}} ${esc(p.client_name)}</h3><p class="mut">${esc(p.description)}${p.client_phone ? " · " + esc(p.client_phone) : ""}</p>
    <div class="df-tot sup-tot"><span>Total</span><b>${nTND(p.total)} TND</b><span>Deposit</span><b>${nTND(p.deposit)} TND</b><span>Paid</span><b>${nTND(p.paid)} TND</b><span class="t">Remaining</span><b class="t">${nTND(p.remaining)} TND</b></div>
    <h4 class="df-h">Schedule</h4><table class="tbl flat mini">${p.schedule.map(r => { left -= r.amount; const ok = left >= -0.0005, late = !ok && r.due < today(); return `<tr><td>${dFR(r.due)}</td><td style="text-align:right">${nTND(r.amount)} TND</td><td style="text-align:right">${ok ? '<span class="b b-autorise">Paid</span>' : late ? '<span class="b b-non_autorise">Late</span>' : '<span class="b b-a_verifier">To pay</span>'}</td></tr>`; }).join("")}</table>
    <h4 class="df-h">Payments <small>${p.payments.length}</small></h4>${p.payments.length ? `<table class="tbl flat mini">${p.payments.map((x, k) => `<tr><td>${dshort(x.paid_at)}</td><td><small>${esc(x.note || "")}</small></td><td style="text-align:right"><b>${nTND(x.amount)} TND</b></td><td style="text-align:right"><button class="ico danger" title="Delete" aria-label="Delete" onclick="payDel(${k},'${p.id}')">{{trash}}</button></td></tr>`).join("")}</table>` : '<p class="mut">—</p>'}`); } catch (e) { toast(e.message); } }
async function payDel(k, pid) { const x = PPAY[k];
  undoable(`${tx("Payment of")} ${nTND(x.amount)} TND ${tx("removed")}`, async () => { await api("/instalments/payments/" + x.id, { method: "DELETE", keepalive: true }); planView(pid); if (page === "instalments") inLoad(); }, hideTr(trOf(`payDel(${k},`))); }
function planRemind(i) { const x = ROWS.instalments[i], nd = x.next_due || {};
  wa(x.client_phone, `Bonjour ${x.client_name}, ${SHOP.name} vous rappelle l'échéance de votre facilité (${x.description}) : ${nTND(x.status === "late" ? x.late_amount : nd.amount)} TND${nd.due ? " prévue le " + dFR(nd.due) : ""}. Reste à payer : ${nTND(x.remaining)} TND. Merci.`); }
async function planDel(i) { const x = ROWS.instalments[i];
  undoable(`${tx("Instalment plan of")} ${x.client_name} ${tx("deleted")}`, async () => { await api("/instalments/" + x.id, { method: "DELETE", keepalive: true }); if (page === "instalments") inLoad(); }, hideTr(trOf(`planDel(${i})`))); }

// ---------- Caisse (cash register) ----------
const CP = [["7d", "Last 7 days"], ["month", "This month"], ["year", "This year"], ["custom", "Custom dates"]];
const CA = { p: "month", from: "", to: "" };
function cashRange() { const t = today(); if (CA.p === "custom" && CA.from && CA.to) return [CA.from, CA.to]; return CA.p === "7d" ? periodRange("7d") : CA.p === "year" ? periodRange("year") : periodRange("month"); }
function cashPage() { const [a, b] = cashRange();
  $("v").innerHTML = `<div class="dash-h"><div><h2>Cash register</h2><small>Money received: sales, repairs, instalment payments — minus refunds.</small></div>
  <div class="period" role="group" aria-label="Period">${CP.map(([k, l]) => `<button type="button" class="${k === CA.p ? "on" : ""}" aria-pressed="${k === CA.p}" onclick="CA.p='${k}';cashPage()">${l}</button>`).join("")}</div></div>
  ${CA.p === "custom" ? `<div class="card cash-custom"><label><span>From</span><input type="date" id="ca_from" value="${CA.from || a}"></label><label><span>To</span><input type="date" id="ca_to" value="${CA.to || b}"></label><button class="pill" onclick="CA.from=$('ca_from').value;CA.to=$('ca_to').value;cashPage()">Show</button></div>` : ""}
  <div class="kpis k4" id="ca_k"></div><div class="card"><div class="card-h"><h3>${dFR(a)} – ${dFR(b)}</h3><button class="pill g" onclick="cashPdf()">{{printer}} PDF</button></div>
  <div class="scroll"><table class="tbl"><thead><tr><th>Day</th><th>Sales</th><th>Repairs</th><th>Instalments</th><th>Refunds</th><th>Total</th></tr></thead><tbody id="tb"></tbody></table></div></div>`; cashLoad(a, b); }
async function cashLoad(a, b) { try { const r = await api(`/cash?date_from=${a}&date_to=${b}`); window.CASH = r; const t = r.totals;
    $("ca_k").innerHTML = [["Total received", t.total, t.refunds ? `${tx("Refunds")} -${nTND(t.refunds)} TND` : "", "hero"], ["Sales", t.sales, `${t.sales_count} sales`], ["Repairs", t.repairs, `${t.repairs_count} repairs`], ["Instalments", t.instalments, `${t.instalments_count} payments`]]
      .map(([l, v, s, c]) => `<div class="card kpi ${c || ""}"><span class="k-l">${l}</span><div class="k-v"><span data-n="${v}">0</span><em>TND</em></div><div class="k-s">${s}</div></div>`).join("");
    const day = d => new Date(d + "T12:00:00").toLocaleDateString(LANG === "fr" ? "fr-FR" : "en-GB", { weekday: "short", day: "2-digit", month: "2-digit", year: "numeric" }), z = (v, n) => v ? `${nTND(v)}<br><small>${n}</small>` : '<small class="mut">—</small>';
    $("tb").innerHTML = r.days.map(d => `<tr><td><b>${day(d.date)}</b></td><td>${z(d.sales, d.sales_count)}</td><td>${z(d.repairs, d.repairs_count)}</td><td>${z(d.instalments, d.instalments_count)}</td><td>${d.refunds ? `<span class="owe">-${nTND(d.refunds)}</span>` : '<small class="mut">—</small>'}</td><td><b>${nTND(d.total)} TND</b></td></tr>`).join("")
      + (r.days.length ? `<tr class="tot-row"><td><b>Total</b></td><td><b>${nTND(t.sales)}</b></td><td><b>${nTND(t.repairs)}</b></td><td><b>${nTND(t.instalments)}</b></td><td><b>${t.refunds ? "-" + nTND(t.refunds) : "—"}</b></td><td><b>${nTND(t.total)} TND</b></td></tr>` : emptyRow(6, "wallet", "No money received in this period", "Choose another period."));
    countUp(); } catch (e) { toast(e.message); } }
async function cashPdf() { const r = window.CASH; if (!r) return; const p = new Pdf(), L = 15, R = 195, t = r.totals; let y = 20;
  const head = () => { p.text(L, y, SHOP.name, { bold: true, size: 10 }); p.text(R, y, "CAISSE", { bold: true, size: 14, align: "right" }); y += 5; p.text(L, y, SHOP.line + " · Tél : " + SHOP.tel, { size: 8.5 }); p.text(R, y, `Du ${dFR(r.from)} au ${dFR(r.to)}`, { size: 9, align: "right" }); y += 10; };
  const C = [[L, "Jour", "left"], [L + 58, "Ventes"], [L + 85, "Réparations"], [L + 115, "Facilités"], [L + 145, "Remboursements"], [R, "Total"]];
  const th = () => { p.rect(L, y - 4.3, R - L, 6, { fill: .9 }); C.forEach(([x, l, a]) => p.text(a ? x + 1.5 : x - 1.5, y, l, { bold: true, size: 8.5, align: a || "right" })); y += 6; };
  head(); th();
  r.days.forEach(d => { if (y > 270) { p.addPage(); y = 20; th(); } const v = [dFR(d.date), d.sales ? fmtM(mil(d.sales)) : "", d.repairs ? fmtM(mil(d.repairs)) : "", d.instalments ? fmtM(mil(d.instalments)) : "", d.refunds ? "-" + fmtM(mil(d.refunds)) : "", fmtM(mil(d.total))];
    C.forEach(([x, , a], k) => p.text(a ? x + 1.5 : x - 1.5, y, v[k], { size: 8.5, align: a || "right" })); p.line(L, y + 1.6, R, y + 1.6, .2); y += 5.2; });
  if (y > 250) { p.addPage(); y = 20; } y += 4; p.rect(L, y - 4.3, R - L, 6.5, { lw: .8 });
  [["TOTAL", "left"], [fmtM(mil(t.sales))], [fmtM(mil(t.repairs))], [fmtM(mil(t.instalments))], [t.refunds ? "-" + fmtM(mil(t.refunds)) : ""], [fmtM(mil(t.total)) + " TND"]].forEach(([s, a], k) => p.text(a ? C[k][0] + 1.5 : C[k][0] - 1.5, y, s, { bold: true, size: 9, align: a || "right" }));
  y += 12; p.text(L, y, `${t.sales_count} ventes · ${t.repairs_count} réparations · ${t.instalments_count} paiements de facilités${t.refunds_count ? ` · ${t.refunds_count} remboursements` : ""}`, { size: 9 });
  p.text(L, y + 6, `Total encaissé en lettres : ${inWords(mil(t.total))}`, { size: 9, bold: true }); p.text(L, 287, "Édité le " + new Date().toLocaleString("fr-FR", { timeZone: "Africa/Tunis" }), { size: 7.5, gray: .5 });
  showPdf(new Blob([await p.bytes()], { type: "application/pdf" }), `Caisse-${r.from}-${r.to}.pdf`); }

// ---------- monthly report (Outils) ----------
async function monthReport() { const m = ($("mr_month") || {}).value; if (!m) return toast("Choose a month");
  try { const r = await api("/reports/monthly?month=" + m), a = r.this, b = r.prev, p = new Pdf(), L = 15, R = 195; let y = 20;
    const mname = s => new Date(s + "-15T12:00:00").toLocaleDateString("fr-FR", { month: "long", year: "numeric" });
    p.text(L, y, SHOP.name, { bold: true, size: 10 }); p.text(R, y, "RAPPORT MENSUEL", { bold: true, size: 14, align: "right" }); y += 5; p.text(L, y, SHOP.line + " · Tél : " + SHOP.tel, { size: 8.5 }); p.text(R, y, mname(m), { bold: true, size: 11, align: "right" }); y += 14;
    const pct = (x, z) => z ? ((x - z) / Math.abs(z) * 100).toFixed(0).replace(/^(?!-)/, "+") + " %" : "—";
    const rows = [["Ventes (nombre)", a.sales_count, b.sales_count, 0], ["Chiffre d'affaires TTC", a.revenue, b.revenue, 1], ["Marge brute", a.margin, b.margin, 1], ["Encaissé (caisse)", a.cash, b.cash, 1], ["Réparations livrées", a.repairs_count, b.repairs_count, 0],
      ["Réparations (montant)", a.repairs, b.repairs, 1], ["Paiements de facilités", a.instalments, b.instalments, 1], ["Retours / ventes annulées", a.refunds_count, b.refunds_count, 0], ["Téléphones achetés", a.bought_count, b.bought_count, 0], ["Valeur des achats", a.bought_value, b.bought_value, 1]];
    p.rect(L, y - 4.3, R - L, 6, { fill: .9 }); [[L + 1.5, "Indicateur", "left"], [125, mname(m)], [160, mname(r.prev.month)], [R - 1.5, "Évolution"]].forEach(([x, l, al]) => p.text(x, y, l, { bold: true, size: 8.5, align: al || "right" })); y += 6.5;
    rows.forEach(([l, x, z, money]) => { const f = v => money ? fmtM(mil(v)) : String(v); p.text(L + 1.5, y, l, { size: 9 }); p.text(125, y, f(x), { size: 9, bold: true, align: "right" }); p.text(160, y, f(z), { size: 9, align: "right" }); p.text(R - 1.5, y, pct(x, z), { size: 9, align: "right" }); p.line(L, y + 1.8, R, y + 1.8, .2); y += 5.8; });
    if (a.no_price) { y += 2; p.text(L, y, `Attention : ${a.no_price} vente(s) sans prix ce mois-ci (comptées 0).`, { size: 8.5, gray: .35 }); y += 4; }
    y += 8; p.text(L, y, "Modèles les plus vendus", { bold: true, size: 10.5 }); y += 6;
    (a.top_models.length ? a.top_models : [{ model: "—", count: 0, revenue: 0 }]).forEach((t, k) => { p.text(L + 1.5, y, `${k + 1}. ${t.model}`, { size: 9 }); p.text(150, y, `${t.count} vendu${t.count > 1 ? "s" : ""}`, { size: 9, align: "right" }); p.text(R - 1.5, y, fmtM(mil(t.revenue)) + " TND", { size: 9, align: "right" }); y += 5.2; });
    y += 8; p.text(L, y, "Stock aujourd'hui", { bold: true, size: 10.5 }); y += 6;
    [["Téléphones en stock", r.stock.count], ["Valeur du stock (prix d'achat)", fmtM(mil(r.stock.value)) + " TND"], ["Stock lent (30 jours et plus)", r.stock.slow], ["Parallèles à vérifier sur Sajalni", r.stock.to_check]].forEach(([l, v]) => { p.text(L + 1.5, y, l, { size: 9 }); p.text(R - 1.5, y, String(v), { size: 9, bold: true, align: "right" }); y += 5.2; });
    p.text(L, 287, "Édité le " + new Date().toLocaleString("fr-FR", { timeZone: "Africa/Tunis" }), { size: 7.5, gray: .5 });
    showPdf(new Blob([await p.bytes()], { type: "application/pdf" }), `Rapport-${m}.pdf`); } catch (e) { toast(e.message); } }

// ---------- Sauvegardes ----------
async function backupsPage() { $("v").innerHTML = '<div class="card sk"></div>';
  let last = {}, hist = { items: [] }; try { [last, hist] = await Promise.all([api("/backup/last"), api("/activity?kind=backup&page_size=10").catch(() => ({ items: [] }))]); } catch {}
  if (page !== "backups") return;
  const days = last.created_at ? Math.floor((Date.now() - new Date(last.created_at)) / 864e5) : null, late = days == null || days > 7;
  $("v").innerHTML = `<div class="narrow-h"><h2>Backups</h2><small>All your data (phones, sales, invoices, customers, repairs, instalments, suppliers) in one Excel file.</small></div>
  <div class="narrow bkp">
  <div class="card bkp-st ${late ? "warn" : "ok"}"><span class="k-ic ${late ? "warn" : "ok"}">{{${late ? "alert" : "check_circle"}}}</span><div><b>${days == null ? tx("No backup yet") : days === 0 ? tx("Last backup: today") : `${tx("Last backup:")} ${days} ${tx("days ago")}`}</b><small>${last.created_at ? fdate(last.created_at) : tx("Make one now and keep it somewhere safe.")}</small></div></div>
  <div class="bkp-acts two">
    <div class="card bkp-a"><span class="d-ic">{{download}}</span><b>Download the data</b><p>One Excel file with all your data on one sheet, one table under the other: stock, sold phones, sales, invoices, customers, suppliers... Copy it to a USB key or Google Drive.</p><button class="pill" id="bk_dl" onclick="bkDownload()">{{download}} Download Excel</button><button class="lnk" onclick="bkJson()">Technical copy (JSON)</button></div>
    <div class="card bkp-a"><span class="d-ic">{{message}}</span><b>Send on WhatsApp</b><p>The app prepares the Excel file and opens WhatsApp: you choose the contact and press send.</p><button class="pill w" id="bk_wa" onclick="bkShare()">{{message}} Send on WhatsApp</button></div>
  </div>
  <details class="card bkp-how" id="bk_how"><summary><b>How it works</b></summary>
    <h4>Download</h4><p>SmartStock puts every table of the database in one Excel file, on one sheet: a contents list at the top (click a name to jump to its table), then the tables one under the other (stock, sold phones, sales, invoices, customers, suppliers, instalments, repairs, Sajalni, brands, activity, settings), and your browser saves it. The technical copy (JSON) holds exactly the same data in the format used to restore the database.</p>
    <h4>Send on WhatsApp</h4><p>1. Press Send on WhatsApp: the app prepares the file (a few seconds). 2. Press Open WhatsApp. 3. In WhatsApp, choose the contact (yourself, the shop number, anyone) and send.</p>
    <p>On a phone, the Excel file itself is attached to the message. On a computer, browsers do not allow attaching a file to WhatsApp, so the message contains a download link to the Excel file (valid 7 days); the file is also kept 60 days in your Supabase storage.</p>
    <p class="mut">The download link gives access to all your data: send it only to people you trust.</p></details>
  ${hist.items.length ? `<div class="card"><h4 class="df-h">Last backups</h4><table class="tbl flat mini">${hist.items.map(a => `<tr><td>${fdate(a.created_at)}</td><td><small>${esc(a.summary || "")}</small></td></tr>`).join("")}</table></div>` : ""}</div>`; }
const XLSX_T = "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet";
async function bkFile() { const blob = await apiBlob("/backup/xlsx");   // every list in one Excel file (one sheet each)
  return new File([blob], `SmartStock-sauvegarde-${today()}.xlsx`, { type: XLSX_T }); }
async function bkJson() { try { const data = await api("/backup"), name = `smartstock-sauvegarde-${today()}.json.gz`;   // exact copy, to restore the database
    let blob = new Blob([JSON.stringify(data)], { type: "application/json" });
    if (typeof CompressionStream !== "undefined") blob = new Blob([await new Response(blob.stream().pipeThrough(new CompressionStream("gzip"))).arrayBuffer()], { type: "application/gzip" });
    bkSave(new File([blob], typeof CompressionStream !== "undefined" ? name : name.replace(/\.gz$/, ""), { type: blob.type })); } catch (e) { toast(e.message); } }
const bkSize = f => (f.size / 1024).toFixed(0) + " KB";
function bkSave(file) { const a = document.createElement("a"), u = URL.createObjectURL(file); a.href = u; a.download = file.name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 60000); }
const bkBusy = (id, on) => { const b = $(id); if (b) { b.disabled = on; b.setAttribute("aria-busy", on); } };
async function bkDownload() { bkBusy("bk_dl", true); try { const f = await bkFile(); bkSave(f); toast(`Backup ready (${bkSize(f)})`, true); setTimeout(() => { if (page === "backups") backupsPage(); }, 800); } catch (e) { toast(e.message); } bkBusy("bk_dl", false); }
// WhatsApp: 1) the app prepares the file, 2) "Open WhatsApp" (a fresh tap: browsers only open apps / share sheets from a tap),
// 3) you choose the contact in WhatsApp. Phone: the Excel file itself is shared. Computer: a message with the download link.
const canShareXlsx = () => { try { return !!(navigator.canShare && navigator.canShare({ files: [new File(["x"], "x.xlsx", { type: XLSX_T })] })); } catch { return false; } };
async function bkShare() { bkBusy("bk_wa", true); try {
    if (canShareXlsx()) { window.BKF = await bkFile(); window.BKM = `Sauvegarde SmartStock du ${dFR(today())} (${bkSize(BKF)})`;
      bkReady(`<button class="pill" onclick="bkShareGo()">{{message}} ${tx("Open WhatsApp")}</button>`, `${BKF.name} · ${bkSize(BKF)}`); }
    else { const r = await api("/backup/link", { method: "POST" }), c = r.counts || {};
      window.BKM = `*Sauvegarde SmartStock* du ${r.date}\n${c.devices || 0} téléphones, ${c.sales || 0} ventes, ${c.documents || 0} factures/devis, ${c.customers || 0} clients\nFichier Excel (${Math.ceil(r.size / 1024)} Ko), lien valable ${r.link_days} jours :\n${r.url}`;
      bkReady(`<a class="pill" href="https://wa.me/?text=${encodeURIComponent(BKM)}" target="_blank" rel="noopener" onclick="setTimeout(()=>closeModal(),300)">{{message}} ${tx("Open WhatsApp")}</a><button class="pill w" onclick="bkCopy()">{{copy}} ${tx("Copy the message")}</button>`, `${r.file} · ${Math.ceil(r.size / 1024)} Ko`); }
    setTimeout(() => { if (page === "backups") backupsPage(); }, 600);
  } catch (e) { toast(e.message); } bkBusy("bk_wa", false); }
function bkReady(buttons, what) { modal(`<h3>{{check_circle}} ${tx("Backup ready")}</h3><p>${esc(what)}</p><p class="mut">${tx("Open WhatsApp, choose the contact, then send.")}</p><div class="acts">${buttons}<button class="pill g" onclick="closeModal()">${tx("Close")}</button></div>`);
  setTimeout(() => { const b = document.querySelector("#modal .acts .pill"); if (b) b.focus(); }, 50); }
async function bkShareGo() { try { await navigator.share({ files: [BKF], title: BKM, text: BKM }); closeModal(); } catch (e) { if (e.name !== "AbortError") { bkSave(BKF); toast(e.message); } } }
async function bkCopy() { try { await navigator.clipboard.writeText(BKM); toast("Message copied", true); } catch { toast("Copy failed"); } }
const doBackup = bkShare;   // older buttons (dashboard) still work

// ---------- Activité (account menu) ----------
const AC = { page: 1, k: "" };
const ACT = { "device.create": "Phone added", "device.update": "Phone edited", "device.delete": "Phone deleted", "device.status": "Phone status changed", "device.sajalni": "Sajalni changed", "tasjil.check": "Sajalni check",
  "sale.create": "Phone sold", "sale.update": "Sale corrected", "sale.cancel": "Sale cancelled", "repair.create": "Repair received", "repair.update": "Repair edited", "repair.status": "Repair status", "repair.delete": "Repair deleted",
  "facture.create": "Invoice created", "devis.create": "Quote created", "devis.delete": "Quote deleted", "customer.create": "Customer added", "customer.update": "Customer edited", "customer.delete": "Customer deleted",
  "instalment.create": "Instalment plan created", "instalment.pay": "Instalment payment", "instalment.unpay": "Instalment payment removed", "instalment.delete": "Instalment plan deleted",
  "supplier.pay": "Supplier payment", "supplier.unpay": "Supplier payment removed", "backup.create": "Backup created" };
const ACK = [["", "All"], ["device", "Phones"], ["sale", "Sales"], ["tasjil", "Sajalni"], ["facture", "Invoices"], ["repair", "Repairs"], ["customer", "Customers"], ["instalment", "Instalments"], ["supplier", "Suppliers"], ["backup", "Backups"]];
function activityPage() { $("v").innerHTML = `<div class="card"><div class="bar"><div class="seg act-seg">${ACK.map(([k, l]) => `<button type="button" class="pill ${AC.k === k ? "on" : "g"}" onclick="AC.k='${k}';AC.page=1;activityPage()">${l}</button>`).join("")}</div></div>
  <div class="scroll"><table class="tbl"><thead><tr><th>When</th><th>What</th><th>Details</th><th>Who</th><th></th></tr></thead><tbody id="tb"></tbody></table></div><div class="pager" id="pg"></div></div>`; acLoad(); }
async function acLoad() { const size = psize("activity"), p = new URLSearchParams({ page: AC.page, page_size: size }); if (AC.k) p.set("kind", AC.k);
  try { const r = await api("/activity?" + p);
    $("tb").innerHTML = r.items.map(a => `<tr><td><small>${fdate(a.created_at)}</small></td><td><b>${esc(tx(ACT[a.action] || a.action))}</b></td><td><small>${esc(a.summary || "")}</small></td><td><small>${esc(a.email || "—")}</small></td>
      <td>${a.entity_type === "device" ? `<button class="ico" title="History" aria-label="History" onclick="hist('${esc(a.entity_id)}')">{{clock}}</button>` : ""}</td></tr>`).join("") || emptyRow(5, "activity", "Nothing yet", "Actions in the app will show here.");
    $("pg").innerHTML = pager("activity", AC, r.total, acLoad); } catch (e) { toast(e.message); } }

// ---------- Tasjil Sajalni ----------
let TJ = { last: {}, rows: [] };
const TJG = [["a_verifier", "search", "To check", "warn"], ["autorise", "check_circle", "Authorised", "ok"], ["non_autorise", "ban", "Not authorised", "bad"]];
const openSajalni = () => window.open("https://sajalni.tn", "_blank", "noopener");
function tasjilPage() { const st = L.tasjil; if (!["a_verifier", "autorise", "non_autorise", "all"].includes(st.f)) st.f = "a_verifier";
  $("v").innerHTML = `<div class="tj-cards">${TJG.map(([k, n, l, t]) => `<button type="button" class="card tj-card ${t}${st.f === k ? " on" : ""}" aria-pressed="${st.f === k}" onclick="tjSet('${k}')"><span class="k-ic ${t}">{{${n}}}</span><span class="tj-l">${l}</span><b class="big" id="tjn_${k}">…</b></button>`).join("")}</div>
  <div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search IMEI, S/N, model…" value="${esc(st.q)}" oninput="clearTimeout(window.tq);window.tq=setTimeout(()=>{L.tasjil.q=this.value;L.tasjil.page=1;tjLoad()},250)"></div>
  <button type="button" class="pill ${st.f === "all" ? "on" : "g"}" onclick="tjSet('all')">All phones</button>${fButton("tasjil")}<button type="button" class="pill" onclick="openSajalni()">{{external}} Open sajalni.tn</button></div>${fPanel("tasjil")}
  <div class="scroll"><table class="tbl"><thead><tr><th>Phone</th><th>IMEI / S/N</th><th>Type &amp; supplier</th><th>Sajalni</th><th>Last check</th><th></th></tr></thead><tbody id="tb"><tr><td colspan="6">…</td></tr></tbody></table></div><div class="pager" id="pg"></div></div>`;
  tjLoad(); }
function tjSet(k) { L.tasjil.f = k; L.tasjil.page = 1; tasjilPage(); }
async function tjLoad() { if (page === "tools") return tlLoad(); const st = L.tasjil, size = psize("tasjil"), p = new URLSearchParams({ status: "in_stock", sajalni: st.f, page: st.page, page_size: size }); if (st.q) p.set("q", st.q); if (st.cat) p.set("category", st.cat); if (st.brand) p.set("brand", st.brand); if (st.supplier) p.set("supplier", st.supplier); fillOpts("tasjil");
  try { const [r, c, last] = await Promise.all([api("/devices?" + p), api("/tasjil/summary"), api("/tasjil/last")]), pages = Math.max(1, Math.ceil(r.total / size)); if (st.page > pages) { st.page = pages; return tjLoad(); }
    for (const [k] of TJG) { const e = $("tjn_" + k); if (e) e.textContent = c[k] ?? 0; }
    TJ.last = last || {}; TJ.rows = r.items;
    $("tb").innerHTML = r.items.map(tjRow).join("") || `<tr><td colspan="6"><div class="empty">{{shield}}<b>${st.q || nFilters("tasjil") ? "No phone matches" : "No phone in this list"}</b><small>${st.q || nFilters("tasjil") ? "Change or clear the filters." : "Nothing to do here."}</small></div></td></tr>`;
    $("pg").innerHTML = pager("tasjil", st, r.total, tjLoad);
  } catch (e) { toast(e.message); } }
const sajOf = x => sj(x.sajalni_status) || "a_verifier";
function tjRow(x, i) { const s = sajOf(x), lc = TJ.last[x.id], code = x.imei1 || x.serial_number || "";
  const set = (k, n, l, c) => s === (k || "a_verifier") ? "" : `<button type="button" class="ico ${c}" title="${l}" aria-label="${l}" onclick="tjQuick(${i},'${k}')">{{${n}}}</button>`;
  return `<tr><td>${devLine(x)}</td>
  <td><div class="imei-c"><code>${esc(code || "—")}</code>${code ? `<button type="button" class="ico sm" title="Copy IMEI" aria-label="Copy IMEI" onclick="copy('${esc(code)}',this)">{{copy}}</button>` : ""}</div><small>S/N ${esc(x.serial_number || "—")}</small></td>
  <td><b class="t-${x.category}">${CAT[x.category]}</b><br><small>${esc(x.supplier_name || "—")}</small></td>
  <td>${badge(s)}</td><td><small>${lc ? fdate(lc.checked_at) : "Never"}</small></td>
  <td><div class="acts"><button type="button" class="pill w" onclick="checkSaj(${i})">{{external}} Check</button>${set("autorise", "check_circle", "Mark as authorised", "ok")}${set("non_autorise", "ban", "Mark as not authorised", "danger")}${set("", "undo", "Back to To check", "")}<button type="button" class="ico" title="History" aria-label="History" onclick="hist('${x.id}')">{{clock}}</button></div></td></tr>`; }
async function tjQuick(i, k) { const x = TJ.rows[i]; try { await api(`/devices/${x.id}/sajalni`, { method: "PATCH", body: JSON.stringify({ sajalni_status: k || null }) }); toast(`${x.model || "Phone"}: ${RES[k || "a_verifier"]}`, true); tjLoad(); } catch (e) { toast(e.message); } }
function checkSaj(i) { const x = TJ.rows[i]; openSajalni(); copy(x.imei1 || x.serial_number || ""); toast("IMEI copied. Paste it on Sajalni, then record the result.", true);
  setTimeout(() => modal(`<h3>{{shield}} ${esc(x.model || "—")}</h3><p class="mut">Sajalni result for <code>${esc(x.imei1 || x.serial_number || "—")}</code></p>
  <div class="tj-res">${[["autorise", "check_circle", "Authorised", "ok"], ["non_autorise", "ban", "Not authorised", "bad"], ["a_verifier", "search", "Still to check", "warn"]].map(([k, n, l, t]) => `<button type="button" class="tj-opt ${t}" onclick="saveCheck('${x.id}','${k}')">{{${n}}}<span>${l}</span></button>`).join("")}</div>
  <input id="rmsg" aria-label="Reference" placeholder="Reference / message (optional)"><button type="button" class="pill g" onclick="closeModal()">Cancel</button>`), 400); }
async function saveCheck(id, k) { try { await api(`/devices/${id}/tasjil-checks`, { method: "POST", body: JSON.stringify({ result_status: k, source: "Official site (manual)", message: ($("rmsg") || {}).value || null }) }); closeModal(); toast("Saved", true); tjLoad(); } catch (e) { toast(e.message); } }

// ---------- history, status change, tools (alerts, repair list, exports) ----------
const FN = { stock: "stock", sales: "ventes", tasjil: "tasjil" };
const hist = async id => { try { const h = await api(`/devices/${id}/history`); modal(`<h3>{{clock}} History</h3>${h.map(x => `<p class="hist"><small>${fdate(x.at)}</small><br>${esc(x.text)}</p>`).join("") || '<p class="mut">No history yet</p>'}<button class="pill g" onclick="closeModal()">Close</button>`); } catch (e) { toast(e.message); } };
const statusForm = id => modal(`<h3>{{sliders}} Change status</h3><select id="st"><option value="in_stock">Back to stock</option><option value="repair">Repair list</option><option value="defective">Defective</option></select><input id="sr" placeholder="Reason (required)"><button class="pill" onclick="saveStatus('${id}')">Save</button>`);
async function saveStatus(id) { try { await api(`/devices/${id}/status`, { method: "POST", body: JSON.stringify({ status: $("st").value, reason: $("sr").value }) }); closeModal(); toast("Saved", true); shell(); } catch (e) { toast(e.message); } }
// ---------- Outils: the tools (exports) on top, then 5 lists; one tap on a card = its list (same list system as the other pages) ----------
const TL = { f: "to_check", page: 1, q: "" };
const TLG = [["to_check", "search", "Parallel phones never checked", "warn"], ["old", "hourglass", "Old Sajalni checks (30+ days)", "info"], ["slow", "clock", "Slow movers (30+ days in stock)", ""], ["repair", "wrench", "Repair list", "info"], ["defective", "x_circle", "Defective", "bad"]];
function toolsPage() { if (!TLG.some(g => g[0] === TL.f)) TL.f = "to_check"; const saj = TL.f === "to_check" || TL.f === "old";
  $("v").innerHTML = `<div class="exports"><div class="card"><div class="dev"><span class="d-ic">{{merge}}</span><div><b>Duplicate models</b><small id="mg_n">…</small></div></div><div class="acts"><button class="pill g" onclick="mgOpen()">{{merge}} Check</button></div></div><div class="card"><div class="dev"><span class="d-ic">{{trend}}</span><div><b>Monthly report</b><small>PDF · sales, margin, cash, top models</small></div></div><div class="acts"><input type="month" id="mr_month" aria-label="Month" value="${today().slice(0, 7)}"><button class="pill g" onclick="monthReport()">{{printer}} PDF</button></div></div>${["stock", "sales", "tasjil"].map(k => `<div class="card"><div class="dev"><span class="d-ic">{{download}}</span><div><b>Export ${FN[k]}</b><small>${FN[k]}.csv · PDF</small></div></div><div class="acts"><button class="pill g" onclick="exportCsv('${k}')">{{download}} CSV</button><button class="pill g" onclick="exportPrint('${k}')">{{printer}} PDF</button></div></div>`).join("")}</div>
  <div class="tl-cards">${TLG.map(([k, n, l, t]) => `<button type="button" class="card tj-card ${t}${TL.f === k ? " on" : ""}" aria-pressed="${TL.f === k}" onclick="tlSet('${k}')"><span class="k-ic ${t}">{{${n}}}</span><span class="tj-l">${l}</span><b class="big" id="tln_${k}">…</b></button>`).join("")}</div>
  <div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search IMEI, S/N, model…" value="${esc(TL.q)}" oninput="clearTimeout(window.tq);window.tq=setTimeout(()=>{TL.q=this.value;TL.page=1;tlLoad()},250)"></div>
  ${saj ? `<button type="button" class="pill" onclick="openSajalni()">{{external}} Open sajalni.tn</button>` : ""}</div>
  <div class="scroll"><table class="tbl"><thead><tr><th>Phone</th><th>IMEI / S/N</th><th>Type &amp; supplier</th><th>Sajalni</th><th>${saj ? "Last check" : "Price"}</th><th></th></tr></thead><tbody id="tb"><tr><td colspan="6">…</td></tr></tbody></table></div><div class="pager" id="pg"></div></div>`;
  tlLoad(); mgCount(); }
function tlSet(k) { TL.f = k; TL.page = 1; toolsPage(); }
// ---------- same phone written in several ways ("Honor play20c" 4/64 = "Honor play20c 4/64"): one name with RAM/ROM ----------
let MG = null;
async function mgCount() { try { MG = await api("/devices/model-groups"); const e = $("mg_n"); if (e) e.textContent = MG.groups.length ? `${MG.phones} ${tx("phones to rename")}` : tx("All clean"); e.title = MG.groups.length ? `${MG.groups.length} ${tx("models to merge")}` : ""; } catch { const e = $("mg_n"); if (e) e.textContent = "—"; } }
async function mgOpen() { if (!MG) await mgCount(); if (!MG) return; const g = MG.groups, c = MG.conflicts || [];
  const rr = x => x.ram && x.rom ? `${x.ram}/${x.rom} Go` : x.rom ? `${x.rom} Go` : tx("RAM/ROM unknown");
  modal(`<h3>{{merge}} Duplicate models</h3><p class="mut">Same phone, same RAM and ROM, written in different ways. Merging gives every phone (in stock and sold) one name with its RAM/ROM. Prices, sales and history do not change.</p>
  ${g.length ? `<div class="mg-list">${g.map((x, i) => `<div class="mg-row"><div class="mg-main"><b>${esc(x.name)}</b><small>${rr(x)} · ${x.total} ${tx("phones")} (${x.in_stock} ${tx("in stock")})</small><div class="mg-names">${x.names.map(n => `<span class="mg-chip${n.name === x.name ? " ok" : ""}">${esc(n.name)} <b>×${n.count}</b></span>`).join("")}</div></div><button class="pill w" onclick="mgMerge([${JSON.stringify(x.id).replace(/"/g, "&quot;")}])">{{merge}} Merge</button></div>`).join("")}</div>
    <div class="acts"><button class="pill" onclick="mgMerge(null)">{{merge}} ${tx("Merge all")} (${g.length})</button><button class="pill g" onclick="closeModal()">Close</button></div>`
  : `<p><b>All model names are clean</b></p><div class="acts"><button class="pill g" onclick="closeModal()">Close</button></div>`}
  ${c.length ? `<h4 class="df-h">Name and RAM/ROM do not match: check these phones</h4><table class="tbl flat mini">${c.map(x => `<tr><td>${esc(x.name)}</td><td><small>${tx("Fields:")} ${x.ram || "?"}/${x.rom || "?"} Go</small></td><td style="text-align:right">×${x.count}</td></tr>`).join("")}</table>` : ""}`); }
async function mgMerge(ids) { const g = MG.groups.filter(x => !ids || ids.includes(x.id)), n = g.reduce((t, x) => t + x.to_fix, 0);
  if (!ids && !await ask(`${n} ${tx("phones will be renamed in")} ${g.length} ${tx("models.")}`, { title: "Merge all duplicate models?", ok: "Merge all" })) return;
  try { const r = await api("/devices/model-merge", { method: "POST", body: JSON.stringify({ ids }) }); toast(`${r.phones} ${tx("phones renamed")}`, true); MG = null; await mgCount(); mgOpen(); } catch (e) { toast(e.message); } }
async function tlLoad() { const size = psize("tools"), f = TL.f, saj = f === "to_check" || f === "old";
  try { const [a, rc, dc] = await Promise.all([api("/alerts?days=30"), api("/devices?status=repair&page_size=1"), api("/devices?status=defective&page_size=1")]);
    const n = { to_check: (a.to_check || []).length, old: (a.old || []).length, slow: (a.slow || []).length, repair: rc.total, defective: dc.total };
    for (const [k] of TLG) { const e = $("tln_" + k); if (e) e.textContent = n[k] ?? 0; }
    let items, total;
    if (f === "old" || f === "slow") { const q = TL.q.trim().toLowerCase(); let arr = a[f] || [];   // lists worked out by the server's notifications: paged here
      if (q) arr = arr.filter(x => [x.model, x.imei1, x.imei2, x.serial_number, x.supplier_name].some(v => String(v || "").toLowerCase().includes(q)));
      total = arr.length; const pages = Math.max(1, Math.ceil(total / size)); if (TL.page > pages) TL.page = pages; items = arr.slice((TL.page - 1) * size, TL.page * size);
    } else { const p = new URLSearchParams({ page: TL.page, page_size: size }); if (f === "to_check") { p.set("status", "in_stock"); p.set("sajalni", "a_verifier"); } else p.set("status", f); if (TL.q) p.set("q", TL.q);
      const r = await api("/devices?" + p), pages = Math.max(1, Math.ceil(r.total / size)); if (TL.page > pages) { TL.page = pages; return tlLoad(); } items = r.items; total = r.total; }
    if (saj) { TJ.last = await api("/tasjil/last").catch(() => ({})); TJ.rows = items; } else ROWS.stock = items;   // the same row buttons as the Sajalni and Stock pages
    $("tb").innerHTML = items.map((x, i) => saj ? tjRow(x, i) : row(x, i, "stock")).join("")
      || `<tr><td colspan="6"><div class="empty">{{check_circle}}<b>${TL.q ? "No phone matches" : "Nothing here"}</b><small>${TL.q ? "Change or clear the search." : "Nothing to do in this list."}</small></div></td></tr>`;
    $("pg").innerHTML = pager("tools", TL, total, tlLoad);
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
let LANG = localStorage.getItem("lang") || "fr";   // French by default; English stays one click away (profile menu)
function tx(s) { const t = s.trim(); if (!t || LANG !== "fr") return s; if (FR[t]) return s.replace(t, FR[t]); for (const [r, v] of RX) if (r.test(t)) return s.replace(t, t.replace(r, v)); return s; }
function trNode(n) { if (n.nodeType === 3) { const v = tx(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; return; } if (n.nodeType !== 1) return;
  for (const a of ["placeholder", "title"]) if (n.hasAttribute(a)) { const v = tx(n.getAttribute(a)); if (v !== n.getAttribute(a)) n.setAttribute(a, v); } n.childNodes.forEach(trNode); }
new MutationObserver(ms => { if (LANG === "fr") ms.forEach(m => m.addedNodes.forEach(trNode)); }).observe(document.body, { childList: true, subtree: true });
function toggleLang() { LANG = LANG === "fr" ? "en" : "fr"; try { localStorage.setItem("lang", LANG); } catch {} document.documentElement.lang = LANG; shell(); }
document.documentElement.lang = LANG;

// ---------- v6: repair tickets, warranty lookup, notifications, quick search, accent colour ----------
let ACC = localStorage.getItem("acc5") || "#1C5DB5";
function setAccent(c) { ACC = c; document.documentElement.style.setProperty("--ac", c); try { localStorage.setItem("acc5", c); } catch {} }
setAccent(ACC);
const dshort = s => s ? new Date(s).toLocaleDateString("fr-FR", { timeZone: "Africa/Tunis" }) : "—";
const RS = { received: "Received", in_repair: "In repair", ready: "Ready", delivered: "Delivered" }, RNEXT = { received: "in_repair", in_repair: "ready", ready: "delivered" }, RP = { page: 1, q: "", status: "", from: "", to: "" }; L.repairs = RP;
function repairsPage() {
  $("v").innerHTML = `<div class="card"><div class="bar"><div class="srch">{{search}}<input class="grow" aria-label="Search" placeholder="Search owner, phone, model, IMEI…" value="${esc(RP.q)}" oninput="clearTimeout(window.tr);window.tr=setTimeout(()=>{RP.q=this.value;RP.page=1;loadRepairs()},250)"></div>
  ${fButton("repairs")}<button class="pill" onclick="repairForm()">{{plus}} New repair</button></div>${fPanel("repairs")}
  <div class="seg" id="rchips" style="margin-bottom:14px"></div><div class="scroll"><table class="tbl"><thead><tr><th>Owner</th><th>Phone</th><th>Repair</th><th>Price</th><th>Dates</th><th>Status</th><th></th></tr></thead><tbody id="rb"></tbody></table></div><div class="pager" id="rpg"></div></div>`; loadRepairs(); }
async function loadRepairs() { const size = psize("repairs"), p = new URLSearchParams({ page: RP.page, page_size: size }); if (RP.status) p.set("status", RP.status); if (RP.q) p.set("q", RP.q); if (RP.from) p.set("date_from", RP.from); if (RP.to) p.set("date_to", RP.to);
  try { const [r, c] = await Promise.all([api("/repairs?" + p), api("/repairs/counts")]), pages = Math.max(1, Math.ceil(r.total / size)); if (RP.page > pages) { RP.page = pages; return loadRepairs(); }
    ROWS.repairs = r.items;
    $("rchips").innerHTML = [["", "All"], ...Object.entries(RS)].map(([k, l]) => `<button class="pill ${RP.status === k ? "on" : "g"}" onclick="RP.status='${k}';RP.page=1;loadRepairs()">${l} ${k ? c[k] || 0 : c.all || 0}</button>`).join("");
    $("rb").innerHTML = r.items.map((x, i) => `<tr><td><b>${esc(x.owner_name)}</b><br><small>${esc(x.owner_phone || "—")}</small></td><td><b>${esc(x.model || "—")}</b><br><small>${x.imei1 ? esc(x.imei1) : ""}${swatch(x.color)}</small></td><td>${esc(x.issue || "—")}</td>
      <td><b class="pr">${fmt(x.price)}</b></td><td><small>In: ${dshort(x.received_at)}<br>Out: ${dshort(x.delivered_at)}</small></td><td><span class="b rb-${x.status}">${RS[x.status] || x.status}</span></td>
      <td><div class="acts">${RNEXT[x.status] ? `<button class="pill w" title="Next step" onclick="repairNext('${x.id}','${RNEXT[x.status]}')">{{arrow_right}} ${RS[RNEXT[x.status]]}</button>` : ""}<button class="ico" title="Edit" onclick="repairForm(${i})">{{pencil}}</button>
      <button class="ico" title="Receipt" onclick="repairReceipt(${i})">{{receipt}}</button><button class="ico" title="WhatsApp" onclick="repairWa(${i})">{{message}}</button><button class="ico danger" title="Delete" onclick="repairDel('${x.id}')">{{trash}}</button></div></td></tr>`).join("")
      || emptyRow(7, "wrench", RP.q ? "No repair matches" : "No repair here", RP.q ? "Change or clear the search." : "When a client leaves a phone, create a ticket: you follow the fault, the price and the day it is ready, and the client gets a receipt.", RP.q ? "" : `<button class="pill" onclick="repairForm()">{{plus}} ${tx("New repair")}</button>`);
    $("rpg").innerHTML = pager("repairs", RP, r.total, loadRepairs);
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
async function repairDel(id) { undoable(tx("Repair ticket deleted"), async () => { await api("/repairs/" + id, { method: "DELETE", keepalive: true }); if (page === "repairs") loadRepairs(); }, hideTr(trOf(`repairDel('${id}')`))); }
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
function updateBell() { const t = window.TODO, b = $("bellN"); if (!t || !b) return; const n = t.todo.length; b.textContent = n; b.style.display = n ? "grid" : "none"; }
async function loadBell() { try { window.TODO = await todoData(); window.bellAt = Date.now(); updateBell(); } catch {} }
// bell: the same "To do" list as the dashboard, under the bell
async function bellOpen(b) { b = b || document.querySelector(".bell"); if (closeMenu() && MB === b) { MB = null; return; } MB = b; if (!window.TODO) await loadBell(); const t = window.TODO || { todo: [], done: [] };
  const r = b.getBoundingClientRect(), m = document.createElement("div"), mw = Math.min(380, innerWidth - 24); m.className = "menu bellpop"; m.id = "menu"; m.setAttribute("role", "dialog"); m.setAttribute("aria-label", tx("To do"));
  m.innerHTML = `<div class="bp-h"><b>${tx("To do")}</b>${t.todo.length ? `<small>${t.todo.length}</small>` : ""}</div>${t.todo.length ? `<ul class="tasks">${t.todo.map(todoRow).join("")}</ul>` : `<p class="bp-ok">{{check_circle}} ${tx("All clear")}</p>`}<p class="bp-f">${tx("The same list as « To do » on the dashboard.")}</p>`;
  document.body.appendChild(m); m.style.width = mw + "px"; m.style.left = Math.max(12, Math.min(innerWidth - mw - 12, r.right - mw)) + "px"; m.style.top = (r.bottom + 8) + "px"; }


// ---------- Administration: menu pages, shop details on the invoices, default values, appearance ----------
const LOCKED = ["dash", "stock", "add", "sell", "sold", "admin"];
let ADM = null;
async function adminPage() { $("v").innerHTML = `<div class="card sk h2"></div>`; let r; try { r = await api("/system/settings"); } catch (e) { r = { features: FEAT, shop: SHOP, defaults: DEF, saved: false }; }
  if (page !== "admin") return; ADM = { features: { ...r.features }, shop: { ...SHOP, ...r.shop }, defaults: { ...DEF, ...r.defaults }, dirty: new Set() };
  const secs = [...new Set(NAV.filter(n => !n[4]).map(n => n[3]))];
  const swRow = ([k, e, l]) => { const lock = LOCKED.includes(k), on = lock || ADM.features[k] !== false;
    return `<div class="srow"><span>${e}<span>${l}</span>${lock ? ` <small>{{lock}} ${tx("always visible")}</small>` : ""}</span><button type="button" class="swb ${on ? "on" : ""}" role="switch" aria-checked="${on}" aria-label="${tx(l)}" ${lock ? "disabled" : ""} onclick="admFeat('${k}',this)"><i></i></button></div>`; };
  const fld = (grp, k, label, o = {}) => `<label class="afl ${o.wide ? "wide" : ""}"><span>${label}</span>${o.opts ? `<select onchange="admSet('${grp}','${k}',this.value)">${o.opts.map(([v, t]) => `<option value="${v}" ${String(ADM[grp][k]) === String(v) ? "selected" : ""}>${t}</option>`).join("")}</select>`
    : `<input value="${esc(ADM[grp][k] ?? "")}" ${o.num ? 'type="number" min="0" max="60"' : ""} maxlength="${o.max || 80}" oninput="admSet('${grp}','${k}',this.value)">`}${o.hint ? `<small>${o.hint}</small>` : ""}</label>`;
  const months = n => [...Array(n + 1)].map((_, i) => [i, i ? `${i} ${tx("months")}` : tx("No warranty")]);
  $("v").innerHTML = `${r.saved ? "" : `<div class="alert">${tx("Run database migration 012 first (settings)")}</div>`}<div class="adm">
    <nav class="admnav" aria-label="Administration">${[["a_secs", "Menu pages"], ["a_shop", "Shop and invoices"], ["a_def", "Default values"], ["a_look", "Appearance"]].map(([id, l], i) => `<a href="#${id}" class="${i ? "" : "on"}" onclick="event.preventDefault();admGo('${id}',this)">${l}</a>`).join("")}</nav>
    <div class="admc">
      <section class="card" id="a_secs"><div class="card-h"><h3>Menu pages <small>A hidden page leaves the menu on every device; its data stays.</small></h3></div>
        <div class="secs">${secs.map(sc => `<div class="sec"><h4>${sc}</h4>${NAV.filter(n => !n[4] && n[3] === sc).map(swRow).join("")}</div>`).join("")}</div></section>
      <section class="card" id="a_shop"><div class="card-h"><h3>Shop and invoices <small>Printed at the top of every invoice, quote and receipt.</small></h3></div>
        <div class="agrid">${fld("shop", "name", tx("Shop name"), { wide: 1 })}${fld("shop", "line", tx("Activity"), { wide: 1, max: 120 })}${fld("shop", "tel", tx("Phone"), { max: 60 })}${fld("shop", "mf", tx("Tax number (MF)"), { max: 40 })}${fld("shop", "address", tx("Address"), { wide: 1, max: 160, hint: tx("Optional") })}</div></section>
      <section class="card" id="a_def"><div class="card-h"><h3>Default values</h3></div>
        <div class="agrid">${fld("defaults", "tva", tx("Default VAT"), { opts: TVA_OPTS.map(([v, c]) => [v, `${v} % (${c})`]) })}${fld("defaults", "warranty_phone", tx("Phone warranty"), { opts: months(24) })}${fld("defaults", "warranty_battery", tx("Battery warranty"), { opts: months(12) })}${fld("defaults", "page_size", tx("Lines per page"), { opts: SIZES.map(n => [n, n]) })}</div></section>
      <section class="card" id="a_look"><div class="card-h"><h3>Appearance <small>On this device only</small></h3></div>
        <div class="agrid"><label class="afl"><span>${tx("Theme")}</span><div class="seg"><button type="button" class="pill ${document.documentElement.dataset.theme === "light" ? "on" : "g"}" onclick="if(document.documentElement.dataset.theme!=='light'){toggleTheme();adminPage()}">${tx("Light")}</button><button type="button" class="pill ${document.documentElement.dataset.theme === "light" ? "g" : "on"}" onclick="if(document.documentElement.dataset.theme==='light'){toggleTheme();adminPage()}">${tx("Dark")}</button></div></label>
          <label class="afl"><span>${tx("Accent colour")}</span><input type="color" value="${ACC}" oninput="setAccent(this.value)"></label>
          <label class="afl"><span>${tx("Lite mode (faster)")}</span><button type="button" class="swb ${LITE ? "on" : ""}" role="switch" aria-checked="${LITE}" onclick="toggleLite();adminPage()"><i></i></button></label></div></section>
      <div class="savebar" id="admbar" hidden><span id="admn"></span><span class="grow"></span><button class="pill g" onclick="adminPage()">Cancel</button><button class="pill" onclick="admSave()">Save</button></div>
    </div></div>`; }
function admGo(id, a) { document.querySelectorAll(".admnav a").forEach(x => x.classList.toggle("on", x === a)); const e = $(id); if (e) e.scrollIntoView({ behavior: "smooth", block: "start" }); }
function admDirty(k) { ADM.dirty.add(k); const b = $("admbar"), n = $("admn"); if (b) b.hidden = false; if (n) n.textContent = `${ADM.dirty.size} ${tx(ADM.dirty.size > 1 ? "changes not saved" : "change not saved")}`; }
function admFeat(k, b) { const on = !(ADM.features[k] !== false); ADM.features[k] = on; b.classList.toggle("on", on); b.setAttribute("aria-checked", on); admDirty("f_" + k); }
function admSet(grp, k, v) { ADM[grp][k] = v; admDirty(grp + "_" + k); }
async function admSave() { const feats = {}; NAV.forEach(n => { if (!n[4] && !LOCKED.includes(n[0]) && ADM.dirty.has("f_" + n[0])) feats[n[0]] = ADM.features[n[0]] !== false; });
  const d = ADM.defaults, body = { features: feats, shop: ADM.shop, defaults: { tva: +d.tva, warranty_phone: +d.warranty_phone, warranty_battery: +d.warranty_battery, page_size: +d.page_size } };
  if (!String(ADM.shop.name || "").trim()) return toast(tx("The shop name cannot be empty"));
  try { const r = await api("/system/settings", { method: "PUT", body: JSON.stringify(body) }); FEAT = { ...FEAT, ...r.features }; localStorage.setItem("feat", JSON.stringify(FEAT)); useSettings(r);
    toast("Saved", true); shell(); } catch (e) { toast(e.message); } }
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
function quickOpen(code, status, id) { const k = status === "sold" ? "sold" : "stock"; L[k].q = code; L[k].page = 1; if (k === "stock") Object.assign(L.stock, { cat: "", brand: "" }); PANEL_NEXT = id || null; go(k); }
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
  try { const v = await apiRaw(path, opts); if (get) _C.set(path, { t: Date.now(), v }); else setTimeout(loadBell, 50); return v; } finally { if (!get) _C.clear(); if (btn) btn.classList.remove("is-loading"); } }   // a write also empties the cache AFTER it finishes
function renderPage() { ({ dash, stock: () => list("stock"), sold: () => list("sold"), add: addPage, sell: () => sellPage(arg), tasjil: tasjilPage, tools: toolsPage, repairs: repairsPage, warranty: warrantyPage, billing: billingPage, customers: customersPage, suppliers: suppliersPage, instalments: instalmentsPage, cash: cashPage, backups: backupsPage, activity: activityPage, brands: brandsPage, admin: adminPage })[page](); }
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
// the server writes the model as the rest of the stock spells it, with RAM/ROM ("galaxy a16" + 4/128 -> "Galaxy A16 4/128"): same phone
const modelKey = v => String(v ?? "").toLowerCase().replace(/\b\d+\s*(gb|go|g|tb|to)?\s*\/\s*\d+\s*(gb|go|g|tb|to)?\b|\b\d+\s*(gb|go|tb|to)\b/g, " ").replace(/[^a-z0-9]+/g, "");
const sameModel = (a, b) => modelKey(a) === modelKey(b) || (!String(a ?? "").trim() && !String(b ?? "").trim());
const sameVal = (a, b) => { const x = a ?? "", y = b ?? ""; return String(x).trim() === String(y).trim() || (x !== "" && y !== "" && Number(x) === Number(y)); };
async function checkSystem() { try { const r = await api("/system/check"), need = ((r && r.missing) || []).filter(m => !["007", "008"].includes(m.migration));   // 007/008 are optional speed-ups
  if (!need.length) { window.SYS = ""; if ($("sysbar")) $("sysbar").innerHTML = ""; return; }
  const runs = [...new Set(need.map(m => m.migration))].sort(), fr = LANG === "fr", what = need.map(m => esc(m.table + "." + m.column)).join(", ");
  window.SYS = `<div class="alert"><span><b>${fr ? "La base de données doit être mise à jour." : "The database needs an update."}</b> ${fr ? `Dans Supabase, ouvrez SQL Editor et lancez la migration${runs.length > 1 ? "s" : ""}` : `In Supabase, open SQL Editor and run migration${runs.length > 1 ? "s" : ""}`} <b>${runs.join(", ")}</b> (${fr ? "fichiers dans" : "files in"} <code>database/migrations</code>)${fr ? ", puis rechargez la page. Manquant :" : ", then reload. Missing:"} ${what}</span></div>`;
  if ($("sysbar")) $("sysbar").innerHTML = window.SYS; } catch {} }

RX.push([/^Buy: (.*)$/, "Achat : $1"], [/^Margin: (.*)$/, "Marge : $1"]);
RX.push([/^Sajalni result for$/, "Résultat Sajalni pour"]);
RX.push([/^All brands \((\d+)\)$/, "Toutes les marques ($1)"], [/^All models \((\d+)\)$/, "Tous les modèles ($1)"], [/^All suppliers \((\d+)\)$/, "Tous les fournisseurs ($1)"], [/^All sellers \((\d+)\)$/, "Tous les vendeurs ($1)"]);
RX.push([/^Good morning, (.*)$/, "Bonjour, $1"], [/^Good afternoon, (.*)$/, "Bon après-midi, $1"], [/^Good evening, (.*)$/, "Bonsoir, $1"]);
Object.assign(FR, { "Stock": "Stock", "Sales, last 7 days": "Ventes des 7 derniers jours", "Stock value": "Valeur du stock", "Phones sold": "Téléphones vendus", "in stock": "en stock", "Here is what is happening in your shop": "Voici ce qui se passe dans votre boutique" });
Object.assign(FR, { "Overview": "Vue d'ensemble", "Inventory": "Inventaire", "Sales": "Ventes", "Verification": "Vérification", "Workshop": "Atelier", "Language": "Langue", "Theme": "Thème", "Dark": "Sombre", "Light": "Clair",
  "Lite mode (faster)": "Mode léger (plus rapide)", "Accent colour": "Couleur d'accent", "Search phones, IMEI, owners…": "Rechercher téléphones, IMEI, clients…", "At purchase price": "Au prix d'achat", "Recorded sales": "Ventes enregistrées", "Last 7 days": "7 derniers jours",
  "of revenue": "du CA", "View all": "Tout voir", "No sales yet": "Aucune vente", "Sales you record will show here.": "Vos ventes apparaîtront ici.", "Add a phone": "Ajouter un téléphone", "Sell a phone": "Vendre un téléphone", "Warranty check": "Vérification de garantie",
  "Scan the barcode or type the IMEI, then fill in the details.": "Scannez le code-barres ou saisissez l'IMEI, puis complétez les détails.", "Scan or type the IMEI or serial number to find it.": "Scannez ou saisissez l'IMEI ou le N° de série.", "Phone: 1 year · Battery: 3 months from the sale date.": "Téléphone : 1 an · Batterie : 3 mois à partir de la vente.",
  "Delete": "Supprimer", "Confirm": "Confirmer", "Are you sure?": "Êtes-vous sûr ?", "Delete this phone?": "Supprimer ce téléphone ?", "Delete this repair?": "Supprimer cette réparation ?", "Sell anyway?": "Vendre quand même ?", "Sell anyway": "Vendre quand même", "No sale price was entered.": "Aucun prix de vente saisi.",
  "This repair ticket will be deleted.": "Ce ticket de réparation sera supprimé.", "Exports": "Exports", "No history yet": "Aucun historique", "Email": "E-mail", "Account menu": "Menu du compte", "Open menu": "Ouvrir le menu", "Collapse sidebar": "Réduire le menu", "View": "Voir", "Edit": "Modifier", "Copy IMEI": "Copier l'IMEI", "From": "Du", "To": "Au" });
Object.assign(FR, { "Home": "Accueil", "More": "Plus" });
Object.assign(FR, { "To do": "À faire", "To check on Sajalni": "À vérifier sur Sajalni", "Not authorised in stock": "Non autorisés en stock", "Repairs ready": "Réparations prêtes à rendre", "Warranties ending soon": "Garanties qui finissent bientôt", "Value": "Valeur" });
Object.assign(FR, { "Suppliers": "Fournisseurs", "Customers": "Clients", "Cash register": "Caisse", "Instalments": "Facilités", "Backups": "Sauvegardes", "Activity": "Activité", "Finance": "Finances", "Data": "Données", "Settings": "Paramètres",
  "Edit the sale (price, client)": "Modifier la vente (prix, client)", "Cancel the sale (return)": "Annuler la vente (retour)", "Add the price": "Ajouter le prix", "Sale price TND": "Prix de vente TND", "Save": "Enregistrer",
  "Cancel this sale?": "Annuler cette vente ?", "no price": "sans prix", "The sale stops counting in revenue, margin, warranty and the cash register (refund on today's date). If the sale has an invoice, a credit note (avoir) is made.": "La vente ne compte plus dans le chiffre d'affaires, la marge, la garantie et la caisse (remboursement à la date d'aujourd'hui). Si la vente a une facture, un avoir est créé.",
  "Reason *": "Motif *", "e.g. Customer returned the phone": "ex. Le client a rendu le téléphone", "The phone goes back to": "Le téléphone retourne en", "Stock (it can be sold again)": "Stock (il pourra être revendu)", "Cancel the sale": "Annuler la vente", "Enter the reason.": "Saisissez le motif.",
  "Sale cancelled": "Vente annulée", "Price": "Prix", "Only sales without a price": "Seulement les ventes sans prix", "Sales without a price": "Ventes sans prix", "No backup yet": "Aucune sauvegarde",
  "Sell on instalments (facilité)": "Vendre en facilité", "Deposit TND": "Acompte TND", "Number of months": "Nombre de mois", "Client phone": "Téléphone du client", "First due date": "Première échéance", "Sale recorded on instalments": "Vente enregistrée en facilité",
  "Instalments: enter the price, the client, the months, and a deposit smaller than the price": "Facilité : saisissez le prix, le client, les mois et un acompte inférieur au prix",
  "Search name, phone, MF…": "Rechercher nom, téléphone, MF…", "New customer": "Nouveau client", "Customer": "Client", "History": "Historique", "Edit": "Modifier", "Delete": "Supprimer", "No customer matches": "Aucun client trouvé", "No customer yet": "Aucun client",
  "Customers are added here, or automatically when you make an invoice.": "Les clients s'ajoutent ici, ou automatiquement quand vous faites une facture.", "Edit customer": "Modifier le client", "Name *": "Nom *", "Notes": "Notes", "Delete this customer?": "Supprimer ce client ?",
  "Phones bought": "Téléphones achetés", "Invoices and quotes": "Factures et devis", "Repairs": "Réparations", "Cancelled": "Annulée", "Closed": "Terminée", "In progress": "En cours",
  "Bought (purchase value)": "Achats (valeur)", "Margin on sold phones": "Marge sur les vendus", "Paid to suppliers": "Payé aux fournisseurs", "Still owed": "Reste à payer", "Search a supplier…": "Rechercher un fournisseur…", "Record a payment": "Enregistrer un paiement",
  "Supplier": "Fournisseur", "In stock / sold": "En stock / vendus", "Margin": "Marge", "Paid": "Payé", "Details": "Détails", "No supplier": "Aucun fournisseur", "Suppliers come from the phones you add (field Supplier).": "Les fournisseurs viennent des téléphones ajoutés (champ Fournisseur).",
  "Payment to a supplier": "Paiement à un fournisseur", "Supplier *": "Fournisseur *", "Amount TND *": "Montant TND *", "Note": "Note", "Save the payment": "Enregistrer le paiement", "Enter the supplier and the amount.": "Saisissez le fournisseur et le montant.", "Payments": "Paiements", "Phones": "Téléphones", "Delete this payment?": "Supprimer ce paiement ?", "In stock": "En stock",
  "Late": "En retard", "Paid / closed": "Payées / terminées", "To collect": "À encaisser", "Search client, phone, product…": "Rechercher client, téléphone, produit…", "All": "Toutes", "New instalment plan": "Nouvelle facilité", "Next due": "Prochaine échéance", "Payment": "Paiement",
  "WhatsApp reminder": "Rappel WhatsApp", "No instalment plan here": "Aucune facilité ici", "Sell on instalments from the Sell page, or create a plan with the button above.": "Vendez en facilité depuis la page Vendre, ou créez une facilité avec le bouton ci-dessus.",
  "Product *": "Produit *", "Total TND *": "Total TND *", "Number of months *": "Nombre de mois *", "Create the plan": "Créer la facilité", "Monthly payment:": "Mensualité :", "Enter the client, the product, the total and the months.": "Saisissez le client, le produit, le total et les mois.",
  "The deposit must be smaller than the total": "L'acompte doit être inférieur au total", "Remaining": "Reste", "Enter the amount.": "Saisissez le montant.", "Total": "Total", "Deposit": "Acompte", "Schedule": "Échéancier", "To pay": "À payer", "Delete this plan?": "Supprimer cette facilité ?",
  "Last 7 days": "7 derniers jours", "Custom dates": "Dates personnalisées", "Money received: sales, repairs, instalment payments — minus refunds.": "Argent encaissé : ventes, réparations, paiements de facilités — moins les remboursements.", "From": "Du", "To": "Au", "Show": "Afficher",
  "Day": "Jour", "Sales": "Ventes", "Refunds": "Remboursements", "refunds": "remboursements", "Total received": "Total encaissé", "No money received in this period": "Aucun encaissement sur cette période", "Choose another period.": "Choisissez une autre période.",
  "Monthly report": "Rapport mensuel", "PDF · sales, margin, cash, top models": "PDF · ventes, marge, caisse, meilleurs modèles", "Choose a month": "Choisissez un mois",
  "All your data (phones, sales, invoices, customers, repairs, instalments, suppliers) in one small file.": "Toutes vos données (téléphones, ventes, factures, clients, réparations, facilités, fournisseurs) dans un petit fichier.",
  "Last backup: today": "Dernière sauvegarde : aujourd'hui", "Last backup:": "Dernière sauvegarde : il y a", "days ago": "jours", "Make one now and keep it somewhere safe.": "Faites-en une maintenant et gardez-la en lieu sûr.", "Create a backup now": "Créer une sauvegarde maintenant",
  "Last backups": "Dernières sauvegardes", "Credit notes": "Avoirs", "No credit note": "Aucun avoir",
  "When": "Quand", "What": "Quoi", "Who": "Qui", "Sajalni": "Sajalni", "Nothing yet": "Rien pour l'instant", "Actions in the app will show here.": "Les actions faites dans l'application s'affichent ici.",
  "Phone added": "Téléphone ajouté", "Phone edited": "Téléphone modifié", "Phone deleted": "Téléphone supprimé", "Phone status changed": "Statut du téléphone changé", "Sajalni changed": "Sajalni modifié", "Sajalni check": "Vérification Sajalni", "Phone sold": "Téléphone vendu",
  "Sale corrected": "Vente corrigée", "Repair received": "Réparation reçue", "Repair edited": "Réparation modifiée", "Repair status": "Statut de réparation", "Repair deleted": "Réparation supprimée", "Invoice created": "Facture créée", "Quote created": "Devis créé", "Quote deleted": "Devis supprimé",
  "Customer added": "Client ajouté", "Customer edited": "Client modifié", "Customer deleted": "Client supprimé", "Instalment plan created": "Facilité créée", "Instalment payment": "Paiement de facilité", "Instalment payment removed": "Paiement de facilité supprimé", "Instalment plan deleted": "Facilité supprimée",
  "Supplier payment": "Paiement fournisseur", "Supplier payment removed": "Paiement fournisseur supprimé", "Backup created": "Sauvegarde créée" });
RX.push([/^Last backup (\d+) days ago$/, "Dernière sauvegarde il y a $1 jours"], [/^Backup ready \((.*) KB\)$/, "Sauvegarde prête ($1 Ko)"], [/^Sale cancelled · credit note (AV\d+)$/, "Vente annulée · avoir $1"], [/^Payment · (.*)$/, "Paiement · $1"],
  [/^(\d+) sales$/, "$1 ventes"], [/^(\d+) repairs$/, "$1 réparations"], [/^(\d+) payments(.*)$/, "$1 paiements$2"], [/^(.*) TND · (\d+) months$/, "$1 TND · $2 mois"], [/^Remaining (.*) TND$/, "Reste $1 TND"], [/^(.*) TND · (\d+) days late$/, "$1 TND · $2 jours de retard"],
  [/^Last purchase (.*)$/, "Dernier achat $1"], [/^(.*) TND · (\d+) without price$/, "$1 TND · $2 sans prix"], [/^Sold (.*)$/, "Vendu $1"], [/^Still owed: (.*)$/, "Reste à payer : $1"]);
Object.assign(FR, { "Parallel phones never checked": "Parallèles jamais vérifiés", "Old Sajalni checks (30+ days)": "Vérifications anciennes (30 j+)", "Slow movers (30+ days in stock)": "Stock lent (30 jours et plus)", "Repair list": "Liste de réparation", "Defective": "Défectueux",
  "Nothing here": "Rien ici", "Nothing to do in this list.": "Rien à faire dans cette liste." });
RX.push([/^(\d+) days in stock$/, "$1 jours en stock"], [/^Export (.*)$/, "Export $1"]);
Object.assign(FR, { "Billing": "Facturation", "Invoices": "Factures", "Quotes": "Devis", "New invoice": "Nouvelle facture", "New quote": "Nouveau devis", "Number": "Numéro", "Client": "Client", "Products": "Produits", "Total TTC": "Total TTC",
  "Open the PDF": "Ouvrir le PDF", "Duplicate": "Dupliquer", "Convert to invoice": "Transformer en facture", "Search client or number…": "Rechercher un client ou un numéro…", "No quote yet": "Aucun devis", "No invoice yet": "Aucune facture",
  "Nothing matches": "Aucun résultat", "Create the first one with the button above.": "Créez le premier avec le bouton ci-dessus.", "Client name *": "Nom du client *", "Phone": "Téléphone", "MF (tax number)": "MF (matricule fiscal)", "Address": "Adresse",
  "prices TTC (VAT included)": "prix TTC (TVA incluse)", "Add a line": "Ajouter une ligne", "Product": "Produit", "Product (e.g. Câble USB-C 1 m)": "Produit (ex. Câble USB-C 1 m)", "Quantity": "Quantité", "Unit price TTC": "Prix unitaire TTC", "Price TTC": "Prix TTC",
  "Remove the line": "Supprimer la ligne", "Qty": "Qté", "Total": "Total", "Add the timbre fiscal (1,000 TND) to the total": "Ajouter le timbre fiscal (1,000 TND) au total", "No timbre fiscal on a quote.": "Pas de timbre fiscal sur un devis.", "Timbre fiscal 1,000 TND added to the total (required on an invoice).": "Timbre fiscal 1,000 TND ajouté au total (obligatoire sur une facture).", "Conditions": "Conditions", "Additional information": "Informations additionnelles",
  "Generate the quote": "Générer le devis", "Generate the invoice": "Générer la facture", "Enter the client name.": "Saisissez le nom du client.", "Add at least one product.": "Ajoutez au moins un produit.", "Delete this quote?": "Supprimer ce devis ?",
  "Timbre fiscal": "Timbre fiscal", "Total HT": "Total HT" });
RX.push([/^Invoice (T\d+)$/, "Facture $1"], [/^Invoice from quote (DV\d+)$/, "Facture depuis le devis $1"], [/^Line (\d+): enter the product and its price\.$/, "Ligne $1 : saisissez le produit et son prix."],
  [/^(Invoice|Quote) ((?:T|DV)\d+) saved \((.*) KB\)$/, (m, k, n, z) => `${k === "Quote" ? "Devis" : "Facture"} ${n} enregistré${k === "Quote" ? "" : "e"} (${z} Ko)`], [/^Quote ((?:DV)\d+) for (.*) will be deleted\.$/, "Le devis $1 de $2 sera supprimé."]);
Object.assign(FR, { "Invoice": "Facture", "Print anyway?": "Imprimer quand même ?", "Print": "Imprimer", "This sale has no price: the invoice amounts will be empty.": "Cette vente n'a pas de prix : les montants de la facture seront vides.", "Invoice number missing: run database migration 009 in Supabase": "Numéro de facture manquant : exécutez la migration 009 dans Supabase" });
Object.assign(FR, { "Slow movers (30+ days)": "Stock lent (30 jours et plus)", "Warranties ending within 30 days": "Garanties qui finissent dans 30 jours", "Today": "Aujourd'hui", "7 days": "7 jours", "30 days": "30 jours", "This month": "Ce mois", "This year": "Cette année", "Period": "Période", "Supplier": "Fournisseur", "All suppliers": "Tous les fournisseurs", "Seller": "Vendeur", "All sellers": "Tous les vendeurs", "All statuses": "Tous les statuts", "Received": "Reçu le", "Sajalni": "Sajalni",
  "Search IMEI, S/N, model…": "Rechercher IMEI, S/N, modèle…", "Authorised": "Autorisés", "Not authorised": "Non autorisés", "All phones": "Tous les téléphones", "Last check": "Dernière vérification", "Never": "Jamais", "Check": "Vérifier",
  "Mark as authorised": "Marquer autorisé", "Mark as not authorised": "Marquer non autorisé", "Back to To check": "Remettre à vérifier", "Still to check": "Toujours à vérifier",
  "No phone in this list": "Aucun téléphone dans cette liste", "Nothing to do here.": "Rien à faire ici.", "Change or clear the search.": "Modifiez ou effacez la recherche.",
  "Not authorised phones in stock": "Téléphones non autorisés en stock", "Parallel phones to check on Sajalni": "Téléphones parallèles à vérifier sur Sajalni",
  "Per page": "Par page", "Previous page": "Page précédente", "Next page": "Page suivante", "Sajalni: to check": "Sajalni : à vérifier", "Reference / message (optional)": "Référence / message (facultatif)" });
Object.assign(FR, { "Filters": "Filtres", "Type": "Type", "Model": "Modèle", "All models": "Tous les modèles", "Purchase date": "Date d'achat", "Sale date": "Date de vente", "Clear filters": "Effacer les filtres",
  "No phone matches": "Aucun téléphone trouvé", "Change or clear the filters.": "Modifiez ou effacez les filtres." });

Object.assign(FR, { "Download the data": "Télécharger les données", "The file goes to your Downloads folder. Copy it to a USB key or Google Drive.": "Le fichier arrive dans vos Téléchargements. Copiez-le sur une clé USB ou Google Drive.",
  "Download": "Télécharger", "Send on WhatsApp": "Envoyer sur WhatsApp", "You choose the contact and send the file yourself.": "Vous choisissez le contact et envoyez le fichier vous-même.",
  "Automatic sending": "Envoi automatique", "A WhatsApp message with a download link goes to": "Un message WhatsApp avec un lien de téléchargement part vers",
  ", and every Sunday at 21:00 without you doing anything.": ", et chaque dimanche à 21h sans rien faire.", "Send now": "Envoyer maintenant",
  "Not set up yet: follow the 3 steps below once (10 minutes).": "Pas encore configuré : suivez une seule fois les 3 étapes ci-dessous (10 minutes).", "See how": "Voir comment",
  "How it works": "Comment ça marche", "Set it up once": "Configuration (une seule fois)",
  "SmartStock collects every table into one file (smartstock-sauvegarde-date.json.gz, about 100 to 300 KB) and your browser saves it. Nothing leaves your computer.": "SmartStock rassemble toutes les tables dans un seul fichier (smartstock-sauvegarde-date.json.gz, environ 100 à 300 Ko) et votre navigateur l'enregistre. Rien ne quitte votre ordinateur.",
  "On a phone: the share menu opens, choose WhatsApp then the contact. On a computer: the file is downloaded and WhatsApp Web opens on the shop's number with the message ready; attach the file from Downloads and send.": "Sur téléphone : le menu Partager s'ouvre, choisissez WhatsApp puis le contact. Sur ordinateur : le fichier est téléchargé et WhatsApp Web s'ouvre sur le numéro de la boutique avec le message prêt ; joignez le fichier depuis Téléchargements et envoyez.",
  "WhatsApp does not let a website send a file by itself. So the server saves the file in your Supabase storage (private) and sends a WhatsApp text to the shop's number with a download link valid 7 days. Files older than 60 days are deleted.": "WhatsApp ne permet pas à un site d'envoyer un fichier tout seul. Le serveur enregistre donc le fichier dans votre stockage Supabase (privé) et envoie un message WhatsApp au numéro de la boutique avec un lien de téléchargement valable 7 jours. Les fichiers de plus de 60 jours sont supprimés.",
  "On the phone with WhatsApp": "Sur le téléphone avec WhatsApp", ": open callmebot.com, add the CallMeBot number shown there to your contacts and send it the message below. The bot answers with your apikey.": " : ouvrez callmebot.com, ajoutez à vos contacts le numéro CallMeBot indiqué sur le site et envoyez-lui le message ci-dessous. Le bot répond avec votre apikey.",
  "On Render (backend > Environment): add CALLMEBOT_APIKEY = your apikey, and BACKUP_CRON_KEY = a long secret word you invent. Save, Render restarts.": "Sur Render (backend > Environment) : ajoutez CALLMEBOT_APIKEY = votre apikey, et BACKUP_CRON_KEY = un long mot secret que vous inventez. Enregistrez, Render redémarre.",
  "For every Sunday: on GitHub (repository > Settings > Secrets and variables > Actions) add BACKUP_URL = https://smartphone-manager.onrender.com/api/v1/backup/cron and BACKUP_KEY = the same secret word. Then Actions > Weekly backup > Run workflow to test.": "Pour chaque dimanche : sur GitHub (dépôt > Settings > Secrets and variables > Actions) ajoutez BACKUP_URL = https://smartphone-manager.onrender.com/api/v1/backup/cron et BACKUP_KEY = le même mot secret. Puis Actions > Weekly backup > Run workflow pour tester.",
  "The link gives access to all your data: do not forward that message.": "Le lien donne accès à toutes vos données : ne transférez pas ce message.",
  "Automatic WhatsApp is not set up yet (CALLMEBOT_APIKEY missing on Render)": "L'envoi WhatsApp automatique n'est pas encore configuré (CALLMEBOT_APIKEY manquant sur Render)",
  "WhatsApp refused the message: check CALLMEBOT_APIKEY and WHATSAPP_PHONE on Render": "WhatsApp a refusé le message : vérifiez CALLMEBOT_APIKEY et WHATSAPP_PHONE sur Render" });
RX.push([/^Sent to WhatsApp \((\d+) KB\)$/, "Envoyé sur WhatsApp ($1 Ko)"]);
Object.assign(FR, { "Quote": "Devis", "Credit note": "Avoir", "Duplicate models": "Modèles en double", "models to merge": "modèles à fusionner", "phones to rename": "téléphones à renommer", "All clean": "Tout est propre", "phones": "téléphones",
  "All model names are clean": "Tous les noms de modèles sont propres", "RAM/ROM unknown": "RAM/ROM inconnue", "Merge": "Fusionner", "Merge all": "Tout fusionner",
  "Same phone, same RAM and ROM, written in different ways. Merging gives every phone (in stock and sold) one name with its RAM/ROM. Prices, sales and history do not change.": "Même téléphone, même RAM et ROM, écrit de plusieurs façons. La fusion donne à chaque téléphone (en stock et vendu) un seul nom avec sa RAM/ROM. Les prix, ventes et historiques ne changent pas.",
  "Name and RAM/ROM do not match: check these phones": "Le nom et la RAM/ROM ne correspondent pas : vérifiez ces téléphones", "Fields:": "Champs :",
  "phones will be renamed in": "téléphones seront renommés dans", "models.": "modèles.", "Merge all duplicate models?": "Fusionner tous les modèles en double ?", "phones renamed": "téléphones renommés",
  "Open the PDF, then Print from its menu": "Ouvrez le PDF, puis Imprimer depuis son menu" });
Object.assign(FR, { "One Excel file with all your data on one sheet, one table under the other: stock, sold phones, sales, invoices, customers, suppliers... Copy it to a USB key or Google Drive.": "Un fichier Excel avec toutes vos données sur une seule feuille, un tableau sous l'autre : stock, téléphones vendus, ventes, factures, clients, fournisseurs… Copiez-le sur une clé USB ou Google Drive.",
  "Download Excel": "Télécharger Excel", "Technical copy (JSON)": "Copie technique (JSON)", "The Excel file is ready to send: you choose the contact and send it yourself.": "Le fichier Excel est prêt à envoyer : vous choisissez le contact et l'envoyez vous-même.",
  "The Excel file is sent by": "Le fichier Excel est envoyé par", "Not set up yet: choose one way below and set it up once (10 minutes).": "Pas encore configuré : choisissez un moyen ci-dessous et configurez-le une seule fois (10 minutes).",
  "SmartStock puts every table of the database in one Excel file, on one sheet: a contents list at the top (click a name to jump to its table), then the tables one under the other (stock, sold phones, sales, invoices, customers, suppliers, instalments, repairs, Sajalni, brands, activity, settings), and your browser saves it. The technical copy (JSON) holds exactly the same data in the format used to restore the database.": "SmartStock met toutes les tables de la base dans un seul fichier Excel, sur une seule feuille : un sommaire en haut (cliquez sur un nom pour aller au tableau), puis les tableaux l'un sous l'autre (stock, téléphones vendus, ventes, factures, clients, fournisseurs, facilités, réparations, Sajalni, marques, activité, réglages), et votre navigateur l'enregistre. La copie technique (JSON) contient exactement les mêmes données, au format qui sert à restaurer la base.",
  "The server makes the Excel file, keeps it 60 days in your Supabase storage (private) and sends it by the way you set up below. With BACKUP_CRON_KEY and the GitHub step it also runs every Sunday at 21:00.": "Le serveur fabrique le fichier Excel, le garde 60 jours dans votre stockage Supabase (privé) et l'envoie par le moyen configuré ci-dessous. Avec BACKUP_CRON_KEY et l'étape GitHub, il le fait aussi chaque dimanche à 21h.",
  "Set it up once: choose one way": "Configuration (une seule fois) : choisissez un moyen",
  "TextMeBot (recommended, 1 $/month)": "TextMeBot (recommandé, 1 $/mois)", ": the Excel file itself arrives in WhatsApp": " : le fichier Excel arrive directement dans WhatsApp",
  ". On textmebot.com click Request ApiKey (2 days free to test), link your WhatsApp with the QR code from the email, choose the 1 $ plan (yourself only). On Render add TEXTMEBOT_APIKEY = your apikey.": ". Sur textmebot.com cliquez Request ApiKey (2 jours gratuits pour tester), reliez votre WhatsApp avec le QR code reçu par e-mail, choisissez l'offre à 1 $ (vous seul). Sur Render ajoutez TEXTMEBOT_APIKEY = votre apikey.",
  "Telegram (free)": "Telegram (gratuit)", ": the Excel file itself arrives in Telegram. In Telegram open @BotFather, send /newbot and copy the token. Send any message to your new bot, then open api.telegram.org/bot(TOKEN)/getUpdates and copy the chat id. On Render add TELEGRAM_BOT_TOKEN and TELEGRAM_CHAT_ID.": " : le fichier Excel arrive directement dans Telegram. Dans Telegram ouvrez @BotFather, envoyez /newbot et copiez le token. Envoyez un message à votre nouveau bot, puis ouvrez api.telegram.org/bot(TOKEN)/getUpdates et copiez le chat id. Sur Render ajoutez TELEGRAM_BOT_TOKEN et TELEGRAM_CHAT_ID.",
  "CallMeBot (free, link only)": "CallMeBot (gratuit, lien seulement)", ": a WhatsApp text with the download link. Their bot is often full: try again in a few days. On Render add CALLMEBOT_APIKEY.": " : un message WhatsApp avec le lien de téléchargement. Leur bot est souvent complet : réessayez dans quelques jours. Sur Render ajoutez CALLMEBOT_APIKEY.",
  "Every Sunday automatically": "Chaque dimanche automatiquement", "On Render add BACKUP_CRON_KEY = a long secret word you invent.": "Sur Render ajoutez BACKUP_CRON_KEY = un long mot secret que vous inventez.",
  "On GitHub (repository > Settings > Secrets and variables > Actions) add BACKUP_URL = https://smartphone-manager.onrender.com/api/v1/backup/cron and BACKUP_KEY = the same secret word. Then Actions > Weekly backup > Run workflow to test.": "Sur GitHub (dépôt > Settings > Secrets and variables > Actions) ajoutez BACKUP_URL = https://smartphone-manager.onrender.com/api/v1/backup/cron et BACKUP_KEY = le même mot secret. Puis Actions > Weekly backup > Run workflow pour tester.",
  "You can set up several ways: the file goes to each one. If one is down, the others still get it.": "Vous pouvez configurer plusieurs moyens : le fichier part vers chacun. Si l'un ne marche pas, les autres le reçoivent quand même.",
  "The download link gives access to all your data: do not forward those messages.": "Le lien de téléchargement donne accès à toutes vos données : ne transférez pas ces messages.",
  "Sent by": "Envoyé par", "Automatic sending is not set up yet (TEXTMEBOT_APIKEY, TELEGRAM_BOT_TOKEN or CALLMEBOT_APIKEY missing on Render)": "L'envoi automatique n'est pas encore configuré (TEXTMEBOT_APIKEY, TELEGRAM_BOT_TOKEN ou CALLMEBOT_APIKEY manquant sur Render)" });
Object.assign(FR, { "All your data (phones, sales, invoices, customers, repairs, instalments, suppliers) in one Excel file.": "Toutes vos données (téléphones, ventes, factures, clients, réparations, facilités, fournisseurs) dans un fichier Excel.",
  "The app prepares the Excel file and opens WhatsApp: you choose the contact and press send.": "L'application prépare le fichier Excel et ouvre WhatsApp : vous choisissez le contact et appuyez sur envoyer.",
  "1. Press Send on WhatsApp: the app prepares the file (a few seconds). 2. Press Open WhatsApp. 3. In WhatsApp, choose the contact (yourself, the shop number, anyone) and send.": "1. Appuyez sur Envoyer sur WhatsApp : l'application prépare le fichier (quelques secondes). 2. Appuyez sur Ouvrir WhatsApp. 3. Dans WhatsApp, choisissez le contact (vous-même, le numéro de la boutique, n'importe qui) et envoyez.",
  "On a phone, the Excel file itself is attached to the message. On a computer, browsers do not allow attaching a file to WhatsApp, so the message contains a download link to the Excel file (valid 7 days); the file is also kept 60 days in your Supabase storage.": "Sur téléphone, le fichier Excel lui-même est joint au message. Sur ordinateur, les navigateurs ne permettent pas de joindre un fichier à WhatsApp : le message contient donc un lien de téléchargement du fichier Excel (valable 7 jours) ; le fichier est aussi gardé 60 jours dans votre stockage Supabase.",
  "The download link gives access to all your data: send it only to people you trust.": "Le lien de téléchargement donne accès à toutes vos données : envoyez-le seulement à des personnes de confiance.",
  "Open WhatsApp": "Ouvrir WhatsApp", "Copy the message": "Copier le message", "Backup ready": "Sauvegarde prête", "Open WhatsApp, choose the contact, then send.": "Ouvrez WhatsApp, choisissez le contact, puis envoyez.",
  "Message copied": "Message copié", "Copy failed": "Copie impossible" });
Object.assign(FR, { "Invoice type": "Type de facture", "Normal": "Normale", "Declared": "Déclarée", "Invoice number *": "N° de facture *", "e.g. 2026/045": "ex. 2026/045",
  "Declared invoice: you type its number (declaration).": "Facture déclarée : vous saisissez son numéro (déclaration).", "Normal invoice: numbered automatically (T series).": "Facture normale : numérotée automatiquement (série T).",
  "VAT rate": "Taux de TVA", "Custom rate…": "Taux personnalisé…", "Rate %": "Taux %", "Comment": "Commentaire", "e.g. special rate": "ex. taux spécial",
  "Enter a VAT rate between 0 and 100 %.": "Entrez un taux de TVA entre 0 et 100 %.", "Enter the invoice number (declared invoice).": "Entrez le numéro de la facture (facture déclarée).",
  "Delete this invoice?": "Supprimer cette facture ?", "will be deleted.": "sera supprimé.", "will be deleted. The next invoice will take its number, so no number is missing.": "sera supprimée. La prochaine facture reprendra son numéro : aucun numéro ne manquera.",
  "deleted": "supprimée", "Quote saved:": "Devis enregistré :", "Invoice saved:": "Facture enregistrée :", "Quote deleted": "Devis supprimé", "All invoices": "Toutes les factures", "All": "Toutes", "Sections": "Sections", "Customers list": "Liste des clients",
  "switched on": "activés", "switched off": "désactivés",
  "Only the last invoice can be deleted (otherwise a number would be missing)": "Seule la dernière facture peut être supprimée (sinon un numéro manquerait)",
  "This invoice belongs to a phone sale: cancel the sale instead (Sold phones)": "Cette facture appartient à une vente de téléphone : annulez plutôt la vente (Téléphones vendus)",
  "A credit note cannot be deleted": "Un avoir ne peut pas être supprimé", "Enter the invoice number (declared invoice)": "Entrez le numéro de la facture (facture déclarée)",
  "Invoice number: letters, digits, / . - only": "N° de facture : lettres, chiffres, / . - seulement",
  "Run database migration 012 first (VAT rate and declared invoices)": "Lancez d'abord la migration 012 de la base (taux de TVA et factures déclarées)",
  "Run database migration 012 first (settings)": "Lancez d'abord la migration 012 de la base (paramètres)" });
RX.push([/^Invoice number (.+) already exists$/, "Le n° de facture $1 existe déjà"]);
Object.assign(FR, { "Brand": "Marque", "Brands": "Marques", "All brands": "Toutes les marques", "No brand": "Sans marque", "Manage brands": "Gérer les marques", "Supplier phone": "Tél. du fournisseur",
  "A Tunisian phone is always Autorisé": "Un smartphone tunisien est toujours Autorisé", "The brands offered when you add a phone, and in the Stock filter.": "Les marques proposées quand vous ajoutez un téléphone, et dans le filtre du Stock.",
  "New brand": "Nouvelle marque", "e.g. Ulefone": "ex. Ulefone", "Add the brand": "Ajouter la marque", "In stock": "En stock", "All phones": "Tous les téléphones", "No brand yet": "Aucune marque pour l'instant",
  "Add the first one above.": "Ajoutez la première ci-dessus.", "Brand added:": "Marque ajoutée :", "Rename the brand": "Renommer la marque", "The phones of this brand are renamed too.": "Les téléphones de cette marque sont renommés aussi.",
  "Delete this brand?": "Supprimer cette marque ?", "Deleted": "Supprimé", "Rename": "Renommer",
  "Type an IMEI, a serial number or a model: suggestions appear as you type.": "Tapez un IMEI, un n° de série ou un modèle : les suggestions apparaissent pendant la saisie.",
  "Scan or type IMEI / Serial Number / model": "Scannez ou tapez IMEI / N° de série / modèle", "No phone in stock matches": "Aucun téléphone en stock ne correspond à", "Not authorised": "Non autorisé",
  "This brand is used by phones: rename it instead": "Cette marque est utilisée par des téléphones : renommez-la plutôt", "Brand: 1 to 40 letters, digits, spaces and . & ' + -": "Marque : 1 à 40 lettres, chiffres, espaces et . & ' + -",
  "Run database migration 013 first (brands)": "Lancez d'abord la migration 013 de la base (marques)" });
RX.push([/^Brand (.+) already exists$/, "La marque $1 existe déjà"]);
Object.assign(FR, { "Less": "Moins", "More actions": "Plus d'actions", "Nothing to do": "Rien à faire", "Nothing to do for": "Rien à faire pour", "Sajalni checks": "Sajalni", "blocked phones": "bloqués",
  "repairs": "réparations", "warranties": "garanties", "prices": "prix", "backup": "sauvegarde", "Sell": "Vendre", "Edit the sale (price, client)": "Modifier la vente (prix, client)" });
Object.assign(FR, { "All kinds": "Tous", "Edit Sajalni status": "Modifier le statut Sajalni" });
Object.assign(FR, { "Today's ticket": "Ticket du jour", "Phones sold": "Téléphones vendus", "Repairs delivered": "Réparations livrées", "Instalments collected": "Facilités encaissées", "Refunds": "Remboursements",
  "Cash today": "Caisse du jour", "Margin on sales": "Marge sur ventes", "See the cash register": "Voir la caisse", "in TND": "en TND", "what is waiting for you": "ce qui attend une action",
  "do not sell": "à ne pas vendre", "price to fill in": "prix à compléter", "parallel phones": "téléphones parallèles", "Late instalments": "Facilités en retard", "due date passed": "échéance passée",
  "to give back to the client": "à rendre au client", "Backup": "Sauvegarde", "no backup yet": "aucune sauvegarde", "days ago": "jours", "done today": "faite aujourd'hui", "Type · supplier": "Type · fournisseur",
  "value": "valeur", "Brand": "Marque", "Not authorised in stock": "Non autorisés en stock", "Sales without a price": "Ventes sans prix", "To check on Sajalni": "À vérifier sur Sajalni", "Repairs ready": "Réparations prêtes" });
Object.assign(FR, {"Hello": "Bonjour", "Good evening": "Bonsoir", "Scan or type an IMEI, a model, a client": "Scanner ou taper un IMEI, un modèle, un client", "Scan": "Scanner", "Scan a barcode": "Scanner un code-barres", "New invoice": "Nouvelle facture", "New repair": "Nouvelle réparation", "Cash today": "Caisse du jour", "No figure for yesterday": "Pas de chiffre pour hier", "vs yesterday": "par rapport à hier", "phones sold": "téléphones vendus", "phone sold": "téléphone vendu", "of sales": "des ventes", "on today's sales": "sur les ventes du jour", "Workshop": "Atelier", "repairs delivered": "réparations livrées", "repair delivered": "réparation livrée", "things are waiting for you": "choses attendent une action", "thing is waiting for you": "chose attend une action", "Nothing is waiting": "Rien n'attend", "All clear": "Tout est à jour", "Nothing needs your attention right now.": "Rien ne demande votre attention pour l'instant.", "Up to date": "À jour", "View": "Voir", "Fill in": "Compléter", "Check": "Vérifier", "Remind": "Relancer", "Back up": "Sauvegarder", "to collect": "à encaisser", "d": "j", "Warranties ending": "Garanties qui finissent", "within 30 days": "dans les 30 jours", "See the stock": "Voir le stock", "purchase value": "valeur d'achat", "By type": "Par type", "Repaired": "Réparés", "Others": "Autres", "phones in stock for more than 30 days": "téléphones en stock depuis plus de 30 jours", "phone in stock for more than 30 days": "téléphone en stock depuis plus de 30 jours", "Sold": "Vendus", "Your sales will show here.": "Vos ventes apparaîtront ici.", "Sell a phone": "Vendre un téléphone", "In stock": "En stock", "Nothing found": "Aucun résultat", "The same list as « To do » on the dashboard.": "La même liste que « À traiter » sur le tableau de bord.", "To do": "À traiter", "Details": "Détails", "Edit the sale": "Modifier la vente", "Cancel the sale": "Annuler la vente", "Not authorised on Sajalni: do not sell before a new check.": "Non autorisé sur Sajalni : ne pas vendre avant une nouvelle vérification.", "Serial number": "N° de série", "Owner": "Propriétaire", "Color": "Couleur", "Purchase": "Achat", "Supplier": "Fournisseur", "Purchase date": "Date d'achat", "days in stock": "jours en stock", "Purchase price": "Prix d'achat", "Sale": "Vente", "Expected sale": "Vente prévue", "Client": "Client", "Sale price": "Prix de vente", "Margin": "Marge", "Seller": "Vendeur", "Notes": "Notes", "History": "Historique", "No history yet": "Pas encore d'historique", "Close": "Fermer", "Phone": "Téléphone", "Undo": "Annuler", "removed from the stock": "retiré du stock", "removed": "supprimé", "Undone": "Annulé", "removed from the customer file": "retiré du fichier clients", "Payment of": "Paiement de", "Instalment plan of": "Facilité de", "Repair ticket deleted": "Ticket de réparation supprimé", "its number will be used again": "son numéro sera réutilisé", "No phone matches": "Aucun téléphone ne correspond", "Change the search or the filters.": "Changez la recherche ou les filtres.", "Clear the search and filters": "Effacer la recherche et les filtres", "No sale yet": "Aucune vente pour l'instant", "Every phone you sell shows here, with its invoice and warranty.": "Chaque téléphone vendu apparaît ici, avec sa facture et sa garantie.", "No phone in stock": "Aucun téléphone en stock", "Add your phones: scan the IMEI, the rest is filled in for known models.": "Ajoutez vos téléphones : scannez l'IMEI, le reste se remplit pour les modèles déjà connus.", "New customer": "Nouveau client", "Sell on instalments": "Vendre en facilité", "No repair matches": "Aucune réparation ne correspond", "No repair here": "Aucune réparation ici", "When a client leaves a phone, create a ticket: you follow the fault, the price and the day it is ready, and the client gets a receipt.": "Quand un client vous laisse un téléphone, créez un ticket : vous suivez la panne, le prix et le jour où il est prêt, et le client reçoit un reçu.", "Change or clear the search.": "Modifiez ou effacez la recherche.", "Save and add another": "Enregistrer et ajouter un autre", "« Save and add another » keeps the model, supplier and prices: only the IMEI of the next phone is left to scan.": "« Enregistrer et ajouter un autre » garde le modèle, le fournisseur et les prix : il ne reste qu'à scanner l'IMEI du téléphone suivant.", "Already known": "Déjà connu", "in stock": "en stock", "Last one added": "Dernier ajouté le", "supplier": "fournisseur", "buy": "achat", "sale": "vente", "Ignore": "Ignorer", "Filled in like the last one: check and scan the IMEI": "Rempli comme le dernier : vérifiez puis scannez l'IMEI", "Saved": "Enregistré", "phones added": "téléphones ajoutés", "phone added": "téléphone ajouté", "Saving…": "Enregistrement…", "Save": "Enregistrer", "Administration": "Administration", "always visible": "toujours visible", "months": "mois", "No warranty": "Sans garantie", "Menu pages": "Pages du menu", "Shop and invoices": "Boutique et factures", "Default values": "Valeurs par défaut", "Appearance": "Apparence", "A hidden page leaves the menu on every device; its data stays.": "Une page masquée disparaît du menu sur tous les appareils ; ses données restent.", "Printed at the top of every invoice, quote and receipt.": "Imprimé en haut de chaque facture, devis et reçu.", "Shop name": "Nom de la boutique", "Activity": "Activité", "Tax number (MF)": "Matricule fiscal (MF)", "Address": "Adresse", "Optional": "Facultatif", "Default VAT": "TVA par défaut", "Phone warranty": "Garantie téléphone", "Battery warranty": "Garantie batterie", "Lines per page": "Lignes par page", "On this device only": "Sur cet appareil seulement", "Theme": "Thème", "Light": "Clair", "Dark": "Sombre", "Accent colour": "Couleur d'accent", "Lite mode (faster)": "Mode léger (plus rapide)", "Cancel": "Annuler", "changes not saved": "modifications non enregistrées", "change not saved": "modification non enregistrée", "The shop name cannot be empty": "Le nom de la boutique ne peut pas être vide", "This page cannot be hidden: ": "Cette page ne peut pas être masquée : ", "Overview": "Vue d'ensemble", "Data": "Données"});
Object.assign(FR, { "Use these details": "Remplir" });
RX.push([/^Hello, (.+)$/, "Bonjour, $1"]);
boot();
