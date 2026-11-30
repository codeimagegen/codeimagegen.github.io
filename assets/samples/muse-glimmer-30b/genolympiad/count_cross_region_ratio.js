async function render(stage){
  const w=512,h=512;
  const canvas=document.createElement('canvas');
  canvas.width=w;canvas.height=h;
  stage.appendChild(canvas);
  const ctx=canvas.getContext('2d');

  // base
  ctx.fillStyle='#ffffff';
  ctx.fillRect(0,0,w,h);

  // worktop pale grey
  const benchY=340;
  const grad=ctx.createLinearGradient(0,benchY,0,h);
  grad.addColorStop(0,'#e2e2e2');
  grad.addColorStop(1,'#c8c8c8');
  ctx.fillStyle=grad;
  ctx.fillRect(0,benchY,w,h);

  // magnetic board
  const board={x:80,y:60,w:352,h:170};
  ctx.fillStyle='#ffffff';
  ctx.fillRect(board.x,board.y,board.w,board.h);
  ctx.strokeStyle='#e6e6e6';
  ctx.lineWidth=2;
  ctx.strokeRect(board.x+1,board.y+1,board.w-2,board.h-2);

  // tray
  const tray={x:80,y:benchY+30,w:352,h:120};
  ctx.fillStyle='#9a9a9a';
  ctx.fillRect(tray.x-4,tray.y-4,tray.w+8,tray.h+8);
  ctx.fillStyle='#c2c2c2';
  ctx.fillRect(tray.x,tray.y,tray.w,tray.h);
  ctx.strokeStyle='#888888';
  ctx.lineWidth=2;
  ctx.strokeRect(tray.x,tray.y,tray.w,tray.h);

  // helper for non overlapping points
  function randomPoints(count, rect, size, minGap){
    const pts=[];
    const minDist=size+minGap;
    const tries=20000;
    let attempts=0;
    while(pts.length<count && attempts<tries){
      attempts++;
      const x=rect.x+size/2+Math.random()*(rect.w-size);
      const y=rect.y+size/2+Math.random()*(rect.h-size);
      let ok=true;
      for(const p of pts){
        const dx=x-p.x, dy=y-p.y;
        if(Math.hypot(dx,dy)<minDist){ok=false;break;}
      }
      if(ok) pts.push({x,y});
    }
    return pts;
  }

  const redCount=12;
  const discR=11;
  const discRect={x:tray.x+discR+6,y:tray.y+discR+6,w:tray.w-2*(discR+6),h:tray.h-2*(discR+6)};
  const discs=randomPoints(redCount,discRect,discR*2,8);

  ctx.fillStyle='#d32f2f';
  for(const p of discs){
    ctx.beginPath();
    ctx.arc(p.x,p.y,discR,0,Math.PI*2);
    ctx.fill();
  }

  const greenCount=redCount*4;
  const magSize=14;
  const magRect={x:board.x+magSize+8,y:board.y+magSize+8,w:board.w-2*(magSize+8),h:board.h-2*(magSize+8)};
  const magnets=randomPoints(greenCount,magRect,magSize,10);

  ctx.fillStyle='#388e3c';
  for(const p of magnets){
    ctx.fillRect(p.x-magSize/2,p.y-magSize/2,magSize,magSize);
  }

  // subtle film grain for photorealism
  const img=ctx.getImageData(0,0,w,h);
  const d=img.data;
  for(let i=0;i<d.length;i+=4){
    const n=(Math.random()*20-10)|0;
    d[i]=Math.min(255,Math.max(0,d[i]+n));
    d[i+1]=Math.min(255,Math.max(0,d[i+1]+n));
    d[i+2]=Math.min(255,Math.max(0,d[i+2]+n));
  }
  ctx.putImageData(img,0,0);
}