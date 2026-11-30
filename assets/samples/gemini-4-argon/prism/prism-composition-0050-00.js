async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for deterministic realistic details
  let seed = 421337;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. SKY & CLOUDS ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 260);
  skyGrad.addColorStop(0, '#5a7b9c');
  skyGrad.addColorStop(0.5, '#8eaec9');
  skyGrad.addColorStop(0.85, '#c9dbe8');
  skyGrad.addColorStop(1, '#e6dec8'); // subtle warm horizon glow
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 260);

  // Soft scattered winter clouds
  function drawCloud(cx, cy, w, h, opacity) {
    for (let i = 0; i < 35; i++) {
      const angle = rand() * Math.PI * 2;
      const dist = rand() * 0.5;
      const px = cx + Math.cos(angle) * w * dist;
      const py = cy + Math.sin(angle) * h * dist;
      const r = randRange(15, 45) * (1 - dist * 0.5);

      const grad = ctx.createRadialGradient(px, py - r * 0.2, r * 0.1, px, py, r);
      grad.addColorStop(0, `rgba(252, 250, 247, ${opacity})`);
      grad.addColorStop(0.5, `rgba(225, 232, 240, ${opacity * 0.6})`);
      grad.addColorStop(1, 'rgba(200, 215, 230, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  drawCloud(110, 65, 160, 45, 0.25);
  drawCloud(370, 50, 200, 50, 0.28);
  drawCloud(240, 115, 220, 40, 0.2);
  drawCloud(60, 140, 140, 30, 0.18);
  drawCloud(450, 125, 150, 35, 0.22);

  // --- 2. DISTANT HILLS & TREELINE ---
  // Far snowy hill
  ctx.beginPath();
  ctx.moveTo(0, 230);
  ctx.bezierCurveTo(150, 210, 320, 220, 512, 205);
  ctx.lineTo(512, 280);
  ctx.lineTo(0, 280);
  ctx.closePath();
  const farHillGrad = ctx.createLinearGradient(0, 205, 0, 260);
  farHillGrad.addColorStop(0, '#d8e3ee');
  farHillGrad.addColorStop(1, '#b6c7d9');
  ctx.fillStyle = farHillGrad;
  ctx.fill();

  // Distant misty forestline
  for (let x = 0; x < 512; x += 3) {
    const h = 12 + Math.sin(x * 0.04) * 6 + rand() * 10;
    const base = 222 - (x / 512) * 12 + Math.sin(x * 0.02) * 4;
    ctx.strokeStyle = `rgba(110, 125, 142, ${randRange(0.25, 0.55)})`;
    ctx.lineWidth = randRange(1, 2.5);
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + randRange(-2, 2), base - h);
    ctx.stroke();
  }

  // --- 3. TREE GENERATOR ---
  function drawBareTree(x, y, len, angle, width, depth, maxDepth, tint) {
    if (depth > maxDepth || len < 2) return;

    const endX = x + Math.cos(angle) * len;
    const endY = y + Math.sin(angle) * len;
    const midX = (x + endX) / 2 + randRange(-len * 0.08, len * 0.08);
    const midY = (y + endY) / 2 + randRange(-len * 0.08, len * 0.08);

    // Main branch bark
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(midX, midY, endX, endY);
    ctx.strokeStyle = tint;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Subtle snow resting on top of thicker horizontal-ish branches
    if (width > 1.8 && Math.abs( Math.cos(angle) ) > 0.35) {
      ctx.beginPath();
      ctx.moveTo(x, y - width * 0.35);
      ctx.quadraticCurveTo(midX, midY - width * 0.35, endX, endY - width * 0.35);
      ctx.strokeStyle = 'rgba(235, 245, 255, 0.75)';
      ctx.lineWidth = width * 0.45;
      ctx.stroke();
    }

    const subBranches = depth === 0 ? 3 : (rand() > 0.25 ? 2 : 3);
    for (let i = 0; i < subBranches; i++) {
      const spread = randRange(0.22, 0.58) * (i % 2 === 0 ? 1 : -1) + randRange(-0.1, 0.1);
      const newAngle = angle + spread;
      const newLen = len * randRange(0.66, 0.82);
      const newWidth = Math.max(0.4, width * randRange(0.62, 0.74));
      drawBareTree(endX, endY, newLen, newAngle, newWidth, depth + 1, maxDepth, tint);
    }
  }

  // Background trees behind farmhouse
  drawBareTree(155, 232, 34, -Math.PI / 2 + 0.05, 5.5, 0, 6, '#4c4749');
  drawBareTree(205, 228, 28, -Math.PI / 2 - 0.05, 4.5, 0, 5, '#544f52');
  drawBareTree(390, 225, 38, -Math.PI / 2 + 0.08, 6.5, 0, 6, '#484346');
  drawBareTree(445, 235, 44, -Math.PI / 2 - 0.04, 7.5, 0, 6, '#3e383b');

  // --- 4. BRICK FARMHOUSE WITH TWO CHIMNEYS ---
  // Chimney Smoke (drawn behind chimneys/roof)
  function drawSmoke(startX, startY) {
    for (let i = 0; i < 28; i++) {
      const t = i / 28;
      const sx = startX + Math.pow(t, 1.4) * 55 + Math.sin(t * 9) * 4;
      const sy = startY - t * 75;
      const r = 4 + t * 24;
      const alpha = (1 - t) * 0.16;
      const grad = ctx.createRadialGradient(sx, sy, 1, sx, sy, r);
      grad.addColorStop(0, `rgba(235, 240, 246, ${alpha})`);
      grad.addColorStop(1, 'rgba(235, 240, 246, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  drawSmoke(226, 134);
  drawSmoke(335, 132);

  // Brick texture helper
  function drawBrickRegion(pathFn, baseColor, isShaded) {
    ctx.save();
    ctx.beginPath();
    pathFn();
    ctx.clip();

    ctx.fillStyle = baseColor;
    ctx.fillRect(180, 120, 220, 150);

    // Mortar & individual bricks
    const bw = 7, bh = 3.5;
    for (let y = 125; y < 260; y += bh) {
      const rowOffset = (Math.floor(y / bh) % 2) * (bw / 2);
      for (let x = 185; x < 395; x += bw) {
        const shade = rand();
        if (isShaded) {
          ctx.fillStyle = shade < 0.35 ? '#4d2520' : (shade < 0.7 ? '#5c2e28' : '#6b3830');
        } else {
          ctx.fillStyle = shade < 0.35 ? '#7c3b32' : (shade < 0.7 ? '#8f473d' : '#a1564b');
        }
        ctx.fillRect(x + rowOffset + 0.4, y + 0.4, bw - 0.8, bh - 0.8);
      }
    }

    // Subtle weathering & snow frost near bottom
    const frostGrad = ctx.createLinearGradient(0, 225, 0, 248);
    frostGrad.addColorStop(0, 'rgba(215, 228, 240, 0)');
    frostGrad.addColorStop(1, 'rgba(215, 228, 240, 0.45)');
    ctx.fillStyle = frostGrad;
    ctx.fillRect(180, 220, 220, 35);

    ctx.restore();
  }

  // Left Chimney (on gable peak)
  drawBrickRegion(() => {
    ctx.rect(219, 134, 14, 42);
  }, '#8a7b75', false);
  // Chimney shadow side
  ctx.fillStyle = 'rgba(30, 15, 20, 0.35)';
  ctx.fillRect(219, 134, 4, 42);
  // Snow cap on Left Chimney
  ctx.fillStyle = '#f2f7fc';
  ctx.beginPath();
  ctx.roundRect(217, 131, 18, 4, 2);
  ctx.fill();

  // Right Chimney (on ridge)
  drawBrickRegion(() => {
    ctx.rect(328, 132, 15, 45);
  }, '#8a7b75', false);
  ctx.fillStyle = 'rgba(30, 15, 20, 0.35)';
  ctx.fillRect(328, 132, 5, 45);
  // Snow cap on Right Chimney
  ctx.fillStyle = '#f2f7fc';
  ctx.beginPath();
  ctx.roundRect(326, 129, 19, 4, 2);
  ctx.fill();

  // Left Gable Wall (in shadow)
  drawBrickRegion(() => {
    ctx.moveTo(195, 192);
    ctx.lineTo(226, 154);
    ctx.lineTo(257, 192);
    ctx.lineTo(257, 244);
    ctx.lineTo(195, 244);
    ctx.closePath();
  }, '#6e5c5b', true);

  // Front Main Wall (lit by soft winter light)
  drawBrickRegion(() => {
    ctx.moveTo(257, 192);
    ctx.lineTo(366, 190);
    ctx.lineTo(366, 244);
    ctx.lineTo(257, 244);
    ctx.closePath();
  }, '#9e8884', false);

  // Small Side Annex / Porch on right
  drawBrickRegion(() => {
    ctx.rect(366, 205, 24, 38);
  }, '#8c7672', false);

  // Under-eave shadows
  ctx.fillStyle = 'rgba(25, 20, 30, 0.45)';
  ctx.fillRect(257, 191, 109, 4);
  ctx.beginPath();
  ctx.moveTo(195, 193);
  ctx.lineTo(226, 155);
  ctx.lineTo(257, 193);
  ctx.lineTo(257, 196);
  ctx.lineTo(226, 159);
  ctx.lineTo(195, 196);
  ctx.fill();

  // Snow-covered Main Roof
  const roofGrad = ctx.createLinearGradient(250, 152, 275, 195);
  roofGrad.addColorStop(0, '#ffffff');
  roofGrad.addColorStop(0.65, '#eef5fc');
  roofGrad.addColorStop(1, '#cddbe8');
  ctx.fillStyle = roofGrad;
  ctx.beginPath();
  ctx.moveTo(226, 152);
  ctx.lineTo(342, 150);
  ctx.quadraticCurveTo(356, 172, 371, 192);
  ctx.lineTo(255, 194);
  ctx.quadraticCurveTo(240, 173, 226, 152);
  ctx.closePath();
  ctx.fill();

  // Snow overhang lip on main roof + icicles
  ctx.strokeStyle = '#b4c6d8';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(254, 194);
  ctx.lineTo(371, 192);
  ctx.stroke();

  // Gable roof edge snow trim (left side)
  ctx.beginPath();
  ctx.moveTo(191, 194);
  ctx.lineTo(226, 151);
  ctx.lineTo(257, 194);
  ctx.strokeStyle = '#dce7f2';
  ctx.lineWidth = 4.5;
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(191, 192);
  ctx.lineTo(226, 149);
  ctx.lineTo(257, 192);
  ctx.strokeStyle = '#ffffff';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // Annex Roof Snow
  ctx.fillStyle = '#edf4fb';
  ctx.beginPath();
  ctx.moveTo(365, 193);
  ctx.lineTo(385, 193);
  ctx.lineTo(393, 207);
  ctx.lineTo(365, 207);
  ctx.closePath();
  ctx.fill();

  // Windows & Door Helper
  function drawWindow(wx, wy, ww, wh, warmGlow, hasShutters) {
    // Shutters
    if (hasShutters) {
      ctx.fillStyle = '#2d3b36';
      ctx.fillRect(wx - 4.5, wy, 4, wh);
      ctx.fillRect(wx + ww + 0.5, wy, 4, wh);
    }
    // Outer trim
    ctx.fillStyle = '#e5ecf2';
    ctx.fillRect(wx - 1.5, wy - 1.5, ww + 3, wh + 3);

    // Glass pane
    if (warmGlow) {
      const glow = ctx.createRadialGradient(wx + ww / 2, wy + wh / 2, 1, wx + ww / 2, wy + wh / 2, ww);
      glow.addColorStop(0, '#ffefc2');
      glow.addColorStop(0.55, '#f5b358');
      glow.addColorStop(1, '#8c5230');
      ctx.fillStyle = glow;
    } else {
      const refl = ctx.createLinearGradient(wx, wy, wx + ww, wy + wh);
      refl.addColorStop(0, '#2a3b4c');
      refl.addColorStop(0.5, '#48627a');
      refl.addColorStop(1, '#1e2b38');
      ctx.fillStyle = refl;
    }
    ctx.fillRect(wx, wy, ww, wh);

    // Muntins (crossbars)
    ctx.strokeStyle = '#e5ecf2';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.moveTo(wx, wy + wh / 2);
    ctx.lineTo(wx + ww, wy + wh / 2);
    ctx.stroke();

    // Snow on windowsill
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(wx - 2.5, wy + wh, ww + 5, 3, 1.5);
    ctx.fill();
  }

  // Gable attic window & ground windows
  drawWindow(221, 171, 10, 13, false, false);
  drawWindow(207, 202, 12, 17, false, false);
  drawWindow(232, 202, 12, 17, true, false);

  // Front facade windows (with cosy warm interior light)
  drawWindow(273, 202, 14, 19, true, true);
  drawWindow(317, 202, 14, 19, true, true);
  drawWindow(344, 202, 14, 19, false, true);
  drawWindow(373, 213, 10, 14, false, false);

  // Wooden Front Door
  ctx.fillStyle = '#dce4ec';
  ctx.fillRect(295.5, 212.5, 14, 29);
  ctx.fillStyle = '#4a2c21';
  ctx.fillRect(297, 214, 11, 27);
  // Door window
  ctx.fillStyle = '#f7c97e';
  ctx.fillRect(299, 216, 7, 7);
  // Small porch overhang above door
  ctx.fillStyle = '#5c4b47';
  ctx.fillRect(292, 209, 21, 3);
  ctx.fillStyle = '#f2f7fc';
  ctx.beginPath();
  ctx.moveTo(291, 209);
  ctx.lineTo(302.5, 204);
  ctx.lineTo(314, 209);
  ctx.closePath();
  ctx.fill();

  // Tiny icicles along front roof eave
  ctx.fillStyle = 'rgba(230, 242, 255, 0.8)';
  for (let ix = 258; ix < 368; ix += randRange(4, 9)) {
    const ilen = randRange(3, 8);
    ctx.beginPath();
    ctx.moveTo(ix - 1, 193);
    ctx.lineTo(ix + 1, 193);
    ctx.lineTo(ix, 193 + ilen);
    ctx.closePath();
    ctx.fill();
  }

  // Dormer window on main roof
  ctx.fillStyle = '#7c3b32';
  ctx.fillRect(295, 167, 16, 15);
  drawWindow(298, 170, 10, 11, false, false);
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(293, 168);
  ctx.lineTo(303, 159);
  ctx.lineTo(313, 168);
  ctx.closePath();
  ctx.fill();

  // --- 5. MIDGROUND SNOW DRIFTS & SHRUBS ---
  // Snowdrifts nestled against the base of the farmhouse
  ctx.fillStyle = '#e3edf7';
  ctx.beginPath();
  ctx.moveTo(180, 244);
  ctx.quadraticCurveTo(225, 234, 265, 241);
  ctx.quadraticCurveTo(315, 235, 405, 242);
  ctx.lineTo(405, 255);
  ctx.lineTo(180, 255);
  ctx.closePath();
  ctx.fill();

  // Midground rolling snow slope down to the frozen river
  const midSnowGrad = ctx.createLinearGradient(0, 225, 0, 355);
  midSnowGrad.addColorStop(0, '#f7faff');
  midSnowGrad.addColorStop(0.45, '#e5eff8');
  midSnowGrad.addColorStop(1, '#c8daec');
  ctx.fillStyle = midSnowGrad;
  ctx.beginPath();
  ctx.moveTo(0, 228);
  ctx.bezierCurveTo(130, 236, 260, 233, 512, 235);
  ctx.lineTo(512, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  // Soft blue shadow undulations on the snowfield
  function drawSnowShadow(x, y, w, h, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const grad = ctx.createRadialGradient(0, 0, 5, 0, 0, w);
    grad.addColorStop(0, 'rgba(168, 190, 216, 0.45)');
    grad.addColorStop(1, 'rgba(168, 190, 216, 0)');
    ctx.fillStyle = grad;
    ctx.scale(1, h / w);
    ctx.beginPath();
    ctx.arc(0, 0, w, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawSnowShadow(230, 262, 95, 18, 0.05);
  drawSnowShadow(380, 275, 130, 24, -0.06);
  drawSnowShadow(110, 290, 140, 28, 0.12);
  drawSnowShadow(290, 305, 110, 20, -0.04);

  // Subtle warm window light spilled onto the snow in front of the house
  function drawSnowLight(lx, ly) {
    const glow = ctx.createRadialGradient(lx, ly, 2, lx, ly, 28);
    glow.addColorStop(0, 'rgba(255, 220, 155, 0.28)');
    glow.addColorStop(1, 'rgba(255, 220, 155, 0)');
    ctx.fillStyle = glow;
    ctx.save();
    ctx.translate(lx, ly);
    ctx.scale(1.6, 0.45);
    ctx.beginPath();
    ctx.arc(0, 0, 28, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  drawSnowLight(278, 247);
  drawSnowLight(322, 247);

  // --- 6. SURROUNDING LEAFLESS TREES & WINTER BUSHES ---
  // Dry winter bushes around house corners
  function drawBush(bx, by, scale) {
    for (let i = 0; i < 18; i++) {
      const a = -Math.PI * 0.15 - rand() * Math.PI * 0.7;
      const len = randRange(8, 22) * scale;
      ctx.strokeStyle = rand() > 0.5 ? '#4a3d3b' : '#63534f';
      ctx.lineWidth = randRange(0.6, 1.4);
      ctx.beginPath();
      ctx.moveTo(bx + randRange(-4, 4), by);
      ctx.quadraticCurveTo(
        bx + Math.cos(a) * len * 0.5 + randRange(-3, 3),
        by + Math.sin(a) * len * 0.5,
        bx + Math.cos(a) * len,
        by + Math.sin(a) * len
      );
      ctx.stroke();
    }
    // Clump of snow on bush
    ctx.fillStyle = 'rgba(242, 248, 255, 0.85)';
    ctx.beginPath();
    ctx.ellipse(bx, by - 6 * scale, 10 * scale, 4 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  drawBush(188, 245, 1.1);
  drawBush(256, 245, 0.85);
  drawBush(392, 244, 1.2);
  drawBush(412, 247, 0.9);

  // Prominent leafless oak/maple trees flanking the farmhouse
  // Cast shadows on snow first
  function drawTreeShadow(tx, ty, length, spread) {
    const grad = ctx.createLinearGradient(tx, ty, tx + length, ty + 18);
    grad.addColorStop(0, 'rgba(135, 158, 186, 0.45)');
    grad.addColorStop(1, 'rgba(135, 158, 186, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.moveTo(tx - 3, ty);
    ctx.lineTo(tx + length, ty + 14 - spread);
    ctx.lineTo(tx + length, ty + 14 + spread);
    ctx.lineTo(tx + 3, ty);
    ctx.closePath();
    ctx.fill();
  }

  drawTreeShadow(78, 268, 110, 18);
  drawTreeShadow(132, 252, 85, 14);
  drawTreeShadow(438, 258, 75, 15);

  // Left hero tree
  drawBareTree(78, 268, 56, -Math.PI / 2 + 0.06, 10.5, 0, 7, '#2f292b');
  // Mid-left tree
  drawBareTree(132, 252, 42, -Math.PI / 2 - 0.04, 7.5, 0, 6, '#3b3436');
  // Right hero tree
  drawBareTree(438, 258, 50, -Math.PI / 2 - 0.07, 9.0, 0, 7, '#332c2e');
  // Far right edge tree
  drawBareTree(495, 275, 58, -Math.PI / 2 - 0.15, 11.0, 0, 6, '#292325');

  // Snow mounds at tree bases
  function drawBaseMound(tx, ty, r) {
    ctx.fillStyle = '#e9f2fa';
    ctx.beginPath();
    ctx.ellipse(tx, ty + 1, r, r * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawBaseMound(78, 268, 14);
  drawBaseMound(132, 252, 10);
  drawBaseMound(438, 258, 12);

  // --- 7. WOODEN FENCE ---
  function drawFenceLine(points) {
    // Draw rails first
    for (let i = 0; i < points.length - 1; i++) {
      const p1 = points[i];
      const p2 = points[i + 1];

      for (let r = 0; r < 2; r++) {
        const yOff1 = p1.h * (0.32 + r * 0.36);
        const yOff2 = p2.h * (0.32 + r * 0.36);

        // Rail wood
        ctx.strokeStyle = '#524139';
        ctx.lineWidth = Math.max(1.5, p1.w * 0.48);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y - yOff1);
        ctx.lineTo(p2.x, p2.y - yOff2);
        ctx.stroke();

        // Top snow lining the rail
        ctx.strokeStyle = '#f5f9fd';
        ctx.lineWidth = Math.max(1, p1.w * 0.26);
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y - yOff1 - p1.w * 0.22);
        ctx.lineTo(p2.x, p2.y - yOff2 - p2.w * 0.22);
        ctx.stroke();
      }
    }

    // Draw posts and post shadows
    for (let i = 0; i < points.length; i++) {
      const p = points[i];
      const lean = randRange(-1.8, 1.8);

      // Post shadow on snow
      ctx.strokeStyle = 'rgba(140, 165, 192, 0.5)';
      ctx.lineWidth = p.w * 0.9;
      ctx.beginPath();
      ctx.moveTo(p.x, p.y);
      ctx.lineTo(p.x + p.h * 0.9, p.y + p.h * 0.22);
      ctx.stroke();

      // Wooden post body
      ctx.beginPath();
      ctx.moveTo(p.x - p.w / 2, p.y);
      ctx.lineTo(p.x - p.w / 2 + lean, p.y - p.h);
      ctx.lineTo(p.x + p.w / 2 + lean, p.y - p.h);
      ctx.lineTo(p.x + p.w / 2, p.y);
      ctx.closePath();
      const postGrad = ctx.createLinearGradient(p.x - p.w / 2, 0, p.x + p.w / 2, 0);
      postGrad.addColorStop(0, '#382a24');
      postGrad.addColorStop(0.6, '#59453c');
      postGrad.addColorStop(1, '#6e574c');
      ctx.fillStyle = postGrad;
      ctx.fill();

      // Cushion of snow on top of post
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(p.x + lean, p.y - p.h, p.w * 0.68, p.w * 0.38, 0, 0, Math.PI * 2);
      ctx.fill();

      // Small snow cuff at post base
      ctx.fillStyle = '#e5eff9';
      ctx.beginPath();
      ctx.ellipse(p.x, p.y + 1, p.w * 0.9, p.w * 0.35, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Left fence curving down from near the trees toward the riverbank
  const leftFence = [
    { x: 12,  y: 308, h: 36, w: 6.5 },
    { x: 56,  y: 296, h: 33, w: 5.8 },
    { x: 98,  y: 284, h: 30, w: 5.2 },
    { x: 138, y: 274, h: 27, w: 4.6 },
    { x: 175, y: 265, h: 24, w: 4.1 },
    { x: 208, y: 258, h: 21, w: 3.6 }
  ];
  drawFenceLine(leftFence);

  // Right fence running past the other side of the pasture
  const rightFence = [
    { x: 325, y: 262, h: 21, w: 3.6 },
    { x: 365, y: 269, h: 24, w: 4.1 },
    { x: 408, y: 278, h: 27, w: 4.7 },
    { x: 454, y: 288, h: 31, w: 5.3 },
    { x: 502, y: 299, h: 34, w: 6.0 }
  ];
  drawFenceLine(rightFence);

  // --- 8. TRANQUIL FROZEN WATERWAY IN FOREGROUND ---
  // Define the winding river banks
  function topBankY(x) {
    return 332 + Math.sin(x * 0.011 + 0.5) * 18 + Math.cos(x * 0.025) * 6;
  }
  function leftBankX(y) {
    // Bottom-left foreground snow bank encroaching onto the waterway
    const t = Math.max(0, (y - 385) / 127);
    return t * 185 + Math.sin(y * 0.04) * 12;
  }
  function rightBankX(y) {
    // Bottom-right snow bank
    const t = Math.max(0, (y - 410) / 102);
    return 512 - t * 145 + Math.cos(y * 0.05) * 10;
  }

  // Clip & render the frozen ice surface
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, topBankY(0));
  for (let x = 0; x <= 512; x += 8) {
    ctx.lineTo(x, topBankY(x));
  }
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.clip();

  // Base ice gradient reflecting the winter sky
  const iceGrad = ctx.createLinearGradient(0, 315, 0, 512);
  iceGrad.addColorStop(0, '#7c98b3');
  iceGrad.addColorStop(0.25, '#9ab4cc');
  iceGrad.addColorStop(0.6, '#7d9cb8');
  iceGrad.addColorStop(1, '#587591');
  ctx.fillStyle = iceGrad;
  ctx.fillRect(0, 310, 512, 202);

  // Soft vertical reflections of farmhouse, warm windows, and trees on the ice
  function drawIceReflection(rx, w, topY, botY, color) {
    const grad = ctx.createLinearGradient(0, topY, 0, botY);
    grad.addColorStop(0, color);
    grad.addColorStop(1, 'rgba(120, 145, 170, 0)');
    ctx.fillStyle = grad;
    for (let y = topY; y < botY; y += 2.5) {
      const ripple = Math.sin(y * 0.25 + rx) * (2 + (y - topY) * 0.04);
      ctx.fillRect(rx - w / 2 + ripple, y, w, 2);
    }
  }

  // Brick house reflection
  drawIceReflection(295, 115, 325, 435, 'rgba(130, 82, 76, 0.22)');
  // Warm window glow reflections on the ice
  drawIceReflection(278, 14, 330, 420, 'rgba(255, 205, 130, 0.28)');
  drawIceReflection(322, 14, 330, 420, 'rgba(255, 205, 130, 0.28)');
  // Dark tree reflections
  drawIceReflection(78, 35, 325, 440, 'rgba(55, 50, 58, 0.22)');
  drawIceReflection(438, 35, 325, 440, 'rgba(55, 50, 58, 0.22)');

  // Frosted surface striations (horizontal wind-blown ice glaze)
  for (let i = 0; i < 160; i++) {
    const iy = randRange(320, 510);
    const ix = randRange(0, 512);
    const iw = randRange(25, 130);
    ctx.strokeStyle = `rgba(225, 238, 250, ${randRange(0.08, 0.24)})`;
    ctx.lineWidth = randRange(0.6, 2.2);
    ctx.beginPath();
    ctx.moveTo(ix, iy);
    ctx.lineTo(ix + iw, iy);
    ctx.stroke();
  }

  // Realistic hairline ice fractures / cracks
  for (let c = 0; c < 11; c++) {
    let cx = randRange(60, 450);
    let cy = randRange(345, 495);
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    const steps = 6 + Math.floor(rand() * 6);
    for (let s = 0; s < steps; s++) {
      cx += randRange(12, 32) * (rand() > 0.3 ? 1 : -1);
      cy += randRange(-5, 9);
      ctx.lineTo(cx, cy);
    }
    ctx.strokeStyle = 'rgba(235, 245, 255, 0.42)';
    ctx.lineWidth = randRange(0.5, 1.1);
    ctx.stroke();
  }

  // Patches of blown snow resting on top of the frozen waterway
  function drawIceSnowPatch(px, py, pw, ph) {
    ctx.fillStyle = '#e6f0fa';
    ctx.beginPath();
    ctx.ellipse(px, py, pw, ph, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#f7fbff';
    ctx.beginPath();
    ctx.ellipse(px - pw * 0.1, py - ph * 0.15, pw * 0.85, ph * 0.75, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawIceSnowPatch(195, 378, 38, 6);
  drawIceSnowPatch(365, 405, 52, 8);
  drawIceSnowPatch(260, 448, 65, 10);
  drawIceSnowPatch(145, 430, 32, 5);
  drawIceSnowPatch(390, 470, 48, 7);

  ctx.restore();

  // --- 9. SNOWY RIVERBANKS, ROCKS & FROSTED REEDS ---
  // Far bank overhanging snow lip & shadow onto the ice
  ctx.beginPath();
  ctx.moveTo(0, topBankY(0) + 5);
  for (let x = 0; x <= 512; x += 8) {
    ctx.lineTo(x, topBankY(x) + 5);
  }
  ctx.strokeStyle = 'rgba(70, 92, 115, 0.55)';
  ctx.lineWidth = 5;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, topBankY(0) + 2);
  for (let x = 0; x <= 512; x += 8) {
    ctx.lineTo(x, topBankY(x) + 2);
  }
  ctx.strokeStyle = '#a9bfd6';
  ctx.lineWidth = 4;
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(0, topBankY(0));
  for (let x = 0; x <= 512; x += 8) {
    ctx.lineTo(x, topBankY(x));
  }
  ctx.strokeStyle = '#f2f7fd';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Foreground Left Snow Bank
  ctx.beginPath();
  ctx.moveTo(0, 385);
  for (let y = 385; y <= 512; y += 8) {
    ctx.lineTo(leftBankX(y), y);
  }
  ctx.lineTo(0, 512);
  ctx.closePath();
  const fgBankGradL = ctx.createLinearGradient(0, 385, 160, 512);
  fgBankGradL.addColorStop(0, '#f4f9ff');
  fgBankGradL.addColorStop(0.65, '#dce8f5');
  fgBankGradL.addColorStop(1, '#bdd0e4');
  ctx.fillStyle = fgBankGradL;
  ctx.fill();

  // Rim shadow on left bank edge
  ctx.beginPath();
  for (let y = 385; y <= 512; y += 6) {
    const bx = leftBankX(y);
    if (y === 385) ctx.moveTo(bx, y);
    else ctx.lineTo(bx, y);
  }
  ctx.strokeStyle = '#9bb3cc';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Foreground Right Snow Bank
  ctx.beginPath();
  ctx.moveTo(512, 410);
  for (let y = 410; y <= 512; y += 8) {
    ctx.lineTo(rightBankX(y), y);
  }
  ctx.lineTo(512, 512);
  ctx.closePath();
  const fgBankGradR = ctx.createLinearGradient(512, 410, 370, 512);
  fgBankGradR.addColorStop(0, '#f4f9ff');
  fgBankGradR.addColorStop(0.7, '#dae7f4');
  fgBankGradR.addColorStop(1, '#b9cde2');
  ctx.fillStyle = fgBankGradR;
  ctx.fill();

  ctx.beginPath();
  for (let y = 410; y <= 512; y += 6) {
    const bx = rightBankX(y);
    if (y === 410) ctx.moveTo(bx, y);
    else ctx.lineTo(bx, y);
  }
  ctx.strokeStyle = '#9bb3cc';
  ctx.lineWidth = 3.5;
  ctx.stroke();

  // Snow-capped stones along the frozen water's edge
  function drawSnowyRock(rx, ry, rw, rh) {
    // Dark wet rock base
    ctx.fillStyle = '#3e444c';
    ctx.beginPath();
    ctx.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2);
    ctx.fill();
    // Snow cap on rock
    ctx.fillStyle = '#f2f7fc';
    ctx.beginPath();
    ctx.ellipse(rx, ry - rh * 0.35, rw * 0.92, rh * 0.65, 0, Math.PI, Math.PI * 2);
    ctx.fill();
  }

  drawSnowyRock(75, 348, 11, 5.5);
  drawSnowyRock(92, 352, 7, 4);
  drawSnowyRock(425, 326, 13, 6);
  drawSnowyRock(152, 478, 16, 8);
  drawSnowyRock(382, 488, 14, 7);

  // Dry winter reeds & cattails poking through the snow banks
  function drawReedClump(cx, cy, count, scale) {
    for (let i = 0; i < count; i++) {
      const rx = cx + randRange(-14, 14) * scale;
      const ry = cy + randRange(-4, 4) * scale;
      const h = randRange(24, 52) * scale;
      const lean = randRange(-14, 14) * scale;

      // Stem
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.quadraticCurveTo(rx + lean * 0.4, ry - h * 0.5, rx + lean, ry - h);
      ctx.strokeStyle = rand() > 0.4 ? '#8a7356' : '#6e583f';
      ctx.lineWidth = randRange(0.8, 1.5) * scale;
      ctx.stroke();

      // Frost highlight on stem
      ctx.beginPath();
      ctx.moveTo(rx - 0.5, ry - h * 0.3);
      ctx.lineTo(rx + lean, ry - h);
      ctx.strokeStyle = 'rgba(240, 248, 255, 0.55)';
      ctx.lineWidth = 0.6 * scale;
      ctx.stroke();

      // Occasional cattail seed head
      if (rand() > 0.65) {
        const tx = rx + lean * 0.78;
        const ty = ry - h * 0.78;
        ctx.strokeStyle = '#473323';
        ctx.lineWidth = 3.2 * scale;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(tx, ty);
        ctx.lineTo(tx + lean * 0.15, ty - 7 * scale);
        ctx.stroke();
      }
    }
  }

  // Far bank reeds
  drawReedClump(48, 344, 14, 0.75);
  drawReedClump(315, 322, 11, 0.65);
  drawReedClump(455, 330, 15, 0.75);

  // Foreground bank reeds (larger, framing the view)
  drawReedClump(38, 425, 18, 1.1);
  drawReedClump(118, 472, 22, 1.25);
  drawReedClump(465, 455, 18, 1.15);
  drawReedClump(405, 498, 16, 1.2);

  // --- 10. ATMOSPHERIC DEPTH & SPARKLING SNOW TEXTURE ---
  // Fine snow sparkles on foreground banks
  for (let i = 0; i < 220; i++) {
    const sx = randRange(0, 512);
    const sy = randRange(235, 512);
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 255, 255, 0.75)' : 'rgba(180, 205, 230, 0.45)';
    ctx.fillRect(sx, sy, 1.2, 1.2);
  }

  // Subtle winter vignette & cohesive color grade
  const vignette = ctx.createRadialGradient(256, 240, 180, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(255, 255, 255, 0)');
  vignette.addColorStop(1, 'rgba(35, 55, 78, 0.18)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}