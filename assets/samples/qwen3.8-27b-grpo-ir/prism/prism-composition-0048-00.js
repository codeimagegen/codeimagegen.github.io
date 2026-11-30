async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#557249;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);

  const W = 512, H = 512;

  function ellipse(x, y, rx, ry, fill, alpha = 1, rot = 0) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.globalAlpha = alpha;
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  }

  function path(points, fill, stroke, width = 1) {
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }

  function bezier(fill, commands, stroke, width = 1) {
    c.beginPath();
    commands.forEach(v => {
      if (v[0] === "M") c.moveTo(v[1], v[2]);
      else if (v[0] === "L") c.lineTo(v[1], v[2]);
      else if (v[0] === "C") c.bezierCurveTo(...v.slice(1));
      else if (v[0] === "Q") c.quadraticCurveTo(...v.slice(1));
      else if (v[0] === "Z") c.closePath();
    });
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  }

  // Softly blurred garden background
  c.save();
  c.filter = "blur(13px)";
  c.fillStyle = "#687e51";
  c.fillRect(0, 0, W, H);

  const greens = ["#9aaa68", "#3f6b43", "#c0bd67", "#6c8e4d", "#294e3c", "#d3d078"];
  for (let i = 0; i < 72; i++) {
    const x = Math.random() * 580 - 35;
    const y = Math.random() * 460 - 20;
    const r = 10 + Math.random() * 36;
    ellipse(x, y, r * 1.7, r, greens[i % greens.length], 0.22 + Math.random() * 0.35, Math.random() * 6.28);
  }

  // distant flowers
  for (let i = 0; i < 22; i++) {
    const x = 25 + Math.random() * 470;
    const y = 80 + Math.random() * 325;
    const r = 4 + Math.random() * 12;
    const col = i % 3 === 0 ? "#e9d568" : i % 3 === 1 ? "#e7a0a0" : "#d8c6dd";
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 2 / 5;
      ellipse(x + Math.cos(a) * r, y + Math.sin(a) * r, r * .8, r * .45, col, .65, a);
    }
    ellipse(x, y, r * .35, r * .35, "#d8a92e", .9);
  }
  c.restore();

  // subtle photographic vignette
  const vignette = c.createRadialGradient(256, 245, 120, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(10,28,18,.28)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);

  // Flower stem and leaves
  c.save();
  c.lineCap = "round";
  c.strokeStyle = "#356c39";
  c.lineWidth = 7;
  c.beginPath();
  c.moveTo(278, 470);
  c.bezierCurveTo(273, 410, 286, 350, 260, 299);
  c.stroke();
  c.strokeStyle = "#6e9b45";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(278, 469);
  c.bezierCurveTo(273, 408, 286, 351, 260, 300);
  c.stroke();
  c.restore();

  bezier("#527d3e", [
    ["M", 278, 406], ["C", 244, 398, 218, 388, 207, 367],
    ["C", 239, 365, 266, 378, 280, 402], ["Z"]
  ], "#35613a", 1);
  bezier("#6e9b4b", [
    ["M", 275, 430], ["C", 304, 408, 327, 408, 351, 420],
    ["C", 325, 439, 300, 440, 275, 430], ["Z"]
  ], "#3d713d", 1);

  // Flower behind butterfly
  const cx = 258, cy = 286;
  for (let i = 0; i < 18; i++) {
    const a = i * Math.PI * 2 / 18;
    const px = cx + Math.cos(a) * 39;
    const py = cy + Math.sin(a) * 34;
    const grad = c.createRadialGradient(px, py, 2, px, py, 31);
    grad.addColorStop(0, "#fff7a2");
    grad.addColorStop(.38, "#f7df3d");
    grad.addColorStop(1, "#c6950e");
    ellipse(px, py, 25, 13, grad, .95, a);
  }
  for (let i = 0; i < 25; i++) {
    const a = i * Math.PI * 2 / 25 + .1;
    ellipse(cx + Math.cos(a) * 11, cy + Math.sin(a) * 10, 3.4, 3.4, i % 2 ? "#6e4d18" : "#9b6817");
  }
  ellipse(cx, cy, 15, 15, "#714c16");
  ellipse(cx - 3, cy - 4, 7, 6, "#d5aa28", .7);

  // Butterfly cast shadow
  c.save();
  c.filter = "blur(7px)";
  ellipse(250, 263, 104, 15, "rgba(12,23,12,.28)");
  c.restore();

  // Butterfly wing base geometry
  const black = "#090b0b";
  const softBlack = "#171918";

  // Upper left wing
  bezier(black, [
    ["M", 246, 246],
    ["C", 216, 238, 187, 209, 160, 166],
    ["C", 140, 134, 127, 87, 143, 74],
    ["C", 163, 58, 192, 100, 210, 132],
    ["C", 231, 169, 251, 211, 263, 238],
    ["Z"]
  ], null, "#050606", 2);

  // Lower left wing
  bezier(softBlack, [
    ["M", 249, 248],
    ["C", 221, 249, 193, 263, 169, 283],
    ["C", 147, 301, 118, 319, 112, 303],
    ["C", 105, 282, 140, 267, 163, 245],
    ["C", 188, 220, 226, 220, 251, 235],
    ["Z"]
  ], null, "#070909", 2);

  // Upper right wing
  bezier(black, [
    ["M", 260, 246],
    ["C", 286, 220, 304, 182, 324, 142],
    ["C", 341, 107, 364, 70, 384, 82],
    ["C", 405, 95, 389, 140, 373, 173],
    ["C", 354, 211, 327, 244, 292, 257],
    ["Z"]
  ], null, "#050606", 2);

  // Lower right wing
  bezier(softBlack, [
    ["M", 264, 249],
    ["C", 291, 237, 321, 232, 350, 247],
    ["C", 377, 261, 404, 279, 399, 297],
    ["C", 393, 317, 359, 307, 337, 292],
    ["C", 309, 273, 284, 257, 260, 258],
    ["Z"]
  ], null, "#070909", 2);

  // Wing white patches
  bezier("#eee9d6", [
    ["M", 237, 219], ["C", 212, 204, 191, 178, 177, 151],
    ["C", 169, 136, 163, 120, 165, 112],
    ["C", 178, 126, 191, 146, 203, 170],
    ["C", 217, 197, 231, 215, 243, 229], ["Z"]
  ]);
  bezier("#f0ecd9", [
    ["M", 273, 220], ["C", 294, 197, 308, 166, 326, 133],
    ["C", 337, 113, 347, 102, 358, 96],
    ["C", 355, 124, 344, 151, 328, 177],
    ["C", 311, 205, 291, 222, 277, 230], ["Z"]
  ]);

  // Lower white/blue bands
  bezier("#e7e7d7", [
    ["M", 225, 251], ["C", 201, 260, 181, 275, 158, 288],
    ["C", 148, 293, 140, 298, 135, 300],
    ["C", 148, 278, 171, 258, 196, 246],
    ["C", 211, 239, 226, 239, 239, 244], ["Z"]
  ]);
  bezier("#e7e7d7", [
    ["M", 277, 250], ["C", 301, 245, 326, 255, 349, 270],
    ["C", 360, 277, 374, 286, 381, 294],
    ["C", 367, 290, 349, 282, 331, 272],
    ["C", 308, 260, 291, 254, 276, 257], ["Z"]
  ]);

  // Blue iridescent wing areas
  c.save();
  c.globalAlpha = .9;
  bezier("#6c9fa5", [
    ["M", 222, 230], ["C", 208, 218, 193, 198, 181, 179],
    ["C", 171, 163, 165, 148, 162, 137],
    ["C", 178, 151, 195, 168, 208, 187],
    ["C", 220, 204, 228, 218, 235, 227], ["Z"]
  ]);
  bezier("#73aeb0", [
    ["M", 282, 227], ["C", 298, 205, 313, 178, 328, 151],
    ["C", 339, 131, 348, 117, 357, 108],
    ["C", 353, 132, 342, 155, 329, 181],
    ["C", 315, 207, 300, 222, 288, 232], ["Z"]
  ]);
  c.restore();

  // Wing veins and black pattern
  c.save();
  c.strokeStyle = "rgba(4,6,6,.8)";
  c.lineWidth = 2;
  c.lineCap = "round";
  [
    [[251,246],[218,202],[177,113]], [[250,245],[218,224],[163,179]],
    [[252,244],[233,190],[201,104]], [[257,246],[302,196],[359,104]],
    [[260,246],[309,226],[382,166]], [[250,251],[198,278],[137,300]],
    [[264,251],[320,271],[378,294]]
  ].forEach(line => {
    c.beginPath();
    c.moveTo(...line[0]);
    line.slice(1).forEach(p => c.lineTo(...p));
    c.stroke();
  });
  c.restore();

  // Body
  const bodyGrad = c.createLinearGradient(247, 198, 266, 300);
  bodyGrad.addColorStop(0, "#080a09");
  bodyGrad.addColorStop(.5, "#262927");
  bodyGrad.addColorStop(1, "#050606");
  c.save();
  c.beginPath();
  c.moveTo(247, 224);
  c.bezierCurveTo(238, 245, 240, 285, 251, 306);
  c.bezierCurveTo(260, 315, 272, 300, 270, 280);
  c.bezierCurveTo(268, 252, 264, 230, 258, 222);
  c.closePath();
  c.fillStyle = bodyGrad;
  c.fill();
  c.strokeStyle = "#030404";
  c.lineWidth = 2;
  c.stroke();
  c.restore();

  // Body segmentation
  c.save();
  c.strokeStyle = "rgba(205,194,158,.28)";
  c.lineWidth = 1;
  for (let y = 247; y < 294; y += 9) {
    c.beginPath();
    c.moveTo(244, y);
    c.quadraticCurveTo(255, y + 4, 268, y);
    c.stroke();
  }
  c.restore();

  // Head and antennae
  ellipse(253, 220, 11, 10, "#0b0d0c");
  c.save();
  c.strokeStyle = "#090b0a";
  c.lineWidth = 1.7;
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(248, 216);
  c.quadraticCurveTo(225, 195, 213, 180);
  c.moveTo(258, 216);
  c.quadraticCurveTo(278, 191, 287, 178);
  c.stroke();
  ellipse(213, 180, 2, 2, "#090b0a");
  ellipse(287, 178, 2, 2, "#090b0a");
  c.restore();

  // Fine wing edge highlights
  c.save();
  c.globalAlpha = .38;
  c.strokeStyle = "#b8c3ae";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(144, 76);
  c.bezierCurveTo(124, 96, 145, 139, 164, 172);
  c.moveTo(385, 84);
  c.bezierCurveTo(406, 98, 386, 144, 373, 173);
  c.moveTo(113, 303);
  c.bezierCurveTo(143, 319, 182, 295, 210, 271);
  c.moveTo(400, 296);
  c.bezierCurveTo(393, 317, 354, 302, 330, 285);
  c.stroke();
  c.restore();

  // Gentle foreground bokeh specks
  c.save();
  c.filter = "blur(2px)";
  for (let i = 0; i < 12; i++) {
    ellipse(Math.random() * 512, 350 + Math.random() * 160, 2 + Math.random() * 5, 2 + Math.random() * 5, "#d7c66b", .16);
  }
  c.restore();
}