async function render(stage){
  stage.innerHTML='';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const w = canvas.width, h = canvas.height;

  // sky
  const grad = ctx.createLinearGradient(0,0,0,h*0.6);
  grad.addColorStop(0,'#87ceeb');
  grad.addColorStop(1,'#f9fbfc');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,w,h);

  // sun
  ctx.fillStyle = 'rgba(255,240,180,0.6)';
  ctx.beginPath();
  ctx.arc(430,100,45,0,Math.PI*2);
  ctx.fill();

  // ground
  const groundGrad = ctx.createLinearGradient(0,h*0.6,0,h);
  groundGrad.addColorStop(0,'#f5e6c8');
  groundGrad.addColorStop(1,'#e8d5a9');
  ctx.fillStyle = groundGrad;
  ctx.fillRect(0,h*0.6,w,h*0.4);

  // grass line
  ctx.fillStyle = '#e2d0a1';
  ctx.fillRect(0,h*0.6,w,4);

  // shadow
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(140, h*0.68, 70, 18, 0,0,Math.PI*2);
  ctx.fill();

  // pig
  function pig(x,y,s){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s,s);
    // body
    ctx.fillStyle = '#f8b4b4';
    ctx.beginPath();
    ctx.ellipse(0,0,55,40,0,0,Math.PI*2);
    ctx.fill();
    ctx.strokeStyle = '#d98a8a';
    ctx.lineWidth=2;
    ctx.stroke();
    // head
    ctx.beginPath();
    ctx.arc(-35,-10,28,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();
    // ears
    ctx.fillStyle = '#f8b4b4';
    ctx.beginPath();
    ctx.ellipse(-48,-32,14,18, -0.3,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(-22,-38,12,16, 0.2,0,Math.PI*2);
    ctx.fill();
    // snout
    ctx.fillStyle = '#f0a0a0';
    ctx.beginPath();
    ctx.ellipse(-55,5,14,10,0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-62,2,3,0,Math.PI*2);
    ctx.arc(-48,2,3,0,Math.PI*2);
    ctx.fill();
    // eyes
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(-42,-18,5,0,Math.PI*2);
    ctx.arc(-28,-20,5,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-42,-18,2,0,Math.PI*2);
    ctx.arc(-28,-20,2,0,Math.PI*2);
    ctx.fill();
    // tail
    ctx.strokeStyle = '#d98a8a';
    ctx.lineWidth=6;
    ctx.beginPath();
    ctx.arc(50,-5,0,0,Math.PI);
    ctx.stroke();
    ctx.restore();
  }
  pig(150, h*0.65, 1);

  // flamingo
  function flamingo(x,y,scale=1,rot=0){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rot);
    ctx.scale(scale,scale);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.07)';
    ctx.beginPath();
    ctx.ellipse(0,28,28,8,0,0,Math.PI*2);
    ctx.fill();
    // legs
    ctx.strokeStyle = '#f4a6a6';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-6,0);
    ctx.lineTo(-8,32);
    ctx.moveTo(6,0);
    ctx.lineTo(8,32);
    ctx.stroke();
    // feet
    ctx.fillStyle = '#f4a6a6';
    ctx.beginPath();
    ctx.ellipse(-8,34,8,3,0,0,Math.PI*2);
    ctx.ellipse(8,34,8,3,0,0,Math.PI*2);
    ctx.fill();
    // body
    ctx.fillStyle = '#ff7f7f';
    ctx.beginPath();
    ctx.ellipse(0,-10,18,26,0,0,Math.PI*2);
    ctx.fill();
    // neck
    ctx.strokeStyle = '#ff7f7f';
    ctx.lineWidth = 10;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(0,-36);
    ctx.quadraticCurveTo(-12,-60, -4,-88);
    ctx.stroke();
    // head
    ctx.fillStyle = '#ff7f7f';
    ctx.beginPath();
    ctx.arc(-6,-94,8,0,Math.PI*2);
    ctx.fill();
    // beak
    ctx.fillStyle = '#ff9a3c';
    ctx.beginPath();
    ctx.moveTo(-6,-94);
    ctx.lineTo(-18,-90);
    ctx.lineTo(-14,-98);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#e87a1a';
    ctx.beginPath();
    ctx.moveTo(-6,-94);
    ctx.lineTo(2,-88);
    ctx.lineTo(-2,-96);
    ctx.closePath();
    ctx.fill();
    // eye
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.arc(-10,-96,2,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // five flamingos to the right of pig
  const baseY = h*0.6;
  flamingo(260, baseY, 1.0, -0.05);
  flamingo(310, baseY+6, 0.95, 0.02);
  flamingo(360, baseY, 1.05, -0.03);
  flamingo(410, baseY+8, 0.9, 0.04);
  flamingo(460, baseY+2, 1.0, -0.02);

  // subtle water reflection
  ctx.globalAlpha = 0.04;
  ctx.fillStyle = '#000';
  ctx.fillRect(0,h*0.6,w,h*0.4);
  ctx.globalAlpha = 1;
}