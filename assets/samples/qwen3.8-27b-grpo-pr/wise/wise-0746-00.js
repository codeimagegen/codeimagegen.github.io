async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 1024, H = 1024;
  canvas.width = W;
  canvas.height = H;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const w = 512, h = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#b9d2df");
  sky.addColorStop(0.48, "#dce8ec");
  sky.addColorStop(1, "#f4f7f5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, w, h);

  // Soft distant aurora / cloud bands
  ctx.save();
  ctx.globalAlpha = 0.22;
  ctx.filter = "blur(18px)";
  ctx.fillStyle = "#a8c8cf";
  ctx.beginPath();
  ctx.ellipse(110, 105, 150, 38, -0.12, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#eef7f7";
  ctx.beginPath();
  ctx.ellipse(390, 145, 190, 45, 0.08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Distant snow hills
  ctx.fillStyle = "#d5e3e7";
  ctx.beginPath();
  ctx.moveTo(0, 278);
  ctx.quadraticCurveTo(75, 225, 155, 270);
  ctx.quadraticCurveTo(245, 205, 335, 267);
  ctx.quadraticCurveTo(425, 215, 512, 260);
  ctx.lineTo(512, 365);
  ctx.lineTo(0, 365);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#eaf1f1";
  ctx.beginPath();
  ctx.moveTo(0, 305);
  ctx.quadraticCurveTo(90, 260, 180, 307);
  ctx.quadraticCurveTo(290, 250, 390, 302);
  ctx.quadraticCurveTo(455, 275, 512, 295);
  ctx.lineTo(512, 390);
  ctx.lineTo(0, 390);
  ctx.closePath();
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 290, 0, 512);
  ground.addColorStop(0, "#f7faf8");
  ground.addColorStop(1, "#dce8e9");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 290, w, 222);

  // Snow shadows and wind streaks
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = "#a9c2c9";
  ctx.lineWidth = 2;
  for (let i = 0; i < 35; i++) {
    const y = rnd(330, 510), x = rnd(-30, 460);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 35, y - rnd(2, 10), x + rnd(60, 140), y + rnd(-3, 5));
    ctx.stroke();
  }
  ctx.restore();

  // Fox tail behind body
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(275, 365);
  ctx.bezierCurveTo(345, 330, 421, 347, 442, 397);
  ctx.bezierCurveTo(458, 434, 421, 466, 370, 458);
  ctx.bezierCurveTo(323, 451, 292, 425, 263, 400);
  ctx.closePath();
  const tail = ctx.createLinearGradient(275, 350, 430, 455);
  tail.addColorStop(0, "#d8d4cd");
  tail.addColorStop(0.55, "#f5f3ed");
  tail.addColorStop(1, "#c4c9c8");
  ctx.fillStyle = tail;
  ctx.fill();
  ctx.strokeStyle = "#a9b2b2";
  ctx.lineWidth = 2;
  ctx.stroke();

  // tail fur strokes
  ctx.clip();
  for (let i = 0; i < 90; i++) {
    const x = rnd(285, 435), y = rnd(355, 450);
    ctx.strokeStyle = Math.random() < 0.5 ? "rgba(255,255,252,.7)" : "rgba(150,160,160,.25)";
    ctx.lineWidth = rnd(0.5, 1.8);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rnd(8, 22), y + rnd(-8, 8), x + rnd(18, 35), y + rnd(-4, 10));
    ctx.stroke();
  }
  ctx.restore();

  // Fox body
  ctx.beginPath();
  ctx.moveTo(157, 315);
  ctx.bezierCurveTo(166, 267, 218, 244, 276, 258);
  ctx.bezierCurveTo(337, 273, 365, 326, 348, 383);
  ctx.bezierCurveTo(335, 428, 286, 451, 218, 438);
  ctx.bezierCurveTo(164, 428, 137, 382, 157, 315);
  ctx.closePath();
  const body = ctx.createRadialGradient(235, 300, 25, 255, 345, 150);
  body.addColorStop(0, "#ffffff");
  body.addColorStop(0.55, "#eeeDE7");
  body.addColorStop(1, "#b9c2c2");
  ctx.fillStyle = body;
  ctx.fill();
  ctx.strokeStyle = "#9eabad";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Body fur texture
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(250, 345, 100, 92, 0, 0, Math.PI * 2);
  ctx.clip();
  for (let i = 0; i < 220; i++) {
    const x = rnd(150, 350), y = rnd(260, 435);
    ctx.strokeStyle = Math.random() < 0.65 ? "rgba(255,255,255,.72)" : "rgba(130,145,148,.22)";
    ctx.lineWidth = rnd(0.5, 1.6);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + rnd(-5, 8), y + rnd(4, 12), x + rnd(-4, 12), y + rnd(10, 22));
    ctx.stroke();
  }
  ctx.restore();

  // Rear leg
  ctx.beginPath();
  ctx.moveTo(285, 390);
  ctx.bezierCurveTo(310, 397, 326, 421, 318, 454);
  ctx.lineTo(292, 458);
  ctx.bezierCurveTo(282, 440, 278, 421, 285, 390);
  ctx.fillStyle = "#d9dcda";
  ctx.fill();
  ctx.strokeStyle = "#9da9aa";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Front leg
  ctx.beginPath();
  ctx.moveTo(190, 378);
  ctx.bezierCurveTo(180, 405, 181, 438, 174, 461);
  ctx.lineTo(204, 462);
  ctx.bezierCurveTo(214, 432, 218, 405, 218, 383);
  ctx.closePath();
  const leg = ctx.createLinearGradient(180, 380, 210, 465);
  leg.addColorStop(0, "#f3f3ee");
  leg.addColorStop(1, "#aebbbc");
  ctx.fillStyle = leg;
  ctx.fill();
  ctx.strokeStyle = "#94a2a4";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Paws
  ctx.fillStyle = "#737d7f";
  ctx.beginPath();
  ctx.ellipse(188, 462, 18, 6, -0.08, 0, Math.PI * 2);
  ctx.ellipse(305, 457, 18, 6, 0.05, 0, Math.PI * 2);
  ctx.fill();

  // Neck ruff
  ctx.beginPath();
  ctx.moveTo(151, 302);
  ctx.bezierCurveTo(137, 325, 151, 360, 181, 372);
  ctx.bezierCurveTo(207, 383, 237, 365, 245, 337);
  ctx.bezierCurveTo(224, 348, 181, 344, 151, 302);
  ctx.closePath();
  ctx.fillStyle = "#faf9f4";
  ctx.fill();
  ctx.strokeStyle = "#aeb7b7";
  ctx.lineWidth = 1.5;
  ctx.stroke();

  // Head
  ctx.beginPath();
  ctx.moveTo(139, 225);
  ctx.lineTo(143, 158);
  ctx.bezierCurveTo(146, 143, 158, 145, 169, 160);
  ctx.lineTo(198, 201);
  ctx.bezierCurveTo(220, 190, 246, 195, 260, 215);
  ctx.bezierCurveTo(274, 237, 263, 273, 239, 291);
  ctx.bezierCurveTo(211, 313, 166, 299, 148, 273);
  ctx.bezierCurveTo(137, 257, 135, 240, 139, 225);
  ctx.closePath();
  const head = ctx.createRadialGradient(185, 215, 15, 195, 245, 90);
  head.addColorStop(0, "#ffffff");
  head.addColorStop(0.6, "#eeeDE8");
  head.addColorStop(1, "#b8c1c1");
  ctx.fillStyle = head;
  ctx.fill();
  ctx.strokeStyle = "#919da0";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Ear inner
  ctx.beginPath();
  ctx.moveTo(148, 164);
  ctx.lineTo(151, 218);
  ctx.lineTo(184, 202);
  ctx.closePath();
  ctx.fillStyle = "#667276";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(153, 170);
  ctx.lineTo(155, 207);
  ctx.lineTo(176, 199);
  ctx.closePath();
  ctx.fillStyle = "#d8c8c2";
  ctx.fill();

  // Forehead dark mask
  ctx.beginPath();
  ctx.moveTo(177, 207);
  ctx.bezierCurveTo(190, 196, 211, 198, 220, 213);
  ctx.bezierCurveTo(226, 225, 218, 242, 207, 250);
  ctx.bezierCurveTo(195, 244, 184, 231, 177, 207);
  ctx.closePath();
  ctx.fillStyle = "#697477";
  ctx.fill();

  // White cheek blaze
  ctx.beginPath();
  ctx.moveTo(194, 244);
  ctx.bezierCurveTo(207, 237, 224, 242, 235, 255);
  ctx.bezierCurveTo(231, 280, 211, 291, 188, 282);
  ctx.bezierCurveTo(184, 268, 186, 254, 194, 244);
  ctx.closePath();
  ctx.fillStyle = "#faf9f4";
  ctx.fill();

  // Muzzle
  ctx.beginPath();
  ctx.moveTo(143, 244);
  ctx.bezierCurveTo(153, 232, 177, 235, 190, 250);
  ctx.bezierCurveTo(194, 266, 181, 280, 162, 278);
  ctx.bezierCurveTo(147, 275, 137, 261, 143, 244);
  ctx.closePath();
  ctx.fillStyle = "#f7f6f1";
  ctx.fill();
  ctx.strokeStyle = "#a5afb0";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Eye
  ctx.beginPath();
  ctx.ellipse(184, 228, 7, 5, -0.15, 0, Math.PI * 2);
  ctx.fillStyle = "#1d292d";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(186, 226.5, 1.8, 0, Math.PI * 2);
  ctx.fillStyle = "#ffffff";
  ctx.fill();

  // Nose
  ctx.beginPath();
  ctx.ellipse(143, 253, 7, 5, -0.25, 0, Math.PI * 2);
  ctx.fillStyle = "#202b2e";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(141, 251.5, 1.5, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(255,255,255,.7)";
  ctx.fill();

  // Mouth
  ctx.strokeStyle = "#596568";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(150, 260);
  ctx.quadraticCurveTo(158, 265, 166, 262);
  ctx.stroke();

  // Head fur highlights
  ctx.save();
  ctx.globalAlpha = 0.65;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1;
  for (let i = 0; i < 45; i++) {
    const x = rnd(145, 245), y = rnd(190, 290);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(3, 12), y + rnd(2, 9));
    ctx.stroke();
  }
  ctx.restore();

  // Falling snow
  ctx.save();
  for (let i = 0; i < 110; i++) {
    const x = rnd(0, 512), y = rnd(0, 512);
    const r = rnd(0.4, 2.2);
    ctx.globalAlpha = rnd(0.25, 0.8);
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Foreground snowbank
  ctx.fillStyle = "rgba(255,255,255,.72)";
  ctx.beginPath();
  ctx.moveTo(0, 478);
  ctx.quadraticCurveTo(90, 455, 175, 478);
  ctx.quadraticCurveTo(280, 498, 380, 470);
  ctx.quadraticCurveTo(455, 452, 512, 475);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();
}