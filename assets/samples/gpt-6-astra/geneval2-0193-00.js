async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#d9e2dc";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 314159;
  const rnd = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const ellipse = (x,y,rx,ry,fill,rotation=0) => {
    c.beginPath(); c.ellipse(x,y,rx,ry,rotation,0,Math.PI*2);
    c.fillStyle=fill; c.fill();
  };
  const path = (points, stroke, width) => {
    c.beginPath(); points(c); c.strokeStyle=stroke; c.lineWidth=width;
    c.lineCap="round"; c.lineJoin="round"; c.stroke();
  };
  const gradient = (x,y,r,inner,outer) => {
    const g=c.createRadialGradient(x-r*.25,y-r*.35,1,x,y,r);
    g.addColorStop(0,inner); g.addColorStop(1,outer); return g;
  };

  let g=c.createLinearGradient(0,0,0,512);
  g.addColorStop(0,"#bacdd3"); g.addColorStop(.36,"#e4e6d8");
  g.addColorStop(.53,"#b4bca0"); g.addColorStop(.56,"#9eaaa0");
  g.addColorStop(1,"#d0c8ad");
  c.fillStyle=g; c.fillRect(0,0,512,512);

  // Distant, softly lit wetland.
  c.save(); c.filter="blur(9px)";
  for(let i=0;i<85;i++){
    let x=rnd()*560-20,y=185+rnd()*65;
    ellipse(x,y,12+rnd()*40,13+rnd()*34,
      `rgba(${71+Math.floor(rnd()*45)},${94+Math.floor(rnd()*40)},${65+Math.floor(rnd()*35)},.35)`);
  }
  c.restore();
  g=c.createLinearGradient(0,240,0,512);
  g.addColorStop(0,"rgba(171,190,181,.88)");
  g.addColorStop(.5,"rgba(202,208,187,.85)");
  g.addColorStop(1,"#a6a28a");
  c.fillStyle=g; c.fillRect(0,253,512,259);
  for(let i=0;i<1050;i++){
    const y=258+rnd()*254,x=rnd()*512;
    c.strokeStyle=rnd()>.5?"rgba(249,247,219,.19)":"rgba(73,96,85,.12)";
    c.lineWidth=.3+rnd()*.7;
    c.beginPath();c.moveTo(x,y);c.lineTo(x+3+rnd()*28,y);c.stroke();
  }
  // Marsh bank at left.
  c.beginPath();c.moveTo(0,355);c.bezierCurveTo(72,351,147,382,187,428);
  c.bezierCurveTo(235,472,174,490,226,512);c.lineTo(0,512);c.closePath();
  g=c.createLinearGradient(0,355,160,512);
  g.addColorStop(0,"#a1a283");g.addColorStop(1,"#777b5e");
  c.fillStyle=g;c.fill();
  for(let i=0;i<1050;i++){
    let x=rnd()*210,y=369+rnd()*143;
    if(x>150+(y-420)*.65)continue;
    ellipse(x,y,.5+rnd()*2,.3+rnd()*.8,rnd()>.5?"#b2ad8a":"#75765b");
  }
  function ripple(x,y,r){
    c.save();c.strokeStyle="rgba(235,236,209,.5)";c.lineWidth=.8;
    c.beginPath();c.ellipse(x,y,r,r*.11,0,0,Math.PI*2);c.stroke();
    c.strokeStyle="rgba(79,100,87,.2)";
    c.beginPath();c.ellipse(x,y+2,r*.77,r*.075,0,0,Math.PI*2);c.stroke();c.restore();
  }

  const birds=[
    {x:246,y:292,h:172,foot:416,s:.96},
    {x:294,y:269,h:151,foot:398,s:.91},
    {x:345,y:294,h:184,foot:427,s:1},
    {x:397,y:270,h:155,foot:404,s:.94},
    {x:457,y:293,h:176,foot:431,s:1}
  ];
  // Broken reflections.
  birds.forEach(b=>{
    c.save();c.globalAlpha=.1;
    ellipse(b.x,b.foot+25,18,35,"#bc7470",-.08);
    path(p=>{p.moveTo(b.x-10,b.foot+14);p.bezierCurveTo(b.x-33,b.foot+52,b.x-18,487,b.x-30,504)},
      "#d07870",7);
    c.restore();ripple(b.x,b.foot,28);
  });

  function flamingo(b){
    const {x,y,h,foot,s}=b;
    // Long coral legs, one slightly bent.
    path(p=>{p.moveTo(x-6,y+9);p.lineTo(x-7,y+57);p.lineTo(x-11,foot-2)},
      "#9b6054",2.3*s);
    path(p=>{p.moveTo(x+5,y+9);p.lineTo(x+10,y+65);p.lineTo(x+5,foot)},
      "#b97865",2.2*s);
    path(p=>{p.moveTo(x-6.5,y+13);p.lineTo(x-7.5,y+55);p.lineTo(x-11.5,foot-3)},
      "#e2aa91",.65);
    ellipse(x-7,y+57,1.8,2.5,"#a36a5c");
    ellipse(x+10,y+65,1.8,2.4,"#a36a5c");
    for(const [fx,fy] of [[x-11,foot-2],[x+5,foot]]){
      path(p=>{p.moveTo(fx,fy-2);p.lineTo(fx-6,fy+2);p.moveTo(fx,fy);p.lineTo(fx+6,fy+2)},
        "#876c59",1.3);
    }
    // Tail feathers.
    c.beginPath();c.moveTo(x+17,y-7);c.lineTo(x+34*s,y+6);
    c.lineTo(x+16,y+13);c.closePath();c.fillStyle="#bb6664";c.fill();
    // Rounded torso.
    ellipse(x,y,27*s,17*s,gradient(x-3,y-4,31,"#ffcfb9","#cc7775"),.13);
    // S-shaped neck, sweeping up from breast.
    const hx=x-21*s;
    const neck=p=>{
      p.moveTo(x-19*s,y+3);
      p.bezierCurveTo(x-40*s,y-14,x-38*s,y-37,x-28*s,y-55);
      p.bezierCurveTo(x-12*s,y-79,x-7*s,h+12,hx,h+1);
    };
    path(neck,"#bd726c",10*s);
    let ng=c.createLinearGradient(x-42,0,x-6,0);
    ng.addColorStop(0,"#e69d8f");ng.addColorStop(.45,"#ffd2ba");ng.addColorStop(1,"#ea9a90");
    path(neck,ng,8*s);
    path(p=>{
      p.moveTo(x-22*s,y-1);
      p.bezierCurveTo(x-39*s,y-17,x-36*s,y-37,x-25*s,y-56);
    },"rgba(255,221,198,.65)",2*s);
    // Layered scapular and wing feathers.
    ellipse(x+4,y-1,20*s,12*s,"#eea08e",.2);
    for(let i=0;i<45;i++){
      const a=rnd()*Math.PI*2,rr=Math.sqrt(rnd());
      let fx=x+4+Math.cos(a)*19*s*rr,fy=y-2+Math.sin(a)*10*s*rr;
      path(p=>{p.moveTo(fx-5,fy-3);p.quadraticCurveTo(fx+1,fy+3,fx+7,fy+3)},
        i%3===0?"rgba(168,74,75,.33)":"rgba(255,211,186,.6)",.65+rnd()*.7);
    }
    path(p=>{p.moveTo(x-7,y+10);p.quadraticCurveTo(x+10,y+19,x+26,y+7)},
      "rgba(170,81,80,.45)",1.2);
    // Head and characteristic angled black-tipped bill.
    ellipse(hx,h,9*s,7.5*s,gradient(hx-2,h-2,11,"#ffdcc3","#e69c90"),.18);
    c.beginPath();c.moveTo(hx-6,h-2);c.quadraticCurveTo(hx-16,h-4,hx-18,h+3);
    c.lineTo(hx-16,h+11);c.quadraticCurveTo(hx-12,h+13,hx-11,h+7);
    c.lineTo(hx-5,h+3);c.closePath();c.fillStyle="#efe0c8";c.fill();
    c.beginPath();c.moveTo(hx-18,h+3);c.quadraticCurveTo(hx-19,h+10,hx-15,h+13);
    c.quadraticCurveTo(hx-11,h+11,hx-11,h+6);c.closePath();c.fillStyle="#303330";c.fill();
    path(p=>{p.moveTo(hx-16,h+1);p.lineTo(hx-14,h+7)},"#8b8273",.55);
    ellipse(hx-3,h-2,1.8,1.7,"#f4e5b9");
    ellipse(hx-3.3,h-2,0.85,1,"#292b24");
    ellipse(hx-3.6,h-2.5,.25,.25,"white");
  }
  birds.forEach(flamingo);

  // Pig, on the muddy bank to the left of all five birds.
  ellipse(100,410,77,12,"rgba(45,48,37,.23)");
  function pigLeg(x,y,lean,back){
    c.beginPath();c.moveTo(x-11,y);c.bezierCurveTo(x-12,y+17,x-6+lean,y+25,x-8+lean,y+39);
    c.lineTo(x+6+lean,y+40);c.bezierCurveTo(x+6+lean,y+25,x+12,y+8,x+9,y-1);c.closePath();
    let g=c.createLinearGradient(x-12,0,x+12,0);
    g.addColorStop(0,back?"#a47770":"#b7887d");g.addColorStop(.5,back?"#c29b8e":"#e5b9a5");g.addColorStop(1,"#ac7d71");
    c.fillStyle=g;c.fill();
    c.beginPath();c.moveTo(x-8+lean,y+35);c.lineTo(x+6+lean,y+35);c.lineTo(x+7+lean,y+41);
    c.quadraticCurveTo(x+lean,y+44,x-9+lean,y+41);c.closePath();c.fillStyle="#746058";c.fill();
    path(p=>{p.moveTo(x-1+lean,y+37);p.lineTo(x-2+lean,y+42)},"#463e37",1);
  }
  pigLeg(70,365,0,true);pigLeg(140,360,4,true);
  // Curled tail visible against the water.
  path(p=>{p.moveTo(166,331);p.bezierCurveTo(189,330,188,312,178,315);
    p.bezierCurveTo(168,319,180,330,185,321)},"#a97871",5);
  path(p=>{p.moveTo(166,329);p.bezierCurveTo(188,329,187,312,178,316);
    p.bezierCurveTo(171,319,180,327,184,321)},"#e4b4a4",2.6);
  ellipse(109,339,67,44,gradient(95,322,79,"#eed0b9","#b68477"),-.05);
  ellipse(134,341,35,35,"rgba(205,155,137,.18)");
  pigLeg(83,370,-3,false);pigLeg(148,367,-2,false);
  // Shoulder and jowl.
  ellipse(64,345,35,34,gradient(54,329,43,"#efd0bb","#bd897c"),-.22);
  // Far ear.
  c.beginPath();c.moveTo(61,318);c.quadraticCurveTo(54,290,40,296);
  c.quadraticCurveTo(39,314,47,328);c.closePath();c.fillStyle="#b4837a";c.fill();
  // Head tapers into broad snout.
  c.beginPath();c.moveTo(68,320);c.bezierCurveTo(49,312,34,324,27,339);
  c.bezierCurveTo(17,342,17,357,29,363);c.bezierCurveTo(42,373,65,368,77,354);
  c.bezierCurveTo(88,340,83,328,68,320);c.closePath();
  g=c.createLinearGradient(32,320,65,372);g.addColorStop(0,"#edc6b2");g.addColorStop(.5,"#dcb09d");g.addColorStop(1,"#ae7d71");
  c.fillStyle=g;c.fill();
  // Near floppy ear with a softly folded inner surface.
  c.beginPath();c.moveTo(77,328);c.bezierCurveTo(78,311,68,297,54,298);
  c.bezierCurveTo(50,306,52,321,61,333);c.quadraticCurveTo(67,337,77,328);
  c.fillStyle=gradient(64,308,26,"#e9bba9","#ac786f");c.fill();
  c.beginPath();c.moveTo(57,303);c.quadraticCurveTo(72,307,73,328);
  c.quadraticCurveTo(61,323,57,303);c.fillStyle="#c58c82";c.fill();
  path(p=>{p.moveTo(55,300);p.quadraticCurveTo(68,300,76,320)},"#f0cbb6",1.1);
  // Snout.
  ellipse(27,351,13,11,gradient(24,347,16,"#e4b4a5","#b77c73"),-.13);
  ellipse(22,349,2.5,3.3,"#83574f",.15);
  ellipse(30,350,2.2,3,"#926056",.1);
  path(p=>{p.moveTo(29,362);p.quadraticCurveTo(43,365,51,357)},"#8d6359",1);
  // Small glossy eye and brow.
  path(p=>{p.moveTo(43,333);p.quadraticCurveTo(48,329,53,333)},"#af8274",1.8);
  ellipse(48,335,3,2.3,"#704d44",-.15);
  ellipse(48.3,334.7,1.7,1.7,"#292925");
  ellipse(47.8,334.1,.65,.6,"#fff3dc");
  // Sparse bristles and subtle mottling.
  c.save();
  for(let i=0;i<420;i++){
    let x=45+rnd()*125,y=298+rnd()*83;
    if(((x-109)/65)**2+((y-339)/42)**2>1 || (x<83&&y<337))continue;
    c.strokeStyle=rnd()>.45?"rgba(255,231,204,.36)":"rgba(117,78,67,.13)";
    c.lineWidth=.45;
    c.beginPath();c.moveTo(x,y);c.lineTo(x-1-rnd()*2,y-2-rnd()*2);c.stroke();
  }
  c.restore();
  for(let i=0;i<35;i++){
    let x=72+rnd()*88,y=375+rnd()*25;
    if(rnd()>.6)ellipse(x,y,.5+rnd(),.4+rnd(),"rgba(102,86,62,.22)");
  }
  // Foreground grasses frame the animals without hiding them.
  for(let i=0;i<185;i++){
    const x=rnd()*512,y=454+rnd()*65;
    if(x>180&&x<480&&rnd()>.18)continue;
    const height=7+rnd()*29;
    path(p=>{p.moveTo(x,y);p.quadraticCurveTo(x-2,y-height*.55,x+(rnd()-.5)*15,y-height)},
      ["#777c57","#8f9270","#a8a581","#646e51"][Math.floor(rnd()*4)],.5+rnd()*.8);
  }
  // Fine natural grain and a restrained photographic vignette.
  const grain=document.createElement("canvas");grain.width=grain.height=1024;
  const gc=grain.getContext("2d"),im=gc.createImageData(1024,1024);
  for(let i=0;i<im.data.length;i+=4){
    let v=rnd()>.5?255:0;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=Math.floor(rnd()*9);
  }
  gc.putImageData(im,0,0);c.drawImage(grain,0,0,512,512);
  let vignette=c.createRadialGradient(258,260,155,256,256,365);
  vignette.addColorStop(0,"rgba(46,49,35,0)");vignette.addColorStop(1,"rgba(46,49,35,.17)");
  c.fillStyle=vignette;c.fillRect(0,0,512,512);
}