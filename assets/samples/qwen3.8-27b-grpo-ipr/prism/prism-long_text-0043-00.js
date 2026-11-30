async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function poly(points, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function rect(x, y, w, h, fill, stroke, lw = 1) {
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.strokeRect(x, y, w, h); }
  }
  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function line(x1, y1, x2, y2, color, lw = 1) {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
  }

  // Sky and distant Montmartre atmosphere
  const sky = ctx.createLinearGradient(0, 0, 0, 280);
  sky.addColorStop(0, "#b8d9e8");
  sky.addColorStop(1, "#e8e4d8");
  rect(0, 0, W, 280, sky);

  // distant buildings left
  poly([[0,72],[42,62],[78,78],[78,245],[0,260]], "#d8d0c2");
  rect(0, 92, 12, 105, "#a89e91");
  rect(18, 82, 18, 115, "#b5aa9b");
  rect(43, 88, 15, 110, "#c3b8a8");
  for (let y = 100; y < 190; y += 22) {
    rect(4, y, 8, 13, "#66717a");
    rect(23, y - 5, 9, 14, "#59666d");
    rect(47, y, 8, 13, "#68747a");
  }

  // distant buildings right
  poly([[390,55],[512,38],[512,270],[382,245]], "#c9c0b2");
  poly([[420,70],[512,58],[512,250],[414,240]], "#e0d8ca");
  for (let x = 425; x < 510; x += 22) {
    rect(x, 82, 12, 20, "#68747a");
    rect(x, 115, 12, 20, "#718087");
    rect(x, 150, 12, 20, "#68747a");
    rect(x, 185, 12, 20, "#718087");
  }
  line(405, 62, 405, 245, "#8e8578", 2);
  line(455, 57, 455, 248, "#a19788", 2);

  // Main restaurant building shadow and facade
  poly([[108,48],[354,38],[378,282],[91,292]], "#aaa398");
  poly([[116,42],[347,35],[365,278],[103,286]], "#f5f3ea", "#b5b0a5", 1);

  // facade subtle vertical aging
  for (let i = 0; i < 22; i++) {
    const x = 112 + i * 11;
    line(x, 50, x + rnd(-2,2), 275, "rgba(180,175,165,.18)", rnd(.3,1));
  }

  // roof edge
  poly([[108,43],[347,34],[354,42],[112,51]], "#d4d0c5", "#8e8a82", 1);
  line(112, 51, 352, 42, "#77736c", 2);

  // upper floor windows
  function upperWindow(x, y, w, h) {
    rect(x-3, y-3, w+6, h+6, "#d8d5cc", "#8e8a82", 1);
    rect(x, y, w, h, "#526d78", "#fff", 2);
    rect(x+3, y+3, w-6, h-6, "#7895a0");
    line(x+w/2, y, x+w/2, y+h, "#e8e5dc", 2);
    line(x, y+h/2, x+w, y+h/2, "#e8e5dc", 2);
    // reflections
    poly([[x+4,y+4],[x+w/2-2,y+4],[x+5,y+h-5]], "rgba(220,240,240,.25)");
    // flower box
    rect(x-5, y+h+2, w+10, 9, "#8b3028", "#632018", 1);
    rect(x-3, y+h+3, w+6, 3, "#b84a35");
    for (let i = 0; i < 14; i++) {
      const fx = x - 2 + i * (w+4)/13;
      const fy = y+h-1 + rnd(-5,2);
      ellipse(fx, fy, 2.5, 2.5, i%3 ? "#c92e27" : "#e04432");
      line(fx, fy+2, fx+rnd(-2,2), y+h+4, "#3e7038", 1);
    }
  }
  upperWindow(139, 66, 48, 57);
  upperWindow(252, 61, 48, 57);

  // French flag on left window
  line(132, 72, 132, 119, "#555", 1);
  poly([[133,73],[151,75],[151,91],[133,89]], "#fff");
  rect(133, 73, 6, 16, "#234c88");
  rect(145, 74, 6, 16, "#d8342e");

  // floor divisions
  line(111, 137, 354, 129, "#c5c0b5", 2);
  line(108, 207, 361, 199, "#c5c0b5", 2);

  // LE CONSULAT sign
  poly([[126,145],[337,139],[340,169],[128,176]], "#faf9f2", "#9b968d", 1);
  ctx.save();
  ctx.translate(232, 158);
  ctx.rotate(-0.03);
  ctx.font = "bold 17px Georgia, serif";
  ctx.textAlign = "center";
  ctx.fillStyle = "#8e2020";
  ctx.shadowColor = "rgba(0,0,0,.35)";
  ctx.shadowOffsetX = 2; ctx.shadowOffsetY = 2;
  ctx.fillText("LE CONSULAT", 0, 6);
  ctx.restore();

  // first floor windows with red awnings
  function lowerWindow(x, y, w, h) {
    rect(x-3, y-3, w+6, h+6, "#d1cec5", "#88847c", 1);
    rect(x, y, w, h, "#4a6872", "#fff", 2);
    line(x+w/2, y, x+w/2, y+h, "#e8e5dc", 2);
    line(x, y+h*.55, x+w, y+h*.55, "#e8e5dc", 2);
    poly([[x-7,y-2],[x+w+7,y-2],[x+w+2,y+10],[x-2,y+10]], "#b52c27", "#76201c", 1);
    for (let i=0;i<5;i++) line(x-4+i*(w+8)/4, y, x-2+i*(w+8)/4, y+9, "#e05a45", 1);
  }
  lowerWindow(128, 181, 52, 57);
  lowerWindow(278, 176, 52, 57);

  // logo between windows
  rect(218, 184, 34, 34, "#f5f0e5", "#8e2020", 2);
  rect(221, 187, 28, 28, "#c62e28");
  ctx.save();
  ctx.translate(235, 201);
  ctx.rotate(Math.PI/4);
  rect(-8, -8, 16, 16, "#f5f0e5");
  ctx.restore();
  ctx.fillStyle = "#c62e28";
  ctx.font = "bold 7px serif";
  ctx.textAlign = "center";
  ctx.fillText("LC", 235, 204);

  // ground floor dark interior
  poly([[108,238],[360,230],[367,294],[101,306]], "#302f2c");
  rect(119, 247, 67, 48, "#4a4038");
  rect(202, 244, 62, 48, "#4a4038");
  rect(282, 240, 67, 48, "#4a4038");
  // warm interior glows
  ellipse(151, 263, 12, 15, "rgba(235,170,70,.35)");
  ellipse(235, 260, 12, 15, "rgba(235,170,70,.3)");
  ellipse(315, 257, 12, 15, "rgba(235,170,70,.3)");

  // large striped awning
  poly([[91,224],[365,215],[389,252],[105,267]], "#f0ede3", "#6e6a62", 1);
  const stripes = [
    [[94,225],[119,224],[132,263],[108,265]],
    [[143,223],[169,222],[178,260],[151,262]],
    [[193,221],[219,220],[225,258],[199,259]],
    [[243,219],[269,218],[273,256],[247,257]],
    [[293,217],[319,216],[320,254],[294,255]],
    [[343,215],[365,215],[382,250],[354,252]]
  ];
  stripes.forEach(p => poly(p, "#16807c"));
  // valance
  poly([[105,263],[389,248],[389,263],[108,280]], "#f3efe5", "#716d65", 1);
  for (let x = 112; x < 385; x += 28) {
    poly([[x,263],[x+14,262],[x+14,270],[x+2,271]], "#c8322c");
  }
  ctx.font = "bold 8px Georgia, serif";
  ctx.fillStyle = "#3b3a35";
  ctx.textAlign = "center";
  ctx.save();
  ctx.translate(247, 264);
  ctx.rotate(-0.05);
  ctx.fillText("RESTAURANT  •  LE CONSULAT", 0, 4);
  ctx.restore();

  // pavement base
  poly([[0,285],[105,278],[389,263],[512,278],[512,512],[0,512]], "#9b968c");
  // curb
  poly([[0,318],[108,302],[390,287],[512,302],[512,321],[390,307],[108,322],[0,338]], "#d2ccc0", "#77736c", 1);

  // cobblestones perspective
  for (let row = 0; row < 14; row++) {
    const y = 320 + row * row * 1.15;
    const scale = 0.5 + row * 0.09;
    const count = Math.floor(512 / (18 * scale));
    for (let i = -1; i < count; i++) {
      const x = i * 22 * scale + (row % 2 ? 10 * scale : 0);
      const ww = 17 * scale, hh = 7 * scale;
      ctx.beginPath();
      ctx.ellipse(x + 10*scale, y, ww/2, hh/2, 0, 0, Math.PI*2);
      ctx.fillStyle = row % 3 === 0 ? "#aaa49a" : (row % 3 === 1 ? "#8e8980" : "#b5afa4");
      ctx.fill();
      ctx.strokeStyle = "rgba(75,72,67,.35)";
      ctx.lineWidth = .6;
      ctx.stroke();
    }
  }

  // red parasol right
  line(421, 278, 421, 390, "#4a4038", 3);
  ellipse(421, 280, 57, 13, "#a52622", "#70201c", 1);
  poly([[364,280],[421,247],[478,280],[421,286]], "#c9342d", "#76201c", 1);
  line(421, 248, 421, 282, "#76201c", 1);
  line(365, 280, 421, 282, "#e05a48", 1);
  line(477, 280, 421, 282, "#e05a48", 1);

  // tables
  function table(x, y, s) {
    ellipse(x, y, 18*s, 5*s, "#3b3028", "#241d18", 1);
    ellipse(x, y-2*s, 16*s, 4*s, "#c8b8a0");
    line(x, y, x-3*s, y+34*s, "#3a3029", 2*s);
    line(x-3*s, y+34*s, x-13*s, y+39*s, "#3a3029", 2*s);
    line(x-3*s, y+34*s, x+9*s, y+39*s, "#3a3029", 2*s);
  }
  table(157, 318, 1);
  table(252, 307, .9);
  table(340, 310, .85);
  table(421, 326, .9);

  // chairs
  function chair(x, y, s, flip=1) {
    ctx.strokeStyle = "#4a3025"; ctx.lineWidth = 2*s;
    ctx.beginPath();
    ctx.arc(x, y, 9*s, Math.PI, 0);
    ctx.lineTo(x+9*s, y+17*s);
    ctx.moveTo(x-9*s, y); ctx.lineTo(x-7*s, y+20*s);
    ctx.stroke();
    for(let i=-5;i<=5;i+=5) line(x+i*s, y+1*s, x+(i+flip*2)*s, y+14*s, "#6b4630", s);
    line(x-7*s,y+19*s,x-10*s,y+31*s,"#4a3025",2*s);
    line(x+7*s,y+19*s,x+10*s,y+31*s,"#4a3025",2*s);
  }
  chair(132,326,1,-1); chair(181,326,1,1);
  chair(228,316,.9,-1); chair(276,316,.9,1);
  chair(318,320,.85,-1); chair(361,320,.85,1);
  chair(397,337,.85,-1); chair(445,337,.85,1);

  // people seated
  function person(x, y, s, shirt, hair) {
    ellipse(x, y-14*s, 5*s, 6*s, "#d99d78");
    ellipse(x, y-17*s, 5*s, 3*s, hair);
    poly([[x-6*s,y-8*s],[x+6*s,y-8*s],[x+9*s,y+10*s],[x-8*s,y+10*s]], shirt);
    line(x-4*s,y+9*s,x-8*s,y+20*s,"#343b42",3*s);
    line(x+4*s,y+9*s,x+8*s,y+20*s,"#343b42",3*s);
    line(x+5*s,y-4*s,x+12*s,y+4*s,"#d99d78",2*s);
  }
  person(151, 311, .8, "#d8c5a8", "#4a3025");
  person(247, 300, .75, "#3e7180", "#2b2420");
  person(337, 303, .72, "#e0e0d5", "#6b4430");
  person(417, 320, .75, "#b84b38", "#30251f");

  // standing pedestrians background
  function pedestrian(x, y, s, coat) {
    ellipse(x, y-22*s, 4*s, 5*s, "#c98d6d");
    ellipse(x, y-25*s, 4*s, 2*s, "#3a2c25");
    poly([[x-5*s,y-16*s],[x+5*s,y-16*s],[x+7*s,y+2*s],[x-6*s,y+2*s]], coat);
    line(x-2*s,y+2*s,x-5*s,y+15*s,"#292d31",2*s);
    line(x+2*s,y+2*s,x+5*s,y+15*s,"#292d31",2*s);
  }
  pedestrian(82, 302, .7, "#536878");
  pedestrian(390, 292, .65, "#704c3e");
  pedestrian(475, 300, .75, "#4d5550");
  pedestrian(55, 325, .8, "#a0503d");

  // foreground bollards
  function bollard(x, y, s) {
    ellipse(x, y, 9*s, 4*s, "#77736b");
    poly([[x-7*s,y-2*s],[x-6*s,y-25*s],[x+6*s,y-25*s],[x+7*s,y-2*s]], "#d8d2c5", "#88837a", 1);
    ellipse(x, y-25*s, 6*s, 3*s, "#e5dfd3", "#88837a", 1);
    line(x-5*s,y-18*s,x+5*s,y-18*s,"#aaa398",1);
  }
  bollard(38, 438, 1.15);
  bollard(91, 414, .95);
  bollard(454, 414, 1);
  bollard(493, 447, 1.2);

  // foreground warm sunlight
  const glow = ctx.createLinearGradient(0, 0, 512, 512);
  glow.addColorStop(0, "rgba(255,240,200,.12)");
  glow.addColorStop(1, "rgba(255,180,100,0)");
  rect(0, 0, 512, 512, glow);

  // fine film grain
  for (let i = 0; i < 2200; i++) {
    ctx.fillStyle = Math.random() > .5 ? "rgba(255,255,255,.035)" : "rgba(30,25,20,.025)";
    ctx.fillRect(Math.random()*512, Math.random()*512, 1, 1);
  }
}