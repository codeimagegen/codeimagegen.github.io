async function render(stage) {
  const W = 512, H = 512, S = 2;
  const cvs = document.createElement('canvas');
  cvs.width = W * S;
  cvs.height = H * S;
  cvs.style.cssText = 'width:512px;height:512px;display:block;';
  stage.appendChild(cvs);
  const ctx = cvs.getContext('2d');
  ctx.setTransform(S, 0, 0, S, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  // ---------- deterministic RNG ----------
  let _s = 0x1a2b3c4d;
  const rnd = () => {
    _s = (_s + 0x6D2B79F5) | 0;
    let t = Math.imul(_s ^ (_s >>> 15), 1 | _s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rr = (a, b) => a + rnd() * (b - a);
  const mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
  const rgb = c => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;
  const rgba = (c, a) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

  const HZ = 246;
  const sunX = 366, sunY = 222;

  // ================= SKY =================
  let g = ctx.createLinearGradient(0, 0, 0, HZ + 22);
  g.addColorStop(0.00, rgb([72, 94, 120]));
  g.addColorStop(0.28, rgb([122, 145, 166]));
  g.addColorStop(0.55, rgb([174, 180, 174]));
  g.addColorStop(0.78, rgb([220, 201, 168]));
  g.addColorStop(1.00, rgb([244, 222, 180]));
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, HZ + 22);

  // sun glow
  g = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 200);
  g.addColorStop(0.00, 'rgba(255,242,206,0.90)');
  g.addColorStop(0.12, 'rgba(255,230,176,0.55)');
  g.addColorStop(0.42, 'rgba(250,212,152,0.16)');
  g.addColorStop(1.00, 'rgba(250,212,152,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, HZ + 22);

  // soft streaky clouds
  for (let i = 0; i < 30; i++) {
    const cx = rr(-70, W + 70);
    const cy = rr(8, 214);
    const rx = rr(45, 175);
    const ry = rx * rr(0.07, 0.24);
    const warm = Math.min(1, cy / 210);
    const c1 = mix([172, 184, 198], [255, 237, 204], warm * 0.95);
    const alpha = rr(0.05, 0.20) * Math.max(0.05, 1 - cy / 300);
    const cg = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
    cg.addColorStop(0, rgba(c1, alpha));
    cg.addColorStop(0.55, rgba(c1, alpha * 0.45));
    cg.addColorStop(1, rgba(c1, 0));
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ry / rx); ctx.translate(-cx, -cy);
    ctx.fillStyle = cg;
    ctx.beginPath(); ctx.arc(cx, cy, rx, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // distant birds
  ctx.strokeStyle = 'rgba(56,58,64,0.5)';
  ctx.lineWidth = 0.9;
  for (let i = 0; i < 7; i++) {
    const bx = rr(50, 430), by = rr(48, 150), s = rr(2.0, 4.2);
    ctx.beginPath();
    ctx.moveTo(bx - s, by);
    ctx.quadraticCurveTo(bx - s * 0.4, by - s * 0.75, bx, by - s * 0.12);
    ctx.quadraticCurveTo(bx + s * 0.4, by - s * 0.75, bx + s, by);
    ctx.stroke();
  }

  // ================= HILLS / TREELINE =================
  function ridge(baseY, amp, color, alpha, minW, maxW) {
    ctx.beginPath();
    ctx.moveTo(-30, baseY + 50);
    ctx.lineTo(-30, baseY);
    let x = -30;
    while (x < W + 30) {
      const nx = x + rr(minW, maxW);
      const y = baseY - rr(0, amp);
      ctx.quadraticCurveTo((x + nx) * 0.5, y - rr(0, amp * 0.7), nx, baseY - rr(0, amp * 0.55));
      x = nx;
    }
    ctx.lineTo(W + 30, baseY + 50);
    ctx.closePath();
    ctx.fillStyle = rgba(color, alpha);
    ctx.fill();
  }
  ridge(HZ - 5, 27, [138, 140, 148], 0.72, 55, 125);
  ridge(HZ + 1, 14, [104, 100, 88], 0.88, 28, 78);

  // treeline silhouette
  const treeBase = HZ + 4;
  ctx.fillStyle = rgba([66, 64, 50], 0.94);
  ctx.beginPath();
  for (let x = -8; x < W + 8; x += rr(2.5, 7.5)) {
    const big = rnd() < 0.10;
    const r = big ? rr(5, 9.5) : rr(1.4, 4.4);
    const by = treeBase - (big ? 6 : 0);
    ctx.moveTo(x + r, by);
    ctx.arc(x, by, r, 0, Math.PI * 2);
  }
  ctx.fill();
  ctx.fillRect(-8, treeBase - 1, W + 16, 10);

  // ================= FIELD GROUND =================
  g = ctx.createLinearGradient(0, HZ + 2, 0, H);
  g.addColorStop(0.00, rgb([198, 178, 140]));
  g.addColorStop(0.10, rgb([180, 154, 108]));
  g.addColorStop(0.38, rgb([152, 122, 74]));
  g.addColorStop(0.72, rgb([118, 90, 50]));
  g.addColorStop(1.00, rgb([84, 62, 34]));
  ctx.fillStyle = g;
  ctx.fillRect(0, HZ + 2, W, H - HZ);

  // ground tonal patches
  for (let i = 0; i < 80; i++) {
    const y = rr(HZ + 4, H + 10);
    const d = (y - HZ) / (H - HZ);
    const x = rr(-30, W + 30);
    const rx = rr(18, 105) * (0.25 + d);
    const ry = rr(3, 15) * (0.25 + d);
    const dark = rnd() < 0.58;
    const c = dark ? [64, 44, 20] : [220, 196, 152];
    ctx.fillStyle = rgba(c, rr(0.03, 0.10));
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ================= STALK DRAWING =================
  function drawStalk(x, y0, h, lean, stem, head, lw, detail) {
    const tipX = x + lean;
    const tipY = y0 - h;
    const cx = x + lean * 0.28;
    const cy = y0 - h * 0.52;

    ctx.beginPath();
    ctx.moveTo(x, y0);
    ctx.quadraticCurveTo(cx, cy, tipX, tipY);
    ctx.strokeStyle = stem;
    ctx.lineWidth = lw;
    ctx.stroke();

    if (!detail) {
      const mt = 0.28, t = 0.72;
      const px = mt * mt * x + 2 * mt * t * cx + t * t * tipX;
      const py = mt * mt * y0 + 2 * mt * t * cy + t * t * tipY;
      ctx.beginPath();
      ctx.moveTo(px, py);
      ctx.lineTo(tipX, tipY);
      ctx.strokeStyle = head;
      ctx.lineWidth = lw * 2.4;
      ctx.stroke();
      return;
    }

    const pts = [];
    const N = 9;
    const t0 = 0.64;
    const wmax = Math.max(1.1, h * 0.040);
    for (let i = 0; i <= N; i++) {
      const s = i / N;
      const t = t0 + (1 - t0) * s;
      const mt = 1 - t;
      const px = mt * mt * x + 2 * mt * t * cx + t * t * tipX;
      const py = mt * mt * y0 + 2 * mt * t * cy + t * t * tipY;
      const dx = 2 * mt * (cx - x) + 2 * t * (tipX - cx);
      const dy = 2 * mt * (cy - y0) + 2 * t * (tipY - cy);
      const L = Math.hypot(dx, dy) || 1;
      const nx = -dy / L, ny = dx / L;
      const hw = s < 0.34
        ? wmax * Math.pow(s / 0.34, 0.5)
        : wmax * Math.pow((1 - s) / 0.66, 0.85);
      pts.push([px, py, nx, ny, hw]);
    }

    ctx.beginPath();
    ctx.moveTo(pts[0][0] + pts[0][2] * pts[0][4], pts[0][1] + pts[0][3] * pts[0][4]);
    for (let i = 1; i < pts.length; i++)
      ctx.lineTo(pts[i][0] + pts[i][2] * pts[i][4], pts[i][1] + pts[i][3] * pts[i][4]);
    for (let i = pts.length - 1; i >= 0; i--)
      ctx.lineTo(pts[i][0] - pts[i][2] * pts[i][4], pts[i][1] - pts[i][3] * pts[i][4]);
    ctx.closePath();
    ctx.fillStyle = head;
    ctx.fill();

    if (h > 22) {
      ctx.strokeStyle = 'rgba(88,60,24,0.26)';
      ctx.lineWidth = 0.5;
      ctx.beginPath();
      for (let i = 1; i < pts.length - 1; i++) {
        const p = pts[i];
        ctx.moveTo(p[0] + p[2] * p[4], p[1] + p[3] * p[4]);
        ctx.lineTo(p[0] - p[2] * p[4], p[1] - p[3] * p[4]);
      }
      ctx.stroke();
    }

    if (h > 32 && rnd() < 0.45) {
      ctx.beginPath();
      ctx.moveTo(pts[0][0] + pts[0][2] * pts[0][4], pts[0][1] + pts[0][3] * pts[0][4]);
      for (let i = 1; i < pts.length; i++)
        ctx.lineTo(pts[i][0] + pts[i][2] * pts[i][4], pts[i][1] + pts[i][3] * pts[i][4]);
      ctx.strokeStyle = 'rgba(255,231,186,0.55)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
    }

    if (h > 30) {
      const ang = Math.atan2(tipY - cy, tipX - cx);
      ctx.strokeStyle = 'rgba(242,216,170,0.42)';
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      const nA = 5;
      for (let i = 0; i < nA; i++) {
        const a = ang + (i - (nA - 1) / 2) * 0.17 + rr(-0.04, 0.04);
        const L = h * rr(0.09, 0.17);
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(tipX + Math.cos(a) * L, tipY + Math.sin(a) * L);
      }
      ctx.stroke();
    }
  }

  // ================= WHEAT ROWS =================
  const NROWS = 54;
  const cFar = [208, 191, 161];
  const cNear = [146, 104, 52];
  let hazeDone = false;

  for (let k = 0; k < NROWS; k++) {
    const u = k / (NROWS - 1);
    const y = HZ + 2 + (H - HZ - 2) * Math.pow(u, 1.9);
    const depth = (y - HZ) / (H - HZ);

    if (!hazeDone && depth > 0.30) {
      hazeDone = true;
      const hg = ctx.createLinearGradient(0, HZ - 6, 0, HZ + 70);
      hg.addColorStop(0.00, 'rgba(228,213,184,0.80)');
      hg.addColorStop(0.35, 'rgba(224,208,178,0.38)');
      hg.addColorStop(1.00, 'rgba(222,205,175,0)');
      ctx.fillStyle = hg;
      ctx.fillRect(0, HZ - 6, W, 78);
    }

    const hBase = 2.5 + depth * 88;
    const spacing = Math.max(0.95, 0.9 + depth * 6.0);
    let count = Math.ceil((W + 12) / spacing);
    if (count > 270) count = 270;

    for (let i = 0; i < count; i++) {
      const x = -6 + (i + rnd()) * ((W + 12) / count);
      const y0 = y + rr(-1.2, 1.2) * (0.4 + depth * 2.2);
      const h = hBase * rr(0.70, 1.30);
      if (h < 1.2) continue;
      const lean = rr(-0.20, 0.20) * h + h * 0.04;
      const lw = Math.max(0.34, h * 0.0135);
      const detail = h > 15;

      let col = mix(cFar, cNear, Math.pow(depth, 0.68));
      const v = rr(-1, 1);
      col = v > 0 ? mix(col, [234, 214, 172], v * 0.5) : mix(col, [92, 62, 30], -v * 0.45);
      if (rnd() < 0.05) col = mix(col, [226, 216, 198], 0.55);

      const head = mix(col, [238, 214, 160], 0.32);
      drawStalk(x, y0, h, lean, rgb(col), rgb(head), lw, detail);
    }
  }

  // extra haze band right at the horizon
  const hz2 = ctx.createLinearGradient(0, HZ - 10, 0, HZ + 26);
  hz2.addColorStop(0, 'rgba(232,219,192,0.55)');
  hz2.addColorStop(1, 'rgba(230,216,188,0)');
  ctx.fillStyle = hz2;
  ctx.fillRect(0, HZ - 10, W, 36);

  // ================= OUT-OF-FOCUS FOREGROUND =================
  const canFilter = (typeof ctx.filter === 'string');
  if (canFilter) ctx.filter = 'blur(3px)';
  for (let i = 0; i < 12; i++) {
    const left = i < 6;
    const x = left ? rr(-30, 105) : rr(W - 105, W + 30);
    const h = rr(150, 235);
    const y0 = H + rr(0, 30);
    const lean = rr(-0.14, 0.14) * h;
    const col = mix([96, 66, 32], [168, 128, 70], rnd());
    const head = mix(col, [226, 198, 150], 0.35);
    drawStalk(x, y0, h, lean, rgb(col), rgb(head), rr(2.0, 3.4), true);
  }
  if (canFilter) ctx.filter = 'none';

  // ================= LIGHT / ATMOSPHERE =================
  ctx.globalCompositeOperation = 'lighter';
  const bloom = ctx.createRadialGradient(sunX, sunY + 60, 0, sunX, sunY + 60, 330);
  bloom.addColorStop(0.00, 'rgba(255,224,164,0.16)');
  bloom.addColorStop(0.45, 'rgba(255,208,140,0.06)');
  bloom.addColorStop(1.00, 'rgba(255,200,130,0)');
  ctx.fillStyle = bloom;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  // vignette
  const vg = ctx.createRadialGradient(W * 0.46, H * 0.40, H * 0.16, W * 0.5, H * 0.52, H * 0.86);
  vg.addColorStop(0.00, 'rgba(0,0,0,0)');
  vg.addColorStop(0.58, 'rgba(26,17,6,0.10)');
  vg.addColorStop(1.00, 'rgba(20,12,4,0.44)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  // ================= GRAIN =================
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  const img = ctx.getImageData(0, 0, W * S, H * S);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 15;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}