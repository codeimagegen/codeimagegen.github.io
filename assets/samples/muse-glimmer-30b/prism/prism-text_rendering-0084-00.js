async function render(stage){
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const sky = ctx.createLinearGradient(0,0,0,260);
  sky.addColorStop(0,'#87CEEB');
  sky.addColorStop(1,'#EAF6FF');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);

  // sun
  ctx.beginPath();
  ctx.arc(430,90,36,0,Math.PI*2);
  ctx.fillStyle = '#FFD66A';
  ctx.fill();

  // ground
  ctx.fillStyle = '#7CB342';
  ctx.fillRect(0,320,512,192);

  // grass tufts
  ctx.fillStyle = '#689F38';
  for(let i=0;i<60;i++){
    ctx.fillRect((i*23)%512,320+Math.random()*40,2,6+Math.random()*8);
  }

  // house shadow
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(270,340,90,22,0,0,Math.PI*2);
  ctx.fill();

  // house base
  ctx.fillStyle = '#FFD54F';
  ctx.fillRect(170,220,170,130);
  // door
  ctx.fillStyle = '#8D6E63';
  ctx.fillRect(240,295,45,55);
  ctx.fillStyle = '#5D4037';
  ctx.fillRect(252,305,12,12);
  // windows
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(200,250,40,40);
  ctx.fillRect(300,250,40,40);
  ctx.fillStyle = '#42A5F5';
  ctx.fillRect(208,258,24,24);
  ctx.fillRect(308,258,24,24);
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 4;
  ctx.strokeRect(200,250,40,40);
  ctx.strokeRect(300,250,40,40);

  // roof
  ctx.fillStyle = '#A0522D';
  ctx.beginPath();
  ctx.moveTo(150,220);
  ctx.lineTo(255,150);
  ctx.lineTo(360,220);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 4;
  ctx.stroke();

  // chimney
  ctx.fillStyle = '#795548';
  ctx.fillRect(300,170,22,50);

  // woman
  ctx.save();
  ctx.translate(260,330);
  // legs
  ctx.fillStyle = '#1A237E';
  ctx.fillRect(-12,70,12,55);
  ctx.fillRect(0,70,12,55);
  // skirt
  ctx.fillStyle = '#E57373';
  ctx.beginPath();
  ctx.moveTo(-22,70);
  ctx.lineTo(22,70);
  ctx.lineTo(28,120);
  ctx.lineTo(-28,120);
  ctx.closePath();
  ctx.fill();
  // body
  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(-26,20,52,50);
  // arms holding signs
  ctx.strokeStyle = '#F48FB1';
  ctx.lineWidth = 14;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-26,35);
  ctx.lineTo(-70,45);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(26,35);
  ctx.lineTo(70,45);
  ctx.stroke();
  // head
  ctx.fillStyle = '#FFCCBC';
  ctx.beginPath();
  ctx.arc(0,0,28,0,Math.PI*2);
  ctx.fill();
  // hair
  ctx.fillStyle = '#5D4037';
  ctx.beginPath();
  ctx.arc(0,-8,30,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#4E342E';
  ctx.beginPath();
  ctx.ellipse(-8,-22,22,18, -0.3,0,Math.PI*2);
  ctx.fill();
  // smile
  ctx.strokeStyle = '#5D4037';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(0,8,12,0.2,Math.PI-0.2);
  ctx.stroke();
  ctx.fillStyle = '#5D4037';
  ctx.beginPath();
  ctx.arc(-10, -5,3,0,Math.PI*2);
  ctx.arc(10, -5,3,0,Math.PI*2);
  ctx.fill();

  // signs
  function sign(x,y,text,color){
    ctx.fillStyle = color;
    ctx.fillRect(x-48,y-32,96,64);
    ctx.strokeStyle = '#333';
    ctx.lineWidth = 4;
    ctx.strokeRect(x-48,y-32,96,64);
    ctx.fillStyle = '#FFFFFF';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text,x,y);
  }
  sign(-68,35,'BUY','#43A047');
  sign(68,35,'RENT','#1E88E5');

  ctx.restore();

  // path
  ctx.fillStyle = '#F5F5F5';
  ctx.fillRect(180,340,150,20);
}