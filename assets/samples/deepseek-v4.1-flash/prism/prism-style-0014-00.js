async function render(stage) {
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.width = '512px'; cv.style.height = '512px';
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  /* ---------- deterministic random ---------- */
  let _s = 20240607;
  const rnd = () => {
    _s |= 0; _s = _s + 0x6D2B79F5 | 0;
    let t = Math.imul(_s ^ _s >>> 15, 1 | _s);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };

  const INK = '#1a1812';
  const PAPER = '#fdfcf7';

  /* ---------- paper ---------- */
  ctx.fillStyle = PAPER; ctx.fillRect(0, 0, W, H);
  {
    const im = ctx.getImageData(0, 0, W, H), d = im.data;
    for (let i = 0; i < d.length; i += 4) {
      const n = (rnd() - 0.5) * 7;
      d[i] += n; d[i + 1] += n; d[i + 2] += n * 0.9;
    }
    ctx.putImageData(im, 0, 0);
  }

  /* ---------- drawing helpers ---------- */
  function smooth(pts) {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    if (pts.length < 3) { ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]); return; }
    for (let i = 1; i < pts.length - 1; i++) {
      const mx = (pts[i][0] + pts[i + 1][0]) * 0.5, my = (pts[i][1] + pts[i + 1][1]) * 0.5;
      ctx.quadraticCurveTo(pts[i][0], pts[i][1], mx, my);
    }
    ctx.lineTo(pts[pts.length - 1][0], pts[pts.length - 1][1]);
  }

  function pencil(x1, y1, x2, y2, o) {
    o = o || {};
    const amp = o.amp !== undefined ? o.amp : 1.0;
    const passes = o.passes !== undefined ? o.passes : 2;
    const alpha = o.alpha !== undefined ? o.alpha : 0.9;
    const lw = o.lw !== undefined ? o.lw : 1.05;
    const color = o.color || INK;
    const over = o.over !== undefined ? o.over : 2;
    const dx = x2 - x1, dy = y2 - y1;
    const len = Math.hypot(dx, dy) || 0.001;
    const ux = dx / len, uy = dy / len, nx = -uy, ny = ux;
    const ext = (rnd() - 0.5) * over * 2;
    const sx = x1 - ux * ext, sy = y1 - uy * ext;
    const ex = x2 + ux * ext, ey = y2 + uy * ext;
    const L = len + Math.abs(ext) * 2;
    const n = Math.max(2, Math.round(L / 15));
    const bow = (rnd() - 0.5) * amp * 1.5;
    ctx.strokeStyle = color; ctx.lineCap = 'round'; ctx.lineJoin = 'round';
    for (let p = 0; p < passes; p++) {
      const pts = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, ph = Math.sin(t * Math.PI);
        const j = (rnd() - 0.5) * amp * 2 * ph + bow * ph;
        pts.push([sx + (ex - sx) * t + nx * j, sy + (ey - sy) * t + ny * j]);
      }
      ctx.globalAlpha = p === 0 ? alpha : alpha * 0.45;
      ctx.lineWidth = p === 0 ? lw : lw * 0.8;
      smooth(pts); ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  function pRect(x, y, w, h, o) {
    pencil(x, y, x + w, y, o);
    pencil(x + w, y, x + w, y + h, o);
    pencil(x + w, y + h, x, y + h, o);
    pencil(x, y + h, x, y, o);
  }

  function hatchLines(region, o) {
    o = o || {};
    const angle = o.angle !== undefined ? o.angle : 0;
    const spacing = o.spacing !== undefined ? o.spacing : 6;
    const lw = o.lw !== undefined ? o.lw : 0.7;
    const alpha = o.alpha !== undefined ? o.alpha : 0.3;
    const jitter = o.jitter !== undefined ? o.jitter : 0.8;
    const bowAmt = o.bow !== undefined ? o.bow : 1.2;
    ctx.save();
    ctx.beginPath(); region(); ctx.clip();
    ctx.strokeStyle = o.color || INK;
    ctx.lineWidth = lw; ctx.globalAlpha = alpha; ctx.lineCap = 'round';
    const dx = Math.cos(angle), dy = Math.sin(angle);
    const nx = -dy, ny = dx;
    const R = 470, cx = 256, cy = 256;
    for (let t = -R; t <= R; t += spacing) {
      const px = cx + nx * t, py = cy + ny * t;
      const j1 = (rnd() - 0.5) * jitter, j2 = (rnd() - 0.5) * jitter;
      const b = (rnd() - 0.5) * bowAmt;
      ctx.beginPath();
      ctx.moveTo(px - dx * R + j1, py - dy * R + j1);
      ctx.quadraticCurveTo(px + nx * b, py + ny * b, px + dx * R + j2, py + dy * R + j2);
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function maskRect(x, y, w, h) {
    ctx.save(); ctx.fillStyle = PAPER; ctx.fillRect(x, y, w, h); ctx.restore();
  }

  /* ---------- geometry ---------- */
  const CX = 256;
  const APEX_Y = 96, EAVE_Y = 194;
  const EAVE_L = 92, EAVE_R = 420;
  const WALL_L = 118, WALL_R = 394;
  const WALL_T = 205, BASE_Y = 436, GROUND_Y = 438;
  const slopeY = x => x < CX ? 96 + (x - CX) * (-0.59756) : 96 + (x - CX) * 0.59756;

  /* =====================================================
     GROUND
  ===================================================== */
  hatchLines(() => ctx.rect(0, GROUND_Y, W, H - GROUND_Y),
    { angle: 0.12, spacing: 11, lw: 0.65, alpha: 0.10, bow: 2.2 });

  pencil(-8, GROUND_Y, 520, GROUND_Y, { amp: 1.5, lw: 1.2, over: 0, alpha: 0.85 });

  /* =====================================================
     PATH
  ===================================================== */
  const py0 = GROUND_Y, py1 = 512;
  const pathL = y => 228 - 46 * ((y - py0) / (py1 - py0));
  const pathR = y => 284 + 46 * ((y - py0) / (py1 - py0));
  maskRect(170, GROUND_Y - 1, 180, 80);
  {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(228, py0); ctx.lineTo(284, py0);
    ctx.lineTo(pathR(512), 512); ctx.lineTo(pathL(512), 512);
    ctx.closePath();
    ctx.fillStyle = PAPER; ctx.fill();
    ctx.restore();
  }
  pencil(228, py0, pathL(512), 512, { lw: 1.0, amp: 1.2, over: 0 });
  pencil(284, py0, pathR(512), 512, { lw: 1.0, amp: 1.2, over: 0 });

  const arcs = [0.14, 0.33, 0.55, 0.79, 1.0];
  for (let i = 0; i < arcs.length; i++) {
    const t = arcs[i];
    const y = py0 + t * (512 - py0);
    const l = pathL(y), r = pathR(y);
    ctx.save();
    ctx.strokeStyle = INK; ctx.globalAlpha = 0.45; ctx.lineWidth = 0.75; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(l, y);
    ctx.quadraticCurveTo((l + r) / 2, y + 4 + t * 3, r, y + (rnd() - 0.5) * 2);
    ctx.stroke();
    ctx.restore();
    if (i < arcs.length - 1) {
      const t2 = (t + arcs[i + 1]) * 0.5;
      const y2 = py0 + t2 * (512 - py0);
      const l2 = pathL(y2), r2 = pathR(y2);
      const jx = l2 + (r2 - l2) * (0.3 + rnd() * 0.4);
      pencil(jx, y, jx + (rnd() - 0.5) * 6, y2, { lw: 0.6, alpha: 0.35, amp: 0.8, passes: 1, over: 0 });
    }
  }

  /* =====================================================
     HEDGES / SHRUBS (behind house base)
  ===================================================== */
  function bush(x0, x1, topY, baseY, n) {
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n, ph = Math.sin(t * Math.PI);
      pts.push([x0 + (x1 - x0) * t, topY + (1 - ph) * 13 + (rnd() - 0.5) * 5]);
    }
    const pathFn = () => {
      ctx.beginPath();
      ctx.moveTo(x0, baseY);
      ctx.lineTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) {
        const a = pts[i - 1], b = pts[i];
        ctx.quadraticCurveTo((a[0] + b[0]) / 2, (a[1] + b[1]) / 2 - 9, b[0], b[1]);
      }
      ctx.lineTo(x1, baseY);
      ctx.closePath();
    };
    // shadow
    ctx.save();
    ctx.beginPath();
    ctx.ellipse((x0 + x1) / 2, baseY + 1, (x1 - x0) / 2 + 4, 6, 0, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(0,0,0,0.09)'; ctx.fill();
    ctx.restore();

    ctx.save(); pathFn(); ctx.fillStyle = PAPER; ctx.fill(); ctx.restore();
    hatchLines(pathFn, { angle: -Math.PI / 3, spacing: 5, lw: 0.65, alpha: 0.26, jitter: 1.4 });
    hatchLines(pathFn, { angle: Math.PI / 3, spacing: 9, lw: 0.55, alpha: 0.13, jitter: 1.4 });
    ctx.save(); pathFn(); ctx.strokeStyle = INK; ctx.lineWidth = 1.05; ctx.globalAlpha = 0.9; ctx.stroke(); ctx.restore();

    // leaf ticks
    for (let i = 0; i < (x1 - x0) / 5; i++) {
      const px = x0 + rnd() * (x1 - x0);
      const py = topY + 16 + rnd() * (baseY - topY - 18);
      ctx.save();
      ctx.strokeStyle = INK; ctx.globalAlpha = 0.20; ctx.lineWidth = 0.7; ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(px, py); ctx.lineTo(px + (rnd() - 0.5) * 6, py - 3 - rnd() * 4);
      ctx.stroke(); ctx.restore();
    }
  }

  bush(10, 112, 396, GROUND_Y, 5);
  bush(400, 502, 394, GROUND_Y, 5);
  bush(96, 130, 404, GROUND_Y, 2);
  bush(382, 416, 402, GROUND_Y, 2);

  /* =====================================================
     HOUSE BODY
  ===================================================== */
  // wall fill
  maskRect(WALL_L, WALL_T, WALL_R - WALL_L, BASE_Y - WALL_T);

  // clapboard siding
  for (let y = WALL_T + 6; y < BASE_Y - 2; y += 9) {
    pencil(WALL_L + 1, y, WALL_R - 1, y, { lw: 0.6, alpha: 0.16, amp: 0.55, passes: 1, over: 0 });
  }

  // corner boards
  pencil(WALL_L + 7, WALL_T, WALL_L + 7, BASE_Y - 2, { lw: 0.8, alpha: 0.55, amp: 0.5 });
  pencil(WALL_R - 7, WALL_T, WALL_R - 7, BASE_Y - 2, { lw: 0.8, alpha: 0.55, amp: 0.5 });

  // eave shadow
  hatchLines(() => ctx.rect(WALL_L, WALL_T, WALL_R - WALL_L, 12),
    { angle: -Math.PI / 3, spacing: 4, lw: 0.6, alpha: 0.20, jitter: 0.7 });

  // main outline of the walls
  pencil(WALL_L, WALL_T, WALL_L, BASE_Y, { lw: 1.35, amp: 0.7 });
  pencil(WALL_R, WALL_T, WALL_R, BASE_Y, { lw: 1.35, amp: 0.7 });

  /* ---------- string course between floors ---------- */
  pencil(WALL_L - 4, 296, WALL_R + 4, 296, { lw: 1.15, amp: 0.6 });
  pencil(WALL_L - 4, 303, WALL_R + 4, 303, { lw: 0.9, alpha: 0.7, amp: 0.6 });
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.05)';
  ctx.fillRect(WALL_L - 4, 297, WALL_R - WALL_L + 8, 6);
  ctx.restore();

  /* ---------- plinth ---------- */
  pencil(112, 416, 400, 416, { lw: 1.15, amp: 0.6 });
  pencil(112, 416, 112, BASE_Y, { lw: 1.0, amp: 0.5 });
  pencil(400, 416, 400, BASE_Y, { lw: 1.0, amp: 0.5 });
  hatchLines(() => ctx.rect(112, 416, 288, BASE_Y - 416),
    { angle: Math.PI / 3, spacing: 7, lw: 0.6, alpha: 0.16 });
  for (let x = 128; x < 396; x += 26) {
    pencil(x, 417, x, BASE_Y - 1, { lw: 0.6, alpha: 0.30, amp: 0.5, passes: 1, over: 0 });
  }

  /* =====================================================
     ROOF
  ===================================================== */
  const roofPath = () => {
    ctx.beginPath();
    ctx.moveTo(EAVE_L, EAVE_Y);
    ctx.lineTo(CX, APEX_Y);
    ctx.lineTo(EAVE_R, EAVE_Y);
    ctx.closePath();
  };
  ctx.save(); roofPath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.restore();

  // shingle courses
  hatchLines(roofPath, { angle: 0, spacing: 8, lw: 0.65, alpha: 0.32, jitter: 0.9, bow: 1.2 });
  // shading on right slope
  hatchLines(() => {
    ctx.beginPath();
    ctx.moveTo(CX, APEX_Y); ctx.lineTo(EAVE_R, EAVE_Y); ctx.lineTo(340, EAVE_Y);
    ctx.closePath();
  }, { angle: Math.PI / 3, spacing: 5, lw: 0.6, alpha: 0.16, jitter: 0.9 });

  pencil(EAVE_L, EAVE_Y, CX, APEX_Y, { lw: 1.45, amp: 0.8 });
  pencil(CX, APEX_Y, EAVE_R, EAVE_Y, { lw: 1.45, amp: 0.8 });

  // barge boards
  pencil(EAVE_L + 3.3, EAVE_Y + 5.6, CX + 3.3, APEX_Y + 5.6, { lw: 0.8, alpha: 0.55, amp: 0.6 });
  pencil(CX - 3.3, APEX_Y + 5.6, EAVE_R - 3.3, EAVE_Y + 5.6, { lw: 0.8, alpha: 0.55, amp: 0.6 });

  // finial
  pencil(CX, APEX_Y, CX, APEX_Y - 13, { lw: 1.1, amp: 0.4, over: 0 });
  ctx.save();
  ctx.beginPath(); ctx.arc(CX, APEX_Y - 16, 3.2, 0, Math.PI * 2);
  ctx.fillStyle = PAPER; ctx.fill();
  ctx.strokeStyle = INK; ctx.lineWidth = 1.0; ctx.stroke();
  ctx.restore();

  /* ---------- fascia ---------- */
  maskRect(84, EAVE_Y, 344, 12);
  pRect(85, EAVE_Y, 342, 11, { lw: 1.15, amp: 0.6 });

  /* =====================================================
     CHIMNEY
  ===================================================== */
  {
    const cl = 318, cr = 350, ctop = 74;
    const bl = slopeY(cl), br = slopeY(cr);
    const chPath = () => {
      ctx.beginPath();
      ctx.moveTo(cl, ctop); ctx.lineTo(cr, ctop);
      ctx.lineTo(cr, br); ctx.lineTo(cl, bl);
      ctx.closePath();
    };
    ctx.save(); chPath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.restore();
    hatchLines(chPath, { angle: 0, spacing: 7, lw: 0.7, alpha: 0.30, jitter: 0.6 });
    // brick joints
    let row = 0;
    for (let y = ctop + 8; y < br; y += 7) {
      const off = (row % 2) * 8;
      for (let x = cl + 4 + off; x < cr - 2; x += 16) {
        pencil(x, y - 7, x, y, { lw: 0.55, alpha: 0.35, amp: 0.4, passes: 1, over: 0 });
      }
      row++;
    }
    pencil(cl, ctop, cl, bl, { lw: 1.2, amp: 0.5 });
    pencil(cr, ctop, cr, br, { lw: 1.2, amp: 0.5 });
    pencil(cl, ctop, cr, ctop, { lw: 1.2, amp: 0.3, over: 0 });
    // cap
    maskRect(310, 66, 48, 12);
    pRect(311, 67, 47, 9, { lw: 1.15, amp: 0.4 });
    pencil(316, 64, 353, 64, { lw: 1.0, amp: 0.4, over: 0 });
  }

  /* =====================================================
     WINDOWS
  ===================================================== */
  function windowUnit(x, y, w, h, cols, rows) {
    maskRect(x - 9, y - 15, w + 18, h + 26);

    // glass
    ctx.save();
    ctx.fillStyle = 'rgba(28,26,20,0.085)';
    ctx.fillRect(x, y, w, h);
    ctx.restore();

    // reflections
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = INK; ctx.globalAlpha = 0.12; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    for (let i = -1; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(x + i * 26 - 12, y + h);
      ctx.lineTo(x + i * 26 + 30, y);
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // frames
    pRect(x, y, w, h, { lw: 1.2, amp: 0.6 });
    const ix = 4, iy = 4, iw = w - 8, ih = h - 8;
    pRect(x + ix, y + iy, iw, ih, { lw: 0.85, alpha: 0.75, amp: 0.45 });

    for (let c = 1; c < cols; c++) {
      const gx = x + ix + iw * c / cols;
      pencil(gx, y + iy, gx, y + iy + ih, { lw: 0.8, alpha: 0.7, amp: 0.35, passes: 1, over: 0 });
    }
    for (let r = 1; r < rows; r++) {
      const gy = y + iy + ih * r / rows;
      pencil(x + ix, gy, x + ix + iw, gy, { lw: 0.8, alpha: 0.7, amp: 0.35, passes: 1, over: 0 });
    }

    // lintel
    pRect(x - 7, y - 12, w + 14, 6, { lw: 1.05, amp: 0.45 });
    // sill
    pRect(x - 6, y + h + 1, w + 12, 5, { lw: 1.05, amp: 0.45 });
    // sill shadow
    ctx.save();
    ctx.fillStyle = 'rgba(0,0,0,0.10)';
    ctx.fillRect(x - 4, y + h + 6, w + 8, 3);
    ctx.restore();
  }

  // upper floor
  windowUnit(148, 218, 48, 62, 2, 3);
  windowUnit(232, 218, 48, 62, 2, 3);
  windowUnit(316, 218, 48, 62, 2, 3);

  // ground floor
  windowUnit(146, 344, 52, 62, 2, 3);
  windowUnit(314, 344, 52, 62, 2, 3);

  /* =====================================================
     DOOR
  ===================================================== */
  maskRect(218, 324, 76, 114);
  // frame
  pRect(224, 330, 64, 106, { lw: 1.3, amp: 0.5 });
  // leaf
  ctx.save();
  ctx.fillStyle = 'rgba(28,26,20,0.06)';
  ctx.fillRect(231, 337, 50, 99);
  ctx.restore();
  pRect(231, 337, 50, 99, { lw: 0.95, alpha: 0.85, amp: 0.45 });

  // panels 2x3
  const pcols = [[236, 253], [259, 276]];
  const prows = [[343, 367], [372, 396], [401, 428]];
  for (let c = 0; c < 2; c++) {
    for (let r = 0; r < 3; r++) {
      const px = pcols[c][0], pw = pcols[c][1] - pcols[c][0];
      const py = prows[r][0], ph = prows[r][1] - prows[r][0];
      pRect(px, py, pw, ph, { lw: 0.8, alpha: 0.7, amp: 0.35 });
      pRect(px + 2.5, py + 2.5, pw - 5, ph - 5, { lw: 0.6, alpha: 0.45, amp: 0.3, passes: 1 });
    }
  }
  // knob
  ctx.save();
  ctx.beginPath(); ctx.arc(274, 388, 2.3, 0, Math.PI * 2);
  ctx.fillStyle = INK; ctx.globalAlpha = 0.8; ctx.fill();
  ctx.restore();

  /* =====================================================
     PORCH
  ===================================================== */
  // gable
  const porchPath = () => {
    ctx.beginPath();
    ctx.moveTo(202, 320); ctx.lineTo(256, 289); ctx.lineTo(310, 320);
    ctx.closePath();
  };
  ctx.save(); porchPath(); ctx.fillStyle = PAPER; ctx.fill(); ctx.restore();
  hatchLines(porchPath, { angle: 0, spacing: 6, lw: 0.6, alpha: 0.25, jitter: 0.7 });
  pencil(202, 320, 256, 289, { lw: 1.3, amp: 0.5 });
  pencil(256, 289, 310, 320, { lw: 1.3, amp: 0.5 });

  // entablature
  maskRect(200, 318, 112, 14);
  pRect(202, 320, 108, 10, { lw: 1.1, amp: 0.45 });

  // posts
  for (const px of [206, 298]) {
    maskRect(px - 3, 330, 14, 100);
    pRect(px, 330, 8, 98, { lw: 1.05, amp: 0.4 });
    pencil(px + 4, 332, px + 4, 426, { lw: 0.55, alpha: 0.4, amp: 0.4, passes: 1, over: 0 });
    pRect(px - 2, 332, 12, 5, { lw: 0.9, amp: 0.35 });
    pRect(px - 2, 420, 12, 5, { lw: 0.9, amp: 0.35 });
  }

  // porch floor / steps
  maskRect(190, 424, 132, 22);
  pencil(200, 428, 312, 428, { lw: 1.2, amp: 0.5, over: 0 });
  pencil(196, 428, 196, 438, { lw: 0.9, alpha: 0.7, amp: 0.4, over: 0 });
  pencil(316, 428, 316, 438, { lw: 0.9, alpha: 0.7, amp: 0.4, over: 0 });
  pencil(196, 438, 316, 438, { lw: 1.15, amp: 0.6, over: 0 });
  pencil(190, 446, 322, 446, { lw: 1.1, amp: 0.7, over: 0 });
  pencil(196, 438, 190, 446, { lw: 0.9, alpha: 0.75, amp: 0.4, over: 0 });
  pencil(316, 438, 322, 446, { lw: 0.9, alpha: 0.75, amp: 0.4, over: 0 });
  ctx.save();
  ctx.fillStyle = 'rgba(0,0,0,0.07)';
  ctx.fillRect(190, 447, 132, 4);
  ctx.restore();

  /* =====================================================
     FOREGROUND GRASS
  ===================================================== */
  for (let i = 0; i < 120; i++) {
    const gx = rnd() * W;
    const gy = GROUND_Y + 2 + rnd() * 70;
    if (gx > pathL(gy) - 6 && gx < pathR(gy) + 6) continue;
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.globalAlpha = 0.12 + rnd() * 0.16;
    ctx.lineWidth = 0.7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.quadraticCurveTo(gx + (rnd() - 0.5) * 4, gy - 4, gx + (rnd() - 0.5) * 7, gy - 3 - rnd() * 5);
    ctx.stroke();
    ctx.restore();
  }

  // scattered ground ticks
  for (let i = 0; i < 70; i++) {
    const gx = rnd() * W;
    const gy = GROUND_Y + 4 + rnd() * 70;
    if (gx > pathL(gy) - 10 && gx < pathR(gy) + 10) continue;
    ctx.save();
    ctx.strokeStyle = INK;
    ctx.globalAlpha = 0.09 + rnd() * 0.08;
    ctx.lineWidth = 0.7; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(gx, gy); ctx.lineTo(gx + 3 + rnd() * 6, gy + 0.5);
    ctx.stroke();
    ctx.restore();
  }

  /* =====================================================
     FINAL SOFT VIGNETTE
  ===================================================== */
  const vg = ctx.createRadialGradient(256, 250, 190, 256, 256, 400);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(40,38,32,0.07)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}