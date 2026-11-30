async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Utility functions ---
  function prng(seed) {
    let s = seed % 2147483647;
    if (s <= 0) s += 2147483646;
    return () => (s = (s * 16807) % 2147483647) / 2147483647;
  }

  // --- 1. Procedural Brick Wall ---
  const rand = prng(42);
  
  // Mortar base
  ctx.fillStyle = '#b2a698';
  ctx.fillRect(0, 0, 512, 512);

  // Noise texture on mortar
  const mortarImg = ctx.getImageData(0, 0, 512, 512);
  for (let i = 0; i < mortarImg.data.length; i += 4) {
    const n = (Math.random() - 0.5) * 28;
    mortarImg.data[i] = Math.min(255, Math.max(0, mortarImg.data[i] + n));
    mortarImg.data[i+1] = Math.min(255, Math.max(0, mortarImg.data[i+1] + n));
    mortarImg.data[i+2] = Math.min(255, Math.max(0, mortarImg.data[i+2] + n));
  }
  ctx.putImageData(mortarImg, 0, 0);

  // Brick layout
  const brickH = 19;
  const brickW = 48;
  const gap = 4;
  const totalRows = Math.ceil(512 / (brickH + gap)) + 1;

  // Warm earthy palette
  const brickColors = [
    [158, 68, 48],   // terracotta
    [139, 58, 40],   // burnt sienna
    [174, 88, 58],   // warm clay
    [118, 52, 38],   // dark brick
    [182, 102, 65],  // pale terracotta
    [125, 60, 48],   // aged rust
    [142, 75, 52],   // deep amber brown
    [98, 48, 38],    // charred brown
    [165, 82, 52]    // classic red brick
  ];

  for (let row = -1; row < totalRows; row++) {
    const y = row * (brickH + gap);
    const offset = (row % 2) * (brickW / 2) - 10;
    const cols = Math.ceil(512 / (brickW + gap)) + 2;

    for (let col = -1; col < cols; col++) {
      const x = col * (brickW + gap) + offset;
      const colIdx = Math.floor(rand() * brickColors.length);
      const base = brickColors[colIdx];
      
      // Slight variation
      const rVar = (rand() - 0.5) * 20;
      const gVar = (rand() - 0.5) * 16;
      const bVar = (rand() - 0.5) * 14;
      const r = Math.min(255, Math.max(0, base[0] + rVar));
      const g = Math.min(255, Math.max(0, base[1] + gVar));
      const b = Math.min(255, Math.max(0, base[2] + bVar));

      // Draw brick body with slight rounded rough edge
      ctx.fillStyle = `rgb(${r|0}, ${g|0}, ${b|0})`;
      ctx.fillRect(x, y, brickW, brickH);

      // Brick top highlight & bottom shadow (sunlight from top-left)
      ctx.fillStyle = 'rgba(255,255,255,0.12)';
      ctx.fillRect(x, y, brickW, 2);
      ctx.fillRect(x, y, 2, brickH);

      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(x, y + brickH - 2, brickW, 2);
      ctx.fillRect(x + brickW - 2, y, 2, brickH);

      // Texture flecks
      for (let p = 0; p < 8; p++) {
        const px = x + rand() * brickW;
        const py = y + rand() * brickH;
        ctx.fillStyle = rand() > 0.5 ? 'rgba(0,0,0,0.18)' : 'rgba(255,240,220,0.12)';
        ctx.fillRect(px, py, rand() * 2 + 1, rand() * 2 + 1);
      }
    }
  }

  // Weathering wash across the wall
  const wallGrad = ctx.createLinearGradient(0, 0, 512, 512);
  wallGrad.addColorStop(0, 'rgba(255, 230, 190, 0.15)'); // warm sun
  wallGrad.addColorStop(0.5, 'rgba(80, 50, 30, 0.05)');
  wallGrad.addColorStop(1, 'rgba(20, 15, 25, 0.3)');     // cooler lower shadow
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 512);

  // --- 2. Arched Window with Lattice Design ---
  const winX = 385;
  const winY = 250;
  const winW = 112;
  const winH = 220;
  const archR = winW / 2;
  const springY = winY - winH / 2 + archR;
  const winBottom = winY + winH / 2;

  // Window Path helper
  function traceWindowPath(context, x, bottom, w, spring, r) {
    context.beginPath();
    context.moveTo(x - w / 2, bottom);
    context.lineTo(x - w / 2, spring);
    context.arc(x, spring, r, Math.PI, 0, false);
    context.lineTo(x + w / 2, bottom);
    context.closePath();
  }

  // Stone Voussoirs / Header Arch
  ctx.save();
  const numStones = 13;
  for (let i = 0; i < numStones; i++) {
    const angle = Math.PI + (i + 0.5) * (Math.PI / numStones);
    const stoneDist = archR + 10;
    const sx = winX + Math.cos(angle) * stoneDist;
    const sy = springY + Math.sin(angle) * stoneDist;
    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(angle + Math.PI / 2);
    ctx.fillStyle = i === 6 ? '#cdbca8' : (i % 2 === 0 ? '#bcab98' : '#ab9c89');
    ctx.fillRect(-8, -14, 16, 28);
    // Bevel
    ctx.strokeStyle = 'rgba(0,0,0,0.3)';
    ctx.lineWidth = 1;
    ctx.strokeRect(-8, -14, 16, 28);
    ctx.restore();
  }
  ctx.restore();

  // Stone Window Sill at bottom
  ctx.fillStyle = '#3a281e';
  ctx.fillRect(winX - winW / 2 - 12, winBottom + 4, winW + 24, 8); // drop shadow
  ctx.fillStyle = '#c5b5a2';
  ctx.fillRect(winX - winW / 2 - 10, winBottom - 2, winW + 20, 14);
  // Sill highlight & shadow
  ctx.fillStyle = '#e8ded2';
  ctx.fillRect(winX - winW / 2 - 10, winBottom - 2, winW + 20, 3);
  ctx.fillStyle = '#8f7e6c';
  ctx.fillRect(winX - winW / 2 - 10, winBottom + 10, winW + 20, 2);

  // Outer recessed brick shadow
  ctx.save();
  traceWindowPath(ctx, winX, winBottom, winW + 8, springY, archR + 4);
  ctx.fillStyle = 'rgba(20, 10, 5, 0.45)';
  ctx.fill();
  ctx.restore();

  // Deep Stone / Wood Window Frame
  ctx.save();
  traceWindowPath(ctx, winX, winBottom, winW, springY, archR);
  ctx.fillStyle = '#2b231d'; // dark weathered wood
  ctx.fill();
  ctx.strokeStyle = '#18120d';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  // Inner Glazing Area
  const innerW = winW - 14;
  const innerR = innerW / 2;
  const innerSpringY = springY + 2;
  const innerBottom = winBottom - 6;

  ctx.save();
  traceWindowPath(ctx, winX, innerBottom, innerW, innerSpringY, innerR);
  ctx.clip();

  // Interior Scene Glimpse: Warm cozy room with soft lamp & bookshelves
  const roomGrad = ctx.createRadialGradient(winX - 10, innerSpringY + 30, 10, winX, winY, 110);
  roomGrad.addColorStop(0, '#ffdf9e');
  roomGrad.addColorStop(0.35, '#cc8435');
  roomGrad.addColorStop(0.7, '#4a2512');
  roomGrad.addColorStop(1, '#110c08');
  ctx.fillStyle = roomGrad;
  ctx.fill();

  // Interior silhouettes: library bookshelf & warm glow
  ctx.fillStyle = 'rgba(28, 14, 8, 0.85)';
  // Bookshelf verticals & horizontals
  ctx.fillRect(winX - 35, innerSpringY - 10, 12, 120);
  ctx.fillRect(winX - 45, innerSpringY + 30, 50, 6);
  ctx.fillRect(winX - 45, innerSpringY + 65, 50, 6);
  // Book shapes
  for (let b = 0; b < 6; b++) {
    ctx.fillStyle = ['#732c1c', '#a16828', '#2b4736', '#874021'][b % 4];
    ctx.fillRect(winX - 32 + b * 5, innerSpringY + 14, 4, 16);
    ctx.fillRect(winX - 32 + b * 5, innerSpringY + 48, 4, 17);
  }

  // Curtain drape on right
  ctx.beginPath();
  ctx.moveTo(winX + innerW / 2, innerSpringY - innerR);
  ctx.quadraticCurveTo(winX + 15, innerSpringY + 40, winX + innerW / 2, innerBottom);
  ctx.lineTo(winX + innerW / 2, innerSpringY - innerR);
  ctx.fillStyle = 'rgba(70, 20, 15, 0.85)';
  ctx.fill();

  // Diamond Lattice (Lead came / muntins)
  ctx.strokeStyle = '#2d2621';
  ctx.lineWidth = 2.2;
  const latticeSpacing = 18;
  // Diagonal /
  for (let d = -winH; d < winH + innerW; d += latticeSpacing) {
    ctx.beginPath();
    ctx.moveTo(winX - innerW / 2 + d, innerBottom);
    ctx.lineTo(winX - innerW / 2 + d + winH, innerBottom - winH);
    ctx.stroke();
  }
  // Diagonal \
  for (let d = -winH; d < winH + innerW; d += latticeSpacing) {
    ctx.beginPath();
    ctx.moveTo(winX - innerW / 2 + d, innerBottom - winH);
    ctx.lineTo(winX - innerW / 2 + d + winH, innerBottom);
    ctx.stroke();
  }

  // Major inner frame arched divider (Gothic style tracery)
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = '#1e1814';
  ctx.beginPath();
  ctx.moveTo(winX, innerBottom);
  ctx.lineTo(winX, innerSpringY - innerR + 10);
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(winX - innerR / 2, innerSpringY, innerR / 2, Math.PI, 0, false);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(winX + innerR / 2, innerSpringY, innerR / 2, Math.PI, 0, false);
  ctx.stroke();

  // Glass Reflection / Sheen
  const glassGrad = ctx.createLinearGradient(winX - innerR, innerSpringY - innerR, winX + innerR, innerBottom);
  glassGrad.addColorStop(0, 'rgba(210, 235, 255, 0.38)');
  glassGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.05)');
  glassGrad.addColorStop(0.5, 'rgba(180, 210, 240, 0.25)');
  glassGrad.addColorStop(0.8, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = glassGrad;
  ctx.fill();

  ctx.restore(); // end window clip

  // --- 3. Large Circular Clock with Green Face ---
  const clockX = 185;
  const clockY = 256;
  const clockR = 142;

  // Cast Shadow onto brick
  ctx.save();
  ctx.beginPath();
  ctx.arc(clockX + 14, clockY + 18, clockR + 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 8, 5, 0.52)';
  ctx.filter = 'blur(10px)';
  ctx.fill();
  ctx.restore();

  // Cast shadow sharper ring
  ctx.beginPath();
  ctx.arc(clockX + 8, clockY + 10, clockR + 2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(20, 10, 5, 0.3)';
  ctx.fill();

  // Mounting brackets / wall fasteners (ornate bronze lugs at 12, 3, 6, 9)
  for (let a = 0; a < 4; a++) {
    const angle = (a * Math.PI) / 2 + Math.PI / 4;
    const bx = clockX + Math.cos(angle) * (clockR + 6);
    const by = clockY + Math.sin(angle) * (clockR + 6);
    ctx.save();
    ctx.beginPath();
    ctx.arc(bx, by, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#3a2c1a';
    ctx.fill();
    ctx.strokeStyle = '#856a3c';
    ctx.lineWidth = 1.5;
    ctx.stroke();
    // bolt
    ctx.beginPath();
    ctx.arc(bx, by, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#bfa15f';
    ctx.fill();
    ctx.restore();
  }

  // Outer Heavy Bezel (Bronze / Patinated Dark Brass)
  const outerBezel = ctx.createRadialGradient(clockX - 30, clockY - 40, clockR - 25, clockX, clockY, clockR);
  outerBezel.addColorStop(0, '#59442a');
  outerBezel.addColorStop(0.5, '#302213');
  outerBezel.addColorStop(0.85, '#6a512f');
  outerBezel.addColorStop(1, '#1b1208');
  ctx.beginPath();
  ctx.arc(clockX, clockY, clockR, 0, Math.PI * 2);
  ctx.fillStyle = outerBezel;
  ctx.fill();

  // Outer Bezel Rim Stroke
  ctx.strokeStyle = '#1a1108';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Stepped Gold/Brass Rings
  function drawMetallicRing(r, width, startCol, midCol, endCol) {
    const ringGrad = ctx.createLinearGradient(clockX - r, clockY - r, clockX + r, clockY + r);
    ringGrad.addColorStop(0, startCol);
    ringGrad.addColorStop(0.5, midCol);
    ringGrad.addColorStop(1, endCol);
    ctx.beginPath();
    ctx.arc(clockX, clockY, r, 0, Math.PI * 2);
    ctx.strokeStyle = ringGrad;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  drawMetallicRing(clockR - 4, 3, '#d4af37', '#6b541e', '#f5e28b');
  drawMetallicRing(clockR - 8, 4, '#382713', '#1e140a', '#543e21');
  drawMetallicRing(clockR - 12, 3, '#f2d479', '#8a6a24', '#ecd27a');

  // Decorative beaded rim along inner bezel
  const beadCount = 60;
  for (let i = 0; i < beadCount; i++) {
    const angle = (i * 2 * Math.PI) / beadCount;
    const bx = clockX + Math.cos(angle) * (clockR - 16);
    const by = clockY + Math.sin(angle) * (clockR - 16);
    ctx.beginPath();
    ctx.arc(bx, by, 1.8, 0, Math.PI * 2);
    ctx.fillStyle = (i % 5 === 0) ? '#ffec9e' : '#b38f3b';
    ctx.fill();
  }

  drawMetallicRing(clockR - 20, 2.5, '#ffe58f', '#73571c', '#d1ac43');

  // Clock Face: Rich Deep Emerald / Forest Green
  const faceR = clockR - 22;
  const faceGrad = ctx.createRadialGradient(clockX - 25, clockY - 35, 10, clockX, clockY, faceR);
  faceGrad.addColorStop(0, '#1c4d32');   // rich emerald center highlight
  faceGrad.addColorStop(0.4, '#133924'); // deep forest green
  faceGrad.addColorStop(0.8, '#0b2416'); // rich dark green
  faceGrad.addColorStop(1, '#05140c');   // very dark perimeter
  ctx.beginPath();
  ctx.arc(clockX, clockY, faceR, 0, Math.PI * 2);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Subtle concentric engine-turned guilloche pattern on face
  ctx.save();
  ctx.strokeStyle = 'rgba(212, 175, 55, 0.08)';
  ctx.lineWidth = 1;
  for (let r = 18; r < faceR - 4; r += 7) {
    ctx.beginPath();
    ctx.arc(clockX, clockY, r, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Inner Gold Filigree Track Rings
  ctx.beginPath();
  ctx.arc(clockX, clockY, faceR - 6, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(218, 178, 85, 0.7)';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(clockX, clockY, faceR - 26, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(218, 178, 85, 0.55)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Minute / Second Tick marks
  for (let m = 0; m < 60; m++) {
    const angle = (m * Math.PI) / 30 - Math.PI / 2;
    const isHour = m % 5 === 0;
    const r1 = faceR - 8;
    const r2 = isHour ? faceR - 22 : faceR - 14;

    const x1 = clockX + Math.cos(angle) * r1;
    const y1 = clockY + Math.sin(angle) * r1;
    const x2 = clockX + Math.cos(angle) * r2;
    const y2 = clockY + Math.sin(angle) * r2;

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = isHour ? '#f3d97b' : 'rgba(224, 188, 92, 0.65)';
    ctx.lineWidth = isHour ? 2.5 : 1;
    ctx.stroke();

    // Small gold diamond/dot at 5-minute ticks
    if (isHour) {
      const dotR = faceR - 24;
      const dx = clockX + Math.cos(angle) * dotR;
      const dy = clockY + Math.sin(angle) * dotR;
      ctx.beginPath();
      ctx.arc(dx, dy, 2, 0, Math.PI * 2);
      ctx.fillStyle = '#ffea9f';
      ctx.fill();
    }
  }

  // --- Roman Numerals with Gold Embellishments ---
  const romanNumerals = [
    'XII', 'I', 'II', 'III', 'IV', 'V',
    'VI', 'VII', 'VIII', 'IX', 'X', 'XI'
  ];

  const numeralR = faceR - 44;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < 12; i++) {
    const angle = (i * Math.PI) / 6 - Math.PI / 2;
    const nx = clockX + Math.cos(angle) * numeralR;
    const ny = clockY + Math.sin(angle) * numeralR;

    ctx.save();
    ctx.translate(nx, ny);

    // Subtle fleur-de-lis / gold crest behind each numeral
    ctx.fillStyle = 'rgba(218, 178, 85, 0.35)';
    ctx.beginPath();
    ctx.arc(0, -11, 1.8, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.lineTo(1.8, -6);
    ctx.lineTo(-1.8, -6);
    ctx.closePath();
    ctx.fill();

    // Elegant Classical Serif font for Roman Numerals
    ctx.font = 'bold 17px "Times New Roman", Times, "Didot", serif';

    // 1. Dark dropped shadow for carved/embossed depth
    ctx.fillStyle = 'rgba(2, 12, 6, 0.9)';
    ctx.fillText(romanNumerals[i], 1.2, 1.8);

    // 2. Base warm antique parchment tone
    ctx.fillStyle = '#f5eedb';
    ctx.fillText(romanNumerals[i], 0, 0);

    // 3. Gold leaf accent / edge bevel
    ctx.fillStyle = '#e8c15a';
    ctx.fillText(romanNumerals[i], -0.6, -0.6);

    // 4. Fine bright gold highlight on top stroke
    ctx.fillStyle = '#fff4ba';
    ctx.fillText(romanNumerals[i], -0.3, -0.3);

    // Small gold accent fleck catching the light below numeral
    ctx.beginPath();
    ctx.arc(0, 11, 1.3, 0, Math.PI * 2);
    ctx.fillStyle = '#ffec94';
    ctx.fill();

    ctx.restore();
  }

  // Inner Decorative Gold Ring & Starburst Medallion
  const innerRingR = faceR - 64;
  ctx.beginPath();
  ctx.arc(clockX, clockY, innerRingR, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(224, 188, 92, 0.6)';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Subtle 12-point inner floral/compass motif
  ctx.save();
  ctx.strokeStyle = 'rgba(218, 178, 85, 0.28)';
  ctx.lineWidth = 1.2;
  for (let p = 0; p < 12; p++) {
    const a = (p * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(clockX, clockY);
    ctx.quadraticCurveTo(
      clockX + Math.cos(a + 0.15) * 22,
      clockY + Math.sin(a + 0.15) * 22,
      clockX + Math.cos(a) * (innerRingR - 4),
      clockY + Math.sin(a) * (innerRingR - 4)
    );
    ctx.stroke();
  }
  ctx.restore();

  // --- Clock Hands (pointing to approx 10:10 for classical elegance) ---
  function drawOrnateHand(angle, length, width, isHour) {
    ctx.save();
    ctx.translate(clockX, clockY);
    ctx.rotate(angle);

    // Hand drop shadow
    ctx.save();
    ctx.translate(3, 4);
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(width, 0);
    ctx.lineTo(width * 0.4, -length * 0.65);
    ctx.arc(0, -length * 0.72, isHour ? 7 : 5, 0, Math.PI * 2);
    ctx.lineTo(0.5, -length);
    ctx.lineTo(-0.5, -length);
    ctx.lineTo(-width * 0.4, -length * 0.65);
    ctx.lineTo(-width, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(3, 10, 6, 0.45)';
    ctx.fill();
    ctx.restore();

    // Hand body (antique black with gold borders & pierced heart/spade)
    ctx.beginPath();
    ctx.moveTo(0, 14);
    ctx.lineTo(width, 0);
    ctx.lineTo(width * 0.4, -length * 0.62);
    // Pierced ring / spade
    ctx.lineTo(width * 1.4, -length * 0.68);
    ctx.quadraticCurveTo(0, -length * 0.88, -width * 1.4, -length * 0.68);
    ctx.lineTo(-width * 0.4, -length * 0.62);
    ctx.lineTo(-width, 0);
    ctx.closePath();

    ctx.fillStyle = '#181a17';
    ctx.fill();
    ctx.strokeStyle = '#cda243'; // gold border
    ctx.lineWidth = 1.3;
    ctx.stroke();

    // Gold spine / inlay along hand
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.lineTo(0, -length * 0.58);
    ctx.strokeStyle = '#f3d178';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tip spear
    ctx.beginPath();
    ctx.moveTo(0, -length * 0.82);
    ctx.lineTo(2.5, -length * 0.86);
    ctx.lineTo(0, -length);
    ctx.lineTo(-2.5, -length * 0.86);
    ctx.closePath();
    ctx.fillStyle = '#d9ad44';
    ctx.fill();

    ctx.restore();
  }

  // 10:10 aesthetic placement: Hour hand ~ -145 deg, Minute hand ~ 32 deg
  const hourAngle = -Math.PI / 2 - (2.1 * Math.PI) / 6;
  const minuteAngle = -Math.PI / 2 + (2.15 * Math.PI) / 6;

  drawOrnateHand(hourAngle, faceR * 0.55, 4.2, true);
  drawOrnateHand(minuteAngle, faceR * 0.82, 3.4, false);

  // Center Boss / Spindle (Multi-tiered polished brass rosette)
  const bossGrad = ctx.createRadialGradient(clockX - 3, clockY - 4, 1, clockX, clockY, 14);
  bossGrad.addColorStop(0, '#fff4c2');
  bossGrad.addColorStop(0.3, '#d4af37');
  bossGrad.addColorStop(0.7, '#73521b');
  bossGrad.addColorStop(1, '#2c1e08');

  ctx.beginPath();
  ctx.arc(clockX, clockY, 12, 0, Math.PI * 2);
  ctx.fillStyle = bossGrad;
  ctx.fill();
  ctx.strokeStyle = '#4a3714';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Central screw cap
  ctx.beginPath();
  ctx.arc(clockX - 1, clockY - 1, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffeaa1';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(clockX, clockY, 4.5, 0, Math.PI * 2);
  ctx.strokeStyle = '#8c6b24';
  ctx.lineWidth = 1;
  ctx.stroke();

  // --- 4. Convex Glass Crystal Sheen & Reflections ---
  ctx.save();
  ctx.beginPath();
  ctx.arc(clockX, clockY, faceR + 2, 0, Math.PI * 2);
  ctx.clip();

  // Diagonal ambient sky glare across the top-left hemisphere
  const crystalGleam = ctx.createLinearGradient(
    clockX - faceR, clockY - faceR,
    clockX + faceR, clockY + faceR
  );
  crystalGleam.addColorStop(0, 'rgba(255, 255, 255, 0.28)');
  crystalGleam.addColorStop(0.35, 'rgba(230, 245, 255, 0.08)');
  crystalGleam.addColorStop(0.55, 'rgba(255, 255, 255, 0.0)');
  crystalGleam.addColorStop(0.82, 'rgba(255, 240, 210, 0.07)');
  crystalGleam.addColorStop(1, 'rgba(255, 255, 255, 0.16)');
  ctx.fillStyle = crystalGleam;
  ctx.fill();

  // Curved horizon / window reflection arc on glass
  ctx.beginPath();
  ctx.ellipse(clockX - 30, clockY - 45, faceR * 0.7, faceR * 0.45, -Math.PI / 4, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
  ctx.fill();

  ctx.restore();

  // --- 5. Final Environmental Lighting & Vignette ---
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(0.7, 'rgba(30, 15, 8, 0.18)');
  vignette.addColorStop(1, 'rgba(12, 6, 4, 0.55)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Soft directional warm sunlight bloom from top-left
  const sunBloom = ctx.createRadialGradient(80, 80, 20, 80, 80, 320);
  sunBloom.addColorStop(0, 'rgba(255, 225, 170, 0.16)');
  sunBloom.addColorStop(1, 'rgba(255, 225, 170, 0.0)');
  ctx.fillStyle = sunBloom;
  ctx.fillRect(0, 0, 512, 512);
}