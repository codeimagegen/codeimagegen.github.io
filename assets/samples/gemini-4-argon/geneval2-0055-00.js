async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- PRNG & Math Utilities ---
  let seed = 987654;
  function rand() {
    seed ^= seed << 13;
    seed ^= seed >> 17;
    seed ^= seed << 5;
    return ((seed < 0 ? ~seed + 1 : seed) % 100000) / 100000;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function smoothstep(t) {
    return t * t * (3 - 2 * t);
  }

  // Value Noise
  const perm = new Uint8Array(512);
  for (let i = 0; i < 256; i++) perm[i] = i;
  for (let i = 255; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    const tmp = perm[i];
    perm[i] = perm[j];
    perm[j] = tmp;
  }
  for (let i = 0; i < 256; i++) perm[i + 256] = perm[i];

  function hash(x, y) {
    return perm[(perm[x & 255] + (y & 255)) & 255] / 255;
  }

  function noise(x, y) {
    const xi = Math.floor(x);
    const yi = Math.floor(y);
    const xf = x - xi;
    const yf = y - yi;
    const u = smoothstep(xf);
    const v = smoothstep(yf);

    const aa = hash(xi, yi);
    const ab = hash(xi, yi + 1);
    const ba = hash(xi + 1, yi);
    const bb = hash(xi + 1, yi + 1);

    return lerp(lerp(aa, ba, u), lerp(ab, bb, u), v);
  }

  function fbm(x, y, octaves = 4) {
    let val = 0;
    let amp = 0.5;
    let freq = 1;
    let max = 0;
    for (let i = 0; i < octaves; i++) {
      val += noise(x * freq, y * freq) * amp;
      max += amp;
      amp *= 0.5;
      freq *= 2.02;
    }
    return val / max;
  }

  // --- 1. SKY & BACKGROUND ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 380);
  skyGrad.addColorStop(0, '#4f86b5');
  skyGrad.addColorStop(0.55, '#a8c9d8');
  skyGrad.addColorStop(0.85, '#ebd6b7');
  skyGrad.addColorStop(1, '#f4c58c');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 380);

  // Sun glow
  const sunGrad = ctx.createRadialGradient(90, 260, 5, 90, 260, 220);
  sunGrad.addColorStop(0, 'rgba(255, 250, 220, 0.9)');
  sunGrad.addColorStop(0.25, 'rgba(255, 215, 140, 0.45)');
  sunGrad.addColorStop(1, 'rgba(255, 190, 110, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 380);

  // Soft Clouds
  ctx.save();
  for (let i = 0; i < 6; i++) {
    const cx = 60 + i * 85 + (rand() - 0.5) * 30;
    const cy = 70 + (rand() - 0.5) * 50;
    const r = 35 + rand() * 30;
    const cGrad = ctx.createRadialGradient(cx, cy - 10, r * 0.1, cx, cy, r);
    cGrad.addColorStop(0, 'rgba(255, 250, 240, 0.45)');
    cGrad.addColorStop(0.6, 'rgba(245, 225, 205, 0.2)');
    cGrad.addColorStop(1, 'rgba(245, 225, 205, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, r * 1.8, r * 0.65, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant Mountains
  ctx.beginPath();
  ctx.moveTo(0, 360);
  for (let x = 0; x <= 512; x += 8) {
    const h = fbm(x * 0.008, 12.3, 3) * 65 + Math.sin(x * 0.015) * 15;
    ctx.lineTo(x, 355 - h);
  }
  ctx.lineTo(512, 360);
  ctx.closePath();
  const mtGrad = ctx.createLinearGradient(0, 280, 0, 360);
  mtGrad.addColorStop(0, '#9a8e9c');
  mtGrad.addColorStop(1, '#d8be9e');
  ctx.fillStyle = mtGrad;
  ctx.fill();

  // Midground Savanna Hills
  ctx.beginPath();
  ctx.moveTo(0, 365);
  for (let x = 0; x <= 512; x += 12) {
    const h = fbm(x * 0.012 + 50, 4.1, 2) * 22;
    ctx.lineTo(x, 355 - h);
  }
  ctx.lineTo(512, 365);
  ctx.closePath();
  ctx.fillStyle = '#c29f6d';
  ctx.fill();

  // Distant Acacia Tree on Right Horizon
  function drawAcacia(tx, ty, scale) {
    ctx.save();
    ctx.translate(tx, ty);
    ctx.scale(scale, scale);
    ctx.strokeStyle = '#5c4938';
    ctx.lineCap = 'round';
    
    // Trunk & branches
    const branches = [
      [[0, 0], [-2, -25], [-18, -45], [-40, -52]],
      [[-2, -25], [8, -42], [35, -48]],
      [[8, -42], [0, -52]],
      [[-18, -45], [-5, -50]]
    ];
    for (const b of branches) {
      ctx.beginPath();
      ctx.moveTo(b[0][0], b[0][1]);
      for (let i = 1; i < b.length; i++) ctx.lineTo(b[i][0], b[i][1]);
      ctx.lineWidth = 3.5;
      ctx.stroke();
    }

    // Flat Canopy
    ctx.fillStyle = '#575e3c';
    const canopies = [
      [-38, -53, 28, 5],
      [30, -49, 26, 4.5],
      [-4, -53, 32, 6],
      [10, -46, 20, 4]
    ];
    for (const [cx, cy, rx, ry] of canopies) {
      ctx.beginPath();
      ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  drawAcacia(255, 346, 0.75);
  drawAcacia(35, 349, 0.5);

  // --- 2. GROUND PLANE ---
  const groundGrad = ctx.createLinearGradient(0, 345, 0, 512);
  groundGrad.addColorStop(0, '#c7a46e');
  groundGrad.addColorStop(0.3, '#b58d52');
  groundGrad.addColorStop(0.7, '#99723c');
  groundGrad.addColorStop(1, '#78562b');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0, 345, 512, 167);

  // Ground Texture & Soil Pebbles
  for (let i = 0; i < 600; i++) {
    const gx = rand() * 512;
    const gy = 345 + Math.pow(rand(), 0.8) * 167;
    const sz = 1 + ((gy - 345) / 167) * 4;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(90, 65, 35, 0.25)' : 'rgba(220, 190, 140, 0.2)';
    ctx.beginPath();
    ctx.ellipse(gx, gy, sz * 1.8, sz * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Contact Shadows on Ground
  function drawGroundShadow(x, y, rx, ry) {
    const sGrad = ctx.createRadialGradient(x, y, 2, x, y, rx);
    sGrad.addColorStop(0, 'rgba(35, 24, 12, 0.75)');
    sGrad.addColorStop(0.55, 'rgba(45, 32, 16, 0.45)');
    sGrad.addColorStop(1, 'rgba(45, 32, 16, 0)');
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    ctx.fillStyle = sGrad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Mushroom Shadow (cast slightly right from sun on left)
  drawGroundShadow(185, 450, 95, 26);
  // Giraffe Hoof Shadows
  drawGroundShadow(360, 444, 45, 14);
  drawGroundShadow(445, 450, 48, 15);

  // --- 3. PROCEDURAL STONE TEXTURE BUFFER ---
  // Generate a detailed 320x320 stone texture offscreen for the mushroom
  const stoneCanvas = document.createElement('canvas');
  stoneCanvas.width = 320;
  stoneCanvas.height = 320;
  const sCtx = stoneCanvas.getContext('2d');
  const sImg = sCtx.createImageData(320, 320);
  const sData = sImg.data;

  for (let y = 0; y < 320; y++) {
    for (let x = 0; x < 320; x++) {
      const idx = (y * 320 + x) * 4;
      const n1 = fbm(x * 0.035, y * 0.035, 4);
      const n2 = fbm(x * 0.12 + 30, y * 0.12 + 30, 3);
      const fine = noise(x * 0.45, y * 0.45);
      
      // Sedimentary rock banding + granite speckles
      const strata = Math.sin(y * 0.06 + n1 * 4) * 0.06;
      let v = n1 * 0.55 + n2 * 0.3 + fine * 0.15 + strata;

      // Dark mineral pits & light quartz flecks
      if (fine < 0.2) v -= 0.12;
      if (fine > 0.82) v += 0.1;

      const base = 115 + v * 95;
      // Warm sandstone/granite tint
      sData[idx]     = Math.min(255, Math.max(0, base * 1.03));
      sData[idx + 1] = Math.min(255, Math.max(0, base * 0.99));
      sData[idx + 2] = Math.min(255, Math.max(0, base * 0.92));
      sData[idx + 3] = 255;
    }
  }
  sCtx.putImageData(sImg, 0, 0);

  // --- 4. STONE MUSHROOM ---
  // Center around x = 175, y = 260..452
  
  // 4A. Stone Stem (Stipe)
  function buildStemPath(c) {
    c.beginPath();
    c.moveTo(148, 305);
    c.bezierCurveTo(146, 355, 134, 415, 128, 444);
    c.quadraticCurveTo(145, 456, 175, 456);
    c.quadraticCurveTo(205, 456, 222, 444);
    c.bezierCurveTo(214, 410, 202, 355, 198, 305);
    c.closePath();
  }

  ctx.save();
  buildStemPath(ctx);
  ctx.clip();

  // Draw base rock texture
  ctx.drawImage(stoneCanvas, 30, 180);

  // Cylindrical 3D Shading on Stem (Sun from top-left)
  const stemShade = ctx.createLinearGradient(125, 370, 225, 370);
  stemShade.addColorStop(0, 'rgba(255, 240, 210, 0.28)');
  stemShade.addColorStop(0.28, 'rgba(255, 245, 225, 0.12)');
  stemShade.addColorStop(0.6, 'rgba(30, 25, 20, 0.25)');
  stemShade.addColorStop(0.88, 'rgba(15, 12, 10, 0.62)');
  stemShade.addColorStop(1, 'rgba(90, 75, 60, 0.45)'); // reflected bounce light
  ctx.fillStyle = stemShade;
  ctx.fillRect(120, 300, 110, 165);

  // Deep Drop Shadow from Cap onto Stem
  const capCastShadow = ctx.createRadialGradient(173, 302, 12, 175, 315, 68);
  capCastShadow.addColorStop(0, 'rgba(12, 10, 8, 0.88)');
  capCastShadow.addColorStop(0.55, 'rgba(20, 16, 12, 0.6)');
  capCastShadow.addColorStop(1, 'rgba(20, 16, 12, 0)');
  ctx.fillStyle = capCastShadow;
  ctx.fillRect(120, 300, 110, 90);

  // Ground dirt/moss blend at bottom of stem
  const baseDirt = ctx.createLinearGradient(0, 425, 0, 458);
  baseDirt.addColorStop(0, 'rgba(80, 60, 35, 0)');
  baseDirt.addColorStop(1, 'rgba(65, 48, 25, 0.7)');
  ctx.fillStyle = baseDirt;
  ctx.fillRect(120, 420, 110, 40);

  ctx.restore();

  // 4B. Underside of Cap (Carved Stone Gills / Recess)
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(174, 308, 92, 22, -0.02, 0, Math.PI * 2);
  ctx.clip();

  ctx.drawImage(stoneCanvas, 60, 180);
  ctx.fillStyle = 'rgba(25, 22, 18, 0.72)';
  ctx.fillRect(75, 280, 200, 60);

  // Radial carved stone ridges (gills)
  for (let i = -24; i <= 24; i++) {
    const angle = (i / 24) * 1.35;
    const xOuter = 174 + Math.sin(angle) * 94;
    const yOuter = 305 + Math.cos(angle) * 22;
    const xInner = 174 + Math.sin(angle) * 22;
    const yInner = 312 + Math.cos(angle) * 6;

    ctx.beginPath();
    ctx.moveTo(xInner, yInner);
    ctx.quadraticCurveTo((xInner + xOuter) * 0.5, yOuter - 3, xOuter, yOuter);
    ctx.strokeStyle = i % 2 === 0 ? 'rgba(15, 12, 10, 0.7)' : 'rgba(130, 120, 105, 0.25)';
    ctx.lineWidth = 2.2;
    ctx.stroke();
  }
  ctx.restore();

  // Re-draw top of stem slightly overlapping underside recess for 3D socket
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(148, 310);
  ctx.quadraticCurveTo(173, 303, 198, 310);
  ctx.lineTo(199, 326);
  ctx.quadraticCurveTo(173, 318, 147, 326);
  ctx.closePath();
  ctx.clip();
  ctx.drawImage(stoneCanvas, 30, 180);
  ctx.fillStyle = 'rgba(18, 15, 12, 0.78)';
  ctx.fillRect(140, 300, 65, 30);
  ctx.restore();

  // 4C. Stone Cap (Pileus)
  function buildCapPath(c) {
    c.beginPath();
    c.moveTo(76, 304);
    // Left lower rim
    c.bezierCurveTo(70, 286, 86, 250, 114, 228);
    // Subtle rock-chiseled bump on upper left
    c.bezierCurveTo(136, 210, 154, 203, 175, 204);
    // Right upper dome
    c.bezierCurveTo(202, 205, 232, 222, 252, 248);
    // Right lower rim with slight weathered chip
    c.bezierCurveTo(268, 268, 276, 290, 270, 305);
    // Bottom front rim curving over gills
    c.bezierCurveTo(250, 316, 215, 300, 174, 300);
    c.bezierCurveTo(132, 300, 95, 315, 76, 304);
    c.closePath();
  }

  ctx.save();
  buildCapPath(ctx);
  ctx.clip();

  // Map stone texture onto cap
  ctx.drawImage(stoneCanvas, 50, 150);

  // 3D Dome Lighting (Warm sunlight from upper-left, core shadow on lower-right)
  const capLight = ctx.createRadialGradient(135, 235, 15, 170, 265, 130);
  capLight.addColorStop(0, 'rgba(255, 248, 225, 0.42)');
  capLight.addColorStop(0.35, 'rgba(255, 240, 210, 0.12)');
  capLight.addColorStop(0.7, 'rgba(35, 30, 25, 0.25)');
  capLight.addColorStop(1, 'rgba(15, 12, 10, 0.68)');
  ctx.fillStyle = capLight;
  ctx.fillRect(65, 195, 220, 130);

  // Carved Stone Warts / Raised Rock Nodules on Cap
  const warts = [
    { x: 142, y: 230, rx: 14, ry: 8, rot: -0.25 },
    { x: 185, y: 222, rx: 18, ry: 9, rot: 0.1 },
    { x: 112, y: 262, rx: 15, ry: 9, rot: -0.4 },
    { x: 162, y: 258, rx: 20, ry: 11, rot: -0.05 },
    { x: 218, y: 252, rx: 16, ry: 10, rot: 0.3 },
    { x: 245, y: 282, rx: 12, ry: 7, rot: 0.45 },
    { x: 96,  y: 288, rx: 11, ry: 6, rot: -0.3 },
    { x: 198, y: 282, rx: 14, ry: 7, rot: 0.15 }
  ];

  for (const w of warts) {
    ctx.save();
    ctx.translate(w.x, w.y);
    ctx.rotate(w.rot);

    // Cast shadow of wart
    ctx.fillStyle = 'rgba(20, 16, 12, 0.45)';
    ctx.beginPath();
    ctx.ellipse(2, 2.5, w.rx, w.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Raised stone wart body
    const wGrad = ctx.createLinearGradient(-w.rx, -w.ry, w.rx, w.ry);
    wGrad.addColorStop(0, 'rgba(235, 228, 212, 0.85)');
    wGrad.addColorStop(0.5, 'rgba(175, 168, 155, 0.85)');
    wGrad.addColorStop(1, 'rgba(95, 88, 78, 0.9)');
    ctx.fillStyle = wGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, w.rx, w.ry, 0, 0, Math.PI * 2);
    ctx.fill();

    // Crisp chisel bevel
    ctx.strokeStyle = 'rgba(255, 250, 235, 0.4)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(-0.5, -0.5, w.rx * 0.9, w.ry * 0.85, 0, Math.PI * 0.8, Math.PI * 1.8);
    ctx.stroke();

    ctx.restore();
  }

  // Rim highlight along bottom edge of cap
  ctx.strokeStyle = 'rgba(220, 200, 175, 0.25)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(80, 303);
  ctx.bezierCurveTo(125, 312, 215, 312, 268, 304);
  ctx.stroke();

  ctx.restore();

  // 4D. Cracks, Fissures & Moss on the Stone Mushroom
  function drawCrack(pts, width) {
    // Dark crevice
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.strokeStyle = 'rgba(22, 18, 15, 0.82)';
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Bottom/Right catch-light bevel on crack edge
    ctx.beginPath();
    ctx.moveTo(pts[0][0] + 1, pts[0][1] + 1);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0] + 1, pts[i][1] + 1);
    ctx.strokeStyle = 'rgba(255, 245, 225, 0.35)';
    ctx.lineWidth = width * 0.6;
    ctx.stroke();
  }

  // Cap cracks
  drawCrack([[130, 303], [135, 286], [131, 274], [139, 262], [137, 252]], 2.2);
  drawCrack([[135, 286], [146, 279], [152, 272]], 1.4);
  drawCrack([[228, 301], [223, 282], [231, 268], [226, 255]], 2.0);
  drawCrack([[175, 205], [178, 218], [172, 229]], 1.5);

  // Stem cracks
  drawCrack([[156, 338], [161, 358], [157, 376], [163, 398], [160, 412]], 2.0);
  drawCrack([[161, 358], [170, 368], [175, 366]], 1.2);
  drawCrack([[195, 385], [190, 405], [194, 424], [189, 442]], 1.8);

  // Moss Clusters (Velvety green/olive dabs in crevices & cap top)
  function drawMossPatch(cx, cy, radius, count) {
    for (let i = 0; i < count; i++) {
      const a = rand() * Math.PI * 2;
      const d = Math.pow(rand(), 0.7) * radius;
      const mx = cx + Math.cos(a) * d;
      const my = cy + Math.sin(a) * d * 0.65;
      const r = 1.5 + rand() * 3;

      // Shadow under moss tuft
      ctx.fillStyle = 'rgba(20, 28, 12, 0.65)';
      ctx.beginPath();
      ctx.arc(mx + 0.6, my + 1.0, r, 0, Math.PI * 2);
      ctx.fill();

      // Moss body
      const green = 85 + Math.floor(rand() * 55);
      const red = 60 + Math.floor(rand() * 45);
      ctx.fillStyle = `rgb(${red}, ${green}, 32)`;
      ctx.beginPath();
      ctx.arc(mx, my, r, 0, Math.PI * 2);
      ctx.fill();

      // Sunlit tip
      if (rand() > 0.45) {
        ctx.fillStyle = '#a8c256';
        ctx.beginPath();
        ctx.arc(mx - 0.5, my - 0.5, r * 0.45, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  // Moss on cap crevices and base of stem
  drawMossPatch(135, 282, 9, 28);
  drawMossPatch(168, 209, 14, 38);
  drawMossPatch(212, 232, 12, 32);
  drawMossPatch(158, 362, 8, 22);
  drawMossPatch(144, 444, 16, 45);
  drawMossPatch(192, 447, 15, 40);

  // Small Stones around Mushroom Base
  const baseRocks = [
    { x: 118, y: 448, rx: 14, ry: 9 },
    { x: 138, y: 454, rx: 10, ry: 6 },
    { x: 215, y: 451, rx: 16, ry: 10 },
    { x: 198, y: 456, rx: 9,  ry: 6 }
  ];
  for (const br of baseRocks) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(br.x, br.y, br.rx, br.ry, 0, 0, Math.PI * 2);
    ctx.clip();
    ctx.drawImage(stoneCanvas, br.x - 50, br.y - 200);
    const rGrad = ctx.createLinearGradient(br.x - br.rx, br.y - br.ry, br.x + br.rx, br.y + br.ry);
    rGrad.addColorStop(0, 'rgba(255, 240, 210, 0.3)');
    rGrad.addColorStop(1, 'rgba(15, 12, 10, 0.75)');
    ctx.fillStyle = rGrad;
    ctx.fillRect(br.x - br.rx, br.y - br.ry, br.rx * 2, br.ry * 2);
    ctx.restore();
  }

  // --- 5. GIRAFFE ---
  // Standing on the right, leaning its long neck down/left to curiously inspect the stone mushroom

  // Helper to draw a tapered limb with joints and hoof
  function drawGiraffeLeg(joints, widths, isBackLayer) {
    ctx.save();
    ctx.beginPath();
    // Left side of leg
    for (let i = 0; i < joints.length; i++) {
      const [jx, jy] = joints[i];
      const w = widths[i];
      if (i === 0) ctx.moveTo(jx - w, jy);
      else ctx.lineTo(jx - w, jy);
    }
    // Right side of leg (bottom to top)
    for (let i = joints.length - 1; i >= 0; i--) {
      const [jx, jy] = joints[i];
      const w = widths[i];
      ctx.lineTo(jx + w, jy);
    }
    ctx.closePath();
    ctx.clip();

    // Base coat gradient (tan at top, creamier towards lower leg)
    const topY = joints[0][1];
    const botY = joints[joints.length - 1][1];
    const legGrad = ctx.createLinearGradient(0, topY, 0, botY);
    legGrad.addColorStop(0, isBackLayer ? '#b88344' : '#dfa861');
    legGrad.addColorStop(0.55, isBackLayer ? '#ab7a42' : '#d69f5c');
    legGrad.addColorStop(0.85, isBackLayer ? '#9e7d56' : '#cfb38c');
    legGrad.addColorStop(1, '#362b22');
    ctx.fillStyle = legGrad;
    ctx.fillRect(300, topY, 200, botY - topY + 10);

    // Small spots on upper half of leg
    const spotColor = isBackLayer ? '#4a2711' : '#633315';
    ctx.fillStyle = spotColor;
    for (let y = topY + 6; y < topY + (botY - topY) * 0.62; y += 9) {
      for (let x = 335; x < 475; x += 9) {
        const jx = x + (rand() - 0.5) * 4;
        const jy = y + (rand() - 0.5) * 4;
        const r = 3.2 * (1 - (y - topY) / (botY - topY) * 0.5);
        ctx.beginPath();
        for (let a = 0; a < 6; a++) {
          const ang = (a / 6) * Math.PI * 2;
          const rad = r * (0.75 + rand() * 0.4);
          const px = jx + Math.cos(ang) * rad;
          const py = jy + Math.sin(ang) * rad * 1.2;
          if (a === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.fill();
      }
    }

    // Horizontal cylindrical shading on leg
    const midX = joints[1][0];
    const cylGrad = ctx.createLinearGradient(midX - 18, 0, midX + 18, 0);
    cylGrad.addColorStop(0, 'rgba(255, 240, 200, 0.25)');
    cylGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
    cylGrad.addColorStop(1, 'rgba(25, 15, 5, 0.45)');
    ctx.fillStyle = cylGrad;
    ctx.fillRect(300, topY, 200, botY - topY);

    // Dark Hoof at bottom
    const [hx, hy] = joints[joints.length - 1];
    ctx.fillStyle = '#261e18';
    ctx.beginPath();
    ctx.moveTo(hx - widths[widths.length - 1] - 2, hy);
    ctx.lineTo(hx - widths[widths.length - 1], hy - 11);
    ctx.lineTo(hx + widths[widths.length - 1], hy - 11);
    ctx.lineTo(hx + widths[widths.length - 1] + 1, hy);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // 5A. Far-Side Legs (drawn behind body)
  // Far Front Leg
  drawGiraffeLeg(
    [[374, 290], [368, 360], [365, 415], [362, 442]],
    [15, 7.5, 5.5, 7],
    true
  );
  // Far Hind Leg
  drawGiraffeLeg(
    [[442, 295], [452, 355], [446, 415], [442, 444]],
    [16, 8.5, 5.5, 7],
    true
  );

  // 5B. Tail (behind/beside hindquarter)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(465, 265);
  ctx.bezierCurveTo(476, 305, 474, 345, 468, 378);
  ctx.strokeStyle = '#9e6b34';
  ctx.lineWidth = 3.5;
  ctx.lineCap = 'round';
  ctx.stroke();

  // Dark Tail Tuft
  ctx.fillStyle = '#24160c';
  ctx.beginPath();
  ctx.moveTo(468, 374);
  ctx.bezierCurveTo(461, 388, 462, 408, 467, 420);
  ctx.bezierCurveTo(474, 408, 475, 388, 468, 374);
  ctx.fill();
  ctx.restore();

  // 5C. Mane along the Dorsal Neck Ridge
  ctx.save();
  const manePts = [
    [293, 128], [306, 142], [320, 159], [334, 178],
    [348, 198], [362, 218], [375, 234]
  ];
  for (let i = 0; i < manePts.length - 1; i++) {
    const [x1, y1] = manePts[i];
    const [x2, y2] = manePts[i + 1];
    for (let t = 0; t < 1; t += 0.15) {
      const mx = lerp(x1, x2, t);
      const my = lerp(y1, y2, t);
      // Outward perpendicular bristle direction (up and right)
      const bx = mx + 7 + (rand() - 0.5) * 2;
      const by = my - 6 + (rand() - 0.5) * 2;

      ctx.beginPath();
      ctx.moveTo(mx - 2, my + 2);
      ctx.lineTo(bx, by);
      ctx.strokeStyle = rand() > 0.3 ? '#4d2911' : '#2e1708';
      ctx.lineWidth = 2.2;
      ctx.stroke();
    }
  }
  ctx.restore();

  // 5D. Giraffe Main Body + Neck Silhouette
  function buildGiraffeBodyAndNeck(c) {
    c.beginPath();
    // Top of neck (behind head)
    c.moveTo(290, 128);
    // Neck dorsal line sloping down to withers/shoulder hump
    c.bezierCurveTo(320, 158, 350, 202, 374, 232);
    // Steeply sloped giraffe back down to croup
    c.bezierCurveTo(395, 230, 428, 245, 452, 252);
    // Rounded rump / hindquarters
    c.bezierCurveTo(468, 256, 472, 278, 463, 304);
    // Flank & Tuck-up
    c.bezierCurveTo(448, 306, 435, 300, 422, 298);
    // Belly & Deep Chest/Brisket
    c.bezierCurveTo(400, 305, 372, 314, 348, 298);
    // Base of front neck curving up to throatlatch
    c.bezierCurveTo(334, 286, 326, 260, 312, 230);
    c.bezierCurveTo(296, 196, 284, 168, 273, 148);
    c.closePath();
  }

  ctx.save();
  buildGiraffeBodyAndNeck(ctx);
  ctx.clip();

  // Base Hide Color (Warm golden cream / buff)
  const hideGrad = ctx.createLinearGradient(270, 130, 460, 310);
  hideGrad.addColorStop(0, '#f2c885');
  hideGrad.addColorStop(0.5, '#e8b56b');
  hideGrad.addColorStop(0.85, '#d99e52');
  hideGrad.addColorStop(1, '#ebd2ad'); // pale belly
  ctx.fillStyle = hideGrad;
  ctx.fillRect(265, 120, 215, 205);

  // Reticulated / Voronoi Giraffe Patches
  // Generate jittered seed points across neck and torso
  const cells = [];
  for (let gx = 268; gx < 478; gx += 16) {
    for (let gy = 122; gy < 318; gy += 16) {
      //Smaller spots near head, larger on torso
      const scale = gy < 190 ? 0.75 : 1.0;
      cells.push({
        x: gx + (rand() - 0.5) * 11 * scale,
        y: gy + (rand() - 0.5) * 11 * scale,
        shade: rand()
      });
    }
  }

  // For each cell, compute shrunk Voronoi polygon to leave cream reticulated channels
  for (let i = 0; i < cells.length; i++) {
    const c = cells[i];
    // Skip belly region where coat is pale cream
    if (c.y > 292 && c.x > 355 && c.x < 440) continue;

    const poly = [];
    const steps = 14;
    // Channel gap width
    const gap = c.y < 185 ? 1.5 : 2.1;

    for (let s = 0; s < steps; s++) {
      const ang = (s / steps) * Math.PI * 2;
      const dx = Math.cos(ang);
      const dy = Math.sin(ang);

      let minDist = 22;
      for (let j = 0; j < cells.length; j++) {
        if (i === j) continue;
        const o = cells[j];
        const vx = o.x - c.x;
        const vy = o.y - c.y;
        const distSq = vx * vx + vy * vy;
        if (distSq > 1600) continue; // only check nearby neighbors

        const proj = vx * dx + vy * dy;
        if (proj > 0) {
          const d = distSq / (2 * proj);
          if (d < minDist) minDist = d;
        }
      }

      const r = Math.max(1.5, minDist - gap);
      poly.push([c.x + dx * r, c.y + dy * r]);
    }

    // Draw polygon patch with rounded corners
    ctx.beginPath();
    for (let s = 0; s < poly.length; s++) {
      const p0 = poly[s];
      const p1 = poly[(s + 1) % poly.length];
      const mx = (p0[0] + p1[0]) * 0.5;
      const my = (p0[1] + p1[1]) * 0.5;
      if (s === 0) ctx.moveTo(mx, my);
      else ctx.quadraticCurveTo(p0[0], p0[1], mx, my);
    }
    ctx.closePath();

    // Rich chestnut / umber patch colors
    const pGrad = ctx.createRadialGradient(c.x - 2, c.y - 2, 1, c.x, c.y, 14);
    if (c.shade > 0.5) {
      pGrad.addColorStop(0, '#4f240c');
      pGrad.addColorStop(1, '#783c18');
    } else {
      pGrad.addColorStop(0, '#5e2c10');
      pGrad.addColorStop(1, '#85451e');
    }
    ctx.fillStyle = pGrad;
    ctx.fill();
  }

  // 3D Volume Shading over Neck & Torso
  // Sun from left -> bright rim on left/front of neck & chest, shadow on underside & far rump
  const neckShade = ctx.createLinearGradient(280, 210, 345, 185);
  neckShade.addColorStop(0, 'rgba(255, 245, 215, 0.35)');
  neckShade.addColorStop(0.45, 'rgba(0, 0, 0, 0)');
  neckShade.addColorStop(1, 'rgba(30, 15, 5, 0.38)');
  ctx.fillStyle = neckShade;
  ctx.fillRect(265, 120, 125, 185);

  const bellyShade = ctx.createLinearGradient(395, 235, 395, 312);
  bellyShade.addColorStop(0, 'rgba(255, 240, 200, 0.18)');
  bellyShade.addColorStop(0.65, 'rgba(0, 0, 0, 0)');
  bellyShade.addColorStop(1, 'rgba(35, 20, 10, 0.55)');
  ctx.fillStyle = bellyShade;
  ctx.fillRect(340, 225, 140, 95);

  ctx.restore();

  // 5E. Near-Side Legs (drawn attached to shoulder and hip)
  // Near Front Leg
  drawGiraffeLeg(
    [[354, 285], [352, 358], [349, 416], [346, 446]],
    [17, 8, 5.8, 7.5],
    false
  );
  // Near Hind Leg
  drawGiraffeLeg(
    [[432, 286], [442, 355], [435, 418], [430, 448]],
    [18, 9, 5.8, 7.5],
    false
  );

  // 5F. Giraffe Head, Ears, Ossicones & Expressive Muzzle
  ctx.save();

  // Far Ear (behind head)
  ctx.beginPath();
  ctx.moveTo(278, 122);
  ctx.bezierCurveTo(272, 104, 282, 92, 290, 96);
  ctx.bezierCurveTo(294, 102, 289, 116, 282, 124);
  ctx.closePath();
  ctx.fillStyle = '#9c6836';
  ctx.fill();

  // Far Ossicone (Horn)
  ctx.beginPath();
  ctx.moveTo(273, 118);
  ctx.lineTo(275, 98);
  ctx.strokeStyle = '#b57e46';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.stroke();
  // Dark hair tuft on ossicone tip
  ctx.fillStyle = '#29170b';
  ctx.beginPath();
  ctx.ellipse(275, 96, 4.5, 3.8, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Near Ossicone (Horn)
  ctx.beginPath();
  ctx.moveTo(283, 121);
  ctx.lineTo(287, 100);
  ctx.strokeStyle = '#d9a15b';
  ctx.lineWidth = 5;
  ctx.lineCap = 'round';
  ctx.stroke();
  ctx.fillStyle = '#241409';
  ctx.beginPath();
  ctx.ellipse(288, 98, 5, 4, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Head Silhouette (angled down & left toward the mushroom cap)
  ctx.beginPath();
  // Crown / Poll
  ctx.moveTo(292, 126);
  ctx.bezierCurveTo(286, 116, 274, 115, 265, 122);
  // Forehead / Brow
  ctx.bezierCurveTo(256, 128, 250, 138, 242, 149);
  // Long slender nasal bridge
  ctx.bezierCurveTo(234, 160, 224, 171, 217, 180);
  // Prehensile upper lip reaching toward mushroom
  ctx.bezierCurveTo(212, 186, 213, 194, 220, 196);
  // Mouth line & lower lip
  ctx.bezierCurveTo(226, 198, 232, 195, 238, 190);
  // Lower jawbone curving back to cheek/jowl
  ctx.bezierCurveTo(248, 182, 260, 174, 270, 165);
  ctx.bezierCurveTo(280, 156, 286, 142, 292, 126);
  ctx.closePath();

  ctx.save();
  ctx.clip();

  // Head Base Gradient
  const headGrad = ctx.createLinearGradient(215, 185, 290, 125);
  headGrad.addColorStop(0, '#c49a6c'); // muzzle
  headGrad.addColorStop(0.35, '#e8bc7d');
  headGrad.addColorStop(1, '#deb06d');
  ctx.fillStyle = headGrad;
  ctx.fillRect(210, 110, 90, 95);

  // Small spots on cheek and forehead
  ctx.fillStyle = '#6b3818';
  const cheekSpots = [
    [274, 148, 3.5], [281, 139, 4], [268, 156, 3],
    [276, 157, 3.2], [284, 148, 3], [262, 163, 2.5],
    [269, 132, 3],   [277, 128, 3.2]
  ];
  for (const [sx, sy, sr] of cheekSpots) {
    ctx.beginPath();
    ctx.ellipse(sx, sy, sr * 1.2, sr * 0.9, 0.4, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft dark shading on muzzle and jaw underside
  const jawShade = ctx.createLinearGradient(240, 145, 265, 172);
  jawShade.addColorStop(0, 'rgba(255, 248, 225, 0.35)'); // sunlit bridge of nose
  jawShade.addColorStop(0.55, 'rgba(0, 0, 0, 0)');
  jawShade.addColorStop(1, 'rgba(40, 22, 10, 0.42)');
  ctx.fillStyle = jawShade;
  ctx.fillRect(210, 115, 85, 85);

  // Velvety dark muzzle tip
  const muzGrad = ctx.createRadialGradient(220, 188, 2, 224, 186, 18);
  muzGrad.addColorStop(0, '#4a3728');
  muzGrad.addColorStop(0.6, '#7a5c43');
  muzGrad.addColorStop(1, 'rgba(122, 92, 67, 0)');
  ctx.fillStyle = muzGrad;
  ctx.fillRect(210, 170, 35, 30);

  ctx.restore(); // end head clip

  // Nostril (slit near tip of muzzle)
  ctx.fillStyle = '#1f140d';
  ctx.beginPath();
  ctx.ellipse(223, 183, 3.8, 1.6, -0.65, 0, Math.PI * 2);
  ctx.fill();

  // Mouth Clasp Line
  ctx.strokeStyle = '#2b1b10';
  ctx.lineWidth = 1.6;
  ctx.beginPath();
  ctx.moveTo(216, 192);
  ctx.quadraticCurveTo(225, 191, 233, 185);
  ctx.stroke();

  // Large, Dark Expressive Giraffe Eye (looking down at the stone mushroom)
  const eyeX = 259, eyeY = 144;
  // Upper eyelid brow ridge
  ctx.fillStyle = '#593419';
  ctx.beginPath();
  ctx.ellipse(eyeX, eyeY - 1, 6.2, 4.5, -0.45, 0, Math.PI * 2);
  ctx.fill();

  // Dark eyeball
  ctx.fillStyle = '#170d06';
  ctx.beginPath();
  ctx.ellipse(eyeX, eyeY, 4.8, 3.6, -0.45, 0, Math.PI * 2);
  ctx.fill();

  // Warm iris rim & bright specular catchlight
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.arc(eyeX - 1.5, eyeY - 1.0, 1.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255, 230, 190, 0.5)';
  ctx.beginPath();
  ctx.arc(eyeX + 1.2, eyeY + 1.0, 0.8, 0, Math.PI * 2);
  ctx.fill();

  // Characteristic Long Giraffe Eyelashes
  ctx.strokeStyle = '#140b05';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 4; i++) {
    const lx = eyeX - 3 + i * 2;
    const ly = eyeY - 2 + i * 0.5;
    ctx.beginPath();
    ctx.moveTo(lx, ly);
    ctx.lineTo(lx - 3.5, ly - 2.5);
    ctx.stroke();
  }

  // Near Ear (flared out behind eye)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(286, 129);
  ctx.bezierCurveTo(298, 118, 314, 115, 318, 122);
  ctx.bezierCurveTo(320, 129, 304, 138, 288, 135);
  ctx.closePath();
  ctx.fillStyle = '#d9a15b';
  ctx.fill();

  // Inner ear dark & cream hairs
  ctx.beginPath();
  ctx.moveTo(290, 131);
  ctx.bezierCurveTo(300, 123, 311, 121, 314, 124);
  ctx.bezierCurveTo(314, 128, 302, 134, 290, 133);
  ctx.closePath();
  ctx.fillStyle = '#4a2c18';
  ctx.fill();

  ctx.strokeStyle = '#ede0cc';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(293, 130);
  ctx.lineTo(308, 125);
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // end head group

  // --- 6. FOREGROUND SAVANNA GRASS & DETAILS ---
  function drawGrassClump(bx, by, bladeCount, maxH, colorBase) {
    for (let i = 0; i < bladeCount; i++) {
      const h = (0.4 + rand() * 0.6) * maxH;
      const lean = (rand() - 0.45) * h * 0.65;
      const sx = bx + (rand() - 0.5) * 18;
      const sy = by + (rand() - 0.5) * 4;

      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.quadraticCurveTo(sx + lean * 0.4, sy - h * 0.6, sx + lean, sy - h);
      ctx.strokeStyle = rand() > 0.4 ? colorBase : '#d9ba7c';
      ctx.lineWidth = 1.2 + rand() * 1.1;
      ctx.lineCap = 'round';
      ctx.stroke();
    }
  }

  // Grass tufts around mushroom base and giraffe hooves
  drawGrassClump(115, 452, 18, 28, '#8c7a3b');
  drawGrassClump(160, 458, 14, 22, '#9e8844');
  drawGrassClump(228, 454, 20, 32, '#857336');
  drawGrassClump(345, 449, 14, 20, '#96803e');
  drawGrassClump(432, 451, 15, 22, '#8c7638');

  // Foreground out-of-focus golden grass blades at bottom edge
  drawGrassClump(45,  510, 28, 55, '#78602c');
  drawGrassClump(135, 512, 22, 45, '#8a7035');
  drawGrassClump(280, 512, 30, 58, '#735b28');
  drawGrassClump(410, 512, 25, 50, '#856b32');
  drawGrassClump(485, 512, 24, 52, '#6e5624');

  // --- 7. ATMOSPHERIC LIGHTING & FLOATING DUST MOTES ---
  // Warm golden-hour sunbeams slanting from top-left
  ctx.save();
  const beamGrad = ctx.createLinearGradient(0, 0, 420, 420);
  beamGrad.addColorStop(0, 'rgba(255, 235, 180, 0.16)');
  beamGrad.addColorStop(0.5, 'rgba(255, 220, 150, 0.06)');
  beamGrad.addColorStop(1, 'rgba(255, 210, 130, 0)');
  ctx.fillStyle = beamGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle sunlit dust motes / spores between the mushroom and giraffe muzzle
  for (let i = 0; i < 28; i++) {
    const mx = 110 + rand() * 180;
    const my = 160 + rand() * 220;
    const mr = 0.8 + rand() * 1.8;
    const alpha = 0.2 + rand() * 0.45;
    ctx.fillStyle = `rgba(255, 245, 205, ${alpha})`;
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft cinematic vignette
  const vigGrad = ctx.createRadialGradient(256, 256, 180, 256, 256, 365);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(1, 'rgba(28, 18, 8, 0.32)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}