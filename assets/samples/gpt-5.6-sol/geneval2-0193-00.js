async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.max(2, window.devicePixelRatio || 1);
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.background = "#d9cfc0";

  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  canvas.setAttribute("aria-label", "A pig standing to the left of five flamingos in a shallow wetland");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 194237;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const ellipse = (x, y, rx, ry, fill, stroke, sw = 1, rot = 0) => {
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
      ctx.lineWidth = sw;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
    ctx.restore();
  };

  const path = (commands, fill, stroke, sw = 1) => {
    ctx.beginPath();
    commands.forEach(c => {
      if (c[0] === "M") ctx.moveTo(c[1], c[2]);
      else if (c[0] === "L") ctx.lineTo(c[1], c[2]);
      else if (c[0] === "C") ctx.bezierCurveTo(c[1], c[2], c[3], c[4], c[5], c[6]);
      else if (c[0] === "Q") ctx.quadraticCurveTo(c[1], c[2], c[3], c[4]);
      else if (c[0] === "Z") ctx.closePath();
    });
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = sw;
      ctx.stroke();
    }
  };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 328);
  sky.addColorStop(0, "#9fb9c4");
  sky.addColorStop(.45, "#d6c9b6");
  sky.addColorStop(.75, "#efd5b1");
  sky.addColorStop(1, "#d3b790");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 330);

  // Soft clouds and haze
  ctx.save();
  ctx.globalAlpha = .22;
  ctx.filter = "blur(8px)";
  for (let i = 0; i < 18; i++) {
    const x = rnd() * W, y = 38 + rnd() * 185;
    ellipse(x, y, 35 + rnd() * 70, 7 + rnd() * 15, i % 2 ? "#fff8e9" : "#6f929d");
  }
  ctx.restore();

  const haze = ctx.createLinearGradient(0, 215, 0, 333);
  haze.addColorStop(0, "rgba(255,230,194,0)");
  haze.addColorStop(1, "rgba(255,225,181,.7)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 205, W, 135);

  // Distant reed beds
  ctx.fillStyle = "#7c8265";
  ctx.beginPath();
  ctx.moveTo(0, 288);
  for (let x = 0; x <= W; x += 5) {
    ctx.lineTo(x, 281 + rnd() * 18);
  }
  ctx.lineTo(W, 333);
  ctx.lineTo(0, 333);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = .45;
  for (let i = 0; i < 170; i++) {
    const x = rnd() * W;
    const h = 8 + rnd() * 38;
    ctx.strokeStyle = rnd() > .5 ? "#656d50" : "#a18c64";
    ctx.lineWidth = .45 + rnd();
    ctx.beginPath();
    ctx.moveTo(x, 319);
    ctx.quadraticCurveTo(x + rnd() * 5 - 2.5, 319 - h * .55, x + rnd() * 8 - 4, 319 - h);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Water and muddy foreground
  const water = ctx.createLinearGradient(0, 310, 0, H);
  water.addColorStop(0, "#8e9c91");
  water.addColorStop(.28, "#879995");
  water.addColorStop(.58, "#7e8c80");
  water.addColorStop(1, "#5e695b");
  ctx.fillStyle = water;
  ctx.fillRect(0, 310, W, H - 310);

  // Reflected light bands
  ctx.save();
  ctx.globalAlpha = .22;
  for (let i = 0; i < 95; i++) {
    const y = 318 + rnd() * 190;
    const x = rnd() * W;
    const len = 8 + rnd() * 55;
    ctx.strokeStyle = rnd() > .4 ? "#d8cfb4" : "#425e62";
    ctx.lineWidth = .5 + rnd() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(Math.min(W, x + len), y + rnd() * 1.4 - .7);
    ctx.stroke();
  }
  ctx.restore();

  // Mud bank on left
  const mud = ctx.createRadialGradient(92, 415, 8, 92, 415, 190);
  mud.addColorStop(0, "#756b55");
  mud.addColorStop(.55, "#82755b");
  mud.addColorStop(1, "rgba(105,105,77,0)");
  ctx.fillStyle = mud;
  ctx.beginPath();
  ctx.ellipse(88, 431, 164, 80, -.07, 0, Math.PI * 2);
  ctx.fill();

  // Reeds at edges
  const drawReed = (x, y, h, bend, color) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = 1 + rnd() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + bend * .35, y - h * .6, x + bend, y - h);
    ctx.stroke();
    if (rnd() > .6) {
      ellipse(x + bend, y - h, 2.1, 6.8, "#796a43", null, 0, -.15);
    }
  };
  for (let i = 0; i < 34; i++) {
    drawReed(rnd() * 73, 510, 30 + rnd() * 112, rnd() * 18 - 7, rnd() > .5 ? "#485742" : "#6d6949");
  }
  for (let i = 0; i < 16; i++) {
    drawReed(470 + rnd() * 42, 512, 25 + rnd() * 90, rnd() * 12 - 5, "#4d5d47");
  }

  const flamingos = [
    { x: 239, y: 353, s: .76, headX: 220, headY: 190, bodyRot: -.05, neck: "s", face: -1, tone: "#e78980", back: true },
    { x: 298, y: 367, s: .91, headX: 279, headY: 145, bodyRot: .03, neck: "curve", face: -1, tone: "#ef8e88" },
    { x: 355, y: 353, s: .83, headX: 377, headY: 177, bodyRot: -.07, neck: "s2", face: 1, tone: "#e77d78" },
    { x: 412, y: 369, s: .97, headX: 398, headY: 116, bodyRot: .02, neck: "curve", face: -1, tone: "#f08d8d" },
    { x: 468, y: 355, s: .79, headX: 478, headY: 188, bodyRot: -.03, neck: "s2", face: 1, tone: "#e98a84" }
  ];

  function legGeometry(f) {
    const s = f.s;
    const bx = f.x, by = f.y;
    const startY = by + 11 * s;
    const footY = 452 + (f.x % 3) * 5;
    const spread = 9 * s;

    ctx.save();
    ctx.strokeStyle = "#8f5558";
    ctx.lineWidth = 2.1 * s;
    ctx.shadowColor = "rgba(52,34,35,.25)";
    ctx.shadowBlur = 1;

    [[-spread, -5], [spread, 5]].forEach((v, n) => {
      const sx = bx + v[0], kneeY = startY + (footY - startY) * .47;
      const kneeX = sx + (n ? -3 : 4) * s;
      const ankleX = sx + v[1] * s;
      ctx.beginPath();
      ctx.moveTo(sx, startY);
      ctx.lineTo(kneeX, kneeY);
      ctx.lineTo(ankleX, footY);
      ctx.stroke();

      ctx.lineWidth = 1.25 * s;
      ctx.beginPath();
      ctx.moveTo(ankleX, footY);
      ctx.lineTo(ankleX + (n ? 11 : -10) * s, footY + 2);
      ctx.moveTo(ankleX, footY);
      ctx.lineTo(ankleX + (n ? -4 : 5) * s, footY + 3);
      ctx.stroke();
      ctx.lineWidth = 2.1 * s;
    });
    ctx.restore();

    ctx.save();
    ctx.globalAlpha = .25;
    ctx.strokeStyle = "#d1b8a1";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(bx, footY + 3, 25 * s, 4, 0, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  flamingos.forEach(legGeometry);

  function drawFlamingo(f) {
    const s = f.s;
    const bx = f.x, by = f.y;
    const hx = f.headX, hy = f.headY;

    // Neck, dark edge and lit center
    let neckPath = new Path2D();
    neckPath.moveTo(bx - 18 * s, by - 10 * s);
    if (f.neck === "curve") {
      neckPath.bezierCurveTo(bx - 32 * s, by - 70 * s, hx + 48 * s, hy + 74 * s, hx + 5 * s, hy + 8 * s);
    } else if (f.neck === "s2") {
      neckPath.bezierCurveTo(bx + 42 * s, by - 70 * s, hx - 32 * s, hy + 65 * s, hx, hy + 8 * s);
    } else {
      neckPath.bezierCurveTo(bx - 42 * s, by - 62 * s, hx + 45 * s, hy + 55 * s, hx + 2 * s, hy + 7 * s);
    }

    ctx.save();
    ctx.strokeStyle = "#b95f63";
    ctx.lineWidth = 15 * s;
    ctx.stroke(neckPath);
    ctx.strokeStyle = f.tone;
    ctx.lineWidth = 11.8 * s;
    ctx.stroke(neckPath);
    ctx.strokeStyle = "rgba(255,199,183,.5)";
    ctx.lineWidth = 3 * s;
    ctx.translate(-2 * s, -1);
    ctx.stroke(neckPath);
    ctx.restore();

    // Body
    ctx.save();
    ctx.translate(bx, by);
    ctx.rotate(f.bodyRot);
    const bodyGrad = ctx.createRadialGradient(-16 * s, -16 * s, 2, 0, 0, 48 * s);
    bodyGrad.addColorStop(0, "#ffc1ad");
    bodyGrad.addColorStop(.45, f.tone);
    bodyGrad.addColorStop(1, "#bf5e68");
    ellipse(0, 0, 43 * s, 27 * s, bodyGrad, "#ad5d66", 1.2 * s);

    // Back and wing feathers
    path([
      ["M", -22 * s, -9 * s],
      ["C", -4 * s, -27 * s, 30 * s, -18 * s, 35 * s, 0],
      ["C", 24 * s, 12 * s, 2 * s, 17 * s, -18 * s, 8 * s],
      ["Z"]
    ], "#d76070");

    for (let i = 0; i < 8; i++) {
      const yy = -8 * s + i * 3.2 * s;
      ctx.strokeStyle = i % 2 ? "#f49a91" : "#b94f62";
      ctx.lineWidth = 1.2 * s;
      ctx.beginPath();
      ctx.moveTo((-15 + i * 1.8) * s, yy);
      ctx.quadraticCurveTo(9 * s, yy + 8 * s, 30 * s, (yy + 1) * s);
      ctx.stroke();
    }
    path([
      ["M", 29 * s, -4 * s],
      ["C", 45 * s, -2 * s, 52 * s, 2 * s, 61 * s, 8 * s],
      ["C", 48 * s, 6 * s, 39 * s, 10 * s, 28 * s, 10 * s],
      ["Z"]
    ], "#9f4d5a");
    ctx.restore();

    // Head
    ellipse(hx, hy, 11.5 * s, 10 * s, "#efa099", "#a85d61", 1 * s, -.08 * f.face);
    ellipse(hx - 2.7 * f.face * s, hy - 2.8 * s, 5 * s, 4.6 * s, "rgba(255,188,172,.55)");

    // Eye
    ellipse(hx + 4.2 * f.face * s, hy - 2.3 * s, 1.55 * s, 1.55 * s, "#221d1b");
    ellipse(hx + 4.55 * f.face * s, hy - 2.7 * s, .45 * s, .45 * s, "#f7ead5");

    // Beak: pale base and hooked black tip
    const dir = f.face;
    ctx.save();
    ctx.translate(hx + 7 * dir * s, hy + 2 * s);
    ctx.scale(dir, 1);
    path([
      ["M", 0, -4 * s],
      ["C", 9 * s, -3 * s, 16 * s, 1 * s, 21 * s, 7 * s],
      ["C", 16 * s, 7 * s, 10 * s, 5 * s, 0, 4 * s],
      ["Z"]
    ], "#e5d5c0", "#85575a", .8 * s);
    path([
      ["M", 13 * s, 1 * s],
      ["C", 20 * s, 3 * s, 24 * s, 7 * s, 20 * s, 12 * s],
      ["C", 18 * s, 10 * s, 17 * s, 8 * s, 14 * s, 6 * s],
      ["Z"]
    ], "#252326");
    ctx.restore();

    // Fine plumage marks
    ctx.save();
    ctx.globalAlpha = .25;
    ctx.strokeStyle = "#fff4e7";
    ctx.lineWidth = .7;
    for (let i = 0; i < 18; i++) {
      const a = rnd() * Math.PI * 2;
      const rr = rnd() * 25 * s;
      const x = bx + Math.cos(a) * rr * 1.45;
      const y = by + Math.sin(a) * rr * .7;
      ctx.beginPath();
      ctx.moveTo(x - 3 * s, y);
      ctx.quadraticCurveTo(x, y - 2 * s, x + 4 * s, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  // Rear bird first, then remaining birds
  flamingos.forEach(drawFlamingo);

  // Pig shadow
  ctx.save();
  ctx.globalAlpha = .35;
  ctx.filter = "blur(5px)";
  ellipse(108, 438, 80, 13, "#30382f");
  ctx.restore();

  // Pig legs, behind torso
  const pigLeg = (x, y, lean) => {
    const g = ctx.createLinearGradient(x, y, x, y + 62);
    g.addColorStop(0, "#bd7965");
    g.addColorStop(1, "#765044");
    path([
      ["M", x - 9, y],
      ["C", x - 8 + lean, y + 19, x - 7 + lean, y + 39, x - 6 + lean, y + 52],
      ["L", x - 10 + lean, y + 61],
      ["L", x + 3 + lean, y + 61],
      ["C", x + 6 + lean, y + 42, x + 8 + lean, y + 20, x + 9, y],
      ["Z"]
    ], g, "#70483e", 1);
    ctx.strokeStyle = "#453c35";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x - 9 + lean, y + 61);
    ctx.lineTo(x - 1 + lean, y + 61);
    ctx.moveTo(x - 1 + lean, y + 61);
    ctx.lineTo(x + 5 + lean, y + 59);
    ctx.stroke();
  };
  pigLeg(62, 390, -3);
  pigLeg(102, 396, 1);
  pigLeg(132, 390, -1);
  pigLeg(157, 382, 4);

  // Pig body
  const pigBody = ctx.createRadialGradient(87, 343, 10, 102, 370, 91);
  pigBody.addColorStop(0, "#df9a82");
  pigBody.addColorStop(.48, "#c9826d");
  pigBody.addColorStop(1, "#925b51");
  ctx.save();
  ctx.shadowColor = "rgba(52,40,32,.25)";
  ctx.shadowBlur = 4;
  ellipse(98, 365, 75, 48, pigBody, "#744d45", 1.5, .035);
  ctx.restore();

  // Shoulder/head
  const headGrad = ctx.createRadialGradient(151, 343, 5, 157, 367, 48);
  headGrad.addColorStop(0, "#e6a087");
  headGrad.addColorStop(.65, "#bf7767");
  headGrad.addColorStop(1, "#895247");
  ellipse(151, 364, 39, 41, headGrad, "#71473f", 1.4, -.1);

  // Ears
  path([
    ["M", 128, 335], ["C", 117, 318, 121, 309, 140, 327],
    ["C", 139, 335, 136, 339, 128, 335], ["Z"]
  ], "#9d5e54", "#6d443f", 1.2);
  path([
    ["M", 160, 326], ["C", 165, 307, 177, 310, 175, 333],
    ["C", 169, 338, 163, 335, 160, 326], ["Z"]
  ], "#ae6a5c", "#70463f", 1.2);
  path([
    ["M", 164, 326], ["C", 168, 316, 172, 317, 171, 328], ["Z"]
  ], "#71454a");

  // Snout
  const snout = ctx.createRadialGradient(180, 369, 2, 182, 373, 25);
  snout.addColorStop(0, "#eba18b");
  snout.addColorStop(1, "#a66058");
  ellipse(181, 374, 24, 18, snout, "#70463f", 1.3, .04);
  ellipse(174, 373, 3.1, 4, "#5a3d39", null, 0, -.15);
  ellipse(188, 372, 3.1, 4, "#5a3d39", null, 0, .15);
  ellipse(173.4, 371.8, .8, 1, "#dcb1a1");
  ellipse(187.4, 370.9, .8, 1, "#dcb1a1");

  // Pig eye and brow
  ctx.strokeStyle = "#70443e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(153, 350);
  ctx.quadraticCurveTo(160, 346, 166, 349);
  ctx.stroke();
  ellipse(160, 352, 2.4, 2.8, "#211d1b");
  ellipse(160.7, 351.2, .65, .65, "#f6e1ca");

  // Jowl crease
  ctx.strokeStyle = "rgba(99,55,48,.55)";
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.moveTo(152, 369);
  ctx.quadraticCurveTo(149, 385, 159, 392);
  ctx.stroke();

  // Curly tail
  ctx.strokeStyle = "#815047";
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.moveTo(25, 354);
  ctx.bezierCurveTo(8, 347, 8, 329, 22, 332);
  ctx.bezierCurveTo(32, 335, 29, 347, 22, 343);
  ctx.stroke();

  // Pig bristles and mottling
  ctx.save();
  ctx.globalAlpha = .25;
  for (let i = 0; i < 85; i++) {
    const a = rnd() * Math.PI * 2;
    const rr = Math.sqrt(rnd());
    const x = 98 + Math.cos(a) * 70 * rr;
    const y = 365 + Math.sin(a) * 43 * rr;
    ctx.fillStyle = rnd() > .55 ? "#6f493f" : "#f4b29a";
    ctx.fillRect(x, y, .7 + rnd(), .7 + rnd());
  }
  ctx.strokeStyle = "#65463e";
  ctx.lineWidth = .65;
  for (let i = 0; i < 30; i++) {
    const x = 43 + rnd() * 100;
    const y = 326 + rnd() * 13;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - 2 + rnd() * 4, y - 4 - rnd() * 4);
    ctx.stroke();
  }
  ctx.restore();

  // Foreground ripples around feet
  ctx.save();
  ctx.globalAlpha = .35;
  ctx.strokeStyle = "#d4c6aa";
  ctx.lineWidth = 1;
  [61, 103, 132, 160, 239, 298, 355, 412, 468].forEach((x, i) => {
    ctx.beginPath();
    ctx.ellipse(x, 451 + (i % 3) * 3, 12 + (i % 4) * 4, 2.4, 0, 0, Math.PI * 2);
    ctx.stroke();
  });
  ctx.restore();

  // Fine photographic grain and vignette
  ctx.save();
  ctx.globalAlpha = .055;
  for (let i = 0; i < 9000; i++) {
    const v = rnd() > .5 ? 255 : 25;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rnd() * W, rnd() * H, .55, .55);
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 242, 150, 256, 256, 370);
  vignette.addColorStop(.45, "rgba(27,25,20,0)");
  vignette.addColorStop(1, "rgba(27,25,20,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}