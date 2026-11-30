async function render(stage){
  stage.innerHTML='';
  stage.style.position='relative';
  const canvas=document.createElement('canvas');
  canvas.width=512;
  canvas.height=512;
  canvas.style.width='512px';
  canvas.style.height='512px';
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');
  const W=512,H=512;

  // sky
  const skyGrad=ctx.createLinearGradient(0,0,0,H*0.55);
  skyGrad.addColorStop(0,'#cfe9ff');
  skyGrad.addColorStop(1,'#eef6ff');
  ctx.fillStyle=skyGrad;
  ctx.fillRect(0,0,W,H*0.55);

  // clouds
  ctx.globalAlpha=0.9;
  function cloud(x,y,s){
    ctx.fillStyle='#ffffff';
    ctx.beginPath();
    ctx.ellipse(x,y,s*1.6,s*0.7,0,0,Math.PI*2);
    ctx.ellipse(x+s*0.8,y+5,s*1.2,s*0.6,0,0,Math.PI*2);
    ctx.ellipse(x-s*0.7,y+3,s*1.0,s*0.5,0,0,Math.PI*2);
    ctx.fill();
  }
  cloud(120,90,35);
  cloud(320,110,45);
  cloud(420,70,28);
  cloud(80,140,30);
  ctx.globalAlpha=1;

  // distant hills
  ctx.fillStyle='#d9e8f5';
  ctx.beginPath();
  ctx.moveTo(0,H*0.48);
  ctx.quadraticCurveTo(150,H*0.42,260,H*0.46);
  ctx.quadraticCurveTo(380,H*0.5,512,H*0.44);
  ctx.lineTo(512,H*0.55);
  ctx.closePath();
  ctx.fill();

  // frozen waterway
  const waterY=H*0.55;
  const waterGrad=ctx.createLinearGradient(0,waterY,0,H);
  waterGrad.addColorStop(0,'#e6f2ff');
  waterGrad.addColorStop(1,'#cfe6f8');
  ctx.fillStyle=waterGrad;
  ctx.fillRect(0,waterY,W,H-waterY);
  // ice cracks
  ctx.strokeStyle='rgba(200,225,255,0.6)';
  ctx.lineWidth=1;
  for(let i=0;i<12;i++){
    const x=Math.random()*W;
    const y=waterY+Math.random()*(H-waterY);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+Math.random()*60-30,y+Math.random()*40);
    ctx.stroke();
  }
  // subtle reflection
  ctx.globalAlpha=0.08;
  ctx.fillStyle='#000';
  ctx.fillRect(0,waterY,W,30);
  ctx.globalAlpha=1;

  // snow ground
  ctx.fillStyle='#f7fbff';
  ctx.fillRect(0,waterY,H*0.18,W);
  ctx.fillRect(0,waterY+ H*0.18, W, H-waterY-H*0.18);

  // wooden fence
  const fenceY=waterY+ H*0.18+20;
  ctx.fillStyle='#8b6b4a';
  for(let i=-20;i<W+20;i+=28){
    ctx.fillRect(i, fenceY, 6, 70);
    ctx.fillStyle='#a07f5a';
    ctx.fillRect(i+2, fenceY+12, 2, 50);
    ctx.fillStyle='#8b6b4a';
  }
  // fence top rail
  ctx.fillStyle='#7a5e3f';
  ctx.fillRect(-10,fenceY+10,W+20,8);

  // leafless trees
  ctx.strokeStyle='#6b5a4a';
  ctx.lineWidth=3;
  function tree(x,baseY,scale){
    ctx.beginPath();
    ctx.moveTo(x,baseY);
    ctx.lineTo(x,baseY-120*scale);
    ctx.stroke();
    ctx.lineWidth=2;
    for(let i=0;i<5;i++){
      const y=baseY-20*scale*i-10;
      ctx.beginPath();
      ctx.moveTo(x,y);
      ctx.lineTo(x-35*scale, y-15*scale);
      ctx.moveTo(x,y);
      ctx.lineTo(x+40*scale, y-10*scale);
      ctx.stroke();
    }
    ctx.lineWidth=3;
  }
  tree(90,fenceY+70,0.9);
  tree(380,fenceY+65,1.0);
  tree(460,fenceY+70,0.8);
  tree(50,fenceY+75,0.7);

  // farmhouse
  const houseX=200, houseY=fenceY-120;
  // shadow
  ctx.fillStyle='rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(houseX+40,houseY+110,80,20,0,0,Math.PI*2);
  ctx.fill();

  // brick base
  ctx.fillStyle='#b05a4a';
  ctx.fillRect(houseX,houseY+40,180,100);
  // bricks
  ctx.strokeStyle='#8a4538';
  ctx.lineWidth=1;
  for(let y=houseY+45;y<houseY+135;y+=16){
    for(let x=houseX+1;x<houseX+179;x+=22){
      const offset=(Math.floor((y-houseY+40)/16)%2)*11;
      ctx.strokeRect(x+offset,y,20,14);
    }
  }
  // snow on walls
  ctx.fillStyle='#ffffff';
  ctx.fillRect(houseX+5,houseY+40,170,12);

  // roof
  ctx.fillStyle='#5a3a2a';
  ctx.beginPath();
  ctx.moveTo(houseX-20,houseY+40);
  ctx.lineTo(houseX+90,houseY-30);
  ctx.lineTo(houseX+180,houseY+40);
  ctx.lineTo(houseX+200,houseY+45);
  ctx.lineTo(houseX-10,houseY+45);
  ctx.closePath();
  ctx.fill();
  // snow on roof
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.moveTo(houseX-10,houseY+40);
  ctx.quadraticCurveTo(houseX+90,houseY-60,houseX+190,houseY+40);
  ctx.lineTo(houseX+170,houseY+45);
  ctx.quadraticCurveTo(houseX+90,houseY-20,houseX+10,houseY+45);
  ctx.closePath();
  ctx.fill();

  // chimneys
  ctx.fillStyle='#6b4a3a';
  ctx.fillRect(houseX+50,houseY-80,22,50);
  ctx.fillRect(houseX+120,houseY-70,22,45);
  ctx.fillStyle='#ffffff';
  ctx.fillRect(houseX+52,houseY-80,18,10);
  ctx.fillRect(houseX+122,houseY-70,18,10);
  ctx.fillStyle='#f0d0b0';
  ctx.fillRect(houseX+55,houseY-75,14,8);

  // door
  ctx.fillStyle='#4a3222';
  ctx.fillRect(houseX+130,houseY+65,28,75);
  ctx.fillStyle='#2a1a12';
  ctx.fillRect(houseX+132,houseY+70,24,10);
  // window
  ctx.fillStyle='#e8f2ff';
  ctx.fillRect(houseX+40,houseY+60,36,36);
  ctx.fillStyle='#ffffff';
  ctx.fillRect(houseX+42,houseY+62,32,32);
  ctx.strokeStyle='#8a4538';
  ctx.strokeRect(houseX+40,houseY+60,36,36);
  ctx.fillStyle='#b05a4a';
  ctx.fillRect(houseX+58,houseY+72,6,6);
  ctx.fillRect(houseX+58,houseY+88,6,6);
  ctx.fillRect(houseX+64,houseY+80,6,6);

  // snow drifts
  ctx.fillStyle='#ffffff';
  ctx.beginPath();
  ctx.ellipse(houseX+180,houseY+140,30,12,0,0,Math.PI*2);
  ctx.ellipse(houseX+20,houseY+135,25,10,0,0,Math.PI*2);
  ctx.ellipse(houseX+90, fenceY+70,40,8,0,0,Math.PI*2);
  ctx.fill();

  // soft vignette
  const vg=ctx.createRadialGradient(W/2,H/2,200,W/2,H/2,300);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.12)');
  ctx.fillStyle=vg;
  ctx.fillRect(0,0,W,H);
}