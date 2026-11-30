async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 87431;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const W = 512, H = 512;

  function path(points, close = true) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    if (close) ctx.closePath();
  }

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

  function furStroke(x1, y1, x2, y2, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.quadraticCurveTo((x1 + x2) / 2 + (rand() - .5) * 4, (y1 + y2) / 2 + (rand() - .5) * 4, x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 350);
  sky.addColorStop(0, "#b8d4e3");
  sky.addColorStop(.45, "#dceaf0");
  sky.addColorStop(1, "#f4f8fa");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Distant aurora-like glow
  const glow = ctx.createRadialGradient(270, 90, 10, 270, 90, 280);
  glow.addColorStop(0, "rgba(255,255,255,.55)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 300);

  // Distant tree line
  ctx.fillStyle = "rgba(104,137,151,.22)";
  for (let i = -10; i < 530; i += 14) {
    const h = 18 + rand() * 45;
    const x = i, base = 278 + rand() * 12;
    ctx.beginPath();
    ctx.moveTo(x, base);
    ctx.lineTo(x + 7, base - h);
    ctx.lineTo(x + 14, base);
    ctx.fill();
  }

  // Snow ground
  const ground = ctx.createLinearGradient(0, 260, 0, 512);
  ground.addColorStop(0, "#f8fbfc");
  ground.addColorStop(.5, "#e8f1f5");
  ground.addColorStop(1, "#c9dce5");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, W, H - 270);

  // Snow drifts
  ctx.fillStyle = "rgba(255,255,255,.85)";
  ctx.beginPath();
  ctx.moveTo(0, 330);
  ctx.bezierCurveTo(80, 290, 145, 325, 220, 345);
  ctx.bezierCurveTo(310, 370, 390, 300, 512, 325);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  ctx.fillStyle = "rgba(164,194,208,.25)";
  ctx.beginPath();
  ctx.moveTo(0, 420);
  ctx.bezierCurveTo(100, 380, 180, 430, 270, 415);
  ctx.bezierCurveTo(370, 398, 430, 425, 512, 405);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.fill();

  // Fox shadow
  ellipse(270, 425, 145, 22, "rgba(77,111,128,.22)");
  ellipse(275, 430, 105, 12, "rgba(65,95,110,.14)");

  // Tail behind body, large curled white plume
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(177, 355);
  ctx.bezierCurveTo(115, 330, 65, 350, 55, 397);
  ctx.bezierCurveTo(45, 442, 92, 465, 145, 447);
  ctx.bezierCurveTo(185, 434, 207, 405, 220, 378);
  ctx.bezierCurveTo(205, 370, 192, 362, 177, 355);
  ctx.closePath();
  const tailGrad = ctx.createLinearGradient(65, 350, 210, 445);
  tailGrad.addColorStop(0, "#ffffff");
  tailGrad.addColorStop(.55, "#eef4f6");
  tailGrad.addColorStop(1, "#c8d8df");
  ctx.fillStyle = tailGrad;
  ctx.fill();
  ctx.restore();

  // Tail tip
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(55, 397);
  ctx.bezierCurveTo(48, 425, 72, 451, 108, 451);
  ctx.bezierCurveTo(91, 430, 91, 407, 108, 382);
  ctx.bezierCurveTo(87, 382, 70, 388, 55, 397);
  ctx.closePath();
  ctx.fillStyle = "#d8e4e9";
  ctx.fill();
  ctx.restore();

  // Body
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(167, 302);
  ctx.bezierCurveTo(190, 267, 247, 252, 302, 270);
  ctx.bezierCurveTo(350, 285, 382, 325, 378, 375);
  ctx.bezierCurveTo(375, 414, 344, 438, 285, 440);
  ctx.bezierCurveTo(220, 442, 168, 420, 157, 378);
  ctx.bezierCurveTo(150, 350, 153, 322, 167, 302);
  ctx.closePath();
  const bodyGrad = ctx.createLinearGradient(180, 270, 350, 440);
  bodyGrad.addColorStop(0, "#ffffff");
  bodyGrad.addColorStop(.45, "#f3f7f8");
  bodyGrad.addColorStop(1, "#c4d5dc");
  ctx.fillStyle = bodyGrad;
  ctx.fill();
  ctx.restore();

  // Rear leg
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(315, 375);
  ctx.bezierCurveTo(345, 378, 365, 397, 360, 425);
  ctx.lineTo(354, 449);
  ctx.bezierCurveTo(344, 456, 321, 454, 315, 447);
  ctx.lineTo(322, 414);
  ctx.closePath();
  ctx.fillStyle = "#dce8ec";
  ctx.fill();
  ctx.restore();

  // Front legs
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(218, 365);
  ctx.bezierCurveTo(237, 365, 247, 382, 244, 410);
  ctx.lineTo(240, 449);
  ctx.bezierCurveTo(232, 457, 211, 456, 207, 449);
  ctx.lineTo(214, 407);
  ctx.closePath();
  ctx.fillStyle = "#edf4f6";
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(267, 370);
  ctx.bezierCurveTo(286, 368, 296, 385, 291, 414);
  ctx.lineTo(287, 451);
  ctx.bezierCurveTo(278, 458, 258, 456, 254, 449);
  ctx.lineTo(263, 408);
  ctx.closePath();
  ctx.fillStyle = "#d9e5ea";
  ctx.fill();
  ctx.restore();

  // Paws
  ellipse(225, 450, 20, 7, "#b9cbd3");
  ellipse(273, 451, 20, 7, "#b2c6cf");
  ellipse(337, 449, 22, 7, "#aabdc7");

  // Neck ruff
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(177, 285);
  ctx.bezierCurveTo(190, 250, 225, 235, 263, 247);
  ctx.bezierCurveTo(290, 255, 307, 280, 302, 310);
  ctx.bezierCurveTo(280, 330, 237, 337, 195, 316);
  ctx.closePath();
  ctx.fillStyle = "#fafcfc";
  ctx.fill();
  ctx.restore();

  // Head
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(177, 278);
  ctx.bezierCurveTo(168, 247, 177, 207, 204, 184);
  ctx.bezierCurveTo(228, 163, 270, 164, 294, 185);
  ctx.bezierCurveTo(319, 207, 322, 247, 304, 278);
  ctx.bezierCurveTo(287, 307, 247, 320, 211, 304);
  ctx.bezierCurveTo(194, 297, 183, 289, 177, 278);
  ctx.closePath();
  const headGrad = ctx.createRadialGradient(240, 215, 15, 245, 245, 90);
  headGrad.addColorStop(0, "#ffffff");
  headGrad.addColorStop(.65, "#f0f5f7");
  headGrad.addColorStop(1, "#c6d7de");
  ctx.fillStyle = headGrad;
  ctx.fill();
  ctx.restore();

  // Ears
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(190, 207);
  ctx.lineTo(194, 143);
  ctx.bezierCurveTo(196, 132, 204, 130, 211, 140);
  ctx.lineTo(237, 181);
  ctx.closePath();
  ctx.fillStyle = "#e8eff2";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(198, 188);
  ctx.lineTo(200, 151);
  ctx.lineTo(226, 184);
  ctx.closePath();
  ctx.fillStyle = "#8e9fa8";
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.moveTo(267, 181);
  ctx.lineTo(294, 137);
  ctx.bezierCurveTo(301, 128, 309, 133, 309, 145);
  ctx.lineTo(307, 211);
  ctx.closePath();
  ctx.fillStyle = "#e5edf1";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(278, 181);
  ctx.lineTo(298, 148);
  ctx.lineTo(299, 198);
  ctx.closePath();
  ctx.fillStyle = "#8799a3";
  ctx.fill();
  ctx.restore();

  // Face mask and muzzle
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(207, 238);
  ctx.bezierCurveTo(220, 220, 239, 218, 253, 232);
  ctx.bezierCurveTo(267, 218, 288, 222, 300, 241);
  ctx.bezierCurveTo(294, 270, 276, 286, 253, 289);
  ctx.bezierCurveTo(228, 287, 211, 270, 207, 238);
  ctx.closePath();
  ctx.fillStyle = "#d8e3e8";
  ctx.fill();
  ctx.restore();

  // White cheek patches
  ellipse(218, 263, 22, 17, "#fafcfc", -.25);
  ellipse(282, 263, 22, 17, "#fafcfc", .25);

  // Eyes
  ellipse(224, 238, 7, 5, "#26343b", -.1);
  ellipse(278, 238, 7, 5, "#26343b", .1);
  ellipse(222, 236, 2, 1.5, "#ffffff");
  ellipse(276, 236, 2, 1.5, "#ffffff");

  // Nose
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(244, 263);
  ctx.quadraticCurveTo(253, 257, 262, 263);
  ctx.quadraticCurveTo(258, 273, 253, 274);
  ctx.quadraticCurveTo(247, 272, 244, 263);
  ctx.closePath();
  ctx.fillStyle = "#1d2930";
  ctx.fill();
  ctx.restore();
  ellipse(251, 263, 2, 1, "rgba(255,255,255,.6)");

  // Mouth
  ctx.strokeStyle = "rgba(55,70,78,.65)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(253, 273);
  ctx.quadraticCurveTo(252, 280, 246, 282);
  ctx.moveTo(253, 273);
  ctx.quadraticCurveTo(256, 280, 262, 281);
  ctx.stroke();

  // Fur texture on body and head
  for (let i = 0; i < 420; i++) {
    const x = 160 + rand() * 220;
    const y = 180 + rand() * 265;
    const dx = (x - 255) / 115;
    const dy = (y - 320) / 145;
    if (dx * dx + dy * dy > 1.35) continue;

    const len = 3 + rand() * 10;
    const color = rand() < .55 ? "rgba(255,255,255,.55)" : "rgba(125,157,171,.22)";
    furStroke(x, y, x + (rand() - .5) * 3, y + len, color, .45 + rand() * .8, .7);
  }

  // Tail fur strands
  for (let i = 0; i < 130; i++) {
    const x = 65 + rand() * 135;
    const y = 355 + rand() * 85;
    if (((x - 130) / 75) ** 2 + ((y - 400) / 50) ** 2 > 1.4) continue;
    furStroke(x, y, x - 8 - rand() * 10, y + 4 + rand() * 8, rand() < .7 ? "rgba(255,255,255,.7)" : "rgba(145,174,188,.3)", .5 + rand() * .7);
  }

  // Falling snow
  for (let i = 0; i < 145; i++) {
    const x = rand() * W;
    const y = rand() * H;
    const r = .3 + rand() * 1.8;
    ctx.globalAlpha = .25 + rand() * .6;
    ellipse(x, y, r, r, "#ffffff");
  }
  ctx.globalAlpha = 1;

  // Foreground snow crystals
  for (let i = 0; i < 35; i++) {
    const x = rand() * W, y = 280 + rand() * 230;
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = .6;
    ctx.beginPath();
    ctx.moveTo(x - 2, y);
    ctx.lineTo(x + 2, y);
    ctx.moveTo(x, y - 2);
    ctx.lineTo(x, y + 2);
    ctx.stroke();
  }
}