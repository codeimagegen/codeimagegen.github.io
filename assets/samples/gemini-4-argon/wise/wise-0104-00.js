async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Helper for deterministic pseudo-randomness
  let seed = 42;
  const rand = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // --- 1. SKY & SUNSET ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 420);
  skyGrad.addColorStop(0.0, '#0f172a'); // Deep twilight blue
  skyGrad.addColorStop(0.3, '#1e3a5f');
  skyGrad.addColorStop(0.55, '#4a4e69');
  skyGrad.addColorStop(0.75, '#c96450'); // Warm sunset coral
  skyGrad.addColorStop(0.92, '#f2a65a'); // Golden orange
  skyGrad.addColorStop(1.0, '#ffe5a3'); // Bright horizon
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 420);

  // Sun glow
  const sunGrad = ctx.createRadialGradient(130, 380, 5, 130, 380, 260);
  sunGrad.addColorStop(0.0, 'rgba(255, 250, 220, 0.9)');
  sunGrad.addColorStop(0.2, 'rgba(255, 190, 100, 0.5)');
  sunGrad.addColorStop(0.5, 'rgba(220, 100, 70, 0.2)');
  sunGrad.addColorStop(1.0, 'rgba(220, 100, 70, 0.0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 420);

  // Stars in upper sky
  ctx.fillStyle = '#ffffff';
  for (let i = 0; i < 60; i++) {
    const x = rand() * 512;
    const y = rand() * 180;
    const r = rand() * 1.2;
    ctx.globalAlpha = rand() * 0.7 * (1 - y / 180);
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1.0;

  // Dramatic Clouds
  const drawCloud = (cx, cy, w, h, alpha, colorDark, colorLight) => {
    ctx.save();
    for (let i = 0; i < 15; i++) {
      const ox = (rand() - 0.5) * w;
      const oy = (rand() - 0.5) * h;
      const r = (w / 4) * (0.5 + rand() * 0.7);
      const grad = ctx.createRadialGradient(cx + ox, cy + oy + r * 0.3, r * 0.1, cx + ox, cy + oy, r);
      grad.addColorStop(0, colorDark);
      grad.addColorStop(0.7, colorLight);
      grad.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = grad;
      ctx.globalAlpha = alpha * (0.4 + rand() * 0.6);
      ctx.beginPath();
      ctx.arc(cx + ox, cy + oy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  };

  drawCloud(100, 260, 220, 30, 0.35, 'rgba(70, 50, 75, 0.8)', 'rgba(240, 140, 90, 0.5)');
  drawCloud(380, 210, 260, 40, 0.3, 'rgba(45, 50, 75, 0.8)', 'rgba(200, 110, 95, 0.4)');
  drawCloud(240, 320, 300, 25, 0.4, 'rgba(90, 50, 65, 0.7)', 'rgba(255, 180, 100, 0.6)');
  drawCloud(60, 140, 180, 35, 0.2, 'rgba(30, 40, 65, 0.8)', 'rgba(120, 90, 110, 0.3)');

  // --- 2. DISTANT SKYLINE & WATER ---
  // Distant Manhattan Silhouette
  ctx.fillStyle = '#2b253a';
  ctx.beginPath();
  ctx.moveTo(0, 415);
  let bx = 0;
  while (bx < 512) {
    const bw = 4 + rand() * 14;
    let bh = 5 + rand() * 25;
    if (bx > 20 && bx < 160) bh += rand() * 35; // Lower Manhattan cluster
    if (bx > 75 && bx < 82) bh = 85; // Spire
    if (bx > 360) bh *= 0.4; // Low Jersey/Brooklyn side
    ctx.lineTo(bx, 415 - bh);
    ctx.lineTo(bx + bw, 415 - bh);
    bx += bw + (rand() < 0.3 ? rand() * 4 : 0);
  }
  ctx.lineTo(512, 415);
  ctx.closePath();
  ctx.fill();

  // Spire antenna
  ctx.strokeStyle = '#2b253a';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(78.5, 330);
  ctx.lineTo(78.5, 310);
  ctx.stroke();

  // Tiny city lights
  ctx.fillStyle = '#ffdfa0';
  for (let i = 0; i < 120; i++) {
    const lx = rand() * 340;
    const ly = 385 + rand() * 28;
    if (rand() > 0.4) {
      ctx.globalAlpha = 0.2 + rand() * 0.6;
      ctx.fillRect(lx, ly, 1.2, 1.2);
    }
  }
  ctx.globalAlpha = 1.0;

  // Harbor Water
  const waterGrad = ctx.createLinearGradient(0, 412, 0, 512);
  waterGrad.addColorStop(0, '#4a3545');
  waterGrad.addColorStop(0.3, '#2b293d');
  waterGrad.addColorStop(0.7, '#161b2e');
  waterGrad.addColorStop(1, '#0b0f1c');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 412, 512, 100);

  // Water shimmer / reflections
  for (let y = 413; y < 512; y += 1.5) {
    const progress = (y - 412) / 100;
    const shimmerCount = 8;
    for (let i = 0; i < shimmerCount; i++) {
      const sx = 60 + rand() * 180 + (rand() - 0.5) * progress * 200;
      const sw = (4 + rand() * 25) * (1 + progress * 1.5);
      ctx.fillStyle = rand() > 0.5 ? 'rgba(255, 190, 110, 0.22)' : 'rgba(210, 100, 80, 0.18)';
      ctx.fillRect(sx, y, sw, 1 + progress);
    }
    // Dark wave troughs
    ctx.fillStyle = 'rgba(10, 15, 28, 0.35)';
    ctx.fillRect(rand() * 512, y, 20 + rand() * 60, 1);
  }

  // --- 3. PEDESTAL ---
  const drawPedestal = () => {
    const px = 290;
    const py = 375;

    // Base shadow/island
    ctx.fillStyle = '#181824';
    ctx.beginPath();
    ctx.moveTo(175, 512);
    ctx.lineTo(205, 470);
    ctx.lineTo(375, 470);
    ctx.lineTo(410, 512);
    ctx.closePath();
    ctx.fill();

    // Granite Pedestal Tiers
    const drawTier = (yTop, yBot, wTop, wBot) => {
      const grad = ctx.createLinearGradient(px - wBot / 2, yTop, px + wBot / 2, yTop);
      grad.addColorStop(0.0, '#9b7b6b'); // Warm sunlit edge
      grad.addColorStop(0.18, '#6e6568'); // Lit granite
      grad.addColorStop(0.45, '#454652'); // Mid shadow
      grad.addColorStop(1.0, '#252836'); // Deep shadow
      ctx.fillStyle = grad;

      ctx.beginPath();
      ctx.moveTo(px - wTop / 2, yTop);
      ctx.lineTo(px + wTop / 2, yTop);
      ctx.lineTo(px + wBot / 2, yBot);
      ctx.lineTo(px - wBot / 2, yBot);
      ctx.closePath();
      ctx.fill();

      // Horizontal stone courses
      ctx.strokeStyle = 'rgba(20, 20, 30, 0.35)';
      ctx.lineWidth = 0.7;
      for (let y = yTop + 4; y < yBot; y += 5) {
        ctx.beginPath();
        ctx.moveTo(px - wTop / 2, y);
        ctx.lineTo(px + wTop / 2, y);
        ctx.stroke();
      }
    };

    // Upper cornice
    drawTier(375, 383, 108, 114);
    // Colonnade section
    drawTier(383, 402, 100, 102);
    // Main shaft
    drawTier(402, 458, 106, 122);
    // Lower base
    drawTier(458, 485, 134, 152);
    // Star fort wall
    drawTier(485, 512, 175, 210);

    // Architectural details (arches / niches)
    ctx.fillStyle = '#1e202b';
    for (let i = -3; i <= 3; i++) {
      ctx.fillRect(px + i * 11 - 3, 386, 6, 13);
    }
    // Main shaft recessed panels
    ctx.fillStyle = 'rgba(25, 26, 38, 0.5)';
    ctx.fillRect(px - 32, 410, 24, 40);
    ctx.fillRect(px + 8, 410, 24, 40);

    // Rim highlight on left side of pedestal
    ctx.strokeStyle = 'rgba(255, 195, 135, 0.5)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(px - 54, 375);
    ctx.lineTo(px - 50, 383);
    ctx.lineTo(px - 51, 402);
    ctx.lineTo(px - 61, 458);
    ctx.lineTo(px - 67, 458);
    ctx.lineTo(px - 76, 485);
    ctx.stroke();
  };
  drawPedestal();

  // --- 4. STATUE OF LIBERTY (COPPER & VERDIGRIS PATINA) ---
  // Palette for aged copper (Verdigris + Warm Sun + Dark Bronze Shadows)
  const C = {
    rimSun: '#ffdfa0',      // Intense golden sunset rim light
    patinaHighlight: '#96e0c2', // Bright sunlit verdigris
    patinaLight: '#65b89a', // Classic oxidized copper green
    patinaMid: '#438f78',   // Midtone verdigris
    patinaDark: '#2a6053',  // Shadowed patina
    copperShadow: '#233c3b',// Deep bronze-green shadow
    darkCore: '#142427',    // Crevice / core shadow
    copperWarm: '#9c634f'   // Hints of semi-oxidized bronze in bounce light
  };

  // Helper to draw shaded organic/drapery polygons
  const drawSculptedForm = (points, gradCoords, colorStops, strokeColor = null, lineWidth = 1) => {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      const p = points[i];
      if (p.length === 2) {
        ctx.lineTo(p[0], p[1]);
      } else if (p.length === 4) {
        ctx.quadraticCurveTo(p[0], p[1], p[2], p[3]);
      } else if (p.length === 6) {
        ctx.bezierCurveTo(p[0], p[1], p[2], p[3], p[4], p[5]);
      }
    }
    ctx.closePath();

    if (gradCoords) {
      const grad = ctx.createLinearGradient(...gradCoords);
      for (const [stop, color] of colorStops) {
        grad.addColorStop(stop, color);
      }
      ctx.fillStyle = grad;
    } else {
      ctx.fillStyle = colorStops;
    }
    ctx.fill();

    if (strokeColor) {
      ctx.strokeStyle = strokeColor;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
    ctx.restore();
  };

  // --- 4A. CROWN RAYS (Back Layer) ---
  const headX = 285;
  const headY = 192;
  const rayAngles = [-152, -126, -100, -75, -50, -24, 2];
  const rayLengths = [42, 46, 48, 48, 46, 43, 38];

  rayAngles.forEach((deg, idx) => {
    const rad = (deg * Math.PI) / 180;
    const baseR = 19;
    const tipR = baseR + rayLengths[idx];
    const spread = 0.13;

    const bx1 = headX + Math.cos(rad - spread) * baseR;
    const by1 = headY + Math.sin(rad - spread) * baseR;
    const bx2 = headX + Math.cos(rad + spread) * baseR;
    const by2 = headY + Math.sin(rad + spread) * baseR;
    const tx = headX + Math.cos(rad) * tipR;
    const ty = headY + Math.sin(rad) * tipR;
    const mx = headX + Math.cos(rad) * (baseR + tipR) * 0.5;
    const my = headY + Math.sin(rad) * (baseR + tipR) * 0.5;

    // Left bevel of ray (lit)
    drawSculptedForm(
      [[bx1, by1], [tx, ty], [mx, my]],
      [bx1, by1, tx, ty],
      [[0, C.patinaLight], [0.7, C.patinaHighlight], [1, C.rimSun]]
    );
    // Right bevel of ray (shaded)
    drawSculptedForm(
      [[mx, my], [tx, ty], [bx2, by2]],
      [mx, my, bx2, by2],
      [[0, C.patinaMid], [1, C.copperShadow]]
    );
  });

  // --- 4B. RAISED RIGHT ARM & TORCH ---
  // Arm & Sleeve
  drawSculptedForm(
    [
      [252, 225], // Shoulder join
      [234, 195, 224, 155], // Outer left sleeve edge
      [220, 130, 214, 96],  // Wrist left
      [226, 94],            // Wrist right
      [234, 128, 246, 152], // Inner arm right
      [260, 175, 270, 215]  // Armpit/shoulder fold
    ],
    [214, 150, 260, 155],
    [
      [0.0, C.rimSun],
      [0.12, C.patinaHighlight],
      [0.45, C.patinaLight],
      [0.75, C.patinaDark],
      [1.0, C.darkCore]
    ]
  );

  // Draped sleeve folds on raised arm
  drawSculptedForm(
    [
      [224, 148],
      [218, 175, 232, 198],
      [245, 215, 264, 218],
      [256, 185, 242, 152]
    ],
    [220, 180, 260, 185],
    [
      [0.0, C.patinaHighlight],
      [0.35, C.patinaMid],
      [0.8, C.copperShadow],
      [1.0, C.darkCore]
    ]
  );

  // Sleeve deep folds (crevices)
  const armFolds = [
    [[226, 142], [235, 170], [248, 195]],
    [[232, 135], [242, 162], [255, 185]],
    [[222, 165], [232, 190], [244, 210]]
  ];
  ctx.lineCap = 'round';
  armFolds.forEach(f => {
    ctx.strokeStyle = C.darkCore;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(f[0][0], f[0][1]);
    ctx.quadraticCurveTo(f[1][0], f[1][1], f[2][0], f[2][1]);
    ctx.stroke();

    ctx.strokeStyle = C.patinaHighlight;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(f[0][0] - 1.5, f[0][1]);
    ctx.quadraticCurveTo(f[1][0] - 1.5, f[1][1], f[2][0] - 1.5, f[2][1]);
    ctx.stroke();
  });

  // Torch Handle & Hand
  drawSculptedForm(
    [[215, 108], [215, 76], [225, 76], [225, 108]],
    [215, 90, 225, 90],
    [[0, C.rimSun], [0.3, C.patinaLight], [0.8, C.copperShadow], [1, C.darkCore]]
  );
  // Hand fingers wrapped around handle
  for (let y = 86; y <= 96; y += 3.2) {
    ctx.fillStyle = C.patinaMid;
    ctx.beginPath();
    ctx.ellipse(220, y, 6.5, 2, -0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = C.patinaHighlight;
    ctx.beginPath();
    ctx.ellipse(217, y - 0.5, 3, 1.2, -0.1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Torch Gallery (Ornate Balustrade)
  drawSculptedForm(
    [[204, 76], [236, 76], [231, 82], [209, 82]],
    [204, 79, 236, 79],
    [[0, C.rimSun], [0.25, C.patinaHighlight], [0.6, C.patinaMid], [1, C.darkCore]]
  );
  drawSculptedForm(
    [[207, 68], [233, 68], [236, 76], [204, 76]],
    [204, 72, 236, 72],
    [[0, '#ffd27d'], [0.2, C.patinaHighlight], [0.5, C.patinaDark], [1, C.darkCore]]
  );
  // Gallery cutouts
  ctx.fillStyle = C.darkCore;
  for (let x = 209; x <= 229; x += 4) {
    ctx.fillRect(x, 70, 2, 4.5);
  }

  // --- 4C. TORCH FLAME (Beacon of Freedom) ---
  const fx = 220;
  const fy = 52;

  // Outer atmospheric light bloom
  const bloom1 = ctx.createRadialGradient(fx, fy, 4, fx, fy, 130);
  bloom1.addColorStop(0.0, 'rgba(255, 250, 200, 0.85)');
  bloom1.addColorStop(0.18, 'rgba(255, 200, 90, 0.55)');
  bloom1.addColorStop(0.45, 'rgba(255, 130, 40, 0.22)');
  bloom1.addColorStop(1.0, 'rgba(255, 90, 20, 0.0)');
  ctx.fillStyle = bloom1;
  ctx.beginPath();
  ctx.arc(fx, fy, 130, 0, Math.PI * 2);
  ctx.fill();

  // Subtle God-rays from the torch
  ctx.save();
  ctx.translate(fx, fy);
  for (let i = 0; i < 12; i++) {
    ctx.rotate((Math.PI * 2) / 12 + (rand() - 0.5) * 0.1);
    const rayG = ctx.createLinearGradient(0, 0, 140, 0);
    rayG.addColorStop(0, 'rgba(255, 240, 170, 0.22)');
    rayG.addColorStop(0.6, 'rgba(255, 170, 70, 0.06)');
    rayG.addColorStop(1, 'rgba(255, 140, 50, 0)');
    ctx.fillStyle = rayG;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(140, -10);
    ctx.lineTo(140, 10);
    ctx.closePath();
    ctx.fill();
  }
  ctx.restore();

  // Gilded copper flame sculpture + living light
  drawSculptedForm(
    [
      [210, 68],
      [204, 56, 211, 44],
      [215, 35, 224, 32, 228, 22], // Flame tip blown slightly right
      [231, 32, 228, 42],
      [236, 40, 234, 52],
      [235, 62, 230, 68]
    ],
    [208, 65, 232, 28],
    [
      [0.0, '#d48b28'],
      [0.3, '#ffcf54'],
      [0.65, '#fff3a8'],
      [1.0, '#ffffff']
    ]
  );

  // Inner hot core of flame
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(215, 66);
  ctx.quadraticCurveTo(212, 52, 223, 33);
  ctx.quadraticCurveTo(227, 50, 225, 66);
  ctx.closePath();
  ctx.fill();

  // --- 4D. TORSO, STOLA & PALLA (DRAPERY) ---
  // Main Body Silhouette Base
  drawSculptedForm(
    [
      [252, 218], // Right shoulder (viewer's left)
      [246, 255, 250, 300],
      [247, 340, 243, 376], // Bottom left hem
      [336, 376],           // Bottom right hem
      [332, 335, 334, 290],
      [340, 260, 326, 225], // Left arm/shoulder (viewer's right)
      [290, 215]
    ],
    [245, 290, 336, 290],
    [
      [0.0, C.patinaHighlight],
      [0.18, C.patinaLight],
      [0.52, C.patinaMid],
      [0.78, C.patinaDark],
      [0.92, C.copperShadow],
      [1.0, C.darkCore]
    ]
  );

  // --- 4E. HEAD, NECK & CROWN ---
  // Neck & Chin shadow
  drawSculptedForm(
    [
      [272, 206],
      [270, 224],
      [298, 226],
      [296, 206]
    ],
    [270, 215, 298, 215],
    [
      [0.0, C.rimSun],
      [0.2, C.patinaHighlight],
      [0.55, C.patinaMid],
      [0.85, C.darkCore],
      [1.0, C.copperShadow]
    ]
  );

  // Cast shadow of chin onto neck
  ctx.fillStyle = C.darkCore;
  ctx.beginPath();
  ctx.moveTo(275, 209);
  ctx.quadraticCurveTo(286, 217, 296, 211);
  ctx.quadraticCurveTo(286, 221, 274, 214);
  ctx.closePath();
  ctx.fill();

  // Classical Face Sculpture
  drawSculptedForm(
    [
      [271, 188], // Left temple
      [270, 201, 275, 209], // Left jaw
      [284, 214, 287, 214], // Chin
      [295, 209, 299, 200], // Right jaw
      [300, 188], // Right temple
      [285, 180]
    ],
    [270, 198, 300, 198],
    [
      [0.0, C.rimSun],
      [0.18, C.patinaHighlight],
      [0.48, C.patinaLight],
      [0.65, C.patinaDark],
      [0.9, C.copperShadow],
      [1.0, C.darkCore]
    ]
  );

  // Hair locks framing the face & neck
  drawSculptedForm(
    [[269, 189], [264, 202, 267, 218], [273, 215], [272, 195]],
    [265, 200, 273, 200],
    [[0, C.rimSun], [0.4, C.patinaLight], [1, C.darkCore]]
  );
  drawSculptedForm(
    [[299, 190], [305, 204, 303, 220], [296, 218], [297, 196]],
    [296, 205, 304, 205],
    [[0, C.patinaMid], [0.5, C.copperShadow], [1, C.darkCore]]
  );

  // Facial Features (Classical stern profile)
  // Brow shadow & Eye sockets
  ctx.fillStyle = C.darkCore;
  ctx.beginPath();
  ctx.ellipse(278, 195, 4, 2.2, 0.08, 0, Math.PI * 2);
  ctx.ellipse(291, 195.5, 4, 2.2, -0.08, 0, Math.PI * 2);
  ctx.fill();

  // Eyelids catch light
  ctx.strokeStyle = C.patinaHighlight;
  ctx.lineWidth = 0.9;
  ctx.beginPath();
  ctx.arc(278, 195, 2.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();
  ctx.strokeStyle = C.patinaMid;
  ctx.beginPath();
  ctx.arc(291, 195.5, 2.5, Math.PI * 1.1, Math.PI * 1.9);
  ctx.stroke();

  // Nose bridge (lit on left, shadow on right)
  drawSculptedForm(
    [[284, 193], [281.5, 202], [285, 203.5], [285.5, 193]],
    null,
    C.patinaHighlight
  );
  drawSculptedForm(
    [[285, 193], [285, 203.5], [288, 202], [286.5, 193]],
    null,
    C.darkCore
  );

  // Lips & Philtrum
  ctx.fillStyle = C.darkCore;
  ctx.beginPath();
  ctx.moveTo(279, 206.5);
  ctx.quadraticCurveTo(284.5, 205, 290, 206.8);
  ctx.quadraticCurveTo(284.5, 208, 279, 206.5);
  ctx.fill();

  // Lower lip highlight & chin dimple
  ctx.fillStyle = C.patinaHighlight;
  ctx.beginPath();
  ctx.ellipse(283.5, 208, 3, 1, 0, 0, Math.PI * 2);
  ctx.ellipse(283.5, 211.5, 2.5, 1.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Cheekbone & forehead highlights
  ctx.fillStyle = 'rgba(255, 230, 170, 0.35)';
  ctx.beginPath();
  ctx.ellipse(275, 200, 3, 4.5, -0.2, 0, Math.PI * 2);
  ctx.ellipse(279, 189, 5, 2.5, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Crown Band (Diadem with 25 windows)
  drawSculptedForm(
    [
      [267, 189],
      [285, 182, 303, 190],
      [305, 181],
      [285, 172, 265, 180]
    ],
    [265, 182, 305, 182],
    [
      [0.0, C.rimSun],
      [0.2, C.patinaHighlight],
      [0.55, C.patinaMid],
      [0.85, C.copperShadow],
      [1.0, C.darkCore]
    ],
    C.darkCore,
    0.8
  );

  // Crown Windows
  for (let i = -4; i <= 4; i++) {
    const t = (i + 4) / 8;
    const wx = 269 + t * 31;
    const wy = 185 - Math.sin(t * Math.PI) * 5;
    ctx.fillStyle = C.darkCore;
    ctx.fillRect(wx - 1.2, wy - 4, 2.2, 4.5);
    if (i < 1) {
      ctx.fillStyle = C.rimSun;
      ctx.fillRect(wx - 1.2, wy - 4, 0.6, 4.5);
    }
  }

  // Crown Top Hair Bun
  drawSculptedForm(
    [[271, 178], [285, 168, 299, 179], [285, 174, 271, 178]],
    [271, 174, 299, 174],
    [[0, C.patinaHighlight], [0.5, C.patinaMid], [1, C.darkCore]]
  );

  // --- 4F. COMPLEX DRAPERY FOLDS (Toga / Palla) ---
  // Diagonal sash across chest (from left shoulder to right hip)
  const sashFolds = [
    // Upper chest fold
    [
      [256, 220],
      [275, 245, 308, 258],
      [312, 268],
      [272, 255, 250, 232]
    ],
    // Main thick diagonal fold
    [
      [250, 232],
      [275, 260, 315, 274],
      [318, 292],
      [272, 278, 247, 250]
    ],
    // Waist / hip drape
    [
      [247, 250],
      [275, 282, 322, 298],
      [320, 318],
      [270, 300, 249, 275]
    ],
    // Lower sweeping fold
    [
      [249, 275],
      [275, 308, 318, 322],
      [310, 345],
      [268, 328, 248, 302]
    ]
  ];

  sashFolds.forEach((pts, i) => {
    drawSculptedForm(
      pts,
      [248, 240 + i * 22, 320, 265 + i * 22],
      [
        [0.0, C.rimSun],
        [0.12, C.patinaHighlight],
        [0.45, C.patinaLight],
        [0.78, C.patinaDark],
        [0.95, C.darkCore]
      ]
    );
  });

  // Vertical Flute Folds on Lower Robe (Stola)
  const verticalFolds = [
    { xTop: 254, xBot: 247, w: 9, lit: 1.0 },
    { xTop: 264, xBot: 258, w: 10, lit: 0.9 },
    { xTop: 275, xBot: 270, w: 11, lit: 0.8 },
    { xTop: 287, xBot: 284, w: 11, lit: 0.65 },
    { xTop: 299, xBot: 298, w: 12, lit: 0.5 },
    { xTop: 312, xBot: 313, w: 11, lit: 0.35 },
    { xTop: 324, xBot: 326, w: 10, lit: 0.2 }
  ];

  verticalFolds.forEach(vf => {
    const yStart = 295 + (vf.xTop - 254) * 0.45;
    const yEnd = 375;
    drawSculptedForm(
      [
        [vf.xTop, yStart],
        [vf.xTop + vf.w, yStart + 3],
        [vf.xBot + vf.w, yEnd],
        [vf.xBot, yEnd]
      ],
      [vf.xBot, yEnd, vf.xBot + vf.w, yEnd],
      [
        [0.0, vf.lit > 0.7 ? C.patinaHighlight : C.patinaLight],
        [0.35, vf.lit > 0.5 ? C.patinaLight : C.patinaMid],
        [0.75, C.copperShadow],
        [1.0, C.darkCore]
      ]
    );
  });

  // Deep shadow crevices between folds
  ctx.strokeStyle = C.darkCore;
  ctx.lineWidth = 1.8;
  const crevices = [
    [[252, 232], [280, 260], [316, 274]],
    [[248, 250], [280, 280], [320, 296]],
    [[249, 275], [278, 305], [318, 320]],
    [[249, 302], [275, 328], [308, 344]],
    [[268, 224], [274, 240], [286, 248]], // Chest V-folds
    [[282, 225], [286, 242], [298, 252]]
  ];
  crevices.forEach(c => {
    ctx.beginPath();
    ctx.moveTo(c[0][0], c[0][1]);
    ctx.quadraticCurveTo(c[1][0], c[1][1], c[2][0], c[2][1]);
    ctx.stroke();

    // Catch-light ridge right below the crevice
    ctx.save();
    ctx.strokeStyle = C.patinaHighlight;
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(c[0][0], c[0][1] + 2);
    ctx.quadraticCurveTo(c[1][0], c[1][1] + 2, c[2][0], c[2][1] + 1.5);
    ctx.stroke();
    ctx.restore();
  });

  // --- 4G. TABLET OF LAW (TABULA ANSATA) & LEFT ARM ---
  // Left shoulder & upper sleeve (viewer's right)
  drawSculptedForm(
    [
      [302, 220],
      [324, 226, 336, 252],
      [342, 275, 332, 292],
      [310, 285],
      [304, 250]
    ],
    [304, 255, 338, 255],
    [
      [0.0, C.patinaMid],
      [0.5, C.patinaDark],
      [0.85, C.copperShadow],
      [1.0, C.darkCore]
    ]
  );

  // Tablet (Tabula Ansata) held at left side
  // Front face of tablet (angled towards light)
  drawSculptedForm(
    [
      [298, 240], // Top-left corner
      [328, 232], // Top-right corner
      [340, 286], // Bottom-right corner
      [310, 294]  // Bottom-left corner
    ],
    [298, 260, 338, 260],
    [
      [0.0, C.patinaHighlight],
      [0.25, C.patinaLight],
      [0.7, C.patinaMid],
      [1.0, C.patinaDark]
    ],
    C.darkCore,
    1
  );

  // Side thickness of tablet (facing left, catching golden rim light!)
  drawSculptedForm(
    [
      [294, 242],
      [298, 240],
      [310, 294],
      [306, 296]
    ],
    [294, 242, 310, 294],
    [[0, C.rimSun], [0.5, C.patinaHighlight], [1, C.patinaLight]]
  );

  // Bottom thickness of tablet (in deep shadow)
  drawSculptedForm(
    [
      [306, 296],
      [310, 294],
      [340, 286],
      [336, 289]
    ],
    null,
    C.darkCore
  );

  // Engraved "JULY IV MDCCLXXVI" on Tablet
  ctx.save();
  ctx.translate(314, 258);
  ctx.rotate(-0.24);
  ctx.fillStyle = C.darkCore;
  ctx.font = 'bold 4.5px serif';
  ctx.fillText('JULY IV', -8, 0);
  ctx.font = 'bold 3.8px serif';
  ctx.fillText('MDCCLXXVI', -11, 6);
  ctx.restore();

  // Left Hand clasping the tablet edge
  drawSculptedForm(
    [
      [300, 266],
      [311, 264],
      [313, 276],
      [302, 278]
    ],
    [300, 270, 313, 270],
    [[0, C.rimSun], [0.3, C.patinaHighlight], [0.8, C.patinaDark], [1, C.darkCore]]
  );
  // Finger details on tablet
  ctx.strokeStyle = C.darkCore;
  ctx.lineWidth = 0.8;
  for (let fy = 267; fy <= 275; fy += 2.8) {
    ctx.beginPath();
    ctx.moveTo(301, fy);
    ctx.lineTo(312, fy - 1);
    ctx.stroke();
  }

  // --- 4H. STATUE BASE, BROKEN SHACKLES & FEET ---
  // Right foot peeking out at bottom right
  drawSculptedForm(
    [[312, 370], [324, 370], [326, 376], [310, 376]],
    [310, 373, 326, 373],
    [[0, C.patinaMid], [1, C.darkCore]]
  );

  // Broken shackle / chain links at feet (Symbol of abolition & freedom)
  ctx.strokeStyle = C.patinaLight;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(265, 374, 5, 2.5, 0.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(273, 375, 5, 2.5, -0.1, 0, Math.PI * 2);
  ctx.stroke();

  // Bronze plinth directly under statue
  drawSculptedForm(
    [[240, 375], [340, 375], [343, 380], [237, 380]],
    [237, 377, 343, 377],
    [[0, C.rimSun], [0.15, C.patinaLight], [0.5, C.copperShadow], [1, C.darkCore]]
  );

  // --- 5. COPPER VERDIGRIS TEXTURE & GOLDEN RIM LIGHTING ---
  // Subtle mottled copper patina texture over the statue
  ctx.save();
  for (let i = 0; i < 450; i++) {
    const tx = 215 + rand() * 125;
    const ty = 130 + rand() * 245;
    // Rough bounding check for statue body
    const inArm = tx < 260 && ty < 220 && tx > 215;
    const inBody = tx >= 246 && tx <= 335 && ty >= 180 && ty <= 375;
    if (inArm || inBody) {
      const isLeftLit = tx < 275;
      ctx.fillStyle = rand() > 0.5
        ? (isLeftLit ? 'rgba(180, 245, 215, 0.14)' : 'rgba(67, 143, 120, 0.14)')
        : 'rgba(20, 40, 42, 0.15)';
      ctx.beginPath();
      ctx.arc(tx, ty, 0.8 + rand() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Intense Sunset & Torch Rim-Light along the left contour of the statue
  ctx.save();
  ctx.strokeStyle = '#ffebb3';
  ctx.lineWidth = 1.6;
  ctx.shadowColor = '#ffae42';
  ctx.shadowBlur = 6;
  ctx.beginPath();
  // Arm rim
  ctx.moveTo(214.5, 96);
  ctx.quadraticCurveTo(220, 130, 224, 155);
  ctx.quadraticCurveTo(234, 195, 252, 222);
  // Shoulder & Robe rim
  ctx.moveTo(251, 220);
  ctx.quadraticCurveTo(246, 255, 249, 295);
  ctx.quadraticCurveTo(247, 340, 243, 375);
  ctx.stroke();
  ctx.restore();

  // --- 6. FOREGROUND ATMOSPHERE, BIRDS & POST-PROCESSING ---
  // Distant seagulls / birds soaring near the harbor
  const birds = [
    [145, 220, 5],
    [158, 212, 4],
    [136, 228, 3.5],
    [365, 165, 4.5],
    [378, 158, 3.5]
  ];
  ctx.strokeStyle = 'rgba(35, 30, 48, 0.75)';
  ctx.lineWidth = 1.2;
  birds.forEach(([bx, by, s]) => {
    ctx.beginPath();
    ctx.moveTo(bx - s, by + s * 0.3);
    ctx.quadraticCurveTo(bx - s * 0.4, by - s * 0.5, bx, by);
    ctx.quadraticCurveTo(bx + s * 0.4, by - s * 0.5, bx + s, by + s * 0.3);
    ctx.stroke();
  });

  // Warm atmospheric haze / sun flare across lower sky and pedestal
  const hazeGrad = ctx.createRadialGradient(140, 380, 20, 220, 360, 320);
  hazeGrad.addColorStop(0.0, 'rgba(255, 210, 130, 0.22)');
  hazeGrad.addColorStop(0.5, 'rgba(240, 130, 80, 0.10)');
  hazeGrad.addColorStop(1.0, 'rgba(240, 130, 80, 0.0)');
  ctx.fillStyle = hazeGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle cinematic vignette
  const vigGrad = ctx.createRadialGradient(256, 240, 180, 256, 256, 370);
  vigGrad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(0.7, 'rgba(10, 12, 22, 0.15)');
  vigGrad.addColorStop(1.0, 'rgba(5, 8, 18, 0.55)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, 512, 512);
}