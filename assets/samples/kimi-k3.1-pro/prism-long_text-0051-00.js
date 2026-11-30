async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  const size = 512;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 0x72a9b35;
  const R = (a = 0, b = 1) => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return a + (seed / 4294967296) * (b - a);
  };
  const pick = a => a[Math.floor(R(0, a.length))];
  const mix = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const A = (x, y) => ({ x, y });
  const point = (q, u, v) => {
    const a = mix(q[0], q[1], u);
    const b = mix(q[3], q[2], u);
    return mix(a, b, v);
  };
  const trace = q => {
    ctx.beginPath();
    ctx.moveTo(q[0].x, q[0].y);
    for (let i = 1; i < q.length; i++) ctx.lineTo(q[i].x, q[i].y);
    ctx.closePath();
  };
  const polygon = (q, fill, stroke, width = 1) => {
    trace(q);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };

  // Clear, luminous sky.
  let g = ctx.createLinearGradient(0, 0, 0, 390);
  g.addColorStop(0, "#2386c7");
  g.addColorStop(0.38, "#58acd7");
  g.addColorStop(0.72, "#add8e2");
  g.addColorStop(1, "#e3eee2");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  let sun = ctx.createRadialGradient(422, 61, 1, 422, 61, 128);
  sun.addColorStop(0, "rgba(255,255,232,.98)");
  sun.addColorStop(0.055, "rgba(255,250,207,.76)");
  sun.addColorStop(0.2, "rgba(255,244,194,.23)");
  sun.addColorStop(1, "rgba(255,244,205,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(270, 0, 242, 225);
  ctx.fillStyle = "rgba(255,255,239,.85)";
  ctx.beginPath();
  ctx.arc(422, 61, 3.2, 0, Math.PI * 2);
  ctx.fill();

  // Barely visible high clouds.
  ctx.save();
  ctx.filter = "blur(5px)";
  ctx.strokeStyle = "rgba(244,253,255,.23)";
  ctx.lineCap = "round";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(20, 145);
  ctx.bezierCurveTo(90, 132, 139, 153, 206, 138);
  ctx.stroke();
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(328, 190);
  ctx.bezierCurveTo(380, 177, 434, 188, 504, 167);
  ctx.stroke();
  ctx.restore();

  // Distant metropolitan skyline, softened by atmosphere.
  ctx.fillStyle = "rgba(111,153,162,.24)";
  ctx.fillRect(0, 325, 512, 35);
  for (let layer = 0; layer < 2; layer++) {
    let x = -8;
    while (x < 520) {
      const w = R(5, layer ? 15 : 11);
      const h = R(12, layer ? 65 : 43);
      const base = 351 + layer * 5;
      ctx.fillStyle = layer
        ? `rgba(70,119,135,${R(.27, .43)})`
        : `rgba(113,157,166,${R(.25, .38)})`;
      ctx.fillRect(x, base - h, w, h);
      if (R() < .28) {
        ctx.beginPath();
        ctx.moveTo(x, base - h);
        ctx.lineTo(x + w * .5, base - h - R(4, 14));
        ctx.lineTo(x + w, base - h);
        ctx.fill();
      }
      if (layer && w > 8) {
        ctx.fillStyle = "rgba(211,235,229,.25)";
        for (let yy = base - h + 5; yy < base - 3; yy += 6) {
          for (let xx = x + 2; xx < x + w - 1; xx += 4) {
            if (R() < .48) ctx.fillRect(xx, yy, 1, 1.5);
          }
        }
      }
      x += w + R(1, 5);
    }
  }

  // A few recognizable traditional roofs and domes among the modern towers.
  ctx.fillStyle = "rgba(75,119,127,.43)";
  ctx.fillRect(37, 318, 30, 35);
  ctx.beginPath();
  ctx.arc(52, 318, 12, Math.PI, 0);
  ctx.fill();
  ctx.fillRect(50.8, 297, 2.4, 10);
  ctx.beginPath();
  ctx.moveTo(52, 292);
  ctx.lineTo(54, 299);
  ctx.lineTo(50, 299);
  ctx.closePath();
  ctx.fill();
  ctx.fillRect(449, 275, 12, 79);
  polygon([A(448, 275), A(455, 252), A(462, 275)], "rgba(76,126,142,.4)");
  ctx.fillStyle = "rgba(226,244,238,.38)";
  ctx.fillRect(453, 279, 1, 66);

  let haze = ctx.createLinearGradient(0, 260, 0, 373);
  haze.addColorStop(0, "rgba(224,241,237,0)");
  haze.addColorStop(.72, "rgba(221,238,226,.29)");
  haze.addColorStop(1, "rgba(219,234,213,.48)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 250, 512, 126);

  // Park ground and distant vegetation.
  g = ctx.createLinearGradient(0, 340, 0, 512);
  g.addColorStop(0, "#799c72");
  g.addColorStop(.38, "#416f4c");
  g.addColorStop(1, "#173d2d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 348, 512, 164);

  for (let i = 0; i < 105; i++) {
    const x = R(-12, 524);
    const y = R(342, 392);
    const r = R(4, 12);
    ctx.fillStyle = pick(["#648c64", "#72956a", "#557e5c", "#84a374", "#4d7658"]);
    ctx.beginPath();
    ctx.ellipse(x, y, r * R(.8, 1.4), r, R(-.3, .3), 0, Math.PI * 2);
    ctx.fill();
  }

  // Winding pedestrian paths.
  const mainPath = [
    A(250, 393), A(250, 405), A(260, 416), A(274, 427),
    A(281, 439), A(282, 454), A(270, 472), A(249, 488), A(226, 512),
    A(278, 512), A(289, 489), A(302, 469), A(298, 447),
    A(290, 429), A(271, 416), A(258, 405), A(257, 393)
  ];
  ctx.save();
  ctx.translate(2, 3);
  polygon(mainPath, "rgba(16,43,31,.34)");
  ctx.restore();
  polygon(mainPath, "#b9b99a", "#829276", 1.2);
  ctx.strokeStyle = "rgba(235,228,193,.65)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(254, 396);
  ctx.bezierCurveTo(250, 418, 292, 424, 289, 450);
  ctx.bezierCurveTo(288, 477, 253, 486, 250, 512);
  ctx.stroke();

  ctx.strokeStyle = "#a7ae8d";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(-10, 443);
  ctx.bezierCurveTo(77, 432, 132, 453, 202, 424);
  ctx.bezierCurveTo(224, 415, 236, 412, 256, 414);
  ctx.stroke();
  ctx.strokeStyle = "rgba(218,215,179,.48)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.strokeStyle = "#9da889";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(512, 421);
  ctx.bezierCurveTo(432, 407, 393, 439, 291, 445);
  ctx.stroke();

  const leafColors = ["#123e2b", "#1b5132", "#276b3b", "#3b8145", "#569650", "#79aa5c", "#a2c477"];

  function leaf(x, y, rx, ry, color, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function bush(x, y, s = 1, bright = false) {
    ctx.fillStyle = "rgba(12,48,30,.78)";
    ctx.beginPath();
    ctx.ellipse(x, y + 1.2 * s, 4.5 * s, 2.4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    const count = 7;
    for (let j = 0; j < count; j++) {
      const a = R(0, Math.PI * 2);
      const d = R(.3, 4.2) * s;
      const lx = x + Math.cos(a) * d;
      const ly = y + Math.sin(a) * d * .55 - R(0, 2) * s;
      let ci = Math.floor(R(1, 6));
      if (bright && lx > x) ci = Math.min(6, ci + 1);
      leaf(lx, ly, R(1.2, 2.5) * s, R(.65, 1.35) * s, leafColors[ci], R(-1.2, 1.2));
    }
  }

  function vine(x, y, len, s = 1) {
    const drift = R(-5, 5) * s;
    ctx.strokeStyle = "rgba(31,91,47,.85)";
    ctx.lineWidth = .75 * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x - drift, y + len * .3, x + drift * 1.4, y + len * .65, x + drift, y + len);
    ctx.stroke();
    for (let k = 4; k < len; k += R(3.5, 5.5)) {
      const t = k / len;
      const xx = x + drift * t + Math.sin(t * 8) * 1.2;
      const side = (Math.floor(k / 4) % 2) ? 1 : -1;
      leaf(xx + side * 1.4 * s, y + k, 1.65 * s, .8 * s, pick(leafColors.slice(2, 7)), side * .6);
    }
  }

  function gardenEdge(q, v, lush = 1, pale = false) {
    const l = point(q, 0, v);
    const r = point(q, 1, v);
    const width = Math.hypot(r.x - l.x, r.y - l.y);
    const n = Math.max(3, Math.ceil(width / 3.4));

    for (let i = 0; i < n; i++) {
      if (R() < .16 * lush) {
        const p = mix(l, r, (i + .5) / n);
        vine(p.x, p.y + 1, R(7, 20) * lush, R(.55, .9));
      }
    }

    polygon([
      A(l.x - .6, l.y - .4), A(r.x + .8, r.y - .4),
      A(r.x + 1.2, r.y + 2.7), A(l.x - 1, l.y + 2.7)
    ], pale ? "#b8ccc2" : "#8da9a2");
    ctx.strokeStyle = "rgba(31,67,67,.5)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(l.x, l.y + 3);
    ctx.lineTo(r.x + 1, r.y + 3);
    ctx.stroke();
    ctx.strokeStyle = "rgba(226,246,232,.54)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(l.x, l.y - 1.6);
    ctx.lineTo(r.x, r.y - 1.6);
    ctx.stroke();

    for (let i = 0; i <= n; i++) {
      if (R() > Math.min(.97, .8 * lush)) continue;
      const p = mix(l, r, (i + R(-.25, .25)) / n);
      const scale = R(.55, 1.03) * (.72 + .36 * v) * Math.min(1.25, lush);
      bush(p.x, p.y - R(1.1, 2.9), scale, true);
    }
  }

  function glassFace(q, colors, rows, cols, dark = false) {
    const xs = q.map(p => p.x), ys = q.map(p => p.y);
    const x0 = Math.min(...xs), x1 = Math.max(...xs);
    const y0 = Math.min(...ys), y1 = Math.max(...ys);

    ctx.save();
    trace(q);
    ctx.clip();

    g = ctx.createLinearGradient(x0, y0, x1, y1 * .7);
    colors.forEach((c, i) => g.addColorStop(i / (colors.length - 1), c));
    ctx.fillStyle = g;
    ctx.fillRect(x0 - 3, y0 - 3, x1 - x0 + 6, y1 - y0 + 6);

    // Individually varied mirrored panels.
    for (let row = 0; row < rows; row++) {
      for (let col = 0; col < cols; col++) {
        const u0 = col / cols, u1 = (col + 1) / cols;
        const v0 = row / rows, v1 = (row + 1) / rows;
        const light = R();
        ctx.fillStyle = light > .56
          ? `rgba(224,249,245,${R(.015, dark ? .07 : .14)})`
          : `rgba(15,65,88,${R(.015, dark ? .14 : .085)})`;
        trace([
          point(q, u0, v0), point(q, u1, v0),
          point(q, u1, v1), point(q, u0, v1)
        ]);
        ctx.fill();
      }
    }

    // Reflected cloud banks and open sky.
    ctx.save();
    ctx.globalAlpha = dark ? .1 : .17;
    ctx.fillStyle = "#f3fffa";
    ctx.translate(x0, y0 + 65);
    ctx.rotate(-.17);
    for (let i = 0; i < 9; i++) {
      ctx.beginPath();
      ctx.ellipse(R(-30, x1 - x0 + 40), R(-15, 135), R(18, 55), R(2, 7), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Ghostlike reflection of neighboring city buildings.
    ctx.fillStyle = dark ? "rgba(14,50,62,.19)" : "rgba(24,79,91,.13)";
    for (let i = 0; i < 19; i++) {
      const bx = R(x0 - 10, x1 + 5);
      const bw = R(3, 11);
      const bh = R(15, 75);
      ctx.fillRect(bx, y1 - bh - R(0, 28), bw, bh + 40);
      if (R() < .35) {
        ctx.fillStyle = "rgba(218,242,234,.1)";
        ctx.fillRect(bx + 1, y1 - bh - 20, 1, bh);
        ctx.fillStyle = dark ? "rgba(14,50,62,.19)" : "rgba(24,79,91,.13)";
      }
    }

    // Long reflected highlights.
    const sheen = ctx.createLinearGradient(x0, 0, x1, 0);
    sheen.addColorStop(0, "rgba(255,255,255,0)");
    sheen.addColorStop(.58, "rgba(240,255,249,.03)");
    sheen.addColorStop(.7, "rgba(255,255,246,.27)");
    sheen.addColorStop(.77, "rgba(255,255,255,.025)");
    sheen.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(x0, y0, x1 - x0, y1 - y0);

    // Fine structural grid.
    for (let c = 0; c <= cols; c++) {
      const u = c / cols;
      const a = point(q, u, 0), b = point(q, u, 1);
      ctx.strokeStyle = c % 4 === 0 ? "rgba(21,66,78,.37)" : "rgba(219,244,241,.26)";
      ctx.lineWidth = c % 4 === 0 ? .8 : .48;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    for (let r = 0; r <= rows; r++) {
      const v = r / rows;
      const a = point(q, 0, v), b = point(q, 1, v);
      ctx.strokeStyle = r % 3 === 0 ? "rgba(31,74,81,.37)" : "rgba(213,240,236,.25)";
      ctx.lineWidth = r % 3 === 0 ? .7 : .42;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
    }
    ctx.restore();

    trace(q);
    ctx.strokeStyle = dark ? "rgba(165,204,201,.55)" : "rgba(218,244,235,.8)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
  }

  function tower(cfg) {
    glassFace(cfg.side, cfg.sideColors, cfg.rows, 4, true);

    for (let r = cfg.every; r < cfg.rows; r += cfg.every + 1) {
      gardenEdge(cfg.side, r / cfg.rows, .63, false);
    }

    glassFace(cfg.front, cfg.frontColors, cfg.rows, cfg.cols, false);

    for (let r = cfg.every - 1; r < cfg.rows - 1; r += cfg.every) {
      gardenEdge(cfg.front, r / cfg.rows, r % (cfg.every * 3) === 0 ? 1.28 : 1, true);
    }

    // Occasional smaller planted recesses between the principal terraces.
    for (let i = 0; i < cfg.rows * .55; i++) {
      const u = R(.08, .92), v = R(.15, .91);
      const p = point(cfg.front, u, v);
      if (R() < .58) bush(p.x, p.y, R(.45, .8), true);
      if (R() < .22) vine(p.x, p.y, R(5, 13), .55);
    }

    polygon(cfg.roof, "#9eb9ad", "rgba(230,248,232,.8)", .8);
    const roofL = cfg.roof[0], roofR = cfg.roof[2];
    for (let i = 0; i < 12; i++) {
      const p = mix(roofL, roofR, i / 11);
      bush(p.x, p.y - 1, R(.55, .9), true);
    }

    ctx.strokeStyle = "rgba(239,255,244,.78)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cfg.front[0].x, cfg.front[0].y);
    ctx.lineTo(cfg.front[3].x, cfg.front[3].y);
    ctx.moveTo(cfg.front[1].x, cfg.front[1].y);
    ctx.lineTo(cfg.front[2].x, cfg.front[2].y);
    ctx.stroke();
  }

  // Left residential tower.
  tower({
    side: [A(98, 124), A(116, 108), A(89, 414), A(67, 396)],
    front: [A(116, 108), A(158, 96), A(183, 414), A(89, 414)],
    roof: [A(98, 124), A(116, 108), A(158, 96), A(142, 114)],
    rows: 24, cols: 7, every: 3,
    sideColors: ["#355f70", "#72999d", "#315d6c", "#779c98"],
    frontColors: ["#7fb8c5", "#d2e8df", "#528da0", "#b1d3ca"]
  });

  // Right tower, slightly more open and corporate in character.
  tower({
    side: [A(395, 113), A(409, 128), A(439, 375), A(417, 394)],
    front: [A(357, 100), A(395, 113), A(417, 394), A(326, 408)],
    roof: [A(357, 100), A(374, 94), A(409, 128), A(395, 113)],
    rows: 22, cols: 7, every: 3,
    sideColors: ["#386879", "#86adb0", "#3c6f7c", "#729a98"],
    frontColors: ["#b2d9d9", "#6da6b8", "#d4e9df", "#568da0"]
  });

  // Central, tallest vertical forest.
  tower({
    side: [A(218, 69), A(239, 49), A(200, 421), A(170, 400)],
    front: [A(239, 49), A(283, 39), A(330, 405), A(200, 421)],
    roof: [A(218, 69), A(239, 49), A(283, 39), A(264, 61)],
    rows: 30, cols: 9, every: 3,
    sideColors: ["#294f64", "#618e9b", "#315e70", "#82a6a3"],
    frontColors: ["#8bc4d1", "#e0eee4", "#4f8da6", "#b9dcd5"]
  });

  // Rooftop spire and a tiny sun glint.
  ctx.strokeStyle = "rgba(217,242,232,.85)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(262, 43);
  ctx.lineTo(260, 21);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,225,.9)";
  ctx.beginPath();
  ctx.arc(260, 21, 1.35, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,238,.45)";
  ctx.lineWidth = .6;
  ctx.beginPath();
  ctx.moveTo(255, 21);
  ctx.lineTo(265, 21);
  ctx.moveTo(260, 16);
  ctx.lineTo(260, 26);
  ctx.stroke();

  // Podiums and the ecological corridor at ground level.
  polygon([A(79, 405), A(181, 403), A(202, 421), A(75, 431)], "rgba(57,87,80,.85)");
  polygon([A(183, 405), A(329, 393), A(353, 417), A(170, 435)], "rgba(66,98,91,.88)");
  polygon([A(329, 397), A(419, 383), A(443, 404), A(337, 423)], "rgba(59,92,84,.82)");
  ctx.strokeStyle = "rgba(189,214,193,.55)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(178, 420);
  ctx.lineTo(344, 404);
  ctx.stroke();

  function crownBlob(x, y, r, palette, detail = 5) {
    const pts = [];
    const count = 15;
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2;
      const rr = r * R(.79, 1.14);
      pts.push(A(x + Math.cos(a) * rr, y + Math.sin(a) * rr * .82));
    }
    const grad = ctx.createRadialGradient(x + r * .28, y - r * .38, r * .05, x, y, r * 1.15);
    grad.addColorStop(0, palette[2]);
    grad.addColorStop(.48, palette[1]);
    grad.addColorStop(1, palette[0]);
    polygon(pts, grad);
    for (let i = 0; i < detail; i++) {
      const a = R(0, Math.PI * 2), d = R(.15, .85) * r;
      leaf(
        x + Math.cos(a) * d,
        y + Math.sin(a) * d * .7,
        R(.8, 1.7) * Math.max(.55, r / 15),
        R(.45, .9) * Math.max(.55, r / 15),
        pick(palette),
        R(-1.2, 1.2)
      );
    }
  }

  function tree(x, y, s, foreground = false) {
    const h = 35 * s;
    ctx.strokeStyle = foreground ? "#294331" : "#3b543d";
    ctx.lineCap = "round";
    ctx.lineWidth = 3.6 * s;
    ctx.beginPath();
    ctx.moveTo(x, y + 3 * s);
    ctx.quadraticCurveTo(x - 2 * s, y - h * .55, x + 1.5 * s, y - h);
    ctx.stroke();
    ctx.lineWidth = 1.3 * s;
    for (let j = 0; j < 4; j++) {
      const side = j % 2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x, y - h * R(.42, .76));
      ctx.lineTo(x + side * R(9, 18) * s, y - h * R(.85, 1.18));
      ctx.stroke();
    }

    const palette = foreground
      ? ["#123c2a", "#28633a", "#65994d"]
      : ["#255239", "#477b45", "#7da359"];
    const cy = y - h;
    crownBlob(x, cy, 15 * s, palette, foreground ? 12 : 5);
    for (let j = 0; j < 8; j++) {
      const a = j / 8 * Math.PI * 2 + R(-.25, .25);
      const d = R(8, 15) * s;
      crownBlob(
        x + Math.cos(a) * d,
        cy + Math.sin(a) * d * .6,
        R(8, 13) * s,
        palette,
        foreground ? 8 : 3
      );
    }
  }

  // Middle-distance trees partly veil the towers' bases.
  for (let i = 0; i < 45; i++) {
    const x = R(-15, 527);
    const y = R(388, 459);
    if (x > 235 && x < 303 && y > 414 && R() < .78) continue;
    tree(x, y, R(.35, .72), false);
  }

  // Low shrubs along the buildings and paths.
  for (let i = 0; i < 135; i++) {
    const x = R(-10, 522), y = R(397, 494);
    if (x > 238 && x < 294 && y > 424 && R() < .8) continue;
    bush(x, y, R(1.1, 2.6), true);
  }

  // Small pedestrians give the landscape scale.
  function person(x, y, s, color) {
    ctx.fillStyle = "rgba(24,42,38,.22)";
    ctx.beginPath();
    ctx.ellipse(x + 2 * s, y + 1.5 * s, 3 * s, .8 * s, -.25, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2 * s;
    ctx.beginPath();
    ctx.moveTo(x, y - 4 * s);
    ctx.lineTo(x, y);
    ctx.moveTo(x, y - 2.7 * s);
    ctx.lineTo(x - 1.7 * s, y - 1.2 * s);
    ctx.moveTo(x, y);
    ctx.lineTo(x - 1.3 * s, y + 2.5 * s);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 1.5 * s, y + 2.3 * s);
    ctx.stroke();
    ctx.fillStyle = "#d5b28b";
    ctx.beginPath();
    ctx.arc(x, y - 5.2 * s, 1.15 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  person(284, 450, .72, "#e3d9b4");
  person(279, 453, .65, "#446e73");
  person(257, 483, .9, "#d7ddd0");

  // Foreground framing trees, with individually articulated foliage.
  tree(24, 503, 1.62, true);
  tree(73, 516, 1.18, true);
  tree(480, 503, 1.72, true);
  tree(431, 515, 1.17, true);
  tree(367, 492, .88, true);
  tree(161, 488, .78, true);

  // Foreground leaf litter, grasses, and deep understory.
  for (let i = 0; i < 180; i++) {
    const x = R(-8, 520), y = R(482, 520);
    if (x > 226 && x < 280) continue;
    leaf(x, y, R(1.5, 4.2), R(.7, 1.8), pick(leafColors.slice(0, 6)), R(-1.4, 1.4));
  }
  ctx.strokeStyle = "rgba(121,154,82,.52)";
  ctx.lineWidth = .65;
  for (let i = 0; i < 75; i++) {
    const x = R(0, 512), y = R(493, 517);
    if (x > 225 && x < 280) continue;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + R(-2, 2), y - 4, x + R(-4, 4), y - R(5, 11));
    ctx.stroke();
  }

  // A few birds in the open sky.
  ctx.strokeStyle = "rgba(33,78,96,.55)";
  ctx.lineWidth = .85;
  [[338, 153, 2.5], [347, 148, 2], [354, 155, 1.7]].forEach(([x, y, s]) => {
    ctx.beginPath();
    ctx.moveTo(x - s * 2, y);
    ctx.quadraticCurveTo(x - s, y - s, x, y);
    ctx.quadraticCurveTo(x + s, y - s, x + s * 2, y);
    ctx.stroke();
  });

  // Gentle photographic vignette and fine grain.
  const vignette = ctx.createRadialGradient(260, 237, 145, 256, 256, 370);
  vignette.addColorStop(0, "rgba(4,29,34,0)");
  vignette.addColorStop(.72, "rgba(4,29,34,.015)");
  vignette.addColorStop(1, "rgba(4,26,29,.19)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  ctx.globalAlpha = .027;
  for (let i = 0; i < 1700; i++) {
    ctx.fillStyle = R() > .5 ? "#ffffff" : "#102c35";
    ctx.fillRect(R(0, 512), R(0, 512), R(.3, .9), R(.3, .9));
  }
  ctx.globalAlpha = 1;
}