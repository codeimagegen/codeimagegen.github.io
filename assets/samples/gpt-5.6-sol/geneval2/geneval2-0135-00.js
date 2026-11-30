async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#b7a487"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 812731;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, fill, rotation = 0) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  };

  const strokeEllipse = (x, y, rx, ry, stroke, width, rotation = 0) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.stroke();
    ctx.restore();
  };

  const path = (commands, fill, stroke, width = 1) => {
    ctx.beginPath();
    for (const c of commands) {
      if (c[0] === "M") ctx.moveTo(c[1], c[2]);
      else if (c[0] === "L") ctx.lineTo(c[1], c[2]);
      else if (c[0] === "C") ctx.bezierCurveTo(...c.slice(1));
      else if (c[0] === "Q") ctx.quadraticCurveTo(...c.slice(1));
      else if (c[0] === "Z") ctx.closePath();
    }
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  };

  // Warm, softly lit room.
  let g = ctx.createLinearGradient(0, 0, 0, 360);
  g.addColorStop(0, "#c8baa2");
  g.addColorStop(0.55, "#b8aa91");
  g.addColorStop(1, "#93816a");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 360);

  const light = ctx.createRadialGradient(252, 90, 8, 252, 130, 310);
  light.addColorStop(0, "rgba(255,247,215,.58)");
  light.addColorStop(0.55, "rgba(255,236,198,.15)");
  light.addColorStop(1, "rgba(73,50,35,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 512, 360);

  ctx.fillStyle = "#78664f";
  ctx.fillRect(0, 350, 512, 8);

  g = ctx.createLinearGradient(0, 350, 0, 512);
  g.addColorStop(0, "#806b50");
  g.addColorStop(1, "#4b3828");
  ctx.fillStyle = g;
  ctx.fillRect(0, 358, 512, 154);

  // Floor boards and subdued reflections.
  for (let y = 370; y < 512; y += 28) {
    ctx.strokeStyle = "rgba(35,22,14,.24)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + (y - 370) * 0.05);
    ctx.stroke();
  }
  for (let x = 18; x < 512; x += 60 + rand() * 45) {
    ctx.strokeStyle = "rgba(35,22,14,.18)";
    ctx.beginPath();
    ctx.moveTo(x, 358);
    ctx.lineTo(x + (x - 256) * .23, 512);
    ctx.stroke();
  }

  // Large grounding shadow.
  ctx.save();
  ctx.filter = "blur(15px)";
  ellipse(260, 459, 207, 34, "rgba(20,14,9,.55)");
  ctx.restore();

  function chair(x, y, s, stripeColors, angle = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.scale(s, s);

    ctx.save();
    ctx.filter = "blur(8px)";
    ellipse(82, 273, 77, 15, "rgba(30,20,13,.46)");
    ctx.restore();

    // Wooden legs.
    const wood = ctx.createLinearGradient(0, 0, 15, 0);
    wood.addColorStop(0, "#332017");
    wood.addColorStop(.42, "#765034");
    wood.addColorStop(.72, "#4c301f");
    wood.addColorStop(1, "#21140e");
    path([["M",21,230],["L",35,230],["L",30,281],["L",20,281],["Z"]], wood);
    path([["M",125,230],["L",139,230],["L",145,280],["L",135,280],["Z"]], wood);

    // Back silhouette.
    const back = new Path2D();
    back.moveTo(15, 23);
    back.bezierCurveTo(17, 6, 29, 0, 45, 0);
    back.lineTo(116, 0);
    back.bezierCurveTo(138, 1, 147, 11, 148, 31);
    back.lineTo(151, 174);
    back.bezierCurveTo(136, 191, 26, 191, 10, 173);
    back.closePath();

    ctx.save();
    ctx.shadowColor = "rgba(25,15,10,.5)";
    ctx.shadowBlur = 9;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "#44372e";
    ctx.fill(back);
    ctx.restore();

    ctx.save();
    ctx.clip(back);
    const base = ctx.createLinearGradient(0, 0, 160, 0);
    base.addColorStop(0, "#756f5d");
    base.addColorStop(.13, "#ddd2b7");
    base.addColorStop(.5, "#a69b7f");
    base.addColorStop(.87, "#e0d2b4");
    base.addColorStop(1, "#645846");
    ctx.fillStyle = base;
    ctx.fillRect(7, -2, 148, 190);

    const widths = [18, 12, 21, 10, 18, 13];
    let xx = 9;
    let i = 0;
    while (xx < 155) {
      const w = widths[i % widths.length];
      ctx.fillStyle = stripeColors[i % stripeColors.length];
      ctx.fillRect(xx, -2, w, 194);
      ctx.fillStyle = "rgba(255,255,255,.13)";
      ctx.fillRect(xx + 1, -2, 2, 194);
      ctx.fillStyle = "rgba(35,25,20,.14)";
      ctx.fillRect(xx + w - 2, -2, 2, 194);
      xx += w;
      i++;
    }

    // Upholstery highlights and wear.
    const sheen = ctx.createRadialGradient(78, 60, 5, 78, 80, 100);
    sheen.addColorStop(0, "rgba(255,255,244,.34)");
    sheen.addColorStop(1, "rgba(25,20,15,.2)");
    ctx.fillStyle = sheen;
    ctx.fillRect(5, -2, 152, 190);
    for (let n = 0; n < 230; n++) {
      ctx.fillStyle = `rgba(255,245,220,${rand() * .09})`;
      ctx.fillRect(10 + rand() * 140, rand() * 180, .5, 2 + rand() * 4);
    }
    ctx.restore();
    ctx.strokeStyle = "rgba(54,39,29,.7)";
    ctx.lineWidth = 3;
    ctx.stroke(back);

    // Seat.
    const seat = new Path2D();
    seat.moveTo(11, 166);
    seat.bezierCurveTo(30, 155, 130, 155, 151, 168);
    seat.lineTo(143, 221);
    seat.bezierCurveTo(121, 237, 32, 236, 17, 219);
    seat.closePath();
    ctx.save();
    ctx.clip(seat);
    ctx.fillStyle = "#b8aa8e";
    ctx.fillRect(0, 150, 160, 90);
    xx = 7;
    i = 0;
    while (xx < 158) {
      const w = widths[i % widths.length];
      ctx.fillStyle = stripeColors[i % stripeColors.length];
      ctx.fillRect(xx, 150, w, 95);
      ctx.fillStyle = "rgba(255,255,255,.14)";
      ctx.fillRect(xx + 1, 150, 2, 95);
      xx += w;
      i++;
    }
    const sg = ctx.createLinearGradient(0, 157, 0, 237);
    sg.addColorStop(0, "rgba(255,255,255,.27)");
    sg.addColorStop(.6, "rgba(0,0,0,.02)");
    sg.addColorStop(1, "rgba(33,20,13,.33)");
    ctx.fillStyle = sg;
    ctx.fillRect(0, 150, 160, 90);
    ctx.restore();
    ctx.strokeStyle = "#49382c";
    ctx.lineWidth = 3;
    ctx.stroke(seat);

    // Rolled arms.
    const armGrad = ctx.createLinearGradient(0, 150, 0, 232);
    armGrad.addColorStop(0, "#d2c4a5");
    armGrad.addColorStop(.5, "#8d8069");
    armGrad.addColorStop(1, "#574737");
    path([
      ["M",6,150],["C",-7,154,-10,171,-6,187],
      ["L",2,222],["C",5,234,20,238,31,226],
      ["L",34,204],["C",28,184,21,160,6,150],["Z"]
    ], armGrad, "#4a382b", 2);
    path([
      ["M",151,150],["C",166,154,171,172,167,188],
      ["L",160,222],["C",157,235,142,238,131,226],
      ["L",128,204],["C",133,181,139,159,151,150],["Z"]
    ], armGrad, "#4a382b", 2);

    ellipse(9, 166, 13, 18, "rgba(229,215,183,.48)", -.25);
    ellipse(150, 166, 13, 18, "rgba(229,215,183,.4)", .25);
    ctx.restore();
  }

  const stripesA = ["#dfd0ad", "#536d6c", "#c5b88f", "#8c4e3e"];
  const stripesB = ["#d8c9a6", "#6a7d72", "#ece0bf", "#805245"];
  const stripesC = ["#ded1b1", "#4e696c", "#c3b58e", "#995b44"];

  chair(13, 143, .77, stripesA, -.035);
  chair(191, 100, .80, stripesB, .005);
  chair(371, 141, .78, stripesC, .032);

  // Lion shadow between furniture.
  ctx.save();
  ctx.filter = "blur(12px)";
  ellipse(261, 448, 152, 31, "rgba(18,12,8,.58)");
  ctx.restore();

  // Tail curling to the right.
  ctx.lineCap = "round";
  ctx.strokeStyle = "#a66d32";
  ctx.lineWidth = 17;
  ctx.beginPath();
  ctx.moveTo(349, 398);
  ctx.bezierCurveTo(432, 387, 441, 442, 407, 458);
  ctx.bezierCurveTo(390, 466, 386, 452, 398, 445);
  ctx.stroke();
  ctx.strokeStyle = "rgba(242,183,88,.35)";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(350, 393);
  ctx.bezierCurveTo(421, 386, 434, 425, 418, 445);
  ctx.stroke();
  ellipse(397, 450, 16, 12, "#4a2b18", -.3);

  // Body.
  g = ctx.createRadialGradient(248, 347, 15, 256, 400, 150);
  g.addColorStop(0, "#d9a44e");
  g.addColorStop(.44, "#b87832");
  g.addColorStop(.8, "#855020");
  g.addColorStop(1, "#59331b");
  path([
    ["M",164,330],["C",184,302,220,295,260,299],
    ["C",315,300,361,326,379,368],
    ["C",394,404,366,438,327,449],
    ["C",276,464,195,452,155,421],
    ["C",126,398,132,354,164,330],["Z"]
  ], g);

  // Shoulder light.
  g = ctx.createRadialGradient(206, 340, 6, 222, 370, 95);
  g.addColorStop(0, "rgba(255,203,103,.65)");
  g.addColorStop(1, "rgba(141,77,27,0)");
  ctx.fillStyle = g;
  ellipse(225, 366, 90, 70, g, -.1);

  // Hind leg.
  path([
    ["M",319,374],["C",370,366,387,394,372,423],
    ["C",363,441,342,447,315,440],
    ["C",294,431,294,394,319,374],["Z"]
  ], "#9b5d27");
  ellipse(346, 435, 39, 18, "#8a4f23", -.08);

  // Forelegs.
  g = ctx.createLinearGradient(0, 335, 0, 476);
  g.addColorStop(0, "#c88938");
  g.addColorStop(.65, "#b26f2c");
  g.addColorStop(1, "#80501f");
  path([
    ["M",188,348],["C",204,340,222,349,224,367],
    ["L",218,457],["C",211,470,176,469,170,458],
    ["L",175,374],["C",176,360,179,352,188,348],["Z"]
  ], g);
  path([
    ["M",270,348],["C",287,340,304,351,305,369],
    ["L",309,458],["C",302,472,266,472,259,458],
    ["L",257,375],["C",257,360,262,352,270,348],["Z"]
  ], g);

  ellipse(193, 459, 28, 14, "#a86829");
  ellipse(284, 460, 29, 14, "#a86829");
  for (const px of [181, 192, 203, 272, 284, 296]) {
    ctx.strokeStyle = "rgba(70,39,18,.65)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(px, 455);
    ctx.lineTo(px - 1, 465);
    ctx.stroke();
  }

  // Mane, built from many overlapping dark fur locks.
  const maneGrad = ctx.createRadialGradient(245, 267, 25, 245, 278, 111);
  maneGrad.addColorStop(0, "#b4722d");
  maneGrad.addColorStop(.35, "#79431f");
  maneGrad.addColorStop(.72, "#4b2918");
  maneGrad.addColorStop(1, "#29170f");
  ellipse(243, 278, 105, 112, maneGrad);

  const maneColors = ["#2c180f", "#402216", "#56301a", "#6b3b1d", "#7b4822"];
  for (let i = 0; i < 170; i++) {
    const a = rand() * Math.PI * 2;
    const r = 55 + rand() * 53;
    const x = 243 + Math.cos(a) * r * .9;
    const y = 278 + Math.sin(a) * r * 1.03;
    const len = 8 + rand() * 19;
    ctx.strokeStyle = maneColors[(rand() * maneColors.length) | 0];
    ctx.lineWidth = 1.2 + rand() * 3.8;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(a + .35) * len * .6,
      y + Math.sin(a + .35) * len * .6,
      x + Math.cos(a) * len,
      y + Math.sin(a) * len
    );
    ctx.stroke();
  }

  // Ears.
  path([
    ["M",184,216],["C",174,192,186,180,207,195],
    ["C",213,205,208,222,199,229],["Z"]
  ], "#7c4723");
  path([
    ["M",281,202],["C",301,181,316,194,308,220],
    ["C",304,230,293,231,282,224],["Z"]
  ], "#74401f");
  ellipse(193, 205, 10, 12, "#40231a", -.45);
  ellipse(299, 207, 10, 12, "#3e2319", .45);

  // Face.
  g = ctx.createRadialGradient(239, 232, 7, 242, 264, 67);
  g.addColorStop(0, "#dfa34e");
  g.addColorStop(.45, "#c27d35");
  g.addColorStop(1, "#875025");
  path([
    ["M",207,211],["C",224,194,261,192,281,210],
    ["C",298,228,294,268,278,291],
    ["C",263,311,228,311,210,290],
    ["C",190,266,190,229,207,211],["Z"]
  ], g);

  // Brow and muzzle planes.
  path([
    ["M",205,229],["C",217,214,231,215,239,229],
    ["C",231,239,217,242,205,234],["Z"]
  ], "rgba(105,57,24,.42)");
  path([
    ["M",247,228],["C",258,213,277,215,284,230],
    ["C",274,240,258,241,247,234],["Z"]
  ], "rgba(105,57,24,.42)");

  ellipse(224, 240, 13, 8, "#d49a4b", -.08);
  ellipse(267, 240, 13, 8, "#d49a4b", .08);

  // Eyes.
  path([["M",209,236],["Q",224,226,238,236],["Q",224,243,209,236],["Z"]], "#352418");
  path([["M",250,236],["Q",266,226,280,236],["Q",265,243,250,236],["Z"]], "#342217");
  ellipse(224, 235, 4.5, 5.5, "#b88d38");
  ellipse(265, 235, 4.5, 5.5, "#b88d38");
  ellipse(224, 235, 1.6, 5, "#0c0a07");
  ellipse(265, 235, 1.6, 5, "#0c0a07");
  ellipse(222.8, 232.8, 1.1, 1.1, "#fff8db");
  ellipse(263.8, 232.8, 1.1, 1.1, "#fff8db");

  // Muzzle.
  ellipse(226, 274, 27, 22, "#d8a961", -.05);
  ellipse(263, 274, 27, 22, "#d4a25c", .05);
  g = ctx.createLinearGradient(0, 255, 0, 272);
  g.addColorStop(0, "#4d2d21");
  g.addColorStop(1, "#1f1410");
  path([
    ["M",229,255],["C",237,250,252,250,260,255],
    ["C",259,264,251,269,244,269],
    ["C",237,268,230,264,229,255],["Z"]
  ], g);

  ctx.strokeStyle = "#42251a";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(244, 268);
  ctx.quadraticCurveTo(244, 280, 233, 284);
  ctx.moveTo(244, 278);
  ctx.quadraticCurveTo(252, 286, 262, 282);
  ctx.stroke();

  path([
    ["M",233,284],["C",241,290,253,289,261,283],
    ["C",255,298,238,300,233,284],["Z"]
  ], "#5d2821");
  ellipse(247, 291, 9, 3, "#a9534b");

  // Whisker pores and whiskers.
  for (let i = 0; i < 24; i++) {
    const side = i < 12 ? -1 : 1;
    const x = 244 + side * (10 + rand() * 19);
    const y = 268 + rand() * 17;
    ellipse(x, y, .8, .65, "rgba(55,32,19,.65)");
  }
  ctx.strokeStyle = "rgba(244,226,188,.7)";
  ctx.lineWidth = .8;
  for (let i = 0; i < 10; i++) {
    const yy = 273 + i * 2.2;
    ctx.beginPath();
    ctx.moveTo(219, yy);
    ctx.quadraticCurveTo(188 - i * 1.4, yy - 6 + i, 165 - i * 2, yy - 10 + i * 1.2);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(270, yy);
    ctx.quadraticCurveTo(301 + i * 1.4, yy - 6 + i, 325 + i * 2, yy - 10 + i * 1.2);
    ctx.stroke();
  }

  // Fine fur highlights across face and body.
  ctx.lineCap = "round";
  for (let i = 0; i < 260; i++) {
    const a = rand() * Math.PI * 2;
    const rr = Math.sqrt(rand());
    const x = 244 + Math.cos(a) * rr * 47;
    const y = 253 + Math.sin(a) * rr * 55;
    ctx.strokeStyle = `rgba(255,203,112,${.04 + rand() * .13})`;
    ctx.lineWidth = .4 + rand() * .6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (x - 244) * .045, y + 2 + rand() * 3);
    ctx.stroke();
  }
  for (let i = 0; i < 180; i++) {
    const x = 150 + rand() * 220;
    const y = 329 + rand() * 112;
    ctx.strokeStyle = `rgba(255,197,89,${rand() * .1})`;
    ctx.lineWidth = .5;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2 + rand() * 4, y + rand() * 2);
    ctx.stroke();
  }

  // Vignette.
  g = ctx.createRadialGradient(256, 246, 180, 256, 250, 365);
  g.addColorStop(.55, "rgba(25,15,9,0)");
  g.addColorStop(1, "rgba(20,12,8,.52)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle photographic grain.
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 11000; i++) {
    const v = rand() > .5 ? 255 : 20;
    ctx.fillStyle = `rgba(${v},${v},${v},${.008 + rand() * .018})`;
    ctx.fillRect(rand() * 512, rand() * 512, .55 + rand(), .55 + rand());
  }
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}