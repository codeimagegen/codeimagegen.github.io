async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background - Sky and distant mountains
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 240);
  skyGrad.addColorStop(0, '#78a7d1');
  skyGrad.addColorStop(0.5, '#b8d5e5');
  skyGrad.addColorStop(1, '#e3edf2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 240);

  // Soft distant clouds
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  const drawCloud = (cx, cy, rw, rh) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rw, rh, 0, 0, Math.PI * 2);
    ctx.ellipse(cx - rw * 0.4, cy + rh * 0.1, rw * 0.6, rh * 0.8, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + rw * 0.4, cy + rh * 0.1, rw * 0.7, rh * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  drawCloud(120, 60, 70, 22);
  drawCloud(340, 45, 90, 26);
  drawCloud(460, 80, 50, 18);

  // Distant mountain ranges
  const drawMountains = (yBase, color, points) => {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, yBase);
    points.forEach(([x, y]) => ctx.lineTo(x, y));
    ctx.lineTo(512, yBase);
    ctx.closePath();
    ctx.fill();
  };

  drawMountains(190, '#7793a3', [
    [0, 140], [60, 110], [130, 135], [210, 95], [290, 130],
    [370, 100], [440, 125], [512, 105]
  ]);

  drawMountains(210, '#537563', [
    [0, 160], [80, 135], [160, 155], [240, 130], [320, 150],
    [400, 135], [480, 150], [512, 142]
  ]);

  // Pine tree ridge
  ctx.fillStyle = '#2d4734';
  for (let x = 0; x < 512; x += 6) {
    const th = 12 + Math.sin(x * 0.05) * 6 + Math.cos(x * 0.13) * 4;
    ctx.beginPath();
    ctx.moveTo(x, 175);
    ctx.lineTo(x + 3, 175 - th);
    ctx.lineTo(x + 6, 175);
    ctx.fill();
  }

  // Ground Meadow (left) & Paved Road (right)
  // Meadow base
  const meadowGrad = ctx.createLinearGradient(0, 170, 0, 512);
  meadowGrad.addColorStop(0, '#5a7837');
  meadowGrad.addColorStop(0.3, '#4d6d2e');
  meadowGrad.addColorStop(0.7, '#425f24');
  meadowGrad.addColorStop(1, '#344e1a');
  ctx.fillStyle = meadowGrad;
  ctx.fillRect(0, 170, 512, 342);

  // Scenic road on the right side
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(270, 175);
  ctx.quadraticCurveTo(280, 300, 240, 512);
  ctx.lineTo(512, 512);
  ctx.lineTo(512, 175);
  ctx.closePath();
  ctx.clip();

  // Asphalt gradient
  const roadGrad = ctx.createLinearGradient(250, 200, 512, 512);
  roadGrad.addColorStop(0, '#4a4d50');
  roadGrad.addColorStop(0.5, '#3b3e42');
  roadGrad.addColorStop(1, '#2c2e30');
  ctx.fillStyle = roadGrad;
  ctx.fillRect(200, 170, 320, 342);

  // Road edge gravel shoulder
  ctx.strokeStyle = '#857e6c';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(270, 175);
  ctx.quadraticCurveTo(280, 300, 240, 512);
  ctx.stroke();

  // Road center dash line
  ctx.strokeStyle = '#e5c158';
  ctx.lineWidth = 3;
  ctx.setLineDash([16, 14]);
  ctx.beginPath();
  ctx.moveTo(380, 175);
  ctx.quadraticCurveTo(395, 300, 375, 512);
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.restore();

  // Grass tufts / flowers along the border and field
  const drawGrassPatch = (gx, gy, count, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < count; i++) {
      const h = 5 + Math.random() * 8;
      const lean = (Math.random() - 0.5) * 6;
      ctx.beginPath();
      ctx.moveTo(gx + (i - count / 2) * 2, gy);
      ctx.quadraticCurveTo(gx + lean, gy - h * 0.6, gx + lean * 1.5, gy - h);
      ctx.stroke();
    }
  };

  for (let i = 0; i < 70; i++) {
    const rx = 15 + Math.random() * 240;
    const ry = 180 + Math.random() * 320;
    drawGrassPatch(rx, ry, 4, '#6a9138');
    if (Math.random() > 0.6) {
      ctx.fillStyle = Math.random() > 0.5 ? '#fff385' : '#fcedef';
      ctx.beginPath();
      ctx.arc(rx, ry - 7, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // --- DRAWING BEARS (Total 7 bears on the left) ---
  function drawBear(x, y, scale, type, facingRight = true) {
    ctx.save();
    ctx.translate(x, y);
    if (!facingRight) ctx.scale(-1, 1);
    ctx.scale(scale, scale);

    // Bear colors
    const darkFur = '#382313';
    const mainFur = '#54371e';
    const lightFur = '#7a5432';
    const muzzleCol = '#b58e65';

    // Drop shadow
    ctx.beginPath();
    ctx.ellipse(0, 5, 35, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(15, 25, 10, 0.45)';
    ctx.fill();

    if (type === 'standing_tall') {
      // Bear standing on hind legs
      // Hind legs
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-12, -5, 10, 18, 0.1, 0, Math.PI * 2);
      ctx.ellipse(12, -5, 10, 18, -0.1, 0, Math.PI * 2);
      ctx.fill();
      // Feet
      ctx.beginPath();
      ctx.ellipse(-14, 6, 12, 6, 0, 0, Math.PI * 2);
      ctx.ellipse(14, 6, 12, 6, 0, 0, Math.PI * 2);
      ctx.fill();

      // Big belly body
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(0, -38, 22, 34, 0, 0, Math.PI * 2);
      ctx.fill();
      // Chest highlight
      ctx.fillStyle = lightFur;
      ctx.beginPath();
      ctx.ellipse(0, -42, 14, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Arms raised/resting
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-18, -48, 8, 16, 0.4, 0, Math.PI * 2);
      ctx.ellipse(18, -48, 8, 16, -0.4, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.arc(0, -78, 16, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.arc(-13, -90, 6, 0, Math.PI * 2);
      ctx.arc(13, -90, 6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#221208';
      ctx.beginPath();
      ctx.arc(-13, -90, 3, 0, Math.PI * 2);
      ctx.arc(13, -90, 3, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle
      ctx.fillStyle = muzzleCol;
      ctx.beginPath();
      ctx.ellipse(3, -74, 9, 7, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Nose
      ctx.fillStyle = '#110b07';
      ctx.beginPath();
      ctx.ellipse(7, -76, 3.5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
      // Eyes
      ctx.beginPath();
      ctx.arc(-4, -80, 2.2, 0, Math.PI * 2);
      ctx.arc(5, -81, 2.2, 0, Math.PI * 2);
      ctx.fill();

    } else if (type === 'sitting') {
      // Sitting bear
      // Haunches
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-18, -8, 16, 18, -0.2, 0, Math.PI * 2);
      ctx.ellipse(14, -6, 14, 16, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Big body
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(0, -26, 24, 25, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Front paws planted
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-5, -6, 7, 18, 0, 0, Math.PI * 2);
      ctx.ellipse(10, -6, 7, 18, 0.05, 0, Math.PI * 2);
      ctx.fill();

      // Head
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.arc(8, -52, 16, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.arc(0, -64, 5.5, 0, Math.PI * 2);
      ctx.arc(16, -64, 5.5, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle pointing right
      ctx.fillStyle = muzzleCol;
      ctx.beginPath();
      ctx.ellipse(18, -50, 9, 7, 0, 0, Math.PI * 2);
      ctx.fill();
      // Nose
      ctx.fillStyle = '#110b07';
      ctx.beginPath();
      ctx.arc(24, -51, 3, 0, Math.PI * 2);
      ctx.fill();
      // Eye
      ctx.beginPath();
      ctx.arc(11, -56, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(11.5, -56.5, 0.8, 0, Math.PI * 2);
      ctx.fill();

    } else if (type === 'graze') {
      // Bear with head down grazing/sniffing
      // Back legs
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-28, -12, 10, 20, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Body & shoulder hump
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(-10, -22, 28, 18, -0.15, 0, Math.PI * 2);
      ctx.fill();
      // Shoulder hump
      ctx.beginPath();
      ctx.arc(0, -26, 15, 0, Math.PI * 2);
      ctx.fill();

      // Front legs
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(6, -8, 8, 18, 0.2, 0, Math.PI * 2);
      ctx.ellipse(-6, -6, 8, 17, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Head lowered
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(22, -12, 14, 11, 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.arc(15, -22, 5, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle to the ground
      ctx.fillStyle = muzzleCol;
      ctx.beginPath();
      ctx.ellipse(32, -6, 8, 6, 0.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#110b07';
      ctx.beginPath();
      ctx.arc(37, -4, 2.5, 0, Math.PI * 2);
      ctx.fill();
      // Eye
      ctx.beginPath();
      ctx.arc(22, -15, 2, 0, Math.PI * 2);
      ctx.fill();

    } else {
      // Walking / standing on four legs
      // Far legs
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-22, -10, 9, 20, 0.15, 0, Math.PI * 2);
      ctx.ellipse(18, -10, 8, 20, -0.2, 0, Math.PI * 2);
      ctx.fill();

      // Body
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(-5, -24, 32, 22, -0.05, 0, Math.PI * 2);
      ctx.fill();

      // Distinct grizzly shoulder hump
      ctx.beginPath();
      ctx.ellipse(10, -32, 16, 14, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Rump
      ctx.beginPath();
      ctx.ellipse(-22, -26, 17, 18, 0, 0, Math.PI * 2);
      ctx.fill();

      // Near legs
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.ellipse(-14, -8, 9, 21, -0.1, 0, Math.PI * 2);
      ctx.ellipse(26, -8, 9, 21, 0.1, 0, Math.PI * 2);
      ctx.fill();
      // Paws
      ctx.fillStyle = '#22150b';
      ctx.beginPath();
      ctx.ellipse(-14, 7, 10, 5, 0, 0, Math.PI * 2);
      ctx.ellipse(28, 7, 10, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Head & neck
      ctx.fillStyle = mainFur;
      ctx.beginPath();
      ctx.ellipse(32, -30, 16, 14, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Ears
      ctx.fillStyle = darkFur;
      ctx.beginPath();
      ctx.arc(26, -42, 5.5, 0, Math.PI * 2);
      ctx.arc(36, -43, 5, 0, Math.PI * 2);
      ctx.fill();

      // Muzzle
      ctx.fillStyle = muzzleCol;
      ctx.beginPath();
      ctx.ellipse(45, -27, 10, 7.5, 0.05, 0, Math.PI * 2);
      ctx.fill();

      // Nose
      ctx.fillStyle = '#110b07';
      ctx.beginPath();
      ctx.ellipse(52, -27, 3.5, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eye
      ctx.fillStyle = '#0f0803';
      ctx.beginPath();
      ctx.arc(36, -34, 2.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(37, -34.8, 0.8, 0, Math.PI * 2);
      ctx.fill();

      // Fur highlight streaks
      ctx.strokeStyle = lightFur;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(-10, -32);
      ctx.lineTo(8, -34);
      ctx.moveTo(-20, -24);
      ctx.lineTo(0, -22);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Draw exactly 7 Bears on the left, arranged in natural depth
  // 1. Distant small bear cub strolling (top-left)
  drawBear(55, 215, 0.42, 'walking', true);

  // 2. Distant bear grazing (mid-distance upper)
  drawBear(130, 230, 0.48, 'graze', true);

  // 3. Young bear standing on hind legs looking towards the road
  drawBear(195, 275, 0.58, 'standing_tall', true);

  // 4. Bear foraging mid-left
  drawBear(70, 310, 0.68, 'graze', false);

  // 5. Large bear walking towards the road
  drawBear(210, 360, 0.78, 'walking', true);

  // 6. Bear sitting calmly watching
  drawBear(145, 435, 0.95, 'sitting', true);

  // 7. Foreground big grizzly walking majestically (bottom-left)
  drawBear(55, 460, 1.05, 'walking', true);


  // --- DRAWING CARS (Total 4 pink cars on the right) ---
  function drawPinkCar(x, y, scale, carType, colors) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    const { bodyMain, bodyDark, bodyLight, glassCol, wheelRim } = colors;

    // Contact shadow
    const shadowGrad = ctx.createRadialGradient(0, 16, 10, 0, 16, 75);
    shadowGrad.addColorStop(0, 'rgba(0, 0, 0, 0.65)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(0, 16, 75, 18, 0, 0, Math.PI * 2);
    ctx.fill();

    // Wheels function
    const drawWheel = (wx, wy, r) => {
      // Tire
      ctx.fillStyle = '#1c1c1f';
      ctx.beginPath();
      ctx.ellipse(wx, wy, r, r * 0.95, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rim outer
      ctx.fillStyle = '#444';
      ctx.beginPath();
      ctx.arc(wx, wy, r * 0.62, 0, Math.PI * 2);
      ctx.fill();

      // Rim alloy chrome
      ctx.fillStyle = wheelRim;
      ctx.beginPath();
      ctx.arc(wx, wy, r * 0.5, 0, Math.PI * 2);
      ctx.fill();

      // Spokes & hub
      ctx.fillStyle = '#222';
      for (let a = 0; a < 5; a++) {
        const ang = (a * Math.PI * 2) / 5;
        ctx.beginPath();
        ctx.arc(wx + Math.cos(ang) * (r * 0.3), wy + Math.sin(ang) * (r * 0.3), r * 0.12, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = '#ddd';
      ctx.beginPath();
      ctx.arc(wx, wy, r * 0.15, 0, Math.PI * 2);
      ctx.fill();
    };

    if (carType === 'coupe') {
      // Sleek Modern Pink Coupe / Sports Car
      // Body lower base
      const carGrad = ctx.createLinearGradient(-65, -15, 65, 15);
      carGrad.addColorStop(0, bodyLight);
      carGrad.addColorStop(0.4, bodyMain);
      carGrad.addColorStop(1, bodyDark);

      // Car body shape
      ctx.beginPath();
      ctx.moveTo(-65, 8); // rear bumper
      ctx.quadraticCurveTo(-66, -2, -58, -6); // rear quarter
      ctx.lineTo(-38, -10); // trunk
      ctx.quadraticCurveTo(-26, -28, -6, -28); // roofline
      ctx.lineTo(18, -26); // windshield top
      ctx.quadraticCurveTo(34, -14, 46, -7); // hood slope
      ctx.lineTo(62, -2); // nose top
      ctx.quadraticCurveTo(68, 5, 66, 10); // front bumper
      ctx.lineTo(-65, 8);
      ctx.closePath();
      ctx.fillStyle = carGrad;
      ctx.fill();

      // Cabin / Greenhouse Glass
      ctx.beginPath();
      ctx.moveTo(-32, -9);
      ctx.quadraticCurveTo(-22, -25, -5, -25);
      ctx.lineTo(16, -23);
      ctx.quadraticCurveTo(28, -12, 38, -8);
      ctx.closePath();
      ctx.fillStyle = glassCol;
      ctx.fill();

      // Window pillar
      ctx.strokeStyle = bodyMain;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-2, -25);
      ctx.lineTo(-2, -8);
      ctx.stroke();

      // Glass reflection highlight
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(-16, -22);
      ctx.lineTo(10, -22);
      ctx.stroke();

      // Metallic hood and shoulder highlight streak
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-50, -4);
      ctx.lineTo(55, -2);
      ctx.stroke();

      // Door line & door handle
      ctx.strokeStyle = bodyDark;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(-6, -7);
      ctx.lineTo(-6, 7);
      ctx.lineTo(14, 7);
      ctx.stroke();
      // Handle
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(2, -1, 5, 1.6);

      // Side mirror
      ctx.fillStyle = bodyMain;
      ctx.beginPath();
      ctx.ellipse(22, -10, 4.5, 2.5, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Headlight
      ctx.fillStyle = '#fff9db';
      ctx.beginPath();
      ctx.ellipse(60, 1, 5, 3, 0.2, 0, Math.PI * 2);
      ctx.fill();
      // Headlight glow
      ctx.fillStyle = 'rgba(255, 255, 210, 0.4)';
      ctx.beginPath();
      ctx.arc(63, 1, 7, 0, Math.PI * 2);
      ctx.fill();

      // Taillight
      ctx.fillStyle = '#d32f2f';
      ctx.beginPath();
      ctx.ellipse(-63, 0, 3, 4, 0, 0, Math.PI * 2);
      ctx.fill();

      // Wheel arches & wheels
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-40, 10, 15, Math.PI, 0);
      ctx.arc(42, 10, 15, Math.PI, 0);
      ctx.fill();

      drawWheel(-40, 11, 13);
      drawWheel(42, 11, 13);

    } else if (carType === 'convertible') {
      // Retro / Classic Pink Roadster Convertible
      const carGrad = ctx.createLinearGradient(-60, -10, 60, 15);
      carGrad.addColorStop(0, bodyLight);
      carGrad.addColorStop(0.5, bodyMain);
      carGrad.addColorStop(1, bodyDark);

      // Curvaceous classic body
      ctx.beginPath();
      ctx.moveTo(-58, 8);
      ctx.quadraticCurveTo(-60, -6, -45, -9);
      ctx.lineTo(-20, -10);
      ctx.quadraticCurveTo(-15, -4, -10, -4); // open interior tub
      ctx.lineTo(15, -4);
      ctx.lineTo(20, -9);
      ctx.quadraticCurveTo(45, -8, 58, 2);
      ctx.quadraticCurveTo(62, 7, 58, 10);
      ctx.lineTo(-58, 8);
      ctx.closePath();
      ctx.fillStyle = carGrad;
      ctx.fill();

      // Interior upholstery (cream/tan leather)
      ctx.fillStyle = '#f3e5ab';
      ctx.beginPath();
      ctx.ellipse(-8, -5, 12, 5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Headrests / steering wheel
      ctx.fillStyle = '#dfcca0';
      ctx.beginPath();
      ctx.ellipse(-14, -10, 4, 6, 0.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#333';
      ctx.beginPath();
      ctx.arc(6, -8, 4, 0, Math.PI * 2);
      ctx.stroke();

      // Windshield (chrome framed slant)
      ctx.strokeStyle = '#e0e0e0';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(14, -4);
      ctx.lineTo(8, -20);
      ctx.lineTo(2, -20);
      ctx.stroke();

      ctx.fillStyle = 'rgba(180, 225, 255, 0.45)';
      ctx.beginPath();
      ctx.moveTo(14, -4);
      ctx.lineTo(8, -20);
      ctx.lineTo(-2, -20);
      ctx.lineTo(4, -4);
      ctx.closePath();
      ctx.fill();

      // Chrome bumper & side stripe
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-55, 3);
      ctx.lineTo(55, 3);
      ctx.stroke();

      // Chrome vintage headlamp
      ctx.fillStyle = '#fffce0';
      ctx.beginPath();
      ctx.arc(57, 0, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#ccc';
      ctx.lineWidth = 1.5;
      ctx.stroke();

      // Wheel arches & classic white-wall wheels
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-36, 9, 14, Math.PI, 0);
      ctx.arc(38, 9, 14, Math.PI, 0);
      ctx.fill();

      drawWheel(-36, 10, 12);
      drawWheel(38, 10, 12);

    } else if (carType === 'suv') {
      // Modern Pink Compact SUV / Hatchback
      const carGrad = ctx.createLinearGradient(-55, -20, 55, 20);
      carGrad.addColorStop(0, bodyLight);
      carGrad.addColorStop(0.5, bodyMain);
      carGrad.addColorStop(1, bodyDark);

      ctx.beginPath();
      ctx.moveTo(-52, 9);
      ctx.lineTo(-54, -14); // upright hatchback rear
      ctx.lineTo(-28, -27); // roof
      ctx.lineTo(10, -27);
      ctx.quadraticCurveTo(25, -18, 38, -8); // windshield & hood
      ctx.lineTo(55, -2);
      ctx.quadraticCurveTo(58, 6, 54, 11);
      ctx.lineTo(-52, 9);
      ctx.closePath();
      ctx.fillStyle = carGrad;
      ctx.fill();

      // Roof rails
      ctx.strokeStyle = '#333';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-24, -29);
      ctx.lineTo(8, -29);
      ctx.stroke();

      // Windows
      ctx.fillStyle = glassCol;
      ctx.beginPath();
      ctx.moveTo(-48, -14);
      ctx.lineTo(-26, -24);
      ctx.lineTo(8, -24);
      ctx.lineTo(24, -10);
      ctx.lineTo(-48, -10);
      ctx.closePath();
      ctx.fill();

      // Window pillars
      ctx.strokeStyle = bodyMain;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(-28, -24);
      ctx.lineTo(-28, -10);
      ctx.moveTo(-8, -24);
      ctx.lineTo(-8, -10);
      ctx.stroke();

      // Body cladding (lower grey trim for SUV)
      ctx.fillStyle = '#2d2d30';
      ctx.fillRect(-52, 7, 106, 4);

      // Headlight
      ctx.fillStyle = '#fffedb';
      ctx.beginPath();
      ctx.ellipse(50, -1, 5, 3.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Wheels
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-34, 11, 15, Math.PI, 0);
      ctx.arc(36, 11, 15, Math.PI, 0);
      ctx.fill();

      drawWheel(-34, 11, 13);
      drawWheel(36, 11, 13);

    } else {
      // Modern Pink Sedan
      const carGrad = ctx.createLinearGradient(-50, -15, 50, 15);
      carGrad.addColorStop(0, bodyLight);
      carGrad.addColorStop(0.5, bodyMain);
      carGrad.addColorStop(1, bodyDark);

      ctx.beginPath();
      ctx.moveTo(-52, 8);
      ctx.quadraticCurveTo(-54, -2, -45, -5);
      ctx.lineTo(-26, -7);
      ctx.quadraticCurveTo(-16, -22, 2, -22);
      ctx.lineTo(16, -21);
      ctx.quadraticCurveTo(28, -10, 38, -6);
      ctx.lineTo(50, -1);
      ctx.quadraticCurveTo(55, 6, 51, 9);
      ctx.lineTo(-52, 8);
      ctx.closePath();
      ctx.fillStyle = carGrad;
      ctx.fill();

      // Windows
      ctx.fillStyle = glassCol;
      ctx.beginPath();
      ctx.moveTo(-22, -7);
      ctx.quadraticCurveTo(-14, -19, 0, -19);
      ctx.lineTo(14, -19);
      ctx.quadraticCurveTo(24, -9, 32, -7);
      ctx.closePath();
      ctx.fill();

      ctx.strokeStyle = bodyMain;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(3, -19);
      ctx.lineTo(3, -7);
      ctx.stroke();

      // Headlight
      ctx.fillStyle = '#fffdda';
      ctx.beginPath();
      ctx.ellipse(47, 1, 4, 2.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Wheels
      ctx.fillStyle = '#111';
      ctx.beginPath();
      ctx.arc(-32, 9, 13, Math.PI, 0);
      ctx.arc(33, 9, 13, Math.PI, 0);
      ctx.fill();

      drawWheel(-32, 9, 11);
      drawWheel(33, 9, 11);
    }

    ctx.restore();
  }

  // Draw exactly 4 Pink Cars along the right-hand road/shoulder
  // Distinct shades of realistic pink automotive paints
  // 1. Distant pink sedan (highest up)
  drawPinkCar(385, 215, 0.58, 'sedan', {
    bodyMain: '#e75480',
    bodyDark: '#ab2752',
    bodyLight: '#ffa3bf',
    glassCol: 'rgba(75, 110, 140, 0.85)',
    wheelRim: '#d1d5db'
  });

  // 2. Mid-distance pink SUV / crossover
  drawPinkCar(400, 285, 0.74, 'suv', {
    bodyMain: '#f06292',
    bodyDark: '#b83363',
    bodyLight: '#ffb2cc',
    glassCol: 'rgba(50, 75, 100, 0.85)',
    wheelRim: '#e5e7eb'
  });

  // 3. Mid-foreground classic vintage roadster in soft pastel pink
  drawPinkCar(420, 368, 0.92, 'convertible', {
    bodyMain: '#f48fb1',
    bodyDark: '#c25e82',
    bodyLight: '#ffc1d6',
    glassCol: 'rgba(140, 190, 220, 0.6)',
    wheelRim: '#f3f4f6'
  });

  // 4. Foreground sleek sports coupe in vivid metallic magenta-pink
  drawPinkCar(415, 458, 1.12, 'coupe', {
    bodyMain: '#ec407a',
    bodyDark: '#ad1457',
    bodyLight: '#ff80ab',
    glassCol: 'rgba(30, 50, 70, 0.9)',
    wheelRim: '#f9fafb'
  });

  // Foreground environmental embellishments (grass blades over paws and road curb)
  ctx.strokeStyle = '#43611d';
  ctx.lineWidth = 2;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 260;
    const y = 490 + Math.random() * 22;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (Math.random() - 0.5) * 8, y - 12, x + (Math.random() - 0.5) * 15, y - 20);
    ctx.stroke();
  }
}