async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Background: Sky, distant mountains, lush green forest & shoreline ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 160);
  skyGrad.addColorStop(0, '#64b5f6');
  skyGrad.addColorStop(0.5, '#9be7ff');
  skyGrad.addColorStop(1, '#e1f5fe');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 160);

  // Soft distant mountains
  ctx.fillStyle = '#7fa8a5';
  ctx.beginPath();
  ctx.moveTo(0, 110);
  ctx.bezierCurveTo(90, 85, 170, 95, 260, 80);
  ctx.bezierCurveTo(340, 68, 430, 85, 512, 70);
  ctx.lineTo(512, 150);
  ctx.lineTo(0, 150);
  ctx.fill();

  // Lush distant forest line
  function drawDistantTrees(yBase, color, heightScale, count) {
    ctx.fillStyle = color;
    for (let i = 0; i < count; i++) {
      const x = (i / count) * 520 - 5;
      const w = 520 / count * 1.6;
      const h = (15 + Math.sin(i * 1.7) * 8 + Math.cos(i * 3.1) * 6) * heightScale;
      ctx.beginPath();
      ctx.ellipse(x + w / 2, yBase, w / 2, h, 0, Math.PI, 0, true);
      ctx.fill();
    }
  }
  drawDistantTrees(130, '#386641', 1.2, 45);
  drawDistantTrees(135, '#2d5a36', 1.0, 55);
  drawDistantTrees(140, '#1b4324', 0.8, 65);

  // Distant far bank
  const farBankGrad = ctx.createLinearGradient(0, 135, 0, 148);
  farBankGrad.addColorStop(0, '#2d4a22');
  farBankGrad.addColorStop(1, '#533e2d');
  ctx.fillStyle = farBankGrad;
  ctx.beginPath();
  ctx.moveTo(0, 138);
  ctx.bezierCurveTo(150, 135, 320, 142, 512, 136);
  ctx.lineTo(512, 146);
  ctx.bezierCurveTo(320, 150, 150, 144, 0, 146);
  ctx.fill();

  // --- Lake Water (Base Tranquil Azure Blue) ---
  const waterGrad = ctx.createLinearGradient(0, 140, 0, 512);
  waterGrad.addColorStop(0.0, '#2a829e');
  waterGrad.addColorStop(0.15, '#1e88a8');
  waterGrad.addColorStop(0.4, '#157a9e');
  waterGrad.addColorStop(0.7, '#0f6b8d');
  waterGrad.addColorStop(1.0, '#0a5573');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 140, 512, 372);

  // Reflections of distant forest & sky on the smooth lake
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 35; i++) {
    const y = 145 + i * 2.8;
    const waveW = 512;
    const shift = Math.sin(i * 0.4) * 4;
    ctx.fillStyle = i < 18 ? '#1b4324' : '#2d6a4f';
    ctx.fillRect(shift, y, waveW, 1.8);
  }
  ctx.restore();

  // Subtle sky sheen & surface glints on calm water
  ctx.save();
  const skySheen = ctx.createRadialGradient(250, 200, 10, 250, 240, 250);
  skySheen.addColorStop(0, 'rgba(215, 245, 255, 0.45)');
  skySheen.addColorStop(0.5, 'rgba(120, 215, 240, 0.2)');
  skySheen.addColorStop(1, 'rgba(0, 100, 150, 0)');
  ctx.fillStyle = skySheen;
  ctx.fillRect(0, 140, 512, 372);
  ctx.restore();

  // Foreground Bank (Lush greenery, stones, moss, soil) on bottom-left
  ctx.save();
  // Underwater shallow gradient near shore
  const shallowGlow = ctx.createRadialGradient(40, 480, 10, 80, 430, 260);
  shallowGlow.addColorStop(0, 'rgba(56, 176, 180, 0.6)');
  shallowGlow.addColorStop(0.5, 'rgba(20, 130, 150, 0.35)');
  shallowGlow.addColorStop(1, 'rgba(10, 85, 115, 0)');
  ctx.fillStyle = shallowGlow;
  ctx.fillRect(0, 280, 300, 232);

  // Submerged pebbles / sand
  ctx.fillStyle = 'rgba(70, 95, 75, 0.4)';
  for (let p = 0; p < 25; p++) {
    const px = 20 + Math.sin(p * 9) * 45 + p * 3;
    const py = 380 + Math.cos(p * 5) * 55 + p * 3;
    ctx.beginPath();
    ctx.ellipse(px, py, 6 + (p % 4), 3 + (p % 3), 0.3, 0, Math.PI * 2);
    ctx.fill();
  }

  // Shore bank geometry
  ctx.beginPath();
  ctx.moveTo(0, 320);
  ctx.bezierCurveTo(70, 330, 90, 380, 110, 430);
  ctx.bezierCurveTo(125, 470, 160, 490, 190, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();

  // Earthy soil under layer
  const soilGrad = ctx.createLinearGradient(0, 320, 150, 512);
  soilGrad.addColorStop(0, '#3d3023');
  soilGrad.addColorStop(0.6, '#282015');
  soilGrad.addColorStop(1, '#1b150d');
  ctx.fillStyle = soilGrad;
  ctx.fill();

  // Smooth shoreline stones
  const rocks = [
    { x: 95, y: 440, rx: 18, ry: 10, rot: -0.2, c: '#4a5351' },
    { x: 125, y: 475, rx: 24, ry: 13, rot: 0.3, c: '#5c6764' },
    { x: 65, y: 365, rx: 14, ry: 8, rot: 0.1, c: '#3a4240' },
    { x: 155, y: 505, rx: 16, ry: 9, rot: -0.1, c: '#485250' }
  ];
  rocks.forEach(r => {
    ctx.save();
    ctx.translate(r.x, r.y);
    ctx.rotate(r.rot);
    const rg = ctx.createRadialGradient(-3, -3, 2, 0, 0, r.rx);
    rg.addColorStop(0, '#869591');
    rg.addColorStop(0.7, r.c);
    rg.addColorStop(1, '#222826');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(0, 0, r.rx, r.ry, 0, 0, Math.PI * 2);
    ctx.fill();
    // Wet highlight on rocks
    ctx.fillStyle = 'rgba(255, 255, 255, 0.25)';
    ctx.beginPath();
    ctx.ellipse(-r.rx * 0.25, -r.ry * 0.3, r.rx * 0.45, r.ry * 0.25, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // Lush green foliage, moss and grass blades on bank
  function drawFoliageCluster(cx, cy, radius, baseColor) {
    for (let j = 0; j < 40; j++) {
      const ang = Math.random() * Math.PI * 2;
      const d = Math.random() * radius;
      const gx = cx + Math.cos(ang) * d;
      const gy = cy + Math.sin(ang) * d;
      ctx.fillStyle = baseColor;
      ctx.beginPath();
      ctx.arc(gx, gy, 3 + Math.random() * 4, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  drawFoliageCluster(35, 345, 28, '#2d5a27');
  drawFoliageCluster(55, 395, 30, '#386641');
  drawFoliageCluster(25, 430, 32, '#1b4324');
  drawFoliageCluster(70, 455, 25, '#407a36');
  drawFoliageCluster(20, 485, 35, '#224e1b');

  // Realistic grass blades along edge
  for (let b = 0; b < 140; b++) {
    const t = b / 140;
    const bx = Math.pow(1 - t, 2) * 5 + 2 * (1 - t) * t * 75 + t * t * 165 + (Math.random() * 12 - 6);
    const by = Math.pow(1 - t, 2) * 315 + 2 * (1 - t) * t * 370 + t * t * 512 + (Math.random() * 12 - 6);
    const bladeH = 16 + Math.random() * 26;
    const curve = Math.sin(b * 0.5) * 14;
    ctx.strokeStyle = (b % 3 === 0) ? '#588157' : (b % 3 === 1 ? '#344e41' : '#6b9080');
    ctx.lineWidth = 1.2 + Math.random() * 1.0;
    ctx.beginPath();
    ctx.moveTo(bx, by);
    ctx.quadraticCurveTo(bx + curve * 0.5, by - bladeH * 0.6, bx + curve, by - bladeH);
    ctx.stroke();
  }
  ctx.restore();

  // Water reflections of greenery on bank
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (let w = 0; w < 30; w++) {
    const wy = 330 + w * 5;
    const wx = 100 + (w * 2.2);
    ctx.fillStyle = '#1c492e';
    ctx.fillRect(wx - 40 + Math.sin(w) * 8, wy, 45 + Math.cos(w) * 12, 2.2);
  }
  ctx.restore();

  // --- Wooden Boats Drawing Function ---
  // A sleek, classic dark wooden rowboat viewed from high three-quarter perspective
  function drawSleekBoat({ x, y, angle, length, beam, woodTone }) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    const halfL = length / 2;
    const halfB = beam / 2;

    // 1. Water shadow & underwater hull occlusion
    ctx.save();
    ctx.shadowColor = 'rgba(2, 20, 30, 0.65)';
    ctx.shadowBlur = 18;
    ctx.shadowOffsetX = 8;
    ctx.shadowOffsetY = 14;
    ctx.fillStyle = 'rgba(5, 25, 35, 0.45)';
    ctx.beginPath();
    // Hull shape outline
    ctx.moveTo(-halfL, 0); // Bow (tapered sharp)
    ctx.bezierCurveTo(-halfL * 0.5, -halfB * 1.08, halfL * 0.65, -halfB * 0.95, halfL, -halfB * 0.5); // Stern port
    ctx.lineTo(halfL, halfB * 0.5); // Transom stern
    ctx.bezierCurveTo(halfL * 0.65, halfB * 0.95, -halfL * 0.5, halfB * 1.08, -halfL, 0); // Bow starboard
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // 2. Hull Outer Shell (Sleek dark varnished wood with gradient)
    const hullGrad = ctx.createLinearGradient(0, -halfB, 0, halfB);
    if (woodTone === 'darkWalnut') {
      hullGrad.addColorStop(0, '#1c1008');
      hullGrad.addColorStop(0.3, '#321d12');
      hullGrad.addColorStop(0.6, '#26160d');
      hullGrad.addColorStop(1, '#110a05');
    } else if (woodTone === 'richMahogany') {
      hullGrad.addColorStop(0, '#260e0a');
      hullGrad.addColorStop(0.3, '#421c15');
      hullGrad.addColorStop(0.6, '#31140e');
      hullGrad.addColorStop(1, '#180906');
    } else { // deepTeak
      hullGrad.addColorStop(0, '#22140a');
      hullGrad.addColorStop(0.3, '#3a2414');
      hullGrad.addColorStop(0.6, '#2c1a0e');
      hullGrad.addColorStop(1, '#150c06');
    }

    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(-halfL, 0);
    ctx.bezierCurveTo(-halfL * 0.55, -halfB, halfL * 0.65, -halfB * 0.9, halfL, -halfB * 0.45);
    ctx.lineTo(halfL, halfB * 0.45);
    ctx.bezierCurveTo(halfL * 0.65, halfB * 0.9, -halfL * 0.55, halfB, -halfL, 0);
    ctx.closePath();
    ctx.fill();

    // Subtle plank lines on exterior
    ctx.strokeStyle = 'rgba(0, 0, 0, 0.45)';
    ctx.lineWidth = 0.8;
    for (let p = -2; p <= 2; p++) {
      if (p === 0) continue;
      const ofs = (p / 3) * (halfB * 0.75);
      ctx.beginPath();
      ctx.moveTo(-halfL * 0.88, 0);
      ctx.bezierCurveTo(-halfL * 0.4, ofs * 1.1, halfL * 0.6, ofs * 0.95, halfL * 0.96, ofs * 0.4);
      ctx.stroke();
    }

    // 3. Interior Well (Recessed floorboards & inner hull walls)
    const innerL = halfL - 7;
    const innerB = halfB - 4.5;
    const innerGrad = ctx.createLinearGradient(0, -innerB, 0, innerB);
    innerGrad.addColorStop(0, '#100a06');
    innerGrad.addColorStop(0.3, '#2a1910');
    innerGrad.addColorStop(0.7, '#24140c');
    innerGrad.addColorStop(1, '#0c0704');

    ctx.fillStyle = innerGrad;
    ctx.beginPath();
    ctx.moveTo(-innerL, 0);
    ctx.bezierCurveTo(-innerL * 0.55, -innerB, innerL * 0.65, -innerB * 0.88, innerL, -innerB * 0.42);
    ctx.lineTo(innerL, innerB * 0.42);
    ctx.bezierCurveTo(innerL * 0.65, innerB * 0.88, -innerL * 0.55, innerB, -innerL, 0);
    ctx.closePath();
    ctx.fill();

    // Floorboards inside
    ctx.strokeStyle = '#180e08';
    ctx.lineWidth = 1;
    for (let f = -halfB * 0.6; f <= halfB * 0.6; f += 4.5) {
      ctx.beginPath();
      ctx.moveTo(-innerL * 0.7, f);
      ctx.lineTo(innerL * 0.85, f);
      ctx.stroke();
    }

    // Structural Ribs along inner sides
    ctx.strokeStyle = 'rgba(60, 36, 22, 0.85)';
    ctx.lineWidth = 1.4;
    const numRibs = 14;
    for (let r = 1; r < numRibs; r++) {
      const rx = -innerL * 0.8 + (r / numRibs) * (innerL * 1.68);
      const span = Math.sin((r / numRibs) * Math.PI) * innerB * 0.9;
      ctx.beginPath();
      ctx.moveTo(rx, -span);
      ctx.lineTo(rx, span);
      ctx.stroke();
    }

    // 4. Wooden Benches (Thwarts)
    const seats = [-innerL * 0.35, innerL * 0.1, innerL * 0.58];
    const seatW = 9;
    seats.forEach((sx, idx) => {
      const ratio = 0.5 + Math.abs(sx / innerL) * 0.4;
      const sWidth = (innerB * (1.05 - (sx > 0 ? (sx / innerL) * 0.35 : 0.1))) * 1.85;
      
      // Shadow under seat
      ctx.fillStyle = 'rgba(5, 3, 2, 0.7)';
      ctx.fillRect(sx - seatW / 2 + 1, -sWidth / 2 + 1, seatW, sWidth);

      // Seat surface
      const seatGrad = ctx.createLinearGradient(0, -sWidth / 2, 0, sWidth / 2);
      seatGrad.addColorStop(0, '#54321d');
      seatGrad.addColorStop(0.3, '#754629');
      seatGrad.addColorStop(0.8, '#482a17');
      seatGrad.addColorStop(1, '#2c180c');
      ctx.fillStyle = seatGrad;
      ctx.fillRect(sx - seatW / 2, -sWidth / 2, seatW, sWidth);

      // Varnished highlight on seat top edge
      ctx.fillStyle = 'rgba(255, 235, 200, 0.2)';
      ctx.fillRect(sx - seatW / 2, -sWidth / 2, 1.2, sWidth);
    });

    // Bow & Stern small decks (triangular end-caps)
    // Bow breasthook
    ctx.fillStyle = '#482a17';
    ctx.beginPath();
    ctx.moveTo(-innerL, 0);
    ctx.lineTo(-innerL * 0.75, -innerB * 0.4);
    ctx.lineTo(-innerL * 0.75, innerB * 0.4);
    ctx.closePath();
    ctx.fill();

    // Stern transom
    ctx.fillStyle = '#3a2012';
    ctx.fillRect(innerL * 0.88, -innerB * 0.45, 6, innerB * 0.9);

    // 5. Oars (Tucked neatly inside, resting lengthwise along the seats)
    function drawOar(startPt, endPt, bladeSide) {
      const dx = endPt.x - startPt.x;
      const dy = endPt.y - startPt.y;
      const len = Math.hypot(dx, dy);
      const oarAng = Math.atan2(dy, dx);

      ctx.save();
      ctx.translate(startPt.x, startPt.y);
      ctx.rotate(oarAng);

      // Oar soft shadow inside boat
      ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.fillRect(len * 0.1, 1.5, len * 0.85, 2);

      // Oar Shaft (Fine ash/spruce wood)
      const shaftGrad = ctx.createLinearGradient(0, -1.2, 0, 1.2);
      shaftGrad.addColorStop(0, '#d8b082');
      shaftGrad.addColorStop(0.5, '#f5dcb3');
      shaftGrad.addColorStop(1, '#b08a5d');
      ctx.fillStyle = shaftGrad;
      ctx.fillRect(0, -1.2, len * 0.72, 2.4);

      // Handle grip
      ctx.fillStyle = '#8a623f';
      ctx.fillRect(-2, -1.4, 10, 2.8);

      // Oar Blade (Flared, sleek paddle)
      const bladeStart = len * 0.72;
      const bladeLen = len * 0.28;
      const bladeGrad = ctx.createLinearGradient(0, -3.5, 0, 3.5);
      bladeGrad.addColorStop(0, '#ca9c68');
      bladeGrad.addColorStop(0.4, '#fae3c6');
      bladeGrad.addColorStop(1, '#a67746');
      ctx.fillStyle = bladeGrad;

      ctx.beginPath();
      ctx.moveTo(bladeStart, -1.2);
      ctx.bezierCurveTo(bladeStart + bladeLen * 0.3, -3.5, bladeStart + bladeLen * 0.8, -3.8, bladeStart + bladeLen, -2.5);
      ctx.lineTo(bladeStart + bladeLen, 2.5);
      ctx.bezierCurveTo(bladeStart + bladeLen * 0.8, 3.8, bladeStart + bladeLen * 0.3, 3.5, bladeStart, 1.2);
      ctx.closePath();
      ctx.fill();

      // Blade center ridge
      ctx.strokeStyle = 'rgba(110, 75, 45, 0.5)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(bladeStart, 0);
      ctx.lineTo(bladeStart + bladeLen * 0.9, 0);
      ctx.stroke();

      // Copper tip on blade
      ctx.fillStyle = '#bf7a4d';
      ctx.fillRect(bladeStart + bladeLen - 3, -2.2, 3, 4.4);

      ctx.restore();
    }

    // Pair of oars neatly shipped inside
    drawOar({ x: -halfL * 0.5, y: -innerB * 0.42 }, { x: halfL * 0.75, y: -innerB * 0.2 }, -1);
    drawOar({ x: -halfL * 0.42, y: innerB * 0.4 }, { x: halfL * 0.78, y: innerB * 0.18 }, 1);

    // 6. Gunwales & Varnished Gloss Sheen (Top rails of the boat)
    ctx.lineWidth = 2.4;
    const gunwaleGrad = ctx.createLinearGradient(0, -halfB, 0, halfB);
    gunwaleGrad.addColorStop(0, '#693d22');
    gunwaleGrad.addColorStop(0.2, '#874f2d');
    gunwaleGrad.addColorStop(0.8, '#432513');
    gunwaleGrad.addColorStop(1, '#261308');
    ctx.strokeStyle = gunwaleGrad;

    ctx.beginPath();
    ctx.moveTo(-halfL, 0);
    ctx.bezierCurveTo(-halfL * 0.55, -halfB, halfL * 0.65, -halfB * 0.9, halfL, -halfB * 0.45);
    ctx.lineTo(halfL, halfB * 0.45);
    ctx.bezierCurveTo(halfL * 0.65, halfB * 0.9, -halfL * 0.55, halfB, -halfL, 0);
    ctx.stroke();

    // Brass Rowlocks (oarlocks) tucked on gunwale
    const rowlockX = seats[1] + 2;
    ctx.fillStyle = '#d4af37';
    ctx.beginPath();
    ctx.arc(rowlockX, -halfB * 0.93, 2, 0, Math.PI * 2);
    ctx.arc(rowlockX, halfB * 0.93, 2, 0, Math.PI * 2);
    ctx.fill();

    // Glossy Sun Highlight along the outer varnished gunwale edge
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.42)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(-halfL * 0.9, -halfB * 0.2);
    ctx.bezierCurveTo(-halfL * 0.5, -halfB * 0.96, halfL * 0.4, -halfB * 0.88, halfL * 0.9, -halfB * 0.45);
    ctx.stroke();

    // Small bow mooring ring & subtle rope to the bank
    ctx.strokeStyle = '#b89758';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(-halfL + 2, 0, 2.5, 0, Math.PI * 2);
    ctx.stroke();

    ctx.restore();
  }

  // --- Water Ripple Rings around Hull Contact points ---
  function drawWaterContact(x, y, radX, radY, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = 'rgba(220, 245, 255, 0.38)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.ellipse(0, 0, radX, radY, 0, 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.ellipse(2, 4, radX + 6, radY + 3, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // Position the 3 sleek boats close to each other along the bank
  // Boat 1 (Mid-depth, upper right)
  drawWaterContact(340, 275, 105, 26, 0.28);
  drawSleekBoat({
    x: 340,
    y: 275,
    angle: 0.28,
    length: 200,
    beam: 46,
    woodTone: 'deepTeak'
  });

  // Boat 2 (Center, angled slightly parallel, sleek and close)
  drawWaterContact(295, 345, 112, 28, 0.24);
  drawSleekBoat({
    x: 295,
    y: 345,
    angle: 0.24,
    length: 215,
    beam: 49,
    woodTone: 'richMahogany'
  });

  // Boat 3 (Foreground, closest to viewer and the grassy bank)
  drawWaterContact(245, 420, 118, 30, 0.19);
  drawSleekBoat({
    x: 245,
    y: 420,
    angle: 0.19,
    length: 225,
    beam: 52,
    woodTone: 'darkWalnut'
  });

  // --- Coiled / Mooring Ropes linking to bank ---
  ctx.save();
  ctx.strokeStyle = '#c2a675';
  ctx.lineWidth = 1.8;
  ctx.lineCap = 'round';
  // Rope from Boat 3 bow to shore
  ctx.beginPath();
  ctx.moveTo(135, 400);
  ctx.bezierCurveTo(115, 410, 95, 430, 105, 455);
  ctx.stroke();

  // Rope from Boat 2 bow towards shore
  ctx.beginPath();
  ctx.moveTo(190, 320);
  ctx.bezierCurveTo(155, 340, 115, 370, 85, 395);
  ctx.stroke();

  // Rope from Boat 1 bow
  ctx.beginPath();
  ctx.moveTo(242, 250);
  ctx.bezierCurveTo(200, 275, 140, 320, 75, 360);
  ctx.stroke();

  // Wooden mooring post embedded in shore
  const postGrad = ctx.createLinearGradient(98, 430, 112, 455);
  postGrad.addColorStop(0, '#5a422d');
  postGrad.addColorStop(1, '#2c1e13');
  ctx.fillStyle = postGrad;
  ctx.beginPath();
  ctx.ellipse(106, 442, 4.5, 3, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(101.5, 442, 9, 18);
  // Post top ring
  ctx.fillStyle = '#836545';
  ctx.beginPath();
  ctx.ellipse(106, 442, 4, 2.2, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- Gentle surface ripples & serene water reflections across the lake ---
  ctx.save();
  for (let r = 0; r < 28; r++) {
    const rx = 180 + (r * 11) % 320;
    const ry = 160 + r * 12;
    const rlen = 25 + Math.sin(r * 4.3) * 18;
    ctx.strokeStyle = 'rgba(235, 250, 255, 0.28)';
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.moveTo(rx - rlen, ry);
    ctx.bezierCurveTo(rx - rlen * 0.5, ry - 1.2, rx + rlen * 0.5, ry + 1.2, rx + rlen, ry);
    ctx.stroke();
  }
  ctx.restore();

  // Soft atmospheric lens vignette / bloom
  const bloom = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  bloom.addColorStop(0, 'rgba(0,0,0,0)');
  bloom.addColorStop(1, 'rgba(2, 28, 45, 0.3)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, 512, 512);
}