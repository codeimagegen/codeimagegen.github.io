async function render(stage) {
  const W = 512, H = 512;
  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 92741;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const lerp = (a, b, t) => a + (b - a) * t;

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke, line = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = line;
      ctx.stroke();
    }
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#92c8e0");
  sky.addColorStop(0.42, "#c9e4d6");
  sky.addColorStop(0.75, "#b5cf86");
  sky.addColorStop(1, "#6c944a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // soft clouds
  ctx.save();
  ctx.globalAlpha = 0.24;
  for (const [x, y, s] of [[58, 67, 1.2], [235, 46, 1], [424, 87, 1.25]]) {
    ellipse(x, y, 34 * s, 13 * s, "#ffffff");
    ellipse(x + 25 * s, y - 8 * s, 26 * s, 15 * s, "#ffffff");
    ellipse(x + 51 * s, y, 35 * s, 13 * s, "#ffffff");
  }
  ctx.restore();

  // distant tree line
  ctx.fillStyle = "#668d5a";
  ctx.beginPath();
  ctx.moveTo(0, 199);
  for (let x = 0; x <= W; x += 9) {
    const h = 16 + rnd() * 25;
    ctx.lineTo(x, 190 - h);
    ctx.lineTo(x + 4, 186 - h - 5);
    ctx.lineTo(x + 9, 190 - h);
  }
  ctx.lineTo(W, 249);
  ctx.lineTo(0, 249);
  ctx.fill();

  // distant hedge
  ctx.fillStyle = "#4e823f";
  ctx.beginPath();
  ctx.moveTo(0, 218);
  ctx.quadraticCurveTo(72, 185, 139, 216);
  ctx.quadraticCurveTo(228, 174, 310, 214);
  ctx.quadraticCurveTo(404, 175, 512, 207);
  ctx.lineTo(512, 270);
  ctx.lineTo(0, 270);
  ctx.fill();

  // sun haze
  const glow = ctx.createRadialGradient(394, 116, 5, 394, 116, 140);
  glow.addColorStop(0, "rgba(255,248,197,.75)");
  glow.addColorStop(1, "rgba(255,248,197,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // lawn
  const lawn = ctx.createLinearGradient(0, 215, 0, 512);
  lawn.addColorStop(0, "#7eaa50");
  lawn.addColorStop(0.45, "#65943f");
  lawn.addColorStop(1, "#376d37");
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 218, W, 294);

  // path winding toward flowers
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(249, 512);
  ctx.bezierCurveTo(239, 449, 304, 432, 284, 386);
  ctx.bezierCurveTo(270, 353, 199, 346, 188, 312);
  ctx.bezierCurveTo(180, 293, 208, 288, 219, 306);
  ctx.bezierCurveTo(247, 356, 226, 396, 278, 440);
  ctx.bezierCurveTo(337, 488, 361, 481, 370, 512);
  ctx.closePath();
  ctx.clip();
  const pathGrad = ctx.createLinearGradient(200, 300, 285, 510);
  pathGrad.addColorStop(0, "#c9b47a");
  pathGrad.addColorStop(1, "#a9915f");
  ctx.fillStyle = pathGrad;
  ctx.fillRect(150, 270, 250, 242);
  ctx.fillStyle = "rgba(89,74,38,.2)";
  for (let i = 0; i < 23; i++) {
    ellipse(200 + rnd() * 170, 320 + rnd() * 180, 2 + rnd() * 5, 1 + rnd() * 3, "rgba(78,63,31,.18)");
  }
  ctx.restore();

  // lawn texture
  ctx.save();
  for (let i = 0; i < 1700; i++) {
    const x = rnd() * W, y = 220 + rnd() * 292;
    const alpha = 0.08 + rnd() * 0.22;
    ctx.strokeStyle = rnd() > .55 ? `rgba(213,227,110,${alpha})` : `rgba(29,91,38,${alpha})`;
    ctx.lineWidth = 0.4 + rnd() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rnd() - .5) * 2, y - 2 - rnd() * 5);
    ctx.stroke();
  }
  ctx.restore();

  // background flower bushes
  function leaf(x, y, angle, size, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(size * .8, -size * .42, size, 0);
    ctx.quadraticCurveTo(size * .58, size * .4, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // leafy stems behind flowers
  for (let i = 0; i < 105; i++) {
    const x = rnd() * W;
    const y = 355 + rnd() * 136;
    ctx.strokeStyle = `rgba(33,100,42,${0.4 + rnd() * .4})`;
    ctx.lineWidth = 1 + rnd() * 1.4;
    ctx.beginPath();
    ctx.moveTo(x, y + 20);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 18, y - 8, x + (rnd() - .5) * 12, y - 28 - rnd() * 16);
    ctx.stroke();
    leaf(x, y - 9 - rnd() * 16, rnd() * Math.PI, 5 + rnd() * 7, rnd() > .5 ? "#477f38" : "#5b9341");
    leaf(x + 10, y - 4, rnd() * Math.PI, 4 + rnd() * 6, "#3d7838");
  }

  // flowers
  function flower(x, y, r, petal, center) {
    ctx.save();
    ctx.shadowColor = "rgba(40,58,22,.22)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    for (let i = 0; i < 8; i++) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(i * Math.PI / 4);
      ctx.fillStyle = petal;
      ctx.beginPath();
      ctx.ellipse(0, -r * .67, r * .42, r * .73, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.shadowColor = "transparent";
    ellipse(x, y, r * .42, r * .42, center);
    ellipse(x - r * .12, y - r * .14, r * .13, r * .1, "rgba(255,243,142,.55)");
    ctx.restore();
  }

  flower(66, 345, 18, "#f2b7c9", "#8a5630");
  flower(447, 339, 20, "#e9c7f0", "#9c6932");
  flower(102, 421, 15, "#fff0a8", "#b67829");
  flower(391, 430, 17, "#f6b4bd", "#9b602b");
  flower(470, 447, 13, "#dca7e2", "#8b542e");
  flower(26, 466, 12, "#f9cf9b", "#a46231");
  flower(424, 473, 12, "#f2bd70", "#875026");

  // prominent roses / blossoms
  flower(137, 314, 15, "#f2838e", "#a75731");
  flower(349, 284, 18, "#e9a7bd", "#a2562f");
  flower(421, 306, 14, "#ffe3a5", "#a66832");
  flower(245, 330, 14, "#fff2cf", "#a4652d");

  // foreground dark foliage
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const x = rnd() * W;
    const y = 470 + rnd() * 48;
    leaf(x, y, -1.2 + rnd() * 2.4, 11 + rnd() * 13, rnd() > .5 ? "#285f32" : "#39783a");
  }
  ctx.restore();

  // Butterfly function
  function butterfly(x, y, s, color, angle, flap, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(71,43,28,.65)";
    ctx.lineWidth = Math.max(.65, s * .075);
    ctx.beginPath();
    ctx.moveTo(-s * .08, 0);
    ctx.lineTo(s * .08, 0);
    ctx.stroke();

    ctx.shadowColor = "rgba(28,40,37,.25)";
    ctx.shadowBlur = 2 * s;
    ctx.shadowOffsetY = 1 * s;

    function wing(side, top) {
      ctx.beginPath();
      if (top) {
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(side * s * .35, -s * .42, side * s * .75, -s * .48, side * s * .72, -s * .17);
        ctx.bezierCurveTo(side * s * .62, s * .03, side * s * .18, s * .11, 0, 0);
      } else {
        ctx.moveTo(0, 0);
        ctx.bezierCurveTo(side * s * .28, s * .07, side * s * .68, s * .13, side * s * .72, s * .39);
        ctx.bezierCurveTo(side * s * .64, s * .68, side * s * .2, s * .67, 0, s * .2);
      }
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "rgba(89,48,53,.55)";
      ctx.lineWidth = .65 * s;
      ctx.stroke();
    }

    if (flap) {
      wing(1, 0);
      wing(-1, 0);
    } else {
      wing(1, -1);
      wing(-1, 1);
    }
    ellipse(0, 0, s * .13, s * .24, "#6a4430");
    ellipse(s * .035, -s * .15, s * .045, s * .22, "#5c3c2c");
    ellipse(-s * .035, -s * .15, s * .045, s * .22, "#5c3c2c");
    ctx.restore();
  }

  // fluttering butterflies
  butterfly(82, 184, 18, "#ef8b50", .25, 1, .96);
  butterfly(183, 145, 12, "#f4d04e", -.3, 0, .85);
  butterfly(281, 174, 15, "#e36f91", .45, 1, .93);
  butterfly(360, 121, 11, "#f4c751", -.42, 0, .86);
  butterfly(444, 186, 18, "#e87888", .3, 1, .94);
  butterfly(326, 225, 9, "#e69a3d", -.22, 0, .77);
  butterfly(154, 238, 10, "#9f91ca", .35, 1, .82);
  butterfly(219, 78, 9, "#ef9b62", -.2, 0, .83);
  butterfly(477, 272, 8, "#f0cb4e", .45, 1, .8);
  butterfly(116, 279, 7, "#cf75bb", -.35, 0, .76);

  // tiny pollen motes
  ctx.save();
  for (let i = 0; i < 95; i++) {
    const x = rnd() * W, y = 110 + rnd() * 300;
    ctx.globalAlpha = .2 + rnd() * .45;
    ctx.fillStyle = "#fff6bb";
    ctx.beginPath();
    ctx.arc(x, y, .5 + rnd() * 1.2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // warm cinematic vignette
  const vignette = ctx.createRadialGradient(256, 248, 175, 256, 256, 405);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(22,39,18,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // subtle grain
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 10000; i++) {
    const v = rnd() > .5 ? 255 : 20;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rnd() * W, rnd() * H, .45, .45);
  }
  ctx.restore();
}