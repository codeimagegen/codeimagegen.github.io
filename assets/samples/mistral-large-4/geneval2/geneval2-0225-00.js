async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const TAU = Math.PI * 2;

  const ell = (x, y, rx, ry, rot, fill) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot || 0, 0, TAU);
    if (fill !== undefined) { ctx.fillStyle = fill; ctx.fill(); }
  };
  const circ = (x, y, r, fill) => ell(x, y, r, r, 0, fill);
  const tri = (x1, y1, x2, y2, x3, y3, fill) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.lineTo(x3, y3);
    ctx.closePath();
    if (fill !== undefined) { ctx.fillStyle = fill; ctx.fill(); }
  };
  const rr = (x, y, w, h, r, fill) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
    if (fill !== undefined) { ctx.fillStyle = fill; ctx.fill(); }
  };
  const shadow = (x, y, rx, ry, alpha) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.1, 0, 0, rx);
    g.addColorStop(0, 'rgba(70,40,15,' + (alpha || 0.35) + ')');
    g.addColorStop(1, 'rgba(70,40,15,0)');
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, TAU);
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  };
  const sparkle = (x, y, s) => {
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x, y, x + s, y);
    ctx.quadraticCurveTo(x, y, x, y + s);
    ctx.quadraticCurveTo(x, y, x - s, y);
    ctx.quadraticCurveTo(x, y, x, y - s);
    ctx.fillStyle = 'rgba(255,252,235,0.9)';
    ctx.fill();
  };

  // ---------- background ----------
  let g = ctx.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#fdeed7');
  g.addColorStop(0.6, '#f7dfba');
  g.addColorStop(1, '#eec98f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  [[60, 80, 42], [452, 62, 56], [482, 300, 36], [38, 300, 52], [122, 178, 22], [402, 142, 26]]
    .forEach(b => circ(b[0], b[1], b[2], 'rgba(255,255,255,0.18)'));

  // table
  const tg = ctx.createLinearGradient(0, 440, 0, 512);
  tg.addColorStop(0, '#b97f45');
  tg.addColorStop(1, '#8f5c2c');
  ctx.fillStyle = tg;
  ctx.fillRect(0, 440, 512, 72);
  ctx.fillStyle = 'rgba(255,230,190,0.35)';
  ctx.fillRect(0, 440, 512, 4);
  ctx.strokeStyle = 'rgba(90,55,20,0.35)';
  ctx.lineWidth = 2;
  [466, 491].forEach(y => {
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(512, y); ctx.stroke();
  });

  // ---------- giant cookie ----------
  const CX = 256, CY = 230, CR = 160;
  shadow(CX, 444, 145, 10, 0.22);

  const glow = ctx.createRadialGradient(CX, CY, CR * 0.6, CX, CY, CR * 1.35);
  glow.addColorStop(0, 'rgba(255,235,200,0)');
  glow.addColorStop(0.75, 'rgba(255,220,170,0.28)');
  glow.addColorStop(1, 'rgba(255,220,170,0)');
  circ(CX, CY, CR * 1.35, glow);

  ctx.beginPath();
  const N = 44;
  for (let i = 0; i <= N; i++) {
    const a = (i / N) * TAU;
    const r = CR + Math.sin(a * 9 + 0.8) * 4 + Math.sin(a * 17 + 2.1) * 2.5;
    const px = CX + Math.cos(a) * r;
    const py = CY + Math.sin(a) * r * 0.97;
    if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
  }
  ctx.closePath();
  const cg = ctx.createRadialGradient(CX - 48, CY - 58, 20, CX, CY, CR + 8);
  cg.addColorStop(0, '#e2a75c');
  cg.addColorStop(0.55, '#c9853c');
  cg.addColorStop(1, '#9d5f26');
  ctx.fillStyle = cg;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#8a4f1e';
  ctx.stroke();

  ctx.save();
  ctx.clip();
  ell(CX - 62, CY - 72, 72, 56, 0.4, 'rgba(255,220,160,0.25)');
  ell(CX + 72, CY + 62, 82, 62, -0.3, 'rgba(150,90,35,0.18)');
  ell(CX - 22, CY + 95, 62, 42, 0.2, 'rgba(150,90,35,0.15)');

  ctx.strokeStyle = 'rgba(120,70,25,0.55)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  [
    [CX, CY, CX - 40, CY + 30, CX - 72, CY + 22, CX - 98, CY + 48],
    [CX + 10, CY - 12, CX + 56, CY - 44, CX + 92, CY - 32, CX + 112, CY - 64],
    [CX - 12, CY + 22, CX - 32, CY + 62, CX - 22, CY + 98, CX - 48, CY + 124],
    [CX + 32, CY + 12, CX + 72, CY + 42, CX + 62, CY + 82, CX + 88, CY + 108],
    [CX - 60, CY - 40, CX - 30, CY - 10, CX - 10, CY - 40, CX + 20, CY - 55]
  ].forEach(c => {
    ctx.beginPath();
    ctx.moveTo(c[0], c[1]);
    ctx.bezierCurveTo(c[2], c[3], c[4], c[5], c[6], c[7]);
    ctx.stroke();
  });

  [
    [CX - 72, CY - 62], [CX + 20, CY - 88], [CX + 78, CY - 26], [CX + 98, CY + 46],
    [CX + 42, CY + 98], [CX - 30, CY + 84], [CX - 98, CY + 36], [CX - 56, CY - 12],
    [CX + 12, CY + 22], [CX - 16, CY - 44], [CX + 58, CY + 46], [CX - 84, CY + 82],
    [CX + 120, CY + 10], [CX - 40, CY + 40]
  ].forEach((p, i) => {
    ctx.save();
    ctx.translate(p[0], p[1]);
    ctx.rotate(((i * 0.9) % 1.2) - 0.6);
    const rg = ctx.createRadialGradient(-3, -4, 1, 0, 0, 13);
    rg.addColorStop(0, '#7a4e28');
    rg.addColorStop(1, '#38200f');
    ctx.beginPath();
    ctx.ellipse(0, 0, 11, 9, 0, 0, TAU);
    ctx.fillStyle = rg;
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-3, -3.5, 4, 2.6, -0.4, 0, TAU);
    ctx.fillStyle = 'rgba(255,215,170,0.3)';
    ctx.fill();
    ctx.restore();
  });
  ctx.restore();

  sparkle(118, 92, 7);
  sparkle(402, 108, 6);
  sparkle(436, 262, 5);
  sparkle(88, 252, 5);
  sparkle(302, 52, 5);

  // ---------- dogs ----------
  function drawDog(x, o) {
    shadow(x, 480, 74, 13, 0.32);
    ctx.save();
    ctx.translate(x - 54, 425);
    ctx.rotate(-0.5);
    ell(0, 0, 26, 11, 0, o.dark);
    ctx.restore();
    ell(x - 46, 472, 17, 10, 0.15, o.dark);
    ell(x + 46, 472, 17, 10, -0.15, o.dark);

    const bg = ctx.createRadialGradient(x - 18, 330, 15, x, 400, 100);
    bg.addColorStop(0, o.light);
    bg.addColorStop(1, o.fur);
    ell(x, 400, 58, 80, 0, bg);
    ell(x, 418, 30, 48, 0, 'rgba(255,242,220,0.5)');
    rr(x - 27, 425, 20, 55, 9, o.fur);
    rr(x + 7, 425, 20, 55, 9, o.fur);
    ell(x - 17, 480, 14, 8, 0, o.light);
    ell(x + 17, 480, 14, 8, 0, o.light);
    ell(x, 375, 28, 42, 0, 'rgba(255,244,225,0.55)');

    ctx.save();
    ctx.translate(x, 288);
    ctx.rotate(o.tilt);
    if (o.ear === 'flop') {
      ell(-44, -6, 15, 34, 0.4, o.dark);
      ell(44, -6, 15, 34, -0.4, o.dark);
      ell(-44, -4, 8, 22, 0.4, 'rgba(255,220,190,0.35)');
      ell(44, -4, 8, 22, -0.4, 'rgba(255,220,190,0.35)');
    } else {
      tri(-38, -28, -26, -66, -8, -36, o.dark);
      tri(38, -28, 26, -66, 8, -36, o.dark);
      tri(-31, -32, -26, -56, -16, -36, 'rgba(255,220,190,0.4)');
      tri(31, -32, 26, -56, 16, -36, 'rgba(255,220,190,0.4)');
    }
    const hg = ctx.createRadialGradient(-16, -20, 8, 0, 0, 55);
    hg.addColorStop(0, o.light);
    hg.addColorStop(1, o.fur);
    circ(0, 0, 50, hg);
    ell(-34, 20, 15, 11, 0.3, 'rgba(255,244,225,0.5)');
    ell(34, 20, 15, 11, -0.3, 'rgba(255,244,225,0.5)');
    ell(0, 24, 24, 17, 0, o.light);
    ell(0, 13, 10, 7.5, 0, '#2f2115');
    ell(-3, 11, 3.5, 2.4, 0, 'rgba(255,255,255,0.55)');
    if (o.tongue) {
      rr(-6, 28, 12, 18, 6, '#e57a8a');
      ctx.strokeStyle = 'rgba(160,60,80,0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath(); ctx.moveTo(0, 32); ctx.lineTo(0, 42); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(60,40,20,0.7)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(0, 20); ctx.lineTo(0, 28); ctx.stroke();
    ctx.beginPath(); ctx.arc(-6, 28, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.beginPath(); ctx.arc(6, 28, 6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    circ(-19, -8, 6.5, '#241708');
    circ(19, -8, 6.5, '#241708');
    circ(-17, -10, 2.2, 'rgba(255,255,255,0.9)');
    circ(21, -10, 2.2, 'rgba(255,255,255,0.9)');
    circ(-19, -20, 2.5, o.dark);
    circ(19, -20, 2.5, o.dark);
    ctx.restore();
  }

  drawDog(104, { fur: '#cf9350', dark: '#a06a32', light: '#e8c084', ear: 'flop', tilt: 0.08, tongue: true });
  drawDog(408, { fur: '#7d6a58', dark: '#5d4c3e', light: '#a8917c', ear: 'pointy', tilt: -0.1, tongue: false });

  // ---------- pig (in front of the cookie) ----------
  function drawPig(x) {
    const PINK = '#f3aec0', PINK_D = '#e58ba0', PINK_L = '#f9ccd6';
    shadow(x, 496, 84, 12, 0.32);
    ctx.strokeStyle = PINK_D;
    ctx.lineWidth = 5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(x + 74, 448, 9, -1.2, 4.4);
    ctx.stroke();
    rr(x - 54, 476, 18, 22, 8, PINK_D);
    rr(x - 24, 482, 18, 18, 8, PINK_D);
    rr(x + 6, 482, 18, 18, 8, PINK_D);
    rr(x + 36, 476, 18, 22, 8, PINK_D);
    rr(x - 54, 490, 18, 8, 4, '#c96f88');
    rr(x - 24, 492, 18, 8, 4, '#c96f88');
    rr(x + 6, 492, 18, 8, 4, '#c96f88');
    rr(x + 36, 490, 18, 8, 4, '#c96f88');

    const bg = ctx.createRadialGradient(x - 25, 415, 12, x, 450, 90);
    bg.addColorStop(0, PINK_L);
    bg.addColorStop(1, PINK);
    ell(x, 448, 72, 56, 0, bg);
    ell(x - 30, 435, 14, 10, 0.5, 'rgba(210,120,145,0.5)');

    ctx.save();
    ctx.translate(x, 376);
    tri(-30, -30, -16, -64, -2, -34, PINK);
    tri(30, -30, 16, -64, 2, -34, PINK);
    tri(-24, -34, -17, -56, -8, -36, PINK_D);
    tri(24, -34, 17, -56, 8, -36, PINK_D);
    const hg = ctx.createRadialGradient(-15, -18, 8, 0, 0, 52);
    hg.addColorStop(0, PINK_L);
    hg.addColorStop(1, PINK);
    circ(0, 0, 48, hg);
    circ(-18, -6, 5.5, '#402832');
    circ(18, -6, 5.5, '#402832');
    circ(-16, -8, 1.8, 'rgba(255,255,255,0.9)');
    circ(20, -8, 1.8, 'rgba(255,255,255,0.9)');
    ell(-30, 12, 8, 5, 0, 'rgba(225,105,140,0.45)');
    ell(30, 12, 8, 5, 0, 'rgba(225,105,140,0.45)');
    ctx.lineWidth = 2;
    ctx.strokeStyle = 'rgba(190,100,125,0.6)';
    ctx.beginPath();
    ctx.ellipse(0, 17, 20, 14, 0, 0, TAU);
    ctx.stroke();
    ell(0, 17, 20, 14, 0, PINK_D);
    ell(-7, 17, 3.6, 5, 0, '#b25a74');
    ell(7, 17, 3.6, 5, 0, '#b25a74');
    ctx.strokeStyle = 'rgba(170,85,110,0.65)';
    ctx.beginPath();
    ctx.arc(0, 27, 9, 0.2 * Math.PI, 0.8 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }

  drawPig(256);

  // ---------- vignette ----------
  const vg = ctx.createRadialGradient(256, 250, 190, 256, 256, 370);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(80,45,15,0.28)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}