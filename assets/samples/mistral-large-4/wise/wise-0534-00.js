async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  let seed = 987654321;
  const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };
  const rr = (a, b) => a + rand() * (b - a);
  const pick = arr => arr[(rand() * arr.length) | 0];

  // ---------- sky ----------
  let g = ctx.createLinearGradient(0, 0, 0, 316);
  g.addColorStop(0.00, '#5f6fa8');
  g.addColorStop(0.30, '#9587b4');
  g.addColorStop(0.55, '#d99a6c');
  g.addColorStop(0.78, '#f4bd6d');
  g.addColorStop(1.00, '#ffd98c');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 316);

  const sunX = 374, sunY = 196;
  g = ctx.createRadialGradient(sunX, sunY, 2, sunX, sunY, 150);
  g.addColorStop(0, 'rgba(255,246,220,0.95)');
  g.addColorStop(0.2, 'rgba(255,220,150,0.55)');
  g.addColorStop(0.55, 'rgba(255,190,110,0.18)');
  g.addColorStop(1, 'rgba(255,180,100,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, 316);
  ctx.fillStyle = '#fff6d8';
  ctx.beginPath(); ctx.arc(sunX, sunY, 19, 0, Math.PI * 2); ctx.fill();

  function cloud(x, y, sc, col, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = col;
    const p = [[0,0,36,11],[-26,5,22,8],[26,6,24,9],[-12,-8,20,8],[13,-7,17,7],[0,7,30,8]];
    for (const q of p) {
      ctx.beginPath();
      ctx.ellipse(x + q[0]*sc, y + q[1]*sc, q[2]*sc, q[3]*sc, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
  cloud(90, 70, 1.1, '#e8b7c8', 0.5);
  cloud(200, 110, 0.8, '#f4c9a0', 0.55);
  cloud(320, 58, 0.9, '#f7d9b0', 0.5);
  cloud(445, 122, 1.2, '#eec3a0', 0.5);
  cloud(140, 168, 0.7, '#f9d9a8', 0.45);
  cloud(28, 142, 0.6, '#e8afa8', 0.4);

  ctx.strokeStyle = 'rgba(70,45,55,0.75)';
  ctx.lineWidth = 1.3;
  ctx.lineCap = 'round';
  function bird(x, y, s) {
    ctx.beginPath();
    ctx.moveTo(x - s, y);
    ctx.quadraticCurveTo(x - s*0.45, y - s*0.8, x, y);
    ctx.quadraticCurveTo(x + s*0.45, y - s*0.8, x + s, y);
    ctx.stroke();
  }
  bird(120, 90, 6); bird(138, 98, 5); bird(105, 104, 4); bird(240, 70, 5); bird(256, 78, 4);

  // ---------- distant land ----------
  ctx.fillStyle = 'rgba(140,120,160,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.quadraticCurveTo(90, 262, 200, 284);
  ctx.quadraticCurveTo(320, 302, 420, 278);
  ctx.quadraticCurveTo(480, 268, 512, 280);
  ctx.lineTo(512, 316); ctx.lineTo(0, 316);
  ctx.fill();

  ctx.fillStyle = '#8f6b45';
  ctx.beginPath();
  ctx.moveTo(0, 306);
  ctx.quadraticCurveTo(130, 284, 270, 300);
  ctx.quadraticCurveTo(400, 314, 512, 296);
  ctx.lineTo(512, 330); ctx.lineTo(0, 330);
  ctx.fill();

  ctx.fillStyle = '#7a5636';
  ctx.beginPath();
  ctx.moveTo(0, 318);
  ctx.quadraticCurveTo(180, 300, 340, 314);
  ctx.quadraticCurveTo(440, 322, 512, 312);
  ctx.lineTo(512, 336); ctx.lineTo(0, 336);
  ctx.fill();

  // ---------- field ----------
  g = ctx.createLinearGradient(0, 316, 0, H);
  g.addColorStop(0, '#c79a55');
  g.addColorStop(0.25, '#b5854a');
  g.addColorStop(0.6, '#8f6132');
  g.addColorStop(1, '#5f3c1e');
  ctx.fillStyle = g;
  ctx.fillRect(0, 316, W, H - 316);

  for (let i = 0; i < 60; i++) {
    const y = rr(320, H), x = rr(0, W);
    const rw = rr(10, 60) * (0.4 + (y - 316) / 220);
    ctx.fillStyle = rand() > 0.5 ? 'rgba(255,220,150,0.05)' : 'rgba(50,28,10,0.06)';
    ctx.beginPath();
    ctx.ellipse(x, y, rw, rw * 0.25, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  const vpx = 250, vpy = 318;
  for (let i = -6; i <= 10; i++) {
    ctx.strokeStyle = i % 2 ? 'rgba(60,36,14,0.28)' : 'rgba(255,214,140,0.16)';
    ctx.lineWidth = 2 + Math.abs(i) * 0.6;
    ctx.beginPath();
    ctx.moveTo(vpx + i * 7, vpy);
    ctx.lineTo(vpx + i * 78, H + 10);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(255,220,150,0.10)';
  ctx.beginPath();
  ctx.moveTo(sunX - 30, 316);
  ctx.lineTo(sunX + 30, 316);
  ctx.lineTo(sunX + 190, H);
  ctx.lineTo(sunX - 190, H);
  ctx.closePath();
  ctx.fill();

  // ---------- tree line ----------
  const autumnCols = ['#c94f2a','#d97a2b','#e8a13c','#b8352a','#e0b53c','#a8542a','#8a6a2a'];
  function tree(x, baseY, h) {
    ctx.strokeStyle = '#4a3220';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1, h * 0.09);
    const topX = x + rr(-2, 2);
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.lineTo(topX, baseY - h * 0.5);
    ctx.stroke();
    ctx.lineWidth = Math.max(0.5, h * 0.035);
    for (let i = 0; i < 4; i++) {
      const a = -Math.PI / 2 + rr(-1.2, 1.2);
      ctx.beginPath();
      ctx.moveTo(topX, baseY - h * (0.25 + rand() * 0.25));
      ctx.lineTo(topX + Math.cos(a) * h * 0.32, baseY - h * 0.4 + Math.sin(a) * h * 0.32);
      ctx.stroke();
    }
    for (let i = 0; i < 8; i++) {
      const a = rr(0, Math.PI * 2);
      const d = rr(0, h * 0.3);
      const bx = topX + Math.cos(a) * d * 1.5;
      const by = baseY - h * 0.55 + Math.sin(a) * d * 0.9 - h * 0.12;
      const br = rr(h * 0.15, h * 0.28);
      ctx.globalAlpha = rr(0.7, 0.95);
      ctx.fillStyle = pick(autumnCols);
      ctx.beginPath();
      ctx.arc(bx, by, br, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }
  const treeXs = [18, 52, 95, 150, 210, 262, 318, 372, 430, 488];
  for (const tx of treeXs) tree(tx + rr(-6, 6), 320 + rr(-2, 3), rr(16, 34));

  // ---------- fence ----------
  (function fence() {
    const p1 = {x: 20, y: 334}, p2 = {x: 170, y: 320};
    const n = 6;
    ctx.strokeStyle = '#54382a';
    ctx.lineCap = 'round';
    const pts = [];
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const x = p1.x + (p2.x - p1.x) * t;
      const y = p1.y + (p2.y - p1.y) * t;
      const h = 16 - t * 8;
      ctx.lineWidth = 2.6 - t * 1.2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + 1, y - h);
      ctx.stroke();
      pts.push({x: x + 1, y: y - h, ym: y - h * 0.45});
    }
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].y - 1);
    for (const p of pts) ctx.lineTo(p.x, p.y - 1);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(pts[0].x, pts[0].ym);
    for (const p of pts) ctx.lineTo(p.x, p.ym);
    ctx.stroke();
  })();

  // ---------- pumpkins ----------
  const pals = [
    {hi:'#ffc46e', mid:'#ef8c1c', lo:'#9c4305', ridge:'rgba(110,45,4,0.45)'},
    {hi:'#ffd98f', mid:'#eaa93e', lo:'#a05a0c', ridge:'rgba(120,60,8,0.4)'},
    {hi:'#f4e6c8', mid:'#dfc491', lo:'#96794a', ridge:'rgba(110,85,50,0.4)'},
    {hi:'#c2d68e', mid:'#82b04e', lo:'#3c6022', ridge:'rgba(40,70,20,0.45)'},
    {hi:'#ff9d4d', mid:'#d95f10', lo:'#7e2f04', ridge:'rgba(90,35,3,0.5)'}
  ];

  function drawPumpkin(x, y, r, pal) {
    if (r < 3) r = 3;
    const lobes = Math.max(5, Math.round(5 + r / 5));

    ctx.fillStyle = 'rgba(40,20,6,0.32)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.18, y + r * 0.85, r * 1.15, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    const center = (lobes - 1) / 2;
    const order = [];
    for (let i = 0; i < lobes; i++) order.push(i);
    order.sort((a, b) => Math.abs(b - center) - Math.abs(a - center));

    for (const i of order) {
      const off = (i / (lobes - 1) - 0.5) * 2;
      const w = r * 0.46 * (1 - Math.abs(off) * 0.42);
      const pr = r * (1 - Math.abs(off) * 0.1);
      const px = x + off * r * 0.6;
      const gg = ctx.createRadialGradient(px + w * 0.3, y - pr * 0.5, pr * 0.12, px, y, pr * 1.2);
      gg.addColorStop(0, pal.hi);
      gg.addColorStop(0.55, pal.mid);
      gg.addColorStop(1, pal.lo);
      ctx.fillStyle = gg;
      ctx.beginPath();
      ctx.ellipse(px, y, w, pr, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.strokeStyle = pal.ridge;
    ctx.lineWidth = Math.max(0.5, r * 0.055);
    ctx.beginPath();
    for (let i = 1; i < lobes; i++) {
      const off = (i / (lobes - 1) - 0.5) * 2;
      const px = x + off * r * 0.6;
      ctx.moveTo(x + off * r * 0.08, y - r * 0.95);
      ctx.quadraticCurveTo(px + off * r * 0.22, y, px + off * r * 0.08, y + r * 0.92);
    }
    ctx.stroke();

    ctx.fillStyle = 'rgba(60,25,5,0.35)';
    ctx.beginPath();
    ctx.ellipse(x, y - r * 0.9, r * 0.34, r * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.globalAlpha = 0.3;
    ctx.fillStyle = '#fff3d8';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.28, y - r * 0.42, r * 0.34, r * 0.18, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 0.12;
    ctx.beginPath();
    ctx.ellipse(x + r * 0.3, y - r * 0.45, r * 0.55, r * 0.3, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    const sx = x + rr(-r * 0.06, r * 0.06);
    const sy = y - r * 0.92;
    ctx.strokeStyle = '#66722f';
    ctx.lineCap = 'round';
    ctx.lineWidth = Math.max(1.4, r * 0.17);
    ctx.beginPath();
    ctx.moveTo(sx, sy + r * 0.14);
    ctx.quadraticCurveTo(sx + r * 0.1, sy - r * 0.1, sx + r * 0.2, sy - r * 0.3);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(45,55,20,0.55)';
    ctx.lineWidth = Math.max(0.7, r * 0.06);
    ctx.beginPath();
    ctx.moveTo(sx + r * 0.05, sy + r * 0.12);
    ctx.quadraticCurveTo(sx + r * 0.13, sy - r * 0.08, sx + r * 0.2, sy - r * 0.28);
    ctx.stroke();

    if (r > 6) {
      ctx.strokeStyle = 'rgba(96,116,44,0.85)';
      ctx.lineWidth = Math.max(0.6, r * 0.045);
      const tx = sx + r * 0.22, ty = sy - r * 0.06;
      ctx.beginPath();
      ctx.moveTo(tx, ty);
      const turns = Math.PI * (3 + rand() * 2);
      const maxR = r * 0.2;
      for (let a = 0; a <= turns; a += 0.25) {
        const rad = maxR * (1 - a / turns);
        ctx.lineTo(tx + Math.cos(a + 1) * rad, ty + Math.sin(a + 1) * rad * 0.75);
      }
      ctx.stroke();
    }
  }

  function drawRow(row) {
    const bg = ctx.createLinearGradient(0, row.y - row.r * 2.2, 0, row.y + row.r * 1.6);
    bg.addColorStop(0, 'rgba(58,34,12,0)');
    bg.addColorStop(0.6, 'rgba(58,34,12,0.30)');
    bg.addColorStop(1, 'rgba(58,34,12,0)');
    ctx.fillStyle = bg;
    ctx.fillRect(0, row.y - row.r * 2.2, W, row.r * 3.8);
    let x = rr(-10, 10);
    while (x < W + 20) {
      if (rand() > 0.12) {
        drawPumpkin(x + rr(-6, 6), row.y + rr(-3, 3), row.r * rr(0.8, 1.25), pick(pals));
      }
      x += row.gap + rr(-8, 8);
    }
  }

  const farRows = [
    {y: 326, r: 4.5, gap: 34},
    {y: 344, r: 6.5, gap: 46},
    {y: 370, r: 9.5, gap: 62},
    {y: 406, r: 14, gap: 84}
  ];
  for (const row of farRows) drawRow(row);

  g = ctx.createLinearGradient(0, 316, 0, 400);
  g.addColorStop(0, 'rgba(255,224,170,0.5)');
  g.addColorStop(1, 'rgba(255,224,170,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 316, W, 84);

  ctx.strokeStyle = 'rgba(40,22,8,0.25)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 120; i++) {
    const y = rr(380, H), x = rr(0, W);
    const len = 3 + (y - 316) / 40;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * rr(-1, 1), y + rr(-1, 1));
    ctx.stroke();
  }

  const grassCols = ['#c9a44a','#a8b04a','#8a9a3f','#b5763a','#7d8a3a'];
  function grass(x, y, s, col) {
    ctx.strokeStyle = col;
    ctx.lineWidth = 1;
    for (let i = 0; i < 6; i++) {
      const a = -Math.PI / 2 + rr(-0.6, 0.6);
      const len = s * rr(0.6, 1.3);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + Math.cos(a) * len * 0.5, y + Math.sin(a) * len * 0.6,
                           x + Math.cos(a) * len, y + Math.sin(a) * len);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 90; i++) {
    const y = rr(330, H);
    grass(rr(0, W), y, 2 + (y - 316) / 200, pick(grassCols));
  }

  function hayBale(x, y, r) {
    ctx.fillStyle = 'rgba(45,22,5,0.3)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.1, y + r * 0.75, r * 1.1, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();
    const gg = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    gg.addColorStop(0, '#e8c46a');
    gg.addColorStop(0.7, '#c99a3e');
    gg.addColorStop(1, '#8a6526');
    ctx.fillStyle = gg;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(120,85,30,0.5)';
    ctx.lineWidth = 1;
    for (let r2 = r; r2 > 2; r2 -= 3.5) {
      ctx.beginPath();
      ctx.arc(x, y, r2, rand() * 6, rand() * 6 + 4.5);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(90,60,20,0.6)';
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  hayBale(445, 424, 24);
  hayBale(52, 402, 18);

  drawRow({y: 452, r: 21, gap: 112});

  function vine(x1, y1, x2, y2) {
    ctx.strokeStyle = 'rgba(74,98,38,0.9)';
    ctx.lineWidth = 2.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    const mx = (x1 + x2) / 2 + rr(-36, 36);
    const my = Math.max(y1, y2) + rr(6, 22);
    ctx.quadraticCurveTo(mx, my, x2, y2);
    ctx.stroke();
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    const cx = mx, cy = my - 4;
    ctx.moveTo(cx, cy);
    for (let a = 0; a < Math.PI * 3.5; a += 0.3) {
      const rad = 6 * (1 - a / (Math.PI * 4));
      ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
    }
    ctx.stroke();
  }
  vine(95, 470, 190, 452);
  vine(190, 452, 300, 480);
  vine(300, 480, 452, 486);
  vine(95, 470, 60, 448);

  drawPumpkin(60, 452, 24, pals[1]);
  drawPumpkin(190, 458, 33, pals[3]);
  drawPumpkin(395, 452, 22, pals[1]);
  drawPumpkin(95, 498, 56, pals[0]);
  drawPumpkin(300, 524, 76, pals[4]);
  drawPumpkin(452, 500, 44, pals[2]);

  // ---------- leaves ----------
  const leafCols = ['#c0392b','#d35400','#e67e22','#f1c40f','#a93226','#b9770e','#d4a017'];
  function leaf(x, y, s, rot, col, air) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    if (air) ctx.globalAlpha = 0.85;
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, -s);
    ctx.quadraticCurveTo(s * 0.85, -s * 0.25, 0, s);
    ctx.quadraticCurveTo(-s * 0.85, -s * 0.25, 0, -s);
    ctx.fill();
    ctx.strokeStyle = 'rgba(60,30,10,0.45)';
    ctx.lineWidth = Math.max(0.4, s * 0.08);
    ctx.beginPath();
    ctx.moveTo(0, -s * 0.85);
    ctx.lineTo(0, s * 0.85);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 46; i++) {
    const y = rr(330, H - 4);
    leaf(rr(0, W), y, 1.5 + (y - 316) / 90, rr(0, Math.PI * 2), pick(leafCols));
  }
  for (let i = 0; i < 7; i++) leaf(rr(20, W - 20), rr(120, 300), rr(2.5, 4.5), rr(0, 6.3), pick(leafCols), true);

  // ---------- atmosphere ----------
  g = ctx.createRadialGradient(sunX, sunY, 40, sunX, sunY, 420);
  g.addColorStop(0, 'rgba(255,205,130,0.16)');
  g.addColorStop(1, 'rgba(255,205,130,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  g = ctx.createRadialGradient(W / 2, H * 0.45, H * 0.3, W / 2, H * 0.5, H * 0.78);
  g.addColorStop(0, 'rgba(20,8,4,0)');
  g.addColorStop(1, 'rgba(20,8,4,0.4)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  const nc = document.createElement('canvas');
  nc.width = nc.height = 128;
  const nx = nc.getContext('2d');
  const im = nx.createImageData(128, 128);
  for (let i = 0; i < im.data.length; i += 4) {
    const v = (rand() * 255) | 0;
    im.data[i] = im.data[i + 1] = im.data[i + 2] = v;
    im.data[i + 3] = 12;
  }
  nx.putImageData(im, 0, 0);
  ctx.fillStyle = ctx.createPattern(nc, 'repeat');
  ctx.fillRect(0, 0, W, H);
}