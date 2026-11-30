async function render(stage) {
  // Set up container and canvas
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#e5e5e5';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper: Rounded Rectangle
  function roundRect(ctx, x, y, w, h, r) {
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

  // Helper: Text Block Renderer
  function drawTypography(ctx, x, y, scale, color, isBox = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    ctx.fillStyle = color;
    ctx.textAlign = 'center';

    // BE@RBRICK™
    ctx.font = '900 22px "Arial Black", Impact, sans-serif';
    ctx.letterSpacing = '-0.5px';
    ctx.fillText('BE@RBRICK', 0, 0);
    
    // TM symbol
    ctx.font = 'bold 7px Arial, sans-serif';
    ctx.fillText('TM', 68, -12);

    // 15th Anniversary
    ctx.font = 'bold 10.5px "Helvetica Neue", Arial, sans-serif';
    ctx.letterSpacing = '0.2px';
    ctx.fillText('15th Anniversary', 0, 15);

    // Divider line
    ctx.strokeStyle = color;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-35, 22);
    ctx.lineTo(35, 22);
    ctx.stroke();

    // Credits
    ctx.font = '600 6.2px "Helvetica Neue", Arial, sans-serif';
    ctx.letterSpacing = '0.1px';
    ctx.fillText('Puckele Odes Buicking • Mealibs', 0, 32);
    ctx.fillText('Cimenes de Baimares • Choff Morissy.', 0, 41);

    if (isBox) {
      // Additional box bottom details
      ctx.font = 'bold 7px Arial, sans-serif';
      ctx.fillText('400%', 0, 85);
      ctx.font = '5px Arial, sans-serif';
      ctx.fillText('MEDICOM TOY CORPORATION', 0, 95);
    }

    ctx.restore();
  }

  // ==========================================
  // 1. STUDIO BACKGROUND & LIGHTING
  // ==========================================
  const bgGrad = ctx.createRadialGradient(256, 220, 50, 256, 256, 400);
  bgGrad.addColorStop(0, '#ffffff');
  bgGrad.addColorStop(0.6, '#f0f2f5');
  bgGrad.addColorStop(1, '#d5d8dc');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Horizon / Studio Floor Sweep
  const floorGrad = ctx.createLinearGradient(0, 370, 0, 512);
  floorGrad.addColorStop(0, 'rgba(210, 213, 218, 0)');
  floorGrad.addColorStop(0.2, 'rgba(195, 198, 204, 0.6)');
  floorGrad.addColorStop(1, 'rgba(170, 174, 180, 0.9)');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 370, 512, 142);

  // ==========================================
  // 2. FLOOR SHADOWS
  // ==========================================
  ctx.save();
  ctx.filter = 'blur(12px)';
  
  // Box drop shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.beginPath();
  ctx.moveTo(220, 420);
  ctx.lineTo(410, 440);
  ctx.lineTo(465, 410);
  ctx.lineTo(290, 395);
  ctx.closePath();
  ctx.fill();

  // Bear drop shadow
  ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
  ctx.beginPath();
  ctx.ellipse(160, 442, 75, 16, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Contact Shadows (sharper)
  ctx.save();
  ctx.filter = 'blur(3px)';
  ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
  // Left foot
  ctx.beginPath();
  ctx.ellipse(132, 442, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  // Right foot
  ctx.beginPath();
  ctx.ellipse(188, 442, 24, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();


  // ==========================================
  // 3. PACKAGING BOX (Right Side)
  // ==========================================
  ctx.save();
  
  // Box Coordinates
  // Front face: (235, 95) to (410, 425) -> slightly angled
  const bx = 240, by = 90, bw = 170, bh = 345;
  const sideW = 48, skewY = -22, bottomSkew = 12;

  // --- Front Face ---
  const frontGrad = ctx.createLinearGradient(bx, by, bx + bw, by + bh);
  frontGrad.addColorStop(0, '#1e1e20');
  frontGrad.addColorStop(0.5, '#141416');
  frontGrad.addColorStop(1, '#0c0c0e');
  ctx.fillStyle = frontGrad;
  
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx + bw, by + bottomSkew);
  ctx.lineTo(bx + bw, by + bh + bottomSkew);
  ctx.lineTo(bx, by + bh);
  ctx.closePath();
  ctx.fill();

  // --- Right Side Face ---
  const sideGrad = ctx.createLinearGradient(bx + bw, by, bx + bw + sideW, by);
  sideGrad.addColorStop(0, '#2a2a2d');
  sideGrad.addColorStop(1, '#18181a');
  ctx.fillStyle = sideGrad;

  ctx.beginPath();
  ctx.moveTo(bx + bw, by + bottomSkew);
  ctx.lineTo(bx + bw + sideW, by + bottomSkew + skewY);
  ctx.lineTo(bx + bw + sideW, by + bh + bottomSkew + skewY);
  ctx.lineTo(bx + bw, by + bh + bottomSkew);
  ctx.closePath();
  ctx.fill();

  // --- Top Face ---
  const topGrad = ctx.createLinearGradient(bx, by + skewY, bx + bw, by + bottomSkew);
  topGrad.addColorStop(0, '#3a3a3e');
  topGrad.addColorStop(1, '#252528');
  ctx.fillStyle = topGrad;

  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx + sideW, by + skewY);
  ctx.lineTo(bx + bw + sideW, by + bottomSkew + skewY);
  ctx.lineTo(bx + bw, by + bottomSkew);
  ctx.closePath();
  ctx.fill();

  // Top flap seam line
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(bx + sideW * 0.5, by + skewY * 0.5);
  ctx.lineTo(bx + bw + sideW * 0.5, by + bottomSkew + skewY * 0.5);
  ctx.stroke();

  // Box Edge Highlights
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.15)';
  ctx.lineWidth = 1.5;
  // Front-right vertical edge
  ctx.beginPath();
  ctx.moveTo(bx + bw, by + bottomSkew);
  ctx.lineTo(bx + bw, by + bh + bottomSkew);
  ctx.stroke();
  // Front-top horizontal edge
  ctx.beginPath();
  ctx.moveTo(bx, by);
  ctx.lineTo(bx + bw, by + bottomSkew);
  ctx.stroke();

  // --- Box Graphics (Transform to match front face skew) ---
  ctx.save();
  const angle = Math.atan2(bottomSkew, bw);
  ctx.translate(bx + bw / 2, by + bh / 2 + bottomSkew / 2);
  ctx.transform(1, Math.tan(angle), 0, 1, 0, 0); // Vertical shear

  // Simple Outline of the Bear on Box
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.lineWidth = 1.8;
  ctx.lineJoin = 'round';
  ctx.lineCap = 'round';

  const oy = -35; // Offset Y for outline center
  const os = 0.78; // Scale of outline

  ctx.save();
  ctx.translate(0, oy);
  ctx.scale(os, os);

  // Ears outline
  ctx.beginPath();
  ctx.arc(-42, -135, 18, Math.PI * 0.65, Math.PI * 1.95);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(42, -135, 18, Math.PI * 1.05, Math.PI * 2.35);
  ctx.stroke();

  // Head outline
  roundRect(ctx, -46, -138, 92, 78, 22);
  ctx.stroke();

  // Snout outline (subtle)
  ctx.beginPath();
  ctx.ellipse(0, -82, 18, 13, 0, 0, Math.PI * 2);
  ctx.stroke();
  // Nose
  ctx.beginPath();
  ctx.ellipse(0, -87, 6, 4, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Torso outline
  ctx.beginPath();
  ctx.moveTo(-36, -56);
  ctx.lineTo(36, -56);
  ctx.lineTo(44, 30);
  ctx.lineTo(-44, 30);
  ctx.closePath();
  ctx.stroke();

  // Left Arm outline
  ctx.beginPath();
  ctx.moveTo(-38, -52);
  ctx.quadraticCurveTo(-58, -50, -62, -25);
  ctx.lineTo(-68, 28);
  ctx.quadraticCurveTo(-68, 40, -56, 40);
  ctx.lineTo(-46, 35);
  ctx.stroke();
  // Left Cuff/Hand
  ctx.beginPath();
  ctx.arc(-57, 38, 9, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Right Arm outline
  ctx.beginPath();
  ctx.moveTo(38, -52);
  ctx.quadraticCurveTo(58, -50, 62, -25);
  ctx.lineTo(68, 28);
  ctx.quadraticCurveTo(68, 40, 56, 40);
  ctx.lineTo(46, 35);
  ctx.stroke();
  // Right Cuff/Hand
  ctx.beginPath();
  ctx.arc(57, 38, 9, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Pelvis / Hips outline
  ctx.beginPath();
  ctx.moveTo(-42, 30);
  ctx.lineTo(-42, 55);
  ctx.lineTo(-8, 55);
  ctx.lineTo(-8, 42);
  ctx.lineTo(8, 42);
  ctx.lineTo(8, 55);
  ctx.lineTo(42, 55);
  ctx.lineTo(42, 30);
  ctx.stroke();

  // Left Leg outline
  ctx.beginPath();
  ctx.moveTo(-40, 55);
  ctx.lineTo(-42, 145);
  ctx.lineTo(-10, 145);
  ctx.lineTo(-10, 55);
  ctx.stroke();
  // Foot line
  ctx.beginPath();
  ctx.moveTo(-42, 130);
  ctx.lineTo(-10, 130);
  ctx.stroke();

  // Right Leg outline
  ctx.beginPath();
  ctx.moveTo(10, 55);
  ctx.lineTo(10, 145);
  ctx.lineTo(42, 145);
  ctx.lineTo(40, 55);
  ctx.stroke();
  // Foot line
  ctx.beginPath();
  ctx.moveTo(10, 130);
  ctx.lineTo(42, 130);
  ctx.stroke();

  ctx.restore(); // End outline scale

  // Box Text (Centered inside the torso of the outline & below)
  drawTypography(ctx, 0, -45, 0.85, '#ffffff', true);

  // Subtle glossy reflection on the box front
  const boxGloss = ctx.createLinearGradient(-bw/2, -bh/2, bw/2, bh/2);
  boxGloss.addColorStop(0, 'rgba(255,255,255,0.08)');
  boxGloss.addColorStop(0.3, 'rgba(255,255,255,0.02)');
  boxGloss.addColorStop(0.31, 'rgba(255,255,255,0)');
  ctx.fillStyle = boxGloss;
  ctx.fillRect(-bw/2, -bh/2, bw, bh);

  ctx.restore(); // End front face transform

  // Side Face Text (Vertical / Small)
  ctx.save();
  const sideAngle = Math.atan2(skewY, sideW);
  ctx.translate(bx + bw + sideW / 2, by + bh / 2 + bottomSkew + skewY / 2);
  ctx.transform(1, Math.tan(sideAngle), 0, 1, 0, 0);
  ctx.rotate(-Math.PI / 2);
  ctx.fillStyle = 'rgba(255,255,255,0.4)';
  ctx.font = 'bold 14px "Arial Black", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('BE@RBRICK 15th', 0, 4);
  ctx.restore();

  ctx.restore(); // End Box


  // ==========================================
  // 4. BLACK BE@RBRICK FIGURINE (Left Side)
  // ==========================================
  ctx.save();
  const fx = 160; // Figurine center X
  const fy = 440; // Figurine bottom Y (feet level)

  // Shadow cast by bear onto the box
  ctx.save();
  ctx.filter = 'blur(8px)';
  ctx.fillStyle = 'rgba(0,0,0,0.5)';
  ctx.beginPath();
  ctx.ellipse(245, 310, 15, 95, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Helper for glossy black plastic shader
  function createPlasticGrad(x, y, w, h, isRound = false) {
    const grad = ctx.createLinearGradient(x, y, x + w, y);
    grad.addColorStop(0, '#2c2d30');      // Left rim light
    grad.addColorStop(0.12, '#404247');   // Left main highlight
    grad.addColorStop(0.28, '#18181b');   // Mid-left base
    grad.addColorStop(0.65, '#0a0a0c');   // Core shadow
    grad.addColorStop(0.88, '#050507');   // Deepest shadow
    grad.addColorStop(1, '#252629');      // Right bounce light from box
    return grad;
  }

  // --- LEGS ---
  const legW = 46, legH = 112;
  const leftLegX = fx - 50, rightLegX = fx + 4;
  const legY = fy - legH;

  [leftLegX, rightLegX].forEach((lx, idx) => {
    // Main leg cylinder/block
    ctx.fillStyle = createPlasticGrad(lx, legY, legW, legH);
    roundRect(ctx, lx, legY, legW, legH, 6);
    ctx.fill();

    // Knee / Thigh subtle contour
    const legVertGrad = ctx.createLinearGradient(0, legY, 0, fy);
    legVertGrad.addColorStop(0, 'rgba(0,0,0,0.6)');
    legVertGrad.addColorStop(0.15, 'rgba(255,255,255,0.05)');
    legVertGrad.addColorStop(0.75, 'rgba(0,0,0,0)');
    legVertGrad.addColorStop(0.82, 'rgba(0,0,0,0.7)'); // Foot seam shadow
    legVertGrad.addColorStop(0.85, 'rgba(255,255,255,0.15)'); // Foot top highlight
    legVertGrad.addColorStop(1, 'rgba(0,0,0,0.4)');
    ctx.fillStyle = legVertGrad;
    roundRect(ctx, lx, legY, legW, legH, 6);
    ctx.fill();

    // Foot groove line
    ctx.strokeStyle = '#050505';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(lx + 1, fy - 20);
    ctx.quadraticCurveTo(lx + legW / 2, fy - 17, lx + legW - 1, fy - 20);
    ctx.stroke();

    // Vertical glossy specular highlight on leg
    ctx.fillStyle = 'rgba(255, 255, 255, 0.18)';
    ctx.filter = 'blur(1px)';
    ctx.fillRect(lx + 7, legY + 10, 5, legH - 35);
    ctx.fillRect(lx + 7, fy - 16, 6, 12); // Foot specular
    ctx.filter = 'none';
  });

  // --- PELVIS / HIPS ---
  const pelW = 98, pelH = 34;
  const pelX = fx - pelW / 2, pelY = legY - 22;

  ctx.fillStyle = createPlasticGrad(pelX, pelY, pelW, pelH);
  // T-shape pelvis
  ctx.beginPath();
  ctx.moveTo(pelX + 4, pelY);
  ctx.lineTo(pelX + pelW - 4, pelY);
  ctx.quadraticCurveTo(pelX + pelW, pelY, pelX + pelW, pelY + 6);
  ctx.lineTo(pelX + pelW - 2, pelY + 22);
  ctx.quadraticCurveTo(pelX + pelW - 25, pelY + 26, fx + 7, pelY + 22);
  ctx.lineTo(fx + 6, pelY + pelH);
  ctx.lineTo(fx - 6, pelY + pelH);
  ctx.lineTo(fx - 7, pelY + 22);
  ctx.quadraticCurveTo(pelX + 25, pelY + 26, pelX + 2, pelY + 22);
  ctx.lineTo(pelX, pelY + 6);
  ctx.quadraticCurveTo(pelX, pelY, pelX + 4, pelY);
  ctx.closePath();
  ctx.fill();

  // Waist seam shadow
  const pelShadow = ctx.createLinearGradient(0, pelY, 0, pelY + 12);
  pelShadow.addColorStop(0, 'rgba(0,0,0,0.8)');
  pelShadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = pelShadow;
  ctx.fillRect(pelX, pelY, pelW, 12);

  // Center crotch seam highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.1)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(fx - 6, pelY + 5);
  ctx.lineTo(fx - 6, pelY + pelH);
  ctx.stroke();


  // --- ARMS (Drawn behind torso edge slightly, or integrated) ---
  const armY = pelY - 94;
  const armH = 105;

  // Left Arm (Viewer's left)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fx - 42, armY + 4);
  ctx.quadraticCurveTo(fx - 68, armY + 6, fx - 72, armY + 30); // Shoulder curve
  ctx.lineTo(fx - 80, armY + armH - 12); // Outer arm
  ctx.quadraticCurveTo(fx - 80, armY + armH, fx - 68, armY + armH + 2);
  ctx.lineTo(fx - 54, armY + armH - 2);
  ctx.lineTo(fx - 46, armY + 35); // Inner arm
  ctx.closePath();
  
  const lArmGrad = ctx.createLinearGradient(fx - 80, armY, fx - 45, armY);
  lArmGrad.addColorStop(0, '#383a40');
  lArmGrad.addColorStop(0.25, '#555860'); // Strong highlight
  lArmGrad.addColorStop(0.6, '#151518');
  lArmGrad.addColorStop(1, '#050507');
  ctx.fillStyle = lArmGrad;
  ctx.fill();

  // Left Hand / Claw (C-shape)
  const lhX = fx - 67, lhY = armY + armH + 2;
  ctx.fillStyle = '#1a1b1e';
  ctx.beginPath();
  ctx.arc(lhX, lhY, 13, 0, Math.PI * 2);
  ctx.fill();
  // Inner claw cutout
  ctx.fillStyle = '#050507';
  ctx.beginPath();
  ctx.arc(lhX + 2, lhY + 3, 7, 0, Math.PI * 2);
  ctx.fill();
  // Wrist cuff line
  ctx.strokeStyle = '#08080a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fx - 79, armY + armH - 10);
  ctx.quadraticCurveTo(fx - 67, armY + armH - 6, fx - 54, armY + armH - 12);
  ctx.stroke();
  // Arm Specular
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.filter = 'blur(1px)';
  ctx.beginPath();
  ctx.moveTo(fx - 64, armY + 18);
  ctx.lineTo(fx - 72, armY + armH - 18);
  ctx.stroke();
  ctx.restore();

  // Right Arm (Viewer's right)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fx + 42, armY + 4);
  ctx.quadraticCurveTo(fx + 68, armY + 6, fx + 72, armY + 30);
  ctx.lineTo(fx + 80, armY + armH - 12);
  ctx.quadraticCurveTo(fx + 80, armY + armH, fx + 68, armY + armH + 2);
  ctx.lineTo(fx + 54, armY + armH - 2);
  ctx.lineTo(fx + 46, armY + 35);
  ctx.closePath();

  const rArmGrad = ctx.createLinearGradient(fx + 45, armY, fx + 80, armY);
  rArmGrad.addColorStop(0, '#050507');
  rArmGrad.addColorStop(0.5, '#121316');
  rArmGrad.addColorStop(0.85, '#282a2e'); // Rim light
  rArmGrad.addColorStop(1, '#101012');
  ctx.fillStyle = rArmGrad;
  ctx.fill();

  // Right Hand / Claw
  const rhX = fx + 67, rhY = armY + armH + 2;
  ctx.fillStyle = '#141518';
  ctx.beginPath();
  ctx.arc(rhX, rhY, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#040406';
  ctx.beginPath();
  ctx.arc(rhX - 2, rhY + 3, 7, 0, Math.PI * 2);
  ctx.fill();
  // Wrist cuff
  ctx.strokeStyle = '#050507';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fx + 54, armY + armH - 12);
  ctx.quadraticCurveTo(fx + 67, armY + armH - 6, fx + 79, armY + armH - 10);
  ctx.stroke();
  ctx.restore();


  // --- TORSO (Potbelly shape) ---
  const topW = 80, botW = 100, torsoH = 98;
  const torsoY = pelY - torsoH + 2;

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fx - topW / 2, torsoY);
  ctx.lineTo(fx + topW / 2, torsoY);
  // Right side curve (slight belly bulge)
  ctx.bezierCurveTo(fx + topW / 2 + 6, torsoY + torsoH * 0.4, fx + botW / 2 + 3, torsoY + torsoH * 0.85, fx + botW / 2, torsoY + torsoH);
  // Bottom curve (chest/belly overhang)
  ctx.quadraticCurveTo(fx, torsoY + torsoH + 4, fx - botW / 2, torsoY + torsoH);
  // Left side curve
  ctx.bezierCurveTo(fx - botW / 2 - 3, torsoY + torsoH * 0.85, fx - topW / 2 - 6, torsoY + torsoH * 0.4, fx - topW / 2, torsoY);
  ctx.closePath();

  // Base torso shading
  ctx.fillStyle = createPlasticGrad(fx - botW / 2, torsoY, botW, torsoH);
  ctx.fill();

  // 3D Belly Volume (Radial highlight & bottom shadow)
  const bellyGrad = ctx.createRadialGradient(fx - 18, torsoY + 45, 5, fx - 5, torsoY + 55, 65);
  bellyGrad.addColorStop(0, 'rgba(255, 255, 255, 0.16)');
  bellyGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
  bellyGrad.addColorStop(0.85, 'rgba(0, 0, 0, 0.2)');
  bellyGrad.addColorStop(1, 'rgba(0, 0, 0, 0.7)');
  ctx.fillStyle = bellyGrad;
  ctx.fill();

  // Neck seam shadow at top of torso
  const neckShadow = ctx.createLinearGradient(0, torsoY, 0, torsoY + 14);
  neckShadow.addColorStop(0, 'rgba(0,0,0,0.85)');
  neckShadow.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = neckShadow;
  ctx.fill();

  // Clip to torso for specular highlights and text
  ctx.clip();

  // Left chest glossy studio softbox reflection
  ctx.fillStyle = 'rgba(255, 255, 255, 0.22)';
  ctx.filter = 'blur(2px)';
  ctx.beginPath();
  ctx.moveTo(fx - 34, torsoY + 8);
  ctx.lineTo(fx - 22, torsoY + 8);
  ctx.quadraticCurveTo(fx - 26, torsoY + 55, fx - 32, torsoY + 88);
  ctx.lineTo(fx - 42, torsoY + 85);
  ctx.quadraticCurveTo(fx - 38, torsoY + 50, fx - 34, torsoY + 8);
  ctx.fill();
  ctx.filter = 'none';

  // --- TORSO TYPOGRAPHY ---
  drawTypography(ctx, fx, torsoY + 34, 0.76, '#f0f0f0', false);

  ctx.restore(); // End Torso


  // --- NECK ---
  ctx.fillStyle = '#08080a';
  ctx.fillRect(fx - 28, torsoY - 5, 56, 7);


  // --- HEAD & EARS ---
  const headW = 108, headH = 90;
  const headX = fx - headW / 2;
  const headY = torsoY - headH - 2;

  // Ears
  const earR = 23;
  const leftEarX = headX + 8, rightEarX = headX + headW - 8;
  const earY = headY + 6;

  [leftEarX, rightEarX].forEach((ex, i) => {
    ctx.save();
    ctx.beginPath();
    ctx.arc(ex, earY, earR, 0, Math.PI * 2);
    
    const earGrad = ctx.createRadialGradient(ex - 6, earY - 6, 2, ex, earY, earR);
    earGrad.addColorStop(0, '#50535b');
    earGrad.addColorStop(0.4, '#1c1d21');
    earGrad.addColorStop(0.85, '#08080a');
    earGrad.addColorStop(1, '#2a2c30'); // Rim
    ctx.fillStyle = earGrad;
    ctx.fill();

    // Inner ear concavity / shadow
    const inEarGrad = ctx.createLinearGradient(ex - 12, earY - 12, ex + 12, earY + 12);
    inEarGrad.addColorStop(0, '#040405');
    inEarGrad.addColorStop(0.7, '#18191c');
    inEarGrad.addColorStop(1, '#32343a');
    ctx.fillStyle = inEarGrad;
    ctx.beginPath();
    ctx.arc(ex + (i === 0 ? 2 : -2), earY + 2, earR * 0.58, 0, Math.PI * 2);
    ctx.fill();

    // Ear specular dot
    ctx.fillStyle = 'rgba(255,255,255,0.4)';
    ctx.filter = 'blur(1px)';
    ctx.beginPath();
    ctx.ellipse(ex - 8, earY - 12, 5, 2.5, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Main Head Block (Rounded Cylinder/Cube)
  ctx.save();
  roundRect(ctx, headX, headY, headW, headH, 26);
  ctx.fillStyle = createPlasticGrad(headX, headY, headW, headH);
  ctx.fill();
  ctx.clip();

  // Top & Bottom 3D curvature shading on head
  const headVertGrad = ctx.createLinearGradient(0, headY, 0, headY + headH);
  headVertGrad.addColorStop(0, 'rgba(255, 255, 255, 0.25)'); // Top crown catchlight
  headVertGrad.addColorStop(0.08, 'rgba(255, 255, 255, 0.05)');
  headVertGrad.addColorStop(0.75, 'rgba(0, 0, 0, 0)');
  headVertGrad.addColorStop(0.92, 'rgba(0, 0, 0, 0.6)');
  headVertGrad.addColorStop(1, 'rgba(0, 0, 0, 0.9)'); // Under-chin shadow
  ctx.fillStyle = headVertGrad;
  ctx.fillRect(headX, headY, headW, headH);

  // Large Studio Softbox Reflection on Left Forehead/Cheek
  const headGloss = ctx.createLinearGradient(headX + 10, headY + 5, headX + 38, headY + headH - 10);
  headGloss.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
  headGloss.addColorStop(0.5, 'rgba(255, 255, 255, 0.25)');
  headGloss.addColorStop(1, 'rgba(255, 255, 255, 0.0)');
  ctx.fillStyle = headGloss;
  ctx.filter = 'blur(2px)';
  ctx.beginPath();
  ctx.moveTo(headX + 18, headY + 6);
  ctx.quadraticCurveTo(headX + 32, headY + 5, headX + 36, headY + 14);
  ctx.lineTo(headX + 32, headY + headH - 14);
  ctx.quadraticCurveTo(headX + 20, headY + headH - 12, headX + 14, headY + headH - 20);
  ctx.quadraticCurveTo(headX + 10, headY + 40, headX + 18, headY + 6);
  ctx.fill();
  ctx.filter = 'none';

  // Secondary thin rim reflection on right side of head
  ctx.fillStyle = 'rgba(255, 255, 255, 0.12)';
  ctx.filter = 'blur(1px)';
  ctx.fillRect(headX + headW - 12, headY + 16, 4, headH - 32);
  ctx.filter = 'none';

  ctx.restore(); // End Head Clip

  // --- SNOUT / MUZZLE (3D Molded Relief) ---
  const snoutX = fx;
  const snoutY = headY + 58;
  const snoutW = 24, snoutH = 17;

  ctx.save();
  // Drop shadow under snout
  ctx.fillStyle = 'rgba(0, 0, 0, 0.75)';
  ctx.filter = 'blur(3px)';
  ctx.beginPath();
  ctx.ellipse(snoutX + 1, snoutY + 4, snoutW, snoutH, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.filter = 'none';

  // Snout volume
  const snoutGrad = ctx.createRadialGradient(snoutX - 8, snoutY - 6, 2, snoutX, snoutY, snoutW);
  snoutGrad.addColorStop(0, '#52555e');
  snoutGrad.addColorStop(0.35, '#24252a');
  snoutGrad.addColorStop(0.8, '#0c0c0e');
  snoutGrad.addColorStop(1, '#1a1b1f');
  ctx.fillStyle = snoutGrad;
  ctx.beginPath();
  ctx.ellipse(snoutX, snoutY, snoutW, snoutH, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle mouth/chin crease
  ctx.strokeStyle = 'rgba(0,0,0,0.8)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(snoutX, snoutY + 3, snoutW * 0.7, 0.25 * Math.PI, 0.75 * Math.PI);
  ctx.stroke();

  // Molded Nose
  const noseY = snoutY - 6;
  // Nose shadow
  ctx.fillStyle = '#040405';
  ctx.beginPath();
  ctx.ellipse(snoutX, noseY + 1.5, 8.5, 5.5, 0, 0, Math.PI * 2);
  ctx.fill();
  // Nose body
  const noseGrad = ctx.createLinearGradient(snoutX - 6, noseY - 5, snoutX + 6, noseY + 5);
  noseGrad.addColorStop(0, '#4a4d54');
  noseGrad.addColorStop(0.5, '#151619');
  noseGrad.addColorStop(1, '#050506');
  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  ctx.ellipse(snoutX, noseY, 8, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Sharp specular glint on tip of nose
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  ctx.beginPath();
  ctx.ellipse(snoutX - 3, noseY - 2, 3, 1.2, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Molded Eyes (Subtle glossy black indents/reliefs)
  const eyeY = headY + 38;
  const eyeOffsetX = 24;
  [-eyeOffsetX, eyeOffsetX].forEach((ox) => {
    const ex = fx + ox;
    // Eye socket groove
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(ex, eyeY, 6, 0, Math.PI * 2);
    ctx.stroke();

    // Eye surface
    const eyeGrad = ctx.createRadialGradient(ex - 2, eyeY - 2, 0.5, ex, eyeY, 6);
    eyeGrad.addColorStop(0, '#3a3c42');
    eyeGrad.addColorStop(0.5, '#121316');
    eyeGrad.addColorStop(1, '#060608');
    ctx.fillStyle = eyeGrad;
    ctx.beginPath();
    ctx.arc(ex, eyeY, 5.5, 0, Math.PI * 2);
    ctx.fill();

    // Tiny eye catchlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.arc(ex - 2, eyeY - 2, 1.2, 0, Math.PI * 2);
    ctx.fill();
  });

  ctx.restore(); // End Snout/Face
  ctx.restore(); // End Figurine

  // ==========================================
  // 5. POST-PROCESSING (Subtle Vignette & Grain)
  // ==========================================
  const vigGrad = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
  vigGrad.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
}