async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9bc8d2";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 83721;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = a => a[Math.floor(rand() * a.length)];

  function ellipse(x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function bezierPath(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 3) {
      ctx.bezierCurveTo(
        points[i][0], points[i][1],
        points[i + 1][0], points[i + 1][1],
        points[i + 2][0], points[i + 2][1]
      );
    }
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function leaf(x, y, s, angle, color, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * .35, -s * .55, s, -s * .52, s * 1.15, -.03 * s);
    ctx.bezierCurveTo(s * .7, s * .42, s * .2, s * .42, 0, 0);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(35,92,47,.4)";
    ctx.lineWidth = .55;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * .9, -.05 * s);
    ctx.strokeStyle = "rgba(220,244,181,.35)";
    ctx.stroke();
    ctx.restore();
  }

  function grass(x, y, h, bend, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * .3, y - h * .55, x + bend, y - h);
    ctx.stroke();
    ctx.restore();
  }

  function flower(x, y, s, color, center = "#e5a32d", lean = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(lean);

    ctx.strokeStyle = "#3d8143";
    ctx.lineWidth = 2.2 * s;
    ctx.beginPath();
    ctx.moveTo(0, 3 * s);
    ctx.quadraticCurveTo(-2 * s, 25 * s, 3 * s, 54 * s);
    ctx.stroke();

    leaf(1 * s, 29 * s, 15 * s, -2.75, "#4c984b", .92);
    leaf(2 * s, 42 * s, 13 * s, -.15, "#5c9f4b", .9);

    for (let i = 0; i < 7; i++) {
      const a = i * Math.PI * 2 / 7 + rand() * .12;
      ellipse(Math.cos(a) * 10 * s, Math.sin(a) * 8 * s, 8 * s, 14 * s, color, a + Math.PI / 2, .96);
    }
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 2 / 5 + .3;
      ellipse(Math.cos(a) * 4 * s, Math.sin(a) * 4 * s, 5 * s, 8 * s, color, a + Math.PI / 2, .9);
    }
    ellipse(0, 0, 7 * s, 7 * s, center);
    ellipse(-2 * s, -2 * s, 2 * s, 2 * s, "rgba(255,241,175,.8)");
    ctx.restore();
  }

  function lavender(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#4b8248";
    ctx.lineWidth = 1.7 * s;
    ctx.beginPath();
    ctx.moveTo(0, 68 * s);
    ctx.quadraticCurveTo(-2 * s, 28 * s, 0, -3 * s);
    ctx.stroke();
    leaf(0, 39 * s, 13 * s, -2.7, "#5b9b56");
    leaf(0, 47 * s, 12 * s, -.2, "#4c8a4c");
    for (let i = 0; i < 13; i++) {
      const yy = -4 * s - i * 3.2 * s;
      const side = i % 2 ? -1 : 1;
      ellipse(side * (4 + rand() * 2) * s, yy, 4.8 * s, 7 * s, i % 3 ? "#9c6fc0" : "#b28ac9", side * .3, .92);
    }
    ctx.restore();
  }

  function butterfly(x, y, s, angle, colors, phase = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(1, Math.cos(phase) * .72 + .28);

    ctx.globalAlpha = .16;
    ctx.fillStyle = "#233d2c";
    ctx.beginPath();
    ctx.ellipse(0, 6, 18 * s, 5 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    const wing = (flip) => {
      ctx.save();
      ctx.scale(flip, 1);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(-8 * s, -22 * s, -29 * s, -27 * s, -25 * s, -4 * s);
      ctx.bezierCurveTo(-22 * s, 9 * s, -8 * s, 13 * s, 0, 7 * s);
      ctx.fillStyle = colors[0];
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(0, 4 * s);
      ctx.bezierCurveTo(-13 * s, 8 * s, -21 * s, 22 * s, -9 * s, 25 * s);
      ctx.bezierCurveTo(1 * s, 26 * s, 5 * s, 15 * s, 0, 4 * s);
      ctx.fillStyle = colors[1];
      ctx.fill();
      ctx.restore();
    };
    wing(1); wing(-1);

    ctx.strokeStyle = "rgba(72,47,38,.9)";
    ctx.lineWidth = 2 * s;
    ctx.beginPath();
    ctx.moveTo(0, -7 * s);
    ctx.lineTo(0, 18 * s);
    ctx.stroke();

    ctx.fillStyle = "#383331";
    ctx.beginPath();
    ctx.ellipse(0, -6 * s, 3.2 * s, 7 * s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(35,35,35,.7)";
    ctx.lineWidth = .7 * s;
    ctx.beginPath();
    ctx.moveTo(-1 * s, -11 * s);
    ctx.quadraticCurveTo(-9 * s, -17 * s, -11 * s, -22 * s);
    ctx.moveTo(1 * s, -11 * s);
    ctx.quadraticCurveTo(9 * s, -17 * s, 11 * s, -22 * s);
    ctx.stroke();
    ctx.restore();
  }

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, "#83b8d1");
  sky.addColorStop(.62, "#b9d6d3");
  sky.addColorStop(1, "#d9dfc1");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 512);

  // distant hazy trees
  for (let i = 0; i < 25; i++) {
    const x = i * 25 + rand() * 18 - 10;
    const y = 170 + rand() * 30;
    const r = 25 + rand() * 34;
    ellipse(x, y, r, r * .65, pick(["#719d70", "#7da76e", "#8eaa79", "#638b69"]), 0, .68);
  }
  ctx.fillStyle = "rgba(54,95,61,.3)";
  ctx.fillRect(0, 205, W, 52);

  // fence
  ctx.fillStyle = "#987b56";
  ctx.fillRect(0, 220, W, 7);
  for (let x = -12; x < W + 20; x += 54) {
    ctx.fillStyle = "#9e815c";
    ctx.beginPath();
    ctx.moveTo(x, 185);
    ctx.lineTo(x + 15, 185);
    ctx.lineTo(x + 15, 273);
    ctx.lineTo(x + 4, 282);
    ctx.lineTo(x, 273);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(61,52,37,.22)";
    ctx.fillRect(x + 3, 189, 3, 85);
  }

  // garden ground
  const ground = ctx.createLinearGradient(0, 245, 0, 512);
  ground.addColorStop(0, "#769957");
  ground.addColorStop(.5, "#507e42");
  ground.addColorStop(1, "#315f38");
  ctx.fillStyle = ground;
  ctx.beginPath();
  ctx.moveTo(0, 239);
  ctx.bezierCurveTo(110, 227, 206, 250, 302, 239);
  ctx.bezierCurveTo(392, 229, 460, 244, 512, 235);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // winding path
  ctx.beginPath();
  ctx.moveTo(235, 254);
  ctx.bezierCurveTo(257, 290, 199, 347, 218, 390);
  ctx.bezierCurveTo(238, 437, 340, 440, 369, 512);
  ctx.lineTo(270, 512);
  ctx.bezierCurveTo(226, 452, 180, 425, 173, 382);
  ctx.bezierCurveTo(164, 331, 230, 293, 207, 253);
  ctx.closePath();
  ctx.fillStyle = "#a98c64";
  ctx.fill();
  ctx.strokeStyle = "rgba(224,190,137,.55)";
  ctx.lineWidth = 2;
  ctx.stroke();

  for (let i = 0; i < 145; i++) {
    const x = 180 + rand() * 190;
    const y = 270 + rand() * 235;
    const width = 1 + rand() * 5;
    ctx.strokeStyle = `rgba(226,190,133,${.08 + rand() * .13})`;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 22, y - rand() * 8);
    ctx.stroke();
  }

  // grasses
  for (let i = 0; i < 180; i++) {
    const x = rand() * W;
    const y = 278 + rand() * 235;
    grass(x, y, 8 + rand() * 26, (rand() - .5) * 18, pick(["#42743e", "#56894a", "#6c994f", "#36693d"]), .45 + rand() * .4);
  }

  // back flowers
  for (let i = 0; i < 22; i++) {
    const x = rand() * 470 + 20;
    const y = 267 + rand() * 75;
    if (x > 180 && x < 270) continue;
    flower(x, y, .55 + rand() * .35, pick(["#e7a2a0", "#f0c85e", "#d98ba9", "#f4eee0"]), "#e4a42e", (rand() - .5) * .3);
  }
  for (let i = 0; i < 19; i++) {
    const x = rand() * 460 + 25;
    const y = 295 + rand() * 90;
    if (x > 185 && x < 260) continue;
    lavender(x, y, .55 + rand() * .35);
  }

  // foreground flower beds
  for (let i = 0; i < 16; i++) {
    const x = rand() < .5 ? rand() * 150 + 8 : 350 + rand() * 150;
    const y = 380 + rand() * 110;
    flower(x, y, .9 + rand() * .75, pick(["#d86776", "#ed9b45", "#f3d276", "#d795c1", "#fff1cf"]), pick(["#c88b27", "#e2a62e", "#9b673c"]), (rand() - .5) * .2);
  }

  // foreground leafy plants
  for (let i = 0; i < 60; i++) {
    const side = rand() < .5 ? 1 : -1;
    const x = side === 1 ? rand() * 150 : 512 - rand() * 150;
    const y = 430 + rand() * 90;
    leaf(x, y, 12 + rand() * 16, rand() * Math.PI * 2, pick(["#2c683d", "#3e8045", "#5c9148", "#719b4e"]), .9);
  }

  // butterflies
  butterfly(116, 203, .72, -.28, ["#f5b84e", "#e47c52"], .8);
  butterfly(330, 164, .85, .25, ["#e98b68", "#d86b8c"], 1.2);
  butterfly(408, 273, .58, -.45, ["#f1df78", "#e3a648"], .4);
  butterfly(273, 333, .55, .2, ["#fff4c3", "#d989a4"], 1.8);
  butterfly(174, 365, .42, -.1, ["#a98bd4", "#6c77c0"], .7);

  // soft pollen motes
  for (let i = 0; i < 32; i++) {
    const x = rand() * W, y = 220 + rand() * 240;
    ellipse(x, y, .7 + rand() * 1.5, .7 + rand() * 1.5, "#fff3b0", 0, .15 + rand() * .25);
  }

  // subtle vignette
  const vignette = ctx.createRadialGradient(256, 255, 160, 256, 255, 360);
  vignette.addColorStop(0, "rgba(255,255,220,0)");
  vignette.addColorStop(1, "rgba(20,48,32,.22)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}