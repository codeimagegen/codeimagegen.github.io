async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = 2;
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  let seed = 73191;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const poly = (pts, fill, stroke, width = 1) => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const rect = (x, y, w, h, fill, stroke, width = 1) => {
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.strokeRect(x, y, w, h); }
  };
  const ellipse = (x, y, rx, ry, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const line = (x1, y1, x2, y2, color, width = 1) => {
    ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  };
  const text = (s, x, y, font, fill, align = "center", stroke = null, sw = 1) => {
    ctx.save();
    ctx.font = font;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    if (stroke) {
      ctx.lineWidth = sw;
      ctx.strokeStyle = stroke;
      ctx.strokeText(s, x, y);
    }
    ctx.fillStyle = fill;
    ctx.fillText(s, x, y);
    ctx.restore();
  };

  // Sky
  const sky = ctx.createLinearGradient(0, 0, 0, 235);
  sky.addColorStop(0, "#83bdd7");
  sky.addColorStop(.58, "#c4dce2");
  sky.addColorStop(1, "#e7e4d6");
  rect(0, 0, 512, 512, sky);
  for (let i = 0; i < 9; i++) {
    const x = rnd() * 512, y = 18 + rnd() * 125;
    ellipse(x, y, 20 + rnd() * 38, 4 + rnd() * 8, `rgba(255,255,255,${.1 + rnd() * .12})`);
  }

  // Distant buildings and curved street
  poly([[0,105],[72,89],[103,250],[93,377],[0,394]], "#cbb59c", "#766c60", 1);
  poly([[0,123],[40,111],[50,370],[0,387]], "#a99179");
  for (let y = 145; y < 335; y += 48) {
    rect(8, y, 22, 31, "#554f48", "#ddd0ba");
    line(19, y, 19, y + 31, "#a69d8f");
  }

  poly([[407,87],[512,118],[512,360],[425,351]], "#c3a982", "#77695c");
  poly([[445,111],[512,131],[512,349],[454,341]], "#9d8066");
  for (let y = 143; y < 322; y += 46) {
    for (let x = 458; x < 510; x += 27) {
      rect(x, y, 17, 27, "#454d4c", "#dbc8a6");
    }
  }

  poly([[0,362],[103,332],[324,329],[512,356],[512,512],[0,512]], "#91877a");
  const roadGrad = ctx.createLinearGradient(0, 330, 0, 512);
  roadGrad.addColorStop(0, "#aea497");
  roadGrad.addColorStop(1, "#716d68");
  poly([[0,385],[103,344],[312,337],[512,371],[512,512],[0,512]], roadGrad);

  // Cobblestone perspective
  ctx.save();
  ctx.globalAlpha = .6;
  for (let y = 356; y < 515; y += 9 + (y - 350) / 32) {
    const size = 5 + (y - 350) / 25;
    const offset = ((Math.floor(y) / 10) % 2) * size;
    for (let x = -20 + offset; x < 530; x += size * 2.3) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.quadraticCurveTo(x + size, y - 2, x + size * 1.8, y);
      ctx.strokeStyle = rnd() > .5 ? "#5f5c58" : "#cbc0b0";
      ctx.lineWidth = .55 + (y - 350) / 240;
      ctx.stroke();
    }
  }
  for (let i = 0; i < 150; i++) {
    const y = 350 + rnd() * 162;
    const x = rnd() * 512;
    ellipse(x, y, .5 + rnd() * 2.5, .3 + rnd(), `rgba(48,43,39,${.06 + rnd() * .16})`);
  }
  ctx.restore();

  // Main building shadow and side wall
  ctx.save();
  ctx.shadowColor = "rgba(26,26,22,.28)";
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 4;
  poly([[79,19],[389,9],[427,337],[86,351]], "#f1eee4");
  ctx.restore();

  poly([[69,31],[88,19],[93,351],[61,366]], "#c8bfaf", "#746f65");
  poly([[389,9],[414,27],[437,338],[411,343]], "#bdb2a1", "#6e665c");
  poly([[78,19],[389,9],[414,27],[88,35]], "#e5e2d8", "#726e65");
  line(89,35,93,348,"#a8a397",1);
  line(388,11,411,341,"#9d978d",1);

  // Facade floors and subtle plaster
  poly([[88,35],[389,24],[411,337],[92,351]], "#f5f1e7", "#837c72", 1);
  for (let i = 0; i < 280; i++) {
    const x = 91 + rnd() * 311, y = 30 + rnd() * 310;
    if (x < 90 + (y * .01) || x > 390 + y * .06) continue;
    ellipse(x, y, .25 + rnd(), .2 + rnd() * .5, `rgba(95,86,74,${.018 + rnd() * .035})`);
  }
  line(91,142,399,135,"#b8b1a5",1);
  line(92,202,403,197,"#b2aaa0",1);
  line(94,281,409,278,"#aaa398",1);

  // Upper windows
  function upperWindow(x, y) {
    ctx.save();
    ctx.shadowColor = "rgba(0,0,0,.2)";
    ctx.shadowBlur = 3;
    rect(x - 4, y - 5, 61, 84, "#ddd7cb");
    ctx.restore();
    rect(x, y, 52, 68, "#495556", "#82786a", 2);
    const g = ctx.createLinearGradient(x, y, x + 52, y + 68);
    g.addColorStop(0, "#a7c3c7");
    g.addColorStop(.38, "#53676a");
    g.addColorStop(1, "#282d2e");
    rect(x + 3, y + 3, 46, 62, g);
    line(x + 26, y + 3, x + 26, y + 66, "#d7d1c5", 2);
    line(x + 3, y + 35, x + 49, y + 35, "#c9c4b9", 1.5);
    poly([[x+4,y+4],[x+23,y+4],[x+4,y+29]], "rgba(255,255,255,.22)");
    rect(x - 5, y + 64, 62, 10, "#6d3526", "#4b2c25");
    for (let i = 0; i < 13; i++) {
      const fx = x - 1 + rnd() * 54, fy = y + 59 + rnd() * 13;
      line(fx, fy + 7, fx + (rnd() - .5) * 4, fy - 5, "#3e7139", 1.3);
      ellipse(fx, fy - 4, 2.4, 1.9, rnd() > .2 ? "#be2f2b" : "#ef7050");
    }
  }
  upperWindow(137, 54);
  upperWindow(294, 49);

  // French flag from left flower box
  line(139,115,119,145,"#4b4a45",1.5);
  poly([[119,143],[105,135],[104,151],[119,157]], "#174b91");
  poly([[105,135],[94,129],[94,145],[104,151]], "#f6f1e7");
  poly([[94,129],[82,124],[83,139],[94,145]], "#da3030");

  // Restaurant name sign
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.16)";
  ctx.shadowBlur = 4;
  poly([[98,151],[400,145],[404,198],[98,202]], "#fffdf4", "#8c8478", 1.2);
  ctx.restore();
  text("LE CONSULAT", 251, 174, "bold 31px Georgia,serif", "#d32728", "center", "#8d181b", 1);
  text("LE CONSULAT", 252, 177, "bold 31px Georgia,serif", "rgba(109,16,17,.28)");

  // First floor windows and small red awnings
  function midWindow(x, w = 57) {
    rect(x, 218, w, 54, "#4b5553", "#7e756b", 2);
    const g = ctx.createLinearGradient(0,218,0,272);
    g.addColorStop(0,"#a8c1bd"); g.addColorStop(1,"#313636");
    rect(x+3,221,w-6,48,g);
    line(x+w/2,220,x+w/2,271,"#d3cec2",1.5);
    poly([[x-6,213],[x+w+5,212],[x+w-1,226],[x,227]], "#b32025", "#681b1b", 1);
    line(x,225,x+w-1,224,"#ef5c54",1);
  }
  midWindow(112,57);
  midWindow(217,53);
  midWindow(324,57);

  // Central logo
  rect(278,213,38,46,"#f6f0e5","#91887c",1);
  rect(282,217,30,38,"#c72528");
  ellipse(297,236,11,11,"#f3ede1");
  text("C",297,236,"bold 15px Georgia","#c72528");
  text("DEPUIS 1909",297,263,"5px Arial","#6b6157");

  // Ground storefront darkness
  poly([[95,282],[409,279],[415,345],[92,357]], "#3e3832");
  rect(107,301,78,52,"#1e2928");
  rect(309,298,89,47,"#202a28");
  rect(199,296,98,57,"#6b3029");
  for (let x = 115; x < 395; x += 25) line(x,298,x,350,"rgba(225,208,174,.2)",1);

  // Main striped awning
  const awningTop = [[91,277],[407,274],[431,326],[66,335]];
  poly(awningTop, "#176e68", "#51483f", 1.5);
  const topA = [91,277], topB = [407,274], botA = [66,335], botB = [431,326];
  const bands = 12;
  for (let i = 0; i < bands; i++) {
    const t1 = i / bands, t2 = (i + 1) / bands;
    const p1 = [topA[0] + (topB[0]-topA[0])*t1, topA[1] + (topB[1]-topA[1])*t1];
    const p2 = [topA[0] + (topB[0]-topA[0])*t2, topA[1] + (topB[1]-topA[1])*t2];
    const p3 = [botA[0] + (botB[0]-botA[0])*t2, botA[1] + (botB[1]-botA[1])*t2];
    const p4 = [botA[0] + (botB[0]-botA[0])*t1, botA[1] + (botB[1]-botA[1])*t1];
    poly([p1,p2,p3,p4], i % 2 ? "#c92228" : "#12716c");
  }
  poly([[66,335],[431,326],[432,344],[65,354]], "#ece7d9", "#5f554a");
  const valanceColors = ["#ba2429","#156e69"];
  for (let x = 66, i = 0; x < 431; x += 31, i++) {
    poly([[x,334],[Math.min(x+31,431),333],[Math.min(x+31,431),344],[x,346]], valanceColors[i%2]);
  }
  text("RESTAURANT",144,341,"bold 10px Georgia","#f9eeda");
  text("LE CONSULAT",282,337,"bold 13px Georgia","#fff3df");
  text("MONTMARTRE",385,334,"bold 8px Georgia","#faefdd");

  // Red parasol
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.24)";
  ctx.shadowBlur = 5;
  poly([[365,325],[444,298],[502,329],[430,343]], "#b51f27", "#6c1a1d", 1);
  ctx.restore();
  line(432,316,438,424,"#5a4a3f",2);
  line(432,316,383,328,"#e56762",1);
  line(432,316,478,329,"#e56762",1);
  line(432,316,430,342,"#e56762",1);
  ellipse(432,315,3,2,"#7c151a");

  // Bistro chairs
  function chair(x,y,s=1,back="#c89c69") {
    ctx.save();
    ctx.lineWidth = 1.5*s;
    ctx.strokeStyle = "#493a31";
    ctx.fillStyle = back;
    ctx.beginPath();
    ctx.ellipse(x,y-19*s,10*s,13*s,0,0,Math.PI*2);
    ctx.fill(); ctx.stroke();
    for(let k=-6;k<=6;k+=4) line(x+k*s,y-29*s,x+k*s,y-10*s,"#725338",.7*s);
    ellipse(x,y,11*s,4*s,"#ad754a","#4b382e",1*s);
    line(x-8*s,y+2*s,x-11*s,y+23*s,"#47362d",1.5*s);
    line(x+8*s,y+2*s,x+11*s,y+23*s,"#47362d",1.5*s);
    ctx.restore();
  }

  // Tables
  function table(x,y,s=1) {
    ctx.save();
    ctx.shadowColor="rgba(0,0,0,.3)"; ctx.shadowBlur=3;
    ellipse(x,y,22*s,6*s,"#e3ddd0","#655c52",1);
    ctx.restore();
    line(x,y+4*s,x,y+30*s,"#47413b",3*s);
    line(x-10*s,y+30*s,x+10*s,y+30*s,"#484039",2*s);
    ellipse(x-5*s,y-4*s,3*s,2*s,"#f2eee4");
    rect(x+4*s,y-10*s,4*s,8*s,"rgba(185,217,218,.65)","#556",.5);
  }

  chair(100,407,.9); chair(152,410,.9);
  chair(220,401,.85); chair(270,407,.9);
  chair(350,412,.95); chair(403,418,.95);
  chair(457,426,.9);
  table(127,391,.9); table(243,390,.9); table(376,396,1); table(452,407,.8);

  // People
  function person(x,y,s,shirt,skin="#d4a078",hair="#48342b",pose=0) {
    ctx.save();
    ctx.shadowColor="rgba(0,0,0,.18)"; ctx.shadowBlur=2;
    // legs
    line(x-4*s,y+20*s,x-7*s,y+42*s,"#383b3e",4*s);
    line(x+4*s,y+20*s,x+8*s,y+42*s,"#313438",4*s);
    // torso
    ctx.beginPath();
    ctx.moveTo(x-10*s,y-8*s);
    ctx.quadraticCurveTo(x,y-15*s,x+10*s,y-7*s);
    ctx.lineTo(x+8*s,y+22*s);
    ctx.lineTo(x-8*s,y+22*s);
    ctx.closePath();
    ctx.fillStyle=shirt; ctx.fill();
    // arms
    if (pose === 1) {
      line(x-8*s,y,x-19*s,y+8*s,skin,4*s);
      line(x+8*s,y,x+19*s,y-5*s,skin,4*s);
    } else {
      line(x-8*s,y,x-15*s,y+14*s,skin,4*s);
      line(x+8*s,y,x+14*s,y+13*s,skin,4*s);
    }
    // neck and head
    rect(x-3*s,y-14*s,6*s,7*s,skin);
    ellipse(x,y-23*s,8*s,10*s,skin);
    ctx.beginPath();
    ctx.arc(x,y-25*s,8.2*s,Math.PI,Math.PI*2);
    ctx.lineTo(x+7*s,y-23*s);
    ctx.quadraticCurveTo(x,y-32*s,x-8*s,y-24*s);
    ctx.fillStyle=hair; ctx.fill();
    ellipse(x-3*s,y-23*s,.7*s,.6*s,"#382b26");
    ellipse(x+3*s,y-23*s,.7*s,.6*s,"#382b26");
    line(x-2*s,y-18*s,x+2*s,y-18*s,"#884f49",.6*s);
    ctx.restore();
  }

  // Rear silhouettes under awning
  const rear = [
    [83,365,.65,"#efe4ce"],[111,360,.66,"#3d6370"],[144,365,.68,"#a33d38"],
    [177,358,.64,"#c9b37f"],[207,361,.7,"#273d49"],[286,361,.67,"#e1d8c4"],
    [318,357,.65,"#8e3437"],[351,360,.68,"#28464b"],[389,358,.65,"#d3b56b"]
  ];
  rear.forEach((p,i)=>person(...p, i%3===0?"#bc8465":"#d3a079", i%2?"#4a3428":"#73513d"));

  // Foreground patrons
  person(111,376,.88,"#234a5b","#c98e68","#392a24",1);
  person(151,380,.83,"#e8ded0","#d7a27d","#76513c",0);
  person(222,374,.82,"#872e32","#d8a67e","#2d2522",1);
  person(269,380,.86,"#d7c4a2","#b97c5c","#4a3228",0);
  person(350,382,.88,"#245663","#d5a17c","#443027",1);
  person(404,387,.9,"#d85a43","#c98f6e","#2f2725",0);
  person(459,395,.78,"#eee4d4","#b87958","#6a4936",1);

  // Glasses, plates and café detail
  for (const [x,y] of [[120,384],[137,386],[235,382],[252,383],[366,388],[390,390],[445,400]]) {
    ellipse(x,y,4,1.4,"#eee9dc","#796f64",.5);
    line(x+5,y-8,x+5,y-1,"rgba(220,241,241,.8)",1);
    ellipse(x+5,y-8,2,1,"rgba(211,238,239,.75)","#667",.4);
  }

  // Pavement edge
  poly([[0,397],[73,368],[190,354],[416,350],[512,365],[512,381],[417,366],[191,370],[76,383],[0,414]], "rgba(201,192,178,.45)");
  line(0,414,78,384,"#5c5751",2);

  // Bollards in foreground
  function bollard(x,y,s=1) {
    ctx.save();
    ctx.shadowColor="rgba(0,0,0,.34)"; ctx.shadowBlur=5; ctx.shadowOffsetX=5; ctx.shadowOffsetY=5;
    const g=ctx.createLinearGradient(x-8*s,y,x+9*s,y);
    g.addColorStop(0,"#7e7b73"); g.addColorStop(.4,"#ddd6c5"); g.addColorStop(1,"#817d73");
    poly([[x-8*s,y-27*s],[x+8*s,y-27*s],[x+10*s,y],[x-11*s,y]],g,"#716e67",1);
    ellipse(x,y-27*s,8*s,3*s,"#d9d2c2","#77736b",1);
    ellipse(x,y,11*s,3*s,"#777269");
    ctx.restore();
  }
  bollard(53,475,1.18);
  bollard(187,457,1.02);
  bollard(316,470,1.15);
  bollard(476,485,1.28);

  // Passers-by at edges
  person(26,377,.72,"#293e51","#c98d68","#2c2522",1);
  person(492,369,.69,"#d9c59e","#d6a17b","#5b4034",0);

  // Sunlight and photographic finish
  const sun = ctx.createRadialGradient(110,40,20,110,40,410);
  sun.addColorStop(0,"rgba(255,250,215,.18)");
  sun.addColorStop(.62,"rgba(255,244,207,.04)");
  sun.addColorStop(1,"rgba(0,0,0,0)");
  rect(0,0,512,512,sun);

  const vignette = ctx.createRadialGradient(256,246,205,256,256,390);
  vignette.addColorStop(0,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(30,25,21,.24)");
  rect(0,0,512,512,vignette);

  ctx.save();
  ctx.globalAlpha=.045;
  for(let i=0;i<7000;i++){
    const x=rnd()*512,y=rnd()*512;
    ctx.fillStyle=rnd()>.5?"#fff":"#1c1712";
    ctx.fillRect(x,y,.55,.55);
  }
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}