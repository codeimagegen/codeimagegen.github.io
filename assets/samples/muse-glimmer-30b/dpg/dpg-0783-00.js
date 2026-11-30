async function render(stage){
  stage.innerHTML='';
  const c=document.createElement('canvas');
  c.width=512;c.height=512;
  stage.appendChild(c);
  const ctx=c.getContext('2d');
  // sky
  const gradSky=ctx.createLinearGradient(0,0,0,200);
  gradSky.addColorStop(0,'#cfe8ff');
  gradSky.addColorStop(1,'#e9f2ff');
  ctx.fillStyle=gradSky;
  ctx.fillRect(0,0,512,200);
  // building base
  ctx.fillStyle='#6b3e26';
  ctx.fillRect(0,180,512,332);
  // brickwork
  const brickW=36,brickH=18;
  for(let y=180; y<512; y+=brickH){
    for(let x=(y/ brickH)%2? brickW/2:0; x<512; x+=brickW){
      const r=140+Math.random()*30;
      const g=70+Math.random()*20;
      const b=40+Math.random()*15;
      ctx.fillStyle=`rgb(${r},${g},${b})`;
      ctx.fillRect(x+1,y+1,brickW-2,brickH-2);
      ctx.strokeStyle='rgba(0,0,0,0.15)';
      ctx.strokeRect(x+1,y+1,brickW-2,brickH-2);
    }
  }
  // window with arch
  const wx=170, wy=210, ww=120, wh=140;
  ctx.save();
  ctx.beginPath();
  ctx.rect(wx,wy,ww,wh);
  ctx.moveTo(wx,wy+wh/2);
  ctx.arc(wx+ww/2,wy+wh/2,ww/2,Math.PI,0);
  ctx.closePath();
  ctx.clip();
  // interior glimpse
  const interiorGrad=ctx.createRadialGradient(wx+ww/2,wy+wh*0.7,10,wx+ww/2,wy+wh*0.7,80);
  interiorGrad.addColorStop(0,'#fff1c9');
  interiorGrad.addColorStop(1,'#e8cfa0');
  ctx.fillStyle=interiorGrad;
  ctx.fillRect(wx,wy,ww,wh);
  // lattice
  ctx.strokeStyle='rgba(90,60,40,0.6)';
  ctx.lineWidth=3;
  for(let i=1;i<4;i++){
    const x=wx+ww*i/4;
    ctx.beginPath();ctx.moveTo(x,wy);ctx.lineTo(x,wy+wh);ctx.stroke();
  }
  for(let i=1;i<3;i++){
    const y=wy+wh*i/3;
    ctx.beginPath();ctx.moveTo(wx,y);ctx.lineTo(wx+ww,y);ctx.stroke();
  }
  // window frame
  ctx.restore();
  ctx.strokeStyle='#4a2e1a';
  ctx.lineWidth=8;
  ctx.beginPath();
  ctx.rect(wx,wy,ww,wh);
  ctx.arc(wx+ww/2,wy+wh/2,ww/2,Math.PI,0);
  ctx.stroke();
  // clock
  const cx=360, cy=260, r=90;
  // outer rim
  ctx.fillStyle='#2b1a0f';
  ctx.beginPath();ctx.arc(cx,cy,r+12,0,Math.PI*2);ctx.fill();
  ctx.fillStyle='#c9a86b';
  ctx.beginPath();ctx.arc(cx,cy,r+8,0,Math.PI*2);ctx.fill();
  // face
  const faceGrad=ctx.createRadialGradient(cx-r*0.3,cy-r*0.3,10,cx,cy,r);
  faceGrad.addColorStop(0,'#7bbd7b');
  faceGrad.addColorStop(1,'#2e6b2e');
  ctx.fillStyle=faceGrad;
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle='#1a3a1a';
  ctx.lineWidth=4;
  ctx.beginPath();ctx.arc(cx,cy,r,0,Math.PI*2);ctx.stroke();
  // roman numerals
  const romans=['XII','I','II','III','IV','V','VI','VII','VIII','IX','X','XI'];
  ctx.fillStyle='#1a0f08';
  ctx.font='bold 22px serif';
  ctx.textAlign='center';ctx.textBaseline='middle';
  for(let i=0;i<12;i++){
    const ang=-Math.PI/2 + i*Math.PI/6;
    const x=cx+Math.cos(ang)*(r-28);
    const y=cy+Math.sin(ang)*(r-28);
    ctx.fillText(romans[i],x,y);
    // gold embellishment
    ctx.fillStyle='#e6d48a';
    ctx.beginPath();ctx.arc(x+Math.random()*4-2,y+Math.random()*4-2,2,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#1a0f08';
  }
  // hour marks
  ctx.strokeStyle='#c9a86b';
  ctx.lineWidth=2;
  for(let i=0;i<12;i++){
    const ang=-Math.PI/2 + i*Math.PI/6;
    ctx.beginPath();
    ctx.moveTo(cx+Math.cos(ang)*(r-6),cy+Math.sin(ang)*(r-6));
    ctx.lineTo(cx+Math.cos(ang)*(r-12),cy+Math.sin(ang)*(r-12));
    ctx.stroke();
  }
  // hands
  ctx.save();
  ctx.translate(cx,cy);
  ctx.rotate(Math.PI*2*10/12 - Math.PI/2);
  ctx.fillStyle='#1a0f08';
  ctx.fillRect(-2,-r*0.55,r*0.55?2:2,0);
  ctx.restore();
  ctx.save();
  ctx.translate(cx,cy);
  ctx.rotate(Math.PI*2*10/60 - Math.PI/2);
  ctx.fillStyle='#1a0f08';
  ctx.fillRect(-2,-r*0.75,4,r*0.75);
  ctx.restore();
  // center
  ctx.fillStyle='#c9a86b';
  ctx.beginPath();ctx.arc(cx,cy,6,0,Math.PI*2);ctx.fill();
}