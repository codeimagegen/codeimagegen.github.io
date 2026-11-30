async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e9f2f3;";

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
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fill();
  }

  function shadow(x, y, rx, ry, alpha = 0.18) {
    ctx.save();
    ctx.fillStyle = `rgba(48,58,63,${alpha})`;
    ellipse(x, y, rx, ry, true);
    ctx.restore();
  }

  // Soft sky background
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#dff1f2");
  sky.addColorStop(0.54, "#f4f6ed");
  sky.addColorStop(0.55, "#c8ddd0");
  sky.addColorStop(1, "#a9c7b6");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  ctx.fillStyle = "rgba(255,255,255,.65)";
  [[60,57,30],[89,49,23],[132,58,28],[328,55,30],[355,45,25],[389,58,28]].forEach(([x,y,r]) => ellipse(x,y,r,r*.55,true));

  // Distant hills
  ctx.fillStyle = "#9ebd9b";
  ctx.beginPath();
  ctx.moveTo(0, 232);
  ctx.quadraticCurveTo(68, 177, 141, 220);
  ctx.quadraticCurveTo(209, 164, 285, 214);
  ctx.quadraticCurveTo(372, 165, 512, 216);
  ctx.lineTo(512, 290);
  ctx.lineTo(0, 290);
  ctx.closePath();
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 250, 0, 512);
  ground.addColorStop(0, "#bed9b9");
  ground.addColorStop(1, "#83ae88");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 249, W, H - 249);

  // Subtle path
  ctx.fillStyle = "rgba(239,225,182,.55)";
  ctx.beginPath();
  ctx.moveTo(198, 270);
  ctx.quadraticCurveTo(287, 245, 366, 269);
  ctx.lineTo(512, 442);
  ctx.lineTo(215, 512);
  ctx.lineTo(141, 512);
  ctx.closePath();
  ctx.fill();

  function bear(x, y, s, bodyColor, bellyColor) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    shadow(0, 42, 27, 7, .2);

    // legs
    ctx.fillStyle = bodyColor;
    rr(-19, 24, 13, 24, 6); ctx.fill();
    rr(7, 24, 13, 24, 6); ctx.fill();

    // ears
    ellipse(-16, -20, 10, 10, true);
    ellipse(16, -20, 10, 10, true);
    ctx.fillStyle = "#c48768";
    ellipse(-16, -20, 5, 5, true);
    ellipse(16, -20, 5, 5, true);

    // body
    const bodyGrad = ctx.createLinearGradient(-20, -15, 20, 40);
    bodyGrad.addColorStop(0, "#b97a55");
    bodyGrad.addColorStop(1, bodyColor);
    ctx.fillStyle = bodyGrad;
    ellipse(0, 15, 22, 28, true);

    // belly
    ctx.fillStyle = bellyColor;
    ellipse(0, 18, 12, 16, true);

    // arms
    ctx.fillStyle = bodyColor;
    ctx.save();
    ctx.rotate(-.32);
    ellipse(-23, 12, 7, 15, true);
    ctx.restore();
    ctx.save();
    ctx.rotate(.32);
    ellipse(23, 12, 7, 15, true);
    ctx.restore();

    // head
    const headGrad = ctx.createRadialGradient(-5, -7, 3, 0, 0, 23);
    headGrad.addColorStop(0, "#cf966b");
    headGrad.addColorStop(1, bodyColor);
    ctx.fillStyle = headGrad;
    ellipse(0, -5, 20, 19, true);

    // muzzle
    ctx.fillStyle = "#e8bd91";
    ellipse(0, 3, 10, 7, true);

    // eyes
    ctx.fillStyle = "#2b211d";
    ellipse(-7, -6, 2.1, 2.5, true);
    ellipse(7, -6, 2.1, 2.5, true);
    ctx.fillStyle = "rgba(255,255,255,.75)";
    ellipse(-7.7, -6.8, .65, .75, true);
    ellipse(6.3, -6.8, .65, .75, true);

    // nose and mouth
    ctx.fillStyle = "#38251f";
    ellipse(0, 0, 3.1, 2.2, true);
    ctx.strokeStyle = "#53372b";
    ctx.lineWidth = 1.1;
    ctx.beginPath();
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(-1, 5, -4, 4);
    ctx.moveTo(0, 2);
    ctx.quadraticCurveTo(1, 5, 4, 4);
    ctx.stroke();

    // paws
    ctx.fillStyle = "#754734";
    ellipse(-12.5, 47, 6, 3.5, true);
    ellipse(12.5, 47, 6, 3.5, true);

    ctx.restore();
  }

  // Seven bears, all on the left
  bear(48, 285, .73, "#9a6040", "#e5b783");
  bear(99, 278, .79, "#74452f", "#dca77a");
  bear(150, 285, .72, "#aa6e48", "#e5b687");
  bear(74, 358, .86, "#875139", "#e0ae7e");
  bear(139, 354, .91, "#b27650", "#e8bb8b");
  bear(43, 437, .88, "#79503c", "#d9a478");
  bear(112, 434, .93, "#a86643", "#e7b887");

  function car(x, y, s, accent) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    shadow(0, 25, 49, 10, .22);

    // tires
    ctx.fillStyle = "#292b31";
    ellipse(-28, 20, 10, 10, true);
    ellipse(29, 20, 10, 10, true);
    ctx.fillStyle = "#b9c1c3";
    ellipse(-28, 20, 4.5, 4.5, true);
    ellipse(29, 20, 4.5, 4.5, true);

    // lower car body
    const pink = ctx.createLinearGradient(0, -18, 0, 23);
    pink.addColorStop(0, "#ff9fba");
    pink.addColorStop(.5, "#ee6e96");
    pink.addColorStop(1, "#bd3f6a");
    ctx.fillStyle = pink;
    ctx.beginPath();
    ctx.moveTo(-45, 8);
    ctx.quadraticCurveTo(-42, -6, -25, -9);
    ctx.lineTo(-12, -25);
    ctx.quadraticCurveTo(0, -32, 20, -25);
    ctx.lineTo(31, -9);
    ctx.quadraticCurveTo(43, -7, 46, 5);
    ctx.lineTo(45, 15);
    ctx.quadraticCurveTo(30, 22, -34, 20);
    ctx.quadraticCurveTo(-44, 18, -45, 8);
    ctx.closePath();
    ctx.fill();

    // roof/windows
    ctx.fillStyle = "#b8e2e5";
    ctx.beginPath();
    ctx.moveTo(-9, -23);
    ctx.quadraticCurveTo(0, -29, 17, -23);
    ctx.lineTo(24, -9);
    ctx.lineTo(-17, -9);
    ctx.closePath();
    ctx.fill();
    ctx.strokeStyle = "rgba(102,126,132,.55)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(2, -25); ctx.lineTo(2, -9);
    ctx.stroke();

    // hood shine
    ctx.fillStyle = "rgba(255,225,235,.5)";
    ctx.beginPath();
    ctx.ellipse(27, -2, 11, 3, -.15, 0, Math.PI * 2);
    ctx.fill();

    // bumper and lights
    ctx.fillStyle = "#e8b1c0";
    rr(-43, 10, 86, 7, 3); ctx.fill();
    ctx.fillStyle = "#fff3c4";
    ellipse(39, 1, 3, 3, true);
    ctx.fillStyle = accent;
    rr(-24, 5, 12, 4, 2); ctx.fill();

    // wheels overlay
    ctx.fillStyle = "#202228";
    ellipse(-28, 18, 8, 8, true);
    ellipse(29, 18, 8, 8, true);
    ctx.fillStyle = "#d9dce0";
    ellipse(-28, 18, 3.3, 3.3, true);
    ellipse(29, 18, 3.3, 3.3, true);

    ctx.restore();
  }

  // Four pink cars, all to the right of the bears
  car(285, 310, .76, "#f7d57e");
  car(391, 308, .76, "#f7d57e");
  car(285, 410, .82, "#f7d57e");
  car(400, 412, .82, "#f7d57e");

  // Foreground grass flecks
  ctx.strokeStyle = "rgba(52,113,67,.34)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 80; i++) {
    const x = (i * 73) % 512;
    const y = 275 + ((i * 47) % 230);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 3) - 1) * 2, y - 3 - (i % 4));
    ctx.stroke();
  }
}