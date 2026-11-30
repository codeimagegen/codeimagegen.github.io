async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.lineCap = "round";
  c.lineJoin = "round";

  const W = 512, H = 512;
  const path = (fn) => { c.beginPath(); fn(c); };
  const fill = (style, fn) => { path(fn); c.fillStyle = style; c.fill(); };
  const stroke = (style, width, fn) => { path(fn); c.strokeStyle = style; c.lineWidth = width; c.stroke(); };
  const ellipse = (x, y, rx, ry, style) => { c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.fillStyle = style; c.fill(); };
  const line = (x1, y1, x2, y2, style, width) => { c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.strokeStyle = style; c.lineWidth = width; c.stroke(); };

  const bg = c.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#b8d0d2");
  bg.addColorStop(0.52, "#d6c5aa");
  bg.addColorStop(1, "#8d735b");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  c.fillStyle = "rgba(255,235,184,.6)";
  c.beginPath();
  c.arc(78, 86, 55, 0, Math.PI * 2);
  c.fill();

  // distant trees and shrubs
  for (let i = 0; i < 18; i++) {
    const x = i * 34 - 20;
    const y = 245 + (i % 3) * 5;
    ellipse(x, y, 32 + (i % 2) * 8, 22 + (i % 4) * 5, i % 2 ? "#657b62" : "#71846b");
    line(x, y - 13, x + 2, 330, "#56664f", 4);
  }
  c.fillStyle = "rgba(40,48,36,.28)";
  c.fillRect(0, 276, W, 13);

  // ground
  const ground = c.createLinearGradient(0, 316, 0, 512);
  ground.addColorStop(0, "#9a8667");
  ground.addColorStop(1, "#503e31");
  c.fillStyle = ground;
  c.fillRect(0, 285, W, 227);

  for (let i = 0; i < 230; i++) {
    const x = Math.random() * W;
    const y = 292 + Math.random() * 220;
    const len = 1 + Math.random() * 6;
    line(x, y, x + (Math.random() - .5) * 3, y - len, `rgba(42,49,34,${.12 + Math.random() * .25})`, .7);
  }

  // lion shadow
  ellipse(255, 449, 152, 25, "rgba(28,22,17,.33)");

  // lion tail behind body
  stroke("#9b6636", 13, p => {
    p.moveTo(135, 352); p.bezierCurveTo(93, 350, 91, 387, 67, 378);
    p.bezierCurveTo(48, 370, 61, 344, 78, 349);
  });
  ellipse(74, 350, 12, 16, "#593b28");
  ellipse(73, 348, 7, 10, "#79492b");

  // body
  const body = c.createLinearGradient(115, 270, 310, 430);
  body.addColorStop(0, "#c9904e");
  body.addColorStop(.48, "#a96d38");
  body.addColorStop(1, "#70452d");
  fill(body, p => {
    p.moveTo(121, 307);
    p.bezierCurveTo(145, 266, 228, 267, 294, 292);
    p.bezierCurveTo(341, 309, 355, 369, 316, 408);
    p.bezierCurveTo(281, 443, 186, 445, 136, 407);
    p.bezierCurveTo(111, 388, 103, 334, 121, 307);
    p.closePath();
  });

  // body highlights
  stroke("rgba(231,171,92,.62)", 12, p => {
    p.moveTo(145, 310); p.bezierCurveTo(178, 286, 239, 290, 278, 315);
  });
  stroke("rgba(77,43,27,.45)", 5, p => {
    p.moveTo(130, 377); p.bezierCurveTo(177, 420, 265, 426, 311, 383);
  });

  // rear leg
  fill("#8b5730", p => {
    p.moveTo(150, 350); p.bezierCurveTo(128, 372, 130, 426, 136, 451);
    p.lineTo(174, 451); p.bezierCurveTo(178, 417, 188, 382, 190, 351);
    p.closePath();
  });
  fill("#5d3b29", p => {
    p.moveTo(134, 438); p.lineTo(177, 438); p.bezierCurveTo(179, 452, 170, 460, 145, 458);
    p.closePath();
  });

  // front legs
  fill("#b67a3d", p => {
    p.moveTo(247, 355); p.bezierCurveTo(246, 388, 241, 430, 238, 457);
    p.lineTo(270, 457); p.bezierCurveTo(278, 417, 281, 382, 282, 355);
    p.closePath();
  });
  fill("#9b6335", p => {
    p.moveTo(283, 351); p.bezierCurveTo(294, 387, 296, 426, 294, 456);
    p.lineTo(323, 456); p.bezierCurveTo(325, 411, 320, 374, 315, 344);
    p.closePath();
  });
  fill("#503525", p => { p.moveTo(237, 446); p.lineTo(272, 446); p.lineTo(274, 459); p.lineTo(237, 459); p.closePath(); });
  fill("#4a3024", p => { p.moveTo(292, 447); p.lineTo(324, 447); p.lineTo(325, 459); p.lineTo(292, 459); p.closePath(); });

  // mane silhouette
  const mane = c.createRadialGradient(337, 220, 28, 337, 220, 122);
  mane.addColorStop(0, "#80502c");
  mane.addColorStop(.65, "#513524");
  mane.addColorStop(1, "#30251e");
  fill(mane, p => {
    p.moveTo(316, 139); p.bezierCurveTo(340, 124, 374, 135, 385, 156);
    p.bezierCurveTo(407, 166, 411, 187, 399, 203);
    p.bezierCurveTo(425, 222, 407, 245, 391, 256);
    p.bezierCurveTo(401, 277, 381, 289, 360, 290);
    p.bezierCurveTo(344, 309, 320, 286, 306, 279);
    p.bezierCurveTo(283, 266, 287, 242, 293, 225);
    p.bezierCurveTo(273, 204, 290, 185, 306, 177);
    p.bezierCurveTo(297, 153, 305, 145, 316, 139);
    p.closePath();
  });

  // mane strands
  for (let i = 0; i < 34; i++) {
    const a = (i / 34) * Math.PI * 2;
    const x1 = 340 + Math.cos(a) * 65;
    const y1 = 215 + Math.sin(a) * 75;
    const x2 = 340 + Math.cos(a) * (75 + (i % 3) * 7);
    const y2 = 215 + Math.sin(a) * (86 + (i % 4) * 4);
    line(x1, y1, x2, y2, i % 2 ? "rgba(35,28,22,.65)" : "rgba(125,79,38,.55)", 2 + (i % 3));
  }

  // lion head
  const head = c.createLinearGradient(318, 150, 381, 260);
  head.addColorStop(0, "#e2a75a");
  head.addColorStop(.65, "#b9783c");
  head.addColorStop(1, "#704126");
  fill(head, p => {
    p.moveTo(321, 160); p.bezierCurveTo(343, 143, 376, 158, 383, 184);
    p.lineTo(378, 216); p.bezierCurveTo(373, 247, 349, 265, 329, 246);
    p.bezierCurveTo(313, 230, 310, 181, 321, 160); p.closePath();
  });
  // ears
  fill("#8b552d", p => { p.moveTo(322, 164); p.lineTo(317, 138); p.lineTo(337, 154); p.closePath(); });
  fill("#8b552d", p => { p.moveTo(363, 157); p.lineTo(380, 137); p.lineTo(379, 174); p.closePath(); });
  fill("#d18b52", p => { p.moveTo(322, 157); p.lineTo(320, 146); p.lineTo(332, 157); p.closePath(); });
  fill("#d18b52", p => { p.moveTo(366, 157); p.lineTo(376, 145); p.lineTo(375, 166); p.closePath(); });

  // muzzle
  ellipse(348, 220, 30, 24, "#d49a5d");
  ellipse(350, 215, 12, 8, "#39251c");
  fill("#f0c17e", p => { p.moveTo(337, 224); p.bezierCurveTo(344, 237, 363, 238, 370, 224); p.bezierCurveTo(360, 249, 341, 248, 337, 224); p.closePath(); });
  line(352, 220, 352, 235, "#4a2b20", 2);
  // eyes
  ellipse(332, 188, 8, 5, "#3b271d");
  ellipse(369, 188, 8, 5, "#3b271d");
  ellipse(334, 188, 2, 2, "#f2dc9a");
  ellipse(370, 188, 2, 2, "#f2dc9a");
  stroke("#4f3021", 3, p => { p.moveTo(324, 181); p.quadraticCurveTo(333, 175, 341, 180); p.moveTo(363, 180); p.quadraticCurveTo(373, 174, 381, 180); });
  // whiskers
  for (let i = 0; i < 3; i++) {
    line(338, 228 + i * 5, 288 - i * 3, 237 + i * 7, "rgba(239,210,164,.8)", 1);
    line(363, 228 + i * 4, 407 + i * 5, 235 + i * 7, "rgba(239,210,164,.8)", 1);
  }

  // chairs foreground
  function chair(x, y, s, tilt = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    c.shadowColor = "rgba(30,22,17,.3)";
    c.shadowBlur = 8;
    c.shadowOffsetY = 6;
    c.strokeStyle = "#3d3028";
    c.lineWidth = 6 * s;
    c.fillStyle = "#bd6c3b";
    c.fillRect(-35*s, -105*s, 70*s, 122*s);
    c.shadowColor = "transparent";
    // rounded top
    c.fillStyle = "#bd6c3b";
    c.beginPath(); c.arc(0, -105*s, 35*s, Math.PI, 0); c.fill();
    // striped upholstery
    const stripes = ["#c34c36", "#e0a34e", "#4f706d", "#e2b661", "#9c4033"];
    for (let i = 0; i < 5; i++) {
      c.fillStyle = stripes[i];
      c.fillRect(-35*s, (-91 + i*21)*s, 70*s, 12*s);
    }
    // lower seat panel
    c.fillStyle = "#d89756";
    c.fillRect(-40*s, 8*s, 80*s, 17*s);
    c.fillStyle = "#684532";
    c.fillRect(-38*s, 20*s, 76*s, 5*s);
    // trim
    c.strokeStyle = "#533d30"; c.lineWidth = 3*s;
    c.strokeRect(-35*s, -105*s, 70*s, 122*s);
    // legs
    c.strokeStyle = "#4b3529"; c.lineWidth = 8*s;
    line(-30*s, 23*s, -39*s, 92*s, "#4b3529", 8*s);
    line(30*s, 23*s, 39*s, 92*s, "#4b3529", 8*s);
    line(-35*s, 53*s, 34*s, 53*s, "#4b3529", 5*s);
    c.restore();
  }

  chair(73, 458, .84, -.025);
  chair(169, 472, .95, .015);
  chair(451, 470, .82, .035);

  // foreground grass blades
  for (let i = 0; i < 70; i++) {
    const x = Math.random() * W;
    const y = 500 + Math.random() * 12;
    line(x, y, x + (Math.random() - .5) * 9, y - 8 - Math.random() * 15, "rgba(39,46,28,.45)", 1);
  }

  // subtle warm vignette
  const vignette = c.createRadialGradient(256, 250, 170, 256, 260, 370);
  vignette.addColorStop(0, "rgba(255,220,150,0)");
  vignette.addColorStop(1, "rgba(30,24,18,.27)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);
}