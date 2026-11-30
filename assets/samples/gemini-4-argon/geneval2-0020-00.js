async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for deterministic pseudo-random numbers
  let seed = 42;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }

  // 1. Background: Wet Asphalt Pavement
  const bgGrad = ctx.createRadialGradient(180, 150, 50, 256, 256, 450);
  bgGrad.addColorStop(0, '#3a4450');
  bgGrad.addColorStop(0.5, '#252c34');
  bgGrad.addColorStop(1, '#161a20');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Asphalt noise texture
  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (rand() - 0.5) * 18;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  // Subtle wet puddles & reflections on ground
  ctx.save();
  for (let i = 0; i < 12; i++) {
    const px = rand() * 512;
    const py = rand() * 512;
    const rx = 30 + rand() * 80;
    const ry = 20 + rand() * 60;
    const puddleGrad = ctx.createRadialGradient(px, py, 5, px, py, Math.max(rx, ry));
    puddleGrad.addColorStop(0, 'rgba(120, 160, 200, 0.08)');
    puddleGrad.addColorStop(0.7, 'rgba(60, 90, 120, 0.04)');
    puddleGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = puddleGrad;
    ctx.beginPath();
    ctx.ellipse(px, py, rx, ry, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Pavement cracks/lines
  ctx.strokeStyle = 'rgba(15, 18, 22, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(0, 120);
  ctx.lineTo(512, 220);
  ctx.moveTo(140, 0);
  ctx.lineTo(40, 512);
  ctx.stroke();

  // Ripple rings on the ground
  for (let i = 0; i < 35; i++) {
    const rx = rand() * 512;
    const ry = rand() * 512;
    const maxR = 4 + rand() * 14;
    ctx.strokeStyle = `rgba(180, 210, 240, ${0.08 + rand() * 0.12})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(rx, ry, maxR, 0, Math.PI * 2);
    ctx.stroke();
    if (maxR > 8) {
      ctx.strokeStyle = `rgba(180, 210, 240, 0.05)`;
      ctx.beginPath();
      ctx.arc(rx, ry, maxR * 0.6, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // 2. Define the Seven Blue Umbrellas (sorted back-to-front by layer)
  // Light source is roughly top-left (-0.7, -0.7)
  const umbrellas = [
    // Layer 1 (Bottom / Further down)
    {
      x: 105, y: 110, r: 86, rot: 0.15, tiltX: 0.08, tiltY: 0.06,
      ribs: 8, baseHue: 222, sat: 78, light: 26, // Deep Cobalt / Navy
      pattern: 'border', borderColor: 'rgba(200, 230, 255, 0.35)'
    },
    {
      x: 410, y: 105, r: 82, rot: 0.45, tiltX: -0.1, tiltY: 0.08,
      ribs: 8, baseHue: 196, sat: 85, light: 64, // Ice / Powder Blue
      pattern: 'solid'
    },
    {
      x: 85, y: 395, r: 88, rot: 0.28, tiltX: 0.12, tiltY: -0.09,
      ribs: 8, baseHue: 214, sat: 28, light: 44, // Slate Steel Blue
      pattern: 'thin-ring'
    },
    // Layer 2 (Mid-level)
    {
      x: 405, y: 375, r: 94, rot: 0.1, tiltX: -0.11, tiltY: -0.05,
      ribs: 12, baseHue: 190, sat: 88, light: 36, // Deep Teal / Cyan-Blue
      pattern: 'solid'
    },
    {
      x: 245, y: 425, r: 85, rot: 0.52, tiltX: 0.02, tiltY: -0.14,
      ribs: 8, baseHue: 206, sat: 90, light: 50, // Vivid Cerulean
      pattern: 'alternating', altHue: 204, altSat: 85, altLight: 62
    },
    {
      x: 255, y: 95, r: 90, rot: 0.33, tiltX: 0.0, tiltY: 0.12,
      ribs: 16, baseHue: 230, sat: 70, light: 32, // Ultramarine
      pattern: 'solid'
    },
    // Layer 3 (Top / Hero Centerpiece)
    {
      x: 248, y: 255, r: 104, rot: 0.22, tiltX: -0.04, tiltY: -0.04,
      ribs: 8, baseHue: 212, sat: 92, light: 46, // Brilliant Royal Blue
      pattern: 'inner-glow'
    }
  ];

  // Function to draw a single realistic umbrella
  function drawUmbrella(u) {
    const { x, y, r, rot, tiltX, tiltY, ribs, baseHue, sat, light, pattern } = u;
    const centerX = x + tiltX * r;
    const centerY = y + tiltY * r;

    // Calculate rib tip coordinates and scallop curve control points
    const pts = [];
    const angleStep = (Math.PI * 2) / ribs;
    for (let i = 0; i < ribs; i++) {
      const a = rot + i * angleStep;
      // Slight perspective distortion based on tilt
      const px = x + Math.cos(a) * r;
      const py = y + Math.sin(a) * r;
      pts.push({ x: px, y: py, angle: a });
    }

    // Helper to trace the outer scalloped canopy path
    function traceCanopyPath(ctx, scale = 1, offsetX = 0, offsetY = 0) {
      ctx.beginPath();
      for (let i = 0; i < ribs; i++) {
        const p1 = pts[i];
        const p2 = pts[(i + 1) % ribs];
        const p1x = x + (p1.x - x) * scale + offsetX;
        const p1y = y + (p1.y - y) * scale + offsetY;
        const p2x = x + (p2.x - x) * scale + offsetX;
        const p2y = y + (p2.y - y) * scale + offsetY;

        if (i === 0) ctx.moveTo(p1x, p1y);

        // Midpoint between rib tips pulled slightly inward toward center for scalloped tension
        const midX = (p1x + p2x) / 2;
        const midY = (p1y + p2y) / 2;
        const pullFactor = ribs > 10 ? 0.045 : 0.075;
        const cpx = midX + (centerX + offsetX - midX) * pullFactor;
        const cpy = midY + (centerY + offsetY - midY) * pullFactor;

        ctx.quadraticCurveTo(cpx, cpy, p2x, p2y);
      }
      ctx.closePath();
    }

    // --- A. Drop Shadows (Ambient + Cast) ---
    ctx.save();
    traceCanopyPath(ctx, 1.02, 18, 24);
    ctx.shadowColor = 'rgba(5, 8, 12, 0.65)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetX = 6;
    ctx.shadowOffsetY = 8;
    ctx.fillStyle = 'rgba(5, 8, 12, 0.55)';
    ctx.fill();
    ctx.restore();

    // Closer contact shadow for overlapping umbrellas
    ctx.save();
    traceCanopyPath(ctx, 0.98, 7, 10);
    ctx.shadowColor = 'rgba(0, 0, 0, 0.5)';
    ctx.shadowBlur = 12;
    ctx.fillStyle = 'rgba(0, 0, 0, 0.3)';
    ctx.fill();
    ctx.restore();

    // --- B. Draw Individual Gore Panels (Fabric Wedges) ---
    const lightDir = { x: -0.707, y: -0.707 }; // Light from top-left

    for (let i = 0; i < ribs; i++) {
      const p1 = pts[i];
      const p2 = pts[(i + 1) % ribs];
      const midX = (p1.x + p2.x) / 2;
      const midY = (p1.y + p2.y) / 2;
      const pullFactor = ribs > 10 ? 0.045 : 0.075;
      const cpx = midX + (centerX - midX) * pullFactor;
      const cpy = midY + (centerY - midY) * pullFactor;

      // Normal vector of this panel pointing outward from center
      const nx = midX - centerX;
      const ny = midY - centerY;
      const nLen = Math.hypot(nx, ny) || 1;
      const normX = nx / nLen;
      const normY = ny / nLen;

      // Dot product with light direction (-1 to 1)
      const dot = normX * lightDir.x + normY * lightDir.y;

      // Determine panel base color (handle alternating pattern)
      let h = baseHue;
      let s = sat;
      let l = light;
      if (pattern === 'alternating' && i % 2 === 1) {
        h = u.altHue;
        s = u.altSat;
        l = u.altLight;
      }

      // Modulate lightness by angle to light source
      const panelLight = Math.min(88, Math.max(12, l + dot * 15));
      const innerLight = Math.min(94, panelLight + 10 + dot * 6);
      const outerLight = Math.max(8, panelLight - 8 + dot * 3);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p1.x, p1.y);
      ctx.quadraticCurveTo(cpx, cpy, p2.x, p2.y);
      ctx.closePath();
      ctx.clip();

      // Primary linear gradient along the panel from center hub to outer edge
      const panelGrad = ctx.createLinearGradient(centerX, centerY, midX, midY);
      panelGrad.addColorStop(0, `hsl(${h - 3}, ${s}%, ${innerLight}%)`);
      panelGrad.addColorStop(0.55, `hsl(${h}, ${s}%, ${panelLight}%)`);
      panelGrad.addColorStop(0.92, `hsl(${h + 3}, ${s + 4}%, ${outerLight}%)`);
      panelGrad.addColorStop(1, `hsl(${h + 5}, ${s + 8}%, ${Math.max(6, outerLight - 5)}%)`);

      ctx.fillStyle = panelGrad;
      ctx.fillRect(x - r - 10, y - r - 10, r * 2 + 20, r * 2 + 20);

      // Lateral 3D curvature shading across the width of the gore panel
      // Gives the billowed/taut fabric appearance between two ribs
      const latGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
      const side1Alpha = dot > 0 ? 0.18 : 0.08;
      const side2Alpha = dot > 0 ? 0.12 : 0.22;
      latGrad.addColorStop(0, `rgba(0, 10, 30, ${side2Alpha})`);
      latGrad.addColorStop(0.28, `rgba(255, 255, 255, ${side1Alpha * 0.7})`);
      latGrad.addColorStop(0.6, `rgba(255, 255, 255, 0)`);
      latGrad.addColorStop(1, `rgba(0, 5, 20, ${side2Alpha * 1.3})`);

      ctx.fillStyle = latGrad;
      ctx.fill();

      // Optional Pattern Details per panel
      if (pattern === 'border') {
        ctx.strokeStyle = u.borderColor;
        ctx.lineWidth = r * 0.09;
        ctx.beginPath();
        const bScale = 0.87;
        const bp1x = centerX + (p1.x - centerX) * bScale;
        const bp1y = centerY + (p1.y - centerY) * bScale;
        const bp2x = centerX + (p2.x - centerX) * bScale;
        const bp2y = centerY + (p2.y - centerY) * bScale;
        const bcpx = centerX + (cpx - centerX) * bScale;
        const bcpy = centerY + (cpy - centerY) * bScale;
        ctx.moveTo(bp1x, bp1y);
        ctx.quadraticCurveTo(bcpx, bcpy, bp2x, bp2y);
        ctx.stroke();
      } else if (pattern === 'thin-ring') {
        ctx.strokeStyle = 'rgba(220, 240, 255, 0.35)';
        ctx.lineWidth = 2;
        for (const sScale of [0.88, 0.92]) {
          ctx.beginPath();
          ctx.moveTo(centerX + (p1.x - centerX) * sScale, centerY + (p1.y - centerY) * sScale);
          ctx.quadraticCurveTo(
            centerX + (cpx - centerX) * sScale,
            centerY + (cpy - centerY) * sScale,
            centerX + (p2.x - centerX) * sScale,
            centerY + (p2.y - centerY) * sScale
          );
          ctx.stroke();
        }
      }

      // Subtle fabric weave / sheen texture lines
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.025)';
      ctx.lineWidth = 1;
      for (let t = 0.15; t < 0.95; t += 0.08) {
        ctx.beginPath();
        ctx.moveTo(centerX + (p1.x - centerX) * t, centerY + (p1.y - centerY) * t);
        ctx.lineTo(centerX + (p2.x - centerX) * t, centerY + (p2.y - centerY) * t);
        ctx.stroke();
      }

      ctx.restore();
    }

    // --- C. Overall Spherical Canopy Lighting & Sheen ---
    ctx.save();
    traceCanopyPath(ctx);
    ctx.clip();

    // Specular broad highlight on top-left facing side
    const highlightX = centerX - r * 0.35;
    const highlightY = centerY - r * 0.35;
    const specGrad = ctx.createRadialGradient(highlightX, highlightY, r * 0.02, highlightX, highlightY, r * 0.75);
    specGrad.addColorStop(0, 'rgba(235, 248, 255, 0.28)');
    specGrad.addColorStop(0.4, 'rgba(200, 230, 255, 0.10)');
    specGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = specGrad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    // Subtle dark shade on bottom-right side
    const shadowX = centerX + r * 0.45;
    const shadowY = centerY + r * 0.45;
    const shadeGrad = ctx.createRadialGradient(shadowX, shadowY, r * 0.1, shadowX, shadowY, r * 0.9);
    shadeGrad.addColorStop(0, 'rgba(0, 8, 22, 0.32)');
    shadeGrad.addColorStop(0.6, 'rgba(0, 8, 22, 0.10)');
    shadeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadeGrad;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);

    if (pattern === 'inner-glow') {
      const centerGlow = ctx.createRadialGradient(centerX, centerY, 2, centerX, centerY, r * 0.55);
      centerGlow.addColorStop(0, 'rgba(130, 215, 255, 0.35)');
      centerGlow.addColorStop(0.6, 'rgba(80, 180, 255, 0.1)');
      centerGlow.addColorStop(1, 'rgba(0, 100, 255, 0)');
      ctx.fillStyle = centerGlow;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }

    ctx.restore();

    // --- D. Structural Ridges (Rib Seams) & Outer Hem ---
    for (let i = 0; i < ribs; i++) {
      const p = pts[i];
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      const angle = Math.atan2(dy, dx);

      // Dark seam crease
      ctx.strokeStyle = `hsla(${baseHue + 5}, ${sat}%, ${Math.max(8, light - 22)}%, 0.65)`;
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Adjacent ridge highlight (catches light along the raised rib)
      const lightCatch = Math.cos(angle - Math.PI * 1.25); // stronger on top-left ribs
      const hlAlpha = 0.18 + Math.max(0, lightCatch) * 0.25;
      ctx.strokeStyle = `rgba(210, 238, 255, ${hlAlpha})`;
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(centerX + Math.sin(angle) * 1.2, centerY - Math.cos(angle) * 1.2);
      ctx.lineTo(p.x + Math.sin(angle) * 1.2, p.y - Math.cos(angle) * 1.2);
      ctx.stroke();

      // Tension folds near rib tips
      const nextP = pts[(i + 1) % ribs];
      const midX = (p.x + nextP.x) / 2;
      const midY = (p.y + nextP.y) / 2;
      ctx.strokeStyle = `rgba(255, 255, 255, ${0.06 + Math.max(0, lightCatch) * 0.08})`;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(p.x * 0.85 + centerX * 0.15, p.y * 0.85 + centerY * 0.15);
      ctx.quadraticCurveTo(
        midX * 0.92 + centerX * 0.08,
        midY * 0.92 + centerY * 0.08,
        nextP.x * 0.85 + centerX * 0.15,
        nextP.y * 0.85 + centerY * 0.15
      );
      ctx.stroke();
    }

    // Outer scalloped hem border
    ctx.save();
    traceCanopyPath(ctx);
    ctx.strokeStyle = `hsla(${baseHue + 4}, ${sat}%, ${Math.max(10, light - 18)}%, 0.85)`;
    ctx.lineWidth = 2.0;
    ctx.stroke();

    // Fine top-left rim light on the canopy edge
    traceCanopyPath(ctx, 0.993);
    const rimGrad = ctx.createLinearGradient(x - r, y - r, x + r, y + r);
    rimGrad.addColorStop(0, 'rgba(220, 242, 255, 0.45)');
    rimGrad.addColorStop(0.5, 'rgba(180, 220, 255, 0.08)');
    rimGrad.addColorStop(1, 'rgba(0, 10, 30, 0.3)');
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 1.2;
    ctx.stroke();
    ctx.restore();

    // Metallic rib tips (ferrules on outer points)
    for (let i = 0; i < ribs; i++) {
      const p = pts[i];
      const dx = p.x - centerX;
      const dy = p.y - centerY;
      const len = Math.hypot(dx, dy) || 1;
      const ux = dx / len;
      const uy = dy / len;

      ctx.strokeStyle = '#b8c8d8';
      ctx.lineWidth = 2.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(p.x - ux * 1.5, p.y - uy * 1.5);
      ctx.lineTo(p.x + ux * 2.5, p.y + uy * 2.5);
      ctx.stroke();

      ctx.fillStyle = '#eef7ff';
      ctx.beginPath();
      ctx.arc(p.x + ux * 1.5, p.y + uy * 1.5, 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- E. Water Droplets Beaded on the Fabric ---
    ctx.save();
    traceCanopyPath(ctx, 0.97);
    ctx.clip();

    const numDrops = Math.floor(28 + (r - 80) * 0.5);
    for (let d = 0; d < numDrops; d++) {
      // Distribute droplets naturally across canopy
      const dist = (0.12 + Math.pow(rand(), 0.75) * 0.84) * r;
      const ang = rand() * Math.PI * 2;
      const dx = centerX + Math.cos(ang) * dist;
      const dy = centerY + Math.sin(ang) * dist;
      const dropR = 1.0 + Math.pow(rand(), 2.2) * 2.6;

      // Tiny dark shadow under droplet
      ctx.fillStyle = 'rgba(0, 12, 32, 0.55)';
      ctx.beginPath();
      ctx.ellipse(dx + dropR * 0.35, dy + dropR * 0.45, dropR * 0.95, dropR * 0.8, Math.PI * 0.25, 0, Math.PI * 2);
      ctx.fill();

      // Droplet body (refracting brighter blue inside)
      const dropGrad = ctx.createLinearGradient(dx - dropR, dy - dropR, dx + dropR, dy + dropR);
      dropGrad.addColorStop(0, `hsla(${baseHue}, ${sat}%, ${Math.min(20, light - 15)}%, 0.75)`);
      dropGrad.addColorStop(0.5, `hsla(${baseHue - 5}, ${sat + 10}%, ${Math.min(85, light + 22)}%, 0.8)`);
      dropGrad.addColorStop(1, `rgba(210, 242, 255, 0.9)`);
      ctx.fillStyle = dropGrad;
      ctx.beginPath();
      ctx.ellipse(dx, dy, dropR, dropR * 0.85, rand() * Math.PI, 0, Math.PI * 2);
      ctx.fill();

      // Crisp tiny white specular glint on top-left of droplet
      ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
      ctx.beginPath();
      ctx.arc(dx - dropR * 0.32, dy - dropR * 0.32, Math.max(0.5, dropR * 0.32), 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // --- F. Central Ferrule / Cap & Tip ---
    // Fabric rosette / washer under the metal cap
    ctx.fillStyle = `hsl(${baseHue + 5}, ${sat}%, ${Math.max(8, light - 25)}%)`;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 6.5, 0, Math.PI * 2);
    ctx.fill();

    // Shadow of the central spike
    ctx.fillStyle = 'rgba(0, 5, 15, 0.55)';
    ctx.beginPath();
    ctx.ellipse(centerX + 3, centerY + 3.5, 5.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Metallic collar
    const capGrad = ctx.createRadialGradient(centerX - 2, centerY - 2, 0.5, centerX, centerY, 5.5);
    capGrad.addColorStop(0, '#ffffff');
    capGrad.addColorStop(0.35, '#a8bac8');
    capGrad.addColorStop(0.75, '#405060');
    capGrad.addColorStop(1, '#1c2630');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 5, 0, Math.PI * 2);
    ctx.fill();

    // Protruding tip (perspectival offset opposite to tilt)
    const tipX = centerX + tiltX * 14 - 0.8;
    const tipY = centerY + tiltY * 14 - 0.8;
    ctx.strokeStyle = '#303c48';
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(centerX, centerY);
    ctx.lineTo(tipX, tipY);
    ctx.stroke();

    ctx.fillStyle = '#e6f2ff';
    ctx.beginPath();
    ctx.arc(tipX - 0.6, tipY - 0.6, 1.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Render all 7 umbrellas in layer order
  for (const u of umbrellas) {
    drawUmbrella(u);
  }

  // 3. Atmospheric Rain & Splash Effects (Foreground)
  ctx.save();
  // Falling rain streaks (subtle, slightly angled)
  for (let i = 0; i < 65; i++) {
    const rx = rand() * 512;
    const ry = rand() * 512;
    const len = 14 + rand() * 24;
    const angle = 0.18 + (rand() - 0.5) * 0.04;
    const dx = Math.sin(angle) * len;
    const dy = Math.cos(angle) * len;

    const rainGrad = ctx.createLinearGradient(rx, ry, rx + dx, ry + dy);
    rainGrad.addColorStop(0, 'rgba(200, 230, 255, 0)');
    rainGrad.addColorStop(0.6, `rgba(210, 235, 255, ${0.06 + rand() * 0.12})`);
    rainGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.strokeStyle = rainGrad;
    ctx.lineWidth = 0.8 + rand() * 0.6;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + dx, ry + dy);
    ctx.stroke();
  }

  // Tiny impact splashes on umbrella edges/surfaces
  for (let i = 0; i < 18; i++) {
    const u = umbrellas[Math.floor(rand() * umbrellas.length)];
    const a = rand() * Math.PI * 2;
    const d = (0.3 + rand() * 0.65) * u.r;
    const sx = u.x + Math.cos(a) * d;
    const sy = u.y + Math.sin(a) * d;

    ctx.strokeStyle = 'rgba(230, 245, 255, 0.35)';
    ctx.lineWidth = 0.8;
    for (let k = 0; k < 3; k++) {
      const sa = -Math.PI * 0.5 + (rand() - 0.5) * 1.4;
      const sl = 2 + rand() * 3.5;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(sx + Math.cos(sa) * sl, sy + Math.sin(sa) * sl);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 4. Subtle Vignette & Cinematic Lighting Polish
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(5, 10, 18, 0.12)');
  vignette.addColorStop(1, 'rgba(2, 6, 12, 0.48)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}