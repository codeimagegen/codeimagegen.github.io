async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d7e7ee";

  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, Math.min(2, devicePixelRatio || 1));
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;

  function poly(points, fill, stroke = null, sw = 1) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = sw; ctx.stroke(); }
  }
  function rect(x,y,w,h,fill,stroke=null,sw=1) {
    if (fill) { ctx.fillStyle = fill; ctx.fillRect(x,y,w,h); }
    if (stroke) { ctx.strokeStyle=stroke; ctx.lineWidth=sw; ctx.strokeRect(x,y,w,h); }
  }
  function line(x1,y1,x2,y2,color,w=1) {
    ctx.beginPath(); ctx.moveTo(x1,y1); ctx.lineTo(x2,y2);
    ctx.strokeStyle=color; ctx.lineWidth=w; ctx.stroke();
  }
  function ellipse(x,y,rx,ry,fill,stroke=null,sw=1) {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke();}
  }
  function text(t,x,y,size,color,font="Arial",align="left",weight="normal") {
    ctx.font = `${weight} ${size}px ${font}`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillStyle = color;
    ctx.fillText(t,x,y);
  }
  function rounded(x,y,w,h,r,fill,stroke=null,sw=1) {
    ctx.beginPath();
    ctx.roundRect(x,y,w,h,r);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=sw;ctx.stroke();}
  }

  // sky and distant warm Parisian buildings
  const sky = ctx.createLinearGradient(0,0,0,300);
  sky.addColorStop(0,"#8ec2d8"); sky.addColorStop(.55,"#dbe9e8"); sky.addColorStop(1,"#f4d5ae");
  rect(0,0,W,H,sky);
  poly([[0,112],[47,107],[47,247],[0,259]],"#c9a999");
  poly([[0,150],[79,132],[92,258],[0,276]],"#b9988c");
  poly([[363,94],[420,105],[420,279],[355,264]],"#b99b91");
  poly([[416,125],[512,111],[512,282],[414,275]],"#d0b29a");
  for(let x=8;x<95;x+=22){ rect(x,157+(x%3)*5,11,18,"#526675"); rect(x,208+(x%4)*3,10,20,"#667782");}
  for(let x=410;x<512;x+=25){rect(x,150+(x%5),12,20,"#536877");rect(x,207,11,20,"#846e68");}
  // distant roof lines and chimneys
  poly([[0,108],[55,91],[91,104],[124,91],[162,113],[0,143]],"#7c716e");
  poly([[374,99],[414,85],[449,105],[512,88],[512,126],[374,128]],"#716967");
  for(let i=0;i<7;i++) rect(12+i*43,85-(i%2)*10,8,29,"#675d5c");

  // street and sidewalk
  poly([[0,267],[512,263],[512,512],[0,512]],"#8d8580");
  poly([[0,263],[106,256],[168,276],[0,332]],"#bbb1a4");
  poly([[350,264],[512,269],[512,332],[397,290]],"#b9ac9e");
  // cobblestones perspective
  for(let y=292;y<512;y+=16){
    let spread=(y-270)*.42;
    for(let x=-40;x<560;x+=31+(y%3)){
      let xx=x + (y-290)*.08;
      ctx.beginPath();
      ctx.ellipse(xx,y,15+spread*.06,4.6,"0",0,0);
      ctx.fillStyle = ((x+y)%3===0) ? "#a79d95" : "#978f89";
      ctx.fill();
      ctx.strokeStyle="#756f6c";ctx.lineWidth=.6;ctx.stroke();
    }
  }
  // curved roadway highlight
  ctx.beginPath(); ctx.moveTo(0,362); ctx.quadraticCurveTo(180,311,512,347);
  ctx.strokeStyle="rgba(229,214,190,.45)";ctx.lineWidth=14;ctx.stroke();

  // main narrow facade shadow and structure
  poly([[104,53],[350,59],[366,292],[98,292]],"#d8d8d2","#827d78",1.5);
  poly([[104,53],[350,59],[344,73],[109,68]],"#f6f4ed");
  // side bevel
  poly([[350,59],[366,292],[350,294],[340,64]],"#b9b9b3");
  // subtle facade blocks
  for(let y=75;y<278;y+=31) line(109,y,349,y+1,"rgba(160,157,151,.23)",1);
  line(161,69,159,286,"#b6b4ae",1);
  line(277,70,278,286,"#b6b4ae",1);

  // top windows
  function windowBox(x,y,w,h) {
    rect(x,y,w,h,"#4e6670","#71645d",2);
    rect(x+4,y+4,w/2-6,h-8,"#7895a0");
    rect(x+w/2+2,y+4,w/2-6,h-8,"#6c8792");
    line(x+w/2,y+2,x+w/2,y+h-2,"#d4c8b7",2);
    line(x+3,y+h*.48,x+w-3,y+h*.48,"#9a9c96",1);
  }
  windowBox(125,83,78,59); windowBox(259,87,71,56);
  // curtains
  poly([[129,87],[143,88],[143,122],[130,130]],"rgba(238,226,198,.8)");
  poly([[325,91],[313,92],[313,125],[326,131]],"rgba(239,225,196,.8)");
  // flower boxes and blooms
  function flowers(x,y,w) {
    rounded(x,y,w,10,2,"#694943","#493a37",1);
    for(let i=0;i<9;i++){
      let fx=x+5+i*(w-10)/8, fy=y-4-(i%2)*4;
      line(fx,fy+8,fx,fy+17,"#3a704d",1);
      ellipse(fx-3,fy,3.8,4.2,"#c92832");
      ellipse(fx+2,fy+1,3.5,4,"#e14742");
      ellipse(fx,fy-3,3,3.5,"#b81e2c");
    }
  }
  flowers(119,141,91); flowers(256,143,77);
  // French flag
  rect(143,119,3,26,"#443d36");
  poly([[146,120],[164,120],[164,132],[146,132]],"#f6f0df");
  rect(146,120,6,12,"#263f89"); rect(158,120,6,12,"#d32e38");

  // sign
  rect(114,150,225,43,"#f4f2e9","#aaa59c",1);
  text("LE CONSULAT",226,172,24,"#b62c2e","Georgia","center","bold");
  // tiny dimensional offset
  text("LE CONSULAT",228,174,24,"rgba(91,42,37,.28)","Georgia","center","bold");

  // first floor windows
  function lowerWindow(x,y,w,h){
    rect(x,y,w,h,"#526a72","#746963",2);
    rect(x+5,y+5,w/2-7,h-9,"#718d96");
    rect(x+w/2+2,y+5,w/2-7,h-9,"#66818c");
    line(x+w/2,y+2,x+w/2,y+h-2,"#ddd0bd",2);
    line(x+3,y+h*.55,x+w-3,y+h*.55,"#aaa89d",1);
  }
  lowerWindow(117,199,77,64); lowerWindow(266,199,72,64);
  // red little awnings
  function awning(x,y,w) {
    poly([[x,y],[x+w,y],[x+w-4,y+12],[x+4,y+12]],"#c33132","#892827",1);
    for(let i=0;i<4;i++) poly([[x+i*w/4,y],[x+(i+1)*w/4,y],[x+(i+1)*w/4-3,y+12],[x+i*w/4+1,y+12]],i%2?"#f1d6bf":"#bd3032");
  }
  awning(115,194,80); awning(264,194,75);
  // logo between windows
  rect(218,207,34,34,"#f2ede2","#8c7770",1);
  rect(222,211,26,26,"#c73536");
  text("C",235,224,22,"#fff4dc","Georgia","center","bold");

  // ground dark shop opening
  rect(101,261,257,76,"#483d39");
  // interior glow
  rect(108,269,244,45,"#665148");
  for(let i=0;i<7;i++) ellipse(121+i*35,280+(i%2)*6,8,5,"#d99c4e");
  // broad striped awning
  poly([[89,257],[363,259],[376,301],[82,298]],"#176f73","#554b46",1.5);
  let stripes=7;
  for(let i=0;i<stripes;i++){
    let x=89+i*39;
    poly([[x,257],[x+20,257],[x+31,299],[x+9,299]],i%2?"#bd3031":"#237b7a");
  }
  // awning top seam
  line(89,257,363,259,"#eee0c8",2);
  text("RESTAURANT",145,289,10,"#f6e5cc","Georgia","center","bold");
  text("LE CONSULAT",285,290,10,"#f6e5cc","Georgia","center","bold");

  // outdoor cafe dark shade and tables
  // patrons behind tables
  function person(x,y,scale=1,shirt="#345d68") {
    ellipse(x,y-26*scale,6*scale,7*scale,"#b87757");
    ellipse(x,y-12*scale,9*scale,14*scale,shirt);
    line(x-5*scale,y-1*scale,x-9*scale,y+17*scale,"#333d40",3*scale);
    line(x+5*scale,y-1*scale,x+10*scale,y+17*scale,"#333d40",3*scale);
    line(x-5*scale,y-16*scale,x-16*scale,y-4*scale,"#b87757",3*scale);
    line(x+6*scale,y-15*scale,x+14*scale,y-7*scale,"#b87757",3*scale);
  }
  person(130,340,.9,"#d28a51"); person(179,337,.8,"#526d83");
  person(235,343,.9,"#6c3543"); person(298,341,.85,"#d1b05c");
  person(338,337,.72,"#3d5964");
  // table shadows
  ellipse(128,370,40,9,"rgba(45,39,37,.38)");
  ellipse(222,373,42,9,"rgba(45,39,37,.38)");
  ellipse(310,372,42,9,"rgba(45,39,37,.35)");
  function table(x,y,s=1){
    ellipse(x,y,29*s,8*s,"#6d4430","#392d28",1);
    ellipse(x,y-2,27*s,7*s,"#b78355","#523d32",1);
    ellipse(x,y-3,24*s,5*s,"#ddd0af");
    line(x,y+4*s,x-4*s,y+31*s,"#493a34",3*s);
    line(x,y+4*s,x+7*s,y+29*s,"#493a34",2*s);
    ellipse(x-12*s,y-4*s,3*s,2*s,"#a82f2e");
    ellipse(x+9*s,y-3*s,3*s,2*s,"#6e9c9b");
  }
  table(128,365,1); table(222,367,1.05); table(310,365,.95);
  // chairs wicker
  function chair(x,y,flip=1){
    ctx.strokeStyle="#6e4935";ctx.lineWidth=3;
    ctx.beginPath();ctx.arc(x,y,11,Math.PI,Math.PI*2);ctx.stroke();
    line(x-10,y,x-8,y+20,"#6e4935",3); line(x+10,y,x+9,y+20,"#6e4935",3);
    line(x-8,y+17,x+8,y+17,"#6e4935",2);
    for(let i=-6;i<=6;i+=4) line(x+i,y-8,x+i,y+8,"#9d6d48",.7);
  }
  chair(92,355); chair(160,357); chair(190,363); chair(252,360); chair(278,354); chair(344,357);

  // red parasol
  line(430,257,430,382,"#514238",3);
  poly([[371,263],[489,266],[475,247],[459,238],[437,234],[412,239],[390,249]],"#be3132","#84282d",1);
  poly([[371,263],[430,263],[430,234],[411,239],[390,249]],"#d2463e");
  poly([[430,263],[489,266],[475,247],[459,238],[437,234]],"#b82931");
  ellipse(430,264,59,5,"#8e292c");
  table(431,397,.9);
  person(408,383,.72,"#4b6370"); person(462,382,.7,"#c58256");

  // foreground stone bollards
  function bollard(x,y,s=1){
    ellipse(x,y,15*s,5*s,"#70665d");
    rounded(x-11*s,y-33*s,22*s,34*s,4*s,"#d2c8b8","#92887e",1);
    ellipse(x,y-33*s,11*s,4*s,"#e6dfd1","#999087",1);
    line(x-7*s,y-27*s,x-7*s,y-5*s,"rgba(255,255,255,.33)",2);
  }
  bollard(34,466,1.05); bollard(84,492,.9); bollard(477,470,1.02);
  // foreground scattered highlights
  for(let i=0;i<25;i++){
    const x=(i*73)%512, y=405+(i*37)%100;
    ellipse(x,y,1.4,1,"#c5b9aa");
  }
  // warm photographic vignette
  const vignette=ctx.createRadialGradient(255,245,170,255,255,380);
  vignette.addColorStop(0,"rgba(255,245,215,0)");
  vignette.addColorStop(1,"rgba(48,38,32,.18)");
  rect(0,0,512,512,vignette);
}