async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;width:512px;height:512px;background:#11100f;";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function path(points, close = false) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    if (close) ctx.closePath();
  }

  // Background
  const bg = ctx.createRadialGradient(265, 190, 15, 267, 270, 430);
  bg.addColorStop(0, "#39302a");
  bg.addColorStop(.34, "#201d1a");
  bg.addColorStop(1, "#0b0b0b");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Subtle old wall texture
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const a = Math.random() * .055;
    ctx.fillStyle = Math.random() > .5 ? `rgba(255,198,130,${a})` : `rgba(0,0,0,${a})`;
    ctx.fillRect(x, y, rnd(.3, 1.5), rnd(.3, 1.5));
  }

  // table / lower shadow
  const table = ctx.createLinearGradient(0, 395, 0, 512);
  table.addColorStop(0, "rgba(22,15,12,.08)");
  table.addColorStop(.15, "rgba(9,7,6,.5)");
  table.addColorStop(1, "#080706");
  ctx.fillStyle = table;
  ctx.fillRect(0, 386, W, 126);

  function trumpetStroke(width, color, blur = 0) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.filter = blur ? `blur(${blur}px)` : "none";
    ctx.stroke();
    ctx.restore();
  }

  // Glass trumpet diffuse glow behind candle
  ctx.save();
  ctx.filter = "blur(16px)";
  path([
    [54, 254],
    [101, 237],
    [156, 235],
    [196, 259],
    [220, 302],
    [255, 330],
    [319, 330],
    [372, 300],
    [402, 254]
  ]);
  trumpetStroke(19, "rgba(150,213,221,.16)");
  ctx.restore();

  // Main curved tube, broad translucent body
  path([
    [59, 250],
    [98, 238],
    [145, 238],
    [180, 251],
    [198, 273],
    [209, 302],
    [224, 325],
    [249, 340],
    [292, 342],
    [332, 331],
    [363, 305],
    [382, 269]
  ]);
  trumpetStroke(27, "rgba(105,170,180,.17)");
  trumpetStroke(20, "rgba(204,241,237,.11)");
  trumpetStroke(13, "rgba(24,65,73,.35)");

  // Tube illuminated upper and lower glass edges
  path([
    [59, 243],
    [99, 231],
    [148, 232],
    [187, 250],
    [207, 283],
    [218, 316],
    [238, 333],
    [281, 336],
    [323, 324],
    [354, 298],
    [373, 263]
  ]);
  trumpetStroke(2.1, "rgba(218,255,250,.66)");
  trumpetStroke(.7, "rgba(255,255,255,.92)");

  path([
    [63, 260],
    [100, 250],
    [140, 249],
    [171, 261],
    [188, 283],
    [199, 313],
    [218, 340],
    [248, 353],
    [293, 354],
    [338, 341],
    [374, 312],
    [392, 274]
  ]);
  trumpetStroke(2.2, "rgba(52,115,128,.85)");
  trumpetStroke(.7, "rgba(179,239,234,.48)");

  // Mouthpiece left
  ctx.save();
  ctx.translate(57, 251);
  ctx.rotate(-.25);
  let g = ctx.createLinearGradient(-32, 0, 24, 0);
  g.addColorStop(0, "rgba(29,48,52,.85)");
  g.addColorStop(.25, "rgba(220,255,248,.7)");
  g.addColorStop(.52, "rgba(72,130,140,.85)");
  g.addColorStop(.74, "rgba(245,255,252,.85)");
  g.addColorStop(1, "rgba(46,84,92,.8)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.ellipse(-12, 0, 23, 10, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(235,255,250,.72)";
  ctx.lineWidth = 1.4;
  ctx.stroke();
  ctx.fillStyle = "#10242a";
  ctx.beginPath();
  ctx.ellipse(-15, 0, 14, 5.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(181,234,233,.4)";
  ctx.stroke();
  ctx.restore();

  // Valve casings behind flame
  const valves = [
    { x: 200, y: 213, h: 82 },
    { x: 237, y: 201, h: 89 },
    { x: 274, y: 207, h: 80 }
  ];
  valves.forEach((v, i) => {
    ctx.save();
    const vg = ctx.createLinearGradient(v.x - 10, 0, v.x + 11, 0);
    vg.addColorStop(0, "rgba(30,73,81,.55)");
    vg.addColorStop(.24, "rgba(200,248,240,.52)");
    vg.addColorStop(.46, "rgba(255,255,255,.7)");
    vg.addColorStop(.7, "rgba(73,145,150,.42)");
    vg.addColorStop(1, "rgba(14,45,56,.65)");
    ctx.fillStyle = vg;
    ctx.fillRect(v.x - 8, v.y, 16, v.h);
    ctx.strokeStyle = "rgba(222,255,247,.55)";
    ctx.lineWidth = 1;
    ctx.strokeRect(v.x - 8, v.y, 16, v.h);

    ctx.fillStyle = "rgba(115,185,186,.56)";
    ctx.fillRect(v.x - 13, v.y + 7, 26, 7);
    ctx.fillRect(v.x - 12, v.y + v.h - 13, 24, 7);
    ctx.strokeStyle = "rgba(238,255,246,.7)";
    ctx.strokeRect(v.x - 13, v.y + 7, 26, 7);
    ctx.strokeRect(v.x - 12, v.y + v.h - 13, 24, 7);

    ctx.fillStyle = "rgba(210,252,245,.5)";
    ctx.beginPath();
    ctx.ellipse(v.x, v.y - 3, 11, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "rgba(242,255,251,.75)";
    ctx.stroke();
    ctx.restore();
  });

  // Leadpipe toward bell
  path([
    [274, 226],
    [310, 208],
    [344, 204],
    [368, 217],
    [391, 242]
  ]);
  trumpetStroke(14, "rgba(109,177,180,.17)");
  trumpetStroke(2.2, "rgba(223,255,246,.7)");
  path([
    [276, 234],
    [310, 217],
    [341, 214],
    [362, 224],
    [384, 247]
  ]);
  trumpetStroke(1.3, "rgba(44,102,113,.85)");

  // Bell flare right
  ctx.save();
  ctx.translate(396, 252);
  ctx.rotate(.22);
  const bell = ctx.createRadialGradient(18, 0, 3, 16, 0, 55);
  bell.addColorStop(0, "rgba(18,44,52,.85)");
  bell.addColorStop(.38, "rgba(99,170,174,.38)");
  bell.addColorStop(.72, "rgba(220,255,244,.54)");
  bell.addColorStop(.87, "rgba(30,79,90,.75)");
  bell.addColorStop(1, "rgba(219,255,246,.6)");
  ctx.fillStyle = bell;
  ctx.beginPath();
  ctx.ellipse(18, 0, 44, 31, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = "rgba(226,255,246,.8)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.strokeStyle = "rgba(37,96,105,.95)";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(18, 0, 37, 24, 0, 0, Math.PI * 2);
  ctx.stroke();
  ctx.restore();

  // Reflections crossing the glass
  ctx.save();
  ctx.globalAlpha = .45;
  ctx.fillStyle = "rgba(255,255,245,.7)";
  ctx.fillRect(147, 236, 48, 1);
  ctx.fillRect(303, 334, 46, 1);
  ctx.restore();

  // Candle cast shadow
  ctx.save();
  ctx.filter = "blur(11px)";
  ctx.fillStyle = "rgba(0,0,0,.8)";
  ctx.beginPath();
  ctx.ellipse(258, 454, 96, 20, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Warm glow behind candle
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const glow = ctx.createRadialGradient(257, 265, 4, 257, 265, 120);
  glow.addColorStop(0, "rgba(255,182,69,.28)");
  glow.addColorStop(.32, "rgba(255,128,35,.11)");
  glow.addColorStop(1, "rgba(255,100,20,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(120, 130, 280, 265);
  ctx.restore();

  // Candle body
  const cg = ctx.createLinearGradient(210, 0, 302, 0);
  cg.addColorStop(0, "#6a4b30");
  cg.addColorStop(.12, "#d4a56b");
  cg.addColorStop(.32, "#f1c989");
  cg.addColorStop(.51, "#ffe0a0");
  cg.addColorStop(.7, "#c28a4d");
  cg.addColorStop(.9, "#8c5e35");
  cg.addColorStop(1, "#493224");
  ctx.fillStyle = cg;
  ctx.beginPath();
  ctx.moveTo(211, 282);
  ctx.bezierCurveTo(214, 273, 228, 269, 256, 269);
  ctx.bezierCurveTo(284, 269, 299, 274, 301, 282);
  ctx.lineTo(297, 443);
  ctx.bezierCurveTo(295, 457, 282, 464, 255, 465);
  ctx.bezierCurveTo(228, 465, 213, 457, 212, 443);
  ctx.closePath();
  ctx.fill();

  // wax top
  const top = ctx.createRadialGradient(248, 277, 4, 256, 280, 53);
  top.addColorStop(0, "#ffdfa0");
  top.addColorStop(.45, "#e7b56f");
  top.addColorStop(.83, "#9b6638");
  top.addColorStop(1, "#5d3e29");
  ctx.fillStyle = top;
  ctx.beginPath();
  ctx.ellipse(256, 282, 45, 14, 0, 0, Math.PI * 2);
  ctx.fill();

  // Wax melt pool and drips
  ctx.fillStyle = "rgba(104,58,27,.62)";
  ctx.beginPath();
  ctx.ellipse(255, 281, 18, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#dba463";
  ctx.beginPath();
  ctx.moveTo(222, 287);
  ctx.bezierCurveTo(226, 295, 222, 311, 226, 319);
  ctx.bezierCurveTo(230, 323, 235, 317, 234, 307);
  ctx.lineTo(235, 287);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(280, 286);
  ctx.bezierCurveTo(280, 302, 285, 308, 282, 322);
  ctx.bezierCurveTo(280, 330, 274, 329, 273, 321);
  ctx.lineTo(274, 288);
  ctx.closePath();
  ctx.fill();

  // body imperfections
  ctx.fillStyle = "rgba(104,60,27,.15)";
  for (let i = 0; i < 25; i++) {
    ctx.beginPath();
    ctx.ellipse(rnd(220, 291), rnd(302, 447), rnd(.5, 2.5), rnd(1, 8), 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255,239,180,.38)";
  ctx.fillRect(231, 306, 2, 128);
  ctx.fillStyle = "rgba(79,42,24,.25)";
  ctx.fillRect(289, 305, 2, 129);

  // Flame outer glow
  ctx.save();
  ctx.filter = "blur(16px)";
  const fg = ctx.createRadialGradient(256, 220, 3, 256, 220, 54);
  fg.addColorStop(0, "rgba(255,248,174,.95)");
  fg.addColorStop(.3, "rgba(255,164,43,.65)");
  fg.addColorStop(1, "rgba(255,103,15,0)");
  ctx.fillStyle = fg;
  ctx.beginPath();
  ctx.ellipse(256, 224, 33, 57, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Flame shape
  const flame = ctx.createLinearGradient(0, 185, 0, 280);
  flame.addColorStop(0, "#fffde1");
  flame.addColorStop(.25, "#fff3a9");
  flame.addColorStop(.62, "#ffac2c");
  flame.addColorStop(1, "#e55310");
  ctx.fillStyle = flame;
  ctx.beginPath();
  ctx.moveTo(256, 278);
  ctx.bezierCurveTo(234, 258, 240, 236, 252, 219);
  ctx.bezierCurveTo(257, 211, 255, 193, 267, 180);
  ctx.bezierCurveTo(266, 204, 286, 216, 281, 241);
  ctx.bezierCurveTo(278, 258, 267, 271, 256, 278);
  ctx.fill();

  const inner = ctx.createLinearGradient(0, 220, 0, 271);
  inner.addColorStop(0, "#ffffdc");
  inner.addColorStop(.55, "#ffd862");
  inner.addColorStop(1, "#e87117");
  ctx.fillStyle = inner;
  ctx.beginPath();
  ctx.moveTo(256, 270);
  ctx.bezierCurveTo(247, 258, 250, 244, 258, 232);
  ctx.bezierCurveTo(260, 244, 270, 250, 267, 260);
  ctx.bezierCurveTo(265, 267, 260, 270, 256, 270);
  ctx.fill();

  // Wick
  ctx.strokeStyle = "#25150c";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(255, 282);
  ctx.quadraticCurveTo(252, 273, 257, 263);
  ctx.stroke();
}