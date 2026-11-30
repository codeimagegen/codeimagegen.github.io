async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#171512";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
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

  function line(x1, y1, x2, y2, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  function text(txt, x, y, size, color, align = "center", family = "Georgia") {
    ctx.font = `${size}px ${family}`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(txt, x, y);
  }

  // Background wall
  const wall = ctx.createLinearGradient(0, 0, 0, 380);
  wall.addColorStop(0, "#28231d");
  wall.addColorStop(0.48, "#373029");
  wall.addColorStop(1, "#211d19");
  ctx.fillStyle = wall;
  ctx.fillRect(0, 0, W, 390);

  // Soft warm ambient pools of light
  const glow = ctx.createRadialGradient(175, 190, 15, 175, 190, 280);
  glow.addColorStop(0, "rgba(213,173,111,.20)");
  glow.addColorStop(0.5, "rgba(151,111,67,.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 390);

  // Background vertical wood panels
  for (let x = 0; x < W; x += 92) {
    const g = ctx.createLinearGradient(x, 0, x + 5, 0);
    g.addColorStop(0, "rgba(0,0,0,.14)");
    g.addColorStop(.5, "rgba(255,210,145,.025)");
    g.addColorStop(1, "rgba(0,0,0,.12)");
    ctx.fillStyle = g;
    ctx.fillRect(x, 0, 5, 390);
  }

  // Table surface
  const table = ctx.createLinearGradient(0, 355, 0, H);
  table.addColorStop(0, "#3c2c20");
  table.addColorStop(.18, "#2b2119");
  table.addColorStop(1, "#120f0d");
  ctx.fillStyle = table;
  ctx.fillRect(0, 355, W, 157);

  // Table edge highlight
  const edge = ctx.createLinearGradient(0, 350, 0, 370);
  edge.addColorStop(0, "rgba(236,191,128,.28)");
  edge.addColorStop(.35, "rgba(94,63,40,.45)");
  edge.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = edge;
  ctx.fillRect(0, 352, W, 24);

  // Wood grain
  ctx.globalAlpha = .22;
  for (let i = 0; i < 34; i++) {
    const y = 375 + Math.random() * 133;
    const start = Math.random() * 80 - 30;
    ctx.beginPath();
    ctx.moveTo(start, y);
    ctx.bezierCurveTo(140, y - 5, 270, y + 7, 540, y - 2);
    ctx.strokeStyle = i % 2 ? "#806044" : "#090807";
    ctx.lineWidth = Math.random() * 1.2 + .3;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Ground shadows
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(165, 423, 100, 19, "rgba(0,0,0,.58)");
  ellipse(360, 427, 91, 15, "rgba(0,0,0,.48)");
  ctx.restore();

  // Bottle shadow behind
  ctx.save();
  ctx.filter = "blur(8px)";
  ellipse(160, 416, 64, 10, "rgba(0,0,0,.38)");
  ctx.restore();

  // Bottle body
  const bottlePath = new Path2D();
  bottlePath.moveTo(118, 163);
  bottlePath.quadraticCurveTo(118, 151, 130, 147);
  bottlePath.lineTo(143, 143);
  bottlePath.lineTo(143, 82);
  bottlePath.quadraticCurveTo(143, 73, 151, 70);
  bottlePath.lineTo(176, 70);
  bottlePath.quadraticCurveTo(184, 73, 184, 82);
  bottlePath.lineTo(184, 143);
  bottlePath.lineTo(198, 148);
  bottlePath.quadraticCurveTo(207, 152, 207, 164);
  bottlePath.lineTo(207, 388);
  bottlePath.quadraticCurveTo(207, 407, 190, 412);
  bottlePath.lineTo(129, 412);
  bottlePath.quadraticCurveTo(112, 407, 112, 388);
  bottlePath.closePath();

  const glass = ctx.createLinearGradient(112, 0, 209, 0);
  glass.addColorStop(0, "rgba(8,17,16,.96)");
  glass.addColorStop(.12, "rgba(48,68,58,.83)");
  glass.addColorStop(.29, "rgba(14,35,28,.96)");
  glass.addColorStop(.49, "rgba(3,18,17,.98)");
  glass.addColorStop(.73, "rgba(35,61,49,.78)");
  glass.addColorStop(.9, "rgba(6,20,18,.96)");
  glass.addColorStop(1, "rgba(1,9,10,.98)");
  ctx.fillStyle = glass;
  ctx.fill(bottlePath);

  // Bottle amber liquid tint
  ctx.save();
  ctx.clip(bottlePath);
  const liquid = ctx.createLinearGradient(112, 230, 207, 390);
  liquid.addColorStop(0, "rgba(84,35,12,.25)");
  liquid.addColorStop(.4, "rgba(150,67,19,.28)");
  liquid.addColorStop(1, "rgba(25,11,5,.65)");
  ctx.fillStyle = liquid;
  ctx.fillRect(110, 230, 100, 190);
  ctx.restore();

  // Bottle edge contour
  ctx.strokeStyle = "rgba(180,185,148,.45)";
  ctx.lineWidth = 1.2;
  ctx.stroke(bottlePath);

  // Neck and cap
  ctx.fillStyle = "#18201b";
  roundedRect(141, 48, 45, 31, 4);
  ctx.fill();
  ctx.strokeStyle = "rgba(218,190,126,.7)";
  ctx.lineWidth = 1;
  ctx.stroke();

  const cap = ctx.createLinearGradient(141, 0, 186, 0);
  cap.addColorStop(0, "#8e7652");
  cap.addColorStop(.22, "#3a3023");
  cap.addColorStop(.5, "#b3935e");
  cap.addColorStop(.72, "#372d22");
  cap.addColorStop(1, "#8e7652");
  ctx.fillStyle = cap;
  roundedRect(141, 47, 45, 25, 3);
  ctx.fill();
  ctx.strokeStyle = "rgba(220,188,127,.65)";
  ctx.stroke();

  // Cap ribs
  for (let x = 146; x < 185; x += 6) {
    ctx.strokeStyle = "rgba(255,225,160,.20)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(x, 50);
    ctx.lineTo(x, 69);
    ctx.stroke();
  }

  // Bottle highlight
  ctx.save();
  ctx.globalAlpha = .65;
  const shine = ctx.createLinearGradient(123, 0, 150, 0);
  shine.addColorStop(0, "rgba(255,255,220,0)");
  shine.addColorStop(.5, "rgba(225,235,190,.46)");
  shine.addColorStop(1, "rgba(255,255,220,0)");
  ctx.fillStyle = shine;
  ctx.fillRect(124, 157, 18, 224);
  ctx.restore();

  // Label shadow
  ctx.save();
  ctx.filter = "blur(3px)";
  roundedRect(119, 218, 88, 126, 3);
  ctx.fillStyle = "rgba(0,0,0,.65)";
  ctx.fill();
  ctx.restore();

  // Main label
  const label = ctx.createLinearGradient(120, 214, 207, 344);
  label.addColorStop(0, "#efe5c9");
  label.addColorStop(.5, "#c9b995");
  label.addColorStop(1, "#a99776");
  roundedRect(120, 214, 88, 126, 2);
  ctx.fillStyle = label;
  ctx.fill();
  ctx.strokeStyle = "#55442e";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Label inner border
  ctx.strokeStyle = "rgba(87,65,37,.8)";
  ctx.lineWidth = .8;
  ctx.strokeRect(125, 220, 78, 114);

  text("WHISTLEPIG", 164, 240, 14, "#28231d", "center", "Georgia");
  text("BISON", 164, 258, 8, "#62513b", "center", "Georgia");
  line(132, 267, 196, 267, "#51432e", .8);
  text("SMOKED", 164, 282, 9, "#2d2820", "center", "Georgia");
  text("BARREL-AGED RYE", 164, 294, 8.2, "#2d2820", "center", "Georgia");
  line(132, 306, 196, 306, "#51432e", .8);
  text("WHISKEY", 164, 318, 8, "#4e4230", "center", "Georgia");
  text("NET 750 mL", 164, 332, 6, "#4e4230", "center", "Arial");

  // Bottle neck label
  ctx.fillStyle = "#d9c79b";
  ctx.fillRect(144, 139, 39, 19);
  ctx.strokeStyle = "#695338";
  ctx.strokeRect(144, 139, 39, 19);
  text("WHISTLEPIG", 163.5, 148.5, 5.3, "#3d3326", "center", "Arial");
  text("RYE", 163.5, 154.5, 4.4, "#3d3326", "center", "Arial");

  // Whiskey glasses
  function glass(cx, cy, scale, tilt) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    ctx.save();
    ctx.filter = "blur(5px)";
    ellipse(0, 91, 38, 7, "rgba(0,0,0,.38)");
    ctx.restore();

    // Stem
    const stemGrad = ctx.createLinearGradient(-4, 35, 5, 118);
    stemGrad.addColorStop(0, "rgba(220,238,224,.58)");
    stemGrad.addColorStop(.35, "rgba(255,255,240,.17)");
    stemGrad.addColorStop(.7, "rgba(193,218,210,.5)");
    stemGrad.addColorStop(1, "rgba(255,255,240,.2)");
    ctx.strokeStyle = stemGrad;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, 30);
    ctx.lineTo(0, 88);
    ctx.stroke();

    // Base
    ellipse(0, 91, 34, 6, "rgba(195,218,211,.13)", "rgba(222,237,224,.55)", 1.1);
    line(-24, 91, 24, 91, "rgba(255,255,240,.3)", .7);

    // Bowl shape
    const bowl = new Path2D();
    bowl.moveTo(-34, -30);
    bowl.quadraticCurveTo(-31, 8, -8, 34);
    bowl.quadraticCurveTo(0, 42, 8, 34);
    bowl.quadraticCurveTo(31, 8, 34, -30);
    bowl.closePath();

    const bowlGlass = ctx.createLinearGradient(-35, 0, 35, 0);
    bowlGlass.addColorStop(0, "rgba(225,245,236,.20)");
    bowlGlass.addColorStop(.28, "rgba(255,255,250,.04)");
    bowlGlass.addColorStop(.54, "rgba(255,255,250,.22)");
    bowlGlass.addColorStop(1, "rgba(178,208,202,.12)");
    ctx.fillStyle = bowlGlass;
    ctx.fill(bowl);
    ctx.strokeStyle = "rgba(225,243,232,.72)";
    ctx.lineWidth = 1.15;
    ctx.stroke(bowl);

    // Liquid
    ctx.save();
    ctx.clip(bowl);
    const liquor = ctx.createLinearGradient(0, 1, 0, 36);
    liquor.addColorStop(0, "rgba(167,75,19,.74)");
    liquor.addColorStop(.45, "rgba(105,43,10,.69)");
    liquor.addColorStop(1, "rgba(38,18,6,.8)");
    ctx.fillStyle = liquor;
    ctx.fillRect(-40, 0, 80, 42);
    ellipse(0, 0, 29, 5.5, "rgba(188,91,24,.86)", "rgba(242,170,74,.6)", .7);
    ctx.restore();

    // Rim
    ellipse(0, -30, 34, 7, "rgba(218,241,233,.08)", "rgba(239,250,240,.8)", 1.2);
    ellipse(0, -30, 27, 3.6, "rgba(77,28,8,.72)", "rgba(207,140,62,.6)", .7);

    // Bright reflected edges
    ctx.strokeStyle = "rgba(255,255,244,.65)";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(-29, -26);
    ctx.quadraticCurveTo(-26, 9, -7, 30);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(25, -25);
    ctx.quadraticCurveTo(24, 10, 8, 29);
    ctx.stroke();

    ctx.restore();
  }

  glass(300, 334, .92, -0.06);
  glass(393, 340, .98, 0.035);

  // Foreground tiny reflections
  ctx.globalAlpha = .22;
  ellipse(302, 430, 27, 3, "#b9d4c7");
  ellipse(393, 431, 29, 3, "#b9d4c7");
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(255, 260, 190, 255, 260, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(0,0,0,.08)");
  vignette.addColorStop(1, "rgba(0,0,0,.55)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}