async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width * 2;
  canvas.height = height * 2;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // --- 1. DEEP TRANQUIL WATER BACKGROUND ---
  const waterGrad = ctx.createLinearGradient(0, 0, width, height);
  waterGrad.addColorStop(0.0, '#10527c');
  waterGrad.addColorStop(0.3, '#0c628e');
  waterGrad.addColorStop(0.65, '#07486e');
  waterGrad.addColorStop(1.0, '#032a48');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 0, width, height);

  // Soft sky & cloud reflections across water
  const skyGrad = ctx.createLinearGradient(0, 0, width, height * 0.7);
  skyGrad.addColorStop(0.0, 'rgba(180, 230, 255, 0.35)');
  skyGrad.addColorStop(0.4, 'rgba(120, 200, 240, 0.18)');
  skyGrad.addColorStop(0.8, 'rgba(40, 140, 190, 0.05)');
  skyGrad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Organic soft clouds / skylight glow
  function drawSkyReflection(x, y, rx, ry, angle, opacity) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    g.addColorStop(0, `rgba(215, 245, 255, ${opacity})`);
    g.addColorStop(0.5, `rgba(160, 220, 250, ${opacity * 0.5})`);
    g.addColorStop(1, 'rgba(100, 180, 230, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawSkyReflection(140, 120, 180, 90, -0.2, 0.45);
  drawSkyReflection(380, 220, 220, 110, 0.3, 0.35);
  drawSkyReflection(220, 360, 250, 120, -0.1, 0.25);

  // Submerged depth foliage (hints of deep underwater leaves/stems)
  function drawSubmergedGhost(x, y, r, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.beginPath();
    ctx.ellipse(0, 0, r, r * 0.8, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 45, 40, 0.35)';
    ctx.filter = 'blur(12px)';
    ctx.fill();
    ctx.filter = 'none';
    ctx.restore();
  }
  drawSubmergedGhost(120, 280, 90, 0.3);
  drawSubmergedGhost(270, 420, 110, -0.4);
  drawSubmergedGhost(420, 150, 80, 0.5);

  // Lilies placement definition
  const lilies = [
    { x: 180, y: 295, scale: 1.12, rot: 0.1 },
    { x: 345, y: 180, scale: 0.88, rot: -0.35 },
    { x: 385, y: 370, scale: 0.82, rot: 0.4 }
  ];

  // --- 2. GENTLE RIPPLES EMANATING FROM BLOSSOMS ---
  function drawWaterRipples(cx, cy, maxR, count, intensity) {
    ctx.save();
    for (let i = 1; i <= count; i++) {
      const prog = i / count;
      const r = 24 + prog * (maxR - 24);
      const alpha = Math.sin(prog * Math.PI) * intensity;
      const ry = r * 0.65; // Perspectival foreshortening

      // Highlight crest (upper arc reflecting sky)
      ctx.beginPath();
      ctx.ellipse(cx, cy, r, ry, 0, -Math.PI * 0.95, -Math.PI * 0.05);
      ctx.strokeStyle = `rgba(220, 248, 255, ${alpha * 0.75})`;
      ctx.lineWidth = 1.4 + prog * 1.2;
      ctx.stroke();

      // Shadow trough (lower arc)
      ctx.beginPath();
      ctx.ellipse(cx, cy, r + 0.8, ry + 0.5, 0, Math.PI * 0.05, Math.PI * 0.95);
      ctx.strokeStyle = `rgba(3, 30, 50, ${alpha * 0.65})`;
      ctx.lineWidth = 1.6 + prog * 1.0;
      ctx.stroke();

      // Fine secondary refraction ring
      ctx.beginPath();
      ctx.ellipse(cx, cy + 1, r * 1.01, ry * 1.01, 0, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(130, 215, 255, ${alpha * 0.25})`;
      ctx.lineWidth = 0.8;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Draw concentric ripples from each flower origin
  drawWaterRipples(lilies[0].x, lilies[0].y + 10, 180, 9, 0.42);
  drawWaterRipples(lilies[1].x, lilies[1].y + 8, 140, 7, 0.38);
  drawWaterRipples(lilies[2].x, lilies[2].y + 8, 130, 7, 0.35);

  // --- 3. LILY PADS (LEAVES) ---
  const pads = [
    { x: 140, y: 310, r: 88, rot: 0.8, notch: 0.35 },
    { x: 235, y: 340, r: 68, rot: -1.2, notch: 0.38 },
    { x: 375, y: 165, r: 76, rot: 2.1, notch: 0.32 },
    { x: 300, y: 210, r: 52, rot: -0.4, notch: 0.4 },
    { x: 425, y: 380, r: 70, rot: -2.3, notch: 0.36 },
    { x: 340, y: 410, r: 56, rot: 0.5, notch: 0.35 },
    { x: 70, y: 220, r: 62, rot: 1.4, notch: 0.38 },
    { x: 440, y: 260, r: 48, rot: -1.8, notch: 0.35 }
  ];

  function drawLilyPad(pad) {
    ctx.save();
    ctx.translate(pad.x, pad.y);
    ctx.rotate(pad.rot);
    const r = pad.r;
    const ry = r * 0.82; // Slight tilt
    const notchAng = pad.notch;

    // Contact drop shadow on water
    ctx.beginPath();
    ctx.ellipse(4, 8, r * 1.02, ry * 1.02, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 22, 38, 0.48)';
    ctx.filter = 'blur(6px)';
    ctx.fill();
    ctx.filter = 'none';

    // Lily pad outline with characteristic notch
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.ellipse(0, 0, r, ry, 0, notchAng, Math.PI * 2 - notchAng);
    ctx.closePath();

    // Pad surface gradient
    const padGrad = ctx.createRadialGradient(-r * 0.15, -ry * 0.15, r * 0.05, 0, 0, r);
    padGrad.addColorStop(0.0, '#3e8f4c');
    padGrad.addColorStop(0.4, '#246b38');
    padGrad.addColorStop(0.8, '#134e2c');
    padGrad.addColorStop(1.0, '#0c3822');
    ctx.fillStyle = padGrad;
    ctx.fill();

    // Subtle edge rim (slight curl / reddish brown rim)
    ctx.strokeStyle = 'rgba(75, 120, 60, 0.6)';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Radiating leaf veins
    ctx.save();
    ctx.clip();
    ctx.strokeStyle = 'rgba(110, 195, 110, 0.28)';
    ctx.lineWidth = 1.1;
    const veins = 14;
    for (let i = 0; i < veins; i++) {
      const th = notchAng + ((Math.PI * 2 - notchAng * 2) * i) / (veins - 1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const cpX = Math.cos(th) * (r * 0.5) + (Math.random() - 0.5) * 8;
      const cpY = Math.sin(th) * (ry * 0.5) + (Math.random() - 0.5) * 8;
      const endX = Math.cos(th) * r;
      const endY = Math.sin(th) * ry;
      ctx.quadraticCurveTo(cpX, cpY, endX, endY);
      ctx.stroke();
    }

    // Wet sheen overlay on pad
    const sheen = ctx.createLinearGradient(-r, -ry, r * 0.6, ry * 0.8);
    sheen.addColorStop(0.0, 'rgba(210, 245, 230, 0.25)');
    sheen.addColorStop(0.5, 'rgba(255, 255, 255, 0.03)');
    sheen.addColorStop(1.0, 'rgba(0, 0, 0, 0.15)');
    ctx.fillStyle = sheen;
    ctx.fill();

    // Tiny water beads on pad
    const beads = [
      { bx: r * 0.25, by: -ry * 0.3, br: 3.2 },
      { bx: r * 0.28, by: -ry * 0.25, br: 2 },
      { bx: -r * 0.35, by: ry * 0.15, br: 2.8 }
    ];
    beads.forEach(b => {
      ctx.beginPath();
      ctx.arc(b.bx, b.by, b.br, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.fill();
      ctx.beginPath();
      ctx.arc(b.bx - b.br * 0.3, b.by - b.br * 0.3, b.br * 0.35, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    });

    ctx.restore();
    ctx.restore();
  }

  pads.forEach(p => drawLilyPad(p));

  // --- 4. PRISTINE WHITE WATERLILIES ---
  function drawSinglePetal(len, wid, curl, toneShift = 0) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);

    const cp1x = -wid * 0.95;
    const cp1y = -len * 0.45;
    const cp2x = -wid * (0.8 - curl * 0.2);
    const cp2y = -len * 0.85;

    const cp3x = wid * (0.8 - curl * 0.2);
    const cp3y = -len * 0.85;
    const cp4x = wid * 0.95;
    const cp4y = -len * 0.45;

    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, 0, -len);
    ctx.bezierCurveTo(cp3x, cp3y, cp4x, cp4y, 0, 0);
    ctx.closePath();

    // Petal gradient: ivory base, luminescent white body, translucent shaded tip/edges
    const grad = ctx.createLinearGradient(0, 0, 0, -len);
    if (toneShift === 0) {
      // Outer resting petals: faint aquatic/lavender tint at bottom, radiant white center
      grad.addColorStop(0.0, 'rgba(238, 244, 235, 0.95)');
      grad.addColorStop(0.2, 'rgba(242, 248, 252, 0.98)');
      grad.addColorStop(0.7, '#ffffff');
      grad.addColorStop(1.0, 'rgba(250, 253, 255, 0.98)');
    } else if (toneShift === 1) {
      // Mid upright petals: crisp pristine white with delicate warm ivory glow
      grad.addColorStop(0.0, 'rgba(252, 248, 225, 0.98)');
      grad.addColorStop(0.35, '#ffffff');
      grad.addColorStop(0.9, '#ffffff');
      grad.addColorStop(1.0, 'rgba(240, 248, 255, 0.95)');
    } else {
      // Inner cupping petals: pure brilliant white with golden warmth at root
      grad.addColorStop(0.0, '#fff4bb');
      grad.addColorStop(0.25, '#ffffff');
      grad.addColorStop(1.0, '#ffffff');
    }

    ctx.fillStyle = grad;
    ctx.fill();

    // Petal delicate center rib vein
    ctx.beginPath();
    ctx.moveTo(0, -len * 0.1);
    ctx.lineTo(0, -len * 0.9);
    ctx.strokeStyle = 'rgba(220, 235, 245, 0.4)';
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Crisp soft edge
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
    ctx.lineWidth = 0.6;
    ctx.stroke();

    ctx.restore();
  }

  function drawWaterlily(x, y, scale, rotation) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale * 0.88); // Slight natural perspective tilt
    ctx.rotate(rotation);

    // Deep contact shadow under blossom
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 6, 42, 28, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(2, 20, 32, 0.55)';
    ctx.filter = 'blur(8px)';
    ctx.fill();
    ctx.restore();

    // Layer 1: Green outer sepals beneath the flower
    const sepals = 4;
    for (let i = 0; i < sepals; i++) {
      ctx.save();
      const angle = (Math.PI * 2 * i) / sepals + 0.35;
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.quadraticCurveTo(-14, -28, 0, -56);
      ctx.quadraticCurveTo(14, -28, 0, 0);
      const sepGrad = ctx.createLinearGradient(0, 0, 0, -56);
      sepGrad.addColorStop(0, '#1c4a2a');
      sepGrad.addColorStop(0.7, '#2f6e3c');
      sepGrad.addColorStop(1, '#538258');
      ctx.fillStyle = sepGrad;
      ctx.fill();
      ctx.restore();
    }

    // Layer 2: Outermost wide petals (spreading gently onto water surface)
    const layer1Count = 10;
    for (let i = 0; i < layer1Count; i++) {
      ctx.save();
      const angle = (Math.PI * 2 * i) / layer1Count;
      ctx.rotate(angle);
      // Soft petal drop shadow onto underlying petals/water
      ctx.shadowColor = 'rgba(6, 40, 62, 0.22)';
      ctx.shadowBlur = 6;
      ctx.shadowOffsetY = 3;
      drawSinglePetal(56, 17, 0.1, 0);
      ctx.restore();
    }

    // Layer 3: Secondary outer petals (interspersed, curving slightly upward)
    const layer2Count = 11;
    for (let i = 0; i < layer2Count; i++) {
      ctx.save();
      const angle = (Math.PI * 2 * (i + 0.5)) / layer2Count;
      ctx.rotate(angle);
      ctx.shadowColor = 'rgba(10, 48, 70, 0.16)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      drawSinglePetal(50, 15, 0.2, 1);
      ctx.restore();
    }

    // Layer 4: Middle upright cupping petals
    const layer3Count = 12;
    for (let i = 0; i < layer3Count; i++) {
      ctx.save();
      const angle = (Math.PI * 2 * i) / layer3Count + 0.2;
      ctx.rotate(angle);
      ctx.shadowColor = 'rgba(12, 50, 75, 0.14)';
      ctx.shadowBlur = 4;
      ctx.shadowOffsetY = 2;
      drawSinglePetal(42, 13, 0.35, 1);
      ctx.restore();
    }

    // Layer 5: Inner tender petals framing the golden core
    const layer4Count = 10;
    for (let i = 0; i < layer4Count; i++) {
      ctx.save();
      const angle = (Math.PI * 2 * (i + 0.5)) / layer4Count;
      ctx.rotate(angle);
      ctx.shadowColor = 'rgba(20, 50, 70, 0.12)';
      ctx.shadowBlur = 3;
      drawSinglePetal(32, 10, 0.5, 2);
      ctx.restore();
    }

    // Center Stamens & Pistil (Vibrant Yellow / Gold Core)
    // Pistil disc base
    ctx.save();
    const coreGrad = ctx.createRadialGradient(0, 0, 1, 0, 0, 14);
    coreGrad.addColorStop(0.0, '#ffe853');
    coreGrad.addColorStop(0.5, '#f5af12');
    coreGrad.addColorStop(0.9, '#de8004');
    coreGrad.addColorStop(1.0, '#b85e00');
    ctx.fillStyle = coreGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 14, 0, Math.PI * 2);
    ctx.fill();

    // Radiating delicate golden stamens (multiple tiers)
    const stamenRings = [
      { count: 24, r: 18, len: 14, w: 2.2, color: '#fbc02d', tip: '#fff176' },
      { count: 20, r: 13, len: 12, w: 2.0, color: '#f59e0b', tip: '#ffeb3b' },
      { count: 16, r: 8,  len: 10, w: 1.8, color: '#d97706', tip: '#fef08a' },
      { count: 10, r: 3,  len: 7,  w: 1.5, color: '#b45309', tip: '#fde047' }
    ];

    stamenRings.forEach(ring => {
      for (let i = 0; i < ring.count; i++) {
        ctx.save();
        const a = (Math.PI * 2 * i) / ring.count + (ring.r * 0.1);
        ctx.rotate(a);
        ctx.translate(0, -ring.r * 0.45);

        // Stamen filament / anther
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(1.5, -ring.len * 0.5, 0.8, -ring.len);
        ctx.strokeStyle = ring.color;
        ctx.lineWidth = ring.w;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Tip pollen anther
        ctx.beginPath();
        ctx.arc(0.8, -ring.len, ring.w * 0.8, 0, Math.PI * 2);
        ctx.fillStyle = ring.tip;
        ctx.fill();
        ctx.restore();
      }
    });

    // Central stigmatic disc pattern
    ctx.beginPath();
    ctx.arc(0, 0, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = '#ffca28';
    ctx.fill();
    for (let s = 0; s < 8; s++) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const sa = (Math.PI * 2 * s) / 8;
      ctx.lineTo(Math.cos(sa) * 4, Math.sin(sa) * 4);
      ctx.strokeStyle = '#c67c00';
      ctx.lineWidth = 0.7;
      ctx.stroke();
    }

    ctx.restore();
    ctx.restore();
  }

  // Draw the three pristine blossoms in order (back to front)
  drawWaterlily(lilies[1].x, lilies[1].y, lilies[1].scale, lilies[1].rot);
  drawWaterlily(lilies[2].x, lilies[2].y, lilies[2].scale, lilies[2].rot);
  drawWaterlily(lilies[0].x, lilies[0].y, lilies[0].scale, lilies[0].rot);

  // --- 5. FINISHING ATMOSPHERIC HIGHLIGHTS & WATER SPARKLES ---
  // Subtle crystal sun glints on the gentle ripples
  const sparkles = [
    { x: 195, y: 220, r: 2.2, op: 0.85 },
    { x: 260, y: 245, r: 1.6, op: 0.7 },
    { x: 285, y: 140, r: 2.0, op: 0.75 },
    { x: 120, y: 395, r: 1.8, op: 0.65 },
    { x: 420, y: 310, r: 1.9, op: 0.7 },
    { x: 340, y: 280, r: 2.4, op: 0.9 },
    { x: 470, y: 225, r: 1.5, op: 0.6 },
    { x: 220, y: 440, r: 1.7, op: 0.65 },
    { x: 85,  y: 160, r: 1.8, op: 0.55 },
    { x: 315, y: 460, r: 2.1, op: 0.75 }
  ];

  sparkles.forEach(s => {
    ctx.save();
    ctx.translate(s.x, s.y);

    // Soft diamond twinkle
    const sg = ctx.createRadialGradient(0, 0, 0, 0, 0, s.r * 3.5);
    sg.addColorStop(0.0, `rgba(255, 255, 255, ${s.op})`);
    sg.addColorStop(0.4, `rgba(210, 245, 255, ${s.op * 0.5})`);
    sg.addColorStop(1.0, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(0, 0, s.r * 3.5, 0, Math.PI * 2);
    ctx.fill();

    // Four-point delicate glint cross
    ctx.strokeStyle = `rgba(255, 255, 255, ${s.op * 0.9})`;
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(-s.r * 2.8, 0);
    ctx.lineTo(s.r * 2.8, 0);
    ctx.moveTo(0, -s.r * 2.8);
    ctx.lineTo(0, s.r * 2.8);
    ctx.stroke();

    ctx.restore();
  });

  // Soft overall ambient vignette for deep photographic focus and tranquility
  const vignette = ctx.createRadialGradient(width * 0.48, height * 0.52, width * 0.35, width * 0.5, height * 0.5, width * 0.72);
  vignette.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(2, 20, 36, 0.12)');
  vignette.addColorStop(1.0, 'rgba(1, 14, 26, 0.42)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
}