async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS ---
  function drawBackground() {
    // Deep moody room background
    const bgGrad = ctx.createRadialGradient(256, 300, 20, 256, 256, 360);
    bgGrad.addColorStop(0, '#3a2218');
    bgGrad.addColorStop(0.4, '#1c1118');
    bgGrad.addColorStop(1, '#050408');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, 512, 512);

    // Subtle bokeh in the background
    const bokehData = [
      { x: 100, y: 150, r: 40, c: 'rgba(255, 160, 80, 0.03)' },
      { x: 400, y: 120, r: 55, c: 'rgba(100, 180, 255, 0.03)' },
      { x: 350, y: 220, r: 30, c: 'rgba(255, 200, 120, 0.04)' },
      { x: 150, y: 250, r: 45, c: 'rgba(120, 220, 255, 0.02)' },
    ];
    bokehData.forEach(b => {
      const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
      g.addColorStop(0, b.c);
      g.addColorStop(0.8, b.c);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
      ctx.fill();
    });

    // Polished dark wood/marble tabletop
    const tableY = 390;
    const tableGrad = ctx.createLinearGradient(0, tableY, 0, 512);
    tableGrad.addColorStop(0, '#0a070c');
    tableGrad.addColorStop(0.1, '#1a100e');
    tableGrad.addColorStop(0.5, '#0e090a');
    tableGrad.addColorStop(1, '#030204');
    ctx.fillStyle = tableGrad;
    ctx.fillRect(0, tableY, 512, 512 - tableY);

    // Tabletop ambient light reflection from candle & glass
    const reflGrad = ctx.createRadialGradient(256, 420, 5, 256, 430, 220);
    reflGrad.addColorStop(0, 'rgba(255, 150, 50, 0.25)');
    reflGrad.addColorStop(0.4, 'rgba(200, 100, 40, 0.08)');
    reflGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = reflGrad;
    ctx.fillRect(0, tableY, 512, 512 - tableY);

    // Caustic light patterns on the table from the glass trumpet
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const caustic1 = ctx.createRadialGradient(340, 415, 2, 360, 420, 70);
    caustic1.addColorStop(0, 'rgba(255, 200, 130, 0.15)');
    caustic1.addColorStop(0.5, 'rgba(120, 200, 255, 0.06)');
    caustic1.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = caustic1;
    ctx.beginPath();
    ctx.ellipse(350, 418, 80, 20, 0.1, 0, Math.PI * 2);
    ctx.fill();

    const caustic2 = ctx.createRadialGradient(160, 410, 2, 150, 415, 60);
    caustic2.addColorStop(0, 'rgba(255, 180, 100, 0.1)');
    caustic2.addColorStop(0.6, 'rgba(100, 180, 255, 0.04)');
    caustic2.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = caustic2;
    ctx.beginPath();
    ctx.ellipse(155, 412, 60, 15, -0.15, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Horizon line crease
    ctx.strokeStyle = 'rgba(255, 200, 150, 0.06)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, tableY);
    ctx.lineTo(512, tableY);
    ctx.stroke();
  }

  // Draws a multi-layered realistic glass tube along the current canvas path
  function strokeGlassTube(radius, isWarmSection = false) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Base glass refraction & fresnel body
    ctx.globalCompositeOperation = 'source-over';
    ctx.lineWidth = radius * 2;
    ctx.strokeStyle = isWarmSection 
      ? 'rgba(255, 180, 110, 0.12)' 
      : 'rgba(150, 215, 255, 0.10)';
    ctx.stroke();

    // 2. Outer crisp glass edge
    ctx.lineWidth = radius * 2 + 1;
    ctx.strokeStyle = 'rgba(210, 240, 255, 0.35)';
    ctx.stroke();

    // 3. Inner hollow darkening (simulates thickness of tube wall)
    ctx.lineWidth = radius * 1.35;
    ctx.strokeStyle = 'rgba(10, 8, 16, 0.55)';
    ctx.stroke();

    // 4. Internal warm glow from candle light piping through the glass
    ctx.globalCompositeOperation = 'screen';
    ctx.lineWidth = radius * 1.6;
    const warmGrad = ctx.createRadialGradient(256, 285, 10, 256, 285, 220);
    warmGrad.addColorStop(0, 'rgba(255, 190, 100, 0.45)');
    warmGrad.addColorStop(0.45, 'rgba(255, 130, 50, 0.2)');
    warmGrad.addColorStop(1, 'rgba(100, 180, 255, 0.05)');
    ctx.strokeStyle = warmGrad;
    ctx.stroke();

    // 5. Primary top/outer specular highlight (shifted slightly up-left)
    ctx.save();
    ctx.translate(-radius * 0.28, -radius * 0.38);
    ctx.lineWidth = Math.max(1.2, radius * 0.25);
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.stroke();
    ctx.restore();

    // 6. Secondary bottom/inner warm reflection (shifted down-right)
    ctx.save();
    ctx.translate(radius * 0.25, radius * 0.35);
    ctx.lineWidth = Math.max(1, radius * 0.18);
    ctx.strokeStyle = 'rgba(255, 200, 130, 0.65)';
    ctx.stroke();
    ctx.restore();

    ctx.restore();
  }

  // Draws a glass ring/ferrule joint
  function drawGlassJoint(x, y, radius, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    
    ctx.beginPath();
    ctx.ellipse(0, 0, 4, radius * 1.18, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(200, 235, 255, 0.25)';
    ctx.fill();
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
    ctx.stroke();

    // Warm catchlight on joint
    ctx.beginPath();
    ctx.ellipse(1, 0, 2, radius * 1.05, 0, -Math.PI * 0.4, Math.PI * 0.4);
    ctx.strokeStyle = 'rgba(255, 190, 100, 0.8)';
    ctx.stroke();

    ctx.restore();
  }

  function drawGlassTrumpet() {
    ctx.save();
    // Trumpet is tilted gracefully across the background behind the candle
    ctx.translate(255, 295);
    ctx.rotate(-0.14);
    ctx.translate(-255, -295);

    // --- 1. GLASS STANDPORTS (subtle clear acrylic/glass holders resting on table) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(175, 345);
    ctx.lineTo(155, 405);
    ctx.moveTo(325, 345);
    ctx.lineTo(345, 412);
    strokeGlassTube(4.5, false);
    ctx.restore();

    // --- 2. REAR / INNER TUNING SLIDES ---
    ctx.beginPath();
    ctx.moveTo(190, 295);
    ctx.lineTo(310, 295);
    ctx.arc(310, 315, 20, -Math.PI / 2, Math.PI / 2, false);
    ctx.lineTo(190, 335);
    strokeGlassTube(6.5, true);

    // --- 3. VALVE CASINGS (3 vertical glass cylinders) ---
    const valveX = [225, 255, 285];
    valveX.forEach((vx, idx) => {
      const topY = 252;
      const botY = 362;
      const r = 11.5;

      // Outer glass cylinder
      ctx.save();
      const cylGrad = ctx.createLinearGradient(vx - r, 0, vx + r, 0);
      cylGrad.addColorStop(0, 'rgba(210, 240, 255, 0.45)');
      cylGrad.addColorStop(0.2, 'rgba(120, 200, 255, 0.1)');
      cylGrad.addColorStop(0.5, 'rgba(255, 170, 90, 0.25)'); // Candle glow through center
      cylGrad.addColorStop(0.85, 'rgba(100, 180, 255, 0.15)');
      cylGrad.addColorStop(1, 'rgba(255, 220, 170, 0.5)');

      ctx.fillStyle = cylGrad;
      ctx.strokeStyle = 'rgba(220, 245, 255, 0.55)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.roundRect(vx - r, topY, r * 2, botY - topY, 4);
      ctx.fill();
      ctx.stroke();

      // Internal glass spring / core details
      ctx.strokeStyle = 'rgba(255, 210, 150, 0.45)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      for (let sy = topY + 18; sy < botY - 12; sy += 9) {
        ctx.moveTo(vx - r * 0.55, sy);
        ctx.lineTo(vx + r * 0.55, sy + 5);
        ctx.lineTo(vx - r * 0.55, sy + 9);
      }
      ctx.stroke();

      // Central piston rod
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.7)';
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(vx, topY - 22);
      ctx.lineTo(vx, topY + 25);
      ctx.stroke();

      // Top & Bottom Valve Caps
      ctx.fillStyle = 'rgba(220, 245, 255, 0.35)';
      ctx.beginPath();
      ctx.roundRect(vx - r - 2, topY - 4, (r + 2) * 2, 7, 2);
      ctx.roundRect(vx - r - 2, botY - 3, (r + 2) * 2, 8, 3);
      ctx.fill();
      ctx.stroke();

      // Valve Finger Buttons (Flat glass discs on top)
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.strokeStyle = 'rgba(255, 220, 160, 0.9)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(vx, topY - 23, 9, 3.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      // Crisp vertical specular highlight on cylinder
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(vx - r * 0.6, topY + 4);
      ctx.lineTo(vx - r * 0.6, botY - 4);
      ctx.stroke();

      ctx.restore();
    });

    // Little 3rd-valve slide loop on the left of the valves
    ctx.beginPath();
    ctx.moveTo(213, 305);
    ctx.lineTo(168, 305);
    ctx.arc(168, 317, 12, -Math.PI / 2, Math.PI / 2, true);
    ctx.lineTo(213, 329);
    strokeGlassTube(5.5, true);

    // --- 4. LEADPIPE & MAIN TUNING SLIDE (Front-most tubing) ---
    // Mouthpiece receiver & leadpipe
    ctx.beginPath();
    ctx.moveTo(95, 295);
    ctx.lineTo(355, 295);
    ctx.arc(355, 321, 26, -Math.PI / 2, Math.PI / 2, false);
    ctx.lineTo(160, 347);
    ctx.arc(160, 311, 36, Math.PI / 2, -Math.PI / 2, false);
    ctx.lineTo(310, 275);
    strokeGlassTube(7.5, true);

    // --- 5. MOUTHPIECE (Left side) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(55, 295);
    ctx.lineTo(95, 295);
    strokeGlassTube(5, false);

    // Mouthpiece cup (bulbous heavy glass)
    ctx.beginPath();
    ctx.moveTo(35, 281);
    ctx.bezierCurveTo(50, 281, 55, 289, 65, 290);
    ctx.lineTo(65, 300);
    ctx.bezierCurveTo(55, 301, 50, 309, 35, 309);
    ctx.closePath();
    ctx.fillStyle = 'rgba(190, 230, 255, 0.25)';
    ctx.fill();
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.stroke();

    // Mouthpiece rim ellipse
    ctx.beginPath();
    ctx.ellipse(35, 295, 4.5, 14, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(230, 245, 255, 0.45)';
    ctx.fill();
    ctx.strokeStyle = '#ffffff';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.restore();

    // --- 6. FLARING GLASS BELL (Right side) ---
    ctx.save();
    // Bell silhouette path
    ctx.beginPath();
    ctx.moveTo(310, 267.5);
    ctx.bezierCurveTo(375, 267.5, 425, 252, 462, 200);
    ctx.lineTo(462, 350);
    ctx.bezierCurveTo(425, 298, 375, 282.5, 310, 282.5);
    ctx.closePath();

    // Base glass gradient for the bell
    const bellGrad = ctx.createLinearGradient(310, 210, 465, 340);
    bellGrad.addColorStop(0, 'rgba(255, 180, 100, 0.22)');
    bellGrad.addColorStop(0.35, 'rgba(150, 215, 255, 0.12)');
    bellGrad.addColorStop(0.7, 'rgba(190, 235, 255, 0.20)');
    bellGrad.addColorStop(1, 'rgba(255, 200, 130, 0.28)');
    ctx.fillStyle = bellGrad;
    ctx.fill();

    // Warm internal reflection sweep inside the bell cone
    ctx.globalCompositeOperation = 'screen';
    const bellWarmGrad = ctx.createRadialGradient(350, 280, 5, 420, 275, 130);
    bellWarmGrad.addColorStop(0, 'rgba(255, 170, 70, 0.4)');
    bellWarmGrad.addColorStop(0.6, 'rgba(255, 120, 40, 0.15)');
    bellWarmGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = bellWarmGrad;
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // Outer glass edges of the bell
    ctx.lineWidth = 1.8;
    ctx.strokeStyle = 'rgba(220, 245, 255, 0.65)';
    ctx.stroke();

    // Sweeping specular highlight along top curve of the bell
    ctx.beginPath();
    ctx.moveTo(310, 270);
    ctx.bezierCurveTo(375, 270, 422, 256, 456, 212);
    ctx.lineWidth = 3.5;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
    ctx.stroke();

    // Secondary thinner highlight below it
    ctx.beginPath();
    ctx.moveTo(320, 274);
    ctx.bezierCurveTo(380, 274, 425, 265, 454, 235);
    ctx.lineWidth = 1.2;
    ctx.strokeStyle = 'rgba(255, 230, 180, 0.7)';
    ctx.stroke();

    // Bottom edge warm caustic rim reflection
    ctx.beginPath();
    ctx.moveTo(310, 280);
    ctx.bezierCurveTo(375, 280, 422, 294, 456, 338);
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 195, 110, 0.8)';
    ctx.stroke();

    // Bell Opening Rim (3D Oval at the right end)
    ctx.beginPath();
    ctx.ellipse(462, 275, 18, 75, 0, 0, Math.PI * 2);
    const rimInteriorGrad = ctx.createRadialGradient(458, 275, 10, 462, 275, 75);
    rimInteriorGrad.addColorStop(0, 'rgba(15, 12, 22, 0.65)');
    rimInteriorGrad.addColorStop(0.7, 'rgba(80, 140, 190, 0.2)');
    rimInteriorGrad.addColorStop(0.92, 'rgba(255, 200, 130, 0.45)');
    rimInteriorGrad.addColorStop(1, 'rgba(255, 255, 255, 0.8)');
    ctx.fillStyle = rimInteriorGrad;
    ctx.fill();

    // Thick rolled glass bead around the bell rim
    ctx.lineWidth = 4;
    ctx.strokeStyle = 'rgba(225, 245, 255, 0.75)';
    ctx.stroke();

    ctx.lineWidth = 1.5;
    ctx.strokeStyle = '#ffffff';
    ctx.stroke();
    ctx.restore();

    // --- 7. GLASS FERRULES, BRACES & FINGER HOOK ---
    drawGlassJoint(95, 295, 8);
    drawGlassJoint(185, 295, 8);
    drawGlassJoint(325, 295, 8);
    drawGlassJoint(325, 347, 8);
    drawGlassJoint(200, 347, 8);
    drawGlassJoint(200, 275, 8);
    drawGlassJoint(315, 275, 8.5);

    // Structural glass brace between leadpipe and bell tube
    ctx.beginPath();
    ctx.moveTo(335, 275);
    ctx.lineTo(335, 295);
    strokeGlassTube(4, true);

    // Curved glass finger hook on top of leadpipe
    ctx.beginPath();
    ctx.arc(325, 282, 10, Math.PI * 0.8, Math.PI * 2.1, false);
    strokeGlassTube(3, true);

    // --- 8. INTENSE CAUSTIC GLINTS ON THE GLASS NEAR THE FLAME ---
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const glints = [
      { x: 255, y: 272, rx: 28, ry: 6, rot: 0 },
      { x: 255, y: 295, rx: 32, ry: 7, rot: 0 },
      { x: 225, y: 280, rx: 6, ry: 22, rot: 0 },
      { x: 285, y: 280, rx: 6, ry: 22, rot: 0 },
      { x: 446, y: 240, rx: 5, ry: 18, rot: -0.2 },
    ];
    glints.forEach(g => {
      const grad = ctx.createRadialGradient(g.x, g.y, 0, g.x, g.y, Math.max(g.rx, g.ry));
      grad.addColorStop(0, 'rgba(255, 250, 220, 0.9)');
      grad.addColorStop(0.4, 'rgba(255, 190, 90, 0.5)');
      grad.addColorStop(1, 'rgba(255, 140, 0, 0)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.ellipse(g.x, g.y, g.rx, g.ry, g.rot, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    ctx.restore(); // End trumpet transform
  }

  function drawRefractionDistortion() {
    // Behind the candle flame (around 256, 250-330), the glass tubes magnify/scatter the warm glow
    ctx.save();
    ctx.globalCompositeOperation = 'screen';

    // Horizontal light-piping streaks along the glass tubes right behind the flame
    const streakGrad = ctx.createLinearGradient(140, 280, 380, 250);
    streakGrad.addColorStop(0, 'rgba(255, 140, 40, 0)');
    streakGrad.addColorStop(0.35, 'rgba(255, 180, 80, 0.35)');
    streakGrad.addColorStop(0.5, 'rgba(255, 240, 180, 0.65)');
    streakGrad.addColorStop(0.65, 'rgba(255, 180, 80, 0.35)');
    streakGrad.addColorStop(1, 'rgba(255, 140, 40, 0)');

    ctx.fillStyle = streakGrad;
    ctx.translate(255, 295);
    ctx.rotate(-0.14);
    ctx.translate(-255, -295);

    ctx.fillRect(150, 270, 210, 10);
    ctx.fillRect(150, 290, 210, 10);
    ctx.fillRect(160, 342, 180, 8);
    ctx.restore();
  }

  function drawCandle() {
    const cx = 250;
    const topY = 338;
    const botY = 468;
    const w = 37; // half-width

    // --- 1. CANDLE SHADOW & BASE REFLECTION ON TABLE ---
    ctx.save();
    const baseShadow = ctx.createRadialGradient(cx, botY, 10, cx, botY, 65);
    baseShadow.addColorStop(0, 'rgba(0, 0, 0, 0.85)');
    baseShadow.addColorStop(0.6, 'rgba(10, 5, 2, 0.4)');
    baseShadow.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = baseShadow;
    ctx.beginPath();
    ctx.ellipse(cx, botY + 2, 65, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- 2. ATMOSPHERIC FLAME HALO (Behind & around flame) ---
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    const halo = ctx.createRadialGradient(cx, 275, 2, cx, 285, 175);
    halo.addColorStop(0, 'rgba(255, 230, 160, 0.65)');
    halo.addColorStop(0.22, 'rgba(255, 160, 50, 0.35)');
    halo.addColorStop(0.55, 'rgba(220, 90, 20, 0.12)');
    halo.addColorStop(1, 'rgba(0, 0, 0, 0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(cx, 285, 175, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- 3. WAX PILLAR BODY (With strong subsurface scattering at the top) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx - w, topY);
    ctx.lineTo(cx - w, botY);
    ctx.ellipse(cx, botY, w, 11, 0, Math.PI, 0, true);
    ctx.lineTo(cx + w, topY);
    ctx.closePath();

    // Vertical subsurface scattering gradient (bright warm orange/gold at top, darker ivory below)
    const sssGrad = ctx.createLinearGradient(cx, topY - 5, cx, botY);
    sssGrad.addColorStop(0, '#fff2c6');
    sssGrad.addColorStop(0.08, '#ffb85c');
    sssGrad.addColorStop(0.22, '#d97838');
    sssGrad.addColorStop(0.48, '#8c4b2b');
    sssGrad.addColorStop(0.8, '#4d2b20');
    sssGrad.addColorStop(1, '#261512');
    ctx.fillStyle = sssGrad;
    ctx.fill();

    // Horizontal cylindrical shading overlay
    const cylShade = ctx.createLinearGradient(cx - w, 0, cx + w, 0);
    cylShade.addColorStop(0, 'rgba(20, 10, 15, 0.55)');
    cylShade.addColorStop(0.18, 'rgba(0, 0, 0, 0.1)');
    cylShade.addColorStop(0.5, 'rgba(255, 220, 170, 0.12)');
    cylShade.addColorStop(0.82, 'rgba(0, 0, 0, 0.15)');
    cylShade.addColorStop(1, 'rgba(15, 8, 12, 0.65)');
    ctx.fillStyle = cylShade;
    ctx.fill();
    ctx.restore();

    // --- 4. MELTED WAX POOL & ORGANIC RIM ---
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(cx, topY, w, 10, 0, 0, Math.PI * 2);
    const poolGrad = ctx.createRadialGradient(cx, topY, 2, cx, topY, w);
    poolGrad.addColorStop(0, '#ffffff');
    poolGrad.addColorStop(0.35, '#ffe299');
    poolGrad.addColorStop(0.75, '#fba54b');
    poolGrad.addColorStop(1, '#fff0c2');
    ctx.fillStyle = poolGrad;
    ctx.fill();

    // Raised translucent wax lip
    ctx.lineWidth = 2.5;
    ctx.strokeStyle = 'rgba(255, 245, 210, 0.85)';
    ctx.stroke();

    // Wax Drips running down the front & sides of the candle
    const drips = [
      { x: cx - 22, len: 52, r: 3.5 },
      { x: cx - 14, len: 28, r: 2.5 },
      { x: cx + 8,  len: 68, r: 4.0 },
      { x: cx + 25, len: 38, r: 3.0 },
      { x: cx - 32, len: 42, r: 2.8 },
    ];
    drips.forEach(d => {
      const dripGrad = ctx.createLinearGradient(d.x, topY, d.x, topY + d.len);
      dripGrad.addColorStop(0, 'rgba(255, 235, 180, 0.95)');
      dripGrad.addColorStop(0.4, 'rgba(245, 165, 85, 0.85)');
      dripGrad.addColorStop(1, 'rgba(180, 95, 50, 0.75)');

      ctx.fillStyle = dripGrad;
      ctx.beginPath();
      ctx.moveTo(d.x - d.r, topY + 3);
      ctx.quadraticCurveTo(d.x - d.r * 0.6, topY + d.len * 0.6, d.x - d.r * 0.9, topY + d.len - d.r);
      ctx.arc(d.x, topY + d.len - d.r, d.r, Math.PI, 0, true);
      ctx.quadraticCurveTo(d.x + d.r * 0.6, topY + d.len * 0.6, d.x + d.r, topY + 3);
      ctx.closePath();
      ctx.fill();

      // Tiny specular highlight on the teardrop bulb
      ctx.fillStyle = 'rgba(255, 255, 240, 0.8)';
      ctx.beginPath();
      ctx.arc(d.x - d.r * 0.3, topY + d.len - d.r * 1.1, d.r * 0.35, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // --- 5. CANDLE WICK ---
    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineWidth = 2.8;
    ctx.strokeStyle = '#1c120e';
    ctx.beginPath();
    ctx.moveTo(cx, topY + 2);
    ctx.quadraticCurveTo(cx - 1, topY - 10, cx + 2, topY - 19);
    ctx.stroke();

    // Glowing ember tip of the wick
    ctx.fillStyle = '#ff5500';
    ctx.beginPath();
    ctx.arc(cx + 2, topY - 19, 2.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // --- 6. CANDLE FLAME ---
    ctx.save();
    const fx = cx + 1;
    const fy = topY - 15; // Base of flame

    // Outer soft orange flame envelope
    ctx.globalCompositeOperation = 'screen';
    const outerFlame = ctx.createRadialGradient(fx, fy - 25, 2, fx, fy - 28, 48);
    outerFlame.addColorStop(0, 'rgba(255, 240, 170, 0.95)');
    outerFlame.addColorStop(0.4, 'rgba(255, 160, 40, 0.75)');
    outerFlame.addColorStop(0.8, 'rgba(255, 80, 0, 0.2)');
    outerFlame.addColorStop(1, 'rgba(255, 40, 0, 0)');
    ctx.fillStyle = outerFlame;
    ctx.beginPath();
    ctx.moveTo(fx, fy + 4);
    ctx.bezierCurveTo(fx - 24, fy - 5, fx - 22, fy - 45, fx + 1, fy - 76);
    ctx.bezierCurveTo(fx + 22, fy - 45, fx + 24, fy - 5, fx, fy + 4);
    ctx.fill();

    // Blue oxygen-rich base of the flame
    ctx.globalCompositeOperation = 'source-over';
    const blueGrad = ctx.createRadialGradient(fx, fy - 4, 1, fx, fy - 4, 14);
    blueGrad.addColorStop(0, 'rgba(80, 150, 255, 0.85)');
    blueGrad.addColorStop(0.6, 'rgba(40, 100, 255, 0.4)');
    blueGrad.addColorStop(1, 'rgba(0, 60, 255, 0)');
    ctx.fillStyle = blueGrad;
    ctx.beginPath();
    ctx.arc(fx, fy - 4, 14, 0, Math.PI * 2);
    ctx.fill();

    // Main bright yellow/white teardrop flame body
    ctx.beginPath();
    ctx.moveTo(fx, fy + 1);
    ctx.bezierCurveTo(fx - 15, fy - 6, fx - 14, fy - 38, fx + 1, fy - 66);
    ctx.bezierCurveTo(fx + 15, fy - 38, fx + 15, fy - 6, fx, fy + 1);
    ctx.closePath();

    const coreGrad = ctx.createLinearGradient(fx, fy + 2, fx, fy - 66);
    coreGrad.addColorStop(0, 'rgba(180, 220, 255, 0.4)');
    coreGrad.addColorStop(0.18, '#fff7cc');
    coreGrad.addColorStop(0.55, '#ffffff');
    coreGrad.addColorStop(0.85, '#ffe07d');
    coreGrad.addColorStop(1, '#ff8811');
    ctx.fillStyle = coreGrad;
    ctx.fill();

    // Blinding white-hot center core
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(fx, fy - 22, 6, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  function drawFinalTouches() {
    // Subtle vignette for photographic depth
    const vig = ctx.createRadialGradient(256, 265, 160, 256, 256, 360);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(0,0,0,0.55)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, 512, 512);
  }

  // --- EXECUTE RENDER PIPELINE ---
  drawBackground();
  drawGlassTrumpet();
  drawRefractionDistortion();
  drawCandle();
  drawFinalTouches();
}