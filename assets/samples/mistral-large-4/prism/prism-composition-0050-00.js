async function render(stage){
  stage.innerHTML='';
  const W=512,H=512;
  const cv=document.createElement('canvas');
  cv.width=W; cv.height=H;
  cv.style.cssText='display:block;width:512px;height:512px;max-width:100%;height:auto;';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');
  let seed=987654321>>>0;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const rr=(a,b)=>a+rnd()*(b-a);
  const ri=(a,b)=>Math.floor(rr(a,b+1));
  const lerp=(a,b,t)=>a+(b-a)*t;
  function path(pts){ctx.beginPath();ctx.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)ctx.lineTo(pts[i][0],pts[i][1]);ctx.closePath();}
  function ell(x,y,rx,ry,rot=0){ctx.beginPath();ctx.ellipse(x,y,rx,ry,rot,0,Math.PI*2);}
  function soft(x,y,rx,ry,color,alpha){
    const g=ctx.createRadialGradient(x,y,0,x,y,Math.max(rx,ry));
    g.addColorStop(0,color.replace('A',alpha));
    g.addColorStop(1,color.replace('A','0'));
    ctx.fillStyle=g; ell(x,y,rx,ry); ctx.fill();
  }

  // sky
  let g=ctx.createLinearGradient(0,0,0,330);
  g.addColorStop(0,'#7fa8cf'); g.addColorStop(.45,'#b8cde0'); g.addColorStop(.78,'#e4e9ec'); g.addColorStop(1,'#f2f0ea');
  ctx.fillStyle=g; ctx.fillRect(0,0,W,330);
  soft(118,72,120,80,'rgba(255,246,220,A)',.55);
  soft(118,72,42,30,'rgba(255,255,255,A)',.8);

  // clouds
  for(let i=0;i<22;i++){
    const x=rr(-40,552), y=rr(24,178), sc=rr(.55,1.45), puffs=ri(7,13);
    for(let p=0;p<puffs;p++){
      const px=x+rr(-58,58)*sc, py=y+rr(-16,16)*sc, r=rr(16,42)*sc;
      soft(px,py-r*.18,r,r*.55,'rgba(255,255,255,A)',rr(.55,.9));
      soft(px,py+r*.22,r*.9,r*.42,'rgba(145,160,180,A)',rr(.16,.34));
    }
  }

  // distant hills and treeline
  g=ctx.createLinearGradient(0,250,0,330);
  g.addColorStop(0,'#aebecb'); g.addColorStop(1,'#d8e2e8');
  ctx.fillStyle=g; path([[0,306],[70,286],[150,300],[235,282],[330,302],[420,288],[512,304],[512,340],[0,340]]); ctx.fill();
  ctx.fillStyle='rgba(82,96,112,.55)';
  ctx.beginPath(); ctx.moveTo(0,318);
  for(let x=0;x<=W;x+=8){ctx.lineTo(x,318-rr(8,30));}
  ctx.lineTo(W,335); ctx.lineTo(0,335); ctx.closePath(); ctx.fill();

  // snow ground
  g=ctx.createLinearGradient(0,300,0,H);
  g.addColorStop(0,'#f8fbfd'); g.addColorStop(.55,'#e9f1f7'); g.addColorStop(1,'#cfdcea');
  ctx.fillStyle=g; ctx.fillRect(0,300,W,H-300);
  for(let i=0;i<34;i++){
    soft(rr(0,W),rr(315,505),rr(45,130),rr(10,28),'rgba(255,255,255,A)',rr(.25,.7));
    soft(rr(0,W),rr(330,500),rr(50,120),rr(8,22),'rgba(150,175,205,A)',rr(.08,.22));
  }

  // background bare trees
  function tree(x,y,sc,lean=0){
    function br(px,py,ang,len,w,d){
      if(d>5||len<4)return;
      const nx=px+Math.cos(ang)*len, ny=py+Math.sin(ang)*len;
      ctx.strokeStyle=`rgba(${42+d*7},${32+d*6},${28+d*5},.96)`;
      ctx.lineWidth=w; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(px,py); ctx.lineTo(nx,ny); ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.5)'; ctx.lineWidth=Math.max(.7,w*.34);
      ctx.beginPath(); ctx.moveTo(px,py-1.1); ctx.lineTo(nx,ny-1.1); ctx.stroke();
      const n=d===0?3:2;
      for(let i=0;i<n;i++){
        br(nx,ny,ang+(i-(n-1)/2)*rr(.48,.78)+rr(-.16,.16),len*rr(.62,.78),w*.68,d+1);
      }
    }
    br(x,y,-Math.PI/2+lean,36*sc,7*sc,0);
  }
  tree(112,318,.72,-.08); tree(414,312,.78,.1); tree(342,306,.5,0);

  // farmhouse shadow
  soft(263,361,165,24,'rgba(70,90,120,A)',.32);

  // farmhouse body
  const hx=168,hy=238,hw=184,hh=118;
  g=ctx.createLinearGradient(hx,0,hx+hw,0);
  g.addColorStop(0,'#9b5340'); g.addColorStop(.55,'#7e4034'); g.addColorStop(1,'#5d2f2b');
  ctx.fillStyle=g; ctx.fillRect(hx,hy,hw,hh);
  ctx.save(); ctx.beginPath(); ctx.rect(hx,hy,hw,hh); ctx.clip();
  ctx.strokeStyle='rgba(35,18,15,.28)'; ctx.lineWidth=1;
  for(let y=hy+6;y<hy+hh;y+=11){ctx.beginPath();ctx.moveTo(hx,y);ctx.lineTo(hx+hw,y);ctx.stroke();}
  for(let y=hy,row=0;y<hy+hh;y+=11,row++){
    for(let x=hx+((row%2)*7);x<hx+hw;x+=14){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x,y+11);ctx.stroke();}
  }
  for(let i=0;i<360;i++){
    ctx.fillStyle=rnd()<.5?'rgba(255,220,190,.05)':'rgba(20,8,6,.08)';
    ctx.fillRect(rr(hx,hx+hw),rr(hy,hy+hh),rr(2,7),rr(2,5));
  }
  g=ctx.createLinearGradient(hx,hy,hx+hw,hy+hh);
  g.addColorStop(0,'rgba(255,255,255,.12)'); g.addColorStop(.5,'rgba(0,0,0,0)'); g.addColorStop(1,'rgba(20,30,60,.25)');
  ctx.fillStyle=g; ctx.fillRect(hx,hy,hw,hh);
  ctx.restore();
  ctx.strokeStyle='rgba(45,28,24,.8)'; ctx.lineWidth=3; ctx.strokeRect(hx,hy,hw,hh);

  // roof
  path([[146,244],[256,158],[366,244],[352,252],[256,176],[160,252]]);
  ctx.fillStyle='#4c332d'; ctx.fill();
  // snow roof
  ctx.beginPath();
  ctx.moveTo(140,246);
  ctx.quadraticCurveTo(178,224,206,196);
  ctx.quadraticCurveTo(232,176,256,156);
  ctx.quadraticCurveTo(286,178,312,202);
  ctx.quadraticCurveTo(338,226,372,248);
  for(let x=372;x>=140;x-=18){ctx.quadraticCurveTo(x-9,258+rr(-2,5),x-18,248+rr(-2,3));}
  ctx.closePath();
  g=ctx.createLinearGradient(0,150,0,260); g.addColorStop(0,'#ffffff'); g.addColorStop(1,'#dfe9f2');
  ctx.fillStyle=g; ctx.fill();
  ctx.strokeStyle='rgba(120,145,175,.25)'; ctx.lineWidth=1; ctx.stroke();

  // chimneys
  function chimney(x,y,w,h){
    ctx.fillStyle='#6e3a32'; ctx.fillRect(x,y,w,h);
    ctx.save(); ctx.beginPath(); ctx.rect(x,y,w,h); ctx.clip();
    ctx.strokeStyle='rgba(30,15,12,.35)';
    for(let yy=y+5;yy<y+h;yy+=9){ctx.beginPath();ctx.moveTo(x,yy);ctx.lineTo(x+w,yy);ctx.stroke();}
    for(let yy=y,row=0;yy<y+h;yy+=9,row++)for(let xx=x+((row%2)*5);xx<x+w;xx+=10){ctx.beginPath();ctx.moveTo(xx,yy);ctx.lineTo(xx,yy+9);ctx.stroke();}
    ctx.restore();
    ctx.fillStyle='#f7fbff'; ctx.fillRect(x-3,y-7,w+6,9);
    ctx.strokeStyle='rgba(50,35,30,.7)'; ctx.lineWidth=2; ctx.strokeRect(x,y,w,h);
    soft(x+w/2,y-14,w*.8,8,'rgba(255,255,255,A)',.9);
  }
  chimney(190,158,27,82); chimney(312,150,27,90);
  // faint smoke
  ctx.strokeStyle='rgba(220,225,235,.28)'; ctx.lineWidth=7; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(203,150); ctx.bezierCurveTo(190,125,220,112,205,88); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(325,142); ctx.bezierCurveTo(345,118,318,100,338,76); ctx.stroke();

  // windows and door
  function window(x,y,w,h){
    ctx.fillStyle='#2c2320'; ctx.fillRect(x-3,y-3,w+6,h+6);
    const wg=ctx.createRadialGradient(x+w/2,y+h/2,2,x+w/2,y+h/2,w*.8);
    wg.addColorStop(0,'#fff2b8'); wg.addColorStop(.55,'#e8a94e'); wg.addColorStop(1,'#6b3b22');
    ctx.fillStyle=wg; ctx.fillRect(x,y,w,h);
    ctx.strokeStyle='rgba(255,255,255,.65)'; ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(x+w/2,y);ctx.lineTo(x+w/2,y+h);ctx.moveTo(x,y+h/2);ctx.lineTo(x+w,y+h/2);ctx.stroke();
    ctx.fillStyle='rgba(255,255,255,.75)'; ctx.fillRect(x-4,y-6,w+8,4);
    soft(x+w/2,y+h/2,w*1.1,h*.8,'rgba(255,190,90,A)',.22);
  }
  window(188,258,34,42); window(292,258,34,42); window(214,296,30,34); window(300,296,30,34);
  ctx.fillStyle='#3a2622'; ctx.fillRect(250,292,34,63);
  ctx.strokeStyle='rgba(210,220,230,.35)'; ctx.strokeRect(250,292,34,63);
  ctx.fillStyle='#d8b46a'; ell(278,326,2.2,2.2); ctx.fill();
  ctx.fillStyle='#f4f8fc'; ctx.fillRect(246,288,42,6);

  // foreground trees
  tree(58,352,1.05,-.12); tree(462,344,1.12,.14); tree(28,392,.8,-.05); tree(498,386,.86,.08); tree(132,372,.62,.05);

  // wooden fence
  function fenceSeg(x1,y1,x2,y2){
    const n=Math.max(2,Math.floor(Math.abs(x2-x1)/58));
    for(let i=0;i<=n;i++){
      const t=i/n,x=lerp(x1,x2,t),y=lerp(y1,y2,t);
      ctx.fillStyle='rgba(70,85,110,.25)'; ctx.fillRect(x+3,y+24,7,12);
      ctx.fillStyle='#5b483b'; ctx.fillRect(x-3.5,y-4,7,38);
      ctx.fillStyle='#f6fbff'; ctx.fillRect(x-4.5,y-8,9,5);
      ctx.strokeStyle='rgba(35,25,20,.5)'; ctx.lineWidth=1; ctx.strokeRect(x-3.5,y-4,7,38);
    }
    for(const off of [8,23]){
      ctx.strokeStyle='#6a5344'; ctx.lineWidth=5; ctx.lineCap='round';
      ctx.beginPath(); ctx.moveTo(x1,y1+off);
      for(let i=1;i<=n;i++){const t=i/n;ctx.lineTo(lerp(x1,x2,t),lerp(y1,y2,t)+off+Math.sin(i*2.1)*2);}
      ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,.82)'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(x1,y1+off-3);
      for(let i=1;i<=n;i++){const t=i/n;ctx.lineTo(lerp(x1,x2,t),lerp(y1,y2,t)+off-3+Math.sin(i*2.1)*2);}
      ctx.stroke();
    }
  }
  fenceSeg(-10,392,150,372); fenceSeg(366,370,522,396); fenceSeg(-10,438,170,420); fenceSeg(350,418,522,446);

  // frozen waterway foreground
  ctx.beginPath();
  ctx.moveTo(0,452);
  ctx.bezierCurveTo(120,438,250,462,512,438);
  ctx.lineTo(512,512); ctx.lineTo(0,512); ctx.closePath();
  g=ctx.createLinearGradient(0,438,0,512);
  g.addColorStop(0,'#a9c6da'); g.addColorStop(.35,'#d7e8f2'); g.addColorStop(1,'#f4fafd');
  ctx.fillStyle=g; ctx.fill();
  ctx.save(); ctx.clip();
  for(let i=0;i<80;i++){
    const x=rr(0,512),y=rr(452,512),w=rr(8,70),a=rr(.04,.16);
    ctx.fillStyle=`rgba(${rnd()<.5?255:90},${rnd()<.5?255:150},255,${a})`;
    ctx.fillRect(x,y,w,1);
  }
  // reflections
  for(let i=0;i<70;i++){
    const x=rr(160,365), y=rr(452,470), h=rr(18,58), w=rr(1.5,6);
    ctx.fillStyle=rnd()<.45?`rgba(126,64,52,${rr(.05,.13)})`:`rgba(40,55,75,${rr(.05,.12)})`;
    ctx.fillRect(x,y,w,h);
  }
  soft(256,486,120,20,'rgba(255,205,120,A)',.12);
  // ice cracks
  ctx.strokeStyle='rgba(70,105,140,.35)'; ctx.lineWidth=1;
  for(let i=0;i<12;i++){
    let x=rr(0,512),y=rr(455,505); ctx.beginPath(); ctx.moveTo(x,y);
    for(let k=0;k<5;k++){x+=rr(-28,28); y+=rr(2,12); ctx.lineTo(x,y);}
    ctx.stroke();
  }
  for(let i=0;i<16;i++){soft(rr(0,512),rr(455,508),rr(8,26),rr(3,7),'rgba(255,255,255,A)',rr(.25,.65));}
  ctx.restore();
  ctx.strokeStyle='rgba(255,255,255,.85)'; ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(0,452); ctx.bezierCurveTo(120,438,250,462,512,438); ctx.stroke();

  // falling snow and sparkle
  ctx.fillStyle='rgba(255,255,255,.75)';
  for(let i=0;i<130;i++){const x=rr(0,512),y=rr(0,430),r=rr(.5,1.5);ctx.globalAlpha=rr(.2,.8);ell(x,y,r,r);ctx.fill();}
  ctx.globalAlpha=1;
  for(let i=0;i<260;i++){
    const x=rr(0,512),y=rr(305,512);
    ctx.fillStyle=`rgba(255,255,255,${rr(.25,.9)})`;
    ctx.fillRect(x,y,1,1);
  }

  // grain and vignette
  const nc=document.createElement('canvas'); nc.width=nc.height=96;
  const nctx=nc.getContext('2d'); const id=nctx.createImageData(96,96);
  for(let i=0;i<id.data.length;i+=4){const v=ri(0,255);id.data[i]=id.data[i+1]=id.data[i+2]=v;id.data[i+3]=ri(0,28);}
  nctx.putImageData(id,0,0);
  ctx.globalAlpha=.16; ctx.fillStyle=ctx.createPattern(nc,'repeat'); ctx.fillRect(0,0,W,H); ctx.globalAlpha=1;
  const vg=ctx.createRadialGradient(256,250,180,256,256,360);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(15,25,45,.22)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,W,H);
}