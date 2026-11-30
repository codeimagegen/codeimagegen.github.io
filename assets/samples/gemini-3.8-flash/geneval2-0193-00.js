async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // --- Utility Functions ---
  function smoothstep(min, max, value) {
    const x = Math.max(0, Math.min(1, (value - min) / (max - min)));
    return x * x * (3 - 2 * x);
  }

  // --- Background: Sky, Distant Mist & Tropical Foliage ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.6);
  skyGrad.addColorStop(0, '#7ea6b5');
  skyGrad.addColorStop(0.35, '#c5d8dc');
  skyGrad.addColorStop(0.6, '#f3e1cc');
  skyGrad.addColorStop(0.85, '#e4d2bf');
  skyGrad.addColorStop(1, '#b8cfc5');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant jungle / hills in haze
  ctx.save();
  ctx.filter = 'blur(6px)';
  ctx.fillStyle = 'rgba(102, 126, 120, 0.4)';
  ctx.beginPath();
  ctx.moveTo(0, 200);
  for (let x = 0; x <= width; x += 30) {
    const y = 170 + Math.sin(x * 0.015) * 20 + Math.cos(x * 0.04) * 12;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, 260);
  ctx.lineTo(0, 260);
  ctx.closePath();
  ctx.fill();

  // Midground trees / mangroves
  ctx.fillStyle = 'rgba(64, 88, 73, 0.65)';
  ctx.beginPath();
  ctx.moveTo(0, 220);
  for (let x = 0; x <= width; x += 15) {
    const y = 190 + Math.sin(x * 0.03) * 15 + Math.sin(x * 0.09) * 8;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(width, 270);
  ctx.lineTo(0, 270);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Subtle mist layer
  const mistGrad = ctx.createLinearGradient(0, 170, 0, 260);
  mistGrad.addColorStop(0, 'rgba(240, 245, 240, 0)');
  mistGrad.addColorStop(0.5, 'rgba(240, 245, 240, 0.4)');
  mistGrad.addColorStop(1, 'rgba(210, 225, 220, 0.1)');
  ctx.fillStyle = mistGrad;
  ctx.fillRect(0, 170, width, 90);

  // --- Water Lagoon ---
  const waterGrad = ctx.createLinearGradient(0, 220, 0, height);
  waterGrad.addColorStop(0, '#75908b');
  waterGrad.addColorStop(0.25, '#5d7e7c');
  waterGrad.addColorStop(0.6, '#4f6c6d');
  waterGrad.addColorStop(1, '#3b5456');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 220, width, height - 220);

  // Distant subtle water reflection of sky
  const skyReflect = ctx.createLinearGradient(0, 225, 0, 290);
  skyReflect.addColorStop(0, 'rgba(243, 225, 204, 0.35)');
  skyReflect.addColorStop(1, 'rgba(243, 225, 204, 0)');
  ctx.fillStyle = skyReflect;
  ctx.fillRect(0, 225, width, 65);

  // Soft horizontal water ripples
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 45; i++) {
    const ry = 230 + i * 6.5 + Math.sin(i * 1.5) * 2;
    const alpha = 0.08 + (i / 45) * 0.15;
    ctx.strokeStyle = `rgba(220, 245, 245, ${alpha})`;
    ctx.beginPath();
    const rx1 = 120 + Math.sin(i * 3) * 40;
    const rx2 = width - 10 - Math.cos(i * 2) * 30;
    ctx.moveTo(rx1, ry);
    ctx.bezierCurveTo(
      (rx1 * 2 + rx2) / 3, ry + Math.sin(i) * 1.5,
      (rx1 + rx2 * 2) / 3, ry - Math.cos(i) * 1.5,
      rx2, ry
    );
    ctx.stroke();
  }

  // --- Left Foreground Bank (Mud & Lush Meadow) ---
  ctx.save();
  // Deep mud shadow base
  ctx.fillStyle = '#261f18';
  ctx.beginPath();
  ctx.moveTo(0, 270);
  ctx.bezierCurveTo(90, 275, 140, 300, 190, 345);
  ctx.bezierCurveTo(230, 385, 240, 440, 250, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Grassy, wet mud layers
  const bankGrad = ctx.createLinearGradient(0, 270, 230, 480);
  bankGrad.addColorStop(0, '#535b39');
  bankGrad.addColorStop(0.35, '#3b4327');
  bankGrad.addColorStop(0.7, '#2f2c1c');
  bankGrad.addColorStop(1, '#201c13');
  ctx.fillStyle = bankGrad;
  ctx.beginPath();
  ctx.moveTo(0, 275);
  ctx.bezierCurveTo(80, 278, 130, 305, 180, 345);
  ctx.bezierCurveTo(220, 385, 230, 440, 245, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Wet shoreline glint
  ctx.strokeStyle = 'rgba(180, 205, 195, 0.4)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(30, 274);
  ctx.bezierCurveTo(90, 278, 135, 305, 182, 348);
  ctx.bezierCurveTo(215, 385, 228, 435, 245, 510);
  ctx.stroke();
  ctx.restore();

  // Grass blades along bank
  function drawGrassTuft(gx, gy, count, scale, col) {
    ctx.save();
    ctx.strokeStyle = col;
    ctx.lineWidth = 1.2 * scale;
    for (let k = 0; k < count; k++) {
      const angle = (k / count - 0.5) * 1.2 + (Math.sin(gx + k) * 0.2);
      const len = (18 + (k % 3) * 6) * scale;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(
        gx + Math.sin(angle) * (len * 0.5),
        gy - len * 0.6,
        gx + Math.sin(angle) * len * 1.1,
        gy - len
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  const grassCoords = [
    [20, 276], [50, 280], [80, 290], [110, 308], [130, 325],
    [155, 345], [175, 370], [195, 410], [215, 460], [225, 495],
    [10, 310], [35, 340], [70, 360], [105, 395], [140, 440], [60, 480]
  ];
  grassCoords.forEach(([gx, gy], idx) => {
    const col = idx % 2 === 0 ? '#4d5c2e' : '#697a3c';
    drawGrassTuft(gx, gy, 6, 0.7 + (gy / 512) * 0.6, col);
  });

  // Distant reeds on the right water edge
  for (let rx = 360; rx < 510; rx += 12) {
    drawGrassTuft(rx, 235 + Math.sin(rx) * 5, 4, 0.55, 'rgba(70, 85, 60, 0.7)');
  }

  // --- FIVE FLAMINGOS ---
  // We place 5 flamingos with distinct, natural poses in the water to the right.
  // 1: Alert tall flamingo, mid-right (main)
  // 2: Drinking / head low in water, right
  // 3: Mid-depth wading flamingo, curved neck, looking left toward pig
  // 4: Deep background flamingo, distant right
  // 5: Farther flamingo preening its back feather, far right-center

  function drawFlamingo({
    x, y, scale,
    neckPoints, // array of {x, y} relative to chest
    headAngle,
    beakAngle,
    leg1, leg2, // {hipX, hipY, kneeX, kneeY, footX, footY}
    wingLift = 0,
    facingLeft = true,
    alpha = 1
  }) {
    ctx.save();
    ctx.globalAlpha = alpha;

    // Flamingo Reflection in water
    ctx.save();
    ctx.translate(x, y + 15 * scale);
    ctx.scale(1, -0.45);
    ctx.filter = 'blur(4px)';
    ctx.globalAlpha = 0.25 * alpha;
    ctx.fillStyle = '#ff7575';
    ctx.beginPath();
    ctx.ellipse(0, 0, 28 * scale, 18 * scale, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Legs
    ctx.strokeStyle = '#e07068';
    ctx.lineWidth = 2.4 * scale;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    [leg1, leg2].forEach(l => {
      if (!l) return;
      ctx.beginPath();
      ctx.moveTo(x + l.hipX * scale, y + l.hipY * scale);
      ctx.lineTo(x + l.kneeX * scale, y + l.kneeY * scale);
      ctx.lineTo(x + l.footX * scale, y + l.footY * scale);
      ctx.stroke();

      // Knee joint bump
      ctx.fillStyle = '#ca544e';
      ctx.beginPath();
      ctx.arc(x + l.kneeX * scale, y + l.kneeY * scale, 2.5 * scale, 0, Math.PI * 2);
      ctx.fill();

      // Foot water ripples
      ctx.strokeStyle = 'rgba(230, 245, 245, 0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.ellipse(x + l.footX * scale, y + l.footY * scale, 7 * scale, 2 * scale, 0, 0, Math.PI * 2);
      ctx.stroke();
    });

    // Body (Plump Oval with feathered layering)
    ctx.save();
    const bodyGrad = ctx.createRadialGradient(
      x - 4 * scale, y - 6 * scale, 4 * scale,
      x, y, 32 * scale
    );
    bodyGrad.addColorStop(0, '#ffa3a0');
    bodyGrad.addColorStop(0.4, '#fa726d');
    bodyGrad.addColorStop(0.85, '#e45053');
    bodyGrad.addColorStop(1, '#c03842');

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    // Teardrop body
    const dir = facingLeft ? -1 : 1;
    ctx.moveTo(x + dir * 26 * scale, y - 2 * scale);
    ctx.bezierCurveTo(
      x + dir * 28 * scale, y - 18 * scale,
      x - dir * 14 * scale, y - 22 * scale,
      x - dir * 24 * scale, y - 4 * scale
    );
    ctx.bezierCurveTo(
      x - dir * 32 * scale, y + 8 * scale,
      x - dir * 10 * scale, y + 20 * scale,
      x + dir * 12 * scale, y + 16 * scale
    );
    ctx.closePath();
    ctx.fill();

    // Wing & Feathers
    ctx.fillStyle = '#f25b5e';
    ctx.beginPath();
    ctx.ellipse(
      x - dir * 4 * scale,
      y + (wingLift ? -4 : 0) * scale,
      18 * scale,
      10 * scale,
      dir * 0.15,
      0,
      Math.PI * 2
    );
    ctx.fill();

    // Black flight feather accents at tail/wingtip
    ctx.fillStyle = '#221919';
    ctx.beginPath();
    ctx.moveTo(x - dir * 20 * scale, y - 2 * scale);
    ctx.lineTo(x - dir * 32 * scale, y + 3 * scale);
    ctx.lineTo(x - dir * 22 * scale, y + 8 * scale);
    ctx.closePath();
    ctx.fill();

    // Pale feather highlights
    ctx.strokeStyle = 'rgba(255, 215, 215, 0.45)';
    ctx.lineWidth = 1.5 * scale;
    for (let f = 0; f < 4; f++) {
      ctx.beginPath();
      ctx.arc(x - dir * (f * 4) * scale, y + f * 2 * scale, 12 * scale, 0.3, 1.2);
      ctx.stroke();
    }
    ctx.restore();

    // Neck
    ctx.save();
    ctx.strokeStyle = '#f97672';
    ctx.lineWidth = 7 * scale;
    ctx.lineCap = 'round';
    ctx.beginPath();
    const startX = x + dir * 18 * scale;
    const startY = y + 2 * scale;
    ctx.moveTo(startX, startY);

    const [p1, p2, p3] = neckPoints;
    ctx.bezierCurveTo(
      startX + p1.x * scale, startY + p1.y * scale,
      startX + p2.x * scale, startY + p2.y * scale,
      startX + p3.x * scale, startY + p3.y * scale
    );
    ctx.stroke();

    // Neck highlight
    ctx.strokeStyle = 'rgba(255, 185, 180, 0.55)';
    ctx.lineWidth = 2.5 * scale;
    ctx.stroke();

    // Head
    const hx = startX + p3.x * scale;
    const hy = startY + p3.y * scale;

    ctx.translate(hx, hy);
    ctx.rotate(headAngle);

    // Head base
    ctx.fillStyle = '#f87b77';
    ctx.beginPath();
    ctx.ellipse(0, 0, 7.5 * scale, 5.5 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.fillStyle = '#fff4bd';
    ctx.beginPath();
    ctx.arc(dir * 1.5 * scale, -1.8 * scale, 1.6 * scale, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(dir * 1.5 * scale, -1.8 * scale, 0.8 * scale, 0, Math.PI * 2);
    ctx.fill();

    // Beak
    ctx.save();
    ctx.rotate(beakAngle);
    // Upper / Pink part of beak
    ctx.fillStyle = '#f6c3bf';
    ctx.beginPath();
    ctx.moveTo(dir * 4 * scale, -2.5 * scale);
    ctx.quadraticCurveTo(dir * 12 * scale, -2 * scale, dir * 13 * scale, 4 * scale);
    ctx.quadraticCurveTo(dir * 7 * scale, 3 * scale, dir * 3 * scale, 2.5 * scale);
    ctx.closePath();
    ctx.fill();

    // Black curved beak tip
    ctx.fillStyle = '#1c1b1c';
    ctx.beginPath();
    ctx.moveTo(dir * 9 * scale, -0.5 * scale);
    ctx.quadraticCurveTo(dir * 14 * scale, 0 * scale, dir * 14.5 * scale, 9 * scale);
    ctx.quadraticCurveTo(dir * 11 * scale, 8 * scale, dir * 9 * scale, 4 * scale);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    ctx.restore();

    ctx.restore();
  }

  // Flamingo 5: Far distant, preening (background)
  drawFlamingo({
    x: 465, y: 232, scale: 0.5, alpha: 0.82,
    facingLeft: true,
    neckPoints: [{x: 8, y: -25}, {x: -12, y: -38}, {x: -18, y: -20}],
    headAngle: 1.4,
    beakAngle: 0.2,
    leg1: { hipX: 0, hipY: 6, kneeX: 2, kneeY: 28, footX: 3, footY: 52 },
    leg2: { hipX: -5, hipY: 6, kneeX: -8, kneeY: 27, footX: -6, footY: 51 }
  });

  // Flamingo 4: Distant right, wading deep, neck curved back
  drawFlamingo({
    x: 415, y: 248, scale: 0.65, alpha: 0.9,
    facingLeft: false,
    neckPoints: [{x: 10, y: -35}, {x: -10, y: -65}, {x: 4, y: -80}],
    headAngle: -0.3,
    beakAngle: 0.35,
    leg1: { hipX: 2, hipY: 8, kneeX: 6, kneeY: 38, footX: 7, footY: 68 },
    leg2: { hipX: -6, hipY: 8, kneeX: -3, kneeY: 36, footX: -2, footY: 67 }
  });

  // Flamingo 3: Midground, facing left towards the pig!
  drawFlamingo({
    x: 260, y: 265, scale: 0.8, alpha: 0.95,
    facingLeft: true,
    neckPoints: [{x: -14, y: -40}, {x: -30, y: -75}, {x: -24, y: -105}],
    headAngle: -0.2,
    beakAngle: 0.2,
    leg1: { hipX: 2, hipY: 10, kneeX: 4, kneeY: 48, footX: 5, footY: 86 },
    leg2: { hipX: -8, hipY: 10, kneeX: -14, kneeY: 46, footX: -10, footY: 84 }
  });

  // Flamingo 2: Feeding / drinking, dipping head toward the water
  drawFlamingo({
    x: 345, y: 310, scale: 0.88, alpha: 1.0,
    facingLeft: true,
    neckPoints: [{x: -22, y: 10}, {x: -45, y: 35}, {x: -35, y: 68}],
    headAngle: 1.8,
    beakAngle: -0.1,
    leg1: { hipX: 4, hipY: 10, kneeX: 10, kneeY: 52, footX: 12, footY: 96 },
    leg2: { hipX: -6, hipY: 10, kneeX: -4, kneeY: 42, footX: 8, footY: 92 }
  });

  // Flamingo 1: Tall majestic alert flamingo in near-midground
  drawFlamingo({
    x: 380, y: 295, scale: 1.05, alpha: 1.0,
    facingLeft: true,
    neckPoints: [{x: -16, y: -50}, {x: -8, y: -110}, {x: -22, y: -145}],
    headAngle: -0.15,
    beakAngle: 0.25,
    leg1: { hipX: 2, hipY: 12, kneeX: 5, kneeY: 64, footX: 7, footY: 118 },
    leg2: { hipX: -10, hipY: 12, kneeX: -18, kneeY: 60, footX: -12, footY: 114 }
  });

  // --- THE PIG (To the left of the flamingos) ---
  // Realistic domestic pig positioned on the mud/grassy bank, facing slightly right toward the flamingos
  function drawPig(px, py, scale) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(scale, scale);

    // Cast Shadow on ground
    ctx.save();
    ctx.filter = 'blur(6px)';
    ctx.fillStyle = 'rgba(15, 12, 10, 0.55)';
    ctx.beginPath();
    ctx.ellipse(8, 62, 58, 16, 0.05, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Back legs (in shadow)
    function drawLeg(lx, ly, width, height, footFwd, isBack) {
      ctx.save();
      const legGrad = ctx.createLinearGradient(lx, ly, lx, ly + height);
      if (isBack) {
        legGrad.addColorStop(0, '#c78d89');
        legGrad.addColorStop(0.7, '#9f6764');
        legGrad.addColorStop(1, '#533c39'); // muddy trotter
      } else {
        legGrad.addColorStop(0, '#f2b5b0');
        legGrad.addColorStop(0.65, '#d99490');
        legGrad.addColorStop(1, '#6b4f49');
      }

      ctx.fillStyle = legGrad;
      ctx.beginPath();
      ctx.moveTo(lx - width * 0.5, ly);
      ctx.quadraticCurveTo(lx - width * 0.4, ly + height * 0.5, lx - width * 0.35 + footFwd, ly + height);
      ctx.lineTo(lx + width * 0.35 + footFwd, ly + height);
      ctx.quadraticCurveTo(lx + width * 0.4, ly + height * 0.5, lx + width * 0.5, ly);
      ctx.closePath();
      ctx.fill();

      // Trotter hoof cleft
      ctx.fillStyle = '#2c2220';
      ctx.beginPath();
      ctx.rect(lx - width * 0.3 + footFwd, ly + height - 4, width * 0.6, 5);
      ctx.fill();
      ctx.restore();
    }

    // Rear far leg
    drawLeg(-40, 22, 18, 40, -2, true);
    // Front far leg
    drawLeg(32, 24, 16, 38, 2, true);

    // Curled Tail on the left
    ctx.save();
    ctx.strokeStyle = '#e79c98';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-58, 2);
    ctx.bezierCurveTo(-70, -6, -78, 12, -68, 14);
    ctx.bezierCurveTo(-60, 16, -64, 4, -72, 6);
    ctx.stroke();
    ctx.restore();

    // Main Pig Body (Round, plump barrel)
    ctx.save();
    const bodyGrad = ctx.createRadialGradient(8, -4, 15, 0, 10, 65);
    bodyGrad.addColorStop(0, '#ffd1cc');
    bodyGrad.addColorStop(0.35, '#f5afa9');
    bodyGrad.addColorStop(0.7, '#df8f89');
    bodyGrad.addColorStop(0.95, '#b96e6a');
    bodyGrad.addColorStop(1, '#8f4f4c');

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(-54, 8);
    // Spine / back line
    ctx.bezierCurveTo(-48, -26, 8, -28, 38, -10);
    // Neck into snout/shoulder
    ctx.bezierCurveTo(55, -2, 58, 15, 46, 30);
    // Big round belly
    ctx.bezierCurveTo(30, 48, -24, 50, -48, 32);
    // Rump
    ctx.bezierCurveTo(-60, 24, -62, 16, -54, 8);
    ctx.closePath();
    ctx.fill();

    // Subtle skin fold creases / wrinkles
    ctx.strokeStyle = 'rgba(150, 70, 70, 0.25)';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.arc(28, 14, 16, 1.2, 2.4);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-25, 10, 22, 0.8, 1.8);
    ctx.stroke();
    ctx.restore();

    // Near front leg
    drawLeg(20, 26, 19, 44, 4, false);
    // Near hind leg (chunky ham)
    ctx.save();
    const hamGrad = ctx.createRadialGradient(-32, 18, 5, -30, 24, 30);
    hamGrad.addColorStop(0, '#fcaea8');
    hamGrad.addColorStop(1, '#c57874');
    ctx.fillStyle = hamGrad;
    ctx.beginPath();
    ctx.ellipse(-32, 22, 18, 20, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    drawLeg(-30, 28, 20, 43, 0, false);

    // Mud spatters on belly & legs
    ctx.save();
    ctx.fillStyle = 'rgba(50, 36, 25, 0.6)';
    [
      [-36, 58, 6, 3], [-26, 62, 5, 2.5], [16, 60, 7, 3], [24, 64, 5, 2],
      [-10, 44, 12, 4], [8, 42, 8, 3.5], [-2, 38, 5, 2]
    ].forEach(([mx, my, rx, ry]) => {
      ctx.beginPath();
      ctx.ellipse(mx, my, rx, ry, 0.1, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Pig Head
    ctx.save();
    const headGrad = ctx.createRadialGradient(48, 2, 8, 44, 8, 30);
    headGrad.addColorStop(0, '#ffd2ce');
    headGrad.addColorStop(0.5, '#f4aaa4');
    headGrad.addColorStop(0.85, '#d6847f');
    headGrad.addColorStop(1, '#ab5c58');

    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.moveTo(34, -12);
    ctx.bezierCurveTo(46, -20, 62, -10, 68, 4);
    ctx.bezierCurveTo(72, 16, 64, 28, 48, 26);
    ctx.bezierCurveTo(38, 25, 30, 10, 34, -12);
    ctx.closePath();
    ctx.fill();

    // Snout / Nose disc
    ctx.save();
    ctx.translate(68, 9);
    ctx.rotate(0.12);
    const snoutGrad = ctx.createLinearGradient(-3, -11, 4, 11);
    snoutGrad.addColorStop(0, '#ffa8a3');
    snoutGrad.addColorStop(0.7, '#e47f7b');
    snoutGrad.addColorStop(1, '#bb5552');
    ctx.fillStyle = snoutGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, 7, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#471c1c';
    ctx.beginPath();
    ctx.ellipse(1, -3.5, 2.4, 3.5, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(1, 3.5, 2.4, 3.5, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Highlight on top rim of snout
    ctx.strokeStyle = 'rgba(255, 230, 230, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, 6.5, -Math.PI * 0.75, -Math.PI * 0.25);
    ctx.stroke();
    ctx.restore();

    // Eye
    const eyeX = 50, eyeY = -1;
    ctx.fillStyle = '#3a201c';
    ctx.beginPath();
    ctx.ellipse(eyeX, eyeY, 3.2, 2.4, 0.15, 0, Math.PI * 2);
    ctx.fill();
    // Eyelid skin fold
    ctx.strokeStyle = '#b66360';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(eyeX, eyeY - 1, 4, 3.3, 5.8);
    ctx.stroke();
    // Catchlight in eye
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(eyeX + 0.8, eyeY - 0.6, 1, 0, Math.PI * 2);
    ctx.fill();

    // Floppy Pig Ears
    // Far ear
    ctx.fillStyle = '#cc7975';
    ctx.beginPath();
    ctx.moveTo(38, -16);
    ctx.lineTo(44, -28);
    ctx.lineTo(52, -18);
    ctx.closePath();
    ctx.fill();

    // Near Ear (folding forward naturally)
    const earGrad = ctx.createLinearGradient(40, -14, 52, 6);
    earGrad.addColorStop(0, '#f9ada8');
    earGrad.addColorStop(0.6, '#eb908b');
    earGrad.addColorStop(1, '#ba5754');
    ctx.fillStyle = earGrad;
    ctx.beginPath();
    ctx.moveTo(36, -14);
    ctx.bezierCurveTo(40, -26, 54, -24, 55, -12);
    ctx.bezierCurveTo(56, -4, 52, 6, 42, 2);
    ctx.closePath();
    ctx.fill();

    // Inner ear shadow
    ctx.fillStyle = '#9e4643';
    ctx.beginPath();
    ctx.moveTo(40, -12);
    ctx.bezierCurveTo(44, -20, 50, -18, 50, -10);
    ctx.closePath();
    ctx.fill();

    // Fine bristly hairs / peach fuzz on top of back & head
    ctx.strokeStyle = 'rgba(255, 235, 230, 0.45)';
    ctx.lineWidth = 0.8;
    for (let h = -45; h < 40; h += 3) {
      const hy = -24 + Math.sin(h * 0.08) * 4;
      ctx.beginPath();
      ctx.moveTo(h, hy);
      ctx.lineTo(h - 2, hy - 5);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  // Draw the pig prominently on the left bank
  drawPig(120, 365, 1.42);

  // Foreground tufts overlapping pig's hooves for depth
  drawGrassTuft(75, 425, 7, 1.1, '#3f4f22');
  drawGrassTuft(145, 435, 8, 1.2, '#50632b');
  drawGrassTuft(185, 440, 6, 1.0, '#33401c');

  // --- Foreground Framing Leaves / Tropical Atmosphere ---
  ctx.save();
  // Big soft palm-like leaf in extreme top-left corner
  ctx.fillStyle = '#213024';
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.quadraticCurveTo(80, 20, 140, 75);
  ctx.quadraticCurveTo(70, 70, 0, 45);
  ctx.closePath();
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 15);
  ctx.quadraticCurveTo(90, 55, 115, 120);
  ctx.quadraticCurveTo(55, 95, 0, 70);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Floating water lily pads near the flamingos
  function drawLilyPad(lx, ly, radX, radY) {
    ctx.save();
    ctx.fillStyle = '#395337';
    ctx.beginPath();
    ctx.ellipse(lx, ly, radX, radY, 0.1, 0.2, Math.PI * 1.85);
    ctx.lineTo(lx, ly);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#5a7e58';
    ctx.lineWidth = 0.8;
    ctx.stroke();
    ctx.restore();
  }

  drawLilyPad(280, 375, 14, 5);
  drawLilyPad(305, 382, 10, 4);
  drawLilyPad(255, 390, 12, 4.5);
  drawLilyPad(450, 340, 16, 6);
  drawLilyPad(480, 348, 11, 4);

  // --- Atmospheric Lighting & Vignette Overlay ---
  const vignette = ctx.createRadialGradient(
    width * 0.45, height * 0.45, width * 0.3,
    width * 0.5, height * 0.5, width * 0.75
  );
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(15, 25, 20, 0.15)');
  vignette.addColorStop(1, 'rgba(8, 12, 10, 0.45)');

  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  // Warm sunlight spill from upper right
  const sunSpill = ctx.createRadialGradient(
    width * 0.85, height * 0.1, 10,
    width * 0.85, height * 0.1, width * 0.8
  );
  sunSpill.addColorStop(0, 'rgba(255, 235, 200, 0.22)');
  sunSpill.addColorStop(0.5, 'rgba(255, 200, 170, 0.08)');
  sunSpill.addColorStop(1, 'rgba(255, 255, 255, 0)');

  ctx.fillStyle = sunSpill;
  ctx.fillRect(0, 0, width, height);

  // Very fine organic noise/grain for photographic texture
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const grain = (Math.random() - 0.5) * 7.5;
    data[i] = Math.min(255, Math.max(0, data[i] + grain));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + grain));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);
}