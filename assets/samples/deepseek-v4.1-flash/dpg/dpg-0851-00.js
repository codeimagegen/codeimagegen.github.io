async function render(stage) {
  const W = 512, H = 512;
  if (getComputedStyle(stage).position === 'static') stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  let seed = 0x2f6e2b1;
  function rand() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const rr = (a, b) => a + (b - a) * rand();
  const R = (r, g, b, a) => `rgba(${r | 0},${g | 0},${b | 0},${a})`;

  function smudge(x, y, rx, ry, col, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, R(col[0], col[1], col[2], a));
    g.addColorStop(0.55, R(col[0], col[1], col[2], a * 0.65));
    g.addColorStop(1, R(col[0], col[1], col[2], 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function streak(x, y, len, w, a) {
    const g = ctx.createLinearGradient(0, y, 0, y + len);
    g.addColorStop(0, 'rgba(110,100,84,0)');
    g.addColorStop(0.12, R(110, 100, 84, a));
    g.addColorStop(0.7, R(92, 84, 70, a * 0.8));
    g.addColorStop(1, R(92, 84, 70, 0));
    ctx.strokeStyle = g;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    let cx = x;
    for (let i = 1; i <= 5; i++) {
      const yy = y + len * i / 5;
      cx += rr(-1.5, 1.5);
      ctx.lineTo(cx, yy);
    }
    ctx.stroke();
  }

  function ellipseShadow(x, y, rx, ry, a) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, R(28, 25, 20, a));
    g.addColorStop(0.6, R(28, 25, 20, a * 0.55));
    g.addColorStop(1, R(28, 25, 20, 0));
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------------- WALL ----------------
  const wallGrad = ctx.createLinearGradient(0, 0, 520, 470);
  wallGrad.addColorStop(0, '#f4f1e9');
  wallGrad.addColorStop(0.4, '#eae5da');
  wallGrad.addColorStop(0.75, '#ddd7ca');
  wallGrad.addColorStop(1, '#c8c1b3');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, W, 456);

  let light = ctx.createRadialGradient(85, 15, 10, 120, 80, 560);
  light.addColorStop(0, 'rgba(255,252,244,0.78)');
  light.addColorStop(0.45, 'rgba(255,250,240,0.20)');
  light.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, 456);

  // stucco strokes
  for (let i = 0; i < 230; i++) {
    const x = rr(0, 512), y = rr(0, 456), len = rr(20, 130);
    ctx.strokeStyle = R(120, 112, 96, rr(0.008, 0.032));
    ctx.lineWidth = rr(0.6, 2.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + rr(-2, 2), x + len, y + rr(-1, 1));
    ctx.stroke();
  }

  // wall speckles
  for (let i = 0; i < 2400; i++) {
    ctx.fillStyle = R(100, 92, 78, rr(0.01, 0.055));
    ctx.fillRect(rr(0, 512), rr(0, 456), rr(0.5, 1.9), rr(0.5, 1.9));
  }

  // broad blotchy dirt
  for (let i = 0; i < 30; i++) {
    smudge(rr(0, 512), rr(0, 456), rr(25, 130), rr(15, 75), [150, 140, 120], rr(0.015, 0.05));
  }

  // vertical grime streaks
  for (let i = 0; i < 34; i++) {
    streak(rr(0, 512), rr(30, 390), rr(40, 250), rr(0.8, 2.9), rr(0.04, 0.13));
  }

  // grime near door area
  for (let i = 0; i < 16; i++) {
    smudge(rr(300, 440), rr(180, 340), rr(6, 30), rr(5, 22), [120, 112, 98], rr(0.03, 0.075));
    smudge(rr(50, 120), rr(180, 360), rr(7, 26), rr(5, 20), [124, 116, 100], rr(0.025, 0.06));
  }

  // scuffs
  for (let i = 0; i < 75; i++) {
    const x = rr(0, 512), y = rr(60, 452), len = rr(4, 34), a = rr(-0.4, 0.4);
    ctx.strokeStyle = R(110, 102, 88, rr(0.03, 0.13));
    ctx.lineWidth = rr(0.5, 1.8);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
    ctx.stroke();
  }

  // dirt accumulated at bottom of wall
  const bottomDirt = ctx.createLinearGradient(0, 350, 0, 456);
  bottomDirt.addColorStop(0, 'rgba(110,100,84,0)');
  bottomDirt.addColorStop(0.62, 'rgba(100,91,76,0.16)');
  bottomDirt.addColorStop(1, 'rgba(70,64,52,0.36)');
  ctx.fillStyle = bottomDirt;
  ctx.fillRect(0, 350, W, 106);

  for (let i = 0; i < 50; i++) {
    smudge(rr(0, 512), rr(388, 456), rr(4, 24), rr(2, 10), [85, 78, 64], rr(0.04, 0.15));
  }

  // ---------------- DOOR SHADOW ON WALL ----------------
  ctx.save();
  ctx.filter = 'blur(13px)';
  ctx.fillStyle = 'rgba(70,64,52,0.30)';
  ctx.fillRect(112, 72, 224, 394);
  ctx.restore();

  // ---------------- DOOR FRAME ----------------
  const frameGrad = ctx.createLinearGradient(96, 56, 324, 456);
  frameGrad.addColorStop(0, '#f2eee4');
  frameGrad.addColorStop(0.48, '#e3ddd1');
  frameGrad.addColorStop(1, '#c7c0b2');
  ctx.fillStyle = frameGrad;
  ctx.fillRect(96, 56, 228, 400);

  ctx.save();
  ctx.beginPath();
  ctx.rect(96, 56, 228, 400);
  ctx.clip();
  for (let i = 0; i < 360; i++) {
    const y = rr(56, 456);
    ctx.strokeStyle = R(120, 112, 96, rr(0.01, 0.04));
    ctx.lineWidth = rr(0.5, 1.6);
    ctx.beginPath();
    ctx.moveTo(rr(96, 320), y);
    ctx.lineTo(rr(96, 324), y + rr(-0.5, 0.5));
    ctx.stroke();
  }
  ctx.restore();

  // outer frame bevels
  ctx.strokeStyle = 'rgba(255,255,255,0.55)';
  ctx.lineWidth = 2;
  ctx.strokeRect(97, 57, 226, 398);
  ctx.strokeStyle = 'rgba(84,78,66,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(97, 455.5);
  ctx.lineTo(323.5, 455.5);
  ctx.lineTo(323.5, 57);
  ctx.stroke();

  // dark reveal / opening
  ctx.fillStyle = '#2a2a22';
  ctx.fillRect(108, 66, 204, 390);

  // ---------------- DOOR SLAB ----------------
  const dX = 110, dY = 68, dW = 200, dH = 386;
  ctx.save();
  ctx.beginPath();
  ctx.rect(dX, dY, dW, dH);
  ctx.clip();

  const doorGrad = ctx.createLinearGradient(dX, 0, dX + dW, 0);
  doorGrad.addColorStop(0, '#2b693a');
  doorGrad.addColorStop(0.12, '#3a8149');
  doorGrad.addColorStop(0.55, '#2f7441');
  doorGrad.addColorStop(1, '#1e4d2c');
  ctx.fillStyle = doorGrad;
  ctx.fillRect(dX, dY, dW, dH);

  const doorVert = ctx.createLinearGradient(0, dY, 0, dY + dH);
  doorVert.addColorStop(0, 'rgba(255,255,255,0.12)');
  doorVert.addColorStop(0.5, 'rgba(255,255,255,0)');
  doorVert.addColorStop(1, 'rgba(0,10,5,0.30)');
  ctx.fillStyle = doorVert;
  ctx.fillRect(dX, dY, dW, dH);

  // painted wood texture
  for (let i = 0; i < 750; i++) {
    const x = rr(dX, dX + dW), y = rr(dY, dY + dH);
    ctx.strokeStyle = R(20 + rand() * 45, 55 + rand() * 65, 28 + rand() * 45, rr(0.02, 0.07));
    ctx.lineWidth = rr(0.6, 2.4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rr(7, 46), y + rr(-0.7, 0.7));
    ctx.stroke();
  }

  // subtle sheen on the door's left side
  const sheen = ctx.createLinearGradient(dX, 0, dX + 42, 0);
  sheen.addColorStop(0, 'rgba(255,255,255,0.15)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(dX, dY, 42, dH);

  ctx.restore();

  // function for recessed panels
  function drawPanel(x, y, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, '#276436');
    g.addColorStop(0.5, '#347b44');
    g.addColorStop(1, '#1f512e');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);

    for (let i = 0; i < 90; i++) {
      ctx.strokeStyle = R(20 + rand() * 30, 55 + rand() * 45, 30 + rand() * 30, rr(0.02, 0.06));
      ctx.lineWidth = rr(0.6, 1.8);
      const yy = y + rr(0, h), xx = x + rr(0, w);
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx + rr(6, 28), yy + rr(-0.4, 0.4));
      ctx.stroke();
    }

    const ts = ctx.createLinearGradient(0, y, 0, y + 14);
    ts.addColorStop(0, 'rgba(4,20,10,0.62)');
    ts.addColorStop(1, 'rgba(4,20,10,0)');
    ctx.fillStyle = ts;
    ctx.fillRect(x, y, w, 14);

    const ls = ctx.createLinearGradient(x, 0, x + 12, 0);
    ls.addColorStop(0, 'rgba(4,20,10,0.50)');
    ls.addColorStop(1, 'rgba(4,20,10,0)');
    ctx.fillStyle = ls;
    ctx.fillRect(x, y, 12, h);

    const bl = ctx.createLinearGradient(0, y + h, 0, y + h - 12);
    bl.addColorStop(0, 'rgba(185,225,190,0.22)');
    bl.addColorStop(1, 'rgba(185,225,190,0)');
    ctx.fillStyle = bl;
    ctx.fillRect(x, y + h - 12, w, 12);

    const rl = ctx.createLinearGradient(x + w, 0, x + w - 10, 0);
    rl.addColorStop(0, 'rgba(185,225,190,0.15)');
    rl.addColorStop(1, 'rgba(185,225,190,0)');
    ctx.fillStyle = rl;
    ctx.fillRect(x + w - 10, y, 10, h);

    ctx.restore();

    ctx.strokeStyle = 'rgba(8,26,14,0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x + w, y);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(190,230,195,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x + 0.5, y + 0.5);
    ctx.lineTo(x + w - 0.5, y + 0.5);
    ctx.stroke();
  }

  const panelXs = [136, 217];
  const panelYs = [92, 209, 325];
  for (const px of panelXs) {
    for (const py of panelYs) drawPanel(px, py, 67, 102);
  }

  // frame shadow cast onto the door
  const topShadow = ctx.createLinearGradient(0, dY, 0, dY + 17);
  topShadow.addColorStop(0, 'rgba(8,18,10,0.55)');
  topShadow.addColorStop(1, 'rgba(8,18,10,0)');
  ctx.fillStyle = topShadow;
  ctx.fillRect(dX, dY, dW, 17);

  const leftShadow = ctx.createLinearGradient(dX, 0, dX + 16, 0);
  leftShadow.addColorStop(0, 'rgba(8,18,10,0.42)');
  leftShadow.addColorStop(1, 'rgba(8,18,10,0)');
  ctx.fillStyle = leftShadow;
  ctx.fillRect(dX, dY, 16, dH);

  // door grime and wear
  const doorBottom = ctx.createLinearGradient(0, 375, 0, 454);
  doorBottom.addColorStop(0, 'rgba(30,40,25,0)');
  doorBottom.addColorStop(0.58, 'rgba(30,35,20,0.18)');
  doorBottom.addColorStop(1, 'rgba(15,20,10,0.44)');
  ctx.fillStyle = doorBottom;
  ctx.fillRect(dX, 375, dW, 79);

  for (let i = 0; i < 32; i++) {
    const x = rr(dX, dX + dW), y = rr(300, 454);
    ctx.fillStyle = R(45, 48, 32, rr(0.05, 0.18));
    ctx.beginPath();
    ctx.ellipse(x, y, rr(2, 16), rr(1, 7), rr(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }

  // chipped paint spots
  for (let i = 0; i < 46; i++) {
    const x = rr(dX + 3, dX + dW - 3), y = rr(dY + 3, dY + dH - 3);
    const r = rr(0.6, 2.3);
    ctx.fillStyle = R(18, 30, 18, rr(0.35, 0.7));
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * rr(0.5, 1.2), rr(0, 3), 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = R(170, 205, 170, rr(0.08, 0.22));
    ctx.beginPath();
    ctx.ellipse(x - 0.7, y - 0.7, r * 0.7, r * 0.5, rr(0, 3), 0, Math.PI * 2);
    ctx.fill();
  }

  // drips under the handle
  for (let i = 0; i < 7; i++) {
    streak(rr(284, 304), rr(278, 300), rr(16, 60), rr(0.8, 1.8), rr(0.04, 0.10));
  }

  // ---------------- HARDWARE ----------------
  // hinges on the left side
  for (const hy of [136, 286, 424]) {
    ctx.fillStyle = '#4a4238';
    ctx.fillRect(110, hy, 13, 26);
    ctx.fillStyle = 'rgba(215,205,185,0.28)';
    ctx.fillRect(111, hy + 1, 2, 24);
    ctx.fillStyle = 'rgba(0,0,0,0.34)';
    ctx.fillRect(121, hy, 2, 26);
    ctx.fillStyle = 'rgba(210,200,180,0.22)';
    ctx.beginPath();
    ctx.arc(116.5, hy + 13, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // door knob
  ctx.save();
  ctx.translate(296, 262);
  ctx.fillStyle = 'rgba(0,0,0,0.38)';
  ctx.beginPath();
  ctx.ellipse(2, 3, 9, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  const plateGrad = ctx.createLinearGradient(-8, -13, 8, 13);
  plateGrad.addColorStop(0, '#756a59');
  plateGrad.addColorStop(0.5, '#4c4439');
  plateGrad.addColorStop(1, '#2d2822');
  ctx.fillStyle = plateGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 8, 13, 0, 0, Math.PI * 2);
  ctx.fill();

  const knobGrad = ctx.createRadialGradient(-3, -4, 1, 1, 2, 12);
  knobGrad.addColorStop(0, '#d4cbb8');
  knobGrad.addColorStop(0.22, '#776c5b');
  knobGrad.addColorStop(0.7, '#2d2922');
  knobGrad.addColorStop(1, '#0d0c0a');
  ctx.fillStyle = knobGrad;
  ctx.beginPath();
  ctx.arc(0, 0, 9, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = 'rgba(255,250,235,0.55)';
  ctx.beginPath();
  ctx.ellipse(-3.4, -4.3, 2.4, 3.5, -0.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // keyhole plate
  ctx.fillStyle = 'rgba(0,0,0,0.30)';
  ctx.beginPath();
  ctx.ellipse(297.5, 291.5, 5.5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#3d362c';
  ctx.beginPath();
  ctx.ellipse(296, 289, 5.5, 8, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#0b0a08';
  ctx.beginPath();
  ctx.arc(296, 287, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(295.2, 287, 1.6, 5.3);

  // ---------------- GROUND ----------------
  const groundGrad = ctx.createLinearGradient(0, 452, 0, 512);
  groundGrad.addColorStop(0, '#b9b3a6');
  groundGrad.addColorStop(0.16, '#a9a294');
  groundGrad.addColorStop(1, '#7c766a');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 456, W, 56);

  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = R(70, 65, 56, rr(0.015, 0.09));
    ctx.fillRect(rr(0, 512), rr(456, 512), rr(0.5, 2.2), rr(0.5, 2.2));
  }
  for (let i = 0; i < 900; i++) {
    ctx.fillStyle = R(230, 225, 212, rr(0.015, 0.08));
    ctx.fillRect(rr(0, 512), rr(456, 512), rr(0.5, 1.8), rr(0.5, 1.8));
  }

  // cracks in the pavement
  for (let i = 0; i < 3; i++) {
    ctx.strokeStyle = 'rgba(55,50,42,0.22)';
    ctx.lineWidth = rr(0.7, 1.5);
    ctx.beginPath();
    let cx = rr(0, 512), cy = rr(458, 480);
    ctx.moveTo(cx, cy);
    for (let j = 0; j < 6; j++) {
      cx += rr(-32, 42);
      cy += rr(-3, 7);
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();
  }

  // threshold stone
  const thGrad = ctx.createLinearGradient(0, 450, 0, 466);
  thGrad.addColorStop(0, '#c6bfb1');
  thGrad.addColorStop(0.35, '#b2aa9b');
  thGrad.addColorStop(1, '#8c8578');
  ctx.fillStyle = thGrad;
  ctx.fillRect(92, 450, 236, 16);
  ctx.fillStyle = 'rgba(255,255,250,0.30)';
  ctx.fillRect(92, 450, 236, 1.5);
  ctx.fillStyle = 'rgba(40,36,30,0.28)';
  ctx.fillRect(92, 464, 236, 3);
  for (let i = 0; i < 160; i++) {
    ctx.fillStyle = R(80, 74, 64, rr(0.01, 0.06));
    ctx.fillRect(rr(92, 328), rr(451, 465), rr(0.5, 1.8), rr(0.5, 1.8));
  }

  // wall base shadow
  const baseShadow = ctx.createLinearGradient(0, 438, 0, 460);
  baseShadow.addColorStop(0, 'rgba(40,35,28,0)');
  baseShadow.addColorStop(1, 'rgba(40,35,28,0.30)');
  ctx.fillStyle = baseShadow;
  ctx.fillRect(0, 438, W, 22);

  // ground contact shadows
  ellipseShadow(384, 456, 145, 11, 0.32);
  ellipseShadow(310, 456, 42, 7, 0.45);
  ellipseShadow(458, 456, 44, 7, 0.45);
  ellipseShadow(120, 458, 130, 7, 0.22);

  // ---------------- BICYCLE ----------------
  function drawBicycle(c) {
    const F = { x: 310, y: 406 };
    const RH = { x: 458, y: 406 };
    const rad = 50;

    function wheel(p) {
      c.save();

      c.lineWidth = 9;
      c.strokeStyle = '#0d0d0d';
      c.beginPath();
      c.arc(p.x, p.y, rad - 4.5, 0, Math.PI * 2);
      c.stroke();

      c.lineWidth = 1.2;
      c.strokeStyle = 'rgba(110,110,110,0.36)';
      c.beginPath();
      c.arc(p.x, p.y, rad - 1.8, Math.PI * 1.04, Math.PI * 1.68);
      c.stroke();

      c.lineWidth = 3.5;
      c.strokeStyle = '#2b2b2b';
      c.beginPath();
      c.arc(p.x, p.y, rad - 11, 0, Math.PI * 2);
      c.stroke();

      c.lineWidth = 1.2;
      c.strokeStyle = 'rgba(195,195,195,0.58)';
      c.beginPath();
      c.arc(p.x, p.y, rad - 12, Math.PI * 1.02, Math.PI * 1.70);
      c.stroke();

      // spokes
      for (let i = 0; i < 24; i++) {
        const a = i * Math.PI * 2 / 24 + 0.13;
        const r1 = 5, r2 = rad - 13;
        c.strokeStyle = i % 2 ? 'rgba(120,120,120,0.52)' : 'rgba(176,176,176,0.55)';
        c.lineWidth = 0.8;
        c.beginPath();
        c.moveTo(p.x + Math.cos(a) * r1, p.y + Math.sin(a) * r1);
        c.lineTo(p.x + Math.cos(a) * r2, p.y + Math.sin(a) * r2);
        c.stroke();
      }

      // hub
      c.fillStyle = '#1b1b1b';
      c.beginPath();
      c.arc(p.x, p.y, 5.5, 0, Math.PI * 2);
      c.fill();
      c.strokeStyle = 'rgba(195,195,195,0.42)';
      c.lineWidth = 1;
      c.beginPath();
      c.arc(p.x, p.y, 4.5, Math.PI * 1.05, Math.PI * 1.7);
      c.stroke();

      c.restore();
    }

    function tube(x1, y1, x2, y2, w, col) {
      c.lineCap = 'round';
      c.lineJoin = 'round';

      c.strokeStyle = 'rgba(0,0,0,0.36)';
      c.lineWidth = w + 2;
      c.beginPath();
      c.moveTo(x1 + 1, y1 + 1.5);
      c.lineTo(x2 + 1, y2 + 1.5);
      c.stroke();

      c.strokeStyle = col || '#1b1b1b';
      c.lineWidth = w;
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      c.stroke();

      c.strokeStyle = 'rgba(180,185,190,0.33)';
      c.lineWidth = Math.max(1, w * 0.28);
      c.beginPath();
      c.moveTo(x1 - 0.8, y1 - 0.8);
      c.lineTo(x2 - 0.8, y2 - 0.8);
      c.stroke();
    }

    wheel(F);
    wheel(RH);

    // frame tubes
    tube(374, 404, 354, 322, 7);
    tube(354, 322, 318, 316, 6);
    tube(374, 404, 312, 348, 8);
    tube(354, 322, 458, 406, 4.2);
    tube(374, 404, 458, 406, 4.8);
    tube(319, 314, 312, 350, 9);

    // fork
    c.lineCap = 'round';
    c.strokeStyle = 'rgba(0,0,0,0.35)';
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(313, 350);
    c.quadraticCurveTo(302, 382, 311, 404);
    c.stroke();
    c.strokeStyle = '#181818';
    c.lineWidth = 6;
    c.beginPath();
    c.moveTo(312, 348);
    c.quadraticCurveTo(301, 382, 310, 404);
    c.stroke();
    c.strokeStyle = 'rgba(180,185,190,0.30)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(309.5, 350);
    c.quadraticCurveTo(298.5, 382, 307.5, 404);
    c.stroke();

    // seatpost
    tube(354, 322, 351, 305, 4.5, '#202020');

    // saddle
    c.save();
    c.beginPath();
    c.moveTo(328, 301);
    c.bezierCurveTo(331, 291, 345, 287, 357, 288);
    c.bezierCurveTo(369, 289, 381, 294, 380, 301);
    c.bezierCurveTo(376, 308, 362, 311, 348, 309);
    c.bezierCurveTo(337, 307, 329, 305, 328, 301);
    c.closePath();

    const leather = c.createLinearGradient(326, 286, 382, 312);
    leather.addColorStop(0, '#9c7352');
    leather.addColorStop(0.42, '#6d4b32');
    leather.addColorStop(1, '#2d1a0e');
    c.fillStyle = leather;
    c.fill();
    c.clip();

    // worn leather texture
    for (let i = 0; i < 42; i++) {
      const px = 330 + ((i * 37) % 48);
      const py = 290 + ((i * 13) % 18);
      c.strokeStyle = 'rgba(32,18,9,0.35)';
      c.lineWidth = 0.6;
      c.beginPath();
      c.moveTo(px, py);
      c.lineTo(px + 3 + (i % 4), py + 0.4);
      c.stroke();
    }

    // cracks near edges
    for (let i = 0; i < 9; i++) {
      const px = 333 + i * 5;
      c.strokeStyle = 'rgba(28,16,8,0.5)';
      c.lineWidth = 0.7;
      c.beginPath();
      c.moveTo(px, 303);
      c.lineTo(px + 2, 299 + (i % 2));
      c.stroke();
    }

    // leather highlight
    c.strokeStyle = 'rgba(240,210,170,0.48)';
    c.lineWidth = 1.4;
    c.beginPath();
    c.moveTo(336, 296);
    c.bezierCurveTo(346, 290, 364, 290.5, 374, 296.5);
    c.stroke();

    c.restore();

    // saddle rails and rivets
    c.strokeStyle = 'rgba(140,140,140,0.45)';
    c.lineWidth = 1;
    c.beginPath();
    c.moveTo(338, 307);
    c.lineTo(355, 315);
    c.moveTo(371, 307);
    c.lineTo(355, 315);
    c.stroke();

    c.fillStyle = '#c8b08c';
    c.beginPath();
    c.arc(338, 304, 1.4, 0, Math.PI * 2);
    c.arc(374, 304, 1.4, 0, Math.PI * 2);
    c.fill();

    // handlebar stem
    tube(318, 316, 315, 301, 4.6, '#202020');

    // bar
    c.lineCap = 'round';
    c.strokeStyle = '#141414';
    c.lineWidth = 4.6;
    c.beginPath();
    c.moveTo(315, 301);
    c.quadraticCurveTo(303, 296, 291, 299);
    c.stroke();

    // grip
    c.strokeStyle = '#080808';
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(304, 297.5);
    c.lineTo(290, 299.5);
    c.stroke();
    c.strokeStyle = 'rgba(160,160,160,0.36)';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(303, 294.2);
    c.lineTo(291, 296.2);
    c.stroke();

    // brake lever
    c.strokeStyle = '#2c2c2c';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(311, 302);
    c.quadraticCurveTo(302, 308, 293, 306);
    c.stroke();

    // chainring
    c.fillStyle = '#151515';
    c.beginPath();
    c.arc(374, 404, 12, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = 'rgba(165,165,165,0.38)';
    c.lineWidth = 1;
    c.beginPath();
    c.arc(374, 404, 10, Math.PI * 1.05, Math.PI * 1.7);
    c.stroke();

    // chainring teeth
    c.strokeStyle = '#222';
    c.lineWidth = 1.4;
    for (let i = 0; i < 24; i++) {
      const a = i * Math.PI * 2 / 24;
      c.beginPath();
      c.moveTo(374 + Math.cos(a) * 12.5, 404 + Math.sin(a) * 12.5);
      c.lineTo(374 + Math.cos(a) * 14.2, 404 + Math.sin(a) * 14.2);
      c.stroke();
    }

    // crank arm and pedal
    c.strokeStyle = '#2b2b2b';
    c.lineWidth = 5;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(374, 404);
    c.lineTo(389, 422);
    c.stroke();

    c.save();
    c.translate(391, 425);
    c.rotate(0.25);
    c.fillStyle = '#111';
    c.fillRect(-6, -2.5, 12, 5);
    c.fillStyle = 'rgba(150,150,150,0.3)';
    c.fillRect(-5, -2, 10, 1);
    c.restore();

    // chain and rear cog
    c.fillStyle = '#222';
    c.beginPath();
    c.arc(458, 406, 8, 0, Math.PI * 2);
    c.fill();

    c.strokeStyle = 'rgba(55,55,55,0.95)';
    c.lineWidth = 1.6;
    c.beginPath();
    c.moveTo(374, 392);
    c.lineTo(458, 398);
    c.stroke();
    c.beginPath();
    c.moveTo(374, 416);
    c.lineTo(458, 413);
    c.stroke();

    // frame wear / scratches
    c.strokeStyle = 'rgba(180,182,184,0.30)';
    c.lineWidth = 0.8;
    c.beginPath();
    c.moveTo(340, 391);
    c.lineTo(352, 389);
    c.moveTo(326, 323);
    c.lineTo(341, 322);
    c.moveTo(368, 337);
    c.lineTo(375, 342);
    c.stroke();

    // rear brake detail
    c.strokeStyle = '#303030';
    c.lineWidth = 2;
    c.beginPath();
    c.arc(458, 406, 13, Math.PI * 1.12, Math.PI * 1.5);
    c.stroke();
  }

  // render bicycle once to an offscreen canvas for its cast shadow
  const bikeCanvas = document.createElement('canvas');
  bikeCanvas.width = W;
  bikeCanvas.height = H;
  const bctx = bikeCanvas.getContext('2d');
  drawBicycle(bctx);

  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.filter = 'blur(8px)';
  ctx.drawImage(bikeCanvas, 8, 6);
  ctx.globalAlpha = 0.09;
  ctx.filter = 'blur(16px)';
  ctx.drawImage(bikeCanvas, 13, 10);
  ctx.restore();

  drawBicycle(ctx);

  // ---------------- FINAL GRADE AND GRAIN ----------------
  const noise = document.createElement('canvas');
  noise.width = W;
  noise.height = H;
  const nctx = noise.getContext('2d');
  const id = nctx.createImageData(W, H);
  for (let i = 0; i < id.data.length; i += 4) {
    const v = (rand() * 255) | 0;
    id.data[i] = v;
    id.data[i + 1] = v;
    id.data[i + 2] = v;
    id.data[i + 3] = 255;
  }
  nctx.putImageData(id, 0, 0);

  ctx.save();
  ctx.globalAlpha = 0.055;
  ctx.globalCompositeOperation = 'overlay';
  ctx.drawImage(noise, 0, 0);
  ctx.restore();

  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  const warm = ctx.createLinearGradient(0, 0, 512, 512);
  warm.addColorStop(0, 'rgba(255,225,180,0.22)');
  warm.addColorStop(0.55, 'rgba(255,245,225,0.05)');
  warm.addColorStop(1, 'rgba(70,90,110,0.16)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  const vignette = ctx.createRadialGradient(250, 220, 120, 250, 250, 385);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(0.72, 'rgba(20,16,10,0.07)');
  vignette.addColorStop(1, 'rgba(15,12,8,0.36)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}