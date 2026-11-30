async function render(stage) {
  const W = 512, H = 512, S = 2;
  const canvas = document.createElement('canvas');
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.cssText = 'width:512px;height:512px;display:block';
  stage.replaceChildren(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(S, S);

  const rng = seed => () => {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  };
  const random = rng(82417);
  const poly = (c, points, fill, stroke, width = 1) => {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  };
  const ellipse = (c, x, y, rx, ry, fill) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
  };
  const puff = (c, x, y, rx, ry, color, alpha = 1) => {
    c.save();
    c.translate(x, y);
    c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, color);
    g.addColorStop(0.55, color);
    g.addColorStop(1, 'rgba(255,255,255,0)');
    c.globalAlpha = alpha;
    c.fillStyle = g;
    c.fillRect(-1, -1, 2, 2);
    c.restore();
  };

  // Pale winter sky.
  let sky = ctx.createLinearGradient(0, 0, 0, 300);
  sky.addColorStop(0, '#91adbf');
  sky.addColorStop(0.48, '#becdd2');
  sky.addColorStop(0.82, '#e0ddd3');
  sky.addColorStop(1, '#eee8dc');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, 320);

  const sunGlow = ctx.createRadialGradient(392, 72, 3, 392, 72, 130);
  sunGlow.addColorStop(0, 'rgba(255,246,216,.52)');
  sunGlow.addColorStop(0.28, 'rgba(255,241,213,.20)');
  sunGlow.addColorStop(1, 'rgba(255,245,225,0)');
  ctx.fillStyle = sunGlow;
  ctx.fillRect(250, 0, 262, 225);

  function cloud(x, y, scale, opacity) {
    ctx.save();
    ctx.filter = `blur(${3.5 * scale}px)`;
    const puffs = [
      [-42, 4, 40, 12], [-19, -3, 33, 18], [7, -10, 37, 23],
      [35, -3, 42, 18], [58, 5, 34, 12], [8, 8, 75, 15]
    ];
    for (const p of puffs) {
      puff(ctx, x + p[0] * scale, y + p[1] * scale,
        p[2] * scale, p[3] * scale, 'rgba(248,247,238,.92)', opacity);
    }
    ctx.restore();
    ctx.save();
    ctx.filter = `blur(${5 * scale}px)`;
    puff(ctx, x + 4 * scale, y + 12 * scale, 76 * scale, 9 * scale,
      'rgba(107,128,139,.34)', opacity * .32);
    ctx.restore();
  }
  cloud(105, 81, .85, .82);
  cloud(398, 116, .72, .72);
  cloud(264, 47, .43, .48);
  cloud(35, 157, .48, .42);
  cloud(478, 42, .38, .44);

  ctx.save();
  ctx.filter = 'blur(2px)';
  ctx.strokeStyle = 'rgba(246,244,233,.34)';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(142, 135);
  ctx.bezierCurveTo(188, 128, 213, 143, 254, 134);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(340, 67);
  ctx.bezierCurveTo(376, 61, 412, 70, 449, 63);
  ctx.stroke();
  ctx.restore();

  // Distant low hills and tree line.
  poly(ctx, [[0,260],[44,247],[84,251],[127,235],[166,245],[207,239],
    [258,252],[307,237],[348,242],[392,230],[439,246],[481,239],[512,247],
    [512,321],[0,321]], '#c4ced0');
  poly(ctx, [[0,277],[54,262],[99,267],[151,254],[202,268],[250,259],
    [301,271],[354,256],[399,264],[454,251],[512,263],[512,330],[0,330]], '#d8dedd');

  function tree(c, x, y, height, seed, options = {}) {
    const r = rng(seed);
    const depthMax = options.depth || 7;
    const dark = options.color || '#485055';
    const snow = options.snow !== false;
    c.save();
    c.lineCap = 'round';
    c.lineJoin = 'round';
    function branch(x0, y0, len, angle, width, depth) {
      const x1 = x0 + Math.cos(angle) * len;
      const y1 = y0 + Math.sin(angle) * len;
      const bend = (r() - .5) * len * .17;
      const nx = Math.cos(angle + Math.PI / 2), ny = Math.sin(angle + Math.PI / 2);
      c.beginPath();
      c.moveTo(x0, y0);
      c.quadraticCurveTo((x0+x1)/2 + nx*bend, (y0+y1)/2 + ny*bend, x1, y1);
      c.lineWidth = width;
      c.strokeStyle = dark;
      c.globalAlpha = options.alpha || 1;
      c.stroke();
      if (width > 2.2) {
        c.beginPath();
        c.moveTo(x0 - width*.18, y0);
        c.quadraticCurveTo((x0+x1)/2 + nx*bend - width*.12,
          (y0+y1)/2 + ny*bend, x1 - width*.08, y1);
        c.lineWidth = Math.max(.45, width*.16);
        c.strokeStyle = 'rgba(190,193,187,.32)';
        c.stroke();
      }
      if (snow && depth < depthMax - 1 && r() < .24) {
        c.beginPath();
        c.moveTo((x0+x1)/2, (y0+y1)/2 - .8);
        c.lineTo(x1, y1 - .6);
        c.lineWidth = Math.max(.45, width*.24);
        c.strokeStyle = 'rgba(239,242,237,.64)';
        c.stroke();
      }
      if (depth <= 0) return;
      const count = depth > 4 && r() > .48 ? 3 : 2;
      for (let i = 0; i < count; i++) {
        const spread = count === 2 ? (i ? 1 : -1) : i - 1;
        const a = angle + spread * (.38 + r()*.30) + (r()-.5)*.22;
        branch(x1, y1, len*(.64+r()*.12), a, Math.max(.35,width*.66), depth-1);
      }
    }
    branch(x, y, height*.32, -Math.PI/2 + (r()-.5)*.06,
      Math.max(1, height*.035), depthMax);
    c.restore();
  }

  ctx.save();
  ctx.globalAlpha = .38;
  for (let i = 0; i < 39; i++) {
    const x = i * 14 - 10 + random()*8;
    const y = 285 + random()*8;
    const h = 22 + random()*35;
    ctx.strokeStyle = i % 3 ? '#7c8989' : '#69797b';
    ctx.lineWidth = .7 + random();
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + (random()-.5)*3, y-h);
    ctx.stroke();
    for (let j = 0; j < 5; j++) {
      const by = y-h*(.2+j*.14);
      const dir = j%2 ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(x, by);
      ctx.lineTo(x+dir*(4+random()*8), by-5-random()*8);
      ctx.stroke();
    }
  }
  ctx.restore();

  let ground = ctx.createLinearGradient(0, 274, 0, 455);
  ground.addColorStop(0, '#e5e8e3');
  ground.addColorStop(.42, '#f2f1e9');
  ground.addColorStop(1, '#d7e0e1');
  ctx.fillStyle = ground;
  ctx.fillRect(0, 278, 512, 190);

  ctx.fillStyle = 'rgba(137,160,170,.14)';
  ctx.beginPath();
  ctx.moveTo(0, 319);
  ctx.bezierCurveTo(89, 298, 143, 328, 230, 307);
  ctx.bezierCurveTo(327, 285, 403, 314, 512, 292);
  ctx.lineTo(512, 321);
  ctx.bezierCurveTo(386, 340, 284, 316, 190, 337);
  ctx.bezierCurveTo(97, 351, 52, 329, 0, 345);
  ctx.fill();

  tree(ctx, 116, 319, 112, 51, {depth:5, color:'#758080', alpha:.56});
  tree(ctx, 397, 316, 126, 93, {depth:5, color:'#717d7e', alpha:.55});
  tree(ctx, 369, 314, 85, 37, {depth:5, color:'#7c8583', alpha:.48});
  tree(ctx, 149, 315, 75, 165, {depth:4, color:'#7b8584', alpha:.48});

  // House is rendered separately so it can also appear in the ice.
  const houseCanvas = document.createElement('canvas');
  houseCanvas.width = W*S;
  houseCanvas.height = H*S;
  const hc = houseCanvas.getContext('2d');
  hc.scale(S,S);
  const hr = rng(6060);

  function brickRect(c, x, y, w, h, clipPath, dark = false) {
    c.save();
    if (clipPath) c.clip(clipPath);
    const g = c.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0, dark ? '#765448' : '#a8755e');
    g.addColorStop(.55, dark ? '#684b43' : '#99644f');
    g.addColorStop(1, dark ? '#584640' : '#825746');
    c.fillStyle = g;
    c.fillRect(x,y,w,h);
    const colors = dark
      ? ['#735449','#806052','#654c45','#8a6453']
      : ['#aa765e','#95604e','#b17d63','#8f5c4b','#a46c55'];
    let row = 0;
    for (let yy = y; yy < y+h; yy += 7) {
      c.strokeStyle = 'rgba(220,207,184,.40)';
      c.lineWidth = .65;
      c.beginPath(); c.moveTo(x,yy); c.lineTo(x+w,yy); c.stroke();
      let xx = x - (row%2)*8;
      while (xx < x+w) {
        const bw = 13 + Math.floor(hr()*6);
        c.fillStyle = colors[Math.floor(hr()*colors.length)];
        c.globalAlpha = .48;
        c.fillRect(xx+1, yy+1, bw-1.5, 5.5);
        c.globalAlpha = 1;
        c.strokeStyle = 'rgba(70,47,40,.24)';
        c.beginPath(); c.moveTo(xx+bw,yy); c.lineTo(xx+bw,yy+7); c.stroke();
        xx += bw;
      }
      row++;
    }
    c.restore();
  }

  function windowFrame(c, x, y, w, h, warm = true) {
    c.save();
    c.shadowColor = 'rgba(35,35,31,.35)';
    c.shadowBlur = 3;
    c.shadowOffsetX = 1;
    c.shadowOffsetY = 2;
    c.fillStyle = '#d8d2bd';
    c.fillRect(x-3,y-3,w+6,h+6);
    c.shadowColor = 'transparent';
    const g = c.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0, warm ? '#bda777' : '#64777b');
    g.addColorStop(.55, warm ? '#817c66' : '#465c62');
    g.addColorStop(1, '#34484d');
    c.fillStyle = g;
    c.fillRect(x,y,w,h);
    c.fillStyle = 'rgba(229,221,184,.16)';
    c.fillRect(x+2,y+2,w*.38,h*.42);
    c.strokeStyle = '#c8c5b4';
    c.lineWidth = 1.5;
    c.beginPath();
    c.moveTo(x+w/2,y); c.lineTo(x+w/2,y+h);
    c.moveTo(x,y+h/2); c.lineTo(x+w,y+h/2);
    c.stroke();
    c.strokeStyle = 'rgba(25,34,35,.65)';
    c.lineWidth = 1;
    c.strokeRect(x,y,w,h);
    poly(c, [[x-5,y+h+2],[x+w+5,y+h+2],[x+w+3,y+h+6],[x-4,y+h+6]], '#bdc5c2');
    poly(c, [[x-5,y+h+1],[x-1,y+h-1],[x+w+2,y+h],[x+w+5,y+h+2],
      [x+w+1,y+h+4],[x-4,y+h+3]], '#f0f0e8');
    c.restore();
  }

  // Chimney smoke, almost dissolved in the cold air.
  hc.save();
  hc.filter = 'blur(3px)';
  hc.strokeStyle = 'rgba(224,227,222,.28)';
  hc.lineCap = 'round';
  hc.lineWidth = 8;
  hc.beginPath();
  hc.moveTo(331,148);
  hc.bezierCurveTo(325,132,347,123,338,106);
  hc.bezierCurveTo(331,94,346,88,350,79);
  hc.stroke();
  hc.lineWidth = 6;
  hc.beginPath();
  hc.moveTo(238,170);
  hc.bezierCurveTo(230,155,244,145,236,132);
  hc.bezierCurveTo(228,120,239,112,242,105);
  hc.stroke();
  hc.restore();

  // Low side wing.
  brickRect(hc, 130, 242, 94, 85);
  poly(hc, [[117,253],[172,208],[234,249],[219,260],[172,225],[132,261]], '#626567');
  poly(hc, [[117,249],[171,205],[235,247],[228,252],[172,216],[125,256]], '#eff0e9');
  poly(hc, [[125,256],[172,216],[228,252],[219,256],[172,224],[132,261]], '#d7dfdf');
  windowFrame(hc, 151, 272, 23, 30, false);

  // Dark right return wall.
  const sidePath = new Path2D();
  sidePath.moveTo(341,225); sidePath.lineTo(374,214);
  sidePath.lineTo(374,310); sidePath.lineTo(341,327); sidePath.closePath();
  brickRect(hc, 339, 210, 39, 119, sidePath, true);
  windowFrame(hc, 352, 249, 13, 28, false);

  function chimney(x,y,w,h) {
    const g = hc.createLinearGradient(x,y,x+w,y);
    g.addColorStop(0,'#714c40'); g.addColorStop(.55,'#a26a52'); g.addColorStop(1,'#64483f');
    hc.fillStyle = g;
    hc.fillRect(x,y,w,h);
    for (let yy=y+6, row=0; yy<y+h; yy+=6,row++) {
      hc.strokeStyle='rgba(221,198,174,.53)'; hc.lineWidth=.6;
      hc.beginPath(); hc.moveTo(x,yy); hc.lineTo(x+w,yy); hc.stroke();
      for (let xx=x+(row%2?5:10); xx<x+w; xx+=10) {
        hc.beginPath(); hc.moveTo(xx,yy-6); hc.lineTo(xx,yy); hc.stroke();
      }
    }
    hc.fillStyle='#514943'; hc.fillRect(x-3,y-3,w+6,5);
    poly(hc, [[x-5,y-5],[x-2,y-8],[x+w+2,y-7],[x+w+5,y-4],
      [x+w+3,y-1],[x-4,y-1]], '#f1f0e8');
    hc.fillStyle='rgba(115,134,139,.25)'; hc.fillRect(x-3,y-1,w+6,2);
  }
  chimney(228,174,20,57);
  chimney(320,151,20,65);

  // Broad snowy roof plane behind the front gable.
  poly(hc, [[277,163],[378,213],[345,238],[277,190]], '#687176');
  let roofG = hc.createLinearGradient(290,170,353,229);
  roofG.addColorStop(0,'#f7f5ec'); roofG.addColorStop(.62,'#e7ece9'); roofG.addColorStop(1,'#bccdd1');
  poly(hc, [[277,160],[379,211],[373,218],[345,232],[277,183]], roofG);
  hc.strokeStyle='rgba(255,255,249,.75)'; hc.lineWidth=2;
  hc.beginPath(); hc.moveTo(282,164); hc.lineTo(372,209); hc.stroke();
  for (let i=0;i<20;i++) {
    const x=287+hr()*75, y=174+(x-277)*.48+hr()*7;
    hc.strokeStyle='rgba(132,155,163,.12)'; hc.lineWidth=.7;
    hc.beginPath(); hc.moveTo(x,y); hc.lineTo(x+8,y+4); hc.stroke();
  }

  // Front brick facade and gable.
  const frontPath = new Path2D();
  frontPath.moveTo(212,229); frontPath.lineTo(277,176);
  frontPath.lineTo(344,229); frontPath.lineTo(344,327);
  frontPath.lineTo(212,327); frontPath.closePath();
  brickRect(hc, 208, 174, 140, 155, frontPath);
  hc.save();
  hc.clip(frontPath);
  const shade = hc.createLinearGradient(212,0,344,0);
  shade.addColorStop(0,'rgba(41,47,46,.16)');
  shade.addColorStop(.55,'rgba(255,226,188,.04)');
  shade.addColorStop(1,'rgba(40,42,40,.18)');
  hc.fillStyle=shade; hc.fillRect(208,174,140,155);
  hc.restore();

  // Snowy gable trim.
  hc.lineJoin='round';
  hc.strokeStyle='#52585a'; hc.lineWidth=10;
  hc.beginPath(); hc.moveTo(199,235); hc.lineTo(277,165); hc.lineTo(355,234); hc.stroke();
  hc.strokeStyle='#e9eeea'; hc.lineWidth=6;
  hc.beginPath(); hc.moveTo(199,231); hc.lineTo(277,161); hc.lineTo(356,231); hc.stroke();
  hc.strokeStyle='rgba(255,255,250,.9)'; hc.lineWidth=2;
  hc.beginPath(); hc.moveTo(200,228); hc.lineTo(277,159); hc.lineTo(357,229); hc.stroke();
  hc.fillStyle='#dbe2df'; hc.fillRect(207,230,141,5);
  hc.fillStyle='#f4f2e9'; hc.fillRect(207,228,141,3);

  windowFrame(hc, 265, 207, 24, 28, false);
  windowFrame(hc, 228, 260, 25, 35, true);
  windowFrame(hc, 303, 260, 25, 35, true);

  // Front door, panels and small winter wreath.
  hc.fillStyle='#d4cfb9'; hc.fillRect(265,273,30,54);
  const doorG=hc.createLinearGradient(269,276,291,326);
  doorG.addColorStop(0,'#47534c'); doorG.addColorStop(1,'#293d38');
  hc.fillStyle=doorG; hc.fillRect(269,276,22,50);
  hc.strokeStyle='rgba(179,185,164,.35)'; hc.lineWidth=1;
  hc.strokeRect(272,281,16,16); hc.strokeRect(272,302,16,18);
  ellipse(hc,287,303,1.2,1.2,'#c4aa70');
  hc.strokeStyle='#344d38'; hc.lineWidth=3;
  hc.beginPath(); hc.arc(280,289,6,0,Math.PI*2); hc.stroke();
  for(let i=0;i<7;i++){
    const a=i*Math.PI*2/7;
    ellipse(hc,280+Math.cos(a)*6,289+Math.sin(a)*6,.8,.8,'#8f4a3e');
  }
  poly(hc, [[263,326],[296,326],[301,331],[259,331]], '#b5bcb8');
  poly(hc, [[260,326],[265,323],[294,323],[299,327],[294,329],[262,329]], '#f0f0e8');

  // Icicles and snow at the foundation.
  hc.strokeStyle='rgba(225,238,237,.8)'; hc.lineWidth=1;
  for (const x of [210,224,249,319,340,350]) {
    const len=3+hr()*7;
    hc.beginPath(); hc.moveTo(x,233); hc.lineTo(x-.5,233+len); hc.stroke();
  }
  hc.fillStyle='#eff0e8';
  hc.beginPath(); hc.moveTo(126,324);
  hc.bezierCurveTo(157,317,190,325,213,320);
  hc.bezierCurveTo(249,317,269,326,296,321);
  hc.bezierCurveTo(330,316,354,323,379,312);
  hc.lineTo(381,333); hc.lineTo(126,333); hc.fill();

  ctx.save();
  ctx.filter='blur(7px)';
  ellipse(ctx,275,332,119,13,'rgba(80,107,119,.20)');
  ctx.restore();
  ctx.drawImage(houseCanvas,0,0,512,512);

  // A lightly trodden path and footprints.
  ctx.save();
  ctx.strokeStyle='rgba(157,173,176,.20)';
  ctx.lineWidth=18; ctx.lineCap='round';
  ctx.beginPath(); ctx.moveTo(279,332); ctx.bezierCurveTo(277,351,250,367,245,395); ctx.stroke();
  ctx.strokeStyle='rgba(247,246,237,.5)'; ctx.lineWidth=10;
  ctx.beginPath(); ctx.moveTo(279,333); ctx.bezierCurveTo(273,351,253,368,246,394); ctx.stroke();
  for(let i=0;i<9;i++){
    const y=341+i*6.1, x=278-(i*i)*.39;
    ellipse(ctx,x+(i%2?3:-3),y,1.8,3,'rgba(107,133,143,.25)');
  }
  ctx.restore();

  // Wooden fences, with snow resting on rails and posts.
  function fence(points) {
    ctx.save();
    ctx.lineCap='round';
    for(let i=0;i<points.length-1;i++){
      const a=points[i], b=points[i+1];
      for(const level of [.38,.72]){
        const ay=a[1]-a[2]*level, by=b[1]-b[2]*level;
        ctx.strokeStyle='rgba(50,54,52,.22)'; ctx.lineWidth=6;
        ctx.beginPath(); ctx.moveTo(a[0]+2,ay+3); ctx.lineTo(b[0]+2,by+3); ctx.stroke();
        const g=ctx.createLinearGradient(a[0],ay,b[0],by);
        g.addColorStop(0,'#746f61'); g.addColorStop(1,'#575c56');
        ctx.strokeStyle=g; ctx.lineWidth=4.5;
        ctx.beginPath(); ctx.moveTo(a[0],ay); ctx.lineTo(b[0],by); ctx.stroke();
        ctx.strokeStyle='rgba(239,240,232,.9)'; ctx.lineWidth=1.7;
        ctx.beginPath(); ctx.moveTo(a[0],ay-2); ctx.lineTo(b[0],by-2); ctx.stroke();
      }
    }
    for(const p of points){
      const [x,y,h]=p, w=4+h*.055;
      ellipse(ctx,x+3,y+2,w*1.5,2.6,'rgba(88,110,117,.18)');
      const g=ctx.createLinearGradient(x-w/2,y,x+w/2,y);
      g.addColorStop(0,'#514f47'); g.addColorStop(.5,'#807769'); g.addColorStop(1,'#484d48');
      poly(ctx, [[x-w/2,y],[x-w/2,y-h+3],[x,y-h],[x+w/2,y-h+3],[x+w/2,y]],g);
      ctx.strokeStyle='rgba(195,185,161,.25)';ctx.lineWidth=.7;
      ctx.beginPath();ctx.moveTo(x-1,y-h+7);ctx.lineTo(x-1,y-4);ctx.stroke();
      poly(ctx, [[x-w/2-1,y-h+3],[x-1,y-h-2],[x+w/2+1,y-h+1],
        [x+w/2,y-h+5],[x-w/2,y-h+5]], '#f2f1e9');
    }
    ctx.restore();
  }
  fence([[-8,381,54],[37,371,49],[80,361,43],[121,353,38],[159,347,34],[195,343,30]]);
  fence([[351,343,29],[389,350,35],[430,359,41],[474,371,48],[520,385,56]]);

  // Bare trees frame the farmhouse.
  ctx.save();
  ctx.filter='blur(4px)';
  ellipse(ctx,66,350,41,7,'rgba(69,92,101,.21)');
  ellipse(ctx,449,353,39,7,'rgba(69,92,101,.19)');
  ctx.restore();
  tree(ctx,58,352,270,714,{depth:7,color:'#41494b'});
  tree(ctx,451,353,232,991,{depth:7,color:'#4b5151'});
  tree(ctx,20,330,148,233,{depth:6,color:'#606867',alpha:.83});

  // Frozen waterway.
  const water = new Path2D();
  water.moveTo(-10,432);
  water.bezierCurveTo(52,416,103,398,157,407);
  water.bezierCurveTo(213,417,245,392,301,390);
  water.bezierCurveTo(357,379,403,381,449,390);
  water.bezierCurveTo(481,396,502,396,522,389);
  water.lineTo(522,522); water.lineTo(-10,522); water.closePath();

  const ice = ctx.createLinearGradient(0,390,0,512);
  ice.addColorStop(0,'#9eb4bd');
  ice.addColorStop(.32,'#bccdd0');
  ice.addColorStop(.7,'#cedbda');
  ice.addColorStop(1,'#b6c9cc');
  ctx.fillStyle=ice; ctx.fill(water);

  ctx.save();
  ctx.clip(water);
  // Soft sky bands in the ice.
  ctx.globalAlpha=.24;
  for(let i=0;i<24;i++){
    const y=400+i*5+random()*3;
    const x=random()*430-30;
    ctx.strokeStyle=i%3===0?'#f4f1e5':'#758f9a';
    ctx.lineWidth=.7+random()*2;
    ctx.beginPath();ctx.moveTo(x,y);
    ctx.bezierCurveTo(x+35,y-2,x+85,y+2,x+130+random()*80,y);
    ctx.stroke();
  }
  ctx.globalAlpha=1;

  // House reflection, fragmented by the frozen surface.
  ctx.save();
  ctx.globalAlpha=.15;
  ctx.filter='blur(1.1px)';
  ctx.translate(0,546.7);
  ctx.scale(1,-.45);
  ctx.drawImage(houseCanvas,0,0,512,512);
  ctx.restore();

  ctx.save();
  ctx.filter='blur(3px)';
  const refl1=ctx.createLinearGradient(0,408,0,512);
  refl1.addColorStop(0,'rgba(54,71,75,.17)'); refl1.addColorStop(1,'rgba(54,71,75,0)');
  ctx.fillStyle=refl1;
  ctx.beginPath();ctx.moveTo(53,414);ctx.lineTo(70,414);ctx.lineTo(89,512);ctx.lineTo(32,512);ctx.fill();
  ctx.beginPath();ctx.moveTo(441,392);ctx.lineTo(458,392);ctx.lineTo(486,512);ctx.lineTo(423,512);ctx.fill();
  ctx.restore();

  // Horizontal breaks and skim ice.
  for(let i=0;i<62;i++){
    const y=405+random()*108;
    const x=random()*512;
    const len=8+random()*80;
    ctx.strokeStyle=random()>.45?'rgba(239,245,240,.39)':'rgba(75,105,117,.16)';
    ctx.lineWidth=.4+random()*.8;
    ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(Math.min(520,x+len),y+(random()-.5)*1.5);ctx.stroke();
  }
  const patches=[
    [[86,438],[141,427],[189,432],[161,441],[109,444]],
    [[327,410],[381,401],[427,408],[395,416],[346,417]],
    [[202,476],[265,464],[311,471],[285,482],[226,486]],
    [[350,493],[412,483],[449,491],[420,502],[372,503]]
  ];
  for(const p of patches) poly(ctx,p,'rgba(235,241,237,.16)','rgba(242,246,241,.22)',.7);

  function crack(x,y,len,angle,seed){
    const r=rng(seed);
    ctx.beginPath();ctx.moveTo(x,y);
    let px=x,py=y;
    for(let i=0;i<7;i++){
      const a=angle+(r()-.5)*.65;
      px+=Math.cos(a)*len/7;py+=Math.sin(a)*len/7;
      ctx.lineTo(px,py);
      if(i===2||i===4){
        ctx.moveTo(px,py);
        ctx.lineTo(px+Math.cos(a+.8)*len*.16,py+Math.sin(a+.8)*len*.16);
        ctx.moveTo(px,py);
      }
    }
    ctx.strokeStyle='rgba( sixty, ninety, hundred, .2)';
    ctx.strokeStyle='rgba(64,94,108,.25)';ctx.lineWidth=.75;ctx.stroke();
    ctx.strokeStyle='rgba(245,249,244,.5)';ctx.lineWidth=.45;
    ctx.translate(.7,.5);ctx.stroke();ctx.translate(-.7,-.5);
  }
  crack(113,468,77,-.18,10);
  crack(370,445,66,2.95,22);
  crack(273,503,52,-1.3,31);
  crack(474,477,45,3.42,41);
  ctx.restore();

  // Soft blue underside and deep white snow along the bank.
  ctx.save();
  ctx.strokeStyle='rgba(91,123,137,.29)';ctx.lineWidth=12;ctx.lineCap='round';
  ctx.beginPath();ctx.moveTo(-5,427);
  ctx.bezierCurveTo(55,410,103,394,157,402);
  ctx.bezierCurveTo(214,412,245,387,301,385);
  ctx.bezierCurveTo(359,374,405,377,451,385);
  ctx.bezierCurveTo(484,391,504,390,519,385);ctx.stroke();
  ctx.strokeStyle='#f2f1e9';ctx.lineWidth=9;
  ctx.beginPath();ctx.moveTo(-5,422);
  ctx.bezierCurveTo(55,407,103,393,157,401);
  ctx.bezierCurveTo(214,411,245,386,301,384);
  ctx.bezierCurveTo(359,374,405,376,451,384);
  ctx.bezierCurveTo(484,390,504,389,519,384);ctx.stroke();
  ctx.strokeStyle='rgba(255,255,250,.75)';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,419);
  ctx.bezierCurveTo(60,405,108,393,157,400);
  ctx.bezierCurveTo(214,409,245,384,301,382);
  ctx.bezierCurveTo(359,373,405,374,451,382);
  ctx.bezierCurveTo(484,388,504,387,512,384);ctx.stroke();
  ctx.restore();

  // Foreground drifts curl into the waterway.
  let fg=ctx.createLinearGradient(0,447,0,512);
  fg.addColorStop(0,'#f4f3eb');fg.addColorStop(1,'#d5e0e1');
  ctx.fillStyle=fg;
  ctx.beginPath();ctx.moveTo(0,452);
  ctx.bezierCurveTo(34,441,74,441,97,459);
  ctx.bezierCurveTo(120,477,124,496,153,512);
  ctx.lineTo(0,512);ctx.fill();
  ctx.beginPath();ctx.moveTo(512,446);
  ctx.bezierCurveTo(475,437,446,453,433,472);
  ctx.bezierCurveTo(422,489,409,502,394,512);
  ctx.lineTo(512,512);ctx.fill();
  ctx.strokeStyle='rgba(118,148,159,.20)';ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(0,458);ctx.bezierCurveTo(50,445,77,451,98,466);ctx.stroke();
  ctx.beginPath();ctx.moveTo(512,452);ctx.bezierCurveTo(475,444,449,458,436,476);ctx.stroke();

  // Sparse winter reeds.
  function reeds(x,y,count,seed){
    const r=rng(seed);
    ctx.save();ctx.lineCap='round';
    for(let i=0;i<count;i++){
      const bx=x+(r()-.5)*30, h=12+r()*38, lean=(r()-.5)*13;
      ctx.strokeStyle=r()>.5?'#777565':'#8c8570';ctx.lineWidth=.65+r()*.7;
      ctx.beginPath();ctx.moveTo(bx,y);ctx.quadraticCurveTo(bx+lean*.3,y-h*.55,bx+lean,y-h);ctx.stroke();
      if(r()>.58){
        ctx.strokeStyle='#69695c';ctx.lineWidth=1.6;
        ctx.beginPath();ctx.moveTo(bx+lean,y-h);ctx.lineTo(bx+lean+1,y-h-4);ctx.stroke();
      }
      if(r()>.7){
        ctx.strokeStyle='rgba(241,242,233,.75)';ctx.lineWidth=1.2;
        ctx.beginPath();ctx.moveTo(bx+lean*.7,y-h*.72);ctx.lineTo(bx+lean*.85,y-h*.82);ctx.stroke();
      }
    }
    ctx.restore();
  }
  reeds(25,464,20,81);
  reeds(493,458,16,82);
  reeds(94,456,9,83);

  // Tiny wind-carved marks in the snow.
  ctx.strokeStyle='rgba(117,143,151,.16)';ctx.lineWidth=.65;
  for(let i=0;i<50;i++){
    const x=random()*512,y=321+random()*75;
    if(x>205&&x<380&&y<345) continue;
    const len=3+random()*16;
    ctx.beginPath();ctx.moveTo(x,y);ctx.quadraticCurveTo(x+len/2,y-1,x+len,y);ctx.stroke();
  }

  // Fine photographic grain and a restrained vignette.
  const noise=document.createElement('canvas');
  noise.width=512;noise.height=512;
  const nc=noise.getContext('2d');
  const image=nc.createImageData(512,512);
  const nr=rng(2024);
  for(let i=0;i<image.data.length;i+=4){
    const v=110+Math.floor(nr()*80);
    image.data[i]=v;image.data[i+1]=v;image.data[i+2]=v;image.data[i+3]=12;
  }
  nc.putImageData(image,0,0);
  ctx.save();
  ctx.globalCompositeOperation='soft-light';
  ctx.globalAlpha=.42;
  ctx.drawImage(noise,0,0,512,512);
  ctx.restore();

  const vignette=ctx.createRadialGradient(256,245,160,256,256,370);
  vignette.addColorStop(0,'rgba(31,46,55,0)');
  vignette.addColorStop(1,'rgba(31,46,55,.14)');
  ctx.fillStyle=vignette;ctx.fillRect(0,0,512,512);
}