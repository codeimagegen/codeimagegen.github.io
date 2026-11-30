async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- ENVIRONMENT / BACKGROUND ---
  // Sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 210);
  skyGrad.addColorStop(0, '#5a9bd4');
  skyGrad.addColorStop(0.6, '#9fc8eb');
  skyGrad.addColorStop(1, '#dcebf7');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 210);

  // Soft distant clouds
  function drawCloud(cx, cy, r) {
    ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.arc(cx + r * 0.7, cy - r * 0.2, r * 0.8, 0, Math.PI * 2);
    ctx.arc(cx + r * 1.4, cy + r * 0.1, r * 0.7, 0, Math.PI * 2);
    ctx.arc(cx - r * 0.7, cy + r * 0.1, r * 0.65, 0, Math.PI * 2);
    ctx.fill();
  }
  drawCloud(80, 65, 22);
  drawCloud(250, 45, 28);
  drawCloud(410, 75, 20);

  // Distant Mountain Range
  ctx.fillStyle = '#738ca6';
  ctx.beginPath();
  ctx.moveTo(0, 195);
  ctx.lineTo(55, 130);
  ctx.lineTo(115, 165);
  ctx.lineTo(190, 105);
  ctx.lineTo(270, 160);
  ctx.lineTo(340, 120);
  ctx.lineTo(430, 170);
  ctx.lineTo(485, 135);
  ctx.lineTo(512, 160);
  ctx.lineTo(512, 210);
  ctx.lineTo(0, 210);
  ctx.fill();

  // Snow caps on mountains
  ctx.fillStyle = 'rgba(240, 248, 255, 0.75)';
  ctx.beginPath();
  ctx.moveTo(190, 105); ctx.lineTo(170, 132); ctx.lineTo(182, 128); ctx.lineTo(190, 136); ctx.lineTo(198, 127); ctx.lineTo(212, 134); ctx.closePath();
  ctx.moveTo(340, 120); ctx.lineTo(324, 140); ctx.lineTo(335, 137); ctx.lineTo(343, 143); ctx.lineTo(356, 138); ctx.closePath();
  ctx.moveTo(55, 130);  ctx.lineTo(42, 148);  ctx.lineTo(55, 144);  ctx.lineTo(68, 148);  ctx.closePath();
  ctx.fill();

  // Distant Treeline (Forest edge on the left, tapering off to the right)
  for (let i = 0; i < 65; i++) {
    const tx = i * 8 + (i % 3) * 2 - 10;
    const ty = 185 + Math.sin(i * 0.5) * 4;
    const th = 22 + (i % 5) * 5 * (i < 35 ? 1 : 0.4);
    ctx.fillStyle = i % 2 === 0 ? '#2d4c2b' : '#395d33';
    ctx.beginPath();
    ctx.moveTo(tx, ty - th);
    ctx.lineTo(tx - 7, ty + 5);
    ctx.lineTo(tx + 7, ty + 5);
    ctx.fill();
  }

  // Ground - Left Grassy Meadow
  const grassGrad = ctx.createLinearGradient(0, 185, 0, 512);
  grassGrad.addColorStop(0, '#6a994e');
  grassGrad.addColorStop(0.4, '#4f772d');
  grassGrad.addColorStop(1, '#31572c');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 185, 512, 327);

  // Ground - Right Asphalt Road / Parking Lot
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(270, 185);
  ctx.lineTo(512, 185);
  ctx.lineTo(512, 512);
  ctx.lineTo(240, 512);
  ctx.closePath();
  const roadGrad = ctx.createLinearGradient(250, 185, 512, 512);
  roadGrad.addColorStop(0, '#595d64');
  roadGrad.addColorStop(0.5, '#43464b');
  roadGrad.addColorStop(1, '#2f3136');
  ctx.fillStyle = roadGrad;
  ctx.fill();

  // Asphalt Curb / Shoulder border
  ctx.strokeStyle = '#9ea3a8';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(270, 185);
  ctx.lineTo(240, 512);
  ctx.stroke();

  ctx.strokeStyle = '#d9b44a'; // Yellow road edge line
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(276, 185);
  ctx.lineTo(248, 512);
  ctx.stroke();

  // White parking bay lines on the right
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.lineWidth = 3;
  [245, 320, 405, 495].forEach((ly, idx) => {
    ctx.beginPath();
    ctx.moveTo(278 - idx * 7, ly);
    ctx.lineTo(490, ly - 12);
    ctx.stroke();
  });
  ctx.restore();

  // Subtle grass texture blades on left side
  ctx.strokeStyle = 'rgba(138, 180, 70, 0.35)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 400; i++) {
    const gx = ( (i * 73) % 245 );
    const gy = 195 + ( (i * 137) % 310 );
    if (gx < 260 - (gy - 185) * 0.1) {
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx - 2 + (i % 5), gy - 6 - (i % 4));
      ctx.stroke();
    }
  }

  // --- HELPER: REALISTIC BROWN BEAR ---
  function drawBear(ctx, x, y, scale, flip = false, seed = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale * (flip ? -1 : 1), scale);

    // Ground Contact Shadow
    ctx.fillStyle = 'rgba(15, 25, 10, 0.45)';
    ctx.beginPath();
    ctx.ellipse(0, 36, 46, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    const baseDark = '#3a2212';
    const baseMid  = '#5c3820';
    const baseLight = '#7c4f30';
    const highlight = '#9c6b46';

    // Back Legs (Far side)
    ctx.fillStyle = baseDark;
    // Far hind leg
    ctx.beginPath();
    ctx.roundRect(-34, 6, 17, 29, 7);
    ctx.fill();
    // Far front leg
    ctx.beginPath();
    ctx.roundRect(14, 8, 15, 27, 7);
    ctx.fill();

    // Stubby Tail
    ctx.fillStyle = baseMid;
    ctx.beginPath();
    ctx.arc(-41, -8, 7, 0, Math.PI * 2);
    ctx.fill();

    // Main Torso & Shoulder Hump
    const bodyGrad = ctx.createRadialGradient(0, -18, 5, -5, 0, 48);
    bodyGrad.addColorStop(0, baseLight);
    bodyGrad.addColorStop(0.55, baseMid);
    bodyGrad.addColorStop(1, baseDark);
    ctx.fillStyle = bodyGrad;

    ctx.beginPath();
    ctx.moveTo(-40, -5);
    ctx.bezierCurveTo(-44, -28, -18, -32, 0, -28); // Rump to back
    ctx.bezierCurveTo(10, -35, 24, -34, 30, -20);  // Grizzly shoulder hump
    ctx.bezierCurveTo(38, -5, 32, 15, 20, 16);     // Chest
    ctx.bezierCurveTo(0, 20, -20, 18, -32, 14);    // Belly
    ctx.bezierCurveTo(-40, 10, -42, 2, -40, -5);
    ctx.fill();

    // Near Hind Leg (Haunch)
    const hindGrad = ctx.createLinearGradient(-22, -10, -22, 36);
    hindGrad.addColorStop(0, baseLight);
    hindGrad.addColorStop(0.6, baseMid);
    hindGrad.addColorStop(1, '#2b180c');
    ctx.fillStyle = hindGrad;
    ctx.beginPath();
    ctx.ellipse(-22, 6, 15, 19, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(-29, 12, 16, 25, 6);
    ctx.fill();

    // Near Front Leg
    const frontGrad = ctx.createLinearGradient(20, -8, 20, 36);
    frontGrad.addColorStop(0, baseLight);
    frontGrad.addColorStop(0.6, baseMid);
    frontGrad.addColorStop(1, '#2b180c');
    ctx.fillStyle = frontGrad;
    ctx.beginPath();
    ctx.ellipse(22, 4, 12, 16, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.roundRect(15, 12, 15, 25, 6);
    ctx.fill();

    // Claws on near paws
    ctx.strokeStyle = '#cbbba8';
    ctx.lineWidth = 1.6;
    [-26, -22, -18].forEach(cx => {
      ctx.beginPath(); ctx.moveTo(cx, 35); ctx.lineTo(cx + 2, 38); ctx.stroke();
    });
    [18, 22, 26].forEach(cx => {
      ctx.beginPath(); ctx.moveTo(cx, 35); ctx.lineTo(cx + 2, 38); ctx.stroke();
    });

    // Fur Edge Texturing along back & belly
    ctx.strokeStyle = highlight;
    ctx.lineWidth = 1.3;
    for (let a = -34; a <= 24; a += 3) {
      const fy = a > 5 ? -29 : -26;
      ctx.beginPath();
      ctx.moveTo(a, fy + 2);
      ctx.lineTo(a - 2, fy - 2);
      ctx.stroke();
    }

    // Far Ear
    ctx.fillStyle = baseDark;
    ctx.beginPath();
    ctx.arc(31, -30, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Head Base
    const headGrad = ctx.createRadialGradient(38, -20, 2, 36, -16, 20);
    headGrad.addColorStop(0, highlight);
    headGrad.addColorStop(0.5, baseMid);
    headGrad.addColorStop(1, baseDark);
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.arc(36, -16, 16, 0, Math.PI * 2);
    ctx.fill();

    // Near Ear
    ctx.fillStyle = baseMid;
    ctx.beginPath();
    ctx.arc(25, -29, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#261409';
    ctx.beginPath();
    ctx.arc(26, -29, 3.8, 0, Math.PI * 2);
    ctx.fill();

    // Snout / Muzzle
    const snoutGrad = ctx.createLinearGradient(42, -20, 56, -8);
    snoutGrad.addColorStop(0, '#b58863');
    snoutGrad.addColorStop(1, '#7d5638');
    ctx.fillStyle = snoutGrad;
    ctx.beginPath();
    ctx.ellipse(49, -12, 10, 7.5, 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Nose Pad
    ctx.fillStyle = '#1a110b';
    ctx.beginPath();
    ctx.ellipse(57, -14, 4, 3.2, 0, 0, Math.PI * 2);
    ctx.fill();
    // Nose specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    ctx.beginPath();
    ctx.arc(56.5, -15, 1.3, 0, Math.PI * 2);
    ctx.fill();

    // Mouth line
    ctx.strokeStyle = '#261409';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(57, -11);
    ctx.quadraticCurveTo(51, -7, 45, -9);
    ctx.stroke();

    // Eye
    ctx.fillStyle = '#120a04';
    ctx.beginPath();
    ctx.arc(43, -19, 2.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(43.7, -19.7, 0.9, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // --- HELPER: REALISTIC GLOSSY PINK CAR ---
  function drawPinkCar(ctx, x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // Asphalt Drop Shadow
    ctx.fillStyle = 'rgba(10, 12, 16, 0.55)';
    ctx.beginPath();
    ctx.ellipse(0, 27, 68, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Far-side tires peeking under chassis
    ctx.fillStyle = '#151518';
    ctx.beginPath();
    ctx.arc(-42, 20, 13, 0, Math.PI * 2);
    ctx.arc(36, 20, 13, 0, Math.PI * 2);
    ctx.fill();

    // Upper Cabin / Roofline
    const roofGrad = ctx.createLinearGradient(0, -34, 0, -4);
    roofGrad.addColorStop(0, '#ffd4e8');
    roofGrad.addColorStop(0.35, '#ff6eb4');
    roofGrad.addColorStop(1, '#c72c74');
    ctx.fillStyle = roofGrad;
    ctx.beginPath();
    ctx.moveTo(-44, -4);
    ctx.bezierCurveTo(-35, -28, -22, -33, -12, -33);
    ctx.lineTo(24, -33);
    ctx.bezierCurveTo(36, -33, 46, -20, 52, -4);
    ctx.closePath();
    ctx.fill();

    // Windows (Dark tinted glass with sky reflection)
    const winGrad = ctx.createLinearGradient(0, -30, 0, -5);
    winGrad.addColorStop(0, '#1e2d3d');
    winGrad.addColorStop(0.45, '#3b5670');
    winGrad.addColorStop(0.5, '#6a90b5');
    winGrad.addColorStop(1, '#233140');
    ctx.fillStyle = winGrad;

    // Front Side Window
    ctx.beginPath();
    ctx.moveTo(-37, -5);
    ctx.bezierCurveTo(-30, -23, -20, -28, -11, -28);
    ctx.lineTo(4, -28);
    ctx.lineTo(4, -5);
    ctx.closePath();
    ctx.fill();

    // Rear Side Window
    ctx.beginPath();
    ctx.moveTo(9, -28);
    ctx.lineTo(23, -28);
    ctx.bezierCurveTo(32, -28, 40, -18, 45, -5);
    ctx.lineTo(9, -5);
    ctx.closePath();
    ctx.fill();

    // Chrome Window Trim
    ctx.strokeStyle = '#f0dae5';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Main Lower Body Chassis (Metallic Pink Paint)
    const bodyGrad = ctx.createLinearGradient(0, -8, 0, 22);
    bodyGrad.addColorStop(0, '#ffb8da');   // Top horizon reflection
    bodyGrad.addColorStop(0.2, '#ff5aa8'); // Mid vibrant pink
    bodyGrad.addColorStop(0.65, '#d61e76');// Deep magenta-pink
    bodyGrad.addColorStop(0.85, '#960e4d');// Lower shadow crease
    bodyGrad.addColorStop(1, '#ff77b7');   // Ground bounce light
    ctx.fillStyle = bodyGrad;

    ctx.beginPath();
    ctx.moveTo(-66, 7);
    ctx.bezierCurveTo(-66, -3, -55, -5, -43, -5);
    ctx.lineTo(52, -5);
    ctx.bezierCurveTo(61, -5, 65, 0, 65, 9);
    ctx.lineTo(64, 19);
    ctx.bezierCurveTo(64, 22, 58, 22, 53, 22);
    ctx.lineTo(-56, 22);
    ctx.bezierCurveTo(-63, 22, -66, 18, -66, 12);
    ctx.closePath();
    ctx.fill();

    // Glossy Specular Highlight Streak along shoulder line
    const glossGrad = ctx.createLinearGradient(-60, 0, 60, 0);
    glossGrad.addColorStop(0, 'rgba(255,255,255,0)');
    glossGrad.addColorStop(0.2, 'rgba(255,240,248,0.65)');
    glossGrad.addColorStop(0.8, 'rgba(255,240,248,0.65)');
    glossGrad.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = glossGrad;
    ctx.fillRect(-58, -2, 116, 3.5);

    // Door Seams & Handle
    ctx.strokeStyle = 'rgba(110, 10, 55, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(6, -5); ctx.lineTo(6, 19);
    ctx.moveTo(-22, -5); ctx.lineTo(-20, 19);
    ctx.stroke();

    // Chrome Door Handles
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(-3, 1, 7, 2.5, 1);
    ctx.roundRect(22, 1, 7, 2.5, 1);
    ctx.fill();

    // Side Mirror (Pink cap)
    ctx.fillStyle = '#e02882';
    ctx.beginPath();
    ctx.ellipse(-34, -4, 5.5, 3.8, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Headlight (Left/Front facing towards the bears)
    const hlGrad = ctx.createRadialGradient(-61, 4, 1, -61, 4, 8);
    hlGrad.addColorStop(0, '#ffffff');
    hlGrad.addColorStop(0.6, '#d8f0ff');
    hlGrad.addColorStop(1, '#79a6d2');
    ctx.fillStyle = hlGrad;
    ctx.beginPath();
    ctx.ellipse(-62, 4, 4.5, 6, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Front Bumper Grille & Foglight
    ctx.fillStyle = '#221c20';
    ctx.beginPath();
    ctx.roundRect(-66, 12, 8, 6, 2);
    ctx.fill();

    // Taillight (Right/Rear)
    ctx.fillStyle = '#ff1a40';
    ctx.beginPath();
    ctx.roundRect(59, 0, 6, 9, 2);
    ctx.fill();
    ctx.fillStyle = '#ff99aa';
    ctx.fillRect(61, 2, 3, 3);

    // Wheel Arch Cutouts
    ctx.fillStyle = '#181015';
    ctx.beginPath();
    ctx.arc(-36, 21, 16.5, Math.PI, 0, false);
    ctx.arc(38, 21, 16.5, Math.PI, 0, false);
    ctx.fill();

    // Tires & Alloy Rims
    [-36, 38].forEach(wx => {
      // Rubber Tire
      ctx.fillStyle = '#1e1f24';
      ctx.beginPath();
      ctx.arc(wx, 21, 14.5, 0, Math.PI * 2);
      ctx.fill();

      // Tire sidewall subtle highlight
      ctx.strokeStyle = '#383a42';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(wx, 21, 12.5, 0, Math.PI * 2);
      ctx.stroke();

      // Alloy Rim Base
      const rimGrad = ctx.createRadialGradient(wx - 2, 19, 1, wx, 21, 10);
      rimGrad.addColorStop(0, '#ffffff');
      rimGrad.addColorStop(0.6, '#cfd4db');
      rimGrad.addColorStop(1, '#7a808a');
      ctx.fillStyle = rimGrad;
      ctx.beginPath();
      ctx.arc(wx, 21, 9.5, 0, Math.PI * 2);
      ctx.fill();

      // Dark Brake Rotor / Spokes Cutout
      ctx.fillStyle = '#2f3238';
      for (let s = 0; s < 5; s++) {
        const ang = (s * Math.PI * 2) / 5 + 0.2;
        ctx.beginPath();
        ctx.arc(wx + Math.cos(ang) * 5.2, 21 + Math.sin(ang) * 5.2, 2.3, 0, Math.PI * 2);
        ctx.fill();
      }

      // Pink Center Cap
      ctx.fillStyle = '#e02882';
      ctx.beginPath();
      ctx.arc(wx, 21, 2.5, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // --- DRAW 7 BEARS ON THE LEFT SIDE ---
  // Ordered back-to-front (by y coordinate) for accurate depth occlusion,
  // while keeping every single bear clearly separated and easily countable.
  const bears = [
    { x: 58,  y: 222, scale: 0.72, flip: false }, // 1: Back-left
    { x: 175, y: 232, scale: 0.75, flip: true  }, // 2: Back-right
    { x: 112, y: 282, scale: 0.80, flip: false }, // 3: Upper-mid center
    { x: 48,  y: 338, scale: 0.85, flip: false }, // 4: Mid-left
    { x: 185, y: 348, scale: 0.87, flip: true  }, // 5: Mid-right
    { x: 108, y: 412, scale: 0.94, flip: false }, // 6: Lower-mid
    { x: 64,  y: 468, scale: 1.00, flip: true  }, // 7: Foreground left
  ];

  bears.forEach((b, i) => {
    drawBear(ctx, b.x, b.y, b.scale, b.flip, i);
  });

  // --- DRAW 4 PINK CARS ON THE RIGHT SIDE ---
  // Clearly parked in the right-hand lot (x >= 360), ordered back-to-front.
  const cars = [
    { x: 375, y: 225, scale: 0.85 }, // 1: Top pink car
    { x: 405, y: 300, scale: 0.92 }, // 2: Second pink car
    { x: 385, y: 382, scale: 1.00 }, // 3: Third pink car
    { x: 412, y: 468, scale: 1.08 }, // 4: Bottom foreground pink car
  ];

  cars.forEach(c => {
    drawPinkCar(ctx, c.x, c.y, c.scale);
  });

  // Foreground small grass tufts & wildflowers on the left for extra realism
  const tuftCoords = [
    [22, 265], [148, 268], [218, 305], [20, 395], [168, 425], [145, 492], [215, 475]
  ];
  tuftCoords.forEach(([tx, ty]) => {
    ctx.strokeStyle = '#7cb518';
    ctx.lineWidth = 1.5;
    for (let j = -3; j <= 3; j++) {
      ctx.beginPath();
      ctx.moveTo(tx + j * 2, ty);
      ctx.lineTo(tx + j * 3.5, ty - 8 - (Math.abs(j) % 3) * 2);
      ctx.stroke();
    }
  });
}