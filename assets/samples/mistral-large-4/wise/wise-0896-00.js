async function render(stage){
  stage.style.position='relative';
  stage.style.width='512px';
  stage.style.height='512px';
  stage.style.overflow='hidden';
  stage.innerHTML='';

  const S=512, TAU=Math.PI*2;
  const dpr=Math.min(2, window.devicePixelRatio||1);
  const cv=document.createElement('canvas');
  cv.width=S*dpr; cv.height=S*dpr;
  cv.style.width=S+'px'; cv.style.height=S+'px';
  cv.style.display='block';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');
  ctx.setTransform(dpr,0,0,dpr,0,0);

  function mulberry32(a){return function(){a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
  const rnd=mulberry32(20240613);

  const bg=ctx.createRadialGradient(256,190,30,256,256,370);
  bg.addColorStop(0,'#ffffff');
  bg.addColorStop(.55,'#f5f8fa');
  bg.addColorStop(1,'#d4dce2');
  ctx.fillStyle=bg; ctx.fillRect(0,0,S,S);
  const vg=ctx.createRadialGradient(256,256,170,256,256,365);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(55,65,75,.13)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,S,S);

  const cx=256, topY=116, outerR=94, innerR=83;
  const outL=cx-outerR, outR=cx+outerR, inL=cx-innerR, inR=cx+innerR;
  const botOut=426, botIn=402, levelY=204, rimRy=15;

  function outerPath(){
    ctx.beginPath();
    ctx.moveTo(outL,topY+6);
    ctx.lineTo(outL,botOut-28);
    ctx.quadraticCurveTo(outL,botOut,outL+30,botOut);
    ctx.lineTo(outR-30,botOut);
    ctx.quadraticCurveTo(outR,botOut,outR,botOut-28);
    ctx.lineTo(outR,topY+6);
    ctx.closePath();
  }
  function innerPath(){
    ctx.beginPath();
    ctx.moveTo(inL,topY+8);
    ctx.lineTo(inL,botIn-24);
    ctx.quadraticCurveTo(inL,botIn,inL+24,botIn);
    ctx.lineTo(inR-24,botIn);
    ctx.quadraticCurveTo(inR,botIn,inR,botIn-24);
    ctx.lineTo(inR,topY+8);
    ctx.closePath();
  }

  ctx.save();
  ctx.translate(cx,438); ctx.scale(1,.22);
  const sh=ctx.createRadialGradient(0,0,8,0,0,132);
  sh.addColorStop(0,'rgba(18,28,38,.36)');
  sh.addColorStop(.55,'rgba(18,28,38,.17)');
  sh.addColorStop(1,'rgba(18,28,38,0)');
  ctx.fillStyle=sh;
  ctx.beginPath(); ctx.arc(0,0,132,0,TAU); ctx.fill();
  ctx.restore();

  outerPath();
  const glassBack=ctx.createLinearGradient(outL,topY,outR,botOut);
  glassBack.addColorStop(0,'rgba(255,255,255,.12)');
  glassBack.addColorStop(.5,'rgba(210,225,235,.05)');
  glassBack.addColorStop(1,'rgba(160,180,195,.10)');
  ctx.fillStyle=glassBack; ctx.fill();

  ctx.save();
  innerPath(); ctx.clip();
  const air=ctx.createLinearGradient(0,topY,0,botIn);
  air.addColorStop(0,'rgba(185,200,210,.18)');
  air.addColorStop(.45,'rgba(160,175,185,.10)');
  air.addColorStop(1,'rgba(115,135,148,.20)');
  ctx.fillStyle=air; ctx.fillRect(inL,topY,inR-inL,botIn-topY);
  const bw=ctx.createLinearGradient(inL,0,inR,0);
  bw.addColorStop(0,'rgba(65,85,98,.20)');
  bw.addColorStop(.12,'rgba(255,255,255,.12)');
  bw.addColorStop(.5,'rgba(255,255,255,.02)');
  bw.addColorStop(.88,'rgba(255,255,255,.09)');
  bw.addColorStop(1,'rgba(45,65,78,.24)');
  ctx.fillStyle=bw; ctx.fillRect(inL,topY,inR-inL,botIn-topY);

  const liq=ctx.createLinearGradient(0,levelY,0,botIn);
  liq.addColorStop(0,'rgba(228,242,248,.43)');
  liq.addColorStop(.25,'rgba(202,226,236,.34)');
  liq.addColorStop(1,'rgba(148,184,201,.52)');
  ctx.fillStyle=liq; ctx.fillRect(inL,levelY-2,inR-inL,botIn-levelY+4);

  const sed=ctx.createLinearGradient(0,botIn-78,0,botIn);
  sed.addColorStop(0,'rgba(255,255,255,0)');
  sed.addColorStop(1,'rgba(255,255,255,.30)');
  ctx.fillStyle=sed; ctx.fillRect(inL,botIn-78,inR-inL,78);

  for(let i=0;i<5;i++){
    const x=inL+22+i*(inR-inL-44)/4+(rnd()*10-5);
    const rg=ctx.createLinearGradient(x-9,0,x+9,0);
    rg.addColorStop(0,'rgba(255,255,255,0)');
    rg.addColorStop(.5,'rgba(255,255,255,'+(0.08+rnd()*0.09).toFixed(3)+')');
    rg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=rg; ctx.fillRect(x-9,levelY,18,botIn-levelY);
  }

  ctx.save();
  ctx.translate(cx,levelY+55); ctx.rotate(-.34);
  ctx.fillStyle='rgba(255,255,255,.10)';
  ctx.fillRect(-180,-42,130,300);
  ctx.restore();

  ctx.lineWidth=1.2;
  for(let j=0;j<5;j++){
    ctx.beginPath();
    const y=botIn-16-j*9;
    for(let x=inL+8;x<=inR-8;x+=8){
      const yy=y+Math.sin(x*.08+j*1.7)*2.2;
      if(x===inL+8) ctx.moveTo(x,yy); else ctx.lineTo(x,yy);
    }
    ctx.strokeStyle='rgba(255,255,255,'+(0.10+j*0.035).toFixed(3)+')';
    ctx.stroke();
  }

  function cube(x,y,s,rot,alpha){
    ctx.save();
    ctx.translate(x,y); ctx.rotate(rot);
    const h=s/2;
    ctx.beginPath();
    ctx.moveTo(h,-h); ctx.lineTo(h+s*.28,-h-s*.42); ctx.lineTo(h+s*.28,h-s*.42); ctx.lineTo(h,h);
    ctx.closePath();
    ctx.fillStyle='rgba(204,224,234,'+(.62*alpha).toFixed(3)+')';
    ctx.fill();
    ctx.strokeStyle='rgba(138,164,180,'+(.55*alpha).toFixed(3)+')';
    ctx.lineWidth=Math.max(.6,s*.055); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(-h,-h); ctx.lineTo(-h+s*.28,-h-s*.42); ctx.lineTo(h+s*.28,-h-s*.42); ctx.lineTo(h,-h);
    ctx.closePath();
    ctx.fillStyle='rgba(255,255,255,'+(.92*alpha).toFixed(3)+')';
    ctx.fill();
    ctx.strokeStyle='rgba(188,208,220,'+(.50*alpha).toFixed(3)+')';
    ctx.stroke();
    ctx.beginPath();
    ctx.rect(-h,-h,s,s);
    ctx.fillStyle='rgba(255,255,255,'+(.72*alpha).toFixed(3)+')';
    ctx.fill();
    ctx.strokeStyle='rgba(150,176,190,'+(.66*alpha).toFixed(3)+')';
    ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,'+(.9*alpha).toFixed(3)+')';
    ctx.fillRect(-h+s*.12,-h+s*.10,s*.24,s*.20);
    ctx.restore();
  }

  const big=[
    {x:cx-70,y:botIn-7,s:15,r:.20,a:.85},
    {x:cx-43,y:botIn-13,s:24,r:-.08,a:.95},
    {x:cx-13,y:botIn-8,s:31,r:.05,a:1},
    {x:cx+27,y:botIn-15,s:23,r:.12,a:.92},
    {x:cx+57,y:botIn-8,s:17,r:-.05,a:.86},
    {x:cx+76,y:botIn-5,s:11,r:.28,a:.75}
  ];
  for(const b of big){
    ctx.save();
    ctx.translate(b.x,b.y+s/2); ctx.scale(1,.24);
    ctx.beginPath(); ctx.arc(0,0,b.s*.72,0,TAU);
    ctx.fillStyle='rgba(70,95,108,.20)'; ctx.fill();
    ctx.restore();
  }
  big.sort((a,b)=>a.s-b.s).forEach(b=>cube(b.x,b.y,b.s,b.r,b.a));

  for(let i=0;i<150;i++){
    const x=inL+5+rnd()*(inR-inL-10);
    const y=botIn-2-Math.pow(rnd(),1.75)*64;
    const s=1.2+rnd()*5.2;
    const a=.22+rnd()*.58;
    if(s<3){
      ctx.fillStyle='rgba(255,255,255,'+a.toFixed(3)+')';
      ctx.fillRect(x,y,s,s);
    }else{
      cube(x,y,s,rnd()*.9-.45,a);
    }
  }
  for(let i=0;i<42;i++){
    const x=inL+8+rnd()*(inR-inL-16);
    const y=levelY+12+rnd()*(botIn-levelY-26);
    ctx.beginPath();
    ctx.arc(x,y,.6+rnd()*1.2,0,TAU);
    ctx.fillStyle='rgba(255,255,255,'+(.12+rnd()*.32).toFixed(3)+')';
    ctx.fill();
  }

  ctx.beginPath(); ctx.ellipse(cx,levelY,innerR-3,10,0,0,TAU);
  ctx.fillStyle='rgba(236,248,252,.55)'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(cx,levelY,innerR-3,10,0,Math.PI,TAU);
  ctx.strokeStyle='rgba(115,145,160,.35)'; ctx.lineWidth=1.2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx,levelY,innerR-3,10,0,0,Math.PI);
  ctx.strokeStyle='rgba(255,255,255,.95)'; ctx.lineWidth=2; ctx.stroke();
  ctx.restore();

  outerPath();
  ctx.strokeStyle='rgba(82,102,114,.38)'; ctx.lineWidth=1.6; ctx.stroke();
  innerPath();
  ctx.strokeStyle='rgba(255,255,255,.28)'; ctx.lineWidth=1; ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(outL,botIn-6);
  ctx.lineTo(outL,botOut-26);
  ctx.quadraticCurveTo(outL,botOut,outL+30,botOut);
  ctx.lineTo(outR-30,botOut);
  ctx.quadraticCurveTo(outR,botOut,outR,botOut-26);
  ctx.lineTo(outR,botIn-6);
  ctx.quadraticCurveTo(outR-10,botIn+5,inR,botIn);
  ctx.lineTo(inL,botIn);
  ctx.quadraticCurveTo(outL+10,botIn+5,outL,botIn-6);
  ctx.closePath();
  const base=ctx.createLinearGradient(0,botIn,0,botOut);
  base.addColorStop(0,'rgba(255,255,255,.50)');
  base.addColorStop(.45,'rgba(225,238,246,.24)');
  base.addColorStop(1,'rgba(180,200,212,.16)');
  ctx.fillStyle=base; ctx.fill();
  ctx.beginPath(); ctx.moveTo(inL+4,botIn); ctx.lineTo(inR-4,botIn);
  ctx.strokeStyle='rgba(255,255,255,.82)'; ctx.lineWidth=2.2; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(outL+8,botOut-2); ctx.lineTo(outR-8,botOut-2);
  ctx.strokeStyle='rgba(90,110,122,.30)'; ctx.lineWidth=1.4; ctx.stroke();

  function edgePath(left){
    ctx.beginPath();
    if(left){
      ctx.moveTo(outL,topY+7); ctx.lineTo(outL,botOut-28);
      ctx.quadraticCurveTo(outL,botOut,outL+30,botOut);
    }else{
      ctx.moveTo(outR,topY+7); ctx.lineTo(outR,botOut-28);
      ctx.quadraticCurveTo(outR,botOut,outR-30,botOut);
    }
  }
  edgePath(true);
  const lw=ctx.createLinearGradient(outL,0,inL,0);
  lw.addColorStop(0,'rgba(255,255,255,.62)');
  lw.addColorStop(.65,'rgba(255,255,255,.16)');
  lw.addColorStop(1,'rgba(255,255,255,.03)');
  ctx.strokeStyle=lw; ctx.lineWidth=11; ctx.lineCap='round'; ctx.stroke();
  edgePath(false);
  const rw=ctx.createLinearGradient(outR,0,inR,0);
  rw.addColorStop(0,'rgba(55,75,88,.30)');
  rw.addColorStop(.7,'rgba(120,145,160,.10)');
  rw.addColorStop(1,'rgba(255,255,255,.02)');
  ctx.strokeStyle=rw; ctx.lineWidth=10; ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(outL+5,topY+20);
  ctx.bezierCurveTo(outL-3,250,outL+1,330,outL+12,botIn-34);
  ctx.strokeStyle='rgba(255,255,255,.16)'; ctx.lineWidth=13; ctx.lineCap='round'; ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(outL+7,topY+22);
  ctx.bezierCurveTo(outL+1,250,outL+5,326,outL+14,botIn-38);
  ctx.strokeStyle='rgba(255,255,255,.72)'; ctx.lineWidth=3.2; ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(inR-4,topY+24);
  ctx.bezierCurveTo(inR+2,260,inR-2,330,inR-10,botIn-30);
  ctx.strokeStyle='rgba(255,255,255,.20)'; ctx.lineWidth=5; ctx.lineCap='round'; ctx.stroke();

  for(let i=0;i<4;i++){
    const y=168+i*56;
    ctx.beginPath();
    ctx.moveTo(inR-34,y); ctx.lineTo(inR-8,y);
    ctx.strokeStyle='rgba(255,255,255,.20)';
    ctx.lineWidth=i===0?3:2; ctx.lineCap='round'; ctx.stroke();
  }

  ctx.beginPath();
  ctx.moveTo(outR-8,topY-5);
  ctx.quadraticCurveTo(outR+18,topY-17,outR+27,topY-9);
  ctx.quadraticCurveTo(outR+13,topY+3,outR-3,topY+9);
  ctx.closePath();
  ctx.fillStyle='rgba(255,255,255,.18)'; ctx.fill();
  ctx.strokeStyle='rgba(255,255,255,.45)'; ctx.lineWidth=1.2; ctx.stroke();

  ctx.beginPath();
  ctx.ellipse(cx,topY,outerR,rimRy,0,0,TAU);
  ctx.ellipse(cx,topY,innerR,rimRy-3,0,0,TAU);
  ctx.fillStyle='rgba(255,255,255,.12)';
  ctx.fill('evenodd');
  ctx.beginPath(); ctx.ellipse(cx,topY,outerR,rimRy,0,Math.PI,TAU);
  ctx.strokeStyle='rgba(105,125,136,.45)'; ctx.lineWidth=3; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx,topY,outerR,rimRy,0,0,Math.PI);
  ctx.strokeStyle='rgba(255,255,255,.92)'; ctx.lineWidth=4; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx,topY,innerR,rimRy-3,0,Math.PI,TAU);
  ctx.strokeStyle='rgba(75,96,108,.38)'; ctx.lineWidth=2; ctx.stroke();
  ctx.beginPath(); ctx.ellipse(cx,topY,innerR,rimRy-3,0,0,Math.PI);
  ctx.strokeStyle='rgba(255,255,255,.72)'; ctx.lineWidth=2; ctx.stroke();
}