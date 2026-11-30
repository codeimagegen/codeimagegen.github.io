async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#dcecf5";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  const path = (commands, fill, stroke, width = 1) => {
    ctx.beginPath();
    for (const c of commands) {
      if (c[0] === "M") ctx.moveTo(c[1], c[2]);
      else if (c[0] === "L") ctx.lineTo(c[1], c[2]);
      else if (c[0] === "C") ctx.bezierCurveTo(...c.slice(1));
      else if (c[0] === "Q") ctx.quadraticCurveTo(...c.slice(1));
      else if (c[0] === "Z") ctx.closePath();
    }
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

  const ellipse = (x, y, rx, ry, fill, rot = 0, stroke = null, sw = 1) => {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
    ctx.restore();
  };

  const line = (x1, y1, x2, y2, stroke, width = 1, alpha = 1) => {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = stroke;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  };

  // Winter sky
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#9ebfd0");
  sky.addColorStop(0.42, "#c8dce4");
  sky.addColorStop(1, "#f5fbfd");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 512);

  // Pale aurora-like atmospheric haze
  ctx.save();
  ctx.globalAlpha = 0.16;
  ctx.filter = "blur(18px)";
  const haze = ctx.createLinearGradient(20, 80, 470, 260);
  haze.addColorStop(0, "#e7f8f0");
  haze.addColorStop(0.5, "#c1ead8");
  haze.addColorStop(1, "#e7f2fb");
  ctx.fillStyle = haze;
  ctx.beginPath();
  ctx.moveTo(-30, 255);
  ctx.bezierCurveTo(80, 175, 120, 130, 230, 115);
  ctx.bezierCurveTo(330, 100, 405, 155, 550, 210);
  ctx.lineTo(550, 300);
  ctx.bezierCurveTo(330, 215, 150, 290, -30, 320);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Distant snowy ridges
  path([
    ["M", 0, 280], ["C", 70, 242, 100, 253, 153, 278],
    ["C", 205, 300, 240, 246, 310, 257],
    ["C", 380, 267, 412, 220, 512, 238],
    ["L", 512, 390], ["L", 0, 390], ["Z"]
  ], "#b9d1dc");

  path([
    ["M", 0, 313], ["C", 85, 283, 134, 304, 200, 322],
    ["C", 285, 343, 347, 283, 430, 302],
    ["C", 462, 310, 486, 295, 512, 292],
    ["L", 512, 410], ["L", 0, 410], ["Z"]
  ], "#eaf5f8");

  // Snow ground
  const ground = ctx.createLinearGradient(0, 325, 0, 512);
  ground.addColorStop(0, "#eef8fa");
  ground.addColorStop(0.48, "#dcecf2");
  ground.addColorStop(1, "#b9d3df");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 330, 512, 182);

  // Ground shadows
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.filter = "blur(13px)";
  ellipse(270, 420, 166, 31, "#668a9b");
  ellipse(118, 379, 93, 23, "#779aab");
  ctx.restore();

  // Sparse snow grass
  for (let i = 0; i < 35; i++) {
    const x = (i * 83) % 530 - 8;
    const y = 385 + ((i * 37) % 90);
    line(x, y, x - 2 - (i % 3), y - 10 - (i % 5), "#b5d2dc", 1, 0.55);
    line(x, y, x + 3, y - 7, "#c5dce3", 1, 0.5);
  }

  // Distant fox
  path([
    ["M", 82, 373], ["C", 91, 340, 120, 330, 151, 340],
    ["C", 163, 345, 174, 341, 183, 334],
    ["L", 187, 347], ["C", 177, 360, 162, 368, 147, 370],
    ["C", 129, 384, 102, 386, 82, 373], ["Z"]
  ], "#d9e4e7");
  path([
    ["M", 149, 340], ["L", 156, 319], ["L", 167, 334],
    ["C", 175, 334, 183, 337, 187, 347],
    ["C", 173, 357, 160, 354, 149, 340], ["Z"]
  ], "#dbe6e9");
  ellipse(164, 345, 3, 2, "#596d77");
  line(103, 370, 99, 392, "#c4d4da", 5);
  line(140, 368, 139, 390, "#c4d4da", 5);
  ellipse(99, 393, 11, 3, "#a7c0c9");
  ellipse(139, 391, 11, 3, "#a7c0c9");

  // Main fox tail, large and curled
  path([
    ["M", 176, 374], ["C", 145, 365, 125, 343, 130, 319],
    ["C", 135, 293, 162, 285, 183, 300],
    ["C", 195, 309, 186, 324, 173, 325],
    ["C", 159, 326, 154, 337, 163, 347],
    ["C", 180, 367, 213, 367, 235, 354],
    ["L", 267, 384], ["C", 242, 411, 194, 408, 176, 374], ["Z"]
  ], "#eef3f3", "#c9dadd", 1.5);
  path([
    ["M", 143, 317], ["C", 152, 300, 176, 296, 190, 308],
    ["C", 180, 305, 168, 312, 166, 323],
    ["C", 161, 337, 178, 350, 191, 355],
    ["C", 153, 358, 132, 336, 143, 317], ["Z"]
  ], "#d1dfe3");
  line(145, 321, 161, 351, "#b5cbd4", 2, 0.7);
  line(156, 308, 179, 345, "#bdced5", 1.5, 0.55);

  // Main fox body
  path([
    ["M", 205, 331], ["C", 219, 294, 260, 277, 302, 288],
    ["C", 331, 296, 353, 319, 360, 351],
    ["C", 364, 375, 347, 393, 319, 399],
    ["C", 277, 409, 231, 399, 211, 378],
    ["C", 197, 363, 196, 345, 205, 331], ["Z"]
  ], "#e9f0f0", "#b8cbd2", 1.5);

  // Body shaded haunch
  const bodyShade = ctx.createRadialGradient(294, 340, 18, 294, 350, 96);
  bodyShade.addColorStop(0, "rgba(255,255,255,.58)");
  bodyShade.addColorStop(0.62, "rgba(207,225,229,.25)");
  bodyShade.addColorStop(1, "rgba(157,188,199,.45)");
  ctx.fillStyle = bodyShade;
  ctx.beginPath();
  ctx.ellipse(286, 347, 83, 57, -0.1, 0, Math.PI * 2);
  ctx.fill();

  // Neck ruff
  path([
    ["M", 226, 326], ["C", 218, 300, 230, 271, 255, 258],
    ["C", 272, 249, 297, 257, 307, 273],
    ["C", 318, 291, 307, 315, 286, 328],
    ["C", 271, 338, 243, 337, 226, 326], ["Z"]
  ], "#f4f7f5", "#c5d7dc", 1.3);

  // Fox head
  path([
    ["M", 233, 280], ["C", 229, 260, 235, 235, 248, 218],
    ["L", 254, 181], ["L", 273, 202],
    ["C", 286, 194, 304, 196, 317, 204],
    ["L", 337, 181], ["L", 337, 223],
    ["C", 350, 237, 354, 258, 346, 276],
    ["C", 333, 302, 299, 314, 267, 307],
    ["C", 251, 303, 239, 293, 233, 280], ["Z"]
  ], "#edf3f3", "#b9ced5", 1.5);

  // Ear interiors
  path([["M", 251, 211], ["L", 255, 188], ["L", 269, 207], ["Z"]], "#c5d1d4");
  path([["M", 323, 207], ["L", 335, 187], ["L", 334, 218], ["Z"]], "#c1ced2");
  path([["M", 255, 207], ["L", 257, 194], ["L", 265, 207], ["Z"]], "#8299a1");
  path([["M", 328, 208], ["L", 334, 194], ["L", 333, 215], ["Z"]], "#8299a1");

  // Face mask
  path([
    ["M", 255, 247], ["C", 270, 237, 287, 239, 300, 247],
    ["C", 311, 253, 326, 255, 338, 249],
    ["C", 341, 265, 333, 281, 316, 288],
    ["C", 294, 298, 263, 286, 255, 247], ["Z"]
  ], "#dbe7e9");
  path([
    ["M", 267, 263], ["C", 279, 273, 298, 276, 313, 264],
    ["C", 307, 286, 292, 291, 276, 283], ["Z"]
  ], "#f7faf8");

  // Eye patches
  ellipse(271, 246, 12, 8, "#b9c8cc", -0.12);
  ellipse(316, 245, 12, 8, "#b9c8cc", 0.12);
  ellipse(274, 247, 4.3, 4.5, "#202d31");
  ellipse(313, 246, 4.3, 4.5, "#202d31");
  ellipse(275.3, 245.6, 1.4, 1.4, "#ffffff");
  ellipse(314.3, 244.6, 1.4, 1.4, "#ffffff");

  // Muzzle and nose
  ellipse(294, 267, 25, 17, "#f7faf9");
  ellipse(294, 258, 8, 6, "#303d42");
  ellipse(291.5, 256.5, 2, 1.2, "#8ea1a7");
  path([
    ["M", 294, 263], ["C", 293, 271, 288, 274, 282, 275],
    ["M", 294, 263], ["C", 296, 271, 302, 274, 307, 273]
  ], null, "#60747a", 1.2);

  // Whiskers
  line(282, 268, 246, 262, "#7b939b", 0.8, 0.7);
  line(282, 272, 243, 277, "#7b939b", 0.8, 0.6);
  line(306, 268, 342, 261, "#7b939b", 0.8, 0.7);
  line(306, 272, 345, 278, "#7b939b", 0.8, 0.6);

  // Chest fur highlights
  path([
    ["M", 272, 303], ["C", 282, 312, 293, 318, 299, 331],
    ["C", 303, 342, 297, 355, 307, 375],
    ["C", 293, 383, 274, 374, 269, 355],
    ["C", 263, 334, 258, 320, 272, 303], ["Z"]
  ], "#fafcfb");
  for (let i = 0; i < 17; i++) {
    const x = 270 + (i * 19) % 32;
    const y = 317 + (i * 29) % 53;
    line(x, y, x - 2, y + 10, "#d8e5e8", 1, 0.55);
  }

  // Front legs
  path([
    ["M", 251, 361], ["C", 250, 382, 251, 403, 247, 425],
    ["C", 246, 434, 253, 438, 265, 434],
    ["L", 271, 372], ["Z"]
  ], "#eef4f3", "#bccdd3", 1.2);
  path([
    ["M", 299, 368], ["C", 301, 389, 303, 409, 300, 428],
    ["C", 299, 437, 309, 440, 320, 433],
    ["L", 317, 365], ["Z"]
  ], "#e5eeee", "#b8cbd2", 1.2);
  ellipse(253, 434, 14, 5, "#9fb8c1", -0.12);
  ellipse(309, 434, 14, 5, "#9fb8c1", 0.1);

  // Fur contour strokes
  for (let i = 0; i < 28; i++) {
    const x = 222 + (i * 17) % 125;
    const y = 307 + (i * 23) % 75;
    line(x, y, x + 7, y + 8, "#c3d6dc", 1, 0.38);
  }

  // Foreground snow flecks
  ctx.save();
  for (let i = 0; i < 70; i++) {
    const x = (i * 97 + 17) % 540 - 14;
    const y = (i * 61 + 29) % 500;
    const r = 0.5 + (i % 3) * 0.35;
    ctx.fillStyle = `rgba(255,255,255,${0.22 + (i % 5) * 0.08})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Soft vignette
  const vignette = ctx.createRadialGradient(256, 260, 170, 256, 260, 350);
  vignette.addColorStop(0, "rgba(255,255,255,0)");
  vignette.addColorStop(1, "rgba(71,103,119,.16)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}