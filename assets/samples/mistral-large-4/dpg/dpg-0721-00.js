async function render(stage){
  const W=512,H=512;
  const cv=document.createElement('canvas');
  cv.width=W;cv.height=H;
  stage.style.width=W+'px';stage.style.height=H+'px';
  stage.style.margin='0';stage.style.padding='0';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');
  const rand=(a,b)=>a+Math.random()*(b-a);

  /* ---------- water base ---------- */
  let g=ctx.createLinearGradient(0,0,0,H);
  g.addColorStop(0,'#93d7f6');
  g.addColorStop(0.3,'#4fade8');
  g.addColorStop(0.65,'#1f7cc6');
  g.addColorStop(1,'#0b57a0');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);

  /* sky reflection glow at top */
  g=ctx.createRadialGradient(W*0.5,-40,10,W*0.5,-40,W*0.75);
  g.addColorStop(0,'rgba(255,255,255,0.6)');
  g.addColorStop(0.5,'rgba(200,235,255,0.18)');
  g.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);

  /* soft drifting light patches */
  for(let i=0;i<46;i++){
    const x=rand(0,W),y=rand(0,H),r=rand(18,90);
    const a=rand(0.02,0.07);
    g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,`rgba(255,255,255,${a})`);
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }
  for(let i=0;i<30;i++){
    const x=rand(0,W),y=rand(0,H),r=rand(20,80);
    const a=rand(0.03,0.08);
    g=ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,`rgba(8,50,105,${a})`);
    g.addColorStop(1,'rgba(8,50,105,0)');
    ctx.fillStyle=g;ctx.fillRect(x-r,y-r,r*2,r*2);
  }

  /* horizontal wave streaks */
  for(let i=0;i<110;i++){
    const y=rand(0,H),len=rand(30,170),x=rand(-30,W),a=rand(0.03,0.1);
    ctx.strokeStyle=`rgba(255,255,255,${a})`;
    ctx.lineWidth=rand(0.6,1.4);
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.bezierCurveTo(x+len*0.3,y+rand(-2.5,2.5),x+len*0.7,y+rand(-2.5,2.5),x+len,y);
    ctx.stroke();
  }
  for(let i=0;i<70;i++){
    const y=rand(0,H),len=rand(25,150),x=rand(-30,W),a=rand(0.03,0.08);
    ctx.strokeStyle=`rgba(8,55,115,${a})`;
    ctx.lineWidth=rand(0.6,1.2);
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.bezierCurveTo(x+len*0.3,y+rand(-2,2),x+len*0.7,y+rand(-2,2),x+len,y);
    ctx.stroke();
  }

  /* distant faint ripples */
  for(let i=0;i<16;i++){
    const x=rand(0,W),y=rand(0,H),r=rand(22,95);
    ctx.strokeStyle=`rgba(255,255,255,${rand(0.04,0.1)})`;
    ctx.lineWidth=1;
    ctx.beginPath();ctx.ellipse(x,y,r,r*rand(0.25,0.35),0,0,Math.PI*2);ctx.stroke();
  }

  /* ---------- helpers ---------- */
  function drawPetal(len,wid){
    const grd=ctx.createLinearGradient(0,0,0,-len);
    grd.addColorStop(0,'#f6e9c4');
    grd.addColorStop(0.22,'#fffdf2');
    grd.addColorStop(0.6,'#ffffff');
    grd.addColorStop(1,'#f4f8fb');
    ctx.fillStyle=grd;
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.bezierCurveTo(wid,-len*0.28,wid*0.92,-len*0.72,0,-len);
    ctx.bezierCurveTo(-wid*0.92,-len*0.72,-wid,-len*0.28,0,0);
    ctx.fill();
    ctx.strokeStyle='rgba(150,185,210,0.35)';
    ctx.lineWidth=0.8;
    ctx.stroke();
    ctx.strokeStyle='rgba(205,225,238,0.55)';
    ctx.lineWidth=0.7;
    ctx.beginPath();ctx.moveTo(0,-len*0.1);ctx.lineTo(0,-len*0.82);ctx.stroke();
  }

  function drawFlower(x,y,s,rot){
    ctx.save();
    ctx.translate(x,y);ctx.rotate(rot);ctx.scale(s,s);
    const layers=[[10,54,11],[9,41,9],[8,28,7]];
    layers.forEach((L,li)=>{
      const n=L[0],len=L[1],wid=L[2];
      for(let i=0;i<n;i++){
        ctx.save();
        ctx.rotate((i/n)*Math.PI*2+li*0.35+rand(-0.07,0.07));
        drawPetal(len,wid);
        ctx.restore();
      }
    });
    /* center shadow */
    ctx.fillStyle='rgba(110,80,15,0.28)';
    ctx.beginPath();ctx.ellipse(0,2.5,12.5,9.5,0,0,Math.PI*2);ctx.fill();
    /* yellow center */
    const cg=ctx.createRadialGradient(-2.5,-2.5,1,0,0,12);
    cg.addColorStop(0,'#fff6ae');
    cg.addColorStop(0.45,'#ffd83f');
    cg.addColorStop(0.8,'#f5b81c');
    cg.addColorStop(1,'#e89b00');
    ctx.fillStyle=cg;
    ctx.beginPath();ctx.arc(0,0,11,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle='rgba(190,120,0,0.5)';ctx.lineWidth=0.8;ctx.stroke();
    /* stamens */
    for(let i=0;i<16;i++){
      const a=rand(0,Math.PI*2),r=rand(2.5,9.3);
      ctx.fillStyle= i%3===0 ? 'rgba(255,240,150,0.9)' : 'rgba(198,118,0,0.85)';
      ctx.beginPath();
      ctx.arc(Math.cos(a)*r,Math.sin(a)*r*0.85,rand(0.8,1.3),0,Math.PI*2);
      ctx.fill();
    }
    ctx.fillStyle='rgba(255,250,200,0.9)';
    ctx.beginPath();ctx.arc(-3,-3,2.2,0,Math.PI*2);ctx.fill();
    ctx.restore();
  }

  function drawPad(x,y,s){
    ctx.save();ctx.translate(x,y);ctx.scale(s,s);
    const g=ctx.createRadialGradient(-10,-6,5,0,0,64);
    g.addColorStop(0,'#559a4b');
    g.addColorStop(0.65,'#37753b');
    g.addColorStop(1,'#265a2e');
    ctx.fillStyle=g;
    ctx.beginPath();
    ctx.ellipse(0,0,62,24,0,-0.4,Math.PI*2-0.4);
    ctx.lineTo(0,0);ctx.closePath();ctx.fill();
    ctx.strokeStyle='rgba(18,55,24,0.65)';ctx.lineWidth=1.6;ctx.stroke();
    ctx.strokeStyle='rgba(190,225,170,0.28)';ctx.lineWidth=1;
    for(let i=0;i<9;i++){
      const a=-0.4+i*((Math.PI*2-0.8)/8);
      ctx.beginPath();ctx.moveTo(0,0);
      ctx.lineTo(Math.cos(a)*60,Math.sin(a)*60*0.385);
      ctx.stroke();
    }
    ctx.restore();
  }

  function ripplesAround(x,y,s){
    /* soft dark contact shadow ring */
    ctx.strokeStyle='rgba(10,50,100,0.25)';
    ctx.lineWidth=3;
    ctx.beginPath();ctx.ellipse(x,y+5*s,60*s,19*s,0,0,Math.PI*2);ctx.stroke();
    for(let i=1;i<=6;i++){
      const rx=60*s+i*rand(13,18)+rand(-2,2);
      const ry=rx*0.32;
      const a=0.34*(1-i/7);
      ctx.strokeStyle=`rgba(255,255,255,${a})`;
      ctx.lineWidth=1.8-i*0.18;
      ctx.beginPath();ctx.ellipse(x+rand(-2,2),y+4*s,Math.abs(rx),Math.abs(ry),0,0,Math.PI*2);ctx.stroke();
      ctx.strokeStyle=`rgba(120,190,235,${a*0.5})`;
      ctx.lineWidth=1;
      ctx.beginPath();ctx.ellipse(x,y+4*s+2,Math.abs(rx*0.96),Math.abs(ry*0.96),0,0,Math.PI*2);ctx.stroke();
    }
  }

  function reflection(x,y,s,rot){
    ctx.save();
    ctx.globalAlpha=0.2;
    if('filter' in ctx) ctx.filter='blur(2px)';
    ctx.translate(0,y*(1+0.85));
    ctx.scale(1,-0.85);
    drawFlower(x,y,s,rot);
    ctx.restore();
    /* soft glow on water beneath reflection */
    const g=ctx.createRadialGradient(x,y+18*s,2,x,y+18*s,55*s);
    g.addColorStop(0,'rgba(255,255,255,0.14)');
    g.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=g;
    ctx.beginPath();ctx.ellipse(x,y+18*s,55*s,20*s,0,0,Math.PI*2);ctx.fill();
  }

  /* ---------- the three waterlilies (back to front) ---------- */
  const lilies=[
    {x:168,y:186,s:1.00,rot:0.4},
    {x:352,y:288,s:0.80,rot:-0.7},
    {x:232,y:398,s:0.62,rot:1.9}
  ];
  lilies.sort((a,b)=>a.y-b.y);
  for(const L of lilies){
    reflection(L.x,L.y,L.s,L.rot);
    ripplesAround(L.x,L.y,L.s);
    drawPad(L.x-16*L.s,L.y+7*L.s,L.s);
    /* contact shadow */
    ctx.fillStyle='rgba(8,45,95,0.3)';
    ctx.beginPath();ctx.ellipse(L.x,L.y+4*L.s,40*L.s,13*L.s,0,0,Math.PI*2);ctx.fill();
    drawFlower(L.x,L.y,L.s,L.rot);
  }

  /* sparkles on water */
  for(let i=0;i<70;i++){
    const x=rand(0,W),y=rand(0,H),a=rand(0.1,0.5),r=rand(0.5,1.6);
    ctx.fillStyle=`rgba(255,255,255,${a})`;
    ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fill();
    if(a>0.35){
      ctx.strokeStyle=`rgba(255,255,255,${a*0.6})`;ctx.lineWidth=0.7;
      ctx.beginPath();
      ctx.moveTo(x-r*3,y);ctx.lineTo(x+r*3,y);
      ctx.moveTo(x,y-r*3);ctx.lineTo(x,y+r*3);
      ctx.stroke();
    }
  }

  /* vignette */
  g=ctx.createRadialGradient(W/2,H/2,H*0.35,W/2,H/2,H*0.75);
  g.addColorStop(0,'rgba(0,20,50,0)');
  g.addColorStop(1,'rgba(0,20,50,0.28)');
  ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
}