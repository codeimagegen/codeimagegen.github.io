async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.replaceChildren(canvas);
  stage.style.background = "#fff";
  const c = canvas.getContext("2d");
  c.scale(3, 3);

  let seed = 47219;
  const random = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const between = (a, b) => a + random() * (b - a);
  const ink = "#252525";

  c.fillStyle = "#fff";
  c.fillRect(0, 0, 512, 512);
  c.lineCap = "round";
  c.lineJoin = "round";

  function line(x, y, X, Y, width = .55, color = ink, rough = .32) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x + between(-rough, rough), y + between(-rough, rough));
    c.lineTo((x + X) / 2 + between(-rough, rough), (y + Y) / 2 + between(-rough, rough));
    c.lineTo(X + between(-rough, rough), Y + between(-rough, rough));
    c.stroke();
  }
  function path(points, fill, width = .7, color = ink, close = true) {
    c.beginPath();
    points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    if (close) c.closePath();
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (width) {
      c.lineWidth = width;
      c.strokeStyle = color;
      c.stroke();
    }
  }
  function rect(x, y, w, h, fill = "#fff", width = .6) {
    path([[x, y], [x + w, y], [x + w, y + h], [x, y + h]], fill, width);
  }
  function ellipse(x, y, rx, ry, fill, width = .5, color = ink) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    c.strokeStyle = color;
    c.lineWidth = width;
    c.stroke();
  }
  function clipPoly(p, fn) {
    c.save();
    c.beginPath();
    p.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
    c.closePath();
    c.clip();
    fn();
    c.restore();
  }
  function hatch(p, spacing = 4, color = "#888", width = .28, direction = 1) {
    clipPoly(p, () => {
      for (let x = -500; x < 900; x += spacing)
        line(x, 0, x + direction * 512, 512, width, color, .15);
    });
  }

  // Pale, loosely described trees behind the architecture.
  function tree(cx, cy, size, flip) {
    const ground = 410;
    c.strokeStyle = "#888";
    c.lineWidth = .48;
    const trunk = cx + flip * 7;
    path([[trunk - 3, ground], [cx - 2, cy + size * .6], [cx + 1, cy + 12],
          [cx + 4, cy + size * .6], [trunk + 4, ground]], "#fff", .5, "#777");
    for (let i = 0; i < 22; i++) {
      const y = between(cy + 20, cy + size * 1.35);
      const side = i % 2 ? 1 : -1;
      const endX = cx + side * between(16, size * .62);
      const endY = y - between(10, 40);
      line(cx + (ground - y) * .008, y + 26, endX, endY, .4, "#929292");
      line(endX, endY, endX + side * between(3, 14), endY - 13, .3, "#aaa");
    }
    for (let i = 0; i < 155; i++) {
      const a = random() * Math.PI * 2;
      const r = Math.sqrt(random());
      const x = cx + Math.cos(a) * size * .77 * r;
      const y = cy + size * .54 + Math.sin(a) * size * .86 * r;
      c.beginPath();
      c.moveTo(x, y);
      for (let j = 0; j < 8; j++) {
        const t = j * .7;
        c.lineTo(x + j * 1.3 + Math.sin(t * 3) * 2.3, y + Math.sin(t) * 4 + between(-2, 2));
      }
      c.strokeStyle = i % 4 ? "#b0b0b0" : "#858585";
      c.lineWidth = between(.25, .48);
      c.stroke();
    }
  }
  tree(49, 191, 66, -1);
  tree(463, 176, 74, 1);

  // Ground and distant planting.
  line(19, 408, 492, 408, .45, "#999");
  for (let i = 0; i < 95; i++) {
    const x = between(15, 499), y = between(405, 432);
    line(x, y, x + between(2, 13), y + between(-1, 1), .28, "#aaa");
  }

  // Brick chimneys, standing behind the ridge.
  function chimney(x) {
    rect(x, 115, 19, 47, "#f8f8f8", .8);
    rect(x - 2, 111, 23, 5, "#fff", .7);
    rect(x - 3, 108, 25, 3, "#eee", .8);
    for (let y = 121, row = 0; y < 160; y += 6, row++) {
      line(x, y, x + 19, y, .35, "#777");
      for (let X = x + (row % 2 ? 4 : 10); X < x + 19; X += 11)
        line(X, y - 6, X, y, .3, "#777");
    }
    hatch([[x + 15, 116], [x + 19, 116], [x + 19, 159], [x + 15, 159]], 2.5, "#777");
  }
  chimney(122);
  chimney(371);

  // Main roof: shingle courses are individually staggered.
  const roof = [[108, 150], [403, 150], [447, 224], [65, 224]];
  path(roof, "#f5f5f5", 1);
  clipPoly(roof, () => {
    for (let row = 0; row < 12; row++) {
      const y = 151 + row * 6.25;
      line(65, y, 449, y, .44, "#626262", .25);
      line(65, y + 1.1, 449, y + 1.1, .2, "#aaa");
      const w = 12 + row * .38;
      for (let x = 54 + (row % 2) * w / 2; x < 455; x += w) {
        line(x, y, x - 2, y + 5.9, .36, "#808080");
        if (random() < .44)
          line(x + 2, y + 4.7, x + w - 3, y + 4.7, .25, "#999");
        if (random() < .16)
          line(x + 4, y + 1.8, x + w - 4, y + 3.4, .24, "#aaa");
      }
    }
  });
  line(107, 147.7, 404, 147.7, 1);
  line(106, 150, 65, 224, 1.1);
  line(405, 150, 447, 224, 1.1);

  // Clapboard facade and masonry plinth.
  rect(87, 229, 338, 174, "#fff", .9);
  rect(87, 398, 338, 18, "#eee", .7);
  for (let y = 402, row = 0; y < 416; y += 5, row++) {
    line(88, y, 424, y, .4, "#888");
    for (let x = 89 + (row % 2) * 13; x < 424; x += 26)
      line(x, y, x, y + 4.5, .35, "#999");
  }
  for (let y = 236; y < 398; y += 6.1) {
    line(91, y, 421, y, .39, "#8a8a8a", .2);
    if (Math.round(y) % 3 === 0) line(92, y + .85, 420, y + .85, .18, "#bbb");
  }

  // Eave shadows and carved cornice.
  path([[72, 224], [440, 224], [429, 234], [83, 234]], "#dfdfdf", .7);
  hatch([[78, 227], [435, 227], [428, 233], [84, 233]], 2.7, "#666", .34);
  rect(75, 222, 363, 4, "#fff", .8);
  line(81, 229, 432, 229, .7);
  for (let x = 93; x < 425; x += 12) rect(x, 230, 4, 3.5, "#fafafa", .35);
  rect(88, 234, 8, 163, "#fff", .6);
  rect(416, 234, 8, 163, "#fff", .6);
  line(94, 235, 94, 396, .35);
  line(418, 235, 418, 396, .35);

  // Central front-facing gable.
  const gable = [[181, 223], [256, 131], [331, 223]];
  path(gable, "#fff", .9);
  clipPoly(gable, () => {
    for (let y = 142; y < 224; y += 6)
      line(180, y, 333, y, .39, "#999");
    hatch([[183, 221], [256, 137], [256, 143], [191, 221]], 2, "#777", .3);
  });
  path([[173, 222], [256, 120], [339, 222], [330, 222], [256, 133], [182, 222]], "#fafafa", 1);
  line(177, 221, 256, 125, .45);
  line(256, 125, 335, 221, .45);
  line(184, 220, 256, 135, .7);
  line(256, 135, 328, 220, .7);
  rect(178, 221, 156, 5, "#fff", .7);
  line(187, 228, 325, 228, 1);

  // Fanlight in the pediment.
  c.beginPath();
  c.moveTo(239, 205);
  c.lineTo(239, 190);
  c.arc(256, 190, 17, Math.PI, 0);
  c.lineTo(273, 205);
  c.closePath();
  c.fillStyle = "#fff"; c.fill();
  c.strokeStyle = ink; c.lineWidth = .8; c.stroke();
  c.beginPath();
  c.moveTo(243, 202);
  c.lineTo(243, 190);
  c.arc(256, 190, 13, Math.PI, 0);
  c.lineTo(269, 202);
  c.closePath();
  c.fillStyle = "#737373"; c.fill(); c.stroke();
  line(243, 190, 269, 190, 1, "#fff");
  line(256, 177, 256, 202, 1.2, "#fff");
  line(256, 190, 247, 181, .9, "#fff");
  line(256, 190, 265, 181, .9, "#fff");
  line(243, 197, 269, 197, .9, "#fff");
  rect(236, 205, 40, 3, "#fff", .65);

  function shutter(x, y, w, h) {
    rect(x, y, w, h, "#e6e6e6", .6);
    rect(x + 1.8, y + 2, w - 3.6, h - 4, "#f6f6f6", .35);
    for (let yy = y + 5; yy < y + h - 3; yy += 3.1) {
      line(x + 2, yy, x + w - 2, yy, .5, "#646464");
      line(x + 2.3, yy + .85, x + w - 2, yy + .85, .25, "#aaa");
    }
    line(x + 1, y + h / 2, x + w - 1, y + h / 2, 1.2);
    rect(x + 1, y + 8, 3, 1, "#333", .2);
    rect(x + 1, y + h - 8, 3, 1, "#333", .2);
  }
  function windowAt(x, y, w = 36, h = 48, shutters = true) {
    if (shutters) {
      shutter(x - 14, y + 1, 11, h);
      shutter(x + w + 3, y + 1, 11, h);
    }
    rect(x - 3, y - 3, w + 6, h + 6, "#fff", .7);
    rect(x, y, w, h, "#555", .6);
    const paneW = (w - 5) / 2;
    const paneH = (h - 6) / 3;
    for (let col = 0; col < 2; col++) {
      for (let row = 0; row < 3; row++) {
        const xx = x + 2 + col * (paneW + 1);
        const yy = y + 2 + row * (paneH + 1);
        rect(xx, yy, paneW, paneH, row === 0 ? "#777" : "#8f8f8f", .2);
        c.save();
        c.beginPath(); c.rect(xx, yy, paneW, paneH); c.clip();
        path([[xx, yy + 2], [xx + paneW, yy + 8], [xx + paneW, yy + 11], [xx, yy + 5]], "#c9c9c9", 0);
        for (let i = 0; i < 6; i++)
          line(xx + i * 3, yy, xx + i * 3 - 7, yy + paneH, .24, "#555");
        c.restore();
      }
    }
    line(x + w / 2, y + 1, x + w / 2, y + h - 1, 1.3, "#fff", 0);
    for (let i = 1; i <= 2; i++)
      line(x + 1, y + i * h / 3, x + w - 1, y + i * h / 3, 1.6, "#fff", 0);
    line(x + 1, y + h / 2, x + w - 1, y + h / 2, 2.2, "#eee", 0);
    line(x + 1, y + h / 2 + 1.3, x + w - 1, y + h / 2 + 1.3, .5);
    rect(x - 5, y + h + 3, w + 10, 3, "#fff", .7);
    line(x - 2, y - 5, x + w + 2, y - 5, .6);
    line(x + w + 4, y + 3, x + w + 4, y + h, .8, "#555");
  }
  windowAt(126, 248, 36, 47);
  windowAt(238, 248, 36, 47, false);
  windowAt(350, 248, 36, 47);
  windowAt(126, 331, 36, 48);
  windowAt(350, 331, 36, 48);

  // Entrance recess, transom and panelled door.
  rect(223, 324, 66, 75, "#666", .8);
  hatch([[224, 325], [232, 325], [232, 397], [224, 397]], 2, "#333", .5);
  rect(237, 328, 38, 70, "#fff", .7);
  rect(241, 345, 30, 53, "#565656", .7);
  rect(241, 331, 30, 11, "#777", .5);
  for (let x = 247; x < 271; x += 6) line(x, 332, x, 341, .8, "#eee");
  line(242, 336, 270, 336, .7, "#eee");
  for (let x of [244, 258]) {
    rect(x, 349, 10, 23, "#858585", .5);
    rect(x + 1.5, 351, 7, 19, "#666", .4);
    rect(x, 377, 10, 15, "#898989", .5);
    rect(x + 1.5, 379, 7, 11, "#666", .4);
  }
  ellipse(267.7, 375, 1.2, 1.3, "#fff", .5);
  for (let x of [228, 279]) {
    rect(x, 340, 5, 43, "#9c9c9c", .4);
    for (let y = 348; y < 383; y += 8) line(x, y, x + 5, y, .8, "#eee");
  }

  // Small classical portico with a pediment and slender columns.
  path([[206, 325], [256, 301], [306, 325]], "#fff", .8);
  path([[214, 323], [256, 306], [298, 323]], "#eee", .5);
  hatch([[217, 322], [256, 308], [295, 322]], 3.4, "#a0a0a0", .27);
  line(206, 325, 256, 301, 1);
  line(256, 301, 306, 325, 1);
  rect(205, 325, 102, 4, "#fff", .7);
  rect(210, 329, 92, 6, "#eee", .7);
  for (let x = 214; x < 301; x += 5) rect(x, 330, 2, 2.6, "#fff", .3);
  for (let x of [214, 289]) {
    rect(x - 3, 335, 13, 4, "#fff", .7);
    path([[x, 339], [x + 7, 339], [x + 8, 393], [x - 1, 393]], "#fff", .65);
    line(x + 5, 341, x + 6, 391, .5, "#999");
    line(x + 2, 341, x + 1, 391, .3, "#aaa");
    rect(x - 2, 393, 11, 4, "#eee", .65);
    rect(x - 4, 397, 15, 4, "#fff", .7);
  }
  function lantern(x) {
    line(x, 343, x, 349, .65);
    path([[x - 4, 351], [x, 347], [x + 4, 351]], "#333", .5);
    rect(x - 3, 351, 6, 10, "#ddd", .6);
    line(x, 352, x, 360, .5);
    path([[x - 4, 361], [x + 4, 361], [x, 364]], "#333", .4);
  }
  lantern(202);
  lantern(310);

  // Porch stairs and the garden walk.
  rect(209, 401, 94, 4, "#fff", .8);
  rect(204, 405, 104, 5, "#f4f4f4", .7);
  rect(199, 410, 114, 5, "#fff", .7);
  rect(194, 415, 124, 5, "#f5f5f5", .75);
  line(201, 413, 311, 413, .32, "#999");
  path([[216, 421], [296, 421], [343, 483], [165, 483]], "#fff", 0);
  line(216, 421, 165, 483, .65, "#666");
  line(296, 421, 343, 483, .65, "#666");
  line(211, 423, 159, 483, .3, "#aaa");
  line(301, 423, 349, 483, .3, "#aaa");
  for (let i = 0; i < 5; i++) {
    const t = (i + 1) / 5;
    const y = 421 + t * t * 62;
    const left = 216 - (y - 421) * 51 / 62;
    const right = 296 + (y - 421) * 47 / 62;
    line(left, y, right, y + between(-.7, .7), .36, "#999");
    if (i < 4) {
      const next = 421 + Math.pow((i + 2) / 5, 2) * 62;
      const x = i % 2 ? 253 : 226;
      line(x, y, x + (x - 256) * .075, next, .27, "#aaa");
    }
  }

  // Irregular ink foliage, shaded with small broken strokes.
  function shrub(cx, cy, rx, ry, density = 95) {
    const outline = [];
    for (let i = 0; i < 48; i++) {
      const a = i / 48 * Math.PI * 2;
      const r = between(.9, 1.08);
      outline.push([cx + Math.cos(a) * rx * r, cy + Math.sin(a) * ry * r]);
    }
    path(outline, "#fff", .6, "#494949");
    clipPoly(outline, () => {
      for (let i = 0; i < density; i++) {
        const x = between(cx - rx, cx + rx);
        const y = between(cy - ry, cy + ry);
        const dark = y > cy + ry * .05;
        c.beginPath();
        c.moveTo(x - 2, y + 1);
        c.lineTo(x - 1, y - 1);
        c.lineTo(x + 1, y + between(-2.5, 0));
        c.lineTo(x + 2.5, y + 1);
        c.strokeStyle = dark ? "#4c4c4c" : "#777";
        c.lineWidth = dark ? .52 : .34;
        c.stroke();
        if (dark && random() > .3)
          line(x - 1, y + 2, x + 3, y - 2, .4, "#666");
      }
      for (let i = 0; i < rx * 1.3; i++) {
        const x = between(cx - rx, cx + rx), y = between(cy + ry * .45, cy + ry);
        line(x, y, x + 4, y - 5, .5, "#555");
      }
    });
  }

  // Low beds leave the central approach open.
  path([[57, 413], [181, 407], [192, 422], [73, 432], [44, 425]], "#f5f5f5", .5, "#999");
  path([[331, 409], [455, 413], [471, 425], [439, 432], [320, 422]], "#f5f5f5", .5, "#999");
  for (let side of [0, 1]) {
    for (let i = 0; i < 6; i++) {
      let x = 78 + i * 21;
      if (side) x = 512 - x;
      shrub(x, 405 + between(-3, 2), between(15, 20), between(10, 15), 105);
    }
  }
  shrub(65, 393, 20, 24, 165);
  shrub(447, 393, 20, 24, 165);

  // Evergreen accents at the corners.
  function evergreen(x, y, h) {
    path([[x, y - h], [x - 4, y - h + 15], [x - 8, y - h + 30],
          [x - 12, y - 13], [x - 11, y], [x + 11, y], [x + 13, y - 12],
          [x + 7, y - h + 24], [x + 4, y - h + 10]], "#fff", .6);
    for (let i = 0; i < 160; i++) {
      const t = random();
      const yy = y - h + t * h;
      const xx = x + between(-1, 1) * (2 + t * 10);
      line(xx, yy, xx + between(-3, 3), yy + between(1, 4), .43, i % 3 ? "#666" : "#333");
    }
  }
  evergreen(94, 401, 53);
  evergreen(418, 401, 53);
  shrub(102, 412, 19, 9, 70);
  shrub(410, 412, 19, 9, 70);

  // Flower heads, edging stones, and fine lawn marks.
  for (let i = 0; i < 43; i++) {
    let x = between(54, 188);
    if (i % 2) x = 512 - x;
    const y = between(418, 429);
    ellipse(x, y, between(1.5, 3.2), between(.8, 1.8), "#fff", .35, "#777");
  }
  for (let i = 0; i < 260; i++) {
    const x = between(24, 488), y = between(427, 477);
    const half = 42 + (y - 421) * .85;
    if (Math.abs(x - 256) < half + 8) continue;
    if (random() < (y - 415) / 90) continue;
    line(x, y, x + between(2, 6), y + between(-.6, .6), .27, "#999");
    if (i % 4 === 0) {
      line(x + 2, y, x + 1, y - 2.5, .3, "#888");
      line(x + 2, y, x + 4, y - 2, .3, "#888");
    }
  }
  for (let i = 0; i < 26; i++) {
    let x = between(70, 188);
    if (i % 2) x = 512 - x;
    const y = between(397, 411);
    line(x, y + 7, x + between(-2, 2), y - 3, .36, "#555");
    ellipse(x, y - 3, 1.5, 1.1, "#fff", .4);
  }

  // A few imperfect duplicate construction strokes keep the drawing handmade.
  line(66, 225.5, 172, 225.5, .3, "#777", .65);
  line(340, 225.5, 447, 225.5, .3, "#777", .65);
  line(85.7, 238, 85.7, 350, .3, "#999", .5);
  line(426.2, 238, 426.2, 350, .3, "#999", .5);
  line(174, 219, 254, 120, .25, "#888", .65);
  line(258, 121, 340, 222, .25, "#888", .65);

  // Almost imperceptible paper grain.
  for (let i = 0; i < 11500; i++) {
    c.fillStyle = `rgba(0,0,0,${between(.012, .035)})`;
    const s = between(.12, .35);
    c.fillRect(random() * 512, random() * 512, s, s);
  }
}