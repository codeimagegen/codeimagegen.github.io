async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.position = "relative";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 238471;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * rand();

  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, alpha = 1, rot = 0) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#9edbf0");
  sky.addColorStop(0.43, "#c5e9d8");
  sky.addColorStop(1, "#e9ddb0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  const sunGlow = ctx.createRadialGradient(390, 63, 8, 390, 63, 170);
  sunGlow.addColorStop(0, "rgba(255,248,194,.82)");
  sunGlow.addColorStop(.25, "rgba(255,244,179,.37)");
  sunGlow.addColorStop(1, "rgba(255,240,169,0)");
  ctx.fillStyle = sunGlow;
  ctx.fillRect(200, 0, 312, 240);

  for (let i = 0; i < 120; i++) {
    const x = range(-20, 532);
    const y = range(120, 320);
    const r = range(6, 25);
    ellipse(x, y, r * 1.7, r, ["#77a84e", "#80b457", "#9ac163", "#5d994c"][i % 4], range(.15, .38), range(-.5, .5));
  }

  ctx.fillStyle = "rgba(49,106,48,.34)";
  ctx.beginPath();
  ctx.moveTo(0, 225);
  for (let x = 0; x <= 512; x += 18) {
    ctx.lineTo(x, 220 + Math.sin(x * .045) * 12 + rand() * 16);
  }
  ctx.lineTo(512, 375);
  ctx.lineTo(0, 375);
  ctx.closePath();
  ctx.fill();

  const meadow = ctx.createLinearGradient(0, 245, 0, 512);
  meadow.addColorStop(0, "#79a946");
  meadow.addColorStop(.45, "#5b983c");
  meadow.addColorStop(1, "#276336");
  ctx.fillStyle = meadow;
  ctx.fillRect(0, 255, W, 257);

  for (let i = 0; i < 450; i++) {
    const x = rand() * W;
    const y = range(255, 512);
    const len = range(6, 27) * ((y - 220) / 292);
    const lean = range(-7, 7);
    line(x, y, x + lean, y - len, i % 3 ? "rgba(36,102,44,.60)" : "rgba(158,191,74,.55)", range(.4, 1.35));
  }

  function stem(x, y, h, curve, color = "#316d38", width = 2) {
    ctx.save();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + curve, y - h * .25, x - curve, y - h * .66, x + curve * .35, y - h);
    ctx.stroke();
    ctx.restore();
  }

  function leaf(x, y, s, rot, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * .52, -s * .82, s * 1.18, -s * .45, s, 0);
    ctx.bezierCurveTo(s * .7, s * .48, s * .18, s * .48, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  for (let i = 0; i < 55; i++) {
    const x = range(-5, 517);
    const base = range(375, 516);
    const h = range(25, 95);
    stem(x, base, h, range(-22, 22), "#32723a", range(1, 2.4));
    leaf(x + range(-2, 6), base - h * range(.25, .55), range(5, 12), range(-2.6, -.4), "#43833e");
    leaf(x + range(-2, 6), base - h * range(.35, .72), range(5, 12), range(.25, 2.4), "#4c913f");
  }

  function flower(x, y, size, petal, center, petals = 7, rot = 0, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.translate(x, y);
    ctx.rotate(rot);
    for (let i = 0; i < petals; i++) {
      ctx.save();
      ctx.rotate((Math.PI * 2 * i) / petals);
      const g = ctx.createRadialGradient(0, -size * .45, 1, 0, -size * .44, size);
      g.addColorStop(0, "rgba(255,255,255,.78)");
      g.addColorStop(.2, petal);
      g.addColorStop(1, petal);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(0, -size * .12);
      ctx.bezierCurveTo(size * .48, -size * .20, size * .62, -size * .95, 0, -size * 1.08);
      ctx.bezierCurveTo(-size * .62, -size * .95, -size * .48, -size * .20, 0, -size * .12);
      ctx.fill();
      ctx.restore();
    }
    const cg = ctx.createRadialGradient(-size * .12, -size * .14, 1, 0, 0, size * .38);
    cg.addColorStop(0, "#fff2a0");
    cg.addColorStop(.42, center);
    cg.addColorStop(1, "#8b561a");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0, 0, size * .34, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  const backFlowers = [
    [40, 326, 8, "#f3cf3c", "#9e6722"], [75, 302, 7, "#f6d23c", "#8b581d"],
    [122, 345, 8, "#e99a35", "#80501a"], [162, 293, 7, "#f2d563", "#a27022"],
    [211, 330, 9, "#f5dc4e", "#98611e"], [270, 306, 7, "#f8d143", "#8a551b"],
    [312, 342, 8, "#eecc3c", "#7a4b17"], [371, 300, 8, "#ffe156", "#9d6623"],
    [433, 333, 7, "#f0bd3c", "#7d4d19"], [476, 293, 9, "#f4d445", "#89551d"]
  ];
  for (const f of backFlowers) flower(...f, 8, range(-.3, .3), .85);

  const flowerData = [
    [58, 435, 19, "#e94770", "#f5b52c", 8],
    [117, 401, 15, "#ffca31", "#8f5419", 9],
    [177, 465, 25, "#d94d91", "#f3bc28", 9],
    [245, 412, 17, "#f177a4", "#d78622", 7],
    [329, 456, 24, "#ec4f7c", "#f8c83b", 8],
    [404, 404, 17, "#f4d443", "#8b5919", 10],
    [466, 453, 27, "#df3f76", "#f2c02f", 8],
    [23, 489, 23, "#f0af29", "#885019", 9],
    [279, 490, 20, "#f5d940", "#906020", 10],
    [432, 500, 22, "#f381a5", "#d48c22", 7]
  ];
  for (const [x, y, s, p, c, n] of flowerData) {
    stem(x, y + s * .45, range(30, 72), range(-14, 14), "#2c6d35", range(1.4, 2.6));
    flower(x, y, s, p, c, n, range(-.35, .35));
  }

  function butterfly(x, y, scale, wingA, wingB, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.shadowColor = "rgba(42,43,24,.24)";
    ctx.shadowBlur = 7;
    ctx.shadowOffsetY = 4;

    function wing(side, color, inner) {
      ctx.save();
      ctx.scale(side, 1);
      ctx.fillStyle = color;
      ctx.strokeStyle = "rgba(69,47,39,.42)";
      ctx.lineWidth = 1.05 * scale;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(4 * scale, -10 * scale, 7 * scale, -28 * scale, 24 * scale, -30 * scale);
      ctx.bezierCurveTo(39 * scale, -29 * scale, 39 * scale, -8 * scale, 12 * scale, 5 * scale);
      ctx.bezierCurveTo(26 * scale, 7 * scale, 29 * scale, 25 * scale, 12 * scale, 29 * scale);
      ctx.bezierCurveTo(2 * scale, 28 * scale, 1 * scale, 10 * scale, 0, 0);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = inner;
      ctx.globalAlpha = .75;
      ctx.beginPath();
      ctx.ellipse(15 * scale, -13 * scale, 8 * scale, 10 * scale, -.55, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(15 * scale, 14 * scale, 6 * scale, 8 * scale, .5, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    wing(-1, wingA, wingB);
    wing(1, wingA, wingB);

    ctx.shadowColor = "transparent";
    ctx.fillStyle = "#302c24";
    ctx.beginPath();
    ctx.ellipse(0, 3 * scale, 2.6 * scale, 15 * scale, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.strokeStyle = "#332d26";
    ctx.lineWidth = 1.1 * scale;
    ctx.beginPath();
    ctx.moveTo(-1 * scale, -8 * scale);
    ctx.quadraticCurveTo(-7 * scale, -18 * scale, -11 * scale, -17 * scale);
    ctx.moveTo(1 * scale, -8 * scale);
    ctx.quadraticCurveTo(7 * scale, -19 * scale, 11 * scale, -18 * scale);
    ctx.stroke();

    ellipse(-11 * scale, -17 * scale, 1.8 * scale, 1.8 * scale, "#332d26");
    ellipse(11 * scale, -18 * scale, 1.8 * scale, 1.8 * scale, "#332d26");
    ctx.restore();
  }

  butterfly(302, 174, 1.08, "#f28b24", "#f8db47", -.22);
  butterfly(174, 202, .74, "#54a8d7", "#d6f0ec", .26);
  butterfly(430, 159, .63, "#f3ec7b", "#fff7c9", -.35);
  butterfly(87, 240, .53, "#dd6e9d", "#ffd7df", .12);
  butterfly(373, 267, .43, "#8fc457", "#e7ee8e", -.15);

  for (let i = 0; i < 25; i++) {
    const x = range(20, 490), y = range(75, 370);
    ellipse(x, y, range(.4, 1.2), range(.4, 1.2), "#fff7bc", range(.28, .7));
  }

  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 250, 410);
  vignette.addColorStop(.56, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(17,55,27,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}