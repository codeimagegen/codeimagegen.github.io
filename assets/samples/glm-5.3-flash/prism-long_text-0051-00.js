<canvas id="c" width="512" height="512"></canvas>
<script>
async function render(stage) {
  stage.style.width='512px'; stage.style.height='512px';
  const cv=document.createElement('canvas'); cv.width=512; cv.height=512;
  cv.style.width='100%'; cv.style.height='100%'; cv.style.display='block';
  stage.appendChild(cv);
  const x=cv.getContext('2d');
  const R=(a,b)=>a+Math.random()*(b-a);

  // sky
  const sky=x.createLinearGradient(0,0,0,512);
  sky.addColorStop(0,'#3f8fd8'); sky.addColorStop(.6,'#8fc4ea'); sky.addColorStop(1,'#d9edf5');
  x.fillStyle=sky; x.fillRect(0,0,512,512);
  // sun glow
  const sg=x.createRadialGradient(400,90,5,400,90,160);
  sg.addColorStop(0,'rgba(255,255,240,.95)'); sg.addColorStop(.3,'rgba(255,250,220,.35)'); sg.addColorStop(1,'rgba(255,250,220,0)');
  x.fillStyle=sg; x.fillRect(240,0,272,260);

  // clouds
  for(let i=0;i<6;i++){
    const cx=R(0,512),cy=R(20,140),w=R(40,110);
    x.fillStyle='rgba(255,255,255,'+R(.15,.35)+')';
    for(let j=0;j<5;j++){x.beginPath();x.ellipse(cx+j*w/4-R(5,15),cy+R(-6,6),R(15,35),R(6,12),0,0,7);x.fill();}
  }

  // distant skyline
  function distant(){
    let px=0;
    while(px<512){
      const w=R(18,45),h=R(30,90),base=340;
      x.fillStyle='rgba(160,185,205,'+R(.5,.8)+')';
      x.fillRect(px,base-h,w,h);
      x.fillStyle='rgba(200,220,235,.4)';
      for(let wy=base-h+5;wy<base-4;wy+=8)for(let wx=px+3;wx<px+w-4;wx+=7)if(Math.random()<.5)x.fillRect(wx,wy,3,4);
      px+=w+R(2,10);
    }
  }
  distant();

  // mid skyline silhouettes
  x.fillStyle='rgba(110,140,165,.75)';
  let px=0;
  while(px<512){const w=R(25,60),h=R(60,150);x.fillRect(px,370-h,w,h);px+=w+R(3,12);}

  function tower(bx, bw, top, seed){
    const rnd=(()=>{let s=seed;return()=>{s=(s*16807)%2147483647;return s/2147483647;}})();
    const bh=512-top;
    // glass body
    const g=x.createLinearGradient(bx,0,bx+bw,0);
    g.addColorStop(0,'#6b7f8f'); g.addColorStop(.25,'#b8d4e6'); g.addColorStop(.5,'#e8f4fb'); g.addColorStop(.75,'#9cc0d8'); g.addColorStop(1,'#5a6e80');
    x.fillStyle=g; x.fillRect(bx,top,bw,bh);
    // window grid
    x.fillStyle='rgba(255,255,255,.35)';
    for(let wy=top+8;wy<500;wy+=14) for(let wx=bx+4;wx<bx+bw-4;wx+=10) x.fillRect(wx,wy,7,7);
    // reflections of sun
    const r1=x.createLinearGradient(bx,0,bx+bw,0);
    r1.addColorStop(.6,'rgba(255,255,230,0)');r1.addColorStop(.72,'rgba(255,255,230,.5)');r1.addColorStop(.8,'rgba(255,255,230,0)');
    x.fillStyle=r1; x.fillRect(bx,top,bw,bh);
    // balconies + greenery
    for(let by=top+20;by<495;by+=26){
      // slab
      x.fillStyle='rgba(200,215,225,.9)';
      x.fillRect(bx-4,by,bw+8,5);
      // cascading foliage
      const tiers=2+Math.floor(rnd()*2);
      for(let t=0;t<=tiers;t++){
        const gy=by+ t*7;
        const leaves=Math.floor(bw/14)+2;
        for(let l=0;l<leaves;l++){
          const gx=bx-2+rnd()*(bw+4);
          const gr=x.createRadialGradient(gx,gy+4,1,gx,gy+4,9);
          const shade=45+rnd()*40;
          gr.addColorStop(0,'hsl('+(90+rnd()*30)+','+(50+rnd()*20)+'%,'+shade+'%)');
          gr.addColorStop(1,'hsla('+(95+rnd()*25)+',55%,'+(shade-18)+'%,0)');
          x.fillStyle=gr;
          x.beginPath(); x.ellipse(gx,gy+4+rnd()*3,4+rnd()*4,6+rnd()*4,rnd(),0,7); x.fill();
        }
      }
      // railing
      x.strokeStyle='rgba(240,245,250,.7)'; x.lineWidth=1;
      x.strokeRect(bx-4,by-2,bw+8,7);
    }
    // crown
    x.fillStyle='rgba(230,240,248,.95)';
    x.fillRect(bx-2,top-6,bw+4,8);
  }

  // main towers
  tower(150,110,60,12345);
  tower(300,80,180,98765);
  tower(40,70,260,55555);

  // ground park
  const gr=x.createLinearGradient(0,470,0,512);
  gr.addColorStop(0,'#3f7a3a'); gr.addColorStop(1,'#2a5c2c');
  x.fillStyle=gr; x.fillRect(0,468,512,44);
  // winding paths
  x.strokeStyle='rgba(230,220,195,.9)'; x.lineWidth=3;
  x.beginPath(); x.moveTo(0,500);
  x.bezierCurveTo(150,485,300,510,512,488); x.stroke();
  x.beginPath(); x.moveTo(0,486);
  x.bezierCurveTo(200,505,350,480,512,500); x.stroke();
  // foreground trees
  for(let i=0;i<16;i++){
    const tx=R(0,512), ty=R(470,510), s=R(8,20);
    const tg=x.createRadialGradient(tx,ty-s,1,tx,ty-s,s*1.4);
    tg.addColorStop(0,'hsl(100,45%,'+(30+R(0,20))+'%)');
    tg.addColorStop(1,'hsla(110,50%,15%,0)');
    x.fillStyle=tg;
    x.beginPath(); x.ellipse(tx,ty-s,s,s*.8,0,0,7); x.fill();
    x.fillStyle='rgba(40,30,20,.8)';
    x.fillRect(tx-1.5,ty-s,3,s);
  }
  // atmospheric haze
  const hz=x.createLinearGradient(0,300,0,420);
  hz.addColorStop(0,'rgba(220,235,245,0)'); hz.addColorStop(1,'rgba(220,235,245,.45)');
  x.fillStyle=hz; x.fillRect(0,300,512,120);
  // subtle vignette
  const vg=x.createRadialGradient(256,256,180,256,256,380);
  vg.addColorStop(0,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(20,40,60,.25)');
  x.fillStyle=vg; x.fillRect(0,0,512,512);
}
</script>