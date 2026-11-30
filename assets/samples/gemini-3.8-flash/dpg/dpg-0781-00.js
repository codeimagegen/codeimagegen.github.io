async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper random with seed
  let s = 12345;
  function rand() {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  }

  // 1. ARCHITECTURAL BACKGROUND (Wall & Baseboard)
  const wallH = 175;
  
  // Wall gradient (soft sunlight from upper-left window)
  const wallGrad = ctx.createLinearGradient(0, 0, 512, wallH);
  wallGrad.addColorStop(0, '#ece6dd');
  wallGrad.addColorStop(0.35, '#e5ded3');
  wallGrad.addColorStop(0.7, '#d6ccc0');
  wallGrad.addColorStop(1, '#c8beb1');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, wallH);

  // Sunlight diagonal wash on wall
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(260, 0);
  ctx.lineTo(140, wallH);
  ctx.lineTo(0, wallH);
  ctx.closePath();
  const sunWash = ctx.createLinearGradient(0, 0, 200, wallH);
  sunWash.addColorStop(0, 'rgba(255, 252, 240, 0.45)');
  sunWash.addColorStop(1, 'rgba(255, 245, 225, 0.08)');
  ctx.fillStyle = sunWash;
  ctx.fill();
  ctx.restore();

  // Subtle wall texture / plaster noise
  ctx.save();
  ctx.fillStyle = 'rgba(120, 100, 80, 0.025)';
  for (let i = 0; i < 4000; i++) {
    const rx = rand() * 512;
    const ry = rand() * wallH;
    ctx.fillRect(rx, ry, 1 + rand() * 2, 1 + rand());
  }
  ctx.restore();

  // Baseboard
  const baseH = 14;
  const baseGrad = ctx.createLinearGradient(0, wallH - baseH, 0, wallH);
  baseGrad.addColorStop(0, '#f5f2eb');
  baseGrad.addColorStop(0.3, '#ded7ca');
  baseGrad.addColorStop(0.9, '#c0b7a8');
  baseGrad.addColorStop(1, '#8e8475');
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, wallH - baseH, 512, baseH);

  ctx.fillStyle = '#4a4338';
  ctx.fillRect(0, wallH - 1.5, 512, 2);

  // 2. HARDWOOD FLOOR WITH PERSPECTIVE & GRAIN
  const floorY = wallH;
  const vpX = 256;
  const vpY = 80;

  // Background floor base tone
  const floorGrad = ctx.createLinearGradient(0, floorY, 0, 512);
  floorGrad.addColorStop(0, '#b88556');
  floorGrad.addColorStop(0.3, '#9d6739');
  floorGrad.addColorStop(0.7, '#844f24');
  floorGrad.addColorStop(1, '#663914');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, floorY, 512, 512 - floorY);

  // Planks perspective lines
  const numPlanks = 26;
  const plankXs = [];
  for (let i = -6; i <= numPlanks + 6; i++) {
    const bottomX = (i / numPlanks) * 750 - 120;
    plankXs.push(bottomX);
  }

  // Draw each plank with realistic tone variation
  for (let i = 0; i < plankXs.length - 1; i++) {
    const bX1 = plankXs[i];
    const bX2 = plankXs[i + 1];
    
    // Top intersection at floorY
    const tX1 = vpX + (bX1 - vpX) * ((floorY - vpY) / (512 - vpY));
    const tX2 = vpX + (bX2 - vpX) * ((floorY - vpY) / (512 - vpY));

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(tX1, floorY);
    ctx.lineTo(tX2, floorY);
    ctx.lineTo(bX2, 512);
    ctx.lineTo(bX1, 512);
    ctx.closePath();
    ctx.clip();

    // Wood tone variation per plank
    const rVar = (rand() - 0.5) * 35;
    const gVar = (rand() - 0.5) * 25;
    const bVar = (rand() - 0.5) * 20;
    const plankColor = `rgb(${160 + rVar}, ${110 + gVar}, ${70 + bVar})`;
    ctx.fillStyle = plankColor;
    ctx.fill();

    // Subtle grain lines
    ctx.strokeStyle = 'rgba(70, 35, 12, 0.12)';
    ctx.lineWidth = 1;
    const nGrain = 5 + Math.floor(rand() * 5);
    for (let g = 0; g < nGrain; g++) {
      const f = (g + rand() * 0.5) / nGrain;
      const gBX = bX1 + (bX2 - bX1) * f;
      const gTX = tX1 + (tX2 - tX1) * f;
      ctx.beginPath();
      ctx.moveTo(gTX, floorY);
      ctx.lineTo(gBX, 512);
      ctx.stroke();
    }

    // Horizontal plank joints along length
    const nJoints = 3;
    for (let j = 0; j < nJoints; j++) {
      const jy = floorY + 60 + j * 105 + (rand() - 0.5) * 40;
      if (jy < 512) {
        ctx.strokeStyle = 'rgba(40, 20, 5, 0.4)';
        ctx.lineWidth = 1.2;
        const jx1 = tX1 + (bX1 - tX1) * ((jy - floorY) / (512 - floorY));
        const jx2 = tX2 + (bX2 - tX2) * ((jy - floorY) / (512 - floorY));
        ctx.beginPath();
        ctx.moveTo(jx1, jy);
        ctx.lineTo(jx2, jy);
        ctx.stroke();
      }
    }

    // Plank seam / groove
    ctx.strokeStyle = 'rgba(35, 18, 6, 0.55)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(tX1, floorY);
    ctx.lineTo(bX1, 512);
    ctx.stroke();

    // Plank highlight edge
    ctx.strokeStyle = 'rgba(255, 235, 200, 0.15)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(tX1 + 1, floorY);
    ctx.lineTo(bX1 + 1, 512);
    ctx.stroke();

    ctx.restore();
  }

  // Soft satin sheen / window light reflection on floor
  const floorSheen = ctx.createRadialGradient(210, 300, 20, 240, 340, 260);
  floorSheen.addColorStop(0, 'rgba(255, 240, 215, 0.35)');
  floorSheen.addColorStop(0.5, 'rgba(255, 225, 190, 0.15)');
  floorSheen.addColorStop(1, 'rgba(0, 0, 0, 0.15)');
  ctx.fillStyle = floorSheen;
  ctx.fillRect(0, floorY, 512, 512 - floorY);

  // 3. CAST SHADOWS UNDER THE FIGURE
  // Contact shadows on floor
  function drawShadowBlob(cx, cy, rx, ry, alpha, blur = 10) {
    ctx.save();
    ctx.filter = `blur(${blur}px)`;
    ctx.fillStyle = `rgba(32, 18, 10, ${alpha})`;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Main body shadow
  drawShadowBlob(235, 410, 85, 30, 0.45, 14);
  drawShadowBlob(225, 415, 60, 20, 0.6, 6);
  // Legs shadow extending rightward
  drawShadowBlob(320, 425, 110, 25, 0.4, 12);
  drawShadowBlob(335, 428, 90, 16, 0.5, 6);
  // Left hand shadow
  drawShadowBlob(128, 385, 22, 10, 0.55, 4);
  // Right hand shadow
  drawShadowBlob(162, 400, 22, 10, 0.6, 4);
  // Feet shadows
  drawShadowBlob(415, 435, 35, 12, 0.45, 6);
  drawShadowBlob(325, 442, 30, 12, 0.5, 6);

  // Soft floor reflection of leaning torso
  ctx.save();
  ctx.filter = 'blur(12px)';
  ctx.fillStyle = 'rgba(75, 45, 30, 0.22)';
  ctx.beginPath();
  ctx.ellipse(205, 420, 45, 25, -0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. DRAWING THE SEATED PERSON
  // Figure geometry & palette
  // Clothing: Soft off-white linen sleeveless/short-sleeve top; warm muted sage/slate loose joggers.
  // Skin: Warm natural skin with soft highlights and dimensional shading.

  // --- REAR ARMS (supporting torso) ---
  // Far Left Arm (furthest back)
  ctx.save();
  // Shoulder to hand: (195, 275) -> Elbow (155, 325) -> Wrist (130, 380)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Left arm shadow / underlayer
  ctx.strokeStyle = '#8d604b';
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(202, 278);
  ctx.quadraticCurveTo(162, 320, 134, 380);
  ctx.stroke();

  // Left arm main tone
  const leftArmGrad = ctx.createLinearGradient(200, 270, 130, 380);
  leftArmGrad.addColorStop(0, '#be8f75');
  leftArmGrad.addColorStop(0.5, '#af7e65');
  leftArmGrad.addColorStop(1, '#9f6f58');
  ctx.strokeStyle = leftArmGrad;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(202, 278);
  ctx.quadraticCurveTo(162, 320, 134, 380);
  ctx.stroke();

  // Left Arm Highlight (upper rim)
  ctx.strokeStyle = 'rgba(235, 195, 175, 0.45)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(204, 274);
  ctx.quadraticCurveTo(164, 316, 136, 376);
  ctx.stroke();

  // Far Left Hand on floor, fingers outstretched, palm facing outward/back
  ctx.fillStyle = '#b5836c';
  ctx.beginPath();
  ctx.ellipse(132, 382, 9, 6, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Outstretched fingers left hand
  ctx.strokeStyle = '#a87560';
  ctx.lineWidth = 3.2;
  const leftFingers = [
    { tx: 114, ty: 384 },
    { tx: 116, ty: 389 },
    { tx: 122, ty: 393 },
    { tx: 130, ty: 395 }
  ];
  leftFingers.forEach(pt => {
    ctx.beginPath();
    ctx.moveTo(132, 382);
    ctx.lineTo(pt.tx, pt.ty);
    ctx.stroke();
  });
  ctx.restore();

  // --- TORSO & LEGS UNDERLAY ---
  // Hips / Pelvis on floor around (220, 400)
  // Left Leg (folded at more acute angle than right)
  // Left hip (225, 395) -> knee angled outward/bent acutely at (285, 370) -> foot drawn back towards groin/knee at (265, 430)
  ctx.save();
  // Left leg (pant)
  ctx.fillStyle = '#4f5855';
  ctx.beginPath();
  ctx.moveTo(215, 385);
  ctx.quadraticCurveTo(255, 355, 290, 372); // upper thigh to knee
  ctx.quadraticCurveTo(305, 385, 285, 410); // outer knee curve
  ctx.quadraticCurveTo(270, 438, 250, 430); // shin/ankle
  ctx.quadraticCurveTo(230, 420, 215, 395); // inner tuck
  ctx.closePath();
  ctx.fill();

  // Left leg fold shading & highlights
  const leftLegGrad = ctx.createLinearGradient(230, 360, 290, 420);
  leftLegGrad.addColorStop(0, 'rgba(115, 128, 124, 0.8)');
  leftLegGrad.addColorStop(0.5, 'rgba(68, 77, 74, 0.9)');
  leftLegGrad.addColorStop(1, 'rgba(40, 46, 44, 0.95)');
  ctx.fillStyle = leftLegGrad;
  ctx.fill();
  ctx.restore();

  // Right Leg (extended out and slightly bent at knee)
  // Hip (235, 395) -> Thigh forward-right to knee at (345, 392) -> Lower leg/shin extended out to foot at (430, 422)
  ctx.save();
  ctx.beginPath();
  // Top contour
  ctx.moveTo(230, 375);
  ctx.quadraticCurveTo(290, 370, 342, 382); // thigh top to knee
  ctx.quadraticCurveTo(385, 395, 432, 418); // knee to ankle top
  ctx.quadraticCurveTo(445, 428, 438, 435); // heel/sole
  ctx.quadraticCurveTo(390, 436, 345, 420); // calf undercurve
  ctx.quadraticCurveTo(285, 422, 230, 418); // underside thigh
  ctx.closePath();
  
  const rightLegGrad = ctx.createLinearGradient(250, 365, 390, 440);
  rightLegGrad.addColorStop(0, '#5f6965');
  rightLegGrad.addColorStop(0.4, '#48524f');
  rightLegGrad.addColorStop(0.8, '#3b4341');
  rightLegGrad.addColorStop(1, '#2c3331');
  ctx.fillStyle = rightLegGrad;
  ctx.fill();

  // Cloth folds along right leg
  ctx.strokeStyle = 'rgba(25, 30, 28, 0.4)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  // Knee tension folds
  ctx.moveTo(330, 384);
  ctx.quadraticCurveTo(342, 395, 335, 414);
  ctx.moveTo(345, 388);
  ctx.quadraticCurveTo(356, 400, 350, 416);
  // Thigh crease
  ctx.moveTo(270, 378);
  ctx.quadraticCurveTo(295, 390, 310, 388);
  // Calf crease
  ctx.moveTo(375, 402);
  ctx.quadraticCurveTo(400, 415, 420, 420);
  ctx.stroke();

  // Light rim on top of right leg
  ctx.strokeStyle = 'rgba(150, 165, 160, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(250, 374);
  ctx.quadraticCurveTo(300, 371, 342, 383);
  ctx.quadraticCurveTo(385, 396, 430, 418);
  ctx.stroke();
  ctx.restore();

  // Bare Feet
  // Right foot extended at (432, 420)
  ctx.save();
  ctx.fillStyle = '#caa089';
  ctx.beginPath();
  ctx.moveTo(430, 418);
  ctx.quadraticCurveTo(452, 422, 460, 425); // instep to toes
  ctx.quadraticCurveTo(462, 432, 452, 434); // ball/toes
  ctx.quadraticCurveTo(438, 436, 432, 432); // heel
  ctx.closePath();
  ctx.fill();
  // Right toes highlight & shadow
  ctx.strokeStyle = 'rgba(120, 80, 60, 0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(456, 424);
  ctx.lineTo(456, 432);
  ctx.moveTo(451, 425);
  ctx.lineTo(451, 433);
  ctx.stroke();

  // Left foot visible near right knee/thigh (270, 425)
  ctx.fillStyle = '#b38670';
  ctx.beginPath();
  ctx.ellipse(272, 428, 14, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- TORSO (leaning back, chest open & lifted) ---
  ctx.save();
  // Torso runs from pelvis (220, 390) back up to shoulders (185, 275)
  // Chest pushed upward, ribs expanded
  ctx.beginPath();
  ctx.moveTo(178, 278); // rear shoulder
  ctx.quadraticCurveTo(195, 320, 215, 385); // spine / back curve (leaning back ~30 deg)
  ctx.lineTo(245, 385); // waist / pelvis base
  ctx.quadraticCurveTo(248, 330, 235, 290); // front chest/sternum lifted high
  ctx.quadraticCurveTo(225, 270, 188, 272); // chest top/collarbone line to rear shoulder
  ctx.closePath();

  // Linen shirt gradient
  const shirtGrad = ctx.createLinearGradient(180, 270, 240, 370);
  shirtGrad.addColorStop(0, '#f2ede4');
  shirtGrad.addColorStop(0.35, '#e4dcce');
  shirtGrad.addColorStop(0.7, '#cec4b3');
  shirtGrad.addColorStop(1, '#a89c89');
  ctx.fillStyle = shirtGrad;
  ctx.fill();

  // Shirt fabric folds and tension lines (stretched across chest, rippling to hips)
  ctx.strokeStyle = 'rgba(120, 105, 90, 0.35)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  // Tension from chest to support arms
  ctx.moveTo(225, 286);
  ctx.quadraticCurveTo(205, 305, 185, 315);
  ctx.moveTo(230, 308);
  ctx.quadraticCurveTo(215, 325, 192, 342);
  ctx.moveTo(238, 335);
  ctx.quadraticCurveTo(225, 352, 208, 368);
  // Ribs / chest lift contour
  ctx.moveTo(215, 280);
  ctx.quadraticCurveTo(228, 298, 230, 318);
  ctx.stroke();

  // Bright highlight on expanded chest from upward light
  ctx.strokeStyle = 'rgba(255, 255, 250, 0.65)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(210, 275);
  ctx.quadraticCurveTo(228, 285, 233, 305);
  ctx.stroke();
  ctx.restore();

  // --- NEAR RIGHT ARM (extended behind, supporting weight, fingers outstretched) ---
  ctx.save();
  // Near shoulder (212, 276) -> Arm extending back down to floor at (168, 395)
  // Arm shadow edge
  ctx.strokeStyle = '#7c4d36';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(210, 278);
  ctx.quadraticCurveTo(185, 335, 166, 395);
  ctx.stroke();

  // Near arm flesh tone
  const rightArmGrad = ctx.createLinearGradient(212, 275, 160, 395);
  rightArmGrad.addColorStop(0, '#d9ab90');
  rightArmGrad.addColorStop(0.4, '#c8987d');
  rightArmGrad.addColorStop(0.8, '#b28067');
  rightArmGrad.addColorStop(1, '#9e6e55');
  ctx.strokeStyle = rightArmGrad;
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(210, 278);
  ctx.quadraticCurveTo(185, 335, 166, 395);
  ctx.stroke();

  // Top highlight on arm / triceps tension
  ctx.strokeStyle = 'rgba(255, 228, 210, 0.6)';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(212, 275);
  ctx.quadraticCurveTo(188, 330, 170, 390);
  ctx.stroke();

  // Near Right Hand - palm turned outward, fingers outstretched on the floor
  // Wrist at (166, 395)
  ctx.fillStyle = '#caa087';
  ctx.beginPath();
  ctx.ellipse(165, 398, 10, 6, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Outstretched fingers splayed onto the floor for firm support
  ctx.strokeStyle = '#ba8d74';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  const rightFingers = [
    { x1: 164, y1: 398, x2: 148, y2: 395 }, // Thumb pointing back-left
    { x1: 164, y1: 399, x2: 146, y2: 403 }, // Index finger
    { x1: 165, y1: 400, x2: 149, y2: 410 }, // Middle finger
    { x1: 167, y1: 401, x2: 156, y2: 416 }, // Ring finger
    { x1: 169, y1: 401, x2: 165, y2: 418 }  // Pinky finger
  ];
  rightFingers.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(f.x1, f.y1);
    ctx.lineTo(f.x2, f.y2);
    ctx.stroke();
    // Finger pad highlights
    ctx.fillStyle = 'rgba(255, 235, 220, 0.4)';
    ctx.beginPath();
    ctx.arc(f.x2, f.y2, 1.8, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // --- NECK & HEAD (tilted upwards toward ceiling, look of concentration) ---
  ctx.save();
  // Neck extending from shoulders (190, 272) to jaw/head tilted back
  // Throat line curves back and up to chin pointing up-right: (220, 215)
  ctx.beginPath();
  ctx.moveTo(182, 272); // back of neck/nape
  ctx.quadraticCurveTo(186, 245, 190, 228); // neck back
  ctx.lineTo(198, 205); // back of skull
  ctx.quadraticCurveTo(215, 185, 228, 195); // cranium / top of head
  ctx.quadraticCurveTo(238, 205, 235, 222); // brow / forehead
  ctx.lineTo(238, 226); // nose tip pointing upward
  ctx.lineTo(232, 230); // nostril/upper lip
  ctx.lineTo(234, 234); // lower lip
  ctx.quadraticCurveTo(232, 240, 228, 243); // chin pointing up/forward
  ctx.quadraticCurveTo(222, 252, 212, 270); // throat line / sternocleidomastoid
  ctx.closePath();

  const faceGrad = ctx.createLinearGradient(190, 200, 235, 260);
  faceGrad.addColorStop(0, '#caa28b');
  faceGrad.addColorStop(0.4, '#dab098');
  faceGrad.addColorStop(0.85, '#bf8f75');
  faceGrad.addColorStop(1, '#9c6f58');
  ctx.fillStyle = faceGrad;
  ctx.fill();

  // Neck muscle tension (sternocleidomastoid taut from tilted head)
  ctx.strokeStyle = 'rgba(135, 85, 60, 0.45)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(226, 242); // under chin
  ctx.quadraticCurveTo(216, 255, 206, 274); // collarbone hollow
  ctx.stroke();

  // Throat highlight from ceiling/window light
  ctx.strokeStyle = 'rgba(255, 238, 222, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(227, 240);
  ctx.quadraticCurveTo(220, 254, 212, 270);
  ctx.stroke();

  // Facial features: gaze directed upwards, concentration
  // Jawline definition
  ctx.strokeStyle = 'rgba(100, 60, 42, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(228, 243);
  ctx.lineTo(204, 236);
  ctx.stroke();

  // Eye socket & concentrated gaze looking up towards ceiling
  // Eye contour
  ctx.fillStyle = '#6b4330';
  ctx.beginPath();
  ctx.ellipse(227, 222, 3.5, 2.2, -0.5, 0, Math.PI * 2);
  ctx.fill();
  // Sclera / eye white
  ctx.fillStyle = '#f0eae1';
  ctx.beginPath();
  ctx.ellipse(227, 221.8, 2.8, 1.4, -0.5, 0, Math.PI * 2);
  ctx.fill();
  // Iris/pupil turned UPWARD towards ceiling
  ctx.fillStyle = '#3a261c';
  ctx.beginPath();
  ctx.arc(227.5, 221, 1.3, 0, Math.PI * 2);
  ctx.fill();
  // Eye highlight
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(228, 220.6, 0.6, 0, Math.PI * 2);
  ctx.fill();

  // Concentrated brow (slight furrow / focus)
  ctx.strokeStyle = '#5a3826';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(234, 219);
  ctx.quadraticCurveTo(228, 217, 222, 220);
  ctx.stroke();

  // Nose bridge & upward nostril
  ctx.fillStyle = 'rgba(110, 60, 40, 0.5)';
  ctx.beginPath();
  ctx.arc(233, 228, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Lips (closed firmly in concentration/deep breath)
  ctx.strokeStyle = '#9c5a4c';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(232, 233);
  ctx.lineTo(228, 235);
  ctx.stroke();

  // Ear detail
  ctx.fillStyle = '#c79680';
  ctx.beginPath();
  ctx.ellipse(204, 232, 4.5, 7, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#8d5d47';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.arc(204, 231, 3, -1, 1.5);
  ctx.stroke();

  // Hair (dark brown natural texture, falling naturally back with head tilt)
  const hairGrad = ctx.createLinearGradient(190, 185, 230, 230);
  hairGrad.addColorStop(0, '#38251b');
  hairGrad.addColorStop(0.5, '#281a13');
  hairGrad.addColorStop(1, '#1b110c');
  ctx.fillStyle = hairGrad;

  ctx.beginPath();
  ctx.moveTo(195, 240); // nape hairline
  ctx.quadraticCurveTo(190, 215, 196, 202);
  ctx.quadraticCurveTo(212, 182, 228, 192); // crown
  ctx.quadraticCurveTo(234, 200, 231, 212); // temple hairline
  ctx.quadraticCurveTo(220, 208, 210, 215); // hairline sweep
  ctx.quadraticCurveTo(202, 224, 198, 240);
  ctx.closePath();
  ctx.fill();

  // Individual hair strands / soft texture
  ctx.strokeStyle = 'rgba(95, 68, 52, 0.6)';
  ctx.lineWidth = 1.2;
  for (let h = 0; h < 14; h++) {
    const ox = rand() * 20;
    const oy = rand() * 15;
    ctx.beginPath();
    ctx.moveTo(200 + ox, 195 + oy);
    ctx.quadraticCurveTo(195 + ox, 210 + oy, 192 + ox * 0.7, 225 + oy);
    ctx.stroke();
  }

  // Hair specular sheen
  ctx.strokeStyle = 'rgba(160, 125, 100, 0.35)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(212, 188);
  ctx.quadraticCurveTo(222, 193, 226, 202);
  ctx.stroke();
  ctx.restore();

  // 5. ATMOSPHERIC LIGHTING & CINEMATIC POST-PROCESSING
  // Light shaft streaming down across the open room
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const beamGrad = ctx.createLinearGradient(40, 0, 320, 480);
  beamGrad.addColorStop(0, 'rgba(255, 245, 220, 0.28)');
  beamGrad.addColorStop(0.4, 'rgba(255, 240, 210, 0.12)');
  beamGrad.addColorStop(1, 'rgba(255, 230, 190, 0.0)');
  ctx.fillStyle = beamGrad;
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(220, 0);
  ctx.lineTo(440, 512);
  ctx.lineTo(120, 512);
  ctx.closePath();
  ctx.fill();

  // Subtle floating dust motes in the sunlit spacious room
  for (let m = 0; m < 55; m++) {
    const mx = 60 + rand() * 320;
    const my = 40 + rand() * 400;
    const size = 0.6 + rand() * 1.5;
    const alpha = 0.15 + rand() * 0.35;
    ctx.fillStyle = `rgba(255, 250, 235, ${alpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Vignette to enhance focus, depth and photographic atmosphere
  ctx.save();
  const vignette = ctx.createRadialGradient(256, 270, 160, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(0.7, 'rgba(30,15,5,0.12)');
  vignette.addColorStop(1, 'rgba(15,8,3,0.48)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Very subtle fine photographic film grain
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let p = 0; p < data.length; p += 4) {
    const grain = (rand() - 0.5) * 7.5;
    data[p] = Math.min(255, Math.max(0, data[p] + grain));
    data[p + 1] = Math.min(255, Math.max(0, data[p + 1] + grain));
    data[p + 2] = Math.min(255, Math.max(0, data[p + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);
  ctx.restore();
}