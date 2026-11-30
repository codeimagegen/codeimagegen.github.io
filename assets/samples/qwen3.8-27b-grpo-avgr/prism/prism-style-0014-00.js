async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#fbfaf7;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.lineCap = "round";
  c.lineJoin = "round";

  const W = 512, H = 512;
  const ink = "#252525";
  const soft = "#555";
  const pale = "#999";

  function line(points, width = 1, color = ink, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.stroke();
    c.restore();
  }
  function poly(points, fill = null, stroke = ink, width = 1.2, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    c.restore();
  }
  function rect(x, y, w, h, fill = null, stroke = ink, width = 1.2) {
    c.save();
    if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.strokeRect(x, y, w, h); }
    c.restore();
  }
  function hatch(x, y, w, h, gap = 7, angle = -Math.PI / 4, color = pale, alpha = .42) {
    c.save();
    c.beginPath(); c.rect(x, y, w, h); c.clip();
    c.strokeStyle = color; c.lineWidth = .55; c.globalAlpha = alpha;
    for (let i = -h * 2; i < w * 2; i += gap) {
      c.beginPath();
      c.moveTo(x + i, y);
      c.lineTo(x + i + h * Math.tan(angle), y + h);
      c.stroke();
    }
    c.restore();
  }
  function window(x, y, w, h, sash = true) {
    rect(x, y, w, h, "#efeee9", ink, 1.45);
    rect(x + 4, y + 4, w - 8, h - 8, "#d8d8d2", soft, .65);
    line([[x + w / 2, y + 2], [x + w / 2, y + h - 2]], 1.1);
    line([[x + 2, y + h / 2], [x + w - 2, y + h / 2]], 1.1);
    if (sash) {
      for (let yy = y + 9; yy < y + h - 5; yy += 7)
        line([[x + 3, yy], [x + w - 3, yy]], .45, pale, .45);
    }
    line([[x - 5, y + h + 2], [x + w + 5, y + h + 2]], 1.8);
    line([[x - 3, y + h + 5], [x + w + 3, y + h + 5]], .65, pale);
  }
  function smallWindow(x, y, w, h) {
    rect(x, y, w, h, "#dfded8", ink, 1.1);
    line([[x + w / 2, y + 1], [x + w / 2, y + h - 1]], .7);
    line([[x + 1, y + h / 2], [x + w - 1, y + h / 2]], .7);
    line([[x - 4, y + h + 2], [x + w + 4, y + h + 2]], 1.4);
  }

  // paper grain and faint ruled underdrawing
  c.fillStyle = "#fbfaf7";
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 1800; i++) {
    const x = (i * 83) % W, y = (i * 47 + i * i) % H;
    c.fillStyle = `rgba(70,70,70,${0.012 + (i % 3) * .006})`;
    c.fillRect(x, y, .55, .55);
  }
  line([[22, 27], [488, 27]], .7, pale, .45);
  line([[24, 29], [486, 29]], .35, pale, .25);

  // distant trees
  function tree(x, y, r) {
    line([[x, y + r * .9], [x - 2, y + r * 1.8]], 1.2, soft);
    c.strokeStyle = soft; c.lineWidth = .8;
    c.beginPath();
    c.moveTo(x - r * .8, y + r * .75); c.quadraticCurveTo(x - r, y, x - r * .25, y - r * .55);
    c.quadraticCurveTo(x, y - r * 1.15, x + r * .55, y - r * .35);
    c.quadraticCurveTo(x + r, y + r * .3, x + r * .65, y + r * .8);
    c.stroke();
    for (let i = 0; i < 13; i++) {
      const xx = x + Math.sin(i * 2.7) * r * .6;
      const yy = y + Math.cos(i * 1.9) * r * .55;
      line([[xx, yy], [xx + 7, yy - 4]], .45, pale, .4);
    }
  }
  tree(55, 303, 27); tree(462, 294, 30); tree(82, 340, 20); tree(437, 342, 21);

  // main house body
  poly([[91, 389], [91, 208], [256, 148], [421, 208], [421, 389]], "#f7f6f1", ink, 1.65);
  hatch(94, 215, 320, 170, 13, Math.PI / 4, pale, .16);
  line([[91, 210], [256, 150], [421, 210]], 2.1);

  // side wing massing
  poly([[91, 246], [43, 267], [43, 376], [91, 389]], "#f4f3ee", ink, 1.45);
  poly([[421, 246], [470, 267], [470, 376], [421, 389]], "#f4f3ee", ink, 1.45);
  line([[43, 267], [91, 246], [421, 246], [470, 267]], 1.45);
  line([[43, 275], [91, 255], [421, 255], [470, 275]], .6, pale, .7);
  line([[43, 376], [91, 389], [421, 389], [470, 376]], 1.5);

  // steep gable
  poly([[76, 246], [256, 101], [437, 246], [421, 246], [256, 130], [92, 246]], "#eeede8", ink, 1.9);
  hatch(124, 158, 264, 85, 8, Math.PI / 3.7, pale, .22);
  line([[76, 246], [256, 101], [437, 246]], 2.1);
  line([[88, 243], [256, 112], [424, 243]], .65, soft, .7);

  // chimney
  poly([[350, 127], [374, 141], [374, 211], [350, 201]], "#f0efe9", ink, 1.3);
  line([[350, 127], [374, 141], [374, 211]], .65, pale);
  line([[347, 124], [377, 139]], 1.6);
  line([[351, 130], [374, 143]], .65, pale);

  // gable decorative timbering
  line([[256, 126], [256, 230]], 1.55);
  line([[256, 145], [220, 230]], 1.15);
  line([[256, 145], [292, 230]], 1.15);
  line([[220, 230], [292, 230]], 1.05);
  line([[208, 230], [220, 230]], 1.3);
  line([[292, 230], [304, 230]], 1.3);
  window(231, 173, 50, 53, true);

  // roof overhang and eaves
  line([[63, 249], [256, 96], [450, 249]], 3.1);
  line([[69, 253], [256, 105], [444, 253]], .8, soft, .7);
  line([[64, 248], [91, 259], [421, 259], [449, 248]], 1.7);
  line([[75, 248], [256, 107], [437, 248]], .45, pale, .55);
  for (let i = 0; i < 24; i++) {
    const t = i / 23, x1 = 72 + t * 184, y1 = 246 - t * 140;
    line([[x1, y1], [x1 + 2.5, y1 - 4]], .55, pale, .55);
  }

  // second floor windows
  window(132, 247, 61, 57);
  window(319, 247, 61, 57);
  smallWindow(72, 278, 30, 45);
  smallWindow(410, 278, 30, 45);

  // ground floor facade divisions
  line([[92, 307], [420, 307]], .7, pale, .75);
  window(132, 333, 61, 54);
  window(319, 333, 61, 54);

  // entrance porch and recess
  poly([[213, 388], [213, 294], [299, 294], [299, 388]], "#deddd7", ink, 1.55);
  rect(224, 320, 55, 68, "#b9b8b1", ink, 1.35);
  hatch(224, 320, 55, 68, 8, -Math.PI / 4, "#777", .38);
  rect(230, 324, 43, 64, "#d9d8d2", ink, 1.2);
  line([[251.5, 325], [251.5, 388]], .9);
  line([[230, 350], [273, 350]], .8);
  c.fillStyle = "#333"; c.beginPath(); c.arc(267, 356, 2, 0, Math.PI * 2); c.fill();

  // porch roof
  poly([[203, 298], [256, 268], [309, 298]], "#eeece5", ink, 1.7);
  line([[199, 299], [313, 299]], 2.2);
  line([[207, 303], [305, 303]], .7, pale);
  line([[203, 298], [256, 268], [309, 298]], .6, pale, .65);

  // porch columns
  for (const x of [215, 297]) {
    rect(x, 301, 9, 87, "#f0efe9", ink, 1.25);
    line([[x + 4.5, 305], [x + 4.5, 384]], .55, pale);
    line([[x - 3, 299], [x + 12, 299]], 1.4);
    line([[x - 3, 389], [x + 12, 389]], 1.4);
  }

  // steps
  rect(218, 389, 76, 7, "#deddd7", ink, 1);
  rect(213, 396, 86, 7, "#d6d5cf", ink, 1);
  rect(207, 403, 98, 7, "#c8c7c0", ink, 1);
  line([[210, 410], [302, 410]], 1.4);

  // foundation
  line([[43, 376], [91, 389], [421, 389], [470, 376]], 2.1);
  line([[50, 382], [91, 395], [421, 395], [463, 382]], .65, pale, .75);

  // foreground walkway
  poly([[247, 410], [272, 410], [338, 475], [169, 475]], "#e8e7e1", ink, 1.2);
  for (let y = 422; y < 470; y += 13) {
    const t = (y - 410) / 65;
    line([[247 - t * 78, y], [272 + t * 66, y]], .7, pale, .75);
  }

  // landscaping
  function shrub(x, y, rx, ry) {
    c.strokeStyle = ink; c.lineWidth = 1.15;
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2); c.stroke();
    for (let i = 0; i < 9; i++) {
      const a = i * .71;
      line([[x + Math.cos(a) * rx * .25, y + Math.sin(a) * ry * .2],
            [x + Math.cos(a) * rx * .7, y + Math.sin(a) * ry * .65]], .65, soft, .7);
    }
  }
  shrub(66, 405, 26, 14); shrub(112, 409, 28, 16); shrub(447, 405, 27, 15); shrub(399, 411, 27, 15);
  line([[28, 426], [484, 426]], 1.35);
  line([[37, 434], [476, 434]], .55, pale, .7);
  for (let x = 24; x < 490; x += 17) {
    line([[x, 427], [x + 5, 419 - (x % 4)]], .7, soft, .7);
    line([[x + 3, 428], [x - 2, 421]], .55, soft, .55);
  }

  // title block and dimensions
  c.fillStyle = ink;
  c.font = "10px Georgia, serif";
  c.fillText("TRADITIONAL RESIDENCE", 32, 48);
  c.font = "italic 8px Georgia, serif";
  c.fillText("front elevation / hand sketch", 32, 59);
  c.strokeStyle = pale; c.lineWidth = .7;
  c.beginPath(); c.moveTo(32, 493); c.lineTo(480, 493); c.stroke();
  line([[32, 489], [32, 500]], .7); line([[480, 489], [480, 500]], .7);
  line([[32, 494], [480, 494]], .5);
  c.fillStyle = soft; c.font = "8px Georgia, serif";
  c.fillText("SCALE  1 :  100", 405, 508);
  c.fillText("N", 29, 76);
  line([[32, 81], [32, 69]], .8, soft);
  line([[32, 72], [29, 76]], .8, soft);
  line([[32, 72], [35, 76]], .8, soft);
}