async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Helper Functions ---
  function seededRandom(seed) {
    let x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  }

  // --- 1. Background (Sky & Distant Foliage) ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 320);
  skyGrad.addColorStop(0, '#7ec0ee');
  skyGrad.addColorStop(0.6, '#bce2f7');
  skyGrad.addColorStop(1, '#f4e6d2');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 320);

  // Soft sun glow
  const sunGrad = ctx.createRadialGradient(420, 80, 10, 420, 80, 180);
  sunGrad.addColorStop(0, 'rgba(255, 252, 230, 0.9)');
  sunGrad.addColorStop(0.3, 'rgba(255, 240, 200, 0.4)');
  sunGrad.addColorStop(1, 'rgba(255, 240, 200, 0)');
  ctx.fillStyle = sunGrad;
  ctx.fillRect(0, 0, 512, 320);

  // Distant bushes / tree line
  for (let i = 0; i < 60; i++) {
    const x = (i / 60) * 540 - 10;
    const y = 260 + Math.sin(i * 0.4) * 8 + seededRandom(i) * 10;
    const r = 20 + seededRandom(i + 100) * 25;
    const green = Math.floor(110 + seededRandom(i + 200) * 35);
    ctx.fillStyle = `rgb(${green - 35}, ${green}, ${green - 30})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- 2. Ground & Water ---
  // Water background (right & middle)
  const waterGrad = ctx.createLinearGradient(0, 275, 0, 512);
  waterGrad.addColorStop(0, '#5a9ab5');
  waterGrad.addColorStop(0.4, '#4386a1');
  waterGrad.addColorStop(1, '#2b637a');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, 275, 512, 237);

  // Muddy / Grassy Bank on the Left (for the pig)
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 265);
  ctx.lineTo(180, 275);
  ctx.bezierCurveTo(220, 310, 195, 360, 215, 410);
  ctx.bezierCurveTo(230, 450, 180, 490, 160, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.clip();

  const bankGrad = ctx.createLinearGradient(0, 265, 220, 512);
  bankGrad.addColorStop(0, '#728c45');
  bankGrad.addColorStop(0.4, '#6b6343');
  bankGrad.addColorStop(0.8, '#544332');
  ctx.fillStyle = bankGrad;
  ctx.fillRect(0, 265, 250, 250);

  // Mud/Grass texture on bank
  for (let i = 0; i < 400; i++) {
    const bx = seededRandom(i * 3) * 220;
    const by = 265 + seededRandom(i * 3 + 1) * 247;
    ctx.fillStyle = seededRandom(i) > 0.5 ? 'rgba(60, 45, 30, 0.25)' : 'rgba(130, 150, 75, 0.25)';
    ctx.beginPath();
    ctx.ellipse(bx, by, 4 + seededRandom(i * 7) * 8, 2 + seededRandom(i * 8) * 3, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Shoreline foam/mud transition
  ctx.strokeStyle = 'rgba(210, 195, 170, 0.35)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(180, 275);
  ctx.bezierCurveTo(220, 310, 195, 360, 215, 410);
  ctx.bezierCurveTo(230, 450, 180, 490, 160, 512);
  ctx.stroke();

  // Subtle water ripples (background)
  ctx.strokeStyle = 'rgba(190, 230, 245, 0.2)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 80; i++) {
    const rx = 180 + seededRandom(i * 11) * 320;
    const ry = 285 + seededRandom(i * 13) * 220;
    const rw = 10 + seededRandom(i * 17) * 25;
    ctx.beginPath();
    ctx.moveTo(rx - rw, ry);
    ctx.quadraticCurveTo(rx, ry + 2, rx + rw, ry);
    ctx.stroke();
  }

  // Background Reeds
  function drawReedClump(baseX, baseY, count, scale) {
    for (let i = 0; i < count; i++) {
      const offset = (i - count / 2) * 3 * scale;
      const h = (45 + seededRandom(baseX + i) * 35) * scale;
      const lean = (seededRandom(baseY + i) - 0.4) * 25 * scale;
      ctx.strokeStyle = i % 2 === 0 ? '#4d6b35' : '#658546';
      ctx.lineWidth = 2 * scale;
      ctx.beginPath();
      ctx.moveTo(baseX + offset, baseY);
      ctx.quadraticCurveTo(baseX + offset + lean * 0.4, baseY - h * 0.5, baseX + offset + lean, baseY - h);
      ctx.stroke();
    }
  }
  drawReedClump(175, 290, 14, 0.8);
  drawReedClump(490, 285, 12, 0.7);
  drawReedClump(20, 280, 16, 0.9);

  // --- 3. Flamingo Drawing Function ---
  function drawFlamingo(opts) {
    const { x, y, s, dir, neckPose, legPose, tint } = opts;
    ctx.save();
    ctx.translate(x, y);

    // Colors
    const cMain = tint === 1 ? '#ff7c94' : tint === 2 ? '#fc6a82' : '#ff8ca1';
    const cLight = '#ffd1dc';
    const cDark = '#d1435f';
    const cWingTip = '#1f191b';
    const cLeg = '#d67c8a';
    const cJoint = '#b54c61';

    // Head & Neck Coordinates (incorporating direction `dir`)
    let hx, hy, cp1x, cp1y, cp2x, cp2y, beakAngle;
    const chestX = dir * 22 * s;
    const chestY = 4 * s;

    if (neckPose === 'tall') {
      hx = dir * 28 * s;
      hy = -62 * s;
      cp1x = dir * 48 * s;
      cp1y = -4 * s;
      cp2x = dir * 6 * s;
      cp2y = -32 * s;
      beakAngle = 0.25;
    } else if (neckPose === 'relaxed') {
      hx = dir * 20 * s;
      hy = -48 * s;
      cp1x = dir * 44 * s;
      cp1y = 6 * s;
      cp2x = dir * 2 * s;
      cp2y = -20 * s;
      beakAngle = 0.35;
    } else if (neckPose === 'dipping') {
      hx = dir * 48 * s;
      hy = -18 * s;
      cp1x = dir * 38 * s;
      cp1y = 22 * s;
      cp2x = dir * 32 * s;
      cp2y = -40 * s;
      beakAngle = 0.9;
    } else if (neckPose === 'alert') {
      hx = dir * 32 * s;
      hy = -68 * s;
      cp1x = dir * 42 * s;
      cp1y = -8 * s;
      cp2x = dir * 16 * s;
      cp2y = -40 * s;
      beakAngle = 0.15;
    }

    const waterLevelY = 74 * s;

    // 1. Water Reflection
    ctx.save();
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = cMain;
    for (let i = 0; i < 9; i++) {
      const ry = waterLevelY + 4 * s + i * 4.5 * s;
      const rw = (22 - i * 1.8) * s;
      const roff = Math.sin(i * 1.7 + x) * 4 * s;
      ctx.beginPath();
      ctx.ellipse(roff, ry, Math.max(2, rw), 1.8 * s, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Legs
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // Back Leg
    ctx.strokeStyle = '#ba6573';
    ctx.lineWidth = 3 * s;
    if (legPose === 'oneLeg') {
      // Bent leg tucked up
      const jx = -8 * s * dir;
      const jy = 38 * s;
      const fx = -2 * s * dir;
      const fy = 33 * s;
      ctx.beginPath();
      ctx.moveTo(-3 * s * dir, 10 * s);
      ctx.lineTo(jx, jy);
      ctx.lineTo(fx, fy);
      ctx.stroke();
      ctx.fillStyle = cJoint;
      ctx.beginPath();
      ctx.arc(jx, jy, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
    } else if (legPose === 'walking') {
      const jx = -10 * s * dir;
      const jy = 42 * s;
      ctx.beginPath();
      ctx.moveTo(-3 * s * dir, 10 * s);
      ctx.lineTo(jx, jy);
      ctx.lineTo(-16 * s * dir, waterLevelY);
      ctx.stroke();
      ctx.fillStyle = cJoint;
      ctx.beginPath();
      ctx.arc(jx, jy, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
    } else {
      const jx = -5 * s * dir;
      const jy = 42 * s;
      ctx.beginPath();
      ctx.moveTo(-2 * s * dir, 10 * s);
      ctx.lineTo(jx, jy);
      ctx.lineTo(-4 * s * dir, waterLevelY);
      ctx.stroke();
      ctx.fillStyle = cJoint;
      ctx.beginPath();
      ctx.arc(jx, jy, 2.5 * s, 0, Math.PI * 2);
      ctx.fill();
    }

    // Front Supporting Leg
    ctx.strokeStyle = cLeg;
    ctx.lineWidth = 3.2 * s;
    const fjx = 2 * s * dir;
    const fjy = 43 * s;
    const ffx = 4 * s * dir;
    ctx.beginPath();
    ctx.moveTo(4 * s * dir, 10 * s);
    ctx.lineTo(fjx, fjy);
    ctx.lineTo(ffx, waterLevelY);
    ctx.stroke();

    ctx.fillStyle = cJoint;
    ctx.beginPath();
    ctx.arc(fjx, fjy, 2.8 * s, 0, Math.PI * 2);
    ctx.fill();

    // Water ripples around ankles
    ctx.strokeStyle = 'rgba(235, 250, 255, 0.55)';
    ctx.lineWidth = 1.3 * s;
    ctx.beginPath();
    ctx.ellipse(ffx, waterLevelY, 14 * s, 3 * s, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(235, 250, 255, 0.25)';
    ctx.beginPath();
    ctx.ellipse(ffx, waterLevelY, 22 * s, 4.8 * s, 0, 0, Math.PI * 2);
    ctx.stroke();

    // 3. Neck (layered strokes for realistic cylindrical shading)
    // Dark underside/back edge
    ctx.strokeStyle = cDark;
    ctx.lineWidth = 9.5 * s;
    ctx.beginPath();
    ctx.moveTo(chestX, chestY);
    ctx.bezierCurveTo(cp1x, cp1y, cp2x, cp2y, hx, hy);
    ctx.stroke();

    // Main pink neck
    ctx.strokeStyle = cMain;
    ctx.lineWidth = 8.5 * s;
    ctx.beginPath();
    ctx.moveTo(chestX, chestY - 0.5 * s);
    ctx.bezierCurveTo(cp1x, cp1y - 0.5 * s, cp2x, cp2y - 0.5 * s, hx, hy);
    ctx.stroke();

    // Top highlight on neck
    ctx.strokeStyle = cLight;
    ctx.lineWidth = 3.5 * s;
    ctx.beginPath();
    ctx.moveTo(chestX + dir * 1.5 * s, chestY - 2 * s);
    ctx.bezierCurveTo(cp1x + dir * 1.5 * s, cp1y - 2 * s, cp2x + dir * 1.5 * s, cp2y - 2 * s, hx + dir * 1 * s, hy);
    ctx.stroke();

    // 4. Body & Tail
    // Dark primary flight feathers sticking out under tail
    ctx.fillStyle = cWingTip;
    ctx.beginPath();
    ctx.moveTo(-12 * s * dir, 4 * s);
    ctx.lineTo(-32 * s * dir, 14 * s);
    ctx.lineTo(-27 * s * dir, 17 * s);
    ctx.lineTo(-34 * s * dir, 19 * s);
    ctx.lineTo(-10 * s * dir, 12 * s);
    ctx.closePath();
    ctx.fill();

    // Main body oval + drooping tail feathers
    const bodyGrad = ctx.createRadialGradient(5 * s * dir, -8 * s, 4 * s, 0, 2 * s, 32 * s);
    bodyGrad.addColorStop(0, cLight);
    bodyGrad.addColorStop(0.55, cMain);
    bodyGrad.addColorStop(1, cDark);

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    ctx.moveTo(chestX + dir * 3 * s, chestY - 4 * s);
    // Top back arch
    ctx.bezierCurveTo(10 * s * dir, -17 * s, -16 * s * dir, -15 * s, -28 * s * dir, 4 * s);
    // Drooping tail tip
    ctx.lineTo(-35 * s * dir, 14 * s);
    ctx.lineTo(-26 * s * dir, 12 * s);
    ctx.lineTo(-30 * s * dir, 17 * s);
    // Belly curve
    ctx.bezierCurveTo(-12 * s * dir, 16 * s, 16 * s * dir, 16 * s, chestX + dir * 3 * s, chestY + 5 * s);
    ctx.closePath();
    ctx.fill();

    // Wing Coverts (Rich layered pink/coral feather mass on side of body)
    const wingGrad = ctx.createLinearGradient(0, -12 * s, 0, 12 * s);
    wingGrad.addColorStop(0, '#ffaec0');
    wingGrad.addColorStop(0.5, '#ff5c7c');
    wingGrad.addColorStop(1, '#c93052');

    ctx.fillStyle = wingGrad;
    ctx.beginPath();
    ctx.moveTo(14 * s * dir, -4 * s);
    ctx.bezierCurveTo(4 * s * dir, -12 * s, -14 * s * dir, -9 * s, -25 * s * dir, 6 * s);
    ctx.bezierCurveTo(-18 * s * dir, 13 * s, -2 * s * dir, 11 * s, 14 * s * dir, 4 * s);
    ctx.closePath();
    ctx.fill();

    // Subtle feather scallop lines on wing
    ctx.strokeStyle = 'rgba(255, 225, 232, 0.45)';
    ctx.lineWidth = 1.2 * s;
    for (let w = 0; w < 5; w++) {
      const wx = (6 - w * 5) * s * dir;
      const wy = (-2 + w * 1.2) * s;
      ctx.beginPath();
      ctx.arc(wx, wy, 5 * s, dir > 0 ? Math.PI * 0.6 : -Math.PI * 0.1, dir > 0 ? Math.PI * 1.1 : Math.PI * 0.4);
      ctx.stroke();
    }

    // 5. Head & Hooked Beak
    ctx.save();
    ctx.translate(hx, hy);
    if (dir < 0) ctx.scale(-1, 1);
    ctx.rotate(beakAngle);

    // Head bulb
    ctx.fillStyle = cMain;
    ctx.beginPath();
    ctx.ellipse(1 * s, 0, 7.5 * s, 6 * s, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Pale face patch around eye & base of beak
    ctx.fillStyle = '#ffeef2';
    ctx.beginPath();
    ctx.moveTo(4 * s, -4.5 * s);
    ctx.lineTo(14 * s, -1.5 * s);
    ctx.lineTo(11 * s, 5.5 * s);
    ctx.lineTo(3 * s, 3 * s);
    ctx.closePath();
    ctx.fill();

    // Hooked Beak (Pale base)
    ctx.fillStyle = '#ffdbe3';
    ctx.beginPath();
    ctx.moveTo(6 * s, -4 * s);
    ctx.quadraticCurveTo(16 * s, -2.5 * s, 19 * s, 4 * s);
    ctx.lineTo(14 * s, 11 * s);
    ctx.quadraticCurveTo(12 * s, 4 * s, 5 * s, 3 * s);
    ctx.closePath();
    ctx.fill();

    // Black Beak Tip (distinctive flamingo bent lower/upper jaw)
    ctx.fillStyle = '#1a1617';
    ctx.beginPath();
    ctx.moveTo(13.5 * s, 0.5 * s);
    ctx.quadraticCurveTo(18 * s, 2.5 * s, 19.5 * s, 8 * s);
    ctx.quadraticCurveTo(18 * s, 14 * s, 14 * s, 15 * s);
    ctx.quadraticCurveTo(12.5 * s, 9 * s, 9.5 * s, 5 * s);
    ctx.closePath();
    ctx.fill();

    // Yellow Eye
    ctx.fillStyle = '#fff04d';
    ctx.beginPath();
    ctx.arc(4.5 * s, -1 * s, 1.7 * s, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#111';
    ctx.beginPath();
    ctx.arc(4.8 * s, -1 * s, 0.85 * s, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
    ctx.restore();
  }

  // --- 4. Render Five Flamingos on the Right ---
  // Ordered back-to-front by Y coordinate for proper depth overlapping
  const flamingos = [
    // 1. Back-left of flock
    { x: 268, y: 292, s: 0.78, dir: 1, neckPose: 'tall', legPose: 'twoLegs', tint: 1 },
    // 2. Back-right of flock
    { x: 438, y: 286, s: 0.74, dir: -1, neckPose: 'dipping', legPose: 'walking', tint: 2 },
    // 3. Center-mid of flock
    { x: 350, y: 315, s: 0.85, dir: -1, neckPose: 'alert', legPose: 'oneLeg', tint: 3 },
    // 4. Front-right of flock
    { x: 462, y: 348, s: 0.92, dir: -1, neckPose: 'relaxed', legPose: 'twoLegs', tint: 1 },
    // 5. Front-left of flock (closest to pig, looking toward/past center)
    { x: 298, y: 362, s: 0.98, dir: 1, neckPose: 'tall', legPose: 'oneLeg', tint: 2 }
  ];

  flamingos.forEach(f => drawFlamingo(f));

  // --- 5. Render the Pig on the Left ---
  function drawPig(px, py, s) {
    ctx.save();
    ctx.translate(px, py);
    ctx.scale(s, s);

    // 1. Ground Shadow under Pig
    const shadowGrad = ctx.createRadialGradient(5, 58, 5, 5, 58, 72);
    shadowGrad.addColorStop(0, 'rgba(35, 25, 15, 0.55)');
    shadowGrad.addColorStop(0.7, 'rgba(35, 25, 15, 0.25)');
    shadowGrad.addColorStop(1, 'rgba(35, 25, 15, 0)');
    ctx.fillStyle = shadowGrad;
    ctx.beginPath();
    ctx.ellipse(5, 58, 72, 16, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // 2. Curly Tail (on the left rear)
    ctx.strokeStyle = '#d4838f';
    ctx.lineWidth = 3.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-54, -10);
    ctx.bezierCurveTo(-72, -18, -68, -36, -57, -28);
    ctx.bezierCurveTo(-49, -22, -62, -12, -73, -23);
    ctx.stroke();

    // 3. Far-side Legs (darker pink)
    function drawPigLeg(lx, ly, isBackSide) {
      ctx.save();
      ctx.translate(lx, ly);
      const legGrad = ctx.createLinearGradient(-8, 0, 8, 38);
      if (isBackSide) {
        legGrad.addColorStop(0, '#c2707c');
        legGrad.addColorStop(1, '#9e525d');
      } else {
        legGrad.addColorStop(0, '#f2a2ae');
        legGrad.addColorStop(0.7, '#d98290');
        legGrad.addColorStop(1, '#b86572');
      }
      ctx.fillStyle = legGrad;
      ctx.beginPath();
      ctx.moveTo(-11, -5);
      ctx.quadraticCurveTo(-9, 18, -6, 36);
      ctx.lineTo(5, 36);
      ctx.quadraticCurveTo(9, 18, 12, -5);
      ctx.closePath();
      ctx.fill();

      // Cloven Hoof (muddy dark brown/grey)
      ctx.fillStyle = '#3d2e28';
      ctx.beginPath();
      ctx.moveTo(-6, 32);
      ctx.lineTo(-8, 41);
      ctx.lineTo(0, 41);
      ctx.lineTo(1, 37);
      ctx.lineTo(3, 41);
      ctx.lineTo(7, 40);
      ctx.lineTo(5, 32);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }

    // Back-side legs
    drawPigLeg(-26, 16, true);
    drawPigLeg(28, 16, true);

    // 4. Pig Body (Plump, rounded, three-dimensional shading)
    const bodyGrad = ctx.createRadialGradient(-8, -18, 10, -2, 0, 68);
    bodyGrad.addColorStop(0, '#ffd4dc');
    bodyGrad.addColorStop(0.45, '#f5a6b4');
    bodyGrad.addColorStop(0.82, '#d67c8b');
    bodyGrad.addColorStop(1, '#ad5765');

    ctx.fillStyle = bodyGrad;
    ctx.beginPath();
    // Top back curve
    ctx.moveTo(-35, -26);
    ctx.bezierCurveTo(-10, -34, 20, -31, 42, -22);
    // Chest / Front curve
    ctx.bezierCurveTo(58, -14, 58, 14, 38, 24);
    // Plump belly curve
    ctx.bezierCurveTo(12, 33, -20, 32, -42, 22);
    // Rump curve
    ctx.bezierCurveTo(-62, 12, -60, -18, -35, -26);
    ctx.closePath();
    ctx.fill();

    // Subtle warm skin folds & mud smudges on belly/legs
    ctx.fillStyle = 'rgba(95, 70, 50, 0.16)';
    ctx.beginPath();
    ctx.ellipse(-12, 20, 26, 7, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-38, 8, 12, 8, -0.3, 0, Math.PI * 2);
    ctx.fill();

    // 5. Near-side Legs
    drawPigLeg(-38, 19, false);
    drawPigLeg(18, 19, false);

    // Shoulder / thigh crease lines
    ctx.strokeStyle = 'rgba(165, 80, 95, 0.45)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(18, 14, 13, -0.6, 0.8);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(-36, 12, 15, -0.4, 0.9);
    ctx.stroke();

    // 6. Back Ear (behind head)
    ctx.fillStyle = '#cf7282';
    ctx.beginPath();
    ctx.moveTo(45, -24);
    ctx.quadraticCurveTo(58, -42, 70, -32);
    ctx.quadraticCurveTo(62, -18, 48, -18);
    ctx.closePath();
    ctx.fill();

    // 7. Pig Head & Jowl
    const headGrad = ctx.createRadialGradient(48, -14, 5, 48, -6, 36);
    headGrad.addColorStop(0, '#ffd4dc');
    headGrad.addColorStop(0.6, '#f2a0ae');
    headGrad.addColorStop(1, '#c97180');

    ctx.fillStyle = headGrad;
    ctx.beginPath();
    ctx.moveTo(30, -24);
    // Forehead slope down to snout
    ctx.bezierCurveTo(48, -30, 58, -22, 66, -13);
    // Snout bridge
    ctx.lineTo(78, -9);
    // Snout flat front
    ctx.quadraticCurveTo(82, -2, 75, 5);
    // Mouth / lower jaw / plump jowl
    ctx.quadraticCurveTo(64, 7, 56, 14);
    ctx.bezierCurveTo(44, 20, 26, 15, 26, -2);
    ctx.closePath();
    ctx.fill();

    // Smile / Mouth crease
    ctx.strokeStyle = '#994352';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(68, 3);
    ctx.quadraticCurveTo(59, 6, 54, 2);
    ctx.stroke();

    // Flat Snout Disc
    ctx.fillStyle = '#ffbac7';
    ctx.strokeStyle = '#c46877';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.ellipse(76, -2, 5.5, 8.5, 0.22, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Nostrils
    ctx.fillStyle = '#6e2532';
    ctx.beginPath();
    ctx.ellipse(75.5, -4.5, 1.6, 2.6, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(78.5, -1, 1.4, 2.4, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Eye & Eyelashes
    ctx.fillStyle = '#24181b';
    ctx.beginPath();
    ctx.arc(54, -11, 3.2, 0, Math.PI * 2);
    ctx.fill();
    // Eye catchlight
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(55, -12, 1.1, 0, Math.PI * 2);
    ctx.fill();
    // Upper eyelid crease
    ctx.strokeStyle = '#b05a68';
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.arc(54, -11, 4.8, Math.PI * 1.1, Math.PI * 1.9);
    ctx.stroke();

    // Front Floppy Ear
    const earGrad = ctx.createLinearGradient(32, -28, 55, -10);
    earGrad.addColorStop(0, '#f5a6b4');
    earGrad.addColorStop(1, '#d97585');
    ctx.fillStyle = earGrad;
    ctx.beginPath();
    ctx.moveTo(32, -20);
    ctx.bezierCurveTo(34, -36, 54, -36, 58, -22);
    ctx.bezierCurveTo(52, -16, 42, -14, 34, -15);
    ctx.closePath();
    ctx.fill();

    // Inner ear shadow
    ctx.fillStyle = '#b85867';
    ctx.beginPath();
    ctx.moveTo(36, -19);
    ctx.quadraticCurveTo(44, -28, 53, -22);
    ctx.quadraticCurveTo(45, -17, 36, -17);
    ctx.closePath();
    ctx.fill();

    // Fine bristles / hairs along back
    ctx.strokeStyle = 'rgba(255, 235, 240, 0.5)';
    ctx.lineWidth = 0.8;
    for (let b = -35; b < 30; b += 4) {
      ctx.beginPath();
      ctx.moveTo(b, -28 + Math.abs(b) * 0.08);
      ctx.lineTo(b - 2, -31 + Math.abs(b) * 0.08);
      ctx.stroke();
    }

    ctx.restore();
  }

  // Render the pig firmly on the left bank, facing right toward the flamingos
  drawPig(95, 375, 1.12);

  // --- 6. Foreground Grass & Details ---
  // Blades of grass around the pig's hooves and bank edge
  const grassPositions = [
    { x: 25, y: 445, n: 10 },
    { x: 85, y: 448, n: 8 },
    { x: 145, y: 438, n: 12 },
    { x: 185, y: 395, n: 10 },
    { x: 40, y: 360, n: 9 },
    { x: 165, y: 485, n: 14 }
  ];

  grassPositions.forEach((gp, idx) => {
    for (let i = 0; i < gp.n; i++) {
      const gx = gp.x + (i - gp.n / 2) * 3.5;
      const gy = gp.y + seededRandom(idx * 20 + i) * 6;
      const gh = 14 + seededRandom(idx * 30 + i) * 18;
      const glean = (seededRandom(idx * 40 + i) - 0.5) * 14;
      ctx.strokeStyle = i % 2 === 0 ? '#557336' : '#73944b';
      ctx.lineWidth = 1.8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(gx, gy);
      ctx.quadraticCurveTo(gx + glean * 0.4, gy - gh * 0.6, gx + glean, gy - gh);
      ctx.stroke();
    }
  });

  // Subtle warm atmospheric vignette
  const vig = ctx.createRadialGradient(256, 256, 180, 256, 256, 360);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(20, 15, 10, 0.18)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}