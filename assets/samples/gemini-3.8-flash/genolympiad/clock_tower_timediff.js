async function render(stage) {
  const width = 512;
  const height = 512;

  // Create canvas with retina scaling
  const canvas = document.createElement('canvas');
  const dpr = window.devicePixelRatio || 2;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  canvas.style.width = `${width}px`;
  canvas.style.height = `${height}px`;
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(dpr, dpr);

  // Background - Vintage travel poster palette
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height);
  skyGrad.addColorStop(0, '#1E2D3D'); // Deep twilight navy
  skyGrad.addColorStop(0.45, '#3D5A73');
  skyGrad.addColorStop(0.75, '#C88D66'); // Terracotta dusk
  skyGrad.addColorStop(1, '#E8C59A'); // Pale golden horizon
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Decorative poster sunburst rays
  ctx.save();
  ctx.translate(width / 2, height * 0.65);
  ctx.fillStyle = 'rgba(255, 245, 220, 0.04)';
  for (let i = 0; i < 24; i++) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.arc(0, 0, 400, (i * 15 * Math.PI) / 180, ((i * 15 + 7.5) * Math.PI) / 180);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Stylized background clouds
  function drawCloud(cx, cy, w, h, alpha) {
    ctx.fillStyle = `rgba(255, 248, 235, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, w, h, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - w * 0.4, cy + h * 0.1, w * 0.6, h * 0.8, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + w * 0.4, cy + h * 0.1, w * 0.7, h * 0.85, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawCloud(120, 110, 70, 16, 0.12);
  drawCloud(390, 130, 85, 18, 0.12);
  drawCloud(256, 170, 95, 20, 0.10);

  // Helper: Draw stylized bevel brick / architectural lines
  function drawBands(x, y, w, h, step, stroke) {
    ctx.strokeStyle = stroke;
    ctx.lineWidth = 1;
    for (let py = y; py < y + h; py += step) {
      ctx.beginPath();
      ctx.moveTo(x, py);
      ctx.lineTo(x + w, py);
      ctx.stroke();
    }
  }

  // ==========================================
  // LEFT TOWER: Elizabeth Tower (Big Ben), London
  // ==========================================
  const lX = 142; // Tower centerline

  // Spire & Roof
  ctx.fillStyle = '#1D2A35'; // Deep slate
  ctx.beginPath();
  ctx.moveTo(lX, 42); // Spire peak
  ctx.lineTo(lX - 6, 85);
  ctx.lineTo(lX - 38, 140);
  ctx.lineTo(lX + 38, 140);
  ctx.lineTo(lX + 6, 85);
  ctx.closePath();
  ctx.fill();

  // Spire finial / details
  ctx.fillStyle = '#D9A74A'; // Gilded accents
  ctx.fillRect(lX - 1.5, 32, 3, 14);
  ctx.beginPath();
  ctx.arc(lX, 32, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Belfry gables & dormers
  ctx.fillStyle = '#C89D4B';
  ctx.beginPath();
  ctx.moveTo(lX - 36, 140);
  ctx.lineTo(lX - 22, 120);
  ctx.lineTo(lX - 8, 140);
  ctx.lineTo(lX + 8, 140);
  ctx.lineTo(lX + 22, 120);
  ctx.lineTo(lX + 36, 140);
  ctx.closePath();
  ctx.fill();

  // Upper Belfry section
  ctx.fillStyle = '#26343F';
  ctx.fillRect(lX - 44, 140, 88, 30);
  // Belfry louver slats
  ctx.fillStyle = '#182026';
  for (let i = -32; i <= 24; i += 16) {
    ctx.fillRect(lX + i, 145, 10, 20);
  }

  // Clock Housing cornice
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(lX - 52, 170, 104, 8);
  ctx.fillStyle = '#8C6C30';
  ctx.fillRect(lX - 48, 178, 96, 4);

  // Clock cube structure
  ctx.fillStyle = '#32404A';
  ctx.fillRect(lX - 48, 182, 96, 106);

  // Gothic decorative panel behind clock
  ctx.fillStyle = '#222C33';
  ctx.fillRect(lX - 44, 186, 88, 98);

  // Corner turrets
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(lX - 50, 180, 5, 110);
  ctx.fillRect(lX + 45, 180, 5, 110);

  // Lower tower shaft
  ctx.fillStyle = '#2A3640';
  ctx.fillRect(lX - 42, 288, 84, 160);
  drawBands(lX - 40, 296, 80, 150, 16, '#222D36');

  // Vertical panel slits
  ctx.fillStyle = '#1A2228';
  ctx.fillRect(lX - 28, 300, 12, 100);
  ctx.fillRect(lX - 6, 300, 12, 100);
  ctx.fillRect(lX + 16, 300, 12, 100);

  // ==========================================
  // RIGHT TOWER: Wako Clock Tower (Ginza), Tokyo
  // ==========================================
  const rX = 370; // Tower centerline

  // Tokyo Tower Cupola / Lantern & Spire
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(rX - 1.5, 48, 3, 20);
  ctx.beginPath();
  ctx.arc(rX, 46, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Dome / Curved Lantern
  ctx.fillStyle = '#2F3C48';
  ctx.beginPath();
  ctx.moveTo(rX - 16, 92);
  ctx.quadraticCurveTo(rX - 16, 68, rX, 68);
  ctx.quadraticCurveTo(rX + 16, 68, rX + 16, 92);
  ctx.closePath();
  ctx.fill();

  // Lantern columns
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(rX - 18, 92, 36, 5);
  ctx.fillStyle = '#1D252C';
  ctx.fillRect(rX - 14, 97, 28, 16);
  ctx.fillStyle = '#D4A853';
  for (let c = -14; c <= 14; c += 7) {
    ctx.fillRect(rX + c - 1, 97, 2, 16);
  }

  // Bell stage balustrade
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(rX - 26, 113, 52, 6);
  ctx.fillStyle = '#374754';
  ctx.fillRect(rX - 22, 119, 44, 22);

  // Stepped clock base podium
  ctx.fillStyle = '#C89D4B';
  ctx.fillRect(rX - 44, 141, 88, 7);
  ctx.fillStyle = '#8C6C30';
  ctx.fillRect(rX - 48, 148, 96, 6);

  // Tokyo Main Clock Body (Curved Art-Deco neo-classical tower)
  ctx.fillStyle = '#E8DFD3'; // Fine stone facade
  ctx.beginPath();
  ctx.moveTo(rX - 46, 154);
  ctx.lineTo(rX + 46, 154);
  ctx.lineTo(rX + 44, 288);
  ctx.lineTo(rX - 44, 288);
  ctx.closePath();
  ctx.fill();

  // Tokyo stone shadow & corner fluting
  ctx.fillStyle = '#D2C6B5';
  ctx.fillRect(rX - 46, 154, 8, 134);
  ctx.fillStyle = '#C2B5A2';
  ctx.fillRect(rX + 38, 154, 8, 134);

  // Tokyo lower building base
  ctx.fillStyle = '#DDD4C5';
  ctx.fillRect(rX - 52, 288, 104, 160);
  ctx.fillStyle = '#B8AC9A';
  ctx.fillRect(rX - 52, 288, 8, 160);
  ctx.fillRect(rX + 44, 288, 8, 160);
  // Tokyo windows / facade stonework
  ctx.fillStyle = '#222B32';
  for (let wy = 302; wy <= 390; wy += 28) {
    ctx.fillRect(rX - 36, wy, 16, 20);
    ctx.fillRect(rX - 8, wy, 16, 20);
    ctx.fillRect(rX + 20, wy, 16, 20);
  }

  // ==========================================
  // CLOCK DRAWING FUNCTION
  // ==========================================
  const clockY = 235;
  const clockRadius = 40;

  function drawAnalogClock(cx, cy, radius, hour, minute, theme) {
    ctx.save();

    // Outer square / circular bezel
    if (theme.squareFrame) {
      ctx.fillStyle = theme.frameColor;
      ctx.fillRect(cx - radius - 7, cy - radius - 7, (radius + 7) * 2, (radius + 7) * 2);
      // Gold corner details
      ctx.fillStyle = '#D4AF37';
      const corners = [
        [cx - radius - 5, cy - radius - 5],
        [cx + radius + 1, cy - radius - 5],
        [cx - radius - 5, cy + radius + 1],
        [cx + radius + 1, cy + radius + 1]
      ];
      corners.forEach(([kx, ky]) => ctx.fillRect(kx, ky, 4, 4));
    }

    // Outer Bezel Ring
    ctx.beginPath();
    ctx.arc(cx, cy, radius + 5, 0, Math.PI * 2);
    ctx.fillStyle = theme.bezel;
    ctx.fill();

    ctx.beginPath();
    ctx.arc(cx, cy, radius + 2, 0, Math.PI * 2);
    ctx.fillStyle = theme.innerRing;
    ctx.fill();

    // Clock Face Dial
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
    ctx.fillStyle = theme.dial;
    ctx.fill();

    // Minor minute tick marks
    ctx.strokeStyle = theme.tickMinor;
    ctx.lineWidth = 1;
    for (let m = 0; m < 60; m++) {
      if (m % 5 !== 0) {
        const rad = (m * 6 * Math.PI) / 180;
        const x1 = cx + Math.sin(rad) * (radius - 2.5);
        const y1 = cy - Math.cos(rad) * (radius - 2.5);
        const x2 = cx + Math.sin(rad) * (radius - 5);
        const y2 = cy - Math.cos(rad) * (radius - 5);
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.stroke();
      }
    }

    // Major hour tick marks & Numerals
    ctx.fillStyle = theme.numeral;
    ctx.strokeStyle = theme.tickMajor;
    ctx.font = 'bold 9px "Georgia", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let h = 1; h <= 12; h++) {
      const rad = (h * 30 * Math.PI) / 180;
      // Hour mark
      const tx1 = cx + Math.sin(rad) * (radius - 2);
      const ty1 = cy - Math.cos(rad) * (radius - 2);
      const tx2 = cx + Math.sin(rad) * (radius - 6);
      const ty2 = cy - Math.cos(rad) * (radius - 6);
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(tx1, ty1);
      ctx.lineTo(tx2, ty2);
      ctx.stroke();

      // Numeral (1 to 12 clearly drawn)
      const nx = cx + Math.sin(rad) * (radius - 12);
      const ny = cy - Math.cos(rad) * (radius - 12);
      ctx.fillText(h.toString(), nx, ny + 0.5);
    }

    // HANDS
    // Calculate angles (in radians; 0 rad = straight UP)
    const minuteRad = (minute * 6 * Math.PI) / 180;
    const hourRad = (((hour % 12) + minute / 60) * 30 * Math.PI) / 180;

    // Helper for stylized hand
    function drawHand(angleRad, length, width, tailLength, color, hasDiamond) {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(angleRad);
      ctx.fillStyle = color;
      ctx.strokeStyle = color;

      ctx.beginPath();
      ctx.moveTo(-width / 2, tailLength);
      ctx.lineTo(width / 2, tailLength);
      ctx.lineTo(width / 3, -length * 0.7);

      if (hasDiamond) {
        ctx.lineTo(width * 1.5, -length * 0.75);
        ctx.lineTo(0, -length);
        ctx.lineTo(-width * 1.5, -length * 0.75);
        ctx.lineTo(-width / 3, -length * 0.7);
      } else {
        ctx.lineTo(0, -length);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Draw Hour Hand
    drawHand(hourRad, radius * 0.52, 3.2, 5, theme.handColor, true);

    // Draw Minute Hand
    drawHand(minuteRad, radius * 0.78, 2.2, 6, theme.handColor, false);

    // Center Cap
    ctx.beginPath();
    ctx.arc(cx, cy, 3.5, 0, Math.PI * 2);
    ctx.fillStyle = theme.cap;
    ctx.fill();
    ctx.beginPath();
    ctx.arc(cx, cy, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = theme.handColor;
    ctx.fill();

    ctx.restore();
  }

  // Draw London Clock: 3:00 (Hour at 3, Minute at 12)
  drawAnalogClock(lX, clockY, clockRadius, 3, 0, {
    squareFrame: true,
    frameColor: '#172228',
    bezel: '#C89D4B',
    innerRing: '#0F1A21',
    dial: '#F9F5EC',
    numeral: '#151D24',
    tickMajor: '#151D24',
    tickMinor: '#7A848D',
    handColor: '#151C22',
    cap: '#C89D4B'
  });

  // Draw Tokyo Clock: 12:00 (9 hours ahead of 3:00 -> 12:00. Both hands point to 12)
  drawAnalogClock(rX, clockY, clockRadius, 12, 0, {
    squareFrame: false,
    bezel: '#7D6F60',
    innerRing: '#D8CEBE',
    dial: '#FFFFFF',
    numeral: '#242A2F',
    tickMajor: '#242A2F',
    tickMinor: '#999999',
    handColor: '#1C2126',
    cap: '#8E7750'
  });

  // ==========================================
  // CITY LABELS (Travel poster typography)
  // ==========================================
  function drawCityPlate(cx, y, text, subtext) {
    ctx.save();

    // Plaque background banner
    const pw = 110;
    const ph = 34;
    ctx.fillStyle = 'rgba(18, 24, 30, 0.85)';
    ctx.beginPath();
    ctx.roundRect(cx - pw / 2, y, pw, ph, 4);
    ctx.fill();

    // Plaque gold rim
    ctx.strokeStyle = '#D4AF37';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // City Name
    ctx.fillStyle = '#FFF8EE';
    ctx.font = '900 15px "Cinzel", "Times New Roman", "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.letterSpacing = '3px';
    ctx.fillText(text, cx, y + 13);

    // Decorative subtitle / coordinates / timezone indicator
    ctx.fillStyle = '#C89D4B';
    ctx.font = '600 7px "Trebuchet MS", sans-serif';
    ctx.letterSpacing = '1.5px';
    ctx.fillText(subtext, cx, y + 25);

    ctx.restore();
  }

  drawCityPlate(lX, 420, 'LONDON', 'UTC +0');
  drawCityPlate(rX, 420, 'TOKYO', 'UTC +9');

  // ==========================================
  // POSTER BORDER & HEADER
  // ==========================================
  // Header banner
  ctx.save();
  ctx.fillStyle = '#F5ECE1';
  ctx.font = 'bold 11px "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '4px';
  ctx.fillText('A SAME INSTANT ACROSS MERIDIANS', width / 2, 28);
  ctx.restore();

  // Outer framing borders
  ctx.strokeStyle = '#F5ECE1';
  ctx.lineWidth = 12;
  ctx.strokeRect(6, 6, width - 12, height - 12);

  ctx.strokeStyle = '#D4AF37';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(14, 14, width - 28, height - 28);
}