async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background
  const gradSky = ctx.createLinearGradient(0,0,0,512);
  gradSky.addColorStop(0,'#bfe3ff');
  gradSky.addColorStop(1,'#e8f4ff');
  ctx.fillStyle = gradSky;
  ctx.fillRect(0,0,512,512);

  // ground
  const gradGround = ctx.createLinearGradient(0,350,0,512);
  gradGround.addColorStop(0,'#d2b48c');
  gradGround.addColorStop(1,'#a0825a');
  ctx.fillStyle = gradGround;
  ctx.fillRect(0,350,512,162);

  // soft shadow
  ctx.fillStyle = 'rgba(0,0,0,0.15)';
  ctx.beginPath();
  ctx.ellipse(256,380,180,28,0,0,Math.PI*2);
  ctx.fill();

  // helper to draw striped chair
  function drawChair(x,y,rot=0){
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rot);
    // legs
    ctx.fillStyle = '#3b2f2f';
    const legW=10, legH=80;
    [[-28,-legH],[28,-legH],[-28,0],[28,0]].forEach(([dx,dy])=>{
      ctx.fillRect(dx-legW/2, dy, legW, legH);
    });
    // seat
    ctx.fillStyle = '#5a4a4a';
    ctx.fillRect(-40, -legH, 80, 14);
    // back
    ctx.fillStyle = '#fff';
    ctx.fillRect(-40, -legH-70, 80, 70);
    // stripes
    ctx.fillStyle = '#d64545';
    for(let i=-30;i<=30;i+=20){
      ctx.fillRect(i, -legH-70, 12, 70);
    }
    // cushions
    ctx.fillStyle = '#f2e8d5';
    ctx.fillRect(-36, -legH+14, 72, 10);
    ctx.restore();
  }

  drawChair(140,340, -0.06);
  drawChair(256,330, 0);
  drawChair(372,345, 0.05);

  // lion
  ctx.save();
  ctx.translate(256,300);

  // body shadow
  ctx.fillStyle = 'rgba(0,0,0,0.12)';
  ctx.beginPath();
  ctx.ellipse(0, 55, 110, 38, 0,0,Math.PI*2);
  ctx.fill();

  // body
  const bodyGrad = ctx.createRadialGradient(-40,-20,10,-20,0,120);
  bodyGrad.addColorStop(0,'#e8b87a');
  bodyGrad.addColorStop(1,'#c78a4a');
  ctx.fillStyle = bodyGrad;
  ctx.beginPath();
  ctx.ellipse(0, 30, 110, 70, 0,0,Math.PI*2);
  ctx.fill();

  // legs
  ctx.fillStyle = '#c27a44';
  ctx.fillRect(-70,40,28,50);
  ctx.fillRect(-30,40,28,50);
  ctx.fillRect(20,40,28,50);
  ctx.fillRect(60,40,28,50);

  // mane
  const maneGrad = ctx.createRadialGradient(-10,-35,10,0,-10,90);
  maneGrad.addColorStop(0,'#f5c97a');
  maneGrad.addColorStop(1,'#8b5a2b');
  ctx.fillStyle = maneGrad;
  ctx.beginPath();
  ctx.ellipse(-10,-30,85,75,0,0,Math.PI*2);
  ctx.fill();

  // head
  ctx.fillStyle = '#e0a96a';
  ctx.beginPath();
  ctx.ellipse(-110, -10, 60, 55, 0,0,Math.PI*2);
  ctx.fill();

  // ears
  ctx.fillStyle = '#b97a44';
  ctx.beginPath();
  ctx.ellipse(-145,-55,18,24, -0.3,0,Math.PI*2);
  ctx.ellipse(-85,-60,18,24, 0.3,0,Math.PI*2);
  ctx.fill();

  // inner ear
  ctx.fillStyle = '#d96a5a';
  ctx.beginPath();
  ctx.ellipse(-145,-55,8,10,0,0,Math.PI*2);
  ctx.ellipse(-85,-60,8,10,0,0,Math.PI*2);
  ctx.fill();

  // muzzle
  ctx.fillStyle = '#e0a96a';
  ctx.beginPath();
  ctx.ellipse(-135, 15, 30, 22, 0,0,Math.PI*2);
  ctx.fill();

  // nose
  ctx.fillStyle = '#2b1a14';
  ctx.beginPath();
  ctx.ellipse(-135, 22, 8, 6,0,0,Math.PI*2);
  ctx.fill();

  // eyes
  ctx.fillStyle = '#1a120c';
  ctx.beginPath();
  ctx.ellipse(-125,-10,6,9,0,0,Math.PI*2);
  ctx.ellipse(-115,-10,6,9,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(-124,-13,2,0,Math.PI*2);
  ctx.arc(-114,-13,2,0,Math.PI*2);
  ctx.fill();

  // tail
  ctx.strokeStyle = '#c27a44';
  ctx.lineWidth = 22;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(100,20);
  ctx.quadraticCurveTo(150, -20, 160, 60);
  ctx.stroke();
  ctx.fillStyle = '#e8b87a';
  ctx.beginPath();
  ctx.arc(162, 60, 18,0,Math.PI*2);
  ctx.fill();

  ctx.restore();
}