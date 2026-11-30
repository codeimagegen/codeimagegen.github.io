async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 87421;
    return () => ((s = (s * 16807) % 2147483647) / 2147483647);
  })();

  function poly(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function rect(x, y, w, h, fill, stroke, lw = 1) {
    ctx.fillStyle = fill;
    ctx.fillRect(x, y, w, h);
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); }
  }
  function ellipse(x, y, rx, ry, fill, stroke) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function line(x1, y1, x2, y2, color, lw = 1) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
  }
  function text(t, x, y, size, color, font = "Arial", align = "left") {
    ctx.font = `${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(t, x, y);
  }

  // Sky and distant Montmartre atmosphere
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#9fc8dc");
  sky.addColorStop(1, "#e8dfcf");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Background buildings left
  poly([[0,72],[58,61],[82,91],[82,292],[0,326]], "#b9a99a");
  poly([[0,82],[48,72],[67,96],[67,108],[0,120]], "#81776f");
  for (let y = 105; y < 270; y += 38) {
    for (let x = 8; x < 68; x += 25) {
      rect(x, y, 13, 22, "#53636a", "#e0d4c1", 2);
      line(x + 6, y + 1, x + 6, y + 21, "#c5b9a8", 1);
    }
  }

  // Background buildings right
  poly([[392,75],[512,48],[512,310],[420,282]], "#c8b8a4");
  poly([[405,82],[512,57],[512,73],[405,101]], "#8b776c");
  for (let y = 105; y < 260; y += 37) {
    for (let x = 425; x < 510; x += 27) {
      rect(x, y, 15, 23, "#59676b", "#e8ddc9", 2);
      line(x + 7, y + 1, x + 7, y + 22, "#d0c4b3", 1);
    }
  }

  // Distant street and pedestrians
  poly([[67,267],[420,245],[512,337],[0,365]], "#aaa39a");
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 512, y = 245 + rnd() * 75;
    ellipse(x, y, 2 + rnd() * 2, 2 + rnd() * 2, ["#383b3a","#704c3d","#d4a584","#4b5d68"][i % 4]);
    rect(x - 2, y + 2, 4, 8 + rnd() * 5, ["#2f4c62","#8b3030","#e2d4b8"][i % 3]);
  }

  // Main restaurant building shadow and facade
  poly([[105,52],[354,42],[390,282],[91,310]], "#77716b");
  poly([[116,48],[344,40],[375,282],[108,303]], "#f4f0e4", "#c9c2b5", 2);

  // subtle facade aging
  for (let i = 0; i < 90; i++) {
    const x = 118 + rnd() * 248, y = 48 + rnd() * 245;
    ctx.fillStyle = `rgba(150,135,115,${0.025 + rnd() * 0.04})`;
    ctx.fillRect(x, y, 1 + rnd() * 3, 1 + rnd() * 5);
  }

  // Roofline
  poly([[108,48],[116,34],[344,27],[354,40]], "#6d625b");
  line(116, 35, 344, 28, "#4f4843", 3);
  for (let x = 120; x < 345; x += 14) line(x, 35, x + 7, 29, "#9b9185", 1);

  // Upper floor windows
  function upperWindow(x, y, w, h) {
    rect(x - 4, y - 4, w + 8, h + 8, "#d8d2c5", "#9d968b", 1);
    rect(x, y, w, h, "#4d6872", "#f8f5ea", 3);
    line(x + w / 2, y + 1, x + w / 2, y + h - 1, "#eee9dc", 2);
    line(x + 2, y + h * .52, x + w - 2, y + h * .52, "#eee9dc", 2);
    rect(x + 5, y + 5, w * .35, h * .38, "rgba(190,220,228,.35)");
    // flower box
    rect(x - 5, y + h + 3, w + 10, 10, "#8b4434", "#633328", 1);
    for (let j = 0; j < 12; j++) {
      const fx = x - 2 + rnd() * (w + 4), fy = y + h + rnd() * 5;
      line(fx, fy + 5, fx + (rnd() - .5) * 4, fy - 5, "#3e7040", 1);
      ellipse(fx, fy - 5, 3, 2.5, ["#c92f2d","#e04435","#a92025"][j % 3]);
    }
  }
  upperWindow(143, 66, 52, 58);
  upperWindow(247, 61, 52, 57);

  // French flag
  line(137, 72, 132, 119, "#4a4039", 1.5);
  poly([[132,73],[116,78],[117,96],[132,91]], "#184d83");
  poly([[117,78],[108,80],[109,98],[117,96]], "#f4f0e3");
  poly([[109,80],[103,82],[104,99],[109,98]], "#c92f31");

  // Second floor trim and sign
  rect(116, 132, 244, 8, "#d5cec1");
  line(117, 139, 357, 132, "#b7afa3", 2);
  poly([[132,145],[337,139],[339,177],[134,184]], "#faf8ef", "#c4bdb1", 2);
  // red dimensional lettering
  text("LE CONSULAT", 236, 160, 22, "#8e2525", "Georgia", "center");
  ctx.save();
  ctx.globalAlpha = .35;
  text("LE CONSULAT", 238, 163, 22, "#541515", "Georgia", "center");
  ctx.restore();

  // Middle floor windows with individual red awnings
  function middleWindow(x, y, w, h) {
    rect(x - 4, y - 4, w + 8, h + 8, "#d6d0c4", "#a39b90", 1);
    rect(x, y, w, h, "#405b63", "#f5f1e6", 3);
    line(x + w / 2, y, x + w / 2, y + h, "#eee9dd", 2);
    line(x, y + h * .48, x + w, y + h * .48, "#eee9dd", 2);
    // awning
    poly([[x - 8, y - 10],[x + w + 8, y - 10],[x + w + 13, y + 4],[x - 13, y + 4]], "#b92e2b", "#7e2422", 1);
    for (let k = 0; k < 4; k++) {
      line(x - 5 + k * (w + 10) / 3, y - 9, x, y + 3, "rgba(255,210,180,.45)", 2);
    }
  }
  middleWindow(143, 196, 54, 55);
  middleWindow(258, 191, 54, 55);

  // logo between windows
  poly([[218,201],[247,200],[248,230],[219,231]], "#f8f4e9", "#a52625", 2);
  poly([[221,204],[244,203],[244,227],[221,228]], "#c52c2b");
  ellipse(232, 216, 7, 7, "#f5eee0");
  text("LC", 232, 217, 7, "#b52a28", "Georgia", "center");

  // Ground floor dark interior
  poly([[113,258],[370,247],[378,342],[108,365]], "#303837");
  rect(126, 270, 82, 73, "#59645f");
  rect(220, 266, 75, 75, "#515c57");
  rect(307, 261, 57, 72, "#4b5753");
  for (let i = 0; i < 5; i++) {
    ellipse(140 + i * 15, 310 + rnd() * 15, 5, 8, ["#d59a62","#e3b078"][i % 2]);
  }
  // warm interior lights
  ellipse(170, 282, 12, 7, "rgba(255,205,100,.45)");
  ellipse(258, 280, 12, 7, "rgba(255,205,100,.4)");
  ellipse(335, 278, 10, 6, "rgba(255,205,100,.4)");

  // Large striped awning
  poly([[91,247],[374,235],[391,286],[101,302]], "#eee5d2", "#6d5147", 2);
  const stripes = [
    [[94,247],[119,246],[128,299],[102,301]],
    [[145,245],[169,244],[180,296],[155,297]],
    [[195,243],[219,242],[232,293],[207,294]],
    [[245,241],[269,240],[283,290],[258,291]],
    [[295,239],[319,238],[334,287],[309,288]],
    [[345,237],[373,235],[390,283],[363,285]]
  ];
  stripes.forEach((p, i) => poly(p, i % 2 ? "#b92e2e" : "#167f78"));
  // valance
  poly([[101,294],[390,278],[390,292],[101,309]], "#f2ead8", "#755d50", 1);
  for (let x = 112; x < 380; x += 26) {
    poly([[x,294 - (x - 101) * .055],[x + 13,293 - (x - 101) * .055],[x + 12,302 - (x - 101) * .06],[x + 1,303 - (x - 101) * .06]], "#b92e2e");
  }
  text("RESTAURANT", 177, 301, 8, "#4b3b34", "Georgia");
  text("LE CONSULAT", 306, 295, 9, "#4b3b34", "Georgia");

  // Cobblestone street
  poly([[0,337],[108,326],[390,307],[512,325],[512,512],[0,512]], "#9b968c");
  for (let row = 0; row < 14; row++) {
    const y = 340 + row * 13;
    const offset = row % 2 ? 10 : 0;
    for (let x = -10 + offset; x < 520; x += 25 + rnd() * 8) {
      const ww = 18 + rnd() * 10;
      const hue = 135 + Math.floor(rnd() * 35);
      poly([[x,y],[x+ww,y-2],[x+ww+3,y+7],[x+2,y+9]], `hsl(${hue},8%,${48 + Math.floor(rnd()*12)}%)`, "rgba(80,76,70,.35)", .6);
    }
  }

  // Red parasol right
  line(414, 278, 414, 390, "#57483e", 3);
  ellipse(414, 390, 22, 5, "#514a43");
  poly([[365,286],[414,252],[466,286],[414,296]], "#c8322e", "#8d2826", 1);
  poly([[365,286],[414,296],[414,252]], "#e04a3d");
  poly([[414,252],[466,286],[414,296]], "#a92727");
  line(414, 252, 414, 295, "#8f2825", 1);

  // Tables and chairs
  function table(x, y, scale) {
    line(x, y, x - 3 * scale, y + 34 * scale, "#4a4039", 2 * scale);
    line(x, y, x + 10 * scale, y + 33 * scale, "#4a4039", 2 * scale);
    ellipse(x, y, 17 * scale, 6 * scale, "#e8dfca", "#665b50");
    ellipse(x, y - 1, 13 * scale, 4 * scale, "#f5eedb");
    // plates and drinks
    ellipse(x - 5 * scale, y - 2, 4 * scale, 2 * scale, "#fff9e8");
    rect(x + 4 * scale, y - 7 * scale, 2 * scale, 6 * scale, "#d8b45a");
  }
  function chair(x, y, s) {
    line(x, y, x - 5*s, y + 25*s, "#5b4435", 2*s);
    line(x + 10*s, y, x + 14*s, y + 25*s, "#5b4435", 2*s);
    ctx.beginPath();
    ctx.arc(x + 5*s, y - 5*s, 10*s, Math.PI, 0);
    ctx.lineTo(x + 13*s, y + 7*s);
    ctx.lineTo(x - 3*s, y + 7*s);
    ctx.closePath();
    ctx.fillStyle = "#9a7047"; ctx.fill();
    ctx.strokeStyle = "#594232"; ctx.lineWidth = 1.5*s; ctx.stroke();
    for(let i=0;i<3;i++) line(x-2*s+i*5*s,y-9*s,x+1*s+i*4*s,y+5*s,"#6d4e36",.8*s);
  }
  table(174, 347, 1);
  chair(143, 350, .9); chair(202, 344, .9);
  table(267, 350, 1.05);
  chair(232, 354, .9); chair(296, 347, .9);
  table(370, 354, .9);
  chair(340, 357, .8); chair(397, 349, .8);

  // Patrons seated
  function person(x, y, s, shirt, pants, hair) {
    ellipse(x, y - 22*s, 7*s, 8*s, "#d49a72");
    ellipse(x, y - 27*s, 7*s, 4*s, hair);
    poly([[x-8*s,y-14*s],[x+8*s,y-14*s],[x+11*s,y+7*s],[x-10*s,y+7*s]], shirt);
    line(x-4*s,y+6*s,x-9*s,y+25*s,pants,5*s);
    line(x+4*s,y+6*s,x+10*s,y+25*s,pants,5*s);
    line(x+7*s,y-10*s,x+15*s,y+2*s,"#d49a72",3*s);
  }
  person(158, 354, .8, "#d8d2bd", "#3d4a52", "#4a3328");
  person(198, 350, .8, "#4d7880", "#30353a", "#24201e");
  person(247, 355, .85, "#e0b04e", "#45404a", "#5b3b2b");
  person(286, 351, .82, "#8b3940", "#303b45", "#2b2522");
  person(351, 358, .75, "#d9d0bd", "#51463d", "#50352a");
  person(398, 351, .78, "#3f706d", "#383b40", "#29231f");

  // Foreground bollards
  function bollard(x, y, s) {
    ellipse(x, y + 28*s, 10*s, 4*s, "rgba(50,45,40,.25)");
    poly([[x-7*s,y-18*s],[x+7*s,y-18*s],[x+9*s,y+23*s],[x-9*s,y+23*s]], "#d8d2c2", "#aaa397", 1);
    ellipse(x, y - 18*s, 7*s, 3*s, "#eee9da", "#aaa397");
    line(x-5*s,y-5*s,x+6*s,y-5*s,"#b5afa3",1);
  }
  bollard(42, 443, 1.15);
  bollard(105, 421, .9);
  bollard(458, 425, 1.05);
  bollard(493, 454, 1.2);

  // Warm sunlight wash
  const glow = ctx.createRadialGradient(270, 180, 30, 270, 180, 390);
  glow.addColorStop(0, "rgba(255,244,205,.13)");
  glow.addColorStop(1, "rgba(255,244,205,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, H);

  // Fine photographic grain
  for (let i = 0; i < 2800; i++) {
    ctx.fillStyle = `rgba(${rnd() > .5 ? 255 : 30},${rnd() > .5 ? 255 : 30},${rnd() > .5 ? 255 : 30},${rnd() * .025})`;
    ctx.fillRect(rnd() * W, rnd() * H, 1, 1);
  }
}