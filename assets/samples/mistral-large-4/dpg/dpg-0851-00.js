async function render(stage) {
  stage.textContent = '';
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.style.overflow = 'hidden';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.imageSmoothingEnabled = true;

  const TAU = Math.PI * 2;
  let s = 123456789;
  const rand = () => {
    s |= 0;
    s = s + 0x6D2B79F5 | 0;
    let t = Math.imul(s ^ s >>> 15, 1 | s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  const rgba = (r, g, b, a) => `rgba(${r},${g},${b},${a})`;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function softEllipse(cx, cy, rx, ry, rot, r, g, b, a) {
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, rgba(r, g, b, a));
    grad.addColorStop(1, rgba(r, g, b, 0));
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);
    ctx.scale(rx, ry);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  function streak(x, y, len, w, rot, a) {
    const g = ctx.createLinearGradient(0, 0, 0, len);
    g.addColorStop(0, rgba(58, 53, 47, 0));
    g.addColorStop(0.22, rgba(58, 53, 47, a));
    g.addColorStop(0.78, rgba(48, 43, 38, a * 0.72));
    g.addColorStop(1, rgba(48, 43, 38, 0));
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = g;
    ctx.fillRect(-w / 2, 0, w, len);
    ctx.restore();
  }

  function strokeLine(x1, y1, x2, y2, w, color) {
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  function tube(x1, y1, x2, y2, w) {
    strokeLine(x1 + 1.5, y1 + 1.5, x2 + 1.5, y2 + 1.5, w + 2, 'rgba(0,0,0,0.38)');
    strokeLine(x1, y1, x2, y2, w, '#0a0a0b');
    strokeLine(x1 - 1, y1 - 1, x2 - 1, y2 - 1, Math.max(1, w * 0.24), 'rgba(255,255,255,0.10)');
  }

  const wallGrad = ctx.createLinearGradient(0, 0, 0, 430);
  wallGrad.addColorStop(0, '#f8f6f0');
  wallGrad.addColorStop(0.55, '#e9e6de');
  wallGrad.addColorStop(1, '#d4d0c7');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 430);

  for (let i = 0; i < 46; i++) {
    const x = rand() * 512;
    const y = rand() * 405;
    const rx = 18 + rand() * 82;
    const ry = 8 + rand() * 38;
    if (rand() < 0.58) softEllipse(x, y, rx, ry, rand() * TAU, 82, 77, 70, 0.035 + rand() * 0.08);
    else softEllipse(x, y, rx, ry, rand() * TAU, 122, 106, 82, 0.03 + rand() * 0.06);
  }

  for (let i = 0; i < 38; i++) {
    const x = rand() * 512;
    const y = rand() < 0.35 ? rand() * 35 : 40 + rand() * 330;
    streak(x, y, 35 + rand() * 155, 2 + rand() * 10, (rand() - 0.5) * 0.12, 0.04 + rand() * 0.085);
  }

  for (let i = 0; i < 28; i++) {
    const x = rand() * 512;
    const y = 320 + rand() * 88;
    streak(x, y, 18 + rand() * 78, 2 + rand() * 8, (rand() - 0.5) * 0.55, 0.045 + rand() * 0.08);
  }

  softEllipse(244, 118, 42, 118, 0.04, 70, 65, 58, 0.10);
  streak(256, 0, 190, 13, 0.02, 0.12);
  softEllipse(58, 360, 95, 26, 0.1, 60, 55, 50, 0.13);
  softEllipse(492, 330, 55, 90, -0.05, 70, 64, 56, 0.11);
  softEllipse(0, 0, 170, 115, 0, 42, 39, 35, 0.16);
  softEllipse(512, 20, 120, 150, 0, 70, 65, 58, 0.10);

  ctx.strokeStyle = 'rgba(70,66,60,0.13)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 34; i++) {
    const x = rand() * 512;
    const y = rand() * 410;
    const dx = (rand() - 0.5) * 55;
    const dy = (rand() - 0.5) * 18;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }

  const floorGrad = ctx.createLinearGradient(0, 414, 0, 512);
  floorGrad.addColorStop(0, '#b8b5ad');
  floorGrad.addColorStop(0.5, '#9d9a93');
  floorGrad.addColorStop(1, '#7f7c76');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 414, 512, 98);

  for (let i = 0; i < 24; i++) {
    const x = rand() * 512;
    const y = 420 + rand() * 86;
    softEllipse(x, y, 20 + rand() * 75, 5 + rand() * 16, rand() * TAU, 45, 42, 38, 0.05 + rand() * 0.08);
  }

  ctx.strokeStyle = 'rgba(0,0,0,0.075)';
  ctx.lineWidth = 1;
  for (const x of [-50, 70, 205, 355, 520]) {
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.lineTo(x + 62, 414);
    ctx.stroke();
  }

  const baseGrad = ctx.createLinearGradient(0, 398, 0, 418);
  baseGrad.addColorStop(0, '#f0ede6');
  baseGrad.addColorStop(0.5, '#d8d4cb');
  baseGrad.addColorStop(1, '#a9a59d');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 398, 512, 20);
  ctx.fillStyle = 'rgba(255,255,255,0.55)';
  ctx.fillRect(0, 398, 512, 2);
  ctx.fillStyle = 'rgba(0,0,0,0.20)';
  ctx.fillRect(0, 414, 512, 4);
  for (let i = 0; i < 16; i++) {
    streak(rand() * 512, 400 + rand() * 12, 8 + rand() * 16, 2 + rand() * 5, 0, 0.08 + rand() * 0.1);
  }

  ctx.save();
  ctx.filter = 'blur(10px)';
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.fillRect(298, 54, 184, 384);
  ctx.restore();

  const frameGrad = ctx.createLinearGradient(280, 36, 480, 430);
  frameGrad.addColorStop(0, '#f1eee7');
  frameGrad.addColorStop(0.5, '#cfccc4');
  frameGrad.addColorStop(1, '#96928b');
  rr(280, 36, 200, 394, 3);
  ctx.fillStyle = frameGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.28)';
  ctx.lineWidth = 2;
  ctx.stroke();

  rr(290, 46, 180, 378, 2);
  ctx.fillStyle = '#78746d';
  ctx.fill();

  ctx.save();
  rr(294, 48, 172, 374, 2);
  ctx.clip();

  const doorGrad = ctx.createLinearGradient(294, 48, 294, 422);
  doorGrad.addColorStop(0, '#2bb457');
  doorGrad.addColorStop(0.45, '#15833c');
  doorGrad.addColorStop(1, '#07572a');
  ctx.fillStyle = doorGrad;
  ctx.fillRect(294, 48, 172, 374);

  const doorLight = ctx.createLinearGradient(294, 0, 466, 0);
  doorLight.addColorStop(0, 'rgba(255,255,255,0.18)');
  doorLight.addColorStop(0.38, 'rgba(255,255,255,0.02)');
  doorLight.addColorStop(1, 'rgba(0,0,0,0.24)');
  ctx.fillStyle = doorLight;
  ctx.fillRect(294, 48, 172, 374);

  function panel(x, y, w, h) {
    rr(x, y, w, h, 5);
    const pg = ctx.createLinearGradient(x, y, x, y + h);
    pg.addColorStop(0, '#0b5f2e');
    pg.addColorStop(0.5, '#0f7436');
    pg.addColorStop(1, '#07492a');
    ctx.fillStyle = pg;
    ctx.fill();
    ctx.strokeStyle = 'rgba(0,0,0,0.42)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.save();
    rr(x + 3, y + 3, w - 6, h - 6, 3);
    ctx.clip();
    const inner = ctx.createLinearGradient(x, y, x + w, y + h);
    inner.addColorStop(0, 'rgba(255,255,255,0.10)');
    inner.addColorStop(0.5, 'rgba(0,0,0,0.08)');
    inner.addColorStop(1, 'rgba(0,0,0,0.22)');
    ctx.fillStyle = inner;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    ctx.beginPath();
    ctx.moveTo(x + 2, y + h - 2);
    ctx.lineTo(x + 2, y + 2);
    ctx.lineTo(x + w - 2, y + 2);
    ctx.strokeStyle = 'rgba(220,255,230,0.20)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(x + w - 2, y + 2);
    ctx.lineTo(x + w - 2, y + h - 2);
    ctx.lineTo(x + 2, y + h - 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.38)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  panel(310, 68, 63, 128);
  panel(387, 68, 63, 128);
  panel(310, 222, 63, 176);
  panel(387, 222, 63, 176);

  for (let i = 0; i < 120; i++) {
    const x = 294 + rand() * 172;
    ctx.beginPath();
    ctx.moveTo(x, 48);
    ctx.bezierCurveTo(
      x + rand() * 10 - 5,
      150,
      x + rand() * 10 - 5,
      280,
      x + rand() * 8 - 4,
      422
    );
    if (rand() < 0.5) ctx.strokeStyle = rgba(0, 58, 22, 0.05 + rand() * 0.06);
    else ctx.strokeStyle = rgba(225, 255, 235, 0.04 + rand() * 0.04);
    ctx.lineWidth = 0.6 + rand() * 1.1;
    ctx.stroke();
  }

  for (let i = 0; i < 7; i++) {
    softEllipse(300 + rand() * 160, 390 + rand() * 28, 10 + rand() * 24, 3 + rand() * 7, rand(), 20, 40, 18, 0.08 + rand() * 0.08);
  }

  ctx.restore();

  rr(294, 48, 172, 374, 2);
  ctx.strokeStyle = 'rgba(0,0,0,0.38)';
  ctx.lineWidth = 2;
  ctx.stroke();
  strokeLine(296, 50, 296, 420, 2, 'rgba(255,255,255,0.22)');
  strokeLine(464, 50, 464, 420, 2, 'rgba(0,0,0,0.28)');

  ctx.fillStyle = '#123d21';
  ctx.fillRect(294, 92, 7, 34);
  ctx.fillRect(294, 344, 7, 34);
  ctx.strokeStyle = 'rgba(0,0,0,0.5)';
  ctx.strokeRect(294, 92, 7, 34);
  ctx.strokeRect(294, 344, 7, 34);

  const knobGrad = ctx.createRadialGradient(444, 241, 1, 447, 245, 9);
  knobGrad.addColorStop(0, '#f4f4f4');
  knobGrad.addColorStop(0.45, '#9a9a9a');
  knobGrad.addColorStop(1, '#3d3d3d');
  ctx.beginPath();
  ctx.arc(447, 245, 8, 0, TAU);
  ctx.fillStyle = knobGrad;
  ctx.fill();
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(449, 242, 2, 0, TAU);
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.fill();

  ctx.save();
  ctx.filter = 'blur(7px)';
  ctx.fillStyle = 'rgba(0,0,0,0.34)';
  ctx.beginPath();
  ctx.ellipse(82, 456, 80, 10, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(255, 456, 80, 10, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(170, 459, 155, 14, 0, 0, TAU);
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = 'rgba(0,0,0,0.48)';
  ctx.beginPath();
  ctx.ellipse(82, 451, 44, 5, 0, 0, TAU);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(255, 451, 44, 5, 0, 0, TAU);
  ctx.fill();

  function wheel(cx, cy, phase) {
    ctx.save();
    ctx.strokeStyle = 'rgba(198,198,198,0.32)';
    ctx.lineWidth = 1;
    for (let i = 0; i < 24; i++) {
      const a = i / 24 * TAU + phase;
      const x1 = cx + Math.cos(a) * 7;
      const y1 = cy + Math.sin(a) * 7;
      const x2 = cx + Math.cos(a) * 60;
      const y2 = cy + Math.sin(a) * 60;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
    }
    ctx.restore();

    ctx.beginPath();
    ctx.arc(cx, cy, 62, 0, TAU);
    ctx.strokeStyle = '#181818';
    ctx.lineWidth = 5;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 70, 0, TAU);
    ctx.strokeStyle = '#030303';
    ctx.lineWidth = 11;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 70, Math.PI * 0.92, Math.PI * 1.48);
    ctx.strokeStyle = 'rgba(255,255,255,0.10)';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(cx, cy, 61, Math.PI * 1.05, Math.PI * 1.7);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    const va = phase + 0.8;
    strokeLine(cx + Math.cos(va) * 62, cy + Math.sin(va) * 62, cx + Math.cos(va) * 72, cy + Math.sin(va) * 72, 2, '#202020');
  }

  wheel(82, 382, 0);
  wheel(255, 382, 0.13);

  function fender(cx, cy, a1, a2) {
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.arc(cx, cy, 77, a1, a2);
    ctx.strokeStyle = '#070707';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(cx, cy, 77, a1, a2);
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  fender(82, 382, Math.PI * 1.02, Math.PI * 1.98);
  fender(255, 382, Math.PI * 1.08, Math.PI * 1.92);

  strokeLine(158, 376, 82, 377, 2.5, 'rgba(10,10,10,0.85)');
  strokeLine(158, 408, 82, 387, 2.5, 'rgba(10,10,10,0.85)');

  const rear = [82, 382];
  const front = [255, 382];
  const bb = [158, 392];
  const seat = [139, 267];
  const headTop = [232, 260];
  const headBot = [219, 335];

  tube(rear[0], rear[1], bb[0], bb[1], 6);
  tube(rear[0], rear[1], seat[0], seat[1], 6);
  tube(bb[0], bb[1], seat[0], seat[1], 7);
  tube(bb[0], bb[1], headBot[0], headBot[1], 8);
  tube(seat[0], seat[1], headTop[0], headTop[1], 7);
  tube(headTop[0], headTop[1], headBot[0], headBot[1], 9);
  tube(216, 338, 252, 382, 5);
  tube(223, 332, 260, 378, 5);

  strokeLine(seat[0] + 1, seat[1] + 1, 132, 456, 6, 'rgba(0,0,0,0.25)');
  strokeLine(150, 398, 132, 456, 4, '#0a0a0a');
  strokeLine(126, 456, 141, 456, 4, '#0a0a0a');

  tube(232, 260, 244, 224, 6);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(244, 224);
  ctx.bezierCurveTo(258, 211, 278, 210, 292, 220);
  ctx.strokeStyle = 'rgba(0,0,0,0.35)';
  ctx.lineWidth = 8;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(244, 224);
  ctx.bezierCurveTo(258, 211, 278, 210, 292, 220);
  ctx.strokeStyle = '#080808';
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(246, 222);
  ctx.bezierCurveTo(260, 211, 276, 211, 288, 219);
  ctx.strokeStyle = 'rgba(255,255,255,0.10)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  strokeLine(282, 213, 301, 224, 9, '#020202');
  strokeLine(226, 221, 238, 212, 7, '#050505');
  strokeLine(270, 215, 281, 229, 3, '#111111');

  tube(seat[0], seat[1], 146, 246, 5);
  strokeLine(136, 247, 156, 244, 5, '#151515');

  function saddlePath() {
    ctx.beginPath();
    ctx.moveTo(119, 241);
    ctx.bezierCurveTo(126, 233, 148, 229, 171, 233);
    ctx.bezierCurveTo(183, 235, 190, 240, 184, 245);
    ctx.bezierCurveTo(171, 252, 137, 253, 121, 247);
    ctx.bezierCurveTo(115, 245, 115, 243, 119, 241);
    ctx.closePath();
  }

  ctx.save();
  ctx.translate(2, 2);
  saddlePath();
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.fill();
  ctx.restore();

  const leather = ctx.createLinearGradient(118, 232, 188, 252);
  leather.addColorStop(0, '#8a5732');
  leather.addColorStop(0.45, '#5b351d');
  leather.addColorStop(1, '#38200f');
  saddlePath();
  ctx.fillStyle = leather;
  ctx.fill();

  ctx.save();
  saddlePath();
  ctx.clip();
  for (let i = 0; i < 12; i++) {
    softEllipse(125 + rand() * 58, 234 + rand() * 16, 4 + rand() * 10, 2 + rand() * 4, rand(), 205, 145, 90, 0.16 + rand() * 0.22);
  }
  ctx.strokeStyle = 'rgba(25,12,6,0.55)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 10; i++) {
    const x = 124 + rand() * 55;
    const y = 236 + rand() * 13;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 3 + rand() * 8, y + (rand() - 0.5) * 4);
    ctx.stroke();
  }
  ctx.restore();

  saddlePath();
  ctx.strokeStyle = 'rgba(0,0,0,0.55)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(124, 238);
  ctx.bezierCurveTo(136, 232, 158, 231, 178, 237);
  ctx.strokeStyle = 'rgba(255,220,170,0.28)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(bb[0], bb[1], 17, 0, TAU);
  ctx.fillStyle = '#141414';
  ctx.fill();
  ctx.strokeStyle = '#000000';
  ctx.lineWidth = 3;
  ctx.stroke();

  tube(bb[0], bb[1], 181, 409, 5);
  tube(bb[0], bb[1], 137, 375, 5);

  ctx.save();
  ctx.translate(181, 409);
  ctx.rotate(0.15);
  ctx.fillStyle = '#070707';
  ctx.fillRect(-11, -3, 22, 6);
  ctx.restore();

  ctx.save();
  ctx.translate(137, 375);
  ctx.rotate(-0.2);
  ctx.fillStyle = '#070707';
  ctx.fillRect(-10, -3, 20, 6);
  ctx.restore();

  ctx.beginPath();
  ctx.arc(bb[0], bb[1], 5, 0, TAU);
  ctx.fillStyle = '#2c2c2c';
  ctx.fill();
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  for (const [x, y] of [[82, 382], [255, 382]]) {
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, TAU);
    ctx.fillStyle = '#0b0b0b';
    ctx.fill();
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, 2, 0, TAU);
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.fill();
  }

  strokeLine(seat[0] - 1, seat[1] - 1, headTop[0] - 1, headTop[1] - 1, 2, 'rgba(90,220,120,0.10)');
  strokeLine(bb[0] - 1, bb[1] - 1, headBot[0] - 1, headBot[1] - 1, 2, 'rgba(90,220,120,0.08)');

  const noiseCanvas = document.createElement('canvas');
  noiseCanvas.width = 180;
  noiseCanvas.height = 180;
  const nctx = noiseCanvas.getContext('2d');
  const img = nctx.createImageData(180, 180);
  for (let i = 0; i < img.data.length; i += 4) {
    const v = Math.floor(rand() * 255);
    img.data[i] = v;
    img.data[i + 1] = v;
    img.data[i + 2] = v;
    img.data[i + 3] = 12 + rand() * 30;
  }
  nctx.putImageData(img, 0, 0);
  const noise = ctx.createPattern(noiseCanvas, 'repeat');

  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  ctx.globalAlpha = 0.55;
  ctx.fillStyle = noise;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  ctx.globalAlpha = 0.07;
  ctx.fillStyle = noise;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  const light = ctx.createLinearGradient(0, 0, 0, 512);
  light.addColorStop(0, 'rgba(255,255,255,0.10)');
  light.addColorStop(0.45, 'rgba(255,255,255,0)');
  light.addColorStop(1, 'rgba(0,0,0,0.06)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 512, 512);

  const vignette = ctx.createRadialGradient(256, 220, 145, 256, 256, 365);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(0,0,0,0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}