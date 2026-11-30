async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const W = 512, H = 512;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, width = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
    ctx.restore();
  }

  function limb(points, width, color, edge = "#704a36") {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = edge;
    ctx.lineWidth = width + 3;
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Wall
  const wall = ctx.createLinearGradient(0, 0, 0, 280);
  wall.addColorStop(0, "#eee9df");
  wall.addColorStop(0.72, "#e6e0d5");
  wall.addColorStop(1, "#d8d0c3");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 260);

  // Subtle wall illumination
  const glow = ctx.createRadialGradient(278, 70, 8, 278, 70, 270);
  glow.addColorStop(0, "rgba(255,255,255,.55)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 270);

  // Baseboard
  ctx.fillStyle = "#c8bdac";
  ctx.fillRect(0, 247, W, 12);
  ctx.fillStyle = "rgba(104,91,75,.23)";
  ctx.fillRect(0, 259, W, 2);

  // Wood floor
  const floor = ctx.createLinearGradient(0, 258, 0, 512);
  floor.addColorStop(0, "#aa7950");
  floor.addColorStop(0.4, "#b98557");
  floor.addColorStop(1, "#8d5b3b");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 260, W, 252);

  // Perspective planks
  ctx.strokeStyle = "rgba(76,42,24,.28)";
  ctx.lineWidth = 1;
  [263, 292, 326, 363, 405, 451, 493].forEach(y => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + 4);
    ctx.stroke();
  });
  [24, 101, 177, 263, 350, 435, 512].forEach((x, i) => {
    ctx.beginPath();
    ctx.moveTo(x, 260);
    ctx.lineTo(256 + (x - 256) * 1.72, 512);
    ctx.stroke();
  });

  // Floor grain
  ctx.globalAlpha = .16;
  ctx.strokeStyle = "#5c361f";
  ctx.lineWidth = .65;
  for (let i = 0; i < 100; i++) {
    const y = 270 + ((i * 37) % 235);
    const x = (i * 83) % 540 - 20;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 25, y - 2, x + 45, y + 3, x + 78, y - 1);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Soft cast shadow
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(270, 458, 143, 24, "rgba(43,25,14,.28)", -.03);
  ellipse(113, 449, 58, 14, "rgba(43,25,14,.2)", -.12);
  ctx.restore();

  // Far arm behind body, shoulder to floor
  limb([[188, 273], [155, 290], [104, 328], [66, 362]], 17, "#9e6b4b");
  ellipse(64, 363, 14, 9, "#aa7656", -.24);
  // far hand, fingers spread
  limb([[65, 363], [49, 365], [34, 361]], 5, "#b78360");
  limb([[66, 364], [50, 371], [32, 370]], 4.5, "#b78360");
  limb([[68, 364], [54, 378], [38, 377]], 4.2, "#b78360");
  limb([[70, 363], [61, 378], [49, 382]], 4, "#b78360");

  // Right supporting arm
  limb([[320, 276], [354, 291], [398, 326], [436, 363]], 18, "#a56f4d");
  ellipse(438, 365, 14, 9, "#b5805c", .22);
  limb([[438, 364], [456, 359], [477, 356]], 5, "#bd8963");
  limb([[437, 365], [457, 366], [482, 369]], 4.6, "#bd8963");
  limb([[436, 366], [451, 375], [470, 382]], 4.3, "#bd8963");
  limb([[435, 365], [447, 379], [461, 388]], 4, "#bd8963");

  // Right leg, extended and slightly bent
  limb([[288, 316], [352, 351], [411, 403], [464, 416]], 34, "#263d47");
  // socked ankle
  limb([[453, 414], [480, 420]], 22, "#d9d4c7");
  path([[472,407],[495,414],[511,428],[504,435],[480,430],[465,418]], "#c9c5b9");
  path([[479,428],[499,431],[508,436],[495,440],[472,433]], "#99958c");

  // Left leg folded at acute angle, knee raised
  limb([[246, 314], [219, 360], [181, 399], [134, 434]], 36, "#2e4651");
  limb([[134, 433], [110, 451], [78, 458]], 25, "#2a414a");
  ellipse(77, 457, 16, 10, "#c6c2b7", -.16);
  path([[67,449],[48,450],[34,459],[36,466],[61,466],[84,459]], "#bcb9af");

  // Seated shirt torso
  const shirt = ctx.createLinearGradient(202, 216, 325, 320);
  shirt.addColorStop(0, "#597580");
  shirt.addColorStop(.55, "#405e69");
  shirt.addColorStop(1, "#2c4751");
  ctx.beginPath();
  ctx.moveTo(205, 218);
  ctx.bezierCurveTo(223, 204, 275, 204, 300, 221);
  ctx.bezierCurveTo(319, 239, 324, 278, 315, 311);
  ctx.bezierCurveTo(294, 326, 237, 329, 204, 305);
  ctx.bezierCurveTo(199, 278, 196, 244, 205, 218);
  ctx.closePath();
  ctx.fillStyle = shirt;
  ctx.fill();

  // shirt folds
  ctx.strokeStyle = "rgba(202,218,218,.18)";
  ctx.lineWidth = 2;
  [[225,226,218,299],[250,215,247,310],[281,219,298,306],[207,268,306,269]].forEach(a => {
    ctx.beginPath(); ctx.moveTo(a[0],a[1]); ctx.quadraticCurveTo((a[0]+a[2])/2,a[1]+18,a[2],a[3]); ctx.stroke();
  });

  // collar and neck
  path([[231,214],[245,231],[261,215],[272,226],[255,240],[237,229]], "#789198");
  const skin = ctx.createLinearGradient(230, 163, 276, 230);
  skin.addColorStop(0, "#c9906b");
  skin.addColorStop(.55, "#b87555");
  skin.addColorStop(1, "#89573f");
  path([[235,173],[269,174],[274,214],[253,230],[234,214]], skin);
  path([[236,191],[268,192],[270,213],[252,221],[237,213]], "#b87352");

  // Head looking upward
  ctx.save();
  ctx.translate(250, 145);
  ctx.rotate(-.16);
  ellipse(0, 0, 34, 41, skin, 0, "#82533d", 1);
  // ear
  ellipse(31, 8, 7, 11, "#a96d50", .12);
  // hair mass
  ctx.beginPath();
  ctx.moveTo(-31,-10);
  ctx.bezierCurveTo(-34,-39,-16,-53,9,-51);
  ctx.bezierCurveTo(31,-50,41,-30,34,-5);
  ctx.bezierCurveTo(26,-20,17,-27,5,-29);
  ctx.bezierCurveTo(-7,-27,-17,-18,-31,-5);
  ctx.closePath();
  ctx.fillStyle = "#352b27";
  ctx.fill();
  // sideburn
  ctx.fillStyle = "#332b27";
  ctx.fillRect(-28, -10, 8, 24);
  // face highlight
  ellipse(4, 8, 14, 24, "rgba(220,153,117,.18)", -.1);
  // nose lifted
  path([[9,-6],[17,-14],[22,-11],[17,-5],[12,-2]], "#a86d51");
  // eye and brow directed upward
  ctx.strokeStyle = "#4c3029";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(3,-8); ctx.quadraticCurveTo(9,-12,14,-10); ctx.stroke();
  ellipse(9, -8, 1.7, 1.7, "#211b18");
  // lips
  ctx.beginPath(); ctx.moveTo(10,13); ctx.quadraticCurveTo(17,15,22,12); ctx.stroke();
  ctx.restore();

  // foreground hand contact shadows
  ctx.globalAlpha = .2;
  ellipse(67, 366, 27, 5, "#3d2417", -.1);
  ellipse(439, 367, 27, 5, "#3d2417", .1);
  ctx.globalAlpha = 1;

  // A few fine skin highlights
  ctx.strokeStyle = "rgba(238,177,139,.28)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(112, 438); ctx.lineTo(132, 427);
  ctx.moveTo(352, 357); ctx.lineTo(404, 395);
  ctx.stroke();
}