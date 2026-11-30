async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    background: "#b9b9b7"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(3, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, {
    width: "100%",
    height: "100%",
    display: "block"
  });
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const rr = (x, y, w, h, r) => {
    const q = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + q, y);
    ctx.lineTo(x + w - q, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + q);
    ctx.lineTo(x + w, y + h - q);
    ctx.quadraticCurveTo(x + w, y + h, x + w - q, y + h);
    ctx.lineTo(x + q, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - q);
    ctx.lineTo(x, y + q);
    ctx.quadraticCurveTo(x, y, x + q, y);
    ctx.closePath();
  };

  const ellipse = (x, y, rx, ry) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  };

  const poly = pts => {
    ctx.beginPath();
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i][0], pts[i][1]);
    ctx.closePath();
  };

  const linear = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  // Studio background.
  ctx.fillStyle = linear(0, 0, 0, 512, [
    [0, "#d1d1ce"],
    [0.6, "#bdbdb9"],
    [1, "#979894"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = radial(245, 440, 10, 245, 440, 310, [
    [0, "rgba(255,255,255,.18)"],
    [0.56, "rgba(255,255,255,.03)"],
    [1, "rgba(40,40,38,.12)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  // Ground shadows.
  ctx.save();
  ctx.filter = "blur(16px)";
  ctx.fillStyle = "rgba(0,0,0,.28)";
  ellipse(269, 456, 214, 27);
  ctx.fill();
  ctx.filter = "blur(6px)";
  ctx.fillStyle = "rgba(0,0,0,.26)";
  ellipse(365, 455, 103, 15);
  ctx.fill();
  ctx.restore();

  // Packaging shadow.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.34)";
  ctx.shadowBlur = 13;
  ctx.shadowOffsetX = 6;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#ddd";
  ctx.fillRect(47, 72, 226, 369);
  ctx.restore();

  // Box right and top planes.
  poly([[273, 72], [292, 83], [292, 430], [273, 441]]);
  ctx.fillStyle = linear(273, 0, 292, 0, [
    [0, "#8f908d"],
    [0.2, "#b8b8b4"],
    [1, "#777875"]
  ]);
  ctx.fill();

  poly([[47, 72], [65, 59], [281, 69], [273, 82]]);
  ctx.fillStyle = linear(0, 58, 0, 83, [
    [0, "#f4f4f1"],
    [1, "#c7c7c3"]
  ]);
  ctx.fill();

  // Main front.
  ctx.fillStyle = linear(47, 0, 273, 0, [
    [0, "#eeeeeb"],
    [0.5, "#f8f8f5"],
    [0.88, "#deded9"],
    [1, "#c9c9c5"]
  ]);
  ctx.fillRect(47, 72, 226, 369);

  ctx.strokeStyle = "rgba(70,70,68,.32)";
  ctx.lineWidth = 1;
  ctx.strokeRect(47.5, 72.5, 225, 368);

  // Subtle printed panel framing.
  ctx.strokeStyle = "rgba(20,20,20,.25)";
  ctx.lineWidth = 0.7;
  ctx.strokeRect(58, 83, 203, 346);
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.strokeRect(59, 84, 201, 344);

  ctx.fillStyle = "#111";
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.font = "700 18px Arial, Helvetica, sans-serif";
  ctx.fillText("BE@RBRICK™", 159, 107);
  ctx.font = "italic 700 10px Arial, Helvetica, sans-serif";
  ctx.fillText("15th Anniversary", 159, 121);

  // Printed line-art bear on box.
  ctx.save();
  ctx.translate(66, 123);
  ctx.strokeStyle = "rgba(34,34,33,.78)";
  ctx.lineWidth = 2.1;
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  ellipse(38, 35, 18, 18);
  ctx.stroke();
  ellipse(148, 35, 18, 18);
  ctx.stroke();

  rr(30, 22, 126, 91, 28);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(36, 93);
  ctx.quadraticCurveTo(30, 116, 34, 130);
  ctx.lineTo(47, 225);
  ctx.quadraticCurveTo(50, 237, 61, 236);
  ctx.lineTo(70, 235);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(150, 93);
  ctx.quadraticCurveTo(157, 116, 153, 130);
  ctx.lineTo(140, 225);
  ctx.quadraticCurveTo(138, 237, 126, 236);
  ctx.lineTo(117, 235);
  ctx.stroke();

  rr(57, 110, 74, 106, 12);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(67, 210);
  ctx.lineTo(65, 278);
  ctx.quadraticCurveTo(65, 292, 79, 292);
  ctx.lineTo(87, 292);
  ctx.quadraticCurveTo(94, 290, 94, 280);
  ctx.lineTo(94, 218);
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(119, 210);
  ctx.lineTo(121, 278);
  ctx.quadraticCurveTo(121, 292, 107, 292);
  ctx.lineTo(99, 292);
  ctx.quadraticCurveTo(94, 290, 94, 280);
  ctx.stroke();

  ellipse(45, 137, 12, 12);
  ctx.stroke();
  ellipse(141, 137, 12, 12);
  ctx.stroke();
  ellipse(77, 216, 13, 12);
  ctx.stroke();
  ellipse(111, 216, 13, 12);
  ctx.stroke();

  ctx.fillStyle = "#171717";
  ctx.textAlign = "center";
  ctx.font = "700 13px Arial, Helvetica, sans-serif";
  ctx.fillText("BE@RBRICK™", 94, 159);
  ctx.font = "italic 700 8px Arial, Helvetica, sans-serif";
  ctx.fillText("15th Anniversary", 94, 171);
  ctx.font = "5.5px Arial, Helvetica, sans-serif";
  ctx.fillText("Puckele Odes Buicking • Mealibs", 94, 183);
  ctx.fillText("Cimenes de Baimares • Choff Morissy", 94, 191);
  ctx.restore();

  // Bottom box copy and markings.
  ctx.fillStyle = "#181818";
  ctx.textAlign = "center";
  ctx.font = "700 8px Arial, Helvetica, sans-serif";
  ctx.fillText("15 YEARS OF BE@RBRICK", 160, 390);
  ctx.font = "5.4px Arial, Helvetica, sans-serif";
  ctx.fillText("Puckele Odes Buicking • Mealibs", 160, 403);
  ctx.fillText("Cimenes de Baimares • Choff Morissy", 160, 411);
  ctx.font = "700 6px Arial, Helvetica, sans-serif";
  ctx.fillText("MEDICOM TOY CORPORATION", 160, 423);

  // Fine cardboard lighting.
  ctx.fillStyle = linear(47, 0, 273, 0, [
    [0, "rgba(0,0,0,.07)"],
    [0.04, "rgba(255,255,255,.08)"],
    [0.82, "rgba(255,255,255,0)"],
    [1, "rgba(0,0,0,.11)"]
  ]);
  ctx.fillRect(47, 72, 226, 369);

  // Figure, rear arms and legs.
  const blackPlastic = linear(285, 0, 460, 0, [
    [0, "#090a0b"],
    [0.13, "#25272a"],
    [0.28, "#08090a"],
    [0.63, "#17191b"],
    [0.84, "#030404"],
    [1, "#202225"]
  ]);

  // Legs.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 5;

  rr(318, 344, 54, 105, 15);
  ctx.fillStyle = blackPlastic;
  ctx.fill();
  rr(376, 344, 54, 105, 15);
  ctx.fillStyle = blackPlastic;
  ctx.fill();
  ctx.restore();

  // Flat feet.
  ctx.fillStyle = linear(0, 425, 0, 457, [
    [0, "#151719"],
    [1, "#020303"]
  ]);
  rr(314, 425, 61, 31, 10);
  ctx.fill();
  rr(373, 425, 61, 31, 10);
  ctx.fill();

  // Arms.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.34)";
  ctx.shadowBlur = 7;

  ctx.beginPath();
  ctx.moveTo(315, 232);
  ctx.bezierCurveTo(297, 231, 288, 242, 287, 260);
  ctx.lineTo(282, 350);
  ctx.bezierCurveTo(281, 367, 291, 376, 305, 375);
  ctx.bezierCurveTo(317, 374, 321, 364, 320, 351);
  ctx.lineTo(322, 252);
  ctx.closePath();
  ctx.fillStyle = linear(280, 0, 325, 0, [
    [0, "#050607"],
    [0.42, "#25272a"],
    [0.7, "#090a0b"],
    [1, "#020303"]
  ]);
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(426, 232);
  ctx.bezierCurveTo(445, 231, 453, 243, 454, 260);
  ctx.lineTo(460, 350);
  ctx.bezierCurveTo(461, 367, 451, 376, 437, 375);
  ctx.bezierCurveTo(425, 374, 421, 364, 422, 351);
  ctx.lineTo(419, 252);
  ctx.closePath();
  ctx.fillStyle = linear(418, 0, 462, 0, [
    [0, "#090a0b"],
    [0.33, "#282a2d"],
    [0.66, "#070808"],
    [1, "#17191a"]
  ]);
  ctx.fill();
  ctx.restore();

  // Hands / wrist seams.
  ctx.strokeStyle = "rgba(120,125,128,.38)";
  ctx.lineWidth = 1.2;
  ellipse(302, 350, 18, 18);
  ctx.stroke();
  ellipse(440, 350, 18, 18);
  ctx.stroke();
  ctx.fillStyle = radial(296, 344, 1, 302, 350, 20, [
    [0, "#303337"],
    [0.4, "#111315"],
    [1, "#020303"]
  ]);
  ellipse(302, 350, 16, 16);
  ctx.fill();
  ctx.fillStyle = radial(434, 344, 1, 440, 350, 20, [
    [0, "#313438"],
    [0.4, "#101214"],
    [1, "#020303"]
  ]);
  ellipse(440, 350, 16, 16);
  ctx.fill();

  // Torso.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 7;
  rr(310, 218, 122, 146, 22);
  ctx.fillStyle = linear(310, 0, 432, 0, [
    [0, "#050607"],
    [0.13, "#25282b"],
    [0.29, "#0c0d0f"],
    [0.58, "#16181a"],
    [0.83, "#020303"],
    [1, "#1c1e20"]
  ]);
  ctx.fill();
  ctx.restore();

  // Shoulder and hip joint seams.
  ctx.strokeStyle = "rgba(105,110,113,.4)";
  ctx.lineWidth = 1.15;
  ellipse(314, 252, 18, 18);
  ctx.stroke();
  ellipse(428, 252, 18, 18);
  ctx.stroke();
  ellipse(345, 359, 20, 16);
  ctx.stroke();
  ellipse(397, 359, 20, 16);
  ctx.stroke();

  // Torso specular strips.
  ctx.save();
  rr(310, 218, 122, 146, 22);
  ctx.clip();
  ctx.fillStyle = linear(316, 0, 351, 0, [
    [0, "rgba(255,255,255,0)"],
    [0.45, "rgba(255,255,255,.13)"],
    [0.56, "rgba(255,255,255,.035)"],
    [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(310, 216, 75, 150);
  ctx.restore();

  // Ears behind head.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 6;
  ctx.fillStyle = radial(326, 121, 3, 337, 129, 35, [
    [0, "#34373a"],
    [0.38, "#151719"],
    [1, "#020303"]
  ]);
  ellipse(331, 127, 31, 32);
  ctx.fill();
  ctx.fillStyle = radial(408, 121, 3, 415, 129, 35, [
    [0, "#34373a"],
    [0.35, "#121416"],
    [1, "#020303"]
  ]);
  ellipse(411, 127, 31, 32);
  ctx.fill();
  ctx.restore();

  // Ear seam rings.
  ctx.strokeStyle = "rgba(115,120,123,.35)";
  ctx.lineWidth = 1;
  ellipse(331, 127, 24, 25);
  ctx.stroke();
  ellipse(411, 127, 24, 25);
  ctx.stroke();

  // Head.
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetY = 3;
  rr(300, 117, 142, 118, 35);
  ctx.fillStyle = linear(300, 0, 442, 0, [
    [0, "#050607"],
    [0.13, "#2d3033"],
    [0.28, "#111315"],
    [0.63, "#181a1d"],
    [0.84, "#020303"],
    [1, "#24272a"]
  ]);
  ctx.fill();
  ctx.restore();

  // Head split seam.
  ctx.strokeStyle = "rgba(112,117,120,.38)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(302, 178);
  ctx.bezierCurveTo(335, 181, 407, 181, 440, 178);
  ctx.stroke();

  // Face panel highlight.
  ctx.save();
  rr(300, 117, 142, 118, 35);
  ctx.clip();
  ctx.fillStyle = radial(326, 137, 2, 338, 151, 76, [
    [0, "rgba(255,255,255,.17)"],
    [0.28, "rgba(255,255,255,.055)"],
    [0.75, "rgba(255,255,255,0)"],
    [1, "rgba(0,0,0,.12)"]
  ]);
  ctx.fillRect(296, 110, 150, 130);
  ctx.restore();

  // Minimal bear face.
  ctx.fillStyle = "#020202";
  ellipse(343, 163, 4.2, 4.5);
  ctx.fill();
  ellipse(400, 163, 4.2, 4.5);
  ctx.fill();
  ctx.fillStyle = "#050505";
  ellipse(371.5, 185, 5.5, 4.2);
  ctx.fill();

  // Chest lettering.
  ctx.fillStyle = "#f2f2ee";
  ctx.textAlign = "center";
  ctx.font = "700 18px Arial, Helvetica, sans-serif";
  ctx.fillText("BE@RBRICK™", 371, 271);
  ctx.font = "italic 700 11px Arial, Helvetica, sans-serif";
  ctx.fillText("15th Anniversary", 371, 287);
  ctx.font = "5.8px Arial, Helvetica, sans-serif";
  ctx.fillText("Puckele Odes Buicking • Mealibs", 371, 302);
  ctx.fillText("Cimenes de Baimares • Choff Morissy", 371, 311);
  ctx.font = "700 5.4px Arial, Helvetica, sans-serif";
  ctx.fillText("MEDICOM TOY", 371, 322);

  // Edge highlights and foot reflections.
  ctx.strokeStyle = "rgba(255,255,255,.1)";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(318, 240);
  ctx.quadraticCurveTo(310, 286, 316, 339);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(325, 369);
  ctx.quadraticCurveTo(321, 408, 325, 438);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(383, 370);
  ctx.quadraticCurveTo(378, 408, 383, 440);
  ctx.stroke();

  // Gentle photographic grain.
  ctx.save();
  ctx.globalAlpha = 0.04;
  let seed = 94721;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 6500; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const v = rand() > 0.5 ? 255 : 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(x, y, 0.55, 0.55);
  }
  ctx.restore();

  // Soft vignette.
  ctx.fillStyle = radial(256, 245, 180, 256, 256, 370, [
    [0, "rgba(0,0,0,0)"],
    [0.72, "rgba(0,0,0,.015)"],
    [1, "rgba(0,0,0,.18)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
}