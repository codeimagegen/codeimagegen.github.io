async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#08090f;";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const rand = (() => {
    let s = 928371;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function line(x1, y1, x2, y2, w, color) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = w;
    ctx.strokeStyle = color;
    ctx.stroke();
  }
  function glow(x, y, r, color, alpha = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("ALPHA", alpha));
    g.addColorStop(1, color.replace("ALPHA", "0"));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Dark concert atmosphere
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#080918");
  bg.addColorStop(.42, "#151226");
  bg.addColorStop(1, "#050609");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Distant haze
  glow(260, 170, 210, "rgba(114,95,255,ALPHA)", .16);
  glow(92, 215, 130, "rgba(255,128,43,ALPHA)", .12);
  glow(423, 214, 120, "rgba(65,124,255,ALPHA)", .11);

  // Truss
  ctx.globalAlpha = .5;
  line(0, 49, 512, 43, 3, "#202235");
  for (let x = 10; x < 512; x += 27) {
    line(x, 45, x + 24, 76, 1.5, "#25273a");
    line(x + 24, 45, x, 76, 1.5, "#25273a");
  }
  ctx.globalAlpha = 1;

  // Stage light beams
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const beams = [
    [45, 70, 0, 386, 145, 386, "rgba(255,125,42,.11)"],
    [112, 62, 86, 370, 215, 370, "rgba(255,194,88,.12)"],
    [186, 53, 158, 345, 276, 345, "rgba(108,112,255,.10)"],
    [273, 51, 220, 350, 351, 350, "rgba(255,255,255,.075)"],
    [390, 52, 315, 360, 442, 360, "rgba(61,113,255,.11)"],
    [475, 62, 394, 370, 512, 370, "rgba(244,91,180,.09)"]
  ];
  for (const [x, y, ax, ay, bx, by, c] of beams) {
    const g = ctx.createLinearGradient(x, y, (ax + bx) / 2, ay);
    g.addColorStop(0, c);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - 10, y);
    ctx.lineTo(ax, ay);
    ctx.lineTo(bx, by);
    ctx.lineTo(x + 10, y);
    ctx.fill();
  }
  ctx.restore();

  // Backstage silhouettes
  for (let i = 0; i < 17; i++) {
    const x = i * 34 + rand() * 14;
    const y = 252 + rand() * 20;
    ellipse(x, y, 7 + rand() * 4, 9 + rand() * 5, "rgba(17,15,28,.9)");
    ctx.fillStyle = "rgba(14,14,23,.9)";
    ctx.fillRect(x - 10, y + 9, 20 + rand() * 10, 78);
  }

  // Drummer background silhouette and kit
  ctx.save();
  ctx.filter = "blur(.35px)";
  glow(137, 186, 70, "rgba(255,170,79,ALPHA)", .11);

  // cymbals
  ctx.strokeStyle = "#88765e";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(95, 166, 33, 6, -.06, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath(); ctx.ellipse(191, 155, 35, 6, .08, 0, Math.PI * 2); ctx.stroke();
  line(96, 171, 104, 238, 3, "#4c4d57");
  line(192, 160, 181, 240, 3, "#4c4d57");
  ellipse(104, 232, 12, 17, "#5c3830");
  ellipse(181, 230, 13, 18, "#623b30");

  // drums
  ctx.fillStyle = "#742d35";
  ctx.fillRect(117, 197, 61, 50);
  ellipse(147.5, 197, 30.5, 10, "#ad4a46");
  ellipse(147.5, 247, 30.5, 8, "#381921");
  ellipse(210, 212, 28, 22, "#8e3340");
  ellipse(86, 219, 24, 20, "#7f3040");
  ctx.strokeStyle = "rgba(245,183,126,.45)";
  ctx.lineWidth = 1;
  for (let x = 125; x < 174; x += 12) line(x, 203, x, 243, 1, "#b66d57");

  // drummer torso / arms / head
  ctx.fillStyle = "#171722";
  ctx.beginPath();
  ctx.moveTo(130, 157); ctx.quadraticCurveTo(147, 146, 164, 159);
  ctx.lineTo(174, 210); ctx.lineTo(120, 210); ctx.closePath(); ctx.fill();
  ellipse(148, 139, 16, 20, "#a96d55");
  ctx.fillStyle = "#17151a";
  ctx.beginPath();
  ctx.arc(148, 135, 17, Math.PI, 0);
  ctx.lineTo(165, 142); ctx.quadraticCurveTo(153, 130, 132, 143); ctx.fill();
  line(130, 165, 100, 187, 10, "#9a604d");
  line(164, 164, 188, 185, 10, "#9a604d");
  ellipse(100, 188, 6, 5, "#c18a6e");
  ellipse(188, 186, 6, 5, "#c18a6e");
  line(100, 184, 82, 165, 2, "#bbb5ac");
  line(188, 182, 202, 157, 2, "#bbb5ac");
  ctx.restore();

  // Floor
  const floor = ctx.createLinearGradient(0, 350, 0, 512);
  floor.addColorStop(0, "#10101b");
  floor.addColorStop(1, "#020306");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 347, W, 165);
  for (let i = 0; i < 30; i++) {
    const x = rand() * W;
    const y = 365 + rand() * 145;
    ellipse(x, y, 1.3 + rand() * 2.5, .6 + rand(), `rgba(185,160,255,${.04 + rand() * .12})`);
  }

  // Guitarist shadow
  ellipse(304, 476, 91, 17, "rgba(0,0,0,.72)");

  // Chris: rear leg
  ctx.fillStyle = "#121522";
  ctx.beginPath();
  ctx.moveTo(287, 349); ctx.lineTo(327, 351); ctx.lineTo(347, 457);
  ctx.lineTo(326, 478); ctx.lineTo(297, 448); ctx.closePath(); ctx.fill();
  // front leg
  ctx.fillStyle = "#171b2b";
  ctx.beginPath();
  ctx.moveTo(260, 344); ctx.lineTo(294, 351); ctx.lineTo(284, 448);
  ctx.lineTo(257, 481); ctx.lineTo(236, 469); ctx.closePath(); ctx.fill();

  // shoes
  ctx.fillStyle = "#08090c";
  ctx.beginPath(); ctx.ellipse(337, 474, 28, 9, -.13, 0, Math.PI * 2); ctx.fill();
  ctx.beginPath(); ctx.ellipse(245, 478, 29, 9, .08, 0, Math.PI * 2); ctx.fill();

  // torso shirt
  ctx.save();
  ctx.translate(291, 240);
  ctx.rotate(-.08);
  const shirt = ctx.createLinearGradient(-42, -5, 39, 130);
  shirt.addColorStop(0, "#393b50");
  shirt.addColorStop(.55, "#202334");
  shirt.addColorStop(1, "#10131f");
  ctx.fillStyle = shirt;
  ctx.beginPath();
  ctx.moveTo(-34, -5); ctx.quadraticCurveTo(-5, -20, 28, -5);
  ctx.quadraticCurveTo(45, 28, 37, 117);
  ctx.lineTo(-27, 120); ctx.quadraticCurveTo(-43, 60, -34, -5); ctx.fill();
  // shirt highlights
  ctx.strokeStyle = "rgba(151,160,205,.2)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(-23, 6); ctx.quadraticCurveTo(-11, 53, -16, 111); ctx.stroke();
  ctx.restore();

  // neck
  ctx.fillStyle = "#bd7e62";
  ctx.fillRect(278, 180, 27, 39);
  ellipse(291, 190, 14, 24, "#c98a6d");

  // head, turned slightly right
  ctx.save();
  ctx.translate(291, 157);
  ctx.rotate(.08);
  ellipse(0, 0, 28, 36, "#c9896d");
  // ear
  ellipse(-25, 4, 6, 9, "#bd775e");
  // hair mass
  ctx.fillStyle = "#33292a";
  ctx.beginPath();
  ctx.moveTo(-27, -6);
  ctx.quadraticCurveTo(-26, -42, 5, -40);
  ctx.quadraticCurveTo(31, -34, 28, -8);
  ctx.lineTo(18, -17);
  ctx.quadraticCurveTo(11, -6, 1, -21);
  ctx.quadraticCurveTo(-8, -7, -24, -20);
  ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#251f25";
  ctx.beginPath();
  ctx.moveTo(-23, -12); ctx.quadraticCurveTo(-21, -42, 8, -40);
  ctx.quadraticCurveTo(24, -36, 28, -20);
  ctx.quadraticCurveTo(15, -30, 2, -29);
  ctx.quadraticCurveTo(-12, -29, -23, -12); ctx.fill();

  // facial features
  ctx.fillStyle = "#412d2d";
  ellipse(8, -3, 2.5, 1.5, "#38262a");
  ctx.strokeStyle = "#553331";
  ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(-2, -8); ctx.quadraticCurveTo(5, -10, 12, -7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(8, 15); ctx.quadraticCurveTo(16, 18, 21, 13); ctx.stroke();
  // beard
  ctx.fillStyle = "rgba(72,47,44,.62)";
  ctx.beginPath();
  ctx.moveTo(-21, 10); ctx.quadraticCurveTo(-7, 37, 18, 26);
  ctx.quadraticCurveTo(12, 16, 7, 12);
  ctx.quadraticCurveTo(-3, 25, -21, 10); ctx.fill();
  ctx.restore();

  // Guitar neck diagonal
  ctx.save();
  ctx.translate(267, 289);
  ctx.rotate(-.52);
  ctx.fillStyle = "#5c3525";
  ctx.fillRect(-7, -105, 15, 126);
  ctx.fillStyle = "#c49458";
  ctx.fillRect(-3, -102, 7, 122);
  ctx.fillStyle = "#3b251d";
  ctx.fillRect(-8, -112, 17, 17);
  for (let y = -87; y < 13; y += 12) line(-7, y, 8, y, 1, "#d8b27a");
  ctx.restore();

  // guitar body
  ctx.save();
  ctx.translate(329, 310);
  ctx.rotate(-.46);
  const body = ctx.createRadialGradient(-8, -6, 8, 0, 0, 57);
  body.addColorStop(0, "#e6a84e");
  body.addColorStop(.55, "#b66427");
  body.addColorStop(1, "#5d2c1d");
  ctx.fillStyle = body;
  ctx.beginPath();
  ctx.moveTo(-10, -48);
  ctx.bezierCurveTo(-48, -54, -54, -17, -34, 3);
  ctx.bezierCurveTo(-55, 30, -25, 54, 1, 40);
  ctx.bezierCurveTo(30, 55, 57, 31, 42, 1);
  ctx.bezierCurveTo(57, -27, 26, -50, -10, -48);
  ctx.fill();
  ctx.strokeStyle = "#e4a858";
  ctx.lineWidth = 2;
  ctx.stroke();
  // sound hole
  ellipse(0, 3, 17, 17, "#281719");
  ctx.strokeStyle = "#edb963";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 3, 21, 21, 0, 0, Math.PI * 2); ctx.stroke();
  // bridge
  ctx.fillStyle = "#3b2018";
  ctx.fillRect(-14, 25, 27, 7);
  // strings
  for (let i = -2; i <= 2; i++) line(-14, -42, i * 2, 28, .65, "#e9d6ae");
  ctx.restore();

  // Guitar strap
  ctx.strokeStyle = "#44251e";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(265, 219); ctx.quadraticCurveTo(304, 250, 337, 303); ctx.stroke();

  // Arms playing guitar
  ctx.strokeStyle = "#bd7e63";
  ctx.lineCap = "round";
  ctx.lineWidth = 16;
  ctx.beginPath();
  ctx.moveTo(271, 226); ctx.quadraticCurveTo(243, 253, 221, 277); ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(310, 225); ctx.quadraticCurveTo(337, 257, 348, 286); ctx.stroke();
  ellipse(218, 278, 9, 8, "#c98b6f");
  ellipse(350, 287, 9, 8, "#c98b6f");

  // warm spotlight on face/guitar
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  glow(278, 256, 96, "rgba(255,181,89,ALPHA)", .12);
  glow(327, 308, 56, "rgba(255,151,46,ALPHA)", .12);
  ctx.restore();

  // foreground haze / dust
  for (let i = 0; i < 75; i++) {
    const x = rand() * W, y = 70 + rand() * 420;
    const a = .025 + rand() * .1;
    ellipse(x, y, .4 + rand() * 1.5, .4 + rand() * 1.5, `rgba(230,215,255,${a})`);
  }

  // cinematic vignette
  const vig = ctx.createRadialGradient(256, 255, 180, 256, 255, 390);
  vig.addColorStop(.45, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(0,0,0,.64)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, W, H);
}