async function render(stage) {
  stage.innerHTML = "";
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#b9dcf0"
  });

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const path = (d) => {
    const p = new Path2D();
    for (const c of d) {
      if (c[0] === "M") p.moveTo(c[1], c[2]);
      else if (c[0] === "L") p.lineTo(c[1], c[2]);
      else if (c[0] === "C") p.bezierCurveTo(...c.slice(1));
      else if (c[0] === "Q") p.quadraticCurveTo(...c.slice(1));
      else if (c[0] === "Z") p.closePath();
    }
    return p;
  };

  const ellipse = (x, y, rx, ry, fill, stroke, sw = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = sw, ctx.stroke();
  };

  const line = (x1, y1, x2, y2, color, width, cap = "round") => {
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = cap;
    ctx.stroke();
  };

  const cloud = (x, y, s) => {
    ctx.save();
    ctx.globalAlpha = 0.82;
    ctx.fillStyle = "#fff";
    ellipse(x, y, 27 * s, 11 * s, "#fff");
    ellipse(x + 20 * s, y - 7 * s, 18 * s, 14 * s, "#fff");
    ellipse(x + 40 * s, y, 26 * s, 12 * s, "#fff");
    ellipse(x + 14 * s, y + 5 * s, 29 * s, 10 * s, "#fff");
    ctx.restore();
  };

  // Sky
  let g = ctx.createLinearGradient(0, 0, 0, 320);
  g.addColorStop(0, "#75bce2");
  g.addColorStop(0.58, "#cce7ec");
  g.addColorStop(1, "#eef0cf");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 340);

  // Sun glow
  let sun = ctx.createRadialGradient(435, 64, 2, 435, 64, 65);
  sun.addColorStop(0, "rgba(255,251,205,.98)");
  sun.addColorStop(.25, "rgba(255,237,154,.5)");
  sun.addColorStop(1, "rgba(255,229,120,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(365, 0, 147, 135);
  ellipse(435, 64, 18, 18, "#ffe990");

  cloud(48, 75, 0.75);
  cloud(245, 48, 0.55);
  cloud(350, 111, 0.45);

  // Far hills
  ctx.fillStyle = "#7da57a";
  ctx.beginPath();
  ctx.moveTo(0, 226);
  ctx.bezierCurveTo(80, 165, 134, 220, 205, 180);
  ctx.bezierCurveTo(278, 141, 338, 216, 410, 174);
  ctx.bezierCurveTo(454, 151, 484, 171, 512, 160);
  ctx.lineTo(512, 342);
  ctx.lineTo(0, 342);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#638f68";
  ctx.globalAlpha = .5;
  ctx.beginPath();
  ctx.moveTo(0, 256);
  ctx.bezierCurveTo(88, 194, 150, 250, 233, 207);
  ctx.bezierCurveTo(324, 161, 398, 244, 512, 195);
  ctx.lineTo(512, 340);
  ctx.lineTo(0, 340);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Meadow
  g = ctx.createLinearGradient(0, 238, 0, 512);
  g.addColorStop(0, "#79a947");
  g.addColorStop(.45, "#547f31");
  g.addColorStop(1, "#2e5529");
  ctx.fillStyle = g;
  ctx.fillRect(0, 238, 512, 274);

  // Distant tree and fence
  ellipse(35, 201, 43, 45, "#345f37");
  ellipse(72, 209, 37, 40, "#3c6c3e");
  line(42, 215, 42, 293, "#594027", 9);
  line(59, 221, 70, 292, "#63472b", 7);

  for (let y = 272; y <= 298; y += 17) {
    line(0, y, 512, y - 5, "rgba(112,78,42,.78)", 3);
  }
  [18, 117, 220, 323, 430, 500].forEach((x, i) => {
    line(x, 251 + (i % 2) * 5, x - 2, 312, "#76512d", 5);
    ellipse(x, 250, 3.5, 2, "#4d3720");
  });

  // Grass texture
  const rand = (() => {
    let s = 987654;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();
  for (let i = 0; i < 330; i++) {
    const x = rand() * 512;
    const y = 235 + rand() * 250;
    const len = 3 + rand() * 10 * ((y - 220) / 280);
    ctx.strokeStyle = rand() > .55 ? "rgba(31,83,31,.55)" : "rgba(145,177,68,.48)";
    ctx.lineWidth = .7 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - .5) * 5, y - len / 2, x + (rand() - .5) * 4, y - len);
    ctx.stroke();
  }

  // Small flowers
  for (let i = 0; i < 34; i++) {
    const x = 8 + rand() * 496, y = 296 + rand() * 135;
    ellipse(x, y, 1.4, 1.4, rand() > .5 ? "#f4df65" : "#f4f2e5");
  }

  function drawCow(x, y, s, flip, spots) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);

    // Ground shadow
    ctx.save();
    ctx.scale(flip ? -1 : 1, 1);
    ellipse(0, 83, 68, 10, "rgba(16,42,18,.32)");
    ctx.restore();

    // Legs behind
    const leg = (lx, ly, h) => {
      const lg = ctx.createLinearGradient(lx - 7, ly, lx + 8, ly);
      lg.addColorStop(0, "#c9c0a5");
      lg.addColorStop(.5, "#fffdf0");
      lg.addColorStop(1, "#aaa38f");
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.moveTo(lx - 7, ly);
      ctx.lineTo(lx + 8, ly);
      ctx.lineTo(lx + 6, ly + h - 9);
      ctx.quadraticCurveTo(lx + 10, ly + h, lx + 4, ly + h + 3);
      ctx.lineTo(lx - 6, ly + h + 3);
      ctx.quadraticCurveTo(lx - 10, ly + h, lx - 7, ly + h - 9);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = "#6e6759";
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = "#292823";
      ctx.fillRect(lx - 7, ly + h - 1, 17, 7);
    };
    leg(-39, 44, 38);
    leg(-8, 48, 39);
    leg(29, 45, 39);
    leg(49, 39, 38);

    // Tail
    ctx.strokeStyle = "#3e372f";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(-56, 4);
    ctx.quadraticCurveTo(-77, 18, -70, 45);
    ctx.stroke();
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(-70, 39);
    ctx.lineTo(-74, 51);
    ctx.stroke();

    // Body
    const bg = ctx.createRadialGradient(-10, -10, 5, 0, 8, 72);
    bg.addColorStop(0, "#fffef4");
    bg.addColorStop(.72, "#e7e2d2");
    bg.addColorStop(1, "#b9b3a4");
    ctx.fillStyle = bg;
    ctx.strokeStyle = "#5f5a4e";
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.ellipse(0, 8, 65, 43, -.02, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Brown patches
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(0, 8, 64, 42, 0, 0, Math.PI * 2);
    ctx.clip();
    spots.forEach(sp => {
      ctx.fillStyle = "#4b3a2c";
      ctx.beginPath();
      ctx.ellipse(sp[0], sp[1], sp[2], sp[3], sp[4], 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();

    // Udder
    ctx.fillStyle = "#c98982";
    ctx.beginPath();
    ctx.ellipse(16, 44, 18, 11, 0, 0, Math.PI);
    ctx.fill();
    [-3, 7, 18, 28].forEach(px => {
      ctx.fillStyle = "#7f4b45";
      ctx.fillRect(px, 48, 3, 8);
    });

    // Neck and head
    const head = path([
      ["M", 43, -21], ["C", 57, -34, 76, -29, 82, -13],
      ["C", 89, 4, 83, 24, 67, 30], ["C", 53, 35, 39, 21, 38, 5],
      ["C", 37, -4, 37, -15, 43, -21], ["Z"]
    ]);
    ctx.fillStyle = "#f0ece0";
    ctx.fill(head);
    ctx.strokeStyle = "#5f5a4e";
    ctx.stroke(head);

    // Muzzle
    const mug = ctx.createLinearGradient(58, 10, 83, 25);
    mug.addColorStop(0, "#dba9a0");
    mug.addColorStop(1, "#9d716c");
    ctx.fillStyle = mug;
    ctx.beginPath();
    ctx.ellipse(71, 20, 15, 10, .1, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = "#69514d";
    ctx.stroke();
    ellipse(66, 20, 1.5, 1.7, "#3c302d");
    ellipse(77, 20, 1.5, 1.7, "#3c302d");

    // Ears and horns
    ctx.fillStyle = "#d7b5ad";
    ctx.beginPath(); ctx.ellipse(42, -19, 13, 6, -.45, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(76, -21, 13, 6, .45, 0, Math.PI * 2); ctx.fill();
    line(49, -28, 47, -38, "#d4c4a0", 4);
    line(68, -29, 72, -39, "#d4c4a0", 4);

    // Eyes
    ellipse(55, -8, 3.1, 3.5, "#171713");
    ellipse(72, -7, 3.1, 3.5, "#171713");
    ellipse(56, -9, .8, .9, "#fff");
    ellipse(73, -8, .8, .9, "#fff");
    line(50, -15, 58, -17, "#4d4034", 1.4);
    line(68, -17, 76, -14, "#4d4034", 1.4);

    // Highlights
    ctx.strokeStyle = "rgba(255,255,255,.65)";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(-14, -3, 42, 3.55, 4.85);
    ctx.stroke();

    ctx.restore();
  }

  // Four cows, staggered in depth
  drawCow(86, 275, .58, false, [[-20, 4, 20, 17, .1], [25, 22, 20, 14, -.5], [5, -25, 15, 11, .2]]);
  drawCow(246, 264, .66, true, [[-31, 12, 19, 16, -.3], [4, -23, 22, 14, .4], [43, 8, 18, 20, .5]]);
  drawCow(391, 281, .59, false, [[-27, -11, 18, 15, .4], [16, 22, 20, 15, -.3], [44, 7, 16, 17, -.1]]);
  drawCow(174, 302, .72, true, [[-34, 18, 22, 18, .1], [1, -22, 18, 15, -.3], [34, 20, 19, 14, .2]]);

  function drawMonkey(x, y, s, flip, pose = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(flip ? -s : s, s);

    ellipse(0, 37, 28, 7, "rgba(13,30,13,.38)");

    // Curling tail
    ctx.strokeStyle = "#513421";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(-10, 20);
    ctx.bezierCurveTo(-35, 25, -36, 46, -21, 47);
    ctx.bezierCurveTo(-9, 48, -13, 34, -23, 38);
    ctx.stroke();
    ctx.strokeStyle = "#795039";
    ctx.lineWidth = 2;
    ctx.stroke();

    // Body
    const fur = ctx.createLinearGradient(-20, -18, 20, 43);
    fur.addColorStop(0, "#795039");
    fur.addColorStop(.55, "#4d3021");
    fur.addColorStop(1, "#2f2018");
    ctx.fillStyle = fur;
    ctx.beginPath();
    ctx.ellipse(0, 13, 17, 27, 0, 0, Math.PI * 2);
    ctx.fill();

    // Arms
    line(-13, 0, -25 - pose * 4, 17, "#4c3021", 8);
    line(-25 - pose * 4, 17, -22 - pose * 4, 30, "#63402c", 5);
    line(13, 0, 25 + pose * 4, 17, "#4c3021", 8);
    line(25 + pose * 4, 17, 22 + pose * 4, 30, "#63402c", 5);

    // Legs
    line(-7, 32, -17, 48, "#39251b", 9);
    line(7, 32, 17, 48, "#39251b", 9);
    ellipse(-19, 50, 8, 4, "#6b4531");
    ellipse(19, 50, 8, 4, "#6b4531");

    // Ears
    ellipse(-17, -20, 8, 10, "#4a2c20", "#2e1c15");
    ellipse(17, -20, 8, 10, "#4a2c20", "#2e1c15");
    ellipse(-17, -20, 4, 6, "#b58367");
    ellipse(17, -20, 4, 6, "#b58367");

    // Head
    ctx.fillStyle = "#573725";
    ctx.beginPath();
    ctx.ellipse(0, -20, 18, 20, 0, 0, Math.PI * 2);
    ctx.fill();

    // Face
    ctx.fillStyle = "#b58265";
    ctx.beginPath();
    ctx.ellipse(0, -16, 12, 14, 0, 0, Math.PI * 2);
    ctx.fill();

    ellipse(-5, -21, 3.3, 3.8, "#1b1512");
    ellipse(5, -21, 3.3, 3.8, "#1b1512");
    ellipse(-4.3, -22, .8, .8, "#fff");
    ellipse(5.7, -22, .8, .8, "#fff");
    ellipse(0, -13, 3, 2.4, "#3a241c");
    ctx.strokeStyle = "#3b241b";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, -10, 6, .25, Math.PI - .25);
    ctx.stroke();

    // Fur tufts
    ctx.strokeStyle = "#8b6044";
    ctx.lineWidth = 1;
    for (let i = 0; i < 7; i++) {
      const a = i / 7 * Math.PI * 2;
      line(Math.cos(a) * 13, -20 + Math.sin(a) * 15,
           Math.cos(a) * 16, -20 + Math.sin(a) * 18, "#8b6044", 1);
    }
    ctx.restore();
  }

  // Five monkeys
  drawMonkey(28, 366, .66, false, 1);
  drawMonkey(122, 363, .58, true, -1);
  drawMonkey(252, 369, .72, false, 0);
  drawMonkey(389, 360, .62, true, 1);
  drawMonkey(484, 366, .58, false, -1);

  // Croissant shadows
  [[265, 420], [389, 426], [130, 443]].forEach(([x, y]) =>
    ellipse(x, y, 57, 11, "rgba(10,27,11,.36)")
  );

  function drawCroissant(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(s, s);

    // Outer croissant silhouette, crescent
    const p = path([
      ["M", -55, 7],
      ["C", -52, -12, -37, -26, -20, -29],
      ["C", -10, -31, -4, -23, 0, -14],
      ["C", 7, -26, 19, -32, 31, -26],
      ["C", 48, -18, 56, -1, 54, 14],
      ["C", 39, 5, 26, 4, 13, 8],
      ["C", 6, 10, 2, 18, 0, 25],
      ["C", -4, 16, -12, 10, -21, 9],
      ["C", -36, 8, -46, 13, -55, 7], ["Z"]
    ]);

    const dg = ctx.createLinearGradient(0, -32, 0, 28);
    dg.addColorStop(0, "#8c3c13");
    dg.addColorStop(.16, "#d8852c");
    dg.addColorStop(.48, "#f3b95d");
    dg.addColorStop(.78, "#d16e22");
    dg.addColorStop(1, "#78310f");
    ctx.fillStyle = dg;
    ctx.fill(p);
    ctx.strokeStyle = "#793210";
    ctx.lineWidth = 1.5;
    ctx.stroke(p);

    // Segmented rolls
    const rolls = [
      [-42, -3, 12, 24, -.55],
      [-25, -11, 13, 27, -.35],
      [-8, -10, 13, 28, -.12],
      [10, -9, 14, 28, .12],
      [29, -7, 13, 25, .35],
      [44, 0, 11, 21, .55]
    ];
    rolls.forEach((r, i) => {
      const rg = ctx.createLinearGradient(r[0], r[1] - 15, r[0], r[1] + 15);
      rg.addColorStop(0, "rgba(255,218,134,.72)");
      rg.addColorStop(.35, "rgba(226,139,55,.1)");
      rg.addColorStop(1, "rgba(101,39,9,.45)");
      ctx.save();
      ctx.translate(r[0], r[1]);
      ctx.rotate(r[4]);
      ctx.fillStyle = rg;
      ctx.beginPath();
      ctx.ellipse(0, 0, r[2], r[3], 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    // Score marks
    ctx.strokeStyle = "rgba(102,42,10,.5)";
    ctx.lineWidth = 1.2;
    [-30, -12, 8, 27].forEach(v => {
      ctx.beginPath();
      ctx.moveTo(v - 4, -19);
      ctx.quadraticCurveTo(v + 2, -14, v + 5, -9);
      ctx.stroke();
    });

    // Crumbs and highlights
    ellipse(-16, -18, 2.2, 1.1, "rgba(255,235,165,.7)");
    ellipse(18, -19, 2.5, 1.2, "rgba(255,228,150,.65)");
    ellipse(35, -5, 1.7, 1, "rgba(255,230,166,.6)");

    ctx.restore();
  }

  // Three croissants in the foreground
  drawCroissant(267, 420, .9, -.08);
  drawCroissant(398, 435, .82, .1);
  drawCroissant(128, 448, .88, -.16);

  // Foreground grass blades over subjects
  for (let i = 0; i < 80; i++) {
    const x = rand() * 512;
    const y = 475 + rand() * 37;
    const h = 8 + rand() * 22;
    ctx.strokeStyle = rand() > .5 ? "#274b26" : "#4f7932";
    ctx.lineWidth = 1 + rand() * 1.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rand() - .5) * 10, y - h * .55, x + (rand() - .5) * 8, y - h);
    ctx.stroke();
  }

  // Soft vignette
  const vignette = ctx.createRadialGradient(256, 245, 180, 256, 256, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(0,0,0,.03)");
  vignette.addColorStop(1, "rgba(10,20,10,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Fine painterly grain
  ctx.save();
  ctx.globalAlpha = .045;
  for (let i = 0; i < 4500; i++) {
    const v = rand() > .5 ? 255 : 0;
    ctx.fillStyle = `rgb(${v},${v},${v})`;
    ctx.fillRect(rand() * 512, rand() * 512, .6, .6);
  }
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}