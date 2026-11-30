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
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function ellipseShadow(x, y, rx, ry, alpha = 0.35) {
    ctx.save();
    ctx.fillStyle = `rgba(0,0,0,${alpha})`;
    ctx.filter = "blur(11px)";
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function line(points, color, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  }

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#28231d");
  bg.addColorStop(0.56, "#3c3025");
  bg.addColorStop(1, "#16130f");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Warm ambient pools of light
  const glow = ctx.createRadialGradient(146, 172, 15, 146, 172, 320);
  glow.addColorStop(0, "rgba(238,181,91,.23)");
  glow.addColorStop(.42, "rgba(170,108,45,.08)");
  glow.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 420);

  // Fine wooden backdrop grain
  ctx.globalAlpha = .11;
  for (let i = 0; i < 36; i++) {
    const y = 14 + i * 9 + Math.sin(i * 2.2) * 3;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    for (let x = 0; x <= 540; x += 28) {
      ctx.lineTo(x, y + Math.sin(x * .023 + i) * 2.8);
    }
    ctx.strokeStyle = i % 3 ? "#b7864f" : "#080705";
    ctx.lineWidth = .7;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Table plane
  const table = ctx.createLinearGradient(0, 354, 0, 512);
  table.addColorStop(0, "#34251b");
  table.addColorStop(.5, "#4c3020");
  table.addColorStop(1, "#201711");
  ctx.fillStyle = table;
  ctx.fillRect(0, 356, 512, 156);

  // Table seam and grain
  ctx.globalAlpha = .28;
  for (let i = 0; i < 46; i++) {
    const y = 370 + i * 3.2;
    ctx.beginPath();
    ctx.moveTo(0, y);
    for (let x = 0; x <= 520; x += 24) {
      ctx.lineTo(x, y + Math.sin(x * .035 + i * 1.7) * 1.5);
    }
    ctx.strokeStyle = i % 4 ? "#9a6033" : "#0b0806";
    ctx.lineWidth = .65;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  ellipseShadow(254, 461, 207, 25, .65);

  // Bottle cast shadow
  ellipseShadow(195, 457, 82, 15, .72);

  // Bottle body
  const bottlePath = () => {
    ctx.beginPath();
    ctx.moveTo(135, 444);
    ctx.bezierCurveTo(134, 429, 132, 400, 132, 363);
    ctx.bezierCurveTo(132, 341, 137, 325, 146, 315);
    ctx.bezierCurveTo(153, 307, 157, 299, 158, 286);
    ctx.lineTo(158, 224);
    ctx.bezierCurveTo(158, 213, 165, 207, 175, 203);
    ctx.lineTo(175, 137);
    ctx.bezierCurveTo(175, 130, 180, 126, 188, 126);
    ctx.lineTo(221, 126);
    ctx.bezierCurveTo(229, 126, 234, 130, 234, 137);
    ctx.lineTo(234, 204);
    ctx.bezierCurveTo(245, 209, 252, 215, 252, 225);
    ctx.lineTo(252, 287);
    ctx.bezierCurveTo(252, 301, 258, 309, 265, 317);
    ctx.bezierCurveTo(276, 329, 281, 346, 281, 365);
    ctx.lineTo(281, 424);
    ctx.bezierCurveTo(281, 438, 274, 446, 261, 449);
    ctx.lineTo(151, 449);
    ctx.bezierCurveTo(142, 448, 137, 447, 135, 444);
    ctx.closePath();
  };

  const bottleGrad = ctx.createLinearGradient(130, 0, 284, 0);
  bottleGrad.addColorStop(0, "#130f0c");
  bottleGrad.addColorStop(.13, "#432713");
  bottleGrad.addColorStop(.29, "#9a5421");
  bottleGrad.addColorStop(.43, "#d08a36");
  bottleGrad.addColorStop(.55, "#6c3516");
  bottleGrad.addColorStop(.79, "#29160d");
  bottleGrad.addColorStop(1, "#090807");
  bottlePath();
  ctx.fillStyle = bottleGrad;
  ctx.fill();

  // Liquid and dark glass edge
  bottlePath();
  ctx.save();
  ctx.clip();
  const liquid = ctx.createLinearGradient(0, 293, 0, 452);
  liquid.addColorStop(0, "rgba(125,60,19,.1)");
  liquid.addColorStop(.28, "rgba(191,99,30,.28)");
  liquid.addColorStop(1, "rgba(66,25,9,.7)");
  ctx.fillStyle = liquid;
  ctx.fillRect(125, 288, 170, 170);

  const bottleShine = ctx.createLinearGradient(142, 0, 184, 0);
  bottleShine.addColorStop(0, "rgba(255,221,147,0)");
  bottleShine.addColorStop(.48, "rgba(255,226,157,.29)");
  bottleShine.addColorStop(.62, "rgba(255,241,186,.06)");
  bottleShine.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = bottleShine;
  ctx.fillRect(139, 115, 48, 340);

  ctx.fillStyle = "rgba(255,215,137,.14)";
  ctx.fillRect(250, 316, 8, 112);
  ctx.restore();

  // Bottle neck and cap
  const neck = ctx.createLinearGradient(168, 0, 242, 0);
  neck.addColorStop(0, "#30190d");
  neck.addColorStop(.28, "#bd722d");
  neck.addColorStop(.5, "#6b3617");
  neck.addColorStop(.82, "#26140b");
  neck.addColorStop(1, "#0b0907");
  roundedRect(169, 121, 69, 101, 5);
  ctx.fillStyle = neck;
  ctx.fill();
  ctx.strokeStyle = "rgba(246,182,91,.5)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Foil cap
  const foil = ctx.createLinearGradient(171, 0, 238, 0);
  foil.addColorStop(0, "#4b3420");
  foil.addColorStop(.24, "#b29358");
  foil.addColorStop(.48, "#e0c17d");
  foil.addColorStop(.68, "#846332");
  foil.addColorStop(1, "#25190f");
  roundedRect(171, 108, 66, 46, 5);
  ctx.fillStyle = foil;
  ctx.fill();
  ctx.strokeStyle = "#d1b579";
  ctx.globalAlpha = .65;
  for (let y = 114; y < 151; y += 5) {
    ctx.beginPath();
    ctx.moveTo(174, y);
    ctx.lineTo(234, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
  roundedRect(168, 94, 72, 17, 4);
  ctx.fillStyle = "#5b4327";
  ctx.fill();
  ctx.strokeStyle = "#c39b57";
  ctx.stroke();

  // Label
  roundedRect(145, 313, 128, 106, 3);
  ctx.fillStyle = "#e5d4aa";
  ctx.fill();
  ctx.strokeStyle = "#907143";
  ctx.lineWidth = 2;
  ctx.stroke();
  roundedRect(151, 319, 116, 94, 1);
  ctx.strokeStyle = "#b08b51";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Label ornaments
  ctx.fillStyle = "#45331f";
  ctx.font = "bold 11px Georgia";
  ctx.textAlign = "center";
  ctx.fillText("WHISTLEPIG", 209, 340);
  line([[164, 347], [254, 347]], "#8d6737", 1);
  ctx.font = "9px Georgia";
  ctx.fillText("SMOKED", 209, 365);
  ctx.font = "bold 12px Georgia";
  ctx.fillText("BARREL-AGED", 209, 381);
  ctx.font = "bold 13px Georgia";
  ctx.fillText("RYE", 209, 398);
  ctx.font = "7px Georgia";
  ctx.fillText("WHISKY", 209, 409);
  line([[177, 413], [241, 413]], "#8d6737", .8);

  // Small pig emblem
  ctx.save();
  ctx.translate(209, 354);
  ctx.strokeStyle = "#4b321d";
  ctx.fillStyle = "rgba(105,63,30,.7)";
  ctx.beginPath();
  ctx.ellipse(-3, 0, 10, 5, -.15, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(8, -2, 4.3, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(10, -4, 1.2, 0, Math.PI * 2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-12, 0);
  ctx.quadraticCurveTo(-18, -7, -13, -9);
  ctx.quadraticCurveTo(-8, -8, -8, -2);
  ctx.stroke();
  ctx.restore();

  // Bottle edge highlights
  ctx.save();
  bottlePath();
  ctx.clip();
  const edge = ctx.createLinearGradient(136, 0, 158, 0);
  edge.addColorStop(0, "rgba(255,214,139,.45)");
  edge.addColorStop(1, "rgba(255,214,139,0)");
  ctx.fillStyle = edge;
  ctx.fillRect(134, 200, 24, 250);
  ctx.restore();
  ctx.strokeStyle = "rgba(241,184,92,.52)";
  ctx.lineWidth = 1.2;
  bottlePath();
  ctx.stroke();

  function drawGlass(cx, baseY, scale, tilt) {
    ctx.save();
    ctx.translate(cx, baseY);
    ctx.rotate(tilt);
    ctx.scale(scale, scale);

    // Ground shadow
    ctx.save();
    ctx.filter = "blur(7px)";
    ctx.fillStyle = "rgba(0,0,0,.46)";
    ctx.beginPath();
    ctx.ellipse(0, 7, 60, 9, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    // Glass outer bowl
    ctx.beginPath();
    ctx.moveTo(-42, -151);
    ctx.bezierCurveTo(-40, -125, -33, -77, -18, -43);
    ctx.bezierCurveTo(-12, -29, -8, -20, 0, -18);
    ctx.bezierCurveTo(8, -20, 12, -29, 18, -43);
    ctx.bezierCurveTo(33, -77, 40, -125, 42, -151);
    ctx.closePath();
    const glass = ctx.createLinearGradient(-42, 0, 42, 0);
    glass.addColorStop(0, "rgba(255,255,255,.18)");
    glass.addColorStop(.14, "rgba(255,255,255,.04)");
    glass.addColorStop(.48, "rgba(255,255,255,.16)");
    glass.addColorStop(.65, "rgba(255,255,255,.02)");
    glass.addColorStop(1, "rgba(255,255,255,.26)");
    ctx.fillStyle = glass;
    ctx.fill();
    ctx.strokeStyle = "rgba(247,239,210,.72)";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // Whiskey liquid
    ctx.beginPath();
    ctx.moveTo(-32, -91);
    ctx.bezierCurveTo(-26, -64, -15, -40, 0, -35);
    ctx.bezierCurveTo(15, -40, 26, -64, 32, -91);
    ctx.bezierCurveTo(23, -97, -22, -97, -32, -91);
    ctx.closePath();
    const whiskey = ctx.createLinearGradient(0, -98, 0, -33);
    whiskey.addColorStop(0, "rgba(174,86,20,.82)");
    whiskey.addColorStop(.42, "rgba(129,51,10,.78)");
    whiskey.addColorStop(1, "rgba(67,24,7,.72)");
    ctx.fillStyle = whiskey;
    ctx.fill();

    // liquid surface
    ctx.beginPath();
    ctx.ellipse(0, -91, 32, 5.2, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(210,119,39,.52)";
    ctx.fill();
    ctx.strokeStyle = "rgba(255,192,101,.62)";
    ctx.lineWidth = 1;
    ctx.stroke();

    // glass reflections
    ctx.beginPath();
    ctx.moveTo(-29, -143);
    ctx.bezierCurveTo(-28, -115, -21, -72, -8, -48);
    ctx.strokeStyle = "rgba(255,255,244,.68)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(27, -143);
    ctx.bezierCurveTo(26, -114, 20, -77, 11, -52);
    ctx.strokeStyle = "rgba(255,255,242,.45)";
    ctx.lineWidth = 1.4;
    ctx.stroke();

    // Stem
    const stem = ctx.createLinearGradient(-5, 0, 5, 0);
    stem.addColorStop(0, "rgba(221,211,181,.18)");
    stem.addColorStop(.45, "rgba(255,255,241,.76)");
    stem.addColorStop(.7, "rgba(255,255,255,.2)");
    stem.addColorStop(1, "rgba(190,180,148,.05)");
    ctx.strokeStyle = stem;
    ctx.lineWidth = 3.4;
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(0, -4);
    ctx.stroke();

    // Foot
    ctx.beginPath();
    ctx.ellipse(0, -2, 35, 7, 0, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(255,247,220,.12)";
    ctx.fill();
    ctx.strokeStyle = "rgba(246,237,209,.73)";
    ctx.lineWidth = 1.4;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, -2, 23, 3.3, 0, 0, Math.PI * 2);
    ctx.strokeStyle = "rgba(255,255,255,.24)";
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.restore();
  }

  drawGlass(365, 456, 1.02, -.025);
  drawGlass(455, 459, .91, .045);

  // Glass highlights on table
  ctx.globalAlpha = .24;
  ctx.strokeStyle = "#e9c57c";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(327, 475);
  ctx.quadraticCurveTo(365, 481, 400, 474);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(428, 476);
  ctx.quadraticCurveTo(454, 480, 478, 474);
  ctx.stroke();
  ctx.globalAlpha = 1;

  // Foreground subtle vignette
  const vignette = ctx.createRadialGradient(256, 245, 170, 256, 256, 365);
  vignette.addColorStop(.55, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.48)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}