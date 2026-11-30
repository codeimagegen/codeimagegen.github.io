async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = 'width:100%;height:100%;display:block';
  stage.style.cssText += ';overflow:hidden;background:#ddd';
  stage.appendChild(canvas);
  const c = canvas.getContext('2d');
  c.scale(2, 2);
  let seed = 742913;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rnd() * (b - a);
  const line = (x1, y1, x2, y2, color, w = 1) => {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = w; c.stroke();
  };
  const ellipse = (x, y, rx, ry, color) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };
  const path = (points, color, width) => {
    c.beginPath(); c.moveTo(...points[0]);
    points.slice(1).forEach(p => c.lineTo(...p));
    c.strokeStyle = color; c.lineWidth = width;
    c.lineJoin = 'round'; c.lineCap = 'round'; c.stroke();
  };

  // Soft, irregular plaster.
  let g = c.createLinearGradient(0, 0, 512, 470);
  g.addColorStop(0, '#f3f2e9');
  g.addColorStop(.5, '#e7e7dd');
  g.addColorStop(1, '#caccc3');
  c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 15000; i++) {
    const x = rnd() * 512, y = rnd() * 450;
    const gray = rnd() > .5 ? '255,255,245' : '86,88,77';
    c.fillStyle = `rgba(${gray},${range(.015, .085)})`;
    c.fillRect(x, y, range(.25, 2.3), range(.25, 1.4));
  }
  for (let i = 0; i < 270; i++) {
    const x = rnd() * 512, y = rnd() * 450;
    const r = range(3, 35);
    g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(76,78,61,${range(.015, .065)})`);
    g.addColorStop(1, 'rgba(76,78,61,0)');
    c.fillStyle = g; c.fillRect(x-r, y-r, r*2, r*2);
  }
  // Runoff, dirt at the wall's base, and chipped paint.
  for (let i = 0; i < 150; i++) {
    const x = range(285, 512), y = range(25, 435);
    c.strokeStyle = `rgba(80,78,66,${range(.025, .095)})`;
    c.lineWidth = range(.25, 2.2);
    c.beginPath(); c.moveTo(x, y);
    c.bezierCurveTo(x-2, y+12, x+2, y+24, x+range(-3, 3), y+range(15, 95)); c.stroke();
  }
  for (let i = 0; i < 1800; i++) {
    const x = rnd() * 512, y = 442 - Math.pow(rnd(), 3) * 87;
    ellipse(x, y, range(.2, 2.6), range(.2, 1.3), `rgba(65,68,55,${range(.02, .18)})`);
  }
  path([[468, 0], [466, 53], [471, 86], [468, 113], [475, 145], [474, 165]], 'rgba(99,99,86,.2)', .65);
  path([[0, 237], [22, 239], [34, 234], [50, 237]], 'rgba(90,91,78,.19)', .7);

  // Stone pavement.
  g = c.createLinearGradient(0, 440, 0, 512);
  g.addColorStop(0, '#a5a69a'); g.addColorStop(1, '#babbaf');
  c.fillStyle = g; c.fillRect(0, 441, 512, 71);
  line(0, 442, 512, 442, '#7e8375', 2);
  path([[0, 484], [168, 480], [330, 484], [512, 480]], '#8e9387', .8);
  line(96, 443, 54, 512, '#8d9285', .7);
  line(343, 443, 368, 512, '#8e9386', .8);
  for (let i = 0; i < 5500; i++) {
    c.fillStyle = rnd() > .5 ? 'rgba(255,255,240,.12)' : 'rgba(54,58,48,.1)';
    c.fillRect(rnd()*512, range(445,512), range(.3,1.6), range(.3,1));
  }

  // Deep doorway and chalky surround.
  c.shadowColor = 'rgba(32,35,25,.25)'; c.shadowBlur = 8; c.shadowOffsetX = 5;
  c.fillStyle = '#b6b9a9'; c.fillRect(61, 25, 223, 423);
  c.shadowColor = 'transparent'; c.shadowBlur = 0; c.shadowOffsetX = 0;
  c.fillStyle = '#eeeee4'; c.fillRect(56, 18, 13, 426);
  c.fillRect(56, 17, 225, 13);
  c.fillStyle = '#d8dccf'; c.fillRect(274, 27, 12, 418);
  line(58, 22, 58, 440, '#f9f8ee', 2);
  line(283, 31, 283, 442, '#b3b8a8', 1);
  c.fillStyle = '#183f22'; c.fillRect(69, 30, 205, 410);
  c.fillStyle = '#11552b'; c.fillRect(73, 33, 197, 405);
  line(76, 35, 76, 434, '#598849', 2);
  line(267, 35, 267, 438, '#0b3d20', 3);

  // Saturated green painted timber.
  g = c.createLinearGradient(77, 0, 264, 0);
  g.addColorStop(0, '#158c36'); g.addColorStop(.33, '#199943');
  g.addColorStop(.76, '#13833a'); g.addColorStop(1, '#0a6b2e');
  c.fillStyle = g; c.fillRect(79, 37, 185, 398);
  const panel = (x, y, w, h) => {
    c.fillStyle = '#0d582b'; c.fillRect(x, y, w, h);
    c.fillStyle = '#39a04a';
    c.beginPath(); c.moveTo(x, y+h); c.lineTo(x+6, y+h-6);
    c.lineTo(x+w-6, y+h-6); c.lineTo(x+w, y+h); c.fill();
    c.fillStyle = '#268e3c';
    c.beginPath(); c.moveTo(x+w,y); c.lineTo(x+w-6,y+6);
    c.lineTo(x+w-6,y+h-6); c.lineTo(x+w,y+h); c.fill();
    g = c.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,'#08712c'); g.addColorStop(.45,'#158a36'); g.addColorStop(1,'#147b32');
    c.fillStyle = g; c.fillRect(x+7,y+7,w-14,h-14);
    line(x+8,y+8,x+w-8,y+8,'rgba(0,44,16,.5)',1.4);
    line(x+8,y+8,x+8,y+h-8,'rgba(1,42,19,.5)',1.2);
    line(x,y+h+1,x+w,y+h+1,'rgba(87,177,85,.55)',1);
  };
  panel(94, 55, 66, 163); panel(180, 55, 66, 163);
  panel(94, 244, 66, 166); panel(180, 244, 66, 166);
  for (let i=0;i<1500;i++) {
    const x=range(81,262), y=range(39,434);
    line(x,y,x+range(-.3,.3),y+range(.4,8),rnd()>.5?'rgba(112,178,93,.07)':'rgba(0,47,19,.065)',range(.2,.7));
  }
  for(let i=0;i<110;i++) {
    const x=range(80,263), y=range(406,435);
    c.fillStyle=`rgba(93,105,53,${range(.1,.4)})`;
    c.fillRect(x,y,range(.3,3),range(.3,1.8));
  }
  // A small old brass latch.
  c.fillStyle = '#264b2a'; c.fillRect(249,224,9,28);
  c.fillStyle = '#7b8053'; c.fillRect(249,224,7,24);
  ellipse(252,234,5.4,5.6,'#36432b');
  g = c.createRadialGradient(250,231,0,252,234,5);
  g.addColorStop(0,'#d0c189'); g.addColorStop(.45,'#9b9362'); g.addColorStop(1,'#494e31');
  ellipse(252,234,4.7,4.7,g);
  ellipse(252,244,1.1,1.7,'#263627');
  // Worn doorstep.
  c.fillStyle='#858d79'; c.fillRect(66,438,211,7);
  c.fillStyle='#b4b7a4'; c.fillRect(60,445,224,8);
  line(61,445,282,445,'#d0d0bc',1.3);
  line(60,453,284,453,'rgba(54,62,46,.5)',1.7);
  for(let i=0;i<250;i++){
    c.fillStyle='rgba(46,52,42,.13)';
    c.fillRect(range(62,282),range(445,453),range(.3,3),.7);
  }

  // Bicycle's cast shadow.
  c.save();
  c.filter='blur(5px)';
  ellipse(345,477,157,7,'rgba(24,28,22,.25)');
  c.globalAlpha=.12;
  c.strokeStyle='#263222'; c.lineWidth=8;
  [253,439].forEach(x=>{c.beginPath();c.ellipse(x+8,413,65,63,0,0,Math.PI*2);c.stroke();});
  path([[261,413],[315,340],[350,417],[261,413],[403,336],[350,417]],'#263222',7);
  c.restore();

  const back={x:250,y:405,r:68}, front={x:438,y:405,r:68};
  const wheel = ({x,y,r}) => {
    c.beginPath(); c.arc(x,y,r,0,Math.PI*2);
    c.strokeStyle='#20221e'; c.lineWidth=8; c.stroke();
    c.beginPath(); c.arc(x,y,r+1.8,0,Math.PI*2);
    c.strokeStyle='#42443c'; c.lineWidth=1.1; c.stroke();
    c.beginPath(); c.arc(x,y,r-4.5,0,Math.PI*2);
    c.strokeStyle='#a1a397'; c.lineWidth=2; c.stroke();
    c.beginPath(); c.arc(x,y,r-6.2,0,Math.PI*2);
    c.strokeStyle='#494e45'; c.lineWidth=.8; c.stroke();
    for(let i=0;i<32;i++){
      const a=i*Math.PI*2/32;
      const b=a+(i%2?.28:-.28);
      line(x+Math.cos(b)*6,y+Math.sin(b)*6,x+Math.cos(a)*(r-6),y+Math.sin(a)*(r-6),'rgba(76,80,72,.72)',.6);
      if(i%3===0)line(x+Math.cos(a)*(r+2),y+Math.sin(a)*(r+2),x+Math.cos(a+.016)*(r+3),y+Math.sin(a+.016)*(r+3),'#606055',.6);
    }
    ellipse(x,y,5,5,'#787c70');
    ellipse(x,y,2.8,2.8,'#292d27');
    const a=4.95;
    line(x+Math.cos(a)*(r-6),y+Math.sin(a)*(r-6),x+Math.cos(a)*(r-12),y+Math.sin(a)*(r-12),'#555a51',2);
  };
  wheel(back); wheel(front);

  // Rear mudguard, luggage rack and chain on the far side.
  c.beginPath();c.arc(250,405,74,Math.PI*1.02,Math.PI*1.95);
  c.strokeStyle='#30362e';c.lineWidth=3.5;c.stroke();
  c.beginPath();c.arc(250,405,75,Math.PI*1.08,Math.PI*1.85);
  c.strokeStyle='#707366';c.lineWidth=.75;c.stroke();
  line(250,405,205,347,'#42473e',1.4);
  path([[204,333],[283,333],[292,338],[210,338]],'#30362e',3);
  line(218,337,250,405,'#41483d',2);
  line(282,337,250,405,'#343c32',1.8);
  line(208,334,279,334,'#929486',.6);
  ellipse(201,347,3,5,'#3d2520');
  ellipse(200,346,1.5,3,'#a33e28');
  path([[250,401],[340,397],[348,417],[250,411],[250,401]],'#393b2e',2.5);
  line(256,401,334,397,'#959282',.6);
  line(257,412,339,418,'#737264',.6);

  const tube=(a,b,w=6)=>{
    line(...a,...b,'#151d18',w+1.2);
    line(a[0]-.65,a[1]-.65,b[0]-.65,b[1]-.65,'#2d352d',w-1);
    line(a[0]-1,a[1]-1,b[0]-1,b[1]-1,'#687060',.85);
  };
  const rear=[250,405], seat=[308,331], crank=[342,408], head=[398,325], lowHead=[405,345];
  tube(rear,seat,3.1);tube(rear,crank,3.2);
  tube(seat,crank,6);
  tube(seat,head,6.1);
  tube(crank,lowHead,6.5);
  tube(head,lowHead,7.2);
  line(304,333,306,321,'#777d70',4);
  line(305,333,307,321,'#c0c1af',1);
  // Curved steel fork.
  c.beginPath();c.moveTo(404,343);c.bezierCurveTo(414,366,421,392,438,405);
  c.strokeStyle='#172019';c.lineWidth=5;c.stroke();
  c.beginPath();c.moveTo(405,345);c.bezierCurveTo(416,367,423,391,438,403);
  c.strokeStyle='#727a69';c.lineWidth=1;c.stroke();
  path([[400,345],[418,390],[436,406]],'#29332a',2.3);
  ellipse(438,405,4,3.6,'#989d8b'); ellipse(438,405,1.7,1.7,'#313b30');
  ellipse(250,405,3.4,3.4,'#b2b4a2');

  // Chainring, cranks and flat pedals.
  ellipse(342,408,16.7,16.7,'#222a23');
  c.beginPath();c.arc(342,408,14,0,Math.PI*2);c.strokeStyle='#858777';c.lineWidth=2.5;c.stroke();
  for(let i=0;i<5;i++){
    const a=i*Math.PI*2/5;
    line(342,408,342+Math.cos(a)*13,408+Math.sin(a)*13,'#7f8373',2);
  }
  ellipse(342,408,5,5,'#949687');
  line(342,408,359,429,'#252c24',4);
  line(342,407,359,428,'#9a9d8c',1.5);
  c.fillStyle='#1e251e';c.fillRect(350,427,21,6);
  line(352,428,369,428,'#727767',1);
  c.fillStyle='#9c8b4f';c.fillRect(354,430,11,1.5);
  line(342,408,328,387,'#555e50',3);
  c.fillStyle='#232b23';c.fillRect(318,384,18,5);

  // Supple, scuffed black leather saddle.
  line(297,320,318,320,'#626859',2);
  c.beginPath();c.moveTo(282,311);
  c.bezierCurveTo(288,307,303,308,311,311);
  c.bezierCurveTo(317,313,324,312,328,314);
  c.bezierCurveTo(331,318,317,321,307,321);
  c.lineTo(286,319);c.bezierCurveTo(282,318,280,314,282,311);
  g=c.createLinearGradient(0,308,0,322);
  g.addColorStop(0,'#555043');g.addColorStop(.35,'#302e26');g.addColorStop(1,'#161d17');
  c.fillStyle=g;c.fill();
  c.beginPath();c.moveTo(285,311);c.bezierCurveTo(299,308,309,315,326,315);
  c.strokeStyle='#81725a';c.lineWidth=.85;c.stroke();
  for(let i=0;i<45;i++){
    line(range(286,310),range(311,317),range(290,315),range(312,317),'rgba(154,131,94,.13)',.4);
  }
  [287,294,303].forEach(x=>ellipse(x,318,1, .7,'#85816b'));

  // Upright black handlebars with rubbed metal stem.
  tube([398,326],[392,303],4);
  path([[392,304],[392,294],[403,289]],'#a4a898',3.7);
  path([[392,304],[392,294],[403,289]],'#444d40',1.3);
  c.beginPath();c.moveTo(384,291);c.bezierCurveTo(391,296,399,290,404,286);
  c.bezierCurveTo(409,282,418,285,423,289);
  c.strokeStyle='#283229';c.lineWidth=4;c.stroke();
  path([[377,288],[387,292]],'#161e19',6);
  path([[415,286],[429,290]],'#141c17',6);
  line(416,284.5,428,288,'#626659',.85);
  line(378,286,385,288.5,'#555e50',.8);
  path([[418,292],[412,301],[405,300]],'#858b7b',1.7);
  // Bowed brake cables.
  c.beginPath();c.moveTo(415,295);
  c.bezierCurveTo(437,324,418,340,407,352);
  c.strokeStyle='#343e32';c.lineWidth=1;c.stroke();
  c.beginPath();c.moveTo(383,292);
  c.bezierCurveTo(371,310,392,328,398,331);
  c.bezierCurveTo(370,345,335,338,308,340);
  c.strokeStyle='#3c4538';c.lineWidth=.9;c.stroke();
  line(399,350,411,348,'#858b77',2);
  line(300,344,313,342,'#868c79',1.8);
  // Paint wear and small fittings.
  [[309,334],[399,328],[342,405]].forEach(([x,y])=>ellipse(x,y,1.3,1.3,'#a3a591'));
  line(357,337,373,335,'#7d8571',1.2);
  line(328,373,330,379,'#898877',.7);
  path([[348,416],[371,462],[365,464]],'#333d30',2.4);
  line(348,416,369,460,'#7b816e',.7);
  ellipse(367,465,5,1.3,'rgba(35,42,30,.35)');

  // Subtle photographic grain unifies the scene.
  const img=c.getImageData(0,0,1024,1024);
  const d=img.data;
  for(let i=0;i<d.length;i+=4){
    const n=(rnd()-.5)*5;
    d[i]=Math.max(0,Math.min(255,d[i]+n));
    d[i+1]=Math.max(0,Math.min(255,d[i+1]+n));
    d[i+2]=Math.max(0,Math.min(255,d[i+2]+n));
  }
  c.putImageData(img,0,0);
}