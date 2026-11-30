async function render(stage) {
  const W = 512, H = 512;
  const DPR = Math.min(window.devicePixelRatio || 1, 2);

  const canvas = document.createElement('canvas');
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  const ctx = canvas.getContext('2d');
  ctx.scale(DPR, DPR);
  stage.appendChild(canvas);

  /* deterministic random */
  let seed = 20240117;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

  /* ---------------- helpers ---------------- */
  function blob(cx, cy, rx, ry, stops, comp) {
    ctx.save();
    if (comp) ctx.globalCompositeOperation = comp;
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    for (let i = 0; i < stops.length; i++) g.addColorStop(stops[i][0], stops[i][1]);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function qbez(p0, c, p1) {
    return (t) => {
      const u = 1 - t;
      return {
        x: u * u * p0[0] + 2 * u * t * c[0] + t * t * p1[0],
        y: u * u * p0[1] + 2 * u * t * c[1] + t * t * p1[1]
      };
    };
  }

  function tapered(f, wf, N) {
    N = N || 44;
    const L = [], R = [];
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      const p = f(t);
      const a = f(Math.max(0, t - 0.004));
      const b = f(Math.min(1, t + 0.004));
      let dx = b.x - a.x, dy = b.y - a.y;
      const len = Math.hypot(dx, dy) || 1;
      dx /= len; dy /= len;
      const nx = -dy, ny = dx;
      const hw = wf(t) / 2;
      L.push([p.x + nx * hw, p.y + ny * hw]);
      R.push([p.x - nx * hw, p.y - ny * hw]);
    }
    const path = new Path2D();
    path.moveTo(L[0][0], L[0][1]);
    for (let i = 1; i < L.length; i++) path.lineTo(L[i][0], L[i][1]);
    for (let i = R.length - 1; i >= 0; i--) path.lineTo(R[i][0], R[i][1]);
    path.closePath();
    return path;
  }

  function poly(pts, fill) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function bezPath(p0, c0, c1, p1) {
    const p = new Path2D();
    p.moveTo(p0[0], p0[1]);
    p.bezierCurveTo(c0[0], c0[1], c1[0], c1[1], p1[0], p1[1]);
    return p;
  }

  function softStroke(path, color, layers) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    for (let i = 0; i < layers.length; i++) {
      ctx.lineWidth = layers[i][0];
      ctx.globalAlpha = layers[i][1];
      ctx.stroke(path);
    }
    ctx.restore();
  }

  const HZ = 350;
  const SX = 398, SY = 316;

  /* ================= SKY ================= */
  const sky = ctx.createLinearGradient(0, 0, 0, HZ + 14);
  sky.addColorStop(0.00, '#0a1428');
  sky.addColorStop(0.16, '#152a52');
  sky.addColorStop(0.34, '#37436e');
  sky.addColorStop(0.50, '#6a5573');
  sky.addColorStop(0.64, '#a3656a');
  sky.addColorStop(0.78, '#d1815d');
  sky.addColorStop(0.90, '#f2a967');
  sky.addColorStop(1.00, '#ffd29a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HZ + 14);

  /* sun bloom */
  const sg = ctx.createRadialGradient(SX, SY, 0, SX, SY, 260);
  sg.addColorStop(0.00, 'rgba(255,252,236,0.92)');
  sg.addColorStop(0.05, 'rgba(255,242,204,0.78)');
  sg.addColorStop(0.15, 'rgba(255,201,142,0.44)');
  sg.addColorStop(0.36, 'rgba(240,140,95,0.20)');
  sg.addColorStop(0.64, 'rgba(170,80,90,0.08)');
  sg.addColorStop(1.00, 'rgba(120,50,90,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, HZ + 14);

  ctx.beginPath(); ctx.arc(SX, SY, 20, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,244,212,0.85)'; ctx.fill();
  ctx.beginPath(); ctx.arc(SX, SY, 13, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255,255,247,1)'; ctx.fill();

  /* clouds */
  blob(96, 118, 200, 30, [[0, 'rgba(38,56,100,0.55)'], [0.55, 'rgba(46,62,104,0.26)'], [1, 'rgba(46,62,104,0)']]);
  blob(340, 92, 230, 26, [[0, 'rgba(32,48,88,0.52)'], [1, 'rgba(32,48,88,0)']]);
  blob(438, 162, 180, 22, [[0, 'rgba(120,92,122,0.42)'], [1, 'rgba(120,92,122,0)']]);
  blob(174, 202, 220, 25, [[0, 'rgba(158,104,110,0.46)'], [1, 'rgba(158,104,110,0)']]);
  blob(372, 246, 260, 30, [[0, 'rgba(232,152,112,0.40)'], [1, 'rgba(232,152,112,0)']]);
  blob(112, 286, 210, 23, [[0, 'rgba(250,176,120,0.34)'], [1, 'rgba(250,176,120,0)']]);
  blob(430, 302, 190, 20, [[0, 'rgba(255,214,150,0.42)'], [1, 'rgba(255,214,150,0)']]);
  blob(256, 172, 240, 18, [[0, 'rgba(90,100,140,0.22)'], [1, 'rgba(90,100,140,0)']]);

  /* horizon haze */
  const haze = ctx.createLinearGradient(0, 302, 0, HZ + 8);
  haze.addColorStop(0, 'rgba(255,198,146,0)');
  haze.addColorStop(1, 'rgba(255,206,160,0.62)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 302, W, HZ + 8 - 302);

  /* ================= WATER ================= */
  const wg = ctx.createLinearGradient(0, HZ, 0, H);
  wg.addColorStop(0.00, '#e6ad80');
  wg.addColorStop(0.05, '#b57f74');
  wg.addColorStop(0.16, '#726270');
  wg.addColorStop(0.36, '#43435a');
  wg.addColorStop(0.64, '#282c40');
  wg.addColorStop(1.00, '#12161f');
  ctx.fillStyle = wg;
  ctx.fillRect(0, HZ, W, H - HZ);

  /* distant shoreline */
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, HZ + 4);
  for (let x = 0; x <= W; x += 6) {
    const y = HZ - 1.2 * Math.sin(x * 0.055) - rnd() * 1.6;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, HZ + 4);
  ctx.closePath();
  ctx.fillStyle = 'rgba(52,48,72,0.70)';
  ctx.fill();
  ctx.restore();

  /* faint distant city */
  ctx.save();
  ctx.globalAlpha = 0.45;
  for (let i = 0; i < 30; i++) {
    const x = rnd() * W;
    const w = 2 + rnd() * 7;
    const h = 1 + rnd() * 9;
    ctx.fillStyle = 'rgba(58,54,82,0.8)';
    ctx.fillRect(x, HZ - h, w, h + 1);
  }
  ctx.restore();

  /* sun reflection */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 110; i++) {
    const t = Math.pow(rnd(), 1.35);
    const y = HZ + 1 + t * 152;
    const spread = 5 + t * 74;
    const x = SX + (rnd() - 0.5) * spread;
    const w = (1 - t) * 26 + 2;
    const a = (1 - t) * 0.28 * (0.35 + rnd() * 0.65);
    ctx.fillStyle = 'rgba(255,206,152,' + a.toFixed(3) + ')';
    ctx.fillRect(x - w / 2, y, w, 1 + rnd() * 1.8);
  }
  ctx.restore();

  /* ripples */
  for (let i = 0; i < 90; i++) {
    const t = rnd();
    const y = HZ + 3 + t * 155;
    const w = 18 + t * 90;
    const x = rnd() * W;
    ctx.fillStyle = 'rgba(16,20,34,' + (0.08 + t * 0.20).toFixed(3) + ')';
    ctx.fillRect(x - w / 2, y, w, 1 + t * 2);
  }

  /* ================= HALO BEHIND STATUE ================= */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const halo = ctx.createRadialGradient(268, 292, 10, 268, 292, 205);
  halo.addColorStop(0.00, 'rgba(255,196,140,0.34)');
  halo.addColorStop(0.35, 'rgba(255,150,110,0.16)');
  halo.addColorStop(0.70, 'rgba(230,110,100,0.06)');
  halo.addColorStop(1.00, 'rgba(200,90,100,0)');
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, W, HZ + 20);
  ctx.restore();

  /* ================= PEDESTAL ================= */
  function stoneGrad(x0, x1) {
    const g = ctx.createLinearGradient(x0, 0, x1, 0);
    g.addColorStop(0.00, '#1d1b25');
    g.addColorStop(0.22, '#2d2a37');
    g.addColorStop(0.50, '#484246');
    g.addColorStop(0.74, '#695e52');
    g.addColorStop(0.90, '#8d7c63');
    g.addColorStop(1.00, '#b9a27a');
    return g;
  }

  function stoneBlock(pts, x0, x1, top, bot, joint) {
    poly(pts, stoneGrad(x0, x1));
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
    ctx.clip();
    let row = 0;
    for (let y = top + joint; y < bot; y += joint) {
      ctx.fillStyle = 'rgba(10,9,14,0.42)';
      ctx.fillRect(0, y, W, 1.1);
      ctx.fillStyle = 'rgba(214,196,164,0.13)';
      ctx.fillRect(0, y + 1.1, W, 1);
      const off = (row % 2) * 15;
      for (let x = x0 - 24 + off; x < x1 + 24; x += 30) {
        ctx.fillStyle = 'rgba(10,9,14,0.30)';
        ctx.fillRect(x, y, 1, joint);
      }
      row++;
    }
    ctx.restore();
  }

  /* main shaft */
  stoneBlock([[180, 462], [332, 462], [346, 512], [166, 512]], 166, 346, 462, 512, 12);
  /* cornice */
  stoneBlock([[178, 450], [334, 450], [338, 462], [174, 462]], 174, 338, 450, 462, 6);
  /* upper shaft */
  stoneBlock([[192, 430], [320, 430], [326, 450], [186, 450]], 186, 326, 430, 450, 7);
  /* top slab */
  stoneBlock([[190, 422], [322, 422], [328, 430], [184, 430]], 184, 328, 422, 430, 4);

  /* warm rim on pedestal right edge */
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,196,132,0.16)';
  ctx.beginPath();
  ctx.moveTo(322, 422); ctx.lineTo(328, 430);
  ctx.lineTo(326, 450); ctx.lineTo(338, 462);
  ctx.lineTo(346, 512); ctx.lineTo(330, 512);
  ctx.lineTo(320, 462); ctx.lineTo(312, 450);
  ctx.lineTo(316, 430); ctx.closePath();
  ctx.fill();
  ctx.restore();

  /* contact shadow under the statue */
  const cs = ctx.createRadialGradient(256, 428, 2, 256, 428, 70);
  cs.addColorStop(0, 'rgba(6,10,12,0.72)');
  cs.addColorStop(1, 'rgba(6,10,12,0)');
  ctx.save();
  ctx.translate(256, 428);
  ctx.scale(1, 0.16);
  ctx.translate(-256, -428);
  ctx.fillStyle = cs;
  ctx.beginPath();
  ctx.arc(256, 428, 70, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  /* ================= STATUE ================= */
  const CX = 256;

  /* ---- crown rays ---- */
  const rayC = [CX, 254];
  const rayAngles = [195, 220, 245, 270, 295, 320, 345];
  const rayLens = [33, 35, 32, 30, 32, 35, 33];
  for (let i = 0; i < 7; i++) {
    const a = rayAngles[i] * Math.PI / 180;
    const L = rayLens[i];
    const br = 13;
    const dx = Math.cos(a), dy = Math.sin(a);
    const px = -dy, py = dx;
    const bx = rayC[0] + dx * br, by = rayC[1] + dy * br;
    const tx = rayC[0] + dx * (br + L), ty = rayC[1] + dy * (br + L);
    ctx.beginPath();
    ctx.moveTo(bx + px * 2.7, by + py * 2.7);
    ctx.quadraticCurveTo(
      bx + dx * L * 0.5 + px * 2.1, by + dy * L * 0.5 + py * 2.1,
      tx, ty
    );
    ctx.quadraticCurveTo(
      bx + dx * L * 0.5 - px * 2.1, by + dy * L * 0.5 - py * 2.1,
      bx - px * 2.7, by - py * 2.7
    );
    ctx.closePath();
    const rg = ctx.createLinearGradient(bx, by, tx, ty);
    rg.addColorStop(0, '#2f6058');
    rg.addColorStop(0.6, '#5d9689');
    rg.addColorStop(1, '#a6d2b8');
    ctx.fillStyle = rg;
    ctx.fill();
  }

  /* ---- body / robe ---- */
  const bodyPath = new Path2D();
  bodyPath.moveTo(200, 428);
  bodyPath.bezierCurveTo(203, 396, 209, 368, 216, 348);
  bodyPath.bezierCurveTo(220, 334, 218, 316, 212, 302);
  bodyPath.bezierCurveTo(208, 294, 212, 288, 222, 284);
  bodyPath.bezierCurveTo(234, 279, 246, 277, 256, 277);
  bodyPath.bezierCurveTo(266, 277, 278, 279, 290, 284);
  bodyPath.bezierCurveTo(300, 288, 304, 294, 300, 302);
  bodyPath.bezierCurveTo(294, 316, 292, 334, 296, 348);
  bodyPath.bezierCurveTo(303, 368, 309, 396, 312, 428);
  bodyPath.quadraticCurveTo(256, 437, 200, 428);
  bodyPath.closePath();

  const bodyGrad = ctx.createLinearGradient(202, 0, 316, 0);
  bodyGrad.addColorStop(0.00, '#1d4640');
  bodyGrad.addColorStop(0.18, '#2d5f56');
  bodyGrad.addColorStop(0.42, '#4a8577');
  bodyGrad.addColorStop(0.66, '#6ea897');
  bodyGrad.addColorStop(0.86, '#95c7b1');
  bodyGrad.addColorStop(1.00, '#dfe2c2');
  ctx.fillStyle = bodyGrad;
  ctx.fill(bodyPath);

  /* clipped interior shading */
  ctx.save();
  ctx.clip(bodyPath);

  /* vertical darkening at the bottom */
  const vg2 = ctx.createLinearGradient(0, 276, 0, 432);
  vg2.addColorStop(0, 'rgba(8,26,26,0)');
  vg2.addColorStop(1, 'rgba(8,26,26,0.40)');
  ctx.fillStyle = vg2;
  ctx.fillRect(190, 270, 130, 170);

  /* diagonal drape (palla) */
  const drape = new Path2D();
  drape.moveTo(288, 282);
  drape.bezierCurveTo(286, 310, 274, 344, 262, 372);
  drape.bezierCurveTo(254, 392, 248, 410, 246, 434);
  drape.lineTo(292, 434);
  drape.bezierCurveTo(294, 400, 300, 356, 306, 300);
  drape.closePath();
  ctx.fillStyle = 'rgba(18,52,48,0.28)';
  ctx.fill(drape);
  softStroke(drape, 'rgba(255,226,178,0.20)', [[2.4, 0.5], [5, 0.22]]);

  /* robe folds — valleys */
  const folds = [
    [[222, 290], [216, 340], [210, 386], [205, 432]],
    [[236, 284], [228, 344], [224, 390], [222, 434]],
    [[250, 281], [246, 340], [244, 388], [244, 436]],
    [[264, 281], [268, 340], [272, 388], [274, 436]],
    [[278, 286], [286, 344], [294, 390], [300, 432]],
    [[292, 296], [302, 344], [310, 386], [314, 428]]
  ];
  for (let i = 0; i < folds.length; i++) {
    const f = folds[i];
    const p = bezPath(f[0], f[1], f[2], f[3]);
    softStroke(p, 'rgba(12,44,40,0.9)', [[7, 0.07], [4, 0.12], [1.8, 0.26]]);
    const hp = bezPath(
      [f[0][0] + 3.4, f[0][1]], [f[1][0] + 3.4, f[1][1]],
      [f[2][0] + 3.4, f[2][1]], [f[3][0] + 3.4, f[3][1]]
    );
    softStroke(hp, 'rgba(206,238,214,0.9)', [[4, 0.07], [1.6, 0.16]]);
  }

  /* warm rim along the right edge */
  const rimG = ctx.createLinearGradient(268, 0, 318, 0);
  rimG.addColorStop(0.00, 'rgba(255,224,166,0)');
  rimG.addColorStop(0.65, 'rgba(255,222,164,0.28)');
  rimG.addColorStop(1.00, 'rgba(255,238,196,0.72)');
  ctx.lineWidth = 11;
  ctx.strokeStyle = rimG;
  ctx.stroke(bodyPath);

  ctx.restore();

  /* ---- tablet (left hand, viewer's right) ---- */
  ctx.save();
  ctx.translate(333, 320);
  ctx.rotate(-0.15);
  const tabW = 30, tabH = 66;
  const tabGrad = ctx.createLinearGradient(-tabW / 2, 0, tabW / 2, 0);
  tabGrad.addColorStop(0, '#2a5b52');
  tabGrad.addColorStop(0.55, '#5b9484');
  tabGrad.addColorStop(1, '#a9d3b9');
  ctx.fillStyle = tabGrad;
  ctx.beginPath();
  ctx.rect(-tabW / 2, -tabH / 2, tabW, tabH);
  ctx.fill();
  ctx.strokeStyle = 'rgba(228,240,208,0.35)';
  ctx.lineWidth = 1.1;
  ctx.stroke();
  /* inscribed lines */
  ctx.strokeStyle = 'rgba(16,44,40,0.55)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 6; i++) {
    const y = -tabH / 2 + 12 + i * 8.5;
    ctx.beginPath();
    ctx.moveTo(-tabW / 2 + 6, y);
    ctx.lineTo(tabW / 2 - 6, y);
    ctx.stroke();
  }
  /* top edge highlight */
  ctx.fillStyle = 'rgba(255,232,186,0.30)';
  ctx.fillRect(-tabW / 2, -tabH / 2, tabW, 2.2);
  ctx.restore();

  /* ---- left arm ---- */
  const larm = tapered(
    qbez([292, 292], [308, 320], [312, 348]),
    (t) => 21 - 7 * t
  );
  const larmGrad = ctx.createLinearGradient(288, 0, 320, 0);
  larmGrad.addColorStop(0, '#27554e');
  larmGrad.addColorStop(0.6, '#548d80');
  larmGrad.addColorStop(1, '#a2cdb4');
  ctx.fillStyle = larmGrad;
  ctx.fill(larm);
  softStroke(larm, 'rgba(255,228,180,0.30)', [[2.2, 0.5]]);

  /* hand */
  ctx.beginPath();
  ctx.ellipse(312, 350, 6.5, 8.5, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = '#6ca394';
  ctx.fill();

  /* ---- raised right arm ---- */
  const uarm = tapered(
    qbez([224, 296], [198, 284], [196, 252]),
    (t) => 24 - 6 * t
  );
  const farm = tapered(
    qbez([196, 252], [188, 234], [187, 212]),
    (t) => 18 - 5 * t
  );
  const armGrad = ctx.createLinearGradient(178, 0, 212, 0);
  armGrad.addColorStop(0, '#1c463f');
  armGrad.addColorStop(0.5, '#3d746a');
  armGrad.addColorStop(0.85, '#79ad9c');
  armGrad.addColorStop(1, '#c6dcc0');

  ctx.fillStyle = armGrad;
  ctx.fill(uarm);
  ctx.fill(farm);

  /* bicep shadow */
  softStroke(uarm, 'rgba(10,36,32,0.55)', [[9, 0.10]]);
  softStroke(farm, 'rgba(255,230,182,0.35)', [[2.4, 0.45]]);

  /* hand gripping torch */
  ctx.beginPath();
  ctx.ellipse(187, 205, 6.5, 9, 0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#78b0a0';
  ctx.fill();

  /* ---- head ---- */
  const hairPath = new Path2D();
  hairPath.moveTo(243, 236);
  hairPath.bezierCurveTo(236, 246, 234, 260, 238, 272);
  hairPath.bezierCurveTo(244, 281, 268, 281, 274, 272);
  hairPath.bezierCurveTo(278, 260, 276, 246, 269, 236);
  hairPath.quadraticCurveTo(256, 230, 243, 236);
  hairPath.closePath();
  const hairGrad = ctx.createLinearGradient(238, 0, 276, 0);
  hairGrad.addColorStop(0, '#1d443e');
  hairGrad.addColorStop(0.55, '#3d6f66');
  hairGrad.addColorStop(1, '#86b8a6');
  ctx.fillStyle = hairGrad;
  ctx.fill(hairPath);

  /* face */
  const faceGrad = ctx.createLinearGradient(244, 0, 270, 0);
  faceGrad.addColorStop(0, '#33625a');
  faceGrad.addColorStop(0.55, '#63998a');
  faceGrad.addColorStop(1, '#a8d0b8');
  ctx.beginPath();
  ctx.ellipse(256, 252, 12.5, 15.5, 0, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  /* chin / cheek shading */
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(256, 252, 12.5, 15.5, 0, 0, Math.PI * 2);
  ctx.clip();
  ctx.fillStyle = 'rgba(12,36,34,0.35)';
  ctx.beginPath();
  ctx.ellipse(250, 258, 8, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,232,190,0.22)';
  ctx.beginPath();
  ctx.ellipse(263, 248, 6, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  /* neck shadow */
  ctx.fillStyle = 'rgba(10,32,30,0.45)';
  ctx.beginPath();
  ctx.ellipse(256, 272, 11, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  /* ----