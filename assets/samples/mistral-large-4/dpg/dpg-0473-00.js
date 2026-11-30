async function render(stage) {
  const W = 512, H = 512, HOR = 122;
  const cv = document.createElement('canvas');
  cv.width = W; cv.height = H;
  cv.style.width = '100%'; cv.style.height = '100%'; cv.style.display = 'block';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  let seed = 20240613;
  const rnd = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rr = (a, b) => a + rnd() * (b - a);

  const roundRect = (c, x, y, w, h, r) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.arcTo(x + w, y, x + w, y + h, r);
    c.arcTo(x + w, y + h, x, y + h, r);
    c.arcTo(x, y + h, x, y, r);
    c.arcTo(x, y, x + w, y, r);
    c.closePath();
  };

  // ===== SKY =====
  let g = ctx.createLinearGradient(0, 0, 0, HOR);
  g.addColorStop(0, '#5fabe8');
  g.addColorStop(0.65, '#9ed2f2');
  g.addColorStop(1, '#d9eefb');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, HOR + 1);

  const sun = ctx.createRadialGradient(398, 34, 3, 398, 34, 130);
  sun.addColorStop(0, 'rgba(255,253,238,0.95)');
  sun.addColorStop(0.2, 'rgba(255,248,214,0.4)');
  sun.addColorStop(1, 'rgba(255,248,214,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, W, HOR + 40);

  ctx.save();
  if ('filter' in ctx) ctx.filter = 'blur(5px)';
  const cloud = (cx, cy, s) => {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(cx + rr(-26, 26) * s, cy + rr(-5, 5) * s, rr(14, 26) * s, rr(6, 10) * s, 0, 0, 7);
      ctx.fill();
    }
  };
  cloud(95, 44, 1.1); cloud(180, 66, 0.8); cloud(320, 30, 0.95); cloud(452, 62, 0.75); cloud(258, 88, 1.2);
  ctx.restore();

  ctx.strokeStyle = 'rgba(45,65,85,0.6)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  for (const [bx, by, s] of [[118, 36, 5], [138, 45, 4], [214, 30, 4.5]]) {
    ctx.beginPath();
    ctx.moveTo(bx - s, by);
    ctx.quadraticCurveTo(bx - s * 0.3, by - s, bx, by);
    ctx.quadraticCurveTo(bx + s * 0.3, by - s, bx + s, by);
    ctx.stroke();
  }

  // ===== WATER =====
  g = ctx.createLinearGradient(0, HOR, 0, H);
  g.addColorStop(0, '#93d2ec');
  g.addColorStop(0.22, '#5cb0de');
  g.addColorStop(0.55, '#3389c6');
  g.addColorStop(1, '#17639f');
  ctx.fillStyle = g;
  ctx.fillRect(0, HOR, W, H - HOR);

  const sheen = ctx.createRadialGradient(256, HOR + 26, 8, 256, HOR + 26, 230);
  sheen.addColorStop(0, 'rgba(255,255,255,0.30)');
  sheen.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, HOR, W, H - HOR);

  for (let i = 0; i < 60; i++) {
    const y = HOR + 3 + rnd() * (H - HOR - 6);
    const x = rnd() * W, w = rr(14, 70);
    ctx.strokeStyle = rnd() < 0.5 ? 'rgba(255,255,255,0.07)' : 'rgba(8,48,88,0.08)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke();
  }

  for (let i = 0; i < 110; i++) {
    const y = HOR + 3 + Math.pow(rnd(), 1.5) * (H - HOR - 6);
    const spread = 8 + (y - HOR) * 0.28;
    const x = 398 + rr(-spread, spread);
    const a = rr(0.06, 0.4) * (1 - (y - HOR) / (H - HOR) * 0.65);
    ctx.fillStyle = 'rgba(255,255,238,' + a.toFixed(3) + ')';
    ctx.fillRect(x, y, rr(3, 13), 1);
  }
  for (let i = 0; i < 170; i++) {
    const y = HOR + 3 + rnd() * (H - HOR - 6);
    ctx.fillStyle = 'rgba(255,255,255,' + rr(0.04, 0.18).toFixed(3) + ')';
    ctx.fillRect(rnd() * W, y, rr(2, 9), 1);
  }

  ctx.fillStyle = 'rgba(255,255,255,0.5)';
  ctx.fillRect(0, HOR - 0.5, W, 1.2);

  // ===== DISTANT TREELINE =====
  const treeH = [];
  for (let x = 0; x <= W + 8; x += 8) treeH.push(7 + Math.sin(x * 0.05) * 4 + Math.sin(x * 0.013 + 2) * 7 + rnd() * 5);
  const treePath = (c) => {
    c.beginPath();
    c.moveTo(-2, HOR + 1);
    let i = 0;
    for (let x = 0; x <= W + 8; x += 8, i++) c.lineTo(x, HOR - treeH[i]);
    c.lineTo(W + 2, HOR + 1);
    c.closePath();
  };
  treePath(ctx);
  g = ctx.createLinearGradient(0, HOR - 28, 0, HOR);
  g.addColorStop(0, '#418d54');
  g.addColorStop(1, '#1e5030');
  ctx.fillStyle = g;
  ctx.fill();
  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.translate(0, 2 * HOR);
  ctx.scale(1, -1);
  treePath(ctx);
  ctx.fillStyle = '#256b3d';
  ctx.fill();
  ctx.restore();

  // ===== BANK GEOMETRY =====
  const bankL = (y) => 46 + Math.sin(y * 0.018) * 16 + Math.sin(y * 0.006 + 2) * 20;
  const bankR = (y) => W - 46 - Math.sin(y * 0.02 + 1) * 16 - Math.sin(y * 0.006 + 5) * 20;

  for (let y = HOR + 4; y < H - 6; y += 6) {
    const w1 = rr(5, 9), w2 = rr(5, 9);
    ctx.fillStyle = 'rgba(34,86,46,' + rr(0.10, 0.2).toFixed(3) + ')';
    ctx.fillRect(bankL(y) + rr(-3, 10) - w1 / 2, y, w1, 6);
    ctx.fillRect(bankR(y) - rr(-3, 10) - w2 / 2, y, w2, 6);
  }

  // ===== BOATS =====
  const boats = [
    { x: 206, y: 282, a: -0.10, len: 150, wid: 34, s: 1 },
    { x: 324, y: 318, a: 0.07, len: 164, wid: 37, s: 1 },
    { x: 252, y: 368, a: -0.035, len: 142, wid: 31, s: 1 },
  ];

  const hullPath = (c, L, Wd) => {
    c.beginPath();
    c.moveTo(-L / 2, 0);
    c.bezierCurveTo(-L * 0.25, -Wd * 0.55, L * 0.2, -Wd * 0.62, L / 2, 0);
    c.bezierCurveTo(L * 0.2, Wd * 0.62, -L * 0.25, Wd * 0.55, -L / 2, 0);
    c.closePath();
  };

  const drawOar = (c, x1, y1, x2, y2) => {
    c.strokeStyle = '#a87c4c';
    c.lineWidth = 2.6;
    c.lineCap = 'round';
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
    c.fillStyle = '#caa26c';
    c.beginPath(); c.arc(x1, y1, 2.6, 0, 7); c.fill();
    const ang = Math.atan2(y2 - y1, x2 - x1);
    c.save();
    c.translate(x2, y2); c.rotate(ang);
    c.fillStyle = '#b98d5c';
    c.beginPath(); c.ellipse(7.5, 0, 8, 3.4, 0, 0, 7); c.fill();
    c.fillStyle = 'rgba(255,232,192,0.35)';
    c.beginPath(); c.ellipse(7.5, 0, 7.6, 1.3, 0, 0, 7); c.fill();
    c.restore();
  };

  const drawBoat = (c, L, Wd) => {
    hullPath(c, L, Wd);
    c.fillStyle = '#6b4526';
    c.fill();
    c.strokeStyle = 'rgba(15,8,4,0.65)';
    c.lineWidth = 1;
    c.stroke();
    hullPath(c, L * 0.9, Wd * 0.74);
    const ig = c.createLinearGradient(0, -Wd, 0, Wd);
    ig.addColorStop(0, '#41291a');
    ig.addColorStop(0.5, '#251509');
    ig.addColorStop(1, '#150c05');
    c.fillStyle = ig;
    c.fill();
    hullPath(c, L * 0.8, Wd * 0.54);
    c.fillStyle = 'rgba(126,88,52,0.4)';
    c.fill();
    c.strokeStyle = 'rgba(150,108,64,0.28)';
    c.lineWidth = 0.8;
    for (let i = -2; i <= 2; i++) {
      c.beginPath();
      c.moveTo(-L * 0.38, i * Wd * 0.1);
      c.quadraticCurveTo(0, i * Wd * 0.17, L * 0.38, i * Wd * 0.1);
      c.stroke();
    }
    for (const tx of [-L * 0.18, L * 0.16]) {
      c.save();
      c.translate(tx, 0);
      c.rotate(0.05);
      c.fillStyle = '#8a6238';
      roundRect(c, -Wd * 0.3, -3.4, Wd * 0.6, 6.8, 2.5);
      c.fill();
      c.fillStyle = 'rgba(255,222,172,0.3)';
      roundRect(c, -Wd * 0.3, -3.4, Wd * 0.6, 2.2, 1);
      c.fill();
      c.restore();
    }
    drawOar(c, -L * 0.36, -Wd * 0.14, L * 0.3, Wd * 0.13);
    drawOar(c, -L * 0.32, Wd * 0.2, L * 0.24, -Wd * 0.18);
    c.strokeStyle = 'rgba(255,214,164,0.3)';
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(-L * 0.42, -Wd * 0.4);
    c.bezierCurveTo(-L * 0.1, -Wd * 0.55, L * 0.25, -Wd * 0.5, L * 0.46, -Wd * 0.14);
    c.stroke();
    c.strokeStyle = 'rgba(255,236,200,0.5)';
    c.lineWidth = 1.3;
    c.beginPath();
    c.moveTo(L * 0.3, -Wd * 0.44);
    c.quadraticCurveTo(L * 0.44, -Wd * 0.22, L * 0.495, -Wd * 0.03);
    c.stroke();
  };

  // reflections
  const off = document.createElement('canvas');
  off.width = W; off.height = H;
  const o = off.getContext('2d');
  for (const b of boats) {
    const yw = b.y + b.wid * 0.5 * b.s;
    o.save();
    o.translate(0, 2 * yw);
    o.scale(1, -1);
    o.translate(b.x, b.y);
    o.rotate(b.a);
    o.scale(b.s, b.s);
    drawBoat(o, b.len, b.wid);
    o.restore();
  }
  const fg = o.createLinearGradient(0, HOR, 0, H);
  fg.addColorStop(0, 'rgba(0,0,0,0.55)');
  fg.addColorStop(0.45, 'rgba(0,0,0,0.38)');
  fg.addColorStop(1, 'rgba(0,0,0,0)');
  o.globalCompositeOperation = 'destination-in';
  o.fillStyle = fg;
  o.fillRect(0, 0, W, H);
  o.globalCompositeOperation = 'source-atop';
  o.fillStyle = 'rgba(46,116,168,0.4)';
  o.fillRect(0, 0, W, H);
  o.globalCompositeOperation = 'source-over';
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, HOR, W, H - HOR);
  ctx.clip();
  for (let y = HOR; y < H; y += 2) {
    const t = (y - HOR) / (H - HOR);
    const dx = Math.sin(y * 0.15) * 1.4 + Math.sin(y * 0.031 + 1) * 3.5 * t;
    ctx.drawImage(off, 0, y, W, 2, dx, y, W, 2);
  }
  ctx.restore();

  // shadows
  for (const b of boats) {
    ctx.save();
    ctx.translate(b.x, b.y + 9);
    ctx.rotate(b.a);
    ctx.scale(1, 0.16);
    const sh = ctx.createRadialGradient(0, 0, 4, 0, 0, b.len * 0.62);
    sh.addColorStop(0, 'rgba(6,32,58,0.42)');
    sh.addColorStop(1, 'rgba(6,32,58,0)');
    ctx.fillStyle = sh;
    ctx.beginPath();
    ctx.arc(0, 0, b.len * 0.62, 0, 7);
    ctx.fill();
    ctx.restore();
  }

  for (const b of boats) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.a);
    ctx.scale(b.s, b.s);
    drawBoat(ctx, b.len, b.wid);
    ctx.restore();
  }

  // ripples
  for (const b of boats) {
    ctx.save();
    ctx.translate(b.x, b.y);
    ctx.rotate(b.a);
    for (let i = 1; i <= 3; i++) {
      ctx.strokeStyle = 'rgba(255,255,255,' + (0.24 - i * 0.06).toFixed(3) + ')';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.ellipse(0, 0, b.len * 0.5 + 7 + i * 10, b.wid * 0.5 + 5 + i * 6.5, 0, 0, 7);
      ctx.stroke();
      ctx.strokeStyle = 'rgba(10,50,90,' + (0.14 - i * 0.04).toFixed(3) + ')';
      ctx.beginPath();
      ctx.ellipse(0, 2 + i * 2, b.len * 0.5 + 4 + i * 10, b.wid * 0.5 + 3 + i * 6.5, 0, 0, 7);
      ctx.stroke();
    }
    ctx.restore();
  }

  // ===== LUSH BANKS =====
  const leafPalette = ['#2f7a3d', '#3f9950', '#265c31', '#57b364', '#6fc47a', '#1e4d29', '#4aa858'];
  const drawBank = (edgeFn, side) => {
    ctx.beginPath();
    if (side < 0) {
      ctx.moveTo(-2, HOR - 12);
      for (let y = HOR - 12; y <= H + 2; y += 12) ctx.lineTo(edgeFn(y), y);
      ctx.lineTo(-2, H + 2);
    } else {
      ctx.moveTo(W + 2, HOR - 12);
      for (let y = HOR - 12; y <= H + 2; y += 12) ctx.lineTo(edgeFn(y), y);
      ctx.lineTo(W + 2, H + 2);
    }
    ctx.closePath();
    g = ctx.createLinearGradient(0, HOR, 0, H);
    g.addColorStop(0, '#3f8c4d');
    g.addColorStop(0.5, '#2a6b38');
    g.addColorStop(1, '#15391f');
    ctx.fillStyle = g;
    ctx.fill();
    for (let y = HOR - 8; y < H + 4; y += 9) {
      const x = edgeFn(y);
      const n = 4 + Math.floor(rnd() * 3);
      for (let i = 0; i < n; i++) {
        const lx = x - side * rr(2, 24);
        const ly = y + rr(-7, 7);
        const r = rr(4, 12);
        ctx.fillStyle = rnd() < 0.3 ? '#173a20' : leafPalette[Math.floor(rnd() * leafPalette.length)];
        ctx.beginPath(); ctx.arc(lx, ly, r, 0, 7); ctx.fill();
        if (rnd() < 0.5) {
          ctx.fillStyle = 'rgba(190,235,170,0.5)';
          ctx.beginPath(); ctx.arc(lx - r * 0.3, ly - r * 0.35, r * 0.35, 0, 7); ctx.fill();
        }
      }
    }
  };
  drawBank(bankL, -1);
  drawBank(bankR, 1);

  // foreground corner foliage
  for (const cx of [40, W - 40]) {
    for (let i = 0; i < 45; i++) {
      const x = cx + rr(-45, 45);
      const y = H - rr(0, 48);
      const r = rr(5, 14);
      ctx.fillStyle = rnd() < 0.35 ? '#0f2614' : leafPalette[Math.floor(rnd() * leafPalette.length)];
      ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    }
  }

  // overhanging branches
  const branch = (x0, y0, x1, y1, bend) => {
    const mx = (x0 + x1) / 2 + bend, my = (y0 + y1) / 2;
    ctx.strokeStyle = '#4e3823';
    ctx.lineCap = 'round';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo(mx, my, x1, y1);
    ctx.stroke();
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(mx - 6, my - 4);
    ctx.quadraticCurveTo(mx + 16, my + 10, mx + 28, my + 24);
    ctx.stroke();
    const n = 26;
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const bx = (1 - t) * (1 - t) * x0 + 2 * (1 - t) * t * mx + t * t * x1;
      const by = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * my + t * t * y1;
      const r = rr(5, 12) * (1 - t * 0.4);
      ctx.fillStyle = leafPalette[Math.floor(rnd() * leafPalette.length)];
      ctx.beginPath(); ctx.arc(bx + rr(-6, 6), by + rr(-6, 6), r, 0, 7); ctx.fill();
      if (rnd() < 0.4) {
        ctx.fillStyle = 'rgba(200,240,180,0.45)';
        ctx.beginPath(); ctx.arc(bx + rr(-6, 6), by + rr(-6, 6), r * 0.4, 0, 7); ctx.fill();
      }
    }
  };
  branch(-6, -6, 150, 58, 18);
  branch(W + 6, -6, 372, 46, -16);

  // reeds
  const reeds = (x, baseY, n) => {
    for (let i = 0; i < n; i++) {
      const rx = x + rr(-14, 14);
      const top = baseY - rr(34, 62);
      ctx.strokeStyle = rnd() < 0.5 ? '#3f7a3a' : '#2f6330';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(rx, baseY);
      ctx.quadraticCurveTo(rx + rr(-4, 4), (baseY + top) / 2, rx + rr(-7, 7), top);
      ctx.stroke();
      if (rnd() < 0.6) {
        ctx.fillStyle = '#6d4a2a';
        ctx.beginPath();
        ctx.ellipse(rx + rr(-6, 6), top, 2.6, 7, 0, 0, 7);
        ctx.fill();
      }
    }
  };
  reeds(34, 508, 6);
  reeds(W - 30, 510, 5);

  // lily pads
  const lily = (x, y, r) => {
    ctx.fillStyle = '#2e7d3f';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.arc(x, y, r, 0.35, Math.PI * 2 - 0.35);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.18)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.12)';
    ctx.beginPath(); ctx.ellipse(x, y, r + 5, r * 0.6 + 3, 0, 0, 7); ctx.stroke();
  };
  lily(148, 452, 13);
  lily(178, 470, 10);
  lily(120, 478, 8);
  lily(392, 462, 11);
  ctx.fillStyle = '#f2a7c3';
  for (let i = 0; i < 5; i++) {
    const a = i / 5 * Math.PI * 2;
    ctx.beginPath(); ctx.arc(154 + Math.cos(a) * 3, 447 + Math.sin(a) * 3, 2.2, 0, 7); ctx.fill();
  }
  ctx.fillStyle = '#ffe27a';
  ctx.beginPath(); ctx.arc(154, 447, 2, 0, 7); ctx.fill();

  // vignette
  const vg = ctx.createRadialGradient(W / 2, H / 2 - 30, 170, W / 2, H / 2, 370);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(5,22,42,0.3)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, W, H);
}