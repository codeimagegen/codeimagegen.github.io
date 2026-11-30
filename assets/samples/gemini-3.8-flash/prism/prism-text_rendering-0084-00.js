async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawLinearGradient(x0, y0, x1, y1, stops) {
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([pos, col]) => grad.addColorStop(pos, col));
    return grad;
  }

  function drawRadialGradient(x0, y0, r0, x1, y1, r1, stops) {
    const grad = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([pos, col]) => grad.addColorStop(pos, col));
    return grad;
  }

  // ================= 1. SKY & SUNLIGHT =================
  const skyGrad = drawLinearGradient(0, 0, 0, 300, [
    [0.0, '#5ea8e8'],
    [0.4, '#8ac4f5'],
    [0.8, '#cde6fb'],
    [1.0, '#eaf4fd']
  ]);
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 350);

  // Soft sun glow in upper right
  const sunGlow = drawRadialGradient(420, 40, 0, 420, 40, 260, [
    [0.0, 'rgba(255, 255, 230, 0.8)'],
    [0.3, 'rgba(255, 245, 200, 0.35)'],
    [0.7, 'rgba(255, 235, 180, 0.1)'],
    [1.0, 'rgba(255, 255, 255, 0.0)']
  ]);
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 350);

  // Soft distant clouds
  ctx.save();
  ctx.filter = 'blur(14px)';
  ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
  const clouds = [
    [60, 50, 80, 30], [130, 40, 110, 40], [220, 70, 90, 30],
    [30, 90, 70, 25], [310, 60, 100, 35], [380, 50, 70, 25]
  ];
  clouds.forEach(([cx, cy, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // Distant lush background trees behind house
  ctx.save();
  ctx.filter = 'blur(4px)';
  const treePuffs = [
    [20, 160, 55, '#3b6a38'], [70, 150, 65, '#4e8548'], [120, 165, 50, '#356333'],
    [380, 145, 70, '#3f773b'], [440, 150, 60, '#4a8244'], [490, 165, 50, '#325d30']
  ];
  treePuffs.forEach(([x, y, r, c]) => {
    ctx.fillStyle = c;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // ================= 2. COZY YELLOW HOUSE =================
  // Roof Main & Gable
  ctx.save();
  // Roof shadow
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.moveTo(35, 175);
  ctx.lineTo(240, 65);
  ctx.lineTo(475, 175);
  ctx.lineTo(475, 185);
  ctx.lineTo(35, 185);
  ctx.fill();

  // Dark charcoal shingle roof
  const roofGrad = drawLinearGradient(0, 65, 0, 180, [
    [0.0, '#363c46'],
    [0.6, '#464d59'],
    [1.0, '#2e333b']
  ]);
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(40, 180);
  ctx.lineTo(240, 70);
  ctx.lineTo(470, 180);
  ctx.closePath();
  ctx.fill();

  // Roof shingles texture subtle lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for (let y = 85; y < 180; y += 7) {
    ctx.beginPath();
    ctx.moveTo(40 + (180 - y) * 1.8, y);
    ctx.lineTo(470 - (180 - y) * 2.1, y);
    ctx.stroke();
  }

  // White Fascia / Eaves
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(30, 182);
  ctx.lineTo(240, 66);
  ctx.lineTo(245, 69);
  ctx.lineTo(40, 188);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(240, 66);
  ctx.lineTo(480, 182);
  ctx.lineTo(470, 188);
  ctx.lineTo(235, 69);
  ctx.fill();

  // House Body - Warm Cozy Yellow Siding
  const yellowSiding = drawLinearGradient(0, 180, 0, 360, [
    [0.0, '#f9df74'],
    [0.3, '#fbe485'],
    [0.7, '#f7d864'],
    [1.0, '#edd05b']
  ]);
  ctx.fillStyle = yellowSiding;
  ctx.fillRect(60, 180, 390, 170);

  // Siding board lines and gentle dropshadows
  for (let y = 188; y < 350; y += 9) {
    ctx.fillStyle = 'rgba(180, 145, 50, 0.28)';
    ctx.fillRect(60, y, 390, 1.5);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.fillRect(60, y + 1.5, 390, 1);
  }

  // Gable Attic Vent/Window (Round)
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(240, 130, 16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#394653';
  ctx.beginPath();
  ctx.arc(240, 130, 12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(238, 118, 4, 24);
  ctx.fillRect(228, 128, 24, 4);

  // Windows with White Trim, Shutters and Cozy Reflection
  function drawWindow(wx, wy, ww, wh, shutters = true) {
    // Drop shadow
    ctx.fillStyle = 'rgba(0,0,0,0.12)';
    ctx.fillRect(wx - 2, wy + 2, ww + 4, wh + 6);

    // Shutters (Deep Navy / Slate Teal)
    if (shutters) {
      const sw = 14;
      const shColor = '#243a48';
      ctx.fillStyle = shColor;
      ctx.fillRect(wx - sw - 4, wy - 2, sw, wh + 4);
      ctx.fillRect(wx + ww + 4, wy - 2, sw, wh + 4);
      // Shutter slats
      ctx.strokeStyle = 'rgba(255,255,255,0.18)';
      ctx.lineWidth = 1;
      for (let sy = wy + 2; sy < wy + wh; sy += 5) {
        ctx.beginPath();
        ctx.moveTo(wx - sw - 3, sy); ctx.lineTo(wx - 5, sy);
        ctx.moveTo(wx + ww + 5, sy); ctx.lineTo(wx + ww + sw + 3, sy);
        ctx.stroke();
      }
    }

    // Outer white frame
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(wx, wy, ww, wh);

    // Window sill
    ctx.fillRect(wx - 4, wy + wh - 2, ww + 8, 7);

    // Glass panes with indoor warm cozy curtains / glow
    const glassGrad = drawLinearGradient(wx, wy, wx, wy + wh, [
      [0.0, '#3a5266'],
      [0.4, '#6b899e'],
      [0.85, '#f5e3ad'], // cozy warm indoor light glow
      [1.0, '#dfbc6e']
    ]);
    ctx.fillStyle = glassGrad;
    const inset = 5;
    ctx.fillRect(wx + inset, wy + inset, ww - inset * 2, wh - inset * 2);

    // Window muntins (crossbars)
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(wx + ww / 2 - 2, wy + inset, 4, wh - inset * 2);
    ctx.fillRect(wx + inset, wy + wh / 2 - 2, ww - inset * 2, 4);

    // Glass glare reflection
    ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
    ctx.beginPath();
    ctx.moveTo(wx + inset, wy + inset);
    ctx.lineTo(wx + inset + 18, wy + inset);
    ctx.lineTo(wx + inset, wy + inset + 28);
    ctx.fill();
  }

  // Left and Right windows on house
  drawWindow(95, 210, 54, 75, true);
  drawWindow(360, 210, 54, 75, true);

  // Front Porch & Cozy Teal Front Door
  // Porch overhang
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(205, 205, 80, 10);
  ctx.fillStyle = '#464d59';
  ctx.beginPath();
  ctx.moveTo(200, 205);
  ctx.lineTo(245, 185);
  ctx.lineTo(290, 205);
  ctx.fill();

  // Columns
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(212, 215, 8, 95);
  ctx.fillRect(270, 215, 8, 95);

  // Front Door Frame & Door
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(222, 215, 46, 92);
  // Warm wood/teal front door
  const doorGrad = drawLinearGradient(226, 220, 264, 305, [
    [0.0, '#1c5e63'],
    [1.0, '#134448']
  ]);
  ctx.fillStyle = doorGrad;
  ctx.fillRect(226, 220, 38, 87);
  // Door panels
  ctx.fillStyle = 'rgba(0,0,0,0.2)';
  ctx.fillRect(230, 226, 13, 22);
  ctx.fillRect(247, 226, 13, 22);
  ctx.fillRect(230, 256, 13, 44);
  ctx.fillRect(247, 256, 13, 44);
  // Brass doorknob
  ctx.fillStyle = '#f7d358';
  ctx.beginPath();
  ctx.arc(261, 266, 2.5, 0, Math.PI*2);
  ctx.fill();

  // Porch Steps
  ctx.fillStyle = '#b8b2a8';
  ctx.fillRect(206, 307, 78, 10);
  ctx.fillStyle = '#9e988e';
  ctx.fillRect(198, 317, 94, 11);
  ctx.fillStyle = '#898379';
  ctx.fillRect(190, 328, 110, 12);

  // Cozy porch pendant lantern
  ctx.fillStyle = '#222';
  ctx.fillRect(243, 206, 2, 7);
  ctx.fillStyle = '#e8c855';
  ctx.beginPath();
  ctx.arc(244, 217, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // ================= 3. LANDSCAPING (LAWN, FLOWERS, PATH) =================
  // Lawn
  const grassGrad = drawLinearGradient(0, 335, 0, 512, [
    [0.0, '#539e38'],
    [0.3, '#43892d'],
    [0.7, '#327020'],
    [1.0, '#265717']
  ]);
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 335, 512, 177);

  // Stone Walkway curving down
  ctx.fillStyle = '#c5beaf';
  ctx.beginPath();
  ctx.moveTo(215, 338);
  ctx.lineTo(275, 338);
  ctx.quadraticCurveTo(285, 410, 340, 512);
  ctx.lineTo(170, 512);
  ctx.quadraticCurveTo(205, 410, 215, 338);
  ctx.fill();

  // Flagstone texture
  ctx.strokeStyle = 'rgba(120, 110, 95, 0.4)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 9; i++) {
    const py = 345 + i * 18;
    ctx.beginPath();
    ctx.moveTo(200 + i * 5, py);
    ctx.lineTo(270 + i * 6, py + (i % 2 === 0 ? 3 : -3));
    ctx.stroke();
  }

  // Flower bushes along the foundation
  function drawFlowerBush(bx, by, radius, leafColor, flowerColor) {
    ctx.fillStyle = leafColor;
    for (let a = 0; a < 7; a++) {
      const ang = (a / 7) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(bx + Math.cos(ang) * (radius * 0.5), by + Math.sin(ang) * (radius * 0.4), radius * 0.55, 0, Math.PI * 2);
      ctx.fill();
    }
    // flowers
    ctx.fillStyle = flowerColor;
    for (let f = 0; f < 10; f++) {
      const fx = bx + (Math.sin(f * 4.7) * radius * 0.65);
      const fy = by + (Math.cos(f * 3.1) * radius * 0.5);
      ctx.beginPath();
      ctx.arc(fx, fy, 3, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawFlowerBush(75, 340, 25, '#2e6b2c', '#e74c88');
  drawFlowerBush(115, 342, 22, '#387834', '#ffffff');
  drawFlowerBush(155, 340, 24, '#2e6b2c', '#a855f7');
  drawFlowerBush(340, 342, 24, '#387834', '#eab308');
  drawFlowerBush(380, 340, 26, '#2e6b2c', '#f43f5e');
  drawFlowerBush(425, 342, 22, '#387834', '#ec4899');

  // ================= 4. THE CHEERFUL WOMAN =================
  // Position: Center-midground to foreground
  // Woman's head center around (256, 210), torso down to (256, 460)

  // Woman's soft casting shadow on lawn/path
  ctx.fillStyle = 'rgba(20, 40, 15, 0.35)';
  ctx.beginPath();
  ctx.ellipse(256, 495, 80, 16, 0, 0, Math.PI * 2);
  ctx.fill();

  // Torso / Navy Blazer & Coral Blouse
  // Blouse inside blazer
  ctx.fillStyle = '#f87171'; // Warm cheerful coral/salmon
  ctx.beginPath();
  ctx.moveTo(242, 275);
  ctx.lineTo(270, 275);
  ctx.lineTo(262, 380);
  ctx.lineTo(250, 380);
  ctx.closePath();
  ctx.fill();

  // Blouse folds & delicate gold necklace
  ctx.strokeStyle = '#fcd34d';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(256, 270, 11, 0.2, Math.PI - 0.2);
  ctx.stroke();
  ctx.fillStyle = '#fbbf24';
  ctx.beginPath();
  ctx.arc(256, 281, 2.5, 0, Math.PI * 2);
  ctx.fill();

  // Fitted Tailored Blazer (Smart Royal Navy)
  const blazerGrad = drawLinearGradient(200, 270, 310, 460, [
    [0.0, '#1f2e4d'],
    [0.5, '#16233d'],
    [1.0, '#0f172a']
  ]);
  ctx.fillStyle = blazerGrad;

  // Left shoulder & sleeve (leads to left hand holding BUY sign)
  ctx.beginPath();
  ctx.moveTo(236, 265);
  // shoulder curve
  ctx.bezierCurveTo(200, 270, 175, 305, 160, 340);
  // forearm coming up/out holding sign
  ctx.bezierCurveTo(150, 355, 142, 335, 138, 305);
  ctx.lineTo(154, 290);
  ctx.bezierCurveTo(168, 315, 175, 330, 185, 332);
  ctx.bezierCurveTo(196, 305, 215, 280, 240, 270);
  ctx.fill();

  // Right shoulder & sleeve (leads to right hand holding RENT sign)
  ctx.beginPath();
  ctx.moveTo(276, 265);
  // shoulder curve
  ctx.bezierCurveTo(310, 270, 335, 305, 350, 340);
  // forearm coming up/out holding sign
  ctx.bezierCurveTo(360, 355, 370, 335, 374, 305);
  ctx.lineTo(358, 290);
  ctx.bezierCurveTo(344, 315, 337, 330, 327, 332);
  ctx.bezierCurveTo(316, 305, 297, 280, 272, 270);
  ctx.fill();

  // Main Blazer Body / Lapels
  ctx.beginPath();
  ctx.moveTo(234, 266);
  ctx.lineTo(220, 330);
  ctx.bezierCurveTo(215, 380, 222, 420, 224, 465);
  ctx.lineTo(288, 465);
  ctx.bezierCurveTo(290, 420, 297, 380, 292, 330);
  ctx.lineTo(278, 266);
  ctx.lineTo(267, 320);
  ctx.lineTo(256, 345);
  ctx.lineTo(245, 320);
  ctx.closePath();
  ctx.fill();

  // Blazer Lapel details & highlight
  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(238, 266);
  ctx.lineTo(248, 330);
  ctx.lineTo(256, 355);
  ctx.lineTo(264, 330);
  ctx.lineTo(274, 266);
  ctx.stroke();

  // Elegant belt / waist definition & dark pants
  ctx.fillStyle = '#111827';
  ctx.fillRect(232, 425, 48, 12);
  ctx.fillStyle = '#d1d5db';
  ctx.fillRect(251, 427, 10, 8);
  ctx.fillStyle = '#1e293b';
  ctx.beginPath();
  ctx.moveTo(224, 437);
  ctx.lineTo(218, 512);
  ctx.lineTo(253, 512);
  ctx.lineTo(255, 455);
  ctx.lineTo(258, 512);
  ctx.lineTo(294, 512);
  ctx.lineTo(288, 437);
  ctx.fill();

  // Neck & Chin
  const skinToneBase = '#f8d1b8';
  const skinToneShadow = '#e2ae91';
  const skinToneBlush = '#f29c8d';

  // Neck
  ctx.fillStyle = skinToneShadow;
  ctx.fillRect(246, 240, 20, 35);
  const neckGrad = drawLinearGradient(244, 240, 266, 275, [
    [0.0, skinToneShadow],
    [0.4, skinToneBase],
    [1.0, skinToneShadow]
  ]);
  ctx.fillStyle = neckGrad;
  ctx.beginPath();
  ctx.moveTo(246, 240);
  ctx.quadraticCurveTo(244, 260, 242, 272);
  ctx.lineTo(270, 272);
  ctx.quadraticCurveTo(268, 260, 266, 240);
  ctx.fill();

  // Hair Back Layer (Chestnut Brown with warm honey highlights)
  ctx.fillStyle = '#452516';
  ctx.beginPath();
  ctx.ellipse(256, 206, 42, 54, 0, 0, Math.PI * 2);
  ctx.fill();
  // Flowing waves over shoulders
  ctx.beginPath();
  ctx.moveTo(215, 210);
  ctx.bezierCurveTo(205, 250, 210, 290, 222, 315);
  ctx.bezierCurveTo(230, 290, 230, 260, 225, 230);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(297, 210);
  ctx.bezierCurveTo(307, 250, 302, 290, 290, 315);
  ctx.bezierCurveTo(282, 290, 282, 260, 287, 230);
  ctx.fill();

  // Face Oval
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(234, 185);
  ctx.bezierCurveTo(232, 160, 280, 160, 278, 185);
  ctx.bezierCurveTo(280, 220, 274, 248, 256, 254); // gentle jaw/chin
  ctx.bezierCurveTo(238, 248, 232, 220, 234, 185);
  ctx.fillStyle = skinToneBase;
  ctx.fill();

  // Rosy Cheeks
  ctx.fillStyle = 'rgba(235, 110, 100, 0.28)';
  ctx.beginPath();
  ctx.arc(241, 216, 8.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.arc(271, 216, 8.5, 0, Math.PI * 2);
  ctx.fill();

  // Cheerful Facial Features
  // Eyebrows
  ctx.strokeStyle = '#5a3521';
  ctx.lineWidth = 2.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  // Left brow (smiling arch)
  ctx.moveTo(240, 190);
  ctx.quadraticCurveTo(247, 184, 253, 188);
  ctx.stroke();
  // Right brow
  ctx.beginPath();
  ctx.moveTo(259, 188);
  ctx.quadraticCurveTo(265, 184, 272, 190);
  ctx.stroke();

  // Sparkling Cheerful Eyes (almond shaped with cheerful crinkle)
  function drawEye(ex, ey) {
    // White
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(ex, ey, 5.5, 3.8, 0, 0, Math.PI * 2);
    ctx.fill();
    // Iris (warm green-hazel)
    ctx.fillStyle = '#4b6f44';
    ctx.beginPath();
    ctx.arc(ex, ey, 2.8, 0, Math.PI * 2);
    ctx.fill();
    // Pupil
    ctx.fillStyle = '#1c1b18';
    ctx.beginPath();
    ctx.arc(ex, ey, 1.4, 0, Math.PI * 2);
    ctx.fill();
    // Sparkle catchlights
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 1, ey - 1, 0.9, 0, Math.PI * 2);
    ctx.fill();
    // Eyelash line
    ctx.strokeStyle = '#321c12';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(ex, ey - 0.5, 5.5, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
  }
  drawEye(246, 198);
  drawEye(266, 198);

  // Dainty Nose
  ctx.strokeStyle = '#d7977b';
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(256, 198);
  ctx.lineTo(255, 213);
  ctx.quadraticCurveTo(256, 216, 258, 214);
  ctx.stroke();

  // Big, Radiant, Cheerful Smile with Teeth
  // Upper Lip
  ctx.fillStyle = '#c74f56';
  ctx.beginPath();
  ctx.moveTo(244, 226);
  ctx.quadraticCurveTo(251, 223, 256, 225);
  ctx.quadraticCurveTo(261, 223, 268, 226);
  ctx.quadraticCurveTo(256, 230, 244, 226);
  ctx.fill();

  // Open mouth smiling
  ctx.fillStyle = '#7a1922';
  ctx.beginPath();
  ctx.moveTo(245, 226);
  ctx.quadraticCurveTo(256, 227, 267, 226);
  ctx.quadraticCurveTo(256, 242, 245, 226);
  ctx.fill();

  // Gleaming white teeth
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(246, 226.5);
  ctx.quadraticCurveTo(256, 227.5, 266, 226.5);
  ctx.quadraticCurveTo(256, 233, 246, 226.5);
  ctx.fill();

  // Lower Lip
  ctx.fillStyle = '#d95d66';
  ctx.beginPath();
  ctx.moveTo(246, 231);
  ctx.quadraticCurveTo(256, 243, 266, 231);
  ctx.quadraticCurveTo(256, 238, 246, 231);
  ctx.fill();

  // Gorgeous styled hair on top & side bangs catching sunlight
  const hairGrad = drawLinearGradient(220, 150, 290, 230, [
    [0.0, '#754024'],
    [0.4, '#542c16'],
    [0.8, '#3d1d0e']
  ]);
  ctx.fillStyle = hairGrad;

  // Crown and swept side fringe
  ctx.beginPath();
  ctx.moveTo(226, 190);
  ctx.bezierCurveTo(220, 152, 285, 146, 286, 185);
  ctx.bezierCurveTo(286, 170, 265, 168, 246, 178);
  ctx.bezierCurveTo(238, 183, 230, 190, 226, 190);
  ctx.fill();

  // Side swept bangs
  ctx.beginPath();
  ctx.moveTo(234, 172);
  ctx.quadraticCurveTo(255, 170, 276, 186);
  ctx.quadraticCurveTo(260, 180, 236, 185);
  ctx.fill();

  // Warm sun highlights on hair
  ctx.strokeStyle = 'rgba(255, 215, 140, 0.45)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(260, 162, 22, Math.PI * 1.1, Math.PI * 1.7);
  ctx.stroke();
  ctx.restore();

  // Hands & Wrist cuffs
  // Hands holding sign handles/posts
  function drawHand(hx, hy) {
    ctx.fillStyle = skinToneBase;
    ctx.beginPath();
    ctx.arc(hx, hy, 9, 0, Math.PI * 2);
    ctx.fill();
    // Fingers grasping
    ctx.fillStyle = skinToneShadow;
    for (let f = -6; f <= 6; f += 4) {
      ctx.beginPath();
      ctx.ellipse(hx + 2, hy + f, 4, 2.5, 0.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ================= 5. "BUY" AND "RENT" SIGNS =================
  // Left Sign: "BUY" (Green / Fresh / Inviting)
  // Right Sign: "RENT" (Vibrant Teal-Navy / Energetic)

  function drawSign(x, y, w, h, angle, type) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle * Math.PI / 180);

    // Wooden post/handle going down to hand
    ctx.fillStyle = '#b5885c';
    ctx.fillRect(-6, 0, 12, 130);
    // Post highlight and grain
    ctx.fillStyle = '#cf9f6f';
    ctx.fillRect(-6, 0, 4, 130);
    ctx.fillStyle = '#8f653d';
    ctx.fillRect(3, 0, 3, 130);

    // Sign Board Drop Shadow
    ctx.fillStyle = 'rgba(0, 0, 0, 0.22)';
    ctx.beginPath();
    ctx.roundRect(-w / 2 - 2, -h - 2 + 5, w + 4, h + 4, 12);
    ctx.fill();

    // Outer Beveled Edge / White Plaque Border
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-w / 2, -h, w, h, 10);
    ctx.fill();

    // Inner Color Card
    const innerPad = 6;
    let cardGrad;
    if (type === 'BUY') {
      cardGrad = drawLinearGradient(0, -h, 0, 0, [
        [0.0, '#10b981'], // Crisp Emerald
        [0.5, '#059669'],
        [1.0, '#047857']
      ]);
    } else {
      cardGrad = drawLinearGradient(0, -h, 0, 0, [
        [0.0, '#3b82f6'], // Bright Royal Blue
        [0.5, '#2563eb'],
        [1.0, '#1d4ed8']
      ]);
    }

    ctx.fillStyle = cardGrad;
    ctx.beginPath();
    ctx.roundRect(-w / 2 + innerPad, -h + innerPad, w - innerPad * 2, h - innerPad * 2, 7);
    ctx.fill();

    // Inner decorative dashed/clean border
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(-w / 2 + innerPad + 3, -h + innerPad + 3, w - innerPad * 2 - 6, h - innerPad * 2 - 6);

    // Cute Little House Icon on top of text
    ctx.fillStyle = '#ffffff';
    const iconY = -h + 23;
    // Roof icon
    ctx.beginPath();
    ctx.moveTo(0, iconY - 11);
    ctx.lineTo(14, iconY);
    ctx.lineTo(-14, iconY);
    ctx.closePath();
    ctx.fill();
    // House base
    ctx.fillRect(-10, iconY, 20, 11);
    // Door knockout
    ctx.fillStyle = type === 'BUY' ? '#059669' : '#2563eb';
    ctx.fillRect(-3, iconY + 3, 6, 8);

    // Main Typography ("BUY" or "RENT")
    ctx.fillStyle = '#ffffff';
    ctx.font = '900 32px "Montserrat", "Arial Black", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.shadowColor = 'rgba(0, 0, 0, 0.28)';
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 2;
    ctx.shadowBlur = 2;
    ctx.fillText(type, 0, -h / 2 + 15);
    ctx.shadowColor = 'transparent';

    // Sign gloss reflection
    ctx.fillStyle = 'rgba(255, 255, 255, 0.15)';
    ctx.beginPath();
    ctx.moveTo(-w / 2 + innerPad, -h + innerPad);
    ctx.lineTo(w / 2 - innerPad, -h + innerPad);
    ctx.lineTo(-w / 2 + innerPad, 0);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Draw Left Sign: "BUY" (held by woman's left hand)
  // Sign location & tilt
  drawSign(138, 290, 112, 85, -6, 'BUY');
  // Woman's left hand wrapping around post
  drawHand(138, 295);

  // Draw Right Sign: "RENT" (held by woman's right hand)
  drawSign(374, 290, 112, 85, 6, 'RENT');
  // Woman's right hand wrapping around post
  drawHand(374, 295);

  // ================= 6. POST-PROCESSING: PHOTOGRAPHIC SUN-LENS & POLISH =================
  // Sun flare glow streaming across upper right to midground
  const lensFlare = drawRadialGradient(450, 60, 20, 320, 220, 320, [
    [0.0, 'rgba(255, 245, 210, 0.25)'],
    [0.4, 'rgba(255, 225, 170, 0.12)'],
    [0.8, 'rgba(255, 210, 140, 0.04)'],
    [1.0, 'rgba(255, 255, 255, 0.0)']
  ]);
  ctx.fillStyle = lensFlare;
  ctx.fillRect(0, 0, 512, 512);

  // Soft atmospheric rim light over the woman's shoulder and hair
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = 'rgba(255, 240, 200, 0.15)';
  ctx.beginPath();
  ctx.arc(260, 200, 65, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Subtle vignette for cinematic depth
  const vignette = drawRadialGradient(256, 256, 190, 256, 256, 360, [
    [0.0, 'rgba(0, 0, 0, 0.0)'],
    [0.8, 'rgba(10, 25, 15, 0.08)'],
    [1.0, 'rgba(5, 15, 10, 0.25)']
  ]);
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}