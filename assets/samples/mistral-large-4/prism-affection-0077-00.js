async function render(stage) {
  const S = 512;
  const canvas = document.createElement('canvas');
  canvas.width = S;
  canvas.height = S;
  canvas.style.display = 'block';
  canvas.style.background = '#030612';
  stage.appendChild(canvas);
  const x = canvas.getContext('2d');

  function mulberry32(a) {
    return function () {
      var t = a += 0x6D2B79F5;
      t = Math.imul(t ^ t >>> 15, t | 1);
      t ^= t + Math.imul(t ^ t >>> 7, t | 61);
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }
  const rand = mulberry32(20240613);

  let sky = x.createLinearGradient(0, 0, 0, 365);
  sky.addColorStop(0, '#02040d');
  sky.addColorStop(0.42, '#071634');
  sky.addColorStop(0.72, '#102a4d');
  sky.addColorStop(1, '#1c4a63');
  x.fillStyle = sky;
  x.fillRect(0, 0, S, S);

  for (let i = 0; i < 260; i++) {
    const sx = rand() * S;
    const sy = rand() * 330;
    const r = rand() * 1.25 + 0.15;
    const a = 0.25 + rand() * 0.75;
    x.fillStyle = `rgba(255,255,255,${a})`;
    x.beginPath();
    x.arc(sx, sy, r, 0, Math.PI * 2);
    x.fill();
    if (rand() > 0.86) {
      x.fillStyle = `rgba(170,220,255,${a * 0.18})`;
      x.beginPath();
      x.arc(sx, sy, r * 4, 0, Math.PI * 2);
      x.fill();
    }
  }

  x.save();
  x.globalCompositeOperation = 'lighter';
  if ('filter' in x) x.filter = 'blur(3px)';
  for (let i = 0; i < 82; i++) {
    const px = rand() * 580 - 40;
    const top = rand() * 85 + 4;
    const bot = 145 + rand() * 190;
    const hue = 125 + rand() * 165;
    const a = 0.025 + rand() * 0.075;
    const g = x.createLinearGradient(0, top, 0, bot);
    g.addColorStop(0, `hsla(${hue},100%,72%,0)`);
    g.addColorStop(0.35, `hsla(${hue},100%,66%,${a})`);
    g.addColorStop(0.72, `hsla(${(hue + 45) % 360},100%,62%,${a * 0.75})`);
    g.addColorStop(1, `hsla(${(hue + 80) % 360},100%,58%,0)`);
    x.strokeStyle = g;
    x.lineWidth = 1 + rand() * 5.5;
    x.lineCap = 'round';
    x.beginPath();
    x.moveTo(px, top);
    x.bezierCurveTo(px + rand() * 70 - 35, top + (bot - top) * 0.3, px + rand() * 95 - 48, top + (bot - top) * 0.68, px + rand() * 120 - 60, bot);
    x.stroke();
  }
  x.restore();

  function auroraBand(cp, hue, w) {
    x.save();
    x.globalCompositeOperation = 'lighter';
    x.lineCap = 'round';
    x.lineJoin = 'round';
    if ('filter' in x) x.filter = 'blur(9px)';
    for (let k = 0; k < 7; k++) {
      x.beginPath();
      x.moveTo(cp[0][0], cp[0][1]);
      x.bezierCurveTo(cp[1][0], cp[1][1], cp[2][0], cp[2][1], cp[3][0], cp[3][1]);
      x.lineWidth = w * (1 - k * 0.13);
      x.strokeStyle = `hsla(${hue + k * 9},96%,${60 + k * 4}%,${0.018 + k * 0.018})`;
      x.shadowColor = `hsla(${hue},100%,72%,0.75)`;
      x.shadowBlur = 26;
      x.stroke();
    }
    x.restore();
  }
  auroraBand([[-60, 95], [120, 35], [300, 165], [575, 55]], 145, 58);
  auroraBand([[-70, 150], [140, 90], [330, 215], [580, 120]], 168, 42);
  auroraBand([[-40, 45], [170, 10], [360, 105], [560, 25]], 275, 34);
  auroraBand([[-80, 220], [160, 150], [360, 260], [590, 190]], 205, 28);

  x.save();
  x.globalCompositeOperation = 'lighter';
  const glow = x.createRadialGradient(250, 330, 10, 250, 330, 260);
  glow.addColorStop(0, 'rgba(80,230,190,0.20)');
  glow.addColorStop(0.55, 'rgba(70,140,220,0.08)');
  glow.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = glow;
  x.fillRect(0, 0, S, 380);
  x.restore();

  function ridge(points, fill) {
    x.beginPath();
    x.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) x.lineTo(points[i][0], points[i][1]);
    x.lineTo(S, 380);
    x.lineTo(0, 380);
    x.closePath();
    x.fillStyle = fill;
    x.fill();
  }
  ridge([[0,318],[58,286],[104,312],[158,270],[220,318],[286,292],[356,326],[430,300],[512,330]], '#081426');
  ridge([[0,342],[70,318],[132,340],[210,304],[292,348],[372,322],[452,352],[512,338]], '#0d1e35');
  x.strokeStyle = 'rgba(190,230,255,0.16)';
  x.lineWidth = 1.2;
  x.beginPath();
  x.moveTo(158,270); x.lineTo(178,286); x.lineTo(210,304);
  x.moveTo(286,292); x.lineTo(312,312); x.lineTo(372,322);
  x.stroke();

  let snow = x.createLinearGradient(0, 330, 0, S);
  snow.addColorStop(0, '#9fc4e2');
  snow.addColorStop(0.35, '#c9e2f5');
  snow.addColorStop(1, '#eef8ff');
  x.fillStyle = snow;
  x.fillRect(0, 330, S, S - 330);
  x.save();
  x.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 26; i++) {
    const px = rand() * S;
    const py = 340 + rand() * 165;
    const r = 30 + rand() * 90;
    const g = x.createRadialGradient(px, py, 0, px, py, r);
    g.addColorStop(0, `rgba(255,255,255,${0.08 + rand() * 0.12})`);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    x.fillStyle = g;
    x.beginPath();
    x.ellipse(px, py, r, r * 0.28, 0, 0, Math.PI * 2);
    x.fill();
  }
  x.restore();

  x.save();
  x.globalCompositeOperation = 'lighter';
  const halo = x.createRadialGradient(335, 352, 8, 335, 352, 165);
  halo.addColorStop(0, 'rgba(255,205,130,0.55)');
  halo.addColorStop(0.35, 'rgba(120,220,255,0.20)');
  halo.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = halo;
  x.beginPath();
  x.ellipse(335, 350, 165, 130, 0, 0, Math.PI * 2);
  x.fill();
  x.restore();

  const dome = new Path2D();
  dome.moveTo(237, 362);
  dome.ellipse(335, 362, 98, 88, 0, Math.PI, 0, false);
  dome.closePath();
  x.save();
  x.clip(dome);
  let ice = x.createRadialGradient(335, 362, 8, 335, 345, 150);
  ice.addColorStop(0, 'rgba(255,214,145,0.95)');
  ice.addColorStop(0.22, 'rgba(190,235,255,0.88)');
  ice.addColorStop(0.58, 'rgba(112,160,210,0.92)');
  ice.addColorStop(1, 'rgba(38,66,105,0.98)');
  x.fillStyle = ice;
  x.fillRect(230, 265, 220, 105);
  let frost = x.createLinearGradient(237, 274, 433, 362);
  frost.addColorStop(0, 'rgba(255,255,255,0.75)');
  frost.addColorStop(0.35, 'rgba(220,245,255,0.20)');
  frost.addColorStop(1, 'rgba(255,180,110,0.28)');
  x.fillStyle = frost;
  x.fillRect(230, 265, 220, 105);
  x.strokeStyle = 'rgba(235,250,255,0.28)';
  x.lineWidth = 1.1;
  for (const yy of [292, 312, 332, 352]) {
    x.beginPath();
    x.moveTo(232, yy);
    x.quadraticCurveTo(335, yy - 16, 438, yy);
    x.stroke();
  }
  x.strokeStyle = 'rgba(15,35,65,0.28)';
  for (let a = -168; a <= -12; a += 16) {
    const rad = a * Math.PI / 180;
    const ex = 335 + 98 * Math.cos(rad);
    const ey = 362 + 88 * Math.sin(rad);
    x.beginPath();
    x.moveTo(335, 362);
    x.lineTo(ex, ey);
    x.stroke();
  }
  for (let row = 0; row < 4; row++) {
    const y1 = [292, 312, 332, 352][row];
    const y0 = row === 0 ? 274 : [292, 312, 332][row - 1];
    const off = row % 2 ? 12 : 0;
    for (let xx = 246 + off; xx < 430; xx += 24) {
      x.beginPath();
      x.moveTo(xx, y1);
      x.lineTo(xx + (xx - 335) * 0.12, y0);
      x.stroke();
    }
  }
  x.restore();
  x.strokeStyle = 'rgba(240,252,255,0.55)';
  x.lineWidth = 2;
  x.beginPath();
  x.ellipse(335, 362, 98, 88, 0, Math.PI * 1.08, Math.PI * 1.72);
  x.stroke();

  x.save();
  x.globalCompositeOperation = 'lighter';
  const spill = x.createRadialGradient(335, 366, 4, 335, 382, 145);
  spill.addColorStop(0, 'rgba(255,226,150,0.85)');
  spill.addColorStop(0.35, 'rgba(255,190,105,0.38)');
  spill.addColorStop(1, 'rgba(255,180,90,0)');
  x.fillStyle = spill;
  x.beginPath();
  x.ellipse(335, 386, 150, 42, 0, 0, Math.PI * 2);
  x.fill();
  const beam = x.createLinearGradient(335, 350, 225, 410);
  beam.addColorStop(0, 'rgba(255,215,140,0.30)');
  beam.addColorStop(1, 'rgba(255,215,140,0)');
  x.fillStyle = beam;
  x.beginPath();
  x.moveTo(318, 352);
  x.lineTo(352, 352);
  x.lineTo(285, 420);
  x.lineTo(190, 405);
  x.closePath();
  x.fill();
  x.restore();

  const door = new Path2D();
  door.moveTo(313, 362);
  door.lineTo(313, 340);
  door.quadraticCurveTo(313, 317, 335, 317);
  door.quadraticCurveTo(357, 317, 357, 340);
  door.lineTo(357, 362);
  door.closePath();
  let dg = x.createRadialGradient(335, 356, 2, 335, 350, 48);
  dg.addColorStop(0, '#fff9d8');
  dg.addColorStop(0.35, '#ffd27a');
  dg.addColorStop(0.72, '#a85f24');
  dg.addColorStop(1, '#2a1a12');
  x.fillStyle = dg;
  x.fill(door);
  x.strokeStyle = 'rgba(20,35,60,0.65)';
  x.lineWidth = 3;
  x.stroke(door);
  x.save();
  x.globalCompositeOperation = 'lighter';
  const inner = x.createRadialGradient(335, 344, 1, 335, 344, 24);
  inner.addColorStop(0, 'rgba(255,255,230,0.95)');
  inner.addColorStop(1, 'rgba(255,170,80,0)');
  x.fillStyle = inner;
  x.fill(door);
  x.restore();

  const shadow = x.createRadialGradient(228, 416, 2, 228, 416, 42);
  shadow.addColorStop(0, 'rgba(5,12,28,0.55)');
  shadow.addColorStop(1, 'rgba(5,12,28,0)');
  x.fillStyle = shadow;
  x.beginPath();
  x.ellipse(228, 416, 42, 10, 0, 0, Math.PI * 2);
  x.fill();

  const fig = x.createLinearGradient(205, 315, 248, 418);
  fig.addColorStop(0, '#030711');
  fig.addColorStop(0.55, '#081426');
  fig.addColorStop(1, '#1b2c3d');
  x.fillStyle = fig;
  x.beginPath();
  x.moveTo(207, 414);
  x.bezierCurveTo(205, 392, 210, 362, 218, 344);
  x.bezierCurveTo(221, 336, 229, 334, 233, 342);
  x.bezierCurveTo(241, 360, 246, 392, 244, 414);
  x.bezierCurveTo(236, 420, 215, 420, 207, 414);
  x.closePath();
  x.fill();
  x.save();
  x.translate(230, 326);
  x.rotate(-0.28);
  x.beginPath();
  x.ellipse(0, 0, 9.5, 11.5, 0, 0, Math.PI * 2);
  x.fillStyle = fig;
  x.fill();
  x.beginPath();
  x.moveTo(6, -8);
  x.quadraticCurveTo(15, -4, 10, 4);
  x.quadraticCurveTo(7, 8, 3, 6);
  x.closePath();
  x.fill();
  x.restore();
  x.strokeStyle = '#050b18';
  x.lineWidth = 6;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(233, 350);
  x.bezierCurveTo(244, 358, 247, 370, 238, 379);
  x.stroke();
  x.strokeStyle = '#040a16';
  x.lineWidth = 5;
  x.beginPath();
  x.moveTo(221, 352);
  x.bezierCurveTo(210, 366, 214, 382, 226, 388);
  x.stroke();
  x.fillStyle = '#030711';
  x.beginPath();
  x.ellipse(216, 416, 9, 4.5, 0, 0, Math.PI * 2);
  x.ellipse(238, 416, 9, 4.5, 0, 0, Math.PI * 2);
  x.fill();
  x.strokeStyle = 'rgba(255,196,125,0.68)';
  x.lineWidth = 2;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(233, 342);
  x.bezierCurveTo(241, 360, 246, 392, 244, 414);
  x.stroke();
  x.beginPath();
  x.arc(230, 326, 10, -0.7, 1.25);
  x.stroke();
  x.strokeStyle = 'rgba(135,225,255,0.30)';
  x.beginPath();
  x.moveTo(218, 344);
  x.bezierCurveTo(210, 362, 205, 392, 207, 414);
  x.stroke();
  x.beginPath();
  x.arc(230, 326, 10, 2.2, 4.2);
  x.stroke();
  x.strokeStyle = 'rgba(120,210,255,0.22)';
  x.lineWidth = 2.4;
  x.beginPath();
  x.moveTo(224, 338);
  x.bezierCurveTo(205, 330, 190, 338, 184, 352);
  x.stroke();

  x.save();
  x.globalAlpha = 0.45;
  for (let i = 0; i < 7; i++) {
    const fx = 246 + i * 11 + rand() * 4;
    const fy = 410 - i * 4 + rand() * 3;
    x.fillStyle = 'rgba(40,70,105,0.35)';
    x.beginPath();
    x.ellipse(fx, fy, 3.2, 1.8, -0.35, 0, Math.PI * 2);
    x.fill();
  }
  x.restore();

  for (let i = 0; i < 130; i++) {
    const px = rand() * S;
    const py = 335 + rand() * 177;
    const a = rand() * 0.5;
    x.fillStyle = `rgba(255,255,255,${a})`;
    x.fillRect(px, py, rand() > 0.9 ? 2 : 1, 1);
  }
  x.save();
  x.globalAlpha = 0.05;
  for (let i = 0; i < 900; i++) {
    const px = rand() * S;
    const py = rand() * S;
    x.fillStyle = rand() > 0.5 ? '#ffffff' : '#000428';
    x.fillRect(px, py, 1, 1);
  }
  x.restore();
  await Promise.resolve();
}