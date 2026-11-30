async function render(stage) {
  const W = 512, H = 512, DPR = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * DPR;
  canvas.height = H * DPR;
  canvas.style.width = W + 'px';
  canvas.style.height = H + 'px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(DPR, DPR);

  // deterministic pseudo-random
  let _s = 987654321;
  const R = () => { _s = (_s * 1664525 + 1013904223) >>> 0; return _s / 4294967296; };

  const mk = () => {
    const o = document.createElement('canvas');
    o.width = W * DPR; o.height = H * DPR;
    const x = o.getContext('2d');
    x.scale(DPR, DPR);
    return { o, x };
  };

  /* ============ SKY / HAZE ============ */
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0.00, '#3c6650');
  g.addColorStop(0.20, '#6a9679');
  g.addColorStop(0.42, '#a3c49a');
  g.addColorStop(0.58, '#cbdcb2');
  g.addColorStop(0.70, '#e2eccb');
  g.addColorStop(1.00, '#b6c798');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // warm sun glow behind the trees
  g = ctx.createRadialGradient(330, 150, 8, 330, 150, 300);
  g.addColorStop(0.00, 'rgba(255,252,225,0.95)');
  g.addColorStop(0.28, 'rgba(255,247,212,0.50)');
  g.addColorStop(0.62, 'rgba(255,242,200,0.16)');
  g.addColorStop(1.00, 'rgba(255,240,200,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ============ DISTANT WOODLAND (blurred) ============ */
  ctx.save();
  ctx.filter = 'blur(8px)';
  for (let i = 0; i < 30; i++) {
    const x = R() * 580 - 34;
    const y = 150 + R() * 150;
    const r = 34 + R() * 62;
    ctx.fillStyle = 'rgba(104,144,110,' + (0.22 + R() * 0.30).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.82, 0, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  /* ============ GROUND ============ */
  const HORIZON = 292;
  g = ctx.createLinearGradient(0, HORIZON - 10, 0, H);
  g.addColorStop(0.00, '#93ae70');
  g.addColorStop(0.18, '#7d9a5c');
  g.addColorStop(0.45, '#5f8146');
  g.addColorStop(0.75, '#456332');
  g.addColorStop(1.00, '#2e4823');
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON - 10, W, H - HORIZON + 10);

  // soft horizon haze
  g = ctx.createLinearGradient(0, HORIZON - 34, 0, HORIZON + 30);
  g.addColorStop(0, 'rgba(226,236,203,0)');
  g.addColorStop(0.5, 'rgba(226,236,203,0.55)');
  g.addColorStop(1, 'rgba(226,236,203,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, HORIZON - 34, W, 64);

  // ground mottling
  ctx.save();
  ctx.filter = 'blur(2px)';
  for (let i = 0; i < 420; i++) {
    const t = Math.pow(R(), 0.6);
    const y = HORIZON - 4 + t * (H - HORIZON + 20);
    const x = R() * W;
    const r = 2 + R() * 12 * (0.3 + t);
    ctx.fillStyle = R() < 0.5
      ? 'rgba(30,52,28,' + (0.05 + R() * 0.13).toFixed(3) + ')'
      : 'rgba(168,196,120,' + (0.04 + R() * 0.12).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, r * (1 + R()), r * 0.5, R() * 3, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  /* ============ TRUNKS ============ */
  function trunk(x, topY, botY, w, c1, c2) {
    const gg = ctx.createLinearGradient(x - w / 2, 0, x + w / 2, 0);
    gg.addColorStop(0, c1);
    gg.addColorStop(0.35, c2);
    gg.addColorStop(1, c1);
    ctx.fillStyle = gg;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.42, topY);
    ctx.lineTo(x + w * 0.42, topY);
    ctx.lineTo(x + w * 0.58, botY);
    ctx.lineTo(x - w * 0.58, botY);
    ctx.closePath();
    ctx.fill();
  }

  ctx.save();
  ctx.filter = 'blur(3px)';
  trunk(46, -20, 340, 44, '#1e2c19', '#465a37');
  trunk(476, -20, 330, 38, '#1e2c19', '#425535');
  ctx.restore();
  trunk(118, 30, 318, 15, '#22301b', '#455a34');

  /* ============ CANOPY (behind) ============ */
  const COL = ['#16301f', '#1f4029', '#2a5233', '#356340', '#102418'];
  const COLB = ['#2b5138', '#376344', '#22432c'];

  function foliage(cx, cy, rx, ry, n, cols, alpha, blur) {
    ctx.save();
    if (blur) ctx.filter = 'blur(' + blur + 'px)';
    ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) {
      const a = R() * Math.PI * 2, rr = Math.sqrt(R());
      const x = cx + Math.cos(a) * rx * rr;
      const y = cy + Math.sin(a) * ry * rr;
      const r = 7 + R() * 17;
      ctx.fillStyle = cols[(R() * cols.length) | 0];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  }

  foliage(-10, 18, 140, 66, 190, COLB, 0.9, 6);
  foliage(150, -6, 140, 60, 180, COLB, 0.9, 6);
  foliage(300, -14, 150, 58, 180, COLB, 0.9, 6);
  foliage(470, 8, 140, 66, 180, COLB, 0.9, 6);

  foliage(6, 96, 78, 78, 150, COL, 1, 2.5);
  foliage(508, 92, 84, 92, 150, COL, 1, 2.5);
  foliage(48, 196, 54, 66, 90, COL, 1, 2.5);
  foliage(496, 208, 62, 82, 90, COL, 1, 2.5);
  foliage(140, 46, 110, 44, 110, COL, 1, 1.5);
  foliage(370, 34, 120, 40, 110, COL, 1, 1.5);

  /* ============ SHADOW PATCHES ON GROUND ============ */
  ctx.save();
  ctx.filter = 'blur(9px)';
  for (let i = 0; i < 26; i++) {
    const x = R() * W;
    const y = HORIZON + 10 + R() * 200;
    ctx.fillStyle = 'rgba(22,42,24,' + (0.10 + R() * 0.16).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, 26 + R() * 68, 8 + R() * 20, (R() - 0.5) * 0.7, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  /* ============ DINOSAUR SCULPTURE ============ */
  function drawDinosaur() {
    const D = mk();
    const o = D.x;

    const dg = o.createLinearGradient(250, 40, 470, 390);
    dg.addColorStop(0.00, '#55895f');
    dg.addColorStop(0.22, '#346443');
    dg.addColorStop(0.52, '#1e472c');
    dg.addColorStop(0.80, '#12301c');
    dg.addColorStop(1.00, '#0a1e11');
    o.fillStyle = dg;

    function circ(x, y, r) { o.beginPath(); o.arc(x, y, r, 0, 7); o.fill(); }
    function ell(x, y, rx, ry, rot) { o.beginPath(); o.ellipse(x, y, rx, ry, rot || 0, 0, 7); o.fill(); }
    function leg(x1, y1, x2, y2, w1, w2) {
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L, ny = dx / L;
      o.beginPath();
      o.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
      o.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
      o.lineTo(x2 - nx * w2 / 2, y2 - ny * w2 / 2);
      o.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2);
      o.closePath(); o.fill();
      circ(x1, y1, w1 / 2);
      circ(x2, y2, w2 / 2);
    }
    function bez(p0, p1, p2, p3, t) {
      const mt = 1 - t;
      return [
        mt * mt * mt * p0[0] + 3 * mt * mt * t * p1[0] + 3 * mt * t * t * p2[0] + t * t * t * p3[0],
        mt * mt * mt * p0[1] + 3 * mt * mt * t * p1[1] + 3 * mt * t * t * p2[1] + t * t * t * p3[1]
      ];
    }

    // far legs (darker, behind)
    leg(336, 288, 330, 360, 30, 22);
    ell(330, 358, 22, 9, 0.05);

    // tail
    for (let i = 0; i <= 44; i++) {
      const t = i / 44;
      const p = bez([452, 258], [492, 248], [508, 288], [498, 322], t);
      circ(p[0], p[1], 42 + (7 - 42) * t);
    }

    // body masses
    ell(360, 258, 105, 68, -0.08);
    ell(415, 250, 62, 62, 0);
    ell(305, 252, 55, 60, 0);

    // near legs
    leg(352, 292, 350, 368, 36, 24);
    ell(350, 366, 26, 10, 0.03);
    leg(415, 292, 422, 372, 42, 27);
    ell(424, 370, 30, 11, 0.02);

    // neck
    for (let i = 0; i <= 64; i++) {
      const t = i / 64;
      const p = bez([312, 232], [328, 158], [296, 110], [300, 88], t);
      circ(p[0], p[1], 44 + (15 - 44) * t);
    }

    // head + snout
    ell(300, 84, 27, 19, -0.30);
    ell(275, 80, 18, 11, 0.16);
    ell(262, 78, 9, 7, 0.2);

    /* --- surface texture --- */
    o.globalCompositeOperation = 'source-atop';

    // broad rim / ambient shading
    const rim = o.createLinearGradient(250, 46, 430, 380);
    rim.addColorStop(0.00, 'rgba(196,240,205,0.34)');
    rim.addColorStop(0.28, 'rgba(120,200,150,0.05)');
    rim.addColorStop(0.72, 'rgba(4,26,12,0.30)');
    rim.addColorStop(1.00, 'rgba(0,14,5,0.60)');
    o.fillStyle = rim;
    o.fillRect(0, 0, W, H);

    // scale / skin bumps
    for (let i = 0; i < 1500; i++) {
      const x = R() * 570 - 30;
      const y = R() * 420 - 10;
      const r = 1 + R() * 3.6;
      o.globalAlpha = 0.035 + R() * 0.10;
      o.fillStyle = R() < 0.52 ? '#03170a' : '#93dfa8';
      o.beginPath();
      o.ellipse(x, y, r, r * (0.55 + R() * 0.55), R() * 3.14, 0, 7);
      o.fill();
    }
    o.globalAlpha = 1;

    // vertical neck wrinkles
    o.strokeStyle = 'rgba(2,20,10,0.20)';
    o.lineWidth = 1.5;
    for (let i = 0; i < 12; i++) {
      const t = 0.08 + i * 0.072;
      const p = bez([312, 232], [328, 158], [296, 110], [300, 88], t);
      const rr = 44 + (15 - 44) * t;
      o.beginPath();
      o.arc(p[0], p[1], rr * 0.92, -0.6, 1.2);
      o.stroke();
    }

    // highlights along the back
    o.globalAlpha = 0.30;
    o.strokeStyle = '#c6f0cf';
    o.lineWidth = 2.4;
    o.beginPath();
    o.ellipse(360, 258, 96, 58, -0.08, Math.PI * 1.06, Math.PI * 1.52);
    o.stroke();
    o.globalAlpha = 1;

    // eye
    o.fillStyle = '#08170d';
    o.beginPath(); o.ellipse(294, 77, 3.4, 3.0, -0.3, 0, 7); o.fill();
    o.fillStyle = 'rgba(220,255,225,0.75)';
    o.beginPath(); o.arc(293, 76, 1.05, 0, 7); o.fill();

    o.globalCompositeOperation = 'source-over';
    return D.o;
  }

  // dinosaur cast shadow
  ctx.save();
  ctx.filter = 'blur(11px)';
  ctx.fillStyle = 'rgba(24,44,24,0.42)';
  ctx.beginPath();
  ctx.ellipse(378, 368, 128, 22, -0.03, 0, 7);
  ctx.fill();
  ctx.restore();

  ctx.drawImage(drawDinosaur(), 0, 0, W, H);

  /* ============ BIRD SHADOW ============ */
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(22,40,24,0.45)';
  ctx.beginPath();
  ctx.ellipse(162, 450, 82, 16, 0, 0, 7);
  ctx.fill();
  ctx.restore();

  /* ============ BIRD LEGS ============ */
  function drawLeg(x0, y0, x1, y1, footDir) {
    const lg = ctx.createLinearGradient(x0, y0, x1, y1);
    lg.addColorStop(0, '#4a4a3c');
    lg.addColorStop(1, '#2b2b22');
    ctx.strokeStyle = lg;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(x0 + (x1 - x0) * 0.4 - 2, (y0 + y1) / 2, x1, y1);
    ctx.stroke();
    // toes
    ctx.lineWidth = 2.2;
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x1 + i * 7 + footDir * 6, y1 + 9);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x1 - footDir * 8, y1 + 4);
    ctx.stroke();
  }
  drawLeg(146, 384, 140, 444, 1);
  drawLeg(176, 388, 182, 446, 1);

  /* ============ BIRD ============ */
  function drawBird() {
    const B = mk();
    const p = B.x;

    const wg = p.createLinearGradient(80, 220, 250, 430);
    wg.addColorStop(0.00, '#ffffff');
    wg.addColorStop(0.40, '#f8fbf8');
    wg.addColorStop(0.72, '#e4ebe6');
    wg.addColorStop(1.00, '#c8d3cd');
    p.fillStyle = wg;

    const circ = (x, y, r) => { p.beginPath(); p.arc(x, y, r, 0, 7); p.fill(); };
    const ell = (x, y, rx, ry, rot) => { p.beginPath(); p.ellipse(x, y, rx, ry, rot || 0, 0, 7); p.fill(); };
    const bez = (a, b, c, d, t) => {
      const mt = 1 - t;
      return [
        mt * mt * mt * a[0] + 3 * mt * mt * t * b[0] + 3 * mt * t * t * c[0] + t * t * t * d[0],
        mt * mt * mt * a[1] + 3 * mt * mt * t * b[1] + 3 * mt * t * t * c[1] + t * t * t * d[1]
      ];
    };

    // tail plumes
    for (let i = 0; i <= 36; i++) {
      const t = i / 36;
      const q = bez([112, 358], [82, 372], [58, 392], [44, 406], t);
      circ(q[0], q[1], 26 + (5 - 26) * t);
    }
    // body
    ell(152, 352, 58, 42, -0.12);
    ell(188, 344, 33, 34, 0);
    // wing
    ell(140, 356, 45, 26, -0.20);

    // neck (S-curve)
    for (let i = 0; i <= 48; i++) {
      const t = i / 48;
      const q = bez([196, 330], [234, 308], [206, 266], [232, 236], t);
      circ(q[0], q[1], 20 + (10 - 20) * t);
    }
    // head
    ell(238, 228, 17.5, 13.5, -0.15);

    // beak
    const bg = p.createLinearGradient(250, 220, 300, 240);
    bg.addColorStop(0, '#f2c453');
    bg.addColorStop(0.6, '#e0a733');
    bg.addColorStop(1, '#a9761e');
    p.fillStyle = bg;
    p.beginPath();
    p.moveTo(248, 221);
    p.quadraticCurveTo(272, 226, 290, 231);
    p.quadraticCurveTo(268, 233, 248, 236);
    p.closePath();
    p.fill();

    /* ---- shading & feathers ---- */
    p.globalCompositeOperation = 'source-atop';

    const sh = p.createLinearGradient(60, 300, 240, 420);
    sh.addColorStop(0.00, 'rgba(200,218,224,0)');
    sh.addColorStop(0.55, 'rgba(160,186,196,0.18)');
    sh.addColorStop(1.00, 'rgba(110,142,158,0.42)');
    p.fillStyle = sh;
    p.fillRect(0, 0, W, H);

    // feather strands on body
    p.strokeStyle = 'rgba(150,175,185,0.28)';
    p.lineWidth = 0.9;
    for (let i = 0; i < 46; i++) {
      const x = 100 + R() * 105;
      const y = 320 + R() * 62;
      const a = -0.7 + R() * 1.1;
      const L = 12 + R() * 26;
      p.beginPath();
      p.moveTo(x, y);
      p.quadraticCurveTo(x + Math.cos(a) * L * 0.6, y + Math.sin(a) * L * 0.6, x + Math.cos(a) * L, y + Math.sin(a) * L);
      p.stroke();
    }
    // neck filaments
    p.strokeStyle = 'rgba(150,175,185,0.22)';
    for (let i = 0; i < 22; i++) {
      const t = 0.05 + R() * 0.9;
      const q = bez([196, 330], [234, 308], [206, 266], [232, 236], t);
      const rr = 20 + (10 - 20) * t;
      const a = -2.4 + R() * 1.6;
      p.beginPath();
      p.moveTo(q[0] + Math.cos(a) * rr * 0.5, q[1] + Math.sin(a) * rr * 0.5);
      p.lineTo(q[0] + Math.cos(a) * rr * 1.35, q[1] + Math.sin(a) * rr * 1.35);
      p.stroke();
    }

    // top-left highlight
    const hi = p.createRadialGradient(150, 320, 4, 150, 320, 110);
    hi.addColorStop(0, 'rgba(255,255,255,0.85)');
    hi.addColorStop(0.45, 'rgba(255,255,255,0.30)');
    hi.addColorStop(1, 'rgba(255,255,255,0)');
    p.fillStyle = hi;
    p.fillRect(0, 0, W, H);

    // eye
    p.fillStyle = '#20251f';
    p.beginPath(); p.arc(243, 224, 2.6, 0, 7); p.fill();
    p.fillStyle = 'rgba(255,255,255,0.9)';
    p.beginPath(); p.arc(242.2, 223.2, 0.9, 0, 7); p.fill();

    p.globalCompositeOperation = 'source-over';
    return B.o;
  }

  ctx.drawImage(drawBird(), 0, 0, W, H);

  /* ============ FOREGROUND FOLIAGE / GRASS ============ */
  ctx.save();
  ctx.filter = 'blur(5px)';
  foliage(-20, 470, 100, 70, 46, ['#17301d', '#1e3d24', '#122616'], 0.95, 5);
  foliage(540, 480, 110, 80, 46, ['#17301d', '#1e3d24', '#122616'], 0.95, 5);
  ctx.restore();

  const GRASS = ['#2c4826', '#3a5c2c', '#4a7438', '#5d8a42', '#34512a'];
  ctx.lineCap = 'round';
  // back layer grass (blurred, bokeh)
  ctx.save();
  ctx.filter = 'blur(4px)';
  for (let i = 0; i < 60; i++) {
    const x = R() * 560 - 24;
    const y0 = 512 - R() * 30;
    const h = 26 + R() * 70;
    const bend = (R() - 0.5) * 46;
    ctx.strokeStyle = GRASS[(R() * GRASS.length) | 0];
    ctx.globalAlpha = 0.6;
    ctx.lineWidth = 2 + R() * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.quadraticCurveTo(x + bend * 0.35, y0 - h * 0.6, x + bend, y0 - h);
    ctx.stroke();
  }
  ctx.restore();

  // crisp foreground blades
  for (let i = 0; i < 150; i++) {
    const x = R() * 560 - 24;
    const y0 = 512 - R() * 46;
    const h = 22 + R() * 96;
    const bend = (R() - 0.5) * 48;
    ctx.strokeStyle = GRASS[(R() * GRASS.length) | 0];
    ctx.globalAlpha = 0.55 + R() * 0.45;
    ctx.lineWidth = 1 + R() * 2.4;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.quadraticCurveTo(x + bend * 0.35, y0 - h * 0.62, x + bend, y0 - h);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  /* ============ DAPPLED LIGHT ============ */
  // dark leaf shadows
  ctx.save();
  ctx.filter = 'blur(7px)';
  ctx.globalCompositeOperation = 'source-over';
  for (let i = 0; i < 34; i++) {
    const x = R() * 560 - 24;
    const y = 150 + R() * 380;
    ctx.fillStyle = 'rgba(18,38,22,' + (0.05 + R() * 0.10).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, 12 + R() * 34, 7 + R() * 18, R() * 3, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  // warm sun spots
  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 46; i++) {
    const x = R() * 580 - 34;
    const y = 120 + R() * 400;
    ctx.fillStyle = 'rgba(255,246,206,' + (0.035 + R() * 0.085).toFixed(3) + ')';
    ctx.beginPath();
    ctx.ellipse(x, y, 10 + R() * 38, 6 + R() * 22, R() * 3, 0, 7);
    ctx.fill();
  }
  ctx.restore();

  // gentle backlight bloom around the bird
  g = ctx.createRadialGradient(160, 330, 20, 160, 330, 200);
  g.addColorStop(0, 'rgba(255,255,240,0.14)');
  g.addColorStop(1, 'rgba(255,255,240,0)');
  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  /* ============ VIGNETTE ============ */
  g = ctx.createRadialGradient(W * 0.48, H * 0.44, H * 0.28, W * 0.5, H * 0.5, H * 0.86);
  g.addColorStop(0, 'rgba(10,26,14,0)');
  g.addColorStop(0.65, 'rgba(10,26,14,0.14)');
  g.addColorStop(1, 'rgba(6,18,10,0.46)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // final warm grade
  ctx.globalCompositeOperation = 'overlay';
  g = ctx.createLinearGradient(0, 0, W, H);
  g.addColorStop(0, 'rgba(255,240,200,0.10)');
  g.addColorStop(1, 'rgba(30,60,40,0.10)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';
}