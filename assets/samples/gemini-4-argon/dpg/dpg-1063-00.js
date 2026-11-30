async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for rounded rectangles
  function roundRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Helper for chrome gradients
  function createChromeGradient(x1, y1, x2, y2) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    g.addColorStop(0.0, '#888f96');
    g.addColorStop(0.2, '#ffffff');
    g.addColorStop(0.45, '#666c73');
    g.addColorStop(0.5, '#3b4045');
    g.addColorStop(0.7, '#e6ebef');
    g.addColorStop(0.9, '#ffffff');
    g.addColorStop(1.0, '#7a828a');
    return g;
  }

  // --- 1. BACKGROUND WALLS ---
  const wallHorizon = 345;
  const cornerX = 65;

  // Back wall
  const backWallGrad = ctx.createLinearGradient(cornerX, 0, 512, wallHorizon);
  backWallGrad.addColorStop(0, '#eef1f5');
  backWallGrad.addColorStop(0.6, '#f6f8fa');
  backWallGrad.addColorStop(1, '#e1e5ea');
  ctx.fillStyle = backWallGrad;
  ctx.fillRect(cornerX, 0, 512 - cornerX, wallHorizon);

  // Subtle wall paneling / large tiles on back wall
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.03)';
  ctx.lineWidth = 1;
  for (let y = 60; y < wallHorizon; y += 70) {
    ctx.beginPath(); ctx.moveTo(cornerX, y); ctx.lineTo(512, y); ctx.stroke();
  }
  for (let x = cornerX + 90; x < 512; x += 90) {
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, wallHorizon); ctx.stroke();
  }

  // Left wall (with window)
  const leftWallGrad = ctx.createLinearGradient(0, 0, cornerX, 0);
  leftWallGrad.addColorStop(0, '#ffffff');
  leftWallGrad.addColorStop(1, '#dce1e7');
  ctx.fillStyle = leftWallGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(cornerX, 0);
  ctx.lineTo(cornerX, wallHorizon);
  ctx.lineTo(0, 415);
  ctx.closePath();
  ctx.fill();

  // Frosted Window on Left Wall
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 30);
  ctx.lineTo(48, 55);
  ctx.lineTo(48, 280);
  ctx.lineTo(0, 315);
  ctx.closePath();
  ctx.clip();

  const winGrad = ctx.createLinearGradient(0, 30, 0, 315);
  winGrad.addColorStop(0, '#e3f2fd');
  winGrad.addColorStop(0.5, '#ffffff');
  winGrad.addColorStop(1, '#f1f8e9');
  ctx.fillStyle = winGrad;
  ctx.fillRect(0, 0, 60, 350);

  // Window mullions / blinds
  ctx.fillStyle = '#ffffff';
  for (let y = 40; y < 310; y += 18) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(50, y + 12);
    ctx.lineTo(50, y + 15);
    ctx.lineTo(0, y + 3);
    ctx.fill();
  }
  // Window frame inner shadow
  ctx.strokeStyle = '#c5cfd6';
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.restore();

  // Baseboards
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(cornerX, wallHorizon - 14, 512 - cornerX, 14);
  ctx.strokeStyle = '#d0d5dd';
  ctx.lineWidth = 1;
  ctx.strokeRect(cornerX, wallHorizon - 14, 512 - cornerX, 14);

  ctx.fillStyle = '#e9edf2';
  ctx.beginPath();
  ctx.moveTo(0, 415 - 16);
  ctx.lineTo(cornerX, wallHorizon - 14);
  ctx.lineTo(cornerX, wallHorizon);
  ctx.lineTo(0, 415);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // --- 2. TILED FLOOR ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 415);
  ctx.lineTo(cornerX, wallHorizon);
  ctx.lineTo(512, wallHorizon);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.clip();

  // Floor base gradient
  const floorGrad = ctx.createLinearGradient(0, wallHorizon, 0, 512);
  floorGrad.addColorStop(0, '#cfd4da');
  floorGrad.addColorStop(0.3, '#dcdfe4');
  floorGrad.addColorStop(1, '#b8bec6');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, wallHorizon, 512, 512 - wallHorizon);

  // Perspective Grid for Tiles
  const vpX = 160;
  const vpY = 180;
  const floorYStart = wallHorizon;
  const floorYEnd = 512;

  // Generate horizontal tile rows (exponential spacing for perspective)
  const rowYs = [];
  let curY = floorYStart;
  let step = 5.5;
  while (curY < floorYEnd + 40) {
    rowYs.push(curY);
    curY += step;
    step *= 1.16;
  }

  // Draw individual tiles with subtle grey variation & marble veining
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  for (let r = 0; r < rowYs.length - 1; r++) {
    const y1 = rowYs[r];
    const y2 = rowYs[r + 1];
    const t1 = (y1 - vpY) / (floorYStart - vpY);
    const t2 = (y2 - vpY) / (floorYStart - vpY);

    for (let c = -12; c < 18; c++) {
      // Stagger every other row slightly or keep grid clean (clean minimalist grid)
      const xStart = vpX + c * 42;
      const xEnd = vpX + (c + 1) * 42;

      const x1L = vpX + (xStart - vpX) * t1;
      const x1R = vpX + (xEnd - vpX) * t1;
      const x2R = vpX + (xEnd - vpX) * t2;
      const x2L = vpX + (xStart - vpX) * t2;

      ctx.beginPath();
      ctx.moveTo(x1L, y1);
      ctx.lineTo(x1R, y1);
      ctx.lineTo(x2R, y2);
      ctx.lineTo(x2L, y2);
      ctx.closePath();

      // Subtle grey shade per tile
      const shade = 212 + Math.floor(rand() * 16);
      ctx.fillStyle = `rgb(${shade}, ${shade + 2}, ${shade + 5})`;
      ctx.fill();

      // Subtle marble vein inside tile
      if (rand() > 0.3) {
        ctx.save();
        ctx.clip();
        ctx.strokeStyle = `rgba(255, 255, 255, ${0.25 + rand() * 0.2})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x1L + (x1R - x1L) * rand(), y1);
        ctx.quadraticCurveTo(
          (x1L + x2R) * 0.5, (y1 + y2) * 0.5,
          x2L + (x2R - x2L) * rand(), y2
        );
        ctx.stroke();

        ctx.strokeStyle = `rgba(130, 138, 148, ${0.1 + rand() * 0.12})`;
        ctx.lineWidth = 0.8;
        ctx.beginPath();
        ctx.moveTo(x1L + (x1R - x1L) * rand(), y1);
        ctx.lineTo(x2L + (x2R - x2L) * rand(), y2);
        ctx.stroke();
        ctx.restore();
      }

      // Grout line
      ctx.strokeStyle = 'rgba(155, 162, 170, 0.7)';
      ctx.lineWidth = 0.9;
      ctx.stroke();
    }
  }

  // Floor surface reflection (bright streak from window)
  const floorRefl = ctx.createLinearGradient(0, 380, 350, 480);
  floorRefl.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
  floorRefl.addColorStop(0.5, 'rgba(255, 255, 255, 0.12)');
  floorRefl.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = floorRefl;
  ctx.fillRect(0, wallHorizon, 512, 512 - wallHorizon);

  ctx.restore();

  // --- 3. WALL SHADOWS (Cast by sunlight from left) ---
  ctx.save();
  // Shadow behind tub on wall
  const tubWallShadow = ctx.createLinearGradient(120, 250, 330, 345);
  tubWallShadow.addColorStop(0, 'rgba(160, 170, 182, 0)');
  tubWallShadow.addColorStop(0.5, 'rgba(150, 160, 175, 0.22)');
  tubWallShadow.addColorStop(1, 'rgba(140, 150, 165, 0.35)');
  ctx.fillStyle = tubWallShadow;
  ctx.beginPath();
  ctx.moveTo(180, 270);
  ctx.lineTo(335, 285);
  ctx.lineTo(335, wallHorizon);
  ctx.lineTo(150, wallHorizon);
  ctx.closePath();
  ctx.fill();

  // Shadow behind sink on wall
  ctx.fillStyle = 'rgba(145, 155, 170, 0.28)';
  ctx.beginPath();
  ctx.moveTo(395, 250);
  ctx.lineTo(485, 265);
  ctx.lineTo(485, wallHorizon);
  ctx.lineTo(395, wallHorizon);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // --- 4. MINIMALIST WALL DECOR ---
  // 4a. Framed Minimalist Artwork (above tub)
  const artX = 128, artY = 74, artW = 92, artH = 124;

  // Frame drop shadow (cast to bottom-right)
  ctx.save();
  ctx.fillStyle = 'rgba(110, 120, 135, 0.25)';
  ctx.shadowColor = 'rgba(80, 90, 105, 0.3)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 6;
  ctx.fillRect(artX, artY, artW, artH);
  ctx.restore();

  // Outer Frame (matte warm grey/charcoal)
  ctx.fillStyle = '#3a3d42';
  ctx.fillRect(artX, artY, artW, artH);
  // Frame highlight on left edge
  ctx.fillStyle = '#686d75';
  ctx.fillRect(artX, artY, 2, artH);

  // White Matboard
  ctx.fillStyle = '#fbfcfe';
  ctx.fillRect(artX + 4, artY + 4, artW - 8, artH - 8);

  // Inner Artwork Recessed Area
  const inX = artX + 18, inY = artY + 18, inW = artW - 36, inH = artH - 36;
  ctx.fillStyle = '#f1f0ec';
  ctx.fillRect(inX, inY, inW, inH);
  // Inner bevel shadow
  ctx.strokeStyle = '#dcdfe4';
  ctx.lineWidth = 1;
  ctx.strokeRect(inX, inY, inW, inH);

  // Minimalist Geometric & Line Art inside frame
  ctx.save();
  ctx.beginPath();
  ctx.rect(inX, inY, inW, inH);
  ctx.clip();

  // Soft muted circle
  ctx.fillStyle = '#dfe3e8';
  ctx.beginPath();
  ctx.arc(inX + inW * 0.6, inY + inH * 0.4, 20, 0, Math.PI * 2);
  ctx.fill();

  // Abstract arch in warm grey
  ctx.fillStyle = '#c7ccd4';
  ctx.beginPath();
  ctx.arc(inX + inW * 0.35, inY + inH * 0.85, 22, Math.PI, 0);
  ctx.lineTo(inX + inW * 0.35 + 22, inY + inH);
  ctx.lineTo(inX + inW * 0.35 - 22, inY + inH);
  ctx.closePath();
  ctx.fill();

  // Delicate continuous minimalist line
  ctx.strokeStyle = '#2c3036';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(inX + 8, inY + inH - 12);
  ctx.bezierCurveTo(inX + 15, inY + 20, inX + 45, inY + 15, inX + 38, inY + 48);
  ctx.bezierCurveTo(inX + 32, inY + 70, inX + 50, inY + 75, inX + inW - 6, inY + 55);
  ctx.stroke();
  ctx.restore();

  // Glass glare over artwork
  const glassGrad = ctx.createLinearGradient(artX, artY, artX + artW, artY + artH);
  glassGrad.addColorStop(0, 'rgba(255,255,255,0.35)');
  glassGrad.addColorStop(0.45, 'rgba(255,255,255,0.05)');
  glassGrad.addColorStop(0.5, 'rgba(255,255,255,0)');
  ctx.fillStyle = glassGrad;
  ctx.fillRect(artX + 4, artY + 4, artW - 8, artH - 8);

  // 4b. Minimalist Floating Shelf & Decor (between tub and sink)
  const shelfX = 242, shelfY = 172, shelfW = 72, shelfH = 5;
  ctx.save();
  ctx.shadowColor = 'rgba(90, 100, 115, 0.3)';
  ctx.shadowBlur = 6;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(shelfX, shelfY, shelfW, shelfH);
  ctx.restore();
  ctx.fillStyle = '#dce1e8';
  ctx.fillRect(shelfX, shelfY + shelfH - 1.5, shelfW, 1.5);

  // Small white ceramic vase on shelf
  const vaseX = 262, vaseY = 172;
  const vaseGrad = ctx.createLinearGradient(vaseX - 10, vaseY - 25, vaseX + 10, vaseY);
  vaseGrad.addColorStop(0, '#ffffff');
  vaseGrad.addColorStop(0.7, '#eaedf2');
  vaseGrad.addColorStop(1, '#cfd5de');
  ctx.fillStyle = vaseGrad;
  ctx.beginPath();
  ctx.moveTo(vaseX - 5, vaseY);
  ctx.bezierCurveTo(vaseX - 11, vaseY - 6, vaseX - 9, vaseY - 18, vaseX - 3, vaseY - 23);
  ctx.lineTo(vaseX - 3, vaseY - 27);
  ctx.lineTo(vaseX + 3, vaseY - 27);
  ctx.lineTo(vaseX + 3, vaseY - 23);
  ctx.bezierCurveTo(vaseX + 9, vaseY - 18, vaseX + 11, vaseY - 6, vaseX + 5, vaseY);
  ctx.closePath();
  ctx.fill();

  // Eucalyptus stem in vase
  ctx.strokeStyle = '#5f7367';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(vaseX, vaseY - 27);
  ctx.quadraticCurveTo(vaseX - 4, vaseY - 45, vaseX - 14, vaseY - 58);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(vaseX, vaseY - 32);
  ctx.quadraticCurveTo(vaseX + 8, vaseY - 46, vaseX + 12, vaseY - 55);
  ctx.stroke();

  // Eucalyptus leaves (muted sage green)
  const leaves = [
    { x: vaseX - 4, y: vaseY - 36, rx: 4.5, ry: 3, rot: -0.4, c: '#7b9484' },
    { x: vaseX - 9, y: vaseY - 45, rx: 5, ry: 3.2, rot: -0.6, c: '#688272' },
    { x: vaseX - 13, y: vaseY - 54, rx: 4.5, ry: 2.8, rot: -0.8, c: '#8aa393' },
    { x: vaseX + 5, y: vaseY - 39, rx: 4.5, ry: 3, rot: 0.5, c: '#6e8777' },
    { x: vaseX + 9, y: vaseY - 48, rx: 5, ry: 3, rot: 0.3, c: '#839c8c' },
    { x: vaseX + 12, y: vaseY - 55, rx: 4, ry: 2.5, rot: 0.7, c: '#748e7e' }
  ];
  for (const lf of leaves) {
    ctx.fillStyle = lf.c;
    ctx.beginPath();
    ctx.ellipse(lf.x, lf.y, lf.rx, lf.ry, lf.rot, 0, Math.PI * 2);
    ctx.fill();
  }

  // Rolled white hand towels on shelf
  for (let i = 0; i < 2; i++) {
    const tx = 288 + i * 11, ty = 166;
    ctx.fillStyle = '#e4e8ee';
    roundRect(tx - 5, ty - 5, 10, 10, 5);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(tx - 1, ty, 4.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#cfd5de';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.arc(tx - 1, ty, 2.5, 0, Math.PI * 1.5);
    ctx.stroke();
  }

  // 4c. Pill-Shaped Backlit Mirror (above sink)
  const mirX = 398, mirY = 64, mirW = 76, mirH = 136, mirR = 38;

  // Soft warm/white backlight & drop shadow
  ctx.save();
  ctx.shadowColor = 'rgba(100, 115, 135, 0.35)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 5;
  roundRect(mirX, mirY, mirW, mirH, mirR);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.restore();

  // Mirror Surface
  ctx.save();
  roundRect(mirX, mirY, mirW, mirH, mirR);
  ctx.clip();

  const mirGrad = ctx.createLinearGradient(mirX, mirY, mirX + mirW, mirY + mirH);
  mirGrad.addColorStop(0, '#f3f7fa');
  mirGrad.addColorStop(0.35, '#e2eaf0');
  mirGrad.addColorStop(0.7, '#d5dfe8');
  mirGrad.addColorStop(1, '#eef3f7');
  ctx.fillStyle = mirGrad;
  ctx.fillRect(mirX, mirY, mirW, mirH);

  // Reflection of opposite wall & bright window light inside mirror
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.moveTo(mirX - 10, mirY + 25);
  ctx.lineTo(mirX + 45, mirY - 10);
  ctx.lineTo(mirX + 70, mirY - 10);
  ctx.lineTo(mirX - 10, mirY + 65);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
  ctx.beginPath();
  ctx.moveTo(mirX - 10, mirY + 85);
  ctx.lineTo(mirX + 85, mirY + 10);
  ctx.lineTo(mirX + 85, mirY + 35);
  ctx.lineTo(mirX - 10, mirY + 110);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Chrome rim around mirror
  ctx.strokeStyle = createChromeGradient(mirX, mirY, mirX + mirW, mirY + mirH);
  ctx.lineWidth = 3;
  roundRect(mirX, mirY, mirW, mirH, mirR);
  ctx.stroke();

  // Minimalist Chrome Wall Sconce (left of mirror)
  const scX = 368, scY = 122;
  ctx.fillStyle = createChromeGradient(scX - 5, scY, scX + 5, scY);
  roundRect(scX - 4, scY - 6, 8, 12, 2);
  ctx.fill();
  // Frosted light tube
  const tubeGrad = ctx.createLinearGradient(scX - 3, scY - 28, scX + 3, scY - 28);
  tubeGrad.addColorStop(0, '#ffffff');
  tubeGrad.addColorStop(0.7, '#f8f9fa');
  tubeGrad.addColorStop(1, '#dce2e8');
  ctx.fillStyle = tubeGrad;
  roundRect(scX - 2.5, scY - 26, 5, 20, 2);
  ctx.fill();
  roundRect(scX - 2.5, scY + 6, 5, 20, 2);
  ctx.fill();

  // --- 5. FREESTANDING CHROME TUB FILLER (behind right side of tub) ---
  const tfX = 298, tfBaseY = 362, tfTopY = 212;

  // Floor shadow of filler
  ctx.fillStyle = 'rgba(90, 100, 115, 0.35)';
  ctx.beginPath();
  ctx.ellipse(tfX + 6, tfBaseY + 1, 14, 4, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Escutcheon base plate
  ctx.fillStyle = createChromeGradient(tfX - 11, tfBaseY, tfX + 11, tfBaseY);
  ctx.beginPath();
  ctx.ellipse(tfX, tfBaseY, 11, 3.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Vertical main pipe
  ctx.fillStyle = createChromeGradient(tfX - 4, tfTopY, tfX + 4, tfTopY);
  ctx.fillRect(tfX - 3.5, tfTopY, 7, tfBaseY - tfTopY);

  // Curved gooseneck spout arching over tub rim
  ctx.strokeStyle = createChromeGradient(tfX - 35, tfTopY - 15, tfX + 5, tfTopY + 15);
  ctx.lineWidth = 6.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(tfX, tfTopY + 4);
  ctx.bezierCurveTo(tfX, tfTopY - 18, tfX - 28, tfTopY - 18, tfX - 30, tfTopY + 5);
  ctx.stroke();

  // Spout nozzle tip
  ctx.fillStyle = '#3b4045';
  ctx.beginPath();
  ctx.ellipse(tfX - 30, tfTopY + 6, 3.2, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Mixer control & hand-shower cradle on side of pipe
  ctx.fillStyle = createChromeGradient(tfX, tfTopY + 35, tfX + 14, tfTopY + 45);
  ctx.fillRect(tfX + 3, tfTopY + 38, 9, 5);
  // Thin lever handle
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(tfX + 10, tfTopY + 40);
  ctx.lineTo(tfX + 16, tfTopY + 30);
  ctx.stroke();

  // Sleek cylindrical hand shower wand + flexible chrome hose
  ctx.strokeStyle = 'rgba(130, 140, 150, 0.75)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(tfX + 8, tfTopY + 43);
  ctx.bezierCurveTo(tfX + 16, tfTopY + 75, tfX + 2, tfTopY + 95, tfX + 3, tfTopY + 55);
  ctx.stroke();

  ctx.fillStyle = createChromeGradient(tfX + 5, tfTopY + 22, tfX + 11, tfTopY + 22);
  roundRect(tfX + 5, tfTopY + 20, 5, 20, 2);
  ctx.fill();

  // --- 6. FREESTANDING WHITE BATHTUB ---
  const tubCX = 178;
  const tubRimY = 266;
  const tubRx = 114;
  const tubRy = 22;
  const tubBottomY = 398;
  const tubBotRx = 88;
  const tubBotRy = 20;

  // 6a. Tub Floor Shadows (Ambient Occlusion + Sunlight Directional Cast Shadow)
  ctx.save();
  // Long directional shadow to the right
  const castShadowGrad = ctx.createRadialGradient(tubCX + 35, tubBottomY - 2, 20, tubCX + 45, tubBottomY - 2, 135);
  castShadowGrad.addColorStop(0, 'rgba(60, 70, 82, 0.45)');
  castShadowGrad.addColorStop(0.6, 'rgba(90, 102, 115, 0.22)');
  castShadowGrad.addColorStop(1, 'rgba(120, 130, 145, 0)');
  ctx.fillStyle = castShadowGrad;
  ctx.beginPath();
  ctx.ellipse(tubCX + 40, tubBottomY, 128, 30, -0.04, 0, Math.PI * 2);
  ctx.fill();

  // Tight ambient occlusion directly under tub base
  const aoShadowGrad = ctx.createRadialGradient(tubCX, tubBottomY - 3, 30, tubCX, tubBottomY - 3, tubBotRx + 8);
  aoShadowGrad.addColorStop(0, 'rgba(30, 38, 48, 0.65)');
  aoShadowGrad.addColorStop(0.82, 'rgba(40, 48, 58, 0.45)');
  aoShadowGrad.addColorStop(1, 'rgba(40, 48, 58, 0)');
  ctx.fillStyle = aoShadowGrad;
  ctx.beginPath();
  ctx.ellipse(tubCX, tubBottomY - 1, tubBotRx + 6, tubBotRy + 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 6b. Tub Outer Body (Smooth sculpted porcelain)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(tubCX - tubRx, tubRimY);
  ctx.bezierCurveTo(
    tubCX - tubRx + 2, tubRimY + 62,
    tubCX - tubBotRx - 12, tubBottomY - 12,
    tubCX - tubBotRx, tubBottomY - 4
  );
  ctx.bezierCurveTo(
    tubCX - tubBotRx * 0.45, tubBottomY + tubBotRy + 3,
    tubCX + tubBotRx * 0.45, tubBottomY + tubBotRy + 3,
    tubCX + tubBotRx, tubBottomY - 4
  );
  ctx.bezierCurveTo(
    tubCX + tubBotRx + 12, tubBottomY - 12,
    tubCX + tubRx - 2, tubRimY + 62,
    tubCX + tubRx, tubRimY
  );
  ctx.closePath();
  ctx.clip();

  // Horizontal porcelain shading (bright sunlight on left, smooth core shadow on right, bounce light on far right)
  const tubBodyGrad = ctx.createLinearGradient(tubCX - tubRx, tubRimY, tubCX + tubRx, tubRimY);
  tubBodyGrad.addColorStop(0.0, '#ffffff');
  tubBodyGrad.addColorStop(0.22, '#ffffff');
  tubBodyGrad.addColorStop(0.55, '#f2f5f8');
  tubBodyGrad.addColorStop(0.82, '#d5dce4');
  tubBodyGrad.addColorStop(0.94, '#dfe5ec');
  tubBodyGrad.addColorStop(1.0, '#eef2f6');
  ctx.fillStyle = tubBodyGrad;
  ctx.fillRect(tubCX - tubRx, tubRimY, tubRx * 2, 160);

  // Vertical curvature shading + floor bounce reflection near bottom
  const tubVertGrad = ctx.createLinearGradient(0, tubRimY, 0, tubBottomY + tubBotRy);
  tubVertGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.2)');
  tubVertGrad.addColorStop(0.55, 'rgba(215, 223, 232, 0)');
  tubVertGrad.addColorStop(0.86, 'rgba(165, 175, 188, 0.28)');
  tubVertGrad.addColorStop(0.95, 'rgba(210, 218, 226, 0.15)');
  tubVertGrad.addColorStop(1.0, 'rgba(130, 140, 152, 0.35)');
  ctx.fillStyle = tubVertGrad;
  ctx.fillRect(tubCX - tubRx, tubRimY, tubRx * 2, 160);

  // Glossy specular window reflection on the left curve of the tub
  const specGrad = ctx.createLinearGradient(tubCX - 95, tubRimY + 15, tubCX - 45, tubRimY + 25);
  specGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
  specGrad.addColorStop(0.4, 'rgba(255, 255, 255, 0.75)');
  specGrad.addColorStop(0.7, 'rgba(255, 255, 255, 0.75)');
  specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = specGrad;
  ctx.beginPath();
  ctx.moveTo(tubCX - 95, tubRimY + 10);
  ctx.lineTo(tubCX - 50, tubRimY + 15);
  ctx.bezierCurveTo(tubCX - 45, tubRimY + 75, tubCX - 35, tubBottomY - 20, tubCX - 30, tubBottomY);
  ctx.lineTo(tubCX - 70, tubBottomY - 5);
  ctx.bezierCurveTo(tubCX - 82, tubBottomY - 25, tubCX - 92, tubRimY + 65, tubCX - 95, tubRimY + 10);
  ctx.fill();

  ctx.restore();

  // 6c. Tub Top Rim & Interior Bowl
  // Outer rim ellipse
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(tubCX, tubRimY, tubRx, tubRy, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e3e8ee';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Inner tub cavity (lit on right inner wall, shaded on left inner wall because light comes from left)
  const inRx = tubRx - 9;
  const inRy = tubRy - 4;
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(tubCX, tubRimY + 0.5, inRx, inRy, 0, 0, Math.PI * 2);
  ctx.clip();

  const innerGrad = ctx.createLinearGradient(tubCX - inRx, tubRimY, tubCX + inRx, tubRimY + 6);
  innerGrad.addColorStop(0.0, '#c2cbd6');
  innerGrad.addColorStop(0.28, '#d4dde6');
  innerGrad.addColorStop(0.65, '#eef3f8');
  innerGrad.addColorStop(0.92, '#ffffff');
  innerGrad.addColorStop(1.0, '#f4f7fa');
  ctx.fillStyle = innerGrad;
  ctx.fillRect(tubCX - inRx, tubRimY - inRy, inRx * 2, inRy * 2 + 4);

  // Subtle depth shadow at bottom of visible interior
  const innerDepth = ctx.createLinearGradient(0, tubRimY - inRy, 0, tubRimY + inRy);
  innerDepth.addColorStop(0, 'rgba(170, 180, 192, 0.25)');
  innerDepth.addColorStop(0.6, 'rgba(255, 255, 255, 0)');
  innerDepth.addColorStop(1, 'rgba(150, 160, 175, 0.35)');
  ctx.fillStyle = innerDepth;
  ctx.fillRect(tubCX - inRx, tubRimY - inRy, inRx * 2, inRy * 2 + 4);

  // Sleek Chrome Overflow Slot inside back wall of tub
  ctx.fillStyle = createChromeGradient(tubCX - 10, tubRimY - 7, tubCX + 10, tubRimY - 7);
  roundRect(tubCX - 9, tubRimY - 8, 18, 3.5, 1.5);
  ctx.fill();
  ctx.fillStyle = '#4a525a';
  roundRect(tubCX - 7.5, tubRimY - 7, 15, 1.5, 0.7);
  ctx.fill();

  ctx.restore();

  // Crisp inner rim highlight line
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(tubCX, tubRimY + 0.5, inRx, inRy, 0, 0.05 * Math.PI, 0.95 * Math.PI);
  ctx.stroke();

  // --- 7. MATCHING WHITE PEDESTAL / CONSOLE SINK (Adjacent on Right) ---
  const sinkCX = 436;
  const sinkRimY = 264;
  const sinkRx = 46;
  const sinkRy = 12;
  const sinkBotY = 414;
  const sinkBotRx = 31;
  const sinkBotRy = 8.5;

  // 7a. Sink Floor Shadows
  ctx.save();
  // Directional cast shadow to the right
  const sinkCast = ctx.createRadialGradient(sinkCX + 15, sinkBotY, 8, sinkCX + 25, sinkBotY, 68);
  sinkCast.addColorStop(0, 'rgba(55, 65, 78, 0.45)');
  sinkCast.addColorStop(0.6, 'rgba(85, 95, 110, 0.22)');
  sinkCast.addColorStop(1, 'rgba(110, 120, 135, 0)');
  ctx.fillStyle = sinkCast;
  ctx.beginPath();
  ctx.ellipse(sinkCX + 22, sinkBotY + 1, 62, 15, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Contact AO shadow under sink pedestal
  ctx.fillStyle = 'rgba(35, 42, 52, 0.6)';
  ctx.beginPath();
  ctx.ellipse(sinkCX, sinkBotY, sinkBotRx + 3, sinkBotRy + 2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7b. Sink Monolithic Pedestal & Basin Body (matches curved silhouette of tub)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(sinkCX - sinkRx, sinkRimY);
  // Upper basin curve tapering smoothly into sleek pedestal column
  ctx.bezierCurveTo(
    sinkCX - sinkRx, sinkRimY + 38,
    sinkCX - sinkBotRx - 3, sinkRimY + 55,
    sinkCX - sinkBotRx, sinkBotY - 2
  );
  ctx.bezierCurveTo(
    sinkCX - sinkBotRx * 0.4, sinkBotY + sinkBotRy + 2,
    sinkCX + sinkBotRx * 0.4, sinkBotY + sinkBotRy + 2,
    sinkCX + sinkBotRx, sinkBotY - 2
  );
  ctx.bezierCurveTo(
    sinkCX + sinkBotRx + 3, sinkRimY + 55,
    sinkCX + sinkRx, sinkRimY + 38,
    sinkCX + sinkRx, sinkRimY
  );
  ctx.closePath();
  ctx.clip();

  // Horizontal 3D cylinder/basin shading
  const sinkBodyGrad = ctx.createLinearGradient(sinkCX - sinkRx, sinkRimY, sinkCX + sinkRx, sinkRimY);
  sinkBodyGrad.addColorStop(0.0, '#ffffff');
  sinkBodyGrad.addColorStop(0.28, '#ffffff');
  sinkBodyGrad.addColorStop(0.58, '#eff3f7');
  sinkBodyGrad.addColorStop(0.84, '#d1d9e2');
  sinkBodyGrad.addColorStop(0.95, '#dce3eb');
  sinkBodyGrad.addColorStop(1.0, '#eaf0f5');
  ctx.fillStyle = sinkBodyGrad;
  ctx.fillRect(sinkCX - sinkRx, sinkRimY, sinkRx * 2, sinkBotY - sinkRimY + 15);

  // Subtle vertical shading under the upper basin bowl curve
  const sinkVertGrad = ctx.createLinearGradient(0, sinkRimY, 0, sinkBotY);
  sinkVertGrad.addColorStop(0.0, 'rgba(255, 255, 255, 0.2)');
  sinkVertGrad.addColorStop(0.25, 'rgba(175, 185, 198, 0.18)');
  sinkVertGrad.addColorStop(0.45, 'rgba(255, 255, 255, 0.08)');
  sinkVertGrad.addColorStop(0.9, 'rgba(165, 175, 188, 0.22)');
  sinkVertGrad.addColorStop(1.0, 'rgba(120, 130, 145, 0.35)');
  ctx.fillStyle = sinkVertGrad;
  ctx.fillRect(sinkCX - sinkRx, sinkRimY, sinkRx * 2, sinkBotY - sinkRimY + 15);

  // Specular highlight down the left side of the pedestal
  const sinkSpec = ctx.createLinearGradient(sinkCX - 34, sinkRimY, sinkCX - 16, sinkRimY);
  sinkSpec.addColorStop(0, 'rgba(255, 255, 255, 0)');
  sinkSpec.addColorStop(0.5, 'rgba(255, 255, 255, 0.8)');
  sinkSpec.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sinkSpec;
  ctx.fillRect(sinkCX - 34, sinkRimY + 8, 18, sinkBotY - sinkRimY - 12);

  ctx.restore();

  // 7c. Sink Top Rim & Inner Basin
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.ellipse(sinkCX, sinkRimY, sinkRx, sinkRy, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#e1e6ed';
  ctx.lineWidth = 1;
  ctx.stroke();

  // Back deck of sink (for faucet mount)
  const sInRx = sinkRx - 6;
  const sInRy = sinkRy - 3.2;

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(sinkCX, sinkRimY + 1, sInRx, sInRy, 0, 0, Math.PI * 2);
  ctx.clip();

  const sinkInGrad = ctx.createLinearGradient(sinkCX - sInRx, sinkRimY, sinkCX + sInRx, sinkRimY);
  sinkInGrad.addColorStop(0.0, '#c0c9d4');
  sinkInGrad.addColorStop(0.35, '#d5dee8');
  sinkInGrad.addColorStop(0.75, '#f0f4f8');
  sinkInGrad.addColorStop(1.0, '#ffffff');
  ctx.fillStyle = sinkInGrad;
  ctx.fillRect(sinkCX - sInRx, sinkRimY - sInRy, sInRx * 2, sInRy * 2 + 4);

  // Chrome pop-up drain cap & overflow dot inside sink
  ctx.fillStyle = createChromeGradient(sinkCX - 4, sinkRimY + 4, sinkCX + 4, sinkRimY + 4);
  ctx.beginPath();
  ctx.ellipse(sinkCX, sinkRimY + 5.5, 4.5, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.fillStyle = '#5a626a';
  ctx.beginPath();
  ctx.ellipse(sinkCX, sinkRimY - 3.5, 2.5, 1, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 7d. Chrome Basin Faucet & Minimalist Soap Dispenser
  const fcX = sinkCX, fcY = sinkRimY - 7;

  // Faucet base ring
  ctx.fillStyle = createChromeGradient(fcX - 5, fcY, fcX + 5, fcY);
  ctx.beginPath();
  ctx.ellipse(fcX, fcY, 4.5, 1.8, 0, 0, Math.PI * 2);
  ctx.fill();

  // Faucet body cylinder
  ctx.fillRect(fcX - 3.5, fcY - 22, 7, 22);

  // Arching spout forward into basin
  ctx.strokeStyle = createChromeGradient(fcX - 10, fcY - 30, fcX + 10, fcY - 10);
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(fcX, fcY - 20);
  ctx.bezierCurveTo(fcX, fcY - 32, fcX - 14, fcY - 28, fcX - 12, fcY - 12);
  ctx.stroke();

  // Single pin handle on right of faucet
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fcX + 3.5, fcY - 16);
  ctx.lineTo(fcX + 12, fcY - 20);
  ctx.stroke();

  // Minimalist white & chrome soap dispenser on left rear edge of sink
  const sdX = sinkCX - 28, sdY = sinkRimY - 5;
  const sdGrad = ctx.createLinearGradient(sdX - 5, sdY - 16, sdX + 5, sdY);
  sdGrad.addColorStop(0, '#ffffff');
  sdGrad.addColorStop(1, '#cfd6df');
  ctx.fillStyle = sdGrad;
  roundRect(sdX - 4.5, sdY - 15, 9, 15, 2.5);
  ctx.fill();
  // Chrome pump head
  ctx.fillStyle = createChromeGradient(sdX - 2, sdY - 19, sdX + 4, sdY - 15);
  ctx.fillRect(sdX - 1.5, sdY - 19, 3, 4);
  ctx.beginPath();
  ctx.moveTo(sdX, sdY - 18);
  ctx.lineTo(sdX + 5, sdY - 17);
  ctx.strokeStyle = '#888f96';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // 7e. Wall-mounted Chrome Hand Towel Ring (right of sink)
  const trX = 488, trY = 258;
  ctx.fillStyle = createChromeGradient(trX - 3, trY - 3, trX + 3, trY + 3);
  ctx.fillRect(trX - 3, trY - 3, 6, 6);
  // Sleek rectangular chrome towel bar/ring
  ctx.strokeStyle = createChromeGradient(trX - 8, trY, trX + 8, trY + 26);
  ctx.lineWidth = 2.5;
  roundRect(trX - 7, trY + 2, 14, 22, 3);
  ctx.stroke();

  // Crisp white linen hand towel hanging from ring
  const twGrad = ctx.createLinearGradient(trX - 6, trY + 12, trX + 7, trY + 12);
  twGrad.addColorStop(0, '#ffffff');
  twGrad.addColorStop(0.6, '#f1f4f8');
  twGrad.addColorStop(1, '#d6dde6');
  ctx.fillStyle = twGrad;
  ctx.beginPath();
  ctx.moveTo(trX - 5, trY + 12);
  ctx.lineTo(trX + 5, trY + 12);
  ctx.lineTo(trX + 7, trY + 58);
  ctx.lineTo(trX - 6, trY + 55);
  ctx.closePath();
  ctx.fill();
  // Subtle dark grey minimalist stripe near towel hem
  ctx.strokeStyle = '#7d8590';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(trX - 5.8, trY + 50);
  ctx.lineTo(trX + 6.7, trY + 53);
  ctx.stroke();

  // --- 8. FOREGROUND DETAILS (Bath Mat & Draped Towel on Tub) ---
  // 8a. Plush White/Light-Grey Ribbed Bath Mat in front of tub
  ctx.save();
  // Mat shadow on tile floor
  ctx.fillStyle = 'rgba(90, 100, 112, 0.35)';
  ctx.beginPath();
  ctx.moveTo(108, 419);
  ctx.lineTo(256, 415);
  ctx.lineTo(270, 456);
  ctx.lineTo(94, 461);
  ctx.closePath();
  ctx.fill();

  // Mat surface
  const matGrad = ctx.createLinearGradient(94, 415, 270, 460);
  matGrad.addColorStop(0, '#ffffff');
  matGrad.addColorStop(0.6, '#f4f6f9');
  matGrad.addColorStop(1, '#e3e7ed');
  ctx.fillStyle = matGrad;
  ctx.beginPath();
  ctx.moveTo(106, 417);
  ctx.lineTo(254, 413);
  ctx.lineTo(267, 453);
  ctx.lineTo(92, 458);
  ctx.closePath();
  ctx.fill();

  // Subtle ribbed texture lines on bath mat
  ctx.strokeStyle = 'rgba(200, 208, 218, 0.65)';
  ctx.lineWidth = 1.2;
  for (let i = 1; i <= 6; i++) {
    const t = i / 7;
    const ly = 417 + (458 - 417) * t;
    const ry = 413 + (453 - 413) * t;
    const lx = 106 + (92 - 106) * t;
    const rx = 254 + (267 - 254) * t;
    ctx.beginPath();
    ctx.moveTo(lx + 4, ly);
    ctx.lineTo(rx - 4, ry);
    ctx.stroke();
  }
  ctx.restore();

  // 8b. Folded White Bath Towel Draped Over Front-Left Rim of Tub
  ctx.save();
  // Soft shadow cast by towel onto tub exterior
  ctx.fillStyle = 'rgba(130, 142, 158, 0.25)';
  ctx.beginPath();
  ctx.moveTo(95, 274);
  ctx.lineTo(136, 281);
  ctx.lineTo(135, 344);
  ctx.quadraticCurveTo(114, 348, 94, 339);
  ctx.closePath();
  ctx.fill();

  // Towel body
  const drapeGrad = ctx.createLinearGradient(90, 265, 135, 340);
  drapeGrad.addColorStop(0, '#ffffff');
  drapeGrad.addColorStop(0.5, '#f8fafc');
  drapeGrad.addColorStop(1, '#e2e7ee');
  ctx.fillStyle = drapeGrad;
  ctx.beginPath();
  // Top part curving over the rim from inside the tub
  ctx.moveTo(102, 265);
  ctx.quadraticCurveTo(93, 267, 92, 276);
  ctx.lineTo(91, 335);
  ctx.quadraticCurveTo(111, 343, 131, 339);
  ctx.lineTo(132, 282);
  ctx.quadraticCurveTo(132, 272, 140, 270);
  ctx.closePath();
  ctx.fill();

  // Minimalist grey stripe near bottom of draped towel
  ctx.strokeStyle = '#9aa3b0';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(91.5, 327);
  ctx.quadraticCurveTo(111, 335, 131, 331);
  ctx.stroke();

  // Fold crease line
  ctx.strokeStyle = '#d5dce6';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(111, 275);
  ctx.lineTo(110, 338);
  ctx.stroke();
  ctx.restore();

  // --- 9. NATURAL SUNLIGHT STREAMING IN & CHROME SPARKLES ---
  ctx.save();
  ctx.globalCompositeOperation = 'screen';

  // Volumetric sunbeams streaming from left window across the bathroom
  const beam1 = ctx.createLinearGradient(0, 60, 480, 460);
  beam1.addColorStop(0.0, 'rgba(255, 255, 252, 0.34)');
  beam1.addColorStop(0.45, 'rgba(255, 255, 252, 0.14)');
  beam1.addColorStop(0.85, 'rgba(255, 255, 255, 0.03)');
  beam1.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = beam1;
  ctx.beginPath();
  ctx.moveTo(0, 25);
  ctx.lineTo(512, 160);
  ctx.lineTo(512, 500);
  ctx.lineTo(0, 320);
  ctx.closePath();
  ctx.fill();

  // Secondary brighter core shaft of light hitting the tub and floor
  const beam2 = ctx.createLinearGradient(0, 120, 420, 430);
  beam2.addColorStop(0.0, 'rgba(255, 255, 255, 0.28)');
  beam2.addColorStop(0.5, 'rgba(255, 255, 255, 0.11)');
  beam2.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = beam2;
  ctx.beginPath();
  ctx.moveTo(0, 95);
  ctx.lineTo(480, 310);
  ctx.lineTo(360, 512);
  ctx.lineTo(0, 240);
  ctx.closePath();
  ctx.fill();

  // Soft ambient window glow on the left edge
  const winGlow = ctx.createRadialGradient(10, 175, 10, 10, 175, 220);
  winGlow.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
  winGlow.addColorStop(0.5, 'rgba(245, 250, 255, 0.12)');
  winGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = winGlow;
  ctx.fillRect(0, 0, 250, 420);

  ctx.restore();

  // Crisp Specular Glints on Chrome Fixtures (Tub Filler, Sink Faucet, Mirror Rim)
  function drawGlint(x, y, radius, rayLen) {
    ctx.save();
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, 'rgba(255, 255, 255, 1)');
    g.addColorStop(0.35, 'rgba(255, 255, 255, 0.6)');
    g.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fill();

    // Subtle star rays
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x - rayLen, y); ctx.lineTo(x + rayLen, y);
    ctx.moveTo(x, y - rayLen); ctx.lineTo(x, y + rayLen);
    ctx.stroke();
    ctx.restore();
  }

  // Glint on tub filler arch
  drawGlint(tfX - 16, tfTopY - 11, 7, 10);
  // Glint on tub filler stem
  drawGlint(tfX - 1.5, tfTopY + 40, 5, 6);
  // Glint on sink faucet arch
  drawGlint(fcX - 7, fcY - 24, 6, 8);
  // Glint on chrome mirror frame top-left curve
  drawGlint(mirX + 10, mirY + 12, 6, 7);
}