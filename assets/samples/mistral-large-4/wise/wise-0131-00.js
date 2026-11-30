async function render(stage) {
  const W = 512, H = 512;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.cssText = 'width:100%;height:100%;display:block;';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  let s = 1821;
  const rnd = () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
  const rand = (a, b) => a + (b - a) * rnd();
  const pick = a => a[(rnd() * a.length) | 0];

  // ---- sky ----
  let g = ctx.createLinearGradient(0, 0, 0, 340);
  g.addColorStop(0, '#7fa8cf');
  g.addColorStop(0.55, '#b9d2e2');
  g.addColorStop(1, '#efe3c2');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 340);

  // sun glow
  g = ctx.createRadialGradient(400, 80, 10, 400, 80, 190);
  g.addColorStop(0, 'rgba(255,246,214,0.9)');
  g.addColorStop(0.25, 'rgba(255,240,200,0.35)');
  g.addColorStop(1, 'rgba(255,240,200,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 340);

  // soft clouds
  for (let i = 0; i < 5; i++) {
    const cx = rand(40, 470), cy = rand(40, 150), cw = rand(50, 130), ch = rand(9, 18);
    ctx.save();
    ctx.translate(cx, cy); ctx.scale(1, ch / cw); ctx.translate(-cx, -cy);
    g = ctx.createRadialGradient(cx, cy, 2, cx, cy, cw);
    g.addColorStop(0, 'rgba(255,255,255,0.55)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.arc(cx, cy, cw, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  }

  // ---- distant Aegean sea ----
  g = ctx.createLinearGradient(0, 268, 0, 322);
  g.addColorStop(0, '#9cc0d4');
  g.addColorStop(1, '#6f9dbd');
  ctx.fillStyle = g;
  ctx.fillRect(300, 268, 212, 54);
  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  for (let i = 0; i < 40; i++) ctx.fillRect(302 + rnd() * 208, 272 + rnd() * 44, rand(1, 3), 1);

  // ---- hazy hills ----
  ctx.fillStyle = '#93a7b4';
  ctx.beginPath();
  ctx.moveTo(0, 322);
  ctx.bezierCurveTo(40, 250, 120, 240, 190, 285);
  ctx.bezierCurveTo(240, 315, 280, 300, 320, 322);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#a9b8bd';
  ctx.beginPath();
  ctx.moveTo(0, 322);
  ctx.bezierCurveTo(60, 280, 150, 275, 230, 305);
  ctx.bezierCurveTo(270, 318, 300, 315, 330, 322);
  ctx.closePath(); ctx.fill();

  // distant olive grove on the hillside
  ctx.fillStyle = 'rgba(110,125,95,0.6)';
  for (let i = 0; i < 60; i++) {
    const x = rand(5, 300), y = 292 + rnd() * 28 * (1 - x / 380);
    ctx.beginPath(); ctx.arc(x, y, rand(1.5, 3), 0, Math.PI * 2); ctx.fill();
  }

  // tiny sailboat
  ctx.fillStyle = '#f5f2e8';
  ctx.beginPath(); ctx.moveTo(430, 292); ctx.lineTo(430, 278); ctx.lineTo(440, 292); ctx.closePath(); ctx.fill();
  ctx.fillStyle = '#5a4a3a';
  ctx.beginPath(); ctx.moveTo(424, 294); ctx.lineTo(442, 294); ctx.lineTo(438, 298); ctx.lineTo(428, 298); ctx.closePath(); ctx.fill();

  // ---- dry Greek ground ----
  g = ctx.createLinearGradient(0, 318, 0, H);
  g.addColorStop(0, '#c2a878');
  g.addColorStop(0.5, '#a98f60');
  g.addColorStop(1, '#7d6845');
  ctx.fillStyle = g;
  ctx.fillRect(0, 318, W, H - 318);

  for (let i = 0; i < 700; i++) {
    const x = rnd() * W, y = 322 + rnd() * (H - 322);
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(90,72,44,0.18)' : 'rgba(230,210,160,0.15)';
    ctx.lineWidth = rand(0.6, 1.6);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + rand(-3, 3), y + rand(-1, 1)); ctx.stroke();
  }

  // dry grass tufts
  for (let i = 0; i < 40; i++) {
    const x = rand(10, W - 10), y = rand(340, H - 10);
    ctx.strokeStyle = pick(['#cbb26f', '#b39a58', '#d8c084']);
    ctx.lineWidth = 1;
    for (let j = 0; j < 5; j++) {
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + rand(-3, 3), y - rand(4, 9), x + rand(-6, 6), y - rand(7, 13));
      ctx.stroke();
    }
  }

  // tree shadow
  g = ctx.createRadialGradient(250, 448, 10, 250, 448, 150);
  g.addColorStop(0, 'rgba(50,40,25,0.45)');
  g.addColorStop(1, 'rgba(50,40,25,0)');
  ctx.fillStyle = g;
  ctx.save(); ctx.translate(250, 448); ctx.scale(1, 0.28); ctx.translate(-250, -448);
  ctx.beginPath(); ctx.arc(250, 448, 150, 0, Math.PI * 2); ctx.fill();
  ctx.restore();

  // ---- the ancient olive tree ----
  const terminals = [];
  const barkCols = ['#7a6a56', '#6e5f4d', '#5f5142', '#524639', '#463c31', '#3c332a'];

  function limb(x, y, angle, len, w, depth) {
    const bend = rand(-0.4, 0.4);
    const x2 = x + Math.cos(angle) * len;
    const y2 = y + Math.sin(angle) * len;
    const cx = (x + x2) / 2 + Math.cos(angle + Math.PI / 2) * bend * len * 0.5;
    const cy = (y + y2) / 2 + Math.sin(angle + Math.PI / 2) * bend * len * 0.5;
    ctx.strokeStyle = barkCols[Math.min(depth, barkCols.length - 1)];
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(cx, cy, x2, y2); ctx.stroke();
    // bark ridge
    ctx.strokeStyle = 'rgba(35,28,20,0.4)';
    ctx.lineWidth = Math.max(0.8, w * 0.22);
    ctx.beginPath();
    ctx.moveTo(x + rand(-w * 0.2, w * 0.2), y + rand(-2, 2));
    ctx.quadraticCurveTo(cx + rand(-3, 3), cy + rand(-3, 3), x2 + rand(-w * 0.2, w * 0.2), y2);
    ctx.stroke();
    // sunlit edge
    ctx.strokeStyle = 'rgba(210,190,150,0.25)';
    ctx.lineWidth = Math.max(0.6, w * 0.12);
    ctx.beginPath();
    ctx.moveTo(x - w * 0.3, y);
    ctx.quadraticCurveTo(cx - w * 0.3, cy, x2 - w * 0.3, y2);
    ctx.stroke();

    if (depth <= 0 || len < 8) { terminals.push({ x: x2, y: y2, w }); return; }
    const kids = depth >= 4 ? 2 : (rnd() < 0.7 ? 2 : 3);
    for (let i = 0; i < kids; i++) {
      const dir = kids === 1 ? 0 : (i / (kids - 1) - 0.5) * 2;
      const na = angle + dir * rand(0.3, 0.75) + rand(-0.12, 0.12);
      limb(x2, y2, na, len * rand(0.6, 0.78), Math.max(1.4, w * rand(0.6, 0.68)), depth - 1);
    }
  }

  // roots flaring at the base
  ctx.strokeStyle = '#5f5142';
  ctx.lineCap = 'round';
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + (i - 2) * 0.55;
    ctx.lineWidth = rand(5, 9);
    ctx.beginPath();
    ctx.moveTo(252, 445);
    ctx.quadraticCurveTo(252 + Math.cos(a) * 25, 445 + Math.sin(a) * 25 + 6,
      252 + Math.cos(a) * rand(38, 55), 452 + rand(-2, 6));
    ctx.stroke();
  }
  // gnarled trunk and limbs
  limb(252, 448, -Math.PI / 2 + 0.06, 78, 26, 5);
  limb(252, 430, -Math.PI / 2 - 0.35, 45, 13, 3);
  limb(254, 400, -Math.PI / 2 + 0.5, 40, 10, 3);

  // knot hole in the old trunk
  ctx.fillStyle = '#241d15';
  ctx.beginPath(); ctx.ellipse(246, 372, 6, 9, 0.3, 0, Math.PI * 2); ctx.fill();
  ctx.strokeStyle = 'rgba(200,180,140,0.35)';
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(246, 372, 8, 11, 0.3, -0.6, 1.8); ctx.stroke();

  // ---- silvery-green canopy ----
  const greenDark = ['#3f4c34', '#46543a', '#39452f'];
  const greenMid  = ['#5b6d46', '#66784f', '#526142'];
  const greenLite = ['#7d8f5e', '#8b9a68', '#748557'];
  const silver    = ['#aab398', '#bcc4a6', '#99a689', '#c9d0b4'];

  for (const t of terminals) {
    const r = rand(30, 52);
    const rx = r * 1.2, ry = r * 0.85;
    // dark leaf-mass base
    ctx.fillStyle = 'rgba(56,70,44,0.55)';
    for (let i = 0; i < 7; i++) {
      const a = rand(0, Math.PI * 2), d = rand(0, 0.7);
      ctx.beginPath();
      ctx.ellipse(t.x + Math.cos(a) * rx * d, t.y + Math.sin(a) * ry * d, rx * 0.55, ry * 0.55, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // individual leaves
    const n = (r * 3.2) | 0;
    for (let i = 0; i < n; i++) {
      const a = rand(0, Math.PI * 2), d = Math.sqrt(rnd());
      const x = t.x + Math.cos(a) * rx * d;
      const y = t.y + Math.sin(a) * ry * d;
      const relY = (y - t.y) / ry;
      const q = rnd();
      let col;
      if (relY < -0.25 && q < 0.55) col = pick(greenLite);       // sunlit tops
      else if (q < 0.28) col = pick(greenDark);
      else if (q < 0.68) col = pick(greenMid);
      else col = pick(silver);                                   // silvery undersides
      const la = a + rand(-0.6, 0.6) + (relY > 0.3 ? 0.5 : 0);   // drooping lower leaves
      const len = rand(6, 11), wid = rand(2, 3.2);
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.ellipse(x + Math.cos(la) * len / 2, y + Math.sin(la) * len / 2, len / 2, wid / 2, la, 0, Math.PI * 2);
      ctx.fill();
      if (rnd() < 0.25) {
        ctx.strokeStyle = 'rgba(30,36,24,0.35)';
        ctx.lineWidth = 0.5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(la) * len * 0.8, y + Math.sin(la) * len * 0.8);
        ctx.stroke();
      }
    }
    // olives hanging beneath the cluster
    if (rnd() < 0.75) {
      const no = 3 + ((rnd() * 6) | 0);
      for (let i = 0; i < no; i++) {
        const a = rand(0, Math.PI * 2), d = Math.sqrt(rnd()) * 0.85;
        const x = t.x + Math.cos(a) * rx * d;
        const y = t.y + ry * 0.25 + Math.sin(a) * ry * d * 0.8 + 3;
        ctx.strokeStyle = 'rgba(60,55,35,0.8)';
        ctx.lineWidth = 0.7;
        ctx.beginPath(); ctx.moveTo(x, y - 4); ctx.lineTo(x, y - 1); ctx.stroke();
        const og = ctx.createRadialGradient(x - 1, y - 1.2, 0.5, x, y, 4);
        og.addColorStop(0, pick(['#6b7350', '#5a6146', '#7a6f8a']));
        og.addColorStop(1, pick(['#2e3527', '#39412f', '#33283a']));
        ctx.fillStyle = og;
        ctx.beginPath(); ctx.ellipse(x, y, 2.6, 3.4, rand(-0.4, 0.4), 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.4)';
        ctx.beginPath(); ctx.arc(x - 0.9, y - 1.2, 0.7, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // fallen olives on the ground
  for (let i = 0; i < 8; i++) {
    const x = rand(170, 340), y = rand(455, 495);
    ctx.fillStyle = pick(['#39412f', '#2e3527', '#4a4436']);
    ctx.beginPath(); ctx.ellipse(x, y, 2.4, 3, 0, 0, Math.PI * 2); ctx.fill();
  }

  // ---- gentle vignette ----
  g = ctx.createRadialGradient(256, 256, 180, 256, 256, 380);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(30,25,15,0.28)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);
}