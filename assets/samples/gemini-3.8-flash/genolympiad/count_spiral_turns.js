async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size * 2;
  canvas.height = size * 2;
  canvas.style.width = `${size}px`;
  canvas.style.height = `${size}px`;
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  // --- 1. GENERATE PHOTOREALISTIC CORK BOARD BACKGROUND ---
  const imgData = ctx.createImageData(size, size);
  const data = imgData.data;

  // Simple deterministic hash for procedural texture
  function hash(x, y) {
    let n = Math.sin(x * 12.9898 + y * 78.233) * 43758.5453123;
    return n - Math.floor(n);
  }

  // Base cork colors (warm tan/ochre)
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      // Multi-scale noise for natural cork grain
      const n1 = hash(x, y);
      const n2 = hash(Math.floor(x / 2), Math.floor(y / 2));
      const n3 = hash(Math.floor(x / 5), Math.floor(y / 5));
      const n4 = hash(Math.floor(x / 14), Math.floor(y / 14));

      const corkNoise = n1 * 0.25 + n2 * 0.35 + n3 * 0.25 + n4 * 0.15;

      // Base cork tone
      let r = 195 + corkNoise * 35;
      let g = 155 + corkNoise * 30;
      let b = 112 + corkNoise * 22;

      // Occasional dark cork inclusions / lenticels
      if (n3 > 0.82 && n1 > 0.4) {
        const dark = (n3 - 0.82) * 180;
        r -= dark * 0.9;
        g -= dark * 0.8;
        b -= dark * 0.7;
      } else if (n4 < 0.18) {
        // Lighter woody flecks
        r += 16;
        g += 14;
        b += 10;
      }

      // Lighting vignette (subtle overhead studio light with soft falloff)
      const dx = (x - 256) / 256;
      const dy = (y - 256) / 256;
      const vignette = 1 - (dx * dx + dy * dy) * 0.28;

      // Slight directional ambient gradient (top-left slightly brighter)
      const lightGrad = 1 + (-dx * 0.08 - dy * 0.08);

      const factor = vignette * lightGrad;
      data[idx] = Math.min(255, Math.max(0, r * factor));
      data[idx + 1] = Math.min(255, Math.max(0, g * factor));
      data[idx + 2] = Math.min(255, Math.max(0, b * factor));
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(imgData, 0, 0);

  // Overlay subtle cork granules for organic depth
  ctx.save();
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 900; i++) {
    const rx = Math.random() * size;
    const ry = Math.random() * size;
    const rSize = 0.8 + Math.random() * 2.2;
    ctx.fillStyle = Math.random() > 0.5 ? '#5c3a1e' : '#f5e1b8';
    ctx.beginPath();
    ctx.ellipse(rx, ry, rSize, rSize * (0.5 + Math.random() * 0.5), Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 2. SPIRAL GEOMETRY DEFINITION ---
  const cx = 256;
  const cy = 256;
  const totalTurns = 3;
  const objectsPerTurn = 7;
  const totalObjects = totalTurns * objectsPerTurn; // EXACTLY 21

  const rStart = 34;
  const rEnd = 222;
  const totalAngle = totalTurns * 2 * Math.PI; // 3 full turns = 6*PI radians
  const startAngle = -Math.PI / 2; // Begin pointing upward

  function getSpiralPos(theta) {
    const frac = (theta - startAngle) / totalAngle;
    const r = rStart + (rEnd - rStart) * frac;
    return {
      x: cx + r * Math.cos(theta),
      y: cy + r * Math.sin(theta),
      r: r
    };
  }

  // --- 3. DRAW SPIRAL GUIDE LINE ---
  // A subtle engraved pencil/chalk guide line pressed into the cork
  const steps = 700;

  // 3a. Soft groove shadow
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const theta = startAngle + (totalAngle * i) / steps;
    const pos = getSpiralPos(theta);
    if (i === 0) ctx.moveTo(pos.x + 0.6, pos.y + 0.8);
    else ctx.lineTo(pos.x + 0.6, pos.y + 0.8);
  }
  ctx.strokeStyle = 'rgba(70, 45, 25, 0.4)';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  ctx.stroke();

  // 3b. Chalky white guideline core
  ctx.beginPath();
  for (let i = 0; i <= steps; i++) {
    const theta = startAngle + (totalAngle * i) / steps;
    const pos = getSpiralPos(theta);
    if (i === 0) ctx.moveTo(pos.x, pos.y);
    else ctx.lineTo(pos.x, pos.y);
  }
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.58)';
  ctx.lineWidth = 1.2;
  ctx.setLineDash([4, 3]);
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.restore();

  // --- 4. CALCULATE EXACTLY 21 PIN POSITIONS ---
  // 7 evenly spaced pins per turn, 3 turns = 21 pins total
  const pinPositions = [];
  const angleStep = (2 * Math.PI) / objectsPerTurn; // Exactly 2*PI / 7

  for (let i = 0; i < totalObjects; i++) {
    // Offset by 0.5 step so pins sit comfortably along each turn
    const theta = startAngle + (i + 0.5) * angleStep;
    const pos = getSpiralPos(theta);
    pinPositions.push({ ...pos, theta, index: i });
  }

  // --- 5. DRAW PIN CAST SHADOWS (ON BOARD SURFACE) ---
  const lightDir = { x: -0.65, y: -0.75 }; // Lighting from top-left
  const shadowDist = 13;
  const shadowX = -lightDir.x * shadowDist;
  const shadowY = -lightDir.y * shadowDist;

  pinPositions.forEach((pin) => {
    ctx.save();

    // Insertion hole & immediate contact occlusion
    ctx.beginPath();
    ctx.arc(pin.x, pin.y, 2.2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(40, 25, 12, 0.75)';
    ctx.fill();

    // Steel pin shaft shadow
    ctx.beginPath();
    ctx.moveTo(pin.x, pin.y);
    ctx.lineTo(pin.x + shadowX * 0.9, pin.y + shadowY * 0.9);
    ctx.strokeStyle = 'rgba(35, 20, 10, 0.45)';
    ctx.lineWidth = 1.6;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Spherical head drop shadow with soft falloff
    ctx.beginPath();
    ctx.arc(pin.x + shadowX, pin.y + shadowY, 9.5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(30, 18, 8, 0.42)';
    ctx.filter = 'blur(3.5px)';
    ctx.fill();

    ctx.restore();
  });

  // --- 6. DRAW REALISTIC BLUE PUSH PINS ---
  const pinRadius = 9.0;

  pinPositions.forEach((pin) => {
    ctx.save();
    ctx.translate(pin.x, pin.y);

    // Micro tilt based on spiral tangent for organic natural placement
    const tangent = pin.theta + Math.PI / 2;
    const subtleWobble = Math.sin(pin.index * 1.7) * 0.15;
    ctx.rotate(tangent * 0.05 + subtleWobble);

    // Base collar / neck ring (visible underneath translucent head)
    ctx.beginPath();
    ctx.arc(0.4, 0.6, 4.2, 0, Math.PI * 2);
    ctx.fillStyle = '#0a2550';
    ctx.fill();

    // Main 3D Spherical Pin Head
    // Base 3D Shading gradient
    const grad = ctx.createRadialGradient(
      -pinRadius * 0.35, -pinRadius * 0.38, pinRadius * 0.12,
      0, 0, pinRadius
    );
    grad.addColorStop(0.00, '#e1f5fe'); // Crisp highlight peak
    grad.addColorStop(0.18, '#42a5f5'); // Bright royal cyan-blue
    grad.addColorStop(0.48, '#1565c0'); // Rich cobalt blue
    grad.addColorStop(0.78, '#0d47a1'); // Deep navy
    grad.addColorStop(0.94, '#062254'); // Dark edge rim
    grad.addColorStop(1.00, '#0a3875'); // Subtle Fresnel rim glow

    ctx.beginPath();
    ctx.arc(0, 0, pinRadius, 0, Math.PI * 2);
    ctx.fillStyle = grad;
    ctx.fill();

    // Internal translucent refraction ring
    ctx.beginPath();
    ctx.arc(pinRadius * 0.22, pinRadius * 0.22, pinRadius * 0.55, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(30, 136, 229, 0.35)';
    ctx.fill();

    // Primary glossy specular reflection spot (curved window/studio reflection)
    ctx.beginPath();
    ctx.ellipse(-pinRadius * 0.36, -pinRadius * 0.38, 2.6, 1.7, -Math.PI / 5, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.fill();

    // Secondary soft ambient bounce highlight from warm cork below
    ctx.beginPath();
    ctx.arc(pinRadius * 0.42, pinRadius * 0.45, pinRadius * 0.38, 0, Math.PI * 2);
    const bounceGrad = ctx.createRadialGradient(
      pinRadius * 0.42, pinRadius * 0.45, 0.5,
      pinRadius * 0.42, pinRadius * 0.45, pinRadius * 0.42
    );
    bounceGrad.addColorStop(0, 'rgba(255, 210, 160, 0.32)');
    bounceGrad.addColorStop(1, 'rgba(255, 210, 160, 0)');
    ctx.fillStyle = bounceGrad;
    ctx.fill();

    ctx.restore();
  });

  // --- 7. FINAL PHOTOGRAPHIC FINISH (OVERALL LENS VIGNETTE & FILM GRAIN) ---
  ctx.save();
  const outerVignette = ctx.createRadialGradient(cx, cy, size * 0.4, cx, cy, size * 0.75);
  outerVignette.addColorStop(0, 'rgba(0,0,0,0)');
  outerVignette.addColorStop(1, 'rgba(20, 10, 4, 0.32)');
  ctx.fillStyle = outerVignette;
  ctx.fillRect(0, 0, size, size);
  ctx.restore();
}