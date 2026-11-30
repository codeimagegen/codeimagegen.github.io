async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let seed = 4291;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function randRange(min, max) { return min + rand() * (max - min); }

  // Simplex / Perlin noise approximation for organic fur & snow
  const perm = new Uint8Array(512);
  const p = new Uint8Array(256);
  for (let i = 0; i < 256; i++) p[i] = i;
  for (let i = 255; i > 0; i--) {
    const n = Math.floor(rand() * (i + 1));
    const t = p[i]; p[i] = p[n]; p[n] = t;
  }
  for (let i = 0; i < 512; i++) perm[i] = p[i & 255];

  function fade(t) { return t * t * t * (t * (t * 6 - 15) + 10); }
  function lerp(a, b, t) { return a + t * (b - a); }
  function grad(hash, x, y) {
    const h = hash & 7;
    const u = h < 4 ? x : y;
    const v = h < 4 ? y : x;
    return ((h & 1) ? -u : u) + ((h & 2) ? -2.0 * v : 2.0 * v);
  }
  function noise2D(x, y) {
    const X = Math.floor(x) & 255;
    const Y = Math.floor(y) & 255;
    const xf = x - Math.floor(x);
    const yf = y - Math.floor(y);
    const u = fade(xf);
    const v = fade(yf);
    const aa = perm[perm[X] + Y];
    const ab = perm[perm[X] + Y + 1];
    const ba = perm[perm[X + 1] + Y];
    const bb = perm[perm[X + 1] + Y + 1];
    return lerp(
      lerp(grad(aa, xf, yf), grad(ba, xf - 1, yf), u),
      lerp(grad(ab, xf, yf - 1), grad(bb, xf - 1, yf - 1), u),
      v
    );
  }
  function fbm(x, y, octaves = 4) {
    let val = 0, amp = 0.5, freq = 1;
    for (let i = 0; i < octaves; i++) {
      val += noise2D(x * freq, y * freq) * amp;
      freq *= 2; amp *= 0.5;
    }
    return val;
  }

  // 1. ATMOSPHERIC WINTER BACKGROUND
  const bgGrad = ctx.createLinearGradient(0, 0, 0, 1024);
  bgGrad.addColorStop(0, '#53687e');
  bgGrad.addColorStop(0.3, '#7b92a5');
  bgGrad.addColorStop(0.55, '#a4bacc');
  bgGrad.addColorStop(0.75, '#c7d6e2');
  bgGrad.addColorStop(1, '#dce7ee');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 1024, 1024);

  // Distant mountain ridge / blizzard blur
  ctx.save();
  ctx.fillStyle = 'rgba(230, 240, 248, 0.4)';
  ctx.beginPath();
  ctx.moveTo(0, 500);
  for (let x = 0; x <= 1024; x += 32) {
    let y = 350 + fbm(x * 0.002, 10, 3) * 140;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.fill();

  // Distant soft snowdrifts
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(${210 + i * 15}, ${225 + i * 10}, ${238 + i * 8}, ${0.5 + i * 0.2})`;
    ctx.beginPath();
    let baseY = 460 + i * 80;
    ctx.moveTo(0, baseY);
    for (let x = 0; x <= 1024; x += 16) {
      let y = baseY + Math.sin(x * 0.004 + i * 1.5) * 45 + fbm(x * 0.005, i * 4, 3) * 50;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(1024, 1024);
    ctx.lineTo(0, 1024);
    ctx.fill();
  }
  ctx.restore();

  // 2. SNOW BEDDING (Foreground & Midground Base)
  const snowGrad = ctx.createLinearGradient(0, 550, 0, 1024);
  snowGrad.addColorStop(0, '#d1e0ea');
  snowGrad.addColorStop(0.3, '#eaf2f8');
  snowGrad.addColorStop(0.7, '#f4f8fb');
  snowGrad.addColorStop(1, '#e3edf4');

  ctx.fillStyle = snowGrad;
  ctx.beginPath();
  ctx.moveTo(0, 600);
  ctx.bezierCurveTo(280, 580, 700, 630, 1024, 590);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.fill();

  // 3. FOX BEDDING SHADOW & HOLLOW
  ctx.save();
  let shadow = ctx.createRadialGradient(530, 780, 50, 530, 800, 420);
  shadow.addColorStop(0, 'rgba(105, 130, 155, 0.65)');
  shadow.addColorStop(0.4, 'rgba(135, 160, 185, 0.45)');
  shadow.addColorStop(0.7, 'rgba(170, 195, 215, 0.2)');
  shadow.addColorStop(1, 'rgba(215, 230, 242, 0)');
  ctx.fillStyle = shadow;
  ctx.beginPath();
  ctx.ellipse(520, 800, 390, 180, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 4. FOX ANATOMY DEFINITIONS
  // Head Center
  const hx = 490, hy = 460;

  // Fox base shape underneath fur
  ctx.save();
  // Body mass
  let bodyGrad = ctx.createRadialGradient(560, 680, 80, 540, 700, 360);
  bodyGrad.addColorStop(0, '#e8eef2');
  bodyGrad.addColorStop(0.4, '#d7e2e8');
  bodyGrad.addColorStop(0.8, '#bcccd8');
  bodyGrad.addColorStop(1, '#9eb3c4');

  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(540, 720, 320, 190, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Huge curled tail around front/left
  let tailGrad = ctx.createRadialGradient(380, 760, 50, 400, 760, 260);
  tailGrad.addColorStop(0, '#f5fafc');
  tailGrad.addColorStop(0.5, '#dfe9ef');
  tailGrad.addColorStop(0.85, '#bed0dc');
  tailGrad.addColorStop(1, '#9fb4c4');
  ctx.fillStyle = tailGrad;
  ctx.beginPath();
  ctx.ellipse(390, 750, 260, 130, 0.35, 0, Math.PI * 2);
  ctx.fill();

  // Head base bulk
  let headGrad = ctx.createRadialGradient(hx, hy, 40, hx, hy + 20, 190);
  headGrad.addColorStop(0, '#ffffff');
  headGrad.addColorStop(0.5, '#edf3f7');
  headGrad.addColorStop(0.85, '#cad9e2');
  headGrad.addColorStop(1, '#a8bdcb');
  ctx.fillStyle = headGrad;
  ctx.beginPath();
  ctx.ellipse(hx, hy + 20, 160, 140, 0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // 5. DETAILED EAR BASES
  function drawEarBase(isLeft) {
    ctx.save();
    const ex = isLeft ? hx - 110 : hx + 110;
    const ey = hy - 95;
    const rot = isLeft ? -0.45 : 0.45;

    ctx.translate(ex, ey);
    ctx.rotate(rot);

    // Outer ear back
    ctx.fillStyle = '#b3c3cf';
    ctx.beginPath();
    ctx.ellipse(0, 0, 55, 80, 0, 0, Math.PI * 2);
    ctx.fill();

    // Inner pinkish-grey ear depression
    let innerEar = ctx.createRadialGradient(isLeft ? 10 : -10, 15, 5, 0, 10, 50);
    innerEar.addColorStop(0, 'rgba(215, 185, 185, 0.85)');
    innerEar.addColorStop(0.5, 'rgba(195, 175, 180, 0.6)');
    innerEar.addColorStop(1, 'rgba(160, 180, 195, 0)');
    ctx.fillStyle = innerEar;
    ctx.beginPath();
    ctx.ellipse(isLeft ? 8 : -8, 10, 36, 52, isLeft ? 0.1 : -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawEarBase(true);
  drawEarBase(false);

  // 6. PROCEDURAL FUR ENGINE
  // Renders thousands of fine hair strands adhering to vector fields and hair layers
  const furColors = {
    deepShadow: 'rgba(145, 165, 180, ',
    shadow: 'rgba(182, 198, 210, ',
    warmUndercoat: 'rgba(235, 230, 222, ',
    midGrey: 'rgba(212, 224, 232, ',
    cream: 'rgba(248, 246, 240, ',
    pureWhite: 'rgba(255, 255, 255, ',
    highlight: 'rgba(255, 255, 255, '
  };

  function drawFurStrand(x, y, length, angle, width, alpha, colorPrefix) {
    ctx.strokeStyle = colorPrefix + alpha + ')';
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    // Slight curve to fur strands for realistic fluff
    const curve = Math.sin(x * 0.1 + y * 0.05) * (length * 0.25);
    const midX = x + Math.cos(angle) * (length * 0.5) + Math.cos(angle + 1.57) * curve;
    const midY = y + Math.sin(angle) * (length * 0.5) + Math.sin(angle + 1.57) * curve;
    const endX = x + Math.cos(angle) * length;
    const endY = y + Math.sin(angle) * length;
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.stroke();
  }

  // PASS A: Body & Tail Dense Long Fur
  ctx.save();
  ctx.lineCap = 'round';
  const bodyHairs = 12000;
  for (let i = 0; i < bodyHairs; i++) {
    // Generate inside body/tail ellipse
    let u = rand(), v = rand();
    let isTail = rand() < 0.45;
    let bx, by, angle, len, col, alpha;

    if (isTail) {
      let r = Math.sqrt(u);
      let theta = v * Math.PI * 2;
      let lx = r * Math.cos(theta) * 250;
      let ly = r * Math.sin(theta) * 125;
      // Rotate tail
      let cosR = Math.cos(0.35), sinR = Math.sin(0.35);
      bx = 390 + (lx * cosR - ly * sinR);
      by = 760 + (lx * sinR + ly * cosR);

      // Tail fur flows outwards and around tail tip
      let tailProg = (bx - 180) / 450;
      angle = 0.35 + Math.sin(theta) * 0.8 + (by > 760 ? 0.3 : -0.3);
      len = randRange(22, 45);
    } else {
      let r = Math.sqrt(u);
      let theta = v * Math.PI * 2;
      let lx = r * Math.cos(theta) * 310;
      let ly = r * Math.sin(theta) * 180;
      let cosR = Math.cos(-0.15), sinR = Math.sin(-0.15);
      bx = 540 + (lx * cosR - ly * sinR);
      by = 720 + (lx * sinR + ly * cosR);

      angle = Math.atan2(by - (hy + 100), bx - hx) * 0.7 + 0.3;
      len = randRange(18, 36);
    }

    // Color based on height and noise
    let nVal = fbm(bx * 0.02, by * 0.02, 2);
    let depthAlpha = randRange(0.2, 0.6);
    let w = randRange(0.8, 1.8);

    if (by > 830) {
      col = furColors.shadow;
    } else if (nVal > 0.2) {
      col = furColors.pureWhite;
    } else if (nVal < -0.2) {
      col = furColors.warmUndercoat;
    } else {
      col = furColors.cream;
    }

    drawFurStrand(bx, by, len, angle, w, depthAlpha, col);
  }
  ctx.restore();

  // PASS B: Neck, Chest Ruff and Shoulders
  ctx.save();
  ctx.lineCap = 'round';
  for (let i = 0; i < 6000; i++) {
    let r = Math.sqrt(rand()) * 160;
    let th = rand() * Math.PI * 2;
    let cx = hx + r * Math.cos(th) * 1.3;
    let cy = (hy + 140) + r * Math.sin(th) * 0.8;

    let angle = Math.PI * 0.5 + Math.sin((cx - hx) * 0.02) * 0.8;
    let len = randRange(20, 42);
    let w = randRange(0.7, 1.6);
    let col = (cy > hy + 180) ? (rand() < 0.4 ? furColors.shadow : furColors.cream) : furColors.pureWhite;
    let alpha = randRange(0.3, 0.75);

    drawFurStrand(cx, cy, len, angle, w, alpha, col);
  }
  ctx.restore();

  // 7. DETAILED HEAD & MUZZLE MAPPING
  // Muzzle base
  const mx = hx, my = hy + 42;

  ctx.save();
  // Soft muzzle bridge shadow
  let muzzGrad = ctx.createLinearGradient(mx, my - 50, mx, my + 30);
  muzzGrad.addColorStop(0, '#f9fcfe');
  muzzGrad.addColorStop(0.6, '#e8f0f5');
  muzzGrad.addColorStop(1, '#cad9e2');
  ctx.fillStyle = muzzGrad;
  ctx.beginPath();
  ctx.ellipse(mx, my, 52, 45, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // PASS C: Facial Fur (dense, short, directional radiating from nose bridge)
  ctx.save();
  ctx.lineCap = 'round';
  const faceHairs = 9000;
  for (let i = 0; i < faceHairs; i++) {
    let r = Math.sqrt(rand()) * 155;
    let th = rand() * Math.PI * 2;
    let fx = hx + r * Math.cos(th) * 1.05;
    let fy = hy + r * Math.sin(th) * 0.95;

    // Direction radiates out from muzzle bridge
    let dx = fx - mx;
    let dy = fy - (my - 10);
    let angle = Math.atan2(dy, dx);

    // Cheek flare outwards
    if (Math.abs(fx - hx) > 60 && fy > hy - 20) {
      angle = (fx > hx ? 0.3 : Math.PI - 0.3) + (rand() - 0.5) * 0.3;
    }

    let distFromCenter = Math.hypot(dx, dy);
    let len = (distFromCenter < 50) ? randRange(4, 10) : randRange(9, 24);
    let w = (distFromCenter < 50) ? randRange(0.6, 1.1) : randRange(0.8, 1.6);

    let col;
    if (fy < hy - 30) {
      // Forehead
      col = (rand() < 0.7) ? furColors.pureWhite : furColors.warmUndercoat;
    } else if (distFromCenter < 35) {
      // Muzzle
      col = (rand() < 0.8) ? furColors.pureWhite : furColors.midGrey;
    } else if (fy > hy + 40 && Math.abs(fx - hx) < 40) {
      // Chin
      col = furColors.shadow;
    } else {
      // Cheeks
      col = (rand() < 0.65) ? furColors.pureWhite : furColors.cream;
    }

    let alpha = randRange(0.35, 0.8);
    drawFurStrand(fx, fy, len, angle, w, alpha, col);
  }
  ctx.restore();

  // PASS D: Ear Fur Tufts
  function drawEarFur(isLeft) {
    ctx.save();
    ctx.lineCap = 'round';
    const ex = isLeft ? hx - 105 : hx + 105;
    const ey = hy - 95;
    const dir = isLeft ? -1 : 1;

    for (let i = 0; i < 1100; i++) {
      let r = Math.sqrt(rand()) * 48;
      let th = rand() * Math.PI * 2;
      let ox = ex + r * Math.cos(th) * 0.7;
      let oy = ey + r * Math.sin(th) * 1.1;

      // Fur bristles upwards and spills over edges
      let angle = -Math.PI * 0.5 + (dir * 0.6) + randRange(-0.4, 0.4);
      let len = randRange(12, 30);
      let w = randRange(0.6, 1.4);
      let col = (rand() < 0.8) ? furColors.pureWhite : furColors.warmUndercoat;
      drawFurStrand(ox, oy, len, angle, w, randRange(0.4, 0.85), col);
    }
    ctx.restore();
  }
  drawEarFur(true);
  drawEarFur(false);

  // 8. HYPER-REALISTIC EYES
  function drawEye(cx, cy, isLeft) {
    ctx.save();
    const eyeWidth = 28;
    const eyeHeight = 17;
    const tilt = isLeft ? 0.22 : -0.22;

    ctx.translate(cx, cy);
    ctx.rotate(tilt);

    // Eyelid shadow / socket
    ctx.fillStyle = 'rgba(70, 85, 95, 0.5)';
    ctx.beginPath();
    ctx.ellipse(0, 0, eyeWidth + 4, eyeHeight + 4, 0, 0, Math.PI * 2);
    ctx.fill();

    // Dark almond eye outline / rims
    ctx.fillStyle = '#1c1b1d';
    ctx.beginPath();
    ctx.moveTo(-eyeWidth - 2, 0);
    ctx.quadraticCurveTo(0, -eyeHeight - 3, eyeWidth + 3, 0);
    ctx.quadraticCurveTo(0, eyeHeight + 2, -eyeWidth - 2, 0);
    ctx.fill();

    // Eyeball sclera / iris clipping
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-eyeWidth, 0);
    ctx.quadraticCurveTo(0, -eyeHeight, eyeWidth, 0);
    ctx.quadraticCurveTo(0, eyeHeight, -eyeWidth, 0);
    ctx.clip();

    // Iris (Golden amber / honey-brown Arctic fox eye)
    let irisGrad = ctx.createRadialGradient(-1, -1, 2, 0, 0, eyeHeight + 4);
    irisGrad.addColorStop(0, '#f5be47');
    irisGrad.addColorStop(0.4, '#d88b20');
    irisGrad.addColorStop(0.75, '#8c480d');
    irisGrad.addColorStop(0.95, '#402008');
    irisGrad.addColorStop(1, '#1e140b');

    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, eyeHeight + 3, eyeHeight + 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Iris radiating striations
    ctx.lineWidth = 0.7;
    for (let a = 0; a < Math.PI * 2; a += 0.15) {
      ctx.strokeStyle = `rgba(${Math.floor(randRange(200, 255))}, ${Math.floor(randRange(160, 210))}, 60, ${randRange(0.2, 0.5)})`;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * 4, Math.sin(a) * 4);
      ctx.lineTo(Math.cos(a) * 16, Math.sin(a) * 16);
      ctx.stroke();
    }

    // Pupil (Narrow, slightly elliptical vertical slit-oval)
    ctx.fillStyle = '#08080a';
    ctx.beginPath();
    ctx.ellipse(0, 0, 6, 12, 0, 0, Math.PI * 2);
    ctx.fill();

    // Corneal gloss / Sky reflection
    let gloss = ctx.createLinearGradient(-10, -10, 10, 10);
    gloss.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
    gloss.addColorStop(0.3, 'rgba(220, 240, 255, 0.7)');
    gloss.addColorStop(0.6, 'rgba(180, 210, 240, 0.1)');
    gloss.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = gloss;
    ctx.beginPath();
    ctx.ellipse(-4, -4, 7, 4, -0.4, 0, Math.PI * 2);
    ctx.fill();

    // Secondary specular pinpoint
    ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.beginPath();
    ctx.arc(3, 3, 1.8, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // end eye clip

    // Tear duct & inner corner accent
    ctx.fillStyle = '#1a181b';
    ctx.beginPath();
    ctx.arc(isLeft ? eyeWidth + 1 : -eyeWidth - 1, 0, 2.5, 0, Math.PI * 2);
    ctx.fill();

    // Eyelid skin crease highlights
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(0, -eyeHeight + 1, eyeWidth * 0.75, 3.2, 6.2);
    ctx.stroke();

    ctx.restore();
  }

  drawEye(hx - 66, hy + 2, true);
  drawEye(hx + 66, hy + 2, false);

  // 9. NOSE & MUZZLE DETAILS
  const nx = mx, ny = my + 38;
  ctx.save();
  // Nose leather body
  let noseGrad = ctx.createRadialGradient(nx, ny - 3, 2, nx, ny + 4, 22);
  noseGrad.addColorStop(0, '#363438');
  noseGrad.addColorStop(0.5, '#1e1d20');
  noseGrad.addColorStop(1, '#0e0e11');

  ctx.fillStyle = noseGrad;
  ctx.beginPath();
  // Fox nose triangular pebble shape
  ctx.moveTo(nx - 22, ny - 6);
  ctx.bezierCurveTo(nx - 14, ny - 16, nx + 14, ny - 16, nx + 22, ny - 6);
  ctx.bezierCurveTo(nx + 25, ny + 8, nx + 10, ny + 18, nx, ny + 20);
  ctx.bezierCurveTo(nx - 10, ny + 18, nx - 25, ny + 8, nx - 22, ny - 6);
  ctx.fill();

  // Nostrils
  ctx.fillStyle = '#060507';
  ctx.beginPath();
  ctx.ellipse(nx - 9, ny + 5, 5.5, 3.5, 0.3, 0, Math.PI * 2);
  ctx.ellipse(nx + 9, ny + 5, 5.5, 3.5, -0.3, 0, Math.PI * 2);
  ctx.fill();

  // Septum line
  ctx.strokeStyle = '#08080a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(nx, ny + 6);
  ctx.lineTo(nx, ny + 22);
  ctx.stroke();

  // Subtle nose leather texture & cold moist highlight
  ctx.fillStyle = 'rgba(230, 245, 255, 0.55)';
  ctx.beginPath();
  ctx.ellipse(nx - 4, ny - 7, 9, 3, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Tiny dusting of snow on fox nose
  for (let i = 0; i < 35; i++) {
    let sx = nx + randRange(-16, 16);
    let sy = ny + randRange(-12, 10);
    ctx.fillStyle = `rgba(255, 255, 255, ${randRange(0.5, 0.95)})`;
    ctx.beginPath();
    ctx.arc(sx, sy, randRange(0.6, 1.8), 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft mouth line
  ctx.strokeStyle = '#2d2d32';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(nx - 28, ny + 32);
  ctx.quadraticCurveTo(nx, ny + 24, nx + 28, ny + 32);
  ctx.stroke();
  ctx.restore();

  // 10. REALISTIC WHISKERS (Vibrissae)
  function drawWhiskers(isLeft) {
    ctx.save();
    const side = isLeft ? -1 : 1;
    const startX = nx + side * 22;
    const startY = ny + 16;

    // Whisker dot root pads
    ctx.fillStyle = 'rgba(90, 95, 105, 0.4)';
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 5; c++) {
        let dotX = startX + side * (c * 6 + randRange(-1, 1));
        let dotY = startY + (r * 4.5 + randRange(-1, 1)) - 6;
        ctx.beginPath();
        ctx.arc(dotX, dotY, 1.2, 0, Math.PI * 2);
        ctx.fill();

        // Radiate arching whiskers
        if (rand() < 0.65) {
          ctx.strokeStyle = `rgba(${rand() < 0.2 ? '100, 110, 120' : '255, 255, 255'}, ${randRange(0.6, 0.95)})`;
          ctx.lineWidth = randRange(0.7, 1.3);
          ctx.beginPath();
          ctx.moveTo(dotX, dotY);

          let wLen = randRange(90, 170);
          let drop = randRange(15, 65);
          let cpX = dotX + side * (wLen * 0.45);
          let cpY = dotY - 10 + (r * 5);
          let destX = dotX + side * wLen;
          let destY = dotY + drop;

          ctx.quadraticCurveTo(cpX, cpY, destX, destY);
          ctx.stroke();
        }
      }
    }
    ctx.restore();
  }
  drawWhiskers(true);
  drawWhiskers(false);

  // 11. FOREGROUND SNOW DRIFT & SNOW BLENDING
  // Bed the fox deeply into the fluffy fresh powder
  ctx.save();
  const fgSnow = ctx.createLinearGradient(0, 750, 0, 1024);
  fgSnow.addColorStop(0, 'rgba(235, 245, 252, 0.92)');
  fgSnow.addColorStop(0.3, 'rgba(245, 250, 255, 0.98)');
  fgSnow.addColorStop(1, '#e2ecf3');

  ctx.fillStyle = fgSnow;
  ctx.beginPath();
  ctx.moveTo(0, 830);
  ctx.bezierCurveTo(240, 780, 480, 840, 750, 790);
  ctx.bezierCurveTo(880, 770, 960, 800, 1024, 780);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.fill();

  // Fluffy edge snow crystals overlapping fox fur boundary
  for (let x = 80; x < 950; x += 6) {
    let y = 805 + Math.sin(x * 0.02) * 20 + fbm(x * 0.03, 5, 2) * 15;
    let count = Math.floor(randRange(3, 8));
    for (let k = 0; k < count; k++) {
      ctx.fillStyle = `rgba(255, 255, 255, ${randRange(0.4, 0.95)})`;
      ctx.beginPath();
      ctx.arc(x + randRange(-5, 5), y + randRange(-12, 10), randRange(1.5, 4.5), 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Snow surface glints & sparkles
  for (let i = 0; i < 280; i++) {
    let sx = randRange(20, 1004);
    let sy = randRange(780, 1010);
    let size = randRange(0.8, 2.5);
    let glintAlpha = randRange(0.4, 0.95);

    ctx.fillStyle = `rgba(255, 255, 255, ${glintAlpha})`;
    ctx.beginPath();
    ctx.arc(sx, sy, size, 0, Math.PI * 2);
    ctx.fill();

    // Cross glint for larger sparkles
    if (size > 2.0) {
      ctx.strokeStyle = `rgba(255, 255, 255, ${glintAlpha * 0.7})`;
      ctx.lineWidth = 0.6;
      ctx.beginPath();
      ctx.moveTo(sx - 5, sy); ctx.lineTo(sx + 5, sy);
      ctx.moveTo(sx, sy - 5); ctx.lineTo(sx, sy + 5);
      ctx.stroke();
    }
  }
  ctx.restore();

  // 12. FALLING SNOW PARTICLES (Multi-Layer Depth of Field)
  // Layer A: Distant fine snow
  ctx.save();
  for (let i = 0; i < 450; i++) {
    let x = randRange(0, 1024);
    let y = randRange(0, 1024);
    let r = randRange(0.7, 2.0);
    ctx.fillStyle = `rgba(240, 248, 255, ${randRange(0.3, 0.7)})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Layer B: Midground snowflakes with wind drift angle
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
  ctx.lineCap = 'round';
  for (let i = 0; i < 220; i++) {
    let x = randRange(0, 1024);
    let y = randRange(0, 1024);
    let len = randRange(4, 12);
    let w = randRange(1.2, 2.4);
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * 0.7, y + len * 1.4); // gentle diagonal breeze
    ctx.stroke();
  }

  // Layer C: Cinematic foreground bokeh snow flakes (close to lens, soft & translucent)
  for (let i = 0; i < 24; i++) {
    let x = randRange(-50, 1074);
    let y = randRange(-50, 1074);
    let r = randRange(14, 42);

    let bokeh = ctx.createRadialGradient(x, y, r * 0.1, x, y, r);
    bokeh.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    bokeh.addColorStop(0.6, 'rgba(240, 248, 255, 0.15)');
    bokeh.addColorStop(1, 'rgba(255, 255, 255, 0)');

    ctx.fillStyle = bokeh;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // 13. POLAR LIGHTING & VIGNETTE
  ctx.save();
  // Soft cool blue rim vignette
  let vig = ctx.createRadialGradient(512, 512, 380, 512, 512, 720);
  vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vig.addColorStop(0.65, 'rgba(60, 90, 120, 0.08)');
  vig.addColorStop(1, 'rgba(25, 45, 70, 0.35)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 1024, 1024);

  // Arctic crisp rim-glow across the top
  let topLight = ctx.createLinearGradient(0, 0, 0, 300);
  topLight.addColorStop(0, 'rgba(215, 235, 255, 0.2)');
  topLight.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = topLight;
  ctx.fillRect(0, 0, 1024, 300);
  ctx.restore();
}