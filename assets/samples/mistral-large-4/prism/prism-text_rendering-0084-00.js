async function render(stage){
  const cv=document.createElement('canvas');
  cv.width=512; cv.height=512;
  cv.style.width='100%'; cv.style.height='100%'; cv.style.display='block';
  stage.appendChild(cv);
  const g=cv.getContext('2d');
  const TAU=Math.PI*2;
  let seed=11; function rnd(){ seed=(seed*16807)%2147483647; return seed/2147483647; }

  function ell(x,y,rx,ry,fill,rot){ g.beginPath(); g.ellipse(x,y,rx,ry,rot||0,0,TAU); g.fillStyle=fill; g.fill(); }
  function rr(x,y,w,h,r,fill){ g.beginPath(); g.moveTo(x+r,y); g.arcTo(x+w,y,x+w,y+h,r); g.arcTo(x+w,y+h,x,y+h,r); g.arcTo(x,y+h,x,y,r); g.arcTo(x,y,x+w,y,r); g.closePath(); g.fillStyle=fill; g.fill(); }
  function line(x1,y1,x2,y2,w,stroke,cap){ g.beginPath(); g.moveTo(x1,y1); g.lineTo(x2,y2); g.lineWidth=w; g.strokeStyle=stroke; g.lineCap=cap||'round'; g.stroke(); }

  // ---------- SKY ----------
  let sky=g.createLinearGradient(0,0,0,390);
  sky.addColorStop(0,'#5FA8E0'); sky.addColorStop(.55,'#9CCFEF'); sky.addColorStop(1,'#E3F4FC');
  g.fillStyle=sky; g.fillRect(0,0,512,390);

  // sun
  let sg=g.createRadialGradient(78,72,6,78,72,60);
  sg.addColorStop(0,'rgba(255,244,190,1)'); sg.addColorStop(.45,'rgba(255,224,110,.9)'); sg.addColorStop(1,'rgba(255,224,110,0)');
  g.fillStyle=sg; g.beginPath(); g.arc(78,72,60,0,TAU); g.fill();
  g.strokeStyle='rgba(255,230,120,.85)'; g.lineWidth=3; g.lineCap='round';
  for(let i=0;i<12;i++){ const a=i/12*TAU; line(78+Math.cos(a)*30,72+Math.sin(a)*30,78+Math.cos(a)*44,72+Math.sin(a)*44,3,'rgba(255,230,120,.8)'); }
  ell(78,72,24,'#FFE066');

  // clouds
  function cloud(x,y,s){
    g.fillStyle='rgba(255,255,255,.96)';
    ell(x,y,28*s,14*s,'rgba(255,255,255,.96)');
    ell(x-22*s,y+5*s,19*s,11*s,'rgba(255,255,255,.96)');
    ell(x+24*s,y+5*s,21*s,12*s,'rgba(255,255,255,.96)');
    ell(x+3*s,y-9*s,19*s,12*s,'rgba(255,255,255,.96)');
    ell(x,y+9*s,26*s,6*s,'rgba(205,225,240,.55)');
  }
  cloud(170,78,1.05); cloud(392,118,.85); cloud(300,52,.6);

  // birds
  g.strokeStyle='rgba(70,90,110,.7)'; g.lineWidth=2; g.lineCap='round';
  g.beginPath(); g.arc(430,70,6,Math.PI*1.15,Math.PI*1.85); g.arc(442,70,6,Math.PI*1.15,Math.PI*1.85); g.stroke();
  g.beginPath(); g.arc(120,130,5,Math.PI*1.15,Math.PI*1.85); g.arc(130,130,5,Math.PI*1.15,Math.PI*1.85); g.stroke();

  // ---------- GROUND ----------
  let gr=g.createLinearGradient(0,380,0,512);
  gr.addColorStop(0,'#93D163'); gr.addColorStop(1,'#5CA43B');
  g.fillStyle=gr; g.fillRect(0,380,512,132);
  for(let i=0;i<220;i++){
    const x=rnd()*512, y=384+rnd()*126, l=4+rnd()*7;
    line(x,y,x+(rnd()-.5)*4,y-l,1.4, rnd()>.5?'rgba(46,110,40,.5)':'rgba(140,200,90,.55)','butt');
  }
  for(let i=0;i<26;i++){
    const x=rnd()*512, y=392+rnd()*116;
    ell(x,y,2.4,2.4,['#FF6B81','#FFD93D','#FF9F45','#FFFFFF','#C77DFF'][Math.floor(rnd()*5)]);
  }

  // ---------- HOUSE ----------
  ell(256,384,150,13,'rgba(0,0,0,.14)'); // house shadow

  // chimney (behind roof)
  rr(318,96,36,84,3,'#A0522D');
  g.strokeStyle='rgba(120,60,30,.5)'; g.lineWidth=1.5;
  for(let y=106;y<178;y+=12){ line(319,y,353,y,1.4,'rgba(120,60,30,.45)','butt'); }
  rr(314,90,44,10,3,'#7C3A1D');
  // smoke
  ell(336,82,6,5,'rgba(235,235,235,.75)'); ell(343,66,8,7,'rgba(235,235,235,.55)'); ell(353,48,10,9,'rgba(235,235,235,.38)'); ell(366,32,12,10,'rgba(235,235,235,.22)');

  // body
  let hg=g.createLinearGradient(140,0,372,0);
  hg.addColorStop(0,'#FFDF6B'); hg.addColorStop(.55,'#FCCB45'); hg.addColorStop(1,'#EFB32E');
  rr(140,200,232,180,4,hg);
  g.fillStyle='rgba(255,255,255,.18)'; g.fillRect(140,200,232,26);
  // corner trim + base
  g.fillStyle='rgba(255,255,255,.85)'; g.fillRect(140,200,9,180); g.fillRect(363,200,9,180); g.fillRect(140,371,232,9);

  // roof
  g.save();
  g.beginPath(); g.moveTo(112,214); g.lineTo(256,102); g.lineTo(400,214); g.closePath(); g.clip();
  let rg=g.createLinearGradient(0,102,0,216);
  rg.addColorStop(0,'#CE8148'); rg.addColorStop(1,'#8A4A22');
  g.fillStyle=rg; g.fillRect(110,100,292,116);
  for(let y=138;y<216;y+=17){ line(112,y,400,y,2,'rgba(90,45,20,.35)','butt'); }
  g.strokeStyle='rgba(255,220,170,.25)'; g.lineWidth=3;
  line(256,102,150,214,3,'rgba(255,220,170,.18)','butt');
  g.restore();
  g.beginPath(); g.moveTo(112,214); g.lineTo(256,102); g.lineTo(400,214); g.closePath();
  g.strokeStyle='#6E3A1A'; g.lineWidth=5; g.lineJoin='round'; g.stroke();
  // attic window
  ell(256,168,15,'#FFF'); ell(256,168,11,'#9FD4EE'); line(256,157,256,179,3,'#FFF'); line(245,168,267,168,3,'#FFF');
  g.strokeStyle='rgba(255,255,255,.5)'; line(250,164,258,158,2,'rgba(255,255,255,.6)','butt');

  // windows with shutters + flower boxes
  function window_(x,y){
    rr(x-24,y-6,16,68,3,'#4E9A51'); rr(x+60,y-6,16,68,3,'#4E9A51');
    g.strokeStyle='rgba(30,70,35,.5)'; g.lineWidth=1.5;
    for(let yy=y; yy<y+60; yy+=12){ line(x-22,yy,x-10,yy,1.2,'rgba(30,70,35,.5)','butt'); line(x+62,yy,x+74,yy,1.2,'rgba(30,70,35,.5)','butt'); }
    rr(x-7,y-7,66,70,4,'#FFFFFF');
    let gl=g.createLinearGradient(0,y,0,y+56); gl.addColorStop(0,'#C9ECFA'); gl.addColorStop(1,'#8FC7E8');
    rr(x,y,52,56,2,gl);
    line(x+26,y,x+26,y+56,4,'#FFF'); line(x,y+28,x+52,y+28,4,'#FFF');
    g.fillStyle='rgba(255,255,255,.45)'; g.beginPath(); g.moveTo(x+8,y+52); g.lineTo(x+24,y+6); g.lineTo(x+34,y+6); g.lineTo(x+18,y+52); g.closePath(); g.fill();
    rr(x-10,y+63,72,9,3,'#F2F2F2');
    rr(x-9,y+72,70,13,3,'#8B5A2B');
    ell(x+6,y+72,4,3.4,'#FF6B81'); ell(x+20,y+70,4.4,3.6,'#FFD93D'); ell(x+34,y+72,4,3.4,'#FF9F45'); ell(x+46,y+70,4.2,3.5,'#C77DFF');
    ell(x+13,y+74,6,3,'#3E8E4A'); ell(x+40,y+74,6,3,'#3E8E4A');
  }
  window_(166,236); window_(294,236);

  // door
  rr(232,288,48,92,10,'#7A4A21');
  let dg=g.createLinearGradient(232,0,280,0); dg.addColorStop(0,'#8A5527'); dg.addColorStop(1,'#6B3D1B');
  rr(236,292,40,84,8,dg);
  ell(256,310,9,'#BFE3F0'); g.strokeStyle='#FFF'; g.lineWidth=2.5; g.beginPath(); g.arc(256,310,9,0,TAU); g.stroke();
  line(256,301,256,319,2,'#FFF'); line(247,310,265,310,2,'#FFF');
  rr(242,330,28,18,3,'rgba(0,0,0,.18)'); rr(242,354,28,16,3,'rgba(0,0,0,.18)');
  ell(271,340,3,'#F2C14E');
  rr(226,380,60,10,3,'#C9B18C'); rr(219,390,74,10,3,'#B79E79');
  rr(240,346,32,14,3,'#E8DCC8'); // welcome mat area on step

  // bushes
  function bush(x,y,s){
    ell(x-14*s,y,16*s,12*s,'#3E8E4A'); ell(x+14*s,y,17*s,13*s,'#4AA356'); ell(x,y-8*s,20*s,14*s,'#55B060');
    ell(x-6,y-14*s,3,2.6,'#FF6B81'); ell(x+9,y-10*s,3,2.6,'#FFD93D'); ell(x+2,y-18*s,3,2.6,'#FFFFFF');
  }
  bush(152,374,1); bush(362,374,1.05); bush(196,378,.8);

  // path
  g.beginPath(); g.moveTo(234,388); g.lineTo(278,388); g.lineTo(308,512); g.lineTo(204,512); g.closePath();
  g.fillStyle='#E4D3AF'; g.fill();
  g.strokeStyle='rgba(160,135,95,.6)'; g.lineWidth=2;
  for(const [y,w] of [[404,10],[428,16],[458,24],[494,32]]){
    const cx=256, half=w/2 + (y-388)/124*22;
    g.beginPath(); g.moveTo(cx-half,y); g.quadraticCurveTo(cx,y+6,cx+half,y); g.stroke();
  }
  line(256,392,256,510,2,'rgba(160,135,95,.35)','butt');

  // ---------- WOMAN ----------
  const skin='#F6C89F';
  ell(256,488,60,11,'rgba(0,0,0,.18)'); // her shadow

  // legs & shoes
  rr(239,398,15,64,7,skin); rr(258,398,15,64,7,skin);
  ell(245,468,13,7,'#8A3B2E'); ell(267,468,13,7,'#8A3B2E');
  rr(236,464,14,6,3,'#6E2E23'); rr(260,464,14,6,3,'#6E2E23');

  // neck
  rr(250,266,12,24,5,skin);

  // dress
  g.beginPath();
  g.moveTo(256,286);
  g.bezierCurveTo(236,288,224,296,222,312);
  g.bezierCurveTo(218,340,212,380,214,406);
  g.quadraticCurveTo(256,420,298,406);
  g.bezierCurveTo(300,380,294,340,290,312);
  g.bezierCurveTo(288,296,276,288,256,286);
  g.closePath();
  let dg2=g.createLinearGradient(0,286,0,416); dg2.addColorStop(0,'#3FBFB0'); dg2.addColorStop(1,'#1F7A70');
  g.fillStyle=dg2; g.fill();
  g.strokeStyle='rgba(10,70,64,.35)'; g.lineWidth=2;
  g.beginPath(); g.moveTo(240,320); g.quadraticCurveTo(236,360,238,404); g.stroke();
  g.beginPath(); g.moveTo(272,320); g.quadraticCurveTo(276,360,274,404); g.stroke();
  // belt
  g.beginPath(); g.moveTo(220,346); g.quadraticCurveTo(256,356,292,346); g.lineWidth=7; g.strokeStyle='#14655C'; g.lineCap='round'; g.stroke();
  ell(256,351,5,'#F2C14E');
  // collar
  g.beginPath(); g.moveTo(242,286); g.lineTo(256,302); g.lineTo(270,286); g.lineTo(262,284); g.lineTo(256,292); g.lineTo(250,284); g.closePath(); g.fillStyle='#FFF'; g.fill();
  // buttons
  ell(256,318,2.4,'#FFF'); ell(256,332,2.4,'#FFF');

  // arms
  line(228,306,200,322,11,skin); line(284,306,312,322,11,skin);

  // sign sticks
  line(200,322,168,266,5,'#8B5A2B'); line(312,322,344,266,5,'#8B5A2B');

  // signs
  function sign(cx,cy,rot,text,color){
    g.save(); g.translate(cx,cy); g.rotate(rot);
    rr(-58,-34,116,68,9,'#9C6B3F');
    g.strokeStyle='#6E4520'; g.lineWidth=3; g.strokeRect(-58,-34,116,68);
    rr(-51,-27,102,54,6,'#FFFDF4');
    g.fillStyle='rgba(0,0,0,.06)'; g.fillRect(-51,-27,102,6);
    ell(-44,-20,2.6,'#B08954'); ell(44,-20,2.6,'#B08954');
    g.fillStyle=color; g.font='bold 27px Verdana, Arial, sans-serif';
    g.textAlign='center'; g.textBaseline='middle';
    g.fillText(text,0,3);
    g.restore();
  }
  sign(168,238,-0.07,'BUY','#2E7D32');
  sign(344,238,0.07,'RENT','#1565C0');

  // hands over sticks
  ell(200,322,7.5,skin); ell(312,322,7.5,skin);

  // hair (back)
  ell(256,252,28,31,'#6B3E26');
  ell(231,270,10,24,'#6B3E26'); ell(281,270,10,24,'#6B3E26');
  ell(256,232,26,20,'#7A4A2E');

  // face
  ell(256,253,20,21,skin);
  // bangs
  g.beginPath();
  g.moveTo(236,254);
  g.quadraticCurveTo(237,229 256,229);
  g.quadraticCurveTo(275,229 276,254);
  g.quadraticCurveTo(268,241 256,241);
  g.quadraticCurveTo(244,241 236,254);
  g.closePath(); g.fillStyle='#6B3E26'; g.fill();
  g.strokeStyle='rgba(255,220,180,.35)'; g.lineWidth=2; g.beginPath(); g.arc(250,236,10,Math.PI*1.2,Math.PI*1.7); g.stroke();

  // eyes
  ell(248,252,2.7,3.1,'#2B2B2B'); ell(264,252,2.7,3.1,'#2B2B2B');
  ell(249,251,1,.9,'#FFF'); ell(265,251,1,.9,'#FFF');
  line(243,249,241,247,1.6,'#2B2B2B'); line(269,249,271,247,1.6,'#2B2B2B');
  // brows
  line(243,244,251,242,2,'#5A3218'); line(261,242,269,244,2,'#5A3218');
  // nose
  line(256,257,255,261,1.6,'#D9A06F');
  // blush
  ell(242,260,4.6,3,'rgba(240,115,105,.55)'); ell(270,260,4.6,3,'rgba(240,115,105,.55)');
  // big cheerful smile
  g.beginPath();
  g.moveTo(245,263); g.quadraticCurveTo(256,277 267,263); g.quadraticCurveTo(256,268 245,263);
  g.closePath(); g.fillStyle='#A93226'; g.fill();
  g.fillStyle='#FFF'; g.fillRect(250,263,12,2.6);
  g.strokeStyle='#C0392B'; g.lineWidth=1.6; g.beginPath(); g.moveTo(245,263); g.quadraticCurveTo(256,277 267,263); g.stroke();

  // necklace
  g.beginPath(); g.arc(256,282,9,0.15*Math.PI,0.85*Math.PI); g.strokeStyle='#F2C14E'; g.lineWidth=2; g.stroke();
  ell(256,290,2.4,'#F2C14E');

  // soft vignette
  let vg=g.createRadialGradient(256,256,180,256,256,360);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(30,20,10,.18)');
  g.fillStyle=vg; g.fillRect(0,0,512,512);
}