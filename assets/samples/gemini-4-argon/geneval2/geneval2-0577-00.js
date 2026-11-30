async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawFur(x, y, rx, ry, rotation, baseColor, lightColor, darkColor, strokeCount = 1200, strokeLen = 10) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);

    // Base fill with soft gradient
    const grad = ctx.createRadialGradient(-rx * 0.25, -ry * 0.25, rx * 0.1, 0, 0, Math.max(rx, ry));
    grad.addColorStop(0, lightColor);
    grad.addColorStop(0.6, baseColor);
    grad.addColorStop(1, darkColor);

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fur strokes inside and along the edge
    for (let i = 0; i < strokeCount; i++) {
      // Favor edges slightly for silhouette fluffiness
      const r = Math.pow(Math.random(), 0.7);
      const angle = Math.random() * Math.PI * 2;
      const px = Math.cos(angle) * rx * r;
      const py = Math.sin(angle) * ry * r;

      // Fur direction points generally outward and slightly downward
      const furAngle = angle + (Math.random() - 0.5) * 0.6;
      const len = strokeLen * (0.6 + Math.random() * 0.8);

      // Color based on lighting position (top-left light source)
      const isLit = (px / rx + py / ry) < -0.2;
      const isDark = (px / rx + py / ry) > 0.4;
      
      ctx.strokeStyle = isLit ? lightColor : (isDark ? darkColor : baseColor);
      ctx.globalAlpha = 0.35 + Math.random() * 0.45;
      ctx.lineWidth = 1 + Math.random() * 1.5;
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.quadraticCurveTo(
        px + Math.cos(furAngle) * len * 0.5,
        py + Math.sin(furAngle) * len * 0.5 + 2,
        px + Math.cos(furAngle) * len,
        py + Math.sin(furAngle) * len + 4
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 1. BACKGROUND ---
  const bgGrad = ctx.createRadialGradient(256, 200, 50, 256, 256, 400);
  bgGrad.addColorStop(0, '#2a2438');
  bgGrad.addColorStop(0.6, '#181420');
  bgGrad.addColorStop(1, '#0b090e');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle wallpaper damask/vertical stripes
  ctx.fillStyle = 'rgba(255, 255, 255, 0.015)';
  for (let i = 0; i < 512; i += 32) {
    ctx.fillRect(i, 0, 16, 512);
  }

  // Ambient glow behind clocks & candle
  const ambientGlow = ctx.createRadialGradient(256, 150, 10, 256, 180, 260);
  ambientGlow.addColorStop(0, 'rgba(255, 180, 80, 0.25)');
  ambientGlow.addColorStop(0.5, 'rgba(180, 100, 140, 0.08)');
  ambientGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = ambientGlow;
  ctx.fillRect(0, 0, 512, 512);

  // --- 2. FIVE CLOCKS (BACKGROUND) ---
  function drawClock(x, y, radius, style, h, m, s, tilt) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    // Drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetX = 5;
    ctx.shadowOffsetY = 12;

    // Hanging chain/ring for pocket watches
    if (style === 'gold' || style === 'brass') {
      ctx.strokeStyle = style === 'gold' ? '#b8860b' : '#8b7355';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.arc(0, -radius - 14, 10, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = style === 'gold' ? '#d4af37' : '#a08060';
      ctx.fillRect(-6, -radius - 6, 12, 8);
    }

    // Outer Frame
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    let frameGrad = ctx.createLinearGradient(-radius, -radius, radius, radius);
    if (style === 'gold') {
      frameGrad.addColorStop(0, '#fff2b2');
      frameGrad.addColorStop(0.3, '#d4af37');
      frameGrad.addColorStop(0.7, '#996515');
      frameGrad.addColorStop(1, '#4a3000');
    } else if (style === 'wood') {
      frameGrad.addColorStop(0, '#85583f');
      frameGrad.addColorStop(0.5, '#4e2e1e');
      frameGrad.addColorStop(1, '#26140c');
    } else if (style === 'silver') {
      frameGrad.addColorStop(0, '#ffffff');
      frameGrad.addColorStop(0.4, '#b0b5b9');
      frameGrad.addColorStop(0.8, '#5f6569');
      frameGrad.addColorStop(1, '#2f3235');
    } else if (style === 'brass') {
      frameGrad.addColorStop(0, '#e6c875');
      frameGrad.addColorStop(0.5, '#8c6d32');
      frameGrad.addColorStop(1, '#3d2b10');
    } else { // copper/verdigris
      frameGrad.addColorStop(0, '#d98a6c');
      frameGrad.addColorStop(0.5, '#7a4938');
      frameGrad.addColorStop(0.8, '#3b594f');
      frameGrad.addColorStop(1, '#1f2924');
    }
    ctx.fillStyle = frameGrad;
    ctx.fill();
    ctx.restore(); // clear shadow

    // Inner Bezel
    const innerR = radius * 0.86;
    ctx.beginPath();
    ctx.arc(0, 0, innerR + 3, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(0,0,0,0.5)';
    ctx.lineWidth = 3;
    ctx.stroke();

    // Clock Face
    const faceGrad = ctx.createRadialGradient(0, 0, innerR * 0.1, 0, 0, innerR);
    if (style === 'silver') {
      faceGrad.addColorStop(0, '#f5f7fa');
      faceGrad.addColorStop(0.85, '#dce1e7');
      faceGrad.addColorStop(1, '#9ba3ab');
    } else {
      faceGrad.addColorStop(0, '#fffdf5');
      faceGrad.addColorStop(0.75, '#f3e5c8');
      faceGrad.addColorStop(0.95, '#d4be94');
      faceGrad.addColorStop(1, '#8c7651');
    }
    ctx.fillStyle = faceGrad;
    ctx.beginPath();
    ctx.arc(0, 0, innerR, 0, Math.PI * 2);
    ctx.fill();

    // Subtle vintage center ring
    ctx.strokeStyle = 'rgba(0,0,0,0.18)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, 0, innerR * 0.62, 0, Math.PI * 2);
    ctx.stroke();

    // Ticks & Numerals
    ctx.fillStyle = '#1f1b18';
    ctx.strokeStyle = '#1f1b18';
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6) * Math.PI / 180;
      const isHour = i % 5 === 0;
      ctx.save();
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, -innerR * 0.92);
      ctx.lineTo(0, -innerR * (isHour ? 0.83 : 0.88));
      ctx.lineWidth = isHour ? 2 : 1;
      ctx.stroke();

      if (isHour) {
        ctx.font = `bold ${Math.round(innerR * 0.16)}px Georgia, serif`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(numerals[i / 5], 0, -innerR * 0.72);
      }
      ctx.restore();
    }

    // Hands with drop shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetX = 2;
    ctx.shadowOffsetY = 3;

    // Hour hand
    const hAngle = ((h % 12) + m / 60) * 30 * Math.PI / 180;
    ctx.save();
    ctx.rotate(hAngle);
    ctx.fillStyle = '#141210';
    ctx.beginPath();
    ctx.moveTo(-3.5, 10);
    ctx.lineTo(-2, -innerR * 0.48);
    ctx.arc(0, -innerR * 0.35, 4, Math.PI * 1.5, Math.PI * 0.5);
    ctx.lineTo(0, -innerR * 0.55);
    ctx.lineTo(2, -innerR * 0.48);
    ctx.lineTo(3.5, 10);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Minute hand
    const mAngle = (m + s / 60) * 6 * Math.PI / 180;
    ctx.save();
    ctx.rotate(mAngle);
    ctx.fillStyle = '#141210';
    ctx.beginPath();
    ctx.moveTo(-2.5, 14);
    ctx.lineTo(-1, -innerR * 0.78);
    ctx.lineTo(0, -innerR * 0.83);
    ctx.lineTo(1, -innerR * 0.78);
    ctx.lineTo(2.5, 14);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Second hand
    const sAngle = s * 6 * Math.PI / 180;
    ctx.save();
    ctx.rotate(sAngle);
    ctx.strokeStyle = '#8f1d1d';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 15);
    ctx.lineTo(0, -innerR * 0.82);
    ctx.stroke();
    ctx.restore();

    // Center pin
    ctx.fillStyle = '#b8860b';
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Curved glass reflection
    const glassGrad = ctx.createLinearGradient(-innerR, -innerR, innerR * 0.5, innerR * 0.5);
    glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    glassGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.05)');
    glassGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0)');
    glassGrad.addColorStop(1, 'rgba(255, 200, 120, 0.1)');
    ctx.fillStyle = glassGrad;
    ctx.beginPath();
    ctx.arc(0, 0, innerR, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Draw the 5 clocks in an atmospheric arc behind the candle & koala
  drawClock(75, 235, 62, 'wood', 10, 10, 25, -0.22);
  drawClock(437, 235, 62, 'copper', 4, 42, 10, 0.22);
  drawClock(155, 130, 68, 'silver', 7, 20, 45, -0.1);
  drawClock(357, 130, 68, 'brass', 1, 50, 15, 0.1);
  drawClock(256, 85, 76, 'gold', 11, 55, 5, 0);

  // --- 3. PURPLE KOALA (BOTTOM / FOREGROUND) ---
  // Tree branch in bottom corner for the koala to grip
  ctx.save();
  const branchGrad = ctx.createLinearGradient(50, 420, 450, 520);
  branchGrad.addColorStop(0, '#3d2b22');
  branchGrad.addColorStop(0.5, '#2b1d16');
  branchGrad.addColorStop(1, '#1a110d');
  ctx.fillStyle = branchGrad;
  ctx.beginPath();
  ctx.moveTo(-20, 512);
  ctx.quadraticCurveTo(150, 460, 380, 495);
  ctx.lineTo(440, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Koala Shoulders / Body
  drawFur(256, 485, 135, 85, 0, '#583775', '#825aa6', '#2d1940', 1800, 14);

  // Koala Ears (Left & Right)
  // Left Ear Outer
  drawFur(135, 345, 58, 52, -0.35, '#4b2d66', '#7b52ab', '#271538', 1100, 16);
  // Left Ear Inner Fluffy White-Lavender
  drawFur(142, 352, 34, 30, -0.35, '#cfb8e6', '#f3eafa', '#8f71b0', 700, 15);

  // Right Ear Outer
  drawFur(377, 345, 58, 52, 0.35, '#4b2d66', '#7b52ab', '#271538', 1100, 16);
  // Right Ear Inner Fluffy White-Lavender
  drawFur(370, 352, 34, 30, 0.35, '#cfb8e6', '#f3eafa', '#8f71b0', 700, 15);

  // Koala Head
  // Warm candle light hits the top of the head, so we blend a warm highlight on top later
  drawFur(256, 375, 102, 86, 0, '#68428a', '#9c6ec4', '#381f4f', 2600, 12);

  // Cheek fluff
  drawFur(175, 395, 42, 35, -0.2, '#734b96', '#a87bd1', '#412559', 500, 13);
  drawFur(337, 395, 42, 35, 0.2, '#734b96', '#a87bd1', '#412559', 500, 13);

  // Chin / Chest patch
  drawFur(256, 465, 55, 40, 0, '#9e7bb8', '#cbb2de', '#5e4178', 700, 12);

  // Warm candlelight glow on top of the purple koala's head
  ctx.save();
  const headGlow = ctx.createRadialGradient(256, 285, 10, 256, 315, 95);
  headGlow.addColorStop(0, 'rgba(255, 190, 110, 0.35)');
  headGlow.addColorStop(0.6, 'rgba(220, 130, 160, 0.12)');
  headGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = headGlow;
  ctx.beginPath();
  ctx.ellipse(256, 355, 100, 75, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Koala Eyes
  function drawEye(ex, ey, flip) {
    ctx.save();
    ctx.translate(ex, ey);
    // Dark socket shading
    const socketGrad = ctx.createRadialGradient(0, 0, 4, 0, 0, 18);
    socketGrad.addColorStop(0, '#1e0e2b');
    socketGrad.addColorStop(1, 'rgba(56, 31, 79, 0)');
    ctx.fillStyle = socketGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 18, 0, Math.PI * 2);
    ctx.fill();

    // Eyeball
    ctx.fillStyle = '#0e0714';
    ctx.beginPath();
    ctx.ellipse(0, 0, 9.5, 10.5, flip * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Warm brown-purple iris rim
    ctx.strokeStyle = '#3d2238';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, 7, 0, Math.PI * 2);
    ctx.stroke();

    // Candlelight reflection in eyes
    ctx.fillStyle = '#ffe5b4';
    ctx.beginPath();
    ctx.arc(-2.5, -3.5, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(3, 2.5, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawEye(206, 368, -1);
  drawEye(306, 368, 1);

  // Koala Nose (Iconic large leathery dark nose)
  ctx.save();
  ctx.translate(256, 392);
  // Shadow underneath nose
  ctx.fillStyle = 'rgba(25, 10, 38, 0.7)';
  ctx.beginPath();
  ctx.ellipse(0, 8, 28, 38, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nose shape
  const noseGrad = ctx.createRadialGradient(-8, -12, 4, 0, 0, 38);
  noseGrad.addColorStop(0, '#54475e');
  noseGrad.addColorStop(0.35, '#2b2233');
  noseGrad.addColorStop(0.85, '#16111c');
  noseGrad.addColorStop(1, '#0c080f');
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.moveTo(0, -32);
  ctx.bezierCurveTo(24, -32, 29, -5, 25, 18);
  ctx.bezierCurveTo(22, 33, 8, 36, 0, 33);
  ctx.bezierCurveTo(-8, 36, -22, 33, -25, 18);
  ctx.bezierCurveTo(-29, -5, -24, -32, 0, -32);
  ctx.fill();

  // Leathery skin pores texture on nose
  ctx.fillStyle = 'rgba(255, 230, 210, 0.08)';
  for (let i = 0; i < 160; i++) {
    const nx = (Math.random() - 0.5) * 40;
    const ny = (Math.random() - 0.5) * 55;
    if ((nx * nx) / (22 * 22) + (ny * ny) / (30 * 30) < 1) {
      ctx.beginPath();
      ctx.arc(nx, ny, 0.8 + Math.random() * 1, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Nostrils
  ctx.fillStyle = '#050208';
  ctx.beginPath();
  ctx.ellipse(-10, 20, 5.5, 3.5, 0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(10, 20, 5.5, 3.5, -0.4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle cute mouth
  ctx.save();
  ctx.strokeStyle = '#251236';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(243, 434);
  ctx.quadraticCurveTo(256, 440, 269, 434);
  ctx.stroke();
  ctx.restore();

  // Koala Paws resting near bottom
  drawFur(165, 488, 36, 26, 0.25, '#583775', '#885fb0', '#2b163d', 500, 10);
  drawFur(347, 488, 36, 26, -0.25, '#583775', '#885fb0', '#2b163d', 500, 10);

  // Claws
  ctx.fillStyle = '#1c1521';
  for (let c = -1; c <= 1; c++) {
    ctx.beginPath();
    ctx.ellipse(165 + c * 11, 502, 3, 8, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(347 + c * 11, 502, 3, 8, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 4. STONE CANDLE ON TOP OF THE KOALA'S HEAD ---
  ctx.save();
  const candleX = 256;
  const candleBottomY = 294;
  const candleTopY = 175;
  const candleW = 35; // half-width

  // Contact shadow into the koala's head fur
  const contactShadow = ctx.createRadialGradient(candleX, candleBottomY, 8, candleX, candleBottomY + 4, 52);
  contactShadow.addColorStop(0, 'rgba(15, 5, 25, 0.95)');
  contactShadow.addColorStop(0.6, 'rgba(25, 10, 40, 0.65)');
  contactShadow.addColorStop(1, 'rgba(25, 10, 40, 0)');
  ctx.fillStyle = contactShadow;
  ctx.beginPath();
  ctx.ellipse(candleX, candleBottomY + 3, 52, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Carved Stone Pillar Body
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(candleX - candleW, candleTopY);
  // Slightly chiseled, rough vertical edges
  ctx.lineTo(candleX - candleW - 2, candleTopY + 35);
  ctx.lineTo(candleX - candleW + 1, candleTopY + 75);
  ctx.lineTo(candleX - candleW - 3, candleBottomY);
  ctx.quadraticCurveTo(candleX, candleBottomY + 14, candleX + candleW + 3, candleBottomY);
  ctx.lineTo(candleX + candleW - 1, candleTopY + 80);
  ctx.lineTo(candleX + candleW + 2, candleTopY + 40);
  ctx.lineTo(candleX + candleW, candleTopY);
  ctx.closePath();
  ctx.clip();

  // Stone base gradient (lit from top flame and slightly left)
  const stoneGrad = ctx.createLinearGradient(candleX - candleW, candleTopY, candleX + candleW, candleBottomY);
  stoneGrad.addColorStop(0, '#b5ada2');
  stoneGrad.addColorStop(0.25, '#8c857b');
  stoneGrad.addColorStop(0.6, '#635e57');
  stoneGrad.addColorStop(1, '#3d3935');
  ctx.fillStyle = stoneGrad;
  ctx.fillRect(candleX - candleW - 5, candleTopY - 10, candleW * 2 + 10, candleBottomY - candleTopY + 30);

  // Warm subsurface/surface glow from the flame at the top of the stone
  const topWarmth = ctx.createRadialGradient(candleX, candleTopY, 5, candleX, candleTopY + 10, 55);
  topWarmth.addColorStop(0, 'rgba(255, 175, 90, 0.55)');
  topWarmth.addColorStop(0.5, 'rgba(230, 120, 50, 0.2)');
  topWarmth.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = topWarmth;
  ctx.fillRect(candleX - candleW - 5, candleTopY - 10, candleW * 2 + 10, 80);

  // Procedural Granite / Stone Speckles & Pores
  for (let i = 0; i < 900; i++) {
    const sx = candleX - candleW + Math.random() * (candleW * 2);
    const sy = candleTopY + Math.random() * (candleBottomY - candleTopY + 10);
    const sz = 0.6 + Math.random() * 2.2;
    const isDark = Math.random() > 0.45;
    ctx.fillStyle = isDark ? 'rgba(30, 27, 24, 0.35)' : 'rgba(220, 215, 205, 0.28)';
    ctx.beginPath();
    ctx.arc(sx, sy, sz, 0, Math.PI * 2);
    ctx.fill();
  }

  // Carved horizontal stone rings / grooves
  ctx.strokeStyle = 'rgba(25, 22, 20, 0.55)';
  ctx.lineWidth = 2;
  [candleTopY + 25, candleTopY + 32, candleBottomY - 18].forEach(ry => {
    ctx.beginPath();
    ctx.moveTo(candleX - candleW - 5, ry);
    ctx.quadraticCurveTo(candleX, ry + 8, candleX + candleW + 5, ry);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(210, 200, 190, 0.25)';
    ctx.beginPath();
    ctx.moveTo(candleX - candleW - 5, ry + 2);
    ctx.quadraticCurveTo(candleX, ry + 10, candleX + candleW + 5, ry + 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(25, 22, 20, 0.55)';
  });

  // Stone Cracks
  ctx.strokeStyle = '#292522';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(candleX - 12, candleTopY + 5);
  ctx.lineTo(candleX - 16, candleTopY + 28);
  ctx.lineTo(candleX - 8, candleTopY + 48);
  ctx.lineTo(candleX - 11, candleTopY + 68);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(candleX + 18, candleBottomY - 5);
  ctx.lineTo(candleX + 12, candleBottomY - 35);
  ctx.lineTo(candleX + 19, candleBottomY - 52);
  ctx.stroke();

  // Melted stone/mineral drips down the side
  const dripGrad = ctx.createLinearGradient(candleX - 20, candleTopY, candleX + 10, candleTopY + 70);
  dripGrad.addColorStop(0, '#c7b8a1');
  dripGrad.addColorStop(0.5, '#968b7c');
  dripGrad.addColorStop(1, '#5e574e');
  ctx.fillStyle = dripGrad;

  const drips = [
    { x: candleX - 22, len: 42, w: 4.5 },
    { x: candleX - 14, len: 24, w: 3.5 },
    { x: candleX + 6, len: 55, w: 5 },
    { x: candleX + 15, len: 30, w: 3.5 }
  ];
  drips.forEach(d => {
    ctx.beginPath();
    ctx.moveTo(d.x - d.w, candleTopY + 4);
    ctx.lineTo(d.x - d.w * 0.7, candleTopY + d.len);
    ctx.arc(d.x, candleTopY + d.len, d.w * 0.7, Math.PI, 0, true);
    ctx.lineTo(d.x + d.w, candleTopY + 4);
    ctx.fill();
  });

  ctx.restore(); // end stone body clip

  // Stone Candle Top Rim & Bowl
  ctx.fillStyle = '#9e9589';
  ctx.beginPath();
  ctx.ellipse(candleX, candleTopY, candleW, 10, 0, 0, Math.PI * 2);
  ctx.fill();

  // Inner recessed pool (glowing molten wax/stone)
  const poolGrad = ctx.createRadialGradient(candleX, candleTopY, 2, candleX, candleTopY, candleW - 6);
  poolGrad.addColorStop(0, '#ffdfa0');
  poolGrad.addColorStop(0.5, '#d99b52');
  poolGrad.addColorStop(1, '#5c4b3b');
  ctx.fillStyle = poolGrad;
  ctx.beginPath();
  ctx.ellipse(candleX, candleTopY + 1, candleW - 6, 7, 0, 0, Math.PI * 2);
  ctx.fill();

  // Overlapping purple fur tufts at the base of the stone candle so it sits *in* the fur
  ctx.strokeStyle = '#8b5fb3';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  for (let i = -36; i <= 36; i += 2.5) {
    const fx = candleX + i;
    const fy = candleBottomY + Math.cos((i / 36) * Math.PI * 0.5) * 7 + 2;
    ctx.strokeStyle = i < 0 ? '#9c6ec4' : '#583775';
    ctx.beginPath();
    ctx.moveTo(fx, fy + 5);
    ctx.lineTo(fx + (Math.random() - 0.5) * 4, fy - 4 - Math.random() * 5);
    ctx.stroke();
  }

  // --- 5. CANDLE WICK & FLAME ---
  // Wick
  ctx.strokeStyle = '#1f1712';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(candleX, candleTopY + 1);
  ctx.quadraticCurveTo(candleX + 2, candleTopY - 7, candleX, candleTopY - 12);
  ctx.stroke();

  // Glowing ember at wick tip
  ctx.fillStyle = '#ff5500';
  ctx.beginPath();
  ctx.arc(candleX, candleTopY - 11, 2, 0, Math.PI * 2);
  ctx.fill();

  // Outer Flame Halo
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const haloGrad = ctx.createRadialGradient(candleX, candleTopY - 28, 4, candleX, candleTopY - 28, 95);
  haloGrad.addColorStop(0, 'rgba(255, 220, 130, 0.75)');
  haloGrad.addColorStop(0.3, 'rgba(255, 140, 40, 0.35)');
  haloGrad.addColorStop(0.7, 'rgba(200, 60, 10, 0.1)');
  haloGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = haloGrad;
  ctx.beginPath();
  ctx.arc(candleX, candleTopY - 28, 95, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Main Flame Teardrop
  const flameGrad = ctx.createLinearGradient(candleX, candleTopY - 56, candleX, candleTopY - 8);
  flameGrad.addColorStop(0, 'rgba(255, 120, 20, 0.85)');
  flameGrad.addColorStop(0.3, '#ffae19');
  flameGrad.addColorStop(0.7, '#fff6b0');
  flameGrad.addColorStop(0.92, '#ffffff');
  flameGrad.addColorStop(1, 'rgba(60, 130, 255, 0.7)');

  ctx.fillStyle = flameGrad;
  ctx.beginPath();
  ctx.moveTo(candleX, candleTopY - 58);
  ctx.bezierCurveTo(candleX + 15, candleTopY - 36, candleX + 14, candleTopY - 10, candleX, candleTopY - 9);
  ctx.bezierCurveTo(candleX - 14, candleTopY - 10, candleX - 15, candleTopY - 36, candleX, candleTopY - 58);
  ctx.fill();

  // Inner Bright Core
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(candleX, candleTopY - 40);
  ctx.bezierCurveTo(candleX + 6, candleTopY - 26, candleX + 6, candleTopY - 13, candleX, candleTopY - 12);
  ctx.bezierCurveTo(candleX - 6, candleTopY - 13, candleX - 6, candleTopY - 26, candleX, candleTopY - 40);
  ctx.fill();

  ctx.restore();

  // --- 6. ATMOSPHERIC DUST MOTES & VIGNETTE ---
  // Floating golden dust motes around the clocks and candle
  ctx.save();
  for (let i = 0; i < 45; i++) {
    const mx = 40 + Math.random() * 432;
    const my = 30 + Math.random() * 360;
    const mr = 0.6 + Math.random() * 1.8;
    const dist = Math.hypot(mx - 256, my - 150);
    const alpha = Math.max(0.05, (1 - dist / 300) * 0.55 * Math.random());
    ctx.fillStyle = `rgba(255, 225, 160, ${alpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Subtle cinematic vignette
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(5, 2, 10, 0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}