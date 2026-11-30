async function render(stage) {
  stage.innerHTML = "";
  stage.style.background = "#c6d2d6";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 82147;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rnd() * (b - a);
  const poly = (p, fill, stroke, width = 1) => {
    c.beginPath();
    p.forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v));
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  };
  const line = (p, color, w = 1) => {
    c.beginPath(); p.forEach((v, i) => i ? c.lineTo(...v) : c.moveTo(...v));
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  };
  const ellipse = (x, y, rx, ry, color) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };

  let g = c.createLinearGradient(0, 0, 0, 330);
  g.addColorStop(0, "#90adbf");
  g.addColorStop(.48, "#c4d3d9");
  g.addColorStop(1, "#f0e9d8");
  c.fillStyle = g; c.fillRect(0, 0, 512, 512);

  // Thin, luminous winter clouds.
  for (let j = 0; j < 26; j++) {
    const x = range(-70, 530), y = range(25, 186), w = range(22, 95);
    for (let i = 0; i < 14; i++) {
      const cx = x + range(-w, w), cy = y + range(-8, 8);
      const cg = c.createRadialGradient(cx, cy, 0, cx, cy, w * .55);
      cg.addColorStop(0, "rgba(255,249,232,0.10)");
      cg.addColorStop(1, "rgba(255,251,237,0)");
      c.save(); c.translate(cx, cy); c.scale(1, .27);
      c.fillStyle = cg;
      c.translate(-cx, -cy);
      c.fillRect(cx - w, cy - w, w * 2, w * 2); c.restore();
    }
  }
  c.beginPath(); c.moveTo(0, 266);
  for (let x = 0; x <= 512; x += 12) c.lineTo(x, 253 + Math.sin(x * .018) * 8 + rnd() * 4);
  c.lineTo(512, 350); c.lineTo(0, 350);
  c.fillStyle = "#b5c0c1"; c.fill();

  function tree(x, y, height, col, width, depth = 7, spread = 1) {
    c.lineCap = "round";
    function branch(px, py, len, a, w, d) {
      const ex = px + Math.cos(a) * len, ey = py + Math.sin(a) * len;
      const mx = (px + ex) / 2 + range(-2, 2), my = (py + ey) / 2;
      c.beginPath(); c.moveTo(px, py); c.quadraticCurveTo(mx, my, ex, ey);
      c.strokeStyle = col; c.lineWidth = Math.max(.28, w); c.stroke();
      if (d > 0) {
        branch(ex, ey, len * range(.62, .79), a + range(-.16, .15), w * .69, d - 1);
        branch(ex, ey, len * range(.42, .68), a + (rnd() < .5 ? -1 : 1) * range(.32, .78) * spread, w * .54, d - 1);
        if (d > 3 && rnd() > .52)
          branch(mx, my, len * .58, a - range(.42, .8) * spread, w * .46, d - 2);
      }
    }
    branch(x, y, height * .29, -Math.PI / 2 + range(-.08, .08), width, depth);
  }
  for (let i = 0; i < 68; i++)
    tree(range(-15, 527), range(272, 294), range(27, 85), `rgba(111,129,133,${range(.17, .35)})`, range(.6, 1.7), 4);

  g = c.createLinearGradient(0, 285, 0, 512);
  g.addColorStop(0, "#e9ece5"); g.addColorStop(.42, "#dce5e7"); g.addColorStop(1, "#b9cedb");
  c.fillStyle = g;
  c.beginPath(); c.moveTo(0, 294); c.bezierCurveTo(110, 276, 190, 314, 290, 296);
  c.bezierCurveTo(390, 282, 457, 293, 512, 280);
  c.lineTo(512, 512); c.lineTo(0, 512); c.fill();

  // Far orchard, visible behind the farmhouse.
  tree(118, 302, 159, "#777b76", 4.1, 7);
  tree(438, 302, 160, "#7d817b", 3.5, 7);
  tree(468, 300, 110, "#92968d", 2.4, 6);
  tree(78, 309, 109, "#8a8e86", 2.6, 6);

  // Soft shadow cast over the yard.
  poly([[145,302],[383,294],[459,327],[286,349],[111,329]], "rgba(111,140,158,.17)");

  // Farmhouse masonry.
  const front = [[151,229],[351,231],[351,315],[151,308]];
  const side = [[351,231],[401,212],[401,296],[351,315]];
  poly(front, "#966c59");
  poly(side, "#735d51");
  function bricks(shape, x0, y0, x1, y1, dark) {
    c.save(); c.beginPath(); shape.forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p)); c.closePath(); c.clip();
    for (let y = y0, row = 0; y < y1; y += 5.3, row++) {
      for (let x = x0 - 14 + (row % 2) * 7; x < x1; x += 14) {
        const v = range(-15, 14);
        c.fillStyle = dark ? `rgb(${115+v},${91+v*.8},${77+v*.7})` : `rgb(${157+v},${109+v*.8},${87+v*.7})`;
        c.fillRect(x + .6, y + .55, 12.9, 4.4);
        if (rnd() < .35) {
          c.fillStyle = "rgba(215,191,157,.17)"; c.fillRect(x + 1, y + 1, range(3, 11), .5);
        }
      }
    }
    c.restore();
  }
  bricks(front, 150, 227, 356, 318, false);
  bricks(side, 350, 208, 406, 318, true);
  poly([[151,302],[351,308],[351,317],[151,311]], "#898b81");
  poly([[351,308],[401,291],[401,298],[351,317]], "#777e78");

  // Gable and snow-laden roof.
  poly([[350,232],[390,172],[414,214]], "#887467");
  for (let y = 193; y < 222; y += 5)
    line([[378 - (y-193)*.52,y],[398+(y-193)*.34,y-1]], "#a08a77", .65);
  poly([[137,230],[184,167],[390,173],[353,235]], "#69777a");
  poly([[137,227],[184,165],[390,171],[351,230]], "#e9ede8");
  g = c.createLinearGradient(230, 163, 230, 234);
  g.addColorStop(0, "#fcf9ed"); g.addColorStop(.45, "#e7eeeb"); g.addColorStop(1, "#cbdadd");
  poly([[139,226],[184,166],[390,172],[351,230]], g);
  c.save();
  poly([[139,226],[184,166],[390,172],[351,230]], null);
  c.clip();
  for (let i = 0; i < 180; i++) {
    let x=range(145,392), y=range(170,232);
    line([[x,y],[x+range(4,24),y+range(-.4,.8)]], `rgba(130,154,165,${range(.025,.12)})`, range(.3,1.3));
  }
  for (let i = 0; i < 23; i++) {
    const x = range(147, 350);
    line([[x,range(223,229)],[x+range(3,12),range(225,231)]], "rgba(85,105,112,.32)", 1);
  }
  c.restore();
  line([[137,228],[199,230],[261,230],[307,232],[353,232]], "#f4f4e9", 4);
  line([[352,232],[391,173],[414,214]], "#f3f2e7", 3.5);
  line([[151,235],[349,238]], "rgba(56,54,48,.47)", 3);
  for (let i = 0; i < 24; i++) {
    let x = range(155, 345);
    line([[x,234],[x-.4,range(236,241)]], "rgba(230,241,237,.7)", .65);
  }

  function chimney(x, y, h) {
    poly([[x,y],[x+16,y+1],[x+16,y-h],[x,y-h-1]], "#986b58");
    poly([[x+16,y+1],[x+22,y-3],[x+22,y-h-4],[x+16,y-h]], "#72594d");
    for (let yy = y-h+4; yy < y; yy += 5) {
      line([[x,yy],[x+16,yy+1]], "#b79880", .6);
      line([[x+(Math.round(yy)%2?5:11),yy-4],[x+(Math.round(yy)%2?5:11),yy]], "#b3967e", .6);
    }
    poly([[x-2,y-h],[x-2,y-h-4],[x+17,y-h-4],[x+24,y-h-7],[x+24,y-h-2],[x+17,y-h+2]], "#6d6860");
    poly([[x-3,y-h-5],[x+5,y-h-8],[x+24,y-h-7],[x+17,y-h-3]], "#f0f1e7");
    ellipse(x+11,y+1,15,2.8,"#eef1e9");
  }
  chimney(202, 185, 38);
  chimney(325, 187, 42);

  // A faint thread of chimney smoke.
  for (let i=0;i<23;i++){
    const x=337+i*.8, y=137-i*2.7;
    const smoke=c.createRadialGradient(x,y,0,x,y,5+i*.3);
    smoke.addColorStop(0,"rgba(234,234,223,.055)");
    smoke.addColorStop(1,"rgba(235,236,229,0)");
    c.fillStyle=smoke;c.fillRect(x-14,y-14,28,28);
  }

  function windowFront(x,y,w,h) {
    c.fillStyle="#665d50"; c.fillRect(x-3,y-3,w+6,h+7);
    c.fillStyle="#c5bd9e"; c.fillRect(x-1,y-1,w+2,h+2);
    let gg=c.createLinearGradient(x,y,x+w,y+h);
    gg.addColorStop(0,"#57717b"); gg.addColorStop(.48,"#90a4a7"); gg.addColorStop(.5,"#49595a"); gg.addColorStop(1,"#68736b");
    c.fillStyle=gg; c.fillRect(x+2,y+2,w-4,h-4);
    c.fillStyle="#d0c7ac"; c.fillRect(x+w/2-1,y,2,h); c.fillRect(x,y+h*.48,w,2);
    line([[x+4,y+3],[x+4,y+h*.45]],"rgba(226,237,224,.45)",1);
    poly([[x-4,y+h+1],[x+w+4,y+h+1],[x+w+5,y+h+5],[x-5,y+h+4]],"#e8ece4");
  }
  windowFront(176,249,29,34);
  windowFront(237,249,29,34);
  poly([[371,240],[387,235],[387,263],[371,269]],"#bab49c");
  poly([[374,242],[384,239],[384,260],[374,264]],"#526568");
  line([[379,240],[379,263]],"#c2bea8",1.4);
  line([[373,253],[385,249]],"#c2bea8",1.4);
  line([[369,270],[389,264]],"#edf0e7",2.8);
  c.fillStyle="#686354"; c.fillRect(296,264,27,47);
  c.fillStyle="#807b65"; c.fillRect(299,267,21,43);
  c.fillStyle="#485b5d"; c.fillRect(302,270,15,13);
  line([[309.5,270],[309.5,283]],"#aaa48b",1);
  line([[302,276],[317,276]],"#aaa48b",1);
  c.strokeStyle="#625f4e"; c.lineWidth=1; c.strokeRect(302,289,15,17);
  ellipse(317,290,1,1,"#c5b58b");
  poly([[291,310],[326,310],[333,317],[287,317]],"#edf0e8");
  poly([[287,317],[332,317],[339,322],[282,322]],"#b8c8cd");
  line([[286,316],[331,316]],"#f7f6ed",2);
  ellipse(158,313,27,4,"#edf0e7");
  ellipse(235,317,53,4,"#e8ede6");

  // Ice winds toward the house between low, drifted banks.
  c.beginPath(); c.moveTo(384,318);
  c.bezierCurveTo(354,338,352,350,318,363);
  c.bezierCurveTo(275,379,230,386,215,411);
  c.bezierCurveTo(194,441,215,457,158,480);
  c.bezierCurveTo(130,491,101,499,74,512);
  c.lineTo(512,512); c.lineTo(512,464);
  c.bezierCurveTo(440,444,340,442,322,421);
  c.bezierCurveTo(304,403,338,385,362,370);
  c.bezierCurveTo(391,350,380,337,396,318);
  c.closePath();
  g=c.createLinearGradient(0,324,0,512);
  g.addColorStop(0,"#a8bbc0");g.addColorStop(.4,"#a7c2cf");g.addColorStop(1,"#7f9faa");
  c.fillStyle=g;c.fill();
  c.save();c.clip();
  for(let i=0;i<650;i++){
    const y=range(325,513),x=range(70,515);
    line([[x,y],[x+range(3,65),y+range(-.6,.6)]],rnd()>.45?"rgba(234,244,238,.15)":"rgba(72,110,125,.10)",range(.3,1.4));
  }
  for(let i=0;i<25;i++){
    let x=range(218,403),y=range(340,455);
    line([[x,y],[x-range(5,18),y+range(12,30)],[x+range(-10,12),y+range(32,50)]],"rgba(72,100,109,.10)",.7);
  }
  poly([[266,443],[294,435],[325,441],[386,456],[467,472],[493,481],[382,465]],"rgba(216,232,232,.32)");
  c.restore();
  c.beginPath();c.moveTo(384,318);c.bezierCurveTo(349,339,353,351,315,361);
  c.bezierCurveTo(271,376,222,386,208,409);c.bezierCurveTo(189,440,208,454,152,476);
  c.bezierCurveTo(123,488,93,497,70,509);
  c.strokeStyle="#f4f5ed";c.lineWidth=7;c.stroke();
  c.beginPath();c.moveTo(396,319);c.bezierCurveTo(380,342,394,348,362,371);
  c.bezierCurveTo(335,391,308,406,329,420);c.bezierCurveTo(351,439,449,442,512,463);
  c.strokeStyle="#d4e1e3";c.lineWidth=8;c.stroke();

  // Wind-shaped snow on the near meadow.
  for(let i=0;i<135;i++){
    const x=range(0,212), y=range(337,482);
    if(x>192-(y-380)*.3)continue;
    ellipse(x,y,range(3,27),range(.25,1.1),rnd()>.5?"rgba(247,248,239,.45)":"rgba(151,176,191,.13)");
  }
  poly([[0,382],[94,357],[177,346],[212,348],[114,374],[0,407]],"rgba(129,156,176,.13)");
  poly([[0,443],[98,411],[168,402],[122,424],[0,469]],"rgba(243,247,240,.39)");

  function fence(points, scale=1) {
    for(let i=0;i<points.length-1;i++){
      const a=points[i],b=points[i+1];
      for(const h of [10,22]){
        line([[a[0],a[1]-h*scale],[b[0],b[1]-h*scale]],"#7d7c6c",3*scale);
        line([[a[0],a[1]-h*scale-1.5],[b[0],b[1]-h*scale-1.5]],"#e9ede5",1.4*scale);
      }
    }
    for(const [x,y] of points){
      poly([[x-2*scale,y],[x+2.2*scale,y],[x+1.6*scale,y-29*scale],[x-2.5*scale,y-28*scale]],"#79776a");
      line([[x-1.4*scale,y-26*scale],[x-.9*scale,y-2]],"#aaa58e",.8*scale);
      ellipse(x-.5,y-29*scale,3.2*scale,1.4*scale,"#f4f3e9");
      ellipse(x,y+1,6*scale,1.5*scale,"#e7ece7");
    }
  }
  fence([[-6,342],[24,340],[55,339],[86,338],[115,337],[143,336]],.85);
  fence([[402,335],[430,340],[460,347],[490,354],[521,361]],.95);
  fence([[5,397],[43,385],[80,373],[115,362],[146,352]],1.07);

  // Foreground trees: irregular branching, bark highlights.
  tree(33,361,267,"#565d59",8.5,8,.88);
  tree(477,350,249,"#5b625e",7.4,8,.92);
  tree(499,358,196,"#747970",3.1,7,.9);
  line([[31,354],[29,310],[31,269],[29,232]],"rgba(182,180,157,.53)",1.6);
  line([[475,343],[476,308],[471,271],[472,242]],"rgba(181,182,160,.45)",1.4);
  ellipse(32,361,17,4,"#e7ece6");
  ellipse(479,351,17,4,"#e6ece6");

  // Dry grass and reeds emerging from the snow and ice.
  function tuft(x,y,s,col){
    for(let k=0;k<7;k++){
      let dx=range(-8,8)*s,h=range(5,22)*s;
      c.beginPath();c.moveTo(x+range(-3,3)*s,y);
      c.quadraticCurveTo(x+dx*.45,y-h*.65,x+dx,y-h);
      c.strokeStyle=col;c.lineWidth=range(.45,.85)*s;c.stroke();
      if(rnd()<.32)line([[x+dx,y-h],[x+dx+range(-2,2),y-h-3*s]],col,1*s);
    }
  }
  for(let i=0;i<32;i++){
    const y=range(363,508);
    const x=y<418?range(188,211):range(112,186);
    if(rnd()<.6)tuft(x,y,range(.35,.8),"rgba(119,116,89,.55)");
  }
  for(let i=0;i<22;i++)tuft(range(401,519),range(370,436),range(.4,.75),"rgba(131,125,97,.45)");
  tuft(57,473,1,"#918e72");tuft(12,445,.7,"#989882");
  tuft(464,484,.9,"#7c8374");

  // Tiny granular variations keep snow, sky, and masonry photographic.
  const noise = document.createElement("canvas");
  noise.width = noise.height = 1024;
  const nc=noise.getContext("2d"), image=nc.createImageData(1024,1024);
  for(let i=0;i<image.data.length;i+=4){
    let n=Math.floor(range(65,200));
    image.data[i]=image.data[i+1]=image.data[i+2]=n;
    image.data[i+3]=12;
  }
  nc.putImageData(image,0,0);
  c.save();c.globalCompositeOperation="soft-light";c.drawImage(noise,0,0,512,512);c.restore();
  const vignette=c.createRadialGradient(258,235,150,256,256,370);
  vignette.addColorStop(0,"rgba(58,77,86,0)");
  vignette.addColorStop(1,"rgba(58,77,86,.13)");
  c.fillStyle=vignette;c.fillRect(0,0,512,512);
}