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
  const rand = (a, b) => a + Math.random() * (b - a);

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

  function poly(points, fill) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
  }

  function line(x1, y1, x2, y2, width, color) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.lineWidth = width;
    ctx.strokeStyle = color;
    ctx.stroke();
  }

  // Dark concert background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#080b14");
  bg.addColorStop(0.45, "#171522");
  bg.addColorStop(1, "#09090d");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Hazy stage lights
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const lights = [
    [75, 90, 110, "rgba(67,116,255,.30)"],
    [190, 55, 125, "rgba(255,170,55,.22)"],
    [365, 65, 130, "rgba(107,75,255,.28)"],
    [455, 145, 115, "rgba(255,70,90,.20)"],
    [265, 210, 180, "rgba(255,210,130,.12)"]
  ];
  for (const [x, y, r, c] of lights) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, c);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.restore();

  // Light beams
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  poly([[45, 0], [95, 0], [245, 390], [170, 390]], "rgba(90,130,255,.07)");
  poly([[390, 0], [440, 0], [330, 370], [255, 370]], "rgba(150,80,255,.08)");
  poly([[470, 30], [512, 55], [390, 350], [330, 340]], "rgba(255,100,90,.06)");
  ctx.restore();

  // Audience silhouettes
  for (let i = 0; i < 42; i++) {
    const x = rand(-10, 522), y = rand(445, 510);
    const r = rand(7, 16);
    ellipse(x, y - r * 1.4, r * 0.55, r * 0.65, "rgba(5,5,9,.92)");
    ellipse(x, y + 4, r * 1.25, r * 1.15, "rgba(4,4,8,.95)");
    if (Math.random() < 0.35) {
      line(x + r * 0.5, y - r, x + r * rand(1.3, 2.5), y - r * rand(2.5, 4), 3, "rgba(10,10,15,.9)");
    }
  }

  // Drum kit in background, right side
  ctx.save();
  ctx.globalAlpha = 0.88;
  // cymbals
  ellipse(414, 190, 43, 7, "#b89a55", -0.08);
  ellipse(414, 188, 35, 4, "#e5c878", -0.08);
  line(414, 190, 414, 275, 3, "#8a8a91");
  ellipse(465, 220, 34, 6, "#c4a861", 0.12);
  line(465, 220, 465, 285, 3, "#88888e");
  // drums
  ellipse(397, 278, 42, 25, "#3a2520");
  ellipse(397, 273, 39, 20, "#c8a56a");
  ellipse(397, 273, 34, 16, "#e8d19a");
  ellipse(458, 292, 35, 21, "#38231f");
  ellipse(458, 288, 32, 17, "#c49d61");
  line(370, 278, 370, 355, 3, "#aaa5a0");
  line(425, 278, 425, 350, 3, "#aaa5a0");
  // drummer
  ellipse(435, 164, 14, 18, "#8d5e43");
  ellipse(432, 157, 16, 10, "#241c1b", -0.15);
  poly([[420, 181], [450, 179], [462, 244], [425, 244]], "#252b36");
  line(426, 193, 394, 218, 6, "#9a684d");
  line(449, 193, 470, 211, 6, "#9a684d");
  ctx.restore();

  // Stage floor
  const floor = ctx.createLinearGradient(0, 350, 0, 512);
  floor.addColorStop(0, "rgba(35,31,38,.2)");
  floor.addColorStop(1, "#08080b");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 350, W, 162);

  // Chris Martin body, seated
  // legs
  poly([[225, 390], [282, 393], [326, 455], [294, 470], [250, 423]], "#1c2028");
  poly([[278, 400], [320, 407], [365, 462], [338, 475], [296, 430]], "#171b22");
  ellipse(337, 469, 31, 10, "#0a0b0e", -0.1);
  ellipse(294, 470, 29, 9, "#0a0b0e", -0.15);

  // jacket torso
  const jacket = ctx.createLinearGradient(220, 250, 330, 420);
  jacket.addColorStop(0, "#4d5360");
  jacket.addColorStop(0.5, "#252a34");
  jacket.addColorStop(1, "#11141b");
  poly([[235, 270], [280, 250], [319, 278], [337, 375], [307, 414], [235, 401], [211, 340]], jacket);

  // shirt
  poly([[267, 264], [290, 263], [302, 350], [273, 365], [250, 310]], "#e8e4dc");
  poly([[274, 270], [290, 270], [285, 350], [272, 350]], "#c9c5bd");

  // neck
  poly([[267, 238], [292, 237], [298, 267], [278, 280], [263, 263]], "#c98d6d");
  ellipse(281, 260, 13, 8, "rgba(90,45,32,.35)");

  // head and hair
  ellipse(276, 211, 31, 38, "#d49a78", -0.08);
  ellipse(260, 215, 7, 11, "#c58b6d", -0.1);
  // nose profile
  poly([[247, 211], [238, 220], [248, 224]], "#c58a69");
  // hair
  ctx.beginPath();
  ctx.moveTo(248, 211);
  ctx.quadraticCurveTo(244, 178, 270, 170);
  ctx.quadraticCurveTo(302, 164, 310, 190);
  ctx.quadraticCurveTo(311, 204, 300, 215);
  ctx.lineTo(294, 199);
  ctx.quadraticCurveTo(278, 190, 253, 204);
  ctx.closePath();
  ctx.fillStyle = "#b8a48a";
  ctx.fill();
  // hair strands
  for (let i = 0; i < 14; i++) {
    const x = rand(253, 301), y = rand(177, 198);
    line(x, y, x + rand(-8, 8), y + rand(8, 18), rand(.6, 1.4), "rgba(80,67,57,.55)");
  }
  // eye and brow
  line(252, 207, 263, 205, 2, "#4a3028");
  ellipse(257, 211, 1.8, 1.5, "#1a1717");
  // passionate open mouth
  ellipse(248, 231, 6, 4, "#54251f", -0.15);
  ellipse(248, 230, 4, 1.2, "#eee0d4");

  // microphone stand
  line(218, 242, 238, 414, 2, "#aaa8a5");
  line(238, 414, 215, 425, 2, "#aaa8a5");
  line(238, 414, 263, 425, 2, "#aaa8a5");
  ellipse(215, 239, 7, 11, "#20232a", -0.4);
  ellipse(213, 236, 5, 8, "#777b82", -0.4);

  // acoustic guitar neck behind body
  ctx.save();
  ctx.translate(305, 326);
  ctx.rotate(-0.52);
  poly([[0, -9], [128, -7], [132, 8], [0, 10]], "#8b5634");
  poly([[4, -5], [126, -4], [126, 3], [4, 5]], "#c18a52");
  for (let i = 0; i < 12; i++) line(10 + i * 9, -6, 10 + i * 9, 7, 1, "#3a2a22");
  ellipse(130, 0, 11, 9, "#4b3025");
  ctx.restore();

  // guitar body
  ctx.save();
  ctx.translate(274, 345);
  ctx.rotate(-0.48);
  const guitar = ctx.createRadialGradient(-5, -5, 5, 0, 0, 52);
  guitar.addColorStop(0, "#e8b86a");
  guitar.addColorStop(0.55, "#b96f32");
  guitar.addColorStop(1, "#6e351d");
  ctx.beginPath();
  ctx.moveTo(-8, -12);
  ctx.bezierCurveTo(-42, -42, -62, -13, -51, 13);
  ctx.bezierCurveTo(-75, 35, -47, 61, -18, 47);
  ctx.bezierCurveTo(4, 62, 39, 42, 31, 15);
  ctx.bezierCurveTo(55, -13, 30, -43, 7, -27);
  ctx.bezierCurveTo(3, -40, -5, -27, -8, -12);
  ctx.closePath();
  ctx.fillStyle = guitar;
  ctx.fill();
  ctx.strokeStyle = "#4a2417";
  ctx.lineWidth = 3;
  ctx.stroke();
  ellipse(0, 5, 13, 13, "#302019");
  ellipse(0, 5, 9, 9, "#171210");
  poly([[-38, 31], [35, 24], [35, 30], [-37, 38]], "#3a241b");
  for (let i = 0; i < 6; i++) line(-22, -5 + i * 3, 37, -12 + i * 3, .7, "rgba(245,225,170,.8)");
  ctx.restore();

  // arms over guitar
  // left arm reaching neck
  poly([[254, 282], [267, 278], [316, 313], [307, 326], [264, 303]], "#c98f70");
  ellipse(314, 319, 9, 7, "#d39a78", -0.4);
  // right strumming arm
  poly([[304, 285], [319, 294], [299, 347], [284, 344], [289, 305]], "#c98f70");
  ellipse(292, 348, 9, 7, "#d39a78", 0.3);

  // jacket highlights and folds
  line(235, 292, 247, 370, 2, "rgba(150,158,170,.35)");
  line(310, 292, 322, 365, 2, "rgba(150,158,170,.25)");
  line(244, 375, 298, 389, 2, "rgba(5,8,12,.6)");

  // foreground warm rim light
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const rim = ctx.createRadialGradient(250, 280, 20, 250, 280, 170);
  rim.addColorStop(0, "rgba(255,190,100,.10)");
  rim.addColorStop(1, "rgba(255,150,50,0)");
  ctx.fillStyle = rim;
  ctx.fillRect(80, 120, 340, 340);
  ctx.restore();

  // Camera flashes
  for (let i = 0; i < 18; i++) {
    const x = rand(0, 512), y = rand(370, 490);
    const r = rand(0.7, 2.2);
    ellipse(x, y, r, r, `rgba(255,${rand(180,255)},${rand(100,220)},${rand(.3,.9)})`);
  }

  // subtle film grain
  ctx.save();
  ctx.globalAlpha = 0.08;
  for (let i = 0; i < 5000; i++) {
    const v = Math.random() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(Math.random() * W, Math.random() * H, 0.6, 0.6);
  }
  ctx.restore();
}