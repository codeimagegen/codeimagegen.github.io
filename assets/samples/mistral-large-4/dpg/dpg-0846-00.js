async function render(stage){
  stage.innerHTML='';
  stage.style.background='#030104';
  const W=512,H=512;
  const c=document.createElement('canvas');
  c.width=W;c.height=H;
  c.style.width=W+'px';c.style.height=H+'px';c.style.display='block';
  stage.appendChild(c);
  const ctx=c.getContext('2d');
  const TAU=Math.PI*2;
  let s=1847>>>0;
  const rand=()=>{s^=s<<13;s>>>=0;s^=s>>17;s^=s<<5;s>>>=0;return s/4294967296;};

  const n=document.createElement('canvas');n.width=n.height=128;
  const nx=n.getContext('2d');const id=nx.createImageData(128,128);
  for(let i=0;i<id.data.length;i+=4){const v=90+rand()*165|0;id.data[i]=v;id.data[i+1]=v;id.data[i+2]=v;id.data[i+3]=255;}
  nx.putImageData(id,0,0);
  const noise=ctx.createPattern(n,'repeat');

  const bg=ctx.createRadialGradient(256,218,42,256,256,335);
  bg.addColorStop(0,'#2b1231');bg.addColorStop(.42,'#170a1e');bg.addColorStop(1,'#050208');
  ctx.fillStyle=bg;ctx.fillRect(0,0,W,H);

  ctx.save();
  for(let i=0;i<10;i++){
    const y=-50+i*66+rand()*24;
    const g=ctx.createLinearGradient(0,y-34,0,y+58);
    g.addColorStop(0,'rgba(0,0,0,0)');
    g.addColorStop(.45,'rgba(0,0,0,'+(0.22+rand()*0.22)+')');
    g.addColorStop(.75,'rgba(126,72,138,0.045)');
    g.addColorStop(1,'rgba(0,0,0,0)');
    ctx.fillStyle=g;
    ctx.beginPath();ctx.moveTo(-30,y);
    for(let x=-30;x<=W+30;x+=58){ctx.quadraticCurveTo(x+29,y+16+rand()*26,x+58,y+5+rand()*34);}
    ctx.lineTo(W+30,H+30);ctx.lineTo(-30,H+30);ctx.closePath();ctx.fill();
  }
  ctx.restore();

  const sheen=ctx.createLinearGradient(0,0,W,H);
  sheen.addColorStop(0,'rgba(255,190,232,0.065)');sheen.addColorStop(.42,'rgba(0,0,0,0)');sheen.addColorStop(1,'rgba(126,178,255,0.055)');
  ctx.fillStyle=sheen;ctx.fillRect(0,0,W,H);
  ctx.globalAlpha=.055;ctx.fillStyle=noise;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;

  function rosette(x,y,r,rot,col,lw){
    ctx.save();ctx.translate(x,y);ctx.rotate(rot);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';
    for(let k=0;k<6;k++){ctx.rotate(TAU/6);ctx.beginPath();ctx.ellipse(0,-r*.62,r*.30,r*.70,0,0,TAU);ctx.stroke();}
    ctx.beginPath();ctx.arc(0,0,r*.20,0,TAU);ctx.fillStyle=col;ctx.fill();ctx.restore();
  }
  function leaf(x,y,len,ang,col,lw){
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(0,0);ctx.quadraticCurveTo(len*.48,-len*.30,len,0);ctx.quadraticCurveTo(len*.48,len*.30,0,0);ctx.stroke();
    ctx.beginPath();ctx.moveTo(len*.14,0);ctx.lineTo(len*.88,0);ctx.stroke();ctx.restore();
  }
  function scroll(x,y,r,ang,col,lw){
    ctx.save();ctx.translate(x,y);ctx.rotate(ang);ctx.strokeStyle=col;ctx.lineWidth=lw;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-r,0);ctx.bezierCurveTo(-r*.15,-r*1.05,r*.72,-r*.82,r*.92,0);ctx.bezierCurveTo(r*1.10,r*.82,r*.10,r*1.18,-r*.72,r*.55);ctx.stroke();
    ctx.beginPath();ctx.arc(-r*.72,r*.55,r*.22,0,TAU);ctx.stroke();ctx.restore();
  }
  function handlePath(){
    const p=new Path2D();
    p.moveTo(12,-10);
    p.bezierCurveTo(72,-15,132,-24,205,-27);
    p.bezierCurveTo(260,-30,304,-25,322,-17);
    p.bezierCurveTo(335,-9,335,9,322,17);
    p.bezierCurveTo(304,25,260,30,205,27);
    p.bezierCurveTo(132,24,72,15,12,10);
    p.closePath();return p;
  }

  function drawSpoon(i){
    const x=164+(i%2)*4, y=86+i*62, a=-0.105+i*0.006, L=325;
    ctx.save();ctx.translate(x,y);ctx.rotate(a);

    ctx.save();ctx.translate(9,13);
    ctx.fillStyle='rgba(0,0,0,0.40)';ctx.shadowColor='rgba(0,0,0,0.72)';ctx.shadowBlur=15;
    ctx.beginPath();ctx.ellipse(-10,0,52,38,0,0,TAU);ctx.fill();
    ctx.fill(handlePath());ctx.restore();

    const hg=ctx.createLinearGradient(0,-34,L,34);
    hg.addColorStop(0,'#4e5259');hg.addColorStop(.12,'#c7ccd3');hg.addColorStop(.30,'#ffffff');
    hg.addColorStop(.48,'#989ea7');hg.addColorStop(.66,'#e9edf2');hg.addColorStop(.85,'#747982');hg.addColorStop(1,'#3d4249');
    const hp=handlePath();
    ctx.fillStyle=hg;ctx.fill(hp);
    ctx.strokeStyle='rgba(18,20,24,0.9)';ctx.lineWidth=1.2;ctx.stroke(hp);

    ctx.save();ctx.clip(hp);
    ctx.globalAlpha=.10;ctx.fillStyle=noise;ctx.fillRect(-10,-42,L+20,84);ctx.globalAlpha=1;

    ctx.lineWidth=1.05;ctx.strokeStyle='rgba(17,19,23,0.78)';
    ctx.beginPath();ctx.moveTo(16,-8);ctx.bezierCurveTo(82,-13,142,-21,210,-24);ctx.bezierCurveTo(264,-27,304,-22,320,-15);ctx.stroke();
    ctx.beginPath();ctx.moveTo(16,8);ctx.bezierCurveTo(82,13,142,21,210,24);ctx.bezierCurveTo(264,27,304,22,320,15);ctx.stroke();
    ctx.lineWidth=.8;ctx.strokeStyle='rgba(255,255,255,0.52)';
    ctx.beginPath();ctx.moveTo(17,-9.6);ctx.bezierCurveTo(84,-14.5,144,-22.5,211,-25.5);ctx.bezierCurveTo(265,-28.5,305,-23.5,321,-16.5);ctx.stroke();
    ctx.beginPath();ctx.moveTo(17,9.6);ctx.bezierCurveTo(84,14.5,144,22.5,211,25.5);ctx.bezierCurveTo(265,28.5,305,23.5,321,16.5);ctx.stroke();

    for(const off of[-1,1]){
      ctx.lineWidth=.9;ctx.strokeStyle='rgba(24,27,32,0.55)';
      ctx.beginPath();
      for(let px=22;px<=318;px+=7){const yy=off*8+Math.sin(px*.045+i*.7)*3.2;px===22?ctx.moveTo(px,yy):ctx.lineTo(px,yy);}
      ctx.stroke();
      ctx.lineWidth=.55;ctx.strokeStyle='rgba(255,255,255,0.32)';
      ctx.beginPath();
      for(let px=22;px<=318;px+=7){const yy=off*8+Math.sin(px*.045+i*.7)*3.2+.7;px===22?ctx.moveTo(px,yy):ctx.lineTo(px,yy);}
      ctx.stroke();
    }

    const motifs=[[54,0,'shell',1.05],[104,0,'rosette',1],[154,-2,'leaf',.95],[204,2,'rosette',.9],[256,-1,'scroll',.95],[300,0,'shell',.82]];
    for(const [mx,my,type,sc] of motifs){
      if(type==='rosette'){
        rosette(mx,my+.8,6.4*sc,0,'rgba(255,255,255,0.42)',.75);
        rosette(mx,my,6.4*sc,0,'rgba(25,28,33,0.88)',1.0);
        leaf(mx-13,my+4,10,.45,'rgba(255,255,255,0.28)',.55);
        leaf(mx-13,my+3,10,.45,'rgba(25,28,33,0.62)',.75);
        leaf(mx+13,my+4,10,Math.PI-.45,'rgba(255,255,255,0.28)',.55);
        leaf(mx+13,my+3,10,Math.PI-.45,'rgba(25,28,33,0.62)',.75);
      }else if(type==='leaf'){
        leaf(mx,my+1,15*sc,0,'rgba(255,255,255,0.35)',.6);
        leaf(mx,my,15*sc,0,'rgba(25,28,33,0.72)',.9);
        scroll(mx+16,my+1,6*sc,Math.PI,'rgba(255,255,255,0.28)',.55);
        scroll(mx+16,my,6*sc,Math.PI,'rgba(25,28,33,0.62)',.8);
      }else{
        for(let k=-3;k<=3;k++){
          ctx.lineWidth=.7;ctx.strokeStyle='rgba(255,255,255,0.30)';
          ctx.beginPath();ctx.moveTo(mx-8,my+.8);ctx.lineTo(mx+10*sc,k*3.2*sc+.8);ctx.stroke();
          ctx.lineWidth=.9;ctx.strokeStyle='rgba(24,27,32,0.72)';
          ctx.beginPath();ctx.moveTo(mx-8,my);ctx.lineTo(mx+10*sc,k*3.2*sc);ctx.stroke();
        }
        ctx.beginPath();ctx.arc(mx-8,my,5.5*sc,0,TAU);ctx.strokeStyle='rgba(24,27,32,0.75)';ctx.lineWidth=.9;ctx.stroke();
      }
    }

    ctx.globalCompositeOperation='screen';
    const sg=ctx.createLinearGradient(0,-42,L,42);
    sg.addColorStop(0,'rgba(255,255,255,0)');sg.addColorStop(.30,'rgba(255,255,255,0.34)');sg.addColorStop(.48,'rgba(255,255,255,0.04)');sg.addColorStop(.70,'rgba(255,255,255,0.26)');sg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=sg;ctx.fillRect(-10,-42,L+20,84);
    ctx.globalCompositeOperation='source-over';
    ctx.restore();

    const og=ctx.createLinearGradient(-62,-36,28,38);
    og.addColorStop(0,'#43474e');og.addColorStop(.25,'#d6dbe1');og.addColorStop(.5,'#ffffff');og.addColorStop(.78,'#8f959e');og.addColorStop(1,'#3c4148');
    ctx.beginPath();ctx.ellipse(-10,0,50,36,0,0,TAU);ctx.fillStyle=og;ctx.fill();
    ctx.strokeStyle='rgba(16,18,22,0.9)';ctx.lineWidth=1.2;ctx.stroke();

    const inner=ctx.createRadialGradient(-10,-2,3,-10,0,45);
    inner.addColorStop(0,'#2e3239');inner.addColorStop(.34,'#6d737c');inner.addColorStop(.66,'#c6ccd4');inner.addColorStop(.90,'#ffffff');inner.addColorStop(1,'#767c86');
    ctx.beginPath();ctx.ellipse(-8,0,41,28,0,0,TAU);ctx.fillStyle=inner;ctx.fill();
    ctx.strokeStyle='rgba(14,16,20,0.68)';ctx.lineWidth=1;ctx.stroke();

    ctx.save();ctx.beginPath();ctx.ellipse(-8,0,38,25,0,0,TAU);ctx.clip();
    rosette(-8,1,5,0.35,'rgba(255,255,255,0.22)',.55);
    rosette(-8,0,5,0.35,'rgba(18,21,25,0.38)',.75);
    leaf(-24,8,12,-.5,'rgba(255,255,255,0.16)',.5);
    leaf(-24,7,12,-.5,'rgba(18,21,25,0.30)',.7);
    ctx.restore();

    ctx.lineWidth=1.5;ctx.strokeStyle='rgba(255,255,255,0.82)';
    ctx.beginPath();ctx.ellipse(-10,-1,47,33,0,Math.PI*.92,Math.PI*1.58);ctx.stroke();
    ctx.lineWidth=1;ctx.strokeStyle='rgba(255,255,255,0.42)';
    ctx.beginPath();ctx.ellipse(-8,2,35,22,0,Math.PI*.15,Math.PI*.55);ctx.stroke();

    ctx.globalCompositeOperation='screen';
    const bsp=ctx.createLinearGradient(-62,-34,16,34);
    bsp.addColorStop(0,'rgba(255,255,255,0)');bsp.addColorStop(.28,'rgba(255,255,255,0.42)');bsp.addColorStop(.55,'rgba(255,255,255,0.05)');bsp.addColorStop(.82,'rgba(190,210,255,0.22)');bsp.addColorStop(1,'rgba(255,255,255,0)');
    ctx.beginPath();ctx.ellipse(-10,0,50,36,0,0,TAU);ctx.fillStyle=bsp;ctx.fill();
    ctx.globalCompositeOperation='source-over';
    ctx.restore();
  }

  for(let i=0;i<6;i++)drawSpoon(i);

  const vig=ctx.createRadialGradient(256,252,175,256,256,365);
  vig.addColorStop(0,'rgba(0,0,0,0)');vig.addColorStop(1,'rgba(0,0,0,0.74)');
  ctx.fillStyle=vig;ctx.fillRect(0,0,W,H);
  const top=ctx.createLinearGradient(0,0,0,130);
  top.addColorStop(0,'rgba(255,255,255,0.10)');top.addColorStop(1,'rgba(255,255,255,0)');
  ctx.fillStyle=top;ctx.fillRect(0,0,W,130);
  ctx.globalAlpha=.035;ctx.fillStyle=noise;ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;
}