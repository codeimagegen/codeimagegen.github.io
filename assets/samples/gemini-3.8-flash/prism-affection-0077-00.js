async function render(stage) {
  const width = 512;
  const height = 512;
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Pseudo-random number generator with seed
  let seed = 42;
  function random() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // --- 1. DEEP ARCTIC SKY GRADIENT ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, height * 0.7);
  skyGrad.addColorStop(0.0, '#02050e');
  skyGrad.addColorStop(0.3, '#040d1a');
  skyGrad.addColorStop(0.6, '#061722');
  skyGrad.addColorStop(1.0, '#0a232a');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, width, height);

  // --- 2. STARS FIELD ---
  const starCount = 350;
  for (let i = 0; i < starCount; i++) {
    const sx = random() * width;
    const sy = random() * (height * 0.65);
    const sz = random() * 1.5 + 0.3;
    const alpha = random() * 0.8 + 0.2;
    const starGlow = ctx.createRadialGradient(sx, sy, 0, sx, sy, sz * 2);
    starGlow.addColorStop(0, `rgba(255, 255, 255, ${alpha})`);
    starGlow.addColorStop(0.5, `rgba(200, 240, 255, ${alpha * 0.5})`);
    starGlow.addColorStop(1, 'rgba(200, 240, 255, 0)');
    ctx.fillStyle = starGlow;
    ctx.beginPath();
    ctx.arc(sx, sy, sz * 2, 0, Math.PI * 2);
    ctx.fill();
  }

  // Large twinkling stars
  const brightStars = [
    { x: 120, y: 70 }, { x: 380, y: 50 }, { x: 450, y: 120 },
    { x: 80, y: 140 }, { x: 260, y: 40 }, { x: 310, y: 95 }
  ];
  brightStars.forEach(s => {
    ctx.save();
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.lineWidth = 0.75;
    ctx.beginPath();
    ctx.moveTo(s.x - 4, s.y); ctx.lineTo(s.x + 4, s.y);
    ctx.moveTo(s.x, s.y - 4); ctx.lineTo(s.x, s.y + 4);
    ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(s.x, s.y, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  });

  // --- 3. AURORA BOREALIS (Multi-layered wavy curtains) ---
  const auroraCanvas = document.createElement('canvas');
  auroraCanvas.width = width;
  auroraCanvas.height = height;
  const actx = auroraCanvas.getContext('2d');

  function drawAuroraCurtain(baseY, amp, freq, colorStop1, colorStop2, colorStop3, rayHeight, speedOffset) {
    const steps = 140;
    const sliceWidth = width / steps;

    for (let i = 0; i < steps; i++) {
      const x = i * sliceWidth;
      // Multi-sine wave for organic folding curtain
      const wave = Math.sin(i * freq + speedOffset) * amp +
                   Math.cos(i * freq * 0.5 + speedOffset * 1.3) * (amp * 0.6) +
                   Math.sin(i * 0.08 - speedOffset) * (amp * 0.3);

      const yTop = baseY + wave;
      const curRayH = rayHeight * (0.8 + 0.4 * Math.sin(i * 0.15 + speedOffset));

      const grad = actx.createLinearGradient(x, yTop + curRayH, x, yTop - curRayH * 0.3);
      grad.addColorStop(0.0, 'rgba(0, 0, 0, 0)');
      grad.addColorStop(0.2, colorStop1); // intense emerald base
      grad.addColorStop(0.55, colorStop2); // teal/cyan mid
      grad.addColorStop(0.85, colorStop3); // violet/magenta top
      grad.addColorStop(1.0, 'rgba(0, 0, 0, 0)');

      actx.fillStyle = grad;
      actx.fillRect(x, yTop - curRayH * 0.3, sliceWidth + 1.2, curRayH * 1.3);
    }
  }

  // Draw 4 interwoven aurora ribbons with different hues and elevations
  actx.globalCompositeOperation = 'lighter';
  drawAuroraCurtain(180, 35, 0.04, 'rgba(34, 255, 160, 0.4)', 'rgba(0, 220, 255, 0.25)', 'rgba(168, 60, 255, 0.15)', 130, 1.2);
  drawAuroraCurtain(140, 45, 0.032, 'rgba(20, 255, 140, 0.45)', 'rgba(0, 255, 200, 0.3)', 'rgba(190, 80, 255, 0.25)', 160, 2.7);
  drawAuroraCurtain(110, 50, 0.025, 'rgba(50, 255, 120, 0.3)', 'rgba(20, 180, 255, 0.2)', 'rgba(230, 70, 220, 0.2)', 190, 4.1);
  drawAuroraCurtain(220, 25, 0.05, 'rgba(0, 255, 180, 0.35)', 'rgba(0, 190, 230, 0.2)', 'rgba(120, 50, 220, 0.1)', 100, 0.5);

  // Aurora vertical ray fluting (streaks)
  actx.globalCompositeOperation = 'source-atop';
  for (let x = 0; x < width; x += 3) {
    const rayStrength = Math.pow(Math.sin(x * 0.1) * Math.cos(x * 0.03), 2);
    if (rayStrength > 0.2) {
      actx.fillStyle = `rgba(255, 255, 255, ${rayStrength * 0.12})`;
      actx.fillRect(x, 0, 2, height * 0.7);
    }
  }

  // Blend aurora to main canvas
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.drawImage(auroraCanvas, 0, 0);
  ctx.restore();

  // Subtle ethereal atmospheric glow from aurora over entire sky
  const skyAuroraGlow = ctx.createRadialGradient(256, 160, 20, 256, 160, 280);
  skyAuroraGlow.addColorStop(0, 'rgba(25, 240, 150, 0.15)');
  skyAuroraGlow.addColorStop(0.6, 'rgba(10, 150, 180, 0.08)');
  skyAuroraGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = skyAuroraGlow;
  ctx.fillRect(0, 0, width, height);

  // --- 4. DISTANT JAGGED MOUNTAINS ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 310);
  const mountainPoints = [
    [0, 310], [40, 290], [75, 260], [95, 275], [130, 245], [165, 270],
    [210, 230], [250, 265], [290, 240], [330, 275], [375, 235],
    [415, 260], [460, 225], [490, 250], [512, 240], [512, 360], [0, 360]
  ];
  for (let i = 1; i < mountainPoints.length; i++) {
    ctx.lineTo(mountainPoints[i][0], mountainPoints[i][1]);
  }
  ctx.closePath();
  const mtnGrad = ctx.createLinearGradient(0, 220, 0, 340);
  mtnGrad.addColorStop(0, '#071822');
  mtnGrad.addColorStop(1, '#020b12');
  ctx.fillStyle = mtnGrad;
  ctx.fill();

  // Mountain highlights catching aurora along ridges
  ctx.strokeStyle = 'rgba(70, 230, 180, 0.25)';
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(40, 290); ctx.lineTo(75, 260); ctx.lineTo(85, 270);
  ctx.moveTo(105, 260); ctx.lineTo(130, 245); ctx.lineTo(145, 260);
  ctx.moveTo(185, 250); ctx.lineTo(210, 230); ctx.lineTo(230, 250);
  ctx.moveTo(350, 255); ctx.lineTo(375, 235); ctx.lineTo(395, 250);
  ctx.moveTo(435, 240); ctx.lineTo(460, 225); ctx.lineTo(475, 240);
  ctx.stroke();
  ctx.restore();

  // --- 5. TIERED SNOW DRIFT TERRAIN ---
  function drawSnowDune(yStart, control1, control2, yEnd, baseColor, highlightColor) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, yStart);
    ctx.bezierCurveTo(control1[0], control1[1], control2[0], control2[1], width, yEnd);
    ctx.lineTo(width, height);
    ctx.lineTo(0, height);
    ctx.closePath();

    const dGrad = ctx.createLinearGradient(0, yStart - 20, 0, height);
    dGrad.addColorStop(0, highlightColor);
    dGrad.addColorStop(0.35, baseColor);
    dGrad.addColorStop(1.0, '#030c14');
    ctx.fillStyle = dGrad;
    ctx.fill();
    ctx.restore();
  }

  // Background snow dune
  drawSnowDune(305, [140, 290], [360, 315], 300, '#0a232f', 'rgba(50, 180, 160, 0.35)');
  // Midground snow dune
  drawSnowDune(335, [170, 345], [320, 315], 340, '#091c28', 'rgba(40, 200, 170, 0.4)');
  // Foreground main rolling plane
  drawSnowDune(365, [160, 350], [350, 380], 360, '#06131c', 'rgba(50, 210, 180, 0.45)');

  // Dynamic light map for the warm igloo glow onto the snow
  const iglooX = 160;
  const iglooY = 385;
  const iglooR = 68;

  // Snow illuminated by warm amber igloo light
  ctx.save();
  const snowGlow = ctx.createRadialGradient(iglooX + 25, iglooY + 20, 10, iglooX + 25, iglooY + 20, 210);
  snowGlow.addColorStop(0, 'rgba(255, 170, 45, 0.85)');
  snowGlow.addColorStop(0.2, 'rgba(255, 130, 20, 0.5)');
  snowGlow.addColorStop(0.5, 'rgba(180, 70, 10, 0.2)');
  snowGlow.addColorStop(0.8, 'rgba(40, 30, 30, 0.05)');
  snowGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.globalCompositeOperation = 'screen';
  ctx.beginPath();
  ctx.ellipse(iglooX + 60, iglooY + 35, 170, 75, 0.1, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- 6. ILLUMINATED ICE IGLOO ---
  ctx.save();

  // Main dome shadow base
  ctx.beginPath();
  ctx.arc(iglooX, iglooY, iglooR, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = '#071822';
  ctx.fill();

  // Glowing ice internal body (translucent glowing blocks)
  const iglooCoreGlow = ctx.createRadialGradient(iglooX + 10, iglooY - 10, 5, iglooX, iglooY - 20, iglooR * 1.05);
  iglooCoreGlow.addColorStop(0, 'rgba(255, 230, 150, 0.95)');
  iglooCoreGlow.addColorStop(0.3, 'rgba(255, 160, 40, 0.85)');
  iglooCoreGlow.addColorStop(0.65, 'rgba(200, 90, 20, 0.7)');
  iglooCoreGlow.addColorStop(0.85, 'rgba(40, 110, 130, 0.75)'); // ice cyan absorption
  iglooCoreGlow.addColorStop(1.0, 'rgba(15, 60, 80, 0.9)');
  ctx.fillStyle = iglooCoreGlow;
  ctx.beginPath();
  ctx.arc(iglooX, iglooY, iglooR, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Ice block brick lines (grid pattern along the dome)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 240, 200, 0.35)';
  ctx.lineWidth = 1.3;

  // Horizontal courses of ice blocks
  const blockTiers = [0.25, 0.5, 0.72, 0.9];
  blockTiers.forEach((t, tierIdx) => {
    const tierR = iglooR * Math.sin(Math.acos(t));
    const tierY = iglooY - iglooR * t;
    ctx.beginPath();
    ctx.ellipse(iglooX, tierY, tierR, tierR * 0.28, 0, 0, Math.PI);
    ctx.stroke();

    // Vertical seam lines between ice blocks
    const numBricks = 7 - tierIdx;
    for (let b = 1; b < numBricks; b++) {
      const angle = (Math.PI / numBricks) * b + (tierIdx % 2 ? 0.2 : -0.1);
      const bx = iglooX + Math.cos(angle) * tierR;
      const by = tierY + Math.sin(angle) * (tierR * 0.28);
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx * 0.98 + iglooX * 0.02, by - 14);
      ctx.stroke();
    }
  });

  // Exterior rim lighting from aurora on the cold top-left edge
  const iglooRim = ctx.createLinearGradient(iglooX - iglooR, iglooY - iglooR, iglooX + iglooR, iglooY);
  iglooRim.addColorStop(0.0, 'rgba(120, 255, 210, 0.7)');
  iglooRim.addColorStop(0.3, 'rgba(60, 220, 180, 0.3)');
  iglooRim.addColorStop(0.7, 'rgba(0, 0, 0, 0)');
  ctx.strokeStyle = iglooRim;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(iglooX, iglooY, iglooR - 1, Math.PI * 0.98, Math.PI * 1.75);
  ctx.stroke();
  ctx.restore();

  // Entrance tunnel of the igloo
  const entX = iglooX + 42;
  const entY = iglooY + 6;
  const entW = 32;
  const entH = 38;

  // Entrance arch outer structure
  ctx.beginPath();
  ctx.ellipse(entX, entY, entW * 0.8, entH * 0.8, 0.2, Math.PI, 0);
  ctx.fillStyle = '#164047';
  ctx.fill();

  // Entrance tunnel glow core (intense furnace of amber light)
  const entGlow = ctx.createRadialGradient(entX - 2, entY - 4, 3, entX, entY - 2, 28);
  entGlow.addColorStop(0, '#ffffff');
  entGlow.addColorStop(0.25, '#ffe58f');
  entGlow.addColorStop(0.6, '#ff9010');
  entGlow.addColorStop(1, '#9e3c02');

  ctx.beginPath();
  ctx.ellipse(entX, entY, entW * 0.65, entH * 0.7, 0.2, Math.PI, 0);
  ctx.fillStyle = entGlow;
  ctx.fill();

  // Dramatic volumetric light spill out of entrance onto the snow
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.beginPath();
  ctx.moveTo(entX - 15, entY);
  ctx.lineTo(entX + 130, entY + 55);
  ctx.lineTo(entX + 40, entY + 80);
  ctx.lineTo(entX - 5, entY + 15);
  ctx.closePath();
  const spillGrad = ctx.createLinearGradient(entX, entY, entX + 110, entY + 60);
  spillGrad.addColorStop(0, 'rgba(255, 210, 120, 0.75)');
  spillGrad.addColorStop(0.4, 'rgba(255, 140, 30, 0.35)');
  spillGrad.addColorStop(1, 'rgba(255, 100, 10, 0)');
  ctx.fillStyle = spillGrad;
  ctx.fill();

  // Bloom around igloo entrance
  const entranceBloom = ctx.createRadialGradient(entX, entY - 5, 5, entX, entY - 5, 75);
  entranceBloom.addColorStop(0, 'rgba(255, 220, 140, 0.8)');
  entranceBloom.addColorStop(0.4, 'rgba(255, 150, 40, 0.3)');
  entranceBloom.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = entranceBloom;
  ctx.beginPath();
  ctx.arc(entX, entY - 5, 75, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  ctx.restore();

  // --- 7. SOLITARY FIGURE IN WONDER ---
  // Positioned looking up at the aurora, bathed by igloo light on one side and aurora rim on the other
  const figX = 305;
  const figY = 412;
  const figScale = 0.92;

  ctx.save();

  // Figure's shadow cast onto snow by the igloo's bright interior light
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(figX + 35, figY + 14, 45, 9, 0.15, 0, Math.PI * 2);
  const shadowGrad = ctx.createRadialGradient(figX + 15, figY + 10, 2, figX + 35, figY + 14, 45);
  shadowGrad.addColorStop(0, 'rgba(1, 8, 15, 0.85)');
  shadowGrad.addColorStop(0.7, 'rgba(3, 14, 22, 0.4)');
  shadowGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = shadowGrad;
  ctx.fill();
  ctx.restore();

  // Helper function to scale coordinates around figure base
  function fx(val) { return figX + (val - 305) * figScale; }
  function fy(val) { return figY + (val - 412) * figScale; }

  // Silhouette path of hooded parka figure looking upward/backwards towards sky
  ctx.beginPath();

  // Boots
  ctx.moveTo(fx(299), fy(412));
  ctx.lineTo(fx(296), fy(400));
  ctx.lineTo(fx(301), fy(385)); // Left leg
  ctx.lineTo(fx(309), fy(385)); // Inseam
  ctx.lineTo(fx(313), fy(402)); // Right leg
  ctx.lineTo(fx(317), fy(412)); // Right boot
  ctx.lineTo(fx(309), fy(413));
  ctx.lineTo(fx(305), fy(402));
  ctx.lineTo(fx(301), fy(413));
  ctx.closePath();

  // Winter parka body / heavy jacket
  ctx.moveTo(fx(296), fy(390));
  ctx.lineTo(fx(293), fy(360)); // Left torso/hip
  ctx.lineTo(fx(290), fy(345)); // Left shoulder
  ctx.lineTo(fx(293), fy(332)); // Left collar

  // Hood & tilted head (looking up in awe at aurora)
  ctx.bezierCurveTo(fx(292), fy(322), fx(297), fy(315), fx(306), fy(314)); // Top of parka hood
  ctx.bezierCurveTo(fx(315), fy(314), fx(321), fy(322), fx(320), fy(333)); // Back of hood
  ctx.lineTo(fx(319), fy(346)); // Right shoulder
  ctx.lineTo(fx(317), fy(365)); // Right arm hanging slightly back
  ctx.lineTo(fx(314), fy(390)); // Lower hem of coat
  ctx.closePath();

  // Deep dark navy base for figure silhouette
  ctx.fillStyle = '#050c14';
  ctx.fill();

  // Warm amber rim light on figure's left side (facing the igloo)
  ctx.save();
  ctx.strokeStyle = 'rgba(255, 175, 55, 0.85)';
  ctx.lineWidth = 2.0;
  ctx.beginPath();
  ctx.moveTo(fx(294), fy(405));
  ctx.lineTo(fx(297), fy(387));
  ctx.lineTo(fx(293), fy(360));
  ctx.lineTo(fx(290), fy(345));
  ctx.lineTo(fx(293), fy(332));
  ctx.bezierCurveTo(fx(292), fy(322), fx(297), fy(315), fx(303), fy(314));
  ctx.stroke();

  // Softer amber secondary glow on front coat edge
  ctx.strokeStyle = 'rgba(255, 120, 20, 0.4)';
  ctx.lineWidth = 4.0;
  ctx.stroke();
  ctx.restore();

  // Cool emerald/cyan rim light on figure's head and right shoulder (facing the aurora)
  ctx.save();
  ctx.strokeStyle = 'rgba(80, 255, 200, 0.9)';
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.arc(fx(310), fy(324), 10 * figScale, -Math.PI * 0.4, Math.PI * 0.35);
  ctx.moveTo(fx(319), fy(335));
  ctx.lineTo(fx(319), fy(348));
  ctx.lineTo(fx(317), fy(365));
  ctx.stroke();

  // Soft cool fill edge
  ctx.strokeStyle = 'rgba(50, 200, 180, 0.35)';
  ctx.lineWidth = 3.5;
  ctx.stroke();
  ctx.restore();

  // Warm breath vapor condensing in freezing Arctic air (subtle wisp upward)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(fx(300), fy(325));
  ctx.bezierCurveTo(fx(293), fy(320), fx(295), fy(310), fx(288), fy(305));
  ctx.bezierCurveTo(fx(282), fy(300), fx(286), fy(290), fx(278), fy(285));
  const breathGrad = ctx.createLinearGradient(fx(300), fy(325), fx(278), fy(285));
  breathGrad.addColorStop(0, 'rgba(255, 220, 180, 0.35)');
  breathGrad.addColorStop(0.5, 'rgba(180, 230, 220, 0.2)');
  breathGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
  ctx.strokeStyle = breathGrad;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  ctx.restore(); // End figure

  // --- 8. FOREGROUND TEXTURE & GLISTENING ICE CRYSTALS ---
  // Footsteps trailing in the snow between igloo and figure
  ctx.save();
  ctx.fillStyle = 'rgba(3, 12, 18, 0.6)';
  const footsteps = [
    [210, 402, 3.5, 2], [225, 406, 3.5, 2], [242, 403, 3.5, 2],
    [260, 407, 3.5, 2], [278, 405, 3.5, 2], [292, 410, 3.5, 2]
  ];
  footsteps.forEach(([fxp, fyp, rx, ry]) => {
    ctx.beginPath();
    ctx.ellipse(fxp, fyp, rx, ry, -0.1, 0, Math.PI * 2);
    ctx.fill();
    // Warm light catching rim of footstep depression
    ctx.strokeStyle = 'rgba(255, 160, 50, 0.25)';
    ctx.lineWidth = 0.8;
    ctx.stroke();
  });
  ctx.restore();

  // Sparkles/ice glints on snow crust
  const sparkleCount = 60;
  for (let i = 0; i < sparkleCount; i++) {
    const px = random() * width;
    const py = 350 + random() * 160;
    const pdist = Math.hypot(px - (iglooX + 40), py - iglooY);
    let spColor;

    if (pdist < 140) {
      // Warm golden glints near igloo light
      spColor = `rgba(255, ${Math.floor(200 + random() * 55)}, ${Math.floor(100 + random() * 80)}, ${random() * 0.7 + 0.3})`;
    } else {
      // Cool emerald/cyan glints under aurora
      spColor = `rgba(${Math.floor(120 + random() * 80)}, 255, ${Math.floor(200 + random() * 55)}, ${random() * 0.6 + 0.2})`;
    }

    ctx.fillStyle = spColor;
    ctx.fillRect(px, py, 1.2, 1.2);
    if (random() > 0.65) {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
      ctx.fillRect(px - 0.5, py - 0.5, 2.2, 2.2);
    }
  }

  // Soft atmospheric vignette focusing gaze into center
  const vigGrad = ctx.createRadialGradient(width * 0.5, height * 0.5, 180, width * 0.5, height * 0.5, 350);
  vigGrad.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vigGrad.addColorStop(0.8, 'rgba(2, 6, 12, 0.35)');
  vigGrad.addColorStop(1, 'rgba(1, 3, 7, 0.75)');
  ctx.fillStyle = vigGrad;
  ctx.fillRect(0, 0, width, height);
}