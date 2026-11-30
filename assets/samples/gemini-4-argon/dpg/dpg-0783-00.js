async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for reproducible realism
  let seed = 987654321;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  // --- 1. BRICK WALL BACKGROUND ---
  // Mortar base
  ctx.fillStyle = '#c8bdaf';
  ctx.fillRect(0, 0, 512, 512);

  // Subtle mortar noise
  for (let i = 0; i < 12000; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.12)' : 'rgba(60,45,35,0.12)';
    ctx.fillRect(rand() * 512, rand() * 512, 1.5, 1.5);
  }

  // Earthy warm brick palette
  const brickPalette = [
    [156, 74, 52],   // Warm terracotta
    [138, 62, 43],   // Deep rust red
    [168, 92, 62],   // Ochre sienna
    [122, 58, 44],   // Burnt umber
    [176, 108, 74],  // Warm tan/clay
    [108, 52, 42],   // Aged dark brick
    [148, 82, 58]    // Medium earthy red
  ];

  const rowH = 22;
  const brickW = 62;
  const mortar = 3.5;

  function drawBrick(x, y, w, h) {
    const base = brickPalette[Math.floor(rand() * brickPalette.length)];
    const shift = (rand() - 0.5) * 18;
    const r = Math.min(255, Math.max(0, Math.round(base[0] + shift)));
    const g = Math.min(255, Math.max(0, Math.round(base[1] + shift * 0.8)));
    const b = Math.min(255, Math.max(0, Math.round(base[2] + shift * 0.6)));

    // Recessed mortar shadow (top and left inside joint)
    ctx.fillStyle = 'rgba(40, 28, 20, 0.35)';
    ctx.fillRect(x - 1, y - 1, w + 2, h + 2);

    // Brick body gradient
    const bGrad = ctx.createLinearGradient(x, y, x, y + h);
    bGrad.addColorStop(0, `rgb(${Math.min(255, r + 14)}, ${Math.min(255, g + 10)}, ${Math.min(255, b + 8)})`);
    bGrad.addColorStop(0.25, `rgb(${r}, ${g}, ${b})`);
    bGrad.addColorStop(1, `rgb(${Math.max(0, r - 18)}, ${Math.max(0, g - 14)}, ${Math.max(0, b - 12)})`);
    ctx.fillStyle = bGrad;

    // Slightly irregular brick corners
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, 1.5);
    ctx.fill();

    // Surface texture & weathering on each brick
    const specks = Math.floor((w * h) / 28);
    for (let s = 0; s < specks; s++) {
      const sx = x + rand() * (w - 2);
      const sy = y + rand() * (h - 2);
      ctx.fillStyle = rand() > 0.45 ? 'rgba(30,15,10,0.16)' : 'rgba(245,220,190,0.12)';
      ctx.fillRect(sx, sy, 1 + rand() * 2.5, 1 + rand() * 1.5);
    }

    // Subtle top edge highlight catching sunlight
    ctx.fillStyle = 'rgba(255, 235, 210, 0.14)';
    ctx.fillRect(x + 1, y, w - 2, 1.2);
  }

  for (let row = 0; row * rowH < 512 + rowH; row++) {
    const y = row * rowH;
    const offset = (row % 2 === 0) ? 0 : -brickW / 2;
    for (let col = -1; col * brickW < 512 + brickW; col++) {
      const x = col * brickW + offset + (rand() - 0.5) * 1.2;
      const yJit = y + (rand() - 0.5) * 0.8;
      drawBrick(x + mortar / 2, yJit + mortar / 2, brickW - mortar, rowH - mortar);
    }
  }

  // Global warm sunlight & vignette overlay on brickwork
  const wallLight = ctx.createRadialGradient(140, 120, 40, 260, 260, 460);
  wallLight.addColorStop(0, 'rgba(255, 235, 200, 0.12)');
  wallLight.addColorStop(0.6, 'rgba(0, 0, 0, 0)');
  wallLight.addColorStop(1, 'rgba(25, 15, 10, 0.42)');
  ctx.fillStyle = wallLight;
  ctx.fillRect(0, 0, 512, 512);


  // --- 2. ARCHED LATTICE WINDOW (Right Side) ---
  const winCX = 408;
  const winArchCY = 195;
  const winR = 68;
  const winBot = 405;
  const winLeft = winCX - winR;
  const winRight = winCX + winR;

  function defineArchPath(context, cx, cy, r, bottomY) {
    context.beginPath();
    context.arc(cx, cy, r, Math.PI, 0, false);
    context.lineTo(cx + r, bottomY);
    context.lineTo(cx - r, bottomY);
    context.closePath();
  }

  // Outer shadow cast by stone arch surround and sill
  ctx.save();
  ctx.shadowColor = 'rgba(15, 8, 5, 0.65)';
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  defineArchPath(ctx, winCX, winArchCY, winR + 22, winBot + 4);
  ctx.fillStyle = '#5a2b20';
  ctx.fill();
  ctx.restore();

  // Brick/Stone Voussoirs (Arched header bricks)
  const numVoussoirs = 15;
  const innerArchR = winR + 3;
  const outerArchR = winR + 23;
  for (let i = 0; i < numVoussoirs; i++) {
    const a0 = Math.PI + (i / numVoussoirs) * Math.PI;
    const a1 = Math.PI + ((i + 1) / numVoussoirs) * Math.PI;
    const gap = 0.014;

    ctx.beginPath();
    ctx.arc(winCX, winArchCY, outerArchR, a0 + gap, a1 - gap, false);
    ctx.arc(winCX, winArchCY, innerArchR, a1 - gap, a0 + gap, true);
    ctx.closePath();

    // Keystone in center is sandstone, others are alternating warm brick tones
    if (i === 7) {
      ctx.fillStyle = '#c4b49e';
    } else {
      const shade = i % 2 === 0 ? '#8c3c2a' : '#a44b35';
      ctx.fillStyle = shade;
    }
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,20,15,0.45)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // Vertical brick/stone jambs on sides of window
  const jambBlocks = 9;
  const jambH = (winBot - winArchCY) / jambBlocks;
  for (let i = 0; i < jambBlocks; i++) {
    const by = winArchCY + i * jambH;
    // Left jamb
    ctx.fillStyle = i % 2 === 0 ? '#96422f' : '#7e3626';
    ctx.fillRect(winLeft - 21, by + 1.5, 19, jambH - 3);
    // Right jamb
    ctx.fillStyle = i % 2 === 1 ? '#96422f' : '#853a28';
    ctx.fillRect(winRight + 2, by + 1.5, 19, jambH - 3);
  }

  // Deep Window Recess & Interior Glimpse
  ctx.save();
  defineArchPath(ctx, winCX, winArchCY, winR, winBot);
  ctx.clip();

  // Warm dim interior base
  const intGrad = ctx.createLinearGradient(winLeft, winArchCY - winR, winRight, winBot);
  intGrad.addColorStop(0, '#100c0a');
  intGrad.addColorStop(0.35, '#1e1612');
  intGrad.addColorStop(0.75, '#2b1e16');
  intGrad.addColorStop(1, '#17110e');
  ctx.fillStyle = intGrad;
  ctx.fillRect(winLeft, winArchCY - winR, winR * 2, winBot - (winArchCY - winR));

  // Interior glimpse details: distant warm chandelier/sconce glow
  const sconceGlow = ctx.createRadialGradient(winCX - 18, winArchCY + 28, 3, winCX - 18, winArchCY + 28, 72);
  sconceGlow.addColorStop(0, 'rgba(255, 220, 145, 0.85)');
  sconceGlow.addColorStop(0.18, 'rgba(245, 165, 75, 0.45)');
  sconceGlow.addColorStop(0.55, 'rgba(160, 85, 35, 0.15)');
  sconceGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = sconceGlow;
  ctx.fillRect(winLeft, winArchCY - winR, winR * 2, winBot - (winArchCY - winR));

  // Interior bookshelf / wooden paneling silhouettes
  ctx.fillStyle = 'rgba(48, 31, 20, 0.75)';
  ctx.fillRect(winLeft + 10, winArchCY + 55, 58, 150);
  // Shelves & book shapes catching warm light
  for (let sy = winArchCY + 70; sy < winBot - 20; sy += 26) {
    ctx.fillStyle = 'rgba(28, 16, 10, 0.9)';
    ctx.fillRect(winLeft + 12, sy, 54, 4);
    for (let bx = winLeft + 15; bx < winLeft + 60; bx += 7) {
      const bh = 14 + (bx % 5) * 1.5;
      ctx.fillStyle = (bx % 2 === 0) ? 'rgba(130, 65, 42, 0.55)' : 'rgba(95, 78, 52, 0.5)';
      ctx.fillRect(bx, sy - bh, 5, bh);
    }
  }

  // Interior stone arch doorway on the right side of the room
  ctx.fillStyle = 'rgba(75, 52, 36, 0.5)';
  ctx.beginPath();
  ctx.arc(winCX + 38, winArchCY + 105, 32, Math.PI, 0);
  ctx.lineTo(winCX + 70, winBot);
  ctx.lineTo(winCX + 6, winBot);
  ctx.closePath();
  ctx.fill();

  // Warm lamp bulb point
  ctx.fillStyle = '#fff3d1';
  ctx.beginPath();
  ctx.arc(winCX - 18, winArchCY + 28, 4.5, 0, Math.PI * 2);
  ctx.fill();

  // Exterior sky/daylight reflection across the glass
  const skyRefl = ctx.createLinearGradient(winLeft, winArchCY - winR, winRight, winArchCY + 90);
  skyRefl.addColorStop(0, 'rgba(210, 230, 245, 0.28)');
  skyRefl.addColorStop(0.45, 'rgba(190, 215, 230, 0.10)');
  skyRefl.addColorStop(0.6, 'rgba(255, 255, 255, 0.0)');
  skyRefl.addColorStop(1, 'rgba(180, 205, 220, 0.08)');
  ctx.fillStyle = skyRefl;
  ctx.fillRect(winLeft, winArchCY - winR, winR * 2, winBot - (winArchCY - winR));

  // Diagonal glass sheen streaks
  ctx.fillStyle = 'rgba(255, 255, 255, 0.07)';
  ctx.beginPath();
  ctx.moveTo(winLeft - 10, winArchCY + 20);
  ctx.lineTo(winLeft + 55, winArchCY - winR);
  ctx.lineTo(winLeft + 85, winArchCY - winR);
  ctx.lineTo(winLeft - 10, winArchCY + 65);
  ctx.closePath();
  ctx.fill();

  // --- Lattice Design (Diamond Leaded Cames + Individual Faceted Glint) ---
  const latSpace = 22;
  const slope = 1.35; // Steep classic diamond lattice

  // Subtle individual glass quarry highlights
  ctx.lineWidth = 1;
  for (let k = -15; k < 25; k++) {
    const yStart = winArchCY - winR + k * latSpace;
    // Down-right lines
    ctx.beginPath();
    ctx.moveTo(winLeft - 20, yStart);
    ctx.lineTo(winRight + 20, yStart + (winR * 2 + 40) * slope);
    // Up-right lines
    ctx.moveTo(winLeft - 20, yStart + (winR * 2 + 40) * slope);
    ctx.lineTo(winRight + 20, yStart);
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.65)';
    ctx.lineWidth = 4.2;
    ctx.stroke();

    // Metallic lead came highlight
    ctx.strokeStyle = 'rgba(145, 152, 158, 0.55)';
    ctx.lineWidth = 1.3;
    ctx.stroke();
  }

  // Horizontal saddle bars supporting the lattice
  for (let hy = winArchCY; hy < winBot; hy += 68) {
    ctx.fillStyle = '#1c1e21';
    ctx.fillRect(winLeft, hy, winR * 2, 3.5);
    ctx.fillStyle = 'rgba(180, 185, 190, 0.4)';
    ctx.fillRect(winLeft, hy, winR * 2, 1);
  }

  // Inner casement dark iron/wood frame border
  defineArchPath(ctx, winCX, winArchCY, winR, winBot);
  ctx.strokeStyle = '#1f1916';
  ctx.lineWidth = 12;
  ctx.stroke();
  ctx.strokeStyle = '#4a3d36';
  ctx.lineWidth = 4;
  ctx.stroke();

  // Deep interior recess shadow cast from top-left onto glass
  ctx.save();
  defineArchPath(ctx, winCX + 7, winArchCY + 9, winR, winBot);
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.55)';
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // End window clip

  // Weathered Stone Window Sill
  const sillX = winLeft - 24;
  const sillY = winBot - 2;
  const sillW = (winR + 24) * 2;
  const sillH = 22;

  const sillGrad = ctx.createLinearGradient(sillX, sillY, sillX, sillY + sillH);
  sillGrad.addColorStop(0, '#ded4c6');
  sillGrad.addColorStop(0.25, '#c7bba9');
  sillGrad.addColorStop(0.85, '#9e9280');
  sillGrad.addColorStop(1, '#756b5c');
  ctx.fillStyle = sillGrad;
  ctx.beginPath();
  ctx.roundRect(sillX, sillY, sillW, sillH, 2);
  ctx.fill();

  // Sill stone texture & bottom corbel lip
  ctx.fillStyle = '#8b7f6e';
  ctx.fillRect(sillX + 8, sillY + sillH, sillW - 16, 6);
  for (let i = 0; i < 180; i++) {
    ctx.fillStyle = rand() > 0.5 ? 'rgba(60,50,40,0.2)' : 'rgba(255,250,240,0.2)';
    ctx.fillRect(sillX + rand() * sillW, sillY + rand() * sillH, 2, 1.5);
  }


  // --- 3. LARGE CIRCULAR GREEN CLOCK (Left/Center-Left) ---
  const clkX = 166;
  const clkY = 258;
  const outerR = 142;
  const faceR = 117;

  // Heavy wrought-iron mounting brackets anchoring clock to brick wall
  const bracketAngles = [-Math.PI * 0.75, -Math.PI * 0.25, Math.PI * 0.25, Math.PI * 0.75];
  bracketAngles.forEach(ang => {
    ctx.save();
    ctx.translate(clkX + Math.cos(ang) * (outerR - 4), clkY + Math.sin(ang) * (outerR - 4));
    ctx.rotate(ang);
    ctx.shadowColor = 'rgba(0,0,0,0.7)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#24201d';
    ctx.beginPath();
    ctx.roundRect(-6, -9, 22, 18, 3);
    ctx.fill();
    // Brass bolt head
    ctx.fillStyle = '#b89246';
    ctx.beginPath();
    ctx.arc(9, 0, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Realistic multi-layered drop shadow cast onto the brick wall
  ctx.save();
  ctx.beginPath();
  ctx.arc(clkX + 14, clkY + 18, outerR + 2, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(12, 6, 3, 0.52)';
  ctx.filter = 'blur(12px)';
  ctx.fill();

  ctx.beginPath();
  ctx.arc(clkX + 6, clkY + 8, outerR, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(15, 8, 4, 0.65)';
  ctx.filter = 'blur(4px)';
  ctx.fill();
  ctx.restore();

  // Outer Molded Casing (Dark Bronze / Aged Brass & Verdigris)
  const casingGrad = ctx.createLinearGradient(clkX - outerR, clkY - outerR, clkX + outerR, clkY + outerR);
  casingGrad.addColorStop(0, '#594b38');
  casingGrad.addColorStop(0.25, '#3b3124');
  casingGrad.addColorStop(0.5, '#251e16');
  casingGrad.addColorStop(0.8, '#4a3d2c');
  casingGrad.addColorStop(1, '#1a1510');
  ctx.beginPath();
  ctx.arc(clkX, clkY, outerR, 0, Math.PI * 2);
  ctx.fillStyle = casingGrad;
  ctx.fill();

  // Stepped Metallic Gold/Brass Bezel Rings
  function drawBezelRing(r, width, colors) {
    const g = ctx.createLinearGradient(clkX - r, clkY - r, clkX + r, clkY + r);
    for (const [stop, col] of colors) g.addColorStop(stop, col);
    ctx.beginPath();
    ctx.arc(clkX, clkY, r, 0, Math.PI * 2);
    ctx.strokeStyle = g;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Outer polished brass rim
  drawBezelRing(outerR - 6, 7, [
    [0.0, '#f7e5a9'],
    [0.2, '#c99e48'],
    [0.45, '#7a5c22'],
    [0.7, '#e3be6b'],
    [0.9, '#8c6928'],
    [1.0, '#4f3a14']
  ]);

  // Recessed dark bronze channel with decorative rivets
  drawBezelRing(outerR - 14, 9, [
    [0.0, '#232b24'],
    [0.5, '#161c17'],
    [1.0, '#303b32']
  ]);

  const numRivets = 24;
  for (let i = 0; i < numRivets; i++) {
    const a = (i / numRivets) * Math.PI * 2;
    const rx = clkX + Math.cos(a) * (outerR - 14);
    const ry = clkY + Math.sin(a) * (outerR - 14);
    const rGrad = ctx.createRadialGradient(rx - 1, ry - 1, 0.3, rx, ry, 2.8);
    rGrad.addColorStop(0, '#fff3c4');
    rGrad.addColorStop(0.5, '#c79b42');
    rGrad.addColorStop(1, '#402e0d');
    ctx.fillStyle = rGrad;
    ctx.beginPath();
    ctx.arc(rx, ry, 2.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Inner bright gold bevel framing the green face
  drawBezelRing(faceR + 4.5, 6, [
    [0.0, '#5e4519'],
    [0.3, '#e8c46e'],
    [0.55, '#8f6b29'],
    [0.82, '#fff0ba'],
    [1.0, '#70521c']
  ]);

  // --- GREEN CLOCK FACE ---
  ctx.save();
  ctx.beginPath();
  ctx.arc(clkX, clkY, faceR, 0, Math.PI * 2);
  ctx.clip();

  // Rich British Racing / Emerald Hunter Green radial gradient
  const faceGrad = ctx.createRadialGradient(clkX - 32, clkY - 36, 12, clkX, clkY, faceR);
  faceGrad.addColorStop(0, '#2a6b53');    // Sunlit emerald highlight
  faceGrad.addColorStop(0.45, '#1b4d3b'); // Deep hunter green
  faceGrad.addColorStop(0.82, '#113628'); // Dark forest edge
  faceGrad.addColorStop(1, '#0a2219');    // Deepest rim shadow
  ctx.fillStyle = faceGrad;
  ctx.fillRect(clkX - faceR, clkY - faceR, faceR * 2, faceR * 2);

  // Subtle concentric brushed-enamel & guilloché texture
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
  ctx.lineWidth = 1;
  for (let r = 8; r < faceR; r += 2.5) {
    ctx.beginPath();
    ctx.arc(clkX, clkY, r, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Central decorative rosette medallion
  const centerR = 48;
  const medGrad = ctx.createRadialGradient(clkX - 10, clkY - 10, 4, clkX, clkY, centerR);
  medGrad.addColorStop(0, '#235c47');
  medGrad.addColorStop(0.85, '#133a2b');
  medGrad.addColorStop(1, '#0d291e');
  ctx.fillStyle = medGrad;
  ctx.beginPath();
  ctx.arc(clkX, clkY, centerR, 0, Math.PI * 2);
  ctx.fill();

  // Subtle gold sunray engine-turning inside central medallion
  ctx.save();
  ctx.translate(clkX, clkY);
  for (let i = 0; i < 36; i++) {
    ctx.rotate((Math.PI * 2) / 36);
    ctx.beginPath();
    ctx.moveTo(10, 0);
    ctx.lineTo(centerR - 3, 0);
    ctx.strokeStyle = 'rgba(225, 190, 105, 0.14)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  ctx.restore();

  // Shared metallic gold gradient for dial markings & numerals
  const goldGrad = ctx.createLinearGradient(clkX - faceR, clkY - faceR, clkX + faceR, clkY + faceR);
  goldGrad.addColorStop(0.0, '#fcf0c2');
  goldGrad.addColorStop(0.18, '#d4ab50');
  goldGrad.addColorStop(0.38, '#fff6d1');
  goldGrad.addColorStop(0.55, '#9e7626');
  goldGrad.addColorStop(0.76, '#f2cf7e');
  goldGrad.addColorStop(1.0, '#785616');

  // Outer railroad minute track rings
  ctx.strokeStyle = goldGrad;
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.arc(clkX, clkY, faceR - 5, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.arc(clkX, clkY, faceR - 12, 0, Math.PI * 2);
  ctx.stroke();

  // Inner chapter ring (inside numerals)
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(clkX, clkY, centerR, 0, Math.PI * 2);
  ctx.stroke();

  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.arc(clkX, clkY, centerR - 3.5, 0, Math.PI * 2);
  ctx.stroke();

  // 60 Minute ticks & 5-minute gold cabochon dots
  for (let m = 0; m < 60; m++) {
    const a = (m / 60) * Math.PI * 2 - Math.PI / 2;
    const isHour = m % 5 === 0;
    const x1 = clkX + Math.cos(a) * (faceR - 12);
    const y1 = clkY + Math.sin(a) * (faceR - 12);
    const x2 = clkX + Math.cos(a) * (faceR - 5);
    const y2 = clkY + Math.sin(a) * (faceR - 5);

    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = isHour ? 2.4 : 1.0;
    ctx.stroke();
  }

  // --- ROMAN NUMERALS & SUBTLE GOLD EMBELLISHMENTS ---
  const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
  const numRadius = 81;

  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.font = '600 22px "Georgia", "Times New Roman", serif';

  for (let i = 0; i < 12; i++) {
    const angle = (i / 12) * Math.PI * 2 - Math.PI / 2;

    // 1. Subtle gold embellishments framing each numeral (outer & inner filigree flourishes)
    ctx.save();
    ctx.translate(clkX, clkY);
    ctx.rotate(angle + Math.PI / 2);

    // Outer diamond-and-scroll finial at the minute track
    const outerY = -(faceR - 16.5);
    ctx.fillStyle = goldGrad;
    ctx.beginPath();
    ctx.moveTo(0, outerY - 4);
    ctx.lineTo(3.2, outerY);
    ctx.lineTo(0, outerY + 4);
    ctx.lineTo(-3.2, outerY);
    ctx.closePath();
    ctx.fill();

    // Delicate flanking gold micro-beads beside outer diamond
    ctx.beginPath();
    ctx.arc(-6, outerY, 1.3, 0, Math.PI * 2);
    ctx.arc(6, outerY, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Inner lotus/fleur-de-lis pointer embellishment on the inner chapter ring
    const innerY = -(centerR + 4.5);
    ctx.beginPath();
    ctx.moveTo(0, innerY - 5);
    ctx.quadraticCurveTo(3, innerY - 1, 0, innerY + 3.5);
    ctx.quadraticCurveTo(-3, innerY - 1, 0, innerY - 5);
    ctx.fill();

    // Subtle curved gold bracket curls cradling each numeral
    ctx.strokeStyle = goldGrad;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.arc(-5, innerY + 1, 4, -Math.PI * 0.8, -Math.PI * 0.1);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(5, innerY + 1, 4, -Math.PI * 0.9, -Math.PI * 0.2);
    ctx.stroke();

    // Radial filigree separator motifs halfway between numerals
    ctx.rotate(Math.PI / 12);
    const midY = -numRadius;
    ctx.fillStyle = 'rgba(235, 200, 115, 0.45)';
    ctx.beginPath();
    ctx.arc(0, midY, 1.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(235, 200, 115, 0.32)';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(0, midY - 7);
    ctx.lineTo(0, midY + 7);
    ctx.stroke();
    ctx.restore();

    // 2. Render the Roman Numeral radially aligned
    ctx.save();
    const nx = clkX + Math.cos(angle) * numRadius;
    const ny = clkY + Math.sin(angle) * numRadius;
    ctx.translate(nx, ny);

    let textRot = angle + Math.PI / 2;
    if (i > 3 && i < 9) {
      textRot += Math.PI; // Keep bottom numerals upright and readable
    }
    ctx.rotate(textRot);

    // Slight horizontal compression for multi-character numerals (VIII, VII)
    const str = numerals[i];
    const scaleX = str.length >= 4 ? 0.78 : (str.length === 3 ? 0.88 : 1.0);
    ctx.scale(scaleX, 1);

    // Cast shadow beneath raised gold lettering
    ctx.fillStyle = 'rgba(4, 15, 10, 0.85)';
    ctx.fillText(str, 1.2, 1.8);

    // Specular top-left edge glint (simulating 3D bevel catching sunlight)
    ctx.fillStyle = '#fff9de';
    ctx.fillText(str, -0.6, -0.6);

    // Rich metallic gold face of numeral
    const localGold = ctx.createLinearGradient(-12, -10, 12, 10);
    localGold.addColorStop(0, '#fff2bd');
    localGold.addColorStop(0.35, '#d4a644');
    localGold.addColorStop(0.55, '#9c711e');
    localGold.addColorStop(0.8, '#f5d584');
    localGold.addColorStop(1, '#805b14');
    ctx.fillStyle = localGold;
    ctx.fillText(str, 0, 0);

    ctx.restore();
  }

  // Starburst specular glints on key gold embellishments catching sunlight (around 10, 11, 12, 2 o'clock)
  const glintPositions = [
    { a: -Math.PI * 0.67, r: numRadius + 6, size: 7 },
    { a: -Math.PI * 0.5,  r: faceR - 16.5,  size: 8 },
    { a: -Math.PI * 0.33, r: numRadius - 4, size: 6.5 },
    { a: -Math.PI * 0.16, r: centerR + 4,   size: 6 }
  ];
  glintPositions.forEach(gp => {
    const gx = clkX + Math.cos(gp.a) * gp.r;
    const gy = clkY + Math.sin(gp.a) * gp.r;
    const gRad = ctx.createRadialGradient(gx, gy, 0.5, gx, gy, gp.size);
    gRad.addColorStop(0, 'rgba(255, 253, 235, 0.95)');
    gRad.addColorStop(0.35, 'rgba(255, 230, 140, 0.45)');
    gRad.addColorStop(1, 'rgba(255, 215, 100, 0)');
    ctx.fillStyle = gRad;
    ctx.beginPath();
    ctx.arc(gx, gy, gp.size, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- ORNATE GOLD CLOCK HANDS (Time ~ 10:09) ---
  function drawOrnateHand(angle, length, tailLen, widthBase) {
    ctx.save();
    ctx.translate(clkX, clkY);
    ctx.rotate(angle);

    // Soft drop shadow on the green dial
    ctx.shadowColor = 'rgba(3, 12, 8, 0.72)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 4;

    const handGrad = ctx.createLinearGradient(0, -widthBase, 0, widthBase);
    handGrad.addColorStop(0, '#fff4c7');
    handGrad.addColorStop(0.45, '#d6a947');
    handGrad.addColorStop(0.55, '#8c6518');
    handGrad.addColorStop(1, '#cfa13c');

    ctx.fillStyle = handGrad;
    ctx.beginPath();
    // Counterbalance tail
    ctx.moveTo(-tailLen, 0);
    ctx.quadraticCurveTo(-tailLen * 0.6, -widthBase * 0.85, 0, -widthBase * 0.6);
    // Main shaft & spade/Breguet-style boss
    ctx.lineTo(length * 0.58, -widthBase * 0.38);
    ctx.bezierCurveTo(length * 0.68, -widthBase * 1.4, length * 0.82, -widthBase * 1.4, length * 0.88, -widthBase * 0.25);
    // Needle tip
    ctx.lineTo(length, 0);
    ctx.lineTo(length * 0.88, widthBase * 0.25);
    ctx.bezierCurveTo(length * 0.82, widthBase * 1.4, length * 0.68, widthBase * 1.4, length * 0.58, widthBase * 0.38);
    ctx.lineTo(0, widthBase * 0.6);
    ctx.quadraticCurveTo(-tailLen * 0.6, widthBase * 0.85, -tailLen, 0);
    ctx.closePath();
    ctx.fill();

    // Openwork cutout inside the spade boss
    ctx.shadowColor = 'transparent';
    ctx.fillStyle = '#143d2e';
    ctx.beginPath();
    ctx.arc(length * 0.73, 0, widthBase * 0.45, 0, Math.PI * 2);
    ctx.fill();

    // Central ridge highlight line along hand
    ctx.strokeStyle = 'rgba(255, 250, 220, 0.65)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(-tailLen * 0.7, 0);
    ctx.lineTo(length * 0.6, 0);
    ctx.stroke();

    ctx.restore();
  }

  // Hour hand (~10:09)
  const hourAngle = ((10 + 9 / 60) / 12) * Math.PI * 2 - Math.PI / 2;
  drawOrnateHand(hourAngle, 66, 18, 5.2);

  // Minute hand (~9 minutes past)
  const minAngle = (9.2 / 60) * Math.PI * 2 - Math.PI / 2;
  drawOrnateHand(minAngle, 96, 24, 3.8);

  // Center Boss / Raised Gold Cap Nut
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.6)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetX = 2;
  ctx.shadowOffsetY = 2;
  const capGrad = ctx.createRadialGradient(clkX - 3, clkY - 3, 1, clkX, clkY, 9.5);
  capGrad.addColorStop(0, '#fff9db');
  capGrad.addColorStop(0.4, '#deb250');
  capGrad.addColorStop(0.8, '#876016');
  capGrad.addColorStop(1, '#4a3308');
  ctx.fillStyle = capGrad;
  ctx.beginPath();
  ctx.arc(clkX, clkY, 9.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#fff5cc';
  ctx.beginPath();
  ctx.arc(clkX - 1.5, clkY - 1.5, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- CONVEX GLASS COVER & INNER BEZEL SHADOW ---
  // Inner shadow cast by the deep brass bezel onto the top-left of the green face
  ctx.save();
  ctx.beginPath();
  ctx.arc(clkX + 5, clkY + 6, faceR + 2, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(0, 10, 6, 0.62)';
  ctx.lineWidth = 11;
  ctx.stroke();
  ctx.restore();

  // Curved glass dome reflection (soft sky arc across upper-left)
  const glassGrad = ctx.createLinearGradient(clkX - faceR, clkY - faceR, clkX + faceR * 0.4, clkY + faceR * 0.3);
  glassGrad.addColorStop(0, 'rgba(255, 255, 255, 0.22)');
  glassGrad.addColorStop(0.32, 'rgba(235, 248, 255, 0.08)');
  glassGrad.addColorStop(0.48, 'rgba(255, 255, 255, 0.0)');
  glassGrad.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = glassGrad;
  ctx.beginPath();
  ctx.arc(clkX, clkY, faceR, 0, Math.PI * 2);
  ctx.fill();

  // Crisp curved crescent reflection near bottom-right rim of convex glass
  ctx.strokeStyle = 'rgba(255, 248, 225, 0.12)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(clkX, clkY, faceR - 9, Math.PI * 0.12, Math.PI * 0.42);
  ctx.stroke();

  ctx.restore(); // End clock face clip

  // Final specular highlight on the top-left outer gold bezel rim
  ctx.strokeStyle = 'rgba(255, 252, 230, 0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(clkX, clkY, outerR - 4.5, -Math.PI * 0.88, -Math.PI * 0.58);
  ctx.stroke();
}