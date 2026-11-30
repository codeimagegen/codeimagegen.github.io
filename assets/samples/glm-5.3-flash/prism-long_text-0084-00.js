<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<style>
  #stage { width:512px; height:512px; position:relative; font-family:'Arial Narrow','Helvetica Neue',Arial,sans-serif; }
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage){
  stage.innerHTML='';
  stage.style.width='512px'; stage.style.height='512px'; stage.style.position='relative'; stage.style.overflow='hidden';
  // paper background
  const paper=document.createElement('canvas'); paper.width=512; paper.height=512;
  const p=paper.getContext('2d');
  const g=p.createLinearGradient(0,0,512,512);
  g.addColorStop(0,'#efe9d8'); g.addColorStop(.5,'#f3eedd'); g.addColorStop(1,'#e8e0ca');
  p.fillStyle=g; p.fillRect(0,0,512,512);
  // aging blotches
  for(let i=0;i<60;i++){ p.fillStyle='rgba(160,140,90,'+(Math.random()*0.05)+')';
    p.beginPath(); p.ellipse(Math.random()*512,Math.random()*512,Math.random()*60+5,Math.random()*40+5,Math.random()*3,0,7); p.fill(); }
  // grid
  p.strokeStyle='rgba(120,130,150,0.28)'; p.lineWidth=1;
  for(let x=16;x<512;x+=16){p.beginPath();p.moveTo(x,0);p.lineTo(x,512);p.stroke();}
  for(let y=16;y<512;y+=16){p.beginPath();p.moveTo(0,y);p.lineTo(512,y);p.stroke();}
  p.strokeStyle='rgba(120,130,150,0.5)';
  for(let x=16;x<512;x+=80){p.beginPath();p.moveTo(x,0);p.lineTo(x,512);p.stroke();}
  for(let y=16;y<512;y+=80){p.beginPath();p.moveTo(0,y);p.lineTo(512,y);p.stroke();}
  // worn edge
  p.strokeStyle='rgba(90,70,40,0.25)'; p.lineWidth=6; p.strokeRect(3,3,506,506);
  const bg=document.createElement('canvas'); bg.width=512; bg.height=512;
  bg.getContext('2d').drawImage(paper,0,0);
  bg.style.position='absolute'; bg.style.left='0'; bg.style.top='0';
  stage.appendChild(bg);

  const NS='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(NS,'svg');
  svg.setAttribute('width',512); svg.setAttribute('height',512);
  svg.setAttribute('viewBox','0 0 512 512');
  svg.style.position='absolute'; svg.style.left='0'; svg.style.top='0';
  stage.appendChild(svg);
  const E=(n,a,parent)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);(parent||svg).appendChild(e);return e;};
  const T=(x,y,s,size,anchor,weight,parent,extra)=>{
    const t=E('text',{x,y,'font-size':size||10,'text-anchor':anchor||'start','font-weight':weight||'normal',fill:'#1b1b1b','font-family':"'Arial Narrow','Helvetica Neue',Arial,sans-serif",...(extra||{})},parent);
    t.textContent=s; return t;
  };
  const ink='#1a1a1a';
  const grp=E('g',{stroke:ink,fill:'none','stroke-width':1.1,'stroke-linejoin':'round','stroke-linecap':'round'});

  // ---- TITLE ----
  T(256,26,'Ford Flathead V8 - 1949 Model - Assembly Guide',16,'middle','bold');
  E('line',{x1:70,y1:32,x2:442,y2:32,stroke:ink,'stroke-width':1.6},grp);
  E('line',{x1:70,y1:35,x2:442,y2:35,stroke:ink,'stroke-width':0.6},grp);

  // ---- EXPLODED V8 DIAGRAM (left, roughly x 20..300) ----
  const d=E('g',{},grp);
  // cylinder head (top, exploded upward) - two heads side by side
  function head(cx,cy){
    E('rect',{x:cx-58,y:cy-16,width:116,height:32,rx:2,fill:'rgba(255,255,255,0.6)'},d);
    E('line',{x1:cx-58,y1:cy-6,x2:cx+58,y2:cy-6},d);
    E('line',{x1:cx-58,y1:cy+6,x2:cx+58,y2:cy+6},d);
    for(let i=-5;i<=5;i++) E('line',{x1:cx+i*11,y1:cy-16,x2:cx+i*11,y2:cy-10},d);
    for(let i=0;i<6;i++){E('circle',{cx:cx-44+i*18,cy:cy,r:2.4},d);}
  }
  head(110,78);
  head(212,64);
  // gaskets (dashed, between head and block)
  E('rect',{x:52,y:108,width:116,height:10,fill:'none','stroke-dasharray':'3,2'},d);
  E('rect',{x:154,y:96,width:116,height:10,fill:'none','stroke-dasharray':'3,2'},d);
  // engine block (center) with 4 cylinders visible bank
  E('path',{d:'M 46 176 L 46 258 L 274 258 L 274 176 L 254 176 L 254 196 L 66 196 L 66 176 Z',fill:'rgba(255,255,255,0.7)'},d);
  E('rect',{x:46,y:176,width:228,height:20,fill:'rgba(255,255,255,0.7)'},d);
  for(let i=0;i<4;i++){
    const cx=80+i*50;
    E('rect',{x:cx-14,y:206,width:28,height:44,fill:'rgba(255,255,255,0.8)'},d);
    E('line',{x1:cx-14,y1:216,x2:cx+14,y2:216},d);
    E('line',{x1:cx-14,y1:240,x2:cx+14,y2:240},d);
  }
  // valve detail lines on block
  for(let i=0;i<4;i++){E('line',{x1:66+i*56,y1:182,x2:66+i*56,y2:194},d);}
  // pistons (exploded below block)
  for(let i=0;i<4;i++){
    const cx=80+i*50;
    E('rect',{x:cx-11,y:288,width:22,height:26,rx:2,fill:'rgba(255,255,255,0.85)'},d);
    E('line',{x1:cx-11,y1:294,x2:cx+11,y2:294},d);
    E('line',{x1:cx-11,y1:299,x2:cx+11,y2:299},d);
    // connecting rod
    E('path',{d:'M '+cx+' 314 L '+(cx)+' 344 L '+(cx)+' 352'},d);
    E('circle',{cx:cx,cy:358,r:7,fill:'rgba(255,255,255,0.85)'},d);
    E('circle',{cx:cx,cy:358,r:3},d);
  }
  // crankshaft (bottom, exploded below rods)
  E('path',{d:'M 40 396 L 60 396 L 60 388 L 100 388 L 100 396 L 120 396 L 120 388 L 160 388 L 160 396 L 180 396 L 180 388 L 220 388 L 220 396 L 240 396 L 240 388 L 270 388 L 270 396 L 284 396',
    fill:'none'},d);
  E('line',{x1:40,y1:392,x2:284,y2:392,'stroke-dasharray':'6,3,2,3'},d);
  // crank circles
  [[80,376],[180,376]].forEach(c=>{E('circle',{cx:c[0],cy:c[1],r:8},d);E('circle',{cx:c[0],cy:c[1],r:3.5},d);});
  // flywheel right end
  E('circle',{cx:296,cy:392,r:14},d);
  E('circle',{cx:296,cy:392,r:5},d);
  // camshaft dashed above crank
  E('line',{x1:48,y1:346,x2:284,y2:346,'stroke-dasharray':'5,3'},d);
  for(let i=0;i<6;i++){E('circle',{cx:60+i*42,cy:346,r:4},d);}
  // oil pan below crank
  E('path',{d:'M 52 424 L 276 424 L 264 446 L 64 446 Z',fill:'rgba(255,255,255,0.7)'},d);
  E('line',{x1:52,y1:424,x2:276,y2:424},d);
  E('line',{x1:52,y1:431,x2:272,y2:431,'stroke-dasharray':'4,2'},d);
  // intake manifold / carburetor on top of block between heads
  E('rect',{x:158,y:140,width:60,height:16,rx:3,fill:'rgba(255,255,255,0.8)'},d);
  E('rect',{x:174,y:122,width:28,height:18,rx:2,fill:'rgba(255,255,255,0.8)'},d);
  E('circle',{cx:188,cy:118,r:7},d);

  // ---- LEADER LINES + NUMBERS ----
  const leaders=[
    [110,62,'1',150,66],      // cylinder head
    [80,295,'2',46,300],      // piston
    [156,392,'3',146,412],    // crankshaft
    [188,118,'4',206,110],    // carburetor
    [62,113,'5',40,104],      // gasket
    [188,148,'6',236,142],    // intake manifold
    [60,346,'7',40,338],      // camshaft
    [64,436,'8',46,452],      // oil pan
    [296,378,'9',308,368],    // flywheel
  ];
  const lg=E('g',{stroke:ink,'stroke-width':0.7,fill:'none'});
  leaders.forEach(L=>{
    E('line',{x1:L[0],y1:L[1],x2:L[3],y2:L[4]},lg);
    E('circle',{cx:L[0],cy:L[1],r:1.4,fill:ink},lg);
    E('circle',{cx:L[3],cy:L[4],r:7,fill:'#f3eedd'},lg);
    const t=E('text',{x:L[3],y:L[4]+3,'text-anchor':'middle','font-size':8,'font-weight':'bold',fill:ink,'font-family':'Arial'},lg);
    t.textContent=L[2];
  });

  // ---- LEGEND BOX (right) ----
  E('rect',{x:318,y:52,width:178,height:150,rx:2,fill:'rgba(255,255,255,0.72)',stroke:ink,'stroke-width':1.2},svg);
  E('line',{x1:318,y1:74,x2:496,y2:74,stroke:ink},grp);
  T(407,68,'Component List',12,'middle','bold');
  const parts=['1. Cylinder Head','2. Piston Assembly','3. Crankshaft','4. Carburetor','5. Head Gasket','6. Intake Manifold','7. Camshaft','8. Oil Pan','9. Flywheel'];
  parts.forEach((s,i)=>T(328,90+i*13,s,9.5));
  E('line',{x1:318,y1:52,x2:496,y2:52},grp);

  // ---- TORQUE BOX ----
  E('rect',{x:24,y:466,width:280,height:40,rx:2,fill:'rgba(255,255,255,0.72)',stroke:ink,'stroke-width':1.2},svg);
  T(164,476,'TORQUE SPECIFICATIONS',9,'middle','bold');
  E('line',{x1:24,y1:480,x2:304,y2:480,stroke:ink,'stroke-width':0.8},grp);
  E('line',{x1:178,y1:480,x2:178,y2:506,stroke:ink,'stroke-width':0.8},grp);
  const tq=[['Head Bolts','65-70 ft-lbs'],['Rod Bolts','40-45 ft-lbs'],['Main Bearing Caps','80-85 ft-lbs']];
  tq.forEach((r,i)=>{
    T(30,489+i*6.4,r[0],7);
    T(184,489+i*6.4,r[1],7);
  });

  // ---- COPYRIGHT ----
  const c=T(496,502,'Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company',6.5,'end',null,null);
  c.setAttribute('fill','#333');

  // ---- aging overlay: subtle vignette + foxing spots on top ----
  const ov=document.createElement('canvas'); ov.width=512; ov.height=512;
  const o=ov.getContext('2d');
  const vg=o.createRadialGradient(256,256,180,256,256,380);
  vg.addColorStop(0,'rgba(90,70,30,0)'); vg.addColorStop(1,'rgba(90,70,30,0.18)');
  o.fillStyle=vg; o.fillRect(0,0,512,512);
  for(let i=0;i<40;i++){
    o.fillStyle='rgba(140,110,60,'+(Math.random()*0.08)+')';
    o.beginPath(); o.arc(Math.random()*512,Math.random()*512,Math.random()*8+2,0,7); o.fill();
  }
  const ovEl=document.createElement('canvas'); ovEl.width=512; ovEl.height=512;
  ovEl.getContext('2d').drawImage(ov,0,0);
  ovEl.style.position='absolute'; ovEl.style.left='0'; ovEl.style.top='0';
  ovEl.style.pointerEvents='none'; ovEl.style.mixBlendMode='multiply';
  stage.appendChild(ovEl);
}
render(document.getElementById('stage'));
</script>
</body>
</html>