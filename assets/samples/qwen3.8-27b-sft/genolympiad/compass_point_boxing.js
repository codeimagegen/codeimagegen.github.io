async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#faf9f5";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Mariner's Rose navigation diagram");
  svg.style.display = "block";
  svg.style.background = "#faf9f5";

  svg.innerHTML = `
    <defs>
      <filter id="shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.2"/>
        <feOffset dx="0" dy="1"/>
        <feComponentTransfer>
          <feFuncA type="linear" slope=".18"/>
        </feComponentTransfer>
        <feMerge>
          <feMergeNode/>
          <feMergeNode in="SourceGraphic"/>
        </feMerge>
      </filter>
    </defs>
    <rect width="512" height="512" fill="#faf9f5"/>
    <text x="256" y="31" text-anchor="middle"
      font-family="Georgia, Times New Roman, serif"
      font-size="17" font-weight="700" letter-spacing="1.6" fill="#17212a">
      MARINER&#8217;S ROSE  -  name-to-point
    </text>
    <line x1="127" y1="43" x2="385" y2="43" stroke="#c8c3b7" stroke-width="1"/>
    <g filter="url(#shadow)">
      <circle cx="256" cy="273" r="177" fill="#fffefa" stroke="#313b43" stroke-width="1.5"/>
      <circle cx="256" cy="273" r="158" fill="none" stroke="#92989a" stroke-width="1"/>
      <circle cx="256" cy="273" r="112" fill="none" stroke="#b9bec0" stroke-width=".8"/>
    </g>
    <g id="compass"></g>
    <circle cx="256" cy="273" r="5.2" fill="#1a252d" stroke="#fffefa" stroke-width="1"/>
  `;

  stage.appendChild(svg);

  const compass = svg.querySelector("#compass");
  const cx = 256, cy = 273;
  const names = [
    "N", "NbE", "NNE", "NEbN", "NE", "NEbE", "ENE", "EbN",
    "E", "EbS", "ESE", "SEbE", "SE", "SEbS", "SSE", "SbE",
    "S", "SbW", "SSW", "SWbS", "SW", "SWbW", "WSW", "WbS",
    "W", "WbN", "WNW", "NWbW", "NW", "NWbN", "NNW", "NbW"
  ];
  const wedges = {
    "NbE": "#d92b28",
    "SEbE": "#2568b5",
    "SWbW": "#39964e"
  };

  function polar(r, deg) {
    const a = (deg - 90) * Math.PI / 180;
    return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) };
  }

  function addLine(x1, y1, x2, y2, attrs = {}) {
    const el = document.createElementNS(svgNS, "line");
    el.setAttribute("x1", x1);
    el.setAttribute("y1", y1);
    el.setAttribute("x2", x2);
    el.setAttribute("y2", y2);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    compass.appendChild(el);
  }

  function addPath(d, attrs = {}) {
    const el = document.createElementNS(svgNS, "path");
    el.setAttribute("d", d);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    compass.appendChild(el);
  }

  function addText(x, y, text, attrs = {}) {
    const el = document.createElementNS(svgNS, "text");
    el.setAttribute("x", x);
    el.setAttribute("y", y);
    el.textContent = text;
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    compass.appendChild(el);
  }

  // Compass rose star points and spokes
  const outer = 155;
  const inner = 70;
  const long = [0, 45, 90, 135, 180, 225, 270, 315];
  const half = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5];

  for (const deg of long) {
    const tip = polar(outer, deg);
    const a = polar(inner, deg - 9);
    const b = polar(inner, deg + 9);
    addPath(
      `M ${tip.x} ${tip.y} L ${a.x} ${a.y} L ${cx} ${cy} L ${b.x} ${b.y} Z`,
      { fill: "#eef0ed", stroke: "#596269", "stroke-width": ".75" }
    );
    addLine(cx, cy, tip.x, tip.y, { stroke: "#778087", "stroke-width": ".55" });
  }

  for (const deg of half) {
    const tip = polar(140, deg);
    const a = polar(60, deg - 7);
    const b = polar(60, deg + 7);
    addPath(
      `M ${tip.x} ${tip.y} L ${a.x} ${a.y} L ${cx} ${cy} L ${b.x} ${b.y} Z`,
      { fill: "#fbfbf8", stroke: "#8b9295", "stroke-width": ".55" }
    );
    addLine(cx, cy, tip.x, tip.y, { stroke: "#a2a7a8", "stroke-width": ".42" });
  }

  // Wedges, behind labels and ticks
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const name = names[i];
    if (!wedges[name]) continue;
    const spread = 3.0;
    const p1 = polar(160, deg - spread);
    const p2 = polar(160, deg + spread);
    const p3 = polar(70, deg);
    addPath(
      `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y} Z`,
      { fill: wedges[name], stroke: "#202a31", "stroke-width": ".65" }
    );
  }

  // 32-point tick marks and labels
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const cardinal = i % 4 === 0;
    const ordinal = i % 4 === 2;
    const r1 = 166;
    const r2 = cardinal ? 182 : 176;
    const a = polar(r1, deg);
    const b = polar(r2, deg);
    addLine(a.x, a.y, b.x, b.y, {
      stroke: cardinal ? "#18232b" : "#5e676c",
      "stroke-width": cardinal ? "1.65" : "1"
    });

    const lr = cardinal ? 194 : 187;
    const p = polar(lr, deg);
    addText(p.x, p.y + 4, names[i], {
      "text-anchor": "middle",
      "font-family": cardinal ? "Georgia, Times New Roman, serif" : "Arial, sans-serif",
      "font-size": cardinal ? "17" : "9.2",
      "font-weight": cardinal ? "700" : "600",
      fill: cardinal ? "#15212a" : "#4c565c"
    });
  }

  // Degree marks on the inner ring for precision
  for (let deg = 0; deg < 360; deg += 5) {
    const major = deg % 45 === 0;
    const a = polar(major ? 118 : 114, deg);
    const b = polar(110, deg);
    addLine(a.x, a.y, b.x, b.y, {
      stroke: "#8c9293",
      "stroke-width": major ? ".85" : ".45"
    });
  }

  await new Promise(resolve => requestAnimationFrame(resolve));
}