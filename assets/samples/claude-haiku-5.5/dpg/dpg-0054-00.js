async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for repeatable texture
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };

  // ---- Helpers ----
  const bez = (p0, p1, p2, p3, t) => {
    const u = 1 - t;
    return [
      u * u * u * p0[0] + 3 * u * u * t * p1[0] + 3 * u * t * t * p2[0] + t * t * t * p3[0],
      u * u * u * p0[1] + 3 * u * u * t * p1[1] + 3 * u * t * t * p2[1] + t * t * t * p3[1]
    ];
  };

  const curvePts = (p0, p1, p2, p3, n) => {
    const pts = [];
    for (let i = 0; i <= n; i++) pts.push(bez(p0, p1, p2, p3, i / n));
    return pts;
  };

  // Build a tapered tube polygon along a list of points
  const tube = (pts, widths) => {
    const L = [], R = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0, i - 1)];
      const b = pts[Math.min(pts.length - 1, i + 1)];
      let dx = b[0] - a[0], dy = b[1] - a[1];
      const len = Math.hypot(dx, dy) || 1;
      dx /= len; dy /= len;
      const nx = -dy, ny = dx;
      const w = widths[i] / 2;
      L.push([pts[i][0] + nx * w, pts[i][1] + ny * w]);
      R.push([pts[i][0] - nx * w, pts[i][1] - ny * w]);
    }
    const p = new Path2D();
    p.moveTo(L[0][0], L[0][1]);
    for (let i = 1; i < L.length; i++) p.lineTo(L[i][0], L[i][1]);
    for (let i = R.length - 1; i >= 0; i--) p.lineTo(R[i][0], R[i][1]);
    p.closePath();
    return p;
  };

  const lerpW = (a, b, n) => {
    const w = [];
    for (let i = 0; i <= n; i++) w.push(a + (b - a) * (i / n));
    return w;
  };

  // ---- Sky ----
  const sky = ctx.createLinearGradient(0, 0, 0, 430);
  sky.addColorStop(0, '#8fc3e8');
  sky.addColorStop(0.6, '#d9ecf5');
  sky.addColorStop(1, '#f2f6e8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Soft distant haze
  const haze = ctx.createRadialGradient(300, 180, 20, 300, 180, 260);
  haze.addColorStop(0, 'rgba(255,255,240,0.6)');
  haze.addColorStop(1, 'rgba(255,255,240,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, 512, 512);

  // ---- Ground ----
  const ground = ctx.createLinearGradient(0, 400, 0, 512);
  ground.addColorStop(0, '#6f8f4a');
  ground.addColorStop(1, '#3f5e2a');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 410);
  ctx.quadraticCurveTo(256, 390, 512, 415);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Grass blades
  ctx.strokeStyle = 'rgba(60,90,35,0.6)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 500; i++) {
    const x = rnd() * 512;
    const y = 420 + rnd() * 92;
    const h = 4 + rnd() * 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2, y - h * 0.5, x + (rnd() - 0.5) * 4, y - h);
    ctx.stroke();
  }

  // ---- Background trees ----
  const trees = [
    { x: 40, base: 430, h: 260, scale: 1.1 },
    { x: 130, base: 410, h: 200, scale: 0.9 },
    { x: 395, base: 415, h: 230, scale: 1.0 },
    { x: 490, base: 430, h: 280, scale: 1.15 },
    { x: 230, base: 400, h: 170, scale: 0.7 }
  ];
  trees.forEach(t => {
    // trunk
    ctx.fillStyle = '#5a4030';
    ctx.beginPath();
    ctx.moveTo(t.x - 6, t.base);
    ctx.lineTo(t.x - 3, t.base - t.h * 0.6);
    ctx.lineTo(t.x + 3, t.base - t.h * 0.6);
    ctx.lineTo(t.x + 6, t.base);
    ctx.closePath();
    ctx.fill();
    // canopy clusters
    const cy = t.base - t.h * 0.7;
    for (let i = 0; i < 14; i++) {
      const ox = (rnd() - 0.5) * 90 * t.scale;
      const oy = (rnd() - 0.5) * 60 * t.scale;
      const r = (18 + rnd() * 22) * t.scale;
      const g = 60 + Math.floor(rnd() * 50);
      ctx.fillStyle = `rgb(${30 + Math.floor(rnd() * 25)},${g + 40},${40 + Math.floor(rnd() * 20)})`;
      ctx.beginPath();
      ctx.ellipse(t.x + ox, cy + oy, r, r * 0.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // ---- Dinosaur sculpture (deep green, textured) ----
  const dinoParts = [];

  // Body
  const body = new Path2D();
  body.ellipse(290, 320, 95, 55, -0.1, 0, Math.PI * 2);
  dinoParts.push(body);

  // Neck (towering, curved)
  const neckPts = curvePts([350, 300], [385, 220], [330, 150], [385, 85], 24);
  dinoParts.push(tube(neckPts, lerpW(44, 16, 24)));

  // Head
  const head = new Path2D();
  head.ellipse(396, 70, 24, 13, -0.2, 0, Math.PI * 2);
  dinoParts.push(head);

  // Snout
  const snout = new Path2D();
  snout.ellipse(416, 76, 10, 6, -0.1, 0, Math.PI * 2);
  dinoParts.push(snout);

  // Tail
  const tailPts = curvePts([215, 330], [160, 340], [125, 375], [88, 412], 20);
  dinoParts.push(tube(tailPts, lerpW(42, 6, 20)));

  // Legs
  dinoParts.push(tube([[265, 355], [262, 395], [265, 440]], [30, 24, 18]));
  dinoParts.push(tube([[320, 355], [326, 395], [322, 440]], [30, 24, 18]));
  dinoParts.push(tube([[230, 350], [222, 395], [228, 440]], [26, 20, 16]));

  // Feet
  const feet = new Path2D();
  feet.ellipse(262, 444, 14, 7, 0, 0, Math.PI * 2);
  feet.ellipse(322, 444, 14, 7, 0, 0, Math.PI * 2);
  feet.ellipse(228, 444, 12, 6, 0, 0, Math.PI * 2);
  dinoParts.push(feet);

  // Base fill with gradient
  const dinoGrad = ctx.createLinearGradient(200, 60, 360, 450);
  dinoGrad.addColorStop(0, '#2f7a4f');
  dinoGrad.addColorStop(0.5, '#1d5135');
  dinoGrad.addColorStop(1, '#0d2e1d');
  ctx.fillStyle = dinoGrad;
  dinoParts.forEach(p => ctx.fill(p));

  // Shadow beneath dinosaur
  ctx.fillStyle = 'rgba(0,0,0,0.25)';
  ctx.beginPath();
  ctx.ellipse(290, 448, 120, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  const inDino = (x, y) => dinoParts.some(p => ctx.isPointInPath(p, x, y));

  // Textured skin: scale-like arcs and bumps
  ctx.save();
  let placed = 0, tries = 0;
  while (placed < 1600 && tries < 40000) {
    tries++;
    const x = 60 + rnd() * 380;
    const y = 40 + rnd() * 420;
    if (!inDino(x, y)) continue;
    placed++;
    const r = 1.5 + rnd() * 3;
    const light = rnd() > 0.6;
    ctx.strokeStyle = light ? 'rgba(140,210,150,0.35)' : 'rgba(5,20,12,0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, Math.PI * 0.1, Math.PI * 0.9);
    ctx.stroke();
  }
  ctx.restore();

  // Highlights on the dinosaur's back
  ctx.save();
  ctx.globalAlpha = 0.25;
  const hl = ctx.createRadialGradient(280, 290, 5, 280, 290, 90);
  hl.addColorStop(0, '#bfeecb');
  hl.addColorStop(1, 'rgba(191,238,203,0)');
  ctx.fillStyle = hl;
  dinoParts.forEach(p => ctx.fill(p));
  ctx.restore();

  // ---- Dappled light from trees (over ground and dinosaur) ----
  const dappleDrawn = [];
  for (let i = 0; i < 380; i++) {
    const x = rnd() * 512;
    const y = 150 + rnd() * 362;
    const rx = 4 + rnd() * 14;
    const ry = rx * (0.5 + rnd() * 0.4);
    dappleDrawn.push([x, y, rx, ry]);
  }
  ctx.save();
  dappleDrawn.forEach(([x, y, rx, ry]) => {
    ctx.fillStyle = 'rgba(255,250,205,0.22)';
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  });
  // Darker shadow gaps
  for (let i = 0; i < 200; i++) {
    const x = rnd() * 512;
    const y = 200 + rnd() * 300;
    ctx.fillStyle = 'rgba(10,30,10,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y, 6 + rnd() * 10, 4 + rnd() * 6, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Re-apply a light dapple specifically on the dinosaur surface
  ctx.save();
  let dapPlaced = 0;
  tries = 0;
  while (dapPlaced < 120 && tries < 20000) {
    tries++;
    const x = 60 + rnd() * 380;
    const y = 40 + rnd() * 420;
    if (!inDino(x, y)) continue;
    dapPlaced++;
    ctx.fillStyle = 'rgba(255,250,200,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y, 5 + rnd() * 8, 3 + rnd() * 4, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ---- Foreground bird: pristine white egret-like ----
  // Ground shadow of bird
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.beginPath();
  ctx.ellipse(160, 470, 60, 8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  ctx.strokeStyle = '#3a3a33';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(150, 380);
  ctx.lineTo(145, 430);
  ctx.lineTo(152, 468);
  ctx.moveTo(168, 380);
  ctx.lineTo(170, 430);
  ctx.lineTo(164, 468);
  ctx.stroke();

  // Tail plumes (long, elegant)
  for (let i = 0; i < 7; i++) {
    const sx = 115 + i * 2;
    const sy = 345 + i * 1.5;
    ctx.strokeStyle = i % 2 ? '#ffffff' : '#f1f3f2';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(sx + 25, sy);
    ctx.quadraticCurveTo(sx - 15, sy + 5, sx - 45 - i * 2, sy + 20 + i * 2);
    ctx.stroke();
  }

  // Body with soft shading
  const birdBody = new Path2D();
  birdBody.ellipse(162, 355, 48, 26, -0.3, 0, Math.PI * 2);
  const birdGrad = ctx.createLinearGradient(120, 330, 200, 380);
  birdGrad.addColorStop(0, '#ffffff');
  birdGrad.addColorStop(0.7, '#f4f6f5');
  birdGrad.addColorStop(1, '#d6dcd9');
  ctx.fillStyle = birdGrad;
  ctx.fill(birdBody);

  // Wing feather layers
  for (let i = 0; i < 9; i++) {
    const wx = 130 + i * 7;
    ctx.strokeStyle = 'rgba(190,198,194,0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(wx, 340 + i * 0.8);
    ctx.quadraticCurveTo(wx + 12, 325 + i * 0.4, wx + 22, 345 + i * 1.2);
    ctx.stroke();
  }

  // S-shaped long neck
  const birdNeckPts = curvePts([185, 345], [208, 300], [148, 268], [180, 200], 26);
  const birdNeck = tube(birdNeckPts, lerpW(26, 11, 26));
  const neckGrad = ctx.createLinearGradient(140, 200, 210, 345);
  neckGrad.addColorStop(0, '#ffffff');
  neckGrad.addColorStop(0.6, '#f7f9f8');
  neckGrad.addColorStop(1, '#dde3e0');
  ctx.fillStyle = neckGrad;
  ctx.fill(birdNeck);
  ctx.strokeStyle = 'rgba(180,190,186,0.6)';
  ctx.lineWidth = 0.8;
  ctx.stroke(birdNeck);

  // Neck feather separations
  for (let i = 2; i < 24; i += 2) {
    const p = birdNeckPts[i];
    ctx.strokeStyle = 'rgba(200,208,204,0.6)';
    ctx.beginPath();
    ctx.arc(p[0], p[1], 3 + (i % 3), 0.3, Math.PI - 0.3);
    ctx.stroke();
  }

  // Head
  const birdHead = new Path2D();
  birdHead.ellipse(180, 192, 14, 10, -0.2, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill(birdHead);
  ctx.strokeStyle = 'rgba(180,190,186,0.7)';
  ctx.lineWidth = 0.8;
  ctx.stroke(birdHead);

  // Elegant head plume
  ctx.strokeStyle = '#f5f7f6';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(172, 184 + i);
    ctx.quadraticCurveTo(155, 178 + i * 2, 140 + i * 4, 176 + i * 3);
    ctx.stroke();
  }

  // Beak
  ctx.fillStyle = '#e8b230';
  ctx.beginPath();
  ctx.moveTo(192, 187);
  ctx.lineTo(228, 194);
  ctx.lineTo(192, 196);
  ctx.closePath();
  ctx.fill();

  // Eye
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(185, 189, 2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.8)';
  ctx.beginPath();
  ctx.arc(185.6, 188.4, 0.7, 0, Math.PI * 2);
  ctx.fill();

  // Dappled light across the bird (subtle, keeps it pristine)
  ctx.save();
  for (let i = 0; i < 30; i++) {
    const x = 120 + rnd() * 100;
    const y = 190 + rnd() * 190;
    ctx.fillStyle = 'rgba(255,250,205,0.12)';
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + rnd() * 5, 2 + rnd() * 3, rnd() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Soft ambient occlusion where bird meets ground
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(160, 384, 40, 5, 0, 0, Math.PI * 2);
  ctx.fill();
}