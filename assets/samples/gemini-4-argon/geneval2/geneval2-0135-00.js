async function render(stage) {
  // Set up stage styling
  stage.style.margin = '0';
  stage.style.padding = '0';
  stage.style.overflow = 'hidden';
  stage.style.backgroundColor = '#110b08';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for reproducible textures and fur
  let seed = 423189;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. BACKGROUND (Warm, grand room with wooden floor) ---
  function drawBackground() {
    // Wall base gradient
    const wallGrad = ctx.createRadialGradient(256, 200, 50, 256, 200, 380);
    wallGrad.addColorStop(0, '#4a3c31');
    wallGrad.addColorStop(0.6, '#2a211b');
    wallGrad.addColorStop(1, '#120e0b');
    ctx.fillStyle = wallGrad;
    ctx.fillRect(0, 0, 512, 340);

    // Subtle vintage wallpaper stripes
    ctx.fillStyle = 'rgba(255, 235, 200, 0.015)';
    for (let x = 0; x < 512; x += 24) {
      ctx.fillRect(x, 0, 12, 340);
    }

    // Wainscoting / Dado rail
    ctx.fillStyle = '#1c1510';
    ctx.fillRect(0, 270, 512, 70);
    
    // Wainscoting panels
    for (let x = 16; x < 512; x += 96) {
      ctx.strokeStyle = '#110c09';
      ctx.lineWidth = 3;
      ctx.strokeRect(x, 282, 72, 46);
      ctx.strokeStyle = '#2b211a';
      ctx.lineWidth = 1;
      ctx.strokeRect(x + 2, 284, 68, 42);
    }

    // Dado rail molding
    const railGrad = ctx.createLinearGradient(0, 265, 0, 274);
    railGrad.addColorStop(0, '#3d2f24');
    railGrad.addColorStop(0.5, '#251c15');
    railGrad.addColorStop(1, '#0f0b08');
    ctx.fillStyle = railGrad;
    ctx.fillRect(0, 265, 512, 9);

    // Baseboard
    ctx.fillStyle = '#140e0a';
    ctx.fillRect(0, 330, 512, 12);
    ctx.fillStyle = '#291f18';
    ctx.fillRect(0, 330, 512, 2);

    // Floor base
    const floorGrad = ctx.createLinearGradient(0, 340, 0, 512);
    floorGrad.addColorStop(0, '#2b180e');
    floorGrad.addColorStop(0.3, '#3d2314');
    floorGrad.addColorStop(1, '#1f1008');
    ctx.fillStyle = floorGrad;
    ctx.fillRect(0, 340, 512, 172);

    // Perspective floorboards & wood grain
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 340, 512, 172);
    ctx.clip();

    // Horizontal plank lines (closer together near horizon)
    let y = 342;
    let step = 5;
    while (y < 512) {
      ctx.fillStyle = 'rgba(10, 5, 2, 0.5)';
      ctx.fillRect(0, y, 512, 1.5);
      ctx.fillStyle = 'rgba(255, 200, 150, 0.04)';
      ctx.fillRect(0, y + 1.5, 512, 1);
      y += step;
      step *= 1.18;
    }

    // Perspective joints
    ctx.strokeStyle = 'rgba(10, 5, 2, 0.6)';
    ctx.lineWidth = 1.5;
    for (let i = -6; i <= 12; i++) {
      ctx.beginPath();
      ctx.moveTo(256 + i * 45, 340);
      ctx.lineTo(256 + i * 160, 512);
      ctx.stroke();
    }

    // Floor sheen / sunlight reflection
    const sheen = ctx.createRadialGradient(256, 390, 10, 256, 420, 240);
    sheen.addColorStop(0, 'rgba(255, 210, 150, 0.14)');
    sheen.addColorStop(0.6, 'rgba(255, 190, 120, 0.04)');
    sheen.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = sheen;
    ctx.fillRect(0, 340, 512, 172);

    ctx.restore();
  }

  // --- 2. STRIPED CHAIRS (3 Neo-classical / Vintage Armchairs) ---
  function createStripePattern(color1, color2, stripeWidth) {
    const pCanvas = document.createElement('canvas');
    pCanvas.width = stripeWidth * 2;
    pCanvas.height = 64;
    const pCtx = pCanvas.getContext('2d');

    pCtx.fillStyle = color1;
    pCtx.fillRect(0, 0, stripeWidth, 64);
    pCtx.fillStyle = color2;
    pCtx.fillRect(stripeWidth, 0, stripeWidth, 64);

    // Gold/thin accent pin-stripe
    pCtx.fillStyle = 'rgba(210, 175, 100, 0.35)';
    pCtx.fillRect(stripeWidth - 1, 0, 2, 64);
    pCtx.fillRect(stripeWidth * 2 - 1, 0, 2, 64);

    // Subtle fabric weave noise
    for (let y = 0; y < 64; y += 2) {
      pCtx.fillStyle = y % 4 === 0 ? 'rgba(255,255,255,0.04)' : 'rgba(0,0,0,0.05)';
      pCtx.fillRect(0, y, stripeWidth * 2, 1);
    }

    return ctx.createPattern(pCanvas, 'repeat');
  }

  function drawChair(cx, cy, scale, angleY, stripeColor1, stripeColor2) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    const pattern = createStripePattern(stripeColor1, stripeColor2, 13);

    // Chair shadow on floor
    ctx.fillStyle = 'rgba(8, 4, 2, 0.65)';
    ctx.beginPath();
    ctx.ellipse(0, 118, 62, 15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(8, 4, 2, 0.35)';
    ctx.beginPath();
    ctx.ellipse(0, 118, 76, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Helper for carved wood parts
    function woodStyle(x1, x2) {
      const g = ctx.createLinearGradient(x1, 0, x2, 0);
      g.addColorStop(0, '#211108');
      g.addColorStop(0.35, '#59331d');
      g.addColorStop(0.6, '#734429');
      g.addColorStop(1, '#1a0d06');
      return g;
    }

    // Back Legs
    ctx.lineCap = 'round';
    [-42, 42].forEach((lx) => {
      ctx.fillStyle = '#1c0e07';
      ctx.beginPath();
      ctx.moveTo(lx - 4, 35);
      ctx.quadraticCurveTo(lx * 1.08, 75, lx * 1.12 - 3, 112);
      ctx.lineTo(lx * 1.12 + 3, 112);
      ctx.quadraticCurveTo(lx * 1.08 + 5, 75, lx + 4, 35);
      ctx.fill();
    });

    // Outer Wooden Backrest Frame
    ctx.beginPath();
    ctx.moveTo(-48, 12);
    ctx.bezierCurveTo(-55, -55, -45, -105, 0, -108);
    ctx.bezierCurveTo(45, -105, 55, -55, 48, 12);
    ctx.closePath();
    const frameGrad = ctx.createLinearGradient(-55, -100, 55, 10);
    frameGrad.addColorStop(0, '#6e4025');
    frameGrad.addColorStop(0.2, '#3d2111');
    frameGrad.addColorStop(0.5, '#663b22');
    frameGrad.addColorStop(0.8, '#2b160b');
    frameGrad.addColorStop(1, '#4d2b18');
    ctx.fillStyle = frameGrad;
    ctx.fill();

    // Gold/brass trim on top crest
    ctx.strokeStyle = '#8c6936';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Top crest carving detail
    ctx.fillStyle = '#5c351e';
    ctx.beginPath();
    ctx.ellipse(0, -109, 14, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#96713b';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Inner Upholstered Backrest
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-41, 8);
    ctx.bezierCurveTo(-47, -50, -38, -96, 0, -98);
    ctx.bezierCurveTo(38, -96, 47, -50, 41, 8);
    ctx.closePath();
    ctx.clip();

    // Shift pattern slightly based on angle
    ctx.translate(angleY * 8, 0);
    ctx.fillStyle = pattern;
    ctx.fillRect(-60, -110, 120, 130);
    ctx.translate(-angleY * 8, 0);

    // 3D Shading on backrest cushion
    const backShade = ctx.createRadialGradient(angleY * -12, -45, 10, 0, -45, 62);
    backShade.addColorStop(0, 'rgba(255, 245, 220, 0.16)');
    backShade.addColorStop(0.65, 'rgba(0, 0, 0, 0.05)');
    backShade.addColorStop(1, 'rgba(15, 5, 0, 0.65)');
    ctx.fillStyle = backShade;
    ctx.fillRect(-60, -110, 120, 130);

    // Tufting (subtle diamond indents)
    const tufts = [[-16, -65], [16, -65], [0, -42], [-18, -20], [18, -20]];
    tufts.forEach(([tx, ty]) => {
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.beginPath();
      ctx.arc(tx, ty, 2.5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.15)';
      ctx.beginPath();
      ctx.arc(tx, ty + 1.5, 2, 0, Math.PI);
      ctx.fill();
    });

    ctx.restore();

    // Inner piping cord
    ctx.strokeStyle = '#24130a';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Upholstered Armrests (Padded tops)
    [-1, 1].forEach((dir) => {
      const ax = dir * 48;
      // Wood support under arm
      ctx.strokeStyle = '#381e10';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(dir * 43, -10);
      ctx.quadraticCurveTo(dir * 56, -5, dir * 53, 18);
      ctx.quadraticCurveTo(dir * 49, 25, dir * 51, 35);
      ctx.stroke();

      // Highlight on wood arm post
      ctx.strokeStyle = '#75462b';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(dir * 43 - 1, -10);
      ctx.quadraticCurveTo(dir * 55, -5, dir * 52, 18);
      ctx.stroke();

      // Striped arm pad
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(ax + dir * 2, -6, 8, 16, dir * 0.25, 0, Math.PI * 2);
      ctx.clip();
      ctx.fillStyle = pattern;
      ctx.fillRect(ax - 20, -30, 40, 50);
      const armGrad = ctx.createLinearGradient(ax - 8, -20, ax + 8, 10);
      armGrad.addColorStop(0, 'rgba(255,255,255,0.2)');
      armGrad.addColorStop(1, 'rgba(0,0,0,0.6)');
      ctx.fillStyle = armGrad;
      ctx.fillRect(ax - 20, -30, 40, 50);
      ctx.restore();
    });

    // Seat Cushion (Striped)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-46, 6);
    ctx.lineTo(46, 6);
    ctx.quadraticCurveTo(58, 18, 54, 34);
    ctx.quadraticCurveTo(0, 42, -54, 34);
    ctx.quadraticCurveTo(-58, 18, -46, 6);
    ctx.closePath();
    ctx.clip();

    // Perspective scale on seat stripes
    ctx.save();
    ctx.transform(1.15, 0, angleY * 0.25, 1, 0, 0);
    ctx.fillStyle = pattern;
    ctx.fillRect(-70, 0, 140, 50);
    ctx.restore();

    // Cushion volume shading
    const seatGrad = ctx.createLinearGradient(0, 4, 0, 40);
    seatGrad.addColorStop(0, 'rgba(0, 0, 0, 0.5)');
    seatGrad.addColorStop(0.25, 'rgba(255, 240, 210, 0.22)');
    seatGrad.addColorStop(0.65, 'rgba(255, 240, 210, 0.05)');
    seatGrad.addColorStop(1, 'rgba(0, 0, 0, 0.75)');
    ctx.fillStyle = seatGrad;
    ctx.fillRect(-60, 0, 120, 50);

    // Side roll shading on cushion
    const seatSideGrad = ctx.createLinearGradient(-56, 0, 56, 0);
    seatSideGrad.addColorStop(0, 'rgba(0,0,0,0.5)');
    seatSideGrad.addColorStop(0.15, 'rgba(0,0,0,0)');
    seatSideGrad.addColorStop(0.85, 'rgba(0,0,0,0)');
    seatSideGrad.addColorStop(1, 'rgba(0,0,0,0.5)');
    ctx.fillStyle = seatSideGrad;
    ctx.fillRect(-60, 0, 120, 50);

    ctx.restore();

    // Cushion Piping/Seam
    ctx.strokeStyle = '#d4af6a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-53, 24);
    ctx.quadraticCurveTo(0, 31, 53, 24);
    ctx.stroke();

    // Wooden Seat Apron (Front rail)
    ctx.fillStyle = woodStyle(-55, 55);
    ctx.beginPath();
    ctx.moveTo(-53, 33);
    ctx.quadraticCurveTo(0, 41, 53, 33);
    ctx.lineTo(51, 44);
    ctx.quadraticCurveTo(0, 53, -51, 44);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = '#8c6936';
    ctx.lineWidth = 1;
    ctx.stroke();

    // Center apron medallion
    ctx.fillStyle = '#8c6936';
    ctx.beginPath();
    ctx.ellipse(0, 42, 7, 3.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Front Cabriole Legs
    [-47, 47].forEach((lx) => {
      const dir = lx < 0 ? -1 : 1;
      ctx.fillStyle = woodStyle(lx - 7, lx + 7);
      ctx.beginPath();
      ctx.moveTo(lx - 6, 38);
      ctx.bezierCurveTo(lx + dir * 8, 58, lx - dir * 5, 92, lx - 2, 120);
      ctx.lineTo(lx + 4, 120);
      ctx.bezierCurveTo(lx - dir * 1, 92, lx + dir * 13, 58, lx + 6, 38);
      ctx.closePath();
      ctx.fill();

      // Brass foot cap
      ctx.fillStyle = '#b58d47';
      ctx.beginPath();
      ctx.arc(lx + 1, 120, 3.8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  // --- 3. FUR ENGINE & LION RENDERING ---
  function drawFurCluster(cx, cy, count, radiusX, radiusY, lenMin, lenMax, baseAngle, angleSpread, colors, alpha = 0.85, thickness = 1.2) {
    ctx.save();
    for (let i = 0; i < count; i++) {
      // Polar distribution for natural clustering
      const r = Math.sqrt(rand());
      const theta = rand() * Math.PI * 2;
      const x = cx + r * radiusX * Math.cos(theta);
      const y = cy + r * radiusY * Math.sin(theta);

      let angle;
      if (baseAngle === 'radial') {
        angle = Math.atan2(y - cy, x - cx) + randRange(-angleSpread, angleSpread);
      } else if (baseAngle === 'outwardDown') {
        const dx = x - cx;
        angle = Math.PI * 0.5 - (dx / (radiusX || 1)) * 0.85 + randRange(-angleSpread, angleSpread);
      } else {
        angle = baseAngle + randRange(-angleSpread, angleSpread);
      }

      const len = randRange(lenMin, lenMax);
      const curve = randRange(-0.35, 0.35) * len;

      const ex = x + Math.cos(angle) * len;
      const ey = y + Math.sin(angle) * len;
      const cpx = (x + ex) * 0.5 + Math.cos(angle + Math.PI * 0.5) * curve;
      const cpy = (y + ey) * 0.5 + Math.sin(angle + Math.PI * 0.5) * curve;

      ctx.strokeStyle = colors[Math.floor(rand() * colors.length)];
      ctx.globalAlpha = alpha * randRange(0.65, 1.0);
      ctx.lineWidth = randRange(0.6, thickness);

      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(cpx, cpy, ex, ey);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawLion() {
    ctx.save();
    // Lion centered in foreground in front of the chairs
    const lx = 260;
    const ly = 330;

    // Color Palettes
    const maneDarkest = ['#140904', '#1f0e06', '#291308', '#120703'];
    const maneDark = ['#2e1509', '#3d1c0a', '#4a240e', '#33180b'];
    const maneMid = ['#633214', '#783d19', '#8c491e', '#592c11', '#995322'];
    const maneGold = ['#b56c2b', '#c97d34', '#de9343', '#e8a656', '#a35d22'];
    const maneHighlight = ['#f0b969', '#f7cb83', '#d99848'];

    const coatShadow = ['#784b22', '#875527', '#663e1b'];
    const coatMid = ['#a86f38', '#ba7d41', '#c7894c', '#9c6430'];
    const coatLight = ['#d69959', '#e3aa6b', '#ebb87c', '#cfa06b'];
    const coatWhite = ['#ebd5b3', '#f5e4c8', '#d9bfa0', '#fff3de'];

    // --- A. FLOOR SHADOW UNDER LION ---
    const shadowGrad = ctx.createRadialGradient(lx - 10, 445, 20, lx - 10, 450, 145);
    shadowGrad.addColorStop(0, 'rgba(5, 2, 0, 0.92)');
    shadowGrad.addColorStop(0.55, 'rgba(10, 4, 1, 0.65)');
    shadowGrad.addColorStop(0.85, 'rgba(15, 6, 2, 0.2)');
    shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(lx - 10, 450, 145, 38, 0, 0, Math.PI * 2);
    ctx.fill();

    // --- B. TAIL (Coiled to the left) ---
    ctx.strokeStyle = '#6e431e';
    ctx.lineWidth = 11;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(lx - 65, 425);
    ctx.bezierCurveTo(lx - 135, 430, lx - 155, 458, lx - 105, 468);
    ctx.stroke();

    // Tail fur
    drawFurCluster(lx - 105, 442, 160, 35, 16, 6, 12, 0.2, 0.5, coatShadow, 0.8, 1.3);
    drawFurCluster(lx - 115, 455, 140, 28, 12, 6, 11, 0.1, 0.5, coatMid, 0.85, 1.2);
    // Dark tail tuft
    drawFurCluster(lx - 98, 468, 280, 16, 10, 10, 22, 0.1, 0.8, maneDarkest.concat(maneDark), 0.9, 1.4);

    // --- C. HINDQUARTERS & HAUNCHES (Sitting posture) ---
    // Left Haunch (viewer's left, slightly turned)
    ctx.fillStyle = '#6e431e';
    ctx.beginPath();
    ctx.ellipse(lx - 58, 392, 36, 48, -0.25, 0, Math.PI * 2);
    ctx.fill();

    // Right Haunch
    ctx.fillStyle = '#593516';
    ctx.beginPath();
    ctx.ellipse(lx + 52, 396, 30, 44, 0.25, 0, Math.PI * 2);
    ctx.fill();

    // Haunch Fur
    drawFurCluster(lx - 58, 390, 550, 34, 44, 8, 16, 1.4, 0.4, coatShadow.concat(coatMid), 0.85, 1.4);
    drawFurCluster(lx - 64, 378, 350, 24, 32, 7, 14, 1.3, 0.35, coatLight, 0.75, 1.2);
    drawFurCluster(lx + 52, 395, 450, 26, 40, 8, 16, 1.7, 0.4, coatShadow.concat(coatMid), 0.85, 1.4);

    // Back Paws peeking out
    drawFurCluster(lx - 78, 434, 180, 16, 9, 6, 12, 2.2, 0.4, coatMid.concat(coatLight), 0.9, 1.3);
    drawFurCluster(lx + 68, 434, 160, 15, 9, 6, 12, 0.9, 0.4, coatShadow.concat(coatMid), 0.9, 1.3);

    // --- D. CHEST & FRONT LEGS ---
    // Base chest mass
    ctx.fillStyle = '#7a4b21';
    ctx.beginPath();
    ctx.ellipse(lx, 365, 52, 65, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chest fur (underneath mane apron)
    drawFurCluster(lx, 385, 600, 45, 45, 10, 22, 1.57, 0.4, coatShadow.concat(coatMid), 0.85, 1.4);
    drawFurCluster(lx, 380, 400, 32, 35, 10, 20, 1.57, 0.35, coatLight.concat(coatWhite), 0.75, 1.3);

    // Left Front Leg (viewer's left) & Right Front Leg
    [-34, 34].forEach((offsetX, idx) => {
      const legX = lx + offsetX;
      // Base leg cylinder
      ctx.fillStyle = idx === 0 ? '#8c5828' : '#78491e';
      ctx.beginPath();
      ctx.moveTo(legX - 20, 350);
      ctx.lineTo(legX + 20, 350);
      ctx.lineTo(legX + 16, 448);
      ctx.lineTo(legX - 18, 448);
      ctx.closePath();
      ctx.fill();

      // Muscle shading & fur along leg
      drawFurCluster(legX, 398, 550, 17, 46, 7, 15, 1.57, 0.3, coatShadow.concat(coatMid), 0.85, 1.3);
      drawFurCluster(legX + (idx === 0 ? -4 : 4), 395, 380, 11, 42, 6, 13, 1.57, 0.25, coatLight, 0.85, 1.2);
      drawFurCluster(legX + (idx === 0 ? 5 : -5), 405, 200, 8, 38, 6, 12, 1.57, 0.25, coatWhite, 0.6, 1.1);

      // Massive Paws
      const pawX = legX + (idx === 0 ? -3 : 3);
      const pawY = 452;

      // Paw shadow
      ctx.fillStyle = 'rgba(0,0,0,0.7)';
      ctx.beginPath();
      ctx.ellipse(pawX, pawY + 8, 25, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Paw base
      ctx.fillStyle = '#855326';
      ctx.beginPath();
      ctx.ellipse(pawX, pawY, 23, 12, 0, 0, Math.PI * 2);
      ctx.fill();

      // Individual toes (4 visible divisions)
      for (let t = -1.5; t <= 1.5; t += 1) {
        const tx = pawX + t * 10;
        const ty = pawY + 2 - Math.abs(t) * 1.5;
        drawFurCluster(tx, ty, 75, 6, 7, 4, 9, 1.57 + t * 0.15, 0.3, coatMid.concat(coatLight), 0.9, 1.2);
        drawFurCluster(tx, ty - 2, 40, 4, 5, 4, 7, 1.57, 0.2, coatWhite, 0.75, 1.0);

        // Dark claw/toe crease
        if (t < 1.5) {
          ctx.strokeStyle = 'rgba(25, 10, 2, 0.65)';
          ctx.lineWidth = 2;
          ctx.beginPath();
          ctx.moveTo(tx + 5, ty - 4);
          ctx.quadraticCurveTo(tx + 6, ty + 3, tx + 5, ty + 7);
          ctx.stroke();
        }
      }
    });

    // --- E. THE VOLUMINOUS MANE (Multi-layered for depth) ---
    const hx = lx;
    const hy = 258; // Center of lion's head

    // Dark base silhouette of the mane
    ctx.fillStyle = '#1a0c05';
    ctx.beginPath();
    ctx.moveTo(hx, hy - 88);
    ctx.bezierCurveTo(hx + 85, hy - 85, hx + 105, hy - 10, hx + 82, hy + 68);
    ctx.bezierCurveTo(hx + 55, hy + 115, hx + 25, hy + 138, hx, hy + 145);
    ctx.bezierCurveTo(hx - 25, hy + 138, hx - 55, hy + 115, hx - 82, hy + 68);
    ctx.bezierCurveTo(hx - 105, hy - 10, hx - 85, hy - 85, hx, hy - 88);
    ctx.fill();

    // Layer 1: Outer dark/mahogany long locks
    drawFurCluster(hx, hy + 15, 1600, 82, 88, 22, 46, 'radial', 0.4, maneDarkest.concat(maneDark), 0.9, 1.7);

    // Lower chest mane apron (dark & rich)
    drawFurCluster(hx, hy + 88, 950, 52, 48, 24, 48, 1.57, 0.45, maneDarkest.concat(maneDark), 0.92, 1.6);
    drawFurCluster(hx, hy + 72, 700, 44, 38, 20, 40, 1.57, 0.4, maneMid, 0.85, 1.5);

    // Layer 2: Mid-tone auburn & bronze mane volume
    drawFurCluster(hx, hy + 2, 1500, 72, 75, 18, 38, 'radial', 0.45, maneDark.concat(maneMid), 0.88, 1.5);

    // --- F. EARS (Nestled inside top mane) ---
    [-46, 46].forEach((exOffset) => {
      const dir = exOffset < 0 ? -1 : 1;
      const ex = hx + exOffset;
      const ey = hy - 52;

      // Back of ear / dark rim
      ctx.fillStyle = '#241107';
      ctx.beginPath();
      ctx.arc(ex, ey, 16, 0, Math.PI * 2);
      ctx.fill();

      // Ear outer fur
      drawFurCluster(ex, ey, 140, 13, 13, 5, 11, dir * -0.5 - 1.5, 0.5, coatMid.concat(coatLight), 0.9, 1.2);

      // Inner ear hollow
      ctx.fillStyle = '#331a0c';
      ctx.beginPath();
      ctx.arc(ex - dir * 2, ey + 2, 9, 0, Math.PI * 2);
      ctx.fill();

      // White/cream ear Furnishings (tufts)
      drawFurCluster(ex - dir * 3, ey + 3, 90, 7, 7, 6, 13, dir * 0.4, 0.6, coatWhite, 0.85, 1.1);
    });

    // Layer 3: Golden inner-frame mane (framing the face)
    drawFurCluster(hx, hy - 5, 1300, 58, 62, 16, 34, 'radial', 0.38, maneMid.concat(maneGold), 0.9, 1.4);

    // Sunlit crown & cheek highlights on mane
    drawFurCluster(hx, hy - 54, 450, 42, 18, 15, 32, -1.57, 0.55, maneGold.concat(maneHighlight), 0.85, 1.4);
    drawFurCluster(hx - 54, hy - 5, 400, 18, 42, 16, 34, 2.8, 0.45, maneGold.concat(maneHighlight), 0.8, 1.3);
    drawFurCluster(hx + 54, hy - 5, 400, 18, 42, 16, 34, 0.35, 0.45, maneGold.concat(maneHighlight), 0.8, 1.3);

    // --- G. LION'S FACE (Detailed anatomy & short fur) ---
    // Base skull & muzzle block-in
    ctx.fillStyle = '#8a5627';
    ctx.beginPath();
    ctx.ellipse(hx, hy - 8, 40, 38, 0, 0, Math.PI * 2); // Cranium/cheeks
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(hx, hy + 20, 26, 24, 0, 0, Math.PI * 2); // Muzzle
    ctx.fill();

    // Forehead & Cheek short dense fur
    drawFurCluster(hx, hy - 26, 500, 30, 16, 5, 11, -1.57, 0.6, coatMid.concat(coatLight), 0.9, 1.1);
    drawFurCluster(hx - 28, hy - 2, 400, 14, 22, 5, 11, 2.5, 0.4, coatShadow.concat(coatMid), 0.9, 1.1);
    drawFurCluster(hx + 28, hy - 2, 400, 14, 22, 5, 11, 0.6, 0.4, coatShadow.concat(coatMid), 0.9, 1.1);

    // Cheekbones (brighter below eyes)
    drawFurCluster(hx - 20, hy + 2, 250, 10, 10, 4, 8, 2.3, 0.4, coatLight.concat(coatWhite), 0.85, 1.0);
    drawFurCluster(hx + 20, hy + 2, 250, 10, 10, 4, 8, 0.8, 0.4, coatLight.concat(coatWhite), 0.85, 1.0);

    // Nose Bridge
    drawFurCluster(hx, hy - 2, 420, 11, 18, 4, 8, 1.57, 0.25, coatMid.concat(coatLight), 0.92, 1.0);
    // Highlight down center of nose bridge
    drawFurCluster(hx, hy - 2, 180, 5, 16, 3, 7, 1.57, 0.15, coatLight.concat(coatWhite), 0.8, 0.9);
    // Darker sides of nose bridge
    drawFurCluster(hx - 12, hy - 2, 180, 4, 15, 4, 8, 1.8, 0.2, coatShadow, 0.85, 1.0);
    drawFurCluster(hx + 12, hy - 2, 180, 4, 15, 4, 8, 1.3, 0.2, coatShadow, 0.85, 1.0);

    // --- EYES ---
    [-19, 19].forEach((eyeOffX) => {
      const dir = eyeOffX < 0 ? -1 : 1;
      const ex = hx + eyeOffX;
      const ey = hy - 12;

      // Pale brow spot above eye
      drawFurCluster(ex, ey - 8, 90, 7, 4, 3, 6, dir * 0.4 - 1.57, 0.3, coatLight.concat(coatWhite), 0.85, 1.0);

      // Dark tear duct & eye socket shadow
      ctx.fillStyle = '#1f0d04';
      ctx.beginPath();
      ctx.ellipse(ex, ey, 8.5, 6, dir * 0.18, 0, Math.PI * 2);
      ctx.fill();

      // Golden/Amber Iris
      ctx.save();
      ctx.beginPath();
      ctx.moveTo(ex - 7, ey - dir * 1);
      ctx.quadraticCurveTo(ex, ey - 6.5, ex + 7, ey + dir * 1);
      ctx.quadraticCurveTo(ex, ey + 6, ex - 7, ey - dir * 1);
      ctx.closePath();
      ctx.clip();

      const irisGrad = ctx.createRadialGradient(ex, ey + 1, 1, ex, ey, 6.5);
      irisGrad.addColorStop(0, '#f5b642');
      irisGrad.addColorStop(0.55, '#cf7a19');
      irisGrad.addColorStop(0.9, '#6e3508');
      irisGrad.addColorStop(1, '#1a0a02');
      ctx.fillStyle = irisGrad;
      ctx.fillRect(ex - 9, ey - 9, 18, 18);

      // Round dark pupil
      ctx.fillStyle = '#0a0401';
      ctx.beginPath();
      ctx.arc(ex, ey - 0.5, 2.7, 0, Math.PI * 2);
      ctx.fill();

      // Upper lid cast shadow on eye
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.fillRect(ex - 9, ey - 7, 18, 4.5);

      // Crisp specular catchlight
      ctx.fillStyle = '#fffdf7';
      ctx.beginPath();
      ctx.arc(ex - 2, ey - 2, 1.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(255, 240, 200, 0.5)';
      ctx.beginPath();
      ctx.arc(ex + 2, ey + 1.8, 0.8, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();

      // Eyeliner rim
      ctx.strokeStyle = '#0f0602';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(ex - 7.5, ey - dir * 1);
      ctx.quadraticCurveTo(ex, ey - 6.5, ex + 7.5, ey + dir * 1);
      ctx.quadraticCurveTo(ex, ey + 6, ex - 7.5, ey - dir * 1);
      ctx.stroke();

      // White lower eyelid highlight fur
      drawFurCluster(ex, ey + 6.5, 50, 5, 2, 2, 4, dir * 0.5 + 1.57, 0.2, coatWhite, 0.85, 0.8);
    });

    // --- MUZZLE, NOSE & CHIN ---
    // Chin (Cream/White tuft)
    drawFurCluster(hx, hy + 38, 300, 14, 8, 5, 12, 1.57, 0.3, coatWhite, 0.92, 1.1);
    drawFurCluster(hx, hy + 35, 180, 12, 6, 4, 8, 1.57, 0.25, coatLight, 0.7, 1.0);

    // Mouth line / Dark lips
    ctx.fillStyle = '#170a04';
    ctx.beginPath();
    ctx.moveTo(hx, hy + 20);
    ctx.lineTo(hx - 15, hy + 31);
    ctx.quadraticCurveTo(hx, hy + 29, hx + 15, hy + 31);
    ctx.closePath();
    ctx.fill();

    // Whisker Pads (Plump pillows on either side of philtrum)
    [-11, 11].forEach((padOffX) => {
      const dir = padOffX < 0 ? -1 : 1;
      const px = hx + padOffX;
      const py = hy + 22;

      ctx.fillStyle = '#b57b43';
      ctx.beginPath();
      ctx.ellipse(px, py, 12, 9.5, dir * -0.2, 0, Math.PI * 2);
      ctx.fill();

      drawFurCluster(px, py, 280, 11, 8, 3, 7, dir * 0.6 + 1.2, 0.35, coatLight.concat(coatWhite), 0.9, 1.0);

      // Dark whisker spot rows
      ctx.fillStyle = '#261106';
      for (let r = -2; r <= 3; r += 2.5) {
        for (let c = 0; c < 3; c++) {
          ctx.beginPath();
          ctx.arc(px + dir * (c * 3.5 - 2), py + r + c * 0.8, 1.1, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    // Center philtrum groove
    ctx.strokeStyle = '#210e05';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 15);
    ctx.lineTo(hx, hy + 25);
    ctx.stroke();

    // Nose Leather (Triangular feline nose)
    const ny = hy + 11;
    const noseGrad = ctx.createLinearGradient(hx, ny - 6, hx, ny + 8);
    noseGrad.addColorStop(0, '#593022');
    noseGrad.addColorStop(0.5, '#331810');
    noseGrad.addColorStop(1, '#170905');
    ctx.fillStyle = noseGrad;
    ctx.beginPath();
    ctx.moveTo(hx - 11, ny - 4);
    ctx.quadraticCurveTo(hx, ny - 7, hx + 11, ny - 4);
    ctx.lineTo(hx + 8, ny + 3);
    ctx.lineTo(hx, ny + 8);
    ctx.lineTo(hx - 8, ny + 3);
    ctx.closePath();
    ctx.fill();

    // Nostrils
    ctx.fillStyle = '#0d0402';
    [-5.5, 5.5].forEach((nxOff) => {
      const dir = nxOff < 0 ? -1 : 1;
      ctx.beginPath();
      ctx.ellipse(hx + nxOff, ny + 1, 3.2, 1.6, dir * 0.6, 0, Math.PI * 2);
      ctx.fill();
    });

    // Nose top highlight
    ctx.fillStyle = 'rgba(255, 220, 200, 0.18)';
    ctx.beginPath();
    ctx.ellipse(hx, ny - 3.5, 6, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();

    // --- WHISKERS (Fine, translucent white curves) ---
    ctx.save();
    [-1, 1].forEach((dir) => {
      for (let w = 0; w < 11; w++) {
        const wx = hx + dir * randRange(8, 18);
        const wy = hy + randRange(19, 27);
        const wLen = randRange(32, 58);
        const wAngle = (dir === -1 ? Math.PI : 0) - dir * randRange(0.05, 0.45);

        ctx.strokeStyle = `rgba(255, 248, 235, ${randRange(0.35, 0.75)})`;
        ctx.lineWidth = randRange(0.5, 1.1);
        ctx.beginPath();
        ctx.moveTo(wx, wy);
        ctx.quadraticCurveTo(
          wx + Math.cos(wAngle) * wLen * 0.5,
          wy + Math.sin(wAngle) * wLen * 0.3,
          wx + Math.cos(wAngle) * wLen,
          wy + Math.sin(wAngle) * wLen + randRange(4, 14)
        );
        ctx.stroke();
      }
    });
    ctx.restore();

    ctx.restore();
  }

  // --- 4. ATMOSPHERIC LIGHTING & POST-PROCESSING ---
  function drawAtmosphere() {
    // Warm overhead spotlight glow
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const lightGrad = ctx.createRadialGradient(256, 60, 10, 256, 260, 360);
    lightGrad.addColorStop(0, 'rgba(255, 215, 155, 0.22)');
    lightGrad.addColorStop(0.45, 'rgba(255, 190, 120, 0.08)');
    lightGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = lightGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle floating dust motes in the light beam
    for (let i = 0; i < 45; i++) {
      const dx = randRange(90, 420);
      const dy = randRange(40, 420);
      const r = randRange(0.5, 1.6);
      ctx.fillStyle = `rgba(255, 230, 180, ${randRange(0.08, 0.28)})`;
      ctx.beginPath();
      ctx.arc(dx, dy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Cinematic Vignette
    const vigGrad = ctx.createRadialGradient(256, 265, 165, 256, 256, 370);
    vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
    vigGrad.addColorStop(0.65, 'rgba(10, 5, 2, 0.25)');
    vigGrad.addColorStop(1, 'rgba(5, 2, 0, 0.78)');
    ctx.fillStyle = vigGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Very subtle photographic film grain
    const imgData = ctx.getImageData(0, 0, 512, 512);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const noise = (rand() - 0.5) * 9;
      data[i] = Math.min(255, Math.max(0, data[i] + noise));
      data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
      data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
    }
    ctx.putImageData(imgData, 0, 0);
  }

  // --- EXECUTE RENDER PIPELINE ---
  drawBackground();

  // Draw the three striped chairs arranged across the room
  // Center Chair (Crimson & Cream stripes, slightly further back)
  drawChair(256, 240, 0.90, 0, '#781919', '#e3d4b9');
  // Left Chair (Navy/Slate & Cream stripes)
  drawChair(92, 256, 0.96, 0.35, '#1b354d', '#e3d4b9');
  // Right Chair (Forest Green & Cream stripes)
  drawChair(420, 256, 0.96, -0.35, '#1d422b', '#e3d4b9');

  // Draw the majestic Lion in the foreground
  drawLion();

  // Apply lighting, dust motes, and vignette
  drawAtmosphere();
}