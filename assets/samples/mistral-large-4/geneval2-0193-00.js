async function render(stage){
  stage.innerHTML='';
  const W=512,H=512;
  const c=document.createElement('canvas');
  c.width=W;c.height=H;c.style.width='512px';c.style.height='512px';c.style.display='block';
  stage.appendChild(c);
  const x=c.getContext('2d');
  const R=(seed=>()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;})(20240617);
  const el=(cx,cy,rx,ry,rot=0)=>{x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,Math.PI*2);};
  const lg=(x0,y0,x1,y1,stops)=>{const g=x.createLinearGradient(x0,y0,x1,y1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;};
  const rg=(cx,cy,r0,r1,stops)=>{const g=x.createRadialGradient(cx,cy,r0,cx,cy,r1);for(const s of stops)g.addColorStop(s[0],s[1]);return g;};
  const shadow=(cx,cy,rx,ry,a)=>{x.save();x.translate(cx,cy);x.scale(rx/ry,1);const g=x.createRadialGradient(0,0,0,0,0,ry);g.addColorStop(0,`rgba(24,16,20,${a})`);g.addColorStop(1,'rgba(24,16,20,0)');x.fillStyle=g;x.beginPath();x.arc(0,0,ry,0,7);x.fill();x.restore();};

  x.fillStyle=lg(0,0,0,260,[[0,'#8ec9ee'],[0.55,'#c8e8f7'],[1,'#f3f0d8']]);
  x.fillRect(0,0,W,260);
  let sun=rg(424,64,4,86,[[0,'rgba(255,250,214,1)'],[0.25,'rgba(255,238,170,.9)'],[1,'rgba(255,238,170,0)']]);
  x.fillStyle=sun;x.fillRect(330,0,182,160);
  const cloud=(cx,cy,s,a)=>{x.save();x.globalAlpha=a;x.fillStyle='#fff';for(const p of [[0,0,42,15],[-34,6,30,12],[36,7,34,13],[8,-12,28,12]]){el(cx+p[0]*s,cy+p[1]*s,p[2]*s,p[3]*s);x.fill();}x.restore();};
  cloud(92,62,1,.82);cloud(210,42,.72,.65);cloud(330,104,.6,.55);

  x.fillStyle=lg(0,232,0,292,[[0,'#7aa06b'],[1,'#4d7450']]);
  x.fillRect(0,232,W,60);
  x.save();x.globalAlpha=.55;x.fillStyle='#3f6548';
  for(let i=0;i<28;i++){const tx=R()*W,ty=246+R()*10,tr=12+R()*24;el(tx,ty,tr,tr*.28);x.fill();}
  x.restore();

  x.fillStyle=lg(0,252,0,352,[[0,'#9cc7d6'],[0.45,'#6fa8b8'],[1,'#527f83']]);
  x.fillRect(0,252,W,100);
  x.save();x.lineCap='round';
  for(let i=0;i<80;i++){const wx=R()*W,wy=258+R()*88,len=8+R()*26;const a=.05+R()*.12;x.strokeStyle=R()<.5?`rgba(255,255,255,${a})`:`rgba(38,82,92,${a})`;x.lineWidth=1+R()*1.6;x.beginPath();x.moveTo(wx,wy);x.quadraticCurveTo(wx+3,wy+len*.5,wx+R()*6-3,wy+len);x.stroke();}
  x.restore();

  x.fillStyle=lg(0,318,0,H,[[0,'#7f9b4c'],[0.45,'#587a37'],[1,'#334f24']]);
  x.fillRect(0,318,W,H-318);
  x.save();x.lineCap='round';
  for(let i=0;i<650;i++){const gx=R()*W,gy=322+R()*186,h=7+R()*24,w=.7+R()*1.5;const gcol=`hsl(${88+R()*38},${38+R()*28}%,${22+R()*22}%)`;x.strokeStyle=gcol;x.globalAlpha=.35+R()*.45;x.lineWidth=w;x.beginPath();x.moveTo(gx,gy);x.quadraticCurveTo(gx+(R()*8-4),gy-h*.55,gx+(R()*16-8),gy-h);x.stroke();}
  x.restore();

  const reed=(rx,ry,h)=>{x.save();x.strokeStyle='#3f6234';x.lineWidth=2.2;x.beginPath();x.moveTo(rx,ry);x.quadraticCurveTo(rx+4,ry-h*.55,rx-2,ry-h);x.stroke();x.fillStyle='#6b4a2a';el(rx-2,ry-h,4,10);x.fill();x.fillStyle='#4c7a3d';x.beginPath();x.moveTo(rx,ry-h*.25);x.quadraticCurveTo(rx-16,ry-h*.42,rx-24,ry-h*.38);x.quadraticCurveTo(rx-10,ry-h*.28,rx,ry-h*.18);x.fill();x.restore();};
  [292,306,470,486,498,318].forEach((rx,i)=>reed(rx,392+(i%3)*18,58+(i*13)%36));

  function drawFlamingo(fx,fy,s,opt){
    const o=opt||{};const facing=o.facing==null?-1:o.facing;const a=o.alpha==null?1:o.alpha;
    shadow(fx,fy+78*s,46*s,10*s,.26);
    x.save();x.translate(fx,fy);x.scale(facing*s,s);x.globalAlpha=a;x.lineCap='round';x.lineJoin='round';
    x.strokeStyle='#9b5364';x.lineWidth=3.1;
    x.beginPath();x.moveTo(-5,16);x.lineTo(-9,40);x.lineTo(-6,74);x.stroke();
    x.beginPath();x.moveTo(-6,74);x.lineTo(-17,77);x.stroke();
    if(o.legUp){x.beginPath();x.moveTo(10,17);x.lineTo(22,36);x.lineTo(15,48);x.stroke();}else{x.beginPath();x.moveTo(10,17);x.lineTo(13,42);x.lineTo(11,73);x.stroke();x.beginPath();x.moveTo(11,73);x.lineTo(21,76);x.stroke();}
    let body=rg(-12,-12,4,46,[[0,'#ffc4d2'],[0.55,'#f286a4'],[1,'#d95d83']]);
    el(0,0,36,23,0);x.fillStyle=body;x.fill();x.lineWidth=1.4;x.strokeStyle='rgba(122,38,66,.45)';x.stroke();
    let wing=rg(-8,-4,3,34,[[0,'#ef7ca0'],[0.7,'#c94f78'],[1,'#8e3358']]);
    el(-7,2,25,14,-.12);x.fillStyle=wing;x.fill();
    x.fillStyle='#20242a';x.beginPath();x.moveTo(-29,-5);x.quadraticCurveTo(-38,2,-31,12);x.quadraticCurveTo(-24,8,-22,2);x.closePath();x.fill();
    x.strokeStyle='#ff9db8';x.lineWidth=10;x.beginPath();x.moveTo(20,-8);x.bezierCurveTo(42,-24,28,-50,47,-68);x.stroke();
    x.strokeStyle='rgba(255,220,230,.65)';x.lineWidth=4;x.beginPath();x.moveTo(22,-10);x.bezierCurveTo(40,-26,31,-48,47,-66);x.stroke();
    x.fillStyle='#f78bab';el(48,-69,9.5,8.5,0);x.fill();x.strokeStyle='rgba(122,38,66,.4)';x.lineWidth=1;x.stroke();
    x.fillStyle='#25262b';el(51,-72,1.8,1.8,0);x.fill();x.fillStyle='#fff';el(50.4,-72.6,.6,.6,0);x.fill();
    x.strokeStyle='#f2d2b4';x.lineWidth=5;x.beginPath();x.moveTo(55,-66);x.lineTo(72,-58);x.stroke();
    x.strokeStyle='#17181c';x.lineWidth=4.6;x.beginPath();x.moveTo(72,-58);x.lineTo(88,-49);x.stroke();
    x.strokeStyle='rgba(255,255,255,.35)';x.lineWidth=1.4;x.beginPath();x.moveTo(-24,-12);x.quadraticCurveTo(0,-22,24,-12);x.stroke();
    x.restore();
  }

  drawFlamingo(318,318,.72,{facing:-1,alpha:.9,legUp:true});
  drawFlamingo(360,296,.82,{facing:-1,alpha:.96});
  drawFlamingo(455,300,.78,{facing:-1,alpha:.93});
  drawFlamingo(410,324,.9,{facing:-1,legUp:true});
  drawFlamingo(388,362,1.03,{facing:-1});

  function drawPig(){
    shadow(136,424,98,20,.32);
    x.save();x.lineCap='round';x.lineJoin='round';
    x.strokeStyle='#cf7288';x.lineWidth=5;x.beginPath();x.moveTo(62,328);x.bezierCurveTo(44,318,42,338,58,340);x.bezierCurveTo(70,342,70,330,60,332);x.stroke();
    x.fillStyle='#d97b93';
    for(const lx of [92,122,158,188]){x.beginPath();x.roundRect(lx-9,360,18,58,8);x.fill();}
    x.fillStyle='#5b3a44';
    for(const lx of [92,122,158,188]){x.beginPath();x.roundRect(lx-10,406,20,12,5);x.fill();}
    let body=rg(108,306,8,112,[[0,'#ffd0da'],[0.5,'#f7a5b8'],[1,'#dd7d96']]);
    el(136,336,83,55,-.04);x.fillStyle=body;x.fill();x.lineWidth=2;x.strokeStyle='rgba(128,52,72,.5)';x.stroke();
    x.fillStyle='#f49ab1';
    for(const [ex,ey,er] of [[99,287,15],[132,277,16]]){x.beginPath();x.moveTo(ex-12,ey+8);x.quadraticCurveTo(ex-8,ey-20,ex+12,ey-8);x.quadraticCurveTo(ex+16,ey+12,ex-12,ey+8);x.fill();}
    x.fillStyle='#e57f9b';
    el(100,290,7,9,-.3);x.fill();el(133,281,7,9,-.2);x.fill();
    let snout=rg(204,326,3,20,[[0,'#ffc2cf'],[1,'#e98aa2']]);
    el(209,333,19,14,-.05);x.fillStyle=snout;x.fill();x.lineWidth=1.6;x.strokeStyle='rgba(128,52,72,.45)';x.stroke();
    x.fillStyle='#a94d63';el(204,333,2.4,3.4,0);x.fill();el(214,333,2.4,3.4,0);x.fill();
    x.fillStyle='#2b2026';el(177,318,3.1,3.4,0);x.fill();x.fillStyle='#fff';el(176,317,1,.9,0);x.fill();
    x.strokeStyle='rgba(120,45,65,.35)';x.lineWidth=1.4;x.beginPath();x.moveTo(168,329);x.quadraticCurveTo(178,334,188,329);x.stroke();
    x.fillStyle='#f6a4b7';
    for(const lx of [94,160]){x.beginPath();x.roundRect(lx-8,362,16,54,8);x.fill();}
    x.fillStyle='#ffd9e1';el(178,372,13,48,0);x.fill();x.lineWidth=1.4;x.strokeStyle='rgba(128,52,72,.45)';x.stroke();
    x.fillStyle='#5b3a44';x.beginPath();x.roundRect(174,414,22,12,5);x.fill();
    x.fillStyle='rgba(255,255,255,.35)';el(112,306,34,12,-.18);x.fill();
    x.restore();
  }
  drawPig();

  const vig=rg(W/2,H/2,180,W/2,H/2,430,[[0,'rgba(0,0,0,0)'],[1,'rgba(20,12,18,.22)']]);
  x.fillStyle=vig;x.fillRect(0,0,W,H);
  await new Promise(r=>requestAnimationFrame(r));
}