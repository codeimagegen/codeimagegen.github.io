async function render(stage) {
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // white wall base
  ctx.fillStyle = '#f2f2f2';
  ctx.fillRect(0,0,w,h);

  // grime texture
  ctx.globalAlpha = 0.15;
  for(let i=0;i<800;i++){
    const x = Math.random()*w;
    const y = Math.random()*h;
    const r = Math.random()*3+0.5;
    ctx.fillStyle = `rgb(${180+Math.random()*40},${180+Math.random()*40},${170+Math.random()*40})`;
    ctx.beginPath();
    ctx.arc(x,y,r,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;

  // smudges streaks
  ctx.globalAlpha = 0.12;
  for(let i=0;i<120;i++){
    ctx.strokeStyle = '#a9a9a9';
    ctx.lineWidth = Math.random()*6+2;
    ctx.beginPath();
    const x1 = Math.random()*w;
    const y1 = Math.random()*h;
    ctx.moveTo(x1,y1);
    ctx.lineTo(x1+Math.random()*80-40, y1+Math.random()*60-30);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;

  // door frame
  const doorX = w*0.28;
  const doorY = h*0.18;
  const doorW = 140;
  const doorH = 340;
  // wall shadow around door
  ctx.fillStyle = '#d8d8d8';
  ctx.fillRect(doorX-12, doorY-12, doorW+24, doorH+24);
  // door
  const grad = ctx.createLinearGradient(doorX, doorY, doorX+doorW, doorY);
  grad.addColorStop(0,'#1db954');
  grad.addColorStop(0.5,'#2ecc71');
  grad.addColorStop(1,'#0f9d58');
  ctx.fillStyle = grad;
  ctx.fillRect(doorX, doorY, doorW, doorH);
  // door panels
  ctx.strokeStyle = 'rgba(0,0,0,0.15)';
  ctx.lineWidth = 4;
  ctx.strokeRect(doorX+4, doorY+4, doorW-8, doorH-8);
  ctx.beginPath();
  ctx.moveTo(doorX+doorW*0.5, doorY+20);
  ctx.lineTo(doorX+doorW*0.5, doorY+doorH-20);
  ctx.stroke();
  // handle
  ctx.fillStyle = '#c8a46a';
  ctx.beginPath();
  ctx.arc(doorX+doorW-28, doorY+doorH*0.6, 8, 0, Math.PI*2);
  ctx.fill();

  // bicycle
  const bikeX = doorX + doorW + 30;
  const bikeY = doorY + doorH*0.45;
  // wheels
  ctx.strokeStyle = '#111';
  ctx.lineWidth = 8;
  ctx.fillStyle = '#0a0a0a';
  function wheel(cx,cy,r){
    ctx.beginPath();
    ctx.arc(cx,cy,r,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(cx,cy,r-12,0,Math.PI*2);
    ctx.stroke();
    // spokes
    ctx.strokeStyle = '#111';
    ctx.lineWidth = 2;
    for(let i=0;i<8;i++){
      const a = i*Math.PI/4;
      ctx.beginPath();
      ctx.moveTo(cx+Math.cos(a)*(r-12), cy+Math.sin(a)*(r-12));
      ctx.lineTo(cx+Math.cos(a)*(r-4), cy+Math.sin(a)*(r-4));
      ctx.stroke();
    }
  }
  wheel(bikeX+30, bikeY+90, 48);
  wheel(bikeX+140, bikeY+90, 48);
  // frame
  ctx.strokeStyle = '#0a0a0a';
  ctx.lineWidth = 10;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bikeX+30, bikeY+90);
  ctx.lineTo(bikeX+90, bikeY+20);
  ctx.lineTo(bikeX+130, bikeY+40);
  ctx.lineTo(bikeX+140, bikeY+90);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(bikeX+90, bikeY+20);
  ctx.lineTo(bikeX+70, bikeY+70);
  ctx.lineTo(bikeX+140, bikeY+90);
  ctx.stroke();
  // seat
  const seatGrad = ctx.createLinearGradient(bikeX+70, bikeY, bikeX+70, bikeY+30);
  seatGrad.addColorStop(0,'#3b2a1a');
  seatGrad.addColorStop(1,'#1a120c');
  ctx.fillStyle = seatGrad;
  ctx.fillRect(bikeX+70-18, bikeY+18, 36, 14);
  ctx.fillStyle = '#2e1e14';
  ctx.beginPath();
  ctx.ellipse(bikeX+70, bikeY+25, 22, 8, 0,0,Math.PI*2);
  ctx.fill();
  // handlebars
  ctx.strokeStyle = '#0a0a0a';
  ctx.lineWidth = 10;
  ctx.beginPath();
  ctx.moveTo(bikeX+90, bikeY+20);
  ctx.lineTo(bikeX+80, bikeY-10);
  ctx.lineTo(bikeX+110, bikeY-10);
  ctx.stroke();
  ctx.fillStyle = '#0a0a0a';
  ctx.beginPath();
  ctx.arc(bikeX+80, bikeY-10, 7,0,Math.PI*2);
  ctx.arc(bikeX+110, bikeY-10, 7,0,Math.PI*2);
  ctx.fill();

  // ground grime line
  ctx.globalAlpha = 0.25;
  ctx.fillStyle = '#888';
  ctx.fillRect(0, h*0.75, w, h*0.25);
  ctx.globalAlpha = 1;
}