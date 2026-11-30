async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const size = 512;
  const cx = 256, cy = 268;
  const R = 175;          // outer ring radius
  const tickIn = 163;     // inner end of ticks
  const labelR = 196;     // cardinal label radius
  const wedgeTip = 158;   // wedge tip, just inside ticks
  const wedgeBase = 55;   // wedge base near centre

  const names = [
    "N","NbE","NNE","NEbN","NE","NEbE","ENE","EbN",
    "E","EbS","ESE","SEbE","SE","SEbS","SSE","SbE",
    "S","SbW","SSW","SWbS","SW","SWbW","WSW","WbS",
    "W","WbN","WNW","NWbW","NW","NWbN","NNW","NbW"
  ];

  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("width", size);
  svg.setAttribute("height", size);
  svg.setAttribute("viewBox", `0 0 ${size} ${size}`);
  svg.style.background = "#ffffff";
  svg.style.display = "block";

  const el = (tag, attrs = {}) => {
    const e = document.createElementNS(NS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  // helper: bearing (deg clockwise from north) -> point coords
  const pt = (deg, r) => {
    const t = deg * Math.PI / 180;
    return [cx + r * Math.sin(t), cy - r * Math.cos(t)];
  };

  // Title
  const title = el("text", {
    x: cx, y: 30, "text-anchor": "middle",
    "font-family": "Georgia, serif", "font-size": 20,
    "font-weight": "bold", fill: "#222"
  });
  title.textContent = "MARINER'S ROSE  -  name-to-point";
  svg.appendChild(title);

  // Outer ring
  svg.appendChild(el("circle", {
    cx, cy, r: R, fill: "none", stroke: "#333", "stroke-width": 2
  }));
  // Inner guide ring
  svg.appendChild(el("circle", {
    cx, cy, r: tickIn, fill: "none", stroke: "#999", "stroke-width": 1
  }));

  // Ticks at all 32 points
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const major = i % 8 === 0;
    const mid = i % 4 === 0;
    const inner = major ? tickIn - 12 : (mid ? tickIn - 8 : tickIn - 4);
    const [x1, y1] = pt(deg, R);
    const [x2, y2] = pt(deg, inner);
    svg.appendChild(el("line", {
      x1, y1, x2, y2,
      stroke: "#333",
      "stroke-width": major ? 2.5 : (mid ? 1.8 : 1)
    }));
  }

  // Principal cardinal labels
  const cardinals = [["N", 0], ["E", 90], ["S", 180], ["W", 270]];
  for (const [label, deg] of cardinals) {
    const [x, y] = pt(deg, labelR);
    const t = el("text", {
      x, y: y + 7, "text-anchor": "middle",
      "font-family": "Georgia, serif", "font-size": 24,
      "font-weight": "bold", fill: "#111"
    });
    t.textContent = label;
    svg.appendChild(t);
  }

  // Wedge builder: triangle from base near centre out to tip on ring
  const wedge = (pointName, color) => {
    const idx = names.indexOf(pointName);
    if (idx < 0) return;
    const deg = idx * 11.25;
    const halfW = 6; // half-width at base in px
    const [tx, ty] = pt(deg, wedgeTip);
    const [bx, by] = pt(deg, wedgeBase);
    const t = (deg) * Math.PI / 180;
    // perpendicular unit vector
    const px = Math.cos(t), py = Math.sin(t);
    const p1 = [bx + px * halfW, by + py * halfW];
    const p2 = [bx - px * halfW, by - py * halfW];
    const poly = el("polygon", {
      points: `${tx},${ty} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`,
      fill: color,
      stroke: color,
      "stroke-width": 1,
      "stroke-linejoin": "round"
    });
    svg.appendChild(poly);
  };

  wedge("SEbE", "#d62828"); // red
  wedge("SWbW", "#1d4ed8"); // blue
  wedge("NbE", "#2a9d3b");  // green

  // Centre hub
  svg.appendChild(el("circle", { cx, cy, r: 3, fill: "#333" }));

  stage.innerHTML = "";
  stage.appendChild(svg);
}