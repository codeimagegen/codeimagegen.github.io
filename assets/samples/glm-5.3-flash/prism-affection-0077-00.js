async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Noise helpers
  function rand(seed) { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
  const rnd = rand(42);

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.72);
  sky.addColorStop(0, '#02030f');
  sky.addColorStop(0.45, '#08122b');
  sky.addColorStop(0.8, '#0d1e3f');
  sky.addColorStop(1, '#12284a');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Stars
  for (let i = 0; i < 340; i++) {
    const x = rnd() * W, y = rnd() * H * 0.68;
    const r = rnd() * 1.1 + 0.2, a = 0.25 + rnd() * 0.75;
    ctx.globalAlpha = a;
    ctx.fillStyle = rnd() > 0.9 ? '#cfe0ff' : '#ffffff';
    ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
    if (rnd() > 0.97) {
      ctx.globalAlpha = 0.35;
      ctx.beginPath(); ctx.arc(x, y, r * 4, 0, 7);
      ctx.fillStyle = 'rgba(180,200,255,0.15)'; ctx.fill();
    }
  }
  ctx.globalAlpha = 1;

  // Aurora - layered translucent ribbons
  function aurora(bandY, amp, wavelength, color, alpha, phase) {
    for (let layer = 0; layer < 3; layer++) {
      ctx.beginPath();
      ctx.moveTo(-20, H * 0.05);
      for (let x = -20; x <= W + 20; x += 6) {
        const y = bandY + layer * 18 + Math.sin(x / wavelength + phase + layer * 0.7) * amp
          + Math.sin(x / (wavelength * 2.3) + phase * 1.7) * amp * 0.5;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 20, H * 0.68);
      ctx.lineTo(-20, H * 0.68);
      ctx.closePath();
      const g = ctx.createLinearGradient(0, bandY - 60, 0, bandY + 140);
      g.addColorStop(0, 'rgba(0,0,0,0)');
      g.addColorStop(0.25, color.replace('A', (alpha * 0.7).toFixed(2)));
      g.addColorStop(0.65, color.replace('A', (alpha * 0.25).toFixed(2)));
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.fill();
    }
    // bright lower edge of curtain
    ctx.beginPath();
    for (let x = -20; x <= W + 20; x += 4) {
      const y = bandY + 40 + Math.sin(x / wavelength + phase) * amp + Math.sin(x / (wavelength * 2.3) + phase * 1.7) * amp * 0.5;
      x === -20 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.strokeStyle = color.replace('A', (alpha * 1.1).toFixed(2));
    ctx.lineWidth = 5;
    ctx.filter = 'blur(7px)';
    ctx.stroke();
    ctx.filter = 'none';
  }

  ctx.globalCompositeOperation = 'lighter';
  aurora(120, 34, 90, 'rgba(40,220,150,A)', 0.16, 0.3);
  aurora(160, 26, 130, 'rgba(60,240,190,A)', 0.12, 2.1);
  aurora(90, 40, 70, 'rgba(120,80,220,A)', 0.10, 4.0);
  aurora(210, 20, 110, 'rgba(40,180,255,A)', 0.07, 1.2);
  ctx.globalCompositeOperation = 'source-over';

  // Horizon glow
  const hg = ctx.createLinearGradient(0, H * 0.5, 0, H * 0.72);
  hg.addColorStop(0, 'rgba(20,50,90,0)');
  hg.addColorStop(1, 'rgba(40,90,140,0.28)');
  ctx.fillStyle = hg;
  ctx.fillRect(0, H * 0.5, W, H * 0.22);

  // Snow ground
  const horizon = H * 0.70;
  ctx.beginPath();
  ctx.moveTo(0, horizon);
  for (let x = 0; x <= W; x += 8) {
    ctx.lineTo(x, horizon + Math.sin(x / 60 + 1) * 7 + Math.sin(x / 23) * 3 + (x > 240 && x < 400 ? -4 : 0));
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.closePath();
  const ground = ctx.createLinearGradient(0, horizon, 0, H);
  ground.addColorStop(0, '#b9c8dd');
  ground.addColorStop(0.3, '#8fa4c2');
  ground.addColorStop(1, '#5b6f8e');
  ctx.fillStyle = ground;
  ctx.fill();

  // Snow drifts / shading
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 60; i++) {
    const x = rnd() * W, y = horizon + rnd() * (H - horizon);
    ctx.fillStyle = rnd() > 0.5 ? '#ffffff' : '#4a5d7c';
    ctx.beginPath();
    ctx.ellipse(x, y, 14 + rnd() * 30, 2.5 + rnd() * 4, 0, 0, 7);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Igloo
  const igX = 330, igR = 78, baseY = horizon + 22;
  // glow behind igloo
  const glow = ctx.createRadialGradient(igX, baseY - 25, 5, igX, baseY - 25, 190);
  glow.addColorStop(0, 'rgba(255,225,160,0.55)');
  glow.addColorStop(0.4, 'rgba(255,210,130,0.18)');
  glow.addColorStop(1, 'rgba(255,200,120,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, horizon - 140, W, H - horizon + 140);

  // igloo dome
  const ig = ctx.createLinearGradient(igX - igR, baseY - igR, igX + igR, baseY);
  ig.addColorStop(0, '#dce9f7');
  ig.addColorStop(0.5, '#a9c0dc');
  ig.addColorStop(1, '#7c93b4');
  ctx.beginPath();
  ctx.arc(igX, baseY, igR, Math.PI, 0);
  ctx.closePath();
  ctx.fillStyle = ig;
  ctx.fill();

  // block lines
  ctx.strokeStyle = 'rgba(60,85,120,0.45)';
  ctx.lineWidth = 1.2;
  const rows = 4;
  for (let r = 0; r < rows; r++) {
    const y = baseY - igR + (igR / rows) * (r + 0.5);
    const dy = baseY - y;
    if (dy > igR) continue;
    const half = Math.sqrt(igR * igR - dy * dy);
    ctx.beginPath(); ctx.moveTo(igX - half, y); ctx.lineTo(igX + half, y); ctx.stroke();
    const n = r + 2;
    for (let i = 1; i < n; i++) {
      const x = igX - half + (2 * half / n) * i;
      ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x * 1.02 + igX * -0.02, y - igR / rows * 0.9); ctx.stroke();
    }
  }

  // entrance tunnel
  ctx.beginPath();
  ctx.moveTo(igX - 14, baseY);
  ctx.quadraticCurveTo(igX - 12, baseY - 34, igX, baseY - 36);
  ctx.quadraticCurveTo(igX + 12, baseY - 34, igX + 14, baseY);
  ctx.closePath();
  ctx.fillStyle = '#8fa6c4';
  ctx.fill();

  // doorway opening - warm glow
  const door = ctx.createRadialGradient(igX, baseY - 8, 2, igX, baseY - 8, 40);
  door.addColorStop(0, '#ffe9b0');
  door.addColorStop(0.5, '#f7c76a');
  door.addColorStop(1, '#b8863a');
  ctx.beginPath();
  ctx.moveTo(igX - 11, baseY);
  ctx.quadraticCurveTo(igX - 9, baseY - 26, igX, baseY - 28);
  ctx.quadraticCurveTo(igX + 9, baseY - 26, igX + 11, baseY);
  ctx.closePath();
  ctx.fillStyle = door;
  ctx.fill();

  // warm light pool on snow
  ctx.globalCompositeOperation = 'lighter';
  const pool = ctx.createRadialGradient(igX, baseY + 8, 2, igX, baseY + 8, 70);
  pool.addColorStop(0, 'rgba(255,200,110,0.30)');
  pool.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = pool;
  ctx.beginPath(); ctx.ellipse(igX, baseY + 8, 70, 22, 0, 0, 7); ctx.fill();
  ctx.globalCompositeOperation = 'source-over';

  // snow on igloo top
  ctx.beginPath();
  ctx.arc(igX, baseY, igR, Math.PI, -Math.PI / 2.6);
  ctx.strokeStyle = 'rgba(255,255,255,0.7)';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Figure - standing left of igloo, facing it
  const fx = 175, fy = baseY + 26;
  const figGrad = ctx.createLinearGradient(fx, fy - 60, fx, fy + 20);
  figGrad.addColorStop(0, '#0a0d14');
  figGrad.addColorStop(1, '#1a2233');
  // shadow
  ctx.fillStyle = 'rgba(15,25,45,0.45)';
  ctx.beginPath(); ctx.ellipse(fx + 6, fy + 12, 16, 5, 0, 0, 7); ctx.fill();
  // legs
  ctx.strokeStyle = figGrad; ctx.lineWidth = 5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(fx - 2, fy - 10); ctx.lineTo(fx - 5, fy + 8); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(fx + 2, fy - 10); ctx.lineTo(fx + 4, fy + 8); ctx.stroke();
  // torso (parka)
  ctx.beginPath();
  ctx.moveTo(fx - 8, fy - 38);
  ctx.quadraticCurveTo(fx - 11, fy - 18, fx - 7, fy - 9);
  ctx.lineTo(fx + 7, fy - 9);
  ctx.quadraticCurveTo(fx + 11, fy - 18, fx + 8, fy - 38);
  ctx.quadraticCurveTo(fx, fy - 44, fx - 8, fy - 38);
  ctx.closePath();
  ctx.fillStyle = figGrad;
  ctx.fill();
  // head + hood
  ctx.beginPath(); ctx.arc(fx, fy - 46, 6.5, 0, 7);
  ctx.fillStyle = '#0a0d14'; ctx.fill();
  ctx.beginPath(); ctx.arc(fx, fy - 46, 8.5, Math.PI * 0.9, Math.PI * 2.15);
  ctx.strokeStyle = '#131a28'; ctx.lineWidth = 3; ctx.stroke();
  // rim light from igloo on figure's right side
  ctx.globalCompositeOperation = 'lighter';
  ctx.beginPath(); ctx.moveTo(fx + 7, fy - 9); ctx.quadraticCurveTo(fx + 11, fy - 18, fx + 8, fy - 38);
  ctx.strokeStyle = 'rgba(255,200,120,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.globalCompositeOperation = 'source-over';

  // breath mist
  ctx.globalAlpha = 0.15;
  ctx.fillStyle = '#cfe2ff';
  ctx.beginPath(); ctx.ellipse(fx + 12, fy - 40, 7, 4, 0.3, 0, 7); ctx.fill();
  ctx.globalAlpha = 1;

  // sparkle stars on snow
  ctx.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 45; i++) {
    const x = rnd() * W, y = horizon + 8 + rnd() * (H - horizon - 10);
    ctx.fillStyle = 'rgba(230,240,255,0.5)';
    ctx.fillRect(x, y, 1, 1);
  }
  ctx.globalCompositeOperation = 'source-over';

  // vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(2,4,12,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}