async function render(stage){
  stage.innerHTML = '';
  stage.style.background = '#e8e8e8';
  stage.style.display = 'flex';
  stage.style.alignItems = 'center';
  stage.style.justifyContent = 'center';

  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // background
  const grad = ctx.createLinearGradient(0,0,0,512);
  grad.addColorStop(0,'#f2f2f2');
  grad.addColorStop(1,'#d9d9d9');
  ctx.fillStyle = grad;
  ctx.fillRect(0,0,512,512);

  // panel
  const panelW = 220;
  const panelH = 420;
  const panelX = (512 - panelW)/2;
  const panelY = 50;
  // shadow
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,0.35)';
  ctx.shadowBlur = 20;
  ctx.shadowOffsetY = 10;
  // panel body
  const pg = ctx.createLinearGradient(panelX,panelY,panelX,panelY+panelH);
  pg.addColorStop(0,'#c9c9c9');
  pg.addColorStop(1,'#8a8a8a');
  ctx.fillStyle = pg;
  roundRect(ctx,panelX,panelY,panelW,panelH,16);
  ctx.fill();
  ctx.restore();

  // inner bezel
  ctx.strokeStyle = '#555';
  ctx.lineWidth = 2;
  roundRect(ctx,panelX+12,panelY+12,panelW-24,panelH-24,12);
  ctx.stroke();

  // floor numbers with US skip 13
  const floors = [];
  for(let i=1;i<=16;i++){ if(i===13) continue; floors.push(i); }
  // we need 15 buttons -> first 15 of that list = 1..12,14,15,16
  const buttons = floors.slice(0,15);

  const cols = 1;
  const rows = buttons.length;
  const btnR = 22;
  const padX = panelW/2;
  const startY = panelY + panelH - 40;
  const spacing = 28;

  buttons.forEach((num, idx)=>{
    const iFromTop = rows - 1 - idx; // lowest at bottom
    const cy = startY - iFromTop*spacing;
    const cx = panelX + panelW/2;

    // button shadow
    ctx.save();
    ctx.shadowColor = 'rgba(0,0,0,0.25)';
    ctx.shadowBlur = 8;
    ctx.shadowOffsetY = 3;
    // button body
    const bg = ctx.createRadialGradient(cx-6,cy-6,4,cx,cy,btnR);
    bg.addColorStop(0,'#ffffff');
    bg.addColorStop(1,'#e6e6e6');
    ctx.fillStyle = bg;
    ctx.beginPath();
    ctx.arc(cx,cy,btnR,0,Math.PI*2);
    ctx.fill();
    ctx.restore();

    // button border
    ctx.strokeStyle = '#999';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(cx,cy,btnR,0,Math.PI*2);
    ctx.stroke();

    // inner ring
    ctx.strokeStyle = '#ddd';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx,cy,btnR-3,0,Math.PI*2);
    ctx.stroke();

    // number
    ctx.fillStyle = '#111';
    ctx.font = 'bold 16px Arial, Helvetica, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(String(num), cx, cy+1);
  });

  // caption
  ctx.fillStyle = '#222';
  ctx.font = 'bold 28px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('United States', 256, panelY+panelH+38);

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