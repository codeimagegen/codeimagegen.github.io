async function render(stage){
  stage.innerHTML='';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  // sky
  const sky = ctx.createLinearGradient(0,0,0,180);
  sky.addColorStop(0,'#a9d8f7');
  sky.addColorStop(1,'#eef7ff');
  ctx.fillStyle = sky;
  ctx.fillRect(0,0,512,512);
  // street cobbles
  ctx.fillStyle = '#d8c9b8';
  ctx.fillRect(0,340,512,172);
  for(let i=0;i<800;i++){
    const x = Math.random()*512;
    const y = 340+Math.random()*172;
    ctx.fillStyle = `rgba(120,100,85,${Math.random()*0.08})`;
    ctx.beginPath();
    ctx.arc(x,y,Math.random()*3+1.5,0,Math.PI*2);
    ctx.fill();
  }
  // bollards
  ctx.fillStyle = '#e8e0d5';
  for(let i=0;i<5;i++){
    const bx = 40 + i*85;
    ctx.fillRect(bx-4,320,8,32);
    ctx.fillRect(bx-10,300,20,4);
  }
  // building facade
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(110,90,300,340);
  ctx.strokeStyle = '#e0e0e0';
  ctx.lineWidth = 2;
  ctx.strokeRect(110,90,300,340);
  // floors
  ctx.strokeStyle = '#ddd';
  ctx.beginPath();
  ctx.moveTo(110,190);
  ctx.lineTo(410,190);
  ctx.moveTo(110,280);
  ctx.lineTo(410,280);
  ctx.stroke();
  // top windows
  function windowRect(x,y,w,h){
    ctx.fillStyle = '#f5f5f5';
    ctx.fillRect(x,y,w,h);
    ctx.strokeStyle = '#bbb';
    ctx.strokeRect(x,y,w,h);
  }
  windowRect(150,120,70,60);
  windowRect(290,120,70,60);
  // flower boxes
  ctx.fillStyle = '#8b0000';
  ctx.fillRect(150,175,70,12);
  ctx.fillRect(290,175,70,12);
  for(let i=0;i<20;i++){
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.arc(160+Math.random()*50,175-Math.random()*8,3,0,Math.PI*2);
    ctx.fill();
  }
  for(let i=0;i<20;i++){
    ctx.fillStyle = '#e53935';
    ctx.beginPath();
    ctx.arc(300+Math.random()*50,175-Math.random()*8,3,0,Math.PI*2);
    ctx.fill();
  }
  // french flag
  ctx.fillStyle = '#fff';
  ctx.fillRect(150,120,18,22);
  ctx.fillStyle = '#002395';
  ctx.fillRect(168,120,18,22);
  ctx.fillStyle = '#ef4135';
  ctx.fillRect(186,120,18,22);
  // sign LE CONSULAT
  ctx.fillStyle = '#c62828';
  ctx.font = 'bold 28px sans-serif';
  ctx.fillText('LE CONSULAT',135,230);
  // first floor windows with red awnings
  windowRect(150,200,70,70);
  windowRect(290,200,70,70);
  ctx.fillStyle = '#b71c1c';
  ctx.beginPath();
  ctx.moveTo(150,200);
  ctx.lineTo(185,230);
  ctx.lineTo(220,200);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(290,200);
  ctx.lineTo(325,230);
  ctx.lineTo(360,200);
  ctx.fill();
  // logo
  ctx.fillStyle = '#fff';
  ctx.fillRect(225,230,60,40);
  ctx.fillStyle = '#b71c1c';
  ctx.fillRect(225,230,60,40);
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 14px sans-serif';
  ctx.fillText('LC',245,255);
  // ground floor awning
  const awX=110, awY=280, awW=300, awH=70;
  ctx.save();
  ctx.translate(awX,awY);
  for(let i=0;i<awW;i+=20){
    ctx.fillStyle = i%40===0?'#0d7a7a':'#e53935';
    ctx.fillRect(i,0,18,awH);
  }
  ctx.fillStyle = '#ffffff';
  ctx.font = '16px serif';
  ctx.fillText('RESTAURANT',40,25);
  ctx.font = 'bold 18px serif';
  ctx.fillText('LE CONSULAT',35,50);
  ctx.restore();
  // tables and chairs
  function table(x,y){
    ctx.fillStyle = '#6d4c41';
    ctx.beginPath();
    ctx.arc(x,y,22,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle = '#8d6e63';
    ctx.beginPath();
    ctx.arc(x-18,y+6,9,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x+18,y+6,9,0,Math.PI*2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x,y+22,9,0,Math.PI*2);
    ctx.fill();
  }
  table(170,380);
  table(250,380);
  table(340,400);
  table(200,430);
  // parasol
  ctx.fillStyle = '#c62828';
  ctx.beginPath();
  ctx.arc(420,360,45,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = '#5d4037';
  ctx.fillRect(418,400,8,45);
  // people silhouettes
  ctx.fillStyle = '#3e2723';
  function person(x,y,s){
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(s,s);
    ctx.fillRect(-6,0,12,22);
    ctx.fillRect(-10,22,20,10);
    ctx.restore();
  }
  person(165,380,0.9);
  person(190,395,0.85);
  person(255,385,0.9);
  person(270,400,0.8);
  person(350,410,0.95);
  person(380,395,0.85);
  // background buildings
  ctx.fillStyle = '#f0e6d8';
  ctx.fillRect(0,80,110,360);
  ctx.fillRect(410,120,102,320);
  ctx.strokeStyle = '#ccc';
  ctx.strokeRect(0,80,110,360);
  ctx.strokeRect(410,120,102,320);
  // subtle curve shadow
  ctx.fillStyle = 'rgba(0,0,0,0.08)';
  ctx.beginPath();
  ctx.ellipse(260,350,180,60,0.2,0,Math.PI*2);
  ctx.fill();
}