async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#b37a3f"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 872341;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + (b - a) * random();

  function path(points, close = true) {
    ctx.beginPath();
    for (const p of points) {
      if (p[0] === "M") ctx.moveTo(p[1], p[2]);
      else if (p[0] === "L") ctx.lineTo(p[1], p[2]);
      else if (p[0] === "C") ctx.bezierCurveTo(...p.slice(1));
      else if (p[0] === "Q") ctx.quadraticCurveTo(...p.slice(1));
    }
    if (close) ctx.closePath();
  }

  function ellipse(x, y, rx, ry, fill, rotation = 0, stroke, width = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
    ctx.restore();
  }

  function strokePath(points, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    path(points, false);
    ctx.stroke();
    ctx.restore();
  }

  function star(x, y, r, color = "#fff", alpha = 1, rotation = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = alpha;
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(.12, color);
    g.addColorStop(.42, color);
    g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, r, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.moveTo(0, -r * 1.45);
    ctx.quadraticCurveTo(r * .12, -r * .12, r * 1.45, 0);
    ctx.quadraticCurveTo(r * .12, r * .12, 0, r * 1.45);
    ctx.quadraticCurveTo(-r * .12, r * .12, -r * 1.45, 0);
    ctx.quadraticCurveTo(-r * .12, -r * .12, 0, -r * 1.45);
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 410);
  sky.addColorStop(0, "#426b83");
  sky.addColorStop(.32, "#8d8d84");
  sky.addColorStop(.67, "#d49a59");
  sky.addColorStop(1, "#e1b262");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Hazy sun
  const sun = ctx.createRadialGradient(92, 145, 5, 92, 145, 70);
  sun.addColorStop(0, "rgba(255,239,177,.92)");
  sun.addColorStop(.22, "rgba(255,220,140,.42)");
  sun.addColorStop(1, "rgba(255,203,118,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(20, 72, 150, 150);
  ellipse(92, 145, 25, 25, "rgba(255,229,158,.64)");

  // Soft cloud veils
  for (let i = 0; i < 24; i++) {
    ellipse(
      range(-20, 530), range(45, 270), range(25, 90), range(3, 10),
      `rgba(236,220,194,${range(.018, .065)})`,
      range(-.08, .08)
    );
  }

  // Distant terrain
  path([
    ["M", 0, 347], ["C", 72, 324, 124, 339, 188, 326],
    ["C", 247, 313, 314, 338, 371, 319],
    ["C", 430, 301, 470, 326, 512, 311],
    ["L", 512, 512], ["L", 0, 512]
  ]);
  const distant = ctx.createLinearGradient(0, 310, 0, 470);
  distant.addColorStop(0, "#74643e");
  distant.addColorStop(1, "#9a7442");
  ctx.fillStyle = distant;
  ctx.fill();

  // Distant acacia silhouettes
  function acacia(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#303c29";
    ctx.fillStyle = "#303c29";
    ctx.lineWidth = 2.4 * s;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 2 * s, y - 30 * s, x - 3 * s, y - 57 * s);
    ctx.stroke();
    ellipse(x - 4 * s, y - 62 * s, 32 * s, 7 * s, "#303c29", -.05);
    ellipse(x + 20 * s, y - 58 * s, 25 * s, 6 * s, "#303c29", .08);
    ellipse(x - 24 * s, y - 56 * s, 18 * s, 5 * s, "#303c29");
    ctx.restore();
  }
  acacia(451, 346, .72, .48);
  acacia(42, 363, .42, .36);
  acacia(285, 350, .3, .24);

  // Ground
  const earth = ctx.createLinearGradient(0, 365, 0, 512);
  earth.addColorStop(0, "#b58a4a");
  earth.addColorStop(.5, "#9a6c37");
  earth.addColorStop(1, "#62452d");
  ctx.fillStyle = earth;
  ctx.fillRect(0, 365, 512, 147);

  // Ground texture
  for (let i = 0; i < 700; i++) {
    const y = range(367, 512);
    const x = range(0, 512);
    const perspective = (y - 360) / 152;
    ctx.globalAlpha = range(.04, .2);
    ctx.strokeStyle = random() < .5 ? "#f1c879" : "#533823";
    ctx.lineWidth = range(.4, 1.25);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + range(-3, 5) * perspective, y + range(1, 4) * perspective);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Grass
  for (let i = 0; i < 155; i++) {
    const x = range(0, 512), y = range(383, 510);
    const h = range(4, 19) * ((y - 350) / 160);
    strokePath([
      ["M", x, y],
      ["Q", x + range(-3, 3), y - h * .55, x + range(-6, 6), y - h]
    ], random() < .45 ? "#d1a457" : "#5e492b", range(.45, 1.5), range(.25, .75));
  }

  // Contact shadows
  ctx.save();
  ctx.filter = "blur(9px)";
  ellipse(305, 464, 92, 16, "rgba(35,24,18,.38)", -.02);
  ellipse(264, 424, 137, 13, "rgba(51,34,22,.19)", -.03);
  ctx.restore();

  // LION TAIL, behind body
  ctx.save();
  ctx.shadowColor = "rgba(44,23,10,.25)";
  ctx.shadowBlur = 4;
  strokePath([
    ["M", 159, 219], ["C", 123, 201, 98, 183, 74, 194],
    ["C", 55, 202, 66, 220, 45, 223]
  ], "#b87728", 12);
  strokePath([
    ["M", 159, 217], ["C", 120, 198, 98, 187, 75, 196]
  ], "#d99a3c", 5, .7);
  ellipse(42, 223, 14, 10, "#593418", -.22);
  for (let i = 0; i < 14; i++) {
    strokePath([
      ["M", 39 + range(-7, 8), 222 + range(-5, 6)],
      ["L", 28 + range(-4, 7), 224 + range(-8, 8)]
    ], "#4a2915", range(1, 2.4), .7);
  }
  ctx.restore();

  // Lion rear legs, leaping backward
  path([
    ["M", 184, 246], ["C", 166, 256, 147, 271, 124, 286],
    ["C", 112, 294, 91, 294, 83, 302],
    ["C", 79, 307, 85, 313, 94, 312],
    ["L", 128, 306], ["C", 148, 295, 177, 283, 205, 267],
    ["C", 218, 259, 210, 242, 184, 246]
  ]);
  ctx.fillStyle = "#b97124";
  ctx.fill();
  ctx.strokeStyle = "#6e3d18";
  ctx.lineWidth = 2;
  ctx.stroke();

  path([
    ["M", 191, 257], ["C", 175, 274, 154, 294, 136, 315],
    ["C", 128, 324, 113, 329, 107, 339],
    ["C", 103, 346, 110, 350, 119, 346],
    ["L", 147, 328], ["C", 166, 315, 198, 292, 218, 270],
    ["C", 224, 256, 205, 248, 191, 257]
  ]);
  ctx.fillStyle = "#c98229";
  ctx.fill();
  ctx.strokeStyle = "#724019";
  ctx.stroke();

  // Rear paws/toes
  ellipse(91, 305, 14, 8, "#d2933c", -.13, "#6d3d1d", 1.3);
  ellipse(116, 341, 15, 8, "#d2933c", -.48, "#6d3d1d", 1.3);
  for (let i = 0; i < 3; i++) {
    strokePath([["M", 82 + i * 5, 307], ["Q", 84 + i * 5, 310, 88 + i * 5, 309]], "#6d3b1d", .8);
  }

  // Lion body
  const lionBody = ctx.createLinearGradient(165, 180, 320, 285);
  lionBody.addColorStop(0, "#d99332");
  lionBody.addColorStop(.45, "#c77a25");
  lionBody.addColorStop(1, "#aa5e1c");
  path([
    ["M", 156, 205],
    ["C", 177, 173, 226, 160, 277, 177],
    ["C", 308, 188, 326, 210, 322, 235],
    ["C", 319, 259, 284, 274, 238, 272],
    ["C", 198, 270, 165, 261, 151, 242],
    ["C", 142, 229, 145, 216, 156, 205]
  ]);
  ctx.fillStyle = lionBody;
  ctx.fill();
  ctx.strokeStyle = "#704019";
  ctx.lineWidth = 2.2;
  ctx.stroke();

  // Belly highlight and musculature
  strokePath([
    ["M", 173, 245], ["C", 210, 265, 270, 267, 306, 243]
  ], "#e4a445", 3, .48);
  strokePath([
    ["M", 184, 191], ["C", 217, 181, 259, 181, 283, 194]
  ], "#f0b554", 4, .42);
  strokePath([
    ["M", 169, 217], ["C", 193, 207, 207, 210, 222, 227]
  ], "#9b541b", 2, .35);

  // Lion forward legs extended
  path([
    ["M", 289, 221], ["C", 317, 225, 339, 238, 362, 251],
    ["C", 382, 263, 401, 268, 414, 279],
    ["C", 420, 284, 418, 293, 408, 293],
    ["C", 390, 285, 370, 281, 351, 272],
    ["C", 326, 261, 303, 251, 280, 244]
  ]);
  ctx.fillStyle = "#bd7023";
  ctx.fill();
  ctx.strokeStyle = "#693817";
  ctx.lineWidth = 2;
  ctx.stroke();

  path([
    ["M", 299, 203], ["C", 329, 201, 354, 210, 382, 220],
    ["C", 403, 227, 422, 228, 436, 238],
    ["C", 444, 244, 440, 252, 431, 252],
    ["C", 410, 248, 393, 247, 374, 241],
    ["C", 342, 234, 318, 230, 291, 231]
  ]);
  ctx.fillStyle = "#cb7e28";
  ctx.fill();
  ctx.strokeStyle = "#6d3a17";
  ctx.stroke();

  ellipse(432, 244, 14, 8, "#da9437", .18, "#633517", 1.2);
  ellipse(410, 286, 15, 8, "#d58d34", .22, "#633517", 1.2);
  for (let i = 0; i < 3; i++) {
    strokePath([
      ["M", 430 + i * 4, 240 + i * .6],
      ["Q", 435 + i * 3, 244, 437 + i * 2, 247]
    ], "#683719", .8);
  }

  // Mane base
  const mane = ctx.createRadialGradient(333, 177, 16, 329, 188, 78);
  mane.addColorStop(0, "#8e4d1d");
  mane.addColorStop(.5, "#633419");
  mane.addColorStop(1, "#3c2418");
  path([
    ["M", 286, 181], ["C", 276, 160, 289, 141, 310, 137],
    ["C", 316, 116, 345, 114, 357, 132],
    ["C", 379, 132, 394, 151, 388, 171],
    ["C", 405, 190, 394, 217, 374, 223],
    ["C", 367, 245, 337, 249, 323, 232],
    ["C", 298, 236, 280, 216, 286, 196],
    ["C", 276, 192, 278, 184, 286, 181]
  ]);
  ctx.fillStyle = mane;
  ctx.fill();

  // Mane jagged silhouette and fur
  for (let i = 0; i < 95; i++) {
    const a = range(0, Math.PI * 2);
    const rx = 49 + range(-8, 10), ry = 55 + range(-7, 11);
    const x = 337 + Math.cos(a) * rx;
    const y = 184 + Math.sin(a) * ry;
    const inwardX = 337 + Math.cos(a) * (rx - range(9, 21));
    const inwardY = 184 + Math.sin(a) * (ry - range(9, 21));
    strokePath([
      ["M", inwardX, inwardY],
      ["Q", (x + inwardX) / 2 + range(-4, 4), (y + inwardY) / 2 + range(-4, 4), x, y]
    ], random() < .5 ? "#4b2817" : "#8c4c1d", range(.8, 2.4), range(.3, .8));
  }

  // Lion ears
  ellipse(331, 136, 14, 17, "#9b5420", -.34, "#4f2b18", 2);
  ellipse(369, 145, 12, 16, "#a55b22", .45, "#4f2b18", 2);
  ellipse(332, 137, 7, 10, "#3d241c", -.34);
  ellipse(369, 145, 6, 9, "#48271c", .45);

  // Lion face
  const face = ctx.createLinearGradient(337, 137, 401, 204);
  face.addColorStop(0, "#db9237");
  face.addColorStop(.58, "#c67728");
  face.addColorStop(1, "#a95b1d");
  path([
    ["M", 339, 145], ["C", 356, 137, 377, 145, 386, 158],
    ["C", 397, 162, 407, 172, 410, 182],
    ["C", 414, 193, 404, 201, 393, 199],
    ["C", 384, 212, 361, 207, 354, 195],
    ["C", 343, 188, 334, 174, 335, 160],
    ["C", 335, 153, 336, 149, 339, 145]
  ]);
  ctx.fillStyle = face;
  ctx.fill();
  ctx.strokeStyle = "#623417";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  // Muzzle
  ellipse(393, 184, 18, 13, "#e1ad64", .12);
  ellipse(375, 189, 17, 14, "#ddb066", -.12);
  path([
    ["M", 390, 178], ["C", 398, 175, 404, 178, 403, 183],
    ["C", 399, 188, 391, 189, 387, 184], ["C", 386, 181, 387, 179, 390, 178]
  ]);
  ctx.fillStyle = "#2a211c";
  ctx.fill();

  strokePath([["M", 397, 187], ["Q", 394, 194, 386, 195]], "#4d2819", 1.5);
  strokePath([["M", 386, 195], ["Q", 394, 202, 402, 197]], "#4d2819", 1.2);
  ellipse(396, 197, 8, 3, "#8e3d25", .12);

  // Lion eyes
  strokePath([["M", 346, 162], ["Q", 354, 157, 362, 162]], "#3b2417", 3);
  ellipse(354, 162, 3.1, 2.5, "#d6bb52");
  ellipse(355, 162, 1.1, 2.2, "#17140f");
  strokePath([["M", 374, 161], ["Q", 381, 159, 386, 164]], "#3b2417", 2.5);
  ellipse(380, 163, 2.7, 2.3, "#d6bb52");
  ellipse(381, 163, 1, 2, "#17140f");

  // Whiskers
  for (let i = 0; i < 7; i++) {
    strokePath([
      ["M", 393 + range(-4, 2), 187 + i * 1.2],
      ["Q", 417, 184 + i * 2, 431 + range(0, 10), 190 + i * 2]
    ], "#f3d7a2", .65, .72);
  }

  // Lion coat fur detail
  for (let i = 0; i < 120; i++) {
    const x = range(162, 316), y = range(183, 259);
    if (((x - 234) / 90) ** 2 + ((y - 221) / 50) ** 2 < 1) {
      strokePath([
        ["M", x, y], ["Q", x + range(2, 6), y + range(-2, 2), x + range(7, 13), y + range(-1, 3)]
      ], random() < .5 ? "#f0b24c" : "#8f4b18", range(.35, 1.1), range(.12, .38));
    }
  }

  // DOG behind sparkling aura
  ctx.save();
  ctx.filter = "blur(18px)";
  ellipse(306, 386, 70, 83, "rgba(255,225,132,.18)");
  ctx.restore();

  // Dog tail
  strokePath([
    ["M", 258, 394], ["C", 229, 378, 229, 350, 245, 347],
    ["C", 258, 345, 258, 360, 249, 365]
  ], "#744724", 14);
  strokePath([
    ["M", 257, 393], ["C", 235, 376, 235, 354, 246, 351]
  ], "#e5bd75", 7, .9);

  // Dog rear body
  const dogCoat = ctx.createLinearGradient(254, 331, 344, 451);
  dogCoat.addColorStop(0, "#f0d397");
  dogCoat.addColorStop(.45, "#c68a45");
  dogCoat.addColorStop(1, "#815128");
  path([
    ["M", 263, 355], ["C", 280, 332, 318, 328, 339, 349],
    ["C", 352, 364, 351, 392, 342, 413],
    ["C", 330, 432, 286, 432, 263, 416],
    ["C", 246, 404, 247, 372, 263, 355]
  ]);
  ctx.fillStyle = dogCoat;
  ctx.fill();
  ctx.strokeStyle = "#674321";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Dog legs
  path([
    ["M", 270, 400], ["C", 266, 421, 264, 443, 260, 456],
    ["C", 259, 464, 270, 468, 281, 462],
    ["L", 287, 410]
  ]);
  ctx.fillStyle = "#bc8040";
  ctx.fill();
  ctx.strokeStyle = "#684323";
  ctx.stroke();

  path([
    ["M", 323, 405], ["C", 329, 424, 334, 446, 332, 457],
    ["C", 332, 466, 344, 469, 353, 461],
    ["L", 345, 407]
  ]);
  ctx.fillStyle = "#a96d36";
  ctx.fill();
  ctx.strokeStyle = "#684323";
  ctx.stroke();

  ellipse(271, 462, 14, 6, "#6d492c", 0);
  ellipse(343, 462, 14, 6, "#684429", 0);

  // Dog neck/chest
  path([
    ["M", 284, 351], ["C", 281, 329, 294, 304, 315, 297],
    ["C", 340, 300, 351, 323, 346, 349],
    ["C", 341, 369, 327, 389, 314, 408],
    ["C", 298, 394, 286, 375, 284, 351]
  ]);
  const chest = ctx.createLinearGradient(294, 305, 331, 409);
  chest.addColorStop(0, "#e6bc73");
  chest.addColorStop(.5, "#f4dda8");
  chest.addColorStop(1, "#b8793b");
  ctx.fillStyle = chest;
  ctx.fill();
  ctx.strokeStyle = "#674321";
  ctx.stroke();

  // Dog ears
  path([
    ["M", 299, 310], ["C", 279, 302, 270, 315, 276, 337],
    ["C", 281, 354, 292, 354, 302, 338], ["L", 310, 319]
  ]);
  ctx.fillStyle = "#7c4b29";
  ctx.fill();
  ctx.strokeStyle = "#51321f";
  ctx.stroke();

  path([
    ["M", 329, 303], ["C", 347, 293, 359, 302, 354, 326],
    ["C", 351, 345, 339, 347, 329, 331], ["L", 321, 312]
  ]);
  ctx.fillStyle = "#734526";
  ctx.fill();
  ctx.stroke();

  // Dog head looking upward
  ctx.save();
  ctx.translate(316, 313);
  ctx.rotate(-.15);
  path([
    ["M", -18, 13], ["C", -25, -1, -18, -22, -2, -31],
    ["C", 13, -38, 29, -28, 34, -13],
    ["C", 42, -6, 42, 5, 33, 11],
    ["C", 28, 28, 9, 36, -7, 27],
    ["C", -14, 24, -18, 19, -18, 13]
  ]);
  const head = ctx.createLinearGradient(-15, -30, 28, 30);
  head.addColorStop(0, "#e5b96d");
  head.addColorStop(.55, "#bd7c39");
  head.addColorStop(1, "#8a542c");
  ctx.fillStyle = head;
  ctx.fill();
  ctx.strokeStyle = "#5f3a20";
  ctx.lineWidth = 1.7;
  ctx.stroke();

  // Dog muzzle and nose
  ellipse(25, 4, 17, 12, "#ead09d", .15);
  ellipse(38, -1, 8, 6, "#261f1b", .12);
  ellipse(40, -3, 2.5, 1.4, "rgba(255,255,255,.55)", -.3);
  strokePath([["M", 34, 7], ["Q", 26, 15, 16, 11]], "#54311f", 1.2);
  ellipse(25, 14, 8, 4, "#a94c43", -.15);

  // Eyes
  ellipse(-2, -10, 4.5, 5.2, "#2b2118", -.08);
  ellipse(22, -12, 4.2, 5, "#2b2118", .06);
  ellipse(-.5, -12, 1.3, 1.5, "#fff");
  ellipse(23, -14, 1.2, 1.4, "#fff");
  strokePath([["M", -9, -17], ["Q", -2, -22, 5, -18]], "#67401f", 2);
  strokePath([["M", 15, -19], ["Q", 23, -22, 29, -17]], "#67401f", 2);
  ctx.restore();

  // Collar
  strokePath([
    ["M", 288, 349], ["Q", 315, 361, 342, 346]
  ], "#247c89", 8);
  strokePath([
    ["M", 289, 347], ["Q", 315, 356, 340, 344]
  ], "#72d1d4", 2);
  ellipse(316, 360, 7, 9, "#e7b83b", 0, "#765313", 1.2);

  // Dog fur strokes
  for (let i = 0; i < 110; i++) {
    const x = range(263, 345), y = range(331, 429);
    if (((x - 306) / 49) ** 2 + ((y - 383) / 60) ** 2 < 1) {
      strokePath([
        ["M", x, y], ["Q", x + range(-2, 2), y + range(2, 6), x + range(-3, 3), y + range(6, 12)]
      ], random() < .55 ? "#f4d79e" : "#87532a", range(.35, 1.15), range(.15, .43));
    }
  }

  // Sparkles around dog
  const sparkleData = [
    [241, 330, 7, "#fff8c9"], [271, 309, 4, "#bffaff"],
    [359, 321, 6, "#fff5b0"], [377, 353, 4, "#a9f7ff"],
    [238, 379, 5, "#fff"], [365, 397, 7, "#fff3a0"],
    [248, 424, 4, "#b8fbff"], [300, 442, 5, "#fff"],
    [369, 436, 4, "#fff3aa"], [280, 371, 3, "#fff"],
    [335, 378, 3, "#c9ffff"], [317, 324, 3, "#fff8b4"],
    [224, 351, 3, "#fff"], [390, 379, 3, "#fff"]
  ];
  for (const [x, y, r, c] of sparkleData) star(x, y, r, c, range(.7, 1), range(0, Math.PI));

  for (let i = 0; i < 45; i++) {
    const a = range(0, Math.PI * 2);
    const rr = range(38, 92);
    const x = 308 + Math.cos(a) * rr;
    const y = 382 + Math.sin(a) * rr * .75;
    ellipse(x, y, range(.7, 2.1), range(.7, 2.1), random() < .5 ? "#fff5ae" : "#c9fbff");
  }

  // Foreground particles and warm atmospheric grading
  for (let i = 0; i < 45; i++) {
    ellipse(range(0, 512), range(280, 490), range(.3, 1.3), range(.3, 1.3), `rgba(255,224,149,${range(.12, .45)})`);
  }

  const vignette = ctx.createRadialGradient(256, 245, 155, 256, 250, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(36,24,15,.05)");
  vignette.addColorStop(1, "rgba(22,15,12,.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Fine film grain
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 3200; i++) {
    const v = random() < .5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${range(.008, .026)})`;
    ctx.fillRect(range(0, 512), range(0, 512), 1, 1);
  }
  ctx.restore();
}