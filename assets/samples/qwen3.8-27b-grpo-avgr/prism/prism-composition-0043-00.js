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
  const rand = (() => {
    let s = 928374;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function grad(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function poly(points, fill, stroke) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.lineWidth = lw; ctx.strokeStyle = stroke; ctx.stroke(); }
  }
  function line(points, color, width, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.stroke();
    ctx.restore();
  }

  // sky
  ctx.fillStyle = grad(0, 0, 0, 320, [
    [0, "#80b9d1"], [.48, "#b9d8df"], [1, "#e4e0cf"]
  ]);
  ctx.fillRect(0, 0, W, 350);

  // soft cloud banks
  function cloud(x, y, s, a) {
    ctx.save();
    ctx.globalAlpha = a;
    ctx.fillStyle = "#f7f7ed";
    ellipse(x, y, 48*s, 13*s, ctx.fillStyle);
    ellipse(x-30*s, y+2*s, 27*s, 11*s, ctx.fillStyle);
    ellipse(x+29*s, y+1*s, 34*s, 12*s, ctx.fillStyle);
    ellipse(x-7*s, y-9*s, 27*s, 17*s, ctx.fillStyle);
    ellipse(x+15*s, y-7*s, 31*s, 19*s, ctx.fillStyle);
    ctx.restore();
  }
  cloud(78, 63, 1.2, .62);
  cloud(383, 83, 1.42, .7);
  cloud(270, 128, .75, .34);
  cloud(472, 38, .65, .38);

  // far hazy mountains
  poly([[0,226],[46,188],[74,209],[111,167],[157,207],[203,169],[244,207],[294,155],[334,193],[378,161],[425,207],[469,177],[512,206],[512,275],[0,275]], "#9eb6b5");
  poly([[0,241],[74,207],[111,183],[147,218],[203,184],[243,219],[294,173],[334,204],[378,180],[425,222],[469,194],[512,217],[512,287],[0,287]], "#78979a");
  line([[31,211],[74,191],[111,173],[145,210]], "rgba(245,245,229,.65)", 3);
  line([[262,194],[294,165],[326,199]], "rgba(240,242,228,.55)", 3);
  line([[348,191],[378,170],[410,202]], "rgba(235,241,230,.5)", 3);

  // lake
  ctx.fillStyle = grad(0, 245, 0, 335, [[0, "#80aeb8"], [1, "#547d83"]]);
  ctx.fillRect(0, 246, W, 102);
  for (let i = 0; i < 46; i++) {
    const y = 252 + rand() * 90;
    const x = rand() * 512;
    const len = 8 + rand() * 42;
    line([[x, y], [x + len, y + rand() * 1.5]], "#c5d7d1", .7 + rand() * 1.2, .2 + rand() * .3);
  }

  // distant forested valley
  for (let i = 0; i < 105; i++) {
    const x = i * 5.1 + rand() * 4;
    const base = 331 + rand() * 12;
    const h = 22 + rand() * 55;
    const c = ["#3d6865","#355d5b","#47736a","#294f50"][i % 4];
    poly([[x-10,base],[x,base-h],[x+11,base]], c);
  }

  // foreground forest masses
  poly([[0,305],[20,279],[39,294],[57,263],[82,292],[106,271],[133,298],[154,264],[181,299],[210,278],[237,305],[264,272],[294,302],[324,280],[350,306],[381,270],[412,303],[445,276],[474,300],[512,270],[512,375],[0,375]], "#183e40");
  for (let i = 0; i < 80; i++) {
    const x = rand() * 530 - 8;
    const y = 291 + rand() * 46;
    const h = 28 + rand() * 70;
    const col = ["#204b49","#285852","#173f42","#35665c"][i % 4];
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(x, y+35);
    ctx.lineTo(x+8, y-h);
    ctx.lineTo(x+16, y+35);
    ctx.fill();
  }

  // deck floor perspective
  poly([[0,354],[512,332],[512,512],[0,512]], "#7b4b2d");
  for (let i = -5; i < 18; i++) {
    const y = 357 + i * 13;
    const left = y - 333;
    line([[0, y], [512, y - 25]], i % 3 === 0 ? "#5b351f" : "#9a6338", i % 3 === 0 ? 2 : 1, .8);
  }
  for (let i = 0; i < 35; i++) {
    const x = i * 17 + rand() * 8;
    line([[255 + (x-256)*.03, 348], [x, 512]], "#613c25", .8, .48);
  }
  for (let i = 0; i < 100; i++) {
    const x = rand() * 512, y = 360 + rand() * 152;
    line([[x,y],[x+rand()*12,y+rand()*2]], "#bd8150", .45, .25);
  }

  // railing and posts behind spa
  line([[0,354],[512,331]], "#56341f", 7);
  line([[0,361],[512,338]], "#a76b3c", 2, .7);
  [28, 125, 392, 489].forEach(x => {
    line([[x,350],[x-2,420]], "#59351f", 8);
    line([[x-1,348],[x-3,416]], "#a97040", 2);
  });

  // spa shadow
  ctx.save();
  ctx.shadowColor = "rgba(10,20,17,.48)";
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 14;
  ellipse(258, 447, 181, 48, "rgba(20,23,18,.7)");
  ctx.restore();

  // hot tub outer shell
  ellipse(256, 400, 174, 91, grad(0, 320, 0, 470, [[0,"#5f4639"],[.42,"#302b2a"],[1,"#171b1a"]]), "#171918", 2);
  // shell top rim
  ellipse(256, 375, 173, 77, "#9e7352", "#d1a06b", 2);
  ellipse(256, 373, 157, 65, "#332d2b", "#211e1d", 3);
  // wood grain shell highlights
  for (let i = 0; i < 32; i++) {
    const a = rand() * Math.PI * 2;
    const x = 256 + Math.cos(a) * (157 + rand() * 8);
    const y = 374 + Math.sin(a) * (57 + rand() * 7);
    line([[x,y],[x + Math.cos(a)*12, y + Math.sin(a)*5]], "#c69461", 1, .26);
  }
  // water
  ellipse(256, 370, 147, 58, grad(0, 330, 0, 414, [[0,"#426e70"],[.45,"#174c51"],[1,"#0d3037"]]), "#0b292d", 2);
  // water reflections
  for (let i = 0; i < 34; i++) {
    const x = 123 + rand() * 266;
    const y = 347 + rand() * 48;
    const len = 8 + rand() * 28;
    line([[x,y],[x+len,y+rand()*2]], "#77b3ad", .8 + rand()*1.3, .22 + rand()*.3);
  }
  // headrests and seats around water
  function seat(x, y, r, a) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(a);
    ctx.fillStyle = "#855e44";
    ctx.strokeStyle = "#bd8b60";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.ellipse(0,0,r, r*.43,0,0,Math.PI*2);
    ctx.fill(); ctx.stroke();
    ctx.restore();
  }
  seat(170,350,25,.25); seat(342,350,25,-.25);
  seat(164,397,25,.78); seat(348,397,25,-.78);
  seat(256,416,25,0);
  // rim highlight
  ctx.beginPath();
  ctx.ellipse(256, 373, 169, 73, 0, Math.PI*1.08, Math.PI*1.92);
  ctx.strokeStyle = "#e0b17a";
  ctx.lineWidth = 5;
  ctx.stroke();
  // control panel
  poly([[102,397],[126,392],[134,427],[111,432]], "#252827", "#c18d59", 2);
  ellipse(116,407,4,4,"#d7e4bc");
  line([[120,418],[128,416]], "#d7c27f", 2);
  // jets
  [[190,361],[226,350],[286,351],[322,365],[182,390],[330,390]].forEach(([x,y]) => {
    ellipse(x,y,7,5,"#9a9a84","#272c29",1);
    ellipse(x,y,2.5,2,"#d8c593");
  });

  // foreground railing
  line([[0,472],[512,450]], "#62391f", 10);
  line([[0,478],[512,456]], "#b57843", 2, .6);
  [55, 180, 316, 457].forEach(x => {
    line([[x,464],[x+4,512]], "#63391f", 9);
    line([[x+1,462],[x+4,512]], "#bd8050", 2, .65);
  });

  // vignette
  const v = ctx.createRadialGradient(256, 270, 170, 256, 270, 370);
  v.addColorStop(0, "rgba(0,0,0,0)");
  v.addColorStop(1, "rgba(8,24,25,.25)");
  ctx.fillStyle = v;
  ctx.fillRect(0,0,W,H);
}