async function render(stage){
  stage.innerHTML='';
  const W=512,H=512;
  const c=document.createElement('canvas');
  c.width=W;c.height=H;c.style.width='100%';c.style.height='100%';c.style.display='block';
  stage.appendChild(c);
  const ctx=c.getContext('2d');
  let s=987654321;
  const rnd=()=>{s=(s^(s<<13))>>>0;s=(s^(s>>>17))>>>0;s=(s^(s<<5))>>>0;return s/4294967296;};
  const R=(a,b)=>a+rnd()*(b-a);
  const TAU=Math.PI*2;
  const grad=(g,x0,y0,x1,y1,stops)=>{const gr=g.createLinearGradient(x0,y0,x1,y1);for(const [o,col] of stops)gr.addColorStop(o,col);return gr;};
  const rad=(g,x,y,r0,r1,stops)=>{const gr=g.createRadialGradient(x,y,r0,x,y,r1);for(const [o,col] of stops)gr.addColorStop(o,col);return gr;};
  const E=(g,x,y,rx,ry,rot)=>{g.beginPath();g.ellipse(x,y,rx,ry,rot||0,0,TAU);};
  const P=(g,pts)=>{g.beginPath();g.moveTo(pts[0][0],pts[0][1]);for(let i=1;i<pts.length;i++)g.lineTo(pts[i][0],pts[i][1]);g.closePath();};
  const noise=()=>{const n=document.createElement('canvas');n.width=n.height=96;const g=n.getContext('2d');const im=g.createImageData(96,96);for(let i=0;i<im.data.length;i+=4){const v=170+rnd()*85;im.data[i]=v;im.data[i+1]=v;im.data[i+2]=v;im.data[i+3]=18+rnd()*28;}g.putImageData(im,0,0);return n;};

  // sky
  ctx.fillStyle=grad(ctx,0,0,0,270,[[0,'#bcdcf0'],[.55,'#e9f0e8'],[1,'#f6e6c8']]);
  ctx.fillRect(0,0,W,270);
  ctx.fillStyle=rad(ctx,92,62,5,120,[[0,'rgba(255,250,220,.85)'],[1,'rgba(255,250,220,0)']]);
  ctx.fillRect(0,0,W,H);
  for(let i=0;i<5;i++){ctx.fillStyle=`rgba(255,255,255,${R(.12,.25)})`;E(ctx,R(250,480),R(35,105),R(35,70),R(8,16),R(-.2,.2));ctx.fill();}

  // distant treeline
  ctx.save();ctx.filter='blur(2px)';ctx.fillStyle='#6f8b5d';
  P(ctx,[[0,252],[45,232],[90,246],[140,224],[205,250],[260,228],[330,252],[395,230],[455,250],[512,236],[512,300],[0,300]]);ctx.fill();ctx.restore();

  // ground
  ctx.fillStyle=grad(ctx,0,250,0,H,[[0,'#a9b76d'],[.45,'#7f9452'],[1,'#4f6039']]);
  ctx.fillRect(0,250,W,H-250);
  ctx.globalAlpha=.16;ctx.fillStyle=ctx.createPattern(noise(),'repeat');ctx.fillRect(0,250,W,H-250);ctx.globalAlpha=1;

  function tree(g,x,base,s,front){
    g.save();g.translate(x,base);g.scale(s,s);
    g.fillStyle=grad(g,-10,-190,18,0,[[0,'#6b4a2f'],[1,'#3d2a1c']]);
    P(g,[[-9,0],[-6,-70],[-12,-150],[4,-160],[10,-75],[7,0]]);g.fill();
    const cols=front?['#2f5b31','#3f7439','#578c46']:['#587a45','#6b8c4f','#7f9c5b'];
    for(let i=0;i<26;i++){
      const a=R(0,TAU),r=R(20,105);
      const cx=Math.cos(a)*r, cy=-150+Math.sin(a)*r*.62+R(-18,18);
      g.fillStyle=cols[i%3];g.globalAlpha=R(.55,.9);
      E(g,cx,cy,R(22,48),R(18,38),R(-.5,.5));g.fill();
    }
    g.globalAlpha=1;g.fillStyle='rgba(255,240,190,.18)';
    for(let i=0;i<10;i++){E(g,R(-70,60),R(-210,-100),R(12,26),R(8,18),R(-.4,.4));g.fill();}
    g.restore();
  }
  tree(ctx,62,286,1.05,false);tree(ctx,151,274,.82,false);tree(ctx,250,282,.95,false);tree(ctx,452,280,1.12,false);tree(ctx,515,292,1.25,false);

  // dinosaur sculpture in offscreen for textured skin
  const dc=document.createElement('canvas');dc.width=W;dc.height=H;const d=dc.getContext('2d');
  const dino=g=>{
    P(g,[[300,325],[282,432],[332,432],[330,335]]);g.fill();
    P(g,[[362,322],[356,432],[408,432],[394,328]]);g.fill();
    P(g,[[268,292],[205,318],[145,362],[112,398],[168,378],[232,348],[302,326]]);g.fill();
    E(g,332,298,90,58,-.06);g.fill();
    P(g,[[360,272],[392,226],[404,168],[424,118],[448,94],[474,90],[492,104],[486,126],[466,142],[444,136],[432,158],[420,208],[398,262],[382,296]]);g.fill();
    P(g,[[278,338],[256,438],[306,438],[316,348]]);g.fill();
    P(g,[[348,338],[342,438],[392,438],[390,348]]);g.fill();
  };
  d.fillStyle=grad(d,250,80,440,445,[[0,'#55914d'],[.42,'#2f6f3c'],[1,'#0c371f']]);
  dino(d);
  d.globalCompositeOperation='source-atop';
  d.fillStyle=rad(d,365,245,10,190,[[0,'rgba(190,230,170,.38)'],[1,'rgba(190,230,170,0)']]);d.fillRect(0,0,W,H);
  d.fillStyle=grad(d,250,430,430,80,[[0,'rgba(0,20,10,.42)'],[1,'rgba(0,20,10,0)']]);d.fillRect(0,0,W,H);
  for(let i=0;i<1500;i++){d.fillStyle=rnd()<.5?`rgba(8,35,18,${R(.08,.28)})`:`rgba(150,210,140,${R(.05,.18)})`;d.fillRect(R(100,505),R(75,445),R(.7,2.8),R(.7,2.8));}
  for(let i=0;i<230;i++){d.strokeStyle=`rgba(5,25,14,${R(.12,.32)})`;d.lineWidth=R(.6,1.6);d.beginPath();d.arc(R(130,490),R(90,440),R(2,7),R(0,TAU),R(.5,2.4));d.stroke();}
  for(let i=0;i<22;i++){d.fillStyle=`rgba(10,40,20,${R(.08,.18)})`;E(d,R(150,480),R(150,430),R(12,34),R(6,16),R(-1,1));d.fill();}
  d.globalCompositeOperation='source-over';
  d.lineWidth=3;d.strokeStyle='rgba(6,24,14,.45)';d.beginPath();
  E(d,332,298,90,58,-.06);d.stroke();
  P(d,[[360,272],[392,226],[404,168],[424,118],[448,94],[474,90],[492,104],[486,126],[466,142],[444,136],[432,158],[420,208],[398,262],[382,296]]);d.stroke();

  ctx.save();ctx.filter='blur(8px)';ctx.fillStyle='rgba(15,25,15,.38)';E(ctx,332,438,155,26,0);ctx.fill();ctx.restore();
  ctx.drawImage(dc,0,0);

  // foreground framing trees
  tree(ctx,18,360,1.35,true);tree(ctx,500,350,1.45,true);

  // dappled light and shadow on lower scene
  ctx.save();ctx.beginPath();ctx.rect(0,235,W,H-235);ctx.clip();
  ctx.globalCompositeOperation='multiply';
  for(let i=0;i<190;i++){ctx.fillStyle=`rgba(35,55,30,${R(.05,.14)})`;E(ctx,R(0,W),R(245,H),R(10,48),R(4,15),R(-.6,.6));ctx.fill();}
  ctx.globalCompositeOperation='screen';
  for(let i=0;i<230;i++){ctx.fillStyle=`rgba(255,238,180,${R(.08,.22)})`;E(ctx,R(0,W),R(245,H),R(5,26),R(3,10),R(-.6,.6));ctx.fill();}
  ctx.restore();ctx.globalCompositeOperation='source-over';

  // pristine white bird, foreground, offscreen for clean plumage
  const bc=document.createElement('canvas');bc.width=W;bc.height=H;const b=bc.getContext('2d');
  b.lineCap='round';b.lineJoin='round';
  b.strokeStyle='#2e3134';b.lineWidth=5;
  b.beginPath();b.moveTo(172,398);b.lineTo(158,466);b.moveTo(202,400);b.lineTo(216,462);b.stroke();
  b.lineWidth=3;b.beginPath();b.moveTo(158,466);b.lineTo(142,472);b.moveTo(158,466);b.lineTo(168,476);b.moveTo(216,462);b.lineTo(232,468);b.moveTo(216,462);b.lineTo(224,474);b.stroke();
  // tail plumes
  for(let i=0;i<7;i++){b.strokeStyle=i%2?'#f7fbfc':'#dbe4e8';b.lineWidth=R(4,8);b.beginPath();b.moveTo(145,355+i*5);b.bezierCurveTo(100,370+i*8,70,405+i*7,45,440+i*5);b.stroke();}
  b.fillStyle=grad(b,120,300,260,420,[[0,'#ffffff'],[.62,'#f4f8fa'],[1,'#cfd9de']]);
  E(b,190,360,73,51,-.12);b.fill();
  // wing and feather detail
  b.fillStyle=grad(b,145,320,255,410,[[0,'#ffffff'],[.55,'#e8eef1'],[1,'#b9c6cc']]);
  P(b,[[150,328],[238,318],[266,360],[228,408],[160,402],[132,366]]);b.fill();
  b.strokeStyle='rgba(120,140,150,.35)';b.lineWidth=1.4;
  for(let i=0;i<8;i++){b.beginPath();b.moveTo(150+i*12,330+i*7);b.quadraticCurveTo(205+i*8,350+i*8,238-i*3,392-i*6);b.stroke();}
  b.strokeStyle='rgba(255,255,255,.9)';b.lineWidth=2;
  for(let i=0;i<6;i++){b.beginPath();b.moveTo(158+i*13,336+i*8);b.quadraticCurveTo(205+i*9,354+i*8,232-i*4,388-i*6);b.stroke();}
  // soft neck shadow then white neck
  b.strokeStyle='rgba(105,125,135,.20)';
  b.beginPath();b.moveTo(238,338);b.bezierCurveTo(278,300,252,250,276,190);b.lineWidth=30;b.stroke();
  b.strokeStyle=grad(b,225,345,300,165,[[0,'#ffffff'],[.58,'#f7fafb'],[1,'#d8e1e6']]);
  b.beginPath();b.moveTo(236,340);b.bezierCurveTo(276,302,250,250,274,192);b.lineWidth=25;b.stroke();
  b.beginPath();b.moveTo(268,246);b.bezierCurveTo(258,220,268,200,282,184);b.lineWidth=17;b.stroke();
  // head, beak, eye, crest
  b.fillStyle=grad(b,270,160,305,195,[[0,'#ffffff'],[1,'#dfe7eb']]);E(b,286,176,17,13,-.18);b.fill();
  b.fillStyle=grad(b,300,170,355,190,[[0,'#f6c453'],[1,'#d98a2b']]);P(b,[[300,171],[356,184],[300,189]]);b.fill();
  b.fillStyle='#15181a';b.beginPath();b.arc(290,173,2.4,0,TAU);b.fill();
  b.strokeStyle='rgba(255,255,255,.95)';b.lineWidth=2;
  for(let i=0;i<5;i++){b.beginPath();b.moveTo(276,168);b.quadraticCurveTo(252+i*4,150+i*8,238+i*5,132+i*10);b.stroke();}
  b.globalCompositeOperation='source-atop';
  b.fillStyle=grad(b,110,250,280,480,[[0,'rgba(255,255,255,0)'],[1,'rgba(95,115,128,.20)']]);b.fillRect(0,0,W,H);
  for(let i=0;i<700;i++){b.fillStyle=rnd()<.7?`rgba(120,140,150,${R(.03,.10)})`:`rgba(255,255,255,${R(.05,.16)})`;b.fillRect(R(40,360),R(120,480),R(.5,1.8),R(.5,1.8));}
  b.globalCompositeOperation='source-over';

  ctx.save();ctx.filter='blur(7px)';ctx.fillStyle='rgba(20,30,18,.34)';E(ctx,188,470,96,17,0);ctx.fill();ctx.restore();
  ctx.drawImage(bc,0,0);

  // subtle dapple on bird
  ctx.save();ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.35;
  for(let i=0;i<90;i++){ctx.fillStyle=rnd()<.5?'rgba(255,246,200,.25)':'rgba(70,90,60,.18)';E(ctx,R(60,330),R(150,480),R(3,12),R(2,7),R(-.5,.5));ctx.fill();}
  ctx.restore();ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';

  // foreground grass
  for(let i=0;i<150;i++){const x=R(0,W),y=R(430,H),len=R(8,42);ctx.strokeStyle=rnd()<.5?`rgba(45,70,38,${R(.35,.7)})`:`rgba(190,210,130,${R(.25,.55)})`;ctx.lineWidth=R(.7,2);ctx.beginPath();ctx.moveTo(x,y+20);ctx.quadraticCurveTo(x+R(-6,6),y-len*.5,x+R(-12,12),y-len);ctx.stroke();}

  // grain and vignette
  ctx.globalCompositeOperation='overlay';ctx.globalAlpha=.10;ctx.fillStyle=ctx.createPattern(noise(),'repeat');ctx.fillRect(0,0,W,H);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
  ctx.fillStyle=rad(ctx,W/2,H/2,H*.35,H*.78,[[0,'rgba(0,0,0,0)'],[1,'rgba(20,25,15,.22)']]);ctx.fillRect(0,0,W,H);
}