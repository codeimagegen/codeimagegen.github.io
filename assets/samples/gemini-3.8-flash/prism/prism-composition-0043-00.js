async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // --- Pseudo Random Generator for Reproducibility ---
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // ==========================================
  // 1. SKY & CLOUDS
  // ==========================================
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 240);
  skyGrad.addColorStop(0, '#2b659c');
  skyGrad.addColorStop(0.45, '#689fc7');
  skyGrad.addColorStop(0.8, '#a8cce4');
  skyGrad.addColorStop(1, '#d5e4ed');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 260);

  // Distant warm horizon haze
  const sunHaze = ctx.createRadialGradient(280, 160, 10, 280, 160, 260);
  sunHaze.addColorStop(0, 'rgba(255, 242, 220, 0.45)');
  sunHaze.addColorStop(0.6, 'rgba(240, 230, 210, 0.15)');
  sunHaze.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sunHaze;
  ctx.fillRect(0, 0, 512, 260);

  // Soft Cumulus Clouds
  function drawCloud(cx, cy, scale) {
    const puffs = 16;
    for (let i = 0; i < puffs; i++) {
      const angle = (i / puffs) * Math.PI * 2;
      const r = (28 + rand() * 22) * scale;
      const ox = cx + Math.cos(angle) * 45 * scale + (rand() - 0.5) * 20 * scale;
      const oy = cy + Math.sin(angle) * 16 * scale * 0.6 + (rand() - 0.5) * 8 * scale;

      const puffGrad = ctx.createRadialGradient(
        ox - r * 0.25, oy - r * 0.35, r * 0.1,
        ox, oy, r
      );
      puffGrad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
      puffGrad.addColorStop(0.6, 'rgba(245, 248, 252, 0.6)');
      puffGrad.addColorStop(0.85, 'rgba(200, 215, 230, 0.3)');
      puffGrad.addColorStop(1, 'rgba(180, 200, 220, 0)');
      
      ctx.fillStyle = puffGrad;
      ctx.beginPath();
      ctx.arc(ox, oy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  seed = 981;
  drawCloud(100, 75, 1.1);
  drawCloud(260, 60, 1.4);
  drawCloud(420, 85, 0.9);
  drawCloud(490, 50, 1.0);
  drawCloud(30, 110, 0.7);
  drawCloud(320, 115, 0.8);

  // ==========================================
  // 2. DISTANT MOUNTAINS
  // ==========================================
  function drawMountainRange(baseline, points, colorLight, colorDark, snow = true) {
    ctx.beginPath();
    ctx.moveTo(0, baseline);
    points.forEach(p => ctx.lineTo(p[0], p[1]));
    ctx.lineTo(512, baseline);
    ctx.closePath();

    const grad = ctx.createLinearGradient(0, baseline - 120, 0, baseline);
    grad.addColorStop(0, colorLight);
    grad.addColorStop(1, colorDark);
    ctx.fillStyle = grad;
    ctx.fill();

    if (snow) {
      // Snow caps
      ctx.save();
      ctx.clip();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      points.forEach((p, idx) => {
        if (idx > 0 && idx < points.length - 1 && p[1] < baseline - 35) {
          ctx.beginPath();
          ctx.moveTo(p[0], p[1]);
          ctx.lineTo(p[0] + 16, p[1] + 28 + (rand() * 8));
          ctx.lineTo(p[0] - 2, p[1] + 18);
          ctx.lineTo(p[0] - 18, p[1] + 32 + (rand() * 8));
          ctx.closePath();
          ctx.fill();
        }
      });
      ctx.restore();
    }
  }

  // Far Mountains (hazy violet-blue)
  seed = 112;
  const farPeaks = [
    [0, 155], [40, 140], [85, 115], [130, 138], [175, 105], [220, 125],
    [265, 95], [315, 130], [365, 100], [420, 125], [470, 110], [512, 135]
  ];
  drawMountainRange(190, farPeaks, '#94a7c2', '#b5c5d6', true);

  // Mid-distant Ridge
  const midPeaks = [
    [0, 175], [50, 150], [105, 162], [160, 138], [210, 155],
    [270, 130], [330, 152], [390, 135], [450, 158], [512, 142]
  ];
  drawMountainRange(205, midPeaks, '#68829c', '#89a2b8', true);

  // ==========================================
  // 3. TRANQUIL LAKE & VALLEY BASIN
  // ==========================================
  // Lake water surface
  const lakeGrad = ctx.createLinearGradient(0, 175, 0, 235);
  lakeGrad.addColorStop(0, '#53758a');
  lakeGrad.addColorStop(0.4, '#496c82');
  lakeGrad.addColorStop(0.8, '#59849b');
  lakeGrad.addColorStop(1, '#6593aa');
  ctx.fillStyle = lakeGrad;
  ctx.beginPath();
  ctx.ellipse(260, 205, 220, 32, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Lake Reflection Highlights & Shimmer
  ctx.fillStyle = 'rgba(240, 248, 255, 0.4)';
  for (let i = 0; i < 35; i++) {
    const rx = 120 + rand() * 280;
    const ry = 188 + rand() * 28;
    const rw = 15 + rand() * 45;
    ctx.fillRect(rx, ry, rw, 1.2);
  }

  // ==========================================
  // 4. FORESTED VALLEY SLOPES (Pines & Foliage)
  // ==========================================
  function drawConifer(x, y, h, w, color) {
    ctx.fillStyle = color;
    const layers = 5;
    const layerH = h / layers;
    for (let l = 0; l < layers; l++) {
      const topY = y - h + (l * layerH * 0.75);
      const botY = topY + layerH * 1.35;
      const halfW = (w * (l + 1) / layers) * 0.55;
      ctx.beginPath();
      ctx.moveTo(x, topY);
      ctx.lineTo(x + halfW, botY);
      ctx.lineTo(x - halfW, botY);
      ctx.closePath();
      ctx.fill();
    }
  }

  // Far forested slopes (blue-green)
  seed = 445;
  for (let x = 0; x <= 512; x += 5) {
    const yLeft = 145 + Math.pow(x / 240, 2) * 55;
    const yRight = 145 + Math.pow((512 - x) / 240, 2) * 55;
    const base = Math.min(yLeft, yRight);
    const height = 14 + rand() * 12;
    const width = 6 + rand() * 3;
    const col = `rgb(${28 + rand() * 15}, ${55 + rand() * 20}, ${55 + rand() * 20})`;
    drawConifer(x, base + (rand() * 15), height, width, col);
  }

  // Midground Forest slopes
  seed = 882;
  // Left ridge coming down
  ctx.fillStyle = '#22382c';
  ctx.beginPath();
  ctx.moveTo(0, 160);
  ctx.lineTo(190, 235);
  ctx.lineTo(0, 270);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 180; i++) {
    const progress = rand();
    const x = progress * 210;
    const y = 165 + progress * 75 + (rand() * 28);
    const h = 22 + progress * 26 + rand() * 8;
    const w = h * 0.38;
    const g = 45 + Math.floor(rand() * 30);
    const col = `rgb(${18 + Math.floor(rand()*12)}, ${g}, ${25 + Math.floor(rand()*15)})`;
    drawConifer(x, y, h, w, col);
  }

  // Right ridge slope
  ctx.fillStyle = '#1d3326';
  ctx.beginPath();
  ctx.moveTo(512, 160);
  ctx.lineTo(310, 230);
  ctx.lineTo(512, 275);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 170; i++) {
    const progress = rand();
    const x = 512 - progress * 210;
    const y = 165 + progress * 75 + (rand() * 26);
    const h = 20 + progress * 26 + rand() * 8;
    const w = h * 0.38;
    const g = 40 + Math.floor(rand() * 30);
    const col = `rgb(${16 + Math.floor(rand()*12)}, ${g}, ${22 + Math.floor(rand()*15)})`;
    drawConifer(x, y, h, w, col);
  }

  // ==========================================
  // 5. WOODEN DECK (FOREGROUND PLATFORM)
  // ==========================================
  const deckTopY = 275;
  // Base deck fill
  const deckGrad = ctx.createLinearGradient(0, deckTopY, 0, 512);
  deckGrad.addColorStop(0, '#5a3d28');
  deckGrad.addColorStop(0.4, '#764f33');
  deckGrad.addColorStop(1, '#4a2f1c');
  ctx.fillStyle = deckGrad;
  ctx.fillRect(0, deckTopY, 512, 512 - deckTopY);

  // Planks perspective lines & grain
  ctx.lineWidth = 1.8;
  const numPlanks = 26;
  for (let i = 0; i <= numPlanks; i++) {
    const startX = -60 + (i / numPlanks) * 640;
    const endX = -180 + (i / numPlanks) * 900;

    // Board gap shadow
    ctx.strokeStyle = '#2b1a0e';
    ctx.beginPath();
    ctx.moveTo(startX, deckTopY);
    ctx.lineTo(endX, 512);
    ctx.stroke();

    // Plank highlight edge
    ctx.strokeStyle = 'rgba(170, 125, 85, 0.4)';
    ctx.beginPath();
    ctx.moveTo(startX + 1.2, deckTopY);
    ctx.lineTo(endX + 1.8, 512);
    ctx.stroke();

    // Wood grain lines inside boards
    ctx.strokeStyle = 'rgba(50, 30, 16, 0.22)';
    ctx.lineWidth = 0.8;
    const midX1 = (startX + endX) * 0.5 + 5;
    ctx.beginPath();
    ctx.moveTo(startX + 6, deckTopY);
    ctx.quadraticCurveTo(midX1, (deckTopY + 512) * 0.5, endX + 8, 512);
    ctx.stroke();
  }

  // Nails / Deck screws in boards
  ctx.fillStyle = '#2b1e15';
  for (let py = 310; py < 512; py += 48) {
    for (let px = 20; px < 512; px += 34) {
      ctx.beginPath();
      ctx.arc(px + (py % 12), py, 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Modern deck railing on left side overlooking valley
  // Rail posts
  ctx.fillStyle = '#2d2d2f';
  ctx.fillRect(18, 220, 6, 85);
  ctx.fillRect(95, 232, 6, 80);
  ctx.fillRect(180, 245, 6, 75);

  // Top handrail (rich cedar cap)
  const railGrad = ctx.createLinearGradient(15, 218, 200, 250);
  railGrad.addColorStop(0, '#8d5530');
  railGrad.addColorStop(0.5, '#aa6b3e');
  railGrad.addColorStop(1, '#693d20');
  ctx.fillStyle = railGrad;
  ctx.beginPath();
  ctx.moveTo(15, 218);
  ctx.lineTo(205, 244);
  ctx.lineTo(205, 250);
  ctx.lineTo(15, 224);
  ctx.closePath();
  ctx.fill();

  // Thin sleek steel cables
  ctx.strokeStyle = 'rgba(215, 225, 235, 0.7)';
  ctx.lineWidth = 1.0;
  for (let c = 0; c < 4; c++) {
    const cyOffset = 8 + c * 14;
    ctx.beginPath();
    ctx.moveTo(18, 224 + cyOffset);
    ctx.lineTo(185, 250 + cyOffset);
    ctx.stroke();
  }

  // ==========================================
  // 6. ARCTIC SPAS HOT TUB
  // ==========================================
  // Tub Coordinates & Dimensions
  const tubX = 210;
  const tubY = 295;
  const tubW = 270;
  const tubH = 185;
  const rad = 28;

  // Deck shadow under tub
  const tubShadow = ctx.createRadialGradient(
    tubX + tubW * 0.5, tubY + tubH * 0.85, 20,
    tubX + tubW * 0.5, tubY + tubH * 0.85, tubW * 0.65
  );
  tubShadow.addColorStop(0, 'rgba(10, 6, 3, 0.75)');
  tubShadow.addColorStop(0.7, 'rgba(20, 12, 6, 0.45)');
  tubShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = tubShadow;
  ctx.beginPath();
  ctx.ellipse(tubX + tubW * 0.5, tubY + tubH * 0.88, tubW * 0.58, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Helper for rounded rectangle
  function roundedRect(context, x, y, w, h, r) {
    context.beginPath();
    context.moveTo(x + r, y);
    context.lineTo(x + w - r, y);
    context.arcTo(x + w, y, x + w, y + r, r);
    context.lineTo(x + w, y + h - r);
    context.arcTo(x + w, y + h, x + w - r, y + h, r);
    context.lineTo(x + r, y + h);
    context.arcTo(x, y + h, x, y + h - r, r);
    context.lineTo(x, y + r);
    context.arcTo(x, y, x + r, y, r);
    context.closePath();
  }

  // --- A. Red Cedar Cabinet Base (Vertical Slat Skirting) ---
  const skirtH = 75;
  const skirtY = tubY + tubH - skirtH;

  ctx.save();
  roundedRect(ctx, tubX, tubY + 30, tubW, tubH - 30, rad);
  ctx.clip();

  // Cabinet wood gradient
  const cabGrad = ctx.createLinearGradient(tubX, 0, tubX + tubW, 0);
  cabGrad.addColorStop(0, '#532f1a');
  cabGrad.addColorStop(0.3, '#7b4827');
  cabGrad.addColorStop(0.7, '#935832');
  cabGrad.addColorStop(1, '#4e2a16');
  ctx.fillStyle = cabGrad;
  ctx.fillRect(tubX, skirtY - 40, tubW, skirtH + 50);

  // Vertical Cedar Slats
  const slatW = 9.5;
  for (let sx = tubX; sx < tubX + tubW; sx += slatW) {
    // Slat edge shadow
    ctx.strokeStyle = '#27140a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(sx, skirtY - 30);
    ctx.lineTo(sx, tubY + tubH);
    ctx.stroke();

    // Slat face woodgrain variation
    ctx.fillStyle = `rgba(255, 230, 200, ${(sx % 3) * 0.04 + 0.02})`;
    ctx.fillRect(sx + 1, skirtY - 30, slatW - 2, skirtH + 50);
  }

  // Horizontal trim band near base
  ctx.fillStyle = 'rgba(25, 12, 6, 0.65)';
  ctx.fillRect(tubX, tubY + tubH - 12, tubW, 6);
  ctx.restore();

  // Arctic Spas Emblem / Badge on Cedar Cabinet
  ctx.fillStyle = '#b89445';
  ctx.beginPath();
  ctx.ellipse(tubX + tubW * 0.5, tubY + tubH - 26, 14, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#1a2430';
  ctx.beginPath();
  ctx.ellipse(tubX + tubW * 0.5, tubY + tubH - 26, 12, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d5a3';
  ctx.font = 'bold 5px sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('ARCTIC', tubX + tubW * 0.5, tubY + tubH - 26);

  // --- B. Tub Acrylic Lip / Outer Shell Rim ---
  const rimGrad = ctx.createLinearGradient(tubX, tubY, tubX + tubW, tubY + 60);
  rimGrad.addColorStop(0, '#e5eef4');
  rimGrad.addColorStop(0.25, '#ffffff');
  rimGrad.addColorStop(0.65, '#c5d8e5');
  rimGrad.addColorStop(1, '#8eaec4');

  ctx.fillStyle = rimGrad;
  roundedRect(ctx, tubX, tubY, tubW, 90, rad);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Subtle bevel on shell edge
  ctx.strokeStyle = 'rgba(30, 50, 70, 0.25)';
  ctx.lineWidth = 1.5;
  roundedRect(ctx, tubX + 1.5, tubY + 1.5, tubW - 3, 87, rad - 1);
  ctx.stroke();

  // --- C. Interior Basin Shell (Ergonomic Molded Contours) ---
  const innerX = tubX + 16;
  const innerY = tubY + 12;
  const innerW = tubW - 32;
  const innerH = 68;

  // Inner basin background
  const basinGrad = ctx.createLinearGradient(innerX, innerY, innerX, innerY + innerH);
  basinGrad.addColorStop(0, '#093655');
  basinGrad.addColorStop(0.5, '#0b4d79');
  basinGrad.addColorStop(1, '#0e629b');

  ctx.fillStyle = basinGrad;
  roundedRect(ctx, innerX, innerY, innerW, innerH, 20);
  ctx.fill();

  // Molded Lounge & Captain's Seats
  ctx.fillStyle = '#105685';
  // Left lounger
  ctx.beginPath();
  ctx.ellipse(innerX + 45, innerY + 34, 28, 16, -0.2, 0, Math.PI * 2);
  ctx.fill();
  // Right corner seats
  ctx.beginPath();
  ctx.ellipse(innerX + innerW - 45, innerY + 32, 26, 15, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Center deep footwell
  ctx.fillStyle = '#06263d';
  ctx.beginPath();
  ctx.ellipse(innerX + innerW * 0.5, innerY + 42, 38, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ergonomic Headrests (Charcoal rubberized cushions on rim)
  function drawHeadrest(hx, hy, rot) {
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(rot);
    ctx.fillStyle = '#1f252b';
    ctx.beginPath();
    ctx.roundRect(-16, -7, 32, 14, 5);
    ctx.fill();
    ctx.strokeStyle = '#3d4853';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Highlight
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    ctx.fillRect(-12, -5, 24, 3);
    ctx.restore();
  }
  drawHeadrest(innerX + 45, innerY + 2, -0.08);
  drawHeadrest(innerX + innerW * 0.5, innerY - 1, 0);
  drawHeadrest(innerX + innerW - 45, innerY + 2, 0.08);

  // --- D. Crystal Clear, Bubbling, Steaming Water ---
  // Water Body Fill with Underwater LED Glow
  const waterGrad = ctx.createRadialGradient(
    innerX + innerW * 0.5, innerY + 38, 5,
    innerX + innerW * 0.5, innerY + 38, innerW * 0.5
  );
  waterGrad.addColorStop(0, 'rgba(46, 218, 235, 0.95)'); // LED aqua glow
  waterGrad.addColorStop(0.35, 'rgba(24, 158, 205, 0.85)');
  waterGrad.addColorStop(0.7, 'rgba(12, 105, 160, 0.82)');
  waterGrad.addColorStop(1, 'rgba(7, 65, 105, 0.88)');

  ctx.fillStyle = waterGrad;
  roundedRect(ctx, innerX + 2, innerY + 4, innerW - 4, innerH - 6, 18);
  ctx.fill();

  // Swirling water surface ripples & caustics
  seed = 533;
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 38; i++) {
    const rx = innerX + 15 + rand() * (innerW - 30);
    const ry = innerY + 12 + rand() * (innerH - 22);
    const radX = 8 + rand() * 16;
    const radY = 2 + rand() * 5;

    ctx.strokeStyle = `rgba(210, 250, 255, ${0.35 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(rx, ry, radX, radY, (rand() - 0.5) * 0.4, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Hydrotherapy Jets & Active Bubbling Foam Centers
  const jetClusters = [
    { x: innerX + 50, y: innerY + 32, r: 16 },
    { x: innerX + innerW * 0.5, y: innerY + 40, r: 22 },
    { x: innerX + innerW - 55, y: innerY + 34, r: 18 }
  ];

  jetClusters.forEach(jc => {
    // Jet aerated froth
    const froth = ctx.createRadialGradient(jc.x, jc.y, 2, jc.x, jc.y, jc.r);
    froth.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    froth.addColorStop(0.5, 'rgba(220, 245, 255, 0.75)');
    froth.addColorStop(1, 'rgba(150, 225, 250, 0)');
    ctx.fillStyle = froth;
    ctx.beginPath();
    ctx.arc(jc.x, jc.y, jc.r, 0, Math.PI * 2);
    ctx.fill();

    // Effervescent micro bubbles
    for (let b = 0; b < 22; b++) {
      const bx = jc.x + (rand() - 0.5) * jc.r * 1.6;
      const by = jc.y + (rand() - 0.5) * (jc.r * 0.7);
      const br = 0.8 + rand() * 2.0;
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
  });

  // Top rim specular reflection
  const specGrad = ctx.createLinearGradient(innerX, innerY, innerX + innerW, innerY);
  specGrad.addColorStop(0, 'rgba(255,255,255,0)');
  specGrad.addColorStop(0.3, 'rgba(255,255,255,0.75)');
  specGrad.addColorStop(0.7, 'rgba(255,255,255,0.2)');
  specGrad.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.strokeStyle = specGrad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(innerX + 15, innerY + 3);
  ctx.lineTo(innerX + innerW - 15, innerY + 3);
  ctx.stroke();

  // Folded Insulated Spa Cover resting behind/alongside the edge (signature Arctic feature)
  ctx.fillStyle = '#3a2b23'; // Dark espresso vinyl cover
  ctx.beginPath();
  ctx.roundRect(tubX + tubW - 35, tubY - 20, 42, 60, 6);
  ctx.fill();
  ctx.strokeStyle = '#221914';
  ctx.lineWidth = 1.2;
  ctx.stroke();
  // Cover seam
  ctx.strokeStyle = '#5a463b';
  ctx.beginPath();
  ctx.moveTo(tubX + tubW - 14, tubY - 20);
  ctx.lineTo(tubX + tubW - 14, tubY + 40);
  ctx.stroke();

  // Glass of Wine / Drink on the Acrylic Deck Rim
  const glassX = tubX + 32;
  const glassY = tubY + 12;
  // Stem & Base
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(glassX, glassY);
  ctx.lineTo(glassX, glassY - 14);
  ctx.moveTo(glassX - 5, glassY);
  ctx.lineTo(glassX + 5, glassY);
  ctx.stroke();
  // Bowl
  ctx.fillStyle = 'rgba(160, 18, 45, 0.85)'; // Pinot Noir
  ctx.beginPath();
  ctx.ellipse(glassX, glassY - 18, 5.5, 7, 0, 0, Math.PI);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
  ctx.stroke();

  // ==========================================
  // 7. REALISTIC STEAM RISING FROM WARM SPA
  // ==========================================
  function drawSteamWisp(x, y, w, h, opacity) {
    ctx.save();
    const steamGrad = ctx.createRadialGradient(x, y - h * 0.4, 4, x, y - h * 0.5, h * 0.6);
    steamGrad.addColorStop(0, `rgba(255, 255, 255, ${opacity})`);
    steamGrad.addColorStop(0.5, `rgba(240, 248, 255, ${opacity * 0.55})`);
    steamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = steamGrad;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, y);
    ctx.bezierCurveTo(
      x - w * 1.2, y - h * 0.35,
      x + w * 1.1, y - h * 0.7,
      x + w * 0.2, y - h
    );
    ctx.bezierCurveTo(
      x - w * 0.5, y - h * 0.75,
      x + w * 0.6, y - h * 0.3,
      x + w * 0.3, y
    );
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  seed = 732;
  for (let s = 0; s < 18; s++) {
    const sx = innerX + 25 + rand() * (innerW - 50);
    const sy = innerY + 22 + (rand() - 0.5) * 15;
    const sw = 24 + rand() * 26;
    const sh = 45 + rand() * 65;
    const op = 0.16 + rand() * 0.18;
    drawSteamWisp(sx, sy, sw, sh, op);
  }

  // --- Foreground Atmospheric Vignette & Sunlight Bloom ---
  const sunBeam = ctx.createLinearGradient(0, 0, 450, 450);
  sunBeam.addColorStop(0, 'rgba(255, 250, 235, 0.18)');
  sunBeam.addColorStop(0.5, 'rgba(255, 240, 210, 0.05)');
  sunBeam.addColorStop(1, 'rgba(0, 0, 0, 0.25)');
  ctx.fillStyle = sunBeam;
  ctx.fillRect(0, 0, 512, 512);

  return canvas;
}