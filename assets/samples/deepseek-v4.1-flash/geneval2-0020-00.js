async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const canvas = document.createElement('canvas');
  canvas.width = Math.round(W * dpr);
  canvas.height = Math.round(H * dpr);
  canvas.style.cssText = `width:${W}px;height:${H}px;display:block`;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  /* ---------------- background ---------------- */
  const bg = ctx.createLinearGradient(0, 0, W * 0.45, H);
  bg.addColorStop(0, '#f1f6fb');
  bg.addColorStop(0.45, '#dde7f2');
  bg.addColorStop(1, '#bccde1');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(W * 0.24, H * 0.10, 8, W * 0.24, H * 0.10, W * 0.85);
  glow.addColorStop(0, 'rgba(255,255,255,0.90)');
  glow.addColorStop(0.45, 'rgba(255,255,255,0.24)');
  glow.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  const floor = ctx.createLinearGradient(0, H * 0.68, 0, H);
  floor.addColorStop(0, 'rgba(90,112,148,0)');
  floor.addColorStop(1, 'rgba(80,102,140,0.30)');
  ctx.fillStyle = floor;
  ctx.fillRect(0, H * 0.68, W, H * 0.32);

  /* ---------------- seven blue umbrellas ---------------- */
  const list = [
    { cx: 130, cy: 202, R: 48, hue: 214, sat: 74 },
    { cx: 256, cy: 176, R: 56, hue: 207, sat: 82 },
    { cx: 382, cy: 202, R: 48, hue: 221, sat: 68 },
    { cx: 194, cy: 288, R: 62, hue: 212, sat: 78 },
    { cx: 320, cy: 288, R: 62, hue: 203, sat: 84 },
    { cx: 148, cy: 374, R: 72, hue: 216, sat: 74 },
    { cx: 364, cy: 374, R: 72, hue: 209, sat: 80 }
  ].sort((a, b) => a.cy - b.cy);

  for (const u of list) drawUmbrella(ctx, u);

  /* ---------------- vignette ---------------- */
  const vg = ctx.createRadialGradient(W * 0.5, H * 0.45, W * 0.35, W * 0.5, H * 0.5, W * 0.80);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(18,32,58,0.24)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);

  /* ================= helpers ================= */
  function convexHull(points) {
    const seen = new Set();
    const p = [];
    for (const q of points) {
      const k = Math.round(q[0] * 100) + ':' + Math.round(q[1] * 100);
      if (seen.has(k)) continue;
      seen.add(k);
      p.push(q);
    }
    p.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    const cross = (o, a, b) =>
      (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
    const lower = [];
    for (const q of p) {
      while (lower.length >= 2 && cross(lower[lower.length - 2], lower[lower.length - 1], q) <= 0) lower.pop();
      lower.push(q);
    }
    const upper = [];
    for (let i = p.length - 1; i >= 0; i--) {
      const q = p[i];
      while (upper.length >= 2 && cross(upper[upper.length - 2], upper[upper.length - 1], q) <= 0) upper.pop();
      upper.push(q);
    }
    lower.pop();
    upper.pop();
    return lower.concat(upper);
  }

  function drawUmbrella(ctx, o) {
    const cx = o.cx, cy = o.cy, R = o.R, hue = o.hue, sat = o.sat;

    const ELEV = 20 * Math.PI / 180;
    const sE = Math.sin(ELEV), cE = Math.cos(ELEV);
    const K = 0.86;              // dome height factor
    const NRIB = 8;

    const L = (() => {
      const v = [-0.55, -0.42, 0.72];
      const m = Math.hypot(v[0], v[1], v[2]);
      return [v[0] / m, v[1] / m, v[2] / m];
    })();

    const hsl = (h, s, l, a) => `hsla(${h},${s}%,${l}%,${a === undefined ? 1 : a})`;

    // orthographic projection of the canopy surface
    const proj = (phi, th) => {
      const sp = Math.sin(phi), cp = Math.cos(phi);
      return [
        cx + R * sp * Math.cos(th),
        cy - (R * sp * Math.sin(th) * sE + K * R * cp * cE)
      ];
    };
    const nrm = (phi, th) => {
      const v = [Math.sin(phi) * Math.cos(th), Math.sin(phi) * Math.sin(th), Math.cos(phi) / K];
      const m = Math.hypot(v[0], v[1], v[2]);
      return [v[0] / m, v[1] / m, v[2] / m];
    };

    /* --- soft ambient shadow behind --- */
    ctx.save();
    ctx.translate(cx + R * 0.14, cy + R * 0.18);
    ctx.scale(1, 0.45);
    const sh = ctx.createRadialGradient(0, 0, R * 0.10, 0, 0, R * 1.20);
    sh.addColorStop(0, 'rgba(22,38,66,0.34)');
    sh.addColorStop(0.60, 'rgba(22,38,66,0.14)');
    sh.addColorStop(1, 'rgba(22,38,66,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, R * 1.20, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const apexY = cy - K * R * cE;
    const shaftW = Math.max(1.5, R * 0.05);
    const shaftTop = apexY - R * 0.13;
    const shaftBot = cy + R * 1.02;

    /* --- shaft --- */
    const sg = ctx.createLinearGradient(cx - shaftW, 0, cx + shaftW, 0);
    sg.addColorStop(0.00, '#5d6675');
    sg.addColorStop(0.35, '#e8edf3');
    sg.addColorStop(0.65, '#96a1b1');
    sg.addColorStop(1.00, '#4d5664');
    ctx.strokeStyle = sg;
    ctx.lineWidth = shaftW;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, shaftTop);
    ctx.lineTo(cx, shaftBot);
    ctx.stroke();

    /* --- J handle --- */
    const hr = Math.max(8, R * 0.27);
    const hy = shaftBot + hr * 0.05;
    const hg = ctx.createLinearGradient(cx - hr * 2.0, 0, cx, 0);
    hg.addColorStop(0.00, '#2b1f16');
    hg.addColorStop(0.45, '#7a5a3c');
    hg.addColorStop(0.72, '#ac825a');
    hg.addColorStop(1.00, '#493425');
    ctx.strokeStyle = hg;
    ctx.lineWidth = shaftW * 1.7;
    ctx.beginPath();
    ctx.moveTo(cx, shaftBot - R * 0.06);
    ctx.lineTo(cx, hy);
    ctx.arc(cx - hr, hy, hr, 0, Math.PI * 1.18, false);
    ctx.stroke();

    /* --- silhouette (convex hull of projected dome) --- */
    const pts = [];
    const PH = 14, TH = 72;
    for (let i = 0; i <= PH; i++) {
      const phi = (i / PH) * Math.PI / 2;
      for (let j = 0; j < TH; j++) pts.push(proj(phi, (j / TH) * Math.PI * 2));
    }
    const hull = convexHull(pts);
    const hullPath = () => {
      ctx.beginPath();
      for (let i = 0; i < hull.length; i++) {
        const p = hull[i];
        if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
      }
      ctx.closePath();
    };

    /* --- canopy base shading --- */
    hullPath();
    const cg = ctx.createRadialGradient(
      cx - R * 0.36, cy - R * 0.52, R * 0.02,
      cx - R * 0.05, cy - R * 0.18, R * 1.50
    );
    cg.addColorStop(0.00, hsl(hue, Math.min(100, sat + 10), 78));
    cg.addColorStop(0.25, hsl(hue, sat, 63));
    cg.addColorStop(0.55, hsl(hue, sat, 49));
    cg.addColorStop(0.82, hsl(hue, sat - 4, 33));
    cg.addColorStop(1.00, hsl(hue, sat - 8, 22));
    ctx.fillStyle = cg;
    ctx.fill();

    /* --- panels / ribs / specular (clipped to canopy) --- */
    ctx.save();
    hullPath();
    ctx.clip();

    const ribs = [];
    for (let j = 0; j < NRIB; j++) ribs.push(-Math.PI / 2 + j * 2 * Math.PI / NRIB);

    const gores = [];
    for (let j = 0; j < NRIB; j++) {
      const t1 = ribs[j], t2 = t1 + 2 * Math.PI / NRIB;
      gores.push({ t1: t1, t2: t2, tm: (t1 + t2) / 2 });
    }
    gores.sort((a, b) => Math.sin(b.tm) - Math.sin(a.tm)); // far panels first

    for (const g of gores) {
      ctx.beginPath();
      const ap = proj(0, 0);
      ctx.moveTo(ap[0], ap[1]);
      for (let i = 1; i <= 8; i++) { const p = proj(i / 8 * Math.PI / 2, g.t1); ctx.lineTo(p[0], p[1]); }
      for (let i = 1; i <= 6; i++) { const p = proj(Math.PI / 2, g.t1 + (g.t2 - g.t1) * i / 6); ctx.lineTo(p[0], p[1]); }
      for (let i = 7; i >= 0; i--) { const p = proj(i / 8 * Math.PI / 2, g.t2); ctx.lineTo(p[0], p[1]); }
      ctx.closePath();

      const n = nrm(Math.PI * 0.40, g.tm);
      const lam = Math.max(0, n[0] * L[0] + n[1] * L[1] + n[2] * L[2]);
      if (lam > 0.62) {
        ctx.fillStyle = 'rgba(255,255,255,' + Math.min(0.22, (lam - 0.62) * 0.55).toFixed(3) + ')';
        ctx.fill();
      } else {
        ctx.fillStyle = 'rgba(6,22,52,' + Math.min(0.34, (0.62 - lam) * 0.62).toFixed(3) + ')';
        ctx.fill();
      }
    }

    // rib seams
    for (const t of ribs) {
      if (Math.sin(t) > 0.08) continue;
      const line = [];
      for (let i = 0; i <= 18; i++) line.push(proj(i / 18 * Math.PI / 2, t));

      ctx.beginPath();
      for (let i = 0; i < line.length; i++) {
        const p = line[i];
        if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
      }
      ctx.strokeStyle = 'rgba(8,26,60,0.30)';
      ctx.lineWidth = Math.max(0.8, R * 0.016);
      ctx.stroke();

      const off = R * 0.018;
      ctx.beginPath();
      for (let i = 0; i < line.length; i++) {
        const p = line[i];
        if (i) ctx.lineTo(p[0] + off, p[1]); else ctx.moveTo(p[0] + off, p[1]);
      }
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = Math.max(0.7, R * 0.012);
      ctx.stroke();
    }

    // specular sheen
    const spec = ctx.createRadialGradient(
      cx - R * 0.42, cy - R * 0.58, 0,
      cx - R * 0.42, cy - R * 0.58, R * 0.60
    );
    spec.addColorStop(0, 'rgba(255,255,255,0.34)');
    spec.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = spec;
    ctx.fillRect(cx - R * 1.6, cy - R * 1.6, R * 3.2, R * 3.2);

    // rim highlight along the near edge
    ctx.beginPath();
    for (let i = 0; i <= 64; i++) {
      const th = Math.PI + (i / 64) * Math.PI;
      const p = proj(Math.PI / 2, th);
      if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]);
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.34)';
    ctx.lineWidth = Math.max(1, R * 0.022);
    ctx.stroke();

    ctx.restore();

    /* --- canopy outline --- */
    hullPath();
    ctx.strokeStyle = 'rgba(12,30,64,0.42)';
    ctx.lineWidth = Math.max(1, R * 0.018);
    ctx.stroke();

    /* --- ferrule tip --- */
    ctx.beginPath();
    ctx.ellipse(cx, shaftTop, shaftW * 0.95, shaftW * 1.