async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.cssText = 'width:512px;height:512px;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for consistency
  let seed = 42;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };
  const R = (a, b) => a + rnd() * (b - a);

  // --- Sky: pale late-autumn, low haze ---
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.55);
  sky.addColorStop(0, '#b8b2a4');
  sky.addColorStop(0.5, '#cfc4ad');
  sky.addColorStop(1, '#ddd0b4');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Low pale sun through haze
  const sunX = W * 0.68, sunY = H * 0.28;
  const sunGlow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 130);
  sunGlow.addColorStop(0, 'rgba(255,246,220,0.9)');
  sunGlow.addColorStop(0.3, 'rgba(250,235,200,0.35)');
  sunGlow.addColorStop(1, 'rgba(250,235,200,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(0, 0, W, H * 0.6);
  ctx.fillStyle = 'rgba(255,250,235,0.85)';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 22, 0, Math.PI * 2);
  ctx.fill();

  // Distant treeline (bare trees, hazy)
  ctx.save();
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 60; i++) {
    const x = R(-20, W + 20);
    const h = R(15, 55);
    const y = H * 0.46;
    ctx.fillStyle = '#6e6858';
    ctx.fillRect(x, y - h, R(1.5, 4), h);
  }
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#7d7663';
  ctx.fillRect(0, H * 0.44, W, H * 0.04);
  ctx.restore();

  // --- Ground: field gradient (stubble / dry earth) ---
  const ground = ctx.createLinearGradient(0, H * 0.46, 0, H);
  ground.addColorStop(0, '#a58f5f');
  ground.addColorStop(0.35, '#b39659');
  ground.addColorStop(0.7, '#8f7440');
  ground.addColorStop(1, '#6b5530');
  ctx.fillStyle = ground;
  ctx.fillRect(0, H * 0.46, W, H * 0.54);

  // Ground texture: scattered earth patches
  for (let i = 0; i < 900; i++) {
    const y = R(H * 0.47, H);
    const persp = (y - H * 0.46) / (H * 0.54); // 0 far -> 1 near
    const x = R(0, W);
    ctx.fillStyle = rnd() < 0.5
      ? `rgba(70,55,30,${R(0.05, 0.2) * persp})`
      : `rgba(220,195,140,${R(0.05, 0.15) * persp})`;
    const s = R(1, 3) * persp + 0.5;
    ctx.fillRect(x, y, s, s * 0.5);
  }

  // Horizon haze band
  const haze = ctx.createLinearGradient(0, H * 0.46, 0, H * 0.62);
  haze.addColorStop(0, 'rgba(225,215,190,0.55)');
  haze.addColorStop(1, 'rgba(225,215,190,0)');
  ctx.fillStyle = haze;
  ctx.fillRect(0, H * 0.46, W, H * 0.16);

  // --- Wheat stalks: drawn far to near ---
  const drawStalk = (x, y, h, lean, color, w, withHead) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    const midX = x + lean * h * 0.35;
    const tipX = x + lean * h;
    ctx.quadraticCurveTo(midX, y - h * 0.6, tipX, y - h);
    ctx.stroke();
    if (withHead) {
      // wheat head: small grain clusters
      ctx.fillStyle = color;
      for (let g = 0; g < 5; g++) {
        const t = g / 4;
        const gx = x + lean * h * (0.7 + t * 0.3);
        const gy = y - h * (0.7 + t * 0.3);
        ctx.beginPath();
        ctx.ellipse(gx, gy, w * 1.4, w * 2.4, lean * 0.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  // Layered field rows
  const rows = [
    { y0: H * 0.49, y1: H * 0.55, n: 500, hMin: 6, hMax: 14, wMin: 0.4, wMax: 0.8, headChance: 0.4, a: 0.5, col: '#8f7a48' },
    { y0: H * 0.55, y1: H * 0.63, n: 400, hMin: 12, hMax: 26, wMin: 0.6, wMax: 1.1, headChance: 0.5, a: 0.65, col: '#9c8248' },
    { y0: H * 0.63, y1: H * 0.74, n: 300, hMin: 22, hMax: 45, wMin: 0.9, wMax: 1.6, headChance: 0.55, a: 0.8, col: '#a98c4e' },
    { y0: H * 0.74, y1: H * 0.85, n: 200, hMin: 40, hMax: 75, wMin: 1.2, wMax: 2.2, headChance: 0.6, a: 0.9, col: '#b89a52' },
    { y0: H * 0.85, y1: H * 0.99, n: 130, hMin: 60, hMax: 110, wMin: 1.6, wMax: 3, headChance: 0.65, a: 1, col: '#c4a455' },
  ];

  for (const row of rows) {
    for (let i = 0; i < row.n; i++) {
      const y = R(row.y0, row.y1);
      const x = R(-30, W + 30);
      const t = (y - row.y0) / (row.y1 - row.y0);
      const h = R(row.hMin, row.hMax) * (0.7 + t * 0.6);
      const lean = R(-0.35, 0.35);
      const w = R(row.wMin, row.wMax);
      const shade = rnd();
      const col = shade < 0.25 ? '#7a6238'
        : shade < 0.5 ? row.col
        : shade < 0.8 ? '#d4b465'
        : '#e0c078';
      ctx.globalAlpha = row.a * R(0.7, 1);
      drawStalk(x, y, h, lean, col, w, rnd() < row.headChance);
    }
  }
  ctx.globalAlpha = 1;

  // Fallen stalks on ground (foreground)
  for (let i = 0; i < 40; i++) {
    const y = R(H * 0.82, H);
    const x = R(0, W);
    const len = R(30, 90);
    const ang = R(-0.15, 0.15);
    ctx.strokeStyle = rnd() < 0.5 ? '#8a7038' : '#b09048';
    ctx.lineWidth = R(1.5, 2.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * Math.cos(ang), y + len * Math.sin(ang) * 0.2);
    ctx.stroke();
  }

  // --- Atmosphere: cool autumn light vignette + mist ---
  const light = ctx.createLinearGradient(W, 0, 0, H);
  light.addColorStop(0, 'rgba(255,240,210,0.18)');
  light.addColorStop(0.5, 'rgba(255,240,210,0)');
  light.addColorStop(1, 'rgba(60,50,40,0.22)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Ground mist wisps
  for (let i = 0; i < 6; i++) {
    const y = R(H * 0.5, H * 0.75);
    const g = ctx.createLinearGradient(0, y - 12, 0, y + 12);
    g.addColorStop(0, 'rgba(230,222,200,0)');
    g.addColorStop(0.5, 'rgba(230,222,200,0.18)');
    g.addColorStop(1, 'rgba(230,222,200,0)');
    ctx.fillStyle = g;
    ctx.fillRect(0, y - 12, W, 24);
  }

  // Vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.4, W / 2, H / 2, H * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(30,25,20,0.28)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // A few falling leaves
  for (let i = 0; i < 14; i++) {
    const x = R(0, W), y = R(0, H);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(R(0, Math.PI * 2));
    ctx.fillStyle = ['rgba(178,110,50,0.8)', 'rgba(190,140,60,0.8)', 'rgba(140,90,40,0.8)'][Math.floor(rnd() * 3)];
    ctx.beginPath();
    ctx.ellipse(0, 0, R(3, 6), R(1.5, 3), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
}