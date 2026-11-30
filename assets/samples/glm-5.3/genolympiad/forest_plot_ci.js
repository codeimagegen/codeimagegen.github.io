async function render(stage) {
  const studies = [
    { name: "Aldana 2019",   est: 3.47, se: 0.62, w: 25 },
    { name: "Bellucci 2020", est: 1.92, se: 0.41, w: 30 },
    { name: "Csorba 2021",   est: 4.08, se: 0.87, w: 15 },
    { name: "Duarte 2023",   est: 2.61, se: 0.55, w: 30 },
  ];
  const round2 = v => Math.round((v + Number.EPSILON) * 100) / 100;
  const fmt = v => v.toFixed(2);
  studies.forEach(s => {
    s.lo = round2(s.est - 1.96 * s.se);
    s.hi = round2(s.est + 1.96 * s.se);
  });
  const pooled = round2(studies.reduce((a, s) => a + s.est * s.w, 0) / studies.reduce((a, s) => a + s.w, 0));

  const W = 512, H = 512;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", W); svg.setAttribute("height", H);
  svg.style.background = "#fff";
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  stage.appendChild(svg);
  const el = (t, a) => { const e = document.createElementNS(svgNS, t); for (const k in a) e.setAttribute(k, a[k]); svg.appendChild(e); return e; };

  // layout
  const labelX = 20, labelW = 130, wX = 155, wW = 60;
  const plotL = 225, plotR = 415, plotW = plotR - plotL;
  const textX = 425;
  const x = v => plotL + (v / 6) * plotW;

  const rowTop = 110, rowH = 55;
  const rows = studies.length + 1; // + pooled

  el("rect", { x: 0, y: 0, width: W, height: H, fill: "#ffffff" });

  // title
  const title = el("text", { x: W / 2, y: 42, "text-anchor": "middle",
    "font-family": "Helvetica, Arial, sans-serif", "font-size": 18, fill: "#111" });
  title.textContent = "Post-operative painkiller: pain-score reduction (points)";

  // headers
  const hdr = { "font-family": "Helvetica, Arial, sans-serif", "font-size": 12, fill: "#333", "font-weight": "bold" };
  let t = el("text", { x: labelX, y: 80, ...hdr }); t.textContent = "Study";
  t = el("text", { x: wX + 30, y: 80, "text-anchor": "middle", ...hdr }); t.textContent = "Weight";
  t = el("text", { x: (plotL + plotR) / 2, y: 80, "text-anchor": "middle", ...hdr }); t.textContent = "Mean difference (95% CI)";
  t = el("text", { x: textX, y: 80, ...hdr }); t.textContent = "Estimate [95% CI]";

  // rows
  studies.forEach((s, i) => {
    const cy = rowTop + i * rowH + rowH / 2;

    const lbl = el("text", { x: labelX, y: cy + 4, "font-family": "Helvetica, Arial, sans-serif", "font-size": 13, fill: "#111" });
    lbl.textContent = s.name;

    const wt = el("text", { x: wX + 30, y: cy + 4, "text-anchor": "middle", "font-family": "Helvetica, Arial, sans-serif", "font-size": 13, fill: "#111" });
    wt.textContent = s.w + "%";

    // CI line
    el("line", { x1: x(s.lo), y1: cy, x2: x(s.hi), y2: cy, stroke: "#222", "stroke-width": 1.5 });
    // caps
    el("line", { x1: x(s.lo), y1: cy - 5, x2: x(s.lo), y2: cy + 5, stroke: "#222", "stroke-width": 1.5 });
    el("line", { x1: x(s.hi), y1: cy - 5, x2: x(s.hi), y2: cy + 5, stroke: "#222", "stroke-width": 1.5 });

    // square marker (size scaled with weight)
    const size = 6 + (s.w / 30) * 6;
    el("rect", { x: x(s.est) - size / 2, y: cy - size / 2, width: size, height: size, fill: "#1a1a1a" });

    // text column
    const tx = el("text", { x: textX, y: cy + 4, "font-family": "Helvetica, Arial, sans-serif", "font-size": 13, fill: "#111" });
    tx.textContent = `${fmt(s.est)} [${fmt(s.lo)}, ${fmt(s.hi)}]`;
  });

  // pooled row
  const py = rowTop + 4 * rowH + 15;
  const lblP = el("text", { x: labelX, y: py + 4, "font-family": "Helvetica, Arial, sans-serif", "font-size": 13, fill: "#111", "font-weight": "bold" });
  lblP.textContent = "Pooled (fixed)";
  const txP = el("text", { x: textX, y: py + 4, "font-family": "Helvetica, Arial, sans-serif", "font-size": 13, fill: "#111", "font-weight": "bold" });
  txP.textContent = fmt(pooled);

  // diamond
  const cx = x(pooled), dh = 16, dw = 26;
  el("polygon", {
    points: `${cx - dw},${py} ${cx},${py - dh / 2} ${cx + dw},${py} ${cx},${py + dh / 2}`,
    fill: "#1a1a1a"
  });

  // axis at bottom
  const axY = py + 55;
  el("line", { x1: x(0), y1: axY, x2: x(6), y2: axY, stroke: "#333", "stroke-width": 1 });
  const tickStyle = { "font-family": "Helvetica, Arial, sans-serif", "font-size": 12, fill: "#333", "text-anchor": "middle" };
  for (let v = 0; v <= 6; v++) {
    el("line", { x1: x(v), y1: axY, x2: x(v), y2: axY + 5, stroke: "#333", "stroke-width": 1 });
    const tk = el("text", { x: x(v), y: axY + 20, ...tickStyle });
    tk.textContent = String(v);
  }

  // vertical guides at 0 and pooled (subtle)
  el("line", { x1: x(0), y1: rowTop - 10, x2: x(0), y2: axY, stroke: "#ccc", "stroke-width": 1, "stroke-dasharray": "4 4" });
  el("line", { x1: x(pooled), y1: rowTop - 10, x2: x(pooled), y2: axY, stroke: "#999", "stroke-width": 1, "stroke-dasharray": "4 4" });
}