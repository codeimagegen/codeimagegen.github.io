async function render(stage){
  stage.innerHTML='';
  const w=512,h=512;
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');

  // sky
  const sky=ctx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#cfe8ff');
  sky.addColorStop(0.6,'#e8f1ff');
  sky.addColorStop(1,'#f5e9d0');
  ctx.fillStyle=sky;
  ctx.fillRect(0,0,w,h);

  // sun
  const grad=ctx.createRadialGradient(w*0.8,h*0.75,0,w*0.8,h*0.75,120);
  grad.addColorStop(0,'#ffd9a0');
  grad.addColorStop(0.3,'#ffb86a');
  grad.addColorStop(1,'rgba(255,184,106,0)');
  ctx.fillStyle=grad;
  ctx.beginPath();
  ctx.arc(w*0.8,h*0.75,120,0,Math.PI*2);
  ctx.fill();

  // clouds
  ctx.globalAlpha=0.35;
  ctx.fillStyle='#ffffff';
  for(let i=0;i<6;i++){
    const cx=60+i*90+Math.sin(i)*30;
    const cy=80+Math.sin(i*1.3)*20;
    ctx.beginPath();
    ctx.ellipse(cx,cy,70,28,0,0,Math.PI*2);
    ctx.ellipse(cx+45,cy+8,55,22,0,0,Math.PI*2);
    ctx.ellipse(cx-40,cy+5,50,20,0,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;

  // horizon haze
  const haze=ctx.createLinearGradient(0,260,0,340);
  haze.addColorStop(0,'rgba(210,190,160,0)');
  haze.addColorStop(1,'rgba(210,190,160,0.45)');
  ctx.fillStyle=haze;
  ctx.fillRect(0,260,w,80);

  // ground
  const ground=ctx.createLinearGradient(0,320,0,h);
  ground.addColorStop(0,'#b89a6f');
  ground.addColorStop(1,'#7a5e3f');
  ctx.fillStyle=ground;
  ctx.fillRect(0,320,w,h-320);

  // stubble field texture
  ctx.globalAlpha=0.15;
  for(let i=0;i<200;i++){
    ctx.fillStyle='#5a432a';
    ctx.fillRect(Math.random()*w,320+Math.random()*192,1,2);
  }
  ctx.globalAlpha=1;

  // wheat stalks
  const stalks=1200;
  for(let i=0;i<stalks;i++){
    const x=Math.random()*w;
    const baseY=320+Math.random()*140;
    const len=60+Math.random()*90;
    const topY=baseY-len;
    const sway=Math.random()*18-9;
    const col=Math.random()*0.2;
    ctx.strokeStyle=`hsl(${38+Math.random()*8},60%,${45+col*15}%)`;
    ctx.lineWidth=1+Math.random()*1.5;
    ctx.beginPath();
    ctx.moveTo(x,baseY);
    ctx.quadraticCurveTo(x+sway*0.5,baseY-len*0.35,x+sway,topY-12);
    ctx.lineTo(x+sway*0.8,topY);
    ctx.stroke();

    // head
    ctx.fillStyle=`hsl(${42},55%,${35+Math.random()*10}%)`;
    ctx.beginPath();
    ctx.ellipse(x+sway*0.8,topY,6+Math.random()*4,2+Math.random()*1.5,Math.PI*0.1,0,Math.PI*2);
    ctx.fill();
  }

  // foreground stalks sharper
  ctx.lineWidth=2;
  for(let i=0;i<80;i++){
    const x=Math.random()*w;
    const baseY=420+Math.random()*70;
    const len=30+Math.random()*50;
    const topY=baseY-len;
    const sway=Math.random()*12-6;
    ctx.strokeStyle='#d2a86a';
    ctx.beginPath();
    ctx.moveTo(x,baseY);
    ctx.bezierCurveTo(x+sway,baseY-len*0.3,x+sway*0.6,baseY-len*0.7, x+sway*0.8,topY);
    ctx.stroke();
  }
}