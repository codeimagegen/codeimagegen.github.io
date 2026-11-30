async function render(stage) {
  stage.innerHTML = '';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.position = 'relative';
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // paper
  ctx.fillStyle = '#f7f1e3';
  ctx.fillRect(0,0,512,512);
  // yellowed vignette
  const grd = ctx.createRadialGradient(256,256,100,256,256,300);
  grd.addColorStop(0,'rgba(0,0,0,0)');
  grd.addColorStop(1,'rgba(180,160,110,0.08)');
  ctx.fillStyle = grd;
  ctx.fillRect(0,0,512,512);

  // grid
  ctx.strokeStyle = '#e6dbc5';
  ctx.lineWidth = 1;
  const step = 32;
  for(let x=0;x<512;x+=step){ctx.beginPath();ctx.moveTo(x,0);ctx.lineTo(x,512);ctx.stroke();}
  for(let y=0;y<512;y+=step){ctx.beginPath();ctx.moveTo(0,y);ctx.lineTo(512,y);ctx.stroke();}

  // title
  ctx.fillStyle = '#1a1a1a';
  ctx.font = 'bold 16px Arial, Helvetica, sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('Ford Flathead V8 - 1949 Model - Assembly Guide',256,34);
  ctx.font = '12px Arial, Helvetica, sans-serif';
  ctx.fillText('Exploded View',256,52);

  // main diagram box
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 2;
  ctx.strokeRect(40,80,320,240);
  ctx.strokeStyle = '#000';
  ctx.lineWidth = 1;

  // simple exploded V8 sketch
  ctx.fillStyle = '#000';
  ctx.font = '12px Arial';
  // cylinders
  for(let i=0;i<4;i++){
    const x = 90 + i*28;
    ctx.fillRect(x,150,18,80);
    ctx.fillText(String(i+1), x+9, 140);
  }
  for(let i=0;i<4;i++){
    const x = 90 + i*28;
    ctx.fillRect(x,260,18,40);
    ctx.fillText(String(i+5), x+9, 270);
  }
  // crank
  ctx.beginPath();
  ctx.ellipse(250,210,70,18,0,0,Math.PI*2);
  ctx.stroke();
  ctx.fillText('8', 250, 200);
  // head
  ctx.fillRect(340,120,40,60);
  ctx.fillText('2', 360, 115);
  // leader lines
  ctx.beginPath();
  ctx.moveTo(360,130); ctx.lineTo(320,150); ctx.stroke();
  // legend box
  ctx.strokeRect(370,90,130,210);
  ctx.fillStyle = '#000';
  ctx.font = 'bold 12px Arial';
  ctx.textAlign = 'left';
  ctx.fillText('Component List', 380, 110);
  ctx.font = '11px Arial';
  const items = [
    '1. Cylinder Head',
    '2. Piston Assembly',
    '3. Crankshaft',
    '4. Connecting Rod',
    '5. Valve Cover',
    '6. Oil Pan',
    '7. Camshaft',
    '8. Flywheel'
  ];
  items.forEach((t,i)=>ctx.fillText(t,380,130+i*18));

  // torque specs box
  ctx.strokeRect(50,340,410,100);
  ctx.font = 'bold 13px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('TORQUE SPECIFICATIONS',256,360);
  ctx.textAlign = 'left';
  ctx.font = '11px Arial';
  ctx.strokeStyle = '#000';
  ctx.beginPath();
  ctx.moveTo(120,370); ctx.lineTo(120,430); ctx.moveTo(320,370); ctx.lineTo(320,430); ctx.stroke();
  const rows = [
    ['Head Bolts','65-70 ft-lbs'],
    ['Main Bearing','80-90 ft-lbs'],
    ['Rod Bolts','45-50 ft-lbs'],
    ['Manifold','18-22 ft-lbs']
  ];
  rows.forEach((r,i)=>{
    ctx.fillText(r[0],60,380+i*16);
    ctx.fillText(r[1],330,380+i*16);
  });

  // footer
  ctx.font = '8px Arial';
  ctx.textAlign = 'right';
  ctx.fillStyle = '#444';
  ctx.fillText('Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company',500,500);
}