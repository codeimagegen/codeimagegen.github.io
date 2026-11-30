async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.width = canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const path = (d) => { const p = new Path2D(); p.addPath(new Path2D(d)); return p; };
  const rnd = (a, b) => a + Math.random() * (b - a);

  function ellipse(x, y, rx, ry, fill, stroke, lw = 1) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = lw; ctx.stroke(); }
  }
  function line(points, color, width, cap = 'round') {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.lineCap = cap; ctx.stroke();
  }

  // sky
  let sky = ctx.createLinearGradient(0, 0, 0, 325);
  sky.addColorStop(0, '#65b7df');
  sky.addColorStop(.48, '#bfe0e5');
  sky.addColorStop(1, '#f0d9a1');
  ctx.fillStyle = sky; ctx.fillRect(0, 0, W, H);

  // clouds
  ctx.globalAlpha = .43;
  for (const c of [[68,70,62],[173,53,46],[390,82,72],[456,54,44]]) {
    const [x,y,s] = c;
    ctx.fillStyle = '#fff5dc';
    ellipse(x, y, s*.42, s*.12, '#fff8e5');
    ellipse(x+s*.25, y-8, s*.29, s*.15, '#fff8e5');
    ellipse(x-s*.25, y+1, s*.25, s*.10, '#fff8e5');
  }
  ctx.globalAlpha = 1;

  // distant acacia silhouettes
  ctx.fillStyle = '#758b4a';
  ctx.fillRect(0, 273, W, 57);
  for (let i = 0; i < 19; i++) {
    let x = i * 31 + rnd(-12, 10), y = rnd(249, 282), s = rnd(.4, 1.05);
    ctx.fillStyle = '#627943';
    line([[x,y+28*s],[x+rnd(-3,3),y+3*s]], '#586c3e', 2*s);
    ellipse(x, y, 18*s, 6*s, '#607844');
    ellipse(x+10*s, y+3*s, 15*s, 6*s, '#607844');
    ellipse(x-9*s, y+5*s, 13*s, 5*s, '#607844');
  }

  // plain
  let grass = ctx.createLinearGradient(0, 295, 0, 512);
  grass.addColorStop(0, '#b9af59');
  grass.addColorStop(.38, '#d5bd59');
  grass.addColorStop(1, '#b79139');
  ctx.fillStyle = grass; ctx.fillRect(0, 295, W, 217);

  // grass texture
  for (let i = 0; i < 1100; i++) {
    const y = rnd(298, 512), x = rnd(0, W);
    const near = (y - 295) / 217;
    ctx.strokeStyle = Math.random() < .55 ? `rgba(88,91,31,${.08 + near*.16})` : `rgba(255,237,129,${.06 + near*.11})`;
    ctx.lineWidth = rnd(.3, 1.1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(-3, 3), y - rnd(1, 8) * near);
    ctx.stroke();
  }

  function zebra(x, y, s, flip = false) {
    const d = flip ? -1 : 1;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s * d, s);

    // shadow
    ellipse(4, 68, 59, 8, 'rgba(73,58,24,.22)');
    // legs behind
    const leg = (xx, h, bend) => {
      ctx.fillStyle = '#e4c63e';
      ctx.strokeStyle = '#8f7020'; ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(xx-5, 17); ctx.lineTo(xx-4+bend, h); ctx.lineTo(xx+4+bend, h);
      ctx.lineTo(xx+5, 17); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#503d22'; ctx.fillRect(xx-5+bend, h-2, 10, 4);
      line([[xx-3,26],[xx+bend-2,h-6]], '#9a7620', 2.4);
      line([[xx+3,39],[xx+bend+3,h-2]], '#9a7620', 2.3);
    };
    leg(-32, 66, -2); leg(29, 64, 2);

    // neck
    ctx.fillStyle = '#e9ca3d'; ctx.strokeStyle = '#8c6d1d'; ctx.lineWidth = 1.3;
    ctx.beginPath();
    ctx.moveTo(24, 4); ctx.quadraticCurveTo(33,-38,45,-50);
    ctx.lineTo(61,-46); ctx.quadraticCurveTo(49,-15,45,13);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // body
    ctx.beginPath();
    ctx.ellipse(-4, 5, 52, 28, -.06, 0, Math.PI*2);
    ctx.fillStyle = '#ebcd42'; ctx.fill(); ctx.stroke();

    // belly highlight
    ctx.globalAlpha=.22; ellipse(-8, 16, 39, 11, '#fff08a'); ctx.globalAlpha=1;

    // front legs
    leg(21, 67, 2); leg(40, 64, -2);

    // tail
    line([[-54,0],[-70,15],[-73,28]], '#9a7520', 2);
    line([[-73,27],[-77,33]], '#493b25', 4);

    // stripes on body, curved dark ochre
    ctx.strokeStyle = '#88631b'; ctx.lineWidth = 3.5;
    for (let i = -39; i <= 35; i += 11) {
      ctx.beginPath();
      ctx.moveTo(i, -19 + Math.abs(i)*.06);
      ctx.quadraticCurveTo(i-7, 1, i+1, 27-Math.abs(i)*.05);
      ctx.stroke();
    }
    ctx.strokeStyle = '#b1841e'; ctx.lineWidth = 1.4;
    for (let i = -34; i <= 31; i += 11) line([[i+4,-20],[i-2,24]], '#b1841e', 1.3);

    // mane
    for(let i=0;i<11;i++) {
      let yy=-37+i*4.5, xx=42-i*1.65;
      line([[xx,yy],[xx+5,yy-2]], '#514022', 2.2);
    }

    // head
    ctx.beginPath();
    ctx.moveTo(42,-49); ctx.quadraticCurveTo(56,-64,70,-54);
    ctx.quadraticCurveTo(77,-47,65,-37); ctx.lineTo(48,-39); ctx.closePath();
    ctx.fillStyle='#e7c83e'; ctx.fill(); ctx.strokeStyle='#84651b'; ctx.stroke();

    // muzzle
    ellipse(69,-46, 8, 6, '#b18a27', '#76591d', .8);
    ellipse(72,-47, 1.2, 1.2, '#33291a');
    // ears
    ctx.fillStyle='#e7c83e';
    ctx.beginPath(); ctx.moveTo(48,-57);ctx.lineTo(45,-70);ctx.lineTo(55,-59);ctx.closePath();ctx.fill();ctx.stroke();
    ctx.beginPath(); ctx.moveTo(57,-59);ctx.lineTo(61,-70);ctx.lineTo(65,-57);ctx.closePath();ctx.fill();ctx.stroke();

    // face stripes and eye
    line([[54,-60],[57,-39]], '#795a1b', 2.4);
    line([[62,-58],[65,-39]], '#795a1b', 2.2);
    ellipse(62,-53,2,2.2,'#1b1910');
    // neck bands
    for(let i=0;i<4;i++) line([[34+i*4,-29+i*1],[47+i*3,-23+i*2]], '#805f1b', 2.7);

    ctx.restore();
  }

  // five yellow zebras: distant herd then foreground pair
  zebra(104, 329, .48, false);
  zebra(190, 331, .53, true);
  zebra(286, 326, .57, false);
  zebra(370, 330, .49, true);
  zebra(237, 356, .82, false);

  function dog(x, y, s, flip=false) {
    const d = flip ? -1 : 1;
    ctx.save(); ctx.translate(x,y); ctx.scale(s*d,s);

    ellipse(0, 46, 45, 7, 'rgba(61,46,20,.24)');
    // rear legs
    const dogleg=(xx, yy, foot)=>{
      ctx.fillStyle='#d5aa31';ctx.strokeStyle='#745521';ctx.lineWidth=1.2;
      ctx.beginPath();ctx.moveTo(xx-6,4);ctx.lineTo(xx-5,yy);ctx.lineTo(xx+5,yy);ctx.lineTo(xx+6,4);ctx.closePath();ctx.fill();ctx.stroke();
      ellipse(xx+foot,yy,7,3,'#6b4b21');
    };
    dogleg(-21,43,-1); dogleg(25,42,1);
    // body
    ctx.beginPath();ctx.ellipse(0,1,36,20,-.1,0,Math.PI*2);
    ctx.fillStyle='#dcb43b';ctx.fill();ctx.strokeStyle='#715322';ctx.lineWidth=1.3;ctx.stroke();
    // chest
    ctx.globalAlpha=.3; ellipse(18,7,12,14,'#fff1a0');ctx.globalAlpha=1;
    // front legs
    dogleg(16,45,1); dogleg(29,43,2);
    // tail curved
    ctx.strokeStyle='#c3972d';ctx.lineWidth=6;ctx.lineCap='round';
    ctx.beginPath();ctx.moveTo(-32,-3);ctx.quadraticCurveTo(-51,-18,-43,-30);ctx.stroke();
    ctx.strokeStyle='#604722';ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-45,-30);ctx.quadraticCurveTo(-40,-34,-37,-29);ctx.stroke();

    // neck head
    ctx.fillStyle='#dcb43b';ctx.strokeStyle='#715322';ctx.lineWidth=1.3;
    ctx.beginPath();ctx.moveTo(22,-10);ctx.quadraticCurveTo(32,-31,45,-29);ctx.lineTo(53,-9);ctx.lineTo(37,7);ctx.closePath();ctx.fill();ctx.stroke();
    ellipse(48,-28,18,14,'#dcb43b','#715322',1.3);
    // darker muzzle
    ellipse(63,-23,10,7,'#89652c','#62461e',1);
    ellipse(68,-24,1.8,1.5,'#1e1a12');
    // ear
    ctx.fillStyle='#b37c29';
    ctx.beginPath();ctx.moveTo(40,-39);ctx.lineTo(36,-53);ctx.lineTo(49,-40);ctx.closePath();ctx.fill();ctx.stroke();
    // eye
    ellipse(53,-32,2.3,2.3,'#201a12');
    ctx.fillStyle='rgba(255,246,191,.8)';ellipse(53.5,-33, .55,.55,'#fff7cf');
    // collar
    line([[34,-18],[47,-10]], '#b43922', 3);
    ctx.restore();
  }

  // dogs in foreground
  dog(104, 427, 1.05, false);
  dog(390, 424, 1.12, true);

  // foreground grass blades
  for (let i=0;i<145;i++) {
    const x=rnd(0,512), y=rnd(454,512);
    line([[x,y],[x+rnd(-4,4),y-rnd(5,18)]], Math.random()<.5?'rgba(93,78,23,.55)':'rgba(236,208,83,.58)', rnd(.5,1.5));
  }

  // subtle warm atmospheric finish
  ctx.fillStyle='rgba(236,173,45,.06)';
  ctx.fillRect(0,0,W,H);
}