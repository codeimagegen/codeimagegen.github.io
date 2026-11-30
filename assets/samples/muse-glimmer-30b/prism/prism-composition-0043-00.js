async function render(stage){
  const W=512, H=512;
  const canvas=document.createElement('canvas');
  canvas.width=W; canvas.height=H;
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');

  // sky
  const sky=ctx.createLinearGradient(0,0,0,H*0.65);
  sky.addColorStop(0,'#a9d6f5');
  sky.addColorStop(1,'#e8f4fb');
  ctx.fillStyle=sky;
  ctx.fillRect(0,0,W,H*0.65);

  // clouds
  function cloud(x,y,s){
    ctx.fillStyle='rgba(255,255,255,0.85)';
    ctx.beginPath();
    ctx.ellipse(x,y,s*1.6,s*0.9,0,0,Math.PI*2);
    ctx.ellipse(x+s*0.8,y+5,s*1.1,s*0.7,0,0,Math.PI*2);
    ctx.ellipse(x-s*0.7,y+3,s*1.0,s*0.6,0,0,Math.PI*2);
    ctx.fill();
  }
  cloud(120,90,45); cloud(300,70,55); cloud(420,110,40); cloud(80,150,35);

  // distant mountains
  ctx.fillStyle='#6b7a8f';
  ctx.beginPath();
  ctx.moveTo(0,H*0.55);
  ctx.lineTo(80,H*0.38);
  ctx.lineTo(180,H*0.45);
  ctx.lineTo(260,H*0.32);
  ctx.lineTo(340,H*0.42);
  ctx.lineTo(430,H*0.35);
  ctx.lineTo(512,H*0.48);
  ctx.lineTo(512,H*0.65);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle='#8a9aae';
  ctx.beginPath();
  ctx.moveTo(0,H*0.55);
  ctx.lineTo(60,H*0.42);
  ctx.lineTo(150,H*0.48);
  ctx.lineTo(230,H*0.35);
  ctx.lineTo(310,H*0.44);
  ctx.lineTo(400,H*0.38);
  ctx.lineTo(512,H*0.50);
  ctx.lineTo(512,H*0.65);
  ctx.closePath();
  ctx.fill();

  // lake
  const lakeGrad=ctx.createLinearGradient(0,H*0.60,0,H*0.85);
  lakeGrad.addColorStop(0,'#4a7fa3');
  lakeGrad.addColorStop(1,'#2b4a63');
  ctx.fillStyle=lakeGrad;
  ctx.fillRect(0,H*0.60,W,H*0.25);

  // lake reflection
  ctx.globalAlpha=0.25;
  ctx.drawImage(canvas,0,0,W,H*0.35,0,H*0.60,W,H*0.25);
  ctx.globalAlpha=1;

  // forest valley
  for(let i=0;i<400;i++){
    const x=Math.random()*W;
    const y=H*0.62+Math.random()*80;
    const h=10+Math.random()*35;
    ctx.fillStyle=`rgb(${30+Math.random()*20},${60+Math.random()*30},${30+Math.random()*20})`;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x-6,y-h);
    ctx.lineTo(x+6,y-h);
    ctx.closePath();
    ctx.fill();
  }

  // valley ground
  const ground=ctx.createLinearGradient(0,H*0.80,0,H);
  ground.addColorStop(0,'#3e5a3a');
  ground.addColorStop(1,'#2a3f2a');
  ctx.fillStyle=ground;
  ctx.fillRect(0,H*0.80,W,H*0.20);

  // wooden deck
  ctx.save();
  ctx.translate(W*0.55,H*0.78);
  ctx.rotate(-0.05);
  ctx.fillStyle='#5b3a21';
  ctx.fillRect(-180,-50,220,70);
  // planks
  ctx.strokeStyle='#3e2416';
  ctx.lineWidth=2;
  for(let i=-150;i<70;i+=18){
    ctx.beginPath();
    ctx.moveTo(i,-45);
    ctx.lineTo(i,25);
    ctx.stroke();
  }
  // rails
  ctx.fillStyle='#6b442e';
  ctx.fillRect(-180,-55,220,8);
  ctx.fillRect(-180,25,220,8);
  ctx.restore();

  // hot tub
  ctx.save();
  ctx.translate(W*0.68,H*0.82);
  ctx.rotate(-0.03);
  // base
  ctx.fillStyle='#3a2a1a';
  roundRect(ctx,-65,-30,130,50,12);
  ctx.fill();
  // tub shell
  ctx.fillStyle='#d8e0e8';
  roundRect(ctx,-55,-22,110,40,10);
  ctx.fill();
  ctx.strokeStyle='#a9b3bc';
  ctx.lineWidth=2;
  roundRect(ctx,-55,-22,110,40,10);
  ctx.stroke();
  // water
  ctx.fillStyle='#7fb3d5';
  roundRect(ctx,-50,-18,100,32,8);
  ctx.fill();
  // bubbles
  ctx.fillStyle='rgba(255,255,255,0.7)';
  for(let i=0;i<25;i++){
    const bx=-40+Math.random()*80;
    const by=-10+Math.random()*25;
    ctx.beginPath();
    ctx.arc(bx,by,1+Math.random()*2,0,Math.PI*2);
    ctx.fill();
  }
  ctx.restore();

  // soft vignette
  const vg=ctx.createRadialGradient(W/2,H/2,200,W/2,H/2,300);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.25)');
  ctx.fillStyle=vg;
  ctx.fillRect(0,0,W,H);

  function roundRect(c,x,y,w,h,r){
    c.beginPath();
    c.moveTo(x+r,y);
    c.arcTo(x+w,y,x+w,y+h,r);
    c.arcTo(x+w,y+h,x,y+h,r);
    c.arcTo(x,y+h,x,y,r);
    c.arcTo(x,y,x+w,y,r);
    c.closePath();
  }
}