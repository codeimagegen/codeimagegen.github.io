<!DOCTYPE html>
<html>
<head>
<style>
  body{margin:0;background:#111}
  #stage{width:512px;height:512px;position:relative;overflow:hidden;background:linear-gradient(180deg,#2a3140 0%,#3a4457 55%,#4a5568 100%)}
  canvas{position:absolute;inset:0}
</style>
</head>
<body>
<div id="stage"></div>
<script>
async function render(stage){
  const c=document.createElement('canvas');
  c.width=c.height=512;
  stage.appendChild(c);
  const x=c.getContext('2d');
  // wet ground
  const g=x.createLinearGradient(0,400,0,512);
  g.addColorStop(0,'#4a5568');g.addColorStop(1,'#2f3746');
  x.fillStyle=g;x.fillRect(0,400,512,112);
  x.fillStyle='rgba(255,255,255,0.04)';
  for(let i=0;i<40;i++){x.fillRect(Math.random()*512,405+Math.random()*100,20+Math.random()*40,1);}

  function umbrella(cx,cy,size,rot,shade){
    x.save();x.translate(cx,cy);x.rotate(rot);
    // shadow reflection on ground
    x.save();
    x.globalAlpha=0.18;x.fillStyle='#0a0d12';
    x.beginPath();x.ellipse(0,512-cy- (512-cy)+ (512-cy),0,0,0,0,0);x.restore();
    // pole
    x.strokeStyle='#5a4632';x.lineWidth=size*0.05;x.lineCap='round';
    x.beginPath();x.moveTo(0,0);x.lineTo(0,size*1.35);
    x.stroke();
    // handle
    x.beginPath();x.arc(0,size*1.5,size*0.12,Math.PI*1.2,Math.PI*0.6,true);x.stroke();
    // canopy: 8 segments
    const R=size, segs=8;
    for(let i=0;i<segs;i++){
      const a0=Math.PI+i*(Math.PI/segs), a1=a0+Math.PI/segs;
      const t=i/(segs-1);
      const grad=x.createLinearGradient(0,-R*0.2,0,0);
      grad.addColorStop(0,shade.d);
      grad.addColorStop(1,shade.l);
      x.fillStyle=grad;
      const bump=Math.sin(t*Math.PI)*size*0.06;
      x.beginPath();
      x.moveTo(0,0);
      const midA=(a0+a1)/2;
      x.quadraticCurveTo(Math.cos(a0)*R*0.72+Math.cos(midA)*bump,Math.sin(a0)*R*0.72+Math.sin(midA)*bump,Math.cos(a1)*R,Math.sin(a1)*R*0.95);
      x.closePath();x.fill();
      // scallop edge highlight
      x.strokeStyle='rgba(255,255,255,0.15)';x.lineWidth=1;
      x.stroke();
      // rib line
      x.strokeStyle='rgba(0,0,0,0.25)';x.lineWidth=size*0.012;
      x.beginPath();x.moveTo(0,0);
      x.quadraticCurveTo(Math.cos(midA)*R*0.72,Math.sin(midA)*R*0.72,Math.cos(midA)*R,Math.sin(midA)*R*0.95);
      x.stroke();
    }
    // top sheen
    const sheen=x.createRadialGradient(-R*0.25,-R*0.35,2,-R*0.25,-R*0.35,R*0.8);
    sheen.addColorStop(0,'rgba(255,255,255,0.35)');sheen.addColorStop(1,'rgba(255,255,255,0)');
    x.fillStyle=sheen;x.beginPath();x.ellipse(-R*0.25,-R*0.3,R*0.55,R*0.3,0.4,0,Math.PI*2);x.fill();
    // finial
    x.fillStyle='#3d2f22';x.beginPath();x.arc(0,-R*0.06,size*0.035,0,Math.PI*2);x.fill();
    // outline
    x.strokeStyle='rgba(10,20,40,0.6)';x.lineWidth=1.2;
    x.beginPath();x.arc(0,0,R,Math.PI,0);x.stroke();
    x.restore();
  }

  const blues=[
    {d:'#0d3b6e',l:'#1e5fa8'},
    {d:'#123a75',l:'#2a6fc4'},
    {d:'#0a2f5c',l:'#17539a'},
    {d:'#16407d',l:'#2f78d0'},
    {d:'#0e3566',l:'#2260ab'},
    {d:'#123c78',l:'#2866b8'},
    {d:'#0b3260',l:'#1a57a0'}
  ];

  const layout=[
    [80,120,72,-0.12,0],
    [210,80,64,0.15,1],
    [345,140,78,-0.05,2],
    [445,90,55,0.2,3],
    [140,270,68,0.08,4],
    [280,240,80,-0.1,5],
    [430,280,66,0.12,6]
  ];
  layout.forEach(([cx,cy,s,r,i])=>umbrella(cx,cy,s,r,blues[i]));

  // rain streaks
  x.strokeStyle='rgba(190,215,255,0.35)';x.lineWidth=1.2;x.lineCap='round';
  for(let i=0;i<160;i++){
    const rx=Math.random()*512, ry=Math.random()*512, len=8+Math.random()*14;
    x.globalAlpha=0.12+Math.random()*0.3;
    x.beginPath();x.moveTo(rx,ry);x.lineTo(rx-3,ry+len);x.stroke();
  }
  x.globalAlpha=1;

  // splashes on ground
  x.strokeStyle='rgba(200,225,255,0.5)';
  for(let i=0;i<14;i++){
    const sx=Math.random()*512, sy=410+Math.random()*90;
    x.beginPath();x.ellipse(sx,sy,3+Math.random()*4,1.2,0,0,Math.PI*2);x.stroke();
  }

  // vignette
  const v=x.createRadialGradient(256,256,180,256,256,380);
  v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,0.45)');
  x.fillStyle=v;x.fillRect(0,0,512,512);

  await new Promise(r=>setTimeout(r,0));
}
</script>
<script>render(document.getElementById('stage'));</script>
</body>
</html>