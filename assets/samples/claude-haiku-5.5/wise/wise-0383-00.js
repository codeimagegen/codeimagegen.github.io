async function render(stage) {
  stage.innerHTML = '';

  const W = 512, H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  canvas.style.display = 'block';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');

  // Seeded RNG for reproducible detail
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  };

  // Background: soft clinical studio gradient
  const bg = ctx.createRadialGradient(W / 2, H / 2, 40, W / 2, H / 2, 380);
  bg.addColorStop(0, '#1d2630');
  bg.addColorStop(1, '#070b10');
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Lung outline builder (mirror = true for right lung)
  const buildLung = (mirror) => {
    const X = (x) => (mirror ? W - x : x);
    const p = new Path2D();
    p.moveTo(X(245), 185);
    p.bezierCurveTo(X(200), 170, X(128), 188, X(115), 262);
    p.bezierCurveTo(X(100), 332, X(108), 420, X(150), 456);
    p.bezierCurveTo(X(190), 482, X(226), 462, X(236), 420);
    p.bezierCurveTo(X(246), 372, X(252), 262, X(245), 185);
    p.closePath();
    return p;
  };

  const leftLung = buildLung(false);
  const rightLung = buildLung(true);
  const lungsPath = new Path2D();
  lungsPath.addPath(leftLung);
  lungsPath.addPath(rightLung);

  // Soft drop shadow behind lungs
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.7)';
  ctx.shadowBlur = 30;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = '#000';
  ctx.fill(leftLung);
  ctx.fill(rightLung);
  ctx.restore();

  // Lung tissue fill
  const fillLung = (path, cx) => {
    const g = ctx.createRadialGradient(cx - 30, 260, 20, cx, 300, 190);
    g.addColorStop(0, '#f2b3ad');
    g.addColorStop(0.45, '#e08c88');
    g.addColorStop(0.8, '#b25f5d');
    g.addColorStop(1, '#7a3434');
    ctx.fillStyle = g;
    ctx.fill(path);
  };
  fillLung(leftLung, 170);
  fillLung(rightLung, 342);

  // Alveolar texture (speckled, clipped to lungs)
  ctx.save();
  ctx.clip(lungsPath);
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * W;
    const y = 170 + rnd() * 300;
    if (!ctx.isPointInPath(lungsPath, x, y)) continue;
    const r = 0.8 + rnd() * 2.4;
    const light = rnd() > 0.5;
    ctx.fillStyle = light
      ? `rgba(255,220,210,${0.08 + rnd() * 0.12})`
      : `rgba(90,30,30,${0.06 + rnd() * 0.12})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pulmonary vessels (arteries bluish, veins reddish-purple)
  const vessel = (x, y, a, len, w, depth, color) => {
    if (depth === 0 || w < 0.4) return;
    const x2 = x + Math.cos(a) * len;
    const y2 = y + Math.sin(a) * len;
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      (x + x2) / 2 + (rnd() - 0.5) * 8,
      (y + y2) / 2 + (rnd() - 0.5) * 8,
      x2, y2
    );
    ctx.stroke();
    const spread = 0.35 + rnd() * 0.35;
    vessel(x2, y2, a - spread, len * 0.74, w * 0.68, depth - 1, color);
    vessel(x2, y2, a + spread, len * 0.74, w * 0.68, depth - 1, color);
  };

  const airwayTree = (x, y, a, len, w, depth) => {
    if (depth === 0 || w < 0.5) return;
    const x2 = x + Math.cos(a) * len;
    const y2 = y + Math.sin(a) * len;
    ctx.strokeStyle = 'rgba(245,225,215,0.85)';
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    // thin darker outline for tubular depth
    ctx.strokeStyle = 'rgba(80,30,30,0.35)';
    ctx.lineWidth = w + 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(245,225,215,0.85)';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    const spread = 0.4 + rnd() * 0.3;
    airwayTree(x2, y2, a - spread, len * 0.76, w * 0.7, depth - 1);
    airwayTree(x2, y2, a + spread, len * 0.76, w * 0.7, depth - 1);
    if (depth > 3 && rnd() > 0.5) {
      airwayTree(x2, y2, a + (rnd() - 0.5) * 0.6, len * 0.6, w * 0.6, depth - 2);
    }
  };

  // Left lung airways and vessels
  airwayTree(200, 232, Math.PI * 0.62, 38, 9, 6);
  vessel(222, 300, Math.PI * 0.45, 40, 6, 5, 'rgba(60,90,150,0.75)');
  vessel(190, 330, Math.PI * 0.6, 36, 5, 5, 'rgba(60,90,150,0.7)');
  vessel(200, 290, Math.PI * 0.35, 38, 5, 5, 'rgba(130,40,60,0.7)');
  vessel(170, 360, Math.PI * 0.55, 34, 4, 4, 'rgba(130,40,60,0.65)');

  // Right lung airways and vessels (mirrored)
  airwayTree(312, 232, Math.PI * 0.38, 38, 9, 6);
  vessel(290, 300, Math.PI * 0.55, 40, 6, 5, 'rgba(60,90,150,0.75)');
  vessel(322, 330, Math.PI * 0.4, 36, 5, 5, 'rgba(60,90,150,0.7)');
  vessel(312, 290, Math.PI * 0.65, 38, 5, 5, 'rgba(130,40,60,0.7)');
  vessel(342, 360, Math.PI * 0.45, 34, 4, 4, 'rgba(130,40,60,0.65)');

  // Cardiac impression on left lung
  ctx.fillStyle = 'rgba(70,20,25,0.22)';
  ctx.beginPath();
  ctx.ellipse(218, 330, 24, 40, 0.1, 0, Math.PI * 2);
  ctx.fill();

  // Lobe fissures
  ctx.strokeStyle = 'rgba(70,25,25,0.45)';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(115, 300);
  ctx.quadraticCurveTo(180, 330, 236, 300);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(397, 310);
  ctx.quadraticCurveTo(330, 345, 300, 360);
  ctx.moveTo(300, 360);
  ctx.quadraticCurveTo(280, 390, 277, 420);
  ctx.stroke();
  ctx.restore();

  // Pleural outline and specular sheen
  for (const path of [leftLung, rightLung]) {
    ctx.strokeStyle = 'rgba(40,10,12,0.7)';
    ctx.lineWidth = 2;
    ctx.stroke(path);
  }
  ctx.save();
  ctx.clip(lungsPath);
  const sheen = ctx.createLinearGradient(0, 170, 0, 470);
  sheen.addColorStop(0, 'rgba(255,255,255,0.22)');
  sheen.addColorStop(0.4, 'rgba(255,255,255,0.02)');
  sheen.addColorStop(1, 'rgba(0,0,0,0.25)');
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 160, W, 320);
  ctx.restore();

  // Trachea with cartilage rings
  const trachGrad = ctx.createLinearGradient(236, 0, 276, 0);
  trachGrad.addColorStop(0, '#c9a79f');
  trachGrad.addColorStop(0.35, '#f4e2da');
  trachGrad.addColorStop(0.7, '#e2c8bf');
  trachGrad.addColorStop(1, '#8e6d66');
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.5)';
  ctx.shadowBlur = 10;
  ctx.fillStyle = trachGrad;
  ctx.beginPath();
  ctx.roundRect(238, 28, 36, 165, 14);
  ctx.fill();
  ctx.restore();

  ctx.strokeStyle = 'rgba(120,85,80,0.7)';
  ctx.lineWidth = 2;
  for (let y = 42; y < 190; y += 11) {
    ctx.beginPath();
    ctx.moveTo(240, y);
    ctx.quadraticCurveTo(256, y + 3, 272, y);
    ctx.stroke();
  }

  // Main bronchi joining trachea to lungs
  const bronchus = (x1, y1, x2, y2, w) => {
    ctx.strokeStyle = '#8e6d66';
    ctx.lineWidth = w + 3;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, y1 + 8, x2, y2);
    ctx.stroke();
    ctx.strokeStyle = '#f2dcd3';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2, y1 + 8, x2, y2);
    ctx.stroke();
  };
  bronchus(254, 188, 200, 232, 13);
  bronchus(258, 188, 312, 232, 13);

  // Slight vignette for realism
  const vig = ctx.createRadialGradient(W / 2, H / 2, 180, W / 2, H / 2, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.55)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Label
  ctx.fillStyle = 'rgba(230,235,240,0.85)';
  ctx.font = '600 14px Helvetica, Arial, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Lungs', W / 2, H - 14);
}