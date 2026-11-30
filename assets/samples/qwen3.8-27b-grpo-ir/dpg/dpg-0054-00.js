async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d9e0d0;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function rnd(n = 1) {
    let x = Math.sin(n * 912.73 + 12.37) * 43758.5453;
    return x - Math.floor(x);
  }
  function ellipse(x, y, rx, ry, fill, rot = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }
  function path(points, fill, stroke = null, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function line(x1, y1, x2, y2, color, width = 1) {
    ctx.beginPath();
    ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }

  // atmospheric background
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#dce9e2");
  sky.addColorStop(.48, "#b9c8b6");
  sky.addColorStop(1, "#748670");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // distant tree trunks
  for (let i = 0; i < 24; i++) {
    const x = i * 24 + rnd(i) * 18 - 12;
    const top = 35 + rnd(i + 40) * 70;
    const base = 390 + rnd(i + 70) * 80;
    const trunk = ctx.createLinearGradient(x - 8, 0, x + 10, 0);
    trunk.addColorStop(0, "#536858");
    trunk.addColorStop(.5, "#34483e");
    trunk.addColorStop(1, "#1f302c");
    ctx.fillStyle = trunk;
    ctx.beginPath();
    ctx.moveTo(x - 7, base);
    ctx.lineTo(x - 3 + rnd(i) * 5, top);
    ctx.lineTo(x + 8, top - 5);
    ctx.lineTo(x + 14, base);
    ctx.closePath();
    ctx.fill();
    for (let j = 0; j < 4; j++) {
      line(x + 2, top + 30 + j * 35, x - 15 - rnd(j + i) * 18, top + 12 + j * 28, "#40564a", 3);
      line(x + 5, top + 55 + j * 30, x + 24 + rnd(j + i + 1) * 18, top + 34 + j * 26, "#40564a", 3);
    }
  }

  // leafy canopy clusters
  for (let i = 0; i < 115; i++) {
    const x = rnd(i * 3 + 1) * 560 - 24;
    const y = rnd(i * 5 + 9) * 180 - 15;
    const r = 12 + rnd(i + 31) * 25;
    const colors = ["#345b45", "#426d4e", "#587d5b", "#6c8d66", "#294b3e"];
    ellipse(x, y, r * 1.35, r * .78, colors[i % colors.length], rnd(i) * 2);
  }

  // soft ground
  const ground = ctx.createLinearGradient(0, 330, 0, 512);
  ground.addColorStop(0, "#75866f");
  ground.addColorStop(1, "#354a39");
  ctx.fillStyle = ground;
  ctx.fillRect(0, 340, 512, 172);

  // dappled sunlight
  for (let i = 0; i < 70; i++) {
    const x = rnd(i + 110) * 560 - 20;
    const y = 335 + rnd(i + 190) * 170;
    ellipse(x, y, 5 + rnd(i + 230) * 18, 2 + rnd(i + 270) * 6, `rgba(205,218,158,${.07 + rnd(i + 300) * .14})`, rnd(i) * 3);
  }

  // dinosaur shadow behind bird
  ellipse(276, 407, 166, 34, "rgba(20,35,25,.38)");

  // dinosaur tail behind
  const dinoGrad = ctx.createLinearGradient(170, 180, 365, 390);
  dinoGrad.addColorStop(0, "#1b3e32");
  dinoGrad.addColorStop(.45, "#2f6043");
  dinoGrad.addColorStop(1, "#17362d");
  path([[173,326],[190,286],[231,264],[299,270],[360,316],[401,365],[350,375],[287,349],[230,351]], dinoGrad, "#17332a", 2);

  // dinosaur long neck
  path([[286,292],[275,251],[278,206],[267,165],[267,121],[285,93],[314,91],[335,112],[329,143],[316,171],[321,214],[337,263],[331,306]], dinoGrad, "#16342c", 2);
  // neck highlight
  path([[290,265],[288,218],[286,180],[279,145],[286,112],[300,103],[306,126],[298,158],[304,210],[314,259]], "rgba(91,125,77,.35)");

  // dinosaur head and snout
  path([[281,103],[265,92],[242,91],[223,102],[201,101],[191,91],[180,96],[190,112],[211,119],[231,119],[247,133],[271,137],[291,127]], "#2b5940", "#17342c", 2);
  ellipse(244, 106, 3.5, 3.5, "#0c201d");
  ellipse(243, 105, 1, 1, "#b7c792");
  line(194, 108, 218, 108, "#152f27", 1);
  line(208, 114, 228, 115, "#456b48", 1);
  // horns / brow
  path([[273,101],[265,84],[277,96]], "#446b47");
  path([[286,101],[289,80],[295,99]], "#446b47");

  // dinosaur body and legs
  path([[260,270],[216,259],[184,279],[173,320],[190,357],[231,373],[302,372],[350,348],[347,305],[318,276]], dinoGrad, "#16332a", 2);
  path([[206,344],[220,346],[220,416],[207,438],[187,438],[194,421]], "#214a38", "#142f28", 2);
  path([[296,346],[315,340],[329,414],[319,438],[297,438],[305,414]], "#214a38", "#142f28", 2);
  // claws
  path([[187,433],[209,433],[219,441],[194,442],[181,438]], "#304f36");
  path([[298,433],[320,431],[331,441],[304,442]], "#304f36");

  // dinosaur scales
  for (let i = 0; i < 180; i++) {
    const x = 185 + rnd(i * 2.1) * 170;
    const y = 267 + rnd(i * 2.7 + 3) * 106;
    if (x < 180 || x > 350 || y > 372) continue;
    const size = 1.5 + rnd(i + 9) * 2.5;
    ellipse(x, y, size * 1.4, size, rnd(i + 4) > .55 ? "rgba(105,139,83,.28)" : "rgba(10,42,32,.28)", rnd(i));
  }

  // foreground foliage
  for (let i = 0; i < 32; i++) {
    const x = rnd(i + 400) * 560 - 24;
    const y = 420 + rnd(i + 430) * 90;
    ellipse(x, y, 12 + rnd(i) * 18, 4 + rnd(i + 2) * 8, "rgba(35,72,44,.55)", rnd(i) * 2);
  }

  // bird ground shadow
  ellipse(350, 474, 102, 19, "rgba(18,35,25,.42)");

  // bird body
  const birdGrad = ctx.createRadialGradient(365, 345, 12, 360, 390, 105);
  birdGrad.addColorStop(0, "#ffffff");
  birdGrad.addColorStop(.72, "#f3f5ee");
  birdGrad.addColorStop(1, "#c7d0c7");
  ellipse(361, 383, 74, 91, birdGrad, -.18);
  // folded wing
  path([[347,315],[312,334],[302,381],[321,424],[365,441],[395,420],[383,366]], "#e3e9e3", "#c1cbc4", 1);
  for (let i = 0; i < 16; i++) {
    line(317 + i * 3.2, 350 + i * 2.5, 346 + i * 2.7, 414 + i * .8, "rgba(145,159,151,.42)", 1);
  }

  // long neck
  const neckGrad = ctx.createLinearGradient(270, 110, 380, 330);
  neckGrad.addColorStop(0, "#fafcf7");
  neckGrad.addColorStop(.5, "#e8eee9");
  neckGrad.addColorStop(1, "#cbd5cc");
  path([[335,326],[322,290],[316,250],[319,210],[332,170],[329,132],[345,105],[369,108],[376,128],[363,157],[358,204],[367,252],[384,306],[376,337]], neckGrad, "#c4cec7", 1);
  // neck subtle contour
  path([[348,111],[358,135],[348,176],[344,221],[351,272],[365,312]], "rgba(255,255,255,.55)");

  // bird head
  ellipse(351, 101, 31, 28, "#f8faf5", -.12);
  // beak
  path([[376,103],[419,111],[378,119],[365,112]], "#b58a55", "#765c3e", 1);
  path([[376,112],[419,111],[378,117]], "#d1a976");
  // eye
  ellipse(364, 96, 4.8, 4.8, "#202c26");
  ellipse(365.5, 94.5, 1.5, 1.5, "#ffffff");
  // crown feather detail
  for (let i = 0; i < 18; i++) {
    const a = -2.85 + i * .11;
    line(350, 88, 350 + Math.cos(a) * (13 + rnd(i) * 10), 88 + Math.sin(a) * (13 + rnd(i + 8) * 10), "rgba(174,187,180,.65)", 1);
  }

  // layered breast feathers
  for (let i = 0; i < 48; i++) {
    const x = 322 + rnd(i + 500) * 75;
    const y = 329 + rnd(i + 570) * 94;
    const rr = 5 + rnd(i + 610) * 8;
    ctx.beginPath();
    ctx.moveTo(x - rr, y);
    ctx.quadraticCurveTo(x, y + rr * .9, x + rr, y);
    ctx.quadraticCurveTo(x, y + rr * .35, x - rr, y);
    ctx.strokeStyle = `rgba(174,187,180,${.25 + rnd(i) * .25})`;
    ctx.lineWidth = .8;
    ctx.stroke();
  }

  // legs and feet
  line(346, 444, 343, 478, "#806f56", 3);
  line(382, 443, 386, 476, "#806f56", 3);
  line(343, 477, 327, 482, "#75634b", 2);
  line(343, 477, 350, 484, "#75634b", 2);
  line(343, 477, 338, 485, "#75634b", 2);
  line(386, 476, 373, 482, "#75634b", 2);
  line(386, 476, 393, 484, "#75634b", 2);
  line(386, 476, 381, 485, "#75634b", 2);

  // foreground grasses
  for (let i = 0; i < 35; i++) {
    const x = rnd(i + 700) * 512;
    const y = 495 + rnd(i + 720) * 18;
    line(x, y, x - 5 + rnd(i) * 10, y - 18 - rnd(i + 2) * 24, `rgba(34,72,43,${.45 + rnd(i) * .35})`, 1);
  }
}