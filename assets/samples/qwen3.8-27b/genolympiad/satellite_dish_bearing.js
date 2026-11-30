async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.background = '#000';

  // Sky (gradient, northern-hemisphere afternoon light)
  const sky = document.createElement('div');
  sky.style.cssText = `position:absolute;top:0;left:0;right:0;bottom:0;
    background: linear-gradient(to bottom, #6cb0e8 0%, #8ec6ee 35%, #cfe8f7 60%, #f0e6cf 72%, #f3e8d2 78%);`;
  stage.appendChild(sky);

  // Sun (soft glow, upper-left)
  const sun = document.createElement('div');
  sun.style.cssText = `position:absolute;top:40px;left:70px;width:90px;height:90px;border-radius:50%;
    background: radial-gradient(circle, rgba(255,250,230,0.95) 0%, rgba(255,244,200,0.5) 40%, rgba(255,244,200,0) 70%);`;
  stage.appendChild(sun);

  // A few high thin clouds
  function cloud(x, y, w, o) {
    const c = document.createElement('div');
    c.style.cssText = `position:absolute;top:${y}px;left:${x}px;width:${w}px;height:${w*0.3}px;border-radius:50%;
      background: radial-gradient(ellipse, rgba(255,255,255,${o}) 0%, rgba(255,255,255,${o*0.6}) 45%, rgba(255,255,255,0) 75%);
      filter: blur(1px);`;
    stage.appendChild(c);
  }
  cloud(260, 60, 180, 0.55);
  cloud(360, 130, 140, 0.4);
  cloud(120, 150, 120, 0.35);

  // City skyline (distant, hazy) behind the roof line
  const skyline = document.createElement('div');
  skyline.style.cssText = `position:absolute;left:0;right:0;top:0;bottom:150px;`;
  stage.appendChild(skyline);
  const skSvg = document.createElementNS('http://www.w3.org/2000/svg','svg');
  skSvg.setAttribute('viewBox','0 0 512 362');
  skSvg.style.cssText = 'width:100%;height:100%;display:block;';
  let sk = '';
  // distant buildings
  const far = [[0,120,40,242],[38,90,30,272],[66,140,46,222],[110,70,34,292],[142,150,40,212],
    [180,100,26,262],[204,130,52,232],[254,80,30,282],[282,160,40,202],[320,110,28,252],
    [346,140,46,222],[390,95,32,267],[420,135,40,227],[458,110,54,252]];
  far.forEach(([x,y,w,h])=>{ sk += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#9fb6cf"/>`; });
  // nearer mid buildings with a bit more color + windows
  const mid = [[10,200,50,162],[60,170,40,192],[150,190,54,172],[210,160,44,202],[262,185,40,177],
    [320,175,46,187],[372,200,50,162],[428,180,44,182]];
  mid.forEach(([x,y,w,h])=>{
    sk += `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#b9c6d2"/>`;
    for(let wy=y+10; wy<y+h-8; wy+=16){
      for(let wx=x+6; wx<x+w-8; wx+=14){
        const lit = (wx*7+wy*13)%11===0;
        sk += `<rect x="${wx}" y="${wy}" width="7" height="9" fill="${lit?'#ffe9a8':'#8a9aa8'}" opacity="0.85"/>`;
      }
    }
  });
  // a couple of Berlin-ish landmarks: Fernsehturm-like tower + a boxy tower
  sk += `<rect x="96" y="60" width="8" height="302" fill="#8a9aa8"/>
         <circle cx="100" cy="70" r="20" fill="#9fb0bf"/>
         <rect x="140" y="120" width="34" height="242" fill="#a9b6c2"/>
         <rect x="146" y="112" width="22" height="10" fill="#97a6b4"/>`;
  skSvg.innerHTML = sk;
  skyline.appendChild(skSvg);

  // Ground / rooftop
  const roof = document.createElement('div');
  roof.style.cssText = `position:absolute;left:0;right:0;top:362px;bottom:0;
    background: linear-gradient(to bottom, #6f7d84 0%, #5f6b72 40%, #525c63 100%);`;
  stage.appendChild(roof);

  // Roof gravel texture
  const gravel = document.createElement('canvas');
  gravel.width = 512; gravel.height = 150;
  const gctx = gravel.getContext('2d');
  for(let i=0;i<2600;i++){
    const x=Math.random()*512, y=Math.random()*150;
    const v=Math.floor(70+Math.random()*40);
    gctx.fillStyle=`rgba(${v},${v+6},${v+10},${0.25+Math.random()*0.3})`;
    gctx.fillRect(x,y,1+Math.random()*2,1+Math.random()*2);
  }
  gravel.style.cssText='position:absolute;top:362px;left:0;width:512px;height:150px;pointer-events:none;';
  stage.appendChild(gravel);

  // Roof edge / parapet shadow line
  const edge = document.createElement('div');
  edge.style.cssText=`position:absolute;top:360px;left:0;right:0;height:6px;
    background: linear-gradient(to bottom, rgba(0,0,0,0.4), rgba(0,0,0,0));`;
  stage.appendChild(edge);

  // Parapet railings at the very front bottom edge
  const rail = document.createElement('div');
  rail.style.cssText=`position:absolute;bottom:0;left:0;right:0;height:26px;
    background: linear-gradient(to bottom, #3f4a51 0%, #2f373c 100%);
    border-top:3px solid #6b7880;`;
  stage.appendChild(rail);
  // rail bars
  const bars = document.createElement('canvas');
  bars.width=512; bars.height=26;
  const bctx=bars.getContext('2d');
  for(let x=10;x<512;x+=18){
    bctx.strokeStyle='rgba(200,210,218,0.5)';
    bctx.lineWidth=2;
    bctx.beginPath();bctx.moveTo(x,4);bctx.lineTo(x,24);bctx.stroke();
  }
  bars.style.cssText='position:absolute;bottom:0;left:0;width:512px;height:26px;pointer-events:none;';
  stage.appendChild(bars);

  /* ---------------- SATELLITE DISH (aimed SOUTH / toward equator) ---------------- */
  // Aiming south in the top-down compass layout = toward the bottom of the frame.
  // So we show the dish seen from a high front angle: a concave parabolic reflector
  // whose opening faces down/forward (south), mounted on a wall mast, plus a feed
  // horn reaching across the face. A small aim arrow points straight down (south).
  const dish = document.createElement('canvas');
  dish.width=200; dish.height=230;
  const dctx = dish.getContext('2d');

  // Mast / wall bracket (from roof up)
  dctx.strokeStyle='#3c464d'; dctx.lineWidth=10;
  dctx.beginPath(); dctx.moveTo(100,230); dctx.lineTo(100,150); dctx.stroke();
  dctx.strokeStyle='#525f67'; dctx.lineWidth=4;
  dctx.beginPath(); dctx.moveTo(100,230); dctx.lineTo(100,150); dctx.stroke();
  // bracket cross
  dctx.strokeStyle='#48545b'; dctx.lineWidth=6;
  dctx.beginPath(); dctx.moveTo(78,196); dctx.lineTo(122,196); dctx.stroke();

  // Dish reflector: an oval opening tilted so its mouth faces the viewer/down (south).
  // We draw it as a 3D-ish bowl: outer rim ellipse, inner shaded surface, feed arm.
  const cx=100, cy=110;       // center of dish face
  const rx=86, ry=58;          // face ellipse (wide, shallow tilt)
  const tilt=0.62;             // vertical squish of the opening

  // Shadow of dish on roof
  dctx.save();
  dctx.globalAlpha=0.28;
  dctx.fillStyle='#1c2327';
  dctx.beginPath(); dctx.ellipse(104,210,70,16,0,0,Math.PI*2); dctx.fill();
  dctx.restore();

  // Reflective surface (back of bowl visible as we look at the front mouth)
  dctx.save();
  dctx.translate(cx,cy);
  // outer rim
  dctx.beginPath();
  dctx.ellipse(0,0,rx,ry*tilt,0,0,Math.PI*2);
  const rim = dctx.createRadialGradient(0,0,rx*0.3,0,0,rx);
  rim.addColorStop(0,'#eef3f6');
  rim.addColorStop(0.7,'#cfd9e0');
  rim.addColorStop(1,'#9fb0bb');
  dctx.fillStyle=rim; dctx.fill();
  // inner concave shading: dark center, lighter upper, darker lower to imply bowl
  dctx.save();
  dctx.beginPath();
  dctx.ellipse(0,0,rx-8,(ry*tilt)-8,0,0,Math.PI*2); dctx.clip();
  const bowl = dctx.createLinearGradient(0,-ry*tilt,0,ry*tilt);
  bowl.addColorStop(0,'#aabcc8');
  bowl.addColorStop(0.45,'#dde6ec');
  bowl.addColorStop(0.55,'#f4f8fa');
  bowl.addColorStop(0.8,'#a6b8c4');
  bowl.addColorStop(1,'#7f93a0');
  dctx.fillStyle=bowl;
  dctx.beginPath(); dctx.ellipse(0,0,rx-8,(ry*tilt)-8,0,0,Math.PI*2); dctx.fill();
  // subtle concentric ribs
  dctx.strokeStyle='rgba(120,140,155,0.25)'; dctx.lineWidth=1;
  for(let r=14;r<rx-8;r+=12){
    dctx.beginPath(); dctx.ellipse(0,0,r,(r*ry/rx)*tilt,0,0,Math.PI*2); dctx.stroke();
  }
  // radial spokes
  for(let a=0;a<Math.PI*2;a+=Math.PI/8){
    dctx.beginPath(); dctx.moveTo(0,0);
    dctx.lineTo(Math.cos(a)*(rx-10), Math.sin(a)*(ry*tilt)-Math.sin(a)*ry*0.18);
    dctx.stroke();
  }
  dctx.restore();
  // rim ring
  dctx.beginPath(); dctx.ellipse(0,0,rx,ry*tilt,0,0,Math.PI*2);
  dctx.strokeStyle='#7d8e9a'; dctx.lineWidth=3; dctx.stroke();
  dctx.beginPath(); dctx.ellipse(0,0,rx+3,ry*tilt+3,0,0,Math.PI*2);
  dctx.strokeStyle='rgba(255,255,255,0.5)'; dctx.lineWidth=1.5; dctx.stroke();
  dctx.restore();

  // Feed arm (struts) + feed horn reaching across the mouth to focus point (below center -> toward south/equator)
  dctx.save();
  dctx.translate(cx,cy);
  const fx=0, fy=ry*tilt*0.85; // focus a bit below center (toward opening/south)
  // struts
  dctx.strokeStyle='#37424a'; dctx.lineWidth=4; dctx.lineCap='round';
  [[-rx*0.7,-ry*tilt*0.5],[rx*0.7,-ry*tilt*0.5],[0,-ry*tilt*0.95]].forEach(([sx,sy])=>{
    dctx.beginPath(); dctx.moveTo(sx,sy); dctx.lineTo(fx,fy); dctx.stroke();
  });
  // feed horn (small cone facing up into bowl)
  dctx.beginPath();
  dctx.moveTo(fx-10,fy-6); dctx.lineTo(fx+10,fy-6); dctx.lineTo(fx+5,fy+12); dctx.lineTo(fx-5,fy+12); dctx.closePath();
  const fh=dctx.createLinearGradient(fx-10,0,fx+10,0);
  fh.addColorStop(0,'#2c343a'); fh.addColorStop(0.5,'#5b6870'); fh.addColorStop(1,'#2c343a');
  dctx.fillStyle=fh; dctx.fill();
  dctx.beginPath(); dctx.ellipse(fx,fy-6,10,4,0,0,Math.PI*2);
  dctx.fillStyle='#8a98a1'; dctx.fill();
  dctx.restore();

  // Mounting bolt at top of bowl
  dctx.beginPath(); dctx.arc(cx,cy-ry*tilt,5,0,Math.PI*2);
  dctx.fillStyle='#3a444b'; dctx.fill();

  dish.style.cssText='position:absolute;top:150px;left:150px;width:200px;height:230px;pointer-events:none;';
  stage.appendChild(dish);

  // Aim arrow: points straight DOWN = South (toward equator). Placed at dish base.
  const arrow = document.createElement('canvas');
  arrow.width=70; arrow.height=120;
  const actx=arrow.getContext('2d');
  actx.strokeStyle='#ff5a2c'; actx.fillStyle='#ff5a2c';
  actx.lineWidth=6; actx.lineCap='round'; actx.lineJoin='round';
  // shaft
  actx.beginPath(); actx.moveTo(35,8); actx.lineTo(35,86); actx.stroke();
  // head
  actx.beginPath();
  actx.moveTo(35,110); actx.lineTo(18,78); actx.lineTo(35,88); actx.lineTo(52,78); actx.closePath();
  actx.fill();
  arrow.style.cssText='position:absolute;top:330px;left:220px;width:70px;height:120px;pointer-events:none;
    filter: drop-shadow(0 1px 2px rgba(0,0,0,0.4));';
  stage.appendChild(arrow);

  /* ---------------- COMPASS ROSE (labelled) ---------------- */
  const compass = document.createElement('canvas');
  compass.width=210; compass.height=210;
  const cctx=compass.getContext('2d');
  const ccx=105, ccy=105, R=86;

  // face
  cctx.save();
  cctx.beginPath(); cctx.arc(ccx,ccy,R+8,0,Math.PI*2);
  const face=cctx.createRadialGradient(ccx,ccy-10,10,ccx,ccy,R+8);
  face.addColorStop(0,'rgba(250,251,252,0.96)');
  face.addColorStop(0.8,'rgba(232,238,242,0.94)');
  face.addColorStop(1,'rgba(200,212,220,0.9)');
  cctx.fillStyle=face; cctx.fill();
  cctx.lineWidth=3; cctx.strokeStyle='#5a6a74'; cctx.stroke();

  // tick marks
  for(let i=0;i<36;i++){
    const a=i*Math.PI/18;
    const major=i%3===0;
    const r1=major?R-16:R-10, r2=R-2;
    cctx.beginPath();
    cctx.moveTo(ccx+Math.cos(a)*r1, ccy+Math.sin(a)*r1);
    cctx.lineTo(ccx+Math.cos(a)*r2, ccy+Math.sin(a)*r2);
    cctx.strokeStyle=major?'#38454e':'#7f8f99'; cctx.lineWidth=major?2.5:1;
    cctx.stroke();
  }

  // 8-point star
  const dirs=['N','NE','E','SE','S','SW','W','NW'];
  function point(angleDeg, len){
    const a=angleDeg*Math.PI/180;
    return [ccx+Math.cos(a)*len, ccy+Math.sin(a)*len];
  }
  // N/S/E/W (cardinal, longer) and intercardinals (shorter)
  const cardinals=[[0,'N',R-26],[90,'E',R-26],[180,'S',R-26],[270,'W',R-26]];
  const inter=[45,135,225,315].map(d=>[d,R-34]);

  function starTip(angleDeg, len){
    const a=angleDeg*Math.PI/180;
    const perp=(angleDeg+90)*Math.PI/180;
    const tip=[ccx+Math.cos(a)*len, ccy+Math.sin(a)*len];
    const b1=[ccx+Math.cos(perp)*8, ccy+Math.sin(perp)*8];
    const b2=[ccx-Math.cos(perp)*8, ccy-Math.sin(perp)*8];
    return {tip,b1,b2};
  }

  function drawSpoke(angleDeg, len, fillTop, fillBot){
    const a=angleDeg*Math.PI/180;
    const perp=(angleDeg+90)*Math.PI/180;
    const tip=[ccx+Math.cos(a)*len, ccy+Math.sin(a)*len];
    const half=0.16; // half-angle of the needle base
    const p1=[ccx+Math.cos(a+half)*14, ccy+Math.sin(a+half)*14];
    const p2=[ccx+Math.cos(a-half)*14, ccy+Math.sin(a-half)*14];
    // two halves for 3D shading
    cctx.beginPath(); cctx.moveTo(ccx,ccy); cctx.lineTo(tip[0],tip[1]); cctx.lineTo(p1[0],p1[1]); cctx.closePath();
    cctx.fillStyle=fillTop; cctx.fill();
    cctx.beginPath(); cctx.moveTo(ccx,ccy); cctx.lineTo(tip[0],tip[1]); cctx.lineTo(p2[0],p2[1]); cctx.closePath();
    cctx.fillStyle=fillBot; cctx.fill();
  }

  // intercardinals (behind)
  inter.forEach(([deg,len])=>{
    drawSpoke(deg, len, '#8fa2ad', '#6f828d');
  });
  // cardinals
  cardinals.forEach(([deg,label,len])=>{
    if(label==='N') drawSpoke(deg,len,'#e24b3a','#a83526'); // north red
    else drawSpoke(deg,len,'#cdd6dc','#9aa7b0');
  });
  // center hub
  cctx.beginPath(); cctx.arc(ccx,ccy,7,0,Math.PI*2);
  const hub=cctx.createRadialGradient(ccx-2,ccy-2,1,ccx,ccy,7);
  hub.addColorStop(0,'#f3f7fa'); hub.addColorStop(1,'#5a6a74');
  cctx.fillStyle=hub; cctx.fill();
  cctx.strokeStyle='#3a464f'; cctx.lineWidth=1.5; cctx.stroke();

  // Labels
  cctx.font='bold 17px system-ui, -apple-system, Segoe UI, Roboto, sans-serif';
  cctx.textAlign='center'; cctx.textBaseline='middle';
  const labelR=R-14;
  const labelInfo=[
    [0,'N', ccx, ccy-labelR, '#c23a2b'],
    [45,'NE', ccx+labelR*0.70, ccy-labelR*0.70, '#344049'],
    [90,'E', ccx+labelR, ccy, '#344049'],
    [135,'SE', ccx+labelR*0.70, ccy+labelR*0.70, '#344049'],
    [180,'S', ccx, ccy+labelR, '#2f5d8c'],
    [225,'SW', ccx-labelR*0.70, ccy+labelR*0.70, '#344049'],
    [270,'W', ccx-labelR, ccy, '#344049'],
    [315,'NW', ccx-labelR*0.70, ccy-labelR*0.70, '#344049']
  ];
  labelInfo.forEach(([deg,txt,x,y,col])=>{
    cctx.lineWidth=3; cctx.strokeStyle='rgba(250,251,252,0.9)';
    cctx.strokeText(txt,x,y);
    cctx.fillStyle=col; cctx.fillText(txt,x,y);
  });
  cctx.restore();

  // position compass in top-right
  compass.style.cssText='position:absolute;top:18px;left:286px;width:210px;height:210px;pointer-events:none;
    filter: drop-shadow(0 3px 6px rgba(0,0,0,0.35));';
  stage.appendChild(compass);

  // small "Berlin rooftop" hint via subtle rooftop texture detail (no text)
  // a few rooftop fixtures: AC unit + vent for realism
  const ac = document.createElement('div');
  ac.style.cssText=`position:absolute;top:330px;left:30px;width:70px;height:46px;border-radius:4px;
    background: linear-gradient(135deg,#b8c2c9,#7f8a92);border:2px solid #5f6a72;
    box-shadow:0 4px 6px rgba(0,0,0,0.3);`;
  stage.appendChild(ac);
  // AC fan grille
  const grille=document.createElement('canvas'); grille.width=70; grille.height=46;
  const g2=grille.getContext('2d');
  g2.strokeStyle='rgba(60,70,78,0.6)'; g2.lineWidth=1.5;
  for(let y=6;y<46;y+=6){ g2.beginPath();g2.moveTo(4,y);g2.lineTo(66,y);g2.stroke(); }
  grille.style.cssText='position:absolute;top:330px;left:30px;width:70px;height:46px;pointer-events:none;';
  stage.appendChild(grille);

  // vent pipe
  const vent=document.createElement('div');
  vent.style.cssText=`position:absolute;top:300px;left:452px;width:20px;height:60px;border-radius:3px;
    background: linear-gradient(90deg,#9aa4ab,#6b757c,#9aa4ab);box-shadow:0 3px 5px rgba(0,0,0,0.3);`;
  stage.appendChild(vent);
  const ventTop=document.createElement('div');
  ventTop.style.cssText=`position:absolute;top:294px;left:448px;width:28px;height:10px;border-radius:3px;
    background: linear-gradient(90deg,#8a949b,#6b757c);`;
  stage.appendChild(ventTop);

  // A short cable from dish to the AC/roof for realism
  const cable=document.createElement('canvas'); cable.width=120; cable.height=60;
  const cctx2=cable.getContext('2d');
  cctx2.strokeStyle='#2a3138'; cctx2.lineWidth=3; cctx2.lineCap='round';
  cctx2.beginPath(); cctx2.moveTo(110,0); cctx2.quadraticCurveTo(70,40,10,55); cctx2.stroke();
  cable.style.cssText='position:absolute;top:300px;left:95px;width:120px;height:60px;pointer-events:none;';
  stage.appendChild(cable);
}