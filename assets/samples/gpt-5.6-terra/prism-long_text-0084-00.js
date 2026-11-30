async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#eee9d7;";
  
  const canvas = document.createElement("canvas");
  const S = 1024;
  canvas.width = S;
  canvas.height = S;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const ink = "#20201b";
  const softInk = "#4c4b42";
  const paper = "#eee9d6";

  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, W, H);

  // Aged paper texture
  const img = ctx.getImageData(0, 0, S, S);
  const p = img.data;
  for (let i = 0; i < p.length; i += 4) {
    const n = (Math.random() - 0.5) * 7;
    p[i] = Math.max(0, Math.min(255, p[i] + n + 4));
    p[i + 1] = Math.max(0, Math.min(255, p[i + 1] + n + 2));
    p[i + 2] = Math.max(0, Math.min(255, p[i + 2] + n - 4));
  }
  ctx.putImageData(img, 0, 0);

  // Grid paper
  ctx.lineWidth = 0.28;
  for (let x = 7; x < W; x += 8) {
    ctx.strokeStyle = x % 40 === 7 ? "rgba(117,114,97,.19)" : "rgba(128,130,118,.10)";
    ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
  }
  for (let y = 5; y < H; y += 8) {
    ctx.strokeStyle = y % 40 === 5 ? "rgba(117,114,97,.19)" : "rgba(128,130,118,.10)";
    ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
  }

  // Page border
  ctx.strokeStyle = "#58564b";
  ctx.lineWidth = 0.8;
  ctx.strokeRect(10, 9, 492, 493);
  ctx.strokeStyle = "rgba(57,55,47,.35)";
  ctx.strokeRect(13, 12, 486, 487);

  function text(t, x, y, size, align = "left", bold = false) {
    ctx.fillStyle = ink;
    ctx.font = `${bold ? "700" : "400"} ${size}px Arial, Helvetica, sans-serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(t, x, y);
  }
  function line(x1, y1, x2, y2, w = 0.8) {
    ctx.strokeStyle = ink; ctx.lineWidth = w;
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
  }
  function rect(x, y, w, h, lw = 1) {
    ctx.strokeStyle = ink; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h);
  }
  function circle(x, y, r, lw = 1) {
    ctx.strokeStyle = ink; ctx.lineWidth = lw;
    ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.stroke();
  }
  function hatch(x, y, w, h, step = 4) {
    ctx.save();
    ctx.beginPath(); ctx.rect(x, y, w, h); ctx.clip();
    ctx.strokeStyle = "rgba(30,30,25,.5)"; ctx.lineWidth = .42;
    for (let k = -h; k < w + h; k += step) {
      ctx.beginPath(); ctx.moveTo(x + k, y + h); ctx.lineTo(x + k + h, y); ctx.stroke();
    }
    ctx.restore();
  }
  function leader(n, sx, sy, ex, ey) {
    line(sx, sy, ex, ey, .65);
    circle(sx, sy, 1.5, .65);
    ctx.fillStyle = paper; ctx.beginPath(); ctx.arc(ex, ey, 7, 0, Math.PI * 2); ctx.fill();
    circle(ex, ey, 7, .8);
    text(String(n), ex, ey + 3, 8, "center", true);
  }

  // Header
  text("FORD MOTOR COMPANY", 256, 26, 7, "center", true);
  line(18, 32, 494, 32, .8);
  text("Ford Flathead V8 - 1949 Model - Assembly Guide", 256, 49, 15, "center", true);
  text("SECTION 4 — ENGINE ASSEMBLY / EXPLODED VIEW", 256, 61, 7.2, "center");
  line(18, 67, 494, 67, .75);

  // Diagram section divider
  text("ILLUSTRATION No. 4-12", 20, 79, 6.5, "left", true);
  text("ALL DIMENSIONS IN INCHES UNLESS OTHERWISE NOTED", 300, 79, 5.8, "left");

  // Main engine exploded assembly, left 310px wide
  // cylinder head upper piece
  ctx.save();
  ctx.translate(157, 105);
  ctx.rotate(-0.035);
  rect(-86, -15, 172, 31, 1.3);
  rect(-79, -10, 158, 21, .7);
  for (let i = -66; i <= 66; i += 22) {
    circle(i, -3, 7, 1);
    circle(i, -3, 3, .65);
  }
  for (let i = -75; i <= 75; i += 15) {
    line(i, -15, i + 5, -20, .55);
    line(i, 16, i + 5, 21, .55);
  }
  line(-87, 0, -101, 0, 1.1); line(87, 0, 101, 0, 1.1);
  hatch(-78, 11, 156, 5, 3.5);
  ctx.restore();

  // Head gasket
  ctx.strokeStyle = ink; ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.ellipse(157, 147, 91, 11, 0, 0, Math.PI * 2); ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(157, 147, 75, 6, 0, 0, Math.PI * 2); ctx.stroke();
  for (let x = 95; x <= 219; x += 20) circle(x, 147, 3, .6);

  // V cylinder banks block
  function bank(cx, cy, flip) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(flip * 0.31);
    // block silhouette
    ctx.beginPath();
    ctx.moveTo(-57, -18); ctx.lineTo(53, -18); ctx.lineTo(62, 58);
    ctx.lineTo(42, 69); ctx.lineTo(-48, 69); ctx.lineTo(-61, 57); ctx.closePath();
    ctx.strokeStyle = ink; ctx.lineWidth = 1.35; ctx.stroke();
    rect(-50, -11, 101, 63, .75);
    // cylinders
    for (let i = -35; i <= 35; i += 23) {
      ctx.beginPath(); ctx.ellipse(i, 2, 8, 13, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(i, 2, 4, 8, 0, 0, Math.PI * 2); ctx.stroke();
      line(i - 7, 21, i - 7, 47, .55);
      line(i + 7, 21, i + 7, 47, .55);
    }
    for (let y = 25; y < 61; y += 9) line(-55, y, 55, y, .45);
    for (let x = -45; x < 52; x += 15) circle(x, -13, 2, .5);
    hatch(-49, 53, 99, 12, 4);
    ctx.restore();
  }
  bank(125, 204, -1);
  bank(190, 204, 1);

  // Valley / intake manifold
  ctx.beginPath();
  ctx.moveTo(132, 174); ctx.lineTo(180, 174); ctx.lineTo(199, 245);
  ctx.lineTo(157, 262); ctx.lineTo(113, 245); ctx.closePath();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.25; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(144, 184); ctx.lineTo(169,184); ctx.lineTo(181,237);
  ctx.lineTo(157,246); ctx.lineTo(132,237); ctx.closePath(); ctx.stroke();
  for (let y = 193; y < 232; y += 8) line(133, y, 181, y, .45);

  // crankcase lower block
  ctx.beginPath();
  ctx.moveTo(83, 258); ctx.lineTo(231, 258); ctx.lineTo(242, 286);
  ctx.lineTo(226, 326); ctx.lineTo(91, 326); ctx.lineTo(72, 286); ctx.closePath();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.4; ctx.stroke();
  rect(86, 266, 142, 48, .8);
  for (let x = 99; x < 222; x += 18) {
    rect(x, 274, 10, 29, .55);
    circle(x + 5, 279, 2.2, .5);
  }
  line(76, 287, 239, 287, .7);
  hatch(92, 306, 132, 8, 3.5);

  // pistons floating between block and crank
  for (let i = 0; i < 4; i++) {
    const x = 100 + i * 37;
    rect(x, 342, 20, 18, 1);
    line(x + 2, 347, x + 18, 347, .55);
    line(x + 2, 351, x + 18, 351, .55);
    circle(x + 10, 359, 3, .7);
    line(x + 10, 362, x + 10 + (i % 2 ? 8 : -8), 379, 1);
    circle(x + 10 + (i % 2 ? 8 : -8), 381, 3, .8);
  }

  // crankshaft
  line(74, 397, 239, 397, 2);
  for (let x = 86; x <= 226; x += 28) {
    circle(x, 397, 8, 1.1);
    circle(x, 397, 3, .75);
    line(x - 8, 389, x - 13, 379, 1.2);
    line(x + 8, 405, x + 13, 415, 1.2);
    circle(x - 13, 378, 4.5, .8);
    circle(x + 13, 416, 4.5, .8);
  }
  circle(67, 397, 12, 1.2);
  circle(67, 397, 5, .8);
  rect(237, 390, 14, 14, .9);

  // oil pan
  ctx.beginPath();
  ctx.moveTo(76, 433); ctx.lineTo(239, 433); ctx.lineTo(225, 462);
  ctx.lineTo(94, 462); ctx.closePath();
  ctx.strokeStyle = ink; ctx.lineWidth = 1.35; ctx.stroke();
  line(83, 438, 233, 438, .65);
  hatch(94, 440, 131, 18, 4);
  for (let x = 91; x <= 224; x += 16) circle(x, 433, 2, .45);
  rect(146, 462, 32, 7, .7);

  // Flywheel at right
  circle(272, 397, 30, 1.4);
  circle(272, 397, 20, 1);
  circle(272, 397, 6, .9);
  for (let a = 0; a < Math.PI * 2; a += Math.PI / 8) {
    const x1 = 272 + Math.cos(a) * 24, y1 = 397 + Math.sin(a) * 24;
    const x2 = 272 + Math.cos(a) * 29, y2 = 397 + Math.sin(a) * 29;
    line(x1, y1, x2, y2, .55);
  }
  line(251, 397, 242, 397, 1);

  // Distributor / water pump details
  rect(48, 276, 18, 36, 1);
  circle(57, 272, 12, 1);
  circle(57, 272, 4, .7);
  line(66, 287, 76, 287, 1);
  rect(237, 270, 18, 30, 1);
  circle(246, 266, 11, 1);
  circle(246, 266, 4, .7);

  // Leaders and bubbles
  leader(1, 96, 105, 39, 97);
  leader(2, 107, 350, 39, 349);
  leader(3, 125, 397, 39, 400);
  leader(4, 89, 203, 39, 203);
  leader(5, 157, 190, 39, 252);
  leader(6, 92, 446, 39, 454);
  leader(7, 272, 397, 310, 414);
  leader(8, 246, 266, 309, 262);
  leader(9, 220, 287, 309, 302);
  leader(10, 185, 147, 309, 145);
  leader(11, 57, 272, 39, 300);
  leader(12, 220, 105, 309, 105);

  // Legend box
  rect(323, 88, 166, 249, 1);
  ctx.fillStyle = "rgba(52,51,44,.07)";
  ctx.fillRect(324, 89, 164, 20);
  line(323, 109, 489, 109, .8);
  text("COMPONENT LIST", 406, 103, 10, "center", true);
  text("REF.", 332, 120, 6.5, "left", true);
  text("DESCRIPTION", 363, 120, 6.5, "left", true);
  line(329, 124, 483, 124, .55);
  const parts = [
    ["1", "Cylinder Head"],
    ["2", "Piston Assembly"],
    ["3", "Crankshaft"],
    ["4", "Cylinder Block, L.H."],
    ["5", "Intake Manifold"],
    ["6", "Oil Pan"],
    ["7", "Flywheel Assembly"],
    ["8", "Water Pump"],
    ["9", "Timing Gear Cover"],
    ["10", "Head Gasket"],
    ["11", "Distributor"],
    ["12", "Valve Cover"]
  ];
  parts.forEach((r, i) => {
    const y = 138 + i * 16;
    text(r[0], 339, y, 7, "center", true);
    text(r[1], 356, y, 7, "left");
    line(329, y + 5, 483, y + 5, .28);
  });
  text("* R.H. bank components symmetrical", 332, 327, 5.7, "left");

  // Bottom notes / torque table
  rect(20, 474, 469, 21, .9);
  ctx.fillStyle = "rgba(40,40,34,.06)";
  ctx.fillRect(21, 475, 467, 8);
  text("TORQUE SPECIFICATIONS", 26, 481, 7, "left", true);
  line(170, 474, 170, 495, .55);
  line(303, 474, 303, 495, .55);
  text("PART", 178, 481, 5.6, "left", true);
  text("TORQUE VALUE", 312, 481, 5.6, "left", true);
  text("Head Bolts", 178, 491, 6.2);
  text("65-70 ft-lbs", 312, 491, 6.2);
  text("Main Bearing Caps — 85-90 ft-lbs", 28, 491, 5.8);
  
  // Footer
  text("Fig. 4-12", 21, 506, 5.5);
  text("Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company", 492, 506, 5.3, "right");
}