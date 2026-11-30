async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d8d0b5;";
  const c = document.createElement("canvas");
  c.width = c.height = 1024;
  c.style.width = c.style.height = "512px";
  stage.appendChild(c);
  const x = c.getContext("2d");
  x.scale(2, 2);

  const W = 512, H = 512;
  let seed = 8271;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const rr = (a, b) => a + (b - a) * rnd();

  function path(points, fill, stroke, width = 1) {
    x.beginPath();
    x.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) x.lineTo(points[i][0], points[i][1]);
    x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = width; x.stroke(); }
  }
  function ellipse(cx, cy, rx, ry, fill, rot = 0, stroke = null, sw = 1) {
    x.save();
    x.translate(cx, cy); x.rotate(rot);
    x.beginPath(); x.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = sw; x.stroke(); }
    x.restore();
  }
  function line(points, color, width, cap = "round") {
    x.beginPath(); x.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) x.lineTo(points[i][0], points[i][1]);
    x.strokeStyle = color; x.lineWidth = width; x.lineCap = cap; x.lineJoin = "round"; x.stroke();
  }

  // atmospheric forest background
  const sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, "#91a48b");
  sky.addColorStop(.42, "#c3c49d");
  sky.addColorStop(1, "#6e7657");
  x.fillStyle = sky; x.fillRect(0, 0, W, H);

  // distant mist
  x.fillStyle = "rgba(239,239,204,.28)";
  x.fillRect(0, 160, 512, 150);

  // distant tree trunks
  for (let i = 0; i < 17; i++) {
    const tx = rr(-15, 510), tw = rr(3, 11), top = rr(35, 210);
    const g = x.createLinearGradient(tx, 0, tx + tw, 0);
    g.addColorStop(0, "rgba(48,61,42,.75)");
    g.addColorStop(.5, "rgba(113,111,70,.7)");
    g.addColorStop(1, "rgba(42,48,35,.8)");
    x.fillStyle = g;
    x.fillRect(tx, top, tw, 300);
    line([[tx + tw * .45, 175], [tx - 15, 110]], "rgba(49,55,37,.55)", rr(2, 5));
    line([[tx + tw * .4, 200], [tx + 27, 120]], "rgba(48,53,36,.55)", rr(2, 5));
  }

  // canopy clusters
  for (let i = 0; i < 115; i++) {
    const cx = rr(-20, 532), cy = rr(0, 190);
    const r = rr(12, 38);
    const colors = ["#405442", "#52684b", "#61724c", "#35493d", "#70805b", "#89906a"];
    ellipse(cx, cy, r * rr(.7, 1.5), r * rr(.55, 1), colors[(rnd() * colors.length) | 0], rr(-.5, .5));
  }

  // ground
  const ground = x.createLinearGradient(0, 290, 0, 512);
  ground.addColorStop(0, "rgba(112,118,79,.25)");
  ground.addColorStop(1, "#39483b");
  x.fillStyle = ground; x.fillRect(0, 280, 512, 232);

  // tree limbs
  line([[0, 174], [74, 153], [133, 139], [214, 116]], "#334236", 10);
  line([[512, 208], [452, 175], [414, 126]], "#394737", 12);
  line([[75, 153], [57, 85]], "#3b4936", 5);
  line([[132, 138], [172, 76]], "#3d4b38", 5);
  line([[452, 175], [482, 88]], "#3d4936", 5);

  // dinosaur cast shadow
  x.fillStyle = "rgba(24,39,30,.35)";
  ellipse(330, 425, 142, 27, "rgba(24,39,30,.35)");

  // dinosaur tail behind
  path([[345, 315], [398, 320], [474, 346], [505, 370], [471, 369], [389, 346], [324, 338]], "#294939");
  path([[344, 315], [406, 328], [473, 353], [432, 351], [356, 338]], "#47694c");
  // dinosaur body
  ellipse(343, 288, 91, 72, "#2e553d", -.08);
  ellipse(326, 274, 68, 45, "rgba(91,122,78,.35)", -.15);
  // rear legs
  path([[376, 321], [410, 323], [421, 416], [407, 452], [382, 452], [387, 413]], "#264a39");
  path([[314, 327], [344, 325], [338, 416], [319, 454], [293, 453], [300, 407]], "#315b41");
  // claws
  ellipse(402, 453, 25, 8, "#1d392e", -.08);
  ellipse(310, 455, 24, 8, "#1d392e", -.05);
  line([[401, 444], [433, 449], [438, 443]], "#193428", 3);
  line([[315, 445], [287, 454], [284, 449]], "#193428", 3);

  // dinosaur neck, long and upright
  path([[305, 258], [278, 218], [267, 168], [266, 109], [290, 73], [318, 79], [308, 124], [321, 169], [350, 225], [351, 271]], "#294e3b");
  path([[281, 219], [274, 160], [277, 111], [293, 83], [290, 130], [306, 181], [328, 244]], "#4e7652");
  // head and muzzle
  ellipse(288, 74, 38, 29, "#2d553d", -.1);
  path([[263, 76], [229, 86], [220, 97], [257, 103], [284, 94]], "#315a41");
  ellipse(224, 94, 7, 4, "#172d28");
  // eye
  ellipse(278, 68, 5, 5, "#0a1715");
  ellipse(279, 67, 1.6, 1.6, "#d6d989");
  // neck plates and skin texture
  for (let i = 0; i < 43; i++) {
    const yy = rr(92, 242), xx = 277 + rr(-9, 22) + (yy - 92) * .1;
    line([[xx, yy], [xx + rr(3, 10), yy + rr(-2, 4)]], rnd() > .5 ? "#173c31" : "#6c8b5d", rr(.45, 1.35));
  }
  for (let i = 0; i < 90; i++) {
    const xx = rr(270, 416), yy = rr(222, 352);
    if (((xx - 345) / 91) ** 2 + ((yy - 288) / 72) ** 2 < 1)
      ellipse(xx, yy, rr(.6, 2.4), rr(.45, 1.25), rnd() > .5 ? "rgba(10,37,29,.45)" : "rgba(113,143,91,.32)");
  }
  // dinosaur arm
  path([[373, 247], [404, 253], [431, 289], [422, 298], [398, 275], [365, 267]], "#294d39");
  line([[425, 290], [438, 300], [441, 293]], "#1a382b", 2);
  line([[422, 292], [433, 306], [438, 302]], "#1a382b", 2);

  // foreground dappled light
  for (let i = 0; i < 55; i++) {
    const cx = rr(0, 512), cy = rr(300, 510), rx = rr(5, 26);
    ellipse(cx, cy, rx, rr(2, 8), `rgba(211,192,117,${rr(.05,.17)})`, rr(-.6,.6));
  }

  // bird legs and feet
  line([[246, 397], [241, 478]], "#b98345", 2);
  line([[290, 391], [298, 477]], "#b98345", 2);
  line([[241, 477], [222, 483]], "#9a683c", 1.5);
  line([[241, 477], [250, 485]], "#9a683c", 1.5);
  line([[298, 477], [281, 483]], "#9a683c", 1.5);
  line([[298, 477], [307, 484]], "#9a683c", 1.5);

  // bird body
  const bodyGrad = x.createRadialGradient(260, 325, 25, 272, 350, 120);
  bodyGrad.addColorStop(0, "#ffffff");
  bodyGrad.addColorStop(.58, "#f5f5ef");
  bodyGrad.addColorStop(1, "#bfc7c0");
  ellipse(266, 342, 70, 100, bodyGrad, -.1);
  ellipse(225, 346, 33, 71, "#e4e8e2", -.38);
  // wing
  path([[246, 290], [190, 314], [198, 389], [258, 407], [286, 378], [261, 320]], "#dce2df", "#b9c2bd", 1);
  // wing feather layering
  for (let i = 0; i < 19; i++) {
    const yy = 316 + i * 4.1;
    line([[207, yy], [258, yy + rr(10, 29)]], "rgba(145,157,151,.62)", rr(.6, 1.4));
  }
  for (let i = 0; i < 15; i++) {
    line([[221 + i * 2.5, 310], [250 + i * 2, 384]], "rgba(255,255,255,.78)", .65);
  }

  // long graceful neck
  const neck = x.createLinearGradient(212, 100, 270, 315);
  neck.addColorStop(0, "#ffffff");
  neck.addColorStop(.7, "#f5f6ef");
  neck.addColorStop(1, "#d6ddd6");
  path([[215, 302], [202, 260], [205, 210], [218, 169], [218, 132], [236, 111], [253, 130], [239, 166], [237, 210], [255, 264], [274, 311], [249, 330]], neck, "#c8d0ca", 1);
  // neck feather contour
  for (let i = 0; i < 28; i++) {
    const t = i / 28;
    const yy = 141 + t * 160;
    const xx = 221 + Math.sin(t * 3.1) * 7 + t * 21;
    line([[xx - 8, yy], [xx + 10, yy + 7]], "rgba(166,177,172,.48)", .75);
  }
  // bird head
  ellipse(231, 109, 26, 25, "#fbfcf8", -.1);
  // face slight grey
  ellipse(218, 113, 15, 16, "#e4e9e5", -.15);
  // beak
  path([[209, 108], [174, 116], [208, 123], [219, 116]], "#b97538", "#814c2e", .8);
  line([[178, 116], [208, 117]], "#613d2c", .7);
  // eye
  ellipse(226, 104, 4.1, 4.1, "#151d19");
  ellipse(227, 103, 1.2, 1.2, "#ffffff");
  // head feather highlights
  for (let i = 0; i < 18; i++) {
    line([[215 + rr(-1, 10), 91 + rr(0, 34)], [236 + rr(-2, 13), 94 + rr(0, 31)]], "rgba(164,174,170,.35)", .7);
  }

  // tail feathers
  path([[295, 381], [350, 404], [319, 361], [360, 357], [303, 342]], "#e7eae4", "#b9c2bd", 1);
  path([[301, 384], [374, 415], [323, 371], [374, 382], [309, 357]], "#cfd7d2", "#aeb9b2", 1);
  for (let i = 0; i < 10; i++) line([[307, 363 + i * 2], [352, 391 + i * 3]], "rgba(133,145,140,.5)", .7);

  // crisp foreground grasses
  for (let i = 0; i < 45; i++) {
    const gx = rr(0, 512), gy = rr(472, 512);
    line([[gx, gy], [gx + rr(-10, 10), gy - rr(18, 58)]], "rgba(39,61,41,.72)", rr(.5, 1.3));
  }

  // soft vignette
  const vig = x.createRadialGradient(256, 250, 160, 256, 250, 390);
  vig.addColorStop(.6, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(18,28,21,.35)");
  x.fillStyle = vig; x.fillRect(0, 0, 512, 512);
}