async function render(stage) {
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.style.backgroundColor = "#f7f5f0"; // Clean plain nautical chart paper background
  svg.style.fontFamily = "'Georgia', 'Times New Roman', serif";

  // 1. Background
  const bg = document.createElementNS(ns, "rect");
  bg.setAttribute("width", "512");
  bg.setAttribute("height", "512");
  bg.setAttribute("fill", "#f7f5f0");
  svg.appendChild(bg);

  // 2. Title
  const title = document.createElementNS(ns, "text");
  title.setAttribute("x", "256");
  title.setAttribute("y", "34");
  title.setAttribute("text-anchor", "middle");
  title.setAttribute("dominant-baseline", "central");
  title.setAttribute("font-size", "17");
  title.setAttribute("font-weight", "bold");
  title.setAttribute("letter-spacing", "1.2");
  title.setAttribute("fill", "#1a1a1a");
  title.textContent = "MARINER'S ROSE  -  name-to-point";
  svg.appendChild(title);

  const cx = 256;
  const cy = 274;
  const R = 175; // Main compass ring radius

  // 3. Faint background reference spokes for all 32 points
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const rad = (deg * Math.PI) / 180;
    const sin = Math.sin(rad);
    const cos = Math.cos(rad);

    const line = document.createElementNS(ns, "line");
    line.setAttribute("x1", cx + 8 * sin);
    line.setAttribute("y1", cy - 8 * cos);
    line.setAttribute("x2", cx + (R - 18) * sin);
    line.setAttribute("y2", cy - (R - 18) * cos);

    if (i % 8 === 0) {
      line.setAttribute("stroke", "#b5b0a4");
      line.setAttribute("stroke-width", "1.2");
    } else if (i % 4 === 0) {
      line.setAttribute("stroke", "#ccc7bc");
      line.setAttribute("stroke-width", "0.9");
    } else {
      line.setAttribute("stroke", "#dfdcd4");
      line.setAttribute("stroke-width", "0.6");
      line.setAttribute("stroke-dasharray", "2,2");
    }
    svg.appendChild(line);
  }

  // 4. Outer and Inner Compass Rings
  const outerRing = document.createElementNS(ns, "circle");
  outerRing.setAttribute("cx", cx);
  outerRing.setAttribute("cy", cy);
  outerRing.setAttribute("r", R + 4);
  outerRing.setAttribute("fill", "none");
  outerRing.setAttribute("stroke", "#1a1a1a");
  outerRing.setAttribute("stroke-width", "1");
  svg.appendChild(outerRing);

  const mainRing = document.createElementNS(ns, "circle");
  mainRing.setAttribute("cx", cx);
  mainRing.setAttribute("cy", cy);
  mainRing.setAttribute("r", R);
  mainRing.setAttribute("fill", "none");
  mainRing.setAttribute("stroke", "#1a1a1a");
  mainRing.setAttribute("stroke-width", "2.2");
  svg.appendChild(mainRing);

  // 5. 32 Point Tick Marks
  for (let i = 0; i < 32; i++) {
    const deg = i * 11.25;
    const rad = (deg * Math.PI) / 180;
    const sin = Math.sin(rad);
    const cos = Math.cos(rad);

    let innerOffset = 8;
    let outerOffset = 4;
    let strokeW = 1.2;

    if (i % 8 === 0) {
      // Cardinal points (N, E, S, W)
      innerOffset = 18;
      outerOffset = 8;
      strokeW = 2.8;
    } else if (i % 4 === 0) {
      // Intercardinal points (NE, SE, SW, NW)
      innerOffset = 14;
      outerOffset = 6;
      strokeW = 2.0;
    } else if (i % 2 === 0) {
      // Half-winds (NNE, ENE, etc.)
      innerOffset = 11;
      outerOffset = 4;
      strokeW = 1.5;
    } else {
      // Quarter-winds / By-points (NbE, NEbN, etc.)
      innerOffset = 8;
      outerOffset = 4;
      strokeW = 1.1;
    }

    const tick = document.createElementNS(ns, "line");
    tick.setAttribute("x1", cx + (R - innerOffset) * sin);
    tick.setAttribute("y1", cy - (R - innerOffset) * cos);
    tick.setAttribute("x2", cx + (R + outerOffset) * sin);
    tick.setAttribute("y2", cy - (R + outerOffset) * cos);
    tick.setAttribute("stroke", "#1a1a1a");
    tick.setAttribute("stroke-width", strokeW);
    svg.appendChild(tick);
  }

  // 6. Principal Cardinal & Intercardinal Labels around the Rim
  const rimLabels = [
    { name: "N", index: 0, cardinal: true },
    { name: "NE", index: 4, cardinal: false },
    { name: "E", index: 8, cardinal: true },
    { name: "SE", index: 12, cardinal: false },
    { name: "S", index: 16, cardinal: true },
    { name: "SW", index: 20, cardinal: false },
    { name: "W", index: 24, cardinal: true },
    { name: "NW", index: 28, cardinal: false },
  ];

  rimLabels.forEach((lbl) => {
    const deg = lbl.index * 11.25;
    const rad = (deg * Math.PI) / 180;
    const dist = lbl.cardinal ? R + 28 : R + 23;
    const lx = cx + dist * Math.sin(rad);
    const ly = cy - dist * Math.cos(rad);

    const text = document.createElementNS(ns, "text");
    text.setAttribute("x", lx);
    text.setAttribute("y", ly);
    text.setAttribute("text-anchor", "middle");
    text.setAttribute("dominant-baseline", "central");
    text.setAttribute("font-size", lbl.cardinal ? "22" : "14");
    text.setAttribute("font-weight", "bold");
    text.setAttribute("fill", lbl.cardinal ? "#111111" : "#444444");
    text.textContent = lbl.name;
    svg.appendChild(text);
  });

  // 7. Three Solid Coloured Wedges at specified 32-point bearings
  // Standard 32-point boxing the compass clockwise from North (index 0):
  // 0: N
  // 1: NbE  (11.25 deg)  -> GREEN
  // ...
  // 8: E    (90 deg)
  // 9: EbS
  // 10: ESE
  // 11: SEbE (123.75 deg) -> RED
  // 12: SE
  // ...
  // 20: SW   (225 deg)
  // 21: SWbW (236.25 deg) -> BLUE
  const wedges = [
    { pointIndex: 1, color: "#1b8a3d", stroke: "#0d4a1f" },  // NbE  (11.25°)  - GREEN
    { pointIndex: 11, color: "#d62828", stroke: "#6e1111" }, // SEbE (123.75°) - RED
    { pointIndex: 21, color: "#1d5dec", stroke: "#0b2b7a" }, // SWbW (236.25°) - BLUE
  ];

  const baseHalfWidth = 11; // Half-width of the narrow triangle base near the center

  wedges.forEach((w) => {
    const deg = w.pointIndex * 11.25;
    const rad = (deg * Math.PI) / 180;
    const sin = Math.sin(rad);
    const cos = Math.cos(rad);

    // Tip sits right at the main compass ring
    const tipX = cx + R * sin;
    const tipY = cy - R * cos;

    // Perpendicular vector to (sin, -cos) is (cos, sin)
    const baseLeftX = cx - baseHalfWidth * cos;
    const baseLeftY = cy - baseHalfWidth * sin;
    const baseRightX = cx + baseHalfWidth * cos;
    const baseRightY = cy + baseHalfWidth * sin;

    const poly = document.createElementNS(ns, "polygon");
    poly.setAttribute(
      "points",
      `${tipX.toFixed(2)},${tipY.toFixed(2)} ${baseLeftX.toFixed(2)},${baseLeftY.toFixed(2)} ${baseRightX.toFixed(2)},${baseRightY.toFixed(2)}`
    );
    poly.setAttribute("fill", w.color);
    poly.setAttribute("stroke", w.stroke);
    poly.setAttribute("stroke-width", "1.2");
    poly.setAttribute("stroke-linejoin", "round");
    svg.appendChild(poly);
  });

  // 8. Center Pivot Boss (drawn cleanly over wedge bases)
  const centerHubOuter = document.createElementNS(ns, "circle");
  centerHubOuter.setAttribute("cx", cx);
  centerHubOuter.setAttribute("cy", cy);
  centerHubOuter.setAttribute("r", "6.5");
  centerHubOuter.setAttribute("fill", "#f7f5f0");
  centerHubOuter.setAttribute("stroke", "#1a1a1a");
  centerHubOuter.setAttribute("stroke-width", "2");
  svg.appendChild(centerHubOuter);

  const centerDot = document.createElementNS(ns, "circle");
  centerDot.setAttribute("cx", cx);
  centerDot.setAttribute("cy", cy);
  centerDot.setAttribute("r", "2.5");
  centerDot.setAttribute("fill", "#1a1a1a");
  svg.appendChild(centerDot);

  stage.appendChild(svg);
}