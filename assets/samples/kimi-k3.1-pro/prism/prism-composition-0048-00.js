async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    position: "relative",
    overflow: "hidden",
    background: "#173922"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const TAU = Math.PI * 2;
  let seed = 734921;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const between = (a, b) => a + (b - a) * rnd();

  function oval(x, y, rx, ry, rotation, color) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }

  // Deep, sunlit woodland background.
  let g = ctx.createLinearGradient(0, 0, 80, 512);
  g.addColorStop(0, "#486c36");
  g.addColorStop(0.35, "#2d592f");
  g.addColorStop(0.72, "#173d28");
  g.addColorStop(1, "#0b281c");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  g = ctx.createRadialGradient(65, 25, 5, 65, 25, 340);
  g.addColorStop(0, "rgba(224,239,151,.40)");
  g.addColorStop(0.35, "rgba(156,190,93,.13)");
  g.addColorStop(1, "rgba(20,47,25,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = "blur(13px)";
  for (let i = 0; i < 95; i++) {
    const x = between(-60, 570);
    const y = between(-50, 560);
    const rx = between(18, 76);
    const ry = between(8, 35);
    const light = rnd();
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(between(-Math.PI, Math.PI));
    const lg = ctx.createLinearGradient(-rx, 0, rx, 0);
    lg.addColorStop(0, light > 0.65 ? "rgba(129,158,66,.30)" : "rgba(20,67,37,.48)");
    lg.addColorStop(0.5, light > 0.65 ? "rgba(85,128,50,.42)" : "rgba(45,91,43,.40)");
    lg.addColorStop(1, "rgba(6,38,25,.18)");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Soft distant stems.
  ctx.save();
  ctx.filter = "blur(3px)";
  ctx.lineCap = "round";
  for (let i = 0; i < 18; i++) {
    const x = between(-30, 540);
    ctx.strokeStyle = `rgba(${25 + rnd() * 35},${70 + rnd() * 50},${28 + rnd() * 25},.35)`;
    ctx.lineWidth = between(2, 6);
    ctx.beginPath();
    ctx.moveTo(x, 540);
    ctx.bezierCurveTo(x + between(-50, 50), 380, x + between(-80, 80), 200, x + between(-70, 70), between(-40, 180));
    ctx.stroke();
  }
  ctx.restore();

  function distantBloom(x, y, r, blur, alpha) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, 0.78);
    ctx.filter = `blur(${blur}px)`;
    ctx.globalAlpha = alpha;
    for (let i = 0; i < 15; i++) {
      ctx.save();
      ctx.rotate(i * TAU / 15);
      const pg = ctx.createLinearGradient(0, 0, r, 0);
      pg.addColorStop(0, "#b68312");
      pg.addColorStop(0.45, "#f5cf2e");
      pg.addColorStop(1, "#fff17a");
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.ellipse(r * 0.58, 0, r * 0.48, r * 0.14, 0, 0, TAU);
      ctx.fill();
      ctx.restore();
    }
    oval(0, 0, r * 0.24, r * 0.24, 0, "#a66c13");
    ctx.restore();
  }

  distantBloom(57, 131, 40, 7, 0.64);
  distantBloom(454, 278, 49, 9, 0.52);
  distantBloom(435, 62, 25, 6, 0.48);
  distantBloom(70, 433, 35, 10, 0.28);

  // Luminous defocused highlights.
  ctx.save();
  ctx.filter = "blur(3px)";
  for (let i = 0; i < 38; i++) {
    const x = between(-20, 532);
    const y = between(-20, 500);
    const r = between(3, 19);
    const bg = ctx.createRadialGradient(x - r * 0.25, y - r * 0.25, 0, x, y, r);
    bg.addColorStop(0, `rgba(231,241,167,${between(0.09, 0.25)})`);
    bg.addColorStop(0.65, "rgba(184,211,117,.07)");
    bg.addColorStop(1, "rgba(184,211,117,0)");
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, TAU);
    ctx.fill();
  }
  ctx.restore();

  // Stem and leaves beneath the principal bloom.
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#214c27";
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(322, 530);
  ctx.bezierCurveTo(315, 467, 289, 422, 278, 374);
  ctx.stroke();
  ctx.strokeStyle = "rgba(116,151,64,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(318, 526);
  ctx.bezierCurveTo(310, 465, 287, 421, 278, 379);
  ctx.stroke();

  function leaf(x, y, length, width, angle) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    const lg = ctx.createLinearGradient(0, -width, length, width);
    lg.addColorStop(0, "#183e25");
    lg.addColorStop(0.45, "#47753a");
    lg.addColorStop(1, "#163e28");
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(length * 0.28, -width, length * 0.77, -width * 0.8, length, 0);
    ctx.bezierCurveTo(length * 0.7, width * 0.75, length * 0.23, width * 0.72, 0, 0);
    ctx.fill();
    ctx.strokeStyle = "rgba(151,177,91,.38)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(3, 0);
    ctx.quadraticCurveTo(length * 0.5, -2, length * 0.93, 0);
    ctx.stroke();
    ctx.restore();
  }
  leaf(307, 462, 105, 25, 2.82);
  leaf(302, 439, 82, 21, 0.28);
  ctx.restore();

  // Main yellow flower.
  ctx.save();
  ctx.translate(279, 382);
  ctx.scale(1.06, 0.79);

  function petal(angle, length, width, front) {
    ctx.save();
    ctx.rotate(angle);
    const pg = ctx.createLinearGradient(8, -width, length, width);
    pg.addColorStop(0, front ? "#c77a08" : "#a96a08");
    pg.addColorStop(0.18, "#efa914");
    pg.addColorStop(0.53, front ? "#ffd934" : "#f4bd1d");
    pg.addColorStop(0.82, front ? "#ffeb59" : "#f8d63c");
    pg.addColorStop(1, front ? "#fff28a" : "#f8dd55");
    ctx.fillStyle = pg;
    ctx.shadowColor = "rgba(59,45,4,.24)";
    ctx.shadowBlur = 3;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(10, -5);
    ctx.bezierCurveTo(length * 0.27, -width * 0.75, length * 0.72, -width * 0.62, length - 3, -width * 0.13);
    ctx.quadraticCurveTo(length + 4, 0, length - 2, width * 0.16);
    ctx.bezierCurveTo(length * 0.73, width * 0.66, length * 0.28, width * 0.75, 10, 5);
    ctx.quadraticCurveTo(5, 0, 10, -5);
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(174,112,6,.28)";
    ctx.lineWidth = 0.65;
    ctx.stroke();

    for (let v = -2; v <= 2; v++) {
      ctx.strokeStyle = v === 0 ? "rgba(255,250,156,.40)" : "rgba(203,139,14,.20)";
      ctx.lineWidth = v === 0 ? 0.8 : 0.45;
      ctx.beginPath();
      ctx.moveTo(18, v * 1.1);
      ctx.bezierCurveTo(length * 0.38, v * width * 0.14, length * 0.7, v * width * 0.17, length * 0.91, v * width * 0.06);
      ctx.stroke();
    }
    ctx.restore();
  }

  const backPetals = [];
  for (let i = 0; i < 20; i++) {
    backPetals.push({
      a: i * TAU / 20 + between(-0.055, 0.055),
      l: between(92, 124),
      w: between(16, 24)
    });
  }
  backPetals.sort((a, b) => Math.sin(a.a) - Math.sin(b.a));
  backPetals.forEach(p => petal(p.a, p.l, p.w, false));

  const frontPetals = [];
  for (let i = 0; i < 17; i++) {
    frontPetals.push({
      a: i * TAU / 17 + 0.12 + between(-0.045, 0.045),
      l: between(78, 108),
      w: between(14, 21)
    });
  }
  frontPetals.sort((a, b) => Math.sin(a.a) - Math.sin(b.a));
  frontPetals.forEach(p => petal(p.a, p.l, p.w, true));

  ctx.shadowColor = "rgba(64,37,2,.45)";
  ctx.shadowBlur = 8;
  let dg = ctx.createRadialGradient(-8, -10, 2, 0, 0, 34);
  dg.addColorStop(0, "#f9c52c");
  dg.addColorStop(0.45, "#d99310");
  dg.addColorStop(0.82, "#a96208");
  dg.addColorStop(1, "#71400a");
  ctx.fillStyle = dg;
  ctx.beginPath();
  ctx.arc(0, 0, 32, 0, TAU);
  ctx.fill();
  ctx.shadowColor = "transparent";

  for (let i = 0; i < 520; i++) {
    const r = 30 * Math.sqrt((i + 0.5) / 520);
    const a = i * 2.39996323;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    const size = between(0.65, 1.65);
    ctx.fillStyle = rnd() > 0.48
      ? `rgba(255,${Math.floor(between(180, 224))},43,.9)`
      : `rgba(${Math.floor(between(123, 181))},${Math.floor(between(69, 117))},7,.9)`;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, TAU);
    ctx.fill();
    if (rnd() > 0.68) {
      ctx.fillStyle = "rgba(255,239,105,.62)";
      ctx.fillRect(x - 0.3, y - size, 0.65, 0.8);
    }
  }
  ctx.restore();

  const forePath = new Path2D(
    "M0 0 C18-48 56-108 109-146 C137-166 176-177 197-166 C204-144 191-106 174-73 C152-32 116 1 72 17 C43 28 17 20 0 0 Z"
  );
  const hindPath = new Path2D(
    "M0 4 C34-9 81-15 119 0 C146 10 161 30 157 50 C155 64 145 75 132 81 L139 116 C127 108 119 95 115 82 C87 96 54 87 29 68 C10 53 1 29 0 4 Z"
  );

  function marking(x, y, rx, ry, rotation, blue = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    const mg = ctx.createRadialGradient(-rx * 0.28, -ry * 0.35, 0.2, 0, 0, Math.max(rx, ry));
    if (blue) {
      mg.addColorStop(0, "#a0d8dc");
      mg.addColorStop(0.28, "#68aec4");
      mg.addColorStop(0.65, "#34789f");
      mg.addColorStop(1, "#173b67");
    } else {
      mg.addColorStop(0, "#fffbe1");
      mg.addColorStop(0.45, "#eee8bd");
      mg.addColorStop(1, "#c6bd82");
    }
    ctx.fillStyle = mg;
    ctx.beginPath();
    ctx.moveTo(-rx, -ry * 0.08);
    ctx.bezierCurveTo(-rx * 0.85, -ry * 0.85, rx * 0.25, -ry * 1.08, rx * 0.86, -ry * 0.42);
    ctx.bezierCurveTo(rx * 1.15, ry * 0.08, rx * 0.62, ry * 0.88, -rx * 0.18, ry * 0.91);
    ctx.bezierCurveTo(-rx * 0.92, ry * 0.76, -rx * 1.12, ry * 0.28, -rx, -ry * 0.08);
    ctx.fill();
    ctx.strokeStyle = blue ? "rgba(8,25,47,.55)" : "rgba(80,75,47,.28)";
    ctx.lineWidth = 0.45;
    ctx.stroke();
    ctx.restore();
  }

  function wingVeins(fore) {
    ctx.lineCap = "round";
    const ends = fore
      ? [[194,-160],[188,-133],[177,-103],[161,-73],[140,-45],[112,-20],[78,3],[43,16]]
      : [[149,19],[156,42],[145,65],[126,81],[101,88],[73,83],[46,71],[26,55]];
    for (const e of ends) {
      ctx.strokeStyle = "rgba(0,2,3,.78)";
      ctx.lineWidth = fore ? 2 : 1.8;
      ctx.beginPath();
      ctx.moveTo(3, fore ? -1 : 7);
      ctx.bezierCurveTo(e[0] * 0.28, e[1] * 0.18, e[0] * 0.66, e[1] * 0.79, e[0], e[1]);
      ctx.stroke();
      ctx.strokeStyle = "rgba(110,127,122,.26)";
      ctx.lineWidth = 0.55;
      ctx.beginPath();
      ctx.moveTo(4, fore ? -2 : 6);
      ctx.bezierCurveTo(e[0] * 0.29, e[1] * 0.18 - 1, e[0] * 0.66, e[1] * 0.79 - 1, e[0], e[1] - 1);
      ctx.stroke();
    }
    ctx.strokeStyle = "rgba(95,108,104,.20)";
    ctx.lineWidth = 0.7;
    if (fore) {
      for (let i = 0; i < 5; i++) {
        ctx.beginPath();
        ctx.moveTo(65 + i * 19, -50 - i * 18);
        ctx.quadraticCurveTo(85 + i * 17, -43 - i * 19, 108 + i * 15, -48 - i * 20);
        ctx.stroke();
      }
    } else {
      ctx.beginPath();
      ctx.moveTo(35, 27);
      ctx.bezierCurveTo(72, 16, 117, 22, 147, 43);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(29, 47);
      ctx.bezierCurveTo(69, 39, 109, 49, 135, 69);
      ctx.stroke();
    }
  }

  function drawWing(side, fore) {
    ctx.save();
    ctx.translate(276, 250);
    const perspectiveX = side < 0 ? 1.02 : 0.96;
    const perspectiveY = side < 0 ? 1 : 0.975;
    ctx.scale(side * perspectiveX, perspectiveY);
    const p = fore ? forePath : hindPath;

    ctx.shadowColor = "rgba(2,12,8,.50)";
    ctx.shadowBlur = fore ? 9 : 7;
    ctx.shadowOffsetX = side * 2;
    ctx.shadowOffsetY = 5;
    const wg = ctx.createLinearGradient(10, fore ? -150 : 0, 180, fore ? 10 : 90);
    wg.addColorStop(0, "#202a2a");
    wg.addColorStop(0.28, "#101819");
    wg.addColorStop(0.62, "#080d0f");
    wg.addColorStop(1, "#020506");
    ctx.fillStyle = wg;
    ctx.fill(p);
    ctx.shadowColor = "transparent";

    ctx.save();
    ctx.clip(p);

    // Iridescent and matte scales.
    for (let i = 0; i < (fore ? 1000 : 760); i++) {
      const x = between(-3, 207);
      const y = fore ? between(-177, 28) : between(-14, 116);
      const pale = rnd() > 0.76;
      ctx.strokeStyle = pale
        ? `rgba(124,145,139,${between(0.025, 0.10)})`
        : `rgba(0,0,0,${between(0.05, 0.20)})`;
      ctx.lineWidth = between(0.25, 0.7);
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + between(0.5, 1.8), y + between(-0.2, 0.8));
      ctx.stroke();
    }

    const sheen = ctx.createLinearGradient(0, -150, 165, 80);
    sheen.addColorStop(0, "rgba(142,161,148,.11)");
    sheen.addColorStop(0.35, "rgba(61,83,80,.025)");
    sheen.addColorStop(1, "rgba(0,0,0,.18)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-5, -185, 220, 310);

    wingVeins(fore);

    if (fore) {
      const outer = [
        [190,-153,3.6,7.2,-0.12], [188,-132,3.8,7.5,-0.28],
        [179,-109,4.1,8,-0.38], [166,-84,4.4,8.2,-0.55],
        [149,-59,4.7,8.4,-0.70], [128,-37,4.8,8.2,-0.85],
        [103,-18,4.8,7.7,-1.02], [76,-2,4.6,7.2,-1.15],
        [49,9,4.1,6.3,-1.28], [26,10,3.1,5.1,-1.35]
      ];
      outer.forEach(s => marking(...s, false));

      const band = [
        [164,-143,5.1,10.2,-0.72], [143,-122,5.7,11,-0.75],
        [121,-99,6.1,11.5,-0.78], [99,-75,6.3,11.5,-0.80],
        [77,-52,6.1,10.8,-0.83], [55,-31,5.5,9.5,-0.86],
        [34,-15,4.2,7.2,-0.80]
      ];
      band.forEach(s => marking(...s, false));

      marking(184, -159, 2.2, 4.5, -0.2);
      marking(18, -3, 2.2, 7.5, -0.55);
      marking(28, -12, 1.8, 6.5, -0.62);
    } else {
      const blues = [
        [35,38,8.2,5.4,-0.45], [55,52,10,6.2,-0.18],
        [79,60,10.8,6.5,0.02], [103,59,10.5,6.4,0.20],
        [126,49,9.4,5.9,0.48], [143,33,7.1,5.1,0.75]
      ];
      blues.forEach(s => marking(...s, true));

      const margins = [
        [145,15,3.4,5.6,0.65], [153,38,3.6,6.2,0.28],
        [147,61,4.1,6.3,-0.20], [130,77,4.6,6.4,-0.65],
        [106,86,4.8,6.2,-1.0], [80,86,4.7,5.8,-1.2],
        [56,77,4.2,5.5,-1.0], [36,64,3.4,4.8,-0.8]
      ];
      margins.forEach(s => marking(...s, false));

      // Characteristic orange-and-black eyespot near the inner hindwing.
      ctx.save();
      ctx.translate(23, 51);
      ctx.rotate(-0.25);
      let eg = ctx.createRadialGradient(-2, -2, 1, 0, 0, 10);
      eg.addColorStop(0, "#ffd061");
      eg.addColorStop(0.45, "#e88b27");
      eg.addColorStop(0.8, "#b64b16");
      eg.addColorStop(1, "#542415");
      ctx.fillStyle = eg;
      ctx.beginPath();
      ctx.ellipse(0, 0, 8.5, 10, 0, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#071015";
      ctx.beginPath();
      ctx.ellipse(2.2, -1.5, 4.2, 6.3, 0.1, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "rgba(137,199,208,.72)";
      ctx.beginPath();
      ctx.ellipse(-2.5, -5, 1.7, 2.2, 0, 0, TAU);
      ctx.fill();
      ctx.restore();

      // Fine blue scales around the principal band.
      for (let i = 0; i < 170; i++) {
        const x = between(28, 145);
        const y = between(30, 70);
        ctx.fillStyle = `rgba(${Math.floor(between(59, 116))},${Math.floor(between(120, 184))},${Math.floor(between(157, 205))},${between(0.08, 0.34)})`;
        ctx.fillRect(x, y, between(0.35, 1.1), between(0.35, 1));
      }

      ctx.strokeStyle = "rgba(230,224,177,.72)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(129, 84);
      ctx.quadraticCurveTo(132, 96, 136, 105);
      ctx.stroke();
    }

    ctx.restore();
    ctx.strokeStyle = "rgba(0,0,0,.9)";
    ctx.lineWidth = 1.5;
    ctx.stroke(p);
    ctx.strokeStyle = "rgba(130,145,132,.15)";
    ctx.lineWidth = 0.55;
    ctx.stroke(p);
    ctx.restore();
  }

  drawWing(-1, false);
  drawWing(1, false);
  drawWing(-1, true);
  drawWing(1, true);

  // Antennae, legs and body.
  ctx.save();
  ctx.lineCap = "round";
  ctx.strokeStyle = "#111814";
  ctx.lineWidth = 1.25;
  ctx.beginPath();
  ctx.moveTo(273, 235);
  ctx.bezierCurveTo(267, 216, 248, 202, 244, 180);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(279, 235);
  ctx.bezierCurveTo(284, 214, 305, 202, 309, 179);
  ctx.stroke();
  ctx.strokeStyle = "rgba(152,157,125,.45)";
  ctx.lineWidth = 0.35;
  ctx.beginPath();
  ctx.moveTo(272.5, 234);
  ctx.bezierCurveTo(266, 215, 248, 201, 244, 180);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(279.5, 234);
  ctx.bezierCurveTo(285, 214, 305, 201, 309, 179);
  ctx.stroke();
  oval(243.5, 178.5, 1.8, 4.1, -0.25, "#141a15");
  oval(309.5, 177.5, 1.8, 4.2, 0.25, "#141a15");

  const legs = [
    [272,257,253,285,246,326,237,355],
    [280,258,298,286,305,321,319,356],
    [271,263,258,301,264,337,255,369],
    [281,264,291,301,286,338,296,369],
    [273,257,250,270,237,294,226,318],
    [280,257,301,270,316,294,326,319]
  ];
  for (const l of legs) {
    ctx.strokeStyle = "rgba(11,17,13,.94)";
    ctx.lineWidth = 1.25;
    ctx.beginPath();
    ctx.moveTo(l[0], l[1]);
    ctx.lineTo(l[2], l[3]);
    ctx.lineTo(l[4], l[5]);
    ctx.lineTo(l[6], l[7]);
    ctx.stroke();
    ctx.strokeStyle = "rgba(144,145,103,.32)";
    ctx.lineWidth = 0.35;
    ctx.beginPath();
    ctx.moveTo(l[0] - 0.5, l[1]);
    ctx.lineTo(l[2] - 0.5, l[3]);
    ctx.lineTo(l[4] - 0.5, l[5]);
    ctx.stroke();
    oval(l[2], l[3], 1.4, 1.4, 0, "#20251b");
    oval(l[4], l[5], 1.2, 1.2, 0, "#20251b");
  }

  ctx.shadowColor = "rgba(0,0,0,.5)";
  ctx.shadowBlur = 5;
  ctx.shadowOffsetY = 2;
  const ag = ctx.createLinearGradient(268, 0, 286, 0);
  ag.addColorStop(0, "#050908");
  ag.addColorStop(0.35, "#35413a");
  ag.addColorStop(0.55, "#1c2723");
  ag.addColorStop(1, "#030706");
  ctx.fillStyle = ag;
  ctx.beginPath();
  ctx.moveTo(271, 252);
  ctx.bezierCurveTo(269, 275, 271, 310, 275, 329);
  ctx.quadraticCurveTo(278, 339, 282, 329);
  ctx.bezierCurveTo(286, 304, 285, 274, 281, 252);
  ctx.closePath();
  ctx.fill();
  ctx.shadowColor = "transparent";

  for (let y = 270; y < 324; y += 9) {
    ctx.strokeStyle = "rgba(115,125,101,.30)";
    ctx.lineWidth = 0.7;
    ctx.beginPath();
    ctx.moveTo(271.8, y);
    ctx.quadraticCurveTo(278, y + 2.5, 283.7, y);
    ctx.stroke();
    oval(272.7, y + 3, 0.9, 1.5, 0, "rgba(221,213,158,.65)");
    oval(282.6, y + 3, 0.8, 1.4, 0, "rgba(221,213,158,.55)");
  }

  const tg = ctx.createRadialGradient(273, 244, 1, 276, 251, 17);
  tg.addColorStop(0, "#536057");
  tg.addColorStop(0.35, "#26332d");
  tg.addColorStop(1, "#050a08");
  ctx.fillStyle = tg;
  ctx.beginPath();
  ctx.ellipse(276, 251, 9.2, 16.5, -0.03, 0, TAU);
  ctx.fill();

  for (let i = 0; i < 100; i++) {
    const a = between(0, TAU);
    const x = 276 + Math.cos(a) * between(4, 9);
    const y = 251 + Math.sin(a) * between(8, 16);
    ctx.strokeStyle = rnd() > 0.55 ? "rgba(160,164,132,.28)" : "rgba(2,5,4,.52)";
    ctx.lineWidth = between(0.3, 0.65);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + Math.cos(a) * between(1, 3), y + Math.sin(a) * between(1, 3));
    ctx.stroke();
  }

  const hg = ctx.createRadialGradient(273, 231, 1, 276, 235, 8);
  hg.addColorStop(0, "#46534a");
  hg.addColorStop(0.5, "#1b2721");
  hg.addColorStop(1, "#050907");
  ctx.fillStyle = hg;
  ctx.beginPath();
  ctx.arc(276, 235, 7.2, 0, TAU);
  ctx.fill();
  oval(271.4, 234, 2.1, 3.1, -0.2, "#080c0b");
  oval(280.6, 234, 2.1, 3.1, 0.2, "#080c0b");
  oval(271, 232.8, 0.55, 0.75, 0, "rgba(190,205,173,.55)");
  oval(280.2, 232.8, 0.55, 0.75, 0, "rgba(190,205,173,.48)");
  ctx.restore();

  // Minute pollen grains anchoring the feet to the flower.
  for (let i = 0; i < 45; i++) {
    const x = between(245, 310);
    const y = between(356, 378);
    ctx.fillStyle = `rgba(255,${Math.floor(between(190, 230))},65,${between(0.18, 0.55)})`;
    ctx.beginPath();
    ctx.arc(x, y, between(0.25, 0.8), 0, TAU);
    ctx.fill();
  }

  // Gentle photographic vignette and fine sensor grain.
  g = ctx.createRadialGradient(255, 237, 145, 256, 256, 390);
  g.addColorStop(0, "rgba(3,13,7,0)");
  g.addColorStop(0.66, "rgba(3,13,7,.03)");
  g.addColorStop(1, "rgba(2,15,9,.38)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 6500; i++) {
    const v = rnd() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${between(0.006, 0.022)})`;
    ctx.fillRect(rnd() * 512, rnd() * 512, 0.65, 0.65);
  }
}