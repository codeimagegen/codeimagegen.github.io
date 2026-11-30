async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for consistent realistic organic placement
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // 1. Vibrant Clear Blue Water Background & Sky Reflection
  const waterGrad = ctx.createLinearGradient(0, 0, 512, 512);
  waterGrad.addColorStop(0, '#4fc3f7');   // Bright sky reflection at top-left
  waterGrad.addColorStop(0.35, '#039be5'); // Vibrant clear blue
  waterGrad.addColorStop(0.7, '#0277bd');  // Deeper azure
  waterGrad.addColorStop(1, '#004c8c');    // Deep tranquil pond bottom-right
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft sky clouds reflection on the water surface
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const cloud Spots = [
    { x: 120, y: 80, r: 180, a: 0.22 },
    { x: 380, y: 150, r: 220, a: 0.15 },
    { x: 200, y: 380, r: 250, a: 0.10 },
  ];
  cloudSpots.forEach(c => {
    const g = ctx.createRadialGradient(c.x, c.y, 10, c.x, c.y, c.r);
    g.addColorStop(0, `rgba(220, 248, 255, ${c.a})`);
    g.addColorStop(1, 'rgba(220, 248, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Subtle underwater caustic light rays / depth variation
  for (let i = 0; i < 25; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const r = 30 + rand() * 70;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(120, 230, 255, 0.06)');
    g.addColorStop(1, 'rgba(0, 150, 255, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.4, r * 0.7, rand() * 0.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Lily positions & sizes
  const lilies = [
    { x: 165, y: 205, radius: 64, rot: 0.15 },
    { x: 355, y: 275, radius: 56, rot: 1.2 },
    { x: 225, y: 385, radius: 48, rot: 2.4 }
  ];

  // 2. Underwater Stems (adds clarity to the water)
  ctx.save();
  lilies.forEach(l => {
    ctx.beginPath();
    ctx.moveTo(l.x, l.y);
    ctx.quadraticCurveTo(l.x + 20, l.y + 80, l.x - 10, 540);
    ctx.strokeStyle = 'rgba(10, 65, 80, 0.35)';
    ctx.lineWidth = l.radius * 0.12;
    ctx.lineCap = 'round';
    ctx.filter = 'blur(4px)';
    ctx.stroke();
  });
  ctx.restore();

  // 3. Subtle Lily Pads (supporting the blossoms without stealing focus)
  function drawLilyPad(x, y, radius, angle, notchAngle, alpha = 0.85) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Pad shadow in water
    ctx.save();
    ctx.translate(4, 8);
    ctx.beginPath();
    ctx.arc(0, 0, radius, notchAngle + 0.25, notchAngle + Math.PI * 2 - 0.25);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fillStyle = 'rgba(0, 35, 65, 0.35)';
    ctx.filter = 'blur(6px)';
    ctx.fill();
    ctx.restore();

    // Pad body
    ctx.beginPath();
    ctx.arc(0, 0, radius, notchAngle + 0.22, notchAngle + Math.PI * 2 - 0.22);
    ctx.lineTo(0, 0);
    ctx.closePath();

    const padGrad = ctx.createRadialGradient(-radius * 0.2, -radius * 0.2, 5, 0, 0, radius);
    padGrad.addColorStop(0, `rgba(65, 155, 115, ${alpha})`);
    padGrad.addColorStop(0.7, `rgba(35, 115, 90, ${alpha})`);
    padGrad.addColorStop(0.95, `rgba(25, 90, 75, ${alpha})`);
    padGrad.addColorStop(1, `rgba(80, 160, 120, ${alpha})`);
    ctx.fillStyle = padGrad;
    ctx.fill();

    // Subtle veins
    ctx.strokeStyle = `rgba(110, 190, 140, ${alpha * 0.25})`;
    ctx.lineWidth = 1;
    for (let a = notchAngle + 0.5; a < notchAngle + Math.PI * 2 - 0.5; a += 0.45) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(
        Math.cos(a + 0.1) * radius * 0.5,
        Math.sin(a + 0.1) * radius * 0.5,
        Math.cos(a) * radius * 0.92,
        Math.sin(a) * radius * 0.92
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw a few semi-submerged/floating pads near the lilies
  drawLilyPad(135, 185, 68, 0.2, 2.2, 0.75);
  drawLilyPad(385, 255, 62, -0.4, 0.5, 0.75);
  drawLilyPad(195, 405, 52, 0.8, 3.8, 0.75);

  // 4. Gentle Concentric Water Ripples emanating from each blossom
  function drawRipples(cx, cy, baseRadius) {
    ctx.save();
    const ringCount = 6;
    for (let i = 1; i <= ringCount; i++) {
      const progress = i / ringCount;
      const r = baseRadius * 0.85 + Math.pow(i, 1.35) * 18;
      const alpha = (1 - progress) * 0.42;

      // Highlight arc (top-left light catch)
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, r * 0.92, -0.15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(225, 250, 255, ${alpha})`;
      ctx.lineWidth = 1.8 - progress * 1.1;
      ctx.stroke();

      // Shadow arc (slightly offset for 3D refraction wave look)
      ctx.beginPath();
      ctx.ellipse(cx + 1.5, cy + 2.5, r, r * 0.92, -0.15, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0, 65, 115, ${alpha * 0.75})`;
      ctx.lineWidth = 2.2 - progress * 1.2;
      ctx.stroke();
    }
    ctx.restore();
  }

  lilies.forEach(l => drawRipples(l.x, l.y, l.radius));

  // Extra secondary interference ripples for realism
  lilies.forEach(l => {
    ctx.save();
    for (let i = 1; i <= 3; i++) {
      const r = l.radius * 1.1 + i * 38;
      ctx.beginPath();
      ctx.arc(l.x, l.y, r, -0.8, 1.8);
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.18 - i * 0.05})`;
      ctx.lineWidth = 1;
      ctx.stroke();
    }
    ctx.restore();
  });

  // 5. Pristine White Waterlilies
  function drawPetal(length, width, openness, cupFactor, isSepal = false) {
    ctx.beginPath();
    ctx.moveTo(0, 0);
    // Right curve to pointed tip
    ctx.bezierCurveTo(
      width * 0.95, -length * 0.22,
      width * 0.75, -length * 0.78,
      0, -length
    );
    // Left curve back to base
    ctx.bezierCurveTo(
      -width * 0.75, -length * 0.78,
      -width * 0.95, -length * 0.22,
      0, 0
    );
    ctx.closePath();

    // Subtle drop shadow between petal layers
    ctx.shadowColor = 'rgba(5, 45, 75, 0.22)';
    ctx.shadowBlur = 6;
    ctx.shadowOffsetX = 1;
    ctx.shadowOffsetY = 2;

    const grad = ctx.createLinearGradient(0, 0, 0, -length);
    if (isSepal) {
      grad.addColorStop(0, '#d7ecd9');
      grad.addColorStop(0.5, '#f2f9f4');
      grad.addColorStop(0.85, '#e0f0e3');
      grad.addColorStop(1, '#c5dec8');
    } else {
      // Warm yellow-cream glow at base from center, pure pristine white at tip
      grad.addColorStop(0, '#fff7d6');
      grad.addColorStop(0.18, '#edf4f8');
      grad.addColorStop(0.55, '#ffffff');
      grad.addColorStop(0.92, '#ffffff');
      grad.addColorStop(1, '#f2f8fc');
    }

    ctx.fillStyle = grad;
    ctx.fill();

    // Reset shadow for internal shading details
    ctx.shadowColor = 'transparent';
    ctx.shadowBlur = 0;
    ctx.shadowOffsetX = 0;
    ctx.shadowOffsetY = 0;

    // Cupping / 3D concave shading on sides of the petal
    const sideGrad = ctx.createLinearGradient(-width, -length * 0.5, width, -length * 0.5);
    sideGrad.addColorStop(0, 'rgba(180, 205, 225, 0.35)');
    sideGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0)');
    sideGrad.addColorStop(0.5, 'rgba(255, 255, 255, 0.4)');
    sideGrad.addColorStop(0.7, 'rgba(255, 255, 255, 0)');
    sideGrad.addColorStop(1, 'rgba(165, 195, 215, 0.4)');
    ctx.fillStyle = sideGrad;
    ctx.fill();

    // Central ridge highlight
    ctx.beginPath();
    ctx.moveTo(0, -length * 0.15);
    ctx.lineTo(0, -length * 0.92);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.lineWidth = 1.1;
    ctx.stroke();

    // Delicate edge definition
    ctx.strokeStyle = 'rgba(215, 232, 245, 0.6)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  function drawWaterLily(cx, cy, radius, baseRot) {
    ctx.save();
    ctx.translate(cx, cy);

    // 5a. Soft Water Reflection beneath the white petals
    ctx.save();
    ctx.translate(3, 10);
    const reflGrad = ctx.createRadialGradient(0, 0, radius * 0.1, 0, 0, radius * 1.15);
    reflGrad.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
    reflGrad.addColorStop(0.6, 'rgba(220, 245, 255, 0.25)');
    reflGrad.addColorStop(1, 'rgba(220, 245, 255, 0)');
    ctx.fillStyle = reflGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Ambient shadow directly under the flower
    const ambGrad = ctx.createRadialGradient(0, -4, radius * 0.1, 0, -4, radius * 0.98);
    ambGrad.addColorStop(0, 'rgba(0, 40, 75, 0.45)');
    ambGrad.addColorStop(0.7, 'rgba(0, 50, 90, 0.22)');
    ambGrad.addColorStop(1, 'rgba(0, 50, 90, 0)');
    ctx.fillStyle = ambGrad;
    ctx.beginPath();
    ctx.arc(0, -4, radius * 0.98, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // 5b. Outer greenish-white sepals (4-5 base petals touching the water)
    const sepalCount = 5;
    for (let i = 0; i < sepalCount; i++) {
      const angle = baseRot + (i * Math.PI * 2) / sepalCount + 0.3;
      ctx.save();
      ctx.rotate(angle);
      drawPetal(radius * 1.03, radius * 0.28, 1, 0.2, true);
      ctx.restore();
    }

    // 5c. Concentric rings of radiating pristine white petals
    const layers = [
      { count: 10, len: 1.00, wid: 0.28, offset: 0.00 },
      { count: 10, len: 0.86, wid: 0.26, offset: 0.31 },
      { count: 9,  len: 0.70, wid: 0.24, offset: 0.15 },
      { count: 8,  len: 0.52, wid: 0.21, offset: 0.48 },
      { count: 6,  len: 0.36, wid: 0.17, offset: 0.22 }
    ];

    layers.forEach((layer, lIdx) => {
      for (let i = 0; i < layer.count; i++) {
        const jitter = (rand() - 0.5) * 0.04;
        const angle = baseRot + layer.offset + (i * Math.PI * 2) / layer.count + jitter;
        ctx.save();
        ctx.rotate(angle);
        drawPetal(
          radius * layer.len,
          radius * layer.wid,
          1 - lIdx * 0.15,
          lIdx * 0.2,
          false
        );
        ctx.restore();
      }
    });

    // 5d. Golden-Yellow Radiant Center (Stamens & Pistil)
    // Warm golden ambient glow on inner petals
    const centerGlow = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.32);
    centerGlow.addColorStop(0, 'rgba(255, 190, 0, 0.65)');
    centerGlow.addColorStop(0.5, 'rgba(255, 215, 40, 0.25)');
    centerGlow.addColorStop(1, 'rgba(255, 230, 100, 0)');
    ctx.fillStyle = centerGlow;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.32, 0, Math.PI * 2);
    ctx.fill();

    // Outer ring of yellow stamens
    const outerStamens = 28;
    for (let i = 0; i < outerStamens; i++) {
      const a = (i * Math.PI * 2) / outerStamens + rand() * 0.08;
      const sLen = radius * (0.20 + (i % 2) * 0.04);
      const sWid = radius * 0.032;

      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sWid, -sLen * 0.6, 0, -sLen);
      ctx.quadraticCurveTo(-sWid, -sLen * 0.6, 0, 0);

      const stGrad = ctx.createLinearGradient(0, 0, 0, -sLen);
      stGrad.addColorStop(0, '#e67e00');
      stGrad.addColorStop(0.6, '#ffca28');
      stGrad.addColorStop(1, '#fff176');
      ctx.fillStyle = stGrad;
      ctx.fill();
      ctx.restore();
    }

    // Inner ring of shorter, deeper orange-gold stamens
    const innerStamens = 18;
    for (let i = 0; i < innerStamens; i++) {
      const a = (i * Math.PI * 2) / innerStamens + 0.15;
      const sLen = radius * 0.13;
      const sWid = radius * 0.028;

      ctx.save();
      ctx.rotate(a);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(sWid, -sLen * 0.5, 0, -sLen);
      ctx.quadraticCurveTo(-sWid, -sLen * 0.5, 0, 0);
      ctx.fillStyle = '#ffa000';
      ctx.fill();

      // Bright pollen tip
      ctx.beginPath();
      ctx.arc(0, -sLen, radius * 0.015, 0, Math.PI * 2);
      ctx.fillStyle = '#fff9c4';
      ctx.fill();
      ctx.restore();
    }

    // Central stigmatic disc
    const coreGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, radius * 0.065);
    coreGrad.addColorStop(0, '#ff6f00');
    coreGrad.addColorStop(0.7, '#ffb300');
    coreGrad.addColorStop(1, '#ffe082');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.065, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Render all three pristine white waterlilies
  lilies.forEach(l => drawWaterLily(l.x, l.y, l.radius, l.rot));

  // 6. Final Surface Sparkles & Serene Atmospheric Polish
  ctx.save();
  // Specular water glints catching the sunlight
  const glints = [
    { x: 95, y: 120, s: 2.2 },
    { x: 140, y: 95, s: 1.5 },
    { x: 250, y: 140, s: 1.8 },
    { x: 80, y: 260, s: 1.4 },
    { x: 310, y: 190, s: 2.0 },
    { x: 420, y: 180, s: 1.5 },
    { x: 290, y: 340, s: 1.7 },
    { x: 140, y: 330, s: 1.6 },
    { x: 430, y: 360, s: 1.8 }
  ];
  glints.forEach(g => {
    const grd = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, g.s * 4);
    grd.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
    grd.addColorStop(0.4, 'rgba(200, 245, 255, 0.3)');
    grd.addColorStop(1, 'rgba(200, 245, 255, 0)');
    ctx.fillStyle = grd;
    ctx.beginPath();
    ctx.arc(g.x, g.y, g.s * 4, 0, Math.PI * 2);
    ctx.fill();
  });

  // Soft sunlit atmospheric vignette
  const sunGlow = ctx.createRadialGradient(80, 60, 20, 256, 256, 480);
  sunGlow.addColorStop(0, 'rgba(255, 255, 250, 0.14)');
  sunGlow.addColorStop(0.6, 'rgba(255, 255, 255, 0)');
  sunGlow.addColorStop(1, 'rgba(0, 25, 55, 0.22)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}