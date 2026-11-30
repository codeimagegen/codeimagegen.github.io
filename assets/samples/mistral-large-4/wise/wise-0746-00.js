async function render(stage) {
  const W = 512, H = 512;
  const S = Math.min(2, window.devicePixelRatio || 1);
  const canvas = document.createElement('canvas');
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(S, S);
  ctx.lineCap = 'round';

  let seed = 123456789;
  const rand = () => {
    seed = (Math.imul(seed, 1103515245) + 12345) | 0;
    seed &= 0x7fffffff;
    return seed / 0x7fffffff;
  };
  const rr = (a, b) => a + rand() * (b - a);
  const TAU = Math.PI * 2;

  function blob(x, y, rx, ry, r, g, b, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const gr = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')');
    gr.addColorStop(1, 'rgba(' + r + ',' + g + ',' + b + ',0)');
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function flake(x, y, r, a, blur) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,' + a + ')';
    if (blur) { ctx.shadowColor = 'rgba(255,255,255,' + a + ')'; ctx.shadowBlur = blur; }
    ctx.beginPath(); ctx.arc(x, y, r, 0, TAU); ctx.fill();
    ctx.restore();
  }

  function star(x, y, r, a) {
    ctx.save();
    ctx.strokeStyle = 'rgba(255,255,255,' + a + ')';
    ctx.shadowColor = 'rgba(255,255,255,0.9)';
    ctx.shadowBlur = 4;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - r, y); ctx.lineTo(x + r, y);
    ctx.moveTo(x, y - r); ctx.lineTo(x, y + r);
    ctx.stroke();
    ctx.restore();
  }

  function drawEye(x, y, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(-2, -2, 0.5, 0, 0, 9);
    g.addColorStop(0, '#453325');
    g.addColorStop(0.5, '#191009');
    g.addColorStop(1, '#040302');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(0, 0, 7.4, 5.7, 0, 0, TAU); ctx.fill();
    ctx.strokeStyle = 'rgba(25,15,10,0.85)';
    ctx.lineWidth = 1.1;
    ctx.beginPath(); ctx.ellipse(0, -0.5, 7.6, 5.9, 0, Math.PI * 1.08, Math.PI * 1.92); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.arc(-2.3, -2.1, 1.6, 0, TAU); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.beginPath(); ctx.arc(2.4, 2.1, 0.8, 0, TAU); ctx.fill();
    ctx.restore();
  }

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#b6c7d6');
  sky.addColorStop(0.55, '#cfdce6');
  sky.addColorStop(1, '#e9eff4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 260);
  blob(115, 75, 190, 130, 255, 247, 228, 0.5);

  // ---------- DISTANT HILLS ----------
  ctx.fillStyle = '#d3dde7';
  ctx.beginPath();
  ctx.moveTo(0, 252);
  ctx.quadraticCurveTo(120, 218, 255, 243);
  ctx.quadraticCurveTo(380, 262, 512, 236);
  ctx.lineTo(512, 272); ctx.lineTo(0, 272);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#e2eaf1';
  ctx.beginPath();
  ctx.moveTo(0, 260);
  ctx.quadraticCurveTo(190, 240, 370, 257);
  ctx.quadraticCurveTo(450, 264, 512, 252);
  ctx.lineTo(512, 280); ctx.lineTo(0, 280);
  ctx.closePath(); ctx.fill();

  for (let i = 0; i < 26; i++) {
    blob(rr(0, 512), rr(250, 258), rr(2, 5), rr(1, 2.5), 95, 115, 140, rr(0.10, 0.22));
  }

  // ---------- SNOW GROUND ----------
  const gnd = ctx.createLinearGradient(0, 252, 0, H);
  gnd.addColorStop(0, '#e6edf4');
  gnd.addColorStop(0.35, '#f2f6f9');
  gnd.addColorStop(1, '#fdfeff');
  ctx.fillStyle = gnd;
  ctx.fillRect(0, 252, W, H - 252);

  const driftShadows = [
    [80, 335, 130, 15, -0.06], [430, 305, 150, 17, 0.05], [140, 440, 170, 20, -0.03],
    [470, 480, 150, 22, 0.04], [70, 505, 130, 18, 0], [300, 330, 190, 13, 0.02], [520, 400, 120, 16, -0.05]
  ];
  for (const [x, y, rx, ry, rot] of driftShadows) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, 'rgba(178,196,220,0.4)');
    g.addColorStop(1, 'rgba(178,196,220,0)');
    ctx.fillStyle = g;
    ctx.scale(1, ry / rx);
    ctx.beginPath(); ctx.arc(0, 0, rx, 0, TAU); ctx.fill();
    ctx.restore();
  }

  ctx.strokeStyle = 'rgba(198,213,229,0.55)';
  ctx.lineWidth = 1.4;
  const windLines = [
    [0, 352, 150, 344, 330, 356, 512, 348],
    [0, 402, 120, 412, 300, 398, 512, 410],
    [0, 470, 180, 462, 360, 476, 512, 468]
  ];
  for (const [x0, y0, x1, y1, x2, y2, x3, y3] of windLines) {
    ctx.beginPath(); ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
    ctx.stroke();
  }

  for (let i = 0; i < 240; i++) {
    flake(rr(0, 512), rr(256, 512), rr(0.4, 1.2), rr(0.35, 0.95), 0);
  }
  for (let i = 0; i < 12; i++) star(rr(10, 502), rr(260, 505), rr(1.8, 3.4), rr(0.5, 0.9));

  // ---------- BACKGROUND SNOWFLAKES ----------
  for (let i = 0; i < 120; i++) {
    const big = rand() < 0.22;
    flake(rr(0, 512), rr(0, 512), big ? rr(2.2, 3.2) : rr(0.5, 1.9), rr(0.18, big ? 0.35 : 0.8), big ? rr(2, 4) : 0);
  }

  // ================= ARCTIC FOX =================
  const union = new Path2D();
  // head
  union.moveTo(208, 96);
  union.bezierCurveTo(197, 116, 190, 140, 187, 163);
  union.bezierCurveTo(184, 183, 185, 203, 191, 219);
  union.bezierCurveTo(194, 237, 208, 253, 226, 262);
  union.bezierCurveTo(240, 270, 272, 270, 287, 261);
  union.bezierCurveTo(305, 252, 319, 237, 322, 219);
  union.bezierCurveTo(328, 203, 329, 183, 326, 162);
  union.bezierCurveTo(323, 139, 320, 117, 315, 100);
  union.bezierCurveTo(304, 116, 291, 127, 279, 132);
  union.bezierCurveTo(270, 128, 262, 127, 256, 128);
  union.bezierCurveTo(248, 128, 238, 129, 228, 133);
  union.bezierCurveTo(221, 122, 213, 109, 208, 96);
  union.closePath();
  // body
  union.moveTo(216, 278);
  union.bezierCurveTo(198, 296, 187, 334, 184, 372);
  union.bezierCurveTo(182, 402, 198, 424, 228, 431);
  union.bezierCurveTo(252, 436, 286, 436, 310, 429);
  union.bezierCurveTo(330, 422, 335, 398, 331, 371);
  union.bezierCurveTo(327, 336, 315, 300, 297, 281);
  union.bezierCurveTo(282, 270, 230, 270, 216, 278);
  union.closePath();
  // tail
  union.moveTo(314, 318);
  union.bezierCurveTo(352, 296, 402, 295, 430, 322);
  union.bezierCurveTo(455, 345, 459, 381, 443, 407);
  union.bezierCurveTo(468, 422, 459, 453, 427, 463);
  union.bezierCurveTo(393, 475, 338, 473, 305, 458);
  union.bezierCurveTo(284, 449, 271, 441, 267, 430);
  union.bezierCurveTo(263, 421, 270, 413, 283, 409);
  union.bezierCurveTo(307, 401, 335, 396, 355, 382);
  union.bezierCurveTo(374, 369, 379, 352, 367, 338);
  union.bezierCurveTo(354, 324, 333, 316, 314, 318);
  union.closePath();
  // fluff bumps
  const bumps = [
    [196, 236, 20], [320, 230, 20], [188, 200, 16], [326, 200, 16],
    [210, 290, 22], [305, 290, 22], [256, 278, 24], [215, 415, 26], [305, 420, 26],
    [452, 400, 22], [400, 468, 20], [300, 462, 18], [430, 340, 24]
  ];
  for (const [cx, cy, r] of bumps) {
    union.moveTo(cx + r, cy);
    union.arc(cx, cy, r, 0, TAU);
  }
  // paws
  union.moveTo(245, 426); union.ellipse(232, 426, 13, 9, 0, 0, TAU);
  union.moveTo(275, 430); union.ellipse(262, 430, 13, 9, 0, 0, TAU);

  // ear interiors
  const earInner = new Path2D();
  earInner.moveTo(209, 103);
  earInner.lineTo(219, 131);
  earInner.quadraticCurveTo(211, 136, 199, 140);
  earInner.quadraticCurveTo(203, 122, 209, 103);
  earInner.closePath();
  earInner.moveTo(312, 107);
  earInner.lineTo(299, 133);
  earInner.quadraticCurveTo(307, 138, 318, 142);
  earInner.quadraticCurveTo(315, 124, 312, 107);
  earInner.closePath();

  // cast shadow on snow
  blob(300, 452, 168, 20, 95, 115, 145, 0.42);
  blob(288, 450, 112, 12, 75, 95, 128, 0.38);
  blob(420, 445, 70, 12, 95, 115, 145, 0.30);

  // base fill
  const base = ctx.createLinearGradient(180, 90, 470, 470);
  base.addColorStop(0, '#ffffff');
  base.addColorStop(0.4, '#f8f9f7');
  base.addColorStop(0.72, '#ebeff4');
  base.addColorStop(1, '#dbe3ec');
  ctx.fillStyle = base;
  ctx.fill(union);

  // ===== clipped shading + fur =====
  ctx.save();
  ctx.clip(union);

  blob(360, 320, 130, 170, 140, 160, 195, 0.34);
  blob(256, 288, 60, 28, 140, 155, 185, 0.30);
  blob(256, 355,