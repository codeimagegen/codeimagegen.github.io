async function render(stage){
  stage.innerHTML = '';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // velvet background
  const grad = ctx.createRadialGradient(256,260,80,256,256,320);
  grad.addColorStop(0,'#2a1818');
  grad.addColorStop(1,'#0e0707');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  // velvet noise
  const img = ctx.getImageData(0,0,512,512);
  const d = img.data;
  for(let i=0;i<d.length;i+=4){
    const n = (Math.random()-0.5)*30;
    d[i] += n; d[i+1] += n*0.8; d[i+2] += n*0.6;
  }
  ctx.putImageData(img,0,0);

  // soft vignette
  const vg = ctx.createRadialGradient(256,256,200,256,256,350);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(0,0,0,0.65)');
  ctx.fillStyle = vg;
  ctx.fillRect(0,0,512,512);

  // spoon drawing helper
  function drawSpoon(cx, cy, rot=0){
    ctx.save();
    ctx.translate(cx,cy);
    ctx.rotate(rot);
    ctx.shadowColor = 'rgba(0,0,0,0.55)';
    ctx.shadowBlur = 20;
    ctx.shadowOffsetY = 8;

    // shadow
    ctx.beginPath();
    ctx.ellipse(0,18,90,14,0,0,Math.PI*2);
    ctx.fillStyle='rgba(0,0,0,0.35)';
    ctx.fill();
    ctx.shadowColor='transparent';

    // bowl
    const bowlGrad = ctx.createRadialGradient(-45,-8,10,-50,-10,45);
    bowlGrad.addColorStop(0,'#f5f7fa');
    bowlGrad.addColorStop(0.3,'#c9d1db');
    bowlGrad.addColorStop(1,'#7a8693');
    ctx.fillStyle = bowlGrad;
    ctx.beginPath();
    ctx.ellipse(-70,0,38,22,0.2,0,Math.PI*2);
    ctx.fill();
    ctx.lineWidth=1.2;
    ctx.strokeStyle='rgba(255,255,255,0.35)';
    ctx.stroke();

    // highlight on bowl
    ctx.beginPath();
    ctx.ellipse(-85,-6,18,9,0.2,0,Math.PI*2);
    ctx.fillStyle='rgba(255,255,255,0.25)';
    ctx.fill();

    // handle base
    ctx.beginPath();
    ctx.moveTo(-30,-6);
    ctx.bezierCurveTo(30,-14,70,-12,100,-6);
    ctx.bezierCurveTo(70,2,30,4,-30,6);
    ctx.fillStyle = ctx.createLinearGradient(-30,-18,100,12);
    ctx.fillStyle.addColorStop(0,'#e8ecf2');
    ctx.fillStyle.addColorStop(0.2,'#b8c2cc');
    ctx.fillStyle.addColorStop(0.5,'#8a929c');
    ctx.fillStyle.addColorStop(1,'#5a626c');
    ctx.fill();
    ctx.strokeStyle='rgba(255,255,255,0.15)';
    ctx.lineWidth=1;
    ctx.stroke();

    // engraved flourishes - Rogers Ambassador style
    ctx.strokeStyle='rgba(40,45,55,0.6)';
    ctx.lineWidth=1;
    ctx.beginPath();
    for(let i=0;i<4;i++){
      const x = -10 + i*28;
      ctx.moveTo(x,-10);
      ctx.quadraticCurveTo(x+14,-22,x+28,-10);
      ctx.moveTo(x,-4);
      ctx.bezierCurveTo(x+7,-14,x+21,-14,x+28,-4);
    }
    ctx.stroke();

    // floral motifs
    ctx.fillStyle='rgba(200,205,215,0.35)';
    for(let i=0;i<5;i++){
      const x = -5 + i*26;
      ctx.beginPath();
      ctx.arc(x, -2, 3,0,Math.PI*2);
      ctx.fill();
    }

    // edge highlight
    const hl = ctx.createLinearGradient(-30,-18,100,0);
    hl.addColorStop(0,'rgba(255,255,255,0.55)');
    hl.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=hl;
    ctx.beginPath();
    ctx.moveTo(-30,-10);
    ctx.lineTo(105,-10);
    ctx.lineTo(100,2);
    ctx.lineTo(-35,2);
    ctx.closePath();
    ctx.fill();

    ctx.restore();
  }

  const y = 260;
  const startX = 70;
  for(let i=0;i<6;i++){
    const x = startX + i*78;
    const jitter = Math.sin(i*0.9)*2;
    drawSpoon(x, y + jitter, (Math.random()-0.5)*0.03);
  }

  // subtle cloth fold
  ctx.globalAlpha=0.12;
  ctx.strokeStyle='#fff';
  ctx.lineWidth=2;
  ctx.beginPath();
  ctx.moveTo(40,180);
  ctx.bezierCurveTo(200,210,320,190,470,230);
  ctx.stroke();
}