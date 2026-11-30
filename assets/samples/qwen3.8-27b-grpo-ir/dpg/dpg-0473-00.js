async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  // Sky
  let sky = ctx.createLinearGradient(0, 0, 0, 315);
  sky.addColorStop(0, "#8fcbea");
  sky.addColorStop(0.5, "#b8dfed");
  sky.addColorStop(1, "#dcebf0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 315);

  // Soft atmospheric clouds
  ctx.globalAlpha = 0.18;
  ellipse(92, 82, 74, 13, "#ffffff");
  ellipse(150, 81, 43, 9, "#ffffff");
  ellipse(373, 126, 88, 14, "#ffffff");
  ellipse(424, 124, 52, 9, "#ffffff");
  ctx.globalAlpha = 1;

  // Distant tree line
  ctx.beginPath();
  ctx.moveTo(0, 246);
  for (let x = 0; x <= W; x += 7) {
    const h = 27 + 20 * Math.sin(x * 0.047) + 14 * Math.sin(x * 0.11);
    ctx.lineTo(x, 247 - h);
  }
  ctx.lineTo(W, 310);
  ctx.lineTo(0, 310);
  ctx.closePath();
  let distant = ctx.createLinearGradient(0, 210, 0, 310);
  distant.addColorStop(0, "#315c48");
  distant.addColorStop(1, "#173c37");
  ctx.fillStyle = distant;
  ctx.fill();

  // Tree trunks and varied foliage
  const trees = [
    [18, 175, 16, "#1c463d"], [45, 157, 13, "#244e40"], [75, 183, 12, "#2d5a42"],
    [105, 147, 18, "#214c3e"], [142, 172, 14, "#346247"], [179, 151, 19, "#244f40"],
    [218, 178, 14, "#2a5842"], [258, 143, 17, "#1d473b"], [298, 170, 15, "#2c5a43"],
    [337, 151, 20, "#214c3e"], [378, 176, 14, "#315e47"], [414, 140, 20, "#1c493d"],
    [452, 166, 17, "#2c5b44"], [492, 148, 22, "#1b443a"]
  ];
  trees.forEach(([x, y, r, c], i) => {
    ctx.fillStyle = "#554533";
    ctx.fillRect(x - 2, y + 12, 4, 62);
    ellipse(x, y, r, r * 1.25, c);
    ellipse(x - r * .55, y + 8, r * .72, r * .9, c);
    ellipse(x + r * .55, y + 7, r * .72, r * .95, c);
    ellipse(x + r * .18, y - r * .55, r * .62, r * .78, c);
    ctx.globalAlpha = .16;
    ellipse(x - r * .35, y - r * .35, r * .3, r * .22, "#a6bd83");
    ctx.globalAlpha = 1;
  });

  // Lake
  let lake = ctx.createLinearGradient(0, 270, 0, 512);
  lake.addColorStop(0, "#62b7ce");
  lake.addColorStop(.35, "#3494b5");
  lake.addColorStop(1, "#176f96");
  ctx.fillStyle = lake;
  ctx.fillRect(0, 270, W, 242);

  // Distant shoreline reflection
  ctx.globalAlpha = .28;
  ctx.fillStyle = "#276d62";
  ctx.fillRect(0, 276, W, 10);
  for (let i = 0; i < 22; i++) {
    const x = i * 26 + 8;
    ctx.fillRect(x, 282 + (i % 3) * 3, 14 + (i % 4) * 4, 10);
  }
  ctx.globalAlpha = 1;

  // Water ripples
  ctx.lineCap = "round";
  for (let i = 0; i < 155; i++) {
    const y = 290 + Math.random() * 218;
    const x = Math.random() * 512;
    const len = 4 + Math.random() * 28;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * .5, y + (Math.random() - .5) * 1.8, x + len, y);
    ctx.strokeStyle = i % 3 === 0 ? "rgba(190,229,226,.30)" : "rgba(22,101,128,.18)";
    ctx.lineWidth = Math.random() * .8 + .35;
    ctx.stroke();
  }

  // Shore banks
  ctx.beginPath();
  ctx.moveTo(0, 323);
  ctx.bezierCurveTo(57, 300, 103, 319, 151, 339);
  ctx.bezierCurveTo(190, 356, 217, 345, 252, 332);
  ctx.lineTo(244, 360);
  ctx.bezierCurveTo(186, 374, 125, 354, 0, 354);
  ctx.closePath();
  let bank = ctx.createLinearGradient(0, 315, 0, 370);
  bank.addColorStop(0, "#5a7545");
  bank.addColorStop(1, "#304d35");
  ctx.fillStyle = bank;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(512, 313);
  ctx.bezierCurveTo(465, 307, 435, 327, 397, 342);
  ctx.bezierCurveTo(370, 353, 348, 347, 326, 337);
  ctx.lineTo(337, 363);
  ctx.bezierCurveTo(390, 378, 463, 362, 512, 350);
  ctx.closePath();
  ctx.fillStyle = "#3d5d3b";
  ctx.fill();

  // Grasses
  ctx.strokeStyle = "#779354";
  ctx.lineWidth = 1;
  for (let i = 0; i < 85; i++) {
    const left = i < 45;
    const x = left ? Math.random() * 180 : 332 + Math.random() * 180;
    const y = 337 + Math.random() * 25;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (Math.random() - .5) * 7, y - 7, x + (Math.random() - .5) * 9, y - 14);
    ctx.stroke();
  }

  // Reflections beneath boats
  ctx.globalAlpha = .18;
  ctx.filter = "blur(3px)";
  ellipse(231, 424, 122, 18, "#153e4c");
  ellipse(382, 389, 100, 13, "#164555");
  ctx.filter = "none";
  ctx.globalAlpha = 1;

  function boat(cx, cy, scale, flip = 1) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale * flip, scale);

    // Outer hull
    let hull = ctx.createLinearGradient(0, -18, 0, 30);
    hull.addColorStop(0, "#301c17");
    hull.addColorStop(.25, "#171110");
    hull.addColorStop(.72, "#43251a");
    hull.addColorStop(1, "#160f0e");
    path([[-95, -11], [-61, 8], [-24, 22], [24, 22], [62, 10], [96, -12],
          [73, 20], [35, 34], [-33, 34], [-76, 17]], hull, "#0b0a09", 1.5);

    // Upper rim
    let rim = ctx.createLinearGradient(0, -15, 0, 4);
    rim.addColorStop(0, "#63392a");
    rim.addColorStop(.45, "#2a1714");
    rim.addColorStop(1, "#090909");
    path([[-94, -12], [-54, -20], [0, -23], [57, -19], [96, -12],
          [68, 0], [12, 5], [-39, 2], [-77, -4]], rim, "#120b0a", 1.2);

    // Interior cavity
    path([[-69, -10], [-31, -16], [17, -17], [63, -10], [40, -3], [-10, 0], [-48, -3]],
      "#080b0b", "#050505", 1);

    // Wooden planks
    ctx.strokeStyle = "rgba(116,68,42,.5)";
    ctx.lineWidth = 1;
    [-48, -22, 7, 34, 57].forEach(x => {
      ctx.beginPath();
      ctx.moveTo(x, 4);
      ctx.quadraticCurveTo(x * .85, 15, x * .68, 26);
      ctx.stroke();
    });

    // Gunwale highlight
    ctx.beginPath();
    ctx.moveTo(-76, -13);
    ctx.quadraticCurveTo(0, -25, 77, -12);
    ctx.strokeStyle = "rgba(151,94,59,.65)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Seats
    ctx.fillStyle = "#754731";
    ctx.fillRect(-38, -13, 8, 18);
    ctx.fillRect(27, -13, 8, 17);

    // Oar tucked diagonally
    ctx.strokeStyle = "#9b704c";
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(-55, -7);
    ctx.lineTo(57, -30);
    ctx.stroke();
    ctx.fillStyle = "#b38255";
    ctx.beginPath();
    ctx.moveTo(54, -31);
    ctx.quadraticCurveTo(67, -35, 75, -27);
    ctx.quadraticCurveTo(62, -22, 54, -27);
    ctx.fill();
    ctx.restore();
  }

  // Three sleek boats, layered for depth
  boat(145, 347, .52);
  boat(374, 359, .58);
  boat(238, 398, .92);

  // Foreground subtle reflections and ripples
  ctx.globalAlpha = .2;
  for (let i = 0; i < 25; i++) {
    const y = 430 + i * 3 + Math.random() * 3;
    const x = 80 + Math.random() * 320;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 12 + Math.random() * 34, y);
    ctx.strokeStyle = "#9bd0d2";
    ctx.lineWidth = .7;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
}