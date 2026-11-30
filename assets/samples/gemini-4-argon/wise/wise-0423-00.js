async function render(stage) {
  // Set up container and canvas
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#1a3818';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for consistent, rich composition
  let seed = 42917;
  function rand(min = 0, max = 1) {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return min + (seed / 4294967296) * (max - min);
  }
  function randInt(min, max) {
    return Math.floor(rand(min, max + 1));
  }
  function randChoice(arr) {
    return arr[Math.floor(rand(0, arr.length))];
  }

  // --- 1. SKY & SUNLIGHT BACKGROUND ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 512);
  skyGrad.addColorStop(0, '#c6f0ea');
  skyGrad.addColorStop(0.35, '#8dd4b6');
  skyGrad.addColorStop(0.7, '#346e3f');
  skyGrad.addColorStop(1, '#0d2614');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Sun flare in top left
  const sunGrad = ctx.createRadialGradient(70, 50, 10, 70, 50, 380);
  sunGrad.addColorStop(0, 'rgba(255, 253, 225, 0.95)');
  sunGrad.addColorStop(0.25, 'rgba(255, 240, 170, 0.5)');
  sunGrad.addColorStop(0.6, 'rgba(200, 230, 140, 0.15)');
  sunGrad.addColorStop(1, 'rgba(255, 255, 200, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 512);

  // --- 2. DISTANT BOKEH (Soft out-of-focus background foliage & blooms) ---
  function drawBokeh(count, minY, maxY, minR, maxR, colors, alphaMult = 1) {
    for (let i = 0; i < count; i++) {
      const x = rand(-30, 542);
      const y = rand(minY, maxY);
      const r = rand(minR, maxR);
      const col = randChoice(colors);
      
      const grad = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
      grad.addColorStop(0, `rgba(${col}, ${rand(0.15, 0.35) * alphaMult})`);
      grad.addColorStop(0.75, `rgba(${col}, ${rand(0.2, 0.4) * alphaMult})`);
      grad.addColorStop(0.92, `rgba(${col}, ${rand(0.08, 0.15) * alphaMult})`);
      grad.addColorStop(1, `rgba(${col}, 0)`);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Deep foliage bokeh
  drawBokeh(140, 0, 512, 25, 75, [
    '30, 75, 40', '45, 95, 45', '70, 130, 55', '110, 165, 70', '20, 55, 30'
  ]);
  // Distant sunlit leaf highlights & blurred flowers
  drawBokeh(85, 40, 480, 12, 40, [
    '190, 230, 110', '245, 240, 140', '255, 175, 200', '205, 160, 245', '255, 205, 135'
  ], 0.9);

  // --- 3. SUNBEAMS ---
  ctx.save();
  ctx.globalCompositeOperation = 'overlay';
  for (let i = 0; i < 9; i++) {
    const angle = rand(0.35, 1.05);
    const width = rand(25, 75);
    ctx.save();
    ctx.translate(70, 50);
    ctx.rotate(angle);
    const beamGrad = ctx.createLinearGradient(0, -width / 2, 650, width / 2);
    beamGrad.addColorStop(0, 'rgba(255, 252, 215, 0.22)');
    beamGrad.addColorStop(0.6, 'rgba(255, 250, 200, 0.06)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 220, 0)');
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(0, -width * 0.2);
    ctx.lineTo(750, -width * 1.5);
    ctx.lineTo(750, width * 1.5);
    ctx.lineTo(0, width * 0.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // --- 4. PLANT & FLOWER DRAWING HELPERS ---
  function drawLeaf(x, y, angle, length, width, color1, color2, shadow = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    if (shadow) {
      ctx.shadowColor = 'rgba(5, 20, 8, 0.4)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
    }

    const grad = ctx.createLinearGradient(0, -width / 2, length, width / 2);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(length * 0.3, -width, length * 0.75, -width * 0.6, length, 0);
    ctx.bezierCurveTo(length * 0.75, width * 0.6, length * 0.3, width, 0, 0);
    ctx.fill();

    // Central vein
    ctx.strokeStyle = 'rgba(220, 250, 170, 0.35)';
    ctx.lineWidth = Math.max(0.6, width * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(length * 0.5, -width * 0.05, length * 0.92, 0);
    ctx.stroke();

    ctx.restore();
  }

  function drawStem(x0, y0, x1, y1, cpX, cpY, thickness, color1, color2) {
    ctx.save();
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);
    ctx.strokeStyle = grad;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(cpX, cpY, x1, y1);
    ctx.stroke();
    ctx.restore();
  }

  // Type A: Lavender / Salvia Spikes
  function drawLavender(x, y, scale, tilt, hueShift = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Stem
    ctx.strokeStyle = '#48753e';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 140);
    ctx.quadraticCurveTo(4, 60, 0, -25);
    ctx.stroke();

    // Whorls of florets from bottom to top
    for (let py = 65; py > -30; py -= 6.5) {
      const progress = (py + 30) / 95; // 0 at top, 1 at bottom
      const spread = 4 + Math.sin(progress * Math.PI) * 10;
      const count = Math.floor(2 + progress * 4);

      for (let i = 0; i < count; i++) {
        const ox = (rand() - 0.5) * spread * 1.4;
        const oy = py + (rand() - 0.5) * 4;
        const ang = (ox / spread) * 0.7 + (rand() - 0.5) * 0.3;
        const pLen = 5 + progress * 6;
        const pWid = 2.8 + progress * 2.2;

        ctx.save();
        ctx.translate(ox, oy);
        ctx.rotate(ang);

        const l = randInt(52, 78);
        const h = 262 + hueShift + randInt(-10, 10);
        const grad = ctx.createRadialGradient(0, -pLen * 0.3, 1, 0, 0, pLen);
        grad.addColorStop(0, `hsl(${h}, 85%, ${Math.min(94, l + 18)}%)`);
        grad.addColorStop(1, `hsl(${h}, 70%, ${l - 12}%)`);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.ellipse(0, 0, pWid, pLen, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Type B: Echinacea / Coneflower & Daisy
  function drawConeflower(x, y, radius, palette, tilt = 0, droop = 0.25) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    const numPetals = randInt(17, 24);
    ctx.shadowColor = 'rgba(10, 20, 10, 0.35)';
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 3;

    // Back layer of petals
    for (let layer = 0; layer < 2; layer++) {
      for (let i = 0; i < numPetals; i++) {
        const baseAngle = (i / numPetals) * Math.PI * 2 + layer * 0.15;
        const a = baseAngle + rand(-0.05, 0.05);
        // Perspective compression + droop
        const px = Math.cos(a);
        const py = Math.sin(a) * 0.72 + droop;
        const drawAng = Math.atan2(py, px);
        const pLen = radius * (0.78 + 0.22 * Math.abs( Math.cos(a) )) * rand(0.92, 1.08);
        const pWid = radius * rand(0.14, 0.19);

        ctx.save();
        ctx.rotate(drawAng);

        const grad = ctx.createLinearGradient(radius * 0.15, 0, pLen, 0);
        grad.addColorStop(0, layer === 0 ? palette.dark : palette.mid);
        grad.addColorStop(0.55, layer === 0 ? palette.mid : palette.light);
        grad.addColorStop(1, palette.tip);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(radius * 0.12, 0);
        ctx.bezierCurveTo(pLen * 0.35, -pWid, pLen * 0.85, -pWid * 0.8, pLen, -pWid * 0.15);
        ctx.lineTo(pLen * 0.97, 0);
        ctx.lineTo(pLen, pWid * 0.15);
        ctx.bezierCurveTo(pLen * 0.85, pWid * 0.8, pLen * 0.35, pWid, radius * 0.12, 0);
        ctx.fill();

        // Subtle petal crease
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(radius * 0.2, 0);
        ctx.lineTo(pLen * 0.85, 0);
        ctx.stroke();

        ctx.restore();
      }
    }

    // Prominent textured central cone
    const coneW = radius * 0.34;
    const coneH = radius * 0.28;
    const coneGrad = ctx.createRadialGradient(-coneW * 0.25, -coneH * 0.35, 1, 0, 0, coneW * 1.1);
    coneGrad.addColorStop(0, palette.coneTop);
    coneGrad.addColorStop(0.6, palette.coneMid);
    coneGrad.addColorStop(1, palette.coneBase);

    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.ellipse(0, -coneH * 0.12, coneW, coneH, 0, 0, Math.PI * 2);
    ctx.fill();

    // Spiky florets & golden pollen on the cone
    ctx.shadowColor = 'transparent';
    const dotCount = Math.floor(radius * 2.2);
    for (let i = 0; i < dotCount; i++) {
      const r = Math.sqrt(rand()) * coneW * 0.92;
      const th = rand(0, Math.PI * 2);
      const dx = Math.cos(th) * r;
      const dy = Math.sin(th) * r * (coneH / coneW) - coneH * 0.12;
      ctx.fillStyle = dy < -coneH * 0.15 ? '#ffdf4d' : (rand() > 0.4 ? '#d95b16' : '#591c08');
      ctx.beginPath();
      ctx.arc(dx, dy, rand(0.8, 1.7), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Type C: Lush Cup-ShapedCosmos / Garden Rose
  function drawCosmos(x, y, radius, palette, tilt = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    ctx.shadowColor = 'rgba(15, 25, 15, 0.3)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;

    const petals = 8;
    for (let layer = 0; layer < 2; layer++) {
      const rScale = layer === 0 ? 1 : 0.78;
      for (let i = 0; i < petals; i++) {
        const a = (i / petals) * Math.PI * 2 + layer * 0.4 + rand(-0.08, 0.08);
        const pLen = radius * rScale * rand(0.92, 1.05);
        const pWid = radius * rScale * 0.52;

        ctx.save();
        ctx.rotate(a);

        const grad = ctx.createRadialGradient(pLen * 0.2, 0, 2, pLen * 0.5, 0, pLen * 0.9);
        grad.addColorStop(0, palette.base);
        grad.addColorStop(0.5, palette.mid);
        grad.addColorStop(1, palette.edge);

        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(pLen * 0.3, -pWid * 0.9, pLen * 0.85, -pWid * 1.1, pLen, -pWid * 0.35);
        // Frilled edge
        ctx.quadraticCurveTo(pLen * 0.95, -pWid * 0.15, pLen * 1.03, 0);
        ctx.quadraticCurveTo(pLen * 0.95, pWid * 0.15, pLen, pWid * 0.35);
        ctx.bezierCurveTo(pLen * 0.85, pWid * 1.1, pLen * 0.3, pWid * 0.9, 0, 0);
        ctx.fill();

        // Delicate translucent veins
        ctx.strokeStyle = palette.vein;
        ctx.lineWidth = 0.6;
        for (let v = -2; v <= 2; v++) {
          ctx.beginPath();
          ctx.moveTo(pLen * 0.15, 0);
          ctx.quadraticCurveTo(pLen * 0.55, v * pWid * 0.14, pLen * 0.9, v * pWid * 0.22);
          ctx.stroke();
        }
        ctx.restore();
      }
    }

    // Glowing yellow stamen cluster
    ctx.shadowColor = 'transparent';
    const centerR = radius * 0.22;
    const cGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, centerR);
    cGrad.addColorStop(0, '#a85808');
    cGrad.addColorStop(0.7, '#fcb814');
    cGrad.addColorStop(1, '#fff380');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.arc(0, 0, centerR, 0, Math.PI * 2);
    ctx.fill();

    for (let i = 0; i < 24; i++) {
      const a = rand(0, Math.PI * 2);
      const d = rand(centerR * 0.5, centerR * 1.35);
      ctx.fillStyle = rand() > 0.3 ? '#fff799' : '#f2910a';
      ctx.beginPath();
      ctx.arc(Math.cos(a) * d, Math.sin(a) * d, rand(0.9, 1.8), 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  //Flower Palettes
  const palettes = {
    echinaceaPink: {
      dark: '#9e1952', mid: '#e04380', light: '#fa87b4', tip: '#ffc4dc',
      coneTop: '#f59314', coneMid: '#b83c0c', coneBase: '#471205'
    },
    echinaceaCoral: {
      dark: '#b8291d', mid: '#f25c3a', light: '#ff966b', tip: '#ffcab0',
      coneTop: '#ffd026', coneMid: '#b5450b', coneBase: '#4d1805'
    },
    sunnyDaisy: {
      dark: '#d47f00', mid: '#f7b519', light: '#ffdf4d', tip: '#fff6b3',
      coneTop: '#783a08', coneMid: '#4f2204', coneBase: '#2b1001'
    },
    whiteDaisy: {
      dark: '#b8c9bf', mid: '#eef7f2', light: '#ffffff', tip: '#ffffff',
      coneTop: '#ffd924', coneMid: '#d98a0b', coneBase: '#6e3b03'
    },
    cosmosMagenta: {
      base: '#6b093d', mid: '#d1267a', edge: '#ff85c0', vein: 'rgba(255, 220, 240, 0.28)'
    },
    cosmosBlush: {
      base: '#b5386a', mid: '#fca4c7', edge: '#fff0f6', vein: 'rgba(185, 50, 105, 0.2)'
    },
    cosmosSunset: {
      base: '#a31c2e', mid: '#fa6b43', edge: '#ffca7a', vein: 'rgba(255, 245, 190, 0.3)'
    }
  };

  // --- 5. BUILD GARDEN LAYERS (BACK TO FRONT) ---

  // Layer 1: Mid-ground foliage bush & tall lavender spikes
  for (let i = 0; i < 65; i++) {
    const lx = rand(-20, 532);
    const ly = rand(210, 520);
    const ang = rand(-Math.PI * 0.85, -Math.PI * 0.15);
    const len = rand(35, 80);
    const wid = len * rand(0.28, 0.45);
    const c1 = randChoice(['#15381e', '#1e4a24', '#295e2a']);
    const c2 = randChoice(['#427d36', '#5c9c43', '#75b851']);
    drawLeaf(lx, ly, ang, len, wid, c1, c2);
  }

  for (let i = 0; i < 18; i++) {
    const lx = rand(15, 495);
    const ly = rand(150, 340);
    const sc = rand(0.65, 1.15);
    const tilt = rand(-0.32, 0.32);
    drawLavender(lx, ly, sc, tilt, randInt(-18, 18));
  }

  // Layer 2: Mid-ground Stems & Flowers
  const midFlowers = [
    { x: 65, y: 270, r: 30, type: 'cosmos', pal: palettes.cosmosBlush, tilt: -0.2 },
    { x: 145, y: 225, r: 26, type: 'cone', pal: palettes.sunnyDaisy, tilt: 0.15, droop: 0.15 },
    { x: 240, y: 260, r: 32, type: 'cosmos', pal: palettes.cosmosMagenta, tilt: 0.08 },
    { x: 335, y: 215, r: 28, type: 'cone', pal: palettes.whiteDaisy, tilt: -0.18, droop: 0.12 },
    { x: 425, y: 245, r: 34, type: 'cone', pal: palettes.echinaceaPink, tilt: 0.22, droop: 0.22 },
    { x: 480, y: 295, r: 28, type: 'cosmos', pal: palettes.cosmosSunset, tilt: -0.25 },
    { x: 190, y: 310, r: 35, type: 'cone', pal: palettes.echinaceaCoral, tilt: -0.12, droop: 0.25 },
    { x: 380, y: 300, r: 32, type: 'cosmos', pal: palettes.cosmosBlush, tilt: 0.15 },
    { x: 95, y: 345, r: 36, type: 'cone', pal: palettes.sunnyDaisy, tilt: 0.2, droop: 0.18 }
  ];

  midFlowers.forEach(f => {
    const baseX = f.x + rand(-35, 35);
    drawStem(baseX, 520, f.x, f.y, (baseX + f.x) / 2 + rand(-25, 25), (520 + f.y) / 2, f.r * 0.11, '#1b421e', '#588f41');
    // Stem leaves
    drawLeaf(f.x - 5, f.y + 45, rand(-2.7, -2.1), f.r * 1.2, f.r * 0.42, '#255225', '#68a649');
    drawLeaf(f.x + 5, f.y + 65, rand(-1.0, -0.4), f.r * 1.3, f.r * 0.45, '#255225', '#78b853');

    if (f.type === 'cone') {
      drawConeflower(f.x, f.y, f.r, f.pal, f.tilt, f.droop);
    } else {
      drawCosmos(f.x, f.y, f.r, f.pal, f.tilt);
    }
  });

  // Layer 3: Rich Foreground Foliage & Hero Flowers
  for (let i = 0; i < 45; i++) {
    const lx = rand(-10, 522);
    const ly = rand(340, 530);
    const ang = rand(-Math.PI * 0.88, -Math.PI * 0.12);
    const len = rand(50, 105);
    const wid = len * rand(0.3, 0.46);
    const c1 = randChoice(['#19401e', '#245427', '#2f692d']);
    const c2 = randChoice(['#57993f', '#76ba4c', '#98d65c']);
    drawLeaf(lx, ly, ang, len, wid, c1, c2, true);
  }

  const heroFlowers = [
    { x: 40, y: 425, r: 46, type: 'cosmos', pal: palettes.cosmosMagenta, tilt: 0.25 },
    { x: 145, y: 395, r: 52, type: 'cone', pal: palettes.echinaceaPink, tilt: -0.14, droop: 0.28 },
    { x: 280, y: 365, r: 50, type: 'cosmos', pal: palettes.cosmosBlush, tilt: 0.1 },
    { x: 245, y: 460, r: 48, type: 'cone', pal: palettes.sunnyDaisy, tilt: -0.2, droop: 0.18 },
    { x: 385, y: 405, r: 55, type: 'cone', pal: palettes.echinaceaCoral, tilt: 0.16, droop: 0.26 },
    { x: 470, y: 455, r: 45, type: 'cosmos', pal: palettes.whiteDaisy ? palettes.cosmosSunset : palettes.cosmosMagenta, tilt: -0.22 },
    { x: 330, y: 485, r: 42, type: 'cone', pal: palettes.whiteDaisy, tilt: 0.08, droop: 0.15 }
  ];

  // Add a few foreground lavender sprigs
  drawLavender(88, 370, 1.15, -0.22, -8);
  drawLavender(445, 340, 1.2, 0.24, 12);
  drawLavender(210, 415, 1.05, -0.12, 5);

  heroFlowers.forEach(f => {
    const baseX = f.x + rand(-30, 30);
    drawStem(baseX, 535, f.x, f.y, (baseX + f.x) / 2 + rand(-20, 20), (535 + f.y) / 2, f.r * 0.12, '#1e4720', '#6da84d');
    drawLeaf(f.x - 6, f.y + 50, rand(-2.8, -2.2), f.r * 1.25, f.r * 0.48, '#285928', '#83c456', true);
    drawLeaf(f.x + 6, f.y + 65, rand(-0.9, -0.3), f.r * 1.35, f.r * 0.5, '#285928', '#95d463', true);

    if (f.type === 'cone') {
      drawConeflower(f.x, f.y, f.r, f.pal, f.tilt, f.droop);
    } else {
      drawCosmos(f.x, f.y, f.r, f.pal, f.tilt);
    }
  });

  // --- 6. BUTTERFLIES (Detailed Species & Dynamic Poses) ---
  function drawButterflyWingPair(scaleX, isLeft, species) {
    ctx.save();
    ctx.scale(scaleX, 1);

    // Subtle sunlight glow through translucent wings
    ctx.shadowColor = 'rgba(255, 250, 210, 0.35)';
    ctx.shadowBlur = 10;

    if (species === 'monarch') {
      // HINDWING
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.bezierCurveTo(-18, 8, -42, 24, -36, 46);
      ctx.bezierCurveTo(-30, 62, -8, 60, -2, 42);
      ctx.bezierCurveTo(0, 30, 0, 15, 0, 4);
      ctx.fillStyle = '#141110';
      ctx.fill();

      // Hindwing orange cells
      const hwGrad = ctx.createRadialGradient(-8, 16, 2, -22, 34, 34);
      hwGrad.addColorStop(0, '#ff7300');
      hwGrad.addColorStop(0.65, '#ffaa1d');
      hwGrad.addColorStop(1, '#ffcf4d');
      ctx.fillStyle = hwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, 7);
      ctx.bezierCurveTo(-16, 11, -35, 24, -30, 42);
      ctx.bezierCurveTo(-25, 53, -9, 52, -4, 37);
      ctx.closePath();
      ctx.fill();

      // Hindwing veins
      ctx.strokeStyle = '#141110';
      ctx.lineWidth = 1.6;
      [[-28, 30], [-30, 41], [-22, 49], [-12, 47]].forEach(([vx, vy]) => {
        ctx.beginPath();
        ctx.moveTo(-4, 14);
        ctx.quadraticCurveTo(vx * 0.5, vy * 0.6, vx, vy);
        ctx.stroke();
      });

      // FOREWING
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-22, -32, -62, -52, -74, -36);
      ctx.bezierCurveTo(-82, -24, -66, 8, -42, 18);
      ctx.bezierCurveTo(-24, 24, -8, 12, 0, 4);
      ctx.closePath();
      ctx.fillStyle = '#120f0e';
      ctx.fill();

      // Forewing bright orange interior
      const fwGrad = ctx.createLinearGradient(-5, 0, -65, -35);
      fwGrad.addColorStop(0, '#e85305');
      fwGrad.addColorStop(0.55, '#ff8c1a');
      fwGrad.addColorStop(1, '#ffc43b');
      ctx.fillStyle = fwGrad;
      ctx.beginPath();
      ctx.moveTo(-3, -2);
      ctx.bezierCurveTo(-18, -22, -48, -36, -56, -26);
      ctx.bezierCurveTo(-64, -14, -54, 6, -37, 13);
      ctx.bezierCurveTo(-22, 18, -8, 9, -3, 2);
      ctx.closePath();
      ctx.fill();

      // Forewing black veins
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-3, -2);
      ctx.lineTo(-34, -14);
      ctx.moveTo(-22, -9); ctx.lineTo(-56, -24);
      ctx.moveTo(-28, -12); ctx.lineTo(-59, -14);
      ctx.moveTo(-34, -14); ctx.lineTo(-55, -2);
      ctx.moveTo(-20, -8); ctx.lineTo(-46, 8);
      ctx.moveTo(-12, -4); ctx.lineTo(-34, 14);
      ctx.stroke();

      // Sub-apical warm spots & white rim dots
      ctx.fillStyle = '#ffd980';
      [[-58, -33, 3.2, 1.8], [-64, -28, 3.5, 1.8], [-52, -36, 2.6, 1.5]].forEach(([sx, sy, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(sx, sy, rx, ry, -0.5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#ffffff';
      const dots = [
        [-71, -33, 1.5], [-74, -26, 1.7], [-72, -18, 1.5], [-67, -10, 1.6],
        [-60, -2, 1.5], [-52, 6, 1.5], [-44, 12, 1.4],
        [-34, 34, 1.4], [-33, 42, 1.5], [-28, 49, 1.5], [-20, 53, 1.4], [-12, 52, 1.3]
      ];
      dots.forEach(([dx, dy, dr]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, dr, 0, Math.PI * 2);
        ctx.fill();
      });

    } else if (species === 'morpho') {
      // Iridescent Blue Morpho
      // HINDWING
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-20, 10, -45, 25, -40, 48);
      ctx.bezierCurveTo(-34, 64, -10, 62, -2, 42);
      ctx.closePath();
      ctx.fillStyle = '#121824';
      ctx.fill();

      const hwGrad = ctx.createRadialGradient(-10, 15, 2, -24, 35, 38);
      hwGrad.addColorStop(0, '#7df9ff');
      hwGrad.addColorStop(0.45, '#00aaff');
      hwGrad.addColorStop(0.85, '#0044b5');
      hwGrad.addColorStop(1, '#081b4d');
      ctx.fillStyle = hwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, 6);
      ctx.bezierCurveTo(-18, 12, -38, 25, -34, 44);
      ctx.bezierCurveTo(-29, 56, -11, 54, -4, 38);
      ctx.closePath();
      ctx.fill();

      // FOREWING
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-24, -34, -64, -50, -74, -32);
      ctx.bezierCurveTo(-80, -18, -64, 12, -40, 20);
      ctx.bezierCurveTo(-20, 24, -6, 12, 0, 4);
      ctx.closePath();
      ctx.fillStyle = '#121824';
      ctx.fill();

      const fwGrad = ctx.createLinearGradient(-4, 2, -66, -32);
      fwGrad.addColorStop(0, '#99ffff');
      fwGrad.addColorStop(0.35, '#1ac6ff');
      fwGrad.addColorStop(0.75, '#005ce6');
      fwGrad.addColorStop(1, '#0a1f5c');
      ctx.fillStyle = fwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, -2);
      ctx.bezierCurveTo(-20, -26, -54, -39, -63, -26);
      ctx.bezierCurveTo(-70, -14, -56, 8, -36, 15);
      ctx.bezierCurveTo(-20, 19, -6, 10, -2, 2);
      ctx.closePath();
      ctx.fill();

      // Delicate dark veins
      ctx.strokeStyle = 'rgba(10, 24, 55, 0.55)';
      ctx.lineWidth = 1.2;
      [[-58, -22], [-60, -10], [-52, 2], [-40, 11], [-30, 38], [-22, 48]].forEach(([vx, vy]) => {
        ctx.beginPath();
        ctx.moveTo(-4, 0);
        ctx.quadraticCurveTo(vx * 0.5, vy * 0.4, vx, vy);
        ctx.stroke();
      });

      // White marginal spots
      ctx.fillStyle = 'rgba(235, 250, 255, 0.9)';
      [[-67, -34], [-72, -25], [-70, -14], [-63, -3], [-53, 7], [-36, 38], [-31, 48], [-21, 54]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.arc(dx, dy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      });

    } else if (species === 'swallowtail') {
      // Yellow Tiger Swallowtail with Hindwing Tails
      // HINDWING WITH TAIL
      ctx.beginPath();
      ctx.moveTo(0, 4);
      ctx.bezierCurveTo(-18, 10, -44, 22, -40, 44);
      ctx.bezierCurveTo(-38, 52, -32, 54, -27, 68); // outer tail edge
      ctx.bezierCurveTo(-25, 73, -22, 72, -22, 66); // tail tip
      ctx.bezierCurveTo(-22, 54, -16, 56, -10, 52);
      ctx.bezierCurveTo(-4, 48, -2, 34, 0, 4);
      ctx.closePath();
      ctx.fillStyle = '#171412';
      ctx.fill();

      const hwGrad = ctx.createRadialGradient(-8, 14, 2, -22, 32, 32);
      hwGrad.addColorStop(0, '#fff999');
      hwGrad.addColorStop(0.7, '#ffe033');
      hwGrad.addColorStop(1, '#f5b800');
      ctx.fillStyle = hwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, 7);
      ctx.bezierCurveTo(-15, 12, -33, 22, -30, 38);
      ctx.bezierCurveTo(-26, 46, -10, 44, -4, 32);
      ctx.closePath();
      ctx.fill();

      // Iridescent blue & orange crescents on hindwing border
      [[-34, 41], [-27, 47], [-19, 49]].forEach(([bx, by]) => {
        ctx.fillStyle = '#38b6ff';
        ctx.beginPath();
        ctx.arc(bx, by, 2.4, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.fillStyle = '#ff5917';
      ctx.beginPath();
      ctx.arc(-11, 47, 2.6, 0, Math.PI * 2);
      ctx.fill();

      // FOREWING
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-22, -34, -64, -52, -74, -34);
      ctx.bezierCurveTo(-80, -20, -64, 10, -40, 18);
      ctx.bezierCurveTo(-20, 22, -6, 10, 0, 4);
      ctx.closePath();
      ctx.fillStyle = '#171412';
      ctx.fill();

      const fwGrad = ctx.createLinearGradient(-4, 0, -62, -32);
      fwGrad.addColorStop(0, '#fff78c');
      fwGrad.addColorStop(0.65, '#ffdb29');
      fwGrad.addColorStop(1, '#f0a800');
      ctx.fillStyle = fwGrad;
      ctx.beginPath();
      ctx.moveTo(-3, -2);
      ctx.bezierCurveTo(-18, -25, -52, -38, -60, -26);
      ctx.bezierCurveTo(-66, -15, -54, 6, -36, 12);
      ctx.bezierCurveTo(-20, 16, -6, 8, -3, 2);
      ctx.closePath();
      ctx.fill();

      // Tiger stripes on forewing
      ctx.strokeStyle = '#171412';
      ctx.lineWidth = 2.6;
      ctx.lineCap = 'round';
      [[-15, -13, -12, 4], [-26, -20, -22, 6], [-38, -26, -34, 2], [-50, -30, -47, -10]].forEach(([x1, y1, x2, y2]) => {
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo((x1 + x2) * 0.5 - 2, (y1 + y2) * 0.5, x2, y2);
        ctx.stroke();
      });

      // Yellow rim crescents
      ctx.fillStyle = '#fff580';
      [[-70, -28], [-68, -18], [-63, -8], [-55, 1], [-46, 9]].forEach(([dx, dy]) => {
        ctx.beginPath();
        ctx.ellipse(dx, dy, 1.3, 2.5, 0.4, 0, Math.PI * 2);
        ctx.fill();
      });

    } else if (species === 'paintedLady') {
      // Warm Rose, Apricot & Cream Painted Lady
      ctx.beginPath();
      ctx.moveTo(0, 3);
      ctx.bezierCurveTo(-18, 10, -40, 24, -35, 44);
      ctx.bezierCurveTo(-29, 58, -8, 56, -2, 38);
      ctx.closePath();
      ctx.fillStyle = '#291c18';
      ctx.fill();

      const hwGrad = ctx.createRadialGradient(-8, 14, 2, -20, 30, 30);
      hwGrad.addColorStop(0, '#ff85a1');
      hwGrad.addColorStop(0.55, '#ff9e6d');
      hwGrad.addColorStop(1, '#e07a4b');
      ctx.fillStyle = hwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, 6);
      ctx.bezierCurveTo(-16, 12, -33, 24, -29, 40);
      ctx.bezierCurveTo(-24, 50, -9, 48, -4, 34);
      ctx.closePath();
      ctx.fill();

      // Hindwing submarginal eye-spots
      [[-25, 38], [-19, 43], [-12, 43]].forEach(([ex, ey]) => {
        ctx.fillStyle = '#291c18';
        ctx.beginPath();
        ctx.arc(ex, ey, 2.2, 0, Math.PI * 2);
        ctx.fill();
      });

      // Forewing
      ctx.beginPath();
      ctx.moveTo(0, -4);
      ctx.bezierCurveTo(-20, -30, -58, -46, -68, -30);
      ctx.bezierCurveTo(-74, -18, -58, 8, -36, 16);
      ctx.bezierCurveTo(-18, 20, -6, 10, 0, 4);
      ctx.closePath();
      ctx.fillStyle = '#211614';
      ctx.fill();

      const fwGrad = ctx.createLinearGradient(-4, 2, -55, -26);
      fwGrad.addColorStop(0, '#ff6b8b');
      fwGrad.addColorStop(0.5, '#ffa372');
      fwGrad.addColorStop(1, '#3b2824');
      ctx.fillStyle = fwGrad;
      ctx.beginPath();
      ctx.moveTo(-2, -2);
      ctx.bezierCurveTo(-16, -22, -44, -32, -52, -20);
      ctx.bezierCurveTo(-58, -10, -48, 6, -32, 12);
      ctx.closePath();
      ctx.fill();

      // Crisp white apical patches
      ctx.fillStyle = '#ffffff';
      [[-48, -26, 4.5, 2.4], [-58, -22, 3.2, 2.0], [-54, -14, 2.4, 1.8], [-63, -27, 1.8, 1.5]].forEach(([wx, wy, rx, ry]) => {
        ctx.beginPath();
        ctx.ellipse(wx, wy, rx, ry, -0.4, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    ctx.restore();
  }

  function drawButterfly(x, y, size, bodyAngle, species, leftWingScale, rightWingScale, motionSparkles = true) {
    // Soft flutter trail sparkles behind flying butterflies
    if (motionSparkles) {
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const dist = rand(15, 55) * size;
        const spread = rand(-20, 20) * size;
        const sx = x - Math.sin(bodyAngle) * dist + Math.cos(bodyAngle) * spread;
        const sy = y + Math.cos(bodyAngle) * dist + Math.sin(bodyAngle) * spread;
        const r = rand(1.2, 3.2);
        const g = ctx.createRadialGradient(sx, sy, 0.2, sx, sy, r * 2.5);
        g.addColorStop(0, 'rgba(255, 252, 190, 0.85)');
        g.addColorStop(1, 'rgba(255, 240, 130, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(sx, sy, r * 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(bodyAngle);
    ctx.scale(size, size);

    // Draw further wing first if tilted, then closer wing
    drawButterflyWingPair(leftWingScale, true, species);
    drawButterflyWingPair(-rightWingScale, false, species);

    // Thorax & Abdomen
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 4;
    ctx.fillStyle = '#1c1817';

    // Abdomen
    ctx.beginPath();
    ctx.ellipse(0, 18, 2.6, 15, 0, 0, Math.PI * 2);
    ctx.fill();

    // Thorax
    ctx.fillStyle = '#292220';
    ctx.beginPath();
    ctx.ellipse(0, 0, 3.8, 7.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head & White spots on Monarch thorax
    ctx.fillStyle = '#141110';
    ctx.beginPath();
    ctx.arc(0, -9, 3.0, 0, Math.PI * 2);
    ctx.fill();

    if (species === 'monarch') {
      ctx.fillStyle = '#ffffff';
      [[-1.2, -9.5], [1.2, -9.5], [-1.5, -3], [1.5, -3]].forEach(([px, py]) => {
        ctx.beginPath();
        ctx.arc(px, py, 0.8, 0, Math.PI * 2);
        ctx.fill();
      });
    }

    // Graceful curved antennae
    ctx.shadowColor = 'transparent';
    ctx.strokeStyle = '#1a1615';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-1.2, -11);
    ctx.bezierCurveTo(-5, -22, -14, -27, -19, -24);
    ctx.moveTo(1.2, -11);
    ctx.bezierCurveTo(5, -22, 14, -27, 19, -24);
    ctx.stroke();

    // Antenna tips
    ctx.fillStyle = species === 'monarch' ? '#d97b29' : '#1a1615';
    ctx.beginPath();
    ctx.arc(-19, -24, 1.4, 0, Math.PI * 2);
    ctx.arc(19, -24, 1.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Render a lively flock of fluttering butterflies across depth planes:
  // 1. Hero Monarch banking near the center-left pink Echinacea
  drawButterfly(185, 295, 0.92, 0.42, 'monarch', 0.96, 0.68, true);

  // 2. Iridescent Blue Morpho soaring upward in the sunlit upper right
  drawButterfly(355, 155, 0.85, -0.48, 'morpho', 0.72, 0.94, true);

  // 3. Yellow Tiger Swallowtail hovering over the foreground coral coneflower
  drawButterfly(415, 330, 0.82, -0.32, 'swallowtail', 0.88, 0.52, true);

  // 4. Painted Lady alighting on the center-right blush Cosmos
  drawButterfly(272, 345, 0.68, 0.25, 'paintedLady', 0.48, 0.85, false);

  // 5. Sunlit Monarch fluttering high in the golden sunbeams (top left)
  drawButterfly(125, 115, 0.64, 0.62, 'monarch', 0.55, 0.90, true);

  // 6. Distant Blue Morpho dancing above the lavender spikes
  drawButterfly(245, 190, 0.48, 0.30, 'morpho', 0.85, 0.65, true);

  // 7. Distant Swallowtail near the upper right flowers
  drawButterfly(460, 195, 0.44, -0.55, 'swallowtail', 0.45, 0.82, true);

  // 8. Close foreground Painted Lady banking in from bottom left
  drawButterfly(82, 455, 0.76, 0.52, 'paintedLady', 0.92, 0.62, true);

  // --- 7. FOREGROUND POLLEN, FLOATING PETALS & ATMOSPHERIC GLOW ---
  // Floating sunlit pollen motes
  for (let i = 0; i < 95; i++) {
    const px = rand(0, 512);
    const py = rand(0, 512);
    const pr = rand(0.8, 2.8);
    const alpha = rand(0.3, 0.85);

    const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr * 2.8);
    pGrad.addColorStop(0, `rgba(255, 253, 215, ${alpha})`);
    pGrad.addColorStop(0.5, `rgba(255, 235, 140, ${alpha * 0.5})`);
    pGrad.addColorStop(1, 'rgba(255, 230, 120, 0)');

    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(px, py, pr * 2.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft out-of-focus foreground bokeh in bottom corners for camera depth of field
  drawBokeh(14, 390, 530, 30, 68, [
    '120, 195, 75', '255, 155, 195', '255, 215, 95'
  ], 0.55);

  // Warm golden-hour vignette & sunlight wash
  const washGrad = ctx.createRadialGradient(90, 60, 30, 256, 256, 460);
  washGrad.addColorStop(0, 'rgba(255, 250, 200, 0.18)');
  washGrad.addColorStop(0.65, 'rgba(255, 220, 150, 0.03)');
  washGrad.addColorStop(1, 'rgba(10, 30, 15, 0.28)');
  ctx.fillStyle = washGrad;
  ctx.fillRect(0, 0, 512, 512);
}