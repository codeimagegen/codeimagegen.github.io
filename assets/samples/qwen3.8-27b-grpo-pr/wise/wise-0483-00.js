async function render(stage) {
  const W = 1024, H = 1024;
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (a, b) => a + Math.random() * (b - a);

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // Overcast late-autumn sky
  ctx.fillStyle = gradient(0, 0, 0, 560, [
    [0, "#87949a"],
    [0.28, "#aeb4ae"],
    [0.58, "#c8c3b1"],
    [1, "#d7c8a7"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // Soft cloud banks
  ctx.save();
  ctx.filter = "blur(28px)";
  for (let i = 0; i < 32; i++) {
    const x = rand(-100, 1120), y = rand(30, 430);
    const rx = rand(80, 260), ry = rand(18, 65);
    ctx.fillStyle = i % 3 === 0 ? "rgba(235,232,218,0.22)" : "rgba(72,83,87,0.13)";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rand(-0.15, 0.15), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Distant tree line
  ctx.save();
  ctx.filter = "blur(2px)";
  for (let i = 0; i < 145; i++) {
    const x = i * 8 + rand(-8, 8);
    const h = rand(22, 75);
    const y = 535 - h * 0.45;
    const colors = ["#4b5143", "#5d5d47", "#6b6045", "#3e493d", "#77684a"];
    ctx.fillStyle = colors[i % colors.length];
    ctx.beginPath();
    ctx.ellipse(x, y, rand(12, 28), h, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Far field
  ctx.fillStyle = gradient(0, 520, 0, 720, [
    [0, "#8f875d"],
    [0.45, "#a49562"],
    [1, "#b49b5e"]
  ]);
  ctx.fillRect(0, 525, W, 260);

  // Horizontal field bands / furrows
  for (let i = 0; i < 90; i++) {
    const y = 535 + i * 3.1 + rand(-2, 2);
    ctx.strokeStyle = i % 3 === 0 ? "rgba(72,72,43,0.18)" : "rgba(225,197,126,0.16)";
    ctx.lineWidth = rand(1, 3);
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.bezierCurveTo(250, y - rand(2, 12), 700, y + rand(2, 12), 1024, y - rand(0, 8));
    ctx.stroke();
  }

  // Main golden field
  ctx.fillStyle = gradient(0, 650, 0, 1024, [
    [0, "#b9a363"],
    [0.35, "#a88b4d"],
    [0.72, "#80683b"],
    [1, "#5d4d31"]
  ]);
  ctx.fillRect(0, 650, W, 374);

  // Perspective rows
  for (let i = 0; i < 42; i++) {
    const baseX = rand(-200, 1220);
    const topX = 512 + (baseX - 512) * 0.08;
    ctx.strokeStyle = i % 4 === 0 ? "rgba(57,48,28,0.32)" : "rgba(218,185,102,0.22)";
    ctx.lineWidth = rand(2, 7);
    ctx.beginPath();
    ctx.moveTo(topX, 555);
    ctx.quadraticCurveTo((topX + baseX) / 2 + rand(-40, 40), 790, baseX, 1024);
    ctx.stroke();
  }

  // Wheat stalks, dense and layered
  function wheat(x, y, h, w, color, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rand(-8, 8), y - h * 0.5, x + rand(-14, 14), y - h);
    ctx.stroke();

    const tx = x + rand(-14, 14), ty = y - h;
    ctx.fillStyle = color;
    for (let j = 0; j < 5; j++) {
      const yy = ty + j * h * 0.055;
      const angle = (j % 2 === 0 ? -0.55 : 0.55);
      ctx.save();
      ctx.translate(tx, yy);
      ctx.rotate(angle);
      ctx.beginPath();
      ctx.ellipse(0, 0, w * 2.1, h * 0.075, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // Mid-distance stalks
  for (let i = 0; i < 900; i++) {
    const y = rand(600, 820);
    const x = rand(0, W);
    const h = rand(12, 42) * ((y - 560) / 260);
    wheat(x, y, h, rand(0.7, 1.5), Math.random() < 0.5 ? "#c4a75f" : "#806b3c", rand(0.25, 0.65));
  }

  // Foreground wheat
  for (let i = 0; i < 750; i++) {
    const y = rand(790, 1040);
    const x = rand(-20, W + 20);
    const scale = (y - 720) / 320;
    const h = rand(45, 145) * scale;
    const col = Math.random() < 0.55 ? "#9b7d40" : (Math.random() < 0.5 ? "#c0a15a" : "#655333");
    wheat(x, y, h, rand(1.5, 3.8), col, rand(0.55, 0.95));
  }

  // A few prominent dry stems
  for (let i = 0; i < 45; i++) {
    const x = rand(0, W), y = rand(880, 1040), h = rand(130, 280);
    wheat(x, y, h, rand(2.5, 5), i % 2 ? "#b2924e" : "#766039", 0.85);
  }

  // Warm low sunlight haze
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const haze = ctx.createRadialGradient(760, 390, 20, 760, 390, 520);
  haze.addColorStop(0, "rgba(255,218,145,0.22)");
  haze.addColorStop(1, "rgba(255,218,145,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // Fine film grain
  const img = ctx.getImageData(0, 0, W, H);
  const d = img.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (Math.random() - 0.5) * 9;
    d[i] += n;
    d[i + 1] += n;
    d[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}