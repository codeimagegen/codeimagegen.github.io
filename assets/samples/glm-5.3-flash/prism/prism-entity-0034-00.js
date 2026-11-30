<style>
  #stage-wrap{width:512px;height:512px;position:relative;overflow:hidden;background:#000;font-family:Georgia,serif}
</style>
<div id="stage-wrap"></div>
<script>
async function render(stage){
  const W=512,H=512;
  const cv=document.createElement('canvas');cv.width=W;cv.height=H;
  const c=cv.getContext('2d');
  stage.appendChild(cv);
  cv.style.width='512px';cv.style.height='512px';

  // ---------- background ----------
  let g=c.createRadialGradient(256,150,20,256,180,340);
  g.addColorStop(0,'#2a1a3e');g.addColorStop(.5,'#150d24');g.addColorStop(1,'#050308');
  c.fillStyle=g;c.fillRect(0,0,W,H);

  // haze floor
  g=c.createLinearGradient(0,380,0,H);
  g.addColorStop(0,'rgba(30,15,45,0)');g.addColorStop(1,'#1a0f26');
  c.fillStyle=g;c.fillRect(0,380,W,H-380);

  // ---------- light beams ----------
  function beam(x,topW,botW,color,a){
    c.save();c.globalCompositeOperation='screen';
    const gr=c.createLinearGradient(x,0,x,H);
    gr.addColorStop(0,color);gr.addColorStop(1,'rgba(0,0,0,0)');
    c.globalAlpha=a;c.fillStyle=gr;
    c.beginPath();c.moveTo(x-topW,0);c.lineTo(x+topW,0);
    c.lineTo(x+botW,H);c.lineTo(x-botW,H);c.closePath();c.fill();
    c.restore();
  }
  beam(120,6,150,'rgba(255,120,180,0.30)',1);
  beam(256,8,190,'rgba(160,150,255,0.26)',1);
  beam(400,6,160,'rgba(90,180,255,0.28)',1);
  beam(300,4,110,'rgba(255,200,120,0.18)',1);

  // light sources at top
  [[120,'#ff6fae'],[256,'#9a8cff'],[400,'#5ab4ff']].forEach(([x,col])=>{
    const rg=c.createRadialGradient(x,-10,0,x,-10,60);
    rg.addColorStop(0,col);rg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=rg;c.beginPath();c.arc(x,-10,60,0,7);c.fill();
  });

  // ---------- audience bokeh ----------
  for(let i=0;i<60;i++){
    const x=Math.random()*W,y=430+Math.random()*80;
    const r=2+Math.random()*5;
    const rg=c.createRadialGradient(x,y,0,x,y,r);
    const hue=Math.random()<.5?'255,190,120':'120,180,255';
    rg.addColorStop(0,`rgba(${hue},0.28)`);rg.addColorStop(1,'rgba(0,0,0,0)');
    c.fillStyle=rg;c.beginPath();c.arc(x,y,r,0,7);c.fill();
  }

  // ---------- drummer (background, dimmer silhouette) ----------
  c.save();c.globalAlpha=0.85;
  const dx=392,dy=350;
  // back glow behind drummer
  let rg=c.createRadialGradient(dx,dy-40,0,dx,dy-40,120);
  rg.addColorStop(0,'rgba(255,140,90,0.18)');rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg;c.beginPath();c.arc(dx,dy-40,120,0,7);c.fill();

  // drum kit
  c.fillStyle='#241826';
  c.strokeStyle='#3a2740';c.lineWidth=3;
  // bass drum
  c.beginPath();c.ellipse(dx,dy+38,46,34,0,0,7);c.fill();c.stroke();
  c.beginPath();c.ellipse(dx,dy+38,46,34,0,0,7);c.strokeStyle='#c98a4a';c.lineWidth=2;c.globalAlpha=.35;c.stroke();c.globalAlpha=.85;
  // toms + snare
  function drum(x,y,w,h){
    c.fillStyle='#2a1b2e';
    c.beginPath();c.ellipse(x,y,w,h,0,0,7);c.fill();
    c.strokeStyle='rgba(210,140,80,0.4)';c.lineWidth=2;c.stroke();
    c.fillStyle='#1a1120';
    c.beginPath();c.ellipse(x,y-2,w,h*0.5,0,0,7);c.fill();
  }
  drum(dx-52,dy-14,20,7);  // rack tom
  drum(dx+18,dy-10,24,8);  // floor tom
  drum(dx-30,dy+18,22,7);  // snare
  // cymbals
  function cym(x,y,w){
    c.fillStyle='#4a3a28';
    c.beginPath();c.ellipse(x,y,w,5,-0.12,0,7);c.fill();
    c.strokeStyle='rgba(255,200,130,0.45)';c.lineWidth=1.5;
    c.beginPath();c.ellipse(x,y,w,5,-0.12,0,Math.PI);c.stroke();
  }
  cym(dx-78,dy-42,30); // hi-hat
  cym(dx+52,dy-52,34); // crash
  cym(dx+62,dy-16,28); // ride
  // stands
  c.strokeStyle='#332230';c.lineWidth=3;
  [[dx-78,dy-42],[dx+52,dy-52],[dx+62,dy-16]].forEach(([x,y])=>{
    c.beginPath();c.moveTo(x,dy+55);c.lineTo(x,y+4);c.stroke();
  });
  // drummer figure
  c.fillStyle='#120a18';
  c.beginPath();c.arc(dx-8,dy-46,15,0,7);c.fill();            // head
  c.beginPath();c.moveTo(dx-28,dy+30);                         // torso
  c.bezierCurveTo(dx-30,dy-20,dx-14,dy-32,dx+2,dy-30);
  c.bezierCurveTo(dx+18,dy-28,dx+22,dy+8,dx+20,dy+32);c.closePath();c.fill();
  // arms + sticks
  c.strokeStyle='#120a18';c.lineWidth=9;c.lineCap='round';
  c.beginPath();c.moveTo(dx-14,dy-22);c.lineTo(dx-58,dy-40);c.stroke();
  c.beginPath();c.moveTo(dx+10,dy-20);c.lineTo(dx+46,dy-48);c.stroke();
  c.strokeStyle='#c9a06a';c.lineWidth=3;
  c.beginPath();c.moveTo(dx-58,dy-40);c.lineTo(dx-80,dy-48);c.stroke();
  c.beginPath();c.moveTo(dx+46,dy-48);c.lineTo(dx+62,dy-62);c.stroke();
  c.restore();

  // ---------- singer (foreground, backlit rim-lit silhouette) ----------
  const sx=190,sy=330; // feet ~ y=470
  // warm glow behind
  rg=c.createRadialGradient(sx,250,0,sx,260,200);
  rg.addColorStop(0,'rgba(255,190,130,0.22)');rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg;c.beginPath();c.arc(sx,260,200,0,7);c.fill();

  function bodyPath(){
    c.beginPath();
    c.moveTo(sx-30,470);                               // left foot
    c.lineTo(sx-26,420);                               // left leg
    c.lineTo(sx-24,380);
    c.bezierCurveTo(sx-30,350,sx-30,320,sx-22,300);    // torso left
    c.bezierCurveTo(sx-18,270,sx-14,258,sx-6,252);     // neck left
    c.quadraticCurveTo(sx-10,238,sx+2,236);            // head
    c.arc(sx+2,226,13,-1.6,2.4,false);                 // head top (hair swept)
    c.quadraticCurveTo(sx+18,240,sx+14,254);           // face/jaw
    c.lineTo(sx+18,262);                               // neck right
    c.bezierCurveTo(sx+30,276,sx+36,300,sx+34,330);    // torso right
    c.lineTo(sx+32,392);
    c.lineTo(sx+36,470);
    c.closePath();
  }
  c.fillStyle='#0d0712';bodyPath();c.fill();

  // rim light: warm stroke on right side
  c.save();c.clip();
  c.strokeStyle='rgba(255,190,120,0.85)';c.lineWidth=3;c.filter='blur(1px)';
  c.beginPath();
  c.moveTo(sx+14,254);c.lineTo(sx+18,262);
  c.bezierCurveTo(sx+30,276,sx+36,300,sx+34,330);
  c.lineTo(sx+32,392);c.lineTo(sx+36,470);
  c.stroke();
  c.strokeStyle='rgba(255,170,110,0.5)';c.lineWidth=2;
  c.beginPath();c.arc(sx+2,226,13,-1.6,2.4,false);c.stroke();
  c.filter='none';c.restore();

  // hair highlight
  c.strokeStyle='rgba(255,200,140,0.35)';c.lineWidth=2;
  c.beginPath();c.arc(sx+2,226,11,-2.6,-0.6,false);c.stroke();

  // ---------- acoustic guitar ----------
  c.save();
  c.translate(sx+4,350);c.rotate(-0.12);
  // body
  const bodyG=c.createLinearGradient(-30,-40,30,40);
  bodyG.addColorStop(0,'#7a4a22');bodyG.addColorStop(.5,'#5b3418');bodyG.addColorStop(1,'#3d2110');
  c.fillStyle=bodyG;
  c.beginPath();
  c.moveTo(-16,-38);
  c.bezierCurveTo(-42,-30,-46,6,-30,18);
  c.bezierCurveTo(-40,42,-14,56,4,48);
  c.bezierCurveTo(28,58,44,38,36,16);
  c.bezierCurveTo(50,2,44,-26,24,-32);
  c.bezierCurveTo(14,-42,-6,-44,-16,-38);
  c.closePath();c.fill();
  // waist shading
  c.strokeStyle='rgba(0,0,0,0.35)';c.lineWidth=2;
  c.beginPath();c.moveTo(-28,-4);c.quadraticCurveTo(-14,4,-30,14);c.stroke();
  // sound hole
  const hole=c.createRadialGradient(-2,4,1,-2,4,14);
  hole.addColorStop(0,'#000');hole.addColorStop(1,'#2a1508');
  c.fillStyle=hole;c.beginPath();c.arc(-2,4,12,0,7);c.fill();
  c.strokeStyle='rgba(230,190,140,0.6)';c.lineWidth=1.5;
  c.beginPath();c.arc(-2,4,13.5,0,7);c.stroke();
  // bridge
  c.fillStyle='#241105';c.fillRect(6,18,16,6);
  // neck
  const ng=c.createLinearGradient(0,0,0,0);
  c.fillStyle='#5a3a1e';
  c.save();c.translate(-10,-36);c.rotate(0.06);
  c.fillRect(-6,-92,12,96);
  c.fillStyle='#2b190c';c.fillRect(-6,-92,4,96); // fretboard
  c.strokeStyle='rgba(220,220,220,0.55)';c.lineWidth=1;
  for(let i=0;i<7;i++){const y=-92+i*14;
    c.beginPath();c.moveTo(-2,y);c.lineTo(6,y);c.stroke();}
  // strings
  c.strokeStyle='rgba(235,235,235,0.7)';
  for(let i=0;i<4;i++){c.beginPath();c.moveTo(-5+i*3.4,-92);c.lineTo(-5+i*3.4,4);c.stroke();}
  // headstock
  c.fillStyle='#3a2410';c.fillRect(-7,-106,14,16);
  c.restore();
  c.restore();

  // strumming arm (over guitar)
  c.strokeStyle='#0d0712';c.lineWidth=13;c.lineCap='round';
  c.beginPath();c.moveTo(sx+26,290);c.quadraticCurveTo(sx+48,330,sx+16,368);c.stroke();
  // fretting arm
  c.beginPath();c.moveTo(sx-18,288);c.quadraticCurveTo(sx-42,310,sx-40,330);c.stroke();
  c.strokeStyle='rgba(255,190,120,0.4)';c.lineWidth=1.5;
  c.beginPath();c.moveTo(sx+30,292);c.quadraticCurveTo(sx+52,330,sx+22,366);c.stroke();

  // ---------- mic + stand ----------
  c.strokeStyle='#1a1420';c.lineWidth=4;
  c.beginPath();c.moveTo(sx+64,470);c.lineTo(sx+58,300);c.stroke();
  c.beginPath();c.moveTo(sx+58,300);c.lineTo(sx+40,286);c.stroke();
  // mic
  c.fillStyle='#111';c.beginPath();c.arc(sx+36,284,7,0,7);c.fill();
  c.strokeStyle='rgba(255,200,140,0.5)';c.lineWidth=1;
  c.beginPath();c.arc(sx+36,284,7.5,0,7);c.stroke();
  // mic glow
  rg=c.createRadialGradient(sx+36,284,0,sx+36,284,26);
  rg.addColorStop(0,'rgba(255,220,170,0.25)');rg.addColorStop(1,'rgba(0,0,0,0)');
  c.fillStyle=rg;c.beginPath();c.arc(sx+36,284,26,0,7);c.fill();

  // ---------- reflections on floor ----------
  c.save();c.globalAlpha=0.18;c.scale(1,-0.35);c.translate(0,-2*470);
  c.fillStyle='#0d0712';bodyPath();c.fill();
  c.restore();

  // ---------- grain + vignette ----------
  const img=c.getImageData(0,0,W,H),d=img.data;
  for(let i=0;i<d.length;i+=4){
    const n=(Math.random()-0.5)*14;
    d[i]+=n;d[i+1]+=n;d[i+2]+=n;
  }
  c.putImageData(img,0,0);
  const vg=c.createRadialGradient(256,256,140,256,256,360);
  vg.addColorStop(0,'rgba(0,0,0,0)');vg.addColorStop(1,'rgba(0,0,0,0.55)');
  c.fillStyle=vg;c.fillRect(0,0,W,H);
}
render(document.getElementById('stage-wrap'));
</script>