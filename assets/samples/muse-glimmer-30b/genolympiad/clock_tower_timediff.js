async function render(stage){
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.style.position = 'relative';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  const W = 512, H = 512;

  // background
  const grad = ctx.createLinearGradient(0,0,0,H);
  grad.addColorStop(0,'#aee8ff');
  grad.addColorStop(1,'#eef6ff');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,W,H);

  // ground
  ctx.fillStyle = '#d6e8c5';
  ctx.fillRect(0,380,W,132);
  ctx.fillStyle = '#cfe0b8';
  ctx.fillRect(0,380,W,10);

  // sun
  ctx.fillStyle = '#fff3b0';
  ctx.beginPath();
  ctx.arc(430,110,32,0,Math.PI*2);
  ctx.fill();

  // helper draw clock
  function drawClock(cx,cy,r,hour,minute,label){
    // tower
    const tw = 100, th = 180;
    ctx.fillStyle = '#f2f2f2';
    ctx.strokeStyle = '#bbb';
    ctx.lineWidth = 4;
    ctx.fillRect(cx-tw/2, cy, tw, th);
    ctx.strokeRect(cx-tw/2, cy, tw, th);
    // windows
    ctx.fillStyle = '#c8d6e5';
    for(let i=0;i<3;i++){
      for(let j=0;j<2;j++){
        ctx.fillRect(cx - tw/2 + 18 + j*46, cy + 30 + i*48, 22, 28);
      }
    }
    // roof
    ctx.fillStyle = '#c9a66b';
    ctx.beginPath();
    ctx.moveTo(cx-tw/2-10, cy);
    ctx.lineTo(cx, cy-30);
    ctx.lineTo(cx+tw/2+10, cy);
    ctx.closePath();
    ctx.fill();

    // clock face
    ctx.fillStyle = '#fff';
    ctx.strokeStyle = '#222';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(cx, cy-30, r,0,Math.PI*2);
    ctx.fill();
    ctx.stroke();

    // numerals
    ctx.fillStyle = '#222';
    ctx.font = 'bold 20px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    for(let n=1;n<=12;n++){
      const ang = (n%12)/12*Math.PI*2 - Math.PI/2;
      const x = cx + Math.cos(ang)*(r-22);
      const y = cy-30 + Math.sin(ang)*(r-22);
      ctx.fillText(n.toString(), x, y);
    }

    // hands
    const hr = (hour%12) + minute/60;
    const hrAng = hr/12*Math.PI*2 - Math.PI/2;
    const minAng = minute/60*Math.PI*2 - Math.PI/2;
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#222';
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(cx, cy-30);
    ctx.lineTo(cx + Math.cos(hrAng)*r*0.5, cy-30 + Math.sin(hrAng)*r*0.5);
    ctx.stroke();
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(cx, cy-30);
    ctx.lineTo(cx + Math.cos(minAng)*r*0.75, cy-30 + Math.sin(minAng)*r*0.75);
    ctx.stroke();
    // center
    ctx.fillStyle = '#222';
    ctx.beginPath();
    ctx.arc(cx, cy-30, 5,0,Math.PI*2);
    ctx.fill();

    // label
    ctx.fillStyle = '#222';
    ctx.font = 'bold 28px sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, cx, cy + th + 40);
  }

  drawClock(170, 220, 60, 3, 0, 'LONDON');
  drawClock(342, 220, 60, 12, 0, 'TOKYO');

  // title
  ctx.fillStyle = '#1a3a5f';
  ctx.font = 'bold 36px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('WORLD TIME POSTER', W/2, 50);
}