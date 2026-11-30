async function render(stage) {
  stage.innerHTML = "";
  stage.style.overflow = "hidden";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "A rooftop satellite dish in Berlin aimed south, with an eight-point labelled compass rose");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const TAU = Math.PI * 2;
  let seed = 73129;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function ellipse(x, y, rx, ry, rotation, fill, stroke, lineWidth = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, TAU);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    }
  }

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Clear northern European sky.
  let g = ctx.createLinearGradient(0, 0, 0, 315);
  g.addColorStop(0, "#6596bb");
  g.addColorStop(0.52, "#a9c5d5");
  g.addColorStop(1, "#e3e8e5");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 330);

  g = ctx.createRadialGradient(65, 58, 2, 65, 58, 180);
  g.addColorStop(0, "rgba(255,250,222,.62)");
  g.addColorStop(0.35, "rgba(255,248,225,.18)");
  g.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 290, 260);

  // Thin, soft clouds.
  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(255,255,255,.24)";
  const clouds = [
    [42, 105, 73, 12], [98, 99, 62, 15], [145, 108, 65, 10],
    [278, 77, 64, 9], [324, 72, 50, 12], [363, 80, 61, 8],
    [210, 163, 70, 7], [257, 158, 54, 9]
  ];
  for (const c of clouds) ellipse(...c, 0, ctx.fillStyle);
  ctx.restore();

  // Atmospheric city silhouette.
  ctx.fillStyle = "#9baeb2";
  const distant = [
    [0, 254, 39, 48], [36, 266, 34, 36], [67, 246, 49, 56],
    [112, 261, 30, 41], [139, 237, 53, 65], [188, 256, 43, 46],
    [226, 244, 37, 58], [259, 265, 45, 37], [301, 249, 40, 53],
    [339, 259, 28, 43], [397, 245, 47, 57], [440, 259, 32, 43],
    [469, 239, 43, 63]
  ];
  for (const b of distant) ctx.fillRect(...b);

  ctx.fillStyle = "rgba(225,234,231,.48)";
  for (const b of distant) {
    for (let x = b[0] + 6; x < b[0] + b[2] - 3; x += 9) {
      for (let y = b[1] + 8; y < 294; y += 12) {
        if (rnd() > 0.42) ctx.fillRect(x, y, 3, 4);
      }
    }
  }

  // Berlin Fernsehturm, softened by distance.
  ctx.save();
  ctx.globalAlpha = 0.82;
  const shaft = ctx.createLinearGradient(366, 0, 385, 0);
  shaft.addColorStop(0, "#819498");
  shaft.addColorStop(0.45, "#c4cecd");
  shaft.addColorStop(1, "#788b90");
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(365, 288);
  ctx.lineTo(370, 177);
  ctx.lineTo(380, 177);
  ctx.lineTo(387, 288);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#6e838b";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(375, 148);
  ctx.lineTo(375, 78);
  ctx.stroke();
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(375, 79);
  ctx.lineTo(375, 54);
  ctx.stroke();

  g = ctx.createRadialGradient(366, 157, 2, 375, 169, 25);
  g.addColorStop(0, "#e4e5dc");
  g.addColorStop(0.45, "#a7b3b3");
  g.addColorStop(1, "#647b83");
  ellipse(375, 168, 23, 22, 0, g);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(375, 168, 23, 22, 0, 0, TAU);
  ctx.clip();
  ctx.fillStyle = "#536d77";
  ctx.fillRect(350, 164, 50, 8);
  ctx.strokeStyle = "rgba(221,229,224,.6)";
  ctx.lineWidth = 1;
  for (let x = 353; x < 400; x += 5) {
    ctx.beginPath();
    ctx.moveTo(x, 164);
    ctx.lineTo(x, 172);
    ctx.stroke();
  }
  ctx.restore();
  ellipse(375, 146, 5, 2, 0, "#70858b");
  ctx.restore();

  // Closer Berlin roofline.
  const buildings = [
    { x: -8, y: 274, w: 75, h: 42, c: "#7d898a", roof: "#626f73" },
    { x: 58, y: 282, w: 69, h: 36, c: "#a69e8e", roof: "#785f55" },
    { x: 119, y: 268, w: 66, h: 50, c: "#8e9692", roof: "#665f5b" },
    { x: 180, y: 279, w: 80, h: 39, c: "#a79c89", roof: "#795c50" },
    { x: 250, y: 271, w: 70, h: 47, c: "#8b9290", roof: "#5f6869" },
    { x: 312, y: 283, w: 57, h: 35, c: "#b1a792", roof: "#74675d" },
    { x: 397, y: 274, w: 62, h: 44, c: "#93958d", roof: "#6c5a54" },
    { x: 452, y: 267, w: 67, h: 51, c: "#aaa18e", roof: "#745a50" }
  ];
  for (const b of buildings) {
    ctx.fillStyle = b.c;
    ctx.fillRect(b.x, b.y, b.w, b.h);
    ctx.fillStyle = b.roof;
    ctx.beginPath();
    ctx.moveTo(b.x - 4, b.y);
    ctx.lineTo(b.x + b.w * 0.48, b.y - 14);
    ctx.lineTo(b.x + b.w + 4, b.y);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "rgba(49,65,68,.45)";
    for (let x = b.x + 10; x < b.x + b.w - 5; x += 17) {
      ctx.fillRect(x, b.y + 12, 7, 10);
    }
  }

  // Small chimneys and aerials.
  ctx.fillStyle = "#706d65";
  ctx.fillRect(91, 251, 9, 24);
  ctx.fillRect(288, 249, 10, 25);
  ctx.fillRect(474, 244, 9, 27);
  ctx.strokeStyle = "#68777a";
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(222, 270);
  ctx.lineTo(222, 241);
  ctx.moveTo(211, 248);
  ctx.lineTo(233, 248);
  ctx.moveTo(215, 254);
  ctx.lineTo(229, 254);
  ctx.stroke();

  // Parapet and metal coping.
  g = ctx.createLinearGradient(0, 292, 0, 333);
  g.addColorStop(0, "#c5c2b8");
  g.addColorStop(1, "#98988f");
  ctx.fillStyle = g;
  ctx.fillRect(0, 293, 512, 40);
  ctx.fillStyle = "#d8d6cc";
  ctx.fillRect(0, 289, 512, 8);
  ctx.fillStyle = "rgba(67,73,72,.22)";
  ctx.fillRect(0, 297, 512, 3);
  ctx.strokeStyle = "rgba(83,85,80,.18)";
  for (let x = 44; x < 512; x += 89) {
    ctx.beginPath();
    ctx.moveTo(x, 299);
    ctx.lineTo(x, 333);
    ctx.stroke();
  }

  // Clean flat rooftop.
  g = ctx.createLinearGradient(0, 320, 0, 512);
  g.addColorStop(0, "#bbb9ae");
  g.addColorStop(0.55, "#aaa89e");
  g.addColorStop(1, "#92938d");
  ctx.fillStyle = g;
  ctx.fillRect(0, 330, 512, 182);

  // Roofing seams in perspective.
  ctx.strokeStyle = "rgba(70,76,74,.18)";
  ctx.lineWidth = 1;
  for (const x of [-160, -20, 110, 245, 380, 525, 680]) {
    ctx.beginPath();
    ctx.moveTo(256 + (x - 256) * 0.11, 328);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  for (const y of [362, 414, 480]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y);
    ctx.stroke();
    ctx.strokeStyle = "rgba(230,228,216,.16)";
    ctx.beginPath();
    ctx.moveTo(0, y + 2);
    ctx.lineTo(512, y + 2);
    ctx.stroke();
    ctx.strokeStyle = "rgba(70,76,74,.18)";
  }

  // Subtle mineral texture.
  for (let i = 0; i < 1000; i++) {
    const x = rnd() * 512;
    const y = 332 + rnd() * 180;
    const a = 0.018 + rnd() * 0.035;
    ctx.fillStyle = rnd() > 0.48 ? `rgba(255,255,245,${a})` : `rgba(40,48,46,${a})`;
    ctx.fillRect(x, y, 0.6 + rnd() * 1.4, 0.5 + rnd());
  }

  // Soft dish and mount shadows.
  ctx.save();
  ctx.filter = "blur(7px)";
  ctx.fillStyle = "rgba(35,45,45,.23)";
  ellipse(201, 383, 102, 20, 0.11, ctx.fillStyle);
  ctx.beginPath();
  ctx.moveTo(174, 354);
  ctx.lineTo(294, 411);
  ctx.lineTo(300, 419);
  ctx.lineTo(174, 365);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Dish base plate.
  ctx.fillStyle = "rgba(41,48,48,.2)";
  ctx.beginPath();
  ctx.moveTo(146, 366);
  ctx.lineTo(196, 361);
  ctx.lineTo(211, 374);
  ctx.lineTo(158, 381);
  ctx.closePath();
  ctx.fill();

  g = ctx.createLinearGradient(145, 357, 202, 379);
  g.addColorStop(0, "#e0e1dc");
  g.addColorStop(0.55, "#a8afad");
  g.addColorStop(1, "#727e7e");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(145, 360);
  ctx.lineTo(193, 356);
  ctx.lineTo(205, 369);
  ctx.lineTo(155, 375);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#697676";
  ctx.lineWidth = 1;
  ctx.stroke();

  for (const p of [[153, 362], [188, 360], [159, 370], [197, 367]]) {
    ellipse(p[0], p[1], 2.1, 1.5, 0, "#596565");
    ellipse(p[0] - 0.4, p[1] - 0.5, 0.8, 0.6, 0, "#d9ddd7");
  }

  // Mast and rear elevation bracket.
  g = ctx.createLinearGradient(166, 0, 184, 0);
  g.addColorStop(0, "#667577");
  g.addColorStop(0.42, "#e0e3df");
  g.addColorStop(0.7, "#aab3b2");
  g.addColorStop(1, "#59696c");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(167, 360);
  ctx.lineTo(169, 278);
  ctx.lineTo(181, 278);
  ctx.lineTo(183, 360);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle = "#59676a";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(175, 321);
  ctx.lineTo(205, 278);
  ctx.stroke();
  ctx.strokeStyle = "#b9c1bf";
  ctx.lineWidth = 6;
  ctx.beginPath();
  ctx.moveTo(174, 319);
  ctx.lineTo(203, 277);
  ctx.stroke();

  ctx.strokeStyle = "#687679";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(175, 300);
  ctx.lineTo(139, 279);
  ctx.stroke();

  // Rear shell and rim.
  ctx.save();
  ctx.shadowColor = "rgba(25,36,39,.28)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 6;
  ellipse(172, 229, 87, 75, -0.12, "#707e82");
  ctx.restore();

  g = ctx.createLinearGradient(105, 165, 236, 296);
  g.addColorStop(0, "#f3f4ef");
  g.addColorStop(0.38, "#d9deda");
  g.addColorStop(0.75, "#a8b4b5");
  g.addColorStop(1, "#7c8b8e");
  ellipse(170, 225, 86, 74, -0.12, g, "#728184", 1.2);

  // Concave face: visible from the south, elevated rather than zenith-facing.
  g = ctx.createRadialGradient(139, 185, 5, 174, 232, 92);
  g.addColorStop(0, "#fbfcf8");
  g.addColorStop(0.34, "#e9ece7");
  g.addColorStop(0.7, "#cbd3d1");
  g.addColorStop(1, "#9daeb1");
  ellipse(168, 222, 80.5, 68.5, -0.12, g);

  ctx.save();
  ctx.beginPath();
  ctx.ellipse(168, 222, 80, 68, -0.12, 0, TAU);
  ctx.clip();

  g = ctx.createLinearGradient(110, 170, 220, 280);
  g.addColorStop(0, "rgba(255,255,255,.34)");
  g.addColorStop(0.45, "rgba(255,255,255,0)");
  g.addColorStop(1, "rgba(52,76,82,.14)");
  ctx.fillStyle = g;
  ctx.fillRect(80, 145, 180, 160);

  ctx.strokeStyle = "rgba(89,108,111,.09)";
  ctx.lineWidth = 1;
  for (let r = 22; r <= 66; r += 15) {
    ctx.beginPath();
    ctx.ellipse(168, 222, r * 1.17, r, -0.12, 0, TAU);
    ctx.stroke();
  }
  ctx.restore();

  ellipse(168, 222, 81.5, 69.5, -0.12, null, "rgba(255,255,255,.72)", 1.6);
  ctx.beginPath();
  ctx.ellipse(170, 225, 84.5, 72.5, -0.12, 0.12, Math.PI * 1.06);
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 2;
  ctx.stroke();

  // Tiny rim fasteners.
  for (let i = 0; i < 10; i++) {
    const a = i * TAU / 10 - 0.12;
    const x = 170 + Math.cos(a) * 83;
    const y = 225 + Math.sin(a) * 71;
    ellipse(x, y, 1.15, 1.15, 0, "#718083");
    ellipse(x - 0.3, y - 0.35, 0.4, 0.4, 0, "#edf0e9");
  }

  // Feed-arm shadow across the concave surface.
  ctx.save();
  ctx.filter = "blur(2px)";
  ctx.strokeStyle = "rgba(48,64,67,.22)";
  ctx.lineWidth = 12;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(141, 287);
  ctx.quadraticCurveTo(158, 291, 186, 250);
  ctx.stroke();
  ctx.restore();

  // Feed arm and LNB.
  ctx.strokeStyle = "#657579";
  ctx.lineWidth = 11;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(137, 288);
  ctx.quadraticCurveTo(155, 299, 184, 253);
  ctx.stroke();

  ctx.strokeStyle = "#d8deda";
  ctx.lineWidth = 7;
  ctx.beginPath();
  ctx.moveTo(137, 286);
  ctx.quadraticCurveTo(155, 295, 183, 251);
  ctx.stroke();

  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(136, 283);
  ctx.quadraticCurveTo(153, 291, 180, 249);
  ctx.stroke();

  ctx.save();
  ctx.translate(186, 244);
  ctx.rotate(-0.19);
  ctx.shadowColor = "rgba(33,45,47,.25)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 2;
  g = ctx.createLinearGradient(-10, 0, 11, 0);
  g.addColorStop(0, "#7a898b");
  g.addColorStop(0.45, "#eef0e9");
  g.addColorStop(1, "#899799");
  roundedRect(-10, -14, 20, 29, 6);
  ctx.fillStyle = g;
  ctx.fill();
  ctx.shadowColor = "transparent";
  roundedRect(-8, -18, 16, 8, 3);
  ctx.fillStyle = "#46595f";
  ctx.fill();
  ctx.fillStyle = "#a9b6b5";
  ctx.fillRect(-7, 11, 14, 4);
  ctx.restore();

  // Pivot hardware below the dish.
  ellipse(175, 299, 12, 10, 0, "#69787a");
  ellipse(173, 297, 8, 7, 0, "#c4ccc8");
  ellipse(173, 297, 3, 3, 0, "#657376");

  // Aim arrow on the roof: straight toward the south point of the rose.
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  ctx.shadowColor = "rgba(255,255,255,.65)";
  ctx.shadowBlur = 1;
  ctx.strokeStyle = "rgba(248,246,232,.9)";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(249, 347);
  ctx.lineTo(249, 417);
  ctx.stroke();
  ctx.shadowColor = "transparent";

  ctx.strokeStyle = "#c65338";
  ctx.lineWidth = 4.5;
  ctx.beginPath();
  ctx.moveTo(249, 347);
  ctx.lineTo(249, 417);
  ctx.stroke();

  ctx.fillStyle = "#c65338";
  ctx.beginPath();
  ctx.moveTo(249, 431);
  ctx.lineTo(239, 413);
  ctx.lineTo(245, 415);
  ctx.lineTo(245, 405);
  ctx.lineTo(253, 405);
  ctx.lineTo(253, 415);
  ctx.lineTo(259, 413);
  ctx.closePath();
  ctx.fill();
  ellipse(249, 346, 4, 4, 0, "#c65338", "#f5e6d7", 1.5);
  ctx.restore();

  // Compass rose plaque.
  const cx = 400, cy = 400;
  ctx.save();
  ctx.shadowColor = "rgba(37,45,43,.28)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetY = 4;
  ellipse(cx, cy, 65, 65, 0, "rgba(244,243,231,.97)");
  ctx.restore();

  g = ctx.createRadialGradient(cx - 20, cy - 24, 4, cx, cy, 67);
  g.addColorStop(0, "#fffef4");
  g.addColorStop(0.72, "#eeede1");
  g.addColorStop(1, "#cfd2c8");
  ellipse(cx, cy, 64, 64, 0, g, "#7c8986", 1.4);
  ellipse(cx, cy, 58, 58, 0, null, "rgba(80,98,98,.35)", 1);

  // Degree ticks.
  for (let i = 0; i < 72; i++) {
    const a = -Math.PI / 2 + i * TAU / 72;
    const major = i % 9 === 0;
    const medium = i % 3 === 0;
    const r1 = 55;
    const r2 = major ? 47 : medium ? 50 : 52;
    ctx.strokeStyle = major ? "#40575c" : "rgba(60,80,82,.48)";
    ctx.lineWidth = major ? 1.6 : 0.8;
    ctx.beginPath();
    ctx.moveTo(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1);
    ctx.lineTo(cx + Math.cos(a) * r2, cy + Math.sin(a) * r2);
    ctx.stroke();
  }

  // Eight-point rose, split into lit and shaded facets.
  for (let k = 0; k < 8; k++) {
    const a = -Math.PI / 2 + k * Math.PI / 4;
    const r = k % 2 === 0 ? 43 : 33;
    const side = k % 2 === 0 ? 10 : 8;
    const tip = [cx + Math.cos(a) * r, cy + Math.sin(a) * r];
    const left = [cx + Math.cos(a - Math.PI / 7) * side, cy + Math.sin(a - Math.PI / 7) * side];
    const right = [cx + Math.cos(a + Math.PI / 7) * side, cy + Math.sin(a + Math.PI / 7) * side];

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(...left);
    ctx.lineTo(...tip);
    ctx.closePath();
    ctx.fillStyle = k === 0 ? "#b64b3b" : k % 2 === 0 ? "#29454f" : "#8a6c48";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(...right);
    ctx.lineTo(...tip);
    ctx.closePath();
    ctx.fillStyle = k === 0 ? "#e3a080" : k % 2 === 0 ? "#799097" : "#c4ad82";
    ctx.fill();
  }

  ellipse(cx, cy, 5.2, 5.2, 0, "#f5f1dc", "#52666a", 1);
  ellipse(cx, cy, 1.7, 1.7, 0, "#9c784c");

  // Required compass labels; no separate written aim direction.
  const labels = [
    ["N", 0, -79, 13, 700],
    ["NE", 56, -56, 10.5, 650],
    ["E", 79, 0, 13, 700],
    ["SE", 56, 56, 10.5, 650],
    ["S", 0, 79, 13, 700],
    ["SW", -56, 56, 10.5, 650],
    ["W", -79, 0, 13, 700],
    ["NW", -56, -56, 10.5, 650]
  ];
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  for (const [text, dx, dy, size, weight] of labels) {
    ctx.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(248,247,236,.95)";
    ctx.strokeText(text, cx + dx, cy + dy);
    ctx.fillStyle = text === "N" ? "#a94235" : "#263f47";
    ctx.fillText(text, cx + dx, cy + dy);
  }

  // Gentle photographic vignette.
  g = ctx.createRadialGradient(256, 245, 180, 256, 256, 390);
  g.addColorStop(0, "rgba(20,32,36,0)");
  g.addColorStop(1, "rgba(20,32,36,.12)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
}