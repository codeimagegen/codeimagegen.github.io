async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '100%';
  canvas.style.height = '100%';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- helpers ----------
  function lerp(a, b, t) { return a + (b - a) * t; }

  // Sky / atmosphere gradient
  let sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#cfe3d8');
  sky.addColorStop(0.55, '#b9d4bd');
  sky.addColorStop(1, '#8fae8c');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Ground
  ctx.fillStyle = '#7e9a72';
  ctx.fillRect(0, 360, 512, 152);
  let ground = ctx.createLinearGradient(0, 360, 0, 512);
  ground.addColorStop(0, 'rgba(60,80,50,0.15)');
  ground.addColorStop(1, 'rgba(40,55,35,0.45)');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 360, 512, 152);

  // ---------- trees (background grove) ----------
  function trunk(x, baseY, h, w, lean) {
    ctx.strokeStyle = '#5a4632';
    ctx.lineCap = 'round';
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x, baseY);
    ctx.quadraticCurveTo(x + lean * 0.4, baseY - h * 0.55, x + lean, baseY - h);
    ctx.stroke();
    // branches
    ctx.lineWidth = w * 0.45;
    for (let i = 0; i < 4; i++) {
      const t = 0.35 + i * 0.15;
      const bx = lerp(x, x + lean, t) + Math.sin(i * 2.1) * 4;
      const by = baseY - h * t;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + (i % 2 ? 1 : -1) * (18 + i * 6), by - 14 - i * 5);
      ctx.stroke();
    }
  }

  function canopy(cx, cy, r, hueBase) {
    for (let i = 0; i < 42; i++) {
      const a = Math.random() * Math.PI * 2;
      const d = Math.random() * r;
      const bx = cx + Math.cos(a) * d;
      const by = cy + Math.sin(a) * d * 0.8;
      const rr = 8 + Math.random() * 16;
      ctx.fillStyle = `hsl(${hueBase + Math.random() * 20 - 10}, ${35 + Math.random() * 20}%, ${22 + Math.random() * 18}%)`;
      ctx.beginPath();
      ctx.arc(bx, by, rr, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const trees = [
    { x: 60,  base: 380, h: 210, w: 14, lean: 8,  hue: 100 },
    { x: 165, base: 372, h: 250, w: 17, lean: -12, hue: 110 },
    { x: 330, base: 372, h: 240, w: 16, lean: 14, hue: 95 },
    { x: 455, base: 380, h: 200, w: 13, lean: -8, hue: 105 },
    { x: 250, base: 368, h: 290, w: 19, lean: 5,  hue: 115 },
  ];
  // back-to-front: far trunks first
  trunk(trees[4].x, trees[4].base, trees[4].h, trees[4].w, trees[4].lean);
  canopy(trees[4].x + 5, 368 - 240, 70, trees[4].hue);
  ctx.globalAlpha = 0.75;
  for (let i = 0; i < 4; i++) {
    if (i === 1 || i === 2) { ctx.globalAlpha = 0.85; } else ctx.globalAlpha = 0.7;
    trunk(trees[i].x, trees[i].base, trees[i].h, trees[i].w, trees[i].lean);
    canopy(trees[i].x + trees[i].lean, trees[i].base - trees[i].h + 20, 55, trees[i].hue);
  }
  ctx.globalAlpha = 1;

  // ---------- dinosaur sculpture (deep green, textured) ----------
  const dinoX = 250, dinoY = 300;
  ctx.save();
  ctx.translate(dinoX, dinoY);
  ctx.scale(1.05, 1.0);

  // texture pattern generator (sculpted skin)
  const tex = document.createElement('canvas');
  tex.width = tex.height = 64;
  const tc = tex.getContext('2d');
  tc.fillStyle = '#1f4d22';
  tc.fillRect(0, 0, 64, 64);
  for (let i = 0; i < 260; i++) {
    const x = Math.random() * 64, y = Math.random() * 64;
    const l = 22 + Math.random() * 16;
    tc.fillStyle = `hsl(${110 + Math.random() * 25}, ${40 + Math.random() * 20}%, ${l}%)`;
    tc.beginPath();
    if (Math.random() < 0.5) {
      tc.ellipse(x, y, 2 + Math.random() * 3, 1.5 + Math.random() * 2, Math.random() * Math.PI, 0, Math.PI * 2);
    } else {
      tc.arc(x, y, 1 + Math.random() * 1.6, 0, Math.PI * 2);
    }
    tc.fill();
  }
  // scale ridges
  for (let y = 4; y < 64; y += 7) {
    tc.strokeStyle = 'rgba(10,30,10,0.35)';
    tc.lineWidth = 1;
    tc.beginPath();
    for (let x = 0; x <= 64; x += 4) tc.lineTo(x, y + Math.sin(x * 0.4) * 1.5);
    tc.stroke();
  }
  const dinoTex = ctx.createPattern(tex, 'repeat');

  // Body
  ctx.fillStyle = dinoTex;
  ctx.beginPath();
  ctx.moveTo(-55, 10);
  ctx.bezierCurveTo(-70, -45, -10, -70, 30, -55);
  ctx.bezierCurveTo(75, -40, 80, 5, 55, 15);
  ctx.bezierCurveTo(20, 30, -30, 30, -55, 10);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = 'rgba(10,35,12,0.6)';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tail
  ctx.beginPath();
  ctx.moveTo(-45, 0);
  ctx.bezierCurveTo(-90, -10, -130, -28, -160, -18);
  ctx.bezierCurveTo(-130, -8, -95, 12, -50, 14);
  ctx.closePath();
  ctx.fillStyle = dinoTex;
  ctx.fill();
  ctx.stroke();

  // Neck (S-curve)
  ctx.beginPath();
  ctx.moveTo(28, -50);
  ctx.bezierCurveTo(48, -90, 80, -110, 92, -145);
  ctx.lineTo(104, -138);
  ctx.bezierCurveTo(96, -100, 62, -85, 46, -45);
  ctx.closePath();
  ctx.fillStyle = dinoTex;
  ctx.fill();
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.moveTo(88, -152);
  ctx.bezierCurveTo(102, -168, 126, -166, 136, -152);
  ctx.bezierCurveTo(140, -144, 132, -136, 118, -134);
  ctx.bezierCurveTo(102, -132, 90, -138, 88, -152);
  ctx.closePath();
  ctx.fillStyle = dinoTex;
  ctx.fill();
  ctx.stroke();
  // jaw
  ctx.beginPath();
  ctx.moveTo(112, -140);
  ctx.quadraticCurveTo(128, -134, 138, -146);
  ctx.quadraticCurveTo(126, -128, 108, -132);
  ctx.closePath();
  ctx.fillStyle = '#173d19';
  ctx.fill();

  // Eye
  ctx.fillStyle = '#0d240e';
  ctx.beginPath();
  ctx.arc(116, -150, 5, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#e8d98a';
  ctx.beginPath();
  ctx.arc(117, -151, 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#000';
  ctx.beginPath();
  ctx.arc(117.5, -151, 1.1, 0, Math.PI * 2);
  ctx.fill();

  // Nostril
  ctx.fillStyle = 'rgba(8,25,8,0.8)';
  ctx.beginPath();
  ctx.arc(131, -155, 2, 0, Math.PI * 2);
  ctx.fill();

  // Legs
  function dinoLeg(x, w) {
    ctx.beginPath();
    ctx.moveTo(x - w, 8);
    ctx.quadraticCurveTo(x - w * 1.2, 30, x - w * 0.9, 48);
    ctx.lineTo(x + w * 0.9, 48);
    ctx.quadraticCurveTo(x + w * 1.2, 30, x + w, 8);
    ctx.closePath();
    ctx.fillStyle = dinoTex;
    ctx.fill();
    ctx.strokeStyle = 'rgba(10,35,12,0.6)';
    ctx.stroke();
    // toes
    ctx.fillStyle = '#1a441c';
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.ellipse(x + i * 8 + (i === 0 ? 0 : 0), 52, 9, 4, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  dinoLeg(-25, 12);
  dinoLeg(32, 12);

  // Arm (tiny)
  ctx.strokeStyle = '#1a441c';
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(30, -20);
  ctx.quadraticCurveTo(42, -12, 46, -2);
  ctx.stroke();

  // Back ridge plates
  ctx.fillStyle = '#2d6b30';
  for (let i = 0; i < 9; i++) {
    const bx = -40 + i * 11;
    const by = -62 + Math.sin(i * 0.6) * 12 + i * 1.2;
    ctx.beginPath();
    ctx.moveTo(bx, by + 10);
    ctx.quadraticCurveTo(bx + 4, by - 10, bx + 8, by + 10);
    ctx.closePath();
    ctx.fill();
  }
  // neck ridge
  for (let i = 0; i < 5; i++) {
    const t = i / 5;
    const bx = 34 + t * 55, by = -62 - t * 78;
    ctx.beginPath();
    ctx.moveTo(bx, by + 6);
    ctx.quadraticCurveTo(bx + 3, by - 8, bx + 6, by + 6);
    ctx.closePath();
    ctx.fill();
  }

  // Sculpted base plinth (it's a sculpture)
  ctx.fillStyle = '#9aa39b';
  ctx.beginPath();
  ctx.ellipse(0, 54, 105, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#848d86';
  ctx.beginPath();
  ctx.ellipse(0, 50, 105, 14, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(60,70,60,0.35)';
  ctx.fillRect(-105, 50, 210, 8);

  // shading on dino (left side)
  const shade = ctx.createLinearGradient(-80, 0, 90, 0);
  shade.addColorStop(0, 'rgba(0,20,5,0.25)');
  shade.addColorStop(0.5, 'rgba(0,20,5,0)');
  ctx.fillStyle = shade;
  ctx.beginPath();
  ctx.moveTo(-55, 10);
  ctx.bezierCurveTo(-70, -45, -10, -70, 30, -55);
  ctx.bezierCurveTo(75, -40, 80, 5, 55, 15);
  ctx.bezierCurveTo(20, 30, -30, 30, -55, 10);
  ctx.closePath();
  ctx.fill();

  ctx.restore();

  // ---------- ground texture ----------
  for (let i = 0; i < 500; i++) {
    const x = Math.random() * 512;
    const y = 370 + Math.random() * 140;
    ctx.fillStyle = `hsla(${80 + Math.random() * 40}, ${25 + Math.random() * 25}%, ${30 + Math.random() * 25}%, ${0.15 + Math.random() * 0.3})`;
    ctx.fillRect(x, y, 1 + Math.random() * 3, 1 + Math.random() * 2);
  }

  // ---------- white bird (swan-like) in foreground ----------
  ctx.save();
  ctx.translate(370, 420);
  ctx.scale(1.1, 1.1);

  // Shadow under bird
  ctx.fillStyle = 'rgba(20,35,18,0.35)';
  ctx.beginPath();
  ctx.ellipse(5, 62, 55, 12, 0, 0, Math.PI * 2);
  ctx.fill();

  const featherGrad = ctx.createLinearGradient(0, -80, 40, 60);
  featherGrad.addColorStop(0, '#ffffff');
  featherGrad.addColorStop(0.6, '#f4f6f4');
  featherGrad.addColorStop(1, '#d8dde2');

  // Body
  ctx.fillStyle = featherGrad;
  ctx.beginPath();
  ctx.moveTo(-40, 20);
  ctx.bezierCurveTo(-52, -28, -8, -46, 18, -34);
  ctx.bezierCurveTo(50, -20, 46, 22, 12, 32);
  ctx.bezierCurveTo(-15, 40, -32, 38, -40, 20);
  ctx.closePath();
  ctx.fill();

  // Tail feathers
  for (let i = 0; i < 6; i++) {
    ctx.fillStyle = i % 2 ? '#eef1f0' : '#ffffff';
    ctx.beginPath();
    ctx.moveTo(-36, 16 - i * 8);
    ctx.quadraticCurveTo(-62, 12 - i * 10, -74, 2 - i * 12);
    ctx.quadraticCurveTo(-58, 16 - i * 9, -34, 24 - i * 7);
    ctx.closePath();
    ctx.fill();
  }

  // Wing (layered covert feathers)
  ctx.beginPath();
  ctx.moveTo(-22, -14);
  ctx.quadraticCurveTo(8, -34, 30, -14);
  ctx.quadraticCurveTo(14, 12, -18, 6);
  ctx.closePath();
  ctx.fillStyle = '#fbfcfc';
  ctx.fill();
  ctx.strokeStyle = 'rgba(180,190,200,0.5)';
  ctx.lineWidth = 1;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(24 - i * 7, -16 + i * 1.5);
    ctx.quadraticCurveTo(14 - i * 7, 0, 4 - i * 6, 8 + i * 1.5);
    ctx.stroke();
  }

  // Neck (long, elegant curve)
  const neckGrad = ctx.createLinearGradient(50, -120, 90, -20);
  neckGrad.addColorStop(0, '#ffffff');
  neckGrad.addColorStop(1, '#e9edef');
  ctx.beginPath();
  ctx.moveTo(28, -28);
  ctx.bezierCurveTo(50, -55, 62, -85, 62, -118);
  ctx.lineTo(76, -118);
  ctx.bezierCurveTo(76, -80, 66, -50, 44, -22);
  ctx.closePath();
  ctx.fillStyle = neckGrad;
  ctx.fill();

  // Head
  ctx.beginPath();
  ctx.ellipse(70, -128, 13, 11, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Bill (orange, swan-like)
  ctx.beginPath();
  ctx.moveTo(80, -132);
  ctx.quadraticCurveTo(102, -133, 104, -126);
  ctx.quadraticCurveTo(96, -120, 80, -122);
  ctx.closePath();
  ctx.fillStyle = '#e8913a';
  ctx.fill();
  ctx.fillStyle = '#c47426';
  ctx.beginPath();
  ctx.moveTo(80, -126);
  ctx.quadraticCurveTo(95, -125.5, 104, -126);
  ctx.quadraticCurveTo(96, -123, 80, -124);
  ctx.closePath();
  ctx.fill();
  // nostril
  ctx.fillStyle = '#8a5a1d';
  ctx.beginPath();
  ctx.ellipse(90, -130, 1.6, 1, 0.3, 0, Math.PI * 2);
  ctx.fill();

  // Eye
  ctx.fillStyle = '#1a1a1a';
  ctx.beginPath();
  ctx.arc(74, -131, 2.6, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  ctx.beginPath();
  ctx.arc(74.8, -131.8, 0.9, 0, Math.PI * 2);
  ctx.fill();

  // Crown bump
  ctx.beginPath();
  ctx.arc(66, -136, 5, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();

  // Legs
  ctx.strokeStyle = '#3d3d3d';
  ctx.lineCap = 'round';
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(-2, 28);
  ctx.quadraticCurveTo(-4, 46, -8, 58);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(12, 30);
  ctx.quadraticCurveTo(14, 46, 10, 58);
  ctx.stroke();
  // feet
  ctx.lineWidth = 3;
  for (const fx of [-8, 10]) {
    ctx.beginPath();
    ctx.moveTo(fx, 58);
    ctx.lineTo(fx - 9, 64);
    ctx.moveTo(fx, 58);
    ctx.lineTo(fx + 1, 64);
    ctx.moveTo(fx, 58);
    ctx.lineTo(fx + 9, 64);
    ctx.stroke();
  }

  // Water shimmer at bird's feet
  ctx.fillStyle = 'rgba(150,180,170,0.5)';
  ctx.beginPath();
  ctx.ellipse(5, 66, 60, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.ellipse(-30 + i * 15, 66 + Math.sin(i) * 3, 12, 2.5, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  ctx.restore();

  // ---------- dappled shadows & light ----------
  // shadow patches on ground
  for (let i = 0; i < 55; i++) {
    const x = Math.random() * 512;
    const y = 380 + Math.random() * 130;
    const r = 8 + Math.random() * 26;
    ctx.fillStyle = `rgba(20,40,20,${0.05 + Math.random() * 0.12})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.5, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  }
  // light patches
  for (let i = 0; i < 45; i++) {
    const x = Math.random() * 512;
    const y = 375 + Math.random() * 135;
    const r = 6 + Math.random() * 20;
    ctx.fillStyle = `rgba(255,255,220,${0.05 + Math.random() * 0.1})`;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.45, Math.random(), 0, Math.PI * 2);
    ctx.fill();
  }

  // A few leaf silhouettes drifting / overhead foliage hint at top
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 512;
    const y = Math.random() * 90;
    ctx.fillStyle = `rgba(20,45,20,${0.1 + Math.random() * 0.2})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 12 + Math.random() * 14, 6 + Math.random() * 6, Math.random() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft vignette
  const vig = ctx.createRadialGradient(256, 240, 150, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(10,20,10,0.28)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}