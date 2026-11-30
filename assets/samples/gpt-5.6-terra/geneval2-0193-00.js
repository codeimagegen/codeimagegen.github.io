async function render(stage) {
  const canvas = document.createElement("canvas");
  const S = 1024;
  canvas.width = S;
  canvas.height = S;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let n = 192837;
    return () => ((n = (n * 16807) % 2147483647) / 2147483647);
  })();

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }
  function path(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = lw, ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, "#b9ddeb");
  sky.addColorStop(.55, "#e7e6ca");
  sky.addColorStop(1, "#e1d4a9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Hazy distant shrubs
  ctx.fillStyle = "#8fa57a";
  for (let i = 0; i < 50; i++) {
    const x = i * 12 + rand() * 12;
    const y = 199 + rand() * 17;
    ellipse(x, y, 17 + rand() * 15, 13 + rand() * 13, i % 3 ? "#829a70" : "#9cad78");
  }
  ctx.fillStyle = "#6f875c";
  ctx.fillRect(0, 211, W, 18);

  // Water
  const water = ctx.createLinearGradient(0, 220, 0, H);
  water.addColorStop(0, "#8dbabb");
  water.addColorStop(.38, "#6aa7aa");
  water.addColorStop(1, "#4e8f91");
  ctx.fillStyle = water;
  ctx.fillRect(0, 220, W, H - 220);

  // Water strokes
  for (let i = 0; i < 155; i++) {
    const y = 225 + rand() * 280;
    const x = rand() * W;
    const len = 7 + rand() * 44;
    const a = .10 + rand() * .25;
    ctx.strokeStyle = `rgba(${i % 3 === 0 ? 235 : 37},${i % 3 === 0 ? 239 : 132},${i % 3 === 0 ? 218 : 138},${a})`;
    ctx.lineWidth = .4 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .4, y - 1 + rand() * 2, x + len, y);
    ctx.stroke();
  }

  // Shore at left
  const shore = ctx.createLinearGradient(0, 260, 0, 512);
  shore.addColorStop(0, "#b6a36c");
  shore.addColorStop(1, "#82734e");
  path([[0,255],[83,258],[127,285],[145,337],[128,393],[158,512],[0,512]], shore);
  for (let i = 0; i < 95; i++) {
    const x = rand() * 148, y = 265 + rand() * 250;
    ctx.fillStyle = rand() > .5 ? "rgba(75,66,39,.28)" : "rgba(230,207,144,.28)";
    ellipse(x, y, 1 + rand() * 3, .5 + rand() * 1.4);
  }

  // Reeds
  for (let i = 0; i < 24; i++) {
    const x = 105 + rand() * 65;
    const y = 330 + rand() * 160;
    ctx.strokeStyle = "#476949";
    ctx.lineWidth = 1 + rand() * 1.5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 4 + rand() * 8, y - 45, x - 8 + rand() * 16, y - 95 - rand() * 45);
    ctx.stroke();
  }

  function flamingo(x, y, scale, neckDir, bodyTone) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    // reflection
    ctx.globalAlpha = .16;
    ctx.fillStyle = "#dc7184";
    ellipse(18, 132, 25, 45, "#dc7184");
    ctx.globalAlpha = 1;

    // legs behind
    ctx.strokeStyle = "#bd6971";
    ctx.lineCap = "round";
    ctx.lineWidth = 2.1;
    [[11,42,8,124],[24,40,31,120]].forEach(l => {
      ctx.beginPath();
      ctx.moveTo(l[0], l[1]);
      ctx.lineTo(l[2], l[3]);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(l[2], l[3]);
      ctx.lineTo(l[2] + 8, l[3] + 1.5);
      ctx.stroke();
    });

    // neck curved
    ctx.strokeStyle = "#ec9aaa";
    ctx.lineWidth = 10;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(20, 13);
    ctx.bezierCurveTo(3 * neckDir, 8, 4 * neckDir, 42, 21, 48);
    ctx.bezierCurveTo(39, 55, 37, 26, 26, 10);
    ctx.stroke();

    ctx.strokeStyle = "#f7b8bd";
    ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(20, 12);
    ctx.bezierCurveTo(5 * neckDir, 12, 8 * neckDir, 39, 21, 45);
    ctx.stroke();

    // body
    const body = ctx.createRadialGradient(10, 43, 4, 16, 54, 38);
    body.addColorStop(0, "#ffd3d0");
    body.addColorStop(.52, bodyTone || "#f5a7af");
    body.addColorStop(1, "#cf7788");
    ellipse(20, 52, 34, 22, body);
    // folded wing
    path([[3,48],[17,37],[42,43],[49,56],[34,69],[15,67],[22,58]], "#df8798");
    path([[14,44],[38,48],[43,55],[22,59]], "rgba(255,204,201,.62)");
    ctx.strokeStyle = "rgba(173,81,100,.45)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(17 + i * 4, 48);
      ctx.quadraticCurveTo(28 + i * 3, 55, 37 + i, 61);
      ctx.stroke();
    }

    // head
    ellipse(23, 8, 8.6, 8.1, "#f4abb2");
    ellipse(25, 6, 4, 3, "#ffd0cb");
    // eye
    ellipse(25.5, 6.2, 1.35, 1.35, "#20222a");
    ellipse(25.9, 5.8, .4, .4, "#fff");
    // beak
    path([[29,8],[42,11],[30,14]], "#e98791");
    path([[36,10],[43,11],[31,14]], "#24242b");
    ctx.restore();
  }

  // Flamingos in depth
  flamingo(198, 237, .57, -1, "#ef9daa");
  flamingo(262, 216, .69, 1, "#ee9ba8");
  flamingo(326, 225, .63, -1, "#f3a8af");
  flamingo(385, 204, .76, 1, "#ed98a7");
  flamingo(449, 229, .60, -1, "#f3aab0");

  // Pig shadow
  ellipse(82, 409, 68, 14, "rgba(47,57,42,.27)");

  // Pig legs
  ctx.fillStyle = "#c88183";
  path([[45,373],[61,375],[59,418],[47,420]], "#c98283");
  path([[104,373],[120,370],[123,414],[109,416]], "#ba7077");
  ellipse(52, 419, 10, 4, "#6c5050");
  ellipse(116, 416, 10, 4, "#6c5050");

  // Pig body
  const pigBody = ctx.createRadialGradient(61, 334, 12, 75, 361, 78);
  pigBody.addColorStop(0, "#f3b1aa");
  pigBody.addColorStop(.52, "#dc908f");
  pigBody.addColorStop(1, "#af6970");
  ellipse(75, 356, 64, 43, pigBody);

  // Pig bristles/highlights
  ctx.strokeStyle = "rgba(255,218,204,.55)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 22; i++) {
    const x = 33 + rand() * 87, y = 330 + rand() * 43;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 3 + rand() * 4, y - 1);
    ctx.stroke();
  }

  // Pig head, ear, snout
  ellipse(31, 350, 32, 31, "#dc9190");
  path([[15,329],[17,311],[33,329]], "#cd7c83", "#9e5f68", 1);
  path([[39,326],[50,313],[53,337]], "#d88a8b", "#9e5f68", 1);
  ellipse(10, 357, 17, 13, "#eaa2a0");
  ellipse(7, 358, 10, 8, "#c8797d");
  ellipse(5, 357, 2.2, 2.7, "#664650");
  ellipse(12, 360, 2.2, 2.7, "#664650");
  ellipse(24, 343, 2.8, 3, "#382d31");
  ellipse(24.7, 342.2, .8, .8, "#fff");
  ctx.strokeStyle = "#7b4953";
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.arc(26, 355, 6, .15, 1.4);
  ctx.stroke();

  // Curly tail
  ctx.strokeStyle = "#b96f76";
  ctx.lineWidth = 3;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(136, 350);
  ctx.bezierCurveTo(153, 339, 151, 361, 140, 357);
  ctx.bezierCurveTo(133, 355, 139, 347, 144, 351);
  ctx.stroke();

  // Foreground grass
  for (let i = 0; i < 38; i++) {
    const x = rand() * 155;
    const y = 455 + rand() * 57;
    ctx.strokeStyle = i % 2 ? "#405c3d" : "#637444";
    ctx.lineWidth = .8 + rand() * 1.3;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rand() * 8 - 4, y - 18, x + rand() * 13 - 6, y - 32 - rand() * 20);
    ctx.stroke();
  }

  // subtle vignette
  const vig = ctx.createRadialGradient(256, 250, 185, 256, 250, 390);
  vig.addColorStop(.67, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(25,38,33,.18)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}