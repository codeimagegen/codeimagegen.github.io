async function render(stage) {
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  let seed = 987654321;
  const rnd = () => (seed = seed * 16807 % 2147483647, (seed - 1) / 2147483646);
  const rr = (a, b) => a + rnd() * (b - a);
  const TAU = Math.PI * 2;

  const cat = (a, b, c, d, t) => {
    const t2 = t * t, t3 = t2 * t;
    return 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
  };

  // tapered ribbon along a spine
  function ribbon(g, pts) {
    const spine = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const p0 = pts[Math.max(0, i - 1)], p1 = pts[i],
            p2 = pts[i + 1], p3 = pts[Math.min(pts.length - 1, i + 2)];
      for (let s = 0; s < 14; s++) {
        const t = s / 14;
        spine.push({ x: cat(p0.x, p1.x, p2.x, p3.x, t),
                     y: cat(p0.y, p1.y, p2.y, p3.y, t),
                     w: p1.w + (p2.w - p1.w) * t });
      }
    }
    const last = pts[pts.length - 1];
    spine.push({ x: last.x, y: last.y, w: last.w });
    const L = [], R = [];
    for (let i = 0; i < spine.length; i++) {
      const a = spine[Math.max(0, i - 1)], b = spine[Math.min(spine.length - 1, i + 1)];
      let dx = b.x - a.x, dy = b.y - a.y;
      const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
      L.push([spine[i].x - dy * spine[i].w, spine[i].y + dx * spine[i].w]);
      R.push([spine[i].x + dy * spine[i].w, spine[i].y - dx * spine[i].w]);
    }
    g.beginPath();
    g.moveTo(L[0][0], L[0][1]);
    for (const p of L) g.lineTo(p[0], p[1]);
    for (let i = R.length - 1; i >= 0; i--) g.lineTo(R[i][0], R[i][1]);
    g.closePath();
    return { spine, L, R };
  }

  function blob(g, x, y, r, rgb, a, sy = 1) {
    g.save(); g.translate(x, y); g.scale(1, sy);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, r);
    gr.addColorStop(0, `rgba(${rgb},${a})`);
    gr.addColorStop(1, `rgba(${rgb},0)`);
    g.fillStyle = gr;
    g.fillRect(-r, -r, 2 * r, 2 * r);
    g.restore();
  }

  /* ---------------- SKY ---------------- */
  let sky = ctx.createLinearGradient(0, 0, 0, 395);
  sky.addColorStop(0, '#b9cfc3');
  sky.addColorStop(0.45, '#e9e3c2');
  sky.addColorStop(0.8, '#f4d9a4');
  sky.addColorStop(1, '#eed6a5');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  for (let i = 0; i < 8; i++)
    blob(ctx, rr(60, 460), rr(30, 200), rr(45, 95), '255,252,240', rr(0.08, 0.22), rr(0.22, 0.4));
  blob(ctx, 300, 140, 140, '255,240,195', 0.5);
  blob(ctx, 300, 140, 60, '255,250,228', 0.65);

  /* ---------------- GROUND ---------------- */
  let gnd = ctx.createLinearGradient(0, 370, 0, 512);
  gnd.addColorStop(0, '#8d9455');
  gnd.addColorStop(0.35, '#6f7c40');
  gnd.addColorStop(1, '#3d4a24');
  ctx.fillStyle = gnd; ctx.fillRect(0, 372, W, H - 372);
  for (let i = 0; i < 900; i++) {
    const x = rr(0, 512), y = rr(376, 512);
    ctx.fillStyle = rnd() < 0.5 ? `rgba(40,52,22,${rr(0.05, 0.2)})` : `rgba(150,160,90,${rr(0.04, 0.16)})`;
    ctx.fillRect(x, y, rr(1, 3), rr(1, 2));
  }

  /* distant treeline */
  for (let i = 0; i < 28; i++)
    blob(ctx, i * 20 + rr(-8, 8), 366 + rr(-6, 4), rr(14, 28), '108,128,90', rr(0.35, 0.55));
  ctx.fillStyle = 'rgba(232,222,190,0.28)';
  ctx.fillRect(0, 356, W, 34);

  /* ---------------- BACKGROUND GROVE ---------------- */
  function bgTree(x, topY, size) {
    ctx.strokeStyle = 'rgba(70,58,44,0.8)';
    ctx.lineWidth = Math.max(2, size * 0.09);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, 398); ctx.quadraticCurveTo(x + rr(-8, 8), (398 + topY) / 2, x + rr(-6, 6), topY); ctx.stroke();
    for (let i = 0; i < 11; i++)
      blob(ctx, x + rr(-size, size), topY + rr(-size * 0.5, size * 0.4), rr(size * 0.35, size * 0.6), '56,82,48', rr(0.35, 0.6));
    for (let i = 0; i < 6; i++)
      blob(ctx, x + rr(-size * 0.7, size * 0.7), topY + rr(-size * 0.5, 0), rr(size * 0.2, size * 0.35), '118,148,80', rr(0.18, 0.32));
  }
  bgTree(140, 235, 46);
  bgTree(225, 205, 40);
  bgTree(360, 255, 32);
  bgTree(420, 225, 44);

  /* ---------------- DINOSAUR SCULPTURE ---------------- */
  const dinoCv = document.createElement('canvas');
  dinoCv.width = W; dinoCv.height = H;
  const dg = dinoCv.getContext('2d');

  function dinoShapes(g, col) {
    g.fillStyle = col;
    // far legs
    ribbon(g, [{x:247,y:328,w:12},{x:249,y:362,w:10},{x:252,y:392,w:7}]); g.fill();
    ribbon(g, [{x:372,y:326,w:13},{x:374,y:360,w:11},{x:377,y:390,w:7}]); g.fill();
    // tail
    ribbon(g, [{x:362,y:278,w:30},{x:400,y:296,w:20},{x:432,y:320,w:13},{x:456,y:346,w:8},{x:470,y:364,w:4}]); g.fill();
    // body + chest
    g.beginPath(); g.ellipse(300, 296, 80, 50, -0.08, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(255, 280, 34, 32, 0.5, 0, TAU); g.fill();
    // back ridges
    for (let x = 268; x <= 348; x += 12) {
      const yy = 296 - 50 * Math.sqrt(Math.max(0, 1 - ((x - 300) / 80) ** 2));
      g.beginPath(); g.moveTo(x - 5, yy + 5); g.lineTo(x, yy - 4); g.lineTo(x + 5, yy + 5); g.closePath(); g.fill();
    }
    // neck
    ribbon(g, [{x:252,y:280,w:22},{x:236,y:230,w:17},{x:224,y:180,w:13},{x:219,y:140,w:10},{x:221,y:112,w:8}]); g.fill();
    // head + snout
    g.beginPath(); g.ellipse(224, 104, 13, 8.5, 0.12, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(234, 107, 7, 4.5, 0.25, 0, TAU); g.fill();
    // near legs + feet
    ribbon(g, [{x:272,y:318,w:14},{x:274,y:356,w:12},{x:277,y:390,w:9}]); g.fill();
    ribbon(g, [{x:340,y:316,w:14},{x:342,y:356,w:12},{x:345,y:390,w:9}]); g.fill();
    g.beginPath(); g.ellipse(280, 392, 16, 5.8, 0, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(348, 392, 16, 5.8, 0, 0, TAU); g.fill();
  }

  dinoShapes(dg, '#4a7a3a');

  /* texture pass, clipped to silhouette */
  dg.globalCompositeOperation = 'source-atop';
  let dgr = dg.createLinearGradient(0, 90, 0, 410);
  dgr.addColorStop(0, '#5f8c4a'); dgr.addColorStop(0.5, '#41703a'); dgr.addColorStop(1, '#294c23');
  dg.fillStyle = dgr; dg.fillRect(0, 0, W, H);

  dgr = dg.createLinearGradient(480, 80, 220, 420);
  dgr.addColorStop(0, 'rgba(238,255,190,0.30)');
  dgr.addColorStop(0.45, 'rgba(0,0,0,0)');
  dgr.addColorStop(1, 'rgba(8,22,6,0.48)');
  dg.fillStyle = dgr; dg.fillRect(0, 0, W, H);

  dgr = dg.createLinearGradient(0, 85, 0, 205);
  dgr.addColorStop(0, 'rgba(242,255,205,0.26)');
  dgr.addColorStop(1, 'rgba(242,255,205,0)');
  dg.fillStyle = dgr; dg.fillRect(0, 0, W, H);

  dgr = dg.createLinearGradient(0, 295, 0, 410);
  dgr.addColorStop(0, 'rgba(0,0,0,0)');
  dgr.addColorStop(1, 'rgba(14,28,10,0.5)');
  dg.fillStyle = dgr; dg.fillRect(0, 0, W, H);

  // mottled scaly skin
  for (let i = 0; i < 430; i++) {
    const x = rr(195, 495), y = rr(85, 410), r = rr(3, 11);
    dg.fillStyle = rnd() < 0.55 ? `rgba(28,50,22,${rr(0.10, 0.28)})` : `rgba(142,178,96,${rr(0.08, 0.2)})`;
    dg.beginPath(); dg.ellipse(x, y, r, r * rr(0.4, 0.8), rr(0, 3), 0, TAU); dg.fill();
  }
  // neck rings
  const neck = ribbon(dg, [{x:252,y:280,w:22},{x:236,y:230,w:17},{x:224,y:180,w:13},{x:219,y:140,w:10},{x:221,y:112,w:8}]);
  dg.strokeStyle = 'rgba(24,44,20,0.32)'; dg.lineWidth = 1.4;
  for (let i = 8; i < neck.spine.length - 5; i += 7) {
    const s = neck.spine[i], a = neck.spine[Math.max(0, i - 1)], b = neck.spine[Math.min(neck.spine.length - 1, i + 1)];
    let dx = b.x - a.x, dy = b.y - a.y; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    const nx = -dy, ny = dx;
    dg.beginPath();
    dg.moveTo(s.x + nx * s.w * 0.95, s.y + ny * s.w * 0.95);
    dg.quadraticCurveTo(s.x + dx * 3, s.y + dy * 3, s.x - nx * s.w * 0.95, s.y - ny * s.w * 0.95);
    dg.stroke();
  }
  // dappled sun on the sculpture
  for (let i = 0; i < 26; i++) {
    dg.fillStyle = `rgba(255,240,190,${rr(0.04, 0.12)})`;
    dg.beginPath(); dg.ellipse(rr(210, 460), rr(95, 330), rr(4, 12), rr(2, 6), rr(0, 3), 0, TAU); dg.fill();
  }
  for (let i = 0; i < 16; i++) {
    dg.fillStyle = `rgba(15,30,12,${rr(0.06, 0.14)})`;
    dg.beginPath(); dg.ellipse(rr(210, 460), rr(150, 380), rr(4, 12), rr(2, 5), rr(0, 3), 0, TAU); dg.fill();
  }
  // darken far legs
  dg.fillStyle = 'rgba(18,38,15,0.38)';
  dg.fillRect(234, 320, 27, 78); dg.fillRect(358, 318, 28, 76);
  dg.globalCompositeOperation = 'source-over';

  // sculpted face details
  dg.fillStyle = '#1a150e';
  dg.beginPath(); dg.ellipse(219, 101, 2.2, 1.8, 0, 0, TAU); dg.fill();
  dg.fillStyle = 'rgba(235,235,225,0.55)';
  dg.beginPath(); dg.arc(218.4, 100.4, 0.7, 0, TAU); dg.fill();
  dg.fillStyle = 'rgba(22,16,10,0.8)';
  dg.beginPath(); dg.ellipse(231, 104, 0.9, 1.4, 0.4, 0, TAU); dg.fill();
  dg.strokeStyle = 'rgba(24,34,16,0.6)'; dg.lineWidth = 1;
  dg.beginPath(); dg.moveTo(224, 108); dg.quadraticCurveTo(230, 109.5, 236, 108); dg.stroke();

  /* plinth */
  let pg = ctx.createLinearGradient(0, 394, 0, 415);
  pg.addColorStop(0, '#a5a292'); pg.addColorStop(1, '#68655a');
  ctx.fillStyle = pg;
  ctx.beginPath(); ctx.moveTo(206, 396); ctx.lineTo(394, 396); ctx.lineTo(404, 414); ctx.lineTo(196, 414); ctx.closePath(); ctx.fill();
  ctx.fillStyle = 'rgba(255,250,230,0.28)'; ctx.fillRect(207, 395, 186, 2);
  ctx.strokeStyle = 'rgba(52,50,42,0.4)'; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(250, 398); ctx.lineTo(246, 412); ctx.moveTo(330, 398); ctx.lineTo(336, 412); ctx.stroke();
  for (let i = 0; i < 9; i++) blob(ctx, rr(210, 390), rr(398, 413), rr(4, 10), '70,96,40', rr(0.2, 0.4), 0.6);

  /* dino ground shadow (light from upper right) */
  blob(ctx, 252, 401, 90, '28,30,20', 0.4, 0.28);
  blob(ctx, 220, 402, 46, '28,30,20', 0.3, 0.24);
  ctx.drawImage(dinoCv, 0, 0);

  /* ---------------- FOREGROUND TREES ---------------- */
  function fgTree(bx, by, tx, ty, baseW, ccx, ccy, R) {
    // branches
    ctx.fillStyle = '#3a2c1e';
    ribbon(ctx, [{x:tx+2,y:ty+26,w:6},{x:tx+26,y:ty-4,w:4},{x:tx+52,y:ty-22,w:2}]); ctx.fill();
    ribbon(ctx, [{x:tx-2,y:ty+40,w:5},{x:tx-30,y:ty+8,w:3},{x:tx-52,y:ty-12,w:1.5}]); ctx.fill();
    // trunk
    const tg = ctx.createLinearGradient(bx - baseW, 0, bx + baseW, 0);
    tg.addColorStop(0, '#2c2116'); tg.addColorStop(0.42, '#6d553b');
    tg.addColorStop(0.72, '#4b3826'); tg.addColorStop(1, '#231a11');
    ctx.fillStyle = tg;
    ctx.beginPath();
    ctx.moveTo(bx - baseW, by);
    ctx.quadraticCurveTo(bx - baseW * 0.55, (by + ty) / 2, tx - baseW * 0.28, ty);
    ctx.lineTo(tx + baseW * 0.28, ty);
    ctx.quadraticCurveTo(bx + baseW * 0.65, (by + ty) / 2, bx + baseW, by);
    ctx.quadraticCurveTo(bx + baseW * 1.2, by + 2, bx + baseW * 1.4, by + 7);
    ctx.lineTo(bx - baseW * 1.4, by + 7);
    ctx.closePath(); ctx.fill();
    // bark streaks
    for (let i = 0; i < 26; i++) {
      const t0 = rr(0.05, 0.9), t1 = t0 + rr(0.15, 0.5);
      const o = rr(-0.85, 0.85);
      const hw = t => baseW * (1 - t * 0.72) * (t < 0.12 ? 1.25 : 1);
      const cx = t => bx + (tx - bx) * t + Math.sin(t * 9 + i) * 2;
      const cy = t => by + (ty - by) * t;
      ctx.strokeStyle = rnd() < 0.6 ? 'rgba(22,15,9,0.35)' : 'rgba(205,185,150,0.14)';
      ctx.lineWidth = rr(0.8, 2);
      ctx.beginPath();
      ctx.moveTo(cx(t0) + o * hw(t0), cy(t0));
      ctx.quadraticCurveTo(cx((t0 + t1) / 2) + o * hw((t0 + t1) / 2), cy((t0 + t1) / 2),
                           cx(t1) + o * hw(t1), cy(t1));
      ctx.stroke();
    }
    // canopy
    for (let i = 0; i < 22; i++) {
      const a = rr(0, TAU), d = rr(0, R * 0.85);
      blob(ctx, ccx + Math.cos(a) * d, ccy + Math.sin(a) * d * 0.85, rr(R * 0.22, R * 0.42), '33,57,29', rr(0.5, 0.8));
    }
    for (let i = 0; i < 18; i++) {
      const a = rr(0, TAU), d = rr(0, R * 0.75);
      blob(ctx, ccx + Math.cos(a) * d, ccy + Math.sin(a) * d * 0.85, rr(R * 0.14, R * 0.28), '62,94,44', rr(0.4, 0.65));
    }
    for (let i = 0; i < 16; i++)
      blob(ctx, ccx + rr(-R * 0.5, R * 0.85), ccy + rr(-R * 0.85, R * 0.25), rr(R * 0.07, R * 0.18), '152,182,92', rr(0.22, 0.45));
    for (let i = 0; i < 110; i++) {
      const a = rr(0, TAU), d = rr(0, R * 0.95);
      const x = ccx + Math.cos(a) * d, y = ccy + Math.sin(a) * d * 0.85;
      ctx.fillStyle = rnd() < 0.5 ? 'rgba(24,42,20,0.5)' : 'rgba(120,150,70,0.35)';
      ctx.fillRect(x, y, rr(1.5, 3.5), rr(2.5, 4.5));
    }
  }
  fgTree(58, 500, 78, 150, 30, 80, 90, 85);
  fgTree(500, 496, 488, 170, 34, 455, 115, 100);

  // overhanging dark branch, top-left
  ribbon(ctx, [{x:-10,y:32,w:10},{x:60,y:18,w:8},{x:140,y:14,w:5},{x:192,y:18,w:3}]);
  ctx.fillStyle = '#241a10'; ctx.fill();
  for (let i = 0; i < 95; i++) {
    const t = rnd();
    const x = -10 + 205 * t + rr(-12, 12), y = 28 - 12 * t + rr(-16, 22);
    blob(ctx, x, y, rr(4, 11), rnd() < 0.65 ? '26,44,20' : '96,128,58', rr(0.35, 0.7));
  }

  /* ---------------- LIGHT SHAFTS ---------------- */
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  ctx.translate(370, 40); ctx.rotate(0.42);
  for (const [off, w, a] of [[-52, 34, 0.10], [6, 20, 0.13], [44, 54, 0.07]]) {
    const bg = ctx.createLinearGradient(0, 0, 0, 460);
    bg.addColorStop(0, `rgba(255,242,205,${a})`);
    bg.addColorStop(1, 'rgba(255,242,205,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(off, 0, w, 460);
  }
  ctx.restore();

  /* ---------------- DAPPLED GROUND LIGHT ---------------- */
  function dappleCluster(cx, cy, spread, n) {
    for (let i = 0; i < n; i++)
      blob(ctx, cx + rr(-spread, spread), cy + rr(-spread * 0.3, spread * 0.3), rr(8, 22), '24,31,13', rr(0.14, 0.3), 0.45);
    for (let i = 0; i < n * 0.7; i++)
      blob(ctx, cx + rr(-spread, spread), cy + rr(-spread * 0.3, spread * 0.3), rr(6, 16), '255,235,168', rr(0.08, 0.2), 0.45);
  }
  dappleCluster(110, 468, 90, 26);
  dappleCluster(300, 428, 70, 18);
  dappleCluster(455, 452, 85, 24);
  // sparse tufts near the plinth
  for (let i = 0; i < 14; i++) {
    const x = rr(190, 410), y = rr(402, 432);
    ctx.strokeStyle = rnd() < 0.5 ? '#5d7030' : '#48591f';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rr(-4, 4), y - 8, x + rr(-7, 7), y - rr(8, 16));
    ctx.stroke();
  }

  /* ---------------- THE WHITE BIRD (swan) ---------------- */
  const bx = 182, by = 398;
  blob(ctx, 168, 452, 46, '20,26,12', 0.42, 0.2);

  // far leg
  ctx.strokeStyle = '#6e4c1c'; ctx.lineWidth = 2.8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(172, 414); ctx.lineTo(166, 440); ctx.stroke();
  ctx.fillStyle = '#6e4c1c';
  ctx.beginPath(); ctx.moveTo(166, 440); ctx.quadraticCurveTo(172, 445, 178, 448);
  ctx.quadraticCurveTo(170, 450, 164, 443); ctx.closePath(); ctx.fill();

  // tail feathers
  for (const [ex, ey] of [[114, 366], [109, 374], [111, 382], [117, 389], [125, 393]]) {
    ribbon(ctx, [{x:144,y:384,w:6},{x:(144 + ex) / 2,y:(384 + ey) / 2 - 1,w:3.2},{x:ex,y:ey,w:0.6}]);
    ctx.fillStyle = '#f4f3ec'; ctx.fill();
    ctx.strokeStyle = 'rgba(160,160,150,0.55)'; ctx.lineWidth = 0.7; ctx.stroke();
  }

  // body + shading + wing (clipped to body)
  ctx.save();
  ctx.translate(bx, by); ctx.rotate(0.30);
  ctx.beginPath(); ctx.ellipse(0, 0, 44, 27, 0, 0, TAU); ctx.clip();
  let bgd = ctx.createRadialGradient(8, -10, 4, 0, 0, 54);
  bgd.addColorStop(0, '#ffffff');
  bgd.addColorStop(0.55, '#f7f6f0');
  bgd.addColorStop(0.85, '#dcdad0');
  bgd.addColorStop(1, '#b8b6aa');
  ctx.fillStyle = bgd; ctx.fillRect(-50, -32, 100, 64);
  let sh = ctx.createLinearGradient(0, 6, 0, 28);
  sh.addColorStop(0, 'rgba(115,113,100,0)');
  sh.addColorStop(1, 'rgba(105,103,90,0.45)');
  ctx.fillStyle = sh; ctx.fillRect(-50, -32, 100, 64);
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  // folded wing
  ctx.beginPath();
  ctx.moveTo(202, 384);
  ctx.quadraticCurveTo(175, 371, 152, 380);
  ctx.quadraticCurveTo(168, 403, 196,