async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#9a9893";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);
  c.lineCap = "round";
  c.lineJoin = "round";

  const W = 512, H = 512;
  const skin = "#b77c5f";
  const skinLight = "#d19a79";
  const skinDark = "#805445";
  const shirt = "#45484b";
  const shirtLight = "#65686a";

  function path(points, fill, stroke, width = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, sw = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = sw; c.stroke(); }
    c.restore();
  }
  function line(x1, y1, x2, y2, color, width) {
    c.beginPath();
    c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  }
  function joint(x, y, r = 8) {
    ellipse(x, y, r, r, "#b9785d", 0, "#754a3d", 1);
    ellipse(x - r * .25, y - r * .3, r * .35, r * .27, "#e0a07c");
  }

  // Soft ambient wall and floor
  const wall = c.createLinearGradient(0, 0, 0, 310);
  wall.addColorStop(0, "#d3d0cb");
  wall.addColorStop(.72, "#bcb9b4");
  wall.addColorStop(1, "#a4a09a");
  c.fillStyle = wall;
  c.fillRect(0, 0, W, 320);

  // subtle ceiling and wall light
  const ceilingGlow = c.createRadialGradient(250, 5, 10, 250, 5, 320);
  ceilingGlow.addColorStop(0, "rgba(255,255,255,.7)");
  ceilingGlow.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = ceilingGlow;
  c.fillRect(0, 0, W, 180);

  // floor boards
  c.fillStyle = "#8b684d";
  c.fillRect(0, 302, W, 210);
  c.fillStyle = "rgba(45,30,22,.22)";
  for (let y = 310; y < 512; y += 28) {
    c.fillRect(0, y, W, 2);
  }
  for (let x = -50; x < 570; x += 72) {
    line(256, 302, x, 512, "rgba(55,35,25,.32)", 1.2);
  }
  for (let i = 0; i < 80; i++) {
    const x = Math.random() * W, y = 306 + Math.random() * 205;
    line(x, y, x + (Math.random() - .5) * 10, y + 2 + Math.random() * 5, "rgba(46,30,22,.13)", .7);
  }

  // floor shadow under body
  c.save();
  c.filter = "blur(13px)";
  ellipse(255, 406, 190, 28, "rgba(39,27,22,.31)");
  c.restore();

  // Arms stretched behind, touching floor
  const armGrad = c.createLinearGradient(230, 160, 90, 340);
  armGrad.addColorStop(0, skinLight);
  armGrad.addColorStop(.65, skin);
  armGrad.addColorStop(1, "#9d6551");

  c.save();
  c.shadowColor = "rgba(45,28,24,.25)";
  c.shadowBlur = 7;
  c.shadowOffsetY = 4;
  c.beginPath();
  c.moveTo(218, 177);
  c.bezierCurveTo(202, 197, 191, 222, 180, 244);
  c.bezierCurveTo(166, 271, 151, 294, 130, 310);
  c.bezierCurveTo(121, 317, 113, 307, 116, 299);
  c.bezierCurveTo(133, 271, 147, 242, 156, 215);
  c.bezierCurveTo(166, 184, 177, 162, 193, 151);
  c.lineTo(225, 151);
  c.bezierCurveTo(235, 162, 232, 174, 218, 177);
  c.fillStyle = armGrad;
  c.fill();

  c.beginPath();
  c.moveTo(274, 169);
  c.bezierCurveTo(260, 191, 253, 215, 250, 238);
  c.bezierCurveTo(246, 269, 256, 295, 274, 320);
  c.bezierCurveTo(281, 330, 288, 325, 284, 314);
  c.bezierCurveTo(267, 287, 266, 258, 266, 231);
  c.bezierCurveTo(266, 201, 277, 179, 291, 166);
  c.lineTo(316, 166);
  c.bezierCurveTo(326, 174, 311, 185, 294, 179);
  c.fillStyle = armGrad;
  c.fill();
  c.restore();

  // hands
  ellipse(116, 302, 10, 15, skinDark, -.35);
  for (let i = 0; i < 4; i++) {
    line(112 + i * 3, 300, 106 + i * 5, 291 + (i % 2) * 3, skin, 3);
  }
  ellipse(281, 316, 10, 15, skinDark, .32);
  for (let i = 0; i < 4; i++) {
    line(278 + i * 3, 314, 284 + i * 4, 306, skin, 3);
  }

  // torso
  c.save();
  c.shadowColor = "rgba(26,24,22,.32)";
  c.shadowBlur = 9;
  c.shadowOffsetY = 5;
  c.beginPath();
  c.moveTo(207, 151);
  c.bezierCurveTo(190, 177, 186, 224, 190, 265);
  c.bezierCurveTo(202, 278, 310, 278, 322, 263);
  c.bezierCurveTo(326, 222, 322, 177, 304, 151);
  c.bezierCurveTo(280, 140, 229, 140, 207, 151);
  c.closePath();
  const torsoGrad = c.createLinearGradient(210, 145, 300, 265);
  torsoGrad.addColorStop(0, shirtLight);
  torsoGrad.addColorStop(.5, shirt);
  torsoGrad.addColorStop(1, "#303336");
  c.fillStyle = torsoGrad;
  c.fill();
  c.restore();

  // shirt contour
  c.beginPath();
  c.moveTo(210, 155); c.bezierCurveTo(231, 170, 281, 171, 305, 153);
  c.strokeStyle = "rgba(20,22,24,.55)";
  c.lineWidth = 2;
  c.stroke();
  c.beginPath();
  c.moveTo(230, 153); c.bezierCurveTo(236, 195, 237, 238, 239, 267);
  c.strokeStyle = "rgba(255,255,255,.09)";
  c.lineWidth = 2;
  c.stroke();

  // neck
  path([[225,132],[225,151],[239,164],[254,158],[254,132]], "#b97c62");
  ellipse(239, 143, 11, 15, skinDark);

  // head and chin, looking upward
  c.save();
  c.shadowColor = "rgba(35,23,19,.25)";
  c.shadowBlur = 5;
  ellipse(240, 111, 25, 29, skinLight, -.12, "#754c3e", 1);
  c.restore();

  // hair
  c.beginPath();
  c.moveTo(216, 111);
  c.bezierCurveTo(214, 86, 230, 74, 250, 81);
  c.bezierCurveTo(269, 88, 273, 103, 266, 116);
  c.lineTo(259, 105);
  c.bezierCurveTo(248, 96, 231, 94, 222, 108);
  c.closePath();
  c.fillStyle = "#302b29"; c.fill();

  // ear
  ellipse(263, 113, 5, 8, "#a86d58", -.2);
  ellipse(219, 114, 5, 8, "#a86d58", -.2);

  // upward gaze and brows
  line(225, 106, 235, 103, "rgba(66,43,35,.7)", 2);
  line(247, 103, 257, 106, "rgba(66,43,35,.7)", 2);
  ellipse(233, 109, 2.2, 2, "#352a27");
  ellipse(250, 111, 2.2, 2, "#352a27");
  line(234, 122, 246, 124, "rgba(101,57,46,.7)", 1.3);

  // thighs, left leg bent more acutely
  c.save();
  c.shadowColor = "rgba(28,21,18,.3)";
  c.shadowBlur = 5;
  c.shadowOffsetY = 3;
  c.beginPath();
  c.moveTo(218, 253);
  c.bezierCurveTo(204, 266, 189, 281, 171, 300);
  c.bezierCurveTo(151, 323, 134, 346, 119, 359);
  c.lineTo(177, 356);
  c.bezierCurveTo(188, 325, 202, 292, 228, 273);
  c.closePath();
  const leftSkin = c.createLinearGradient(170, 260, 202, 355);
  leftSkin.addColorStop(0, "#d19676");
  leftSkin.addColorStop(.65, skin);
  leftSkin.addColorStop(1, "#9b624e");
  c.fillStyle = leftSkin; c.fill();

  c.beginPath();
  c.moveTo(298, 253);
  c.bezierCurveTo(310, 269, 329, 284, 348, 299);
  c.bezierCurveTo(365, 314, 377, 326, 393, 334);
  c.lineTo(359, 341);
  c.bezierCurveTo(337, 321, 323, 300, 300, 278);
  c.closePath();
  const rightSkin = c.createLinearGradient(306, 260, 373, 340);
  rightSkin.addColorStop(0, "#d59a78");
  rightSkin.addColorStop(.7, skinLight);
  rightSkin.addColorStop(1, "#a3684e");
  c.fillStyle = rightSkin; c.fill();
  c.restore();

  // left knee
  joint(166, 334, 11);
  // left ankle and foot
  c.save();
  c.translate(120, 358);
  c.rotate(-.08);
  ellipse(0, 0, 27, 12, skinLight, -.05, "#754b3c", 1);
  for (let i = 0; i < 3; i++) {
    line(-20, i * 2, 14, i * 2, "rgba(107,67,52,.28)", 1);
  }
  c.restore();

  // right ankle and foot
  c.save();
  c.translate(393, 335);
  c.rotate(-.36);
  ellipse(0, 0, 27, 11, skin, -.05, "#754b3c", 1);
  for (let i = 0; i < 3; i++) {
    line(-20, i * 2, 15, i * 2, "rgba(107,67,52,.28)", 1);
  }
  c.restore();

  // subtle clothing crease
  c.beginPath();
  c.moveTo(238, 266); c.bezierCurveTo(244, 274, 266, 276, 281, 268);
  c.strokeStyle = "rgba(20,20,21,.5)";
  c.lineWidth = 2;
  c.stroke();

  // soft vignette
  const vignette = c.createRadialGradient(256, 245, 180, 256, 245, 370);
  vignette.addColorStop(.7, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(25,20,17,.22)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);
}