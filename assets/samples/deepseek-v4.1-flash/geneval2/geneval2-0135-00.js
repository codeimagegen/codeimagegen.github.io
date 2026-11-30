async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'width:512px;height:512px;display:block;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;

  /* ---------- path helpers ---------- */
  function rrSub(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.arcTo(x + w, y, x + w, y + r, r);
    ctx.lineTo(x + w, y + h - r);
    ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
    ctx.lineTo(x + r, y + h);
    ctx.arcTo(x, y + h, x, y + h - r, r);
    ctx.lineTo(x, y + r);
    ctx.arcTo(x, y, x + r, y, r);
    ctx.closePath();
  }
  function circleSub(x, y, r) {
    ctx.moveTo(x + r, y);
    ctx.arc(x, y, r, 0, TAU);
  }
  function ell(x, y, rx, ry, rot) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU);
  }

  /* ---------- wall ---------- */
  let g = ctx.createLinearGradient(0, 0, 0, 354);
  g.addColorStop(0, '#1d2d2b');
  g.addColorStop(0.6, '#2b423c');
  g.addColorStop(1, '#3a564a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 354);

  ctx.save();
  ctx.globalAlpha = 0.085;
  ctx.fillStyle = '#cfe8d8';
  for (let x = -30; x < W + 30; x += 36) ctx.fillRect(x, 0, 16, 354);
  ctx.restore();

  const glow = ctx.createRadialGradient(256, 300, 20, 256, 300, 320);
  glow.addColorStop(0, 'rgba(255,222,164,0.22)');
  glow.addColorStop(1, 'rgba(255,222,164,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 420);

  /* ---------- floor ---------- */
  g = ctx.createLinearGradient(0, 354, 0, H);
  g.addColorStop(0, '#8d5d35');
  g.addColorStop(0.35, '#714420');
  g.addColorStop(1, '#341d0c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 354, W, H - 354);

  ctx.strokeStyle = 'rgba(28,13,4,0.35)';
  [354, 362, 374, 389, 408, 431, 459, 492].forEach((y, i) => {
    ctx.lineWidth = 1 + i * 0.25;
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(28,13,4,0.22)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 10; i++) {
    const x = (i * 61 + 23) % 512;
    const y0 = 360 + (i % 4) * 22;
    ctx.beginPath(); ctx.moveTo(x, y0); ctx.lineTo(x, y0 + 28); ctx.stroke();
  }

  // light pool on floor
  ctx.save();
  ctx.translate(256, 452);
  ctx.scale(1, 0.32);
  const pool = ctx.createRadialGradient(0, 0, 10, 0, 0, 250);
  pool.addColorStop(0, 'rgba(255,214,150,0.20)');
  pool.addColorStop(1, 'rgba(255,214,150,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.arc(0, 0, 250, 0, TAU); ctx.fill();
  ctx.restore();

  // baseboard
  ctx.fillStyle = '#231608';
  ctx.fillRect(0, 342, W, 13);
  ctx.fillStyle = 'rgba(255,222,170,0.14)';
  ctx.fillRect(0, 342, W, 2);

  /* ---------- striped chair ---------- */
  function drawChair(cx, baseY, s, colA, colB) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(s, s);

    // contact shadow
    ctx.save();
    ctx.scale(1, 0.24);
    const sh = ctx.createRadialGradient(0, 0, 8, 0, 0, 88);
    sh.addColorStop(0, 'rgba(18,9,3,0.52)');
    sh.addColorStop(0.6, 'rgba(18,9,3,0.22)');
    sh.addColorStop(1, 'rgba(18,9,3,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, 88, 0, TAU); ctx.fill();
    ctx.restore();

    // legs
    ctx.fillStyle = '#3a2010';
    ctx.beginPath(); rrSub(-38, -36, 11, 38, 4); rrSub(27, -36, 11, 38, 4); ctx.fill();
    ctx.fillStyle = '#5b3419';
    ctx.beginPath(); rrSub(-49, -32, 12, 34, 4); rrSub(37, -32, 12, 34, 4); ctx.fill();
    ctx.fillStyle = '#c9a24a';
    ctx.fillRect(-49, -5, 12, 5);
    ctx.fillRect(37, -5, 12, 5);

    function part(pathFn) {
      ctx.save();
      ctx.beginPath(); pathFn(); ctx.clip();

      for (let x = -64, i = 0; x < 64; x += 13, i++) {
        ctx.fillStyle = (i % 2 === 0) ? colA : colB;
        ctx.fillRect(x, -175, 13, 185);
      }
      let lg = ctx.createLinearGradient(-60, -160, 55, 0);
      lg.addColorStop(0, 'rgba(255,246,220,0.32)');
      lg.addColorStop(0.5, 'rgba(255,255,255,0)');
      lg.addColorStop(1, 'rgba(30,12,0,0.42)');
      ctx.fillStyle = lg;
      ctx.fillRect(-72, -180, 152, 192);

      let sg = ctx.createLinearGradient(-63, 0, 63, 0);
      sg.addColorStop(0, 'rgba(24,10,0,0.42)');
      sg.addColorStop(0.22, 'rgba(24,10,0,0)');
      sg.addColorStop(0.78, 'rgba(24,10,0,0)');
      sg.addColorStop(1, 'rgba(24,10,0,0.42)');
      ctx.fillStyle = sg;
      ctx.fillRect(-72, -180, 152, 192);
      ctx.restore();

      ctx.beginPath(); pathFn();
      ctx.strokeStyle = 'rgba(46,21,7,0.75)';
      ctx.lineWidth = 2.4;
      ctx.lineJoin = 'round';
      ctx.stroke();
    }

    part(() => rrSub(-44, -152, 88, 100, 20));   // backrest
    part(() => rrSub(-50, -80, 100, 50, 14));    // seat
    part(() => { rrSub(-61, -114, 25, 56, 12); rrSub(36, -114, 25, 56, 12); }); // arms

    ctx.restore();
  }

  drawChair(98, 390, 0.86, '#2e8f86', '#f1e7d3');
  drawChair(414, 390, 0.86, '#c39135', '#f1e7d3');
  drawChair(256, 372, 0.80, '#b8402f', '#f1e7d3');

  /* ---------- lion ---------- */
  function drawLion(cx, baseY, s) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.scale(s, s);

    // ground shadow
    ctx.save();
    ctx.scale(1, 0.26);
    const sh = ctx.createRadialGradient(0, 0, 8, 0, 0, 135);
    sh.addColorStop(0, 'rgba(14,7,2,0.62)');
    sh.addColorStop(0.55, 'rgba(14,7,2,0.26)');
    sh.addColorStop(1, 'rgba(14,7,2,0)');
    ctx.fillStyle = sh;
    ctx.beginPath(); ctx.arc(0, 0, 135, 0, TAU); ctx.fill();
    ctx.restore();

    // tail
    ctx.strokeStyle = '#c58f2c';
    ctx.lineWidth = 14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(48, -58);
    ctx.bezierCurveTo(104, -48, 128, -92, 116, -140);
    ctx.stroke();
    ctx.fillStyle = '#7a3d12';
    ctx.beginPath();
    circleSub(114, -152, 15);
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * TAU;
      circleSub(114 + Math.cos(a) * 13, -152 + Math.sin(a) * 13, 8);
    }
    ctx.fill();

    // body
    const fur = ctx.createLinearGradient(-72, -230, 72, 10);
    fur.addColorStop(0, '#eec06a');
    fur.addColorStop(0.45, '#d99a3e');
    fur.addColorStop(1, '#a86e26');

    ctx.fillStyle = fur;
    ell(0, -76, 64, 76); ctx.fill();
    ell(0, -140, 48, 56); ctx.fill();

    // haunch shading
    ctx.strokeStyle = 'rgba(150,95,30,0.35)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(-18, -78, 34, -1.9, -0.5);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(20, -78, 34, Math.PI + 0.5, Math.PI + 1.9);
    ctx.stroke();

    // front legs
    ctx.fillStyle = '#e6b052';
    ctx.beginPath(); rrSub(-42, -130, 34, 118, 16); rrSub(8, -130, 34, 118, 16); ctx.fill();

    // paws
    ctx.fillStyle = '#f0c778';
    ell(-25, -12, 22, 14); ctx.fill();
    ell(25, -12, 22, 14); ctx.fill();
    ctx.strokeStyle = 'rgba(126,74,22,0.55)';
    ctx.lineWidth = 2;
    [-25, 25].forEach(px => {
      for (let i = -1; i <= 1; i++) {
        ctx.beginPath();
        ctx.moveTo(px + i * 8, -19);
        ctx.lineTo(px + i * 8, -7);
        ctx.stroke();
      }
    });

    // mane
    const mane = ctx.createRadialGradient(-28, -252, 12, 0, -206, 122);
    mane.addColorStop(0, '#c9812e');
    mane.addColorStop(0.55, '#9c571b');
    mane.addColorStop(1, '#65320e');
    ctx.fillStyle = mane;
    ctx.beginPath();
    circleSub(0, -206, 74);
    for (let i = 0; i < 18; i++) {
      const a = i / 18 * TAU;
      circleSub(Math.cos(a) * 70, -206 + Math.sin(a) * 70, 24);
    }
    ctx.fill();

    // ears
    [-1, 1].forEach(sgn => {
      ctx.fillStyle = '#d99a3e';
      ell(sgn * 40, -252, 17, 15, sgn * 0.3); ctx.fill();
      ctx.fillStyle = '#a15a3c';
      ell(sgn * 40, -252, 9, 8, sgn * 0.3); ctx.fill();
    });

    // head
    const headG = ctx.createRadialGradient(-16, -230, 8, 0, -212, 62);
    headG.addColorStop(0, '#f3ca7c');
    headG.addColorStop(0.6, '#dda347');
    headG.addColorStop(1, '#bc8130');
    ctx.fillStyle = headG;
    ctx.beginPath(); ctx.arc(0, -212, 47, 0, TAU); ctx.fill();

    // muzzle
    ctx.fillStyle = '#f7e8cd';
    ctx.beginPath();
    ctx.ellipse(-15, -193, 21, 17, 0, 0, TAU);
    ctx.ellipse(15, -193, 21, 17, 0, 0, TAU);
    ctx.ellipse(0, -181, 26, 15, 0, 0, TAU);
    ctx.fill();

    // nose
    ctx.fillStyle = '#55302a';
    ctx.beginPath();
    ctx.moveTo(-12, -206);
    ctx.quadraticCurveTo(0, -212, 12, -206);
    ctx.quadraticCurveTo(11, -197, 0, -192);
    ctx.quadraticCurveTo(-11, -197, -12, -206);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,220,200,0.5)';
    ell(-4, -204, 3, 2); ctx.fill();

    // mouth
    ctx.strokeStyle = '#6b3d2a';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -192);
    ctx.lineTo(0, -187);
    ctx.moveTo(0, -187);
    ctx.quadraticCurveTo(0, -182, -16, -183);
    ctx.moveTo(0, -187);
    ctx.quadraticCurveTo(0, -182, 16, -183);
    ctx.stroke();

    // eyes
    [-1, 1].forEach(sgn => {
      const ex = sgn * 20, ey = -224;
      ctx.fillStyle = '#3a2410';
      ell(ex, ey, 10, 9); ctx.fill();
      ctx.fillStyle = '#e8a63a';
      ctx.beginPath(); ctx.arc(ex, ey, 6.5, 0, TAU); ctx.fill();
      ctx.fillStyle = '#170c04';
      ctx.beginPath(); ctx.arc(ex, ey, 3.6, 0, TAU); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath(); ctx.arc(ex - sgn * 2.6, ey - 3, 2, 0, TAU); ctx.fill();

      ctx.strokeStyle = 'rgba(140,90,25,0.85)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(ex, ey - 2, 12, Math.PI * 1.15, Math.PI * 1.85);
      ctx.stroke();
    });

    // whisker dots
    ctx.fillStyle = 'rgba(92,52,30,0.55)';
    [[-14, -186], [-20, -181], [-10, -178], [14, -186], [20, -181], [10, -178]].forEach(p => {
      ctx.beginPath(); ctx.arc(p[0], p[1], 1.7, 0, TAU); ctx.fill();
    });

    // whiskers
    ctx.strokeStyle = 'rgba(255,255,255,0.7)';
    ctx.lineWidth = 1.5;
    [-1, 1].forEach(sgn => {
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(sgn * 22, -196 + i * 5);
        ctx.quadraticCurveTo(sgn * 44, -200 + i * 7, sgn * 60, -192 + i * 9);
        ctx.stroke();
      }
    });

    ctx.restore();
  }

  drawLion(256, 492, 0.66);

  /* ---------- atmosphere ---------- */
  const light = ctx.createRadialGradient(198, 118, 30, 198, 118, 470);
  light.addColorStop(0, 'rgba(255,232,182,0.16)');
  light.addColorStop(1, 'rgba(255,232,182,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  const vig = ctx.createRadialGradient(256, 250, 170, 256, 250, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(10,5,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}