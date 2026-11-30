async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#92d7f2;";
  
  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  function poly(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();
  }

  function leafCluster(x, y, w, h, dense = 1) {
    const n = Math.floor(14 * dense);
    for (let i = 0; i < n; i++) {
      const px = x + rnd(-w / 2, w / 2);
      const py = y + rnd(-h / 2, h / 2);
      const r = rnd(3, 8) * dense;
      const shade = Math.floor(rnd(32, 82));
      const green = `hsl(${rnd(106, 144)},${rnd(42, 68)}%,${shade}%)`;
      ellipse(px + 1, py + 2, r, r * .72, "rgba(6,34,24,.20)");
      ellipse(px, py, r, r * .65, green, .97);
      if (Math.random() < .42) ellipse(px - r * .22, py - r * .28, r * .34, r * .2, "rgba(173,231,117,.42)");
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#3ba8e0");
  sky.addColorStop(.43, "#89d4ed");
  sky.addColorStop(.78, "#d4edf0");
  sky.addColorStop(1, "#d0e3d4");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // atmospheric glow
  const glow = ctx.createRadialGradient(385, 64, 5, 385, 64, 210);
  glow.addColorStop(0, "rgba(255,255,232,.72)");
  glow.addColorStop(.32, "rgba(255,255,244,.18)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Wispy clouds
  ctx.save();
  ctx.filter = "blur(7px)";
  for (let i = 0; i < 13; i++) {
    ellipse(rnd(-20, 530), rnd(50, 215), rnd(22, 70), rnd(2, 7), "rgba(255,255,255,.16)");
  }
  ctx.restore();

  // distant city
  const distant = [];
  for (let x = -5; x < 520;) {
    const bw = rnd(7, 18), bh = rnd(20, 88);
    distant.push({ x, bw, bh });
    x += bw + rnd(1, 4);
  }
  distant.forEach((b, i) => {
    const y = 315 - b.bh;
    const grad = ctx.createLinearGradient(b.x, y, b.x + b.bw, 315);
    grad.addColorStop(0, i % 3 ? "rgba(102,139,157,.62)" : "rgba(179,163,150,.58)");
    grad.addColorStop(1, "rgba(87,119,129,.72)");
    ctx.fillStyle = grad;
    ctx.fillRect(b.x, y, b.bw, b.bh);
    if (Math.random() < .3) {
      ctx.fillStyle = "rgba(224,243,242,.6)";
      ctx.fillRect(b.x + b.bw * .4, y - rnd(5, 22), 1, rnd(5, 22));
    }
    ctx.fillStyle = "rgba(214,235,227,.27)";
    for (let yy = y + 7; yy < 312; yy += 9) {
      for (let xx = b.x + 3; xx < b.x + b.bw - 1; xx += 5) {
        if (Math.random() < .48) ctx.fillRect(xx, yy, 1.5, 2);
      }
    }
  });

  // haze
  const haze = ctx.createLinearGradient(0, 245, 0, 355);
  haze.addColorStop(0, "rgba(224,245,242,.34)");
  haze.addColorStop(1, "rgba(221,238,220,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 230, W, 140);

  // Main towers utility
  function tower(left, top, right, bottom, lean, tone) {
    const roofL = left + lean, roofR = right + lean;
    const facade = [[left, bottom], [roofL, top], [roofR, top], [right, bottom]];
    const side = [[right, bottom], [roofR, top], [roofR + 17, top + 10], [right + 20, bottom]];
    const g = ctx.createLinearGradient(left, top, right, bottom);
    g.addColorStop(0, tone[0]);
    g.addColorStop(.42, tone[1]);
    g.addColorStop(1, tone[2]);
    poly(facade, g);
    poly(side, "rgba(17,65,79,.73)");
    ctx.strokeStyle = "rgba(205,246,250,.55)";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(roofL, top); ctx.lineTo(left, bottom); ctx.stroke();

    ctx.save();
    poly(facade, null);
    ctx.clip();

    // vertical glass mullions
    for (let x = left - 30; x < right + 25; x += 11) {
      ctx.strokeStyle = "rgba(209,247,250,.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + lean * .6, top);
      ctx.lineTo(x, bottom);
      ctx.stroke();
    }
    // glass horizontal rows
    for (let y = top + 15; y < bottom; y += 13) {
      ctx.strokeStyle = "rgba(211,247,251,.22)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(left + (bottom - y) * lean / (bottom - top), y);
      ctx.lineTo(right + (bottom - y) * lean / (bottom - top), y);
      ctx.stroke();
    }

    // reflected pale sky strips
    ctx.globalAlpha = .34;
    ctx.fillStyle = "#ddf8ee";
    for (let i = 0; i < 5; i++) {
      const x = left + 8 + i * ((right - left) / 5);
      ctx.beginPath();
      ctx.moveTo(x, bottom);
      ctx.lineTo(x + 7 + lean, top);
      ctx.lineTo(x + 13 + lean, top);
      ctx.lineTo(x + 5, bottom);
      ctx.fill();
    }
    ctx.restore();
    return facade;
  }

  // rear slender tower
  tower(334, 97, 409, 379, 10, ["#1b728f", "#66b5c9", "#164f6c"]);
  ctx.fillStyle = "rgba(221,248,246,.64)";
  poly([[344,97],[375,39],[400,98]], "rgba(161,225,233,.64)");
  ctx.strokeStyle = "rgba(218,251,252,.72)";
  ctx.beginPath(); ctx.moveTo(375,39); ctx.lineTo(375,5); ctx.stroke();

  // Left tower
  tower(46, 105, 196, 452, 19, ["#145d79", "#58a9bf", "#123f59"]);
  poly([[65,105],[123,35],[178,105]], "rgba(75,164,187,.95)", "rgba(215,247,244,.68)");
  ctx.strokeStyle = "rgba(221,250,248,.76)";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(123,35); ctx.lineTo(123,7); ctx.stroke();

  // Center iconic tower
  tower(190, 51, 351, 470, 13, ["#125977", "#53acc2", "#0b3e59"]);
  poly([[210,51],[270,5],[332,51]], "rgba(92,184,202,.92)", "rgba(225,250,246,.8)");
  ctx.strokeStyle = "rgba(230,252,247,.9)";
  ctx.beginPath(); ctx.moveTo(270,5); ctx.lineTo(270,-13); ctx.stroke();

  // right foreground tower
  tower(358, 139, 484, 462, -8, ["#17647e", "#62b7c7", "#10475e"]);
  poly([[350,139],[416,81],[488,139]], "rgba(90,176,190,.93)", "rgba(214,247,242,.75)");

  // Balcony ledges & lush cascading greenery
  function balcony(x1, x2, y, slant, foliage) {
    ctx.fillStyle = "rgba(222,243,232,.74)";
    poly([[x1, y], [x2, y], [x2 + 4, y + 5], [x1 + 3, y + 5]], "rgba(218,239,229,.83)");
    ctx.fillStyle = "rgba(31,79,58,.65)";
    ctx.fillRect(x1 + 2, y + 4, x2 - x1 + 3, 2);
    leafCluster((x1 + x2) / 2, y - 2, x2 - x1, 14, foliage);
    for (let i = 0; i < Math.floor((x2 - x1) / 19); i++) {
      const xx = x1 + 8 + i * 19 + rnd(-3, 4);
      const len = rnd(8, 27) * foliage;
      ctx.strokeStyle = `rgba(${rnd(20,45)},${rnd(84,135)},${rnd(44,76)},.9)`;
      ctx.lineWidth = rnd(1, 2.4);
      ctx.beginPath();
      ctx.moveTo(xx, y + 1);
      ctx.bezierCurveTo(xx - 4, y + len * .35, xx + 4, y + len * .6, xx - 2, y + len);
      ctx.stroke();
      if (Math.random() < .65) ellipse(xx - 2, y + len * .75, rnd(2, 4), rnd(4, 7), "rgba(57,132,57,.9)");
    }
  }

  // central staggered living terraces
  [
    [204,339,105,1], [207,342,289,1.2], [199,348,190,1],
    [201,346,147,1.15], [205,343,237,1.25], [208,340,97,1],
    [212,337,385,1.3], [216,334,55,1.05]
  ].forEach(a => balcony(a[0], a[1], a[2], 0, a[3]));

  // left tower terraces
  [
    [56,191,1.0],[53,239,1.3],[50,289,1.1],[48,341,1.25],[44,394,1.1]
  ].forEach(([x,y,f]) => balcony(x, x + 132, y, 0, f));

  // right tower terraces
  [
    [366,210,1],[365,257,1.15],[363,306,1.25],[360,358,1.15],[358,408,1.22]
  ].forEach(([x,y,f]) => balcony(x, x + 112, y, 0, f));

  // broad protruding sky gardens
  balcony(177, 360, 166, 0, 1.45);
  balcony(31, 212, 0, 1.38);
  balcony(344, 484, 0, 1.42);

  // foreground green park
  ctx.fillStyle = "#527e62";
  ctx.fillRect(0, 427, W, 85);
  const path = ctx.createLinearGradient(0, 0, W, 0);
  path.addColorStop(0, "#d8d5b5");
  path.addColorStop(1, "#f2eac8");
  ctx.strokeStyle = path;
  ctx.lineWidth = 11;
  ctx.beginPath();
  ctx.moveTo(40, 512);
  ctx.bezierCurveTo(99, 467, 142, 487, 203, 459);
  ctx.bezierCurveTo(273, 426, 312, 452, 385, 427);
  ctx.bezierCurveTo(428, 412, 465, 417, 518, 388);
  ctx.stroke();
  ctx.strokeStyle = "rgba(126,110,74,.35)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // ground trees, layered
  for (let layer = 0; layer < 3; layer++) {
    const base = 438 + layer * 22;
    for (let i = 0; i < 28; i++) {
      const x = rnd(-10, 522), y = base + rnd(-12, 20);
      const r = rnd(10, 24) * (1 + layer * .15);
      ellipse(x + 3, y + 5, r, r * .7, "rgba(18,53,35,.28)");
      leafCluster(x, y, r * 1.8, r * 1.15, 1.05);
    }
  }

  // delicate sunlight flare
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const flare = ctx.createRadialGradient(411, 73, 0, 411, 73, 70);
  flare.addColorStop(0, "rgba(255,255,213,.52)");
  flare.addColorStop(.18, "rgba(255,255,227,.18)");
  flare.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = flare;
  ctx.fillRect(341, 3, 140, 140);
  ctx.restore();

  // final subtle photographic color veil
  const vignette = ctx.createRadialGradient(256, 230, 200, 256, 250, 430);
  vignette.addColorStop(.58, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(7,35,43,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}