async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#87ceeb';
  stage.style.fontFamily = 'sans-serif';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.position = 'absolute';
  canvas.style.top = '0';
  canvas.style.left = '0';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Sky gradient ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#7ec8f0');
  sky.addColorStop(0.5, '#aee0f5');
  sky.addColorStop(0.7, '#dff0d8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // ---------- Sun glow ----------
  const sunX = 420, sunY = 70;
  const glow = ctx.createRadialGradient(sunX, sunY, 5, sunX, sunY, 120);
  glow.addColorStop(0, 'rgba(255,250,200,0.95)');
  glow.addColorStop(0.3, 'rgba(255,240,180,0.5)');
  glow.addColorStop(1, 'rgba(255,240,180,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(sunX - 130, sunY - 130, 260, 260);
  ctx.fillStyle = '#fff8c9';
  ctx.beginPath();
  ctx.arc(sunX, sunY, 28, 0, Math.PI * 2);
  ctx.fill();

  // ---------- Distant clouds ----------
  const clouds = [
    { x: 80, y: 60, s: 1.1 },
    { x: 250, y: 40, s: 0.8 },
    { x: 340, y: 110, s: 0.6 },
  ];
  clouds.forEach(c => {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    const puffs = [[0,0,22],[18,-8,16],[-18,-5,14],[8,-14,12],[-8,-13,11]];
    puffs.forEach(([dx,dy,r]) => {
      ctx.beginPath();
      ctx.arc(c.x + dx * c.s, c.y + dy * c.s, r * c.s, 0, Math.PI * 2);
      ctx.fill();
    });
  });

  // ---------- Distant hedge ----------
  ctx.fillStyle = '#5a9e4f';
  for (let x = 0; x < 512; x += 30) {
    ctx.beginPath();
    ctx.ellipse(x + 15, 300, 28, 34, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // ---------- Ground ----------
  const grassGrad = ctx.createLinearGradient(0, 300, 0, 512);
  grassGrad.addColorStop(0, '#6cbf5a');
  grassGrad.addColorStop(0.5, '#4da344');
  grassGrad.addColorStop(1, '#3a8238');
  ctx.fillStyle = grassGrad;
  ctx.fillRect(0, 295, 512, 217);

  // Ground texture: random blades & speckles
  const rand = mulberry32(42);
  for (let i = 0; i < 400; i++) {
    const x = rand() * 512;
    const y = 300 + rand() * 212;
    const h = 4 + rand() * 9;
    ctx.strokeStyle = `rgba(${20 + rand()*40|0}, ${110 + rand()*70|0}, ${30 + rand()*30|0}, 0.6)`;
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - 0.5) * 6, y - h / 2, x + (rand() - 0.5) * 8, y - h);
    ctx.stroke();
  }

  // ---------- Flowers ----------
  const flowerDefs = [
    { x: 60,  y: 420, h: 90,  petals: '#e84f6b', center: '#ffd54a', n: 6, r: 15 },
    { x: 150, y: 450, h: 70,  petals: '#ff8fb1', center: '#ffe082', n: 5, r: 13 },
    { x: 240, y: 410, h: 100, petals: '#a56de2', center: '#ffd54a', n: 7, r: 17 },
    { x: 330, y: 455, h: 65,  petals: '#ff6b3d', center: '#ffcc33', n: 5, r: 12 },
    { x: 420, y: 425, h: 85,  petals: '#f2d43d', center: '#e8892a', n: 6, r: 14 },
    { x: 100, y: 490, h: 50,  petals: '#ffffff', center: '#f5c542', n: 5, r: 10 },
    { x: 200, y: 500, h: 45,  petals: '#e84f6b', center: '#ffd54a', n: 5, r: 10 },
    { x: 300, y: 505, h: 40,  petals: '#7db6f0', center: '#ffe082', n: 5, r: 9 },
    { x: 380, y: 498, h: 48,  petals: '#c94f9e', center: '#ffdd66', n: 5, r: 11 },
    { x: 470, y: 490, h: 42,  petals: '#ff9a3d', center: '#ffd54a', n: 5, r: 9 },
    { x: 30,  y: 360, h: 30,  petals: '#ffb7d5', center: '#ffe082', n: 5, r: 8 },
    { x: 480, y: 355, h: 28,  petals: '#e84f6b', center: '#ffd54a', n: 5, r: 8 },
  ];

  function drawFlower(f, sway) {
    const topX = f.x + Math.sin(sway + f.x) * 4;
    const topY = 512 - (512 - (f.y - f.h));
    // stem
    ctx.strokeStyle = '#2f7a2f';
    ctx.lineWidth = 3.5;
    ctx.beginPath();
    ctx.moveTo(f.x, f.y + 12);
    ctx.quadraticCurveTo(f.x + sway * 3, (f.y + (f.y - f.h)) / 2, topX, f.y - f.h);
    ctx.stroke();
    // leaves
    ctx.fillStyle = '#3d9436';
    for (const dir of [-1, 1]) {
      const ly = f.y - f.h * (0.3 + 0.2 * (dir > 0 ? 1 : 0));
      ctx.beginPath();
      ctx.ellipse(topX === f.x ? f.x + dir * 10 : f.x + dir * 12, ly, 12, 5, dir * 0.5, 0, Math.PI * 2);
      ctx.fill();
    }
    // petals
    const cx = topX, cy = f.y - f.h;
    for (let i = 0; i < f.n; i++) {
      const ang = (i / f.n) * Math.PI * 2 + sway * 0.1;
      const px = cx + Math.cos(ang) * f.r;
      const py = cy + Math.sin(ang) * f.r;
      // shadow
      ctx.fillStyle = shade(f.petals, -25);
      ctx.beginPath();
      ctx.ellipse(px + 2, py + 3, f.r * 0.85, f.r * 0.6, ang, 0, Math.PI * 2);
      ctx.fill();
      // petal
      ctx.fillStyle = f.petals;
      ctx.beginPath();
      ctx.ellipse(px, py, f.r * 0.85, f.r * 0.6, ang, 0, Math.PI * 2);
      ctx.fill();
      // highlight
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.beginPath();
      ctx.ellipse(px - 2, py - 3, f.r * 0.45, f.r * 0.3, ang, 0, Math.PI * 2);
      ctx.fill();
    }
    // center
    ctx.fillStyle = shade(f.center, -30);
    ctx.beginPath();
    ctx.arc(cx + 1.5, cy + 2, f.r * 0.55, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = f.center;
    ctx.beginPath();
    ctx.arc(cx, cy, f.r * 0.5, 0, Math.PI * 2);
    ctx.fill();
    // pollen dots
    ctx.fillStyle = 'rgba(150,100,30,0.7)';
    for (let i = 0; i < 5; i++) {
      const a = rand() * Math.PI * 2, d = rand() * f.r * 0.35;
      ctx.beginPath();
      ctx.arc(cx + Math.cos(a) * d, cy + Math.sin(a) * d, 1.2, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16);
    const r = Math.max(0, Math.min(255, (n >> 16) + amt));
    const g = Math.max(0, Math.min(255, ((n >> 8) & 255) + amt));
    const b = Math.max(0, Math.min(255, (n & 255) + amt));
    return `rgb(${r},${g},${b})`;
  }

  function mulberry32(a) {
    return function () {
      a |= 0; a = a + 0x6D2B79F5 | 0;
      let t = Math.imul(a ^ a >>> 15, 1 | a);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  // ---------- Butterflies ----------
  const butterflies = [
    { x: 100, y: 260, c1: '#ff5f9e', c2: '#ffd1e6', s: 1.0, sp: 0.55, r: 55, ph: 0,   wingR: '#d8397f' },
    { x: 300, y: 200, c1: '#5b8cff', c2: '#c9d8ff', s: 0.85, sp: 0.75, r: 70, ph: 2.1, wingR: '#3a5fd0' },
    { x: 200, y: 330, c1: '#ffa93d', c2: '#ffe0b3', s: 0.7, sp: 0.9, r: 45, ph: 4.0, wingR: '#d0761f' },
    { x: 420, y: 300, c1: '#b06de8', c2: '#e8d4fa', s: 0.75, sp: 0.65, r: 60, ph: 1.2, wingR: '#8a3fd0' },
    { x: 60,  y: 340, c1: '#3dd0a8', c2: '#ccf5e8', s: 0.6, sp: 1.0, r: 38, ph: 3.3, wingR: '#1f9e78' },
  ];

  function drawButterfly(b, t) {
    const x = b.x + Math.cos(t * b.sp + b.ph) * b.r + Math.sin(t * b.sp * 2.3 + b.ph) * 12;
    const y = b.y + Math.sin(t * b.sp * 1.4 + b.ph) * (b.r * 0.45) + Math.sin(t * b.sp * 3.1) * 6;
    const flap = Math.abs(Math.sin(t * 9 + b.ph)); // 0..1
    const tilt = Math.cos(t * b.sp + b.ph) * 0.3;
    const s = b.s;

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    // shadow on ground
    ctx.restore();
    ctx.fillStyle = 'rgba(0,60,0,0.15)';
    ctx.beginPath();
    ctx.ellipse(x, 470, 16 * s * (0.5 + (y < 300 ? 0.5 : 0.3)), 4 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(tilt);

    const wingH = (0.25 + 0.75 * flap) * s; // squashed when "flapped"
    const drawWing = (side) => {
      // upper wing
      ctx.fillStyle = b.wingR;
      ctx.beginPath();
      ctx.moveTo(0, -2 * s);
      ctx.bezierCurveTo(side * 26 * s, -22 * s - 10 * wingH * s * 2,
                        side * 34 * s, 4 * s,
                        side * 10 * s, 6 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = b.c1;
      ctx.beginPath();
      ctx.moveTo(0, -2 * s);
      ctx.bezierCurveTo(side * 22 * s, -18 * s - 8 * wingH * s * 2,
                        side * 28 * s, 2 * s,
                        side * 8 * s, 5 * s);
      ctx.closePath();
      ctx.fill();
      // lower wing
      ctx.fillStyle = b.wingR;
      ctx.beginPath();
      ctx.moveTo(side * 6 * s, 4 * s);
      ctx.bezierCurveTo(side * 24 * s, 8 * s,
                        side * 18 * s, 22 * s + 6 * wingH * s,
                        side * 4 * s, 12 * s);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = b.c2;
      ctx.beginPath();
      ctx.moveTo(side * 4 * s, 4 * s);
      ctx.bezierCurveTo(side * 17 * s, 7 * s,
                        side * 13 * s, 16 * s + 4 * wingH * s,
                        side * 3 * s, 10 * s);
      ctx.closePath();
      ctx.fill();
      // spots
      ctx.fillStyle = 'rgba(255,255,255,0.85)';
      ctx.beginPath();
      ctx.arc(side * 16 * s, -8 * s - 3 * wingH * s, 2.4 * s, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(side * 11 * s, 8 * s, 1.6 * s, 0, Math.PI * 2);
      ctx.fill();
    };
    drawWing(-1);
    drawWing(1);

    // body
    ctx.fillStyle = '#3a2a20';
    ctx.beginPath();
    ctx.ellipse(0, 2 * s, 2.6 * s, 9 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    // head
    ctx.beginPath();
    ctx.arc(0, -8 * s, 3 * s, 0, Math.PI * 2);
    ctx.fill();
    // antennae
    ctx.strokeStyle = '#3a2a20';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-1, -10 * s); ctx.quadraticCurveTo(-5 * s, -17 * s, -7 * s, -18 * s);
    ctx.moveTo(1, -10 * s);  ctx.quadraticCurveTo(5 * s, -17 * s, 7 * s, -18 * s);
    ctx.stroke();

    ctx.restore();
  }

  // ---------- Floating pollen particles ----------
  const particles = [];
  for (let i = 0; i < 30; i++) {
    particles.push({ x: rand() * 512, y: 200 + rand() * 300, r: 1 + rand() * 2, sp: 0.2 + rand() * 0.5, ph: rand() * 6.28 });
  }

  // ---------- Animation loop ----------
  let t = 0;
  function frame() {
    ctx.clearRect(0, 0, 512, 512);

    // sky
    ctx.fillStyle = sky; ctx.fillRect(0, 0, 512, 512);
    ctx.fillStyle = glow; ctx.fillRect(sunX - 130, sunY - 130, 260, 260);
    ctx.fillStyle = '#fff8c9';
    ctx.beginPath(); ctx.arc(sunX, sunY, 28, 0, Math.PI * 2); ctx.fill();

    // clouds drift
    clouds.forEach((c, i) => {
      const cx = ((c.x + t * (6 + i * 3)) % (512 + 160)) - 80;
      ctx.fillStyle = 'rgba(255,255,255,0.9)';
      const puffs = [[0,0,22],[18,-8,16],[-18,-5,14],[8,-14,12],[-8,-13,11]];
      puffs.forEach(([dx,dy,r]) => {
        ctx.beginPath();
        ctx.arc(cx + dx * c.s, c.y + dy * c.s, r * c.s, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    // hedge
    ctx.fillStyle = '#5a9e4f';
    for (let x = 0; x < 512; x += 30) {
      ctx.beginPath();
      ctx.ellipse(x + 15, 300, 28, 34, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // ground
    ctx.fillStyle = grassGrad; ctx.fillRect(0, 295, 512, 217);
    // grass blades
    const rnd2 = mulberry32(42);
    for (let i = 0; i < 400; i++) {
      const x = rnd2() * 512, y = 300 + rnd2() * 212, h = 4 + rnd2() * 9;
      ctx.strokeStyle = `rgba(${20 + rnd2()*40|0}, ${110 + rnd2()*70|0}, ${30 + rnd2()*30|0}, 0.6)`;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + (rnd2() - 0.5) * 6, y - h / 2, x + (rnd2() - 0.5) * 8 + Math.sin(t + x) * 1.5, y - h);
      ctx.stroke();
    }

    // flowers (sorted so nearer ones draw last)
    const sorted = [...flowerDefs].sort((a, b) => b.y - a.y);
    sorted.forEach(f => drawFlower(f, Math.sin(t * 1.2 + f.x * 0.05) * 0.35));

    // butterflies
    butterflies.forEach(b => drawButterfly(b, t));

    // pollen
    particles.forEach(p => {
      const px = (p.x + Math.sin(t * p.sp + p.ph) * 20) % 512;
      const py = p.y + Math.sin(t * p.sp * 1.5 + p.ph) * 8;
      ctx.fillStyle = 'rgba(255,255,220,0.8)';
      ctx.beginPath();
      ctx.arc(px, py, p.r, 0, Math.PI * 2);
      ctx.fill();
    });

    t += 0.016;
    requestAnimationFrame(frame);
  }
  frame();
}