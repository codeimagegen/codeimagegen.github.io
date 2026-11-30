async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#dcebf1;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const TAU = Math.PI * 2;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = sw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  }

  function line(points, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 340);
  sky.addColorStop(0, "#8fc7df");
  sky.addColorStop(0.6, "#c8e2e5");
  sky.addColorStop(1, "#f1d6a5");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 350);

  // Soft clouds
  ctx.globalAlpha = 0.5;
  ellipse(88, 74, 53, 13, "#fff");
  ellipse(122, 70, 37, 17, "#fff");
  ellipse(390, 105, 66, 15, "#fff");
  ellipse(429, 100, 38, 19, "#fff");
  ctx.globalAlpha = 1;

  // Distant trees
  for (let x = -10; x < 530; x += 22) {
    const h = 28 + ((x * 17) % 25);
    ctx.fillStyle = "#759d71";
    ctx.fillRect(x + 9, 196 - h, 5, h + 35);
    ellipse(x, 188 - h, 20, 28, "#6e9d76");
    ellipse(x + 17, 195 - h, 18, 24, "#79a77b");
  }
  ctx.fillStyle = "#607f68";
  ctx.fillRect(0, 224, 512, 34);

  // Road
  const road = ctx.createLinearGradient(0, 245, 0, 512);
  road.addColorStop(0, "#788487");
  road.addColorStop(1, "#343b40");
  ctx.fillStyle = road;
  ctx.beginPath();
  ctx.moveTo(0, 245);
  ctx.lineTo(512, 245);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Road edge and lane markings
  ctx.fillStyle = "#d6b45d";
  ctx.fillRect(0, 247, 512, 5);
  ctx.globalAlpha = 0.7;
  for (let x = -30; x < 530; x += 88) {
    ctx.save();
    ctx.translate(x, 382);
    ctx.rotate(-0.12);
    ctx.fillRect(0, 0, 52, 5);
    ctx.restore();
  }
  ctx.globalAlpha = 1;

  function drawCar(x, y, s, body, dark, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    // Shadow
    ctx.globalAlpha = 0.35;
    ellipse(78, 61, 80, 10, "#111");
    ctx.globalAlpha = 1;

    // Body silhouette
    const bodyGrad = ctx.createLinearGradient(0, 18, 0, 64);
    bodyGrad.addColorStop(0, body);
    bodyGrad.addColorStop(0.55, dark);
    bodyGrad.addColorStop(1, "#1e2529");
    ctx.fillStyle = bodyGrad;
    ctx.strokeStyle = "#1c2428";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(3, 48);
    ctx.lineTo(8, 30);
    ctx.quadraticCurveTo(13, 25, 28, 23);
    ctx.lineTo(47, 10);
    ctx.quadraticCurveTo(56, 4, 83, 5);
    ctx.lineTo(111, 9);
    ctx.quadraticCurveTo(123, 13, 133, 27);
    ctx.lineTo(151, 32);
    ctx.quadraticCurveTo(160, 36, 162, 46);
    ctx.lineTo(159, 57);
    ctx.quadraticCurveTo(150, 63, 12, 63);
    ctx.quadraticCurveTo(4, 60, 3, 48);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Window area
    const glass = ctx.createLinearGradient(0, 8, 0, 29);
    glass.addColorStop(0, "#bfe1e7");
    glass.addColorStop(0.45, "#527884");
    glass.addColorStop(1, "#263e49");
    ctx.fillStyle = glass;
    ctx.strokeStyle = "#1e2d32";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(47, 11);
    ctx.quadraticCurveTo(56, 7, 82, 8);
    ctx.lineTo(105, 11);
    ctx.quadraticCurveTo(114, 15, 124, 27);
    ctx.lineTo(40, 27);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    line([[75, 9], [75, 27]], "#243b42", 2);
    line([[103, 12], [108, 28]], "#243b42", 2);

    // Hood and bumper
    line([[127, 29], [151, 34], [157, 43]], "#d3d7d2", 2);
    ctx.fillStyle = "#e5e1cb";
    ctx.fillRect(151, 42, 8, 7);
    ctx.fillStyle = "#d93b32";
    ctx.fillRect(6, 39, 8, 7);

    // Stripes
    ctx.save();
    ctx.globalAlpha = 0.95;
    ctx.fillStyle = "#f4eee0";
    ctx.beginPath();
    ctx.moveTo(28, 25);
    ctx.lineTo(39, 22);
    ctx.lineTo(67, 61);
    ctx.lineTo(52, 61);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(87, 24);
    ctx.lineTo(101, 25);
    ctx.lineTo(127, 60);
    ctx.lineTo(111, 60);
    ctx.closePath();
    ctx.fill();
    ctx.restore();

    // Wheels
    for (const wx of [37, 129]) {
      ellipse(wx, 57, 13, 13, "#11161a", "#050708", 2);
      ellipse(wx, 57, 7, 7, "#a9b0ae", "#293034", 2);
      ellipse(wx, 57, 2.5, 2.5, "#59666b");
    }

    // Lights and reflections
    ctx.fillStyle = "#fff3bd";
    ctx.fillRect(153, 39, 5, 5);
    ctx.fillStyle = "rgba(255,255,255,.55)";
    ctx.beginPath();
    ctx.moveTo(12, 33);
    ctx.quadraticCurveTo(40, 26, 61, 28);
    ctx.lineTo(52, 32);
    ctx.quadraticCurveTo(29, 31, 11, 38);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  // Seven cars, staggered in depth
  drawCar(-3, 190, 0.57, "#c74636", "#782b2a", -0.02);
  drawCar(145, 185, 0.55, "#d9a62d", "#805c18", 0.01);
  drawCar(294, 193, 0.59, "#3e8eb0", "#24536f", -0.01);
  drawCar(395, 215, 0.49, "#7856a0", "#3d2d61", 0.02);
  drawCar(32, 273, 0.76, "#4f9b65", "#28543c", -0.03);
  drawCar(207, 276, 0.72, "#bd4e82", "#692b4e", 0.01);
  drawCar(356, 291, 0.66, "#d46d32", "#783719", -0.02);

  function drawDog(x, y, s, coat, patch) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    ctx.globalAlpha = 0.35;
    ellipse(32, 105, 53, 8, "#151b1d");
    ctx.globalAlpha = 1;

    // Tail
    ctx.strokeStyle = coat;
    ctx.lineWidth = 12;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(77, 77);
    ctx.quadraticCurveTo(103, 60, 94, 41);
    ctx.stroke();
    ctx.strokeStyle = "#30251f";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Body
    ctx.fillStyle = coat;
    ctx.strokeStyle = "#33261f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(42, 68, 42, 28, -0.05, 0, TAU);
    ctx.fill();
    ctx.stroke();

    // Chest and neck
    ctx.fillStyle = "#e4c19a";
    ctx.beginPath();
    ctx.moveTo(15, 57);
    ctx.quadraticCurveTo(26, 48, 34, 54);
    ctx.lineTo(42, 85);
    ctx.quadraticCurveTo(24, 88, 15, 76);
    ctx.closePath();
    ctx.fill();

    // Head
    ellipse(8, 48, 25, 24, coat, "#33261f", 2);
    // Ears
    ctx.fillStyle = patch;
    ctx.beginPath();
    ctx.moveTo(-9, 34);
    ctx.quadraticCurveTo(-26, 23, -18, 55);
    ctx.quadraticCurveTo(-11, 61, -2, 50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(23, 34);
    ctx.quadraticCurveTo(39, 18, 35, 53);
    ctx.quadraticCurveTo(28, 61, 18, 50);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Muzzle
    ellipse(-7, 56, 13, 9, "#e2bb91", "#33261f", 1.5);
    ellipse(-15, 53, 3.4, 2.8, "#222126");
    ellipse(-2, 44, 3, 3, "#202326");
    ellipse(-22, 45, 3, 3, "#202326");
    ctx.fillStyle = "#b74d47";
    ctx.beginPath();
    ctx.arc(-7, 59, 4, 0, Math.PI);
    ctx.fill();

    // Legs
    ctx.fillStyle = coat;
    for (const lx of [22, 42, 62, 73]) {
      rr(lx - 5, 78, 10, 29, 4);
      ctx.fill();
      ctx.stroke();
      ellipse(lx, 107, 7, 4, "#2a2523");
    }

    // Collar
    ctx.strokeStyle = "#c83e32";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(17, 57, 19, 0.35, 2.45);
    ctx.stroke();
    ctx.fillStyle = "#d7a62d";
    ctx.beginPath();
    ctx.arc(33, 64, 3, 0, TAU);
    ctx.fill();

    // Fur highlights
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 2;
    line([[28, 57], [43, 52]], "rgba(255,255,255,.28)", 2);
    line([[48, 65], [65, 61]], "rgba(255,255,255,.25)", 2);

    ctx.restore();
  }

  // Three dogs in the foreground
  drawDog(76, 386, 0.86, "#a9784d", "#68432f");
  drawDog(238, 398, 0.91, "#d8d1c1", "#8b6749");
  drawDog(407, 378, 0.82, "#554336", "#302820");

  // Foreground road glints
  ctx.globalAlpha = 0.18;
  for (let i = 0; i < 45; i++) {
    const x = (i * 83) % 512;
    const y = 260 + ((i * 47) % 245);
    ellipse(x, y, 2 + (i % 3), 0.7, "#e9e7d7");
  }
  ctx.globalAlpha = 1;
}