async function render(stage) {
  const width = 512;
  const height = 512;

  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random helper with seed for reproducible realism
  let seed = 42;
  function random() {
    seed = (seed * 16807 + 0) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. RENDER WET PAVEMENT BACKGROUND ---
  // Base wet dark asphalt
  const bgGrad = ctx.createLinearGradient(0, 0, width, height);
  bgGrad.addColorStop(0, '#10141a');
  bgGrad.addColorStop(0.5, '#161c24');
  bgGrad.addColorStop(1, '#0e1217');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Wet cobblestone/asphalt texture
  const stoneCols = 16;
  const stoneRows = 24;
  const stoneW = width / stoneCols;
  const stoneH = height / stoneRows;

  for (let r = 0; r < stoneRows; r++) {
    const rowOffset = (r % 2) * (stoneW * 0.5);
    for (let c = -1; c < stoneCols + 1; c++) {
      const bx = c * stoneW + rowOffset + (random() - 0.5) * 4;
      const by = r * stoneH + (random() - 0.5) * 4;
      const bw = stoneW - 3;
      const bh = stoneH - 3;

      // Stone brightness variation
      const baseTone = 20 + Math.floor(random() * 22);
      ctx.fillStyle = `rgb(${baseTone - 2}, ${baseTone}, ${baseTone + 5})`;

      ctx.beginPath();
      ctx.roundRect(bx, by, bw, bh, [3, 3, 3, 3]);
      ctx.fill();

      // Wet highlight on stone edges
      const edgeGrad = ctx.createLinearGradient(bx, by, bx, by + bh);
      edgeGrad.addColorStop(0, 'rgba(160, 200, 255, 0.08)');
      edgeGrad.addColorStop(0.3, 'rgba(255, 255, 255, 0.02)');
      edgeGrad.addColorStop(1, 'rgba(0, 0, 0, 0.4)');
      ctx.fillStyle = edgeGrad;
      ctx.fill();
    }
  }

  // Asphalt grain noise
  const imgData = ctx.getImageData(0, 0, width, height);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (random() - 0.5) * 22;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise + 2));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise + 6));
  }
  ctx.putImageData(imgData, 0, 0);

  // Warm city lights reflection on wet street (bokeh & gloss)
  const puddles = [
    { x: 120, y: 160, rx: 90, ry: 40, rot: -0.2, color: 'rgba(255, 170, 70, 0.12)' },
    { x: 380, y: 110, rx: 110, ry: 45, rot: 0.1, color: 'rgba(255, 200, 100, 0.09)' },
    { x: 260, y: 310, rx: 140, ry: 60, rot: -0.05, color: 'rgba(70, 150, 240, 0.14)' },
    { x: 90, y: 440, rx: 100, ry: 50, rot: 0.15, color: 'rgba(255, 140, 60, 0.13)' },
    { x: 420, y: 410, rx: 120, ry: 55, rot: -0.1, color: 'rgba(80, 180, 255, 0.12)' },
  ];

  puddles.forEach(p => {
    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.rx);
    grad.addColorStop(0, p.color);
    grad.addColorStop(0.6, p.color.replace(/[\d\.]+\)$/, '0.04)'));
    grad.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.ellipse(0, 0, p.rx, p.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Specular sheen streak inside puddle
    ctx.fillStyle = 'rgba(220, 240, 255, 0.12)';
    ctx.beginPath();
    ctx.ellipse(p.rx * 0.1, -p.ry * 0.1, p.rx * 0.6, p.ry * 0.18, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Rain ripples on ground
  for (let i = 0; i < 65; i++) {
    const rx = random() * width;
    const ry = random() * height;
    const size = 3 + random() * 12;
    ctx.save();
    ctx.translate(rx, ry);
    ctx.scale(1.8, 0.7);
    ctx.strokeStyle = `rgba(180, 220, 255, ${0.15 + random() * 0.25})`;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.arc(0, 0, size, 0, Math.PI * 2);
    ctx.stroke();
    if (size > 8) {
      ctx.strokeStyle = `rgba(180, 220, 255, ${0.08 + random() * 0.12})`;
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // --- 2. SEVEN BLUE UMBRELLAS CONFIGURATION ---
  // Perfectly balanced high-angle composition of 7 people with blue umbrellas
  const umbrellas = [
    {
      x: 325, y: 95, r: 52, ribs: 8, rot: 0.35, tiltX: 4, tiltY: 5,
      deep: '#061a38', mid: '#113f7a', light: '#256ebc', hi: '#82bcf7', tipColor: '#12253d',
      desc: 'Navy classic'
    },
    {
      x: 170, y: 125, r: 58, ribs: 8, rot: -0.4, tiltX: -5, tiltY: 4,
      deep: '#032342', mid: '#084b83', light: '#1a759f', hi: '#6ec1e4', tipColor: '#0a233a',
      desc: 'Deep ocean blue'
    },
    {
      x: 270, y: 220, r: 64, ribs: 10, rot: 0.15, tiltX: 3, tiltY: -3,
      deep: '#051838', mid: '#0d3b82', light: '#1d63c6', hi: '#90c0ff', tipColor: '#0e2447',
      desc: 'Royal sapphire (centerpiece)'
    },
    {
      x: 95, y: 260, r: 54, ribs: 8, rot: -0.2, tiltX: -6, tiltY: 6,
      deep: '#14213d', mid: '#243b6b', light: '#415a77', hi: '#8da4c4', tipColor: '#1b263b',
      desc: 'Slate blue'
    },
    {
      x: 425, y: 245, r: 56, ribs: 8, rot: 0.6, tiltX: 6, tiltY: 3,
      deep: '#0b133b', mid: '#1c2d73', light: '#334fb4', hi: '#8ca2ff', tipColor: '#111b47',
      desc: 'Indigo cobalt'
    },
    {
      x: 195, y: 395, r: 62, ribs: 10, rot: -0.3, tiltX: -4, tiltY: -5,
      deep: '#002838', mid: '#005f73', light: '#0a9396', hi: '#94d2bd', tipColor: '#003847',
      desc: 'Deep teal blue'
    },
    {
      x: 350, y: 405, r: 63, ribs: 8, rot: 0.25, tiltX: 5, tiltY: -2,
      deep: '#081d40', mid: '#10458a', light: '#2272c9', hi: '#74b2f7', tipColor: '#0c2242',
      desc: 'Cerulean cobalt'
    }
  ];

  // Helper: Hex to RGB components
  function hexToRgb(hex) {
    const num = parseInt(hex.replace('#', ''), 16);
    return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
  }

  // Draw each umbrella
  umbrellas.forEach(u => {
    // --- Ground Cast Shadow & Wet Reflection ---
    ctx.save();
    // Dark soft shadow
    const shadowGrad = ctx.createRadialGradient(u.x + 12, u.y + 22, u.r * 0.1, u.x + 12, u.y + 22, u.r * 1.15);
    shadowGrad.addColorStop(0, 'rgba(3, 6, 12, 0.7)');
    shadowGrad.addColorStop(0.5, 'rgba(5, 8, 15, 0.45)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(u.x + 12, u.y + 22, u.r * 1.1, u.r * 0.9, 0.1, 0, Math.PI * 2);
    ctx.fill();

    // Subtle blue wet ground reflection below umbrella
    const refGrad = ctx.createRadialGradient(u.x - 5, u.y + u.r * 0.6, 5, u.x - 5, u.y + u.r * 0.6, u.r * 0.7);
    const midRgb = hexToRgb(u.mid);
    refGrad.addColorStop(0, `rgba(${midRgb.r}, ${midRgb.g}, ${midRgb.b}, 0.25)`);
    refGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = refGrad;
    ctx.beginPath();
    ctx.ellipse(u.x - 5, u.y + u.r * 0.6, u.r * 0.7, u.r * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- Umbrella Geometry ---
    const centerX = u.x + u.tiltX;
    const centerY = u.y + u.tiltY;
    const ribCount = u.ribs;
    const ribAngle = (Math.PI * 2) / ribCount;

    // Calculate outer points for scalloped rim
    const rimPoints = [];
    for (let i = 0; i < ribCount; i++) {
      const a = u.rot + i * ribAngle;
      const px = u.x + Math.cos(a) * u.r;
      const py = u.y + Math.sin(a) * (u.r * 0.94); // slight perspective tilt
      rimPoints.push({ x: px, y: py, angle: a });
    }

    // Draw Panels between ribs
    for (let i = 0; i < ribCount; i++) {
      const nextIdx = (i + 1) % ribCount;
      const p1 = rimPoints[i];
      const p2 = rimPoints[nextIdx];

      // Midpoint along scalloped outer rim (curves inward towards center)
      const midAngle = (p1.angle + p2.angle) / 2;
      const scallopPull = 0.955;
      const midDist = u.r * scallopPull;
      const midX = u.x + Math.cos(midAngle) * midDist;
      const midY = u.y + Math.sin(midAngle) * (midDist * 0.94);

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p1.x, p1.y);
      ctx.quadraticCurveTo(midX, midY, p2.x, p2.y);
      ctx.closePath();

      // Directional shading per panel (lighting from top-left)
      const lightDirAngle = Math.atan2(centerY - p1.y, centerX - p1.x);
      const facingLight = Math.cos(midAngle - (-2.3)); // Light source at ~ top-left
      const normalFactor = (facingLight + 1) / 2; // 0 to 1

      // Shading gradient from top apex to rim
      const panelGrad = ctx.createLinearGradient(centerX, centerY, midX, midY);
      panelGrad.addColorStop(0, u.deep);
      if (normalFactor > 0.45) {
        panelGrad.addColorStop(0.4, u.mid);
        panelGrad.addColorStop(0.75, u.light);
        panelGrad.addColorStop(1, u.deep);
      } else {
        panelGrad.addColorStop(0.5, u.deep);
        panelGrad.addColorStop(0.85, u.mid);
        panelGrad.addColorStop(1, '#020b18');
      }

      ctx.fillStyle = panelGrad;
      ctx.fill();

      // Fabric texture & subtle sheen along panel curves
      const crossGrad = ctx.createLinearGradient(p1.x, p1.y, p2.x, p2.y);
      crossGrad.addColorStop(0, 'rgba(0, 0, 0, 0.35)');
      crossGrad.addColorStop(0.5, normalFactor > 0.4 ? 'rgba(255, 255, 255, 0.15)' : 'rgba(255, 255, 255, 0.04)');
      crossGrad.addColorStop(1, 'rgba(0, 0, 0, 0.35)');
      ctx.fillStyle = crossGrad;
      ctx.fill();

      ctx.restore();
    }

    // --- Umbrella Ribs / Spokes ---
    ctx.save();
    for (let i = 0; i < ribCount; i++) {
      const p = rimPoints[i];

      // Rib shadow
      ctx.strokeStyle = 'rgba(2, 8, 20, 0.5)';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Rib highlight
      ctx.strokeStyle = 'rgba(200, 230, 255, 0.25)';
      ctx.lineWidth = 1.0;
      ctx.beginPath();
      ctx.moveTo(centerX, centerY);
      ctx.lineTo(p.x, p.y);
      ctx.stroke();

      // Metal tip/ferrule at rib ends
      ctx.fillStyle = '#cfdbe8';
      ctx.beginPath();
      ctx.arc(p.x, p.y, 1.4, 0, Math.PI * 2);
      ctx.fill();

      // Tiny rain drips falling from tips
      if ((i % 2 === 0 || i === 3) && u.y > 100) {
        ctx.fillStyle = 'rgba(220, 240, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(p.x, p.y + 3.5, 0.9, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();

    // --- Curvature Highlight Dome & Wet Sheen ---
    ctx.save();
    // Big soft 3D spherical dome highlight on the top-left quadrant of canopy
    const domeGrad = ctx.createRadialGradient(
      centerX - u.r * 0.28, centerY - u.r * 0.28, 2,
      centerX - u.r * 0.15, centerY - u.r * 0.15, u.r * 0.75
    );
    domeGrad.addColorStop(0, 'rgba(255, 255, 255, 0.32)');
    domeGrad.addColorStop(0.3, 'rgba(180, 225, 255, 0.18)');
    domeGrad.addColorStop(0.7, 'rgba(80, 160, 240, 0.05)');
    domeGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');

    ctx.fillStyle = domeGrad;
    ctx.beginPath();
    ctx.arc(u.x, u.y, u.r * 0.92, 0, Math.PI * 2);
    ctx.fill();

    // Specular water sheen streaks on taut canopy fabric
    ctx.fillStyle = 'rgba(255, 255, 255, 0.14)';
    ctx.beginPath();
    ctx.ellipse(centerX - u.r * 0.22, centerY - u.r * 0.28, u.r * 0.35, u.r * 0.12, -0.35, 0, Math.PI * 2);
    ctx.fill();

    // Raindrops glistening on canopy surface
    const dropSeed = u.x + u.y;
    for (let d = 0; d < 28; d++) {
      const angle = (d * 1.618033) * Math.PI * 2;
      const dist = Math.sqrt((d + 1) / 28) * (u.r * 0.82);
      const dx = centerX + Math.cos(angle) * dist;
      const dy = centerY + Math.sin(angle) * dist * 0.92;

      // Bright raindrop highlight
      ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.beginPath();
      ctx.arc(dx, dy, 0.8 + (d % 3 === 0 ? 0.6 : 0), 0, Math.PI * 2);
      ctx.fill();

      // Tiny shadow under droplet for 3D realism
      ctx.fillStyle = 'rgba(0, 15, 40, 0.5)';
      ctx.beginPath();
      ctx.arc(dx + 0.5, dy + 0.6, 0.6, 0, Math.PI * 2);
      ctx.fill();
    }

    // --- Center Apex Finial / Cap ---
    // Shadow under cap
    ctx.fillStyle = 'rgba(0, 0, 0, 0.6)';
    ctx.beginPath();
    ctx.arc(centerX + 0.8, centerY + 1, 4.5, 0, Math.PI * 2);
    ctx.fill();

    // Center cap ring
    const capGrad = ctx.createRadialGradient(centerX - 1, centerY - 1, 0.5, centerX, centerY, 4.5);
    capGrad.addColorStop(0, '#eaf2fa');
    capGrad.addColorStop(0.4, '#486581');
    capGrad.addColorStop(1, '#0d1b2a');
    ctx.fillStyle = capGrad;
    ctx.beginPath();
    ctx.arc(centerX, centerY, 4, 0, Math.PI * 2);
    ctx.fill();

    // Center metallic tip button
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(centerX - 1, centerY - 1, 1.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  });

  // --- 3. ATMOSPHERIC RAIN STREAKS & FOG OVERLAY ---
  ctx.save();
  ctx.strokeStyle = 'rgba(210, 235, 255, 0.28)';
  ctx.lineWidth = 0.9;
  ctx.lineCap = 'round';

  // Fast falling rain lines angled with slight wind
  const windX = -3;
  const rainLen = 22;
  for (let i = 0; i < 280; i++) {
    const rx = random() * (width + 80) - 40;
    const ry = random() * (height + 40) - 20;
    const len = rainLen * (0.6 + random() * 0.8);

    ctx.strokeStyle = `rgba(200, 230, 255, ${0.12 + random() * 0.26})`;
    ctx.beginPath();
    ctx.moveTo(rx, ry);
    ctx.lineTo(rx + windX, ry + len);
    ctx.stroke();
  }

  // Soft atmospheric mist / rainy gloom vignette
  const vignette = ctx.createRadialGradient(width / 2, height / 2, width * 0.28, width / 2, height / 2, width * 0.72);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(0.7, 'rgba(8, 14, 24, 0.25)');
  vignette.addColorStop(1, 'rgba(2, 5, 10, 0.65)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);

  ctx.restore();
}