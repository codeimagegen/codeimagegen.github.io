async function render(stage) {
  const W = 1024, H = 1024;
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;background:#d8d7d0;";
  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const rand = (a = 0, b = 1) => a + Math.random() * (b - a);

  // Paper ground
  const paper = ctx.createLinearGradient(0, 0, W, H);
  paper.addColorStop(0, "#deded7");
  paper.addColorStop(.48, "#c9cbc4");
  paper.addColorStop(1, "#aeb3ad");
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // Aged paper fibers
  for (let i = 0; i < 12000; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    const a = Math.random() * 0.035;
    ctx.fillStyle = Math.random() > .5
      ? `rgba(255,255,247,${a})`
      : `rgba(67,73,69,${a})`;
    ctx.fillRect(x, y, Math.random() * 3 + .3, Math.random() * 1.5 + .2);
  }

  // Soft wash clouds
  function cloud(y, scale, alpha) {
    ctx.save();
    ctx.filter = `blur(${18 * scale}px)`;
    const g = ctx.createRadialGradient(W * .48, y, 5, W * .48, y, 330 * scale);
    g.addColorStop(0, `rgba(239,239,232,${alpha})`);
    g.addColorStop(.55, `rgba(220,222,215,${alpha * .55})`);
    g.addColorStop(1, "rgba(220,222,215,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(W * .48, y, 400 * scale, 75 * scale, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  cloud(245, 1.25, .72);
  cloud(430, 1.1, .55);
  cloud(590, 1.35, .62);

  // Distant mountain silhouettes
  function mountain(points, fill, blur = 0) {
    ctx.save();
    if (blur) ctx.filter = `blur(${blur}px)`;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  mountain([
    [0, 470], [0, 330], [70, 350], [135, 245], [190, 290], [255, 175],
    [320, 280], [385, 210], [455, 330], [530, 265], [600, 350],
    [680, 205], [745, 290], [820, 235], [900, 330], [1024, 275],
    [1024, 470]
  ], "rgba(103,113,111,.22)", 3);

  mountain([
    [0, 540], [0, 400], [80, 415], [145, 310], [205, 385], [285, 270],
    [345, 365], [420, 300], [490, 410], [570, 335], [650, 410],
    [730, 285], [800, 385], [875, 320], [950, 405], [1024, 365],
    [1024, 540]
  ], "rgba(73,85,84,.30)", 2);

  // Main ink mountain masses
  function inkMountain() {
    ctx.save();
    ctx.filter = "blur(1px)";
    const g = ctx.createLinearGradient(0, 250, 0, 760);
    g.addColorStop(0, "rgba(47,57,57,.62)");
    g.addColorStop(.45, "rgba(73,82,80,.48)");
    g.addColorStop(1, "rgba(108,115,108,.22)");
    ctx.beginPath();
    ctx.moveTo(0, 700);
    ctx.lineTo(0, 480);
    ctx.lineTo(72, 430);
    ctx.lineTo(145, 300);
    ctx.lineTo(190, 335);
    ctx.lineTo(270, 175);
    ctx.lineTo(315, 225);
    ctx.lineTo(365, 205);
    ctx.lineTo(420, 330);
    ctx.lineTo(475, 375);
    ctx.lineTo(540, 325);
    ctx.lineTo(605, 420);
    ctx.lineTo(680, 350);
    ctx.lineTo(745, 420);
    ctx.lineTo(820, 300);
    ctx.lineTo(870, 350);
    ctx.lineTo(930, 290);
    ctx.lineTo(1024, 430);
    ctx.lineTo(1024, 700);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();

    // Mountain ink strokes
    ctx.save();
    ctx.lineCap = "round";
    for (let i = 0; i < 170; i++) {
      const x = rand(15, 1005);
      const y = rand(310, 690);
      const len = rand(18, 75);
      ctx.strokeStyle = `rgba(${rand(35,65)|0},${rand(45,68)|0},${rand(45,65)|0},${rand(.05,.22)})`;
      ctx.lineWidth = rand(1, 5);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + len * .35, y - rand(5, 22), x + len, y - rand(10, 38));
      ctx.stroke();
    }
    ctx.restore();
  }
  inkMountain();

  // Mid-ground cliffs
  mountain([
    [0, 790], [0, 610], [80, 575], [135, 510], [190, 540], [245, 470],
    [295, 520], [350, 455], [410, 555], [470, 620], [540, 565],
    [600, 620], [680, 510], [740, 555], [805, 465], [860, 530],
    [930, 480], [1024, 560], [1024, 790]
  ], "rgba(54,64,63,.42)", 1);

  // Waterfall canyon and falls
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(535, 395);
  ctx.bezierCurveTo(560, 450, 548, 520, 565, 610);
  ctx.bezierCurveTo(575, 670, 600, 715, 610, 780);
  ctx.lineTo(485, 780);
  ctx.bezierCurveTo(505, 690, 520, 635, 510, 565);
  ctx.bezierCurveTo(500, 490, 515, 440, 535, 395);
  ctx.closePath();
  const fall = ctx.createLinearGradient(0, 400, 0, 790);
  fall.addColorStop(0, "rgba(226,228,220,.72)");
  fall.addColorStop(.5, "rgba(205,213,209,.58)");
  fall.addColorStop(1, "rgba(235,236,228,.8)");
  ctx.fillStyle = fall;
  ctx.fill();
  ctx.restore();

  // Waterfall streaks
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 38; i++) {
    const x = 520 + rand(-14, 42);
    const y = 415 + rand(0, 280);
    ctx.strokeStyle = `rgba(112,130,128,${rand(.08,.3)})`;
    ctx.lineWidth = rand(1, 4);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + rand(-8, 8), y + 35, x + rand(-10, 12), y + 75, x + rand(-5, 10), y + rand(85, 160));
    ctx.stroke();
  }
  ctx.restore();

  // Mist banks over water
  for (let i = 0; i < 7; i++) {
    ctx.save();
    ctx.filter = "blur(18px)";
    ctx.fillStyle = `rgba(232,233,226,${rand(.18,.38)})`;
    ctx.beginPath();
    ctx.ellipse(rand(150, 850), 670 + i * 13, rand(180, 330), rand(18, 38), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Foreground bank
  ctx.beginPath();
  ctx.moveTo(0, 760);
  ctx.bezierCurveTo(150, 720, 250, 770, 370, 750);
  ctx.bezierCurveTo(500, 725, 590, 780, 700, 745);
  ctx.bezierCurveTo(820, 705, 910, 750, 1024, 720);
  ctx.lineTo(1024, 1024);
  ctx.lineTo(0, 1024);
  ctx.closePath();
  const ground = ctx.createLinearGradient(0, 730, 0, 1024);
  ground.addColorStop(0, "rgba(55,65,62,.52)");
  ground.addColorStop(1, "rgba(37,47,45,.72)");
  ctx.fillStyle = ground;
  ctx.fill();

  // Pine trees
  function pine(x, y, h, dark) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = `rgba(${dark ? 25 : 42},${dark ? 35 : 54},${dark ? 34 : 51},${dark ? .82 : .62})`;
    ctx.lineWidth = Math.max(5, h * .035);
    ctx.beginPath();
    ctx.moveTo(x, y + h);
    ctx.quadraticCurveTo(x - 8, y + h * .55, x + 4, y);
    ctx.stroke();

    for (let i = 0; i < 11; i++) {
      const yy = y + h * (.12 + i * .068);
      const spread = h * (.10 + i * .025);
      ctx.lineWidth = Math.max(2, h * (.018 - i * .001));
      ctx.beginPath();
      ctx.moveTo(x + 1, yy);
      ctx.quadraticCurveTo(x - spread * .35, yy + h * .018, x - spread, yy + h * .075);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(x + 1, yy + h * .012);
      ctx.quadraticCurveTo(x + spread * .4, yy + h * .02, x + spread * .82, yy + h * .08);
      ctx.stroke();
    }
    ctx.restore();
  }

  pine(78, 430, 370, true);
  pine(155, 500, 290, true);
  pine(910, 405, 390, true);
  pine(835, 510, 280, true);
  pine(700, 535, 220, false);
  pine(275, 570, 190, false);

  // Branches crossing foreground
  ctx.save();
  ctx.strokeStyle = "rgba(29,39,37,.78)";
  ctx.lineCap = "round";
  ctx.lineWidth = 14;
  ctx.beginPath();
  ctx.moveTo(-30, 820);
  ctx.bezierCurveTo(140, 745, 235, 790, 390, 720);
  ctx.bezierCurveTo(470, 686, 520, 700, 575, 665);
  ctx.stroke();
  ctx.lineWidth = 7;
  for (let i = 0; i < 18; i++) {
    const x = rand(0, 420), y = 780 - rand(0, 70);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rand(35, 90), y - rand(20, 65));
    ctx.stroke();
  }
  ctx.restore();

  // Tiny pavilion on rock ledge
  function pavilion(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "rgba(42,48,46,.86)";
    ctx.strokeStyle = "rgba(30,37,35,.9)";
    ctx.lineWidth = 4;

    // legs
    ctx.fillRect(12, 28, 7, 52);
    ctx.fillRect(67, 28, 7, 52);
    ctx.fillRect(30, 28, 6, 48);
    ctx.fillRect(51, 28, 6, 48);

    // floor
    ctx.beginPath();
    ctx.moveTo(-3, 75); ctx.lineTo(88, 75); ctx.lineTo(82, 84); ctx.lineTo(3, 84); ctx.closePath();
    ctx.fill();

    // open body
    ctx.strokeRect(18, 31, 52, 43);
    ctx.beginPath();
    ctx.moveTo(22, 34); ctx.lineTo(67, 70);
    ctx.moveTo(67, 34); ctx.lineTo(22, 70);
    ctx.stroke();

    // roof
    ctx.beginPath();
    ctx.moveTo(-18, 30);
    ctx.quadraticCurveTo(12, 14, 36, 5);
    ctx.quadraticCurveTo(65, 13, 96, 30);
    ctx.quadraticCurveTo(66, 25, 36, 22);
    ctx.quadraticCurveTo(8, 26, -18, 30);
    ctx.closePath();
    ctx.fill();

    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-18, 30); ctx.quadraticCurveTo(36, 17, 96, 30);
    ctx.stroke();
    ctx.restore();
  }
  pavilion(285, 665, 1.18);

  // Rock ledge under pavilion
  ctx.save();
  ctx.fillStyle = "rgba(34,43,41,.78)";
  ctx.beginPath();
  ctx.moveTo(215, 748);
  ctx.lineTo(250, 725);
  ctx.lineTo(385, 730);
  ctx.lineTo(430, 765);
  ctx.lineTo(395, 790);
  ctx.lineTo(235, 782);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(20,29,28,.55)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(rand(230, 400), rand(745, 780));
    ctx.lineTo(rand(245, 410), rand(755, 790));
    ctx.stroke();
  }
  ctx.restore();

  // Distant birds
  ctx.save();
  ctx.strokeStyle = "rgba(42,50,49,.45)";
  ctx.lineWidth = 3;
  for (const [x, y, s] of [[720,180,1],[770,205,.7],[670,220,.55]]) {
    ctx.beginPath();
    ctx.arc(x, y, s * 12, Math.PI * 1.12, Math.PI * 1.85);
    ctx.arc(x + s * 24, y, s * 12, Math.PI * 1.15, Math.PI * 1.88);
    ctx.stroke();
  }
  ctx.restore();

  // Calligraphy in upper right
  ctx.save();
  ctx.translate(875, 82);
  ctx.rotate(.045);
  ctx.fillStyle = "rgba(35,42,40,.72)";
  ctx.font = "bold 42px serif";
  ctx.textAlign = "center";
  ctx.fillText("山水", 0, 0);
  ctx.font = "bold 34px serif";
  ctx.fillText("清", 0, 48);
  ctx.font = "bold 34px serif";
  ctx.fillText("幽", 0, 96);
  ctx.restore();

  // Red seal stamp
  ctx.save();
  ctx.translate(845, 205);
  ctx.rotate(-.04);
  ctx.fillStyle = "rgba(145,39,31,.82)";
  ctx.fillRect(0, 0, 54, 54);
  ctx.strokeStyle = "rgba(111,28,23,.75)";
  ctx.lineWidth = 3;
  ctx.strokeRect(5, 5, 44, 44);
  ctx.fillStyle = "rgba(220,188,155,.8)";
  ctx.font = "bold 22px serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillText("印", 27, 29);
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(512, 470, 300, 512, 512, 760);
  vignette.addColorStop(0, "rgba(255,255,248,0)");
  vignette.addColorStop(1, "rgba(35,42,40,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}