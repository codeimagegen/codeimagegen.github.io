async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function shadow(x, y, w, h, blur, color) {
    ctx.save();
    ctx.shadowColor = color;
    ctx.shadowBlur = blur;
    ctx.fillStyle = "rgba(0,0,0,0.01)";
    roundedRect(x, y, w, h, 2);
    ctx.fill();
    ctx.restore();
  }

  function ellipseShape(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }

  // Plain white wall
  const wall = ctx.createLinearGradient(0, 0, 0, 355);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(1, "#f7f7f7");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 355);

  // Subtle wall edge
  ctx.fillStyle = "rgba(0,0,0,0.035)";
  ctx.fillRect(0, 350, W, 4);

  // White magnetic board
  shadow(34, 25, 444, 264, 13, "rgba(0,0,0,0.12)");
  const board = ctx.createLinearGradient(0, 25, 0, 289);
  board.addColorStop(0, "#ffffff");
  board.addColorStop(1, "#fafafa");
  ctx.fillStyle = board;
  roundedRect(34, 25, 444, 264, 3);
  ctx.fill();

  // Magnetic board rim
  ctx.strokeStyle = "rgba(0,0,0,0.09)";
  ctx.lineWidth = 1;
  roundedRect(34.5, 25.5, 443, 263, 3);
  ctx.stroke();

  // Four flat green magnets, individually irregular and well separated
  const magnets = [
    [104, 93],
    [226, 75],
    [342, 102],
    [276, 220]
  ];

  for (const [x, y] of magnets) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((Math.random() - 0.5) * 0.18);
    ctx.shadowColor = "rgba(0,0,0,0.22)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#16884a";
    ctx.beginPath();
    ctx.ellipse(0, 0, 18, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.055)";
    ctx.beginPath();
    ctx.ellipse(x - 2, y - 1, 15, 6.5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Bench worktop
  const bench = ctx.createLinearGradient(0, 354, 0, 512);
  bench.addColorStop(0, "#d7d7d7");
  bench.addColorStop(0.14, "#d1d1d1");
  bench.addColorStop(1, "#c3c3c3");
  ctx.fillStyle = bench;
  ctx.fillRect(0, 354, W, 158);

  ctx.fillStyle = "rgba(255,255,255,0.18)";
  ctx.fillRect(0, 354, W, 2);

  // Tray shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.27)";
  ctx.shadowBlur = 11;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "rgba(0,0,0,0.08)";
  roundedRect(48, 374, 416, 104, 8);
  ctx.fill();
  ctx.restore();

  // Shallow grey tray
  const tray = ctx.createLinearGradient(0, 374, 0, 478);
  tray.addColorStop(0, "#777777");
  tray.addColorStop(0.08, "#a7a7a7");
  tray.addColorStop(0.9, "#8d8d8d");
  tray.addColorStop(1, "#6d6d6d");
  ctx.fillStyle = tray;
  roundedRect(48, 374, 416, 104, 8);
  ctx.fill();

  ctx.fillStyle = "#a1a1a1";
  roundedRect(54, 380, 404, 90, 5);
  ctx.fill();

  ctx.strokeStyle = "rgba(255,255,255,0.25)";
  ctx.lineWidth = 1;
  roundedRect(54.5, 380.5, 403, 89, 5);
  ctx.stroke();

  // Exactly 12 flat red discs, scattered with clear gaps
  const discs = [
    [91, 405], [145, 430], [198, 398],
    [250, 437], [302, 402], [354, 431],
    [407, 407], [119, 450], [220, 458],
    [275, 414], [335, 456], [390, 448]
  ];

  for (const [x, y] of discs) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.27)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    ctx.fillStyle = "#c8212c";
    ctx.beginPath();
    ctx.ellipse(x, y, 18, 7.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.fillStyle = "rgba(255,255,255,0.045)";
    ctx.beginPath();
    ctx.ellipse(x - 1.5, y - 1, 15, 5.8, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Fine evenly lit surface variation, no objects or colors added
  ctx.save();
  ctx.globalAlpha = 0.035;
  for (let i = 0; i < 180; i++) {
    const x = Math.random() * W;
    const y = 355 + Math.random() * 157;
    ctx.fillStyle = Math.random() > 0.5 ? "#ffffff" : "#000000";
    ctx.fillRect(x, y, 0.7, 0.7);
  }
  ctx.restore();
}