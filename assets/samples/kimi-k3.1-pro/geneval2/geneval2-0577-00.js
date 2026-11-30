async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#211c27";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "display:block;width:512px;height:512px";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "Five antique clocks behind a burning stone candle balanced on a purple koala");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";

  let seed = 0x4b4f414c;
  function rnd() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = seed;
    t = Math.imul(t ^ t >>> 15, t | 1);
    t ^= t + Math.imul(t ^ t >>> 7, t | 61);
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const pick = a => a[(rnd() * a.length) | 0];

  function circle(x, y, r) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
  }
  function ellipse(x, y, rx, ry) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  }
  function radial(x0, y0, r0, x1, y1, r1, stops) {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    for (const [p, c] of stops) g.addColorStop(p, c);
    return g;
  }
  function linear(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [p, c] of stops) g.addColorStop(p, c);
    return g;
  }

  // Dim, lightly mottled plaster wall.
  ctx.fillStyle = linear(0, 0, 0, 512, [
    [0, "#403743"], [0.48, "#302a35"], [1, "#19171f"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = radial(235, 112, 8, 250, 185, 345, [
    [0, "rgba(176,145,143,.29)"],
    [.42, "rgba(118,96,113,.14)"],
    [1, "rgba(16,13,22,0)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.filter = "blur(18px)";
  for (let i = 0; i < 34; i++) {
    const x = rnd() * 512, y = rnd() * 440;
    ctx.fillStyle = rnd() > .48 ? "rgba(211,190,180,.018)" : "rgba(0,0,0,.035)";
    ellipse(x, y, 16 + rnd() * 48, 9 + rnd() * 28);
    ctx.fill();
  }
  ctx.restore();

  // Fine wall grain.
  const grain = document.createElement("canvas");
  grain.width = grain.height = 256;
  const gx = grain.getContext("2d");
  const image = gx.createImageData(256, 256);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 80 + rnd() * 175;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 25;
  }
  gx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = .36;
  ctx.drawImage(grain, 0, 0, 512, 512);
  ctx.restore();

  function drawClock(c) {
    const {x, y, r, rot, h, m, s} = c;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);

    ctx.save();
    ctx.shadowColor = "rgba(5,3,8,.72)";
    ctx.shadowBlur = 15;
    ctx.shadowOffsetX = 3;
    ctx.shadowOffsetY = 8;
    circle(0, 0, r + 3);
    ctx.fillStyle = "#17131a";
    ctx.fill();
    ctx.restore();

    circle(0, 0, r + 2);
    ctx.fillStyle = linear(-r, -r, r, r, [
      [0, "#dec990"], [.12, "#8e7348"], [.3, "#4b3a2b"],
      [.52, "#b59a62"], [.7, "#5d472e"], [.88, "#c5aa70"], [1, "#49372b"]
    ]);
    ctx.fill();

    circle(0, 0, r - 2);
    ctx.strokeStyle = "rgba(255,232,170,.55)";
    ctx.lineWidth = 1.1;
    ctx.stroke();
    circle(0, 0, r - 5);
    ctx.strokeStyle = "rgba(40,28,20,.8)";
    ctx.lineWidth = 2;
    ctx.stroke();

    circle(0, 0, r - 8);
    ctx.fillStyle = radial(-r * .27, -r * .32, 1, 0, 0, r, [
      [0, "#eee5cb"], [.55, "#d4c9ad"], [.84, "#b4a78c"], [1, "#887a65"]
    ]);
    ctx.fill();

    // Age stains on the clock faces.
    ctx.save();
    circle(0, 0, r - 9);
    ctx.clip();
    for (let i = 0; i < 95; i++) {
      const a = rnd() * Math.PI * 2, d = Math.sqrt(rnd()) * (r - 10);
      ctx.fillStyle = `rgba(83,59,37,${.015 + rnd() * .04})`;
      circle(Math.cos(a) * d, Math.sin(a) * d, .3 + rnd() * 1.4);
      ctx.fill();
    }
    ctx.restore();

    for (let i = 0; i < 60; i++) {
      const a = i * Math.PI / 30 - Math.PI / 2;
      const major = i % 5 === 0;
      const ro = r - 11;
      const ri = ro - (major ? 5.2 : 2.4);
      ctx.beginPath();
      ctx.moveTo(Math.cos(a) * ri, Math.sin(a) * ri);
      ctx.lineTo(Math.cos(a) * ro, Math.sin(a) * ro);
      ctx.strokeStyle = major ? "#443b31" : "rgba(65,54,43,.65)";
      ctx.lineWidth = major ? 1.25 : .55;
      ctx.stroke();
    }

    ctx.fillStyle = "#39332c";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.font = `${Math.max(7, r * .165)}px Georgia,serif`;
    for (let n = 1; n <= 12; n++) {
      const a = n * Math.PI / 6 - Math.PI / 2;
      const d = r - 20;
      ctx.fillText(String(n), Math.cos(a) * d, Math.sin(a) * d + .4);
    }

    function hand(angle, length, width, color) {
      ctx.save();
      ctx.rotate(angle);
      ctx.shadowColor = "rgba(20,15,12,.45)";
      ctx.shadowBlur = 1.5;
      ctx.shadowOffsetY = 1;
      ctx.beginPath();
      ctx.moveTo(-width * .55, r * .1);
      ctx.lineTo(-width, -length * .55);
      ctx.lineTo(0, -length);
      ctx.lineTo(width, -length * .55);
      ctx.lineTo(width * .55, r * .1);
      ctx.closePath();
      ctx.fillStyle = color;
      ctx.fill();
      ctx.restore();
    }

    hand(((h % 12) + m / 60) * Math.PI / 6, r * .46, 2.15, "#302c29");
    hand(m * Math.PI / 30, r * .66, 1.45, "#292725");
    ctx.save();
    ctx.rotate(s * Math.PI / 30);
    ctx.beginPath();
    ctx.moveTo(0, r * .16);
    ctx.lineTo(0, -r * .7);
    ctx.strokeStyle = "#8a4937";
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.restore();

    circle(0, 0, 3.1);
    ctx.fillStyle = radial(-1, -1, 0, 0, 0, 3.2, [
      [0, "#e2c47d"], [.45, "#80643c"], [1, "#30261e"]
    ]);
    ctx.fill();

    // Convex glass and a narrow reflected window.
    ctx.save();
    circle(0, 0, r - 8);
    ctx.clip();
    const sheen = linear(-r, -r, r * .35, r * .35, [
      [0, "rgba(255,255,246,.25)"],
      [.32, "rgba(255,255,246,.07)"],
      [.5, "rgba(255,255,255,0)"]
    ]);
    ctx.fillStyle = sheen;
    ctx.beginPath();
    ctx.moveTo(-r, -r);
    ctx.lineTo(r * .28, -r);
    ctx.lineTo(-r * .18, r * .15);
    ctx.lineTo(-r, r * .42);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.arc(-r * .12, -r * .08, r * .7, Math.PI * 1.07, Math.PI * 1.55);
    ctx.strokeStyle = "rgba(255,255,248,.2)";
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.restore();

    circle(0, 0, r - 7.5);
    ctx.strokeStyle = "rgba(255,244,208,.32)";
    ctx.lineWidth = .8;
    ctx.stroke();
    ctx.restore();
  }

  const clocks = [
    {x: 81, y: 161, r: 48, rot: -.13, h: 10, m: 8, s: 34},
    {x: 431, y: 161, r: 48, rot: .13, h: 7, m: 22, s: 12},
    {x: 164, y: 99, r: 52, rot: -.055, h: 2, m: 41, s: 48},
    {x: 348, y: 99, r: 52, rot: .055, h: 4, m: 14, s: 22},
    {x: 256, y: 61, r: 50, rot: .012, h: 11, m: 54, s: 6}
  ];
  clocks.forEach(drawClock);

  // Soft shadow beneath the cropped, seated figure.
  ctx.save();
  ctx.filter = "blur(13px)";
  ellipse(260, 502, 139, 28);
  ctx.fillStyle = "rgba(4,3,8,.62)";
  ctx.fill();
  ctx.restore();

  // Body and forearms.
  const body = new Path2D();
  body.moveTo(126, 512);
  body.bezierCurveTo(127, 461, 143, 416, 181, 394);
  body.bezierCurveTo(210, 376, 302, 375, 334, 397);
  body.bezierCurveTo(372, 422, 388, 464, 389, 512);
  body.closePath();
  ctx.fillStyle = radial(211, 406, 10, 259, 468, 175, [
    [0, "#80608e"], [.43, "#60466e"], [.8, "#403149"], [1, "#2d2638"]
  ]);
  ctx.fill(body);

  ctx.save();
  ctx.clip(body);
  const bodyFur = ["#b18abe", "#9471a4", "#745584", "#513d61", "#c09ac6"];
  for (let i = 0; i < 2400; i++) {
    const x = 122 + rnd() * 272, y = 388 + rnd() * 130;
    ctx.strokeStyle = pick(bodyFur);
    ctx.globalAlpha = .08 + rnd() * .2;
    ctx.lineWidth = .35 + rnd() * .7;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + (rnd() - .5) * 2, y + 2, x + (x - 256) * .008, y + 3 + rnd() * 4);
    ctx.stroke();
  }
  ctx.restore();

  for (const side of [-1, 1]) {
    const x = side < 0 ? 153 : 359;
    ctx.save();
    ctx.translate(x, 458);
    ctx.rotate(side * .15);
    ellipse(0, 0, 34, 66);
    ctx.fillStyle = linear(-25, -55, 25, 55, side < 0 ? [
      [0, "#826192"], [.55, "#5c426b"], [1, "#382c44"]
    ] : [
      [0, "#6d507c"], [.55, "#4c3959"], [1, "#302738"]
    ]);
    ctx.fill();
    ctx.restore();
  }

  function drawEar(cx, cy, side) {
    ctx.save();
    ctx.shadowColor = "rgba(7,4,12,.55)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 6;
    ellipse(cx, cy, 62, 69);
    ctx.fillStyle = "#3d2e48";
    ctx.fill();
    ctx.restore();

    // Loose silver-violet guard hairs around the silhouette.
    for (let i = 0; i < 470; i++) {
      const a = rnd() * Math.PI * 2;
      const start = .82 + rnd() * .17;
      const len = 2 + rnd() * 8;
      const x = cx + Math.cos(a) * 60 * start;
      const y = cy + Math.sin(a) * 67 * start;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(
        x + Math.cos(a) * len * .55 + (rnd() - .5) * 2,
        y + Math.sin(a) * len * .55,
        x + Math.cos(a) * len,
        y + Math.sin(a) * len
      );
      ctx.strokeStyle = pick(["#ad8db5", "#81628f", "#614970", "#c0a2c2"]);
      ctx.globalAlpha = .25 + rnd() * .42;
      ctx.lineWidth = .45 + rnd() * .8;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;

    ellipse(cx, cy, 60, 67);
    ctx.fillStyle = radial(cx - 19, cy - 24, 3, cx, cy, 75, [
      [0, "#9b78a7"], [.35, "#755681"], [.75, "#503b5e"], [1, "#372b42"]
    ]);
    ctx.fill();

    ellipse(cx + side * 2, cy + 7, 42, 47);
    ctx.fillStyle = radial(cx - 12, cy - 10, 2, cx, cy + 9, 52, [
      [0, "#b294b2"], [.32, "#8e6d91"], [.72, "#60485f"], [1, "#3b303f"]
    ]);
    ctx.fill();

    ctx.save();
    ellipse(cx + side * 2, cy + 7, 41, 46);
    ctx.clip();
    for (let i = 0; i < 950; i++) {
      const x = cx - 46 + rnd() * 92, y = cy - 44 + rnd() * 98;
      const a = Math.atan2(y - cy, x - cx);
      const len = 1.5 + rnd() * 4;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(a) * len * .45, y + 1.5 + Math.abs(Math.sin(a)) * len);
      ctx.strokeStyle = pick(["#d0b7cc", "#b095b3", "#80637f", "#5a445d"]);
      ctx.globalAlpha = .1 + rnd() * .25;
      ctx.lineWidth = .4 + rnd() * .55;
      ctx.stroke();
    }
    ctx.restore();
    ctx.globalAlpha = 1;

    ctx.beginPath();
    ctx.ellipse(cx, cy + 5, 48, 54, 0, Math.PI * 1.08, Math.PI * 1.83);
    ctx.strokeStyle = "rgba(222,195,220,.18)";
    ctx.lineWidth = 2;
    ctx.stroke();
  }

  drawEar(151, 305, -1);
  drawEar(361, 305, 1);

  // Fine fur projecting beyond the head.
  for (let i = 0; i < 760; i++) {
    const a = rnd() * Math.PI * 2;
    const x = 256 + Math.cos(a) * (96 + rnd() * 7);
    const y = 340 + Math.sin(a) * (99 + rnd() * 7);
    const len = 1.5 + rnd() * 6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + Math.cos(a) * len * .6 + (rnd() - .5),
      y + Math.sin(a) * len * .6,
      x + Math.cos(a) * len,
      y + Math.sin(a) * len
    );
    ctx.strokeStyle = pick(["#b590c0", "#8d6b9d", "#694c79", "#c1a1c7"]);
    ctx.globalAlpha = .22 + rnd() * .4;
    ctx.lineWidth = .4 + rnd() * .65;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  const head = new Path2D();
  head.moveTo(256, 235);
  head.bezierCurveTo(207, 231, 174, 257, 161, 302);
  head.bezierCurveTo(146, 346, 159, 393, 193, 421);
  head.bezierCurveTo(216, 442, 239, 448, 260, 447);
  head.bezierCurveTo(294, 448, 326, 432, 345, 405);
  head.bezierCurveTo(369, 371, 372, 329, 354, 291);
  head.bezierCurveTo(336, 253, 303, 234, 256, 235);
  head.closePath();

  ctx.fillStyle = radial(216, 272, 6, 260, 346, 150, [
    [0, "#ad87ba"], [.28, "#9370a3"], [.58, "#775784"],
    [.83, "#58405f"], [1, "#3e3048"]
  ]);
  ctx.fill(head);

  ctx.save();
  ctx.clip(head);
  const furColors = ["#d0acd4", "#b691c1", "#9a76aa", "#7e5c90", "#60466f", "#493650"];
  for (let i = 0; i < 5100; i++) {
    const x = 150 + rnd() * 220, y = 231 + rnd() * 220;
    const side = (x - 256) / 110;
    const len = 1.2 + rnd() * 4.2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(
      x + side * 1.1 + (rnd() - .5),
      y + len * .5,
      x + side * 1.8 + (rnd() - .5) * 1.4,
      y + len
    );
    ctx.strokeStyle = pick(furColors);
    ctx.globalAlpha = .07 + rnd() * .22;
    ctx.lineWidth = .3 + rnd() * .65;
    ctx.stroke();
  }

  // Broad directional lighting over the fur.
  ctx.globalAlpha = 1;
  ctx.fillStyle = radial(204, 260, 0, 216, 283, 117, [
    [0, "rgba(239,204,235,.16)"], [.6, "rgba(216,179,220,.035)"], [1, "rgba(255,255,255,0)"]
  ]);
  ctx.fillRect(145, 225, 230, 230);
  ctx.fillStyle = linear(290, 0, 374, 0, [
    [0, "rgba(29,20,38,0)"], [1, "rgba(24,18,32,.28)"]
  ]);
  ctx.fillRect(280, 230, 100, 220);
  ctx.restore();

  // Slightly lighter cheek fur.
  for (const [x, y, rx, ry] of [[202, 366, 48, 52], [313, 366, 45, 51]]) {
    ellipse(x, y, rx, ry);
    ctx.fillStyle = radial(x - 13, y - 16, 1, x, y, rx, [
      [0, "rgba(195,157,201,.43)"], [.55, "rgba(164,127,176,.2)"], [1, "rgba(120,86,134,0)"]
    ]);
    ctx.fill();
  }

  // Eye sockets and sleepy, glossy eyes.
  for (const [x, flip] of [[207, -1], [305, 1]]) {
    ellipse(x, 325, 29, 23);
    ctx.fillStyle = radial(x - 5, 319, 1, x, 326, 30, [
      [0, "rgba(67,45,74,.6)"], [.65, "rgba(72,48,78,.28)"], [1, "rgba(72,48,78,0)"]
    ]);
    ctx.fill();

    ctx.save();
    ctx.shadowColor = "rgba(22,14,28,.65)";
    ctx.shadowBlur = 4;
    ellipse(x, 326, 9.4, 11.2);
    ctx.fillStyle = "#17151c";
    ctx.fill();
    ctx.restore();

    ellipse(x - 1.5, 325, 5.5, 7.4);
    ctx.fillStyle = radial(x - 3, 321, 0, x, 326, 8, [
      [0, "#625263"], [.38, "#28232d"], [1, "#0c0c11"]
    ]);
    ctx.fill();
    circle(x - 3.2, 321.5, 2.1);
    ctx.fillStyle = "rgba(255,248,240,.88)";
    ctx.fill();
    circle(x + 2.1, 329.2, .75);
    ctx.fillStyle = "rgba(220,196,223,.48)";
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(x - 13, 317);
    ctx.quadraticCurveTo(x, 309 + (flip > 0 ? 1 : 0), x + 13, 317);
    ctx.strokeStyle = "rgba(70,47,76,.65)";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(x - 11, 315);
    ctx.quadraticCurveTo(x, 311, x + 10, 315);
    ctx.strokeStyle = "rgba(211,170,213,.22)";
    ctx.lineWidth = .8;
    ctx.stroke();
  }

  // Muzzle: two soft, fur-covered lobes and a small chin.
  ellipse(256, 405, 43, 24);
  ctx.fillStyle = radial(241, 393, 0, 256, 408, 50, [
    [0, "rgba(192,159,195,.52)"], [.65, "rgba(151,117,160,.22)"], [1, "rgba(100,73,112,0)"]
  ]);
  ctx.fill();
  for (const x of [228, 284]) {
    ellipse(x, 376, 39, 34);
    ctx.fillStyle = radial(x - 10, 361, 1, x, 377, 43, [
      [0, "rgba(202,173,203,.68)"], [.5, "rgba(177,143,184,.45)"], [1, "rgba(127,94,139,0)"]
    ]);
    ctx.fill();
  }

  for (let i = 0; i < 520; i++) {
    const x = 199 + rnd() * 114, y = 349 + rnd() * 68;
    const dx = (x - 256) * .025;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + dx, y + 1.5 + rnd() * 2.5);
    ctx.strokeStyle = pick(["#dbc2d8", "#bda0bf", "#9e7fa7"]);
    ctx.globalAlpha = .08 + rnd() * .18;
    ctx.lineWidth = .4;
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // Large leathery koala nose.
  const nose = new Path2D();
  nose.moveTo(256, 296);
  nose.bezierCurveTo(232, 294, 218, 307, 218, 329);
  nose.bezierCurveTo(217, 351, 226, 372, 243, 380);
  nose.bezierCurveTo(251, 384, 262, 384, 271, 380);
  nose.bezierCurveTo(288, 371, 296, 350, 294, 328);
  nose.bezierCurveTo(292, 307, 279, 296, 256, 296);
  nose.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(25,15,30,.5)";
  ctx.shadowBlur = 7;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = linear(220, 300, 291, 378, [
    [0, "#625064"], [.2, "#493b4d"], [.5, "#2d2833"], [.82, "#201d27"], [1, "#171720"]
  ]);
  ctx.fill(nose);
  ctx.restore();

  ctx.save();
  ctx.clip(nose);
  ctx.fillStyle = radial(237, 309, 0, 242, 321, 43, [
    [0, "rgba(206,176,201,.2)"], [.38, "rgba(132,105,133,.08)"], [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(214, 291, 85, 98);
  for (let i = 0; i < 570; i++) {
    const x = 216 + rnd() * 81, y = 295 + rnd() * 91;
    ctx.fillStyle = rnd() > .46 ? "rgba(210,183,204,.09)" : "rgba(0,0,0,.13)";
    ellipse(x, y, .25 + rnd() * .7, .2 + rnd() * .5);
    ctx.fill();
  }
  ctx.restore();

  ctx.beginPath();
  ctx.moveTo(232, 311);
  ctx.bezierCurveTo(239, 302, 254, 301, 263, 304);
  ctx.strokeStyle = "rgba(225,199,218,.2)";
  ctx.lineWidth = 2.2;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(225, 328);
  ctx.bezierCurveTo(224, 343, 228, 352, 232, 359);
  ctx.strokeStyle = "rgba(183,151,180,.12)";
  ctx.lineWidth = 1.3;
  ctx.stroke();

  // Philtrum and restrained mouth.
  ctx.beginPath();
  ctx.moveTo(256, 382);
  ctx.quadraticCurveTo(255, 390, 256, 394);
  ctx.strokeStyle = "rgba(54,37,59,.75)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(256, 394);
  ctx.quadraticCurveTo(242, 401, 231, 395);
  ctx.moveTo(256, 394);
  ctx.quadraticCurveTo(270, 401, 282, 394);
  ctx.strokeStyle = "rgba(57,39,61,.62)";
  ctx.lineWidth = 1.35;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(239, 408);
  ctx.quadraticCurveTo(256, 416, 274, 407);
  ctx.strokeStyle = "rgba(215,178,211,.14)";
  ctx.lineWidth = 1.1;
  ctx.stroke();

  // A few longer cheek hairs catch the light.
  for (let i = 0; i < 75; i++) {
    const side = i % 2 ? -1 : 1;
    const x = 256 + side * (57 + rnd() * 30);
    const y = 350 + rnd() * 57;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + side * 5, y + 1, x + side * (7 + rnd() * 7), y + 3 + rnd() * 3);
    ctx.strokeStyle = "rgba(208,174,211,.18)";
    ctx.lineWidth = .45;
    ctx.stroke();
  }

  // Contact shadow anchors the stone candle to the koala's crown.
  ctx.save();
  ctx.filter = "blur(5px)";
  ellipse(258, 249, 51, 12);
  ctx.fillStyle = "rgba(22,14,28,.68)";
  ctx.fill();
  ctx.restore();

  // Warm light from the flame spills onto the wall and stone.
  ctx.fillStyle = radial(256, 96, 1, 256, 99, 82, [
    [0, "rgba(255,206,117,.22)"],
    [.24, "rgba(244,166,82,.09)"],
    [1, "rgba(236,135,59,0)"]
  ]);
  ctx.fillRect(169, 14, 174, 172);

  const candleBody = new Path2D();
  candleBody.moveTo(213, 118);
  candleBody.bezierCurveTo(214, 151, 215, 214, 218, 249);
  candleBody.bezierCurveTo(231, 260, 280, 262, 295, 249);
  candleBody.bezierCurveTo(298, 208, 300, 151, 299, 118);
  candleBody.closePath();

  ctx.save();
  ctx.shadowColor = "rgba(9,6,12,.58)";
  ctx.shadowBlur = 9;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = linear(212, 0, 301, 0, [
    [0, "#55515a"], [.1, "#77727a"], [.31, "#aaa3a1"],
    [.47, "#b2aaa5"], [.65, "#888187"], [.86, "#625d67"], [1, "#45424c"]
  ]);
  ctx.fill(candleBody);
  ctx.restore();

  ctx.save();
  ctx.clip(candleBody);

  // Mineral clouds.
  ctx.filter = "blur(5px)";
  for (let i = 0; i < 45; i++) {
    const x = 211 + rnd() * 91, y = 116 + rnd() * 145;
    ctx.fillStyle = rnd() > .5 ? "rgba(232,220,205,.055)" : "rgba(39,34,43,.075)";
    ellipse(x, y, 3 + rnd() * 12, 4 + rnd() * 19);
    ctx.fill();
  }
  ctx.filter = "none";

  // Sandstone pores and flecks.
  for (let i = 0; i < 1650; i++) {
    const x = 211 + rnd() * 91, y = 115 + rnd() * 148;
    const light = rnd() > .52;
    ctx.fillStyle = light
      ? `rgba(238,225,208,${.04 + rnd() * .17})`
      : `rgba(38,32,39,${.035 + rnd() * .16})`;
    ellipse(x, y, .2 + rnd() * .85, .2 + rnd() * .65);
    ctx.fill();
  }

  // Hairline mineral fractures.
  const cracks = [
    [[224, 143], [231, 151], [228, 161], [235, 169], [232, 177]],
    [[284, 183], [277, 190], [280, 199], [273, 207]],
    [[242, 231], [247, 222], [244, 215], [250, 207]],
    [[292, 132], [285, 139], [287, 148]]
  ];
  for (const points of cracks) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = "rgba(42,36,43,.32)";
    ctx.lineWidth = .65;
    ctx.stroke();
    ctx.translate(.7, 0);
    ctx.strokeStyle = "rgba(229,216,202,.12)";
    ctx.lineWidth = .45;
    ctx.stroke();
    ctx.translate(-.7, 0);
  }

  ctx.fillStyle = linear(0, 116, 0, 260, [
    [0, "rgba(255,222,170,.09)"], [.45, "rgba(255,255,255,0)"], [1, "rgba(25,20,30,.24)"]
  ]);
  ctx.fillRect(210, 113, 94, 151);
  ctx.restore();

  // Rough hewn bottom rim.
  ctx.beginPath();
  ctx.moveTo(218, 248);
  ctx.bezierCurveTo(230, 257, 281, 260, 295, 248);
  ctx.bezierCurveTo(283, 265, 232, 264, 218, 248);
  ctx.fillStyle = "rgba(60,54,62,.45)";
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(224, 253);
  ctx.bezierCurveTo(244, 260, 276, 260, 290, 253);
  ctx.strokeStyle = "rgba(211,201,193,.2)";
  ctx.lineWidth = .8;
  ctx.stroke();

  // Top surface and recessed socket.
  ellipse(256, 118, 43, 13);
  ctx.fillStyle = radial(241, 112, 1, 256, 119, 48, [
    [0, "#c1b5a7"], [.38, "#a79e96"], [.75, "#7d7678"], [1, "#57535b"]
  ]);
  ctx.fill();
  ctx.save();
  ellipse(256, 118, 42, 12);
  ctx.clip();
  for (let i = 0; i < 270; i++) {
    const x = 212 + rnd() * 88, y = 105 + rnd() * 26;
    ctx.fillStyle = rnd() > .5 ? "rgba(238,221,197,.15)" : "rgba(42,36,40,.15)";
    circle(x, y, .2 + rnd() * .65);
    ctx.fill();
  }
  ctx.restore();

  ellipse(256, 119, 25, 6.7);
  ctx.fillStyle = radial(252, 116, 0, 256, 120, 28, [
    [0, "#706264"], [.55, "#51494e"], [1, "#8b8080"]
  ]);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(256, 117.5, 34, 9.3, 0, Math.PI * 1.08, Math.PI * 1.88);
  ctx.strokeStyle = "rgba(239,220,190,.32)";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Wick.
  ctx.beginPath();
  ctx.moveTo(257, 119);
  ctx.quadraticCurveTo(253, 112, 255, 105);
  ctx.strokeStyle = "#282027";
  ctx.lineWidth = 2.4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(255, 108);
  ctx.lineTo(255, 104);
  ctx.strokeStyle = "#d27a3e";
  ctx.lineWidth = 1;
  ctx.stroke();

  // Flame with a bright core and translucent edge.
  ctx.save();
  ctx.shadowColor = "rgba(255,155,55,.8)";
  ctx.shadowBlur = 12;
  const flame = new Path2D();
  flame.moveTo(256, 111);
  flame.bezierCurveTo(244, 106, 245, 97, 251, 88);
  flame.bezierCurveTo(254, 83, 258, 79, 258, 72);
  flame.bezierCurveTo(267, 84, 270, 94, 265, 103);
  flame.bezierCurveTo(263, 108, 260, 111, 256, 111);
  flame.closePath();
  ctx.fillStyle = radial(255, 100, 0, 256, 96, 26, [
    [0, "#fff4bf"], [.35, "#ffd474"], [.72, "#ed9144"], [1, "rgba(197,73,34,.68)"]
  ]);
  ctx.fill(flame);
  ctx.restore();

  const core = new Path2D();
  core.moveTo(256, 108);
  core.bezierCurveTo(250, 104, 252, 98, 257, 90);
  core.bezierCurveTo(262, 98, 262, 104, 256, 108);
  core.closePath();
  ctx.fillStyle = "rgba(255,252,218,.9)";
  ctx.fill(core);
  ellipse(255.5, 108, 3.2, 2.1);
  ctx.fillStyle = "rgba(99,72,105,.52)";
  ctx.fill();

  // Very subtle photographic grain and edge falloff.
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.globalAlpha = .12;
  ctx.drawImage(grain, 0, 0, 512, 512);
  ctx.restore();

  ctx.fillStyle = radial(256, 244, 155, 256, 256, 365, [
    [0, "rgba(8,5,13,0)"], [.68, "rgba(8,5,13,.05)"], [1, "rgba(7,5,12,.48)"]
  ]);
  ctx.fillRect(0, 0, 512, 512);
}