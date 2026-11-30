async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const w = canvas.width, h = canvas.height;

  const sky = ctx.createLinearGradient(0,0,0,h*0.6);
  sky.addColorStop(0,'#eaf6ff');
  sky.addColorStop(1,'#cfe9f7');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,w,h);

  const groundGrad = ctx.createLinearGradient(0,h*0.65,0,h);
  groundGrad.addColorStop(0,'#e8e5d9');
  groundGrad.addColorStop(1,'#d6d1c2');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0,h*0.62,w,h- h*0.62);

  const trees = [
    {x:120,y:420,r:70},
    {x:280,y:400,r:90},
    {x:420,y:430,r:65},
    {x:340,y:460,r:55},
    {x:180,y:470,r:60}
  ];
  ctx.save();
  trees.forEach(t=>{
    ctx.fillStyle='#4a3b2a';
    ctx.beginPath();
    ctx.rect(t.x-8, t.y, 16, h - t.y);
    ctx.fill();
    const foliage = ctx.createRadialGradient(t.x,t.y - t.r*0.3,0,t.x,t.y - t.r*0.3,t.r);
    foliage.addColorStop(0,'#3e5a3a');
    foliage.addColorStop(1,'#2b3f2e');
    ctx.fillStyle = foliage;
    ctx.beginPath();
    ctx.ellipse(t.x, t.y - t.r*0.3, t.r*0.9, t.r,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#2f4a32';
    ctx.beginPath();
    ctx.ellipse(t.x+15, t.y - t.r*0.2, t.r*0.7, t.r*0.6, -0.2,0,Math.PI*2);
    ctx.fill();
  });
  ctx.restore();

  for(let i=0;i<18;i++){
    const x = 80 + Math.random()*380;
    const y = h*0.65 + Math.random()*140;
    const r = 12 + Math.random()*28;
    const g = ctx.createRadialGradient(x,y,0,x,y,r);
    g.addColorStop(0,'rgba(0,0,0,0.18)');
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.ellipse(x,y,r*0.9,r*0.6,0.3,0,Math.PI*2);
    ctx.fill();
  }

  ctx.save();
  ctx.globalAlpha = 0.95;
  ctx.translate(330, 80);
  const dinoGrad = ctx.createLinearGradient(0,0,0,420);
  dinoGrad.addColorStop(0,'#1f5a3a');
  dinoGrad.addColorStop(1,'#0e3a24');
  ctx.fillStyle = dinoGrad;
  ctx.beginPath();
  ctx.moveTo(-30,220);
  ctx.bezierCurveTo(-10,180,20,160,40,120);
  ctx.bezierCurveTo(60,70,90,30,130,10);
  ctx.bezierCurveTo(170, -20, 220, -10, 250,40);
  ctx.bezierCurveTo(270,90,260,150,230,210);
  ctx.bezierCurveTo(200,260,160,300,110,320);
  ctx.bezierCurveTo(60,340,10,320,-30,270);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle='rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  for(let i=0;i<12;i++){
    const y = 120 + i*18;
    ctx.beginPath();
    ctx.moveTo(-20,y);
    ctx.quadraticCurveTo(80,y+10,200,y-5);
    ctx.stroke();
  }
  ctx.globalAlpha = 0.15;
  for(let i=0;i<200;i++){
    ctx.fillStyle='#000';
    ctx.fillRect(Math.random()*300-50, Math.random()*300+20,1,1);
  }
  ctx.restore();

  ctx.save();
  ctx.shadowColor='rgba(0,0,0,0.25)';
  ctx.shadowBlur=20;
  ctx.shadowOffsetY=12;
  ctx.translate(160, h*0.65);
  ctx.scale(1,-1);
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.ellipse(0,0,85,55,0,0,Math.PI*2);
  ctx.fill();
  ctx.beginPath();
  ctx.ellipse(-10,0,70,45,0,0,Math.PI*2);
  ctx.fillStyle='#f7f7f7';
  ctx.fill();

  ctx.strokeStyle='#e8e8e8';
  ctx.lineWidth=2;
  for(let i=0;i<6;i++){
    ctx.beginPath();
    ctx.moveTo(-70, -i*6);
    ctx.quadraticCurveTo(-30,-i*8,0,-i*10);
    ctx.stroke();
  }

  ctx.save();
  ctx.translate(-120, -30);
  ctx.rotate(-0.6);
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.ellipse(0,0,55,38,0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle='#e6e6e6';
  ctx.lineWidth=1.5;
  ctx.beginPath();
  ctx.moveTo(0,0);
  ctx.bezierCurveTo(70,-10,120,20,180,60);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(180,60);
  ctx.bezierCurveTo(220,70,250,80,280,90);
  ctx.stroke();
  ctx.restore();

  ctx.fillStyle='#1a1a1a';
  ctx.beginPath();
  ctx.arc(240, -40, 7,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.arc(242, -42,2,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.ellipse(120,0,28,22,0,0,Math.PI*2);
  ctx.fillStyle='#f2f2f2';
  ctx.beginPath();
  ctx.ellipse(110,-5,22,16,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  ctx.save();
  ctx.globalAlpha=0.35;
  ctx.fillStyle='#000';
  ctx.beginPath();
  ctx.ellipse(170,h*0.68,110,28,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();
}