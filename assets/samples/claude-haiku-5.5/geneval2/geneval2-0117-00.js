async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Seeded random for deterministic scenery and sparkles
  function rng(seed) {
    return () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };
  }

  // ---------- Static background (cached) ----------
  const bg = document.createElement('canvas');
  bg.width = 512;
  bg.height = 512;
  const bx = bg.getContext('2d');

  const sky = bx.createLinearGradient(0, 0, 0, 380);
  sky.addColorStop(0, '#4a90d9');
  sky.addColorStop(0.7, '#bfe3ff');
  sky.addColorStop(1, '#fff6df');
  bx.fillStyle = sky;
  bx.fillRect(0, 0, 512, 512);

  const sun = bx.createRadialGradient(400, 70, 4, 400, 70, 80);
  sun.addColorStop(0, 'rgba(255,250,220,1)');
  sun.addColorStop(0.4, 'rgba(255,245,200,0.5)');
  sun.addColorStop(1, 'rgba(255,245,200,0)');
  bx.fillStyle = sun;
  bx.fillRect(0, 0, 512, 512);

  // Distant hills
  bx.fillStyle = '#8fbf7a';
  bx.beginPath();
  bx.moveTo(0, 330);
  bx.bezierCurveTo(120, 280, 260, 300, 512, 320);
  bx.lineTo(512, 380);
  bx.lineTo(0, 380);
  bx.closePath();
  bx.fill();

  // Ground
  const ground = bx.createLinearGradient(0, 370, 0, 512);
  ground.addColorStop(0, '#6fae4a');
  ground.addColorStop(1, '#3f7a2a');
  bx.fillStyle = ground;
  bx.fillRect(0, 372, 512, 140);

  // Grass blades
  const gr = rng(7);
  for (let i = 0; i < 450; i++) {
    const x = gr() * 512;
    const y = 372 + gr() * 140;
    const h = 6 + gr() * 10;
    bx.strokeStyle = `rgba(${40 + gr() * 40},${110 + gr() * 60},${30 + gr() * 20},0.7)`;
    bx.lineWidth = 1 + gr();
    bx.beginPath();
    bx.moveTo(x, y);
    bx.quadraticCurveTo(x + (gr() - 0.5) * 6, y - h * 0.5, x + (gr() - 0.5) * 8, y - h);
    bx.stroke();
  }

  // ---------- Helpers ----------
  function limb(pts, width, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.stroke();
  }

  function star(x, y, s, a) {
    ctx.save();
    ctx.globalAlpha = a;
    const glow = ctx.createRadialGradient(x, y, 0, x, y, s * 2.5);
    glow.addColorStop(0, 'rgba(255,255,230,0.9)');
    glow.addColorStop(1, 'rgba(255,255,230,0)');
    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x, y, s * 2.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.moveTo(x, y - s);
    ctx.quadraticCurveTo(x + s * 0.15, y - s * 0.15, x + s, y);
    ctx.quadraticCurveTo(x + s * 0.15, y + s * 0.15, x, y + s);
    ctx.quadraticCurveTo(x - s * 0.15, y + s * 0.15, x - s, y);
    ctx.quadraticCurveTo(x - s * 0.15, y - s * 0.15, x, y - s);
    ctx.fill();
    ctx.restore();
  }

  // ---------- Dog (sparkling) ----------
  const sr = rng(42);
  const sparkles = [];
  for (let i = 0; i < 45; i++) {
    sparkles.push({
      x: -58 + sr() * 150,
      y: -55 + sr() * 95,
      s: 3 + sr() * 5,
      speed: 2 + sr() * 3,
      phase: sr() * Math.PI * 2,
      tint: sr() > 0.5 ? 0 : 1
    });
  }
  // Sparkles scattered in the air around the scene
  const ambient = [];
  for (let i = 0; i < 14; i++) {
    ambient.push({
      x: 60 + sr() * 400,
      y: 60 + sr() * 300,
      s: 2 + sr() * 3,
      speed: 1.5 + sr() * 2,
      phase: sr() * Math.PI * 2
    });
  }

  function drawDog() {
    ctx.save();
    ctx.translate(250, 340);

    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.22)';
    ctx.beginPath();
    ctx.ellipse(0, 40, 72, 9, 0, 0, Math.PI * 2);
    ctx.fill();

    // Tail
    limb([[-55, -12], [-72, -28], [-82, -48]], 8, '#c98a2e');

    // Far legs
    limb([[-15, 15], [-14, 42]], 9, '#9a6220');
    limb([[25, 15], [27, 40]], 9, '#9a6220');

    // Body
    const bodyG = ctx.createLinearGradient(0, -30, 0, 30);
    bodyG.addColorStop(0, '#f0c676');
    bodyG.addColorStop(1, '#b5762a');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 0, 62, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    // Near legs
    limb([[-35, 15], [-38, 40]], 10, '#b57824');
    limb([[42, 15], [44, 40]], 10, '#c98a2e');
    ctx.fillStyle = '#7a4a14';
    ctx.beginPath(); ctx.ellipse(-38, 42, 7, 4, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(44, 42, 7, 4, 0, 0, Math.PI * 2); ctx.fill();

    // Neck and head
    limb([[40, -5], [52, -25]], 22, '#e0a950');
    ctx.fillStyle = '#e8b461';
    ctx.beginPath();
    ctx.ellipse(62, -32, 24, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Snout
    ctx.fillStyle = '#f3d08e';
    ctx.beginPath();
    ctx.ellipse(84, -26, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#2a1a0a';
    ctx.beginPath();
    ctx.ellipse(97, -28, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eye and ear
    ctx.fillStyle = '#1e1208';
    ctx.beginPath();
    ctx.arc(68, -38, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#8a5a1e';
    ctx.beginPath();
    ctx.ellipse(50, -44, 9, 16, 0.4, 0, Math.PI * 2);
    ctx.fill();

    // Sparkling coat
    const t = performance.now() / 1000;
    for (const p of sparkles) {
      const a = Math.pow(Math.max(0, Math.sin(t * p.speed + p.phase)), 4);
      if (a > 0.02) star(p.x, p.y, p.s, a);
    }
    ctx.restore();
  }

  // ---------- Lion (mid-jump) ----------
  function drawLion() {
    ctx.save();
    ctx.translate(230, 200);
    ctx.rotate(0.15);

    // Tail
    ctx.strokeStyle = '#b8741a';
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-80, -5);
    ctx.bezierCurveTo(-110, -10, -120, -40, -128, -60);
    ctx.stroke();
    ctx.fillStyle = '#5a3212';
    ctx.beginPath();
    ctx.arc(-130, -64, 9, 0, Math.PI * 2);
    ctx.fill();

    // Back legs (stretched behind)
    limb([[-30, 22], [-70, 48], [-100, 70]], 16, '#a86a18');
    limb([[-50, 20], [-95, 40], [-125, 62]], 18, '#c8891e');
    ctx.fillStyle = '#5a3212';
    ctx.beginPath(); ctx.ellipse(-102, 71, 8, 5, -0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(-127, 63, 8, 5, -0.4, 0, Math.PI * 2); ctx.fill();

    // Front legs (reaching forward)
    limb([[40, 24], [70, 50], [95, 62]], 15, '#a86a18');
    limb([[50, 18], [85, 30], [120, 28]], 16, '#d8963a');
    ctx.fillStyle = '#5a3212';
    ctx.beginPath(); ctx.ellipse(96, 63, 8, 5, 0.3, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(122, 29, 8, 5, 0.1, 0, Math.PI * 2); ctx.fill();

    // Body
    const bodyG = ctx.createLinearGradient(0, -36, 0, 36);
    bodyG.addColorStop(0, '#f0b458');
    bodyG.addColorStop(0.6, '#d68c30');
    bodyG.addColorStop(1, '#a8651a');
    ctx.fillStyle = bodyG;
    ctx.beginPath();
    ctx.ellipse(0, 0, 88, 36, 0, 0, Math.PI * 2);
    ctx.fill();

    // Mane (behind head)
    ctx.fillStyle = '#6b3a10';
    for (let i = 0; i < 14; i++) {
      const ang = (i / 14) * Math.PI * 2;
      ctx.beginPath();
      ctx.arc(108 + Math.cos(ang) * 34, -18 + Math.sin(ang) * 32, 20, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.fillStyle = '#8a4e18';
    for (let i = 0; i < 10; i++) {
      const ang = (i / 10) * Math.PI * 2 + 0.2;
      ctx.beginPath();
      ctx.arc(108 + Math.cos(ang) * 30, -18 + Math.sin(ang) * 27, 12, 0, Math.PI * 2);
      ctx.fill();
    }

    // Ear
    ctx.fillStyle = '#c08030';
    ctx.beginPath();
    ctx.arc(92, -40, 8, 0, Math.PI * 2);
    ctx.fill();

    // Head
    const headG = ctx.createRadialGradient(104, -22, 4, 110, -18, 30);
    headG.addColorStop(0, '#f2bb60');
    headG.addColorStop(1, '#d08a30');
    ctx.fillStyle = headG;
    ctx.beginPath();
    ctx.ellipse(110, -18, 26, 23, 0, 0, Math.PI * 2);
    ctx.fill();

    // Muzzle
    ctx.fillStyle = '#f5d28a';
    ctx.beginPath();
    ctx.ellipse(128, -6, 16, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Nose
    ctx.fillStyle = '#3a1e0a';
    ctx.beginPath();
    ctx.moveTo(136, -14);
    ctx.lineTo(146, -12);
    ctx.lineTo(138, -6);
    ctx.closePath();
    ctx.fill();

    // Eye and brow
    ctx.fillStyle = '#2a1a08';
    ctx.beginPath();
    ctx.ellipse(116, -26, 5, 3.5, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#5a3212';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(108, -33);
    ctx.quadraticCurveTo(116, -37, 124, -32);
    ctx.stroke();

    // Mouth and whiskers
    ctx.beginPath();
    ctx.moveTo(130, 0);
    ctx.quadraticCurveTo(124, 6, 118, 3);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(60,35,10,0.6)';
    ctx.lineWidth = 0.8;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(136, -4 + i * 3);
      ctx.lineTo(160, -8 + i * 5);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ---------- Animation loop ----------
  function frame() {
    if (!canvas.isConnected) return;
    const t = performance.now() / 1000;

    ctx.drawImage(bg, 0, 0);

    // Ambient glitter in the air
    for (const p of ambient) {
      const a = Math.pow(Math.max(0, Math.sin(t * p.speed + p.phase)), 4);
      if (a > 0.02) star(p.x, p.y, p.s, a * 0.8);
    }

    drawDog();
    drawLion();

    requestAnimationFrame(frame);
  }

  frame();
}