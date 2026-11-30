async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function rr(x, y, w, h, r, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }
  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width;
    ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#83cbed");
  sky.addColorStop(0.65, "#c6ecf2");
  sky.addColorStop(1, "#f3f3cf");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds
  ctx.globalAlpha = 0.72;
  ellipse(75, 74, 42, 16, "#fff");
  ellipse(109, 68, 32, 21, "#fff");
  ellipse(139, 77, 42, 15, "#fff");
  ellipse(385, 92, 35, 14, "#fff");
  ellipse(414, 83, 28, 19, "#fff");
  ellipse(445, 94, 40, 15, "#fff");
  ctx.globalAlpha = 1;

  // Distant tree line
  ctx.fillStyle = "#72a85b";
  for (let x = -10; x < 530; x += 18) {
    ellipse(x, 249, 25, 28 + (x % 3) * 4, "#72a85b");
  }
  ctx.fillStyle = "#5b914b";
  ctx.fillRect(0, 250, 512, 45);

  // House shadow
  ellipse(258, 367, 177, 19, "rgba(48,63,36,.18)");

  // House body
  const wall = ctx.createLinearGradient(83, 180, 421, 370);
  wall.addColorStop(0, "#ffe98b");
  wall.addColorStop(0.55, "#f7d45d");
  wall.addColorStop(1, "#e6b947");
  ctx.fillStyle = wall;
  ctx.fillRect(87, 190, 337, 175);

  // Roof
  ctx.beginPath();
  ctx.moveTo(52, 198);
  ctx.lineTo(242, 64);
  ctx.lineTo(462, 198);
  ctx.closePath();
  ctx.fillStyle = "#914535";
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = "#71352d";
  ctx.stroke();

  // Roof shingles
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(59, 194); ctx.lineTo(242, 72); ctx.lineTo(455, 194);
  ctx.clip();
  for (let y = 92; y < 202; y += 14) {
    for (let x = 55 + ((y / 14) % 2) * 13; x < 470; x += 27) {
      line(x, y, x + 15, y + 7, "rgba(255,202,150,.18)", 1.2);
    }
  }
  ctx.restore();

  // Chimney
  ctx.fillStyle = "#a9533f";
  ctx.fillRect(366, 100, 34, 65);
  ctx.fillStyle = "#743c35";
  ctx.fillRect(361, 95, 44, 10);
  for (let y = 112; y < 157; y += 12) line(366, y, 400, y, "#c87954", 1);

  // Gable
  ctx.beginPath();
  ctx.moveTo(170, 177);
  ctx.lineTo(256, 112);
  ctx.lineTo(342, 177);
  ctx.closePath();
  ctx.fillStyle = "#ffe988";
  ctx.fill();
  ctx.strokeStyle = "#d5a83d";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Windows
  function windowHouse(x, y, w, h) {
    rr(x, y, w, h, 3, "#fff7c8", "#a9793e", 3);
    const glass = ctx.createLinearGradient(x, y, x, y + h);
    glass.addColorStop(0, "#bde9ed");
    glass.addColorStop(1, "#72b7cc");
    ctx.fillStyle = glass;
    ctx.fillRect(x + 5, y + 5, w - 10, h - 10);
    line(x + w / 2, y + 4, x + w / 2, y + h - 4, "#a9793e", 3);
    line(x + 4, y + h / 2, x + w - 4, y + h / 2, "#a9793e", 3);
  }
  windowHouse(111, 211, 68, 66);
  windowHouse(336, 211, 68, 66);

  // Gable round window
  ellipse(256, 153, 20, 20, "#e6f7ee", "#a9793e", 3);
  ellipse(256, 153, 14, 14, "#9bd4dc");
  line(245, 153, 267, 153, "#a9793e", 2);
  line(256, 142, 256, 164, "#a9793e", 2);

  // Door
  rr(222, 244, 70, 121, 7, "#8c4935", "#68352d", 3);
  rr(230, 254, 54, 111, 4, "#a85a3e");
  ellipse(246, 277, 15, 15, "#bce2df", "#663d34", 2);
  ellipse(269, 277, 15, 15, "#bce2df", "#663d34", 2);
  ellipse(276, 319, 4, 4, "#f4d061");
  line(231, 293, 283, 293, "#6e3c31", 2);
  line(257, 294, 257, 365, "#704033", 2);

  // Foundation and path
  ctx.fillStyle = "#d9c38d";
  ctx.fillRect(80, 359, 351, 13);
  ctx.beginPath();
  ctx.moveTo(237, 372); ctx.lineTo(293, 372); ctx.lineTo(335, 512); ctx.lineTo(170, 512);
  ctx.closePath();
  ctx.fillStyle = "#e6d5a9"; ctx.fill();
  line(205, 411, 307, 411, "#cbb47f", 2);
  line(190, 449, 322, 449, "#cbb47f", 2);
  line(174, 489, 339, 489, "#cbb47f", 2);

  // Foreground grass
  ctx.fillStyle = "#6faa53";
  ctx.fillRect(0, 371, 512, 141);
  for (let i = 0; i < 180; i++) {
    const x = (i * 47) % 512;
    const y = 380 + ((i * 73) % 130);
    ctx.strokeStyle = i % 3 ? "rgba(37,104,49,.48)" : "rgba(145,190,84,.7)";
    ctx.lineWidth = 1;
    line(x, y, x + ((i % 5) - 2), y - 5 - (i % 6), ctx.strokeStyle, 1);
  }

  // Flowers
  const flowers = [[38,421],[67,449],[450,423],[426,465],[157,427],[377,486]];
  flowers.forEach(([x,y], i) => {
    line(x, y, x + 2, y + 10, "#3f863d", 1.5);
    const c = i % 2 ? "#f58c9a" : "#f7e77b";
    ellipse(x - 3, y - 2, 4, 3, c);
    ellipse(x + 3, y - 2, 4, 3, c);
    ellipse(x, y - 5, 4, 3, c);
    ellipse(x, y, 2.5, 2.5, "#e8a43d");
  });

  // Woman's cast shadow
  ellipse(257, 474, 70, 13, "rgba(35,63,31,.25)");

  // Legs
  rr(231, 425, 24, 48, 7, "#365777");
  rr(267, 425, 24, 48, 7, "#365777");
  ellipse(241, 474, 17, 7, "#4a3030");
  ellipse(280, 474, 17, 7, "#4a3030");

  // Dress
  ctx.beginPath();
  ctx.moveTo(228, 320);
  ctx.quadraticCurveTo(256, 306, 284, 320);
  ctx.lineTo(304, 437);
  ctx.quadraticCurveTo(258, 453, 209, 437);
  ctx.closePath();
  const dress = ctx.createLinearGradient(210, 320, 290, 440);
  dress.addColorStop(0, "#ef725f");
  dress.addColorStop(1, "#c8494f");
  ctx.fillStyle = dress; ctx.fill();
  ctx.strokeStyle = "#a83d48"; ctx.lineWidth = 2; ctx.stroke();
  line(257, 329, 258, 438, "rgba(255,190,155,.5)", 1.3);

  // Arms holding signs
  ctx.lineCap = "round";
  line(226, 335, 190, 312, "#d7976c", 13);
  line(286, 335, 320, 312, "#d7976c", 13);
  ellipse(188, 309, 8, 8, "#e6a87d");
  ellipse(322, 309, 8, 8, "#e6a87d");

  // Sign sticks
  line(184, 263, 188, 349, "#875536", 7);
  line(328, 263, 324, 349, "#875536", 7);

  // BUY sign
  ctx.save();
  ctx.translate(184, 213);
  ctx.rotate(-0.08);
  rr(-49, 0, 98, 62, 7, "#fff5c9", "#8c5b38", 3);
  ctx.font = "bold 32px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#d7534d";
  ctx.fillText("BUY", 0, 31);
  ctx.restore();

  // RENT sign
  ctx.save();
  ctx.translate(328, 213);
  ctx.rotate(0.08);
  rr(-54, 0, 108, 62, 7, "#fff5c9", "#8c5b38", 3);
  ctx.font = "bold 29px Arial, sans-serif";
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.fillStyle = "#347e8a";
  ctx.fillText("RENT", 0, 31);
  ctx.restore();

  // Neck
  rr(247, 294, 20, 29, 6, "#dc956b");

  // Hair back
  ellipse(256, 274, 43, 48, "#62402e");
  ellipse(222, 285, 14, 24, "#62402e");
  ellipse(290, 285, 14, 24, "#62402e");

  // Face
  const skin = ctx.createRadialGradient(248, 267, 4, 256, 278, 37);
  skin.addColorStop(0, "#f5c19a");
  skin.addColorStop(1, "#d88966");
  ellipse(256, 272, 34, 39, skin, "#9b5d48", 1.2);

  // Hair crown and fringe
  ctx.beginPath();
  ctx.arc(256, 266, 35, Math.PI * 1.02, Math.PI * 1.98);
  ctx.lineTo(287, 269);
  ctx.quadraticCurveTo(274, 243, 252, 244);
  ctx.quadraticCurveTo(229, 246, 222, 269);
  ctx.closePath();
  ctx.fillStyle = "#603d2c";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(226, 263);
  ctx.quadraticCurveTo(240, 248, 256, 252);
  ctx.quadraticCurveTo(263, 261, 270, 263);
  ctx.quadraticCurveTo(267, 250, 258, 247);
  ctx.quadraticCurveTo(237, 245, 226, 263);
  ctx.fillStyle = "#6c4631";
  ctx.fill();

  // Ears
  ellipse(222, 276, 6, 9, "#df9a72");
  ellipse(290, 276, 6, 9, "#df9a72");

  // Eyes
  ellipse(244, 272, 3.2, 4, "#412d2b");
  ellipse(268, 272, 3.2, 4, "#412d2b");
  ellipse(243, 271, 1, 1, "#fff");
  ellipse(267, 271, 1, 1, "#fff");

  // Brows
  line(238, 263, 248, 262, "#68412f", 1.7);
  line(264, 262, 274, 263, "#68412f", 1.7);

  // Nose and smile
  line(257, 274, 255, 283, "#b96f57", 1.2);
  ctx.beginPath();
  ctx.arc(257, 284, 10, 0.15, Math.PI - 0.15);
  ctx.strokeStyle = "#9f4350";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Cheeks
  ellipse(237, 284, 6, 3, "rgba(238,112,104,.35)");
  ellipse(277, 284, 6, 3, "rgba(238,112,104,.35)");

  // Collar
  ctx.beginPath();
  ctx.moveTo(236, 318); ctx.lineTo(256, 337); ctx.lineTo(276, 318);
  ctx.lineTo(268, 313); ctx.lineTo(256, 326); ctx.lineTo(244, 313);
  ctx.closePath();
  ctx.fillStyle = "#fff3d2"; ctx.fill();
}