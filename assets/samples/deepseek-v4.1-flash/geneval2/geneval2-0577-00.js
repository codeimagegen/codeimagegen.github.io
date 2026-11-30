async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = 'display:block;width:100%;height:100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;

  /* ---------------- noise tile ---------------- */
  const noiseTile = (() => {
    const s = 180;
    const c = document.createElement('canvas');
    c.width = c.height = s;
    const nc = c.getContext('2d');
    const id = nc.createImageData(s, s);
    for (let i = 0; i < s * s; i++) {
      const v = 96 + Math.random() * 118;
      id.data[i * 4] = id.data[i * 4 + 1] = id.data[i * 4 + 2] = v;
      id.data[i * 4 + 3] = 255;
    }
    nc.putImageData(id, 0, 0);
    return c;
  })();
  const noisePattern = ctx.createPattern(noiseTile, 'repeat');

  /* ---------------- background ---------------- */
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, '#241c31');
  bg.addColorStop(0.45, '#1a1424');
  bg.addColorStop(1, '#0b0810');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  let g = ctx.createRadialGradient(256, 205, 30, 256, 230, 330);
  g.addColorStop(0, 'rgba(132,102,172,0.42)');
  g.addColorStop(0.55, 'rgba(72,54,102,0.16)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  /* ---------------- clocks ---------------- */
  function drawClock(cx, cy, r, hourAngle, minuteAngle, secondAngle) {
    ctx.save();
    ctx.translate(cx, cy);

    // cast shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.65)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 10;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fillStyle = '#0a0810';
    ctx.fill();
    ctx.restore();

    // brass rim
    const rim = ctx.createLinearGradient(-r, -r, r, r);
    rim.addColorStop(0, '#f0d79a');
    rim.addColorStop(0.25, '#a07a34');
    rim.addColorStop(0.5, '#d8b268');
    rim.addColorStop(0.75, '#7a5a22');
    rim.addColorStop(1, '#48340f');
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, TAU);
    ctx.fillStyle = rim;
    ctx.fill();

    // bevel
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.93, 0, TAU);
    const bev = ctx.createLinearGradient(-r, -r, r, r);
    bev.addColorStop(0, '#2e2214');
    bev.addColorStop(1, '#8a6a34');
    ctx.fillStyle = bev;
    ctx.fill();

    // face
    const fr = r * 0.86;
    const face = ctx.createRadialGradient(-fr * 0.3, -fr * 0.35, fr * 0.05, 0, 0, fr * 1.3);
    face.addColorStop(0, '#fdf8ec');
    face.addColorStop(0.55, '#eee1c6');
    face.addColorStop(0.85, '#cbb894');
    face.addColorStop(1, '#9f8d6c');
    ctx.beginPath();
    ctx.arc(0, 0, fr, 0, TAU);
    ctx.fillStyle = face;
    ctx.fill();

    // glass sheen
    ctx.save();
    ctx.beginPath();
    ctx.arc(0, 0, fr, 0, TAU);
    ctx.clip();
    const sh = ctx.createLinearGradient(-fr, -fr, fr * 0.5, fr * 0.8);
    sh.addColorStop(0, 'rgba(255,255,255,0.45)');
    sh.addColorStop(0.35, 'rgba(255,255,255,0.06)');
    sh.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = sh;
    ctx.fillRect(-fr, -fr, fr * 2, fr * 2);
    ctx.restore();

    // ticks
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const big = i % 3 === 0;
      const r1 = fr * (big ? 0.72 : 0.81);
      const r2 = fr * 0.93;
      ctx.beginPath();
      ctx.moveTo(Math.sin(a) * r1, -Math.cos(a) * r1);
      ctx.lineTo(Math.sin(a) * r2, -Math.cos(a) * r2);
      ctx.lineWidth = big ? r * 0.055 : r * 0.026;
      ctx.strokeStyle = big ? '#2b2419' : '#4d4331';
      ctx.lineCap = 'round';
      ctx.stroke();
    }

    function hand(a, len, w, col) {
      ctx.beginPath();
      ctx.moveTo(-Math.sin(a) * len * 0.16, Math.cos(a) * len * 0.16);
      ctx.lineTo(Math.sin(a) * len, -Math.cos(a) * len);
      ctx.lineWidth = w;
      ctx.lineCap = 'round';
      ctx.strokeStyle = col;
      ctx.stroke();
    }
    hand(hourAngle, fr * 0.52, r * 0.075, '#241d15');
    hand(minuteAngle, fr * 0.78, r * 0.05, '#241d15');

    // second hand
    const sx = Math.sin(secondAngle) * fr * 0.88;
    const sy = -Math.cos(secondAngle) * fr * 0.88;
    ctx.beginPath();
    ctx.moveTo(-sx * 0.2, -sy * 0.2);
    ctx.lineTo(sx, sy);
    ctx.lineWidth = Math.max(1, r * 0.018);
    ctx.strokeStyle = '#a83228';
    ctx.stroke();

    // center pin
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.065, 0, TAU);
    ctx.fillStyle = '#c8a45a';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, r * 0.03, 0, TAU);
    ctx.fillStyle = '#2a2118';
    ctx.fill();

    ctx.restore();
  }

  const clocks = [
    { x: 76,  y: 178, r: 38, h: 10, m: 10, s: 22 },
    { x: 170, y: 118, r: 44, h: 2,  m: 45, s: 40 },
    { x: 256, y: 96,  r: 50, h: 4,  m: 40, s: 8  },
    { x: 342, y: 118, r: 44, h: 8,  m: 15, s: 51 },
    { x: 436, y: 178, r: 38, h: 5,  m: 50, s: 33 }
  ];
  [0, 1, 3, 4, 2].forEach(i => {
    const c = clocks[i];
    drawClock(
      c.x, c.y, c.r,
      ((c.h % 12) + c.m / 60) * Math.PI / 6,
      c.m * Math.PI / 30,
      c.s * Math.PI / 30
    );
  });

  /* ---------------- koala ---------------- */
  const purple = {
    deep:  '#33224f',
    dark:  '#4b3373',
    mid:   '#6f50a3',
    light: '#a184d6',
    pale:  '#c3a8ee'
  };

  // floor shadow
  g = ctx.createRadialGradient(256, 496, 20, 256, 496, 210);
  g.addColorStop(0, 'rgba(0,0,0,0.55)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(256, 498, 200, 42, 0, 0, TAU);
  ctx.fill();

  // body
  let bgr = ctx.createRadialGradient(230, 430, 20, 256, 480, 145);
  bgr.addColorStop(0, purple.light);
  bgr.addColorStop(0.45, purple.mid);
  bgr.addColorStop(1, purple.deep);
  ctx.beginPath();
  ctx.ellipse(256, 488, 100, 88, 0, 0, TAU);
  ctx.fillStyle = bgr;
  ctx.fill();

  // limbs
  function limb(cx, cy, rx, ry, rot, c1, c2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    const lg = ctx.createLinearGradient(-rx, -ry, rx, ry);
    lg.addColorStop(0, c1);
    lg.addColorStop(1, c2);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fillStyle = lg;
    ctx.fill();
    ctx.restore();
  }
  limb(164, 462, 30, 62, -0.16, purple.light, purple.deep);
  limb(348, 462, 30, 62, 0.16, purple.light, purple.deep);
  limb(202, 508, 44, 26, -0.05, purple.mid, purple.deep);
  limb(310, 508, 44, 26, 0.05, purple.mid, purple.deep);

  // ears
  function ear(cx, cy, rot) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    const eg = ctx.createRadialGradient(-10, -14, 6, 0, 0, 46);
    eg.addColorStop(0, purple.light);
    eg.addColorStop(0.6, purple.mid);
    eg.addColorStop(1, purple.dark);
    ctx.beginPath();
    ctx.ellipse(0, 0, 42, 44, 0, 0, TAU);
    ctx.fillStyle = eg;
    ctx.fill();

    const ig = ctx.createRadialGradient(0, -4, 3, 0, 2, 30);
    ig.addColorStop(0, '#dcc4f4');
    ig.addColorStop(0.7, '#b08fdc');
    ig.addColorStop(1, '#8a68bc');
    ctx.beginPath();
    ctx.ellipse(0, 2, 25, 27, 0, 0, TAU);
    ctx.fillStyle = ig;
    ctx.fill();
    ctx.restore();
  }
  ear(190, 320, -0.18);
  ear(322, 320, 0.18);

  // head
  const hg = ctx.createRadialGradient(246, 334, 10, 256, 396, 96);
  hg.addColorStop(0, purple.pale);
  hg.addColorStop(0.35, purple.light);
  hg.addColorStop(0.72, purple.mid);
  hg.addColorStop(1, purple.deep);
  ctx.beginPath();
  ctx.arc(256, 388, 74, 0, TAU);
  ctx.fillStyle = hg;
  ctx.fill();

  // fur grain on head
  ctx.save();
  ctx.beginPath();
  ctx.arc(256, 388, 74, 0, TAU);
  ctx.clip();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = noisePattern;
  ctx.fillRect(182, 314, 148, 148);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';
  ctx.restore();

  // eyes
  function eye(cx, cy) {
    ctx.beginPath();
    ctx.arc(cx, cy, 11, 0, TAU);
    ctx.fillStyle = '#3a2d4e';
    ctx.fill();
    const eg = ctx.createRadialGradient(cx - 3, cy - 4, 1, cx, cy, 9);
    eg.addColorStop(0, '#5a4a70');
    eg.addColorStop(1, '#100a18');
    ctx.beginPath();
    ctx.arc(cx, cy, 9, 0, TAU);
    ctx.fillStyle = eg;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx - 3, cy - 4, 2.4, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.fill();
  }
  eye(224, 366);
  eye(288, 366);

  // nose
  const ng = ctx.createRadialGradient(250, 388, 4, 256, 404, 30);
  ng.addColorStop(0, '#5b4a72');
  ng.addColorStop(0.4, '#2e2340');
  ng.addColorStop(1, '#150e21');
  ctx.beginPath();
  ctx.ellipse(256, 402, 22, 27, 0, 0, TAU);
  ctx.fillStyle = ng;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(248, 412, 4, 5, -0.2, 0, TAU);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(264, 412, 4, 5, 0.2, 0, TAU);
  ctx.fillStyle = 'rgba(0,0,0,0.55)';
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(250, 391, 7, 5, -0.4, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,0.18)';
  ctx.fill();

  // mouth
  ctx.beginPath();
  ctx.moveTo(256, 429);
  ctx.quadraticCurveTo(256, 441, 242, 443);
  ctx.moveTo(256, 429);
  ctx.quadraticCurveTo(256, 441, 270, 443);
  ctx.strokeStyle = 'rgba(40,28,60,0.75)';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.stroke();

  /* ---------------- stone candle ---------------- */
  // shadow cast on the head
  g = ctx.createRadialGradient(256, 324, 4, 256, 324, 72);
  g.addColorStop(0, 'rgba(18,8,32,0.55)');
  g.addColorStop(1, 'rgba(18,8,32,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(256, 322, 62, 22, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  const cTop = 244, cBot = 320, wTop = 21, wBot = 24;
  function candlePath() {
    ctx.beginPath();
    ctx.moveTo(256 - wTop, cTop);
    ctx.lineTo(256 + wTop, cTop);
    ctx.lineTo(256 + wBot, cBot - 8);
    ctx.quadraticCurveTo(256, cBot + 10, 256 - wBot, cBot - 8);
    ctx.closePath();
  }

  candlePath();
  const sg = ctx.createLinearGradient(256 - wBot, 0, 256 + wBot, 0);
  sg.addColorStop(0, '#3b3b44');
  sg.addColorStop(0.18, '#6f6f7c');
  sg.addColorStop(0.42, '#a9a9b6');
  sg.addColorStop(0.62, '#8b8b98');
  sg.addColorStop(0.85, '#4f4f5a');
  sg.addColorStop(1, '#2c2c34');
  ctx.fillStyle = sg;
  ctx.fill();

  // stone grain + cracks
  ctx.save();
  candlePath();
  ctx.clip();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.5;
  ctx.fillStyle = noisePattern;
  ctx.fillRect(256 - 32, cTop - 6, 64, cBot - cTop + 26);
  ctx.globalAlpha = 1;
  ctx.globalCompositeOperation = 'source-over';

  ctx.strokeStyle = 'rgba(28,28,36,0.55)';
  ctx.lineWidth = 1.2;
  [
    [[243, 256], [252, 272], [246, 288], [255, 300]],
    [[269, 251], [262, 266], [271, 282]],
    [[237, 294], [245, 305]],
    [[262, 296], [268, 308]]
  ].forEach(pts => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  });
  ctx.restore();

  // top face
  ctx.beginPath();
  ctx.ellipse(256, cTop, wTop, 7.5, 0, 0, TAU);
  const tg = ctx.createLinearGradient(256 - wTop, cTop - 8, 256 + wTop, cTop + 8);
  tg.addColorStop(0, '#9a9aa8');
  tg.addColorStop(0.5, '#c2c2cd');
  tg.addColorStop(1, '#5e5e6a');
  ctx.fillStyle = tg;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(256, cTop + 0.5, 13, 4.5, 0, 0, TAU);
  ctx.fillStyle = 'rgba(40,40,50,0.85)';
  ctx.fill();

  // melted wax pool
  const wg = ctx.createRadialGradient(256, cTop, 1, 256, cTop, 14);
  wg.addColorStop(0, '#fff6dd');
  wg.addColorStop(0.7, '#f0dfb6');
  wg.addColorStop(1, 'rgba(230,210,170,0)');
  ctx.beginPath();
  ctx.ellipse(256, cTop, 12, 4.2, 0, 0, TAU);
  ctx.fillStyle = wg;
  ctx.fill();

  // wick
  ctx.beginPath();
  ctx.moveTo(256, cTop - 1);
  ctx.quadraticCurveTo(258, cTop - 8, 256, cTop - 12);
  ctx.strokeStyle = '#1d1712';
  ctx.lineWidth = 2.6;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(256, cTop - 12, 2.6, 0, TAU);
  ctx.fillStyle = '#ffb347';
  ctx.fill();

  // ambient glow
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  g = ctx.createRadialGradient(256, 222, 2, 256, 226, 150);
  g.addColorStop(0, 'rgba(255,196,110,0.55)');
  g.addColorStop(0.3, 'rgba(255,140,50,0.20)');
  g.addColorStop(1, 'rgba(255,90,0,0)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(256, 226, 150, 0, TAU);
  ctx.fill();
  ctx.restore();

  // flame
  function flame(cx, baseY, w, h, c0, c1, c2) {
    const fg = ctx.createRadialGradient(cx, baseY - h * 0.1, 1, cx, baseY - h * 0.35, h * 1.05);
    fg.addColorStop(0, c0);
    fg.addColorStop(0.4, c1);
    fg.addColorStop(1, c2);
    ctx.beginPath();
    ctx.moveTo(cx, baseY - h);
    ctx.bezierCurveTo(cx + w, baseY - h * 0.42, cx + w * 0.8, baseY + h * 0.06, cx, baseY + h * 0.06);
    ctx.bezierCurveTo(cx - w * 0.8, baseY + h * 0.06, cx - w, baseY - h * 0.42, cx, baseY - h);
    ctx.fillStyle = fg;
    ctx.fill();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  flame(256, 232, 20, 48, 'rgba(255,255,230,1)', 'rgba(255,190,80,0.85)', 'rgba(255,90,10,0)');
  flame(256, 232, 12, 32, 'rgba(255,255,255,1)', 'rgba(255,230,150,0.9)', 'rgba(255,150,20,0)');
  flame(256, 231, 6, 17, 'rgba(255,255,255,1)', 'rgba(255,255,220,0.95)', 'rgba(255,220,120,0)');
  ctx.restore();

  // warm bounce light over the scene
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  g = ctx.createRadialGradient(256, 240, 10, 256, 300, 230);
  g.addColorStop(0, 'rgba(255,170,80,0.16)');
  g.addColorStop(0.6, 'rgba(200,120,60,0.05)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  /* ---------------- finish ---------------- */
  const vig = ctx.createRadialGradient(256, 258, 140, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.78)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.05;
  ctx.fillStyle = noisePattern;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();
}