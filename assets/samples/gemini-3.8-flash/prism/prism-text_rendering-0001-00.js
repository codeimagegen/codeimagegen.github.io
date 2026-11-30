async function render(stage) {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Utility helpers
  function drawEllipse(x, y, rx, ry, rot = 0) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  }

  // --- 1. LUXURY BACKGROUND & ATMOSPHERE ---
  // Deep dark moody bar atmosphere
  const bgGrad = ctx.createRadialGradient(256, 180, 50, 256, 256, 360);
  bgGrad.addColorStop(0, '#2a1a12');
  bgGrad.addColorStop(0.4, '#150d09');
  bgGrad.addColorStop(0.8, '#0a0604');
  bgGrad.addColorStop(1, '#030202');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant warm bokeh orbs
  const bokehs = [
    { x: 90, y: 120, r: 42, a: 0.08, col: '#ffaa44' },
    { x: 160, y: 70, r: 65, a: 0.06, col: '#ff8822' },
    { x: 420, y: 110, r: 50, a: 0.07, col: '#ffbb55' },
    { x: 470, y: 180, r: 38, a: 0.05, col: '#ff7722' },
    { x: 40, y: 220, r: 35, a: 0.04, col: '#ffa040' },
    { x: 260, y: 60, r: 80, a: 0.09, col: '#ffaa33' }
  ];
  bokehs.forEach(b => {
    const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
    g.addColorStop(0, b.col);
    g.addColorStop(1, 'transparent');
    ctx.globalAlpha = b.a;
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.globalAlpha = 1.0;

  // --- 2. DARK POLISHED WOODEN SURFACE ---
  const tableY = 325;
  const tableGrad = ctx.createLinearGradient(0, tableY, 0, height);
  tableGrad.addColorStop(0, '#1a100a');
  tableGrad.addColorStop(0.08, '#120b07');
  tableGrad.addColorStop(0.3, '#0b0604');
  tableGrad.addColorStop(1, '#040202');
  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, tableY, width, height - tableY);

  // Edge highlight on table
  const edgeGrad = ctx.createLinearGradient(0, 0, width, 0);
  edgeGrad.addColorStop(0, 'rgba(255,180,100,0.0)');
  edgeGrad.addColorStop(0.3, 'rgba(255,180,100,0.22)');
  edgeGrad.addColorStop(0.5, 'rgba(255,210,140,0.4)');
  edgeGrad.addColorStop(0.7, 'rgba(255,180,100,0.2)');
  edgeGrad.addColorStop(1, 'rgba(255,180,100,0.0)');
  ctx.strokeStyle = edgeGrad;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, tableY);
  ctx.lineTo(width, tableY);
  ctx.stroke();

  // Fine wood grain & subtle table reflections
  ctx.lineWidth = 1;
  for (let i = 0; i < 18; i++) {
    const y = tableY + 5 + i * 10;
    ctx.strokeStyle = `rgba(210, 140, 80, ${0.015 + (i / 18) * 0.02})`;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(width * 0.3, y - 2, width * 0.7, y + 2, width, y);
    ctx.stroke();
  }

  // Soft caustics / light pool on table
  const causticPool = ctx.createRadialGradient(255, 395, 10, 255, 395, 180);
  causticPool.addColorStop(0, 'rgba(240, 140, 40, 0.28)');
  causticPool.addColorStop(0.4, 'rgba(180, 80, 20, 0.14)');
  causticPool.addColorStop(0.8, 'rgba(100, 40, 10, 0.04)');
  causticPool.addColorStop(1, 'transparent');
  ctx.save();
  ctx.scale(1, 0.35);
  ctx.fillStyle = causticPool;
  ctx.beginPath();
  ctx.arc(255, 395 / 0.35, 190, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- 3. AMBIENT SMOKE / DRIFTING HAZE (Smoked Rye motif) ---
  function drawSmokePuff(cx, cy, maxR, opacity) {
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, maxR);
    g.addColorStop(0, `rgba(215, 200, 185, ${opacity})`);
    g.addColorStop(0.5, `rgba(180, 160, 150, ${opacity * 0.5})`);
    g.addColorStop(1, 'transparent');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(cx, cy, maxR, 0, Math.PI * 2);
    ctx.fill();
  }

  drawSmokePuff(180, 260, 110, 0.07);
  drawSmokePuff(310, 240, 130, 0.08);
  drawSmokePuff(220, 180, 140, 0.06);
  drawSmokePuff(360, 290, 80, 0.05);

  // Sinuous smoke tendrils
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.strokeStyle = 'rgba(230, 215, 195, 0.12)';
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(330, 380);
  ctx.bezierCurveTo(345, 300, 310, 240, 325, 170);
  ctx.bezierCurveTo(340, 120, 310, 90, 280, 60);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(210, 190, 170, 0.08)';
  ctx.lineWidth = 20;
  ctx.beginPath();
  ctx.moveTo(150, 360);
  ctx.bezierCurveTo(130, 290, 180, 230, 160, 160);
  ctx.stroke();
  ctx.restore();

  // ==========================================
  // 4. WHISTLEPIG BOTTLE (Center - x: 236)
  // ==========================================
  const bx = 236;
  const botW = 104; // half = 52
  const botTopY = 168;
  const botBottomY = 388;
  const neckTopY = 88;
  const corkTopY = 62;

  // Bottle cast shadow on tabletop
  const bShadow = ctx.createRadialGradient(bx, botBottomY + 6, 20, bx, botBottomY + 6, 85);
  bShadow.addColorStop(0, 'rgba(0,0,0,0.85)');
  bShadow.addColorStop(0.6, 'rgba(0,0,0,0.4)');
  bShadow.addColorStop(1, 'transparent');
  ctx.save();
  ctx.scale(1, 0.28);
  ctx.fillStyle = bShadow;
  ctx.beginPath();
  ctx.arc(bx, (botBottomY + 6) / 0.28, 85, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Bottle Body Outline function
  function traceBottle() {
    ctx.beginPath();
    // Start neck top left
    ctx.moveTo(bx - 14, neckTopY);
    // Neck straight down to shoulder start
    ctx.lineTo(bx - 14, botTopY - 32);
    // Rounded proud shoulder
    ctx.bezierCurveTo(bx - 20, botTopY - 14, bx - 48, botTopY - 4, bx - 52, botTopY + 20);
    // Body slightly tapered down to base
    ctx.lineTo(bx - 50, botBottomY - 8);
    // Rounded bottom left corner
    ctx.bezierCurveTo(bx - 49, botBottomY + 6, bx - 30, botBottomY + 8, bx, botBottomY + 8);
    // Base bottom curve
    ctx.bezierCurveTo(bx + 30, botBottomY + 8, bx + 49, botBottomY + 6, bx + 50, botBottomY - 8);
    // Right body side
    ctx.lineTo(bx + 52, botTopY + 20);
    // Right shoulder
    ctx.bezierCurveTo(bx + 48, botTopY - 4, bx + 20, botTopY - 14, bx + 14, botTopY - 32);
    // Right neck
    ctx.lineTo(bx + 14, neckTopY);
    ctx.closePath();
  }

  // --- Bottle Glass Base & Thickness ---
  ctx.save();
  traceBottle();
  ctx.fillStyle = '#100a06';
  ctx.fill();
  ctx.restore();

  // --- Whiskey Liquid Fill Inside Bottle ---
  const liqTopY = botTopY + 8;
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bx - 45, liqTopY);
  ctx.bezierCurveTo(bx - 20, liqTopY - 2, bx + 20, liqTopY - 2, bx + 45, liqTopY);
  ctx.lineTo(bx + 44, botBottomY - 18);
  // Heavy glass bottom punt inner curve
  ctx.bezierCurveTo(bx + 25, botBottomY - 22, bx - 25, botBottomY - 22, bx - 44, botBottomY - 18);
  ctx.closePath();
  ctx.clip();

  // Deep rich glowing amber gradient
  const liqGrad = ctx.createLinearGradient(bx - 50, liqTopY, bx + 50, botBottomY);
  liqGrad.addColorStop(0, '#5a1d04');
  liqGrad.addColorStop(0.2, '#aa440a');
  liqGrad.addColorStop(0.45, '#e07612');
  liqGrad.addColorStop(0.65, '#f5961e');
  liqGrad.addColorStop(0.85, '#a33d06');
  liqGrad.addColorStop(1, '#4a1202');
  ctx.fillStyle = liqGrad;
  ctx.fill();

  // Internal glowing light core
  const glowInner = ctx.createRadialGradient(bx - 5, liqTopY + 110, 10, bx - 5, liqTopY + 110, 60);
  glowInner.addColorStop(0, 'rgba(255, 200, 80, 0.7)');
  glowInner.addColorStop(0.5, 'rgba(235, 120, 20, 0.35)');
  glowInner.addColorStop(1, 'transparent');
  ctx.fillStyle = glowInner;
  ctx.fill();

  // Liquid meniscus line
  ctx.strokeStyle = 'rgba(255, 220, 150, 0.6)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(bx, liqTopY, 44, 3.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  ctx.restore();

  // --- Thick Solid Glass Base (Punt) ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(bx - 48, botBottomY - 18);
  ctx.bezierCurveTo(bx - 25, botBottomY - 22, bx + 25, botBottomY - 22, bx + 48, botBottomY - 18);
  ctx.lineTo(bx + 48, botBottomY + 2);
  ctx.bezierCurveTo(bx + 25, botBottomY + 7, bx - 25, botBottomY + 7, bx - 48, botBottomY + 2);
  ctx.closePath();
  const glassBaseGrad = ctx.createLinearGradient(bx - 48, 0, bx + 48, 0);
  glassBaseGrad.addColorStop(0, 'rgba(25, 15, 8, 0.95)');
  glassBaseGrad.addColorStop(0.2, 'rgba(180, 100, 30, 0.45)');
  glassBaseGrad.addColorStop(0.5, 'rgba(240, 160, 60, 0.6)');
  glassBaseGrad.addColorStop(0.8, 'rgba(180, 100, 30, 0.45)');
  glassBaseGrad.addColorStop(1, 'rgba(25, 15, 8, 0.95)');
  ctx.fillStyle = glassBaseGrad;
  ctx.fill();
  ctx.restore();

  // --- THE WHISTLEPIG LABEL ---
  const labW = 86;
  const labH = 120;
  const labX = bx - labW / 2;
  const labY = botTopY + 44;

  ctx.save();
  // Label paper with arched or clipped vintage shape
  ctx.beginPath();
  ctx.roundRect(labX, labY, labW, labH, [4, 4, 3, 3]);
  const paperGrad = ctx.createLinearGradient(labX, labY, labX + labW, labY + labH);
  paperGrad.addColorStop(0, '#f2ece0');
  paperGrad.addColorStop(0.5, '#eae0cf');
  paperGrad.addColorStop(1, '#dad0bc');
  ctx.fillStyle = paperGrad;
  ctx.shadowColor = 'rgba(0,0,0,0.55)';
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Label metallic inner border
  ctx.strokeStyle = '#b88636';
  ctx.lineWidth = 1.2;
  ctx.strokeRect(labX + 3.5, labY + 3.5, labW - 7, labH - 7);
  ctx.strokeStyle = '#3d2b1f';
  ctx.lineWidth = 0.6;
  ctx.strokeRect(labX + 5.5, labY + 5.5, labW - 11, labH - 11);

  // Distinct WhistlePig Pig Crest / Icon
  ctx.fillStyle = '#1e140d';
  // Small Pig Silhouette / Medallion at top of label
  const pigX = bx;
  const pigY = labY + 23;
  ctx.beginPath();
  // Pig body
  ctx.ellipse(pigX, pigY, 11, 7, 0, 0, Math.PI * 2);
  ctx.fill();
  // Pig head & snout
  ctx.beginPath();
  ctx.ellipse(pigX + 11, pigY - 2, 5, 4, 0.1, 0, Math.PI * 2);
  ctx.fill();
  // Snout tip
  ctx.beginPath();
  ctx.arc(pigX + 16, pigY - 2, 2.2, 0, Math.PI * 2);
  ctx.fill();
  // Ears
  ctx.beginPath();
  ctx.moveTo(pigX + 9, pigY - 5);
  ctx.lineTo(pigX + 11, pigY - 11);
  ctx.lineTo(pigX + 13, pigY - 5);
  ctx.fill();
  // Legs
  ctx.fillRect(pigX - 7, pigY + 5, 2.5, 5);
  ctx.fillRect(pigX - 2, pigY + 5, 2.5, 5);
  ctx.fillRect(pigX + 4, pigY + 5, 2.5, 5);
  ctx.fillRect(pigX + 8, pigY + 5, 2.5, 5);
  // Curly tail
  ctx.strokeStyle = '#1e140d';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(pigX - 11, pigY - 2, 2.5, 0, Math.PI * 1.5);
  ctx.stroke();

  // Gold laurel / flourishes around pig
  ctx.strokeStyle = '#c2923c';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(bx, pigY + 1, 17, Math.PI * 0.7, Math.PI * 1.3);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(bx, pigY + 1, 17, -Math.PI * 0.3, Math.PI * 0.3);
  ctx.stroke();

  // Typography: "ESTD" & year flanking crest
  ctx.fillStyle = '#8a6428';
  ctx.font = '600 5.5px "Times New Roman", Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText('ESTD', bx - 26, pigY + 2);
  ctx.fillText('2007', bx + 26, pigY + 2);

  // BRAND NAME: "WHISTLEPIG"
  ctx.fillStyle = '#1c130c';
  ctx.font = '900 11.5px "Times New Roman", Georgia, serif';
  ctx.letterSpacing = '1.2px';
  ctx.fillText('WHISTLEPIG', bx, labY + 44);

  // Subtitle banner / line
  ctx.strokeStyle = '#9e732c';
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(bx - 32, labY + 48.5);
  ctx.lineTo(bx + 32, labY + 48.5);
  ctx.stroke();

  // Center star
  ctx.fillStyle = '#9e732c';
  ctx.fillText('★', bx, labY + 51);

  // Highlight Text: "SMOKED BARREL-AGED RYE"
  ctx.fillStyle = '#821a08'; // Deep aged artisanal red/crimson
  ctx.font = 'bold 6.8px "Times New Roman", Georgia, serif';
  ctx.letterSpacing = '0.8px';
  ctx.fillText('SMOKED', bx, labY + 62);
  ctx.fillText('BARREL-AGED', bx, labY + 71);

  ctx.fillStyle = '#1e140d';
  ctx.font = '900 8.5px "Times New Roman", Georgia, serif';
  ctx.letterSpacing = '1.5px';
  ctx.fillText('RYE', bx, labY + 82);

  // Fine details: Vermont Oak / Proof / Aged note
  ctx.fillStyle = '#5c4838';
  ctx.font = 'italic 5px "Times New Roman", Georgia, serif';
  ctx.letterSpacing = '0.4px';
  ctx.fillText('Aged in Charred Smoke Oak', bx, labY + 91);
  ctx.fillText('HAND CRAFTED IN VERMONT', bx, labY + 98);

  ctx.font = 'bold 5.5px "Times New Roman", Georgia, serif';
  ctx.fillStyle = '#1e140d';
  ctx.fillText('100% PURE RYE  •  96 PROOF', bx, labY + 108);

  ctx.restore();

  // --- Bottle Neck, Collar & Cork Stopper ---
  // Neck foil / band
  const foilGrad = ctx.createLinearGradient(bx - 14, 0, bx + 14, 0);
  foilGrad.addColorStop(0, '#1c1410');
  foilGrad.addColorStop(0.3, '#3a271c');
  foilGrad.addColorStop(0.5, '#6a4d35');
  foilGrad.addColorStop(0.7, '#3a271c');
  foilGrad.addColorStop(1, '#110b08');
  ctx.fillStyle = foilGrad;
  ctx.fillRect(bx - 14, neckTopY - 2, 28, 22);

  // Gold foil ring on neck
  ctx.fillStyle = '#c8963c';
  ctx.fillRect(bx - 14, neckTopY + 12, 28, 2.5);

  // Heavy glass neck collar / ring
  ctx.fillStyle = 'rgba(230, 160, 60, 0.4)';
  ctx.beginPath();
  ctx.ellipse(bx, neckTopY - 2, 16, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255, 230, 180, 0.6)';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Premium Wood & Cork Stopper
  const corkW = 28;
  const corkH = 18;
  const corkGrad = ctx.createLinearGradient(bx - corkW / 2, 0, bx + corkW / 2, 0);
  corkGrad.addColorStop(0, '#2d1c13');
  corkGrad.addColorStop(0.3, '#5c3a25');
  corkGrad.addColorStop(0.55, '#8c5938');
  corkGrad.addColorStop(0.8, '#5c3a25');
  corkGrad.addColorStop(1, '#1e120b');
  ctx.fillStyle = corkGrad;
  ctx.beginPath();
  ctx.roundRect(bx - corkW / 2, corkTopY, corkW, corkH, [4, 4, 1, 1]);
  ctx.fill();

  // Cork top bevel highlight
  ctx.fillStyle = '#a66e47';
  ctx.beginPath();
  ctx.ellipse(bx, corkTopY + 1, corkW / 2 - 1, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- Bottle Glass Highlights, Specular Reflections & Curvature ---
  ctx.save();
  // Left sharp bright vertical reflection
  const lRefl = ctx.createLinearGradient(bx - 51, 0, bx - 38, 0);
  lRefl.addColorStop(0, 'rgba(255, 255, 255, 0.0)');
  lRefl.addColorStop(0.4, 'rgba(255, 240, 210, 0.55)');
  lRefl.addColorStop(0.8, 'rgba(255, 210, 140, 0.15)');
  lRefl.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = lRefl;
  ctx.fillRect(bx - 51, botTopY + 12, 13, botBottomY - botTopY - 20);

  // Right edge rim backlight
  const rRefl = ctx.createLinearGradient(bx + 38, 0, bx + 51, 0);
  rRefl.addColorStop(0, 'rgba(255, 210, 140, 0.0)');
  rRefl.addColorStop(0.6, 'rgba(255, 220, 160, 0.35)');
  rRefl.addColorStop(1, 'rgba(255, 255, 255, 0.05)');
  ctx.fillStyle = rRefl;
  ctx.fillRect(bx + 38, botTopY + 12, 13, botBottomY - botTopY - 20);

  // Shoulder specular curves
  ctx.strokeStyle = 'rgba(255, 240, 210, 0.4)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(bx - 32, botTopY + 4, 18, Math.PI * 1.0, Math.PI * 1.45);
  ctx.stroke();

  // Bottle outer outline polish
  ctx.strokeStyle = 'rgba(255, 200, 120, 0.22)';
  ctx.lineWidth = 1;
  traceBottle();
  ctx.stroke();
  ctx.restore();


  // ==========================================
  // 5. CLEAR WHISKEY GLASSES (2 Glasses)
  // Glass 1: Left tumbler with large artisanal ice cube (x: 124)
  // Glass 2: Right tumbler neat/smoky with faceted base (x: 382)
  // ==========================================

  function drawWhiskeyGlass(gx, gy, widthTop, widthBot, heightG, options = {}) {
    const halfT = widthTop / 2;
    const halfB = widthBot / 2;
    const glassBottomY = gy + heightG;
    const baseThick = 18;

    // Glass cast shadow
    const gShadow = ctx.createRadialGradient(gx, glassBottomY + 4, 10, gx, glassBottomY + 4, halfB + 22);
    gShadow.addColorStop(0, 'rgba(0,0,0,0.85)');
    gShadow.addColorStop(0.5, 'rgba(0,0,0,0.35)');
    gShadow.addColorStop(1, 'transparent');
    ctx.save();
    ctx.scale(1, 0.32);
    ctx.fillStyle = gShadow;
    ctx.beginPath();
    ctx.arc(gx, (glassBottomY + 4) / 0.32, halfB + 22, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Table caustic from glass
    const gCaustic = ctx.createRadialGradient(gx + (options.causticOffset || 0), glassBottomY + 2, 5, gx, glassBottomY + 2, halfB + 15);
    gCaustic.addColorStop(0, 'rgba(255, 170, 50, 0.4)');
    gCaustic.addColorStop(0.6, 'rgba(200, 90, 20, 0.15)');
    gCaustic.addColorStop(1, 'transparent');
    ctx.save();
    ctx.scale(1, 0.3);
    ctx.fillStyle = gCaustic;
    ctx.beginPath();
    ctx.arc(gx + (options.causticOffset || 0), (glassBottomY + 2) / 0.3, halfB + 15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Outer Glass Path
    function traceGlass() {
      ctx.beginPath();
      ctx.ellipse(gx, gy, halfT, 5.5, 0, Math.PI, 0); // rim top back
      ctx.lineTo(gx + halfB, glassBottomY - 4);
      ctx.bezierCurveTo(gx + halfB, glassBottomY + 4, gx - halfB, glassBottomY + 4, gx - halfB, glassBottomY - 4);
      ctx.lineTo(gx - halfT, gy);
      ctx.closePath();
    }

    // Glass backdrop tint
    ctx.save();
    traceGlass();
    ctx.fillStyle = 'rgba(25, 18, 12, 0.4)';
    ctx.fill();
    ctx.restore();

    // Whiskey Liquid inside glass
    const liqY = gy + heightG * 0.42;
    const liqHalfT = halfT - (liqY - gy) * ((halfT - halfB) / heightG) - 2.5;
    const liqHalfB = halfB - 2.5;
    const liqBottomY = glassBottomY - baseThick;

    ctx.save();
    ctx.beginPath();
    ctx.ellipse(gx, liqY, liqHalfT, 4, 0, 0, Math.PI * 2);
    ctx.lineTo(gx + liqHalfB, liqBottomY);
    ctx.bezierCurveTo(gx + liqHalfB, liqBottomY + 3.5, gx - liqHalfB, liqBottomY + 3.5, gx - liqHalfB, liqBottomY);
    ctx.lineTo(gx - liqHalfT, liqY);
    ctx.closePath();
    ctx.clip();

    // Golden amber spirit gradient
    const gLiqGrad = ctx.createLinearGradient(gx - halfT, liqY, gx + halfT, liqBottomY);
    gLiqGrad.addColorStop(0, '#782604');
    gLiqGrad.addColorStop(0.3, '#d86e10');
    gLiqGrad.addColorStop(0.6, '#fca224');
    gLiqGrad.addColorStop(0.85, '#e07612');
    gLiqGrad.addColorStop(1, '#5c1b02');
    ctx.fillStyle = gLiqGrad;
    ctx.fill();

    // Liquid inner glow
    const gGlow = ctx.createRadialGradient(gx, liqBottomY - 12, 2, gx, liqBottomY - 12, liqHalfT + 5);
    gGlow.addColorStop(0, 'rgba(255, 235, 140, 0.7)');
    gGlow.addColorStop(0.5, 'rgba(240, 130, 20, 0.25)');
    gGlow.addColorStop(1, 'transparent');
    ctx.fillStyle = gGlow;
    ctx.fill();

    // ICE CUBE or ICE SPHERE if specified
    if (options.hasIce) {
      const ix = gx + 1;
      const iy = liqY + 12;
      const isize = 21;

      // Semi-submerged crystal ice block
      ctx.save();
      ctx.beginPath();
      ctx.roundRect(ix - isize, iy - isize * 0.8, isize * 2, isize * 1.6, [7, 8, 10, 6]);
      const iceGrad = ctx.createLinearGradient(ix - isize, iy - isize, ix + isize, iy + isize);
      iceGrad.addColorStop(0, 'rgba(255, 255, 255, 0.75)');
      iceGrad.addColorStop(0.3, 'rgba(220, 240, 255, 0.45)');
      iceGrad.addColorStop(0.7, 'rgba(240, 180, 110, 0.5)');
      iceGrad.addColorStop(1, 'rgba(255, 255, 255, 0.3)');
      ctx.fillStyle = iceGrad;
      ctx.fill();

      // Ice facet lines & internal air bubbles
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(ix - isize + 4, iy - 6);
      ctx.lineTo(ix + 2, iy + 4);
      ctx.lineTo(ix + isize - 5, iy - 3);
      ctx.stroke();

      // Small air bubble inclusions
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.beginPath();
      ctx.arc(ix - 5, iy + 2, 1.8, 0, Math.PI * 2);
      ctx.arc(ix + 6, iy - 2, 1.2, 0, Math.PI * 2);
      ctx.arc(ix + 1, iy - 7, 1.0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // Top surface of the amber drink
    ctx.fillStyle = 'rgba(255, 205, 110, 0.35)';
    ctx.beginPath();
    ctx.ellipse(gx, liqY, liqHalfT, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 230, 150, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    ctx.restore(); // end liquid clip

    // --- Heavy Clear Glass Base (Sham) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(gx - halfB + 2, glassBottomY - baseThick);
    ctx.lineTo(gx + halfB - 2, glassBottomY - baseThick);
    ctx.lineTo(gx + halfB, glassBottomY - 4);
    ctx.bezierCurveTo(gx + halfB, glassBottomY + 4, gx - halfB, glassBottomY + 4, gx - halfB, glassBottomY - 4);
    ctx.closePath();

    const shamGrad = ctx.createLinearGradient(gx - halfB, 0, gx + halfB, 0);
    shamGrad.addColorStop(0, 'rgba(40, 30, 20, 0.7)');
    shamGrad.addColorStop(0.2, 'rgba(240, 180, 100, 0.4)');
    shamGrad.addColorStop(0.5, 'rgba(255, 240, 200, 0.6)');
    shamGrad.addColorStop(0.8, 'rgba(210, 150, 80, 0.35)');
    shamGrad.addColorStop(1, 'rgba(30, 20, 15, 0.75)');
    ctx.fillStyle = shamGrad;
    ctx.fill();

    // Base glass thickness reflections
    ctx.strokeStyle = 'rgba(255, 240, 210, 0.5)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(gx, glassBottomY - baseThick, halfB - 4, 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    // --- Vertical Glass Facets / Reflections ---
    const facetCount = 6;
    for (let f = 1; f < facetCount; f++) {
      const fx = gx - halfB + (f / facetCount) * (halfB * 2);
      ctx.strokeStyle = 'rgba(255, 230, 190, 0.12)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(fx, gy + 12);
      ctx.lineTo(fx, glassBottomY - 4);
      ctx.stroke();
    }

    // --- Bright Rim Highlights & Specular Flares ---
    // Lip of glass
    ctx.strokeStyle = 'rgba(255, 245, 230, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(gx, gy, halfT, 5.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Side crisp reflection line (Left)
    const gReflL = ctx.createLinearGradient(gx - halfT, 0, gx - halfT + 8, 0);
    gReflL.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
    gReflL.addColorStop(0.5, 'rgba(255, 230, 180, 0.25)');
    gReflL.addColorStop(1, 'transparent');
    ctx.fillStyle = gReflL;
    ctx.beginPath();
    ctx.moveTo(gx - halfT, gy + 2);
    ctx.lineTo(gx - halfT + 5, gy + 4);
    ctx.lineTo(gx - halfB + 4, glassBottomY - 2);
    ctx.lineTo(gx - halfB, glassBottomY - 2);
    ctx.closePath();
    ctx.fill();

    // Side rim glow (Right)
    const gReflR = ctx.createLinearGradient(gx + halfT - 6, 0, gx + halfT, 0);
    gReflR.addColorStop(0, 'transparent');
    gReflR.addColorStop(0.5, 'rgba(255, 210, 140, 0.2)');
    gReflR.addColorStop(1, 'rgba(255, 255, 255, 0.45)');
    ctx.fillStyle = gReflR;
    ctx.beginPath();
    ctx.moveTo(gx + halfT - 5, gy + 4);
    ctx.lineTo(gx + halfT, gy + 2);
    ctx.lineTo(gx + halfB, glassBottomY - 2);
    ctx.lineTo(gx + halfB - 4, glassBottomY - 2);
    ctx.closePath();
    ctx.fill();

    // Specular flare point on rim
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(gx - halfT + 4, gy + 2.5, 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Draw Glass 1: Left, Lowball Tumbler with Artisanal Ice (x: 122, y: 282)
  drawWhiskeyGlass(122, 282, 68, 56, 102, { hasIce: true, causticOffset: -12 });

  // Draw Glass 2: Right, Lowball Tumbler Neat Spirit (x: 374, y: 288)
  drawWhiskeyGlass(374, 288, 66, 54, 98, { hasIce: false, causticOffset: 12 });


  // ==========================================
  // 6. FINISHING TOUCHES: Atmospheric Glow,
  // Warm Vignette, Fine Dust & Crisp Sheen
  // ==========================================

  // Bottle warm backlight accent
  const backGlow = ctx.createRadialGradient(bx, botTopY + 80, 20, bx, botTopY + 80, 140);
  backGlow.addColorStop(0, 'rgba(255, 140, 30, 0.12)');
  backGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = backGlow;
  ctx.beginPath();
  ctx.arc(bx, botTopY + 80, 140, 0, Math.PI * 2);
  ctx.fill();

  // Subtle floating ember / warm dust motes
  const motes = [
    { x: 195, y: 140, r: 1.2, a: 0.6 },
    { x: 280, y: 110, r: 1.5, a: 0.5 },
    { x: 140, y: 210, r: 0.9, a: 0.4 },
    { x: 335, y: 215, r: 1.4, a: 0.55 },
    { x: 210, y: 310, r: 1.1, a: 0.45 },
    { x: 395, y: 245, r: 1.3, a: 0.4 },
    { x: 85,  y: 320, r: 1.0, a: 0.35 }
  ];
  motes.forEach(m => {
    ctx.fillStyle = `rgba(255, 220, 160, ${m.a})`;
    ctx.beginPath();
    ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Cinematic Vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(0.7, 'rgba(2, 1, 1, 0.45)');
  vignette.addColorStop(1, 'rgba(0, 0, 0, 0.88)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // High-end subtle film grain
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = (Math.random() - 0.5) * 8.5;
    data[i] = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);
}