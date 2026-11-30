async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 87431;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function ellipse(x, y, rx, ry, color, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, color, width) {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#7eb8d4");
  sky.addColorStop(0.55, "#b8d8d4");
  sky.addColorStop(1, "#dce5c8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 18; i++) {
    const x = rand() * 560 - 20, y = 25 + rand() * 110;
    ellipse(x, y, 35 + rand() * 55, 8 + rand() * 14, "#ffffff", rand() * 0.2 - 0.1);
  }
  ctx.globalAlpha = 1;

  // Distant tree line
  ctx.fillStyle = "#5a8a55";
  ctx.beginPath();
  ctx.moveTo(0, 218);
  for (let x = 0; x <= W; x += 8) {
    const y = 175 + Math.sin(x * 0.045) * 12 + rand() * 22;
    ctx.lineTo(x, y);
  }
  ctx.lineTo(W, 285);
  ctx.lineTo(0, 285);
  ctx.fill();

  // Tree trunks
  for (let i = 0; i < 12; i++) {
    const x = i * 48 + rand() * 25;
    const top = 105 + rand() * 55;
    ctx.strokeStyle = `rgba(75,62,38,${0.35 + rand() * 0.25})`;
    ctx.lineWidth = 3 + rand() * 5;
    ctx.beginPath();
    ctx.moveTo(x, 270);
    ctx.quadraticCurveTo(x + rand() * 15 - 7, 180, x + rand() * 20 - 10, top);
    ctx.stroke();
  }

  // Foliage blobs
  for (let i = 0; i < 180; i++) {
    const x = rand() * W;
    const y = 125 + rand() * 145;
    const r = 8 + rand() * 22;
    const colors = ["#3e7044", "#4d824b", "#629351", "#7da35a", "#35663e"];
    ellipse(x, y, r, r * (0.65 + rand() * 0.35), colors[Math.floor(rand() * colors.length)], rand() * Math.PI);
  }

  // Garden ground
  const ground = ctx.createLinearGradient(0, 245, 0, H);
  ground.addColorStop(0, "#7ba34e");
  ground.addColorStop(0.45, "#5b8a3e");
  ground.addColorStop(1, "#3e6832");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 245, W, H - 245);

  // Winding path
  ctx.fillStyle = "#c9b184";
  ctx.beginPath();
  ctx.moveTo(245, 250);
  ctx.quadraticCurveTo(285, 300, 220, 350);
  ctx.quadraticCurveTo(155, 405, 185, 512);
  ctx.lineTo(330, 512);
  ctx.quadraticCurveTo(285, 420, 310, 365);
  ctx.quadraticCurveTo(330, 310, 275, 250);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 90; i++) {
    const x = 175 + rand() * 150;
    const y = 270 + rand() * 240;
    ellipse(x, y, 1 + rand() * 3, 0.5 + rand() * 1.5, "#806b4a", rand() * Math.PI);
  }
  ctx.globalAlpha = 1;

  // Grass blades
  for (let i = 0; i < 450; i++) {
    const x = rand() * W;
    const y = 260 + rand() * 252;
    const h = 3 + rand() * 14;
    const lean = (rand() - 0.5) * 8;
    line(x, y, x + lean, y - h, rand() > 0.5 ? "rgba(38,91,35,0.55)" : "rgba(116,145,53,0.6)", 0.5 + rand());
  }

  function leaf(x, y, size, angle, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * 0.7, -size * 0.55, size, 0);
    ctx.quadraticCurveTo(size * 0.55, size * 0.45, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  function flower(x, y, scale, petalColor, centerColor) {
    // stem
    line(x, y + 4 * scale, x + (rand() - 0.5) * 8 * scale, y + 35 * scale, "#3d7035", 1.2 * scale);
    leaf(x - 2 * scale, y + 20 * scale, 7 * scale, -2.5, "#4d8a3d");
    leaf(x + 2 * scale, y + 25 * scale, 6 * scale, -0.7, "#5a9140");

    // petals
    for (let p = 0; p < 7; p++) {
      const a = p * Math.PI * 2 / 7;
      ellipse(
        x + Math.cos(a) * 5 * scale,
        y + Math.sin(a) * 5 * scale,
        4.5 * scale,
        8 * scale,
        petalColor,
        a + Math.PI / 2
      );
    }
    ellipse(x, y, 3.2 * scale, 3.2 * scale, centerColor);
    ellipse(x - scale, y - scale, scale, scale, "rgba(255,235,120,0.7)");
  }

  // Flower beds
  const flowers = [];
  for (let i = 0; i < 110; i++) {
    const side = rand() > 0.5 ? 1 : -1;
    const x = side > 0 ? 290 + rand() * 220 : rand() * 220;
    const y = 275 + rand() * 225;
    const scale = 0.45 + (y - 270) / 280;
    const colors = ["#e85d6a", "#f08ca8", "#f4d34e", "#ffffff", "#9b6bc4", "#e8783e"];
    flowers.push({ x, y, s: scale, c: colors[Math.floor(rand() * colors.length)] });
  }
  flowers.sort((a, b) => a.y - b.y);
  for (const f of flowers) flower(f.x, f.y, f.s, f.c, "#70452b");

  // Foreground large flowers
  flower(55, 438, 1.45, "#e85d6a", "#6b4028");
  flower(105, 475, 1.25, "#f4d34e", "#70452b");
  flower(420, 445, 1.5, "#9b6bc4", "#6b4028");
  flower(470, 480, 1.2, "#ffffff", "#d4a832");
  flower(355, 490, 1.1, "#e8783e", "#6b4028");

  // Butterfly
  function butterfly(x, y, size, angle, wingColor, phase) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const flap = 0.65 + Math.sin(phase) * 0.35;

    ctx.globalAlpha = 0.9;
    ctx.fillStyle = wingColor;
    ctx.beginPath();
    ctx.moveTo(-2, 0);
    ctx.quadraticCurveTo(-size * 1.4 * flap, -size * 1.25, -size * 1.25 * flap, -size * 0.15);
    ctx.quadraticCurveTo(-size * 0.75, size * 0.25, -2, 2);
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(2, 0);
    ctx.quadraticCurveTo(size * 1.4 * flap, -size * 1.25, size * 1.25 * flap, -size * 0.15);
    ctx.quadraticCurveTo(size * 0.75, size * 0.25, 2, 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255,255,255,0.35)";
    ctx.beginPath();
    ctx.ellipse(-size * 0.65 * flap, -size * 0.55, size * 0.25, size * 0.45, -0.5, 0, Math.PI * 2);
    ctx.ellipse(size * 0.65 * flap, -size * 0.55, size * 0.25, size * 0.45, 0.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#3a2b25";
    ctx.lineWidth = Math.max(1, size * 0.12);
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.2);
    ctx.lineTo(0, size * 0.65);
    ctx.stroke();

    ctx.lineWidth = 0.6;
    ctx.beginPath();
    ctx.moveTo(0, -size * 0.15);
    ctx.quadraticCurveTo(-size * 0.35, -size * 0.7, -size * 0.55, -size * 0.75);
    ctx.moveTo(0, -size * 0.15);
    ctx.quadraticCurveTo(size * 0.35, -size * 0.7, size * 0.55, -size * 0.75);
    ctx.stroke();
    ctx.restore();
  }

  // Butterflies at varied depths
  butterfly(145, 175, 10, -0.3, "#f5a83e", 1.2);
  butterfly(365, 145, 8, 0.4, "#e85d8a", 2.8);
  butterfly(278, 220, 7, -0.8, "#7b5bc4", 4.1);
  butterfly(445, 265, 11, 0.2, "#f5d34e", 0.4);
  butterfly(82, 290, 6, 0.7, "#ffffff", 3.5);
  butterfly(325, 330, 9, -0.5, "#e8783e", 5.2);
  butterfly(190, 385, 7, 0.3, "#9b6bc4", 2.1);

  // Warm sunlight haze
  const haze = ctx.createRadialGradient(390, 80, 10, 390, 80, 350);
  haze.addColorStop(0, "rgba(255,245,190,0.18)");
  haze.addColorStop(1, "rgba(255,245,190,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, H);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(20,45,25,0.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}