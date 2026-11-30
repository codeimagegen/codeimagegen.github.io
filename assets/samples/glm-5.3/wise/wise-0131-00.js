async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const W = 512, H = 512;

  // ---------- Sky gradient (Greek evening warmth) ----------
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.65);
  sky.addColorStop(0, '#5b8ec4');
  sky.addColorStop(0.5, '#a8c6dd');
  sky.addColorStop(0.85, '#e8d5a8');
  sky.addColorStop(1, '#f2ddba');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // ---------- Sun glow ----------
  const sunX = 380, sunY = 150;
  const glow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 130);
  glow.addColorStop(0, 'rgba(255,246,214,1)');
  glow.addColorStop(0.25, 'rgba(255,230,170,0.8)');
  glow.addColorStop(1, 'rgba(255,230,170,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 140, sunY - 140, 280, 280);
  ctx.beginPath();
  ctx.arc(sunX, sunY, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#fff8e0';
  ctx.fill();

  // ---------- Distant mountains ----------
  function mountain(pts, color) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.lineTo(W, H * 0.62); ctx.lineTo(0, H * 0.62);
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
  }
  mountain([[0,240],[60,200],[130,225],[210,185],[290,230],[370,195],[440,225],[512,205]], 'rgba(120,140,165,0.55)');
  mountain([[0,270],[90,240],[180,265],[280,235],[380,268],[470,245],[512,260]], 'rgba(105,125,150,0.7)');

  // haze band
  const haze = ctx.createLinearGradient(0, 230, 0, 320);
  haze.addColorStop(0, 'rgba(240,225,195,0)');
  haze.addColorStop(0.6, 'rgba(240,225,195,0.45)');
  haze.addColorStop(1, 'rgba(240,225,195,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 230, W, 90);

  // ---------- Terrain: terraced olive hills ----------
  const ground = ctx.createLinearGradient(0, 300, 0, H);
  ground.addColorStop(0, '#c9b389');
  ground.addColorStop(0.4, '#b39b6f');
  ground.addColorStop(1, '#8f7a52');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 300, W, H - 300);

  // rolling hill shading
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 5; i++) {
    ctx.beginPath();
    const y = 320 + i * 20;
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(120, y - 18, 260, y + 14, 400, y - 10);
    ctx.bezierCurveTo(450, y - 2, 480, y + 6, 512, y);
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fillStyle = i % 2 ? '#9c8358' : '#c2a878';
    ctx.fill();
  }
  ctx.restore();

  // stone terrace walls (agricultural history)
  ctx.strokeStyle = 'rgba(110,100,90,0.7)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 6; i++) {
    const y = 345 + i * 28;
    ctx.beginPath();
    ctx.moveTo(0, y + Math.sin(i) * 5);
    for (let x = 0; x <= W; x += 16) {
      ctx.lineTo(x, y + Math.sin(x * 0.02 + i * 1.3) * 6 + Math.sin(x * 0.05) * 2);
    }
    ctx.stroke();
    // stone speckles
    ctx.fillStyle = 'rgba(120,112,100,0.5)';
    for (let x = 8; x < W; x += 22) {
      ctx.fillRect(x + (i * 7) % 10, y - 3 + Math.sin(x * 0.02 + i * 1.3) * 6, 5, 3);
    }
  }

  // scattered small olive trees on terraces
  function smallOlive(x, y, s) {
    ctx.fillStyle = '#6b5a3e';
    ctx.fillRect(x - 1.5 * s, y - 12 * s, 3 * s, 12 * s);
    const cl = ['#7d8a55', '#8d9a63', '#6f7d4c'];
    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.arc(x + (Math.random() - 0.5) * 14 * s, y - 14 * s - Math.random() * 8 * s,
        (4 + Math.random() * 4) * s, 0, Math.PI * 2);
      ctx.fillStyle = cl[i % 3];
      ctx.fill();
    }
  }
  const seed = 42;
  function rng() { /* deterministic-ish */
    return (Math.sin(seed * 999.7 + ++rngC * 12.9898) * 43758.5453) % 1 * 0.5 + 0.5;
  }
  let rngC = 0;
  const spots = [[60,350,0.8],[140,388,0.7],[250,342,0.6],[330,392,0.75],[455,352,0.7],[30,440,0.9],[210,470,0.85],[410,455,0.8],[480,500,0.9],[120,505,0.85]];
  spots.forEach(p => smallOlive(p[0], p[1], p[2]));

  // ---------- Ancient amphora fragment in foreground ----------
  ctx.save();
  ctx.translate(430, 470);
  ctx.fillStyle = '#b07a4e';
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 14, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#9a6840';
  ctx.beginPath();
  ctx.ellipse(-4, -3, 20, 9, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#7a4e2e';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(-14, -2); ctx.quadraticCurveTo(0, 4, 16, -3); ctx.stroke();
  ctx.restore();

  // ---------- THE GREAT OLIVE TREE ----------
  const TX = 210, groundY = 400;

  // trunk: gnarled, twisted (wisdom / age)
  function drawTrunk() {
    const grad = ctx.createLinearGradient(TX - 40, 0, TX + 40, 0);
    grad.addColorStop(0, '#4a3a28');
    grad.addColorStop(0.35, '#7a6247');
    grad.addColorStop(0.6, '#8d7355');
    grad.addColorStop(1, '#3d2f20');
    ctx.fillStyle = grad;

    ctx.beginPath();
    // left side of trunk going up
    ctx.moveTo(TX - 26, groundY);
    ctx.bezierCurveTo(TX - 30, groundY - 40, TX - 12, groundY - 60, TX - 26, groundY - 95);
    ctx.bezierCurveTo(TX - 34, groundY - 120, TX - 18, groundY - 135, TX - 30, groundY - 160);
    // split toward main left branch
    ctx.bezierCurveTo(TX - 48, groundY - 175, TX - 70, groundY - 180, TX - 88, groundY - 190);
    ctx.lineTo(TX - 80, groundY - 200);
    ctx.bezierCurveTo(TX - 55, groundY - 192, TX - 34, groundY - 192, TX - 20, groundY - 178);
    // back to center, up to right branch
    ctx.bezierCurveTo(TX - 6, groundY - 168, TX + 10, groundY - 172, TX + 30, groundY - 180);
    ctx.bezierCurveTo(TX + 60, groundY - 190, TX + 85, groundY - 185, TX + 105, groundY - 196);
    ctx.lineTo(TX + 96, groundY - 206);
    ctx.bezierCurveTo(TX + 68, groundY - 198, TX + 42, groundY - 198, TX + 24, groundY - 188);
    ctx.bezierCurveTo(TX + 8, groundY - 180, TX + 2, groundY - 172, TX + 4, groundY - 158);
    // inner hollow dips
    ctx.bezierCurveTo(TX + 18, groundY - 138, TX + 28, groundY - 125, TX + 18, groundY - 105);
    ctx.bezierCurveTo(TX + 10, groundY - 88, TX + 28, groundY - 62, TX + 26, groundY);
    ctx.closePath();
    ctx.fill();

    // central trunk continues upward
    ctx.beginPath();
    ctx.moveTo(TX - 6, groundY - 150);
    ctx.bezierCurveTo(TX - 14, groundY - 175, TX - 8, groundY - 195, TX - 16, groundY - 215);
    ctx.lineTo(TX + 12, groundY - 218);
    ctx.bezierCurveTo(TX + 6, groundY - 195, TX + 14, groundY - 172, TX + 8, groundY - 152);
    ctx.closePath();
    ctx.fillStyle = '#6b5540';
    ctx.fill();

    // bark texture lines
    ctx.strokeStyle = 'rgba(45,33,22,0.55)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 14; i++) {
      const y0 = groundY - 8 - i * 26;
      ctx.beginPath();
      ctx.moveTo(TX - 20 + Math.sin(i) * 6, y0);
      ctx.bezierCurveTo(
        TX - 14 + Math.sin(i * 1.7) * 10, y0 - 10,
        TX - 16 + Math.sin(i * 0.9) * 12, y0 - 18,
        TX - 18 + Math.sin(i * 1.3) * 8, y0 - 26
      );
      ctx.stroke();
    }

    // gnarled root flare
    ctx.fillStyle = '#5c4936';
    ctx.beginPath();
    ctx.moveTo(TX - 60, groundY + 6);
    ctx.bezierCurveTo(TX - 40, groundY - 10, TX - 30, groundY - 4, TX - 26, groundY);
    ctx.lineTo(TX + 26, groundY);
    ctx.bezierCurveTo(TX + 32, groundY - 6, TX + 44, groundY - 12, TX + 58, groundY + 6);
    ctx.closePath();
    ctx.fill();
  }
  drawTrunk();

  // branches (thin, twisting)
  ctx.strokeStyle = '#6b5540';
  ctx.lineCap = 'round';
  function branch(x0, y0, x1, y1, w) {
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    const mx = (x0 + x1) / 2 + (y1 - y0) * 0.25;
    const my = (y0 + y1) / 2 - (x1 - x0) * 0.12;
    ctx.quadraticCurveTo(mx, my, x1, y1);
    ctx.stroke();
  }
  branch(TX - 80, groundY - 195, TX - 130, groundY - 235, 7);
  branch(TX - 130, groundY - 235, TX - 165, groundY - 245, 4);
  branch(TX - 80, groundY - 196, TX - 120, groundY - 205, 4);
  branch(TX + 100, groundY - 200, TX + 150, groundY - 245, 7);
  branch(TX + 150, groundY - 245, TX + 185, groundY - 252, 4);
  branch(TX + 100, groundY - 200, TX + 145, groundY - 205, 4);
  branch(TX - 12, groundY - 215, TX - 30, groundY - 260, 5);
  branch(TX - 30, groundY - 260, TX - 45, groundY - 285, 3);
  branch(TX + 10, groundY - 217, TX + 30, groundY - 250, 4);

  // canopy: layered silver-green clusters (olive foliage)
  function canopyBlob(x, y, r) {
    const cl = ['#5f6f42', '#778551', '#8a9660', '#a3ad72', '#6d7c4a'];
    for (let i = 0; i < 9; i++) {
      const a = (i / 9) * Math.PI * 2 + x;
      const rr = r * (0.55 + Math.abs(Math.sin(i * 3.1 + x * 0.01)) * 0.45);
      ctx.beginPath();
      ctx.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.38, rr, 0, Math.PI * 2);
      ctx.fillStyle = cl[(i + Math.floor(x)) % 5];
      ctx.globalAlpha = 0.85;
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  const blobs = [
    [-140, 240, 52], [-60, 218, 58], [30, 190, 62], [120, 200, 56],
    [190, 240, 46], [90, 165, 48], [10, 150, 44], [-70, 175, 42],
    [150, 170, 40], [-30, 125, 36], [70, 120, 34], [-110, 155, 34],
    [180, 195, 34], [-160, 205, 36], [40, 110, 28], [-20, 90, 26], [110, 105, 26]
  ];
  // convert to abs coords & draw back-to-front
  blobs.sort((a, b) => a[1] - b[1]);
  blobs.forEach(b => canopyBlob(TX + b[0], groundY - 60 - (b[1] - 110), b[2] * 0.85));

  // dappled highlights (sun from upper right)
  ctx.globalAlpha = 0.35;
  blobs.forEach(b => {
    const bx = TX + b[0] + b[2] * 0.25, by = groundY - 60 - (b[1] - 110) - b[2] * 0.3;
    ctx.beginPath();
    ctx.arc(bx, by, b[2] * 0.4, 0, Math.PI * 2);
    ctx.fillStyle = '#c2c98a';
    ctx.fill();
  });
  ctx.globalAlpha = 1;

  // silvery shimmer (olive leaves' silver underside)
  ctx.globalAlpha = 0.5;
  for (let i = 0; i < 130; i++) {
    const bx = TX + (Math.sin(i * 7.3) * 165);
    const by = groundY - 100 - Math.abs(Math.sin(i * 2.9)) * 150 + 40;
    ctx.fillStyle = i % 2 ? '#b9c48f' : '#9aa877';
    ctx.fillRect(bx, by, 3, 1.5);
  }
  ctx.globalAlpha = 1;

  // olive fruits
  for (let i = 0; i < 40; i++) {
    const bx = TX + Math.sin(i * 5.1) * 140;
    const by = groundY - 80 - Math.abs(Math.cos(i * 3.7)) * 140 + 30;
    ctx.beginPath();
    ctx.arc(bx, by, 2, 0, Math.PI * 2);
    ctx.fillStyle = '#6a7a4a';
    ctx.fill();
  }

  // tree shadow on ground
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#5a4a30';
  ctx.beginPath();
  ctx.ellipse(TX + 60, groundY + 14, 150, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ---------- Dove of peace perched on a branch ----------
  const dx = TX + 148, dy = groundY - 208;
  ctx.save();
  ctx.translate(dx, dy);
  // body
  ctx.beginPath();
  ctx.ellipse(0, 0, 11, 7, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = '#f4f2ee';
  ctx.fill();
  // tail
  ctx.beginPath();
  ctx.moveTo(-9, 2); ctx.lineTo(-20, 8); ctx.lineTo(-8, 5); ctx.closePath();
  ctx.fill();
  // head
  ctx.beginPath();
  ctx.arc(10, -6, 5, 0, Math.PI * 2);
  ctx.fill();
  // beak
  ctx.beginPath();
  ctx.moveTo(14, -6); ctx.lineTo(20, -5); ctx.lineTo(14, -4); ctx.closePath();
  ctx.fillStyle = '#d9a45a'; ctx.fill();
  // eye
  ctx.beginPath(); ctx.arc(11.5, -7, 1, 0, Math.PI * 2);
  ctx.fillStyle = '#333'; ctx.fill();
  // wing
  ctx.beginPath();
  ctx.moveTo(-2, -3);
  ctx.quadraticCurveTo(2, -12, 10, -8);
  ctx.quadraticCurveTo(4, -2, -2, -3);
  ctx.fillStyle = '#e6e2da'; ctx.fill();
  // legs
  ctx.strokeStyle = '#c08a4a'; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(2, 6); ctx.lineTo(2, 11); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(-3, 6); ctx.lineTo(-3, 11); ctx.stroke();
  ctx.restore();

  // ---------- Ground herbs / grass tufts ----------
  for (let i = 0; i < 60; i++) {
    const gx = Math.sin(i * 13.7) * 250 + 256;
    const gy = 405 + Math.abs(Math.sin(i * 5.3)) * 100;
    ctx.strokeStyle = i % 3 ? '#8a8a55' : '#a89a68';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.sin(i) * 5, gy - 7 - Math.abs(Math.sin(i * 2)) * 6);
    ctx.stroke();
  }

  // ---------- Warm light overlay ----------
  const warm = ctx.createRadialGradient(sunX, sunY, 60, 256, 300, 420);
  warm.addColorStop(0, 'rgba(255,235,180,0.25)');
  warm.addColorStop(0.6, 'rgba(255,225,170,0.05)');
  warm.addColorStop(1, 'rgba(255,225,170,0)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);

  // subtle vignette
  const vig = ctx.createRadialGradient(256, 256, 200, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(30,20,10,0.22)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}