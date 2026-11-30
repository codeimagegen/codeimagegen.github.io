async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  stage.appendChild(svg);

  const el = (tag, attrs) => {
    const e = document.createElementNS(svgNS, tag);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  };

  // Sky gradient
  const defs = el("defs", {});
  const skyGrad = el("linearGradient", { id: "sky", x1: "0", y1: "0", x2: "0", y2: "1" });
  skyGrad.appendChild(el("stop", { offset: "0", "stop-color": "#b8cfe0" }));
  skyGrad.appendChild(el("stop", { offset: "0.5", "stop-color": "#cfe0ea" }));
  skyGrad.appendChild(el("stop", { offset: "1", "stop-color": "#e6eef3" }));
  defs.appendChild(skyGrad);

  const waterGrad = el("linearGradient", { id: "water", x1: "0", y1: "0", x2: "0", y2: "1" });
  waterGrad.appendChild(el("stop", { offset: "0", "stop-color": "#c8dce6" }));
  waterGrad.appendChild(el("stop", { offset: "1", "stop-color": "#a8c4d4" }));
  defs.appendChild(waterGrad);

  const roofGrad = el("linearGradient", { id: "roof", x1: "0", y1: "0", x2: "0", y2: "1" });
  roofGrad.appendChild(el("stop", { offset: "0", "stop-color": "#f0f4f7" }));
  roofGrad.appendChild(el("stop", { offset: "1", "stop-color": "#d8e2e8" }));
  defs.appendChild(roofGrad);

  const snowGrad = el("linearGradient", { id: "snow", x1: "0", y1: "0", x2: "0", y2: "1" });
  snowGrad.appendChild(el("stop", { offset: "0", "stop-color": "#ffffff" }));
  snowGrad.appendChild(el("stop", { offset: "1", "stop-color": "#e8eff4" }));
  defs.appendChild(snowGrad);

  svg.appendChild(defs);

  // Sky
  svg.appendChild(el("rect", { x: 0, y: 0, width: 512, height: 340, fill: "url(#sky)" }));

  // Clouds (fluffy, scattered)
  function cloud(x, y, scale, opacity) {
    const g = el("g", { transform: `translate(${x},${y}) scale(${scale})`, opacity });
    const puffs = [[0, 0, 18], [14, -4, 22], [30, 0, 18], [14, 6, 20], [-8, 4, 14], [36, 6, 14]];
    for (const [dx, dy, r] of puffs) g.appendChild(el("ellipse", { cx: dx, cy: dy, rx: r, ry: r * 0.7, fill: "#ffffff" }));
    return g;
  }
  svg.appendChild(cloud(40, 50, 1, 0.85));
  svg.appendChild(cloud(180, 90, 0.8, 0.7));
  svg.appendChild(cloud(330, 40, 1.1, 0.8));
  svg.appendChild(cloud(430, 110, 0.7, 0.65));
  svg.appendChild(cloud(90, 140, 0.6, 0.6));

  // Distant horizon band
  svg.appendChild(el("rect", { x: 0, y: 320, width: 512, height: 40, fill: "#dfe9ef" }));

  // Ground snow
  svg.appendChild(el("rect", { x: 0, y: 340, width: 512, height: 172, fill: "url(#snow)" }));
  // Gentle snow drifts
  for (let i = 0; i < 6; i++) {
    svg.appendChild(el("ellipse", {
      cx: (i * 90) + 20, cy: 360 + (i % 2) * 15, rx: 120, ry: 18, fill: "#ffffff", opacity: 0.5
    }));
  }

  // Frozen waterway in foreground (bottom)
  svg.appendChild(el("rect", { x: 0, y: 430, width: 512, height: 82, fill: "url(#water)" }));
  // Ice cracks / reflections
  for (let i = 0; i < 8; i++) {
    const y = 445 + i * 8;
    svg.appendChild(el("line", {
      x1: 20 + i * 4, y1: y, x2: 180 + i * 30, y2: y + (i % 2 ? 3 : -2),
      stroke: "#dcebf2", "stroke-width": 1.2, opacity: 0.5
    }));
  }
  svg.appendChild(el("ellipse", { cx: 256, cy: 470, rx: 200, ry: 10, fill: "#ffffff", opacity: 0.25 }));

  // Trees (leafless) behind fence
  function tree(x, baseY, scale) {
    const g = el("g", { transform: `translate(${x},${baseY}) scale(${scale})` });
    const trunk = el("path", {
      d: "M0,0 L-3,-70 L3,-70 Z", fill: "#4a3a2c"
    });
    g.appendChild(trunk);
    const branches = [
      "M0,-40 L-25,-85", "M0,-50 L25,-95", "M0,-60 L-18,-110",
      "M0,-65 L15,-120", "M-12,-75 L-30,-105", "M10,-80 L28,-115"
    ];
    for (const d of branches) {
      g.appendChild(el("path", { d, stroke: "#4a3a2c", "stroke-width": 3, fill: "none", "stroke-linecap": "round" }));
    }
    // smaller twigs
    const twigs = ["M-25,-85 L-38,-100", "M25,-95 L38,-110", "M-18,-110 L-25,-125", "M15,-120 L22,-135"];
    for (const d of twigs) g.appendChild(el("path", { d, stroke: "#4a3a2c", "stroke-width": 1.5, fill: "none" }));
    // snow on some branches
    g.appendChild(el("ellipse", { cx: -25, cy: -86, rx: 12, ry: 3, fill: "#ffffff", opacity: 0.8 }));
    g.appendChild(el("ellipse", { cx: 25, cy: -96, rx: 12, ry: 3, fill: "#ffffff", opacity: 0.8 }));
    return g;
  }
  svg.appendChild(tree(60, 360, 1.0));
  svg.appendChild(tree(140, 355, 0.85));
  svg.appendChild(tree(380, 355, 0.9));
  svg.appendChild(tree(460, 360, 1.05));

  // Farmhouse
  const house = el("g", { transform: "translate(256,300)" });

  // Brick wall
  const wallX = -90, wallY = -40, wallW = 180, wallH = 80;
  house.appendChild(el("rect", { x: wallX, y: wallY, width: wallW, height: wallH, fill: "#8b4a3a" }));

  // Brick pattern
  const brickH = 8, brickW = 20;
  for (let row = 0; row < wallH / brickH; row++) {
    const offset = (row % 2) * (brickW / 2);
    for (let col = -1; col < wallW / brickW + 1; col++) {
      const bx = wallX + col * brickW + offset;
      const by = wallY + row * brickH;
      if (bx + brickW < wallX || bx > wallX + wallW) continue;
      const shade = 0.9 + Math.random() * 0.2;
      house.appendChild(el("rect", {
        x: bx, y: by, width: brickW - 1, height: brickH - 1,
        fill: `rgb(${Math.floor(139 * shade)},${Math.floor(74 * shade)},${Math.floor(58 * shade)})`
      }));
    }
  }

  // Roof
  house.appendChild(el("polygon", {
    points: `${wallX - 15},${wallY} 0,${wallY - 65} ${wallX + wallW + 15},${wallY}`,
    fill: "url(#roof)"
  }));
  // Roof snow line
  house.appendChild(el("polygon", {
    points: `${wallX - 15},${wallY} 0,${wallY - 65} ${wallX + wallW + 15},${wallY}`,
    fill: "none", stroke: "#ffffff", "stroke-width": 4
  }));

  // Chimneys
  function chimney(cx, topY) {
    const c = el("g", {});
    c.appendChild(el("rect", { x: cx - 10, y: topY, width: 20, height: 50, fill: "#7a4a3a" }));
    // bricks on chimney
    for (let i = 0; i < 6; i++) {
      c.appendChild(el("rect", { x: cx - 10, y: topY + i * 8, width: 20, height: 1, fill: "#5a3a2c" }));
    }
    // cap
    c.appendChild(el("rect", { x: cx - 13, y: topY - 6, width: 26, height: 8, fill: "#6a3a2c" }));
    // snow on cap
    c.appendChild(el("ellipse", { cx: cx, cy: topY - 6, rx: 14, ry: 4, fill: "#ffffff" }));
    return c;
  }
  house.appendChild(chimney(-40, -110));
  house.appendChild(chimney(40, -105));

  // Door
  house.appendChild(el("rect", { x: -15, y: 15, width: 30, height: 65, fill: "#3a2a1c" }));
  house.appendChild(el("rect", { x: -18, y: 12, width: 36, height: 5, fill: "#5a4a3c" }));
  house.appendChild(el("circle", { cx: 8, cy: 48, r: 2, fill: "#d4a017" }));
  // door frame snow
  house.appendChild(el("ellipse", { cx: 0, cy: 12, rx: 22, ry: 4, fill: "#ffffff" }));

  // Windows
  function window_(x, y, w, h) {
    const g = el("g", {});
    g.appendChild(el("rect", { x: x, y: y, width: w, height: h, fill: "#a8d0e0", stroke: "#3a2a1c", "stroke-width": 3 }));
    // cross
    g.appendChild(el("line", { x1: x + w / 2, y1: y, x2: x + w / 2, y2: y + h, stroke: "#3a2a1c", "stroke-width": 2 }));
    g.appendChild(el("line", { x1: x, y1: y + h / 2, x2: x + w, y2: y + h / 2, stroke: "#3a2a1c", "stroke-width": 2 }));
    // snow on windowsill
    g.appendChild(el("ellipse", { cx: x + w / 2, cy: y + h, rx: w / 2 + 3, ry: 3, fill: "#ffffff" }));
    return g;
  }
  house.appendChild(window_(-65, -5, 30, 35));
  house.appendChild(window_(35, -5, 30, 35));

  svg.appendChild(house);

  // Wooden fence in front of house
  const fenceY = 380;
  const fenceX = 40, fenceW = 430;
  // horizontal rails
  for (const ry of [fenceY, fenceY + 18]) {
    svg.appendChild(el("rect", { x: fenceX, y: ry, width: fenceW, height: 5, fill: "#5a4530" }));
  }
  // vertical posts
  for (let i = 0; i <= 10; i++) {
    const px = fenceX + i * (fenceW / 10);
    svg.appendChild(el("rect", { x: px - 3, y: fenceY - 12, width: 6, height: 45, fill: "#4a3525" }));
    // point top
    svg.appendChild(el("polygon", { points: `${px - 3},${fenceY - 12} ${px},${fenceY - 18} ${px + 3},${fenceY - 12}`, fill: "#4a3525" }));
    // snow on post
    svg.appendChild(el("ellipse", { cx: px, cy: fenceY - 18, rx: 5, ry: 2.5, fill: "#ffffff" }));
  }
  // snow on rails
  for (const ry of [fenceY, fenceY + 18]) {
    svg.appendChild(el("rect", { x: fenceX, y: ry - 2, width: fenceW, height: 3, fill: "#ffffff", opacity: 0.7 }));
  }

  // Snow on ground in front of fence / house base
  svg.appendChild(el("ellipse", { cx: 256, cy: 385, rx: 260, ry: 25, fill: "#ffffff", opacity: 0.6 }));

  // A few snow sparkles
  for (let i = 0; i < 25; i++) {
    const x = Math.random() * 512;
    const y = 340 + Math.random() * 170;
    svg.appendChild(el("circle", { cx: x, cy: y, r: 1, fill: "#ffffff", opacity: 0.6 }));
  }
}