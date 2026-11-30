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
  canvas.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded random helper for reproducible natural variety
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // Pre-generate background bokeh particles
  const bokehs = [];
  for (let i = 0; i < 45; i++) {
    bokehs.push({
      x: random() * width,
      y: random() * height * 0.8,
      r: 12 + random() * 45,
      color: [
        'rgba(240, 255, 180, ',
        'rgba(255, 220, 160, ',
        'rgba(180, 240, 190, ',
        'rgba(255, 200, 220, ',
        'rgba(255, 245, 210, '
      ][Math.floor(random() * 5)],
      alpha: 0.08 + random() * 0.18
    });
  }

  // Pre-generate floating pollen / dust specks
  const pollen = [];
  for (let i = 0; i < 65; i++) {
    pollen.push({
      x: random() * width,
      y: random() * height,
      r: 0.8 + random() * 2.2,
      baseAlpha: 0.3 + random() * 0.6,
      phase: random() * Math.PI * 2,
      speed: 0.4 + random() * 0.8
    });
  }

  // Draw monarch wing cell
  function drawMonarchForewing(ctx, w, h, isBacklight = true) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(w * 0.15, -h * 0.45, w * 0.75, -h * 0.48, w * 0.98, -h * 0.25);
    ctx.bezierCurveTo(w * 1.05, -h * 0.1, w * 0.85, h * 0.35, w * 0.65, h * 0.45);
    ctx.bezierCurveTo(w * 0.35, h * 0.3, w * 0.15, h * 0.15, 0, 0);
    ctx.closePath();

    // Base glowing orange gradient
    const grad = ctx.createRadialGradient(w * 0.2, 0, 5, w * 0.5, -h * 0.1, w * 0.8);
    grad.addColorStop(0, '#ffe066');
    grad.addColorStop(0.2, '#ff991a');
    grad.addColorStop(0.65, '#e64a00');
    grad.addColorStop(0.9, '#b32400');
    ctx.fillStyle = grad;
    ctx.fill();

    // Veins system
    ctx.strokeStyle = '#180a05';
    ctx.lineWidth = 2.4;
    ctx.lineCap = 'round';

    const veins = [
      [[0, 0], [w * 0.35, -h * 0.18], [w * 0.85, -h * 0.25]],
      [[w * 0.35, -h * 0.18], [w * 0.7, -h * 0.35], [w * 0.92, -h * 0.18]],
      [[w * 0.35, -h * 0.18], [w * 0.65, -h * 0.05], [w * 0.82, 0]],
      [[w * 0.35, -h * 0.18], [w * 0.55, h * 0.15], [w * 0.72, h * 0.2]],
      [[w * 0.35, -h * 0.18], [w * 0.45, h * 0.28], [w * 0.58, h * 0.38]],
      [[0, 0], [w * 0.25, h * 0.12], [w * 0.45, h * 0.28]]
    ];

    veins.forEach(path => {
      ctx.beginPath();
      ctx.moveTo(path[0][0], path[0][1]);
      if (path.length === 3) {
        ctx.quadraticCurveTo(path[1][0], path[1][1], path[2][0], path[2][1]);
      }
      ctx.stroke();
    });

    // Dark edges with scalloped margins
    ctx.lineWidth = w * 0.11;
    ctx.strokeStyle = '#110804';
    ctx.stroke();

    // Apex thick black patch
    ctx.fillStyle = '#110804';
    ctx.beginPath();
    ctx.moveTo(w * 0.65, -h * 0.38);
    ctx.quadraticCurveTo(w * 0.8, -h * 0.2, w * 0.98, -h * 0.25);
    ctx.bezierCurveTo(w * 1.05, -h * 0.1, w * 0.85, h * 0.05, w * 0.75, -h * 0.05);
    ctx.closePath();
    ctx.fill();

    // White edge dots
    ctx.fillStyle = '#ffffff';
    const dots = [
      [w * 0.94, -h * 0.22, 1.8], [w * 0.97, -h * 0.12, 1.7], [w * 0.92, -h * 0.02, 1.7],
      [w * 0.85, h * 0.1, 1.6], [w * 0.78, h * 0.22, 1.6], [w * 0.7, h * 0.32, 1.5],
      [w * 0.62, h * 0.4, 1.5],
      // Inner apical spots
      [w * 0.78, -h * 0.24, 2.2], [w * 0.84, -h * 0.18, 2.0], [w * 0.75, -h * 0.14, 1.8],
      [w * 0.7, -h * 0.26, 1.6], [w * 0.86, -h * 0.28, 1.5]
    ];
    dots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    if (isBacklight) {
      ctx.globalCompositeOperation = 'screen';
      const glow = ctx.createRadialGradient(w * 0.4, -h * 0.1, 0, w * 0.4, -h * 0.1, w * 0.6);
      glow.addColorStop(0, 'rgba(255, 240, 160, 0.45)');
      glow.addColorStop(0.7, 'rgba(255, 120, 0, 0.15)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(w * 0.4, -h * 0.1, w * 0.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalCompositeOperation = 'source-over';
    }

    ctx.restore();
  }

  function drawMonarchHindwing(ctx, w, h) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(w * 0.2, -h * 0.2, w * 0.75, -h * 0.15, w * 0.95, h * 0.25);
    ctx.bezierCurveTo(w * 1.02, h * 0.55, w * 0.8, h * 0.9, w * 0.45, h * 0.98);
    ctx.bezierCurveTo(w * 0.15, h * 0.85, -w * 0.05, h * 0.4, 0, 0);
    ctx.closePath();

    const grad = ctx.createRadialGradient(w * 0.2, h * 0.2, 5, w * 0.5, h * 0.5, w * 0.7);
    grad.addColorStop(0, '#ffd13b');
    grad.addColorStop(0.3, '#ff8a00');
    grad.addColorStop(0.75, '#d93b00');
    grad.addColorStop(1, '#9e1a00');
    ctx.fillStyle = grad;
    ctx.fill();

    // Veins
    ctx.strokeStyle = '#180a05';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';

    const veins = [
      [[0, 0], [w * 0.35, h * 0.25], [w * 0.88, h * 0.32]],
      [[w * 0.35, h * 0.25], [w * 0.78, h * 0.52]],
      [[w * 0.35, h * 0.25], [w * 0.62, h * 0.75]],
      [[w * 0.35, h * 0.25], [w * 0.4, h * 0.88]],
      [[0, 0], [w * 0.15, h * 0.4], [w * 0.25, h * 0.8]]
    ];

    veins.forEach(path => {
      ctx.beginPath();
      ctx.moveTo(path[0][0], path[0][1]);
      if (path.length === 2) ctx.lineTo(path[1][0], path[1][1]);
      else ctx.quadraticCurveTo(path[1][0], path[1][1], path[2][0], path[2][1]);
      ctx.stroke();
    });

    ctx.lineWidth = w * 0.12;
    ctx.strokeStyle = '#110804';
    ctx.stroke();

    // White rim dots
    ctx.fillStyle = '#ffffff';
    const dots = [
      [w * 0.92, h * 0.32, 1.4], [w * 0.88, h * 0.46, 1.5], [w * 0.81, h * 0.6, 1.5],
      [w * 0.7, h * 0.73, 1.5], [w * 0.56, h * 0.85, 1.4], [w * 0.42, h * 0.9, 1.3],
      [w * 0.3, h * 0.84, 1.2]
    ];
    dots.forEach(([x, y, r]) => {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawButterflyBody(ctx, len) {
    ctx.save();
    // Shadow
    ctx.shadowColor = 'rgba(0,0,0,0.5)';
    ctx.shadowBlur = 4;

    // Abdomen
    const abGrad = ctx.createLinearGradient(0, 0, len * 0.65, 0);
    abGrad.addColorStop(0, '#2d1b10');
    abGrad.addColorStop(0.5, '#120a05');
    abGrad.addColorStop(1, '#050201');

    ctx.fillStyle = abGrad;
    ctx.beginPath();
    ctx.ellipse(len * 0.35, len * 0.02, len * 0.35, len * 0.08, -0.05, 0, Math.PI * 2);
    ctx.fill();

    // Segment stripes
    ctx.strokeStyle = 'rgba(255, 240, 220, 0.45)';
    ctx.lineWidth = 1;
    for (let i = 1; i <= 6; i++) {
      const sx = len * 0.1 + i * (len * 0.08);
      ctx.beginPath();
      ctx.moveTo(sx, -len * 0.06);
      ctx.lineTo(sx, len * 0.08);
      ctx.stroke();
    }

    // Thorax
    ctx.fillStyle = '#1c0f08';
    ctx.beginPath();
    ctx.ellipse(-len * 0.08, 0, len * 0.18, len * 0.11, 0, 0, Math.PI * 2);
    ctx.fill();

    // White fur dots on thorax
    ctx.fillStyle = '#ffffff';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.arc(-len * 0.08 + i * 4, -3, 0.9, 0, Math.PI * 2);
      ctx.arc(-len * 0.08 + i * 4, 3, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Head
    ctx.fillStyle = '#120804';
    ctx.beginPath();
    ctx.arc(-len * 0.28, 0, len * 0.09, 0, Math.PI * 2);
    ctx.fill();

    // Compound eye highlight
    ctx.fillStyle = '#3a2012';
    ctx.beginPath();
    ctx.arc(-len * 0.3, -2, len * 0.04, 0, Math.PI * 2);
    ctx.fill();

    // Antennae
    ctx.strokeStyle = '#0a0502';
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(-len * 0.32, -2);
    ctx.bezierCurveTo(-len * 0.5, -len * 0.2, -len * 0.65, -len * 0.25, -len * 0.8, -len * 0.2);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-len * 0.32, 1);
    ctx.bezierCurveTo(-len * 0.5, -len * 0.05, -len * 0.68, -len * 0.08, -len * 0.82, 0);
    ctx.stroke();

    // Antenna club tips
    ctx.fillStyle = '#ff9922';
    ctx.beginPath();
    ctx.arc(-len * 0.8, -len * 0.2, 1.8, 0, Math.PI * 2);
    ctx.arc(-len * 0.82, 0, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Draw delicate bent legs
  function drawButterflyLegs(ctx, scale) {
    ctx.save();
    ctx.strokeStyle = '#180a05';
    ctx.lineWidth = 1.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const legs = [
      [[-scale * 0.1, 4], [-scale * 0.05, 14], [-scale * 0.15, 22]],
      [[0, 4], [scale * 0.1, 16], [scale * 0.02, 25]],
      [[scale * 0.15, 4], [scale * 0.28, 15], [scale * 0.22, 24]]
    ];

    legs.forEach(pts => {
      ctx.beginPath();
      ctx.moveTo(pts[0][0], pts[0][1]);
      ctx.lineTo(pts[1][0], pts[1][1]);
      ctx.lineTo(pts[2][0], pts[2][1]);
      ctx.stroke();
    });
    ctx.restore();
  }

  // Coneflower (Echinacea) rendering
  function drawConeflower(ctx, cx, cy, scale, rot = 0) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rot);

    // Stem
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 10);
    ctx.bezierCurveTo(scale * 0.1, scale * 0.8, -scale * 0.15, scale * 1.6, -scale * 0.2, scale * 2.5);
    const stemGrad = ctx.createLinearGradient(-10, 0, 10, 0);
    stemGrad.addColorStop(0, '#35521b');
    stemGrad.addColorStop(0.4, '#6b9933');
    stemGrad.addColorStop(1, '#223812');
    ctx.strokeStyle = stemGrad;
    ctx.lineWidth = Math.max(5, scale * 0.09);
    ctx.stroke();
    ctx.restore();

    // Radiating petals
    const petalCount = 18;
    for (let i = 0; i < petalCount; i++) {
      const angle = (i / petalCount) * Math.PI * 2;
      const angleDeg = (angle * 180) / Math.PI;

      // Coneflowers have drooped downward petals
      const droop = Math.sin(angle) * 0.28 + 0.72;
      const pLen = scale * (0.85 + Math.sin(i * 3.7) * 0.18) * droop;
      const pWidth = scale * 0.18;

      ctx.save();
      ctx.rotate(angle);
      ctx.translate(scale * 0.28, 0);

      // Droop curvature
      ctx.rotate(0.35 + Math.sin(angle) * 0.15);

      const pGrad = ctx.createLinearGradient(0, -pWidth / 2, pLen, pWidth / 2);
      pGrad.addColorStop(0, '#e62e8a');
      pGrad.addColorStop(0.3, '#f2449b');
      pGrad.addColorStop(0.7, '#d61c78');
      pGrad.addColorStop(1, '#9e0d54');

      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(pLen * 0.35, -pWidth * 0.65, pLen * 0.8, -pWidth * 0.5, pLen, -pWidth * 0.1);
      ctx.bezierCurveTo(pLen * 0.95, pWidth * 0.3, pLen * 0.5, pWidth * 0.65, 0, 0);
      ctx.fill();

      // Delicate longitudinal veins on petal
      ctx.strokeStyle = 'rgba(255, 180, 220, 0.45)';
      ctx.lineWidth = 0.9;
      ctx.beginPath();
      ctx.moveTo(pLen * 0.05, 0);
      ctx.quadraticCurveTo(pLen * 0.5, -pWidth * 0.12, pLen * 0.9, -pWidth * 0.05);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(120, 0, 60, 0.35)';
      ctx.beginPath();
      ctx.moveTo(pLen * 0.1, pWidth * 0.1);
      ctx.quadraticCurveTo(pLen * 0.5, pWidth * 0.18, pLen * 0.85, 0);
      ctx.stroke();

      ctx.restore();
    }

    // Shadow on base of cone
    ctx.beginPath();
    ctx.ellipse(0, scale * 0.05, scale * 0.32, scale * 0.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(40, 15, 20, 0.4)';
    ctx.fill();

    // Central spiky cone (dome of disk florets)
    const coneRadiusX = scale * 0.36;
    const coneRadiusY = scale * 0.38;

    const coneGrad = ctx.createRadialGradient(
      -coneRadiusX * 0.25, -coneRadiusY * 0.35, coneRadiusX * 0.1,
      0, 0, coneRadiusX * 1.1
    );
    coneGrad.addColorStop(0, '#ffae19');
    coneGrad.addColorStop(0.35, '#c85008');
    coneGrad.addColorStop(0.75, '#6b1c06');
    coneGrad.addColorStop(1, '#2b0702');

    ctx.fillStyle = coneGrad;
    ctx.beginPath();
    ctx.ellipse(0, -scale * 0.02, coneRadiusX, coneRadiusY, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hundreds of rich florets / spines
    const floretCount = 130;
    for (let j = 0; j < floretCount; j++) {
      const u = Math.sqrt((j + 0.5) / floretCount);
      const theta = j * 2.3999632; // Golden angle
      const fx = Math.cos(theta) * u * (coneRadiusX * 0.88);
      const fy = Math.sin(theta) * u * (coneRadiusY * 0.88) - scale * 0.02;

      const tipDist = Math.hypot(fx + coneRadiusX * 0.2, fy + coneRadiusY * 0.3);
      const bright = Math.max(0, 1 - tipDist / (coneRadiusX * 1.1));

      ctx.fillStyle = bright > 0.5 ? '#ffe34d' : (bright > 0.25 ? '#ff7e14' : '#802008');
      ctx.beginPath();
      ctx.arc(fx, fy, 1.2 + bright * 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Spike tip highlight
      if (bright > 0.4) {
        ctx.fillStyle = '#fff4a3';
        ctx.fillRect(fx - 0.5, fy - 1.5, 1, 1.5);
      }
    }

    ctx.restore();
  }

  // Draw background lavender/salvia spires
  function drawLavenderSpire(ctx, x, baseY, height, sway = 0) {
    ctx.save();
    ctx.translate(x, baseY);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(sway * 15, -height * 0.5, sway * 30, -height);
    ctx.strokeStyle = '#435e2b';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    const florets = 28;
    for (let i = 0; i < florets; i++) {
      const t = i / florets;
      const py = -height * 0.3 - t * (height * 0.7);
      const px = Math.pow(t, 1.5) * (sway * 30);
      const spread = (1 - t * 0.6) * 11;

      // Color variation in violet/lavender
      const col = ['#8a52c9', '#a26de0', '#6332a6', '#c49bf5', '#4d218a'][i % 5];
      ctx.fillStyle = col;

      ctx.beginPath();
      ctx.ellipse(px - spread, py, 4, 2.5, -0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(px + spread, py + 1.5, 4.2, 2.5, 0.3, 0, Math.PI * 2);
      ctx.fill();

      ctx.beginPath();
      ctx.ellipse(px, py - 2, 3.5, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Draw a lush wild cosmos / poppy flower
  function drawWildFlower(ctx, cx, cy, radius, colorHex) {
    ctx.save();
    ctx.translate(cx, cy);

    // Stem
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-15, 60, -30, 150);
    ctx.strokeStyle = '#426123';
    ctx.lineWidth = 3.5;
    ctx.stroke();

    // 6 Layered ruffled petals
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const ang = (i / petals) * Math.PI * 2;
      ctx.save();
      ctx.rotate(ang);

      const pGrad = ctx.createRadialGradient(0, 0, 5, radius * 0.6, 0, radius);
      pGrad.addColorStop(0, '#ffffff');
      pGrad.addColorStop(0.2, colorHex[0]);
      pGrad.addColorStop(0.8, colorHex[1]);
      pGrad.addColorStop(1, colorHex[2]);

      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(radius * 0.4, -radius * 0.38, radius * 0.9, -radius * 0.45, radius, 0);
      ctx.bezierCurveTo(radius * 0.9, radius * 0.45, radius * 0.4, radius * 0.38, 0, 0);
      ctx.fill();

      ctx.restore();
    }

    // Center stamens
    ctx.fillStyle = '#ffcf1a';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.22, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#9e5200';
    for (let k = 0; k < 18; k++) {
      const a = k * 1.1;
      const r = (k / 18) * (radius * 0.18);
      ctx.beginPath();
      ctx.arc(Math.cos(a) * r, Math.sin(a) * r, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.restore();
  }

  // Draw natural leaves with sunlight rim
  function drawGardenLeaf(ctx, x, y, len, width, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    const grad = ctx.createLinearGradient(0, -width, len, width);
    grad.addColorStop(0, '#284511');
    grad.addColorStop(0.4, '#4d7a22');
    grad.addColorStop(0.8, '#6fa82e');
    grad.addColorStop(1, '#a6db48');

    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(len * 0.3, -width, len * 0.7, -width * 0.8, len, 0);
    ctx.bezierCurveTo(len * 0.7, width * 0.7, len * 0.3, width * 0.8, 0, 0);
    ctx.fill();

    // Central vein
    ctx.strokeStyle = '#a2d645';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(len * 0.5, -width * 0.05, len * 0.92, 0);
    ctx.stroke();

    ctx.restore();
  }

  // Second fluttering butterfly: Yellow Swallowtail
  function drawSwallowtail(ctx, x, y, scale, angle, wingFold) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // Left Wing Pair
    ctx.save();
    ctx.scale(Math.cos(wingFold), 1);

    // Forewing
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-35, -45, -80, -40, -100, -15);
    ctx.bezierCurveTo(-105, 10, -70, 35, -30, 20);
    ctx.closePath();

    const yGrad = ctx.createRadialGradient(-30, -10, 5, -50, -10, 80);
    yGrad.addColorStop(0, '#fff480');
    yGrad.addColorStop(0.4, '#ffd924');
    yGrad.addColorStop(1, '#f0a800');
    ctx.fillStyle = yGrad;
    ctx.fill();

    // Black tiger stripes
    ctx.strokeStyle = '#110c08';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-15, -12); ctx.lineTo(-28, -35);
    ctx.moveTo(-32, -8); ctx.lineTo(-52, -38);
    ctx.moveTo(-50, 0); ctx.lineTo(-75, -28);
    ctx.stroke();

    ctx.lineWidth = 9;
    ctx.stroke();

    // Hindwing with tail
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-20, 15, -55, 15, -70, 45);
    // Swallowtail extension!
    ctx.lineTo(-82, 75);
    ctx.lineTo(-73, 62);
    ctx.bezierCurveTo(-50, 70, -20, 55, 0, 18);
    ctx.closePath();
    ctx.fillStyle = '#ffce1c';
    ctx.fill();

    ctx.lineWidth = 6;
    ctx.strokeStyle = '#120c08';
    ctx.stroke();

    // Blue & orange eye spots on hindwing
    ctx.fillStyle = '#1e72e6';
    ctx.beginPath();
    ctx.arc(-48, 52, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff4d00';
    ctx.beginPath();
    ctx.arc(-35, 45, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Right Wing Pair (mirrored with fold)
    ctx.save();
    ctx.scale(-Math.cos(wingFold + 0.1), 1);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(-35, -45, -80, -40, -100, -15);
    ctx.bezierCurveTo(-105, 10, -70, 35, -30, 20);
    ctx.closePath();
    ctx.fillStyle = yGrad;
    ctx.fill();

    ctx.strokeStyle = '#110c08';
    ctx.lineWidth = 4.5;
    ctx.beginPath();
    ctx.moveTo(-15, -12); ctx.lineTo(-28, -35);
    ctx.moveTo(-32, -8); ctx.lineTo(-52, -38);
    ctx.moveTo(-50, 0); ctx.lineTo(-75, -28);
    ctx.stroke();
    ctx.lineWidth = 9;
    ctx.stroke();

    // Hindwing
    ctx.beginPath();
    ctx.moveTo(0, 5);
    ctx.bezierCurveTo(-20, 15, -55, 15, -70, 45);
    ctx.lineTo(-82, 75);
    ctx.lineTo(-73, 62);
    ctx.bezierCurveTo(-50, 70, -20, 55, 0, 18);
    ctx.closePath();
    ctx.fillStyle = '#ffce1c';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#120c08';
    ctx.stroke();

    ctx.fillStyle = '#1e72e6';
    ctx.beginPath();
    ctx.arc(-48, 52, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ff4d00';
    ctx.beginPath();
    ctx.arc(-35, 45, 2.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();

    // Body
    ctx.fillStyle = '#18120a';
    ctx.beginPath();
    ctx.ellipse(0, 12, 3.8, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, -6, 4.2, 0, Math.PI * 2);
    ctx.fill();

    // Antennae
    ctx.strokeStyle = '#120c08';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(-1, -8); ctx.quadraticCurveTo(-12, -22, -22, -26);
    ctx.moveTo(1, -8); ctx.quadraticCurveTo(12, -22, 22, -26);
    ctx.stroke();

    ctx.restore();
  }

  // Soft fluttering white/blue butterfly in distant bokeh
  function drawDistantButterfly(ctx, x, y, scale, angle, wingAngle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(scale, scale);
    ctx.globalAlpha = 0.65;

    const span = Math.cos(wingAngle) * 22;

    // Wing Left
    ctx.fillStyle = '#e8f7ff';
    ctx.beginPath();
    ctx.ellipse(-span * 0.6, -10, Math.abs(span), 14, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Wing Right
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(span * 0.6, -10, Math.abs(span), 14, 0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#405566';
    ctx.beginPath();
    ctx.ellipse(0, -2, 2, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Main rendering loop with smooth time animation
  let startTime = performance.now();

  function animate(now) {
    const elapsed = (now - startTime) * 0.001;

    // 1. Lush Garden Background Gradient
    const bg = ctx.createLinearGradient(0, 0, width * 0.6, height);
    bg.addColorStop(0, '#c7ebb0');
    bg.addColorStop(0.3, '#74ab4d');
    bg.addColorStop(0.7, '#315e21');
    bg.addColorStop(1, '#1b3810');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, width, height);

    // Warm Sunbeam Sky Bleed from top-left
    const sunGlow = ctx.createRadialGradient(80, 0, 10, 140, 60, 380);
    sunGlow.addColorStop(0, 'rgba(255, 252, 210, 0.95)');
    sunGlow.addColorStop(0.25, 'rgba(255, 235, 170, 0.55)');
    sunGlow.addColorStop(0.65, 'rgba(255, 210, 120, 0.18)');
    sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sunGlow;
    ctx.fillRect(0, 0, width, height);

    // 2. Soft Bokeh Orbs in Background
    ctx.save();
    bokehs.forEach((b, idx) => {
      const driftY = Math.sin(elapsed * 0.6 + idx) * 4;
      ctx.beginPath();
      ctx.arc(b.x, b.y + driftY, b.r, 0, Math.PI * 2);
      ctx.fillStyle = b.color + b.alpha + ')';
      ctx.fill();

      // Soft bright ring
      ctx.lineWidth = 1.2;
      ctx.strokeStyle = b.color + (b.alpha * 0.7) + ')';
      ctx.stroke();
    });
    ctx.restore();

    // 3. Volumetric Golden Sun Rays
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const rayAngles = [0.45, 0.62, 0.82, 1.05];
    rayAngles.forEach((ang, idx) => {
      ctx.save();
      ctx.translate(60, -20);
      ctx.rotate(ang + Math.sin(elapsed * 0.2 + idx) * 0.02);
      const rayGrad = ctx.createLinearGradient(0, 0, 520, 0);
      rayGrad.addColorStop(0, 'rgba(255, 245, 180, 0.22)');
      rayGrad.addColorStop(0.5, 'rgba(255, 220, 140, 0.12)');
      rayGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = rayGrad;
      ctx.beginPath();
      ctx.moveTo(0, -15);
      ctx.lineTo(520, -70);
      ctx.lineTo(520, 70);
      ctx.lineTo(0, 15);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();

    // 4. Distant Lavender & Wildflower Spires (Midground)
    drawLavenderSpire(ctx, 70, 360, 160, Math.sin(elapsed * 1.1) * 0.2);
    drawLavenderSpire(ctx, 110, 390, 180, Math.sin(elapsed * 0.9 + 1) * 0.18);
    drawLavenderSpire(ctx, 145, 370, 140, Math.sin(elapsed * 1.3 + 2) * 0.15);
    drawLavenderSpire(ctx, 420, 390, 170, Math.sin(elapsed * 1.0 + 3) * 0.16);
    drawLavenderSpire(ctx, 460, 410, 150, Math.sin(elapsed * 0.8 + 4) * 0.2);

    // Distant fluttering cabbage white
    const distFlyX = 140 + Math.sin(elapsed * 1.8) * 45;
    const distFlyY = 160 + Math.cos(elapsed * 2.2) * 30;
    drawDistantButterfly(ctx, distFlyX, distFlyY, 0.6, Math.sin(elapsed * 1.5) * 0.4 - 0.2, elapsed * 14);

    // 5. Rich Foliage & Leaves in Foreground / Lower Midground
    drawGardenLeaf(ctx, 100, 480, 140, 42, -0.65 + Math.sin(elapsed * 0.8) * 0.03);
    drawGardenLeaf(ctx, 220, 520, 150, 45, -1.2 + Math.sin(elapsed * 0.7 + 1) * 0.03);
    drawGardenLeaf(ctx, 360, 510, 160, 48, -2.1 + Math.sin(elapsed * 0.9 + 2) * 0.03);
    drawGardenLeaf(ctx, 430, 470, 130, 38, -2.4);

    // Coral/Orange Poppy in lower-left
    drawWildFlower(ctx, 95, 410, 44, ['#ffaa40', '#f24d18', '#b81c00']);

    // Soft Pink Cosmos in lower-right
    drawWildFlower(ctx, 415, 380, 48, ['#ffa8e2', '#e6228c', '#8a004b']);

    // 6. HERO FLOWER: Large Glowing Coneflower (Center-Right)
    const flowerSway = Math.sin(elapsed * 0.7) * 0.02;
    drawConeflower(ctx, 280, 335, 122, flowerSway);

    // 7. HERO BUTTERFLY: Monarch Perched on Coneflower
    // Gently flexing wings and feeling the morning sun
    ctx.save();
    const monarchX = 270 + Math.sin(elapsed * 0.7) * 2;
    const monarchY = 272 + Math.cos(elapsed * 0.7) * 1.5;

    ctx.translate(monarchX, monarchY);
    ctx.rotate(-0.25 + flowerSway);

    // Butterfly's cast shadow on the flower dome
    ctx.save();
    ctx.translate(14, 18);
    ctx.scale(0.85, 0.4);
    ctx.rotate(0.3);
    ctx.fillStyle = 'rgba(25, 8, 4, 0.42)';
    ctx.beginPath();
    ctx.ellipse(0, 0, 45, 18, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Perched legs holding onto the spiky cone
    drawButterflyLegs(ctx, 60);

    // Wings fanning rhythm: gentle slow breath with subtle quick trembles
    const fanAngle = Math.sin(elapsed * 2.5) * 0.18 + Math.sin(elapsed * 7.0) * 0.04 + 0.35;

    // Left (Farther) Forewing
    ctx.save();
    ctx.translate(-4, -6);
    ctx.rotate(-0.85 - fanAngle * 0.45);
    ctx.scale(0.68, 0.72);
    drawMonarchForewing(ctx, 100, 115, false);
    ctx.restore();

    // Right (Near) Hindwing
    ctx.save();
    ctx.translate(1, -2);
    ctx.rotate(0.28 + fanAngle * 0.15);
    ctx.scale(0.72, 0.75);
    drawMonarchHindwing(ctx, 80, 85);
    ctx.restore();

    // Right (Near) Forewing - glorious backlight glow
    ctx.save();
    ctx.translate(-6, -8);
    ctx.rotate(-0.62 - fanAngle);
    ctx.scale(0.82, 0.85);
    drawMonarchForewing(ctx, 115, 130, true);
    ctx.restore();

    // Monarch Body
    drawButterflyBody(ctx, 42);

    ctx.restore();

    // 8. SECOND FLUTTERING BUTTERFLY: Yellow Tiger Swallowtail
    // Dancing gracefully in the air above and to the left
    const stTime = elapsed * 1.4;
    const stX = 180 + Math.sin(stTime * 1.2) * 60 + Math.cos(stTime * 0.7) * 20;
    const stY = 145 + Math.cos(stTime * 1.5) * 35 + Math.sin(stTime * 2.1) * 15;
    const stAngle = 0.2 + Math.sin(stTime * 1.2) * 0.25 - (Math.cos(stTime * 1.5) * 0.2);
    const stWingFlutter = elapsed * 18.0;

    drawSwallowtail(ctx, stX, stY, 0.58, stAngle, stWingFlutter);

    // 9. Golden Pollen & Shimmering Light Particles
    ctx.save();
    pollen.forEach((p) => {
      const px = (p.x + Math.sin(elapsed * p.speed + p.phase) * 15) % width;
      const py = (p.y - elapsed * p.speed * 18) % height;
      const realY = py < 0 ? py + height : py;
      const alpha = p.baseAlpha * (0.6 + 0.4 * Math.sin(elapsed * 2.5 + p.phase));

      const pGrad = ctx.createRadialGradient(px, realY, 0, px, realY, p.r * 2.8);
      pGrad.addColorStop(0, `rgba(255, 255, 210, ${alpha})`);
      pGrad.addColorStop(0.4, `rgba(255, 210, 110, ${alpha * 0.7})`);
      pGrad.addColorStop(1, 'rgba(255, 190, 80, 0)');

      ctx.fillStyle = pGrad;
      ctx.beginPath();
      ctx.arc(px, realY, p.r * 2.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // 10. Cinematic Warm Tone Vignette
    const vignette = ctx.createRadialGradient(width * 0.5, height * 0.48, width * 0.32, width * 0.5, height * 0.5, width * 0.72);
    vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vignette.addColorStop(0.7, 'rgba(20, 10, 2, 0.12)');
    vignette.addColorStop(1, 'rgba(10, 5, 0, 0.45)');
    ctx.fillStyle = vignette;
    ctx.fillRect(0, 0, width, height);

    requestAnimationFrame(animate);
  }

  requestAnimationFrame(animate);
}