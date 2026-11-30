async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d8c7ad";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function path(points, fill, stroke = null, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function limb(points, color, width, shade) {
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "rgba(70,35,21,.20)";
    ctx.lineWidth = width + 3;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.stroke();

    if (shade) {
      ctx.strokeStyle = shade;
      ctx.lineWidth = Math.max(1, width * .28);
      ctx.beginPath();
      ctx.moveTo(points[0][0] - 2, points[0][1] - 2);
      for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0] - 2, points[i][1] - 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Walls and ceiling
  const wall = ctx.createLinearGradient(0, 0, 0, 320);
  wall.addColorStop(0, "#eee6d8");
  wall.addColorStop(.58, "#e7dac8");
  wall.addColorStop(1, "#d8c5a8");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 330);

  const ceiling = ctx.createLinearGradient(0, 0, 0, 80);
  ceiling.addColorStop(0, "#f4eee3");
  ceiling.addColorStop(1, "#e5d9c5");
  ctx.fillStyle = ceiling;
  ctx.fillRect(0, 0, W, 76);

  // Ceiling shadow / wall seam
  ctx.fillStyle = "rgba(128,103,75,.14)";
  ctx.fillRect(0, 76, W, 4);
  ctx.fillStyle = "rgba(255,255,255,.42)";
  ctx.fillRect(0, 79, W, 3);

  // Soft overhead light
  const light = ctx.createRadialGradient(254, 61, 12, 254, 61, 245);
  light.addColorStop(0, "rgba(255,250,226,.55)");
  light.addColorStop(1, "rgba(255,250,226,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, 260);

  // Floor
  const floor = ctx.createLinearGradient(0, 292, 0, H);
  floor.addColorStop(0, "#b98955");
  floor.addColorStop(.38, "#a97543");
  floor.addColorStop(1, "#8d5d36");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 290, W, H - 290);

  // Floor perspective planks
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, 290, W, H - 290);
  ctx.clip();

  for (let y = 300; y < 512; y += 31) {
    ctx.strokeStyle = "rgba(72,42,22,.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(W, y + 4);
    ctx.stroke();

    ctx.strokeStyle = "rgba(245,190,126,.12)";
    ctx.beginPath();
    ctx.moveTo(0, y + 2);
    ctx.lineTo(W, y + 5);
    ctx.stroke();
  }

  for (let x = -180; x < 700; x += 67) {
    ctx.strokeStyle = "rgba(65,39,22,.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(256, 290);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }

  // Fine floor grain
  for (let i = 0; i < 70; i++) {
    const x = (i * 83) % 512;
    const y = 300 + ((i * 47) % 210);
    ctx.strokeStyle = i % 3 ? "rgba(240,179,105,.13)" : "rgba(64,37,20,.12)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 14 + (i % 4) * 4, y + (i % 2) * 2);
    ctx.stroke();
  }
  ctx.restore();

  // Contact shadows
  ctx.save();
  ctx.filter = "blur(8px)";
  ellipse(258, 407, 164, 29, "rgba(48,27,16,.28)", -.03);
  ellipse(390, 421, 115, 22, "rgba(48,27,16,.27)", -.12);
  ctx.restore();

  // Rear arm, left side, reaching backward
  ctx.save();
  ctx.translate(0, 0);
  limb([[130, 265], [104, 286], [87, 316], [67, 346]], "#9d603b", 22, "#74452e");

  // left hand and fingers
  limb([[68, 345], [57, 351], [45, 358]], "#a56b46", 14, "#78462f");
  limb([[66, 350], [53, 359], [42, 369]], "#a96d48", 10, "#79472f");
  limb([[63, 353], [47, 360], [36, 370]], "#a96d48", 10, "#79472f");
  limb([[62, 355], [43, 358], [31, 365]], "#a96d48", 10, "#79472f");
  ctx.restore();

  // Right arm, reaching backward
  limb([[376, 266], [405, 282], [431, 311], [449, 340]], "#a8663f", 23, "#75452e");
  limb([[448, 339], [463, 346], [477, 354]], "#a86b47", 14, "#79482f");
  limb([[451, 341], [463, 352], [470, 364]], "#a66a45", 10, "#79462f");
  limb([[454, 342], [468, 349], [481, 351]], "#a76b45", 10, "#79462f");
  limb([[456, 343], [470, 353], [475, 368]], "#a66a45", 10, "#79462f");

  // Back torso / shoulders
  const backTorso = ctx.createLinearGradient(205, 190, 318, 320);
  backTorso.addColorStop(0, "#b8764e");
  backTorso.addColorStop(.5, "#a96341");
  backTorso.addColorStop(1, "#8b4f34");
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(202, 184);
  ctx.bezierCurveTo(224, 169, 280, 171, 314, 193);
  ctx.bezierCurveTo(334, 218, 337, 267, 320, 315);
  ctx.bezierCurveTo(287, 334, 227, 327, 195, 304);
  ctx.bezierCurveTo(188, 259, 184, 216, 202, 184);
  ctx.closePath();
  ctx.fillStyle = backTorso;
  ctx.fill();

  // neckline shadow
  ctx.strokeStyle = "rgba(70,38,27,.35)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(221, 181);
  ctx.quadraticCurveTo(249, 202, 280, 182);
  ctx.stroke();

  // shirt subtle highlights
  ctx.fillStyle = "rgba(230,157,105,.18)";
  ctx.beginPath();
  ctx.moveTo(218, 194);
  ctx.quadraticCurveTo(251, 211, 278, 200);
  ctx.lineTo(292, 302);
  ctx.quadraticCurveTo(254, 281, 214, 302);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Left leg bent toward viewer
  limb([[232, 292], [205, 327], [184, 365], [151, 408]], "#9c6041", 47, "#75452f");
  limb([[230, 293], [204, 329], [180, 369], [151, 409]], "#b6754e", 42, "#855038");

  // left knee highlight
  ellipse(187, 365, 27, 28, "rgba(199,124,77,.34)", -.22);
  ellipse(185, 367, 17, 19, "#c17d50", -.22);

  // Left foot pointing outward
  limb([[151, 408], [124, 418], [93, 427], [65, 428]], "#a66846", 33, "#77462f");
  limb([[151, 407], [124, 417], [93, 426], [64, 427]], "#bb7850", 27, "#844d32");

  // left toes
  limb([[65, 427], [54, 428], [43, 434]], "#a86b48", 7, "#73412e");
  limb([[63, 426], [52, 421], [41, 423]], "#aa6c49", 7, "#73412e");
  limb([[63, 425], [52, 416], [41, 418]], "#aa6c49", 7, "#73412e");
  limb([[70, 427], [59, 431], [48, 437]], "#a86b48", 7, "#73412e");

  // Right leg extended
  limb([[273, 300], [311, 337], [350, 366], [402, 384]], "#a96746", 51, "#75452e");
  limb([[273, 301], [313, 339], [354, 369], [405, 388]], "#bd7b52", 45, "#8a5238");

  // right knee
  ellipse(350, 369, 31, 29, "rgba(191,116,71,.35)", -.15);
  ellipse(350, 369, 19, 20, "#d18b5d", -.15);

  // right foot and toes pointing right
  limb([[402, 384], [438, 390], [473, 391], [493, 383]], "#ad6d4a", 35, "#75452e");
  limb([[402, 383], [438, 389], [473, 390], [493, 383]], "#c38056", 29, "#875037");
  limb([[491, 383], [500, 376], [507, 379]], "#bc7951", 8, "#78442e");
  limb([[492, 383], [501, 388], [508, 390]], "#bc7951", 8, "#78442e");
  limb([[490, 382], [501, 374], [506, 376]], "#bc7951", 8, "#78442e");

  // Neck
  ctx.fillStyle = "#b46f48";
  ctx.fillRect(239, 147, 36, 44);
  ctx.fillStyle = "rgba(80,42,29,.26)";
  ctx.fillRect(247, 149, 20, 41);

  // Head
  const skin = ctx.createRadialGradient(252, 101, 14, 253, 122, 57);
  skin.addColorStop(0, "#d38a5c");
  skin.addColorStop(.65, "#b86e49");
  skin.addColorStop(1, "#884c35");
  ellipse(255, 118, 44, 55, skin, -.08);

  // Ear
  ellipse(215, 121, 11, 18, "#a96343", -.18);
  ellipse(216, 122, 6, 10, "#75422f", -.18);

  // Hair
  ctx.fillStyle = "#402d28";
  ctx.beginPath();
  ctx.moveTo(216, 111);
  ctx.quadraticCurveTo(215, 58, 256, 54);
  ctx.quadraticCurveTo(299, 57, 302, 110);
  ctx.bezierCurveTo(290, 98, 278, 94, 265, 92);
  ctx.bezierCurveTo(244, 100, 232, 100, 216, 111);
  ctx.closePath();
  ctx.fill();

  // Hair texture
  ctx.strokeStyle = "rgba(235,185,134,.18)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo(221 + i * 3, 82 + Math.sin(i) * 3);
    ctx.quadraticCurveTo(255 + (i % 4) * 4, 65, 286 + i, 82);
    ctx.stroke();
  }

  // Face direction: eyes looking upward and left
  ctx.save();
  ctx.translate(239, 111);
  ctx.rotate(-.25);
  ellipse(9, -2, 6, 3, "#f6d3ad");
  ellipse(9, -2, 2, 2, "#3b302b");
  ctx.restore();

  // Brow and nose in concentrated upward gaze
  ctx.strokeStyle = "rgba(72,37,29,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(231, 100);
  ctx.quadraticCurveTo(240, 95, 248, 101);
  ctx.stroke();

  ctx.strokeStyle = "rgba(104,49,36,.65)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(264, 106);
  ctx.quadraticCurveTo(256, 122, 266, 126);
  ctx.stroke();

  // Mouth, relaxed and focused
  ctx.strokeStyle = "rgba(76,35,30,.65)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(252, 145);
  ctx.quadraticCurveTo(262, 150, 271, 145);
  ctx.stroke();

  // Facial light
  ctx.fillStyle = "rgba(255,191,135,.16)";
  ellipse(269, 120, 14, 22, "rgba(255,190,133,.16)", -.2);

  // Skin shadows and natural contours
  ctx.strokeStyle = "rgba(82,43,31,.18)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(276, 111);
  ctx.quadraticCurveTo(290, 116, 294, 125);
  ctx.stroke();

  // Floor contact accents
  ctx.strokeStyle = "rgba(54,30,19,.24)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(59, 432);
  ctx.quadraticCurveTo(95, 436, 126, 429);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(458, 397);
  ctx.quadraticCurveTo(486, 397, 498, 386);
  ctx.stroke();

  // Subtle photographic vignette
  const vignette = ctx.createRadialGradient(256, 235, 170, 256, 256, 370);
  vignette.addColorStop(0, "rgba(30,18,10,0)");
  vignette.addColorStop(1, "rgba(30,18,10,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}