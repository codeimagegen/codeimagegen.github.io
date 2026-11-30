async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky background
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#cfe3f0');
  sky.addColorStop(1, '#e9eff2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // soft clouds
  function cloud(x, y, s) {
    ctx.save();
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    ctx.beginPath();
    for (let i = 0; i < 6; i++) {
      const a = i / 6 * Math.PI * 2;
      ctx.arc(x + Math.cos(a) * s * 0.9, y + Math.sin(a) * s * 0.4, s * (0.6 + 0.3 * Math.sin(i * 2.3)), 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.restore();
  }
  cloud(110, 80, 28); cloud(380, 60, 34); cloud(300, 130, 20);

  // ground
  ctx.fillStyle = '#b8c4b0';
  ctx.fillRect(0, H - 60, W, 60);
  ctx.fillStyle = '#a5b29c';
  ctx.fillRect(0, H - 60, W, 6);

  // seeded random
  let seed = 7;
  const rnd = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };

  function umbrella(cx, cy, r, tilt, hue, depth) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.globalAlpha = depth;

    const ribs = 8;
    const sag = r * 0.28;

    // pole
    ctx.strokeStyle = '#6b5a48';
    ctx.lineWidth = Math.max(2, r * 0.045);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(r * 0.9, r * 1.35);
    ctx.stroke();

    // canopy: scalloped segments
    for (let i = 0; i < ribs; i++) {
      const a0 = Math.PI + (i / ribs) * Math.PI;
      const a1 = Math.PI + ((i + 1) / ribs) * Math.PI;
      const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r * 0.62;
      const x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r * 0.62;
      // segment gradient
      const g = ctx.createLinearGradient(x0, y0 - r, x1, y1);
      const l = 30 + (i % 2) * 14;
      g.addColorStop(0, `hsl(${hue},65%,${l + 18}%)`);
      g.addColorStop(1, `hsl(${hue},70%,${l}%)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(x0, y0);
      // scalloped bottom edge
      const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
      ctx.quadraticCurveTo(mx, my + sag, x1, y1);
      ctx.closePath();
      ctx.fill();
      // rib line
      ctx.strokeStyle = 'rgba(20,40,80,0.35)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.55);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

    // top finial
    ctx.strokeStyle = '#3a3a3a';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.55);
    ctx.lineTo(0, -r * 0.75);
    ctx.stroke();
    ctx.fillStyle = '#3a3a3a';
    ctx.beginPath();
    ctx.arc(0, -r * 0.78, r * 0.05, 0, Math.PI * 2);
    ctx.fill();

    // curved handle
    ctx.strokeStyle = '#6b5a48';
    ctx.lineWidth = Math.max(2, r * 0.045);
    ctx.beginPath();
    ctx.moveTo(r * 0.9, r * 1.35);
    ctx.quadraticCurveTo(r * 1.25, r * 1.5, r * 1.05, r * 1.75);
    ctx.stroke();

    ctx.restore();
  }

  // back row (smaller, faded)
  umbrella(90, 300, 52, -0.15, 212, 0.55);
  umbrella(420, 290, 55, 0.18, 216, 0.5);
  umbrella(300, 250, 45, 0.08, 210, 0.45);
  // middle row
  umbrella(200, 340, 70, -0.08, 214, 0.85);
  umbrella(350, 360, 68, 0.12, 208, 0.8);
  // front row
  umbrella(120, 430, 95, -0.06, 212, 1);
  umbrella(300, 445, 92, 0.1, 220, 1);

  // shadows on ground
  ctx.fillStyle = 'rgba(60,70,60,0.18)';
  [[120, 470], [300, 480], [200, 400], [350, 420], [90, 360], [420, 350], [300, 310]].forEach(([x, y]) => {
    ctx.beginPath();
    ctx.ellipse(x, y, 40, 8, 0, 0, Math.PI * 2);
    ctx.fill();
  });
}