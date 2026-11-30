async function render(stage){
  const S=512, HOR=382;
  const cv=document.createElement('canvas');
  cv.width=S; cv.height=S;
  cv.style.width='512px'; cv.style.height='512px'; cv.style.display='block';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');

  let seed=20240607;
  const rnd=()=>{seed=(seed*1664525+1013904223)>>>0;return seed/4294967296;};
  const lerp=(a,b,t)=>a+(b-a)*t;
  const hx=h=>[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];
  const mix=(c1,c2,t)=>'rgb('+Math.round(lerp(c1[0],c2[0],t))+','+Math.round(lerp(c1[1],c2[1],t))+','+Math.round(lerp(c1[2],c2[2],t))+')';

  const umbrellas=[
    {x:148,y:158,s:0.80,tilt:-0.07,c:'#1c4c9c',sh:388},
    {x:268,y:146,s:0.84,tilt: 0.05,c:'#2b67c2',sh:386},
    {x:388,y:162,s:0.78,tilt:-0.04,c:'#173e84',sh:390},
    {x: 92,y:232,s:0.97,tilt: 0.08,c:'#2f76d2',sh:404},
    {x:342,y:236,s:1.00,tilt:-0.09,c:'#1a4a94',sh:408},
    {x:198,y:296,s:1.14,tilt:-0.06,c:'#3a86e0',sh:432},
    {x:404,y:300,s:1.08,tilt: 0.07,c:'#24589f',sh:436}
  ];

  function canopyGeometry(u){
    const r=78*u.s, d=r*0.42, N=8, pts=[];
    for(let i=0;i<=N;i++){const t=Math.PI*(1-i/N);pts.push([u.x+Math.cos(t)*r, u.y+Math.sin(t)*d]);}
    return {r:r,d:d,pts:pts,N:N};
  }
  function canopyPath(u,g){
    const r=g.r,d=g.d,pts=g.pts,N=g.N,x=u.x,y=u.y;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x-r*1.08, y+r*0.10, pts[0][0],pts[0][1]);
    for(let i=0;i<N;i++){
      const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2 - d*0.22;
      ctx.quadraticCurveTo(mx,my,pts[i+1][0],pts[i+1][1]);
    }
    ctx.quadraticCurveTo(x+r*1.08, y+r*0.10, x,y);
    ctx.closePath();
  }
  function drawCanopy(u){
    const g=canopyGeometry(u), r=g.r, d=g.d, pts=g.pts, N=g.N, x=u.x, y=u.y;
    const base=hx(u.c);
    const light=mix(base,[255,255,255],0.22), dark=mix(base,[5,10,25],0.30);
    canopyPath(u,g); ctx.fillStyle=u.c; ctx.fill();
    ctx.save(); canopyPath(u,g); ctx.clip();
    for(let i=0;i<N;i++){
      const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2 - d*0.22;
      ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(pts[i][0],pts[i][1]);
      ctx.quadraticCurveTo(mx,my,pts[i+1][0],pts[i+1][1]); ctx.closePath();
      ctx.fillStyle=(i%2===0)?light:dark; ctx.fill();
    }
    const gr=ctx.createRadialGradient(x-r*0.35,y-r*0.12,r*0.08,x,y,r*1.3);
    gr.addColorStop(0,'rgba(255,255,255,0.50)');
    gr.addColorStop(0.4,'rgba(255,255,255,0.06)');
    gr.addColorStop(1,'rgba(8,16,42,0.50)');
    ctx.fillStyle=gr; ctx.fillRect(x-r*1.3,y-r*0.5,r*2.6,d+r*0.7);
    ctx.strokeStyle='rgba(6,14,36,0.40)'; ctx.lineWidth=Math.max(1,1.1*u.s);
    ctx.beginPath();
    for(let i=0;i<=N;i++){ctx.moveTo(x,y);ctx.lineTo(pts[i][0],pts[i][1]);}
    ctx.stroke();
    ctx.restore();
    canopyPath(u,g);
    ctx.strokeStyle='rgba(8,18,44,0.65)'; ctx.lineWidth=1.6*u.s; ctx.stroke();
    ctx.fillStyle='rgba(10,20,50,0.7)';
    for(let i=0;i<=N;i++){ctx.beginPath();ctx.arc(pts[i][0],pts[i][1],1.8*u.s,0,7);ctx.fill();}
  }
  function drawUmbrella(u,canopyOnly){
    const r=78*u.s, d=r*0.42;
    ctx.save();
    ctx.translate(u.x,u.y); ctx.rotate(u.tilt); ctx.translate(-u.x,-u.y);
    if(!canopyOnly){
      const top=u.y-9*u.s, bot=u.y+d+118*u.s;
      ctx.lineCap='round';
      ctx.strokeStyle='#33383f'; ctx.lineWidth=3.4*u.s;
      ctx.beginPath(); ctx.moveTo(u.x,top); ctx.lineTo(u.x,bot); ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,0.25)'; ctx.lineWidth=1*u.s;
      ctx.beginPath(); ctx.moveTo(u.x-1.2*u.s,top+4); ctx.lineTo(u.x-1.2*u.s,bot-4); ctx.stroke();
      ctx.strokeStyle='#6a452a'; ctx.lineWidth=5.2*u.s;
      ctx.beginPath(); ctx.moveTo(u.x,bot-14*u.s); ctx.lineTo(u.x,bot);
      ctx.arc(u.x+8.5*u.s,bot,8.5*u.s,Math.PI,0,false); ctx.stroke();
      ctx.strokeStyle='rgba(255,255,255,0.20)'; ctx.lineWidth=1.4*u.s;
      ctx.beginPath(); ctx.moveTo(u.x-1.6*u.s,bot-12*u.s); ctx.lineTo(u.x-1.6*u.s,bot-2); ctx.stroke();
    }
    drawCanopy(u);
    if(!canopyOnly){
      ctx.fillStyle='#22262c';
      ctx.beginPath(); ctx.arc(u.x,u.y-9*u.s,3.4*u.s,0,7); ctx.fill();
      ctx.fillStyle='rgba(255,255,255,0.5)';
      ctx.beginPath(); ctx.arc(u.x-1*u.s,u.y-10*u.s,1.1*u.s,0,7); ctx.fill();
    }
    ctx.restore();
  }

  // sky
  let g=ctx.createLinearGradient(0,0,0,HOR);
  g.addColorStop(0,'#9fb0c2'); g.addColorStop(0.6,'#8798ab'); g.addColorStop(1,'#7c8ca0');
  ctx.fillStyle=g; ctx.fillRect(0,0,S,HOR);
  // wet pavement
  g=ctx.createLinearGradient(0,HOR,0,S);
  g.addColorStop(0,'#5d6771'); g.addColorStop(0.25,'#525b64'); g.addColorStop(1,'#3a4148');
  ctx.fillStyle=g; ctx.fillRect(0,HOR,S,S-HOR);
  g=ctx.createLinearGradient(0,HOR-2,0,HOR+14);
  g.addColorStop(0,'rgba(230,240,250,0.35)'); g.addColorStop(1,'rgba(230,240,250,0)');
  ctx.fillStyle=g; ctx.fillRect(0,HOR-2,S,16);

  // reflections on wet ground
  ctx.save();
  ctx.beginPath(); ctx.rect(0,HOR,S,S-HOR); ctx.clip();
  ctx.globalAlpha=0.12;
  for(const u of umbrellas){
    ctx.save();
    ctx.translate(0,2*HOR); ctx.scale(1,-1);
    ctx.translate(u.x,u.y); ctx.rotate(u.tilt); ctx.translate(-u.x,-u.y);
    drawCanopy(u);
    ctx.restore();
  }
  ctx.restore(); ctx.globalAlpha=1;
  g=ctx.createLinearGradient(0,HOR,0,S);
  g.addColorStop(0,'rgba(93,103,113,0.15)'); g.addColorStop(1,'rgba(58,65,72,0.85)');
  ctx.fillStyle=g; ctx.fillRect(0,HOR,S,S-HOR);

  // blue puddle tints
  for(const u of umbrellas){
    const r=78*u.s, ex=u.x+u.tilt*40, ey=u.sh+16;
    ctx.save(); ctx.translate(ex,ey); ctx.scale(1,0.3); ctx.translate(-ex,-ey);
    const pg=ctx.createRadialGradient(0,0,2,0,0,r*0.8);
    pg.addColorStop(0,'rgba(60,110,190,0.20)'); pg.addColorStop(1,'rgba(60,110,190,0)');
    ctx.fillStyle=pg; ctx.beginPath(); ctx.arc(0,0,r*0.8,0,7); ctx.fill();
    ctx.restore();
  }
  // shadows
  for(const u of umbrellas){
    const r=78*u.s, sx=u.x+u.tilt*r*0.8, sy=u.sh;
    ctx.save(); ctx.translate(sx,sy); ctx.scale(1,0.26);
    const sg=ctx.createRadialGradient(0,0,2,0,0,r*1.05);
    sg.addColorStop(0,'rgba(10,14,20,0.42)'); sg.addColorStop(0.7,'rgba(10,14,20,0.18)'); sg.addColorStop(1,'rgba(10,14,20,0)');
    ctx.fillStyle=sg; ctx.beginPath(); ctx.arc(0,0,r*1.05,0,7); ctx.fill();
    ctx.restore();
  }
  // the seven umbrellas, back to front
  for(const u of umbrellas) drawUmbrella(u,false);
  // rain
  ctx.strokeStyle='rgba(215,228,242,0.15)'; ctx.lineWidth=1;
  ctx.beginPath();
  for(let i=0;i<110;i++){
    const x=rnd()*S, y=rnd()*S, l=9+rnd()*16;
    ctx.moveTo(x,y); ctx.lineTo(x-l*0.16,y+l);
  }
  ctx.stroke();
  // splashes on pavement
  ctx.strokeStyle='rgba(220,232,245,0.25)'; ctx.lineWidth=1;
  for(let i=0;i<40;i++){
    const x=rnd()*S, y=HOR+6+rnd()*(S-HOR-10);
    ctx.beginPath(); ctx.ellipse(x,y,1.5+rnd()*2.5,0.7+rnd()*0.8,0,0,7); ctx.stroke();
  }
  // vignette
  const vg=ctx.createRadialGradient(S/2,S/2,S*0.35,S/2,S/2,S*0.75);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(10,14,22,0.35)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,S,S);
}