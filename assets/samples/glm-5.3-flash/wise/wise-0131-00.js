async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.width = '100%'; cv.style.height = '100%';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  const rand = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(42);

  // Sky gradient
  let g = ctx.createLinearGradient(0, 0, 0, H);
  g.addColorStop(0, '#7fb8d9'); g.addColorStop(0.55, '#cfe3e8'); g.addColorStop(1, '#e8dfc8');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // Sun glow
  const sun = ctx.createRadialGradient(395, 110, 5, 395, 110, 140);
  sun.addColorStop(0, 'rgba(255,248,220,0.95)');
  sun.addColorStop(0.25, 'rgba(255,236,180,0.5)');
  sun.addColorStop(1, 'rgba(255,236,180,0)');
  ctx.fillStyle = sun; ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.arc(395, 110, 34, 0, 7); ctx.fill();

  // Distant mountains
  function mountains(yBase, amp, col, alpha) {
    ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col;
    ctx.beginPath(); ctx.moveTo(0, yBase);
    let y = yBase;
    for (let x = 0; x <= W; x += 8) {
      y = yBase - Math.abs(Math.sin(x * 0.012 + yBase)) * amp - Math.sin(x * 0.05) * amp * 0.2;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, yBase + 40); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill();
    ctx.restore();
  }
  mountains(300, 60, '#a9b7b8', 0.5);
  mountains(330, 45, '#8fa19c', 0.6);

  // Sea strip
  g = ctx.createLinearGradient(0, 340, 0, 370);
  g.addColorStop(0, '#5f93a8'); g.addColorStop(1, '#4a7d92');
  ctx.fillStyle = g; ctx.fillRect(0, 338, W, 34);
  ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1;
  for (let i = 0; i < 12; i++) {
    const y = 342 + rand() * 28, x = rand() * W, len = 12 + rand() * 30;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }

  // Ground
  g = ctx.createLinearGradient(0, 365, 0, H);
  g.addColorStop(0, '#c9b077'); g.addColorStop(0.4, '#b89a5e'); g.addColorStop(1, '#8f7343');
  ctx.fillStyle = g; ctx.fillRect(0, 366, W, H - 366);
  // field texture strokes
  for (let i = 0; i < 400; i++) {
    const y = 370 + rand() * (H - 375);
    const x = rand() * W;
    ctx.strokeStyle = `rgba(${rand() > .5 ? '120,95,55' : '215,195,140'},${0.12 + rand() * 0.15})`;
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 6 + rand() * 14, y + rand() * 3 - 1.5); ctx.stroke();
  }
  // dry stone wall
  ctx.fillStyle = '#9a8c72';
  ctx.fillRect(0, 400, W, 14);
  ctx.fillStyle = 'rgba(70,60,45,0.4)';
  for (let x = 0; x < W; x += 18 + rand() * 14) ctx.fillRect(x, 401, 2, 12);
  ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.fillRect(0, 400, W, 2);

  // Tree shadow
  ctx.save();
  ctx.translate(200, 470); ctx.scale(1, 0.32); ctx.rotate(0.06);
  const sh = ctx.createRadialGradient(0, 0, 10, 0, 0, 150);
  sh.addColorStop(0, 'rgba(60,45,25,0.4)'); sh.addColorStop(1, 'rgba(60,45,25,0)');
  ctx.fillStyle = sh; ctx.beginPath(); ctx.arc(0, 0, 150, 0, 7); ctx.fill();
  ctx.restore();

  // ---- Trunk (gnarled olive) ----
  const trunkPts = [];
  for (let i = 0; i <= 20; i++) {
    const t = i / 20;
    trunkPts.push({ x: 205 + Math.sin(t * 3.2) * 14 * t + t * 8, y: 470 - t * 230 });
  }
  function drawBranch(pts, w0, w1, color) {
    ctx.beginPath();
    for (let i = 0; i < pts.length; i++) {
      const t = i / (pts.length - 1);
      const w = w0 + (w1 - w0) * t;
      const p = pts[i];
      if (i === 0) ctx.moveTo(p.x - w, p.y);
      else {
        const prev = pts[i - 1];
        const ang = Math.atan2(p.y - prev.y, p.x - prev.x) + Math.PI / 2;
        ctx.lineTo(p.x + Math.cos(ang) * w, p.y + Math.sin(ang) * w);
      }
    }
    for (let i = pts.length - 1; i >= 0; i--) {
      const t = i / (pts.length - 1);
      const w = w0 + (w1 - w0) * t;
      const p = pts[i], prev = pts[Math.max(0, i - 1)];
      const ang = Math.atan2(p.y - prev.y, p.x - prev.x) + Math.PI / 2;
      ctx.lineTo(p.x - Math.cos(ang) * w, p.y - Math.sin(ang) * w);
    }
    ctx.closePath();
    ctx.fillStyle = color; ctx.fill();
  }

  drawBranch(trunkPts, 34, 16, '#6b533a');
  // bark texture
  ctx.save();
  ctx.beginPath();
  for (let i = 0; i < trunkPts.length; i++) {
    const t = i / (trunkPts.length - 1), w = 34 - 18 * t, p = trunkPts[i];
    i === 0 ? ctx.moveTo(p.x - w, p.y) : ctx.lineTo(p.x - w, p.y);
  }
  for (let i = trunkPts.length - 1; i >= 0; i--) {
    const t = i / (trunkPts.length - 1), w = 34 - 18 * t, p = trunkPts[i];
    ctx.lineTo(p.x + w, p.y);
  }
  ctx.clip();
  for (let i = 0; i < 90; i++) {
    const t = rand();
    const p = trunkPts[Math.floor(t * (trunkPts.length - 1))];
    const w = 34 - 18 * t;
    const x = p.x + (rand() * 2 - 1) * w, y = p.y + (rand() * 2 - 1) * 8;
    ctx.strokeStyle = rand() > .5 ? 'rgba(45,32,18,0.45)' : 'rgba(160,130,90,0.35)';
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() * 8 - 4), y - 14, x + (rand() * 10 - 5), y - 28);
    ctx.stroke();
  }
  // hollow knot
  const kn = ctx.createRadialGradient(212, 380, 2, 212, 380, 16);
  kn.addColorStop(0, '#241708'); kn.addColorStop(1, 'rgba(60,42,22,0)');
  ctx.fillStyle = kn; ctx.beginPath(); ctx.arc(212, 380, 16, 0, 7); ctx.fill();
  ctx.restore();

  // ---- Major limbs ----
  const limbs = [
    { sx: 0.55, ex: -60, ey: -70, w: 13 }, { sx: 0.75, ex: 70, ey: -60, w: 12 },
    { sx: 0.9, ex: -30, ey: -80, w: 9 }, { sx: 0.95, ex: 40, ey: -70, w: 8 }
  ];
  const tips = [];
  limbs.forEach(L => {
    const pts = [];
    for (let i = 0; i <= 10; i++) {
      const t = i / 10;
      const base = trunkPts[Math.min(19, Math.floor(L.sx * 19))];
      pts.push({
        x: base.x + Math.sin(t * 2 + L.ex) * 12 * t + L.ex * t * t,
        y: base.y + L.ey * t + Math.sin(t * 4) * 5
      });
    }
    drawBranch(pts, L.w, 2, '#6b533a');
    tips.push(pts[pts.length - 1]);
  });

  // ---- Foliage clusters ----
  function leafCluster(cx, cy, r, n) {
    for (let i = 0; i < n; i++) {
      const a = rand() * Math.PI * 2, d = Math.sqrt(rand()) * r;
      const x = cx + Math.cos(a) * d, y = cy + Math.sin(a) * d * 0.75;
      const la = a + (rand() - 0.5) * 2;
      const len = 9 + rand() * 12;
      const shade = rand();
      ctx.strokeStyle = shade > 0.6 ? `rgba(140,170,110,${0.5 + rand() * 0.4})`
        : shade > 0.25 ? `rgba(100,135,85,${0.5 + rand() * 0.4})`
        : `rgba(70,100,60,${0.5 + rand() * 0.4})`;
      ctx.lineWidth = 1.4 + rand();
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(la) * len * 0.5 + Math.cos(la + 1.6) * 3,
                           y + Math.sin(la) * len * 0.5 + Math.sin(la + 1.6) * 3,
                           x + Math.cos(la) * len, y + Math.sin(la) * len);
      ctx.stroke();
    }
  }
  const clusters = [
    [170, 195, 70, 260], [255, 165, 80, 300], [315, 210, 60, 220],
    [215, 245, 55, 180], [130, 250, 42, 120], [340, 260, 40, 110],
    [250, 130, 45, 140], [185, 150, 40, 120]
  ];
  // darker back layer then lighter front
  clusters.forEach(c => leafCluster(c[0], c[1] + 6, c[2], c[3] * 0.6));
  clusters.forEach(c => leafCluster(c[0], c[1], c[2], c[3] * 0.7));
  // highlights
  clusters.forEach(c => leafCluster(c[0] - 8, c[1] - 10, c[2] * 0.6, c[3] * 0.35));

  // ---- Olives ----
  for (let i = 0; i < 26; i++) {
    const c = clusters[Math.floor(rand() * clusters.length)];
    const x = c[0] + (rand() * 2 - 1) * c[2] * 0.8;
    const y = c[1] + (rand() * 2 - 1) * c[2] * 0.6;
    const r = 3 + rand() * 2.5;
    const og = ctx.createRadialGradient(x - r * 0.35, y - r * 0.35, 0.5, x, y, r);
    og.addColorStop(0, '#9aa84f'); og.addColorStop(0.6, '#5d6f2e'); og.addColorStop(1, '#3d4a1e');
    ctx.fillStyle = og;
    ctx.beginPath(); ctx.ellipse(x, y, r * 0.75, r, rand() * 2, 0, 7); ctx.fill();
  }

  // small sapling companion (symbol of continuity)
  const sPts = [];
  for (let i = 0; i <= 8; i++) { const t = i / 8; sPts.push({ x: 430 + t * 4, y: 445 - t * 55 }); }
  drawBranch(sPts, 5, 1.5, '#6b533a');
  leafCluster(432, 382, 22, 60); leafCluster(438, 378, 16, 40);
  ctx.fillStyle = 'rgba(60,45,25,0.25)';
  ctx.beginPath(); ctx.ellipse(432, 447, 26, 6, 0, 0, 7); ctx.fill();

  // scattered dry grass tufts
  for (let i = 0; i < 30; i++) {
    const x = rand() * W, y = 372 + rand() * (H - 380);
    ctx.strokeStyle = `rgba(${140 + rand() * 60},${120 + rand() * 40},60,0.5)`;
    ctx.lineWidth = 1;
    for (let j = 0; j < 4; j++) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() * 8 - 4), y - 5 - rand() * 7); ctx.stroke();
    }
  }

  // falling olive leaf (doves of peace implied by light)
  ctx.save();
  ctx.globalAlpha = 0.85;
  ctx.fillStyle = '#8ca463';
  ctx.beginPath(); ctx.ellipse(305, 330, 6, 2.4, 0.7, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(148, 360, 5, 2, -0.5, 0, 7); ctx.fill();
  ctx.restore();

  // warm light haze from sun side
  g = ctx.createLinearGradient(280, 0, 0, 300);
  g.addColorStop(0, 'rgba(255,235,190,0.18)'); g.addColorStop(1, 'rgba(255,235,190,0)');
  ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);

  // vignette
  const v = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.78);
  v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(40,30,15,0.3)');
  ctx.fillStyle = v; ctx.fillRect(0, 0, W, H);
}