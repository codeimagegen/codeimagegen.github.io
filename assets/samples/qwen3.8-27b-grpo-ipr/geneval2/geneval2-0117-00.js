async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#91cce0";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => {
      if (p.length === 2) i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]);
      else if (p.length === 6) ctx.bezierCurveTo(...p);
    });
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  function sparkle(x, y, r, color = "#fff") {
    ctx.save();
    ctx.translate(x, y);
    ctx.shadowColor = color;
    ctx.shadowBlur = r * 2;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, -r);
    ctx.lineTo(r * .28, -r * .28);
    ctx.lineTo(r, 0);
    ctx.lineTo(r * .28, r * .28);
    ctx.lineTo(0, r);
    ctx.lineTo(-r * .28, r * .28);
    ctx.lineTo(-r, 0);
    ctx.lineTo(-r * .28, -r * .28);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, H);
  sky.addColorStop(0, "#4fa8d4");
  sky.addColorStop(.48, "#a8dce8");
  sky.addColorStop(.72, "#f4d59a");
  sky.addColorStop(1, "#d89b52");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Clouds
  ctx.globalAlpha = .35;
  ellipse(75, 92, 55, 14, "#fff");
  ellipse(120, 84, 42, 18, "#fff");
  ellipse(165, 96, 60, 12, "#fff");
  ellipse(390, 70, 65, 15, "#fff");
  ellipse(430, 62, 38, 18, "#fff");
  ctx.globalAlpha = 1;

  // Distant hills
  path([[0,270],[0,235],[55,215],[110,232],[165,205],[230,235],[290,210],[350,230],[420,195],[512,220],[512,290]], "#7ba879");
  path([[0,285],[0,255],[75,245],[145,260],[220,238],[300,258],[380,235],[450,250],[512,240],[512,295]], "#5d8e68");

  // Grassland
  const ground = ctx.createLinearGradient(0, 270, 0, 512);
  ground.addColorStop(0, "#c9a354");
  ground.addColorStop(1, "#704b2c");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 270, W, 242);

  // Grass strokes
  ctx.strokeStyle = "rgba(74,57,28,.45)";
  ctx.lineWidth = 1;
  for (let i = 0; i < 220; i++) {
    const x = (i * 37) % 512;
    const y = 285 + ((i * 71) % 225);
    const h = 4 + (i % 9);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + ((i % 3) - 1) * 3, y - h);
    ctx.stroke();
  }

  // Lion shadow
  ctx.save();
  ctx.globalAlpha = .22;
  ellipse(278, 397, 145, 18, "#3b2a1c");
  ctx.restore();

  // Lion tail behind body
  ctx.save();
  ctx.strokeStyle = "#b56d2e";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(145, 278);
  ctx.bezierCurveTo(95, 265, 72, 235, 82, 205);
  ctx.bezierCurveTo(88, 187, 105, 190, 108, 202);
  ctx.stroke();
  ellipse(106, 198, 10, 14, "#6b3d20");
  ctx.restore();

  // Lion rear leg stretched back
  path([[177,292],[151,315],[112,347],[82,354],[76,348],[91,337],[128,307],[157,270]], "#c47a32", "#70401e", 2);
  ellipse(78, 350, 14, 6, "#8a4d25");

  // Lion front legs stretched forward
  path([[337,285],[365,310],[408,326],[447,322],[454,328],[447,335],[405,339],[357,326],[320,302]], "#c97d32", "#70401e", 2);
  ellipse(450, 329, 14, 6, "#8a4d25");
  path([[315,294],[330,326],[365,357],[397,365],[402,372],[393,376],[357,368],[316,341],[294,307]], "#b96d2d", "#70401e", 2);
  ellipse(398, 373, 14, 6, "#8a4d25");

  // Lion body
  const bodyGrad = ctx.createLinearGradient(150, 220, 350, 320);
  bodyGrad.addColorStop(0, "#e0a04a");
  bodyGrad.addColorStop(.55, "#c8792e");
  bodyGrad.addColorStop(1, "#a95d25");
  path([[145,267],
        [165,235,205,218,252,220],
        [295,218,337,235,355,263],
        [365,282,347,302,315,307],
        [270,315,215,307,177,294],
        [151,285,140,276,145,267]], bodyGrad, "#70401e", 2);

  // Belly highlight
  path([[177,282],[215,294],[270,299],[320,291],[340,280],[325,302],[275,313],[215,305],[177,293]], "rgba(244,181,87,.45)");

  // Lion mane
  const mane = ctx.createRadialGradient(355, 235, 15, 355, 235, 75);
  mane.addColorStop(0, "#8b451d");
  mane.addColorStop(.65, "#6b3418");
  mane.addColorStop(1, "#4a2615");
  ellipse(354, 238, 62, 67, mane, "#4a2615", 2);

  // Mane tufts
  ctx.fillStyle = "#5a2d17";
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2;
    const x = 354 + Math.cos(a) * 57;
    const y = 238 + Math.sin(a) * 62;
    ellipse(x, y, 12, 18, "#5a2d17");
  }

  // Lion head and muzzle
  ellipse(370, 232, 38, 35, "#d88c3c", "#70401e", 2);
  path([[389,240],[414,246],[421,256],[407,264],[388,258]], "#e5a354", "#70401e", 1.5);
  ellipse(414, 253, 5, 4, "#2b1a12");
  ellipse(378, 225, 4, 5, "#2b1a12");
  ellipse(379, 224, 1.5, 1.5, "#fff");
  // ear
  ellipse(350, 202, 12, 13, "#8b451d", "#4a2615", 2);
  ellipse(350, 202, 6, 7, "#d88c3c");
  // nose and mouth
  ctx.strokeStyle = "#4a2615";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(407, 258); ctx.quadraticCurveTo(398, 266, 388, 260); ctx.stroke();

  // Lion fur highlights
  ctx.strokeStyle = "rgba(255,210,120,.55)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 12; i++) {
    const x = 175 + i * 12;
    ctx.beginPath();
    ctx.moveTo(x, 250 + (i % 3) * 5);
    ctx.lineTo(x + 18, 245 + (i % 3) * 5);
    ctx.stroke();
  }

  // Dog shadow
  ctx.save();
  ctx.globalAlpha = .3;
  ellipse(267, 438, 75, 12, "#3b2a1c");
  ctx.restore();

  // Dog body
  const dogGrad = ctx.createLinearGradient(220, 350, 310, 440);
  dogGrad.addColorStop(0, "#f5f0dc");
  dogGrad.addColorStop(1, "#b8a77e");
  ellipse(267, 397, 52, 38, dogGrad, "#5a4a35", 2);

  // Dog tail
  ctx.save();
  ctx.strokeStyle = "#d9c99e";
  ctx.lineWidth = 10;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(310, 393);
  ctx.bezierCurveTo(340, 375, 342, 350, 326, 344);
  ctx.stroke();
  ctx.strokeStyle = "#5a4a35";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(310, 393);
  ctx.bezierCurveTo(340, 375, 342, 350, 326, 344);
  ctx.stroke();
  ctx.restore();

  // Dog legs
  path([[235,414],[232,445],[242,449],[250,418]], "#d9c99e", "#5a4a35", 2);
  path([[278,420],[282,448],[292,449],[292,414]], "#d9c99e", "#5a4a35", 2);
  ellipse(237, 448, 10, 4, "#5a4a35");
  ellipse(287, 448, 10, 4, "#5a4a35");

  // Dog head
  ellipse(252, 365, 31, 29, "#e8dcc0", "#5a4a35", 2);
  // ears
  path([[232,350],[220,326],[239,337],[247,354]], "#8b6845", "#5a4a35", 2);
  path([[267,345],[282,326],[282,354],[273,365]], "#8b6845", "#5a4a35", 2);
  // muzzle
  ellipse(252, 376, 17, 11, "#f2e8d0", "#5a4a35", 1);
  ellipse(252, 373, 5, 4, "#2b241c");
  // eyes
  ellipse(242, 363, 3, 4, "#2b241c");
  ellipse(263, 363, 3, 4, "#2b241c");
  ellipse(243, 362, 1, 1, "#fff");
  ellipse(264, 362, 1, 1, "#fff");
  // collar
  ctx.strokeStyle = "#c0392b";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(252, 383, 22, .15, Math.PI - .15);
  ctx.stroke();
  ellipse(252, 397, 3, 4, "#f4c84a");

  // Sparkles around dog
  sparkle(205, 355, 8, "#fff8b0");
  sparkle(302, 370, 6, "#ffffff");
  sparkle(322, 405, 9, "#ffe87a");
  sparkle(218, 414, 5, "#ffffff");
  sparkle(285, 337, 4, "#fff");
  sparkle(347, 382, 4, "#fff4a0");
  sparkle(190, 390, 3, "#fff");
  sparkle(335, 430, 3, "#fff");

  // Floating dust
  ctx.fillStyle = "rgba(255,235,170,.5)";
  for (let i = 0; i < 35; i++) {
    const x = (i * 83 + 17) % 512;
    const y = 280 + ((i * 47) % 145);
    ellipse(x, y, 1 + (i % 2), 1 + (i % 2), "rgba(255,235,170,.5)");
  }

  // Warm vignette
  const vignette = ctx.createRadialGradient(256, 256, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(35,20,10,.28)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}