async function render(stage) {
  const size = 512;
  const scale = 2;
  const canvas = document.createElement("canvas");
  canvas.width = size * scale;
  canvas.height = size * scale;
  canvas.style.width = "100%";
  canvas.style.height = "100%";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);
  ctx.imageSmoothingEnabled = true;

  let seed = 93847;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const r = (a, b) => a + rand() * (b - a);

  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#b8d4db");
  sky.addColorStop(0.42, "#d8e5dc");
  sky.addColorStop(1, "#eee3c9");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, size, size);

  ctx.save();
  ctx.globalAlpha = 0.25;
  for (let i = 0; i < 15; i++) {
    const x = r(-60, 560), y = r(25, 190), w = r(35, 110);
    const g = ctx.createRadialGradient(x, y, 0, x, y, w);
    g.addColorStop(0, "rgba(255,255,245,.8)");
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, w, r(10, 24), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const distant = ctx.createLinearGradient(0, 180, 0, 350);
  distant.addColorStop(0, "#6e9b78");
  distant.addColorStop(1, "#537b59");
  ctx.fillStyle = distant;
  ctx.beginPath();
  ctx.moveTo(0, 264);
  for (let x = 0; x <= 512; x += 12) {
    ctx.lineTo(x, 240 + Math.sin(x * .044) * 9 + Math.sin(x * .11) * 5);
  }
  ctx.lineTo(512, 365);
  ctx.lineTo(0, 365);
  ctx.fill();

  ctx.fillStyle = "#476f4b";
  ctx.beginPath();
  ctx.moveTo(0, 294);
  for (let x = 0; x <= 512; x += 8) {
    ctx.lineTo(x, 277 + Math.sin(x * .073) * 10 + Math.sin(x * .19) * 6);
  }
  ctx.lineTo(512, 370);
  ctx.lineTo(0, 370);
  ctx.fill();

  ctx.save();
  ctx.filter = "blur(2.1px)";
  for (let i = 0; i < 230; i++) {
    const x = r(-10, 522), y = r(285, 394);
    const h = r(7, 26), lean = r(-10, 10);
    ctx.strokeStyle = ["#315b42", "#406d47", "#5b8050", "#6b8d53", "#3b6443"][Math.floor(rand() * 5)];
    ctx.lineWidth = r(.5, 1.6);
    ctx.beginPath();
    ctx.moveTo(x, y + 10);
    ctx.quadraticCurveTo(x + lean, y + h * .45, x + lean * 1.4, y - h);
    ctx.stroke();
  }
  ctx.restore();

  const grass = ctx.createLinearGradient(0, 335, 0, 512);
  grass.addColorStop(0, "#63874d");
  grass.addColorStop(.45, "#496e3a");
  grass.addColorStop(1, "#2e502f");
  ctx.fillStyle = grass;
  ctx.fillRect(0, 340, 512, 172);

  ctx.save();
  for (let i = 0; i < 300; i++) {
    const x = r(-10, 522), y = r(350, 520);
    const len = r(4, 18);
    ctx.strokeStyle = ["rgba(151,178,91,.55)", "rgba(73,119,59,.7)", "rgba(103,143,69,.62)", "rgba(38,79,42,.72)"][Math.floor(rand() * 4)];
    ctx.lineWidth = r(.35, 1.25);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + r(-4, 4), y - len * .5, x + r(-8, 8), y - len);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(26,46,27,.42)";
  ctx.beginPath();
  ctx.ellipse(276, 461, 231, 39, -.04, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  function stem(x, y, h, width, color) {
    ctx.strokeStyle = color;
    ctx.lineCap = "round";
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + r(-8, 8), y - h * .36, x + r(-13, 13), y - h * .72, x + r(-5, 7), y - h);
    ctx.stroke();
    ctx.strokeStyle = "rgba(210,225,146,.18)";
    ctx.lineWidth = Math.max(.35, width * .28);
    ctx.beginPath();
    ctx.moveTo(x - width * .25, y - 2);
    ctx.bezierCurveTo(x + 1, y - h * .42, x + 1, y - h * .73, x + 1, y - h);
    ctx.stroke();
  }

  function leaf(x, y, rot, s, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    const g = ctx.createLinearGradient(-s, 0, s, 0);
    g.addColorStop(0, "#2d5c35");
    g.addColorStop(.5, color || "#57834a");
    g.addColorStop(1, "#a0ad65");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(-s, 0);
    ctx.quadraticCurveTo(0, -s * .42, s * 1.25, 0);
    ctx.quadraticCurveTo(0, s * .48, -s, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(221,230,157,.34)";
    ctx.lineWidth = .6;
    ctx.beginPath();
    ctx.moveTo(-s * .92, 0);
    ctx.lineTo(s * 1.02, 0);
    ctx.stroke();
    ctx.restore();
  }

  const plants = [];
  for (let i = 0; i < 42; i++) {
    plants.push({
      x: r(-15, 525),
      base: r(422, 493),
      h: r(37, 110),
      w: r(.7, 1.8),
      col: ["#466f3c", "#577e43", "#345d39", "#668c4b"][Math.floor(rand() * 4)],
      flower: rand() > .35
    });
  }

  for (const p of plants) stem(p.x, p.base, p.h, p.w, p.col);
  for (let i = 0; i < 70; i++) {
    const p = plants[Math.floor(rand() * plants.length)];
    const y = p.base - p.h * r(.22, .9);
    const side = Math.sin(rand() * Math.PI);
    leaf(p.x + side * r(3, 13), y, side * r(2.4, 4.15), r(5, 13), rand() > .5 ? "#5d8c4d" : "#386b3e");
  }

  function flower(x, y, s, color) {
    ctx.save();
    ctx.translate(x, y);
    const petals = 6;
    for (let i = 0; i < petals; i++) {
      const a = i * Math.PI * 2 / petals - .35;
      ctx.save();
      ctx.rotate(a);
      const pg = ctx.createRadialGradient(s * .1, -s * .04, s * .12, 0, -s * .48, s * .8);
      pg.addColorStop(0, "#fff7df");
      pg.addColorStop(.38, color);
      pg.addColorStop(1, "#9a4c38");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.moveTo(0, -s * .08);
      ctx.bezierCurveTo(s * .36, -s * .22, s * .48, -s * .78, 0, -s * .96);
      ctx.bezierCurveTo(-s * .48, -s * .78, -s * .35, -s * .2, 0, -s * .08);
      ctx.fill();
      ctx.strokeStyle = "rgba(111,53,42,.28)";
      ctx.lineWidth = .45;
      ctx.stroke();
      ctx.restore();
    }
    ctx.fillStyle = "#c69a48";
    ctx.beginPath();
    ctx.arc(0, 0, s * .38, 0, Math.PI * 2);
    ctx.fill();
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = i % 3 ? "#77512a" : "#f1c96b";
      ctx.beginPath();
      ctx.arc(r(-.3, .3) * s, r(-.3, .3) * s, r(.45, 1.05) * s, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  const flowers = [
    [84, 363, 12, "#d97a67"], [138, 390, 10, "#e9af63"], [181, 345, 14, "#d95d59"],
    [231, 412, 9, "#ebc466"], [287, 357, 13, "#c95661"], [343, 392, 11, "#e9a65b"],
    [395, 350, 16, "#d66b55"], [447, 382, 11, "#df8b74"], [502, 337, 13, "#e6b45c"],
    [59, 445, 10, "#d66c5a"], [120, 464, 15, "#e7b05a"], [353, 458, 12, "#d76858"],
    [420, 476, 14, "#e7ad5e"], [472, 443, 10, "#d56b61"]
  ];
  for (const f of flowers) {
    const [x, y, s, c] = f;
    const base = y + s * 1.8;
    stem(x, base, y - base * .62, r(.8, 1.45), "#497441");
    for (let k = 0; k < 3; k++) {
      leaf(x + r(-13, 14), base - (y - base * .62) * r(.25, .72), r(-2.2, -1.0), r(5, 11), "#668d4b");
    }
    flower(x, y, s, c);
  }

  function butterfly(x, y, s, angle, palette) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    ctx.save();
    ctx.rotate(-.32);
    const lg = ctx.createRadialGradient(-s * .15, -s * .22, s * .03, -s * .08, -s * .18, s * .58);
    lg.addColorStop(0, palette[2]);
    lg.addColorStop(.52, palette[0]);
    lg.addColorStop(1, palette[1]);
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(-s * .04, 0);
    ctx.bezierCurveTo(-s * .72, -s * .66, -s * 1.03, -s * .19, -s * .53, s * .24);
    ctx.bezierCurveTo(-s * .28, s * .55, -s * .12, s * .28, -s * .03, s * .14);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.rotate(.24);
    ctx.fillStyle = palette[1];
    ctx.beginPath();
    ctx.moveTo(-s * .02, 0);
    ctx.bezierCurveTo(-s * .38, -s * .48, s * .07, -s * .52, s * .17, -s * .08);
    ctx.bezierCurveTo(s * .31, s * .25, s * .26, s * .4, s * .03, s * .24);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = palette[2];
    ctx.beginPath();
    ctx.moveTo(s * .02, 0);
    ctx.bezierCurveTo(s * .42, -s * .55, s * .96, -s * .13, s * .52, s * .2);
    ctx.bezierCurveTo(s * .26, s * .55, s * .09, s * .3, s * .02, s * .14);
    ctx.fill();
    ctx.restore();

    ctx.fillStyle = "#3c3028";
    ctx.beginPath();
    ctx.ellipse(0, s * .23, s * .11, s * .52, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#241d1c";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(-s * .035, s * .04);
    ctx.quadraticCurveTo(-s * .16, -s * .1, -s * .12, -s * .35);
    ctx.moveTo(s * .035, s * .04);
    ctx.quadraticCurveTo(s * .16, -s * .1, s * .12, -s * .35);
    ctx.stroke();

    ctx.fillStyle = "rgba(255,245,205,.5)";
    ctx.beginPath();
    ctx.ellipse(-s * .1, -s * .2, s * .12, s * .21, -.5, 0, Math.PI * 2);
    ctx.ellipse(s * .1, -s * .2, s * .12, s * .21, .5, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  butterfly(105, 135, 13, -.36, ["#e9a334", "#a7502c", "#fff2a3"]);
  butterfly(193, 178, 9, .72, ["#f1df7d", "#c36a35", "#fff7bb"]);
  butterfly(296, 118, 15, -.58, ["#7485cf", "#3e4a92", "#f7e8c7"]);
  butterfly(390, 184, 11, .36, ["#edbd4c", "#9d432e", "#fff2b5"]);
  butterfly(458, 96, 8, -.17, ["#f4d376", "#b94d43", "#ffe6a5"]);
  butterfly(162, 270, 7, 1.2, ["#e8b73d", "#af522d", "#fff3af"]);
  butterfly(330, 273, 8, -.6, ["#f4ca58", "#b74b39", "#fff0ae"]);
  butterfly(424, 292, 6, .44, ["#b55d9a", "#5d3e83", "#f3d5e5"]);

  ctx.save();
  ctx.globalAlpha = .18;
  ctx.fillStyle = "#fff9df";
  for (let i = 0; i < 26; i++) {
    const x = r(20, 492), y = r(70, 400);
    ctx.beginPath();
    ctx.arc(x, y, r(.45, 1.2), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 240, 190, 256, 240, 395);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(18,34,25,.27)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}