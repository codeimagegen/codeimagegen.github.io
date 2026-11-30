async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  const W = 512, H = 512;

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }
  function glow(x, y, r, color) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, color);
    g.addColorStop(.25, color.replace(/[\d.]+\)$/, ".45)"));
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x-r, y-r, r*2, r*2);
  }
  function path(points, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(...p) : ctx.moveTo(...p));
    ctx.closePath();
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  ctx.fillStyle = gradient(0, 0, 0, H, [
    [0, "#020715"], [.34, "#07152d"], [.67, "#16253b"], [1, "#0d1824"]
  ]);
  ctx.fillRect(0, 0, W, H);

  const stars = [];
  for (let i = 0; i < 150; i++) {
    const x = Math.random() * W, y = Math.random() * 255;
    const r = Math.random() < .82 ? Math.random() * .75 : 1 + Math.random() * 1.3;
    stars.push([x,y,r,Math.random()]);
  }
  for (const [x,y,r,a] of stars) {
    ctx.fillStyle = `rgba(210,239,255,${.18 + a*.7})`;
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
  }
  [[74,60,1.6],[166,97,1.3],[420,75,1.8],[365,128,1.3],[298,42,1.2]].forEach(s => {
    glow(s[0],s[1],10,"rgba(205,245,255,.28)");
    ctx.fillStyle="#f7ffff"; ctx.beginPath();ctx.arc(s[0],s[1],s[2],0,7);ctx.fill();
  });

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const auroraBands = [
    { pts:[[0,86],[45,47],[94,69],[143,113],[193,103],[239,60],[284,40],[339,74],[392,116],[451,100],[512,39]], color:"rgba(68,255,182,.19)", width:50 },
    { pts:[[0,120],[52,90],[102,104],[151,151],[205,145],[252,95],[307,76],[354,104],[404,156],[457,139],[512,79]], color:"rgba(62,224,255,.17)", width:38 },
    { pts:[[0,61],[45,34],[101,50],[153,91],[204,88],[258,48],[312,30],[362,55],[414,94],[466,83],[512,30]], color:"rgba(151,255,126,.14)", width:23 }
  ];
  for (const b of auroraBands) {
    for (let layer = 0; layer < 4; layer++) {
      ctx.beginPath();
      b.pts.forEach((p,i) => i ? ctx.lineTo(p[0],p[1]+layer*7) : ctx.moveTo(p[0],p[1]+layer*7));
      ctx.lineWidth = b.width - layer*8;
      ctx.strokeStyle = b.color;
      ctx.filter = `blur(${10 + layer*4}px)`;
      ctx.stroke();
    }
  }
  ctx.filter = "none";
  ctx.restore();

  ctx.fillStyle = gradient(0, 245, 0, 390, [
    [0,"rgba(59,109,133,.1)"], [1,"rgba(11,24,34,.9)"]
  ]);
  ctx.fillRect(0,235,W,160);

  path([[0,300],[59,281],[108,293],[151,273],[206,295],[274,266],[324,283],[385,260],[450,285],[512,269],[512,385],[0,385]], "#172a3a");
  path([[0,330],[89,306],[165,326],[244,299],[337,322],[423,296],[512,314],[512,395],[0,395]], "#21394a", .8);

  ctx.fillStyle = gradient(0, 350, 0, 512, [
    [0,"#a7d4df"], [.18,"#79acbc"], [.56,"#406a7b"], [1,"#162d3a"]
  ]);
  ctx.fillRect(0,350,W,162);

  glow(337,352,125,"rgba(255,216,129,.32)");
  glow(338,365,67,"rgba(255,241,181,.45)");

  ctx.save();
  ctx.globalAlpha=.35;
  ctx.fillStyle="#daf7fa";
  for(let i=0;i<40;i++){
    const x=Math.random()*W, y=361+Math.random()*151;
    const w=16+Math.random()*55;
    ctx.beginPath();
    ctx.ellipse(x,y,w,2+Math.random()*4,0,0,Math.PI*2);
    ctx.fill();
  }
  ctx.restore();

  // Igloo outer form
  ctx.save();
  ctx.shadowColor = "rgba(255,220,135,.85)";
  ctx.shadowBlur = 25;
  ctx.fillStyle = "#b8e1e8";
  ctx.beginPath();
  ctx.arc(347,354,105,Math.PI,0);
  ctx.lineTo(452,388);
  ctx.lineTo(242,388);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.beginPath();
  ctx.arc(347,354,105,Math.PI,0);
  ctx.lineTo(452,389);ctx.lineTo(242,389);ctx.closePath();
  ctx.clip();
  ctx.fillStyle = gradient(245,260,447,402, [
    [0,"#82b7c9"], [.34,"#ccecf0"], [.68,"#a6d6df"], [1,"#719faf"]
  ]);
  ctx.fillRect(235,242,225,153);

  ctx.strokeStyle="rgba(66,125,143,.68)";
  ctx.lineWidth=1.3;
  for(let row=0;row<6;row++){
    const y=286+row*18;
    const half=Math.sqrt(Math.max(0,105*105-(y-354)*(y-354)));
    ctx.beginPath(); ctx.moveTo(347-half,y);ctx.lineTo(347+half,y);ctx.stroke();
    const offset=(row%2)*18;
    for(let x=347-half+offset;x<347+half;x+=38){
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+4,y+18);ctx.stroke();
    }
  }
  ctx.restore();

  // ice rim and highlights
  ctx.strokeStyle="#e8feff";
  ctx.lineWidth=3;
  ctx.beginPath();ctx.arc(347,354,105,Math.PI,0);ctx.stroke();
  ctx.strokeStyle="rgba(72,127,145,.75)";
  ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(241,389);ctx.lineTo(453,389);ctx.stroke();

  // entrance tunnel
  ctx.save();
  ctx.shadowColor="rgba(255,209,111,.95)";
  ctx.shadowBlur=24;
  ctx.fillStyle="#92c5d0";
  ctx.beginPath();
  ctx.ellipse(307,384,48,41,0,Math.PI,0,true);
  ctx.lineTo(259,403);ctx.lineTo(355,403);ctx.closePath();
  ctx.fill();
  ctx.restore();
  ctx.fillStyle="#d9f3f2";
  ctx.beginPath();
  ctx.ellipse(307,386,36,30,0,Math.PI,0,true);
  ctx.lineTo(271,404);ctx.lineTo(343,404);ctx.closePath();ctx.fill();
  ctx.save();
  ctx.shadowColor="#ffd982";ctx.shadowBlur=22;
  ctx.fillStyle="#4a6064";
  ctx.beginPath();
  ctx.ellipse(307,388,25,22,0,Math.PI,0,true);
  ctx.lineTo(282,404);ctx.lineTo(332,404);ctx.closePath();ctx.fill();
  ctx.restore();
  ctx.strokeStyle="rgba(81,136,148,.8)";ctx.lineWidth=1.2;
  ctx.beginPath();ctx.ellipse(307,386,36,30,0,Math.PI,0,true);ctx.stroke();

  // foreground snowdrifts
  path([[0,421],[58,405],[125,413],[185,434],[259,417],[328,431],[399,412],[463,419],[512,402],[512,512],[0,512]], "#244555");
  path([[0,448],[82,430],[170,450],[246,439],[327,450],[422,430],[512,446],[512,512],[0,512]], "#193746", .9);
  ctx.strokeStyle="rgba(173,221,228,.45)";
  ctx.lineWidth=2;
  [[15,430,130,418],[354,440,494,424],[108,472,263,461],[10,485,94,475]].forEach(a=>{
    ctx.beginPath();ctx.moveTo(a[0],a[1]);ctx.quadraticCurveTo((a[0]+a[2])/2,a[1]-9,a[2],a[3]);ctx.stroke();
  });

  // figure shadow
  ctx.fillStyle="rgba(5,14,20,.45)";
  ctx.beginPath();ctx.ellipse(213,441,37,8,-.13,0,Math.PI*2);ctx.fill();

  // solitary person
  ctx.save();
  ctx.shadowColor="rgba(108,233,225,.25)";
  ctx.shadowBlur=8;
  ctx.fillStyle="#071219";
  ctx.beginPath();ctx.arc(210,340,12,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#0b1720";
  ctx.beginPath();
  ctx.moveTo(200,354);
  ctx.quadraticCurveTo(207,348,217,352);
  ctx.lineTo(225,403);
  ctx.lineTo(218,427);
  ctx.lineTo(207,427);
  ctx.lineTo(205,389);
  ctx.lineTo(199,429);
  ctx.lineTo(188,429);
  ctx.lineTo(194,386);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle="#0a151c";ctx.lineWidth=7;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(199,360);ctx.lineTo(183,385);ctx.stroke();
  ctx.beginPath();ctx.moveTo(218,360);ctx.lineTo(229,382);ctx.stroke();
  ctx.restore();
  ctx.fillStyle="rgba(177,224,226,.32)";
  ctx.beginPath();ctx.arc(207,337,5,0,Math.PI*2);ctx.fill();

  // subtle falling ice crystals
  ctx.fillStyle="rgba(225,250,255,.5)";
  for(let i=0;i<30;i++){
    const x=Math.random()*512,y=150+Math.random()*270;
    const r=Math.random()*.8+.2;
    ctx.fillRect(x,y,r,r*2);
  }

  const vignette = ctx.createRadialGradient(256,255,220,256,255,410);
  vignette.addColorStop(.58,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(0,4,12,.6)");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
}