async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- 1. DRAMATIC TWILIGHT SKY ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 360);
  skyGrad.addColorStop(0.0, '#0c1228');
  skyGrad.addColorStop(0.25, '#1e1b4b');
  skyGrad.addColorStop(0.45, '#3b1d42');
  skyGrad.addColorStop(0.65, '#6b263d');
  skyGrad.addColorStop(0.80, '#a23e2f');
  skyGrad.addColorStop(0.92, '#de6e32');
  skyGrad.addColorStop(1.0, '#f9a84d');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 360);

  // Distant stars in upper atmosphere
  for (let i = 0; i < 45; i++) {
    const sx = Math.sin(i * 123.45) * 240 + 256;
    const sy = Math.cos(i * 67.89) * 60 + 70;
    const sAlpha = (Math.sin(i * 91.2) * 0.5 + 0.5) * 0.7;
    ctx.fillStyle = `rgba(240, 245, 255, ${sAlpha})`;
    ctx.fillRect(sx, sy, 1.2, 1.2);
  }

  // Dramatic backlit clouds
  function drawCloud(cx, cy, rw, rh, color1, color2) {
    ctx.save();
    const grad = ctx.createLinearGradient(cx, cy - rh, cx, cy + rh);
    grad.addColorStop(0, color1);
    grad.addColorStop(1, color2);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - rw * 0.45, cy + rh * 0.15, rw * 0.65, rh * 0.75, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + rw * 0.45, cy + rh * 0.1, rw * 0.6, rh * 0.7, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - rw * 0.2, cy - rh * 0.25, rw * 0.5, rh * 0.6, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + rw * 0.25, cy - rh * 0.2, rw * 0.55, rh * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawCloud(120, 180, 160, 24, 'rgba(102, 45, 75, 0.45)', 'rgba(40, 20, 45, 0.65)');
  drawCloud(410, 140, 130, 20, 'rgba(130, 50, 70, 0.4)', 'rgba(50, 25, 55, 0.6)');
  drawCloud(80, 250, 140, 18, 'rgba(215, 110, 60, 0.35)', 'rgba(90, 35, 50, 0.6)');
  drawCloud(440, 230, 150, 22, 'rgba(235, 130, 70, 0.3)', 'rgba(110, 45, 55, 0.5)');

  // Low horizon mist glow
  const mistGrad = ctx.createLinearGradient(0, 280, 0, 360);
  mistGrad.addColorStop(0, 'rgba(255, 190, 110, 0.25)');
  mistGrad.addColorStop(1, 'rgba(255, 230, 170, 0.65)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 280, 512, 80);

  // --- 2. DISTANT MANHATTAN SKYLINE & HARBOR HORIZON ---
  ctx.fillStyle = 'rgba(45, 28, 52, 0.85)';
  const buildings = [
    [10, 310, 14, 45], [26, 298, 12, 57], [40, 318, 16, 37],
    [62, 285, 18, 70], [82, 305, 10, 50], [94, 270, 15, 85], // One World Trade spire hint
    [112, 315, 22, 40], [136, 300, 18, 55], [158, 312, 24, 43],
    [380, 315, 20, 40], [402, 290, 16, 65], [420, 308, 25, 47],
    [448, 280, 18, 75], [468, 310, 14, 45], [484, 295, 22, 60]
  ];
  buildings.forEach(([x, y, w, h]) => {
    ctx.fillRect(x, y, w, h);
    if (h > 65) {
      ctx.beginPath();
      ctx.moveTo(x + w / 2, y - 18);
      ctx.lineTo(x + w / 2, y);
      ctx.strokeStyle = 'rgba(45, 28, 52, 0.85)';
      ctx.lineWidth = 1.5;
      ctx.stroke();
    }
    // Tiny sunset glints on glass
    if (Math.random() > 0.3) {
      ctx.fillStyle = 'rgba(255, 220, 150, 0.4)';
      ctx.fillRect(x + w * 0.3, y + h * 0.25, 2, 2);
      ctx.fillStyle = 'rgba(45, 28, 52, 0.85)';
    }
  });

  // Distant Verrazzano / Brooklyn bridge cables in the hazy distance
  ctx.strokeStyle = 'rgba(70, 40, 60, 0.4)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 335);
  ctx.quadraticCurveTo(50, 342, 100, 345);
  ctx.stroke();

  // --- 3. HARBOR WATER WITH REFLECTIONS ---
  const waterGrad = ctx.createLinearGradient(0, 355, 0, 512);
  waterGrad.addColorStop(0, '#1c1b33');
  waterGrad.addColorStop(0.2, '#18243b');
  waterGrad.addColorStop(0.5, '#13283a');
  waterGrad.addColorStop(1.0, '#0a1622');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 355, 512, 157);

  // Sunset & Torch reflection trails on water
  function drawRipples() {
    for (let y = 358; y < 512; y += 3) {
      const depth = (y - 355) / 157;
      const width = 20 + depth * 140;
      const xCenter = 330 - depth * 30; // Aligns with torch above
      const alpha = (1 - depth * 0.7) * 0.35;
      
      // Warm torch shimmer
      ctx.fillStyle = `rgba(255, 195, 100, ${alpha})`;
      const rx = xCenter + (Math.sin(y * 0.3) * 18);
      const rw = (Math.sin(y * 0.8) * 0.5 + 0.5) * width;
      ctx.fillRect(rx - rw / 2, y, rw, 1.2);

      // Sunset horizon glow reflection on left
      const sunAlpha = (1 - depth) * 0.25;
      ctx.fillStyle = `rgba(245, 120, 60, ${sunAlpha})`;
      const sx = 120 + Math.cos(y * 0.25) * 15;
      ctx.fillRect(sx - 35, y, 70, 1.0);

      // Cool dark chop waves
      ctx.fillStyle = `rgba(8, 15, 25, ${0.3 + depth * 0.3})`;
      ctx.fillRect(Math.sin(y * 0.5) * 200 + 200, y + 1.2, 45, 1);
    }
  }
  drawRipples();

  // Distant harbor buoy light
  ctx.fillStyle = '#ff3322';
  ctx.beginPath();
  ctx.arc(70, 372, 1.8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 50, 30, 0.25)';
  ctx.fillRect(68, 374, 4, 12);

  // --- 4. PEDESTAL & FORT WOOD BASE ---
  // Shadow and sunset light palettes for stone
  const stoneShade = '#1a2228';
  const stoneMid = '#2d3b44';
  const stoneWarm = '#614842';
  const stoneLit = '#996f5b';

  // Lower stone bastion / star fort parapet
  ctx.fillStyle = stoneShade;
  ctx.beginPath();
  ctx.moveTo(110, 512);
  ctx.lineTo(135, 465);
  ctx.lineTo(195, 460);
  ctx.lineTo(240, 480);
  ctx.lineTo(330, 475);
  ctx.lineTo(390, 455);
  ctx.lineTo(440, 512);
  ctx.closePath();
  ctx.fill();

  // Pedestal Lower Block (Rusticated Granite)
  const pedLower = ctx.createLinearGradient(160, 0, 360, 0);
  pedLower.addColorStop(0, stoneLit);
  pedLower.addColorStop(0.35, stoneWarm);
  pedLower.addColorStop(0.7, stoneMid);
  pedLower.addColorStop(1, stoneShade);
  ctx.fillStyle = pedLower;
  ctx.fillRect(165, 420, 185, 45);

  // Stone rustication grooves
  ctx.strokeStyle = 'rgba(15, 20, 25, 0.7)';
  ctx.lineWidth = 1.2;
  for (let py = 428; py < 465; py += 8) {
    ctx.beginPath();
    ctx.moveTo(165, py);
    ctx.lineTo(350, py);
    ctx.stroke();
  }

  // Cornice molding
  ctx.fillStyle = '#3a444c';
  ctx.fillRect(155, 412, 205, 8);
  ctx.fillStyle = '#8f6854';
  ctx.fillRect(155, 412, 45, 3); // sunset highlight on cornice edge

  // Upper Classical Shaft with colonnade/pilasters
  const pedUpper = ctx.createLinearGradient(175, 0, 340, 0);
  pedUpper.addColorStop(0, '#7a5a4c');
  pedUpper.addColorStop(0.3, '#43434c');
  pedUpper.addColorStop(0.7, '#2b313a');
  pedUpper.addColorStop(1, '#1b2026');
  ctx.fillStyle = pedUpper;
  ctx.fillRect(180, 365, 155, 47);

  // Architectural pilaster details on pedestal
  const pilasters = [190, 215, 245, 275, 305, 325];
  pilasters.forEach((px, idx) => {
    ctx.fillStyle = idx < 2 ? 'rgba(180, 130, 110, 0.45)' : 'rgba(20, 25, 32, 0.6)';
    ctx.fillRect(px, 368, 8, 42);
  });

  // Pedestal Balcony & Statue Base Platform
  ctx.fillStyle = '#1c2228';
  ctx.fillRect(170, 355, 175, 10);
  ctx.fillStyle = '#a67c66';
  ctx.fillRect(170, 355, 35, 3); // Rim light on pedestal rim

  // --- 5. THE STATUE OF LIBERTY (COPPER VERDIGRIS PATINA) ---
  // Palette: Deep weathered verdigris teal, oxidised copper shadows,
  // warm sunset rim on left, fiery torch rim on upper right.
  const copperDark = '#142a2a';
  const copperShadow = '#1f3e3c';
  const copperMid = '#32625d';
  const copperVerdigris = '#4d8881';
  const copperPale = '#76b1a8';
  const copperHighlight = '#a3ded6';
  const sunsetRim = '#f29b52';
  const torchGold = '#ffe894';

  ctx.save();

  // Helper for applying subtle texture/patina mottling
  function addPatinaNoise(x, y, w, h, amount) {
    ctx.save();
    ctx.fillStyle = 'rgba(120, 190, 175, 0.15)';
    for (let i = 0; i < amount; i++) {
      const nx = x + Math.random() * w;
      const ny = y + Math.random() * h;
      ctx.fillRect(nx, ny, 1.5, 1.5);
    }
    ctx.restore();
  }

  // --- A. DRAPERY / ROBES (LOWER BODY) ---
  // Huge classical folds flowing from waist down to pedestal
  ctx.beginPath();
  ctx.moveTo(215, 280); // waist left
  ctx.bezierCurveTo(200, 310, 185, 335, 180, 355); // skirt left hem
  ctx.lineTo(335, 355); // skirt right hem
  ctx.bezierCurveTo(330, 330, 315, 305, 305, 275); // waist right
  ctx.closePath();

  const robeGrad = ctx.createLinearGradient(180, 300, 335, 300);
  robeGrad.addColorStop(0, copperVerdigris);
  robeGrad.addColorStop(0.2, copperMid);
  robeGrad.addColorStop(0.6, copperShadow);
  robeGrad.addColorStop(1, copperDark);
  ctx.fillStyle = robeGrad;
  ctx.fill();

  // Sculptural Deep Folds (Chiaroscuro drapery)
  function drawRobeFold(p1, c1, c2, p2, width, color) {
    ctx.beginPath();
    ctx.moveTo(p1[0], p1[1]);
    ctx.bezierCurveTo(c1[0], c1[1], c2[0], c2[1], p2[0], p2[1]);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.stroke();
  }

  // Deep shadow folds
  const shadowFolds = [
    [[225, 280], [215, 315], [200, 335], [195, 355], 9, '#122424'],
    [[245, 282], [235, 310], [225, 335], [220, 355], 11, '#112222'],
    [[270, 280], [265, 310], [260, 335], [255, 355], 13, '#0f1e1e'],
    [[295, 280], [295, 310], [290, 335], [285, 355], 10, '#102121'],
    [[315, 285], [318, 315], [315, 335], [310, 355], 8, '#0d1a1a']
  ];
  shadowFolds.forEach(([p1, c1, c2, p2, w, col]) => drawRobeFold(p1, c1, c2, p2, w, col));

  // Light crests on drapery folds (verdigris highlights)
  const lightFolds = [
    [[220, 280], [210, 315], [192, 335], [188, 355], 4, copperPale],
    [[238, 282], [228, 310], [215, 335], [212, 355], 5, copperPale],
    [[260, 280], [252, 310], [245, 335], [242, 355], 5.5, copperVerdigris],
    [[282, 280], [280, 310], [275, 335], [272, 355], 4.5, copperMid],
    [[305, 282], [308, 310], [302, 335], [298, 355], 3.5, copperMid]
  ];
  lightFolds.forEach(([p1, c1, c2, p2, w, col]) => drawRobeFold(p1, c1, c2, p2, w, col));

  // Sunset rim light on left robe edge
  drawRobeFold([212, 280], [198, 310], [184, 335], [180, 355], 3.5, sunsetRim);
  drawRobeFold([213, 280], [199, 310], [185, 335], [181, 355], 1.5, '#ffd1a4');

  // Broken shackles & chain at feet (hint of symbol)
  ctx.strokeStyle = '#61483b'; // raw oxidized bronze/copper
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(220, 354, 4, 0, Math.PI * 1.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(227, 354, 3.5, Math.PI * 0.5, Math.PI * 2);
  ctx.stroke();

  // --- B. TORSO & DRAPED STOLA / CHITON ---
  ctx.beginPath();
  ctx.moveTo(225, 220); // left shoulder
  ctx.bezierCurveTo(215, 240, 210, 260, 215, 282); // left flank
  ctx.lineTo(305, 278); // waist right
  ctx.bezierCurveTo(305, 250, 300, 235, 288, 220); // right shoulder
  ctx.bezierCurveTo(260, 228, 245, 228, 225, 220); // neckline
  ctx.closePath();

  const torsoGrad = ctx.createLinearGradient(215, 240, 310, 240);
  torsoGrad.addColorStop(0, copperVerdigris);
  torsoGrad.addColorStop(0.35, copperMid);
  torsoGrad.addColorStop(0.75, copperShadow);
  torsoGrad.addColorStop(1, copperDark);
  ctx.fillStyle = torsoGrad;
  ctx.fill();

  // Diagonal mantle drape across chest (from left shoulder across right torso)
  ctx.beginPath();
  ctx.moveTo(228, 222);
  ctx.bezierCurveTo(240, 245, 270, 262, 305, 276);
  ctx.lineTo(302, 282);
  ctx.bezierCurveTo(265, 268, 235, 250, 222, 224);
  ctx.closePath();
  ctx.fillStyle = copperPale;
  ctx.fill();

  // Shading under the chest drape
  ctx.beginPath();
  ctx.moveTo(225, 228);
  ctx.bezierCurveTo(245, 252, 275, 270, 305, 283);
  ctx.lineTo(303, 289);
  ctx.bezierCurveTo(268, 275, 240, 256, 223, 232);
  ctx.closePath();
  ctx.fillStyle = copperDark;
  ctx.fill();

  // Sunset rim on left shoulder/arm
  ctx.strokeStyle = sunsetRim;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(225, 220);
  ctx.bezierCurveTo(216, 240, 212, 260, 215, 282);
  ctx.stroke();

  // --- C. LEFT ARM & THE TABLET OF LAW (TABULA ANSATA) ---
  // Left upper arm angled forward holding the tablet
  ctx.beginPath();
  ctx.moveTo(220, 228);
  ctx.bezierCurveTo(202, 242, 195, 260, 198, 278);
  ctx.bezierCurveTo(205, 280, 215, 275, 220, 265);
  ctx.bezierCurveTo(215, 252, 218, 238, 224, 228);
  ctx.closePath();
  ctx.fillStyle = copperMid;
  ctx.fill();

  // Tablet: Keystone / ansated tablet held against chest
  ctx.save();
  ctx.translate(202, 265);
  ctx.rotate(-0.18); // slight forward tilt

  // Tablet Drop Shadow
  ctx.fillStyle = 'rgba(10, 20, 20, 0.7)';
  ctx.fillRect(-1, 1, 26, 38);

  // Tablet Face
  const tabGrad = ctx.createLinearGradient(0, 0, 24, 0);
  tabGrad.addColorStop(0, copperHighlight);
  tabGrad.addColorStop(0.3, copperPale);
  tabGrad.addColorStop(0.8, copperMid);
  tabGrad.addColorStop(1, copperShadow);
  ctx.fillStyle = tabGrad;
  ctx.fillRect(0, 0, 24, 36);

  // Tablet ears (ansae)
  ctx.fillRect(-2, 2, 2, 8);
  ctx.fillRect(24, 2, 2, 8);

  // Inscription suggestions: JULY IV MDCCLXXVI
  ctx.strokeStyle = 'rgba(20, 45, 42, 0.75)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  // Line 1: JULY IV
  ctx.moveTo(4, 11); ctx.lineTo(20, 11);
  // Line 2: MDCCL
  ctx.moveTo(3, 19); ctx.lineTo(21, 19);
  // Line 3: XXVI
  ctx.moveTo(5, 27); ctx.lineTo(19, 27);
  ctx.stroke();

  // Sunset gold rim on tablet outer edge
  ctx.fillStyle = sunsetRim;
  ctx.fillRect(0, 0, 1.8, 36);

  ctx.restore();

  // Left hand fingers clasping the bottom of the tablet
  ctx.fillStyle = copperPale;
  for (let f = 0; f < 4; f++) {
    ctx.beginPath();
    ctx.ellipse(206 + f * 4.5, 298 - f * 1.2, 2.2, 4, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = copperDark;
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  // --- D. NECK, HEAD, CLASSICAL FEATURES & FLOWING HAIR ---
  // Neck
  ctx.beginPath();
  ctx.moveTo(246, 222);
  ctx.lineTo(248, 196);
  ctx.lineTo(266, 196);
  ctx.lineTo(268, 222);
  ctx.closePath();
  const neckGrad = ctx.createLinearGradient(246, 205, 268, 205);
  neckGrad.addColorStop(0, copperPale);
  neckGrad.addColorStop(0.4, copperMid);
  neckGrad.addColorStop(1, copperShadow);
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Sternocleidomastoid muscle shadow
  ctx.strokeStyle = copperDark;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(254, 198);
  ctx.lineTo(260, 220);
  ctx.stroke();

  // Head Silhouette (Classical Greco-Roman profile / 3/4 pose gazing left)
  ctx.beginPath();
  ctx.moveTo(242, 190); // chin
  ctx.bezierCurveTo(238, 185, 237, 180, 239, 175); // lips & nose tip
  ctx.bezierCurveTo(240, 168, 242, 162, 246, 156); // brow & forehead
  ctx.bezierCurveTo(258, 150, 272, 152, 278, 162); // cranium / hair back
  ctx.bezierCurveTo(282, 172, 278, 185, 270, 192); // jawline
  ctx.closePath();

  const faceGrad = ctx.createLinearGradient(238, 170, 278, 170);
  faceGrad.addColorStop(0, copperHighlight);
  faceGrad.addColorStop(0.35, copperVerdigris);
  faceGrad.addColorStop(0.7, copperMid);
  faceGrad.addColorStop(1, copperDark);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Classical facial features (calm, noble, resolute)
  ctx.fillStyle = copperDark;
  ctx.strokeStyle = copperDark;
  ctx.lineWidth = 1.2;

  // Eye and brow
  ctx.beginPath(); // brow
  ctx.moveTo(243, 165);
  ctx.quadraticCurveTo(248, 162, 254, 165);
  ctx.stroke();

  ctx.beginPath(); // upper lid
  ctx.moveTo(244, 168);
  ctx.quadraticCurveTo(248, 166, 252, 169);
  ctx.stroke();

  ctx.fillStyle = copperShadow;
  ctx.beginPath(); // eye shadow / pupil
  ctx.arc(248, 168.5, 1.2, 0, Math.PI * 2);
  ctx.fill();

  // Strong Greek nose
  ctx.beginPath();
  ctx.moveTo(245, 164);
  ctx.lineTo(241, 173);
  ctx.lineTo(244, 174);
  ctx.stroke();

  // Noble mouth & chin cleft
  ctx.beginPath();
  ctx.moveTo(242, 178);
  ctx.lineTo(246, 178.5);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(243, 181);
  ctx.lineTo(245, 181.5);
  ctx.stroke();

  // Sunset rim light along front profile (forehead, nose, lips, chin)
  ctx.strokeStyle = sunsetRim;
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(246, 156);
  ctx.lineTo(242, 165);
  ctx.lineTo(239, 174);
  ctx.lineTo(242, 178);
  ctx.lineTo(241, 184);
  ctx.lineTo(243, 190);
  ctx.stroke();

  // Classical Wavy Hair (parted in center, gathered back)
  ctx.strokeStyle = copperShadow;
  ctx.lineWidth = 2.2;
  const hairStrands = [
    [[248, 158], [255, 162], [266, 166], [274, 172]],
    [[250, 162], [260, 168], [268, 174], [275, 182]],
    [[252, 168], [262, 175], [269, 184], [272, 192]],
    [[268, 182], [272, 190], [274, 198], [272, 206]] // hair coil falling to shoulder
  ];
  hairStrands.forEach(([p0, c0, c1, p1]) => {
    ctx.beginPath();
    ctx.moveTo(p0[0], p0[1]);
    ctx.bezierCurveTo(c0[0], c0[1], c1[0], c1[1], p1[0], p1[1]);
    ctx.stroke();
  });

  // --- E. THE DIADEM / RADIANT CROWN (7 SPIKES) ---
  // Crown Band with 25 miniature windows
  ctx.save();
  ctx.beginPath();
  ctx.arc(258, 158, 18, Math.PI * 0.85, Math.PI * 1.95);
  ctx.lineWidth = 6;
  ctx.strokeStyle = copperMid;
  ctx.stroke();

  // Golden / lit crown rim
  ctx.lineWidth = 1.5;
  ctx.strokeStyle = torchGold;
  ctx.stroke();

  // The 25 tiny arched windows of the crown
  ctx.fillStyle = '#ffde8a';
  for (let w = 0; w < 12; w++) {
    const angle = Math.PI * 0.95 + w * 0.08;
    const wx = 258 + Math.cos(angle) * 18;
    const wy = 158 + Math.sin(angle) * 18;
    ctx.fillRect(wx - 1, wy - 1.2, 1.8, 2.2);
  }

  // The 7 Radiating Nimbus Spikes (representing the 7 seas and 7 continents)
  // Angles radiating outward from center (258, 160)
  const spikeAngles = [-2.45, -2.1, -1.75, -1.4, -1.05, -0.7, -0.35];
  spikeAngles.forEach((ang, idx) => {
    const baseLen = 19;
    const tipLen = idx === 3 ? 46 : (idx === 2 || idx === 4 ? 42 : 36);
    const halfWidth = 0.06;

    const bx1 = 258 + Math.cos(ang - halfWidth) * baseLen;
    const by1 = 158 + Math.sin(ang - halfWidth) * baseLen;
    const bx2 = 258 + Math.cos(ang + halfWidth) * baseLen;
    const by2 = 158 + Math.sin(ang + halfWidth) * baseLen;
    const tx = 258 + Math.cos(ang) * tipLen;
    const ty = 158 + Math.sin(ang) * tipLen;

    ctx.beginPath();
    ctx.moveTo(bx1, by1);
    ctx.lineTo(tx, ty);
    ctx.lineTo(bx2, by2);
    ctx.closePath();

    // Shading on each spike: lit side facing torch/sunset
    const spikeGrad = ctx.createLinearGradient(bx1, by1, bx2, by2);
    spikeGrad.addColorStop(0, idx < 3 ? sunsetRim : copperVerdigris);
    spikeGrad.addColorStop(0.5, copperPale);
    spikeGrad.addColorStop(1, idx >= 3 ? torchGold : copperShadow);
    ctx.fillStyle = spikeGrad;
    ctx.fill();

    // Sharp central ridge line
    ctx.beginPath();
    ctx.moveTo((bx1 + bx2) / 2, (by1 + by2) / 2);
    ctx.lineTo(tx, ty);
    ctx.strokeStyle = idx >= 3 ? '#fff5cc' : '#fcd0a1';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  });
  ctx.restore();

  // --- F. RAISED RIGHT ARM & SHOULDER ---
  // Right shoulder gathering draped fabric
  ctx.beginPath();
  ctx.moveTo(282, 222);
  ctx.bezierCurveTo(294, 215, 305, 198, 302, 180); // upper arm outer
  ctx.bezierCurveTo(295, 182, 288, 192, 280, 205); // bicep inner
  ctx.closePath();
  ctx.fillStyle = copperMid;
  ctx.fill();

  // Flowing sleeve drapery cascading from raised arm
  ctx.beginPath();
  ctx.moveTo(298, 190);
  ctx.bezierCurveTo(285, 215, 275, 240, 280, 265);
  ctx.bezierCurveTo(290, 255, 302, 235, 304, 210);
  ctx.closePath();
  const sleeveGrad = ctx.createLinearGradient(280, 230, 304, 230);
  sleeveGrad.addColorStop(0, copperVerdigris);
  sleeveGrad.addColorStop(0.5, copperMid);
  sleeveGrad.addColorStop(1, copperDark);
  ctx.fillStyle = sleeveGrad;
  ctx.fill();

  // Forearm reaching diagonally up toward torch
  ctx.beginPath();
  ctx.moveTo(300, 185); // elbow outer
  ctx.lineTo(332, 118); // wrist outer
  ctx.lineTo(323, 115); // wrist inner
  ctx.lineTo(288, 188); // elbow inner
  ctx.closePath();

  const armGrad = ctx.createLinearGradient(290, 180, 335, 120);
  armGrad.addColorStop(0, copperShadow);
  armGrad.addColorStop(0.5, copperMid);
  armGrad.addColorStop(0.85, copperPale);
  armGrad.addColorStop(1, copperHighlight);
  ctx.fillStyle = armGrad;
  ctx.fill();

  // Torch rim light highlighting muscular forearm
  ctx.strokeStyle = torchGold;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(300, 185);
  ctx.lineTo(332, 118);
  ctx.stroke();

  // Hand / fingers wrapped around torch handle
  ctx.fillStyle = copperPale;
  ctx.beginPath();
  ctx.ellipse(330, 114, 5, 7, 0.4, 0, Math.PI * 2);
  ctx.fill();

  // Defined fingers clasping
  ctx.strokeStyle = copperDark;
  ctx.lineWidth = 1;
  for (let fg = 0; fg < 4; fg++) {
    ctx.beginPath();
    ctx.arc(331 - fg * 1.5, 111 + fg * 2.8, 2.5, -0.5, Math.PI * 0.7);
    ctx.stroke();
  }

  // --- G. THE BEACON OF FREEDOM (THE GOLDEN TORCH) ---
  const torchX = 338;
  const torchY = 78;

  // Torch handle (cylindrical copper shaft)
  ctx.fillStyle = copperShadow;
  ctx.fillRect(328, 102, 6, 24);
  ctx.fillStyle = torchGold;
  ctx.fillRect(332, 102, 2, 24); // specular line on handle

  // Torch Gallery / Balcony (ornate railing and fluted bottom)
  // Lower cup
  ctx.beginPath();
  ctx.moveTo(325, 104);
  ctx.lineTo(343, 104);
  ctx.lineTo(347, 94);
  ctx.lineTo(321, 94);
  ctx.closePath();
  ctx.fillStyle = copperMid;
  ctx.fill();

  // Balcony gallery platform
  ctx.fillStyle = '#1a1815';
  ctx.fillRect(318, 92, 32, 3);
  ctx.fillStyle = torchGold;
  ctx.fillRect(318, 92, 32, 1);

  // Delicate gallery railing posts
  ctx.strokeStyle = '#2d2820';
  ctx.lineWidth = 1;
  for (let r = 320; r <= 348; r += 4) {
    ctx.beginPath();
    ctx.moveTo(r, 92);
    ctx.lineTo(r, 87);
    ctx.stroke();
  }
  ctx.fillRect(318, 87, 32, 1.5); // top rail

  // Gilded / Lit Flame Structure (Copper clad covered in 24k gold leaf)
  // Sculptured organic flame shape
  ctx.beginPath();
  ctx.moveTo(334, 87); // flame base
  ctx.bezierCurveTo(322, 82, 318, 70, 328, 58); // left billowing curve
  ctx.bezierCurveTo(330, 48, 334, 40, 336, 32); // spire tip
  ctx.bezierCurveTo(342, 45, 348, 54, 346, 64); // right dip
  ctx.bezierCurveTo(354, 68, 355, 78, 342, 87); // right bulb
  ctx.closePath();

  const flameGrad = ctx.createRadialGradient(335, 62, 2, 335, 62, 28);
  flameGrad.addColorStop(0, '#ffffff');
  flameGrad.addColorStop(0.2, '#fff6a8');
  flameGrad.addColorStop(0.45, '#ffd242');
  flameGrad.addColorStop(0.75, '#f58d1f');
  flameGrad.addColorStop(1.0, '#b83b11');
  ctx.fillStyle = flameGrad;
  ctx.fill();

  // Internal flame licking tongue (brightest core)
  ctx.beginPath();
  ctx.moveTo(335, 84);
  ctx.bezierCurveTo(327, 78, 326, 68, 332, 58);
  ctx.bezierCurveTo(334, 52, 336, 42, 336, 35);
  ctx.bezierCurveTo(340, 48, 342, 60, 339, 72);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  ctx.restore();

  // --- 6. VOLUMETRIC LIGHT BEAMS, BLOOM & ATMOSPHERIC GLOW ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Major radiant bloom around torch
  const torchBloom = ctx.createRadialGradient(torchX, torchY - 18, 4, torchX, torchY - 18, 220);
  torchBloom.addColorStop(0.0, 'rgba(255, 255, 230, 0.95)');
  torchBloom.addColorStop(0.12, 'rgba(255, 220, 110, 0.75)');
  torchBloom.addColorStop(0.3, 'rgba(255, 160, 50, 0.45)');
  torchBloom.addColorStop(0.6, 'rgba(230, 90, 40, 0.18)');
  torchBloom.addColorStop(1.0, 'rgba(180, 40, 30, 0.0)');
  ctx.fillStyle = torchBloom;
  ctx.fillRect(0, 0, 512, 512);

  // God rays / Radiant volumetric shafts of liberty's light
  const numRays = 14;
  for (let i = 0; i < numRays; i++) {
    const angle = (i / numRays) * Math.PI * 2 + 0.2;
    const raySpread = 0.08 + (Math.sin(i * 1.7) * 0.5 + 0.5) * 0.06;
    const rayLength = 320 + Math.sin(i * 3.1) * 80;

    const rGrad = ctx.createRadialGradient(torchX, torchY - 18, 10, torchX, torchY - 18, rayLength);
    rGrad.addColorStop(0, 'rgba(255, 245, 180, 0.4)');
    rGrad.addColorStop(0.4, 'rgba(255, 190, 80, 0.15)');
    rGrad.addColorStop(1, 'rgba(255, 120, 40, 0.0)');

    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.moveTo(torchX, torchY - 18);
    ctx.arc(torchX, torchY - 18, rayLength, angle - raySpread / 2, angle + raySpread / 2);
    ctx.closePath();
    ctx.fill();
  }

  // Sparkling incandescent sparks / embers floating on harbor breeze
  for (let e = 0; e < 35; e++) {
    const ex = torchX + Math.sin(e * 3.7) * (30 + e * 4.5);
    const ey = (torchY - 25) - (e * 3.8) + Math.cos(e * 2.1) * 15;
    const er = Math.random() * 1.6 + 0.6;
    const eAlpha = Math.max(0, 1 - (e / 35));
    ctx.fillStyle = `rgba(255, ${Math.floor(200 + Math.random() * 55)}, ${Math.floor(100 + Math.random() * 100)}, ${eAlpha})`;
    ctx.beginPath();
    ctx.arc(ex, ey, er, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.restore();

  // --- 7. FINE DETAILS: PATINA MOTTLING OVERLAY ON STATUE ---
  // Weathered copper texture and plate rivets
  addPatinaNoise(180, 220, 150, 140, 300);

  // Rivet / armature seam lines typical of Bartholdi's copper plates
  ctx.save();
  ctx.strokeStyle = 'rgba(15, 30, 28, 0.4)';
  ctx.lineWidth = 0.8;
  // Horizontal plate seam across skirt
  ctx.beginPath();
  ctx.moveTo(195, 320);
  ctx.quadraticCurveTo(255, 328, 318, 322);
  ctx.stroke();
  // Seam across torso
  ctx.beginPath();
  ctx.moveTo(220, 255);
  ctx.quadraticCurveTo(250, 260, 298, 258);
  ctx.stroke();
  ctx.restore();

  // --- 8. DRAMATIC VIGNETTE & CINEMATIC COLOR PASS ---
  ctx.save();
  const vigGrad = ctx.createRadialGradient(256, 240, 160, 256, 240, 360);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0.0)');
  vigGrad.addColorStop(0.7, 'rgba(10, 12, 24, 0.25)');
  vigGrad.addColorStop(1.0, 'rgba(4, 6, 15, 0.7)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Gentle warm twilight wash over shadows
  ctx.globalCompositeOperation = 'soft-light';
  const washGrad = ctx.createLinearGradient(0, 0, 0, 512);
  washGrad.addColorStop(0, '#312e81');
  washGrad.addColorStop(0.5, '#c2410c');
  washGrad.addColorStop(1, '#0284c7');
  ctx.fillStyle = washGrad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}