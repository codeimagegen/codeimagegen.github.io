async function render(stage){
  stage.innerHTML='';
  const canvas=document.createElement('canvas');
  canvas.width=512;
  canvas.height=512;
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  const w=512,h=512;

  const skyGrad=ctx.createLinearGradient(0,0,0,h);
  skyGrad.addColorStop(0,'#020612');
  skyGrad.addColorStop(0.6,'#071a3a');
  skyGrad.addColorStop(1,'#000000');
  ctx.fillStyle=skyGrad;
  ctx.fillRect(0,0,w,h);

  for(let i=0;i<120;i++){
    const x=Math.random()*w;
    const y=Math.random()*h*0.55;
    const s=Math.random()*1.2+0.2;
    ctx.fillStyle=`rgba(255,255,255,${Math.random()*0.7})`;
    ctx.beginPath();
    ctx.arc(x,y,s,0,Math.PI*2);
    ctx.fill();
  }

  function aurora(yBase, color1, color2, alpha){
    ctx.save();
    ctx.globalCompositeOperation='screen';
    ctx.globalAlpha=alpha;
    const grad=ctx.createLinearGradient(0,yBase-200,0,yBase+200);
    grad.addColorStop(0,color1);
    grad.addColorStop(0.5,color2);
    grad.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=grad;
    for(let i=0;i<3;i++){
      ctx.beginPath();
      ctx.moveTo(-50,yBase);
      for(let x=0;x<=w+50;x+=4){
        const nx=x*0.01 + i*2;
        const offset=Math.sin(nx*0.8)*40 + Math.cos(nx*0.3)*25 + Math.sin(nx*1.7)*15;
        const y=yBase + offset + Math.sin(x*0.005 + i)*10;
        ctx.lineTo(x,y);
      }
      ctx.lineTo(w+50,yBase+200);
      ctx.lineTo(-50,yBase+200);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }
  aurora(180,'#7CFFD4','#3A7BFF',0.35);
  aurora(260,'#B388FF','#00E5A0',0.28);
  aurora(340,'#4FC3F7','#9D4EDD',0.22);

  const snowGrad=ctx.createLinearGradient(0,h*0.55,0,h);
  snowGrad.addColorStop(0,'#e8f6ff');
  snowGrad.addColorStop(1,'#ffffff');
  ctx.fillStyle=snowGrad;
  ctx.fillRect(0,h*0.55,w,h*0.45);

  for(let i=0;i<400;i++){
    const x=Math.random()*w;
    const y=h*0.55+Math.random()*(h*0.45);
    const s=Math.random()*2;
    ctx.fillStyle='rgba(255,255,255,0.8)';
    ctx.beginPath();
    ctx.arc(x,y,s,0,Math.PI*2);
    ctx.fill();
  }

  ctx.save();
  ctx.translate(w*0.5, h*0.78);
  const iglooR=110;
  const iglooGrad=ctx.createRadialGradient(0,-30,20,0,0,iglooR);
  iglooGrad.addColorStop(0,'rgba(200,240,255,0.9)');
  iglooGrad.addColorStop(1,'rgba(120,200,255,0.15)');
  ctx.fillStyle=iglooGrad;
  ctx.beginPath();
  ctx.arc(0,0,iglooR,Math.PI,0);
  ctx.lineTo(0,iglooR);
  ctx.closePath();
  ctx.fill();

  ctx.strokeStyle='rgba(180,230,255,0.6)';
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.arc(0,0,iglooR,Math.PI,0);
  ctx.stroke();

  for(let i=0;i<12;i++){
    const a=Math.PI + (Math.PI*i)/12;
    const x=Math.cos(a)*iglooR*0.9;
    const y=Math.sin(a)*iglooR*0.9;
    ctx.strokeStyle='rgba(255,255,255,0.25)';
    ctx.beginPath();
    ctx.moveTo(0,0);
    ctx.lineTo(x,y);
    ctx.stroke();
  }

  const innerGrad=ctx.createRadialGradient(0,-20,0,0,-20,80);
  innerGrad.addColorStop(0,'rgba(255,255,240,0.35)');
  innerGrad.addColorStop(1,'rgba(255,255,240,0)');
  ctx.fillStyle=innerGrad;
  ctx.beginPath();
  ctx.ellipse(0,-10,70,50,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.translate(w*0.5+28, h*0.68);
  ctx.fillStyle='#0a0f1a';
  ctx.beginPath();
  ctx.ellipse(-8,-12,14,18,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillRect(-18,-4,36,28);
  ctx.fillRect(-22,24,44,38);
  ctx.fillRect(-22,62,44,6);
  ctx.beginPath();
  ctx.ellipse(0,-28,9,9,0,0,Math.PI*2);
  ctx.fillStyle='#1a2435';
  ctx.fill();
  ctx.fillStyle='#0a0f1a';
  ctx.beginPath();
  ctx.arc(0,-28,3,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  const glow=ctx.createRadialGradient(w*0.5,h*0.3,0,w*0.5,h*0.3,250);
  glow.addColorStop(0,'rgba(120,255,220,0.08)');
  glow.addColorStop(1,'rgba(0,0,0,0)');
  ctx.fillStyle=glow;
  ctx.fillRect(0,0,w,h);
}