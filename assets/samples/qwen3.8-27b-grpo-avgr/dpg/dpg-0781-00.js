async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function path(draw, fill, stroke, width = 1) {
    ctx.beginPath();
    draw(ctx);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, sw = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = sw, ctx.stroke();
    ctx.restore();
  }

  function line(points, color, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  // warm indoor wall
  const wall = ctx.createLinearGradient(0, 0, 0, 280);
  wall.addColorStop(0, "#eee9df");
  wall.addColorStop(1, "#d8d0c4");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 282);

  // subtle wall light
  const glow = ctx.createRadialGradient(260, 80, 10, 260, 80, 330);
  glow.addColorStop(0, "rgba(255,255,255,.34)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 282);

  // baseboard
  ctx.fillStyle = "#b9a99b";
  ctx.fillRect(0, 273, W, 8);
  ctx.fillStyle = "#f4eee5";
  ctx.fillRect(0, 269, W, 4);

  // hardwood floor
  const floor = ctx.createLinearGradient(0, 278, 0, 512);
  floor.addColorStop(0, "#b98255");
  floor.addColorStop(.5, "#9b653f");
  floor.addColorStop(1, "#74472f");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 278, W, 234);

  // floorboards
  ctx.globalAlpha = .34;
  for (let y = 290; y < 530; y += 30) {
    ctx.strokeStyle = y % 60 ? "#5b3527" : "#d49a6a";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + (y - 278) * .06);
    ctx.stroke();
  }
  for (let x = -100; x < 650; x += 72) {
    ctx.strokeStyle = "#613b2c";
    ctx.beginPath();
    ctx.moveTo(x, 278);
    ctx.lineTo(x + 25, 512);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // floor grain
  ctx.globalAlpha = .16;
  for (let i = 0; i < 100; i++) {
    const x = (i * 83) % 512;
    const y = 290 + ((i * 47) % 215);
    line([[x, y], [x + 16 + (i % 5) * 5, y + 1]], "#4c2c22", 1);
  }
  ctx.globalAlpha = 1;

  // cast shadow beneath body
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(270, 432, 157, 31, "rgba(38,22,17,.30)", -.03);
  ctx.restore();

  // rear extended legs, slightly bent
  const trouser = ctx.createLinearGradient(180, 330, 370, 462);
  trouser.addColorStop(0, "#354858");
  trouser.addColorStop(.55, "#263846");
  trouser.addColorStop(1, "#1e2d39");

  // right leg, lower and more extended
  path(c => {
    c.moveTo(269, 342);
    c.bezierCurveTo(302, 352, 330, 374, 363, 395);
    c.bezierCurveTo(394, 414, 416, 422, 444, 429);
    c.lineTo(438, 453);
    c.bezierCurveTo(402, 448, 370, 439, 337, 422);
    c.bezierCurveTo(303, 405, 276, 389, 252, 372);
    c.closePath();
  }, trouser, "#1d2b36", 1);

  // right shoe
  path(c => {
    c.moveTo(429, 426);
    c.bezierCurveTo(447, 429, 466, 436, 474, 445);
    c.bezierCurveTo(479, 451, 469, 458, 450, 458);
    c.lineTo(430, 452);
    c.closePath();
  }, "#20272d", "#141b20", 1);
  line([[447, 438], [464, 446]], "#70787a", 1);

  // left leg folded at sharper angle
  path(c => {
    c.moveTo(222, 334);
    c.bezierCurveTo(227, 357, 239, 379, 254, 401);
    c.bezierCurveTo(269, 424, 285, 442, 305, 453);
    c.lineTo(288, 469);
    c.bezierCurveTo(258, 458, 232, 440, 213, 414);
    c.bezierCurveTo(193, 387, 181, 358, 180, 332);
    c.closePath();
  }, "#3e5260", "#263946", 1);

  // left bent shin/foot
  path(c => {
    c.moveTo(281, 449);
    c.bezierCurveTo(300, 453, 315, 462, 326, 473);
    c.bezierCurveTo(336, 483, 335, 491, 326, 496);
    c.bezierCurveTo(307, 497, 286, 489, 270, 478);
    c.lineTo(257, 461);
    c.closePath();
  }, "#293b49", "#1c2b36", 1);
  path(c => {
    c.moveTo(316, 475);
    c.bezierCurveTo(331, 479, 347, 487, 350, 494);
    c.bezierCurveTo(348, 501, 332, 505, 316, 499);
    c.lineTo(305, 487);
    c.closePath();
  }, "#1f2b35", "#17212a", 1);

  // torso / shirt
  const shirt = ctx.createLinearGradient(190, 225, 290, 350);
  shirt.addColorStop(0, "#d88661");
  shirt.addColorStop(.55, "#c86f50");
  shirt.addColorStop(1, "#a8523f");

  path(c => {
    c.moveTo(206, 236);
    c.bezierCurveTo(195, 254, 188, 280, 190, 312);
    c.bezierCurveTo(193, 337, 207, 355, 230, 359);
    c.bezierCurveTo(255, 364, 282, 350, 293, 328);
    c.bezierCurveTo(299, 301, 292, 263, 276, 239);
    c.bezierCurveTo(252, 222, 226, 224, 206, 236);
    c.closePath();
  }, shirt, "#843f39", 1);

  // shirt folds
  ctx.globalAlpha = .25;
  line([[215, 251], [211, 303], [222, 341]], "#6d342f", 2);
  line([[263, 249], [271, 295], [266, 337]], "#f2ad82", 2);
  ctx.globalAlpha = 1;

  // arms supporting behind body, reaching floor
  const skin = "#b97858";
  const skinLight = "#d29270";
  const skinDark = "#8b5140";

  // left arm
  path(c => {
    c.moveTo(208, 246);
    c.bezierCurveTo(187, 249, 170, 259, 154, 273);
    c.lineTo(101, 322);
    c.bezierCurveTo(95, 328, 91, 325, 94, 319);
    c.lineTo(137, 268);
    c.bezierCurveTo(153, 245, 177, 231, 201, 229);
    c.closePath();
  }, skinLight, skinDark, 1);

  // left hand and spread fingers
  ellipse(96, 321, 13, 9, skinLight, -.55, skinDark, 1);
  line([[96, 320], [81, 314]], skin, 3);
  line([[98, 319], [82, 321]], skin, 3);
  line([[99, 321], [85, 329]], skin, 3);
  line([[101, 323], [91, 336]], skin, 2.5);

  // right arm
  path(c => {
    c.moveTo(273, 246);
    c.bezierCurveTo(294, 250, 314, 261, 329, 276);
    c.lineTo(386, 332);
    c.bezierCurveTo(392, 339, 396, 336, 392, 330);
    c.lineTo(352, 270);
    c.bezierCurveTo(336, 246, 310, 231, 285, 229);
    c.closePath();
  }, skinLight, skinDark, 1);

  // right hand/fingers
  ellipse(390, 333, 13, 9, skinLight, .52, skinDark, 1);
  line([[389, 332], [405, 326]], skin, 3);
  line([[390, 334], [407, 336]], skin, 3);
  line([[389, 336], [403, 345]], skin, 3);
  line([[387, 337], [396, 350]], skin, 2.5);

  // neck
  path(c => {
    c.moveTo(224, 228);
    c.lineTo(224, 207);
    c.bezierCurveTo(230, 201, 247, 201, 253, 209);
    c.lineTo(253, 237);
    c.bezierCurveTo(244, 245, 233, 243, 224, 228);
    c.closePath();
  }, skinLight, skinDark, 1);

  // head tilted upward
  const head = ctx.createRadialGradient(238, 174, 8, 238, 177, 47);
  head.addColorStop(0, "#e4a17c");
  head.addColorStop(.75, "#bd795a");
  head.addColorStop(1, "#874b3c");

  ctx.save();
  ctx.translate(239, 174);
  ctx.rotate(-.22);
  ellipse(0, 0, 34, 43, head, 0, "#743f35", 1);

  // ear
  ellipse(31, 8, 8, 12, "#bc7659", 0, "#874d3c", 1);
  // hair
  path(c => {
    c.moveTo(-30, -13);
    c.bezierCurveTo(-28, -42, 0, -52, 25, -37);
    c.bezierCurveTo(38, -29, 39, -10, 31, 1);
    c.bezierCurveTo(21, -13, 9, -18, -2, -16);
    c.bezierCurveTo(-13, -14, -22, -7, -30, -13);
    c.closePath();
  }, "#342823");
  // upward-looking face
  path(c => {
    c.moveTo(4, -10);
    c.quadraticCurveTo(15, -14, 24, -9);
  }, null, "#633d35", 1.5);
  ellipse(21, -9, 2.1, 2.4, "#29201c");
  path(c => {
    c.moveTo(27, 8);
    c.quadraticCurveTo(33, 11, 28, 15);
  }, null, "#754138", 1);
  path(c => {
    c.moveTo(13, 20);
    c.quadraticCurveTo(21, 24, 28, 19);
  }, null, "#774138", 1.3);
  ctx.restore();

  // a few floor highlights
  ctx.globalAlpha = .16;
  line([[40, 473], [155, 470]], "#f0bd8d", 2);
  line([[360, 386], [470, 398]], "#e7a878", 1);
  ctx.globalAlpha = 1;

  // soft vignette
  const vignette = ctx.createRadialGradient(256, 255, 185, 256, 255, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(30,18,14,.20)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}