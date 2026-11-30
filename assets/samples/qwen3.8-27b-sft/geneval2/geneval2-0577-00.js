async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.width = "512px";
  stage.style.height = "512px";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = sw, ctx.stroke();
  }

  function roundedRect(x, y, w, h, r, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = sw, ctx.stroke();
  }

  function shadow(x, y, rx, ry, alpha = .3) {
    ctx.save();
    ctx.filter = "blur(12px)";
    ellipse(x, y, rx, ry, `rgba(23,12,29,${alpha})`);
    ctx.restore();
  }

  // Background
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#d9d0d8");
  bg.addColorStop(.48, "#b7a8bb");
  bg.addColorStop(1, "#6d5971");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const light = ctx.createRadialGradient(250, 110, 15, 250, 150, 360);
  light.addColorStop(0, "rgba(255,246,240,.72)");
  light.addColorStop(1, "rgba(255,246,240,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, W, H);

  // Ground
  const ground = ctx.createLinearGradient(0, 385, 0, 512);
  ground.addColorStop(0, "#645065");
  ground.addColorStop(1, "#302839");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 385, W, 127);
  shadow(256, 475, 180, 22, .48);

  function clock(cx, cy, r, rotation, faceTint) {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.rotate(rotation);

    ctx.save();
    ctx.shadowColor = "rgba(24,14,24,.5)";
    ctx.shadowBlur = 14;
    ctx.shadowOffsetY = 8;
    const outer = ctx.createRadialGradient(-r*.35, -r*.4, r*.1, 0, 0, r*1.2);
    outer.addColorStop(0, "#eee5d5");
    outer.addColorStop(.48, "#a99b91");
    outer.addColorStop(.82, "#514b50");
    outer.addColorStop(1, "#211e28");
    ellipse(0, 0, r * 1.07, r * 1.07, outer, "#29242d", 2);
    ctx.restore();

    const rim = ctx.createRadialGradient(-r*.25, -r*.3, r*.1, 0, 0, r);
    rim.addColorStop(0, "#f6eee2");
    rim.addColorStop(.7, faceTint);
    rim.addColorStop(1, "#8d817e");
    ellipse(0, 0, r * .84, r * .84, rim, "#554a50", 2);

    ctx.save();
    ctx.globalAlpha = .28;
    for (let i = 0; i < 25; i++) {
      ctx.fillStyle = i % 2 ? "#fff" : "#4b3d45";
      ellipse(rand(-r*.72, r*.72), rand(-r*.72, r*.72), rand(.3, 1.2), rand(.3, 1.2), ctx.fillStyle);
    }
    ctx.restore();

    ctx.strokeStyle = "#4a3f46";
    ctx.lineWidth = 1.2;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      const r1 = r * .64, r2 = i % 3 === 0 ? r * .77 : r * .71;
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
      ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
      ctx.stroke();
    }

    const hour = -1.15 + (cx * .017);
    const minute = .48 + cy * .009;
    ctx.strokeStyle = "#2d2832";
    ctx.lineCap = "round";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(hour) * r * .34, Math.sin(hour) * r * .34);
    ctx.stroke();
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(Math.cos(minute) * r * .58, Math.sin(minute) * r * .58);
    ctx.stroke();
    ellipse(0, 0, 3.2, 3.2, "#28232c");

    ctx.restore();
  }

  // Five clocks behind
  clock(91, 116, 61, -.08, "#d9c8b7");
  clock(191, 78, 69, .04, "#e2d3c0");
  clock(304, 82, 68, -.035, "#d2c5bc");
  clock(421, 124, 63, .08, "#dfcdb9");
  clock(256, 171, 78, .01, "#e5d6c5");

  // Clock glass glints
  ctx.save();
  ctx.globalAlpha = .22;
  ctx.strokeStyle = "#fffdf4";
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.arc(256, 171, 54, 3.6, 4.8);
  ctx.stroke();
  ctx.restore();

  // Koala silhouette and body
  const purple = ctx.createLinearGradient(150, 300, 365, 505);
  purple.addColorStop(0, "#a77bc1");
  purple.addColorStop(.42, "#79509a");
  purple.addColorStop(1, "#402c5d");

  shadow(255, 455, 128, 36, .55);
  ellipse(255, 416, 112, 91, purple, "#372744", 2);

  // Ears behind head
  const ear = ctx.createRadialGradient(185, 290, 5, 190, 295, 54);
  ear.addColorStop(0, "#c39ad4");
  ear.addColorStop(.62, "#83549e");
  ear.addColorStop(1, "#432e5b");
  ellipse(174, 304, 58, 62, ear, "#392846", 3);
  ellipse(338, 304, 58, 62, ear, "#392846", 3);
  ellipse(174, 305, 34, 38, "#b783c4");
  ellipse(338, 305, 34, 38, "#b783c4");

  // Koala head
  const head = ctx.createRadialGradient(221, 263, 18, 260, 320, 116);
  head.addColorStop(0, "#c394d1");
  head.addColorStop(.42, "#8c5cab");
  head.addColorStop(1, "#4d366a");
  ellipse(256, 326, 96, 91, head, "#392846", 3);

  // Fur texture
  ctx.save();
  ctx.globalAlpha = .22;
  ctx.strokeStyle = "#d4acd8";
  ctx.lineWidth = 1;
  for (let i = 0; i < 150; i++) {
    const x = rand(168, 344), y = rand(250, 406);
    const dx = rand(-4, 4), dy = rand(3, 9);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + dy);
    ctx.stroke();
  }
  ctx.restore();

  // Muzzle and eyes
  ellipse(256, 347, 57, 45, "#b98bc5", "#513663", 1);
  ellipse(220, 326, 17, 21, "#35243f");
  ellipse(292, 326, 17, 21, "#35243f");
  ellipse(215, 320, 5, 7, "#f8e9f1");
  ellipse(287, 320, 5, 7, "#f8e9f1");
  ellipse(256, 344, 22, 17, "#241d2e");
  ellipse(249, 340, 5, 3, "rgba(255,255,255,.28)");

  // Stone candle resting on koala
  shadow(256, 240, 44, 10, .32);
  const stone = ctx.createLinearGradient(225, 177, 287, 264);
  stone.addColorStop(0, "#eee4d4");
  stone.addColorStop(.38, "#bdb0a7");
  stone.addColorStop(.78, "#776e73");
  stone.addColorStop(1, "#4d4953");

  roundedRect(226, 173, 60, 91, 13, stone, "#4a424a", 2);
  ellipse(256, 174, 30, 10, "#d7ccbe", "#4e474c", 2);
  ellipse(256, 174, 20, 5, "#81777a");
  ellipse(256, 174, 10, 3, "#403943");

  // Stone veins and chips
  ctx.save();
  ctx.globalAlpha = .42;
  ctx.strokeStyle = "#675e66";
  ctx.lineWidth = 1.2;
  ctx.beginPath();
  ctx.moveTo(236, 192); ctx.lineTo(246, 202); ctx.lineTo(241, 218); ctx.lineTo(252, 229);
  ctx.moveTo(276, 186); ctx.lineTo(268, 199); ctx.lineTo(278, 211);
  ctx.moveTo(247, 243); ctx.lineTo(258, 234); ctx.lineTo(268, 246);
  ctx.stroke();
  ctx.restore();

  // Flame and subtle warm glow
  ctx.save();
  ctx.globalCompositeOperation = "lighter";
  const glow = ctx.createRadialGradient(256, 148, 2, 256, 148, 45);
  glow.addColorStop(0, "rgba(255,244,153,.5)");
  glow.addColorStop(1, "rgba(255,177,77,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(210, 105, 92, 82);
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(256, 171);
  ctx.bezierCurveTo(241, 158, 249, 148, 257, 139);
  ctx.bezierCurveTo(256, 153, 273, 153, 269, 166);
  ctx.bezierCurveTo(266, 174, 259, 176, 256, 171);
  const flame = ctx.createLinearGradient(256, 140, 256, 174);
  flame.addColorStop(0, "#fff5ad");
  flame.addColorStop(.45, "#ffd15b");
  flame.addColorStop(1, "#ee7642");
  ctx.fillStyle = flame;
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(257, 169);
  ctx.bezierCurveTo(251, 160, 258, 153, 260, 148);
  ctx.bezierCurveTo(266, 159, 263, 168, 257, 169);
  ctx.fillStyle = "#fff8c7";
  ctx.fill();

  // Foreground stone flecks
  ctx.fillStyle = "rgba(255,255,255,.12)";
  for (let i = 0; i < 80; i++) {
    ellipse(rand(0, 512), rand(420, 510), rand(.3, 1.4), rand(.3, 1.4), ctx.fillStyle);
  }
}