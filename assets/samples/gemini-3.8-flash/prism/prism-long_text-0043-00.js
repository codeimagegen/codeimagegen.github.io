async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Utility functions ---
  function drawRect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  // 1. SKY & DISTANT MONTMARTRE ROOFTOPS
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 180);
  skyGrad.addColorStop(0, '#8cb5e2');
  skyGrad.addColorStop(0.6, '#bfd7ee');
  skyGrad.addColorStop(1, '#eaf2f8');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 220);

  // Soft clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.arc(80, 50, 45, 0, Math.PI * 2);
  ctx.arc(120, 45, 35, 0, Math.PI * 2);
  ctx.arc(380, 40, 50, 0, Math.PI * 2);
  ctx.arc(430, 48, 40, 0, Math.PI * 2);
  ctx.fill();

  // Background buildings (Left side - sloping street behind)
  ctx.fillStyle = '#cfc6b8';
  ctx.beginPath();
  ctx.moveTo(0, 110);
  ctx.lineTo(135, 125);
  ctx.lineTo(135, 280);
  ctx.lineTo(0, 260);
  ctx.fill();

  // Left background roof (Zinc/slate mansard)
  ctx.fillStyle = '#535c68';
  ctx.beginPath();
  ctx.moveTo(0, 70);
  ctx.lineTo(135, 85);
  ctx.lineTo(135, 125);
  ctx.lineTo(0, 110);
  ctx.fill();

  // Chimneys on left background
  ctx.fillStyle = '#b35d46';
  ctx.fillRect(20, 52, 14, 24);
  ctx.fillRect(75, 60, 16, 28);
  ctx.fillStyle = '#d9826c';
  ctx.fillRect(22, 48, 10, 5);
  ctx.fillRect(77, 56, 12, 5);

  // Background building windows & green shutters (Rue Norvins depth)
  for (let r = 0; r < 3; r++) {
    for (let c = 0; c < 2; c++) {
      const wx = 18 + c * 50;
      const wy = 135 + r * 38;
      ctx.fillStyle = '#4a5b52'; // shutter green
      ctx.fillRect(wx - 8, wy, 7, 24);
      ctx.fillRect(wx + 17, wy, 7, 24);
      ctx.fillStyle = '#2b2a27'; // window pane
      ctx.fillRect(wx, wy, 16, 24);
      ctx.fillStyle = 'rgba(255,255,255,0.3)';
      ctx.fillRect(wx + 2, wy + 2, 5, 20);
    }
  }

  // Right background building
  ctx.fillStyle = '#d8d0c2';
  ctx.beginPath();
  ctx.moveTo(380, 130);
  ctx.lineTo(512, 110);
  ctx.lineTo(512, 340);
  ctx.lineTo(380, 320);
  ctx.fill();

  // Right mansard roof
  ctx.fillStyle = '#48515c';
  ctx.beginPath();
  ctx.moveTo(380, 80);
  ctx.lineTo(512, 55);
  ctx.lineTo(512, 110);
  ctx.lineTo(380, 130);
  ctx.fill();

  // Right dormer window & chimneys
  ctx.fillStyle = '#d8d0c2';
  ctx.fillRect(430, 75, 26, 32);
  ctx.fillStyle = '#222';
  ctx.fillRect(435, 80, 16, 24);
  ctx.fillStyle = '#bf6047';
  ctx.fillRect(480, 38, 18, 30);

  // 2. MAIN "LE CONSULAT" BUILDING FACADE
  // Central narrow iconic block
  const fx = 128;
  const fy = 95;
  const fw = 262;
  const fh = 265;

  // Mansard roof top of Le Consulat
  ctx.fillStyle = '#3a424b';
  ctx.beginPath();
  ctx.moveTo(fx - 4, fy);
  ctx.lineTo(fx + 22, fy - 42);
  ctx.lineTo(fx + fw - 22, fy - 42);
  ctx.lineTo(fx + fw + 4, fy);
  ctx.fill();

  // Vertical zinc seams on roof
  ctx.strokeStyle = '#2b3138';
  ctx.lineWidth = 1.5;
  for (let i = 1; i < 9; i++) {
    const rx1 = fx + 22 + i * 24;
    const rx2 = fx - 4 + i * 29;
    ctx.beginPath();
    ctx.moveTo(rx1, fy - 42);
    ctx.lineTo(rx2, fy);
    ctx.stroke();
  }

  // Roof chimneys
  ctx.fillStyle = '#a6523d';
  ctx.fillRect(fx + 28, fy - 62, 22, 26);
  ctx.fillRect(fx + fw - 48, fy - 58, 20, 22);
  ctx.fillStyle = '#d47159';
  ctx.fillRect(fx + 26, fy - 66, 26, 6);
  ctx.fillRect(fx + fw - 50, fy - 62, 24, 6);

  // White stone facade of Le Consulat
  const facadeGrad = ctx.createLinearGradient(fx, fy, fx + fw, fy + fh);
  facadeGrad.addColorStop(0, '#ffffff');
  facadeGrad.addColorStop(0.5, '#f8f6f0');
  facadeGrad.addColorStop(1, '#eeebe1');
  ctx.fillStyle = facadeGrad;
  ctx.fillRect(fx, fy, fw, fh);

  // Subtle architectural moldings / cornices
  ctx.fillStyle = '#e2ded2';
  ctx.fillRect(fx - 6, fy, fw + 12, 8); // Top roof cornice
  ctx.fillRect(fx - 3, fy + 78, fw + 6, 6); // Cornice below top floor
  ctx.fillRect(fx - 2, fy + 165, fw + 4, 6); // Cornice below 1st floor

  // Corner quoin stones / shadows
  ctx.fillStyle = 'rgba(0,0,0,0.06)';
  ctx.fillRect(fx, fy, 8, fh);
  ctx.fillRect(fx + fw - 8, fy, 8, fh);

  // 3. TOP FLOOR WINDOWS & FLOWER BOXES & FRENCH FLAG
  const topWinY = fy + 22;
  const winW = 34;
  const winH = 46;
  const topWinX = [fx + 45, fx + fw - 79];

  topWinX.forEach((wx, idx) => {
    // Window frame recess
    ctx.fillStyle = '#dcd7ca';
    ctx.fillRect(wx - 3, topWinY - 3, winW + 6, winH + 6);
    // Panes
    ctx.fillStyle = '#1e242b';
    ctx.fillRect(wx, topWinY, winW, winH);
    // Reflections & white mullions
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(wx, topWinY, winW, winH);
    ctx.beginPath();
    ctx.moveTo(wx + winW / 2, topWinY);
    ctx.lineTo(wx + winW / 2, topWinY + winH);
    ctx.moveTo(wx, topWinY + 16);
    ctx.lineTo(wx + winW, topWinY + 16);
    ctx.stroke();
    // Glass highlight
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.moveTo(wx + 2, topWinY + 2);
    ctx.lineTo(wx + 14, topWinY + 2);
    ctx.lineTo(wx + 4, topWinY + winH - 2);
    ctx.lineTo(wx + 2, topWinY + winH - 2);
    ctx.fill();

    // Flower Box
    const boxY = topWinY + winH - 8;
    ctx.fillStyle = '#3a2d27';
    ctx.fillRect(wx - 4, boxY + 2, winW + 8, 12);
    // Greenery
    ctx.fillStyle = '#2f5e31';
    for (let k = 0; k < 18; k++) {
      ctx.beginPath();
      ctx.arc(wx - 4 + k * 2.4, boxY + (k % 3) * 2, 4.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // Red Geranium blossoms
    ctx.fillStyle = '#e61e24';
    for (let k = 0; k < 14; k++) {
      ctx.beginPath();
      ctx.arc(wx - 2 + (k * 2.8), boxY - 1 + ((k * 3) % 5), 2.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#ff4d52';
    for (let k = 0; k < 8; k++) {
      ctx.beginPath();
      ctx.arc(wx + 1 + (k * 4.2), boxY - 2 + ((k * 2) % 4), 1.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // French Flag hanging proudly from the left window box
    if (idx === 0) {
      ctx.save();
      ctx.translate(wx - 2, boxY + 6);
      ctx.rotate(0.22);
      // Small pole
      ctx.strokeStyle = '#c4a050';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-4, -6);
      ctx.lineTo(14, 28);
      ctx.stroke();
      // Flag fabric waving
      const fw2 = 18, fh2 = 12;
      const fxo = 0, fyo = 4;
      ctx.fillStyle = '#002654'; // Blue
      ctx.fillRect(fxo, fyo, fw2 / 3, fh2);
      ctx.fillStyle = '#ffffff'; // White
      ctx.fillRect(fxo + fw2 / 3, fyo, fw2 / 3, fh2);
      ctx.fillStyle = '#ce1126'; // Red
      ctx.fillRect(fxo + (2 * fw2) / 3, fyo, fw2 / 3, fh2);
      ctx.restore();
    }
  });

  // 4. "LE CONSULAT" MAIN RED SIGN (Below top floor)
  const signY = fy + 88;
  const signW = fw - 30;
  const signX = fx + 15;
  const signH = 24;

  // White backboard with border
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(signX, signY, signW, signH);
  ctx.strokeStyle = '#c72c2c';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(signX + 1, signY + 1, signW - 2, signH - 2);

  // 3D Red text "LE CONSULAT"
  ctx.font = 'bold 15px "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  // Shadow
  ctx.fillStyle = '#7a1414';
  ctx.fillText('L E   C O N S U L A T', fx + fw / 2 + 1, signY + signH / 2 + 1);
  // Red front
  ctx.fillStyle = '#d31818';
  ctx.fillText('L E   C O N S U L A T', fx + fw / 2, signY + signH / 2);

  // 5. FIRST FLOOR: WINDOWS WITH INDIVIDUAL RED AWNINGS & CENTER LOGO
  const midWinY = fy + 120;
  const midWinX = [fx + 45, fx + fw - 79];

  // Windows with panes
  midWinX.forEach(wx => {
    ctx.fillStyle = '#1e242b';
    ctx.fillRect(wx, midWinY + 8, winW, winH - 6);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.strokeRect(wx, midWinY + 8, winW, winH - 6);

    // Quarter-dome red awning
    ctx.fillStyle = '#c71f25';
    ctx.beginPath();
    ctx.moveTo(wx - 4, midWinY + 16);
    ctx.quadraticCurveTo(wx + winW / 2, midWinY - 10, wx + winW + 4, midWinY + 16);
    ctx.closePath();
    ctx.fill();

    // Awning stripes / ribs
    ctx.strokeStyle = '#9e141a';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(wx + winW / 2, midWinY - 6);
    ctx.lineTo(wx + winW / 2, midWinY + 16);
    ctx.moveTo(wx + winW / 2, midWinY - 6);
    ctx.lineTo(wx + 4, midWinY + 16);
    ctx.moveTo(wx + winW / 2, midWinY - 6);
    ctx.lineTo(wx + winW - 4, midWinY + 16);
    ctx.stroke();

    // Scalloped lower fringe
    ctx.fillStyle = '#f5efe8';
    ctx.fillRect(wx - 4, midWinY + 16, winW + 8, 3);
  });

  // Distinctive Red & White square logo in between first-floor windows
  const logoX = fx + fw / 2 - 14;
  const logoY = midWinY + 12;
  ctx.fillStyle = '#d92525';
  ctx.fillRect(logoX - 1, logoY - 1, 30, 30);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(logoX + 2, logoY + 2, 24, 24);
  // Red inner diamond / cross crest
  ctx.fillStyle = '#d92525';
  ctx.beginPath();
  ctx.moveTo(logoX + 14, logoY + 4);
  ctx.lineTo(logoX + 23, logoY + 14);
  ctx.lineTo(logoX + 14, logoY + 24);
  ctx.lineTo(logoX + 5, logoY + 14);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(logoX + 14, logoY + 14, 4, 0, Math.PI * 2);
  ctx.fill();

  // Parisian street sign on corner (blue plaque with green border)
  ctx.fillStyle = '#1c6347';
  ctx.fillRect(fx + 10, midWinY + 24, 24, 14);
  ctx.fillStyle = '#1c3d73';
  ctx.fillRect(fx + 11, midWinY + 25, 22, 12);
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 4px sans-serif';
  ctx.fillText('RUE', fx + 22, midWinY + 29);
  ctx.fillText('NORVINS', fx + 22, midWinY + 34);

  // 6. GROUND FLOOR RESTAURANT STOREFRONT & LARGE STRIPED AWNING
  const groundY = fy + 172;

  // Ground facade dark green/brown wood and glass windows
  ctx.fillStyle = '#211d1a';
  ctx.fillRect(fx, groundY + 10, fw, 100);

  // Warm interior glow through storefront windows
  const intGrad = ctx.createLinearGradient(0, groundY + 25, 0, groundY + 90);
  intGrad.addColorStop(0, '#f2be61');
  intGrad.addColorStop(1, '#593215');
  ctx.fillStyle = intGrad;
  ctx.fillRect(fx + 18, groundY + 35, fw - 36, 52);

  // Window frames & curtains inside
  ctx.strokeStyle = '#2b211a';
  ctx.lineWidth = 3;
  ctx.strokeRect(fx + 18, groundY + 35, fw - 36, 52);
  ctx.beginPath();
  ctx.moveTo(fx + fw / 2, groundY + 35);
  ctx.lineTo(fx + fw / 2, groundY + 87);
  ctx.stroke();

  // Menu boards / chalkboards at entrance
  ctx.fillStyle = '#181818';
  ctx.fillRect(fx + 22, groundY + 45, 18, 30);
  ctx.strokeStyle = '#c2a66f';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(fx + 22, groundY + 45, 18, 30);
  ctx.fillStyle = '#f0f0f0';
  ctx.font = '3.5px sans-serif';
  ctx.fillText('MENU', fx + 31, groundY + 50);
  ctx.fillText('DU JOUR', fx + 31, groundY + 55);

  // --- LARGE RETRACTABLE AWNING (Teal Green and Vibrant Red Stripes) ---
  const awnTopY = groundY - 4;
  const awnBotY = groundY + 44;
  const awnLeftTop = fx - 10;
  const awnRightTop = fx + fw + 10;
  const awnLeftBot = fx - 28;
  const awnRightBot = fx + fw + 28;

  // Main slope trapezoid clipping
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(awnLeftTop, awnTopY);
  ctx.lineTo(awnRightTop, awnTopY);
  ctx.lineTo(awnRightBot, awnBotY);
  ctx.lineTo(awnLeftBot, awnBotY);
  ctx.closePath();
  ctx.clip();

  // Draw broad alternating stripes of Teal and Red
  const numStripes = 17;
  for (let s = 0; s < numStripes; s++) {
    const t0 = s / numStripes;
    const t1 = (s + 1) / numStripes;

    const xT0 = awnLeftTop + t0 * (awnRightTop - awnLeftTop);
    const xT1 = awnLeftTop + t1 * (awnRightTop - awnLeftTop);
    const xB0 = awnLeftBot + t0 * (awnRightBot - awnLeftBot);
    const xB1 = awnLeftBot + t1 * (awnRightBot - awnLeftBot);

    // Alternate color
    const isRed = s % 2 === 0;
    ctx.fillStyle = isRed ? '#cb2026' : '#146b65';

    ctx.beginPath();
    ctx.moveTo(xT0, awnTopY);
    ctx.lineTo(xT1, awnTopY);
    ctx.lineTo(xB1, awnBotY);
    ctx.lineTo(xB0, awnBotY);
    ctx.fill();

    // Pinstripe accent line
    ctx.strokeStyle = '#fff1e0';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(xT1, awnTopY);
    ctx.lineTo(xB1, awnBotY);
    ctx.stroke();
  }

  // Sunlight gradient over awning
  const sunGrad = ctx.createLinearGradient(0, awnTopY, 0, awnBotY);
  sunGrad.addColorStop(0, 'rgba(255,255,255,0.22)');
  sunGrad.addColorStop(0.7, 'rgba(0,0,0,0)');
  sunGrad.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(awnLeftBot - 10, awnTopY, (awnRightBot - awnLeftBot) + 20, awnBotY - awnTopY);
  ctx.restore();

  // Awning Valance (Drop edge banner with text)
  const valH = 15;
  ctx.fillStyle = '#b11b20';
  ctx.fillRect(awnLeftBot, awnBotY, awnRightBot - awnLeftBot, valH);

  // Scalloped bottom of valance
  ctx.fillStyle = '#b11b20';
  const valW = awnRightBot - awnLeftBot;
  const scallops = 24;
  const scW = valW / scallops;
  for (let sc = 0; sc < scallops; sc++) {
    ctx.beginPath();
    ctx.arc(awnLeftBot + sc * scW + scW / 2, awnBotY + valH, scW / 2, 0, Math.PI);
    ctx.fill();
  }

  // Gold/White elegant valance text: RESTAURANT LE CONSULAT
  ctx.fillStyle = '#ffffff';
  ctx.font = 'bold 7.5px "Georgia", serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('R E S T A U R A N T   L E   C O N S U L A T', fx + fw / 2, awnBotY + valH / 2 + 1);

  // Awning Shadow underneath
  const awnShadow = ctx.createLinearGradient(0, awnBotY + valH, 0, awnBotY + valH + 32);
  awnShadow.addColorStop(0, 'rgba(10, 8, 7, 0.65)');
  awnShadow.addColorStop(1, 'rgba(10, 8, 7, 0)');
  ctx.fillStyle = awnShadow;
  ctx.fillRect(awnLeftBot - 5, awnBotY + valH, awnRightBot - awnLeftBot + 10, 32);

  // 7. COBBLESTONE STREET & CURB
  const streetY = 325;

  // Base street tone
  const groundGrad = ctx.createLinearGradient(0, streetY, 0, 512);
  groundGrad.addColorStop(0, '#78736a');
  groundGrad.addColorStop(0.4, '#8c867b');
  groundGrad.addColorStop(1, '#a19a8d');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, streetY, 512, 512 - streetY);

  // Curving sidewalk curb line
  ctx.strokeStyle = '#c4bcaf';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.quadraticCurveTo(220, 395, 512, 380);
  ctx.stroke();

  // Curb shadow
  ctx.strokeStyle = '#4a4640';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, 423);
  ctx.quadraticCurveTo(220, 398, 512, 383);
  ctx.stroke();

  // Realistic cobblestone fans / rows (curved perspective lines)
  ctx.save();
  for (let cy = streetY + 10; cy < 512; cy += 8) {
    const progress = (cy - streetY) / (512 - streetY);
    const rowHeight = 4 + progress * 6;
    const stoneWidth = 9 + progress * 9;

    for (let cx = -20; cx < 530; cx += stoneWidth) {
      const jitterX = ((cx * 17 + cy * 29) % 5) - 2.5;
      const jitterY = ((cx * 31 + cy * 13) % 4) - 2;
      const shade = ((cx + cy * 7) % 3);

      ctx.fillStyle = shade === 0 ? '#8c8579' : shade === 1 ? '#7c766b' : '#9b9487';
      ctx.fillRect(cx + jitterX, cy + jitterY, stoneWidth - 2, rowHeight - 2);

      // Top/Left sun highlight
      ctx.fillStyle = 'rgba(255,255,255,0.18)';
      ctx.fillRect(cx + jitterX, cy + jitterY, stoneWidth - 2, 1.2);
      ctx.fillRect(cx + jitterX, cy + jitterY, 1.2, rowHeight - 2);

      // Bottom/Right mortar shadow
      ctx.fillStyle = 'rgba(0,0,0,0.22)';
      ctx.fillRect(cx + jitterX, cy + jitterY + rowHeight - 3, stoneWidth - 2, 1.2);
      ctx.fillRect(cx + jitterX + stoneWidth - 3, cy + jitterY, 1.2, rowHeight - 2);
    }
  }
  ctx.restore();

  // 8. LARGE RED PARASOL (Right terrace)
  const parX = 425;
  const parY = 270;
  const parR = 52;

  // Parasol dome
  ctx.fillStyle = '#c72127';
  ctx.beginPath();
  ctx.arc(parX, parY, parR, Math.PI * 0.95, Math.PI * 2.05);
  ctx.fill();
  // Parasol segments
  ctx.strokeStyle = '#8f1217';
  ctx.lineWidth = 1.8;
  for (let a = 0; a <= 5; a++) {
    const ang = Math.PI * (0.95 + a * 0.22);
    ctx.beginPath();
    ctx.moveTo(parX, parY - parR);
    ctx.lineTo(parX + Math.cos(ang) * parR, parY + Math.sin(ang) * 14);
    ctx.stroke();
  }
  // Scalloped edge of parasol
  ctx.fillStyle = '#a8161b';
  ctx.fillRect(parX - parR, parY, parR * 2, 7);

  // Pole
  ctx.strokeStyle = '#4a321a';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(parX, parY);
  ctx.lineTo(parX, parY + 88);
  ctx.stroke();

  // Parasol shadow on ground
  ctx.fillStyle = 'rgba(20, 15, 12, 0.35)';
  ctx.beginPath();
  ctx.ellipse(parX, parY + 95, 45, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // 9. OUTDOOR SEATING: BISTRO CHAIRS, ROUND TABLES, PATRONS & GLASSWARE
  // Helper to draw iconic Paris wicker bistro chair (curved rattan with diamond back)
  function drawBistroChair(cx, cy, scale, facingRight = true) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * (facingRight ? 1 : -1), scale);

    // Cast shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 18, 9, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#4a3319';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-7, 6);
    ctx.lineTo(-9, 20);
    ctx.moveTo(7, 6);
    ctx.lineTo(9, 20);
    ctx.stroke();

    // Seat
    ctx.fillStyle = '#cf3238';
    ctx.fillRect(-8, 3, 16, 4);

    // Wicker Backrest frame
    ctx.strokeStyle = '#4a3319';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.arc(0, -7, 8, Math.PI, 0);
    ctx.lineTo(8, 4);
    ctx.lineTo(-8, 4);
    ctx.closePath();
    ctx.stroke();

    // Wicker woven mesh pattern
    ctx.fillStyle = '#ebd5ad';
    ctx.fill();
    ctx.fillStyle = '#b8272d';
    for (let wy = -10; wy <= 0; wy += 3.5) {
      ctx.fillRect(-5, wy, 10, 1.5);
    }
    ctx.restore();
  }

  // Helper to draw round marble bistro table
  function drawBistroTable(tx, ty, scale) {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(scale, scale);

    // Table shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 22, 11, 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cast iron ornate pedestal
    ctx.strokeStyle = '#1e1c1b';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, 20);
    ctx.lineTo(-7, 22);
    ctx.moveTo(0, 20);
    ctx.lineTo(7, 22);
    ctx.stroke();

    // Round top (brass rim, marble surface)
    ctx.fillStyle = '#d1a84f'; // brass ring
    ctx.beginPath();
    ctx.ellipse(0, 0, 14, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#fdfcf7'; // white marble
    ctx.beginPath();
    ctx.ellipse(0, -0.6, 12.5, 4.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Drinks on table: tiny glasses, espresso cup, carafe
    ctx.fillStyle = '#8a1f23'; // red wine in glass
    ctx.fillRect(-4, -5, 2.5, 3.5);
    ctx.fillStyle = '#ffffff'; // coffee cup
    ctx.fillRect(3, -4, 3, 2.5);
    ctx.restore();
  }

  // Helper to draw seated person
  function drawPatron(px, py, scale, shirtCol, hairCol, hasHat = false) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);

    // Body/Jacket
    ctx.fillStyle = shirtCol;
    ctx.beginPath();
    ctx.ellipse(0, 0, 8, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.fillStyle = '#f0cbb0';
    ctx.beginPath();
    ctx.arc(0, -13, 5, 0, Math.PI * 2);
    ctx.fill();

    // Hair or Parisian Beret/Hat
    if (hasHat) {
      ctx.fillStyle = '#222';
      ctx.beginPath();
      ctx.ellipse(0, -16, 7, 2.8, -0.2, 0, Math.PI * 2);
      ctx.fill();
    } else {
      ctx.fillStyle = hairCol;
      ctx.beginPath();
      ctx.arc(0, -15, 5, Math.PI, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Arrange Cafe Tables & Chairs across terrace
  const tableData = [
    { x: 165, y: 345, s: 0.9 },
    { x: 212, y: 350, s: 0.95 },
    { x: 260, y: 348, s: 0.95 },
    { x: 308, y: 352, s: 1.0 },
    { x: 358, y: 355, s: 1.05 },
    { x: 420, y: 362, s: 1.1 } // under red parasol
  ];

  tableData.forEach((t, i) => {
    // Chairs behind table
    drawBistroChair(t.x - 12 * t.s, t.y - 12 * t.s, t.s * 0.95, true);
    drawBistroChair(t.x + 12 * t.s, t.y - 12 * t.s, t.s * 0.95, false);

    // Patrons seated
    const shirtColors = ['#1d4b75', '#d43f3f', '#ffffff', '#2c2e33', '#e0b538', '#4b6e51'];
    const hairColors = ['#2b1a13', '#664522', '#141414', '#a1723d', '#3d2518', '#b08b5d'];
    drawPatron(t.x - 11 * t.s, t.y - 14 * t.s, t.s * 0.95, shirtColors[i % 6], hairColors[i % 6], i % 2 === 1);
    if (i !== 2) {
      drawPatron(t.x + 11 * t.s, t.y - 14 * t.s, t.s * 0.95, shirtColors[(i + 3) % 6], hairColors[(i + 2) % 6], i === 4);
    }

    // Table in front
    drawBistroTable(t.x, t.y, t.s);

    // Additional chair in foreground angled
    if (i % 2 === 0) {
      drawBistroChair(t.x + 15 * t.s, t.y + 4 * t.s, t.s * 0.95, false);
    }
  });

  // Distant strolling tourists on the left and right street curves
  drawPatron(85, 305, 0.7, '#a33b3b', '#2b1a13');
  drawPatron(96, 302, 0.72, '#2d5378', '#63472d', true);
  drawPatron(485, 340, 0.82, '#383a3d', '#1a1816');
  drawPatron(498, 342, 0.8, '#d9b23f', '#422c1d');

  // 10. FOREGROUND STONE BOLLARDS & PARISIAN STREET DETAILS
  // Short, light-colored rounded granite bollards lining the curved pavement
  const bollards = [
    { x: 38, y: 440, h: 26, r: 6 },
    { x: 122, y: 425, h: 28, r: 6.5 },
    { x: 215, y: 412, h: 30, r: 7 },
    { x: 310, y: 400, h: 32, r: 7.5 }
  ];

  bollards.forEach(b => {
    // Bollard shadow
    ctx.fillStyle = 'rgba(0,0,0,0.32)';
    ctx.beginPath();
    ctx.ellipse(b.x + 12, b.y + b.h - 2, b.r * 2.2, 5, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Bollard cylinder body
    const bolGrad = ctx.createLinearGradient(b.x - b.r, 0, b.x + b.r, 0);
    bolGrad.addColorStop(0, '#dad2c5');
    bolGrad.addColorStop(0.3, '#f5efe4');
    bolGrad.addColorStop(0.8, '#bcb2a2');
    bolGrad.addColorStop(1, '#948b7d');

    ctx.fillStyle = bolGrad;
    ctx.fillRect(b.x - b.r, b.y, b.r * 2, b.h);

    // Domed rounded cap
    ctx.beginPath();
    ctx.arc(b.x, b.y + 1, b.r, Math.PI, 0);
    ctx.fill();

    // Ring groove accent on bollard
    ctx.strokeStyle = '#857b6e';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(b.x, b.y + 8, b.r - 0.5, 2, 0, 0, Math.PI);
    ctx.stroke();

    // Base collar
    ctx.fillStyle = '#aba191';
    ctx.fillRect(b.x - b.r - 2, b.y + b.h - 3, (b.r + 2) * 2, 3);
  });

  // Vintage Parisian street lantern on the left corner
  const lx = 48;
  const ly = 190;
  ctx.strokeStyle = '#232b28';
  ctx.lineWidth = 3;
  // Wall bracket
  ctx.beginPath();
  ctx.moveTo(25, ly + 25);
  ctx.lineTo(lx, ly);
  ctx.lineTo(lx, ly - 10);
  ctx.stroke();
  // Lantern frame
  ctx.fillStyle = '#232b28';
  ctx.fillRect(lx - 6, ly - 22, 12, 4); // cap
  ctx.fillRect(lx - 8, ly - 25, 16, 3);
  ctx.fillStyle = '#fce4a2'; // glowing glass
  ctx.beginPath();
  ctx.moveTo(lx - 5, ly - 18);
  ctx.lineTo(lx + 5, ly - 18);
  ctx.lineTo(lx + 3, ly - 4);
  ctx.lineTo(lx - 3, ly - 4);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#232b28';
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // 11. WARM ATMOSPHERIC POLISH & SUNLIGHT
  // Warm golden sunlight sweep from upper right
  const sunWash = ctx.createLinearGradient(512, 0, 0, 512);
  sunWash.addColorStop(0, 'rgba(255, 248, 220, 0.16)');
  sunWash.addColorStop(0.5, 'rgba(255, 235, 190, 0.04)');
  sunWash.addColorStop(1, 'rgba(0, 0, 0, 0.08)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vignette for timeless photographic depth
  const vignette = ctx.createRadialGradient(256, 240, 180, 256, 240, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(20,12,5,0.22)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}