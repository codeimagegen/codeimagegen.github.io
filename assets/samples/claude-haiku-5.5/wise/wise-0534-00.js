async function render(stage) {
  const W = 512, H = 512, HORIZON = 250;

  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.display = 'block';
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded RNG for a stable, repeatable composition
  let seed = 20231031;
  const rnd = () => {
    seed |= 0; seed = (seed + 0x6D2B79F5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rnd();

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, HORIZON);
  sky.addColorStop(0, '#5f8fb8');
  sky.addColorStop(0.55, '#a9c6d4');
  sky.addColorStop(1, '#f2dcae');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, HORIZON + 4);

  // Soft clouds
  for (let i = 0; i < 9; i++) {
    const cx = rr(0, W), cy = rr(30, 140), s = rr(40, 90);
    for (let k = 0; k < 6; k++) {
      ctx.fillStyle = `rgba(255,250,240,${rr(0.05, 0.12)})`;
      ctx.beginPath();
      ctx.ellipse(cx + rr(-s, s), cy + rr(-s * 0.2, s * 0.2), s * rr(0.4, 0.8), s * rr(0.12, 0.25), 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // ---------- DISTANT TREE LINE ----------
  const autumn = ['#b5462a', '#c9702a', '#d89a2e', '#a33b22', '#8a5a1e', '#e0b24a', '#6e6a2a'];
  for (let layer = 0; layer < 2; layer++) {
    const baseY = HORIZON - 8 - layer * 14;
    const alpha = layer === 0 ? 0.55 : 0.9;
    for (let i = 0; i < 60; i++) {
      const x = rr(-20, W + 20);
      const y = baseY - rr(10, 30);
      const r = rr(14, 28) * (layer ? 1.2 : 0.9);
      ctx.globalAlpha = alpha;
      ctx.fillStyle = autumn[Math.floor(rnd() * autumn.length)];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.fillStyle = layer === 0 ? '#5b4a2c' : '#3e3320';
    ctx.fillRect(0, baseY, W, HORIZON - baseY + 4);
  }

  // ---------- GROUND ----------
  const ground = ctx.createLinearGradient(0, HORIZON, 0, H);
  ground.addColorStop(0, '#b08d4a');
  ground.addColorStop(0.5, '#8c6a33');
  ground.addColorStop(1, '#5a3d1c');
  ctx.fillStyle = ground;
  ctx.fillRect(0, HORIZON, W, H - HORIZON);

  // Rolling hill bands for depth
  for (let i = 0; i < 3; i++) {
    ctx.fillStyle = `rgba(${90 + i * 20},${70 + i * 15},${35},0.35)`;
    ctx.beginPath();
    ctx.moveTo(0, HORIZON + 4 + i * 10);
    for (let x = 0; x <= W; x += 16) {
      ctx.lineTo(x, HORIZON + 4 + i * 10 + Math.sin(x * 0.02 + i * 2) * 4 + Math.sin(x * 0.05 + i) * 2);
    }
    ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
    ctx.fill();
  }

  // Tilled rows converging toward a vanishing point
  const vpX = W * 0.5;
  for (let i = -12; i <= 12; i++) {
    const bottomX = vpX + i * 70;
    ctx.strokeStyle = 'rgba(70,45,20,0.45)';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(vpX + i * 6, HORIZON + 6);
    ctx.lineTo(bottomX, H + 10);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(200,160,100,0.25)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(vpX + i * 6 + 4, HORIZON + 6);
    ctx.lineTo(bottomX + 6, H + 10);
    ctx.stroke();
  }

  // Grass tufts and dry weeds in the foreground and midground
  for (let i = 0; i < 260; i++) {
    const y = rr(HORIZON, H);
    const x = rr(0, W);
    const s = 0.4 + (y - HORIZON) / (H - HORIZON) * 1.4;
    ctx.strokeStyle = rnd() < 0.5 ? `rgba(120,110,50,${rr(0.4, 0.8)})` : `rgba(170,120,50,${rr(0.4, 0.8)})`;
    ctx.lineWidth = 1 * s;
    for (let b = 0; b < 4; b++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + rr(-4, 4) * s, y - rr(4, 10) * s, x + rr(-7, 7) * s, y - rr(8, 16) * s);
      ctx.stroke();
    }
  }

  // ---------- HAY BALE (background right) ----------
  function hayBale(x, y, w, h) {
    ctx.fillStyle = 'rgba(60,40,10,0.35)';
    ctx.beginPath(); ctx.ellipse(x + w / 2, y + h, w * 0.6, h * 0.18, 0, 0, Math.PI * 2); ctx.fill();
    const g = ctx.createLinearGradient(x, y, x, y + h);
    g.addColorStop(0, '#f0cf6a');
    g.addColorStop(1, '#b58a35');
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = 'rgba(110,75,25,0.6)';
    ctx.lineWidth = 1;
    for (let i = 1; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y + i * h / 6); ctx.lineTo(x + w, y + i * h / 6 + rr(-1, 1));
      ctx.stroke();
    }
    for (let i = 0; i < 40; i++) {
      ctx.fillStyle = 'rgba(255,240,170,0.6)';
      ctx.fillRect(x + rr(0, w), y + rr(0, h), 1.5, 1);
    }
  }
  hayBale(380, 232, 52, 30);

  // ---------- VINES & LEAVES ----------
  function vine(x0, y0, x1, y1, bend) {
    ctx.strokeStyle = '#5d6b2a';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2 + bend, (y0 + y1) / 2 - bend * 0.5, x1, y1);
    ctx.stroke();
  }
  function leaf(x, y, s, ang, col) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(s * 0.5, -s * 0.6, s, 0);
    ctx.quadraticCurveTo(s * 0.5, s * 0.6, 0, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(40,50,15,0.5)';
    ctx.lineWidth = 0.7;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(s * 0.9, 0); ctx.stroke();
    ctx.restore();
  }

  // ---------- PUMPKINS ----------
  const pumpkinColors = ['#e8731a', '#d9650f', '#f08a24', '#c75a12', '#e97c20'];

  function pumpkin(x, y, r, col, tilt) {
    // Ground shadow
    ctx.fillStyle = 'rgba(35,18,0,0.38)';
    ctx.beginPath();
    ctx.ellipse(x + r * 0.2, y + r * 0.72, r * 1.1, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    // Body built from overlapping lobes for ribbing
    const lobes = 5;
    const rx = r * 0.5, ry = r * 0.72;
    for (let i = 0; i < lobes; i++) {
      const cx = (i - (lobes - 1) / 2) * r * 0.2;
      const g = ctx.createLinearGradient(cx - rx, 0, cx + rx, 0);
      g.addColorStop(0, shade(col, 1.25));
      g.addColorStop(0.45, col);
      g.addColorStop(1, shade(col, 0.55));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(cx, 0, rx, ry, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(90,30,0,0.35)';
      ctx.lineWidth = Math.max(1, r * 0.03);
      ctx.stroke();
    }

    // Soft overall highlight from upper-left
    const hl = ctx.createRadialGradient(-r * 0.3, -r * 0.35, r * 0.05, -r * 0.2, -r * 0.1, r * 1.1);
    hl.addColorStop(0, 'rgba(255,230,170,0.35)');
    hl.addColorStop(1, 'rgba(255,230,170,0)');
    ctx.fillStyle = hl;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx * 1.8, ry * 1.1, 0, 0, Math.PI * 2);
    ctx.fill();

    // Stem
    ctx.fillStyle = '#6b6b2a';
    ctx.beginPath();
    ctx.moveTo(-r * 0.09, -ry * 0.85);
    ctx.quadraticCurveTo(-r * 0.12, -ry * 1.25, r * 0.02, -ry * 1.35);
    ctx.lineTo(r * 0.12, -ry * 1.3);
    ctx.quadraticCurveTo(r * 0.06, -ry * 1.1, r * 0.1, -ry * 0.85);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#4a3516';
    ctx.beginPath();
    ctx.ellipse(-r * 0.0, -ry * 1.33, r * 0.08, r * 0.04, 0.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }

  // Simple color shading helper
  function shade(hex, f) {
    const n = parseInt(hex.slice(1), 16);
    let R = (n >> 16) & 255, G = (n >> 8) & 255, B = n & 255;
    R = Math.min(255, Math.round(R * f));
    G = Math.min(255, Math.round(G * f));
    B = Math.min(255, Math.round(B * f));
    return `rgb(${R},${G},${B})`;
  }

  // Scatter pumpkins with perspective: lower = larger, drawn back-to-front
  const items = [];
  for (let i = 0; i < 34; i++) {
    const y = rr(HORIZON + 40, H - 30);
    const x = rr(20, W - 20);
    const depth = (y - HORIZON) / (H - HORIZON);
    items.push({ x, y, r: 7 + depth * 30, col: pumpkinColors[Math.floor(rnd() * pumpkinColors.length)], tilt: rr(-0.25, 0.25) });
  }
  // Mid-distance pumpkins
  for (let i = 0; i < 12; i++) {
    const y = rr(HORIZON + 6, HORIZON + 40);
    items.push({ x: rr(10, W - 10), y, r: rr(5, 9), col: pumpkinColors[Math.floor(rnd() * pumpkinColors.length)], tilt: rr(-0.2, 0.2) });
  }
  items.sort((a, b) => a.y - b.y);

  // Vines run across the ground beneath pumpkins
  for (let i = 0; i < 14; i++) {
    const x0 = rr(-10, W), y0 = rr(HORIZON + 30, H);
    const x1 = x0 + rr(-120, 120), y1 = y0 + rr(-40, 40);
    vine(x0, y0, x1, y1, rr(-30, 30));
    for (let l = 0; l < 3; l++) {
      const t = rr(0.2, 0.9);
      const lx = x0 + (x1 - x0) * t, ly = y0 + (y1 - y0) * t;
      leaf(lx, ly, rr(8, 16), rr(-Math.PI, Math.PI), ['#4e6b22', '#6b7a2b', '#8a6a25', '#7a4a1c'][Math.floor(rnd() * 4)]);
    }
  }

  for (const p of items) {
    pumpkin(p.x, p.y, p.r, p.col, p.tilt);
  }

  // Fallen leaves scattered on the ground
  for (let i = 0; i < 90; i++) {
    const y = rr(HORIZON + 10, H);
    const s = 3 + (y - HORIZON) / (H - HORIZON) * 6;
    leaf(rr(0, W), y, s, rr(0, Math.PI * 2), autumn[Math.floor(rnd() * autumn.length)]);
  }

  // ---------- ATMOSPHERE ----------
  // Warm low-sun haze near horizon
  const haze = ctx.createLinearGradient(0, HORIZON - 40, 0, HORIZON + 30);
  haze.addColorStop(0, 'rgba(255,230,180,0)');
  haze.addColorStop(0.5, 'rgba(255,230,180,0.22)');
  haze.addColorStop(1, 'rgba(255,230,180,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, HORIZON - 40, W, 70);

  // Vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, W * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(30,15,0,0.45)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Film grain
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - 0.5) * 14;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}