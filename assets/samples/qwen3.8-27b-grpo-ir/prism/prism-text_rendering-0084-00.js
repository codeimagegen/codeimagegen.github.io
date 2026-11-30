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
  const rr = (x, y, w, h, r) => {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  };
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  const line = (x1, y1, x2, y2, color, width) => {
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#9fd6f2");
  sky.addColorStop(0.68, "#d9eef5");
  sky.addColorStop(1, "#f6e7bd");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  ctx.globalAlpha = 0.7;
  ellipse(68, 72, 42, 17, "#fff");
  ellipse(102, 65, 31, 24, "#fff");
  ellipse(132, 76, 38, 16, "#fff");
  ellipse(402, 82, 42, 18, "#fff");
  ellipse(438, 72, 29, 24, "#fff");
  ellipse(468, 87, 36, 15, "#fff");
  ctx.globalAlpha = 1;

  // Distant trees
  for (let i = 0; i < 16; i++) {
    const x = i * 38 - 10, y = 228 + (i % 3) * 8;
    ellipse(x, y, 34, 27, i % 2 ? "#72a955" : "#82b965");
    ellipse(x + 19, y - 15, 27, 26, "#6eaa50");
  }

  // Lawn
  const grass = ctx.createLinearGradient(0, 280, 0, 512);
  grass.addColorStop(0, "#7dbb57");
  grass.addColorStop(1, "#478d43");
  ctx.fillStyle = grass;
  ctx.fillRect(0, 276, W, 236);

  // Walkway
  ctx.beginPath();
  ctx.moveTo(180, 385); ctx.lineTo(326, 385); ctx.lineTo(410, 512); ctx.lineTo(99, 512);
  ctx.closePath();
  ctx.fillStyle = "#d5c59b";
  ctx.fill();
  ctx.strokeStyle = "#b7a77d"; ctx.lineWidth = 2; ctx.stroke();
  for (let y = 410; y < 510; y += 31) {
    const t = (y - 385) / 127;
    const left = 180 - 81 * t, right = 326 + 84 * t;
    line(left, y, right, y, "#baa980", 1.5);
  }

  // House shadow
  ctx.fillStyle = "rgba(44,78,32,.2)";
  ctx.beginPath();
  ctx.ellipse(256, 376, 215, 28, 0, 0, Math.PI * 2);
  ctx.fill();

  // Main yellow house
  ctx.fillStyle = "#e9b72d";
  ctx.fillRect(91, 205, 330, 180);
  ctx.fillStyle = "#d49d1f";
  ctx.fillRect(91, 354, 330, 31);

  // Side walls / depth
  ctx.fillStyle = "#ca921d";
  ctx.beginPath();
  ctx.moveTo(421, 205); ctx.lineTo(449, 227); ctx.lineTo(449, 357); ctx.lineTo(421, 385);
  ctx.closePath(); ctx.fill();

  // Roof
  ctx.fillStyle = "#6c4635";
  ctx.beginPath();
  ctx.moveTo(58, 213); ctx.lineTo(221, 112); ctx.lineTo(452, 211); ctx.lineTo(430, 226);
  ctx.lineTo(218, 143); ctx.lineTo(80, 229); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "#8b5e42";
  ctx.beginPath();
  ctx.moveTo(72, 207); ctx.lineTo(221, 121); ctx.lineTo(438, 212); ctx.lineTo(430, 219);
  ctx.lineTo(219, 139); ctx.lineTo(80, 218); ctx.closePath(); ctx.fill();

  // Roof tiles
  ctx.strokeStyle = "rgba(67,40,31,.45)";
  ctx.lineWidth = 2;
  for (let y = 145; y < 214; y += 13) {
    line(105, y, 387, y + 13, "rgba(67,40,31,.35)", 1);
  }
  for (let x = 128; x < 390; x += 35) line(x, 150, x + 14, 211, "rgba(255,220,155,.18)", 1);

  // Chimney
  ctx.fillStyle = "#a65d39";
  ctx.fillRect(337, 126, 31, 70);
  ctx.fillStyle = "#7e442f";
  ctx.fillRect(332, 120, 41, 12);
  ctx.fillStyle = "#d18450";
  ctx.fillRect(340, 132, 25, 62);

  // Windows
  function window(x, y, w, h) {
    ctx.fillStyle = "#fff5cf";
    ctx.fillRect(x - 4, y - 4, w + 8, h + 8);
    const g = ctx.createLinearGradient(x, y, x + w, y + h);
    g.addColorStop(0, "#8fc7dc");
    g.addColorStop(0.55, "#c7e8ea");
    g.addColorStop(1, "#6299ad");
    ctx.fillStyle = g;
    ctx.fillRect(x, y, w, h);
    ctx.strokeStyle = "#fff6d2"; ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x + w / 2, y); ctx.lineTo(x + w / 2, y + h);
    ctx.moveTo(x, y + h / 2); ctx.lineTo(x + w, y + h / 2);
    ctx.stroke();
    ctx.strokeStyle = "#9c6a28"; ctx.lineWidth = 3; ctx.strokeRect(x - 4, y - 4, w + 8, h + 8);
  }
  window(122, 244, 67, 63);
  window(324, 244, 67, 63);

  // Door
  ctx.fillStyle = "#8d4b32";
  ctx.fillRect(214, 251, 84, 134);
  ctx.fillStyle = "#ad6840";
  ctx.fillRect(220, 257, 72, 128);
  rr(228, 270, 56, 54, 4);
  ctx.fillStyle = "#93c4d1"; ctx.fill();
  ctx.strokeStyle = "#f3d78e"; ctx.lineWidth = 4; ctx.stroke();
  line(256, 272, 256, 322, "#f3d78e", 2);
  line(230, 297, 282, 297, "#f3d78e", 2);
  ellipse(278, 340, 3.5, 3.5, "#f4cc55");

  // Door step
  ctx.fillStyle = "#d7c59d";
  ctx.fillRect(202, 382, 108, 13);
  ctx.fillStyle = "#b99f73";
  ctx.fillRect(197, 394, 118, 7);

  // Flowers and shrubs
  function bush(x, y, r) {
    ellipse(x, y, r, r * .7, "#427e3d");
    ellipse(x - r*.45, y + 3, r*.52, r*.55, "#579843");
    ellipse(x + r*.4, y - 5, r*.53, r*.62, "#68a94a");
  }
  bush(72, 375, 30); bush(442, 374, 32);
  for (const [x,y] of [[56,365],[79,358],[449,357],[428,368],[463,378]]) {
    ellipse(x, y, 5, 5, "#f07082");
    ellipse(x+7, y-3, 4, 4, "#f7c44f");
  }

  // Sign sticks behind woman
  line(119, 232, 133, 411, "#8b5b32", 6);
  line(390, 224, 374, 412, "#8b5b32", 6);
  line(119, 232, 133, 411, "#d49a4f", 2);
  line(390, 224, 374, 412, "#d49a4f", 2);

  // Sign boards
  function sign(x, y, text, rot) {
    ctx.save();
    ctx.translate(x, y); ctx.rotate(rot);
    ctx.shadowColor = "rgba(37,39,20,.28)";
    ctx.shadowBlur = 7; ctx.shadowOffsetY = 4;
    rr(-68, -43, 136, 86, 8);
    ctx.fillStyle = "#fff9df"; ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "#d59a32"; ctx.lineWidth = 5; ctx.stroke();
    ctx.fillStyle = "#e35c39";
    rr(-57, -32, 114, 64, 4); ctx.fill();
    ctx.fillStyle = "#fff8d9";
    ctx.font = "bold 34px Arial, sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text, 0, 2);
    ctx.restore();
  }
  sign(116, 208, "BUY", -0.08);
  sign(396, 199, "RENT", 0.08);

  // Woman's cast shadow
  ellipse(257, 481, 73, 16, "rgba(35,72,35,.28)");

  // Legs
  ctx.fillStyle = "#273e62";
  ctx.beginPath();
  ctx.moveTo(225, 405); ctx.lineTo(253, 405); ctx.lineTo(251, 466); ctx.lineTo(229, 466); ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(258, 405); ctx.lineTo(286, 405); ctx.lineTo(294, 465); ctx.lineTo(270, 465); ctx.closePath(); ctx.fill();

  // Shoes
  ellipse(237, 469, 24, 9, "#4a3027");
  ellipse(286, 469, 25, 9, "#4a3027");
  ctx.fillStyle = "#71483a";
  ellipse(236, 466, 21, 6, "#71483a");
  ellipse(286, 466, 21, 6, "#71483a");

  // Cardigan body
  ctx.beginPath();
  ctx.moveTo(211, 320);
  ctx.quadraticCurveTo(231, 300, 256, 303);
  ctx.quadraticCurveTo(281, 299, 303, 322);
  ctx.lineTo(312, 413);
  ctx.quadraticCurveTo(257, 430, 202, 413);
  ctx.closePath();
  const coat = ctx.createLinearGradient(205, 310, 310, 420);
  coat.addColorStop(0, "#3e7196");
  coat.addColorStop(1, "#244b6b");
  ctx.fillStyle = coat; ctx.fill();
  ctx.strokeStyle = "#1d3d57"; ctx.lineWidth = 2; ctx.stroke();

  // White blouse
  ctx.fillStyle = "#fff8e9";
  ctx.beginPath();
  ctx.moveTo(238, 314); ctx.lineTo(256, 335); ctx.lineTo(275, 314);
  ctx.lineTo(273, 394); ctx.lineTo(238, 394); ctx.closePath(); ctx.fill();

  // Left arm toward BUY sign
  ctx.strokeStyle = "#2d5877"; ctx.lineWidth = 22; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(218, 333); ctx.quadraticCurveTo(185, 329, 161, 301); ctx.stroke();
  ctx.strokeStyle = "#edbd91"; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(165, 303); ctx.lineTo(155, 292); ctx.stroke();
  ellipse(153, 289, 10, 9, "#efc198");

  // Right arm toward RENT sign
  ctx.strokeStyle = "#2d5877"; ctx.lineWidth = 22;
  ctx.beginPath(); ctx.moveTo(294, 333); ctx.quadraticCurveTo(330, 329, 354, 301); ctx.stroke();
  ctx.strokeStyle = "#edbd91"; ctx.lineWidth = 13;
  ctx.beginPath(); ctx.moveTo(350, 304); ctx.lineTo(360, 290); ctx.stroke();
  ellipse(363, 287, 10, 9, "#efc198");

  // Neck
  ctx.fillStyle = "#efbd94";
  ctx.fillRect(244, 285, 25, 31);
  ctx.fillStyle = "#d89a73";
  ctx.beginPath(); ctx.moveTo(244,294); ctx.quadraticCurveTo(256,307,269,294); ctx.lineTo(269,315); ctx.lineTo(244,315); ctx.closePath(); ctx.fill();

  // Hair back
  ellipse(255, 247, 48, 57, "#5c3829");
  ellipse(215, 270, 18, 35, "#613b2b");
  ellipse(296, 270, 18, 35, "#613b2b");

  // Face
  ellipse(256, 254, 36, 43, "#f0be94");
  // Ears
  ellipse(220, 258, 7, 10, "#e8ae85");
  ellipse(292, 258, 7, 10, "#e8ae85");

  // Hair top and curls
  ctx.fillStyle = "#583526";
  ctx.beginPath();
  ctx.moveTo(220, 254);
  ctx.quadraticCurveTo(216, 205, 254, 198);
  ctx.quadraticCurveTo(293, 199, 293, 251);
  ctx.quadraticCurveTo(281, 228, 273, 224);
  ctx.quadraticCurveTo(253, 239, 226, 233);
  ctx.closePath(); ctx.fill();
  ellipse(225, 218, 14, 18, "#583526");
  ellipse(242, 207, 17, 17, "#583526");
  ellipse(267, 207, 18, 18, "#583526");
  ellipse(285, 220, 14, 19, "#583526");

  // Eyebrows
  ctx.strokeStyle = "#643a2b"; ctx.lineWidth = 2.5; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(237, 251); ctx.quadraticCurveTo(244, 247, 250, 251); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(263, 251); ctx.quadraticCurveTo(270, 247, 276, 251); ctx.stroke();

  // Eyes
  ellipse(244, 258, 3, 4, "#392c27");
  ellipse(269, 258, 3, 4, "#392c27");
  ellipse(243, 257, 1, 1, "#fff");
  ellipse(268, 257, 1, 1, "#fff");

  // Nose and cheerful smile
  ctx.strokeStyle = "#c88669"; ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.moveTo(257, 259); ctx.quadraticCurveTo(254, 268, 259, 269); ctx.stroke();
  ellipse(233, 271, 7, 4, "rgba(225,111,107,.35)");
  ellipse(279, 271, 7, 4, "rgba(225,111,107,.35)");
  ctx.beginPath();
  ctx.arc(256, 271, 12, 0.12, Math.PI - 0.12);
  ctx.strokeStyle = "#a94f4b"; ctx.lineWidth = 2.3; ctx.stroke();
  ctx.fillStyle = "#fffaf0";
  ctx.beginPath(); ctx.arc(256, 274, 7, 0, Math.PI); ctx.fill();

  // Necklace
  ctx.strokeStyle = "#d4a13a"; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.arc(256, 312, 16, 0.15, Math.PI - .15); ctx.stroke();
  ellipse(256, 326, 3.5, 4.5, "#e4b53b");

  // Coat lapels
  ctx.fillStyle = "#5289a6";
  ctx.beginPath(); ctx.moveTo(236,315); ctx.lineTo(256,337); ctx.lineTo(244,355); ctx.lineTo(226,325); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(276,315); ctx.lineTo(256,337); ctx.lineTo(268,355); ctx.lineTo(286,325); ctx.closePath(); ctx.fill();
}