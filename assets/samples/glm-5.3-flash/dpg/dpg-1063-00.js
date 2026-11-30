<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  #stage, #stage * { box-sizing: border-box; }
  #stage { position: relative; width: 512px; height: 512px; overflow: hidden; }
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage) {
  const cv = document.createElement('canvas');
  cv.width = 512; cv.height = 512;
  cv.style.width = '512px'; cv.style.height = '512px';
  stage.appendChild(cv);
  const ctx = cv.getContext('2d');

  // ---------- helpers ----------
  const lg = (x0,y0,x1,y1,stops) => {
    const g = ctx.createLinearGradient(x0,y0,x1,y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const rg = (x,y,r0,x1,y1,r1,stops) => {
    const g = ctx.createRadialGradient(x,y,r0,x1,y1,r1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };

  // ---------- back wall ----------
  ctx.fillStyle = lg(0,0,512,512,[[0,'#f4f5f6'],[0.55,'#eef0f1'],[1,'#dfe2e4']]);
  ctx.fillRect(0,0,512,512);

  // wall panel lines (minimalist vertical paneling)
  ctx.strokeStyle = 'rgba(180,185,190,0.35)'; ctx.lineWidth = 1;
  for (let x=64; x<512; x+=96) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,340); ctx.stroke(); }
  // subtle top shadow band
  ctx.fillStyle = lg(0,0,0,70,[[0,'rgba(120,128,135,0.18)'],[1,'rgba(120,128,135,0)']]);
  ctx.fillRect(0,0,512,70);

  // ---------- window (right) with light ----------
  const winX=352, winY=60, winW=128, winH=230;
  ctx.fillStyle = '#fbfcfd';
  ctx.fillRect(winX,winY,winW,winH);
  // sky through window
  ctx.fillStyle = rg(winX+winW/2,winY+40,10,winX+winW/2,winY+winH/2,winW,[[0,'#ffffff'],[0.6,'#f2f7fb'],[1,'#dbe7ee']]);
  ctx.fillRect(winX,winY,winW,winH);
  // mullions
  ctx.fillStyle = '#e8eaec';
  ctx.fillRect(winX+winW/2-3,winY,6,winH);
  ctx.fillRect(winX,winY+winH/2-3,winW,6);
  ctx.strokeStyle = '#c9cdd1'; ctx.lineWidth=4; ctx.strokeRect(winX+2,winY+2,winW-4,winH-4);
  ctx.strokeStyle = '#b6babf'; ctx.lineWidth=1.5; ctx.strokeRect(winX,winY,winW,winH);

  // light shafts from window
  ctx.save();
  ctx.globalCompositeOperation = 'lighter';
  const shaft = ctx.createLinearGradient(winX,winY,120,470);
  shaft.addColorStop(0,'rgba(255,250,235,0.22)');
  shaft.addColorStop(1,'rgba(255,250,235,0)');
  ctx.fillStyle = shaft;
  ctx.beginPath();
  ctx.moveTo(winX,winY); ctx.lineTo(winX+winW,winY);
  ctx.lineTo(180,512); ctx.lineTo(40,512); ctx.closePath(); ctx.fill();
  ctx.restore();

  // ---------- floor ----------
  const floorY = 340;
  ctx.fillStyle = lg(0,floorY,0,512,[[0,'#cfd3d6'],[1,'#b9bec2']]);
  ctx.fillRect(0,floorY,512,512-floorY);
  // perspective tile grid, subtle grey pattern
  ctx.strokeStyle = 'rgba(150,156,162,0.5)'; ctx.lineWidth = 1;
  for (let i=0;i<=8;i++){
    const t=i/8;
    const xTop = (i-4)*60 + 256 - (i-4)*20;
    const xBot = (i-4)*90 + 256;
    ctx.beginPath(); ctx.moveTo(256+(xTop-256)*1.0, floorY); ctx.lineTo(xBot,512); ctx.stroke();
  }
  for (let j=1;j<=5;j++){
    const y = floorY + (512-floorY)*Math.pow(j/5,1.5);
    ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y); ctx.stroke();
  }
  // floor sheen
  ctx.fillStyle = lg(0,floorY,0,512,[[0,'rgba(255,255,255,0.12)'],[0.4,'rgba(255,255,255,0)']]);
  ctx.fillRect(0,floorY,512,512-floorY);

  // wall-floor junction shadow
  ctx.fillStyle = lg(0,floorY-8,0,floorY+6,[[0,'rgba(0,0,0,0)'],[1,'rgba(90,96,102,0.22)']]);
  ctx.fillRect(0,floorY-8,512,14);

  // ---------- freestanding tub (left-center) ----------
  const tubCX=170, tubTopY=300, tubW=230, tubH=110;
  // shadow on floor
  ctx.fillStyle = rg(tubCX,410,10,tubCX,410,150,[[0,'rgba(70,76,82,0.4)'],[1,'rgba(70,76,82,0)']]);
  ctx.save(); ctx.translate(tubCX,405); ctx.scale(1,0.35); ctx.translate(-tubCX,-405);
  ctx.beginPath(); ctx.ellipse(tubCX,405,140,40,0,0,7); ctx.fill(); ctx.restore();

  // tub body
  ctx.beginPath();
  ctx.moveTo(tubCX-tubW/2, tubTopY);
  ctx.bezierCurveTo(tubCX-tubW/2-14, tubTopY+50, tubCX-tubW/2+20, tubTopY+tubH, tubCX-tubW/2+40, tubTopY+tubH);
  ctx.lineTo(tubCX+tubW/2-40, tubTopY+tubH);
  ctx.bezierCurveTo(tubCX+tubW/2-20, tubTopY+tubH, tubCX+tubW/2+14, tubTopY+50, tubCX+tubW/2, tubTopY);
  ctx.closePath();
  ctx.fillStyle = lg(tubCX-tubW/2,0,tubCX+tubW/2,0,[[0,'#cfd4d8'],[0.15,'#f6f7f8'],[0.5,'#ffffff'],[0.85,'#eceef0'],[1,'#c8cdd2']]);
  ctx.fill();
  // rim ellipse
  ctx.beginPath(); ctx.ellipse(tubCX,tubTopY,tubW/2,16,0,0,7);
  ctx.fillStyle = lg(0,tubTopY-16,0,tubTopY+16,[[0,'#ffffff'],[1,'#d6dadd']]);
  ctx.fill();
  ctx.strokeStyle = 'rgba(160,166,172,0.7)'; ctx.lineWidth=1.5; ctx.stroke();
  // inner water
  ctx.beginPath(); ctx.ellipse(tubCX,tubTopY+1,tubW/2-16,11,0,0,7);
  ctx.fillStyle = lg(tubCX-90,0,tubCX+90,0,[[0,'#c9e4ee'],[0.4,'#eef8fb'],[0.8,'#d4ebf2'],[1,'#bcdbe6']]);
  ctx.fill();
  // rim highlight
  ctx.beginPath(); ctx.ellipse(tubCX,tubTopY,tubW/2,16,0,Math.PI*1.1,Math.PI*1.9);
  ctx.strokeStyle='rgba(255,255,255,0.9)'; ctx.lineWidth=2; ctx.stroke();

  // ---------- chrome floor-mounted tub faucet ----------
  const fx = tubCX+tubW/2-18, fy = tubTopY-30;
  // pipe shadow
  ctx.strokeStyle='rgba(120,125,130,0.35)'; ctx.lineWidth=9; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(fx+2, tubTopY+8); ctx.lineTo(fx+2, fy+2); ctx.stroke();
  // riser
  ctx.strokeStyle = lg(fx-4,0,fx+4,0,[[0,'#8b9298'],[0.35,'#f2f4f6'],[0.5,'#ffffff'],[0.65,'#c4cad0'],[1,'#7e858c']]);
  ctx.lineWidth=8;
  ctx.beginPath(); ctx.moveTo(fx, tubTopY+8); ctx.lineTo(fx, fy); ctx.stroke();
  // curved spout
  ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(fx,fy); ctx.quadraticCurveTo(fx,fy-26,fx-30,fy-26); ctx.stroke();
  // spout tip
  ctx.strokeStyle='#dfe3e6'; ctx.lineWidth=7;
  ctx.beginPath(); ctx.moveTo(fx-30,fy-26); ctx.lineTo(fx-40,fy-26); ctx.stroke();
  // handle lever
  ctx.lineWidth=4;
  ctx.beginPath(); ctx.moveTo(fx,fy-8); ctx.lineTo(fx+14,fy-16); ctx.stroke();
  ctx.lineCap='butt';
  // drip glint
  ctx.fillStyle='rgba(255,255,255,0.9)';
  ctx.beginPath(); ctx.arc(fx-1,fy-14,1.6,0,7); ctx.fill();

  // ---------- pedestal sink (right of tub, mid) ----------
  const sCX=350, sTopY=228;
  // pedestal shadow
  ctx.save(); ctx.translate(sCX,398); ctx.scale(1,0.3);
  ctx.fillStyle=rg(sCX,398,5,sCX,398,80,[[0,'rgba(70,76,82,0.4)'],[1,'rgba(70,76,82,0)']]);
  ctx.beginPath(); ctx.ellipse(sCX,398,60,60,0,0,7); ctx.fill(); ctx.restore();

  // basin body (rounded)
  ctx.beginPath();
  ctx.moveTo(sCX-62, sTopY);
  ctx.bezierCurveTo(sCX-70, sTopY+52, sCX-40, sTopY+62, sCX, sTopY+62);
  ctx.bezierCurveTo(sCX+40, sTopY+62, sCX+70, sTopY+52, sCX+62, sTopY);
  ctx.closePath();
  ctx.fillStyle = lg(sCX-70,0,sCX+70,0,[[0,'#ccd1d5'],[0.2,'#f5f6f8'],[0.5,'#ffffff'],[0.8,'#e8eaec'],[1,'#c4c9ce']]);
  ctx.fill();
  // basin top ellipse
  ctx.beginPath(); ctx.ellipse(sCX,sTopY,62,14,0,0,7);
  ctx.fillStyle = lg(0,sTopY-14,0,sTopY+14,[[0,'#ffffff'],[1,'#dadde0']]);
  ctx.fill(); ctx.strokeStyle='rgba(160,166,172,0.7)'; ctx.lineWidth=1.2; ctx.stroke();
  // basin bowl inner
  ctx.beginPath(); ctx.ellipse(sCX,sTopY+2,50,10,0,0,7);
  ctx.fillStyle = lg(0,sTopY,0,sTopY+14,[[0,'#dfe4e7'],[1,'#c3c9cd']]);
  ctx.fill();
  // drain
  ctx.fillStyle='#aeb4ba'; ctx.beginPath(); ctx.ellipse(sCX,sTopY+5,5,1.6,0,0,7); ctx.fill();
  ctx.fillStyle='#8d939a'; ctx.beginPath(); ctx.ellipse(sCX,sTopY+5,3,1,0,0,7); ctx.fill();
  // pedestal column
  ctx.beginPath();
  ctx.moveTo(sCX-16, sTopY+40);
  ctx.bezierCurveTo(sCX-22, sTopY+90, sCX-20, sTopY+130, sCX-13, sTopY+168);
  ctx.lineTo(sCX+13, sTopY+168);
  ctx.bezierCurveTo(sCX+20, sTopY+130, sCX+22, sTopY+90, sCX+16, sTopY+40);
  ctx.closePath();
  ctx.fillStyle = lg(sCX-20,0,sCX+20,0,[[0,'#c8cdd1'],[0.3,'#f3f4f6'],[0.55,'#ffffff'],[0.8,'#e2e5e7'],[1,'#c1c6cb']]);
  ctx.fill();

  // sink chrome faucet
  const sfx = sCX+30, sfy = sTopY-14;
  ctx.strokeStyle = lg(sfx-4,0,sfx+4,0,[[0,'#8b9298'],[0.35,'#f2f4f6'],[0.5,'#ffffff'],[0.65,'#c4cad0'],[1,'#7e858c']]);
  ctx.lineWidth=6; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(sfx,sTopY-2); ctx.lineTo(sfx,sfy-16); ctx.stroke();
  ctx.lineWidth=5;
  ctx.beginPath(); ctx.moveTo(sfx,sfy-16); ctx.quadraticCurveTo(sfx,sfy-30,sfx-16,sfy-30); ctx.lineTo(sfx-24,sfy-30); ctx.stroke();
  ctx.lineWidth=3;
  ctx.beginPath(); ctx.moveTo(sfx+3,sfy-10); ctx.lineTo(sfx+14,sfy-16); ctx.stroke();
  ctx.lineCap='butt';

  // ---------- minimalist decor ----------
  // framed art top-left
  ctx.strokeStyle='#9aa0a6'; ctx.lineWidth=3;
  ctx.strokeRect(60,50,86,110);
  ctx.fillStyle='#fdfdfe'; ctx.fillRect(63,53,80,104);
  ctx.strokeStyle='#c3c8cd'; ctx.lineWidth=1.5;
  ctx.beginPath(); ctx.arc(103,92,22,0,7); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(72,140); ctx.lineTo(134,140); ctx.stroke();

  // small plant on floor right
  const pX=470, pY=405;
  ctx.save(); ctx.translate(pX,pY); ctx.scale(1,0.4);
  ctx.fillStyle=rg(0,0,2,0,0,40,[[0,'rgba(70,76,82,0.35)'],[1,'rgba(70,76,82,0)']]);
  ctx.beginPath(); ctx.arc(0,0,40,0,7); ctx.fill(); ctx.restore();
  ctx.fillStyle = lg(pX-14,0,pX+14,0,[[0,'#d9d3c8'],[0.4,'#f4f1ea'],[1,'#c9c2b6']]);
  ctx.beginPath(); ctx.moveTo(pX-14,pY); ctx.quadraticCurveTo(pX-10,pY-30,pX,pY-32);
  ctx.quadraticCurveTo(pX+10,pY-30,pX+14,pY); ctx.closePath(); ctx.fill();
  ctx.strokeStyle='#6f8f6a'; ctx.lineWidth=2.5; ctx.lineCap='round';
  [[-1,-70],[0,-90],[1,-65]].forEach(([dx,dy])=>{
    ctx.beginPath(); ctx.moveTo(pX,pY-30);
    ctx.quadraticCurveTo(pX+dx*20,pY-30+dy*0.6,pX+dx*16,pY-30+dy);
    ctx.stroke();
  });
  ctx.lineCap='butt';

  // towel bar? keep minimal: small wall shelf shadow only

  // ---------- global light bloom & vignette ----------
  ctx.save();
  ctx.globalCompositeOperation='lighter';
  ctx.fillStyle = rg(416,175,20,416,175,420,[[0,'rgba(255,252,240,0.28)'],[1,'rgba(255,252,240,0)']]);
  ctx.fillRect(0,0,512,512);
  ctx.restore();
  ctx.fillStyle = rg(256,220,180,256,300,420,[[0,'rgba(0,0,0,0)'],[1,'rgba(40,45,50,0.14)']]);
  ctx.fillRect(0,0,512,512);

  // soft ambient occlusion under objects on floor
  ctx.fillStyle = lg(0,505,0,512,[[0,'rgba(60,65,70,0.25)'],[1,'rgba(60,65,70,0)']]);
  ctx.fillRect(0,494,512,18);
}
window.render = render;
render(document.getElementById('stage'));
</script>
</body>
</html>