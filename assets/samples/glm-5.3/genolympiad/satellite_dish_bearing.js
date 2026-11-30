async function render(stage) {
  stage.style.cssText += ";position:relative;width:512px;height:512px;background:#8ec9f0;overflow:hidden;font-family:sans-serif;";

  // SKY
  const sky = document.createElement('div');
  sky.style.cssText = `position:absolute;inset:0;
    background:linear-gradient(180deg,#4a90d9 0%,#8ec9f0 55%,#d8e8f5 75%,#eef4f8 100%);`;
  stage.appendChild(sky);

  // SUN
  const sun = document.createElement('div');
  sun.style.cssText = `position:absolute;left:90px;top:60px;width:46px;height:46px;border-radius:50%;
    background:radial-gradient(circle,#fff 30%,#ffe9a8 60%,#ffd75e 100%);
    box-shadow:0 0 40px 12px rgba(255,230,150,.8);`;
  stage.appendChild(sun);

  // distant city silhouette
  const city = document.createElement('div');
  city.style.cssText = `position:absolute;left:0;right:0;top:250px;height:120px;`;
  const buildings = [[0,60,34],[36,95,40],[78,70,28],[108,120,26],[136,80,44],[182,105,30],[214,65,22],[238,90,38],[278,72,20],[300,110,32],[334,84,26],[362,100,40],[404,70,30],[436,88,36],[474,60,24]];
  buildings.forEach(([x,h,w])=>{
    const b=document.createElement('div');
    b.style.cssText=`position:absolute;bottom:0;left:${x}px;width:${w}px;height:${h}px;background:#a9bccb;`;
    city.appendChild(b);
    const win=document.createElement('div');
    win.style.cssText=`position:absolute;inset:6px;background:repeating-linear-gradient(0deg,rgba(255,255,255,.25) 0 3px,transparent 3px 9px);`;
    b.appendChild(win);
  });
  stage.appendChild(city);

  // TV Tower (Fernsehturm) hint
  const tower=document.createElement('div');
  tower.style.cssText=`position:absolute;left:236px;top:262px;width:4px;height:60px;background:#9fb4c4;border-radius:2px;`;
  const ball=document.createElement('div');
  ball.style.cssText=`position:absolute;left:-4px;top:8px;width:12px;height:12px;border-radius:50%;background:#c6d4de;box-shadow:0 2px 3px rgba(0,0,0,.2);`;
  tower.appendChild(ball);
  stage.appendChild(tower);

  // ROOF deck (perspective-ish)
  const roof=document.createElement('div');
  roof.style.cssText=`position:absolute;left:0;right:0;bottom:0;height:190px;
    background:linear-gradient(180deg,#9a6b4f 0%,#8a5d43 40%,#744c36 100%);
    box-shadow:inset 0 6px 12px rgba(0,0,0,.25);`;
  stage.appendChild(roof);
  const seams=document.createElement('div');
  seams.style.cssText=`position:absolute;inset:0;background:repeating-linear-gradient(90deg,transparent 0 62px,rgba(0,0,0,.12) 62px 64px);`;
  roof.appendChild(seams);

  // Roof edge parapet
  const parapet=document.createElement('div');
  parapet.style.cssText=`position:absolute;left:0;right:0;bottom:168px;height:16px;background:#b5764f;border-radius:3px;
    box-shadow:0 3px 6px rgba(0,0,0,.3);`;
  stage.appendChild(parapet);

  // Antenna in background for realism
  const ant=document.createElement('div');
  ant.style.cssText=`position:absolute;left:410px;bottom:170px;width:4px;height:120px;background:#555;border-radius:2px;`;
  const antBar1=document.createElement('div');
  antBar1.style.cssText=`position:absolute;left:-12px;top:18px;width:28px;height:3px;background:#555;`;
  ant.appendChild(antBar1);
  const antBar2=document.createElement('div');
  antBar2.style.cssText=`position:absolute;left:-8px;top:32px;width:20px;height:3px;background:#555;`;
  ant.appendChild(antBar2);
  stage.appendChild(ant);

  // ===== SATELLITE DISH (aimed SOUTH, toward viewer/bottom of scene) =====
  const dishWrap=document.createElement('div');
  dishWrap.style.cssText=`position:absolute;left:96px;bottom:38px;width:180px;height:220px;`;
  stage.appendChild(dishWrap);

  // Mast
  const mast=document.createElement('div');
  mast.style.cssText=`position:absolute;left:82px;top:118px;width:14px;height:100px;background:linear-gradient(90deg,#777,#aaa,#777);border-radius:3px;`;
  dishWrap.appendChild(mast);

  // Mount arm: dish tilted up ~35° but facing SOUTH (down/foreground)
  const dish=document.createElement('div');
  dish.style.cssText=`position:absolute;left:34px;top:20px;width:110px;height:110px;border-radius:50%;
    background:radial-gradient(circle at 38% 32%,#f5f5f0 0%,#e3e3dc 45%,#c9c9c0 75%,#b0b0a6 100%);
    border:4px solid #9a9a90;
    box-shadow:0 6px 14px rgba(0,0,0,.35);
    transform:rotateX(58deg) rotateZ(0deg);
    transform-style:preserve-3d;`;
  dishWrap.appendChild(dish);

  // Feed horn (on arm pointing outward, i.e. toward south/up-front)
  const arm=document.createElement('div');
  arm.style.cssText=`position:absolute;left:82px;top:52px;width:6px;height:48px;background:#666;border-radius:3px;transform-origin:top center;`;
  dishWrap.appendChild(arm);
  const feed=document.createElement('div');
  feed.style.cssText=`position:absolute;left:76px;top:96px;width:18px;height:14px;background:#4d4d4d;border-radius:4px 4px 6px 6px;`;
  dishWrap.appendChild(feed);

  // LNB detail
  const lnb=document.createElement('div');
  lnb.style.cssText=`position:absolute;left:80px;top:106px;width:10px;height:8px;background:#333;border-radius:2px;`;
  dishWrap.appendChild(lnb);

  // ===== AIM ARROW (pointing SOUTH, down toward bottom) =====
  const aim=document.createElement('div');
  aim.style.cssText=`position:absolute;left:141px;bottom:-4px;width:0;height:0;
    border-left:11px solid transparent;border-right:11px solid transparent;
    border-bottom:20px solid #ff3b30;filter:drop-shadow(0 2px 3px rgba(0,0,0,.4));`;
  dishWrap.appendChild(aim);
  const aimShaft=document.createElement('div');
  aimShaft.style.cssText=`position:absolute;left:137px;bottom:14px;width:8px;height:44px;background:#ff3b30;border-radius:4px;`;
  dishWrap.appendChild(aimShaft);
  const aimLabel=document.createElement('div');
  aimLabel.style.cssText=`position:absolute;left:105px;top:196px;width:72px;text-align:center;color:#ff3b30;font-weight:bold;font-size:14px;`;
  const aimSvg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  aimSvg.setAttribute('width','72');aimSvg.setAttribute('height','14');
  aimLabel.appendChild(aimSvg);
  dishWrap.appendChild(aimLabel);

  // ===== COMPASS ROSE (top-right, labelled) =====
  const compass=document.createElement('div');
  compass.style.cssText=`position:absolute;right:20px;top:20px;width:170px;height:170px;`;
  stage.appendChild(compass);

  const cx=85,cy=85;
  const svgNS='http://www.w3.org/2000/svg';
  const csvg=document.createElementNS(svgNS,'svg');
  csvg.setAttribute('width','170');csvg.setAttribute('height','170');
  compass.appendChild(csvg);

  const mk=(t,attrs)=>{const e=document.createElementNS(svgNS,t);for(const k in attrs)e.setAttribute(k,attrs[k]);return e;};
  csvg.appendChild(mk('circle',{cx:cx,cy:cy,r:70,fill:'#fdfdfd',stroke:'#889',['stroke-width']:3,opacity:.95}));
  csvg.appendChild(mk('circle',{cx:cx,cy:cy,r:58,fill:'none',stroke:'#b8c0c8',['stroke-width']:1.5}));
  csvg.appendChild(mk('circle',{cx:cx,cy:cy,r:5,fill:'#556'}));

  const dirs=[['N',0],['NE',45],['E',90],['SE',135],['S',180],['SW',225],['W',270],['NW',315]];
  dirs.forEach(([label,deg])=>{
    const rad=(deg-90)*Math.PI/180;
    const x1=cx+Math.cos(rad)*8, y1=cy+Math.sin(rad)*8;
    const x2=cx+Math.cos(rad)*(deg%90===0?58:50), y2=cy+Math.sin(rad)*(deg%90===0?58:50);
    const line=mk('line',{x1:x1,y1:y1,x2:x2,y2:y2,stroke:'#556',['stroke-width']:deg%90===0?3:1.5});
    csvg.appendChild(line);
    const tx=cx+Math.cos(rad)*75-9, ty=cy+Math.sin(rad)*75+6;
    const txt=mk('text',{x:tx,y:ty,'font-size':deg%90===0?15:12,'font-weight':deg%90===0?'bold':'normal',fill:'#345'});
    txt.textContent=label;
    txt.setAttribute('style','font-family:Arial,sans-serif');
    csvg.appendChild(txt);
  });

  // N arrow (red north tip) and S direction marker
  const nTip=mk('polygon',{points:`${cx},${cy-62} ${cx-6},${cy-40} ${cx+6},${cy-40}`,fill:'#d33'});
  csvg.appendChild(nTip);
  const sArrow=mk('polygon',{points:`${cx},${cy+62} ${cx-7},${cy+38} ${cx+7},${cy+38}`,fill:'#ff3b30',opacity:.95});
  csvg.appendChild(sArrow);

  // small red arrow on compass pointing S to link with dish aim
  const sl=mk('line',{x1:cx,y1:cy,x2:cx,y2:cy+38,stroke:'#ff3b30',['stroke-width']:4});
  csvg.appendChild(sl);

  // subtle cloud
  const cloud=document.createElement('div');
  cloud.style.cssText=`position:absolute;left:300px;top:95px;width:110px;height:30px;border-radius:20px;background:rgba(255,255,255,.85);box-shadow:22px 10px 0 4px rgba(255,255,255,.7),-24px 12px 0 2px rgba(255,255,255,.6);`;
  stage.appendChild(cloud);
  const cloud2=document.createElement('div');
  cloud2.style.cssText=`position:absolute;left:60px;top:150px;width:80px;height:22px;border-radius:14px;background:rgba(255,255,255,.7);`;
  stage.appendChild(cloud2);
}