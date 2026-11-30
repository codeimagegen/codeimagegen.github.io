async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#b98c62";

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  const path = (fn, fill, stroke, width = 1) => {
    ctx.beginPath();
    fn(ctx);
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

  const ellipse = (x, y, rx, ry, rotation, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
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

  // Back wall
  let g = ctx.createLinearGradient(0, 0, 0, 119);
  g.addColorStop(0, "#e8e3d8");
  g.addColorStop(0.7, "#ddd6c9");
  g.addColorStop(1, "#cfc4b4");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 118);

  // Soft window illumination on wall
  const wallGlow = ctx.createRadialGradient(110, 40, 4, 110, 40, 170);
  wallGlow.addColorStop(0, "rgba(255,255,248,.72)");
  wallGlow.addColorStop(1, "rgba(255,255,248,0)");
  ctx.fillStyle = wallGlow;
  ctx.fillRect(0, 0, 300, 120);

  // Baseboard
  g = ctx.createLinearGradient(0, 101, 0, 122);
  g.addColorStop(0, "#f2eee5");
  g.addColorStop(0.45, "#ded7ca");
  g.addColorStop(0.55, "#b7aa99");
  g.addColorStop(1, "#8b7762");
  ctx.fillStyle = g;
  ctx.fillRect(0, 101, 512, 20);
  ctx.fillStyle = "rgba(71,49,32,.22)";
  ctx.fillRect(0, 119, 512, 3);

  // Perspective hardwood floor
  const horizon = 119;
  const vanishX = 260;
  const bottomXs = [-170, -35, 92, 214, 332, 452, 590, 730];
  const rows = [119, 143, 171, 205, 246, 294, 351, 421, 512];
  const woodColors = ["#b78255", "#c18d5f", "#a9754d", "#bd8759", "#c79364"];

  function px(bottomX, y) {
    return vanishX + (bottomX - vanishX) * ((y - horizon) / (512 - horizon));
  }

  for (let r = 0; r < rows.length - 1; r++) {
    const y1 = rows[r], y2 = rows[r + 1];
    for (let c = 0; c < bottomXs.length - 1; c++) {
      const seed = (r * 11 + c * 7) % woodColors.length;
      const grad = ctx.createLinearGradient(0, y1, 0, y2);
      grad.addColorStop(0, woodColors[seed]);
      grad.addColorStop(0.55, woodColors[(seed + 1) % woodColors.length]);
      grad.addColorStop(1, woodColors[seed]);
      path(p => {
        p.moveTo(px(bottomXs[c], y1), y1);
        p.lineTo(px(bottomXs[c + 1], y1), y1);
        p.lineTo(px(bottomXs[c + 1], y2), y2);
        p.lineTo(px(bottomXs[c], y2), y2);
        p.closePath();
      }, grad);
    }
  }

  // Board seams
  ctx.strokeStyle = "rgba(73,44,23,.42)";
  ctx.lineWidth = 1;
  for (const bx of bottomXs) {
    ctx.beginPath();
    ctx.moveTo(vanishX, horizon);
    ctx.lineTo(bx, 512);
    ctx.stroke();
  }
  for (const y of rows.slice(1)) {
    ctx.strokeStyle = "rgba(74,43,23,.38)";
    ctx.lineWidth = y > 350 ? 1.25 : 0.75;
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,222,174,.15)";
    ctx.beginPath();
    ctx.moveTo(0, y + 1.4);
    ctx.lineTo(512, y + 1.4);
    ctx.stroke();
  }

  // Wood grain
  ctx.save();
  ctx.globalAlpha = 0.23;
  for (let i = 0; i < 105; i++) {
    const y = 125 + ((i * 47) % 380);
    const x = ((i * 83) % 560) - 25;
    const len = 18 + ((i * 31) % 75);
    ctx.strokeStyle = i % 3 ? "#704622" : "#ecd0a1";
    ctx.lineWidth = 0.45 + (y / 512) * 0.45;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + len * .25, y - 1.8, x + len * .7, y + 1.5, x + len, y);
    ctx.stroke();
  }
  ctx.restore();

  // Broad light reflected across floor
  const light = ctx.createLinearGradient(20, 110, 390, 510);
  light.addColorStop(0, "rgba(255,247,217,.24)");
  light.addColorStop(0.45, "rgba(255,240,204,.08)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  path(p => {
    p.moveTo(22, 119);
    p.lineTo(159, 119);
    p.lineTo(369, 512);
    p.lineTo(29, 512);
    p.closePath();
  }, light);

  // Person's contact shadow
  ctx.save();
  ctx.filter = "blur(14px)";
  ellipse(267, 354, 126, 38, 0.08, "rgba(50,29,17,.32)");
  ellipse(304, 419, 134, 23, 0.54, "rgba(50,29,17,.24)");
  ellipse(192, 412, 104, 20, -0.46, "rgba(50,29,17,.22)");
  ctx.restore();

  const skinDark = "#8e5036";
  const skinMid = "#b96f4d";
  const skin = "#c9835f";
  const skinLight = "#dda17e";

  // Rear left arm
  let skinGrad = ctx.createLinearGradient(225, 242, 169, 329);
  skinGrad.addColorStop(0, skinLight);
  skinGrad.addColorStop(.45, skin);
  skinGrad.addColorStop(1, skinMid);
  path(p => {
    p.moveTo(239, 237);
    p.bezierCurveTo(226, 245, 216, 259, 207, 272);
    p.bezierCurveTo(198, 285, 192, 302, 183, 315);
    p.lineTo(195, 322);
    p.bezierCurveTo(208, 308, 215, 293, 224, 281);
    p.bezierCurveTo(235, 267, 246, 256, 250, 247);
    p.closePath();
  }, skinGrad, skinDark, 0.9);

  // Left hand and spread fingers
  path(p => {
    p.moveTo(184, 311);
    p.bezierCurveTo(177, 313, 170, 318, 169, 324);
    p.bezierCurveTo(168, 328, 172, 331, 177, 328);
    p.lineTo(186, 321);
    p.bezierCurveTo(190, 326, 197, 325, 199, 320);
    p.closePath();
  }, skin, skinDark, .8);
  const leftFingers = [
    [174, 323, 158, 329],
    [177, 326, 162, 337],
    [182, 327, 171, 341],
    [187, 326, 181, 341]
  ];
  ctx.strokeStyle = skinMid;
  ctx.lineWidth = 4.2;
  leftFingers.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(f[0], f[1]);
    ctx.lineTo(f[2], f[3]);
    ctx.stroke();
  });
  ctx.strokeStyle = "rgba(92,48,31,.45)";
  ctx.lineWidth = .7;
  leftFingers.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(f[0], f[1] + 1);
    ctx.lineTo(f[2], f[3] + 1);
    ctx.stroke();
  });

  // Rear right arm
  skinGrad = ctx.createLinearGradient(292, 238, 360, 330);
  skinGrad.addColorStop(0, skinLight);
  skinGrad.addColorStop(.55, skin);
  skinGrad.addColorStop(1, "#a75e42");
  path(p => {
    p.moveTo(284, 239);
    p.bezierCurveTo(302, 245, 315, 260, 324, 275);
    p.bezierCurveTo(334, 290, 338, 304, 345, 317);
    p.lineTo(358, 312);
    p.bezierCurveTo(354, 294, 347, 278, 339, 263);
    p.bezierCurveTo(328, 246, 311, 233, 292, 229);
    p.closePath();
  }, skinGrad, skinDark, .9);

  // Right palm, turned outward
  path(p => {
    p.moveTo(345, 311);
    p.bezierCurveTo(349, 307, 357, 306, 361, 310);
    p.bezierCurveTo(366, 314, 364, 321, 358, 324);
    p.bezierCurveTo(353, 326, 347, 322, 344, 317);
    p.closePath();
  }, skin, skinDark, .8);
  const rightFingers = [
    [359, 312, 374, 308],
    [361, 315, 379, 315],
    [360, 319, 376, 324],
    [357, 322, 369, 332]
  ];
  ctx.strokeStyle = skinMid;
  ctx.lineWidth = 4.1;
  rightFingers.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(f[0], f[1]);
    ctx.lineTo(f[2], f[3]);
    ctx.stroke();
  });
  ctx.strokeStyle = "rgba(92,48,31,.48)";
  ctx.lineWidth = .7;
  rightFingers.forEach(f => {
    ctx.beginPath();
    ctx.moveTo(f[0], f[1] + 1);
    ctx.lineTo(f[2], f[3] + 1);
    ctx.stroke();
  });

  // Left leg, more sharply bent
  skinGrad = ctx.createLinearGradient(239, 335, 188, 454);
  skinGrad.addColorStop(0, "#a95f42");
  skinGrad.addColorStop(.35, skin);
  skinGrad.addColorStop(.75, skinLight);
  skinGrad.addColorStop(1, skinMid);
  path(p => {
    p.moveTo(258, 327);
    p.bezierCurveTo(239, 333, 209, 345, 184, 356);
    p.bezierCurveTo(171, 362, 168, 373, 175, 383);
    p.bezierCurveTo(184, 393, 197, 397, 205, 405);
    p.bezierCurveTo(213, 414, 215, 429, 218, 441);
    p.lineTo(238, 438);
    p.bezierCurveTo(236, 418, 234, 400, 225, 387);
    p.bezierCurveTo(219, 378, 210, 373, 202, 369);
    p.bezierCurveTo(223, 363, 251, 358, 272, 347);
    p.closePath();
  }, skinGrad, skinDark, 1);

  // Left knee highlight and crease
  ellipse(181, 371, 13, 10, -0.18, "rgba(236,175,139,.38)");
  path(p => {
    p.moveTo(178, 379);
    p.bezierCurveTo(185, 376, 193, 378, 199, 383);
  }, null, "rgba(104,53,35,.36)", 1.1);

  // Left ankle and bare foot
  path(p => {
    p.moveTo(217, 435);
    p.bezierCurveTo(213, 444, 207, 452, 203, 458);
    p.bezierCurveTo(200, 464, 205, 469, 214, 468);
    p.bezierCurveTo(225, 467, 239, 459, 243, 452);
    p.bezierCurveTo(246, 446, 238, 440, 232, 436);
    p.closePath();
  }, skin, skinDark, .9);
  for (let i = 0; i < 4; i++) {
    ellipse(209 + i * 5.2, 463 - i * .7, 3.2, 2.4, -0.2, skinLight, "rgba(92,47,29,.35)", .45);
  }

  // Right leg, gently bent and extended
  skinGrad = ctx.createLinearGradient(290, 329, 393, 474);
  skinGrad.addColorStop(0, "#a95d40");
  skinGrad.addColorStop(.35, skin);
  skinGrad.addColorStop(.72, skinLight);
  skinGrad.addColorStop(1, "#b96b4c");
  path(p => {
    p.moveTo(280, 330);
    p.bezierCurveTo(300, 338, 320, 357, 337, 378);
    p.bezierCurveTo(347, 389, 352, 398, 357, 411);
    p.bezierCurveTo(363, 425, 374, 444, 383, 458);
    p.lineTo(404, 451);
    p.bezierCurveTo(395, 430, 387, 410, 379, 391);
    p.bezierCurveTo(371, 371, 356, 350, 338, 336);
    p.bezierCurveTo(322, 323, 302, 316, 288, 318);
    p.closePath();
  }, skinGrad, skinDark, 1);

  ellipse(352, 393, 13, 11, .58, "rgba(233,164,126,.38)");
  path(p => {
    p.moveTo(345, 400);
    p.bezierCurveTo(353, 397, 361, 399, 367, 405);
  }, null, "rgba(104,53,35,.34)", 1);

  // Right bare foot
  path(p => {
    p.moveTo(382, 455);
    p.bezierCurveTo(386, 465, 387, 478, 391, 484);
    p.bezierCurveTo(395, 491, 402, 491, 407, 485);
    p.bezierCurveTo(413, 477, 415, 462, 410, 453);
    p.bezierCurveTo(406, 447, 397, 447, 390, 450);
    p.closePath();
  }, skin, skinDark, .9);
  for (let i = 0; i < 5; i++) {
    ellipse(399 + i * 2.2, 482 - i * 2.2, 2.8 - i * .18, 3.2, .35, skinLight, "rgba(92,47,29,.38)", .45);
  }

  // Shorts around hips
  const shortsGrad = ctx.createLinearGradient(240, 306, 300, 358);
  shortsGrad.addColorStop(0, "#30383c");
  shortsGrad.addColorStop(.45, "#20292d");
  shortsGrad.addColorStop(1, "#151d20");
  path(p => {
    p.moveTo(246, 303);
    p.bezierCurveTo(260, 298, 284, 298, 300, 307);
    p.lineTo(307, 336);
    p.bezierCurveTo(302, 344, 294, 351, 282, 354);
    p.lineTo(267, 339);
    p.bezierCurveTo(260, 347, 248, 352, 235, 350);
    p.bezierCurveTo(234, 335, 237, 318, 246, 303);
    p.closePath();
  }, shortsGrad, "#111719", 1.1);
  path(p => {
    p.moveTo(267, 318);
    p.bezierCurveTo(267, 329, 267, 336, 267, 340);
  }, null, "rgba(5,8,9,.65)", 1);
  path(p => {
    p.moveTo(242, 344);
    p.bezierCurveTo(251, 347, 259, 344, 267, 338);
  }, null, "rgba(255,255,255,.12)", .8);

  // Neck behind shirt
  path(p => {
    p.moveTo(251, 217);
    p.bezierCurveTo(252, 227, 249, 235, 245, 240);
    p.lineTo(277, 244);
    p.bezierCurveTo(273, 233, 273, 222, 277, 211);
    p.closePath();
  }, skin, skinDark, .8);
  path(p => {
    p.moveTo(254, 222);
    p.bezierCurveTo(262, 229, 270, 228, 274, 218);
  }, null, "rgba(104,51,33,.25)", 1.2);

  // Torso / tank top
  const shirt = ctx.createLinearGradient(229, 231, 304, 326);
  shirt.addColorStop(0, "#557c79");
  shirt.addColorStop(.35, "#315d5d");
  shirt.addColorStop(.75, "#24494c");
  shirt.addColorStop(1, "#18383b");
  path(p => {
    p.moveTo(239, 232);
    p.bezierCurveTo(247, 228, 251, 229, 256, 235);
    p.bezierCurveTo(264, 240, 273, 238, 279, 232);
    p.bezierCurveTo(289, 231, 297, 236, 302, 244);
    p.bezierCurveTo(300, 260, 298, 277, 301, 294);
    p.bezierCurveTo(303, 307, 302, 316, 299, 325);
    p.bezierCurveTo(287, 333, 257, 333, 243, 324);
    p.bezierCurveTo(240, 305, 239, 286, 235, 268);
    p.bezierCurveTo(232, 252, 232, 240, 239, 232);
    p.closePath();
  }, shirt, "#173537", 1.2);

  // Shirt highlights and folds
  path(p => {
    p.moveTo(246, 244);
    p.bezierCurveTo(250, 266, 247, 289, 253, 315);
  }, null, "rgba(151,207,194,.24)", 2);
  path(p => {
    p.moveTo(285, 246);
    p.bezierCurveTo(281, 272, 289, 293, 286, 318);
  }, null, "rgba(5,24,25,.35)", 2);
  path(p => {
    p.moveTo(247, 318);
    p.bezierCurveTo(261, 313, 282, 316, 297, 322);
  }, null, "rgba(9,26,28,.5)", 1.2);

  // Bare shoulders
  ellipse(238, 244, 9, 13, .18, skin, skinDark, .65);
  ellipse(296, 243, 9, 13, -.25, skin, skinDark, .65);

  // Hair mass behind tilted head
  const hairGrad = ctx.createRadialGradient(276, 186, 5, 273, 190, 34);
  hairGrad.addColorStop(0, "#4b332a");
  hairGrad.addColorStop(.55, "#2b211e");
  hairGrad.addColorStop(1, "#171415");
  path(p => {
    p.moveTo(259, 213);
    p.bezierCurveTo(244, 204, 240, 187, 247, 173);
    p.bezierCurveTo(253, 159, 268, 153, 281, 160);
    p.bezierCurveTo(294, 166, 300, 181, 296, 196);
    p.bezierCurveTo(293, 208, 284, 216, 272, 222);
    p.closePath();
  }, hairGrad);
  ellipse(291, 203, 12, 16, -.3, "#21191a");
  ellipse(301, 211, 9, 12, -.45, "#171416");

  // Upturned face in three-quarter profile
  const faceGrad = ctx.createLinearGradient(246, 163, 283, 215);
  faceGrad.addColorStop(0, skinLight);
  faceGrad.addColorStop(.42, skin);
  faceGrad.addColorStop(1, "#a85f43");
  path(p => {
    p.moveTo(256, 163);
    p.bezierCurveTo(246, 169, 243, 179, 246, 188);
    p.bezierCurveTo(244, 192, 241, 195, 243, 198);
    p.bezierCurveTo(245, 201, 250, 200, 252, 201);
    p.bezierCurveTo(253, 208, 258, 215, 265, 217);
    p.bezierCurveTo(275, 218, 284, 207, 287, 195);
    p.bezierCurveTo(291, 181, 284, 168, 273, 163);
    p.bezierCurveTo(267, 160, 261, 160, 256, 163);
    p.closePath();
  }, faceGrad, "#7d4633", .75);

  // Ear
  ellipse(282, 194, 5.5, 8, .1, "#bb7253", "#814832", .55);
  path(p => {
    p.moveTo(283, 190);
    p.bezierCurveTo(287, 192, 286, 197, 282, 199);
  }, null, "rgba(105,53,35,.45)", .75);

  // Nose bridge and nostril, emphasizing upward gaze
  path(p => {
    p.moveTo(254, 174);
    p.bezierCurveTo(250, 181, 248, 188, 244, 194);
    p.bezierCurveTo(247, 196, 251, 196, 253, 194);
  }, null, "rgba(112,56,37,.55)", .85);
  ellipse(248, 195, 1.3, .8, 0, "#75402f");

  // Eyes looking toward ceiling
  path(p => {
    p.moveTo(251, 177);
    p.bezierCurveTo(255, 173, 260, 173, 264, 175);
  }, null, "#53372e", 1.15);
  ellipse(256.5, 175.3, 1.35, 1.7, -.15, "#251d1b");
  ellipse(256.1, 174.8, .38, .42, 0, "#f4eadf");
  path(p => {
    p.moveTo(268, 177);
    p.bezierCurveTo(272, 175, 277, 177, 279, 180);
  }, null, "#55372d", 1);
  ellipse(273.5, 177.7, 1.25, 1.55, -.15, "#251d1b");

  // Brows
  path(p => {
    p.moveTo(250, 170);
    p.bezierCurveTo(255, 167, 260, 168, 264, 170);
  }, null, "#4b3129", 1.6);
  path(p => {
    p.moveTo(269, 171);
    p.bezierCurveTo(274, 170, 278, 173, 281, 176);
  }, null, "#4b3129", 1.45);

  // Concentrated mouth and chin
  path(p => {
    p.moveTo(251, 202);
    p.bezierCurveTo(256, 201, 261, 203, 265, 205);
    p.bezierCurveTo(260, 207, 255, 207, 252, 204);
  }, "#8d4c45", "rgba(91,43,37,.7)", .55);
  path(p => {
    p.moveTo(257, 211);
    p.bezierCurveTo(261, 213, 265, 212, 268, 209);
  }, null, "rgba(108,57,39,.28)", .7);

  // Facial highlights
  path(p => {
    p.moveTo(257, 165);
    p.bezierCurveTo(253, 174, 253, 184, 251, 189);
  }, null, "rgba(255,220,191,.48)", 1.2);
  ellipse(264, 189, 7, 9, -.3, "rgba(236,161,126,.14)");

  // Hairline and loose strands
  path(p => {
    p.moveTo(254, 163);
    p.bezierCurveTo(263, 157, 278, 162, 284, 171);
  }, null, "#241a19", 2);
  ctx.strokeStyle = "rgba(35,25,24,.8)";
  ctx.lineWidth = .8;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(267 + i * 2.5, 159 + (i % 2));
    ctx.bezierCurveTo(285 + i, 171, 284 + i * .5, 196, 278 + i, 211);
    ctx.stroke();
  }

  // Subtle floor contact accents
  ctx.strokeStyle = "rgba(62,35,20,.25)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(159, 339);
  ctx.lineTo(190, 344);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(350, 337);
  ctx.lineTo(383, 341);
  ctx.stroke();

  // Gentle vignette
  const vig = ctx.createRadialGradient(256, 268, 190, 256, 268, 390);
  vig.addColorStop(0, "rgba(0,0,0,0)");
  vig.addColorStop(.72, "rgba(36,22,13,.02)");
  vig.addColorStop(1, "rgba(32,20,12,.23)");
  ctx.fillStyle = vig;
  ctx.fillRect(0, 0, 512, 512);

  await new Promise(resolve => requestAnimationFrame(resolve));
}