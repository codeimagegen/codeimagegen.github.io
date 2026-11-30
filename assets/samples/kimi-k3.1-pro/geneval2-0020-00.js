async function render(stage) {
  stage.innerHTML = "";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let randomState = 731942;
  function rand() {
    randomState = (randomState * 1664525 + 1013904223) >>> 0;
    return randomState / 4294967296;
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 310);
  sky.addColorStop(0, "#d8e3e9");
  sky.addColorStop(0.48, "#bdccd5");
  sky.addColorStop(1, "#91a6b2");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = "blur(20px)";
  for (let i = 0; i < 18; i++) {
    const x = rand() * 580 - 34;
    const y = rand() * 205 - 30;
    const r = 45 + rand() * 95;
    const cloud = ctx.createRadialGradient(x, y, 0, x, y, r);
    cloud.addColorStop(0, i % 3 ? "rgba(244,249,251,.24)" : "rgba(76,101,116,.12)");
    cloud.addColorStop(1, "rgba(180,200,210,0)");
    ctx.fillStyle = cloud;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  ctx.restore();

  ctx.save();
  ctx.filter = "blur(1.4px)";
  let bx = -8;
  while (bx < 520) {
    const w = 18 + rand() * 39;
    const h = 27 + rand() * 91;
    ctx.fillStyle = `rgba(56,79,92,${0.035 + rand() * 0.055})`;
    ctx.fillRect(bx, 244 - h, w, h);
    if (w > 31) {
      ctx.fillStyle = "rgba(224,235,237,.09)";
      for (let wy = 251 - h; wy < 229; wy += 13) {
        for (let wx = bx + 7; wx < bx + w - 5; wx += 11) {
          if (rand() > 0.58) ctx.fillRect(wx, wy, 2.5, 4);
        }
      }
    }
    bx += w + 3 + rand() * 7;
  }
  ctx.restore();

  const horizonMist = ctx.createLinearGradient(0, 205, 0, 282);
  horizonMist.addColorStop(0, "rgba(211,224,230,0)");
  horizonMist.addColorStop(0.65, "rgba(211,224,230,.48)");
  horizonMist.addColorStop(1, "rgba(183,201,210,0)");
  ctx.fillStyle = horizonMist;
  ctx.fillRect(0, 195, 512, 95);

  const ground = ctx.createLinearGradient(0, 244, 0, 512);
  ground.addColorStop(0, "#8298a3");
  ground.addColorStop(0.38, "#667e8a");
  ground.addColorStop(1, "#344d5b");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 244, 512, 268);

  ctx.save();
  ctx.strokeStyle = "rgba(211,228,234,.075)";
  ctx.lineWidth = 1;
  for (const y of [282, 331, 394, 474]) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(512, y + 2);
    ctx.stroke();
  }
  for (const x of [-160, -20, 102, 410, 552, 690]) {
    ctx.beginPath();
    ctx.moveTo(256, 244);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  for (let i = 0; i < 75; i++) {
    const x = rand() * 512;
    const y = 257 + rand() * 255;
    const w = 3 + rand() * 28;
    ctx.strokeStyle = `rgba(207,228,235,${0.025 + rand() * 0.08})`;
    ctx.lineWidth = 0.5 + rand();
    ctx.beginPath();
    ctx.moveTo(x - w, y);
    ctx.quadraticCurveTo(x, y - 1.5, x + w, y);
    ctx.stroke();
  }
  ctx.restore();

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 310; i++) {
    const x = rand() * 550 - 20;
    const y = rand() * 490;
    const len = 4 + rand() * 13;
    ctx.strokeStyle = `rgba(232,244,249,${0.07 + rand() * 0.18})`;
    ctx.lineWidth = 0.35 + rand() * 0.65;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * 0.2, y + len);
    ctx.stroke();
  }
  ctx.restore();

  const umbrellas = [
    { x: 70, y: 187, s: .48, r: -.10, seed: 11, p: ["#83c4e5", "#3b96c7", "#176a9d", "#164c75"] },
    { x: 255, y: 158, s: .44, r: .055, seed: 23, p: ["#70b7e6", "#328bd0", "#145f9f", "#173e70"] },
    { x: 425, y: 205, s: .51, r: .12, seed: 37, p: ["#75c6e9", "#289bcf", "#08759f", "#075278"] },
    { x: 155, y: 273, s: .72, r: -.065, seed: 51, p: ["#65b8ec", "#2188d1", "#075da7", "#123e76"] },
    { x: 363, y: 268, s: .69, r: .075, seed: 68, p: ["#62b8df", "#218dbd", "#08668e", "#12465f"] },
    { x: 72, y: 354, s: .82, r: .07, seed: 82, p: ["#4d9fd4", "#1779b7", "#075284", "#102f57"] },
    { x: 269, y: 344, s: 1.02, r: -.035, seed: 97, p: ["#72c5f2", "#258fd6", "#0865ae", "#073e78"] }
  ];

  for (const u of umbrellas) {
    const baseY = u.y + 169 * u.s;
    ctx.save();
    ctx.filter = `blur(${2.5 + u.s * 2}px)`;
    ctx.fillStyle = `rgba(12,31,42,${.12 + u.s * .08})`;
    ctx.beginPath();
    ctx.ellipse(u.x + 4, baseY + 3, 42 * u.s, 7 * u.s, 0, 0, Math.PI * 2);
    ctx.fill();

    const reflection = ctx.createRadialGradient(u.x, baseY + 8, 0, u.x, baseY + 8, 75 * u.s);
    reflection.addColorStop(0, "rgba(20,108,163,.22)");
    reflection.addColorStop(.55, "rgba(20,100,151,.08)");
    reflection.addColorStop(1, "rgba(20,100,151,0)");
    ctx.fillStyle = reflection;
    ctx.beginPath();
    ctx.ellipse(u.x, baseY + 11, 78 * u.s, 18 * u.s, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawFigure(u, index) {
    const dark = index < 3 ? "#536772" : index < 5 ? "#354b58" : "#233844";
    const deep = index < 3 ? "#465c68" : "#1b303d";

    ctx.save();
    ctx.translate(u.x, u.y);
    ctx.scale(u.s, u.s);

    ctx.lineCap = "round";
    ctx.strokeStyle = deep;
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.moveTo(-9, 112);
    ctx.lineTo(-13, 158);
    ctx.moveTo(9, 112);
    ctx.lineTo(14, 158);
    ctx.stroke();

    ctx.strokeStyle = "#172a34";
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(-14, 158);
    ctx.lineTo(-22, 162);
    ctx.moveTo(14, 158);
    ctx.lineTo(22, 161);
    ctx.stroke();

    const coat = ctx.createLinearGradient(-28, 35, 28, 120);
    coat.addColorStop(0, dark);
    coat.addColorStop(.5, index > 4 ? "#2b424f" : dark);
    coat.addColorStop(1, deep);
    ctx.fillStyle = coat;
    ctx.beginPath();
    ctx.moveTo(-8, 32);
    ctx.bezierCurveTo(-24, 34, -29, 48, -27, 72);
    ctx.lineTo(-23, 116);
    ctx.quadraticCurveTo(0, 125, 24, 116);
    ctx.lineTo(28, 69);
    ctx.bezierCurveTo(29, 46, 21, 35, 8, 32);
    ctx.closePath();
    ctx.fill();

    ctx.strokeStyle = "rgba(190,211,220,.09)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, 45);
    ctx.lineTo(2, 115);
    ctx.stroke();

    ctx.strokeStyle = dark;
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(20, 47);
    ctx.quadraticCurveTo(29, 64, 7, 73);
    ctx.stroke();

    const skin = ctx.createLinearGradient(-8, 9, 9, 30);
    skin.addColorStop(0, "#9a9992");
    skin.addColorStop(1, "#666f70");
    ctx.fillStyle = skin;
    ctx.beginPath();
    ctx.ellipse(-2, 20, 9, 12, -.08, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(29,45,53,.7)";
    ctx.beginPath();
    ctx.arc(-3, 16, 9.2, Math.PI, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#a69b87";
    ctx.beginPath();
    ctx.ellipse(5, 72, 4.2, 3.3, -.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function drawUmbrella(u, index) {
    drawFigure(u, index);

    ctx.save();
    ctx.translate(u.x, u.y);
    ctx.rotate(u.r);
    ctx.scale(u.s, u.s);
    if (index < 3) ctx.filter = "blur(.22px)";

    ctx.lineCap = "round";
    ctx.strokeStyle = "rgba(13,31,42,.55)";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(0, -3);
    ctx.lineTo(0, 82);
    ctx.stroke();

    const metal = ctx.createLinearGradient(-2, 0, 2, 0);
    metal.addColorStop(0, "#354b58");
    metal.addColorStop(.38, "#e0ebed");
    metal.addColorStop(.62, "#879ca5");
    metal.addColorStop(1, "#233b48");
    ctx.strokeStyle = metal;
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(0, -4);
    ctx.lineTo(0, 82);
    ctx.stroke();

    ctx.strokeStyle = "#102b3c";
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(0, 76);
    ctx.lineTo(0, 88);
    ctx.bezierCurveTo(0, 105, 23, 105, 23, 87);
    ctx.bezierCurveTo(23, 82, 20, 79, 16, 80);
    ctx.stroke();

    ctx.strokeStyle = "#315a70";
    ctx.lineWidth = 3.8;
    ctx.beginPath();
    ctx.moveTo(0, 77);
    ctx.lineTo(0, 88);
    ctx.bezierCurveTo(0, 101, 19, 102, 20, 88);
    ctx.bezierCurveTo(20, 84, 19, 83, 16, 83);
    ctx.stroke();

    ctx.strokeStyle = "rgba(191,222,231,.35)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(-1, 79);
    ctx.lineTo(-1, 88);
    ctx.bezierCurveTo(-1, 98, 11, 101, 17, 95);
    ctx.stroke();

    const xs = [-112, -74.67, -37.33, 0, 37.33, 74.67, 112];
    const ys = [0, 2, 4, 5, 4, 2, 0];

    function canopyPath() {
      ctx.beginPath();
      ctx.moveTo(-112, 0);
      ctx.bezierCurveTo(-108, -40, -67, -78, 0, -84);
      ctx.bezierCurveTo(67, -78, 108, -40, 112, 0);
      for (let i = 6; i > 0; i--) {
        ctx.quadraticCurveTo(
          (xs[i] + xs[i - 1]) / 2,
          Math.min(ys[i], ys[i - 1]) - 7,
          xs[i - 1],
          ys[i - 1]
        );
      }
      ctx.closePath();
    }

    canopyPath();
    const base = ctx.createLinearGradient(-76, -80, 70, 18);
    base.addColorStop(0, u.p[0]);
    base.addColorStop(.32, u.p[1]);
    base.addColorStop(.72, u.p[2]);
    base.addColorStop(1, u.p[3]);
    ctx.fillStyle = base;
    ctx.fill();

    ctx.save();
    canopyPath();
    ctx.clip();

    for (let i = 0; i < 6; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.lineTo(xs[i], ys[i]);
      ctx.quadraticCurveTo(
        (xs[i] + xs[i + 1]) / 2,
        Math.min(ys[i], ys[i + 1]) - 7,
        xs[i + 1],
        ys[i + 1]
      );
      ctx.closePath();

      const panel = ctx.createLinearGradient(0, -84, 0, 9);
      const bright = i === 1 || i === 2;
      panel.addColorStop(0, `rgba(190,231,250,${bright ? .18 : .08})`);
      panel.addColorStop(.45, "rgba(60,150,205,0)");
      panel.addColorStop(1, `rgba(0,24,61,${i % 2 ? .13 : .24})`);
      ctx.fillStyle = panel;
      ctx.fill();

      if (i % 2 === 0) {
        ctx.fillStyle = "rgba(0,30,70,.055)";
        ctx.fill();
      }
    }

    const sheen = ctx.createRadialGradient(-37, -60, 2, -28, -43, 102);
    sheen.addColorStop(0, "rgba(235,251,255,.34)");
    sheen.addColorStop(.27, "rgba(170,225,248,.14)");
    sheen.addColorStop(.7, "rgba(80,160,205,.025)");
    sheen.addColorStop(1, "rgba(0,20,50,0)");
    ctx.fillStyle = sheen;
    ctx.fillRect(-116, -88, 232, 104);

    ctx.save();
    ctx.filter = "blur(3px)";
    ctx.strokeStyle = "rgba(220,246,255,.09)";
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(-78, -36);
    ctx.bezierCurveTo(-61, -57, -38, -70, -15, -75);
    ctx.stroke();
    ctx.restore();

    let localState = u.seed;
    function localRand() {
      localState = (localState * 1103515245 + 12345) & 0x7fffffff;
      return localState / 0x80000000;
    }

    for (let i = 0; i < 38; i++) {
      const x = -103 + localRand() * 206;
      const top = -82 * Math.sqrt(Math.max(0, 1 - (x * x) / (112 * 112)));
      const available = -6 - (top + 7);
      if (available <= 0) continue;
      const y = top + 7 + localRand() * available;
      const size = .45 + localRand() * 1.15;
      ctx.strokeStyle = `rgba(221,246,255,${.16 + localRand() * .27})`;
      ctx.lineWidth = .45;
      ctx.beginPath();
      ctx.moveTo(x + .5, y - size);
      ctx.lineTo(x, y + size * 1.4);
      ctx.stroke();
      ctx.fillStyle = "rgba(240,253,255,.36)";
      ctx.beginPath();
      ctx.ellipse(x - .35, y - size * .45, size * .38, size * .55, -.3, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    for (let i = 0; i < 7; i++) {
      ctx.beginPath();
      ctx.moveTo(0, -82);
      ctx.bezierCurveTo(xs[i] * .08, -66, xs[i] * .72, -34, xs[i], ys[i]);
      ctx.strokeStyle = "rgba(1,35,70,.28)";
      ctx.lineWidth = 1;
      ctx.stroke();

      ctx.beginPath();
      ctx.moveTo(-.7, -81.5);
      ctx.bezierCurveTo(xs[i] * .08 - .7, -65, xs[i] * .72 - .7, -34, xs[i] - .5, ys[i] - .4);
      ctx.strokeStyle = "rgba(179,225,246,.17)";
      ctx.lineWidth = .45;
      ctx.stroke();
    }

    canopyPath();
    ctx.strokeStyle = "rgba(3,37,70,.64)";
    ctx.lineWidth = 1.15;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-112, 0);
    for (let i = 0; i < 6; i++) {
      ctx.quadraticCurveTo(
        (xs[i] + xs[i + 1]) / 2,
        Math.min(ys[i], ys[i + 1]) - 7,
        xs[i + 1],
        ys[i + 1]
      );
    }
    ctx.strokeStyle = "rgba(2,28,57,.72)";
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(-99, -22);
    ctx.bezierCurveTo(-82, -56, -45, -78, -4, -82);
    ctx.strokeStyle = "rgba(225,247,255,.25)";
    ctx.lineWidth = 1.1;
    ctx.stroke();

    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = "#183e56";
      ctx.beginPath();
      ctx.ellipse(xs[i], ys[i] + .7, 1.65, 1.15, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "rgba(202,232,240,.55)";
      ctx.beginPath();
      ctx.arc(xs[i] - .45, ys[i] + .25, .42, 0, Math.PI * 2);
      ctx.fill();
    }

    const ferrule = ctx.createLinearGradient(-2, -94, 2, -82);
    ferrule.addColorStop(0, "#d6e4e8");
    ferrule.addColorStop(.45, "#66818e");
    ferrule.addColorStop(1, "#233f50");
    ctx.fillStyle = ferrule;
    ctx.beginPath();
    ctx.moveTo(-1.7, -83);
    ctx.lineTo(-1, -93);
    ctx.quadraticCurveTo(0, -96, 1, -93);
    ctx.lineTo(1.7, -83);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#174d70";
    ctx.beginPath();
    ctx.ellipse(0, -82.5, 3.2, 1.7, 0, 0, Math.PI * 2);
    ctx.fill();

    if (index >= 5) {
      ctx.strokeStyle = "rgba(203,235,246,.55)";
      ctx.lineWidth = .7;
      for (const i of [1, 4, 6]) {
        const len = i === 4 ? 6 : 3.5;
        ctx.beginPath();
        ctx.moveTo(xs[i], ys[i] + 2);
        ctx.quadraticCurveTo(xs[i] - 1, ys[i] + len * .65, xs[i] - .6, ys[i] + len);
        ctx.stroke();
        ctx.fillStyle = "rgba(220,243,250,.52)";
        ctx.beginPath();
        ctx.ellipse(xs[i] - .6, ys[i] + len + 1, .65, 1.15, 0, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.restore();
  }

  umbrellas.forEach(drawUmbrella);

  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 105; i++) {
    const x = rand() * 555 - 20;
    const y = rand() * 530 - 10;
    const len = 8 + rand() * 21;
    ctx.strokeStyle = `rgba(229,244,250,${.09 + rand() * .2})`;
    ctx.lineWidth = .45 + rand() * .8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x - len * .19, y + len);
    ctx.stroke();
  }

  for (let i = 0; i < 34; i++) {
    const x = rand() * 512;
    const y = 285 + rand() * 225;
    const w = 2 + rand() * 7;
    ctx.strokeStyle = `rgba(213,235,242,${.08 + rand() * .17})`;
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.ellipse(x, y, w, w * .22, 0, Math.PI, Math.PI * 2);
    ctx.stroke();
    if (i % 3 === 0) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x - 1, y - 3 - rand() * 3);
      ctx.stroke();
    }
  }
  ctx.restore();

  const vignette = ctx.createRadialGradient(256, 237, 130, 256, 256, 390);
  vignette.addColorStop(0, "rgba(7,24,35,0)");
  vignette.addColorStop(.7, "rgba(7,24,35,.035)");
  vignette.addColorStop(1, "rgba(7,24,35,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  const noise = document.createElement("canvas");
  noise.width = noise.height = 128;
  const nctx = noise.getContext("2d");
  const image = nctx.createImageData(128, 128);
  for (let i = 0; i < image.data.length; i += 4) {
    const value = rand() > .5 ? 255 : 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = value;
    image.data[i + 3] = Math.floor(rand() * 10);
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalAlpha = .28;
  ctx.fillStyle = ctx.createPattern(noise, "repeat");
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}