async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function roundRect(x, y, w, h, r, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Sky
  let sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#8ec9e8");
  sky.addColorStop(0.65, "#d9edf0");
  sky.addColorStop(1, "#f5e8c8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.globalAlpha = 0.45;
  [[70,72,38],[115,62,28],[180,92,42],[390,65,45],[445,82,30],[285,48,25]].forEach(([x,y,r]) => {
    ellipse(x, y, r, r * .38, "#fff");
    ellipse(x + r * .5, y - 8, r * .65, r * .42, "#fff");
  });
  ctx.globalAlpha = 1;

  // Distant trees
  for (let i = 0; i < 18; i++) {
    let x = i * 32 + rand(-10, 10), y = rand(205, 245), r = rand(22, 42);
    ellipse(x, y, r, r * .75, i % 2 ? "#6e9b55" : "#7da65c");
    ellipse(x + r * .4, y - 10, r * .7, r * .65, "#83aa62");
  }

  // House body
  ctx.shadowColor = "rgba(50,35,20,.25)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 5;
  roundRect(92, 177, 328, 218, 3, "#f2c94b", "#b57e28", 2);
  ctx.shadowColor = "transparent";

  // House siding
  ctx.strokeStyle = "rgba(181,126,40,.28)";
  ctx.lineWidth = 1;
  for (let y = 190; y < 390; y += 12) {
    ctx.beginPath(); ctx.moveTo(94, y); ctx.lineTo(418, y); ctx.stroke();
  }

  // Roof
  path([[62,181],[225,72],[449,181],[430,193],[225,103],[81,194]], "#8b4a31", "#633522", 3);
  path([[78,177],[225,82],[434,177],[420,181],[225,99],[92,184]], "#a95d38");
  ctx.strokeStyle = "rgba(255,210,150,.35)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 9; i++) {
    let t = i / 9;
    ctx.beginPath();
    ctx.moveTo(92 + t * 133, 174 - t * 82);
    ctx.lineTo(225 + t * 204, 91 + t * 82);
    ctx.stroke();
  }

  // Chimney
  roundRect(347, 91, 34, 70, 2, "#b85e3e", "#713722", 2);
  ctx.fillStyle = "#d4774d";
  ctx.fillRect(351, 96, 26, 8);
  ctx.strokeStyle = "rgba(255,200,150,.35)";
  for (let y = 112; y < 157; y += 11) {
    ctx.beginPath(); ctx.moveTo(348, y); ctx.lineTo(380, y); ctx.stroke();
  }

  // Door
  roundRect(207, 258, 76, 137, 3, "#70452e", "#4d2e20", 3);
  roundRect(215, 267, 60, 128, 2, "#8b5a38");
  ctx.strokeStyle = "rgba(255,210,140,.25)";
  ctx.lineWidth = 2;
  ctx.strokeRect(222, 276, 46, 42);
  ctx.strokeRect(222, 326, 46, 58);
  ellipse(267, 337, 3, 3, "#e8c35a");

  // Windows
  function windowBox(x, y) {
    roundRect(x, y, 62, 62, 2, "#fff8d8", "#80502e", 3);
    ctx.fillStyle = "#9ed4df";
    ctx.fillRect(x + 5, y + 5, 52, 52);
    let g = ctx.createLinearGradient(x, y, x + 62, y + 62);
    g.addColorStop(0, "rgba(255,255,255,.65)");
    g.addColorStop(1, "rgba(70,150,170,.2)");
    ctx.fillStyle = g; ctx.fillRect(x + 5, y + 5, 52, 52);
    ctx.strokeStyle = "#80502e"; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(x + 31, y + 4); ctx.lineTo(x + 31, y + 58); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(x + 4, y + 31); ctx.lineTo(x + 58, y + 31); ctx.stroke();
    ctx.fillStyle = "#f5d878"; ctx.fillRect(x - 4, y + 61, 70, 6);
  }
  windowBox(126, 220);
  windowBox(326, 220);

  // Porch
  ctx.fillStyle = "#d9a844";
  ctx.fillRect(88, 393, 336, 10);
  ctx.fillStyle = "#f8df8a";
  ctx.fillRect(78, 403, 356, 8);
  ctx.fillStyle = "#b57e35";
  ctx.fillRect(72, 411, 368, 5);

  // Garden and lawn
  let lawn = ctx.createLinearGradient(0, 395, 0, 512);
  lawn.addColorStop(0, "#7dad52");
  lawn.addColorStop(1, "#4d8a43");
  ctx.fillStyle = lawn;
  ctx.fillRect(0, 407, W, 105);

  // Path
  path([[218,411],[285,411],[355,512],[145,512]], "#d8c092");
  ctx.strokeStyle = "rgba(150,115,70,.3)";
  ctx.lineWidth = 2;
  for (let y = 425; y < 512; y += 18) {
    ctx.beginPath(); ctx.moveTo(190 - (y-411)*.25, y); ctx.lineTo(305 + (y-411)*.45, y); ctx.stroke();
  }

  // Flowers and grass
  for (let i = 0; i < 90; i++) {
    let x = rand(0, 512), y = rand(408, 510);
    if (x > 145 && x < 355 && y > 420) continue;
    ctx.strokeStyle = "#3d783b"; ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y + 5); ctx.lineTo(x + rand(-2,2), y - rand(2,8)); ctx.stroke();
    if (Math.random() < .25) {
      ellipse(x, y - 5, 2.5, 2.5, ["#f4d34a","#e87855","#f5f0d0","#c86b9a"][Math.floor(rand(0,4))]);
    }
  }

  // Woman shadow
  ellipse(256, 477, 58, 10, "rgba(35,55,25,.3)");

  // Signs behind hands: poles
  ctx.strokeStyle = "#8b5a32"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(145, 278); ctx.lineTo(158, 447); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(367, 278); ctx.lineTo(354, 447); ctx.stroke();

  // Sign boards
  ctx.shadowColor = "rgba(40,25,10,.3)"; ctx.shadowBlur = 5; ctx.shadowOffsetY = 3;
  roundRect(91, 244, 108, 62, 5, "#fff9df", "#70452e", 3);
  roundRect(313, 244, 108, 62, 5, "#fff9df", "#70452e", 3);
  ctx.shadowColor = "transparent";
  ctx.fillStyle = "#e95743";
  ctx.font = "bold 31px Arial, sans-serif";
  ctx.textAlign = "center"; ctx.textBaseline = "middle";
  ctx.fillText("BUY", 145, 275);
  ctx.fillStyle = "#3d8e62";
  ctx.fillText("RENT", 367, 275);

  // Woman legs
  roundRect(237, 407, 17, 65, 7, "#3b5e82");
  roundRect(263, 407, 17, 65, 7, "#3b5e82");
  roundRect(232, 466, 25, 9, 4, "#5a3827");
  roundRect(260, 466, 27, 9, 4, "#5a3827");

  // Body / blouse
  path([[232,318],[250,307],[270,307],[286,320],[294,405],[282,421],[228,421],[218,405]], "#e86b52", "#9e4235", 2);
  ctx.fillStyle = "rgba(255,220,170,.35)";
  ctx.beginPath(); ctx.moveTo(250,310); ctx.lineTo(256,345); ctx.lineTo(263,310); ctx.fill();

  // Arms reaching signs
  ctx.strokeStyle = "#f0b184"; ctx.lineWidth = 13; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(232,329); ctx.lineTo(207,350); ctx.lineTo(160,307); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(282,329); ctx.lineTo(307,350); ctx.lineTo(354,307); ctx.stroke();
  ctx.strokeStyle = "#e86b52"; ctx.lineWidth = 8;
  ctx.beginPath(); ctx.moveTo(232,329); ctx.lineTo(211,346); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(282,329); ctx.lineTo(303,346); ctx.stroke();

  // Hands
  ellipse(158, 305, 8, 9, "#f0b184");
  ellipse(356, 305, 8, 9, "#f0b184");

  // Neck
  roundRect(247, 294, 18, 22, 5, "#f0b184");

  // Hair back
  ellipse(256, 263, 39, 48, "#5a3020");
  ellipse(226, 278, 12, 28, "#5a3020");
  ellipse(286, 278, 12, 28, "#5a3020");

  // Face
  ellipse(256, 267, 29, 35, "#f3b58a", "#c47a58", 1);
  // Hair top and bangs
  ctx.fillStyle = "#5a3020";
  ctx.beginPath();
  ctx.arc(256, 260, 31, Math.PI, Math.PI * 2);
  ctx.lineTo(282, 267);
  ctx.quadraticCurveTo(273, 250, 263, 253);
  ctx.quadraticCurveTo(250, 244, 237, 260);
  ctx.lineTo(228, 273);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(230, 263); ctx.quadraticCurveTo(239, 247, 250, 253);
  ctx.quadraticCurveTo(244, 266, 237, 273); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(263, 252); ctx.quadraticCurveTo(278, 250, 283, 268);
  ctx.lineTo(276, 275); ctx.quadraticCurveTo(273, 260, 263, 252); ctx.fill();

  // Eyes
  ellipse(246, 267, 2.5, 3, "#3d2a22");
  ellipse(267, 267, 2.5, 3, "#3d2a22");
  ctx.strokeStyle = "#7a4030"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(241, 261); ctx.quadraticCurveTo(246, 258, 250, 261); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(263, 261); ctx.quadraticCurveTo(268, 258, 272, 261); ctx.stroke();

  // Nose and smile
  ctx.strokeStyle = "#c47a58"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(257, 268); ctx.lineTo(255, 276); ctx.lineTo(258, 277); ctx.stroke();
  ctx.strokeStyle = "#a84343"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(256, 278, 9, 0.15, Math.PI - .15); ctx.stroke();
  ellipse(239, 275, 5, 3, "rgba(235,100,90,.25)");
  ellipse(274, 275, 5, 3, "rgba(235,100,90,.25)");

  // Earrings
  ellipse(228, 278, 2.5, 3.5, "#e8c34a");
  ellipse(284, 278, 2.5, 3.5, "#e8c34a");

  // Foreground grass blades
  ctx.strokeStyle = "rgba(38,100,42,.7)";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 45; i++) {
    let x = rand(0, 512), y = rand(480, 512);
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + rand(-4,4), y - rand(8,18), x + rand(-6,6), y - rand(12,22)); ctx.stroke();
  }

  // Warm sunlight glow
  let glow = ctx.createRadialGradient(420, 80, 10, 420, 80, 280);
  glow.addColorStop(0, "rgba(255,245,180,.18)");
  glow.addColorStop(1, "rgba(255,245,180,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);
}