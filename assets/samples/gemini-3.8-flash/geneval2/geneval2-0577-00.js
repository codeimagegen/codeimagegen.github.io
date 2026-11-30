async function render(stage) {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Utility random & noise helpers
  const noiseCanvas = document.createElement('canvas');
  noiseCanvas.width = 256;
  noiseCanvas.height = 256;
  const nCtx = noiseCanvas.getContext('2d');
  const nImg = nCtx.createImageData(256, 256);
  for (let i = 0; i < nImg.data.length; i += 4) {
    const val = Math.random() * 255;
    nImg.data[i] = val;
    nImg.data[i + 1] = val;
    nImg.data[i + 2] = val;
    nImg.data[i + 3] = 40;
  }
  nCtx.putImageData(nImg, 0, 0);

  // Background atmosphere
  const bgGrad = ctx.createRadialGradient(256, 180, 20, 256, 256, 360);
  bgGrad.addColorStop(0, '#221528');
  bgGrad.addColorStop(0.5, '#120c1a');
  bgGrad.addColorStop(1, '#050308');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, width, height);

  // Apply noise pattern to background
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.drawImage(noiseCanvas, 0, 0, width, height);
  ctx.restore();

  // --- FIVE CLOCKS IN THE BACKGROUND ---
  // Coordinates & styles for 5 clocks arranged behind the candle and koala
  const clocks = [
    { x: 70, y: 140, r: 44, type: 'gothic', tilt: -0.1, timeH: 10, timeM: 12 },
    { x: 165, y: 95, r: 52, type: 'ornate', tilt: -0.04, timeH: 2, timeM: 45 },
    { x: 256, y: 70, r: 60, type: 'grand', tilt: 0.0, timeH: 12, timeM: 8 },
    { x: 350, y: 95, r: 50, type: 'pocket', tilt: 0.05, timeH: 7, timeM: 20 },
    { x: 440, y: 145, r: 42, type: 'astrolabe', tilt: 0.12, timeH: 4, timeM: 35 }
  ];

  function drawClock(c) {
    ctx.save();
    ctx.translate(c.x, c.y);
    ctx.rotate(c.tilt);

    // Drop shadow
    ctx.shadowColor = 'rgba(0, 0, 0, 0.7)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 8;

    // Clock outer frame
    const rimGrad = ctx.createLinearGradient(-c.r, -c.r, c.r, c.r);
    if (c.type === 'pocket') {
      rimGrad.addColorStop(0, '#f9df90');
      rimGrad.addColorStop(0.5, '#9a7122');
      rimGrad.addColorStop(1, '#533b0c');
      // Pocket watch crown
      ctx.fillStyle = '#b8892d';
      ctx.fillRect(-6, -c.r - 12, 12, 12);
      ctx.beginPath();
      ctx.arc(0, -c.r - 14, 8, 0, Math.PI * 2);
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#d4aa4b';
      ctx.stroke();
    } else if (c.type === 'gothic') {
      rimGrad.addColorStop(0, '#4a382c');
      rimGrad.addColorStop(0.5, '#231812');
      rimGrad.addColorStop(1, '#0e0a07');
    } else {
      rimGrad.addColorStop(0, '#d6a858');
      rimGrad.addColorStop(0.3, '#785420');
      rimGrad.addColorStop(0.7, '#f4d284');
      rimGrad.addColorStop(1, '#2c1e0b');
    }

    ctx.beginPath();
    ctx.arc(0, 0, c.r + 5, 0, Math.PI * 2);
    ctx.fillStyle = rimGrad;
    ctx.fill();
    ctx.shadowColor = 'transparent';

    // Ornate bezel ridge
    ctx.beginPath();
    ctx.arc(0, 0, c.r + 1, 0, Math.PI * 2);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 230, 160, 0.4)';
    ctx.stroke();

    // Clock dial face
    const dialGrad = ctx.createRadialGradient(-c.r * 0.2, -c.r * 0.2, 5, 0, 0, c.r);
    dialGrad.addColorStop(0, '#f7f0df');
    dialGrad.addColorStop(0.75, '#dec99f');
    dialGrad.addColorStop(1, '#aa9066');

    ctx.beginPath();
    ctx.arc(0, 0, c.r - 2, 0, Math.PI * 2);
    ctx.fillStyle = dialGrad;
    ctx.fill();

    // Subtle dial texture / age marks
    ctx.save();
    ctx.clip();
    ctx.globalAlpha = 0.15;
    ctx.drawImage(noiseCanvas, -c.r, -c.r, c.r * 2, c.r * 2);
    ctx.restore();

    // Inner ring
    ctx.beginPath();
    ctx.arc(0, 0, c.r * 0.8, 0, Math.PI * 2);
    ctx.lineWidth = 1;
    ctx.strokeStyle = 'rgba(70, 50, 30, 0.45)';
    ctx.stroke();

    // Ticks & Numerals
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6;
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);
      const tickOuter = c.r * 0.88;
      const tickInner = (i % 3 === 0) ? c.r * 0.72 : c.r * 0.79;

      ctx.beginPath();
      ctx.moveTo(cos * tickInner, sin * tickInner);
      ctx.lineTo(cos * tickOuter, sin * tickOuter);
      ctx.lineWidth = (i % 3 === 0) ? 2.5 : 1.2;
      ctx.strokeStyle = '#2b1d11';
      ctx.stroke();

      // Minor ticks
      for (let m = 1; m < 5; m++) {
        const mAngle = angle + (m * Math.PI) / 30;
        ctx.beginPath();
        ctx.moveTo(Math.cos(mAngle) * c.r * 0.84, Math.sin(mAngle) * c.r * 0.84);
        ctx.lineTo(Math.cos(mAngle) * c.r * 0.88, Math.sin(mAngle) * c.r * 0.88);
        ctx.lineWidth = 0.8;
        ctx.strokeStyle = 'rgba(43, 29, 17, 0.5)';
        ctx.stroke();
      }
    }

    // Roman Numerals representation
    const numerals = ['XII', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];
    ctx.fillStyle = '#26170c';
    ctx.font = `bold ${Math.max(7, c.r * 0.18)}px serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for (let i = 0; i < 12; i++) {
      const angle = (i * Math.PI) / 6 - Math.PI / 2;
      const dist = c.r * 0.65;
      ctx.fillText(numerals[i], Math.cos(angle) * dist, Math.sin(angle) * dist);
    }

    // Clock hands
    const hAngle = ((c.timeH % 12) + c.timeM / 60) * (Math.PI / 6) - Math.PI / 2;
    const mAngle = (c.timeM / 60) * (Math.PI * 2) - Math.PI / 2;

    // Hour hand
    ctx.save();
    ctx.rotate(hAngle);
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 3;
    ctx.beginPath();
    ctx.moveTo(-c.r * 0.1, 0);
    ctx.lineTo(0, -2);
    ctx.lineTo(c.r * 0.45, 0);
    ctx.lineTo(0, 2);
    ctx.closePath();
    ctx.fillStyle = '#1a1008';
    ctx.fill();
    // Spade accent
    ctx.beginPath();
    ctx.arc(c.r * 0.32, 0, c.r * 0.08, 0, Math.PI * 2);
    ctx.fillStyle = '#1a1008';
    ctx.fill();
    ctx.restore();

    // Minute hand
    ctx.save();
    ctx.rotate(mAngle);
    ctx.shadowColor = 'rgba(0,0,0,0.4)';
    ctx.shadowBlur = 3;
    ctx.beginPath();
    ctx.moveTo(-c.r * 0.15, 0);
    ctx.lineTo(0, -1.5);
    ctx.lineTo(c.r * 0.7, 0);
    ctx.lineTo(0, 1.5);
    ctx.closePath();
    ctx.fillStyle = '#1a1008';
    ctx.fill();
    ctx.restore();

    // Center cap
    ctx.beginPath();
    ctx.arc(0, 0, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#a8782a';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, 1.5, 0, Math.PI * 2);
    ctx.fillStyle = '#2a1a08';
    ctx.fill();

    // Glass reflection arc
    ctx.beginPath();
    ctx.ellipse(-c.r * 0.25, -c.r * 0.25, c.r * 0.65, c.r * 0.45, Math.PI / 4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.08)';
    ctx.fill();

    ctx.restore();
  }

  // Draw 5 clocks with ambient depth of field tint
  clocks.forEach(c => drawClock(c));

  // Atmospheric background fog/haze overlay behind koala
  const haze = ctx.createLinearGradient(0, 150, 0, 320);
  haze.addColorStop(0, 'rgba(12, 6, 20, 0)');
  haze.addColorStop(1, 'rgba(20, 10, 30, 0.85)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, 120, width, 200);

  // --- THE PURPLE KOALA ---
  // Koala base center: (256, 400)
  const kx = 256;
  const ky = 390;

  // Koala Fur Generator Helper
  function drawFurPatch(cx, cy, rx, ry, colDark, colMid, colLight, density = 450) {
    ctx.save();
    // Base shape
    const baseGrad = ctx.createRadialGradient(cx, cy - ry * 0.2, rx * 0.1, cx, cy, Math.max(rx, ry));
    baseGrad.addColorStop(0, colLight);
    baseGrad.addColorStop(0.65, colMid);
    baseGrad.addColorStop(1, colDark);
    ctx.fillStyle = baseGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Fur strands around border
    ctx.lineWidth = 1.2;
    for (let i = 0; i < density; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radDist = (0.7 + Math.random() * 0.38);
      const px = cx + Math.cos(angle) * rx * radDist;
      const py = cy + Math.sin(angle) * ry * radDist;
      const strandLen = 4 + Math.random() * 9;
      const strandAng = angle + (Math.random() - 0.5) * 0.6;

      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(px + Math.cos(strandAng) * strandLen, py + Math.sin(strandAng) * strandLen);
      ctx.strokeStyle = (Math.random() > 0.4) ? colLight : colMid;
      ctx.globalAlpha = 0.4 + Math.random() * 0.5;
      ctx.stroke();
    }
    ctx.restore();
  }

  // Koala Body / Shoulders
  drawFurPatch(kx, ky + 90, 135, 110, '#36184a', '#5f2b7a', '#7e3d9e', 500);

  // Koala Arms hugging inward
  drawFurPatch(kx - 95, ky + 100, 48, 80, '#2d143e', '#53246e', '#6e338c', 250);
  drawFurPatch(kx + 95, ky + 100, 48, 80, '#2d143e', '#53246e', '#6e338c', 250);

  // Koala Paws resting in front
  function drawPaw(px, py, flip) {
    ctx.save();
    ctx.translate(px, py);
    if (flip) ctx.scale(-1, 1);
    ctx.fillStyle = '#4a2364';
    ctx.beginPath();
    ctx.ellipse(0, 0, 24, 18, -0.2, 0, Math.PI * 2);
    ctx.fill();

    // Claws
    for (let c = 0; c < 3; c++) {
      ctx.beginPath();
      ctx.arc(-10 + c * 9, 10, 4, 0, Math.PI);
      ctx.fillStyle = '#1c1522';
      ctx.fill();
    }
    ctx.restore();
  }
  drawPaw(kx - 55, ky + 130, false);
  drawPaw(kx + 55, ky + 130, true);

  // Chest light fur bib
  ctx.save();
  const chestGrad = ctx.createRadialGradient(kx, ky + 80, 5, kx, ky + 80, 65);
  chestGrad.addColorStop(0, '#c7a7e8');
  chestGrad.addColorStop(0.5, '#9d71c4');
  chestGrad.addColorStop(1, 'transparent');
  ctx.fillStyle = chestGrad;
  ctx.beginPath();
  ctx.ellipse(kx, ky + 75, 55, 60, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- KOALA EARS ---
  function drawEar(ex, ey, flip) {
    ctx.save();
    ctx.translate(ex, ey);
    if (flip) ctx.scale(-1, 1);

    // Outer ear fur
    const earGrad = ctx.createRadialGradient(0, 0, 10, 0, 0, 58);
    earGrad.addColorStop(0, '#753b96');
    earGrad.addColorStop(0.7, '#4f2468');
    earGrad.addColorStop(1, '#2c123d');
    ctx.fillStyle = earGrad;
    ctx.beginPath();
    ctx.arc(0, 0, 55, 0, Math.PI * 2);
    ctx.fill();

    // Fluffy ear rim
    for (let i = 0; i < 400; i++) {
      const a = Math.PI * 0.4 + Math.random() * Math.PI * 1.3;
      const r = 48 + Math.random() * 16;
      const lx = Math.cos(a) * r;
      const ly = Math.sin(a) * r;
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + Math.cos(a) * (8 + Math.random() * 12), ly + Math.sin(a) * (8 + Math.random() * 12));
      ctx.strokeStyle = Math.random() > 0.3 ? '#ba93dc' : '#dec4f7';
      ctx.lineWidth = 1.3;
      ctx.globalAlpha = 0.55;
      ctx.stroke();
    }

    // Inner ear pinkish-lavender cavity
    const inGrad = ctx.createRadialGradient(8, 6, 2, 8, 6, 34);
    inGrad.addColorStop(0, '#e5bde8');
    inGrad.addColorStop(0.5, '#ab79b5');
    inGrad.addColorStop(1, '#532b66');
    ctx.fillStyle = inGrad;
    ctx.beginPath();
    ctx.ellipse(8, 6, 32, 26, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // White/pale ear wisps inside
    ctx.strokeStyle = '#f4e8fc';
    for (let w = 0; w < 45; w++) {
      ctx.beginPath();
      ctx.moveTo(5 + Math.random() * 10, 5 + Math.random() * 10);
      const angle = (Math.random() - 0.5) * 1.5;
      ctx.lineTo(25 + Math.random() * 25, (Math.random() - 0.5) * 20);
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.6;
      ctx.stroke();
    }

    ctx.restore();
  }
  drawEar(kx - 92, ky - 60, false);
  drawEar(kx + 92, ky - 60, true);

  // --- KOALA HEAD ---
  // Large round head
  drawFurPatch(kx, ky - 20, 90, 80, '#3f1a56', '#693285', '#8846ab', 650);

  // Cheek fluff expansions
  drawFurPatch(kx - 65, ky - 5, 45, 40, '#4f2468', '#7c3f9c', '#a668c9', 300);
  drawFurPatch(kx + 65, ky - 5, 45, 40, '#4f2468', '#7c3f9c', '#a668c9', 300);

  // Forehead warm glow from candle above
  ctx.save();
  const candleGlowOnForehead = ctx.createRadialGradient(kx, ky - 80, 5, kx, ky - 60, 60);
  candleGlowOnForehead.addColorStop(0, 'rgba(255, 190, 110, 0.45)');
  candleGlowOnForehead.addColorStop(0.5, 'rgba(230, 120, 60, 0.2)');
  candleGlowOnForehead.addColorStop(1, 'transparent');
  ctx.fillStyle = candleGlowOnForehead;
  ctx.beginPath();
  ctx.ellipse(kx, ky - 60, 65, 40, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Koala Eyes
  function drawEye(ex, ey) {
    ctx.save();
    // Eye socket shadow
    ctx.beginPath();
    ctx.ellipse(ex, ey, 14, 15, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#261233';
    ctx.fill();

    // Sclera / dark iris
    const irisGrad = ctx.createRadialGradient(ex - 2, ey - 2, 1, ex, ey, 12);
    irisGrad.addColorStop(0, '#5a341e');
    irisGrad.addColorStop(0.6, '#28140a');
    irisGrad.addColorStop(1, '#0e0604');
    ctx.beginPath();
    ctx.ellipse(ex, ey, 11, 12, 0, 0, Math.PI * 2);
    ctx.fillStyle = irisGrad;
    ctx.fill();

    // Pupil
    ctx.beginPath();
    ctx.ellipse(ex, ey, 6, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = '#050202';
    ctx.fill();

    // Eye catchlight / reflection (candle glow reflection)
    ctx.beginPath();
    ctx.arc(ex + 2, ey - 4, 3, 0, Math.PI * 2);
    ctx.fillStyle = '#fff4df';
    ctx.fill();

    ctx.beginPath();
    ctx.arc(ex - 3, ey + 3, 1.3, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 230, 180, 0.6)';
    ctx.fill();

    // Eyelid line
    ctx.beginPath();
    ctx.arc(ex, ey - 1, 13, Math.PI * 1.15, Math.PI * 1.85);
    ctx.lineWidth = 2.2;
    ctx.strokeStyle = '#1d0b28';
    ctx.stroke();

    ctx.restore();
  }
  drawEye(kx - 38, ky - 35);
  drawEye(kx + 38, ky - 35);

  // Koala Large Iconic Leathery Nose
  ctx.save();
  const nx = kx;
  const ny = ky - 10;
  const nw = 30;
  const nh = 42;

  // Nose shadow
  ctx.shadowColor = 'rgba(15, 5, 25, 0.7)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 6;

  // Base nose shape
  const noseGrad = ctx.createLinearGradient(nx - nw, ny - nh, nx + nw, ny + nh);
  noseGrad.addColorStop(0, '#2c292f');
  noseGrad.addColorStop(0.3, '#1c191e');
  noseGrad.addColorStop(0.8, '#110f13');
  noseGrad.addColorStop(1, '#0b090c');

  ctx.beginPath();
  // Koala nose is arched, rounded oval wider at top/mid
  ctx.moveTo(nx - 22, ny - 32);
  ctx.bezierCurveTo(nx - nw - 4, ny - 10, nx - nw, ny + 20, nx - 16, ny + 32);
  ctx.bezierCurveTo(nx - 6, ny + 38, nx + 6, ny + 38, nx + 16, ny + 32);
  ctx.bezierCurveTo(nx + nw, ny + 20, nx + nw + 4, ny - 10, nx + 22, ny - 32);
  ctx.bezierCurveTo(nx + 10, ny - 40, nx - 10, ny - 40, nx - 22, ny - 32);
  ctx.closePath();
  ctx.fillStyle = noseGrad;
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Nose texture & leather pores
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
  ctx.lineWidth = 0.8;
  for (let p = 0; p < 70; p++) {
    const prx = nx + (Math.random() - 0.5) * (nw * 1.4);
    const pry = ny + (Math.random() - 0.5) * (nh * 1.5);
    ctx.beginPath();
    ctx.arc(prx, pry, 0.6 + Math.random() * 0.8, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Nose bridge highlight from top candle
  const noseHi = ctx.createLinearGradient(nx, ny - 36, nx, ny + 10);
  noseHi.addColorStop(0, 'rgba(255, 210, 160, 0.35)');
  noseHi.addColorStop(0.5, 'rgba(255, 210, 160, 0.1)');
  noseHi.addColorStop(1, 'transparent');
  ctx.fillStyle = noseHi;
  ctx.beginPath();
  ctx.ellipse(nx, ny - 14, 12, 18, 0, 0, Math.PI * 2);
  ctx.fill();

  // Nostrils
  function drawNostril(nox, noy, flip) {
    ctx.save();
    ctx.translate(nox, noy);
    if (flip) ctx.scale(-1, 1);
    ctx.beginPath();
    ctx.arc(0, 0, 5, 0.2, Math.PI * 1.2);
    ctx.lineWidth = 2.4;
    ctx.strokeStyle = '#040305';
    ctx.stroke();
    ctx.restore();
  }
  drawNostril(nx - 11, ny + 16, false);
  drawNostril(nx + 11, ny + 16, true);

  // Subtle mouth under nose
  ctx.beginPath();
  ctx.arc(nx, ny + 32, 12, 0.2, Math.PI - 0.2);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#261132';
  ctx.stroke();
  ctx.restore();

  // --- THE STONE CANDLE (ON TOP OF KOALA) ---
  // Positioned directly on the koala's head
  const scX = 256;
  const scBaseY = ky - 88; // sitting on forehead/crown

  // Stone base plate / dish carved from slate
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.65)';
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 6;

  // Carved stone pedestal / coaster
  const slateGrad = ctx.createLinearGradient(scX - 50, scBaseY, scX + 50, scBaseY + 18);
  slateGrad.addColorStop(0, '#6d686f');
  slateGrad.addColorStop(0.3, '#8e8891');
  slateGrad.addColorStop(0.7, '#4d4850');
  slateGrad.addColorStop(1, '#2c2830');

  ctx.beginPath();
  ctx.ellipse(scX, scBaseY + 8, 44, 11, 0, 0, Math.PI * 2);
  ctx.fillStyle = slateGrad;
  ctx.fill();

  ctx.beginPath();
  ctx.ellipse(scX, scBaseY + 4, 38, 8, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#544f57';
  ctx.fill();
  ctx.shadowColor = 'transparent';

  // Stone candle body (cylindrical, carved granite/limestone pillar)
  const cWidth = 36;
  const cHeight = 85;
  const cTopY = scBaseY - cHeight;

  // Stone pillar base shape
  const stonePillarGrad = ctx.createLinearGradient(scX - cWidth / 2, cTopY, scX + cWidth / 2, cTopY);
  stonePillarGrad.addColorStop(0, '#423d45');
  stonePillarGrad.addColorStop(0.2, '#736d78');
  stonePillarGrad.addColorStop(0.5, '#918b96');
  stonePillarGrad.addColorStop(0.8, '#58525e');
  stonePillarGrad.addColorStop(1, '#2f2b33');

  // Cylinder body
  ctx.beginPath();
  ctx.rect(scX - cWidth / 2, cTopY, cWidth, cHeight + 6);
  ctx.fillStyle = stonePillarGrad;
  ctx.fill();

  // Stone top rim ellipse
  ctx.beginPath();
  ctx.ellipse(scX, cTopY, cWidth / 2, 7, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#827c88';
  ctx.fill();

  // Stone texture: cracks, chisel facets, speckled mineral noise
  ctx.save();
  ctx.beginPath();
  ctx.rect(scX - cWidth / 2, cTopY - 7, cWidth, cHeight + 16);
  ctx.clip();

  // Mineral specks
  for (let i = 0; i < 350; i++) {
    const rx = scX - cWidth / 2 + Math.random() * cWidth;
    const ry = cTopY - 5 + Math.random() * (cHeight + 15);
    ctx.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.22)' : 'rgba(20,15,25,0.3)';
    ctx.fillRect(rx, ry, 1 + Math.random() * 2, 1 + Math.random() * 2);
  }

  // Chiseled horizontal & vertical stone fissure lines
  ctx.strokeStyle = '#2b2630';
  ctx.lineWidth = 1;
  const cracks = [
    [[scX - 14, cTopY + 15], [scX - 4, cTopY + 22], [scX + 6, cTopY + 20]],
    [[scX + 2, cTopY + 40], [scX - 8, cTopY + 52], [scX - 12, cTopY + 65]],
    [[scX + 8, cTopY + 55], [scX + 15, cTopY + 68]],
    [[scX - 16, cTopY + 70], [scX + 4, cTopY + 78]]
  ];
  cracks.forEach(path => {
    ctx.beginPath();
    ctx.moveTo(path[0][0], path[0][1]);
    for (let k = 1; k < path.length; k++) {
      ctx.lineTo(path[k][0], path[k][1]);
    }
    ctx.stroke();
  });
  ctx.restore();

  // Stone/Wax drips running down the stone candle
  function drawDrip(dx, dy, dlen, dwidth) {
    ctx.beginPath();
    ctx.moveTo(dx - dwidth / 2, dy);
    ctx.lineTo(dx - dwidth / 2, dy + dlen);
    ctx.arc(dx, dy + dlen, dwidth / 2, 0, Math.PI);
    ctx.lineTo(dx + dwidth / 2, dy);
    ctx.closePath();
    const dripGrad = ctx.createLinearGradient(dx - dwidth, dy, dx + dwidth, dy + dlen);
    dripGrad.addColorStop(0, '#baaabf');
    dripGrad.addColorStop(0.5, '#786d7e');
    dripGrad.addColorStop(1, '#483f4d');
    ctx.fillStyle = dripGrad;
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  drawDrip(scX - 12, cTopY + 3, 28, 6);
  drawDrip(scX - 4, cTopY + 5, 42, 7);
  drawDrip(scX + 8, cTopY + 2, 22, 5);
  drawDrip(scX + 13, cTopY + 4, 35, 6);

  // Melted pool on stone top
  ctx.beginPath();
  ctx.ellipse(scX, cTopY + 1, cWidth * 0.38, 5, 0, 0, Math.PI * 2);
  ctx.fillStyle = '#b6a6bb';
  ctx.fill();

  // Wick
  ctx.beginPath();
  ctx.moveTo(scX, cTopY + 1);
  ctx.quadraticCurveTo(scX + 3, cTopY - 8, scX + 1, cTopY - 14);
  ctx.strokeStyle = '#1e1b1d';
  ctx.lineWidth = 2.5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Glowing wick ember tip
  ctx.beginPath();
  ctx.arc(scX + 1, cTopY - 14, 2, 0, Math.PI * 2);
  ctx.fillStyle = '#ff4d00';
  ctx.fill();

  // --- CANDLE FLAME & VIBRANT LIGHTING ---
  const flameX = scX + 1;
  const flameY = cTopY - 24;

  // Massive ambient warm radial light burst
  ctx.save();
  const globalGlow = ctx.createRadialGradient(flameX, flameY, 4, flameX, flameY, 260);
  globalGlow.addColorStop(0, 'rgba(255, 200, 110, 0.45)');
  globalGlow.addColorStop(0.2, 'rgba(255, 140, 50, 0.22)');
  globalGlow.addColorStop(0.5, 'rgba(210, 80, 40, 0.09)');
  globalGlow.addColorStop(1, 'transparent');
  ctx.globalCompositeOperation = 'screen';
  ctx.fillStyle = globalGlow;
  ctx.beginPath();
  ctx.arc(flameX, flameY, 260, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Secondary intense flame core glow
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const innerGlow = ctx.createRadialGradient(flameX, flameY, 2, flameX, flameY, 65);
  innerGlow.addColorStop(0, 'rgba(255, 245, 220, 0.9)');
  innerGlow.addColorStop(0.25, 'rgba(255, 180, 50, 0.6)');
  innerGlow.addColorStop(0.6, 'rgba(255, 80, 10, 0.2)');
  innerGlow.addColorStop(1, 'transparent');
  ctx.fillStyle = innerGlow;
  ctx.beginPath();
  ctx.arc(flameX, flameY, 65, 0, Math.PI * 2);
  ctx.fill();

  // The Teardrop Flame Geometry
  function drawFlame() {
    ctx.beginPath();
    ctx.moveTo(flameX, flameY + 12);
    ctx.bezierCurveTo(flameX + 11, flameY + 10, flameX + 13, flameY - 8, flameX, flameY - 28);
    ctx.bezierCurveTo(flameX - 13, flameY - 8, flameX - 11, flameY + 10, flameX, flameY + 12);
    ctx.closePath();

    const flameGrad = ctx.createLinearGradient(flameX, flameY + 12, flameX, flameY - 28);
    flameGrad.addColorStop(0, '#3a50ff'); // Blue candle base
    flameGrad.addColorStop(0.2, '#ff6a00');
    flameGrad.addColorStop(0.6, '#ffd500');
    flameGrad.addColorStop(0.9, '#ffffff');
    flameGrad.addColorStop(1, '#ffffff');
    ctx.fillStyle = flameGrad;
    ctx.fill();

    // Inner bright white-yellow core
    ctx.beginPath();
    ctx.moveTo(flameX, flameY + 8);
    ctx.bezierCurveTo(flameX + 5, flameY + 6, flameX + 6, flameY - 6, flameX, flameY - 18);
    ctx.bezierCurveTo(flameX - 6, flameY - 6, flameX - 5, flameY + 6, flameX, flameY + 8);
    ctx.closePath();
    ctx.fillStyle = '#ffffff';
    ctx.fill();
  }
  drawFlame();
  ctx.restore();

  // Delicate ethereal smoke plume
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(flameX, flameY - 28);
  ctx.bezierCurveTo(flameX + 8, flameY - 50, flameX - 12, flameY - 75, flameX + 6, flameY - 115);
  ctx.bezierCurveTo(flameX + 18, flameY - 135, flameX - 8, flameY - 165, flameX + 2, flameY - 190);
  ctx.strokeStyle = 'rgba(220, 210, 240, 0.16)';
  ctx.lineWidth = 3.5;
  ctx.setLineDash([4, 8]);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(flameX + 1, flameY - 28);
  ctx.bezierCurveTo(flameX - 6, flameY - 45, flameX + 10, flameY - 70, flameX - 4, flameY - 105);
  ctx.strokeStyle = 'rgba(255, 230, 200, 0.1)';
  ctx.lineWidth = 2;
  ctx.setLineDash([]);
  ctx.stroke();
  ctx.restore();

  // Tiny floating golden sparks / embers
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  for (let s = 0; s < 25; s++) {
    const sx = flameX + (Math.random() - 0.5) * 80;
    const sy = flameY - 5 - Math.random() * 110;
    const srad = 0.6 + Math.random() * 1.6;
    ctx.beginPath();
    ctx.arc(sx, sy, srad, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(255, ${Math.floor(160 + Math.random() * 95)}, ${Math.floor(Math.random() * 80)}, ${0.4 + Math.random() * 0.5})`;
    ctx.fill();
  }
  ctx.restore();

  // Vignette overlay to frame the composition
  ctx.save();
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vignette.addColorStop(0, 'transparent');
  vignette.addColorStop(0.8, 'rgba(5, 2, 8, 0.4)');
  vignette.addColorStop(1, 'rgba(3, 1, 6, 0.85)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, width, height);
  ctx.restore();
}