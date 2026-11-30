async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  canvas.setAttribute("aria-label", "Seven teddy bears on the left and four pink cars on the right");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  function pathRoundRect(x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function shadow(x, y, rx, ry) {
    ctx.save();
    ctx.globalAlpha = 0.2;
    ctx.fillStyle = "#2b160b";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Background wall
  const wall = ctx.createLinearGradient(0, 0, 0, 330);
  wall.addColorStop(0, "#fbf7f0");
  wall.addColorStop(0.72, "#ead9c8");
  wall.addColorStop(1, "#ddc6b1");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, 512, 330);

  const glow = ctx.createRadialGradient(95, 45, 10, 95, 45, 310);
  glow.addColorStop(0, "rgba(255,255,255,0.55)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 330);

  // Floor
  const floor = ctx.createLinearGradient(0, 330, 0, 512);
  floor.addColorStop(0, "#d6ba9d");
  floor.addColorStop(0.4, "#c7a483");
  floor.addColorStop(1, "#a97855");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 330, 512, 182);

  ctx.save();
  ctx.strokeStyle = "rgba(78,48,28,0.15)";
  ctx.lineWidth = 1;
  [352, 378, 410, 450, 496].forEach((y) => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
  });
  for (let x = -40; x <= 552; x += 64) {
    ctx.beginPath();
    ctx.moveTo(x, 330);
    ctx.lineTo(256 + (x - 256) * 1.3, 512);
    ctx.stroke();
  }
  ctx.restore();

  // Baseboard
  ctx.fillStyle = "#e6d1bb";
  ctx.fillRect(0, 316, 512, 16);
  ctx.fillStyle = "rgba(255,255,255,0.25)";
  ctx.fillRect(0, 316, 512, 2);
  ctx.fillStyle = "rgba(90,60,40,0.20)";
  ctx.fillRect(0, 330, 512, 2);

  // Shadows
  const bearXs = [24, 58, 92, 126, 160, 194, 228];
  const carXs = [284, 344, 404, 464];
  bearXs.forEach((x) => shadow(x, 432, 17, 4.5));
  carXs.forEach((x) => shadow(x, 432, 31, 5.5));

  function drawBear(cx, by, c1, c2) {
    ctx.save();
    ctx.translate(cx, by);

    // Legs
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.ellipse(-7, -7, 7.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(7, -7, 7.5, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arms
    ctx.beginPath();
    ctx.ellipse(-13, -30, 5.5, 10, -0.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(13, -30, 5.5, 10, 0.2, 0, Math.PI * 2);
    ctx.fill();

    // Body
    let g = ctx.createLinearGradient(-14, -46, 14, -8);
    g.addColorStop(0, c1);
    g.addColorStop(0.62, c2);
    g.addColorStop(1, "#6f4728");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(0, -27, 12.5, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(55,30,15,0.35)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Belly
    ctx.fillStyle = "rgba(255,236,207,0.35)";
    ctx.beginPath();
    ctx.ellipse(0, -24, 6.5, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Ears
    ctx.fillStyle = c2;
    ctx.beginPath();
    ctx.arc(-10, -67, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(10, -67, 6, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#e5b68b";
    ctx.beginPath();
    ctx.arc(-10, -67, 3.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(10, -67, 3.2, 0, Math.PI * 2);
    ctx.fill();

    // Head
    g = ctx.createRadialGradient(-4, -62, 2, 0, -56, 15);
    g.addColorStop(0, "#e2b183");
    g.addColorStop(0.5, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, -56, 13, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(55,30,15,0.32)";
    ctx.lineWidth = 0.8;
    ctx.stroke();

    // Muzzle
    ctx.fillStyle = "#ecc49b";
    ctx.beginPath();
    ctx.ellipse(0, -52, 7.5, 5.5, 0, 0, Math.PI * 2);
    ctx.fill();

    // Eyes
    ctx.fillStyle = "#2b1a10";
    ctx.beginPath();
    ctx.arc(-5, -58, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(5, -58, 1.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,0.8)";
    ctx.beginPath();
    ctx.arc(-5.5, -58.5, 0.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(4.5, -58.5, 0.5, 0, Math.PI * 2);
    ctx.fill();

    // Nose and mouth
    ctx.fillStyle = "#3a2418";
    ctx.beginPath();
    ctx.ellipse(0, -53.5, 2.5, 1.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(60,30,15,0.6)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(0, -51.8);
    ctx.lineTo(0, -50.3);
    ctx.moveTo(0, -50.3);
    ctx.quadraticCurveTo(-2, -49, -3.5, -50);
    ctx.moveTo(0, -50.3);
    ctx.quadraticCurveTo(2, -49, 3.5, -50);
    ctx.stroke();

    ctx.restore();
  }

  function drawCar(cx, by, idx) {
    ctx.save();
    ctx.translate(cx, by);

    const pinkTop = ["#ffb3d1", "#ffa6c8", "#ff9ec2", "#ffb8d5"][idx];
    const pinkMid = ["#f25b9a", "#e94c8c", "#ef5f9e", "#e84686"][idx];
    const pinkDark = ["#b7265e", "#a71c50", "#b52a62", "#a41b4e"][idx];

    // Wheels behind body
    ctx.fillStyle = "#171313";
    ctx.beginPath();
    ctx.arc(-15, -7, 7.5, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(15, -7, 7.5, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#4a4646";
    ctx.beginPath();
    ctx.arc(-15, -7, 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(15, -7, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#b9b6b6";
    ctx.beginPath();
    ctx.arc(-15, -7, 2.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(15, -7, 2.1, 0, Math.PI * 2);
    ctx.fill();

    // Body
    let g = ctx.createLinearGradient(0, -38, 0, -5);
    g.addColorStop(0, pinkTop);
    g.addColorStop(0.5, pinkMid);
    g.addColorStop(1, pinkDark);
    ctx.fillStyle = g;
    pathRoundRect(-28, -25, 56, 18, 8);
    ctx.fill();
    ctx.strokeStyle = "rgba(90,15,45,0.45)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // Cabin
    ctx.beginPath();
    ctx.moveTo(-13, -25);
    ctx.lineTo(-8, -38);
    ctx.quadraticCurveTo(-6, -41, -1, -41);
    ctx.lineTo(8, -41);
    ctx.quadraticCurveTo(13, -41, 15, -38);
    ctx.lineTo(19, -25);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.strokeStyle = "rgba(90,15,45,0.45)";
    ctx.stroke();

    // Windows
    ctx.fillStyle = "rgba(196,232,244,0.92)";
    ctx.beginPath();
    ctx.moveTo(-10, -27);
    ctx.lineTo(-6, -37);
    ctx.quadraticCurveTo(-5, -38, -2, -38);
    ctx.lineTo(0, -38);
    ctx.lineTo(0, -27);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(3, -27);
    ctx.lineTo(3, -38);
    ctx.lineTo(8, -38);
    ctx.quadraticCurveTo(11, -38, 12, -37);
    ctx.lineTo(16, -27);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(80,140,170,0.5)";
    ctx.lineWidth = 0.6;
    ctx.stroke();

    // Window highlight
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    ctx.beginPath();
    ctx.moveTo(-8, -36);
    ctx.lineTo(-5, -36);
    ctx.lineTo(-8, -28);
    ctx.lineTo(-10, -28);
    ctx.closePath();
    ctx.fill();

    // Door line and handle
    ctx.strokeStyle = "rgba(120,20,55,0.35)";
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    ctx.moveTo(1, -24);
    ctx.lineTo(1, -12);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,230,240,0.8)";
    pathRoundRect(4, -20, 5, 2, 1);
    ctx.fill();

    // Lights
    ctx.fillStyle = "#fff1b8";
    ctx.beginPath();
    ctx.ellipse(25, -17, 3, 2, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#c51f44";
    ctx.beginPath();
    ctx.ellipse(-26, -18, 2.5, 2, 0, 0, Math.PI * 2);
    ctx.fill();

    // Bumper highlight
    ctx.fillStyle = "rgba(255,255,255,0.35)";
    pathRoundRect(-26, -10, 52, 2.5, 1);
    ctx.fill();

    ctx.restore();
  }

  const bearCols = [
    ["#c78f5c", "#9b6336"],
    ["#d19a66", "#a66b3a"],
    ["#b87d4b", "#89552d"],
    ["#d8a674", "#ad7547"],
    ["#c18452", "#936033"],
    ["#ca925f", "#9d6638"],
    ["#b47748", "#87532a"]
  ];

  bearXs.forEach((x, i) => drawBear(x, 430, bearCols[i][0], bearCols[i][1]));
  carXs.forEach((x, i) => drawCar(x, 430, i));

  // Soft vignette
  const vignette = ctx.createRadialGradient(256, 230, 110, 256, 256, 360);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(54,27,12,0.13)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}