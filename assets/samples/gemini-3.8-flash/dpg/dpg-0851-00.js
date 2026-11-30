async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded random for consistent organic grunge
  let seed = 42;
  function rnd() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }

  // --- 1. WALL & GROUND BASE ---
  const groundY = 440;

  // Wall gradient (grimy stark white / cool grey)
  const wallGrad = ctx.createLinearGradient(0, 0, 0, groundY);
  wallGrad.addColorStop(0, '#f2f2ef');
  wallGrad.addColorStop(0.4, '#ebebe6');
  wallGrad.addColorStop(0.8, '#deded8');
  wallGrad.addColorStop(1, '#c8c8c0');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, width, groundY);

  // Ground (weathered concrete / flagstone)
  const groundGrad = ctx.createLinearGradient(0, groundY, 0, height);
  groundGrad.addColorStop(0, '#42413e');
  groundGrad.addColorStop(0.1, '#5a5853');
  groundGrad.addColorStop(1, '#2c2a28');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, groundY, width, height - groundY);

  // Ground curb & crack line
  ctx.strokeStyle = '#22211f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(0, groundY);
  ctx.lineTo(width, groundY);
  ctx.stroke();

  // Ground textures & cracks
  ctx.strokeStyle = 'rgba(20,20,18,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    let gx = rnd() * width;
    let gy = groundY + rnd() * (height - groundY);
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + (rnd() - 0.5) * 40, gy + rnd() * 20);
    ctx.stroke();
  }

  // --- 2. WALL GRIME, STREAKS, WATER MARKS ---
  // Large subtle stains
  for (let i = 0; i < 18; i++) {
    let x = rnd() * width;
    let y = rnd() * (groundY - 50);
    let r = 30 + rnd() * 80;
    let radGrad = ctx.createRadialGradient(x, y, 0, x, y, r);
    let alpha = 0.04 + rnd() * 0.08;
    radGrad.addColorStop(0, `rgba(70, 65, 55, ${alpha})`);
    radGrad.addColorStop(0.6, `rgba(80, 75, 65, ${alpha * 0.5})`);
    radGrad.addColorStop(1, 'rgba(80, 75, 65, 0)');
    ctx.fillStyle = radGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Vertical grime drips / water streaks
  for (let i = 0; i < 45; i++) {
    let sx = rnd() * width;
    let sy = rnd() * 150;
    let len = 80 + rnd() * 260;
    let w = 1.5 + rnd() * 4;
    let streakGrad = ctx.createLinearGradient(sx, sy, sx, sy + len);
    let op = 0.04 + rnd() * 0.12;
    streakGrad.addColorStop(0, `rgba(45, 40, 32, 0)`);
    streakGrad.addColorStop(0.3, `rgba(40, 35, 28, ${op})`);
    streakGrad.addColorStop(0.8, `rgba(50, 42, 35, ${op * 1.2})`);
    streakGrad.addColorStop(1, `rgba(30, 25, 20, 0)`);
    ctx.fillStyle = streakGrad;
    ctx.fillRect(sx, sy, w, len);
  }

  // Dirt accumulation near base of wall
  const baseDirt = ctx.createLinearGradient(0, groundY - 60, 0, groundY);
  baseDirt.addColorStop(0, 'rgba(40, 35, 30, 0)');
  baseDirt.addColorStop(0.5, 'rgba(45, 40, 35, 0.15)');
  baseDirt.addColorStop(1, 'rgba(25, 22, 18, 0.45)');
  ctx.fillStyle = baseDirt;
  ctx.fillRect(0, groundY - 60, width, 60);

  // Plaster imperfections & micro-dots
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let py = 0; py < groundY; py++) {
    for (let px = 0; px < width; px++) {
      if (Math.random() < 0.08) {
        const idx = (py * width + px) * 4;
        const n = (Math.random() - 0.5) * 25;
        data[idx] = Math.min(255, Math.max(0, data[idx] + n));
        data[idx + 1] = Math.min(255, Math.max(0, data[idx + 1] + n));
        data[idx + 2] = Math.min(255, Math.max(0, data[idx + 2] + n));
      }
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // --- 3. VIBRANT GREEN DOOR ---
  const doorX = 35;
  const doorY = 28;
  const doorW = 165;
  const doorH = groundY - doorY;

  // Door Frame Exterior (Stone / Wood Trim)
  ctx.fillStyle = '#dedcd4';
  ctx.fillRect(doorX - 10, doorY - 10, doorW + 20, doorH + 10);

  // Outer frame shadow & reveal
  ctx.fillStyle = '#22221e';
  ctx.fillRect(doorX - 2, doorY - 2, doorW + 4, doorH + 2);

  // Door Inner Base Fill (Vibrant Emerald / Kelly Green)
  const doorGrad = ctx.createLinearGradient(doorX, doorY, doorX + doorW, doorY + doorH);
  doorGrad.addColorStop(0, '#009a49');
  doorGrad.addColorStop(0.4, '#00873e');
  doorGrad.addColorStop(1, '#00612c');
  ctx.fillStyle = doorGrad;
  ctx.fillRect(doorX, doorY, doorW, doorH);

  // Wood grain & streaks on door
  ctx.fillStyle = 'rgba(0, 40, 15, 0.08)';
  for (let i = 0; i < 30; i++) {
    let gx = doorX + rnd() * doorW;
    ctx.fillRect(gx, doorY, 1 + rnd() * 2, doorH);
  }

  // Door Panels (Classic 4 recessed panels)
  const panelMarginX = 14;
  const panelW = (doorW - panelMarginX * 3) / 2;
  const panelY1 = doorY + 24;
  const panelH1 = 140;
  const panelY2 = doorY + 195;
  const panelH2 = 185;

  const panels = [
    { x: doorX + panelMarginX, y: panelY1, w: panelW, h: panelH1 },
    { x: doorX + panelMarginX * 2 + panelW, y: panelY1, w: panelW, h: panelH1 },
    { x: doorX + panelMarginX, y: panelY2, w: panelW, h: panelH2 },
    { x: doorX + panelMarginX * 2 + panelW, y: panelY2, w: panelW, h: panelH2 },
  ];

  panels.forEach(p => {
    // Drop shadow inside recess
    ctx.fillStyle = 'rgba(0, 35, 12, 0.6)';
    ctx.fillRect(p.x, p.y, p.w, p.h);

    // Bevel highlights
    ctx.fillStyle = 'rgba(70, 220, 120, 0.4)';
    ctx.fillRect(p.x + 3, p.y + 3, p.w - 3, p.h - 3);

    // Recessed panel center
    const pGrad = ctx.createLinearGradient(p.x, p.y, p.x, p.y + p.h);
    pGrad.addColorStop(0, '#007534');
    pGrad.addColorStop(1, '#009e4c');
    ctx.fillStyle = pGrad;
    ctx.fillRect(p.x + 4, p.y + 4, p.w - 7, p.h - 7);

    // Inner panel border line
    ctx.strokeStyle = 'rgba(0, 40, 15, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(p.x + 8, p.y + 8, p.w - 16, p.h - 16);
  });

  // Door Hardware (Aged Brass Knob & Keyhole Plate)
  const knobX = doorX + doorW - 20;
  const knobY = doorY + doorH * 0.54;

  // Escutcheon plate
  ctx.fillStyle = '#4a3d21';
  ctx.fillRect(knobX - 6, knobY - 22, 12, 44);
  ctx.fillStyle = '#8a733e';
  ctx.fillRect(knobX - 5, knobY - 21, 10, 42);

  // Knob shadow
  ctx.beginPath();
  ctx.arc(knobX + 2, knobY - 2, 8, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fill();

  // Knob round handle
  const knobGrad = ctx.createRadialGradient(knobX - 2, knobY - 8, 1, knobX, knobY - 6, 8);
  knobGrad.addColorStop(0, '#f5e298');
  knobGrad.addColorStop(0.5, '#bfa14e');
  knobGrad.addColorStop(1, '#4a3b1a');
  ctx.beginPath();
  ctx.arc(knobX, knobY - 6, 7, 0, Math.PI * 2);
  ctx.fillStyle = knobGrad;
  ctx.fill();

  // Keyhole
  ctx.fillStyle = '#1a1408';
  ctx.beginPath();
  ctx.arc(knobX, knobY + 9, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(knobX - 1.5, knobY + 9, 3, 6);

  // Weathering / scuffs at bottom of green door
  const doorScuff = ctx.createLinearGradient(0, groundY - 40, 0, groundY);
  doorScuff.addColorStop(0, 'rgba(20, 18, 15, 0)');
  doorScuff.addColorStop(1, 'rgba(20, 18, 15, 0.45)');
  ctx.fillStyle = doorScuff;
  ctx.fillRect(doorX, groundY - 40, doorW, 40);

  // --- 4. BICYCLE CAST SHADOW ---
  ctx.save();
  ctx.fillStyle = 'rgba(25, 22, 20, 0.38)';
  ctx.filter = 'blur(6px)';

  // Floor shadow
  ctx.beginPath();
  ctx.ellipse(330, groundY + 12, 140, 15, -0.05, 0, Math.PI * 2);
  ctx.fill();

  // Wheel contact shadows
  ctx.beginPath();
  ctx.ellipse(225, groundY + 2, 28, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(420, groundY + 2, 28, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wall projection shadow
  ctx.beginPath();
  ctx.ellipse(310, 360, 100, 60, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- 5. BICYCLE RENDERING ---
  // Coordinates setup
  const rwX = 222; // rear wheel
  const rwY = 372;
  const fwX = 422; // front wheel
  const fwY = 372;
  const wheelR = 64;

  const bbX = 312; // bottom bracket (crank)
  const bbY = 372;
  const seatPostX = 282; // seat cluster
  const seatPostY = 248;
  const headTopX = 388; // head tube top
  const headTopY = 222;
  const headBotX = 394; // fork crown
  const headBotY = 258;

  // Helper: Draw bicycle wheel
  function drawWheel(wx, wy) {
    // Tire outer shadow/depth
    ctx.lineWidth = 6.5;
    ctx.strokeStyle = '#141414';
    ctx.beginPath();
    ctx.arc(wx, wy, wheelR, 0, Math.PI * 2);
    ctx.stroke();

    // Tread highlight
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = '#2b2b2b';
    ctx.beginPath();
    ctx.arc(wx, wy, wheelR + 1.8, 0, Math.PI * 2);
    ctx.stroke();

    // Rim (Dark metal / matte black rim)
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = '#262628';
    ctx.beginPath();
    ctx.arc(wx, wy, wheelR - 3, 0, Math.PI * 2);
    ctx.stroke();

    // Metal braking surface highlight
    ctx.lineWidth = 1;
    ctx.strokeStyle = '#555558';
    ctx.beginPath();
    ctx.arc(wx, wy, wheelR - 2, 0, Math.PI * 2);
    ctx.stroke();

    // Spokes
    ctx.lineWidth = 0.8;
    const numSpokes = 32;
    for (let i = 0; i < numSpokes; i++) {
      const angle = (i * Math.PI * 2) / numSpokes;
      const tangent = angle + (i % 2 === 0 ? 0.35 : -0.35);
      const hubRad = 7;
      const hx = wx + Math.cos(angle) * hubRad;
      const hy = wy + Math.sin(angle) * hubRad;
      const rx = wx + Math.cos(tangent) * (wheelR - 4);
      const ry = wy + Math.sin(tangent) * (wheelR - 4);

      ctx.strokeStyle = i % 2 === 0 ? 'rgba(190, 190, 195, 0.45)' : 'rgba(90, 90, 95, 0.55)';
      ctx.beginPath();
      ctx.moveTo(hx, hy);
      ctx.lineTo(rx, ry);
      ctx.stroke();
    }

    // Hub
    const hubGrad = ctx.createRadialGradient(wx - 2, wy - 2, 1, wx, wy, 8);
    hubGrad.addColorStop(0, '#88888e');
    hubGrad.addColorStop(0.5, '#333336');
    hubGrad.addColorStop(1, '#111112');
    ctx.fillStyle = hubGrad;
    ctx.beginPath();
    ctx.arc(wx, wy, 7, 0, Math.PI * 2);
    ctx.fill();

    // Axle nut
    ctx.fillStyle = '#cccccc';
    ctx.beginPath();
    ctx.arc(wx, wy, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw Wheels
  drawWheel(rwX, rwY);
  drawWheel(fwX, fwY);

  // Rear Sprocket / Cassette
  ctx.fillStyle = '#616166';
  ctx.beginPath();
  ctx.arc(rwX, rwY, 14, 0, Math.PI * 2);
  ctx.fill();

  // Bicycle Frame Tube Drawing Helper
  function drawTube(x1, y1, x2, y2, thickness = 4.5, highlight = true) {
    ctx.save();
    // Shadow / base black
    ctx.lineWidth = thickness;
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#111112';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    if (highlight) {
      // Cylindrical specular highlight
      ctx.lineWidth = thickness * 0.35;
      ctx.strokeStyle = '#424246';
      ctx.beginPath();
      ctx.moveTo(x1 - 0.7, y1 - 0.7);
      ctx.lineTo(x2 - 0.7, y2 - 0.7);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- REAR TRIANGLE & FORK ---
  // Chainstay (BB to rear hub)
  drawTube(bbX, bbY, rwX, rwY, 3.5);
  // Seatstay (Seat cluster to rear hub)
  drawTube(seatPostX, seatPostY, rwX, rwY, 3.2);

  // Front Fork (Head tube bottom to front hub)
  drawTube(headBotX, headBotY, fwX, fwY, 4.0);

  // --- MAIN TRIANGLE ---
  // Seat tube (BB to seat cluster)
  drawTube(bbX, bbY, seatPostX, seatPostY, 4.8);
  // Down tube (BB to lower head tube)
  drawTube(bbX, bbY, headBotX, headBotY - 2, 5.2);
  // Top tube (Seat cluster to upper head tube)
  drawTube(seatPostX, seatPostY + 2, headTopX, headTopY + 4, 4.6);
  // Head tube
  drawTube(headTopX, headTopY, headBotX, headBotY, 6.0);

  // --- CRANKSET, CHAIN & PEDALS ---
  // Chainring
  ctx.lineWidth = 2.5;
  ctx.strokeStyle = '#222224';
  ctx.fillStyle = '#18181a';
  ctx.beginPath();
  ctx.arc(bbX, bbY, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Chain
  ctx.strokeStyle = '#3a3a3e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(bbX, bbY - 18);
  ctx.lineTo(rwX, rwY - 14);
  ctx.moveTo(bbX, bbY + 18);
  ctx.lineTo(rwX, rwY + 14);
  ctx.stroke();

  // Crank arms & Pedals
  const crankAngle = 0.8;
  const crankLen = 22;
  const c1X = bbX + Math.cos(crankAngle) * crankLen;
  const c1Y = bbY + Math.sin(crankAngle) * crankLen;
  const c2X = bbX - Math.cos(crankAngle) * crankLen;
  const c2Y = bbY - Math.sin(crankAngle) * crankLen;

  drawTube(bbX, bbY, c1X, c1Y, 3.5, true);
  drawTube(bbX, bbY, c2X, c2Y, 3.5, false);

  // Pedal 1 (Front)
  ctx.fillStyle = '#1c1c1e';
  ctx.fillRect(c1X - 7, c1Y - 3, 14, 6);
  ctx.fillStyle = '#ff9900'; // Amber reflector hint
  ctx.fillRect(c1X - 6, c1Y - 1.5, 3, 3);

  // Pedal 2 (Back)
  ctx.fillStyle = '#111112';
  ctx.fillRect(c2X - 7, c2Y - 3, 14, 6);

  // --- SEAT POST & LEATHER SADDLE ---
  // Chrome Seat post
  drawTube(seatPostX, seatPostY, seatPostX - 5, seatPostY - 26, 3.5, true);

  // Saddle Underframe Springs (Classic Brooks style coil springs)
  ctx.strokeStyle = '#1c1c1e';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(seatPostX - 10, seatPostY - 24, 5, 0, Math.PI * 2);
  ctx.arc(seatPostX - 3, seatPostY - 24, 4.5, 0, Math.PI * 2);
  ctx.stroke();

  // Worn Brown Leather Saddle
  ctx.save();
  const saddleX = seatPostX - 22;
  const saddleY = seatPostY - 35;

  // Saddle body contour
  ctx.beginPath();
  ctx.moveTo(saddleX, saddleY + 10);
  // Rear curve
  ctx.bezierCurveTo(saddleX - 6, saddleY + 2, saddleX + 2, saddleY - 2, saddleX + 16, saddleY - 2);
  // Nose slope
  ctx.bezierCurveTo(saddleX + 32, saddleY - 1, saddleX + 44, saddleY + 6, saddleX + 48, saddleY + 8);
  // Nose tip
  ctx.bezierCurveTo(saddleX + 46, saddleY + 11, saddleX + 38, saddleY + 12, saddleX + 32, saddleY + 10);
  // Flange under
  ctx.bezierCurveTo(saddleX + 20, saddleY + 13, saddleX + 6, saddleY + 14, saddleX, saddleY + 10);
  ctx.closePath();

  // Rich worn vintage leather gradient
  const leatherGrad = ctx.createLinearGradient(saddleX, saddleY, saddleX + 48, saddleY + 14);
  leatherGrad.addColorStop(0, '#422517');
  leatherGrad.addColorStop(0.25, '#6a3b22');
  leatherGrad.addColorStop(0.6, '#874c2a');
  leatherGrad.addColorStop(0.85, '#542c17');
  leatherGrad.addColorStop(1, '#32190c');
  ctx.fillStyle = leatherGrad;
  ctx.fill();

  // Weathered wear & burnished leather sheen
  ctx.fillStyle = 'rgba(215, 145, 80, 0.28)';
  ctx.beginPath();
  ctx.ellipse(saddleX + 18, saddleY + 4, 11, 4, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Aged scuffs & dark distress lines on saddle
  ctx.strokeStyle = 'rgba(30, 12, 5, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(saddleX + 8, saddleY + 5);
  ctx.lineTo(saddleX + 24, saddleY + 3);
  ctx.moveTo(saddleX + 12, saddleY + 7);
  ctx.lineTo(saddleX + 20, saddleY + 8);
  ctx.stroke();

  // Copper / Brass Rivets on rear of saddle
  const rivets = [
    { x: saddleX + 2, y: saddleY + 7 },
    { x: saddleX + 6, y: saddleY + 4 },
    { x: saddleX + 12, y: saddleY + 1.5 },
    { x: saddleX + 18, y: saddleY + 1 }
  ];
  rivets.forEach(rv => {
    ctx.fillStyle = '#b8860b';
    ctx.beginPath();
    ctx.arc(rv.x, rv.y, 1.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffe082';
    ctx.beginPath();
    ctx.arc(rv.x - 0.4, rv.y - 0.4, 0.5, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // --- HANDLEBARS, STEM & BRAKES ---
  // Stem (Extends from head tube)
  drawTube(headTopX, headTopY, headTopX - 4, headTopY - 18, 3.8, true);
  drawTube(headTopX - 4, headTopY - 18, headTopX + 8, headTopY - 22, 3.8, true);

  // Black Handlebars (Classic North Road / Swept-back urban bar)
  const barCenterX = headTopX + 8;
  const barCenterY = headTopY - 22;

  ctx.save();
  ctx.strokeStyle = '#18181a';
  ctx.lineWidth = 4.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(barCenterX - 14, barCenterY + 4);
  ctx.bezierCurveTo(barCenterX - 4, barCenterY - 4, barCenterX + 12, barCenterY - 6, barCenterX + 16, barCenterY);
  ctx.stroke();

  // Handlebar Highlight
  ctx.strokeStyle = '#3e3e42';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(barCenterX - 13, barCenterY + 3);
  ctx.bezierCurveTo(barCenterX - 4, barCenterY - 5, barCenterX + 11, barCenterY - 7, barCenterX + 15, barCenterY - 1);
  ctx.stroke();

  // Black Textured Handle Grips
  ctx.strokeStyle = '#0a0a0c';
  ctx.lineWidth = 5.5;
  ctx.beginPath();
  ctx.moveTo(barCenterX - 22, barCenterY + 11);
  ctx.lineTo(barCenterX - 11, barCenterY + 3);
  ctx.stroke();

  // Grip ribbing
  ctx.strokeStyle = '#222226';
  ctx.lineWidth = 1.2;
  for (let g = 0; g < 4; g++) {
    let gx = barCenterX - 20 + g * 2.8;
    let gy = barCenterY + 9.5 - g * 2.2;
    ctx.beginPath();
    ctx.moveTo(gx - 1.5, gy - 2);
    ctx.lineTo(gx + 1.5, gy + 2);
    ctx.stroke();
  }

  // Brake Levers (Alloy with black clamp)
  ctx.strokeStyle = '#8a8a92';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(barCenterX - 9, barCenterY + 3);
  ctx.quadraticCurveTo(barCenterX - 14, barCenterY + 9, barCenterX - 12, barCenterY + 18);
  ctx.stroke();

  // Brake cable housing curving gracefully down
  ctx.strokeStyle = '#1b1b1c';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(barCenterX - 8, barCenterY + 2);
  ctx.bezierCurveTo(headTopX - 15, headTopY, headTopX - 10, headTopY + 35, headBotX + 2, headBotY + 25);
  ctx.stroke();
  ctx.restore();

  // Minimal urban kickstand holding bike upright
  drawTube(bbX - 14, bbY + 4, bbX - 22, groundY, 2.5, true);

  // --- 6. OVERALL LIGHTING ATMOSPHERE & CONTRAST VIGNETTE ---
  const vigGrad = ctx.createRadialGradient(width * 0.45, height * 0.45, 140, width * 0.5, height * 0.5, 340);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(0.7, 'rgba(15, 12, 10, 0.12)');
  vigGrad.addColorStop(1, 'rgba(8, 6, 5, 0.42)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, width, height);

  // Subtle natural sunlight wash across top left
  const sunWash = ctx.createLinearGradient(0, 0, width, height);
  sunWash.addColorStop(0, 'rgba(255, 250, 230, 0.12)');
  sunWash.addColorStop(0.5, 'rgba(255, 240, 210, 0.03)');
  sunWash.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(0, 0, width, height);
}