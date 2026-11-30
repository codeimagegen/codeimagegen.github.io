async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded PRNG for deterministic architectural precision + consistent organic texture
  let seed = 421337;
  function rand() {
    seed |= 0;
    seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  function rRange(min, max) { return min + rand() * (max - min); }

  const BG = '#FAF8F5';
  const INK = '#161616';

  // 1. Paper Background & Fine Grain Texture
  ctx.fillStyle = BG;
  ctx.fillRect(0, 0, 512, 512);

  const imgData = ctx.getImageData(0, 0, 512, 512);
  const data = imgData.data;
  for (let i = 0; i < data.length; i += 4) {
    const noise = (rand() - 0.5) * 9;
    data[i] = Math.min(255, Math.max(0, data[i] + noise));
    data[i + 1] = Math.min(255, Math.max(0, data[i + 1] + noise));
    data[i + 2] = Math.min(255, Math.max(0, data[i + 2] + noise));
  }
  ctx.putImageData(imgData, 0, 0);

  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // --- Core Architectural Pen Primitives ---

  function sketchLine(x1, y1, x2, y2, weight = 0.8, alpha = 0.85, overshoot = 2.5, wobble = 0.45) {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len < 0.5) return;

    const nx = dx / len;
    const ny = dy / len;
    const px = -ny;
    const py = nx;

    const os1 = rand() * overshoot;
    const os2 = rand() * overshoot;
    const sx = x1 - nx * os1;
    const sy = y1 - ny * os1;
    const ex = x2 + nx * os2;
    const ey = y2 + ny * os2;

    const steps = Math.max(2, Math.floor(len / 14));
    ctx.beginPath();
    ctx.moveTo(sx, sy);

    for (let i = 1; i < steps; i++) {
      const t = i / steps;
      const bx = sx + (ex - sx) * t;
      const by = sy + (ey - sy) * t;
      // Sine envelope keeps endpoints fairly accurate while bowing slightly in middle
      const env = Math.sin(t * Math.PI);
      const offset = (rand() - 0.5) * wobble * 2 * (0.4 + 0.6 * env);
      ctx.lineTo(bx + px * offset, by + py * offset);
    }
    ctx.lineTo(ex, ey);
    ctx.strokeStyle = `rgba(22, 22, 22, ${alpha})`;
    ctx.lineWidth = weight;
    ctx.stroke();

    // Subtle secondary technical pass for heavier structural lines
    if (weight >= 1.1 && rand() > 0.35) {
      ctx.beginPath();
      ctx.moveTo(x1 + (rand() - 0.5) * 0.6, y1 + (rand() - 0.5) * 0.6);
      ctx.lineTo(x2 + (rand() - 0.5) * 0.6, y2 + (rand() - 0.5) * 0.6);
      ctx.strokeStyle = `rgba(22, 22, 22, ${alpha * 0.35})`;
      ctx.lineWidth = weight * 0.55;
      ctx.stroke();
    }
  }

  function sketchRect(x, y, w, h, weight = 0.8, alpha = 0.85, overshoot = 2.0, fill = true) {
    if (fill) {
      ctx.fillStyle = BG;
      ctx.fillRect(x, y, w, h);
    }
    sketchLine(x, y, x + w, y, weight, alpha, overshoot);
    sketchLine(x + w, y, x + w, y + h, weight, alpha, overshoot);
    sketchLine(x + w, y + h, x, y + h, weight, alpha, overshoot);
    sketchLine(x, y + h, x, y, weight, alpha, overshoot);
  }

  function hatchRect(x, y, w, h, angleDeg = 45, spacing = 3.5, weight = 0.45, alpha = 0.45) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    const rad = (angleDeg * Math.PI) / 180;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const diag = Math.hypot(w, h);
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const px = -sin;
    const py = cos;

    for (let d = -diag / 2; d <= diag / 2; d += spacing) {
      const ox = cx + px * d;
      const oy = cy + py * d;
      sketchLine(
        ox - cos * diag, oy - sin * diag,
        ox + cos * diag, oy + sin * diag,
        weight, alpha, 0, 0.25
      );
    }
    ctx.restore();
  }

  // --- 2. Architectural Construction & Guide Lines ---
  // Faint drafting layout lines extending beyond the building
  sketchLine(256, 35, 256, 485, 0.35, 0.18, 0, 0.1); // Center symmetry axis
  sketchLine(30, 170, 482, 170, 0.35, 0.15, 0, 0.1); // Eave datum
  sketchLine(30, 266, 482, 266, 0.35, 0.12, 0, 0.1); // 2nd floor sill datum
  sketchLine(30, 380, 482, 380, 0.35, 0.18, 0, 0.1); // Foundation datum
  sketchLine(106, 55, 106, 440, 0.35, 0.14, 0, 0.1); // Left wall axis
  sketchLine(406, 55, 406, 440, 0.35, 0.14, 0, 0.1); // Right wall axis

  // Background Sky Hatching & Delicate Cloud Contours
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(45, 300);
  ctx.lineTo(75, 130);
  ctx.lineTo(256, 42);
  ctx.lineTo(437, 130);
  ctx.lineTo(467, 300);
  ctx.closePath();
  ctx.clip();
  hatchRect(40, 40, 432, 240, -35, 6.5, 0.35, 0.13);
  ctx.restore();

  // Background Distant Tree Silhouettes (Behind House)
  function drawBackgroundTree(cx, cy, rx, ry) {
    ctx.save();
    ctx.beginPath();
    const lobes = 9;
    for (let i = 0; i <= lobes * 8; i++) {
      const a = (i / (lobes * 8)) * Math.PI * 2;
      const rMod = 1 + 0.12 * Math.sin(a * lobes) + 0.06 * Math.cos(a * (lobes * 2 + 1));
      const px = cx + Math.cos(a) * rx * rMod;
      const py = cy + Math.sin(a) * ry * rMod;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.strokeStyle = 'rgba(22, 22, 22, 0.35)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
    ctx.clip();
    hatchRect(cx - rx * 1.2, cy - ry * 1.2, rx * 2.4, ry * 2.4, 55, 4.0, 0.35, 0.2);
    ctx.restore();
  }

  drawBackgroundTree(78, 225, 52, 95);
  drawBackgroundTree(434, 230, 50, 90);

  // --- 3. Chimneys (Symmetrical Pair) ---
  function drawChimney(x) {
    const y = 70, w = 26, h = 75;
    ctx.fillStyle = BG;
    ctx.fillRect(x, y, w, h);

    // Brick coursing
    for (let by = y + 6; by < y + h; by += 4.5) {
      sketchLine(x, by, x + w, by, 0.4, 0.5, 0.5, 0.2);
      const offset = ((Math.floor((by - y) / 4.5)) % 2) * 4.5;
      for (let bx = x + 4.5 + offset; bx < x + w - 2; bx += 9) {
        sketchLine(bx, by - 4.5, bx, by, 0.35, 0.45, 0, 0.1);
      }
    }
    // Right-side shadow hatching on chimney
    hatchRect(x + w * 0.58, y, w * 0.42, h, 45, 2.5, 0.4, 0.45);
    sketchRect(x, y, w, h, 1.0, 0.9, 2.0, false);

    // Corbeled Chimney Cap
    sketchRect(x - 3, y - 5, w + 6, 5, 1.0, 0.9, 2.0, true);
    sketchRect(x - 1.5, y - 8, w + 3, 3, 0.8, 0.85, 1.5, true);
    // Clay Flue Pots
    sketchRect(x + 4, y - 14, 6, 6, 0.7, 0.8, 1.0, true);
    sketchRect(x + 16, y - 14, 6, 6, 0.7, 0.8, 1.0, true);
  }

  drawChimney(132);
  drawChimney(354);

  // --- 4. Main Roof (Stepped Slate Shingles + Central Cross Gable) ---
  const rTopY = 92;
  const rBotY = 170;
  const rTopLeft = 128, rTopRight = 384;
  const rBotLeft = 92, rBotRight = 420;

  ctx.fillStyle = BG;
  ctx.beginPath();
  ctx.moveTo(rTopLeft, rTopY);
  ctx.lineTo(rTopRight, rTopY);
  ctx.lineTo(rBotRight, rBotY);
  ctx.lineTo(rBotLeft, rBotY);
  ctx.closePath();
  ctx.fill();

  // Shingle rows & individual slate ticks
  const roofRows = 15;
  for (let i = 1; i < roofRows; i++) {
    const t = i / roofRows;
    const y = rTopY + (rBotY - rTopY) * t;
    const lx = rTopLeft + (rBotLeft - rTopLeft) * t;
    const rx = rTopRight + (rBotRight - rTopRight) * t;

    // Intermittent broken horizontal shingle lines for hand-drawn feel
    let curX = lx;
    while (curX < rx) {
      const seg = rRange(18, 55);
      const nextX = Math.min(rx, curX + seg);
      if (rand() > 0.12) {
        sketchLine(curX, y, nextX, y, 0.4, 0.55, 1.0, 0.25);
      }
      curX = nextX + rRange(2, 8);
    }

    // Vertical slate joint ticks
    const prevY = rTopY + (rBotY - rTopY) * ((i - 1) / roofRows);
    for (let sx = lx + (i % 2) * 5 + 6; sx < rx - 6; sx += rRange(7, 13)) {
      if (rand() > 0.35) {
        sketchLine(sx, prevY, sx - 1.5, y, 0.35, 0.4, 0.5, 0.15);
      }
    }
  }

  // Subtle roof pitch shading near ridge and right side
  hatchRect(120, rTopY, 272, 16, 30, 3.5, 0.35, 0.22);
  hatchRect(330, rTopY, 85, rBotY - rTopY, 45, 4.5, 0.35, 0.2);

  // Main Roof Perimeter & Ridge Tile Cap
  sketchLine(rTopLeft - 2, rTopY - 2, rTopRight + 2, rTopY - 2, 0.8, 0.8, 2.0);
  sketchLine(rTopLeft, rTopY, rTopRight, rTopY, 1.3, 0.95, 3.5);
  sketchLine(rTopLeft, rTopY, rBotLeft, rBotY, 1.3, 0.95, 3.5);
  sketchLine(rTopRight, rTopY, rBotRight, rBotY, 1.3, 0.95, 3.5);

  // --- 5. Main House Body, Quoins & Clapboard Siding ---
  const hLeft = 106, hRight = 406, hWidth = 300;
  const hTop = 170, hBot = 380, hHeight = 210;

  ctx.fillStyle = BG;
  ctx.fillRect(hLeft, hTop, hWidth, hHeight);

  // Horizontal Clapboard Siding Lines
  for (let y = hTop + 10; y < hBot; y += 5.5) {
    // Draw across facade with slight organic breaks
    let cx = hLeft + 14;
    while (cx < hRight - 14) {
      const seg = rRange(35, 95);
      const nx = Math.min(hRight - 14, cx + seg);
      if (rand() > 0.08) {
        sketchLine(cx, y, nx, y, 0.38, 0.42, 0.5, 0.2);
      }
      cx = nx + rRange(1, 5);
    }
  }

  // Right-side elevation light/shadow massing
  hatchRect(345, hTop + 8, 61, hHeight - 8, 45, 4.5, 0.35, 0.16);

  // Deep Shadow directly under Main Eave
  hatchRect(hLeft, hTop + 6, hWidth, 11, 45, 2.2, 0.55, 0.65);
  hatchRect(hLeft, hTop + 6, hWidth, 6, -45, 2.5, 0.45, 0.5);

  // Eave Fascia & Dentil Cornice Molding
  sketchRect(rBotLeft, rBotY, rBotRight - rBotLeft, 6, 1.1, 0.95, 2.5, true);
  sketchLine(rBotLeft + 4, rBotY + 3, rBotRight - 4, rBotY + 3, 0.5, 0.7, 1.0);
  // Dentil blocks under cornice
  for (let dx = hLeft + 4; dx < hRight - 4; dx += 6) {
    sketchRect(dx, rBotY + 6, 3.2, 3.5, 0.45, 0.75, 0.5, true);
  }

  // Corner Quoins (Alternating Dressed Stone Blocks)
  let qIndex = 0;
  for (let qy = hTop + 9; qy < hBot - 4; qy += 8.5) {
    const qw = (qIndex % 2 === 0) ? 14 : 9.5;
    const qh = 7.0;
    // Left Quoin
    sketchRect(hLeft, qy, qw, qh, 0.65, 0.85, 1.0, true);
    sketchLine(hLeft + 1, qy + qh, hLeft + qw, qy + qh, 0.8, 0.8, 0.5);
    // Right Quoin
    sketchRect(hRight - qw, qy, qw, qh, 0.65, 0.85, 1.0, true);
    hatchRect(hRight - qw, qy, qw, qh, 45, 3.0, 0.35, 0.3);
    qIndex++;
  }

  // Main Structural Wall Outlines
  sketchLine(hLeft, hTop + 6, hLeft, hBot, 1.35, 0.95, 3.0);
  sketchLine(hRight, hTop + 6, hRight, hBot, 1.35, 0.95, 3.0);

  // Central Belt Course / Bandboard between 1st & 2nd Floor
  sketchRect(hLeft + 14, 278, hWidth - 28, 4.5, 0.75, 0.85, 1.5, true);
  sketchLine(hLeft + 14, 283.5, hRight - 14, 283.5, 0.5, 0.5, 1.0);

  // --- 6. Prominent Central Cross-Gable & Attic Pediment ---
  const gLeft = 192, gRight = 320, gPeakX = 256, gPeakY = 104, gBaseY = 176;

  // Clear clapboard & roof behind central pediment
  ctx.fillStyle = BG;
  ctx.beginPath();
  ctx.moveTo(gLeft - 6, gBaseY);
  ctx.lineTo(gPeakX, gPeakY - 6);
  ctx.lineTo(gRight + 6, gBaseY);
  ctx.closePath();
  ctx.fill();

  // Horizontal siding inside the gable tympanum
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(gLeft, gBaseY);
  ctx.lineTo(gPeakX, gPeakY + 5);
  ctx.lineTo(gRight, gBaseY);
  ctx.closePath();
  ctx.clip();
  for (let gy = gPeakY + 10; gy < gBaseY; gy += 5.0) {
    sketchLine(gLeft, gy, gRight, gy, 0.38, 0.45, 0, 0.2);
  }
  // Shadow directly under gable raking eaves
  for (let s = 1; s <= 7; s += 1.5) {
    sketchLine(gLeft, gBaseY + s, gPeakX, gPeakY + 4 + s, 0.5, 0.55, 0);
    sketchLine(gPeakX, gPeakY + 4 + s, gRight, gBaseY + s, 0.5, 0.55, 0);
  }
  ctx.restore();

  // Double-lined Raking Cornice of Central Gable
  sketchLine(gLeft - 7, gBaseY, gPeakX, gPeakY - 6, 1.3, 0.95, 3.0);
  sketchLine(gPeakX, gPeakY - 6, gRight + 7, gBaseY, 1.3, 0.95, 3.0);
  sketchLine(gLeft - 2, gBaseY, gPeakX, gPeakY, 0.9, 0.9, 2.0);
  sketchLine(gPeakX, gPeakY, gRight + 2, gBaseY, 0.9, 0.9, 2.0);
  sketchLine(gLeft - 5, gBaseY, gRight + 5, gBaseY, 0.9, 0.85, 2.0);

  // Attic Semicircular Lunette / Oculus Window in Gable
  const awX = 256, awY = 148, awR = 13;
  ctx.fillStyle = '#1E1E1E';
  ctx.beginPath();
  ctx.arc(awX, awY, awR, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Lunette Frame & Sunburst Mullions
  ctx.beginPath();
  ctx.arc(awX, awY, awR + 2.5, Math.PI, 0);
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  ctx.stroke();
  sketchLine(awX - awR - 4, awY, awX + awR + 4, awY, 1.0, 0.9, 1.5);
  sketchLine(awX - awR - 4, awY + 2.5, awX + awR + 4, awY + 2.5, 0.7, 0.8, 1.5);

  // White/Light Mullion Spokes over dark glass
  ctx.strokeStyle = BG;
  ctx.lineWidth = 0.9;
  for (let a = 1; a <= 3; a++) {
    const ang = Math.PI + (a * Math.PI) / 4;
    ctx.beginPath();
    ctx.moveTo(awX, awY);
    ctx.lineTo(awX + Math.cos(ang) * awR, awY + Math.sin(ang) * awR);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(awX, awY, awR * 0.5, Math.PI, 0);
  ctx.stroke();

  // Keystone above Lunette
  sketchRect(awX - 2.5, awY - awR - 5, 5, 5, 0.7, 0.9, 0.8, true);

  // --- 7. Detailed Windows (6-over-6 Double-Hung with Louvered Shutters) ---
  function drawDetailedWindow(cx, cy, w, h, hasShutters = true, hasKeystoneLintel = true) {
    const x = cx - w / 2;
    const y = cy - h / 2;

    // 1. Louvered Shutters
    if (hasShutters) {
      const sw = w * 0.42;
      const sh = h + 2;
      const sy = y - 1;
      const leftSX = x - sw - 2.5;
      const rightSX = x + w + 2.5;

      [leftSX, rightSX].forEach((sx, idx) => {
        // Drop shadow behind shutter
        hatchRect(sx + 1.5, sy + 2, sw, sh, 45, 1.8, 0.5, 0.5);
        sketchRect(sx, sy, sw, sh, 0.85, 0.9, 1.5, true);
        sketchRect(sx + 2, sy + 2, sw - 4, sh - 4, 0.45, 0.75, 0.5, false);
        // Center rail
        sketchLine(sx + 2, cy, sx + sw - 2, cy, 0.6, 0.8, 0.5);
        // Louver slats
        for (let ly = sy + 4.5; ly < sy + sh - 3.5; ly += 2.6) {
          if (Math.abs(ly - cy) < 1.8) continue;
          sketchLine(sx + 2.5, ly, sx + sw - 2.5, ly, 0.4, 0.65, 0, 0.15);
        }
        // Subtle shade on right side of shutter
        if (idx === 1) hatchRect(sx, sy, sw, sh, 45, 3.5, 0.35, 0.22);
      });
    }

    // 2. Window Header / Flat Arch Lintel with Keystone
    if (hasKeystoneLintel) {
      const lw = w + 6;
      const lh = 7;
      const lx = cx - lw / 2;
      const ly = y - lh - 1.5;
      sketchRect(lx, ly, lw, lh, 0.75, 0.88, 1.5, true);
      // Raised central keystone
      ctx.fillStyle = BG;
      ctx.beginPath();
      ctx.moveTo(cx - 4, ly - 2);
      ctx.lineTo(cx + 4, ly - 2);
      ctx.lineTo(cx + 2.5, ly + lh + 1);
      ctx.lineTo(cx - 2.5, ly + lh + 1);
      ctx.closePath();
      ctx.fill();
      sketchLine(cx - 4, ly - 2, cx + 4, ly - 2, 0.8, 0.9, 1.0);
      sketchLine(cx + 4, ly - 2, cx + 2.5, ly + lh + 1, 0.75, 0.9, 1.0);
      sketchLine(cx - 2.5, ly + lh + 1, cx - 4, ly - 2, 0.75, 0.9, 1.0);
      // Angled voussoir joints
      sketchLine(lx + 6, ly, lx + 8, ly + lh, 0.45, 0.6, 0.5);
      sketchLine(lx + lw - 6, ly, lx + lw - 8, ly + lh, 0.45, 0.6, 0.5);
    }

    // 3. Outer Casing & Projecting Stone Sill
    sketchRect(x - 1.5, y - 1.5, w + 3, h + 1.5, 0.9, 0.9, 1.5, true);
    // Stone Sill & Bracket Corbels
    const sillW = w + 8;
    sketchRect(cx - sillW / 2, y + h, sillW, 4.5, 0.95, 0.92, 1.8, true);
    hatchRect(cx - sillW / 2 + 2, y + h + 4.5, sillW - 4, 3.5, 45, 1.8, 0.5, 0.55);

    // 4. Recessed Glazing (Deep Architectural Ink Hatching + Diagonal Reflections)
    ctx.fillStyle = '#222222';
    ctx.fillRect(x + 1.5, y + 1.5, w - 3, h - 3);
    hatchRect(x + 1.5, y + 1.5, w - 3, h - 3, 45, 1.8, 0.6, 0.75);
    hatchRect(x + 1.5, y + 1.5, w - 3, (h - 3) * 0.45, -45, 2.2, 0.5, 0.6);

    // Crisp white diagonal glass reflection streaks
    ctx.save();
    ctx.beginPath();
    ctx.rect(x + 2, y + 2, w - 4, h - 4);
    ctx.clip();
    ctx.strokeStyle = BG;
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(x + 3, y + h * 0.55);
    ctx.lineTo(x + w * 0.65, y + 3);
    ctx.moveTo(x + w * 0.25, y + h - 3);
    ctx.lineTo(x + w - 3, y + h * 0.35);
    ctx.stroke();
    ctx.restore();

    // 5. Crisp White Sash & 6-over-6 Muntin Grid
    const gx = x + 2, gy = y + 2, gw = w - 4, gh = h - 4;
    ctx.strokeStyle = BG;
    ctx.lineWidth = 1.15;
    ctx.strokeRect(gx, gy, gw, gh);

    // Meeting rail (center horizontal)
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(gx, cy);
    ctx.lineTo(gx + gw, cy);
    ctx.stroke();

    // Muntins (2 verticals, 2 horizontals)
    ctx.lineWidth = 0.85;
    for (let i = 1; i <= 2; i++) {
      const vx = gx + (gw * i) / 3;
      ctx.beginPath();
      ctx.moveTo(vx, gy);
      ctx.lineTo(vx, gy + gh);
      ctx.stroke();
    }
    [gy + gh * 0.25, gy + gh * 0.75].forEach(hy => {
      ctx.beginPath();
      ctx.moveTo(gx, hy);
      ctx.lineTo(gx + gw, hy);
      ctx.stroke();
    });

    // Final crisp dark inner shadow line on top & left of sash recess
    sketchLine(x + 1.5, y + 1.5, x + w - 1.5, y + 1.5, 1.1, 0.95, 0.5);
    sketchLine(x + 1.5, y + 1.5, x + 1.5, y + h - 1.5, 1.1, 0.95, 0.5);
  }

  // Second Floor Windows (5 Symmetrical Bays)
  const y2nd = 232;
  drawDetailedWindow(146, y2nd, 28, 52, true, true);
  drawDetailedWindow(202, y2nd, 28, 52, true, true);
  // Central Palladian-inspired Window over Portico
  drawDetailedWindow(256, y2nd, 32, 54, false, true);
  // Flanking narrow sidelights for central 2nd floor window
  sketchRect(233, y2nd - 22, 4.5, 44, 0.7, 0.85, 1.0, true);
  sketchRect(274.5, y2nd - 22, 4.5, 44, 0.7, 0.85, 1.0, true);
  drawDetailedWindow(310, y2nd, 28, 52, true, true);
  drawDetailedWindow(366, y2nd, 28, 52, true, true);

  // First Floor Windows (4 Flanking Bays, Slightly Taller)
  const y1st = 325;
  drawDetailedWindow(146, y1st, 28, 60, true, true);
  drawDetailedWindow(202, y1st, 28, 60, true, true);
  drawDetailedWindow(310, y1st, 28, 60, true, true);
  drawDetailedWindow(366, y1st, 28, 60, true, true);

  // --- 8. Central Classical Entrance Portico & Paneled Door ---
  const pLeft = 224, pRight = 288, pCenter = 256;
  const pTopY = 278, pPeakY = 254, pBotY = 380;

  // Deep shadow cast by portico roof & right side onto main house wall
  hatchRect(pLeft + 4, pTopY + 10, pRight - pLeft - 8, 14, 45, 1.8, 0.55, 0.7);
  hatchRect(pRight, pTopY + 6, 9, pBotY - pTopY - 6, 45, 2.0, 0.5, 0.55);

  // Recessed Entrance Alcove background
  sketchRect(pLeft + 8, pTopY + 12, pRight - pLeft - 16, pBotY - pTopY - 12, 0.8, 0.85, 1.0, true);
  hatchRect(pLeft + 8, pTopY + 12, pRight - pLeft - 16, 25, 45, 2.2, 0.45, 0.45);

  // Arched Fanlight Transom above Door
  const doorW = 26, doorH = 56;
  const doorX = pCenter - doorW / 2, doorY = pBotY - doorH;
  const fanR = doorW / 2 + 5;
  const fanY = doorY - 2;

  // Fanlight outer trim
  ctx.fillStyle = BG;
  ctx.beginPath();
  ctx.arc(pCenter, fanY, fanR + 3, Math.PI, 0);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = INK;
  ctx.lineWidth = 0.9;
  ctx.stroke();

  // Dark glass inside Fanlight
  ctx.fillStyle = '#1F1F1F';
  ctx.beginPath();
  ctx.arc(pCenter, fanY, fanR, Math.PI, 0);
  ctx.closePath();
  ctx.fill();

  // Delicate white radial web mullions in Fanlight
  ctx.strokeStyle = BG;
  ctx.lineWidth = 0.8;
  for (let i = 1; i <= 5; i++) {
    const a = Math.PI + (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(pCenter, fanY);
    ctx.lineTo(pCenter + Math.cos(a) * fanR, fanY + Math.sin(a) * fanR);
    ctx.stroke();
  }
  ctx.beginPath();
  ctx.arc(pCenter, fanY, fanR * 0.48, Math.PI, 0);
  ctx.stroke();

  // Horizontal Transom Bar
  sketchRect(pCenter - fanR - 2, doorY - 3, (fanR + 2) * 2, 3.5, 0.85, 0.9, 1.5, true);

  // Sidelights flanking the front door
  const slW = 5.5;
  [doorX - slW - 2, doorX + doorW + 2].forEach(sx => {
    sketchRect(sx, doorY, slW, doorH, 0.75, 0.9, 1.0, true);
    ctx.fillStyle = '#222222';
    ctx.fillRect(sx + 1, doorY + 1, slW - 2, doorH - 14);
    // White diamond/grid panes in sidelights
    ctx.strokeStyle = BG;
    ctx.lineWidth = 0.7;
    for (let py = doorY + 8; py < doorY + doorH - 14; py += 7) {
      ctx.beginPath();
      ctx.moveTo(sx + 1, py);
      ctx.lineTo(sx + slW - 1, py);
      ctx.stroke();
    }
    // Lower wood panel below sidelight
    sketchRect(sx + 1, doorY + doorH - 12, slW - 2, 10, 0.5, 0.8, 0.5, true);
  });

  // 6-Panel Traditional Timber Front Door
  sketchRect(doorX, doorY, doorW, doorH, 1.0, 0.95, 1.5, true);
  hatchRect(doorX, doorY, doorW, doorH, 90, 2.5, 0.3, 0.2); // Subtle vertical wood grain
  // Shadow directly under transom on top of door
  hatchRect(doorX, doorY, doorW, 6, 45, 1.8, 0.5, 0.5);

  const pLeftX = doorX + 3.5, pRightX = pCenter + 1.5, pw = doorW / 2 - 5;
  // Top small panels
  sketchRect(pLeftX, doorY + 4, pw, 9, 0.6, 0.85, 0.5, false);
  sketchRect(pRightX, doorY + 4, pw, 9, 0.6, 0.85, 0.5, false);
  // Middle tall panels
  sketchRect(pLeftX, doorY + 16, pw, 18, 0.6, 0.85, 0.5, false);
  sketchRect(pRightX, doorY + 16, pw, 18, 0.6, 0.85, 0.5, false);
  // Bottom panels
  sketchRect(pLeftX, doorY + 37, pw, 14, 0.6, 0.85, 0.5, false);
  sketchRect(pRightX, doorY + 37, pw, 14, 0.6, 0.85, 0.5, false);
  // Brass Door Knocker & Handle dots
  sketchRect(pCenter + 5, doorY + 34, 1.5, 3, 0.8, 0.95, 0.2, false);

  // Hanging Wrought-Iron Lantern inside Portico Arch
  sketchLine(pCenter, pTopY + 10, pCenter, pTopY + 18, 0.7, 0.9, 0);
  sketchRect(pCenter - 3, pTopY + 18, 6, 7, 0.8, 0.95, 0.8, true);
  sketchLine(pCenter - 4, pTopY + 18, pCenter + 4, pTopY + 18, 0.9, 0.95, 0.5);

  // Fluted Doric Columns supporting Portico
  function drawColumn(cx) {
    const colW = 7.5;
    const colTop = pTopY + 11;
    const colBot = pBotY;
    const x = cx - colW / 2;

    // Column Shaft
    sketchRect(x, colTop, colW, colBot - colTop, 0.95, 0.95, 1.5, true);
    // Vertical fluting lines (closer on right side for cylindrical shading)
    sketchLine(x + 2.2, colTop + 3, x + 2.2, colBot - 4, 0.35, 0.5, 0, 0.15);
    sketchLine(x + 4.2, colTop + 3, x + 4.2, colBot - 4, 0.35, 0.6, 0, 0.15);
    sketchLine(x + 5.6, colTop + 3, x + 5.6, colBot - 4, 0.4, 0.75, 0, 0.15);
    sketchLine(x + 6.6, colTop + 3, x + 6.6, colBot - 4, 0.45, 0.8, 0, 0.15);

    // Doric Capital (Necking, Echinus, Abacus)
    sketchRect(x - 1.5, colTop - 2.5, colW + 3, 2.5, 0.8, 0.9, 1.0, true);
    sketchRect(x - 2.5, colTop - 5.5, colW + 5, 3.0, 0.9, 0.95, 1.2, true);

    // Attic Base & Plinth
    sketchRect(x - 1.5, colBot - 3.5, colW + 3, 3.5, 0.8, 0.9, 1.0, true);
    sketchRect(x - 2.5, colBot - 6.5, colW + 5, 3.0, 0.85, 0.95, 1.2, true);
  }

  // Paired outer columns + inner engaged pilasters
  drawColumn(pLeft + 5);
  drawColumn(pRight - 5);

  // Portico Entablature & Classical Triangular Pediment
  sketchRect(pLeft - 2, pTopY, pRight - pLeft + 4, 6.5, 1.0, 0.95, 2.0, true);
  // Triglyphs in Frieze
  for (let tx = pLeft + 3; tx <= pRight - 5; tx += 11) {
    sketchLine(tx, pTopY + 1, tx, pTopY + 5.5, 0.5, 0.75, 0);
    sketchLine(tx + 2, pTopY + 1, tx + 2, pTopY + 5.5, 0.5, 0.75, 0);
  }

  // Portico Pediment Gable
  ctx.fillStyle = BG;
  ctx.beginPath();
  ctx.moveTo(pLeft - 5, pTopY);
  ctx.lineTo(pCenter, pPeakY);
  ctx.lineTo(pRight + 5, pTopY);
  ctx.closePath();
  ctx.fill();

  // Inner tympanum recessed panel & shading
  ctx.beginPath();
  ctx.moveTo(pLeft + 2, pTopY - 2);
  ctx.lineTo(pCenter, pPeakY + 4.5);
  ctx.lineTo(pRight - 2, pTopY - 2);
  ctx.closePath();
  ctx.save();
  ctx.clip();
  hatchRect(pLeft, pPeakY, pRight - pLeft, pTopY - pPeakY, 45, 2.8, 0.4, 0.35);
  ctx.restore();

  sketchLine(pLeft + 2, pTopY - 2, pCenter, pPeakY + 4.5, 0.75, 0.85, 1.5);
  sketchLine(pCenter, pPeakY + 4.5, pRight - 2, pTopY - 2, 0.75, 0.85, 1.5);
  sketchLine(pLeft - 5, pTopY, pCenter, pPeakY, 1.25, 0.95, 2.5);
  sketchLine(pCenter, pPeakY, pRight + 5, pTopY, 1.25, 0.95, 2.5);
  sketchLine(pLeft - 5, pTopY, pRight + 5, pTopY, 1.15, 0.95, 2.5);

  // --- 9. Rusticated Stone Foundation & Grand Entry Steps ---
  const fTop = 380, fBot = 400;
  sketchRect(hLeft - 2, fTop, hWidth + 4, fBot - fTop, 1.1, 0.92, 2.5, true);

  // Water table molding at top of foundation
  sketchLine(hLeft - 3, fTop + 2.5, hRight + 3, fTop + 2.5, 0.7, 0.8, 1.5);

  // Ashlar Stone Block Jointing + Stipple Texture
  for (let sy = fTop + 8; sy < fBot; sy += 6) {
    sketchLine(hLeft - 2, sy, hRight + 2, sy, 0.5, 0.65, 1.0);
  }
  for (let row = 0; row < 3; row++) {
    const sy1 = fTop + 2.5 + row * 6;
    const sy2 = Math.min(fBot, sy1 + 6);
    for (let sx = hLeft + 12 + (row % 2) * 11; sx < hRight - 8; sx += 22) {
      sketchLine(sx, sy1, sx, sy2, 0.45, 0.6, 0.5);
      // Stone surface stippling
      for (let d = 0; d < 4; d++) {
        ctx.fillStyle = 'rgba(22,22,22,0.35)';
        ctx.fillRect(sx - rRange(2, 18), sy1 + rRange(1, 4.5), 0.9, 0.9);
      }
    }
  }
  hatchRect(340, fTop + 2.5, 68, fBot - fTop - 2.5, 45, 3.0, 0.4, 0.35);

  // Basement Window Grilles (behind shrubbery)
  [146, 202, 310, 366].forEach(bx => {
    sketchRect(bx - 11, fTop + 5, 22, 9, 0.7, 0.85, 1.0, true);
    hatchRect(bx - 10, fTop + 6, 20, 7, 45, 1.5, 0.5, 0.7);
  });

  // Cascading Masonry Entry Stairs & Cheek Walls
  const numSteps = 4;
  for (let i = 0; i < numSteps; i++) {
    const sw = 66 + i * 8;
    const sx = pCenter - sw / 2;
    const sy = fTop + i * 5.2;
    sketchRect(sx, sy, sw, 5.2, 0.95, 0.92, 1.8, true);
    // Riser shadow under tread nosing
    sketchLine(sx + 1, sy + 1.8, sx + sw - 1, sy + 1.8, 0.55, 0.7, 0.5);
    hatchRect(sx + sw * 0.68, sy, sw * 0.32, 5.2, 45, 2.2, 0.4, 0.4);
  }
  // Stepped low stone cheek walls (parapets) flanking stairs
  sketchRect(pLeft - 11, fTop - 2, 7, 23, 0.95, 0.92, 1.5, true);
  sketchRect(pLeft - 12.5, fTop - 4, 10, 2.5, 0.9, 0.95, 1.2, true);
  sketchRect(pRight + 4, fTop - 2, 7, 23, 0.95, 0.92, 1.5, true);
  sketchRect(pRight + 2.5, fTop - 4, 10, 2.5, 0.9, 0.95, 1.2, true);
  hatchRect(pRight + 4, fTop - 2, 7, 23, 45, 2.2, 0.45, 0.45);

  // Decorative Classical Urns on Cheek Wall Piers
  [pLeft - 7.5, pRight + 7.5].forEach(ux => {
    const uy = fTop - 4;
    sketchRect(ux - 3, uy - 2, 6, 2, 0.7, 0.9, 0.5, true);
    ctx.fillStyle = BG;
    ctx.beginPath();
    ctx.arc(ux, uy - 6, 4.2, 0, Math.PI);
    ctx.fill();
    ctx.strokeStyle = INK;
    ctx.lineWidth = 0.75;
    ctx.stroke();
    // Small topiary ball in urn
    ctx.beginPath();
    ctx.arc(ux, uy - 9, 4.5, 0, Math.PI * 2);
    ctx.fillStyle = BG;
    ctx.fill();
    ctx.stroke();
    hatchRect(ux - 1, uy - 13, 5, 8, 45, 1.8, 0.4, 0.5);
  });

  // --- 10. Architectural Landscaping, Boxwood Hedges, Specimen Trees & Flagstone Path ---

  // Organic Architectural Squiggle / Scumble Foliage Generator
  function drawFoliageCluster(cx, cy, rx, ry, density = 42, shadeBias = 0.25) {
    // 1. Opaque paper mask with organic scalloped perimeter
    ctx.save();
    ctx.fillStyle = BG;
    ctx.beginPath();
    const steps = 36;
    for (let i = 0; i <= steps; i++) {
      const a = (i / steps) * Math.PI * 2;
      const rMod = 1 + 0.14 * Math.sin(a * 7 + cx) + 0.08 * Math.cos(a * 11 + cy);
      const px = cx + Math.cos(a) * rx * rMod;
      const py = cy + Math.sin(a) * ry * rMod;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.fill();

    // 2. Crisp broken outer contour
    for (let i = 0; i < steps; i++) {
      if (rand() < 0.15) continue;
      const a1 = (i / steps) * Math.PI * 2;
      const a2 = ((i + 1) / steps) * Math.PI * 2;
      const r1 = 1 + 0.14 * Math.sin(a1 * 7 + cx) + 0.08 * Math.cos(a1 * 11 + cy);
      const r2 = 1 + 0.14 * Math.sin(a2 * 7 + cx) + 0.08 * Math.cos(a2 * 11 + cy);
      const isBottomRight = Math.sin(a1) + Math.cos(a1) * 0.5 > 0;
      sketchLine(
        cx + Math.cos(a1) * rx * r1, cy + Math.sin(a1) * ry * r1,
        cx + Math.cos(a2) * rx * r2, cy + Math.sin(a2) * ry * r2,
        isBottomRight ? 0.95 : 0.65,
        isBottomRight ? 0.9 : 0.7,
        0.5, 0.3
      );
    }

    // 3. Internal Leaf Scumble (C-curves and architectural squiggles)
    for (let i = 0; i < density; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = Math.sqrt(rand()) * 0.88;
      const lx = cx + Math.cos(ang) * rx * dist;
      const ly = cy + Math.sin(ang) * ry * dist;
      const isShadowZone = (lx - cx) / rx * 0.4 + (ly - cy) / ry * 0.7 > shadeBias;

      ctx.beginPath();
      const leafSize = rRange(2.2, 4.5);
      const startA = rand() * Math.PI * 2;
      ctx.arc(lx, ly, leafSize, startA, startA + Math.PI * rRange(0.7, 1.35));
      ctx.strokeStyle = `rgba(22, 22, 22, ${isShadowZone ? 0.8 : 0.45})`;
      ctx.lineWidth = isShadowZone ? 0.75 : 0.45;
      ctx.stroke();
    }

    // 4. Directional 45-degree shadow hatching on underside of foliage mass
    ctx.clip();
    hatchRect(cx - rx * 0.3, cy + ry * 0.05, rx * 1.4, ry * 1.1, 45, 2.4, 0.45, 0.5);
    ctx.restore();
  }

  // Conical Spiral/Clipped Topiary flanking the Front Entrance
  function drawConicalTopiary(cx, baseY, w, h) {
    ctx.save();
    ctx.fillStyle = BG;
    ctx.beginPath();
    ctx.moveTo(cx - w / 2, baseY);
    ctx.lineTo(cx, baseY - h);
    ctx.lineTo(cx + w / 2, baseY);
    ctx.closePath();
    ctx.fill();

    // Scalloped foliage silhouette along cone
    const tiers = 9;
    for (let i = 0; i < tiers; i++) {
      const t1 = i / tiers, t2 = (i + 1) / tiers;
      const y1 = baseY - h * t1, y2 = baseY - h * t2;
      const hw1 = (w / 2) * (1 - t1 * 0.88), hw2 = (w / 2) * (1 - t2 * 0.88);
      sketchLine(cx - hw1, y1, cx - hw2 - 1.5, (y1 + y2) / 2, 0.75, 0.85, 0.5);
      sketchLine(cx - hw2 - 1.5, (y1 + y2) / 2, cx - hw2, y2, 0.75, 0.85, 0.5);
      sketchLine(cx + hw1, y1, cx + hw2 + 1.5, (y1 + y2) / 2, 0.9, 0.9, 0.5);
      sketchLine(cx + hw2 + 1.5, (y1 + y2) / 2, cx + hw2, y2, 0.9, 0.9, 0.5);
    }

    // Internal foliage texture + right-side shading
    for (let i = 0; i < 38; i++) {
      const t = rand() * 0.9;
      const y = baseY - h * t;
      const maxW = (w / 2) * (1 - t * 0.9);
      const x = cx + rRange(-maxW * 0.8, maxW * 0.85);
      ctx.beginPath();
      ctx.arc(x, y, rRange(1.5, 3.0), 0, Math.PI * 1.1);
      ctx.strokeStyle = x > cx ? 'rgba(22,22,22,0.8)' : 'rgba(22,22,22,0.45)';
      ctx.lineWidth = 0.55;
      ctx.stroke();
    }
    ctx.clip();
    hatchRect(cx, baseY - h, w / 2 + 4, h, 45, 2.2, 0.45, 0.55);
    ctx.restore();
  }

  // Symmetrical Clipped Topiaries flanking Portico
  drawConicalTopiary(212, 398, 18, 42);
  drawConicalTopiary(300, 398, 18, 42);

  // Neatly Trimmed Foundation Boxwood Hedges & Layered Shrubs
  // Left side foundation planting
  drawFoliageCluster(122, 392, 22, 13, 35, 0.15);
  drawFoliageCluster(155, 394, 24, 12, 38, 0.15);
  drawFoliageCluster(186, 393, 21, 13, 35, 0.15);
  // Right side foundation planting
  drawFoliageCluster(326, 393, 21, 13, 35, 0.15);
  drawFoliageCluster(357, 394, 24, 12, 38, 0.15);
  drawFoliageCluster(390, 392, 22, 13, 35, 0.15);

  // Framing Specimen Deciduous Trees (Left and Right Fore/Midground)
  function drawSpecimenTree(trunkX, baseY, canopyX, canopyY, scale = 1.0) {
    // Gnarled Trunk & Primary Branches
    const tw = 6 * scale;
    ctx.fillStyle = BG;
    ctx.beginPath();
    ctx.moveTo(trunkX - tw, baseY);
    ctx.quadraticCurveTo(trunkX - tw * 0.6, (baseY + canopyY) / 2, canopyX - tw * 0.4, canopyY + 15);
    ctx.lineTo(canopyX + tw * 0.4, canopyY + 15);
    ctx.quadraticCurveTo(trunkX + tw * 0.6, (baseY + canopyY) / 2, trunkX + tw, baseY);
    ctx.closePath();
    ctx.fill();

    // Trunk bark contours & shading
    sketchLine(trunkX - tw, baseY, canopyX - tw * 0.4, canopyY + 15, 1.15, 0.95, 1.5, 0.6);
    sketchLine(trunkX + tw, baseY, canopyX + tw * 0.4, canopyY + 15, 1.25, 0.95, 1.5, 0.6);
    for (let b = 0.2; b <= 0.85; b += 0.2) {
      const bx = trunkX + (b - 0.5) * tw * 1.6;
      sketchLine(bx, baseY, canopyX + (b - 0.5) * tw * 0.7, canopyY + 15, 0.5, 0.65, 0, 0.4);
    }

    // Spreading Scaffold Branches
    const branches = [
      [-28 * scale, -18 * scale],
      [-12 * scale, -32 * scale],
      [15 * scale, -30 * scale],
      [30 * scale, -14 * scale]
    ];
    branches.forEach(([dx, dy]) => {
      sketchLine(canopyX, canopyY + 22, canopyX + dx, canopyY + dy, 1.0, 0.9, 1.0, 0.5);
      sketchLine(canopyX + dx * 0.5, canopyY + 22 + dy * 0.5, canopyX + dx * 0.9, canopyY + dy * 1.2, 0.65, 0.8, 0.5);
    });

    // Multi-lobed Cloud-like Architectural Canopy Masses (Back to Front)
    drawFoliageCluster(canopyX - 26 * scale, canopyY + 2 * scale, 28 * scale, 22 * scale, 45, 0.1);
    drawFoliageCluster(canopyX + 26 * scale, canopyY + 4 * scale, 28 * scale, 22 * scale, 45, 0.05);
    drawFoliageCluster(canopyX, canopyY - 22 * scale, 34 * scale, 25 * scale, 52, 0.2);
    drawFoliageCluster(canopyX - 10 * scale, canopyY - 4 * scale, 28 * scale, 22 * scale, 42, 0.15);
    drawFoliageCluster(canopyX + 12 * scale, canopyY, 26 * scale, 20 * scale, 45, 0.0);

    // Base root flare & ground grass tufts
    for (let g = -12; g <= 12; g += 3) {
      sketchLine(trunkX + g, baseY + 1, trunkX + g + rRange(-2, 2), baseY - rRange(3, 7), 0.55, 0.8, 0, 0.1);
    }
  }

  drawSpecimenTree(56, 404, 62, 255, 1.05);
  drawSpecimenTree(456, 404, 450, 262, 0.98);

  // Low Decorative Wrought-Iron / Picket Garden Fence at Edges
  function drawGardenFence(xStart, xEnd, yBase) {
    const h = 22;
    sketchLine(xStart, yBase - h + 4, xEnd, yBase - h + 4, 0.75, 0.85, 1.5);
    sketchLine(xStart, yBase - 3, xEnd, yBase - 3, 0.75, 0.85, 1.5);
    for (let x = xStart; x <= xEnd; x += 6) {
      sketchLine(x, yBase, x, yBase - h, 0.6, 0.8, 0.5, 0.15);
      // Spear finial tip
      sketchLine(x - 1, yBase - h + 2, x, yBase - h - 1, 0.6, 0.85, 0);
      sketchLine(x + 1, yBase - h + 2, x, yBase - h - 1, 0.6, 0.85, 0);
    }
  }
  drawGardenFence(22, 96, 400);
  drawGardenFence(416, 490, 400);

  // Foreground Low Shrubbery overlapping Fence ends
  drawFoliageCluster(92, 397, 20, 11, 30, 0.1);
  drawFoliageCluster(420, 397, 20, 11, 30, 0.1);

  // --- 11. Heavy Architectural Ground Plane Line & Perspective Flagstone Walkway ---

  // Bold Architectural Ground Cut / Section Line (Anchors the entire elevation)
  sketchLine(16, 401, 496, 401, 2.2, 0.96, 5.0, 0.35);
  sketchLine(24, 403.5, 488, 403.5, 1.0, 0.8, 3.0, 0.3);

  // Sub-grade earth hatching immediately below the ground cut line
  for (let gx = 28; gx < 484; gx += 18) {
    if (gx > 185 && gx < 327) continue; // Leave room for central stone walkway
    hatchRect(gx, 401.5, 12, 8, 60, 2.2, 0.45, 0.5);
  }

  // Perspective Flagstone Entry Walkway (Splaying forward from front steps)
  const pathTopY = 401, pathBotY = 472;
  const pathTopW = 78, pathBotW = 166;

  ctx.fillStyle = BG;
  ctx.beginPath();
  ctx.moveTo(pCenter - pathTopW / 2, pathTopY);
  ctx.lineTo(pCenter + pathTopW / 2, pathTopY);
  ctx.lineTo(pCenter + pathBotW / 2, pathBotY);
  ctx.lineTo(pCenter - pathBotW / 2, pathBotY);
  ctx.closePath();
  ctx.fill();

  // Walkway stone border curbs
  sketchLine(pCenter - pathTopW / 2, pathTopY, pCenter - pathBotW / 2, pathBotY, 1.1, 0.9, 2.5);
  sketchLine(pCenter - pathTopW / 2 + 4, pathTopY, pCenter - pathBotW / 2 + 7, pathBotY, 0.65, 0.75, 1.5);
  sketchLine(pCenter + pathTopW / 2, pathTopY, pCenter + pathBotW / 2, pathBotY, 1.1, 0.9, 2.5);
  sketchLine(pCenter + pathTopW / 2 - 4, pathTopY, pCenter + pathBotW / 2 - 7, pathBotY, 0.65, 0.75, 1.5);

  // Perspective horizontal stone courses (expanding toward viewer)
  let curY = pathTopY;
  let courseIdx = 0;
  while (curY < pathBotY - 4) {
    const t = (curY - pathTopY) / (pathBotY - pathTopY);
    const stepH = 5.5 + t * 11;
    const nextY = Math.min(pathBotY, curY + stepH);
    const tNext = (nextY - pathTopY) / (pathBotY - pathTopY);

    const w1 = pathTopW + (pathBotW - pathTopW) * t - 10;
    const w2 = pathTopW + (pathBotW - pathTopW) * tNext - 12;

    // Horizontal joint line
    sketchLine(pCenter - w2 / 2, nextY, pCenter + w2 / 2, nextY, 0.65, 0.75, 1.0, 0.35);

    // Perspective vertical flagstone joints
    const cols = 4;
    for (let c = 1; c < cols; c++) {
      const frac = (c / cols) - 0.5 + ((courseIdx % 2 === 0 ? 0.08 : -0.08));
      const jx1 = pCenter + frac * w1;
      const jx2 = pCenter + frac * w2;
      sketchLine(jx1, curY, jx2, nextY, 0.55, 0.65, 0.5, 0.25);

      // Subtle stone texture hatching on select pavers
      if ((c + courseIdx) % 3 === 0) {
        hatchRect(jx1 - 8, curY + 1, 14, stepH - 2, 25, 2.8, 0.35, 0.22);
      }
    }
    curY = nextY;
    courseIdx++;
  }

  // Foreground Lawn Texture, Grass Tufts & Cast Ground Shadows
  // Tree and House cast shadows across the lawn
  hatchRect(32, 404, 140, 22, 15, 3.2, 0.4, 0.25);
  hatchRect(340, 404, 140, 26, 15, 3.0, 0.45, 0.32);

  // Architectural grass strokes and lawn contour lines
  for (let i = 0; i < 65; i++) {
    const ly = rRange(406, 462);
    const lx = rand() > 0.5 ? rRange(30, 175) : rRange(335, 480);
    const span = rRange(12, 36);
    sketchLine(lx, ly, lx + span, ly, 0.4, 0.4, 0, 0.3);
    // Small vertical grass blades clustered at ends of contour lines
    if (rand() > 0.4) {
      for (let b = 0; b < 4; b++) {
        const bx = lx + b * 2.2;
        sketchLine(bx, ly, bx + rRange(-1.5, 1.5), ly - rRange(3, 6.5), 0.45, 0.65, 0, 0.1);
      }
    }
  }

  // Grass tufts edging the flagstone walkway
  for (let py = pathTopY + 6; py < pathBotY - 4; py += 9) {
    const t = (py - pathTopY) / (pathBotY - pathTopY);
    const pw = pathTopW + (pathBotW - pathTopW) * t;
    [pCenter - pw / 2 - 2, pCenter + pw / 2 + 2].forEach(gx => {
      for (let b = -1; b <= 1; b++) {
        sketchLine(gx + b * 2, py, gx + b * 2.5 + rRange(-1, 1), py - rRange(4, 7), 0.5, 0.75, 0, 0.1);
      }
    });
  }

  // --- 12. Subtle Architectural Drawing Framing & Scale Details ---
  // Delicate Distant Birds in Sky
  function drawBird(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x - s, y + s * 0.2);
    ctx.quadraticCurveTo(x - s * 0.4, y - s * 0.5, x, y);
    ctx.quadraticCurveTo(x + s * 0.4, y - s * 0.5, x + s, y + s * 0.2);
    ctx.strokeStyle = 'rgba(22, 22, 22, 0.55)';
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }
  drawBird(175, 62, 4.5);
  drawBird(186, 56, 3.5);
  drawBird(168, 69, 3.0);

  // Architectural Corner Registration Marks / Vignette Border Ticks
  const m = 18;
  // Top-Left
  sketchLine(m - 5, m, m + 28, m, 0.6, 0.45, 2.0);
  sketchLine(m, m - 5, m, m + 28, 0.6, 0.45, 2.0);
  // Top-Right
  sketchLine(512 - m - 28, m, 512 - m + 5, m, 0.6, 0.45, 2.0);
  sketchLine(512 - m, m - 5, 512 - m, m + 28, 0.6, 0.45, 2.0);
  // Bottom-Left
  sketchLine(m - 5, 512 - m, m + 28, 512 - m, 0.6, 0.45, 2.0);
  sketchLine(m, 512 - m - 28, m, 512 - m + 5, 0.6, 0.45, 2.0);
  // Bottom-Right
  sketchLine(512 - m - 28, 512 - m, 512 - m + 5, 512 - m, 0.6, 0.45, 2.0);
  sketchLine(512 - m, 512 - m - 28, 512 - m, 512 - m + 5, 0.6, 0.45, 2.0);

  // Subtle Architect's Title Block / Scale Bar in bottom right margin
  const sbX = 376, sbY = 482;
  sketchLine(sbX, sbY, sbX + 95, sbY, 0.65, 0.6, 2.0);
  sketchLine(sbX, sbY - 2.5, sbX + 95, sbY - 2.5, 0.4, 0.45, 1.5);
  [0, 15, 30, 60, 95].forEach(dx => {
    sketchLine(sbX + dx, sbY - 4.5, sbX + dx, sbY + 2, 0.55, 0.6, 0);
  });
  ctx.fillStyle = 'rgba(22, 22, 22, 0.55)';
  ctx.fillRect(sbX, sbY - 2.5, 15, 2.5);
  ctx.fillRect(sbX + 30, sbY - 2.5, 30, 2.5);

  // Handwritten-style architectural lettering caption
  ctx.font = 'italic 7.5px Georgia, serif';
  ctx.fillStyle = 'rgba(22, 22, 22, 0.65)';
  ctx.letterSpacing = '1.5px';
  ctx.fillText('FRONT ELEVATION  —  SCALE 1/4" = 1\'-0"', 36, 483);
}