async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.borderRadius = '8px';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---- static background ----
  const bg = document.createElement('canvas');
  bg.width = 512; bg.height = 512;
  const b = bg.getContext('2d');

  // Sky: pale late-autumn gradient
  const sky = b.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, '#9db4c4');
  sky.addColorStop(0.55, '#c9c2ac');
  sky.addColorStop(1, '#e0cba6');
  b.fillStyle = sky;
  b.fillRect(0, 0, 512, 320);

  // Sun, hazy
  const sun = b.createRadialGradient(390, 90, 10, 390, 90, 90);
  sun.addColorStop(0, 'rgba(255,240,210,0.95)');
  sun.addColorStop(0.3, 'rgba(255,235,200,0.55)');
  sun.addColorStop(1, 'rgba(255,235,200,0)');
  b.fillStyle = sun;
  b.beginPath(); b.arc(390, 90, 90, 0, Math.PI * 2); b.fill();
  b.fillStyle = 'rgba(255,248,225,0.9)';
  b.beginPath(); b.arc(390, 90, 26, 0, Math.PI * 2); b.fill();

  // Clouds
  function cloud(x, y, s, a) {
    b.fillStyle = `rgba(235,228,215,${a})`;
    b.beginPath();
    b.ellipse(x, y, 60*s, 14*s, 0, 0, Math.PI*2);
    b.ellipse(x+40*s, y+6*s, 45*s, 11*s, 0, 0, Math.PI*2);
    b.ellipse(x-45*s, y+8*s, 40*s, 10*s, 0, 0, Math.PI*2);
    b.fill();
  }
  cloud(110, 70, 1, 0.55);
  cloud(300, 130, 0.7, 0.4);
  cloud(430, 180, 0.5, 0.3);

  // Distant treeline
  b.fillStyle = '#6b5d43';
  for (let x = -10; x < 530; x += 14) {
    const h = 26 + Math.sin(x*0.07)*10 + Math.sin(x*0.23)*6;
    b.beginPath();
    b.ellipse(x, 318 - h/2, 16, h/2 + 6, 0, 0, Math.PI*2);
    b.fill();
  }
  b.fillStyle = '#7a6a4c';
  b.fillRect(0, 314, 512, 8);

  // Field base
  const field = b.createLinearGradient(0, 318, 0, 512);
  field.addColorStop(0, '#b08a4a');
  field.addColorStop(0.5, '#c19a54');
  field.addColorStop(1, '#8a6a38');
  b.fillStyle = field;
  b.fillRect(0, 318, 512, 194);

  // ---- wheat stalks ----
  const stalks = [];
  for (let i = 0; i < 260; i++) {
    const depth = Math.random();
    stalks.push({
      x: Math.random() * 512,
      y: 318 + depth * 194,
      h: 28 + depth * 55 + Math.random() * 14,
      lean: (Math.random() - 0.5) * 0.5,
      phase: Math.random() * Math.PI * 2,
      shade: 0.8 + Math.random() * 0.4,
      depth
    });
  }
  stalks.sort((a, c) => a.y - c.y);

  // fallen leaves
  const leaves = [];
  for (let i = 0; i < 14; i++) {
    leaves.push({
      x: Math.random() * 512,
      y: Math.random() * 400,
      s: 4 + Math.random() * 5,
      vy: 0.3 + Math.random() * 0.6,
      vx: (Math.random() - 0.3) * 0.8,
      rot: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.04,
      color: ['#a8542a', '#c07a30', '#8a4a20', '#b8652f'][i % 4]
    });
  }

  function drawStalk(s, t) {
    const sway = Math.sin(t * 0.0012 + s.phase + s.x * 0.01) * (4 + s.depth * 10);
    const x2 = s.x + s.lean * s.h * 0.4 + sway;
    const y2 = s.y - s.h;
    const shade = s.shade;

    // stem
    ctx.strokeStyle = `rgba(${110*shade|0},${86*shade|0},${44*shade|0},0.95)`;
    ctx.lineWidth = 1 + s.depth * 1.2;
    ctx.beginPath();
    ctx.moveTo(s.x, s.y);
    ctx.quadraticCurveTo(s.x + (x2 - s.x) * 0.3, s.y - s.h * 0.6, x2, y2);
    ctx.stroke();

    // head (grain spike)
    const g = 1 + s.depth;
    for (let k = 0; k < 6; k++) {
      const p = k / 5;
      const gx = x2 + sway * 0.3 * p + (k % 2 ? 2.5*g : -2.5*g);
      const gy = y2 + p * 11 * g;
      ctx.fillStyle = `rgba(${196*shade|0},${158*shade|0},${80*shade|0},0.95)`;
      ctx.beginPath();
      ctx.ellipse(gx, gy, 2.2*g, 4.2*g, (k % 2 ? 0.5 : -0.5) + sway * 0.02, 0, Math.PI * 2);
      ctx.fill();
    }
    // awns
    ctx.strokeStyle = `rgba(${180*shade|0},${150*shade|0},${90*shade|0},0.6)`;
    ctx.lineWidth = 0.6;
    for (let k = -1; k <= 1; k += 2) {
      ctx.beginPath();
      ctx.moveTo(x2, y2);
      ctx.lineTo(x2 + k * 6 * g + sway * 0.4, y2 - 9 * g);
      ctx.stroke();
    }
  }

  function drawLeaf(l) {
    ctx.save();
    ctx.translate(l.x, l.y);
    ctx.rotate(l.rot);
    ctx.fillStyle = l.color;
    ctx.globalAlpha = 0.85;
    ctx.beginPath();
    ctx.ellipse(0, 0, l.s, l.s * 0.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.globalAlpha = 1;
  }

  function frame(t) {
    ctx.drawImage(bg, 0, 0);
    for (const s of stalks) drawStalk(s, t);
    for (const l of leaves) {
      l.y += l.vy; l.x += l.vx; l.rot += l.vr;
      if (l.y > 500) { l.y = -10; l.x = Math.random() * 512; }
      if (l.x > 520) l.x = -10;
      drawLeaf(l);
    }
    // warm haze near horizon
    const haze = ctx.createLinearGradient(0, 300, 0, 400);
    haze.addColorStop(0, 'rgba(230,205,160,0.25)');
    haze.addColorStop(1, 'rgba(230,205,160,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 300, 512, 100);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}