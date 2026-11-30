async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // --- 1. RENDER DARK VELVET CLOTH BACKGROUND ---
  const bgGrad = ctx.createRadialGradient(240, 200, 40, 256, 256, 360);
  bgGrad.addColorStop(0, '#111524');
  bgGrad.addColorStop(0.5, '#0a0d18');
  bgGrad.addColorStop(1, '#030509');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft flowing folds of velvet
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const foldGradients = [
    { x1: -50, y1: 0, x2: 250, y2: 512, w: 90, color: 'rgba(28, 36, 62, 0.45)' },
    { x1: 80, y1: -20, x2: 380, y2: 512, w: 120, color: 'rgba(22, 30, 55, 0.35)' },
    { x1: 220, y1: -50, x2: 520, y2: 450, w: 80, color: 'rgba(32, 42, 70, 0.4)' },
    { x1: 0, y1: 300, x2: 512, y2: 350, w: 140, color: 'rgba(20, 26, 48, 0.3)' }
  ];

  for (const fold of foldGradients) {
    const fg = ctx.createLinearGradient(fold.x1, fold.y1, fold.x2, fold.y2);
    fg.addColorStop(0, 'rgba(0,0,0,0)');
    fg.addColorStop(0.3, fold.color);
    fg.addColorStop(0.7, fold.color);
    fg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = fg;
    ctx.beginPath();
    ctx.moveTo(fold.x1 - fold.w, 0);
    ctx.bezierCurveTo(fold.x1 + 100, 200, fold.x2 - 100, 300, fold.x2 - fold.w, 512);
    ctx.lineTo(fold.x2 + fold.w, 512);
    ctx.bezierCurveTo(fold.x2, 300, fold.x1 + 180, 200, fold.x1 + fold.w, 0);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Velvet micro-texture / nap
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (Math.random() - 0.5) * 9;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise * 1.5));
  }
  ctx.putImageData(imgData, 0, 0);

  // --- 2. SPOON CONFIGURATIONS ---
  // 6 tablespoons aligned gracefully across the canvas
  const spoons = [];
  const baseAngle = -0.68; // diagonal angle ~ -39 deg
  const startX = 64;
  const startY = 145;
  const spacingX = 58;
  const spacingY = 46;

  for (let i = 0; i < 6; i++) {
    spoons.push({
      x: startX + i * spacingX + (Math.sin(i * 1.2) * 3),
      y: startY + i * spacingY - (i * 2.5),
      angle: baseAngle + (i - 2.5) * 0.014,
      scale: 0.94 + i * 0.015
    });
  }

  // --- 3. SPOON PATH GENERATION (1847 Rogers "Ambassador" Pattern) ---
  // Local coordinates: (0,0) is center of spoon neck/junction
  function drawSpoonShape(ctx) {
    ctx.beginPath();
    // Bowl: Oval tablespoon form
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-11, -12, -26, -42, -26, -82);
    ctx.bezierCurveTo(-26, -118, -14, -142, 0, -144);
    ctx.bezierCurveTo(14, -144, 26, -118, 26, -82);
    ctx.bezierCurveTo(26, -42, 11, -12, 0, 0);

    // Drop and neck
    ctx.bezierCurveTo(-4, 6, -5, 18, -4.5, 34);

    // Stem: Ambassador flared Art Deco/Edwardian silhouette
    ctx.bezierCurveTo(-4.2, 60, -6, 95, -7.5, 130);
    ctx.bezierCurveTo(-9, 155, -12, 180, -14, 205);

    // Crown / Tip: Distinctive lobed/scalloped cartouche of Ambassador pattern
    ctx.bezierCurveTo(-15, 218, -14, 226, -9, 233);
    ctx.bezierCurveTo(-4, 237, -2, 235, 0, 239); // center crest
    ctx.bezierCurveTo(2, 235, 4, 237, 9, 233);
    ctx.bezierCurveTo(14, 226, 15, 218, 14, 205);

    // Stem right edge
    ctx.bezierCurveTo(12, 180, 9, 155, 7.5, 130);
    ctx.bezierCurveTo(6, 95, 4.2, 60, 4.5, 34);
    ctx.bezierCurveTo(5, 18, 4, 6, 0, 0);
    ctx.closePath();
  }

  // --- 4. RENDER CAST SHADOWS ON VELVET ---
  ctx.save();
  for (let pass = 0; pass < 2; pass++) {
    for (let i = 0; i < spoons.length; i++) {
      const sp = spoons[i];
      ctx.save();
      ctx.translate(sp.x + (pass === 0 ? 14 : 7), sp.y + (pass === 0 ? 18 : 9));
      ctx.rotate(sp.angle);
      ctx.scale(sp.scale, sp.scale);

      ctx.filter = pass === 0 ? 'blur(10px)' : 'blur(4px)';
      ctx.fillStyle = pass === 0 ? 'rgba(1, 2, 6, 0.75)' : 'rgba(0, 1, 3, 0.9)';
      drawSpoonShape(ctx);
      ctx.fill();
      ctx.restore();
    }
  }
  ctx.restore();

  // --- 5. RENDER DETAILED SILVER SPOONS ---
  for (let i = 0; i < spoons.length; i++) {
    const sp = spoons[i];
    ctx.save();
    ctx.translate(sp.x, sp.y);
    ctx.rotate(sp.angle);
    ctx.scale(sp.scale, sp.scale);

    // Outer Silver Base Fill with metallic gradient
    const baseGrad = ctx.createLinearGradient(-26, -144, 26, 240);
    baseGrad.addColorStop(0.0, '#e5ebf2');
    baseGrad.addColorStop(0.2, '#9aa1ad');
    baseGrad.addColorStop(0.4, '#ffffff');
    baseGrad.addColorStop(0.6, '#cbd2dc');
    baseGrad.addColorStop(0.8, '#59606d');
    baseGrad.addColorStop(1.0, '#dbe2ed');

    drawSpoonShape(ctx);
    ctx.fillStyle = baseGrad;
    ctx.fill();

    // Spoon Clip for inner shading and details
    ctx.save();
    drawSpoonShape(ctx);
    ctx.clip();

    // Main Silver Luster: Horizontal anisotropic sheen across length
    const lusterGrad = ctx.createLinearGradient(-26, 0, 26, 0);
    lusterGrad.addColorStop(0.0, '#424854');
    lusterGrad.addColorStop(0.08, '#b8c0cc');
    lusterGrad.addColorStop(0.22, '#fcfdff');
    lusterGrad.addColorStop(0.42, '#767e8c');
    lusterGrad.addColorStop(0.58, '#2d3340'); // dark reflection of room/velvet
    lusterGrad.addColorStop(0.72, '#9aa3b2');
    lusterGrad.addColorStop(0.86, '#ffffff');
    lusterGrad.addColorStop(0.96, '#b0b8c4');
    lusterGrad.addColorStop(1.0, '#353a45');

    ctx.fillStyle = lusterGrad;
    ctx.globalCompositeOperation = 'multiply';
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // --- Spoon Bowl Concave Depth Shading ---
    ctx.save();
    // Inner hollow shadow
    const bowlHollow = ctx.createRadialGradient(4, -80, 5, -2, -82, 32);
    bowlHollow.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
    bowlHollow.addColorStop(0.45, 'rgba(165, 175, 190, 0.2)');
    bowlHollow.addColorStop(0.75, 'rgba(40, 48, 62, 0.65)');
    bowlHollow.addColorStop(1, 'rgba(18, 22, 32, 0.95)');

    ctx.beginPath();
    ctx.ellipse(0, -78, 22.5, 58, 0, 0, Math.PI * 2);
    ctx.fillStyle = bowlHollow;
    ctx.fill();

    // Mirror reflection crescent inside bowl
    const bowlReflect = ctx.createLinearGradient(-15, -125, 15, -45);
    bowlReflect.addColorStop(0, 'rgba(255,255,255,0.9)');
    bowlReflect.addColorStop(0.3, 'rgba(230,238,248,0.7)');
    bowlReflect.addColorStop(0.5, 'rgba(30,35,48,0.85)');
    bowlReflect.addColorStop(0.75, 'rgba(210,222,238,0.6)');
    bowlReflect.addColorStop(1, 'rgba(255,255,255,0.95)');

    ctx.beginPath();
    ctx.ellipse(-1, -78, 19, 52, 0.05, 0, Math.PI * 2);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = bowlReflect;
    ctx.stroke();

    // High specular rim on bowl left/tip
    ctx.beginPath();
    ctx.ellipse(0.5, -78.5, 22, 57, 0, Math.PI * 0.6, Math.PI * 1.85);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.restore();

    // --- Ambassador Pattern: Acanthus, Fluting, and Cartouche Relief ---
    // Recessed dark antique patina lines
    const patina = 'rgba(18, 22, 30, 0.85)';
    const silverHighlight = 'rgba(255, 255, 255, 0.9)';
    const softShade = 'rgba(60, 68, 82, 0.6)';

    // 1. Long fluted channels running down the handle
    ctx.lineWidth = 0.8;
    for (const offset of [-4.5, -2, 2, 4.5]) {
      ctx.strokeStyle = patina;
      ctx.beginPath();
      ctx.moveTo(offset * 0.7, 45);
      ctx.lineTo(offset * 1.6, 185);
      ctx.stroke();

      ctx.strokeStyle = silverHighlight;
      ctx.beginPath();
      ctx.moveTo(offset * 0.7 + 0.6, 45);
      ctx.lineTo(offset * 1.6 + 0.6, 185);
      ctx.stroke();
    }

    // 2. Center stepped ridge (Art Deco hallmark of 1847 Rogers Ambassador)
    ctx.beginPath();
    ctx.moveTo(0, 40);
    ctx.lineTo(0, 190);
    ctx.lineWidth = 1.6;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0.9, 40);
    ctx.lineTo(0.9, 190);
    ctx.lineWidth = 1.0;
    ctx.strokeStyle = patina;
    ctx.stroke();

    // 3. Drop / Neck acanthus flourishes & scrolls
    ctx.save();
    ctx.strokeStyle = patina;
    ctx.fillStyle = patina;
    ctx.lineWidth = 0.9;

    // Drop scrollwork (junction to bowl)
    ctx.beginPath();
    ctx.arc(0, 6, 3.5, 0, Math.PI);
    ctx.stroke();

    // Stylized acanthus leaf spray near neck
    for (let sign = -1; sign <= 1; sign += 2) {
      ctx.beginPath();
      ctx.moveTo(0, 14);
      ctx.bezierCurveTo(sign * 4, 18, sign * 5, 28, sign * 2, 35);
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sign * 2.5, 26, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // 4. Ornate Cartouche / Floral Crest on Finial (Crown)
    // Ambassador terminal medallion & repoussé floral leaves
    const cy = 210;
    // Outer scroll borders
    for (let sign = -1; sign <= 1; sign += 2) {
      // Scalloped filigree edge
      ctx.beginPath();
      ctx.moveTo(sign * 4, 192);
      ctx.bezierCurveTo(sign * 11, 200, sign * 14, 214, sign * 8, 226);
      ctx.bezierCurveTo(sign * 5, 232, 0, 234, 0, 237);
      ctx.strokeStyle = patina;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(sign * 4 + 0.6, 192);
      ctx.bezierCurveTo(sign * 11 + 0.6, 200, sign * 14 + 0.6, 214, sign * 8 + 0.6, 226);
      ctx.strokeStyle = silverHighlight;
      ctx.stroke();

      // Delicate floral petals in cartouche
      ctx.beginPath();
      ctx.ellipse(sign * 3.5, cy, 2.2, 4.5, sign * 0.4, 0, Math.PI * 2);
      ctx.strokeStyle = patina;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(sign * 5, cy + 8, 1.3, 0, Math.PI * 2);
      ctx.fillStyle = patina;
      ctx.fill();
    }

    // Center floral bud / rosette
    ctx.beginPath();
    ctx.ellipse(0, cy - 2, 2.8, 3.8, 0, 0, Math.PI * 2);
    ctx.strokeStyle = patina;
    ctx.stroke();

    ctx.beginPath();
    ctx.arc(0, cy - 2, 1.4, 0, Math.PI * 2);
    ctx.fillStyle = silverHighlight;
    ctx.fill();

    // Delicate cross-banding ribbons (Ambassador motif)
    for (let by = 196; by <= 204; by += 4) {
      ctx.beginPath();
      ctx.moveTo(-7, by);
      ctx.lineTo(7, by);
      ctx.strokeStyle = softShade;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-7, by - 0.7);
      ctx.lineTo(7, by - 0.7);
      ctx.strokeStyle = silverHighlight;
      ctx.stroke();
    }

    ctx.restore(); // restore from pattern

    // Border bevel highlight along handle perimeter
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 0.9;
    ctx.stroke();

    ctx.restore(); // restore spoon clip

    // Final crisp outer edge bevel & burnished rim
    ctx.beginPath();
    drawSpoonShape(ctx);
    ctx.lineWidth = 0.65;
    ctx.strokeStyle = 'rgba(235, 242, 255, 0.9)';
    ctx.stroke();

    // Subtle dark ambient occlusion rim at spoon base edge
    ctx.beginPath();
    drawSpoonShape(ctx);
    ctx.lineWidth = 0.5;
    ctx.strokeStyle = 'rgba(5, 8, 15, 0.6)';
    ctx.stroke();

    ctx.restore();
  }

  // --- 6. SPECULAR SPARKLES AND VIGNETTE OVERLAY ---
  // High-reflection starburst glints on the pristine silver
  const glints = [
    { x: 135, y: 72, r: 8, intensity: 0.95 },
    { x: 198, y: 114, r: 10, intensity: 1.0 },
    { x: 260, y: 156, r: 7, intensity: 0.85 },
    { x: 382, y: 396, r: 6, intensity: 0.75 },
    { x: 205, y: 275, r: 5, intensity: 0.7 },
    { x: 440, y: 442, r: 7, intensity: 0.9 }
  ];

  ctx.save();
  for (const g of glints) {
    ctx.translate(g.x, g.y);

    const radGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, g.r * 2);
    radGrad.addColorStop(0, `rgba(255, 255, 255, ${g.intensity})`);
    radGrad.addColorStop(0.3, `rgba(230, 240, 255, ${g.intensity * 0.4})`);
    radGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = radGrad;
    ctx.beginPath();
    ctx.arc(0, 0, g.r * 2, 0, Math.PI * 2);
    ctx.fill();

    // 4-point star ray
    ctx.fillStyle = `rgba(255, 255, 255, ${g.intensity * 0.9})`;
    ctx.beginPath();
    ctx.moveTo(0, -g.r * 2.2);
    ctx.quadraticCurveTo(0, 0, g.r * 2.2, 0);
    ctx.quadraticCurveTo(0, 0, 0, g.r * 2.2);
    ctx.quadraticCurveTo(0, 0, -g.r * 2.2, 0);
    ctx.quadraticCurveTo(0, 0, 0, -g.r * 2.2);
    ctx.fill();

    ctx.translate(-g.x, -g.y);
  }
  ctx.restore();

  // Luxurious Velvet Vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(0.65, 'rgba(1, 2, 5, 0.35)');
  vignette.addColorStop(1, 'rgba(0, 1, 3, 0.82)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}