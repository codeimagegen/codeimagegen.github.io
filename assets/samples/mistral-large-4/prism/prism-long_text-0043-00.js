async function render(stage){
  const S=512, dpr=Math.min(2, window.devicePixelRatio||1);
  stage.innerHTML=''; stage.style.position='relative';
  const cv=document.createElement('canvas');
  cv.width=S*dpr; cv.height=S*dpr; cv.style.width=S+'px'; cv.style.height=S+'px'; cv.style.display='block';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d'); ctx.scale(dpr,dpr); ctx.lineJoin='round'; ctx.lineCap='round';
  let seed=190707; const rnd=()=>{seed=(seed*1664525+1013904223)>>>0; return seed/4294967296;};
  const R=(a,b)=>a+rnd()*(b-a), RI=(a,b)=>Math.floor(R(a,b+1)), lerp=(a,b,t)=>a+(b-a)*t, clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
  const ell=(x,y,rx,ry,fill,stroke,lw)=>{ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}};
  const rr=(x,y,w,h,r,fill,stroke,lw)=>{ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}};
  const poly=(pts,fill,stroke,lw)=>{ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}};
  const line=(x1,y1,x2,y2,stroke,lw)=>{ctx.beginPath();ctx.moveTo(x1,y1);ctx.lineTo(x2,y2);ctx.strokeStyle=stroke;ctx.lineWidth=lw;ctx.stroke();};
  const circle=(x,y,r,fill,stroke,lw)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);if(fill){ctx.fillStyle=fill;ctx.fill();}if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=lw||1;ctx.stroke();}};
  const grad=(x0,y0,x1,y1,stops)=>{const g=ctx.createLinearGradient(x0,y0,x1,y1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;};
  const rgrad=(x,y,r0,r1,stops)=>{const g=ctx.createRadialGradient(x,y,r0,x,y,r1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;};
  const sh=(fn,blur,a,dx,dy)=>{ctx.save();ctx.shadowColor=`rgba(35,24,18,${a})`;ctx.shadowBlur=blur;ctx.shadowOffsetX=dx;ctx.shadowOffsetY=dy;fn();ctx.restore();};

  let g=grad(0,0,0,190,[[0,'#a9d8f7'],[0.55,'#cfeaf7'],[1,'#f6e7c4']]);
  ctx.fillStyle=g; ctx.fillRect(0,0,S,S);
  g=rgrad(92,46,5,130,[[0,'rgba(255,255,230,.95)'],[0.25,'rgba(255,244,200,.45)'],[1,'rgba(255,244,200,0)']]);
  ctx.fillStyle=g; ctx.fillRect(0,0,S,190);

  function distant(){
    poly([[0,118],[58,96],[58,250],[0,250]],'#cdbca4'); poly([[0,118],[58,96],[58,112],[0,132]],'#8d7a67');
    for(let i=0;i<4;i++) rr(10+i*12,135,7,22,'#6e6258');
    poly([[352,86],[430,64],[512,92],[512,250],[352,250]],'#d9c2a0'); poly([[430,64],[512,92],[512,108],[430,80]],'#7b6653');
    poly([[372,112],[452,96],[512,118],[512,250],[372,250]],'#c9ad88');
    for(let y=120;y<235;y+=28)for(let x=382;x<505;x+=26) rr(x,y,13,18,'#6f635b','#4c423b',1);
    ctx.save(); ctx.globalAlpha=.75;
    poly([[405,86],[430,45],[455,86],[455,112],[405,112]],'#f3efe7'); ctx.fillStyle='#f3efe7'; ctx.fill();
    ctx.beginPath(); ctx.arc(430,86,25,Math.PI,0); ctx.fillStyle='#f8f5ee'; ctx.fill(); ctx.strokeStyle='#b9ad9c'; ctx.stroke();
    line(405,112,455,112,'#b9ad9c',2); for(let x=412;x<452;x+=8) line(x,88,x,112,'#c9c0b2',1);
    ctx.restore();
    poly([[250,122],[318,96],[338,126],[338,250],[250,250]],'#e0d2bd'); poly([[250,122],[318,96],[338,126],[338,142],[250,140]],'#8b7765');
    for(let y=145;y<240;y+=30)for(let x=260;x<325;x+=22) rr(x,y,12,19,'#665a50');
    for(let i=0;i<8;i++){const x=360+R(0,140),y=330+R(0,58),s=.45+R(.35); circle(x,y,4*s,'#3a322c'); poly([[x-5*s,y+3],[x+5*s,y+3],[x+3*s,y+22*s],[x-3*s,y+22*s]], `hsl(${RI(18,42)},${RI(28,48)}%,${RI(22,38)}%)`);}
  }
  distant();

  ctx.fillStyle=grad(0,300,0,S,[[0,'#c4b6a4'],[0.45,'#a99b8b'],[1,'#7e7267']]); ctx.fillRect(0,300,S,S-300);
  poly([[0,512],[0,430],[120,410],[270,402],[512,430],[512,512]],'#b7aa99');
  ctx.save(); ctx.globalAlpha=.35; poly([[0,512],[0,452],[170,424],[512,452],[512,512]],'#d0c3b1'); ctx.restore();

  function cobbles(){
    ctx.save();
    for(let y=402;y<516;y+=7+(y-402)*0.045){
      const t=(y-402)/114, h=5+t*13, w=13+t*22, off=Math.sin(y/58)*10+(y-455)*0.22;
      for(let x=-30;x<545;x+=w*0.82){
        const px=x+off+R(-3,3)+R(-2,2), py=y+R(-3,3);
        const l=RI(38,58), hue=RI(24,36), sat=RI(8,18);
        ctx.fillStyle=`hsl(${hue},${sat}%,${l}%)`;
        ctx.beginPath(); ctx.ellipse(px,py,w*0.46,h*0.48,R(-.2,.2),0,Math.PI*2); ctx.fill();
        ctx.strokeStyle='rgba(45,38,32,.35)'; ctx.lineWidth=1; ctx.stroke();
        if(rnd()<.28){ctx.fillStyle='rgba(255,255,255,.12)';ctx.beginPath();ctx.ellipse(px-w*.12,py-h*.18,w*.18,h*.12,0,0,Math.PI*2);ctx.fill();}
      }
    }
    ctx.restore();
  }
  cobbles();
  ctx.strokeStyle='rgba(70,60,50,.45)'; ctx.lineWidth=3; ctx.beginPath(); ctx.moveTo(0,404); ctx.quadraticCurveTo(250,388,512,424); ctx.stroke();

  function windowFrame(x,y,w,h,glassA=.72){
    sh(()=>rr(x,y,w,h,4,'#f8f6f1'),8,.25,3,4);
    rr(x,y,w,h,4,'#fbfaf7','#c9c2b8',2); rr(x+5,y+5,w-10,h-10,2,grad(x,y,x,y+h,[[0,`rgba(70,95,120,${glassA})`],[1,`rgba(25,38,52,${glassA})`]]),'#8d857b',1);
    line(x+w/2,y+5,x+w/2,y+h-5,'rgba(240,238,230,.85)',2); line(x+5,y+h/2,x+w-5,y+h/2,'rgba(240,238,230,.85)',2);
    ctx.fillStyle='rgba(255,255,255,.35)'; poly([[x+8,y+h-6],[x+w*.42,y+8],[x+w*.58,y+8],[x+18,y+h-6]],'rgba(255,255,255,.18)');
  }
  function flowerBox(x,y,w){
    sh(()=>rr(x-4,y,w+8,15,3,'#6b432d'),6,.35,3,3);
    rr(x-4,y,w+8,15,3,'#7a4c32','#4c2d1d',1);
    for(let i=0;i<w/6;i++){const px=x+i*6+R(-1,1);circle(px,y+3+R(-2,2),3.2,`hsl(${RI(95,130)},${RI(45,65)}%,${RI(25,38)}%)`);}
    for(let i=0;i<w/5;i++){const px=x+R(2,w-2),py=y+R(-6,3);circle(px,py,2.6,'#d7263d');circle(px-1,py-1,1,'#ff8a8a');circle(px+1,py,1,'#a4122a');}
  }
  function smallAwning(x,y,w){
    const pts=[[x-5,y+16],[x,y],[x+w,y],[x+w+5,y+16]];
    sh(()=>poly(pts,'#b8102a'),7,.35,4,4); poly(pts,'#c8102e','#8d0b20',1);
    for(let i=0;i<=4;i++){const t=i/4;line(lerp(x,y? x:x,t),y,lerp(x-5,x+w+5,t),y+16,'rgba(255,120,120,.35)',1);}
    ctx.fillStyle='#a30d25'; for(let i=0;i<=4;i++){const t=i/4,xp=lerp(x-5,x+w+5,t);ctx.beginPath();ctx.arc(xp,y+16,4.2,0,Math.PI);ctx.fill();}
  }

  const bx=82,by=48,bw=252,bh=382;
  sh(()=>rr(bx-8,30,bw+18,22,4,'#e7e0d4'),10,.3,5,6);
  rr(bx-8,30,bw+18,22,4,'#efe9de','#b7ad9f',2); line(bx-8,52,bx+bw+10,52,'#a99f92',2);
  sh(()=>rr(bx,by,bw,bh,3,'#fbfaf6'),12,.28,8,10);
  rr(bx,by,bw,bh,3,grad(bx,by,bx+bw,by+bh,[[0,'#ffffff'],[0.55,'#f4f0e9'],[1,'#ddd6cc']]),'#b9b0a4',2);
  rr(bx+bw,by,14,bh,2,grad(bx+bw,by,bx+bw+14,by,[[0,'#d8d1c7'],[1,'#a79d91']]));
  for(let y=by+18;y<by+bh;y+=54) line(bx+8,y,bx+bw-8,y,'rgba(180,172,160,.25)',1);
  poly([[bx+12,by+8],[bx+bw*.45,by+2],[bx+bw*.55,by+2],[bx+bw-12,by+8],[bx+bw-12,by+20],[bx+12,by+20]],'rgba(255,255,255,.5)');

  windowFrame(122,72,58,72); windowFrame(224,72,58,72);
  flowerBox(116,146,70); flowerBox(218,146,70);
  line(112,122,112,158,'#5c5148',2); poly([[112,124],[138,124],[138,140],[112,140]],'#fff'); rr(112,124,9,16,0,'#1f4f9a'); rr(121,124,9,16,0,'#f4f4f4'); rr(130,124,8,16,0,'#d21f3c'); line(112,124,112,140,'rgba(0,0,0,.15)',1);

  sh(()=>rr(100,168,220,42,5,'#fffdf8'),10,.3,4,5);
  rr(100,168,220,42,5,'#fffdf8','#c9c0b4',2); rr(105,173,210,32,3,'none','#e2dbcf',1);
  ctx.textAlign='center'; ctx.textBaseline='middle';
  ctx.font='900 25px "Arial Black", Arial, sans-serif';
  ctx.fillStyle='#6f0713'; ctx.fillText('LE CONSULAT',211,197+3);
  ctx.fillStyle='#8f0d1b'; ctx.fillText('LE CONSULAT',211,196+2);
  ctx.fillStyle='#d71920'; ctx.fillText('LE CONSULAT',210,195);
  ctx.fillStyle='rgba(255,120,110,.75)'; ctx.font='900 24px "Arial Black", Arial, sans-serif'; ctx.fillText('LE CONSULAT',210,194);

  windowFrame(112,238,62,78,.62); windowFrame(220,238,62,78,.62);
  smallAwning(104,224,78); smallAwning(212,224,78);
  sh(()=>rr(190,252,40,40,4,'#fff'),8,.3,3,4); rr(190,252,40,40,4,'#c8102e','#8d0b20',2); rr(195,257,30,30,2,'#fffdf8');
  poly([[195,257],[225,257],[225,272],[195,272]],'#c8102e'); poly([[210,272],[225,272],[225,287],[210,287]],'#c8102e');

  ctx.fillStyle='rgba(35,22,18,.68)'; rr(96,348,228,82,3,'rgba(35,22,18,.68)');
  windowFrame(108,356,54,64,.9); windowFrame(238,356,54,64,.9); rr(176,352,48,78,3,'rgba(20,12,10,.85)','#d8d2c8',2); circle(216,394,2.4,'#d8b45a');

  const awX1=84,awY1=300,awX2=336,awY2=300,awX3=364,awY3=370,awX4=56,awY3b=370;
  sh(()=>poly([[awX1,awY1],[awX2,awY2],[awX3,awY3],[awX4,awY3b]],'#000'),14,.35,8,8);
  const N=12;
  for(let i=0;i<N;i++){const t0=i/N,t1=(i+1)/N;const c=i%2?'#c8102e':'#0f8f8c';poly([[lerp(awX1,awX2,t0),awY1],[lerp(awX1,awX2,t1),awY2],[lerp(awX4,awX3,t1),awY3],[lerp(awX4,awX3,t0),awY3b]],c);}
  for(let i=0;i<=N;i++){const t=i/N;line(lerp(awX1,awX2,t),awY1,lerp(awX4,awX3,t),awY3,'rgba(0,0,0,.18)',1);line(lerp(awX1,awX2,t),awY1,lerp(awX4,awX3,t),awY3,'rgba(255,255,255,.12)',1);}
  ctx.fillStyle=grad(awX4,awY3,awX3,awY3,[[0,'rgba(255,255,255,.25)'],[0.5,'rgba(0,0,0,0)'],[1,'rgba(0,0,0,.22)']]); ctx.beginPath();ctx.moveTo(awX1,awY1);ctx.lineTo(awX2,awY2);ctx.lineTo(awX3,awY3);ctx.lineTo(awX4,awY3b);ctx.closePath();ctx.fill();
  line(70,306,awX4+8,awY3+2,'#6f665d',3); line(350,306,awX3-8,awY3+2,'#6f665d',3);
  ctx.beginPath();ctx.moveTo(awX4,awY3);ctx.lineTo(awX3,awY3);ctx.lineTo(awX3,394);for(let x=awX3;x>awX4;x-=25.3){ctx.quadraticCurveTo(x-12.6,404,x-25.3,394);}ctx.closePath();ctx.fillStyle='#a80f1c';ctx.fill();ctx.strokeStyle='rgba(80,0,8,.5)';ctx.lineWidth=1;ctx.stroke();
  ctx.fillStyle='#ffe8c2'; ctx.font='700 10px Georgia, serif'; ctx.textAlign='left'; ctx.fillText('R E S T A U R A N T',72,386); ctx.textAlign='right'; ctx.fillText('L E   C O N S U L A T',352,386);

  function shadowEll(x,y,rx,ry,a=.22){ell(x,y,rx,ry,`rgba(25,15,10,${a})`);}
  function wickerChair(x,y,s,rot=0,front=false){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);
    shadowEll(5,12*s,13*s,4*s,.18);
    ctx.fillStyle='#8a5a2b'; rr(-11*s,-2*s,22*s,7*s,3,'#a9713a'); ctx.strokeStyle='#6b4423'; ctx.lineWidth=1; ctx.stroke();
    const backH=front?20:24;
    rr(-10*s,-backH*s,20*s,backH*s+4,6,front?'#c99a5b':'#b9834a','#6b4423',1.5);
    ctx.strokeStyle='rgba(90,55,25,.75)'; for(let i=-3;i<=3;i++) line(i*2.6*s,-backH*s+4,i*2.6*s,2*s,'rgba(90,55,25,.65)',1);
    line(-9*s,-backH*s+7,9*s,-backH*s+7,'rgba(255,220,160,.35)',1);
    ctx.restore();
  }
  function person(x,y,s,o){
    shadowEll(x+9*s,y+17*s,15*s,4.5*s,.2);
    ctx.fillStyle=o.pants; rr(x-8*s,y+1*s,16*s,17*s,5,o.pants);
    ctx.fillStyle=o.shirt; rr(x-10*s,y-17*s,20*s,22*s,7,o.shirt); ctx.strokeStyle='rgba(0,0,0,.15)';ctx.lineWidth=1;ctx.stroke();
    ctx.fillStyle=o.shirt; rr(x-15*s,y-13*s,6*s,15*s,3,o.shirt); rr(x+9*s,y-13*s,6*s,15*s,3,o.shirt);
    circle(x-13*s,y+2*s,2.6*s,o.skin); circle(x+13*s,y+2*s,2.6*s,o.skin);
    circle(x,y-25*s,7.2*s,o.skin);
    ctx.fillStyle=o.hair; ctx.beginPath(); ctx.arc(x,y-27*s,7.2*s,Math.PI*1.02,Math.PI*1.98); ctx.fill(); if(o.hair2){ctx.beginPath();ctx.arc(x,y-25*s,7.4*s,Math.PI*1.15,Math.PI*1.85);ctx.fill();}
    ctx.fillStyle='rgba(40,25,20,.75)'; circle(x-2.5*s,y-25*s,.7*s,'#2a1c16'); circle(x+2.5*s,y-25*s,.7*s,'#2a1c16');
    ctx.strokeStyle='rgba(120,60,45,.55)'; ctx.beginPath(); ctx.arc(x,y-22.5*s,2.4*s,0.15,Math.PI-0.15); ctx.stroke();
  }
  function table(x,y,r){
    shadowEll(x+12,y+10,r*1.25,r*.42,.28);
    ctx.fillStyle='#5c5148'; rr(x-3,y,6,r*1.05,3,'#5c5148'); ell(x,y+r*1.02,r*.72,r*.22,'#4a4038');
    ctx.fillStyle=rgrad(x-r*.3,y-r*.35,r*.15,x,y,r,[[0,'#ffffff'],[0.7,'#e8e2d8'],[1,'#b8b0a4']]);
    ctx.beginPath();ctx.ellipse(x,y,r,r*.48,0,0,Math.PI*2);ctx.fill();ctx.strokeStyle='#8f877c';ctx.lineWidth=1.5;ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.65)';ctx.beginPath();ctx.ellipse(x-r*.35,y-r*.18,r*.28,r*.09,-.4,0,Math.PI*2);ctx.fill();
    circle(x,y,2,'#6b6258');
  }

  function cluster(x,y,r,people){
    for(const c of people.chairsBack) wickerChair(c[0],c[1],c[2]||1,c[3]||0);
    for(const p of people.list) person(p[0],p[1],p[2]||1,p[3]||{});
    table(x,y,r);
    for(const c of people.chairsFront) wickerChair(c[0],c[1],c[2]||1,c[3]||0,true);
    ctx.fillStyle='rgba(255,255,255,.55)'; circle(x-r*.45,y-r*.1,1.4,'#fff'); circle(x+r*.3,y-r*.2,1,'#fff');
  }
  cluster(150,438,19,{chairsBack:[[126,432,1,-.2],[174,430,.95,.15]],list:[[150,430,1,{shirt:'#f2e7d5',pants:'#3f4a5a',skin:'#d9a077',hair:'#3b2a1e'}],[132,444,.9,{shirt:'#b23a48',pants:'#2e3440',skin:'#e0aa80',hair:'#1e1712'}],[176,446,.92,{shirt:'#315f7c',pants:'#5b4632',skin:'#c98d63',hair:'#6b4a2f'}]],chairsFront:[[151,462,1.05,0]]});
  cluster(248,452,21,{chairsBack:[[222,444,.95,-.15],[276,444,1,.2]],list:[[248,443,1.05,{shirt:'#e8e0d0',pants:'#274156',skin:'#b97a54',hair:'#111'}],[228,458,.9,{shirt:'#7a9e7e',pants:'#3a2f28',skin:'#e5b18c',hair:'#8a5a2b'}],[272,459,.92,{shirt:'#d8b13b',pants:'#402f2a',skin:'#d9a077',hair:'#2b1d14'}]],chairsFront:[[248,482,1.1,0]]});
  cluster(326,430,17,{chairsBack:[[304,424,.9,-.2],[346,423,.9,.2]],list:[[326,422,.95,{shirt:'#ffffff',pants:'#31445c',skin:'#c98d63',hair:'#222'}],[310,437,.85,{shirt:'#a63d40',pants:'#333',skin:'#e0aa80',hair:'#5a3a20'}]],chairsFront:[[327,452,.95,0]]});

  function parasol(){
    const x=430,y=462,r=31;
    shadowEll(x+16,y+12,r*1.35,r*.42,.3);
    line(x,y-86,x,y+8,'#6b4a2f',4); line(x-24,y-64,x+24,y-64,'rgba(0,0,0,.12)',2);
    ctx.save();ctx.translate(x,y-86);ctx.rotate(-.06);
    for(let i=0;i<8;i++){const a0=-Math.PI+i*(Math.PI/4),a1=a0+Math.PI/4;ctx.beginPath();ctx.moveTo(0,0);ctx.arc(0,0,r,a0,a1);ctx.closePath();ctx.fillStyle=i%2?'#c8102e':'#e03131';ctx.fill();ctx.strokeStyle='rgba(90,0,10,.35)';ctx.stroke();}
    ctx.beginPath();ctx.ellipse(0,0,r,r*.42,0,0,Math.PI*2);ctx.fillStyle='rgba(255,255,255,.12)';ctx.fill();
    ctx.beginPath();ctx.ellipse(0,2,r,r*.38,0,0,Math.PI);ctx.fillStyle='rgba(80,0,8,.28)';
    circle(0,-2,3,'#8d0b20');ctx.restore();
    cluster(x,y,r,{chairsBack:[[x-24,y-6,.9,-.25],[x+25,y-7,.9,.25]],list:[[x,y-8,.98,{shirt:'#f4ead8',pants:'#28425c',skin:'#d9a077',hair:'#3a2418'}],[x-13,y+8,.88,{shirt:'#31572c',pants:'#3b332c',skin:'#b97a54',hair:'#111'}],[x+14,y+8,.9,{shirt:'#b23a48',pants:'#2e3440',skin:'#e5b18c',hair:'#7a4a21'}]],chairsFront:[[x,y+22,1,0]]});
  }
  parasol();

  for(let i=0;i<10;i++){const x=R(20,500),y=R(360,404),s=R(.35,.62);circle(x,y,3.4*s,'#3a322c');poly([[x-4*s,y+2],[x+4*s,y+2],[x+2.5*s,y+17*s],[x-2.5*s,y+17*s]],`hsl(${RI(15,45)},${RI(25,45)}%,${RI(18,35)}%)`);}
  function bgPerson(x,y,s,c1,c2){circle(x,y,4*s,'#caa07e');ctx.fillStyle=c2;poly([[x-5*s,y+3],[x+5*s,y+3],[x+3*s,y+20*s],[x-3*s,y+20*s]],c1);ctx.fillStyle=c2;ctx.beginPath();ctx.arc(x,y-1,4.4*s,Math.PI,0);ctx.fill();}
  bgPerson(382,372,.55,'#5b6d7c','#2b2f36'); bgPerson(402,386,.62,'#a44a3f','#20242a'); bgPerson(470,366,.5,'#d8c46a','#3a3128'); bgPerson(492,392,.66,'#6b7f5a','#2b2f36'); bgPerson(60,382,.58,'#7c5a8a','#2c2830');

  function bollards(){
    const xs=[34,122,224,330,438,505];
    for(const x of xs){const y=500,h=20,w=13;
      sh(()=>rr(x-w/2,y-h,w,h,5,'#d8d2c6'),8,.35,5,4);
      rr(x-w/2,y-h,w,h,5,grad(x-w/2,y,x+w/2,y,[[0,'#efe9dd'],[1,'#b7ad9f']]),'#8f857a',1.5);
      ell(x,y-h,w/2,4.5,'#f4efe5','#9a9084',1.5);
      line(x-3,y-h+4,x-3,y-2,'rgba(255,255,255,.5)',1); line(x+3,y-h+4,x+3,y-2,'rgba(0,0,0,.12)',1);
    }
  }
  bollards();

  ctx.save(); ctx.globalCompositeOperation='overlay'; ctx.globalAlpha=.12;
  ctx.fillStyle=grad(0,0,S,S,[[0,'rgba(255,250,220,.55)'],[0.5,'rgba(255,255,255,0)'],[1,'rgba(70,40,90,.25)']]); ctx.fillRect(0,0,S,S); ctx.restore();
  ctx.save(); const vg=ctx.createRadialGradient(256,250,180,256,256,360); vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(20,10,5,.32)'); ctx.fillStyle=vg; ctx.fillRect(0,0,S,S); ctx.restore();
  const nc=document.createElement('canvas'); nc.width=nc.height=128; const nctx=nc.getContext('2d'); const id=nctx.createImageData(128,128);
  for(let i=0;i<id.data.length;i+=4){const v=110+rnd()*90; id.data[i]=id.data[i+1]=id.data[i+2]=v; id.data[i+3]=22;} nctx.putImageData(id,0,0);
  ctx.save(); ctx.globalAlpha=.16; ctx.fillStyle=ctx.createPattern(nc,'repeat'); ctx.fillRect(0,0,S,S); ctx.restore();
}