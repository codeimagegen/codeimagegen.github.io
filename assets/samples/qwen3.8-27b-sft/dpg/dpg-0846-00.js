async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#101318;";
  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  const W = 512, H = 512;
  const rnd = (() => {
    let n = 918273;
    return () => {
      n = (n * 1664525 + 1013904223) >>> 0;
      return n / 4294967296;
    };
  })();

  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }

  // Deep velvet background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#171b21");
  bg.addColorStop(.35, "#090d13");
  bg.addColorStop(.7, "#16131a");
  bg.addColorStop(1, "#080a0e");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Soft folds in velvet
  ctx.save();
  ctx.globalAlpha = .16;
  for (let i = 0; i < 16; i++) {
    const y = 20 + i * 34 + rnd() * 18;
    const bend = (rnd() - .5) * 80;
    const g = ctx.createLinearGradient(0, y - 25, 512, y + 30);
    g.addColorStop(0, "transparent");
    g.addColorStop(.45, i % 2 ? "#6c4b62" : "#53606d");
    g.addColorStop(1, "transparent");
    ctx.strokeStyle = g;
    ctx.lineWidth = 20 + rnd() * 16;
    ctx.beginPath();
    ctx.moveTo(-30, y);
    ctx.bezierCurveTo(120, y - 38 + bend, 330, y + 35 - bend, 540, y - 12);
    ctx.stroke();
  }
  ctx.restore();

  // Fine velvet grain
  ctx.save();
  ctx.globalAlpha = .10;
  for (let i = 0; i < 7000; i++) {
    const x = rnd() * W, y = rnd() * H;
    ctx.fillStyle = rnd() > .5 ? "#b0a4b1" : "#000";
    ctx.fillRect(x, y, rnd() * 1.3, rnd() * 1.3);
  }
  ctx.restore();

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 238, 130, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.62)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  function flower(x, y, s, flip = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s * flip);
    ctx.strokeStyle = "rgba(255,255,255,.72)";
    ctx.fillStyle = "rgba(230,235,237,.42)";
    ctx.lineWidth = .7;
    for (let i = 0; i < 6; i++) {
      ctx.save();
      ctx.rotate(i * Math.PI / 3);
      ctx.beginPath();
      ctx.ellipse(0, -4, 2.1, 4.5, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }
    ctx.beginPath();
    ctx.arc(0, 0, 1.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function leaf(x, y, s, rot) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.strokeStyle = "rgba(246,249,248,.7)";
    ctx.lineWidth = .65;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(s * 2, -s * 2.8, s * 5, -s * 3, s * 6, 0);
    ctx.bezierCurveTo(s * 4, s * 1.2, s * 2, s * .5, 0, 0);
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(s * 5.2, -.1);
    ctx.stroke();
    ctx.restore();
  }

  function handle(x, y, scale, tint) {
    // Handle silhouette
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const hg = ctx.createLinearGradient(0, 0, 80, 0);
    hg.addColorStop(0, "#666b6c");
    hg.addColorStop(.18, "#e8ece9");
    hg.addColorStop(.38, "#777c7c");
    hg.addColorStop(.58, "#f3f4ef");
    hg.addColorStop(.8, "#8a8d8c");
    hg.addColorStop(1, "#d9ddd8");
    ctx.fillStyle = hg;
    ctx.shadowColor = "rgba(0,0,0,.5)";
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(0, -6);
    ctx.bezierCurveTo(18, -7, 28, -4, 39, -5);
    ctx.bezierCurveTo(51, -6, 57, -10, 68, -13);
    ctx.bezierCurveTo(73, -14, 78, -12, 80, -8);
    ctx.lineTo(80, 8);
    ctx.bezierCurveTo(77, 12, 72, 13, 67, 11);
    ctx.bezierCurveTo(56, 7, 50, 4, 39, 5);
    ctx.bezierCurveTo(26, 7, 15, 8, 0, 6);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Engraved rim
    ctx.strokeStyle = "rgba(35,39,39,.72)";
    ctx.lineWidth = .7;
    ctx.stroke();
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(2, -4.5);
    ctx.bezierCurveTo(19, -5, 28, -2, 39, -3);
    ctx.bezierCurveTo(53, -4, 59, -8, 68, -10);
    ctx.stroke();

    // Decorative shoulder scroll
    ctx.strokeStyle = "rgba(35,39,40,.78)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(37, -5);
    ctx.bezierCurveTo(40, -13, 47, -11, 46, -6);
    ctx.bezierCurveTo(45, -2, 41, -1, 39, -4);
    ctx.moveTo(41, 5);
    ctx.bezierCurveTo(45, 12, 52, 10, 51, 5);
    ctx.bezierCurveTo(50, 1, 45, 1, 43, 4);
    ctx.stroke();

    // Fine center engraving
    ctx.strokeStyle = "rgba(255,255,255,.48)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(28, 0);
    ctx.bezierCurveTo(36, -5, 42, 5, 50, 0);
    ctx.bezierCurveTo(57, -5, 63, 5, 71, 0);
    ctx.stroke();
    flower(48, 0, .65, 1);
    leaf(58, -2, .55, -.3);
    leaf(63, 2, .5, 3.3);
    ctx.restore();
  }

  function bowl(x, y, scale, tint) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    const metal = ctx.createLinearGradient(-28, -7, 25, 9);
    metal.addColorStop(0, "#53595b");
    metal.addColorStop(.16, "#e9ede9");
    metal.addColorStop(.32, "#777d7d");
    metal.addColorStop(.48, "#fbfbf5");
    metal.addColorStop(.65, "#858b8b");
    metal.addColorStop(.84, "#e5e7e1");
    metal.addColorStop(1, "#555b5d");
    ctx.fillStyle = metal;
    ctx.shadowColor = "rgba(0,0,0,.6)";
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    ctx.beginPath();
    ctx.moveTo(0, -12);
    ctx.bezierCurveTo(13, -12, 25, -8, 28, -1);
    ctx.bezierCurveTo(30, 7, 17, 12, 0, 13);
    ctx.bezierCurveTo(-17, 12, -30, 7, -28, -1);
    ctx.bezierCurveTo(-25, -8, -13, -12, 0, -12);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";
    ctx.strokeStyle = "rgba(35,39,40,.75)";
    ctx.lineWidth = .8;
    ctx.stroke();

    ctx.strokeStyle = "rgba(255,255,255,.78)";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.ellipse(0, 0, 23.7, 9.5, 0, Math.PI * 1.08, Math.PI * 1.85);
    ctx.stroke();

    ctx.strokeStyle = "rgba(48,53,54,.45)";
    ctx.lineWidth = .45;
    ctx.beginPath();
    ctx.ellipse(0, 0, 25.5, 10.5, 0, .1, Math.PI - .1);
    ctx.stroke();

    // Bowl's delicate inner reflection
    ctx.strokeStyle = "rgba(255,255,255,.42)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.bezierCurveTo(-17, -6, -4, -9, 8, -6);
    ctx.stroke();
    ctx.restore();
  }

  function spoon(x, y, angle, scale) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.shadowColor = "rgba(0,0,0,.55)";
    ctx.shadowBlur = 12;
    ctx.shadowOffsetY = 5;
    ctx.fillStyle = "rgba(0,0,0,.35)";
    ctx.beginPath();
    ctx.ellipse(5, 5, 140, 16, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";

    // Handle extends to the right, bowl on left
    handle(-16, 0, scale, 0);
    // neck between handle and bowl
    ctx.strokeStyle = "rgba(218,222,218,.9)";
    ctx.lineWidth = 4 * scale;
    ctx.beginPath();
    ctx.moveTo(-16 * scale, 0);
    ctx.lineTo(-28 * scale, 0);
    ctx.stroke();
    bowl(-39, 0, scale, 0);
    ctx.restore();
  }

  const positions = [
    [77, 91, -0.015, 0.98],
    [79, 169, 0.012, 1.00],
    [76, 247, -0.008, 0.98],
    [81, 325, 0.010, 1.00],
    [77, 403, -0.012, 0.98],
    [82, 481, 0.008, 1.00]
  ];

  positions.forEach((p, i) => {
    // cast shadow beneath each piece
    ctx.save();
    ctx.translate(p[0] + 5, p[1] + 8);
    ctx.rotate(p[2]);
    ctx.strokeStyle = "rgba(0,0,0,.42)";
    ctx.lineWidth = 18 * p[3];
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(12, 0);
    ctx.lineTo(430, 0);
    ctx.stroke();
    ctx.restore();
    spoon(...p);
  });

  // Tiny pinpoint glints on silver
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 38; i++) {
    const x = 45 + rnd() * 410;
    const y = 78 + rnd() * 420;
    if (rnd() < .7) {
      ctx.fillStyle = `rgba(255,255,245,${.12 + rnd() * .22})`;
      ctx.fillRect(x, y, .6 + rnd(), .6 + rnd());
    }
  }
  ctx.restore();
}