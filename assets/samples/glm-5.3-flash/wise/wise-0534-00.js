async function render(stage) {
  stage.style.width = '512px';
  stage.style.height = '512px';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // Sky gradient
  const sky = ctx.createLinearGradient(0, 0, 0, H * 0.55);
  sky.addColorStop(0, '#7fb2d9');
  sky.addColorStop(0.5, '#cfe0e8');
  sky.addColorStop(1, '#f5e6c8');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Sun glow
  const sun = ctx.createRadialGradient(400, 100, 10, 400, 100, 130);
  sun.addColorStop(0, 'rgba(255,244,214,0.95)');
  sun.addColorStop(0.3, 'rgba(255,220,160,0.45)');
  sun.addColorStop(1, 'rgba(255,220,160,0)');
  ctx.fillStyle = sun;
  ctx.fillRect(270, -30, 260, 260);
  ctx.beginPath();
  ctx.arc(400, 100, 28, 0, Math.PI * 2);
  ctx.fillStyle = '#fff6dd';
  ctx.fill();

  // Clouds
  function cloud(x, y, s) {
    ctx.fillStyle = 'rgba(255,255,255,0.85)';
    for (const [dx, dy, r] of [[0,0,22],[24,-6,18],[48,2,20],[-22,4,16]]) {
      ctx.beginPath();
      ctx.arc(x + dx * s, y + dy * s, r * s, 0, Math.PI * 2);
      ctx.fill();
    }
  }
  cloud(90, 70, 0.8);
  cloud(230, 50, 0.55);
  cloud(140, 120, 0.4);

  // Distant hills
  function hill(color, baseY, amp, seed) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let x = 0; x <= W; x += 8) {
      const y = baseY + Math.sin(x * 0.01 + seed) * amp + Math.sin(x * 0.03 + seed * 2) * amp * 0.4;
      ctx.lineTo(x, y);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.fill();
  }
  hill('#a8b98a', 250, 18, 1);
  hill('#93a86f', 285, 14, 4);

  // Field ground
  const field = ctx.createLinearGradient(0, 300, 0, H);
  field.addColorStop(0, '#9aa85e');
  field.addColorStop(0.4, '#8a7d4a');
  field.addColorStop(1, '#6e5f38');
  ctx.fillStyle = field;
  ctx.fillRect(0, 300, W, H - 300);

  // Field furrows (perspective rows)
  ctx.strokeStyle = 'rgba(60,50,30,0.25)';
  for (let i = 0; i < 8; i++) {
    const y0 = 310 + i * i * 3.2;
    ctx.lineWidth = 1 + i * 0.9;
    ctx.beginPath();
    ctx.moveTo(0, y0);
    ctx.quadraticCurveTo(W / 2, y0 + 6, W, y0);
    ctx.stroke();
  }

  // Grass tufts
  function tuft(x, y, s, color) {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.5 * s;
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + i * 3 * s, y - 6 * s, x + i * 5 * s, y - 11 * s);
      ctx.stroke();
    }
  }
  for (let i = 0; i < 60; i++) {
    const t = Math.random();
    const y = 320 + t * t * 180;
    const x = Math.random() * W;
    const s = 0.4 + t * 1.4;
    tuft(x, y, s, t > 0.5 ? 'rgba(120,100,50,0.7)' : 'rgba(140,120,60,0.7)');
  }

  // Pumpkin drawing
  function pumpkin(x, y, r, hue, squash) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, squash);
    // shadow
    ctx.fillStyle = 'rgba(40,30,15,0.3)';
    ctx.beginPath();
    ctx.ellipse(0, r * 0.85, r * 1.05, r * 0.28, 0, 0, Math.PI * 2);
    ctx.fill();
    // body lobes back-to-front
    const lobes = [-0.75, -0.4, 0, 0.4, 0.75];
    for (let i = lobes.length - 1; i >= 0; i--) {
      const off = lobes[i] * r * 0.72;
      const lr = r * (0.72 - Math.abs(lobes[i]) * 0.28);
      const g = ctx.createRadialGradient(off - lr * 0.3, -r * 0.35, lr * 0.1, off, 0, lr * 1.15);
      const l = 1 - Math.abs(lobes[i]) * 0.28;
      g.addColorStop(0, `hsl(${hue},72%,${48 * l + 14}%)`);
      g.addColorStop(1, `hsl(${hue - 6},68%,${26 * l}%)`);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(off, 0, lr, r, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // highlight
    ctx.fillStyle = 'rgba(255,240,200,0.28)';
    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 0.45, r * 0.22, r * 0.34, -0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    // stem
    ctx.strokeStyle = '#4d6b2f';
    ctx.lineWidth = r * 0.14;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x, y - r * squash + 2);
    ctx.quadraticCurveTo(x + r * 0.15, y - r * squash - r * 0.3, x + r * 0.3, y - r * squash - r * 0.42);
    ctx.stroke();
    // curly vine tendril
    ctx.strokeStyle = '#5a7a35';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(x + r * 0.3, y - r * squash - r * 0.3);
    ctx.bezierCurveTo(x + r * 0.7, y - r * squash - r * 0.9, x + r * 1.0, y - r * squash - r * 0.3, x + r * 0.75, y - r * squash - r * 0.65);
    ctx.stroke();
  }

  // Pumpkins scattered with perspective (rows going back)
  const spots = [
    [80, 430, 34, 24], [200, 455, 40, 27], [330, 470, 44, 30],
    [455, 440, 32, 23], [140, 490, 46, 28], [290, 505, 48, 28],
    [430, 500, 40, 26], [60, 500, 38, 26],
    [110, 385, 22, 19], [250, 395, 24, 19], [380, 390, 20, 17],
    [470, 375, 17, 15], [180, 360, 15, 14], [320, 350, 13, 12],
    [70, 340, 11, 10], [440, 335, 10, 9], [230, 330, 9, 8],
    [350, 320, 8, 7], [150, 315, 7, 6], [420, 312, 6, 5]
  ];
  for (const [x, y, r, sq] of spots) {
    pumpkin(x, y, r, 22 + Math.random() * 8, sq / r);
  }

  // Small green unripe pumpkins
  function greenPumpkin(x, y, r) {
    const g = ctx.createRadialGradient(x - r * 0.3, y - r * 0.3, r * 0.1, x, y, r);
    g.addColorStop(0, '#9ab54f');
    g.addColorStop(1, '#5c7233');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r, r * 0.75, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#3e4d22';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y - r * 0.7);
    ctx.lineTo(x + 2, y - r * 1.1);
    ctx.stroke();
  }
  greenPumpkin(500 - 60, 420, 10);
  greenPumpkin(300, 470, 12);
  greenPumpkin(40, 400, 8);

  // Fallen autumn leaves
  const leafColors = ['#c9622b', '#b5432a', '#d9963a', '#8f4a1e', '#cf7a2d'];
  function leaf(x, y, s, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -5 * s);
    ctx.quadraticCurveTo(5 * s, -2 * s, 0, 5 * s);
    ctx.quadraticCurveTo(-5 * s, -2 * s, 0, -5 * s);
    ctx.fill();
    ctx.strokeStyle = 'rgba(90,50,20,0.6)';
    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, -4 * s);
    ctx.lineTo(0, 4 * s);
    ctx.stroke();
    ctx.restore();
  }
  for (let i = 0; i < 45; i++) {
    const t = Math.random();
    const y = 310 + t * t * 195;
    leaf(Math.random() * W, y, 0.8 + t * 2.2, Math.random() * Math.PI * 2, leafColors[i % leafColors.length]);
  }
  // Floating falling leaves in sky
  for (let i = 0; i < 10; i++) {
    leaf(Math.random() * W, 150 + Math.random() * 150, 0.7 + Math.random(), Math.random() * 6, leafColors[i % 5]);
  }

  // Foreground vignette
  const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.35, W / 2, H / 2, H * 0.75);
  vig.addColorStop(0, 'rgba(0,0,0,0)');
  vig.addColorStop(1, 'rgba(30,20,10,0.35)');
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}