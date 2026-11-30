async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for reproducible detailed rendering
  let seed = 42;
  function rand() {
    let t = seed += 0x6D2B79F5;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }

  // 1. BACKGROUND SKY & DISTANT GROVE
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, '#c8e4d4');
  skyGrad.addColorStop(0.4, '#8ab89a');
  skyGrad.addColorStop(0.7, '#2d4c36');
  skyGrad.addColorStop(1, '#112217');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Sunbeams / Atmospheric shafts
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 6; i++) {
    const beamGrad = ctx.createLinearGradient(50 + i * 80, 0, 150 + i * 90, 512);
    beamGrad.addColorStop(0, 'rgba(255, 252, 220, 0.12)');
    beamGrad.addColorStop(0.6, 'rgba(210, 240, 200, 0.04)');
    beamGrad.addColorStop(1, 'rgba(210, 240, 200, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(20 + i * 70, 0);
    ctx.lineTo(90 + i * 70, 0);
    ctx.lineTo(240 + i * 90, 512);
    ctx.lineTo(130 + i * 90, 512);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Distant out-of-focus foliage & bokeh
  for (let i = 0; i < 220; i++) {
    const x = rand() * 512;
    const y = rand() * 380;
    const r = 8 + rand() * 25;
    const isLight = rand() > 0.82;
    if (isLight) {
      ctx.fillStyle = `rgba(235, 250, 200, ${0.08 + rand() * 0.15})`;
    } else {
      const g = Math.floor(45 + rand() * 55);
      ctx.fillStyle = `rgba(${Math.floor(g * 0.65)}, ${g}, ${Math.floor(g * 0.55)}, ${0.25 + rand() * 0.35})`;
    }
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Helper to draw textured tree trunks
  function drawTree(x, topWidth, botWidth, colorDark, colorLight, lean) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(x - topWidth / 2, 0);
    ctx.lineTo(x + topWidth / 2, 0);
    ctx.lineTo(x + lean + botWidth / 2, 430);
    ctx.lineTo(x + lean - botWidth / 2, 430);
    ctx.closePath();

    const grad = ctx.createLinearGradient(x - botWidth / 2, 0, x + botWidth / 2, 0);
    grad.addColorStop(0, colorLight);
    grad.addColorStop(0.25, colorDark);
    grad.addColorStop(0.85, '#121812');
    grad.addColorStop(1, '#232e23');
    ctx.fillStyle = grad;
    ctx.fill();

    // Bark ridges
    ctx.clip();
    ctx.strokeStyle = 'rgba(10, 15, 10, 0.35)';
    for (let i = 0; i < 45; i++) {
      ctx.lineWidth = 1 + rand() * 2.5;
      const bx = x - botWidth + rand() * botWidth * 2;
      ctx.beginPath();
      ctx.moveTo(bx, 0);
      ctx.bezierCurveTo(bx + (rand() - 0.5) * 15, 150, bx + (rand() - 0.5) * 15, 300, bx + lean, 430);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Background Trees
  drawTree(45, 26, 36, '#2d372c', '#54634c', -8);
  drawTree(155, 18, 25, '#252e24', '#43523d', 6);
  drawTree(410, 32, 45, '#273026', '#4a5943', 10);
  drawTree(485, 50, 68, '#1e261e', '#3a4735', -5);

  // Mid-back foliage clusters
  function drawLeafCluster(cx, cy, radius, count, minLum, maxLum) {
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = Math.pow(rand(), 0.7) * radius;
      const lx = cx + Math.cos(angle) * dist;
      const ly = cy + Math.sin(angle) * dist * 0.7;
      const lw = 5 + rand() * 9;
      const lh = 2.5 + rand() * 4.5;
      const rot = rand() * Math.PI;
      const lum = minLum + rand() * (maxLum - minLum);
      const r = Math.floor(lum * 0.65);
      const g = Math.floor(lum);
      const b = Math.floor(lum * 0.48);

      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rot);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.beginPath();
      ctx.ellipse(0, 0, lw, lh, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }

  drawLeafCluster(80, 70, 90, 180, 35, 85);
  drawLeafCluster(230, 40, 110, 200, 40, 95);
  drawLeafCluster(430, 80, 100, 190, 30, 80);

  // 2. DINOSAUR SCULPTURE (Towering Deep Green T-Rex / Theropod)
  const dinoCanvas = document.createElement('canvas');
  dinoCanvas.width = 512;
  dinoCanvas.height = 512;
  const dCtx = dinoCanvas.getContext('2d');

  // Helper to define main dinosaur body silhouette path
  function traceDinoBody(c) {
    c.beginPath();
    // Tail coming from left
    c.moveTo(-20, 315);
    c.bezierCurveTo(40, 305, 95, 275, 145, 240);
    // Back & spine
    c.bezierCurveTo(195, 200, 245, 175, 285, 160);
    // Muscular neck rising to head
    c.bezierCurveTo(300, 130, 305, 85, 315, 68);
    // Top of skull & brow ridges
    c.lineTo(328, 60);
    c.lineTo(342, 62);
    c.bezierCurveTo(368, 62, 392, 68, 412, 76);
    // Snout tip & upper jaw
    c.bezierCurveTo(420, 82, 420, 94, 412, 100);
    c.bezierCurveTo(395, 102, 372, 101, 348, 97); // Upper mouth line
    // Inner mouth corner
    c.lineTo(340, 104);
    // Lower jaw open
    c.lineTo(396, 115);
    c.bezierCurveTo(402, 121, 395, 130, 382, 130);
    c.bezierCurveTo(360, 128, 340, 120, 326, 122);
    // Throat & neck underside
    c.bezierCurveTo(318, 142, 326, 172, 332, 198);
    // Chest
    c.bezierCurveTo(336, 222, 322, 246, 302, 260);
    // Small sculpted forelimbs (arms)
    c.lineTo(315, 274);
    c.lineTo(326, 270);
    c.lineTo(323, 278);
    c.lineTo(311, 283);
    c.lineTo(295, 268);
    // Belly
    c.bezierCurveTo(270, 288, 248, 298, 232, 295);
    // Right/Front Hind Leg
    c.bezierCurveTo(242, 325, 248, 355, 238, 385);
    c.lineTo(255, 420);
    c.lineTo(212, 420);
    c.lineTo(205, 380);
    c.bezierCurveTo(192, 355, 185, 330, 180, 308);
    // Tail underside
    c.bezierCurveTo(130, 325, 65, 345, -20, 348);
    c.closePath();
  }

  // Far Left Hind Leg (darker, behind main leg)
  dCtx.fillStyle = '#0f2318';
  dCtx.beginPath();
  dCtx.moveTo(165, 295);
  dCtx.bezierCurveTo(175, 330, 175, 365, 165, 395);
  dCtx.lineTo(180, 420);
  dCtx.lineTo(142, 420);
  dCtx.lineTo(138, 385);
  dCtx.bezierCurveTo(130, 350, 135, 320, 140, 295);
  dCtx.closePath();
  dCtx.fill();

  // Inside of mouth (sculpted dark bronze/green)
  dCtx.fillStyle = '#18241b';
  dCtx.beginPath();
  dCtx.moveTo(352, 95);
  dCtx.lineTo(395, 100);
  dCtx.lineTo(385, 118);
  dCtx.lineTo(336, 106);
  dCtx.closePath();
  dCtx.fill();

  // Sculpted Teeth
  dCtx.fillStyle = '#8fa38e';
  for (let tx = 354; tx < 408; tx += 6) {
    // Upper teeth
    dCtx.beginPath();
    dCtx.moveTo(tx, 96);
    dCtx.lineTo(tx + 2.5, 104);
    dCtx.lineTo(tx + 5, 97);
    dCtx.fill();
    // Lower teeth
    if (tx < 392) {
      dCtx.beginPath();
      dCtx.moveTo(tx - 2, 115);
      dCtx.lineTo(tx + 0.5, 108);
      dCtx.lineTo(tx + 3, 116);
      dCtx.fill();
    }
  }

  // Fill Main Dinosaur Body
  dCtx.save();
  traceDinoBody(dCtx);
  const dinoGrad = dCtx.createLinearGradient(200, 60, 280, 400);
  dinoGrad.addColorStop(0, '#2b583c');
  dinoGrad.addColorStop(0.35, '#1d402a');
  dinoGrad.addColorStop(0.75, '#11281a');
  dinoGrad.addColorStop(1, '#09170f');
  dCtx.fillStyle = dinoGrad;
  dCtx.fill();
  dCtx.clip();

  // Volumetric 3D shading on Dinosaur muscles
  function addMuscleVolume(x, y, rx, ry, rot, col1, col2) {
    dCtx.save();
    dCtx.translate(x, y);
    dCtx.rotate(rot);
    dCtx.scale(rx, ry);
    const g = dCtx.createRadialGradient(-0.2, -0.2, 0.05, 0, 0, 1);
    g.addColorStop(0, col1);
    g.addColorStop(1, col2);
    dCtx.fillStyle = g;
    dCtx.beginPath();
    dCtx.arc(0, 0, 1, 0, Math.PI * 2);
    dCtx.fill();
    dCtx.restore();
  }

  // Highlighted muscle groups
  addMuscleVolume(355, 80, 55, 22, 0.15, 'rgba(95, 165, 115, 0.5)', 'rgba(30, 65, 42, 0)'); // Snout/head
  addMuscleVolume(312, 145, 28, 55, -0.15, 'rgba(85, 150, 105, 0.45)', 'rgba(30, 65, 42, 0)'); // Neck
  addMuscleVolume(250, 230, 75, 48, -0.3, 'rgba(75, 140, 95, 0.45)', 'rgba(30, 65, 42, 0)'); // Ribcage/back
  addMuscleVolume(208, 305, 34, 58, 0.1, 'rgba(80, 145, 100, 0.5)', 'rgba(30, 65, 42, 0)'); // Thigh
  addMuscleVolume(100, 290, 90, 28, -0.28, 'rgba(70, 130, 88, 0.4)', 'rgba(30, 65, 42, 0)'); // Tail

  // Deep skin folds and sculptural creases
  dCtx.strokeStyle = 'rgba(5, 15, 9, 0.55)';
  dCtx.lineWidth = 2;
  const folds = [
    [300, 110, 318, 125, 328, 118],
    [292, 135, 315, 152, 328, 145],
    [282, 158, 310, 180, 330, 175],
    [275, 175, 260, 230, 275, 275],
    [245, 185, 235, 240, 250, 285],
    [182, 245, 170, 280, 180, 308],
    [145, 245, 140, 285, 150, 315]
  ];
  for (const f of folds) {
    dCtx.beginPath();
    dCtx.moveTo(f[0], f[1]);
    dCtx.quadraticCurveTo(f[2], f[3], f[4], f[5]);
    dCtx.stroke();
  }

  // Dense Reptilian Textured Skin (Thousands of sculpted scales/tubercles)
  for (let y = 55; y < 420; y += 4.5) {
    for (let x = 0; x < 425; x += 4.5) {
      const jx = x + (rand() - 0.5) * 3;
      const jy = y + (rand() - 0.5) * 3;
      const scaleR = 1.4 + rand() * 1.8;

      // Top-left scale highlight
      dCtx.fillStyle = `rgba(120, 195, 140, ${0.14 + rand() * 0.18})`;
      dCtx.beginPath();
      dCtx.arc(jx - 0.6, jy - 0.6, scaleR, 0, Math.PI * 2);
      dCtx.fill();

      // Bottom-right scale crevice shadow
      dCtx.fillStyle = `rgba(4, 12, 7, ${0.28 + rand() * 0.25})`;
      dCtx.beginPath();
      dCtx.arc(jx + 0.7, jy + 0.7, scaleR, 0, Math.PI * 2);
      dCtx.fill();
    }
  }

  // Eye socket & sculpted eyeball
  dCtx.fillStyle = '#07120b';
  dCtx.beginPath();
  dCtx.ellipse(348, 76, 8, 6, -0.2, 0, Math.PI * 2);
  dCtx.fill();

  dCtx.fillStyle = '#477a57';
  dCtx.beginPath();
  dCtx.arc(349, 76, 4, 0, Math.PI * 2);
  dCtx.fill();

  dCtx.fillStyle = '#050d08';
  dCtx.beginPath();
  dCtx.ellipse(349, 76, 1.5, 3.5, 0, 0, Math.PI * 2);
  dCtx.fill();

  // Brow ridge highlight
  dCtx.strokeStyle = 'rgba(150, 220, 165, 0.6)';
  dCtx.lineWidth = 2.5;
  dCtx.beginPath();
  dCtx.arc(348, 76, 8, Math.PI * 1.1, Math.PI * 1.85);
  dCtx.stroke();

  // Nostril
  dCtx.fillStyle = '#07120b';
  dCtx.beginPath();
  dCtx.ellipse(404, 78, 3.5, 2, 0.3, 0, Math.PI * 2);
  dCtx.fill();

  // Dorsal spine ridges along back & neck
  dCtx.restore();
  dCtx.fillStyle = '#3c704c';
  const spinePts = [
    [60, 292], [85, 278], [110, 262], [135, 245], [160, 227],
    [185, 210], [210, 195], [235, 181], [260, 170], [282, 158],
    [293, 138], [300, 115], [306, 92], [313, 72]
  ];
  for (const pt of spinePts) {
    dCtx.beginPath();
    dCtx.arc(pt[0], pt[1], 3.5, 0, Math.PI * 2);
    dCtx.fill();
  }

  // Dappled Sunlight & Shadows cast directly onto the Dinosaur Sculpture
  dCtx.save();
  dCtx.globalCompositeOperation = 'source-atop';
  // Shadow patches from overhead canopy
  for (let i = 0; i < 45; i++) {
    const sx = 50 + rand() * 370;
    const sy = 50 + rand() * 350;
    const sr = 15 + rand() * 35;
    const sGrad = dCtx.createRadialGradient(sx, sy, sr * 0.2, sx, sy, sr);
    sGrad.addColorStop(0, 'rgba(4, 12, 8, 0.48)');
    sGrad.addColorStop(1, 'rgba(4, 12, 8, 0)');
    dCtx.fillStyle = sGrad;
    dCtx.beginPath();
    dCtx.arc(sx, sy, sr, 0, Math.PI * 2);
    dCtx.fill();
  }
  // Bright dappled sun flecks hitting the textured green skin
  for (let i = 0; i < 32; i++) {
    const lx = 120 + rand() * 290;
    const ly = 60 + rand() * 260;
    const lr = 8 + rand() * 22;
    const lGrad = dCtx.createRadialGradient(lx, ly, 1, lx, ly, lr);
    lGrad.addColorStop(0, 'rgba(185, 245, 170, 0.42)');
    lGrad.addColorStop(0.5, 'rgba(110, 190, 120, 0.2)');
    lGrad.addColorStop(1, 'rgba(110, 190, 120, 0)');
    dCtx.fillStyle = lGrad;
    dCtx.beginPath();
    dCtx.ellipse(lx, ly, lr, lr * 0.7, -0.3, 0, Math.PI * 2);
    dCtx.fill();
  }
  dCtx.restore();

  // Draw the completed dinosaur onto the main canvas
  ctx.drawImage(dinoCanvas, 0, 0);

  // 3. MIDGROUND TREES & FOLIAGE (Framing the dinosaur)
  drawTree(95, 36, 48, '#1b241a', '#3d4f38', -12);
  // Tree branches reaching across top
  ctx.strokeStyle = '#1b241a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(90, 110);
  ctx.quadraticCurveTo(170, 75, 255, 45);
  ctx.stroke();

  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(480, 140);
  ctx.quadraticCurveTo(410, 105, 350, 115);
  ctx.stroke();

  // Rich canopy leaves casting shadows
  drawLeafCluster(110, 45, 85, 160, 25, 115);
  drawLeafCluster(235, 25, 75, 140, 35, 125);
  drawLeafCluster(390, 40, 80, 140, 30, 110);
  drawLeafCluster(480, 110, 70, 130, 25, 95);

  // Midground ferns and shrubs around the dinosaur's base/legs
  function drawFern(fx, fy, scale, angle, brightness) {
    ctx.save();
    ctx.translate(fx, fy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.strokeStyle = `rgb(${Math.floor(brightness * 0.5)}, ${brightness}, ${Math.floor(brightness * 0.4)})`;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(10, -40, 25, -80);
    ctx.stroke();

    ctx.fillStyle = `rgb(${Math.floor(brightness * 0.55)}, ${Math.min(255, brightness + 15)}, ${Math.floor(brightness * 0.42)})`;
    for (let i = 1; i < 14; i++) {
      const t = i / 14;
      const px = 10 * 2 * t * (1 - t) + 25 * t * t;
      const py = -40 * 2 * t * (1 - t) - 80 * t * t;
      const leafLen = (1 - Math.abs(t - 0.4)) * 18;
      ctx.beginPath();
      ctx.ellipse(px - leafLen * 0.4, py, leafLen, 3, -0.3, 0, Math.PI * 2);
      ctx.ellipse(px + leafLen * 0.4, py, leafLen, 3, 0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < 28; i++) {
    const fx = rand() * 512;
    const fy = 390 + rand() * 45;
    const sc = 0.5 + rand() * 0.55;
    const ang = (rand() - 0.5) * 1.1;
    const br = Math.floor(45 + rand() * 65);
    drawFern(fx, fy, sc, ang, br);
  }

  // 4. FOREST FLOOR WITH DAPPLED SUNLIGHT
  const groundGrad = ctx.createLinearGradient(0, 395, 0, 512);
  groundGrad.addColorStop(0, '#142216');
  groundGrad.addColorStop(0.4, '#1b2c1d');
  groundGrad.addColorStop(1, '#0c150e');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 395, 512, 117);

  // Dappled light patches on the forest floor
  for (let i = 0; i < 55; i++) {
    const gx = rand() * 512;
    const gy = 400 + rand() * 110;
    const rx = 12 + rand() * 38;
    const ry = 4 + rand() * 10;
    const gPatch = ctx.createRadialGradient(gx, gy, 1, gx, gy, rx);
    gPatch.addColorStop(0, 'rgba(145, 195, 110, 0.35)');
    gPatch.addColorStop(0.6, 'rgba(95, 145, 75, 0.15)');
    gPatch.addColorStop(1, 'rgba(40, 70, 35, 0)');
    ctx.fillStyle = gPatch;
    ctx.save();
    ctx.translate(gx, gy);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Grass blades & ground texture
  for (let i = 0; i < 400; i++) {
    const gx = rand() * 512;
    const gy = 395 + rand() * 117;
    const gh = 6 + rand() * 14;
    const isLit = rand() > 0.72;
    ctx.strokeStyle = isLit
      ? `rgba(140, 190, 105, ${0.4 + rand() * 0.4})`
      : `rgba(25, 48, 28, ${0.5 + rand() * 0.4})`;
    ctx.lineWidth = 1 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + (rand() - 0.5) * 6, gy - gh * 0.5, gx + (rand() - 0.5) * 10, gy - gh);
    ctx.stroke();
  }

  // 5. FOREGROUND PRISTINE WHITE BIRD (Great Egret / Heron)
  // Soft shadow cast by the bird on the ground
  ctx.fillStyle = 'rgba(5, 12, 7, 0.55)';
  ctx.beginPath();
  ctx.ellipse(225, 492, 48, 10, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Bird Legs (Long, slender, dark slate/black with subtle highlights)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Back leg (slightly raised/bent)
  ctx.strokeStyle = '#181c1a';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(222, 378);
  ctx.lineTo(232, 432);
  ctx.lineTo(224, 484);
  ctx.stroke();
  // Toes back leg
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(224, 484); ctx.lineTo(242, 487);
  ctx.moveTo(224, 484); ctx.lineTo(238, 482);
  ctx.moveTo(224, 484); ctx.lineTo(212, 485);
  ctx.stroke();

  // Front leg
  ctx.strokeStyle = '#222826';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(205, 382);
  ctx.lineTo(210, 438);
  ctx.lineTo(202, 492);
  ctx.stroke();

  // Leg specular highlight
  ctx.strokeStyle = '#525e5a';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(206.5, 382);
  ctx.lineTo(211.5, 438);
  ctx.lineTo(203.5, 492);
  ctx.stroke();

  // Toes front leg
  ctx.strokeStyle = '#222826';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(202, 492); ctx.lineTo(224, 495);
  ctx.moveTo(202, 492); ctx.lineTo(219, 489);
  ctx.moveTo(202, 492); ctx.lineTo(189, 493);
  ctx.stroke();

  // Create offscreen canvas for the Bird Body to apply crisp dappled light & feather shading
  const birdCanvas = document.createElement('canvas');
  birdCanvas.width = 512;
  birdCanvas.height = 512;
  const bCtx = birdCanvas.getContext('2d');

  // Feathery tibia top (thigh plumes)
  bCtx.fillStyle = '#d8e4e2';
  bCtx.beginPath();
  bCtx.moveTo(196, 370);
  bCtx.quadraticCurveTo(205, 398, 214, 372);
  bCtx.fill();
  bCtx.beginPath();
  bCtx.moveTo(214, 368);
  bCtx.quadraticCurveTo(224, 394, 232, 370);
  bCtx.fill();

  // Main Bird Silhouette (Head, S-curved long neck, breast, back, tail)
  bCtx.save();
  bCtx.beginPath();
  // Crown of head
  bCtx.moveTo(278, 178);
  bCtx.bezierCurveTo(264, 174, 250, 179, 245, 190);
  // Graceful S-curve back of neck
  bCtx.bezierCurveTo(238, 206, 252, 235, 258, 258);
  bCtx.bezierCurveTo(265, 285, 252, 306, 232, 308);
  // Sweeping back & folded wing line
  bCtx.bezierCurveTo(192, 304, 148, 322, 114, 368);
  // Tail tip
  bCtx.lineTo(96, 396);
  bCtx.lineTo(122, 390);
  // Underside / belly
  bCtx.bezierCurveTo(155, 385, 195, 392, 232, 376);
  // Puffed chest / breast
  bCtx.bezierCurveTo(266, 362, 284, 336, 279, 304);
  // Front of S-curve neck
  bCtx.bezierCurveTo(276, 278, 256, 244, 260, 215);
  // Throat & chin
  bCtx.bezierCurveTo(263, 198, 275, 194, 283, 192);
  bCtx.closePath();

  // Base 3D shading gradient for smooth white plumage
  const plumageGrad = bCtx.createLinearGradient(260, 180, 170, 390);
  plumageGrad.addColorStop(0, '#ffffff');
  plumageGrad.addColorStop(0.45, '#f6f9f9');
  plumageGrad.addColorStop(0.78, '#dce6e8');
  plumageGrad.addColorStop(1, '#b8c8cc');
  bCtx.fillStyle = plumageGrad;
  bCtx.fill();

  // Clip to bird body for internal volumetric shading & dappled shadows
  bCtx.clip();

  // Soft cool ambient shadow along the underside of neck and belly
  const bellyShadow = bCtx.createRadialGradient(210, 385, 10, 210, 350, 95);
  bellyShadow.addColorStop(0, 'rgba(145, 170, 178, 0.75)');
  bellyShadow.addColorStop(0.6, 'rgba(175, 195, 202, 0.3)');
  bellyShadow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  bCtx.fillStyle = bellyShadow;
  bCtx.fillRect(90, 170, 220, 240);

  // Subtle green bounce-light from the forest floor onto the bird's lower belly
  const bounceLight = bCtx.createLinearGradient(0, 395, 0, 345);
  bounceLight.addColorStop(0, 'rgba(135, 165, 130, 0.45)');
  bounceLight.addColorStop(1, 'rgba(135, 165, 130, 0)');
  bCtx.fillStyle = bounceLight;
  bCtx.fillRect(100, 345, 180, 55);

  // Smooth layered wing feathers (scapulars & coverts) inside body
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 7; col++) {
      const fx = 222 - col * 14 - row * 5;
      const fy = 318 + row * 10 + col * 3.5;
      const fw = 22 + row * 3;
      const fh = 7.5;
      const rot = -0.32 - row * 0.04;

      bCtx.save();
      bCtx.translate(fx, fy);
      bCtx.rotate(rot);

      // Soft shadow beneath each feather overlap
      bCtx.fillStyle = 'rgba(155, 175, 185, 0.38)';
      bCtx.beginPath();
      bCtx.ellipse(0, 2, fw, fh, 0, 0, Math.PI * 2);
      bCtx.fill();

      // Pristine smooth feather surface
      const fGrad = bCtx.createLinearGradient(0, -fh, 0, fh);
      fGrad.addColorStop(0, '#ffffff');
      fGrad.addColorStop(0.7, '#f2f7f8');
      fGrad.addColorStop(1, '#dce7ea');
      bCtx.fillStyle = fGrad;
      bCtx.beginPath();
      bCtx.ellipse(0, 0, fw, fh, 0, 0, Math.PI * 2);
      bCtx.fill();

      // Delicate central feather rachis (shaft)
      bCtx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
      bCtx.lineWidth = 0.8;
      bCtx.beginPath();
      bCtx.moveTo(-fw * 0.8, 0);
      bCtx.lineTo(fw * 0.8, 0);
      bCtx.stroke();

      bCtx.restore();
    }
  }

  // Fine silky neck plumage texture
  bCtx.strokeStyle = 'rgba(200, 215, 222, 0.45)';
  bCtx.lineWidth = 1;
  for (let ny = 195; ny < 310; ny += 4) {
    const nx = 252 + Math.sin((ny - 195) * 0.05) * 10;
    bCtx.beginPath();
    bCtx.moveTo(nx - 6, ny);
    bCtx.quadraticCurveTo(nx, ny + 4, nx + 5, ny + 8);
    bCtx.stroke();
  }

  // Dappled Tree Shadows cast across the White Bird's plumage
  const birdShadows = [
    { x: 256, y: 235, rx: 18, ry: 9, rot: -0.25 },
    { x: 266, y: 282, rx: 22, ry: 11, rot: -0.15 },
    { x: 218, y: 325, rx: 28, ry: 13, rot: -0.3 },
    { x: 175, y: 342, rx: 25, ry: 12, rot: -0.2 },
    { x: 245, y: 348, rx: 20, ry: 10, rot: -0.1 }
  ];
  for (const s of birdShadows) {
    bCtx.save();
    bCtx.translate(s.x, s.y);
    bCtx.rotate(s.rot);
    const sg = bCtx.createRadialGradient(0, 0, 2, 0, 0, s.rx);
    sg.addColorStop(0, 'rgba(115, 142, 152, 0.48)');
    sg.addColorStop(0.65, 'rgba(135, 162, 172, 0.25)');
    sg.addColorStop(1, 'rgba(155, 180, 190, 0)');
    bCtx.fillStyle = sg;
    bCtx.scale(1, s.ry / s.rx);
    bCtx.beginPath();
    bCtx.arc(0, 0, s.rx, 0, Math.PI * 2);
    bCtx.fill();
    bCtx.restore();
  }

  // Brilliant sunlight rim-highlights along head, neck, and back
  bCtx.strokeStyle = '#ffffff';
  bCtx.lineWidth = 3.5;
  bCtx.beginPath();
  bCtx.moveTo(278, 178);
  bCtx.bezierCurveTo(264, 174, 250, 179, 245, 190);
  bCtx.bezierCurveTo(238, 206, 252, 235, 258, 258);
  bCtx.stroke();

  bCtx.beginPath();
  bCtx.moveTo(232, 308);
  bCtx.bezierCurveTo(195, 305, 155, 320, 125, 355);
  bCtx.stroke();

  bCtx.restore(); // End bird body clip

  // Elegant cascading Aigrette Plumes (Long breeding feathers draping off back and breast)
  for (let i = 0; i < 22; i++) {
    const startX = 195 - i * 3.8;
    const startY = 328 + i * 2.1;
    const endX = startX - 55 - rand() * 30;
    const endY = startY + 42 + rand() * 32;
    const ctrlX = (startX + endX) * 0.5 + 12;
    const ctrlY = startY + 8;

    // Subtle shadow plume
    bCtx.strokeStyle = 'rgba(180, 202, 208, 0.55)';
    bCtx.lineWidth = 1.6;
    bCtx.beginPath();
    bCtx.moveTo(startX, startY + 1.5);
    bCtx.quadraticCurveTo(ctrlX, ctrlY + 1.5, endX, endY + 1.5);
    bCtx.stroke();

    // Glowing white plume filament
    bCtx.strokeStyle = `rgba(255, 255, 255, ${0.75 + rand() * 0.25})`;
    bCtx.lineWidth = 1.2;
    bCtx.beginPath();
    bCtx.moveTo(startX, startY);
    bCtx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
    bCtx.stroke();

    // Fine barbules along the plume
    for (let t = 0.2; t < 0.95; t += 0.12) {
      const px = (1 - t) * (1 - t) * startX + 2 * (1 - t) * t * ctrlX + t * t * endX;
      const py = (1 - t) * (1 - t) * startY + 2 * (1 - t) * t * ctrlY + t * t * endY;
      bCtx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      bCtx.lineWidth = 0.6;
      bCtx.beginPath();
      bCtx.moveTo(px, py);
      bCtx.lineTo(px - 6, py + 9);
      bCtx.stroke();
    }
  }

  // Breast plumes (delicate wisps hanging from lower neck/chest)
  for (let i = 0; i < 10; i++) {
    const bx = 268 - i * 1.5;
    const by = 320 + i * 4;
    bCtx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    bCtx.lineWidth = 1.3;
    bCtx.beginPath();
    bCtx.moveTo(bx, by);
    bCtx.quadraticCurveTo(bx + 12, by + 18, bx + 4 + rand() * 8, by + 35 + rand() * 12);
    bCtx.stroke();
  }

  // Bird Beak, Lore, and Eye
  // Greenish-yellow lore (skin between beak and eye, classic Great Egret detail)
  bCtx.fillStyle = '#8fa85a';
  bCtx.beginPath();
  bCtx.moveTo(272, 181);
  bCtx.lineTo(283, 181);
  bCtx.lineTo(283, 191);
  bCtx.lineTo(271, 188);
  bCtx.closePath();
  bCtx.fill();

  // Long sharp dagger-like yellow-orange beak
  const beakGrad = bCtx.createLinearGradient(280, 181, 330, 192);
  beakGrad.addColorStop(0, '#f7b934');
  beakGrad.addColorStop(0.7, '#e5921c');
  beakGrad.addColorStop(1, '#593d16'); // Dark tip
  bCtx.fillStyle = beakGrad;
  bCtx.beginPath();
  bCtx.moveTo(280, 180);
  bCtx.lineTo(334, 189);
  bCtx.lineTo(280, 192);
  bCtx.closePath();
  bCtx.fill();

  // Beak culmen (top ridge highlight) and mouth line
  bCtx.strokeStyle = '#ffdf85';
  bCtx.lineWidth = 1;
  bCtx.beginPath();
  bCtx.moveTo(280, 180.5);
  bCtx.lineTo(332, 189);
  bCtx.stroke();

  bCtx.strokeStyle = '#7a4910';
  bCtx.lineWidth = 0.9;
  bCtx.beginPath();
  bCtx.moveTo(278, 186.5);
  bCtx.lineTo(333, 189.2);
  bCtx.stroke();

  // Bird Eye (Bright golden iris, sharp black pupil, crisp white catchlight)
  bCtx.fillStyle = '#222b18';
  bCtx.beginPath();
  bCtx.arc(272, 185, 3.6, 0, Math.PI * 2);
  bCtx.fill();

  bCtx.fillStyle = '#fce042';
  bCtx.beginPath();
  bCtx.arc(272, 185, 2.7, 0, Math.PI * 2);
  bCtx.fill();

  bCtx.fillStyle = '#080a08';
  bCtx.beginPath();
  bCtx.arc(272.2, 185, 1.4, 0, Math.PI * 2);
  bCtx.fill();

  bCtx.fillStyle = '#ffffff';
  bCtx.beginPath();
  bCtx.arc(271.2, 184, 0.8, 0, Math.PI * 2);
  bCtx.fill();

  // Draw the completed bird onto the main canvas
  ctx.drawImage(birdCanvas, 0, 0);

  // 6. FOREGROUND FRAMING (Out-of-focus leaves & grass in front)
  // Soft grass blades overlapping bird's feet
  for (let i = 0; i < 35; i++) {
    const gx = 165 + rand() * 100;
    const gy = 485 + rand() * 27;
    const gh = 12 + rand() * 18;
    ctx.strokeStyle = rand() > 0.65 ? '#7ca865' : '#182b1b';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + (rand() - 0.5) * 8, gy - gh * 0.5, gx + (rand() - 0.5) * 14, gy - gh);
    ctx.stroke();
  }

  // Dark foreground framing vignette leaves in top corners
  drawLeafCluster(20, 15, 55, 65, 12, 48);
  drawLeafCluster(495, 20, 60, 70, 12, 45);
}