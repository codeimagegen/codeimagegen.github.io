async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for reproducible fine details
  let seed = 42891;
  function rand() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }
  function noise1D(x) {
    const i = Math.floor(x);
    const f = x - i;
    const s = f * f * (3 - 2 * f);
    const r1 = Math.sin(i * 127.1) * 43758.5453;
    const r2 = Math.sin((i + 1) * 127.1) * 43758.5453;
    return (1 - s) * (r1 - Math.floor(r1)) + s * (r2 - Math.floor(r2));
  }

  // --- 1. SKY & DISTANT CLOUDS ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
  skyGrad.addColorStop(0.0, '#58738e');
  skyGrad.addColorStop(0.35, '#899fb3');
  skyGrad.addColorStop(0.65, '#c5b8ad');
  skyGrad.addColorStop(0.85, '#e4be9e');
  skyGrad.addColorStop(1.0, '#f2d1aa');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 260);

  // Soft scattered clouds
  function drawCloud(cx, cy, rx, ry, alpha, warm) {
    ctx.save();
    ctx.translate(cx, cy);
    const numPuffs = 12;
    for (let i = 0; i < numPuffs; i++) {
      const angle = (i / numPuffs) * Math.PI * 2;
      const dist = (rand() * 0.5 + 0.2);
      const px = Math.cos(angle) * rx * dist;
      const py = Math.sin(angle) * ry * dist * 0.6;
      const pr = (rand() * 0.4 + 0.6) * ry;

      const puffGrad = ctx.createRadialGradient(px, py - pr * 0.2, pr * 0.1, px, py, pr);
      if (warm) {
        puffGrad.addColorStop(0, `rgba(255, 235, 220, ${alpha})`);
        puffGrad.addColorStop(0.6, `rgba(220, 190, 180, ${alpha * 0.7})`);
        puffGrad.addColorStop(1, 'rgba(180, 180, 190, 0)');
      } else {
        puffGrad.addColorStop(0, `rgba(235, 240, 245, ${alpha * 0.85})`);
        puffGrad.addColorStop(0.5, `rgba(190, 200, 210, ${alpha * 0.5})`);
        puffGrad.addColorStop(1, 'rgba(160, 175, 190, 0)');
      }
      ctx.fillStyle = puffGrad;
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  drawCloud(100, 70, 110, 35, 0.45, false);
  drawCloud(240, 50, 130, 40, 0.4, false);
  drawCloud(390, 85, 120, 30, 0.45, true);
  drawCloud(160, 135, 90, 24, 0.5, true);
  drawCloud(340, 140, 140, 32, 0.6, true);
  drawCloud(460, 160, 80, 20, 0.55, true);
  drawCloud(70, 170, 95, 22, 0.5, true);

  // Distant winter hills and hazy tree-lines
  const distHills = ctx.createLinearGradient(0, 150, 0, 220);
  distHills.addColorStop(0, 'rgba(175, 178, 190, 0.5)');
  distHills.addColorStop(1, 'rgba(215, 208, 205, 0.9)');
  ctx.fillStyle = distHills;
  ctx.beginPath();
  ctx.moveTo(0, 205);
  for (let x = 0; x <= 512; x += 16) {
    const y = 188 + Math.sin(x * 0.015) * 6 + Math.cos(x * 0.03) * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(512, 230);
  ctx.lineTo(0, 230);
  ctx.closePath();
  ctx.fill();

  // Distant tiny hazy tree fringe
  ctx.fillStyle = 'rgba(130, 135, 150, 0.4)';
  for (let x = 0; x < 512; x += 4 + Math.floor(rand() * 5)) {
    const th = 6 + rand() * 12;
    const ty = 192 + Math.sin(x * 0.015) * 6;
    ctx.fillRect(x, ty - th, 2, th);
  }

  // --- 2. MIDGROUND ROLLING SNOW TERRAIN ---
  const terrainGrad = ctx.createLinearGradient(0, 180, 0, 310);
  terrainGrad.addColorStop(0, '#e5e9ee');
  terrainGrad.addColorStop(0.3, '#d8e0e8');
  terrainGrad.addColorStop(0.7, '#c9d4df');
  terrainGrad.addColorStop(1, '#a6b8c7');

  ctx.fillStyle = terrainGrad;
  ctx.beginPath();
  ctx.moveTo(0, 200);
  ctx.bezierCurveTo(120, 195, 260, 208, 512, 198);
  ctx.lineTo(512, 330);
  ctx.lineTo(0, 330);
  ctx.closePath();
  ctx.fill();

  // Warm sunlight rim on midground snow ridges
  ctx.strokeStyle = 'rgba(255, 235, 215, 0.6)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(0, 201);
  ctx.bezierCurveTo(120, 196, 260, 209, 512, 199);
  ctx.stroke();

  // Subtle snowdrifts shading behind farmhouse
  function drawDrift(x1, y1, cx, cy, x2, y2, color, strokeColor) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo(cx, cy, x2, y2);
    ctx.lineTo(x2, y2 + 25);
    ctx.lineTo(x1, y1 + 25);
    ctx.closePath();
    ctx.fill();

    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(cx, cy, x2, y2);
      ctx.stroke();
    }
  }
  drawDrift(0, 212, 160, 218, 300, 210, 'rgba(180, 195, 210, 0.4)', 'rgba(245, 240, 235, 0.5)');
  drawDrift(220, 216, 380, 222, 512, 212, 'rgba(170, 188, 205, 0.35)', 'rgba(250, 242, 236, 0.5)');

  // --- 3. BRICK FARMHOUSE ---
  // Position: Center-right midground (around x=180 to 360, y=160 to 245)
  const houseX = 185;
  const houseY = 175;
  const houseW = 160;
  const houseH = 68;

  // Cast shadow of the farmhouse onto snow
  ctx.fillStyle = 'rgba(120, 140, 165, 0.45)';
  ctx.beginPath();
  ctx.moveTo(houseX - 10, houseY + houseH + 2);
  ctx.lineTo(houseX + houseW + 25, houseY + houseH + 2);
  ctx.lineTo(houseX + houseW - 15, houseY + houseH + 24);
  ctx.lineTo(houseX - 35, houseY + houseH + 18);
  ctx.closePath();
  ctx.fill();

  // Left wing (recessed brick section)
  ctx.fillStyle = '#6e3025';
  ctx.fillRect(houseX, houseY + 15, 42, houseH - 15);
  // Left wing subtle brick texture
  for (let by = houseY + 17; by < houseY + houseH; by += 4) {
    ctx.strokeStyle = 'rgba(50, 20, 15, 0.35)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(houseX, by);
    ctx.lineTo(houseX + 42, by);
    ctx.stroke();
  }

  // Left wing roof
  ctx.fillStyle = '#42454b';
  ctx.beginPath();
  ctx.moveTo(houseX - 5, houseY + 15);
  ctx.lineTo(houseX + 21, houseY + 2);
  ctx.lineTo(houseX + 44, houseY + 15);
  ctx.closePath();
  ctx.fill();

  // Left wing roof snow
  ctx.fillStyle = '#edf2f7';
  ctx.beginPath();
  ctx.moveTo(houseX - 7, houseY + 15);
  ctx.quadraticCurveTo(houseX + 6, houseY + 6, houseX + 21, houseY + 1);
  ctx.quadraticCurveTo(houseX + 34, houseY + 7, houseX + 45, houseY + 15);
  ctx.lineTo(houseX + 43, houseY + 18);
  ctx.quadraticCurveTo(houseX + 30, houseY + 11, houseX + 21, houseY + 5);
  ctx.quadraticCurveTo(houseX + 6, houseY + 10, houseX - 5, houseY + 19);
  ctx.closePath();
  ctx.fill();

  // Main brick body
  const bodyX = houseX + 38;
  const bodyW = 120;
  const bodyH = houseH;
  const bodyGrad = ctx.createLinearGradient(bodyX, 0, bodyX + bodyW, 0);
  bodyGrad.addColorStop(0, '#752d21');
  bodyGrad.addColorStop(0.7, '#8e392b');
  bodyGrad.addColorStop(1, '#66271c');
  ctx.fillStyle = bodyGrad;
  ctx.fillRect(bodyX, houseY, bodyW, bodyH);

  // Brick rows texture
  ctx.lineWidth = 0.8;
  for (let by = houseY + 3; by < houseY + bodyH; by += 3.8) {
    ctx.strokeStyle = 'rgba(40, 15, 10, 0.4)';
    ctx.beginPath();
    ctx.moveTo(bodyX, by);
    ctx.lineTo(bodyX + bodyW, by);
    ctx.stroke();

    // Vertical brick joints
    const shift = (Math.floor(by) % 2) * 5;
    ctx.strokeStyle = 'rgba(230, 210, 200, 0.2)';
    for (let bx = bodyX + shift; bx < bodyX + bodyW; bx += 9) {
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx, by + 3.8);
      ctx.stroke();
    }
  }

  // Stone foundation base with snow accumulation
  ctx.fillStyle = '#484547';
  ctx.fillRect(bodyX, houseY + bodyH - 6, bodyW, 6);

  // Windows with warm amber interior glow & mullions
  function drawWindow(wx, wy, ww, wh) {
    // Window frame
    ctx.fillStyle = '#222326';
    ctx.fillRect(wx - 1.5, wy - 1.5, ww + 3, wh + 3);
    // Interior warm glow
    const wGrad = ctx.createLinearGradient(wx, wy, wx, wy + wh);
    wGrad.addColorStop(0, '#ffe49e');
    wGrad.addColorStop(0.6, '#f3af4a');
    wGrad.addColorStop(1, '#a65e23');
    ctx.fillStyle = wGrad;
    ctx.fillRect(wx, wy, ww, wh);

    // Glow halo onto brick
    ctx.fillStyle = 'rgba(255, 200, 120, 0.15)';
    ctx.fillRect(wx - 4, wy - 3, ww + 8, wh + 8);

    // Mullions (panes)
    ctx.strokeStyle = '#362b24';
    ctx.lineWidth = 1;
    ctx.beginPath();
    // vertical
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    // horizontal
    ctx.moveTo(wx, wy + wh * 0.4);
    ctx.lineTo(wx + ww, wy + wh * 0.4);
    ctx.moveTo(wx, wy + wh * 0.72);
    ctx.lineTo(wx + ww, wy + wh * 0.72);
    ctx.stroke();

    // Window sill snow
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(wx - 2, wy + wh - 1, ww + 4, 2.5);
  }

  // Draw 4 upstairs windows & 3 downstairs + front door
  drawWindow(bodyX + 14, houseY + 12, 11, 16);
  drawWindow(bodyX + 42, houseY + 12, 11, 16);
  drawWindow(bodyX + 70, houseY + 12, 11, 16);
  drawWindow(bodyX + 98, houseY + 12, 11, 16);

  drawWindow(bodyX + 14, houseY + 38, 12, 18);
  drawWindow(bodyX + 42, houseY + 38, 12, 18);
  drawWindow(bodyX + 98, houseY + 38, 12, 18);

  // Front door
  ctx.fillStyle = '#2b1b17';
  ctx.fillRect(bodyX + 69, houseY + 37, 14, 25);
  ctx.fillStyle = '#402720';
  ctx.fillRect(bodyX + 71, houseY + 39, 10, 22);
  // Transom window over door
  ctx.fillStyle = '#ffe094';
  ctx.fillRect(bodyX + 71, houseY + 34, 10, 3.5);

  // Door porch small canopy
  ctx.fillStyle = '#edf2f7';
  ctx.fillRect(bodyX + 66, houseY + 32, 20, 3);

  // TWO CHIMNEYS
  function drawChimney(cx, cy, cw, ch) {
    // Brick stem
    ctx.fillStyle = '#7a2d21';
    ctx.fillRect(cx, cy, cw, ch);
    // Dark side
    ctx.fillStyle = 'rgba(0, 0, 0, 0.25)';
    ctx.fillRect(cx + cw - 3, cy, 3, ch);
    // Brick bands
    ctx.strokeStyle = '#4e1911';
    ctx.lineWidth = 1;
    ctx.strokeRect(cx, cy, cw, ch);
    // Cap
    ctx.fillStyle = '#3c3534';
    ctx.fillRect(cx - 2, cy - 2, cw + 4, 3);
    // Cap snow
    ctx.fillStyle = '#f0f4f8';
    ctx.beginPath();
    ctx.roundRect(cx - 3, cy - 6, cw + 6, 5, 2);
    ctx.fill();

    // Subtle smoke wisp
    ctx.save();
    ctx.strokeStyle = 'rgba(230, 235, 240, 0.35)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(cx + cw * 0.5, cy - 6);
    ctx.bezierCurveTo(
      cx + cw * 0.5 - 5, cy - 25,
      cx + cw * 0.5 + 15, cy - 45,
      cx + cw * 0.5 + 25, cy - 70
    );
    ctx.stroke();
    ctx.restore();
  }

  // Left chimney & Right chimney
  drawChimney(bodyX + 10, houseY - 26, 11, 28);
  drawChimney(bodyX + bodyW - 20, houseY - 26, 11, 28);

  // Gabled farmhouse main roof
  const roofPeakY = houseY - 20;
  ctx.fillStyle = '#2f333a';
  ctx.beginPath();
  ctx.moveTo(bodyX - 8, houseY + 1);
  ctx.lineTo(bodyX + bodyW / 2, roofPeakY);
  ctx.lineTo(bodyX + bodyW + 8, houseY + 1);
  ctx.closePath();
  ctx.fill();

  // Thick snow blanket on the roof
  ctx.fillStyle = '#f5f8fb';
  ctx.beginPath();
  ctx.moveTo(bodyX - 10, houseY + 1);
  ctx.lineTo(bodyX + bodyW / 2, roofPeakY - 5);
  ctx.lineTo(bodyX + bodyW + 10, houseY + 1);
  // soft scalloped / irregular overhang
  ctx.quadraticCurveTo(bodyX + bodyW + 2, houseY + 6, bodyX + bodyW - 8, houseY + 4);
  ctx.quadraticCurveTo(bodyX + bodyW * 0.5, houseY + 7, bodyX + 20, houseY + 4);
  ctx.quadraticCurveTo(bodyX - 2, houseY + 7, bodyX - 10, houseY + 1);
  ctx.closePath();
  ctx.fill();

  // Roof snow highlight and shadow
  const roofShade = ctx.createLinearGradient(bodyX, roofPeakY, bodyX + bodyW, houseY);
  roofShade.addColorStop(0, 'rgba(255, 255, 255, 0.7)');
  roofShade.addColorStop(0.5, 'rgba(220, 230, 242, 0.2)');
  roofShade.addColorStop(1, 'rgba(160, 180, 205, 0.4)');
  ctx.fillStyle = roofShade;
  ctx.beginPath();
  ctx.moveTo(bodyX - 10, houseY + 1);
  ctx.lineTo(bodyX + bodyW / 2, roofPeakY - 5);
  ctx.lineTo(bodyX + bodyW + 10, houseY + 1);
  ctx.closePath();
  ctx.fill();

  // Small icicles hanging from the roof eaves
  ctx.fillStyle = 'rgba(230, 245, 255, 0.85)';
  for (let ix = bodyX - 6; ix < bodyX + bodyW + 6; ix += 4.5) {
    const iclen = 2 + (Math.sin(ix * 0.7) + 1) * 2.2;
    ctx.beginPath();
    ctx.moveTo(ix, houseY + 3.5);
    ctx.lineTo(ix + 1.2, houseY + 3.5 + iclen);
    ctx.lineTo(ix + 2.4, houseY + 3.5);
    ctx.fill();
  }

  // Snow piled at base of farmhouse
  ctx.fillStyle = '#ebf1f7';
  ctx.beginPath();
  ctx.moveTo(houseX - 12, houseY + houseH + 2);
  for (let sx = houseX - 12; sx <= bodyX + bodyW + 12; sx += 8) {
    const sy = houseY + houseH + 1 - Math.sin(sx * 0.2) * 2.5 - Math.cos(sx * 0.08) * 2;
    ctx.lineTo(sx, sy);
  }
  ctx.lineTo(bodyX + bodyW + 14, houseY + houseH + 7);
  ctx.lineTo(houseX - 12, houseY + houseH + 7);
  ctx.closePath();
  ctx.fill();

  // --- 4. LEAFLESS WINTER TREES WITH SNOW ---
  // Realistic fractal bare trees
  function drawBareTree(startX, startY, length, angle, branchWidth, depth) {
    ctx.save();
    ctx.translate(startX, startY);
    ctx.rotate(angle);

    // Bark gradient
    const barkGrad = ctx.createLinearGradient(0, 0, branchWidth, 0);
    barkGrad.addColorStop(0, '#2d241e');
    barkGrad.addColorStop(0.5, '#45382f');
    barkGrad.addColorStop(1, '#1e1814');
    ctx.fillStyle = barkGrad;

    // Draw branch segment
    ctx.beginPath();
    ctx.moveTo(-branchWidth / 2, 0);
    ctx.lineTo(-branchWidth * 0.35, -length);
    ctx.lineTo(branchWidth * 0.35, -length);
    ctx.lineTo(branchWidth / 2, 0);
    ctx.closePath();
    ctx.fill();

    // Snow sitting on tops of larger branches
    if (depth > 1 && Math.abs(angle) < 1.1) {
      ctx.fillStyle = 'rgba(240, 245, 252, 0.75)';
      ctx.fillRect(-branchWidth * 0.3, -length * 0.85, branchWidth * 0.5, length * 0.75);
    }

    if (depth > 0) {
      const numBranches = (depth === 1) ? 2 : (rand() > 0.25 ? 3 : 2);
      const subLen1 = length * (0.68 + rand() * 0.16);
      const subLen2 = length * (0.65 + rand() * 0.16);
      const spread = 0.38 + rand() * 0.15;

      drawBareTree(0, -length, subLen1, -spread + (rand() - 0.5) * 0.1, branchWidth * 0.65, depth - 1);
      drawBareTree(0, -length, subLen2, spread + (rand() - 0.5) * 0.1, branchWidth * 0.65, depth - 1);

      if (numBranches === 3) {
        const subLen3 = length * (0.55 + rand() * 0.2);
        drawBareTree(0, -length * 0.85, subLen3, (rand() - 0.5) * 0.3, branchWidth * 0.5, depth - 1);
      }
    }
    ctx.restore();
  }

  // Background trees (behind farmhouse)
  seed = 10423;
  drawBareTree(145, 208, 42, 0.05, 5, 4);
  drawBareTree(175, 202, 38, -0.05, 4.5, 4);
  drawBareTree(365, 205, 40, -0.08, 5, 4);
  drawBareTree(395, 212, 46, 0.08, 6, 5);

  // Prominent large bare trees (left & right flank)
  seed = 88412;
  // Majestic old oak on the left
  drawBareTree(65, 280, 72, 0.04, 11, 5);
  // Birch / elm cluster on the mid-left
  drawBareTree(115, 275, 55, -0.1, 7, 5);
  // Right side mature winter tree
  seed = 55219;
  drawBareTree(455, 270, 68, -0.06, 9.5, 5);
  drawBareTree(485, 285, 52, 0.12, 6.5, 4);

  // --- 5. RUSTIC WOODEN FENCE ---
  // Winding along the mid-ground snowfield toward the riverbank
  function drawFence() {
    const posts = [
      { x: 30, y: 285, h: 26 },
      { x: 75, y: 282, h: 25 },
      { x: 120, y: 279, h: 25 },
      { x: 165, y: 276, h: 24 },
      { x: 210, y: 273, h: 23 },
      { x: 255, y: 270, h: 22 },
      { x: 300, y: 267, h: 21 },
      { x: 345, y: 265, h: 20 },
      { x: 390, y: 263, h: 20 },
      { x: 435, y: 262, h: 20 }
    ];

    // Rails connecting posts
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#4e3b2b';
    for (let i = 0; i < posts.length - 1; i++) {
      const p1 = posts[i];
      const p2 = posts[i + 1];

      // Top rail
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y - p1.h * 0.8);
      ctx.quadraticCurveTo((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - p1.h * 0.75 + 1.5, p2.x, p2.y - p2.h * 0.8);
      ctx.stroke();

      // Bottom rail
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y - p1.h * 0.35);
      ctx.quadraticCurveTo((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - p1.h * 0.33 + 1.5, p2.x, p2.y - p2.h * 0.35);
      ctx.stroke();

      // Snow on top rail
      ctx.strokeStyle = '#f3f6fa';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y - p1.h * 0.8 - 1.5);
      ctx.quadraticCurveTo((p1.x + p2.x) / 2, (p1.y + p2.y) / 2 - p1.h * 0.75, p2.x, p2.y - p2.h * 0.8 - 1.5);
      ctx.stroke();
      ctx.lineWidth = 3;
      ctx.strokeStyle = '#4e3b2b';
    }

    // Fence Posts
    posts.forEach((p, idx) => {
      // Post cast shadow
      ctx.fillStyle = 'rgba(120, 140, 165, 0.4)';
      ctx.beginPath();
      ctx.moveTo(p.x - 2, p.y);
      ctx.lineTo(p.x - 14, p.y + 7);
      ctx.lineTo(p.x - 12, p.y + 9);
      ctx.lineTo(p.x + 2, p.y + 1);
      ctx.closePath();
      ctx.fill();

      // Wood post
      const postGrad = ctx.createLinearGradient(p.x - 2.5, 0, p.x + 2.5, 0);
      postGrad.addColorStop(0, '#533f2e');
      postGrad.addColorStop(0.7, '#3d2e22');
      postGrad.addColorStop(1, '#271c14');
      ctx.fillStyle = postGrad;
      ctx.fillRect(p.x - 2.5, p.y - p.h, 5, p.h);

      // Post top snow cap
      ctx.fillStyle = '#f8fbff';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y - p.h, 4.5, 2.8, 0, 0, Math.PI * 2);
      ctx.fill();

      // Little snow drift around base
      ctx.fillStyle = '#e8eff5';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 1, 6, 2.5, 0, 0, Math.PI * 2);
      ctx.fill();
    });
  }
  drawFence();

  // --- 6. RIVERBANK AND SNOW COVER ABOVE WATER ---
  const bankGrad = ctx.createLinearGradient(0, 290, 0, 340);
  bankGrad.addColorStop(0, '#c7d5e2');
  bankGrad.addColorStop(0.5, '#adc0d1');
  bankGrad.addColorStop(1, '#8196a8');

  ctx.fillStyle = bankGrad;
  ctx.beginPath();
  ctx.moveTo(0, 310);
  ctx.bezierCurveTo(140, 295, 320, 318, 512, 305);
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();

  // Bank snow overhang with soft blue-grey shadows
  ctx.fillStyle = 'rgba(110, 130, 155, 0.45)';
  ctx.beginPath();
  ctx.moveTo(0, 325);
  for (let bx = 0; bx <= 512; bx += 10) {
    const by = 320 + Math.sin(bx * 0.035) * 4 + Math.cos(bx * 0.08) * 3;
    ctx.lineTo(bx, by + 5);
  }
  ctx.lineTo(512, 335);
  ctx.lineTo(0, 335);
  ctx.closePath();
  ctx.fill();

  // --- 7. TRANQUIL FROZEN WATERWAY (FOREGROUND) ---
  const waterTop = 328;
  const iceGrad = ctx.createLinearGradient(0, waterTop, 0, 512);
  iceGrad.addColorStop(0.0, '#7a93a6');
  iceGrad.addColorStop(0.2, '#5d798e');
  iceGrad.addColorStop(0.5, '#4f6c7e');
  iceGrad.addColorStop(0.8, '#435f70');
  iceGrad.addColorStop(1.0, '#364f5f');
  ctx.fillStyle = iceGrad;
  ctx.fillRect(0, waterTop, 512, 512 - waterTop);

  // Reflections of warm sky & sunset on ice surface
  const skyReflect = ctx.createLinearGradient(0, waterTop, 0, 480);
  skyReflect.addColorStop(0.0, 'rgba(240, 205, 175, 0.4)');
  skyReflect.addColorStop(0.35, 'rgba(215, 185, 170, 0.25)');
  skyReflect.addColorStop(0.7, 'rgba(160, 185, 205, 0.15)');
  skyReflect.addColorStop(1.0, 'rgba(100, 135, 160, 0)');
  ctx.fillStyle = skyReflect;
  ctx.fillRect(0, waterTop, 512, 512 - waterTop);

  // House reflection in the frozen waterway (diffuse, glassy)
  ctx.save();
  ctx.globalAlpha = 0.18;
  ctx.fillStyle = '#8e392b';
  ctx.fillRect(houseX + 45, waterTop + 4, 110, 35);
  // Warm window glow reflection streaks
  ctx.fillStyle = '#ffcf70';
  ctx.fillRect(houseX + 58, waterTop + 2, 14, 45);
  ctx.fillRect(houseX + 86, waterTop + 2, 14, 40);
  ctx.fillRect(houseX + 142, waterTop + 2, 14, 38);
  ctx.restore();

  // Ice Cracks and Fractures
  function drawIceCrack(x1, y1, segments, length, angle) {
    ctx.save();
    ctx.strokeStyle = 'rgba(225, 240, 255, 0.55)';
    ctx.lineWidth = 1.2;
    let cx = x1;
    let cy = y1;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    for (let i = 0; i < segments; i++) {
      const step = length * (0.6 + rand() * 0.8);
      angle += (rand() - 0.5) * 0.8;
      cx += Math.cos(angle) * step;
      cy += Math.sin(angle) * step * 0.4; // flatter perspective
      ctx.lineTo(cx, cy);
    }
    ctx.stroke();

    // Deep fracture darker inner hairline
    ctx.strokeStyle = 'rgba(30, 50, 65, 0.4)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.restore();
  }

  seed = 94821;
  drawIceCrack(80, 370, 6, 18, 0.2);
  drawIceCrack(220, 420, 8, 22, -0.4);
  drawIceCrack(360, 385, 7, 20, 0.5);
  drawIceCrack(150, 465, 9, 25, 0.1);
  drawIceCrack(390, 470, 6, 20, -0.3);

  // Snow Patches & Windblown Drifts across the Ice
  function drawIceSnowDrift(cx, cy, rx, ry, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    const sGrad = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
    sGrad.addColorStop(0, 'rgba(235, 243, 250, 0.85)');
    sGrad.addColorStop(0.6, 'rgba(215, 230, 242, 0.55)');
    sGrad.addColorStop(1, 'rgba(180, 205, 225, 0)');
    ctx.fillStyle = sGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  drawIceSnowDrift(70, 345, 65, 14, -0.05);
  drawIceSnowDrift(280, 360, 95, 16, 0.04);
  drawIceSnowDrift(440, 348, 80, 15, -0.03);
  drawIceSnowDrift(170, 410, 110, 20, 0.02);
  drawIceSnowDrift(360, 435, 130, 22, -0.04);
  drawIceSnowDrift(90, 485, 90, 18, 0.06);

  // Translucent air bubbles trapped in ice
  ctx.fillStyle = 'rgba(240, 250, 255, 0.45)';
  for (let b = 0; b < 120; b++) {
    const bx = rand() * 512;
    const by = waterTop + 10 + rand() * (500 - waterTop);
    const br = 0.6 + rand() * 1.8;
    ctx.beginPath();
    ctx.arc(bx, by, br, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 8. FROZEN REEDS & CATTAILS ALONG WATER BANK ---
  function drawReeds(baseX, baseY, count, height) {
    for (let i = 0; i < count; i++) {
      const rx = baseX + (rand() - 0.5) * 28;
      const ry = baseY + (rand() - 0.5) * 6;
      const rh = height * (0.7 + rand() * 0.6);
      const bend = (rand() - 0.5) * 12;

      // Stem
      ctx.strokeStyle = rand() > 0.4 ? '#61533e' : '#82745d';
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + bend * 0.5, ry - rh * 0.5, rx + bend, ry - rh);
      ctx.stroke();

      // Frost/Snow tip
      ctx.strokeStyle = 'rgba(245, 250, 255, 0.7)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(rx + bend * 0.7, ry - rh * 0.7);
      ctx.lineTo(rx + bend, ry - rh);
      ctx.stroke();

      // Cattail head on some
      if (rand() > 0.65) {
        ctx.strokeStyle = '#3d281a';
        ctx.lineWidth = 2.8;
        ctx.beginPath();
        ctx.moveTo(rx + bend * 0.75, ry - rh * 0.75);
        ctx.lineTo(rx + bend * 0.95, ry - rh * 0.95);
        ctx.stroke();
      }
    }
  }

  seed = 63914;
  drawReeds(35, 335, 35, 45);
  drawReeds(130, 332, 25, 38);
  drawReeds(320, 336, 30, 35);
  drawReeds(485, 334, 40, 48);

  // --- 9. FOREGROUND SNOW CORNERS (CAMERA LEVEL) ---
  // Lower left snow mound
  const fgGradLeft = ctx.createLinearGradient(0, 460, 110, 512);
  fgGradLeft.addColorStop(0, '#ebf2f8');
  fgGradLeft.addColorStop(0.5, '#cfdce8');
  fgGradLeft.addColorStop(1, '#97abba');
  ctx.fillStyle = fgGradLeft;
  ctx.beginPath();
  ctx.moveTo(-10, 512);
  ctx.lineTo(-10, 465);
  ctx.quadraticCurveTo(60, 460, 140, 512);
  ctx.closePath();
  ctx.fill();

  // Edge light on foreground mound
  ctx.strokeStyle = 'rgba(255, 245, 235, 0.8)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(-10, 465);
  ctx.quadraticCurveTo(60, 460, 140, 512);
  ctx.stroke();

  // Foreground reeds on bottom-left mound
  drawReeds(45, 478, 20, 50);

  // Lower right foreground snowbank
  const fgGradRight = ctx.createLinearGradient(512, 470, 410, 512);
  fgGradRight.addColorStop(0, '#eaf1f8');
  fgGradRight.addColorStop(0.6, '#cbd9e5');
  fgGradRight.addColorStop(1, '#8ea3b5');
  ctx.fillStyle = fgGradRight;
  ctx.beginPath();
  ctx.moveTo(522, 512);
  ctx.lineTo(522, 475);
  ctx.quadraticCurveTo(450, 480, 390, 512);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = 'rgba(255, 245, 235, 0.7)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(522, 475);
  ctx.quadraticCurveTo(450, 480, 390, 512);
  ctx.stroke();
  drawReeds(465, 485, 18, 42);

  // --- 10. ATMOSPHERIC WINTER GLOW & VIGNETTE ---
  // Soft warm sunset bleed on the top-right / horizon
  const sunGlow = ctx.createRadialGradient(380, 170, 10, 380, 170, 260);
  sunGlow.addColorStop(0, 'rgba(255, 230, 195, 0.22)');
  sunGlow.addColorStop(0.5, 'rgba(255, 210, 175, 0.08)');
  sunGlow.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle cool winter atmospheric vignette
  const vignette = ctx.createRadialGradient(256, 256, 200, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(25, 40, 60, 0.22)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}