async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for deterministic procedural realism
  let seed = 73915;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // 1. SKY & ATMOSPHERE (Warm Mediterranean Golden Hour)
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 390);
  skyGrad.addColorStop(0.0, '#2a4b6c');
  skyGrad.addColorStop(0.35, '#59829e');
  skyGrad.addColorStop(0.68, '#b8a898');
  skyGrad.addColorStop(0.88, '#e8c492');
  skyGrad.addColorStop(1.0, '#fce0a2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 390);

  // Sun & Glow (Low on the left horizon)
  const sunX = 105, sunY = 305;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 260);
  sunGlow.addColorStop(0.0, 'rgba(255, 250, 225, 0.9)');
  sunGlow.addColorStop(0.15, 'rgba(255, 220, 145, 0.5)');
  sunGlow.addColorStop(0.5, 'rgba(245, 175, 100, 0.18)');
  sunGlow.addColorStop(1.0, 'rgba(245, 175, 100, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 400);

  // Soft Mediterranean Clouds
  for (let i = 0; i < 40; i++) {
    const cx = randRange(0, 512);
    const cy = randRange(40, 240);
    const rx = randRange(30, 110);
    const ry = randRange(4, 14);
    const grad = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx);
    const alpha = randRange(0.03, 0.09);
    grad.addColorStop(0, `rgba(255, 238, 205, ${alpha})`);
    grad.addColorStop(1, 'rgba(255, 238, 205, 0)');
    ctx.fillStyle = grad;
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 2. DISTANT AEGEAN SEA & PELOPONNESE HILLS
  // Distant mountain ridge
  ctx.beginPath();
  ctx.moveTo(0, 340);
  ctx.lineTo(0, 295);
  ctx.bezierCurveTo(60, 285, 120, 315, 200, 312);
  ctx.bezierCurveTo(280, 310, 350, 275, 430, 285);
  ctx.bezierCurveTo(470, 290, 495, 305, 512, 300);
  ctx.lineTo(512, 340);
  ctx.closePath();
  const distHillGrad = ctx.createLinearGradient(0, 275, 0, 340);
  distHillGrad.addColorStop(0, '#968789');
  distHillGrad.addColorStop(1, '#cfa98b');
  ctx.fillStyle = distHillGrad;
  ctx.fill();

  // Shimmering sea strip on the left
  const seaGrad = ctx.createLinearGradient(0, 318, 0, 342);
  seaGrad.addColorStop(0, '#6e8794');
  seaGrad.addColorStop(0.5, '#b8a898');
  seaGrad.addColorStop(1, '#8c9c9e');
  ctx.fillStyle = seaGrad;
  ctx.fillRect(0, 318, 240, 24);

  // Sun reflections on water
  ctx.fillStyle = 'rgba(255, 242, 195, 0.45)';
  for (let i = 0; i < 45; i++) {
    const wx = randRange(30, 180);
    const wy = randRange(319, 338);
    const ww = randRange(4, 22) * (1 - Math.abs(wx - sunX) / 150);
    if (ww > 0) ctx.fillRect(wx, wy, ww, 1);
  }

  // Mid-ground Hills & Cypresses
  ctx.beginPath();
  ctx.moveTo(0, 370);
  ctx.lineTo(0, 332);
  ctx.bezierCurveTo(90, 338, 170, 322, 260, 326);
  ctx.bezierCurveTo(360, 330, 430, 308, 512, 315);
  ctx.lineTo(512, 370);
  ctx.closePath();
  const midHillGrad = ctx.createLinearGradient(0, 308, 0, 365);
  midHillGrad.addColorStop(0, '#78755e');
  midHillGrad.addColorStop(1, '#585840');
  ctx.fillStyle = midHillGrad;
  ctx.fill();

  // Distant Greek Temple Ruins (Symbol of Wisdom / Athena) on right hill
  const tx = 445, ty = 313;
  ctx.fillStyle = '#8b8270';
  ctx.fillRect(tx - 16, ty, 32, 3); // Stylobate base
  ctx.fillRect(tx - 14, ty - 12, 2.5, 12);
  ctx.fillRect(tx - 7, ty - 12, 2.5, 12);
  ctx.fillRect(tx, ty - 12, 2.5, 12);
  ctx.fillRect(tx + 7, ty - 9, 2.5, 9); // Broken column
  // Architrave & pediment fragment
  ctx.beginPath();
  ctx.moveTo(tx - 16, ty - 12);
  ctx.lineTo(tx + 5, ty - 12);
  ctx.lineTo(tx - 5, ty - 17);
  ctx.closePath();
  ctx.fill();
  // Warm sunlight hitting left side of columns
  ctx.fillStyle = '#dfd0b2';
  ctx.fillRect(tx - 14, ty - 12, 0.8, 12);
  ctx.fillRect(tx - 7, ty - 12, 0.8, 12);
  ctx.fillRect(tx, ty - 12, 0.8, 12);

  // Distant Italian/Greek Cypress trees
  function drawCypress(x, y, h) {
    ctx.fillStyle = '#3c4633';
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.quadraticCurveTo(x + h * 0.16, y - h * 0.3, x + h * 0.08, y);
    ctx.lineTo(x - h * 0.08, y);
    ctx.quadraticCurveTo(x - h * 0.16, y - h * 0.3, x, y - h);
    ctx.fill();
  }
  drawCypress(385, 322, 18);
  drawCypress(393, 324, 14);
  drawCypress(482, 317, 16);
  drawCypress(42, 336, 15);
  drawCypress(50, 337, 19);

  // Distant Olive Groves on mid-hill
  for (let i = 0; i < 28; i++) {
    const gx = randRange(120, 370);
    const gy = randRange(328, 342);
    const r = randRange(4, 8);
    ctx.fillStyle = i % 2 === 0 ? '#5d6b4c' : '#738260';
    ctx.beginPath();
    ctx.arc(gx, gy, r, Math.PI, 0);
    ctx.fill();
  }

  // 3. AGRICULTURAL TERRACES & DRY-STONE WALLS (Xerolithia)
  function drawStoneWall(yStart, yEnd, xStart, xEnd, scale) {
    ctx.fillStyle = '#423b30';
    ctx.fillRect(xStart, yStart, xEnd - xStart, 18 * scale);
    let cx = xStart;
    while (cx < xEnd) {
      const w = randRange(8, 18) * scale;
      const h = randRange(5, 9) * scale;
      const sy = yStart + ( (cx - xStart) / (xEnd - xStart) ) * (yEnd - yStart);
      for (let row = 0; row < 2; row++) {
        const rx = cx + (row % 2) * 3 * scale;
        const ry = sy + row * h * 0.85;
        ctx.fillStyle = rand() > 0.4 ? '#9c9282' : '#7d7365';
        ctx.beginPath();
        ctx.roundRect(rx, ry, w * 0.9, h * 0.85, 2 * scale);
        ctx.fill();
        // Top highlight on stone
        ctx.fillStyle = 'rgba(235, 220, 195, 0.35)';
        ctx.fillRect(rx + 1, ry + 1, w * 0.7, 1.5 * scale);
      }
      cx += w * 0.92;
    }
  }

  // Mid-ground slope
  ctx.fillStyle = '#8b7352';
  ctx.beginPath();
  ctx.moveTo(0, 342);
  ctx.quadraticCurveTo(250, 332, 512, 346);
  ctx.lineTo(512, 410);
  ctx.lineTo(0, 410);
  ctx.fill();

  drawStoneWall(346, 355, 20, 490, 0.75);

  // Foreground Terra Rossa (Reddish-ochre Greek soil)
  const groundGrad = ctx.createLinearGradient(0, 360, 0, 512);
  groundGrad.addColorStop(0.0, '#9e7c56');
  groundGrad.addColorStop(0.3, '#83603e');
  groundGrad.addColorStop(0.7, '#5e432b');
  groundGrad.addColorStop(1.0, '#3a2819');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, 365);
  ctx.quadraticCurveTo(260, 352, 512, 372);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  drawStoneWall(382, 392, -10, 210, 1.15);
  drawStoneWall(376, 386, 340, 520, 1.05);

  // Soil texture, pebbles & dry grass tufts
  for (let i = 0; i < 900; i++) {
    const sx = randRange(0, 512);
    const sy = randRange(362, 512);
    const size = randRange(1, 3.5) * ((sy - 350) / 160);
    ctx.fillStyle = rand() > 0.5 ? 'rgba(220, 190, 145, 0.25)' : 'rgba(40, 25, 12, 0.35)';
    ctx.fillRect(sx, sy, size, size * 0.7);
  }

  // Cast shadow of the ancient olive tree across the ground (stretching right)
  const shadowGrad = ctx.createRadialGradient(270, 435, 20, 330, 445, 210);
  shadowGrad.addColorStop(0, 'rgba(32, 22, 12, 0.65)');
  shadowGrad.addColorStop(0.6, 'rgba(38, 26, 15, 0.42)');
  shadowGrad.addColorStop(1, 'rgba(38, 26, 15, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.save();
  ctx.translate(310, 440);
  ctx.scale(1.6, 0.32);
  ctx.beginPath();
  ctx.arc(0, 0, 150, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. ANCIENT GNARLED OLIVE TREE (Olea europaea)
  // Helper to draw twisted, textured bark strands along a cubic bezier
  function drawBarkStrand(x0, y0, cx1, cy1, cx2, cy2, x1, y1, w0, w1, twistFreq, lightnessOffset) {
    const steps = 55;
    for (let i = 0; i <= steps; i++) {
      const t = i / steps;
      const mt = 1 - t;
      const x = mt * mt * mt * x0 + 3 * mt * mt * t * cx1 + 3 * mt * t * t * cx2 + t * t * t * x1;
      const y = mt * mt * mt * y0 + 3 * mt * mt * t * cy1 + 3 * mt * t * t * cy2 + t * t * t * y1;
      const w = w0 * mt + w1 * t;
      const wobble = Math.sin(t * Math.PI * twistFreq) * (w * 0.18);

      // Bark cylinder shading (Sun from left: warm gold-grey -> olive-brown -> deep umber shadow)
      const grad = ctx.createLinearGradient(x + wobble - w, y, x + wobble + w, y);
      const l = lightnessOffset;
      grad.addColorStop(0.0, `rgb(${185 + l}, ${165 + l}, ${130 + l})`);
      grad.addColorStop(0.28, `rgb(${130 + l}, ${115 + l}, ${92 + l})`);
      grad.addColorStop(0.65, `rgb(${78 + l}, ${68 + l}, ${54 + l})`);
      grad.addColorStop(1.0, `rgb(${42 + l}, ${35 + l}, ${28 + l})`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x + wobble, y, w / 2, 0, Math.PI * 2);
      ctx.fill();

      // Deep bark crevices / knots
      if (i % 4 === 0 && w > 6) {
        ctx.strokeStyle = 'rgba(28, 22, 16, 0.55)';
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.arc(x + wobble + randRange(-w * 0.2, w * 0.2), y, w * 0.25, 0.2, 2.2);
        ctx.stroke();
      }
    }
  }

  // Back/Darker internal trunk structure & ancient hollow cavity
  drawBarkStrand(255, 435, 240, 380, 265, 320, 250, 260, 74, 48, 2, -25);

  // Dark hollow heartwood cavity (characteristic of 1000+ year old olive trees)
  ctx.fillStyle = '#1f1812';
  ctx.beginPath();
  ctx.ellipse(256, 375, 18, 42, -0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#120d09';
  ctx.beginPath();
  ctx.ellipse(258, 380, 11, 32, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Main gnarled sinewy root-columns and twisted trunk cords
  // Left sun-drenched root & trunk cord
  drawBarkStrand(195, 452, 215, 420, 222, 365, 234, 285, 28, 22, 3.5, 12);
  drawBarkStrand(218, 460, 228, 410, 232, 345, 245, 265, 36, 26, 4.0, 5);

  // Central bridging twist
  drawBarkStrand(245, 455, 242, 415, 268, 350, 252, 270, 30, 24, 3.0, -5);

  // Right shadowed heavy root & trunk cord
  drawBarkStrand(315, 450, 290, 415, 285, 355, 268, 275, 34, 25, 2.5, -15);
  drawBarkStrand(285, 464, 278, 410, 275, 340, 260, 268, 38, 26, 3.8, -8);

  // Fine gnarled burls and root toes gripping the rocky soil
  drawBarkStrand(175, 458, 190, 448, 202, 438, 212, 425, 14, 20, 2, 8);
  drawBarkStrand(332, 456, 315, 446, 302, 436, 292, 422, 12, 18, 2, -18);
  drawBarkStrand(258, 468, 255, 455, 250, 442, 246, 430, 16, 22, 1.5, -4);

  // Primary & Secondary Canopy Branches
  const branches = [
    // Leftmost lower limb
    [234, 285, 195, 260, 145, 245, 95, 225, 24, 8],
    [145, 245, 120, 220, 90, 195, 65, 185, 12, 4],
    [175, 252, 155, 225, 130, 195, 110, 165, 14, 5],
    // Left-center main limb
    [244, 272, 220, 230, 185, 190, 140, 145, 26, 7],
    [198, 205, 175, 170, 165, 135, 150, 108, 14, 5],
    [185, 190, 205, 160, 210, 130, 205, 102, 13, 4],
    // Center-right main limb
    [256, 268, 265, 220, 285, 175, 315, 130, 26, 7],
    [275, 195, 260, 160, 255, 130, 258, 98, 15, 5],
    [295, 160, 320, 140, 350, 125, 375, 112, 13, 4],
    // Rightmost sweeping limb
    [268, 278, 315, 255, 365, 235, 420, 210, 24, 7],
    [340, 245, 365, 215, 395, 185, 425, 165, 15, 5],
    [375, 230, 405, 225, 430, 225, 452, 220, 10, 4],
    [315, 255, 330, 220, 345, 185, 355, 155, 14, 5]
  ];

  for (const b of branches) {
    drawBarkStrand(b[0], b[1], b[2], b[3], b[4], b[5], b[6], b[7], b[8], b[9], 2.5, 0);
  }

  // 5. AMPHORA AT THE ROOTS (Symbol of Greek Agricultural History & Olive Oil)
  const ax = 192, ay = 446;
  // Amphora shadow
  ctx.fillStyle = 'rgba(25, 16, 10, 0.6)';
  ctx.beginPath();
  ctx.ellipse(ax + 8, ay + 14, 24, 7, 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.save();
  ctx.translate(ax, ay);
  ctx.rotate(-0.38); // Tilted, resting against the ancient root

  // Terracotta body gradient
  const terraGrad = ctx.createLinearGradient(-16, -10, 16, 10);
  terraGrad.addColorStop(0.0, '#e08b58');
  terraGrad.addColorStop(0.35, '#bc5d32');
  terraGrad.addColorStop(0.75, '#7c371b');
  terraGrad.addColorStop(1.0, '#4a1f0e');

  // Handles
  ctx.strokeStyle = '#a8512a';
  ctx.lineWidth = 3.2;
  ctx.beginPath();
  ctx.moveTo(-5, -24);
  ctx.bezierCurveTo(-18, -24, -19, -8, -11, -5);
  ctx.moveTo(5, -24);
  ctx.bezierCurveTo(18, -24, 19, -8, 11, -5);
  ctx.stroke();

  // Amphora Vessel Body
  ctx.fillStyle = terraGrad;
  ctx.beginPath();
  ctx.moveTo(-6, -28);
  ctx.lineTo(6, -28);
  ctx.bezierCurveTo(5, -20, 5, -16, 13, -8);
  ctx.bezierCurveTo(18, -1, 14, 14, 3, 24);
  ctx.lineTo(0, 27);
  ctx.lineTo(-3, 24);
  ctx.bezierCurveTo(-14, 14, -18, -1, -13, -8);
  ctx.bezierCurveTo(-5, -16, -5, -20, -6, -28);
  ctx.closePath();
  ctx.fill();

  // Classical Greek dark-figure band decoration on amphora belly
  ctx.strokeStyle = 'rgba(35, 18, 10, 0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(0, -4, 14.2, 0.35, Math.PI - 0.35);
  ctx.stroke();
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(0, -1, 13.8, 0.35, Math.PI - 0.35);
  ctx.stroke();

  // Lip / Rim
  ctx.fillStyle = '#d47c4a';
  ctx.beginPath();
  ctx.ellipse(0, -28, 7.5, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#2a1208';
  ctx.beginPath();
  ctx.ellipse(0, -28, 4.5, 1.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6. OLIVE CANOPY (Thousands of Lanceolate Leaves & Olives)
  // Canopy cluster centers defining the sweeping Mediterranean crown
  const clusters = [
    { x: 75, y: 205, rx: 45, ry: 28 },
    { x: 115, y: 175, rx: 55, ry: 34 },
    { x: 155, y: 135, rx: 62, ry: 38 },
    { x: 205, y: 115, rx: 68, ry: 40 },
    { x: 260, y: 110, rx: 72, ry: 42 },
    { x: 315, y: 122, rx: 68, ry: 38 },
    { x: 365, y: 138, rx: 60, ry: 35 },
    { x: 415, y: 175, rx: 55, ry: 32 },
    { x: 445, y: 212, rx: 42, ry: 25 },
    // Mid-crown volume fillers
    { x: 145, y: 205, rx: 55, ry: 30 },
    { x: 215, y: 165, rx: 65, ry: 35 },
    { x: 285, y: 165, rx: 65, ry: 35 },
    { x: 355, y: 195, rx: 58, ry: 32 },
    { x: 245, y: 205, rx: 52, ry: 28 }
  ];

  // Helper to draw a realistic lanceolate olive leaf
  function drawLeaf(x, y, length, width, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-length * 0.5, 0);
    ctx.quadraticCurveTo(0, -width, length * 0.5, 0);
    ctx.quadraticCurveTo(0, width, -length * 0.5, 0);
    ctx.fill();
    ctx.restore();
  }

  // Pass 1: Deep inner canopy shadow foliage
  const shadowColors = ['#263020', '#2f3b28', '#384530', '#1f271a'];
  for (let i = 0; i < 3200; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const lx = c.x + Math.cos(a) * d * c.rx;
    const ly = c.y + Math.sin(a) * d * c.ry + 6;
    const angle = randRange(-1.2, 1.2);
    const col = shadowColors[Math.floor(rand() * shadowColors.length)];
    drawLeaf(lx, ly, randRange(9, 14), randRange(2.2, 3.4), angle, col);
  }

  // Subtle peeking twigs inside the crown
  ctx.strokeStyle = '#4e4334';
  ctx.lineWidth = 1.6;
  for (let i = 0; i < 45; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const tx = c.x + randRange(-c.rx * 0.6, c.rx * 0.6);
    const ty = c.y + randRange(-c.ry * 0.4, c.ry * 0.7);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx + randRange(-18, 18), ty - randRange(8, 20));
    ctx.stroke();
  }

  // Pass 2: Mid-tone olive green & characteristic sage-grey foliage
  const midColors = ['#4b5d3f', '#5a6e4c', '#687d59', '#758967', '#526348'];
  for (let i = 0; i < 4200; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2;
    const d = Math.sqrt(rand());
    const lx = c.x + Math.cos(a) * d * c.rx;
    const ly = c.y + Math.sin(a) * d * c.ry;
    const angle = Math.atan2(ly - (c.y + 10), lx - c.x) + randRange(-0.8, 0.8);
    const col = midColors[Math.floor(rand() * midColors.length)];
    drawLeaf(lx, ly, randRange(8, 13), randRange(2.0, 3.0), angle, col);
  }

  // Pass 3: Silvery-green undersides (lepidote scales catching the breeze) & sun-kissed left/top edges
  const silverColors = ['#8fa382', '#a3b897', '#b8cca9', '#c7d9b7'];
  const goldLeafColors = ['#b5bd78', '#cfd18a', '#e3de9b'];

  for (let i = 0; i < 2800; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const a = rand() * Math.PI * 2;
    const d = Math.pow(rand(), 0.7); // Bias slightly toward outer edges of clusters
    const lx = c.x + Math.cos(a) * d * c.rx;
    const ly = c.y + Math.sin(a) * d * c.ry - 3;

    // More golden-lit leaves on the sunward (left & lower-left) side
    const isSunward = (lx < 240 && rand() > 0.45) || (ly < 130 && rand() > 0.6);
    const palette = isSunward ? goldLeafColors : silverColors;
    const col = palette[Math.floor(rand() * palette.length)];
    const angle = Math.atan2(ly - c.y, lx - c.x) + randRange(-0.6, 0.6);
    drawLeaf(lx, ly, randRange(7.5, 12), randRange(1.8, 2.7), angle, col);
  }

  // Pass 4: Ripening Olives (Green and dark violet-black drupes hanging in small clusters)
  for (let i = 0; i < 160; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const ox = c.x + randRange(-c.rx * 0.75, c.rx * 0.75);
    const oy = c.y + randRange(-c.ry * 0.5, c.ry * 0.85);
    const isDarkRipe = rand() > 0.55;

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(randRange(-0.3, 0.3));
    ctx.fillStyle = isDarkRipe ? '#2b1d2e' : '#6e7f42';
    ctx.beginPath();
    ctx.ellipse(0, 0, 2.3, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Specular highlight on each olive
    ctx.fillStyle = isDarkRipe ? 'rgba(185, 165, 200, 0.55)' : 'rgba(225, 240, 170, 0.65)';
    ctx.beginPath();
    ctx.arc(-0.7, -1.0, 0.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // 7. WHITE DOVES (Symbol of Peace)
  // Dove 1: Perched gracefully on a sun-dappled left branch, holding a tiny olive twig
  function drawPerchedDove(x, y) {
    ctx.save();
    ctx.translate(x, y);
    // Soft shadow under dove
    ctx.fillStyle = 'rgba(30, 25, 18, 0.4)';
    ctx.beginPath();
    ctx.ellipse(0, 7, 7, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tail feathers
    ctx.fillStyle = '#d9d4c7';
    ctx.beginPath();
    ctx.moveTo(-5, 2);
    ctx.lineTo(-17, 9);
    ctx.lineTo(-14, 11);
    ctx.lineTo(-3, 5);
    ctx.fill();

    // Body
    const bodyGrad = ctx.createLinearGradient(-8, -6, 6, 8);
    bodyGrad.addColorStop(0, '#fffdf7');
    bodyGrad.addColorStop(0.6, '#f0eadc');
    bodyGrad.addColorStop(1, '#c7bfb0');
    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 9, 5.5, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Folded Wing
    ctx.fillStyle = '#e6dfd1';
    ctx.beginPath();
    ctx.ellipse(-1, 0, 7, 3.5, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Breast & Head
    ctx.fillStyle = '#fffcf5';
    ctx.beginPath();
    ctx.arc(6, -5, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Beak & tiny olive sprig
    ctx.fillStyle = '#d99b52';
    ctx.beginPath();
    ctx.moveTo(9.5, -6);
    ctx.lineTo(13, -5);
    ctx.lineTo(9.5, -4);
    ctx.fill();

    // Eye
    ctx.fillStyle = '#241c18';
    ctx.beginPath();
    ctx.arc(7.5, -5.8, 0.9, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawPerchedDove(148, 238);

  // Dove 2: In flight on the upper left, approaching the olive crown with wings raised
  function drawFlyingDove(x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.12);

    // Far wing (backlit)
    ctx.fillStyle = '#e6dec8';
    ctx.beginPath();
    ctx.moveTo(2, -2);
    ctx.bezierCurveTo(-4, -18, -16, -22, -22, -14);
    ctx.bezierCurveTo(-16, -8, -8, -4, 2, -2);
    ctx.fill();

    // Fan tail
    ctx.fillStyle = '#ece5d5';
    ctx.beginPath();
    ctx.moveTo(-8, 2);
    ctx.lineTo(-21, -2);
    ctx.lineTo(-22, 6);
    ctx.closePath();
    ctx.fill();

    // Body
    ctx.fillStyle = '#fffdf8';
    ctx.beginPath();
    ctx.ellipse(0, 1, 10, 4.2, -0.15, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.beginPath();
    ctx.arc(9.5, -1.5, 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Near wing (sunlit white)
    const wingGrad = ctx.createLinearGradient(0, -20, 0, 2);
    wingGrad.addColorStop(0, '#ffffff');
    wingGrad.addColorStop(1, '#dcd4c0');
    ctx.fillStyle = wingGrad;
    ctx.beginPath();
    ctx.moveTo(4, -1);
    ctx.bezierCurveTo(2, -16, -8, -24, -15, -19);
    ctx.bezierCurveTo(-11, -10, -4, -3, 4, -1);
    ctx.fill();

    // Beak carrying a small olive twig of peace
    ctx.fillStyle = '#d99b52';
    ctx.beginPath();
    ctx.moveTo(12.5, -2);
    ctx.lineTo(15.5, -1.2);
    ctx.lineTo(12.5, -0.5);
    ctx.fill();

    // Tiny olive sprig in beak
    ctx.strokeStyle = '#5c6e46';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(11, 2);
    ctx.quadraticCurveTo(15, -1, 19, -4);
    ctx.stroke();
    drawLeaf(17, -3, 5, 1.4, -0.4, '#8fa677');
    drawLeaf(14, 0, 4.5, 1.3, 0.6, '#768c5e');

    ctx.restore();
  }
  drawFlyingDove(68, 132);

  // 8. FOREGROUND WILDFLOWERS, CHAMOMILE & FALLEN OLIVES
  // Sparse Mediterranean herbs, red poppies, and golden grasses around the base
  for (let i = 0; i < 140; i++) {
    const gx = randRange(15, 495);
    const gy = randRange(415, 505);
    // Avoid drawing inside the trunk base
    if (gx > 185 && gx < 325 && gy < 465) continue;

    // Dry golden grass blades
    ctx.strokeStyle = rand() > 0.5 ? 'rgba(185, 155, 95, 0.55)' : 'rgba(110, 115, 68, 0.55)';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + randRange(-6, 6), gy - randRange(6, 14), gx + randRange(-10, 10), gy - randRange(10, 20));
    ctx.stroke();

    // Occasional Greek chamomile or wild red poppy
    if (i % 9 === 0) {
      const isPoppy = rand() > 0.65;
      if (isPoppy) {
        ctx.fillStyle = '#c83e2b';
        ctx.beginPath();
        ctx.arc(gx, gy - 12, 2.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#241814';
        ctx.beginPath();
        ctx.arc(gx, gy - 12, 0.9, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Chamomile
        ctx.fillStyle = '#f5f0e1';
        ctx.beginPath();
        ctx.arc(gx, gy - 10, 2.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#deb041';
        ctx.beginPath();
        ctx.arc(gx, gy - 10, 1.0, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // 9. ATMOSPHERIC CREPUSCULAR SUN RAYS & GOLDEN POLLEN MOTES
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Soft volumetric light beams filtering through the olive branches
  const rayAngles = [
    [105, 305, 220, 80, 265, 80],
    [105, 305, 310, 110, 360, 130],
    [105, 305, 390, 190, 440, 235],
    [105, 305, 480, 380, 512, 450]
  ];
  for (const r of rayAngles) {
    const rayGrad = ctx.createLinearGradient(r[0], r[1], (r[2] + r[4]) / 2, (r[3] + r[5]) / 2);
    rayGrad.addColorStop(0, 'rgba(255, 230, 165, 0.10)');
    rayGrad.addColorStop(0.6, 'rgba(255, 220, 145, 0.05)');
    rayGrad.addColorStop(1, 'rgba(255, 220, 145, 0)');
    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(r[0], r[1]);
    ctx.lineTo(r[2], r[3]);
    ctx.lineTo(r[4], r[5]);
    ctx.closePath();
    ctx.fill();
  }

  // Floating golden dust / olive pollen motes in the warm evening air
  for (let i = 0; i < 65; i++) {
    const mx = randRange(40, 460);
    const my = randRange(120, 460);
    const mr = randRange(0.7, 2.0);
    const alpha = randRange(0.15, 0.45);
    ctx.fillStyle = `rgba(255, 240, 185, ${alpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle warm vignette to unify the classical painting feel
  const vigGrad = ctx.createRadialGradient(256, 256, 190, 256, 256, 365);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(1, 'rgba(28, 18, 10, 0.28)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
}