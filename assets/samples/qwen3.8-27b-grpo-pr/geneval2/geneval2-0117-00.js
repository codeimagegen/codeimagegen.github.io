async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#91cce0";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  function ellipse(x, y, rx, ry, fill, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#5db9dd");
  sky.addColorStop(0.55, "#a8dff0");
  sky.addColorStop(1, "#f5d99a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  ctx.globalAlpha = 0.35;
  for (let i = 0; i < 18; i++) {
    ellipse(rnd(-20, 530), rnd(35, 210), rnd(25, 70), rnd(5, 14), "#fff", rnd(-.15, .15));
  }
  ctx.globalAlpha = 1;

  // Distant savanna
  const horizon = ctx.createLinearGradient(0, 280, 0, 420);
  horizon.addColorStop(0, "#d8bd67");
  horizon.addColorStop(1, "#a87b38");
  ctx.fillStyle = horizon;
  ctx.fillRect(0, 285, W, 180);

  // Acacia silhouettes
  function acacia(x, y, s) {
    ctx.strokeStyle = "#5b542c";
    ctx.lineWidth = 3 * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3 * s, y - 35 * s, x + 5 * s, y - 65 * s);
    ctx.stroke();
    ctx.fillStyle = "#566034";
    ellipse(x + 5 * s, y - 70 * s, 32 * s, 10 * s, "#566034", -.08);
    ellipse(x - 15 * s, y - 65 * s, 24 * s, 9 * s, "#626b38", -.2);
    ellipse(x + 25 * s, y - 64 * s, 25 * s, 9 * s, "#4f5d31", .15);
  }
  acacia(55, 330, .65);
  acacia(445, 325, .55);
  acacia(390, 315, .35);

  // Grass
  ctx.strokeStyle = "#765d2d";
  ctx.lineWidth = 1;
  for (let i = 0; i < 220; i++) {
    const x = rnd(0, W), y = rnd(350, 510);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rnd(-5, 5), y - rnd(5, 20), x + rnd(-8, 8), y - rnd(10, 28));
    ctx.stroke();
  }

  // Dog shadow
  const shadow = ctx.createRadialGradient(270, 438, 5, 270, 438, 95);
  shadow.addColorStop(0, "rgba(45,28,12,.45)");
  shadow.addColorStop(1, "rgba(45,28,12,0)");
  ctx.fillStyle = shadow;
  ctx.fillRect(150, 400, 240, 70);

  // Sparkles behind dog
  function sparkle(x, y, r, color = "#fff9b0") {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = color;
    ctx.shadowBlur = 12;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.quadraticCurveTo(r * .25, -r * .25, r, 0);
    ctx.quadraticCurveTo(r * .25, r * .25, 0, r);
    ctx.quadraticCurveTo(-r * .25, r * .25, -r, 0);
    ctx.quadraticCurveTo(-r * .25, -r * .25, 0, -r);
    ctx.fill();
    ctx.restore();
  }
  for (let i = 0; i < 38; i++) sparkle(rnd(175, 370), rnd(325, 445), rnd(2, 6), i % 3 ? "#fff7a8" : "#c8f5ff");

  // Dog body
  const dogFur = ctx.createLinearGradient(220, 350, 330, 440);
  dogFur.addColorStop(0, "#f4d28a");
  dogFur.addColorStop(.5, "#c98743");
  dogFur.addColorStop(1, "#8b4e27");
  ellipse(270, 405, 58, 34, dogFur, -.08);

  // Dog tail
  ctx.strokeStyle = "#9b5a2d";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(318, 397);
  ctx.quadraticCurveTo(355, 370, 347, 345);
  ctx.quadraticCurveTo(342, 332, 354, 329);
  ctx.stroke();
  ctx.strokeStyle = "#e5b66a";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(319, 396);
  ctx.quadraticCurveTo(350, 370, 345, 348);
  ctx.stroke();

  // Dog legs
  ellipse(237, 431, 12, 29, "#a8602f", .18);
  ellipse(299, 431, 12, 29, "#9b5529", -.12);
  ellipse(232, 457, 16, 6, "#6e3c23");
  ellipse(303, 457, 16, 6, "#6e3c23");

  // Dog head and ears
  ellipse(238, 374, 31, 28, "#d99a52", -.15);
  path([[220,357],[211,337],[230,347],[239,360]], "#754020");
  path([[252,354],[263,335],[267,359],[258,370]], "#754020");
  ellipse(228, 376, 8, 6, "#3a2419");
  ellipse(250, 373, 3, 4, "#1d1510");
  ellipse(251, 372, 1, 1.5, "#fff");
  ctx.strokeStyle = "#5b301e";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(240, 383, 8, .1, 1.2);
  ctx.stroke();

  // Lion shadow in air
  ctx.fillStyle = "rgba(40,30,15,.18)";
  ellipse(267, 390, 115, 13, "rgba(40,30,15,.18)", -.08);

  // Lion rear legs stretched back
  const lionGold = ctx.createLinearGradient(100, 210, 340, 350);
  lionGold.addColorStop(0, "#e9b85c");
  lionGold.addColorStop(.5, "#c98532");
  lionGold.addColorStop(1, "#8e4e22");

  path([[174,292],[145,315],[105,337],[72,337],[66,329],[101,323],[137,286]], lionGold, "#75401e", 2);
  path([[190,306],[157,344],[122,365],[88,369],[82,361],[119,347],[151,300]], lionGold, "#75401e", 2);
  ellipse(72, 334, 15, 7, "#5e351e", -.15);
  ellipse(88, 366, 16, 7, "#5e351e", -.1);

  // Lion body
  path([
    [151,263],
    [175,231, 232,218, 285,239],
    [326,254, 344,280, 327,303],
    [306,326, 246,326, 194,310],
    [160,299, 143,281, 151,263]
  ], lionGold, "#75401e", 2);

  // Belly highlight
  path([[190,294],[230,307,282,310,315,294],[298,318,238,326,194,309]], "#e8b75e");

  // Front legs reaching forward
  path([[292,282],[326,300],[365,326],[397,330],[402,339],[390,345],[359,339],[321,319],[278,302]], lionGold, "#75401e", 2);
  path([[302,294],[337,320],[375,348],[405,351],[408,360],[396,366],[365,360],[326,337],[287,313]], lionGold, "#75401e", 2);
  ellipse(400, 340, 15, 7, "#5e351e", .1);
  ellipse(401, 361, 15, 7, "#5e351e", .1);

  // Mane
  const mane = ctx.createRadialGradient(143, 245, 15, 143, 245, 68);
  mane.addColorStop(0, "#6b351b");
  mane.addColorStop(.55, "#8f481e");
  mane.addColorStop(1, "#4e2818");
  ellipse(145, 249, 62, 60, mane, -.1);

  // Mane tufts
  for (let i = 0; i < 22; i++) {
    const a = (i / 22) * Math.PI * 2;
    const x = 145 + Math.cos(a) * 53;
    const y = 249 + Math.sin(a) * 52;
    ellipse(x, y, 14, 8, i % 2 ? "#743719" : "#9b5020", a);
  }

  // Lion face
  ellipse(145, 249, 34, 32, "#d99a43", -.1);
  path([[122,228],[126,207],[143,224]], "#b8732e", "#70401e", 1.5);
  path([[157,220],[171,205],[173,232]], "#b8732e", "#70401e", 1.5);
  ellipse(134, 244, 5, 4, "#2b1b12");
  ellipse(157, 240, 5, 4, "#2b1b12");
  ellipse(135, 243, 1.5, 1.5, "#fff");
  ellipse(158, 239, 1.5, 1.5, "#fff");
  ellipse(147, 258, 8, 6, "#3a2017");
  ctx.strokeStyle = "#4a2418";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(147, 264);
  ctx.quadraticCurveTo(140, 273, 132, 268);
  ctx.moveTo(147, 264);
  ctx.quadraticCurveTo(155, 273, 164, 265);
  ctx.stroke();

  // Whiskers
  ctx.strokeStyle = "rgba(255,240,200,.8)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(140, 260 + i * 3);
    ctx.lineTo(108, 255 + i * 7);
    ctx.moveTo(157, 257 + i * 3);
    ctx.lineTo(187, 250 + i * 7);
    ctx.stroke();
  }

  // Fur highlights
  ctx.strokeStyle = "rgba(255,220,130,.45)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 25; i++) {
    const x = rnd(180, 300), y = rnd(245, 300);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(8, 18), y + rnd(-3, 4));
    ctx.stroke();
  }

  // Foreground sparkles
  for (let i = 0; i < 14; i++) sparkle(rnd(190, 350), rnd(310, 420), rnd(3, 8), "#ffffff");

  // Warm vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(45,22,8,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}