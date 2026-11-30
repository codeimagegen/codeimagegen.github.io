async function render(stage) {
  const size = 512;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  const gradSky = ctx.createLinearGradient(0,0,0,size*0.6);
  gradSky.addColorStop(0,'#7ec8ff');
  gradSky.addColorStop(1,'#bfe8ff');
  ctx.fillStyle = gradSky;
  ctx.fillRect(0,0,size,size*0.6);

  ctx.fillStyle = 'rgba(255,255,255,0.15)';
  ctx.beginPath();
  ctx.arc(420,80,40,0,Math.PI*2);
  ctx.fill();

  ctx.fillStyle = '#0a1a2f';
  ctx.globalAlpha = 0.25;
  ctx.beginPath();
  for(let i=0;i<12;i++){
    const x = 30 + i*45 + Math.sin(i)*10;
    const h = 60 + Math.random()*40;
    ctx.rect(x, size*0.6 - h, 28, h);
  }
  ctx.fill();
  ctx.globalAlpha = 1;

  ctx.fillStyle = '#0f3d1f';
  ctx.fillRect(0,size*0.6,size,size*0.4);

  ctx.strokeStyle = '#e8f5e9';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(80,size*0.7);
  ctx.bezierCurveTo(180,size*0.65,240,size*0.78,320,size*0.72);
  ctx.bezierCurveTo(380,size*0.68,440,size*0.8,500,size*0.75);
  ctx.stroke();

  for(let i=0;i<60;i++){
    const x = Math.random()*size;
    const y = size*0.6 + Math.random()*size*0.35;
    const r = 2 + Math.random()*6;
    ctx.fillStyle = '#1e6b3a';
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }

  const buildings = [
    {x:60,w:70,h:260},
    {x:150,w:55,h:310},
    {x:230,w:80,h:340},
    {x:330,w:65,h:280},
    {x:410,w:75,h:240}
  ];

  buildings.forEach(b=>{
    const x = b.x;
    const y = size*0.6 - b.h;
    const w = b.w;
    const h = b.h;

    const g = ctx.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,'#dbeeff');
    g.addColorStop(0.5,'#a8c8e8');
    g.addColorStop(1,'#5a7fa8');
    ctx.fillStyle = g;
    ctx.fillRect(x,y,w,h);

    ctx.strokeStyle = 'rgba(255,255,255,0.25)';
    ctx.lineWidth = 1;
    for(let i=1;i<6;i++){
      ctx.beginPath();
      ctx.moveTo(x+ i*w/6, y);
      ctx.lineTo(x+ i*w/6, y+h);
      ctx.stroke();
    }
    for(let j=0;j<8;j++){
      ctx.beginPath();
      ctx.moveTo(x, y+ j*h/8);
      ctx.lineTo(x+w, y+ j*h/8);
      ctx.stroke();
    }

    ctx.fillStyle = 'rgba(255,255,255,0.12)';
    ctx.fillRect(x+4,y+4,w-8, h*0.6);

    for(let f=0; f<10; f++){
      const fy = y + 20 + f*(h/10);
      const canopyY = fy - 8;
      ctx.fillStyle = '#2e8b57';
      ctx.beginPath();
      ctx.ellipse(x+ w*0.3, canopyY, 22, 10, -0.3,0,Math.PI*2);
      ctx.fill();
      ctx.fillStyle = '#3cb371';
      ctx.beginPath();
      ctx.ellipse(x+ w*0.7, canopyY+4, 18, 9, 0.4,0,Math.PI*2);
      ctx.fill();

      ctx.fillStyle = '#145a32';
      ctx.fillRect(x+ w*0.2, fy, w*0.6, 6);
    }

    ctx.strokeStyle = 'rgba(46,139,87,0.6)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(x+ w*0.3, y+ h*0.7);
    ctx.lineTo(x+ w*0.3, y+ h);
    ctx.moveTo(x+ w*0.7, y+ h*0.6);
    ctx.lineTo(x+ w*0.7, y+ h);
    ctx.stroke();
  });

  ctx.fillStyle = 'rgba(255,255,255,0.08)';
  for(let i=0;i<30;i++){
    const bx = Math.random()*size;
    const by = Math.random()*size*0.55;
    ctx.fillRect(bx,by, Math.random()*3, Math.random()*12);
  }

  ctx.globalCompositeOperation = 'lighter';
  ctx.fillStyle = 'rgba(255,255,255,0.06)';
  for(let i=0;i<5;i++){
    ctx.beginPath();
    ctx.arc(100+ i*80, 120+ Math.sin(i)*20, 30+ i*5, 0, Math.PI*2);
    ctx.fill();
  }
}