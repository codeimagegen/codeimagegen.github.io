async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#06111c";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  const W = 512, H = 512;
  const rand = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function poly(points, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function glow(x, y, r, color, alpha = 1) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color.replace("ALPHA", alpha));
    g.addColorStop(1, color.replace("ALPHA", "0"));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // Arctic night sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#020713");
  sky.addColorStop(.42, "#071b2a");
  sky.addColorStop(.75, "#102d3b");
  sky.addColorStop(1, "#c1d8d0");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle atmospheric haze
  const haze = ctx.createLinearGradient(0, 170, 0, 400);
  haze.addColorStop(0, "rgba(41,125,133,0)");
  haze.addColorStop(.65, "rgba(49,127,130,.09)");
  haze.addColorStop(1, "rgba(213,236,221,.18)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 100, W, 330);

  // Stars
  for (let i = 0; i < 170; i++) {
    const x = rand() * W, y = rand() * 285;
    const r = rand() < .86 ? rand() * 0.8 + .15 : rand() * 1.5 + .7;
    const a = rand() * .7 + .2;
    ctx.fillStyle = `rgba(${180 + rand() * 75},${215 + rand() * 40},255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  }

  // Aurora ribbons
  function aurora(y, amp, color, width, drift) {
    ctx.save();
    ctx.globalCompositeOperation = "screen";
    ctx.filter = "blur(8px)";
    ctx.lineCap = "round";
    for (let j = 0; j < 8; j++) {
      ctx.beginPath();
      ctx.moveTo(-30, y + j * 3);
      for (let x = -30; x <= 545; x += 12) {
        const yy = y + Math.sin(x / 86 + drift + j * .12) * amp
          + Math.sin(x / 39 + j) * 8 + (x - 250) * .035;
        ctx.lineTo(x, yy + j * 2);
      }
      ctx.strokeStyle = color.replace("A", String(.035 + j * .011));
      ctx.lineWidth = width - j * 1.5;
      ctx.stroke();
    }
    ctx.restore();
  }
  aurora(112, 33, "rgba(42,238,179,A)", 31, .8);
  aurora(145, 28, "rgba(73,215,194,A)", 27, 2.1);
  aurora(78, 22, "rgba(91,132,255,A)", 21, 1.6);
  aurora(187, 20, "rgba(151,255,190,A)", 17, 3.2);

  // Crisp inner aurora strands
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(1.5px)";
  for (let k = 0; k < 13; k++) {
    ctx.beginPath();
    ctx.moveTo(-10, 100 + k * 4);
    for (let x = -10; x < 530; x += 10) {
      const y = 126 + Math.sin(x / 72 + k * .4) * 29 + Math.sin(x / 27) * 6 + x * .035;
      ctx.lineTo(x, y + k * 1.5);
    }
    ctx.strokeStyle = k % 3 ? "rgba(112,255,196,.12)" : "rgba(158,237,255,.11)";
    ctx.lineWidth = 2 + rand() * 3;
    ctx.stroke();
  }
  ctx.restore();

  // Moon glow / distant horizon
  glow(87, 92, 47, "rgba(180,225,255,ALPHA)", .18);
  ctx.fillStyle = "#d5f2e9";
  ctx.globalAlpha = .78;
  ctx.beginPath();
  ctx.arc(87, 92, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.globalAlpha = 1;

  // Distant snowy hills
  poly([[-20, 365], [65, 324], [135, 348], [218, 292], [292, 340], [380, 302], [540, 348], [540, 440], [-20, 440]], "#7fa6a7");
  poly([[-20, 384], [75, 348], [160, 368], [249, 326], [325, 365], [416, 334], [540, 370], [540, 445], [-20, 445]], "#a7c2bc");
  ctx.fillStyle = "rgba(220,246,232,.32)";
  ctx.beginPath();
  ctx.moveTo(130, 347); ctx.lineTo(218, 292); ctx.lineTo(292, 340); ctx.lineTo(271, 333); ctx.lineTo(218, 310); ctx.lineTo(163, 353); ctx.closePath();
  ctx.fill();

  // Ground
  const ground = ctx.createLinearGradient(0, 355, 0, 512);
  ground.addColorStop(0, "#a9c9c2");
  ground.addColorStop(.35, "#c9ded4");
  ground.addColorStop(1, "#edf4e9");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 365, W, 147);

  // Snow shadows and wind streaks
  ctx.globalAlpha = .17;
  for (let i = 0; i < 30; i++) {
    const y = 385 + rand() * 120, x = rand() * 520;
    ctx.strokeStyle = "#507e83";
    ctx.lineWidth = 1 + rand() * 2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + 20, y - 3, x + 45 + rand() * 35, y);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Igloo outer silhouette
  ctx.save();
  ctx.shadowColor = "rgba(176,255,232,.34)";
  ctx.shadowBlur = 20;
  const dome = ctx.createRadialGradient(300, 245, 10, 300, 300, 145);
  dome.addColorStop(0, "#effff0");
  dome.addColorStop(.42, "#bde4dd");
  dome.addColorStop(.82, "#78aeb0");
  dome.addColorStop(1, "#436f7b");
  ctx.fillStyle = dome;
  ctx.beginPath();
  ctx.moveTo(192, 391);
  ctx.bezierCurveTo(194, 275, 233, 208, 300, 201);
  ctx.bezierCurveTo(372, 206, 411, 279, 415, 391);
  ctx.lineTo(192, 391);
  ctx.fill();
  ctx.restore();

  // Igloo block seams
  ctx.save();
  ctx.clip();
  ctx.strokeStyle = "rgba(48,104,111,.52)";
  ctx.lineWidth = 2;
  const rows = [
    [238, 250, 62], [224, 276, 82], [211, 304, 96],
    [203, 334, 108], [198, 365, 114]
  ];
  for (const [cy, y, span] of rows) {
    ctx.beginPath();
    ctx.moveTo(300 - span, y);
    ctx.quadraticCurveTo(300, y + 8, 300 + span, y);
    ctx.stroke();
  }
  for (let row = 0; row < 5; row++) {
    const y = 252 + row * 28;
    const span = 58 + row * 13;
    const count = 5 + row;
    for (let i = 1; i < count; i++) {
      const x = 300 - span + (span * 2 * i / count) + (row % 2 ? 7 : -4);
      ctx.beginPath();
      ctx.moveTo(x, y - 28);
      ctx.lineTo(x - 2, y);
      ctx.stroke();
    }
  }
  ctx.restore();

  // Igloo shaded right edge and snow cap
  ctx.fillStyle = "rgba(34,79,91,.25)";
  ctx.beginPath();
  ctx.moveTo(361, 228);
  ctx.bezierCurveTo(400, 260, 415, 318, 415, 391);
  ctx.lineTo(386, 391);
  ctx.bezierCurveTo(386, 302, 377, 259, 361, 228);
  ctx.fill();
  ctx.fillStyle = "rgba(240,255,239,.72)";
  ctx.beginPath();
  ctx.moveTo(202, 276);
  ctx.quadraticCurveTo(238, 204, 300, 201);
  ctx.quadraticCurveTo(350, 205, 381, 254);
  ctx.quadraticCurveTo(333, 228, 276, 235);
  ctx.quadraticCurveTo(235, 240, 202, 276);
  ctx.fill();

  // Door tunnel and warm interior
  glow(310, 369, 75, "rgba(255,190,92,ALPHA)", .28);
  const door = ctx.createRadialGradient(310, 352, 5, 310, 370, 58);
  door.addColorStop(0, "#ffd58d");
  door.addColorStop(.25, "#bd8955");
  door.addColorStop(.55, "#3b2d2c");
  door.addColorStop(1, "#17242b");
  ctx.fillStyle = door;
  ctx.beginPath();
  ctx.moveTo(277, 404);
  ctx.lineTo(279, 355);
  ctx.quadraticCurveTo(281, 323, 310, 320);
  ctx.quadraticCurveTo(340, 323, 342, 355);
  ctx.lineTo(344, 404);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "rgba(223,248,218,.55)";
  ctx.lineWidth = 4;
  ctx.stroke();

  // foreground snow mound
  ctx.fillStyle = "rgba(242,250,240,.6)";
  ctx.beginPath();
  ctx.ellipse(302, 404, 129, 17, 0, 0, Math.PI * 2);
  ctx.fill();

  // Solitary figure shadow
  ctx.fillStyle = "rgba(34,69,74,.28)";
  ctx.beginPath();
  ctx.ellipse(147, 451, 38, 8, -.05, 0, Math.PI * 2);
  ctx.fill();

  // Figure legs
  ctx.fillStyle = "#142833";
  ctx.beginPath();
  ctx.moveTo(137, 390); ctx.lineTo(149, 390); ctx.lineTo(151, 438);
  ctx.lineTo(144, 451); ctx.lineTo(136, 448); ctx.lineTo(139, 417); ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(153, 390); ctx.lineTo(164, 392); ctx.lineTo(171, 440);
  ctx.lineTo(166, 451); ctx.lineTo(157, 448); ctx.lineTo(154, 418); ctx.closePath();
  ctx.fill();

  // Figure coat
  const coat = ctx.createLinearGradient(130, 300, 172, 415);
  coat.addColorStop(0, "#263d4a");
  coat.addColorStop(.5, "#172a37");
  coat.addColorStop(1, "#0b1d29");
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(143, 299);
  ctx.quadraticCurveTo(158, 293, 169, 309);
  ctx.lineTo(177, 394);
  ctx.quadraticCurveTo(158, 410, 130, 397);
  ctx.lineTo(134, 330);
  ctx.closePath();
  ctx.fill();

  // Arm angled toward igloo
  ctx.strokeStyle = "#162b37";
  ctx.lineWidth = 13;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(163, 320);
  ctx.lineTo(187, 354);
  ctx.stroke();
  ctx.fillStyle = "#c5b39c";
  ctx.beginPath(); ctx.arc(188, 356, 5, 0, Math.PI * 2); ctx.fill();

  // Hood and face
  ctx.fillStyle = "#102530";
  ctx.beginPath();
  ctx.arc(151, 287, 24, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c6b29d";
  ctx.beginPath();
  ctx.arc(158, 288, 11, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#172a36";
  ctx.beginPath();
  ctx.arc(151, 284, 20, Math.PI * .95, Math.PI * 2.05);
  ctx.fill();
  ctx.fillStyle = "#d7c5a7";
  ctx.beginPath();
  ctx.arc(164, 290, 2, 0, Math.PI * 2);
  ctx.fill();

  // Snow sparkle foreground
  for (let i = 0; i < 55; i++) {
    const x = rand() * W, y = 395 + rand() * 112;
    ctx.fillStyle = `rgba(255,255,245,${.18 + rand() * .48})`;
    ctx.fillRect(x, y, rand() * 2 + .4, rand() * .8 + .3);
  }

  // Fine cold vignette
  const vignette = ctx.createRadialGradient(256, 270, 175, 256, 270, 380);
  vignette.addColorStop(.62, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,10,20,.4)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}