async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size * 2;
  canvas.height = size * 2;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  canvas.style.display = 'block';
  canvas.style.borderRadius = '8px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // --- Background & Cinematic Medical Atmosphere ---
  const bg = ctx.createRadialGradient(256, 260, 30, 256, 256, 320);
  bg.addColorStop(0, '#131b26');
  bg.addColorStop(0.45, '#0b1017');
  bg.addColorStop(1, '#030507');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Subtle thoracic / ribcage ambient silhouette in background
  ctx.save();
  ctx.strokeStyle = 'rgba(70, 95, 125, 0.08)';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  const ribs = [
    { y: 130, w: 90, h: 26 },
    { y: 175, w: 120, h: 32 },
    { y: 225, w: 145, h: 38 },
    { y: 280, w: 160, h: 42 },
    { y: 340, w: 165, h: 44 },
    { y: 400, w: 155, h: 42 },
  ];
  ribs.forEach(r => {
    // Left rib
    ctx.beginPath();
    ctx.ellipse(256 - r.w * 0.55, r.y, r.w * 0.5, r.h * 0.5, -0.15, 0.5, Math.PI - 0.2);
    ctx.stroke();
    // Right rib
    ctx.beginPath();
    ctx.ellipse(256 + r.w * 0.55, r.y, r.w * 0.5, r.h * 0.5, 0.15, 0.2, Math.PI - 0.5);
    ctx.stroke();
  });
  ctx.restore();

  // Soft atmospheric backlight for the lungs
  const backGlow = ctx.createRadialGradient(256, 270, 40, 256, 270, 220);
  backGlow.addColorStop(0, 'rgba(45, 110, 160, 0.22)');
  backGlow.addColorStop(0.6, 'rgba(180, 50, 70, 0.08)');
  backGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = backGlow;
  ctx.fillRect(0, 0, size, size);

  // --- Procedural Noise & Organic Texture Helpers ---
  function pseudoRandom(x, y) {
    const n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453;
    return n - Math.floor(n);
  }

  // Offscreen canvas for organic pulmonary parenchymal texture
  const texCanvas = document.createElement('canvas');
  texCanvas.width = 256;
  texCanvas.height = 256;
  const tCtx = texCanvas.getContext('2d');
  const imgData = tCtx.createImageData(256, 256);
  for (let y = 0; y < 256; y++) {
    for (let x = 0; x < 256; x++) {
      const idx = (y * 256 + x) * 4;
      const n1 = pseudoRandom(x * 0.05, y * 0.05);
      const n2 = pseudoRandom(x * 0.12 + 10, y * 0.12 + 15);
      const val = (n1 * 0.6 + n2 * 0.4);
      imgData.data[idx] = 230 + val * 25;      // subtle red variations
      imgData.data[idx + 1] = 110 + val * 40;  // pink tone
      imgData.data[idx + 2] = 130 + val * 50;
      imgData.data[idx + 3] = 40 + val * 50;   // soft alpha
    }
  }
  tCtx.putImageData(imgData, 0, 0);

  // --- Heart Silhouette in Cardiac Notch (Behind Left Lung) ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(250, 240);
  ctx.bezierCurveTo(285, 230, 310, 275, 290, 325);
  ctx.bezierCurveTo(275, 360, 235, 350, 225, 310);
  ctx.bezierCurveTo(215, 270, 230, 245, 250, 240);
  ctx.closePath();
  const heartGrad = ctx.createRadialGradient(265, 285, 10, 260, 290, 65);
  heartGrad.addColorStop(0, '#5a1d28');
  heartGrad.addColorStop(0.7, '#38121a');
  heartGrad.addColorStop(1, '#1b090e');
  ctx.fillStyle = heartGrad;
  ctx.fill();
  ctx.restore();

  // --- Pulmonary Trunk & Major Vessels (Hilum Area) ---
  // Pulmonary trunk (blue deoxygenated artery)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(252, 235);
  ctx.bezierCurveTo(248, 220, 240, 205, 230, 198);
  ctx.bezierCurveTo(220, 192, 195, 202, 185, 218);
  ctx.bezierCurveTo(200, 212, 220, 210, 234, 218);
  ctx.bezierCurveTo(240, 224, 242, 230, 244, 240);
  ctx.closePath();
  const paGrad = ctx.createLinearGradient(190, 200, 250, 240);
  paGrad.addColorStop(0, '#2d5f8a');
  paGrad.addColorStop(0.5, '#3a7cb5');
  paGrad.addColorStop(1, '#234a6e');
  ctx.fillStyle = paGrad;
  ctx.fill();

  // Right branch of pulmonary artery
  ctx.beginPath();
  ctx.moveTo(246, 212);
  ctx.bezierCurveTo(260, 202, 285, 204, 315, 222);
  ctx.bezierCurveTo(300, 213, 278, 211, 252, 222);
  ctx.closePath();
  ctx.fillStyle = '#2b5e8c';
  ctx.fill();

  // Pulmonary veins (red oxygenated)
  ctx.beginPath();
  ctx.ellipse(225, 255, 12, 7, -0.3, 0, Math.PI * 2);
  ctx.ellipse(282, 258, 13, 8, 0.3, 0, Math.PI * 2);
  ctx.fillStyle = '#9e2432';
  ctx.fill();
  ctx.restore();

  // --- Trachea and Bronchial Arborization ---
  function drawTrachea() {
    ctx.save();
    // Larynx / Thyroid Cartilage at top
    ctx.beginPath();
    ctx.moveTo(244, 40);
    ctx.lineTo(268, 40);
    ctx.bezierCurveTo(275, 55, 274, 75, 266, 88);
    ctx.lineTo(256, 94);
    ctx.lineTo(246, 88);
    ctx.bezierCurveTo(238, 75, 237, 55, 244, 40);
    ctx.closePath();
    const lGrad = ctx.createLinearGradient(235, 40, 275, 95);
    lGrad.addColorStop(0, '#e8cfc4');
    lGrad.addColorStop(0.5, '#c99f92');
    lGrad.addColorStop(1, '#94665a');
    ctx.fillStyle = lGrad;
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 8;
    ctx.fill();
    ctx.shadowBlur = 0;

    // Thyroid notch highlight
    ctx.strokeStyle = '#f5e4dd';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(250, 43);
    ctx.lineTo(256, 52);
    ctx.lineTo(262, 43);
    ctx.stroke();

    // Cricoid cartilage
    ctx.beginPath();
    ctx.ellipse(256, 102, 13, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#bfa197';
    ctx.fill();

    // Trachea Main Stem (Cartilaginous rings)
    const numRings = 14;
    for (let i = 0; i < numRings; i++) {
      const y = 112 + i * 6.2;
      const width = 13 + i * 0.25;

      // Ring background shadow
      ctx.beginPath();
      ctx.ellipse(256, y + 1.2, width, 4.2, 0, 0, Math.PI);
      ctx.fillStyle = 'rgba(40, 20, 20, 0.6)';
      ctx.fill();

      // Ring body
      ctx.beginPath();
      ctx.ellipse(256, y, width, 3.8, 0, 0, Math.PI * 2);
      const ringGrad = ctx.createLinearGradient(256 - width, y, 256 + width, y);
      ringGrad.addColorStop(0, '#9e766b');
      ringGrad.addColorStop(0.25, '#dfc4b9');
      ringGrad.addColorStop(0.65, '#faece6');
      ringGrad.addColorStop(1, '#785046');
      ctx.fillStyle = ringGrad;
      ctx.fill();

      // Intercartilaginous connective bands
      ctx.strokeStyle = 'rgba(70, 30, 25, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }

    // Carina and Primary Bronchi
    // Left Bronchus (longer, more horizontal)
    ctx.beginPath();
    ctx.moveTo(250, 196);
    ctx.bezierCurveTo(240, 205, 215, 218, 195, 235);
    ctx.bezierCurveTo(192, 230, 202, 210, 246, 192);
    ctx.closePath();
    ctx.fillStyle = '#caa69a';
    ctx.fill();

    // Right Bronchus (shorter, wider, more vertical)
    ctx.beginPath();
    ctx.moveTo(260, 196);
    ctx.bezierCurveTo(272, 205, 295, 216, 312, 232);
    ctx.bezierCurveTo(318, 226, 305, 208, 265, 192);
    ctx.closePath();
    ctx.fillStyle = '#cca79b';
    ctx.fill();

    ctx.restore();
  }
  drawTrachea();

  // --- Bronchial Tree Micro-branches for depth (under lungs) ---
  function drawBronchialTree(startX, startY, angle, length, depth, ctx) {
    if (depth <= 0) return;
    const endX = startX + Math.cos(angle) * length;
    const endY = startY + Math.sin(angle) * length;

    ctx.beginPath();
    ctx.moveTo(startX, startY);
    ctx.lineTo(endX, endY);
    ctx.lineWidth = depth * 1.4;
    ctx.strokeStyle = `rgba(235, 205, 195, ${0.15 + depth * 0.12})`;
    ctx.stroke();

    const spread = 0.42;
    drawBronchialTree(endX, endY, angle - spread, length * 0.72, depth - 1, ctx);
    drawBronchialTree(endX, endY, angle + spread * 0.9, length * 0.68, depth - 1, ctx);
  }

  ctx.save();
  // Branches into right lung
  drawBronchialTree(295, 220, 0.65, 32, 5, ctx);
  drawBronchialTree(290, 225, 1.25, 28, 4, ctx);
  // Branches into left lung
  drawBronchialTree(215, 222, 2.5, 34, 5, ctx);
  drawBronchialTree(220, 226, 1.85, 28, 4, ctx);
  ctx.restore();

  // --- Lung Contours ---
  // Anatomical paths:
  // Note: On an anatomical diagram, the patient's Right Lung is on the viewer's LEFT!
  // Anatomical Right Lung (Viewer's Left): 3 Lobes, broad base, shorter (liver beneath).
  function getRightLungPath() {
    const p = new Path2D();
    p.moveTo(238, 126); // Apex
    p.bezierCurveTo(225, 110, 200, 108, 185, 122);
    p.bezierCurveTo(150, 150, 118, 198, 108, 255); // Lateral border (costal surface)
    p.bezierCurveTo(98, 308, 104, 380, 120, 412);
    p.bezierCurveTo(126, 424, 138, 432, 154, 434); // Inferolateral margin
    p.bezierCurveTo(180, 436, 206, 428, 225, 415); // Diaphragmatic base (concave cupola)
    p.bezierCurveTo(232, 410, 238, 395, 238, 375);
    p.bezierCurveTo(238, 320, 228, 260, 230, 215); // Medial / mediastinal surface
    p.bezierCurveTo(231, 180, 242, 145, 238, 126);
    p.closePath();
    return p;
  }

  // Anatomical Left Lung (Viewer's Right): 2 Lobes, cardiac notch, slightly longer & narrower.
  function getLeftLungPath() {
    const p = new Path2D();
    p.moveTo(274, 126); // Apex
    p.bezierCurveTo(287, 110, 312, 108, 327, 122);
    p.bezierCurveTo(362, 150, 394, 198, 404, 255); // Costal surface
    p.bezierCurveTo(414, 308, 408, 380, 392, 412);
    p.bezierCurveTo(386, 424, 374, 432, 358, 434); // Base margin
    p.bezierCurveTo(330, 436, 300, 428, 282, 412);
    p.bezierCurveTo(278, 405, 280, 370, 276, 355); // Lingula
    p.bezierCurveTo(266, 325, 258, 290, 262, 265); // Deep Cardiac Notch
    p.bezierCurveTo(266, 238, 278, 210, 276, 185); // Mediastinal surface
    p.bezierCurveTo(275, 155, 270, 140, 274, 126);
    p.closePath();
    return p;
  }

  const rightLung = getRightLungPath();
  const leftLung = getLeftLungPath();

  // --- Render Pulmonary Parenchyma (Lungs Surface, Subsurface & Volume) ---
  function renderLungBody(path, isRight) {
    ctx.save();
    ctx.clip(path);

    // 1. Base organic fleshy gradient
    const cx = isRight ? 175 : 337;
    const baseGrad = ctx.createRadialGradient(cx - 20, 230, 30, cx, 280, 160);
    baseGrad.addColorStop(0, '#f2979b');   // healthy oxygenated pink/coral highlight
    baseGrad.addColorStop(0.35, '#d46575'); // natural pulmonary tissue tone
    baseGrad.addColorStop(0.7, '#9e3447');  // deep rich burgundy-rose
    baseGrad.addColorStop(0.95, '#5c1b28'); // shadow rim
    baseGrad.addColorStop(1, '#3b1019');    // extreme margin
    ctx.fillStyle = baseGrad;
    ctx.fill(path);

    // 2. Texture overlay: Spongy alveolar surface
    ctx.globalAlpha = 0.5;
    ctx.globalCompositeOperation = 'overlay';
    ctx.drawImage(texCanvas, cx - 128, 120, 256, 320);

    // 3. Volumetric shading & spherical depth curve
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.65;
    const depthGrad = ctx.createLinearGradient(0, 120, 0, 440);
    depthGrad.addColorStop(0, '#ffffff');
    depthGrad.addColorStop(0.4, '#e6bfb8');
    depthGrad.addColorStop(0.85, '#994455');
    depthGrad.addColorStop(1, '#3a121d');
    ctx.fillStyle = depthGrad;
    ctx.fillRect(0, 0, size, size);

    // 4. Subtle microvascular network (superficial capillaries & arterioles)
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.45;
    drawMicroCapillaries(cx, 260, isRight);

    // 5. Specular organic wet sheen (subtle glossy tissue light)
    ctx.globalCompositeOperation = 'screen';
    ctx.globalAlpha = 0.55;
    const sheenGrad = ctx.createRadialGradient(cx - 25, 200, 10, cx - 25, 200, 95);
    sheenGrad.addColorStop(0, 'rgba(255, 240, 240, 0.7)');
    sheenGrad.addColorStop(0.4, 'rgba(255, 190, 200, 0.25)');
    sheenGrad.addColorStop(1, 'transparent');
    ctx.fillStyle = sheenGrad;
    ctx.fillRect(0, 0, size, size);

    // Lower specular curve
    const lowerSheen = ctx.createRadialGradient(cx + 10, 360, 5, cx + 10, 360, 60);
    lowerSheen.addColorStop(0, 'rgba(255, 210, 215, 0.35)');
    lowerSheen.addColorStop(1, 'transparent');
    ctx.fillStyle = lowerSheen;
    ctx.fillRect(0, 0, size, size);

    ctx.restore();

    // 6. External Rim Light / Subsurface Scatter (Fresnel glow)
    ctx.save();
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255, 175, 185, 0.5)';
    ctx.shadowColor = 'rgba(80, 180, 255, 0.35)'; // cyan-ish medical rim light
    ctx.shadowBlur = 9;
    ctx.stroke(path);

    // Soft outer atmospheric edge
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 230, 235, 0.8)';
    ctx.stroke(path);
    ctx.restore();
  }

  // Draw delicate surface vascular tree
  function drawMicroCapillaries(cx, cy, isRight) {
    ctx.lineWidth = 1;
    const dir = isRight ? -1 : 1;
    const branches = [
      { sx: cx + 10 * dir, sy: 220, ex: cx - 45 * dir, ey: 180, c: '#b52336' },
      { sx: cx - 45 * dir, sy: 180, ex: cx - 65 * dir, ey: 155, c: '#276094' },
      { sx: cx + 15 * dir, sy: 240, ex: cx - 55 * dir, ey: 260, c: '#ba273a' },
      { sx: cx - 55 * dir, sy: 260, ex: cx - 80 * dir, ey: 275, c: '#2a6a9e' },
      { sx: cx + 10 * dir, sy: 280, ex: cx - 45 * dir, ey: 335, c: '#ba293d' },
      { sx: cx - 45 * dir, sy: 335, ex: cx - 65 * dir, ey: 375, c: '#3173a9' },
      { sx: cx - 20 * dir, sy: 295, ex: cx - 35 * dir, ey: 350, c: '#af2538' },
      { sx: cx + 5 * dir,  sy: 195, ex: cx - 25 * dir, ey: 150, c: '#235e91' },
      { sx: cx - 25 * dir, sy: 150, ex: cx - 40 * dir, ey: 135, c: '#c23447' }
    ];

    branches.forEach(b => {
      ctx.beginPath();
      ctx.moveTo(b.sx, b.sy);
      ctx.quadraticCurveTo((b.sx + b.ex) / 2 + 8 * dir, (b.sy + b.ey) / 2 - 5, b.ex, b.ey);
      ctx.strokeStyle = b.c;
      ctx.lineWidth = 1.2;
      ctx.stroke();

      // capillary sub-branch
      ctx.beginPath();
      ctx.moveTo((b.sx + b.ex) / 2, (b.sy + b.ey) / 2);
      ctx.lineTo(b.ex + (dir * -12), b.ey + 14);
      ctx.strokeStyle = b.c === '#ba273a' ? '#3371a3' : '#b22638';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    });
  }

  // Render both lung bodies
  renderLungBody(rightLung, true);
  renderLungBody(leftLung, false);

  // --- Anatomical Fissures (Separating Lobes) ---
  ctx.save();
  // 1. Right Lung: Horizontal Fissure (separates Superior and Middle lobes)
  ctx.beginPath();
  ctx.moveTo(112, 260);
  ctx.bezierCurveTo(150, 255, 195, 262, 230, 270);
  ctx.strokeStyle = 'rgba(40, 10, 18, 0.75)';
  ctx.lineWidth = 2.4;
  ctx.shadowColor = 'rgba(255, 190, 200, 0.45)';
  ctx.shadowOffsetY = 1.2;
  ctx.stroke();

  // 2. Right Lung: Oblique Fissure (separates Middle and Inferior lobes)
  ctx.beginPath();
  ctx.moveTo(175, 140);
  ctx.bezierCurveTo(165, 230, 145, 330, 124, 385);
  ctx.strokeStyle = 'rgba(40, 10, 18, 0.7)';
  ctx.lineWidth = 2.2;
  ctx.shadowOffsetY = 1;
  ctx.stroke();

  // 3. Left Lung: Oblique Fissure (separates Superior and Inferior lobes)
  ctx.beginPath();
  ctx.moveTo(330, 138);
  ctx.bezierCurveTo(345, 230, 368, 330, 388, 385);
  ctx.strokeStyle = 'rgba(40, 10, 18, 0.7)';
  ctx.lineWidth = 2.2;
  ctx.shadowOffsetY = 1;
  ctx.stroke();
  ctx.restore();

  // --- Alveolar Inset / Microscopic Gas Exchange Motif (Bottom Right Inset) ---
  // Demonstrating the fundamental function: O2 and CO2 diffusion at the alveolus!
  const insetX = 84;
  const insetY = 434;
  const insetR = 52;

  ctx.save();
  // Inset circular badge backing
  ctx.beginPath();
  ctx.arc(insetX, insetY, insetR, 0, Math.PI * 2);
  ctx.fillStyle = '#0a1017';
  ctx.fill();
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(100, 180, 240, 0.6)';
  ctx.shadowColor = 'rgba(40, 140, 230, 0.5)';
  ctx.shadowBlur = 10;
  ctx.stroke();
  ctx.clip();
  ctx.shadowBlur = 0;

  // Alveolus sac structure inside badge
  const alvGrad = ctx.createRadialGradient(insetX, insetY, 5, insetX, insetY, 48);
  alvGrad.addColorStop(0, '#1c2836');
  alvGrad.addColorStop(0.7, '#111b24');
  alvGrad.addColorStop(1, '#080d14');
  ctx.fillStyle = alvGrad;
  ctx.fillRect(insetX - insetR, insetY - insetR, insetR * 2, insetR * 2);

  // Micro Alveoli cluster circles
  const cluster = [
    { x: insetX - 10, y: insetY - 12, r: 16 },
    { x: insetX + 14, y: insetY - 8,  r: 15 },
    { x: insetX - 4,  y: insetY + 12, r: 17 },
    { x: insetX + 18, y: insetY + 14, r: 13 }
  ];
  cluster.forEach(a => {
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(235, 140, 150, 0.22)';
    ctx.fill();
    ctx.strokeStyle = 'rgba(255, 175, 185, 0.5)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
  });

  // Capillary curve wrapping the alveolus showing gas exchange transition (Blue to Red)
  ctx.beginPath();
  ctx.arc(insetX, insetY + 2, 34, Math.PI * 0.7, Math.PI * 2.1);
  const capGrad = ctx.createLinearGradient(insetX - 30, insetY - 20, insetX + 30, insetY + 25);
  capGrad.addColorStop(0, '#2e78c4'); // Deoxygenated venous blood
  capGrad.addColorStop(0.5, '#7f4b82'); // Gas exchange zone
  capGrad.addColorStop(1, '#d92c42'); // Oxygenated arterial blood
  ctx.strokeStyle = capGrad;
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Diffusion indicator arrows (O2 in, CO2 out)
  ctx.fillStyle = '#64c7ff';
  ctx.font = 'bold 8px system-ui, sans-serif';
  ctx.fillText('O₂ →', insetX - 8, insetY - 2);

  ctx.fillStyle = '#ff96a4';
  ctx.font = 'bold 8px system-ui, sans-serif';
  ctx.fillText('← CO₂', insetX - 10, insetY + 14);

  ctx.restore();

  // Mini label under inset
  ctx.save();
  ctx.fillStyle = 'rgba(180, 215, 245, 0.85)';
  ctx.font = '600 9px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.letterSpacing = '0.5px';
  ctx.textAlign = 'center';
  ctx.fillText('ALVEOLAR GAS EXCHANGE', insetX, insetY + insetR + 12);
  ctx.restore();

  // --- Title & Anatomical Typography ---
  ctx.save();
  ctx.textAlign = 'center';
  
  // Header title
  ctx.font = '700 15px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = '#ffffff';
  ctx.shadowColor = 'rgba(0, 0, 0, 0.8)';
  ctx.shadowBlur = 6;
  ctx.fillText('HUMAN RESPIRATORY SYSTEM', 256, 26);

  // Subtitle
  ctx.font = '500 10.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = 'rgba(160, 195, 230, 0.75)';
  ctx.fillText('PRIMARY ORGAN OF GAS EXCHANGE: PULMONES (LUNGS)', 256, 40);

  // Subtle labels for lobes (Medical Diagram Aesthetics)
  ctx.font = '500 8.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
  ctx.fillStyle = 'rgba(255, 230, 235, 0.6)';

  // Right lung labels
  ctx.textAlign = 'left';
  ctx.fillText('SUPERIOR LOBE', 115, 175);
  ctx.fillText('MIDDLE LOBE', 105, 305);
  ctx.fillText('INFERIOR LOBE', 125, 405);

  // Left lung labels
  ctx.textAlign = 'right';
  ctx.fillText('SUPERIOR LOBE', 395, 175);
  ctx.fillText('CARDIAC NOTCH', 335, 290);
  ctx.fillText('INFERIOR LOBE', 385, 405);

  ctx.restore();

  // --- Cinematic Vignette & Lens Sheen ---
  ctx.save();
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 280);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(1, 'rgba(2, 4, 6, 0.85)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
}