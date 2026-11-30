async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Plain white wall
  const wall = ctx.createLinearGradient(0, 0, 0, 345);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(1, "#f7f7f5");
  rect(0, 0, W, 347, wall);

  // Very subtle wall illumination
  const glow = ctx.createRadialGradient(256, 120, 20, 256, 150, 390);
  glow.addColorStop(0, "rgba(255,255,255,0.55)");
  glow.addColorStop(1, "rgba(235,235,232,0.08)");
  rect(0, 0, W, 347, glow);

  // White magnetic board, flat and front-facing
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.16)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  rect(47, 35, 418, 267, "#fdfdfc");
  ctx.restore();

  // Board edge and subtle frame
  ctx.strokeStyle = "#d9d9d6";
  ctx.lineWidth = 1;
  ctx.strokeRect(47.5, 35.5, 417, 266);
  ctx.strokeStyle = "rgba(255,255,255,0.9)";
  ctx.strokeRect(49, 37, 414, 262);

  // Bench rear seam
  rect(0, 344, 512, 5, "#d4d3cf");
  rect(0, 348, 512, 3, "rgba(255,255,255,0.65)");

  // Pale grey laboratory worktop
  const bench = ctx.createLinearGradient(0, 350, 0, 512);
  bench.addColorStop(0, "#d8d8d5");
  bench.addColorStop(0.45, "#c9c9c6");
  bench.addColorStop(1, "#bdbdb9");
  rect(0, 351, 512, 161, bench);

  // Fine even matte worktop variation
  for (let i = 0; i < 900; i++) {
    const x = Math.random() * 512;
    const y = 351 + Math.random() * 161;
    const a = Math.random() * 0.025;
    ctx.fillStyle = `rgba(80,80,76,${a})`;
    ctx.fillRect(x, y, 1, 1);
  }

  // Tray shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.28)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#777875";
  ctx.beginPath();
  ctx.roundRect(54, 370, 404, 111, 7);
  ctx.fill();
  ctx.restore();

  // Shallow grey tray outer rim
  const trayOuter = ctx.createLinearGradient(0, 368, 0, 483);
  trayOuter.addColorStop(0, "#a7a8a5");
  trayOuter.addColorStop(0.18, "#858683");
  trayOuter.addColorStop(0.75, "#777875");
  trayOuter.addColorStop(1, "#666764");
  ctx.fillStyle = trayOuter;
  ctx.beginPath();
  ctx.roundRect(51, 367, 410, 116, 7);
  ctx.fill();

  // Tray inner floor
  const trayInner = ctx.createLinearGradient(0, 378, 0, 471);
  trayInner.addColorStop(0, "#9a9b98");
  trayInner.addColorStop(1, "#858683");
  ctx.fillStyle = trayInner;
  ctx.beginPath();
  ctx.roundRect(59, 376, 394, 96, 3);
  ctx.fill();

  // Inner tray lip
  ctx.strokeStyle = "rgba(220,220,216,0.38)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(59.5, 376.5, 393, 95, 3);
  ctx.stroke();

  // Exactly 12 red discs
  const discs = [
    [91, 401], [145, 429], [190, 395],
    [238, 438], [285, 405], [333, 432],
    [382, 394], [421, 423], [112, 454],
    [174, 462], [258, 467], [319, 455],
    [371, 462], [426, 451]
  ];

  // Wait: exactly four magnets per disc is required, so discs.length must be 6.
  const redDiscs = [
    [112, 407], [177, 443], [232, 405],
    [292, 447], [354, 407], [410, 444]
  ];

  function drawDisc(x, y) {
    // soft contact shadow
    ellipse(x + 1.2, y + 2.1, 14.5, 13.2, "rgba(45,45,42,0.28)");
    // flat matte red plastic
    ellipse(x, y, 14, 13, "#bd2429");
    // faint uniform lower edge, no gloss
    ctx.beginPath();
    ctx.ellipse(x, y + 0.8, 13.5, 12.3, 0, 0.12 * Math.PI, 0.88 * Math.PI);
    ctx.strokeStyle = "rgba(105,16,20,0.35)";
    ctx.lineWidth = 0.8;
    ctx.stroke();
  }

  redDiscs.forEach(([x, y]) => drawDisc(x, y));

  // Exactly 4 × 6 = 24 green magnets
  const magnets = [
    [91, 78],  [174, 91],  [278, 70],  [389, 91],
    [72, 145], [151, 164], [246, 137], [344, 151], [438, 143],
    [105, 218], [194, 239], [291, 207], [397, 226],
    [68, 273], [157, 277], [257, 276], [352, 274],
    [126, 80], [225, 106], [327, 112], [420, 190],
    [83, 190], [211, 273], [311, 258]
  ];

  // The list above has 24 entries
  function drawMagnet(x, y) {
    ellipse(x + 1, y + 1.8, 10.4, 9.2, "rgba(45,45,42,0.20)");
    ellipse(x, y, 10, 8.8, "#3c8d43");
    ctx.beginPath();
    ctx.ellipse(x, y + 0.7, 9.5, 8.2, 0, 0.1 * Math.PI, 0.9 * Math.PI);
    ctx.strokeStyle = "rgba(29,91,38,0.38)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  magnets.forEach(([x, y]) => drawMagnet(x, y));
}