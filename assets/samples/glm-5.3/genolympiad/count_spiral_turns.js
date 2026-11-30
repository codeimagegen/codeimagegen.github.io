async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size; canvas.height = size;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Cork board background
  const bg = ctx.createLinearGradient(0, 0, size, size);
  bg.addColorStop(0, '#c89b6a');
  bg.addColorStop(0.5, '#b98a58');
  bg.addColorStop(1, '#a87c4e');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, size, size);

  // Cork grain texture
  const grain = document.createElement('canvas');
  grain.width = size; grain.height = size;
  const gctx = grain.getContext('2d');
  for (let i = 0; i < 9000; i++) {
    const x = Math.random() * size, y = Math.random() * size;
    const r = Math.random() * 2 + 0.4;
    const shade = Math.random();
    gctx.fillStyle = shade > 0.5
      ? `rgba(90,60,30,${0.04 + Math.random() * 0.08})`
      : `rgba(230,200,160,${0.04 + Math.random() * 0.08})`;
    gctx.beginPath();
    gctx.ellipse(x, y, r * (0.6 + Math.random()), r, Math.random() * Math.PI, 0, Math.PI * 2);
    gctx.fill();
  }
  // long fibers
  for (let i = 0; i < 300; i++) {
    gctx.strokeStyle = `rgba(80,52,26,${0.03 + Math.random() * 0.05})`;
    gctx.lineWidth = 0.5 + Math.random();
    const x = Math.random() * size, y = Math.random() * size;
    gctx.beginPath();
    gctx.moveTo(x, y);
    gctx.quadraticCurveTo(x + (Math.random() - 0.5) * 60, y + (Math.random() - 0.5) * 60,
                           x + (Math.random() - 0.5) * 90, y + (Math.random() - 0.5) * 90);
    gctx.stroke();
  }
  ctx.drawImage(grain, 0, 0);

  // Lighting vignette
  const light = ctx.createRadialGradient(160, 130, 40, 256, 256, 400);
  light.addColorStop(0, 'rgba(255,240,210,0.18)');
  light.addColorStop(0.6, 'rgba(0,0,0,0)');
  light.addColorStop(1, 'rgba(0,0,0,0.35)');
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, size, size);

  // Spiral parameters: EXACTLY 3 turns, 7 objects per turn = 21 objects
  const cx = 256, cy = 256;
  const turns = 3, perTurn = 7;
  const total = turns * perTurn; // 21
  const rStart = 48, rEnd = 205;
  const startAngle = -Math.PI / 2;

  // Draw spiral guide line (string)
  ctx.save();
  ctx.strokeStyle = 'rgba(240,235,220,0.75)';
  ctx.lineWidth = 2.5;
  ctx.shadowColor = 'rgba(0,0,0,0.4)';
  ctx.shadowBlur = 4;
  ctx.shadowOffsetY = 2;
  ctx.beginPath();
  const steps = 600;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const ang = startAngle + t * turns * Math.PI * 2;
    const rad = rStart + (rEnd - rStart) * t;
    const x = cx + rad * Math.cos(ang);
    const y = cy + rad * Math.sin(ang);
    if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
  }
  ctx.stroke();
  ctx.restore();

  // Draw 21 pins along the spiral
  for (let i = 0; i < total; i++) {
    const t = i / (total - 1);
    const ang = startAngle + t * turns * Math.PI * 2;
    const rad = rStart + (rEnd - rStart) * t;
    const x = cx + rad * Math.cos(ang);
    const y = cy + rad * Math.sin(ang);

    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.35)';
    ctx.beginPath();
    ctx.ellipse(x + 4, y + 6, 10, 6, 0, 0, Math.PI * 2);
    ctx.filter = 'blur(2px)';
    ctx.fill();
    ctx.filter = 'none';

    // pin body (blue spherical head on metal needle)
    // needle
    const grad = ctx.createLinearGradient(x - 6, y - 6, x + 6, y + 6);
    ctx.strokeStyle = '#c8ccd2';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x + 3, y + 4);
    ctx.lineTo(x - 1, y - 2);
    ctx.stroke();

    // blue head with glossy highlight
    const hr = 11;
    const head = ctx.createRadialGradient(x - 4, y - 5, 2, x, y, hr);
    head.addColorStop(0, '#8ec8ff');
    head.addColorStop(0.4, '#3f7fd0');
    head.addColorStop(1, '#1b4a8f');
    ctx.fillStyle = head;
    ctx.beginPath();
    ctx.arc(x, y, hr, 0, Math.PI * 2);
    ctx.fill();

    // specular highlight
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.ellipse(x - 4, y - 5, 3, 2, -0.6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.arc(x + 3, y + 4, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}