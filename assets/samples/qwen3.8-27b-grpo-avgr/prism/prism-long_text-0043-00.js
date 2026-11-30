async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#dbe3e3;";
  
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const poly = (pts, fill, stroke, lw = 1) => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };
  const line = (pts, color, lw = 1) => {
    ctx.beginPath();
    pts.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.strokeStyle = color; ctx.lineWidth = lw; ctx.stroke();
  };
  const ellipse = (x,y,rx,ry,fill,stroke) => {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(fill){ctx.fillStyle=fill;ctx.fill();} if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}
  };
  const txt = (s,x,y,size,color,font="Arial",align="left") => {
    ctx.font = `${size}px ${font}`;
    ctx.textAlign = align; ctx.textBaseline = "middle";
    ctx.fillStyle = color; ctx.fillText(s,x,y);
  };

  // Sky
  let sky = ctx.createLinearGradient(0,0,0,250);
  sky.addColorStop(0,"#9bc4d8"); sky.addColorStop(1,"#e6e4d7");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);

  // Background Montmartre buildings
  poly([[0,75],[56,65],[106,91],[106,267],[0,288]],"#c8a27b");
  poly([[0,82],[47,74],[99,98],[99,119],[0,103]],"#765e55");
  for(let y=112;y<245;y+=28) for(let x=7;x<95;x+=24) {
    ctx.fillStyle="#4a4a45"; ctx.fillRect(x,y,11,17);
    ctx.strokeStyle="#e5d5b7"; ctx.lineWidth=2; ctx.strokeRect(x,y,11,17);
  }
  poly([[405,68],[512,45],[512,288],[411,251]],"#be8d62");
  poly([[405,68],[512,45],[512,65],[405,92]],"#795e56");
  for(let y=104;y<235;y+=29) for(let x=426;x<510;x+=25) {
    ctx.fillStyle="#454744"; ctx.fillRect(x,y,12,18);
    ctx.strokeStyle="#ead8b6";ctx.lineWidth=2;ctx.strokeRect(x,y,12,18);
  }
  // distant roofs
  poly([[30,58],[61,30],[93,72]],"#874e3e");
  poly([[447,55],[482,18],[512,28],[512,58]],"#754739");
  for(let x=454;x<512;x+=14) line([[x,57],[x+14,39]],"#b6815c",2);

  // side narrow houses
  poly([[93,108],[151,93],[175,267],[112,292]],"#e1c48f","#8e7760",1);
  poly([[93,108],[151,93],[151,116],[94,132]],"#745c50");
  for(let y=139;y<247;y+=34) {
    ctx.fillStyle="#424945";ctx.fillRect(119,y,17,22);
    ctx.strokeStyle="#f5e2b7";ctx.lineWidth=2;ctx.strokeRect(119,y,17,22);
  }

  // Main restaurant facade
  poly([[161,84],[338,67],[365,292],[151,299]],"#f2f0e5","#9d9a91",1.5);
  // facade shading
  poly([[322,71],[338,67],[365,292],[343,287]],"#d7d2c7");
  poly([[161,84],[181,90],[181,294],[151,299]],"#ddd8ca");

  // cornice
  poly([[151,83],[339,65],[341,75],[153,94]],"#fffdf4","#a49c8d",1);
  poly([[154,75],[336,58],[338,66],[153,84]],"#e7e0d3");
  for(let x=164;x<333;x+=13) line([[x,78],[x,89]],"#b9b2a7",1);

  // upper windows
  function windowBox(x,y,w,h) {
    ctx.fillStyle="#635d57";ctx.fillRect(x,y,w,h);
    ctx.fillStyle="#a8cbd1";ctx.fillRect(x+4,y+4,w-8,h-8);
    ctx.fillStyle="#edf1e9";ctx.fillRect(x+w/2-2,y+4,4,h-8);
    ctx.fillRect(x+4,y+h/2-2,w-8,4);
    ctx.strokeStyle="#faf8ed";ctx.lineWidth=2;ctx.strokeRect(x,y,w,h);
    ctx.fillStyle="#6f7951";ctx.fillRect(x-4,y+h,w+8,5);
    for(let i=0;i<7;i++){
      const fx=x+3+i*(w-5)/6;
      ctx.fillStyle=i%2?"#4c7a43":"#698b4a";ctx.fillRect(fx,y+h-1,4,5);
      ctx.fillStyle=i%2?"#c93132":"#ee4e46";
      ellipse(fx+2,y+h-3,2.5,2.5,ctx.fillStyle);
    }
  }
  windowBox(184,106,56,48);
  windowBox(268,96,57,49);
  // French flag
  line([[207,108],[207,77]],"#555",1);
  poly([[208,78],[232,80],[231,91],[208,90]],"#1f4f91");
  poly([[208,78],[216,79],[215,90],[208,90]],"#fff");
  poly([[216,79],[232,80],[231,91],[223,91]],"#d43837");

  // sign band
  poly([[164,166],[344,151],[347,190],[166,204]],"#fcfaf0","#9e9689",1);
  txt("LE CONSULAT",254,178,21,"#c42b29","Georgia","center");
  ctx.strokeStyle="#f5e9dc";ctx.lineWidth=1;ctx.strokeText("LE CONSULAT",254,178);

  // first floor windows
  function smallWindow(x,y,w,h) {
    poly([[x-5,y],[x+w+5,y-2],[x+w+3,y+h],[x-3,y+h+2]],"#5c5953");
    poly([[x,y+2],[x+w,y],[x+w-2,y+h-3],[x+2,y+h-1]],"#79aab5");
    ctx.fillStyle="#e5eee9";ctx.fillRect(x+w/2-1,y+2,3,h-4);
    ctx.fillRect(x+2,y+h/2-1,w-4,3);
    // red awning
    poly([[x-8,y-7],[x+w+8,y-9],[x+w+5,y+2],[x-5,y+4]],"#bf2829","#822221",1);
    for(let k=0;k<4;k++) line([[x-5+k*(w+14)/4,y-7],[x+1+k*(w+12)/4,y+2]],"#e55048",1);
  }
  smallWindow(183,218,50,50);
  smallWindow(282,209,51,50);

  // logo between windows
  ctx.save();
  ctx.translate(255,239); ctx.rotate(-0.05);
  ctx.fillStyle="#c62d2c";ctx.fillRect(-15,-14,31,29);
  ctx.fillStyle="#fffdf2";ctx.fillRect(-11,-10,23,21);
  ctx.strokeStyle="#a92022";ctx.lineWidth=2;ctx.strokeRect(-11,-10,23,21);
  txt("LC",-0.5,1,13,"#c52b29","Georgia","center");
  ctx.restore();

  // ground floor dark opening
  poly([[169,278],[347,268],[350,365],[163,382]],"#354344","#78746a",1);
  // interior warmth
  poly([[181,289],[335,281],[337,350],[177,365]],"#714e39");
  for(let x=190;x<330;x+=25) {
    ctx.fillStyle="#e7b75a";ctx.globalAlpha=.55;ctx.fillRect(x,293,12,45);ctx.globalAlpha=1;
  }
  // door
  ctx.fillStyle="#513c32";ctx.fillRect(270,281,48,77);
  ctx.fillStyle="#81999a";ctx.fillRect(276,289,15,57);ctx.fillRect(295,287,17,59);
  ellipse(307,320,1.5,1.5,"#e8d5a2");

  // Awning top broad striped
  poly([[137,257],[357,241],[373,282],[148,307]],"#147d7d","#554e48",1);
  const stripes = [
    [[139,258],[161,256],[173,300],[150,304]],
    [[181,254],[203,252],[211,295],[188,299]],
    [[223,250],[247,248],[252,291],[228,294]],
    [[268,247],[292,245],[294,286],[270,289]],
    [[312,244],[335,242],[340,281],[316,284]],
    [[354,241],[357,241],[373,282],[345,279]]
  ];
  stripes.forEach((p,i)=>poly(p,i%2?"#c72e2e":"#e8463a"));
  // awning valance
  poly([[148,302],[373,277],[374,294],[364,305],[353,294],[342,305],[330,294],[318,304],[306,293],[294,303],[282,292],[270,302],[258,291],[246,301],[234,290],[222,300],[210,289],[198,299],[186,288],[174,297],[162,287],[150,296]],"#126f72","#563e3b",1);
  txt("RESTAURANT",188,300,7,"#f9e7c9","Georgia");
  txt("LE CONSULAT",284,290,8,"#fff1d9","Georgia");

  // pavement background
  poly([[0,282],[145,295],[376,282],[512,262],[512,512],[0,512]],"#9c9584");
  // street perspective blocks
  for(let i=0;i<28;i++){
    let y=305+i*10;
    let left=10-i*3, right=480+i*6;
    line([[left,y],[right,y]],i%3===0?"#c2baa5":"#817b70",.7);
  }
  // cobblestones
  for(let row=0;row<15;row++){
    let y=315+row*12;
    let count=20-row;
    for(let j=0;j<count;j++){
      let x=10+j*26+(row%2)*13;
      let ww=19-(row*.35), hh=7+(row*.08);
      ellipse(x,y,ww,hh,row%3===0?"#aaa496":"#8d887d","#726f68");
    }
  }

  // tables / chairs function
  function bistroChair(x,y,s=1) {
    ctx.strokeStyle="#4b3b31";ctx.lineWidth=2*s;
    line([[x,y],[x-4*s,y+28*s]],"#4b3b31",2*s);
    line([[x+15*s,y],[x+20*s,y+28*s]],"#4b3b31",2*s);
    ellipse(x+7.5*s,y+3,10*s,12*s,"#8b7659","#463b32");
    for(let k=-1;k<=1;k++) line([[x+7*k*s,y-5*s],[x+9*k*s,y+7*s]],"#c3ac82",1*s);
    line([[x+1*s,y+10*s],[x+15*s,y+9*s]],"#44372f",1*s);
  }
  function table(x,y,s=1) {
    ellipse(x,y,14*s,4*s,"#d8c8a5","#594b3e");
    line([[x,y+3*s],[x,y+22*s]],"#4b4038",2*s);
    line([[x,y+21*s],[x-8*s,y+27*s]],"#4b4038",1.5*s);
    line([[x,y+21*s],[x+8*s,y+27*s]],"#4b4038",1.5*s);
  }

  // outdoor seating
  bistroChair(181,321,.9); bistroChair(218,320,.85);
  table(201,322,.85);
  bistroChair(253,311,.85); bistroChair(293,307,.8);
  table(273,311,.8);
  bistroChair(315,331,.9);
  table(340,332,1);

  // red parasol right
  ctx.strokeStyle="#5d4036";ctx.lineWidth=3;
  line([[411,265],[411,377]],"#5d4036",3);
  poly([[354,274],[411,232],[469,271],[456,279],[439,269],[420,280],[402,267],[381,280],[366,279]],"#b82829","#71322d",1);
  poly([[354,274],[411,232],[411,260],[381,280]],"#dc4940");
  poly([[411,232],[469,271],[439,269],[420,280]],"#e15a48");
  table(411,307,1.05);
  bistroChair(382,316,.9);bistroChair(442,314,.9);

  // patrons
  function person(x,y,shirt,pants,skin,scale=1,pose=0) {
    ellipse(x,y-26*scale,6*scale,7*scale,skin);
    poly([[x-7*scale,y-18*scale],[x+7*scale,y-18*scale],[x+10*scale,y+5*scale],[x+3*scale,y+10*scale],[x-7*scale,y+5*scale]],shirt);
    poly([[x-4*scale,y+8*scale],[x+2*scale,y+8*scale],[x-2*scale,y+27*scale],[x-9*scale,y+27*scale]],pants);
    poly([[x+2*scale,y+8*scale],[x+8*scale,y+8*scale],[x+13*scale,y+25*scale],[x+6*scale,y+27*scale]],pants);
    line([[x-5*scale,y-15*scale],[x-12*scale,y+pose*scale]],skin,3*scale);
    line([[x+6*scale,y-15*scale],[x+13*scale,y+pose*scale]],skin,3*scale);
  }
  person(202,323,"#d8c5a5","#354b54","#b97f61",.75,3);
  person(273,316,"#356a78","#514438","#c58b68",.72,-4);
  person(341,337,"#d24b35","#35414b","#b97b5c",.85,4);
  person(411,319,"#e1d2ae","#55493d","#bf8060",.82,-2);
  person(166,350,"#7c9b9c","#39424a","#c08a67",.88,0);
  person(475,326,"#8c4038","#37444b","#bd8467",.82,2);

  // foreground bollards
  function bollard(x,y,s=1) {
    ellipse(x,y,9*s,4*s,"#c9c4b3","#817e73");
    ctx.fillStyle="#d6d0bd";ctx.fillRect(x-7*s,y-24*s,14*s,23*s);
    ellipse(x,y-24*s,7*s,3.5*s,"#ece4cf","#827c70");
    ctx.fillStyle="rgba(255,255,255,.4)";ctx.fillRect(x-4*s,y-21*s,2*s,16*s);
  }
  bollard(35,448,.9); bollard(111,462,.75); bollard(465,439,.92); bollard(492,464,.72);

  // foreground pedestrians
  person(61,432,"#d55342","#34404a","#c18b68",1.1,-6);
  person(448,441,"#456c79","#41434a","#b97b5d",1.05,4);
  person(103,383,"#e1d4b5","#55463a","#b7795c",.72,0);

  // warm sunlight vignette
  let vignette=ctx.createRadialGradient(258,220,110,258,250,420);
  vignette.addColorStop(0,"rgba(255,235,179,0)");
  vignette.addColorStop(1,"rgba(75,58,42,.18)");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);

  // subtle grain
  ctx.globalAlpha=.08;
  for(let i=0;i<5000;i++){
    ctx.fillStyle=Math.random()>.5?"#fff":"#1d2425";
    ctx.fillRect(Math.random()*W,Math.random()*H,1,1);
  }
  ctx.globalAlpha=1;
}