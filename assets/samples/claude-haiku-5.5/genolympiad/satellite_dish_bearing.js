async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const W = 512, H = 512;

  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", `0 0 ${W} ${H}`);
  stage.appendChild(svg);

  const el = (name, attrs = {}, parent = svg) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    parent.appendChild(e);
    return e;
  };

  // ---------- Defs ----------
  const defs = el("defs");

  const roofGrad = el("radialGradient", { id: "roofG", cx: "50%", cy: "45%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#9a9590" }, roofGrad);
  el("stop", { offset: "100%", "stop-color": "#6e6a66" }, roofGrad);

  const dishGrad = el("radialGradient", { id: "dishG", cx: "40%", cy: "35%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f5f7fa" }, dishGrad);
  el("stop", { offset: "60%", "stop-color": "#c9d0d8" }, dishGrad);
  el("stop", { offset: "100%", "stop-color": "#8d969f" }, dishGrad);

  const metalGrad = el("linearGradient", { id: "metalG", x1: "0", y1: "0", x2: "1", y2: "0" }, defs);
  el("stop", { offset: "0%", "stop-color": "#5d646c" }, metalGrad);
  el("stop", { offset: "50%", "stop-color": "#b8c0c8" }, metalGrad);
  el("stop", { offset: "100%", "stop-color": "#5d646c" }, metalGrad);

  const gravel = el("pattern", { id: "gravel", width: "6", height: "6", patternUnits: "userSpaceOnUse" }, defs);
  el("rect", { width: "6", height: "6", fill: "transparent" }, gravel);
  el("circle", { cx: "1.5", cy: "2", r: "0.8", fill: "#55514d", opacity: "0.5" }, gravel);
  el("circle", { cx: "4.5", cy: "4.5", r: "0.6", fill: "#d8d2c8", opacity: "0.4" }, gravel);

  const shadow = el("filter", { id: "soft", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feGaussianBlur", { stdDeviation: "6" }, shadow);

  // ---------- Background (sky/ground beyond parapet) ----------
  el("rect", { x: 0, y: 0, width: W, height: H, fill: "#bcd3e6" });

  // ---------- Roof ----------
  el("rect", { x: 30, y: 30, width: 452, height: 452, fill: "url(#roofG)" });
  el("rect", { x: 30, y: 30, width: 452, height: 452, fill: "url(#gravel)", opacity: "0.6" });

  // Parapet walls
  el("rect", { x: 26, y: 26, width: 460, height: 12, fill: "#b9b2a8" });
  el("rect", { x: 26, y: 474, width: 460, height: 12, fill: "#a39c92" });
  el("rect", { x: 26, y: 26, width: 12, height: 460, fill: "#aaa398" });
  el("rect", { x: 474, y: 26, width: 12, height: 460, fill: "#a39c92" });

  // Roof seams / panel lines
  for (let x = 110; x < 480; x += 120) {
    el("line", { x1: x, y1: 38, x2: x, y2: 474, stroke: "#5f5b56", "stroke-width": 1.2, opacity: 0.4 });
  }
  for (let y = 150; y < 474; y += 120) {
    el("line", { x1: 38, y1: y, x2: 474, y2: y, stroke: "#5f5b56", "stroke-width": 1.2, opacity: 0.4 });
  }

  // Chimney and vent (top-down footprints with shadows)
  el("rect", { x: 370, y: 330, width: 52, height: 52, fill: "#000", opacity: 0.25, filter: "url(#soft)", transform: "translate(6,6)" });
  el("rect", { x: 370, y: 330, width: 52, height: 52, fill: "#8c5a44" });
  el("rect", { x: 376, y: 336, width: 40, height: 40, fill: "#6b4333" });
  el("rect", { x: 88, y: 380, width: 40, height: 40, fill: "#000", opacity: 0.22, filter: "url(#soft)", transform: "translate(5,5)" });
  el("circle", { cx: 108, cy: 400, r: 18, fill: "#d7d9dc", stroke: "#8b9097", "stroke-width": 2 });
  el("circle", { cx: 108, cy: 400, r: 8, fill: "#6a7079" });

  // ---------- Satellite dish ----------
  const cx = 230, cy = 262;
  const dish = el("g", { transform: `translate(${cx},${cy})` });

  // Dish shadow on roof
  el("ellipse", { cx: 8, cy: 14, rx: 96, ry: 56, fill: "#000", opacity: 0.25, filter: "url(#soft)" }, dish);

  // Pedestal / mount base
  el("rect", { x: -22, y: 40, width: 44, height: 10, fill: "#7a8189", rx: 2 }, dish);
  el("rect", { x: -10, y: 10, width: 20, height: 34, fill: "url(#metalG)" }, dish);

  // Dish body (foreshortened: tilted toward the south / bottom of plan)
  el("ellipse", { cx: 0, cy: 0, rx: 92, ry: 54, fill: "url(#dishG)", stroke: "#6a727b", "stroke-width": 2 }, dish);
  el("ellipse", { cx: 0, cy: 0, rx: 92, ry: 54, fill: "none", stroke: "#4b535b", "stroke-width": 1, opacity: 0.6 }, dish);

  // Concentric mesh rings for realism
  [0.75, 0.5, 0.25].forEach(s => {
    el("ellipse", { cx: 0, cy: 0, rx: 92 * s, ry: 54 * s, fill: "none", stroke: "#8c959e", "stroke-width": 0.8, opacity: 0.6 }, dish);
  });

  // Feed arm and LNB (on the face side, toward the satellite)
  el("line", { x1: -60, y1: 0, x2: 0, y2: 44, stroke: "#59616a", "stroke-width": 3 }, dish);
  el("line", { x1: 60, y1: 0, x2: 0, y2: 44, stroke: "#59616a", "stroke-width": 3 }, dish);
  el("line", { x1: 0, y1: 0, x2: 0, y2: 52, stroke: "#4a525b", "stroke-width": 4 }, dish);
  el("rect", { x: -7, y: 50, width: 14, height: 10, fill: "#2f353c", rx: 2 }, dish);
  el("circle", { cx: 0, cy: 66, r: 4, fill: "#1d2227" }, dish);

  // ---------- Aim arrow (points toward equator = south) ----------
  const arrowColor = "#e8731c";
  el("line", { x1: cx, y1: cy + 80, x2: cx, y2: cy + 170, stroke: arrowColor, "stroke-width": 6, "stroke-linecap": "round" });
  el("polygon", {
    points: `${cx - 16},${cy + 164} ${cx + 16},${cy + 164} ${cx},${cy + 192}`,
    fill: arrowColor, stroke: "#8a3f08", "stroke-width": 1.5
  });

  // ---------- Compass rose (top-right) ----------
  const rx0 = 430, ry0 = 90, R = 44;
  const rose = el("g");
  el("circle", { cx: rx0, cy: ry0, r: R + 12, fill: "#fffef8", stroke: "#333", "stroke-width": 1.5, opacity: 0.95 }, rose);
  el("circle", { cx: rx0, cy: ry0, r: R, fill: "none", stroke: "#555", "stroke-width": 1 }, rose);

  const dirs = [
    { label: "N", ang: 0, main: true },
    { label: "NE", ang: 45 },
    { label: "E", ang: 90, main: true },
    { label: "SE", ang: 135 },
    { label: "S", ang: 180, main: true },
    { label: "SW", ang: 225 },
    { label: "W", ang: 270, main: true },
    { label: "NW", ang: 315 }
  ];

  dirs.forEach(d => {
    const a = (d.ang - 90) * Math.PI / 180;
    const len = d.main ? R * 0.55 : R * 0.35;
    const x1 = rx0 + Math.cos(a) * 6, y1 = ry0 + Math.sin(a) * 6;
    const x2 = rx0 + Math.cos(a) * len, y2 = ry0 + Math.sin(a) * len;
    el("line", { x1, y1, x2, y2, stroke: "#333", "stroke-width": d.main ? 2 : 1 }, rose);

    const tr = R + 4 + (d.main ? 0 : 0);
    const lx = rx0 + Math.cos(a) * (R + 18);
    const ly = ry0 + Math.sin(a) * (R + 18);
    const t = el("text", {
      x: lx, y: ly + 4,
      "text-anchor": "middle",
      "font-family": "Arial, sans-serif",
      "font-size": d.main ? 14 : 10,
      "font-weight": d.main ? "bold" : "normal",
      fill: d.label === "N" ? "#c0392b" : "#222"
    }, rose);
    t.textContent = d.label;
  });

  // North needle highlight
  el("polygon", {
    points: `${rx0},${ry0 - R * 0.55} ${rx0 - 5},${ry0} ${rx0 + 5},${ry0}`,
    fill: "#c0392b"
  }, rose);
  el("circle", { cx: rx0, cy: ry0, r: 3, fill: "#222" }, rose);

  return svg;
}