async function render(stage) {
  stage.innerHTML = "";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const TAU = Math.PI * 2;
  let seed = 74291;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const ellipse = (x, y, rx, ry, color, rotation = 0) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
    ctx.fillStyle = color;
    ctx.fill();
  };
  const stroke = (color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke();
  };

  // Sky and late-afternoon light
  let g = ctx.createLinearGradient(0, 0, 0, 290);
  g.addColorStop(0, "#8fb7c1");
  g.addColorStop(0.48, "#c6d0bd");
  g.addColorStop(1, "#f0c98c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 310);

  g = ctx.createRadialGradient(96, 78, 3, 96, 78, 160);
  g.addColorStop(0, "rgba(255,246,207,.76)");
  g.addColorStop(0.25, "rgba(255,230,174,.28)");
  g.addColorStop(1, "rgba(255,222,167,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 300, 280);
  ellipse(92, 75, 24, 24, "rgba(255,242,202,.46)");

  // Wispy clouds
  ctx.save();
  ctx.filter = "blur(7px)";
  ellipse(340, 70, 75, 8, "rgba(244,236,208,.16)", -0.05);
  ellipse(375, 85, 48, 5, "rgba(255,241,210,.12)", -0.04);
  ellipse(195, 117, 52, 4, "rgba(250,234,198,.11)");
  ctx.restore();

  // Distant hills
  ctx.beginPath();
  ctx.moveTo(0, 203);
  ctx.bezierCurveTo(54, 177, 94, 187, 142, 171);
  ctx.bezierCurveTo(203, 151, 241, 191, 291, 171);
  ctx.bezierCurveTo(360, 142, 406, 180, 512, 151);
  ctx.lineTo(512, 274);
  ctx.lineTo(0, 274);
  ctx.closePath();
  g = ctx.createLinearGradient(0, 155, 0, 270);
  g.addColorStop(0, "#93966f");
  g.addColorStop(1, "#a99b68");
  ctx.fillStyle = g;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 224);
  ctx.bezierCurveTo(91, 194, 142, 230, 224, 202);
  ctx.bezierCurveTo(302, 179, 376, 224, 512, 190);
  ctx.lineTo(512, 286);
  ctx.lineTo(0, 286);
  ctx.closePath();
  ctx.fillStyle = "#a99b67";
  ctx.fill();

  // Distant acacia trees
  function acacia(x, y, s, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#4e523c";
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 26);
    ctx.quadraticCurveTo(-2, 5, 2, -10);
    ctx.moveTo(1, 5);
    ctx.lineTo(-15, -5);
    ctx.moveTo(1, -2);
    ctx.lineTo(17, -12);
    ctx.stroke();
    ellipse(-14, -9, 26, 7, "#50553c", -0.1);
    ellipse(11, -14, 31, 8, "#4c523a", 0.05);
    ellipse(-1, -18, 27, 7, "#53583d");
    ctx.restore();
  }
  acacia(42, 180, 0.72, 0.55);
  acacia(467, 167, 0.88, 0.52);
  acacia(382, 192, 0.42, 0.42);

  // Ground
  g = ctx.createLinearGradient(0, 205, 0, 512);
  g.addColorStop(0, "#c3a468");
  g.addColorStop(0.48, "#b18b4e");
  g.addColorStop(1, "#725637");
  ctx.fillStyle = g;
  ctx.fillRect(0, 205, 512, 307);

  g = ctx.createRadialGradient(225, 276, 20, 225, 276, 280);
  g.addColorStop(0, "rgba(249,211,137,.27)");
  g.addColorStop(1, "rgba(100,73,39,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 200, 512, 312);

  // Fine dry grass in the middle distance
  ctx.lineCap = "round";
  for (let i = 0; i < 520; i++) {
    const x = rnd() * 512;
    const y = 213 + rnd() * 190;
    const perspective = (y - 195) / 210;
    const h = 1.5 + rnd() * 7 * perspective;
    ctx.globalAlpha = 0.1 + rnd() * 0.24;
    ctx.strokeStyle = rnd() > 0.45 ? "#5e6238" : "#ead08a";
    ctx.lineWidth = 0.35 + perspective * 0.65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - 0.5) * 3, y - h * 0.6, x + (rnd() - 0.5) * 6, y - h);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Three striped safari chairs
  function chair(x, y, s, angle, stripe, darkStripe) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    ctx.save();
    ctx.filter = "blur(5px)";
    ellipse(6, 83, 57, 10, "rgba(48,35,22,.28)");
    ctx.restore();

    const wood = (x1, y1, x2, y2, w = 6) => {
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      stroke("#56391f", w + 1.5);
      ctx.beginPath();
      ctx.moveTo(x1 - 0.6, y1 - 0.5);
      ctx.lineTo(x2 - 0.6, y2 - 0.5);
      stroke("#9b6a36", w);
      ctx.beginPath();
      ctx.moveTo(x1 - 1.5, y1 - 1);
      ctx.lineTo(x2 - 1.5, y2 - 1);
      stroke("rgba(238,187,107,.55)", 1);
    };

    // Rear folding structure
    wood(-29, -1, 43, 80, 5);
    wood(30, -2, -42, 80, 5);
    wood(-43, 77, 43, 77, 3);
    ellipse(0, 41, 4, 4, "#3e2c20");
    ellipse(-0.7, 40.2, 1.3, 1.3, "#c59a5c");

    // Tall back rails
    wood(-44, -96, -34, 19, 6);
    wood(44, -96, 34, 19, 6);
    wood(-44, -96, 44, -96, 5);

    // Striped back fabric
    ctx.beginPath();
    ctx.moveTo(-37, -87);
    ctx.quadraticCurveTo(0, -91, 37, -87);
    ctx.lineTo(31, -2);
    ctx.quadraticCurveTo(0, 3, -31, -2);
    ctx.closePath();
    ctx.fillStyle = "#eee0b9";
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let i = -5; i <= 5; i++) {
      ctx.fillStyle = i % 2 ? stripe : "#f2e4c2";
      ctx.fillRect(i * 8 - 4, -94, 8, 104);
      if (i % 2) {
        ctx.fillStyle = darkStripe;
        ctx.fillRect(i * 8 - 4, -94, 1.3, 104);
      }
    }
    g = ctx.createLinearGradient(-40, -50, 40, -40);
    g.addColorStop(0, "rgba(255,255,236,.27)");
    g.addColorStop(0.48, "rgba(255,255,255,0)");
    g.addColorStop(1, "rgba(45,28,15,.24)");
    ctx.fillStyle = g;
    ctx.fillRect(-42, -94, 84, 105);
    for (let j = 0; j < 32; j++) {
      ctx.strokeStyle = "rgba(72,53,32,.055)";
      ctx.lineWidth = 0.45;
      ctx.beginPath();
      ctx.moveTo(-38, -84 + j * 3);
      ctx.lineTo(38, -84 + j * 3);
      ctx.stroke();
    }
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(-35, -85);
    ctx.lineTo(-29, -4);
    ctx.moveTo(35, -85);
    ctx.lineTo(29, -4);
    stroke("rgba(69,43,24,.48)", 1.2);

    // Seat support and cloth
    wood(-35, 0, -47, 43, 5);
    wood(35, 0, 47, 43, 5);
    ctx.beginPath();
    ctx.moveTo(-31, 0);
    ctx.quadraticCurveTo(0, 4, 31, 0);
    ctx.lineTo(44, 35);
    ctx.quadraticCurveTo(0, 43, -44, 35);
    ctx.closePath();
    ctx.fillStyle = "#e9d9b3";
    ctx.fill();
    ctx.save();
    ctx.clip();
    for (let i = -7; i <= 7; i++) {
      ctx.fillStyle = i % 2 ? stripe : "#efe1bf";
      ctx.beginPath();
      ctx.moveTo(i * 7 - 3.5, -3);
      ctx.lineTo(i * 7 + 3.5, -3);
      ctx.lineTo(i * 9 + 4.5, 43);
      ctx.lineTo(i * 9 - 4.5, 43);
      ctx.closePath();
      ctx.fill();
    }
    g = ctx.createLinearGradient(0, 0, 0, 43);
    g.addColorStop(0, "rgba(45,28,17,.22)");
    g.addColorStop(0.45, "rgba(255,246,213,.12)");
    g.addColorStop(1, "rgba(52,32,17,.18)");
    ctx.fillStyle = g;
    ctx.fillRect(-48, -2, 96, 46);
    ctx.restore();
    ctx.beginPath();
    ctx.moveTo(-44, 35);
    ctx.quadraticCurveTo(0, 43, 44, 35);
    stroke("#6d4928", 2.4);

    // Front legs, hinges, and feet
    wood(-46, 38, -48, 83, 6);
    wood(46, 38, 48, 83, 6);
    wood(-48, 82, -35, 82, 3);
    wood(48, 82, 35, 82, 3);
    ellipse(-36, 6, 3.2, 3.2, "#392b20");
    ellipse(36, 6, 3.2, 3.2, "#392b20");
    ellipse(-36.7, 5.2, 1, 1, "#d2aa68");
    ellipse(35.3, 5.2, 1, 1, "#d2aa68");
    ctx.restore();
  }

  chair(79, 226, 0.88, -0.075, "#a85c39", "rgba(79,39,26,.45)");
  chair(282, 207, 1.02, 0.018, "#56766a", "rgba(32,58,51,.5)");
  chair(431, 229, 0.86, 0.085, "#b08338", "rgba(88,57,25,.45)");

  // Lion's soft cast shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ellipse(272, 415, 176, 24, "rgba(43,30,19,.37)", -0.015);
  ellipse(163, 416, 83, 15, "rgba(40,28,17,.25)");
  ctx.restore();

  // Tail behind the body
  ctx.beginPath();
  ctx.moveTo(367, 342);
  ctx.bezierCurveTo(414, 324, 453, 303, 461, 333);
  ctx.bezierCurveTo(469, 357, 450, 367, 443, 383);
  ctx.strokeStyle = "#8c5b2b";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(368, 338);
  ctx.bezierCurveTo(414, 322, 450, 306, 456, 332);
  ctx.bezierCurveTo(461, 349, 449, 359, 443, 369);
  ctx.strokeStyle = "#c28a43";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.save();
  ctx.translate(442, 382);
  ctx.rotate(0.4);
  g = ctx.createRadialGradient(-3, -5, 1, 0, 0, 18);
  g.addColorStop(0, "#75502d");
  g.addColorStop(1, "#382a20");
  ellipse(0, 0, 11, 18, g);
  for (let i = 0; i < 16; i++) {
    ctx.beginPath();
    ctx.moveTo((rnd() - 0.5) * 11, -7 + rnd() * 10);
    ctx.lineTo((rnd() - 0.5) * 18, 12 + rnd() * 9);
    stroke("rgba(48,35,25,.55)", 1);
  }
  ctx.restore();

  function bodyPath() {
    ctx.beginPath();
    ctx.moveTo(164, 333);
    ctx.bezierCurveTo(197, 300, 247, 288, 303, 298);
    ctx.bezierCurveTo(342, 292, 383, 307, 402, 333);
    ctx.bezierCurveTo(421, 354, 427, 380, 408, 394);
    ctx.bezierCurveTo(385, 409, 337, 403, 304, 402);
    ctx.bezierCurveTo(255, 412, 204, 399, 171, 379);
    ctx.bezierCurveTo(157, 365, 153, 347, 164, 333);
    ctx.closePath();
  }

  bodyPath();
  g = ctx.createLinearGradient(190, 296, 353, 408);
  g.addColorStop(0, "#d6a055");
  g.addColorStop(0.36, "#bd8039");
  g.addColorStop(0.75, "#a36931");
  g.addColorStop(1, "#744a29");
  ctx.fillStyle = g;
  ctx.fill();

  // Rear haunch and belly modelling
  ctx.save();
  bodyPath();
  ctx.clip();
  g = ctx.createRadialGradient(342, 324, 8, 353, 352, 77);
  g.addColorStop(0, "rgba(239,181,91,.58)");
  g.addColorStop(0.5, "rgba(183,119,52,.12)");
  g.addColorStop(1, "rgba(79,47,25,.36)");
  ctx.fillStyle = g;
  ctx.fillRect(270, 285, 160, 130);
  ellipse(280, 391, 117, 26, "rgba(74,45,25,.17)", -0.03);
  ctx.beginPath();
  ctx.moveTo(311, 307);
  ctx.bezierCurveTo(366, 310, 398, 341, 391, 376);
  ctx.bezierCurveTo(378, 392, 358, 396, 340, 390);
  stroke("rgba(92,54,27,.35)", 2);
  ctx.beginPath();
  ctx.moveTo(318, 310);
  ctx.bezierCurveTo(353, 312, 375, 327, 384, 345);
  stroke("rgba(242,187,99,.25)", 2);

  // Individual body hairs
  for (let i = 0; i < 720; i++) {
    const x = 157 + rnd() * 267;
    const y = 292 + rnd() * 119;
    const len = 1.5 + rnd() * 5;
    ctx.globalAlpha = 0.07 + rnd() * 0.14;
    ctx.strokeStyle = rnd() > 0.47 ? "#f5ca7b" : "#573820";
    ctx.lineWidth = 0.35 + rnd() * 0.55;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + len * 0.5, y - 1, x + len, y + (rnd() - 0.5) * 2);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // Rear paw
  ctx.beginPath();
  ctx.moveTo(358, 379);
  ctx.bezierCurveTo(381, 374, 412, 381, 423, 395);
  ctx.bezierCurveTo(430, 407, 412, 415, 390, 412);
  ctx.lineTo(355, 407);
  ctx.bezierCurveTo(343, 400, 345, 386, 358, 379);
  ctx.closePath();
  g = ctx.createLinearGradient(365, 378, 390, 414);
  g.addColorStop(0, "#b67c3c");
  g.addColorStop(1, "#d2a05c");
  ctx.fillStyle = g;
  ctx.fill();
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(391 + i * 9, 394);
    ctx.quadraticCurveTo(388 + i * 9, 402, 391 + i * 9, 409);
    stroke("rgba(83,52,30,.45)", 1.1);
  }

  // Mane, built from an irregular layered silhouette
  const manePoints = [];
  for (let i = 0; i < 84; i++) {
    const a = i / 84 * TAU;
    const wave = 1 + 0.055 * Math.sin(a * 7 + 0.5) + 0.04 * Math.sin(a * 13);
    const r = (76 + rnd() * 11) * wave;
    manePoints.push({
      x: 180 + Math.cos(a) * r * 0.94,
      y: 297 + Math.sin(a) * r * 1.08
    });
  }
  function manePath() {
    const n = manePoints.length;
    const last = manePoints[n - 1];
    const first = manePoints[0];
    ctx.beginPath();
    ctx.moveTo((last.x + first.x) / 2, (last.y + first.y) / 2);
    for (let i = 0; i < n; i++) {
      const p = manePoints[i];
      const q = manePoints[(i + 1) % n];
      ctx.quadraticCurveTo(p.x, p.y, (p.x + q.x) / 2, (p.y + q.y) / 2);
    }
    ctx.closePath();
  }

  manePath();
  g = ctx.createRadialGradient(163, 266, 20, 184, 304, 100);
  g.addColorStop(0, "#b77a37");
  g.addColorStop(0.42, "#8c572c");
  g.addColorStop(0.76, "#5a3b26");
  g.addColorStop(1, "#382b22");
  ctx.fillStyle = g;
  ctx.fill();

  ctx.save();
  manePath();
  ctx.clip();
  // Warm central mane mass
  g = ctx.createRadialGradient(177, 283, 24, 180, 294, 72);
  g.addColorStop(0, "rgba(221,153,65,.56)");
  g.addColorStop(0.55, "rgba(147,87,37,.1)");
  g.addColorStop(1, "rgba(43,31,24,.32)");
  ctx.fillStyle = g;
  ctx.fillRect(90, 205, 185, 190);

  for (let i = 0; i < 850; i++) {
    const a = rnd() * TAU;
    const r0 = 40 + rnd() * 32;
    const r1 = r0 + 7 + rnd() * 23;
    const x0 = 180 + Math.cos(a) * r0 * 0.94;
    const y0 = 297 + Math.sin(a) * r0 * 1.05;
    const x1 = 180 + Math.cos(a + (rnd() - 0.5) * 0.07) * r1 * 0.94;
    const y1 = 297 + Math.sin(a + (rnd() - 0.5) * 0.07) * r1 * 1.08;
    ctx.globalAlpha = 0.09 + rnd() * 0.25;
    ctx.strokeStyle = rnd() > 0.48 ? "#d59a4d" : "#241f1b";
    ctx.lineWidth = 0.45 + rnd() * 1.15;
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    ctx.quadraticCurveTo((x0 + x1) / 2 + (rnd() - 0.5) * 5, (y0 + y1) / 2, x1, y1);
    ctx.stroke();
  }
  ctx.restore();
  ctx.globalAlpha = 1;

  // Mane edge tufts
  for (let i = 0; i < 70; i++) {
    const a = i / 70 * TAU + (rnd() - 0.5) * 0.05;
    const r = 75 + rnd() * 9;
    const x = 180 + Math.cos(a) * r * 0.94;
    const y = 297 + Math.sin(a) * r * 1.07;
    ctx.beginPath();
    ctx.moveTo(x - Math.cos(a) * 10, y - Math.sin(a) * 10);
    ctx.quadraticCurveTo(x + Math.sin(a) * 4, y - Math.cos(a) * 4, x + Math.cos(a) * (5 + rnd() * 8), y + Math.sin(a) * (5 + rnd() * 8));
    stroke(rnd() > 0.45 ? "rgba(55,39,27,.65)" : "rgba(151,94,42,.55)", 1 + rnd());
  }

  // Ears
  ellipse(137, 251, 19, 22, "#81502d", -0.38);
  ellipse(223, 251, 19, 22, "#75492a", 0.38);
  ellipse(138, 250, 12, 14, "#bd8446", -0.35);
  ellipse(222, 250, 12, 14, "#ad713d", 0.35);
  ellipse(139, 252, 7, 9, "#57372b", -0.35);
  ellipse(221, 252, 7, 9, "#513329", 0.35);
  ellipse(135, 245, 4, 5, "rgba(235,178,96,.35)");

  // Face
  ctx.beginPath();
  ctx.moveTo(180, 237);
  ctx.bezierCurveTo(153, 234, 136, 250, 137, 275);
  ctx.bezierCurveTo(132, 293, 140, 318, 153, 335);
  ctx.bezierCurveTo(163, 349, 196, 350, 207, 335);
  ctx.bezierCurveTo(220, 317, 228, 292, 222, 273);
  ctx.bezierCurveTo(224, 250, 207, 235, 180, 237);
  ctx.closePath();
  g = ctx.createLinearGradient(142, 245, 217, 337);
  g.addColorStop(0, "#e1aa5c");
  g.addColorStop(0.42, "#ca9148");
  g.addColorStop(0.72, "#b77b3d");
  g.addColorStop(1, "#d2a05c");
  ctx.fillStyle = g;
  ctx.fill();

  // Facial planes and forehead
  ctx.beginPath();
  ctx.moveTo(180, 241);
  ctx.bezierCurveTo(164, 249, 159, 267, 163, 290);
  ctx.lineTo(180, 303);
  ctx.lineTo(196, 289);
  ctx.bezierCurveTo(201, 267, 196, 247, 180, 241);
  ctx.closePath();
  g = ctx.createLinearGradient(160, 244, 200, 300);
  g.addColorStop(0, "rgba(246,190,102,.38)");
  g.addColorStop(1, "rgba(118,70,34,.08)");
  ctx.fillStyle = g;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(139, 274);
  ctx.bezierCurveTo(143, 297, 146, 312, 158, 324);
  ctx.bezierCurveTo(148, 297, 156, 281, 158, 261);
  ctx.bezierCurveTo(148, 258, 142, 264, 139, 274);
  ctx.fillStyle = "rgba(100,59,31,.18)";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(221, 273);
  ctx.bezierCurveTo(216, 299, 213, 313, 202, 324);
  ctx.bezierCurveTo(211, 298, 204, 279, 202, 261);
  ctx.bezierCurveTo(213, 258, 219, 264, 221, 273);
  ctx.fillStyle = "rgba(84,49,28,.23)";
  ctx.fill();

  // Brows and eyes
  ctx.beginPath();
  ctx.moveTo(143, 273);
  ctx.quadraticCurveTo(157, 263, 172, 273);
  ctx.moveTo(188, 273);
  ctx.quadraticCurveTo(203, 263, 217, 273);
  stroke("rgba(80,46,26,.72)", 3.2);
  ctx.beginPath();
  ctx.moveTo(144, 280);
  ctx.quadraticCurveTo(157, 270, 171, 279);
  ctx.quadraticCurveTo(158, 288, 144, 280);
  ctx.closePath();
  ctx.fillStyle = "#34281f";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(189, 279);
  ctx.quadraticCurveTo(203, 270, 216, 280);
  ctx.quadraticCurveTo(202, 288, 189, 279);
  ctx.closePath();
  ctx.fill();
  ellipse(158, 278.5, 5.4, 4.3, "#c7973d");
  ellipse(202, 278.5, 5.4, 4.3, "#c7973d");
  ellipse(158.3, 278.5, 1.5, 4, "#171714");
  ellipse(201.7, 278.5, 1.5, 4, "#171714");
  ellipse(156.5, 277.1, 1.15, 1, "#fff4d2");
  ellipse(200.3, 277.1, 1.15, 1, "#fff4d2");
  ctx.beginPath();
  ctx.moveTo(145, 283);
  ctx.quadraticCurveTo(157, 290, 169, 282);
  ctx.moveTo(191, 282);
  ctx.quadraticCurveTo(203, 290, 215, 283);
  stroke("rgba(93,52,29,.65)", 1.2);

  // Tear lines and nose bridge
  ctx.beginPath();
  ctx.moveTo(148, 285);
  ctx.quadraticCurveTo(150, 298, 158, 304);
  ctx.moveTo(212, 285);
  ctx.quadraticCurveTo(210, 298, 202, 304);
  stroke("rgba(78,45,28,.5)", 2.2);
  ctx.beginPath();
  ctx.moveTo(174, 269);
  ctx.quadraticCurveTo(169, 285, 172, 297);
  ctx.moveTo(186, 269);
  ctx.quadraticCurveTo(191, 285, 188, 297);
  stroke("rgba(247,195,108,.23)", 1.4);

  // Muzzle
  g = ctx.createRadialGradient(158, 309, 3, 163, 318, 27);
  g.addColorStop(0, "#ead1a0");
  g.addColorStop(0.72, "#d6b37b");
  g.addColorStop(1, "#ad7d48");
  ellipse(163, 317, 23, 18, g, -0.08);
  g = ctx.createRadialGradient(201, 309, 3, 197, 318, 27);
  g.addColorStop(0, "#e5c894");
  g.addColorStop(0.72, "#d0aa70");
  g.addColorStop(1, "#a77342");
  ellipse(197, 317, 23, 18, g, 0.08);

  ctx.beginPath();
  ctx.moveTo(165, 301);
  ctx.quadraticCurveTo(180, 294, 195, 301);
  ctx.quadraticCurveTo(194, 308, 187, 314);
  ctx.quadraticCurveTo(180, 319, 173, 314);
  ctx.quadraticCurveTo(166, 309, 165, 301);
  ctx.closePath();
  g = ctx.createLinearGradient(174, 298, 183, 316);
  g.addColorStop(0, "#4b3a30");
  g.addColorStop(0.45, "#282522");
  g.addColorStop(1, "#171918");
  ctx.fillStyle = g;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(169, 301);
  ctx.quadraticCurveTo(180, 297, 189, 300);
  stroke("rgba(202,173,137,.35)", 1.5);
  ellipse(172, 304, 2.2, 1.3, "rgba(8,12,11,.75)");
  ellipse(188, 304, 2.2, 1.3, "rgba(8,12,11,.75)");

  ctx.beginPath();
  ctx.moveTo(180, 315);
  ctx.lineTo(180, 326);
  ctx.moveTo(180, 326);
  ctx.quadraticCurveTo(169, 333, 158, 326);
  ctx.moveTo(180, 326);
  ctx.quadraticCurveTo(191, 333, 202, 326);
  stroke("#51382a", 1.8);
  ctx.beginPath();
  ctx.moveTo(162, 334);
  ctx.quadraticCurveTo(180, 342, 198, 334);
  ctx.quadraticCurveTo(193, 348, 180, 349);
  ctx.quadraticCurveTo(167, 348, 162, 334);
  ctx.fillStyle = "#d8b67e";
  ctx.fill();

  // Whisker follicles and whiskers
  for (const side of [-1, 1]) {
    for (let i = 0; i < 10; i++) {
      const x = 180 + side * (10 + rnd() * 19);
      const y = 311 + rnd() * 15;
      ellipse(x, y, 0.75, 0.65, "rgba(74,50,34,.68)");
    }
    for (let i = 0; i < 7; i++) {
      const x = 180 + side * (20 + rnd() * 5);
      const y = 313 + i * 2.1;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + side * 18, y - 4 + i,
        x + side * (34 + rnd() * 9), y - 8 + i * 1.5,
        x + side * (48 + rnd() * 12), y - 6 + i * 2
      );
      stroke("rgba(239,220,181,.55)", 0.55);
    }
  }

  // Fine facial fur
  for (let i = 0; i < 180; i++) {
    const side = rnd() > 0.5 ? 1 : -1;
    const x = 180 + side * (20 + rnd() * 25);
    const y = 250 + rnd() * 83;
    ctx.globalAlpha = 0.09 + rnd() * 0.13;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + side * (1 + rnd() * 3), y + 1 + rnd() * 3);
    stroke(rnd() > 0.5 ? "#f2c477" : "#694128", 0.55);
  }
  ctx.globalAlpha = 1;

  // Forelegs and broad front paws
  function foreleg(left) {
    ctx.beginPath();
    if (left) {
      ctx.moveTo(145, 337);
      ctx.bezierCurveTo(137, 356, 124, 379, 108, 396);
      ctx.bezierCurveTo(96, 400, 86, 412, 94, 422);
      ctx.bezierCurveTo(105, 433, 143, 429, 153, 419);
      ctx.bezierCurveTo(159, 399, 163, 369, 164, 349);
    } else {
      ctx.moveTo(202, 342);
      ctx.bezierCurveTo(207, 363, 212, 385, 216, 399);
      ctx.bezierCurveTo(207, 409, 210, 423, 225, 428);
      ctx.bezierCurveTo(243, 433, 273, 426, 274, 416);
      ctx.bezierCurveTo(274, 405, 256, 400, 245, 396);
      ctx.bezierCurveTo(236, 372, 229, 351, 217, 337);
    }
    ctx.closePath();
    g = ctx.createLinearGradient(left ? 122 : 218, 346, left ? 126 : 244, 428);
    g.addColorStop(0, "#ad7137");
    g.addColorStop(0.55, "#c38b47");
    g.addColorStop(1, "#dbaa66");
    ctx.fillStyle = g;
    ctx.fill();

    ctx.save();
    ctx.clip();
    for (let i = 0; i < 150; i++) {
      const x = (left ? 91 : 205) + rnd() * 75;
      const y = 343 + rnd() * 86;
      ctx.globalAlpha = 0.08 + rnd() * 0.14;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (rnd() - 0.5) * 3, y + 2 + rnd() * 4);
      stroke(rnd() > 0.5 ? "#f1c37b" : "#704429", 0.55);
    }
    ctx.restore();
    ctx.globalAlpha = 1;
  }
  foreleg(true);
  foreleg(false);

  // Toes, creases and small claw tips
  for (const p of [{ x: 105, y: 413 }, { x: 231, y: 416 }]) {
    for (let i = 0; i < 3; i++) {
      ctx.beginPath();
      ctx.moveTo(p.x + i * 12, p.y - 3);
      ctx.quadraticCurveTo(p.x - 2 + i * 12, p.y + 5, p.x + 1 + i * 12, p.y + 11);
      stroke("rgba(99,61,34,.5)", 1.25);
      ctx.beginPath();
      ctx.moveTo(p.x + 1 + i * 12, p.y + 11);
      ctx.quadraticCurveTo(p.x + 4 + i * 12, p.y + 12, p.x + 6 + i * 12, p.y + 10);
      stroke("rgba(239,214,166,.6)", 0.9);
    }
  }
  ctx.beginPath();
  ctx.moveTo(150, 352);
  ctx.quadraticCurveTo(143, 376, 134, 392);
  ctx.moveTo(213, 352);
  ctx.quadraticCurveTo(220, 376, 229, 392);
  stroke("rgba(245,193,108,.2)", 2);

  // A few mane locks overlapping the chest
  for (let i = 0; i < 17; i++) {
    const x = 139 + i * 5.2;
    const y = 351 + Math.sin(i * 0.8) * 4;
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.quadraticCurveTo(x - 4, y + 8, x + (rnd() - 0.5) * 8, y + 17 + rnd() * 8);
    stroke(i % 3 ? "rgba(77,48,29,.65)" : "rgba(151,94,43,.55)", 1.5 + rnd());
  }

  // Foreground grass and seed heads
  for (let i = 0; i < 175; i++) {
    const x = rnd() * 512;
    const y = 423 + rnd() * 89;
    const h = 5 + rnd() * 24;
    const lean = (rnd() - 0.5) * 13;
    ctx.globalAlpha = 0.18 + rnd() * 0.4;
    ctx.strokeStyle = rnd() > 0.42 ? "#3f452d" : "#c4a365";
    ctx.lineWidth = 0.6 + rnd() * 0.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + lean * 0.25, y - h * 0.6, x + lean, y - h);
    ctx.stroke();
    if (rnd() > 0.82) {
      ctx.save();
      ctx.translate(x + lean, y - h);
      ctx.rotate(lean * 0.04);
      ellipse(0, 0, 1.2, 3.8, "rgba(76,67,39,.55)");
      ctx.restore();
    }
  }
  ctx.globalAlpha = 1;

  // Subtle dust, vignette and photographic grain
  for (let i = 0; i < 45; i++) {
    ellipse(rnd() * 512, 170 + rnd() * 260, 0.4 + rnd(), 0.4 + rnd(), "rgba(255,226,166,.16)");
  }
  g = ctx.createRadialGradient(256, 248, 170, 256, 256, 390);
  g.addColorStop(0, "rgba(31,24,18,0)");
  g.addColorStop(0.72, "rgba(31,24,18,.03)");
  g.addColorStop(1, "rgba(25,21,18,.25)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const grain = document.createElement("canvas");
  grain.width = grain.height = 256;
  const gc = grain.getContext("2d");
  const image = gc.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = rnd() > 0.5 ? 255 : 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 12 + rnd() * 15;
  }
  gc.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalAlpha = 0.12;
  ctx.globalCompositeOperation = "soft-light";
  ctx.drawImage(grain, 0, 0, 512, 512);
  ctx.restore();
}