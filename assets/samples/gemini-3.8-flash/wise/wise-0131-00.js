async function render(stage) {
  const width = 512;
  const height = 512;
  
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.borderRadius = '4px';
  canvas.style.boxShadow = '0 10px 30px rgba(0,0,0,0.3)';
  stage.appendChild(canvas);
  
  const ctx = canvas.getContext('2d');
  
  // PRNG for consistent beautiful procedural generation
  let seed = 42891;
  function random() {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  }
  function randRange(min, max) {
    return min + random() * (max - min);
  }

  // --- 1. SKY & DISTANT AEGEAN SEA ---
  // Golden hour Greek sky
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.7);
  skyGrad.addColorStop(0, '#f5e4c3');
  skyGrad.addColorStop(0.25, '#faebd0');
  skyGrad.addColorStop(0.5, '#eedbb2');
  skyGrad.addColorStop(0.75, '#e4ca9e');
  skyGrad.addColorStop(1, '#d8bc8c');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // Distant warm sun haze
  const sunX = 130, sunY = 160;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 320);
  sunGlow.addColorStop(0, 'rgba(255, 250, 220, 0.6)');
  sunGlow.addColorStop(0.3, 'rgba(255, 240, 190, 0.35)');
  sunGlow.addColorStop(0.7, 'rgba(240, 210, 160, 0.1)');
  sunGlow.addColorStop(1, 'rgba(240, 210, 160, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, width, height);

  // Distant Aegean sea strip
  const seaY = 245;
  const seaGrad = ctx.createLinearGradient(0, seaY, 0, seaY + 25);
  seaGrad.addColorStop(0, '#7599a8');
  seaGrad.addColorStop(0.5, '#5d8596');
  seaGrad.addColorStop(1, '#7a9eac');
  ctx.fillStyle = seaGrad;
  ctx.beginPath();
  ctx.moveTo(0, seaY);
  ctx.lineTo(width, seaY - 8);
  ctx.lineTo(width, seaY + 20);
  ctx.lineTo(0, seaY + 26);
  ctx.closePath();
  ctx.fill();

  // Distant hills / Greek islands
  ctx.fillStyle = 'rgba(195, 175, 150, 0.6)';
  ctx.beginPath();
  ctx.moveTo(0, seaY + 3);
  ctx.bezierCurveTo(70, seaY - 14, 140, seaY - 16, 220, seaY - 2);
  ctx.bezierCurveTo(280, seaY - 12, 380, seaY - 22, 512, seaY - 6);
  ctx.lineTo(512, seaY + 15);
  ctx.lineTo(0, seaY + 15);
  ctx.closePath();
  ctx.fill();

  // Midground olive-terraced slopes
  const hillGrad = ctx.createLinearGradient(0, seaY, 0, 380);
  hillGrad.addColorStop(0, '#9e9671');
  hillGrad.addColorStop(0.5, '#a89d6e');
  hillGrad.addColorStop(1, '#887d4e');
  ctx.fillStyle = hillGrad;
  ctx.beginPath();
  ctx.moveTo(0, seaY + 18);
  ctx.bezierCurveTo(120, seaY + 10, 260, seaY + 35, width, seaY + 12);
  ctx.lineTo(width, 380);
  ctx.lineTo(0, 380);
  ctx.closePath();
  ctx.fill();

  // Distant tiny olive groves (dots and textures)
  ctx.fillStyle = 'rgba(78, 85, 52, 0.45)';
  for (let i = 0; i < 90; i++) {
    const ox = randRange(0, width);
    const oy = randRange(seaY + 15, 300);
    ctx.beginPath();
    ctx.ellipse(ox, oy, randRange(3, 8), randRange(2, 4), randRange(-0.2, 0.2), 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 2. FOREGROUND HILL & DRY-STONE TERRACE (XEROLITHIA) ---
  // Terraced ground slope
  const groundGrad = ctx.createLinearGradient(0, 300, 0, height);
  groundGrad.addColorStop(0, '#7d744b');
  groundGrad.addColorStop(0.4, '#8a774f');
  groundGrad.addColorStop(0.8, '#6e5d3c');
  groundGrad.addColorStop(1, '#53442a');
  ctx.fillStyle = groundGrad;
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.bezierCurveTo(150, 320, 320, 345, width, 325);
  ctx.lineTo(width, height);
  ctx.lineTo(0, height);
  ctx.closePath();
  ctx.fill();

  // Ancient dry-stone wall (terrace) on the right
  function drawStone(x, y, w, h, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = `rgb(${160 + randRange(-20, 20)}, ${150 + randRange(-20, 20)}, ${130 + randRange(-20, 20)})`;
    ctx.beginPath();
    ctx.roundRect(-w/2, -h/2, w, h, [3, 4, 3, 4]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(70, 60, 45, 0.4)';
    ctx.lineWidth = 1;
    ctx.stroke();
    // Warm sun highlight on top
    ctx.fillStyle = 'rgba(255, 240, 200, 0.25)';
    ctx.fillRect(-w/2 + 1, -h/2, w - 2, 2.5);
    ctx.restore();
  }

  for (let row = 0; row < 5; row++) {
    const y = 350 + row * 16;
    for (let x = 320; x < width + 30; x += randRange(24, 38)) {
      drawStone(x, y + randRange(-2, 2), randRange(22, 34), randRange(12, 17), randRange(-0.06, 0.06));
    }
  }

  // Ancient weathered terracotta amphora shard half-buried by the tree root
  ctx.save();
  ctx.translate(145, 435);
  ctx.rotate(-0.35);
  const amphGrad = ctx.createLinearGradient(-15, -20, 15, 20);
  amphGrad.addColorStop(0, '#bf6e43');
  amphGrad.addColorStop(0.6, '#9c522d');
  amphGrad.addColorStop(1, '#663116');
  ctx.fillStyle = amphGrad;
  ctx.beginPath();
  ctx.ellipse(0, 0, 16, 26, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // Amphora neck remnant & rim
  ctx.fillStyle = '#9c522d';
  ctx.fillRect(-8, -32, 16, 12);
  ctx.strokeStyle = '#c97e55';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.ellipse(0, -32, 9, 3.5, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // --- 3. ANCIENT GNARLED OLIVE TREE TRUNK & MAIN BOUGHS ---
  // Olive trunks are iconic: muscular, fluted, hollowed-out, spiral-twisted
  const trunkBaseX = 255;
  const trunkBaseY = 460;

  // Shadow under the tree
  const shadowGrad = ctx.createRadialGradient(trunkBaseX, trunkBaseY + 15, 20, trunkBaseX, trunkBaseY + 20, 160);
  shadowGrad.addColorStop(0, 'rgba(40, 35, 20, 0.8)');
  shadowGrad.addColorStop(0.6, 'rgba(50, 45, 25, 0.4)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.beginPath();
  ctx.ellipse(trunkBaseX, trunkBaseY + 15, 170, 45, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Trunk drawing with twisted sinews
  // Main muscular root-strands that fuse into the gnarled hollow trunk
  const strands = [
    // [startX, startY, cp1x, cp1y, cp2x, cp2y, endX, endY, widthStart, widthEnd, baseColor, isFront]
    // Deep back hollow interior
    { p: [235, 450, 240, 360, 245, 310, 240, 250], w0: 45, w1: 30, c: '#231c15', highlight: false },
    // Left massive anchor root
    { p: [180, 475, 205, 430, 215, 360, 225, 270], w0: 36, w1: 28, c: '#544634', highlight: false },
    { p: [155, 485, 185, 445, 205, 380, 215, 310], w0: 24, w1: 18, c: '#483c2c', highlight: false },
    // Center hollow cavity edge
    { p: [230, 465, 235, 390, 240, 340, 235, 260], w0: 30, w1: 22, c: '#3b3023', highlight: false },
    // Right muscular twisting pillar
    { p: [330, 470, 305, 420, 285, 350, 275, 260], w0: 42, w1: 32, c: '#695844', highlight: true },
    { p: [300, 480, 285, 430, 275, 370, 260, 280], w0: 30, w1: 22, c: '#5a4c3a', highlight: true },
    // Middle front twisted cord
    { p: [245, 475, 255, 410, 248, 330, 252, 260], w0: 28, w1: 20, c: '#72614b', highlight: true },
    // Far left root
    { p: [130, 495, 160, 465, 185, 420, 205, 370], w0: 18, w1: 14, c: '#3d3224', highlight: false },
    // Far right root gripping stone
    { p: [370, 485, 340, 455, 315, 410, 295, 360], w0: 22, w1: 16, c: '#5f503d', highlight: true },
  ];

  function drawStrand(s) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(s.p[0], s.p[1]);
    ctx.bezierCurveTo(s.p[2], s.p[3], s.p[4], s.p[5], s.p[6], s.p[7]);
    ctx.lineCap = 'round';
    ctx.strokeStyle = s.c;
    ctx.lineWidth = (s.w0 + s.w1) / 2;
    ctx.stroke();

    // Wood grain furrows
    ctx.strokeStyle = 'rgba(20, 15, 10, 0.45)';
    ctx.lineWidth = 1.8;
    for (let offset = -s.w0 * 0.35; offset <= s.w0 * 0.35; offset += 3.5) {
      ctx.beginPath();
      ctx.moveTo(s.p[0] + offset, s.p[1]);
      ctx.bezierCurveTo(
        s.p[2] + offset * 0.8 + randRange(-2, 2), s.p[3],
        s.p[4] + offset * 0.6 + randRange(-2, 2), s.p[5],
        s.p[6] + offset * 0.5, s.p[7]
      );
      ctx.stroke();
    }

    // Warm Mediterranean sun edge highlight
    if (s.highlight) {
      ctx.strokeStyle = 'rgba(235, 205, 155, 0.32)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(s.p[0] - s.w0 * 0.3, s.p[1]);
      ctx.bezierCurveTo(
        s.p[2] - s.w0 * 0.25, s.p[3],
        s.p[4] - s.w1 * 0.25, s.p[5],
        s.p[6] - s.w1 * 0.25, s.p[7]
      );
      ctx.stroke();
    }
    ctx.restore();
  }

  strands.forEach(drawStrand);

  // Hollow cavity darkness in the core of the ancient tree (symbol of great age, 1000+ years)
  ctx.save();
  ctx.fillStyle = '#1c1610';
  ctx.beginPath();
  ctx.moveTo(230, 420);
  ctx.bezierCurveTo(225, 370, 230, 320, 240, 280);
  ctx.bezierCurveTo(248, 320, 250, 380, 242, 425);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Lichen & ancient bark textures
  ctx.fillStyle = 'rgba(165, 175, 130, 0.35)'; // Pale lichen
  for (let i = 0; i < 45; i++) {
    const lx = randRange(190, 310);
    const ly = randRange(260, 460);
    ctx.beginPath();
    ctx.ellipse(lx, ly, randRange(2, 6), randRange(1.5, 4), randRange(0, Math.PI), 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 4. MAJOR BOUGHS & BRANCH NETWORK ---
  const boughs = [
    // Left low heavy sweeping bough
    { p: [225, 270, 180, 250, 130, 235, 80, 240], w: 22 },
    { p: [130, 235, 100, 210, 75, 180, 50, 170], w: 12 },
    { p: [140, 235, 120, 270, 95, 290, 70, 305], w: 10 },
    // Left-up reaching bough
    { p: [230, 260, 190, 220, 160, 170, 135, 125], w: 20 },
    { p: [160, 170, 140, 145, 115, 125, 90, 110], w: 11 },
    { p: [175, 190, 185, 150, 175, 115, 170, 85], w: 10 },
    // Center crown boughs (symbol of wisdom reaching skyward)
    { p: [245, 255, 235, 205, 230, 150, 225, 100], w: 18 },
    { p: [230, 170, 245, 135, 250, 95, 255, 65], w: 11 },
    { p: [235, 205, 265, 180, 285, 145, 300, 115], w: 13 },
    // Right massive spreading bough (peace & bounty)
    { p: [265, 260, 310, 235, 360, 210, 420, 215], w: 22 },
    { p: [350, 215, 385, 180, 425, 155, 465, 145], w: 13 },
    { p: [370, 210, 405, 235, 445, 250, 480, 270], w: 11 },
    { p: [320, 230, 335, 190, 350, 140, 365, 95], w: 14 },
    { p: [340, 170, 370, 145, 395, 115, 415, 85], w: 9 },
  ];

  function drawBough(b) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(b.p[0], b.p[1]);
    ctx.bezierCurveTo(b.p[2], b.p[3], b.p[4], b.p[5], b.p[6], b.p[7]);
    ctx.lineCap = 'round';
    
    // Wood gradient along the bough
    ctx.strokeStyle = '#534534';
    ctx.lineWidth = b.w;
    ctx.stroke();

    // Sunlit top edge of branch
    ctx.strokeStyle = 'rgba(215, 190, 145, 0.35)';
    ctx.lineWidth = b.w * 0.32;
    ctx.beginPath();
    ctx.moveTo(b.p[0] - b.w * 0.15, b.p[1] - b.w * 0.2);
    ctx.bezierCurveTo(
      b.p[2] - b.w * 0.15, b.p[3] - b.w * 0.2,
      b.p[4] - b.w * 0.15, b.p[5] - b.w * 0.2,
      b.p[6], b.p[7]
    );
    ctx.stroke();
    ctx.restore();
  }

  boughs.forEach(drawBough);

  // Fine twigs
  ctx.strokeStyle = '#433728';
  ctx.lineWidth = 2.2;
  const twigs = [];
  for (let i = 0; i < 48; i++) {
    const parent = boughs[Math.floor(randRange(0, boughs.length))];
    const t = randRange(0.4, 1.0);
    // Approximate point along bezier
    const bx = (1-t)*(1-t)*parent.p[0] + 2*(1-t)*t*parent.p[2] + t*t*parent.p[6];
    const by = (1-t)*(1-t)*parent.p[1] + 2*(1-t)*t*parent.p[3] + t*t*parent.p[7];
    const angle = randRange(-Math.PI, 0);
    const len = randRange(20, 48);
    const ex = bx + Math.cos(angle) * len;
    const ey = by + Math.sin(angle) * len * 0.8;
    twigs.push({ bx, by, ex, ey });

    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo((bx + ex)/2 + randRange(-8, 8), (by + ey)/2 + randRange(-8, 8), ex, ey);
    ctx.stroke();
  }

  // --- 5. FOLIAGE CLUSTERS & DIVERSE OLIVE LEAVES ---
  // Olive leaves (Olea europaea): narrow lanceolate, silver-white underside, deep dusty sage/olive green top.
  // We render depth by doing 3 passes:
  // 1) Dark deep shadow leaf clumps
  // 2) Midtone sage olive leaves
  // 3) Shimmering silvery-pale sunlit rim leaves & individual prominent olive sprays

  // Leaf cluster centers spread throughout canopy
  const clusterCenters = [
    { x: 70, y: 170, r: 48 }, { x: 55, y: 235, r: 42 }, { x: 80, y: 295, r: 38 },
    { x: 105, y: 120, r: 52 }, { x: 140, y: 95, r: 55 }, { x: 175, y: 80, r: 50 },
    { x: 220, y: 65, r: 52 }, { x: 260, y: 55, r: 54 }, { x: 300, y: 80, r: 50 },
    { x: 350, y: 85, r: 58 }, { x: 410, y: 80, r: 52 }, { x: 460, y: 135, r: 54 },
    { x: 450, y: 205, r: 56 }, { x: 475, y: 260, r: 44 }, { x: 390, y: 225, r: 48 },
    { x: 180, y: 165, r: 50 }, { x: 235, y: 140, r: 58 }, { x: 290, y: 145, r: 56 },
    { x: 345, y: 155, r: 55 }, { x: 135, y: 215, r: 48 }
  ];

  // Deep shadow clouds
  clusterCenters.forEach(c => {
    const cg = ctx.createRadialGradient(c.x, c.y, 5, c.x, c.y, c.r);
    cg.addColorStop(0, 'rgba(42, 54, 32, 0.7)');
    cg.addColorStop(0.7, 'rgba(52, 64, 40, 0.4)');
    cg.addColorStop(1, 'rgba(52, 64, 40, 0)');
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Function to draw realistic single lanceolate olive leaf
  function drawOliveLeaf(x, y, length, angle, isSilverUnderside) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.beginPath();
    ctx.moveTo(0, 0);
    // Slender lanceolate shape
    ctx.quadraticCurveTo(length * 0.4, -length * 0.18, length, 0);
    ctx.quadraticCurveTo(length * 0.4, length * 0.18, 0, 0);

    if (isSilverUnderside) {
      // Silvery-grey glaucous underside characteristic of olive trees
      ctx.fillStyle = `rgb(${165 + randRange(-10, 20)}, ${182 + randRange(-10, 15)}, ${160 + randRange(-10, 15)})`;
    } else {
      // Deep Mediterranean dusty sage green top
      ctx.fillStyle = `rgb(${75 + randRange(-12, 18)}, ${92 + randRange(-12, 18)}, ${48 + randRange(-8, 14)})`;
    }
    ctx.fill();

    // Central vein
    ctx.strokeStyle = isSilverUnderside ? 'rgba(235, 245, 230, 0.6)' : 'rgba(110, 130, 75, 0.5)';
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(length * 0.95, 0);
    ctx.stroke();

    ctx.restore();
  }

  // Dense, shimmering canopy of leaves (approx 1,800 leaves)
  for (let i = 0; i < 1750; i++) {
    const c = clusterCenters[Math.floor(randRange(0, clusterCenters.length))];
    const dist = Math.pow(random(), 0.7) * (c.r * 1.05);
    const a = randRange(0, Math.PI * 2);
    const lx = c.x + Math.cos(a) * dist;
    const ly = c.y + Math.sin(a) * dist * 0.85;

    const leafLen = randRange(10, 18);
    // Olive leaves often hang or point outward in small fans
    const leafAngle = randRange(-Math.PI * 0.8, Math.PI * 0.8);
    // ~35% of leaves show silvery underside as Mediterranean breeze turns them
    const isSilver = random() < 0.38;

    drawOliveLeaf(lx, ly, leafLen, leafAngle, isSilver);
  }

  // --- 6. RIPE OLIVES (BLACK/PURPLE & GREEN) HANGING IN BOUNTIFUL CLUSTERS ---
  // Agriculture & Peace: the precious olive fruit of Athena's gift
  const oliveClusters = [
    { x: 95, y: 250 }, { x: 75, y: 210 }, { x: 120, y: 270 },
    { x: 155, y: 180 }, { x: 130, y: 150 }, { x: 185, y: 125 },
    { x: 220, y: 110 }, { x: 265, y: 95 }, { x: 315, y: 120 },
    { x: 370, y: 130 }, { x: 425, y: 170 }, { x: 460, y: 230 },
    { x: 410, y: 250 }, { x: 360, y: 200 }, { x: 290, y: 180 },
    { x: 175, y: 240 }, { x: 325, y: 215 }, { x: 440, y: 275 }
  ];

  function drawOliveFruit(ox, oy, isRipe) {
    // Slender olive stem
    ctx.strokeStyle = '#5a633a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(ox, oy - 10);
    ctx.quadraticCurveTo(ox + randRange(-3, 3), oy - 5, ox, oy);
    ctx.stroke();

    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(randRange(-0.4, 0.4));

    // Olive body
    ctx.beginPath();
    ctx.ellipse(0, 4, 3.8, 5.8, 0, 0, Math.PI * 2);
    
    if (isRipe) {
      // Glossy deep purple-black Kalamata style
      const oGrad = ctx.createRadialGradient(-1.2, 2.5, 0.5, 0, 4, 5.5);
      oGrad.addColorStop(0, '#56384a');
      oGrad.addColorStop(0.4, '#2d1c28');
      oGrad.addColorStop(1, '#150d14');
      ctx.fillStyle = oGrad;
      ctx.fill();

      // Delicate specular highlight
      ctx.fillStyle = 'rgba(255, 240, 250, 0.7)';
      ctx.beginPath();
      ctx.ellipse(-1.2, 2.5, 1.1, 2.0, -0.3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Firm young green olive
      const oGrad = ctx.createRadialGradient(-1.2, 2.5, 0.5, 0, 4, 5.5);
      oGrad.addColorStop(0, '#9eb55b');
      oGrad.addColorStop(0.5, '#688035');
      oGrad.addColorStop(1, '#3b4d1c');
      ctx.fillStyle = oGrad;
      ctx.fill();

      ctx.fillStyle = 'rgba(255, 255, 230, 0.65)';
      ctx.beginPath();
      ctx.ellipse(-1.2, 2.5, 1.0, 1.8, -0.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  oliveClusters.forEach(pt => {
    const numOlives = Math.floor(randRange(2, 5));
    for (let k = 0; k < numOlives; k++) {
      const isRipe = random() < 0.7; // Mix of ripe black and late green
      drawOliveFruit(pt.x + randRange(-12, 12), pt.y + randRange(-4, 16), isRipe);
    }
  });

  // --- 7. FOREGROUND FLORA & DETAILS ---
  // Wild Greek summer herbs: dry golden grasses, wild thyme tufts, and scarlet poppies (Papaver rhoeas)
  
  // Dry grass tufts
  function drawGrassTuft(gx, gy, count, maxHeight, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.2;
    for (let i = 0; i < count; i++) {
      const bladeH = maxHeight * randRange(0.6, 1.0);
      const curve = randRange(-15, 15);
      ctx.beginPath();
      ctx.moveTo(gx + randRange(-6, 6), gy);
      ctx.quadraticCurveTo(gx + curve * 0.5, gy - bladeH * 0.6, gx + curve, gy - bladeH);
      ctx.stroke();
    }
  }

  for (let x = 10; x < width; x += 18) {
    const gy = 330 + (x / width) * 10 + randRange(0, 140);
    if (gy < height - 10) {
      drawGrassTuft(x, gy, 7, randRange(15, 32), 'rgba(205, 180, 115, 0.7)');
      if (random() < 0.4) {
        drawGrassTuft(x + 4, gy + 2, 5, randRange(12, 25), 'rgba(125, 135, 80, 0.6)');
      }
    }
  }

  // Scattered fallen olives on the earth beneath the canopy
  for (let i = 0; i < 24; i++) {
    const fx = randRange(170, 360);
    const fy = randRange(455, 500);
    drawOliveFruit(fx, fy, random() < 0.85);
  }

  // Fallen silver leaves on the soil
  for (let i = 0; i < 35; i++) {
    const lx = randRange(140, 380);
    const ly = randRange(450, 505);
    drawOliveLeaf(lx, ly, randRange(8, 14), randRange(-Math.PI, Math.PI), random() < 0.5);
  }

  // Scarlet wild poppies (Greek countryside symbol of rebirth and peace)
  const poppies = [
    { x: 90, y: 470 }, { x: 105, y: 485 }, { x: 120, y: 460 },
    { x: 380, y: 460 }, { x: 410, y: 475 }, { x: 435, y: 450 },
    { x: 450, y: 480 }, { x: 285, y: 495 }
  ];

  poppies.forEach(p => {
    // Stem
    ctx.strokeStyle = '#4e6130';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(p.x, p.y + 16);
    ctx.quadraticCurveTo(p.x - 3, p.y + 8, p.x, p.y);
    ctx.stroke();

    // Red petals
    ctx.fillStyle = '#d92b23';
    ctx.beginPath();
    ctx.arc(p.x - 3, p.y - 2, 5, 0, Math.PI * 2);
    ctx.arc(p.x + 3, p.y - 2, 5, 0, Math.PI * 2);
    ctx.arc(p.x, p.y - 5, 5, 0, Math.PI * 2);
    ctx.fill();

    // Dark poppy center
    ctx.fillStyle = '#211012';
    ctx.beginPath();
    ctx.arc(p.x, p.y - 2, 2.2, 0, Math.PI * 2);
    ctx.fill();
  });

  // --- 8. ATMOSPHERIC LIGHTING & GOD RAYS (SUN FILTRATION) ---
  // Warm crepuscular rays pouring through the crown
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  
  const rayAngles = [-0.4, -0.2, 0.05, 0.25, 0.45];
  rayAngles.forEach(ang => {
    const rayGrad = ctx.createLinearGradient(sunX, sunY, sunX + Math.cos(ang) * 450, sunY + Math.sin(ang) * 450);
    rayGrad.addColorStop(0, 'rgba(255, 235, 180, 0.25)');
    rayGrad.addColorStop(0.4, 'rgba(255, 225, 160, 0.12)');
    rayGrad.addColorStop(1, 'rgba(255, 220, 150, 0)');

    ctx.fillStyle = rayGrad;
    ctx.beginPath();
    ctx.moveTo(sunX, sunY);
    ctx.lineTo(sunX + Math.cos(ang - 0.08) * 480, sunY + Math.sin(ang - 0.08) * 480);
    ctx.lineTo(sunX + Math.cos(ang + 0.08) * 480, sunY + Math.sin(ang + 0.08) * 480);
    ctx.closePath();
    ctx.fill();
  });

  // Floating pollen / dust motes glowing warmly in the air
  ctx.fillStyle = 'rgba(255, 245, 210, 0.75)';
  for (let i = 0; i < 40; i++) {
    const px = randRange(80, 440);
    const py = randRange(70, 420);
    const pr = randRange(0.8, 2.2);
    ctx.beginPath();
    ctx.arc(px, py, pr, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Gentle classical vignette to frame the timeless tree
  const vigGrad = ctx.createRadialGradient(width/2, height/2, width * 0.38, width/2, height/2, width * 0.72);
  vigGrad.addColorStop(0, 'rgba(0,0,0,0)');
  vigGrad.addColorStop(0.8, 'rgba(35, 25, 15, 0.18)');
  vigGrad.addColorStop(1, 'rgba(20, 15, 10, 0.42)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, width, height);
}