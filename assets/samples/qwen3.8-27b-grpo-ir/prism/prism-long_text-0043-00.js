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
  const ellipse = (x,y,rx,ry,fill) => {
    ctx.beginPath(); ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
    ctx.fillStyle=fill; ctx.fill();
  };
  const rr = (x,y,w,h,r,fill,stroke) => {
    ctx.beginPath(); ctx.roundRect(x,y,w,h,r);
    if(fill){ctx.fillStyle=fill;ctx.fill();}
    if(stroke){ctx.strokeStyle=stroke;ctx.stroke();}
  };

  // soft sky and distant haze
  const sky = ctx.createLinearGradient(0,0,0,235);
  sky.addColorStop(0,"#8eb8ca"); sky.addColorStop(.58,"#dce4dd"); sky.addColorStop(1,"#e8dfd0");
  ctx.fillStyle=sky; ctx.fillRect(0,0,W,H);

  // distant Montmartre buildings
  poly([[0,75],[39,59],[88,80],[105,212],[0,242]],"#b9b5aa");
  poly([[0,104],[20,86],[52,93],[64,193],[0,214]],"#c7c1b2");
  for(let y=103;y<180;y+=21){
    for(let x=6;x<51;x+=14) {
      ctx.fillStyle="#6d7472"; ctx.fillRect(x,y,7,11);
      ctx.fillStyle="#d4d0bc"; ctx.fillRect(x+1,y+1,5,8);
    }
  }
  poly([[420,48],[512,25],[512,239],[387,213]],"#bcb6a8");
  poly([[449,57],[469,52],[469,194],[442,201]],"#a9a499");
  for(let y=80;y<176;y+=25) for(let x=462;x<507;x+=18){
    ctx.fillStyle="#656d6d";ctx.fillRect(x,y,10,16);
    ctx.fillStyle="#d7d0bc";ctx.fillRect(x+2,y+2,6,11);
  }
  // distant roofs
  poly([[430,54],[462,25],[512,21],[512,37],[470,43]],"#756d66");
  poly([[449,29],[466,7],[472,7],[469,48]],"#6d6863");
  ellipse(464,12,3,7,"#544f4d");

  // main building shadow
  poly([[111,36],[407,50],[421,343],[92,348]],"rgba(62,57,50,.34)");

  // facade
  const wall = ctx.createLinearGradient(90,0,420,0);
  wall.addColorStop(0,"#e9e5d9"); wall.addColorStop(.55,"#fffdf2"); wall.addColorStop(1,"#d9d7cc");
  poly([[113,34],[397,47],[407,325],[93,327]],wall,"#b5b1a5",1);

  // roof cornice
  poly([[106,31],[399,44],[405,56],[101,47]],"#c5c0b4","#8e8a80");
  poly([[101,47],[405,56],[403,65],[98,58]],"#f6f2e5","#aaa59a");
  line([[109,65],[398,73]],"#c5c0b3",2);
  line([[103,99],[400,107]],"#d0ccc0",2);

  // vertical facade seams
  line([[116,61],[101,321]],"rgba(158,153,141,.38)",1);
  line([[390,70],[399,319]],"rgba(157,152,141,.35)",1);

  // upper windows
  function upperWindow(x,y,w,h){
    ctx.fillStyle="#756f65";ctx.fillRect(x-3,y-3,w+6,h+7);
    ctx.fillStyle="#b7d1d5";ctx.fillRect(x,y,w,h);
    const gl=ctx.createLinearGradient(x,y,x,y+h);
    gl.addColorStop(0,"#d8e4df");gl.addColorStop(1,"#78989c");
    ctx.fillStyle=gl;ctx.fillRect(x+2,y+2,w-4,h-4);
    ctx.fillStyle="#eee9d8";ctx.fillRect(x+w/2-2,y,4,h);
    ctx.fillRect(x,y+h/2-2,w,4);
    // shutters
    ctx.fillStyle="#586e65";ctx.fillRect(x-8,y-2,7,h+5);ctx.fillRect(x+w+1,y-2,7,h+5);
    for(let i=0;i<4;i++) line([[x-7,y+7+i*12],[x-2,y+10+i*12]],"#9aaa96",1);
  }
  upperWindow(145,78,65,58);
  upperWindow(282,84,65,59);

  // flower boxes
  function flowerBox(x,y,w){
    poly([[x,y],[x+w,y+2],[x+w-3,y+10],[x+3,y+8]],"#765b3c","#493c2d");
    for(let i=0;i<w/8;i++){
      const fx=x+5+i*8+(i%2)*2, fy=y+2-(i%3)*2;
      ellipse(fx,fy,4,3,"#b52627");
      ellipse(fx+2,fy-3,3,3,"#d44237");
      line([[fx,fy+2],[fx-2,fy+8]],"#426b3b",1);
    }
  }
  flowerBox(139,136,76);
  flowerBox(277,143,78);
  // french flag
  line([[150,139],[150,157]],"#333",1);
  poly([[151,140],[164,141],[164,149],[151,148]],"#263d82");
  poly([[158,140],[160,140],[160,149],[158,149]],"#f7f4e9");
  poly([[160,140],[164,141],[164,149],[160,149]],"#d22d2c");

  // sign band
  rr(106,169,284,39,1,"#f7f5e9","#aaa69a");
  line([[110,174],[387,177]],"#d0cab9",1);
  ctx.save();
  ctx.translate(248,194);
  ctx.transform(1,-.012,0,1,0,0);
  ctx.font="bold 20px Georgia,serif";
  ctx.textAlign="center";
  ctx.fillStyle="#8f1719";
  ctx.fillText("LE CONSULAT",0,0);
  ctx.strokeStyle="#d24842";ctx.lineWidth=.5;ctx.strokeText("LE CONSULAT",0,0);
  ctx.restore();

  // first floor windows
  function lowerWindow(x,y,w,h){
    poly([[x-3,y-3],[x+w+3,y-2],[x+w+2,y+h+4],[x-3,y+h+3]],"#6e5140","#4b4038",1);
    ctx.fillStyle="#496b6d";ctx.fillRect(x,y,w,h);
    ctx.fillStyle="#b9d0cf";ctx.fillRect(x+4,y+4,w-8,h-8);
    line([[x+w/2,y+3],[x+w/2,y+h-3]],"#ede6d3",4);
    line([[x+3,y+h/2],[x+w-3,y+h/2]],"#ede6d3",4);
    // red mini awning
    const ay=y-10;
    poly([[x-5,ay],[x+w+5,ay+2],[x+w-1,ay+10],[x+2,ay+8]],"#b72b29","#70231f");
    for(let i=0;i<6;i++) poly([[x-2+i*(w+2)/6,ay+1],[x+4+i*(w+2)/6,ay+2],[x+2+i*(w+2)/6,ay+8],[x-4+i*(w+2)/6,ay+7]],"#f2e9d8");
  }
  lowerWindow(124,218,72,65);
  lowerWindow(302,222,70,66);

  // emblem
  ctx.save();
  ctx.translate(258,250);
  ctx.fillStyle="#fffdf0";ctx.fillRect(-13,-13,26,26);
  ctx.strokeStyle="#b52426";ctx.lineWidth=2;ctx.strokeRect(-13,-13,26,26);
  ctx.fillStyle="#c32929";ctx.font="bold 21px Georgia";ctx.textAlign="center";ctx.fillText("L",0,8);
  ctx.restore();

  // storefront dark recess
  poly([[96,287],[397,289],[398,347],[89,347]],"#333b37","#777167");
  ctx.fillStyle="#1f2928";ctx.fillRect(107,299,117,46);ctx.fillRect(279,300,110,46);
  // windows reflections
  poly([[112,303],[142,304],[128,341],[108,341]],"rgba(151,191,186,.28)");
  poly([[161,303],[196,304],[181,343],[150,342]],"rgba(151,191,186,.19)");
  poly([[289,304],[319,305],[301,343],[283,343]],"rgba(151,191,186,.23)");
  poly([[346,305],[380,305],[374,343],[337,343]],"rgba(151,191,186,.18)");

  // striped awning structure
  poly([[94,278],[397,280],[388,307],[99,306]],"#3c2924");
  poly([[91,270],[399,272],[389,301],[99,300]],"#d5ddd0","#6b6659",1);
  const stripeXs=[99,132,165,198,231,264,297,330,363,389];
  for(let i=0;i<stripeXs.length-1;i++){
    const x1=stripeXs[i],x2=stripeXs[i+1];
    poly([[x1,270+(x1-91)*.006],[x2,272+(x2-91)*.006],[x2-7,300],[x1+5,300]], i%2?"#298a83":"#cf302e");
  }
  // awning scalloped edge
  for(let x=103;x<387;x+=18) ellipse(x,302,10,4,"#e3ded0");
  for(let x=112;x<387;x+=18) ellipse(x,301,8,3,i=>0);
  // valance
  poly([[99,300],[389,301],[388,317],[100,316]],"#f3eee0","#847d6e");
  ctx.fillStyle="#3c4540";ctx.font="bold 8px Georgia,serif";ctx.textAlign="center";
  ctx.fillText("RESTAURANT",151,311);
  ctx.fillText("LE CONSULAT",250,311);
  ctx.fillText("PARIS",348,312);

  // ground / street
  poly([[0,337],[90,327],[409,328],[512,355],[512,512],[0,512]],"#9a9586");
  // curb
  poly([[0,382],[85,350],[414,347],[512,374],[512,393],[406,368],[85,371],[0,405]],"#d8d0bd","#8d897d");
  // cobblestone
  for(let row=0;row<12;row++){
    const y=351+row*14;
    const off=(row%2)*10;
    for(let x=-15+off;x<530;x+=24){
      const yy=y+((x*7)%5);
      rr(x,yy,20,10,3,"rgba(173,169,153,.7)","rgba(112,109,101,.25)");
    }
  }
  // wet highlights
  for(let i=0;i<45;i++){
    const x=10+i*11+(i%4)*3, y=369+(i*19)%125;
    line([[x,y],[x+8,y-1]],"rgba(232,225,201,.3)",1);
  }

  // red parasol on right
  line([[400,287],[397,360]],"#4a4034",2);
  poly([[350,288],[404,274],[450,291],[425,287],[408,298],[388,288]],"#b92829","#73221f");
  line([[404,274],[400,359]],"#5e4735",1);
  // parasol pole/table
  ellipse(399,349,27,7,"#51463a");
  line([[399,349],[399,375]],"#4d4337",3);

  // tables
  function table(x,y,s){
    ellipse(x,y,21*s,6*s,"#493b30");
    rr(x-2*s,y-19*s,4*s,20*s,1,"#514237");
    line([[x,y+1],[x-13*s,y+24*s]],"#4c4136",2*s);
    line([[x,y+1],[x+13*s,y+24*s]],"#4c4136",2*s);
  }
  table(151,354,1); table(244,356,1.05); table(338,353,.9);

  // chairs
  function chair(x,y,flip=1){
    ctx.strokeStyle="#665341";ctx.lineWidth=2;
    ctx.beginPath();ctx.ellipse(x,y,9,13,0,0,Math.PI*2);ctx.stroke();
    for(let i=-5;i<=5;i+=5) line([[x,y+9],[x+flip*i,y+25]],"#65503d",2);
    ctx.beginPath();ctx.moveTo(x-7,y+3);ctx.lineTo(x+7,y+3);ctx.stroke();
  }
  chair(127,360,-1); chair(175,363,1); chair(216,362,-1); chair(270,365,1); chair(316,359,-1); chair(360,357,1);

  // people seated
  function person(x,y,s,body,shirt,hat){
    ellipse(x,y-17*s,5*s,6*s,body);
    if(hat){ ellipse(x,y-23*s,7*s,2*s,hat); }
    poly([[x-5*s,y-11*s],[x+5*s,y-11*s],[x+7*s,y+7*s],[x-7*s,y+7*s]],shirt);
    line([[x-3*s,y+7*s],[x-9*s,y+19*s]],"#343638",2*s);
    line([[x+3*s,y+7*s],[x+10*s,y+18*s]],"#343638",2*s);
  }
  person(141,344,.72,"#c98e68","#3f7471","#d9cbb0");
  person(164,347,.75,"#8d5d43","#e3d5b7",null);
  person(231,346,.78,"#bc8660","#714e43","#3e4c4a");
  person(258,348,.72,"#d2a17a","#b84a3d",null);
  person(325,343,.72,"#98674c","#e8e3cf","#4d5e5a");
  person(351,347,.75,"#c18a67","#345968",null);
  person(383,342,.72,"#d2a17a","#b33b35",null);

  // foreground bollards
  function bollard(x,y,s){
    ellipse(x,y+5*s,13*s,5*s,"rgba(53,52,46,.25)");
    rr(x-8*s,y-22*s,16*s,27*s,4*s,"#d9d1bd","#968f80");
    ellipse(x,y-22*s,8*s,4*s,"#e7dfd0","#968f80");
    line([[x-5*s,y-17*s],[x+5*s,y-17*s]],"#b1a994",1);
  }
  bollard(53,432,1.05);
  bollard(117,407,.82);
  bollard(455,421,1.0);
  bollard(493,449,1.25);
  bollard(22,477,1.35);

  // passing pedestrians background
  person(42,324,.95,"#a87558","#45575c","#343c3c");
  person(470,321,.9,"#c18b69","#734b3f","#d0bfa0");

  // warm sunlight overlay
  const sun=ctx.createRadialGradient(375,60,10,375,60,430);
  sun.addColorStop(0,"rgba(255,239,183,.18)");
  sun.addColorStop(1,"rgba(255,239,183,0)");
  ctx.fillStyle=sun;ctx.fillRect(0,0,W,H);

  // subtle film grain
  const img=ctx.getImageData(0,0,1024,1024), d=img.data;
  for(let i=0;i<d.length;i+=4){
    const n=(Math.random()-.5)*5;
    d[i]+=n;d[i+1]+=n;d[i+2]+=n;
  }
  ctx.putImageData(img,0,0);
}