async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.width = W + "px";
  stage.style.height = H + "px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d8c59a";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.width = W + "px";
  canvas.style.height = H + "px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 928374;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

  // Warm Mediterranean sky
  const sky = ctx.createLinearGradient(0, 0, 0, 370);
  sky.addColorStop(0, "#8eb9c5");
  sky.addColorStop(0.46, "#c7d4c5");
  sky.addColorStop(0.78, "#ead6a9");
  sky.addColorStop(1, "#b9a56f");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Soft clouds and atmospheric haze
  ctx.globalAlpha = 0.16;
  for (let i = 0; i < 18; i++) {
    const x = rnd() * 560 - 25, y = 45 + rnd() * 145;
    const r = 18 + rnd() * 42;
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, "#fff6d6");
    g.addColorStop(1, "rgba(255,246,214,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x, y, r * 1.7, r * .38, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Distant mountains
  ctx.fillStyle = "#89958c";
  ctx.beginPath();
  ctx.moveTo(0, 285);
  ctx.lineTo(65, 226);
  ctx.lineTo(118, 265);
  ctx.lineTo(178, 194);
  ctx.lineTo(236, 264);
  ctx.lineTo(309, 207);
  ctx.lineTo(364, 260);
  ctx.lineTo(438, 190);
  ctx.lineTo(512, 258);
  ctx.lineTo(512, 360);
  ctx.lineTo(0, 360);
  ctx.closePath();
  ctx.fill();

  ctx.globalAlpha = 0.28;
  ctx.fillStyle = "#edf0dc";
  ctx.beginPath();
  ctx.moveTo(84, 240);
  ctx.lineTo(118, 265);
  ctx.lineTo(141, 236);
  ctx.lineTo(178, 194);
  ctx.lineTo(158, 260);
  ctx.lineTo(119, 281);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(402, 236);
  ctx.lineTo(438, 190);
  ctx.lineTo(420, 253);
  ctx.lineTo(388, 270);
  ctx.closePath();
  ctx.fill();
  ctx.globalAlpha = 1;

  // Far farmland
  const land = ctx.createLinearGradient(0, 285, 0, 512);
  land.addColorStop(0, "#819052");
  land.addColorStop(0.4, "#9a9850");
  land.addColorStop(1, "#574b2e");
  ctx.fillStyle = land;
  ctx.fillRect(0, 282, W, 230);

  // Field bands and furrows
  ctx.save();
  ctx.globalAlpha = 0.34;
  ctx.strokeStyle = "#d6bd70";
  ctx.lineWidth = 1;
  for (let i = 0; i < 13; i++) {
    const yy = 315 + i * 14;
    ctx.beginPath();
    ctx.moveTo(0, yy);
    ctx.quadraticCurveTo(155, yy - 17, 270, yy + 5);
    ctx.quadraticCurveTo(400, yy + 22, 512, yy - 5);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.2;
  ctx.strokeStyle = "#302f25";
  for (let x = -40; x < 560; x += 28) {
    ctx.beginPath();
    ctx.moveTo(256, 300);
    ctx.lineTo(x, 512);
    ctx.stroke();
  }
  ctx.restore();

  // Small cypress trees
  function cypress(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    ctx.fillStyle = "#40573e";
    ctx.beginPath();
    ctx.moveTo(0, 76);
    ctx.lineTo(-7, 31);
    ctx.lineTo(-16, -4);
    ctx.lineTo(-4, -20);
    ctx.lineTo(2, 76);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(2, 76);
    ctx.lineTo(8, 25);
    ctx.lineTo(22, -9);
    ctx.lineTo(13, -24);
    ctx.lineTo(9, 76);
    ctx.fill();
    ctx.strokeStyle = "#604d32";
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(2, 76);
    ctx.lineTo(5, -22);
    ctx.stroke();
    ctx.restore();
  }
  cypress(44, 278, .55);
  cypress(76, 292, .38);
  cypress(451, 278, .62);
  cypress(480, 294, .42);

  // Ground shadow
  ctx.save();
  ctx.globalAlpha = .26;
  ctx.fillStyle = "#2e2a1e";
  ctx.filter = "blur(8px)";
  ctx.beginPath();
  ctx.ellipse(257, 453, 124, 19, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Olive tree trunk, broad and ancient
  ctx.save();
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  // Main gnarled trunk
  ctx.strokeStyle = "#3b2d23";
  ctx.lineWidth = 43;
  ctx.beginPath();
  ctx.moveTo(257, 459);
  ctx.bezierCurveTo(248, 418, 259, 370, 253, 323);
  ctx.bezierCurveTo(248, 283, 267, 244, 257, 210);
  ctx.stroke();

  ctx.strokeStyle = "#654a32";
  ctx.lineWidth = 29;
  ctx.beginPath();
  ctx.moveTo(253, 458);
  ctx.bezierCurveTo(247, 410, 267, 372, 260, 326);
  ctx.bezierCurveTo(255, 287, 276, 247, 265, 213);
  ctx.stroke();

  // Major limbs
  const branches = [
    [257, 325, 188, 286, 151, 258, 22],
    [263, 319, 326, 278, 366, 245, 23],
    [255, 284, 214, 238, 202, 198, 19],
    [268, 274, 300, 226, 304, 177, 17],
    [260, 370, 198, 350, 154, 337, 16],
    [267, 374, 322, 340, 372, 319, 18],
    [258, 338, 292, 303, 319, 285, 13],
    [258, 333, 217, 315, 188, 292, 14]
  ];
  for (const b of branches) {
    ctx.strokeStyle = "#4c3727";
    ctx.lineWidth = b[5] + 8;
    ctx.beginPath();
    ctx.moveTo(b[0], b[1]);
    ctx.quadraticCurveTo(b[2], b[3], b[4], b[5]);
    ctx.stroke();
    ctx.strokeStyle = "#725338";
    ctx.lineWidth = b[5];
    ctx.beginPath();
    ctx.moveTo(b[0], b[1] - 3);
    ctx.quadraticCurveTo(b[2], b[3], b[4], b[5] - 4);
    ctx.stroke();
  }

  // Trunk highlights and bark fissures
  ctx.strokeStyle = "rgba(184,137,79,.45)";
  ctx.lineWidth = 4;
  for (let i = 0; i < 18; i++) {
    const x = 241 + rnd() * 34;
    ctx.beginPath();
    ctx.moveTo(x, 430 + rnd() * 22);
    ctx.bezierCurveTo(x - 8, 390, x + 8, 355, x - 2, 324);
    ctx.stroke();
  }
  ctx.strokeStyle = "rgba(35,26,20,.7)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 26; i++) {
    const x = 226 + rnd() * 62;
    const y = 220 + rnd() * 220;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd() * 14 - 7, y + 9 + rnd() * 17);
    ctx.stroke();
  }
  ctx.restore();

  // Fine twigs
  ctx.save();
  ctx.strokeStyle = "#4b3828";
  ctx.lineWidth = 4;
  ctx.lineCap = "round";
  const twigStarts = [
    [188, 286, 146, 249], [188, 286, 206, 245],
    [326, 278, 376, 244], [326, 278, 345, 229],
    [214, 238, 174, 209], [300, 226, 344, 191],
    [198, 350, 148, 346], [322, 340, 385, 329]
  ];
  for (const t of twigStarts) {
    ctx.beginPath();
    ctx.moveTo(t[0], t[1]);
    ctx.quadraticCurveTo((t[0] + t[2]) / 2 + 7, t[1] - 14, t[2], t[3]);
    ctx.stroke();
  }
  ctx.restore();

  // Foliage masses
  const clusters = [
    [116, 177, 81], [171, 145, 88], [231, 137, 91], [298, 132, 92],
    [365, 151, 91], [416, 181, 78], [145, 220, 91], [224, 205, 100],
    [302, 203, 103], [383, 217, 94], [105, 258, 59], [442, 239, 54],
    [192, 92, 59], [269, 82, 72], [344, 99, 68]
  ];

  // Dark undergrowth
  ctx.fillStyle = "#274936";
  for (const c of clusters) {
    ctx.beginPath();
    ctx.arc(c[0], c[1], c[2] * .73, 0, Math.PI * 2);
    ctx.fill();
  }

  // Olive green leafy blobs
  for (const c of clusters) {
    for (let i = 0; i < 24; i++) {
      const a = rnd() * Math.PI * 2;
      const d = Math.sqrt(rnd()) * c[2] * .63;
      const x = c[0] + Math.cos(a) * d;
      const y = c[1] + Math.sin(a) * d * .66;
      const r = 12 + rnd() * 21;
      const grad = ctx.createRadialGradient(x - r * .35, y - r * .45, 2, x, y, r);
      grad.addColorStop(0, "#8eaa68");
      grad.addColorStop(.42, rnd() > .45 ? "#668352" : "#50734b");
      grad.addColorStop(1, "#304e39");
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  // Individual olive leaves catching sunlight
  ctx.save();
  for (let i = 0; i < 520; i++) {
    const c = clusters[Math.floor(rnd() * clusters.length)];
    const a = rnd() * Math.PI * 2;
    const d = Math.sqrt(rnd()) * c[2] * .7;
    const x = c[0] + Math.cos(a) * d;
    const y = c[1] + Math.sin(a) * d * .68;
    const ang = a + rnd() * .8;
    const len = 4 + rnd() * 9;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(ang);
    ctx.fillStyle = rnd() > .55 ? "rgba(154,177,106,.88)" : "rgba(72,112,69,.9)";
    ctx.beginPath();
    ctx.moveTo(-len, 0);
    ctx.quadraticCurveTo(0, -2.2, len, 0);
    ctx.quadraticCurveTo(0, 2.2, -len, 0);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Sunlit edge highlights
  ctx.globalAlpha = .35;
  ctx.fillStyle = "#d0d99b";
  for (let i = 0; i < 90; i++) {
    const c = clusters[Math.floor(rnd() * clusters.length)];
    const x = c[0] + (rnd() - .5) * c[2] * 1.35;
    const y = c[1] + (rnd() - .5) * c[2] * .95;
    ctx.beginPath();
    ctx.arc(x, y, 1 + rnd() * 3, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 235, 180, 256, 245, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(30,32,24,.25)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);

  // Fine foreground grasses
  ctx.strokeStyle = "rgba(42,52,28,.7)";
  ctx.lineWidth = 1.3;
  for (let i = 0; i < 100; i++) {
    const x = rnd() * 512;
    const y = 470 + rnd() * 42;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x - 3, y - 13, x - 7 - rnd() * 8, y - 22 - rnd() * 12);
    ctx.stroke();
  }

  await new Promise(resolve => requestAnimationFrame(resolve));
}