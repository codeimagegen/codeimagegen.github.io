async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawLimb(ctx, x1, y1, x2, y2, w1, w2, color1, color2, cx, cy) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len === 0) return;
    const nx = -dy / len;
    const ny = dx / len;

    ctx.beginPath();
    ctx.moveTo(x1 + nx * w1 / 2, y1 + ny * w1 / 2);
    if (cx !== undefined && cy !== undefined) {
      ctx.quadraticCurveTo(cx + nx * (w1 + w2) / 4, cy + ny * (w1 + w2) / 4, x2 + nx * w2 / 2, y2 + ny * w2 / 2);
    } else {
      ctx.lineTo(x2 + nx * w2 / 2, y2 + ny * w2 / 2);
    }
    ctx.arc(x2, y2, w2 / 2, Math.atan2(ny, nx), Math.atan2(-ny, -nx));
    if (cx !== undefined && cy !== undefined) {
      ctx.quadraticCurveTo(cx - nx * (w1 + w2) / 4, cy - ny * (w1 + w2) / 4, x1 - nx * w1 / 2, y1 - ny * w1 / 2);
    } else {
      ctx.lineTo(x1 - nx * w1 / 2, y1 - ny * w1 / 2);
    }
    ctx.arc(x1, y1, w1 / 2, Math.atan2(-ny, -nx), Math.atan2(ny, nx));
    ctx.closePath();

    // Cylindrical shading across the limb's width
    const mx = (x1 + x2) / 2;
    const my = (y1 + y2) / 2;
    const mw = Math.max(w1, w2) / 2;
    const grad = ctx.createLinearGradient(mx - nx * mw, my - ny * mw, mx + nx * mw, my + ny * mw);
    grad.addColorStop(0, color1);
    grad.addColorStop(0.3, color2);
    grad.addColorStop(1, color1);
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawShadow(ctx, x, y, rx, ry, angle, blur, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = `rgba(30, 15, 5, ${opacity})`;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- 1. BACKGROUND (ROOM / WALL) ---
  const wallGrad = ctx.createLinearGradient(0, 0, 512, 230);
  wallGrad.addColorStop(0, '#f7f4ef');
  wallGrad.addColorStop(0.5, '#eae4dc');
  wallGrad.addColorStop(1, '#d8d0c5');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 230);

  // Subtle wall texture/noise
  ctx.fillStyle = 'rgba(255,255,255,0.03)';
  for (let i = 0; i < 500; i++) {
    ctx.fillRect(Math.random() * 512, Math.random() * 230, 2, 2);
  }

  // Baseboard
  const baseGrad = ctx.createLinearGradient(0, 212, 0, 230);
  baseGrad.addColorStop(0, '#ffffff');
  baseGrad.addColorStop(0.15, '#f2eee9');
  baseGrad.addColorStop(0.9, '#e0dad1');
  baseGrad.addColorStop(1, '#b5aca0');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 212, 512, 18);

  // Baseboard molding lines
  ctx.strokeStyle = 'rgba(0,0,0,0.08)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, 216); ctx.lineTo(512, 216);
  ctx.stroke();

  // --- 2. HARDWOOD FLOOR ---
  const floorY = 230;
  const floorH = 512 - floorY;

  // Base wood gradient
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, 512);
  floorGrad.addColorStop(0, '#b87d4b');
  floorGrad.addColorStop(0.4, '#c88a55');
  floorGrad.addColorStop(1, '#9c6234');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, 512, floorH);

  // Perspective Planks & Wood Grain
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, floorY, 512, floorH);
  ctx.clip();

  const numRows = 16;
  let currentY = floorY;
  let rowSeed = 12345;
  function rand() {
    rowSeed = (rowSeed * 16807) % 2147483647;
    return (rowSeed - 1) / 2147483646;
  }

  for (let r = 0; r < numRows; r++) {
    const progress = r / numRows;
    const rowH = 6 + Math.pow(progress, 1.4) * 32;
    const nextY = currentY + rowH;

    // Alternating plank shades
    let curX = -rand() * 200;
    while (curX < 512) {
      const plankW = 120 + rand() * 180;
      
      // Individual plank color variation
      const shade = (rand() - 0.5) * 20;
      const rCol = Math.min(255, Math.max(0, 190 + shade));
      const gCol = Math.min(255, Math.max(0, 130 + shade * 0.8));
      const bCol = Math.min(255, Math.max(0, 75 + shade * 0.5));
      
      ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, 0.35)`;
      ctx.fillRect(curX, currentY, plankW, rowH);

      // Wood grain lines inside plank
      ctx.strokeStyle = `rgba(90, 45, 15, ${0.05 + rand() * 0.08})`;
      ctx.lineWidth = 1;
      for (let g = 0; g < 5; g++) {
        const gy = currentY + rand() * rowH;
        ctx.beginPath();
        ctx.moveTo(curX, gy);
        ctx.bezierCurveTo(
          curX + plankW * 0.3, gy + (rand() - 0.5) * 4,
          curX + plankW * 0.7, gy + (rand() - 0.5) * 4,
          curX + plankW, gy
        );
        ctx.stroke();
      }

      // Vertical seam (perspective angled towards vanishing point X=256, Y=100)
      const vpX = 256, vpY = 80;
      const topX = curX + plankW;
      const slope = (topX - vpX) / (currentY - vpY);
      const botX = topX + slope * rowH;

      ctx.strokeStyle = 'rgba(50, 25, 5, 0.4)';
      ctx.lineWidth = 1 + progress;
      ctx.beginPath();
      ctx.moveTo(topX, currentY);
      ctx.lineTo(botX, nextY);
      ctx.stroke();

      curX += plankW;
    }

    // Horizontal seam
    ctx.strokeStyle = 'rgba(40, 20, 5, 0.45)';
    ctx.lineWidth = 0.8 + progress * 1.2;
    ctx.beginPath();
    ctx.moveTo(0, nextY);
    ctx.lineTo(512, nextY);
    ctx.stroke();

    // Highlight above seam
    ctx.strokeStyle = 'rgba(255, 220, 180, 0.15)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, nextY - 1);
    ctx.lineTo(512, nextY - 1);
    ctx.stroke();

    currentY = nextY;
  }

  // Sunbeams / Window light reflection on floor & wall
  ctx.globalCompositeOperation = 'overlay';
  const sunGrad = ctx.createLinearGradient(0, 0, 400, 512);
  sunGrad.addColorStop(0, 'rgba(255, 250, 235, 0.45)');
  sunGrad.addColorStop(0.5, 'rgba(255, 245, 220, 0.2)');
  sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0.2)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  // Floor-wall ambient occlusion
  const aoGrad = ctx.createLinearGradient(0, floorY, 0, floorY + 15);
  aoGrad.addColorStop(0, 'rgba(30, 15, 5, 0.35)');
  aoGrad.addColorStop(1, 'rgba(30, 15, 5, 0)');
  ctx.fillStyle = aoGrad;
  ctx.fillRect(0, floorY, 512, 15);


  // --- 3. FLOOR SHADOWS (Cast by the person) ---
  // Main body shadow
  drawShadow(ctx, 210, 345, 70, 22, 0.05, 12, 0.45);
  // Left leg (bent sharply) shadow
  drawShadow(ctx, 260, 360, 55, 18, 0.2, 10, 0.4);
  // Right leg (extended) shadow
  drawShadow(ctx, 320, 385, 95, 16, 0.15, 12, 0.35);
  // Left arm shadow
  drawShadow(ctx, 130, 345, 35, 8, -0.1, 8, 0.35);
  // Right arm shadow
  drawShadow(ctx, 105, 365, 30, 10, -0.05, 6, 0.45);
  
  // Contact shadows (sharp, dark)
  drawShadow(ctx, 190, 342, 32, 8, 0, 3, 0.65); // Hips
  drawShadow(ctx, 88, 366, 16, 4, 0, 2, 0.7);   // Right hand
  drawShadow(ctx, 122, 342, 14, 3, 0, 2, 0.6);  // Left hand
  drawShadow(ctx, 290, 368, 20, 5, 0.05, 2, 0.65); // Left foot
  drawShadow(ctx, 412, 403, 16, 5, 0.2, 3, 0.65);  // Right heel

  // --- 4. THE PERSON ---
  // Color Palettes
  const skinDark = '#b87654';
  const skinMid = '#dc9975';
  const skinLight = '#f4bca0';
  
  const topDark = '#3a4a3f';  // Sage green athletic tank
  const topMid = '#586e5f';
  const topLight = '#7c9684';

  const pantsDark = '#1c2026'; // Charcoal leggings
  const pantsMid = '#2c323b';
  const pantsLight = '#434b57';
  
  const pantsBackDark = '#14171c'; // Slightly darker for the back leg (depth)
  const pantsBackMid = '#22272e';

  // --- 4A. LEFT ARM (Background Arm - Extended behind) ---
  // Shoulder (158, 225) -> Elbow (138, 285) -> Wrist (122, 336)
  drawLimb(ctx, 158, 225, 138, 285, 22, 17, skinDark, skinMid, 145, 255);
  drawLimb(ctx, 138, 285, 122, 336, 17, 12, skinDark, skinMid, 128, 310);

  // Left Hand (Palms outward, fingers outstretched forward/side)
  ctx.fillStyle = skinDark;
  ctx.beginPath();
  ctx.moveTo(116, 334);
  ctx.quadraticCurveTo(122, 343, 132, 342); // Palm base on floor
  ctx.lineTo(148, 339); // Index finger
  ctx.lineTo(147, 336);
  ctx.lineTo(134, 337);
  ctx.lineTo(150, 334); // Middle finger
  ctx.lineTo(149, 331);
  ctx.lineTo(132, 334);
  ctx.lineTo(144, 329); // Ring finger
  ctx.lineTo(142, 327);
  ctx.lineTo(126, 332);
  ctx.closePath();
  ctx.fill();

  // --- 4B. LEFT LEG (Background Leg - Folded at a more acute angle) ---
  // Hip (195, 325) -> Knee (270, 265) -> Ankle (282, 355)
  // Thigh
  drawLimb(ctx, 195, 325, 270, 265, 42, 28, pantsBackDark, pantsBackMid, 225, 285);
  // Calf (ending mid-shin for 7/8 leggings)
  drawLimb(ctx, 270, 265, 278, 328, 27, 17, pantsBackDark, pantsBackMid, 282, 295);
  // Lower Calf / Ankle (Skin)
  drawLimb(ctx, 277, 324, 282, 355, 16, 12, skinDark, skinMid);

  // Left Foot (Resting flat/angled on floor)
  ctx.fillStyle = skinMid;
  ctx.beginPath();
  ctx.moveTo(276, 352); // Back of heel
  ctx.quadraticCurveTo(274, 368, 284, 368); // Heel bottom
  ctx.lineTo(318, 369); // Sole to toes
  ctx.quadraticCurveTo(324, 368, 321, 362); // Toes tip
  ctx.quadraticCurveTo(302, 356, 287, 349); // Arch/instep
  ctx.closePath();
  ctx.fill();
  // Foot shading
  ctx.fillStyle = skinDark;
  ctx.beginPath();
  ctx.moveTo(276, 362);
  ctx.quadraticCurveTo(284, 368, 318, 369);
  ctx.lineTo(321, 365);
  ctx.lineTo(280, 360);
  ctx.fill();

  // --- 4C. TORSO ---
  // Seated, leaning slightly back on arms, chest open and arched upward
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(146, 220); // Back shoulder
  ctx.quadraticCurveTo(155, 275, 166, 328); // Back curve
  ctx.quadraticCurveTo(185, 348, 212, 335); // Hips / Bottom
  ctx.quadraticCurveTo(208, 295, 212, 272); // Stomach / Waist
  ctx.quadraticCurveTo(222, 245, 200, 220); // Chest (arched up)
  ctx.closePath();

  const torsoGrad = ctx.createLinearGradient(145, 230, 220, 280);
  torsoGrad.addColorStop(0, topDark);
  torsoGrad.addColorStop(0.5, topMid);
  torsoGrad.addColorStop(0.85, topLight);
  torsoGrad.addColorStop(1, topMid);
  ctx.fillStyle = torsoGrad;
  ctx.fill();

  // Subtle clothing folds on torso
  ctx.strokeStyle = 'rgba(30, 40, 32, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(165, 275); ctx.quadraticCurveTo(185, 285, 205, 275);
  ctx.moveTo(170, 298); ctx.quadraticCurveTo(190, 305, 208, 295);
  ctx.stroke();
  ctx.restore();

  // Neck & Chest (Skin)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(150, 224); // Back of neck base
  ctx.quadraticCurveTo(155, 202, 148, 185); // Nape of neck (tilted back)
  ctx.lineTo(175, 192); // Throat / under jaw
  ctx.quadraticCurveTo(182, 212, 200, 222); // Front of neck to chest
  ctx.quadraticCurveTo(180, 238, 150, 224); // Tank top neckline
  ctx.closePath();

  const neckGrad = ctx.createLinearGradient(148, 200, 195, 215);
  neckGrad.addColorStop(0, skinDark);
  neckGrad.addColorStop(0.6, skinMid);
  neckGrad.addColorStop(1, skinLight);
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Collarbone / Sternocleidomastoid muscle hint (concentration/tilted head)
  ctx.strokeStyle = 'rgba(160, 95, 65, 0.4)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(162, 195);
  ctx.quadraticCurveTo(170, 210, 178, 223);
  ctx.stroke();
  ctx.restore();

  // --- 4D. HEAD & FACE (Looking upwards towards ceiling, concentrated) ---
  ctx.save();
  // Translate to neck pivot and rotate backwards (-48 degrees) so face points up-right
  ctx.translate(162, 186);
  ctx.rotate(-0.82);

  // Hair at back of head / bun
  ctx.fillStyle = '#1f1612';
  // Messy bun
  ctx.beginPath();
  ctx.arc(-28, -8, 15, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(-34, -2, 10, 0, Math.PI * 2);
  ctx.fill();
  // Hair tie
  ctx.strokeStyle = '#7c9684';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(-16, -18); ctx.lineTo(-18, 2);
  ctx.stroke();

  // Head base shape & jaw/profile
  ctx.beginPath();
  ctx.moveTo(-12, 14); // Back of neck connection
  ctx.quadraticCurveTo(-24, 0, -20, -18); // Back of skull
  ctx.quadraticCurveTo(-10, -32, 12, -26); // Crown to Forehead
  ctx.quadraticCurveTo(16, -24, 15, -17); // Forehead curve (slightly furrowed)
  ctx.quadraticCurveTo(13, -14, 15, -12); // Brow ridge
  ctx.lineTo(24, -4); // Nose bridge
  ctx.quadraticCurveTo(26, -1, 22, 1); // Nose tip
  ctx.lineTo(17, 2); // Under nose
  ctx.quadraticCurveTo(20, 4, 18, 6); // Upper lip
  ctx.quadraticCurveTo(19, 8, 16, 10); // Lower lip
  ctx.quadraticCurveTo(14, 12, 15, 16); // Chin indentation
  ctx.quadraticCurveTo(15, 20, 9, 20); // Chin tip
  ctx.quadraticCurveTo(-2, 18, -8, 12); // Jawline
  ctx.closePath();

  const faceGrad = ctx.createLinearGradient(-20, 10, 22, -15);
  faceGrad.addColorStop(0, skinDark);
  faceGrad.addColorStop(0.5, skinMid);
  faceGrad.addColorStop(0.9, skinLight);
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Facial Features (Concentrated expression looking up)
  // Furrowed / focused eyebrow
  ctx.strokeStyle = '#2a1d17';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(6, -14);
  ctx.quadraticCurveTo(11, -15, 15, -13);
  ctx.stroke();

  // Eye (looking up towards ceiling)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(7, -9);
  ctx.quadraticCurveTo(11, -12, 14, -9);
  ctx.quadraticCurveTo(11, -7, 7, -9);
  ctx.fill();

  // Iris/Pupil (angled toward top/forehead)
  ctx.fillStyle = '#2b1e16';
  ctx.beginPath();
  ctx.arc(12, -10, 1.8, 0, Math.PI * 2);
  ctx.fill();

  // Upper Eyelashes / Lid crease
  ctx.strokeStyle = '#1f1612';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(6, -9);
  ctx.quadraticCurveTo(11, -12.5, 15, -9.5);
  ctx.stroke();

  // Subtle blush/contour on cheek
  ctx.fillStyle = 'rgba(185, 95, 75, 0.22)';
  ctx.beginPath();
  ctx.ellipse(6, 1, 6, 4, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Mouth line (closed, serene/focused)
  ctx.strokeStyle = '#8c4a32';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(12, 6);
  ctx.quadraticCurveTo(15, 6.5, 18, 6);
  ctx.stroke();

  // Hair cap (covering top/back of head)
  ctx.fillStyle = '#241a14';
  ctx.beginPath();
  ctx.moveTo(13, -24); // Hairline at forehead
  ctx.quadraticCurveTo(2, -18, -2, -6); // Swept back past temple to ear
  ctx.quadraticCurveTo(-8, 6, -14, 12); // Down to nape
  ctx.quadraticCurveTo(-24, 2, -22, -16); // Back of head
  ctx.quadraticCurveTo(-12, -32, 13, -24); // Top of head
  ctx.closePath();
  ctx.fill();

  // Hair highlights (strands swept into bun)
  ctx.strokeStyle = 'rgba(120, 90, 70, 0.4)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(8, -24); ctx.quadraticCurveTo(-5, -22, -18, -10);
  ctx.moveTo(2, -26); ctx.quadraticCurveTo(-10, -25, -20, -14);
  ctx.moveTo(4, -15); ctx.quadraticCurveTo(-6, -12, -16, -6);
  ctx.stroke();

  // Ear (uncovered by swept-back hair)
  ctx.fillStyle = skinMid;
  ctx.beginPath();
  ctx.ellipse(-3, 2, 3.5, 6, 0.25, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = skinDark;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(-3, 2, 2, -1, 2);
  ctx.stroke();

  ctx.restore();

  // --- 4E. RIGHT LEG (Foreground Leg - Extended out and slightly bent) ---
  // Hip (190, 326) -> Knee (300, 308) -> Ankle (405, 385)
  // Thigh
  drawLimb(ctx, 190, 326, 300, 308, 48, 30, pantsDark, pantsLight, 245, 306);
  
  // Hip/Glute rounding to blend seamlessly with torso
  ctx.fillStyle = pantsMid;
  ctx.beginPath();
  ctx.moveTo(166, 322);
  ctx.quadraticCurveTo(162, 348, 200, 348);
  ctx.lineTo(235, 336);
  ctx.quadraticCurveTo(210, 315, 166, 322);
  ctx.fill();

  // Calf (7/8 leggings ending before ankle)
  drawLimb(ctx, 300, 308, 375, 363, 29, 17, pantsDark, pantsLight, 335, 340);

  // Knee highlight & fabric creases
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(300, 302, 12, -0.8, 0.5);
  ctx.stroke();

  // Lower Calf / Ankle (Skin)
  drawLimb(ctx, 372, 360, 405, 385, 16, 12, skinDark, skinLight);

  // Right Foot (Relaxed, heel on floor, toes angled up/out)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(400, 382); // Ankle back
  ctx.quadraticCurveTo(398, 403, 412, 403); // Heel resting on floor
  ctx.quadraticCurveTo(428, 395, 444, 382); // Sole arch
  ctx.quadraticCurveTo(450, 374, 443, 368); // Toes
  ctx.quadraticCurveTo(425, 376, 408, 376); // Top of foot (instep)
  ctx.closePath();

  const footGrad = ctx.createLinearGradient(405, 403, 435, 370);
  footGrad.addColorStop(0, skinDark);
  footGrad.addColorStop(0.5, skinMid);
  footGrad.addColorStop(1, skinLight);
  ctx.fillStyle = footGrad;
  ctx.fill();

  // Ankle bone & tendon detail
  ctx.strokeStyle = 'rgba(160, 95, 65, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(406, 385, 3, 0, Math.PI);
  ctx.stroke();
  ctx.restore();

  // Tank top hem overlapping the waist/leggings
  ctx.fillStyle = topMid;
  ctx.beginPath();
  ctx.moveTo(165, 324);
  ctx.quadraticCurveTo(190, 332, 213, 318);
  ctx.lineTo(212, 308);
  ctx.quadraticCurveTo(190, 322, 165, 315);
  ctx.closePath();
  ctx.fill();

  // --- 4F. RIGHT ARM (Foreground Arm - Extended behind, palm outward, fingers outstretched) ---
  // Shoulder (166, 232) -> Elbow (130, 298) -> Wrist (95, 355)
  
  // Deltoid / Shoulder cap blending
  ctx.fillStyle = skinLight;
  ctx.beginPath();
  ctx.arc(166, 232, 13, 0, Math.PI * 2);
  ctx.fill();

  // Tank top strap on shoulder
  ctx.strokeStyle = topLight;
  ctx.lineWidth = 8;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(152, 222);
  ctx.quadraticCurveTo(168, 218, 184, 228);
  ctx.stroke();

  // Upper Arm
  drawLimb(ctx, 166, 232, 130, 298, 24, 18, skinDark, skinLight, 144, 266);
  // Forearm
  drawLimb(ctx, 130, 298, 95, 355, 18, 13, skinDark, skinLight, 110, 328);

  // Right Hand (Touching floor for support, fingers outstretched, palm turned outward)
  ctx.save();
  ctx.fillStyle = skinMid;
  ctx.beginPath();
  ctx.moveTo(90, 352); // Back of wrist
  ctx.quadraticCurveTo(85, 362, 72, 364); // Outstretched pinky/ring finger to the left
  ctx.quadraticCurveTo(70, 366, 75, 367);
  ctx.lineTo(90, 365);
  ctx.lineTo(66, 367); // Outstretched middle finger
  ctx.quadraticCurveTo(64, 369, 70, 370);
  ctx.lineTo(92, 367);
  ctx.lineTo(75, 371); // Outstretched index finger
  ctx.quadraticCurveTo(78, 373, 85, 371);
  ctx.quadraticCurveTo(96, 368, 102, 365); // Palm base touching floor
  ctx.lineTo(114, 367); // Thumb outstretched forward/outward
  ctx.quadraticCurveTo(118, 366, 114, 363);
  ctx.quadraticCurveTo(104, 360, 101, 353); // Inner wrist
  ctx.closePath();
  ctx.fill();

  // Hand highlight & tendon details
  ctx.strokeStyle = skinLight;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(95, 356); ctx.lineTo(78, 365);
  ctx.moveTo(98, 358); ctx.lineTo(84, 368);
  ctx.stroke();
  ctx.restore();

  // --- 5. ATMOSPHERIC LIGHTING & POST-PROCESSING ---
  // Soft warm light glow from top-right (ceiling / high window) matching their upward gaze
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const lightRay = ctx.createRadialGradient(380, -40, 20, 280, 150, 480);
  lightRay.addColorStop(0, 'rgba(255, 248, 225, 0.35)');
  lightRay.addColorStop(0.4, 'rgba(255, 240, 200, 0.12)');
  lightRay.addColorStop(1, 'rgba(255, 240, 200, 0)');
  ctx.fillStyle = lightRay;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();

  // Subtle rim light on face, chest, and foreground knee
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 250, 235, 0.45)';
  ctx.lineWidth = 1.5;
  ctx.filter = 'blur(0.5px)';
  
  // Knee/Thigh rim light
  ctx.beginPath();
  ctx.moveTo(215, 304);
  ctx.quadraticCurveTo(255, 294, 302, 294);
  ctx.stroke();

  // Chest/Throat rim light
  ctx.beginPath();
  ctx.moveTo(175, 192);
  ctx.quadraticCurveTo(184, 210, 202, 224);
  ctx.stroke();
  ctx.restore();

  // Gentle vignette to ground the indoor space
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20, 12, 5, 0.22)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}