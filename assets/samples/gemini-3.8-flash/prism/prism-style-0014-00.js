async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.style.overflow = 'hidden';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded pseudo-random for consistent hand-drawn variation
  let s = 12345;
  function rand() {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  }
  function rRange(min, max) {
    return min + rand() * (max - min);
  }

  // Paper Background
  ctx.fillStyle = '#fbfaf5';
  ctx.fillRect(0, 0, 1024, 1024);

  // Subtle paper grain
  const imgData = ctx.getImageData(0, 0, 1024, 1024);
  const d = imgData.data;
  for (let i = 0; i < d.length; i += 4) {
    const grain = (rand() - 0.5) * 8;
    d[i] = Math.min(255, Math.max(0, d[i] + grain));
    d[i + 1] = Math.min(255, Math.max(0, d[i + 1] + grain));
    d[i + 2] = Math.min(255, Math.max(0, d[i + 2] + grain));
  }
  ctx.putImageData(imgData, 0, 0);

  const ink = '#1c1b18';
  const inkFaint = 'rgba(28, 27, 24, 0.4)';
  const inkDark = '#100f0d';

  // Core Drafting Pen Tool
  function drawLine(x1, y1, x2, y2, opts = {}) {
    const {
      weight = 1.2,
      color = ink,
      jitter = 0.6,
      overshoot = 0,
      double = false
    } = opts;

    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    const dx = x2 - x1;
    const dy = y2 - y1;
    const len = Math.hypot(dx, dy);
    if (len === 0) { ctx.restore(); return; }

    const ux = dx / len;
    const uy = dy / len;

    const sx = x1 - ux * overshoot;
    const sy = y1 - uy * overshoot;
    const ex = x2 + ux * overshoot;
    const ey = y2 + uy * overshoot;

    const passes = double ? 2 : 1;
    for (let p = 0; p < passes; p++) {
      ctx.lineWidth = weight * (p === 1 ? 0.75 : 1.0);
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      const segments = Math.max(2, Math.floor(len / 35));
      for (let i = 1; i <= segments; i++) {
        const t = i / segments;
        const px = sx + (ex - sx) * t + (rand() - 0.5) * jitter;
        const py = sy + (ey - sy) * t + (rand() - 0.5) * jitter;
        ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawRect(x, y, w, h, opts = {}) {
    const os = opts.overshoot ?? 2;
    drawLine(x, y, x + w, y, { ...opts, overshoot: os });
    drawLine(x + w, y, x + w, y + h, { ...opts, overshoot: os });
    drawLine(x + w, y + h, x, y + h, { ...opts, overshoot: os });
    drawLine(x, y + h, x, y, { ...opts, overshoot: os });
  }

  // Diagonal / Hatching Fill
  function hatch(x, y, w, h, angle = 45, step = 5, opts = {}) {
    ctx.save();
    ctx.beginPath();
    ctx.rect(x, y, w, h);
    ctx.clip();

    const rad = (angle * Math.PI) / 180;
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    const diag = Math.hypot(w, h) * 1.5;

    const cx = x + w / 2;
    const cy = y + h / 2;

    for (let offset = -diag; offset <= diag; offset += step) {
      const lx1 = cx + offset * cos - diag * sin;
      const ly1 = cy + offset * sin + diag * cos;
      const lx2 = cx + offset * cos + diag * sin;
      const ly2 = cy + offset * sin - diag * cos;
      drawLine(lx1, ly1, lx2, ly2, {
        weight: opts.weight || 0.6,
        color: opts.color || inkFaint,
        jitter: 0.3
      });
    }
    ctx.restore();
  }

  // --- ARCHITECTURAL BORDER & TITLING ---
  drawRect(45, 45, 934, 934, { weight: 1.8, color: inkDark, overshoot: 8 });
  drawRect(52, 52, 920, 920, { weight: 0.8, color: ink, overshoot: 4 });

  // Title block lettering
  ctx.fillStyle = inkDark;
  ctx.textAlign = 'center';
  ctx.font = '600 13px "Courier New", monospace';
  ctx.letterSpacing = '5px';
  ctx.fillText('FRONT ELEVATION  —  GEORGIAN RESIDENCE', 512, 940);
  ctx.font = '400 9.5px "Courier New", monospace';
  ctx.letterSpacing = '3px';
  ctx.fillText('SCALE: 1/4" = 1\'-0"     •     ARCHITECTURAL DRAFTING STUDIO', 512, 955);

  // Elevation datum ground line
  const groundY = 750;
  drawLine(90, groundY, 934, groundY, { weight: 2.2, color: inkDark, double: true });
  drawLine(80, groundY + 3, 944, groundY + 3, { weight: 0.8, color: ink });

  // Ground hatching
  for (let gx = 90; gx <= 934; gx += 7) {
    const gl = 8 + (rand() * 10);
    drawLine(gx, groundY + 3, gx - 4, groundY + 3 + gl, { weight: 0.6, color: inkFaint });
  }

  // --- HOUSE ELEVATION DIMENSIONS ---
  const houseW = 540;
  const houseL = 512 - houseW / 2; // 242
  const houseR = 512 + houseW / 2; // 782
  const eaveY = 380;
  const roofRidgeY = 230;
  const fl2Y = 560; // 2nd floor level

  // Corner Quoins (Stone corner details)
  function drawQuoins(x, isRight) {
    let qy = eaveY;
    let longQ = true;
    while (qy < groundY - 10) {
      const qh = 16;
      const qw = longQ ? 22 : 14;
      const qx = isRight ? x - qw : x;
      drawRect(qx, qy, qw, qh, { weight: 0.8 });
      hatch(qx, qy, qw, qh, 45, 3.5, { weight: 0.4 });
      qy += qh;
      longQ = !longQ;
    }
  }
  drawQuoins(houseL, false);
  drawQuoins(houseR, true);

  // Main Façade Walls
  drawLine(houseL, eaveY, houseL, groundY, { weight: 1.8, double: true });
  drawLine(houseR, eaveY, houseR, groundY, { weight: 1.8, double: true });

  // Clapboard Siding (horizontal fine lines)
  for (let cy = eaveY + 12; cy < groundY; cy += 8.2) {
    drawLine(houseL + 22, cy, houseR - 22, cy, { weight: 0.45, color: 'rgba(28,27,24,0.45)', jitter: 0.35 });
  }

  // Water table / plinth band above ground
  drawRect(houseL - 3, groundY - 14, houseW + 6, 14, { weight: 1.2 });
  hatch(houseL - 3, groundY - 14, houseW + 6, 14, 45, 4, { weight: 0.6 });

  // Belt Course between 1st & 2nd floor
  drawRect(houseL - 2, fl2Y - 5, houseW + 4, 10, { weight: 1.3 });
  hatch(houseL - 2, fl2Y - 5, houseW + 4, 10, 45, 4, { weight: 0.5 });

  // Main Entablature / Cornice under Eaves
  drawRect(houseL - 10, eaveY - 14, houseW + 20, 14, { weight: 1.5 });
  // Dentil molding
  for (let dx = houseL - 6; dx < houseR + 6; dx += 8) {
    drawRect(dx, eaveY - 10, 4, 8, { weight: 0.7 });
  }
  hatch(houseL - 10, eaveY, houseW + 20, 10, 45, 3.5, { weight: 0.65 });

  // --- ROOF & CHIMNEYS ---
  // Side gables & main hip/gable line
  drawLine(houseL - 14, eaveY - 14, 512, roofRidgeY, { weight: 1.8 });
  drawLine(houseR + 14, eaveY - 14, 512, roofRidgeY, { weight: 1.8 });
  drawLine(houseL - 14, eaveY - 14, houseR + 14, eaveY - 14, { weight: 1.6 });

  // Central Gable Pediment (Classical Georgian feature)
  const pedW = 200;
  const pedL = 512 - pedW / 2;
  const pedR = 512 + pedW / 2;
  const pedPeakY = eaveY - 95;

  // Pediment Cornice
  drawLine(pedL, eaveY - 14, 512, pedPeakY, { weight: 1.8, double: true });
  drawLine(pedR, eaveY - 14, 512, pedPeakY, { weight: 1.8, double: true });
  drawLine(pedL, eaveY - 24, 512, pedPeakY - 10, { weight: 1.0 });
  drawLine(pedR, eaveY - 24, 512, pedPeakY - 10, { weight: 1.0 });

  // Tympanum Lunette / Bullseye Window
  const lunX = 512;
  const lunY = eaveY - 50;
  const lunR = 20;
  ctx.beginPath();
  ctx.arc(lunX, lunY, lunR, 0, Math.PI * 2);
  ctx.strokeStyle = inkDark;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  ctx.beginPath();
  ctx.arc(lunX, lunY, lunR - 3.5, 0, Math.PI * 2);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 0.8;
  ctx.stroke();

  // Spokes
  drawLine(lunX - lunR + 4, lunY, lunX + lunR - 4, lunY, { weight: 0.7 });
  drawLine(lunX, lunY - lunR + 4, lunX, lunY + lunR - 4, { weight: 0.7 });
  drawLine(lunX - 12, lunY - 12, lunX + 12, lunY + 12, { weight: 0.7 });
  drawLine(lunX - 12, lunY + 12, lunX + 12, lunY - 12, { weight: 0.7 });

  // Slate Roof Hatching
  for (let ry = roofRidgeY + 12; ry < eaveY - 14; ry += 8) {
    const prog = (ry - roofRidgeY) / (eaveY - 14 - roofRidgeY);
    const rwL = 512 - prog * (512 - (houseL - 14));
    const rwR = 512 + prog * ((houseR + 14) - 512);

    // Skip inside pediment
    if (ry > pedPeakY) {
      const pprog = (ry - pedPeakY) / (eaveY - 14 - pedPeakY);
      const pwL = 512 - pprog * (pedW / 2);
      const pwR = 512 + pprog * (pedW / 2);
      drawLine(rwL + 4, ry, pwL - 2, ry, { weight: 0.45, color: inkFaint });
      drawLine(pwR + 2, ry, rwR - 4, ry, { weight: 0.45, color: inkFaint });
    } else {
      drawLine(rwL + 4, ry, rwR - 4, ry, { weight: 0.45, color: inkFaint });
    }
  }

  // Symmetrical Chimneys
  function drawChimney(cx) {
    const cw = 44;
    const chTop = 150;
    const chY = 260;
    drawRect(cx - cw / 2, chTop, cw, chY - chTop, { weight: 1.4, double: true });
    // Chimney cap & moldings
    drawRect(cx - cw / 2 - 5, chTop, cw + 10, 8, { weight: 1.2 });
    drawRect(cx - cw / 2 - 8, chTop - 6, cw + 16, 6, { weight: 1.4 });
    // Chimney pots
    drawRect(cx - 14, chTop - 22, 10, 16, { weight: 1.0 });
    drawRect(cx + 4, chTop - 22, 10, 16, { weight: 1.0 });
    // Brick texture & shadow on chimney
    hatch(cx - cw / 2, chTop + 8, cw, 60, 0, 4, { weight: 0.4, color: inkFaint });
    hatch(cx - cw / 2, chTop + 8, cw * 0.45, chY - chTop - 8, 45, 3.5, { weight: 0.5 });
  }
  drawChimney(325);
  drawChimney(699);

  // --- WINDOWS & SHUTTERS (5-BAY ELEVATION) ---
  const bayX = [295, 395, 512, 629, 729];

  function drawWindow(x, y, w, h, isPalladian = false, hasShutters = true) {
    // Window Frame & Header Pediment / Lintel
    drawRect(x - w / 2, y, w, h, { weight: 1.2 });
    drawRect(x - w / 2 - 3, y - 7, w + 6, 7, { weight: 1.3 }); // Lintel
    // Decorative Keystone
    drawRect(x - 4, y - 10, 8, 10, { weight: 1.0 });

    // Sill
    drawRect(x - w / 2 - 4, y + h, w + 8, 6, { weight: 1.3 });
    // Sill shadow
    hatch(x - w / 2 - 3, y + h + 6, w + 6, 6, 45, 3, { weight: 0.5 });

    // Glass Panes (Double Hung Sash)
    const innerX = x - w / 2 + 3;
    const innerY = y + 3;
    const innerW = w - 6;
    const innerH = h - 6;
    drawRect(innerX, innerY, innerW, innerH, { weight: 0.8 });
    const midY = innerY + innerH / 2;
    drawLine(innerX, midY, innerX + innerW, midY, { weight: 1.1 }); // meeting rail

    // Sash Muntins (Panes: 6-over-6)
    const cols = 3;
    const rows = 4;
    for (let c = 1; c < cols; c++) {
      const mx = innerX + (c * innerW) / cols;
      drawLine(mx, innerY, mx, innerY + innerH, { weight: 0.5, color: ink });
    }
    for (let r = 1; r < rows; r++) {
      if (r === 2) continue; // skip mid rail
      const my = innerY + (r * innerH) / rows;
      drawLine(innerX, my, innerX + innerW, my, { weight: 0.5, color: ink });
    }

    // Window Glass Shadow & Architectural Glare Hatching
    hatch(innerX, innerY, innerW, innerH / 2, 45, 4.5, { weight: 0.5 });
    // Diagonal glare reflection cuts
    drawLine(innerX + 6, innerY + 12, innerX + innerW - 8, innerY + innerH - 12, { weight: 0.8, color: inkFaint });
    drawLine(innerX + 12, innerY + 10, innerX + innerW - 2, innerY + innerH - 14, { weight: 0.6, color: inkFaint });

    // Raised Panel / Louvered Shutters
    if (hasShutters) {
      const shW = w * 0.44;
      const shH = h + 2;
      const shY = y - 1;

      // Left Shutter
      const sLx = x - w / 2 - shW - 2;
      drawRect(sLx, shY, shW, shH, { weight: 1.1 });
      drawRect(sLx + 3, shY + 4, shW - 6, (shH - 12) / 2, { weight: 0.7 });
      drawRect(sLx + 3, shY + 8 + (shH - 12) / 2, shW - 6, (shH - 12) / 2, { weight: 0.7 });
      hatch(sLx + 3, shY + 4, shW - 6, (shH - 12) / 2, 10, 3, { weight: 0.45 });
      hatch(sLx + 3, shY + 8 + (shH - 12) / 2, 10, 3, { weight: 0.45 });

      // Right Shutter
      const sRx = x + w / 2 + 2;
      drawRect(sRx, shY, shW, shH, { weight: 1.1 });
      drawRect(sRx + 3, shY + 4, shW - 6, (shH - 12) / 2, { weight: 0.7 });
      drawRect(sRx + 3, shY + 8 + (shH - 12) / 2, shW - 6, (shH - 12) / 2, { weight: 0.7 });
      hatch(sRx + 3, shY + 4, shW - 6, (shH - 12) / 2, 10, 3, { weight: 0.45 });
      hatch(sRx + 3, shY + 8 + (shH - 12) / 2, 10, 3, { weight: 0.45 });
    }
  }

  // Second Floor Windows
  const w2W = 38;
  const w2H = 68;
  const w2Y = 430;

  // Bays 1, 2, 4, 5
  drawWindow(bayX[0], w2Y, w2W, w2H, false, true);
  drawWindow(bayX[1], w2Y, w2W, w2H, false, true);
  drawWindow(bayX[3], w2Y, w2W, w2H, false, true);
  drawWindow(bayX[4], w2Y, w2W, w2H, false, true);

  // Center Bay 2nd Floor: Palladian Window
  const palX = bayX[2];
  const palY = w2Y - 14;
  const palW = 46;
  const palH = w2H + 14;

  // Center arched opening
  drawRect(palX - palW / 2, palY + 16, palW, palH - 16, { weight: 1.2 });
  // Arch
  ctx.beginPath();
  ctx.arc(palX, palY + 16, palW / 2, Math.PI, 0, false);
  ctx.strokeStyle = ink;
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Palladian side flanking narrow lights
  drawRect(palX - palW / 2 - 14, palY + 16, 12, palH - 16, { weight: 0.9 });
  drawRect(palX + palW / 2 + 2, palY + 16, 12, palH - 16, { weight: 0.9 });
  // Sunburst in arch
  for (let a = 0; a <= Math.PI; a += Math.PI / 6) {
    const px = palX + Math.cos(a) * (palW / 2 - 3);
    const py = (palY + 16) - Math.sin(a) * (palW / 2 - 3);
    drawLine(palX, palY + 16, px, py, { weight: 0.6 });
  }
  // Panes in center palladian
  hatch(palX - palW / 2 + 3, palY + 19, palW - 6, palH - 22, 45, 4.5, { weight: 0.45 });
  drawWindow(palX, palY + 16, palW, palH - 16, true, false);

  // First Floor Windows (taller 6-over-9 or large 6-over-6)
  const w1W = 40;
  const w1H = 88;
  const w1Y = 605;

  drawWindow(bayX[0], w1Y, w1W, w1H, false, true);
  drawWindow(bayX[1], w1Y, w1W, w1H, false, true);
  drawWindow(bayX[3], w1Y, w1W, w1H, false, true);
  drawWindow(bayX[4], w1Y, w1W, w1H, false, true);

  // --- CENTRAL ENTRANCE PORTICO & DOOR ---
  const doorW = 50;
  const doorH = 96;
  const doorY = groundY - doorH;
  const portW = 104;
  const portL = 512 - portW / 2;
  const portR = 512 + portW / 2;
  const portPeakY = doorY - 42;

  // Frontispiece / Portico Pediment
  drawLine(portL - 6, doorY - 14, 512, portPeakY, { weight: 1.6 });
  drawLine(portR + 6, doorY - 14, 512, portPeakY, { weight: 1.6 });
  drawLine(portL - 10, doorY - 14, portR + 10, doorY - 14, { weight: 1.6 });
  drawRect(portL - 8, doorY - 14, portW + 16, 8, { weight: 1.2 });
  hatch(portL - 6, doorY - 6, portW + 12, 10, 45, 3.5, { weight: 0.7 });

  // Classical Columns (Tuscan/Doric Order)
  function drawColumn(colX) {
    const colW = 12;
    // Capital
    drawRect(colX - colW / 2 - 3, doorY - 6, colW + 6, 6, { weight: 1.1 });
    // Shaft (with slight entasis taper)
    drawLine(colX - colW / 2, doorY, colX - colW / 2 + 1, groundY, { weight: 1.2 });
    drawLine(colX + colW / 2, doorY, colX + colW / 2 - 1, groundY, { weight: 1.2 });
    // Fluting / shading on column
    drawLine(colX - colW / 6, doorY + 2, colX - colW / 6, groundY - 6, { weight: 0.5, color: inkFaint });
    drawLine(colX + colW / 6, doorY + 2, colX + colW / 6, groundY - 6, { weight: 0.5, color: inkFaint });
    // Base
    drawRect(colX - colW / 2 - 2, groundY - 6, colW + 4, 6, { weight: 1.1 });
  }
  drawColumn(portL + 6);
  drawColumn(portR - 6);

  // Pilasters behind columns
  drawLine(portL + 18, doorY, portL + 18, groundY, { weight: 0.7, color: inkFaint });
  drawLine(portR - 18, doorY, portR - 18, groundY, { weight: 0.7, color: inkFaint });

  // Fanlight / Transom Window
  const fanR = 24;
  const fanY = doorY + 12;
  ctx.beginPath();
  ctx.arc(512, fanY, fanR, Math.PI, 0, false);
  ctx.strokeStyle = inkDark;
  ctx.lineWidth = 1.3;
  ctx.stroke();
  for (let a = 0; a <= Math.PI; a += Math.PI / 6) {
    const px = 512 + Math.cos(a) * fanR;
    const py = fanY - Math.sin(a) * fanR;
    drawLine(512, fanY, px, py, { weight: 0.7 });
  }

  // Door Frame
  drawRect(512 - doorW / 2, doorY + 12, doorW, doorH - 12, { weight: 1.4 });
  // Double Door Split Line
  drawLine(512, doorY + 12, 512, groundY, { weight: 1.2 });

  // 6 Classical Door Panels
  function drawDoorPanels(paneX, paneW) {
    const pHeights = [18, 22, 22];
    let curY = doorY + 16;
    for (let h of pHeights) {
      drawRect(paneX, curY, paneW, h, { weight: 0.9 });
      hatch(paneX, curY, paneW, h, 45, 2.5, { weight: 0.4, color: inkFaint });
      curY += h + 6;
    }
  }
  drawDoorPanels(512 - doorW / 2 + 5, doorW / 2 - 8);
  drawDoorPanels(512 + 3, doorW / 2 - 8);

  // Door Hardware (Knockers, brass knobs)
  ctx.beginPath();
  ctx.arc(509, doorY + 54, 2, 0, Math.PI * 2);
  ctx.arc(515, doorY + 54, 2, 0, Math.PI * 2);
  ctx.fillStyle = inkDark;
  ctx.fill();

  // Entrance Steps
  const stepCount = 4;
  const stepH = 5;
  for (let i = 0; i < stepCount; i++) {
    const stW = portW + 16 + i * 16;
    const stY = groundY + (i * stepH);
    drawRect(512 - stW / 2, stY, stW, stepH, { weight: 1.1 });
    hatch(512 - stW / 2, stY, stW, stepH, 45, 3.5, { weight: 0.45 });
  }

  // Brick Walkway leading toward viewer
  const walkTopW = portW + 40;
  const walkBotW = portW + 160;
  const walkBotY = 900;
  const walkTopY = groundY + stepCount * stepH;

  // Walkway Edges
  drawLine(512 - walkTopW / 2, walkTopY, 512 - walkBotW / 2, walkBotY, { weight: 1.3 });
  drawLine(512 + walkTopW / 2, walkTopY, 512 + walkBotW / 2, walkBotY, { weight: 1.3 });

  // Herringbone / Flagstone scoring in walkway
  for (let wy = walkTopY + 10; wy < walkBotY; wy += 9) {
    const prog = (wy - walkTopY) / (walkBotY - walkTopY);
    const currW = walkTopW + prog * (walkBotW - walkTopW);
    const wx1 = 512 - currW / 2;
    const wx2 = 512 + currW / 2;
    drawLine(wx1, wy, wx2, wy, { weight: 0.4, color: inkFaint });

    // Alternating joints
    for (let jx = wx1 + 10; jx < wx2; jx += 16) {
      drawLine(jx, wy, jx, wy + 9, { weight: 0.35, color: inkFaint });
    }
  }

  // --- NEAT LANDSCAPING (BUSHES, TREES, GROUND) ---
  // Crisp architectural topiaries / hedges along foundation
  function drawBoxwood(cx, cy, r) {
    ctx.save();
    // Shrub outline with organic scallops
    const points = 32;
    ctx.beginPath();
    for (let i = 0; i <= points; i++) {
      const theta = (i / points) * Math.PI * 2;
      const rad = r + (rand() - 0.5) * 3.5;
      const bx = cx + Math.cos(theta) * rad;
      const by = cy + Math.sin(theta) * rad * 0.85;
      if (i === 0) ctx.moveTo(bx, by);
      else ctx.lineTo(bx, by);
    }
    ctx.strokeStyle = inkDark;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Internal leafy stipple / squiggles
    for (let j = 0; j < 35; j++) {
      const theta = rand() * Math.PI * 2;
      const dist = rand() * (r - 4);
      const sx = cx + Math.cos(theta) * dist;
      const sy = cy + Math.sin(theta) * dist * 0.8;
      drawLine(sx, sy, sx + rRange(-3, 3), sy + rRange(-2, 2), { weight: 0.6, color: ink });
    }
    ctx.restore();
  }

  // Manicured Foundation Hedges (Symmetrical)
  const hedgeR = 17;
  const hedgeY = groundY - 6;

  // Flanking entrance
  drawBoxwood(436, hedgeY, hedgeR + 2);
  drawBoxwood(402, hedgeY, hedgeR);
  drawBoxwood(368, hedgeY, hedgeR - 1);
  drawBoxwood(334, hedgeY, hedgeR + 1);
  drawBoxwood(298, hedgeY, hedgeR + 2);
  drawBoxwood(262, hedgeY, hedgeR);
  drawBoxwood(228, hedgeY + 2, hedgeR + 4);

  drawBoxwood(588, hedgeY, hedgeR + 2);
  drawBoxwood(622, hedgeY, hedgeR);
  drawBoxwood(656, hedgeY, hedgeR - 1);
  drawBoxwood(690, hedgeY, hedgeR + 1);
  drawBoxwood(726, hedgeY, hedgeR + 2);
  drawBoxwood(762, hedgeY, hedgeR);
  drawBoxwood(796, hedgeY + 2, hedgeR + 4);

  // Symmetrical Urns / Planters near steps
  function drawUrn(ux, uy) {
    drawRect(ux - 7, uy - 12, 14, 12, { weight: 1.0 });
    drawRect(ux - 9, uy - 15, 18, 3, { weight: 1.0 });
    drawRect(ux - 11, uy, 22, 4, { weight: 1.1 });
    drawBoxwood(ux, uy - 20, 11);
  }
  drawUrn(448, groundY + 12);
  drawUrn(576, groundY + 12);

  // Architectural Trees Framing the Elevation
  function drawArchTree(tx, ty, scale = 1, flip = false) {
    ctx.save();
    // Trunk
    const dir = flip ? -1 : 1;
    ctx.beginPath();
    ctx.moveTo(tx - 6 * scale, ty);
    ctx.quadraticCurveTo(tx - 3 * scale + dir * 10, ty - 140 * scale, tx + dir * 25 * scale, ty - 320 * scale);
    ctx.quadraticCurveTo(tx + 5 * scale + dir * 10, ty - 140 * scale, tx + 6 * scale, ty);
    ctx.strokeStyle = inkDark;
    ctx.lineWidth = 1.6;
    ctx.stroke();

    // Trunk hatching
    hatch(tx - 8 * scale, ty - 200 * scale, 18 * scale, 200 * scale, 75, 4, { weight: 0.5 });

    // Major Branches
    const branches = [
      { sy: ty - 180 * scale, ex: tx + dir * 65 * scale, ey: ty - 260 * scale },
      { sy: ty - 220 * scale, ex: tx - dir * 55 * scale, ey: ty - 300 * scale },
      { sy: ty - 260 * scale, ex: tx + dir * 45 * scale, ey: ty - 370 * scale },
      { sy: ty - 300 * scale, ex: tx - dir * 20 * scale, ey: ty - 410 * scale }
    ];

    for (let b of branches) {
      drawLine(tx, b.sy, b.ex, b.ey, { weight: 1.2, color: ink });
      drawLine(b.ex, b.ey, b.ex + dir * 20, b.ey - 30, { weight: 0.7, color: ink });
    }

    // Foliage Clouds (Delicate, architectural pen style)
    const foliageClusters = [
      { x: tx + dir * 65 * scale, y: ty - 280 * scale, r: 42 * scale },
      { x: tx - dir * 55 * scale, y: ty - 310 * scale, r: 48 * scale },
      { x: tx + dir * 40 * scale, y: ty - 380 * scale, r: 52 * scale },
      { x: tx - dir * 15 * scale, y: ty - 420 * scale, r: 56 * scale },
      { x: tx + dir * 15 * scale, y: ty - 460 * scale, r: 45 * scale }
    ];

    for (let fc of foliageClusters) {
      ctx.beginPath();
      const nSeg = 20;
      for (let i = 0; i <= nSeg; i++) {
        const th = (i / nSeg) * Math.PI * 2;
        const rr = fc.r + (rand() - 0.5) * 10;
        const fx = fc.x + Math.cos(th) * rr;
        const fy = fc.y + Math.sin(th) * (rr * 0.75);
        if (i === 0) ctx.moveTo(fx, fy);
        else ctx.lineTo(fx, fy);
      }
      ctx.strokeStyle = 'rgba(28,27,24,0.6)';
      ctx.lineWidth = 0.8;
      ctx.stroke();

      // Shadow hatching in foliage clumps
      hatch(fc.x - fc.r * 0.7, fc.y - fc.r * 0.4, fc.r * 1.4, fc.r * 0.9, 45, 5, {
        weight: 0.4,
        color: 'rgba(28,27,24,0.3)'
      });
    }

    ctx.restore();
  }

  // Left & Right Framing Trees
  drawArchTree(155, groundY, 1.05, false);
  drawArchTree(869, groundY, 1.05, true);

  // Foreground Lawn Grass Texture Tufts
  for (let gx = 95; gx < 929; gx += 22) {
    if (gx > 512 - walkTopW / 2 - 20 && gx < 512 + walkTopW / 2 + 20) continue;
    const gy = groundY + 12 + rand() * 120;
    const tuftH = 5 + rand() * 7;
    drawLine(gx, gy, gx - 2, gy - tuftH, { weight: 0.6, color: ink });
    drawLine(gx + 2, gy, gx + 1, gy - tuftH * 1.2, { weight: 0.5, color: ink });
    drawLine(gx + 4, gy, gx + 5, gy - tuftH * 0.8, { weight: 0.5, color: ink });
  }

  // Graphic Scale Bar at bottom
  const sbX = 512 - 90;
  const sbY = 974;
  const sbW = 180;
  drawRect(sbX, sbY, sbW, 6, { weight: 1.0 });
  const divisions = 4;
  for (let i = 0; i <= divisions; i++) {
    const dx = sbX + (i * sbW) / divisions;
    drawLine(dx, sbY - 3, dx, sbY + 9, { weight: 1.0 });
    ctx.font = '7.5px "Courier New", monospace';
    ctx.fillStyle = inkDark;
    ctx.textAlign = 'center';
    const label = `${i * 10}'`;
    ctx.fillText(label, dx, sbY + 18);
    // Fill alternating segments
    if (i < divisions && i % 2 === 0) {
      hatch(dx, sbY, sbW / divisions, 6, 90, 2, { weight: 0.8, color: inkDark });
    }
  }

  // Corner Drafting Crosshairs
  function drawCrosshair(cx, cy) {
    const s = 14;
    drawLine(cx - s, cy, cx + s, cy, { weight: 0.6, color: inkFaint });
    drawLine(cx, cy - s, cx, cy + s, { weight: 0.6, color: inkFaint });
    ctx.beginPath();
    ctx.arc(cx, cy, 3, 0, Math.PI * 2);
    ctx.strokeStyle = inkFaint;
    ctx.lineWidth = 0.5;
    ctx.stroke();
  }
  drawCrosshair(45, 45);
  drawCrosshair(979, 45);
  drawCrosshair(45, 979);
  drawCrosshair(979, 979);
}