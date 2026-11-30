async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const size = 512, cx = 256, cy = 266, R = 190;
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", size); svg.setAttribute("height", size);
  stage.appendChild(svg);

  const el = (t, attrs) => {
    const e = document.createElementNS(NS, t);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    svg.appendChild(e); return e;
  };
  const pt = (angDeg, r) => {
    const a = (angDeg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  };

  // Title
  const title = el("text", { x: cx, y: 34, "text-anchor": "middle",
    "font-family": "Georgia, serif", "font-size": 22, "font-weight": "bold",
    fill: "#222" });
  title.textContent = "MARINER'S ROSE \u2014 name-to-point";

  // Outer circles
  el("circle", { cx, cy, r: R, fill: "none", stroke: "#222", "stroke-width": 2 });
  el("circle", { cx, cy, r: R - 18, fill: "none", stroke: "#222", "stroke-width": 1 });

  const NAMES = ["N","NbE","NNE","NEbN","NE","NEbE","ENE","EbN","E","EbS","ESE","SEbE",
    "SE","SEbS","SSE","SbE","S","SbW","SSW","SWbS","SW","SWbW","WSW","WbS","W","WbN",
    "WNW","NWbW","NW","NWbN","NNW","NbW"];
  const PRINCIPALS = {0:"N",4:"NE",8:"E",12:"SE",16:"S",20:"SW",24:"W",28:"NW"};

  // 32 ticks
  for (let i = 0; i < 32; i++) {
    const ang = i * 11.25;
    const major = i % 4 === 0, half = i % 2 === 0;
    const [x1,y1] = pt(ang, R - 18);
    const [x2,y2] = pt(ang, R);
    el("line", { x1, y1, x2, y2, stroke: "#222",
      "stroke-width": major ? 2 : half ? 1.4 : 1 });
  }

  // Principal labels inside the tick ring
  for (const i in PRINCIPALS) {
    const ang = i * 11.25;
    const [x,y] = pt(ang, R - 32);
    const t = el("text", { x, y, "text-anchor": "middle",
      "dominant-baseline": "central", "font-family": "Georgia, serif",
      "font-size": 15, "font-weight": "bold", fill: "#222" });
    t.textContent = PRINCIPALS[i];
  }

  // Wedges at named points (SEbE=11, SWbW=21, NbE=1)
  const wedges = [ {i:11, c:"#d0021b"}, {i:21, c:"#1257d0"}, {i:1, c:"#0a8f2e"} ];
  for (const w of wedges) {
    const ang = w.i * 11.25;
    const half = 4.5; // half-angle in degrees
    const [tx,ty]   = pt(ang, R);            // tip at ring
    const [b1x,b1y] = pt(ang - half, R - 52); // base points
    const [b2x,b2y] = pt(ang + half, R - 52);
    el("polygon", { points: `${tx},${ty} ${b1x},${b1y} ${b2x},${b2y}`,
      fill: w.c, stroke: "none" });
  }
}