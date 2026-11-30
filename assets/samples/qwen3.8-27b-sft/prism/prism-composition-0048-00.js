async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#55724a;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function blob(x, y, r, color, a = 0.22) {
    ellipse(x, y, r * 1.25, r * 0.72, color, Math.random() * Math.PI, a);
    ellipse(x + r * .22, y - r * .2, r * .85, r * .58, color, .6, a * .65);
  }

  function petal(x, y, rx, ry, angle, fill) {
    c.save();
    c.translate(x, y);
    c.rotate(angle);
    c.beginPath();
    c.moveTo(0, 0);
    c.bezierCurveTo(-rx * .7, -ry * .95, -rx, -ry * .28, -rx * .66, ry * .48);
    c.bezierCurveTo(-rx * .28, ry * .9, rx * .5, ry * .72, rx * .72, 0);
    c.bezierCurveTo(rx * .75, -ry * .6, rx * .26, -ry * .95, 0, 0);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  // Soft, layered garden background
  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#314b38");
  bg.addColorStop(.42, "#567748");
  bg.addColorStop(1, "#1d3729");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  for (let i = 0; i < 115; i++) {
    const x = Math.random() * W;
    const y = Math.random() * H;
    const r = 10 + Math.random() * 34;
    const colors = ["#78945b", "#9bab67", "#385d3d", "#496e46", "#c0bb6d", "#a6b66b"];
    blob(x, y, r, colors[i % colors.length], .10 + Math.random() * .12);
  }

  // Distant flowers
  [
    [72, 137, 22, "#f1bf35"], [151, 231, 18, "#e9c243"],
    [430, 170, 27, "#d9b63d"], [379, 95, 16, "#f0d267"],
    [460, 304, 20, "#d9d777"], [31, 314, 24, "#dfc25b"]
  ].forEach(([x, y, r, col]) => {
    for (let i = 0; i < 7; i++) petal(x, y, r * .8, r * 1.12, i * Math.PI * 2 / 7, col);
    ellipse(x, y, r * .27, r * .27, "#76551e");
  });

  // Foreground foliage
  c.globalAlpha = .32;
  for (let i = 0; i < 28; i++) {
    const x = Math.random() * W;
    const y = 350 + Math.random() * 170;
    ellipse(x, y, 28 + Math.random() * 35, 8 + Math.random() * 13,
      ["#183d2b", "#315a37", "#507344"][i % 3], Math.random() * 2, .8);
  }
  c.globalAlpha = 1;

  // Flower stem and leaves
  c.lineCap = "round";
  c.strokeStyle = "#315f35";
  c.lineWidth = 11;
  c.beginPath();
  c.moveTo(315, 512);
  c.bezierCurveTo(309, 445, 316, 377, 302, 321);
  c.stroke();
  c.strokeStyle = "#73934b";
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(315, 512);
  c.bezierCurveTo(309, 440, 317, 373, 303, 320);
  c.stroke();

  c.save();
  c.translate(307, 409);
  c.rotate(-.42);
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(-58, -24, -79, -10, -91, 4);
  c.bezierCurveTo(-47, 20, -15, 15, 0, 0);
  c.fillStyle = "#456e3d";
  c.fill();
  c.restore();

  c.save();
  c.translate(307, 451);
  c.rotate(.5);
  c.beginPath();
  c.moveTo(0, 0);
  c.bezierCurveTo(52, -25, 78, -15, 91, 3);
  c.bezierCurveTo(46, 21, 16, 14, 0, 0);
  c.fillStyle = "#3b693a";
  c.fill();
  c.restore();

  // Main flower shadow
  ellipse(302, 323, 106, 26, "#27492c", 0, .25);

  // Flower petals, with warm yellow variation
  const flower = c.createRadialGradient(293, 286, 8, 294, 286, 112);
  flower.addColorStop(0, "#fff08a");
  flower.addColorStop(.42, "#f9d72e");
  flower.addColorStop(1, "#c89713");

  for (let i = 0; i < 20; i++) {
    const a = i * Math.PI * 2 / 20;
    petal(
      294 + Math.cos(a) * 22,
      291 + Math.sin(a) * 22,
      38 + (i % 3) * 4,
      72 + (i % 4) * 7,
      a,
      flower
    );
  }
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI * 2 / 12 + .13;
    petal(294 + Math.cos(a) * 15, 291 + Math.sin(a) * 15, 30, 56, a, "#f6c927");
  }
  ellipse(294, 291, 29, 23, "#936d16", -.1);
  ellipse(294, 287, 19, 15, "#6f551a", -.1);
  for (let i = 0; i < 35; i++) {
    const a = Math.random() * Math.PI * 2, d = Math.random() * 16;
    ellipse(294 + Math.cos(a) * d, 289 + Math.sin(a) * d, 1.5, 1.1, "#e8c63b", a, .8);
  }

  // Butterfly shadow on petals
  ellipse(246, 300, 66, 14, "#26371f", -.15, .27);

  // Butterfly wings
  const leftWing = new Path2D();
  leftWing.moveTo(250, 260);
  leftWing.bezierCurveTo(218, 247, 181, 221, 153, 177);
  leftWing.bezierCurveTo(137, 151, 132, 112, 146, 82);
  leftWing.bezierCurveTo(155, 63, 180, 64, 194, 81);
  leftWing.bezierCurveTo(216, 107, 230, 151, 245, 188);
  leftWing.bezierCurveTo(257, 218, 263, 242, 250, 260);
  leftWing.closePath();

  const rightWing = new Path2D();
  rightWing.moveTo(260, 258);
  rightWing.bezierCurveTo(286, 237, 322, 211, 350, 175);
  rightWing.bezierCurveTo(369, 150, 380, 117, 374, 91);
  rightWing.bezierCurveTo(370, 72, 351, 66, 337, 80);
  rightWing.bezierCurveTo(314, 104, 301, 148, 285, 190);
  rightWing.bezierCurveTo(273, 220, 266, 245, 260, 258);
  rightWing.closePath();

  // lower wings
  const lowerLeft = new Path2D();
  lowerLeft.moveTo(249, 256);
  lowerLeft.bezierCurveTo(220, 252, 187, 263, 163, 282);
  lowerLeft.bezierCurveTo(144, 298, 139, 323, 155, 332);
  lowerLeft.bezierCurveTo(177, 344, 211, 316, 238, 292);
  lowerLeft.bezierCurveTo(249, 282, 257, 269, 249, 256);
  lowerLeft.closePath();

  const lowerRight = new Path2D();
  lowerRight.moveTo(258, 256);
  lowerRight.bezierCurveTo(286, 253, 320, 265, 347, 286);
  lowerRight.bezierCurveTo(368, 303, 370, 324, 354, 334);
  lowerRight.bezierCurveTo(333, 346, 299, 318, 271, 294);
  lowerRight.bezierCurveTo(258, 282, 253, 269, 258, 256);
  lowerRight.closePath();

  c.save();
  c.shadowColor = "rgba(0,0,0,.4)";
  c.shadowBlur = 9;
  c.shadowOffsetY = 6;
  c.fillStyle = "#11171a";
  c.fill(leftWing); c.fill(rightWing); c.fill(lowerLeft); c.fill(lowerRight);
  c.restore();

  // Wing blue iridescence and pale margins
  const wingBlue = c.createLinearGradient(150, 80, 270, 280);
  wingBlue.addColorStop(0, "#b9e5dc");
  wingBlue.addColorStop(.28, "#318d9c");
  wingBlue.addColorStop(.62, "#164f67");
  wingBlue.addColorStop(1, "#101b25");

  c.save();
  c.clip(leftWing);
  c.fillStyle = wingBlue;
  c.fill(leftWing);
  c.restore();
  c.save();
  c.clip(rightWing);
  c.fillStyle = wingBlue;
  c.fill(rightWing);
  c.restore();

  // Cream/white wing patches
  function patch(path, x, y, rx, ry, rot) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = path;
    c.fill();
    c.restore();
  }

  patch("#f1eee0", 164, 99, 18, 30, -.42);
  patch("#e9eadb", 178, 145, 16, 26, -.18);
  patch("#f3f0dc", 207, 188, 13, 24, .25);
  patch("#e9ebdc", 170, 228, 17, 23, .26);
  patch("#f2f0df", 171, 300, 16, 19, -.2);
  patch("#e7e8d9", 355, 101, 17, 28, .38);
  patch("#f2f0df", 338, 147, 16, 25, .18);
  patch("#e9ead9", 309, 191, 13, 23, -.27);
  patch("#eff0df", 340, 231, 17, 22, -.3);
  patch("#e9ebdc", 347, 302, 16, 19, .23);

  // Black wing veins
  c.lineWidth = 2.1;
  c.strokeStyle = "rgba(5,10,13,.9)";
  const veins = [
    [[247,255],[160,91],[150,112]], [[247,253],[180,138],[148,188]],
    [[247,251],[213,190],[205,112]], [[249,255],[174,233],[157,292]],
    [[260,255],[357,91],[371,113]], [[260,253],[336,140],[372,184]],
    [[260,251],[307,188],[325,110]], [[259,256],[340,233],[357,292]]
  ];
  veins.forEach(v => {
    c.beginPath();
    c.moveTo(v[0][0], v[0][1]);
    if (v.length === 2) c.lineTo(v[1][0], v[1][1]);
    else { c.quadraticCurveTo(v[1][0], v[1][1], v[2][0], v[2][1]); }
    c.stroke();
  });

  // Fine scales/highlights
  c.globalAlpha = .32;
  for (let i = 0; i < 120; i++) {
    const x = 145 + Math.random() * 220;
    const y = 83 + Math.random() * 250;
    if (c.isPointInPath(leftWing, x, y) || c.isPointInPath(rightWing, x, y)) {
      ellipse(x, y, 1.2, .65, "#9cd2cf", Math.random() * Math.PI, .5);
    }
  }
  c.globalAlpha = 1;

  // Butterfly body and head
  c.save();
  c.translate(254, 250);
  c.rotate(.1);
  c.fillStyle = "#080b0d";
  c.beginPath();
  c.ellipse(0, 13, 8, 38, 0, 0, Math.PI * 2);
  c.fill();
  c.fillStyle = "#1c2727";
  c.beginPath();
  c.ellipse(-2, 9, 3, 27, 0, 0, Math.PI * 2);
  c.fill();
  c.restore();

  c.fillStyle = "#0a0c0d";
  c.beginPath();
  c.arc(254, 214, 9, 0, Math.PI * 2);
  c.fill();
  ellipse(251, 211, 2.1, 2.1, "#6b9b8c");
  ellipse(257, 211, 2.1, 2.1, "#6b9b8c");

  // Antennae
  c.strokeStyle = "#090c0d";
  c.lineWidth = 1.5;
  c.beginPath();
  c.moveTo(251, 208);
  c.bezierCurveTo(237, 194, 230, 183, 224, 175);
  c.moveTo(257, 208);
  c.bezierCurveTo(271, 194, 279, 184, 284, 175);
  c.stroke();
  ellipse(223, 174, 2.2, 1.5, "#0a0d0d");
  ellipse(285, 174, 2.2, 1.5, "#0a0d0d");

  // Leg grips on flower
  c.strokeStyle = "#151818";
  c.lineWidth = 2;
  [[249,260,236,278],[256,260,267,280],[248,268,232,285]].forEach(p => {
    c.beginPath(); c.moveTo(p[0],p[1]); c.quadraticCurveTo((p[0]+p[2])/2,p[3]+4,p[2],p[3]); c.stroke();
  });

  // subtle photographic vignette
  const vignette = c.createRadialGradient(256, 245, 170, 256, 256, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(4,13,10,.42)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);

  return stage;
}