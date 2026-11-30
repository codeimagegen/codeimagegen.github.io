async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W; canvas.height = H;
  canvas.style.cssText = `width:${W}px;height:${H}px;display:block;`;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Sky gradient (cold arctic dusk)
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#a8c4d8');
  sky.addColorStop(0.5, '#cfdde8');
  sky.addColorStop(1, '#e8eef2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Distant low sun glow
  const glow = ctx.createRadialGradient(380, 250, 10, 380, 250, 200);
  glow.addColorStop(0, 'rgba(255,235,215,0.55)');
  glow.addColorStop(1, 'rgba(255,235,215,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Distant hills
  ctx.fillStyle = '#dfe7ec';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.bezierCurveTo(100, 260, 180, 295, 300, 275);
  ctx.bezierCurveTo(400, 260, 460, 290, 512, 270);
  ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.fill();
  ctx.fillStyle = '#d2dde4';
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.bezierCurveTo(150, 300, 320, 340, 512, 310);
  ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.fill();

  // Snow ground
  const ground = ctx.createLinearGradient(0, 320, 0, H);
  ground.addColorStop(0, '#eef4f8');
  ground.addColorStop(1, '#ffffff');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 345);
  ctx.bezierCurveTo(120, 330, 300, 355, 512, 338);
  ctx.lineTo(W, H); ctx.lineTo(0, H);
  ctx.fill();

  // Snow drift shadows
  ctx.strokeStyle = 'rgba(180,200,215,0.35)';
  ctx.lineWidth = 2;
  for (let i = 0; i < 8; i++) {
    const y = 370 + i * 17 + Math.sin(i * 2.3) * 5;
    ctx.beginPath();
    ctx.moveTo(20 + i * 30, y);
    ctx.quadraticCurveTo(W / 2, y + 12, 470 + i * 8, y);
    ctx.stroke();
  }

  // ---- Fox ----
  ctx.save();
  ctx.translate(200, 330);
  ctx.scale(1.05, 1.05);

  const fur = (x, y, r, c1, c2) => {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.4, r * 0.1, x, y, r);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    return g;
  };

  // Shadow under fox
  const sh = ctx.createRadialGradient(0, 95, 5, 0, 95, 130);
  sh.addColorStop(0, 'rgba(160,180,200,0.5)');
  sh.addColorStop(1, 'rgba(160,180,200,0)');
  ctx.fillStyle = sh;
  ctx.beginPath();
  ctx.ellipse(0, 95, 135, 22, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tail (big fluffy, behind body)
  ctx.fillStyle = fur(120, 60, 55, '#ffffff', '#dfe6ec');
  ctx.beginPath();
  ctx.moveTo(70, 45);
  ctx.bezierCurveTo(130, 10, 190, 20, 195, 60);
  ctx.bezierCurveTo(200, 100, 150, 90, 105, 85);
  ctx.closePath();
  ctx.fill();
  // tail tip gray
  ctx.fillStyle = '#c9d2da';
  ctx.beginPath();
  ctx.ellipse(190, 55, 18, 25, -0.4, 0, Math.PI * 2);
  ctx.fill();
  // tail fur strokes
  ctx.strokeStyle = 'rgba(210,220,230,0.6)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 10; i++) {
    ctx.beginPath();
    ctx.moveTo(75 + i * 8, 35 + Math.sin(i) * 8);
    ctx.quadraticCurveTo(110 + i * 8, 45 + Math.sin(i * 1.3) * 10, 150 + i * 4, 55);
    ctx.stroke();
  }

  // Back legs
  ctx.fillStyle = '#e4eaf0';
  ctx.beginPath();
  ctx.roundRect(20, 60, 26, 55, 12);
  ctx.fill();
  ctx.beginPath();
  ctx.roundRect(70, 60, 26, 55, 12);
  ctx.fill();
  // paws
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(33, 115, 17, 8, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(83, 115, 17, 8, 0, 0, Math.PI * 2); ctx.fill();

  // Body
  ctx.fillStyle = fur(55, 45, 60, '#ffffff', '#e2e9ef');
  ctx.beginPath();
  ctx.moveTo(0, 25);
  ctx.bezierCurveTo(-30, 15, -45, 55, -35, 90);
  ctx.bezierCurveTo(-20, 110, 40, 108, 75, 85);
  ctx.bezierCurveTo(95, 60, 85, 20, 45, 15);
  ctx.closePath();
  ctx.fill();

  // Front legs
  ctx.fillStyle = fur(10, 70, 30, '#ffffff', '#e8edf2');
  ctx.beginPath(); ctx.roundRect(5, 55, 22, 62, 11); ctx.fill();
  ctx.beginPath(); ctx.roundRect(45, 55, 22, 62, 11); ctx.fill();
  ctx.fillStyle = '#ffffff';
  ctx.beginPath(); ctx.ellipse(16, 117, 16, 7, 0, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(56, 117, 16, 7, 0, 0, Math.PI * 2); ctx.fill();

  // Chest fluff
  ctx.fillStyle = fur(0, 55, 30, '#ffffff', '#f0f4f8');
  ctx.beginPath();
  ctx.ellipse(5, 60, 30, 35, 0.2, 0, Math.PI * 2);
  ctx.fill();
  // fur texture
  ctx.strokeStyle = 'rgba(215,225,235,0.7)';
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 14; i++) {
    const a = -1.2 + i * 0.16;
    ctx.beginPath();
    ctx.moveTo(30 + Math.cos(a) * 30, 30 + Math.sin(a) * 20);
    ctx.lineTo(45 + Math.cos(a) * 42, 45 + Math.sin(a) * 32);
    ctx.stroke();
  }

  // Head
  ctx.fillStyle = fur(20, -15, 38, '#ffffff', '#dfe6ec');
  ctx.beginPath();
  ctx.ellipse(22, -18, 36, 30, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Cheek fluff
  ctx.beginPath();
  ctx.moveTo(-8, -20);
  ctx.quadraticCurveTo(-25, -12, -14, 5);
  ctx.quadraticCurveTo(-2, 12, 15, 5);
  ctx.closePath();
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Ears (triangular, rounded)
  const ear = (ex, rot) => {
    ctx.save();
    ctx.translate(ex, -42);
    ctx.rotate(rot);
    ctx.fillStyle = fur(0, 0, 16, '#ffffff', '#d5dde5');
    ctx.beginPath();
    ctx.moveTo(-13, 14);
    ctx.quadraticCurveTo(-10, -14, 0, -16);
    ctx.quadraticCurveTo(12, -12, 13, 14);
    ctx.closePath();
    ctx.fill();
    // inner ear
    ctx.fillStyle = '#b8c2cc';
    ctx.beginPath();
    ctx.moveTo(-6, 10);
    ctx.quadraticCurveTo(-5, -8, 0, -10);
    ctx.quadraticCurveTo(6, -6, 6, 10);
    ctx.closePath();
    ctx.fill();
    // fur tufts
    ctx.strokeStyle = '#f4f8fb';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-13, 12); ctx.lineTo(-20, 6);
    ctx.moveTo(13, 12); ctx.lineTo(20, 6);
    ctx.stroke();
    ctx.restore();
  };
  ear(5, -0.25);
  ear(42, 0.25);

  // Snout
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(38, -12);
  ctx.quadraticCurveTo(62, -8, 62, 2);
  ctx.quadraticCurveTo(60, 12, 44, 12);
  ctx.closePath();
  ctx.fill();
  // nose
  ctx.fillStyle = '#3a3f45';
  ctx.beginPath();
  ctx.ellipse(60, 1, 5, 4, 0.3, 0, Math.PI * 2);
  ctx.fill();
  // mouth
  ctx.strokeStyle = '#8a929a';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(60, 5);
  ctx.quadraticCurveTo(52, 10, 46, 8);
  ctx.stroke();
  // whiskers
  ctx.strokeStyle = 'rgba(120,130,140,0.5)';
  ctx.lineWidth = 1;
  for (let i = -1; i <= 1; i++) {
    ctx.beginPath();
    ctx.moveTo(55, 3 + i * 3);
    ctx.lineTo(78, -4 + i * 8);
    ctx.stroke();
  }

  // Eyes (dark, glossy)
  const eye = (x, y) => {
    ctx.fillStyle = '#2b2f33';
    ctx.beginPath();
    ctx.ellipse(x, y, 5.5, 6, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.ellipse(x - 1.8, y - 2, 1.8, 2, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  eye(30, -22);
  eye(50, -20);

  // Head shading
  ctx.fillStyle = 'rgba(200,212,224,0.3)';
  ctx.beginPath();
  ctx.ellipse(10, -25, 22, 18, 0.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();

  // ---- Falling snow ----
  const flakes = Array.from({ length: 180 }, () => ({
    x: Math.random() * W,
    y: Math.random() * H,
    r: Math.random() * 2.2 + 0.6,
    s: Math.random() * 0.7 + 0.3,
    w: Math.random() * 0.8 + 0.2,
    p: Math.random() * Math.PI * 2,
  }));

  let t = 0;
  function draw() {
    // redraw scene without sky: just draw flakes on a copy each frame is costly;
    // simpler: draw flakes over and refresh whole static scene from an offscreen canvas.
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(staticCanvas, 0, 0);
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    for (const f of flakes) {
      f.y += f.s * 1.2;
      f.p += 0.02;
      f.x += Math.sin(f.p) * f.w;
      if (f.y > H) { f.y = -5; f.x = Math.random() * W; }
      ctx.beginPath();
      ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
      ctx.fill();
    }
    t += 0.016;
    requestAnimationFrame(draw);
  }

  // Snapshot static scene
  const staticCanvas = document.createElement('canvas');
  staticCanvas.width = W; staticCanvas.height = H;
  staticCanvas.getContext('2d').drawImage(canvas, 0, 0);

  draw();
}