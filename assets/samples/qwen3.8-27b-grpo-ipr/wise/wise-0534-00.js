async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d98e4c;";
  
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 827364;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const lerp = (a, b, t) => a + (b - a) * t;

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function polygon(points, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#8eb8c9");
  sky.addColorStop(0.45, "#c9d4c5");
  sky.addColorStop(1, "#e8b878");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 290);

  // Soft clouds
  for (let i = 0; i < 22; i++) {
    const x = rand() * 540 - 20, y = 25 + rand() * 115;
    ellipse(x, y, 25 + rand() * 55, 5 + rand() * 12, "#f4e8d4", 0.08 + rand() * 0.1);
  }

  // Distant tree line
  ctx.fillStyle = "#53654a";
  ctx.beginPath();
  ctx.moveTo(0, 218);
  for (let x = 0; x <= 512; x += 8) {
    const h = 18 + rand() * 35;
    ctx.lineTo(x, 218 - h);
    ctx.lineTo(x + 4, 218 - h * 0.55);
  }
  ctx.lineTo(512, 270);
  ctx.lineTo(0, 270);
  ctx.closePath();
  ctx.fill();

  // Autumn trees in background
  function tree(x, base, scale, colors) {
    ctx.save();
    ctx.strokeStyle = "#5a402c";
    ctx.lineWidth = 3 * scale;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + 2 * scale, base - 75 * scale);
    ctx.stroke();

    for (let i = 0; i < 38; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 38 * scale;
      const px = x + Math.cos(a) * r;
      const py = base - 78 * scale + Math.sin(a) * r * 0.72;
      ellipse(px, py, (7 + rand() * 10) * scale, (5 + rand() * 8) * scale, colors[Math.floor(rand() * colors.length)], 0.85);
    }
    ctx.restore();
  }

  tree(42, 245, 0.9, ["#b85427", "#d47728", "#e3a13b", "#8f4528"]);
  tree(92, 247, 0.65, ["#c86a28", "#e0a13b", "#a84625"]);
  tree(448, 247, 0.95, ["#a84a25", "#d47728", "#e3a13b", "#7d4328"]);
  tree(490, 245, 0.7, ["#c85a27", "#e0a13b", "#914126"]);

  // Rolling fields
  const field = ctx.createLinearGradient(0, 235, 0, 512);
  field.addColorStop(0, "#9a7b3e");
  field.addColorStop(0.35, "#765d2e");
  field.addColorStop(1, "#3f3520");
  ctx.fillStyle = field;
  ctx.beginPath();
  ctx.moveTo(0, 245);
  ctx.quadraticCurveTo(130, 220, 255, 250);
  ctx.quadraticCurveTo(390, 275, 512, 235);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Field rows / furrows
  for (let i = 0; i < 18; i++) {
    const y = 270 + i * 14 + rand() * 5;
    ctx.strokeStyle = i % 2 ? "rgba(50,38,20,.35)" : "rgba(190,145,65,.25)";
    ctx.lineWidth = 1 + i * 0.08;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.quadraticCurveTo(250, y - 18 + rand() * 8, 512, y + rand() * 10);
    ctx.stroke();
  }

  // Vine leaves scattered across field
  for (let i = 0; i < 220; i++) {
    const x = rand() * 512;
    const y = 265 + rand() * 245;
    const s = 0.35 + (y - 260) / 250 * 0.8;
    const col = ["#4d5428", "#68602d", "#7d6a2e", "#3e4a27", "#9a702c"][Math.floor(rand() * 5)];
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rand() * Math.PI);
    ctx.fillStyle = col;
    ctx.globalAlpha = 0.7 + rand() * 0.3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(4 * s, -5 * s);
    ctx.lineTo(8 * s, -2 * s);
    ctx.lineTo(6 * s, 3 * s);
    ctx.lineTo(0, 2 * s);
    ctx.lineTo(-5 * s, 5 * s);
    ctx.lineTo(-4 * s, 0);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Pumpkins
  function pumpkin(x, y, w, h, hue) {
    ctx.save();
    ctx.translate(x, y);

    // shadow
    ellipse(2, h * 0.42, w * 0.58, h * 0.16, "#241d13", 0.45);

    // stem
    ctx.strokeStyle = "#4b3b22";
    ctx.lineWidth = Math.max(2, w * 0.07);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(0, -h * 0.38);
    ctx.quadraticCurveTo(-2, -h * 0.58, 4, -h * 0.68);
    ctx.stroke();

    // lobes
    const lobes = [
      [-0.34, 0.88, "#c95a1d"],
      [-0.17, 1.0, hue],
      [0, 1.05, "#e87922"],
      [0.18, 1.0, hue],
      [0.35, 0.86, "#b94d18"]
    ];
    for (const [ox, sy, color] of lobes) {
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.ellipse(ox * w, 0, w * 0.28, h * sy * 0.48, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    // highlights and ridges
    ctx.strokeStyle = "rgba(105,38,12,.45)";
    ctx.lineWidth = Math.max(1, w * 0.025);
    for (let i = -2; i <= 2; i++) {
      ctx.beginPath();
      ctx.moveTo(i * w * 0.13, -h * 0.34);
      ctx.quadraticCurveTo(i * w * 0.22, 0, i * w * 0.12, h * 0.36);
      ctx.stroke();
    }
    ellipse(-w * 0.18, -h * 0.12, w * 0.1, h * 0.22, "#f5a344", 0.28);
    ctx.restore();
  }

  // Midground pumpkins
  pumpkin(72, 318, 22, 17, "#d96820");
  pumpkin(145, 302, 17, 13, "#e07b25");
  pumpkin(218, 326, 25, 18, "#c95718");
  pumpkin(302, 300, 18, 14, "#e28a2b");
  pumpkin(378, 322, 27, 19, "#d3611d");
  pumpkin(454, 294, 16, 12, "#e38a2c");
  pumpkin(270, 365, 31, 22, "#c95718");
  pumpkin(112, 378, 28, 20, "#e07b22");
  pumpkin(421, 378, 34, 24, "#d3611d");

  // Foreground pumpkins
  pumpkin(55, 447, 58, 43, "#d9651c");
  pumpkin(157, 425, 48, 36, "#e87d22");
  pumpkin(267, 462, 68, 49, "#c95317");
  pumpkin(382, 421, 52, 39, "#e17a20");
  pumpkin(472, 468, 62, 45, "#ca5a18");

  // Foreground grass blades
  for (let i = 0; i < 180; i++) {
    const x = rand() * 512;
    const y = 420 + rand() * 92;
    const h = 5 + rand() * 22;
    ctx.strokeStyle = ["#3b3a20", "#554522", "#70552a", "#8a682d"][Math.floor(rand() * 4)];
    ctx.lineWidth = 0.5 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - 0.5) * 8, y - h * 0.5, x + (rand() - 0.5) * 10, y - h);
    ctx.stroke();
  }

  // Warm sunlight wash
  const glow = ctx.createRadialGradient(280, 180, 20, 280, 180, 380);
  glow.addColorStop(0, "rgba(255,220,145,.18)");
  glow.addColorStop(1, "rgba(255,180,80,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(25,18,10,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}