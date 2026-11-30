async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const gradient = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [offset, color] of stops) g.addColorStop(offset, color);
    return g;
  };

  // Cold, softly lit winter sky.
  ctx.fillStyle = gradient(0, 0, 0, 420, [
    [0, "#7fabc4"],
    [0.48, "#c4d9e3"],
    [1, "#eef3f2"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  const glow = ctx.createRadialGradient(350, 105, 8, 350, 105, 270);
  glow.addColorStop(0, "rgba(255,247,224,0.54)");
  glow.addColorStop(1, "rgba(255,247,224,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 400);

  // Distant, wind-smoothed ridges.
  ctx.fillStyle = "#dce8e9";
  ctx.beginPath();
  ctx.moveTo(0, 290);
  ctx.bezierCurveTo(73, 250, 125, 263, 189, 285);
  ctx.bezierCurveTo(255, 306, 323, 246, 385, 260);
  ctx.bezierCurveTo(436, 272, 478, 289, 512, 265);
  ctx.lineTo(512, 390);
  ctx.lineTo(0, 390);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#e8eff0";
  ctx.beginPath();
  ctx.moveTo(0, 328);
  ctx.bezierCurveTo(84, 291, 145, 311, 211, 323);
  ctx.bezierCurveTo(301, 339, 363, 296, 429, 307);
  ctx.bezierCurveTo(466, 313, 491, 328, 512, 315);
  ctx.lineTo(512, 410);
  ctx.lineTo(0, 410);
  ctx.closePath();
  ctx.fill();

  // Small, distant evergreens.
  function pine(x, y, h, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x - h * 0.19, y - h * 0.58);
    ctx.lineTo(x - h * 0.09, y - h * 0.58);
    ctx.lineTo(x - h * 0.28, y - h * 0.27);
    ctx.lineTo(x - h * 0.13, y - h * 0.29);
    ctx.lineTo(x, y);
    ctx.lineTo(x + h * 0.13, y - h * 0.29);
    ctx.lineTo(x + h * 0.28, y - h * 0.27);
    ctx.lineTo(x + h * 0.09, y - h * 0.58);
    ctx.lineTo(x + h * 0.19, y - h * 0.58);
    ctx.closePath();
    ctx.fill();
  }
  pine(39, 324, 53, "#a4bdc5");
  pine(72, 317, 39, "#b0c5ca");
  pine(452, 316, 49, "#a6bdc5");
  pine(484, 324, 36, "#b3c7cc");

  // Snowfield.
  ctx.fillStyle = gradient(0, 326, 0, 512, [
    [0, "#edf2f1"],
    [0.48, "#f8f8f4"],
    [1, "#d9e5e8"]
  ]);
  ctx.beginPath();
  ctx.moveTo(0, 346);
  ctx.bezierCurveTo(104, 327, 174, 352, 257, 344);
  ctx.bezierCurveTo(348, 334, 428, 329, 512, 351);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Soft cast shadow.
  ctx.save();
  ctx.filter = "blur(12px)";
  ctx.fillStyle = "rgba(81,112,126,0.22)";
  ctx.beginPath();
  ctx.ellipse(220, 431, 137, 22, -0.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Deterministic fine snow in the air.
  let seed = 24681;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 72; i++) {
    const x = rand() * 512;
    const y = rand() * 340;
    const r = 0.5 + rand() * 1.25;
    ctx.fillStyle = `rgba(255,255,255,${0.23 + rand() * 0.45})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Fluffy tail behind the body.
  const tailPath = () => {
    ctx.beginPath();
    ctx.moveTo(174, 309);
    ctx.bezierCurveTo(145, 304, 125, 313, 101, 326);
    ctx.bezierCurveTo(77, 339, 54, 353, 50, 370);
    ctx.bezierCurveTo(47, 386, 64, 400, 85, 403);
    ctx.bezierCurveTo(111, 407, 133, 390, 153, 376);
    ctx.bezierCurveTo(171, 365, 185, 352, 197, 341);
    ctx.closePath();
  };
  tailPath();
  ctx.fillStyle = gradient(85, 314, 128, 405, [
    [0, "#fffefa"],
    [0.52, "#eef2ef"],
    [1, "#cddadd"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(152,174,181,0.36)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  // Tail fur, clipped to its silhouette.
  ctx.save();
  tailPath();
  ctx.clip();
  for (let i = 0; i < 155; i++) {
    const x = 49 + rand() * 145;
    const y = 310 + rand() * 99;
    const len = 5 + rand() * 13;
    ctx.strokeStyle = rand() > 0.5
      ? `rgba(255,255,255,${0.23 + rand() * 0.35})`
      : `rgba(160,181,186,${0.08 + rand() * 0.18})`;
    ctx.lineWidth = 0.6 + rand() * 1.25;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - len * 0.28, y + len * 0.45, x - len, y + len * 0.72);
    ctx.stroke();
  }
  ctx.restore();

  // Seated body silhouette.
  const bodyPath = () => {
    ctx.beginPath();
    ctx.moveTo(283, 243);
    ctx.bezierCurveTo(258, 243, 234, 250, 211, 261);
    ctx.bezierCurveTo(179, 276, 154, 297, 140, 324);
    ctx.bezierCurveTo(127, 348, 120, 371, 126, 390);
    ctx.bezierCurveTo(132, 410, 152, 422, 184, 428);
    ctx.bezierCurveTo(215, 434, 253, 435, 289, 430);
    ctx.bezierCurveTo(315, 427, 332, 414, 333, 393);
    ctx.bezierCurveTo(335, 371, 318, 348, 307, 330);
    ctx.bezierCurveTo(299, 313, 298, 293, 305, 273);
    ctx.closePath();
  };
  bodyPath();
  ctx.fillStyle = gradient(202, 248, 238, 436, [
    [0, "#fffefa"],
    [0.4, "#f5f6f2"],
    [0.74, "#e6eceb"],
    [1, "#cbd8dc"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(150,171,177,0.34)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Hind-leg and belly shading.
  ctx.fillStyle = gradient(175, 340, 252, 421, [
    [0, "rgba(255,255,255,0)"],
    [0.57, "rgba(192,208,212,0.22)"],
    [1, "rgba(143,166,174,0.28)"]
  ]);
  ctx.beginPath();
  ctx.ellipse(211, 380, 76, 48, -0.15, 0, Math.PI * 2);
  ctx.fill();

  // Front legs and paws.
  ctx.fillStyle = gradient(260, 296, 288, 437, [
    [0, "#fdfdfa"],
    [0.62, "#edf1ef"],
    [1, "#ccd9dc"]
  ]);
  ctx.beginPath();
  ctx.moveTo(268, 278);
  ctx.bezierCurveTo(280, 287, 286, 305, 286, 329);
  ctx.lineTo(284, 408);
  ctx.bezierCurveTo(285, 420, 297, 427, 313, 429);
  ctx.bezierCurveTo(323, 431, 328, 437, 323, 442);
  ctx.bezierCurveTo(309, 448, 281, 445, 268, 439);
  ctx.bezierCurveTo(261, 435, 263, 425, 264, 413);
  ctx.lineTo(259, 334);
  ctx.bezierCurveTo(255, 310, 257, 289, 268, 278);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(147,170,177,0.34)";
  ctx.lineWidth = 1.2;
  ctx.stroke();

  ctx.fillStyle = gradient(294, 302, 314, 438, [
    [0, "#fafbf8"],
    [0.75, "#e6eceb"],
    [1, "#cbd8dc"]
  ]);
  ctx.beginPath();
  ctx.moveTo(295, 300);
  ctx.bezierCurveTo(307, 313, 312, 337, 310, 365);
  ctx.lineTo(309, 413);
  ctx.bezierCurveTo(309, 422, 321, 426, 329, 432);
  ctx.bezierCurveTo(336, 437, 330, 444, 321, 445);
  ctx.lineTo(294, 442);
  ctx.bezierCurveTo(287, 440, 287, 432, 289, 420);
  ctx.lineTo(286, 349);
  ctx.bezierCurveTo(284, 328, 285, 310, 295, 300);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Body coat texture.
  ctx.save();
  bodyPath();
  ctx.clip();
  for (let i = 0; i < 460; i++) {
    const x = 121 + rand() * 213;
    const y = 250 + rand() * 184;
    const len = 4 + rand() * 12;
    ctx.strokeStyle = rand() > 0.56
      ? `rgba(255,255,255,${0.17 + rand() * 0.30})`
      : `rgba(145,168,176,${0.045 + rand() * 0.12})`;
    ctx.lineWidth = 0.45 + rand() * 1.05;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - len * 0.25, y + len * 0.35, x - len * 0.66, y + len);
    ctx.stroke();
  }
  ctx.restore();

  // Ears, placed behind the head.
  ctx.fillStyle = gradient(286, 149, 311, 221, [
    [0, "#fbfcf8"],
    [0.55, "#edf1ef"],
    [1, "#cbd8dc"]
  ]);
  ctx.beginPath();
  ctx.moveTo(279, 205);
  ctx.lineTo(284, 151);
  ctx.quadraticCurveTo(286, 143, 292, 151);
  ctx.lineTo(317, 197);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(137,160,168,0.55)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  ctx.fillStyle = gradient(322, 160, 342, 218, [
    [0, "#f8faf7"],
    [0.58, "#e7edec"],
    [1, "#c6d4d8"]
  ]);
  ctx.beginPath();
  ctx.moveTo(311, 203);
  ctx.lineTo(328, 158);
  ctx.quadraticCurveTo(332, 151, 336, 160);
  ctx.lineTo(348, 208);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Warm, muted inner-ear fur.
  ctx.fillStyle = "rgba(190,157,151,0.29)";
  ctx.beginPath();
  ctx.moveTo(287, 191);
  ctx.lineTo(289, 163);
  ctx.lineTo(305, 193);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(329, 192);
  ctx.lineTo(332, 168);
  ctx.lineTo(341, 196);
  ctx.closePath();
  ctx.fill();

  // Head and cheek.
  const headPath = () => {
    ctx.beginPath();
    ctx.moveTo(260, 231);
    ctx.bezierCurveTo(263, 213, 272, 192, 285, 180);
    ctx.bezierCurveTo(298, 167, 314, 168, 329, 176);
    ctx.bezierCurveTo(346, 184, 357, 197, 371, 207);
    ctx.bezierCurveTo(381, 214, 382, 220, 373, 226);
    ctx.bezierCurveTo(360, 236, 344, 238, 329, 235);
    ctx.bezierCurveTo(315, 246, 298, 255, 281, 253);
    ctx.bezierCurveTo(267, 251, 258, 243, 260, 231);
    ctx.closePath();
  };
  headPath();
  ctx.fillStyle = gradient(302, 171, 323, 251, [
    [0, "#fffefa"],
    [0.48, "#f4f5f1"],
    [1, "#d9e2e3"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "rgba(145,167,174,0.46)";
  ctx.lineWidth = 1.4;
  ctx.stroke();

  // Slightly shaded muzzle and fluffy cheek.
  ctx.fillStyle = gradient(333, 204, 379, 235, [
    [0, "#fffefa"],
    [0.55, "#f0f2ee"],
    [1, "#d8e1e2"]
  ]);
  ctx.beginPath();
  ctx.moveTo(329, 211);
  ctx.bezierCurveTo(343, 204, 358, 207, 373, 214);
  ctx.bezierCurveTo(383, 218, 382, 223, 372, 228);
  ctx.bezierCurveTo(356, 237, 337, 235, 325, 228);
  ctx.closePath();
  ctx.fill();

  // Cheek fur tufts.
  ctx.strokeStyle = "rgba(160,179,184,0.47)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 17; i++) {
    const x = 300 + i * 3.7;
    const y = 232 + Math.sin(i * 0.72) * 4;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 5, y + 4, x + 8, y + 8);
    ctx.stroke();
  }

  // Eye, brow, nose, and subtle mouth.
  ctx.fillStyle = "rgba(95,112,116,0.45)";
  ctx.beginPath();
  ctx.ellipse(342, 203, 6.5, 3.2, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#263238";
  ctx.beginPath();
  ctx.ellipse(343, 203, 3.4, 2.5, -0.22, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.9)";
  ctx.beginPath();
  ctx.arc(344, 202.2, 0.9, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(119,137,141,0.7)";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(337, 197);
  ctx.quadraticCurveTo(343, 194, 349, 197);
  ctx.stroke();

  ctx.fillStyle = "#303b40";
  ctx.beginPath();
  ctx.ellipse(379, 217, 5.2, 3.7, -0.18, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,0.65)";
  ctx.beginPath();
  ctx.arc(380, 216, 1.1, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "rgba(111,127,131,0.72)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(372, 225);
  ctx.quadraticCurveTo(363, 232, 354, 230);
  ctx.stroke();

  // A few fine head-fur strokes.
  ctx.save();
  headPath();
  ctx.clip();
  for (let i = 0; i < 110; i++) {
    const x = 261 + rand() * 116;
    const y = 174 + rand() * 77;
    const len = 3 + rand() * 8;
    ctx.strokeStyle = rand() > 0.52
      ? `rgba(255,255,255,${0.16 + rand() * 0.24})`
      : `rgba(141,164,171,${0.045 + rand() * 0.10})`;
    ctx.lineWidth = 0.5 + rand() * 0.7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 2, y + len * 0.4, x - len * 0.4, y + len);
    ctx.stroke();
  }
  ctx.restore();

  // Snow nestled around the paws and a few foreground glints.
  ctx.fillStyle = "rgba(255,255,255,0.72)";
  ctx.beginPath();
  ctx.ellipse(293, 445, 44, 6, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(136, 421, 26, 4, -0.12, 0, Math.PI * 2);
  ctx.fill();

  for (let i = 0; i < 34; i++) {
    const x = rand() * 512;
    const y = 365 + rand() * 130;
    ctx.fillStyle = `rgba(255,255,255,${0.18 + rand() * 0.38})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 1 + rand() * 2, 0.6 + rand(), -0.2, 0, Math.PI * 2);
    ctx.fill();
  }
}