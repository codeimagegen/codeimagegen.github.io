async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#294b28;";
  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);

  const TAU = Math.PI * 2;
  const rand = (a, b) => a + Math.random() * (b - a);

  function ellipse(ctx, x, y, rx, ry, fill, rot = 0, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, TAU);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  function blurBlob(ctx, x, y, rx, ry, color, blur, rot = 0) {
    ctx.save();
    ctx.filter = `blur(${blur}px)`;
    ellipse(ctx, x, y, rx, ry, color, rot);
    ctx.restore();
  }

  // Deep, softly defocused foliage background
  const bg = document.createElement("canvas");
  bg.width = bg.height = 512;
  const b = bg.getContext("2d");
  const base = b.createLinearGradient(0, 0, 512, 512);
  base.addColorStop(0, "#193f2e");
  base.addColorStop(.42, "#52733a");
  base.addColorStop(1, "#1b412c");
  b.fillStyle = base;
  b.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 42; i++) {
    const x = rand(-40, 550), y = rand(-30, 535);
    const rx = rand(26, 80), ry = rand(16, 64);
    const colors = ["#7c9d46", "#315b35", "#a5ad4d", "#204b32", "#d0b348", "#477d3b"];
    blurBlob(b, x, y, rx, ry, colors[i % colors.length], rand(7, 18), rand(-1, 1));
  }
  for (let i = 0; i < 24; i++) {
    const x = rand(0, 512), y = rand(20, 500);
    ellipse(b, x, y, rand(4, 15), rand(11, 34), "rgba(164,188,76,.32)", rand(-1, 1));
  }
  b.filter = "blur(5px)";
  c.drawImage(bg, 0, 0);

  // Soft distant flowers
  for (const f of [
    [67, 107, 23, "#e6c84f"], [441, 94, 25, "#f2d24d"],
    [398, 350, 32, "#dec65a"], [38, 406, 28, "#e1bf47"],
    [454, 466, 31, "#f1d15e"]
  ]) {
    for (let j = 0; j < 7; j++) {
      const a = j * TAU / 7;
      ellipse(c, f[0] + Math.cos(a) * f[2] * .62, f[1] + Math.sin(a) * f[2] * .62,
        f[2] * .5, f[2] * .22, "rgba(255,222,87,.48)", a);
    }
    ellipse(c, f[0], f[1], 8, 8, "rgba(151,104,23,.65)");
  }

  // Stem and leaves
  c.save();
  c.lineCap = "round";
  c.beginPath();
  c.moveTo(164, 512);
  c.bezierCurveTo(173, 459, 181, 418, 180, 369);
  c.strokeStyle = "#4b742d";
  c.lineWidth = 9;
  c.stroke();
  c.beginPath();
  c.moveTo(177, 445);
  c.bezierCurveTo(135, 432, 104, 438, 75, 464);
  c.bezierCurveTo(113, 471, 148, 463, 177, 445);
  c.fillStyle = "#477532";
  c.fill();
  c.beginPath();
  c.moveTo(175, 423);
  c.bezierCurveTo(216, 397, 250, 402, 275, 423);
  c.bezierCurveTo(231, 437, 198, 436, 175, 423);
  c.fillStyle = "#356c32";
  c.fill();
  c.restore();

  // Main yellow flower behind butterfly
  const fx = 174, fy = 365;
  const petalGrad = c.createRadialGradient(fx, fy, 8, fx, fy, 122);
  petalGrad.addColorStop(0, "#fff3a0");
  petalGrad.addColorStop(.55, "#f7d735");
  petalGrad.addColorStop(1, "#d79512");

  for (let i = 0; i < 18; i++) {
    const a = i * TAU / 18 + .08;
    const x = fx + Math.cos(a) * 77;
    const y = fy + Math.sin(a) * 57;
    c.save();
    c.translate(x, y);
    c.rotate(a + Math.PI / 2);
    c.beginPath();
    c.moveTo(0, -75);
    c.bezierCurveTo(25, -63, 30, -23, 0, 5);
    c.bezierCurveTo(-29, -22, -25, -62, 0, -75);
    c.fillStyle = petalGrad;
    c.shadowColor = "rgba(107,67,0,.27)";
    c.shadowBlur = 7;
    c.fill();
    c.restore();
  }
  for (let i = 0; i < 12; i++) {
    const a = i * TAU / 12;
    ellipse(c, fx + Math.cos(a) * 28, fy + Math.sin(a) * 22, 33, 14,
      "rgba(255,224,48,.88)", a);
  }
  const center = c.createRadialGradient(fx - 7, fy - 8, 2, fx, fy, 38);
  center.addColorStop(0, "#ffe87b");
  center.addColorStop(.5, "#c78a13");
  center.addColorStop(1, "#79510b");
  ellipse(c, fx, fy, 35, 29, center);
  for (let i = 0; i < 100; i++) {
    const a = rand(0, TAU), r = Math.sqrt(Math.random()) * 29;
    ellipse(c, fx + Math.cos(a) * r, fy + Math.sin(a) * r * .78, rand(1, 2.8), rand(1, 2.8), "#855b11", 0, .7);
  }

  // Butterfly wings
  function wingPath(side, lower = false) {
    const s = side;
    c.beginPath();
    if (!lower) {
      c.moveTo(282, 269);
      c.bezierCurveTo(258 + s * 2, 245, 224 + s * 5, 210, 202 + s * 2, 165);
      c.bezierCurveTo(188 + s * 2, 136, 210 + s * 2, 93, 244 + s * 2, 78);
      c.bezierCurveTo(269 + s * 2, 67, 286, 87, 292, 116);
      c.bezierCurveTo(299, 149, 294, 210, 282, 269);
    } else {
      c.moveTo(282, 264);
      c.bezierCurveTo(250 + s * 2, 263, 217 + s * 3, 276, 205 + s * 2, 307);
      c.bezierCurveTo(194 + s * 2, 337, 204 + s * 3, 365, 232 + s * 2, 380);
      c.bezierCurveTo(251 + s * 2, 391, 273, 373, 286, 345);
      c.bezierCurveTo(298, 319, 294, 284, 282, 264);
    }
    c.closePath();
  }

  function drawWing(side, lower) {
    c.save();
    c.scale(side, 1);
    const grad = c.createLinearGradient(210, 90, 292, 350);
    grad.addColorStop(0, "#101c23");
    grad.addColorStop(.38, "#18252c");
    grad.addColorStop(.72, "#0b1117");
    grad.addColorStop(1, "#273038");
    wingPath(side, lower);
    c.shadowColor = "rgba(0,0,0,.45)";
    c.shadowBlur = 8;
    c.fillStyle = grad;
    c.fill();
    c.shadowBlur = 0;

    // blue iridescent panels
    c.beginPath();
    if (!lower) {
      c.moveTo(269, 238); c.bezierCurveTo(250, 214, 232, 179, 226, 143);
      c.bezierCurveTo(241, 151, 258, 167, 276, 190);
      c.bezierCurveTo(283, 209, 282, 228, 269, 238);
    } else {
      c.moveTo(270, 279); c.bezierCurveTo(246, 286, 222, 306, 215, 335);
      c.bezierCurveTo(230, 351, 248, 354, 267, 341);
      c.bezierCurveTo(280, 320, 281, 298, 270, 279);
    }
    c.fillStyle = lower ? "#17627c" : "#155c72";
    c.globalAlpha = .86;
    c.fill();

    // white cream markings
    c.globalAlpha = 1;
    if (!lower) {
      for (const p of [[238,112,9,4,-.8],[220,132,10,4,-.5],[211,155,10,4,-.4],[215,182,8,3,-.2]]) {
        ellipse(c, p[0], p[1], p[2], p[3], "#e8e9d6", p[4], .96);
      }
      ellipse(c, 249, 91, 5, 3, "#f1f0dd", -.7);
    } else {
      for (const p of [[231,302,9,5,-.2],[220,321,8,4,.1],[232,343,7,4,.4]]) {
        ellipse(c, p[0], p[1], p[2], p[3], "#f0edd4", p[4]);
      }
      ellipse(c, 246, 363, 6, 3, "#efead5", .5);
    }

    // fine wing veins
    c.strokeStyle = "rgba(105,127,132,.42)";
    c.lineWidth = 1;
    const endY = lower ? 365 : 102;
    for (let i = 0; i < 7; i++) {
      c.beginPath();
      c.moveTo(282, 266);
      c.quadraticCurveTo(253 - i * 5, lower ? 294 + i * 5 : 191 - i * 9, 207 + i * 3, endY + i * 18);
      c.stroke();
    }
    c.restore();
  }

  drawWing(-1, false);
  drawWing(1, false);
  drawWing(-1, true);
  drawWing(1, true);

  // wing edge spots mirrored
  for (const side of [-1, 1]) {
    for (const p of [[244,87,3],[226,99,2.7],[211,119,2.5],[202,141,2.4],[199,166,2.1]]) {
      ellipse(c, 512 ? 512 : 0, 0, 1, 1, "transparent"); // preserve deterministic canvas state
      ellipse(c, 282 + side * (282 - p[0]), p[1], p[2], p[2] * .8, "#eae9d2", 0, .9);
    }
    for (const p of [[238,367,3],[220,351,2.5],[210,331,2.2]]) {
      ellipse(c, 282 + side * (282 - p[0]), p[1], p[2], p[2] * .8, "#eadfbb", 0, .9);
    }
  }

  // Butterfly body
  const body = c.createLinearGradient(275, 220, 291, 338);
  body.addColorStop(0, "#dccf9a");
  body.addColorStop(.2, "#17191b");
  body.addColorStop(.62, "#090c0f");
  body.addColorStop(1, "#4c3521");
  c.beginPath();
  c.ellipse(284, 279, 9, 61, 0, 0, TAU);
  c.fillStyle = body;
  c.fill();
  for (let y = 235; y < 330; y += 11) {
    c.beginPath();
    c.moveTo(276, y);
    c.quadraticCurveTo(284, y + 4, 292, y);
    c.strokeStyle = "rgba(196,177,112,.46)";
    c.lineWidth = 1.5;
    c.stroke();
  }
  ellipse(c, 284, 220, 12, 13, "#131719");
  ellipse(c, 280, 216, 3, 3, "#d6c980", 0, .8);
  ellipse(c, 288, 216, 3, 3, "#d6c980", 0, .8);

  // antennae and legs
  c.save();
  c.strokeStyle = "#171a19";
  c.lineWidth = 1.6;
  c.lineCap = "round";
  for (const s of [-1, 1]) {
    c.beginPath();
    c.moveTo(280 + s * 5, 215);
    c.bezierCurveTo(270 + s * 18, 198, 263 + s * 27, 186, 255 + s * 31, 184);
    c.stroke();
    ellipse(c, 255 + s * 31, 184, 2, 2, "#111617");
    for (const y of [252, 272, 293]) {
      c.beginPath();
      c.moveTo(280 + s * 3, y);
      c.quadraticCurveTo(265 + s * 9, y + 12, 250 + s * 13, y + 13);
      c.stroke();
    }
  }
  c.restore();

  // tiny highlights and foreground haze
  const sheen = c.createLinearGradient(0, 0, 512, 512);
  sheen.addColorStop(0, "rgba(255,255,220,.07)");
  sheen.addColorStop(.5, "rgba(255,255,255,0)");
  sheen.addColorStop(1, "rgba(0,0,0,.16)");
  c.fillStyle = sheen;
  c.fillRect(0, 0, 512, 512);
}