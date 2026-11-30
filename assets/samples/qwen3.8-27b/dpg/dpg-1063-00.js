async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#eee";

  const svgNS = "http://www.w3.org/2000/svg";
  const W = 512, H = 512;

  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", W);
  svg.setAttribute("height", H);
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  function el(name, attrs) {
    const e = document.createElementNS(svgNS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }

  // defs / gradients
  const defs = el("defs", {});

  const gWall = el("linearGradient", { id: "gWall", x1: "0", y1: "0", x2: "0", y2: "1" });
  gWall.appendChild(el("stop", { offset: "0", "stop-color": "#fafafa" }));
  gWall.appendChild(el("stop", { offset: "0.6", "stop-color": "#f2f2f2" }));
  gWall.appendChild(el("stop", { offset: "1", "stop-color": "#e6e6e6" }));
  defs.appendChild(gWall);

  const gFloor = el("linearGradient", { id: "gFloor", x1: "0", y1: "0", x2: "0", y2: "1" });
  gFloor.appendChild(el("stop", { offset: "0", "stop-color": "#d9d9d9" }));
  gFloor.appendChild(el("stop", { offset: "0.5", "stop-color": "#c8c8c8" }));
  gFloor.appendChild(el("stop", { offset: "1", "stop-color": "#b7b7b7" }));
  defs.appendChild(gFloor);

  const gTub = el("linearGradient", { id: "gTub", x1: "0", y1: "0", x2: "0", y2: "1" });
  gTub.appendChild(el("stop", { offset: "0", "stop-color": "#ffffff" }));
  gTub.appendChild(el("stop", { offset: "0.4", "stop-color": "#fbfbfb" }));
  gTub.appendChild(el("stop", { offset: "0.75", "stop-color": "#e2e2e2" }));
  gTub.appendChild(el("stop", { offset: "1", "stop-color": "#c7c7c7" }));
  defs.appendChild(gTub);

  const gBasin = el("linearGradient", { id: "gBasin", x1: "0", y1: "0", x2: "0", y2: "1" });
  gBasin.appendChild(el("stop", { offset: "0", "stop-color": "#ffffff" }));
  gBasin.appendChild(el("stop", { offset: "1", "stop-color": "#dcdcdc" }));
  defs.appendChild(gBasin);

  const gChrome = el("linearGradient", { id: "gChrome", x1: "0", y1: "0", x2: "1", y2: "1" });
  gChrome.appendChild(el("stop", { offset: "0", "stop-color": "#f4f4f4" }));
  gChrome.appendChild(el("stop", { offset: "0.4", "stop-color": "#c4c8cc" }));
  gChrome.appendChild(el("stop", { offset: "0.6", "stop-color": "#8d9296" }));
  gChrome.appendChild(el("stop", { offset: "1", "stop-color": "#d8dbdf" }));
  defs.appendChild(gChrome);

  const gGlass = el("linearGradient", { id: "gGlass", x1: "0", y1: "0", x2: "1", y2: "1" });
  gGlass.appendChild(el("stop", { offset: "0", "stop-color": "#dfeef0" }));
  gGlass.appendChild(el("stop", { offset: "0.5", "stop-color": "#eef6f7" }));
  gGlass.appendChild(el("stop", { offset: "1", "stop-color": "#f6fbfb" }));
  defs.appendChild(gGlass);

  const gLight = el("radialGradient", { id: "gLight", cx: "0.72", cy: "0.18", r: "0.85" });
  gLight.appendChild(el("stop", { offset: "0", "stop-color": "#ffffff", "stop-opacity": "0.9" }));
  gLight.appendChild(el("stop", { offset: "0.4", "stop-color": "#ffffff", "stop-opacity": "0.25" }));
  gLight.appendChild(el("stop", { offset: "1", "stop-color": "#ffffff", "stop-opacity": "0" }));
  defs.appendChild(gLight);

  const gShadow = el("radialGradient", { id: "gShadow", cx: "0.5", cy: "0.5", r: "0.5" });
  gShadow.appendChild(el("stop", { offset: "0", "stop-color": "#000000", "stop-opacity": "0.35" }));
  gShadow.appendChild(el("stop", { offset: "0.7", "stop-color": "#000000", "stop-opacity": "0.12" }));
  gShadow.appendChild(el("stop", { offset: "1", "stop-color": "#000000", "stop-opacity": "0" }));
  defs.appendChild(gShadow);

  svg.appendChild(defs);

  // Wall
  svg.appendChild(el("rect", { x: 0, y: 0, width: W, height: 300, fill: "url(#gWall)" }));
  // Baseboard
  svg.appendChild(el("rect", { x: 0, y: 292, width: W, height: 8, fill: "#e8e8e8" }));
  svg.appendChild(el("rect", { x: 0, y: 299, width: W, height: 2, fill: "#cfcfcf" }));

  // Floor
  svg.appendChild(el("rect", { x: 0, y: 300, width: W, height: 212, fill: "url(#gFloor)" }));

  // Subtle floor tile grid (perspective lines)
  const gridG = el("g", { stroke: "#adadad", "stroke-width": "1", "opacity": "0.45" });
  // horizontal receding lines
  [330, 370, 420, 470].forEach(y => {
    gridG.appendChild(el("line", { x1: 0, y1: y, x2: W, y2: y }));
  });
  // vertical lines converging
  const cx = 256, cy = 300;
  for (let i = -8; i <= 8; i++) {
    const xTop = cx + i * 70;
    const xBot = cx + i * 120;
    gridG.appendChild(el("line", { x1: xTop, y1: 300, x2: xBot, y2: 512 }));
  }
  svg.appendChild(gridG);

  // ---- Window on the right (light source) ----
  const wx = 360, wy = 48, ww = 120, wh = 200;
  // frame
  svg.appendChild(el("rect", { x: wx - 6, y: wy - 6, width: ww + 12, height: wh + 12, fill: "#d7d7d7" }));
  svg.appendChild(el("rect", { x: wx - 2, y: wy - 2, width: ww + 4, height: wh + 4, fill: "#bdbdbd" }));
  // glass
  svg.appendChild(el("rect", { x: wx, y: wy, width: ww, height: wh, fill: "url(#gGlass)" }));
  // muntins
  svg.appendChild(el("rect", { x: wx + ww / 2 - 3, y: wy, width: 6, height: wh, fill: "#cfcfcf" }));
  svg.appendChild(el("rect", { x: wx, y: wy + wh / 2 - 3, width: ww, height: 6, fill: "#cfcfcf" }));
  // light streak on wall
  const streak = el("polygon", { points: `${wx - 4}, ${wy + wh} ${wx + ww + 30}, ${wy + wh} ${wx + ww + 70}, 512 ${wx + 40}, 512`, fill: "#ffffff", opacity: "0.18" });
  svg.appendChild(streak);

  // ---- Minimalist wall decor (frames) left ----
  function frame(x, y, w, h) {
    const g = el("g", {});
    g.appendChild(el("rect", { x, y, width: w, height: h, fill: "#ececec", stroke: "#c2c2c2", "stroke-width": "2" }));
    g.appendChild(el("rect", { x: x + 5, y: y + 5, width: w - 10, height: h - 10, fill: "#f7f7f7" }));
    // subtle abstract line art
    g.appendChild(el("path", { d: `M ${x + 12} ${y + h - 15} Q ${x + w / 2} ${y + 15} ${x + w - 12} ${y + h - 20}`, stroke: "#cfcfcf", "stroke-width": "2", fill: "none" }));
    return g;
  }
  svg.appendChild(frame(70, 70, 90, 120));
  svg.appendChild(frame(190, 90, 70, 90));

  // ---- Shadows on floor ----
  function shadow(cx, cy, rx, ry) {
    return el("ellipse", { cx, cy, rx, ry, fill: "url(#gShadow)" });
  }
  svg.appendChild(shadow(175, 468, 150, 34)); // tub shadow
  svg.appendChild(shadow(430, 430, 55, 16)); // sink shadow

  // ---- Freestanding Tub (left) ----
  const tubG = el("g", {});
  const tx = 175, tTop = 330, tW = 300, tH = 120;
  // tub body: rounded rectangle
  const body = el("path", {
    d: `M ${tx - tW / 2 + 30} ${tTop}
        Q ${tx - tW / 2} ${tTop} ${tx - tW / 2} ${tTop + 40}
        L ${tx - tW / 2} ${tTop + tH - 20}
        Q ${tx - tW / 2} ${tTop + tH} ${tx - tW / 2 + 30} ${tTop + tH}
        L ${tx + tW / 2 - 30} ${tTop + tH}
        Q ${tx + tW / 2} ${tTop + tH} ${tx + tW / 2} ${tTop + tH - 20}
        L ${tx + tW / 2} ${tTop + 40}
        Q ${tx + tW / 2} ${tTop} ${tx + tW / 2 - 30} ${tTop}
        Z`,
    fill: "url(#gTub)", stroke: "#bfbfbf", "stroke-width": "1.5"
  });
  tubG.appendChild(body);
  // tub rim top ellipse
  tubG.appendChild(el("ellipse", { cx: tx, cy: tTop + 8, rx: tW / 2 - 4, ry: 16, fill: "#ffffff", stroke: "#c9c9c9", "stroke-width": "1.5" }));
  // inner rim (opening)
  tubG.appendChild(el("ellipse", { cx: tx, cy: tTop + 8, rx: tW / 2 - 18, ry: 10, fill: "#e3e3e3" }));
  tubG.appendChild(el("ellipse", { cx: tx, cy: tTop + 8, rx: tW / 2 - 18, ry: 10, fill: "url(#gTub)", opacity: "0.5" }));
  // waterline subtle
  tubG.appendChild(el("ellipse", { cx: tx, cy: tTop + 11, rx: tW / 2 - 30, ry: 7, fill: "#dfeef0", opacity: "0.6" }));
  // highlight streak on tub
  tubG.appendChild(el("path", {
    d: `M ${tx - tW / 2 + 25} ${tTop + 20} Q ${tx - tW / 2 + 40} ${tTop + tH} ${tx - tW / 2 + 30} ${tTop + tH - 10}`,
    stroke: "#ffffff", "stroke-width": "10", fill: "none", opacity: "0.5", "stroke-linecap": "round"
  }));
  // tub drain at top
  tubG.appendChild(el("circle", { cx: tx + 30, cy: tTop + 12, r: 5, fill: "#9a9a9a" }));
  tubG.appendChild(el("circle", { cx: tx + 30, cy: tTop + 12, r: 2.5, fill: "#6f6f6f" }));
  svg.appendChild(tubG);

  // ---- Floor-mounted tub faucet (chrome) near tub ----
  const fG = el("g", {});
  const fx = tx + tW / 2 - 15, fy = 300;
  // riser
  fG.appendChild(el("rect", { x: fx - 5, y: fy - 120, width: 10, height: 120, fill: "url(#gChrome)" }));
  // curve spout
  fG.appendChild(el("path", { d: `M ${fx} ${fy - 120} Q ${fx} ${fy - 150} ${fx - 45} ${fy - 150} L ${fx - 55} ${fy - 150}`, stroke: "url(#gChrome)", "stroke-width": "10", fill: "none", "stroke-linecap": "round" }));
  // spout tip
  fG.appendChild(el("rect", { x: fx - 60, y: fy - 155, width: 8, height: 12, fill: "#9a9a9a" }));
  // base plate
  fG.appendChild(el("ellipse", { cx: fx, cy: fy, rx: 16, ry: 5, fill: "#cfcfcf" }));
  // single lever handle
  fG.appendChild(el("circle", { cx: fx, cy: fy - 70, r: 7, fill: "url(#gChrome)" }));
  fG.appendChild(el("rect", { x: fx - 3, y: fy - 100, width: 6, height: 30, fill: "url(#gChrome)", rx: 3 }));
  svg.appendChild(fG);

  // ---- Matching white sink (vessel on pedestal), right side ----
  const sG = el("g", {});
  const sx = 430, sBaseY = 430;
  // pedestal
  const ped = el("path", {
    d: `M ${sx - 38} ${sBaseY}
        L ${sx - 26} ${sBaseY - 130}
        Q ${sx - 24} ${sBaseY - 138} ${sx - 16} ${sBaseY - 138}
        L ${sx + 16} ${sBaseY - 138}
        Q ${sx + 24} ${sBaseY - 138} ${sx + 26} ${sBaseY - 130}
        L ${sx + 38} ${sBaseY}
        Q ${sx + 38} ${sBaseY + 6} ${sx + 30} ${sBaseY + 6}
        L ${sx - 30} ${sBaseY + 6}
        Q ${sx - 38} ${sBaseY + 6} ${sx - 38} ${sBaseY}
        Z`,
    fill: "url(#gTub)", stroke: "#c0c0c0", "stroke-width": "1.5"
  });
  sG.appendChild(ped);
  // pedestal highlight
  sG.appendChild(el("rect", { x: sx - 20, y: sBaseY - 125, width: 8, height: 120, fill: "#ffffff", opacity: "0.45", rx: 4 }));

  // vessel basin on top
  const bTop = sBaseY - 138, bW = 110, bH = 42;
  sG.appendChild(el("path", {
    d: `M ${sx - bW / 2} ${bTop}
        L ${sx - bW / 2 + 14} ${bTop + bH}
        Q ${sx - bW / 2 + 14} ${bTop + bH + 6} ${sx - bW / 2 + 22} ${bTop + bH + 6}
        L ${sx + bW / 2 - 22} ${bTop + bH + 6}
        Q ${sx + bW / 2 - 14} ${bTop + bH + 6} ${sx + bW / 2 - 14} ${bTop + bH}
        L ${sx + bW / 2} ${bTop}
        Z`,
    fill: "url(#gBasin)", stroke: "#bcbcbc", "stroke-width": "1.5"
  }));
  // rim ellipse
  sG.appendChild(el("ellipse", { cx: sx, cy: bTop + 2, rx: bW / 2, ry: 12, fill: "#ffffff", stroke: "#c5c5c5", "stroke-width": "1.5" }));
  sG.appendChild(el("ellipse", { cx: sx, cy: bTop + 2, rx: bW / 2 - 10, ry: 8, fill: "#e1e1e1" }));
  sG.appendChild(el("ellipse", { cx: sx, cy: bTop + 3, rx: bW / 2 - 10, ry: 8, fill: "url(#gBasin)", opacity: "0.5" }));

  // sink drain
  sG.appendChild(el("circle", { cx: sx, cy: bTop + 4, r: 4, fill: "#9a9a9a" }));
  sG.appendChild(el("circle", { cx: sx, cy: bTop + 4, r: 2, fill: "#6f6f6f" }));

  // deck-mounted faucet on basin (chrome)
  sG.appendChild(el("rect", { x: sx - 4, y: bTop - 46, width: 8, height: 48, fill: "url(#gChrome)" }));
  sG.appendChild(el("path", { d: `M ${sx} ${bTop - 46} Q ${sx} ${bTop - 60} ${sx - 22} ${bTop - 60}`, stroke: "url(#gChrome)", "stroke-width": "7", fill: "none", "stroke-linecap": "round" }));
  sG.appendChild(el("rect", { x: sx - 26, y: bTop - 63, width: 6, height: 8, fill: "#9a9a9a" }));
  sG.appendChild(el("ellipse", { cx: sx, cy: bTop + 2, rx: 12, ry: 4, fill: "#d0d0d0" }));
  // handle
  sG.appendChild(el("circle", { cx: sx + 16, cy: bTop - 20, r: 6, fill: "url(#gChrome)" }));
  svg.appendChild(sG);

  // ---- Towel on tub edge (subtle minimalist decor) ----
  const towel = el("g", {});
  towel.appendChild(el("rect", { x: tx + tW / 2 - 50, y: tTop + 4, width: 44, height: 70, fill: "#f3f3f3", stroke: "#dcdcdc", "stroke-width": "1", rx: 3 }));
  towel.appendChild(el("line", { x1: tx + tW / 2 - 28, y1: tTop + 8, x2: tx + tW / 2 - 28, y2: tTop + 70, stroke: "#e6e6e6", "stroke-width": "2" }));
  svg.appendChild(towel);

  // ---- Plant on floor (decor) left corner ----
  const plantG = el("g", {});
  const px = 60, py = 470;
  // pot
  plantG.appendChild(el("path", { d: `M ${px - 22} ${py - 40} L ${px + 22} ${py - 40} L ${px + 16} ${py} L ${px - 16} ${py} Z`, fill: "#e6e6e6", stroke: "#c6c6c6", "stroke-width": "1" }));
  plantG.appendChild(el("rect", { x: px - 24, y: py - 44, width: 48, height: 6, fill: "#d4d4d4" }));
  // leaves
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.45;
    const lx = px + Math.cos(a) * 26;
    const ly = py - 44 + Math.sin(a) * 26;
    plantG.appendChild(el("path", {
      d: `M ${px} ${py - 44} Q ${px + Math.cos(a) * 16} ${py - 44 + Math.sin(a) * 16 - 10} ${lx} ${ly} Q ${px + Math.cos(a) * 16} ${py - 44 + Math.sin(a) * 16 + 10} ${px} ${py - 44}`,
      fill: "#a9c4a0", opacity: "0.85"
    }));
  }
  svg.appendChild(plantG);

  // ---- Ambient light overlay (window glow) ----
  svg.appendChild(el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#gLight)" }));

  // subtle vignette
  const vg = el("radialGradient", { id: "vg", cx: "0.5", cy: "0.5", r: "0.75" });
  vg.appendChild(el("stop", { offset: "0.7", "stop-color": "#000", "stop-opacity": "0" }));
  vg.appendChild(el("stop", { offset: "1", "stop-color": "#000", "stop-opacity": "0.12" }));
  defs.appendChild(vg);
  svg.appendChild(el("rect", { x: 0, y: 0, width: W, height: H, fill: "url(#vg)" }));
}