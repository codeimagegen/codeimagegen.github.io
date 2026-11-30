async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Simple deterministic PRNG for rich natural textures
  let seed = 421337;
  function rand() {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  }
  function randRange(min, max) {
    return min + rand() * (max - min);
  }

  // --- 1. SKY ---
  const skyGrad = ctx.createLinearGradient(0, 0, 0, 125);
  skyGrad.addColorStop(0, '#4a90d6');
  skyGrad.addColorStop(0.5, '#7bb8ed');
  skyGrad.addColorStop(1, '#c5e5fc');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0, 0, 512, 125);

  // Soft distant atmospheric clouds
  ctx.save();
  for (let i = 0; i < 25; i++) {
    const cx = randRange(0, 512);
    const cy = randRange(15, 95);
    const rx = randRange(30, 90);
    const ry = randRange(6, 18);
    const cGrad = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx);
    cGrad.addColorStop(0, 'rgba(255, 255, 255, 0.35)');
    cGrad.addColorStop(1, 'rgba(255, 255, 255, 0)');
    ctx.fillStyle = cGrad;
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 2. DISTANT MOUNTAINS & FAR BANK ---
  // Far misty mountains
  ctx.beginPath();
  ctx.moveTo(0, 118);
  for (let x = 0; x <= 512; x += 16) {
    const y = 92 - Math.sin(x * 0.012) * 18 - Math.cos(x * 0.028) * 10 + randRange(-2, 2);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(512, 125);
  ctx.lineTo(0, 125);
  ctx.closePath();
  const mtGrad = ctx.createLinearGradient(0, 65, 0, 120);
  mtGrad.addColorStop(0, '#6c93b8');
  mtGrad.addColorStop(1, '#9abdd9');
  ctx.fillStyle = mtGrad;
  ctx.fill();

  // Far shore lush tree line (Y = 115)
  const horizonY = 116;
  function drawDistantTrees(isReflection) {
    ctx.save();
    if (isReflection) {
      ctx.translate(0, horizonY * 2);
      ctx.scale(1, -1.25);
      ctx.globalAlpha = 0.55;
    }

    // Base dark foliage mass
    ctx.beginPath();
    ctx.moveTo(0, horizonY);
    for (let x = 0; x <= 512; x += 4) {
      const h = 14 + Math.sin(x * 0.04) * 8 + Math.cos(x * 0.11) * 5 + randRange(0, 6);
      ctx.lineTo(x, horizonY - h);
    }
    ctx.lineTo(512, horizonY);
    ctx.closePath();
    ctx.fillStyle = '#1b3d26';
    ctx.fill();

    // Layered sunlit tree crowns
    const treeColors = ['#244d2e', '#2e6138', '#3c7843', '#528f4d', '#6ba65b'];
    for (let layer = 0; layer < 5; layer++) {
      ctx.fillStyle = treeColors[layer];
      for (let i = 0; i < 75; i++) {
        const tx = randRange(0, 512);
        const baseH = 8 + Math.sin(tx * 0.04) * 7;
        const ty = horizonY - randRange(2, baseH + 8) + layer * 1.5;
        const r = randRange(4, 11 - layer);
        ctx.beginPath();
        ctx.arc(tx, ty, r, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Far shoreline highlight
    if (!isReflection) {
      ctx.strokeStyle = '#6c7a65';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, horizonY);
      ctx.lineTo(512, horizonY);
      ctx.stroke();
    }
    ctx.restore();
  }

  drawDistantTrees(false);

  // --- 3. TRANQUIL AZURE LAKE ---
  const waterGrad = ctx.createLinearGradient(0, horizonY, 0, 512);
  waterGrad.addColorStop(0, '#5aa9e6');     // Sky reflection near horizon
  waterGrad.addColorStop(0.18, '#2186d4');  // Bright azure
  waterGrad.addColorStop(0.45, '#0b6ab5');  // Deep rich azure
  waterGrad.addColorStop(0.75, '#074f8f');  // Deeper foreground azure
  waterGrad.addColorStop(1, '#05396b');     // Deepest tranquil blue-teal
  ctx.fillStyle = waterGrad;
  ctx.fillRect(0, horizonY, 512, 512 - horizonY);

  // Reflect far trees into water
  seed = 421337; // reset seed partially or just draw reflection
  drawDistantTrees(true);

  // Right-side overhanging greenery reflection in water
  const greenReflGrad = ctx.createRadialGradient(460, 170, 10, 440, 210, 180);
  greenReflGrad.addColorStop(0, 'rgba(22, 65, 38, 0.55)');
  greenReflGrad.addColorStop(0.5, 'rgba(28, 82, 50, 0.3)');
  greenReflGrad.addColorStop(1, 'rgba(11, 106, 181, 0)');
  ctx.fillStyle = greenReflGrad;
  ctx.fillRect(240, horizonY, 272, 240);

  // Left-side bank reflection in water
  const leftGreenRefl = ctx.createLinearGradient(0, 120, 290, 380);
  leftGreenRefl.addColorStop(0, 'rgba(20, 62, 38, 0.7)');
  leftGreenRefl.addColorStop(0.5, 'rgba(25, 78, 52, 0.35)');
  leftGreenRefl.addColorStop(1, 'rgba(11, 106, 181, 0)');
  ctx.fillStyle = leftGreenRefl;
  ctx.fillRect(0, horizonY, 320, 400);

  // Water ripples / sky reflection streaks across the lake
  ctx.save();
  for (let y = horizonY + 1; y < 512; y += 1.5 + (y - horizonY) * 0.012) {
    const t = (y - horizonY) / (512 - horizonY);
    const numStreaks = Math.floor(randRange(3, 8));
    for (let s = 0; s < numStreaks; s++) {
      const sx = randRange(0, 512);
      const sw = randRange(15, 70) * (0.4 + t * 1.4);
      const sh = 0.6 + t * 1.6;
      const isLight = rand() > 0.45;
      ctx.fillStyle = isLight
        ? `rgba(165, 222, 255, ${0.08 + (1 - t) * 0.14})`
        : `rgba(4, 42, 82, ${0.12 + t * 0.12})`;
      ctx.beginPath();
      ctx.ellipse(sx, y, sw, sh, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // --- 4. SHORELINE SHALLOWS & SUBMERGED STONES (Left / Bottom-Left) ---
  // Define the diagonal shoreline curve: from (165, 116) down to (0, 440)
  function getShoreX(y) {
    const t = (y - 116) / (440 - 116);
    return 175 * (1 - t) - Math.sin(t * Math.PI * 2.5) * 18 + Math.cos(t * 7) * 6;
  }

  // Amber/turquoise shallow water glow along the bank
  ctx.save();
  for (let y = 120; y < 460; y += 4) {
    const sx = getShoreX(y);
    const grad = ctx.createRadialGradient(sx + 10, y, 5, sx + 25, y, 85);
    grad.addColorStop(0, 'rgba(62, 128, 110, 0.32)');
    grad.addColorStop(0.4, 'rgba(32, 138, 158, 0.22)');
    grad.addColorStop(1, 'rgba(11, 106, 181, 0)');
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(sx + 20, y, 85, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Submerged pebbles visible in clear shallow water
  ctx.save();
  for (let i = 0; i < 140; i++) {
    const py = randRange(150, 460);
    const sx = getShoreX(py);
    const px = sx + randRange(-10, 55);
    const prx = randRange(2, 6);
    const pry = prx * randRange(0.5, 0.8);
    const depth = Math.max(0, (px - sx) / 55);
    ctx.fillStyle = `rgba(${40 + rand() * 30}, ${75 + rand() * 30}, ${85 + rand() * 30}, ${(1 - depth) * 0.45})`;
    ctx.beginPath();
    ctx.ellipse(px, py, prx, pry, randRange(-0.3, 0.3), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // --- 5. LEFT LAKE BANK (EARTH, STONES, MOSS, LUSH GREENERY) ---
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(0, 116);
  for (let y = 116; y <= 450; y += 4) {
    ctx.lineTo(Math.max(0, getShoreX(y)), y);
  }
  ctx.lineTo(0, 450);
  ctx.closePath();

  const bankGrad = ctx.createLinearGradient(0, 116, 160, 420);
  bankGrad.addColorStop(0, '#2b3d24');
  bankGrad.addColorStop(0.5, '#3b3526');
  bankGrad.addColorStop(1, '#29231a');
  ctx.fillStyle = bankGrad;
  ctx.fill();
  ctx.restore();

  // Shoreline rocks & wet stones along the water's edge
  ctx.save();
  for (let y = 122; y < 445; y += randRange(4, 9)) {
    const sx = getShoreX(y);
    const count = Math.floor(randRange(2, 5));
    for (let c = 0; c < count; c++) {
      const rx = sx + randRange(-24, 8);
      const ry = y + randRange(-4, 4);
      const radX = randRange(4, 13) * (0.6 + (y / 512) * 0.7);
      const radY = radX * randRange(0.55, 0.8);

      // Rock shadow
      ctx.fillStyle = 'rgba(5, 18, 28, 0.55)';
      ctx.beginPath();
      ctx.ellipse(rx + 1, ry + 2.5, radX, radY, 0, 0, Math.PI * 2);
      ctx.fill();

      // Rock body
      const rGrad = ctx.createLinearGradient(rx - radX, ry - radY, rx + radX, ry + radY);
      const tone = Math.floor(randRange(65, 115));
      rGrad.addColorStop(0, `rgb(${tone + 25}, ${tone + 22}, ${tone + 15})`);
      rGrad.addColorStop(0.6, `rgb(${tone}, ${tone - 3}, ${tone - 8})`);
      rGrad.addColorStop(1, `rgb(${tone - 35}, ${tone - 35}, ${tone - 38})`);
      ctx.fillStyle = rGrad;
      ctx.beginPath();
      ctx.ellipse(rx, ry, radX, radY, randRange(-0.25, 0.25), 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Mooring wooden posts near the bows of the three boats
  const posts = [
    { x: 122, y: 174, h: 24, r: 3.2 },
    { x: 96,  y: 232, h: 28, r: 3.8 },
    { x: 64,  y: 300, h: 32, r: 4.4 }
  ];

  // --- 6. THREE SLEEK DARK WOODEN BOATS ---
  /**
   * Draws a sleek, realistic dark mahogany/walnut wooden rowboat with ribs,
   * gunwales, thwarts (seats), tucked wooden oars, and water reflections.
   */
  function drawWoodenBoat(cfg) {
    const { cx, cy, length, width, angle, ropeTarget } = cfg;
    const L = length / 2;
    const W = width / 2;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // Helper for the sleek pointed boat outline
    function traceHullPath(scaleX = 1, scaleY = 1, offsetX = 0, offsetY = 0) {
      const l = L * scaleX;
      const w = W * scaleY;
      ctx.beginPath();
      // Bow (left, pointed sleek tip)
      ctx.moveTo(-l + offsetX, offsetY);
      // Top curve (port side) to slightly tapered stern
      ctx.bezierCurveTo(
        -l * 0.48 + offsetX, -w * 1.02 + offsetY,
        l * 0.42 + offsetX, -w * 0.98 + offsetY,
        l + offsetX, -w * 0.24 + offsetY
      );
      // Stern transom (rounded sleek stern)
      ctx.quadraticCurveTo(
        l * 1.03 + offsetX, offsetY,
        l + offsetX, w * 0.24 + offsetY
      );
      // Bottom curve (starboard side) back to bow
      ctx.bezierCurveTo(
        l * 0.42 + offsetX, w * 0.98 + offsetY,
        -l * 0.48 + offsetX, w * 1.02 + offsetY,
        -l + offsetX, offsetY
      );
      ctx.closePath();
    }

    // 6a. Deep water reflection & shadow beneath the boat
    for (let i = 4; i >= 1; i--) {
      traceHullPath(1.02, 1.08 + i * 0.08, -2, 8 + i * 3.5);
      ctx.fillStyle = `rgba(3, 22, 42, ${0.22 - i * 0.035})`;
      ctx.fill();
    }

    // Rippled reflection streaks under the hull
    ctx.save();
    traceHullPath(1.03, 1.25, 0, 18);
    ctx.clip();
    for (let rx = -L; rx < L; rx += 5) {
      const ry = W * 0.7 + randRange(2, 16);
      ctx.fillStyle = rand() > 0.3 ? 'rgba(28, 14, 8, 0.38)' : 'rgba(130, 195, 240, 0.22)';
      ctx.fillRect(rx, ry, randRange(8, 22), 2.2);
    }
    ctx.restore();

    // 6b. Outer Hull Side (visible on the lower/starboard side due to 3D perspective)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(-L, 0);
    ctx.bezierCurveTo(-L * 0.48, W * 1.02, L * 0.42, W * 0.98, L, W * 0.24);
    ctx.lineTo(L * 0.97, W * 0.24 + 13);
    ctx.bezierCurveTo(L * 0.40, W * 1.12 + 12, -L * 0.45, W * 1.10 + 11, -L + 3, 5);
    ctx.closePath();

    const hullSideGrad = ctx.createLinearGradient(0, W * 0.2, 0, W + 15);
    hullSideGrad.addColorStop(0, '#4a2512');   // Varnished mahogany highlight
    hullSideGrad.addColorStop(0.35, '#2b1308'); // Deep walnut
    hullSideGrad.addColorStop(0.8, '#170904');  // Shadow near waterline
    hullSideGrad.addColorStop(1, '#0d0502');
    ctx.fillStyle = hullSideGrad;
    ctx.fill();

    // Lapstrake plank lines on outer hull side
    ctx.clip();
    for (let p = 1; p <= 3; p++) {
      const pyOff = p * 3.6;
      ctx.beginPath();
      ctx.moveTo(-L, pyOff);
      ctx.bezierCurveTo(-L * 0.48, W * 1.02 + pyOff, L * 0.42, W * 0.98 + pyOff, L, W * 0.24 + pyOff);
      ctx.strokeStyle = 'rgba(255, 190, 140, 0.14)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-L, pyOff + 1);
      ctx.bezierCurveTo(-L * 0.48, W * 1.02 + pyOff + 1, L * 0.42, W * 0.98 + pyOff + 1, L, W * 0.24 + pyOff + 1);
      ctx.strokeStyle = 'rgba(0, 0, 0, 0.5)';
      ctx.lineWidth = 1;
      ctx.stroke();
    }

    // Subtle upward water bounce-light on glossy dark hull
    const bounceGrad = ctx.createLinearGradient(-L * 0.5, W * 0.6, L * 0.5, W + 10);
    bounceGrad.addColorStop(0, 'rgba(90, 175, 235, 0)');
    bounceGrad.addColorStop(0.5, 'rgba(110, 195, 250, 0.18)');
    bounceGrad.addColorStop(1, 'rgba(90, 175, 235, 0)');
    ctx.fillStyle = bounceGrad;
    ctx.fillRect(-L, 0, L * 2, W + 20);
    ctx.restore();

    // 6c. Interior Hull Cavity
    ctx.save();
    traceHullPath(0.96, 0.90, 0, 0);
    const insideGrad = ctx.createLinearGradient(0, -W, 0, W);
    insideGrad.addColorStop(0, '#1a0b05');   // Shaded under upper gunwale
    insideGrad.addColorStop(0.28, '#381b0d'); // Warm dark wood floor
    insideGrad.addColorStop(0.65, '#4d2714'); // Sunlit lower interior curve
    insideGrad.addColorStop(1, '#261107');
    ctx.fillStyle = insideGrad;
    ctx.fill();
    ctx.clip();

    // Interior longitudinal plank lines & wood grain
    for (let st = -W; st <= W; st += 3.2) {
      ctx.beginPath();
      ctx.moveTo(-L, st * 0.25);
      ctx.quadraticCurveTo(0, st * 1.15, L, st * 0.3);
      ctx.strokeStyle = st % 6.4 < 3.2 ? 'rgba(18, 7, 2, 0.45)' : 'rgba(115, 62, 32, 0.18)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    // Center keel plank / floorboards
    ctx.fillStyle = 'rgba(30, 12, 5, 0.45)';
    ctx.fillRect(-L * 0.75, -3.5, L * 1.5, 7);
    ctx.strokeStyle = 'rgba(95, 50, 25, 0.35)';
    ctx.lineWidth = 0.8;
    ctx.strokeRect(-L * 0.75, -3.5, L * 1.5, 7);

    // Structural wooden ribs (frames) curving across the interior
    for (let rx = -L * 0.72; rx <= L * 0.78; rx += L * 0.16) {
      ctx.beginPath();
      ctx.moveTo(rx, -W);
      ctx.quadraticCurveTo(rx - 4, 0, rx, W);
      ctx.strokeStyle = 'rgba(12, 4, 1, 0.65)';
      ctx.lineWidth = 3.2;
      ctx.stroke();

      // Rib top highlight
      ctx.beginPath();
      ctx.moveTo(rx + 1.2, -W);
      ctx.quadraticCurveTo(rx - 2.8, 0, rx + 1.2, W);
      ctx.strokeStyle = 'rgba(120, 68, 38, 0.35)';
      ctx.lineWidth = 1.1;
      ctx.stroke();
    }

    // 6d. Wooden Thwarts (Seats) & Bow/Stern Decks
    // Bow triangular deck
    ctx.beginPath();
    ctx.moveTo(-L, 0);
    ctx.lineTo(-L * 0.64, -W * 0.8);
    ctx.quadraticCurveTo(-L * 0.60, 0, -L * 0.64, W * 0.8);
    ctx.closePath();
    const deckGrad = ctx.createLinearGradient(-L, -W * 0.5, -L * 0.6, W * 0.5);
    deckGrad.addColorStop(0, '#592e18');
    deckGrad.addColorStop(0.5, '#42200e');
    deckGrad.addColorStop(1, '#2b1307');
    ctx.fillStyle = deckGrad;
    ctx.fill();
    ctx.strokeStyle = '#170903';
    ctx.lineWidth = 1.2;
    ctx.stroke();

    // Stern seat deck
    ctx.beginPath();
    ctx.moveTo(L * 0.68, -W * 0.85);
    ctx.lineTo(L, -W * 0.25);
    ctx.lineTo(L, W * 0.25);
    ctx.lineTo(L * 0.68, W * 0.85);
    ctx.quadraticCurveTo(L * 0.65, 0, L * 0.68, -W * 0.85);
    ctx.closePath();
    ctx.fillStyle = deckGrad;
    ctx.fill();
    ctx.stroke();

    // Three bench seats (thwarts)
    const seatPositions = [-L * 0.32, L * 0.04, L * 0.38];
    const seatWidths = [11, 13, 11];
    seatPositions.forEach((sx, idx) => {
      const sw = seatWidths[idx];
      // Cast shadow on hull floor under seat
      ctx.fillStyle = 'rgba(5, 2, 0, 0.55)';
      ctx.fillRect(sx - sw / 2 + 2, -W, sw + 3, W * 2);

      // Seat plank
      const sGrad = ctx.createLinearGradient(sx - sw / 2, -W * 0.8, sx + sw / 2, W * 0.8);
      sGrad.addColorStop(0, '#63341b');
      sGrad.addColorStop(0.5, '#4c2612');
      sGrad.addColorStop(1, '#331709');
      ctx.fillStyle = sGrad;
      ctx.fillRect(sx - sw / 2, -W, sw, W * 2);

      // Seat edge highlight & grain
      ctx.strokeStyle = 'rgba(165, 98, 56, 0.45)';
      ctx.lineWidth = 1;
      ctx.strokeRect(sx - sw / 2, -W, sw, W * 2);
    });

    // 6e. Pair of Oars Tucked Neatly Inside
    function drawOar(yOff, angleOff, bladeAtStern) {
      ctx.save();
      ctx.translate(0, yOff);
      ctx.rotate(angleOff);
      const dir = bladeAtStern ? 1 : -1;
      const oarLen = L * 0.72;

      // Oar shadow on seats/floor
      ctx.strokeStyle = 'rgba(8, 3, 1, 0.65)';
      ctx.lineWidth = 4.2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-oarLen * 0.85 * dir, 2.5);
      ctx.lineTo(oarLen * 0.85 * dir, 2.5);
      ctx.stroke();

      // Oar shaft (warm varnished ash/spruce wood contrasting nicely with dark hull)
      const oarGrad = ctx.createLinearGradient(0, -2.5, 0, 2.5);
      oarGrad.addColorStop(0, '#c28b52');
      oarGrad.addColorStop(0.4, '#9c6633');
      oarGrad.addColorStop(1, '#543214');

      ctx.strokeStyle = oarGrad;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-oarLen * 0.82 * dir, 0);
      ctx.lineTo(oarLen * 0.42 * dir, 0);
      ctx.stroke();

      // Leather collar sleeve on shaft
      ctx.strokeStyle = '#2e1608';
      ctx.lineWidth = 4.0;
      ctx.beginPath();
      ctx.moveTo(-oarLen * 0.35 * dir, 0);
      ctx.lineTo(-oarLen * 0.24 * dir, 0);
      ctx.stroke();

      // Oar grip handle
      ctx.strokeStyle = '#d49f66';
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-oarLen * 0.88 * dir, 0);
      ctx.lineTo(-oarLen * 0.76 * dir, 0);
      ctx.stroke();

      // Sleek Spoon Blade
      ctx.beginPath();
      ctx.moveTo(oarLen * 0.35 * dir, -1.2);
      ctx.bezierCurveTo(
        oarLen * 0.55 * dir, -5.2,
        oarLen * 0.78 * dir, -5.5,
        oarLen * 0.86 * dir, -3.2
      );
      ctx.lineTo(oarLen * 0.86 * dir, 3.2);
      ctx.bezierCurveTo(
        oarLen * 0.78 * dir, 5.5,
        oarLen * 0.55 * dir, 5.2,
        oarLen * 0.35 * dir, 1.2
      );
      ctx.closePath();

      // Blade shadow
      ctx.save();
      ctx.translate(1, 2.5);
      ctx.fillStyle = 'rgba(8, 3, 1, 0.55)';
      ctx.fill();
      ctx.restore();

      const bladeGrad = ctx.createLinearGradient(0, -5, 0, 5);
      bladeGrad.addColorStop(0, '#ba824a');
      bladeGrad.addColorStop(0.5, '#8f5b29');
      bladeGrad.addColorStop(1, '#4f2e11');
      ctx.fillStyle = bladeGrad;
      ctx.fill();

      // Dark painted tip band on oar blade
      ctx.save();
      ctx.clip();
      ctx.fillStyle = '#291207';
      ctx.fillRect(oarLen * 0.76 * dir - 4, -7, 12, 14);
      ctx.restore();

      // Center spine highlight along blade
      ctx.strokeStyle = 'rgba(235, 195, 145, 0.45)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(oarLen * 0.35 * dir, 0);
      ctx.lineTo(oarLen * 0.83 * dir, 0);
      ctx.stroke();

      ctx.restore();
    }

    // Draw the two oars resting neatly inside
    drawOar(-W * 0.25, 0.035, true);
    drawOar(W * 0.23, -0.04, true);

    ctx.restore(); // End interior clip

    // 6f. Thick Polished Gunwales (Rim of the Boat)
    traceHullPath(1.0, 1.0, 0, 0);
    ctx.strokeStyle = '#1a0a04';
    ctx.lineWidth = 5.2;
    ctx.stroke();

    traceHullPath(0.985, 0.965, 0, 0);
    const rimGrad = ctx.createLinearGradient(-L, -W, L, W);
    rimGrad.addColorStop(0, '#784122');
    rimGrad.addColorStop(0.35, '#965632');
    rimGrad.addColorStop(0.7, '#5e3016');
    rimGrad.addColorStop(1, '#3d1c0a');
    ctx.strokeStyle = rimGrad;
    ctx.lineWidth = 3.2;
    ctx.stroke();

    // Specular sunlight highlight along the top edge of gunwales
    traceHullPath(0.985, 0.965, 0, -0.6);
    ctx.strokeStyle = 'rgba(235, 180, 135, 0.42)';
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Brass oarlocks (rowlocks) mounted on gunwales
    [-0.08 * L, 0.26 * L].forEach(ox => {
      [-W * 0.95, W * 0.95].forEach(oy => {
        ctx.fillStyle = '#c49b45';
        ctx.beginPath();
        ctx.arc(ox, oy, 2.1, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#fff0b8';
        ctx.beginPath();
        ctx.arc(ox - 0.5, oy - 0.5, 0.8, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    // Brass bow stem fitting & mooring ring
    ctx.fillStyle = '#b88e3e';
    ctx.beginPath();
    ctx.arc(-L + 3, 0, 2.3, 0, Math.PI * 2);
    ctx.fill();

    // Coiled mooring rope on the bow deck
    ctx.strokeStyle = '#9e845c';
    ctx.lineWidth = 1.4;
    for (let r = 2; r <= 5.5; r += 1.5) {
      ctx.beginPath();
      ctx.ellipse(-L * 0.78, 1, r * 1.3, r * 0.8, 0.2, 0, Math.PI * 2);
      ctx.stroke();
    }

    // 6g. Gentle Waterline Lapping Ripples Around the Hull
    ctx.save();
    for (let i = 0; i < 3; i++) {
      traceHullPath(1.03 + i * 0.025, 1.12 + i * 0.07, 0, 5 + i * 2);
      ctx.strokeStyle = `rgba(175, 228, 255, ${0.28 - i * 0.08})`;
      ctx.lineWidth = 1.2 - i * 0.25;
      ctx.setLineDash([12 + i * 5, 8 + i * 6, 4, 9]);
      ctx.stroke();
    }
    ctx.restore();

    ctx.restore(); // End boat transform

    // 6h. Mooring Rope Tying Bow to Bank Post
    if (ropeTarget) {
      const bowX = cx - Math.cos(angle) * L;
      const bowY = cy - Math.sin(angle) * L;

      // Rope shadow on water/bank
      ctx.beginPath();
      ctx.moveTo(bowX, bowY + 3);
      ctx.quadraticCurveTo((bowX + ropeTarget.x) / 2, (bowY + ropeTarget.y) / 2 + 12, ropeTarget.x, ropeTarget.y + 4);
      ctx.strokeStyle = 'rgba(5, 20, 30, 0.45)';
      ctx.lineWidth = 2.2;
      ctx.stroke();

      // Natural hemp rope
      ctx.beginPath();
      ctx.moveTo(bowX, bowY);
      ctx.quadraticCurveTo((bowX + ropeTarget.x) / 2, (bowY + ropeTarget.y) / 2 + 7, ropeTarget.x, ropeTarget.y - ropeTarget.h * 0.65);
      ctx.strokeStyle = '#ab9167';
      ctx.lineWidth = 1.8;
      ctx.stroke();

      // Rope texture dashes
      ctx.strokeStyle = '#6e5836';
      ctx.lineWidth = 1.2;
      ctx.setLineDash([2, 2]);
      ctx.stroke();
      ctx.setLineDash([]);
    }
  }

  // Draw the wooden mooring posts on the bank
  posts.forEach(p => {
    // Post shadow
    ctx.fillStyle = 'rgba(8, 18, 12, 0.55)';
    ctx.beginPath();
    ctx.ellipse(p.x + 6, p.y + 2, p.r * 2.2, p.r * 0.9, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Post cylinder
    const pGrad = ctx.createLinearGradient(p.x - p.r, p.y, p.x + p.r, p.y);
    pGrad.addColorStop(0, '#5e432c');
    pGrad.addColorStop(0.5, '#3d2918');
    pGrad.addColorStop(1, '#1f130a');
    ctx.fillStyle = pGrad;
    ctx.fillRect(p.x - p.r, p.y - p.h, p.r * 2, p.h);

    // Post top cap
    ctx.fillStyle = '#75563c';
    ctx.beginPath();
    ctx.ellipse(p.x, p.y - p.h, p.r, p.r * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
  });

  // Render the 3 sleek wooden boats positioned close to each other from back to front
  const boatsConfig = [
    {
      // Furthest boat (upper-middle)
      cx: 218,
      cy: 196,
      length: 174,
      width: 44,
      angle: 0.14,
      ropeTarget: posts[0]
    },
    {
      // Middle boat
      cx: 212,
      cy: 264,
      length: 204,
      width: 52,
      angle: 0.20,
      ropeTarget: posts[1]
    },
    {
      // Closest foreground boat
      cx: 202,
      cy: 348,
      length: 236,
      width: 60,
      angle: 0.25,
      ropeTarget: posts[2]
    }
  ];

  boatsConfig.forEach(b => drawWoodenBoat(b));

  // --- 7. FOREGROUND LUSH GREENERY, GRASSES, REEDS & OVERHANGING BRANCHES ---
  // Helper to draw natural clusters of grass/reeds along the bank
  function drawGrassClump(baseX, baseY, numBlades, minH, maxH, spread, sway) {
    ctx.save();
    for (let i = 0; i < numBlades; i++) {
      const h = randRange(minH, maxH);
      const angle = randRange(-spread, spread) + sway;
      const tipX = baseX + Math.sin(angle) * h;
      const tipY = baseY - Math.cos(angle) * h;
      const cpX = baseX + Math.sin(angle * 0.5) * (h * 0.55);
      const cpY = baseY - Math.cos(angle * 0.5) * (h * 0.55);

      // Blade shadow in water/bank
      if (i % 2 === 0) {
        ctx.beginPath();
        ctx.moveTo(baseX, baseY);
        ctx.quadraticCurveTo(cpX, baseY + (baseY - cpY) * 0.45, tipX, baseY + (baseY - tipY) * 0.45);
        ctx.strokeStyle = 'rgba(8, 30, 22, 0.25)';
        ctx.lineWidth = 1.4;
        ctx.stroke();
      }

      // Grass blade
      ctx.beginPath();
      ctx.moveTo(baseX - 1, baseY);
      ctx.quadraticCurveTo(cpX, cpY, tipX, tipY);
      ctx.quadraticCurveTo(cpX + 1.5, cpY + 1, baseX + 1, baseY);
      ctx.closePath();

      const gGrad = ctx.createLinearGradient(baseX, baseY, tipX, tipY);
      const isBright = rand() > 0.4;
      gGrad.addColorStop(0, '#16301b');
      gGrad.addColorStop(0.6, isBright ? '#386e34' : '#265227');
      gGrad.addColorStop(1, isBright ? '#7cb356' : '#4d823d');
      ctx.fillStyle = gGrad;
      ctx.fill();
    }
    ctx.restore();
  }

  // Lush mossy shrubs and foliage along the left bank
  function drawFoliageBush(cx, cy, radius, density) {
    ctx.save();
    // Base dark shadow
    for (let i = 0; i < density; i++) {
      const a = randRange(0, Math.PI * 2);
      const d = randRange(0, radius);
      const lx = cx + Math.cos(a) * d;
      const ly = cy + Math.sin(a) * d * 0.65;
      const r = randRange(4, 11);
      ctx.fillStyle = 'rgba(12, 28, 16, 0.7)';
      ctx.beginPath();
      ctx.arc(lx, ly + 3, r, 0, Math.PI * 2);
      ctx.fill();
    }
    // Mid-tone & sunlit leaves
    const leafPalette = ['#1d4223', '#29592d', '#3b7539', '#569446', '#7ab858', '#98cc68'];
    for (let layer = 0; layer < leafPalette.length; layer++) {
      ctx.fillStyle = leafPalette[layer];
      const count = Math.floor(density * (1 - layer * 0.14));
      for (let i = 0; i < count; i++) {
        const a = randRange(0, Math.PI * 2);
        const d = randRange(0, radius * (1 - layer * 0.06));
        const lx = cx + Math.cos(a) * d - layer * 0.6;
        const ly = cy + Math.sin(a) * d * 0.65 - layer * 1.2;
        const rx = randRange(3, 7.5 - layer * 0.6);
        const ry = rx * randRange(0.55, 0.85);
        ctx.beginPath();
        ctx.ellipse(lx, ly, rx, ry, randRange(-0.6, 0.6), 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  // Populate left bank with lush bushes, ferns, and grasses
  drawFoliageBush(125, 130, 32, 45);
  drawFoliageBush(85, 148, 38, 55);
  drawFoliageBush(35, 165, 45, 65);
  drawGrassClump(145, 152, 22, 16, 32, 0.45, 0.18);
  drawGrassClump(112, 185, 26, 18, 36, 0.4, 0.22);

  drawFoliageBush(55, 210, 42, 60);
  drawFoliageBush(15, 245, 48, 70);
  drawGrassClump(82, 248, 28, 22, 42, 0.45, 0.25);

  drawFoliageBush(25, 310, 46, 65);
  drawGrassClump(48, 330, 34, 26, 52, 0.5, 0.28);

  // Foreground bottom-left lush bank corner
  drawFoliageBush(18, 395, 55, 80);
  drawFoliageBush(55, 455, 62, 90);
  drawFoliageBush(10, 490, 70, 95);
  drawGrassClump(32, 415, 42, 32, 68, 0.55, 0.25);
  drawGrassClump(88, 468, 48, 35, 75, 0.6, 0.32);
  drawGrassClump(138, 505, 45, 30, 68, 0.55, 0.22);

  // Floating lily pads near the quiet bottom-right and left shallows
  function drawLilyPad(x, y, rx, ry, notchAngle) {
    ctx.save();
    ctx.translate(x, y);
    // Shadow
    ctx.fillStyle = 'rgba(4, 25, 42, 0.45)';
    ctx.beginPath();
    ctx.ellipse(1, 2, rx, ry, 0, notchAngle + 0.25, notchAngle + Math.PI * 2 - 0.25);
    ctx.lineTo(0, 2);
    ctx.closePath();
    ctx.fill();

    // Pad
    const pGrad = ctx.createRadialGradient(-rx * 0.2, -ry * 0.2, 1, 0, 0, rx);
    pGrad.addColorStop(0, '#5c9646');
    pGrad.addColorStop(0.7, '#386b2d');
    pGrad.addColorStop(1, '#22471c');
    ctx.fillStyle = pGrad;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, notchAngle + 0.25, notchAngle + Math.PI * 2 - 0.25);
    ctx.lineTo(0, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  const pads = [
    { x: 105, y: 392, rx: 9, ry: 4.5, a: 0.4 },
    { x: 122, y: 402, rx: 7, ry: 3.5, a: 2.1 },
    { x: 94,  y: 406, rx: 8, ry: 4.0, a: -1.2 },
    { x: 425, y: 445, rx: 11, ry: 5.2, a: 1.1 },
    { x: 448, y: 456, rx: 8.5, ry: 4.2, a: -0.5 },
    { x: 412, y: 462, rx: 9.5, ry: 4.6, a: 2.8 },
    { x: 465, y: 438, rx: 7.5, ry: 3.6, a: 0.2 }
  ];
  pads.forEach(p => drawLilyPad(p.x, p.y, p.rx, p.ry, p.a));

  // --- 8. OVERHANGING TREE BRANCHES & LUSH FOLIAGE (Top-Right & Top-Left Framing) ---
  function drawLeafCluster(cx, cy, radius, count) {
    ctx.save();
    const colors = ['#143019', '#1f4724', '#2e6331', '#46823e', '#68a64f', '#8ec765'];
    for (let c = 0; c < colors.length; c++) {
      ctx.fillStyle = colors[c];
      const n = Math.floor(count * (1 - c * 0.13));
      for (let i = 0; i < n; i++) {
        const ang = randRange(0, Math.PI * 2);
        const dist = randRange(0, radius * (1 - c * 0.05));
        const lx = cx + Math.cos(ang) * dist;
        const ly = cy + Math.sin(ang) * dist * 0.8 + (c > 3 ? -2 : 2);
        const lLen = randRange(5, 11 - c * 0.7);
        const lWid = lLen * randRange(0.35, 0.55);
        const rot = ang + randRange(-0.5, 0.5);

        ctx.save();
        ctx.translate(lx, ly);
        ctx.rotate(rot);
        ctx.beginPath();
        ctx.moveTo(-lLen, 0);
        ctx.quadraticCurveTo(0, -lWid, lLen, 0);
        ctx.quadraticCurveTo(0, lWid, -lLen, 0);
        ctx.fill();
        ctx.restore();
      }
    }
    ctx.restore();
  }

  // Right-side graceful overhanging branches framing the tranquil lake
  ctx.save();
  ctx.strokeStyle = '#291c12';
  ctx.lineCap = 'round';

  // Main upper-right branch
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(520, -10);
  ctx.bezierCurveTo(465, 25, 415, 42, 345, 78);
  ctx.stroke();

  // Secondary right branch
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(520, 45);
  ctx.bezierCurveTo(475, 72, 435, 98, 385, 132);
  ctx.stroke();

  // Delicate twigs
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(430, 44);
  ctx.quadraticCurveTo(390, 32, 355, 45);
  ctx.moveTo(445, 92);
  ctx.quadraticCurveTo(415, 118, 395, 148);
  ctx.stroke();
  ctx.restore();

  // Foliage clusters on overhanging branches
  drawLeafCluster(495, 18, 52, 85);
  drawLeafCluster(440, 38, 46, 75);
  drawLeafCluster(380, 58, 38, 60);
  drawLeafCluster(345, 78, 26, 40);
  drawLeafCluster(485, 75, 48, 75);
  drawLeafCluster(430, 108, 40, 62);
  drawLeafCluster(392, 138, 28, 45);

  // Subtle top-left framing foliage
  drawLeafCluster(18, 12, 42, 65);
  drawLeafCluster(68, 8, 32, 45);

  // --- 9. SPARKLING SUNLIGHT GLINTS & ATMOSPHERIC POLISH ---
  // Tiny sunlit sparkles on the tranquil azure water
  ctx.save();
  for (let i = 0; i < 65; i++) {
    const gx = randRange(180, 495);
    const gy = randRange(122, 430);
    // Avoid drawing sparkles directly on top of the boats
    const onBoat = boatsConfig.some(b => Math.hypot(gx - b.cx, gy - b.cy) < b.width * 0.9);
    if (!onBoat) {
      const size = randRange(0.8, 2.2);
      ctx.fillStyle = `rgba(235, 250, 255, ${randRange(0.35, 0.75)})`;
      ctx.beginPath();
      ctx.ellipse(gx, gy, size * 2.2, size * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.restore();

  // Warm golden-hour sunlight bloom from top-left & soft natural vignette
  const sunGlow = ctx.createRadialGradient(90, 20, 10, 140, 80, 380);
  sunGlow.addColorStop(0, 'rgba(255, 248, 220, 0.16)');
  sunGlow.addColorStop(0.5, 'rgba(255, 240, 200, 0.05)');
  sunGlow.addColorStop(1, 'rgba(255, 240, 200, 0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, 512, 512);

  const vignette = ctx.createRadialGradient(256, 256, 195, 256, 256, 370);
  vignette.addColorStop(0, 'rgba(0, 0, 0, 0)');
  vignette.addColorStop(1, 'rgba(2, 14, 24, 0.24)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}