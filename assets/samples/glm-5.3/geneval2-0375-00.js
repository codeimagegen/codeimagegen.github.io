async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.background = 'linear-gradient(#8ecae6 0%, #bde0fe 55%, #e9c46a 55%, #dda15e 100%)';
  stage.style.overflow = 'hidden';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.position = 'absolute';
  canvas.style.inset = '0';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, '#7ec8e3');
  sky.addColorStop(1, '#cdeffd');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 280);

  // Sun
  ctx.fillStyle = '#ffd166';
  ctx.beginPath();
  ctx.arc(430, 60, 34, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = 'rgba(255,209,102,0.25)';
  ctx.beginPath();
  ctx.arc(430, 60, 50, 0, Math.PI * 2);
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 280, 0, 512);
  ground.addColorStop(0, '#c8a05a');
  ground.addColorStop(1, '#a3762f');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 280, 512, 232);

  // Distant hills
  ctx.fillStyle = '#b08d57';
  ctx.beginPath();
  ctx.moveTo(0, 280);
  ctx.quadraticCurveTo(120, 220, 260, 280);
  ctx.quadraticCurveTo(390, 225, 512, 278);
  ctx.lineTo(512, 290);
  ctx.lineTo(0, 290);
  ctx.fill();

  // Clouds
  function cloud(x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.9)';
    ctx.beginPath();
    ctx.arc(x, y, 18 * s, 0, Math.PI * 2);
    ctx.arc(x + 22 * s, y - 8 * s, 14 * s, 0, Math.PI * 2);
    ctx.arc(x + 45 * s, y, 16 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  cloud(80, 60, 1);
  cloud(280, 90, 0.8);

  // Grass tufts
  ctx.strokeStyle = '#8a6b2e';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 40; i++) {
    const x = Math.random() * 512, y = 300 + Math.random() * 200;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 3, y - 8);
    ctx.moveTo(x, y);
    ctx.lineTo(x + 3, y - 9);
    ctx.moveTo(x, y);
    ctx.lineTo(x, y - 10);
    ctx.stroke();
  }

  const YELLOW = '#f5d547';
  const YELLOW_DARK = '#d9b41f';

  function zebra(x, y, s, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);

    // Legs
    ctx.fillStyle = YELLOW;
    ctx.fillRect(-28, 0, 9, 42);
    ctx.fillRect(-6, 0, 9, 44);
    ctx.fillRect(12, 0, 9, 42);
    ctx.fillRect(30, 0, 8, 44);
    // Hooves
    ctx.fillStyle = '#333';
    ctx.fillRect(-28, 38, 9, 6);
    ctx.fillRect(-6, 40, 9, 6);
    ctx.fillRect(12, 38, 9, 6);
    ctx.fillRect(30, 40, 8, 6);
    // Leg stripes
    ctx.fillStyle = '#222';
    ctx.fillRect(-28, 10, 9, 4); ctx.fillRect(-28, 24, 9, 4);
    ctx.fillRect(-6, 12, 9, 4); ctx.fillRect(-6, 26, 9, 4);
    ctx.fillRect(12, 10, 9, 4); ctx.fillRect(12, 24, 9, 4);
    ctx.fillRect(30, 12, 8, 4); ctx.fillRect(30, 26, 8, 4);

    // Tail
    ctx.strokeStyle = YELLOW_DARK;
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-36, -30);
    ctx.quadraticCurveTo(-50, -20, -46, 5);
    ctx.stroke();
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.ellipse(-46, 8, 5, 9, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Body
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(0, -22, 40, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    // Body stripes
    ctx.fillStyle = '#222';
    for (let i = -3; i <= 3; i++) {
      const sx = i * 11;
      ctx.save();
      ctx.beginPath();
      ctx.ellipse(0, -22, 40, 22, 0, 0, Math.PI * 2);
      ctx.clip();
      ctx.beginPath();
      ctx.moveTo(sx - 4, -44);
      ctx.quadraticCurveTo(sx + 1, -22, sx - 3, 0);
      ctx.lineTo(sx + 5, 0);
      ctx.quadraticCurveTo(sx + 9, -22, sx + 6, -44);
      ctx.fill();
      ctx.restore();
    }

    // Neck
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.moveTo(24, -34);
    ctx.lineTo(38, -66);
    ctx.lineTo(56, -58);
    ctx.lineTo(44, -24);
    ctx.closePath();
    ctx.fill();
    // Neck stripes
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(24, -34);
    ctx.lineTo(38, -66);
    ctx.lineTo(56, -58);
    ctx.lineTo(44, -24);
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = '#222';
    for (let i = 0; i < 4; i++) {
      ctx.save();
      ctx.translate(28 + i * 8, -24);
      ctx.rotate(-0.6);
      ctx.fillRect(-3, -44, 6, 44);
      ctx.restore();
    }
    ctx.restore();

    // Mane
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.moveTo(36, -66);
    ctx.lineTo(56, -60);
    ctx.lineTo(60, -52);
    ctx.lineTo(38, -58);
    ctx.closePath();
    ctx.fill();

    // Head
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(56, -60, 14, 9, -0.15, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle
    ctx.fillStyle = YELLOW_DARK;
    ctx.beginPath();
    ctx.ellipse(66, -57, 6, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Head stripes
    ctx.fillStyle = '#222';
    ctx.fillRect(50, -68, 4, 16);
    ctx.fillRect(58, -68, 4, 16);
    // Eye
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(58, -63, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(59, -63, 1.6, 0, Math.PI * 2);
    ctx.fill();
    // Ears
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(48, -72, 5, 8, -0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(48, -72);
    ctx.lineTo(48, -65);
    ctx.stroke();

    // Shadow
    ctx.restore();
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(x + (flip ? 10 : -6) * s, y + 44 * s, 46 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  function dog(x, y, s, flip) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);

    // Tail
    ctx.strokeStyle = YELLOW_DARK;
    ctx.lineWidth = 6;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-26, -26);
    ctx.quadraticCurveTo(-42, -40, -36, -50);
    ctx.stroke();

    // Legs
    ctx.fillStyle = YELLOW;
    ctx.fillRect(-22, 0, 8, 30);
    ctx.fillRect(-4, 0, 8, 30);
    ctx.fillRect(12, 0, 8, 30);
    // Paws
    ctx.fillStyle = YELLOW_DARK;
    ctx.fillRect(-22, 26, 8, 5);
    ctx.fillRect(-4, 26, 8, 5);
    ctx.fillRect(12, 26, 8, 5);

    // Body
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(0, -20, 28, 17, 0, 0, Math.PI * 2);
    ctx.fill();

    // Chest patch
    ctx.fillStyle = '#ffe38a';
    ctx.beginPath();
    ctx.ellipse(14, -16, 10, 10, 0, 0, Math.PI * 2);
    ctx.fill();

    // Neck + head
    ctx.fillStyle = YELLOW;
    ctx.beginPath();
    ctx.ellipse(30, -40, 15, 13, 0, 0, Math.PI * 2);
    ctx.fill();
    // Muzzle
    ctx.fillStyle = '#ffe38a';
    ctx.beginPath();
    ctx.ellipse(43, -36, 8, 6, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // Nose
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.ellipse(48, -37, 3, 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    // Mouth
    ctx.strokeStyle = '#7a5c14';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.arc(42, -32, 5, 0.2, Math.PI - 0.4);
    ctx.stroke();

    // Ears
    ctx.fillStyle = YELLOW_DARK;
    ctx.beginPath();
    ctx.ellipse(20, -52, 6, 11, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(38, -52, 6, 11, -0.5, 0, Math.PI * 2);
    ctx.fill();

    // Eye
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(34, -44, 3.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(35, -44, 1.8, 0, Math.PI * 2);
    ctx.fill();
    // Eyebrow
    ctx.fillStyle = YELLOW_DARK;
    ctx.fillRect(30, -50, 9, 2);

    ctx.restore();
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.18)';
    ctx.beginPath();
    ctx.ellipse(x - 4 * s, y + 31 * s, 34 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Five yellow zebras
  zebra(110, 200, 1.0, false);
  zebra(300, 215, 0.95, false);
  zebra(430, 190, 0.9, true);
  zebra(200, 330, 1.1, false);
  zebra(400, 340, 1.05, true);

  // Two yellow dogs
  dog(80, 400, 1.1, false);
  dog(330, 430, 1.0, true);

  // Slight vignette for realism
  const vg = ctx.createRadialGradient(256, 256, 200, 256, 256, 380);
  vg.addColorStop(0, 'rgba(0,0,0,0)');
  vg.addColorStop(1, 'rgba(0,0,0,0.12)');
  ctx.fillStyle = vg;
  ctx.fillRect(0, 0, 512, 512);
}