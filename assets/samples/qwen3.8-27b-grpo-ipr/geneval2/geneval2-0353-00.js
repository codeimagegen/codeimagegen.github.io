async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#eef4f6;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
  }

  function ellipse(x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  }

  function shadow(x, y, rx, ry, alpha = .18) {
    ctx.save();
    ctx.fillStyle = `rgba(30,45,50,${alpha})`;
    ctx.filter = "blur(4px)";
    ellipse(x, y, rx, ry);
    ctx.fill();
    ctx.restore();
  }

  function drawBear(x, y, s, fur, belly) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    shadow(0, 26, 20, 5, .16);

    // ears
    const earGrad = ctx.createRadialGradient(-13, -31, 1, -13, -31, 10);
    earGrad.addColorStop(0, "#9a593d");
    earGrad.addColorStop(1, fur);
    ctx.fillStyle = earGrad;
    ellipse(-14, -31, 8, 9); ctx.fill();
    ellipse(14, -31, 8, 9); ctx.fill();

    ctx.fillStyle = "#d99b82";
    ellipse(-14, -31, 4, 4.5); ctx.fill();
    ellipse(14, -31, 4, 4.5); ctx.fill();

    // legs
    const legGrad = ctx.createLinearGradient(0, 3, 0, 28);
    legGrad.addColorStop(0, fur);
    legGrad.addColorStop(1, "#6d3e2e");
    ctx.fillStyle = legGrad;
    rr(-13, 10, 10, 20, 5); ctx.fill();
    rr(3, 10, 10, 20, 5); ctx.fill();

    // body
    const bodyGrad = ctx.createRadialGradient(-7, -2, 3, 0, 4, 28);
    bodyGrad.addColorStop(0, "#c1805d");
    bodyGrad.addColorStop(.65, fur);
    bodyGrad.addColorStop(1, "#643a2c");
    ctx.fillStyle = bodyGrad;
    ellipse(0, 3, 19, 25); ctx.fill();

    // belly
    ctx.fillStyle = belly;
    ellipse(0, 7, 11, 15); ctx.fill();

    // arms
    ctx.strokeStyle = "#70412f";
    ctx.lineWidth = 7;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-15, -3); ctx.lineTo(-21, 9);
    ctx.moveTo(15, -3); ctx.lineTo(21, 9);
    ctx.stroke();

    // head
    const headGrad = ctx.createRadialGradient(-7, -25, 2, 0, -23, 21);
    headGrad.addColorStop(0, "#c88a67");
    headGrad.addColorStop(.65, fur);
    headGrad.addColorStop(1, "#673b2e");
    ctx.fillStyle = headGrad;
    ellipse(0, -23, 20, 18); ctx.fill();

    // muzzle
    ctx.fillStyle = "#e1ad8e";
    ellipse(0, -17, 10, 7); ctx.fill();
    ctx.fillStyle = "#3e2924";
    ellipse(0, -20, 3.2, 2.2); ctx.fill();
    ctx.strokeStyle = "#513229";
    ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(0, -18); ctx.lineTo(0, -14);
    ctx.moveTo(0, -14); ctx.quadraticCurveTo(-4, -11, -6, -14);
    ctx.moveTo(0, -14); ctx.quadraticCurveTo(4, -11, 6, -14);
    ctx.stroke();

    // eyes
    ctx.fillStyle = "#211a17";
    ellipse(-7, -25, 2.1, 2.6); ctx.fill();
    ellipse(7, -25, 2.1, 2.6); ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ellipse(-7.5, -26, .7, .8); ctx.fill();
    ellipse(6.5, -26, .7, .8); ctx.fill();

    // subtle fur strokes
    ctx.strokeStyle = "rgba(255,220,190,.28)";
    ctx.lineWidth = 1;
    for (let i = -10; i <= 10; i += 5) {
      ctx.beginPath();
      ctx.moveTo(i, -34);
      ctx.lineTo(i + 1, -40);
      ctx.stroke();
    }

    ctx.restore();
  }

  function drawCar(x, y, s, bodyColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    shadow(0, 32, 51, 7, .2);

    // body lower silhouette
    const body = ctx.createLinearGradient(0, -8, 0, 35);
    body.addColorStop(0, "#ffb4c8");
    body.addColorStop(.35, bodyColor);
    body.addColorStop(1, "#a82c59");
    ctx.fillStyle = body;
    ctx.beginPath();
    ctx.moveTo(-51, 18);
    ctx.lineTo(-48, 2);
    ctx.quadraticCurveTo(-45, -2, -33, -4);
    ctx.lineTo(-17, -27);
    ctx.quadraticCurveTo(-13, -34, -4, -35);
    ctx.lineTo(20, -35);
    ctx.quadraticCurveTo(30, -34, 37, -25);
    ctx.lineTo(48, -8);
    ctx.quadraticCurveTo(55, -5, 57, 3);
    ctx.lineTo(57, 19);
    ctx.quadraticCurveTo(54, 28, 43, 28);
    ctx.lineTo(-39, 28);
    ctx.quadraticCurveTo(-50, 28, -51, 18);
    ctx.closePath();
    ctx.fill();

    // windows
    const glass = ctx.createLinearGradient(0, -35, 0, -7);
    glass.addColorStop(0, "#b9e5ec");
    glass.addColorStop(.45, "#5e96aa");
    glass.addColorStop(1, "#34586b");
    ctx.fillStyle = glass;
    ctx.beginPath();
    ctx.moveTo(-13, -31);
    ctx.quadraticCurveTo(-10, -33, -3, -33);
    ctx.lineTo(-3, -12);
    ctx.lineTo(-27, -12);
    ctx.lineTo(-17, -29);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, -33);
    ctx.lineTo(18, -32);
    ctx.quadraticCurveTo(27, -31, 32, -22);
    ctx.lineTo(39, -12);
    ctx.lineTo(2, -12);
    ctx.closePath();
    ctx.fill();

    // window highlights
    ctx.strokeStyle = "rgba(255,255,255,.62)";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(-16, -29); ctx.lineTo(-6, -16);
    ctx.moveTo(8, -30); ctx.lineTo(28, -16);
    ctx.stroke();

    // bumper and lights
    ctx.fillStyle = "#ffd0d9";
    rr(43, 5, 10, 8, 3); ctx.fill();
    ctx.fillStyle = "#fff4c2";
    rr(46, 6, 7, 5, 2); ctx.fill();
    ctx.fillStyle = "#8f2347";
    rr(-51, 12, 7, 7, 2); ctx.fill();

    // door seam and handle
    ctx.strokeStyle = "rgba(111,27,57,.5)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(-1, -11); ctx.lineTo(-1, 19);
    ctx.moveTo(-1, -3); ctx.lineTo(22, -3);
    ctx.stroke();
    ctx.fillStyle = "#ffd7df";
    rr(4, -7, 6, 2, 1); ctx.fill();

    // wheels
    for (const wx of [-32, 36]) {
      ctx.fillStyle = "#25262b";
      ellipse(wx, 25, 11, 11); ctx.fill();
      ctx.fillStyle = "#a7abb0";
      ellipse(wx, 25, 5.5, 5.5); ctx.fill();
      ctx.fillStyle = "#42464b";
      ellipse(wx, 25, 2.2, 2.2); ctx.fill();
    }

    // body shine
    ctx.strokeStyle = "rgba(255,240,245,.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(-43, 1); ctx.quadraticCurveTo(-3, -2, 39, 0);
    ctx.stroke();

    ctx.restore();
  }

  // background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#d9edf0");
  bg.addColorStop(.62, "#f6efe2");
  bg.addColorStop(1, "#d8c4a4");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // soft distant foliage
  ctx.fillStyle = "rgba(105,145,127,.22)";
  for (let i = 0; i < 13; i++) {
    ellipse(i * 45 - 15, 240 + (i % 3) * 8, 48, 20);
    ctx.fill();
  }

  // ground
  ctx.fillStyle = "rgba(154,125,87,.23)";
  ctx.beginPath();
  ctx.moveTo(0, 377);
  ctx.quadraticCurveTo(160, 345, 290, 376);
  ctx.quadraticCurveTo(405, 402, 512, 366);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // bears: seven distinct bears on the left
  const bears = [
    [45, 361, .95, "#865238", "#c58b69"],
    [100, 363, 1.02, "#a66947", "#d29a72"],
    [151, 357, .88, "#71452f", "#c58d6e"],
    [205, 365, .98, "#a9694b", "#d6a17b"],
    [62, 430, 1.02, "#95573b", "#ce916b"],
    [128, 429, .92, "#7c4a35", "#c38a68"],
    [185, 432, 1.08, "#b37650", "#dca47d"]
  ];
  bears.forEach(b => drawBear(...b));

  // cars: four pink cars on the right
  const cars = [
    [280, 318, .62, "#f16c99"],
    [402, 316, .62, "#ec5b91"],
    [282, 413, .76, "#ef578b"],
    [423, 414, .76, "#ee709b"]
  ];
  cars.forEach(c => drawCar(...c));

  // small grounding accents
  ctx.fillStyle = "rgba(75,89,72,.28)";
  for (let i = 0; i < 30; i++) {
    const x = (i * 83) % 512;
    const y = 474 + (i * 17) % 27;
    ellipse(x, y, 1.2, .7);
    ctx.fill();
  }

  await new Promise(requestAnimationFrame);
}