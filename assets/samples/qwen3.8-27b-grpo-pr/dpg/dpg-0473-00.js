async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 512, H = 512, dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const rand = (a, b) => a + Math.random() * (b - a);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 245);
  sky.addColorStop(0, "#79c9ed");
  sky.addColorStop(0.55, "#a9ddf2");
  sky.addColorStop(1, "#d7f0ee");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 260);

  // Soft clouds
  ctx.save();
  ctx.globalAlpha = 0.32;
  ctx.filter = "blur(8px)";
  for (let i = 0; i < 14; i++) {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.ellipse(rand(0, 512), rand(35, 145), rand(25, 65), rand(5, 14), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 178);
  ctx.quadraticCurveTo(45, 132, 92, 164);
  ctx.quadraticCurveTo(145, 108, 205, 158);
  ctx.quadraticCurveTo(268, 112, 330, 157);
  ctx.quadraticCurveTo(405, 116, 512, 160);
  ctx.lineTo(512, 235);
  ctx.lineTo(0, 235);
  ctx.closePath();
  const hills = ctx.createLinearGradient(0, 120, 0, 235);
  hills.addColorStop(0, "#4e8b62");
  hills.addColorStop(1, "#236147");
  ctx.fillStyle = hills;
  ctx.fill();

  // Lake base
  const water = ctx.createLinearGradient(0, 190, 0, 512);
  water.addColorStop(0, "#42b9d4");
  water.addColorStop(0.35, "#168db7");
  water.addColorStop(1, "#07547e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 190, W, 322);

  // Reflected sky glow
  ctx.save();
  ctx.globalAlpha = 0.35;
  const glow = ctx.createRadialGradient(255, 210, 10, 255, 260, 260);
  glow.addColorStop(0, "#d8f7f5");
  glow.addColorStop(1, "rgba(90,210,230,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 190, W, 280);
  ctx.restore();

  // Water ripples
  ctx.save();
  for (let i = 0; i < 180; i++) {
    const y = rand(198, 510);
    const x = rand(0, 512);
    const len = rand(8, 65) * ((y - 180) / 330);
    ctx.strokeStyle = Math.random() > 0.5
      ? `rgba(210,248,244,${rand(0.08, 0.3)})`
      : `rgba(0,65,110,${rand(0.08, 0.25)})`;
    ctx.lineWidth = rand(0.5, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y + rand(-2, 2), x + len, y);
    ctx.stroke();
  }
  ctx.restore();

  // Tree line helper
  function tree(x, y, r, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.arc(x + r * 0.55, y + 3, r * 0.75, 0, Math.PI * 2);
    ctx.arc(x - r * 0.55, y + 5, r * 0.7, 0, Math.PI * 2);
    ctx.fill();
  }

  // Far shore vegetation
  ctx.fillStyle = "#1d593d";
  ctx.beginPath();
  ctx.moveTo(0, 195);
  for (let x = 0; x <= 512; x += 8) {
    ctx.quadraticCurveTo(x + 4, rand(168, 190), x + 8, rand(185, 205));
  }
  ctx.lineTo(512, 220);
  ctx.lineTo(0, 220);
  ctx.fill();

  for (let i = 0; i < 55; i++) {
    tree(rand(-10, 522), rand(165, 205), rand(5, 14),
      ["#174c35", "#236443", "#34764b", "#4a8950"][Math.floor(rand(0, 4))]);
  }

  // Left bank
  ctx.beginPath();
  ctx.moveTo(0, 205);
  ctx.quadraticCurveTo(55, 215, 105, 260);
  ctx.quadraticCurveTo(135, 292, 155, 345);
  ctx.quadraticCurveTo(100, 325, 0, 350);
  ctx.closePath();
  const leftBank = ctx.createLinearGradient(0, 200, 140, 360);
  leftBank.addColorStop(0, "#4b8a43");
  leftBank.addColorStop(1, "#174d32");
  ctx.fillStyle = leftBank;
  ctx.fill();

  // Right bank
  ctx.beginPath();
  ctx.moveTo(512, 198);
  ctx.quadraticCurveTo(455, 210, 410, 252);
  ctx.quadraticCurveTo(375, 286, 365, 335);
  ctx.quadraticCurveTo(430, 315, 512, 335);
  ctx.closePath();
  const rightBank = ctx.createLinearGradient(512, 200, 380, 350);
  rightBank.addColorStop(0, "#54964a");
  rightBank.addColorStop(1, "#1a5134");
  ctx.fillStyle = rightBank;
  ctx.fill();

  // Dense foreground trees
  for (let i = 0; i < 75; i++) {
    const left = Math.random() < 0.52;
    const x = left ? rand(-20, 145) : rand(375, 535);
    const y = rand(175, 310) + (left ? (x / 145) * 30 : ((535 - x) / 160) * 30);
    tree(x, y, rand(8, 22), ["#123f2d", "#1b5435", "#286b3d", "#397d43", "#54934a"][Math.floor(rand(0, 5))]);
  }

  // Grass at waterline
  ctx.strokeStyle = "#78a94e";
  ctx.lineWidth = 1.2;
  for (let i = 0; i < 100; i++) {
    const left = Math.random() < 0.5;
    const x = left ? rand(0, 145) : rand(370, 512);
    const y = left ? 290 + x * 0.42 : 300 - x * 0.32;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rand(-5, 5), y - rand(5, 15), x + rand(-7, 7), y - rand(10, 22));
    ctx.stroke();
  }

  // Boat shadows
  function shadow(x, y, w) {
    ctx.save();
    ctx.filter = "blur(7px)";
    ctx.fillStyle = "rgba(0,35,50,0.45)";
    ctx.beginPath();
    ctx.ellipse(x, y, w * 0.52, w * 0.10, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  shadow(151, 365, 145);
  shadow(263, 393, 155);
  shadow(382, 348, 125);

  // Oar
  function oar(x1, y1, x2, y2) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.strokeStyle = "#9b6b3d";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.strokeStyle = "#d0a06a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x1, y1 - 1);
    ctx.lineTo(x2, y2 - 1);
    ctx.stroke();
    ctx.fillStyle = "#704528";
    ctx.beginPath();
    ctx.ellipse(x2, y2, 7, 16, Math.atan2(y2 - y1, x2 - x1) + Math.PI / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Oars behind boats
  oar(112, 310, 195, 407);
  oar(196, 316, 126, 405);
  oar(225, 344, 316, 451);
  oar(307, 345, 225, 447);
  oar(350, 292, 425, 383);
  oar(421, 294, 350, 378);

  // Boat renderer
  function boat(cx, cy, w, h, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    // outer hull
    ctx.beginPath();
    ctx.moveTo(-w / 2, 0);
    ctx.quadraticCurveTo(-w * 0.28, -h * 0.48, 0, -h * 0.52);
    ctx.quadraticCurveTo(w * 0.3, -h * 0.42, w / 2, 0);
    ctx.quadraticCurveTo(w * 0.28, h * 0.42, 0, h * 0.52);
    ctx.quadraticCurveTo(-w * 0.3, h * 0.45, -w / 2, 0);
    ctx.closePath();
    const hull = ctx.createLinearGradient(0, -h / 2, 0, h / 2);
    hull.addColorStop(0, "#1a1512");
    hull.addColorStop(0.35, "#4a2d1c");
    hull.addColorStop(0.65, "#2a1b15");
    hull.addColorStop(1, "#100e0d");
    ctx.fillStyle = hull;
    ctx.fill();
    ctx.strokeStyle = "#0b0b0a";
    ctx.lineWidth = 2;
    ctx.stroke();

    // inner opening
    ctx.beginPath();
    ctx.moveTo(-w * 0.39, 0);
    ctx.quadraticCurveTo(-w * 0.18, -h * 0.29, 0, -h * 0.32);
    ctx.quadraticCurveTo(w * 0.22, -h * 0.27, w * 0.4, 0);
    ctx.quadraticCurveTo(w * 0.2, h * 0.25, 0, h * 0.3);
    ctx.quadraticCurveTo(-w * 0.2, h * 0.25, -w * 0.39, 0);
    ctx.closePath();
    const inside = ctx.createLinearGradient(0, -h / 3, 0, h / 3);
    inside.addColorStop(0, "#080909");
    inside.addColorStop(0.5, "#241711");
    inside.addColorStop(1, "#090a0a");
    ctx.fillStyle = inside;
    ctx.fill();

    // rim highlight
    ctx.strokeStyle = "#8a5a35";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-w * 0.43, 0);
    ctx.quadraticCurveTo(-w * 0.18, -h * 0.38, 0, -h * 0.41);
    ctx.quadraticCurveTo(w * 0.25, -h * 0.34, w * 0.45, 0);
    ctx.stroke();

    // wooden seats
    ctx.strokeStyle = "#a06a3d";
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (let i = -1; i <= 1; i++) {
      ctx.beginPath();
      ctx.moveTo(-w * 0.25 + i * w * 0.16, -h * 0.21);
      ctx.lineTo(w * 0.08 + i * w * 0.13, h * 0.21);
      ctx.stroke();
      ctx.strokeStyle = "#6b4027";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.strokeStyle = "#a06a3d";
      ctx.lineWidth = 5;
    }

    // bow highlight
    ctx.strokeStyle = "rgba(210,151,87,0.45)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-w * 0.45, 1);
    ctx.quadraticCurveTo(-w * 0.2, h * 0.4, 0, h * 0.47);
    ctx.stroke();

    ctx.restore();
  }

  boat(148, 344, 151, 52, -0.12);
  boat(263, 373, 164, 57, 0.08);
  boat(382, 326, 132, 46, -0.10);

  // Foreground reeds and leaves
  ctx.save();
  ctx.globalAlpha = 0.9;
  for (let i = 0; i < 45; i++) {
    const side = Math.random() < 0.5 ? 0 : 1;
    const x = side ? rand(430, 520) : rand(-10, 85);
    const y = rand(390, 512);
    ctx.strokeStyle = ["#285e35", "#3e783c", "#6b9143"][Math.floor(rand(0, 3))];
    ctx.lineWidth = rand(1, 2.5);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rand(-15, 15), y - 30, x + rand(-20, 20), y - rand(45, 90));
    ctx.stroke();
  }
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,20,25,0.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}