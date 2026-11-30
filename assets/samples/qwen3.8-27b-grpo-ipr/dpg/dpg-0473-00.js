async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 285);
  sky.addColorStop(0, "#7ec8e8");
  sky.addColorStop(0.45, "#a8dcef");
  sky.addColorStop(1, "#d4edf0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 290);

  // Soft clouds
  ctx.globalAlpha = 0.28;
  for (let i = 0; i < 18; i++) {
    const x = rand(-30, 500), y = rand(25, 145), w = rand(35, 110);
    const g = ctx.createRadialGradient(x, y, 2, x, y, w);
    g.addColorStop(0, "rgba(255,255,255,.8)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - w, y - w / 3, w * 2, w);
  }
  ctx.globalAlpha = 1;

  // Distant tree line
  ctx.fillStyle = "#3b7048";
  ctx.beginPath();
  ctx.moveTo(0, 218);
  for (let x = 0; x <= W; x += 8) {
    const h = rand(18, 55) + (x < 100 || x > 410 ? 20 : 0);
    ctx.lineTo(x, 218 - h);
    ctx.lineTo(x + 4, 218 - h * rand(.55, 1));
  }
  ctx.lineTo(W, 270); ctx.lineTo(0, 270); ctx.closePath(); ctx.fill();

  // Distant foliage highlights
  for (let i = 0; i < 220; i++) {
    const x = rand(0, W), y = rand(175, 245);
    const r = rand(2, 8);
    ctx.fillStyle = ["#2d603c", "#4a824d", "#629653", "#7da65b"][Math.floor(rand(0, 4))];
    ctx.globalAlpha = rand(.35, .8);
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Lake
  const water = ctx.createLinearGradient(0, 235, 0, H);
  water.addColorStop(0, "#4da8c7");
  water.addColorStop(0.35, "#218eae");
  water.addColorStop(1, "#075d7e");
  ctx.fillStyle = water;
  ctx.fillRect(0, 235, W, H - 235);

  // Sky reflection
  const reflection = ctx.createLinearGradient(0, 235, 0, 420);
  reflection.addColorStop(0, "rgba(190,232,235,.55)");
  reflection.addColorStop(1, "rgba(80,180,200,0)");
  ctx.fillStyle = reflection;
  ctx.fillRect(0, 235, W, 190);

  // Water ripples
  for (let i = 0; i < 350; i++) {
    const y = rand(240, 510);
    const x = rand(0, 512);
    const len = rand(4, 45) * (y / 512);
    ctx.strokeStyle = Math.random() < .55
      ? `rgba(220,245,240,${rand(.06, .28)})`
      : `rgba(0,65,95,${rand(.05, .2)})`;
    ctx.lineWidth = rand(.3, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len / 2, y + rand(-1, 1), x + len, y);
    ctx.stroke();
  }

  // Banks
  path([[0,235],[45,230],[90,238],[130,250],[165,265],[180,285],[0,310]], "#315c35");
  path([[512,225],[475,230],[440,242],[405,260],[380,280],[365,300],[512,315]], "#2d5634");
  path([[0,270],[55,263],[110,275],[155,295],[175,315],[0,340]], "#5b7137");
  path([[512,260],[465,263],[420,282],[385,305],[370,325],[512,340]], "#557039");

  // Bank grasses and shrubs
  for (let i = 0; i < 180; i++) {
    const left = Math.random() < .5;
    const x = left ? rand(0, 175) : rand(365, 512);
    const y = left ? rand(245, 320) : rand(235, 320);
    ctx.strokeStyle = ["#3d6b32", "#6d8b3e", "#8a9d4a", "#294d2d"][Math.floor(rand(0,4))];
    ctx.lineWidth = rand(.5, 1.5);
    ctx.beginPath();
    ctx.moveTo(x, y + 8);
    ctx.quadraticCurveTo(x + rand(-5,5), y - rand(3,14), x + rand(-8,8), y - rand(8,20));
    ctx.stroke();
  }

  // Boat shadows
  ctx.globalAlpha = .3;
  ctx.fillStyle = "#063d52";
  ctx.beginPath(); ctx.ellipse(255, 397, 145, 18, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(145, 350, 85, 11, 0, 0, Math.PI*2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(385, 345, 80, 11, 0, 0, Math.PI*2); ctx.fill();
  ctx.globalAlpha = 1;

  function boat(cx, cy, scale, angle) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);
    ctx.scale(scale, scale);

    // Oars behind hull
    ctx.strokeStyle = "#5a3a22";
    ctx.lineWidth = 3;
    ctx.lineCap = "round";
    ctx.beginPath(); ctx.moveTo(-8, -4); ctx.lineTo(-72, -42); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(10, -2); ctx.lineTo(70, -35); ctx.stroke();
    ctx.fillStyle = "#70482a";
    ctx.beginPath(); ctx.ellipse(-76, -44, 10, 4, -.55, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(74, -37, 10, 4, -.5, 0, Math.PI*2); ctx.fill();

    // Outer hull
    const hull = ctx.createLinearGradient(0, -20, 0, 22);
    hull.addColorStop(0, "#3a2418");
    hull.addColorStop(.45, "#1e1510");
    hull.addColorStop(1, "#0d0d0c");
    ctx.fillStyle = hull;
    ctx.beginPath();
    ctx.moveTo(-92, 0);
    ctx.quadraticCurveTo(-55, 22, 0, 25);
    ctx.quadraticCurveTo(58, 22, 94, -2);
    ctx.quadraticCurveTo(55, 8, 0, 10);
    ctx.quadraticCurveTo(-55, 8, -92, 0);
    ctx.fill();

    // Gunwale
    ctx.strokeStyle = "#7a4b2b";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-91, 0);
    ctx.quadraticCurveTo(-45, 14, 0, 15);
    ctx.quadraticCurveTo(50, 13, 93, -2);
    ctx.stroke();

    // Inner cavity
    const inner = ctx.createLinearGradient(0, -8, 0, 12);
    inner.addColorStop(0, "#0a0d0c");
    inner.addColorStop(1, "#2b1a12");
    ctx.fillStyle = inner;
    ctx.beginPath();
    ctx.moveTo(-72, 0);
    ctx.quadraticCurveTo(-35, 8, 0, 9);
    ctx.quadraticCurveTo(38, 8, 72, -1);
    ctx.quadraticCurveTo(35, 2, 0, 3);
    ctx.quadraticCurveTo(-38, 2, -72, 0);
    ctx.fill();

    // Seats
    ctx.fillStyle = "#6b4025";
    ctx.fillRect(-35, -1, 7, 12);
    ctx.fillRect(5, -1, 7, 12);
    ctx.fillStyle = "#9a6035";
    ctx.fillRect(-35, -1, 7, 2);
    ctx.fillRect(5, -1, 7, 2);

    // Wood grain
    ctx.strokeStyle = "rgba(150,90,45,.35)";
    ctx.lineWidth = .7;
    for (let i = 0; i < 5; i++) {
      ctx.beginPath();
      ctx.moveTo(-65 + i*8, 5 + i*2);
      ctx.quadraticCurveTo(0, 14 + i, 65 - i*7, 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  boat(145, 344, .72, -.06);
  boat(385, 338, .70, .07);
  boat(258, 388, 1.05, -.015);

  // Foreground reeds
  for (let i = 0; i < 45; i++) {
    const x = rand(0, 512), y = rand(470, 512);
    ctx.strokeStyle = ["#1d4d32", "#35653a", "#6b813d"][Math.floor(rand(0,3))];
    ctx.lineWidth = rand(1, 2);
    ctx.beginPath();
    ctx.moveTo(x, 512);
    ctx.quadraticCurveTo(x + rand(-8,8), y - 20, x + rand(-12,12), y - rand(25,55));
    ctx.stroke();
  }

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 380);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,20,25,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}