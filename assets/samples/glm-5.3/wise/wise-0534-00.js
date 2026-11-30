async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.cssText = 'width:512px;height:512px;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const W = 512, H = 512;

  // Sky gradient (autumn late afternoon)
  let sky = ctx.createLinearGradient(0, 0, 0, 260);
  sky.addColorStop(0, '#f9b16b');
  sky.addColorStop(0.5, '#fcd9a0');
  sky.addColorStop(1, '#fdeecb');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 280);

  // Sun glow
  let sunGlow = ctx.createRadialGradient(400, 120, 5, 400, 120, 160);
  sunGlow.addColorStop(0, 'rgba(255,250,230,0.95)');
  sunGlow.addColorStop(0.25, 'rgba(255,220,150,0.5)');
  sunGlow.addColorStop(1, 'rgba(255,220,150,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(200, 0, 312, 300);
  ctx.beginPath();
  ctx.arc(400, 120, 38, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6df';
  ctx.fill();

  // Distant hills
  ctx.fillStyle = '#c98a4b';
  ctx.beginPath();
  ctx.moveTo(0, 250);
  ctx.quadraticCurveTo(120, 185, 260, 245);
  ctx.quadraticCurveTo(380, 295, 512, 235);
  ctx.lineTo(512, 290); ctx.lineTo(0, 290);
  ctx.fill();
  ctx.fillStyle = '#a96f38';
  ctx.beginPath();
  ctx.moveTo(0, 270);
  ctx.quadraticCurveTo(180, 225, 330, 270);
  ctx.quadraticCurveTo(440, 300, 512, 272);
  ctx.lineTo(512, 310); ctx.lineTo(0, 310);
  ctx.fill();

  // Tree line
  function treeLine(baseY, color, scale) {
    ctx.fillStyle = color;
    for (let x = -20; x < W + 20; x += 14 * scale) {
      let h = (Math.sin(x * 12.9898) * 43758.5453) % 1;
      h = Math.abs(h) * 26 * scale + 14 * scale;
      ctx.beginPath();
      ctx.moveTo(x, baseY);
      ctx.lineTo(x + 7 * scale, baseY - h);
      ctx.lineTo(x + 14 * scale, baseY);
      ctx.fill();
    }
  }
  treeLine(255, '#8a5a2a', 1.2);
  treeLine(270, '#73481f', 1);

  // Ground gradient
  let ground = ctx.createLinearGradient(0, 270, 0, H);
  ground.addColorStop(0, '#9c6b34');
  ground.addColorStop(0.35, '#7d5326');
  ground.addColorStop(1, '#5e3d18');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 265, W, H - 265);

  // Dirt furrows
  for (let i = 0; i < 8; i++) {
    let y = 290 + i * 26;
    ctx.strokeStyle = 'rgba(70,45,15,0.25)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-10, y);
    ctx.bezierCurveTo(140, y + 6, 340, y - 4, 522, y + 8);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(230,200,150,0.08)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-10, y - 3);
    ctx.bezierCurveTo(140, y + 3, 340, y - 7, 522, y + 5);
    ctx.stroke();
  }

  // Seeded random
  let seed = 7;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return (seed - 1) / 2147483646;
  }

  // Draw a pumpkin
  function pumpkin(x, y, r, hue, squash) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash || 1);
    ctx.rotate((rnd() - 0.5) * 0.15);

    // shadow
    ctx.fillStyle = 'rgba(40,20,5,0.35)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.18 / (squash || 1), r * 1.25, r * 0.3, 0, 0, Math.PI * 2);
    ctx.fill();

    // ribs (segments back to front)
    const lobes = 7;
    for (let i = 0; i < lobes; i++) {
      let t = Math.abs(i - (lobes - 1) / 2) / ((lobes - 1) / 2); // 0 center -> 1 edge
      let rx = r * (1 - 0.55 * t * t);
      let off = (i - (lobes - 1) / 2) * r * 0.42;
      let shade = 1 - t * 0.35;
      let base = `hsl(${hue + t * 8}, ${72 - t * 8}%, ${44 * shade + 8}%)`;
      let g = ctx.createRadialGradient(off - rx * 0.3, -r * 0.45, rx * 0.1, off, 0, rx * 1.4);
      g.addColorStop(0, `hsl(${hue + t * 6}, 80%, ${58 * shade + 10}%)`);
      g.addColorStop(0.6, base);
      g.addColorStop(1, `hsl(${hue + t * 10}, 65%, ${30 * shade + 6}%)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(off, 0, rx, r, 0, 0, Math.PI * 2);
      ctx.fill();
      // rib crease shading
      ctx.strokeStyle = 'rgba(120,40,0,0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.ellipse(off, 0, rx, r, 0, -1.4, 1.4);
      ctx.stroke();
    }

    // highlights
    ctx.fillStyle = 'rgba(255,220,160,0.18)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.25, -r * 0.5, r * 0.45, r * 0.25, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // stem
    ctx.strokeStyle = '#4a6b2a';
    ctx.lineWidth = Math.max(3, r * 0.14);
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.quadraticCurveTo(r * 0.1, -r * 1.25, r * 0.28, -r * 1.35);
    ctx.stroke();
    ctx.strokeStyle = '#5d8038';
    ctx.lineWidth = Math.max(1.5, r * 0.06);
    ctx.beginPath();
    ctx.moveTo(0, -r * 0.85);
    ctx.quadraticCurveTo(r * 0.08, -r * 1.2, r * 0.22, -r * 1.3);
    ctx.stroke();
    ctx.restore();
  }

  // Pumpkins: rows receding into distance
  const rows = [
    { y: 470, rBase: 55, count: 4 },
    { y: 415, rBase: 42, count: 4 },
    { y: 365, rBase: 32, count: 5 },
    { y: 325, rBase: 22, count: 6 },
    { y: 298, rBase: 13, count: 7 }
  ];
  rows.forEach((row, ri) => {
    for (let i = 0; i < row.count; i++) {
      let x = (i + 0.5) * (W / row.count) + (rnd() - 0.5) * 30;
      let r = row.rBase * (0.8 + rnd() * 0.4);
      let hue = 22 + rnd() * 12;
      pumpkin(x, row.y, r, hue, 0.78 + rnd() * 0.1);
    }
  });

  // Some pumpkins with faces (jack-o-lantern style, unlit)
  function face(x, y, r) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = '#3d1c05';
    // triangle eyes
    [-1, 1].forEach(s => {
      ctx.beginPath();
      ctx.moveTo(s * r * 0.18, -r * 0.3);
      ctx.lineTo(s * r * 0.5, -r * 0.55);
      ctx.lineTo(s * r * 0.55, -r * 0.15);
      ctx.closePath();
      ctx.fill();
    });
    // toothy grin
    ctx.beginPath();
    ctx.moveTo(-r * 0.5, r * 0.15);
    ctx.quadraticCurveTo(0, r * 0.6, r * 0.5, r * 0.15);
    ctx.quadraticCurveTo(0, r * 0.35, -r * 0.5, r * 0.15);
    ctx.fill();
    ctx.restore();
  }
  face(60, 468, 50);
  face(330, 408, 40);

  // Vines and leaves scattered
  function vine(x, y, len, scale) {
    ctx.strokeStyle = '#5a7a2e';
    ctx.lineWidth = 2.5 * scale;
    ctx.beginPath();
    ctx.moveTo(x, y);
    let ang = -Math.PI / 2 + (rnd() - 0.5);
    let px = x, py = y;
    for (let i = 0; i < 5; i++) {
      ang += (rnd() - 0.5) * 1.1;
      let nx = px + Math.cos(ang) * len / 5;
      let ny = py + Math.sin(ang) * len / 5 * 0.4;
      ctx.quadraticCurveTo(px, py, nx, ny);
      px = nx; py = ny;
    }
    ctx.stroke();
    // leaves
    for (let i = 0; i < 3; i++) {
      let lx = px + (rnd() - 0.5) * len * 0.5;
      let ly = y + rnd() * 6;
      let ls = (8 + rnd() * 10) * scale;
      ctx.save();
      ctx.translate(lx, ly);
      ctx.rotate(rnd() * Math.PI);
      ctx.fillStyle = `hsl(${75 + rnd() * 35}, 55%, ${28 + rnd() * 15}%)`;
      ctx.beginPath();
      ctx.moveTo(0, -ls);
      ctx.quadraticCurveTo(ls, -ls * 0.5, ls * 0.7, ls * 0.4);
      ctx.quadraticCurveTo(0, ls * 0.9, -ls * 0.7, ls * 0.4);
      ctx.quadraticCurveTo(-ls, -ls * 0.5, 0, -ls);
      ctx.fill();
      ctx.strokeStyle = 'rgba(60,80,20,0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, -ls); ctx.lineTo(0, ls * 0.7); ctx.stroke();
      ctx.restore();
    }
  }
  vine(150, 470, 90, 1);
  vine(440, 460, 80, 1);
  vine(240, 400, 60, 0.8);
  vine(90, 360, 45, 0.6);
  vine(400, 330, 40, 0.5);

  // Falling leaves
  const leaves = [];
  for (let i = 0; i < 18; i++) {
    leaves.push({
      x: rnd() * W, y: rnd() * 300,
      s: 4 + rnd() * 6,
      hue: 15 + rnd() * 35,
      vy: 0.3 + rnd() * 0.5,
      vx: (rnd() - 0.5) * 0.6,
      rot: rnd() * Math.PI * 2,
      vr: (rnd() - 0.5) * 0.06,
      sway: rnd() * Math.PI * 2
    });
  }

  let t = 0;
  function drawLeaves() {
    leaves.forEach(l => {
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = `hsl(${l.hue}, 65%, ${35 + 15 * Math.sin(l.sway + t)}%)`;
      ctx.beginPath();
      ctx.moveTo(0, -l.s);
      ctx.quadraticCurveTo(l.s, 0, 0, l.s);
      ctx.quadraticCurveTo(-l.s, 0, 0, -l.s);
      ctx.fill();
      ctx.restore();
    });
  }
  drawLeaves();

  // Vignette + warm light
  let vig = ctx.createRadialGradient(256, 256, 150, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(30,10,0,0.28)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);

  // Gentle falling-leaf animation
  function animate() {
    t += 0.02;
    leaves.forEach(l => {
      l.y += l.vy;
      l.x += l.vx + Math.sin(t + l.sway) * 0.4;
      l.rot += l.vr;
      if (l.y > H + 10) { l.y = -10; l.x = rnd() * W; }
      if (l.x < -10) l.x = W + 10;
      if (l.x > W + 10) l.x = -10;
    });
    // redraw only leaf zone without full redraw: cheap approach—redraw everything
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(canvas, 0, 0); // noop safeguard
  }

  // Simpler: animate leaves by drawing over static snapshot
  const staticShot = document.createElement('canvas');
  staticShot.width = W; staticShot.height = H;
  staticShot.getContext('2d').drawImage(canvas, 0, 0);

  function frame() {
    ctx.drawImage(staticShot, 0, 0);
    t += 0.03;
    leaves.forEach(l => {
      l.y += l.vy;
      l.x += l.vx + Math.sin(t + l.sway) * 0.5;
      l.rot += l.vr;
      if (l.y > H + 10) { l.y = -10; l.x = rnd() * W; }
      if (l.x < -15) l.x = W + 10;
      if (l.x > W + 15) l.x = -10;
      ctx.save();
      ctx.translate(l.x, l.y);
      ctx.rotate(l.rot);
      ctx.fillStyle = `hsl(${l.hue}, 65%, ${35 + 10 * Math.sin(t + l.sway)}%)`;
      ctx.beginPath();
      ctx.moveTo(0, -l.s);
      ctx.quadraticCurveTo(l.s, 0, 0, l.s);
      ctx.quadraticCurveTo(-l.s, 0, 0, -l.s);
      ctx.fill();
      ctx.restore();
    });
    requestAnimationFrame(frame);
  }
  frame();
}