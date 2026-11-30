async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d8c9aa;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 713921;
    return () => (s = (s * 1664525 + 1013904223) >>> 0) / 4294967296;
  })();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }
  function ellipse(x, y, rx, ry, fill, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }
  function grad(x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  // warm misty savanna background
  ctx.fillStyle = grad(0, 0, 0, H, [
    [0, "#b9d2da"], [.38, "#e9d4ac"], [.68, "#c6a56d"], [1, "#765942"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // distant clouds
  for (let i = 0; i < 18; i++) {
    let x = rand() * 530 - 20, y = 32 + rand() * 150;
    ellipse(x, y, 45 + rand() * 80, 10 + rand() * 20,
      `rgba(255,248,225,${.05 + rand() * .09})`);
  }

  // distant acacia silhouettes
  ctx.fillStyle = "rgba(88,92,57,.28)";
  for (let i = 0; i < 13; i++) {
    const x = i * 47 + rand() * 22, base = 315 + rand() * 35, h = 38 + rand() * 62;
    ctx.fillRect(x - 2, base - h, 4, h);
    ellipse(x, base - h - 7, 32 + rand() * 18, 12 + rand() * 8, "rgba(71,82,48,.28)");
    ellipse(x - 18, base - h + 1, 22, 12, "rgba(71,82,48,.23)");
    ellipse(x + 21, base - h + 3, 25, 12, "rgba(71,82,48,.23)");
  }

  // ground
  ctx.fillStyle = grad(0, 315, 0, 512, [[0, "#b79663"], [1, "#4c4731"]]);
  ctx.fillRect(0, 315, W, 197);
  for (let i = 0; i < 1100; i++) {
    const y = 320 + rand() * 192;
    const a = .04 + (y - 320) / 192 * .13;
    ctx.fillStyle = `rgba(${60 + rand()*55|0},${48+rand()*42|0},${25+rand()*25|0},${a})`;
    ctx.fillRect(rand() * W, y, 1 + rand() * 3, .4 + rand() * 1.4);
  }
  for (let i = 0; i < 130; i++) {
    const x = rand() * W, y = 365 + rand() * 145;
    ctx.strokeStyle = `rgba(48,58,27,${.14 + rand()*.3})`;
    ctx.lineWidth = .5 + rand();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand() - .5) * 7, y - 5 - rand() * 13);
    ctx.stroke();
  }

  // mushroom shadow
  ellipse(169, 465, 159, 31, "rgba(39,31,22,.34)");
  ellipse(383, 475, 91, 20, "rgba(42,34,21,.22)");

  // mushroom stone stalk
  ctx.beginPath();
  ctx.moveTo(110, 445);
  ctx.bezierCurveTo(118, 402, 133, 346, 125, 280);
  ctx.bezierCurveTo(119, 236, 143, 213, 186, 213);
  ctx.bezierCurveTo(226, 214, 247, 239, 241, 286);
  ctx.bezierCurveTo(233, 350, 254, 405, 269, 449);
  ctx.bezierCurveTo(233, 469, 145, 470, 110, 445);
  ctx.closePath();
  ctx.fillStyle = grad(110, 230, 267, 455, [
    [0, "#766e60"], [.22, "#aaa28f"], [.48, "#746f63"], [.75, "#b5ab96"], [1, "#5c574e"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#5f5a50";
  ctx.lineWidth = 2;
  ctx.stroke();

  // stalk stone texture
  ctx.save();
  ctx.clip();
  for (let i = 0; i < 300; i++) {
    const x = 105 + rand() * 168, y = 218 + rand() * 237;
    ctx.strokeStyle = rand() > .54 ? "rgba(50,50,45,.16)" : "rgba(235,224,194,.13)";
    ctx.lineWidth = .4 + rand() * 1.8;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (rand()-.5)*18, y + (rand()-.5)*7);
    ctx.stroke();
  }
  ctx.restore();

  // underside of cap
  ctx.beginPath();
  ctx.moveTo(35, 196);
  ctx.bezierCurveTo(51, 230, 103, 252, 166, 255);
  ctx.bezierCurveTo(234, 259, 299, 233, 326, 193);
  ctx.bezierCurveTo(278, 177, 89, 171, 35, 196);
  ctx.closePath();
  ctx.fillStyle = grad(0, 184, 0, 261, [[0, "#514d44"], [.45, "#8c8473"], [1, "#48443d"]]);
  ctx.fill();

  // gills
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(35,196); ctx.bezierCurveTo(51,230,103,252,166,255); ctx.bezierCurveTo(234,259,299,233,326,193);
  ctx.lineTo(326,187); ctx.lineTo(35,187); ctx.closePath(); ctx.clip();
  for (let i = 0; i < 78; i++) {
    const x = 31 + i * 4.1;
    ctx.strokeStyle = i % 3 ? "rgba(42,40,36,.28)" : "rgba(219,207,177,.18)";
    ctx.lineWidth = .8;
    ctx.beginPath();
    ctx.moveTo(167, 185);
    ctx.lineTo(x, 243 + Math.abs(x - 166) * .08);
    ctx.stroke();
  }
  ctx.restore();

  // mushroom cap
  ctx.beginPath();
  ctx.moveTo(26, 190);
  ctx.bezierCurveTo(43, 131, 100, 88, 172, 83);
  ctx.bezierCurveTo(250, 75, 318, 112, 341, 168);
  ctx.bezierCurveTo(350, 190, 333, 201, 310, 205);
  ctx.bezierCurveTo(237, 189, 117, 185, 26, 190);
  ctx.closePath();
  ctx.fillStyle = grad(45, 84, 299, 206, [
    [0, "#655f55"], [.18, "#9e9889"], [.47, "#d0c7ae"], [.69, "#8c877b"], [1, "#504d47"]
  ]);
  ctx.fill();
  ctx.strokeStyle = "#59554d";
  ctx.lineWidth = 2.3;
  ctx.stroke();

  // cap natural chipped stone markings
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(26,190); ctx.bezierCurveTo(43,131,100,88,172,83); ctx.bezierCurveTo(250,75,318,112,341,168); ctx.bezierCurveTo(350,190,333,201,310,205); ctx.bezierCurveTo(237,189,117,185,26,190); ctx.closePath();
  ctx.clip();
  for (let i = 0; i < 560; i++) {
    const x = 20 + rand() * 328, y = 76 + rand() * 130;
    const dark = rand() > .52;
    ctx.fillStyle = dark ? `rgba(57,57,53,${.035 + rand()*.13})` : `rgba(251,245,219,${.04 + rand()*.13})`;
    ellipse(x, y, .4 + rand()*4.6, .3 + rand()*1.8);
  }
  for (let i = 0; i < 42; i++) {
    const x = 45 + rand()*270, y = 110 + rand()*81;
    ctx.strokeStyle = "rgba(67,63,56,.26)";
    ctx.lineWidth = .5 + rand()*1.2;
    ctx.beginPath(); ctx.moveTo(x,y);
    ctx.lineTo(x+8+rand()*18, y-2+rand()*9);
    ctx.lineTo(x+14+rand()*23, y+rand()*8);
    ctx.stroke();
  }
  ctx.restore();

  // giraffe legs behind neck
  function giraffeLeg(x, y, h, w) {
    ctx.fillStyle = grad(x, y, x+w, y, [[0,"#96622e"],[.45,"#e0a64d"],[1,"#805026"]]);
    path([[x,y],[x+w,y+2],[x+w-2,y+h],[x+2,y+h]], ctx.fillStyle, "#6b472a", 1.1);
    ctx.fillStyle="#473524";
    ellipse(x+w/2, y+h, w*.67, 4);
  }
  giraffeLeg(361, 386, 90, 12);
  giraffeLeg(397, 380, 96, 13);
  giraffeLeg(430, 376, 99, 12);

  // giraffe torso
  ctx.beginPath();
  ctx.moveTo(338, 375);
  ctx.bezierCurveTo(345, 339, 382, 324, 423, 333);
  ctx.bezierCurveTo(463, 341, 477, 366, 465, 394);
  ctx.bezierCurveTo(439, 405, 363, 405, 337, 383);
  ctx.closePath();
  ctx.fillStyle = grad(337, 335, 468, 398, [[0,"#a76831"],[.45,"#e9ae50"],[1,"#96612d"]]);
  ctx.fill();
  ctx.strokeStyle="#714725"; ctx.lineWidth=1.4; ctx.stroke();

  // neck
  ctx.beginPath();
  ctx.moveTo(390, 354);
  ctx.bezierCurveTo(382, 287, 388, 224, 404, 150);
  ctx.bezierCurveTo(410, 124, 433, 122, 446, 139);
  ctx.bezierCurveTo(438, 214, 433, 284, 443, 349);
  ctx.bezierCurveTo(431, 371, 405, 372, 390, 354);
  ctx.closePath();
  ctx.fillStyle = grad(389, 150, 447, 350, [[0,"#a5682f"],[.45,"#e8b359"],[.72,"#d79642"],[1,"#895326"]]);
  ctx.fill();
  ctx.strokeStyle="#704522"; ctx.lineWidth=1.6; ctx.stroke();

  // head and muzzle
  ctx.beginPath();
  ctx.moveTo(402, 149);
  ctx.bezierCurveTo(384, 133, 384, 103, 404, 88);
  ctx.bezierCurveTo(425, 71, 459, 87, 466, 111);
  ctx.bezierCurveTo(471, 128, 457, 145, 440, 150);
  ctx.bezierCurveTo(428, 156, 412, 157, 402, 149);
  ctx.closePath();
  ctx.fillStyle="#d99a43"; ctx.fill(); ctx.strokeStyle="#704522"; ctx.lineWidth=1.5; ctx.stroke();
  ellipse(454, 127, 17, 13, "#c98a3e", "#704522", 1);
  ellipse(462, 128, 3.2, 2.1, "#37291d");
  ellipse(447, 128, 2.3, 1.8, "#37291d");

  // ears and ossicones
  path([[404,96],[386,83],[386,92],[404,108]], "#c78337", "#684321", 1.2);
  path([[451,95],[467,80],[469,89],[455,107]], "#c78337", "#684321", 1.2);
  ctx.strokeStyle="#724721"; ctx.lineWidth=3.2;
  ctx.beginPath(); ctx.moveTo(410,91); ctx.lineTo(406,70); ctx.moveTo(441,88); ctx.lineTo(443,67); ctx.stroke();
  ellipse(406, 68, 4, 5, "#58371f");
  ellipse(443, 65, 4, 5, "#58371f");

  // mane
  for (let y = 151; y < 329; y += 5) {
    ctx.strokeStyle = "#58391f";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(442 - (y-150)*.025, y);
    ctx.lineTo(450 - (y-150)*.018, y+4);
    ctx.stroke();
  }

  // giraffe patches clipped across neck/head/body
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(390,354); ctx.bezierCurveTo(382,287,388,224,404,150); ctx.bezierCurveTo(410,124,433,122,446,139); ctx.bezierCurveTo(438,214,433,284,443,349); ctx.bezierCurveTo(431,371,405,372,390,354); ctx.closePath();
  ctx.clip();
  for (let i=0;i<34;i++) {
    const x=392+rand()*52, y=137+rand()*220;
    ellipse(x,y,4+rand()*7,3+rand()*8,"#875125");
  }
  ctx.restore();
  ctx.save();
  ctx.beginPath(); ctx.moveTo(338,375); ctx.bezierCurveTo(345,339,382,324,423,333); ctx.bezierCurveTo(463,341,477,366,465,394); ctx.bezierCurveTo(439,405,363,405,337,383); ctx.closePath(); ctx.clip();
  for(let i=0;i<23;i++) ellipse(342+rand()*124,334+rand()*61,5+rand()*10,4+rand()*8,"#875125");
  ctx.restore();
  // head patches and facial detail
  ellipse(416,104,7,6,"#825027"); ellipse(438,99,6,7,"#825027"); ellipse(404,121,6,8,"#825027");
  ellipse(431,113,3.5,4.5,"#221a14");
  ctx.fillStyle="#f0d07c"; ellipse(430,111,1.2,1.4);
  ctx.strokeStyle="#50321d"; ctx.lineWidth=1;
  ctx.beginPath(); ctx.moveTo(425,119); ctx.quadraticCurveTo(431,122,437,120); ctx.stroke();

  // foreground stones
  for (let i=0;i<18;i++) {
    const x=rand()*512,y=460+rand()*47,r=2+rand()*9;
    ellipse(x,y,r,r*.48,rand()>.5?"#766850":"#9a8968","rgba(52,46,36,.4)",.5);
  }

  // soft warm sunlight
  const sun = ctx.createRadialGradient(316, 65, 2, 316, 65, 320);
  sun.addColorStop(0, "rgba(255,242,192,.19)");
  sun.addColorStop(1, "rgba(255,242,192,0)");
  ctx.fillStyle=sun; ctx.fillRect(0,0,W,H);
}