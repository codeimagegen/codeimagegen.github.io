async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, '#7ec8e8');
  sky.addColorStop(0.6, '#bfe4f2');
  sky.addColorStop(1, '#e8f4e2');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun glow
  const sunG = ctx.createRadialGradient(430, 70, 5, 430, 70, 90);
  sunG.addColorStop(0, 'rgba(255,250,220,1)');
  sunG.addColorStop(1, 'rgba(255,250,220,0)');
  ctx.fillStyle = sunG;
  ctx.fillRect(320, 0, 200, 180);
  ctx.fillStyle = '#fff7d6';
  ctx.beginPath(); ctx.arc(430, 70, 22, 0, Math.PI * 2); ctx.fill();

  // Distant hills
  ctx.fillStyle = '#a8c98a';
  ctx.beginPath();
  ctx.moveTo(0, 300);
  ctx.quadraticCurveTo(120, 250, 260, 295);
  ctx.quadraticCurveTo(400, 330, 512, 275);
  ctx.lineTo(512, 320); ctx.lineTo(0, 320); ctx.fill();

  // Water
  const water = ctx.createLinearGradient(0, 300, 0, H);
  water.addColorStop(0, '#8ecbe8');
  water.addColorStop(1, '#5aa8cc');
  ctx.fillStyle = water;
  ctx.fillRect(0, 310, W, H - 310);

  // Water shimmer lines
  ctx.strokeStyle = 'rgba(255,255,255,0.35)';
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 25; i++) {
    const y = 320 + Math.random() * 180;
    const x = Math.random() * W;
    const len = 15 + Math.random() * 50;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + len, y); ctx.stroke();
  }

  // Grass bank on left for the pig
  const bank = ctx.createLinearGradient(0, 320, 0, H);
  bank.addColorStop(0, '#8fc06b');
  bank.addColorStop(1, '#6ba34e');
  ctx.fillStyle = bank;
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.quadraticCurveTo(110, 315, 190, 380);
  ctx.quadraticCurveTo(230, 430, 200, H);
  ctx.lineTo(0, H); ctx.closePath(); ctx.fill();

  // tufts of grass
  ctx.strokeStyle = '#4d8a3a';
  ctx.lineWidth = 2;
  for (let i = 0; i < 30; i++) {
    const x = Math.random() * 190, y = 350 + Math.random() * 150;
    ctx.beginPath(); ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 3, y - 8, x + 6, y - 12); ctx.stroke();
  }

  // ===== Pig =====
  function drawPig(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 55, 70, 12, 0, 0, Math.PI * 2); ctx.fill();

    // legs
    ctx.fillStyle = '#e8989a';
    [[-38, 30], [-18, 34], [25, 34], [45, 30]].forEach(([lx, ly]) => {
      ctx.fillStyle = lx < 0 ? '#dd8b8d' : '#e8989a';
      ctx.fillRect(lx, ly, 14, 26);
      ctx.fillStyle = '#c97a7c';
      ctx.fillRect(lx - 1, ly + 22, 16, 6);
    });

    // body
    const bodyG = ctx.createLinearGradient(0, -20, 0, 50);
    bodyG.addColorStop(0, '#f2b0b2');
    bodyG.addColorStop(1, '#e09294');
    ctx.fillStyle = bodyG;
    ctx.beginPath(); ctx.ellipse(0, 10, 62, 42, 0, 0, Math.PI * 2); ctx.fill();

    // head
    const headG = ctx.createRadialGradient(60, -35, 5, 60, -25, 40);
    headG.addColorStop(0, '#f6bfc1');
    headG.addColorStop(1, '#e8989a');
    ctx.fillStyle = headG;
    ctx.beginPath(); ctx.ellipse(60, -25, 34, 30, 0, 0, Math.PI * 2); ctx.fill();

    // ears
    ctx.fillStyle = '#dd8b8d';
    ctx.beginPath();
    ctx.moveTo(45, -48); ctx.lineTo(30, -62); ctx.lineTo(52, -55); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(75, -48); ctx.lineTo(88, -64); ctx.lineTo(66, -55); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#c97a7c';
    ctx.beginPath(); ctx.moveTo(45, -50); ctx.lineTo(34, -60); ctx.lineTo(50, -55); ctx.closePath(); ctx.fill();

    // snout
    ctx.fillStyle = '#d97e80';
    ctx.beginPath(); ctx.ellipse(72, -20, 15, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#b56567';
    ctx.beginPath(); ctx.arc(67, -20, 2.6, 0, Math.PI * 2); ctx.arc(77, -20, 2.6, 0, Math.PI * 2); ctx.fill();

    // eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.ellipse(58, -32, 5.5, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#2a1a1a';
    ctx.beginPath(); ctx.arc(60, -32, 3, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(61, -33.5, 1.1, 0, Math.PI * 2); ctx.fill();

    // curly tail
    ctx.strokeStyle = '#dd8b8d';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-60, 0);
    ctx.bezierCurveTo(-75, -5, -72, -18, -62, -14);
    ctx.bezierCurveTo(-55, -11, -65, -4, -58, 0);
    ctx.stroke();

    ctx.restore();
  }
  drawPig(100, 380, 0.85);

  // ===== Flamingos =====
  function drawFlamingo(x, y, s, flip, hueShift) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip * s, s);

    // shadow / reflection
    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.beginPath(); ctx.ellipse(6, 4, 40, 8, 0, 0, Math.PI * 2); ctx.fill();

    const pink = `hsl(${345 + hueShift}, 78%, 68%)`;
    const pinkDark = `hsl(${345 + hueShift}, 72%, 56%)`;

    // far leg (behind)
    ctx.strokeStyle = pinkDark;
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-2, -35);
    ctx.lineTo(6, 0);
    ctx.stroke();
    ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(6, 0); ctx.lineTo(18, 0); ctx.stroke();

    // body
    const bodyG = ctx.createRadialGradient(-5, -80, 5, -5, -70, 45);
    bodyG.addColorStop(0, `hsl(${345 + hueShift}, 85%, 78%)`);
    bodyG.addColorStop(1, pink);
    ctx.fillStyle = bodyG;
    ctx.beginPath(); ctx.ellipse(-5, -68, 34, 24, -0.15, 0, Math.PI * 2); ctx.fill();

    // tail feathers
    ctx.fillStyle = pinkDark;
    ctx.beginPath();
    ctx.moveTo(-35, -75);
    ctx.quadraticCurveTo(-52, -85, -46, -95);
    ctx.quadraticCurveTo(-38, -88, -30, -86);
    ctx.closePath(); ctx.fill();

    // wing
    ctx.fillStyle = `hsl(${345 + hueShift}, 75%, 62%)`;
    ctx.beginPath();
    ctx.ellipse(-8, -68, 24, 13, -0.35, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = `hsl(${345 + hueShift}, 70%, 55%)`;
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(-28 + i * 9, -76 + i * 2);
      ctx.quadraticCurveTo(-16 + i * 9, -62 + i * 2, -4 + i * 9, -66 + i * 2);
      ctx.stroke();
    }

    // neck
    ctx.strokeStyle = pink;
    ctx.lineWidth = 9;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(22, -80);
    ctx.bezierCurveTo(42, -85, 44, -120, 36, -148);
    ctx.stroke();

    // head
    ctx.fillStyle = `hsl(${345 + hueShift}, 85%, 74%)`;
    ctx.beginPath(); ctx.ellipse(36, -155, 11, 9, 0.3, 0, Math.PI * 2); ctx.fill();

    // beak
    ctx.fillStyle = '#f2c94c';
    ctx.beginPath();
    ctx.moveTo(44, -157);
    ctx.quadraticCurveTo(62, -152, 58, -145);
    ctx.quadraticCurveTo(52, -147, 44, -150);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#2b2b2b';
    ctx.beginPath();
    ctx.moveTo(46, -155);
    ctx.quadraticCurveTo(58, -152, 56, -148);
    ctx.lineTo(50, -149);
    ctx.closePath(); ctx.fill();

    // eye
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(39, -158, 3.2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#1a1a1a';
    ctx.beginPath(); ctx.arc(39.5, -158, 2, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(40.3, -158.8, 0.8, 0, Math.PI * 2); ctx.fill();

    // near leg
    ctx.strokeStyle = pink;
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(-2, -45);
    ctx.lineTo(-4, 0);
    ctx.stroke();
    // knee bump
    ctx.beginPath(); ctx.arc(-3, -22, 4, 0, Math.PI * 2); ctx.fill();
    // foot
    ctx.lineWidth = 4.5;
    ctx.strokeStyle = pink;
    ctx.beginPath(); ctx.moveTo(-4, 0); ctx.lineTo(10, 0); ctx.stroke();

    ctx.restore();
  }

  // Five flamingos, various poses
  drawFlamingo(230, 470, 1.0, 1, 0);
  drawFlamingo(300, 485, 1.15, 1, 8);
  drawFlamingo(370, 465, 0.95, 1, -6);
  drawFlamingo(440, 480, 1.1, -1, 4);
  drawFlamingo(480, 455, 0.85, 1, -3);

  // A few ripple rings around legs
  ctx.strokeStyle = 'rgba(255,255,255,0.4)';
  ctx.lineWidth = 1.5;
  [[230, 472], [300, 487], [370, 467], [440, 482], [480, 457]].forEach(([x, y]) => {
    for (let r = 10; r <= 24; r += 7) {
      ctx.beginPath();
      ctx.ellipse(x, y, r, r * 0.35, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
  });

  // Soft clouds
  ctx.fillStyle = 'rgba(255,255,255,0.85)';
  function cloud(x, y, s) {
    ctx.beginPath();
    ctx.arc(x, y, 18 * s, 0, Math.PI * 2);
    ctx.arc(x + 22 * s, y + 4 * s, 14 * s, 0, Math.PI * 2);
    ctx.arc(x - 20 * s, y + 5 * s, 13 * s, 0, Math.PI * 2);
    ctx.fill();
  }
  cloud(90, 60, 1.2);
  cloud(250, 90, 1);
  cloud(170, 130, 0.7);

  return Promise.resolve();
}