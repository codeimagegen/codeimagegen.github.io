async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#fbfaf7;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  const W = 512, H = 512;
  const ink = "#171717", light = "#4b4b4b", paper = "#fbfaf7";

  function line(points, width = 1, color = ink, alpha = 1) {
    c.save();
    c.globalAlpha = alpha;
    c.strokeStyle = color;
    c.lineWidth = width;
    c.lineJoin = "round";
    c.lineCap = "round";
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.stroke();
    c.restore();
  }
  function rect(x, y, w, h, fill = null, stroke = ink, width = 1) {
    c.save();
    if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.strokeRect(x, y, w, h); }
    c.restore();
  }
  function poly(points, fill = null, stroke = ink, width = 1) {
    c.save();
    c.beginPath();
    points.forEach((p, i) => i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    c.restore();
  }
  function circle(x, y, r, fill = null, stroke = ink, width = 1) {
    c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }
  function sketchLine(points, passes = 2) {
    for (let j = 0; j < passes; j++) {
      const dx = (Math.random() - .5) * .65;
      const dy = (Math.random() - .5) * .65;
      line(points.map(p => [p[0] + dx + Math.sin(p[1]) * .12, p[1] + dy]), 0.45 + j * .22, light, .55 - j * .12);
    }
  }
  function hatch(x, y, w, h, gap = 8, angle = -Math.PI / 4, color = light, width = .55, alpha = .65) {
    c.save();
    c.strokeStyle = color; c.lineWidth = width; c.globalAlpha = alpha;
    c.beginPath();
    for (let i = -h; i < w + h; i += gap) {
      c.moveTo(x + i, y);
      c.lineTo(x + i + h, y + h);
    }
    c.stroke(); c.restore();
  }
  function window(x, y, w, h) {
    rect(x, y, w, h, "#f8f8f4", ink, 1.25);
    rect(x + 3, y + 3, w - 6, h - 6, null, light, .7);
    line([[x + w / 2, y + 2], [x + w / 2, y + h - 2]], 1);
    line([[x + 2, y + h * .54], [x + w - 2, y + h * .54]], 1);
    line([[x + 1, y - 5], [x + w - 1, y - 5]], 1.4);
    line([[x + 1, y + h + 5], [x + w - 1, y + h + 5]], 1.7);
    hatch(x + 3, y + 4, w - 6, h - 8, 8, -.7, light, .32, .2);
  }
  function shrub(x, y, r) {
    c.save();
    c.strokeStyle = ink; c.lineWidth = 1.1;
    c.beginPath();
    c.moveTo(x - r, y + r * .2);
    c.quadraticCurveTo(x - r * 1.1, y - r * .3, x - r * .6, y - r * .15);
    c.quadraticCurveTo(x - r * .3, y - r, x, y - r * .45);
    c.quadraticCurveTo(x + r * .25, y - r * 1.1, x + r * .55, y - r * .45);
    c.quadraticCurveTo(x + r * 1.15, y - r * .6, x + r * .9, y + r * .2);
    c.quadraticCurveTo(x + r * .45, y + r * .65, x - r * .2, y + r * .55);
    c.closePath(); c.stroke();
    for (let i = 0; i < 8; i++) {
      const a = Math.random() * Math.PI * 2, rr = Math.random() * r * .6;
      line([[x + Math.cos(a) * rr, y + Math.sin(a) * rr], [x + Math.cos(a) * (rr + 4), y + Math.sin(a) * (rr + 4)]], .55, light, .65);
    }
    c.restore();
  }

  c.fillStyle = paper;
  c.fillRect(0, 0, W, H);

  // faint architectural drafting border
  rect(9, 9, 494, 494, null, light, .55);
  rect(14, 14, 484, 484, null, light, .28);

  // ground and subtle perspective lines
  line([[18, 443], [494, 443]], 1.2);
  line([[77, 443], [54, 493]], .45, light, .6);
  line([[135, 443], [120, 493]], .4, light, .55);
  line([[384, 443], [404, 493]], .4, light, .55);
  line([[458, 443], [483, 493]], .45, light, .6);
  for (let x = 25; x < 490; x += 19) {
    line([[x, 461 + Math.sin(x) * 2], [x + 9, 460 + Math.sin(x) * 2]], .35, light, .38);
  }

  // house cast shadow
  poly([[79,430],[441,430],[470,462],[60,462]], "#ecece8", light, .45);
  for (let i = 0; i < 13; i++) line([[80 + i * 24, 440], [95 + i * 24, 456]], .35, light, .25);

  // main building mass
  poly([[79,213],[434,213],[434,426],[79,426]], "#f7f7f2", ink, 1.5);
  sketchLine([[79,213],[434,213],[434,426],[79,426]], 2);
  hatch(80, 214, 353, 212, 12, -.72, light, .32, .12);

  // roof and gable
  poly([[67,217],[256,116],[446,217]], "#f5f5f1", ink, 2);
  poly([[87,210],[256,126],[427,210]], null, light, .65);
  poly([[256,116],[256,206],[199,206],[174,206],[256,116]], "#f9f9f5", light, .8);
  // chimney
  poly([[365,103],[387,113],[387,178],[365,178]], "#f5f5f1", ink, 1.2);
  line([[364,104],[389,114]], 1.5);
  line([[369,115],[383,121]], .65, light);
  for (let y = 124; y < 173; y += 8) line([[366, y], [386, y + 3]], .32, light, .5);
  hatch(68, 184, 178, 31, 7, -.9, light, .55, .7);
  hatch(276, 160, 165, 53, 7, -.9, light, .55, .65);
  // roof outline emphasis
  line([[66,218],[256,115],[447,218]], 2);
  line([[78,211],[256,121],[436,212]], .65, light);

  // facade divisions and corner trim
  line([[79,212],[79,426]], 1.8);
  line([[434,212],[434,426]], 1.8);
  line([[256,206],[256,426]], .65, light);
  line([[92,214],[421,214]], .5, light);
  line([[81,421],[433,421]], 2.1);
  line([[73,429],[441,429]], 1.5);
  line([[67,432],[447,432]], .45, light);

  // central gable pediment
  poly([[205,204],[256,165],[307,204]], "#f8f8f4", ink, 1.4);
  line([[213,201],[256,172],[299,201]], .55, light);
  line([[218,204],[294,204]], .5, light);

  // upper windows
  window(121, 238, 53, 45);
  window(338, 238, 53, 45);
  // lower windows
  window(105, 317, 67, 58);
  window(340, 317, 67, 58);

  // central entrance surround
  rect(220, 296, 72, 121, "#f7f7f2", ink, 1.7);
  rect(227, 302, 58, 115, null, light, .6);
  // door
  rect(231, 325, 50, 92, "#ecece7", ink, 1.1);
  rect(237, 333, 38, 84, null, light, .55);
  line([[256,331],[256,416]], .65);
  // door panels and hardware
  rect(241,341,29,22,null,light,.45);
  rect(241,369,29,39,null,light,.45);
  circle(280,374,1.7,ink,null);
  // fanlight
  c.save();
  c.fillStyle = "#eeeDE8"; c.beginPath(); c.moveTo(230,323); c.lineTo(230,309);
  c.arc(256,309,26,Math.PI,0); c.lineTo(281,323); c.closePath(); c.fill(); c.stroke();
  c.restore();
  for (let i = -18; i <= 18; i += 9) line([[256,311],[256+i,323]], .5, light);
  line([[225,324],[287,324]], 1.5);
  // entrance steps
  poly([[211,417],[301,417],[314,428],[198,428]], "#f2f2ed", ink, 1);
  line([[202,428],[310,428]], 1.3);
  line([[196,434],[316,434]], .65);
  line([[199,439],[312,439]], .35, light);

  // porch roof / entry canopy
  poly([[204,297],[308,297],[321,308],[192,308]], "#f5f5f0", ink, 1.35);
  hatch(202,298,106,10,5,-.8,light,.42,.65);
  line([[193,308],[320,308]], 1.4);
  line([[211,309],[211,322]], .7);
  line([[301,309],[301,322]], .7);

  // foundation masonry
  for (let x = 88; x < 425; x += 22) {
    line([[x,433],[x + 12,440]], .35, light, .55);
  }

  // landscaping: walkway
  poly([[225,439],[287,439],[328,497],[178,497]], "#f0f0eb", light, .7);
  for (let y = 452; y < 496; y += 13) {
    const t = (y - 439) / 58;
    line([[225 - 46*t, y], [287 + 41*t, y]], .4, light, .5);
  }
  // bushes and trees
  shrub(62, 425, 25); shrub(447, 421, 28);
  shrub(100, 430, 16); shrub(407, 430, 18);
  // small ornamental plants
  for (const [x,y] of [[86,410],[116,414],[397,410],[421,415]]) {
    line([[x,y+22],[x,y]], .7);
    line([[x,y+12],[x-6,y+7]], .6); line([[x,y+16],[x+6,y+10]], .6);
    circle(x-5,y+8,3); circle(x+5,y+11,3); circle(x,y+5,3);
  }
  // distant shrub silhouettes
  c.save(); c.globalAlpha = .45; c.strokeStyle = light; c.lineWidth = .7;
  for (let x = 20; x < 500; x += 18) {
    const yy = 442 - Math.sin(x * .08) * 3;
    c.beginPath(); c.arc(x, yy, 9, Math.PI, 0); c.stroke();
  } c.restore();

  // title block
  line([[23,480],[191,480]], .45, light);
  c.fillStyle = "#242424";
  c.font = "italic 10px Georgia, serif";
  c.fillText("RESIDENCE — FRONT ELEVATION", 24, 474);
  c.font = "8px Georgia, serif";
  c.fillText("SCALE  1:50", 421, 474);
  c.fillText("DRAWN BY HAND", 421, 482);
  circle(468,475,5,null,light,.7);
  line([[468,470],[468,480]],.5,light);
  line([[463,475],[473,475]],.5,light);

  // fine paper grain
  c.save();
  c.globalAlpha = .08;
  for (let i = 0; i < 4200; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    c.fillStyle = Math.random() > .5 ? "#888" : "#fff";
    c.fillRect(x, y, .35, .35);
  }
  c.restore();
}