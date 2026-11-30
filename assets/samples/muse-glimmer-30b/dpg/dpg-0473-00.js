async function render(stage) {
  stage.innerHTML = '';
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // sky
  const skyGrad = ctx.createLinearGradient(0,0,0,220);
  skyGrad.addColorStop(0,'#87ceeb');
  skyGrad.addColorStop(1,'#bfefff');
  ctx.fillStyle = skyGrad;
  ctx.fillRect(0,0,512,220);

  // distant hills / greenery
  ctx.fillStyle = '#2a6f3a';
  ctx.beginPath();
  ctx.moveTo(0,200);
  ctx.bezierCurveTo(80,160,140,230,220,190);
  ctx.bezierCurveTo(300,150,380,220,512,190);
  ctx.lineTo(512,220);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = '#3a8a4a';
  ctx.beginPath();
  ctx.moveTo(0,220);
  ctx.bezierCurveTo(100,180,160,250,260,210);
  ctx.bezierCurveTo(360,170,460,240,512,210);
  ctx.lineTo(512,260);
  ctx.closePath();
  ctx.fill();

  // lake
  const lakeGrad = ctx.createLinearGradient(0,220,0,512);
  lakeGrad.addColorStop(0,'#3aa9d9');
  lakeGrad.addColorStop(0.4,'#2e8bc7');
  lakeGrad.addColorStop(1,'#1f6a9c');
  ctx.fillStyle = lakeGrad;
  ctx.fillRect(0,220,512,292);

  // water ripple lines
  ctx.strokeStyle = 'rgba(255,255,255,0.08)';
  ctx.lineWidth = 1;
  for(let y=240;y<500;y+=22){
    ctx.beginPath();
    ctx.moveTo(0,y);
    ctx.quadraticCurveTo(256, y+4, 512, y);
    ctx.stroke();
  }

  // reflection of sky
  ctx.globalAlpha = 0.25;
  const reflGrad = ctx.createLinearGradient(0,220,0,350);
  reflGrad.addColorStop(0,'#ffffff');
  reflGrad.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle = reflGrad;
  ctx.fillRect(0,220,512,130);
  ctx.globalAlpha = 1;

  // shore sand / grass edge
  const shoreGrad = ctx.createLinearGradient(0,220,0,300);
  shoreGrad.addColorStop(0,'#5a8a5a');
  shoreGrad.addColorStop(1,'#2f5a2f');
  ctx.fillStyle = shoreGrad;
  ctx.fillRect(0,260,512,60);

  // trees along edge
  ctx.fillStyle = '#1e4d1e';
  for(let i=0;i<18;i++){
    const x = i*30 + (i%3)*7;
    const h = 40+Math.random()*30;
    ctx.beginPath();
    ctx.ellipse(x, 260+h/2, 12, h*0.6, 0,0,Math.PI*2);
    ctx.fill();
  }

  // boats
  function drawBoat(cx, cy, scale=1){
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);
    // hull shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath();
    ctx.ellipse(0, 18, 70, 14, 0,0,Math.PI*2);
    ctx.fill();

    // hull
    const hullGrad = ctx.createLinearGradient(-70,-10,70,-10);
    hullGrad.addColorStop(0,'#1a1a1a');
    hullGrad.addColorStop(0.5,'#2b1d14');
    hullGrad.addColorStop(1,'#1a1a1a');
    ctx.fillStyle = hullGrad;
    ctx.beginPath();
    ctx.moveTo(-70,0);
    ctx.bezierCurveTo(-45,-28,-25,-32,0,-30);
    ctx.bezierCurveTo(25,-32,45,-28,70,0);
    ctx.lineTo(55,12);
    ctx.bezierCurveTo(20,6, -20,6, -55,12);
    ctx.closePath();
    ctx.fill();

    // deck
    ctx.fillStyle = '#3b2a1e';
    ctx.beginPath();
    ctx.moveTo(-50,0);
    ctx.lineTo(-50,8);
    ctx.lineTo(50,8);
    ctx.lineTo(50,0);
    ctx.closePath();
    ctx.fill();

    // oars tucked
    ctx.strokeStyle = '#4a3725';
    ctx.lineWidth = 4;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(-30,6);
    ctx.lineTo(-10,2);
    ctx.moveTo(10,2);
    ctx.lineTo(30,6);
    ctx.stroke();

    // oar handles
    ctx.fillStyle = '#5a4530';
    ctx.beginPath();
    ctx.arc(-30,6,3,0,Math.PI*2);
    ctx.arc(30,6,3,0,Math.PI*2);
    ctx.fill();

    ctx.restore();
  }

  drawBoat(160, 310, 1);
  drawBoat(256, 325, 1.1);
  drawBoat(360, 315, 0.95);

  // subtle vignette
  const vg = ctx.createRadialGradient(256,256,100,256,256,320);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.35)');
  ctx.fillStyle = vg;
  ctx.fillRect(0,0,512,512);
}