async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- HELPER FUNCTIONS FOR VINTAGE TECHNICAL ILLUSTRATION ---
  const INK_COLOR = '#24211e';
  const PAPER_BASE = '#f3ebd7';
  const GRID_MINOR = 'rgba(135, 148, 140, 0.16)';
  const GRID_MAJOR = 'rgba(115, 128, 120, 0.30)';

  // Isometric projection helper (X: Right-Down, Y: Left-Down, Z: Up)
  function iso(x, y, z, cx, cy) {
    const rad = Math.PI / 6; // 30 degrees
    const cos = Math.cos(rad);
    const sin = Math.sin(rad);
    return {
      x: cx + (x - y) * cos,
      y: cy + (x + y) * sin - z
    };
  }

  // Draw an isometric 3D box
  function drawIsoBox(cx, cy, x0, y0, z0, dx, dy, dz, fill = PAPER_BASE, stroke = INK_COLOR, lw = 1) {
    const p = (x, y, z) => iso(x, y, z, cx, cy);
    const top = [p(x0, y0, z0 + dz), p(x0 + dx, y0, z0 + dz), p(x0 + dx, y0 + dy, z0 + dz), p(x0, y0 + dy, z0 + dz)];
    const right = [p(x0 + dx, y0, z0 + dz), p(x0 + dx, y0, z0), p(x0 + dx, y0 + dy, z0), p(x0 + dx, y0 + dy, z0 + dz)];
    const left = [p(x0, y0 + dy, z0 + dz), p(x0 + dx, y0 + dy, z0 + dz), p(x0 + dx, y0 + dy, z0), p(x0, y0 + dy, z0)];

    ctx.fillStyle = fill;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = lw;
    ctx.lineJoin = 'round';

    [left, right, top].forEach((face) => {
      ctx.beginPath();
      ctx.moveTo(face[0].x, face[0].y);
      for (let i = 1; i < face.length; i++) ctx.lineTo(face[i].x, face[i].y);
      ctx.closePath();
      if (fill) ctx.fill();
      if (stroke) ctx.stroke();
    });
  }

  // Draw an oriented cylinder / disc
  function drawDisc(x, y, rx, ry, angle, thickness, vx, vy, fill = PAPER_BASE, lw = 1) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.strokeStyle = INK_COLOR;
    ctx.lineWidth = lw;

    const bx = x + vx * thickness;
    const by = y + vy * thickness;

    // Body silhouette
    const perpAngle = Math.atan2(vy, vx) + Math.PI / 2;
    ctx.beginPath();
    ctx.ellipse(bx, by, rx, ry, angle, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Connecting sides (simplified for small thickness)
    const dx = Math.cos(angle) * rx;
    const dy = Math.sin(angle) * rx;
    ctx.beginPath();
    ctx.moveTo(x - dx, y - dy);
    ctx.lineTo(bx - dx, by - dy);
    ctx.lineTo(bx + dx, by + dy);
    ctx.lineTo(x + dx, y + dy);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Top face
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // Draw technical hatching on an isometric face
  function hatchIsoFace(pts, spacing = 3, angleOffset = 0, lw = 0.5) {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y);
    ctx.closePath();
    ctx.clip();

    const bounds = pts.reduce((acc, pt) => ({
      minX: Math.min(acc.minX, pt.x), maxX: Math.max(acc.maxX, pt.x),
      minY: Math.min(acc.minY, pt.y), maxY: Math.max(acc.maxY, pt.y)
    }), { minX: 999, maxX: -999, minY: 999, maxY: -999 });

    ctx.strokeStyle = INK_COLOR;
    ctx.lineWidth = lw;
    ctx.beginPath();
    for (let x = bounds.minX - 60; x < bounds.maxX + 60; x += spacing) {
      ctx.moveTo(x, bounds.minY - 10);
      ctx.lineTo(x + (bounds.maxY - bounds.minY + 20) * Math.tan(0.6 + angleOffset), bounds.maxY + 10);
    }
    ctx.stroke();
    ctx.restore();
  }

  // --- 1. RENDER VINTAGE AGED PAPER & GRID ---
  ctx.fillStyle = PAPER_BASE;
  ctx.fillRect(0, 0, 512, 512);

  // Edge vignetting & yellowing
  const radGrad = ctx.createRadialGradient(256, 256, 120, 256, 256, 360);
  radGrad.addColorStop(0, 'rgba(245, 238, 220, 0)');
  radGrad.addColorStop(0.7, 'rgba(218, 198, 155, 0.35)');
  radGrad.addColorStop(1, 'rgba(175, 148, 100, 0.75)');
  ctx.fillStyle = radGrad;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle stains / foxing spots
  const stains = [
    { x: 65, y: 420, r: 45, a: 0.08 },
    { x: 450, y: 80, r: 60, a: 0.07 },
    { x: 310, y: 470, r: 35, a: 0.09 },
    { x: 120, y: 30, r: 25, a: 0.06 }
  ];
  stains.forEach(s => {
    const sg = ctx.createRadialGradient(s.x, s.y, 2, s.x, s.y, s.r);
    sg.addColorStop(0, `rgba(160, 125, 70, ${s.a})`);
    sg.addColorStop(1, 'rgba(160, 125, 70, 0)');
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
    ctx.fill();
  });

  // Graph Paper Grid (8px minor, 40px major)
  ctx.lineWidth = 0.5;
  for (let i = 0; i <= 512; i += 8) {
    ctx.strokeStyle = (i % 40 === 0) ? GRID_MAJOR : GRID_MINOR;
    ctx.beginPath();
    ctx.moveTo(i, 0); ctx.lineTo(i, 512);
    ctx.moveTo(0, i); ctx.lineTo(512, i);
    ctx.stroke();
  }

  // Fine paper grain noise
  ctx.fillStyle = 'rgba(90, 70, 40, 0.035)';
  for (let i = 0; i < 3500; i++) {
    const px = (Math.sin(i * 12.9898) * 43758.5453 % 1) * 512;
    const py = (Math.cos(i * 78.233) * 43758.5453 % 1) * 512;
    ctx.fillRect(Math.abs(px), Math.abs(py), 1, 1);
  }

  // --- 2. PAGE BORDERS & HEADER BLOCK ---
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.8;
  ctx.strokeRect(12, 12, 488, 488);
  ctx.lineWidth = 0.7;
  ctx.strokeRect(15, 15, 482, 482);

  // Header Banner
  ctx.fillStyle = PAPER_BASE;
  ctx.fillRect(15, 15, 482, 34);
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(12, 49); ctx.lineTo(500, 49);
  ctx.stroke();
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(15, 46); ctx.lineTo(497, 46);
  ctx.stroke();

  // Header Decorative Corner Ticks & Stamp
  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.fillStyle = INK_COLOR;
  ctx.textAlign = 'left';
  ctx.fillText('SEC. II - GROUP 6000', 22, 25);
  ctx.textAlign = 'right';
  ctx.fillText('FIG. 14 - EXPLODED VIEW', 490, 25);

  // Main Title
  ctx.textAlign = 'center';
  ctx.font = 'bold 14.5px "Arial Narrow", "Impact", "Helvetica Neue", sans-serif';
  ctx.letterSpacing = '0.8px';
  ctx.fillText('FORD FLATHEAD V8 - 1949 MODEL - ASSEMBLY GUIDE', 256, 40);
  ctx.letterSpacing = '0px';

  // --- 3. EXPLODED ENGINE ILLUSTRATION (BACK-TO-FRONT LAYERED) ---
  const E_CX = 178; // Center X of engine assembly
  const E_CY = 198; // Center Y of engine assembly

  // Draw Exploded Centerline Guide Dashes (Behind / Through components)
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.6;
  ctx.setLineDash([4, 3, 1, 3]);

  function drawAxisLine(x1, y1, z1, x2, y2, z2) {
    const p1 = iso(x1, y1, z1, E_CX, E_CY);
    const p2 = iso(x2, y2, z2, E_CX, E_CY);
    ctx.beginPath();
    ctx.moveTo(p1.x, p1.y);
    ctx.lineTo(p2.x, p2.y);
    ctx.stroke();
  }

  // Vertical assembly axis (Intake -> Block -> Crank -> Oil Pan)
  drawAxisLine(35, 22, 105, 35, 22, -135);
  // Crank / Flywheel / Pulley longitudinal axis
  drawAxisLine(-45, 22, -55, 115, 22, -55);
  // Left Cylinder Bank axis (45 deg V)
  drawAxisLine(20, 35, 25, -45, 90, 80);
  drawAxisLine(60, 35, 25, -5, 90, 80);
  // Right Cylinder Bank axis
  drawAxisLine(25, 8, 25, 85, -45, 75);
  ctx.restore();

  // ---- LAYER A: FLYWHEEL & CLUTCH RING (Back Left along X axis, #9) ----
  const fwPos = iso(-32, 22, -52, E_CX, E_CY);
  drawDisc(fwPos.x, fwPos.y, 14, 26, Math.PI / 6, 6, -0.86, -0.5, PAPER_BASE, 1.2);
  // Ring gear teeth on flywheel
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.6;
  for (let a = 0; a < Math.PI * 2; a += 0.2) {
    const tx = fwPos.x + Math.cos(a) * 14 * Math.cos(Math.PI / 6) - Math.sin(a) * 26 * Math.sin(Math.PI / 6);
    const ty = fwPos.y + Math.cos(a) * 14 * Math.sin(Math.PI / 6) + Math.sin(a) * 26 * Math.cos(Math.PI / 6);
    ctx.beginPath();
    ctx.moveTo(tx, ty);
    ctx.lineTo(tx - 3, ty - 1.8);
    ctx.stroke();
  }
  ctx.restore();
  // Inner recessed clutch face & bolt circle
  drawDisc(fwPos.x + 2, fwPos.y + 1, 9, 17, Math.PI / 6, 1, 0.86, 0.5, PAPER_BASE, 0.8);
  drawDisc(fwPos.x + 3, fwPos.y + 1.5, 3, 5.5, Math.PI / 6, 2, 0.86, 0.5, PAPER_BASE, 0.8);

  // ---- LAYER B: RIGHT CYLINDER HEAD (Exploded Up-Right, #1B) ----
  const rHeadX = 72, rHeadY = -36, rHeadZ = 56;
  drawIsoBox(E_CX, E_CY, rHeadX, rHeadY, rHeadZ, 64, 24, 9, PAPER_BASE, INK_COLOR, 1.1);
  // Finning & 24-stud holes on right cylinder head
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.6;
  for (let sx = 6; sx <= 58; sx += 13) {
    for (let sy = 4; sy <= 20; sy += 8) {
      const sp = iso(rHeadX + sx, rHeadY + sy, rHeadZ + 9, E_CX, E_CY);
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, 1.6, 1.0, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  }
  // Water outlet neck on front of right head
  const rNeck = iso(rHeadX + 56, rHeadY + 12, rHeadZ + 9, E_CX, E_CY);
  drawDisc(rNeck.x, rNeck.y - 4, 5, 3, 0, 5, 0, 1, PAPER_BASE, 0.9);
  ctx.restore();

  // ---- LAYER C: OIL PAN / SUMP (Bottom Center, #7) ----
  const panZ = -112;
  // Lower deep sump
  drawIsoBox(E_CX, E_CY, 2, 8, panZ - 16, 42, 30, 16, PAPER_BASE, INK_COLOR, 1.1);
  // Main oil pan body
  drawIsoBox(E_CX, E_CY, 0, 6, panZ, 68, 34, 12, PAPER_BASE, INK_COLOR, 1.2);
  // Oil pan top mounting flange lip
  drawIsoBox(E_CX, E_CY, -3, 3, panZ + 12, 74, 40, 2.5, PAPER_BASE, INK_COLOR, 1.0);
  // Recessed interior of oil pan
  const panIn = [
    iso(2, 8, panZ + 14.5, E_CX, E_CY),
    iso(66, 8, panZ + 14.5, E_CX, E_CY),
    iso(66, 38, panZ + 14.5, E_CX, E_CY),
    iso(2, 38, panZ + 14.5, E_CX, E_CY)
  ];
  ctx.fillStyle = '#ded4be';
  ctx.beginPath();
  panIn.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  hatchIsoFace(panIn, 2.8, 0.3, 0.5);
  // Drain plug boss
  const dp = iso(25, 40, panZ - 10, E_CX, E_CY);
  drawDisc(dp.x, dp.y, 3.5, 2.5, 0.4, 3, -0.5, 0.5, PAPER_BASE, 0.8);

  // ---- LAYER D: CRANKSHAFT & BEARINGS (Below Block, #3) ----
  const crZ = -58;
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.fillStyle = PAPER_BASE;
  // Draw sequence of counterweight webs, main journals, and rod throws along X axis
  for (let i = 0; i < 4; i++) {
    const cxPos = 6 + i * 16;
    const pWeb1 = iso(cxPos, 22, crZ, E_CX, E_CY);
    // Main journal cylinder
    drawDisc(pWeb1.x - 3, pWeb1.y - 1.5, 3.5, 5.5, Math.PI / 6, 5, -0.86, -0.5, PAPER_BASE, 0.9);
    // Counterweight lobe (elliptical offset slab)
    const lobeAngle = (i % 2 === 0) ? Math.PI / 4 : -Math.PI / 8;
    const offY = (i % 2 === 0) ? -4 : 4;
    drawDisc(pWeb1.x + 2, pWeb1.y + offY, 6.5, 11, lobeAngle, 3.5, -0.86, -0.5, PAPER_BASE, 1.1);
    // Rod throw pin (offset)
    const pPin = iso(cxPos + 7, 22 + (i % 2 === 0 ? -5 : 5), crZ + (i % 2 === 0 ? 4 : -3), E_CX, E_CY);
    drawDisc(pPin.x, pPin.y, 3, 4.5, Math.PI / 6, 5, -0.86, -0.5, PAPER_BASE, 0.9);
    // Second counterweight web
    const pWeb2 = iso(cxPos + 11, 22, crZ, E_CX, E_CY);
    drawDisc(pWeb2.x, pWeb2.y - offY * 0.5, 6, 10, -lobeAngle, 3, -0.86, -0.5, PAPER_BASE, 1.0);
  }
  // Crankshaft snout & pulley keyway at front
  const snout = iso(74, 22, crZ, E_CX, E_CY);
  drawDisc(snout.x, snout.y, 2.5, 4, Math.PI / 6, 10, -0.86, -0.5, PAPER_BASE, 1.0);
  // Crank pulley (exploded slightly forward)
  const cPulley = iso(92, 22, crZ, E_CX, E_CY);
  drawDisc(cPulley.x, cPulley.y, 6, 10.5, Math.PI / 6, 3, -0.86, -0.5, PAPER_BASE, 1.0);
  drawDisc(cPulley.x + 2, cPulley.y + 1, 5, 8.5, Math.PI / 6, 2, -0.86, -0.5, PAPER_BASE, 0.8);
  ctx.restore();

  // ---- LAYER E: CAMSHAFT & TIMING GEAR (Between Crank and Block, #4) ----
  const camZ = -26;
  for (let i = 0; i < 8; i++) {
    const lx = 6 + i * 7.5;
    const lp = iso(lx, 22, camZ, E_CX, E_CY);
    // Shaft segment
    drawDisc(lp.x, lp.y, 1.8, 3, Math.PI / 6, 6, -0.86, -0.5, PAPER_BASE, 0.8);
    // Cam lobe (pointed egg profile)
    drawDisc(lp.x + 1, lp.y - 1, 3.2, 5.2, (i * 0.9) % Math.PI, 2.2, -0.86, -0.5, PAPER_BASE, 0.9);
  }
  // Helical Timing Gear at front of camshaft
  const camGear = iso(72, 22, camZ, E_CX, E_CY);
  drawDisc(camGear.x, camGear.y, 7.5, 13, Math.PI / 6, 3.5, -0.86, -0.5, PAPER_BASE, 1.1);
  drawDisc(camGear.x + 1, camGear.y + 0.5, 4.5, 7.5, Math.PI / 6, 1, 0.86, 0.5, PAPER_BASE, 0.7);
  // Gear teeth marks
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.5;
  for (let a = 0; a < Math.PI * 2; a += 0.35) {
    const gx = camGear.x + Math.cos(a) * 7.5 * 0.86 - Math.sin(a) * 13 * 0.5;
    const gy = camGear.y + Math.cos(a) * 7.5 * 0.5 + Math.sin(a) * 13 * 0.86;
    ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx - 2.5, gy - 1.5); ctx.stroke();
  }
  ctx.restore();

  // ---- LAYER F: MAIN CAST-IRON V8 ENGINE BLOCK (Centerpiece, #10) ----
  const blkZ = -2;
  // Rear Integral Bellhousing Flange (Classic 1949 8BA Flathead trait)
  const bhPos = iso(-2, 22, blkZ + 12, E_CX, E_CY);
  drawDisc(bhPos.x, bhPos.y, 16, 26, Math.PI / 6, 8, 0.86, 0.5, PAPER_BASE, 1.3);

  // Lower Crankcase Skirt
  drawIsoBox(E_CX, E_CY, 0, 4, blkZ, 66, 36, 18, PAPER_BASE, INK_COLOR, 1.3);

  // Left & Right V-Bank Angled Block Castings (Custom polygon prism for true V8 geometry)
  const p = (x, y, z) => iso(x, y, z, E_CX, E_CY);
  // Left Bank Deck (facing front-left-up)
  const leftDeck = [p(0, 24, blkZ + 32), p(66, 24, blkZ + 32), p(66, 44, blkZ + 16), p(0, 44, blkZ + 16)];
  // Right Bank Deck (facing back-right-up)
  const rightDeck = [p(0, 0, blkZ + 16), p(66, 0, blkZ + 16), p(66, 20, blkZ + 32), p(0, 20, blkZ + 32)];
  // Center Valley Deck (flat top for intake manifold & lifter valley)
  const valleyDeck = [p(0, 20, blkZ + 32), p(66, 20, blkZ + 32), p(66, 24, blkZ + 32), p(0, 24, blkZ + 32)];
  // Front Timing Face of V-Block
  const frontVFace = [
    p(66, 0, blkZ + 16), p(66, 20, blkZ + 32), p(66, 24, blkZ + 32),
    p(66, 44, blkZ + 16), p(66, 40, blkZ), p(66, 4, blkZ)
  ];
  // Left Outer Side Wall
  const leftWall = [p(0, 44, blkZ + 16), p(66, 44, blkZ + 16), p(66, 40, blkZ), p(0, 40, blkZ)];

  ctx.lineWidth = 1.2;
  ctx.strokeStyle = INK_COLOR;
  [rightDeck, valleyDeck, leftWall, frontVFace, leftDeck].forEach((poly, idx) => {
    ctx.fillStyle = (idx === 2 || idx === 3) ? '#e6dec8' : PAPER_BASE;
    ctx.beginPath();
    poly.forEach((pt, i) => (i === 0 ? ctx.moveTo(pt.x, pt.y) : ctx.lineTo(pt.x, pt.y)));
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
  });

  // Hatching on block side & front faces for cast-iron depth
  hatchIsoFace(leftWall, 3, 0, 0.5);
  hatchIsoFace(frontVFace, 3.5, -0.5, 0.45);

  // Core Plugs (Freeze plugs) on side of block
  for (let cx = 14; cx <= 52; cx += 19) {
    const cp = p(cx, 42, blkZ + 8);
    ctx.fillStyle = PAPER_BASE;
    ctx.beginPath();
    ctx.ellipse(cp.x, cp.y, 4, 2.8, Math.PI / 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // 4 Cylinder Bores on Left Bank Deck + Flathead Valve Pockets alongside!
  for (let i = 0; i < 4; i++) {
    const bx = 9 + i * 15.5;
    const borePt = p(bx, 35, blkZ + 23);
    // Dark recessed cylinder bore
    ctx.fillStyle = '#38332e';
    ctx.beginPath();
    ctx.ellipse(borePt.x, borePt.y, 5.8, 4.2, -Math.PI / 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = INK_COLOR;
    ctx.lineWidth = 1.0;
    ctx.stroke();

    // Inner cylinder wall highlight rings
    ctx.strokeStyle = PAPER_BASE;
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.ellipse(borePt.x + 0.8, borePt.y + 0.8, 4.8, 3.2, -Math.PI / 7, 0.2, Math.PI * 1.1);
    ctx.stroke();

    // Flathead Valve Ports (2 per cylinder along upper side of deck!)
    ctx.strokeStyle = INK_COLOR;
    ctx.fillStyle = '#5a524a';
    for (let v = -3; v <= 3; v += 6) {
      const vp = p(bx + v, 27.5, blkZ + 29);
      ctx.beginPath();
      ctx.ellipse(vp.x, vp.y, 2.1, 1.5, -Math.PI / 7, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }

  // Cylinder Bores visible on Right Bank Deck
  for (let i = 0; i < 4; i++) {
    const bx = 9 + i * 15.5;
    const borePt = p(bx, 9, blkZ + 23);
    ctx.fillStyle = '#4a433d';
    ctx.beginPath();
    ctx.ellipse(borePt.x, borePt.y, 5.2, 3.3, Math.PI / 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
  }

  // Front Timing Cover Details & Water Pump Mounting Volutes on Block Front
  const camBoss = p(66, 22, blkZ + 18);
  const crankBoss = p(66, 22, blkZ + 6);
  drawDisc(camBoss.x, camBoss.y, 4.5, 7, Math.PI / 6, 3, -0.86, -0.5, PAPER_BASE, 0.9);
  drawDisc(crankBoss.x, crankBoss.y, 4, 6, Math.PI / 6, 3, -0.86, -0.5, PAPER_BASE, 0.9);

  // ---- LAYER G: EXHAUST MANIFOLD (Left Lower Side, #11) ----
  const exPos = p(28, 62, blkZ + 4);
  ctx.save();
  ctx.fillStyle = PAPER_BASE;
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.1;
  // Tubular log runner with 3 exhaust ports
  drawIsoBox(E_CX, E_CY, 4, 58, blkZ + 2, 54, 7, 7, PAPER_BASE, INK_COLOR, 1.1);
  // Individual port flanges pointing toward block
  [8, 28, 48].forEach(px => {
    drawIsoBox(E_CX, E_CY, px, 52, blkZ + 1, 8, 6, 9, PAPER_BASE, INK_COLOR, 0.9);
  });
  ctx.restore();

  // ---- LAYER H: VALVE ASSEMBLIES (Poppet Valves, Guides & Springs, #6) ----
  // Shown exploding upward out of the valve pockets on left bank
  for (let i = 0; i < 4; i++) {
    const vx = 12 + i * 14;
    const vp = p(vx, 27, blkZ + 43);
    ctx.save();
    ctx.strokeStyle = INK_COLOR;
    ctx.fillStyle = PAPER_BASE;
    // Valve stem
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(vp.x, vp.y);
    ctx.lineTo(vp.x + 6, vp.y + 9);
    ctx.stroke();
    // Coil spring (zig-zag rings)
    ctx.lineWidth = 0.75;
    for (let s = 2; s <= 7; s += 1.6) {
      ctx.beginPath();
      ctx.ellipse(vp.x + s * 0.65, vp.y + s, 2.2, 1.2, -0.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    // Mushroom Valve Head
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.ellipse(vp.x, vp.y, 3.2, 1.8, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  // ---- LAYER I: PISTON & CONNECTING ROD ASSEMBLIES (Exploded along Left Bank, #2) ----
  for (let i = 0; i < 4; i++) {
    const px = 9 + i * 15.5;
    // Explode upward & outward along 45-degree cylinder axis
    const pistCenter = p(px - 26, 66, blkZ + 52);
    ctx.save();
    ctx.strokeStyle = INK_COLOR;
    ctx.fillStyle = PAPER_BASE;

    // Connecting Rod shaft extending down-right toward cylinder bore
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(pistCenter.x + 2, pistCenter.y + 4);
    ctx.lineTo(pistCenter.x + 13, pistCenter.y + 18);
    ctx.lineTo(pistCenter.x + 15.5, pistCenter.y + 16.5);
    ctx.lineTo(pistCenter.x + 4.5, pistCenter.y + 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Big-end rod journal half-circle
    ctx.beginPath();
    ctx.arc(pistCenter.x + 15.5, pistCenter.y + 19, 3.5, Math.PI * 0.8, Math.PI * 2.1);
    ctx.stroke();

    // Exploded Rod Bearing Cap just below rod
    ctx.beginPath();
    ctx.arc(pistCenter.x + 18.5, pistCenter.y + 23, 3.5, 0, Math.PI * 0.9);
    ctx.stroke();

    // Piston Skirt & Crown (Tilted cylinder)
    drawDisc(pistCenter.x, pistCenter.y, 5.5, 3.8, -0.55, 10, 0.55, 0.82, PAPER_BASE, 1.1);

    // 3 Compression / Oil Ring grooves around piston
    ctx.lineWidth = 0.65;
    [2, 4, 6].forEach(roff => {
      ctx.beginPath();
      ctx.ellipse(pistCenter.x + roff * 0.55, pistCenter.y + roff * 0.82, 5.6, 3.8, -0.55, 0, Math.PI);
      ctx.stroke();
    });

    // Wrist Pin hole on side of piston + exploded wrist pin (#2 detail)
    ctx.beginPath();
    ctx.arc(pistCenter.x + 2, pistCenter.y + 6, 1.6, 0, Math.PI * 2);
    ctx.stroke();
    if (i === 0) {
      // Exploded wrist pin floating out of front-most piston
      drawDisc(pistCenter.x - 9, pistCenter.y + 11, 1.5, 1.0, 0.5, 6, 0.8, -0.5, PAPER_BASE, 0.8);
    }
    ctx.restore();
  }

  // ---- LAYER J: HEAD GASKET & LEFT 24-STUD CYLINDER HEAD (Upper Left, #1) ----
  // Thin perforated head gasket floating between pistons and cylinder head
  const gskX = -38, gskY = 76, gskZ = 60;
  drawIsoBox(E_CX, E_CY, gskX, gskY, gskZ, 64, 22, 1.2, PAPER_BASE, INK_COLOR, 0.8);
  for (let i = 0; i < 4; i++) {
    const gp = p(gskX + 9 + i * 15, gskY + 11, gskZ + 1.2);
    ctx.beginPath();
    ctx.ellipse(gp.x, gp.y, 4.8, 3.2, -0.3, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Left Cylinder Head (#1) - Iconic Ford Flathead finned head with 24 stud holes
  const hdX = -54, hdY = 92, hdZ = 76;
  drawIsoBox(E_CX, E_CY, hdX, hdY, hdZ, 66, 25, 9, PAPER_BASE, INK_COLOR, 1.2);
  // Raised thermostat water neck at front of head
  const lNeck = p(hdX + 58, hdY + 12, hdZ + 9);
  drawDisc(lNeck.x, lNeck.y - 5, 5.5, 3.5, 0, 6, 0, 1, PAPER_BASE, 1.0);
  drawDisc(lNeck.x, lNeck.y - 5, 3.2, 2.0, 0, 0, 0, 1, '#38332e', 0.8);

  // Cooling fins & 24 head stud bosses + 4 spark plug ports
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.6;
  const hdTop = [
    p(hdX + 2, hdY + 2, hdZ + 9), p(hdX + 64, hdY + 2, hdZ + 9),
    p(hdX + 64, hdY + 23, hdZ + 9), p(hdX + 2, hdY + 23, hdZ + 9)
  ];
  hatchIsoFace(hdTop, 3.2, -0.2, 0.45);
  for (let sx = 5; sx <= 60; sx += 11) {
    for (let sy = 4; sy <= 21; sy += 8.5) {
      const sp = p(hdX + sx, hdY + sy, hdZ + 9);
      ctx.fillStyle = PAPER_BASE;
      ctx.beginPath();
      ctx.ellipse(sp.x, sp.y, 1.7, 1.1, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }
  }
  // Exploded Head Bolts / Studs rising above the head
  for (let b = 0; b < 4; b++) {
    const bp = p(hdX + 10 + b * 15, hdY + 12, hdZ + 18);
    ctx.lineWidth = 0.9;
    ctx.beginPath();
    ctx.moveTo(bp.x, bp.y);
    ctx.lineTo(bp.x, bp.y + 6);
    ctx.stroke();
    drawDisc(bp.x, bp.y, 2.0, 1.2, 0, 1.5, 0, 1, PAPER_BASE, 0.8);
  }
  ctx.restore();

  // ---- LAYER K: INTAKE MANIFOLD, CARBURETOR RISER & GENERATOR (Top Center, #5) ----
  const inX = 2, inY = 10, inZ = 66;
  // Flat valley cover base of intake manifold
  drawIsoBox(E_CX, E_CY, inX, inY, inZ, 64, 24, 5, PAPER_BASE, INK_COLOR, 1.2);
  // Cast intake runner bridges
  drawIsoBox(E_CX, E_CY, inX + 8, inY + 4, inZ + 5, 48, 16, 4, PAPER_BASE, INK_COLOR, 1.0);
  // Dual-dowel Carburetor Riser Tower in center of manifold
  const carbBase = p(inX + 30, inY + 12, inZ + 9);
  drawDisc(carbBase.x, carbBase.y - 11, 7, 4.5, 0, 11, 0, 1, PAPER_BASE, 1.1);
  // Dual throat barrels of Holley 94 2-barrel carburetor
  drawDisc(carbBase.x - 2.5, carbBase.y - 18, 3.2, 2.0, 0, 7, 0, 1, PAPER_BASE, 0.9);
  drawDisc(carbBase.x + 2.5, carbBase.y - 18, 3.2, 2.0, 0, 7, 0, 1, PAPER_BASE, 0.9);
  // Air horn lip at top
  drawDisc(carbBase.x, carbBase.y - 22, 6.5, 4.0, 0, 3, 0, 1, PAPER_BASE, 1.1);
  drawDisc(carbBase.x, carbBase.y - 22, 4.5, 2.6, 0, 0, 0, 1, '#38332e', 0.8);
  // Front Oil Filler & Breather Tube + Generator Bracket on front of manifold
  const oilFill = p(inX + 56, inY + 18, inZ + 9);
  drawDisc(oilFill.x, oilFill.y - 12, 3.0, 2.0, 0, 12, 0, 1, PAPER_BASE, 0.9);
  drawDisc(oilFill.x, oilFill.y - 14, 4.5, 2.8, 0, 2.5, 0, 1, PAPER_BASE, 1.0);

  // ---- LAYER L: DUAL WATER PUMPS & DISTRIBUTOR (Front Right, #8 & #12) ----
  // Left & Right Dual Belt-Driven Water Pumps (Signature Flathead V8 feature)
  const wp1 = p(84, 38, blkZ + 12);
  const wp2 = p(84, 4, blkZ + 14);
  [wp1, wp2].forEach(wp => {
    // Volute housing
    drawDisc(wp.x, wp.y, 5.5, 8.5, Math.PI / 6, 5, 0.86, 0.5, PAPER_BASE, 1.1);
    // Shaft & V-belt sheave pulley
    drawDisc(wp.x + 5, wp.y + 3, 2, 3.2, Math.PI / 6, 5, -0.86, -0.5, PAPER_BASE, 0.9);
    drawDisc(wp.x + 7, wp.y + 4, 4.8, 7.8, Math.PI / 6, 2.5, -0.86, -0.5, PAPER_BASE, 1.0);
  });

  // 1949 Side-Mount Loadomatic Distributor & Cap (#12, distinct 1949 8BA feature!)
  const distPos = p(78, -6, blkZ + 38);
  ctx.save();
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.0;
  // Distributor drive shaft angled down toward timing cover
  ctx.beginPath();
  ctx.moveTo(distPos.x, distPos.y);
  ctx.lineTo(distPos.x - 10, distPos.y + 14);
  ctx.stroke();
  // Distributor body & vacuum advance diaphragm
  drawDisc(distPos.x, distPos.y - 4, 5.5, 3.5, 0.3, 6, -0.5, 0.8, PAPER_BASE, 1.0);
  // 8 Spark Plug Wire Nipples on Distributor Cap
  drawDisc(distPos.x + 2, distPos.y - 8, 6.0, 3.8, 0.3, 4, -0.5, 0.8, PAPER_BASE, 1.1);
  for (let n = -4; n <= 4; n += 2) {
    ctx.beginPath();
    ctx.moveTo(distPos.x + 2 + n, distPos.y - 9);
    ctx.lineTo(distPos.x + 3 + n, distPos.y - 13);
    ctx.stroke();
  }
  ctx.restore();

  // --- 4. NUMBERED CALLOUTS & LEADER LINES ---
  const callouts = [
    { num: '1',  tx: 112, ty: 105, lx: 48,  ly: 88  }, // Cylinder Head (L)
    { num: '2',  tx: 116, ty: 158, lx: 42,  ly: 148 }, // Piston Assembly
    { num: '3',  tx: 205, ty: 268, lx: 145, ly: 298 }, // Crankshaft
    { num: '4',  tx: 222, ty: 235, lx: 278, ly: 268 }, // Camshaft & Gear
    { num: '5',  tx: 215, ty: 116, lx: 268, ly: 76  }, // Intake Manifold
    { num: '6',  tx: 170, ty: 162, lx: 148, ly: 118 }, // Valve Assembly
    { num: '7',  tx: 205, ty: 332, lx: 278, ly: 325 }, // Oil Pan Sump
    { num: '8',  tx: 256, ty: 205, lx: 304, ly: 215 }, // Water Pump (Dual)
    { num: '9',  tx: 128, ty: 235, lx: 62,  ly: 245 }, // Flywheel & Ring Gear
    { num: '10', tx: 162, ty: 215, lx: 85,  ly: 288 }, // Engine Block (V8)
    { num: '11', tx: 148, ty: 230, lx: 46,  ly: 202 }, // Exhaust Manifold
    { num: '12', tx: 262, ty: 158, lx: 304, ly: 148 }  // Distributor Assy
  ];

  ctx.save();
  callouts.forEach(c => {
    // Compute elbow point for clean 45-deg / horizontal technical leader line
    const dx = c.lx - c.tx;
    const dy = c.ly - c.ty;
    const ex = c.lx - Math.sign(dx) * 10;
    const ey = c.ly;

    // White halo behind leader line for crisp readability over dense drawing
    ctx.strokeStyle = PAPER_BASE;
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(c.tx, c.ty);
    ctx.lineTo(ex, ey);
    ctx.lineTo(c.lx, c.ly);
    ctx.stroke();

    // Ink leader line
    ctx.strokeStyle = INK_COLOR;
    ctx.lineWidth = 0.85;
    ctx.beginPath();
    ctx.moveTo(c.tx, c.ty);
    ctx.lineTo(ex, ey);
    ctx.lineTo(c.lx, c.ly);
    ctx.stroke();

    // Filled arrowhead / datum dot at target part
    ctx.fillStyle = INK_COLOR;
    ctx.beginPath();
    ctx.arc(c.tx, c.ty, 2.0, 0, Math.PI * 2);
    ctx.fill();

    // Callout circle badge
    ctx.fillStyle = PAPER_BASE;
    ctx.lineWidth = 1.0;
    ctx.beginPath();
    ctx.arc(c.lx, c.ly, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Callout number
    ctx.fillStyle = INK_COLOR;
    ctx.font = 'bold 8.5px "Courier New", monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(c.num, c.lx, c.ly + 0.5);
  });
  ctx.restore();

  // Small Scale & View Caption below engine
  ctx.fillStyle = INK_COLOR;
  ctx.font = 'bold 8px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('SCALE: 1/8" = 1"  •  8BA SERIES 239 CU. IN. V-8', 175, 348);

  // --- 5. RIGHT LEGEND BOX: "COMPONENT LIST" ---
  const legX = 330, legY = 60, legW = 158, legH = 285;

  // Box background & double technical border
  ctx.fillStyle = 'rgba(243, 235, 215, 0.88)';
  ctx.fillRect(legX, legY, legW, legH);
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(legX, legY, legW, legH);
  ctx.lineWidth = 0.5;
  ctx.strokeRect(legX + 2.5, legY + 2.5, legW - 5, legH - 5);

  // Title Header Bar inside Component List
  ctx.fillStyle = INK_COLOR;
  ctx.fillRect(legX + 2.5, legY + 2.5, legW - 5, 20);
  ctx.fillStyle = PAPER_BASE;
  ctx.font = 'bold 10.5px "Arial Narrow", "Helvetica Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '1px';
  ctx.fillText('COMPONENT LIST', legX + legW / 2, legY + 16);
  ctx.letterSpacing = '0px';

  // Subheader column labels
  ctx.fillStyle = INK_COLOR;
  ctx.font = 'bold 7.5px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('REF.  PART DESCRIPTION', legX + 8, legY + 33);
  ctx.textAlign = 'right';
  ctx.fillText('P/N', legX + legW - 8, legY + 33);

  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(legX + 5, legY + 37);
  ctx.lineTo(legX + legW - 5, legY + 37);
  ctx.stroke();

  const components = [
    { no: '1.',  name: 'Cylinder Head',       pn: '8BA-6050' },
    { no: '2.',  name: 'Piston Assembly',     pn: '8BA-6108' },
    { no: '3.',  name: 'Crankshaft',          pn: '8BA-6303' },
    { no: '4.',  name: 'Camshaft & Gear',     pn: '8BA-6250' },
    { no: '5.',  name: 'Intake Manifold',     pn: '8BA-6520' },
    { no: '6.',  name: 'Valve Assembly',      pn: '8BA-6505' },
    { no: '7.',  name: 'Oil Pan Sump',        pn: '8BA-6675' },
    { no: '8.',  name: 'Water Pump (Dual)',   pn: '8BA-8501' },
    { no: '9.',  name: 'Flywheel & Ring',     pn: '8BA-6375' },
    { no: '10.', name: 'Engine Block (V8)',   pn: '8BA-6010' },
    { no: '11.', name: 'Exhaust Manifold',    pn: '8BA-9430' },
    { no: '12.', name: 'Distributor Assy',    pn: '7RA-12127' }
  ];

  components.forEach((item, idx) => {
    const ry = legY + 51 + idx * 19.2;
    // Dotted separator line
    if (idx > 0) {
      ctx.save();
      ctx.strokeStyle = 'rgba(36, 33, 30, 0.25)';
      ctx.lineWidth = 0.5;
      ctx.setLineDash([1, 2]);
      ctx.beginPath();
      ctx.moveTo(legX + 6, ry - 12);
      ctx.lineTo(legX + legW - 6, ry - 12);
      ctx.stroke();
      ctx.restore();
    }

    ctx.fillStyle = INK_COLOR;
    ctx.font = 'bold 8.5px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(item.no, legX + 7, ry);

    ctx.font = '8.5px "Courier New", monospace';
    ctx.fillText(item.name, legX + 25, ry);

    ctx.font = '7px "Courier New", monospace';
    ctx.textAlign = 'right';
    ctx.fillText(item.pn, legX + legW - 7, ry);
  });

  // Footer note inside Component List
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(legX + 5, legY + legH - 18);
  ctx.lineTo(legX + legW - 5, legY + legH - 18);
  ctx.stroke();
  ctx.font = 'italic 7px "Courier New", monospace';
  ctx.textAlign = 'center';
  ctx.fillText('NOTE: ALWAYS REPLACE GASKETS', legX + legW / 2, legY + legH - 7.5);

  // --- 6. BOTTOM BOX: "TORQUE SPECIFICATIONS" ---
  const tqX = 24, tqY = 360, tqW = 292, tqH = 114;

  ctx.fillStyle = 'rgba(243, 235, 215, 0.88)';
  ctx.fillRect(tqX, tqY, tqW, tqH);
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.4;
  ctx.strokeRect(tqX, tqY, tqW, tqH);
  ctx.lineWidth = 0.5;
  ctx.strokeRect(tqX + 2.5, tqY + 2.5, tqW - 5, tqH - 5);

  // Torque Header Bar
  ctx.fillStyle = INK_COLOR;
  ctx.fillRect(tqX + 2.5, tqY + 2.5, tqW - 5, 18);
  ctx.fillStyle = PAPER_BASE;
  ctx.font = 'bold 10px "Arial Narrow", "Helvetica Neue", sans-serif';
  ctx.textAlign = 'center';
  ctx.letterSpacing = '1px';
  ctx.fillText('TORQUE SPECIFICATIONS', tqX + tqW / 2, tqY + 14.5);
  ctx.letterSpacing = '0px';

  // Two-Column Table Structure
  const colSplit = tqX + 185;
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(colSplit, tqY + 20.5);
  ctx.lineTo(colSplit, tqY + tqH - 2.5);
  ctx.stroke();

  const torqueSpecs = [
    { part: 'Head Bolts (Cast Iron)',   val: '65-70 ft-lbs' },
    { part: 'Main Bearing Caps',        val: '80-90 ft-lbs' },
    { part: 'Connecting Rod Nuts',      val: '45-50 ft-lbs' },
    { part: 'Flywheel to Crankshaft',   val: '75-85 ft-lbs' },
    { part: 'Intake Manifold Bolts',    val: '23-28 ft-lbs' },
    { part: 'Oil Pan Drain & Sump',     val: '15-18 ft-lbs' }
  ];

  torqueSpecs.forEach((row, idx) => {
    const ry = tqY + 33 + idx * 14.5;
    if (idx > 0) {
      ctx.strokeStyle = 'rgba(36, 33, 30, 0.35)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      ctx.moveTo(tqX + 2.5, ry - 10);
      ctx.lineTo(tqX + tqW - 2.5, ry - 10);
      ctx.stroke();
    }
    ctx.fillStyle = INK_COLOR;
    ctx.font = 'bold 8.5px "Courier New", monospace';
    ctx.textAlign = 'left';
    ctx.fillText(row.part, tqX + 10, ry);

    ctx.textAlign = 'right';
    ctx.fillText(row.val, tqX + tqW - 10, ry);
  });

  // --- 7. AUXILIARY FIRING ORDER & HEAD TIGHTENING DIAGRAM BOX (Bottom Right) ---
  const auxX = 330, auxY = 360, auxW = 158, auxH = 114;
  ctx.fillStyle = 'rgba(243, 235, 215, 0.88)';
  ctx.fillRect(auxX, auxY, auxW, auxH);
  ctx.strokeStyle = INK_COLOR;
  ctx.lineWidth = 1.2;
  ctx.strokeRect(auxX, auxY, auxW, auxH);

  ctx.fillStyle = INK_COLOR;
  ctx.font = 'bold 8.5px "Arial Narrow", sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('FIRING ORDER: 1-5-4-8-6-3-7-2', auxX + auxW / 2, auxY + 14);

  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(auxX + 6, auxY + 18);
  ctx.lineTo(auxX + auxW - 6, auxY + 18);
  ctx.stroke();

  // Mini Top-View Schematic of V8 Cylinder Numbering & Distributor Rotation
  const sCx = auxX + 54, sCy = auxY + 62;
  // Front fan indicator
  ctx.font = 'bold 6.5px "Courier New", monospace';
  ctx.fillText('FRONT', sCx, auxY + 28);
  ctx.strokeRect(sCx - 28, auxY + 32, 22, 62); // Right bank (1-4)
  ctx.strokeRect(sCx + 6, auxY + 32, 22, 62);  // Left bank (5-8)

  for (let c = 0; c < 4; c++) {
    const cy = auxY + 41 + c * 14.5;
    // Right bank cylinders 1, 2, 3, 4
    ctx.beginPath();
    ctx.arc(sCx - 17, cy, 5.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText(String(c + 1), sCx - 17, cy + 2.5);

    // Left bank cylinders 5, 6, 7, 8
    ctx.beginPath();
    ctx.arc(sCx + 17, cy, 5.5, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillText(String(c + 5), sCx + 17, cy + 2.5);
  }

  // Mini Valve Clearance & Tune-up Stamp on right half of aux box
  const tuneX = auxX + 122;
  ctx.textAlign = 'center';
  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.fillText('VALVE LASH', tuneX, auxY + 34);
  ctx.font = '6.5px "Courier New", monospace';
  ctx.fillText('INT: .014"', tuneX, auxY + 44);
  ctx.fillText('EXH: .018"', tuneX, auxY + 53);

  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.fillText('PLUG GAP', tuneX, auxY + 69);
  ctx.font = '6.5px "Courier New", monospace';
  ctx.fillText('.029-.032"', tuneX, auxY + 79);

  ctx.font = 'bold 7px "Courier New", monospace';
  ctx.fillText('OIL CAP.', tuneX, auxY + 94);
  ctx.font = '6.5px "Courier New", monospace';
  ctx.fillText('5 QTS. SAE30', tuneX, auxY + 103);

  // --- 8. BOTTOM MARGIN: PAGE NUMBER & COPYRIGHT IMPRINT ---
  ctx.fillStyle = INK_COLOR;
  ctx.font = 'bold 7.5px "Courier New", monospace';
  ctx.textAlign = 'left';
  ctx.fillText('PAGE 42  •  FORM 7098-49', 24, 490);

  ctx.font = '7.2px "Courier New", monospace';
  ctx.textAlign = 'right';
  ctx.fillText('Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company', 488, 490);

  // Final subtle vintage print-wear overlay (slight ink softening & warm glaze)
  ctx.fillStyle = 'rgba(225, 208, 175, 0.08)';
  ctx.fillRect(0, 0, 512, 512);
}