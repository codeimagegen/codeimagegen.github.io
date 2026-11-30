async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for repeatable results
  let seed = 987654321;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const mixHex = (a, b, t) => {
    const pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
    const pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
    const c = pa.map((v, i) => Math.round(lerp(v, pb[i], t)));
    return `rgb(${c[0]},${c[1]},${c[2]})`;
  };

  const horizon = 196;

  // ---------- SKY ----------
  const sky = ctx.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, '#9fb3bf');
  sky.addColorStop(0.55, '#d3d7cf');
  sky.addColorStop(1, '#eee2c4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, horizon + 2);

  // Low sun glow (upper left)
  const glow = ctx.createRadialGradient(110, 60, 5, 110, 60, 260);
  glow.addColorStop(0, 'rgba(255,240,200,0.75)');
  glow.addColorStop(0.4, 'rgba(255,235,190,0.25)');
  glow.addColorStop(1, 'rgba(255,235,190,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, horizon + 2);

  // Soft thin clouds
  for (let i = 0; i < 9; i++) {
    const cx = rnd() * W;
    const cy = 20 + rnd() * 110;
    const cw = 80 + rnd() * 140;
    const ch = 6 + rnd() * 10;
    const cg = ctx.createRadialGradient(cx, cy, 1, cx, cy, cw / 2);
    cg.addColorStop(0, 'rgba(245,242,235,0.35)');
    cg.addColorStop(1, 'rgba(245,242,235,0)');
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ch / cw * 2);
    ctx.translate(-cx, -cy);
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(cx, cy, cw / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- DISTANT HILLS ----------
  ctx.fillStyle = 'rgba(122,128,110,0.55)';
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  for (let x = 0; x <= W; x += 16) {
    const y = horizon - 14 - Math.sin(x * 0.02) * 7 - Math.sin(x * 0.05 + 1) * 4 - rnd() * 2;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, horizon);
  ctx.closePath();
  ctx.fill();

  // ---------- BARE TREE LINE ----------
  ctx.strokeStyle = 'rgba(70,60,48,0.6)';
  for (let i = 0; i < 26; i++) {
    const tx = rnd() * W;
    const base = horizon - 6 - rnd() * 4;
    const th = 14 + rnd() * 22;
    ctx.lineWidth = 1 + rnd() * 0.8;
    ctx.beginPath();
    ctx.moveTo(tx, base);
    ctx.lineTo(tx + (rnd() - 0.5) * 3, base - th);
    ctx.stroke();
    const branches = 3 + Math.floor(rnd() * 4);
    ctx.lineWidth = 0.6;
    for (let b = 0; b < branches; b++) {
      const by = base - th * (0.4 + rnd() * 0.6);
      const dir = rnd() < 0.5 ? -1 : 1;
      const len = 4 + rnd() * 8;
      ctx.beginPath();
      ctx.moveTo(tx, by);
      ctx.lineTo(tx + dir * len, by - len * (0.4 + rnd() * 0.6));
      ctx.stroke();
    }
  }

  // ---------- GROUND ----------
  const ground = ctx.createLinearGradient(0, horizon, 0, H);
  ground.addColorStop(0, '#b29c72');
  ground.addColorStop(0.4, '#9a7c4c');
  ground.addColorStop(1, '#5c4428');
  ctx.fillStyle = ground;
  ctx.fillRect(0, horizon, W, H - horizon);

  // Plow furrows in perspective
  for (let i = 0; i < 40; i++) {
    const t = Math.pow(i / 40, 1.9);
    const y = horizon + (H - horizon) * t;
    ctx.strokeStyle = `rgba(60,40,20,${0.08 + t * 0.12})`;
    ctx.lineWidth = 0.5 + t * 2;
    ctx.beginPath();
    ctx.moveTo(0, y + rnd() * 0.5);
    ctx.lineTo(W, y - rnd() * 0.5);
    ctx.stroke();
  }

  // Scattered stubble / soil specks
  for (let i = 0; i < 350; i++) {
    const t = Math.pow(rnd(), 0.6);
    const y = horizon + 4 + t * (H - horizon);
    const x = rnd() * W;
    ctx.fillStyle = rnd() < 0.5
      ? `rgba(80,58,30,${0.2 + rnd() * 0.3})`
      : `rgba(200,170,110,${0.2 + rnd() * 0.3})`;
    ctx.fillRect(x, y, 1 + t * 2, 1 + t);
  }

  // ---------- WHEAT STALKS ----------
  const palette = ['#c9a24a', '#b8893a', '#d9bd78', '#a57a35', '#8a6a35', '#cfae5e', '#bf9a48'];
  const stalks = [];
  const count = 1100;
  for (let i = 0; i < count; i++) {
    const d = Math.pow(rnd(), 1.4); // 0 = far, 1 = near
    const baseY = horizon + 3 + d * (H - horizon + 30);
    const scale = 0.3 + d * 1.5;
    stalks.push({
      d,
      x: rnd() * (W + 120) - 60,
      y: baseY,
      scale,
      height: (55 + rnd() * 35) * scale,
      lean: (rnd() - 0.5) * 22 * scale + Math.sin(i * 0.37) * 4 * scale,
      curl: (rnd() - 0.5) * 10 * scale,
      color: palette[Math.floor(rnd() * palette.length)],
      earLen: (9 + rnd() * 4) * scale,
      hasLeaf: rnd() < 0.35
    });
  }
  stalks.sort((a, b) => a.d - b.d);

  const drawStalk = (s) => {
    const { x, y, scale, height, lean, curl } = s;
    const tipX = x + lean;
    const tipY = y - height;
    const ctrlX = x + lean * 0.25 + curl;
    const ctrlY = y - height * 0.6;

    // Fade distant stalks toward haze color
    const haze = Math.pow(1 - s.d, 1.6) * 0.55;
    const col = mixHex(s.color, '#e6dcc0', haze);

    // Stem
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(0.35, 0.9 * scale);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(ctrlX, ctrlY, tipX, tipY);
    ctx.stroke();

    // Leaf blade (occasional, mostly near)
    if (s.hasLeaf && s.d > 0.3) {
      const side = rnd() < 0.5 ? -1 : 1;
      const lx = x + side * (6 + rnd() * 8) * scale;
      const ly = y - height * (0.2 + rnd() * 0.3);
      ctx.strokeStyle = mixHex('#9c9a52', '#e6dcc0', haze * 0.8);
      ctx.lineWidth = Math.max(0.6, 1.8 * scale);
      ctx.beginPath();
      ctx.moveTo(x, y - height * 0.05);
      ctx.quadraticCurveTo(lx, ly - 4 * scale, lx + side * 8 * scale, ly + 10 * scale);
      ctx.stroke();
    }

    // Ear / head with spikelets
    const dx = tipX - ctrlX;
    const dy = tipY - ctrlY;
    const ang = Math.atan2(dy, dx);
    const earLen = s.earLen;
    const earW = Math.max(0.7, 2.2 * scale);
    ctx.save();
    ctx.translate(tipX, tipY);
    ctx.rotate(ang + Math.PI / 2);
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.ellipse(0, -earLen / 2, earW, earLen / 2, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = mixHex(s.color, '#8a6a35', 0.3 + haze * 0.5);
    ctx.lineWidth = Math.max(0.3, 0.6 * scale);
    const n = 5;
    for (let k = 0; k <= n; k++) {
      const yy = -earLen * (k / n) + earLen * 0.05;
      const sd = k % 2 === 0 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(0, yy);
      ctx.lineTo(sd * earW * 2.2, yy - earLen * 0.08);
      ctx.stroke();
    }
    ctx.restore();
  };

  stalks.forEach(drawStalk);

  // ---------- OUT-OF-FOCUS FOREGROUND STALKS ----------
  ctx.save();
  ctx.filter = 'blur(2px)';
  ctx.globalAlpha = 0.55;
  for (let i = 0; i < 16; i++) {
    const s = {
      d: 1,
      x: rnd() * (W + 80) - 40,
      y: H + 10 + rnd() * 20,
      scale: 2.6 + rnd() * 0.8,
      height: 120 + rnd() * 40,
      lean: (rnd() - 0.5) * 40,
      curl: (rnd() - 0.5) * 14,
      color: palette[Math.floor(rnd() * palette.length)],
      earLen: 20 + rnd() * 5,
      hasLeaf: rnd() < 0.5
    };
    drawStalk(s);
  }
  ctx.restore();

  // ---------- FALLEN LEAVES / DRIFTING DRY DEBRIS ----------
  for (let i = 0; i < 40; i++) {
    const t = Math.pow(rnd(), 0.8);
    const y = horizon + 10 + t * (H - horizon - 20);
    const x = rnd() * W;
    const size = 1.5 + t * 3;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rnd() * Math.PI);
    ctx.fillStyle = rnd() < 0.5 ? 'rgba(140,80,35,0.7)' : 'rgba(170,135,60,0.7)';
    ctx.beginPath();
    ctx.ellipse(0, 0, size, size * 0.45, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // ---------- ATMOSPHERE: low-angle haze over the field ----------
  const haze = ctx.createLinearGradient(0, horizon - 10, 0, horizon + 60);
  haze.addColorStop(0, 'rgba(235,225,200,0.45)');
  haze.addColorStop(1, 'rgba(235,225,200,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, horizon - 10, W, 70);

  // Warm light grading
  ctx.globalCompositeOperation = 'soft-light';
  const warm = ctx.createLinearGradient(0, 0, W, H);
  warm.addColorStop(0, 'rgba(255,210,140,0.35)');
  warm.addColorStop(1, 'rgba(120,90,50,0.25)');
  ctx.fillStyle = warm;
  ctx.fillRect(0, 0, W, H);
  ctx.globalCompositeOperation = 'source-over';

  // Vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.3, W / 2, H / 2, H * 0.75);
  vig.addColorStop(0, 'rgba(40,25,10,0)');
  vig.addColorStop(1, 'rgba(40,25,10,0.38)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Film grain
  for (let i = 0; i < 2500; i++) {
    ctx.fillStyle = rnd() < 0.5
      ? `rgba(255,255,255,${rnd() * 0.05})`
      : `rgba(0,0,0,${rnd() * 0.06})`;
    ctx.fillRect(rnd() * W, rnd() * H, 1, 1);
  }

  return stage;
}