async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0,0,512,512);

  const wobble = (t)=> Math.sin(t*12.7)*0.3;
  function sketchLine(x1,y1,x2,y2, w=1.2){
    ctx.lineWidth = w;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.beginPath();
    const steps = 12;
    for(let i=0;i<=steps;i++){
      const t=i/steps;
      const x = x1 + (x2-x1)*t + wobble(t+i)*w;
      const y = y1 + (y2-y1)*t + wobble(t*2.3+i)*w*0.6;
      if(i===0) ctx.moveTo(x,y); else ctx.lineTo(x,y);
    }
    ctx.stroke();
  }
  ctx.strokeStyle = '#111111';

  const cx=256, baseY=380, groundY=440;
  const houseW=260, houseH=180, floorH=90;

  // ground
  sketchLine(0,groundY,512,groundY,1.5);
  // lawn hatching
  ctx.globalAlpha=0.15;
  for(let i=0;i<20;i++){
    const x=30+i*25;
    sketchLine(x,groundY,x+40,groundY+28,0.5);
  }
  ctx.globalAlpha=1;

  // house base
  const left=cx-houseW/2, right=cx+houseW/2;
  const top=baseY-houseH;
  sketchLine(left,baseY,right,baseY,2);
  sketchLine(left,baseY,left,top,2);
  sketchLine(right,baseY,right,top,2);
  sketchLine(left,top,right,top,2);

  // floor division
  const midY=top+floorH;
  sketchLine(left,midY,right,midY,1.5);

  // roof
  const roofPeak=cx, roofTop=top-110;
  sketchLine(left,top,roofPeak,roofTop,2);
  sketchLine(right,top,roofPeak,roofTop,2);
  // roof ridge detail
  sketchLine(left+20,top+8,roofPeak-30,roofTop+10,0.7);
  sketchLine(right-20,top+8,roofPeak+30,roofTop+10,0.7);

  // door
  const doorW=38, doorH=70;
  const doorX=cx-doorW/2;
  const doorY=midY;
  sketchLine(doorX,doorY,doorX+doorW,doorY,1.5);
  sketchLine(doorX,doorY,doorX,doorY+doorH,1.5);
  sketchLine(doorX+doorW,doorY,doorX+doorW,doorY+doorH,1.5);
  sketchLine(doorX,doorY+doorH,doorX+doorW,doorY+doorH,1.5);
  // door knob
  ctx.fillStyle='#111';
  ctx.beginPath(); ctx.arc(doorX+doorW-8, doorY+doorH/2, 2,0,Math.PI*2); ctx.fill();

  // windows first floor
  const winW=36, winH=40;
  const winY1=midY+15;
  [-90,90].forEach(off=>{
    const x=cx+off-winW/2;
    sketchLine(x,winY1,x+winW,winY1,1.2);
    sketchLine(x,winY1,x,winY1+winH,1.2);
    sketchLine(x+winW,winY1,x+winW,winY1+winH,1.2);
    sketchLine(x,winY1+winH,x+winW,winY1+winH,1.2);
    sketchLine(x+winW/2,winY1,x+winW/2,winY1+winH,0.7);
    sketchLine(x,winY1+winH/2,x+winW,winY1+winH/2,0.7);
  });

  // windows second floor
  const winY2=top+25;
  [-110, -40, 40, 110].forEach(off=>{
    const x=cx+off-winW/2;
    sketchLine(x,winY2,x+winW,winY2,1.2);
    sketchLine(x,winY2,x,winY2+winH,1.2);
    sketchLine(x+winW,winY2,x+winW,winY2+winH,1.2);
    sketchLine(x,winY2+winH,x+winW,winY2+winH,1.2);
    sketchLine(x+winW/2,winY2,x+winW/2,winY2+winH,0.7);
  });

  // porch / steps
  sketchLine(cx-55,baseY,cx-55,baseY-18,1.2);
  sketchLine(cx+55,baseY,cx+55,baseY-18,1.2);
  sketchLine(cx-55,baseY-18,cx+55,baseY-18,1.2);
  for(let i=0;i<3;i++){
    const y=baseY-10-i*6;
    sketchLine(cx-50,y,cx+50,y,0.8);
  }

  // landscaping
  // trees left/right
  function tree(x,y){
    sketchLine(x,y,x,y-70,1.8);
    for(let i=0;i<3;i++){
      const r=18+i*4;
      ctx.beginPath();
      ctx.moveTo(x, y-70- r*0.6);
      ctx.bezierCurveTo(x-r, y-70, x-r*1.5, y-70+r, x, y-70+r*0.8);
      ctx.bezierCurveTo(x+r*1.5, y-70+r, x+r, y-70, x, y-70- r*0.6);
      ctx.stroke();
    }
    sketchLine(x-25,y-10,x-5,y-15,0.9);
    sketchLine(x+5,y-15,x+25,y-10,0.9);
  }
  tree(90,groundY);
  tree(420,groundY);

  // shrubs
  ctx.globalAlpha=0.7;
  for(let i=0;i<6;i++){
    const sx=cx-120+i*48;
    sketchLine(sx,groundY,sx+18,groundY+22,0.9);
    sketchLine(sx+8,groundY,sx+26,groundY+20,0.9);
  }
  for(let i=0;i<5;i++){
    const sx=cx+70+i*44;
    sketchLine(sx,groundY,sx+16,groundY+20,0.9);
  }
  ctx.globalAlpha=1;

  // fence
  const fenceY=groundY-30;
  for(let i=0;i<18;i++){
    const fx=50+i*28;
    sketchLine(fx,fenceY,fx,fenceY-22,0.9);
    if(i%2===0) sketchLine(fx,fenceY-12,fx+28,fenceY-12,0.7);
  }

  // title sketch style
  ctx.font='18px serif';
  ctx.fillStyle='#111';
  ctx.textAlign='center';
  ctx.fillText('Traditional Two-Story Elevation', cx, 30);
}