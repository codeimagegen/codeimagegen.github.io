async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for pseudo-random numbers (deterministic for consistency)
  let seed = 42;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. BACKGROUND: STARK WHITE WALL WITH GRIME ---
  ctx.fillStyle = '#f2f2ef';
  ctx.fillRect(0, 0, 512, 420);

  // Subtle base plaster gradient
  const wallGrad = ctx.createLinearGradient(0, 0, 512, 420);
  wallGrad.addColorStop(0, 'rgba(255,255,255,0.4)');
  wallGrad.addColorStop(0.5, 'rgba(235,235,230,0.1)');
  wallGrad.addColorStop(1, 'rgba(190,190,185,0.5)');
  ctx.fillStyle = wallGrad;
  ctx.fillRect(0, 0, 512, 420);

  // Fine plaster noise
  const imgData = ctx.getImageData(0, 0, 512, 420);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - 0.5) * 14;
    data[i] = Math.min(255, Math.max(0, data[i] + n));
    data[i+1] = Math.min(255, Math.max(0, data[i+1] + n));
    data[i+2] = Math.min(255, Math.max(0, data[i+2] + n));
  }
  ctx.putImageData(imgData, 0, 0);

  // Heavy smudges and patches of dirt
  for (let i = 0; i < 90; i++) {
    const x = rand() * 512;
    const y = rand() * 420;
    const r = 15 + rand() * 75;
    const alpha = 0.015 + rand() * 0.045;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    const tone = 45 + Math.floor(rand() * 50);
    g.addColorStop(0, `rgba(${tone}, ${tone-2}, ${tone-5}, ${alpha})`);
    g.addColorStop(0.6, `rgba(${tone}, ${tone-2}, ${tone-5}, ${alpha * 0.4})`);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Dark tire/handlebar scuff marks on the right wall (where the bike leans)
  for (let i = 0; i < 18; i++) {
    ctx.save();
    ctx.translate(270 + rand() * 210, 210 + rand() * 160);
    ctx.rotate((rand() - 0.5) * 1.2);
    ctx.scale(2.5 + rand() * 3, 0.3 + rand() * 0.4);
    const r = 6 + rand() * 14;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, `rgba(25, 25, 23, ${0.08 + rand() * 0.14})`);
    g.addColorStop(1, 'rgba(25, 25, 23, 0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Vertical water streaks & accumulated grime dripping down
  for (let i = 0; i < 140; i++) {
    const x = rand() * 512;
    const startY = rand() < 0.4 ? 0 : rand() * 250;
    const len = 40 + rand() * 240;
    const w = 1 + rand() * 5;
    const g = ctx.createLinearGradient(x, startY, x, startY + len);
    const alpha = 0.03 + rand() * 0.08;
    g.addColorStop(0, 'rgba(40, 38, 35, 0)');
    g.addColorStop(0.15, `rgba(45, 42, 38, ${alpha})`);
    g.addColorStop(0.8, `rgba(55, 52, 46, ${alpha * 0.7})`);
    g.addColorStop(1, 'rgba(40, 38, 35, 0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, startY, w, len);
  }

  // Rising damp / heavy grime along the bottom of the wall
  const baseGrime = ctx.createLinearGradient(0, 340, 0, 420);
  baseGrime.addColorStop(0, 'rgba(35, 33, 30, 0)');
  baseGrime.addColorStop(0.65, 'rgba(40, 38, 34, 0.28)');
  baseGrime.addColorStop(1, 'rgba(25, 23, 20, 0.65)');
  ctx.fillStyle = baseGrime;
  ctx.fillRect(0, 340, 512, 80);

  // --- 2. URBAN SIDEWALK / PAVEMENT ---
  const floorGrad = ctx.createLinearGradient(0, 420, 0, 512);
  floorGrad.addColorStop(0, '#54534f');
  floorGrad.addColorStop(0.15, '#686763');
  floorGrad.addColorStop(1, '#484744');
  ctx.fillStyle = floorGrad;
  ctx.fillRect(0, 420, 512, 92);

  // Sidewalk grit
  for (let i = 0; i < 2000; i++) {
    const x = rand() * 512;
    const y = 420 + rand() * 92;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(0,0,0,0.16)';
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // Wall-to-floor crevice shadow
  ctx.fillStyle = '#1c1b1a';
  ctx.fillRect(0, 419, 512, 3);

  // Concrete slab joints in perspective
  ctx.strokeStyle = 'rgba(25, 25, 23, 0.5)';
  ctx.lineWidth = 2;
  [90, 260, 440].forEach(jx => {
    ctx.beginPath();
    ctx.moveTo(jx, 420);
    ctx.lineTo(jx - (256 - jx) * 0.35, 512);
    ctx.stroke();
  });

  // --- 3. VIBRANT GREEN DOOR (LEFT SIDE) ---
  const dx = 38, dy = 48, dw = 176, dh = 372;

  // Deep concrete recess shadow around door
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(dx - 12, dy - 12, dw + 24, dh + 12);

  // Outer door frame (off-white/greyish painted wood)
  ctx.fillStyle = '#dcdcd7';
  ctx.fillRect(dx - 10, dy - 10, dw + 20, dh + 10);
  ctx.strokeStyle = '#999993';
  ctx.lineWidth = 1;
  ctx.strokeRect(dx - 10, dy - 10, dw + 20, dh + 10);

  // Inner door recess (deep shadow on top and left)
  ctx.fillStyle = '#70706c';
  ctx.fillRect(dx - 3, dy - 3, dw + 6, dh + 3);

  // Vibrant green painted door slab
  const doorGrad = ctx.createLinearGradient(dx, dy, dx + dw, dy + dh);
  doorGrad.addColorStop(0, '#00b347');   // Bright sunlit vibrant green
  doorGrad.addColorStop(0.5, '#00993b'); // Rich emerald midtone
  doorGrad.addColorStop(1, '#00732b');   // Deeper shaded green at bottom right
  ctx.fillStyle = doorGrad;
  ctx.fillRect(dx, dy, dw, dh);

  // Subtle vertical wood grain & gloss sheen on door
  ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
  for (let i = 0; i < 40; i++) {
    const gx = dx + rand() * dw;
    ctx.fillRect(gx, dy, 1 + rand() * 3, dh);
  }

  // Helper to draw traditional recessed door panels with 3D bevels
  function drawPanel(px, py, pw, ph) {
    // Outer dark bevel (top & left shadow)
    ctx.fillStyle = '#005920';
    ctx.beginPath();
    ctx.moveTo(px, py);
    ctx.lineTo(px + pw, py);
    ctx.lineTo(px + pw - 7, py + 7);
    ctx.lineTo(px + 7, py + 7);
    ctx.lineTo(px + 7, py + ph - 7);
    ctx.lineTo(px, py + ph);
    ctx.closePath();
    ctx.fill();

    // Outer light bevel (bottom & right highlight)
    ctx.fillStyle = '#26d968';
    ctx.beginPath();
    ctx.moveTo(px + pw, py);
    ctx.lineTo(px + pw, py + ph);
    ctx.lineTo(px, py + ph);
    ctx.lineTo(px + 7, py + ph - 7);
    ctx.lineTo(px + pw - 7, py + ph - 7);
    ctx.lineTo(px + pw - 7, py + 7);
    ctx.closePath();
    ctx.fill();

    // Inner panel face
    const pGrad = ctx.createLinearGradient(px, py, px + pw, py + ph);
    pGrad.addColorStop(0, '#009137');
    pGrad.addColorStop(1, '#007d2f');
    ctx.fillStyle = pGrad;
    ctx.fillRect(px + 7, py + 7, pw - 14, ph - 14);

    // Inner trim groove
    ctx.strokeStyle = 'rgba(0, 50, 15, 0.45)';
    ctx.lineWidth = 1;
    ctx.strokeRect(px + 9, py + 9, pw - 18, ph - 18);
  }

  // 4-panel door layout + center mail slot area
  const pLeft = dx + 20, pRight = dx + 96, pWidth = 60;
  drawPanel(pLeft, dy + 24, pWidth, 125);
  drawPanel(pRight, dy + 24, pWidth, 125);
  drawPanel(pLeft, dy + 205, pWidth, 130);
  drawPanel(pRight, dy + 205, pWidth, 130);

  // Grime and kick-marks at the bottom of the green door
  const doorGrime = ctx.createLinearGradient(0, dy + dh - 55, 0, dy + dh);
  doorGrime.addColorStop(0, 'rgba(20, 25, 20, 0)');
  doorGrime.addColorStop(1, 'rgba(18, 22, 18, 0.5)');
  ctx.fillStyle = doorGrime;
  ctx.fillRect(dx, dy + dh - 55, dw, 55);

  // Cast shadow inside doorframe (top & left)
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(dx, dy, dw, 4);
  ctx.fillRect(dx, dy, 4, dh);

  // Brass / aged metal mail slot in center rail
  const mx = dx + dw / 2 - 26, my = dy + 170;
  ctx.fillStyle = 'rgba(0,0,0,0.35)';
  ctx.fillRect(mx + 1, my + 2, 52, 15);
  const brassGrad = ctx.createLinearGradient(mx, my, mx + 52, my + 14);
  brassGrad.addColorStop(0, '#b59c5b');
  brassGrad.addColorStop(0.5, '#d6be7c');
  brassGrad.addColorStop(1, '#7d6935');
  ctx.fillStyle = brassGrad;
  ctx.fillRect(mx, my, 52, 14);
  ctx.fillStyle = '#2b2412';
  ctx.fillRect(mx + 5, my + 4, 42, 6);

  // Weathered dark metal door handle & lock plate (on right stile)
  const hx = dx + dw - 16, hy = dy + 178;
  // Backplate
  ctx.fillStyle = '#222422';
  ctx.fillRect(hx - 5, hy - 18, 11, 52);
  ctx.strokeStyle = '#4a4d4a';
  ctx.lineWidth = 1;
  ctx.strokeRect(hx - 5, hy - 18, 11, 52);
  // Lever shadow
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  ctx.beginPath();
  ctx.roundRect(hx - 24, hy + 2, 30, 8, 4);
  ctx.fill();
  // Lever handle
  const handleGrad = ctx.createLinearGradient(hx - 26, hy - 3, hx + 4, hy + 5);
  handleGrad.addColorStop(0, '#555855');
  handleGrad.addColorStop(0.4, '#888c88');
  handleGrad.addColorStop(1, '#222422');
  ctx.fillStyle = handleGrad;
  ctx.beginPath();
  ctx.roundRect(hx - 26, hy - 3, 30, 7, 3.5);
  ctx.fill();
  // Keyhole
  ctx.fillStyle = '#0c0d0c';
  ctx.beginPath();
  ctx.arc(hx, hy + 18, 2.5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(hx - 1, hy + 18, 2, 6);

  // Concrete doorstep / threshold
  ctx.fillStyle = '#8c8a84';
  ctx.fillRect(dx - 14, dy + dh, dw + 28, 12);
  ctx.fillStyle = '#5c5a55';
  ctx.fillRect(dx - 14, dy + dh + 7, dw + 28, 5);
  ctx.fillStyle = 'rgba(0,0,0,0.4)';
  ctx.fillRect(dx - 12, dy + dh + 12, dw + 24, 4);

  // --- 4. WALL CAST SHADOW FROM BICYCLE ---
  ctx.save();
  ctx.translate(10, -14);
  ctx.strokeStyle = 'rgba(20, 20, 18, 0.22)';
  ctx.fillStyle = 'rgba(20, 20, 18, 0.22)';
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // Rear & Front wheel shadows on wall
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.arc(248, 355, 74, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(432, 355, 74, 0, Math.PI * 2);
  ctx.stroke();

  // Frame shadow on wall
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(248, 355);
  ctx.lineTo(298, 240);
  ctx.lineTo(405, 232);
  ctx.lineTo(432, 355);
  ctx.moveTo(298, 240);
  ctx.lineTo(328, 355);
  ctx.lineTo(405, 232);
  ctx.moveTo(248, 355);
  ctx.lineTo(328, 355);
  ctx.stroke();

  // Seat shadow on wall
  ctx.beginPath();
  ctx.ellipse(285, 198, 28, 10, -0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Ground contact shadows under tires
  [248, 432].forEach(wx => {
    const gShadow = ctx.createRadialGradient(wx, 434, 2, wx, 434, 52);
    gShadow.addColorStop(0, 'rgba(0,0,0,0.75)');
    gShadow.addColorStop(0.5, 'rgba(0,0,0,0.35)');
    gShadow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = gShadow;
    ctx.save();
    ctx.scale(1, 0.28);
    ctx.beginPath();
    ctx.arc(wx, 434 / 0.28, 52, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // --- 5. LARGE BLACK BICYCLE ---
  const rearW = { x: 248, y: 355 };
  const frontW = { x: 432, y: 355 };
  const bb = { x: 328, y: 355 };         // Bottom bracket
  const seatCluster = { x: 298, y: 240 }; // Top of seat tube
  const headTop = { x: 403, y: 222 };     // Top of head tube
  const headBot = { x: 410, y: 248 };     // Bottom of head tube
  const wheelRad = 74;

  function drawWheel(cx, cy, isRear) {
    const rimRad = wheelRad - 7;
    const hubRad = 6;

    // 1. Spokes (criss-cross lacing pattern)
    ctx.strokeStyle = '#555555';
    ctx.lineWidth = 1;
    const numSpokes = 32;
    for (let i = 0; i < numSpokes; i++) {
      const a1 = (i / numSpokes) * Math.PI * 2;
      const offset = (i % 2 === 0 ? 1 : -1) * 0.22;
      const sx = cx + Math.cos(a1 + offset) * hubRad;
      const sy = cy + Math.sin(a1 + offset) * hubRad;
      const ex = cx + Math.cos(a1) * (rimRad - 2);
      const ey = cy + Math.sin(a1) * (rimRad - 2);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.lineTo(ex, ey);
      ctx.stroke();

      // Brass/silver spoke nipples
      ctx.strokeStyle = '#888888';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(ex - Math.cos(a1) * 3, ey - Math.sin(a1) * 3);
      ctx.lineTo(ex, ey);
      ctx.stroke();
      ctx.strokeStyle = '#555555';
      ctx.lineWidth = 1;
    }

    // 2. Valve stem
    const vAngle = isRear ? 1.2 : -2.1;
    ctx.strokeStyle = '#777';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(vAngle) * (rimRad - 3), cy + Math.sin(vAngle) * (rimRad - 3));
    ctx.lineTo(cx + Math.cos(vAngle) * (rimRad - 11), cy + Math.sin(vAngle) * (rimRad - 11));
    ctx.stroke();

    // 3. Deep-section black anodized rim
    ctx.beginPath();
    ctx.arc(cx, cy, rimRad, 0, Math.PI * 2);
    ctx.strokeStyle = '#18191a';
    ctx.lineWidth = 5;
    ctx.stroke();

    // Metallic rim brake track highlight
    ctx.beginPath();
    ctx.arc(cx, cy, rimRad + 1.5, 0, Math.PI * 2);
    ctx.strokeStyle = '#404245';
    ctx.lineWidth = 1;
    ctx.stroke();

    // 4. Heavy black rubber tire
    ctx.beginPath();
    ctx.arc(cx, cy, wheelRad, 0, Math.PI * 2);
    ctx.strokeStyle = '#121314';
    ctx.lineWidth = 9.5;
    ctx.stroke();

    // Subtle rubber sheen on top half of tire
    ctx.beginPath();
    ctx.arc(cx, cy, wheelRad, -Math.PI * 0.85, -Math.PI * 0.15);
    ctx.strokeStyle = '#2d2f33';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    // Tire treads along outer perimeter
    ctx.strokeStyle = '#09090a';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 64; i++) {
      const a = (i / 64) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (wheelRad + 3.5), cy + Math.sin(a) * (wheelRad + 3.5));
      ctx.lineTo(cx + Math.cos(a) * (wheelRad + 5.5), cy + Math.sin(a) * (wheelRad + 5.5));
      ctx.stroke();
    }
  }

  drawWheel(rearW.x, rearW.y, true);
  drawWheel(frontW.x, frontW.y, false);

  // Rear Cog & Chain (drawn behind crank and frame stays)
  ctx.fillStyle = '#2b2b2b';
  ctx.beginPath();
  ctx.arc(rearW.x, rearW.y, 11, 0, Math.PI * 2);
  ctx.fill();

  // Upper & lower chain runs
  ctx.strokeStyle = '#252624';
  ctx.lineWidth = 2.8;
  ctx.setLineDash([3, 1.5]);
  ctx.beginPath();
  ctx.moveTo(rearW.x, rearW.y - 9);
  ctx.lineTo(bb.x, bb.y - 19);
  ctx.moveTo(rearW.x, rearW.y + 9);
  ctx.lineTo(bb.x, bb.y + 19);
  ctx.stroke();
  ctx.setLineDash([]);

  // Helper to draw glossy black steel frame tubes with 3D cylindrical highlight
  function drawTube(x1, y1, x2, y2, width) {
    ctx.lineCap = 'round';
    // Base black tube
    ctx.strokeStyle = '#101112';
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    // Specular highlight along top/left edge of tube
    const angle = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2;
    const ox = Math.cos(angle) * (width * 0.24);
    const oy = Math.sin(angle) * (width * 0.24);
    ctx.strokeStyle = '#40444a';
    ctx.lineWidth = Math.max(1.2, width * 0.22);
    ctx.beginPath();
    ctx.moveTo(x1 + ox, y1 + oy);
    ctx.lineTo(x2 + ox, y2 + oy);
    ctx.stroke();
  }

  // Seatpost (black alloy)
  const postTop = { x: 288, y: 202 };
  drawTube(seatCluster.x, seatCluster.y, postTop.x, postTop.y, 6.5);
  // Seatpost collar clamp
  ctx.fillStyle = '#2a2c2e';
  ctx.fillRect(seatCluster.x - 5, seatCluster.y - 4, 10, 6);

  // Rear Triangle: Seat stays & Chain stays
  drawTube(seatCluster.x, seatCluster.y + 4, rearW.x, rearW.y, 5.5);
  drawTube(bb.x, bb.y, rearW.x, rearW.y, 6.5);

  // Main Triangle: Seat tube, Down tube, Top tube
  drawTube(bb.x, bb.y, seatCluster.x, seatCluster.y, 9.5);
  drawTube(bb.x, bb.y, headBot.x, headBot.y, 10.5);
  drawTube(seatCluster.x, seatCluster.y + 3, headTop.x, headTop.y + 5, 9);

  // Head tube
  drawTube(headTop.x, headTop.y, headBot.x, headBot.y, 11.5);
  // Headset cups (subtle dark metallic rings)
  ctx.fillStyle = '#2d3033';
  ctx.fillRect(headTop.x - 6, headTop.y - 4, 12, 4);
  ctx.fillRect(headBot.x - 6, headBot.y, 12, 4);

  // Front Fork (with slight classic forward rake near dropout)
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#101112';
  ctx.lineWidth = 8.5;
  ctx.beginPath();
  ctx.moveTo(headBot.x, headBot.y + 2);
  ctx.quadraticCurveTo(418, 315, frontW.x, frontW.y);
  ctx.stroke();
  // Fork highlight
  ctx.strokeStyle = '#40444a';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(headBot.x - 2, headBot.y + 2);
  ctx.quadraticCurveTo(416, 315, frontW.x - 1.5, frontW.y);
  ctx.stroke();

  // Wheel hubs / axle nuts
  [rearW, frontW].forEach(w => {
    ctx.fillStyle = '#1c1d1f';
    ctx.beginPath();
    ctx.arc(w.x, w.y, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#686b70';
    ctx.beginPath();
    ctx.arc(w.x, w.y, 3.5, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- 6. CRANKSET, CHAINRING & PEDALS ---
  // Far pedal & crank arm (behind bottom bracket)
  drawTube(bb.x, bb.y, bb.x - 16, bb.y - 28, 5);
  ctx.fillStyle = '#161718';
  ctx.fillRect(bb.x - 26, bb.y - 31, 20, 6);

  // Black chainring with cutouts
  ctx.fillStyle = '#141517';
  ctx.beginPath();
  ctx.arc(bb.x, bb.y, 21, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#383b40';
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Spider cutouts inside chainring
  ctx.fillStyle = '#5e5d59'; // Shows pavement/wall through holes
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2 + 0.3;
    ctx.beginPath();
    ctx.arc(bb.x + Math.cos(a) * 12, bb.y + Math.sin(a) * 12, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Foreground crank arm & platform pedal
  const pedalPos = { x: bb.x + 16, y: bb.y + 30 };
  drawTube(bb.x, bb.y, pedalPos.x, pedalPos.y, 6);
  // Crank center bolt
  ctx.fillStyle = '#4a4d52';
  ctx.beginPath();
  ctx.arc(bb.x, bb.y, 4, 0, Math.PI * 2);
  ctx.fill();
  // Black platform pedal with metallic reflector/pins
  ctx.fillStyle = '#0e0f10';
  ctx.beginPath();
  ctx.roundRect(pedalPos.x - 12, pedalPos.y - 3.5, 24, 7, 2);
  ctx.fill();
  ctx.fillStyle = '#7c5826'; // Small worn amber pedal reflector
  ctx.fillRect(pedalPos.x - 6, pedalPos.y - 1.5, 12, 3);

  // --- 7. WELL-WORN LEATHER SEAT (SADDLE) ---
  ctx.save();
  // Saddle metallic rails under seat
  ctx.strokeStyle = '#55585c';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(postTop.x - 14, postTop.y - 4);
  ctx.lineTo(postTop.x - 4, postTop.y + 2);
  ctx.lineTo(postTop.x + 12, postTop.y + 1);
  ctx.lineTo(postTop.x + 22, postTop.y - 6);
  ctx.stroke();
  // Saddle clamp
  ctx.fillStyle = '#1e2022';
  ctx.fillRect(postTop.x - 5, postTop.y - 3, 10, 8);

  // Classic Brooks-style leather saddle profile
  const sx = postTop.x, sy = postTop.y - 8;
  ctx.beginPath();
  ctx.moveTo(sx - 28, sy - 6); // Rear cantle top
  ctx.bezierCurveTo(sx - 18, sy - 9, sx - 6, sy - 1, sx + 10, sy - 2); // Dipped sitting area (sign of frequent use)
  ctx.bezierCurveTo(sx + 22, sy - 3, sx + 32, sy - 5, sx + 35, sy - 1); // Nose tip top
  ctx.bezierCurveTo(sx + 36, sy + 4, sx + 30, sy + 6, sx + 22, sy + 5); // Nose underside
  ctx.bezierCurveTo(sx + 8, sy + 4, sx - 2, sy + 12, sx - 14, sy + 11); // Side skirt flare
  ctx.bezierCurveTo(sx - 25, sy + 10, sx - 31, sy + 2, sx - 28, sy - 6); // Back edge
  ctx.closePath();

  // Base worn leather gradient (rich dark brown with lighter distressed amber center)
  const leatherGrad = ctx.createRadialGradient(sx - 4, sy + 1, 2, sx - 2, sy + 2, 34);
  leatherGrad.addColorStop(0, '#a66532');   // Worn rub spot in center
  leatherGrad.addColorStop(0.45, '#784119'); // Mid-tone aged saddle brown
  leatherGrad.addColorStop(0.8, '#4a250b');  // Dark creased edges
  leatherGrad.addColorStop(1, '#291304');    // Deep burnished border
  ctx.fillStyle = leatherGrad;
  ctx.fill();

  // Clip to saddle shape for detailed wear textures
  ctx.clip();

  // Top edge worn highlight (from rider friction)
  ctx.strokeStyle = 'rgba(225, 165, 110, 0.5)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(sx - 26, sy - 5);
  ctx.bezierCurveTo(sx - 15, sy - 7, sx - 5, sy, sx + 33, sy - 2);
  ctx.stroke();

  // Fine leather creases and scuff marks
  ctx.strokeStyle = 'rgba(35, 15, 5, 0.45)';
  ctx.lineWidth = 0.8;
  for (let i = 0; i < 22; i++) {
    const cx = sx - 22 + rand() * 50;
    const cy = sy - 5 + rand() * 14;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + (rand() - 0.5) * 8, cy + 3 + rand() * 6);
    ctx.stroke();
  }
  ctx.strokeStyle = 'rgba(215, 150, 95, 0.3)';
  for (let i = 0; i < 12; i++) {
    const cx = sx - 16 + rand() * 40;
    const cy = sy - 4 + rand() * 10;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + 3 + rand() * 7, cy + (rand() - 0.5) * 3);
    ctx.stroke();
  }

  // Copper/brass rivets along the rear cantle and nose
  const rivets = [
    { x: sx - 24, y: sy - 2 },
    { x: sx - 22, y: sy + 3 },
    { x: sx - 19, y: sy + 7 },
    { x: sx + 28, y: sy + 1 }
  ];
  rivets.forEach(r => {
    ctx.fillStyle = '#241004';
    ctx.beginPath();
    ctx.arc(r.x, r.y, 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#c79352';
    ctx.beginPath();
    ctx.arc(r.x - 0.3, r.y - 0.3, 1.4, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.restore();

  // --- 8. STEM, BLACK HANDLEBARS & MATCHING BLACK HANDLES ---
  //Quill/Threadless stem rising from head tube
  const stemTop = { x: 398, y: 196 };
  const stemFront = { x: 416, y: 192 };
  drawTube(headTop.x, headTop.y, stemTop.x, stemTop.y, 7);
  drawTube(stemTop.x, stemTop.y, stemFront.x, stemFront.y, 7.5);

  // Far side handlebar & black grip (angled slightly away into perspective)
  drawTube(stemFront.x, stemFront.y, 430, 182, 5.5);
  // Far black rubber grip
  drawTube(424, 184, 444, 179, 8.5);

  // Brake cables arching gracefully from bars to frame/fork
  ctx.strokeStyle = '#1c1d1f';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  // Front brake cable
  ctx.moveTo(410, 198);
  ctx.bezierCurveTo(438, 210, 434, 255, 415, 275);
  // Rear brake cable running along top tube
  ctx.moveTo(395, 202);
  ctx.bezierCurveTo(425, 215, 415, 235, 392, 232);
  ctx.lineTo(306, 240);
  ctx.stroke();

  // Near side swept-back urban riser handlebar (black anodized)
  const gripStart = { x: 392, y: 198 };
  const gripEnd = { x: 364, y: 204 };
  ctx.lineCap = 'round';
  ctx.strokeStyle = '#141517';
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(stemFront.x, stemFront.y);
  ctx.quadraticCurveTo(405, 196, gripStart.x, gripStart.y);
  ctx.stroke();

  // Black brake lever mounted just inside the grip
  ctx.fillStyle = '#111214';
  ctx.fillRect(gripStart.x - 2, gripStart.y - 3, 7, 7);
  ctx.strokeStyle = '#1c1e21';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gripStart.x + 2, gripStart.y + 2);
  ctx.quadraticCurveTo(gripStart.x - 8, gripStart.y + 12, gripStart.x - 22, gripStart.y + 14);
  ctx.stroke();

  // Prominent matching black rubber handle grip (ribbed ergonomic texture)
  drawTube(gripStart.x, gripStart.y, gripEnd.x, gripEnd.y, 10.5);

  // Molded rubber flange on inner edge of grip
  ctx.strokeStyle = '#0d0e0f';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(gripStart.x + 1, gripStart.y - 6);
  ctx.lineTo(gripStart.x - 1, gripStart.y + 6);
  ctx.stroke();

  // Tactile ribbing lines along the black rubber grip
  ctx.strokeStyle = '#070808';
  ctx.lineWidth = 1.2;
  const steps = 11;
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const rx = gripStart.x + (gripEnd.x - gripStart.x) * t;
    const ry = gripStart.y + (gripEnd.y - gripStart.y) * t;
    ctx.beginPath();
    ctx.moveTo(rx - 0.8, ry - 4.5);
    ctx.lineTo(rx + 0.8, ry + 4.5);
    ctx.stroke();
  }

  // Bar-end cap with subtle sheen
  ctx.fillStyle = '#08090a';
  ctx.beginPath();
  ctx.arc(gripEnd.x, gripEnd.y, 5.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#3a3d42';
  ctx.lineWidth = 1;
  ctx.stroke();

  // --- 9. SUBTLE ATMOSPHERIC VIGNETTE & LIGHTING ---
  const vignette = ctx.createRadialGradient(256, 256, 170, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(1, 'rgba(10, 12, 10, 0.28)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}