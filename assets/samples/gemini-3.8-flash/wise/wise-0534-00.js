async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for reproducibility with natural variation
  let seed = 42891;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. SKY & SUNSET ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.55);
  skyGrad.addColorStop(0, '#2c3e6b');      // twilight blue top
  skyGrad.addColorStop(0.25, '#734b6d');   // mauve dusk
  skyGrad.addColorStop(0.5, '#c85a32');    // rich amber
  skyGrad.addColorStop(0.75, '#e68133');   // autumn warm orange
  skyGrad.addColorStop(0.9, '#f3af4a');    // golden glow
  skyGrad.addColorStop(1, '#fad380');      // bright haze horizon
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft low sun
  const sunX = width * 0.72;
  const sunY = height * 0.38;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 200);
  sunGlow.addColorStop(0, 'rgba(255, 245, 210, 0.95)');
  sunGlow.addColorStop(0.2, 'rgba(255, 210, 130, 0.6)');
  sunGlow.addColorStop(0.5, 'rgba(240, 140, 60, 0.25)');
  sunGlow.addColorStop(1, 'rgba(240, 120, 40, 0)');
  ctx.fillStyle = sunGlow;
  ctx.beginPath();
  ctx.arc(sunX, sunY, 200, 0, Math.PI * 2);
  ctx.fill();

  // Distant soft clouds
  for (let i = 0; i < 7; i++) {
    const cx = randRange(-50, width + 50);
    const cy = randRange(height * 0.1, height * 0.35);
    const cr = randRange(40, 110);
    const cloudGrad = ctx.createRadialGradient(cx, cy, 0, cx, cy, cr);
    cloudGrad.addColorStop(0, 'rgba(250, 190, 130, 0.45)');
    cloudGrad.addColorStop(0.6, 'rgba(180, 90, 80, 0.2)');
    cloudGrad.addColorStop(1, 'rgba(100, 50, 70, 0)');
    ctx.fillStyle = cloudGrad;
    ctx.save();
    ctx.scale(2.5, 0.6);
    ctx.beginPath();
    ctx.arc(cx / 2.5, cy / 0.6, cr, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- 2. DISTANT HILLS & AUTUMN WOODS ---
  // Far hill
  ctx.fillStyle = '#6a4b56';
  ctx.beginPath();
  ctx.moveTo(0, height * 0.46);
  ctx.bezierCurveTo(width * 0.3, height * 0.42, width * 0.6, height * 0.47, width, height * 0.43);
  ctx.lineTo(width, height * 0.55);
  ctx.lineTo(0, height * 0.55);
  ctx.fill();

  // Mid autumn tree line
  const treeColors = ['#8c2d19', '#b84a1b', '#c9681e', '#d9822b', '#7a421d', '#532b18'];
  for (let x = 0; x < width + 15; x += 6) {
    const h = randRange(15, 38);
    const yBase = height * 0.46 + Math.sin(x * 0.01) * 8;
    const treeGrad = ctx.createLinearGradient(x, yBase - h, x, yBase);
    const c = treeColors[Math.floor(rand() * treeColors.length)];
    treeGrad.addColorStop(0, c);
    treeGrad.addColorStop(1, '#4a2511');
    ctx.fillStyle = treeGrad;
    ctx.beginPath();
    ctx.ellipse(x, yBase - h * 0.6, randRange(6, 12), h * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Atmospheric haze over tree line
  const mistGrad = ctx.createLinearGradient(0, height * 0.42, 0, height * 0.52);
  mistGrad.addColorStop(0, 'rgba(250, 200, 140, 0)');
  mistGrad.addColorStop(0.6, 'rgba(245, 180, 120, 0.35)');
  mistGrad.addColorStop(1, 'rgba(220, 150, 90, 0.7)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, height * 0.41, width, height * 0.12);

  // Distant rustic fence line
  ctx.strokeStyle = 'rgba(70, 42, 28, 0.7)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(width * 0.15, height * 0.485);
  ctx.lineTo(width * 0.95, height * 0.475);
  ctx.stroke();
  for (let fx = width * 0.18; fx < width * 0.95; fx += 28) {
    ctx.beginPath();
    ctx.moveTo(fx, height * 0.47);
    ctx.lineTo(fx + randRange(-1, 1), height * 0.495);
    ctx.stroke();
  }

  // --- 3. GROUND / EARTH FIELD ---
  const groundGrad = ctx.createLinearGradient(0, height * 0.48, 0, height);
  groundGrad.addColorStop(0, '#734324');
  groundGrad.addColorStop(0.2, '#532e18');
  groundGrad.addColorStop(0.6, '#381c0e');
  groundGrad.addColorStop(1, '#231108');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, height * 0.48);
  ctx.bezierCurveTo(width * 0.4, height * 0.50, width * 0.7, height * 0.47, width, height * 0.49);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.fill();

  // Soil ridges / furrow texture
  for (let i = 0; i < 45; i++) {
    const gy = height * (0.49 + Math.pow(i / 45, 1.8) * 0.51);
    const thick = 1 + (gy - height * 0.48) * 0.04;
    ctx.strokeStyle = (i % 2 === 0) ? 'rgba(40, 20, 10, 0.6)' : 'rgba(140, 80, 40, 0.25)';
    ctx.lineWidth = thick;
    ctx.beginPath();
    ctx.moveTo(0, gy + randRange(-2, 2));
    ctx.bezierCurveTo(width * 0.3, gy + randRange(-5, 5), width * 0.7, gy + randRange(-5, 5), width, gy + randRange(-2, 2));
    ctx.stroke();
  }

  // Scattered straw / dry mulch bits across ground
  for (let s = 0; s < 450; s++) {
    const sx = randRange(0, width);
    const sy = height * randRange(0.5, 0.98);
    const sl = 4 + (sy / height) * 12;
    const sa = randRange(0, Math.PI * 2);
    ctx.strokeStyle = rand() > 0.3 ? 'rgba(215, 175, 95, 0.35)' : 'rgba(150, 90, 40, 0.4)';
    ctx.lineWidth = randRange(0.8, 1.6);
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.lineTo(sx + Math.cos(sa) * sl, sy + Math.sin(sa) * (sl * 0.4));
    ctx.stroke();
  }

  // --- 4. PROCEDURAL VINES & FOLIAGE ---
  function drawVine(x1, y1, x2, y2, cpx, cpy, w) {
    ctx.strokeStyle = '#434a22';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cpx, cpy, x2, y2);
    ctx.stroke();

    // Curly tendril
    ctx.strokeStyle = '#716e2d';
    ctx.lineWidth = Math.max(1, w * 0.4);
    ctx.beginPath();
    let tx = (x1 + x2) / 2;
    let ty = (y1 + y2) / 2;
    ctx.moveTo(tx, ty);
    for (let t = 0; t < 12; t++) {
      const r = t * 0.8;
      const a = t * 0.9;
      ctx.lineTo(tx + Math.cos(a) * r, ty + Math.sin(a) * r - t * 0.7);
    }
    ctx.stroke();
  }

  function drawLeaf(x, y, scale, angle, decayed = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale * 0.85);

    const baseCol = decayed ? '#8a6227' : '#3d5223';
    const edgeCol = decayed ? '#583812' : '#696c21';

    const leafGrad = ctx.createRadialGradient(0, 0, 5, 0, 0, 35);
    leafGrad.addColorStop(0, baseCol);
    leafGrad.addColorStop(0.7, edgeCol);
    leafGrad.addColorStop(1, '#2f3814');

    ctx.fillStyle = leafGrad;
    ctx.strokeStyle = '#22290d';
    ctx.lineWidth = 1.2;

    // Pumpkin leaf shape (lobed, rough pentagon/heart)
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-22, 10, -32, -15, -18, -28);
    ctx.bezierCurveTo(-14, -38, 0, -42, 0, -32);
    ctx.bezierCurveTo(0, -42, 14, -38, 18, -28);
    ctx.bezierCurveTo(32, -15, 22, 10, 0, 5);
    ctx.fill();
    ctx.stroke();

    // Veins
    ctx.strokeStyle = 'rgba(180, 190, 80, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(0, 5); ctx.lineTo(0, -30);
    ctx.moveTo(0, -5); ctx.lineTo(-16, -20);
    ctx.moveTo(0, -5); ctx.lineTo(16, -20);
    ctx.moveTo(0, 0); ctx.lineTo(-18, -5);
    ctx.moveTo(0, 0); ctx.lineTo(18, -5);
    ctx.stroke();

    ctx.restore();
  }

  // Draw background vines
  drawVine(50, 270, 220, 290, 130, 305, 3.5);
  drawVine(210, 290, 380, 285, 310, 270, 3);
  drawVine(100, 350, 310, 360, 200, 395, 4.5);
  drawVine(290, 370, 490, 390, 400, 350, 4);
  drawVine(20, 420, 260, 450, 140, 490, 6);

  // Background leaves
  for (let l = 0; l < 26; l++) {
    const lx = randRange(20, 490);
    const ly = randRange(height * 0.52, height * 0.95);
    const sc = 0.35 + (ly / height) * 0.7;
    drawLeaf(lx, ly, sc, randRange(-1.5, 1.5), rand() > 0.45);
  }

  // --- 5. DETAILED PUMPKIN GENERATOR ---
  function drawPumpkin(cx, cy, rx, ry, tilt = 0, pumpkinSeed = 1, options = {}) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    // Cast ground shadow
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(0, ry * 0.85, rx * 0.2, 0, ry * 0.85, rx * 1.35);
    shadowGrad.addColorStop(0, 'rgba(12, 5, 2, 0.85)');
    shadowGrad.addColorStop(0.5, 'rgba(18, 8, 3, 0.6)');
    shadowGrad.addColorStop(1, 'rgba(25, 12, 5, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.scale(1.3, 0.42);
    ctx.beginPath();
    ctx.arc(rx * 0.15, (ry * 0.85) / 0.42, rx * 1.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Rib configuration
    const ribCount = options.ribCount || 9;
    const ribs = [];
    // Order ribs from outer flanks toward center for realistic overlapping depth
    const order = [];
    for (let k = ribCount - 1; k >= 0; k--) {
      order.push(k);
    }
    // Sort so outside ribs draw first, center ribs draw last
    order.sort((a, b) => {
      const distA = Math.abs(a - (ribCount - 1) / 2);
      const distB = Math.abs(b - (ribCount - 1) / 2);
      return distB - distA;
    });

    const isPale = options.pale || false;
    const baseHue = isPale ? 38 : (options.hue || 26);
    const sat = isPale ? 65 : (options.sat || 88);

    // Light source angle relative to pumpkin center
    const lightAngle = Math.atan2(sunY - cy, sunX - cx);

    // Draw Ribs
    for (let idx = 0; idx < ribCount; idx++) {
      const i = order[idx];
      const norm = (i / (ribCount - 1)) * 2 - 1; // -1 to +1
      const ribCenterX = norm * rx * 0.85;
      const ribW = (rx / (ribCount * 0.48)) * (1.18 - Math.abs(norm) * 0.35);
      const ribH = ry * (0.94 + (1 - Math.abs(norm)) * 0.08);

      ctx.save();
      ctx.beginPath();
      // Rib teardrop-oval silhouette
      ctx.ellipse(ribCenterX, -ry * 0.04 + Math.abs(norm) * (ry * 0.08), ribW, ribH, norm * 0.12, 0, Math.PI * 2);

      // 3D Shading for individual rib segment
      const lightOffsetNorm = Math.cos(lightAngle);
      const ribSunLight = 0.5 + 0.5 * (Math.cos(norm * 1.6 - lightOffsetNorm * 0.6));
      const lightL = 22 + ribSunLight * 42;

      const grad = ctx.createRadialGradient(
        ribCenterX + (sunX > cx ? ribW * 0.35 : -ribW * 0.35),
        -ribH * 0.3,
        ribW * 0.1,
        ribCenterX,
        0,
        Math.max(ribW, ribH) * 1.1
      );

      // Color variation across surface
      const colBright = `hsl(${baseHue + norm * 2}, ${sat}%, ${Math.min(78, lightL + 18)}%)`;
      const colMid = `hsl(${baseHue}, ${sat}%, ${lightL}%)`;
      const colDark = `hsl(${baseHue - 6}, ${sat + 5}%, ${Math.max(12, lightL - 24)}%)`;
      const colCrevice = `hsl(${baseHue - 12}, 95%, 10%)`;

      grad.addColorStop(0, colBright);
      grad.addColorStop(0.35, colMid);
      grad.addColorStop(0.82, colDark);
      grad.addColorStop(1, colCrevice);

      ctx.fillStyle = grad;
      ctx.fill();

      // Ambient crevice shadow line
      ctx.strokeStyle = `rgba(45, 15, 3, ${0.45 + Math.abs(norm) * 0.25})`;
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Subtle surface speckling / vertical skin texture
      ctx.strokeStyle = `rgba(255, 230, 160, ${0.08 + ribSunLight * 0.1})`;
      ctx.lineWidth = 1;
      for (let s = -ribW * 0.5; s <= ribW * 0.5; s += 3.5) {
        ctx.beginPath();
        ctx.moveTo(ribCenterX + s, -ribH * 0.6);
        ctx.bezierCurveTo(
          ribCenterX + s * 1.1, 0,
          ribCenterX + s * 0.9, ribH * 0.5,
          ribCenterX + s * 0.7, ribH * 0.8
        );
        ctx.stroke();
      }

      ctx.restore();
    }

    // Top stem indentation rim shadow
    const indentGrad = ctx.createRadialGradient(0, -ry * 0.82, 2, 0, -ry * 0.8, rx * 0.35);
    indentGrad.addColorStop(0, 'rgba(25, 10, 3, 0.9)');
    indentGrad.addColorStop(0.7, 'rgba(40, 15, 5, 0.6)');
    indentGrad.addColorStop(1, 'rgba(50, 20, 5, 0)');
    ctx.fillStyle = indentGrad;
    ctx.beginPath();
    ctx.ellipse(0, -ry * 0.82, rx * 0.32, ry * 0.14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stem (peduncle) - gnarled, textured, woody
    const stemL = ry * 0.55;
    const stemW = rx * 0.16;
    const stemBend = options.stemBend || (cx > width * 0.5 ? -18 : 16);

    ctx.save();
    ctx.translate(0, -ry * 0.84);

    // Stem base flare
    ctx.fillStyle = '#3f4320';
    ctx.beginPath();
    ctx.moveTo(-stemW * 1.3, 2);
    ctx.lineTo(stemW * 1.3, 2);
    ctx.lineTo(stemW * 0.8, -stemL * 0.25);
    ctx.lineTo(-stemW * 0.8, -stemL * 0.25);
    ctx.closePath();
    ctx.fill();

    // Stem body with facets
    for (let f = 0; f < 5; f++) {
      const fx1 = (f / 5 - 0.5) * stemW * 1.5;
      const fx2 = (f / 5 - 0.5) * stemW * 0.9 + stemBend;
      const fLight = 0.25 + 0.6 * Math.max(0, (f - 1.5) / 3);
      ctx.fillStyle = `rgb(${Math.floor(65 * fLight + 30)}, ${Math.floor(75 * fLight + 32)}, ${Math.floor(40 * fLight + 18)})`;
      ctx.beginPath();
      ctx.moveTo(fx1, 0);
      ctx.quadraticCurveTo(fx1 * 0.6 + stemBend * 0.4, -stemL * 0.5, fx2, -stemL);
      ctx.lineTo(fx2 + stemW * 0.26, -stemL);
      ctx.quadraticCurveTo(fx1 * 0.6 + stemBend * 0.4 + stemW * 0.26, -stemL * 0.5, fx1 + stemW * 0.3, 0);
      ctx.closePath();
      ctx.fill();
    }

    // Stem cut end
    ctx.fillStyle = '#837b52';
    ctx.beginPath();
    ctx.ellipse(stemBend + stemW * 0.1, -stemL, stemW * 0.42, stemW * 0.22, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#413c23';
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.restore();

    // Ground bounce & warm rim highlights
    ctx.save();
    // Warm sunset rim lighting on sun-facing side
    const rimGrad = ctx.createLinearGradient(sunX > cx ? -rx : rx, 0, sunX > cx ? rx : -rx, 0);
    rimGrad.addColorStop(0, 'rgba(255, 230, 160, 0)');
    rimGrad.addColorStop(0.85, 'rgba(255, 210, 120, 0.25)');
    rimGrad.addColorStop(1, 'rgba(255, 240, 180, 0.7)');
    ctx.fillStyle = rimGrad;
    ctx.globalCompositeOperation = 'screen';
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.98, ry * 0.98, 0, 0, Math.PI * 2);
    ctx.fill();

    // Soft warm earth glow from bottom
    const earthGlow = ctx.createLinearGradient(0, ry * 0.9, 0, ry * 0.3);
    earthGlow.addColorStop(0, 'rgba(160, 80, 20, 0.45)');
    earthGlow.addColorStop(1, 'rgba(160, 80, 20, 0)');
    ctx.fillStyle = earthGlow;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 0.98, ry * 0.98, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  // --- 6. PLACE PUMPKINS IN PERSPECTIVE (Back to Front) ---
  // Distant tiny pumpkins
  const distantCoords = [
    { x: 120, y: 265, rx: 11, ry: 9, tilt: -0.1 },
    { x: 155, y: 260, rx: 8, ry: 7, tilt: 0.05 },
    { x: 260, y: 270, rx: 13, ry: 10, tilt: 0.12 },
    { x: 340, y: 262, rx: 10, ry: 8, tilt: -0.08 },
    { x: 420, y: 268, rx: 12, ry: 9, tilt: 0.04 },
    { x: 70,  y: 282, rx: 16, ry: 13, tilt: 0.15 },
    { x: 210, y: 285, rx: 18, ry: 14, tilt: -0.1 },
    { x: 380, y: 288, rx: 20, ry: 15, tilt: 0.06 },
    { x: 465, y: 280, rx: 15, ry: 12, tilt: -0.12 }
  ];
  for (const p of distantCoords) {
    drawPumpkin(p.x, p.y, p.rx, p.ry, p.tilt, 1, { ribCount: 7 });
  }

  // Mid-ground pumpkins
  drawPumpkin(315, 318, 32, 25, -0.08, 2, { ribCount: 8, hue: 28 });
  drawPumpkin(155, 332, 38, 30, 0.12, 3, { ribCount: 9, hue: 23 });
  drawPumpkin(435, 335, 36, 27, -0.05, 4, { ribCount: 9, hue: 32, pale: true }); // Heirloom pale/squash
  drawPumpkin(80,  365, 45, 34, -0.15, 5, { ribCount: 9, hue: 25 });
  drawPumpkin(250, 360, 48, 36, 0.06, 6, { ribCount: 10, hue: 24 });

  // Foreground foliage layer weaving among pumpkins
  for (let l = 0; l < 18; l++) {
    const lx = randRange(10, 500);
    const ly = randRange(height * 0.65, height * 0.96);
    drawLeaf(lx, ly, randRange(0.65, 1.15), randRange(-1.8, 1.8), rand() > 0.5);
  }

  // Large Prominent Foreground Pumpkins
  // Left giant pumpkin
  drawPumpkin(135, 435, 88, 66, -0.12, 7, {
    ribCount: 11,
    hue: 24,
    sat: 92,
    stemBend: -22
  });

  // Center-right majestic pumpkin (hero element)
  drawPumpkin(365, 415, 102, 78, 0.08, 8, {
    ribCount: 12,
    hue: 26,
    sat: 90,
    stemBend: 26
  });

  // Small squat pumpkin nested in foreground right
  drawPumpkin(460, 465, 52, 36, -0.18, 9, {
    ribCount: 9,
    hue: 21,
    sat: 95,
    stemBend: -12
  });

  // Small round pumpkin foreground left
  drawPumpkin(38, 470, 42, 35, 0.14, 10, {
    ribCount: 8,
    hue: 30,
    sat: 85,
    stemBend: 14
  });

  // Foreground vines and dry tendrils draping over pumpkins
  drawVine(105, 450, 260, 485, 180, 505, 5);
  drawVine(260, 485, 400, 460, 340, 500, 4.5);

  // Big detailed foreground leaves in extreme foreground
  drawLeaf(195, 465, 1.35, -0.4, false);
  drawLeaf(245, 490, 1.2, 0.7, true);
  drawLeaf(300, 470, 1.1, -0.8, false);
  drawLeaf(440, 495, 1.25, 0.35, true);

  // Fallen autumn maple/oak leaves scattered on pumpkins and ground
  function drawFallenLeaf(x, y, size, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -size);
    ctx.quadraticCurveTo(size * 0.7, -size * 0.4, size * 0.8, 0);
    ctx.quadraticCurveTo(size * 0.6, size * 0.6, 0, size);
    ctx.quadraticCurveTo(-size * 0.6, size * 0.6, -size * 0.8, 0);
    ctx.quadraticCurveTo(-size * 0.7, -size * 0.4, 0, -size);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60, 20, 5, 0.4)';
    ctx.lineWidth = 0.7;
    ctx.stroke();
    ctx.restore();
  }

  const autumnLeafCols = ['#c0392b', '#d35400', '#f39c12', '#962d00', '#e67e22', '#78281f'];
  const leafPlacements = [
    { x: 120, y: 395, s: 9, r: 0.6, c: 0 },
    { x: 330, y: 375, s: 11, r: -0.5, c: 1 },
    { x: 395, y: 445, s: 12, r: 1.2, c: 2 },
    { x: 170, y: 460, s: 14, r: -0.8, c: 3 },
    { x: 280, y: 440, s: 10, r: 0.3, c: 4 },
    { x: 75,  y: 445, s: 13, r: 2.1, c: 0 },
    { x: 480, y: 435, s: 10, r: -1.4, c: 5 },
    { x: 220, y: 505, s: 15, r: 0.9, c: 1 },
    { x: 360, y: 495, s: 13, r: -0.4, c: 2 }
  ];
  for (const lp of leafPlacements) {
    drawFallenLeaf(lp.x, lp.y, lp.s, lp.r, autumnLeafCols[lp.c]);
  }

  // --- 7. ATMOSPHERIC SUNBEAMS & GOLDEN DUST ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let r = 0; r < 5; r++) {
    const angle = 0.58 + r * 0.12;
    const beamGrad = ctx.createLinearGradient(
      sunX, sunY,
      sunX - Math.cos(angle) * 450,
      sunY + Math.sin(angle) * 450
    );
    beamGrad.addColorStop(0, 'rgba(255, 220, 150, 0.22)');
    beamGrad.addColorStop(0.5, 'rgba(245, 170, 80, 0.08)');
    beamGrad.addColorStop(1, 'rgba(230, 120, 40, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX - Math.cos(angle - 0.06) * 550, sunY + Math.sin(angle - 0.06) * 550);
    ctx.lineTo(sunX - Math.cos(angle + 0.06) * 550, sunY + Math.sin(angle + 0.06) * 550);
    ctx.closePath();
    ctx.fill();
  }

  // Floating golden dust motes in sunbeams
  for (let d = 0; d < 65; d++) {
    const dx = randRange(width * 0.1, width * 0.9);
    const dy = randRange(height * 0.3, height * 0.95);
    const dr = randRange(1, 2.8);
    const op = randRange(0.2, 0.65);
    ctx.fillStyle = `rgba(255, 235, 170, ${op})`;
    ctx.beginPath();
    ctx.arc(dx, dy, dr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 8. SUBTLE CINEMATIC VIGNETTE & WARM TONE CURVE ---
  const vignette = ctx.createRadialGradient(
    width * 0.5, height * 0.52, width * 0.35,
    width * 0.5, height * 0.52, width * 0.72
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.65, 'rgba(40, 15, 5, 0.18)');
  vignette.addColorStop(1, 'rgba(15, 5, 0, 0.58)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}