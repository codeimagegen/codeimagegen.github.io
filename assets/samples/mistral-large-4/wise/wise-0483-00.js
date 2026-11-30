async function render(stage) {
  const W = 512, H = 512, HY = 208;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const canBlur = 'filter' in ctx;

  // deterministic rng
  let seed = 987654321;
  function rand() {
    seed |= 0; seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const pick = arr => arr[Math.floor(rand() * arr.length)];

  // ---------- SKY ----------
  let g = ctx.createLinearGradient(0, 0, 0, HY + 10);
  g.addColorStop(0, '#7e93a8');
  g.addColorStop(0.45, '#b3ae9c');
  g.addColorStop(0.75, '#d9b878');
  g.addColorStop(1, '#eec987');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, HY + 10);

  // low late-autumn sun
  const sunX = 132, sunY = 158;
  let sg = ctx.createRadialGradient(sunX, sunY, 4, sunX, sunY, 190);
  sg.addColorStop(0, 'rgba(255,236,190,0.85)');
  sg.addColorStop(0.25, 'rgba(255,214,140,0.45)');
  sg.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = sg;
  ctx.fillRect(0, 0, W, HY + 10);
  ctx.fillStyle = 'rgba(255,244,214,0.95)';
  ctx.beginPath(); ctx.arc(sunX, sunY, 20, 0, Math.PI * 2); ctx.fill();

  // soft clouds
  ctx.save();
  if (canBlur) ctx.filter = 'blur(6px)';
  const clouds = [[80,52,70,16,0.5],[240,36,90,18,0.42],[410,72,80,15,0.5],[150,112,60,12,0.35],[340,118,70,13,0.38],[480,30,55,11,0.45],[30,140,50,10,0.3]];
  for (const [cx, cy, rx, ry, a] of clouds) {
    ctx.fillStyle = `rgba(252,244,232,${a})`;
    for (let i = 0; i < 5; i++) {
      const ox = (rand() - 0.5) * rx, oy = (rand() - 0.5) * ry * 0.6;
      ctx.beginPath();
      ctx.ellipse(cx + ox, cy + oy, rx * (0.5 + rand() * 0.5), ry * (0.6 + rand() * 0.5), 0, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = 'rgba(196,168,150,0.28)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + ry * 0.7, rx * 0.9, ry * 0.7, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // distant hazy hills
  g = ctx.createLinearGradient(0, HY - 26, 0, HY + 4);
  g.addColorStop(0, 'rgba(150,132,116,0)');
  g.addColorStop(1, 'rgba(146,124,104,0.75)');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, HY + 4);
  for (let x = 0; x <= W; x += 16) {
    const y = HY - 14 - Math.sin(x * 0.02) * 6 - Math.sin(x * 0.007 + 2) * 8 - rand() * 4;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, HY + 4);
  ctx.closePath();
  ctx.fill();

  // treeline with autumn canopies
  const treeCols = ['#5d4128','#6e4a2a','#7d5527','#4c3a26','#8a5a26','#6b4423','#3f3222'];
  for (let x = -8; x < W + 8; x += 6 + rand() * 5) {
    const r = 5 + rand() * 9;
    const y = HY - 4 - rand() * 10;
    ctx.fillStyle = pick(treeCols);
    ctx.globalAlpha = 0.85 + rand() * 0.15;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  for (let i = 0; i < 5; i++) {
    const x = rand() * W, th = 14 + rand() * 16;
    ctx.strokeStyle = '#3a2c1c'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(x, HY + 2); ctx.lineTo(x + (rand() - 0.5) * 6, HY - th); ctx.stroke();
    ctx.fillStyle = pick(treeCols);
    ctx.beginPath(); ctx.arc(x, HY - th - 3, 5 + rand() * 4, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(58,44,28,0.9)';
  ctx.fillRect(0, HY - 2, W, 6);

  // ---------- FIELD BASE ----------
  g = ctx.createLinearGradient(0, HY, 0, H);
  g.addColorStop(0, '#d8bc72');
  g.addColorStop(0.35, '#c19f50');
  g.addColorStop(0.7, '#9a7534');
  g.addColorStop(1, '#6b4b24');
  ctx.fillStyle = g;
  ctx.fillRect(0, HY, W, H - HY);

  // soft tonal patches
  for (let i = 0; i < 28; i++) {
    const px = rand() * W, py = HY + rand() * (H - HY), pr = 20 + rand() * 70;
    const warm = rand() < 0.5;
    const rg = ctx.createRadialGradient(px, py, 2, px, py, pr);
    rg.addColorStop(0, warm ? 'rgba(232,200,120,0.10)' : 'rgba(120,84,36,0.10)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = rg;
    ctx.beginPath();
    ctx.ellipse(px, py, pr, pr * 0.35, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // furrows converging to a vanishing point
  const vx = 300;
  for (let k = -9; k <= 9; k++) {
    ctx.strokeStyle = 'rgba(70,48,22,0.16)';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(vx + k * 9, HY + 1); ctx.lineTo(vx + k * 95, H); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,232,170,0.10)';
    ctx.beginPath(); ctx.moveTo(vx + k * 9 + 2, HY + 1); ctx.lineTo(vx + k * 95 + 3, H); ctx.stroke();
  }

  // ground speckle
  for (let i = 0; i < 500; i++) {
    const t = rand();
    const y = HY + (H - HY) * t * t;
    const x = rand() * W;
    ctx.fillStyle = `rgba(60,40,18,${0.05 + rand() * 0.08})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 1 + rand() * 2.5, 0.6 + rand() * 1, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- WHEAT STALKS ----------
  function stalk(x, y, t) {
    const s = 0.15 + t * 1.6;
    const h = (8 + rand() * 16) * s;
    const lean = (rand() - 0.5) * 10 * s;
    const hue = 34 + rand() * 14;
    const sat = 45 + rand() * 30;
    const lig = 36 + rand() * 20 + t * 16;
    ctx.strokeStyle = `hsla(${hue},${sat}%,${lig}%,0.9)`;
    ctx.lineWidth = Math.max(0.5, 1.2 * s);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.4, y - h * 0.6, x + lean, y - h);
    ctx.stroke();
    // grain head
    const hx = x + lean, hy2 = y - h;
    const hl = (5 + rand() * 7) * s;
    ctx.save();
    ctx.translate(hx, hy2);
    ctx.rotate(lean * 0.05 + (rand() - 0.5) * 0.5);
    ctx.fillStyle = `hsla(${hue + 2},${Math.min(90, sat + 15)}%,${lig - 5}%,0.95)`;
    ctx.beginPath();
    ctx.ellipse(0, -hl * 0.4, 1.5 * s + 0.5, hl * 0.55, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `hsla(${hue},${sat}%,${lig + 12}%,0.5)`;
    ctx.lineWidth = Math.max(0.4, 0.55 * s);
    for (let a = 0; a < 4; a++) {
      const ang = -Math.PI / 2 + (a - 1.5) * 0.5 + (rand() - 0.5) * 0.25;
      const al = hl * (0.9 + rand() * 0.6);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(ang) * al, Math.sin(ang) * al);
      ctx.stroke();
    }
    ctx.restore();
    // leaf blade
    if (rand() < 0.6) {
      const ly = y - h * (0.3 + rand() * 0.4), dir = rand() < 0.5 ? -1 : 1;
      ctx.strokeStyle = `hsla(${hue - 6},${sat - 8}%,${lig + 5}%,0.8)`;
      ctx.lineWidth = Math.max(0.4, 0.7 * s);
      ctx.beginPath();
      ctx.moveTo(x, ly);
      ctx.quadraticCurveTo(x + dir * 6 * s, ly - 3 * s, x + dir * (8 + rand() * 6) * s, ly - 7 * s);
      ctx.stroke();
    }
  }

  function stalks(t0, t1, n) {
    for (let i = 0; i < n; i++) {
      const t = t0 + (t1 - t0) * (i / (n - 1)) + (rand() - 0.5) * 0.004;
      const y = HY + (H - HY) * Math.pow(t, 1.7);
      const x = W / 2 + (rand() - 0.5) * W * (0.12 + t * 1.05);
      stalk(x, y, t);
    }
  }

  stalks(0.0, 0.30, 900); // far field

  // ---------- LONE AUTUMN TREE ----------
  const tips = [];
  function branch(x, y, ang, len, w, depth) {
    const nx = x + Math.cos(ang) * len, ny = y + Math.sin(ang) * len;
    ctx.strokeStyle = '#33261a';
    ctx.lineWidth = Math.max(0.6, w);
    ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(nx, ny); ctx.stroke();
    if (depth >= 4) { tips.push([nx, ny]); return; }
    const n = depth < 2 ? 3 : 2;
    for (let i = 0; i < n; i++) {
      branch(nx, ny, ang + (i - (n - 1) / 2) * 0.55 + (rand() - 0.5) * 0.7, len * (0.62 + rand() * 0.18), w * 0.66, depth + 1);
    }
  }
  const tx = 118, ty = 272;
  branch(tx, ty, -Math.PI / 2 + 0.05, 30, 6, 0);
  const leafCols = ['#b5651d','#c0722a','#8a4b1f','#d08a3e','#a85a20','#7c3f16'];
  for (const [lx, ly] of tips) {
    for (let i = 0; i < 4; i++) {
      ctx.fillStyle = pick(leafCols);
      ctx.globalAlpha = 0.75 + rand() * 0.25;
      ctx.beginPath();
      ctx.arc(lx + (rand() - 0.5) * 16, ly + (rand() - 0.5) * 12, 1.5 + rand() * 2.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  ctx.globalAlpha = 1;
  ctx.fillStyle = 'rgba(50,34,16,0.25)';
  ctx.beginPath();
  ctx.ellipse(tx + 26, ty + 4, 34, 5, 0.15, 0, Math.PI * 2);
  ctx.fill();

  stalks(0.30, 1.0, 2100); // near field

  // out-of-focus foreground stalks
  ctx.save();
  if (canBlur) ctx.filter = 'blur(2.5px)';
  for (let i = 0; i < 6; i++) stalk(rand() * W, H + 8, 1.6);
  ctx.restore();

  // ---------- DRIFTING LEAVES ----------
  for (let i = 0; i < 26; i++) {
    const x = rand() * W, y = 110 + rand() * 360;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI * 2);
    if (rand() < 0.4) {
      ctx.strokeStyle = 'hsla(30,60%,40%,0.25)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(-6, -3); ctx.lineTo(2, 1); ctx.stroke();
    }
    ctx.fillStyle = pick(leafCols);
    ctx.globalAlpha = 0.65 + rand() * 0.35;
    ctx.beginPath();
    ctx.ellipse(0, 0, 2 + rand() * 2.5, 1.2 + rand() * 1.4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  // ---------- BIRDS ----------
  ctx.strokeStyle = 'rgba(40,32,24,0.65)';
  ctx.lineWidth = 1.3;
  const birds = [[330, 86, 7], [352, 96, 5], [368, 78, 6], [300, 108, 4], [392, 92, 4.5]];
  for (const [bx, by, s] of birds) {
    ctx.beginPath();
    ctx.moveTo(bx - s, by);
    ctx.quadraticCurveTo(bx - s * 0.4, by - s * 0.9, bx, by);
    ctx.quadraticCurveTo(bx + s * 0.4, by - s * 0.9, bx + s, by);
    ctx.stroke();
  }

  // ---------- ATMOSPHERE / LIGHT ----------
  g = ctx.createLinearGradient(0, HY - 6, 0, HY + 95);
  g.addColorStop(0, 'rgba(238,222,188,0.42)');
  g.addColorStop(1, 'rgba(238,222,188,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, HY - 6, W, 101);

  g = ctx.createLinearGradient(0, 0, W, 0);
  g.addColorStop(0, 'rgba(255,224,160,0.14)');
  g.addColorStop(0.5, 'rgba(255,224,160,0)');
  g.addColorStop(1, 'rgba(60,40,70,0.10)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // vignette
  g = ctx.createRadialGradient(W / 2, H * 0.46, H * 0.3, W / 2, H * 0.52, H * 0.75);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(38,24,10,0.38)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, W, H);

  // film grain
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rand() - 0.5) * 9;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}