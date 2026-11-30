async function render(stage){
  stage.innerHTML='';
  const S=512;
  const cv=document.createElement('canvas');
  cv.width=S; cv.height=S;
  cv.style.width=S+'px'; cv.style.height=S+'px'; cv.style.display='block';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');
  let seed=123456789;
  const rnd=()=>{seed^=seed<<13; seed^=seed>>>17; seed^=seed<<5; seed>>>=0; return seed/4294967296;};
  const R=(a,b)=>a+(b-a)*rnd();
  const J=(v,a=1)=>v+(rnd()-0.5)*2*a;
  const INK='#23272c';
  ctx.lineCap='round'; ctx.lineJoin='round';
  ctx.fillStyle='#f7f4ec'; ctx.fillRect(0,0,S,S);
  for(let i=0;i<2200;i++){ctx.globalAlpha=R(.015,.045); ctx.fillStyle=rnd()>.5?'#8b8578':'#ffffff'; ctx.fillRect(rnd()*S,rnd()*S,R(1,1.8),R(1,1.8));}
  ctx.globalAlpha=1;

  function line(x1,y1,x2,y2,o={}){
    const w=o.w??1.25, a=o.a??.86, p=o.p??2, j=o.j??.65, c=o.c||INK;
    for(let i=0;i<p;i++){
      ctx.globalAlpha=i===0?a:a*.24;
      ctx.lineWidth=i===0?w:w*.68;
      ctx.strokeStyle=c;
      ctx.beginPath();
      ctx.moveTo(J(x1,j),J(y1,j));
      ctx.lineTo(J(x2,j),J(y2,j));
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  function poly(pts,o={},close=false){
    const w=o.w??1.25,a=o.a??.86,p=o.p??2,j=o.j??.7,c=o.c||INK;
    for(let i=0;i<p;i++){
      ctx.globalAlpha=i===0?a:a*.22; ctx.lineWidth=i===0?w:w*.7; ctx.strokeStyle=c;
      ctx.beginPath();
      pts.forEach((pt,k)=>{const x=J(pt[0],j),y=J(pt[1],j); k?ctx.lineTo(x,y):ctx.moveTo(x,y);});
      if(close)ctx.closePath();
      ctx.stroke();
    }
    ctx.globalAlpha=1;
  }
  function rect(x,y,w,h,o={},fill){
    if(fill){ctx.globalAlpha=o.fa??.96; ctx.fillStyle=fill; ctx.fillRect(x,y,w,h); ctx.globalAlpha=1;}
    line(x,y,x+w,y,o); line(x+w,y,x+w,y+h,o); line(x+w,y+h,x,y+h,o); line(x,y+h,x,y,o);
  }
  function hatch(path,bx,by,bw,bh,angle,spacing,o={}){
    const a=o.a??.16,w=o.w??.65,j=o.j??.5,p=o.p??1;
    const cx=bx+bw/2,cy=by+bh/2,rad=Math.hypot(bw,bh);
    ctx.save(); ctx.clip(path);
    ctx.translate(cx,cy); ctx.rotate(angle);
    for(let d=-rad;d<=rad;d+=spacing){
      for(let k=0;k<p;k++){
        ctx.globalAlpha=a*(k?0.35:1); ctx.lineWidth=w; ctx.strokeStyle=INK;
        ctx.beginPath(); ctx.moveTo(-rad+J(0,j),d+J(0,j)); ctx.lineTo(rad+J(0,j),d+J(0,j)); ctx.stroke();
      }
    }
    ctx.restore(); ctx.globalAlpha=1;
  }
  function blob(cx,cy,rx,ry,lobes,o={}){
    const pts=[]; const n=lobes??14;
    for(let i=0;i<=n;i++){const t=i/n*Math.PI*2; const rr=1+R(-.13,.13); pts.push([cx+Math.cos(t)*rx*rr,cy+Math.sin(t)*ry*rr]);}
    poly(pts,o,true);
    for(let i=0;i<n;i+=2){line(pts[i][0],pts[i][1],pts[(i+3)%n][0],pts[(i+3)%n][1],{w:.55,a:.12,p:1,j:1.2});}
  }
  function canopy(cx,cy,r){
    for(let i=0;i<9;i++){const a=i/9*Math.PI*2, rr=r*R(.55,1); blob(cx+Math.cos(a)*r*.38,cy+Math.sin(a)*r*.28,rr,rr*.72,{w:1,a:.5,p:1,j:1.4});}
    const p=new Path2D(); p.arc(cx,cy,r*1.05,0,Math.PI*2); hatch(p,cx-r,cy-r,r*2,r*2,.72,6,{a:.12,w:.55});
  }
  function cloud(cx,cy,s){
    blob(cx,cy,42*s,15*s,9,{w:1,a:.55,p:1,j:1.5});
    blob(cx-24*s,cy+4*s,24*s,10*s,7,{w:.9,a:.45,p:1,j:1.4});
    blob(cx+28*s,cy+5*s,26*s,11*s,7,{w:.9,a:.45,p:1,j:1.4});
    const p=new Path2D(); p.ellipse(cx,cy+8*s,58*s,18*s,0,0,Math.PI*2); hatch(p,cx-60*s,cy-12*s,120*s,34*s,.35,7,{a:.10,w:.5});
  }
  function window(x,y,w,h){
    rect(x-16,y-3,13,h+6,{w:1,a:.75,p:1},'#f6f3ea');
    rect(x+w+3,y-3,13,h+6,{w:1,a:.75,p:1},'#f6f3ea');
    for(let yy=y+2;yy<y+h;yy+=7){line(x-14,yy,x-5,yy,{w:.55,a:.45,p:1,j:.4}); line(x+w+5,yy,x+w+14,yy,{w:.55,a:.45,p:1,j:.4});}
    rect(x,y,w,h,{w:1.5,a:.9,p:2},'#fcfbf6');
    rect(x+5,y+5,w-10,h-10,{w:1,a:.85,p:1});
    line(x+w/2,y+5,x+w/2,y+h-5,{w:.9,a:.8,p:1,j:.35});
    line(x+5,y+h/2,x+w-5,y+h/2,{w:.9,a:.8,p:1,j:.35});
    const p=new Path2D(); p.rect(x+5,y+h/2,w-10,h/2-5); hatch(p,x,y,w,h,.72,5,{a:.13,w:.55});
    rect(x-5,y+h,w+10,5,{w:1.1,a:.85,p:1},'#efece2');
    line(x-7,y+h+5,x+w+7,y+h+5,{w:.8,a:.5,p:1,j:.5});
  }

  cloud(82,58,.9); cloud(438,52,.8); cloud(392,112,.55);
  canopy(58,220,58); canopy(456,214,62);
  line(58,360,54,250,{w:2.2,a:.8,p:2,j:1.2}); line(58,318,38,292,{w:1.2,a:.55,p:1,j:1}); line(58,300,78,278,{w:1.1,a:.5,p:1,j:1});
  line(456,360,462,246,{w:2.3,a:.8,p:2,j:1.2}); line(456,312,438,286,{w:1.2,a:.55,p:1,j:1}); line(456,296,476,272,{w:1.1,a:.5,p:1,j:1});

  line(28,384,484,384,{w:1.6,a:.85,p:2,j:1});
  for(let i=0;i<130;i++){const x=R(30,482),y=R(388,505),l=R(5,18); line(x,y,x+l,y+R(-1,1),{w:.65,a:R(.12,.3),p:1,j:.8});}
  const shadow=new Path2D(); shadow.ellipse(256,386,150,12,0,0,Math.PI*2);
  hatch(shadow,106,374,300,24,.25,7,{a:.16,w:.7});

  const gable=new Path2D(); gable.moveTo(256,100); gable.lineTo(136,190); gable.lineTo(376,190); gable.closePath();
  ctx.globalAlpha=.97; ctx.fillStyle='#fbf9f3'; ctx.fill(gable); ctx.globalAlpha=1;
  const wall=new Path2D(); wall.rect(136,190,240,170);
  ctx.fillStyle='#fbf9f3'; ctx.fill(wall);
  const rightGable=new Path2D(); rightGable.moveTo(256,100); rightGable.lineTo(256,190); rightGable.lineTo(376,190); rightGable.closePath();
  hatch(rightGable,136,100,240,90,.82,8,{a:.12,w:.6});
  for(let y=202;y<=356;y+=13){line(139,y,373,y,{w:.7,a:.42,p:1,j:.8});}
  line(136,190,136,360,{w:2,a:.9,p:2,j:.7}); line(376,190,376,360,{w:2,a:.9,p:2,j:.7});
  line(136,190,376,190,{w:1.5,a:.9,p:2,j:.7});

  const roof=new Path2D(); roof.moveTo(256,76); roof.lineTo(100,188); roof.lineTo(412,188); roof.closePath();
  poly([[256,76],[100,188],[412,188],[256,76]],{w:2.4,a:.92,p:3,j:1.1});
  line(100,188,412,188,{w:2.1,a:.9,p:2,j:.9});
  const rightRoof=new Path2D(); rightRoof.moveTo(256,76); rightRoof.lineTo(256,188); rightRoof.lineTo(412,188); rightRoof.closePath();
  hatch(rightRoof,100,76,312,112,-.62,7,{a:.20,w:.7});
  const leftRoof=new Path2D(); leftRoof.moveTo(256,76); leftRoof.lineTo(100,188); leftRoof.lineTo(256,188); leftRoof.closePath();
  hatch(leftRoof,100,76,156,112,-.62,9,{a:.08,w:.6});
  for(let i=1;i<=6;i++){const t=i/7; const y=76+(188-76)*t; const xl=256-(256-100)*t, xr=256+(412-256)*t; line(xl,y,xr,y,{w:.65,a:.38,p:1,j:.7});}
  for(let i=0;i<26;i++){const t=rnd(); const y=82+(188-82)*t; const xl=256-(156)*t+R(-2,2), xr=256+(156)*t+R(-2,2); line(xl,y,xl+R(3,9),y+R(-4,4),{w:.55,a:.28,p:1,j:.5}); line(xr,y,xr-R(3,9),y+R(-4,4),{w:.55,a:.28,p:1,j:.5});}
  poly([[256,76],[246,84],[256,92],[266,84],[256,76]],{w:1.2,a:.85,p:1,j:.5});
  rect(116,360,280,24,{w:1.8,a:.9,p:2},'#f1eee4');
  for(let x=126;x<386;x+=R(18,30)){line(x,362,x+R(-3,3),382,{w:.7,a:.5,p:1,j:.6}); line(x,362,x+8,382,{w:.5,a:.3,p:1,j:.5});}
  hatch(new Path2D()||wall,116,360,280,24,.4,8,{a:.10,w:.55});
  line(126,360,396,360,{w:1.8,a:.9,p:2,j:.8}); line(126,384,396,384,{w:1.4,a:.75,p:2,j:.8});

  rect(243,136,26,26,{w:1.2,a:.85,p:1},'#fbfaf5');
  ctx.beginPath(); ctx.arc(256,149,12,0,Math.PI*2); ctx.globalAlpha=.95; ctx.fillStyle='#f8f6ef'; ctx.fill(); ctx.globalAlpha=1;
  ctx.lineWidth=1.3; ctx.strokeStyle=INK; ctx.globalAlpha=.9; ctx.beginPath(); ctx.arc(J(256,.5),J(149,.5),12,0,Math.PI*2); ctx.stroke(); ctx.globalAlpha=1;
  for(let i=-2;i<=2;i++){line(246,149+i*4,266,149+i*4,{w:.65,a:.6,p:1,j:.3});}

  window(158,204,42,48); window(312,204,42,48); window(235,204,42,48);
  window(158,292,42,58); window(312,292,42,58);

  poly([[210,286],[256,252],[302,286],[210,286]],{w:1.6,a:.9,p:2,j:.8});
  line(210,286,302,286,{w:1.6,a:.9,p:2,j:.6});
  line(220,286,220,360,{w:1.8,a:.9,p:2,j:.6}); line(292,286,292,360,{w:1.8,a:.9,p:2,j:.6});
  line(216,286,224,360,{w:.8,a:.45,p:1,j:.5}); line(288,286,296,360,{w:.8,a:.45,p:1,j:.5});
  rect(230,286,52,74,{w:1.8,a:.92,p:2},'#f3f0e7');
  rect(236,292,17,22,{w:1,a:.8,p:1}); rect(259,292,17,22,{w:1,a:.8,p:1});
  rect(236,320,17,34,{w:1,a:.8,p:1}); rect(259,320,17,34,{w:1,a:.8,p:1});
  const dp=new Path2D(); dp.rect(278,286,4,74); hatch(dp,230,286,52,74,.75,6,{a:.18,w:.6});
  ctx.beginPath(); ctx.arc(272,326,2.4,0,Math.PI*2); ctx.fillStyle=INK; ctx.globalAlpha=.9; ctx.fill(); ctx.globalAlpha=1;
  line(230,360,282,360,{w:1.4,a:.8,p:1,j:.4});

  rect(224,360,64,11,{w:1.2,a:.85,p:1},'#ece8dc');
  rect(216,371,80,11,{w:1.2,a:.85,p:1},'#e9e5d9');
  rect(208,382,96,11,{w:1.2,a:.85,p:1},'#e6e2d6');

  const path=new Path2D(); path.moveTo(238,393); path.lineTo(274,393); path.lineTo(326,512); path.lineTo(186,512); path.closePath();
  ctx.globalAlpha=.96; ctx.fillStyle='#f4f1e8'; ctx.fill(path); ctx.globalAlpha=1;
  poly([[238,393],[274,393],[326,512],[186,512],[238,393]],{w:1.5,a:.85,p:2,j:1});
  for(let y=404;y<510;y+=R(16,24)){const t=(y-393)/(512-393); const xl=238+(186-238)*t, xr=274+(326-274)*t; line(xl+R(-2,2),y,xr+R(-2,2),y,{w:.7,a:.45,p:1,j:.6});}
  for(let i=0;i<7;i++){const y=R(410,500), t=(y-393)/119; const xl=238+(186-238)*t, xr=274+(326-274)*t; const x=R(xl+8,xr-8); line(x,y,x+R(8,20),y+R(2,5),{w:.6,a:.35,p:1,j:.6});}
  hatch(path,186,393,140,119,.32,11,{a:.08,w:.55});

  function shrub(cx,cy,rx,ry){
    blob(cx,cy,rx,ry,12,{w:1.4,a:.85,p:2,j:1});
    const p=new Path2D(); p.ellipse(cx,cy,rx,ry,0,0,Math.PI*2); hatch(p,cx-rx,cy-ry,rx*2,ry*2,.75,5,{a:.16,w:.6});
    for(let i=0;i<8;i++){ctx.globalAlpha=.5; ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(cx+R(-rx*.6,rx*.6),cy+R(-ry*.5,ry*.5),.8,0,Math.PI*2); ctx.fill();}
    ctx.globalAlpha=1;
  }
  shrub(151,374,28,15); shrub(361,374,28,15); shrub(205,397,18,10); shrub(307,397,18,10);
  blob(104,376,24,12,10,{w:1.2,a:.75,p:1,j:1}); blob(408,376,24,12,10,{w:1.2,a:.75,p:1,j:1});
  const bedL=new Path2D(); bedL.rect(40,360,96,24); const bedR=new Path2D(); bedR.rect(376,360,96,24);
  hatch(bedL,40,360,96,24,.9,6,{a:.14,w:.6}); hatch(bedR,376,360,96,24,.9,6,{a:.14,w:.6});
  for(let x=50;x<132;x+=12){line(x,360,x+R(-2,2),384,{w:.7,a:.45,p:1,j:.5}); for(let yy=364;yy<382;yy+=5){line(x,yy,x+5,yy,{w:.5,a:.25,p:1,j:.3});}}
  for(let x=386;x<468;x+=12){line(x,360,x+R(-2,2),384,{w:.7,a:.45,p:1,j:.5}); for(let yy=364;yy<382;yy+=5){line(x,yy,x+5,yy,{w:.5,a:.25,p:1,j:.3});}}
  for(let i=0;i<22;i++){const x=R(44,132),y=R(364,380); ctx.globalAlpha=.55; ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(x,y,R(.7,1.4),0,Math.PI*2); ctx.fill();}
  for(let i=0;i<22;i++){const x=R(382,468),y=R(364,380); ctx.globalAlpha=.55; ctx.fillStyle=INK; ctx.beginPath(); ctx.arc(x,y,R(.7,1.4),0,Math.PI*2); ctx.fill();}
  ctx.globalAlpha=1;

  for(let i=0;i<180;i++){const x=R(24,488),y=R(392,508),l=R(4,16),a=R(-.25,.25); line(x,y,x+Math.cos(a)*l,y+Math.sin(a)*l,{w:.6,a:R(.1,.28),p:1,j:.8});}
  for(let i=0;i<18;i++){const x=R(210,302),y=R(420,500); line(x,y,x+R(-4,4),y-6,{w:.7,a:.35,p:1,j:.5});}

  poly([[16,16],[496,16],[496,496],[16,496],[16,16]],{w:1.8,a:.8,p:2,j:1});
  poly([[22,22],[490,22],[490,490],[22,490],[22,22]],{w:.8,a:.45,p:1,j:1.2});
  line(10,20,28,12,{w:1.2,a:.6,p:1,j:.8}); line(502,18,488,30,{w:1.2,a:.6,p:1,j:.8});
  line(12,500,30,492,{w:1.2,a:.6,p:1,j:.8}); line(500,496,484,504,{w:1.2,a:.6,p:1,j:.8});
  await new Promise(r=>requestAnimationFrame(r));
}