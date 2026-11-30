async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawRoundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function drawStar(ctx, x, y, r) {
    ctx.fillStyle = '#FFF9D2';
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  function drawCloud(ctx, cx, cy, scale, color) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(-50, 15);
    ctx.arc(-30, 5, 20, Math.PI * 0.5, Math.PI * 1.6);
    ctx.arc(-5, -10, 26, Math.PI * 1.1, Math.PI * 1.9);
    ctx.arc(25, 0, 22, Math.PI * 1.3, Math.PI * 0.4);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // --- 1. SPLIT SKY BACKGROUNDS ---
  // Left: London (Afternoon - 3:00)
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 0, 256, 512);
  ctx.clip();

  const londonSky = ctx.createLinearGradient(0, 0, 0, 430);
  londonSky.addColorStop(0, '#4A90A4');
  londonSky.addColorStop(0.6, '#88C4D8');
  londonSky.addColorStop(1, '#F3E6C9');
  ctx.fillStyle = londonSky;
  ctx.fillRect(0, 0, 256, 512);

  // Sun in London
  ctx.fillStyle = 'rgba(255, 240, 180, 0.35)';
  ctx.beginPath();
  ctx.arc(58, 125, 46, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#FFF5C0';
  ctx.beginPath();
  ctx.arc(58, 125, 30, 0, Math.PI * 2);
  ctx.fill();

  // Clouds in London
  drawCloud(ctx, 210, 110, 0.75, 'rgba(255, 252, 242, 0.85)');
  drawCloud(ctx, 50, 260, 0.9, 'rgba(255, 252, 242, 0.7)');
  drawCloud(ctx, 230, 320, 0.65, 'rgba(255, 252, 242, 0.6)');

  // London Silhouette Skyline (Westminster / Thames vibe)
  ctx.fillStyle = '#3B6678';
  ctx.fillRect(0, 395, 256, 40);
  // Distant buildings & Eye silhouette
  ctx.strokeStyle = '#3B6678';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.arc(45, 380, 28, 0, Math.PI * 2);
  ctx.stroke();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(45 - Math.cos(a) * 28, 380 - Math.sin(a) * 28);
    ctx.lineTo(45 + Math.cos(a) * 28, 380 + Math.sin(a) * 28);
    ctx.stroke();
  }
  ctx.fillStyle = '#2B4E5E';
  ctx.fillRect(0, 405, 80, 30);
  ctx.fillRect(195, 385, 61, 50);
  // Spires on Palace of Westminster
  for (let x = 200; x <= 250; x += 12) {
    ctx.beginPath();
    ctx.moveTo(x, 385);
    ctx.lineTo(x + 3, 372);
    ctx.lineTo(x + 6, 385);
    ctx.fill();
  }
  ctx.restore();

  // Right: Tokyo (Midnight / Night / 12:00)
  ctx.save();
  ctx.beginPath();
  ctx.rect(256, 0, 256, 512);
  ctx.clip();

  const tokyoSky = ctx.createLinearGradient(0, 0, 0, 430);
  tokyoSky.addColorStop(0, '#0F172A');
  tokyoSky.addColorStop(0.55, '#1E294B');
  tokyoSky.addColorStop(1, '#4C3B6E');
  ctx.fillStyle = tokyoSky;
  ctx.fillRect(256, 0, 256, 512);

  // Stars
  const stars = [
    [280, 65, 1.5], [320, 45, 1.2], [415, 55, 1.8], [475, 80, 1.3],
    [295, 135, 1.5], [485, 160, 1.6], [440, 120, 1.0], [275, 220, 1.4],
    [490, 250, 1.7], [310, 290, 1.2], [465, 315, 1.4], [350, 85, 1.1]
  ];
  stars.forEach(([sx, sy, sr]) => drawStar(ctx, sx, sy, sr));

  // Four-point sparkle stars
  function drawSparkle(x, y, size) {
    ctx.fillStyle = '#FFF9D2';
    ctx.beginPath();
    ctx.moveTo(x, y - size);
    ctx.quadraticCurveTo(x, y, x + size, y);
    ctx.quadraticCurveTo(x, y, x, y + size);
    ctx.quadraticCurveTo(x, y, x - size, y);
    ctx.quadraticCurveTo(x, y, x, y - size);
    ctx.fill();
  }
  drawSparkle(305, 85, 6);
  drawSparkle(465, 195, 5);

  // Crescent Moon
  ctx.fillStyle = '#FDE68A';
  ctx.beginPath();
  ctx.arc(455, 105, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#141E38';
  ctx.beginPath();
  ctx.arc(445, 98, 22, 0, Math.PI * 2);
  ctx.fill();

  // Mount Fuji Silhouette in distance
  ctx.fillStyle = '#252347';
  ctx.beginPath();
  ctx.moveTo(256, 415);
  ctx.quadraticCurveTo(360, 395, 425, 330);
  ctx.lineTo(455, 330);
  ctx.quadraticCurveTo(485, 375, 512, 395);
  ctx.lineTo(512, 430);
  ctx.lineTo(256, 430);
  ctx.closePath();
  ctx.fill();

  // Snow cap on Fuji
  ctx.fillStyle = '#C7D2FE';
  ctx.beginPath();
  ctx.moveTo(425, 330);
  ctx.lineTo(455, 330);
  ctx.lineTo(468, 350);
  ctx.lineTo(456, 346);
  ctx.lineTo(448, 354);
  ctx.lineTo(439, 345);
  ctx.lineTo(430, 352);
  ctx.lineTo(415, 346);
  ctx.closePath();
  ctx.fill();

  // Tokyo Silhouette Skyline
  ctx.fillStyle = '#131629';
  ctx.fillRect(256, 392, 45, 45);
  ctx.fillRect(305, 402, 30, 35);
  ctx.fillRect(450, 385, 28, 50);
  ctx.fillRect(482, 396, 30, 40);
  // Little city lights
  ctx.fillStyle = '#FBBF24';
  for (let bx = 264; bx < 295; bx += 8) {
    for (let by = 398; by < 420; by += 7) {
      ctx.fillRect(bx, by, 4, 3);
    }
  }
  for (let bx = 455; bx < 474; bx += 7) {
    for (let by = 392; by < 420; by += 7) {
      ctx.fillRect(bx, by, 3, 3);
    }
  }
  ctx.restore();

  // --- 2. LONDON CLOCK TOWER (LEFT: Elizabeth Tower / Big Ben inspired) ---
  const lx = 128; // Center X of Left Tower

  ctx.save();
  // Spire & Upper Roof
  ctx.fillStyle = '#2B4251';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2.5;

  // Spire needle
  ctx.beginPath();
  ctx.moveTo(lx, 24);
  ctx.lineTo(lx, 52);
  ctx.stroke();
  ctx.fillStyle = '#D9A74A';
  ctx.beginPath();
  ctx.arc(lx, 36, 4, 0, Math.PI * 2);
  ctx.fill();

  // Steep roof pyramid
  ctx.fillStyle = '#2B4251';
  ctx.beginPath();
  ctx.moveTo(lx, 50);
  ctx.lineTo(lx - 44, 128);
  ctx.lineTo(lx + 44, 128);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold roof ridges & belfry arches
  ctx.strokeStyle = '#D9A74A';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(lx, 50);
  ctx.lineTo(lx - 22, 128);
  ctx.moveTo(lx, 50);
  ctx.lineTo(lx + 22, 128);
  ctx.stroke();

  // Belfry Lantern section
  ctx.fillStyle = '#DFC18D';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2.5;
  ctx.fillRect(lx - 48, 128, 96, 26);
  ctx.strokeRect(lx - 48, 128, 96, 26);

  // Belfry Gothic Windows
  ctx.fillStyle = '#2B4251';
  for (let i = -38; i <= 30; i += 13.5) {
    ctx.beginPath();
    ctx.rect(lx + i, 134, 8, 14);
    ctx.fill();
  }

  // Corner Pinnacles on Roof
  [-52, 52].forEach(dx => {
    ctx.fillStyle = '#D9A74A';
    ctx.beginPath();
    ctx.moveTo(lx + dx, 112);
    ctx.lineTo(lx + dx - 5, 132);
    ctx.lineTo(lx + dx + 5, 132);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Lower Shaft (below clock)
  ctx.fillStyle = '#C9A66B';
  ctx.fillRect(lx - 54, 294, 108, 140);
  ctx.strokeRect(lx - 54, 294, 108, 140);

  // Side buttresses on shaft
  ctx.fillStyle = '#DFC18D';
  ctx.fillRect(lx - 60, 294, 10, 140);
  ctx.strokeRect(lx - 60, 294, 10, 140);
  ctx.fillRect(lx + 50, 294, 10, 140);
  ctx.strokeRect(lx + 50, 294, 10, 140);

  // Vertical Gothic panelling on lower shaft
  for (let i = -38; i <= 30; i += 17) {
    ctx.fillStyle = '#9E7B46';
    ctx.fillRect(lx + i, 306, 10, 46);
    ctx.strokeRect(lx + i, 306, 10, 46);

    ctx.fillRect(lx + i, 366, 10, 56);
    ctx.strokeRect(lx + i, 366, 10, 56);
  }
  // Horizontal stone band
  ctx.fillStyle = '#E8D0A7';
  ctx.fillRect(lx - 62, 354, 124, 9);
  ctx.strokeRect(lx - 62, 354, 124, 9);

  // Clock Housing Box (Square Casing)
  ctx.fillStyle = '#E6CCA0';
  ctx.fillRect(lx - 68, 154, 136, 140);
  ctx.strokeRect(lx - 68, 154, 136, 140);

  // Gold decorative corner inlays inside clock housing
  ctx.fillStyle = '#D49B38';
  ctx.strokeRect(lx - 62, 160, 124, 128);
  ctx.restore();

  // --- 3. TOKYO CLOCK TOWER (RIGHT: Ginza Wako / NTT Docomo Yoyogi & Red/Gold Japanese accents) ---
  const rx = 384; // Center X of Right Tower

  ctx.save();
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2.5;

  // Spire &Pagoda-inspired Oriental Crown
  ctx.beginPath();
  ctx.moveTo(rx, 24);
  ctx.lineTo(rx, 64);
  ctx.stroke();

  // Golden finial rings on spire
  ctx.fillStyle = '#F59E0B';
  [36, 44, 52].forEach(y => {
    ctx.beginPath();
    ctx.ellipse(rx, y, 5, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Upper Cupola Dome
  ctx.fillStyle = '#2B5B6C';
  ctx.beginPath();
  ctx.arc(rx, 106, 42, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Sweeping eaves tier (Japanese architectural accent)
  ctx.fillStyle = '#C83E37'; // Vermilion Red accent
  ctx.beginPath();
  ctx.moveTo(rx - 46, 104);
  ctx.quadraticCurveTo(rx - 52, 114, rx - 60, 115);
  ctx.lineTo(rx + 60, 115);
  ctx.quadraticCurveTo(rx + 52, 114, rx + 46, 104);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Tiered Upper Crown (Art Deco / Ginza Wako / Docomo style)
  ctx.fillStyle = '#D8D4CC';
  ctx.fillRect(rx - 48, 115, 96, 18);
  ctx.strokeRect(rx - 48, 115, 96, 18);

  // Glowing night windows in crown
  ctx.fillStyle = '#FDE68A';
  for (let i = -36; i <= 30; i += 16) {
    ctx.fillRect(rx + i, 119, 10, 10);
    ctx.strokeRect(rx + i, 119, 10, 10);
  }

  // Second Eave / Ledge above clock
  ctx.fillStyle = '#C83E37';
  ctx.beginPath();
  ctx.moveTo(rx - 58, 133);
  ctx.lineTo(rx - 70, 146);
  ctx.lineTo(rx + 70, 146);
  ctx.lineTo(rx + 58, 133);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Gold brackets under eave
  ctx.fillStyle = '#F59E0B';
  for (let i = -54; i <= 54; i += 18) {
    ctx.fillRect(rx + i - 3, 146, 6, 8);
  }

  // Lower Tower Shaft
  ctx.fillStyle = '#CEC9C0';
  ctx.fillRect(rx - 56, 294, 112, 140);
  ctx.strokeRect(rx - 56, 294, 112, 140);

  // Stepped side wings on lower shaft
  ctx.fillStyle = '#B5AFA4';
  ctx.fillRect(rx - 64, 304, 8, 130);
  ctx.strokeRect(rx - 64, 304, 8, 130);
  ctx.fillRect(rx + 56, 304, 8, 130);
  ctx.strokeRect(rx + 56, 304, 8, 130);

  // Illuminated Tall Modern Windows on Tokyo Tower shaft
  for (let col = -36; col <= 20; col += 28) {
    ctx.fillStyle = '#1E293B';
    ctx.fillRect(rx + col, 310, 16, 108);
    ctx.strokeRect(rx + col, 310, 16, 108);

    // Warm glowing window panes
    ctx.fillStyle = '#FCD34D';
    for (let row = 315; row < 410; row += 16) {
      ctx.fillRect(rx + col + 3, row, 10, 11);
    }
  }

  // Clock Housing Box (Tokyo)
  ctx.fillStyle = '#EAE6DF';
  drawRoundRect(ctx, rx - 68, 154, 136, 140, 8);
  ctx.fill();
  ctx.stroke();

  // Crimson & Gold decorative border on housing
  ctx.strokeStyle = '#C83E37';
  ctx.lineWidth = 3;
  drawRoundRect(ctx, rx - 62, 160, 124, 128, 4);
  ctx.stroke();

  // Sakura Blossom motifs in the 4 corners of the Tokyo clock housing
  const corners = [
    [rx - 50, 172], [rx + 50, 172],
    [rx - 50, 276], [rx + 50, 276]
  ];
  corners.forEach(([cx, cy]) => {
    ctx.fillStyle = '#F472B6';
    for (let a = 0; a < 5; a++) {
      const ang = (a * Math.PI * 2) / 5;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(ang) * 4, cy + Math.sin(ang) * 4, 3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(cx, cy, 2, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // --- 4. ANALOG CLOCK FACES (1-12 CLEAR NUMERALS + HANDS) ---
  function drawClock(cx, cy, radius, hour, minute, accentColor) {
    ctx.save();

    // Outer Bezel Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.arc(cx + 2, cy + 3, radius + 6, 0, Math.PI * 2);
    ctx.fill();

    // Outer Metallic Bezel
    ctx.fillStyle = accentColor;
    ctx.strokeStyle = '#1E293B';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Cream Clock Dial Face
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fill();
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtle inner decorative ring
    ctx.strokeStyle = 'rgba(30, 41, 59, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, radius - 22, 0, Math.PI * 2);
    ctx.stroke();

    // 60 Minute & 12 Hour Ticks around perimeter
    for (let i = 0; i < 60; i++) {
      const angle = (i * 6 - 90) * (Math.PI / 180);
      const isHour = i % 5 === 0;
      const outerR = radius - 3;
      const innerR = isHour ? radius - 9 : radius - 6;

      ctx.strokeStyle = '#1E293B';
      ctx.lineWidth = isHour ? 2.2 : 1;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(angle) * innerR, cy + Math.sin(angle) * innerR);
      ctx.lineTo(cx + Math.cos(angle) * outerR, cy + Math.sin(angle) * outerR);
      ctx.stroke();
    }

    // Clear Arabic Numerals 1 - 12
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 12.5px "Trebuchet MS", "Arial", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const numR = radius - 16.5;
    for (let num = 1; num <= 12; num++) {
      const angle = (num * 30 - 90) * (Math.PI / 180);
      const nx = cx + Math.cos(angle) * numR;
      const ny = cy + Math.sin(angle) * numR + 0.5;
      ctx.fillText(String(num), nx, ny);
    }

    // Calculate Angles for Hands
    const minAngle = (minute * 6 - 90) * (Math.PI / 180);
    const hrAngle = (((hour % 12) + minute / 60) * 30 - 90) * (Math.PI / 180);

    // Draw Minute Hand (Longer, Thinner, Drawn First so Hour Hand is clearly visible if overlapping at 12:00)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(minAngle);
    // Drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath();
    ctx.moveTo(-8, 1.5);
    ctx.lineTo(radius - 11, 1.5);
    ctx.lineTo(radius - 6, 0);
    ctx.lineTo(radius - 11, -1.5);
    ctx.lineTo(-8, -1.5);
    ctx.closePath();
    ctx.fill();

    // Minute hand body (Dark Navy/Black)
    ctx.fillStyle = '#1E293B';
    ctx.beginPath();
    ctx.moveTo(-9, 2.2);
    ctx.lineTo(radius - 12, 1.8);
    ctx.lineTo(radius - 7, 0);
    ctx.lineTo(radius - 12, -1.8);
    ctx.lineTo(-9, -2.2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Draw Hour Hand (Shorter, Broader, Distinct Spade/Pointer shape)
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(hrAngle);

    // Hour hand body (Crimson-edged or Dark with Gold/Red center so both hands are distinct even at 12:00)
    ctx.fillStyle = '#991B1B'; // Deep crimson-burgundy hour hand for unmistakable distinction
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 1.2;
    const hrLen = radius - 23;
    ctx.beginPath();
    ctx.moveTo(-7, 3.8);
    ctx.lineTo(hrLen - 6, 3.8);
    ctx.lineTo(hrLen, 0);
    ctx.lineTo(hrLen - 6, -3.8);
    ctx.lineTo(-7, -3.8);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();

    // Center Boss / Pin
    ctx.fillStyle = accentColor;
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(cx, cy, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(cx, cy, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Draw London Clock: 3:00 (Hour = 3, Minute = 0)
  drawClock(lx, 224, 52, 3, 0, '#D49B38');

  // Draw Tokyo Clock: 12:00 (3:00 + 9 hours = 12:00)
  drawClock(rx, 224, 52, 12, 0, '#D49B38');

  // --- 5. FOREGROUND FOLIAGE, BANNERS & TRAVEL POSTER FRAME ---
  // Decorative trees/clouds at base of towers
  // Left base foliage (London plane trees)
  ctx.fillStyle = '#2D5A4C';
  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 2;
  [[42, 430, 26], [72, 434, 22], [186, 434, 22], [214, 430, 26]].forEach(([tx, ty, tr]) => {
    ctx.beginPath();
    ctx.arc(tx, ty, tr, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  });

  // Right base foliage (Japanese Cherry Blossom trees)
  ctx.fillStyle = '#F472B6';
  [[298, 430, 26], [326, 434, 22], [442, 434, 22], [470, 430, 26]].forEach(([tx, ty, tr]) => {
    ctx.beginPath();
    ctx.arc(tx, ty, tr, Math.PI, 0);
    ctx.fill();
    ctx.stroke();
  });

  // Poster Bottom Pedestal / Label Band
  ctx.fillStyle = '#1E293B';
  ctx.fillRect(0, 428, 512, 84);

  // Gold horizontal divider lines
  ctx.strokeStyle = '#E2B86B';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(14, 432);
  ctx.lineTo(498, 432);
  ctx.stroke();

  // Center Vertical Divider Line between Left and Right Poster Halves
  ctx.strokeStyle = '#F4EFE6';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(256, 14);
  ctx.lineTo(256, 498);
  ctx.stroke();

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(256, 14);
  ctx.lineTo(256, 498);
  ctx.stroke();

  // --- 6. CLEAR 'LONDON' & 'TOKYO' LABELS ---
  function drawCityLabel(cx, cy, text, badgeColor) {
    ctx.save();
    const w = 184;
    const h = 44;
    const x = cx - w / 2;
    const y = cy - h / 2;

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    drawRoundRect(ctx, x + 3, y + 3, w, h, 6);
    ctx.fill();

    // Outer Gold Plaque
    ctx.fillStyle = '#E5BE73';
    ctx.strokeStyle = '#111827';
    ctx.lineWidth = 2.5;
    drawRoundRect(ctx, x, y, w, h, 6);
    ctx.fill();
    ctx.stroke();

    // Inner Colored Plate
    ctx.fillStyle = badgeColor;
    drawRoundRect(ctx, x + 5, y + 5, w - 10, h - 10, 4);
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Rivets
    ctx.fillStyle = '#E5BE73';
    [[x + 13, cy], [x + w - 13, cy]].forEach(([rx, ry]) => {
      ctx.beginPath();
      ctx.arc(rx, ry, 3, 0, Math.PI * 2);
      ctx.fill();
    });

    // Typography
    ctx.fillStyle = '#FFFDF9';
    ctx.font = 'bold 25px "Trebuchet MS", "Gill Sans", "Arial", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '3px';
    ctx.fillText(text, cx + 1.5, cy + 1);
    ctx.restore();
  }

  drawCityLabel(128, 466, 'LONDON', '#234E63');
  drawCityLabel(384, 466, 'TOKYO', '#9E2A2B');

  // --- 7. OUTER VINTAGE TRAVEL POSTER BORDER ---
  ctx.strokeStyle = '#F4EFE6';
  ctx.lineWidth = 14;
  ctx.strokeRect(7, 7, 498, 498);

  ctx.strokeStyle = '#1E293B';
  ctx.lineWidth = 3;
  ctx.strokeRect(14, 14, 484, 484);
}