async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#ffffff";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("xmlns", svgNS);

  svg.innerHTML = `
    <rect width="512" height="512" fill="#fff"/>
    <text x="256" y="30" text-anchor="middle"
      font-family="Arial, Helvetica, sans-serif" font-size="17"
      font-weight="600" letter-spacing="2.2" fill="#181818">
      MARINER'S ROSE  -  name-to-point
    </text>
  `;

  const cx = 256, cy = 283, R = 187;

  const defs = document.createElementNS(svgNS, "defs");
  defs.innerHTML = `
    <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
      <feDropShadow dx="0" dy="1" stdDeviation="1.2" flood-color="#000" flood-opacity=".18"/>
    </filter>
  `;
  svg.appendChild(defs);

  function polar(r, angleDeg) {
    const a = angleDeg * Math.PI / 180;
    return { x: cx + Math.sin(a) * r, y: cy - Math.cos(a) * r };
  }

  function el(name, attrs) {
    const n = document.createElementNS(svgNS, name);
    for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, v);
    svg.appendChild(n);
    return n;
  }

  const names = [
    "N","NbE","NNE","NEbN","NE","NEbE","ENE","EbN",
    "E","EbS","ESE","SEbE","SE","SEbS","SSE","SbE",
    "S","SbW","SSW","SWbS","SW","SWbW","WSW","WbS",
    "W","WbN","WNW","NWbW","NW","NWbN","NNW","NbW"
  ];

  el("circle", { cx, cy, r: R + 11, fill: "none", stroke: "#202020", "stroke-width": 1.5 });
  el("circle", { cx, cy, r: R - 10, fill: "none", stroke: "#777", "stroke-width": .65 });

  for (let i = 0; i < 32; i++) {
    const a = i * 11.25;
    const p1 = polar(R + 4, a);
    const p2 = polar(R - (i % 8 === 0 ? 18 : 11), a);
    const major = i % 8 === 0;
    el("line", {
      x1: p1.x, y1: p1.y, x2: p2.x, y2: p2.y,
      stroke: major ? "#151515" : "#444",
      "stroke-width": major ? 1.8 : 1
    });

    const lp = polar(R + 26, a);
    const t = document.createElementNS(svgNS, "text");
    t.setAttribute("x", lp.x);
    t.setAttribute("y", lp.y);
    t.setAttribute("text-anchor", "middle");
    t.setAttribute("dominant-baseline", "middle");
    t.setAttribute("font-family", "Arial, Helvetica, sans-serif");
    t.setAttribute("font-size", i % 4 === 0 ? "15" : "9.3");
    t.setAttribute("font-weight", i % 4 === 0 ? "700" : "500");
    t.setAttribute("fill", "#202020");
    t.textContent = names[i];
    svg.appendChild(t);
  }

  function wedge(angle, color) {
    const tip = polar(R - 8, angle);
    const a1 = polar(62, angle - 2.65);
    const a2 = polar(62, angle + 2.65);
    el("polygon", {
      points: `${tip.x},${tip.y} ${a1.x},${a1.y} ${a2.x},${a2.y}`,
      fill: color,
      stroke: "#111",
      "stroke-width": .8,
      filter: "url(#softShadow)"
    });
  }

  // NbE = 1 point clockwise from North = 11.25°
  wedge(11.25, "#23a55b");
  // SEbE = 13 points clockwise from North = 146.25°
  wedge(146.25, "#e52d27");
  // SWbW = 22 points clockwise from North = 247.5°
  wedge(247.5, "#236bd2");

  // Center pin
  el("circle", { cx, cy, r: 4, fill: "#fff", stroke: "#222", "stroke-width": 1.2 });
  el("circle", { cx, cy, r: 1.2, fill: "#222" });

  stage.appendChild(svg);
}