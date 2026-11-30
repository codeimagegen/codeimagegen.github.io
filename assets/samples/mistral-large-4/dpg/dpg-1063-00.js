async function render(stage){
  stage.style.position='relative';
  stage.innerHTML='';
  const c=document.createElement('canvas');
  c.width=512;c.height=512;
  stage.appendChild(c);
  const x=c.getContext('2d');
  const TAU=Math.PI*2;
  function rr(px,py,w,h,r){x.beginPath();x.moveTo(px+r,py);x.arcTo(px+w,py,px+w,py+h,r);x.arcTo(px+w,py+h,px,py+h,r);x.arcTo(px,py+h,px,py,r);x.arcTo(px,py,px+w,py,r);x.closePath();}
  function ell(cx,cy,rx,ry){x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,TAU);}
  function softShadow(cx,cy,rx,ry,a){const g=x.createRadialGradient(cx,cy,0,cx,cy,rx);g.addColorStop(0,'rgba(25,35,45,'+a+')');g.addColorStop(.72,'rgba(25,35,45,'+(a*.45)+')');g.addColorStop(1,'rgba(25,35,45,0)');x.save();x.translate(cx,cy);x.scale(1,ry/rx);x.translate(-cx,-cy);x.fillStyle=g;ell(cx,cy,rx,rx);x.fill();x.restore();}

  let g=x.createLinearGradient(0,0,0,365);
  g.addColorStop(0,'#ffffff');g.addColorStop(.62,'#f7fafc');g.addColorStop(1,'#e9eef2');
  x.fillStyle=g;x.fillRect(0,0,512,365);
  x.fillStyle='rgba(190,205,215,.16)';
  x.beginPath();x.moveTo(0,0);x.lineTo(512,0);x.lineTo(512,338);x.lineTo(0,372);x.closePath();x.fill();
  x.fillStyle='#f3f6f8';x.beginPath();x.moveTo(0,0);x.lineTo(58,34);x.lineTo(58,372);x.lineTo(0,388);x.closePath();x.fill();
  x.strokeStyle='rgba(160,175,185,.25)';x.lineWidth=1;x.beginPath();x.moveTo(58,34);x.lineTo(58,372);x.closePath();x.stroke();

  x.fillStyle='#fbfdff';x.fillRect(42,48,142,204);
  x.save();x.shadowColor='rgba(80,100,115,.25)';x.shadowBlur=10;x.shadowOffsetY=4;x.fillStyle='#fff';x.fillRect(38,44,150,212);x.restore();
  const sky=x.createLinearGradient(0,48,0,252);
  sky.addColorStop(0,'#dff3ff');sky.addColorStop(.55,'#f4fbff');sky.addColorStop(1,'#fff7df');
  x.fillStyle=sky;x.fillRect(48,54,138,192);
  const sun=x.createRadialGradient(96,104,4,96,104,95);
  sun.addColorStop(0,'rgba(255,255,235,.95)');sun.addColorStop(.25,'rgba(255,244,190,.45)');sun.addColorStop(1,'rgba(255,244,190,0)');
  x.fillStyle=sun;x.fillRect(48,54,138,192);
  x.strokeStyle='#fff';x.lineWidth=7;x.strokeRect(48,54,138,192);
  x.strokeStyle='#e8edf0';x.lineWidth=4;x.beginPath();x.moveTo(117,54);x.lineTo(117,246);x.moveTo(48,150);x.lineTo(186,150);x.stroke();
  x.strokeStyle='rgba(255,255,255,.85)';x.lineWidth=2;x.strokeRect(52,58,130,184);

  x.fillStyle='#eef2f4';x.fillRect(0,360,512,10);
  x.strokeStyle='rgba(150,165,175,.28)';x.beginPath();x.moveTo(0,366);x.lineTo(512,332);x.stroke();

  const fg=x.createLinearGradient(0,332,0,512);
  fg.addColorStop(0,'#e7ebee');fg.addColorStop(.45,'#d8dee3');fg.addColorStop(1,'#c9d1d7');
  x.fillStyle=fg;x.beginPath();x.moveTo(0,372);x.lineTo(512,338);x.lineTo(512,512);x.lineTo(0,512);x.closePath();x.fill();
  x.save();x.beginPath();x.moveTo(0,372);x.lineTo(512,338);x.lineTo(512,512);x.lineTo(0,512);x.closePath();x.clip();
  x.strokeStyle='rgba(105,120,132,.16)';x.lineWidth=1;
  for(let i=0;i<=9;i++){const t=i/9;const y=338+(512-338)*Math.pow(t,1.35);x.beginPath();x.moveTo(0,y);x.lineTo(512,y-((y-338)*.08));x.stroke();}
  for(let bx=-140;bx<=660;bx+=58){x.beginPath();x.moveTo(bx,512);x.lineTo(312,326);x.stroke();}
  for(let i=0;i<70;i++){const px=((i*173)%512),py=350+((i*97)%150);x.fillStyle='rgba(255,255,255,'+(0.025+((i*7)%10)/260)+')';x.fillRect(px,py,18+((i*13)%38),10+((i*11)%18));}
  x.restore();

  x.save();x.globalCompositeOperation='lighter';
  let beam=x.createLinearGradient(70,240,470,512);
  beam.addColorStop(0,'rgba(255,252,225,.42)');beam.addColorStop(.45,'rgba(255,255,255,.20)');beam.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=beam;x.beginPath();x.moveTo(55,235);x.lineTo(185,235);x.lineTo(505,512);x.lineTo(250,512);x.closePath();x.fill();
  beam=x.createLinearGradient(120,60,360,512);beam.addColorStop(0,'rgba(255,255,255,.35)');beam.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=beam;x.beginPath();x.moveTo(80,55);x.lineTo(150,55);x.lineTo(430,512);x.lineTo(250,512);x.closePath();x.fill();
  x.restore();

  x.save();x.shadowColor='rgba(70,90,105,.22)';x.shadowBlur=8;x.shadowOffsetY=3;x.fillStyle='#fbfdfd';x.fillRect(224,62,78,102);x.restore();
  x.strokeStyle='#d5dde2';x.lineWidth=4;x.strokeRect(224,62,78,102);
  x.strokeStyle='#9aa7b0';x.lineWidth=2;x.beginPath();x.moveTo(238,138);x.lineTo(258,104);x.lineTo(276,126);x.lineTo(290,96);x.stroke();
  x.fillStyle='#e8edf0';x.beginPath();x.moveTo(404,92);x.lineTo(466,92);x.lineTo(466,150);x.lineTo(404,150);x.closePath();x.fill();
  x.strokeStyle='#d8dfe4';x.lineWidth=3;x.strokeRect(404,92,62,58);
  x.strokeStyle='#aeb9c1';x.lineWidth=2;x.beginPath();x.moveTo(414,132);x.quadraticCurveTo(435,108,456,128);x.stroke();

  softShadow(292,458,154,26,.20);
  softShadow(458,466,78,17,.18);
  const body=x.createLinearGradient(0,306,0,466);
  body.addColorStop(0,'#ffffff');body.addColorStop(.45,'#f4f8fa');body.addColorStop(1,'#cfd9df');
  x.fillStyle=body;x.strokeStyle='#c3ced5';x.lineWidth=2;
  x.beginPath();
  x.moveTo(178,338);
  x.bezierCurveTo(178,316,210,306,292,306);
  x.bezierCurveTo(374,306,406,316,406,338);
  x.lineTo(398,424);
  x.bezierCurveTo(398,452,368,464,292,464);
  x.bezierCurveTo(216,464,186,452,186,424);
  x.closePath();x.fill();x.stroke();
  x.fillStyle='rgba(255,255,255,.55)';x.beginPath();x.moveTo(198,342);x.bezierCurveTo(214,326,246,318,286,318);x.lineTo(286,330);x.bezierCurveTo(248,330,220,338,206,350);x.closePath();x.fill();
  x.fillStyle='rgba(120,140,155,.12)';x.beginPath();x.moveTo(382,342);x.bezierCurveTo(392,380,388,420,374,448);x.lineTo(360,448);x.bezierCurveTo(374,416,378,378,370,348);x.closePath();x.fill();

  const chrome=x.createLinearGradient(350,250,392,390);
  chrome.addColorStop(0,'#f8fbfc');chrome.addColorStop(.28,'#aeb9c1');chrome.addColorStop(.5,'#ffffff');chrome.addColorStop(.72,'#8b98a2');chrome.addColorStop(1,'#e8eef2');
  x.lineCap='round';x.strokeStyle=chrome;x.lineWidth=7;
  x.beginPath();x.moveTo(372,392);x.lineTo(372,286);x.quadraticCurveTo(372,262,350,262);x.quadraticCurveTo(326,262,322,286);x.stroke();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.moveTo(370,388);x.lineTo(370,288);x.stroke();
  x.fillStyle=chrome;ell(356,296,7,7);x.fill();ell(388,296,7,7);x.fill();
  x.strokeStyle='rgba(90,105,115,.35)';x.lineWidth=1;ell(356,296,7,7);x.stroke();ell(388,296,7,7);x.stroke();

  const rim=x.createLinearGradient(0,306,0,366);
  rim.addColorStop(0,'#ffffff');rim.addColorStop(1,'#dbe4e9');
  x.fillStyle=rim;x.strokeStyle='#c6d0d7';x.lineWidth=2;ell(292,333,116,30);x.fill();x.stroke();
  const inner=x.createLinearGradient(0,322,0,356);
  inner.addColorStop(0,'#eef5f8');inner.addColorStop(1,'#cbd8df');
  x.fillStyle=inner;ell(292,335,97,21);x.fill();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=3;x.beginPath();x.ellipse(292,333,116,30,0,Math.PI*1.08,Math.PI*1.62);x.stroke();
  x.strokeStyle='rgba(120,140,155,.25)';x.lineWidth=2;x.beginPath();x.ellipse(292,335,97,21,0,Math.PI*.15,Math.PI*.85);x.stroke();

  const ped=x.createLinearGradient(430,340,490,466);
  ped.addColorStop(0,'#ffffff');ped.addColorStop(.6,'#eef3f6');ped.addColorStop(1,'#ccd6dc');
  x.fillStyle=ped;x.strokeStyle='#c4cfd6';x.lineWidth=2;
  x.beginPath();x.moveTo(438,352);x.lineTo(478,352);x.lineTo(487,456);x.bezierCurveTo(487,466,429,466,429,456);x.closePath();x.fill();x.stroke();
  x.fillStyle='rgba(255,255,255,.5)';x.beginPath();x.moveTo(444,356);x.lineTo(452,356);x.lineTo(448,452);x.lineTo(438,452);x.closePath();x.fill();
  const basin=x.createLinearGradient(0,312,0,364);
  basin.addColorStop(0,'#fff');basin.addColorStop(1,'#d9e2e7');
  x.fillStyle=basin;x.strokeStyle='#c3ced5';x.lineWidth=2;ell(458,338,60,25);x.fill();x.stroke();
  x.fillStyle='#e8f0f4';ell(458,340,47,16);x.fill();
  x.strokeStyle='rgba(255,255,255,.95)';x.lineWidth=3;x.beginPath();x.ellipse(458,338,60,25,0,Math.PI*1.05,Math.PI*1.55);x.stroke();
  const fau=x.createLinearGradient(438,260,474,330);
  fau.addColorStop(0,'#fff');fau.addColorStop(.35,'#a9b5bf');fau.addColorStop(.55,'#fff');fau.addColorStop(1,'#8d99a3');
  x.strokeStyle=fau;x.lineWidth=6;x.lineCap='round';
  x.beginPath();x.moveTo(458,328);x.lineTo(458,282);x.quadraticCurveTo(458,266,442,268);x.quadraticCurveTo(430,270,432,286);x.stroke();
  x.fillStyle=fau;ell(446,292,6,6);x.fill();ell(470,292,6,6);x.fill();
  x.strokeStyle='rgba(255,255,255,.9)';x.lineWidth=2;x.beginPath();x.moveTo(456,326);x.lineTo(456,284);x.stroke();
  x.fillStyle='#f6fafb';x.strokeStyle='#ccd6db';rr(478,326,24,12,5);x.fill();x.stroke();

  x.save();x.globalCompositeOperation='lighter';
  const glare=x.createRadialGradient(120,120,0,120,120,230);
  glare.addColorStop(0,'rgba(255,255,245,.35)');glare.addColorStop(1,'rgba(255,255,255,0)');
  x.fillStyle=glare;x.fillRect(0,0,512,512);
  x.restore();

  x.save();x.beginPath();x.moveTo(0,372);x.lineTo(512,338);x.lineTo(512,512);x.lineTo(0,512);x.closePath();x.clip();
  x.strokeStyle='rgba(255,255,255,.28)';x.lineWidth=5;
  x.beginPath();x.moveTo(110,360);x.lineTo(330,512);x.stroke();
  x.beginPath();x.moveTo(170,352);x.lineTo(430,512);x.stroke();
  x.strokeStyle='rgba(255,252,230,.20)';x.lineWidth=10;
  x.beginPath();x.moveTo(70,370);x.lineTo(390,512);x.stroke();
  x.restore();

  const vig=x.createRadialGradient(256,250,180,256,256,430);
  vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(.78,'rgba(20,30,40,.035)');vig.addColorStop(1,'rgba(20,30,40,.12)');
  x.fillStyle=vig;x.fillRect(0,0,512,512);
}