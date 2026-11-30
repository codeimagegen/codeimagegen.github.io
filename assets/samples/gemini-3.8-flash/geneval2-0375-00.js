async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.style.width = width + 'px';
  canvas.style.height = height + 'px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // --- ENVIRONMENT & BACKGROUND ---
  function drawSky() {
    const sky = ctx.createLinearGradient(0, 0, 0, 300);
    sky.addColorStop(0, '#5a82a6');
    sky.addColorStop(0.4, '#8faec4');
    sky.addColorStop(0.7, '#d6c8aa');
    sky.addColorStop(1, '#f1cf88');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, 512, 320);

    // Warm sun haze
    const sunGrad = ctx.createRadialGradient(380, 110, 10, 380, 110, 220);
    sunGrad.addColorStop(0, 'rgba(255, 245, 210, 0.6)');
    sunGrad.addColorStop(0.3, 'rgba(255, 230, 170, 0.25)');
    sunGrad.addColorStop(1, 'rgba(255, 210, 140, 0)');
    ctx.fillStyle = sunGrad;
    ctx.fillRect(0, 0, 512, 320);

    // Soft clouds
    ctx.save();
    ctx.fillStyle = 'rgba(255, 250, 240, 0.28)';
    for (let i = 0; i < 6; i++) {
      const cx = 60 + i * 80;
      const cy = 60 + (i % 3) * 22;
      ctx.beginPath();
      ctx.ellipse(cx, cy, 55 + (i * 7) % 30, 14, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawMountains() {
    ctx.save();
    ctx.fillStyle = '#8f8ea1';
    ctx.beginPath();
    ctx.moveTo(0, 240);
    ctx.lineTo(70, 215);
    ctx.lineTo(160, 230);
    ctx.lineTo(240, 205);
    ctx.lineTo(310, 225);
    ctx.lineTo(410, 195);
    ctx.lineTo(480, 218);
    ctx.lineTo(512, 210);
    ctx.lineTo(512, 260);
    ctx.lineTo(0, 260);
    ctx.closePath();
    ctx.fill();

    // Mist layer over mountains
    const mist = ctx.createLinearGradient(0, 190, 0, 260);
    mist.addColorStop(0, 'rgba(240, 210, 160, 0.1)');
    mist.addColorStop(1, 'rgba(230, 200, 140, 0.65)');
    ctx.fillStyle = mist;
    ctx.fillRect(0, 190, 512, 70);
    ctx.restore();
  }

  function drawSavannaBackground() {
    // Distant ridge
    const ridge = ctx.createLinearGradient(0, 230, 0, 280);
    ridge.addColorStop(0, '#af9c68');
    ridge.addColorStop(1, '#8c7743');
    ctx.fillStyle = ridge;
    ctx.beginPath();
    ctx.moveTo(0, 245);
    ctx.bezierCurveTo(120, 238, 220, 248, 320, 240);
    ctx.bezierCurveTo(400, 235, 470, 242, 512, 238);
    ctx.lineTo(512, 280);
    ctx.lineTo(0, 280);
    ctx.closePath();
    ctx.fill();

    // Distant acacia trees
    drawAcacia(80, 238, 0.35);
    drawAcacia(125, 240, 0.28);
    drawAcacia(310, 236, 0.4);
    drawAcacia(465, 235, 0.3);

    // Main plains ground
    const plains = ctx.createLinearGradient(0, 250, 0, 512);
    plains.addColorStop(0, '#b89c52');
    plains.addColorStop(0.2, '#c4a654');
    plains.addColorStop(0.5, '#ab8b3c');
    plains.addColorStop(1, '#7a5e22');
    ctx.fillStyle = plains;
    ctx.fillRect(0, 250, 512, 262);

    // Midground Acacia
    drawAcacia(40, 245, 0.75);
    drawAcacia(485, 252, 0.85);

    // Texture the ground with grass strokes
    ctx.save();
    for (let i = 0; i < 450; i++) {
      const gx = (i * 37) % 512;
      const gy = 260 + ((i * 19) % 245);
      const len = 3 + (gy - 250) * 0.045;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(215, 185, 95, 0.5)' : 'rgba(120, 95, 35, 0.4)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.lineTo(gx + (i % 3 - 1) * 2, gy - len);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAcacia(x, y, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.strokeStyle = '#43341c';
    ctx.fillStyle = '#3f4422';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';

    // Trunk
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-4, -25, -2, -45);
    ctx.quadraticCurveTo(2, -60, 6, -75);
    ctx.stroke();

    // Branches
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-2, -45);
    ctx.quadraticCurveTo(-18, -60, -32, -72);
    ctx.moveTo(2, -58);
    ctx.quadraticCurveTo(22, -68, 38, -74);
    ctx.stroke();

    // Flat canopy pads
    const pads = [
      { bx: 8, by: -80, w: 42, h: 9 },
      { bx: -28, by: -75, w: 30, h: 7 },
      { bx: 34, by: -77, w: 28, h: 7 },
      { bx: -6, by: -86, w: 35, h: 8 }
    ];

    pads.forEach(p => {
      ctx.beginPath();
      ctx.ellipse(p.bx, p.by, p.w, p.h, 0, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // --- ANIMAL HELPERS ---
  function drawGroundShadow(x, y, radX, radY) {
    ctx.save();
    const grad = ctx.createRadialGradient(x, y, 2, x, y, radX);
    grad.addColorStop(0, 'rgba(40, 30, 10, 0.65)');
    grad.addColorStop(0.5, 'rgba(40, 30, 10, 0.35)');
    grad.addColorStop(1, 'rgba(40, 30, 10, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(x, y, radX, radY, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // --- REALISTIC YELLOW ZEBRA ---
  // A zebra with rich golden-yellow coat and crisp dark brown / black stripes
  function drawYellowZebra(x, y, scale, flip = false, headTurn = 0) {
    ctx.save();
    ctx.translate(x, y);
    if (flip) ctx.scale(-scale, scale);
    else ctx.scale(scale, scale);

    drawGroundShadow(25, 68, 55, 14);

    // Colors
    const yellowBase = '#eec238';
    const yellowShade = '#c9991e';
    const yellowHighlight = '#fae06d';
    const stripeColor = '#241a13';
    const darkMuzzle = '#2b211a';

    // Tail
    ctx.save();
    ctx.strokeStyle = yellowBase;
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(-50, -5);
    ctx.quadraticCurveTo(-62, 18, -58, 42);
    ctx.stroke();

    // Tail tuft
    ctx.fillStyle = stripeColor;
    ctx.beginPath();
    ctx.moveTo(-58, 38);
    ctx.quadraticCurveTo(-64, 52, -54, 58);
    ctx.quadraticCurveTo(-52, 45, -58, 38);
    ctx.fill();
    ctx.restore();

    // Back legs (far)
    drawZebraLeg(-42, 10, 65, true, yellowShade, stripeColor);
    drawZebraLeg(22, 10, 64, true, yellowShade, stripeColor);

    // Zebra Torso path
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-45, -12); // rump top
    ctx.bezierCurveTo(-58, -5, -55, 20, -38, 22); // buttocks
    ctx.bezierCurveTo(-20, 24, -10, 20, 5, 21); // belly
    ctx.bezierCurveTo(22, 22, 38, 20, 38, 5); // chest
    ctx.bezierCurveTo(42, -15, 32, -30, 20, -42); // neck base front
    ctx.bezierCurveTo( headTurn * 8 + 14, -68, headTurn * 10 + 2, -75, -5 + headTurn * 5, -82); // neck crest
    ctx.bezierCurveTo(-15, -60, -2, -38, -5, -20); // withers
    ctx.bezierCurveTo(-20, -22, -35, -20, -45, -12); // back dip
    ctx.closePath();

    // Yellow gradient fill for 3D form
    const bodyGrad = ctx.createLinearGradient(-30, -50, 0, 30);
    bodyGrad.addColorStop(0, yellowHighlight);
    bodyGrad.addColorStop(0.4, yellowBase);
    bodyGrad.addColorStop(1, yellowShade);
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Clip stripes to body
    ctx.clip();

    // Draw zebra stripes on torso and neck
    ctx.strokeStyle = stripeColor;
    ctx.lineCap = 'round';

    // Rump concentric curved stripes
    for (let i = 0; i < 7; i++) {
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(-42, 12, 14 + i * 7.5, -Math.PI * 0.7, 0.1);
      ctx.stroke();
    }

    // Belly & Barrel vertical stripes
    for (let i = 0; i < 9; i++) {
      ctx.lineWidth = 3.2;
      const sx = -22 + i * 6.5;
      ctx.beginPath();
      ctx.moveTo(sx, -22);
      ctx.quadraticCurveTo(sx + (i % 2 ? 3 : -2), 0, sx - 2, 23);
      ctx.stroke();
    }

    // Shoulder & Neck stripes
    for (let i = 0; i < 8; i++) {
      ctx.lineWidth = 3.4;
      const ny = -25 - i * 7.5;
      ctx.beginPath();
      ctx.moveTo(32 - i * 3.5, ny + 12);
      ctx.quadraticCurveTo(15 - i * 2, ny - 4, -5 + i * 0.5 + headTurn * 3, ny - 10);
      ctx.stroke();
    }
    ctx.restore();

    // Foreground Legs
    drawZebraLeg(-34, 12, 68, false, yellowBase, stripeColor);
    drawZebraLeg(32, 11, 68, false, yellowBase, stripeColor);

    // Neck Mane (erect zebra mane with black & yellow tufts)
    ctx.save();
    for (let i = 0; i < 14; i++) {
      const t = i / 13;
      const mx = -5 + t * 24 + headTurn * 4;
      const my = -82 + t * 48;
      ctx.strokeStyle = i % 2 === 0 ? stripeColor : yellowHighlight;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(mx, my);
      ctx.lineTo(mx - 8, my - 6);
      ctx.stroke();
    }
    ctx.restore();

    // Head
    ctx.save();
    const hx = -6 + headTurn * 8;
    const hy = -84;

    // Head shape
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 22);
    ctx.bezierCurveTo(hx + 12, hy + 10, hx + 18, hy - 4, hx + 12, hy - 14); // forehead
    ctx.bezierCurveTo(hx + 8, hy - 18, hx - 4, hy - 16, hx - 12, hy - 4); // brow to cheek
    ctx.bezierCurveTo(hx - 18, hy + 10, hx - 12, hy + 26, hx - 4, hy + 28); // jaw curve
    ctx.closePath();
    ctx.fillStyle = yellowBase;
    ctx.fill();

    // Muzzle extending downward/forward
    ctx.beginPath();
    ctx.moveTo(hx + 12, hy - 12);
    ctx.lineTo(hx + 28, hy + 4);
    ctx.bezierCurveTo(hx + 30, hy + 12, hx + 24, hy + 18, hx + 14, hy + 16);
    ctx.lineTo(hx + 4, hy + 12);
    ctx.closePath();
    ctx.fillStyle = yellowBase;
    ctx.fill();

    // Dark velvety muzzle tip
    ctx.beginPath();
    ctx.ellipse(hx + 22, hy + 10, 7, 5.5, 0.4, 0, Math.PI * 2);
    ctx.fillStyle = darkMuzzle;
    ctx.fill();

    // Nostril
    ctx.fillStyle = '#0f0a07';
    ctx.beginPath();
    ctx.ellipse(hx + 24, hy + 8, 1.8, 1, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Head stripes
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(hx + 8, hy + 22);
    ctx.lineTo(hx + 12, hy - 14);
    ctx.lineTo(hx - 12, hy - 4);
    ctx.lineTo(hx - 4, hy + 28);
    ctx.closePath();
    ctx.clip();

    ctx.strokeStyle = stripeColor;
    ctx.lineWidth = 2.2;
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.moveTo(hx - 14 + s * 5, hy + 24 - s * 2);
      ctx.lineTo(hx + 10, hy - 10 + s * 4);
      ctx.stroke();
    }
    ctx.restore();

    // Eye
    ctx.fillStyle = '#1c120a';
    ctx.beginPath();
    ctx.ellipse(hx + 2, hy - 3, 3.2, 2.2, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(hx + 2.8, hy - 4, 0.8, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    drawZebraEar(hx - 5, hy - 18, -0.2, yellowBase, stripeColor);
    drawZebraEar(hx + 3, hy - 19, 0.15, yellowHighlight, stripeColor);

    ctx.restore();
    ctx.restore();
  }

  function drawZebraEar(ex, ey, rot, baseCol, stripeCol) {
    ctx.save();
    ctx.translate(ex, ey);
    ctx.rotate(rot);

    ctx.beginPath();
    ctx.ellipse(0, 0, 4.5, 11, 0, 0, Math.PI * 2);
    ctx.fillStyle = baseCol;
    ctx.fill();

    // Dark tip & inner ear
    ctx.beginPath();
    ctx.ellipse(0, -5, 3.5, 5, 0, 0, Math.PI * 2);
    ctx.fillStyle = stripeCol;
    ctx.fill();

    ctx.restore();
  }

  function drawZebraLeg(lx, ly, length, isFar, baseCol, stripeCol) {
    ctx.save();
    ctx.translate(lx, ly);

    ctx.strokeStyle = baseCol;
    ctx.lineWidth = isFar ? 6 : 7;
    ctx.lineCap = 'round';

    // Leg joints
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(isFar ? -2 : 1, length * 0.45);
    ctx.lineTo(isFar ? -1 : 2, length * 0.88);
    ctx.lineTo(isFar ? 0 : 3, length);
    ctx.stroke();

    // Leg stripes
    ctx.strokeStyle = stripeCol;
    ctx.lineWidth = 2.2;
    const steps = 7;
    for (let i = 1; i < steps; i++) {
      const sy = (length / steps) * i;
      ctx.beginPath();
      ctx.moveTo(-3, sy);
      ctx.lineTo(4, sy - 1);
      ctx.stroke();
    }

    // Hoof
    ctx.fillStyle = '#221914';
    ctx.beginPath();
    ctx.polygon = ctx.fillRect(-2, length - 1, isFar ? 6 : 7, 5);

    ctx.restore();
  }

  // --- REALISTIC YELLOW DOG (GOLDEN LAB / RETRIEVER TYPE) ---
  function drawYellowDog(x, y, scale, flip = false, pose = 'stand') {
    ctx.save();
    ctx.translate(x, y);
    if (flip) ctx.scale(-scale, scale);
    else ctx.scale(scale, scale);

    const goldLight = '#fde188';
    const goldMid = '#e5b141';
    const goldDark = '#b88120';
    const darkFur = '#845710';

    if (pose === 'stand') {
      drawGroundShadow(12, 38, 36, 10);

      // Tail
      ctx.save();
      ctx.strokeStyle = goldMid;
      ctx.lineWidth = 5;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-28, -6);
      ctx.quadraticCurveTo(-42, -18, -48, -32);
      ctx.stroke();
      // Tail feathering
      ctx.strokeStyle = goldLight;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-32, -12);
      ctx.quadraticCurveTo(-46, -24, -46, -34);
      ctx.stroke();
      ctx.restore();

      // Back legs (far)
      drawDogLeg(-20, 8, 30, true, goldDark);
      drawDogLeg(16, 8, 30, true, goldDark);

      // Body (Torso)
      ctx.save();
      const bodyGrad = ctx.createLinearGradient(-25, -20, 15, 15);
      bodyGrad.addColorStop(0, goldLight);
      bodyGrad.addColorStop(0.5, goldMid);
      bodyGrad.addColorStop(1, goldDark);

      ctx.beginPath();
      ctx.moveTo(-26, -10);
      ctx.bezierCurveTo(-32, 2, -26, 16, -15, 14); // pelvis
      ctx.bezierCurveTo(-5, 12, 2, 14, 14, 15); // belly & ribcage
      ctx.bezierCurveTo(24, 14, 28, 4, 26, -8); // chest
      ctx.bezierCurveTo(24, -18, 16, -24, 6, -18); // shoulder
      ctx.bezierCurveTo(-6, -14, -18, -16, -26, -10); // back
      ctx.closePath();
      ctx.fillStyle = bodyGrad;
      ctx.fill();

      // Fur texture along chest and belly
      ctx.strokeStyle = goldLight;
      ctx.lineWidth = 1.2;
      for (let f = 0; f < 8; f++) {
        ctx.beginPath();
        ctx.moveTo(10 + f * 2, 8 + (f % 3));
        ctx.lineTo(8 + f * 2, 14 + (f % 4));
        ctx.stroke();
      }
      ctx.restore();

      // Front legs (near)
      drawDogLeg(-16, 10, 31, false, goldMid);
      drawDogLeg(22, 9, 31, false, goldMid);

      // Head & Neck
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(14, -16);
      ctx.bezierCurveTo(18, -26, 24, -34, 30, -38); // neck to crown
      ctx.bezierCurveTo(36, -42, 42, -36, 44, -28); // crown to snout bridge
      ctx.lineTo(52, -24); // snout top
      ctx.bezierCurveTo(54, -20, 50, -16, 44, -16); // muzzle tip & chin
      ctx.bezierCurveTo(38, -12, 34, -8, 22, -8); // jaw to chest
      ctx.closePath();

      const headGrad = ctx.createRadialGradient(34, -28, 4, 34, -28, 20);
      headGrad.addColorStop(0, goldLight);
      headGrad.addColorStop(0.7, goldMid);
      headGrad.addColorStop(1, goldDark);
      ctx.fillStyle = headGrad;
      ctx.fill();

      // Snout highlight
      ctx.fillStyle = goldLight;
      ctx.beginPath();
      ctx.ellipse(45, -22, 5, 3.5, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Black wet nose
      ctx.fillStyle = '#18120c';
      ctx.beginPath();
      ctx.ellipse(52, -22, 2.5, 2.2, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Eye
      ctx.fillStyle = '#221408';
      ctx.beginPath();
      ctx.arc(36, -30, 2.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(36.8, -30.8, 0.7, 0, Math.PI * 2);
      ctx.fill();

      // Floppy Retriever Ear
      ctx.fillStyle = goldDark;
      ctx.beginPath();
      ctx.moveTo(28, -36);
      ctx.bezierCurveTo(24, -28, 22, -18, 26, -14);
      ctx.bezierCurveTo(30, -12, 34, -18, 33, -28);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

    } else if (pose === 'sit') {
      drawGroundShadow(6, 32, 28, 10);

      // Sitting pose body
      ctx.save();
      const sitGrad = ctx.createLinearGradient(-10, -20, 10, 25);
      sitGrad.addColorStop(0, goldLight);
      sitGrad.addColorStop(0.6, goldMid);
      sitGrad.addColorStop(1, goldDark);

      // Haunches sitting on ground
      ctx.beginPath();
      ctx.ellipse(-10, 20, 16, 12, -0.2, 0, Math.PI * 2);
      ctx.fillStyle = sitGrad;
      ctx.fill();

      // Back paw forward
      ctx.beginPath();
      ctx.ellipse(2, 28, 7, 4, 0, 0, Math.PI * 2);
      ctx.fillStyle = goldMid;
      ctx.fill();

      // Upright Chest & Torso
      ctx.beginPath();
      ctx.moveTo(-16, 15);
      ctx.bezierCurveTo(-14, -8, -6, -22, 4, -28); // back
      ctx.bezierCurveTo(12, -28, 18, -18, 16, 2); // chest
      ctx.bezierCurveTo(14, 18, 8, 26, -4, 26);
      ctx.closePath();
      ctx.fillStyle = sitGrad;
      ctx.fill();

      // Tail resting on ground curled
      ctx.strokeStyle = goldLight;
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-18, 22);
      ctx.quadraticCurveTo(-28, 26, -24, 14);
      ctx.stroke();

      // Front straight legs
      drawDogLeg(4, 4, 28, false, goldLight);
      drawDogLeg(11, 2, 30, false, goldMid);

      // Head tilted playfully
      ctx.save();
      ctx.translate(5, -30);
      ctx.rotate(0.12);

      ctx.beginPath();
      ctx.moveTo(-8, 6);
      ctx.bezierCurveTo(-10, -8, -4, -16, 4, -16);
      ctx.bezierCurveTo(14, -16, 18, -10, 20, -2);
      ctx.lineTo(26, 2);
      ctx.bezierCurveTo(26, 6, 22, 10, 16, 8);
      ctx.bezierCurveTo(8, 12, -2, 12, -8, 6);
      ctx.closePath();
      ctx.fillStyle = goldMid;
      ctx.fill();

      // Floppy ear
      ctx.fillStyle = goldDark;
      ctx.beginPath();
      ctx.moveTo(-4, -14);
      ctx.bezierCurveTo(-12, -6, -10, 6, -6, 10);
      ctx.bezierCurveTo(-2, 8, -1, 0, 2, -10);
      ctx.closePath();
      ctx.fill();

      // Nose & Muzzle
      ctx.fillStyle = goldLight;
      ctx.beginPath();
      ctx.ellipse(18, 3, 5, 4, 0.1, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = '#18120c';
      ctx.beginPath();
      ctx.ellipse(24, 2, 2.5, 2, 0, 0, Math.PI * 2);
      ctx.fill();

      // Eye
      ctx.fillStyle = '#1e1106';
      ctx.beginPath();
      ctx.arc(8, -4, 2.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(8.6, -4.7, 0.7, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
      ctx.restore();
    }

    ctx.restore();
  }

  function drawDogLeg(lx, ly, len, isFar, col) {
    ctx.save();
    ctx.translate(lx, ly);
    ctx.strokeStyle = col;
    ctx.lineWidth = isFar ? 3.6 : 4.4;
    ctx.lineCap = 'round';

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(1, len * 0.55);
    ctx.lineTo(2, len * 0.92);
    ctx.lineTo(4, len);
    ctx.stroke();

    // Small paw
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(3.5, len, 3.5, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // --- RENDER SCENE LAYERS ---

  // 1. Sky & Mountains
  drawSky();
  drawMountains();

  // 2. Savanna Plains
  drawSavannaBackground();

  // 3. FIVE YELLOW ZEBRAS
  // Group composition: natural scattered herd on the golden savanna
  // Zebra 1: Distant background left (grazing, small)
  drawYellowZebra(95, 268, 0.44, true, -0.3);

  // Zebra 2: Distant background right (alert, small)
  drawYellowZebra(350, 264, 0.48, false, 0.2);

  // Zebra 3: Midground right (facing left)
  drawYellowZebra(435, 305, 0.76, true, -0.1);

  // Zebra 4: Midground center-left (prominent, majestic side profile)
  drawYellowZebra(165, 308, 0.88, false, 0.15);

  // Zebra 5: Center mid-distance (turned looking towards camera)
  drawYellowZebra(275, 292, 0.68, true, 0.4);

  // 4. Foreground Grass layer (partially overlapping zebras' hooves for depth)
  ctx.save();
  for (let i = 0; i < 300; i++) {
    const gx = (i * 29) % 512;
    const gy = 330 + ((i * 23) % 180);
    ctx.strokeStyle = i % 3 === 0 ? '#deb955' : (i % 2 === 0 ? '#98772a' : '#715418');
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + (i % 5 - 2) * 2, gy - 6, gx + (i % 7 - 3) * 3, gy - 12);
    ctx.stroke();
  }
  ctx.restore();

  // 5. TWO YELLOW DOGS
  // Dog 1: Foreground left-center, standing alert and friendly
  drawYellowDog(130, 422, 1.05, false, 'stand');

  // Dog 2: Foreground right-center, sitting happily looking slightly up
  drawYellowDog(295, 428, 0.98, false, 'sit');

  // 6. Foreground detailing: lush golden savanna tufts and wildflowers
  ctx.save();
  for (let i = 0; i < 180; i++) {
    const fx = (i * 47) % 512;
    const fy = 445 + ((i * 17) % 67);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(230, 195, 90, 0.8)' : 'rgba(110, 80, 25, 0.7)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(fx, fy);
    ctx.quadraticCurveTo(fx + (i % 3 - 1) * 4, fy - 10, fx + (i % 5 - 2) * 6, fy - 22);
    ctx.stroke();

    // Occasional tiny wild savanna blossoms
    if (i % 9 === 0) {
      ctx.fillStyle = '#fff4ce';
      ctx.beginPath();
      ctx.arc(fx + (i % 5 - 2) * 6, fy - 22, 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // 7. Atmospheric sunlight & vignette
  ctx.save();
  const sunWash = ctx.createLinearGradient(0, 0, 512, 512);
  sunWash.addColorStop(0, 'rgba(255, 235, 175, 0.16)');
  sunWash.addColorStop(0.5, 'rgba(255, 220, 140, 0.08)');
  sunWash.addColorStop(1, 'rgba(120, 80, 20, 0.12)');
  ctx.fillStyle = sunWash;
  ctx.fillRect(0, 0, 512, 512);

  // Soft subtle border vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(40, 25, 5, 0.35)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}