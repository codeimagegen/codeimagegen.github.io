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
  const rnd = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function rounded(x, y, w, h, r, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#8ed4f2");
  sky.addColorStop(0.65, "#c9edf5");
  sky.addColorStop(1, "#eaf6df");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.globalAlpha = 0.55;
  [[72,68,38],[112,62,28],[390,72,42],[430,62,30],[285,42,25]].forEach(([x,y,r]) => {
    ellipse(x, y, r, r * .38, "#fff");
    ellipse(x + r * .55, y + 3, r * .7, r * .32, "#fff");
  });
  ctx.globalAlpha = 1;

  // Distant trees
  function tree(x, y, s) {
    ctx.fillStyle = "#76533a";
    ctx.fillRect(x - 4*s, y, 8*s, 55*s);
    ellipse(x, y - 12*s, 28*s, 35*s, "#5b9a52");
    ellipse(x - 19*s, y + 4*s, 22*s, 27*s, "#4d8b48");
    ellipse(x + 18*s, y + 3*s, 23*s, 29*s, "#67a858");
    ellipse(x - 5*s, y - 28*s, 20*s, 25*s, "#73b65e");
  }
  tree(30, 195, 1.05);
  tree(475, 188, 1.15);
  tree(445, 215, .75);
  tree(68, 225, .7);

  // Ground
  const grass = ctx.createLinearGradient(0, 290, 0, 512);
  grass.addColorStop(0, "#8fc968");
  grass.addColorStop(1, "#4d9a4d");
  ctx.fillStyle = grass;
  ctx.fillRect(0, 285, W, 227);

  // House shadow
  ellipse(270, 407, 210, 35, "rgba(45,75,35,.22)");

  // House body
  const wall = ctx.createLinearGradient(0, 175, 0, 390);
  wall.addColorStop(0, "#ffe36a");
  wall.addColorStop(1, "#e9b83e");
  ctx.fillStyle = wall;
  ctx.fillRect(92, 190, 340, 205);

  // House side shading
  ctx.fillStyle = "rgba(170,105,20,.18)";
  ctx.fillRect(397, 190, 35, 205);

  // Roof
  path([[62,198],[218,92],[452,185],[432,211],[220,128],[87,220]], "#a84e31", "#783722", 3);
  path([[72,190],[218,99],[438,181],[425,194],[220,119],[87,207]], "#c9653d", "#8f4028", 2);

  // Roof shingles
  ctx.strokeStyle = "rgba(112,52,35,.45)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 8; i++) {
    const y = 126 + i * 8;
    ctx.beginPath();
    ctx.moveTo(145 - i * 6, y + 28);
    ctx.lineTo(218, y - 28);
    ctx.lineTo(390 + i * 5, y + 34);
    ctx.stroke();
  }

  // Chimney
  ctx.fillStyle = "#b95e3e";
  ctx.fillRect(350, 105, 34, 72);
  ctx.fillStyle = "#8f422f";
  ctx.fillRect(346, 101, 42, 10);
  ctx.fillStyle = "#d4774e";
  ctx.fillRect(354, 111, 26, 62);

  // Door
  rounded(238, 263, 72, 132, 5, "#70412d", "#512d20", 3);
  rounded(246, 272, 56, 123, 3, "#8b5435");
  ctx.fillStyle = "rgba(255,220,130,.18)";
  ctx.fillRect(251, 278, 18, 111);
  ellipse(291, 330, 4, 4, "#f4ce58");
  ctx.strokeStyle = "#5d3424";
  ctx.lineWidth = 2;
  ctx.strokeRect(255, 282, 39, 35);
  ctx.strokeRect(255, 326, 39, 55);

  // Windows
  function window(x, y) {
    rounded(x, y, 62, 65, 3, "#fff4c9", "#80502d", 4);
    ctx.fillStyle = "#82c9df";
    ctx.fillRect(x + 5, y + 5, 52, 55);
    const wg = ctx.createLinearGradient(x, y, x + 60, y + 60);
    wg.addColorStop(0, "rgba(255,255,255,.7)");
    wg.addColorStop(.45, "rgba(130,210,230,.1)");
    wg.addColorStop(1, "rgba(40,120,155,.25)");
    ctx.fillStyle = wg;
    ctx.fillRect(x + 5, y + 5, 52, 55);
    ctx.strokeStyle = "#fff8dc";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(x + 31, y + 4); ctx.lineTo(x + 31, y + 61);
    ctx.moveTo(x + 4, y + 32); ctx.lineTo(x + 58, y + 32);
    ctx.stroke();
  }
  window(126, 235);
  window(344, 235);

  // Porch steps
  path([[211,395],[337,395],[355,414],[194,414]], "#d5c5a8", "#8b775e", 2);
  path([[194,414],[355,414],[367,427],[182,427]], "#bba98e", "#806e58", 2);

  // Bushes
  function bush(x, y, s) {
    ellipse(x, y, 25*s, 17*s, "#398342");
    ellipse(x-18*s, y+3*s, 18*s, 14*s, "#4d9b48");
    ellipse(x+18*s, y+2*s, 20*s, 15*s, "#347b3e");
    ellipse(x+2*s, y-10*s, 18*s, 15*s, "#5da94e");
    for (let i = 0; i < 7; i++) ellipse(rnd(x-22*s,x+22*s), rnd(y-10*s,y+8*s), 3*s, 3*s, i%2 ? "#f3d34b" : "#e96e62");
  }
  bush(105, 390, 1.1);
  bush(407, 393, 1.15);
  bush(155, 410, .75);
  bush(370, 414, .75);

  // Path
  path([[225,427],[302,427],[365,512],[145,512]], "#d9c39b");
  ctx.strokeStyle = "rgba(130,105,72,.25)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(180 + i*14, 512);
    ctx.lineTo(235 + i*4, 430);
    ctx.stroke();
  }

  // Grass texture
  ctx.strokeStyle = "rgba(35,110,45,.35)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 130; i++) {
    const x = rnd(0, 512), y = rnd(400, 510);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(-3,3), y - rnd(3,9));
    ctx.stroke();
  }

  // Woman shadow
  ellipse(260, 474, 52, 12, "rgba(35,60,30,.3)");

  // Legs behind body
  ctx.fillStyle = "#315d82";
  path([[244,414],[263,414],[260,468],[244,468]], "#315d82", "#24455f", 1);
  path([[270,414],[288,414],[296,468],[279,468]], "#285276", "#24455f", 1);
  // Shoes
  ellipse(250, 471, 15, 6, "#5a382d");
  ellipse(287, 471, 16, 6, "#5a382d");

  // Arms holding signs
  ctx.strokeStyle = "#d99b72";
  ctx.lineWidth = 14;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(240, 337); ctx.lineTo(202, 365); ctx.lineTo(174, 347);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(283, 337); ctx.lineTo(320, 365); ctx.lineTo(347, 344);
  ctx.stroke();

  // Sign sticks behind hands
  ctx.strokeStyle = "#8b603c";
  ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(174, 347); ctx.lineTo(166, 247); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(347, 344); ctx.lineTo(355, 239); ctx.stroke();

  // Torso blouse
  const blouse = ctx.createLinearGradient(225, 315, 295, 420);
  blouse.addColorStop(0, "#f06a55");
  blouse.addColorStop(1, "#c9433f");
  path([[239,316],[267,307],[291,322],[299,407],[278,423],[237,414],[228,350]], blouse, "#a93735", 2);
  // blouse folds
  ctx.strokeStyle = "rgba(255,220,180,.45)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(250,330); ctx.quadraticCurveTo(245,370,251,405); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(276,326); ctx.quadraticCurveTo(285,365,278,410); ctx.stroke();

  // Neck
  ctx.fillStyle = "#d99b72";
  ctx.fillRect(255, 292, 18, 25);

  // Hair back
  ellipse(264, 270, 38, 45, "#5a3025");
  ellipse(237, 286, 15, 28, "#5a3025");
  ellipse(291, 285, 15, 29, "#4b281f");

  // Face
  ellipse(264, 273, 29, 35, "#e5aa80", "#9d6048", 1);
  // ears
  ellipse(235, 276, 6, 9, "#d99a72");
  ellipse(293, 276, 6, 9, "#d99a72");

  // Hair top and bangs
  ctx.fillStyle = "#603326";
  ctx.beginPath();
  ctx.arc(264, 263, 31, Math.PI, Math.PI * 2);
  ctx.lineTo(292, 270);
  ctx.quadraticCurveTo(280, 252, 268, 258);
  ctx.quadraticCurveTo(255, 244, 242, 270);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#75402b";
  ctx.beginPath();
  ctx.moveTo(240, 267); ctx.quadraticCurveTo(247, 250, 258, 260);
  ctx.quadraticCurveTo(269, 245, 280, 263);
  ctx.quadraticCurveTo(286, 256, 291, 272);
  ctx.lineTo(286, 278); ctx.quadraticCurveTo(276, 264, 267, 270);
  ctx.quadraticCurveTo(255, 260, 244, 278); ctx.closePath(); ctx.fill();

  // Eyes
  ellipse(253, 274, 3, 4, "#3b2a25");
  ellipse(275, 274, 3, 4, "#3b2a25");
  ctx.strokeStyle = "#6b3b2e";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(248,268); ctx.quadraticCurveTo(253,265,258,268); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(270,268); ctx.quadraticCurveTo(275,265,280,268); ctx.stroke();

  // Nose and smile
  ctx.strokeStyle = "#b66e58";
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(264,275); ctx.lineTo(262,283); ctx.lineTo(266,284); ctx.stroke();
  ctx.strokeStyle = "#a83e43";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(264, 286, 9, 0.15, Math.PI - 0.15); ctx.stroke();
  ellipse(244, 283, 5, 3, "rgba(235,110,105,.35)");
  ellipse(282, 283, 5, 3, "rgba(235,110,105,.35)");

  // Hands
  ellipse(174, 347, 8, 8, "#e5aa80");
  ellipse(347, 344, 8, 8, "#e5aa80");

  // BUY sign
  rounded(116, 202, 91, 62, 7, "#fff9dc", "#70452e", 3);
  ctx.fillStyle = "#e94b3e";
  ctx.font = "bold 29px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("BUY", 161.5, 233);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.fillRect(124, 209, 75, 5);

  // RENT sign
  rounded(307, 193, 96, 64, 7, "#fff9dc", "#70452e", 3);
  ctx.fillStyle = "#32865c";
  ctx.font = "bold 26px Arial, sans-serif";
  ctx.fillText("RENT", 355, 225);
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.fillRect(315, 200, 80, 5);

  // Sign highlights and pin dots
  ellipse(166, 260, 3, 3, "#8b603c");
  ellipse(355, 253, 3, 3, "#8b603c");

  // Warm foreground glow
  const glow = ctx.createRadialGradient(256, 280, 80, 256, 280, 390);
  glow.addColorStop(0, "rgba(255,244,170,.08)");
  glow.addColorStop(1, "rgba(255,244,170,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
}