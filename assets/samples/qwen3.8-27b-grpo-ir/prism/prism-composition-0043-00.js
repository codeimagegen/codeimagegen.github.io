async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#a8c7d2;";
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (() => {
    let s = 918273;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function poly(points, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  function ellipse(x, y, rx, ry, fill, stroke, sw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }

  // sky
  const sky = ctx.createLinearGradient(0, 0, 0, 330);
  sky.addColorStop(0, "#8fb9ce");
  sky.addColorStop(.48, "#c8dce0");
  sky.addColorStop(1, "#e4dfcc");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 360);

  // soft clouds
  ctx.save();
  ctx.globalAlpha = .65;
  ellipse(73, 75, 62, 19, "#edf0e9");
  ellipse(116, 68, 45, 24, "#f5f3eb");
  ellipse(151, 80, 56, 16, "#e8ede9");
  ellipse(388, 55, 59, 18, "#f0f1e9");
  ellipse(423, 48, 37, 20, "#faf7ec");
  ellipse(460, 63, 48, 17, "#e3e9e5");
  ctx.restore();

  // distant mountain ranges
  poly([[0,245],[42,216],[76,234],[121,182],[164,226],[205,174],[251,230],[293,185],[341,224],[392,174],[437,222],[478,190],[512,225],[512,311],[0,311]], "#80979b");
  poly([[0,267],[56,231],[92,251],[137,209],[180,247],[227,199],[274,253],[316,213],[360,247],[410,205],[458,250],[512,215],[512,317],[0,317]], "#667f80");
  // snow caps
  poly([[103,215],[121,182],[136,204],[147,196],[160,220],[139,211],[123,218]], "#d7dfd8");
  poly([[191,204],[205,174],[222,203],[233,195],[251,230],[222,215]], "#d8e0dc");
  poly([[375,205],[392,174],[413,211],[423,204],[437,222],[411,212]], "#e1e5df");

  // valley and lake
  poly([[0,286],[81,266],[145,285],[207,264],[266,284],[330,262],[405,279],[512,250],[512,385],[0,385]], "#557466");
  poly([[0,302],[83,289],[155,304],[220,286],[294,304],[365,282],[446,302],[512,284],[512,365],[0,365]], "#3e665c");
  // lake
  poly([[0,318],[80,303],[151,319],[219,305],[289,322],[359,301],[435,318],[512,299],[512,373],[0,373]], "#6d9ca0");
  const water = ctx.createLinearGradient(0, 303, 0, 370);
  water.addColorStop(0, "#91b7b4");
  water.addColorStop(.45, "#72a0a2");
  water.addColorStop(1, "#4f7b7b");
  poly([[0,318],[80,303],[151,319],[219,305],[289,322],[359,301],[435,318],[512,299],[512,373],[0,373]], water);
  ctx.globalAlpha = .25;
  for (let i = 0; i < 24; i++) {
    const y = 315 + rnd() * 49, x = rnd() * 510;
    ctx.strokeStyle = "#d8dfcf";
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 10 + rnd() * 30, y); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // forest layers
  function tree(x, y, h, c, alpha = 1) {
    ctx.globalAlpha = alpha;
    ctx.fillStyle = c;
    ctx.fillRect(x - 1.5, y - h * .12, 3, h * .28);
    poly([[x, y-h],[x-h*.28,y-h*.47],[x-h*.14,y-h*.47],[x-h*.38,y-h*.18],[x-h*.2,y-h*.18],[x-h*.45,y],[x+h*.45,y],[x+h*.2,y-h*.18],[x+h*.38,y-h*.18],[x+h*.14,y-h*.47],[x+h*.28,y-h*.47]], c);
    ctx.globalAlpha = 1;
  }
  for (let i = 0; i < 95; i++) {
    const x = i * 6 + rnd() * 8, h = 20 + rnd() * 36;
    tree(x, 338 + rnd() * 20, h, i % 3 ? "#345b50" : "#416d5e", .85);
  }
  for (let i = 0; i < 48; i++) {
    const x = rnd() * 512, h = 25 + rnd() * 35;
    tree(x, 356 + rnd() * 18, h, "#284c43");
  }

  // deck background edge
  poly([[0,355],[512,350],[512,512],[0,512]], "#765139");
  // deck planks perspective
  ctx.save();
  ctx.clip();
  for (let y = 367; y < 530; y += 17) {
    ctx.strokeStyle = "rgba(44,27,18,.48)";
    ctx.lineWidth = 1.2;
    ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y+18); ctx.stroke();
  }
  for (let x = -180; x < 700; x += 52) {
    ctx.strokeStyle = "rgba(45,29,20,.43)";
    ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(256,350); ctx.lineTo(x,512); ctx.stroke();
  }
  for (let i = 0; i < 150; i++) {
    ctx.fillStyle = `rgba(25,16,12,${.08 + rnd()*.12})`;
    ctx.fillRect(rnd()*512, 355+rnd()*157, 1+rnd()*4, .5+rnd()*1);
  }
  ctx.restore();

  // rear railing
  ctx.strokeStyle = "#4a3022";
  ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(0,348); ctx.lineTo(512,344); ctx.stroke();
  ctx.lineWidth = 4;
  [28,92,158,230,304,383,464].forEach(x => {
    ctx.beginPath(); ctx.moveTo(x,344); ctx.lineTo(x,390); ctx.stroke();
  });
  ctx.lineWidth = 3;
  ctx.beginPath(); ctx.moveTo(0,365); ctx.lineTo(512,361); ctx.stroke();

  // hot tub shadow
  ctx.save();
  ctx.filter = "blur(9px)";
  ellipse(389, 487, 132, 25, "rgba(20,16,12,.42)");
  ctx.restore();

  // hot tub body
  const body = ctx.createLinearGradient(274, 350, 472, 500);
  body.addColorStop(0, "#d8d4c5");
  body.addColorStop(.22, "#aaa99f");
  body.addColorStop(.5, "#777973");
  body.addColorStop(.72, "#aaa99e");
  body.addColorStop(1, "#5d625d");
  ctx.beginPath();
  ctx.moveTo(274, 374);
  ctx.lineTo(447, 353);
  ctx.lineTo(491, 403);
  ctx.lineTo(457, 494);
  ctx.quadraticCurveTo(373, 522, 280, 477);
  ctx.closePath();
  ctx.fillStyle = body; ctx.fill();
  ctx.strokeStyle = "#50544f"; ctx.lineWidth = 2; ctx.stroke();

  // body panels
  ctx.strokeStyle = "rgba(49,53,51,.62)";
  ctx.lineWidth = 1.2;
  ctx.beginPath(); ctx.moveTo(292,391); ctx.quadraticCurveTo(285,442,304,473); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(453,370); ctx.quadraticCurveTo(474,420,447,483); ctx.stroke();
  for (let y = 405; y < 480; y += 17) {
    ctx.strokeStyle = "rgba(220,220,210,.18)";
    ctx.beginPath(); ctx.moveTo(296,y); ctx.quadraticCurveTo(365,y+12,457,y-3); ctx.stroke();
  }

  // top rim
  ellipse(363, 374, 94, 38, "#565b57", "#404541", 2);
  ellipse(363, 369, 91, 35, "#d3d0c0", "#8d8f86", 2);
  ellipse(363, 367, 78, 27, "#4f7777", "#777b73", 2);

  // water
  const water2 = ctx.createRadialGradient(345, 360, 3, 363, 367, 77);
  water2.addColorStop(0, "#9fd0c5");
  water2.addColorStop(.35, "#579c98");
  water2.addColorStop(1, "#275b60");
  ellipse(363, 367, 74, 24, water2);
  ctx.globalAlpha = .3;
  for (let i = 0; i < 17; i++) {
    ctx.strokeStyle = "#d7eee0";
    ctx.lineWidth = .7;
    ctx.beginPath();
    ctx.ellipse(363,367,15+i*3,3+i*.7,0,0,Math.PI*2); ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // seat cushions and jets
  ctx.save();
  ctx.translate(363, 367);
  ctx.scale(1, .35);
  ellipse(-45,-7,21,14,"#758079","#c4c0ae",1);
  ellipse(-5,-9,24,14,"#78817b","#c4c0ae",1);
  ellipse(39,-4,19,13,"#707973","#c4c0ae",1);
  ctx.restore();
  [[314,365],[337,374],[362,361],[390,371],[412,361],[350,382]].forEach(([x,y]) => {
    ellipse(x,y,4,1.6,"#d0d6c8","#56625d",.8);
    ellipse(x,y-.3,1.3,.7,"#fff4b7");
  });

  // control panel
  ctx.save();
  ctx.translate(427, 409);
  ctx.rotate(-.12);
  ctx.fillStyle = "#333936";
  ctx.fillRect(-15,-11,28,22);
  ctx.fillStyle = "#202523";
  ctx.fillRect(-10,-6,16,9);
  ellipse(8,-5,2.5,2.5,"#b9d49e");
  ellipse(8,4,2.5,2.5,"#c65e4e");
  ctx.restore();

  // foreground warm highlights
  ctx.globalAlpha = .12;
  const glow = ctx.createRadialGradient(390, 390, 5, 390, 390, 130);
  glow.addColorStop(0, "#ffe6ae");
  glow.addColorStop(1, "transparent");
  ctx.fillStyle = glow;
  ctx.fillRect(240,330,272,182);
  ctx.globalAlpha = 1;

  // vignette
  const vignette = ctx.createRadialGradient(256,260,190,256,260,370);
  vignette.addColorStop(0, "transparent");
  vignette.addColorStop(1, "rgba(17,26,27,.2)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,512,512);
}