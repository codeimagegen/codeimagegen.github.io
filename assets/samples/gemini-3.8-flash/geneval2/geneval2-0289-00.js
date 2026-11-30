async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  canvas.style.borderRadius = '8px';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random generator with seed for consistency
  let seed = 42;
  function rand() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // ================= 1. ATMOSPHERIC BACKGROUND =================
  // Dark concert/mystic stage background
  const bgGrad = ctx.createRadialGradient(256, 180, 20, 256, 256, 360);
  bgGrad.addColorStop(0, '#2e0854');
  bgGrad.addColorStop(0.4, '#18042b');
  bgGrad.addColorStop(0.75, '#0b0214');
  bgGrad.addColorStop(1, '#05010a');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Background spotlight cones
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const drawSpotlight = (x1, y1, x2, y2, color, spread) => {
    const spot = ctx.createLinearGradient(x1, y1, x2, y2);
    spot.addColorStop(0, color);
    spot.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = spot;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2 - spread, y2);
    ctx.lineTo(x2 + spread, y2);
    ctx.closePath();
    ctx.fill();
  };
  drawSpotlight(100, -20, 160, 400, 'rgba(168, 85, 247, 0.25)', 130);
  drawSpotlight(412, -20, 352, 400, 'rgba(192, 132, 252, 0.25)', 130);
  drawSpotlight(256, -40, 256, 450, 'rgba(236, 72, 153, 0.15)', 180);
  drawSpotlight(0, 120, 256, 300, 'rgba(147, 51, 234, 0.18)', 100);
  drawSpotlight(512, 120, 256, 300, 'rgba(99, 102, 241, 0.18)', 100);
  ctx.restore();

  // Stage floor with reflective gloss
  const floorGrad = ctx.createLinearGradient(0, 370, 0, 512);
  floorGrad.addColorStop(0, '#0d031a');
  floorGrad.addColorStop(0.3, '#19062d');
  floorGrad.addColorStop(0.7, '#120220');
  floorGrad.addColorStop(1, '#07010d');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 370, width, 142);

  // Floor grid/perspective sheen lines
  ctx.save();
  ctx.strokeStyle = 'rgba(192, 132, 252, 0.08)';
  ctx.lineWidth = 1;
  for (let x = -200; x <= width + 200; x += 45) {
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.15, 370);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (let y = 370; y <= 512; y += 22) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  }
  ctx.restore();

  // Fog & glowing atmospheric particles in background
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 45; i++) {
    const px = randRange(20, 492);
    const py = randRange(40, 460);
    const pr = randRange(15, 60);
    const pGrad = ctx.createRadialGradient(px, py, 0, px, py, pr);
    pGrad.addColorStop(0, 'rgba(216, 180, 254, 0.08)');
    pGrad.addColorStop(0.5, 'rgba(147, 51, 234, 0.04)');
    pGrad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ================= 2. PURPLE LIONS =================
  // Helper to draw a majestic purple lion
  function drawLion(cx, cy, scale, facingDirection) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * facingDirection, scale);

    // Deep lion mane back layer (dark violet silhouette base)
    const maneBackGrad = ctx.createRadialGradient(0, -10, 20, 0, 10, 150);
    maneBackGrad.addColorStop(0, '#3b0764');
    maneBackGrad.addColorStop(0.5, '#240442');
    maneBackGrad.addColorStop(0.85, '#150228');
    maneBackGrad.addColorStop(1, 'rgba(10, 1, 20, 0)');
    ctx.fillStyle = maneBackGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 140, 0, Math.PI * 2);
    ctx.fill();

    // Body / Shoulders beneath mane
    const shoulderGrad = ctx.createRadialGradient(0, 90, 20, 0, 130, 110);
    shoulderGrad.addColorStop(0, '#581c87');
    shoulderGrad.addColorStop(0.5, '#3b0764');
    shoulderGrad.addColorStop(1, '#1c0333');
    ctx.fillStyle = shoulderGrad;
    ctx.beginPath();
    ctx.ellipse(0, 120, 95, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Deep mane hair strokes (background mass)
    ctx.lineWidth = 2.5;
    const strandCountBack = 350;
    for (let i = 0; i < strandCountBack; i++) {
      const angle = randRange(-Math.PI * 0.85, Math.PI * 0.85);
      const dist = randRange(45, 125);
      const startX = Math.cos(angle) * 35;
      const startY = Math.sin(angle) * 35 + 5;
      const endX = Math.cos(angle) * dist + randRange(-12, 12);
      const endY = Math.sin(angle) * (dist * 1.05) + randRange(5, 30);
      const ctrlX = (startX + endX) * 0.5 + randRange(-15, 15);
      const ctrlY = (startY + endY) * 0.5 + randRange(10, 35);

      const colorMix = rand();
      ctx.strokeStyle = colorMix > 0.6 ? '#6b21a8' : colorMix > 0.3 ? '#4c1d95' : '#2e1065';
      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      ctx.stroke();
    }

    // Lion Ears
    const drawEar = (ex, ey, flip) => {
      ctx.save();
      ctx.translate(ex, ey);
      ctx.rotate(flip * 0.35);

      // Outer ear
      ctx.fillStyle = '#3b0764';
      ctx.beginPath();
      ctx.ellipse(0, 0, 16, 22, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rim highlight
      ctx.strokeStyle = '#c084fc';
      ctx.lineWidth = 2;
      ctx.stroke();

      // Inner ear
      const innerGrad = ctx.createRadialGradient(0, 0, 2, 0, 0, 14);
      innerGrad.addColorStop(0, '#d8b4fe');
      innerGrad.addColorStop(0.5, '#7e22ce');
      innerGrad.addColorStop(1, '#2e1065');
      ctx.fillStyle = innerGrad;
      ctx.beginPath();
      ctx.ellipse(flip * -2, 2, 10, 14, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    };
    drawEar(-48, -48, -1);
    drawEar(48, -48, 1);

    // Lion Head Structure / Muscle & Fur Base
    const headGrad = ctx.createRadialGradient(0, -10, 10, 0, 5, 75);
    headGrad.addColorStop(0, '#9333ea');
    headGrad.addColorStop(0.4, '#6b21a8');
    headGrad.addColorStop(0.75, '#4c1d95');
    headGrad.addColorStop(1, '#2e1065');
    ctx.fillStyle = headGrad;
    ctx.beginPath();
    // Brow, cheeks, and chin profile
    ctx.moveTo(-45, -35);
    ctx.bezierCurveTo(-55, 5, -45, 40, -25, 52);
    ctx.bezierCurveTo(-15, 58, 15, 58, 25, 52);
    ctx.bezierCurveTo(45, 40, 55, 5, 45, -35);
    ctx.bezierCurveTo(35, -55, -35, -55, -45, -35);
    ctx.fill();

    // Cheekbone & Brow highlights
    ctx.fillStyle = 'rgba(216, 180, 254, 0.18)';
    ctx.beginPath();
    ctx.ellipse(-26, 12, 16, 14, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(26, 12, 16, 14, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Muzzle / Whisker Pads Base (characteristic cat lion snout)
    const snoutGrad = ctx.createLinearGradient(0, -15, 0, 48);
    snoutGrad.addColorStop(0, '#4c1d95');
    snoutGrad.addColorStop(0.4, '#7e22ce');
    snoutGrad.addColorStop(0.8, '#c084fc');
    snoutGrad.addColorStop(1, '#e9d5ff');

    ctx.fillStyle = snoutGrad;
    ctx.beginPath();
    // Upper bridge of nose down to muzzle pads
    ctx.moveTo(-16, -15);
    ctx.lineTo(16, -15);
    ctx.lineTo(19, 22);
    ctx.bezierCurveTo(28, 24, 32, 38, 20, 44);
    ctx.bezierCurveTo(10, 48, 3, 44, 0, 41);
    ctx.bezierCurveTo(-3, 44, -10, 48, -20, 44);
    ctx.bezierCurveTo(-32, 38, -28, 24, -19, 22);
    ctx.closePath();
    ctx.fill();

    // Lion Chin
    ctx.fillStyle = '#f3e8ff';
    ctx.beginPath();
    ctx.ellipse(0, 47, 10, 6, 0, 0, Math.PI);
    ctx.fill();

    // Chin shadow
    ctx.fillStyle = '#3b0764';
    ctx.beginPath();
    ctx.ellipse(0, 43, 8, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Lion Nose (broad, pinkish-purple fleshy triangle)
    const noseGrad = ctx.createLinearGradient(0, 18, 0, 32);
    noseGrad.addColorStop(0, '#2e1065');
    noseGrad.addColorStop(0.4, '#a21caf');
    noseGrad.addColorStop(0.8, '#d946ef');
    noseGrad.addColorStop(1, '#4a044e');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(-14, 20);
    ctx.lineTo(14, 20);
    ctx.quadraticCurveTo(12, 31, 0, 33);
    ctx.quadraticCurveTo(-12, 31, -14, 20);
    ctx.closePath();
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#1e0231';
    ctx.beginPath();
    ctx.ellipse(-6, 28, 3.5, 2, -0.3, 0, Math.PI * 2);
    ctx.ellipse(6, 28, 3.5, 2, 0.3, 0, Math.PI * 2);
    ctx.fill();

    // Vertical philtrum groove
    ctx.strokeStyle = '#2e1065';
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, 33);
    ctx.lineTo(0, 42);
    ctx.stroke();

    // Eyes - Striking Glowing Amber / Golden Feline Eyes
    const drawEye = (ex, ey, eyeDir) => {
      ctx.save();
      ctx.translate(ex, ey);

      // Dark eye socket shadow
      ctx.fillStyle = '#1e0538';
      ctx.beginPath();
      ctx.ellipse(0, 0, 13, 9, eyeDir * 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Outer eyeliner / tear duct
      ctx.strokeStyle = '#0f021c';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-12, 2);
      ctx.quadraticCurveTo(0, -9, 12, -1);
      ctx.quadraticCurveTo(0, 8, -12, 2);
      ctx.stroke();

      // Eyeball
      const eyeGrad = ctx.createRadialGradient(-1, -1, 1, 0, 0, 8);
      eyeGrad.addColorStop(0, '#fef08a');
      eyeGrad.addColorStop(0.35, '#f59e0b');
      eyeGrad.addColorStop(0.75, '#b45309');
      eyeGrad.addColorStop(1, '#78350f');
      ctx.fillStyle = eyeGrad;
      ctx.beginPath();
      ctx.ellipse(0, 0, 9, 6.2, eyeDir * 0.15, 0, Math.PI * 2);
      ctx.fill();

      // Pupil (feline oval/round-slit)
      ctx.fillStyle = '#05020a';
      ctx.beginPath();
      ctx.ellipse(0, 0, 3.2, 5.5, 0, 0, Math.PI * 2);
      ctx.fill();

      // Specular eye catchlight / glint
      ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
      ctx.beginPath();
      ctx.arc(-2.5, -2, 1.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
      ctx.beginPath();
      ctx.arc(2, 1.5, 1, 0, Math.PI * 2);
      ctx.fill();

      // Brow shadow
      ctx.strokeStyle = '#3b0764';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(-13, -7);
      ctx.lineTo(11, -6);
      ctx.stroke();
      ctx.restore();
    };

    drawEye(-24, -2, -1);
    drawEye(24, -2, 1);

    // Whisker dots on muzzle
    ctx.fillStyle = '#4c1d95';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        const dx = 10 + c * 3.5;
        const dy = 26 + r * 3.8 + c * 1.2;
        ctx.beginPath();
        ctx.arc(dx, dy, 1, 0, Math.PI * 2);
        ctx.arc(-dx, dy, 1, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Whiskers (radiating long crisp curves)
    ctx.lineWidth = 1;
    const whiskerColors = ['rgba(245, 208, 254, 0.85)', 'rgba(216, 180, 254, 0.6)'];
    for (let w = 0; w < 16; w++) {
      ctx.strokeStyle = whiskerColors[w % 2];
      // Right whiskers
      ctx.beginPath();
      ctx.moveTo(18, 30 + (w % 4) * 3);
      ctx.bezierCurveTo(45, 28 + w * 2.5, 75, 45 + w * 4, 95 + randRange(0, 20), 40 + w * 5);
      ctx.stroke();
      // Left whiskers
      ctx.beginPath();
      ctx.moveTo(-18, 30 + (w % 4) * 3);
      ctx.bezierCurveTo(-45, 28 + w * 2.5, -75, 45 + w * 4, -95 - randRange(0, 20), 40 + w * 5);
      ctx.stroke();
    }

    // Forehead fur details and contouring strokes
    ctx.lineWidth = 1.5;
    for (let f = 0; f < 80; f++) {
      const fx = randRange(-28, 28);
      const fy = randRange(-40, 10);
      ctx.strokeStyle = f % 2 === 0 ? 'rgba(192, 132, 252, 0.4)' : 'rgba(107, 33, 168, 0.5)';
      ctx.beginPath();
      ctx.moveTo(fx, fy);
      ctx.lineTo(fx + randRange(-3, 3), fy - randRange(5, 12));
      ctx.stroke();
    }

    // FRONT MANE: Layered flowing royal purple and magenta fur strands
    const strandCountFront = 550;
    for (let i = 0; i < strandCountFront; i++) {
      const angle = randRange(-Math.PI * 0.95, Math.PI * 0.95);
      const dist = randRange(35, 135);
      const startX = Math.cos(angle) * randRange(20, 48);
      const startY = Math.sin(angle) * randRange(20, 45) + 12;

      // Manes flow outward and naturally drape downward due to gravity
      const endX = Math.cos(angle) * dist + randRange(-10, 10);
      const endY = Math.sin(angle) * dist + randRange(15, 60);

      const ctrlX = (startX + endX) * 0.5 + randRange(-18, 18);
      const ctrlY = (startY + endY) * 0.5 + randRange(10, 40);

      const tone = rand();
      if (tone > 0.82) {
        ctx.strokeStyle = '#e879f9'; // bright fuchsia highlight
        ctx.lineWidth = 1.4;
      } else if (tone > 0.58) {
        ctx.strokeStyle = '#c084fc'; // electric lilac
        ctx.lineWidth = 1.8;
      } else if (tone > 0.32) {
        ctx.strokeStyle = '#9333ea'; // vivid royal purple
        ctx.lineWidth = 2.2;
      } else if (tone > 0.12) {
        ctx.strokeStyle = '#6b21a8'; // deep purple
        ctx.lineWidth = 2.6;
      } else {
        ctx.strokeStyle = '#3b0764'; // dark shadow root
        ctx.lineWidth = 3.2;
      }

      ctx.beginPath();
      ctx.moveTo(startX, startY);
      ctx.quadraticCurveTo(ctrlX, ctrlY, endX, endY);
      ctx.stroke();
    }

    // Radiant Gold / Neon Rim Light on outer mane silhouette
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.lineWidth = 2;
    for (let i = 0; i < 90; i++) {
      const angle = randRange(-Math.PI * 0.85, -Math.PI * 0.15);
      const dist = randRange(100, 145);
      const sx = Math.cos(angle) * (dist - 15);
      const sy = Math.sin(angle) * (dist - 15);
      const ex = Math.cos(angle) * dist;
      const ey = Math.sin(angle) * dist;
      ctx.strokeStyle = i % 2 === 0 ? 'rgba(250, 204, 21, 0.5)' : 'rgba(232, 121, 249, 0.6)';
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore();
  }

  // Draw the two majestic purple lions
  // Left Lion: slightly tilted towards right
  drawLion(140, 230, 1.25, 1);
  // Right Lion: symmetrical balance, facing inward towards center
  drawLion(372, 230, 1.25, -1);

  // ================= 3. TWO GUITARS =================
  // Helper to draw realistic detailed electric guitar
  function drawElectricGuitar(opts) {
    const {
      x,
      y,
      angle,
      scale,
      primaryColor,
      burstColor,
      pickguardColor,
      style = 'strat' // 'strat' or 'lespaul'
    } = opts;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((angle * Math.PI) / 180);
    ctx.scale(scale, scale);

    // Drop shadow under guitar
    ctx.save();
    ctx.shadowColor = 'rgba(0, 0, 0, 0.75)';
    ctx.shadowBlur = 24;
    ctx.shadowOffsetY = 15;
    ctx.fillStyle = '#000000';

    // Guitar Body Silhouette
    ctx.beginPath();
    if (style === 'strat') {
      // Stratocaster / Double-cutaway body shape
      ctx.moveTo(0, -90); // Neck pocket
      ctx.bezierCurveTo(15, -92, 35, -75, 42, -50); // upper right horn
      ctx.bezierCurveTo(40, -25, 25, -15, 28, 15); // right waist
      ctx.bezierCurveTo(34, 50, 52, 75, 42, 105); // lower right bout
      ctx.bezierCurveTo(30, 135, -30, 135, -42, 105); // bottom curve
      ctx.bezierCurveTo(-52, 75, -34, 50, -28, 15); // lower left bout to waist
      ctx.bezierCurveTo(-25, -15, -48, -25, -50, -65); // upper left extended horn
      ctx.bezierCurveTo(-45, -90, -25, -90, 0, -90);
    } else {
      // Les Paul / Single cutaway carved body
      ctx.moveTo(0, -85);
      ctx.bezierCurveTo(18, -85, 34, -65, 32, -35); // right shoulder
      ctx.bezierCurveTo(30, -10, 24, 0, 26, 20); // right waist
      ctx.bezierCurveTo(32, 55, 48, 80, 40, 110); // lower right bout
      ctx.bezierCurveTo(28, 135, -28, 135, -40, 110); // bottom curve
      ctx.bezierCurveTo(-48, 80, -32, 55, -26, 20); // lower left waist
      ctx.bezierCurveTo(-24, -5, -38, -20, -42, -45); // cutaway horn
      ctx.bezierCurveTo(-38, -60, -20, -60, -14, -85);
      ctx.closePath();
    }
    ctx.fill();
    ctx.restore();

    // Body paint finish (Radial sunburst / metallic purple gloss)
    const bodyGrad = ctx.createRadialGradient(0, 30, 10, 0, 30, 95);
    bodyGrad.addColorStop(0, primaryColor);
    bodyGrad.addColorStop(0.55, burstColor);
    bodyGrad.addColorStop(0.85, '#2e0854');
    bodyGrad.addColorStop(1, '#0f021f');
    ctx.fillStyle = bodyGrad;
    ctx.fill();

    // Body Bevel / High-gloss edge highlight
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.45)';
    ctx.stroke();

    // Gloss shine streak across body
    ctx.save();
    ctx.clip();
    const shineGrad = ctx.createLinearGradient(-60, -80, 60, 120);
    shineGrad.addColorStop(0, 'rgba(255, 255, 255, 0)');
    shineGrad.addColorStop(0.48, 'rgba(255, 255, 255, 0.05)');
    shineGrad.addColorStop(0.52, 'rgba(255, 255, 255, 0.45)');
    shineGrad.addColorStop(0.56, 'rgba(255, 255, 255, 0.05)');
    shineGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = shineGrad;
    ctx.fillRect(-60, -100, 120, 240);
    ctx.restore();

    // Pickguard (Scratchplate)
    if (pickguardColor) {
      ctx.fillStyle = pickguardColor;
      ctx.beginPath();
      if (style === 'strat') {
        ctx.moveTo(-8, -80);
        ctx.lineTo(24, -40);
        ctx.bezierCurveTo(20, -10, 18, 15, 26, 45);
        ctx.lineTo(-12, 50);
        ctx.bezierCurveTo(-20, 20, -18, -20, -22, -50);
        ctx.closePath();
      } else {
        ctx.moveTo(-12, -45);
        ctx.lineTo(-30, -35);
        ctx.lineTo(-24, 25);
        ctx.lineTo(-10, 10);
        ctx.closePath();
      }
      ctx.fill();
      ctx.strokeStyle = 'rgba(200, 200, 200, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Pickups (chrome/black coils)
    const drawPickup = (py, doubleCoil = false) => {
      ctx.fillStyle = '#111827';
      ctx.strokeStyle = '#9ca3af';
      ctx.lineWidth = 1;
      const h = doubleCoil ? 14 : 9;
      ctx.beginPath();
      ctx.roundRect(-16, py - h / 2, 32, h, 2);
      ctx.fill();
      ctx.stroke();

      // Pole pieces (6 chrome magnetic dots)
      ctx.fillStyle = '#e5e7eb';
      for (let p = -12; p <= 12; p += 4.8) {
        ctx.beginPath();
        ctx.arc(p, doubleCoil ? py - 3 : py, 1.2, 0, Math.PI * 2);
        if (doubleCoil) ctx.arc(p, py + 3, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    if (style === 'strat') {
      drawPickup(-25, false); // Neck pickup
      drawPickup(0, false); // Middle pickup
      drawPickup(25, false); // Bridge pickup
    } else {
      drawPickup(-20, true); // Neck humbucker
      drawPickup(25, true); // Bridge humbucker
    }

    // Bridge & Tailpiece
    ctx.fillStyle = '#d1d5db';
    ctx.strokeStyle = '#4b5563';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.roundRect(-15, 45, 30, 16, 2);
    ctx.fill();
    ctx.stroke();

    // Saddles
    ctx.fillStyle = '#9ca3af';
    for (let s = -12; s <= 12; s += 4.8) {
      ctx.fillRect(s - 1.2, 47, 2.4, 7);
    }

    // Volume & Tone Knobs
    const drawKnob = (kx, ky) => {
      ctx.fillStyle = '#e5e7eb';
      ctx.beginPath();
      ctx.arc(kx, ky, 4.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#374151';
      ctx.lineWidth = 0.8;
      ctx.stroke();
      ctx.fillStyle = '#4b5563';
      ctx.beginPath();
      ctx.arc(kx, ky, 2.5, 0, Math.PI * 2);
      ctx.fill();
    };
    drawKnob(18, 65);
    drawKnob(10, 80);
    drawKnob(24, 85);

    // Output Jack Plate
    ctx.fillStyle = '#9ca3af';
    ctx.beginPath();
    ctx.ellipse(26, 105, 7, 12, 0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111827';
    ctx.beginPath();
    ctx.arc(26, 105, 3, 0, Math.PI * 2);
    ctx.fill();

    // GUITAR NECK & FRETBOARD
    const neckLength = 170;
    const neckWidthTop = 15;
    const neckWidthBottom = 20;

    // Fretboard wood (Rosewood / Ebony)
    const neckGrad = ctx.createLinearGradient(0, -90 - neckLength, 0, -90);
    neckGrad.addColorStop(0, '#261309');
    neckGrad.addColorStop(0.5, '#3b1c0a');
    neckGrad.addColorStop(1, '#220f07');
    ctx.fillStyle = neckGrad;

    ctx.beginPath();
    ctx.moveTo(-neckWidthBottom / 2, -90);
    ctx.lineTo(-neckWidthTop / 2, -90 - neckLength);
    ctx.lineTo(neckWidthTop / 2, -90 - neckLength);
    ctx.lineTo(neckWidthBottom / 2, -90);
    ctx.closePath();
    ctx.fill();

    // Frets (22 nickel silver frets)
    ctx.strokeStyle = '#d1d5db';
    ctx.lineWidth = 1;
    for (let f = 1; f <= 22; f++) {
      const prog = Math.pow(f / 22, 0.88);
      const fy = -90 - prog * neckLength;
      const curW = neckWidthBottom - (neckWidthBottom - neckWidthTop) * prog;
      ctx.beginPath();
      ctx.moveTo(-curW / 2, fy);
      ctx.lineTo(curW / 2, fy);
      ctx.stroke();

      // Mother of pearl fret position markers (frets 3, 5, 7, 9, 12, 15, 17, 19, 21)
      if ([3, 5, 7, 9, 15, 17, 19, 21].includes(f)) {
        ctx.fillStyle = '#f3f4f6';
        ctx.beginPath();
        ctx.arc(0, fy + 4, 1.6, 0, Math.PI * 2);
        ctx.fill();
      } else if (f === 12) {
        // Double dot on 12th fret
        ctx.fillStyle = '#f3f4f6';
        ctx.beginPath();
        ctx.arc(-3.5, fy + 4, 1.4, 0, Math.PI * 2);
        ctx.arc(3.5, fy + 4, 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Nut (bone / synthetic white strip)
    ctx.fillStyle = '#fef08a';
    ctx.fillRect(-neckWidthTop / 2, -90 - neckLength - 3, neckWidthTop, 3);

    // HEADSTOCK
    ctx.save();
    ctx.translate(0, -90 - neckLength - 3);
    const headGrad = ctx.createLinearGradient(0, -45, 0, 0);
    headGrad.addColorStop(0, burstColor);
    headGrad.addColorStop(1, '#110323');
    ctx.fillStyle = headGrad;

    ctx.beginPath();
    if (style === 'strat') {
      // 6-in-line curved Strat headstock
      ctx.moveTo(-neckWidthTop / 2, 0);
      ctx.lineTo(-neckWidthTop / 2 - 2, -35);
      ctx.bezierCurveTo(-neckWidthTop / 2, -50, 10, -55, 12, -40);
      ctx.bezierCurveTo(15, -25, neckWidthTop / 2 + 5, -15, neckWidthTop / 2, 0);
    } else {
      // 3x3 Gibson style open-book headstock
      ctx.moveTo(-neckWidthTop / 2, 0);
      ctx.lineTo(-12, -40);
      ctx.lineTo(-3, -45);
      ctx.lineTo(0, -41);
      ctx.lineTo(3, -45);
      ctx.lineTo(12, -40);
      ctx.lineTo(neckWidthTop / 2, 0);
    }
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(236, 72, 153, 0.4)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Tuners / Tuning pegs
    ctx.fillStyle = '#e5e7eb';
    ctx.strokeStyle = '#6b7280';
    ctx.lineWidth = 0.8;
    for (let t = 0; t < 6; t++) {
      let tx, ty;
      if (style === 'strat') {
        tx = -neckWidthTop / 2 - 3;
        ty = -8 - t * 6.5;
        // Post
        ctx.beginPath();
        ctx.arc(tx + 4, ty, 1.5, 0, Math.PI * 2);
        ctx.fill();
        // Peg button
        ctx.fillRect(tx - 4, ty - 2, 4, 4);
      } else {
        tx = t < 3 ? -12 : 12;
        ty = -10 - (t % 3) * 11;
        ctx.beginPath();
        ctx.arc(tx + (t < 3 ? 4 : -4), ty, 1.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillRect(tx + (t < 3 ? -5 : 1), ty - 2, 4, 4);
      }
    }
    ctx.restore();

    // 6 STEEL GUITAR STRINGS
    for (let s = 0; s < 6; s++) {
      const frac = s / 5;
      const topX = -neckWidthTop / 2 + 1.5 + frac * (neckWidthTop - 3);
      const botX = -10 + frac * 20;

      // Drop shadow for string depth
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(botX + 0.6, 55);
      ctx.lineTo(topX + 0.6, -90 - neckLength - 3);
      ctx.stroke();

      // Shiny steel string
      ctx.strokeStyle = s < 3 ? '#f3f4f6' : '#e5e7eb'; // wound low strings / plain high strings
      ctx.lineWidth = 0.7 + (5 - s) * 0.15; // varying gauges
      ctx.beginPath();
      ctx.moveTo(botX, 55);
      ctx.lineTo(topX, -90 - neckLength - 3);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Draw Ground Reflections of the Guitars for realistic stage lighting
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.filter = 'blur(6px)';
  // Left guitar floor glow
  const refGrad1 = ctx.createRadialGradient(165, 455, 5, 165, 455, 60);
  refGrad1.addColorStop(0, '#d946ef');
  refGrad1.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = refGrad1;
  ctx.beginPath();
  ctx.ellipse(165, 455, 65, 20, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Right guitar floor glow
  const refGrad2 = ctx.createRadialGradient(345, 455, 5, 345, 455, 60);
  refGrad2.addColorStop(0, '#a855f7');
  refGrad2.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = refGrad2;
  ctx.beginPath();
  ctx.ellipse(345, 455, 65, 20, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Guitar 1 (Left): Vibrant Magenta-Purple Stratocaster standing prominently
  drawElectricGuitar({
    x: 165,
    y: 355,
    angle: -14,
    scale: 1.05,
    primaryColor: '#f43f5e',
    burstColor: '#a21caf',
    pickguardColor: '#fdf4ff',
    style: 'strat'
  });

  // Guitar 2 (Right): Deep Royal Purple & Gold-rimmed Les Paul standing prominently
  drawElectricGuitar({
    x: 347,
    y: 355,
    angle: 14,
    scale: 1.05,
    primaryColor: '#c084fc',
    burstColor: '#6b21a8',
    pickguardColor: '#1e0538',
    style: 'lespaul'
  });

  // ================= 4. FOREGROUND VIGNETTE & SPARKLES =================
  // Floating musical dust / sparkling lights on the stage
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 55; i++) {
    const sx = randRange(20, 492);
    const sy = randRange(60, 480);
    const srad = randRange(1, 3.2);

    const sparkGrad = ctx.createRadialGradient(sx, sy, 0, sx, sy, srad * 2.5);
    sparkGrad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    sparkGrad.addColorStop(0.3, i % 2 === 0 ? 'rgba(244, 114, 182, 0.7)' : 'rgba(192, 132, 252, 0.7)');
    sparkGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = sparkGrad;
    ctx.beginPath();
    ctx.arc(sx, sy, srad * 2.5, 0, Math.PI * 2);
    ctx.fill();

    // 4-point lens flare sparkle on larger motes
    if (srad > 2.2) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.lineWidth = 0.7;
      ctx.beginPath();
      ctx.moveTo(sx - srad * 3, sy);
      ctx.lineTo(sx + srad * 3, sy);
      ctx.moveTo(sx, sy - srad * 3);
      ctx.lineTo(sx, sy + srad * 3);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Subtle theatrical cinematic vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.75, 'rgba(6, 1, 14, 0.35)');
  vignette.addColorStop(1, 'rgba(3, 0, 8, 0.8)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}