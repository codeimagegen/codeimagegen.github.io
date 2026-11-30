async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawStar(ctx, cx, cy, spikes, outerRadius, innerRadius, color) {
    let rot = (Math.PI / 2) * 3;
    let x = cx;
    let y = cy;
    const step = Math.PI / spikes;
    ctx.beginPath();
    ctx.moveTo(cx, cy - outerRadius);
    for (let i = 0; i < spikes; i++) {
      x = cx + Math.cos(rot) * outerRadius;
      y = cy + Math.sin(rot) * outerRadius;
      ctx.lineTo(x, y);
      rot += step;
      x = cx + Math.cos(rot) * innerRadius;
      y = cy + Math.sin(rot) * innerRadius;
      ctx.lineTo(x, y);
      rot += step;
    }
    ctx.lineTo(cx, cy - outerRadius);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }

  function createNoisePattern() {
    const off = document.createElement('canvas');
    off.width = 128;
    off.height = 128;
    const octx = off.getContext('2d');
    const id = octx.createImageData(128, 128);
    for (let i = 0; i < id.data.length; i += 4) {
      const v = Math.random() * 255;
      id.data[i] = v;
      id.data[i + 1] = v;
      id.data[i + 2] = v;
      id.data[i + 3] = 12; // subtle opacity
    }
    octx.putImageData(id, 0, 0);
    return ctx.createPattern(off, 'repeat');
  }

  const noisePattern = createNoisePattern();

  // --- 1. BACKGROUND & WOODEN TABLE ---
  // Dark moody studio background with warm back-glow
  const bgGrad = ctx.createRadialGradient(256, 260, 20, 256, 256, 360);
  bgGrad.addColorStop(0, '#4a2511');
  bgGrad.addColorStop(0.45, '#1e1008');
  bgGrad.addColorStop(1, '#080504');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle smoke/haze wisps in background
  ctx.save();
  ctx.filter = 'blur(24px)';
  ctx.globalAlpha = 0.14;
  ctx.fillStyle = '#c89d7c';
  ctx.beginPath();
  ctx.arc(160, 220, 70, 0, Math.PI * 2);
  ctx.arc(340, 190, 90, 0, Math.PI * 2);
  ctx.arc(250, 140, 60, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Table surface (Rich dark walnut/mahogany)
  const tableY = 390;
  const tableGrad = ctx.createLinearGradient(0, tableY, 0, 512);
  tableGrad.addColorStop(0, '#180c06');
  tableGrad.addColorStop(0.15, '#2b150a');
  tableGrad.addColorStop(0.6, '#1f0e06');
  tableGrad.addColorStop(1, '#0c0502');
  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, tableY, 512, 512 - tableY);

  // Wood grain lines on table
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, tableY, 512, 512 - tableY);
  ctx.clip();
  ctx.strokeStyle = 'rgba(10, 4, 1, 0.35)';
  for (let i = 0; i < 45; i++) {
    const y = tableY + Math.pow(i / 45, 1.4) * (512 - tableY);
    ctx.lineWidth = 1 + (i / 45) * 3;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + Math.sin(i) * 4, 340, y - Math.sin(i) * 4, 512, y + (i % 3));
    ctx.stroke();
  }
  // Table specular reflection glow from bottle & glasses
  const tableGlow = ctx.createRadialGradient(256, tableY + 20, 10, 256, tableY + 40, 220);
  tableGlow.addColorStop(0, 'rgba(210, 110, 30, 0.22)');
  tableGlow.addColorStop(0.6, 'rgba(120, 50, 10, 0.08)');
  tableGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = tableGlow;
  ctx.fillRect(0, tableY, 512, 512 - tableY);
  ctx.restore();

  // Horizon edge highlight
  ctx.strokeStyle = 'rgba(255, 190, 130, 0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, tableY);
  ctx.lineTo(512, tableY);
  ctx.stroke();

  // --- 2. LEFT WHISKEY GLASS (Slightly behind bottle) ---
  drawRocksGlass(ctx, 102, 412, 92, 106, false);

  // --- 3. WHISTLEPIG RYE BOTTLE (Center) ---
  drawWhistlePigBottle(ctx, 252, 428);

  // --- 4. RIGHT WHISKEY GLASS (Slightly forward, with smoked rosemary garnish) ---
  drawRocksGlass(ctx, 396, 434, 98, 112, true);

  // --- 5. FOREGROUND ATMOSPHERE & FINISHING ---
  // Subtle ambient smoke curl near right glass & bottle
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.strokeStyle = 'rgba(215, 225, 235, 0.12)';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(418, 330);
  ctx.bezierCurveTo(435, 285, 385, 245, 410, 195);
  ctx.bezierCurveTo(430, 155, 395, 120, 415, 85);
  ctx.stroke();

  ctx.lineWidth = 14;
  ctx.strokeStyle = 'rgba(215, 225, 235, 0.06)';
  ctx.beginPath();
  ctx.moveTo(415, 320);
  ctx.bezierCurveTo(390, 270, 440, 230, 405, 170);
  ctx.stroke();
  ctx.restore();

  // Film grain overlay & subtle vignette
  ctx.fillStyle = noisePattern;
  ctx.fillRect(0, 0, 512, 512);

  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 370);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);

  // =========================================================================
  // BOTTLE DRAWING FUNCTION
  // =========================================================================
  function drawWhistlePigBottle(ctx, cx, bottomY) {
    const bw = 136; // body width
    const halfW = bw / 2;
    const shoulderY = 178;
    const neckBaseY = 142;
    const neckTopY = 76;
    const neckW = 40;

    // 1. Cast Shadow & Caustic Amber Glow on Table
    ctx.save();
    const shadowGrad = ctx.createRadialGradient(cx, bottomY, 10, cx, bottomY, 95);
    shadowGrad.addColorStop(0, 'rgba(5, 2, 0, 0.92)');
    shadowGrad.addColorStop(0.65, 'rgba(15, 5, 0, 0.55)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY + 3, 92, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Amber transmitted caustic glow in front of bottle
    const caustic = ctx.createRadialGradient(cx, bottomY + 12, 4, cx, bottomY + 15, 65);
    caustic.addColorStop(0, 'rgba(255, 130, 20, 0.35)');
    caustic.addColorStop(0.5, 'rgba(200, 70, 5, 0.15)');
    caustic.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = caustic;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY + 14, 65, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Helper path for entire bottle silhouette
    function traceBottleOutline(ctx, inset = 0) {
      const w = halfW - inset;
      const nw = neckW / 2 - inset * 0.6;
      ctx.beginPath();
      ctx.moveTo(cx - nw, neckTopY);
      ctx.lineTo(cx + nw, neckTopY);
      // Right neck to shoulder
      ctx.bezierCurveTo(cx + nw, neckBaseY - 10, cx + nw + 2, neckBaseY, cx + nw + 6, neckBaseY + 6);
      // Rounded dome shoulder right
      ctx.bezierCurveTo(cx + w - 4, neckBaseY + 14, cx + w + 2, shoulderY - 12, cx + w, shoulderY + 10);
      // Right straight body wall tapering very slightly to base
      ctx.lineTo(cx + w - 3, bottomY - 14);
      // Rounded bottom right corner
      ctx.quadraticCurveTo(cx + w - 3, bottomY - inset, cx + w - 18, bottomY - inset);
      // Rounded base curve
      ctx.quadraticCurveTo(cx, bottomY + 9 - inset, cx - w + 18, bottomY - inset);
      // Rounded bottom left corner
      ctx.quadraticCurveTo(cx - w + 3, bottomY - inset, cx - w + 3, bottomY - 14);
      // Left body wall
      ctx.lineTo(cx - w, shoulderY + 10);
      // Left shoulder
      ctx.bezierCurveTo(cx - w - 2, shoulderY - 12, cx - w + 4, neckBaseY + 14, cx - nw - 6, neckBaseY + 6);
      // Left neck
      ctx.bezierCurveTo(cx - nw - 2, neckBaseY, cx - nw, neckBaseY - 10, cx - nw, neckTopY);
      ctx.closePath();
    }

    // 2. Outer Glass Silhouette & Base Thickness
    ctx.save();
    traceBottleOutline(ctx, 0);
    const glassBaseGrad = ctx.createLinearGradient(cx - halfW, 0, cx + halfW, 0);
    glassBaseGrad.addColorStop(0, '#1c0b04');
    glassBaseGrad.addColorStop(0.15, '#471c08');
    glassBaseGrad.addColorStop(0.5, '#783412');
    glassBaseGrad.addColorStop(0.85, '#471c08');
    glassBaseGrad.addColorStop(1, '#1c0b04');
    ctx.fillStyle = glassBaseGrad;
    ctx.fill();

    // Clip inside bottle for internal liquid, punt, and reflections
    ctx.clip();

    // 3. Rich Rye Whiskey Liquid Fill (Starts in lower neck)
    const liquidTopY = 148;
    const liqGrad = ctx.createRadialGradient(cx, 280, 10, cx, 290, 115);
    liqGrad.addColorStop(0, '#ffae33');   // glowing amber heart
    liqGrad.addColorStop(0.35, '#e06710'); // rich copper rye
    liqGrad.addColorStop(0.7, '#992c04');  // deep mahogany edge
    liqGrad.addColorStop(0.92, '#420e01'); // dark rim absorption
    liqGrad.addColorStop(1, '#1f0600');

    ctx.fillStyle = liqGrad;
    ctx.beginPath();
    ctx.rect(cx - halfW, liquidTopY, bw, bottomY - liquidTopY - 12);
    ctx.fill();

    // Liquid Meniscus in Neck/Shoulder transition
    const menGrad = ctx.createLinearGradient(cx - 26, liquidTopY, cx + 26, liquidTopY);
    menGrad.addColorStop(0, '#3d1404');
    menGrad.addColorStop(0.3, '#c85a14');
    menGrad.addColorStop(0.5, '#ffba52');
    menGrad.addColorStop(0.7, '#c85a14');
    menGrad.addColorStop(1, '#3d1404');
    ctx.fillStyle = menGrad;
    ctx.beginPath();
    ctx.ellipse(cx, liquidTopY, 27, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 220, 160, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // 4. Heavy Glass Base & Punt (Bottom 24px of bottle)
    const baseGlassTop = bottomY - 24;
    const baseGlassGrad = ctx.createLinearGradient(cx - halfW, baseGlassTop, cx + halfW, bottomY);
    baseGlassGrad.addColorStop(0, 'rgba(20, 8, 2, 0.85)');
    baseGlassGrad.addColorStop(0.25, 'rgba(120, 55, 18, 0.65)');
    baseGlassGrad.addColorStop(0.5, 'rgba(255, 160, 70, 0.75)');
    baseGlassGrad.addColorStop(0.75, 'rgba(110, 45, 12, 0.7)');
    baseGlassGrad.addColorStop(1, 'rgba(15, 5, 1, 0.9)');
    ctx.fillStyle = baseGlassGrad;
    ctx.beginPath();
    ctx.moveTo(cx - halfW, baseGlassTop);
    ctx.quadraticCurveTo(cx, baseGlassTop + 8, cx + halfW, baseGlassTop);
    ctx.lineTo(cx + halfW, bottomY + 10);
    ctx.lineTo(cx - halfW, bottomY + 10);
    ctx.closePath();
    ctx.fill();

    // Internal glass punt dome & refractions at bottom
    ctx.strokeStyle = 'rgba(255, 210, 140, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 12, halfW - 14, 7, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.fillStyle = 'rgba(255, 180, 90, 0.25)';
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 5, halfW - 22, 5, 0, 0, Math.PI * 2);
    ctx.fill();

    // 5. Embossed Glass Pig Crest on Shoulder (Signature WhistlePig detail)
    const embY = 167;
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 215, 160, 0.35)';
    ctx.fillStyle = 'rgba(255, 180, 100, 0.15)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(cx, embY, 15, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    // tiny embossed pig silhouette inside crest
    ctx.fillStyle = 'rgba(255, 225, 180, 0.38)';
    ctx.beginPath();
    ctx.ellipse(cx - 1, embY + 1, 7, 4.5, 0, 0, Math.PI * 2);
    ctx.arc(cx + 6, embY, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 6. Shoulder & Body Specular Glass Highlights (Behind Label)
    // Left bright studio softbox reflection
    const leftSpec = ctx.createLinearGradient(cx - halfW + 5, 150, cx - halfW + 26, 150);
    leftSpec.addColorStop(0, 'rgba(255, 240, 220, 0.05)');
    leftSpec.addColorStop(0.35, 'rgba(255, 245, 230, 0.55)');
    leftSpec.addColorStop(0.7, 'rgba(255, 220, 180, 0.18)');
    leftSpec.addColorStop(1, 'rgba(255, 200, 150, 0)');
    ctx.fillStyle = leftSpec;
    ctx.beginPath();
    ctx.moveTo(cx - 21, neckBaseY);
    ctx.bezierCurveTo(cx - halfW + 8, neckBaseY + 14, cx - halfW + 6, shoulderY - 5, cx - halfW + 7, shoulderY + 15);
    ctx.lineTo(cx - halfW + 9, bottomY - 18);
    ctx.lineTo(cx - halfW + 24, bottomY - 18);
    ctx.lineTo(cx - halfW + 22, shoulderY + 15);
    ctx.bezierCurveTo(cx - halfW + 22, shoulderY - 5, cx - halfW + 24, neckBaseY + 16, cx - 12, neckBaseY);
    ctx.closePath();
    ctx.fill();

    // Right warm rim reflection
    const rightSpec = ctx.createLinearGradient(cx + halfW - 22, 150, cx + halfW - 4, 150);
    rightSpec.addColorStop(0, 'rgba(255, 190, 120, 0)');
    rightSpec.addColorStop(0.6, 'rgba(255, 210, 160, 0.32)');
    rightSpec.addColorStop(0.85, 'rgba(255, 240, 210, 0.45)');
    rightSpec.addColorStop(1, 'rgba(255, 200, 150, 0.05)');
    ctx.fillStyle = rightSpec;
    ctx.beginPath();
    ctx.moveTo(cx + 13, neckBaseY);
    ctx.bezierCurveTo(cx + halfW - 22, neckBaseY + 16, cx + halfW - 20, shoulderY - 5, cx + halfW - 20, shoulderY + 15);
    ctx.lineTo(cx + halfW - 22, bottomY - 18);
    ctx.lineTo(cx + halfW - 7, bottomY - 18);
    ctx.lineTo(cx + halfW - 5, shoulderY + 15);
    ctx.bezierCurveTo(cx + halfW - 4, shoulderY - 5, cx + halfW - 8, neckBaseY + 14, cx + 21, neckBaseY);
    ctx.closePath();
    ctx.fill();

    // 7. NECK FOIL CAPSULE & WOOD/CORK STOPPER
    const foilBottomY = 122;
    const foilGrad = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0);
    foilGrad.addColorStop(0, '#0d0b0a');
    foilGrad.addColorStop(0.22, '#2b2522');
    foilGrad.addColorStop(0.38, '#544943'); // metallic sheen
    foilGrad.addColorStop(0.55, '#241f1c');
    foilGrad.addColorStop(0.82, '#38302c');
    foilGrad.addColorStop(1, '#120f0d');

    ctx.fillStyle = foilGrad;
    ctx.beginPath();
    ctx.moveTo(cx - 21, neckTopY);
    ctx.lineTo(cx + 21, neckTopY);
    ctx.lineTo(cx + 22, foilBottomY);
    ctx.quadraticCurveTo(cx, foilBottomY + 4, cx - 22, foilBottomY);
    ctx.closePath();
    ctx.fill();

    // Copper/Gold bands on neck wrap
    ctx.strokeStyle = '#c88a4b';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx - 22, foilBottomY - 4);
    ctx.quadraticCurveTo(cx, foilBottomY, cx + 22, foilBottomY - 4);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(235, 185, 115, 0.65)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - 21, neckTopY + 14);
    ctx.quadraticCurveTo(cx, neckTopY + 17, cx + 21, neckTopY + 14);
    ctx.stroke();

    // Neck badge / "100% RYE" text on foil
    ctx.fillStyle = '#e0b275';
    ctx.font = 'bold 6.5px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.fillText('EST. 2010', cx, neckTopY + 28);
    drawStar(ctx, cx - 12, neckTopY + 26, 5, 2, 1, '#c88a4b');
    drawStar(ctx, cx + 12, neckTopY + 26, 5, 2, 1, '#c88a4b');

    ctx.restore(); // End bottle interior clip

    // Outer glass rim stroke for crispness
    ctx.save();
    traceBottleOutline(ctx, 0);
    ctx.strokeStyle = 'rgba(255, 200, 140, 0.22)';
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Heavy wooden/charred barrel stopper cap on top of neck
    const capTopY = 57;
    const capBottomY = neckTopY + 3;
    const capW = 46;
    const capGrad = ctx.createLinearGradient(cx - capW / 2, 0, cx + capW / 2, 0);
    capGrad.addColorStop(0, '#140b06');
    capGrad.addColorStop(0.25, '#3b2112');
    capGrad.addColorStop(0.42, '#5e3720');
    capGrad.addColorStop(0.7, '#2d180c');
    capGrad.addColorStop(1, '#120904');

    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.roundRect(cx - capW / 2, capTopY, capW, capBottomY - capTopY, [5, 5, 2, 2]);
    ctx.fill();

    // Stopper bevel & wood grain lines
    ctx.strokeStyle = 'rgba(255, 200, 140, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx - capW / 2 + 3, capTopY + 2);
    ctx.lineTo(cx + capW / 2 - 3, capTopY + 2);
    ctx.stroke();

    // Bulged glass neck collar ring right under cap
    const collarGrad = ctx.createLinearGradient(cx - 22, 0, cx + 22, 0);
    collarGrad.addColorStop(0, '#0a0908');
    collarGrad.addColorStop(0.35, '#4a4039');
    collarGrad.addColorStop(0.5, '#73655b');
    collarGrad.addColorStop(0.8, '#26211e');
    collarGrad.addColorStop(1, '#0a0908');
    ctx.fillStyle = collarGrad;
    ctx.beginPath();
    ctx.roundRect(cx - 22.5, neckTopY - 1, 45, 7, 3);
    ctx.fill();

    // =======================================================================
    // 8. MAIN FRONT LABEL ("WHISTLEPIG") & SECONDARY SMOKED RYE LABEL
    // =======================================================================
    const lblTop = 192;
    const lblBot = 330;
    const lblW = 126; // wraps almost full width of bottle
    const lblHalf = lblW / 2;

    // Helper path for cylindrical curved main label with notched vintage corners
    function traceMainLabel(ctx, margin = 0) {
      const w = lblHalf - margin;
      const top = lblTop + margin;
      const bot = lblBot - margin;
      const notch = 6;
      const curve = 6; // cylindrical perspective curve
      ctx.beginPath();
      ctx.moveTo(cx - w + notch, top);
      ctx.quadraticCurveTo(cx, top + curve, cx + w - notch, top);
      ctx.lineTo(cx + w, top + notch);
      ctx.lineTo(cx + w - 1.5, bot - notch);
      ctx.lineTo(cx + w - notch - 1.5, bot);
      ctx.quadraticCurveTo(cx, bot + curve, cx - w + notch + 1.5, bot);
      ctx.lineTo(cx - w + 1.5, bot - notch);
      ctx.lineTo(cx - w, top + notch);
      ctx.closePath();
    }

    // Label drop shadow on glass
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetY = 3;

    // Cream textured paper cylinder shading
    const paperGrad = ctx.createLinearGradient(cx - lblHalf, 0, cx + lblHalf, 0);
    paperGrad.addColorStop(0, '#a89a84');    // left wrap shadow
    paperGrad.addColorStop(0.14, '#e6dccb');
    paperGrad.addColorStop(0.38, '#fbf6ec'); // brightlit center-left
    paperGrad.addColorStop(0.65, '#f2eadb');
    paperGrad.addColorStop(0.88, '#d4c6b0');
    paperGrad.addColorStop(1, '#968772');    // right wrap shadow

    traceMainLabel(ctx, 0);
    ctx.fillStyle = paperGrad;
    ctx.fill();
    ctx.restore();

    // Clip to main label for intricate engraving & typography
    ctx.save();
    traceMainLabel(ctx, 0);
    ctx.clip();

    // Subtle paper grain
    ctx.fillStyle = noisePattern;
    ctx.fillRect(cx - lblHalf, lblTop, lblW, lblBot - lblTop + 10);

    // Outer thick charcoal/black vintage border
    traceMainLabel(ctx, 3.5);
    ctx.strokeStyle = '#1d1916';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Inner fine copper/gold pin-line border
    traceMainLabel(ctx, 6.5);
    ctx.strokeStyle = '#b37436';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Corner filigree accents
    ctx.fillStyle = '#1d1916';
    [[-1, 1], [1, 1], [-1, -1], [1, -1]].forEach(([dx, dy]) => {
      const fx = cx + dx * (lblHalf - 11);
      const fy = (dy === 1 ? lblTop + 13 : lblBot - 9);
      ctx.beginPath();
      ctx.arc(fx, fy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    });

    // Top small arched header: "VERMONT ESTATE OAK"
    ctx.fillStyle = '#4a3c31';
    ctx.font = 'bold 5.5px "Georgia", serif';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '1.2px';
    ctx.fillText('SMALL BATCH RYE', cx, lblTop + 16);
    ctx.letterSpacing = '0px';

    // --- ARCHED "WHISTLEPIG" BANNER ---
    const bannerY = lblTop + 34;
    // Decorative black/gold ribbon banner behind WHISTLEPIG
    ctx.fillStyle = '#181412';
    ctx.beginPath();
    ctx.moveTo(cx - 55, bannerY - 9);
    ctx.quadraticCurveTo(cx, bannerY - 16, cx + 55, bannerY - 9);
    ctx.lineTo(cx + 53, bannerY + 9);
    ctx.quadraticCurveTo(cx, bannerY + 2, cx - 53, bannerY + 9);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = '#c88746';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Render arched "WHISTLEPIG" characters along curve
    const wpText = 'WHISTLEPIG';
    const charX = [-44, -33, -24.5, -16.5, -7.5, 1.5, 10.5, 20, 28.5, 38];
    ctx.font = 'bold 12px "Georgia", "Times New Roman", serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    for (let i = 0; i < wpText.length; i++) {
      const xOff = charX[i] + 2.5;
      const normX = xOff / 48;
      const yOff = (normX * normX) * 5.2 - 4.2; // arch curve
      const angle = normX * 0.19;

      ctx.save();
      ctx.translate(cx + xOff, bannerY + yOff);
      ctx.rotate(angle);
      // Gold drop shadow
      ctx.fillStyle = '#b87632';
      ctx.fillText(wpText[i], 0.6, 0.7);
      // Crisp cream/ivory main letter
      ctx.fillStyle = '#fdf8ef';
      ctx.fillText(wpText[i], 0, 0);
      ctx.restore();
    }

    // --- CENTERPIECE ENGRAVED MEDALLION & WHISTLEPIG ILLUSTRATION ---
    const medY = lblTop + 73;
    const medRx = 33;
    const medRy = 24;

    // Sunburst/engraving rays inside oval
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, medY, medRx, medRy, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#f5ebd8';
    ctx.fill();
    ctx.clip();

    ctx.strokeStyle = 'rgba(160, 115, 70, 0.28)';
    ctx.lineWidth = 0.75;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 22) {
      ctx.beginPath();
      ctx.moveTo(cx, medY + 4);
      ctx.lineTo(cx + Math.cos(a) * 40, medY + Math.sin(a) * 32);
      ctx.stroke();
    }

    // Horizontal engraving lines (sky/field texture)
    ctx.strokeStyle = 'rgba(70, 50, 35, 0.18)';
    for (let y = medY - 22; y < medY + 22; y += 2.2) {
      ctx.beginPath();
      ctx.moveTo(cx - medRx, y);
      ctx.lineTo(cx + medRx, y);
      ctx.stroke();
    }

    // Rolling hills / barrel smoke at bottom of medallion
    ctx.fillStyle = '#362a21';
    ctx.beginPath();
    ctx.ellipse(cx, medY + 19, 28, 8, 0, 0, Math.PI * 2);
    ctx.fill();

    // Detailed Mascot Pig in Top Hat (Facing Right)
    ctx.fillStyle = '#1e1815';
    ctx.strokeStyle = '#f5ebd8';
    ctx.lineWidth = 0.7;

    // Pig body (torso/coat)
    ctx.beginPath();
    ctx.ellipse(cx - 4, medY + 5, 13, 8.5, -0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Pig legs
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1e1815';
    ctx.beginPath();
    ctx.moveTo(cx - 12, medY + 11); ctx.lineTo(cx - 13, medY + 18);
    ctx.moveTo(cx - 7, medY + 12);  ctx.lineTo(cx - 7, medY + 18);
    ctx.moveTo(cx + 3, medY + 12);  ctx.lineTo(cx + 4, medY + 18);
    ctx.moveTo(cx + 7, medY + 11);  ctx.lineTo(cx + 9, medY + 17);
    ctx.stroke();

    // Curly tail
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(cx - 18, medY + 3, 2.5, 0, Math.PI * 1.6);
    ctx.stroke();

    // Pig head & snout
    ctx.fillStyle = '#1e1815';
    ctx.beginPath();
    ctx.arc(cx + 9, medY + 1, 6.2, 0, Math.PI * 2);
    ctx.fill();
    // Snout
    ctx.beginPath();
    ctx.moveTo(cx + 13, medY - 2);
    ctx.lineTo(cx + 18.5, medY - 0.5);
    ctx.lineTo(cx + 17.5, medY + 3.5);
    ctx.lineTo(cx + 12, medY + 4);
    ctx.closePath();
    ctx.fill();

    // Vintage Top Hat on Pig
    ctx.fillStyle = '#14100e';
    ctx.beginPath();
    ctx.ellipse(cx + 8.5, medY - 4.5, 6.5, 1.6, -0.15, 0, Math.PI * 2); // brim
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(cx + 5, medY - 5);
    ctx.lineTo(cx + 6, medY - 12);
    ctx.lineTo(cx + 12.5, medY - 11);
    ctx.lineTo(cx + 12, medY - 4);
    ctx.closePath();
    ctx.fill();
    // Copper hatband & eye glint
    ctx.strokeStyle = '#d48d42';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cx + 5.3, medY - 5.8);
    ctx.lineTo(cx + 12, medY - 5);
    ctx.stroke();

    ctx.fillStyle = '#fbf6ec';
    ctx.beginPath();
    ctx.arc(cx + 11.5, medY - 0.5, 0.9, 0, Math.PI * 2);
    ctx.fill();

    // Engraving crosshatch lines on pig body
    ctx.strokeStyle = 'rgba(245, 235, 216, 0.45)';
    ctx.lineWidth = 0.6;
    for (let i = -11; i <= 2; i += 2.5) {
      ctx.beginPath();
      ctx.moveTo(cx + i, medY);
      ctx.lineTo(cx + i - 1, medY + 9);
      ctx.stroke();
    }
    ctx.restore(); // end medallion clip

    // Medallion ornamental double ring border
    ctx.strokeStyle = '#1d1916';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(cx, medY, medRx, medRy, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = '#b87632';
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.ellipse(cx, medY, medRx + 2.2, medRy + 2.2, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Rye Wheat Stalks flanking medallion
    ctx.strokeStyle = '#a86b2d';
    ctx.lineWidth = 1.1;
    [-1, 1].forEach((dir) => {
      ctx.beginPath();
      ctx.moveTo(cx + dir * 37, medY + 14);
      ctx.quadraticCurveTo(cx + dir * 47, medY, cx + dir * 39, medY - 15);
      ctx.stroke();
      for (let k = -10; k <= 10; k += 5) {
        ctx.fillStyle = '#b87632';
        ctx.beginPath();
        ctx.ellipse(cx + dir * (43 - Math.abs(k) * 0.25), medY + k, 3, 1.3, dir * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // --- MAIN LABEL LOWER TYPOGRAPHY: "SMOKED BARREL-AGED RYE" ---
    const textBaseY = lblTop + 109;

    // Horizontal divider rules with center diamond
    ctx.strokeStyle = '#2b231d';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(cx - 48, textBaseY - 7);
    ctx.lineTo(cx - 6, textBaseY - 5.5);
    ctx.moveTo(cx + 6, textBaseY - 5.5);
    ctx.lineTo(cx + 48, textBaseY - 7);
    ctx.stroke();

    ctx.fillStyle = '#b37436';
    ctx.beginPath();
    ctx.moveTo(cx, textBaseY - 8);
    ctx.lineTo(cx + 3, textBaseY - 5.5);
    ctx.lineTo(cx, textBaseY - 3);
    ctx.lineTo(cx - 3, textBaseY - 5.5);
    ctx.closePath();
    ctx.fill();

    // "SMOKED BARREL-AGED RYE"
    ctx.textBaseline = 'alphabetic';
    ctx.textAlign = 'center';
    ctx.fillStyle = '#171310';
    ctx.font = 'bold 8.5px "Georgia", "Times New Roman", serif';
    ctx.fillText('SMOKED BARREL-AGED', cx, textBaseY + 4);

    ctx.fillStyle = '#9e4716'; // burnt copper-red accent
    ctx.font = 'bold 9.5px "Georgia", "Times New Roman", serif';
    ctx.fillText('RYE WHISKEY', cx, textBaseY + 15.5);

    // Proof & volume footer inside main label
    ctx.fillStyle = '#4a3d33';
    ctx.font = 'bold 5px "Arial", sans-serif';
    ctx.fillText('50% ALC./VOL.  •  (100 PROOF)  •  750 ML', cx, textBaseY + 23.5);

    ctx.restore(); // End main label clip

    // =======================================================================
    // 9. SECONDARY LOWER STRIP LABEL (Charred Smoked Edition Strip)
    // =======================================================================
    const stripTop = 340;
    const stripBot = 374;
    const stripHalf = 61;

    function traceStripLabel(ctx, margin = 0) {
      const w = stripHalf - margin;
      const t = stripTop + margin;
      const b = stripBot - margin;
      const curve = 5.5;
      ctx.beginPath();
      ctx.moveTo(cx - w, t);
      ctx.quadraticCurveTo(cx, t + curve, cx + w, t);
      ctx.lineTo(cx + w - 1, b);
      ctx.quadraticCurveTo(cx, b + curve, cx - w + 1, b);
      ctx.closePath();
    }

    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;

    // Dark smoky charcoal label with copper metallic trim
    const stripGrad = ctx.createLinearGradient(cx - stripHalf, 0, cx + stripHalf, 0);
    stripGrad.addColorStop(0, '#0f0d0c');
    stripGrad.addColorStop(0.2, '#241f1c');
    stripGrad.addColorStop(0.45, '#332c27');
    stripGrad.addColorStop(0.75, '#211c19');
    stripGrad.addColorStop(1, '#0d0b0a');

    traceStripLabel(ctx, 0);
    ctx.fillStyle = stripGrad;
    ctx.fill();
    ctx.restore();

    ctx.save();
    traceStripLabel(ctx, 0);
    ctx.clip();

    // Copper foil border inside strip
    traceStripLabel(ctx, 2.5);
    ctx.strokeStyle = '#c8823b';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Text on dark smoked strip
    ctx.textAlign = 'center';
    ctx.fillStyle = '#e09b53';
    ctx.font = 'bold 6.5px "Georgia", serif';
    ctx.fillText('COLD SMOKED CHARRED OAK', cx, stripTop + 14);

    ctx.fillStyle = '#f5ead6';
    ctx.font = 'bold 8.5px "Georgia", serif';
    ctx.fillText('SMOKED RYE', cx, stripTop + 24.5);

    ctx.fillStyle = '#a89582';
    ctx.font = 'italic 5.2px "Georgia", serif';
    ctx.fillText('Batch No. 042  •  Bottle 184', cx, stripTop + 32);

    ctx.restore();

    // Subtle cylindrical lighting sheen over both labels
    ctx.save();
    traceMainLabel(ctx, 0);
    const lblSheen = ctx.createLinearGradient(cx - lblHalf, 0, cx + lblHalf, 0);
    lblSheen.addColorStop(0, 'rgba(0,0,0,0.22)');
    lblSheen.addColorStop(0.28, 'rgba(255,255,255,0.08)');
    lblSheen.addColorStop(0.55, 'rgba(255,255,255,0)');
    lblSheen.addColorStop(1, 'rgba(0,0,0,0.28)');
    ctx.fillStyle = lblSheen;
    ctx.fill();
    ctx.restore();
  }

  // =========================================================================
  // WHISKEY ROCKS GLASS DRAWING FUNCTION
  // =========================================================================
  function drawRocksGlass(ctx, cx, bottomY, width, height, hasGarnish) {
    const topY = bottomY - height;
    const topW = width;
    const botW = width * 0.84; // slight classic rocks glass taper
    const halfTop = topW / 2;
    const halfBot = botW / 2;
    const baseThick = 20; // heavy crystal base
    const liqLevelY = bottomY - height * 0.56;
    const liqHalfW = halfBot + (halfTop - halfBot) * ((bottomY - liqLevelY) / height);

    // 1. Cast Shadow & Warm Amber Caustic on Table
    ctx.save();
    const shGrad = ctx.createRadialGradient(cx, bottomY + 2, 5, cx, bottomY + 3, halfBot * 1.45);
    shGrad.addColorStop(0, 'rgba(5, 2, 0, 0.88)');
    shGrad.addColorStop(0.6, 'rgba(20, 8, 2, 0.45)');
    shGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shGrad;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY + 3, halfBot * 1.4, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Transmitted amber light pool
    const causGrad = ctx.createRadialGradient(cx + 6, bottomY + 8, 2, cx, bottomY + 10, halfBot * 1.1);
    causGrad.addColorStop(0, 'rgba(255, 145, 35, 0.42)');
    causGrad.addColorStop(0.55, 'rgba(210, 80, 10, 0.16)');
    causGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = causGrad;
    ctx.beginPath();
    ctx.ellipse(cx + 4, bottomY + 9, halfBot * 1.05, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Helper for glass outer shape
    function traceGlassBody(ctx) {
      ctx.beginPath();
      ctx.moveTo(cx - halfTop, topY);
      ctx.lineTo(cx - halfBot, bottomY - 6);
      ctx.quadraticCurveTo(cx - halfBot, bottomY + 5, cx - halfBot + 12, bottomY + 7);
      ctx.quadraticCurveTo(cx, bottomY + 12, cx + halfBot - 12, bottomY + 7);
      ctx.quadraticCurveTo(cx + halfBot, bottomY + 5, cx + halfBot, bottomY - 6);
      ctx.lineTo(cx + halfTop, topY);
      ctx.closePath();
    }

    // 2. Back Glass Wall Tint
    ctx.save();
    traceGlassBody(ctx);
    const glassFill = ctx.createLinearGradient(cx - halfTop, 0, cx + halfTop, 0);
    glassFill.addColorStop(0, 'rgba(255, 240, 225, 0.16)');
    glassFill.addColorStop(0.2, 'rgba(255, 245, 235, 0.05)');
    glassFill.addColorStop(0.8, 'rgba(255, 245, 235, 0.05)');
    glassFill.addColorStop(1, 'rgba(255, 235, 210, 0.18)');
    ctx.fillStyle = glassFill;
    ctx.fill();
    ctx.clip();

    // 3. Large Crystal Ice Sphere / Cube (Upper portion protruding from whiskey)
    const iceY = liqLevelY + 6;
    const iceGrad = ctx.createRadialGradient(cx - 8, iceY - 12, 4, cx, iceY, 34);
    iceGrad.addColorStop(0, 'rgba(255, 250, 242, 0.75)');
    iceGrad.addColorStop(0.45, 'rgba(240, 210, 175, 0.38)');
    iceGrad.addColorStop(0.85, 'rgba(205, 125, 55, 0.28)');
    iceGrad.addColorStop(1, 'rgba(150, 70, 15, 0.1)');

    ctx.fillStyle = iceGrad;
    ctx.beginPath();
    // Faceted crystal ice rock
    ctx.moveTo(cx - 26, iceY + 4);
    ctx.lineTo(cx - 21, iceY - 15);
    ctx.lineTo(cx - 4, iceY - 22);
    ctx.lineTo(cx + 18, iceY - 16);
    ctx.lineTo(cx + 26, iceY + 2);
    ctx.lineTo(cx + 20, iceY + 24);
    ctx.lineTo(cx - 18, iceY + 24);
    ctx.closePath();
    ctx.fill();

    // Ice internal fracture highlights
    ctx.strokeStyle = 'rgba(255, 250, 240, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(cx - 20, iceY - 14);
    ctx.lineTo(cx - 2, iceY - 8);
    ctx.lineTo(cx + 17, iceY - 15);
    ctx.moveTo(cx - 2, iceY - 8);
    ctx.lineTo(cx + 3, iceY + 12);
    ctx.stroke();

    // Optional charred/smoked rosemary sprig in right glass
    if (hasGarnish) {
      ctx.save();
      ctx.strokeStyle = '#261b12';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(cx + 4, iceY + 10);
      ctx.quadraticCurveTo(cx + 16, topY + 10, cx + 26, topY - 14);
      ctx.stroke();
      // Rosemary needles (greenish-brown to charred black at tip)
      for (let t = 0; t <= 1; t += 0.12) {
        const rx = (cx + 4) * (1 - t) + (cx + 24) * t;
        const ry = (iceY + 6) * (1 - t) + (topY - 10) * t;
        ctx.strokeStyle = t > 0.65 ? '#1c1613' : '#3d4a26';
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx - 6, ry - 7);
        ctx.moveTo(rx, ry);
        ctx.lineTo(rx + 7, ry - 4);
        ctx.stroke();
      }
      // Tiny glowing ember/ash tip
      ctx.fillStyle = 'rgba(255, 110, 30, 0.7)';
      ctx.beginPath();
      ctx.arc(cx + 25, topY - 13, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    // 4. Amber Rye Whiskey Liquid in Glass
    const liqBottomY = bottomY - baseThick;
    const wGrad = ctx.createRadialGradient(cx, (liqLevelY + liqBottomY) / 2 + 6, 4, cx, (liqLevelY + liqBottomY) / 2, halfTop);
    wGrad.addColorStop(0, '#ffbe42');   // luminous golden-amber core
    wGrad.addColorStop(0.45, '#e06b12'); // rich rye copper
    wGrad.addColorStop(0.8, '#8c2803');  // deep warm edge
    wGrad.addColorStop(1, '#3b0c01');

    ctx.fillStyle = wGrad;
    ctx.beginPath();
    ctx.moveTo(cx - liqHalfW + 3, liqLevelY);
    ctx.lineTo(cx + liqHalfW - 3, liqLevelY);
    ctx.lineTo(cx + halfBot - 3, liqBottomY);
    ctx.quadraticCurveTo(cx, liqBottomY + 8, cx - halfBot + 3, liqBottomY);
    ctx.closePath();
    ctx.fill();

    // Submerged ice refraction glow inside whiskey
    const subIce = ctx.createRadialGradient(cx, liqLevelY + 14, 2, cx, liqLevelY + 16, 28);
    subIce.addColorStop(0, 'rgba(255, 235, 175, 0.5)');
    subIce.addColorStop(0.6, 'rgba(255, 170, 60, 0.2)');
    subIce.addColorStop(1, 'rgba(255, 140, 20, 0)');
    ctx.fillStyle = subIce;
    ctx.beginPath();
    ctx.arc(cx, liqLevelY + 15, 26, 0, Math.PI * 2);
    ctx.fill();

    // Top Liquid Meniscus Ellipse
    const menGrad = ctx.createLinearGradient(cx - liqHalfW, liqLevelY, cx + liqHalfW, liqLevelY);
    menGrad.addColorStop(0, '#591c03');
    menGrad.addColorStop(0.25, '#d96e16');
    menGrad.addColorStop(0.5, '#ffd275');
    menGrad.addColorStop(0.75, '#d96e16');
    menGrad.addColorStop(1, '#591c03');

    ctx.fillStyle = menGrad;
    ctx.beginPath();
    ctx.ellipse(cx, liqLevelY, liqHalfW - 3, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bright meniscus rim highlight
    ctx.strokeStyle = 'rgba(255, 240, 200, 0.7)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(cx, liqLevelY, liqHalfW - 3.5, 6.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 5. Heavy Crystal Sham (Thick Glass Base of Rocks Glass)
    const shamGrad = ctx.createLinearGradient(cx - halfBot, liqBottomY, cx + halfBot, bottomY + 8);
    shamGrad.addColorStop(0, 'rgba(35, 15, 5, 0.8)');
    shamGrad.addColorStop(0.22, 'rgba(235, 215, 195, 0.45)');
    shamGrad.addColorStop(0.5, 'rgba(255, 185, 95, 0.55)'); // amber reflection trapped in crystal base
    shamGrad.addColorStop(0.78, 'rgba(230, 210, 190, 0.45)');
    shamGrad.addColorStop(1, 'rgba(25, 10, 3, 0.85)');

    ctx.fillStyle = shamGrad;
    ctx.beginPath();
    ctx.moveTo(cx - halfBot + 2, liqBottomY);
    ctx.quadraticCurveTo(cx, liqBottomY + 8, cx + halfBot - 2, liqBottomY);
    ctx.lineTo(cx + halfBot, bottomY + 10);
    ctx.lineTo(cx - halfBot, bottomY + 10);
    ctx.closePath();
    ctx.fill();

    // Internal crystal base refraction rings
    ctx.strokeStyle = 'rgba(255, 240, 215, 0.55)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(cx - halfBot + 5, liqBottomY + 2);
    ctx.quadraticCurveTo(cx, liqBottomY + 9, cx + halfBot - 5, liqBottomY + 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 190, 110, 0.45)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.ellipse(cx, bottomY - 3, halfBot - 10, 4.5, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Vertical fluted/faceted crystal reflections in lower glass
    ctx.fillStyle = 'rgba(255, 245, 230, 0.14)';
    for (let f = -2; f <= 2; f++) {
      const fx = cx + f * (botW * 0.17);
      ctx.beginPath();
      ctx.ellipse(fx, bottomY - 11, 4, 7, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6. Vertical Specular Highlights on Front Glass Wall
    // Left sharp studio highlight
    const gSpecL = ctx.createLinearGradient(cx - halfTop + 5, 0, cx - halfTop + 18, 0);
    gSpecL.addColorStop(0, 'rgba(255, 255, 255, 0)');
    gSpecL.addColorStop(0.4, 'rgba(255, 250, 245, 0.62)');
    gSpecL.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = gSpecL;
    ctx.beginPath();
    ctx.moveTo(cx - halfTop + 5, topY + 4);
    ctx.lineTo(cx - halfTop + 17, topY + 4);
    ctx.lineTo(cx - halfBot + 16, bottomY - 8);
    ctx.lineTo(cx - halfBot + 5, bottomY - 8);
    ctx.closePath();
    ctx.fill();

    // Right softer rim reflection
    const gSpecR = ctx.createLinearGradient(cx + halfTop - 16, 0, cx + halfTop - 4, 0);
    gSpecR.addColorStop(0, 'rgba(255, 235, 210, 0)');
    gSpecR.addColorStop(0.6, 'rgba(255, 240, 220, 0.45)');
    gSpecR.addColorStop(1, 'rgba(255, 235, 210, 0)');
    ctx.fillStyle = gSpecR;
    ctx.beginPath();
    ctx.moveTo(cx + halfTop - 15, topY + 4);
    ctx.lineTo(cx + halfTop - 4, topY + 4);
    ctx.lineTo(cx + halfBot - 4, bottomY - 8);
    ctx.lineTo(cx + halfBot - 14, bottomY - 8);
    ctx.closePath();
    ctx.fill();

    ctx.restore(); // End glass body clip

    // 7. Crisp Glass Rim Ellipse & Edge Outline
    ctx.save();
    traceGlassBody(ctx);
    ctx.strokeStyle = 'rgba(255, 235, 215, 0.32)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Top opening rim
    ctx.beginPath();
    ctx.ellipse(cx, topY, halfTop, 5.5, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 250, 245, 0.06)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 245, 235, 0.55)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Bright specular glint on front lip of glass rim
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.ellipse(cx, topY, halfTop, 5.5, 0, 0.15 * Math.PI, 0.82 * Math.PI);
    ctx.stroke();
    ctx.restore();
  }
}