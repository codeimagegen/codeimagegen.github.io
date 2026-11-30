async function render(stage){
  stage.innerHTML='';
  const w=512,h=512;
  const canvas=document.createElement('canvas');
  canvas.width=w; canvas.height=h;
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');

  // sky
  const sky=ctx.createLinearGradient(0,0,0,h);
  sky.addColorStop(0,'#87ceeb');
  sky.addColorStop(1,'#e0f6ff');
  ctx.fillStyle=sky;
  ctx.fillRect(0,0,w,h);

  // sun glow
  const grd=ctx.createRadialGradient(420,80,0,420,80,120);
  grd.addColorStop(0,'rgba(255,240,180,0.6)');
  grd.addColorStop(1,'rgba(255,240,180,0)');
  ctx.fillStyle=grd;
  ctx.beginPath();ctx.arc(420,80,120,0,Math.PI*2);ctx.fill();

  // ground
  ctx.fillStyle='#6bb14a';
  ctx.beginPath();
  ctx.ellipse(w/2, h-60, w*0.6, 90, 0, 0, Math.PI*2);
  ctx.fill();
  ctx.fillStyle='#5a9e3f';
  ctx.beginPath();
  ctx.ellipse(w/2, h-45, w*0.55, 70, 0, 0, Math.PI*2);
  ctx.fill();

  // dog base
  const dogX=w*0.35, dogY=h-110;
  // body
  ctx.fillStyle='#f5d0a0';
  ctx.beginPath();
  ctx.ellipse(dogX, dogY+20, 70, 38, -0.2, 0, Math.PI*2);
  ctx.fill();
  // head
  ctx.beginPath();
  ctx.arc(dogX+55, dogY-10, 34, 0, Math.PI*2);
  ctx.fill();
  // ears
  ctx.fillStyle='#e8b97a';
  ctx.beginPath();ctx.ellipse(dogX+30, dogY-45, 18, 28, -0.4,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(dogX+80, dogY-45, 18, 28, 0.4,0,Math.PI*2);ctx.fill();
  // tail sparkle base
  ctx.fillStyle='#f5d0a0';
  ctx.beginPath();ctx.ellipse(dogX-70, dogY, 28, 18, 0.5,0,Math.PI*2);ctx.fill();

  // eyes
  ctx.fillStyle='#222';
  ctx.beginPath();ctx.arc(dogX+45, dogY-15, 5,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(dogX+65, dogY-15, 5,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='white';
  ctx.beginPath();ctx.arc(dogX+47, dogY-17, 2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(dogX+67, dogY-17, 2,0,Math.PI*2);ctx.fill();

  // sparkling particles around dog
  const sparks=[];
  for(let i=0;i<60;i++){
    sparks.push({
      x:dogX+(Math.random()-0.5)*120,
      y:dogY+(Math.random()-0.5)*80,
      r:Math.random()*2+1,
      a:Math.random(),
      s:Math.random()*1.5+0.5
    });
  }

  // lion jumping
  const lionX=w*0.68, lionY=h-260;
  // shadow
  ctx.fillStyle='rgba(0,0,0,0.15)';
  ctx.beginPath();ctx.ellipse(lionX+10, h-85, 60, 18,0,0,Math.PI*2);ctx.fill();

  // body
  ctx.fillStyle='#d9a066';
  ctx.save();
  ctx.translate(lionX,lionY);
  ctx.rotate(-0.3);
  ctx.beginPath();
  ctx.ellipse(0,30,55,35,0,0,Math.PI*2);
  ctx.fill();
  // head
  ctx.fillStyle='#c98a4a';
  ctx.beginPath();
  ctx.arc(55, -10, 38,0,Math.PI*2);
  ctx.fill();
  // mane
  ctx.fillStyle='#b86a2e';
  ctx.beginPath();
  ctx.arc(55, -10, 50,0,Math.PI*2);
  ctx.fill();
  ctx.globalCompositeOperation='destination-out';
  ctx.beginPath();
  ctx.arc(55, -10, 38,0,Math.PI*2);
  ctx.fill();
  ctx.globalCompositeOperation='source-over';
  // ears
  ctx.fillStyle='#b86a2e';
  ctx.beginPath();ctx.ellipse(35,-45,12,18,-0.3,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(75,-45,12,18,0.3,0,Math.PI*2);ctx.fill();
  // eyes
  ctx.fillStyle='#000';
  ctx.beginPath();ctx.arc(45,-20,4,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.arc(70,-20,4,0,Math.PI*2);ctx.fill();
  // nose
  ctx.fillStyle='#2a1a10';
  ctx.beginPath();ctx.arc(60,5,5,0,Math.PI*2);ctx.fill();
  // legs
  ctx.fillStyle='#d9a066';
  ctx.beginPath();ctx.ellipse(-10,65,18,28,0.2,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(20,70,18,28,-0.2,0,Math.PI*2);ctx.fill();
  ctx.restore();

  // animation loop for sparkle
  let t=0;
  function frame(){
    t+=0.03;
    // redraw sparkles
    ctx.save();
    ctx.globalCompositeOperation='screen';
    for(const p of sparks){
      const tw= (Math.sin(t*p.s + p.a*10)+1)/2;
      ctx.globalAlpha=0.3+tw*0.7;
      const grad=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*8);
      grad.addColorStop(0,'rgba(255,255,200,1)');
      grad.addColorStop(1,'rgba(255,255,200,0)');
      ctx.fillStyle=grad;
      ctx.beginPath();ctx.arc(p.x+Math.sin(t+p.a)*3,p.y+Math.cos(t*1.3+p.a)*3,p.r*8,0,Math.PI*2);ctx.fill();
      ctx.fillStyle='rgba(255,255,255,1)';
      ctx.beginPath();ctx.arc(p.x+Math.sin(t+p.a)*3,p.y+Math.cos(t*1.3+p.a)*3,p.r,0,Math.PI*2);ctx.fill();
    }
    ctx.restore();
    requestAnimationFrame(frame);
  }
  frame();
}