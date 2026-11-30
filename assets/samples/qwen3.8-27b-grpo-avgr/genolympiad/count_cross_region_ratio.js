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

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function flatCircle(x, y, radius, color) {
    ctx.save();
    ctx.shadowColor = "rgba(28,31,34,0.22)";
    ctx.shadowBlur = 3.2;
    ctx.shadowOffsetX = 1.3;
    ctx.shadowOffsetY = 1.7;
    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, radius, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.lineWidth = 0.5;
    ctx.strokeStyle = "rgba(0,0,0,0.13)";
    ctx.stroke();
  }

  function flatSquare(x, y, size, color) {
    const s = size / 2;
    ctx.save();
    ctx.shadowColor = "rgba(25,28,30,0.18)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetX = 1.2;
    ctx.shadowOffsetY = 1.6;
    rr(x - s, y - s, size, size, 1.5);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.restore();

    rr(x - s, y - s, size, size, 1.5);
    ctx.fillStyle = color;
    ctx.fill();

    ctx.lineWidth = 0.5;
    ctx.strokeStyle = "rgba(0,0,0,0.14)";
    ctx.stroke();
  }

  // Plain white wall
  ctx.fillStyle = "#fbfbfa";
  ctx.fillRect(0, 0, W, 356);

  // White magnetic board
  ctx.save();
  ctx.shadowColor = "rgba(30,31,32,0.13)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 0;
  ctx.shadowOffsetY = 3;
  rr(31, 28, 450, 260, 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.restore();

  rr(31, 28, 450, 260, 2);
  ctx.lineWidth = 1;
  ctx.strokeStyle = "#e3e5e4";
  ctx.stroke();

  // Four green magnets, well separated
  const magnets = [
    [92, 88],
    [388, 86],
    [177, 221],
    [424, 221]
  ];
  magnets.forEach(([x, y]) => flatSquare(x, y, 18, "#2d9847"));

  // Pale grey laboratory worktop
  ctx.fillStyle = "#d4d5d2";
  ctx.fillRect(0, 355, W, 157);
  ctx.fillStyle = "rgba(130,133,130,0.24)";
  ctx.fillRect(0, 355, W, 1);

  // Shallow tray shadow and body
  ctx.save();
  ctx.shadowColor = "rgba(36,38,39,0.24)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 3;
  rr(23, 384, 466, 103, 4);
  ctx.fillStyle = "#777b79";
  ctx.fill();
  ctx.restore();

  rr(23, 384, 466, 103, 4);
  ctx.fillStyle = "#8d918f";
  ctx.fill();

  ctx.lineWidth = 3;
  ctx.strokeStyle = "#696e6c";
  ctx.stroke();

  rr(29, 390, 454, 91, 2);
  ctx.fillStyle = "#aeb0ad";
  ctx.fill();

  // Subtle even inner surface
  ctx.strokeStyle = "rgba(255,255,255,0.32)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Twelve scattered red discs, all identical and separated
  const discs = [
    [56, 420], [101, 451], [140, 411],
    [184, 462], [222, 421], [258, 455],
    [298, 412], [337, 456], [373, 418],
    [409, 459], [447, 416], [469, 458]
  ];

  discs.forEach(([x, y]) => flatCircle(x, y, 12.5, "#c93435"));

  // Fine, neutral worktop edge
  ctx.fillStyle = "rgba(80,83,81,0.16)";
  ctx.fillRect(0, 511, 512, 1);
}