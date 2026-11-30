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

  const ellipse = (x, y, rx, ry, fill, stroke, width = 1, rotation = 0) => {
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

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 360);
  sky.addColorStop(0, "#172f50");
  sky.addColorStop(0.36, "#466f91");
  sky.addColorStop(0.72, "#a8c8d8");
  sky.addColorStop(1, "#eaf5f8");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Aurora glow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.globalAlpha = 0.23;
  const aurora = ctx.createLinearGradient(0, 0, 0, 260);
  aurora.addColorStop(0, "#80f2dc");
  aurora.addColorStop(0.45, "#64d3bb");
  aurora.addColorStop(1, "transparent");
  path([
    ["M", -30, 180], ["C", 70, 128, 105, 194, 178, 132],
    ["C", 252, 69, 302, 180, 386, 112],
    ["C", 446, 63, 487, 107, 548, 57],
    ["L", 548, 240], ["L", -30, 240], ["Z"]
  ], aurora);
  ctx.restore();

  // Stars
  let seed = 9;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 130; i++) {
    const x = rand() * W;
    const y = 18 + rand() * 205;
    const r = rand() * 1.15 + 0.15;
    ctx.globalAlpha = 0.25 + rand() * 0.65;
    ellipse(x, y, r, r, "#f8ffff");
  }
  ctx.globalAlpha = 1;

  // Distant snowy mountains
  path([
    ["M", 0, 276], ["L", 72, 207], ["L", 125, 261], ["L", 193, 174],
    ["L", 252, 255], ["L", 337, 161], ["L", 424, 259], ["L", 512, 193],
    ["L", 512, 335], ["L", 0, 335], ["Z"]
  ], "#89aabe");
  path([
    ["M", 72, 207], ["L", 86, 226], ["L", 108, 244], ["L", 125, 261],
    ["L", 103, 251], ["L", 83, 262], ["L", 57, 251], ["Z"]
  ], "#e8f3f5");
  path([
    ["M", 193, 174], ["L", 215, 224], ["L", 239, 242], ["L", 252, 255],
    ["L", 224, 243], ["L", 205, 249], ["L", 175, 226], ["Z"]
  ], "#eff7f8");
  path([
    ["M", 337, 161], ["L", 363, 212], ["L", 390, 244], ["L", 424, 259],
    ["L", 390, 242], ["L", 367, 247], ["L", 335, 220], ["L", 309, 233], ["Z"]
  ], "#edf6f7");

  // Snow ground
  const ground = ctx.createLinearGradient(0, 270, 0, 512);
  ground.addColorStop(0, "#eaf6f8");
  ground.addColorStop(0.55, "#d6eaf1");
  ground.addColorStop(1, "#a9c9d8");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 274, W, 238);

  // Soft wind contours
  ctx.save();
  ctx.globalAlpha = 0.25;
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 18; i++) {
    const y = 305 + i * 11 + rand() * 8;
    ctx.beginPath();
    ctx.moveTo(-20, y);
    ctx.bezierCurveTo(100, y - 12, 240, y + 13, 540, y - 4);
    ctx.stroke();
  }
  ctx.restore();

  // Fox ground shadow
  ctx.save();
  ctx.filter = "blur(8px)";
  ellipse(276, 447, 143, 25, "rgba(53,91,111,.25)");
  ctx.restore();

  // Tail behind body
  const tail = [
    ["M", 249, 388], ["C", 208, 370, 169, 376, 143, 406],
    ["C", 122, 429, 144, 455, 178, 452],
    ["C", 205, 450, 219, 426, 242, 414],
    ["C", 258, 405, 269, 398, 279, 398], ["Z"]
  ];
  const tailGrad = ctx.createLinearGradient(150, 380, 258, 440);
  tailGrad.addColorStop(0, "#ffffff");
  tailGrad.addColorStop(0.55, "#edf6f7");
  tailGrad.addColorStop(1, "#b9d0d9");
  path(tail, tailGrad, "#a7c4cf", 1.5);
  path([
    ["M", 145, 406], ["C", 131, 421, 139, 441, 161, 447],
    ["C", 177, 452, 189, 442, 194, 430],
    ["C", 177, 438, 160, 432, 145, 406], ["Z"]
  ], "#c4dce4");

  // Rear leg
  path([
    ["M", 300, 376], ["C", 322, 383, 338, 405, 337, 434],
    ["L", 335, 469], ["C", 331, 479, 305, 479, 300, 468],
    ["L", 301, 413], ["Z"]
  ], "#d7e8ed", "#9ebbc5", 1.2);
  ellipse(319, 470, 22, 8, "#edf7f8", "#9ebbc5", 1);

  // Body
  const bodyGrad = ctx.createRadialGradient(264, 345, 18, 263, 390, 130);
  bodyGrad.addColorStop(0, "#ffffff");
  bodyGrad.addColorStop(0.45, "#edf7f8");
  bodyGrad.addColorStop(0.82, "#c9dee5");
  bodyGrad.addColorStop(1, "#9fbdca");
  path([
    ["M", 192, 316], ["C", 205, 280, 247, 267, 291, 279],
    ["C", 327, 289, 349, 326, 347, 375],
    ["C", 345, 411, 327, 437, 295, 443],
    ["C", 257, 450, 211, 434, 193, 404],
    ["C", 178, 378, 178, 341, 192, 316], ["Z"]
  ], bodyGrad, "#a8c3ce", 1.5);

  // Chest bib
  path([
    ["M", 252, 284], ["C", 232, 311, 231, 347, 244, 382],
    ["C", 252, 403, 267, 424, 290, 436],
    ["C", 273, 415, 267, 387, 275, 354],
    ["C", 282, 324, 276, 299, 252, 284], ["Z"]
  ], "#faffff");

  // Front legs
  path([
    ["M", 250, 368], ["C", 265, 365, 278, 371, 282, 386],
    ["L", 280, 463], ["C", 274, 478, 246, 478, 241, 465],
    ["L", 242, 393], ["Z"]
  ], "#eef8f9", "#a6c1ca", 1.2);
  path([
    ["M", 282, 371], ["C", 299, 367, 315, 377, 316, 393],
    ["L", 315, 462], ["C", 307, 477, 285, 476, 279, 465],
    ["L", 278, 395], ["Z"]
  ], "#dcecf0", "#9dbcc5", 1.2);
  ellipse(261, 466, 23, 8, "#edf7f8", "#9ebbc5", 1);
  ellipse(298, 466, 23, 8, "#edf7f8", "#9ebbc5", 1);

  // Neck ruff
  path([
    ["M", 217, 268], ["C", 230, 248, 270, 243, 299, 257],
    ["C", 290, 278, 277, 293, 264, 307],
    ["L", 246, 291], ["L", 232, 306], ["L", 220, 288],
    ["L", 207, 294], ["Z"]
  ], "#f9ffff", "#b6d0d8", 1);

  // Head
  const headGrad = ctx.createRadialGradient(238, 218, 12, 248, 238, 105);
  headGrad.addColorStop(0, "#ffffff");
  headGrad.addColorStop(0.62, "#edf7f8");
  headGrad.addColorStop(1, "#b5cdd6");
  path([
    ["M", 202, 204], ["C", 208, 169, 236, 151, 271, 159],
    ["C", 306, 166, 327, 190, 323, 222],
    ["C", 320, 249, 298, 274, 267, 282],
    ["C", 235, 290, 207, 269, 196, 241],
    ["C", 191, 228, 194, 215, 202, 204], ["Z"]
  ], headGrad, "#9ebcc6", 1.4);

  // Ears
  path([
    ["M", 207, 194], ["C", 194, 172, 188, 140, 195, 116],
    ["C", 205, 116, 225, 132, 239, 161], ["Z"]
  ], "#edf7f8", "#9ebcc6", 1.3);
  path([
    ["M", 201, 164], ["C", 198, 150, 198, 135, 200, 128],
    ["C", 208, 135, 220, 146, 228, 161], ["Z"]
  ], "#9e7180");
  path([
    ["M", 267, 163], ["C", 279, 132, 303, 113, 324, 112],
    ["C", 330, 135, 317, 166, 299, 187], ["Z"]
  ], "#e9f5f7", "#9ebcc6", 1.3);
  path([
    ["M", 283, 157], ["C", 294, 140, 308, 127, 319, 122],
    ["C", 319, 137, 311, 153, 300, 169], ["Z"]
  ], "#a16d7c");

  // Face mask and cheeks
  path([
    ["M", 215, 211], ["C", 228, 194, 254, 190, 279, 201],
    ["C", 269, 219, 266, 238, 275, 264],
    ["C", 255, 277, 229, 270, 215, 251],
    ["C", 207, 239, 207, 224, 215, 211], ["Z"]
  ], "#f8ffff");
  path([
    ["M", 217, 224], ["C", 225, 210, 239, 206, 248, 216],
    ["C", 241, 224, 233, 232, 218, 237], ["Z"]
  ], "#334653");
  path([
    ["M", 270, 211], ["C", 282, 201, 301, 207, 309, 220],
    ["C", 296, 229, 282, 233, 270, 229], ["Z"]
  ], "#344754");

  // Eyes
  ellipse(233, 219, 5.2, 6.5, "#172b38");
  ellipse(294, 216, 5.2, 6.5, "#172b38");
  ellipse(234.5, 217.2, 1.45, 1.8, "#ffffff");
  ellipse(295.5, 214.2, 1.45, 1.8, "#ffffff");
  ctx.strokeStyle = "#233944";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(224, 208); ctx.quadraticCurveTo(233, 202, 242, 208);
  ctx.moveTo(285, 204); ctx.quadraticCurveTo(295, 199, 304, 206);
  ctx.stroke();

  // Muzzle
  path([
    ["M", 225, 239], ["C", 236, 230, 255, 230, 267, 241],
    ["C", 260, 257, 241, 264, 224, 251], ["Z"]
  ], "#ffffff");
  ellipse(247, 242, 10, 7.5, "#202c35");
  ellipse(244.5, 239.5, 2.2, 1.4, "#f5fbfb");
  ctx.strokeStyle = "#526873";
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(247, 248); ctx.quadraticCurveTo(247, 255, 240, 257);
  ctx.moveTo(247, 248); ctx.quadraticCurveTo(249, 255, 256, 256);
  ctx.stroke();

  // Whiskers
  ctx.strokeStyle = "rgba(70,100,112,.68)";
  ctx.lineWidth = 0.75;
  for (let i = 0; i < 4; i++) {
    ctx.beginPath();
    ctx.moveTo(232, 244 + i * 3);
    ctx.quadraticCurveTo(205, 243 + i * 4, 181, 239 + i * 9);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(262, 244 + i * 2);
    ctx.quadraticCurveTo(290, 240 + i * 4, 322, 244 + i * 8);
    ctx.stroke();
  }

  // Fur texture across body
  ctx.save();
  ctx.globalAlpha = 0.28;
  ctx.strokeStyle = "#9ebcc7";
  ctx.lineWidth = 0.7;
  for (let i = 0; i < 170; i++) {
    const x = 183 + rand() * 157;
    const y = 282 + rand() * 145;
    const inBody = ((x - 264) / 91) ** 2 + ((y - 360) / 91) ** 2 < 1;
    if (!inBody) continue;
    const len = 3 + rand() * 8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 2 + rand() * 4, y + len);
    ctx.stroke();
  }
  ctx.restore();

  // Snow flecks in foreground
  ctx.save();
  ctx.globalAlpha = 0.72;
  for (let i = 0; i < 60; i++) {
    const x = rand() * W;
    const y = 285 + rand() * 220;
    const r = 0.35 + rand() * 1.5;
    ellipse(x, y, r, r * 0.55, "#ffffff");
  }
  ctx.restore();

  // Foreground drift
  path([
    ["M", 0, 473], ["C", 70, 450, 129, 477, 193, 466],
    ["C", 279, 450, 360, 482, 512, 455],
    ["L", 512, 512], ["L", 0, 512], ["Z"]
  ], "rgba(245,252,253,.62)");
}