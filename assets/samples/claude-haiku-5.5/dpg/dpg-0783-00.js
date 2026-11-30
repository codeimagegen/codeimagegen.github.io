async function render(stage) {
  const NS = "http://www.w3.org/2000/svg";
  const uid = "r" + Math.random().toString(36).slice(2, 8);

  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const el = (name, attrs = {}, parent) => {
    const e = document.createElementNS(NS, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  };

  // Seeded random for consistent brick variation
  let seed = 90210;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };

  const svg = el("svg", { width: 512, height: 512, viewBox: "0 0 512 512" });
  svg.style.display = "block";
  stage.appendChild(svg);

  const defs = el("defs", {}, svg);

  // ---------- Gradients & filters ----------
  const faceGrad = el("radialGradient", { id: uid + "face", cx: "40%", cy: "35%", r: "70%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#4f8f5a" }, faceGrad);
  el("stop", { offset: "60%", "stop-color": "#2f6b3e" }, faceGrad);
  el("stop", { offset: "100%", "stop-color": "#1b4226" }, faceGrad);

  const brassGrad = el("linearGradient", { id: uid + "brass", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#f7e7a1" }, brassGrad);
  el("stop", { offset: "45%", "stop-color": "#c9a13b" }, brassGrad);
  el("stop", { offset: "70%", "stop-color": "#8a6a22" }, brassGrad);
  el("stop", { offset: "100%", "stop-color": "#e8cd74" }, brassGrad);

  const goldGrad = el("linearGradient", { id: uid + "gold", x1: "0%", y1: "0%", x2: "0%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#fff3b0" }, goldGrad);
  el("stop", { offset: "50%", "stop-color": "#d4af37" }, goldGrad);
  el("stop", { offset: "100%", "stop-color": "#9c7a1e" }, goldGrad);

  const stoneGrad = el("linearGradient", { id: uid + "stone", x1: "0%", y1: "0%", x2: "100%", y2: "0%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#e6d6bd" }, stoneGrad);
  el("stop", { offset: "50%", "stop-color": "#f3e7d3" }, stoneGrad);
  el("stop", { offset: "100%", "stop-color": "#cdb99a" }, stoneGrad);

  const glassGrad = el("linearGradient", { id: uid + "glass", x1: "0%", y1: "0%", x2: "30%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#4a3a2c" }, glassGrad);
  el("stop", { offset: "55%", "stop-color": "#2a2019" }, glassGrad);
  el("stop", { offset: "100%", "stop-color": "#8a6d45" }, glassGrad);

  const shadow = el("filter", { id: uid + "shadow", x: "-20%", y: "-20%", width: "140%", height: "140%" }, defs);
  el("feDropShadow", { dx: 4, dy: 6, stdDeviation: 5, "flood-color": "#000", "flood-opacity": 0.45 }, shadow);

  const glow = el("filter", { id: uid + "glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
  el("feGaussianBlur", { stdDeviation: 1.2, result: "b" }, glow);
  const gm = el("feMerge", {}, glow);
  el("feMergeNode", { in: "b" }, gm);
  el("feMergeNode", { in: "SourceGraphic" }, gm);

  // ---------- Brick wall ----------
  const wall = el("g", {}, svg);
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "#b9a58a" }, wall);

  const brickColors = ["#8b4a2b", "#a0522d", "#b5651d", "#9c5b3c", "#7a3e25", "#c07c4f", "#6d3a24", "#a86b47", "#b8733f", "#8f5636"];
  const brickH = 22, brickW = 52;
  for (let row = 0; row * brickH < 512 + brickH; row++) {
    const y = row * brickH;
    const offset = (row % 2) * (brickW / 2);
    for (let col = -1; col * brickW + offset < 512 + brickW; col++) {
      const x = col * brickW + offset;
      const c = brickColors[Math.floor(rnd() * brickColors.length)];
      const shade = rnd() * 0.12 - 0.06;
      el("rect", {
        x: x + 1.5,
        y: y + 1.5,
        width: brickW - 3,
        height: brickH - 3,
        rx: 2,
        fill: c,
        "fill-opacity": 0.92 + shade,
        stroke: "#6b5a48",
        "stroke-opacity": 0.35,
        "stroke-width": 0.6
      }, wall);
      // subtle highlight on top edge
      el("line", {
        x1: x + 3, y1: y + 3, x2: x + brickW - 4, y2: y + 3,
        stroke: "#ffffff", "stroke-opacity": 0.08, "stroke-width": 1
      }, wall);
    }
  }

  // ---------- Arched window (right side) ----------
  const winX = 330, winW = 122, winTop = 190, winBottom = 440;
  const archR = winW / 2;
  const archCY = winTop + archR;
  const archPath = `M ${winX} ${winBottom} L ${winX} ${archCY} A ${archR} ${archR} 0 0 1 ${winX + winW} ${archCY} L ${winX + winW} ${winBottom} Z`;

  // Stone surround
  el("path", {
    d: `M ${winX - 14} ${winBottom + 10} L ${winX - 14} ${archCY} A ${archR + 14} ${archR + 14} 0 0 1 ${winX + winW + 14} ${archCY} L ${winX + winW + 14} ${winBottom + 10} Z`,
    fill: "url(#" + uid + "stone)",
    stroke: "#8c7a5e",
    "stroke-width": 1.5,
    filter: "url(#" + uid + "shadow)"
  }, svg);

  // Keystone
  el("path", {
    d: `M ${winX + archR - 10} ${winTop - 16} L ${winX + archR + 10} ${winTop - 16} L ${winX + archR + 6} ${winTop + 2} L ${winX + archR - 6} ${winTop + 2} Z`,
    fill: "#efe2c9", stroke: "#8c7a5e", "stroke-width": 1
  }, svg);

  // Sill
  el("rect", { x: winX - 22, y: winBottom + 8, width: winW + 44, height: 14, rx: 2, fill: "#ddcbab", stroke: "#8c7a5e", "stroke-width": 1 }, svg);

  // Interior glass clipped to arch
  const clipId = uid + "clip";
  const clip = el("clipPath", { id: clipId }, defs);
  el("path", { d: archPath }, clip);

  const interior = el("g", { "clip-path": "url(#" + clipId + ")" }, svg);
  el("rect", { x: winX, y: winTop - 2, width: winW, height: winBottom - winTop + 4, fill: "url(#" + uid + "glass)" }, interior);

  // Warm light spilling inside
  const lightSpot = el("radialGradient", { id: uid + "spot", cx: "50%", cy: "40%", r: "55%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#ffd98a", "stop-opacity": 0.55 }, lightSpot);
  el("stop", { offset: "100%", "stop-color": "#ffd98a", "stop-opacity": 0 }, lightSpot);
  el("ellipse", { cx: winX + winW / 2, cy: archCY + 30, rx: 60, ry: 80, fill: "url(#" + uid + "spot)" }, interior);

  // Lattice
  const lattice = el("g", { stroke: "#c9a86a", "stroke-width": 2.2, "stroke-opacity": 0.9 }, interior);
  const step = 18;
  for (let x = winX - winW; x <= winX + winW * 2; x += step) {
    el("line", { x1: x, y1: winTop - 10, x2: x + (winBottom - winTop + 20), y2: winBottom + 10 }, lattice);
    el("line", { x1: x + (winBottom - winTop + 20), y1: winTop - 10, x2: x, y2: winBottom + 10 }, lattice);
  }
  // Vertical mullion & transom
  el("line", { x1: winX + winW / 2, y1: winTop - 10, x2: winX + winW / 2, y2: winBottom + 10, stroke: "#d8b872", "stroke-width": 4 }, interior);
  el("line", { x1: winX - 5, y1: archCY + 40, x2: winX + winW + 5, y2: archCY + 40, stroke: "#d8b872", "stroke-width": 4 }, interior);

  // Window frame edge
  el("path", { d: archPath, fill: "none", stroke: "#5c4630", "stroke-width": 4 }, svg);

  // ---------- Clock ----------
  const cx = 180, cy = 200, R = 115;
  const clockG = el("g", { filter: "url(#" + uid + "shadow)" }, svg);

  // Outer bezel
  el("circle", { cx, cy, r: R + 10, fill: "url(#" + uid + "brass)" }, clockG);
  el("circle", { cx, cy, r: R + 10, fill: "none", stroke: "#5e4716", "stroke-width": 1.5 }, clockG);
  // Inner bezel ring
  el("circle", { cx, cy, r: R + 3, fill: "#3b2e14" }, clockG);
  // Face
  el("circle", { cx, cy, r: R, fill: "url(#" + uid + "face)" }, clockG);
  // Face inner rim
  el("circle", { cx, cy, r: R - 4, fill: "none", stroke: "url(#" + uid + "gold)", "stroke-width": 2.5, opacity: 0.85 }, clockG);

  // Minute ticks
  for (let i = 0; i < 60; i++) {
    if (i % 5 === 0) continue;
    const a = (i * 6) * Math.PI / 180;
    const r1 = R - 10, r2 = R - 16;
    el("line", {
      x1: cx + r1 * Math.sin(a), y1: cy - r1 * Math.cos(a),
      x2: cx + r2 * Math.sin(a), y2: cy - r2 * Math.cos(a),
      stroke: "#d9c27a", "stroke-opacity": 0.6, "stroke-width": 1
    }, clockG);
  }

  // Roman numerals with gold embellishments
  const numerals = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  numerals.forEach((n, i) => {
    const a = (i * 30) * Math.PI / 180;
    const rText = R - 38;
    const x = cx + rText * Math.sin(a);
    const y = cy - rText * Math.cos(a);

    // Gold medallion behind numeral
    el("circle", {
      cx: cx + (R - 26) * Math.sin(a),
      cy: cy - (R - 26) * Math.cos(a),
      r: 13,
      fill: "none",
      stroke: "url(#" + uid + "gold)",
      "stroke-width": 1.2,
      "stroke-opacity": 0.7
    }, clockG);

    el("text", {
      x, y,
      "text-anchor": "middle",
      "dominant-baseline": "central",
      "font-family": "'Garamond', 'Baskerville', 'Times New Roman', serif",
      "font-size": n.length > 3 ? 15 : (n.length > 2 ? 17 : 20),
      "font-weight": "bold",
      "letter-spacing": 0.5,
      fill: "url(#" + uid + "gold)",
      filter: "url(#" + uid + "glow)"
    }, clockG).textContent = n;
  });

  // Small gold diamonds at quarter hours
  [0, 90, 180, 270].forEach(deg => {
    const a = deg * Math.PI / 180;
    const d = R - 6;
    const px = cx + d * Math.sin(a), py = cy - d * Math.cos(a);
    el("path", {
      d: `M ${px} ${py - 4} L ${px + 3} ${py} L ${px} ${py + 4} L ${px - 3} ${py} Z`,
      fill: "url(#" + uid + "gold)"
    }, clockG);
  });

  // Hands
  const hourAngle = 10.4 * 30 * Math.PI / 180;
  const minAngle = 47 * 6 * Math.PI / 180;
  const hand = (len, tail, w, ang, fill) => {
    const tx = cx - tail * Math.sin(ang), ty = cy + tail * Math.cos(ang);
    const ex = cx + len * Math.sin(ang), ey = cy - len * Math.cos(ang);
    const nx = Math.cos(ang) * w, ny = Math.sin(ang) * w;
    return el("path", {
      d: `M ${ex} ${ey} L ${cx + nx} ${cy + ny} L ${tx} ${ty} L ${cx - nx} ${cy - ny} Z`,
      fill
    }, clockG);
  };
  hand(62, 10, 4, hourAngle, "#1e1a14");
  hand(92, 12, 2.6, minAngle, "#1e1a14");
  el("line", {
    x1: cx - 14 * Math.sin(48 * 6 * Math.PI / 180), y1: cy + 14 * Math.cos(48 * 6 * Math.PI / 180),
    x2: cx + 84 * Math.sin(-0.0 + 48 * 6 * Math.PI / 180) * 0 + cx * 0 + 84 * Math.sin(48 * 6 * Math.PI / 180) - (cx - cx),
    y2: cy - 84 * Math.cos(48 * 6 * Math.PI / 180),
    stroke: "#b8962e", "stroke-width": 1
  }, clockG);
  // Center cap
  el("circle", { cx, cy, r: 6, fill: "url(#" + uid + "gold)", stroke: "#5e4716", "stroke-width": 0.8 }, clockG);
  el("circle", { cx, cy, r: 2.2, fill: "#2a2318" }, clockG);

  // Subtle overall light sheen
  const sheen = el("linearGradient", { id: uid + "sheen", x1: "0%", y1: "0%", x2: "100%", y2: "100%" }, defs);
  el("stop", { offset: "0%", "stop-color": "#fff", "stop-opacity": 0.12 }, sheen);
  el("stop", { offset: "50%", "stop-color": "#fff", "stop-opacity": 0 }, sheen);
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#" + uid + "sheen)", "pointer-events": "none" }, svg);

  // Mortar grime/vignette
  const vig = el("radialGradient", { id: uid + "vig", cx: "50%", cy: "50%", r: "75%" }, defs);
  el("stop", { offset: "60%", "stop-color": "#000", "stop-opacity": 0 }, vig);
  el("stop", { offset: "100%", "stop-color": "#000", "stop-opacity": 0.25 }, vig);
  el("rect", { x: 0, y: 0, width: 512, height: 512, fill: "url(#" + uid + "vig)" }, svg);

  return stage;
}