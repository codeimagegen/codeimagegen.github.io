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

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function path(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }

  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Dark concert atmosphere
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#080b14");
  bg.addColorStop(0.45, "#111522");
  bg.addColorStop(1, "#05060a");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Stage lights
  glow(75, 75, 145, "rgba(65,130,255,0.28)");
  glow(430, 55, 160, "rgba(255,170,50,0.22)");
  glow(270, 180, 180, "rgba(180,40,90,0.13)");
  glow(150, 280, 120, "rgba(40,180,220,0.10)");

  // Light beams
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  path([[45,0],[95,0],[245,390],[175,390]], "rgba(70,140,255,0.07)");
  path([[420,0],[470,0],[330,390],[275,390]], "rgba(255,180,60,0.07)");
  path([[250,0],[285,0],[310,350],[230,350]], "rgba(255,255,255,0.035)");
  ctx.restore();

  // Background crowd silhouettes
  for (let i = 0; i < 90; i++) {
    const x = rand(-10, 522), y = rand(390, 510);
    const r = rand(5, 14);
    ellipse(x, y, r, r * 1.25, `rgba(0,0,0,${rand(.45,.85)})`);
    if (Math.random() < .25) {
      ctx.strokeStyle = "rgba(10,10,15,.8)";
      ctx.lineWidth = rand(2, 5);
      ctx.beginPath();
      ctx.moveTo(x, y - r);
      ctx.lineTo(x + rand(-18, 18), y - rand(25, 65));
      ctx.stroke();
    }
  }

  // Drum kit in background
  ctx.save();
  ctx.globalAlpha = 0.75;
  // cymbals
  ctx.strokeStyle = "#b8874a";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(365, 168); ctx.lineTo(425, 168); ctx.stroke();
  ellipse(395, 166, 38, 5, "#c99b58", "#e4bd72", 1);
  ctx.beginPath(); ctx.moveTo(438, 145); ctx.lineTo(475, 145); ctx.stroke();
  ellipse(456, 143, 27, 4, "#b8874a", "#e4bd72", 1);

  // snare and toms
  ellipse(397, 247, 35, 12, "#2a303c", "#a8b0bc", 2);
  ellipse(397, 244, 31, 9, "#d8d0bd", "#666b75", 1);
  ellipse(447, 225, 27, 11, "#252b36", "#a8b0bc", 2);
  ellipse(447, 222, 23, 8, "#c9c4b8", "#666b75", 1);
  ellipse(355, 225, 25, 10, "#252b36", "#a8b0bc", 2);
  ellipse(355, 222, 21, 7, "#c9c4b8", "#666b75", 1);

  // bass drum
  ellipse(405, 292, 52, 48, "#171c27", "#8e96a3", 3);
  ellipse(405, 292, 43, 39, "#252d3a", "#555e6c", 2);
  ellipse(405, 292, 18, 18, "#11151d", "#777f8c", 2);

  // drummer body
  path([[382,190],[414,188],[428,245],[378,245]], "#161a22");
  ellipse(398, 174, 14, 17, "#b87d5e");
  ellipse(398, 168, 15, 8, "#1a1715");
  // drummer arms and sticks
  ctx.strokeStyle = "#b87d5e";
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(385,205); ctx.lineTo(350,175); ctx.lineTo(330,158); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(414,204); ctx.lineTo(447,174); ctx.lineTo(468,151); ctx.stroke();
  ctx.strokeStyle = "#d4b08a";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(330,158); ctx.lineTo(370,190); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(468,151); ctx.lineTo(430,190); ctx.stroke();
  ctx.restore();

  // Stage floor
  const floor = ctx.createLinearGradient(0, 350, 0, 512);
  floor.addColorStop(0, "rgba(20,25,35,.2)");
  floor.addColorStop(1, "#050609");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 350, W, 162);

  // Chris Martin legs
  path([[218,365],[263,365],[270,475],[238,475]], "#1b202b");
  path([[270,365],[307,365],[337,475],[303,478]], "#151a24");
  // shoes
  ellipse(247, 478, 28, 9, "#0a0b0e");
  ellipse(326, 478, 30, 9, "#0a0b0e");

  // Torso shirt
  const shirt = ctx.createLinearGradient(200, 210, 320, 390);
  shirt.addColorStop(0, "#f2f0e8");
  shirt.addColorStop(.45, "#d8d8d2");
  shirt.addColorStop(1, "#a8aaa8");
  path([[225,218],[267,207],[302,225],[316,300],[302,370],[230,370],[207,295]], shirt, "#eeeeea", 1);

  // shirt shadows and folds
  ctx.strokeStyle = "rgba(100,105,110,.35)";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(245,230); ctx.quadraticCurveTo(255,290,247,360); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(285,225); ctx.quadraticCurveTo(275,285,290,365); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(220,285); ctx.quadraticCurveTo(260,300,307,282); ctx.stroke();

  // neck
  path([[247,190],[278,188],[282,220],[258,232],[244,215]], "#c98e6d");
  // neck shadow
  path([[247,198],[278,193],[278,211],[260,220]], "rgba(110,60,45,.35)");

  // head and ears
  ellipse(263, 164, 31, 39, "#d29a76");
  ellipse(234, 166, 6, 10, "#c58b69");
  ellipse(292, 166, 6, 10, "#c58b69");

  // hair, tousled dark blonde
  ellipse(263, 143, 32, 22, "#3a3028");
  for (let i = 0; i < 22; i++) {
    const x = rand(235, 291), y = rand(128, 153);
    ctx.strokeStyle = i % 3 === 0 ? "#6b5944" : "#2e2822";
    ctx.lineWidth = rand(2, 5);
    ctx.beginPath();
    ctx.moveTo(x, y + 12);
    ctx.quadraticCurveTo(x + rand(-8, 8), y - rand(5, 18), x + rand(-12, 12), y - rand(2, 10));
    ctx.stroke();
  }

  // face features
  ctx.strokeStyle = "#5a382c";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(247,160); ctx.quadraticCurveTo(252,157,257,160); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(270,159); ctx.quadraticCurveTo(276,156,281,160); ctx.stroke();
  ellipse(253, 162, 2, 2, "#24201d");
  ellipse(276, 161, 2, 2, "#24201d");
  ctx.strokeStyle = "#a06550";
  ctx.beginPath(); ctx.moveTo(264,163); ctx.lineTo(261,176); ctx.lineTo(266,177); ctx.stroke();
  // open singing mouth
  ellipse(264, 185, 8, 5, "#4a2020");
  ctx.strokeStyle = "#e8a08a";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(258,184); ctx.quadraticCurveTo(264,187,270,184); ctx.stroke();

  // guitar neck behind body
  ctx.save();
  ctx.translate(278, 285);
  ctx.rotate(-0.42);
  ctx.fillStyle = "#6b432a";
  ctx.fillRect(-7, -145, 14, 150);
  ctx.fillStyle = "#d4a873";
  ctx.fillRect(-3, -145, 6, 150);
  // frets
  ctx.strokeStyle = "#3a2a20";
  ctx.lineWidth = 1;
  for (let y = -130; y < 0; y += 11) {
    ctx.beginPath(); ctx.moveTo(-6, y); ctx.lineTo(6, y); ctx.stroke();
  }
  // headstock
  ctx.fillStyle = "#4a2e20";
  ctx.fillRect(-9, -157, 18, 15);
  ellipse(-11, -151, 4, 3, "#c0c0b8");
  ellipse(11, -151, 4, 3, "#c0c0b8");
  ctx.restore();

  // acoustic guitar body
  ctx.save();
  ctx.translate(278, 315);
  ctx.rotate(-0.42);
  const guitar = ctx.createRadialGradient(-5, -5, 5, 0, 0, 55);
  guitar.addColorStop(0, "#e8b86e");
  guitar.addColorStop(.55, "#b87335");
  guitar.addColorStop(1, "#6e3d22");
  ctx.beginPath();
  ctx.moveTo(0, -35);
  ctx.bezierCurveTo(-30, -42, -42, -18, -30, 3);
  ctx.bezierCurveTo(-52, 25, -30, 52, -5, 42);
  ctx.bezierCurveTo(18, 55, 43, 35, 30, 8);
  ctx.bezierCurveTo(45, -15, 25, -40, 0, -35);
  ctx.closePath();
  ctx.fillStyle = guitar;
  ctx.fill();
  ctx.strokeStyle = "#4a2b1c";
  ctx.lineWidth = 3;
  ctx.stroke();

  ellipse(0, 0, 13, 13, "#2b1a12", "#e0a85e", 3);
  ctx.fillStyle = "#d8c09a";
  ctx.fillRect(-18, 22, 36, 5);
  ctx.strokeStyle = "rgba(255,230,170,.7)";
  ctx.lineWidth = 1;
  for (let i = -2; i <= 2; i++) {
    ctx.beginPath(); ctx.moveTo(i * 2, -35); ctx.lineTo(i * 2, 25); ctx.stroke();
  }
  ctx.restore();

  // arms holding guitar and singing pose
  // left arm reaching guitar neck
  ctx.strokeStyle = "#d29a76";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(235, 235);
  ctx.quadraticCurveTo(218, 255, 232, 278);
  ctx.lineTo(252, 267);
  ctx.stroke();
  // hand on neck
  ellipse(253, 266, 8, 7, "#d29a76");

  // right arm strumming
  ctx.strokeStyle = "#d29a76";
  ctx.lineWidth = 12;
  ctx.beginPath();
  ctx.moveTo(298, 237);
  ctx.quadraticCurveTo(315, 265, 294, 294);
  ctx.lineTo(278, 302);
  ctx.stroke();
  ellipse(276, 303, 8, 6, "#d29a76");

  // microphone and stand
  ctx.strokeStyle = "#777d88";
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(177, 512); ctx.lineTo(190, 205); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(190, 205); ctx.lineTo(218, 190); ctx.stroke();
  ellipse(220, 188, 7, 11, "#20242c", "#a0a5ad", 1);
  ctx.fillStyle = "#11141a";
  ctx.fillRect(216, 178, 8, 10);

  // foreground haze
  const haze = ctx.createLinearGradient(0, 350, 0, 512);
  haze.addColorStop(0, "rgba(255,255,255,0)");
  haze.addColorStop(1, "rgba(100,130,180,.06)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 350, W, 162);

  // subtle film grain
  for (let i = 0; i < 2500; i++) {
    const x = Math.random() * W, y = Math.random() * H;
    ctx.fillStyle = Math.random() > .5 ? "rgba(255,255,255,.025)" : "rgba(0,0,0,.035)";
    ctx.fillRect(x, y, 1, 1);
  }
}