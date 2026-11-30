async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let seed = 987654321;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  const lerp = (a, b, t) => a + (b - a) * t;

  // ---------- background ----------
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, '#0b1024');
  bg.addColorStop(0.45, '#0a0c18');
  bg.addColorStop(1, '#04050a');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, 512, 512);

  // ambient color glows
  let g = ctx.createRadialGradient(90, 130, 10, 90, 130, 220);
  g.addColorStop(0, 'rgba(190,60,160,0.28)');
  g.addColorStop(1, 'rgba(190,60,160,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(430, 120, 10, 430, 120, 220);
  g.addColorStop(0, 'rgba(60,140,255,0.26)');
  g.addColorStop(1, 'rgba(60,140,255,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // big LED screen behind band
  ctx.save();
  ctx.globalAlpha = 0.85;
  const scr = ctx.createLinearGradient(60, 30, 452, 200);
  scr.addColorStop(0, '#131a3a');
  scr.addColorStop(0.5, '#1d1440');
  scr.addColorStop(1, '#0d2a4a');
  ctx.fillStyle = scr;
  ctx.fillRect(58, 28, 396, 168);
  ctx.strokeStyle = 'rgba(120,150,255,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(58, 28, 396, 168);
  // abstract visuals on screen
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 7; i++) {
    const cx = 80 + rnd() * 350, cy = 45 + rnd() * 130, r = 12 + rnd() * 34;
    const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, r);
    const hue = rnd() > 0.5 ? 'rgba(255,90,200,' : 'rgba(80,200,255,';
    cg.addColorStop(0, hue + '0.20)');
    cg.addColorStop(1, hue + '0)');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, 7); ctx.fill();
  }
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- spotlight beams ----------
  function beam(x0, y0, x1, x2, y1, color, a) {
    const grad = ctx.createLinearGradient(x0, y0, (x1 + x2) / 2, y1);
    grad.addColorStop(0, color.replace('A', String(a)));
    grad.addColorStop(1, color.replace('A', '0'));
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.lineTo(x1, y1);
    ctx.lineTo(x2, y1);
    ctx.closePath();
    ctx.fill();
  }
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  beam(120, -10, 20, 250, 512, 'rgba(150,190,255,A)', 0.16);
  beam(400, -10, 300, 500, 512, 'rgba(140,170,255,A)', 0.14);
  beam(265, -10, 140, 360, 512, 'rgba(255,225,170,A)', 0.20);
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // stage floor
  const floor = ctx.createLinearGradient(0, 330, 0, 512);
  floor.addColorStop(0, '#141018');
  floor.addColorStop(1, '#070609');
  ctx.fillStyle = floor;
  ctx.fillRect(0, 330, 512, 182);

  // light pools on floor
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  let pool = ctx.createRadialGradient(225, 400, 5, 225, 400, 130);
  pool.addColorStop(0, 'rgba(255,210,140,0.22)');
  pool.addColorStop(1, 'rgba(255,210,140,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(225, 400, 130, 26, 0, 0, 7); ctx.fill();
  pool = ctx.createRadialGradient(352, 300, 5, 352, 300, 110);
  pool.addColorStop(0, 'rgba(120,170,255,0.16)');
  pool.addColorStop(1, 'rgba(120,170,255,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(352, 300, 110, 20, 0, 0, 7); ctx.fill();
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- drummer + kit (background) ----------
  const kitX = 352, kitY = 258;
  // stands
  ctx.strokeStyle = '#2c2c34';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(kitX - 44, kitY + 6); ctx.lineTo(kitX - 44, 168);
  ctx.moveTo(kitX + 44, kitY + 6); ctx.lineTo(kitX + 44, 162);
  ctx.moveTo(kitX, kitY + 10); ctx.lineTo(kitX, 200);
  ctx.stroke();

  // cymbals
  function cymbal(cx, cy, rx) {
    const cg = ctx.createRadialGradient(cx, cy - 2, 2, cx, cy, rx);
    cg.addColorStop(0, '#fff3c0');
    cg.addColorStop(0.6, '#e8c25a');
    cg.addColorStop(1, '#8a6a1c');
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, 6, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(255,240,180,0.6)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx * 0.55, 3.4, 0, 0, 7); ctx.stroke();
  }
  cymbal(kitX - 46, 166, 27);
  cymbal(kitX + 46, 160, 29);
  cymbal(kitX - 20, 152, 16); // hi-hat-ish

  // toms
  function drum(cx, cy, rx, h, topCol) {
    ctx.fillStyle = '#101018';
    ctx.fillRect(cx - rx, cy, rx * 2, h);
    const side = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
    side.addColorStop(0, 'rgba(70,90,160,0.35)');
    side.addColorStop(0.5, '#1c1c28');
    side.addColorStop(1, 'rgba(0,0,0,0.6)');
    ctx.fillStyle = side;
    ctx.fillRect(cx - rx, cy, rx * 2, h);
    ctx.fillStyle = topCol;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.32, 0, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(180,190,220,0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.ellipse(cx, cy, rx, rx * 0.32, 0, 0, 7); ctx.stroke();
  }
  drum(kitX - 24, 206, 12, 16, '#c9cede');
  drum(kitX + 24, 206, 12, 16, '#c9cede');
  drum(kitX - 2, 224, 15, 14, '#d8dce8'); // snare

  // bass drum
  const bd = ctx.createRadialGradient(kitX - 8, kitY - 8, 4, kitX, kitY, 30);
  bd.addColorStop(0, '#2a2a3a');
  bd.addColorStop(1, '#0c0c14');
  ctx.fillStyle = bd;
  ctx.beginPath(); ctx.arc(kitX, kitY, 29, 0, 7); ctx.fill();
  ctx.strokeStyle = '#3d3d4d';
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.arc(kitX, kitY, 29, 0, 7); ctx.stroke();
  ctx.strokeStyle = 'rgba(150,170,220,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(kitX, kitY, 20, 0, 7); ctx.stroke();

  // drummer body (mostly silhouette, cool rim light)
  ctx.strokeStyle = '#0d0d14';
  ctx.fillStyle = '#0d0d14';
  // torso
  ctx.beginPath();
  ctx.moveTo(kitX - 16, 150);
  ctx.quadraticCurveTo(kitX, 138, kitX + 16, 150);
  ctx.lineTo(kitX + 13, 200);
  ctx.lineTo(kitX - 13, 200);
  ctx.closePath(); ctx.fill();
  // head
  ctx.beginPath(); ctx.arc(kitX, 132, 11, 0, 7); ctx.fill();
  // hair
  ctx.fillStyle = '#151009';
  ctx.beginPath(); ctx.arc(kitX, 128, 11, Math.PI, 0); ctx.fill();
  // arms raised with sticks
  ctx.strokeStyle = '#0d0d14';
  ctx.lineWidth = 6;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(kitX - 12, 156); ctx.quadraticCurveTo(kitX - 26, 138, kitX - 34, 118);
  ctx.moveTo(kitX + 12, 156); ctx.quadraticCurveTo(kitX + 26, 136, kitX + 36, 114);
  ctx.stroke();
  // sticks
  ctx.strokeStyle = '#d9c9a3';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(kitX - 34, 118); ctx.lineTo(kitX - 44, 96);
  ctx.moveTo(kitX + 36, 114); ctx.lineTo(kitX + 48, 92);
  ctx.stroke();
  ctx.fillStyle = '#f0e6cc';
  ctx.beginPath(); ctx.arc(kitX - 44, 96, 2.2, 0, 7); ctx.arc(kitX + 48, 92, 2.2, 0, 7); ctx.fill();
  // rim light on drummer
  ctx.strokeStyle = 'rgba(130,190,255,0.55)';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(kitX + 2, 132, 10, -1.2, 1.2); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(kitX + 14, 152); ctx.quadraticCurveTo(kitX + 18, 170, kitX + 12, 198); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(kitX + 12, 156); ctx.quadraticCurveTo(kitX + 26, 136, kitX + 36, 114); ctx.stroke();

  // ---------- haze ----------
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const haze = ctx.createLinearGradient(0, 150, 0, 400);
  haze.addColorStop(0, 'rgba(140,160,220,0)');
  haze.addColorStop(0.5, 'rgba(150,170,230,0.06)');
  haze.addColorStop(1, 'rgba(140,160,220,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 150, 512, 250);
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- CHRIS MARTIN ----------
  const cx = 218, headY = 148;

  // floor shadow
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath(); ctx.ellipse(232, 396, 70, 12, 0, 0, 7); ctx.fill();

  // legs
  ctx.strokeStyle = '#20232c';
  ctx.lineWidth = 15;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(212, 262); ctx.quadraticCurveTo(206, 320, 204, 382);
  ctx.moveTo(240, 262); ctx.quadraticCurveTo(246, 322, 252, 384);
  ctx.stroke();
  // leg highlights
  ctx.strokeStyle = 'rgba(255,220,170,0.25)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(238, 268); ctx.quadraticCurveTo(243, 322, 249, 378);
  ctx.stroke();
  // shoes
  ctx.fillStyle = '#15130f';
  ctx.beginPath(); ctx.ellipse(200, 388, 14, 6, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(256, 390, 14, 6, 0, 0, 7); ctx.fill();

  // torso (white shirt catching warm light)
  const torso = ctx.createLinearGradient(192, 168, 252, 268);
  torso.addColorStop(0, '#f7f4ec');
  torso.addColorStop(0.55, '#d9d5ca');
  torso.addColorStop(1, '#8f8b81');
  ctx.fillStyle = torso;
  ctx.beginPath();
  ctx.moveTo(196, 172);
  ctx.quadraticCurveTo(218, 162, 242, 170);
  ctx.quadraticCurveTo(252, 210, 250, 256);
  ctx.lineTo(200, 260);
  ctx.quadraticCurveTo(192, 215, 196, 172);
  ctx.closePath(); ctx.fill();
  // shirt shading
  ctx.fillStyle = 'rgba(60,50,40,0.18)';
  ctx.beginPath();
  ctx.moveTo(226, 168); ctx.quadraticCurveTo(250, 210, 250, 256); ctx.lineTo(236, 258);
  ctx.quadraticCurveTo(244, 210, 226, 168); ctx.closePath(); ctx.fill();

  // neck
  ctx.fillStyle = '#d9a276';
  ctx.fillRect(212, 158, 12, 16);

  // ---- acoustic guitar (drawn over torso) ----
  ctx.save();
  ctx.translate(244, 272);
  ctx.rotate(-0.62);
  // neck
  const neckG = ctx.createLinearGradient(0, -30, 0, -102);
  neckG.addColorStop(0, '#5a3a1e');
  neckG.addColorStop(1, '#3a2412');
  ctx.fillStyle = neckG;
  ctx.beginPath();
  ctx.moveTo(-5, -28); ctx.lineTo(-8, -102); ctx.lineTo(1, -102); ctx.lineTo(4, -28);
  ctx.closePath(); ctx.fill();
  // fretboard
  ctx.fillStyle = '#241407';
  ctx.beginPath();
  ctx.moveTo(-7.4, -34); ctx.lineTo(-7.6, -100); ctx.lineTo(-0.6, -100); ctx.lineTo(-0.8, -34);
  ctx.closePath(); ctx.fill();
  // frets
  ctx.strokeStyle = 'rgba(200,180,140,0.5)';
  ctx.lineWidth = 0.8;
  for (let i = 1; i < 8; i++) {
    const y = -38 - i * 8;
    ctx.beginPath(); ctx.moveTo(-7.5, y); ctx.lineTo(-0.7, y); ctx.stroke();
  }
  // headstock
  ctx.fillStyle = '#2e1a0c';
  ctx.beginPath();
  ctx.moveTo(-9, -100); ctx.lineTo(-6, -118); ctx.lineTo(4, -118); ctx.lineTo(7, -100);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#c9c9d4';
  [-114, -110, -106, -114, -110, -106].forEach((y, i) => {
    ctx.beginPath(); ctx.arc(i < 3 ? -8.5 : 8.5, y, 1.4, 0, 7); ctx.fill();
  });
  // body (figure-8)
  const bodyG = ctx.createRadialGradient(-6, 6, 4, 0, 4, 42);
  bodyG.addColorStop(0, '#e09a4e');
  bodyG.addColorStop(0.55, '#b06a28');
  bodyG.addColorStop(1, '#5e3312');
  ctx.fillStyle = bodyG;
  ctx.beginPath();
  ctx.moveTo(-11, -6);
  ctx.bezierCurveTo(-26, -12, -19, -36, 0, -36);
  ctx.bezierCurveTo(19, -36, 26, -12, 11, -6);
  ctx.bezierCurveTo(21, 1, 27, 8, 24, 18);
  ctx.bezierCurveTo(21, 33, 10, 40, 0, 40);
  ctx.bezierCurveTo(-10, 40, -21, 33, -24, 18);
  ctx.bezierCurveTo(-27, 8, -21, 1, -11, -6);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = '#3a1f0a';
  ctx.lineWidth = 2;
  ctx.stroke();
  // wood grain hint
  ctx.strokeStyle = 'rgba(90,50,15,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.arc(0, 12, 18, 0.3, 2.6); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 12, 12, 0.5, 2.4); ctx.stroke();
  // sound hole + rosette
  ctx.fillStyle = '#120a04';
  ctx.beginPath(); ctx.arc(0, -2, 7.5, 0, 7); ctx.fill();
  ctx.strokeStyle = '#e8d9b0';
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.arc(0, -2, 9.5, 0, 7); ctx.stroke();
  // bridge
  ctx.fillStyle = '#2a1808';
  ctx.fillRect(-9, 20, 18, 6);
  ctx.fillStyle = '#111';
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.arc(i * 3.4, 23, 1, 0, 7); ctx.fill();
  }
  // strings
  ctx.strokeStyle = 'rgba(230,230,235,0.75)';
  ctx.lineWidth = 0.5;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath();
    ctx.moveTo(i * 1.6, 23);
    ctx.lineTo(-4.5 + i * 0.7, -100);
    ctx.stroke();
  }
  ctx.restore();

  // arms (short sleeves -> skin arms)
  // left arm on fretboard
  ctx.strokeStyle = '#e2a97b';
  ctx.lineWidth = 9;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(200, 178);
  ctx.quadraticCurveTo(186, 198, 199, 214);
  ctx.stroke();
  ctx.fillStyle = '#e2a97b';
  ctx.beginPath(); ctx.arc(199, 214, 5.5, 0, 7); ctx.fill(); // hand on neck
  // sleeve caps
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.arc(200, 178, 8, 0, 7); ctx.fill();
  // right arm strumming
  ctx.strokeStyle = '#d99f6e';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(240, 176);
  ctx.quadraticCurveTo(264, 214, 256, 244);
  ctx.quadraticCurveTo(252, 258, 250, 268);
  ctx.stroke();
  ctx.fillStyle = '#d99f6e';
  ctx.beginPath(); ctx.arc(250, 268, 5.5, 0, 7); ctx.fill(); // strumming hand
  ctx.fillStyle = '#e8e4da';
  ctx.beginPath(); ctx.arc(240, 176, 8, 0, 7); ctx.fill();
  // arm highlights
  ctx.strokeStyle = 'rgba(255,225,180,0.4)';
  ctx.lineWidth = 2.5;
  ctx.beginPath(); ctx.moveTo(240, 180); ctx.quadraticCurveTo(260, 214, 254, 246); ctx.stroke();

  // ---- head ----
  ctx.save();
  ctx.translate(cx, headY);
  ctx.rotate(-0.08);
  // face
  const face = ctx.createRadialGradient(-4, -2, 3, 0, 0, 18);
  face.addColorStop(0, '#eec39a');
  face.addColorStop(1, '#c68e60');
  ctx.fillStyle = face;
  ctx.beginPath(); ctx.ellipse(0, 0, 13.5, 15.5, 0, 0, 7); ctx.fill();
  // hair
  ctx.fillStyle = '#3a2a18';
  ctx.beginPath();
  ctx.moveTo(-14, -2);
  ctx.quadraticCurveTo(-15, -18, 0, -19);
  ctx.quadraticCurveTo(15, -18, 14, -2);
  ctx.quadraticCurveTo(10, -10, 6, -9);
  ctx.quadraticCurveTo(8, -14, 0, -13);
  ctx.quadraticCurveTo(-8, -14, -6, -9);
  ctx.quadraticCurveTo(-11, -10, -14, -2);
  ctx.closePath(); ctx.fill();
  // hair highlight
  ctx.strokeStyle = 'rgba(255,215,150,0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.arc(2, -12, 11, Math.PI * 1.15, Math.PI * 1.75); ctx.stroke();
  // closed passionate eyes
  ctx.strokeStyle = '#4a2f1c';
  ctx.lineWidth = 1.6;
  ctx.beginPath(); ctx.arc(-5.5, -1, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  ctx.beginPath(); ctx.arc(5.5, -1, 2.6, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  // brows (raised)
  ctx.beginPath(); ctx.moveTo(-8.5, -5.5); ctx.quadraticCurveTo(-5.5, -7.5, -2.5, -5.8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(2.5, -5.8); ctx.quadraticCurveTo(5.5, -7.5, 8.5, -5.5); ctx.stroke();
  // nose
  ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(1.5, 4, 0, 6); ctx.stroke();
  // open mouth singing
  ctx.fillStyle = '#5a2416';
  ctx.beginPath(); ctx.ellipse(0.5, 10.5, 3.2, 4, 0, 0, 7); ctx.fill();
  ctx.fillStyle = '#e8e0d8';
  ctx.beginPath(); ctx.ellipse(0.5, 12.6, 2.6, 1.4, 0, 0, Math.PI); ctx.fill();
  // rim light on right side of face
  ctx.strokeStyle = 'rgba(255,220,160,0.85)';
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(0, 0, 13.5, 15.5, 0, -0.9, 0.9); ctx.stroke();
  ctx.restore();

  // warm key light wash over Chris
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const key = ctx.createRadialGradient(250, 140, 10, 250, 200, 190);
  key.addColorStop(0, 'rgba(255,215,150,0.18)');
  key.addColorStop(1, 'rgba(255,215,150,0)');
  ctx.fillStyle = key;
  ctx.fillRect(60, 40, 400, 380);
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- microphone stand ----------
  ctx.strokeStyle = '#3a3a44';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(288, 402); ctx.lineTo(272, 190);
  ctx.lineTo(244, 162);
  ctx.stroke();
  ctx.fillStyle = '#22222a';
  ctx.beginPath(); ctx.ellipse(288, 404, 16, 5, 0, 0, 7); ctx.fill();
  // mic
  ctx.save();
  ctx.translate(242, 160);
  ctx.rotate(0.5);
  const micG = ctx.createLinearGradient(-4, 0, 4, 0);
  micG.addColorStop(0, '#555560');
  micG.addColorStop(0.5, '#9a9aa8');
  micG.addColorStop(1, '#33333c');
  ctx.fillStyle = micG;
  ctx.beginPath();
  if (ctx.roundRect) ctx.roundRect(-5, -12, 10, 16, 5); else ctx.rect(-5, -12, 10, 16);
  ctx.fill();
  ctx.fillStyle = '#1c1c22';
  for (let i = 0; i < 3; i++) ctx.fillRect(-5, -10 + i * 4, 10, 1);
  ctx.restore();
  // mic glow
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const mg = ctx.createRadialGradient(240, 156, 1, 240, 156, 22);
  mg.addColorStop(0, 'rgba(255,240,200,0.35)');
  mg.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = mg;
  ctx.beginPath(); ctx.arc(240, 156, 22, 0, 7); ctx.fill();
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- crowd ----------
  ctx.fillStyle = '#04050a';
  for (let i = 0; i < 18; i++) {
    const x = -10 + i * 30 + rnd() * 14;
    const y = 492 + rnd() * 22;
    const r = 11 + rnd() * 6;
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI, 0); ctx.fill();
    ctx.fillRect(x - r, y, r * 2, 40);
    // rim light on heads
    ctx.strokeStyle = 'rgba(120,160,255,0.18)';
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.arc(x, y, r, Math.PI * 1.1, Math.PI * 1.9); ctx.stroke();
  }
  // raised hands / arms
  ctx.strokeStyle = '#05060b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  const phones = [];
  for (let i = 0; i < 10; i++) {
    const x = 14 + rnd() * 484;
    const y0 = 500 + rnd() * 14;
    const y1 = 430 + rnd() * 46;
    const bend = (rnd() - 0.5) * 26;
    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.quadraticCurveTo(x + bend, (y0 + y1) / 2, x + bend * 1.6, y1);
    ctx.stroke();
    ctx.fillStyle = '#05060b';
    ctx.beginPath(); ctx.arc(x + bend * 1.6, y1, 4.5, 0, 7); ctx.fill();
    if (rnd() > 0.45) phones.push([x + bend * 1.6, y1 - 6]);
  }
  // phone screens glowing
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  phones.forEach(([px, py]) => {
    const pg = ctx.createRadialGradient(px, py, 1, px, py, 16);
    pg.addColorStop(0, 'rgba(180,220,255,0.5)');
    pg.addColorStop(1, 'rgba(180,220,255,0)');
    ctx.fillStyle = pg;
    ctx.beginPath(); ctx.arc(px, py, 16, 0, 7); ctx.fill();
    ctx.fillStyle = 'rgba(220,240,255,0.9)';
    ctx.fillRect(px - 2.5, py - 4, 5, 8);
  });
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- dust particles in beams ----------
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 70; i++) {
    const x = rnd() * 512;
    const y = 30 + rnd() * 440;
    const r = 0.4 + rnd() * 1.4;
    const a = 0.05 + rnd() * 0.22;
    ctx.fillStyle = 'rgba(220,230,255,' + a.toFixed(3) + ')';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  }
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- lens flare ----------
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const fl = ctx.createRadialGradient(120, 55, 2, 120, 55, 90);
  fl.addColorStop(0, 'rgba(255,250,230,0.5)');
  fl.addColorStop(0.15, 'rgba(255,220,170,0.18)');
  fl.addColorStop(1, 'rgba(255,220,170,0)');
  ctx.fillStyle = fl;
  ctx.beginPath(); ctx.arc(120, 55, 90, 0, 7); ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath(); ctx.arc(120, 55, 3, 0, 7); ctx.fill();
  ctx.restore();
  ctx.globalCompositeOperation = 'source-over';

  // ---------- vignette ----------
  const vig = ctx.createRadialGradient(256, 250, 150, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.6)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}