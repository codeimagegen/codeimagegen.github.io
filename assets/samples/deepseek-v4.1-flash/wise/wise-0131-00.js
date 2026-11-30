async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- deterministic randomness ----------
  let seed = 7919;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rr = (a, b) => a + (b - a) * rnd();
  const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

  function curvePts(x0, y0, x1, y1, x2, y2, n, noise) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, mt = 1 - t;
      let x = mt * mt * x0 + 2 * mt * t * x1 + t * t * x2;
      let y = mt * mt * y0 + 2 * mt * t * y1 + t * t * y2;
      if (noise) { x += rr(-noise, noise); y += rr(-noise, noise); }
      pts.push([x, y]);
    }
    return pts;
  }

  function taper(pts, w0, w1, fill) {
    const n = pts.length, L = [], R = [];
    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1; dx /= len; dy /= len;
      const t = i / (n - 1);
      const hw = (w0 + (w1 - w0) * t) / 2;
      L.push([p[0] - dy * hw, p[1] + dx * hw]);
      R.push([p[0] + dy * hw, p[1] - dx * hw]);
    }
    ctx.beginPath();
    ctx.moveTo(L[0][0], L[0][1]);
    for (let i = 1; i < n; i++) ctx.lineTo(L[i][0], L[i][1]);
    for (let i = n - 1; i >= 0; i--) ctx.lineTo(R[i][0], R[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // ================= SKY =================
  const sky = ctx.createLinearGradient(0, 0, 0, 400);
  sky.addColorStop(0, '#5f9bca');
  sky.addColorStop(0.30, '#9dc2da');
  sky.addColorStop(0.60, '#cfd6c6');
  sky.addColorStop(0.82, '#eaddc0');
  sky.addColorStop(1, '#f3e6c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 400);

  // sun glow
  let g = ctx.createRadialGradient(392, 78, 0, 392, 78, 270);
  g.addColorStop(0, 'rgba(255,250,225,0.95)');
  g.addColorStop(0.12, 'rgba(255,244,205,0.55)');
  g.addColorStop(0.42, 'rgba(255,238,190,0.16)');
  g.addColorStop(1, 'rgba(255,238,190,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, 400);

  g = ctx.createRadialGradient(392, 78, 0, 392, 78, 24);
  g.addColorStop(0, 'rgba(255,253,240,1)');
  g.addColorStop(0.6, 'rgba(255,248,220,0.92)');
  g.addColorStop(1, 'rgba(255,246,210,0)');
  ctx.fillStyle = g; ctx.beginPath(); ctx.arc(392, 78, 24, 0, 7); ctx.fill();

  // clouds
  function cloud(cx, cy, rx, ry, alpha) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const cg = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    cg.addColorStop(0, `rgba(255,252,246,${alpha})`);
    cg.addColorStop(0.55, `rgba(255,250,240,${alpha * 0.45})`);
    cg.addColorStop(1, 'rgba(255,250,240,0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, 7); ctx.fill();
    ctx.restore();
  }
  cloud(78, 62, 86, 24, 0.55);
  cloud(168, 46, 62, 16, 0.40);
  cloud(300, 100, 110, 26, 0.34);
  cloud(452, 148, 78, 18, 0.30);
  cloud(240, 168, 90, 20, 0.22);

  // ================= DISTANT RIDGES =================
  function ridge(baseY, amp, phase, color, alpha) {
    ctx.beginPath();
    ctx.moveTo(-12, 420);
    for (let x = -12; x <= W + 12; x += 5) {
      const y = baseY - amp * (
        Math.sin((x + phase) * 0.013) * 0.6 +
        Math.sin((x + phase) * 0.029 + 1.7) * 0.32 +
        Math.sin((x + phase) * 0.006 + 0.5) * 0.9
      );
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W + 12, 420);
    ctx.closePath();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.fill();
    ctx.globalAlpha = 1;
  }
  ridge(298, 17, 0, '#9db3c6', 0.60);
  ridge(315, 12, 140, '#8fa8a2', 0.65);
  ridge(330, 8, 320, '#8ba06d', 0.80);

  // horizon haze
  const hz = ctx.createLinearGradient(0, 292, 0, 344);
  hz.addColorStop(0, 'rgba(238,230,208,0)');
  hz.addColorStop(1, 'rgba(238,230,208,0.78)');
  ctx.fillStyle = hz;
  ctx.fillRect(0, 292, W, 52);

  // ================= GROUND =================
  const gg = ctx.createLinearGradient(0, 328, 0, 512);
  gg.addColorStop(0, '#c8b98c');
  gg.addColorStop(0.22, '#cdbc8c');
  gg.addColorStop(0.58, '#b8a374');
  gg.addColorStop(1, '#87734b');
  ctx.fillStyle = gg;
  ctx.fillRect(0, 328, W, 184);

  for (let i = 0; i < 2600; i++) {
    const x = rr(0, W);
    const y = 332 + Math.pow(rnd(), 0.72) * 180;
    const a = rr(0.03, 0.14);
    ctx.strokeStyle = rnd() < 0.5 ? `rgba(118,98,62,${a})` : `rgba(222,206,166,${a})`;
    ctx.lineWidth = rr(0.6, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(-9, 9), y + rr(-1.6, 1.6));
    ctx.stroke();
  }

  // ================= BACKGROUND ELEMENTS =================
  function cypress(x, baseY, h, w, col, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.bezierCurveTo(x - w, baseY - h * 0.42, x - w * 0.45, baseY - h * 0.88, x, baseY - h);
    ctx.bezierCurveTo(x + w * 0.45, baseY - h * 0.88, x + w, baseY - h * 0.42, x, baseY);
    ctx.closePath();
    ctx.fillStyle = col;
    ctx.fill();
    ctx.restore();
  }
  cypress(52, 350, 62, 11, '#4c5c3c', 0.75);
  cypress(76, 352, 48, 9, '#546544', 0.65);
  cypress(112, 348, 40, 8, '#5b6c4a', 0.55);

  // broken column (ruin)
  (function column(x, baseY, h, w, c1, c2, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    const cg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    cg.addColorStop(0, c2);
    cg.addColorStop(0.32, c1);
    cg.addColorStop(0.75, c1);
    cg.addColorStop(1, c2);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.moveTo(x - w / 2, baseY);
    ctx.lineTo(x - w * 0.44, baseY - h);
    ctx.lineTo(x - w * 0.15, baseY - h * 0.94);
    ctx.lineTo(x + w * 0.10, baseY - h * 1.01);
    ctx.lineTo(x + w * 0.44, baseY - h * 0.92);
    ctx.lineTo(x + w / 2, baseY);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(96,84,64,0.30)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 5; i++) {
      const fx = x - w / 2 + (w * i) / 5;
      ctx.beginPath();
      ctx.moveTo(fx, baseY - 2);
      ctx.lineTo(fx + (i - 2.5) * 0.4, baseY - h * 0.94);
      ctx.stroke();
    }
    // base plinth
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.72, baseY + 3);
    ctx.lineTo(x - w * 0.60, baseY - 5);
    ctx.lineTo(x + w * 0.60, baseY - 5);
    ctx.lineTo(x + w * 0.72, baseY + 3);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  })(444, 352, 66, 24, '#d6cab0', '#a89b80', 0.82);

  // fallen drum
  ctx.save();
  ctx.globalAlpha = 0.75;
  const dg = ctx.createLinearGradient(398, 348, 398, 364);
  dg.addColorStop(0, '#d9ceb4');
  dg.addColorStop(1, '#a2957a');
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.ellipse(404, 356, 15, 8, -0.12, 0, 7);
  ctx.fill();
  ctx.restore();

  // ================= TREE SHADOW =================
  ctx.save();
  ctx.translate(266, 444);
  ctx.scale(1, 0.22);
  const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, 172);
  sg.addColorStop(0, 'rgba(56,42,22,0.52)');
  sg.addColorStop(0.55, 'rgba(56,42,22,0.24)');
  sg.addColorStop(1, 'rgba(56,42,22,0)');
  ctx.fillStyle = sg;
  ctx.beginPath(); ctx.arc(0, 0, 172, 0, 7); ctx.fill();
  ctx.restore();

  // ================= TRUNK =================
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(216, 440);
  ctx.bezierCurveTo(208, 412, 194, 386, 207, 357);
  ctx.bezierCurveTo(218, 333, 201, 315, 222, 293);
  ctx.lineTo(266, 291);
  ctx.bezierCurveTo(288, 310, 293, 333, 284, 357);
  ctx.bezierCurveTo(276, 383, 297, 412, 288, 440);
  ctx.closePath();

  const tg = ctx.createLinearGradient(200, 300, 300, 440);
  tg.addColorStop(0, '#94836a');
  tg.addColorStop(0.42, '#75644a');
  tg.addColorStop(1, '#54452f');
  ctx.fillStyle = tg;
  ctx.fill();
  ctx.clip();

  // bark texture
  for (let i = 0; i < 620; i++) {
    const x = rr(188, 306), y = rr(286, 444);
    const len = rr(5, 26);
    const dark = rnd() < 0.56;
    ctx.strokeStyle = dark
      ? `rgba(58,46,32,${rr(0.07, 0.30)})`
      : `rgba(196,180,148,${rr(0.05, 0.22)})`;
    ctx.lineWidth = rr(0.7, 2.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rr(-4, 4), y + len * 0.5, x + rr(-7, 7), y + len);
    ctx.stroke();
  }
  // knots
  for (let k = 0; k < 4; k++) {
    const kx = rr(215, 282), ky = rr(320, 425), kr = rr(3, 7);
    ctx.beginPath();
    ctx.ellipse(kx, ky, kr, kr * rr(1.2, 2.0), rr(-0.4, 0.4), 0, 7);
    ctx.fillStyle = 'rgba(48,38,26,0.55)';
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(kx - 0.8, ky - 1.2, kr * 0.5, kr * 0.8, 0, 0, 7);
    ctx.fillStyle = 'rgba(178,162,132,0.28)';
    ctx.fill();
  }
  // right side rim light
  const rim = ctx.createLinearGradient(255, 0, 300, 0);
  rim.addColorStop(0, 'rgba(255,236,190,0)');
  rim.addColorStop(1, 'rgba(255,236,190,0.32)');
  ctx.fillStyle = rim;
  ctx.fillRect(240, 280, 70, 170);

  ctx.restore();

  // trunk outline
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(216, 440);
  ctx.bezierCurveTo(208, 412, 194, 386, 207, 357);
  ctx.bezierCurveTo(218, 333, 201, 315, 222, 293);
  ctx.strokeStyle = 'rgba(58,46,30,0.45)';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();

  // ================= BRANCHES =================
  function branch(x0, y0, x1, y1, x2, y2, w0, w1, noise) {
    const pts = curvePts(x0, y0, x1, y1, x2, y2, 16, noise);
    const bg = ctx.createLinearGradient(x0, y0, x2, y2);
    bg.addColorStop(0, '#5e4f39');
    bg.addColorStop(0.55, '#6f5e45');
    bg.addColorStop(1, '#8d7c5e');
    taper(pts, w0, w1, bg);
  }

  branch(232, 302, 200, 281, 152, 240, 26, 12, 1.2);
  branch(152, 240, 120, 226, 88, 220, 12, 5, 1.0);
  branch(262, 300, 301, 276, 346, 246, 26, 12, 1.2);
  branch(346, 246, 380, 233, 412, 224, 12, 5, 1.0);
  branch(250, 296, 248, 256, 253, 214, 23, 9, 0.9);
  branch(253, 214, 256, 186, 250, 160, 9, 4, 0.8);
  branch(226, 320, 190, 302, 158, 284, 14, 6, 1.0);
  branch(158, 284, 134, 274, 112, 263, 6, 3, 0.8);
  branch(274, 322, 311, 306, 343, 291, 14, 6, 1.0);
  branch(343, 291, 369, 283, 393, 273, 6, 3, 0.8);
  branch(170, 254, 152, 232, 141, 206, 8, 3, 0.8);
  branch(332, 258, 350, 234, 358, 209, 8, 3, 0.8);
  branch(214, 348, 186, 338, 164, 332, 9, 3, 0.8);
  branch(288, 350, 316, 340, 338, 333, 9, 3, 0.8);

  // ================= FOLIAGE =================
  const clusters = [
    [92, 232, 58, 44], [140, 190, 68, 50], [196, 160, 74, 54],
    [258, 142, 80, 58], [320, 158, 76, 56], [378, 192, 66, 50],
    [420, 238, 54, 40], [112, 276, 54, 40], [168, 238, 66, 48],
    [232, 212, 74, 54], [298, 214, 70, 52], [356, 246, 60, 46],
    [148, 300, 50, 34], [240, 288, 62, 42], [320, 296, 52, 36],
    [196, 262, 60, 44], [80, 200, 44, 34], [432, 200, 38, 30]
  ];

  // base canopy mass (soft dark under-layer)
  for (const [cx, cy, rx, ry] of clusters) {
    const bg2 = ctx.createRadialGradient(cx, cy + ry * 0.25, 0, cx, cy + ry * 0.25, rx * 1.15);
    bg2.addColorStop(0, 'rgba(44,56,32,0.50)');
    bg2.addColorStop(0.62, 'rgba(44,56,32,0.24)');
    bg2.addColorStop(1, 'rgba(44,56,32,0)');
    ctx.fillStyle = bg2;
    ctx.save();
    ctx.translate(cx, cy + ry * 0.25);
    ctx.scale(1, ry / rx);
    ctx.beginPath(); ctx.arc(0, 0, rx * 1.15, 0, 7); ctx.fill();
    ctx.restore();
  }

  // individual leaves
  for (let ci = 0; ci < clusters.length; ci++) {
    const [cx, cy, rx, ry] = clusters[ci];
    const count = Math.round(rx * ry * 0.042);
    for (let i = 0; i < count; i++) {
      const a = rnd() * Math.PI * 2;
      const rad = Math.sqrt(rnd());
      const px = cx + Math.cos(a) * rx * rad;
      const py = cy + Math.sin(a) * ry * rad;

      const t = clamp(((px - 50) / 400) * 0.42 + ((335 - py) / 250) * 0.58, 0, 1);
      const lum = 15 + 46 * t + rr(-8, 8);
      const hue = 68 + rr(0, 30);
      const sat = 12 + rr(0, 30) + (1 - t) * 12;

      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(rr(-Math.PI, Math.PI));
      const l = rr(7, 13.5), wd = rr(2.1, 3.7);
      ctx.beginPath();
      ctx.ellipse(0, 0, l / 2, wd / 2, 0, 0, Math.PI * 2);
      ctx.fillStyle = `hsl(${hue},${sat}%,${clamp(lum, 8, 82)}%)`;
      ctx.fill();
      ctx.restore();
    }
  }

  // sunlit leaf highlights
  for (let i = 0; i < 260; i++) {
    const cx = rr(150, 440), cy = rr(70, 290);
    const t = clamp(((cx - 120) / 340) * 0.5 + ((300 - cy) / 260) * 0.5, 0, 1);
    if (rnd() > t * 1.15) continue;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rr(-Math.PI, Math.PI));
    ctx.beginPath();
    ctx.ellipse(0, 0, rr(4, 8), rr(1.4, 2.6), 0, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${rr(62, 88)}, ${rr(20, 45)}%, ${rr(58, 76)}%, ${rr(0.5, 0.9)})`;
    ctx.fill();
    ctx.restore();
  }

  // olives
  for (let i = 0; i < 46; i++) {
    const cl = clusters[Math.floor(rnd() * clusters.length)];
    const a = rnd() * Math.PI * 2;
    const rad = Math.sqrt(rnd()) * 0.85;
    const px = cl[0] + Math.cos(a) * cl[2] * rad;
    const py = cl[1] + Math.sin(a) * cl[3] * rad;
    if (py < 120 || py > 320) continue;
    ctx.save();
    ctx.translate(px, py);
    ctx.rotate(rr(-1.2, 1.2));
    ctx.beginPath();
    ctx.ellipse(0, 0, rr(2.6, 4.2), rr(2.0, 3.2), 0, 0, Math.PI * 2);
    ctx.fillStyle = `hsl(${rr(62, 84)}, ${rr(22, 38)}%, ${rr(18, 30)}%)`;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-0.8, -1.0, 1.1, 0.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(220,230,180,0.45)';
    ctx.fill();
    ctx.restore();
  }

  // canopy light & shade modelling
  ctx.save();
  let cg2 = ctx.createRadialGradient(336, 116, 0, 336, 116, 230);
  cg2.addColorStop(0, 'rgba(255,246,200,0.16)');
  cg2.addColorStop(1, 'rgba(255,246,200,0)');
  ctx.fillStyle = cg2;
  ctx.fillRect(0, 0, W, 380);

  cg2 = ctx.createRadialGradient(126, 300, 0, 126, 300, 210);
  cg2.addColorStop(0, 'rgba(30,40,20,0.20)');
  cg2.addColorStop(1, 'rgba(30,40,20,0)');
  ctx.fillStyle = cg2;
  ctx.fillRect(0, 60, W, 340);
  ctx.restore();

  // ================= FOREGROUND =================
  function grassBlade(x, baseY, h, col, lean) {
    ctx.strokeStyle = col;
    ctx.lineWidth = rr(0.9, 2.1);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + lean * 0.35, baseY - h * 0.6, x + lean, baseY - h);
    ctx.stroke();
  }

  for (let i = 0; i < 420; i++) {
    const x = rr(-6, W + 6);
    const baseY = rr(408, 522);
    const depth = clamp((baseY - 400) / 120, 0, 1);
    const h = rr(8, 20) + depth * 26;
    const hue = rr(52, 86);
    const sat = rr(18, 42);
    const lum = rr(18, 34) + depth * 16;
    grassBlade(x, baseY, h, `hsla(${hue},${sat}%,${lum}%,${rr(0.45, 0.9)})`, rr(-14, 14));
  }

  // straw / dry stalks
  for (let i = 0; i < 90; i++) {
    const x = rr(0, W), y = rr(400, 512);
    grassBlade(x, y + 10, rr(16, 42), `hsla(${rr(40, 52)}, ${rr(30, 55)}%, ${rr(38, 58)}%, ${rr(0.35, 0.7)})`, rr(-16, 16));
  }

  // pebbles
  for (let i = 0; i < 26; i++) {
    const x = rr(0, W), y = rr(400, 512);
    const r = rr(1.5, 5.5);
    const pg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, 0, x, y, r);
    pg.addColorStop(0, 'rgba(216,204,174,0.9)');
    pg.addColorStop(1, 'rgba(120,104,76,0.85)');
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * rr(0.55, 0.85), rr(-0.4, 0.4), 0, 7);
    ctx.fill();
  }

  // ================= ATMOSPHERE =================
  // warm light wash from upper right
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const wash = ctx.createRadialGradient(410, 90, 0, 410, 90, 420);
  wash.addColorStop(0, 'rgba(255,232,170,0.16)');
  wash.addColorStop(0.5, 'rgba(255,224,160,0.06)');
  wash.addColorStop(1, 'rgba(255,224,160,0)');
  ctx.fillStyle = wash;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // vignette
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.48, H * 0.30, W * 0.5, H * 0.5, H * 0.78);
  vg.addColorStop(0, 'rgba(40,30,14,0)');
  vg.addColorStop(1, 'rgba(40,30,14,0.34)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // subtle film grain
  for (let i = 0; i < 1600; i++) {
    const x = rnd() * W, y = rnd() * H;
    ctx.fillStyle = rnd() < 0.5
      ? `rgba(255,250,235,${rr(0.01, 0.05)})`
      : `rgba(40,32,18,${rr(0.01, 0.05)})`;
    ctx.fillRect(x, y, 1, 1);
  }
}