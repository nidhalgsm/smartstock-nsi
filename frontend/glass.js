// Presentation only: liquid-glass refraction (Chromium) and pointer light. No data, no API calls.
(() => {
  const ua = navigator.userAgent, NS = "http://www.w3.org/2000/svg";
  const lens = /Chrome\/|Edg\//.test(ua) && !/Firefox|CriOS|FxiOS/.test(ua);
  const SEL = ".side, .tabbar, .top .search, .top .ico, .top > .me, .box, .menu, .lcard";
  const M = new Map(); let n = 0, defs;
  const map = (w, h, r, e) => `<svg xmlns="${NS}" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}"><defs><linearGradient id="x" x1="100%" y1="0" x2="0" y2="0"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#f00"/></linearGradient><linearGradient id="y" x1="0" y1="0" x2="0" y2="100%"><stop offset="0" stop-color="#000"/><stop offset="1" stop-color="#00f"/></linearGradient></defs><rect width="${w}" height="${h}" fill="#000"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#x)"/><rect width="${w}" height="${h}" rx="${r}" fill="url(#y)" style="mix-blend-mode:difference"/><rect x="${e}" y="${e}" width="${w - 2 * e}" height="${h - 2 * e}" rx="${Math.max(0, r - e)}" fill="#808080" style="filter:blur(${e * .6}px)"/></svg>`;
  function build(el) { const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
    const r = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, w / 2, h / 2), key = w + "x" + h + "x" + r, o = M.get(el);
    if (o && o.key === key) return; if (o && o.f) o.f.remove();
    const m = Math.min(w, h), e = Math.max(5, Math.min(22, m * .14)), s = -Math.max(14, Math.min(70, m * .5)), id = "lg" + (++n), u = "data:image/svg+xml," + encodeURIComponent(map(w, h, r, e));
    const ch = (k, c) => `<feDisplacementMap in="SourceGraphic" in2="m" scale="${s * k}" xChannelSelector="R" yChannelSelector="B" result="d${c}"/><feColorMatrix in="d${c}" type="matrix" values="${c === "r" ? "1 0 0 0 0 0 0 0 0 0 0 0 0 0 0" : c === "g" ? "0 0 0 0 0 0 1 0 0 0 0 0 0 0 0" : "0 0 0 0 0 0 0 0 0 0 0 0 1 0 0"} 0 0 0 1 0" result="${c}"/>`;
    const f = document.createElementNS(NS, "filter"); f.id = id; ["x", "y", "width", "height"].forEach((a, i) => f.setAttribute(a, [0, 0, w, h][i]));
    f.setAttribute("filterUnits", "userSpaceOnUse"); f.setAttribute("color-interpolation-filters", "sRGB");
    f.innerHTML = `<feImage href="${u}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="m"/>${ch(1, "r")}${ch(.94, "g")}${ch(.88, "b")}<feBlend in="r" in2="g" mode="screen" result="rg"/><feBlend in="rg" in2="b" mode="screen"/>`;
    defs.appendChild(f); M.set(el, { key, f }); el.style.setProperty("--lens", `url(#${id})`); }
  const ro = lens && new ResizeObserver(es => es.forEach(e => build(e.target)));
  const attach = el => { if (!M.has(el)) { M.set(el, {}); ro.observe(el); } };
  const scan = root => { if (root.nodeType !== 1) return; if (root.matches(SEL)) attach(root); root.querySelectorAll(SEL).forEach(attach); };
  if (lens) { defs = document.createElementNS(NS, "svg"); defs.setAttribute("aria-hidden", "true"); defs.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
    document.body.appendChild(defs); scan(document.body);
    new MutationObserver(ms => { ms.forEach(m => m.addedNodes.forEach(scan));
      M.forEach((o, el) => { if (!el.isConnected) { ro.unobserve(el); if (o.f) o.f.remove(); M.delete(el); } }); }).observe(document.body, { childList: true, subtree: true }); }
  // specular light follows the mouse across glass surfaces
  let raf = 0, ev, lit = [];
  addEventListener("pointermove", e => { if (e.pointerType !== "mouse") return; ev = e; if (raf) return; raf = requestAnimationFrame(() => { raf = 0;
    const t = ev.target.closest ? ev.target : null, now = t ? [t.closest(".pill, .ico, .search"), t.closest(".card, .glass, .box, .menu")].filter(Boolean) : [];
    lit.forEach(el => { if (!now.includes(el)) { el.style.removeProperty("--mx"); el.style.removeProperty("--my"); } });
    now.forEach(el => { const r = el.getBoundingClientRect(); el.style.setProperty("--mx", ((ev.clientX - r.left) / r.width * 100).toFixed(1) + "%"); el.style.setProperty("--my", ((ev.clientY - r.top) / r.height * 100).toFixed(1) + "%"); });
    lit = now; }); }, { passive: true });
})();
