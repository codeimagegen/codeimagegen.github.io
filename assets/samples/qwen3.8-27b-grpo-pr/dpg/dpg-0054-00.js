async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 93271;
    return () => {
      s = (s * 16807) % 2147483647;
      return (s - 1) / 2147483646;
    };
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
    ctx.restore();
  }

  function line(points, color, width = 1, cap = "round") {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  // Background atmosphere
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#9eaf83");
  bg.addColorStop(.35, "#768962");
  bg.addColorStop(.72, "#4f664d");
  bg.addColorStop(1, "#263c31");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft sunlit opening
  const glow = ctx.createRadialGradient(124, 89, 8, 124, 89, 220);
  glow.addColorStop(0, "rgba(241,237,190,.72)");
  glow.addColorStop(.45, "rgba(216,220,168,.28)");
  glow.addColorStop(1, "rgba(150,170,125,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 370);

  // Tree trunks
  const trunks = [
    [22, -20, 67, 478, "#253a2c"],
    [118, -35, 155, 390, "#384a31"],
    [368, -30, 426, 455, "#30462f"],
    [467, -20, 501, 452, "#263a2b"],
    [274, 80, 302, 360, "#526044"]
  ];
  trunks.forEach(([x1, y1, x2, y2, c], i) => {
    ctx.save();
    ctx.globalAlpha = .72;
    ctx.lineWidth = i === 0 || i === 3 ? 17 : 11;
    ctx.strokeStyle = c;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.bezierCurveTo(x1 + 25, y1 + 120, x2 - 25, y2 - 90, x2, y2);
    ctx.stroke();
    ctx.restore();
  });

  // Canopy clusters
  for (let i = 0; i < 95; i++) {
    const x = rand() * 580 - 35;
    const y = rand() * 190 - 30;
    const r = 18 + rand() * 36;
    const greens = ["#263e2d", "#304b32", "#3d5937", "#587049", "#71815b"];
    ellipse(x, y, r * 1.35, r * .72, greens[i % greens.length]);
  }

  // Distant branches
  line([[0, 177], [91, 147], [183, 163]], "#344a35", 5);
  line([[426, 126], [472, 87], [512, 78]], "#354936", 6);
  line([[280, 174], [239, 112], [205, 58]], "#42583b", 4);

  // Ground
  const ground = ctx.createLinearGradient(0, 310, 0, 512);
  ground.addColorStop(0, "#6d8354");
  ground.addColorStop(.42, "#526d48");
  ground.addColorStop(1, "#243d2f");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 305, W, 207);

  // Dappled ground shadows
  ctx.save();
  ctx.globalCompositeOperation = "multiply";
  ctx.globalAlpha = .28;
  for (let i = 0; i < 90; i++) {
    const x = rand() * 580 - 35;
    const y = 330 + rand() * 170;
    ellipse(x, y, 10 + rand() * 30, 3 + rand() * 10, "#172f28", null, 1, rand() * 1.4);
  }
  ctx.restore();

  // Dinosaur shadow
  ellipse(344, 417, 151, 26, "rgba(14,29,22,.45)", null, 1, -.05);

  // Dinosaur rear leg
  path([[369, 298], [405, 300], [418, 345], [416, 418], [397, 451], [381, 447], [389, 420], [385, 351]], "#1e4c3e", "#173b32", 2);
  path([[397, 439], [414, 440], [435, 452], [433, 460], [392, 457], [383, 450]], "#214c3e", "#16392f", 1.5);
  path([[351, 294], [379, 305], [379, 363], [363, 421], [349, 456], [329, 453], [335, 424], [345, 371]], "#285b46", "#163b31", 2);
  path([[328, 447], [349, 449], [357, 460], [317, 461], [311, 454]], "#214d3d", "#16382f", 1.5);

  // Dinosaur body
  const bodyGrad = ctx.createLinearGradient(280, 160, 408, 350);
  bodyGrad.addColorStop(0, "#557d52");
  bodyGrad.addColorStop(.45, "#37674b");
  bodyGrad.addColorStop(1, "#1d493b");
  ctx.beginPath();
  ctx.moveTo(294, 307);
  ctx.bezierCurveTo(271, 265, 285, 188, 330, 169);
  ctx.bezierCurveTo(368, 153, 408, 179, 424, 222);
  ctx.bezierCurveTo(438, 260, 423, 311, 397, 338);
  ctx.bezierCurveTo(371, 365, 318, 347, 294, 307);
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.strokeStyle = "#173e34";
  ctx.lineWidth = 3;
  ctx.stroke();

  // Tail
  path([[306, 280], [259, 292], [199, 278], [142, 255], [176, 264], [226, 255], [283, 237], [327, 250]], "#315f48", "#193f35", 2);

  // Dinosaur neck
  const neckGrad = ctx.createLinearGradient(300, 155, 271, 450);
  neckGrad.addColorStop(0, "#668d59");
  neckGrad.addColorStop(.35, "#47744d");
  neckGrad.addColorStop(1, "#285343");
  path([[302, 205], [276, 183], [259, 132], [246, 63], [268, 48], [289, 75], [297, 128], [333, 184], [347, 218]], neckGrad, "#183f34", 2.5);

  // Dinosaur head and jaw
  path([[266, 72], [265, 38], [282, 22], [323, 27], [353, 42], [381, 42], [404, 30], [434, 38], [455, 54], [450, 76], [421, 86], [381, 83], [342, 91], [307, 88]], "#47764d", "#173d33", 2.5);
  path([[344, 83], [390, 79], [433, 78], [446, 84], [429, 96], [388, 98], [349, 91]], "#2d5a43", "#183a31", 1.5);

  // Dinosaur arms
  line([[300, 237], [268, 263], [248, 274]], "#285744", 12);
  line([[268, 263], [257, 287]], "#285744", 7);
  line([[257, 286], [244, 289]], "#214b3c", 3);
  line([[258, 286], [251, 296]], "#214b3c", 3);

  // Dino skin texture
  ctx.save();
  ctx.globalAlpha = .4;
  for (let i = 0; i < 230; i++) {
    const x = 235 + rand() * 200;
    const y = 40 + rand() * 400;
    if (((x - 345) / 82) ** 2 + ((y - 225) / 115) ** 2 < 1 || (x > 240 && x < 300 && y < 240)) {
      ellipse(x, y, 1 + rand() * 3.5, .7 + rand() * 2, rand() > .5 ? "#8ca16b" : "#173f35", null, 1, rand() * 3);
    }
  }
  ctx.restore();
  line([[286, 49], [293, 98], [289, 146], [274, 190]], "rgba(166,183,109,.35)", 3);
  line([[310, 32], [340, 49], [367, 48]], "rgba(182,191,123,.45)", 2);

  // Dino eyes, nostrils
  ellipse(333, 48, 5, 3, "#101c19");
  ellipse(335, 47, 1.5, 1.5, "#d9d8a1");
  ellipse(420, 56, 3, 2, "#10241f");
  line([[407, 62], [421, 64]], "rgba(12,42,33,.7)", 1.2);

  // Foreground leaves and grasses
  for (let i = 0; i < 105; i++) {
    const x = rand() * 560 - 20;
    const y = 390 + rand() * 125;
    const h = 8 + rand() * 32;
    line([[x, y], [x + (rand() - .5) * 12, y - h]], rand() > .5 ? "#668154" : "#35573e", 1.2);
  }

  // Bird shadow
  ellipse(172, 486, 123, 16, "rgba(11,28,25,.42)", null, 1, -.03);

  // Bird rear tail feathers
  path([[161, 395], [91, 466], [81, 499], [150, 467], [201, 410]], "#eef0e7", "#c6c8bd", 1.2);
  path([[179, 398], [142, 478], [150, 497], [204, 431]], "#fafaf4", "#c9cbc1", 1.2);
  path([[197, 393], [194, 474], [210, 486], [232, 411]], "#e8eae2", "#c2c6bb", 1.2);

  // Bird body
  const birdBody = ctx.createLinearGradient(117, 281, 267, 447);
  birdBody.addColorStop(0, "#ffffff");
  birdBody.addColorStop(.48, "#f4f4ed");
  birdBody.addColorStop(1, "#c9cec5");
  ctx.beginPath();
  ctx.moveTo(146, 305);
  ctx.bezierCurveTo(124, 333, 116, 382, 138, 417);
  ctx.bezierCurveTo(157, 448, 211, 451, 245, 424);
  ctx.bezierCurveTo(273, 401, 267, 351, 238, 322);
  ctx.bezierCurveTo(210, 294, 165, 286, 146, 305);
  ctx.fillStyle = birdBody;
  ctx.fill();
  ctx.strokeStyle = "#bfc4ba";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Folded wing
  const wing = ctx.createLinearGradient(153, 323, 239, 416);
  wing.addColorStop(0, "#ffffff");
  wing.addColorStop(.7, "#e0e3dc");
  wing.addColorStop(1, "#b7bdb4");
  ctx.beginPath();
  ctx.moveTo(157, 323);
  ctx.bezierCurveTo(140, 357, 148, 411, 180, 430);
  ctx.bezierCurveTo(209, 445, 245, 411, 240, 375);
  ctx.bezierCurveTo(221, 386, 195, 370, 185, 342);
  ctx.bezierCurveTo(174, 324, 165, 320, 157, 323);
  ctx.fillStyle = wing;
  ctx.fill();
  ctx.strokeStyle = "#c2c7bd";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Wing feather layers
  for (let i = 0; i < 17; i++) {
    const x = 158 + i * 4.2;
    const y = 350 + i * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 13, y + 22, x + 32, y + 41, x + 69, y + 43 + i * 1.7);
    ctx.strokeStyle = i % 3 === 0 ? "rgba(150,158,148,.62)" : "rgba(175,182,171,.48)";
    ctx.lineWidth = 1.05;
    ctx.stroke();
  }
  for (let i = 0; i < 8; i++) {
    line([[183 + i * 7, 355 + i * 5], [202 + i * 5, 405 + i * 1.8]], "rgba(158,165,155,.45)", .8);
  }

  // Long bird neck
  const neck = ctx.createLinearGradient(96, 80, 181, 344);
  neck.addColorStop(0, "#ffffff");
  neck.addColorStop(.65, "#f8f8f3");
  neck.addColorStop(1, "#d4d8d0");
  ctx.beginPath();
  ctx.moveTo(139, 322);
  ctx.bezierCurveTo(119, 293, 108, 255, 103, 219);
  ctx.bezierCurveTo(96, 174, 92, 130, 106, 93);
  ctx.bezierCurveTo(116, 67, 141, 60, 155, 76);
  ctx.bezierCurveTo(165, 89, 157, 116, 145, 138);
  ctx.bezierCurveTo(135, 160, 132, 187, 139, 221);
  ctx.bezierCurveTo(146, 261, 163, 294, 176, 325);
  ctx.bezierCurveTo(164, 332, 151, 331, 139, 322);
  ctx.fillStyle = neck;
  ctx.fill();
  ctx.strokeStyle = "#c4c9c1";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Neck feather texture
  for (let i = 0; i < 75; i++) {
    const t = rand();
    const y = 105 + t * 210;
    const center = 111 + (1 - t) * 4;
    const width = 12 + t * 23;
    const x = center - width / 2 + rand() * width;
    line([[x, y], [x + 5 + rand() * 8, y + 10 + rand() * 8]], "rgba(151,160,151,.28)", .75);
  }

  // Bird head
  const head = ctx.createRadialGradient(126, 76, 4, 130, 77, 45);
  head.addColorStop(0, "#ffffff");
  head.addColorStop(.75, "#f4f5ef");
  head.addColorStop(1, "#c7ccc3");
  ellipse(128, 78, 37, 31, head, "#bfc5bd", 1.2, -.12);
  // crown wisps
  for (let i = 0; i < 20; i++) {
    line([[104 + i * 2.2, 61 - rand() * 8], [108 + i * 2.1, 51 - rand() * 8]], "rgba(255,255,255,.8)", 1.4);
  }
  // beak
  path([[99, 75], [65, 83], [101, 88], [113, 82]], "#a9a58c", "#777967", 1);
  line([[70, 83], [101, 84]], "#6f7265", .8);
  // eye
  ellipse(119, 70, 6, 6, "#222b27", "#aeb5aa", 1);
  ellipse(121, 68, 1.7, 1.7, "#ffffff");
  // facial feathers
  for (let i = 0; i < 15; i++) {
    line([[104 + rand() * 25, 79 + rand() * 14], [99 + rand() * 27, 83 + rand() * 15]], "rgba(176,183,172,.55)", .75);
  }

  // Bird feet
  line([[170, 433], [168, 472]], "#777b68", 3);
  line([[214, 431], [218, 472]], "#777b68", 3);
  line([[168, 470], [152, 478]], "#777b68", 1.8);
  line([[168, 470], [174, 479]], "#777b68", 1.8);
  line([[218, 470], [205, 479]], "#777b68", 1.8);
  line([[218, 470], [225, 478]], "#777b68", 1.8);

  // Foreground soft light flecks
  ctx.save();
  ctx.globalAlpha = .2;
  for (let i = 0; i < 24; i++) {
    const x = rand() * 512, y = rand() * 512;
    ellipse(x, y, 1 + rand() * 2, 1 + rand() * 2, "#f4e7ad");
  }
  ctx.restore();
}