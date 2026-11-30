async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // Helper random with seed
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. SKY & SUN ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#10528e');
  skyGrad.addColorStop(0.35, '#3b8ecc');
  skyGrad.addColorStop(0.7, '#8ed1ee');
  skyGrad.addColorStop(1, '#dff3fc');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft sun glow
  const sunX = 390;
  const sunY = 90;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 320);
  sunGlow.addColorStop(0, 'rgba(255, 255, 240, 0.95)');
  sunGlow.addColorStop(0.1, 'rgba(255, 250, 220, 0.6)');
  sunGlow.addColorStop(0.35, 'rgba(230, 245, 255, 0.25)');
  sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, width, height);

  // Wispy cirrus clouds
  ctx.save();
  ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
  for (let i = 0; i < 7; i++) {
    let cy = 30 + i * 22;
    let cx = (i * 90) % width;
    ctx.beginPath();
    ctx.ellipse(cx, cy, 90 + i * 15, 8 + i * 2, -0.05, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 2. DISTANT BACKGROUND CITY (Atmospheric haze) ---
  ctx.save();
  const distSkyline = [
    { x: 10, w: 25, h: 140 }, { x: 38, w: 32, h: 200 }, { x: 75, w: 22, h: 160 },
    { x: 102, w: 40, h: 230 }, { x: 148, w: 30, h: 175 }, { x: 185, w: 45, h: 250 },
    { x: 235, w: 35, h: 210 }, { x: 275, w: 50, h: 280 }, { x: 330, w: 38, h: 240 },
    { x: 375, w: 30, h: 190 }, { x: 410, w: 42, h: 260 }, { x: 460, w: 35, h: 170 }
  ];
  distSkyline.forEach(b => {
    let by = height - 100 - b.h;
    let bgGrad = ctx.createLinearGradient(b.x, by, b.x + b.w, by + b.h);
    bgGrad.addColorStop(0, 'rgba(180, 215, 235, 0.55)');
    bgGrad.addColorStop(1, 'rgba(140, 185, 215, 0.7)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(b.x, by, b.w, b.h + 100);

    // Spire
    if (b.w > 30) {
      ctx.strokeStyle = 'rgba(170, 210, 230, 0.6)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(b.x + b.w / 2, by);
      ctx.lineTo(b.x + b.w / 2, by - 25);
      ctx.stroke();
    }
  });
  ctx.restore();

  // --- 3. MIDGROUND ARCHITECTURAL SKYSCRAPERS ---
  function drawFoliageCluster(px, py, radius, density, leafPalette, cascadeDown = 0) {
    for (let j = 0; j < density; j++) {
      let ang = random() * Math.PI * 2;
      let dist = Math.pow(random(), 0.7) * radius;
      let lx = px + Math.cos(ang) * dist;
      let ly = py + Math.sin(ang) * dist * 0.5 + (random() * cascadeDown);
      let r = 2.5 + random() * 3.5;
      ctx.fillStyle = leafPalette[Math.floor(random() * leafPalette.length)];
      ctx.beginPath();
      ctx.arc(lx, ly, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const greens = [
    '#1c4e23', '#2a6a34', '#3d8848', '#52a45a', '#78c66a', '#9ee37d',
    '#1e3f20', '#325d2f', '#447a3e', '#629e4d', '#a4d96c', '#c2f08e'
  ];

  const flowerTints = [
    '#f9d342', '#f39c12', '#ff8b94', '#f67280', '#c06c84', '#e8f5e9'
  ];

  // Helper to draw a modern skyscraper with perspective
  function drawSkyscraper(config) {
    const {
      x, y, w, h,
      slantedTop = 0,
      terraceStep = 18,
      glassHue = 205,
      hasSkybridge = false
    } = config;

    ctx.save();

    // Tower Body Base
    const towerGrad = ctx.createLinearGradient(x, y, x + w, y + h);
    towerGrad.addColorStop(0, `hsla(${glassHue}, 65%, 82%, 0.95)`);
    towerGrad.addColorStop(0.3, `hsla(${glassHue}, 75%, 68%, 0.9)`);
    towerGrad.addColorStop(0.7, `hsla(${glassHue + 15}, 55%, 45%, 0.95)`);
    towerGrad.addColorStop(1, `hsla(${glassHue + 25}, 60%, 25%, 0.98)`);

    // Main facade polygon
    ctx.beginPath();
    ctx.moveTo(x, y + slantedTop);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.lineTo(x, y + h);
    ctx.closePath();
    ctx.fillStyle = towerGrad;
    ctx.fill();

    // Glass panel grid & vertical mullions
    const cols = Math.floor(w / 10);
    ctx.lineWidth = 0.75;
    for (let c = 0; c <= cols; c++) {
      let colX = x + (c / cols) * w;
      let topY = y + (slantedTop * (1 - c / cols));
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.15 + (c % 2) * 0.15})`;
      ctx.beginPath();
      ctx.moveTo(colX, topY);
      ctx.lineTo(colX, y + h);
      ctx.stroke();
    }

    // Specular diagonal reflection streaks (mirrored glass effect)
    ctx.save();
    ctx.clip();
    const refl = ctx.createLinearGradient(x - w, y, x + w * 2, y + h);
    refl.addColorStop(0, 'rgba(255, 255, 255, 0)');
    refl.addColorStop(0.42, 'rgba(255, 255, 255, 0.05)');
    refl.addColorStop(0.5, 'rgba(255, 255, 255, 0.45)');
    refl.addColorStop(0.58, 'rgba(255, 255, 255, 0.08)');
    refl.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = refl;
    ctx.fillRect(x - w, y, w * 3, h);

    // Warm sun reflection glint
    const sunReflection = ctx.createRadialGradient(x + w * 0.65, y + h * 0.3, 2, x + w * 0.65, y + h * 0.3, w * 0.8);
    sunReflection.addColorStop(0, 'rgba(255, 250, 210, 0.75)');
    sunReflection.addColorStop(0.2, 'rgba(255, 235, 180, 0.3)');
    sunReflection.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sunReflection;
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    // Architectural White Cantilever Terraces & Hanging Gardens
    const numTerraces = Math.floor(h / terraceStep);
    for (let i = 2; i < numTerraces - 1; i++) {
      let ty = y + i * terraceStep + (slantedTop * (1 - 0.5));
      let isEven = i % 2 === 0;
      let terraceWidth = isEven ? w * 0.88 : w * 0.72;
      let tx = isEven ? x + (w - terraceWidth) * 0.2 : x + (w - terraceWidth) * 0.8;
      let th = 7;

      // Slab shadow
      ctx.fillStyle = 'rgba(10, 25, 40, 0.35)';
      ctx.fillRect(tx - 2, ty + th, terraceWidth + 4, 3);

      // White architectural concrete terrace edge
      ctx.fillStyle = '#f0f5f7';
      ctx.beginPath();
      ctx.roundRect(tx, ty, terraceWidth, th, [2, 2, 0, 0]);
      ctx.fill();

      // Glass balustrade
      ctx.fillStyle = 'rgba(200, 240, 255, 0.5)';
      ctx.fillRect(tx, ty - 6, terraceWidth, 6);
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.lineWidth = 0.6;
      ctx.strokeRect(tx, ty - 6, terraceWidth, 6);

      // Cascade of lush greenery spilling over
      const foliageDensity = Math.floor(terraceWidth * 1.3);
      drawFoliageCluster(tx + terraceWidth * 0.5, ty - 2, terraceWidth * 0.48, foliageDensity, greens, 14);

      // Occasional floral accent
      if (i % 3 === 0) {
        drawFoliageCluster(tx + terraceWidth * (0.3 + random() * 0.4), ty + 1, 6, 8, flowerTints, 6);
      }

      // Vertical hanging vines drooping down
      const numVines = Math.floor(terraceWidth / 12);
      for (let v = 0; v < numVines; v++) {
        let vx = tx + 4 + v * 12 + random() * 4;
        let vineLength = 8 + random() * 16;
        ctx.strokeStyle = greens[Math.floor(random() * greens.length)];
        ctx.lineWidth = 1.2 + random() * 0.8;
        ctx.beginPath();
        ctx.moveTo(vx, ty + th);
        ctx.bezierCurveTo(
          vx - 2 + random() * 4, ty + th + vineLength * 0.4,
          vx - 2 + random() * 4, ty + th + vineLength * 0.8,
          vx + (random() - 0.5) * 4, ty + th + vineLength
        );
        ctx.stroke();

        // Little leaf droplets along vine
        ctx.fillStyle = greens[Math.floor(random() * greens.length)];
        ctx.beginPath();
        ctx.arc(vx, ty + th + vineLength, 1.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Top Crown Garden
    let crownW = w * 0.9;
    let crownX = x + (w - crownW) / 2;
    drawFoliageCluster(crownX + crownW / 2, y + slantedTop * 0.5 - 6, crownW * 0.45, 60, greens, 10);

    // Tower rim highlight
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y + slantedTop);
    ctx.lineTo(x + w, y);
    ctx.lineTo(x + w, y + h);
    ctx.stroke();

    ctx.restore();
  }

  // Draw Primary Skyscraper cluster
  // Tower 1 (Midground left)
  drawSkyscraper({
    x: 45, y: 110, w: 90, h: 360,
    slantedTop: 22,
    terraceStep: 19,
    glassHue: 200
  });

  // Tower 2 (Background center-left)
  drawSkyscraper({
    x: 140, y: 80, w: 75, h: 390,
    slantedTop: -15,
    terraceStep: 18,
    glassHue: 208
  });

  // Tower 3 (Hero vertical forest tower - soaring front center)
  drawSkyscraper({
    x: 215, y: 40, w: 125, h: 440,
    slantedTop: 30,
    terraceStep: 20,
    glassHue: 202
  });

  // Tower 4 (Hero vertical forest tower 2 - sleek faceted front right)
  drawSkyscraper({
    x: 345, y: 65, w: 110, h: 420,
    slantedTop: -28,
    terraceStep: 17,
    glassHue: 195
  });

  // Tower 5 (Far right sleek companion)
  drawSkyscraper({
    x: 440, y: 130, w: 85, h: 360,
    slantedTop: 15,
    terraceStep: 19,
    glassHue: 210
  });

  // --- 4. CONNECTING SKYBRIDGES & ORGANIC LIVING BRIDGES ---
  function drawSkybridge(x1, y1, x2, y2, thickness) {
    ctx.save();
    // Glass tube bridge
    const grad = ctx.createLinearGradient(x1, y1, x2, y2);
    grad.addColorStop(0, 'rgba(255, 255, 255, 0.85)');
    grad.addColorStop(0.5, 'rgba(190, 235, 250, 0.75)');
    grad.addColorStop(1, 'rgba(255, 255, 255, 0.85)');

    ctx.strokeStyle = grad;
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(
      (x1 + x2) / 2, y1 + 10,
      (x1 + x2) / 2, y2 + 10,
      x2, y2
    );
    ctx.stroke();

    // Handrail structure
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - thickness / 2);
    ctx.bezierCurveTo(
      (x1 + x2) / 2, y1 + 10 - thickness / 2,
      (x1 + x2) / 2, y2 + 10 - thickness / 2,
      x2, y2 - thickness / 2
    );
    ctx.stroke();

    // Green foliage spilling over bridge top
    let steps = 18;
    for (let s = 0; s <= steps; s++) {
      let t = s / steps;
      let bx = Math.pow(1 - t, 2) * x1 + 2 * (1 - t) * t * ((x1 + x2) / 2) + Math.pow(t, 2) * x2;
      let by = Math.pow(1 - t, 2) * y1 + 2 * (1 - t) * t * ((y1 + y2) / 2 + 10) + Math.pow(t, 2) * y2;
      ctx.fillStyle = greens[Math.floor(random() * greens.length)];
      ctx.beginPath();
      ctx.arc(bx, by - thickness / 2 + random() * 3, 2 + random() * 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Render skybridges connecting the towers
  drawSkybridge(135, 210, 215, 230, 9);
  drawSkybridge(340, 195, 280, 275, 10);
  drawSkybridge(345, 310, 440, 290, 8);

  // --- 5. FOREGROUND LUSH CANOPY & WINDING PATHWAYS ---
  // Lower urban forest deck & walkways
  const groundY = 400;

  // Ground gradient
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
  groundGrad.addColorStop(0, '#1c4a2a');
  groundGrad.addColorStop(0.4, '#153920');
  groundGrad.addColorStop(1, '#0c2414');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.rect(0, groundY, width, height - groundY);
  ctx.fill();

  // Winding elevated illuminated pedestrian pathways
  ctx.save();
  ctx.shadowColor = 'rgba(255, 255, 255, 0.4)';
  ctx.shadowBlur = 8;
  ctx.strokeStyle = '#e2f1ec';
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(-10, 480);
  ctx.bezierCurveTo(120, 460, 160, 430, 250, 450);
  ctx.bezierCurveTo(340, 470, 400, 430, 520, 460);
  ctx.stroke();

  // Second intertwining path
  ctx.strokeStyle = '#cbe4db';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(80, 520);
  ctx.bezierCurveTo(160, 480, 210, 490, 310, 460);
  ctx.bezierCurveTo(390, 430, 440, 490, 490, 520);
  ctx.stroke();

  // Pathway center lane dashes
  ctx.strokeStyle = '#62bb9b';
  ctx.lineWidth = 1.5;
  ctx.setLineDash([5, 6]);
  ctx.beginPath();
  ctx.moveTo(-10, 480);
  ctx.bezierCurveTo(120, 460, 160, 430, 250, 450);
  ctx.bezierCurveTo(340, 470, 400, 430, 520, 460);
  ctx.stroke();
  ctx.restore();

  // Dense foreground tree canopies (layered for rich 3D depth)
  function drawTree(tx, ty, crownRadius, baseColorIdx) {
    // Trunk
    ctx.strokeStyle = '#342618';
    ctx.lineWidth = crownRadius * 0.22;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(tx, ty + crownRadius);
    ctx.lineTo(tx, ty);
    ctx.stroke();

    // Canopy layers
    const numSubBlobs = 14;
    for (let k = 0; k < numSubBlobs; k++) {
      let ang = (k / numSubBlobs) * Math.PI * 2;
      let rOffset = (k % 2 === 0 ? 0.8 : 1) * crownRadius;
      let bx = tx + Math.cos(ang) * (rOffset * 0.6);
      let by = ty + Math.sin(ang) * (rOffset * 0.45);
      let rad = crownRadius * (0.45 + random() * 0.35);

      const grad = ctx.createRadialGradient(bx - rad * 0.3, by - rad * 0.3, 1, bx, by, rad);
      let c1 = greens[(baseColorIdx + k) % greens.length];
      let c2 = greens[(baseColorIdx + k + 3) % greens.length];
      grad.addColorStop(0, c1);
      grad.addColorStop(1, c2);

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(bx, by, rad, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Background tree layer
  for (let x = 0; x <= width + 30; x += 32) {
    let ty = 390 + Math.sin(x * 0.05) * 15 + random() * 12;
    drawTree(x, ty, 20 + random() * 8, Math.floor(random() * greens.length));
  }

  // Foreground tree layer
  for (let x = -15; x <= width + 40; x += 40) {
    let ty = 430 + Math.cos(x * 0.04) * 18 + random() * 15;
    drawTree(x, ty, 26 + random() * 10, Math.floor(random() * greens.length));
  }

  // Ultra-foreground bottom edge canopy framing
  for (let x = 0; x <= width + 50; x += 48) {
    drawTree(x, 485 + random() * 15, 34 + random() * 8, 4);
  }

  // --- 6. ATMOSPHERIC SUN RAYS & OPTICAL FLARES ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Volumetric Sunbeams piercing through towers
  const numBeams = 7;
  for (let b = 0; b < numBeams; b++) {
    let angle = 0.65 + (b / numBeams) * 0.45;
    let beamGrad = ctx.createLinearGradient(sunX, sunY, sunX - Math.cos(angle) * 500, sunY + Math.sin(angle) * 500);
    beamGrad.addColorStop(0, 'rgba(255, 250, 210, 0.28)');
    beamGrad.addColorStop(0.5, 'rgba(255, 240, 200, 0.12)');
    beamGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX - Math.cos(angle - 0.035) * 600, sunY + Math.sin(angle - 0.035) * 600);
    ctx.lineTo(sunX - Math.cos(angle + 0.035) * 600, sunY + Math.sin(angle + 0.035) * 600);
    ctx.closePath();
    ctx.fill();
  }

  // Brilliant Sun Glint on hero tower edge
  const glintX = 345;
  const glintY = 160;
  const glintGrad = ctx.createRadialGradient(glintX, glintY, 0, glintX, glintY, 45);
  glintGrad.addColorStop(0, 'rgba(255, 255, 255, 1)');
  glintGrad.addColorStop(0.2, 'rgba(255, 245, 200, 0.7)');
  glintGrad.addColorStop(0.5, 'rgba(255, 220, 160, 0.25)');
  glintGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = glintGrad;
  ctx.beginPath();
  ctx.arc(glintX, glintY, 45, 0, Math.PI * 2);
  ctx.fill();

  // Cross star flare
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(glintX - 35, glintY);
  ctx.lineTo(glintX + 35, glintY);
  ctx.moveTo(glintX, glintY - 35);
  ctx.lineTo(glintX, glintY + 35);
  ctx.stroke();

  ctx.restore();

  // --- 7. BIRDS IN FLIGHT (Harmonious nature returning to the city) ---
  ctx.save();
  ctx.strokeStyle = 'rgba(40, 80, 110, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.lineCap = 'round';
  const birds = [
    { x: 180, y: 70, s: 5.5 },
    { x: 195, y: 62, s: 4.5 },
    { x: 212, y: 68, s: 4.0 },
    { x: 165, y: 82, s: 3.5 },
    { x: 285, y: 110, s: 4.0 },
    { x: 300, y: 104, s: 3.2 }
  ];
  birds.forEach(b => {
    ctx.beginPath();
    ctx.arc(b.x - b.s * 0.7, b.y, b.s, Math.PI * 1.25, Math.PI * 1.95);
    ctx.arc(b.x + b.s * 0.7, b.y, b.s, Math.PI * 1.05, Math.PI * 1.75);
    ctx.stroke();
  });
  ctx.restore();

  // --- 8. SUBTLE VIGNETTE & POLISH ---
  ctx.save();
  const vignette = ctx.createRadialGradient(width / 2, height / 2, 220, width / 2, height / 2, 380);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(0, 20, 30, 0.05)');
  vignette.addColorStop(1, 'rgba(0, 30, 40, 0.3)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}