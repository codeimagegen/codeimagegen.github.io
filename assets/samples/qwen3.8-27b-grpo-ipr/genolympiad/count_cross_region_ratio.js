async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  function rect(x, y, w, h, fill) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
  }

  // Plain white wall
  const wall = ctx.createLinearGradient(0, 0, 0, 365);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(1, "#f7f7f5");
  rect(0, 0, 512, 365, wall);

  // Magnetic board, flat and white
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.08)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 1;
  rect(22, 22, 468, 278, "#fdfdfc");
  ctx.restore();

  ctx.strokeStyle = "rgba(190,190,188,0.35)";
  ctx.lineWidth = 1;
  ctx.strokeRect(22.5, 22.5, 467, 277);

  // Worktop
  const bench = ctx.createLinearGradient(0, 365, 0, 512);
  bench.addColorStop(0, "#d4d4d1");
  bench.addColorStop(0.08, "#c9c9c6");
  bench.addColorStop(1, "#b9b9b6");
  rect(0, 365, 512, 147, bench);

  // Subtle bench edge
  ctx.fillStyle = "rgba(255,255,255,0.28)";
  ctx.fillRect(0, 365, 512, 1);
  ctx.fillStyle = "rgba(90,90,88,0.12)";
  ctx.fillRect(0, 367, 512, 1);

  // Tray shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,0.18)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  rect(48, 386, 416, 105, "#a8a8a5");
  ctx.restore();

  // Tray outer rim
  const trayOuter = ctx.createLinearGradient(0, 386, 0, 491);
  trayOuter.addColorStop(0, "#b8b8b5");
  trayOuter.addColorStop(1, "#969693");
  rect(48, 386, 416, 105, trayOuter);

  // Tray inner cavity
  rect(55, 393, 402, 91, "#8e8e8b");
  const inner = ctx.createLinearGradient(0, 393, 0, 484);
  inner.addColorStop(0, "#9b9b98");
  inner.addColorStop(1, "#858582");
  rect(58, 396, 396, 85, inner);

  // Inner rim highlights
  ctx.fillStyle = "rgba(255,255,255,0.22)";
  ctx.fillRect(55, 393, 402, 2);
  ctx.fillStyle = "rgba(50,50,48,0.18)";
  ctx.fillRect(58, 479, 396, 2);

  // 15 red discs
  const discs = [
    [82, 414], [137, 408], [194, 419], [252, 407], [313, 416],
    [378, 407], [432, 421],
    [101, 454], [164, 449], [224, 461], [286, 447],
    [347, 458], [414, 451],
    [137, 474], [260, 476], [389, 474]
  ];

  // Correct count to exactly 15
  discs.length = 15;

  function disc(x, y, r) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.18)";
    ctx.shadowBlur = 1.5;
    ctx.shadowOffsetY = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#c92828";
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, r - 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#cf2b2b";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x - 0.7, y - 0.7, r - 1.5, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.08)";
    ctx.lineWidth = 0.7;
    ctx.stroke();
  }

  discs.forEach(([x, y]) => disc(x, y, 11));

  // Exactly 4 x 15 = 60 green magnets, scattered irregularly
  const magnets = [
    [55, 52], [111, 45], [171, 58], [232, 43], [294, 55], [356, 45], [420, 59], [466, 48],
    [78, 91], [143, 84], [207, 99], [274, 87], [337, 101], [402, 88], [458, 104],
    [48, 132], [104, 126], [168, 143], [237, 128], [302, 145], [371, 129], [438, 143],
    [72, 174], [132, 166], [197, 181], [263, 168], [329, 184], [397, 169], [462, 181],
    [51, 216], [116, 207], [181, 222], [246, 208], [311, 225], [379, 211], [447, 224],
    [82, 257], [148, 247], [215, 263], [282, 249], [348, 264], [417, 250], [468, 263]
  ];

  magnets.length = 60;

  function magnet(x, y, r) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,0.14)";
    ctx.shadowBlur = 1.5;
    ctx.shadowOffsetY = 1;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fillStyle = "#3d9a50";
    ctx.fill();
    ctx.restore();

    ctx.beginPath();
    ctx.arc(x, y, r - 0.5, 0, Math.PI * 2);
    ctx.fillStyle = "#42a354";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(x - 0.5, y - 0.5, r - 1.4, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,0.10)";
    ctx.lineWidth = 0.6;
    ctx.stroke();
  }

  magnets.forEach(([x, y]) => magnet(x, y, 7));
}