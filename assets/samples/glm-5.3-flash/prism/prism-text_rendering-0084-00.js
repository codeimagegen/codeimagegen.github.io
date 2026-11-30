<canvas id="c" width="512" height="512"></canvas>
<script>
async function render(stage){
  const cv=document.createElement('canvas');cv.width=cv.height=512;stage.appendChild(cv);
  const x=cv.getContext('2d');
  // sky
  let g=x.createLinearGradient(0,0,0,512);g.addColorStop(0,'#aee3f7');g.addColorStop(1,'#e6f7ff');
  x.fillStyle=g;x.fillRect(0,0,512,512);
  // sun
  x.fillStyle='#ffe066';x.beginPath();x.arc(450,70,36,0,7);x.fill();
  x.globalAlpha=.35;x.beginPath();x.arc(450,70,52,0,7);x.fill();x.globalAlpha=1;
  // clouds
  function cloud(cx,cy,s){x.fillStyle='#fff';x.beginPath();
    x.arc(cx,cy,16*s,0,7);x.arc(cx+18*s,cy-8*s,20*s,0,7);x.arc(cx+40*s,cy,15*s,0,7);x.fill();}
  cloud(90,70,1);cloud(250,110,.7);
  // ground
  g=x.createLinearGradient(0,380,0,512);g.addColorStop(0,'#8fc46a');g.addColorStop(1,'#5f9e45');
  x.fillStyle=g;x.fillRect(0,380,512,132);
  // house
  x.fillStyle='#f7d154';x.fillRect(150,200,240,180); // wall
  // siding lines
  x.strokeStyle='rgba(0,0,0,.08)';for(let y=215;y<375;y+=14){x.beginPath();x.moveTo(150,y);x.lineTo(390,y);x.stroke();}
  // roof
  x.fillStyle='#b5533c';x.beginPath();x.moveTo(130,205);x.lineTo(270,110);x.lineTo(410,205);x.closePath();x.fill();
  x.fillStyle='#9c4433';x.beginPath();x.moveTo(130,205);x.lineTo(410,205);x.lineTo(400,218);x.lineTo(140,218);x.closePath();x.fill();
  // chimney
  x.fillStyle='#a65b48';x.fillRect(340,130,26,60);x.fillRect(336,124,34,10);
  // door
  x.fillStyle='#8a5a2b';x.fillRect(240,290,52,90);x.fillStyle='#6e4620';x.fillRect(240,290,52,8);
  x.fillStyle='#f2c94c';x.beginPath();x.arc(284,338,3.5,0,7);x.fill();
  // windows
  function win(wx,wy){x.fillStyle='#bfe8f5';x.fillRect(wx,wy,48,44);
    x.strokeStyle='#fff';x.lineWidth=3;x.strokeRect(wx,wy,48,44);
    x.beginPath();x.moveTo(wx+24,wy);x.lineTo(wx+24,wy+44);x.moveTo(wx,wy+22);x.lineTo(wx+48,wy+22);x.stroke();
    x.strokeStyle='#7a4a1e';x.lineWidth=5;x.strokeRect(wx,wy,48,44);
    x.fillStyle='#fff';x.fillRect(wx-6,wy+48,60,8);}
  win(175,240);win(315,240);win(175,320);
  // flower boxes
  [[175,284],[315,284]].forEach(([bx,by])=>{x.fillStyle='#7a4a1e';x.fillRect(bx-6,by+44,60,10);
    for(let i=0;i<4;i++){x.fillStyle=['#e5533c','#f2994a','#e05a9a','#f2c94c'][i];x.beginPath();x.arc(bx+6+i*12,by+42,5,0,7);x.fill();}});
  // bushes
  x.fillStyle='#4e8a3a';[130,395].forEach(bx=>{x.beginPath();x.arc(bx,378,20,0,7);x.arc(bx+18,382,14,0,7);x.fill();});
  // path
  x.fillStyle='#d9c49a';x.beginPath();x.moveTo(250,380);x.lineTo(310,380);x.lineTo(360,512);x.lineTo(215,512);x.closePath();x.fill();
  // fence
  x.fillStyle='#fff';for(let fx=0;fx<512;fx+=26){if(fx>130&&fx<410)continue;
    x.fillRect(fx,392,10,50);x.beginPath();x.moveTo(fx-2,392);x.lineTo(fx+5,382);x.lineTo(fx+12,392);x.fill();}
  x.fillRect(0,404,120,8);x.fillRect(420,404,92,8);
  // woman
  const cx0=100;
  // shadow
  x.fillStyle='rgba(0,0,0,.15)';x.beginPath();x.ellipse(cx0+35,492,55,12,0,0,7);x.fill();
  // legs
  x.fillStyle='#4a5a8a';x.fillRect(cx0+15,410,14,75);x.fillRect(cx0+40,410,14,75);
  x.fillStyle='#7a4a2b';x.fillRect(cx0+12,480,20,12);x.fillRect(cx0+37,480,20,12);
  // dress
  g=x.createLinearGradient(0,300,0,420);g.addColorStop(0,'#e05a9a');g.addColorStop(1,'#c2417c');
  x.fillStyle=g;x.beginPath();x.moveTo(cx0+12,320);x.lineTo(cx0+58,320);x.lineTo(cx0+78,415);x.lineTo(cx0-8,415);x.closePath();x.fill();
  // arms
  x.strokeStyle='#f3c6a5';x.lineWidth=11;x.lineCap='round';
  // right arm raised holding signs
  x.beginPath();x.moveTo(cx0+52,330);x.lineTo(cx0+75,300);x.lineTo(cx0+95,270);x.stroke();
  // left arm holds second sign lower
  x.beginPath();x.moveTo(cx0+18,330);x.lineTo(cx0-5,300);x.lineTo(cx0-25,285);x.stroke();
  // neck & head
  x.fillStyle='#f3c6a5';x.fillRect(cx0+29,305,12,18);
  x.beginPath();x.arc(cx0+35,285,26,0,7);x.fill();
  // hair
  x.fillStyle='#6b4423';x.beginPath();x.arc(cx0+35,278,28,Math.PI*0.95,Math.PI*2.05);x.fill();
  x.beginPath();x.arc(cx0+10,290,10,0,7);x.arc(cx0+60,290,10,0,7);x.fill();
  // face
  x.fillStyle='#3b2a1a';x.beginPath();x.arc(cx0+27,283,3,0,7);x.arc(cx0+43,283,3,0,7);x.fill();
  x.strokeStyle='#c0392b';x.lineWidth=3;x.lineCap='round';
  x.beginPath();x.arc(cx0+35,292,8,0.15*Math.PI,0.85*Math.PI);x.stroke();
  x.fillStyle='#e58ba0';x.beginPath();x.arc(cx0+20,293,5,0,7);x.arc(cx0+50,293,5,0,7);x.fill();
  // signs on posts she holds
  function sign(sx,sy,txt,w,h,rot){
    x.save();x.translate(sx,sy);x.rotate(rot);
    x.fillStyle='#8a5a2b';x.fillRect(-3,0,6,60);
    x.fillStyle='#fffbe8';x.strokeStyle='#c9a24a';x.lineWidth=3;
    x.beginPath();x.rect(-w/2,-h,w,h);x.fill();x.stroke();
    x.fillStyle='#c0392b';x.font='bold 24px Georgia';x.textAlign='center';x.textBaseline='middle';
    x.fillText(txt,0,-h/2);x.restore();}
  sign(cx0+95,270,'BUY',76,40,-0.5);
  sign(cx0-25,285,'RENT',86,40,0.35);
}
</script>