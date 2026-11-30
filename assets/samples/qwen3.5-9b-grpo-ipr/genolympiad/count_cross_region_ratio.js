async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f3f3f0";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function ellipse(cx, cy, rx, ry, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  // Back wall
  const wall = ctx.createLinearGradient(0, 0, 0, 360);
  wall.addColorStop(0, "#ffffff");
  wall.addColorStop(0.7, "#fbfbf9");
  wall.addColorStop(1, "#f1f1ee");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 365);

  // Very subtle wall seam / ambient variation
  ctx.fillStyle = "rgba(205,205,200,.16)";
  ctx.fillRect(0, 350, W, 2);
  ctx.fillStyle = "rgba(255,255,255,.5)";
  ctx.fillRect(0, 352, W, 1);

  // Magnetic board, hung on white wall
  ctx.shadowColor = "rgba(0,0,0,.13)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  roundedRect(18, 48, 476, 225, 8);
  ctx.fillStyle = "#ffffff";
  ctx.fill();
  ctx.shadowColor = "transparent";
  roundedRect(20, 50, 472, 221, 7);
  ctx.strokeStyle = "rgba(202,202,197,.55)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Tiny board surface shading
  ctx.save();
  roundedRect(21, 51, 470, 219, 6);
  ctx.clip();
  const boardShade = ctx.createLinearGradient(0, 50, 0, 269);
  boardShade.addColorStop(0, "rgba(244,244,241,.18)");
  boardShade.addColorStop(1, "rgba(226,226,221,.16)");
  ctx.fillStyle = boardShade;
  ctx.fillRect(20, 48, 472, 225);
  ctx.restore();

  // Green magnets on board, exactly four times the disc count
  const magnetCount = 12;

  function drawGreenMagnet(x, y, rot, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(scale, scale);

    ctx.shadowColor = "rgba(0,0,0,.13)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;

    roundedRect(-15, -15, 30, 30, 4);
    ctx.fillStyle = "#69a84a";
    ctx.fill();
    ctx.shadowColor = "transparent";

    roundedRect(-13.7, -13.7, 27.4, 27.4, 3);
    ctx.strokeStyle = "rgba(46,103,40,.38)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = 0.24;
    ctx.fillStyle = "#b6d78b";
    ctx.fillRect(-9, -9, 12, 4);
    ctx.globalAlpha = 1;
    ctx.restore();
  }

  const magnets = [
    [67, 82, -0.18, .88],
    [148, 78, 0.27, .88],
    [232, 101, -0.31, .88],
    [322, 77, 0.12, .88],
    [404, 111, -0.22, .88],
    [81, 166, 0.34, .95],
    [173, 155, -0.22, .95],
    [259, 165, 0.2, .95],
    [350, 151, -0.12, .95],
    [438, 171, 0.29, .95],
    [108, 225, -0.15, .9],
    [296, 222, 0.17, .9]
  ];
  magnets.forEach(m => drawGreenMagnet(...m));

  // Bench front edge and pale worktop
  ctx.fillStyle = "#d3d2ce";
  ctx.fillRect(0, 357, W, 12);
  ctx.fillStyle = "#bcbdbb";
  ctx.fillRect(0, 369, W, 43);

  const edge = ctx.createLinearGradient(0, 369, 0, 412);
  edge.addColorStop(0, "#d0d0cd");
  edge.addColorStop(.25, "#c6c6c2");
  edge.addColorStop(1, "#a9aaa7");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 369, W, 43);

  ctx.fillStyle = "#ecece9";
  ctx.fillRect(0, 369, W, 3);
  ctx.strokeStyle = "rgba(125,126,122,.25)";
  ctx.strokeRect(0, 369, W, 43);

  // Tray shadow
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.28)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 7;
  roundedRect(35, 383, 442, 116, 17);
  ctx.fillStyle = "rgba(0,0,0,.3)";
  ctx.fill();
  ctx.restore();

  // Tray body
  roundedRect(28, 378, 456, 126, 18);
  ctx.fillStyle = "#aeb0ad";
  ctx.fill();

  // Tray top rim
  roundedRect(26, 369, 460, 121, 17);
  ctx.shadowColor = "rgba(0,0,0,.28)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 3;
  ctx.fillStyle = "#e0e0dc";
  ctx.fill();
  ctx.shadowColor = "transparent";

  // Inner tray opening
  roundedRect(41, 384, 430, 94, 12);
  ctx.fillStyle = "#777b79";
  ctx.fill();
  roundedRect(44, 386, 424, 88, 10);
  ctx.fillStyle = "#8f9390";
  ctx.fill();

  // Inner subtle inner-wall shade
  ctx.save();
  roundedRect(44, 386, 424, 88, 10);
  ctx.clip();
  const inner = ctx.createLinearGradient(0, 386, 0, 474);
  inner.addColorStop(0, "rgba(255,255,255,.13)");
  inner.addColorStop(.5, "rgba(70,75,73,.02)");
  inner.addColorStop(1, "rgba(40,43,41,.12)");
  ctx.fillStyle = inner;
  ctx.fillRect(40, 380, 440, 100);
  ctx.restore();

  // Disc function
  function drawDisc(cx, cy, angle, radius = 28, thickness = 5) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(angle);

    ctx.shadowColor = "rgba(0,0,0,.28)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 4;

    ctx.beginPath();
    ctx.ellipse(0, thickness, radius, thickness * .72, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#747674";
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.beginPath();
    ctx.ellipse(0, thickness * .38, radius, thickness * .72, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#a34338";
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 0, radius, radius, 0, 0, Math.PI * 2);
    const red = ctx.createRadialGradient(-radius * .34, -radius * .42, 1, 0, 0, radius * 1.12);
    red.addColorStop(0, "#d95948");
    red.addColorStop(.58, "#c84338");
    red.addColorStop(1, "#a9322f");
    ctx.fillStyle = red;
    ctx.fill();

    ctx.beginPath();
    ctx.ellipse(0, 0, radius - 1.5, radius - 1.5, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(93,27,26,.48)";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.globalAlpha = .18;
    ctx.beginPath();
    ctx.ellipse(-radius * .28, -radius * .35, radius * .32, radius * .12, -.18, 0, Math.PI * 2);
    ctx.fillStyle = "#f37b66";
    ctx.fill();
    ctx.globalAlpha = 1;

    ctx.restore();
  }

  // Red discs, irregularly scattered and never touching
  const discs = [
    [92, 397, -.18, 27],
    [142, 420, .24, 27],
    [201, 390, -.31, 27],
    [258, 424, .13, 27],
    [319, 395, .22, 27],
    [379, 421, -.22, 27],
    [431, 398, .27, 27],
    [119, 447, .29, 27],
    [177, 458, -.12, 27],
    [239, 447, .34, 27],
    [301, 457, -.18, 27],
    [363, 448, .2, 27],
    [416, 461, -.28, 27]
  ];
  discs.forEach(d => drawDisc(...d));

  // Front edge highlight
  ctx.beginPath();
  ctx.moveTo(31, 489);
  ctx.quadraticCurveTo(256, 503, 481, 489);
  ctx.strokeStyle = "rgba(255,255,255,.32)";
  ctx.lineWidth = 1;
  ctx.stroke();
}