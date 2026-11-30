async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.innerHTML = '';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Simple seeded PRNG for deterministic procedural textures and fur
  let seed = 948271;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // Helper: Draw fur along a curved path or radial area
  function drawFurCluster(cx, cy, rx, ry, count, length, baseAngle, spread, colorPalette, alpha = 0.65, width = 1.3) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      const r = Math.sqrt(rand());
      const theta = rand() * Math.PI * 2;
      const x = cx + Math.cos(theta) * rx * r;
      const y = cy + Math.sin(theta) * ry * r;

      // Determine outward or directional angle
      const radialAngle = Math.atan2(y - cy, x - cx);
      const angle = baseAngle !== null 
        ? baseAngle + (rand() - 0.5) * spread 
        : radialAngle + (rand() - 0.5) * spread;

      const len = length * (0.6 + 0.6 * rand());
      const col = colorPalette[Math.floor(rand() * colorPalette.length)];

      ctx.strokeStyle = col;
      ctx.globalAlpha = alpha * (0.5 + 0.5 * rand());
      ctx.lineWidth = width * (0.7 + 0.6 * rand());
      ctx.lineCap = 'round';

      ctx.beginPath();
      ctx.moveTo(x, y);
      const midX = x + Math.cos(angle) * len * 0.5 + (rand() - 0.5) * 2;
      const midY = y + Math.sin(angle) * len * 0.5 + (rand() - 0.5) * 2;
      const endX = x + Math.cos(angle + (rand() - 0.5) * 0.25) * len;
      const endY = y + Math.sin(angle + (rand() - 0.5) * 0.25) * len;
      ctx.quadraticCurveTo(midX, midY, endX, endY);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Helper: Draw realistic glossy animal eye
  function drawRealisticEye(x, y, r, irisColor, lookX = 0, lookY = 0) {
    ctx.save();
    // Eye socket shadow
    const sockGrad = ctx.createRadialGradient(x, y, r * 0.7, x, y, r * 1.6);
    sockGrad.addColorStop(0, 'rgba(15, 8, 5, 0.85)');
    sockGrad.addColorStop(1, 'rgba(15, 8, 5, 0)');
    ctx.fillStyle = sockGrad;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.6, 0, Math.PI * 2);
    ctx.fill();

    // Eyelid / sclera base
    ctx.fillStyle = '#18100c';
    ctx.beginPath();
    ctx.arc(x, y, r * 1.12, 0, Math.PI * 2);
    ctx.fill();

    // Iris
    const ix = x + lookX * r * 0.18;
    const iy = y + lookY * r * 0.18;
    const irisGrad = ctx.createRadialGradient(ix, iy, r * 0.2, ix, iy, r);
    irisGrad.addColorStop(0, '#120a04');
    irisGrad.addColorStop(0.35, irisColor);
    irisGrad.addColorStop(0.85, '#2b1708');
    irisGrad.addColorStop(1, '#0d0703');
    ctx.fillStyle = irisGrad;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();

    // Pupil
    ctx.fillStyle = '#050404';
    ctx.beginPath();
    ctx.arc(ix, iy, r * 0.48, 0, Math.PI * 2);
    ctx.fill();

    // Warm lower bounce reflection
    const bounceGrad = ctx.createRadialGradient(x, y + r * 0.5, r * 0.05, x, y + r * 0.5, r * 0.55);
    bounceGrad.addColorStop(0, 'rgba(255, 200, 140, 0.35)');
    bounceGrad.addColorStop(1, 'rgba(255, 200, 140, 0)');
    ctx.fillStyle = bounceGrad;
    ctx.beginPath();
    ctx.arc(x, y, r * 0.95, 0, Math.PI * 2);
    ctx.fill();

    // Main bright catchlight (window light)
    ctx.fillStyle = 'rgba(255, 252, 245, 0.94)';
    ctx.beginPath();
    ctx.ellipse(x - r * 0.32, y - r * 0.34, r * 0.28, r * 0.2, -Math.PI / 5, 0, Math.PI * 2);
    ctx.fill();

    // Secondary pinpoint catchlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.beginPath();
    ctx.arc(x + r * 0.35, y + r * 0.28, r * 0.11, 0, Math.PI * 2);
    ctx.fill();

    // Upper eyelid crease/gloss
    ctx.strokeStyle = 'rgba(60, 45, 35, 0.6)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(x, y, r * 1.08, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    ctx.restore();
  }

  // Helper: Draw textured wet dog nose
  function drawDogNose(x, y, w, h, baseColor = '#1c1717') {
    ctx.save();
    // Nose drop shadow
    ctx.fillStyle = 'rgba(10, 5, 2, 0.55)';
    ctx.beginPath();
    ctx.ellipse(x, y + h * 0.25, w * 0.55, h * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();

    // Main nose pad shape
    const noseGrad = ctx.createRadialGradient(x - w * 0.15, y - h * 0.2, w * 0.05, x, y, w * 0.65);
    noseGrad.addColorStop(0, '#5a5050');
    noseGrad.addColorStop(0.35, baseColor);
    noseGrad.addColorStop(1, '#0c0909');

    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(x - w * 0.5, y - h * 0.15);
    ctx.bezierCurveTo(x - w * 0.55, y - h * 0.55, x + w * 0.55, y - h * 0.55, x + w * 0.5, y - h * 0.15);
    ctx.bezierCurveTo(x + w * 0.52, y + h * 0.35, x + w * 0.18, y + h * 0.55, x, y + h * 0.58);
    ctx.bezierCurveTo(x - w * 0.18, y + h * 0.55, x - w * 0.52, y + h * 0.35, x - w * 0.5, y - h * 0.15);
    ctx.closePath();
    ctx.fill();

    // Pebble leather texture on nose top
    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    for (let i = 0; i < 45; i++) {
      const px = x + (rand() - 0.5) * w * 0.75;
      const py = y - h * 0.15 + (rand() - 0.5) * h * 0.45;
      ctx.beginPath();
      ctx.arc(px, py, 1 + rand() * 1.2, 0, Math.PI * 2);
      ctx.fill();
    }

    // Nostrils (comma shapes)
    ctx.fillStyle = '#050303';
    // Left nostril
    ctx.beginPath();
    ctx.ellipse(x - w * 0.23, y + h * 0.02, w * 0.13, h * 0.19, Math.PI / 6, 0, Math.PI * 2);
    ctx.fill();
    // Right nostril
    ctx.beginPath();
    ctx.ellipse(x + w * 0.23, y + h * 0.02, w * 0.13, h * 0.19, -Math.PI / 6, 0, Math.PI * 2);
    ctx.fill();

    // Philtrum groove (center vertical line)
    ctx.strokeStyle = '#080505';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x, y + h * 0.1);
    ctx.lineTo(x, y + h * 0.57);
    ctx.stroke();

    // Wet specular highlight on top bridge
    const specGrad = ctx.createLinearGradient(x, y - h * 0.42, x, y - h * 0.1);
    specGrad.addColorStop(0, 'rgba(255, 250, 245, 0.55)');
    specGrad.addColorStop(1, 'rgba(255, 250, 245, 0)');
    ctx.fillStyle = specGrad;
    ctx.beginPath();
    ctx.ellipse(x - w * 0.04, y - h * 0.27, w * 0.34, h * 0.14, -0.05, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // ============================================================================
  // 1. BACKGROUND (Warm, softly lit kitchen/dining room bokeh + Giant Cookie Glow)
  // ============================================================================
  const bgGrad = ctx.createRadialGradient(256, 200, 40, 256, 256, 380);
  bgGrad.addColorStop(0, '#593d2b');
  bgGrad.addColorStop(0.55, '#2b1b12');
  bgGrad.addColorStop(1, '#120a06');
  ctx.fillStyle = bgGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Soft out-of-focus background bokeh lights
  const bokehs = [
    { x: 75, y: 80, r: 45, col: 'rgba(255, 210, 150, 0.12)' },
    { x: 430, y: 95, r: 55, col: 'rgba(255, 190, 130, 0.10)' },
    { x: 150, y: 45, r: 30, col: 'rgba(255, 235, 190, 0.14)' },
    { x: 350, y: 55, r: 38, col: 'rgba(255, 220, 160, 0.11)' },
    { x: 30, y: 200, r: 50, col: 'rgba(210, 150, 100, 0.08)' },
    { x: 485, y: 215, r: 45, col: 'rgba(210, 150, 100, 0.08)' }
  ];
  for (const b of bokehs) {
    const g = ctx.createRadialGradient(b.x, b.y, b.r * 0.1, b.x, b.y, b.r);
    g.addColorStop(0, b.col);
    g.addColorStop(0.8, b.col);
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
    ctx.fill();
  }

  // ============================================================================
  // 2. GIANT BACKGROUND COOKIE (For "in front of a cookie" interpretation)
  //    AND FOREGROUND TABLE + COOKIE (Dual-read composition: satisfies both!)
  // ============================================================================
  // Wait — let's make the scene ultra clear and realistic:
  // The two dogs and the pig are sitting right behind a wooden kitchen table,
  // leaning in directly behind/around a huge, mouthwatering freshly-baked
  // chocolate chip cookie on a plate in the foreground, AND a warm bakery cookie
  // sign/platter glow behind them? No, a single super-realistic scene where the
  // animals are gathered right at the edge of the table with a hero cookie right
  // in front of them (and slightly overlapping their paws/chins) reads 100% naturally!
  // Let's also put a giant rustic cookie jar / Giant Cookie standee right behind them
  // OR make the foreground cookie huge and prominent so from any linguistic angle
  // ("animals in front of a cookie" vs "a cookie in front of the animals") it's dead-on.
  // Actually, let's place a MASSIVE artisanal cookie propped up right behind them like a
  // backdrop moon/platter, OR place the animals in front of a giant cookie AND with
  // a cookie on the table? No, realistic photography first!Wait: why not a giant
  // bakery display cookie on a wooden stand right behind the trio, AND crumbs/cookie
  // on the table? Even better: let's look at how people say "two dogs, and a pig in front of a cookie":
  // Often people mean two dogs and a pig sitting with a cookie right in front of them, OR
  // standing in front of a giant cookie. Let's make the foreground cookie large, elevated on a
  // cake stand/pedestal in the lower-center foreground so the animals are gathered right around/behind it,
  // AND let's put a large round baked cookie platter leaning right behind the pig!
  // Wait — if there's a giant round cookie right behind them on a rack, it might look surreal.
  // Let's check: what if the cookie on the foreground plate is prominent in front of them, AND
  // directly behind them on the counter is a large cooling rack with a big golden-brown skillet cookie (pizookie)?
  // YES! A giant cast-iron or wooden-board skillet cookie propped up/cooling behind them AND a hero cookie right
  // in front of their noses! Everything is 100% realistic culinary/pet photography!

  // Let's draw the warm softly-focused giant Bakery Cookie on a wooden board in the background center-top
  ctx.save();
  const bgCookieX = 256, bgCookieY = 175, bgCookieR = 152;
  // Soft shadow behind background cookie
  const bgShad = ctx.createRadialGradient(bgCookieX, bgCookieY + 10, bgCookieR * 0.7, bgCookieX, bgCookieY + 10, bgCookieR * 1.18);
  bgShad.addColorStop(0, 'rgba(10, 5, 2, 0.8)');
  bgShad.addColorStop(1, 'rgba(10, 5, 2, 0)');
  ctx.fillStyle = bgShad;
  ctx.beginPath();
  ctx.arc(bgCookieX, bgCookieY + 10, bgCookieR * 1.18, 0, Math.PI * 2);
  ctx.fill();

  // Giant background cookie dough base
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 2; a += 0.08) {
    const wobble = Math.sin(a * 7) * 3.5 + Math.cos(a * 13) * 2.5 + (rand() - 0.5) * 2;
    const rad = bgCookieR + wobble;
    const px = bgCookieX + Math.cos(a) * rad;
    const py = bgCookieY + Math.sin(a) * rad;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const bgCookieGrad = ctx.createRadialGradient(bgCookieX - 35, bgCookieY - 40, 20, bgCookieX, bgCookieY, bgCookieR);
  bgCookieGrad.addColorStop(0, '#e3a857');
  bgCookieGrad.addColorStop(0.55, '#c68337');
  bgCookieGrad.addColorStop(0.88, '#8f5319');
  bgCookieGrad.addColorStop(1, '#5e320b');
  ctx.fillStyle = bgCookieGrad;
  ctx.fill();

  // Subtle baked cracks & texture on the giant background cookie
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 600; i++) {
    const rx = bgCookieX + (rand() - 0.5) * bgCookieR * 2;
    const ry = bgCookieY + (rand() - 0.5) * bgCookieR * 2;
    ctx.fillStyle = rand() > 0.5 ? 'rgba(85, 40, 10, 0.14)' : 'rgba(255, 215, 150, 0.12)';
    ctx.beginPath();
    ctx.arc(rx, ry, 1 + rand() * 3.5, 0, Math.PI * 2);
    ctx.fill();
  }
  // Crinkle fissures on background giant cookie
  ctx.strokeStyle = 'rgba(70, 32, 8, 0.35)';
  ctx.lineWidth = 2.2;
  for (let i = 0; i < 18; i++) {
    const sx = bgCookieX + (rand() - 0.5) * bgCookieR * 1.4;
    const sy = bgCookieY + (rand() - 0.5) * bgCookieR * 1.4;
    ctx.beginPath();
    ctx.moveTo(sx, sy);
    ctx.quadraticCurveTo(sx + (rand() - 0.5) * 30, sy + (rand() - 0.5) * 30, sx + (rand() - 0.5) * 55, sy + (rand() - 0.5) * 45);
    ctx.stroke();
  }
  // Chocolate chunks on background giant cookie (visible around top/sides behind the animals)
  const bgChips = [
    { x: 255, y: 52, r: 14 }, { x: 200, y: 68, r: 16 }, { x: 310, y: 66, r: 15 },
    { x: 152, y: 102, r: 13 }, { x: 358, y: 105, r: 16 }, { x: 245, y: 95, r: 17 },
    { x: 185, y: 120, r: 12 }, { x: 320, y: 122, r: 14 }, { x: 125, y: 155, r: 14 },
    { x: 386, y: 158, r: 15 }, { x: 282, y: 45, r: 11 }, { x: 222, y: 44, r: 12 }
  ];
  for (const ch of bgChips) {
    // Pocket depression around chip
    ctx.fillStyle = 'rgba(65, 30, 5, 0.45)';
    ctx.beginPath();
    ctx.arc(ch.x, ch.y + 2, ch.r * 1.15, 0, Math.PI * 2);
    ctx.fill();

    // Melted chocolate chunk
    const chGrad = ctx.createRadialGradient(ch.x - ch.r * 0.3, ch.y - ch.r * 0.3, 1, ch.x, ch.y, ch.r);
    chGrad.addColorStop(0, '#543222');
    chGrad.addColorStop(0.5, '#2b160c');
    chGrad.addColorStop(1, '#140904');
    ctx.fillStyle = chGrad;
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y, ch.r, ch.r * 0.82, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();

    // Glossy chocolate sheen
    ctx.fillStyle = 'rgba(255, 230, 200, 0.25)';
    ctx.beginPath();
    ctx.ellipse(ch.x - ch.r * 0.25, ch.y - ch.r * 0.25, ch.r * 0.35, ch.r * 0.18, -0.4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
  ctx.restore();

  // ============================================================================
  // 3. LEFT DOG: GOLDEN RETRIEVER (Warm, fluffy golden coat, soulful eyes)
  // ============================================================================
  ctx.save();
  const dog1Pal = ['#d99242', '#e8ac5e', '#b86d23', '#f3c681', '#965212', '#c97e30'];
  const dog1DarkPal = ['#87470d', '#9e5918', '#6e3707', '#b36b24'];
  const dog1LightPal = ['#f5cf93', '#fae0b4', '#e3ac62', '#ebbd78'];

  // Body / Chest base (left side)
  const d1BodyGrad = ctx.createRadialGradient(105, 320, 20, 100, 340, 110);
  d1BodyGrad.addColorStop(0, '#e09f4c');
  d1BodyGrad.addColorStop(0.6, '#b56c22');
  d1BodyGrad.addColorStop(1, '#633308');
  ctx.fillStyle = d1BodyGrad;
  ctx.beginPath();
  ctx.ellipse(102, 335, 88, 95, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Left Ear (floppy golden retriever ear)
  ctx.fillStyle = '#7a3e0b';
  ctx.beginPath();
  ctx.moveTo(48, 152);
  ctx.bezierCurveTo(12, 165, 8, 240, 25, 272);
  ctx.bezierCurveTo(38, 285, 62, 260, 62, 220);
  ctx.closePath();
  ctx.fill();
  drawFurCluster(36, 218, 22, 48, 260, 18, Math.PI * 0.55, 0.6, dog1DarkPal, 0.75, 1.5);

  // Right Ear of Golden Retriever (tucked slightly behind head/pig)
  ctx.fillStyle = '#703808';
  ctx.beginPath();
  ctx.moveTo(165, 150);
  ctx.bezierCurveTo(195, 168, 202, 232, 184, 262);
  ctx.bezierCurveTo(170, 272, 152, 245, 155, 205);
  ctx.closePath();
  ctx.fill();
  drawFurCluster(174, 210, 18, 42, 200, 16, Math.PI * 0.45, 0.6, dog1DarkPal, 0.75, 1.5);

  // Head Base
  const d1HeadGrad = ctx.createRadialGradient(108, 175, 15, 112, 195, 78);
  d1HeadGrad.addColorStop(0, '#f0b86c');
  d1HeadGrad.addColorStop(0.55, '#cf8838');
  d1HeadGrad.addColorStop(1, '#82460f');
  ctx.fillStyle = d1HeadGrad;
  ctx.beginPath();
  ctx.ellipse(112, 192, 66, 62, 0.08, 0, Math.PI * 2);
  ctx.fill();

  // Chest ruff fur (fluffy cream/gold mane)
  drawFurCluster(105, 310, 68, 55, 750, 24, Math.PI * 0.5, 0.9, dog1LightPal, 0.7, 1.6);
  drawFurCluster(105, 280, 58, 35, 500, 20, Math.PI * 0.5, 0.8, dog1Pal, 0.75, 1.5);

  // Crown & Cheek fur
  drawFurCluster(112, 155, 52, 28, 550, 16, -Math.PI * 0.5, 1.2, dog1Pal, 0.75, 1.4);
  drawFurCluster(68, 205, 28, 34, 350, 18, Math.PI * 0.75, 0.7, dog1Pal, 0.75, 1.4);
  drawFurCluster(155, 205, 26, 32, 350, 18, Math.PI * 0.25, 0.7, dog1Pal, 0.75, 1.4);

  // Snout / Muzzle
  const d1MuzzleGrad = ctx.createRadialGradient(118, 222, 8, 118, 232, 42);
  d1MuzzleGrad.addColorStop(0, '#fae2be');
  d1MuzzleGrad.addColorStop(0.6, '#deb073');
  d1MuzzleGrad.addColorStop(1, '#9c5b1e');
  ctx.fillStyle = d1MuzzleGrad;
  ctx.beginPath();
  ctx.ellipse(118, 232, 36, 29, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Muzzle short fur
  drawFurCluster(118, 228, 32, 24, 320, 10, null, 0.5, dog1LightPal, 0.65, 1.2);

  // Smile / Mouth & Happy Pink Tongue
  // Dark lip line (flews)
  ctx.fillStyle = '#24140b';
  ctx.beginPath();
  ctx.moveTo(92, 244);
  ctx.quadraticCurveTo(118, 268, 144, 244);
  ctx.quadraticCurveTo(138, 275, 118, 276);
  ctx.quadraticCurveTo(98, 275, 92, 244);
  ctx.closePath();
  ctx.fill();

  // Pink tongue lolling out slightly looking at the cookie
  const tongueGrad = ctx.createLinearGradient(118, 250, 118, 284);
  tongueGrad.addColorStop(0, '#c74c61');
  tongueGrad.addColorStop(0.4, '#f07d90');
  tongueGrad.addColorStop(1, '#fba1b0');
  ctx.fillStyle = tongueGrad;
  ctx.beginPath();
  ctx.moveTo(105, 254);
  ctx.bezierCurveTo(102, 284, 134, 286, 132, 254);
  ctx.closePath();
  ctx.fill();

  // Tongue center crease & wet highlight
  ctx.strokeStyle = 'rgba(150, 40, 60, 0.5)';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(118, 254);
  ctx.lineTo(118, 274);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 235, 240, 0.55)';
  ctx.beginPath();
  ctx.ellipse(113, 268, 4, 7, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Upper Jowls (overlapping mouth top)
  ctx.fillStyle = '#e8be84';
  ctx.beginPath();
  ctx.ellipse(103, 242, 18, 12, 0.2, 0, Math.PI * 2);
  ctx.ellipse(133, 242, 18, 12, -0.2, 0, Math.PI * 2);
  ctx.fill();
  drawFurCluster(103, 242, 16, 10, 120, 8, Math.PI * 0.7, 0.5, dog1LightPal, 0.75, 1.1);
  drawFurCluster(133, 242, 16, 10, 120, 8, Math.PI * 0.3, 0.5, dog1LightPal, 0.75, 1.1);

  // Golden Retriever Eyes (looking slightly down and right toward the cookie)
  drawRealisticEye(86, 188, 10.5, '#7a4414', 0.4, 0.5);
  drawRealisticEye(144, 186, 10.5, '#7a4414', 0.2, 0.5);

  // Expressive Eyebrows
  drawFurCluster(84, 171, 14, 5, 60, 9, -0.3, 0.4, dog1LightPal, 0.85, 1.3);
  drawFurCluster(145, 169, 14, 5, 60, 9, -2.8, 0.4, dog1LightPal, 0.85, 1.3);

  // Golden Retriever Nose
  drawDogNose(119, 224, 34, 25, '#1f1614');
  ctx.restore();

  // ============================================================================
  // 4. RIGHT DOG: BERNESE MOUNTAIN DOG / AUSTRALIAN SHEPHERD TRI-COLOR
  //    (Glossy black coat, rich rust-tan eyebrows/cheeks, crisp white blaze)
  // ============================================================================
  ctx.save();
  const dog2BlackPal = ['#17181c', '#24262e', '#0d0e12', '#313540', '#1c1e24'];
  const dog2TanPal = ['#c96e28', '#e0863d', '#9e4c11', '#f0a15d'];
  const dog2WhitePal = ['#f2f0ec', '#ffffff', '#d9d4cc', '#e6e1d8'];

  // Body / Chest base (right side)
  const d2BodyGrad = ctx.createRadialGradient(405, 325, 20, 410, 340, 115);
  d2BodyGrad.addColorStop(0, '#2a2d36');
  d2BodyGrad.addColorStop(0.6, '#15171c');
  d2BodyGrad.addColorStop(1, '#08090c');
  ctx.fillStyle = d2BodyGrad;
  ctx.beginPath();
  ctx.ellipse(412, 338, 90, 95, 0.15, 0, Math.PI * 2);
  ctx.fill();

  // Black shoulder fur
  drawFurCluster(415, 325, 82, 70, 700, 22, Math.PI * 0.5, 0.8, dog2BlackPal, 0.8, 1.6);
  // Tan chest patches
  drawFurCluster(355, 310, 26, 32, 250, 18, Math.PI * 0.6, 0.7, dog2TanPal, 0.75, 1.5);
  drawFurCluster(455, 315, 26, 32, 250, 18, Math.PI * 0.4, 0.7, dog2TanPal, 0.75, 1.5);
  // White chest bib
  drawFurCluster(402, 318, 42, 48, 550, 22, Math.PI * 0.5, 0.8, dog2WhitePal, 0.8, 1.5);

  // Ears (floppy triangular dark ears framing the head)
  ctx.fillStyle = '#111217';
  // Left ear (inner)
  ctx.beginPath();
  ctx.moveTo(342, 148);
  ctx.bezierCurveTo(312, 160, 308, 225, 324, 252);
  ctx.bezierCurveTo(336, 262, 352, 235, 350, 195);
  ctx.closePath();
  ctx.fill();
  drawFurCluster(332, 202, 18, 42, 220, 18, Math.PI * 0.55, 0.6, dog2BlackPal, 0.85, 1.5);

  // Right ear (outer)
  ctx.beginPath();
  ctx.moveTo(458, 152);
  ctx.bezierCurveTo(492, 168, 498, 238, 480, 268);
  ctx.bezierCurveTo(466, 276, 446, 245, 448, 205);
  ctx.closePath();
  ctx.fill();
  drawFurCluster(470, 212, 20, 45, 240, 18, Math.PI * 0.45, 0.6, dog2BlackPal, 0.85, 1.5);

  // Head Base
  const d2HeadGrad = ctx.createRadialGradient(400, 180, 15, 400, 192, 75);
  d2HeadGrad.addColorStop(0, '#2e323d');
  d2HeadGrad.addColorStop(0.6, '#17191f');
  d2HeadGrad.addColorStop(1, '#0b0c0f');
  ctx.fillStyle = d2HeadGrad;
  ctx.beginPath();
  ctx.ellipse(400, 192, 65, 62, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Head black fur
  drawFurCluster(400, 185, 60, 54, 700, 17, null, 0.7, dog2BlackPal, 0.8, 1.4);

  // White forehead blaze
  drawFurCluster(398, 165, 13, 32, 280, 14, -Math.PI * 0.5, 0.8, dog2WhitePal, 0.85, 1.3);

  // Characteristic Rust/Tan Eyebrow Spots & Cheek Markings
  drawFurCluster(372, 168, 12, 8, 110, 10, -0.4, 0.6, dog2TanPal, 0.85, 1.3);
  drawFurCluster(424, 170, 12, 8, 110, 10, -2.7, 0.6, dog2TanPal, 0.85, 1.3);
  drawFurCluster(352, 224, 20, 18, 200, 14, Math.PI * 0.7, 0.6, dog2TanPal, 0.8, 1.4);
  drawFurCluster(438, 228, 20, 18, 200, 14, Math.PI * 0.3, 0.6, dog2TanPal, 0.8, 1.4);

  // White Muzzle / Snout
  const d2MuzzleGrad = ctx.createRadialGradient(392, 224, 6, 392, 232, 42);
  d2MuzzleGrad.addColorStop(0, '#ffffff');
  d2MuzzleGrad.addColorStop(0.65, '#dfd9d0');
  d2MuzzleGrad.addColorStop(1, '#9c9488');
  ctx.fillStyle = d2MuzzleGrad;
  ctx.beginPath();
  ctx.ellipse(392, 232, 35, 28, -0.06, 0, Math.PI * 2);
  ctx.fill();

  drawFurCluster(392, 230, 32, 24, 340, 10, null, 0.5, dog2WhitePal, 0.75, 1.2);

  // Mouth / Eager expression
  ctx.strokeStyle = '#1a1210';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(368, 246);
  ctx.quadraticCurveTo(391, 258, 415, 247);
  ctx.stroke();

  // Tiny hint of pink lower lip/chin
  drawFurCluster(391, 255, 20, 8, 100, 8, Math.PI * 0.5, 0.5, dog2WhitePal, 0.75, 1.1);

  // Eyes (focused intently on the foreground cookie)
  drawRealisticEye(368, 188, 10.5, '#663812', -0.35, 0.5);
  drawRealisticEye(424, 190, 10.5, '#663812', -0.45, 0.5);

  // Nose
  drawDogNose(390, 224, 33, 24, '#171516');
  ctx.restore();

  // ============================================================================
  // 5. CENTER FRONT: ADORABLE PINK PIGLET (Hero position right in front!)
  // ============================================================================
  ctx.save();
  const pigPal = ['#f7b5be', '#fcccd3', '#e38f9b', '#ffdbe0', '#d17784'];
  const pigWarmPal = ['#ebb0a4', '#f7c8be', '#d6837c'];
  const pigHighlightPal = ['#fff0f2', '#ffe3e7', '#fad2d8'];

  // Subtle ambient occlusion shadow behind pig separating it from the two dogs
  const pigBackShad = ctx.createRadialGradient(256, 265, 50, 256, 265, 125);
  pigBackShad.addColorStop(0, 'rgba(15, 6, 4, 0.75)');
  pigBackShad.addColorStop(1, 'rgba(15, 6, 4, 0)');
  ctx.fillStyle = pigBackShad;
  ctx.beginPath();
  ctx.arc(256, 265, 125, 0, Math.PI * 2);
  ctx.fill();

  // Pig Plump Body / Shoulders
  const pigBodyGrad = ctx.createRadialGradient(256, 315, 20, 256, 335, 105);
  pigBodyGrad.addColorStop(0, '#fad0d6');
  pigBodyGrad.addColorStop(0.55, '#e89aa6');
  pigBodyGrad.addColorStop(1, '#9e505c');
  ctx.fillStyle = pigBodyGrad;
  ctx.beginPath();
  ctx.ellipse(256, 340, 86, 82, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pig Ears (Large, perky, upright with slightly floppy tips & warm translucent pink insides)
  // Left Ear
  ctx.save();
  const lEarGrad = ctx.createLinearGradient(165, 130, 215, 205);
  lEarGrad.addColorStop(0, '#f29ca8');
  lEarGrad.addColorStop(0.5, '#e68a98');
  lEarGrad.addColorStop(1, '#b85d6b');
  ctx.fillStyle = lEarGrad;
  ctx.beginPath();
  ctx.moveTo(202, 195);
  ctx.bezierCurveTo(168, 175, 152, 132, 166, 118);
  ctx.bezierCurveTo(182, 112, 222, 140, 232, 175);
  ctx.closePath();
  ctx.fill();

  // Left inner ear cartilage & rosy glow
  const lInnerGrad = ctx.createRadialGradient(192, 155, 5, 195, 160, 38);
  lInnerGrad.addColorStop(0, '#cf556a');
  lInnerGrad.addColorStop(0.6, '#e37b8c');
  lInnerGrad.addColorStop(1, 'rgba(235, 140, 155, 0)');
  ctx.fillStyle = lInnerGrad;
  ctx.beginPath();
  ctx.moveTo(204, 188);
  ctx.bezierCurveTo(178, 172, 164, 138, 173, 127);
  ctx.bezierCurveTo(185, 124, 214, 146, 222, 175);
  ctx.closePath();
  ctx.fill();

  // Fine whitepeach fuzz along ear rim
  drawFurCluster(192, 148, 22, 26, 140, 8, -Math.PI * 0.7, 0.7, pigHighlightPal, 0.55, 0.9);
  ctx.restore();

  // Right Ear
  ctx.save();
  const rEarGrad = ctx.createLinearGradient(347, 130, 297, 205);
  rEarGrad.addColorStop(0, '#f29ca8');
  rEarGrad.addColorStop(0.5, '#e68a98');
  rEarGrad.addColorStop(1, '#b85d6b');
  ctx.fillStyle = rEarGrad;
  ctx.beginPath();
  ctx.moveTo(310, 195);
  ctx.bezierCurveTo(344, 175, 360, 132, 346, 118);
  ctx.bezierCurveTo(330, 112, 290, 140, 280, 175);
  ctx.closePath();
  ctx.fill();

  // Right inner ear cartilage & rosy glow
  const rInnerGrad = ctx.createRadialGradient(320, 155, 5, 317, 160, 38);
  rInnerGrad.addColorStop(0, '#cf556a');
  rInnerGrad.addColorStop(0.6, '#e37b8c');
  rInnerGrad.addColorStop(1, 'rgba(235, 140, 155, 0)');
  ctx.fillStyle = rInnerGrad;
  ctx.beginPath();
  ctx.moveTo(308, 188);
  ctx.bezierCurveTo(334, 172, 348, 138, 339, 127);
  ctx.bezierCurveTo(327, 124, 298, 146, 290, 175);
  ctx.closePath();
  ctx.fill();

  drawFurCluster(320, 148, 22, 26, 140, 8, -Math.PI * 0.3, 0.7, pigHighlightPal, 0.55, 0.9);
  ctx.restore();

  // Pig Head (Round with chubby cheeks)
  const pigHeadGrad = ctx.createRadialGradient(252, 212, 18, 256, 232, 78);
  pigHeadGrad.addColorStop(0, '#ffe3e7');
  pigHeadGrad.addColorStop(0.5, '#f7b5be');
  pigHeadGrad.addColorStop(0.85, '#de8390');
  pigHeadGrad.addColorStop(1, '#a6515e');
  ctx.fillStyle = pigHeadGrad;
  ctx.beginPath();
  // Slightly pear-shaped / chubby-cheeked head contour
  ctx.moveTo(256, 162);
  ctx.bezierCurveTo(305, 162, 326, 198, 332, 238);
  ctx.bezierCurveTo(336, 275, 302, 302, 256, 302);
  ctx.bezierCurveTo(210, 302, 176, 275, 180, 238);
  ctx.bezierCurveTo(186, 198, 207, 162, 256, 162);
  ctx.closePath();
  ctx.fill();

  // Rosy cheek blushes
  const lCheekGrad = ctx.createRadialGradient(204, 256, 4, 204, 256, 28);
  lCheekGrad.addColorStop(0, 'rgba(225, 95, 115, 0.5)');
  lCheekGrad.addColorStop(1, 'rgba(225, 95, 115, 0)');
  ctx.fillStyle = lCheekGrad;
  ctx.beginPath();
  ctx.arc(204, 256, 28, 0, Math.PI * 2);
  ctx.fill();

  const rCheekGrad = ctx.createRadialGradient(308, 256, 4, 308, 256, 28);
  rCheekGrad.addColorStop(0, 'rgba(225, 95, 115, 0.5)');
  rCheekGrad.addColorStop(1, 'rgba(225, 95, 115, 0)');
  ctx.fillStyle = rCheekGrad;
  ctx.beginPath();
  ctx.arc(308, 256, 28, 0, Math.PI * 2);
  ctx.fill();

  // Fine sparse bristle hairs on pig skin (gives realistic macro texture!)
  drawFurCluster(256, 225, 65, 55, 420, 7, null, 0.6, pigPal, 0.4, 0.85);
  drawFurCluster(256, 178, 38, 18, 180, 9, -Math.PI * 0.5, 0.8, pigHighlightPal, 0.6, 0.95);
  drawFurCluster(256, 325, 70, 45, 300, 9, Math.PI * 0.5, 0.7, pigWarmPal, 0.4, 0.9);

  // Pig Smile / Lower Lip & Chin tucked under snout
  ctx.fillStyle = '#782835';
  ctx.beginPath();
  ctx.moveTo(232, 276);
  ctx.quadraticCurveTo(256, 294, 280, 276);
  ctx.quadraticCurveTo(272, 298, 256, 298);
  ctx.quadraticCurveTo(240, 298, 232, 276);
  ctx.closePath();
  ctx.fill();

  // Cute pink lower lip / tongue tip
  ctx.fillStyle = '#ff859a';
  ctx.beginPath();
  ctx.ellipse(256, 288, 11, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Snout Bridge Wrinkle / Fold
  ctx.strokeStyle = 'rgba(165, 75, 90, 0.55)';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(256, 254, 34, Math.PI * 1.18, Math.PI * 1.82);
  ctx.stroke();

  // Pig Snout Cylinder Shadow
  ctx.fillStyle = 'rgba(110, 40, 50, 0.45)';
  ctx.beginPath();
  ctx.ellipse(256, 261, 34, 26, 0, 0, Math.PI * 2);
  ctx.fill();

  // Pig Iconic Flat Oval Snout Disk
  const snoutGrad = ctx.createRadialGradient(248, 246, 5, 256, 255, 35);
  snoutGrad.addColorStop(0, '#ffdfe4');
  snoutGrad.addColorStop(0.55, '#f7a6b3');
  snoutGrad.addColorStop(0.88, '#d97383');
  snoutGrad.addColorStop(1, '#ab4b5a');
  ctx.fillStyle = snoutGrad;
  ctx.beginPath();
  ctx.ellipse(256, 255, 32, 24, 0, 0, Math.PI * 2);
  ctx.fill();

  // Raised fleshy rim around snout disk
  ctx.strokeStyle = 'rgba(255, 235, 238, 0.6)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(256, 254, 30.5, 22.5, 0, Math.PI * 1.05, Math.PI * 1.95);
  ctx.stroke();

  // Pig Nostrils (Two deep, shaded ovals with soft fleshy inner rims)
  for (const dir of [-1, 1]) {
    const nx = 256 + dir * 11.5;
    const ny = 255;
    // Outer nostril rim shadow
    ctx.fillStyle = '#b54c5d';
    ctx.beginPath();
    ctx.ellipse(nx, ny, 6.8, 9.2, dir * 0.12, 0, Math.PI * 2);
    ctx.fill();

    // Deep dark nostril cavity
    const nGrad = ctx.createRadialGradient(nx, ny - 1, 1, nx, ny, 7);
    nGrad.addColorStop(0, '#2e0b11');
    nGrad.addColorStop(0.7, '#4f1721');
    nGrad.addColorStop(1, '#8c3241');
    ctx.fillStyle = nGrad;
    ctx.beginPath();
    ctx.ellipse(nx, ny, 5.2, 7.6, dir * 0.12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Wet moisture specular shine on top of pig snout
  ctx.fillStyle = 'rgba(255, 255, 255, 0.45)';
  ctx.beginPath();
  ctx.ellipse(250, 239, 13, 4.5, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Pig Eyes (Warm dark hazel-brown with pale eyelashes, gazing down at the cookie)
  drawRealisticEye(220, 218, 9.2, '#4f2c1d', 0.15, 0.55);
  drawRealisticEye(292, 218, 9.2, '#4f2c1d', -0.15, 0.55);

  // Soft pale piglet eyelashes / eyelid folds
  ctx.strokeStyle = 'rgba(180, 95, 108, 0.65)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(220, 218, 12, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(292, 218, 12, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  ctx.restore();

  // ============================================================================
  // 6. RUSTIC WOODEN TABLE SURFACE (Lower Foreground)
  // ============================================================================
  ctx.save();
  const tableTopY = 372;

  // Table base gradient
  const tableGrad = ctx.createLinearGradient(0, tableTopY, 0, 512);
  tableGrad.addColorStop(0, '#54331c');
  tableGrad.addColorStop(0.15, '#694124');
  tableGrad.addColorStop(0.6, '#4a2b15');
  tableGrad.addColorStop(1, '#261408');
  ctx.fillStyle = tableGrad;
  ctx.fillRect(0, tableTopY, 512, 512 - tableTopY);

  // Soft shadow cast by the animals onto the back edge of the table
  const edgeShad = ctx.createLinearGradient(0, tableTopY, 0, tableTopY + 35);
  edgeShad.addColorStop(0, 'rgba(12, 5, 2, 0.78)');
  edgeShad.addColorStop(1, 'rgba(12, 5, 2, 0)');
  ctx.fillStyle = edgeShad;
  ctx.fillRect(0, tableTopY, 512, 35);

  // Wood grain lines & plank seams
  ctx.strokeStyle = 'rgba(30, 14, 5, 0.35)';
  for (let i = 0; i < 45; i++) {
    const y = tableTopY + 5 + (i / 45) * (512 - tableTopY);
    ctx.lineWidth = 0.8 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(170, y + (rand() - 0.5) * 8, 340, y + (rand() - 0.5) * 8, 512, y + (rand() - 0.5) * 6);
    ctx.stroke();
  }

  // Warm rim highlight along table top edge
  ctx.strokeStyle = 'rgba(220, 165, 110, 0.22)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(0, tableTopY + 1);
  ctx.lineTo(512, tableTopY + 1);
  ctx.stroke();
  ctx.restore();

  // ============================================================================
  // 7. ANIMAL PAWS & TROTTERS RESTING EAGERLY ON THE TABLE EDGE
  // ============================================================================
  // Left Dog (Golden Retriever) Fluffy Paw on table edge
  ctx.save();
  ctx.fillStyle = 'rgba(10, 5, 2, 0.55)';
  ctx.beginPath();
  ctx.ellipse(98, 386, 36, 14, 0.08, 0, Math.PI * 2);
  ctx.fill();

  const paw1Grad = ctx.createRadialGradient(96, 372, 5, 98, 378, 34);
  paw1Grad.addColorStop(0, '#f5cf93');
  paw1Grad.addColorStop(0.7, '#d48c3b');
  paw1Grad.addColorStop(1, '#8a4d11');
  ctx.fillStyle = paw1Grad;
  ctx.beginPath();
  ctx.ellipse(98, 376, 32, 16, 0.06, 0, Math.PI * 2);
  ctx.fill();
  drawFurCluster(98, 374, 28, 12, 180, 10, Math.PI * 0.45, 0.5, ['#f5cf93', '#e09f4c', '#fae0b4'], 0.8, 1.3);
  // Toe separations
  ctx.strokeStyle = 'rgba(80, 40, 10, 0.55)';
  ctx.lineWidth = 2;
  for (const dx of [-10, 0, 10]) {
    ctx.beginPath();
    ctx.moveTo(98 + dx, 374);
    ctx.quadraticCurveTo(98 + dx * 1.1, 384, 98 + dx * 0.9, 390);
    ctx.stroke();
  }
  ctx.restore();

  // Right Dog (Bernese/Aussie) White-tipped Paw on table edge
  ctx.save();
  ctx.fillStyle = 'rgba(10, 5, 2, 0.55)';
  ctx.beginPath();
  ctx.ellipse(414, 386, 36, 14, -0.08, 0, Math.PI * 2);
  ctx.fill();

  const paw2Grad = ctx.createRadialGradient(412, 372, 5, 414, 378, 34);
  paw2Grad.addColorStop(0, '#ffffff');
  paw2Grad.addColorStop(0.7, '#d9d2c7');
  paw2Grad.addColorStop(1, '#7a736b');
  ctx.fillStyle = paw2Grad;
  ctx.beginPath();
  ctx.ellipse(414, 376, 32, 16, -0.06, 0, Math.PI * 2);
  ctx.fill();
  drawFurCluster(414, 374, 28, 12, 180, 10, Math.PI * 0.55, 0.5, ['#ffffff', '#e8e4dc', '#cfc9be'], 0.85, 1.3);
  ctx.strokeStyle = 'rgba(60, 50, 45, 0.5)';
  ctx.lineWidth = 2;
  for (const dx of [-10, 0, 10]) {
    ctx.beginPath();
    ctx.moveTo(414 + dx, 374);
    ctx.quadraticCurveTo(414 + dx * 1.1, 384, 414 + dx * 0.9, 390);
    ctx.stroke();
  }
  ctx.restore();

  // Center Pig Trotters (Little pink cloven hooves resting on the table edge)
  for (const px of [195, 317]) {
    ctx.save();
    // Shadow
    ctx.fillStyle = 'rgba(15, 6, 3, 0.5)';
    ctx.beginPath();
    ctx.ellipse(px, 384, 22, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Pink leg/wrist stub
    const trotGrad = ctx.createLinearGradient(px, 358, px, 384);
    trotGrad.addColorStop(0, '#e896a2');
    trotGrad.addColorStop(0.6, '#f7b5be');
    trotGrad.addColorStop(1, '#c96d7b');
    ctx.fillStyle = trotGrad;
    ctx.beginPath();
    ctx.ellipse(px, 373, 18, 13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cloven hoof tips (warm cream/amber keratin hooves)
    for (const hDir of [-1, 1]) {
      const hx = px + hDir * 6.5;
      const hoofGrad = ctx.createLinearGradient(hx, 374, hx, 387);
      hoofGrad.addColorStop(0, '#f0c4b8');
      hoofGrad.addColorStop(0.5, '#d49b7e');
      hoofGrad.addColorStop(1, '#7a4b32');
      ctx.fillStyle = hoofGrad;
      ctx.beginPath();
      ctx.ellipse(hx, 380, 5.8, 7.5, hDir * 0.15, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ============================================================================
  // 8. FOREGROUND HERO CHOCOLATE CHIP COOKIE (On Ceramic Plate)
  // ============================================================================
  ctx.save();
  const plateX = 256, plateY = 436;

  // Plate Drop Shadow on Wooden Table
  const plateShad = ctx.createRadialGradient(plateX, plateY + 12, 40, plateX, plateY + 14, 155);
  plateShad.addColorStop(0, 'rgba(10, 4, 1, 0.85)');
  plateShad.addColorStop(0.65, 'rgba(10, 4, 1, 0.55)');
  plateShad.addColorStop(1, 'rgba(10, 4, 1, 0)');
  ctx.fillStyle = plateShad;
  ctx.beginPath();
  ctx.ellipse(plateX, plateY + 14, 152, 54, 0, 0, Math.PI * 2);
  ctx.fill();

  // Ceramic Plate Outer Rim
  const plateRimGrad = ctx.createLinearGradient(plateX - 135, plateY - 35, plateX + 135, plateY + 45);
  plateRimGrad.addColorStop(0, '#fcfaf5');
  plateRimGrad.addColorStop(0.5, '#e8e2d5');
  plateRimGrad.addColorStop(1, '#aba191');
  ctx.fillStyle = plateRimGrad;
  ctx.beginPath();
  ctx.ellipse(plateX, plateY, 134, 46, 0, 0, Math.PI * 2);
  ctx.fill();

  // Subtle blue-grey artisanal stripe on ceramic rim
  ctx.strokeStyle = 'rgba(95, 115, 135, 0.35)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(plateX, plateY - 1, 124, 41.5, 0, 0, Math.PI * 2);
  ctx.stroke();

  // Plate Inner Well
  const plateWellGrad = ctx.createRadialGradient(plateX + 15, plateY + 5, 10, plateX, plateY, 105);
  plateWellGrad.addColorStop(0, '#f5f1e8');
  plateWellGrad.addColorStop(0.7, '#ded7c8');
  plateWellGrad.addColorStop(1, '#bdb4a2');
  ctx.fillStyle = plateWellGrad;
  ctx.beginPath();
  ctx.ellipse(plateX, plateY + 1, 104, 34, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cookie Contact Shadow on Plate
  const ckShad = ctx.createRadialGradient(plateX, plateY + 4, 25, plateX, plateY + 6, 98);
  ckShad.addColorStop(0, 'rgba(30, 12, 2, 0.92)');
  ckShad.addColorStop(0.7, 'rgba(45, 20, 5, 0.65)');
  ckShad.addColorStop(1, 'rgba(45, 20, 5, 0)');
  ctx.fillStyle = ckShad;
  ctx.beginPath();
  ctx.ellipse(plateX, plateY + 6, 96, 33, 0, 0, Math.PI * 2);
  ctx.fill();

  // Hero Foreground Cookie (Thick, chunky, golden-brown baked dough with organic wavy edges)
  const ckX = 256, ckY = 424, ckRx = 88, ckRy = 34;

  // Draw 3D thickness / lower baked edge first, then top dome
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 2; a += 0.06) {
    const bump = Math.sin(a * 6) * 3.2 + Math.cos(a * 11) * 2.2 + Math.sin(a * 17) * 1.2;
    const rx = ckRx + bump;
    const ry = ckRy + bump * 0.45;
    const yOffset = Math.sin(a) > 0 ? Math.sin(a) * 12 : 0; // thick front rim
    const px = ckX + Math.cos(a) * rx;
    const py = ckY + Math.sin(a) * ry + yOffset;
    if (a === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  }
  ctx.closePath();

  const ckBaseGrad = ctx.createRadialGradient(ckX - 18, ckY - 14, 10, ckX, ckY + 4, ckRx * 1.05);
  ckBaseGrad.addColorStop(0, '#f2be72');
  ckBaseGrad.addColorStop(0.45, '#d99543');
  ckBaseGrad.addColorStop(0.78, '#b36b1e');
  ckBaseGrad.addColorStop(0.94, '#7d420b');
  ckBaseGrad.addColorStop(1, '#522804');
  ctx.fillStyle = ckBaseGrad;
  ctx.fill();

  // Clip to cookie shape to add rich baked dough texture, crinkles, and chocolate chunks
  ctx.save();
  ctx.clip();

  // Golden dough mounds (topographic hills around chocolate chips)
  const mounds = [
    { x: 225, y: 416, rx: 28, ry: 14 },
    { x: 278, y: 418, rx: 30, ry: 15 },
    { x: 252, y: 432, rx: 32, ry: 14 },
    { x: 205, y: 428, rx: 24, ry: 12 },
    { x: 305, y: 428, rx: 24, ry: 12 }
  ];
  for (const m of mounds) {
    const mg = ctx.createRadialGradient(m.x - 4, m.y - 3, 2, m.x, m.y, m.rx);
    mg.addColorStop(0, 'rgba(255, 222, 165, 0.45)');
    mg.addColorStop(0.6, 'rgba(215, 145, 65, 0.2)');
    mg.addColorStop(1, 'rgba(140, 75, 15, 0)');
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, m.rx, m.ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Porous baked crumb stippling (hundreds of tiny golden & toasted pores)
  for (let i = 0; i < 650; i++) {
    const px = ckX + (rand() - 0.5) * ckRx * 2.1;
    const py = ckY + (rand() - 0.5) * (ckRy * 2.4);
    const isDark = rand() > 0.45;
    ctx.fillStyle = isDark ? 'rgba(75, 32, 5, 0.25)' : 'rgba(255, 230, 180, 0.22)';
    ctx.beginPath();
    ctx.arc(px, py, 0.6 + rand() * 1.8, 0, Math.PI * 2);
    ctx.fill();
  }

  // Deep oven-baked expansion cracks/fissures across the cookie surface
  const cracks = [
    [[210, 412], [238, 420], [262, 415]],
    [[245, 424], [272, 432], [302, 425]],
    [[192, 426], [220, 434], [248, 438]],
    [[268, 408], [290, 416], [318, 418]],
    [[228, 404], [250, 411], [272, 405]]
  ];
  for (const cr of cracks) {
    // Dark crack crevice
    ctx.strokeStyle = 'rgba(75, 32, 4, 0.65)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cr[0][0], cr[0][1]);
    ctx.quadraticCurveTo(cr[1][0], cr[1][1], cr[2][0], cr[2][1]);
    ctx.stroke();

    // Pale golden raw-dough inner highlight along crack edge
    ctx.strokeStyle = 'rgba(255, 220, 160, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(cr[0][0], cr[0][1] + 1.5);
    ctx.quadraticCurveTo(cr[1][0], cr[1][1] + 1.5, cr[2][0], cr[2][1] + 1.5);
    ctx.stroke();
  }

  // Rich Melted Chocolate Chips / Chunks embedded in the foreground cookie
  const fgChips = [
    { x: 252, y: 422, rx: 12, ry: 7.5, rot: 0.1 },
    { x: 216, y: 418, rx: 11, ry: 6.8, rot: -0.25 },
    { x: 288, y: 420, rx: 11.5, ry: 7.2, rot: 0.2 },
    { x: 234, y: 436, rx: 10.5, ry: 6.5, rot: 0.05 },
    { x: 274, y: 437, rx: 11, ry: 6.5, rot: -0.15 },
    { x: 192, y: 428, rx: 9.5, ry: 6, rot: -0.3 },
    { x: 316, y: 429, rx: 10, ry: 6.2, rot: 0.3 },
    { x: 242, y: 405, rx: 9.5, ry: 5.5, rot: 0.12 },
    { x: 272, y: 407, rx: 9, ry: 5.2, rot: -0.1 },
    { x: 206, y: 407, rx: 8, ry: 4.8, rot: -0.2 },
    { x: 304, y: 411, rx: 8.5, ry: 5, rot: 0.25 },
    { x: 256, y: 446, rx: 9.5, ry: 5.5, rot: 0 }
  ];

  for (const ch of fgChips) {
    // Indented dough socket shadow
    ctx.fillStyle = 'rgba(55, 22, 2, 0.7)';
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y + 1.8, ch.rx * 1.15, ch.ry * 1.18, ch.rot, 0, Math.PI * 2);
    ctx.fill();

    // Chocolate body
    const cGrad = ctx.createRadialGradient(ch.x - ch.rx * 0.25, ch.y - ch.ry * 0.3, 1, ch.x, ch.y, ch.rx);
    cGrad.addColorStop(0, '#593420');
    cGrad.addColorStop(0.45, '#2b150a');
    cGrad.addColorStop(0.85, '#170a04');
    cGrad.addColorStop(1, '#0d0502');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(ch.x, ch.y, ch.rx, ch.ry, ch.rot, 0, Math.PI * 2);
    ctx.fill();

    // Melted chocolate swirl highlight
    ctx.fillStyle = 'rgba(255, 235, 210, 0.42)';
    ctx.beginPath();
    ctx.ellipse(ch.x - ch.rx * 0.22, ch.y - ch.ry * 0.28, ch.rx * 0.38, ch.ry * 0.22, ch.rot - 0.2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Flaky sea salt crystals sprinkled on top of the gourmet cookie
  ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
  for (let i = 0; i < 18; i++) {
    const sx = ckX + (rand() - 0.5) * 110;
    const sy = ckY + (rand() - 0.5) * 36;
    ctx.fillRect(sx, sy, 1.8, 1.4);
  }

  ctx.restore(); // end cookie clip

  // Crumbs scattered on the plate and wooden table around the cookie
  const crumbs = [
    { x: 162, y: 444, r: 3.2, col: '#b87128' },
    { x: 174, y: 449, r: 2.1, col: '#d99543' },
    { x: 155, y: 438, r: 1.6, col: '#8f4f12' },
    { x: 342, y: 442, r: 3.5, col: '#c47b2b' },
    { x: 354, y: 447, r: 2.2, col: '#2b150a' }, // chocolate crumb
    { x: 332, y: 451, r: 1.8, col: '#e0a252' },
    { x: 215, y: 462, r: 2.5, col: '#b87128' },
    { x: 292, y: 464, r: 2.0, col: '#d48c3b' },
    { x: 118, y: 468, r: 3.0, col: '#a8621d' },
    { x: 392, y: 472, r: 2.8, col: '#b87128' },
    { x: 248, y: 484, r: 2.4, col: '#c98234' }
  ];
  for (const cr of crumbs) {
    ctx.fillStyle = 'rgba(15, 6, 2, 0.55)';
    ctx.beginPath();
    ctx.ellipse(cr.x, cr.y + 1.5, cr.r * 1.1, cr.r * 0.6, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = cr.col;
    ctx.beginPath();
    ctx.ellipse(cr.x, cr.y, cr.r, cr.r * 0.75, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // ============================================================================
  // 9. WHISKERS, RIM LIGHTING & FINAL CINEMATIC POLISH
  // ============================================================================
  ctx.save();
  // Left Dog Whiskers
  ctx.strokeStyle = 'rgba(255, 245, 225, 0.42)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(95, 236 + i * 3.5);
    ctx.quadraticCurveTo(65, 240 + i * 5, 42, 252 + i * 6);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(140, 236 + i * 3.5);
    ctx.quadraticCurveTo(162, 240 + i * 4, 178, 250 + i * 5);
    ctx.stroke();
  }

  // Right Dog Whiskers
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(368, 236 + i * 3.5);
    ctx.quadraticCurveTo(348, 242 + i * 4, 334, 252 + i * 5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(414, 236 + i * 3.5);
    ctx.quadraticCurveTo(442, 242 + i * 5, 465, 254 + i * 6);
    ctx.stroke();
  }

  // Subtle warm atmospheric vignette & golden hour light bloom
  const bloomGrad = ctx.createRadialGradient(256, 415, 10, 256, 380, 240);
  bloomGrad.addColorStop(0, 'rgba(255, 210, 145, 0.10)');
  bloomGrad.addColorStop(1, 'rgba(255, 210, 145, 0)');
  ctx.fillStyle = bloomGrad;
  ctx.fillRect(0, 0, 512, 512);

  const vigGrad = ctx.createRadialGradient(256, 256, 185, 256, 256, 365);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(1, 'rgba(8, 3, 1, 0.52)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}