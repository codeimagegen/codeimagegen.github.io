async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "A pristine white bathroom with a freestanding tub, white sink, chrome fixtures, grey tiled floor, and natural window light");
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 41827;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const gradient = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  const roundedRect = (x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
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
  };

  const ellipse = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  };

  const chrome = (x0, x1) => gradient(x0, 0, x1, 0, [
    [0, "#606968"],
    [0.13, "#d7dddd"],
    [0.28, "#ffffff"],
    [0.43, "#a5adaa"],
    [0.61, "#f8ffff"],
    [0.78, "#858e8c"],
    [1, "#dce2df"]
  ]);

  // Quiet, warmly white plaster walls.
  ctx.fillStyle = gradient(0, 0, 430, 350, [
    [0, "#fbfaf6"],
    [0.45, "#f4f3ef"],
    [1, "#e5e6e2"]
  ]);
  ctx.fillRect(0, 0, 512, 350);

  let glow = ctx.createRadialGradient(72, 93, 12, 72, 93, 400);
  glow.addColorStop(0, "rgba(255,255,249,.92)");
  glow.addColorStop(0.48, "rgba(255,255,250,.28)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 360);

  // Right return wall and its soft corner shadow.
  ctx.fillStyle = gradient(385, 0, 512, 0, [
    [0, "#e4e5e1"],
    [0.18, "#eeeeea"],
    [1, "#dedfdb"]
  ]);
  ctx.beginPath();
  ctx.moveTo(385, 0);
  ctx.lineTo(512, 0);
  ctx.lineTo(512, 360);
  ctx.lineTo(385, 334);
  ctx.closePath();
  ctx.fill();

  const cornerShade = ctx.createLinearGradient(374, 0, 399, 0);
  cornerShade.addColorStop(0, "rgba(80,86,81,0)");
  cornerShade.addColorStop(0.55, "rgba(80,86,81,.09)");
  cornerShade.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = cornerShade;
  ctx.fillRect(374, 0, 25, 337);

  // Large-format stone floor in perspective.
  const floorPath = () => {
    ctx.beginPath();
    ctx.moveTo(0, 334);
    ctx.lineTo(385, 334);
    ctx.lineTo(512, 360);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
  };

  ctx.save();
  floorPath();
  ctx.clip();
  ctx.fillStyle = "#d2d4d0";
  ctx.fillRect(0, 330, 512, 182);

  const vpX = 265, vpY = 294;
  const rays = [-290, -48, 174, 405, 662, 912];
  const rows = [334, 361, 400, 455, 512];
  const rayX = (bottomX, y) => vpX + (bottomX - vpX) * ((y - vpY) / (512 - vpY));
  const tileColors = ["#d5d6d2", "#cfd1cd", "#d8d9d5", "#d1d3cf", "#d6d7d3"];

  for (let j = 0; j < rows.length - 1; j++) {
    for (let i = 0; i < rays.length - 1; i++) {
      const y0 = rows[j], y1 = rows[j + 1];
      ctx.beginPath();
      ctx.moveTo(rayX(rays[i], y0), y0);
      ctx.lineTo(rayX(rays[i + 1], y0), y0);
      ctx.lineTo(rayX(rays[i + 1], y1), y1);
      ctx.lineTo(rayX(rays[i], y1), y1);
      ctx.closePath();
      ctx.fillStyle = tileColors[(i + j * 2) % tileColors.length];
      ctx.fill();
    }
  }

  ctx.fillStyle = gradient(0, 334, 0, 512, [
    [0, "rgba(255,255,255,.16)"],
    [0.55, "rgba(255,255,255,0)"],
    [1, "rgba(74,80,77,.09)"]
  ]);
  ctx.fillRect(0, 334, 512, 178);

  // Very subtle mineral veining.
  ctx.lineWidth = 0.65;
  for (let i = 0; i < 34; i++) {
    const x = rand() * 570 - 30;
    const y = 342 + rand() * 180;
    ctx.strokeStyle = `rgba(104,112,108,${0.025 + rand() * 0.035})`;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + 18, y - 7, x + 35, y + 9, x + 58 + rand() * 35, y + 1);
    ctx.stroke();
  }

  ctx.strokeStyle = "rgba(102,108,104,.22)";
  ctx.lineWidth = 1.1;
  rays.forEach(bx => {
    ctx.beginPath();
    ctx.moveTo(vpX, vpY);
    ctx.lineTo(bx, 512);
    ctx.stroke();
  });
  rows.slice(1, -1).forEach(y => {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + 4);
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.28)";
    ctx.beginPath();
    ctx.moveTo(0, y + 1.4);
    ctx.lineTo(512, y + 5.4);
    ctx.stroke();
    ctx.strokeStyle = "rgba(102,108,104,.22)";
  });
  ctx.restore();

  // Window light falling across the wall and stone.
  ctx.save();
  ctx.filter = "blur(9px)";
  ctx.fillStyle = "rgba(255,255,239,.25)";
  ctx.beginPath();
  ctx.moveTo(153, 92);
  ctx.lineTo(384, 181);
  ctx.lineTo(384, 264);
  ctx.lineTo(153, 208);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  floorPath();
  ctx.clip();
  ctx.filter = "blur(8px)";
  const sun = gradient(80, 340, 285, 512, [
    [0, "rgba(255,255,237,.48)"],
    [1, "rgba(255,255,244,.08)"]
  ]);
  ctx.fillStyle = sun;
  ctx.beginPath();
  ctx.moveTo(22, 334);
  ctx.lineTo(145, 334);
  ctx.lineTo(355, 512);
  ctx.lineTo(66, 512);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Minimal white baseboards.
  ctx.fillStyle = gradient(0, 325, 0, 340, [
    [0, "#fafaf7"],
    [0.55, "#f1f1ed"],
    [1, "#d2d5d1"]
  ]);
  ctx.fillRect(0, 326, 385, 12);
  ctx.fillStyle = "rgba(105,110,105,.12)";
  ctx.fillRect(0, 326, 385, 1);
  ctx.beginPath();
  ctx.moveTo(385, 326);
  ctx.lineTo(512, 351);
  ctx.lineTo(512, 362);
  ctx.lineTo(385, 338);
  ctx.closePath();
  ctx.fillStyle = gradient(385, 326, 512, 362, [
    [0, "#f5f5f1"],
    [1, "#d5d7d2"]
  ]);
  ctx.fill();

  // Deep-set window, with a soft, defocused garden beyond.
  ctx.save();
  ctx.shadowColor = "rgba(54,62,58,.20)";
  ctx.shadowBlur = 15;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#d4d7d3";
  ctx.fillRect(27, 25, 147, 220);
  ctx.restore();

  ctx.fillStyle = gradient(27, 25, 174, 245, [
    [0, "#ffffff"],
    [0.5, "#f4f5f1"],
    [1, "#d9dcd8"]
  ]);
  ctx.fillRect(27, 25, 147, 220);
  ctx.fillStyle = "#c8ceca";
  ctx.fillRect(40, 38, 121, 190);

  ctx.save();
  ctx.beginPath();
  ctx.rect(44, 42, 113, 182);
  ctx.clip();
  ctx.fillStyle = gradient(0, 42, 0, 224, [
    [0, "#dbe9e9"],
    [0.48, "#edf1e8"],
    [0.72, "#cbd8c3"],
    [1, "#9faf96"]
  ]);
  ctx.fillRect(44, 42, 113, 182);

  ctx.filter = "blur(8px)";
  const foliage = [
    [43, 190, 42, "#7e9878"], [77, 176, 34, "#a9b99a"],
    [120, 184, 45, "#8fa384"], [158, 163, 31, "#b3c1a4"],
    [52, 139, 23, "#c1cbb2"], [145, 214, 44, "#788e72"],
    [95, 221, 45, "#879b7b"]
  ];
  foliage.forEach(([x, y, r, color]) => {
    ctx.fillStyle = color;
    ellipse(x, y, r, r * 0.72);
    ctx.fill();
  });
  ctx.filter = "none";
  ctx.fillStyle = "rgba(255,255,255,.30)";
  ctx.beginPath();
  ctx.moveTo(44, 42);
  ctx.lineTo(91, 42);
  ctx.lineTo(44, 168);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Window frames and fine rubber glazing shadows.
  ctx.fillStyle = "#fdfdf9";
  ctx.fillRect(34, 32, 10, 200);
  ctx.fillRect(157, 32, 10, 200);
  ctx.fillRect(34, 32, 133, 10);
  ctx.fillRect(34, 224, 133, 9);
  ctx.fillRect(96, 39, 8, 188);
  ctx.fillRect(41, 130, 119, 8);
  ctx.fillStyle = "rgba(107,117,111,.14)";
  ctx.fillRect(103, 42, 2, 184);
  ctx.fillRect(43, 138, 115, 2);
  ctx.fillStyle = "rgba(255,255,255,.8)";
  ctx.fillRect(45, 43, 2, 179);
  ctx.fillRect(34, 32, 132, 2);

  ctx.save();
  ctx.shadowColor = "rgba(61,68,63,.18)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#f8f8f4";
  ctx.beginPath();
  ctx.moveTo(22, 238);
  ctx.lineTo(174, 238);
  ctx.lineTo(181, 246);
  ctx.lineTo(18, 246);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,.8)";
  ctx.fillRect(23, 238, 150, 2);

  // One restrained piece of minimalist wall art.
  ctx.save();
  ctx.shadowColor = "rgba(45,49,45,.17)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 3;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#b8b4aa";
  ctx.fillRect(222, 66, 78, 102);
  ctx.restore();
  ctx.fillStyle = "#f8f6f0";
  ctx.fillRect(225, 69, 72, 96);
  ctx.fillStyle = "#eeeae1";
  ctx.fillRect(233, 77, 56, 80);
  ctx.fillStyle = "#d7c8b4";
  ctx.beginPath();
  ctx.moveTo(234, 139);
  ctx.bezierCurveTo(245, 113, 264, 111, 275, 127);
  ctx.lineTo(289, 157);
  ctx.lineTo(234, 157);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#74766e";
  ctx.lineWidth = 1.15;
  ctx.beginPath();
  ctx.moveTo(244, 145);
  ctx.bezierCurveTo(236, 118, 250, 91, 268, 96);
  ctx.bezierCurveTo(282, 100, 277, 123, 263, 129);
  ctx.stroke();
  ctx.fillStyle = "rgba(255,255,255,.38)";
  ctx.fillRect(226, 70, 70, 2);

  // Oval mirror above the sink.
  ctx.save();
  ctx.shadowColor = "rgba(42,50,47,.25)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 6;
  ellipse(443, 143, 51, 60);
  ctx.fillStyle = "#aeb5b2";
  ctx.fill();
  ctx.restore();

  ellipse(443, 143, 50, 59);
  ctx.fillStyle = chrome(392, 494);
  ctx.fill();
  ellipse(443, 143, 46.5, 55.5);
  ctx.fillStyle = gradient(404, 91, 481, 199, [
    [0, "#dfe7e4"],
    [0.35, "#cbd4d2"],
    [0.68, "#e7e9e4"],
    [1, "#bbc4c0"]
  ]);
  ctx.fill();

  ctx.save();
  ellipse(443, 143, 45, 54);
  ctx.clip();
  ctx.fillStyle = "rgba(250,253,247,.62)";
  ctx.beginPath();
  ctx.moveTo(402, 99);
  ctx.lineTo(425, 94);
  ctx.lineTo(425, 164);
  ctx.lineTo(402, 169);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "rgba(164,181,175,.32)";
  ctx.fillRect(411, 96, 3, 70);
  ctx.fillRect(402, 128, 24, 3);
  ctx.fillStyle = "rgba(255,255,255,.26)";
  ctx.beginPath();
  ctx.moveTo(432, 88);
  ctx.lineTo(451, 88);
  ctx.lineTo(414, 199);
  ctx.lineTo(400, 199);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(101,112,107,.12)";
  ctx.beginPath();
  ctx.moveTo(455, 186);
  ctx.lineTo(489, 176);
  ctx.stroke();
  ctx.restore();
  ctx.strokeStyle = "rgba(255,255,255,.72)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(443, 143, 48, 57, 0, Math.PI * 1.05, Math.PI * 1.75);
  ctx.stroke();

  // Floating white vanity and its wall shadow.
  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.fillStyle = "rgba(48,55,51,.20)";
  ctx.fillRect(388, 346, 119, 62);
  ctx.restore();

  ctx.fillStyle = gradient(375, 333, 503, 399, [
    [0, "#fafaf7"],
    [0.52, "#f0f1ed"],
    [1, "#d5d8d4"]
  ]);
  ctx.beginPath();
  ctx.moveTo(375, 335);
  ctx.lineTo(490, 335);
  ctx.lineTo(503, 344);
  ctx.lineTo(388, 344);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = gradient(388, 344, 503, 394, [
    [0, "#f5f5f1"],
    [0.58, "#eeeeea"],
    [1, "#dfe1dd"]
  ]);
  ctx.beginPath();
  ctx.moveTo(388, 344);
  ctx.lineTo(503, 344);
  ctx.lineTo(503, 398);
  ctx.lineTo(388, 390);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#e0e2de";
  ctx.beginPath();
  ctx.moveTo(375, 335);
  ctx.lineTo(388, 344);
  ctx.lineTo(388, 390);
  ctx.lineTo(375, 379);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(119,126,121,.20)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(414, 357);
  ctx.lineTo(477, 357);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.8)";
  ctx.beginPath();
  ctx.moveTo(390, 346);
  ctx.lineTo(500, 346);
  ctx.stroke();

  // Chrome sink tap.
  const sinkTap = () => {
    ctx.beginPath();
    ctx.moveTo(439, 323);
    ctx.lineTo(439, 286);
    ctx.quadraticCurveTo(439, 274, 428, 274);
    ctx.lineTo(422, 274);
    ctx.lineTo(422, 283);
  };
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.translate(2, 2);
  sinkTap();
  ctx.strokeStyle = "rgba(52,59,56,.18)";
  ctx.lineWidth = 7;
  ctx.stroke();
  ctx.restore();
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  sinkTap();
  ctx.strokeStyle = chrome(417, 445);
  ctx.lineWidth = 6;
  ctx.stroke();
  sinkTap();
  ctx.strokeStyle = "rgba(255,255,255,.62)";
  ctx.lineWidth = 1.2;
  ctx.stroke();
  ctx.restore();
  ellipse(440, 320, 7, 2.4);
  ctx.fillStyle = chrome(433, 447);
  ctx.fill();
  ctx.fillStyle = "#8c9491";
  roundedRect(447, 286, 13, 3, 1.5);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.75)";
  ctx.fillRect(448, 286, 10, 0.8);

  // Vessel basin, visually echoing the bath.
  ctx.save();
  ctx.shadowColor = "rgba(47,54,50,.18)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = "#e6e8e4";
  ctx.beginPath();
  ctx.moveTo(377, 320);
  ctx.bezierCurveTo(379, 337, 389, 347, 407, 350);
  ctx.bezierCurveTo(431, 354, 474, 351, 489, 340);
  ctx.bezierCurveTo(495, 335, 498, 327, 498, 320);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.fillStyle = gradient(377, 317, 498, 348, [
    [0, "#ffffff"],
    [0.43, "#fafaf7"],
    [0.78, "#e8eae6"],
    [1, "#cdd1cd"]
  ]);
  ctx.beginPath();
  ctx.moveTo(377, 320);
  ctx.bezierCurveTo(379, 337, 389, 347, 407, 350);
  ctx.bezierCurveTo(431, 354, 474, 351, 489, 340);
  ctx.bezierCurveTo(495, 335, 498, 327, 498, 320);
  ctx.closePath();
  ctx.fill();
  ellipse(437.5, 319.5, 60.5, 18.5);
  ctx.fillStyle = gradient(0, 301, 0, 338, [
    [0, "#ffffff"],
    [0.55, "#f8f9f6"],
    [1, "#d9ddda"]
  ]);
  ctx.fill();
  ellipse(437.5, 317.5, 49, 12);
  ctx.fillStyle = gradient(0, 306, 0, 331, [
    [0, "#c4ceca"],
    [0.5, "#e2e7e3"],
    [1, "#f8faf7"]
  ]);
  ctx.fill();
  ellipse(440, 321, 4, 1.6);
  ctx.fillStyle = "#8e9793";
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.85)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(437.5, 319, 58, 16.5, 0, Math.PI, Math.PI * 2);
  ctx.stroke();

  // Floor-mounted chrome bath filler behind the tub.
  const bathFiller = () => {
    ctx.beginPath();
    ctx.moveTo(343, 414);
    ctx.lineTo(343, 275);
    ctx.bezierCurveTo(343, 252, 332, 242, 317, 244);
    ctx.bezierCurveTo(303, 246, 296, 258, 296, 273);
    ctx.lineTo(296, 282);
  };
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.translate(3, 3);
  bathFiller();
  ctx.strokeStyle = "rgba(45,52,49,.19)";
  ctx.lineWidth = 10;
  ctx.stroke();
  ctx.restore();

  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  bathFiller();
  ctx.strokeStyle = "#7f8986";
  ctx.lineWidth = 9;
  ctx.stroke();
  bathFiller();
  ctx.strokeStyle = chrome(291, 349);
  ctx.lineWidth = 6.5;
  ctx.stroke();
  bathFiller();
  ctx.strokeStyle = "rgba(255,255,255,.70)";
  ctx.lineWidth = 1.25;
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle = chrome(336, 351);
  roundedRect(337, 294, 14, 22, 5);
  ctx.fill();
  ctx.strokeStyle = "rgba(85,93,90,.45)";
  ctx.lineWidth = 1;
  ctx.stroke();
  ctx.fillStyle = "#8c9592";
  roundedRect(348, 296, 18, 3.5, 1.7);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.8)";
  ctx.fillRect(349, 296.3, 14, 0.8);
  ctx.strokeStyle = "rgba(99,108,104,.55)";
  ctx.lineWidth = 1.7;
  ctx.beginPath();
  ctx.moveTo(351, 314);
  ctx.bezierCurveTo(358, 343, 355, 372, 352, 397);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 0.6;
  ctx.beginPath();
  ctx.moveTo(352, 314);
  ctx.bezierCurveTo(359, 343, 356, 372, 353, 397);
  ctx.stroke();
  ellipse(296, 283, 4.2, 1.8);
  ctx.fillStyle = "#707a77";
  ctx.fill();

  // Soft contact shadow under the freestanding bath.
  ctx.save();
  ctx.filter = "blur(15px)";
  ellipse(230, 451, 151, 22);
  ctx.fillStyle = "rgba(43,50,46,.30)";
  ctx.fill();
  ctx.restore();
  ctx.save();
  ctx.filter = "blur(5px)";
  ellipse(227, 448, 124, 11);
  ctx.fillStyle = "rgba(44,49,46,.17)";
  ctx.fill();
  ctx.restore();

  // Sculpted solid-surface tub body.
  const tubBody = () => {
    ctx.beginPath();
    ctx.moveTo(70, 346);
    ctx.bezierCurveTo(73, 382, 82, 418, 105, 438);
    ctx.bezierCurveTo(139, 465, 301, 466, 345, 437);
    ctx.bezierCurveTo(365, 421, 374, 381, 376, 346);
    ctx.closePath();
  };

  tubBody();
  ctx.fillStyle = gradient(69, 0, 377, 0, [
    [0, "#c8ceca"],
    [0.08, "#e7eae6"],
    [0.25, "#ffffff"],
    [0.53, "#f7f8f4"],
    [0.78, "#eceeea"],
    [0.94, "#d0d5d1"],
    [1, "#b5bcb8"]
  ]);
  ctx.fill();

  ctx.save();
  tubBody();
  ctx.clip();
  ctx.fillStyle = gradient(0, 348, 0, 460, [
    [0, "rgba(255,255,255,.12)"],
    [0.45, "rgba(255,255,255,0)"],
    [1, "rgba(105,113,108,.13)"]
  ]);
  ctx.fillRect(65, 345, 318, 120);

  const sideLight = ctx.createRadialGradient(131, 376, 3, 131, 376, 117);
  sideLight.addColorStop(0, "rgba(255,255,255,.75)");
  sideLight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = sideLight;
  ctx.fillRect(69, 347, 180, 112);
  ctx.restore();

  ctx.strokeStyle = "rgba(120,128,123,.20)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(106, 438);
  ctx.bezierCurveTo(150, 462, 298, 462, 344, 436);
  ctx.stroke();

  // Broad elliptical rim and deep, empty interior.
  ellipse(223, 345, 153, 43);
  ctx.fillStyle = gradient(0, 302, 0, 388, [
    [0, "#ffffff"],
    [0.32, "#fdfefb"],
    [0.70, "#f2f4f0"],
    [1, "#d8ddda"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(151,160,155,.28)";
  ctx.lineWidth = 0.9;
  ctx.stroke();

  ellipse(223, 340, 136, 30.5);
  ctx.fillStyle = gradient(0, 309, 0, 371, [
    [0, "#b9c2be"],
    [0.23, "#d1d8d4"],
    [0.55, "#e6eae6"],
    [0.82, "#f4f6f2"],
    [1, "#dce1dd"]
  ]);
  ctx.fill();

  // Inner far wall, lower bowl and subtle drain.
  ctx.save();
  ellipse(223, 340, 135, 30);
  ctx.clip();
  const innerGlow = ctx.createRadialGradient(193, 330, 5, 193, 330, 130);
  innerGlow.addColorStop(0, "rgba(255,255,255,.56)");
  innerGlow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = innerGlow;
  ctx.fillRect(84, 307, 278, 66);
  ctx.fillStyle = "rgba(123,135,129,.08)";
  ctx.beginPath();
  ctx.moveTo(89, 332);
  ctx.bezierCurveTo(143, 312, 297, 309, 357, 332);
  ctx.lineTo(357, 316);
  ctx.lineTo(89, 309);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ellipse(231, 351.5, 5.4, 2);
  ctx.fillStyle = gradient(225, 0, 237, 0, [
    [0, "#7e8985"], [0.45, "#f6ffff"], [1, "#8c9692"]
  ]);
  ctx.fill();
  ellipse(231, 351.2, 2.8, 0.8);
  ctx.fillStyle = "rgba(255,255,255,.72)";
  ctx.fill();

  // Porcelain rim highlights and the fine front lip.
  ctx.strokeStyle = "rgba(255,255,255,.94)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(223, 344, 150, 40.5, 0, Math.PI * 1.06, Math.PI * 1.91);
  ctx.stroke();
  ctx.strokeStyle = "rgba(169,178,173,.23)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(223, 345, 151, 41.5, 0, 0.08, Math.PI - 0.08);
  ctx.stroke();
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.ellipse(223, 340, 134, 29, 0, 0.05, Math.PI - 0.05);
  ctx.stroke();

  // Gentle reflected window light along the front of the bath.
  ctx.save();
  tubBody();
  ctx.clip();
  ctx.filter = "blur(4px)";
  ctx.fillStyle = "rgba(255,255,248,.19)";
  ctx.beginPath();
  ctx.moveTo(91, 366);
  ctx.lineTo(130, 374);
  ctx.lineTo(164, 454);
  ctx.lineTo(121, 444);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Ambient photographic finish: faint grain and a restrained vignette.
  const noise = document.createElement("canvas");
  noise.width = noise.height = 512;
  const nctx = noise.getContext("2d");
  const image = nctx.createImageData(512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 105 + Math.floor(rand() * 45);
    image.data[i] = v;
    image.data[i + 1] = v;
    image.data[i + 2] = v;
    image.data[i + 3] = 20;
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = 0.22;
  ctx.drawImage(noise, 0, 0, 512, 512);
  ctx.restore();

  const vignette = ctx.createRadialGradient(246, 238, 155, 256, 256, 390);
  vignette.addColorStop(0, "rgba(41,48,44,0)");
  vignette.addColorStop(0.78, "rgba(41,48,44,.015)");
  vignette.addColorStop(1, "rgba(41,48,44,.12)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  const finalLight = ctx.createLinearGradient(0, 0, 420, 420);
  finalLight.addColorStop(0, "rgba(255,255,248,.08)");
  finalLight.addColorStop(0.55, "rgba(255,255,255,0)");
  finalLight.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = finalLight;
  ctx.fillRect(0, 0, 512, 512);
}