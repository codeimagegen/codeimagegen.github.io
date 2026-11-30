async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // --- Sky gradient (deep arctic night) ---
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.75);
  sky.addColorStop(0, '#02040f');
  sky.addColorStop(0.45, '#071528');
  sky.addColorStop(0.8, '#0d2438');
  sky.addColorStop(1, '#123044');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // --- Stars ---
  const rand = (seed => () => (seed = (seed * 16807) % 2147483647) / 2147483647)(123456789);
  for (let i = 0; i < 350; i++) {
    const x = rand() * W, y = rand() * H * 0.7;
    const r = rand() * 1.3 + 0.2;
    const a = rand() * 0.7 + 0.2;
    ctx.fillStyle = `rgba(255,255,255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  // a few brighter stars with glow
  for (let i = 0; i < 12; i++) {
    const x = rand() * W, y = rand() * H * 0.5;
    const g = ctx.createRadialGradient(x, y, 0, x, y, 6);
    g.addColorStop(0, 'rgba(255,255,255,0.95)');
    g.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, 6, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Aurora borealis (layered flowing bands) ---
  function auroraBand(yBase, amp, width, color, alpha, phase, freq) {
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.beginPath();
    const pts = [];
    for (let x = -40; x <= W + 40; x += 8) {
      const t = x / W;
      const y = yBase
        + Math.sin(t * freq + phase) * amp
        + Math.sin(t * freq * 2.3 + phase * 1.7) * amp * 0.45
        + Math.sin(t * freq * 4.1 + phase * 0.6) * amp * 0.18;
      pts.push([x, y]);
    }
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (const [x, y] of pts) ctx.lineTo(x, y);
    for (let i = pts.length - 1; i >= 0; i--) {
      ctx.lineTo(pts[i][0], pts[i][1] + width);
    }
    ctx.closePath();
    const grad = ctx.createLinearGradient(0, yBase - amp, 0, yBase + width + amp);
    grad.addColorStop(0, `rgba(${color},${alpha})`);
    grad.addColorStop(0.35, `rgba(${color},${alpha * 0.55})`);
    grad.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = grad;
    ctx.shadowColor = `rgba(${color},0.8)`;
    ctx.shadowBlur = 25;
    ctx.fill();
    ctx.restore();
  }
  auroraBand(110, 34, 90, '60,255,170', 0.30, 0.0, 3.1);
  auroraBand(150, 26, 60, '120,255,220', 0.22, 2.2, 2.4);
  auroraBand(80, 40, 50, '140,120,255', 0.16, 4.0, 2.0);
  auroraBand(190, 20, 45, '60,255,170', 0.14, 1.1, 3.6);

  // vertical aurora rays
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 20; i++) {
    const x = rand() * W;
    const g = ctx.createLinearGradient(x, 40, x, 260);
    const a = rand() * 0.06 + 0.02;
    g.addColorStop(0, `rgba(90,255,180,${a})`);
    g.addColorStop(1, 'rgba(90,255,180,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x, 40, rand() * 10 + 3, 220);
  }
  ctx.restore();

  // --- Distant hills / ice ridge ---
  ctx.fillStyle = '#0a1a2b';
  ctx.beginPath();
  ctx.moveTo(0, H * 0.62);
  for (let x = 0; x <= W; x += 16) {
    const y = H * 0.62 + Math.sin(x * 0.015) * 14 + Math.sin(x * 0.05 + 2) * 5;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // --- Snow ground ---
  const snowGrad = ctx.createLinearGradient(0, H * 0.68, 0, H);
  snowGrad.addColorStop(0, '#8fa8bd');
  snowGrad.addColorStop(0.3, '#6d8aa5');
  snowGrad.addColorStop(1, '#3d5570');
  ctx.fillStyle = snowGrad;
  ctx.beginPath();
  ctx.moveTo(0, H * 0.7);
  for (let x = 0; x <= W; x += 12) {
    const y = H * 0.7 + Math.sin(x * 0.02 + 1) * 6 + Math.sin(x * 0.007) * 9;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();

  // aurora reflection on snow
  ctx.save();
  ctx.globalAlpha = 0.08;
  ctx.fillStyle = '#5fffb0';
  ctx.fillRect(0, H * 0.72, W, H * 0.28);
  ctx.restore();

  // --- Igloo (right of center) ---
  const gx = 360, gy = H * 0.78, gr = 95;
  // warm glow behind igloo
  const glow = ctx.createRadialGradient(gx, gy - 25, 10, gx, gy - 25, 190);
  glow.addColorStop(0, 'rgba(255,190,90,0.45)');
  glow.addColorStop(0.4, 'rgba(255,170,70,0.18)');
  glow.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(gx, gy - 25, 190, 0, Math.PI * 2);
  ctx.fill();

  // igloo dome
  ctx.save();
  ctx.beginPath();
  ctx.arc(gx, gy, gr, Math.PI, 0);
  ctx.closePath();
  const ig = ctx.createLinearGradient(gx - gr, gy, gx + gr, gy);
  ig.addColorStop(0, '#5b7288');
  ig.addColorStop(0.4, '#8da8bf');
  ig.addColorStop(0.75, '#d8b98a');
  ig.addColorStop(1, '#a58256');
  ctx.fillStyle = ig;
  ctx.fill();
  // ice block lines
  ctx.clip();
  ctx.strokeStyle = 'rgba(30,50,70,0.35)';
  ctx.lineWidth = 1.5;
  for (let r = gr * 0.3; r < gr; r += gr * 0.22) {
    ctx.beginPath();
    ctx.arc(gx, gy, r, Math.PI, 0);
    ctx.stroke();
  }
  for (let a = Math.PI + 0.3; a < Math.PI * 2 - 0.3; a += 0.28) {
    ctx.beginPath();
    ctx.moveTo(gx, gy);
    ctx.lineTo(gx + Math.cos(a) * gr, gy + Math.sin(a) * gr);
    ctx.stroke();
  }
  ctx.restore();

  // entrance tunnel
  ctx.fillStyle = '#2a1c10';
  ctx.beginPath();
  ctx.moveTo(gx - gr - 4, gy);
  ctx.quadraticCurveTo(gx - gr - 26, gy - 4, gx - gr - 22, gy - 34);
  ctx.lineTo(gx - gr + 6, gy - 30);
  ctx.quadraticCurveTo(gx - gr + 2, gy - 8, gx - gr + 12, gy);
  ctx.closePath();
  ctx.fill();
  // warm light spilling from entrance
  const entGlow = ctx.createRadialGradient(gx - gr - 14, gy - 16, 2, gx - gr - 14, gy - 16, 70);
  entGlow.addColorStop(0, 'rgba(255,200,110,0.75)');
  entGlow.addColorStop(1, 'rgba(255,200,110,0)');
  ctx.fillStyle = entGlow;
  ctx.beginPath();
  ctx.arc(gx - gr - 14, gy - 16, 70, 0, Math.PI * 2);
  ctx.fill();
  // light pool on snow
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  const pool = ctx.createRadialGradient(gx - gr - 16, gy + 6, 4, gx - gr - 16, gy + 6, 80);
  pool.addColorStop(0, 'rgba(255,190,100,0.35)');
  pool.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = pool;
  ctx.beginPath();
  ctx.ellipse(gx - gr - 16, gy + 12, 90, 22, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // --- Solitary figure (silhouette, left of igloo, facing it) ---
  const fx = 165, fy = H * 0.85;
  ctx.save();
  ctx.fillStyle = '#0b1420';
  // legs
  ctx.beginPath();
  ctx.moveTo(fx - 7, fy);
  ctx.lineTo(fx - 3, fy - 34);
  ctx.lineTo(fx + 3, fy - 34);
  ctx.lineTo(fx + 7, fy);
  ctx.closePath();
  ctx.fill();
  // torso / heavy parka
  ctx.beginPath();
  ctx.moveTo(fx - 9, fy - 32);
  ctx.quadraticCurveTo(fx - 12, fy - 58, fx - 6, fy - 62);
  ctx.lineTo(fx + 6, fy - 62);
  ctx.quadraticCurveTo(fx + 12, fy - 58, fx + 9, fy - 32);
  ctx.closePath();
  ctx.fill();
  // head with hood
  ctx.beginPath();
  ctx.arc(fx, fy - 70, 7, 0, Math.PI * 2);
  ctx.fill();
  // rim of warm light on figure edge facing igloo
  ctx.strokeStyle = 'rgba(255,200,120,0.55)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(fx + 9, fy - 32);
  ctx.quadraticCurveTo(fx + 12, fy - 55, fx + 6, fy - 62);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(fx, fy - 70, 7, -0.9, 0.9);
  ctx.stroke();
  ctx.restore();
  // figure's shadow on snow
  ctx.fillStyle = 'rgba(10,20,35,0.4)';
  ctx.beginPath();
  ctx.ellipse(fx - 12, fy + 2, 26, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // --- Snow sparkle on ground ---
  for (let i = 0; i < 120; i++) {
    const x = rand() * W, y = H * 0.7 + rand() * H * 0.3;
    ctx.fillStyle = `rgba(255,255,255,${rand() * 0.4 + 0.05})`;
    ctx.fillRect(x, y, 1.5, 1.5);
  }

  // --- Falling snow ---
  for (let i = 0; i < 180; i++) {
    const x = rand() * W, y = rand() * H;
    const r = rand() * 1.6 + 0.4;
    ctx.fillStyle = `rgba(255,255,255,${rand() * 0.5 + 0.2})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // --- Vignette ---
  const vig = ctx.createRadialGradient(W / 2, H / 2, W * 0.35, W / 2, H / 2, W * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.45)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  return canvas;
}