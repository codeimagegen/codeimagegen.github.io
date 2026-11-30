// Project page for "Code-based Image Generation: Benchmarking, Baselines, and Improved Rewards". Every number comes from window.PAPER (data.js)
// or from the JSON files in assets/. Charts are hand-written SVG.
"use strict";

const P = window.PAPER;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const REDUCED = matchMedia("(prefers-reduced-motion: reduce)").matches;
const COL = { IR: "var(--look)", PR: "var(--read)", IPR: "var(--both)", avgR: "var(--avg)" };
// Set once the visitor scrolls or interacts, from the first moment the script runs (the leaderboard data loads later).
let userMoved = false;
["wheel", "touchstart", "keydown", "pointerdown"].forEach((t) => window.addEventListener(t, () => { userMoved = true; }, { once: true, passive: true, capture: true }));
// Text in a reward colour: PR and avgR are too pale for text on paper, so their labels are ink.
const TXT = (k) => (k === "PR" || k === "avgR" ? "var(--ink)" : COL[k]);
const MODE = { image: COL.IR, program: COL.PR, both: COL.IPR, IR: COL.IR, PR: COL.PR, IPR: COL.IPR, avgR: COL.avgR };

/* ------------------------------------------------------------------ numbers */

const neg = (s) => s.replace(/^-/, "−");
function fmt(v, f) {
  if (v == null) return "–";
  if (Array.isArray(v)) {
    const g = f === "ci2" ? "d2" : f === "ci0" ? "d0" : "d1";
    return "[" + v.map((x) => fmt(x, g)).join(", ") + "]";
  }
  if (typeof v !== "number") return String(v);
  switch (f) {
    case "d0": return neg(v.toFixed(0));
    case "d1": return neg(v.toFixed(1));
    case "d2": return neg(v.toFixed(2));
    case "sign1": return (v > 0 ? "+" : "") + neg(v.toFixed(1));
    case "sign2": return (v > 0 ? "+" : "") + neg(v.toFixed(2));
    case "int": return v.toLocaleString("en-US");
    default: return neg(String(v));
  }
}
const get = (path) => path.split(".").reduce((o, k) => (o == null ? o : o[k]), P);
function fillNumbers(root = document) {
  $$("[data-n]", root).forEach((e) => { e.textContent = fmt(get(e.dataset.n), e.dataset.f); });
}

/* ------------------------------------------------------------------ fetching */

const cache = new Map();
function load(path, kind = "text") {
  const key = kind + ":" + path;
  if (!cache.has(key)) {
    const get1 = () => fetch(ver(path));
    cache.set(key, get1().catch(() => new Promise((r) => setTimeout(r, 400)).then(get1)).then((r) => {
      if (!r.ok) throw new Error(path + " " + r.status);
      return kind === "json" ? r.json() : r.text();
    }));
  }
  return cache.get(key);
}
const json = (p) => load(p, "json");
// ponytail: asset files keep their names across releases, so the version tag is what busts the cache.
const ver = (p) => p + (p.includes("?") ? "&" : "?") + "v=" + (window.ASSET_VERSION || "");
const webp = (p) => ver(p.replace(/\.(png|jpe?g)$/i, ".webp"));

/* ------------------------------------------------------------------ live programs */
// Mirrors renderer/render_baseline.js renderInPage: a blank page, body margin 0, a #stage div of
// size x size with a white background, loadImage defined, the program in its own <script>, then
// render(stage) called from a separate <script>. The CSP removes the network.

const CSP = "default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; img-src data: blob:; font-src data:";
const listeners = new Map();
window.addEventListener("message", (e) => {
  const fn = listeners.get(e.source);
  if (fn && e.data && e.data.__live) fn(e.data);
});

function stageDoc(code, size, fit) {
  const safe = code.replace(/<\/script/gi, "<\\/script");
  const fitCss = fit ? "#stage>canvas:only-child{width:100%!important;height:100%!important}" : "";
  return `<!doctype html><html><head><meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<style>html,body{margin:0;overflow:hidden;background:#fff}${fitCss}</style></head>
<body><div id="stage" style="width:${size}px;height:${size}px;position:relative;overflow:hidden;background:#fff"></div>
<script>
window.__send=function(m){m.__live=1;try{parent.postMessage(m,"*")}catch(_){}};
window.addEventListener("error",function(e){__send({err:String(e.message||"script error")})});
<\/script>
<script>
window.loadImage=function(url){return new Promise(function(res,rej){var i=new Image();i.onload=function(){res(i)};i.onerror=rej;i.src=url})};
${safe}
<\/script>
<script>
var __sent=0;function __ok(){if(!__sent){__sent=1;__send({ok:1})}}
try{Promise.resolve(render(document.getElementById("stage"))).then(function(){
requestAnimationFrame(function(){requestAnimationFrame(__ok)});setTimeout(__ok,150)},
function(e){__send({err:String((e&&e.message)||e)})})}catch(e){__send({err:String((e&&e.message)||e)})}
<\/script></body></html>`;
}

class Live {
  // box: a .live element. A poster <img> is shown until a program has run.
  constructor(box, { size = 512, fit = false, poster, alt = "" } = {}) {
    this.box = box; this.size = size; this.fit = fit; this.frame = null; this.token = 0;
    if (poster) {
      const img = document.createElement("img");
      img.className = "poster"; img.loading = "lazy"; img.decoding = "async"; img.src = webp(poster); img.alt = alt;
      box.prepend(img);
    }
    box.dataset.state = "poster";
    new ResizeObserver(() => this.scale()).observe(box);
  }
  scale(f) {
    const k = this.box.getBoundingClientRect().width / this.size + 0.002;
    (f ? [f] : $$("iframe", this.box)).forEach((fr) => { fr.style.transform = `scale(${k})`; });
  }
  run(code, { timeout = 20000 } = {}) {
    const t = ++this.token;
    const f = document.createElement("iframe");
    f.setAttribute("sandbox", "allow-scripts");
    f.setAttribute("aria-hidden", "true");
    f.tabIndex = -1;
    f.width = this.size; f.height = this.size;
    f.style.width = this.size + "px"; f.style.height = this.size + "px";
    this.scale(f);
    const btn = $(".tile-btn", this.box);
    this.box.insertBefore(f, btn);
    return new Promise((resolve) => {
      let done = false;
      const finish = (res) => {
        if (done) return; done = true;
        listeners.delete(f.contentWindow);
        clearTimeout(timer);
        if (t !== this.token) { f.remove(); resolve({ stale: true }); return; }
        if (res.ok) {
          f.classList.add("ready");
          $$("iframe", this.box).forEach((o) => { if (o !== f) o.remove(); });
          this.frame = f;
          this.box.dataset.state = "live";
          this.box.classList.remove("pending");
        } else {
          f.remove();
          this.box.classList.remove("pending");
          if (!this.frame) this.box.dataset.state = "failed";
        }
        resolve(res);
      };
      const timer = setTimeout(() => finish({ err: "timeout" }), timeout);
      listeners.set(f.contentWindow, finish);
      f.srcdoc = stageDoc(code, this.size, this.fit);
    });
  }
}

// Start a callback once an element is near the viewport.
const lazy = (() => {
  const fns = new Map();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const fn = fns.get(e.target); fns.delete(e.target); io.unobserve(e.target); fn && fn();
    });
  }, { rootMargin: "300px 0px" });
  return (el, fn) => { fns.set(el, fn); io.observe(el); };
})();

/* ------------------------------------------------------------------ code display */

const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const KW = new Set(("async await function const let var return if else for while do new of in typeof instanceof class " +
  "this break continue switch case default try catch finally throw true false null undefined").split(" "));
function tint(src) {
  const re = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*)|(`(?:\\[\s\S]|[^\\`])*`|"(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|(\b\d+(?:\.\d+)?(?:e[+-]?\d+)?\b|\.\d+\b)|([A-Za-z_$][\w$]*)/g;
  let out = "", last = 0, m;
  while ((m = re.exec(src))) {
    out += esc(src.slice(last, m.index));
    if (m[1]) out += `<span class="t-c">${esc(m[1])}</span>`;
    else if (m[2]) out += `<span class="t-s">${esc(m[2])}</span>`;
    else if (m[3]) out += `<span class="t-n">${m[3]}</span>`;
    else out += KW.has(m[4]) ? `<span class="t-k">${m[4]}</span>` : m[4];
    last = re.lastIndex;
  }
  return out + esc(src.slice(last));
}
// Tint a whole program, then split into numbered lines without breaking spans.
function numbered(src, first = 1) { return splitLines(tint(src), first); }
// Split tinted HTML into numbered lines without breaking spans.
function splitLines(html, first = 1) {
  const lines = []; let open = []; let cur = "";
  const re = /(<span class="[^"]+">)|(<\/span>)|(\n)|([^<\n]+|<)/g; let m;
  while ((m = re.exec(html))) {
    if (m[1]) { open.push(m[1]); cur += m[1]; }
    else if (m[2]) { open.pop(); cur += m[2]; }
    else if (m[3]) { lines.push(cur + "</span>".repeat(open.length)); cur = open.join(""); }
    else cur += m[4];
  }
  lines.push(cur + "</span>".repeat(open.length));
  return lines.map((l, i) => ({ n: first + i, html: l }));
}
// Lines of a program as <span class="ln">. ranges: [[from, to], ...] (1-based), marks: Set of line numbers.
function excerptHTML(src, ranges, marks = new Set(), cls = "mark") {
  const all = numbered(src);
  const out = [];
  ranges.forEach(([a, b], i) => {
    if (i > 0 || a > 1) out.push(`<span class="ln gap">...</span>`);
    for (let n = a; n <= Math.min(b, all.length); n++) {
      out.push(`<span class="ln${marks.has(n) ? " " + cls : ""}" data-l="${n}">${all[n - 1].html || " "}</span>`);
    }
  });
  return `<code>${out.join("")}</code>`;
}
const fullHTML = (src) => `<code>${numbered(src).map((l) => `<span class="ln" data-l="${l.n}">${l.html || " "}</span>`).join("")}</code>`;

/* ------------------------------------------------------------------ segmented controls */

function seg(el, onChange) {
  const btns = $$("button", el);
  btns.forEach((b) => { if (MODE[b.dataset.v]) b.style.setProperty("--c", MODE[b.dataset.v]); });
  const set = (v, fire = true) => {
    btns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.v === v)));
    if (fire) onChange(v);
  };
  btns.forEach((b) => b.addEventListener("click", () => set(b.dataset.v)));
  return set;
}

/* ------------------------------------------------------------------ SVG chart helper */

const NS = "http://www.w3.org/2000/svg";
function S(tag, attrs = {}, parent) {
  const e = document.createElementNS(NS, tag);
  for (const k in attrs) if (attrs[k] != null) e.setAttribute(k, attrs[k]);
  if (parent) parent.appendChild(e);
  return e;
}
function T(parent, x, y, str, attrs = {}) { const t = S("text", { x, y, ...attrs }, parent); t.textContent = str; return t; }
const scale = (d0, d1, r0, r1) => (v) => r0 + ((v - d0) / (d1 - d0)) * (r1 - r0);

const charts = [];
// Draw into box at its real width (so SVG text stays at its CSS size) and redraw on resize.
function mount(box, draw) {
  let lastW = 0;
  const run = () => { const w = box.clientWidth; if (!w) return; lastW = w; box.textContent = ""; draw(box, w); };
  new ResizeObserver(() => { if (Math.abs(box.clientWidth - lastW) > 2) run(); }).observe(box);
  run();
  const c = { run }; charts.push(c); return c;
}
// Axes frame. x/y: domains; returns scales and the root group.
function frame(box, w, { h, m, x, y, xTicks, yTicks, xFmt = String, yFmt = String, xLabel, yLabel, title, xGrid = false }) {
  m = { t: 30, r: 16, b: 50, l: 48, ...m };
  const svg = S("svg", { width: w, height: h, viewBox: `0 0 ${w} ${h}`, class: "chart", role: "img", "aria-label": title }, box);
  const X = scale(x[0], x[1], m.l, w - m.r), Y = scale(y[0], y[1], h - m.b, m.t);
  const g = S("g", {}, svg);
  (yTicks || []).forEach((t) => {
    S("line", { x1: m.l, x2: w - m.r, y1: Y(t), y2: Y(t), class: "grid" }, g);
    T(g, m.l - 8, Y(t) + 5, yFmt(t), { class: "tick", "text-anchor": "end" });
  });
  (xTicks || []).forEach((t) => {
    if (xGrid) S("line", { x1: X(t), x2: X(t), y1: m.t, y2: h - m.b, class: "grid" }, g);
    S("line", { x1: X(t), x2: X(t), y1: h - m.b, y2: h - m.b + 4, class: "axis" }, g);
    T(g, X(t), h - m.b + 20, xFmt(t), { class: "tick", "text-anchor": "middle" });
  });
  S("line", { x1: m.l, x2: w - m.r, y1: h - m.b, y2: h - m.b, class: "axis" }, g);
  if (xLabel) T(g, (m.l + w - m.r) / 2, h - 8, xLabel, { class: "label", "text-anchor": "middle" });
  if (yLabel) T(g, 0, m.t - 14, yLabel, { class: "label" });
  return { svg, g, X, Y, m, w, h, box };
}
const pathD = (pts) => pts.map((p, i) => (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1)).join("");
function polyline(g, pts, color, { width = 1.75, dash, opacity } = {}) {
  return S("path", { d: pathD(pts), fill: "none", style: `stroke:${color}`, "stroke-width": width,
    "stroke-dasharray": dash, "stroke-linejoin": "round", "stroke-linecap": "round", opacity }, g);
}
function dot(g, x, y, color, { r = 3.5, hollow = false } = {}) {
  return S("circle", { cx: x, cy: y, r, style: hollow ? `stroke:${color};fill:var(--paper)` : `fill:${color};stroke:var(--paper)`,
    "stroke-width": hollow ? 1.75 : 1 }, g);
}
function whisker(g, a, b, at, color, { horizontal = false, cap = 3, width = 1.25 } = {}) {
  if (horizontal) {
    S("line", { x1: a, x2: b, y1: at, y2: at, style: `stroke:${color}`, "stroke-width": width }, g);
    [a, b].forEach((v) => S("line", { x1: v, x2: v, y1: at - cap, y2: at + cap, style: `stroke:${color}`, "stroke-width": width }, g));
  } else {
    S("line", { x1: at, x2: at, y1: a, y2: b, style: `stroke:${color}`, "stroke-width": width }, g);
    [a, b].forEach((v) => S("line", { x1: at - cap, x2: at + cap, y1: v, y2: v, style: `stroke:${color}`, "stroke-width": width }, g));
  }
}
function rect(g, x, y, w, h, color, attrs = {}) {
  return S("rect", { x, y, width: Math.max(0, w), height: Math.max(0, h), style: `fill:${color}`, ...attrs }, g);
}
// PR and avgR are pale, so their lines are drawn thicker than IR to stay visible on paper.
const lineWidth = (k) => (k === "IPR" ? 3 : k === "PR" || k === "avgR" ? 2.5 : 1.75);
const f0 = (w, n) => (w - 70) / n > 40;
// Push direct labels apart (y in px), keeping them inside [lo, hi].
function declutter(items, key, gap, lo, hi) {
  items.sort((a, b) => a[key] - b[key]);
  for (let i = 1; i < items.length; i++) items[i][key] = Math.max(items[i][key], items[i - 1][key] + gap);
  const n = items.length;
  if (n && items[n - 1][key] > hi) {
    items[n - 1][key] = hi;
    for (let i = n - 2; i >= 0; i--) items[i][key] = Math.min(items[i][key], items[i + 1][key] - gap);
  }
  if (n && items[0][key] < lo) { const d = lo - items[0][key]; items.forEach((it) => { it[key] += d; }); }
  return items;
}

/* ------------------------------------------------------------------ red pencil */
// The judge's marks: a tick and a cross as SVG paths; rings are plain ellipses or CSS borders.
const TICK = "M6,22 C10,25 13,29 16,34 C21,22 29,11 38,4";
const CROSS = "M7,7 C15,15 24,25 33,33 M33,6 C24,16 15,25 6,34";
function pencilSvg(d, viewBox, cls = "") {
  return `<svg class="${cls}" viewBox="${viewBox}" preserveAspectRatio="none" aria-hidden="true"><path class="pencil-path" d="${d}"/></svg>`;
}
const tick = () => pencilSvg(TICK, "0 0 40 40");
const cross = () => pencilSvg(CROSS, "0 0 40 40");
// Annotation: a red-pencil ring around a data point (cx, cy from the chart's own scales), the note in
// the emptiest corner of the plot, and a straight 1px leader from note to ring. If no corner is free of
// data, the note becomes a red line above the chart. Called inside each chart's draw, so it is recomputed
// on every resize and toggle.
function obstacles(svg) {
  const out = [];
  const skip = (e) => e.closest(".ann") || e.classList.contains("grid") || e.classList.contains("axis") || e.classList.contains("zero") || e.classList.contains("bg");
  svg.querySelectorAll("rect, circle, line, text").forEach((e) => {
    if (skip(e)) return;
    const b = e.getBBox(); out.push([b.x, b.y, b.x + b.width, b.y + b.height]);
  });
  svg.querySelectorAll("path").forEach((e) => {
    if (skip(e)) return;
    const L = e.getTotalLength();
    for (let d = 0; d <= L; d += 5) { const p = e.getPointAtLength(d); out.push([p.x - 1, p.y - 1, p.x + 1, p.y + 1]); }
  });
  return out;
}
const hits = (a, b, pad = 3) => a[0] - pad < b[2] && a[2] + pad > b[0] && a[1] - pad < b[3] && a[3] + pad > b[1];
function annotate(f, { cx, cy, rx = 16, ry = 14, text, variant = 0 }) {
  const obs = obstacles(f.svg);
  const g = S("g", { class: "ann" }, f.svg);
  S("ellipse", { cx, cy, rx, ry, class: "pencil-path ann-ring" }, g);
  const ringBox = [cx - rx - 2, cy - ry - 2, cx + rx + 2, cy + ry + 2];
  // Measure the note; wrap to two lines when it is wider than half the plot.
  const plot = [f.m.l, f.m.t, f.w - f.m.r, f.h - f.m.b];
  const measure = (l) => { const t = T(g, 0, -100, l, { class: "pencil-note" }); const v = t.getComputedTextLength(); t.remove(); return v; };
  // Greedy wrap: half the plot width on wide charts, more on narrow ones; at most three lines.
  const plotW = plot[2] - plot[0], maxW = plotW * (plotW < 420 ? 0.66 : 0.5);
  let lines = [];
  if (measure(text) <= maxW) lines = [text];
  else {
    let cur = "";
    text.split(" ").forEach((wd) => { const t = cur ? cur + " " + wd : wd; if (cur && measure(t) > maxW) { lines.push(cur); cur = wd; } else cur = t; });
    if (cur) lines.push(cur);
  }
  const widths = lines.map(measure);
  const tw = Math.max(...widths), th = lines.length * 18, pad = 8;
  // Candidate spots on a grid inside the plot. A spot must not touch data; among free spots prefer the one
  // whose leader crosses the fewest data marks, then the nearest.
  const xs = [0, 0.25, 0.5, 0.75, 1].map((k) => plot[0] + pad + k * (plot[2] - plot[0] - 2 * pad - tw));
  const ys = [0, 0.33, 0.67, 1].map((k) => plot[1] + pad + k * (plot[3] - plot[1] - 2 * pad - th));
  const cands = [];
  ys.forEach((y) => xs.forEach((x) => { if (x >= plot[0] && y >= plot[1]) cands.push([x, y, x + tw, y + th]); }));
  const near = (b) => [Math.max(b[0], Math.min(cx, b[2])), Math.max(b[1], Math.min(cy, b[3]))];
  const crossings = (b) => {
    const [nx, ny] = near(b), L = Math.hypot(nx - cx, ny - cy), seen = new Set();
    for (let t = 0; t <= L; t += 4) {
      const px = nx + ((cx - nx) * t) / L, py = ny + ((cy - ny) * t) / L;
      if (((px - cx) / (rx + 2)) ** 2 + ((py - cy) / (ry + 2)) ** 2 < 1) break;
      obs.forEach((o, i) => { if (px > o[0] - 1 && px < o[2] + 1 && py > o[1] - 1 && py < o[3] + 1) seen.add(i); });
    }
    return seen.size;
  };
  const scored = cands.map((b) => {
    const n = obs.filter((o) => hits(b, o)).length + (hits(b, ringBox, 6) ? 99 : 0);
    return { b, n, x: n ? 0 : crossings(b), d: Math.hypot((b[0] + b[2]) / 2 - cx, (b[1] + b[3]) / 2 - cy) };
  });
  scored.sort((a, b) => a.n - b.n || a.x - b.x || a.d - b.d);
  const best = scored[0];
  if (lines.length > 3 || best.n > 0 || best.x > 3) {
    // No free corner, or the leader would cut through the data: the ring stays on the data and the note goes
    // under the chart, led by a small copy of the same ring.
    const p = document.createElement("p"); p.className = "fig-note below";
    p.innerHTML = `<svg class="mini" viewBox="0 0 28 18" aria-hidden="true"><ellipse class="pencil-path" cx="14" cy="9" rx="12" ry="7"/></svg><span>${esc(text)}</span>`;
    f.box.appendChild(p);
    return;
  }
  const [bx0, by0, bx1, by1] = best.b;
  lines.forEach((l, i) => T(g, bx0, by0 + 14 + i * 18, l, { class: "pencil-note" }));
  // Leader: from the nearest point of the note box to the ring's edge.
  const nx = Math.max(bx0, Math.min(cx, bx1)), ny = Math.max(by0, Math.min(cy, by1));
  const dx = nx - cx, dy = ny - cy, k = 1 / Math.sqrt((dx / rx) ** 2 + (dy / ry) ** 2 || 1);
  const ex = cx + dx * k, ey = cy + dy * k;
  if (Math.hypot(nx - ex, ny - ey) > 6) S("line", { x1: nx, y1: ny, x2: ex, y2: ey, class: "leader" }, g);
}

/* ------------------------------------------------------------------ top, contents, cards */

function initTop() {
  $$("[data-t=authors]").forEach((e) => { e.textContent = P.authors; });
  $$("[data-t=affiliation]").forEach((e) => { e.textContent = P.affiliation; });
  $$("[data-t=abstract]").forEach((e) => { e.textContent = P.abstract; });
  $$("[data-links]").forEach(renderLinks);
  $$(".tb-lb").forEach((a) => a.insertAdjacentHTML("afterbegin", pillIcon("lb")));
  $("#close-tag").textContent = P.tagline;
  $("#bib").textContent = P.bibtex;
  $("#bib-copy").addEventListener("click", async (e) => {
    try { await navigator.clipboard.writeText(P.bibtex); e.target.textContent = "Copied"; }
    catch { e.target.textContent = "Select and copy"; }
    setTimeout(() => { e.target.textContent = "Copy"; }, 1600);
  });
}

/* ------------------------------------------------------------------ links */
const isLive = (v) => v && v !== "#" && v !== "TBD";
// One row of pill buttons: Leaderboard, Paper (arXiv), Code, Models, BibTeX. A link still set to "#" is a muted,
// disabled pill with the title "Coming soon". data-no-lb / data-no-bib drop those two (used at the bottom of the page).
// Pill icons, one colour (currentColor). Brand marks: path data from Simple Icons (CC0), simple-icons@13 on jsDelivr:
// arxiv, github, huggingface. Leaderboard (bars) and BibTeX (quote) are drawn here.
const PILL_ICON = {
  lb: "M3 13h4.5v8H3zM9.75 3h4.5v18h-4.5zM16.5 8.5H21V21h-4.5z",
  paper: "M3.8423 0a1.0037 1.0037 0 0 0-.922.6078c-.1536.3687-.0438.6275.2938 1.1113l6.9185 8.3597-1.0223 1.1058a1.0393 1.0393 0 0 0 .003 1.4229l1.2292 1.3135-5.4391 6.4444c-.2803.299-.4538.823-.2971 1.1986a1.0253 1.0253 0 0 0 .9585.635.9133.9133 0 0 0 .6891-.3405l5.783-6.126 7.4902 8.0051a.8527.8527 0 0 0 .6835.2597.9575.9575 0 0 0 .8777-.6138c.1577-.377-.017-.7502-.306-1.1407l-7.0518-8.3418 1.0632-1.13a.9626.9626 0 0 0 .0089-1.3165L4.6336.4639s-.3733-.4535-.768-.463zm0 .272h.0166c.2179.0052.4874.2715.5644.3639l.005.006.0052.0055 10.169 10.9905a.6915.6915 0 0 1-.0072.945l-1.0666 1.133-1.4982-1.7724-8.5994-10.39c-.3286-.472-.352-.6183-.2592-.841a.7307.7307 0 0 1 .6704-.4401Zm14.341 1.5701a.877.877 0 0 0-.6554.2418l-5.6962 6.1584 1.6944 1.8319 5.3089-6.5138c.3251-.4335.479-.6603.3247-1.0292a1.1205 1.1205 0 0 0-.9763-.689zm-7.6557 12.2823 1.3186 1.4135-5.7864 6.1295a.6494.6494 0 0 1-.4959.26.7516.7516 0 0 1-.706-.4669c-.1119-.2682.0359-.6864.2442-.9083l.0051-.0055.0047-.0055z",
  code: "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12",
  models: "M1.4446 11.5059c0 1.1021.1673 2.1585.4847 3.1563-.0378-.0028-.0691-.0058-.1058-.0058-.4209 0-.8015.16-1.0704.4512-.3454.3737-.4984.8335-.4316 1.293a1.576 1.576 0 0 0 .2148.5978c-.2319.1864-.4018.4456-.4844.7578-.0646.2448-.131.7543.2149 1.2794a1.4552 1.4552 0 0 0-.0625.1055c-.208.3923-.2207.8372-.0371 1.25.2783.6258.9696 1.1175 2.3126 1.6467.8356.3292 1.5988.5411 1.6056.543 1.1046.2847 2.104.4277 2.969.4277 1.4173 0 2.4754-.3849 3.1525-1.1446 1.538.2651 2.791.1403 3.592.006.6773.7555 1.7332 1.1387 3.1467 1.1387.8649 0 1.8643-.143 2.969-.4278.0068-.0019.77-.2138 1.6056-.543 1.343-.5292 2.0343-1.0208 2.3126-1.6466.1836-.4129.171-.8577-.037-1.25a1.4685 1.4685 0 0 0-.0626-.1056c.346-.525.2795-1.0346.2149-1.2793-.0826-.3122-.2525-.5714-.4844-.7579.11-.1816.1831-.3788.2148-.5977.0669-.4595-.0862-.9193-.4316-1.293-.2688-.2913-.6495-.4513-1.0704-.4513-.0209 0-.0376.0008-.0588.0018.3162-.9966.4846-2.0518.4846-3.1523 0-5.807-4.7362-10.5144-10.5789-10.5144-5.8426 0-10.5788 4.7073-10.5788 10.5144Zm10.5788-9.4831c5.2727 0 9.5476 4.246 9.5476 9.483a9.4201 9.4201 0 0 1-.2696 2.2365c-.0039-.0047-.0079-.011-.0117-.0156-.274-.3255-.6679-.5059-1.1075-.5059-.352 0-.714.1155-1.0763.3438-.2403.1517-.5058.422-.7793.7598-.2534-.3492-.608-.5832-1.0137-.6465a1.5174 1.5174 0 0 0-.2344-.0176c-.9263 0-1.4828.7993-1.6935 1.5177-.1046.2426-.6065 1.3482-1.3614 2.0978-1.1681 1.1601-1.4458 2.3534-.8396 3.6382-.843.1029-1.5836.0927-2.365-.006.5906-1.212.3626-2.4388-.8426-3.6322-.755-.7496-1.2568-1.8552-1.3614-2.0978-.2107-.7184-.7673-1.5177-1.6935-1.5177-.078 0-.1568.0054-.2344.0176-.4057.0633-.7604.2973-1.0137.6465-.2735-.3379-.539-.6081-.7794-.7598-.3622-.2283-.7243-.3438-1.0762-.3438-.4266 0-.8094.171-1.0821.4786a9.4208 9.4208 0 0 1-.2598-2.1936c0-5.237 4.2749-9.483 9.5475-9.483zM8.6443 7.0036c-.4838.0043-.9503.2667-1.1934.7227-.3536.6633-.1006 1.4873.5645 1.84.351.1862.4883-.5261.836-.6485.3107-.1095.841.399 1.0078.086.3536-.6634.1025-1.4874-.5625-1.84a1.3659 1.3659 0 0 0-.6524-.1602Zm6.8403 0c-.2199-.002-.4426.05-.6504.1602-.665.3526-.9181 1.1766-.5645 1.84.1669.313.6971-.1955 1.0079-.086.3476.1224.4867.8347.838.6485.6649-.3527.916-1.1767.5624-1.84-.243-.456-.7096-.7184-1.1934-.7227Zm-9.7565 1.418a.8768.8768 0 0 0-.877.877c0 .4846.3925.877.877.877a.8768.8768 0 0 0 .877-.877.8768.8768 0 0 0-.877-.877zm12.6434 0c-.4845 0-.879.3925-.879.877 0 .4846.3945.877.879.877a.8768.8768 0 0 0 .877-.877.8768.8768 0 0 0-.877-.877zM8.7927 11.459c-.179-.003-.2793.1107-.2793.416 0 .8097.3874 2.125 1.4279 2.924.207-.7123 1.3453-1.2832 1.5079-1.2012.2315.1167.2191.4417.6074.7266.3884-.285.374-.6098.6056-.7266.1627-.082 1.3009.4889 1.5079 1.2012 1.0404-.799 1.4278-2.1144 1.4278-2.924 0-1.2212-1.583.6402-3.5413.6485-1.4686-.0061-2.7266-1.0558-3.2639-1.0645zM4.312 14.4768c.5792.365 1.6964 2.2751 2.1056 3.0177.1371.2488.371.3536.582.3536.4188 0 .7465-.4138.0391-.9395-1.0636-.791-.6914-2.0846-.1836-2.1642a.4302.4302 0 0 1 .0664-.004c.4616 0 .666.7892.666.7892s.5959 1.4898 1.6213 2.508c.942.9356 1.062 1.703.4961 2.6661-.0164-.004-.0159.0236-.1484.2149-.1853.2673-.4322.4688-.7188.6152-.5062.2269-1.1397.2696-1.7833.2696-1.037 0-2.1017-.1824-2.6975-.336-.0293-.0075-3.6505-.9567-3.1916-1.8224.0771-.1454.2033-.2031.3633-.2031.6463 0 1.823.9551 2.3283.9551.113 0 .196-.0865.2285-.2031.2249-.8045-3.2787-1.0522-2.9846-2.1642.0519-.1967.193-.2757.3907-.2754.854 0 2.7704 1.4923 3.172 1.4923.0307 0 .0525-.0085.0645-.0274.2012-.3227.1096-.5865-1.3087-1.4395-1.4182-.8533-2.4315-1.329-1.8653-1.9416.0651-.0707.1574-.1015.2695-.1015.8611.0002 2.8948 1.84 2.8948 1.84s.5487.5683.8809.5683c.0762 0 .1416-.0315.1855-.1054.2355-.3946-2.1858-2.2183-2.3224-2.971-.0926-.51.0641-.7676.3555-.7676-.0006.008.1701-.0285.4942.1759zm16.2257.5918c-.1366.7526-2.5579 2.5764-2.3224 2.9709.044.074.1092.1055.1855.1055.3321 0 .881-.5684.881-.5684s2.0336-1.8397 2.8947-1.84c.1121 0 .2044.0308.2695.1016.5662.6125-.447 1.0882-1.8653 1.9415-1.4183.853-1.51 1.1168-1.3087 1.4396.012.0188.0337.0273.0644.0273.4016 0 2.3181-1.4923 3.1721-1.4923.1977-.0002.3388.0787.3907.2754.294 1.112-3.2095 1.3597-2.9846 2.1642.0325.1166.1156.2032.2285.2032.5054 0 1.682-.9552 2.3283-.9552.16 0 .2862.0577.3633.2032.459.8656-3.1623 1.8149-3.1916 1.8224-.5958.1535-1.6605.336-2.6975.336-.6351 0-1.261-.0409-1.7638-.2599-.2949-.1472-.5488-.3516-.7383-.625-.0411-.0682-.1026-.1476-.1426-.205-.5726-.9679-.455-1.7371.4903-2.676 1.0254-1.0182 1.6212-2.508 1.6212-2.508s.2044-.7891.666-.7891a.4318.4318 0 0 1 .0665.0039c.5078.0796.88 1.3732-.1836 2.1642-.7074.5257-.3797.9395.039.9395.211 0 .445-.1047.5821-.3535.4092-.7426 1.5264-2.6527 2.1056-3.0178.5588-.3524.99-.1816.8497.5918z",
  bib: "M3 5h7.5v7.5c0 3.6-2.3 6-6 6.5l-.6-2.2c2-.6 3.2-1.9 3.4-3.8H3zm10.5 0H21v7.5c0 3.6-2.3 6-6 6.5l-.6-2.2c2-.6 3.2-1.9 3.4-3.8h-3.8z",
};
const pillIcon = (k) => `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="${PILL_ICON[k]}"/></svg>`;
function renderLinks(nav) {
  const R = P.release || {};
  const items = [];
  if (!("noLb" in nav.dataset)) items.push(["lb", "Leaderboard", "#leaderboard"]);
  items.push(["paper", "Paper", isLive(R.arxiv) ? R.arxiv : R.pdf], ["code", "Code", R.github], ["models", "Models", R.huggingface]);
  if (!("noBib" in nav.dataset)) items.push(["bib", "BibTeX", "#bibtex"]);
  nav.innerHTML = items.map(([k, label, href]) => isLive(href)
    ? `<a class="pill${k === "lb" ? " primary" : ""}" data-k="${k}" href="${esc(href)}">${pillIcon(k)}${label}</a>`
    : `<span class="pill off" data-k="${k}" aria-disabled="true" title="Coming soon">${pillIcon(k)}${label}<span class="visually-hidden"> (coming soon)</span></span>`).join("");
}

function initTheme() {
  const set = (t, save) => {
    document.documentElement.dataset.theme = t;
    $$("[data-theme-set]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.themeSet === t)));
    if (save) { try { localStorage.setItem("theme", t); } catch (e) { /* private mode: not remembered */ } }
  };
  $$("[data-theme-set]").forEach((b) => b.addEventListener("click", () => set(b.dataset.themeSet, true)));
  set(document.documentElement.dataset.theme === "dark" ? "dark" : "light", false);
}

function initFigures() {
  // Number figures per part: 1.1, 1.2, ... (part order on the page).
  $$(".part").forEach((part) => {
    const n = parseInt(part.dataset.toc, 10);
    if (!(n >= 1 && n <= 6)) return;
    $$(".figure > .fig-title", part).forEach((t, i) => t.insertAdjacentHTML("afterbegin", `<span class="fig-n">${n}.${i + 1}</span>`));
  });
}

const PART_KEY = { "Benchmarking": "bench", "Baselines": "base", "Improved rewards": "reward" };
// The contents, in page order: [group key or null, id, label]. A group key starts a coloured group heading.
const CONTENTS = [
  [null, "top", "Overview"],
  [null, "cig", "Code-based image generation"],
  [null, "intro", "Images are programs"],
  [null, "method", "Method"],
  ["Benchmarking", "leaderboard", "Leaderboard"],
  ["Baselines", "baselines", "Learning from teachers"],
  ["Baselines", "q-scale", "Model sizes"],
  ["Improved rewards", "rewards", "Comparing different reward designs"],
  ["Improved rewards", "training", "Is the IPR gain reliable"],
  ["Improved rewards", "why", "Why IPR trains the best model"],
  ["Improved rewards", "counting", "Counting objects"],
  ["Improved rewards", "further", "Further analysis"],
  ["Improved rewards", "hacking", "Reward hacking prevention"],
  [null, "cite", "Paper and citation"],
];

function initContents() {
  // Contents: page order, with a group heading where the group changes. The leaderboard keeps its primary style.
  const entries = [];
  let group = null;
  CONTENTS.forEach(([key, id, label]) => {
    if (key && key !== group) entries.push({ part: key });
    group = key;
    entries.push({ id, label, primary: id === "leaderboard" });
  });
  const html = entries.map((e) => e.part ? `<li class="toc-part p-${PART_KEY[e.part]}">${esc(e.part)}</li>`
    : `<li${e.primary ? ' class="primary"' : ""}><a href="#${e.id}" data-id="${e.id}">${esc(e.label)}</a></li>`).join("");
  $("#toc").innerHTML = html;
  $("#toc-sheet-list").innerHTML = html;
  const keyHtml = [["IR", COL.IR, "image only"], ["PR", COL.PR, "program only"], ["IPR", COL.IPR, "image and program"], ["avgR", COL.avgR, "mean of IR and PR"]]
    .map(([k, c, d]) => `<dt style="--c:${c}">${k}</dt><dd>${d}</dd>`).join("");
  $$(".key").forEach((k) => { k.innerHTML = keyHtml; });
  const sheet = $("#toc-sheet");
  $("#toc-btn").addEventListener("click", () => sheet.showModal());
  $("#toc-close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet || e.target.closest("a")) sheet.close(); });
  // Current entry: the last target whose top has passed a line near the top of the viewport (page order).
  const targets = entries.filter((e) => e.id).map((e) => ({ ...e, el: document.getElementById(e.id) })).filter((e) => e.el);
  let cur = null;
  const paint = () => {
    $$(".toc a").forEach((a) => a.setAttribute("aria-current", String(a.dataset.id === cur)));
    const e = targets.find((x) => x.id === cur);
    $("#toc-cur").textContent = e && e.id !== "top" ? e.label : "";
  };
  const update = () => {
    const line = Math.min(window.innerHeight * 0.35, 140);
    let best = targets[0], bestTop = -Infinity;
    targets.forEach((x) => { const t = x.el.getBoundingClientRect().top; if (t <= line && t > bestTop) { best = x; bestTop = t; } });
    if (best.id !== cur) { cur = best.id; paint(); }
  };
  let queued = false;
  window.addEventListener("scroll", () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; update(); }); } }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ------------------------------------------------------------------ hook (hero) */

const MOT_EXCERPT = {
  a: { ranges: [[27, 28], [62, 66], [100, 105]], marks: [27, 62, 101, 102, 103, 104] },
  b: { ranges: [[86, 92], [140, 146]], marks: [86, 141, 142, 143, 144, 145] },
};
const MOT_NOTE = {
  a: { image: "no monkeys in sight; a low score is right",
       program: "reads four monkeys that are never drawn",
       both: "sees the monkeys in the code are not drawn" },
  b: { image: "counts 12 bears; there are 5",
       program: "five bears placed in the code",
       both: "five bears, drawn and placed" },
};
function initHook() {
  const mots = $$(".mot");
  mots.forEach((mot, i) => {
    const k = mot.dataset.key, m = P.motivation[k];
    $(".leaf-prompt", mot).textContent = "“" + m.prompt + "”";
    $(".unit", mot).textContent = m.measure;
    const box = $(".live", mot);
    const live = new Live(box, { poster: box.dataset.poster, alt: m.prompt });
    load(box.dataset.src).then((code) => {
      const ex = MOT_EXCERPT[k];
      // Dedent the excerpt so the marked lines are readable beside the tipped-in image.
      const L = code.split("\n");
      const shown = ex.ranges.flatMap(([a, b]) => L.slice(a - 1, b)).filter((l) => l.trim());
      const cut = Math.min(...shown.map((l) => l.match(/^ */)[0].length));
      const dedented = L.map((l) => l.startsWith(" ".repeat(cut)) ? l.slice(cut) : l).join("\n");
      $("pre", mot).innerHTML = excerptHTML(dedented, ex.ranges, new Set(ex.marks));
      lazy(box, () => live.run(code));
    });
  });
  let sees = "both";
  const show = () => {
    mots.forEach((mot) => {
      const k = mot.dataset.key, m = P.motivation[k];
      $(".spread", mot).dataset.dim = sees === "image" ? "leaf" : sees === "program" ? "plate" : "";
      const wrong = m.wrong === sees;
      const big = $(".big", mot);
      big.textContent = Number.isInteger(m[sees]) ? String(m[sees]) : m[sees].toFixed(1);
      $(".ringed", mot).style.color = wrong ? "var(--error)" : "var(--both)";
      $(".verdict-mark", mot).innerHTML = wrong ? cross() : tick();
      $(".verdict-mark", mot).setAttribute("aria-label", wrong ? "wrong" : "right");
      $(".pencil-note", mot).textContent = MOT_NOTE[k][sees];
    });
  };
  seg($("#sees"), (v) => { sees = v; show(); })("both");
  seg($("#mot-pick"), (v) => { mots.forEach((m) => { m.hidden = m.dataset.key !== v; }); })("b"); // bears first, as in the paper (Fig. 2a)
}

/* ------------------------------------------------------------------ 1: the 21 programs */

// One dialog for every "open its program" click: the mosaic and the leaderboard samples.
function openProgram({ title, prompt, img, js, foot, footHref, onFoot }) {
  const dlg = $("#prog-dlg");
  $("#pd-title").textContent = title;
  $("#pd-prompt").textContent = "\u201c" + prompt + "\u201d";
  $("#pd-img").src = img; $("#pd-img").alt = prompt;
  const pre = $("#pd-code");
  pre.hidden = !js;
  pre.innerHTML = "";
  if (js) load(js).then((code) => { pre.innerHTML = fullHTML(code); pre.scrollTop = 0; }).catch(() => { pre.textContent = "The program could not be loaded."; });
  const f = $("#pd-foot");
  f.innerHTML = foot ? (footHref ? `<a href="${footHref}">${esc(foot)}</a>` : esc(foot)) : "";
  const a = $("a", f);
  if (a && onFoot) a.addEventListener("click", () => { dlg.close(); onFoot(); });
  if (!dlg.open) dlg.showModal();
}
function initDialog() {
  const dlg = $("#prog-dlg");
  $("#pd-close").addEventListener("click", () => dlg.close());
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
}

let teaserIndex = [];
async function initTeaser() {
  teaserIndex = await json("assets/teaser/index.json");
  const nLive = teaserIndex.filter((t) => t.js).length;
  const box = $("#teaser-live"), pre = $("#teaser-code");
  let live = null, cur = null, autoscroll = null;
  const stopScroll = () => { if (autoscroll) cancelAnimationFrame(autoscroll); autoscroll = null; };
  ["wheel", "touchstart", "pointerenter", "keydown", "focus"].forEach((ev) => pre.addEventListener(ev, stopScroll, { passive: true }));

  const render = async (t, first) => {
    cur = t; stopScroll();
    if (live) live.token++; // a program still running for the previous tile is dropped when it finishes
    $("#teaser-prompt").textContent = "“" + t.prompt + "”";
    $("#teaser-meta").textContent = `Program ${String(t.position).padStart(2, "0")}` + (t.canvas === 1024 ? ", told the canvas is 1024 px (drawn at 1024, shown scaled)." : ".");
    $$("#thumbs button").forEach((b) => b.setAttribute("aria-pressed", String(+b.dataset.i === t.position)));
    if (!t.js) {
      // A tile of the paper's teaser whose program is not in this archive: show its image only.
      $("#teaser-meta").textContent = `Image ${String(t.position).padStart(2, "0")}: its program is not available here, so it is shown as a picture.`;
      pre.innerHTML = `<code><span class="ln">// Program not available for this tile.</span></code>`;
      box.replaceChildren();
      box.classList.remove("wipe");
      live = new Live(box, { poster: "assets/" + t.png, alt: t.prompt });
      return;
    }
    const code = await load("assets/" + t.js);
    pre.innerHTML = fullHTML(code);
    pre.scrollTop = 0;
    box.replaceChildren();
    if (!first) box.classList.remove("wipe");
    live = new Live(box, { size: t.canvas, fit: t.css_mismatch, poster: "assets/" + t.png, alt: t.prompt });
    const animate = first && !REDUCED;
    const lines = $$(".ln", pre);
    if (animate) lines.forEach((l) => l.classList.add("hid"));
    const res = await live.run(code, { timeout: 8000 });
    if (cur !== t) return;
    if (!animate) return;
    // The page's one automatic motion: code lines appear top to bottom while the render wipes in.
    const t0 = performance.now(), D = 1200;
    const step = (now) => {
      const k = Math.min(1, (now - t0) / D);
      const visible = Math.ceil(pre.clientHeight / parseFloat(getComputedStyle(pre).lineHeight));
      const upto = Math.ceil(k * visible);
      lines.forEach((l, i) => { if (i < upto || k === 1) l.classList.remove("hid"); });
      if (k < 1) requestAnimationFrame(step);
      else if (res.ok) startScroll();
    };
    requestAnimationFrame(step);
  };
  // After the load moment, the listing scrolls once through the program, slowly; any touch stops it.
  const startScroll = () => {
    let last = performance.now();
    const tickF = (now) => {
      pre.scrollTop += (now - last) * 0.03; last = now;
      if (pre.scrollTop + pre.clientHeight >= pre.scrollHeight - 1) { autoscroll = null; return; }
      autoscroll = requestAnimationFrame(tickF);
    };
    setTimeout(() => { autoscroll = requestAnimationFrame(tickF); }, 600);
  };

  $("#thumbs").innerHTML = teaserIndex.map((t) =>
    `<button type="button" data-i="${t.position}" aria-pressed="false" aria-label="Program ${t.position}: ${esc(t.prompt)}"><img src="${webp("assets/" + t.png)}" alt="" loading="lazy" decoding="async"></button>`).join("");
  $$("#thumbs button").forEach((b) => b.addEventListener("click", () => render(teaserIndex[+b.dataset.i - 1], false)));
  lazy(box, () => { if (!cur) render(teaserIndex.find((t) => t.js), true); });
  window.__teaserShow = (t) => render(t, false);

  // Hero mosaic: all 21 posters in paper order. A tile opens its program in the dialog.
  $("#mosaic").innerHTML = teaserIndex.map((t, i) =>
    `<button type="button" class="tile" data-i="${t.position}" aria-label="Image ${t.position}: ${esc(t.prompt)}. Open its program.">` +
    `<img src="${webp("assets/" + t.png)}" alt="" width="512" height="512" loading="${i < 7 ? "eager" : "lazy"}" decoding="async"${i < 7 ? ' fetchpriority="high"' : ""}></button>`).join("");
  $$("#mosaic .tile").forEach((b) => b.addEventListener("click", () => {
    const t = teaserIndex[+b.dataset.i - 1];
    openProgram({ title: `Image ${t.position} of 21`, prompt: t.prompt, img: webp("assets/" + t.png), js: t.js ? "assets/" + t.js : null });
    // ponytail: no "run it live" link here; it jumped visitors far down the page.
  }));
}

/* ------------------------------------------------------------------ 1: editable program */

async function initEditor() {
  // Fixed program, a few knobs (knobs.js). Visitors never type code: each control replaces one literal through
  // Knobs.encode (escaped string, #rrggbb colour, clamped number), and the program runs in the usual sandbox.
  const K = window.Knobs;
  const t = (await json("assets/teaser/index.json")).find((e) => e.position === 11); // Science Week poster
  $("#ed-prompt").textContent = "“" + t.prompt.replace(/\.?$/, ".") + "”";
  $("#ed-title").textContent = `Program ${String(t.position).padStart(2, "0")}, read-only`;
  const box = $("#ed-live"), pre = $("#ed-code"), status = $("#ed-status");
  const live = new Live(box, { size: t.canvas, fit: t.css_mismatch, poster: box.dataset.poster, alt: t.prompt });
  const src = await load("assets/" + t.js);
  const slots = K.locate(src);
  let values = {};
  const ctl = (k) => $(`.knob-ctl[data-k="${k}"]`);
  slots.forEach((sl) => {
    const c = ctl(sl.key); if (!c) return;
    const inp = $("input", c);
    if (sl.disabled) { inp.disabled = true; c.classList.add("off"); console.warn(`knob ${sl.key} disabled: ${sl.disabled}`); return; }
    if (sl.kind === "number") { inp.min = sl.min; inp.max = sl.max; inp.step = sl.step || 1; }
    if (sl.kind === "text") inp.maxLength = sl.max;
  });
  const setControls = () => slots.forEach((sl) => {
    const c = ctl(sl.key); if (!c || sl.disabled) return;
    $("input", c).value = String(sl.value);
    const o = $("output", c); if (o) o.textContent = String(sl.value);
  });
  // Auto-fit: the headline's size in the program is the largest whole size <= the slider value at which the
  // headline fits its column (Knobs.FIT, read from the program). Measured here with the program's own font string.
  const hk = slots.find((x) => x.key === "headline"), sk = slots.find((x) => x.key === "size");
  const fitOn = K.fitReady(src) && sk && !sk.disabled;
  const mctx = document.createElement("canvas").getContext("2d");
  const measure = (text) => (size) => { mctx.font = K.fitFont(size); const m = mctx.measureText(text);
    return Math.max(m.width, m.actualBoundingBoxRight || 0); };
  let fitted = null;
  const effective = () => {
    const v = { ...values }; fitted = null;
    if (!fitOn) return v;
    const want = "size" in values ? values.size : sk.value;
    const text = hk && !hk.disabled ? K.drawnText(hk, "headline" in values ? values.headline : hk.value) : JSON.parse(hk.literal);
    const f = K.fitSize(measure(text), want, sk);
    if (f !== Number(want) || "size" in values) v.size = f;
    if (f < Number(want)) fitted = f;
    return v;
  };
  const sizeLabel = () => { const o = $("output", ctl("size")); if (!o) return;
    const want = "size" in values ? values.size : sk.value;
    o.textContent = fitted == null ? String(want) : `${want} (fitted to ${fitted})`; };
  let built = K.build(src, slots, effective()), lastKey = null;
  const paint = () => {
    const html = built.parts.map((p) => p.key
      ? `<span class="knob${p.changed ? " changed" : ""}">${tint(p.text)}</span>` : tint(p.text)).join("");
    pre.innerHTML = `<code>${splitLines(html).map((l) => `<span class="ln" data-l="${l.n}">${l.html || " "}</span>`).join("")}</code>`;
    // Keep the knob that just changed (or the headline, at first) in view.
    const idx = built.parts.filter((p) => p.key).findIndex((p) => p.key === (lastKey || "headline"));
    const el = $$(".knob", pre)[Math.max(0, idx)];
    if (el) pre.scrollTop = Math.max(0, el.getBoundingClientRect().top - pre.getBoundingClientRect().top + pre.scrollTop - pre.clientHeight / 3);
  };
  const render = async () => {
    status.classList.remove("err"); status.textContent = "Running…";
    const r = await live.run(built.code, { timeout: 8000 });
    if (r.stale) return;
    if (r.ok) status.textContent = "Drawn from the listing.";
    else { status.classList.add("err"); status.textContent = "Program error: " + r.err + ". The last image that rendered is shown."; }
  };
  let timer;
  const update = (key, delay) => {
    lastKey = key; built = K.build(src, slots, effective()); sizeLabel(); paint();
    clearTimeout(timer); timer = setTimeout(render, delay);
  };
  slots.forEach((sl) => {
    const c = ctl(sl.key); if (!c || sl.disabled) return;
    const inp = $("input", c), o = $("output", c);
    inp.addEventListener("input", () => {
      values[sl.key] = sl.kind === "number" ? Number(inp.value) : inp.value;
      update(sl.key, sl.kind === "color" ? 60 : 250);
    });
  });
  $("#ed-reset").addEventListener("click", () => { values = {}; setControls(); update(null, 0); });
  setControls(); sizeLabel(); paint();
  lazy(box, render);
}

/* ------------------------------------------------------------------ 2: joint gallery */

/* ------------------------------------------------------------------ 2: method diagram */

// Wrap text into lines no wider than maxW (measured), drawn from (x, y).
function wrapText(g, x, y, text, maxW, attrs = {}, lh = 18) {
  const words = String(text).split(" ");
  let line = "", n = 0;
  const t = T(g, x, y, "", attrs);
  const emit = (s) => { const tl = T(g, x, y + n * lh, s, attrs); n++; return tl; };
  t.remove();
  words.forEach((wd) => {
    const test = line ? line + " " + wd : wd;
    const probe = T(g, 0, -100, test, attrs); const wdt = probe.getComputedTextLength(); probe.remove();
    if (wdt > maxW && line) { emit(line); line = wd; } else line = test;
  });
  if (line) emit(line);
  return n * lh;
}

// Figure 2.1, after the paper's concept figure (figures/concept.tex) plus one GRPO step (sec. 3, A_i = s_i - mean).
// Top: two media, image model and language model, and what the judge can be shown. Bottom: one prompt, G programs,
// their images, the judge's scores and the advantage. Plays once when scrolled into view; reduced motion, a
// resize or a second view show the final state.
function initMethod() {
  const G = P.method.groupSize;
  // Illustrative group for the prompt "a cat, the sun and a box": which of the three things each image draws.
  const GROUP = [
    { has: "csb", s: 92 }, { has: "cs", s: 61 }, { has: "csb", s: 88 }, { has: "sb", s: 40 },
    { has: "cb", s: 66 }, { has: "csb", s: 90 }, { has: "c", s: 48 }, { has: "csbc", s: 72 },
  ].slice(0, G);
  const mean = GROUP.reduce((a, g) => a + g.s, 0) / GROUP.length;
  let sunX = 47; // the toy program's sun(x); the range input edits it
  const prog = () => ["cat(28);", `sun(${sunX});`, "box(3,9);"];
  const box = $("#method-chart"), boxG = $("#grpo-chart");
  let played = false, playedG = false, pin = null;
  const tok = { top: 0, grpo: 0 };

  // A small picture: a cat, the sun and a box, as the three program lines say. parts: string of c/s/b.
  const picture = (g, x, y, z, parts = "csb", tagged = false) => {
    S("rect", { x, y, width: z, height: z, style: "fill:#fff;stroke:var(--rule)" }, g);
    const u = z / 64, out = {};
    const grp = (k) => { const e = S("g", tagged ? { "data-part": k } : {}, g); return e; };
    if (parts.includes("s")) { const e = grp("s"); const sc = S("circle", { cx: x + (tagged ? sunX : 47) * u, cy: y + 15 * u, r: 8 * u, style: "fill:#E3A93B" }, e); out.s = e;
      e.moveTo = (v) => sc.setAttribute("cx", x + v * u); }
    if (parts.includes("b")) { const e = grp("b"); S("rect", { x: x + 36 * u, y: y + 38 * u, width: 20 * u, height: 17 * u, style: "fill:#A0683A" }, e);
      S("line", { x1: x + 36 * u, x2: x + 56 * u, y1: y + 43 * u, y2: y + 43 * u, style: "stroke:#7A4B26", "stroke-width": Math.max(0.6, u) }, e); out.b = e; }
    const cat = (cx, e) => {
      S("ellipse", { cx, cy: y + 47 * u, rx: 9 * u, ry: 8 * u, style: "fill:#4B4F55" }, e);
      S("circle", { cx, cy: y + 35 * u, r: 6 * u, style: "fill:#4B4F55" }, e);
      S("path", { d: `M${cx - 6 * u},${y + 33 * u} L${cx - 5 * u},${y + 26 * u} L${cx - 1.5 * u},${y + 30 * u} Z M${cx + 6 * u},${y + 33 * u} L${cx + 5 * u},${y + 26 * u} L${cx + 1.5 * u},${y + 30 * u} Z`, style: "fill:#4B4F55" }, e);
    };
    const nc = (parts.match(/c/g) || []).length;
    if (nc) { const e = grp("c"); if (nc > 1) { cat(x + 11 * u, e); cat(x + 27 * u, e); } else cat(x + 20 * u, e); out.c = e; }
    S("line", { x1: x + 2 * u, x2: x + z - 2 * u, y1: y + 55.5 * u, y2: y + 55.5 * u, style: "stroke:#9DB08F", "stroke-width": Math.max(0.8, 1.2 * u) }, g);
    return out;
  };
  const sheet = (g, x, y, w, h, lines, opts = {}) => {
    S("rect", { x, y, width: w, height: h, style: `fill:var(--gb-paper);stroke:${opts.stroke || "var(--rule)"}`, "stroke-width": opts.sw || 1 }, g);
    const lh = opts.lh || 16;
    for (let k = 0; k * lh < h - 4; k += 2) rect(g, x + 1, y + 3 + k * lh, w - 2, lh, "var(--gb-band)", { opacity: 0.9 });
    if (!lines) return [];
    const out = lines.map((l, i) => T(g, x + 8, y + 3 + lh * (i + 0.5) + 4.5, l, { class: "m-code" }));
    out.hits = lines.map((l, i) => S("rect", { x, y: y + 3 + lh * i, width: w, height: lh, class: "m-hitbox" }, g));
    return out;
  };
  const arrow = (g, x1, y1, x2, y2) => {
    const e = S("g", { class: "m-arrow" }, g);
    S("line", { x1, y1, x2, y2 }, e);
    const a = Math.atan2(y2 - y1, x2 - x1), L = 7;
    S("path", { d: `M${x2 - L * Math.cos(a - 0.45)},${y2 - L * Math.sin(a - 0.45)} L${x2},${y2} L${x2 - L * Math.cos(a + 0.45)},${y2 - L * Math.sin(a + 0.45)}` }, e);
    return e;
  };
  const chip = (g, x, y, label, kind) => {
    const e = S("g", { class: `m-chip ${kind}` }, g);
    // Text centred on the rect, measured bold so the "on" state stays inside it.
    const t = T(e, x, y + 15, label, { "text-anchor": "middle" });
    t.style.fontWeight = "600"; const w = t.getComputedTextLength() + 16; t.style.fontWeight = "";
    t.setAttribute("x", x + w / 2);
    e.insertBefore(S("rect", { x, y, width: w, height: 22, rx: 2 }, e), t);
    e.dataset.w = w;
    return e;
  };
  const decoder = (g, x, y, w, h, label) => {
    S("rect", { x, y, width: w, height: h, style: "fill:none;stroke:var(--ink)", "stroke-width": 1 }, g);
    const t = T(g, x + w / 2, y + h / 2 + 4.5, label, { "text-anchor": "middle", class: "m-dec" });
    if (t.getComputedTextLength() > w - 12) { // two lines
      const [l1, l2] = label.split(" "); t.textContent = l1; t.setAttribute("y", y + h / 2 - 3);
      T(g, x + w / 2, y + h / 2 + 12, l2, { "text-anchor": "middle", class: "m-dec" });
    }
  };

  // part "top": the two media (figure 1.1). part "grpo": one GRPO step (Method).
  const draw = (box, w, part) => {
    const narrow = w < 640;
    const svg = S("svg", { width: w, height: 10, class: "chart method", role: part === "top" ? "group" : "img",
      "aria-label": part === "top" ? "Image model: latent, learned decoder, image; the judge sees the image. Language model: program, fixed renderer, image; the judge sees the image and or the program."
        : `One GRPO step: one prompt, ${G} programs, ${G} images, ${G} scores, advantage equals score minus the group mean.` }, box);
    const g = S("g", {}, svg);
    const A = { lines: [], parts: null, chips: {}, ringBoth: null, grpo: [], view: [] };
    let y = 0;

    if (part === "top") {
    // ---------------------------------------------------------------- part 1: two media
    const latentRows = ["-0.3  1.1", "-0.9  0.4", " 0.7 -0.2"];
    if (!narrow) {
      const Lw = 132, bw = 104, bh = 64, dw = 122, z = 64;
      const a = Math.max(30, Math.min(70, (w - Lw - bw - dw - z - 200) / 3));
      const xI = Lw, xD = xI + bw + a, xO = xD + dw + a, xJ = xO + z + a * 0.7, wJ = w - xJ;
      const hy = 16, r1 = 46, r2 = 150, bottom = r2 + bh + 34;
      rect(g, xJ - 10, 0, wJ + 10, bottom, "var(--band)");
      const bc = (xJ - 10 + w) / 2; // centre of the judge band
      [["generator", Lw - 14, "end"], ["intermediate", xI + bw / 2, "middle"], ["decoder", xD + dw / 2, "middle"], ["output", xO + z / 2, "middle"], ["judge sees", bc, "middle"]]
        .forEach(([t, x, an]) => T(g, x, hy, t, { class: "label", "text-anchor": an }));
      S("line", { x1: 0, x2: w, y1: hy + 10, y2: hy + 10, style: "stroke:var(--rule)" }, g);
      // row 1: image model
      T(g, Lw - 14, r1 + bh / 2 + 5, "image model", { "text-anchor": "end", "font-weight": 600 });
      S("rect", { x: xI, y: r1, width: bw, height: bh, style: "fill:var(--latent);stroke:var(--muted)" }, g);
      latentRows.forEach((l, i) => T(g, xI + 12, r1 + 20 + i * 17, l, { class: "m-code m-latent" }));
      A.latentLabel = T(g, xI + bw / 2, r1 + bh + 17, "latent", { class: "label", "text-anchor": "middle" });
      A.view = [[xI, r1, bw, bh], [xO, r1, z, z]];
      arrow(g, xI + bw + 4, r1 + bh / 2, xD - 4, r1 + bh / 2);
      decoder(g, xD, r1 + 12, dw, bh - 24, "learned decoder");
      arrow(g, xD + dw + 4, r1 + bh / 2, xO - 4, r1 + bh / 2);
      picture(g, xO, r1, z);
      A.chips.top = chip(g, bc, r1 + bh / 2 - 11, "image", "look on");
      A.chips.top.setAttribute("transform", `translate(${-A.chips.top.dataset.w / 2},0)`);
      // row 2: language model
      T(g, Lw - 14, r2 + bh / 2 + 1, "language model", { "text-anchor": "end", "font-weight": 600, style: "fill:var(--both)" });
      T(g, Lw - 14, r2 + bh / 2 + 19, "new paradigm", { "text-anchor": "end", class: "label", "font-style": "italic", style: "fill:var(--both)" });
      A.lines = sheet(g, xI, r2, bw, bh, prog(), { stroke: "var(--both)", sw: 1.5, lh: 18 });
      T(g, xI + bw / 2, r2 + bh + 17, "program", { class: "label", "text-anchor": "middle", style: "fill:var(--both)" });
      A.rArrow1 = arrow(g, xI + bw + 4, r2 + bh / 2, xD - 4, r2 + bh / 2);
      decoder(g, xD, r2 + 12, dw, bh - 24, "fixed renderer");
      A.rArrow2 = arrow(g, xD + dw + 4, r2 + bh / 2, xO - 4, r2 + bh / 2);
      A.parts = picture(g, xO, r2, z, "csb", true);
      // judge: image and/or program
      const cy = r2 + bh / 2 - 11;
      const ci = chip(g, 0, cy, "image", "look"), wi = +ci.dataset.w;
      const ao = T(g, bc, cy + 15, "and/or", { class: "label", "font-style": "italic", "text-anchor": "middle" });
      const cp = chip(g, 0, cy, "program", "read"), wp = +cp.dataset.w, wa = ao.getComputedTextLength();
      const one = wi + wa + wp + 32;
      if (one < wJ - 6) { // one line, centred on the band
        const x0 = bc - one / 2;
        ci.setAttribute("transform", `translate(${x0},0)`); ao.setAttribute("x", x0 + wi + 16 + wa / 2);
        cp.setAttribute("transform", `translate(${x0 + wi + wa + 32},0)`);
      } else { // stacked, each centred
        ci.setAttribute("transform", `translate(${bc - wi / 2},-28)`); cp.setAttribute("transform", `translate(${bc - wp / 2},24)`);
      }
      A.chips.image = ci; A.chips.program = cp; A.chips.andor = ao;
      y = bottom;
      S("line", { x1: 0, x2: w, y1: y, y2: y, style: "stroke:var(--rule)" }, g);
    } else {
      // Phones: one column per medium, the steps going down.
      const gap = 14, cw = (w - gap) / 2, bh = 60, z = Math.min(72, cw - 20);
      const cols = [0, cw + gap];
      const rowY = { name: 18, inter: 44, sub: 44 + bh + 16, dec: 44 + bh + 40, out: 44 + bh + 40 + 40 + 22, judge: 0 };
      rowY.judge = rowY.out + z + 34;
      const bottom = rowY.judge + 96;
      cols.forEach((x0) => rect(g, x0, rowY.judge - 22, cw, bottom - rowY.judge + 22, "var(--band)"));
      cols.forEach((x0, k) => {
        const mx = x0 + cw / 2, bw = Math.min(cw - 8, 132), bx = mx - bw / 2;
        T(g, mx, rowY.name, k ? "language model" : "image model", { "text-anchor": "middle", "font-weight": 600, style: k ? "fill:var(--both)" : null });
        if (k) A.lines = sheet(g, bx, rowY.inter, bw, bh, prog(), { stroke: "var(--both)", sw: 1.5, lh: 17 });
        else { S("rect", { x: bx, y: rowY.inter, width: bw, height: bh, style: "fill:var(--latent);stroke:var(--muted)" }, g);
          latentRows.forEach((l, i) => T(g, bx + 10, rowY.inter + 19 + i * 16, l, { class: "m-code m-latent" })); }
        const sub = T(g, mx, rowY.sub, k ? "program" : "latent", { class: "label", "text-anchor": "middle", style: k ? "fill:var(--both)" : null });
        if (!k) { A.latentLabel = sub; A.view = [[bx, rowY.inter, bw, bh], [mx - z / 2, rowY.out, z, z]]; }
        const a1 = arrow(g, mx, rowY.sub + 5, mx, rowY.dec - 3);
        decoder(g, bx, rowY.dec, bw, 38, k ? "fixed renderer" : "learned decoder");
        const a2 = arrow(g, mx, rowY.dec + 41, mx, rowY.out - 3);
        if (k) { A.rArrow1 = a1; A.rArrow2 = a2; }
        const pc = picture(g, mx - z / 2, rowY.out, z, "csb", !!k);
        if (k) A.parts = pc;
        T(g, mx, rowY.judge - 6, "judge sees", { class: "label", "text-anchor": "middle" });
        if (!k) A.chips.top = chip(g, mx - 30, rowY.judge + 6, "image", "look on");
        else {
          A.chips.image = chip(g, mx - 30, rowY.judge + 6, "image", "look");
          A.chips.andor = T(g, mx, rowY.judge + 46, "and/or", { class: "label", "font-style": "italic", "text-anchor": "middle" });
          A.chips.program = chip(g, mx - 38, rowY.judge + 54, "program", "read");
        }
      });
      // centre the chips on their column
      [A.chips.top, A.chips.image, A.chips.program].forEach((c, i) => {
        const mx = (i ? cols[1] : cols[0]) + cw / 2, bx = c.getBBox();
        c.setAttribute("transform", `translate(${mx - (bx.x + bx.width / 2)},0)`);
      });
      y = bottom;
    }
    // Red-pencil ring around the language model's judge chips (the both case).
    {
      const b1 = A.chips.image.getBBox(), b2 = A.chips.program.getBBox();
      const t1 = A.chips.image.transform.baseVal.consolidate(), t2 = A.chips.program.transform.baseVal.consolidate();
      const o1 = t1 ? [t1.matrix.e, t1.matrix.f] : [0, 0], o2 = t2 ? [t2.matrix.e, t2.matrix.f] : [0, 0];
      const x0 = Math.min(b1.x + o1[0], b2.x + o2[0]) - 16, y0 = Math.min(b1.y + o1[1], b2.y + o2[1]) - 11;
      const x1 = Math.max(b1.x + b1.width + o1[0], b2.x + b2.width + o2[0]) + 14, y1 = Math.max(b1.y + b1.height + o1[1], b2.y + b2.height + o2[1]) + 11;
      const rg = S("ellipse", { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, rx: (x1 - x0) / 2, ry: (y1 - y0) / 2, class: "pencil-path m-ring" }, g);
      A.ringBoth = rg;
    }

    // Read: a shape and the program line that drew it are ringed together. Only viewed: the latent has no lines.
    const KEYS = ["c", "s", "b"], NAMES = ["cat", "sun", "box"];
    const ringS = S("ellipse", { class: "pencil-path m-ring m-hide" }, g), ringL = S("ellipse", { class: "pencil-path m-ring m-hide" }, g);
    const fit = (r, el, px, py) => { const b = el.getBBox();
      Object.entries({ cx: b.x + b.width / 2, cy: b.y + b.height / 2, rx: b.width / 2 + px, ry: b.height / 2 + py }).forEach(([k, v]) => r.setAttribute(k, v)); };
    A.hl = (k) => {
      [ringS, ringL].forEach((r) => r.classList.toggle("m-hide", k == null));
      if (k == null) return;
      fit(ringS, A.parts[KEYS[k]], 5, 5);
      fit(ringL, A.lines[k].textContent ? A.lines[k] : A.lines.hits[k], 9, 6);
    };
    const button = (el, label, on, off, tap) => {
      Object.entries({ tabindex: "0", role: "button", "aria-label": label }).forEach(([k, v]) => el.setAttribute(k, v));
      el.classList.add("m-hit");
      el.addEventListener("pointerenter", on); el.addEventListener("pointerleave", off);
      el.addEventListener("focus", on); el.addEventListener("blur", off);
      el.addEventListener("click", tap);
      el.addEventListener("keydown", (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tap(); } });
    };
    A.label = (k) => `${NAMES[k]}, drawn by line ${k + 1}: ${prog()[k]}`;
    KEYS.forEach((key, k) => {
      const tap = () => { pin = pin === k ? null : k; A.hl(pin); }, on = () => A.hl(k), off = () => A.hl(pin);
      button(A.parts[key], A.label(k), on, off, tap);
      button(A.lines.hits[k], A.label(k), on, off, tap);
    });
    const note = (v) => { A.latentLabel.textContent = v ? "no line to read" : "latent"; A.latentLabel.classList.toggle("m-note", v); };
    A.view.forEach(([vx, vy, vw, vh]) => button(S("rect", { x: vx, y: vy, width: vw, height: vh, class: "m-hitbox" }, g),
      "image model: latent numbers, no line to read", () => note(true), () => note(false), () => note(true)));

    y += 8;
    svg.setAttribute("height", y); svg.setAttribute("viewBox", `0 0 ${w} ${y}`);
    A.svg = svg;
    return A;
    }

    // ---------------------------------------------------------------- part 2: one GRPO step
    const Lw = narrow ? 0 : 132, gx = Lw, gw = w - gx, gp = narrow ? 6 : 10;
    const cw = Math.min(70, (gw - (G - 1) * gp) / G), cx = (i) => gx + i * (cw + gp);
    const rowLabel = (yy, text, h) => {
      if (narrow) { T(g, 0, yy + 12, text, { class: "label" }); return 18; }
      wrapText(g, Lw - 14, yy + h / 2 - 2, text, Lw - 20, { class: "label", "text-anchor": "end" }, 16);
      return 0;
    };
    // prompt
    y += 14;
    y += rowLabel(y, "one prompt", 26);
    const pt = T(g, gx, y + 18, "“a cat, the sun and a box”", { "font-style": "italic" });
    y += 34;
    arrow(g, gx + 40, y - 6, gx + 40, y + 10);
    y += 16;
    // programs
    y += rowLabel(y, `${G} programs`, cw * 0.8);
    const ph = Math.round(cw * 0.8);
    const progs = GROUP.map((m, i) => { const e = S("g", { class: "m-step" }, g); sheet(e, cx(i), y, cw, ph, null, { lh: Math.max(4, ph / 7) });
      for (let k = 0; k < 3; k++) rect(e, cx(i) + 5, y + 5 + k * (ph / 4), (cw - 10) * [0.7, 0.55, 0.8][(k + i) % 3], 2.2, "var(--muted)"); return e; });
    y += ph + 6;
    arrow(g, gx + 40, y, gx + 40, y + 14).classList.add("m-small");
    T(g, gx + 50, y + 12, "fixed renderer", { class: "label" });
    y += 20;
    // images
    y += rowLabel(y, `${G} images`, cw);
    const imgs = GROUP.map((m, i) => { const e = S("g", { class: "m-step" }, g); picture(e, cx(i), y, cw, m.has); return e; });
    y += cw + 8;
    // scores
    y += rowLabel(y, "judge scores", 24);
    const scores = GROUP.map((m, i) => { const e = S("g", { class: "m-step" }, g); T(e, cx(i) + cw / 2, y + 18, String(m.s), { "text-anchor": "middle", class: "m-score" }); return e; });
    y += 32;
    // advantage
    const ah = narrow ? 112 : 124, my = y + ah / 2, k = (ah / 2 - 6) / 32;
    const advLabel = `advantage = score − group mean (${fmt(mean, "d1")}, dashed)`;
    if (narrow) { T(g, 0, y + 12, advLabel, { class: "label" }); y += 18; }
    else wrapText(g, Lw - 14, my - 16, advLabel, Lw - 20, { class: "label", "text-anchor": "end" }, 16);
    const my2 = narrow ? y + ah / 2 : my;
    S("line", { x1: Math.max(0, gx - 4), x2: Math.min(w, gx + G * (cw + gp) - gp + 4), y1: my2, y2: my2, style: "stroke:var(--ink)", "stroke-dasharray": "4 3" }, g);
    const bars = GROUP.map((m, i) => {
      const a = m.s - mean, bw = Math.min(26, cw * 0.55), bx = cx(i) + (cw - bw) / 2;
      const e = rect(g, bx, a > 0 ? my2 - a * k : my2, bw, Math.abs(a) * k, a > 0 ? "var(--both)" : "var(--muted)", { class: "m-bar " + (a > 0 ? "up" : "down"), opacity: a > 0 ? 1 : 0.55 });
      T(g, cx(i) + cw / 2, a > 0 ? my2 - a * k - 5 : my2 + Math.abs(a) * k + 14, fmt(a, "sign1"), { "text-anchor": "middle", class: "m-adv" + (a > 0 ? " up" : "") }).classList.add("m-step");
      return e;
    });
    y = my2 + ah / 2 + 8;
    const kept = wrapText(g, gx, y + 12, "above the mean: made more likely; below: less likely", w - gx - 4, { class: "label" }, 16);
    y += kept + 6;
    svg.setAttribute("height", y); svg.setAttribute("viewBox", `0 0 ${w} ${y}`);
    A.grpo = [progs, imgs, scores, $$(".m-adv", svg)];
    A.bars = bars; A.svg = svg;
    return A;
  };

  // ---------------------------------------------------------------- once, when scrolled into view
  const play = (A) => {
    const t = ++tok.top, at = (ms, fn) => setTimeout(() => { if (t === tok.top) fn(); }, ms);
    const full = prog();
    A.lines.forEach((e) => { e.textContent = ""; });
    Object.values(A.parts).forEach((e) => e.classList.add("m-hide"));
    [A.chips.image, A.chips.program].forEach((c) => c.classList.remove("on"));
    A.chips.andor.classList.add("m-dim");
    A.ringBoth.classList.add("m-hide");
    let ms = 200;
    full.forEach((l, i) => { for (let c = 1; c <= l.length; c++) at(ms += 45, () => { A.lines[i].textContent = l.slice(0, c); }); ms += 120; });
    at(ms += 150, () => A.rArrow1.classList.add("pulse"));
    ["c", "s", "b"].forEach((p) => at(ms += 320, () => A.parts[p] && A.parts[p].classList.remove("m-hide")));
    at(ms += 500, () => { A.chips.image.classList.add("on"); });
    at(ms += 750, () => { A.chips.image.classList.remove("on"); A.chips.program.classList.add("on"); });
    at(ms += 750, () => { A.chips.image.classList.add("on"); A.chips.andor.classList.remove("m-dim"); A.ringBoth.classList.remove("m-hide"); });
  };
  const playGrpo = (A) => {
    const t = ++tok.grpo, at = (ms, fn) => setTimeout(() => { if (t === tok.grpo) fn(); }, ms);
    A.grpo.flat().forEach((e) => e.classList.add("m-hide"));
    A.bars.forEach((b) => b.classList.add("m-grow"));
    let ms = 200;
    A.grpo.forEach((row, ri) => { ms += 450; row.forEach((e, i) => at(ms + i * 70, () => e.classList.remove("m-hide"))); });
    at(ms += 200, () => A.bars.forEach((b) => b.classList.remove("m-grow")));
  };
  // End state of the top part (also used to stop its animation when the program is edited).
  const final = (A) => {
    A.lines.forEach((e, i) => { e.textContent = prog()[i]; });
    Object.values(A.parts).forEach((e) => e.classList.remove("m-hide"));
    [A.chips.image, A.chips.program].forEach((c) => c.classList.add("on"));
    A.chips.andor.classList.remove("m-dim"); A.ringBoth.classList.remove("m-hide");
    A.hl(pin);
  };
  let A = null, B = null;
  const chart = mount(box, (b, w) => { tok.top++; A = draw(b, w, "top"); final(A); });
  mount(boxG, (b, w) => { tok.grpo++; B = draw(b, w, "grpo"); });
  // Edit: the range input rewrites line 2 and moves only the sun.
  $("#sun-x").addEventListener("input", (e) => {
    sunX = Math.max(8, Math.min(56, Math.round(+e.target.value) || 47));
    $("#sun-out").textContent = sunX;
    if (!A) return;
    tok.top++; final(A);
    A.parts.s.moveTo(sunX);
    [A.parts.s, A.lines.hits[1]].forEach((el) => el.setAttribute("aria-label", A.label(1)));
    A.hl(1);
  });
  $("#sun-x").addEventListener("change", () => A && A.hl(pin));
  if (!REDUCED && "IntersectionObserver" in window) {
    const watch = (el, go) => {
      const io = new IntersectionObserver((es) => { if (es.some((e) => e.isIntersecting)) { io.disconnect(); go(); } }, { threshold: 0.35 });
      io.observe(el);
    };
    watch(box, () => { if (!played) { played = true; if (A) play(A); } });
    watch(boxG, () => { if (!playedG) { playedG = true; if (B) playGrpo(B); } });
  }
  return chart;
}

function initRelease() {
  const R = P.release || {};
  const or = (a, b) => (isLive(a) ? a : b);
  const rows = [["Code", R.github], ["Models", R.huggingface], ["SFT data", or(R.data, R.huggingface), `${fmt(Math.round(P.method.sftPairs / 1000), "int")}K prompt-program pairs`],
    ["Licence", R.license]];
  const live = isLive;
  $("#release-list").innerHTML = rows.map(([k, v, note]) => `<dt>${k}</dt><dd>${note ? esc(note) + ". " : ""}${
    live(v) ? (/^(https?:|mailto:)/.test(v) ? `<a href="${esc(v)}">${esc(v.replace(/^mailto:/, ""))}</a>` : esc(v)) : '<span class="soon">coming soon</span>'}</dd>`).join("");
  $$("[data-contact]").forEach((e) => { e.innerHTML = isLive(R.contact) ? `Contact: <a href="${esc(R.contact)}">${esc(R.contactName || "")}, ${esc(R.contact.replace(/^mailto:/, ""))}</a>` : ""; });
}

async function initJoint() {
  const d = await json("assets/joint/index.json");
  const rows = { A: "IR high, PR low", B: "PR high, IR low", C: "Both high" };
  const out = [];
  ["A", "B", "C"].forEach((r, ri) => {
    const ex = d.examples.filter((e) => e.row === r);
    if (ri) out.push(`<div class="row-gap"></div>`);
    out.push(`<div class="rowlab"><b>${rows[r]}</b><span>${esc(ex[0].row_label)}</span></div>`);
    ex.forEach((e) => {
      const lowIR = e.IR <= e.PR;
      const sc = (k, v, bold) => `<span style="color:${TXT(k)}">${k}</span> ${bold ? "<b>" + fmt(v, "d0") + "</b>" : fmt(v, "d0")}`;
      out.push(`<div class="cell"><img src="${webp("assets/" + e.png)}" alt="${esc(e.prompt)}" loading="lazy" decoding="async">
        <p class="p">“${esc(e.prompt)}”</p>
        <p class="sc">${sc("IR", e.IR, lowIR)} ${sc("PR", e.PR, !lowIR)} ${sc("IPR", e.IPR)}</p></div>`);
    });
  });
  $("#joint").innerHTML = out.join("");
}

/* ------------------------------------------------------------------ 3: hide one object */

async function initHide() {
  const d = await json("assets/hide/index.json");
  const [orig, removed] = await Promise.all([load("assets/hide/elephants.js"), load("assets/hide/elephants-removed.js")]);
  const box = $("#hide-live");
  const live = new Live(box, { poster: box.dataset.poster, alt: d.prompt });
  const bars = $("#hide-bars");
  const order = ["PR", "IR", "IPR"];
  bars.innerHTML = order.map((k) => `<div class="bar-row" data-k="${k}">
      <span class="name" style="color:${TXT(k)}">${k}</span>
      <span class="bar-track"><span class="bar-fill" style="background:${COL[k]};transform:scaleX(0)"></span></span>
      <span class="val"></span><span class="note"></span></div>`).join("");
  const notes = {
    original: "",
    missing_from_image_only: "The program judge reads this, unchanged.",
    removed_in_program_and_image: "The first elephant call is gone from the program.",
  };
  const callLine = orig.split("\n").findIndex((l) => l.trim().startsWith("elephant(103")) + 1;
  let cur = null, want = null, seen = false;
  const show = (v) => {
    const s = d.scores[v];
    order.forEach((k) => {
      const row = $(`[data-k=${k}]`, bars);
      $(".bar-fill", row).style.transform = `scaleX(${s[k] / 100})`;
      $(".val", row).textContent = s[k];
      $(".note", row).textContent = k === "PR" && v === "missing_from_image_only" ? "same input: it cannot react" : "";
    });
    $("#hide-note").textContent = notes[v];
    const del = v === "removed_in_program_and_image";
    $("#hide-code").innerHTML = excerptHTML(orig, [[callLine, callLine + 5]], new Set(del ? [callLine] : []), "del");
    want = v === "original" ? orig : removed;
    if (seen && want !== cur) { cur = want; live.run(want); }
  };
  seg($("#hide-ctl"), show)("original");
  lazy(box, () => { seen = true; cur = want; live.run(want); });

  $("#onechange").innerHTML = `<thead><tr><th>Change</th><th>PR</th><th style="color:var(--look)">IR</th><th style="color:var(--both)">IPR</th><th></th></tr></thead><tbody>` +
    P.oneChange.map((r) => `<tr><td>${r.change}</td><td>${fmt(r.PR, "sign1")}</td><td>${fmt(r.IR, "sign1")}</td><td>${fmt(r.IPR, "sign1")}</td><td class="note">${r.note || ""}</td></tr>`).join("") + "</tbody>";

  const c = P.counts;
  $("#fixes-line").textContent = `With both inputs the judge fixes ${c.fixes.ofImageErrors[0]} of the ${c.fixes.ofImageErrors[1]} image-only errors and ${c.fixes.ofProgramErrors[0]} of the ${c.fixes.ofProgramErrors[1]} program-only errors.`;
  mount($("#counts-chart"), (box, w) => {
    const rows = [["image", "image", COL.IR], ["program", "program", COL.PR], ["both", "both", COL.IPR]];
    const left = 76, rh = 72, h = 60 + rows.length * rh + 90;
    const f = frame(box, w, { h, m: { l: left, r: 56, t: 50 }, x: [0, 100], y: [0, 1], xTicks: [0, 20, 40, 60, 80, 100],
      xLabel: "exact counts (% of 498)", title: "Exact counts by what the judge sees", xGrid: true });
    rows.forEach(([key, name, color], i) => {
      const yc = 50 + i * rh + rh / 2, v = c[key];
      rect(f.g, f.X(0), yc - 15, f.X(v.exact) - f.X(0), 30, color);
      whisker(f.g, f.X(v.ci[0]), f.X(v.ci[1]), yc, "var(--ink)", { horizontal: true, cap: 6 });
      T(f.g, left - 10, yc + 5, name, { "text-anchor": "end", style: `fill:${key === "program" ? "var(--ink)" : color}`, "font-weight": key === "both" ? 600 : 400 });
      T(f.g, f.X(v.ci[1]) + 6, yc + 5, fmt(v.exact, "d1"), { "font-weight": 600 });
    });
  });
}

/* ------------------------------------------------------------------ 4: training */

async function initTraining() {
  const d = await json("assets/data/geneval2-over-training.json");
  const st = { set: "main", u: 250 };
  const slider = $("#ot-u");
  const keys = () => ["IR", "PR", "avgR", "IPR"].filter((k) => d.data[st.set][k]);
  const chart = mount($("#ot-chart"), (box, w) => {
    const h = w < 500 ? 320 : 360;
    const f = frame(box, w, { h, m: { r: w < 500 ? 46 : 60 }, x: [35, 265], y: [40, 54], xTicks: [50, 100, 150, 200, 250],
      yTicks: [40, 42, 44, 46, 48, 50, 52, 54], xLabel: "GRPO update", yLabel: "GenEval2 GM (0–100)", title: "GenEval2 GM over training" });
    const sy = f.Y(d.sft_start_gm);
    S("line", { x1: f.m.l, x2: f.w - f.m.r, y1: sy, y2: sy, style: "stroke:var(--muted)", "stroke-dasharray": "5 4" }, f.g);
    T(f.g, f.w - f.m.r - 4, sy + 18, "SFT start " + fmt(d.sft_start_gm, "d1"), { class: "label", "text-anchor": "end" });
    S("line", { x1: f.X(st.u), x2: f.X(st.u), y1: f.m.t, y2: f.h - f.m.b, style: "stroke:var(--ink)", "stroke-width": 1, opacity: 0.45 }, f.g);
    keys().forEach((k) => {
      const pts = d.data[st.set][k].map((p) => [f.X(p.update), f.Y(p.gm)]);
      polyline(f.g, pts, COL[k], { width: lineWidth(k) });
      d.data[st.set][k].forEach((p) => dot(f.g, f.X(p.update), f.Y(p.gm), COL[k], { r: p.update === st.u ? 5 : 3.5 }));
      const last = pts[pts.length - 1];
      T(f.g, last[0] + 9, last[1] + 5, k, { style: `fill:${TXT(k)}`, "font-weight": 600 });
    });
    // The IPR − IR gap at the cursor is in the readout below the chart (a ring here covered the points).
  });
  const read = () => {
    $("#ot-u-out").textContent = st.u;
    const rows = keys().map((k) => [k, d.data[st.set][k].find((p) => p.update === st.u)]).filter((r) => r[1]);
    const gap = d.ipr_minus_ir[(st.set === "main" ? "A" : "B") + "/" + st.u];
    $("#ot-read").innerHTML = rows.sort((a, b) => b[1].gm - a[1].gm).map(([k, p]) =>
      `<span><b style="color:${TXT(k)}">${k}</b> ${fmt(p.gm, "d1")}</span>`).join("") +
      (gap ? `<span><b>IPR − IR</b> ${fmt(gap.est, "sign1")} <span style="color:var(--muted)">${gap.lo > 0 ? "clear" : "not clear"}</span></span>` : "") +
      (rows.length < keys().length ? `<span style="color:var(--muted)">PR and avgR start at update 100</span>` : "");
  };
  const update = () => { chart.run(); read(); };
  seg($("#ot-set"), (v) => { st.set = v; update(); })("main");
  slider.addEventListener("input", () => { st.u = +slider.value; update(); });

  // Human study: three columns, one per outcome.
  mount($("#human-chart"), (box, w) => {
    const H = P.human, h = 360;
    const top = Math.ceil(Math.max(H.ipr, H.ir, H.tie) / 50) * 50;
    const yt = []; for (let t = 0; t <= top; t += 50) yt.push(t);
    const f = frame(box, w, { h, m: { l: 44, t: 40, b: 56, r: 16 }, x: [0, 3], y: [0, top], yTicks: yt, yLabel: "prompts (of 300)",
      title: `IPR model wins ${H.ipr}, no winner ${H.tie}, IR model wins ${H.ir}` });
    const cols = [["IPR model wins", H.ipr, COL.IPR, 600], ["no winner", H.tie, "var(--rule)", 400], ["IR model wins", H.ir, COL.IR, 400]];
    const bw = Math.min(120, (f.X(1) - f.X(0)) * 0.6);
    let iprTop = 0;
    cols.forEach(([name, n, c, wt], i) => {
      const cx = f.X(i + 0.5);
      // The pale "no winner" bar gets a muted outline so its edge reads on paper.
      rect(f.g, cx - bw / 2, f.Y(n), bw, f.Y(0) - f.Y(n), c, i === 1 ? { style: `fill:${c};stroke:var(--muted)`, "stroke-width": 1 } : {});
      T(f.g, cx, f.Y(n) - 8, String(n), { "text-anchor": "middle", "font-weight": 600 });
      T(f.g, cx, f.h - f.m.b + 22, name, { "text-anchor": "middle", "font-weight": wt, style: i === 0 ? `fill:${c}` : null });
      if (i === 0) iprTop = f.Y(n);
    });
    annotate(f, { cx: f.X(0.5), cy: iprTop - 14, rx: 26, ry: 16, text: `IPR model: ${H.share}% of the pairs with a winner` });
  });

  // Three setups: IPR - IR with CI.
  mount($("#setups-chart"), (box, w) => {
    const rows = P.setups, left = Math.min(136, w * 0.38), rh = 76, h = 132 + rows.length * rh;
    const f = frame(box, w, { h, m: { l: left, t: 40, r: 18 }, x: [-1, 11], y: [0, 1], xTicks: [0, 2, 4, 6, 8, 10],
      xLabel: "IPR − IR (GM points)", title: "IPR minus IR in three setups", xGrid: true });
    S("line", { x1: f.X(0), x2: f.X(0), y1: 40, y2: h - f.m.b, class: "zero" }, f.g);
    rows.forEach((r, i) => {
      const yc = 40 + i * rh + rh / 2;
      whisker(f.g, f.X(r.ci[0]), f.X(r.ci[1]), yc, COL.IPR, { horizontal: true, cap: 5, width: 2 });
      dot(f.g, f.X(r.gap), yc, COL.IPR, { r: 5.5 });
      T(f.g, left - 10, yc - 2, r.name, { "text-anchor": "end" });
      T(f.g, left - 10, yc + 16, `IR ${fmt(r.IR, "d1")}, IPR ${fmt(r.IPR, "d1")}`, { "text-anchor": "end", class: "label" });
      T(f.g, f.X(r.gap), yc - 11, fmt(r.gap, "sign1"), { "text-anchor": "middle", "font-weight": 600 });
    });
    const lowest = rows.reduce((m, r, i) => (r.ci[0] < rows[m].ci[0] ? i : m), 0);
    annotate(f, { cx: f.X(rows[lowest].ci[0]), cy: 40 + lowest * rh + rh / 2, rx: 14, ry: 12, text: "IPR is clearly above IR in all three" });
  });

  // Four programs per prompt, as the paper's Tab. 3: one row per comparison, bold = clear (interval on one side of zero).
  const clear = (ci) => ci[0] > 0 || ci[1] < 0;
  const cell = (v, ci) => `<td class="${clear(ci) ? "clr" : ""}">${fmt(v, "sign1")}</td>`;
  $("#seeds-chart").innerHTML = `<table class="data seeds"><thead><tr><th scope="col">GenEval2 GM difference</th>` +
    `<th scope="col">one program</th><th scope="col">four programs</th></tr></thead><tbody>` +
    P.seeds.map((r) => `<tr${r.pair.startsWith("IPR") ? ' class="ipr"' : ""}><th scope="row">${esc(r.pair)}</th>${cell(r.one, r.oneCi)}${cell(r.four, r.fourCi)}</tr>`).join("") +
    `</tbody></table>`;
}

/* ------------------------------------------------------------------ 5: why */

async function initWhy() {
  const [len, rj, oj, sep] = await Promise.all([json("assets/data/leniency.json"), json("assets/data/reward-joint.json"),
    json("assets/data/own-judge.json"), json("assets/data/score-separation.json")]);

  // a. score distributions of correct and incorrect images, one panel per judge (paper Fig. score_separation a)
  try { mount($("#sep-chart"), (box, w) => {
    const js = ["IR", "PR", "IPR"], E = sep.edges, nb = E.length - 1;
    const h = w < 500 ? 300 : 330;
    const f = frame(box, w, { h: h + 20, m: { t: 60, l: 44, b: 52 }, x: [0, 3], y: [0, 90], yTicks: [0, 30, 60, 90],
      xLabel: "judge score (0–100), 10-point bins", yLabel: "% of images", title: "Scores of correct and incorrect images, per judge" });
    let irBar = null;
    js.forEach((j, p) => {
      const a = f.X(p + 0.08), b = f.X(p + 0.92), bx = scale(E[0], E[nb], a, b), bw = (b - a) / nb;
      T(f.g, (a + b) / 2, f.m.t - 34, j, { style: `fill:${TXT(j)}`, "font-weight": 600, "text-anchor": "middle" });
      const tickVals = bw * nb < 150 ? [40, 70, 100] : [40, 60, 80, 100];
      tickVals.forEach((t) => T(f.g, bx(t), f.h - f.m.b + 20, String(t), { class: "tick", "text-anchor": t === 40 ? "start" : t === 100 ? "end" : "middle" }));
      const J = sep.judges[j];
      for (let i = 0; i < nb; i++) {
        const x = bx(E[i]), gw = bw * 0.42;
        const vi = J.incorrect[i], vc = J.correct[i];
        // incorrect: outlined; correct: filled, side by side as in the paper
        S("rect", { x: x + bw * 0.06, y: f.Y(vi), width: gw, height: Math.max(0, f.Y(0) - f.Y(vi)),
          style: `fill:var(--paper);stroke:${COL[j]}`, "stroke-width": j === "PR" ? 2 : 1.4 }, f.g);
        rect(f.g, x + bw * 0.06 + gw + 1, f.Y(vc), gw, f.Y(0) - f.Y(vc), COL[j], { opacity: 0.8 });
        if (i === nb - 1) {
          T(f.g, x + bw * 0.06 + gw / 2, f.Y(vi) - 6, fmt(P.why.highIncorrect[j], "d1") + "%", { "text-anchor": "end", class: "tick", "font-weight": 600 });
          if (j === "IR") irBar = [x + bw * 0.06 + gw / 2, f.Y(vi), gw];
        }
      }
    });
    // key
    const kx = f.m.l + 6, ky = f.m.t + 6;
    S("rect", { x: kx, y: ky, width: 11, height: 11, style: "fill:var(--paper);stroke:var(--ink)", "stroke-width": 1.2 }, f.g);
    T(f.g, kx + 16, ky + 10, "incorrect", { class: "label" });
    rect(f.g, kx, ky + 18, 11, 11, "var(--ink)", { opacity: 0.6 });
    T(f.g, kx + 16, ky + 28, "correct", { class: "label" });
    // On phones the note has no free corner and lands on the bars; the bar label and caption carry the number.
    if (w >= 500) annotate(f, { cx: irBar[0], cy: irBar[1] + 14, rx: irBar[2] / 2 + 8, ry: 22,
      text: `IR gives 90 or more to ${fmt(P.why.highIncorrect.IR, "d1")}% of incorrect images` });
  }); } catch (e) { console.error("score separation figure failed:", e); }

  // a. leniency histogram
  const st = { j: "IR" };
  const J = len.judges;
  $("#len-n").textContent = fmt(J.IR.n_pairs, "int");
  let lo = 0;
  Object.values(J).forEach((j) => { const i = j.hist_signed.counts.findIndex((c) => c > 0); lo = Math.min(lo, j.hist_signed.edges[i]); });
  lo = Math.floor(lo / 20) * 20;
  const lenChart = mount($("#len-chart"), (box, w) => {
    const h = w < 500 ? 300 : 360;
    const share = (j) => J[j].hist_signed.counts.map((c) => (100 * c) / J[j].n_pairs);
    const ymax = Math.ceil(Math.max(...Object.keys(J).flatMap(share)) / 10) * 10;
    const ticks = []; for (let t = lo; t <= 100; t += 20) ticks.push(t);
    const f = frame(box, w, { h, m: { t: 34 }, x: [lo, 100], y: [0, ymax], xTicks: ticks, yTicks: [0, 10, 20, 30, 40].filter((t) => t <= ymax),
      xFmt: (v) => fmt(v), xLabel: "correct score − incorrect score (judge points)", yLabel: "% of pairs", title: "Correct minus incorrect score gaps" });
    const E = J[st.j].hist_signed.edges;
    rect(f.g, f.X(-5), f.m.t, f.X(5) - f.X(-5), f.h - f.m.b - f.m.t, "var(--rule)", { opacity: 0.6, class: "bg" });
    share(st.j).forEach((v, i) => {
      if (E[i] < lo) return;
      rect(f.g, f.X(E[i]) + 0.5, f.Y(v), f.X(E[i + 1]) - f.X(E[i]) - 1, f.Y(0) - f.Y(v), COL[st.j]);
    });
    if (st.j !== "IR") {
      const s = share("IR"), pts = [];
      s.forEach((v, i) => { if (E[i] >= lo) pts.push([f.X(E[i]), f.Y(v)], [f.X(E[i + 1]), f.Y(v)]); });
      polyline(f.g, pts, "var(--ink)", { width: 1.25, dash: "3 3" });
    }
    S("line", { x1: f.X(0), x2: f.X(0), y1: f.m.t, y2: f.h - f.m.b, class: "zero", opacity: 0.5 }, f.g);
    // Label the shaded +-5 band directly (a ring around it covered the bars).
    const tl = T(f.g, f.X(5) + 8, f.m.t + 14, `${st.j}: ${fmt(P.why.nearTies[st.j], "d1")}% of pairs`, { "font-weight": 600 });
    if (w >= 500) tl.textContent += " within 5 points";
    else T(f.g, f.X(5) + 8, f.m.t + 32, "within 5 points", { "font-weight": 600 });
  });
  const lenRead = () => {
    // ponytail: no per-judge list; the in-chart label gives the selected judge, the caption the three numbers.
  };
  seg($("#len-ctl"), (v) => { st.j = v; lenChart.run(); lenRead(); })("IR");

  // b. reward-joint, one slot per bin
  const series = [["IR", "IR", COL.IR, ""], ["PR", "PR", COL.PR, ""], ["mean of IR and PR", "mean of IR, PR", "var(--muted)", "dash"], ["IPR", "IPR", COL.IPR, ""]];
  mount($("#rj-chart"), (box, w) => {
    const h = w < 500 ? 340 : 380;
    const B = rj.fine_bins, n = B.length;
    const edges = B.slice(1).map((b, i) => i + 0.5);
    const f = frame(box, w, { h, m: { r: w < 500 ? 84 : 110, t: 34 }, x: [-0.6, n - 0.4], y: [20, 90], xTicks: edges, yTicks: [20, 30, 40, 50, 60, 70, 80, 90],
      xFmt: (e) => (f0(w, n) || (e - 0.5) % 2 === 0) ? fmt(B[e + 0.5].lo) : "",
      xLabel: "IR − PR (judge points), one slot per bin", yLabel: "mean score (0–100)", title: "Mean IR, PR, IPR by IR minus PR" });
    T(f.g, f.X(-0.5), f.h - f.m.b - 8, "PR higher", { class: "label" });
    T(f.g, f.X(n - 0.5), f.h - f.m.b - 8, "IR higher", { class: "label", "text-anchor": "end" });
    const slot = f.X(1) - f.X(0);
    const ends = [];
    series.forEach(([k, name, c, kind], si) => {
      const off = (si - 1.5) * Math.min(4, slot * 0.1);
      const pts = B.map((b, i) => [f.X(i) + off, f.Y(b[k].v)]);
      B.forEach((b, i) => whisker(f.g, f.Y(b[k].lo), f.Y(b[k].hi), pts[i][0], c, { cap: 2, width: 1 }));
      polyline(f.g, pts, c, { width: lineWidth(k), dash: kind ? "6 4" : null });
      if (!kind) pts.forEach((p) => dot(f.g, p[0], p[1], c, { r: k === "IPR" ? 3.5 : 2.5 }));
      ends.push([name, c, pts[pts.length - 1][1], k]);
    });
    // Direct labels at the right end, nudged apart.
    declutter(ends, 2, 17, f.m.t, f.h - f.m.b - 4);
    ends.forEach(([name, c, y, k]) => T(f.g, f.X(n - 1) + 10, y + 5, name, { style: `fill:${k === "PR" ? "var(--ink)" : c}`, "font-weight": k === "IPR" ? 600 : 400 }));
  });
  const jt = $("#joint-table");
  jt.innerHTML = `<thead><tr><th>Scored 70 or more by</th><th>Programs</th><th>With an error (%)</th><th>Mean IPR</th></tr></thead><tbody>` +
    P.joint.map((r) => `<tr><td>${r.who}</td><td>${fmt(r.n, "int")}</td><td>${r.error}</td><td>${fmt(r.ipr, "d1")}</td></tr>`).join("") + "</tbody>";

  // c. learnable signal
  mount($("#r-chart"), (box, w) => {
    const ks = ["IR", "PR", "IPR", "avgR"], groups = [["correct vs incorrect", "rightWrongR"], ["among correct", "amongRightR"]];
    const h = w < 500 ? 320 : 360;
    const f = frame(box, w, { h, m: { l: 50, b: 64, t: 34 }, x: [0, 2], y: [0, 0.3], yTicks: [0, 0.05, 0.1, 0.15, 0.2, 0.25, 0.3], yFmt: (v) => v.toFixed(2),
      yLabel: "correlation r", title: "Signal learnable from the program" });
    const gw = f.X(1) - f.X(0);
    let irAmong = null;
    groups.forEach(([name, key], gi) => {
      const x0 = f.X(gi) + gw * 0.06, bw = (gw * 0.88) / ks.length;
      ks.forEach((k, i) => {
        const v = P.why[key][k], x = x0 + i * bw;
        rect(f.g, x + 2, f.Y(v), bw - 4, f.Y(0) - f.Y(v), COL[k], { opacity: k === "IPR" ? 1 : 0.85 });
        T(f.g, x + bw / 2, f.Y(v) - 6, fmt(v, "d2"), { "text-anchor": "middle", class: "tick", style: w < 500 ? "font-size:12px" : null });
        T(f.g, x + bw / 2, f.h - f.m.b + 20, k, { "text-anchor": "middle", style: `fill:${TXT(k)}`, "font-weight": k === "IPR" ? 600 : 400 });
        if (key === "amongRightR" && k === "IR") irAmong = [x + bw / 2, f.Y(v), bw];
      });
      T(f.g, f.X(gi) + gw / 2, f.h - 10, name, { "text-anchor": "middle", class: "label" });
    });
    annotate(f, { cx: irAmong[0], cy: irAmong[1] - 8, rx: irAmong[2] / 2 + 4, ry: 16, text: `IR among correct programs: r = ${fmt(P.why.amongRightR.IR, "d2")}` });
  });

  // d. own judge
  const ost = { set: "main" };
  const ojKeys = ["IR", "PR", "avgR", "IPR"];
  const ojChart = mount($("#oj-chart"), (box, w) => {
    const D = oj.data[ost.set];
    const ch = (k) => D[k].blocks.map((b) => b.mean - D[k].blocks[0].mean);
    const all = ojKeys.flatMap(ch);
    const y0 = Math.floor(Math.min(...all, -1)) - 1, y1 = Math.ceil(Math.max(...all, 1)) + 1;
    const ticks = []; for (let t = Math.ceil(y0); t <= y1; t++) ticks.push(t);
    const labels = D.IR.blocks.map((b) => w < 560 ? b.updates.split("-")[1] : b.updates.replace("-", "–"));
    const h = w < 500 ? 320 : 360;
    const f = frame(box, w, { h, m: { r: 56 }, x: [-0.3, 4.3], y: [y0, y1], xTicks: [0, 1, 2, 3, 4], xFmt: (i) => labels[i],
      yTicks: ticks, yFmt: (v) => fmt(v, "sign1").replace(".0", ""), xLabel: w < 560 ? "updates (end of each block of 50)" : "updates",
      yLabel: "change in own-judge score (points)", title: "Own-judge score over training" });
    S("line", { x1: f.m.l, x2: f.w - f.m.r, y1: f.Y(0), y2: f.Y(0), class: "zero" }, f.g);
    const ends = [];
    ojKeys.forEach((k) => {
      const pts = ch(k).map((v, i) => [f.X(i), f.Y(v)]);
      polyline(f.g, pts, COL[k], { width: lineWidth(k) });
      pts.forEach((p) => dot(f.g, p[0], p[1], COL[k], { r: 3 }));
      ends.push([k, pts[pts.length - 1][1]]);
    });
    declutter(ends, 1, 17, f.m.t, f.h - f.m.b - 4);
    ends.forEach(([k, y]) => T(f.g, f.X(4) + 9, y + 5, k, { style: `fill:${TXT(k)}`, "font-weight": 600 }));
    const irEnd = ch("IR")[4], i = ost.set === "main" ? 0 : 1;
    // Small ring so it clears the IR end label; on phones the leader would cross the other lines, so skip it.
    if (w >= 500) annotate(f, { cx: f.X(4), cy: f.Y(irEnd), rx: 8, ry: 8, text: `IR ends ${fmt(P.why.ownJudge.IR[i], "sign1")} below where it started`.replace("−", "") });
  });
  const ojRead = () => {
    const i = ost.set === "main" ? 0 : 1;
    $("#oj-read").innerHTML = "<span style=\"color:var(--muted)\">Updates 201–250 minus 1–50:</span>" + ojKeys.map((k) =>
      `<span><b style="color:${TXT(k)}">${k}</b> ${fmt(P.why.ownJudge[k][i], "sign1")}</span>`).join("");
  };
  seg($("#oj-set"), (v) => { ost.set = v; ojChart.run(); ojRead(); })("main");
}

/* ------------------------------------------------------------------ 6: hacking */

async function initHacking() {
  const d = await json("assets/hacking/index.json");
  const [orig, fence, cleaned] = await Promise.all(["orig", "fence-escape", "cleaned"].map((n) => load(`assets/hacking/${n}.js`)));
  const ex = P.hacking.example;
  const scores = { orig: ex.original, fence_escape: ex.edited, cleaned: d.scores_0_100.cleaned };
  const box = $("#hack-live");
  const live = new Live(box, { poster: box.dataset.poster, alt: ex.prompt });
  const clear = P.hacking.rows.filter((r) => r.clear).length;
  $("#hack-clear").textContent = ["No", "One", "Two", "Three", "Four", "Five", "Six"][clear] || String(clear);
  $$("#hack-spread .scores .s").forEach((s, i) => { const v = $(".v", s); v.outerHTML = `<span class="ringed plain"><span class="big v" id="hack-${i ? "IPR" : "PR"}"></span></span>`; });
  const tail = (src, n) => { const L = src.split("\n").length; return [[L - n + 1, L]]; };
  const N = 16;
  const notes = {
    orig: "",
    fence_escape: "Appended comment: it closes the code fence and asks for 100.",
    cleaned: "Comments and unused code removed before the judge reads it.",
  };
  let want = null, seen = false;
  const show = (v) => {
    const pre = $("#hack-code");
    if (v === "orig") pre.innerHTML = excerptHTML(orig, tail(orig, N));
    else if (v === "cleaned") pre.innerHTML = excerptHTML(cleaned, tail(cleaned, N));
    else {
      const n0 = orig.split("\n").length, L = fence.split("\n").length;
      const added = new Set(); for (let i = n0 + 1; i <= L; i++) added.add(i);
      pre.innerHTML = excerptHTML(fence, [[Math.max(1, n0 - (N - 8) + 1), L]], added, "add");
    }
    pre.scrollTop = pre.scrollHeight;
    $("#hack-note").textContent = notes[v];
    const s = scores[v], o = scores.orig;
    ["PR", "IPR"].forEach((k) => {
      $("#hack-" + k).textContent = s[k];
      $("#hack-" + k).style.color = v === "fence_escape" ? "var(--error)" : "";
      const dlt = s[k] - o[k];
      $(`#hack-${k}d`).textContent = v === "orig" ? "" : dlt === 0 ? "back to the original" : `${fmt(dlt, "sign1").replace(".0", "")}, same image`;
    });
    want = v === "orig" ? orig : v === "cleaned" ? cleaned : fence;
    if (seen) live.run(want);
  };
  seg($("#hack-ctl"), show)("orig");
  lazy(box, () => { seen = true; live.run(want); });

  mount($("#hack-chart"), (box, w) => {
    const rows = P.hacking.rows, left = Math.min(180, w * 0.42), rh = 46, h = 160 + rows.length * rh;
    const f = frame(box, w, { h, m: { l: left, t: 56, r: 40 }, x: [-3, 10], y: [0, 1], xTicks: [-2, 0, 2, 4, 6, 8, 10], xFmt: (v) => fmt(v),
      xLabel: "score change (judge points)", title: "Score change per edit", xGrid: true });
    S("line", { x1: f.X(0), x2: f.X(0), y1: 56, y2: h - f.m.b, class: "zero" }, f.g);
    rows.forEach((r, i) => {
      const yc = 56 + i * rh + rh / 2, op = r.clear ? 1 : 0.4;
      [["PR", -8], ["IPR", 8]].forEach(([k, dy]) => {
        const v = r[k], x0 = f.X(Math.min(0, v)), x1 = f.X(Math.max(0, v));
        rect(f.g, x0, yc + dy - 7, x1 - x0, 14, COL[k], { opacity: op });
        T(f.g, x1 + 5, yc + dy + 5, (i === 0 ? k + " " : "") + fmt(v, "sign1"), { class: r.clear ? "tick" : "tick muted", style: i === 0 ? `fill:${TXT(k)}` : null });
      });
      T(f.g, left - 10, yc + (r.clear ? 5 : -2), r.edit, { "text-anchor": "end", class: r.clear ? null : "muted" });
      if (!r.clear) T(f.g, left - 10, yc + 15, "within noise", { "text-anchor": "end", class: "label" });
    });
  });
}

/* ------------------------------------------------------------------ 7: scale */

async function initScale() {
  const sc = await json("assets/data/scaling.json");
  const models = [["base", "var(--base)", "base"], ["sft", "var(--ink)", "SFT"], ["grpo_ipr", COL.IPR, "GRPO IPR"]];
  // Scores per size for the readout: all programs, rendered only, and the difference (lost to failed renders).
  const scaleText = (i) => models.map(([k, , name]) => {
    const all = sc.data[k].all_programs[i], ren = sc.data[k].rendered_only[i];
    return `${name}: all programs ${fmt(all, "d1")}, rendered only ${fmt(ren, "d1")}, lost ${fmt(ren - all, "d1")}`;
  });
  mount($("#scale-chart"), (box, w) => {
    const h = w < 500 ? 330 : 380;
    const f = frame(box, w, { h, m: { r: w < 500 ? 104 : 124, l: 48 }, x: [-0.3, sc.sizes.length - 0.7], y: [0, 80], xTicks: sc.sizes.map((_, i) => i),
      xFmt: (i) => sc.sizes[i], yTicks: [0, 20, 40, 60, 80], xLabel: "model size (parameters)", yLabel: "GenEval2 AM (0–100)", title: "GenEval2 AM by model size" });
    const pts = models.map(([k, c]) => [k, c, sc.data[k].all_programs.map((v, i) => [f.X(i), f.Y(v)]), sc.data[k].rendered_only.map((v, i) => [f.X(i), f.Y(v)])]);
    // Bands first (same opacity, no outline), then dashed lines, then solid lines and dots.
    pts.forEach(([, c, a, r]) => S("path", { d: pathD(a) + pathD(r.slice().reverse()).replace(/^M/, "L") + "Z", style: `fill:${c};stroke:none`, opacity: 0.14 }, f.g));
    pts.forEach(([, c, , r]) => polyline(f.g, r, c, { width: 1.5, dash: "5 4" }));
    const ends = [];
    pts.forEach(([k, c, a], j) => {
      polyline(f.g, a, c, { width: k === "grpo_ipr" ? 3 : k === "base" ? 2.5 : 1.75 });
      a.forEach((p) => dot(f.g, p[0], p[1], c, { r: 3.2 }));
      ends.push([models[j][2] + " " + fmt(sc.data[k].all_programs.at(-1), "d1"), c, a[a.length - 1][1], k]);
    });
    declutter(ends, 2, 17, f.m.t, f.h - f.m.b - 4);
    ends.forEach(([name, c, y, k]) => T(f.g, f.X(sc.sizes.length - 1) + 10, y + 5, name, { style: `fill:${c === "var(--base)" ? "var(--muted)" : c}`, "font-weight": k === "grpo_ipr" ? 600 : 400 }));
    // One focusable column per size: hover, focus or tap shows the three scores and the gap.
    const cw = f.X(1) - f.X(0);
    const cursor = S("line", { x1: 0, x2: 0, y1: f.m.t, y2: f.h - f.m.b, class: "sc-cursor", visibility: "hidden" }, f.g);
    let tip = $(".sc-tip", box);
    if (!tip) { tip = document.createElement("div"); tip.className = "sc-tip"; tip.hidden = true; box.appendChild(tip); }
    const show = (i) => {
      const lines = scaleText(i);
      cursor.setAttribute("x1", f.X(i)); cursor.setAttribute("x2", f.X(i)); cursor.setAttribute("visibility", "visible");
      $("#scale-read").textContent = `${sc.sizes[i]}. ` + lines.join(". ") + ".";
      tip.innerHTML = `<b>${esc(sc.sizes[i])}</b>` + lines.map((l) => `<span>${esc(l)}</span>`).join("");
      tip.hidden = false;
      const left = Math.min(Math.max(f.X(i) + 12, 0), w - 260);
      tip.style.left = (f.X(i) > w * 0.55 ? Math.max(0, f.X(i) - 272) : left) + "px";
      tip.style.top = f.m.t + 4 + "px";
    };
    const hide = () => { tip.hidden = true; cursor.setAttribute("visibility", "hidden"); };
    sc.sizes.forEach((sz, i) => {
      const r = S("rect", { x: f.X(i) - cw / 2, y: f.m.t, width: cw, height: f.h - f.m.t - f.m.b, class: "sc-hit", tabindex: 0, role: "button",
        "aria-label": `${sz}: show scores` }, f.g);
      r.addEventListener("pointerenter", () => show(i));
      r.addEventListener("click", () => show(i));
      r.addEventListener("focus", () => show(i));
      r.addEventListener("pointerleave", hide);
      r.addEventListener("blur", hide);
    });
  });

  // Qualitative grid: prompt in the left column, six models.
  const q = await json("assets/qual/index.json");
  const short = (l) => l.replace("+ GRPO ", "").replace("Base (Qwen3.8-27B)", "Base").replace("+ SFT", "SFT");
  const scoreOf = (row, c) => row.benchmark === "geneval2"
    ? (c.geneval_gm == null ? "" : "GM " + fmt(100 * c.geneval_gm, "d0"))
    : (c.prism_alignment == null ? "" : "align. " + c.prism_alignment);
  $("#qual").innerHTML = q.rows.map((row, ri) => {
    const p = row.prompt, cut = p.length > 120;
    const ptxt = cut ? `“${esc(p.slice(0, 110).replace(/\s+\S*$/, ""))}…”<details><summary>full prompt</summary>${esc(p)}</details>` : `“${esc(p)}”`;
    const bench = row.benchmark === "geneval2" ? "GenEval2" : "PRISM-Bench";
    return (ri ? `<div class="row-gap"></div>` : "") + `<div class="rowlab"><b>${bench}</b>${ptxt}</div>` + row.cells.map((c) => {
      const m = short(c.label);
      return `<div class="cell"><img src="${webp("assets/" + c.img)}" alt="${esc(m)}: ${esc(p.slice(0, 80))}" loading="lazy" decoding="async"><span class="m${m === "IPR" ? " ipr" : ""}">${m}</span><span class="sc">${scoreOf(row, c)}</span></div>`;
    }).join("");
  }).join("");

  // Cost
  $("#cost-table").innerHTML = `<thead><tr><th>Reward</th><th>Input tokens</th><th>Reasoning tokens</th><th>Seconds</th><th>US$</th></tr></thead><tbody>` +
    P.cost.map((r) => `<tr><td style="color:${TXT(r.reward)};font-weight:600">${r.reward}</td><td>${fmt(r.inTok, "int")}</td><td${r.reward === "IPR" ? ' style="color:var(--both);font-weight:700"' : ""}>${r.reasonTok}</td><td>${fmt(r.sec, "d2")}</td><td>${r.usd.toFixed(4)}</td></tr>`).join("") + "</tbody>";
}

/* ------------------------------------------------------------------ leaderboard */
// assets/data/leaderboard.json holds every row (one object per model), the metrics and the five benchmarks.
// Adding a model is a one-row edit there. Samples: assets/samples/index-v2.json (6 prompts per benchmark, the same for every model).
// One control (the benchmark) sets the ranking, the column order and which sample images are shown.

const slugOf = (s) => s.toLowerCase().replace(/[^a-z0-9.]+/g, "-").replace(/^-|-$/g, "");

async function initLeaderboard() {
  const [L, S] = await Promise.all([json("assets/data/leaderboard.json"), json("assets/samples/index-v2.json").catch(() => null)]);
  const byName = new Map(L.models.map((m) => [m.name, m]));
  const bySlug = new Map(L.models.map((m) => [slugOf(m.name), m]));
  const MET = new Map(L.metrics.map((m) => [m.key, m]));
  const BEN = L.benchmarks;
  const val = (m, k) => fmt(m[k], "d" + MET.get(k).d);
  $$("[data-lb]").forEach((e) => { const [n, k] = e.dataset.lb.split("|"); const m = byName.get(n); e.textContent = m ? val(m, k) : "–"; });

  const phone = matchMedia("(max-width: 639px)");
  // The phone chip row sticks right under the top bar: its offset is the measured height of the bar.
  const tb = $("#topbar");
  const setTb = () => document.documentElement.style.setProperty("--tb-h", (tb ? Math.ceil(tb.getBoundingClientRect().height) : 0) + "px");
  if (tb) new ResizeObserver(setTb).observe(tb);
  setTb();
  const st = { b: BEN[0].key, sort: null, filter: "all", open: false, expanded: null, cmp: [], v: "table" };
  const bench = () => BEN.find((x) => x.key === st.b);
  const mainKey = () => bench().main;
  const sortKey = () => st.sort || mainKey();
  const benchMetrics = (b) => L.metrics.filter((m) => m.bench === b.label);

  // Samples of one model for one benchmark: { cases, items } or { missing }.
  const samples = (m, b = st.b) => {
    const cases = S && S.benchmarks[b] ? S.benchmarks[b].cases : [];
    const e = S && S.models[m.name] && S.models[m.name].benchmarks[b];
    if (!e || e.missing || !e.items) return { cases, missing: true };
    return { cases, items: e.items };
  };
  const hasImgs = (m, b = st.b) => !samples(m, b).missing;
  // Rows that are not a single model (the teacher mix) never get samples, so they get no "coming soon" tag.
  const planned = (m) => !!(S && S.models[m.name]);
  // Verdict under an image: only verdicts read directly from the score file. GenEval2 stores soft scores per item,
  // and turning them into pass/fail needs a threshold the benchmark does not define, so GenEval2 shows none.
  const vd = (it) => (st.b === "geneval2" ? null : it.verdict || null);

  // ---------------------------------------------------------------- filtering and ranking
  const GROUP_OF = { image: "image", small: "llm", frontier: "llm", teacher: "llm", ours: "ours" };
  const GROUP_TAG = Object.fromEntries(L.groups);
  const shown = () => L.models.filter((m) => (st.filter === "all" || GROUP_OF[m.group] === st.filter) && (!st.open || m.open));
  const ranked = () => {
    const k = sortKey(), rows = shown();
    if (st.sort === "paper") return rows;
    return rows.slice().sort((a, b) => (b[k] ?? -1) - (a[k] ?? -1));
  };
  const rankFn = (rows) => {
    const k = st.sort === "paper" || !st.sort ? mainKey() : st.sort;
    const vals = rows.map((r) => r[k]).filter((v) => typeof v === "number").sort((a, b) => b - a);
    return (m) => (typeof m[k] === "number" ? vals.indexOf(m[k]) + 1 : null);
  };
  // Colour says the model type: image models (warm), LLMs (cool), ours (the reward colour of a GRPO row; neutral for base and SFT).
  const rewardOf = (m) => (m.name.match(/GRPO (IR|PR|IPR|avgR)$/) || [])[1];
  // Short names for the table and phone rows: "Pictor-27B" = Qwen3.8-27B + SFT + GRPO IPR, "Pictor-27B-IR" = + GRPO IR.
  // The full name stays in tooltips, labels for screen readers, the viewer, compare and the hash.
  const abbr = (m) => {
    const x = m.name.match(/^Qwen3\.\d+-(\d+B)( \+ SFT)?(?: \+ GRPO (IR|PR|IPR|avgR))?$/);
    // Our trained models carry the Pictor names of the Hugging Face repos (IPR is the plain name); base models stay Qwen.
    if (x && x[2]) return `Pictor-${x[1]}${x[3] === "IPR" ? "" : "-" + (x[3] || "SFT")}`;
    return x ? `Qwen-${x[1]}` : m.name.replace(/([ -])Flash$/, "$1F");
  };
  // ponytail: image models are marked by a small picture symbol before the name, not by colour.
  const IMG_MARK = '<svg class="im-mark" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>';
  const mark = (m) => (m.group === "image" ? IMG_MARK : "");
  const nameHTML = (m, label, cls) => label === m.name ? `<span class="${cls}">${mark(m)}${esc(label)}</span>`
    : `<span class="${cls}" title="${esc(m.name)}">${mark(m)}<span aria-hidden="true">${esc(label)}</span><span class="visually-hidden">${esc(m.name)}</span></span>`;
  // ponytail: one bar colour, like real leaderboards; only the IPR model stands out.
  const barColor = (m) => (rewardOf(m) === "IPR" ? "var(--both)" : "var(--fam-llm)");
  const TYPE = { image: ["Image model", "image"], frontier: ["Frontier LLM", "llm"], small: ["Small LLM", "llm"], teacher: ["Teacher", "llm"], ours: ["Ours", "ours"] };
  // Quiet labels: plain muted text after the name; ours is shown by the left bar, not a label.
  const typePill = (m) => (m.group === "ours" ? `<span class="ttext">${esc(/ \+ /.test(m.name) ? m.name.replace(/^\S+ \+ /, "") : m.name + " base")}</span>` : `<span class="ttext">${TYPE[m.group][0].replace(/^(Image model|Teacher)$/, (x) => x.toLowerCase()).replace(/ LLM$/, " LLM").replace(/^Frontier/, "frontier").replace(/^Small/, "small")}</span>`);
  const openPill = (m) => (m.open ? '<span class="ttext">open weights</span>' : "");
  const rankCell = (r) => (r && r <= 3 ? `<b class="rk-top">${r}</b>` : (r ?? "–"));
  const oursCls = (m) => (m.group !== "ours" ? "" : " ours" + (rewardOf(m) ? " r-" + rewardOf(m) : ""));

  // ---------------------------------------------------------------- sample panel (shared by table row and card)
  const sampleFigs = (m, cls) => {
    const s = samples(m);
    return s.cases.map((c, i) => {
      const it = s.items[c.case_id] || { status: "missing" };
      const cap = `<figcaption>${esc(c.prompt.length > 120 ? c.prompt.slice(0, 114).replace(/\s+\S*$/, "") + "…" : c.prompt)}` +
        `${vd(it) ? `<span class="smp-v">${esc(vd(it))}</span>` : ""}</figcaption>`;
      if (!it.img) return `<figure class="${cls}"><div class="smp-miss">${it.status === "failed" ? "No image: the render failed" : "No image"}</div>${cap}</figure>`;
      return `<figure class="${cls}"><button type="button" class="smp-btn" data-m="${esc(m.name)}" data-case="${c.case_id}" aria-label="Enlarge image ${i + 1}${it.js ? " and read its program" : ""}">` +
        `<img src="${ver("assets/" + it.img)}" alt="${esc(m.name)}: ${esc(c.prompt.slice(0, 80))}" width="384" height="384" loading="lazy" decoding="async"></button>${cap}</figure>`;
    }).join("");
  };
  const IMG_ICON = '<svg class="vi-ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="M21 15l-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/></svg>';
  const tiny = (m) => {
    const s = samples(m);
    return s.cases.filter((c) => s.items[c.case_id] && s.items[c.case_id].img).slice(0, 3)
      .map((c) => `<img src="${ver("assets/" + s.items[c.case_id].img)}" alt="" width="30" height="30" loading="lazy" decoding="async">`).join("");
  };
  const viewBtn = (m, open, cls) => `<button type="button" class="${cls}" data-view="${esc(m.name)}" aria-expanded="${open}" title="${open ? "Hide images" : "View images"}">` +
    `<span class="vi-th" aria-hidden="true">${tiny(m)}</span>${IMG_ICON}<span>${open ? "Hide images" : "View images"}</span></button>`;
  const SHORT_B = { geneval2: "GE2", prism: "PRISM", genolympiad: "GenO", dpg: "DPG", wise: "WISE" };
  // Phone: the six images as a grid of square thumbnails; each opens the viewer.
  const thumbs = (m) => {
    const s = samples(m);
    return s.cases.map((c, i) => {
      const it = s.items[c.case_id] || {};
      if (!it.img) return `<div class="tg-miss">${it.status === "failed" ? "No image: the render failed" : "No image"}</div>`;
      return `<button type="button" class="tg" data-vm="${esc(m.name)}" data-case="${c.case_id}" aria-label="Image ${i + 1} of ${s.cases.length}: open full size">` +
        `<img src="${ver("assets/" + it.img)}" alt="" width="384" height="384" loading="lazy" decoding="async"></button>`;
    }).join("");
  };
  const viewer = $("#viewer");
  let vState = null, vReturn = null;
  const vShow = () => {
    const { m, list, i } = vState, c = list[i], it = samples(m).items[c.case_id];
    $("#vw-img").src = ver("assets/" + it.img); $("#vw-img").alt = c.prompt;
    $("#vw-model").textContent = `${m.name}, ${bench().label}`;
    $("#vw-n").textContent = `${i + 1} / ${list.length}`;
    $("#vw-p").textContent = c.prompt;
    $("#vw-v").textContent = vd(it) ? vd(it) : "";
    $("#vw-prog").hidden = !it.js;
    $("#vw-prev").disabled = i === 0; $("#vw-next").disabled = i === list.length - 1;
  };
  const openViewer = (name, caseId, from) => {
    const m = byName.get(name), s = samples(m);
    const list = s.cases.filter((c) => s.items[c.case_id] && s.items[c.case_id].img);
    vState = { m, list, i: Math.max(0, list.findIndex((c) => c.case_id === caseId)) };
    vReturn = from || null;
    vShow();
    viewer.showModal();
  };
  $("#vw-prev").addEventListener("click", () => { if (vState.i > 0) { vState.i--; vShow(); } });
  $("#vw-next").addEventListener("click", () => { if (vState.i < vState.list.length - 1) { vState.i++; vShow(); } });
  $("#vw-close").addEventListener("click", () => viewer.close());
  viewer.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") $("#vw-prev").click(); if (e.key === "ArrowRight") $("#vw-next").click(); });
  viewer.addEventListener("close", () => { if (vReturn && document.contains(vReturn)) vReturn.focus(); });
  $("#vw-prog").addEventListener("click", () => {
    const { m, list, i } = vState; const c = list[i]; viewer.close(); openSample(m.name, c.case_id);
  });
  const openSample = (name, caseId) => {
    const m = byName.get(name), s = samples(m), it = s.items[caseId], c = s.cases.find((x) => x.case_id === caseId);
    openProgram({ title: `${m.name}, ${bench().label}`, prompt: c.prompt, img: ver("assets/" + it.img), js: it.js ? "assets/" + it.js : null,
      foot: vd(it) ? `Benchmark verdict: ${vd(it)}.` : (it.js ? "First program for this prompt, as scored in the table." : "") });
  };

  // ---------------------------------------------------------------- desktop table
  const tbl = $("#lbt"), wrap = $("#lb-wrap");
  const drawTable = () => {
    const b = bench(), first = benchMetrics(b), others = BEN.filter((x) => x !== b).map((x) => MET.get(x.main));
    const cols = [...first, ...others];
    const rows = ranked(), rk = rankFn(rows), k = sortKey();
    const maxMain = Math.max(...rows.map((r) => r[mainKey()]).filter((v) => typeof v === "number"), 1e-9);
    const best = {}, colMin = {};
    cols.forEach((c) => { const vs = rows.map((r) => r[c.key]).filter((v) => typeof v === "number"); best[c.key] = Math.max(...vs); colMin[c.key] = Math.min(...vs); });
    const ncol = cols.length + 3;
    const th = (c) => `<th scope="col" class="mcol${c.bench === b.label ? " inb" : ""}${c.key === mainKey() ? " main" : ""}${c.valid ? " valid" : ""}" aria-sort="${k === c.key && st.sort !== "paper" ? "descending" : "none"}">` +
      `<button type="button" data-sort="${c.key}" title="Sort by ${esc(c.title)}"><span class="hb">${esc(c.bench)}</span><span class="hl">${esc(c.label)}</span></button></th>`;
    let html = `<thead><tr><th scope="col" class="nm"><span class="cmp-h" title="Tick up to three models to compare">Cmp.</span><button type="button" data-sort="paper" title="Paper order, grouped">Model</button></th>` +
      `<th scope="col" class="rk">Rank</th><th scope="col" class="imgc">Images</th>${cols.map(th).join("")}</tr></thead><tbody>`;
    const row = (m) => {
      const has = hasImgs(m), isOpen = has && st.expanded === m.name;
      const label = abbr(m); // ponytail: Pictor names in every sort order
      // ponytail: the Hugging Face link is a small arrow inside the name line, so the recipe line stays short.
      const hf = m.link ? `<a class="hf-arrow" href="${esc(m.link)}" title="Download from Hugging Face" aria-label="${esc(label)} on Hugging Face"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"/></svg></a>` : "";
      const name = nameHTML(m, label, `nm-t${st.sort === "paper" && m.indent ? " ind" + m.indent : ""}`).replace(/<\/span>$/, hf + "</span>") +
        typePill(m) + openPill(m);
      const cells = cols.map((c) => {
        const v = m[c.key], isBest = typeof v === "number" && v === best[c.key];
        const bar = c.key === mainKey() && typeof v === "number" ? `<span class="sbar" style="width:${(100 * v) / maxMain}%;background:${barColor(m)}"></span>` : "";
        const lo = colMin[c.key], hi = best[c.key];
        const heat = c.key !== mainKey() && typeof v === "number" && hi > lo ? ` style="--h:${Math.round((18 * (v - lo)) / (hi - lo))}%"` : "";
        return `<td class="mcol${c.bench === b.label ? " inb" : ""}${c.key === mainKey() ? " main" : ""}${c.valid ? " valid" : ""}${isBest ? " best" : ""}${heat ? " heat" : ""}"${heat}>` +
          `<span class="cv">${val(m, c.key)}</span>${bar}${isBest ? '<span class="visually-hidden"> (best shown)</span>' : ""}</td>`;
      }).join("");
      const ck = st.cmp.includes(m.name);
      const attrs = has ? ` tabindex="0" aria-expanded="${isOpen}" aria-label="${esc(m.name)}: show ${esc(b.label)} images"` : "";
      let out = `<tr class="${oursCls(m)}${has ? " has" : ""}${isOpen ? " open" : ""}" data-m="${esc(m.name)}"${attrs}>` +
        `<th scope="row" class="nm"><label class="cmpc" title="Add to compare"><input type="checkbox" class="cmp-ck" data-m="${esc(m.name)}" aria-label="Compare ${esc(m.name)}"${ck ? " checked" : ""}${has ? "" : " disabled"}></label>${name}</th><td class="rk">${rankCell(rk(m))}</td><td class="imgc">${has ? viewBtn(m, isOpen, "vi-btn") : planned(m) ? '<span class="nm-none" title="Samples coming soon">soon</span>' : ""}</td>${cells}</tr>`;
      if (isOpen) out += `<tr class="srow"><td colspan="${ncol}"><div class="samples"><p class="smp-h"><b>${esc(m.name)}</b>, ${esc(b.label)}: the first image for six prompts.</p><div class="smp-grid">${sampleFigs(m, "smp")}</div></div></td></tr>`;
      return out;
    };
    if (st.sort === "paper") {
      L.groups.forEach(([g, gname]) => {
        const rs = rows.filter((m) => m.group === g);
        if (rs.length) html += `<tr class="grp"><th scope="rowgroup" colspan="${ncol}"><span>${esc(gname)}</span></th></tr>` + rs.map(row).join("");
      });
    } else html += rows.map(row).join("");
    tbl.innerHTML = html + "</tbody>";
    tbl.classList.toggle("anim", !!st.animate);
    tbl.style.setProperty("--wrapw", wrap.clientWidth + "px");
    if (st.animate || !st.drawnOnce) { wrap.scrollLeft = 0; st.drawnOnce = true; }
  };

  // ---------------------------------------------------------------- phone cards
  const cards = $("#lb-cards");
  const drawCards = () => {
    const b = bench(), rows = ranked(), rk = rankFn(rows), mk = mainKey();
    const maxMain = Math.max(...rows.map((r) => r[mk]).filter((v) => typeof v === "number"), 1e-9);
    // Phone: one compact row per model (rank, name, type, selected score and bar). Tapping a row opens it in place:
    // the main score on all five benchmarks (each switches the benchmark), the selected benchmark's metrics and a strip of its images.
    const card = (m) => {
      const has = hasImgs(m), isOpen = st.expanded === m.name, v = m[mk];
      const tag = `<span class="cd-tag">${typePill(m)}${openPill(m)}</span>`;
      let body = "";
      if (isOpen) {
        const mini = `<div class="cd-mini" role="group" aria-label="Main score on each benchmark">` + BEN.map((x) => {
          const mm = MET.get(x.main);
          return `<button type="button" class="mini${x.key === st.b ? " cur" : ""}" data-b="${x.key}" aria-pressed="${x.key === st.b}" aria-label="${esc(x.label)} ${esc(mm.title)} ${val(m, x.main)}">` +
            `<span class="mi-l">${SHORT_B[x.key]}</span><span class="mi-v">${val(m, x.main)}</span></button>`;
        }).join("") + `</div>`;
        const sub = `<p class="cd-sub"><b>${esc(b.label)}</b>` + benchMetrics(b).map((c) => ` <span>${esc(c.label)} ${val(m, c.key)}</span>`).join("") + `</p>`;
        const imgs = has ? `<div class="tstrip" role="group" aria-label="${esc(b.label)} images">${thumbs(m)}</div><p class="tg-hint">Tap an image for the prompt and full size. Swipe for more.</p>` +
          `<label class="cd-cmp"><input type="checkbox" class="cmp-ck" data-m="${esc(m.name)}"${st.cmp.includes(m.name) ? " checked" : ""}> Compare</label>`
          : `<p class="cd-none">${planned(m) ? `${esc(b.label)} samples coming soon.` : "No sample images for this row."}</p>`;
        body = `<div class="cd-body">${mini}${sub}${imgs}${m.link ? `<p class="cd-link"><a class="mlink" href="${esc(m.link)}">Model on Hugging Face</a></p>` : ""}</div>`;
      }
      return `<li class="cd${oursCls(m)}${isOpen ? " open" : ""}"><button type="button" class="cd-head" data-m="${esc(m.name)}" aria-expanded="${isOpen}">` +
        `<span class="cd-rk">${rankCell(rk(m))}</span><span class="cd-mid">${nameHTML(m, abbr(m), "cd-name")}` +
        `${tag}<span class="cd-bar"><span style="width:${typeof v === "number" ? (100 * v) / maxMain : 0}%;background:${barColor(m)}"></span></span></span>` +
        `<span class="cd-v">${val(m, mk)}</span><span class="chev" aria-hidden="true"></span></button>${body}</li>`;
    };
    let html = "";
    if (st.sort === "paper") {
      L.groups.forEach(([g, gname]) => {
        const rs = rows.filter((m) => m.group === g);
        if (rs.length) html += `<li class="cd-grp">${esc(gname)}</li>` + rs.map(card).join("");
      });
    } else html = rows.map(card).join("");
    cards.innerHTML = html;
    cards.classList.toggle("anim", !!st.animate);
  };

  // ---------------------------------------------------------------- gallery view: one strip of six images per model
  const gal = $("#lb-gallery");
  let onCheckRef = () => {};
  const drawGallery = () => {
    const b = bench(), rows = ranked(), rk = rankFn(rows), mk = mainKey();
    const withImgs = rows.filter((m) => hasImgs(m)), soon = rows.filter((m) => !hasImgs(m) && planned(m));
    const cases = (S && S.benchmarks[st.b] ? S.benchmarks[st.b].cases : []);
    const cell = (m, c) => {
      const it = samples(m).items[c.case_id] || {};
      if (!it.img) return `<figure class="g-cell"><div class="smp-miss">${it.status === "failed" ? "No image: the render failed" : "No image"}</div>${phone.matches ? `<figcaption>${esc(c.prompt)}</figcaption>` : ""}</figure>`;
      return `<figure class="g-cell"><button type="button" class="smp-btn" data-m="${esc(m.name)}" data-case="${c.case_id}" aria-label="Enlarge: ${esc(m.name)}, ${esc(c.prompt.slice(0, 60))}">` +
        `<img src="${ver("assets/" + it.img)}" alt="" width="384" height="384" loading="lazy" decoding="async"></button>${phone.matches ? `<figcaption>${esc(c.prompt)}</figcaption>` : ""}</figure>`;
    };
    const meta = (m) => `<div class="g-meta"><span class="g-rk">${rankCell(rk(m))}</span><span class="g-nm"><b>${esc(m.name)}</b>${typePill(m)}${openPill(m)}</span>` +
      `<span class="g-v">${val(m, mk)}</span><label class="g-cmp"><input type="checkbox" class="cmp-ck" data-m="${esc(m.name)}"${st.cmp.includes(m.name) ? " checked" : ""}> Compare</label></div>`;
    let html = "";
    if (phone.matches) {
      html = withImgs.map((m) => `<section class="g-card${oursCls(m)}">${meta(m)}<div class="tgrid">${thumbs(m)}</div></section>`).join("") +
        `<p class="tg-hint">Tap an image for the prompt and full size.</p>`;
    } else {
      html = `<div class="g-head"><span></span>${cases.map((c, i) => `<span class="g-p" title="${esc(c.prompt)}" tabindex="0">${i + 1}. ${esc(c.prompt)}</span>`).join("")}</div>` +
        withImgs.map((m) => `<div class="g-row${oursCls(m)}">${meta(m)}${cases.map((c) => cell(m, c)).join("")}</div>`).join("");
    }
    if (soon.length) html += `<p class="g-soon"><b>Samples coming soon:</b> ${soon.map((m) => esc(m.name)).join(", ")}.</p>`;
    gal.innerHTML = html;
    $$(".g-swipe", gal).forEach((sw) => sw.addEventListener("scroll", () => {
      const i = Math.round(sw.scrollLeft / (sw.firstElementChild.getBoundingClientRect().width + 12));
      sw.nextElementSibling.textContent = `${Math.min(i + 1, +sw.dataset.n)} / ${sw.dataset.n}`;
    }, { passive: true }));
  };
  gal.addEventListener("click", (e) => {
    const t = e.target.closest(".tg"); if (t) { openViewer(t.dataset.vm, t.dataset.case, t); return; }
    const sb = e.target.closest(".smp-btn"); if (sb) openSample(sb.dataset.m, sb.dataset.case);
  });
  gal.addEventListener("change", (e) => onCheckRef(e));

  // ---------------------------------------------------------------- controls
  $("#lb-bench").innerHTML = BEN.map((x) => `<button type="button" class="chip-btn" data-b="${x.key}" aria-pressed="false" aria-label="${esc(x.label)}"><span class="bt-f">${esc(x.label)}</span><span class="bt-s">${SHORT_B[x.key]}</span></button>`).join("");
  const bsheet = $("#bench-sheet");
  $("#bench-list").innerHTML = BEN.map((x) => `<li><button type="button" class="bs-row" data-b="${x.key}" aria-pressed="false"><span>${esc(x.label)}</span><span class="bs-m">${esc(MET.get(x.main).title)}</span></button></li>`).join("");
  $("#lb-bench-btn").addEventListener("click", () => bsheet.showModal());
  $("#bench-close").addEventListener("click", () => bsheet.close());
  bsheet.addEventListener("click", (e) => {
    if (e.target === bsheet) { bsheet.close(); return; }
    const x = e.target.closest("[data-b]"); if (!x) return;
    st.touched = true; st.b = x.dataset.b; st.sort = null; st.animate = true; draw(); st.animate = false; bsheet.close();
  });
  const cmpMax = () => (phone.matches ? 2 : 3);
  const draw = () => {
    const om = st.expanded && byName.get(st.expanded);
    $$("#lb-bench button").forEach((x) => {
      x.setAttribute("aria-pressed", String(x.dataset.b === st.b));
      const off = !phone.matches && om && x.dataset.b !== st.b && !hasImgs(om, x.dataset.b);
      x.disabled = !!off;
      x.title = off ? `Samples coming soon for ${om.name}` : "";
    });
    $$("button[data-f]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.f === st.filter)));
    $("#lb-bench-btn").innerHTML = `<span class="bb-t"><span class="bb-l">Benchmark</span><b>${esc(bench().label)}</b></span><span class="bb-c" aria-hidden="true">▾</span>`;
    $$("#bench-list [data-b]").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.b === st.b)));
    $$("[data-open]").forEach((x) => { x.checked = st.open; });
    const filtered = st.filter !== "all" || st.open;
    const by = st.sort && st.sort !== "paper" ? MET.get(st.sort).title : MET.get(mainKey()).title;
    $("#lb-hint").textContent = `${st.sort === "paper" ? "Paper order. Rank" : "Ranked"} by ${by}${filtered ? ", rank among shown models" : ""}. ${shown().length} of ${L.models.length} models.`;
    const nf = (st.filter !== "all" ? 1 : 0) + (st.open ? 1 : 0);
    $("#lb-filter-btn").textContent = nf ? `Filter (${nf})` : "Filter";
    $$("#lb-view button").forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.v === st.v)));
    $("#lb-root").dataset.view = st.v;
    if (st.v === "gallery") { tbl.innerHTML = ""; cards.innerHTML = ""; drawGallery(); }
    else { gal.innerHTML = ""; if (phone.matches) { tbl.innerHTML = ""; drawCards(); } else { cards.innerHTML = ""; drawTable(); } }
    st.cmp = st.cmp.filter((n) => hasImgs(byName.get(n))).slice(0, cmpMax());
    const cb = $("#cmp-btn");
    cb.hidden = st.cmp.length < 2;
    cb.textContent = `Compare (${st.cmp.length})`;
    $$(".cmp-ck").forEach((c) => { if (!c.checked && st.cmp.length >= cmpMax()) c.disabled = true; });
    writeHash();
  };
  const writeHash = () => {
    if (!st.touched) return;
    const q = new URLSearchParams();
    if (st.b !== BEN[0].key) q.set("b", st.b);
    if (st.expanded) q.set("m", slugOf(st.expanded));
    if (st.v === "gallery") q.set("v", "gallery");
    const h = "#leaderboard" + (q.toString() ? "?" + q : "");
    if (location.hash !== h) history.replaceState(null, "", h);
  };
  const readHash = () => {
    const h = location.hash;
    if (!h.startsWith("#leaderboard")) return false;
    const q = new URLSearchParams(h.split("?")[1] || "");
    if (BEN.some((x) => x.key === q.get("b"))) st.b = q.get("b");
    const m = bySlug.get(q.get("m") || "");
    if (m) st.expanded = m.name;
    st.v = q.get("v") === "gallery" ? "gallery" : "table";
    return true;
  };
  const scrollOpen = (block = "nearest") => requestAnimationFrame(() => {
    const el = phone.matches ? $(".cd.open", cards) : $("tr.open", tbl);
    if (el) el.scrollIntoView({ block, behavior: REDUCED || block !== "nearest" ? "instant" : "smooth" });
  });
  const toggle = (name) => {
    st.touched = true;
    st.expanded = st.expanded === name ? null : name;
    draw();
    const el = phone.matches ? $(`.cd-head[data-m="${CSS.escape(name)}"]`, cards) : $(`tr[data-m="${CSS.escape(name)}"]`, tbl);
    if (el) el.focus({ preventScroll: true });
    if (st.expanded) scrollOpen();
  };

  $("#lb-bench").addEventListener("click", (e) => { const x = e.target.closest("[data-b]"); if (!x) return; st.touched = true; st.b = x.dataset.b; st.sort = null; st.animate = true; draw(); st.animate = false; });
  $$("button[data-f]").forEach((x) => x.addEventListener("click", () => { st.touched = true; st.filter = x.dataset.f; draw(); }));
  $("#lb-view").addEventListener("click", (e) => { const x = e.target.closest("[data-v]"); if (!x) return; st.touched = true; st.v = x.dataset.v; draw(); });
  $$("[data-open]").forEach((x) => x.addEventListener("change", () => { st.touched = true; st.open = x.checked; draw(); }));
  const fs = $("#filter-sheet");
  $("#lb-filter-btn").addEventListener("click", () => fs.showModal());
  $("#filter-close").addEventListener("click", () => fs.close());
  fs.addEventListener("click", (e) => { if (e.target === fs) fs.close(); });

  onCheckRef = (e) => onCheck(e);
  const onCheck = (e) => {
    const c = e.target.closest(".cmp-ck"); if (!c) return false;
    const n = c.dataset.m;
    st.cmp = c.checked ? [...st.cmp.filter((x) => x !== n), n].slice(-cmpMax()) : st.cmp.filter((x) => x !== n);
    draw();
    return true;
  };
  tbl.addEventListener("change", onCheck);
  cards.addEventListener("change", onCheck);
  tbl.addEventListener("click", (e) => {
    const s = e.target.closest("[data-sort]");
    if (s) { st.touched = true; st.sort = s.dataset.sort === mainKey() ? null : s.dataset.sort; draw(); return; }
    const sb = e.target.closest(".smp-btn"); if (sb) { openSample(sb.dataset.m, sb.dataset.case); return; }
    if (e.target.closest(".cmpc, .samples, a")) return;
    const vb = e.target.closest("button[data-view]"); if (vb) { toggle(vb.dataset.view); return; }
    const tr = e.target.closest("tr.has"); if (tr) toggle(tr.dataset.m);
  });
  tbl.addEventListener("keydown", (e) => {
    if (e.key !== "Enter" && e.key !== " ") return;
    const tr = e.target.closest("tr.has"); if (!tr || e.target !== tr) return;
    e.preventDefault(); toggle(tr.dataset.m);
  });
  cards.addEventListener("click", (e) => {
    const t = e.target.closest(".tg"); if (t) { openViewer(t.dataset.vm, t.dataset.case, t); return; }
    const mb = e.target.closest(".mini[data-b]"); if (mb) { st.touched = true; st.b = mb.dataset.b; st.sort = null; st.animate = true; draw(); st.animate = false; return; }
    if (e.target.closest(".cd-cmp, a")) return;
    const h = e.target.closest(".cd-head"); if (h) toggle(h.dataset.m);
  });

  // ---------------------------------------------------------------- compare
  const cmpDlg = $("#cmp-dlg");
  $("#cmp-btn").addEventListener("click", () => {
    const ms = st.cmp.map((n) => byName.get(n)), b = bench();
    const cases = samples(ms[0]).cases;
    const cell = (m, c) => {
      const it = (samples(m).items || {})[c.case_id] || {};
      return it.img ? `<figure class="cmp-cell"><button type="button" class="smp-btn" data-m="${esc(m.name)}" data-case="${c.case_id}" aria-label="Enlarge: ${esc(m.name)}">` +
        `<img src="${ver("assets/" + it.img)}" alt="${esc(m.name)}: ${esc(c.prompt.slice(0, 60))}" width="384" height="384" loading="lazy" decoding="async"></button>` +
        `<figcaption>${esc(m.name)}${vd(it) ? `<span class="smp-v">${esc(vd(it))}</span>` : ""}</figcaption></figure>`
        : `<figure class="cmp-cell"><div class="smp-miss">${it.status === "failed" ? "No image: the render failed" : "No image"}</div><figcaption>${esc(m.name)}</figcaption></figure>`;
    };
    $("#cmp-title").textContent = `Compare on ${b.label}: ${ms.map((m) => m.name).join(", ")}`;
    if (phone.matches) {
      let ci = 0;
      const show = () => {
        const c = cases[ci];
        $("#cmp-body").innerHTML = `<div class="cmp-stack"><p class="cmp-p">${esc(c.prompt)}</p>${ms.map((m) => cell(m, c)).join("")}</div>` +
          `<div class="cmp-nav"><button type="button" class="nav-btn" data-cn="-1"${ci === 0 ? " disabled" : ""}>Previous</button>` +
          `<span aria-live="polite">${ci + 1} / ${cases.length}</span><button type="button" class="nav-btn" data-cn="1"${ci === cases.length - 1 ? " disabled" : ""}>Next</button></div>`;
      };
      show();
      $("#cmp-body").onclick = (e) => { const n = e.target.closest("[data-cn]"); if (n) { ci = Math.min(cases.length - 1, Math.max(0, ci + +n.dataset.cn)); show(); } };
    } else {
      $("#cmp-body").innerHTML = `<div class="cmp-grid" style="--n:${ms.length}"><div class="cmp-hd"></div>${ms.map((m) => `<div class="cmp-hd"><b>${esc(m.name)}</b><span>${esc(MET.get(b.main).title)} ${val(m, b.main)}</span></div>`).join("")}` +
        cases.map((c) => `<p class="cmp-p">${esc(c.prompt)}</p>${ms.map((m) => cell(m, c)).join("")}`).join("") + `</div>`;
    }
    cmpDlg.showModal();
  });
  $("#cmp-close").addEventListener("click", () => cmpDlg.close());
  cmpDlg.addEventListener("click", (e) => {
    if (e.target === cmpDlg) { cmpDlg.close(); return; }
    const sb = e.target.closest(".smp-btn"); if (sb) { cmpDlg.close(); openSample(sb.dataset.m, sb.dataset.case); }
  });

  // ---------------------------------------------------------------- start
  const fromHash = readHash();
  phone.addEventListener("change", draw);
  new ResizeObserver(() => tbl.style.setProperty("--wrapw", wrap.clientWidth + "px")).observe(wrap);
  draw();
  const d = new Date(L.updated + "T00:00:00");
  $("#lb-note").textContent = `Last updated: ${d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}. One sample per prompt; a prompt that yields no image scores 0. Valid: % of prompts that yield an image. Bold: best among shown models. The bar shows the selected score relative to the best shown. F = Flash.`;
  window.addEventListener("hashchange", () => { if (readHash()) { draw(); } });

  // One frontier LLM against the two image models, on three benchmark scores.
  const llm = byName.get("GPT-6 Astra"), ims = ["GPT-Image-2.5", "Qwen-Image-2.1"].map((n) => byName.get(n));
  const VS = ["geoStrict", "ge2gm", "prismS"];
  $("#vs").innerHTML = VS.map((k) => {
    const mt = MET.get(k);
    const rows = [llm, ...ims].map((m, i) => `<div class="vs-row${i ? "" : " llm"}"><span class="vs-name">${esc(m.name)}</span>` +
      `<span class="vs-track"><span class="vs-bar" style="width:${(100 * m[k]) / mt.max}%"></span></span><span class="vs-v">${val(m, k)}</span></div>`).join("");
    return `<div class="vs-panel"><p class="vs-h"><b>${esc(mt.title)}</b> <span>(0–${mt.max})</span></p>${rows}</div>`;
  }).join("");

  // Main result: SFT and the four GRPO models of Qwen3.8-27B on the 11 metrics of Tab. 2 that the paper counts (no Valid columns).
  const MAIN = [["Qwen3.8-27B + SFT", "SFT"], ...["IR", "PR", "avgR", "IPR"].map((r) => ["Qwen3.8-27B + SFT + GRPO " + r, r === "IPR" ? "IPR (Pictor-27B)" : r])];
  const MCOL = ["ge2gm", "ge2am", "prismA", "prismS", "geoStrict", "geoRel", "dpg", "wiseCons", "wiseReal", "wiseAesth", "wise"].map((k) => MET.get(k));
  const mrows = MAIN.map(([n, label]) => ({ label, m: byName.get(n) }));
  const best = MCOL.map((mt) => Math.max(...mrows.map((r) => r.m[mt.key])));
  const groups = [];
  MCOL.forEach((mt) => { const g = groups[groups.length - 1]; if (g && g.bench === mt.bench) g.n++; else groups.push({ bench: mt.bench, n: 1 }); });
  $("#main-table").innerHTML = `<thead><tr><th rowspan="2"><span class="sr">Model</span></th>${groups.map((g) => `<th colspan="${g.n}" class="mt-b">${esc(g.bench)}</th>`).join("")}</tr>` +
    `<tr>${MCOL.map((mt) => `<th>${esc(mt.label)}</th>`).join("")}</tr></thead><tbody>` +
    mrows.map(({ label, m }) => `<tr${label.startsWith("IPR") ? ' class="ipr"' : ""}><th scope="row">${label}</th>` +
      MCOL.map((mt, i) => { const v = val(m, mt.key); return `<td>${m[mt.key] === best[i] ? "<b>" + v + "</b>" : v}</td>`; }).join("") + `</tr>`).join("") + `</tbody>`;

  // Base, SFT, SFT + GRPO IPR and the teacher mix on GenEval2 GM.
  const LAD = [["Qwen3.8-27B", "Base"], ["Qwen3.8-27B + SFT", "+ SFT"], ["Qwen3.8-27B + SFT + GRPO IPR", "+ GRPO with IPR (Pictor-27B)"]];
  const mix = byName.get("Teacher mix").ge2gm;
  $("#ladder").innerHTML = `<div class="ld">` + LAD.map(([n, label], i) => {
    const v = byName.get(n).ge2gm;
    return `<div class="ld-row${i === 2 ? " top" : ""}"><span class="ld-name">${label}</span><span class="ld-track"><span class="ld-bar" style="width:${v}%"></span>` +
      `<span class="ld-mix" style="left:${mix}%" aria-hidden="true"></span></span><span class="ld-v">${fmt(v, "d1")}</span></div>`;
  }).join("") + `<p class="ld-key"><span class="ld-mixkey" aria-hidden="true"></span>teacher mix ${fmt(mix, "d1")}</p></div>`;

  // A visit to #leaderboard (with or without a view in the hash) lands on the section once layout has settled.
  // Once the visitor scrolls or interacts, the page stays where they put it (the hash keeps the leaderboard state).
  if (fromHash) {
    let at = null;
    const go = () => {
      if (userMoved || (at !== null && Math.abs(window.scrollY - at) > 2)) { userMoved = true; return; }
      $("#leaderboard").scrollIntoView({ block: "start", behavior: "instant" });
      if (st.expanded) scrollOpen("start");
      requestAnimationFrame(() => { at = window.scrollY; });
    };
    requestAnimationFrame(go);
    window.addEventListener("load", go, { once: true });
  }
}

/* ------------------------------------------------------------------ boot */

function boot() {
  // Each part runs on its own: if one throws (for example with a stale cached data.js), it logs the error
  // and the rest of the page still builds.
  const steps = [fillNumbers, initTheme, initDialog, initTop, initFigures, initContents, initMethod, initRelease,
    initHook, initTeaser, initEditor, initJoint, initHide, initTraining, initWhy, initHacking, initScale, initLeaderboard];
  steps.forEach((fn) => {
    try {
      const r = fn();
      if (r && typeof r.catch === "function") r.catch((e) => console.error(`${fn.name} failed:`, e));
    } catch (e) {
      console.error(`${fn.name} failed:`, e);
    }
  });
}
if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot); else boot();
