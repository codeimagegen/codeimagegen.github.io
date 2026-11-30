async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#d9e4eb;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const poly = (p, fill, stroke, lw = 1) => {
    ctx.beginPath();
    p.forEach((q, i) => i ? ctx.lineTo(q[0], q[1]) : ctx.moveTo(q[0], q[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  };
  const line = (a, b, color, w = 1) => {
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b);
    ctx.strokeStyle = color; ctx.lineWidth = w; ctx.stroke();
  };
  const txt = (t, x, y, size, color, weight = "400", align = "center") => {
    ctx.font = `${weight} ${size}px Georgia, serif`;
    ctx.textAlign = align; ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(t, x, y);
  };

  // Sky and distant facades
  const sky = ctx.createLinearGradient(0, 0, 0, 290);
  sky.addColorStop(0, "#9dccdf"); sky.addColorStop(1, "#e9dfcc");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // distant left streetscape
  poly([[0,42],[84,30],[114,71],[114,292],[0,334]], "#b9aa96");
  poly([[0,67],[20,57],[24,289],[0,305]], "#938a82");
  for (let y = 80; y < 248; y += 38) line([0,y],[106,y-14],"#887c70",1);
  for (let x = 17; x < 102; x += 26) {
    for (let y = 84; y < 240; y += 43) {
      poly([[x,y],[x+14,y-2],[x+14,y+20],[x,y+22]], "#4c5960", "#766b60");
      line([x+7,y],[x+7,y+21],"#827d71");
    }
  }

  // right background beige building
  poly([[420,0],[512,0],[512,355],[442,332]], "#c5aa8d");
  for(let y=26;y<270;y+=44) line([426,y],[512,y+2],"#ab927b",1);
  for(let x=439;x<506;x+=29) {
    for(let y=43;y<250;y+=53) {
      poly([[x,y],[x+18,y+1],[x+17,y+28],[x,y+26]], "#59666b", "#9a806c");
      line([x+9,y+2],[x+9,y+27],"#d0bba0",1);
    }
  }

  // restaurant main facade shadow / building
  poly([[95,0],[425,0],[431,328],[70,350]], "#ddd9cd");
  poly([[104,0],[121,0],[101,337],[78,348]], "#aaa89f");
  poly([[406,0],[425,0],[431,328],[414,332]], "#b7b2a7");
  for(let y=14;y<326;y+=6) line([100,y],[420,y],"rgba(105,102,93,.10)",.6);

  // upper molding
  ctx.fillStyle="#f4f1e7"; ctx.fillRect(103,17,315,8);
  line([104,25],[418,25],"#aaa69c",1);

  // upper floor windows
  function windowBox(x,y,w,h) {
    ctx.fillStyle="#7c807b"; ctx.fillRect(x-3,y-3,w+6,h+6);
    ctx.fillStyle="#344955"; ctx.fillRect(x,y,w,h);
    ctx.fillStyle="#638192"; ctx.fillRect(x+2,y+2,w-4,h-4);
    line([x+w/2,y],[x+w/2,y+h],"#e0e0d7",1);
    line([x,y+h/2],[x+w,y+h/2],"#e0e0d7",1);
    ctx.fillStyle="#4b4137"; ctx.fillRect(x-5,y+h,w+10,8);
    ctx.fillStyle="#78472d"; ctx.fillRect(x-3,y+h+2,w+6,7);
    for(let i=0;i<12;i++){
      ctx.fillStyle=i%3===0?"#be2930":"#348047";
      ctx.beginPath();ctx.arc(x+rnd(0,w),y+h+rnd(-3,5),rnd(1.5,3),0,7);ctx.fill();
    }
  }
  windowBox(145,45,57,69);
  windowBox(309,45,57,69);

  // French flag
  poly([[146,108],[125,115],[146,123]], "#f4f1e8");
  poly([[125,115],[132,117],[132,120],[125,119]], "#23559a");
  poly([[132,117],[139,119],[139,122],[132,120]], "#f5f2e8");
  poly([[139,119],[146,121],[146,124],[139,122]], "#d43431");
  line([125,109],[125,122],"#5d5345",1);

  // sign
  ctx.fillStyle="#f9f7ef"; ctx.fillRect(107,128,309,46);
  line([106,128],[416,128],"#b9b4ab",1);
  line([106,174],[416,174],"#b9b4ab",1);
  txt("LE CONSULAT",258,151,27,"#9d2023","bold");
  txt("LE CONSULAT",259,150,27,"#ca3430","bold");

  // middle floor
  ctx.fillStyle="#ebe8de";ctx.fillRect(108,175,307,75);
  for (const x of [132,218,304,374]) {
    ctx.fillStyle="#7d2529";
    poly([[x-5,192],[x+39,192],[x+35,202],[x-2,202]], "#b33132", "#7d2225");
    ctx.fillStyle="#445964";ctx.fillRect(x,202,31,38);
    line([x+15,202],[x+15,240],"#cad5d5",1);
  }
  ctx.fillStyle="#b62628";ctx.fillRect(237,190,37,39);
  ctx.fillStyle="#fff9ec";ctx.fillRect(242,195,27,29);
  ctx.fillStyle="#b62628";ctx.beginPath();ctx.arc(255.5,209.5,8,0,Math.PI*2);ctx.fill();
  txt("C",255,210,12,"#fff7e8","bold");

  // lower facade
  ctx.fillStyle="#c6bdad";ctx.fillRect(93,249,336,93);
  ctx.fillStyle="#47433a";ctx.fillRect(111,258,286,82);
  for(let x=118;x<392;x+=48) {
    ctx.fillStyle="#786d5d";ctx.fillRect(x,264,31,68);
    ctx.fillStyle="#282e2e";ctx.fillRect(x+3,267,25,61);
  }

  // large striped awning silhouette
  poly([[72,248],[427,248],[455,311],[49,311]], "#204d4d", "#39433e", 1);
  const stripes = [
    [[72,248],[111,248],[89,311],[49,311]],
    [[111,248],[151,248],[134,311],[89,311]],
    [[151,248],[191,248],[180,311],[134,311]],
    [[191,248],[231,248],[225,311],[180,311]],
    [[231,248],[272,248],[272,311],[225,311]],
    [[272,248],[313,248],[318,311],[272,311]],
    [[313,248],[353,248],[364,311],[318,311]],
    [[353,248],[394,248],[409,311],[364,311]],
    [[394,248],[427,248],[455,311],[409,311]]
  ];
  stripes.forEach((s,i)=>poly(s,i%2===0?"#08726b":"#c3292d"));
  poly([[49,311],[455,311],[449,326],[56,326]], "#f3e7ce", "#66594c");
  for(let x=65;x<445;x+=52) poly([[x,311],[x+27,311],[x+25,325],[x-2,325]], (Math.floor((x-65)/52)%2===0)?"#08726b":"#c3292d");
  txt("RESTAURANT",119,318,10,"#f9edd7","bold");
  txt("LE CONSULAT",355,318,11,"#f9edd7","bold");

  // street ground
  poly([[0,330],[512,317],[512,512],[0,512]], "#9a988e");
  for(let y=338;y<512;y+=13){
    for(let x=(Math.floor(y/13)%2)*-8;x<520;x+=17){
      const yy=y+rnd(-2,2), xx=x+rnd(-2,2);
      poly([[xx,yy],[xx+14,yy-2],[xx+17,yy+7],[xx+4,yy+10],[xx-2,yy+5]], rnd(0,1)>.5?"#aaa69b":"#8c8b84", "#777871", .45);
    }
  }
  // pavement light
  const gl=ctx.createRadialGradient(259,334,4,259,380,210);
  gl.addColorStop(0,"rgba(255,241,197,.35)");gl.addColorStop(1,"rgba(255,255,255,0)");
  ctx.fillStyle=gl;ctx.fillRect(0,318,512,194);

  // parasol at right
  line([444,287],[450,438],"#4d4134",3);
  poly([[376,294],[444,255],[510,296],[505,307],[383,307]], "#bd252b", "#80252b",1);
  for(let x=387;x<504;x+=21) line([444,258],[x,303],"#e2615a",.8);
  ctx.fillStyle="#c32b2d";ctx.beginPath();ctx.arc(444,257,5,0,7);ctx.fill();

  // people
  function person(x,y,s,shirt,skin="#d49a75") {
    ctx.fillStyle="rgba(40,35,29,.22)";ctx.beginPath();ctx.ellipse(x,y+s*25,s*13,s*4,0,0,7);ctx.fill();
    ctx.fillStyle="#3c2e26";ctx.fillRect(x-s*5,y+s*12,s*4,s*16);ctx.fillRect(x+s*2,y+s*12,s*4,s*16);
    ctx.fillStyle=shirt;ctx.beginPath();ctx.ellipse(x,y+s*7,s*8,s*12,0,0,7);ctx.fill();
    ctx.fillStyle=skin;ctx.beginPath();ctx.arc(x,y-s*4,s*5,0,7);ctx.fill();
    ctx.fillStyle="#4a3327";ctx.beginPath();ctx.arc(x,y-s*7,s*5.2,3.2,6.2);ctx.fill();
    line([x-s*7,y+s*6],[x-s*12,y+s*14],skin,s*1.6);
    line([x+s*7,y+s*6],[x+s*12,y+s*14],skin,s*1.6);
  }

  // bistro tables and chairs
  function table(x,y,s=1) {
    ctx.fillStyle="#d7d0bb";ctx.beginPath();ctx.ellipse(x,y,s*15,s*5,0,0,7);ctx.fill();
    ctx.strokeStyle="#5e5140";ctx.lineWidth=1.4;ctx.stroke();
    line([x,y+3],[x-3,y+24],"#5a5042",2);line([x,y+3],[x+4,y+24],"#5a5042",2);
    line([x-9,y+25],[x+11,y+25],"#5a5042",1);
    ctx.fillStyle="#7a4d35";ctx.beginPath();ctx.arc(x-4,y-2,2.3,0,7);ctx.fill();
    ctx.fillStyle="#e9e7db";ctx.fillRect(x+4,y-4,4,6);
  }
  function chair(x,y,flip=1) {
    ctx.strokeStyle="#573f2c";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y,8,11,0,0,7);ctx.stroke();
    for(let i=-5;i<=5;i+=3) line([x+i,y-8],[x+i,y+8],"#ba9466",1);
    line([x-6,y+8],[x-8*flip,y+20],"#503c2e",1.5);
    line([x+6,y+8],[x+8*flip,y+20],"#503c2e",1.5);
  }

  chair(150,371,-1); chair(188,374,1); table(169,367,1);
  chair(250,365,-1); chair(286,366,1); table(268,359,1);
  chair(334,384,-1); chair(370,385,1); table(353,377,1);
  chair(429,365,-1); chair(472,368,1); table(451,358,1);
  person(150,351,.72,"#345d72"); person(190,353,.69,"#bd7a41");
  person(250,344,.76,"#d7c9a9","#bf805d"); person(285,347,.74,"#2c5360","#e0aa83");
  person(334,364,.65,"#9c3e37"); person(370,367,.63,"#695b91");
  person(428,345,.73,"#ece5d4","#bc825f"); person(473,349,.68,"#274956");

  // foreground strolling figures
  person(78,411,1.05,"#26485a","#c88b68");
  person(110,425,.87,"#b44635","#d69c79");
  person(401,414,.96,"#35494d","#d49a75");

  // bollards
  function bollard(x,y,s=1){
    ctx.fillStyle="#c6c1b4";
    poly([[x-s*6,y],[x+s*6,y],[x+s*7,y+s*26],[x-s*7,y+s*26]], "#c6c1b4","#8d8b83");
    ctx.beginPath();ctx.ellipse(x,y,s*6,s*3,0,0,7);ctx.fillStyle="#ded8ca";ctx.fill();
    line([x-s*4,y+s*23],[x+s*4,y+s*23],"#9b988f",1);
  }
  bollard(18,464,1); bollard(55,478,.82); bollard(476,449,1.05); bollard(505,431,.85);

  // hanging café lights
  for(let x=95;x<420;x+=37) {
    line([x,324],[x+3,332],"#352f29",.7);
    ctx.fillStyle="#f6d680";ctx.beginPath();ctx.arc(x+3,334,2,0,7);ctx.fill();
  }

  // subtle sun flecks
  for(let i=0;i<90;i++){
    ctx.fillStyle="rgba(255,247,211,.12)";
    ctx.beginPath();ctx.arc(rnd(0,512),rnd(0,512),rnd(.4,1.5),0,7);ctx.fill();
  }
}