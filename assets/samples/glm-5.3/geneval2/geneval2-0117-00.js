async function render(stage) {
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- Sky background ----------
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#7fb8e8');
  sky.addColorStop(0.6, '#b8dcf2');
  sky.addColorStop(1, '#e8dcc0');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Sun glow
  const sun = ctx.createRadialGradient(430, 70, 10, 430, 70, 120);
  sun.addColorStop(0, 'rgba(255,250,220,0.95)');
  sun.addColorStop(1, 'rgba(255,250,220,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(0, 0, 512, 512);

  // Distant hills
  ctx.fillStyle = '#a8c48a';
  ctx.beginPath();
  ctx.moveTo(0, 360);
  ctx.quadraticCurveTo(150, 300, 320, 355);
  ctx.quadraticCurveTo(430, 390, 512, 340);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 360, 0, 512);
  ground.addColorStop(0, '#8aab5c');
  ground.addColorStop(1, '#5c7a3a');
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 375);
  ctx.quadraticCurveTo(256, 350, 512, 378);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Grass tufts
  ctx.strokeStyle = '#4a6b2e';
  ctx.lineWidth = 2;
  for (let i = 0; i < 60; i++) {
    const x = Math.random() * 512;
    const y = 395 + Math.random() * 110;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (Math.random() * 8 - 4), y - 8 - Math.random() * 8);
    ctx.stroke();
  }

  // ---------- Shadows ----------
  ctx.fillStyle = 'rgba(0,0,0,0.22)';
  ctx.beginPath();
  ctx.ellipse(270, 430, 105, 16, 0, 0, Math.PI * 2);
  ctx.fill(); // dog shadow
  ctx.beginPath();
  ctx.ellipse(160, 452, 70, 10, 0, 0, Math.PI * 2);
  ctx.fill(); // lion shadow (smaller, airborne)

  // ---------- Dog (sparkling, standing, looking up) ----------
  function drawDog() {
    ctx.save();
    ctx.translate(300, 355);

    // Body
    const dogBody = ctx.createLinearGradient(0, 0, 0, 80);
    dogBody.addColorStop(0, '#d9a05b');
    dogBody.addColorStop(1, '#a9773c');
    ctx.fillStyle = dogBody;
    ctx.beginPath();
    ctx.ellipse(0, 40, 55, 32, -0.1, 0, Math.PI * 2);
    ctx.fill();

    // Legs
    ctx.strokeStyle = '#a9773c';
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    [[-35, 25], [-18, 25], [20, 25], [38, 25]].forEach(([lx, ly]) => {
      ctx.beginPath();
      ctx.moveTo(lx, ly);
      ctx.lineTo(lx + (lx < 0 ? -6 : 6), 68);
      ctx.stroke();
    });

    // Tail wagging up
    ctx.strokeStyle = '#c98f4d';
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-50, 30);
    ctx.quadraticCurveTo(-78, 18, -72, -8);
    ctx.stroke();

    // Head looking up-left at the lion
    ctx.save();
    ctx.translate(-48, 12);
    ctx.rotate(-0.5);
    ctx.fillStyle = dogBody;
    ctx.beginPath();
    ctx.ellipse(0, 0, 26, 22, 0, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle
    ctx.fillStyle = '#e8c08a';
    ctx.beginPath();
    ctx.ellipse(-22, -6, 16, 11, -0.2, 0, Math.PI * 2);
    ctx.fill();
    // Nose
    ctx.fillStyle = '#2a1a12';
    ctx.beginPath();
    ctx.ellipse(-34, -9, 5, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    // Floppy ear
    ctx.fillStyle = '#8f5f2c';
    ctx.beginPath();
    ctx.ellipse(10, 12, 9, 16, 0.5, 0, Math.PI * 2);
    ctx.fill();
    // Eye looking up
    ctx.fillStyle = '#2a1a12';
    ctx.beginPath();
    ctx.arc(-10, -6, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(-11, -7, 1.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Sparkle aura around dog
    ctx.restore();
  }
  drawDog();

  // ---------- Lion (airborne, arcing over the dog, facing right) ----------
  function drawLion() {
    ctx.save();
    ctx.translate(170, 240);
    ctx.rotate(-0.28); // leaping arc tilt

    // Hind leg extended back
    ctx.strokeStyle = '#c98d3f';
    ctx.lineWidth = 16;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-40, 20);
    ctx.lineTo(-85, 45);
    ctx.stroke();
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(-38, 28);
    ctx.lineTo(-70, 62);
    ctx.stroke();

    // Tail with tuft
    ctx.strokeStyle = '#c98d3f';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(-58, 5);
    ctx.quadraticCurveTo(-95, -5, -105, -28);
    ctx.stroke();
    ctx.fillStyle = '#6b4318';
    ctx.beginPath();
    ctx.arc(-106, -31, 9, 0, Math.PI * 2);
    ctx.fill();

    // Body
    const lionBody = ctx.createLinearGradient(0, -25, 0, 35);
    lionBody.addColorStop(0, '#e3ab55');
    lionBody.addColorStop(1, '#c0802f');
    ctx.fillStyle = lionBody;
    ctx.beginPath();
    ctx.ellipse(0, 5, 62, 34, 0.05, 0, Math.PI * 2);
    ctx.fill();

    // Front legs reaching forward
    ctx.strokeStyle = '#d89c45';
    ctx.lineWidth = 15;
    ctx.beginPath();
    ctx.moveTo(38, 15);
    ctx.lineTo(88, -18);
    ctx.stroke();
    ctx.lineWidth = 11;
    ctx.beginPath();
    ctx.moveTo(42, 24);
    ctx.lineTo(80, 8);
    ctx.stroke();

    // Belly highlight
    ctx.fillStyle = 'rgba(255,240,200,0.35)';
    ctx.beginPath();
    ctx.ellipse(5, 22, 45, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    // Head
    ctx.save();
    ctx.translate(72, -22);

    // Mane
    const maneGrad = ctx.createRadialGradient(0, 0, 12, 0, 0, 42);
    maneGrad.addColorStop(0, '#7a4a15');
    maneGrad.addColorStop(1, '#a96b20');
    ctx.fillStyle = maneGrad;
    for (let a = 0; a < Math.PI * 2; a += Math.PI / 9) {
      ctx.beginPath();
      ctx.moveTo(0, 0);
      const r1 = 40, r2 = 30;
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.lineTo(Math.cos(a + 0.16) * r1, Math.sin(a + 0.16) * r1);
      ctx.closePath();
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 34, 0, Math.PI * 2);
    ctx.fill();

    // Face
    ctx.fillStyle = '#e3ab55';
    ctx.beginPath();
    ctx.ellipse(3, 0, 24, 21, 0, 0, Math.PI * 2);
    ctx.fill();

    // Muzzle
    ctx.fillStyle = '#f0c98a';
    ctx.beginPath();
    ctx.ellipse(20, 8, 14, 11, 0, 0, Math.PI * 2);
    ctx.fill();
    // Nose
    ctx.fillStyle = '#5a3216';
    ctx.beginPath();
    ctx.moveTo(30, 3);
    ctx.lineTo(34, 8);
    ctx.lineTo(28, 10);
    ctx.closePath();
    ctx.fill();
    // Mouth open in effort
    ctx.strokeStyle = '#5a3216';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(24, 12, 7, 0.1, Math.PI * 0.8);
    ctx.stroke();
    // Teeth
    ctx.fillStyle = '#fff';
    ctx.fillRect(20, 14, 3, 4);
    // Eye
    ctx.fillStyle = '#2a1a10';
    ctx.beginPath();
    ctx.ellipse(6, -6, 3.5, 4.5, 0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(5, -8, 1.4, 0, Math.PI * 2);
    ctx.fill();
    // Ear in mane
    ctx.fillStyle = '#c0802f';
    ctx.beginPath();
    ctx.ellipse(-16, -18, 8, 11, -0.4, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore(); // head
    ctx.restore(); // lion
  }
  drawLion();

  // ---------- Motion arcs under lion ----------
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 2;
  ctx.setLineDash([6, 8]);
  ctx.beginPath();
  ctx.moveTo(70, 380);
  ctx.quadraticCurveTo(170, 210, 290, 380);
  ctx.stroke();
  ctx.setLineDash([]);

  // ---------- Sparkles ----------
  function drawSparkle(x, y, s, rot, hue) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 2.5);
    g.addColorStop(0, `hsla(${hue},100%,90%,0.95)`);
    g.addColorStop(0.4, `hsla(${hue},100%,75%,0.6)`);
    g.addColorStop(1, `hsla(${hue},100%,70%,0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, s * 2.5, 0, Math.PI * 2);
    ctx.fill();
    // 4-point star
    ctx.fillStyle = `hsla(${hue},100%,95%,0.95)`;
    ctx.beginPath();
    ctx.moveTo(0, -s * 2);
    ctx.quadraticCurveTo(s * 0.3, -s * 0.3, s * 2, 0);
    ctx.quadraticCurveTo(s * 0.3, s * 0.3, 0, s * 2);
    ctx.quadraticCurveTo(-s * 0.3, s * 0.3, -s * 2, 0);
    ctx.quadraticCurveTo(-s * 0.3, -s * 0.3, 0, -s * 2);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sparkles concentrated around dog + a few ambient
  const sparkles = [
    [250, 340, 7, 0.3, 50], [320, 330, 6, 1.1, 45], [270, 395, 8, 0.6, 55],
    [345, 375, 5, 1.8, 40], [235, 375, 6, 2.2, 60], [310, 405, 5, 0.9, 48],
    [290, 355, 4, 2.6, 52], [355, 345, 5, 0.2, 42], [215, 330, 5, 1.4, 58],
    [330, 420, 4, 0.5, 46], [100, 200, 4, 1.0, 40], [400, 250, 5, 2.0, 55],
    [60, 150, 4, 0.7, 45], [450, 180, 4, 1.6, 50], [380, 130, 5, 0.4, 58]
  ];
  sparkles.forEach(([x, y, s, r, h]) => drawSparkle(x, y, s, r, h));

  // ---------- Subtle vignette for depth ----------
  const vig = ctx.createRadialGradient(256, 256, 200, 256, 256, 380);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(0,0,0,0.18)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);
}