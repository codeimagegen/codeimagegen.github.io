async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText += ";position:relative;overflow:hidden;background:#d7c39d";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 1729;
  const r = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + r() * (b - a);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function ellipse(x, y, rx, ry, fill, rot = 0) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  }
  function path(points, fill, stroke, width = 1) {
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(...p) : c.moveTo(...p));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }
  function line(x, y, X, Y, color, w = 1) {
    c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y);
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  }
  function grad(x, y, X, Y, stops) {
    const g = c.createLinearGradient(x, y, X, Y);
    stops.forEach(s => g.addColorStop(...s));
    return g;
  }
  function radial(x, y, rad, stops) {
    const g = c.createRadialGradient(x, y, 0, x, y, rad);
    stops.forEach(s => g.addColorStop(...s));
    return g;
  }

  // Sunlit, softly receding dry-country garden.
  c.fillStyle = grad(0, 0, 0, 512, [
    [0, "#b6c4ba"], [.34, "#d8d8b9"], [.58, "#b8b489"], [1, "#c7ad7e"]
  ]);
  c.fillRect(0, 0, 512, 512);
  c.save();
  c.filter = "blur(11px)";
  for (let i = 0; i < 100; i++) {
    const x = range(-50, 570), y = range(25, 205);
    ellipse(x, y, range(14, 65), range(8, 30),
      `rgba(${Math.floor(range(65, 122))},${Math.floor(range(83, 126))},${Math.floor(range(56, 84))},${range(.08, .25)})`);
  }
  line(474, 0, 454, 225, "#6d7050", 16);
  line(461, 83, 385, 7, "#747558", 8);
  line(461, 116, 535, 34, "#747558", 9);
  c.restore();
  c.fillStyle = grad(0, 205, 0, 512, [[0, "#b9af85"], [.25, "#d6c299"], [1, "#bca074"]]);
  c.beginPath(); c.moveTo(0, 230); c.quadraticCurveTo(250, 203, 512, 230);
  c.lineTo(512, 512); c.lineTo(0, 512); c.fill();

  for (let i = 0; i < 11000; i++) {
    const x = r() * 512, y = range(220, 512), a = (y - 200) / 312;
    const v = r() > .5 ? 255 : 65;
    c.fillStyle = `rgba(${v},${v === 255 ? 237 : 54},${v === 255 ? 194 : 29},${range(.025, .12)})`;
    c.fillRect(x, y, range(.3, 1.3) * a, range(.3, .9) * a);
  }
  for (let i = 0; i < 190; i++) {
    let x = r() * 512, y = range(230, 510);
    ellipse(x, y, range(.4, 1.8), range(.2, .6), "rgba(83,66,37,.15)");
  }

  function shadow(x, y, rx, ry, alpha) {
    c.save();
    c.translate(x, y); c.scale(rx, ry);
    let g = c.createRadialGradient(0, 0, .05, 0, 0, 1);
    g.addColorStop(0, `rgba(46,36,20,${alpha})`);
    g.addColorStop(.55, `rgba(46,36,20,${alpha * .55})`);
    g.addColorStop(1, "rgba(46,36,20,0)");
    c.fillStyle = g; c.fillRect(-1, -1, 2, 2);
    c.restore();
  }

  // Three separate striped canvas folding chairs.
  function chair(cx, top, scale, tilt) {
    c.save();
    c.translate(cx, top); c.scale(scale, scale); c.rotate(tilt);
    shadow(16, 224, 67, 16, .22);
    const wood = grad(-52, 0, 51, 0, [[0, "#66513a"], [.33, "#aa8658"], [.62, "#cfaa73"], [1, "#81613e"]]);
    function beam(x, y, X, Y, w = 6) {
      c.lineCap = "round";
      line(x + 1.3, y + 1, X + 1.3, Y + 1, "#5c4c34", w + 1);
      line(x, y, X, Y, wood, w);
      line(x - 1.1, y, X - 1.1, Y, "rgba(244,217,160,.45)", 1);
    }
    beam(-46, 18, 40, 224, 6);
    beam(45, 17, -42, 224, 6);
    beam(-44, 121, -48, 222, 5);
    beam(44, 121, 48, 222, 5);
    beam(-42, 211, 43, 211, 4);
    beam(-47, -4, -40, 156, 6);
    beam(47, -4, 40, 156, 6);
    beam(-47, 1, 47, 1, 6);

    const back = [[-42, 6], [42, 6], [35, 139], [-35, 139]];
    c.save();
    path(back, "#e6dfc5"); c.clip();
    for (let i = 0; i < 9; i++) {
      const a = -42 + i * 84 / 9, b = a + 84 / 9;
      path([[a, 6], [b, 6], [b * .833, 139], [a * .833, 139]],
        i % 2 === 0 ? "#58716b" : "#e9e2c7");
    }
    c.fillStyle = grad(-42, 0, 42, 0, [
      [0, "rgba(35,44,31,.19)"], [.17, "rgba(255,255,233,.14)"],
      [.5, "rgba(255,255,233,.02)"], [.84, "rgba(30,37,26,.1)"], [1, "rgba(24,32,23,.27)"]
    ]);
    c.fillRect(-45, 4, 90, 138);
    c.fillStyle = grad(0, 6, 0, 140, [[0, "rgba(255,255,245,.13)"], [.75, "rgba(80,65,40,0)"], [1, "rgba(45,46,28,.27)"]]);
    c.fillRect(-44, 6, 88, 135);
    for (let y = 9; y < 139; y += 2) line(-43, y, 43, y, "rgba(255,255,225,.09)", .4);
    for (let x = -42; x < 42; x += 1.6) line(x, 6, x * .833, 139, "rgba(27,38,25,.065)", .45);
    c.restore();
    path(back, null, "rgba(243,232,201,.7)", 1);
    const seat = [[-35, 139], [35, 139], [47, 171], [-47, 171]];
    c.save();
    path(seat, "#e0d9bb"); c.clip();
    for (let i = 0; i < 9; i++) {
      let a = -35 + i * 70 / 9, b = a + 70 / 9;
      path([[a, 139], [b, 139], [b * 47 / 35, 171], [a * 47 / 35, 171]],
        i % 2 === 0 ? "#657c70" : "#eee4c8");
    }
    c.fillStyle = grad(0, 139, 0, 175, [[0, "rgba(28,31,20,.29)"], [1, "rgba(255,247,211,.12)"]]);
    c.fillRect(-50, 139, 100, 38);
    c.restore();
    beam(-47, 173, 47, 173, 5);
    beam(-54, 118, -43, 145, 7);
    beam(54, 118, 43, 145, 7);
    beam(-53, 119, -53, 165, 4);
    beam(53, 119, 53, 165, 4);
    for (const x of [-43, 43]) {
      ellipse(x, 156, 2.2, 2.2, "#544a38");
      ellipse(x - .5, 155.5, .8, .8, "#c2bd9a");
    }
    c.restore();
  }
  chair(76, 137, .96, -.055);
  chair(265, 126, .94, .015);
  chair(431, 142, .94, .065);

  // Broad contact shadows anchor the animal to the sandy ground.
  shadow(285, 431, 165, 34, .38);
  shadow(195, 440, 80, 15, .34);

  // Tail, curling out from the haunch.
  c.lineCap = "round";
  c.beginPath(); c.moveTo(381, 391);
  c.bezierCurveTo(425, 418, 474, 423, 471, 387);
  c.bezierCurveTo(469, 373, 459, 371, 451, 379);
  c.strokeStyle = "#967044"; c.lineWidth = 10; c.stroke();
  c.strokeStyle = "#c6a16a"; c.lineWidth = 6; c.stroke();
  ellipse(451, 380, 9, 14, "#594127", .6);
  for (let i = 0; i < 90; i++) {
    let x = range(444, 458), y = range(371, 386);
    line(x, y, x - range(1, 5), y + range(2, 9), r() < .5 ? "#4e3823" : "#85613b", .6);
  }

  function furEllipse(x, y, rx, ry, base, n, rot = 0) {
    c.save(); c.translate(x, y); c.rotate(rot);
    ellipse(0, 0, rx, ry, base);
    c.beginPath(); c.ellipse(0, 0, rx, ry, 0, 0, 7); c.clip();
    for (let i = 0; i < n; i++) {
      let X = range(-rx, rx), Y = range(-ry, ry);
      if (X * X / (rx * rx) + Y * Y / (ry * ry) > 1) continue;
      let light = clamp(.6 - Y / ry * .23 + range(-.25, .25), 0, 1);
      let R = Math.floor(131 + light * 91), G = Math.floor(92 + light * 82), B = Math.floor(49 + light * 60);
      let len = range(1.4, 5);
      line(X, Y, X + len, Y + len * .35, `rgba(${R},${G},${B},${range(.18, .55)})`, range(.35, .8));
    }
    c.restore();
  }

  furEllipse(309, 379, 110, 53,
    grad(0, 329, 0, 430, [[0, "#d4ae72"], [.4, "#c79c60"], [.75, "#b78a51"], [1, "#816039"]]), 6500, .055);
  furEllipse(370, 391, 42, 35,
    grad(0, 355, 0, 428, [[0, "#c7a066"], [.6, "#b78d54"], [1, "#957144"]]), 2300, -.15);
  furEllipse(330, 421, 60, 14, "#b48e5b", 1400);
  furEllipse(291, 431, 35, 12,
    grad(0, 418, 0, 442, [[0, "#d5b382"], [1, "#a58254"]]), 1000);
  for (let x of [272, 282, 292]) {
    c.beginPath(); c.moveTo(x, 433); c.quadraticCurveTo(x - 2, 437, x + 1, 440);
    c.strokeStyle = "rgba(101,74,44,.52)"; c.lineWidth = .9; c.stroke();
  }

  // Forelegs and weighty rounded paws.
  furEllipse(167, 397, 23, 46, grad(145, 370, 184, 420, [[0, "#ad834d"], [.5, "#d1ae77"], [1, "#997046"]]), 1800, -.11);
  furEllipse(228, 398, 25, 44, grad(207, 385, 250, 410, [[0, "#91663a"], [.45, "#d0a66b"], [1, "#b68c54"]]), 1800, -.18);
  furEllipse(158, 437, 30, 16, grad(0, 424, 0, 454, [[0, "#dfbd85"], [.7, "#c5a06c"], [1, "#98774c"]]), 1700);
  furEllipse(234, 438, 32, 16, grad(0, 423, 0, 453, [[0, "#d8b57e"], [.7, "#bd965f"], [1, "#8c6941"]]), 1700);
  for (const [x, y] of [[140, 440], [151, 442], [163, 443], [214, 441], [226, 443], [239, 443]]) {
    c.beginPath(); c.moveTo(x, y - 3); c.quadraticCurveTo(x - 2, y + 2, x, y + 8);
    c.strokeStyle = "rgba(101,75,43,.55)"; c.lineWidth = 1; c.stroke();
  }

  // Mane: individually laid, irregular, sunlit locks over a dark undercoat.
  const mx = 190, my = 314;
  ellipse(mx, my, 75, 94, radial(177, 271, 116, [
    [0, "#b68b4c"], [.4, "#9d7138"], [.75, "#68451f"], [1, "#4b331e"]
  ]), -.05);
  for (let i = 0; i < 6900; i++) {
    const a = r() * Math.PI * 2;
    const t = Math.sqrt(r());
    let X = mx + Math.cos(a) * (73 * t);
    let Y = my + Math.sin(a) * (91 * t);
    const length = range(5, 18) * (.5 + t * .6);
    const dx = Math.cos(a), dy = Math.sin(a);
    const sun = clamp(.55 - dx * .16 - dy * .26 + range(-.25, .25), 0, 1);
    const red = Math.floor(67 + sun * 137);
    const green = Math.floor(43 + sun * 111);
    const blue = Math.floor(23 + sun * 66);
    c.beginPath(); c.moveTo(X, Y);
    c.quadraticCurveTo(X + dx * length * .4 - dy * 3, Y + dy * length * .5 + dx * 3,
      X + dx * length + range(-2, 2), Y + dy * length + range(-2, 2));
    c.strokeStyle = `rgba(${red},${green},${blue},${range(.3, .85)})`;
    c.lineWidth = range(.35, 1.15); c.stroke();
  }

  // Rounded ears peeking through the mane.
  furEllipse(154, 262, 15, 19, "#b28b52", 450, -.45);
  ellipse(153, 262, 9, 12, "#5b432c", -.4);
  ellipse(153, 266, 6, 8, "#aa8a5d", -.4);
  furEllipse(226, 259, 14, 18, "#b38b53", 450, .45);
  ellipse(228, 260, 8, 11, "#63472b", .4);
  ellipse(227, 264, 5, 7, "#ad8b5b", .4);

  // Face planes.
  const face = grad(153, 267, 226, 335, [
    [0, "#e0ba7b"], [.37, "#cfa464"], [.65, "#bd8d4f"], [1, "#a1733d"]
  ]);
  c.beginPath();
  c.moveTo(164, 265);
  c.bezierCurveTo(175, 251, 207, 250, 220, 267);
  c.bezierCurveTo(232, 282, 228, 311, 219, 333);
  c.bezierCurveTo(210, 351, 177, 352, 165, 331);
  c.bezierCurveTo(156, 312, 152, 282, 164, 265);
  c.fillStyle = face; c.fill();
  c.save(); c.clip();
  for (let i = 0; i < 2600; i++) {
    const x = range(151, 233), y = range(253, 353);
    const d = (x - 191) / 43;
    line(x, y, x + d * range(.5, 2), y + range(1, 3),
      r() < .55 ? "rgba(243,208,145,.25)" : "rgba(111,75,34,.18)", range(.3, .65));
  }
  c.restore();
  ellipse(165, 310, 11, 24, radial(162, 304, 26, [[0, "rgba(237,201,137,.65)"], [1, "rgba(215,170,104,0)"]]), -.25);
  ellipse(219, 312, 10, 23, "rgba(121,81,39,.18)", .25);

  // Brow ridges and alert amber eyes.
  function eye(x, y, flip) {
    c.save(); c.translate(x, y); c.scale(flip, 1);
    c.beginPath(); c.moveTo(-11, -3);
    c.quadraticCurveTo(-2, -10, 10, -3);
    c.strokeStyle = "#b08449"; c.lineWidth = 5; c.stroke();
    c.beginPath(); c.moveTo(-10, 0);
    c.quadraticCurveTo(-1, -5, 8, -1);
    c.quadraticCurveTo(2, 6, -6, 3); c.closePath();
    c.fillStyle = "#302a1c"; c.fill();
    ellipse(-.5, .2, 4, 3.7, "#b69b52");
    ellipse(-.4, .3, 1.8, 3.3, "#211f15");
    ellipse(-1.6, -1.2, 1, .8, "#f1ead1");
    c.beginPath(); c.moveTo(-10, 0); c.quadraticCurveTo(-1, -5, 8, -1);
    c.strokeStyle = "#372c1d"; c.lineWidth = 1.6; c.stroke();
    c.beginPath(); c.moveTo(-8, 4); c.quadraticCurveTo(0, 7, 7, 2);
    c.strokeStyle = "#e4c794"; c.lineWidth = 1.6; c.stroke();
    c.restore();
  }
  eye(173, 291, 1); eye(210, 290, -1);

  c.beginPath(); c.moveTo(181, 295);
  c.bezierCurveTo(183, 304, 181, 313, 177, 319);
  c.quadraticCurveTo(191, 327, 207, 318);
  c.bezierCurveTo(201, 310, 202, 302, 201, 294);
  c.quadraticCurveTo(192, 286, 181, 295);
  c.fillStyle = grad(179, 299, 206, 315, [[0, "#cfa267"], [.5, "#dbb47b"], [1, "#b08349"]]);
  c.fill();
  for (let i = 0; i < 260; i++) {
    let x = range(183, 201), y = range(295, 316);
    line(x, y, x, y + 1.8, "rgba(247,216,159,.28)", .4);
  }

  // Pale muzzle, dark nose and chin.
  furEllipse(191, 344, 19, 11, "#c9bb95", 500);
  ellipse(191, 336, 19, 7, "#493924");
  furEllipse(177, 329, 18, 13, grad(0, 318, 0, 344, [[0, "#e4d4ac"], [1, "#b7a37b"]]), 650, .14);
  furEllipse(205, 328, 17, 13, grad(0, 317, 0, 341, [[0, "#e0cda3"], [1, "#b39a71"]]), 650, -.15);
  c.beginPath(); c.moveTo(178, 317);
  c.quadraticCurveTo(190, 311, 205, 316);
  c.quadraticCurveTo(204, 322, 194, 326);
  c.quadraticCurveTo(190, 329, 186, 324);
  c.quadraticCurveTo(180, 323, 178, 317);
  c.fillStyle = grad(0, 314, 0, 328, [[0, "#655044"], [.5, "#3e3029"], [1, "#241f1b"]]);
  c.fill();
  line(183, 316, 199, 315.7, "rgba(172,142,118,.6)", .8);
  c.beginPath(); c.moveTo(192, 325); c.lineTo(191, 334);
  c.quadraticCurveTo(181, 339, 173, 334);
  c.moveTo(191, 334); c.quadraticCurveTo(202, 338, 212, 333);
  c.strokeStyle = "#55412c"; c.lineWidth = 1.3; c.stroke();

  for (const side of [-1, 1]) {
    for (let i = 0; i < 15; i++) {
      const x = 191 + side * range(8, 23), y = range(325, 335);
      ellipse(x, y, .65, .7, "rgba(76,59,37,.62)");
    }
    for (let i = 0; i < 9; i++) {
      const x = 191 + side * range(12, 22), y = range(326, 338);
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + side * 22, y - 3, x + side * range(35, 52), y + range(-8, 10));
      c.strokeStyle = `rgba(242,231,199,${range(.35, .7)})`;
      c.lineWidth = range(.35, .65); c.stroke();
    }
  }
  // Wisps falling over the shoulders and catching the rim light.
  for (let i = 0; i < 650; i++) {
    const a = range(.25, 2.95), t = range(.82, 1.04);
    const x = mx + Math.cos(a) * 69 * t, y = my + Math.sin(a) * 85 * t;
    c.beginPath(); c.moveTo(x, y);
    c.quadraticCurveTo(x + Math.cos(a) * 4, y + 6, x + Math.cos(a) * 9, y + range(9, 19));
    c.strokeStyle = r() < .5 ? "rgba(160,116,58,.48)" : "rgba(77,51,26,.45)";
    c.lineWidth = range(.4, .9); c.stroke();
  }

  // A restrained photographic grain and warm edge falloff.
  const vignette = c.createRadialGradient(251, 250, 145, 251, 250, 363);
  vignette.addColorStop(0, "rgba(56,41,18,0)");
  vignette.addColorStop(1, "rgba(56,41,18,.18)");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 19000; i++) {
    c.fillStyle = r() > .5 ? "rgba(255,245,216,.035)" : "rgba(39,29,16,.028)";
    c.fillRect(r() * 512, r() * 512, .55, .55);
  }
}