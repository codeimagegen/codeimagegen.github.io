async function render(stage) {
  stage.style.position = 'relative';
  stage.style.overflow = 'hidden';
  stage.style.width = '512px';
  stage.style.height = '512px';

  const ns = 'http://www.w3.org/2000/svg';
  const W = 512, H = 512;

  // Utility
  function el(name, attrs = {}) {
    const e = document.createElementNS(ns, name);
    for (const k in attrs) e.setAttribute(k, attrs[k]);
    return e;
  }
  function r(a,b){ return a + Math.random()*(b-a); }

  const svg = el('svg', { width: W, height: H, viewBox: `0 0 ${W} ${H}` });
  stage.appendChild(svg);

  const defs = el('defs');
  svg.appendChild(defs);

  // Sky gradient
  const skyG = el('linearGradient', { id: 'sky', x1:0,y1:0,x2:0,y2:1 });
  [[0,'#cfe9f5'],[0.5,'#e9f4f8'],[0.85,'#eef5ee'],[1,'#e6eede']].forEach((s,i)=>{
    skyG.appendChild(el('stop',{offset:s[0],'stop-color':s[1]}));
  });
  defs.appendChild(skyG);

  // Sun glow
  const sunG = el('radialGradient', { id:'sun', cx:0.5, cy:0.5, r:0.5 });
  sunG.appendChild(el('stop',{offset:0,'stop-color':'#fffbe8','stop-opacity':1}));
  sunG.appendChild(el('stop',{offset:1,'stop-color':'#fffbe8','stop-opacity':0}));
  defs.appendChild(sunG);

  // Ground gradient
  const groundG = el('linearGradient', { id:'ground', x1:0,y1:0,x2:0,y2:1 });
  groundG.appendChild(el('stop',{offset:0,'stop-color':'#9fbf6f'}));
  groundG.appendChild(el('stop',{offset:0.5,'stop-color':'#86a95a'}));
  groundG.appendChild(el('stop',{offset:1,'stop-color':'#6e8c49'}));
  defs.appendChild(groundG);

  // Bird plumage gradient
  const birdG = el('radialGradient', { id:'bird', cx:0.4, cy:0.35, r:0.75 });
  birdG.appendChild(el('stop',{offset:0,'stop-color':'#ffffff'}));
  birdG.appendChild(el('stop',{offset:0.7,'stop-color':'#f2f5f8'}));
  birdG.appendChild(el('stop',{offset:1,'stop-color':'#d7dde5'}));
  defs.appendChild(birdG);

  // Dinosaur gradient
  const dinoG = el('linearGradient', { id:'dino', x1:0,y1:0,x2:0,y2:1 });
  dinoG.appendChild(el('stop',{offset:0,'stop-color':'#4e7a3a'}));
  dinoG.appendChild(el('stop',{offset:0.5,'stop-color':'#3c6330'}));
  dinoG.appendChild(el('stop',{offset:1,'stop-color':'#2c4b25'}));
  defs.appendChild(dinoG);

  const dinoHi = el('linearGradient', { id:'dinoHi', x1:0,y1:0,x2:0,y2:1 });
  dinoHi.appendChild(el('stop',{offset:0,'stop-color':'#6d9a4f','stop-opacity':0.7}));
  dinoHi.appendChild(el('stop',{offset:1,'stop-color':'#6d9a4f','stop-opacity':0}));
  defs.appendChild(dinoHi);

  // Blur for soft shadow
  const blur = el('filter',{ id:'soft', x:'-20%',y:'-20%',width:'140%',height:'140%' });
  blur.appendChild(el('feGaussianBlur',{ stdDeviation: '5' }));
  defs.appendChild(blur);

  // Sky
  svg.appendChild(el('rect',{x:0,y:0,width:W,height:H,fill:'url(#sky)'}));
  svg.appendChild(el('ellipse',{cx:150,cy:110,rx:180,ry:150,fill:'url(#sun)',opacity:0.6}));

  // Ground
  const horizon = 300;
  svg.appendChild(el('rect',{x:0,y:horizon,width:W,height:H-horizon,fill:'url(#ground)'}));
  // horizon soft line
  svg.appendChild(el('rect',{x:0,y:horizon-4,width:W,height:10,fill:'#c8d6a8',opacity:0.4}));

  // ---- TREES ----
  function tree(x, groundY, s, tone){
    const g = el('g');
    // trunk
    g.appendChild(el('path',{ d:`M ${x-6*s} ${groundY} C ${x-9*s} ${groundY-40*s} ${x-3*s} ${groundY-90*s} ${x} ${groundY-120*s} C ${x+3*s} ${groundY-90*s} ${x+9*s} ${groundY-40*s} ${x+6*s} ${groundY} Z`, fill: tone==='dark' ? '#5b4327':'#6f5636' }));
    // foliage layers
    const cy = groundY-150*s;
    const blobs = [[0,0,55],[ -35,18,38],[35,15,40],[-15,-30,35],[20,-32,33],[0,30,40]];
    blobs.forEach((b,bi)=>{
      const col = bi%2 ? (tone==='dark'?'#3f6b34':'#4f7a3e') : (tone==='dark'?'#527f42':'#629152');
      g.appendChild(el('ellipse',{cx:x+b[0]*s, cy:cy+b[1]*s, rx:b[2]*s, ry:b[2]*0.85*s, fill:col}));
    });
    // highlights
    g.appendChild(el('ellipse',{cx:x-15*s, cy:cy-25*s, rx:22*s, ry:16*s, fill:'#7fae63', opacity:0.5}));
    return g;
  }

  // back row
  let gy = horizon+6;
  for(let i=0;i<5;i++){
    const x = 30+i*105 + r(-12,12);
    svg.appendChild(tree(x, gy, 0.55+r(0,-0.1), 'dark'));
  }

  // shadow layer (base)
  svg.appendChild(el('rect',{x:0,y:horizon,width:W,height:H-horizon,fill:'#3a5a2a',opacity:0.12}));

  // ---- DINOSAUR (brontosaurus / sauropod) behind bird ----
  function dinosaur(){
    const g = el('g');
    const dY = horizon + 4; // standing ground
    // body centered
    const bx = 250, by = dY - 78;
    // Tail (left, long)
    g.appendChild(el('path',{ d:`M ${bx-30} ${by} C ${bx-90} ${by-10} ${bx-150} ${by+30} ${bx-175} ${by+95} C ${bx-182} ${by+120} ${bx-178} ${by+122} ${bx-168} ${by+112} C ${bx-145} ${by+70} ${bx-95} ${by+48} ${bx-25} ${by+40} Z`, fill:'url(#dino)' }));
    // legs (4)
    const legs = [[bx-70, dY-45, dY],[bx-25, dY-45, dY],[bx+55, dY-45, dY],[bx+95, dY-45, dY]];
    legs.forEach(L=>{
      g.appendChild(el('path',{ d:`M ${L[0]-16} ${L[1]} L ${L[0]+16} ${L[1]} L ${L[0]+12} ${L[2]-6} L ${L[0]-12} ${L[2]-6} Z`, fill:'url(#dino)' }));
      g.appendChild(el('ellipse',{cx:L[0], cy:L[2]-6, rx:16, ry:6, fill:'#243c1e'}));
    });
    // body / torso
    g.appendChild(el('ellipse',{cx:bx, cy:by, rx:105, ry:62, fill:'url(#dino)'}));
    // belly
    g.appendChild(el('ellipse',{cx:bx, cy:by+18, rx:88, ry:38, fill:'#547a3f', opacity:0.7}));
    // back humps
    g.appendChild(el('path',{ d:`M ${bx-95} ${by-25} Q ${bx} ${by-95} ${bx+95} ${by-25} Z`, fill:'url(#dino)' }));
    g.appendChild(el('path',{ d:`M ${bx-95} ${by-25} Q ${bx} ${by-95} ${bx+95} ${by-25} Z`, fill:'url(#dinoHi)', opacity:0.5}));
    // neck to head (up-right)
    const hx = bx+150, hy = by-150;
    g.appendChild(el('path',{ d:`M ${bx+55} ${by-35} C ${bx+105} ${by-60} ${hx-40} ${hy+55} ${hx-10} ${hy+35} L ${hx+18} ${hy+20} C ${hx+5} ${hy+55} ${hx-10} ${by-5} ${bx+85} ${by+15} Z`, fill:'url(#dino)'}));
    // head
    g.appendChild(el('ellipse',{cx:hx+18, cy:hy+28, rx:30, ry:16, fill:'url(#dino)'}));
    g.appendChild(el('ellipse',{cx:hx+40, cy:hy+30, rx:10, ry:6, fill:'#37592a'}));
    g.appendChild(el('circle',{cx:hx+12, cy:hy+24, r:2.5, fill:'#1a2a15'}));
    // spikes / texture along back
    for(let i=-4;i<=4;i++){
      const sx = bx + i*22, sy = by - 60 + Math.abs(i)*3;
      g.appendChild(el('path',{ d:`M ${sx-6} ${sy+12} L ${sx} ${sy-4} L ${sx+6} ${sy+12} Z`, fill:'#2f5128' }));
    }
    // plate texture (subtle)
    for(let i=0;i<40;i++){
      const px = bx + r(-95,95), py = by + r(-40,45);
      g.appendChild(el('circle',{cx:px, cy:py, r:r(1,2.5), fill:'#2a4422', opacity:0.3}));
    }
    return g;
  }
  svg.appendChild(dinosaur());

  // ---- FOREGROUND GRASS TUFTS (behind bird partly) ----
  for(let i=0;i<26;i++){
    const gx = r(0,W), gyy = horizon + r(8, H-horizon);
    const col = Math.random()>0.5?'#5f8a42':'#4e7636';
    for(let t=0;t<5;t++){
      const off = r(-6,6);
      const h2 = r(10,22);
      svg.appendChild(el('path',{ d:`M ${gx+off} ${gyy} Q ${gx+off+r(-4,4)} ${gyy-h2*0.6} ${gx+off+r(-8,8)} ${gyy-h2} Q ${gx+off+r(-4,4)} ${gyy-h2*0.6} ${gx+off+1} ${gyy} Z`, fill:col }));
    }
  }

  // ---- BIRD (crane-like) foreground ----
  function bird(){
    const g = el('g');
    const cx = 210, cy = 360; // body center
    // shadow on ground
    g.appendChild(el('ellipse',{cx:cx+5, cy:452, rx:95, ry:14, fill:'#2c4224', opacity:0.28, filter:'url(#soft)'}));

    // legs
    const feetY = 450;
    const legX1 = cx-6, legX2 = cx+18;
    [[legX1],[legX2]].forEach(L=>{
      g.appendChild(el('path',{ d:`M ${L[0]} ${cy+18} C ${L[0]-3} ${cy+60} ${L[0]+4} ${cy+95} ${L[0]+1} ${feetY} L ${L[0]+6} ${feetY} C ${L[0]+9} ${cy+95} ${L[0]+3} ${cy+60} ${L[0]+6} ${cy+18} Z`, fill:'#8b9099' }));
      // foot
      g.appendChild(el('path',{ d:`M ${L[0]+1} ${feetY} L ${L[0]-12} ${feetY+5} M ${L[0]+1} ${feetY} L ${L[0]+3} ${feetY+8} M ${L[0]+1} ${feetY} L ${L[0]+14} ${feetY+5}`, stroke:'#8b9099','stroke-width':2.4, fill:'none','stroke-linecap':'round'}));
    });

    // tail feathers
    g.appendChild(el('path',{ d:`M ${cx+10} ${cy+5} C ${cx+50} ${cy+2} ${cx+70} ${cy-6} ${cx+82} ${cy-2} C ${cx+70} ${cy+10} ${cx+55} ${cy+16} ${cx+18} ${cy+18} Z`, fill:'url(#bird)' }));
    for(let i=0;i<6;i++){
      const t = i/6;
      g.appendChild(el('path',{ d:`M ${cx+12+t*30} ${cy+4+t*8} C ${cx+40+t*20} ${cy+2+t*8} ${cx+55+t*20} ${cy-6+t*10} ${cx+70+t*10} ${cy-4+t*8}`, stroke:'#e6ebf0','stroke-width':1.4, fill:'none'}));
    }

    // body (plump)
    g.appendChild(el('path',{ d:`M ${cx-70} ${cy-25} C ${cx-30} ${cy-45} ${cx+40} ${cy-40} ${cx+62} ${cy-10} C ${cx+78} ${cy+15} ${cx+55} ${cy+42} ${cx+10} ${cy+46} C ${cx-35} ${cy+50} ${cx-72} ${cy+30} ${cx-70} ${cy-25} Z`, fill:'url(#bird)' }));
    // wing
    g.appendChild(el('path',{ d:`M ${cx-40} ${cy-15} C ${cx-5} ${cy-28} ${cx+40} ${cy-20} ${cx+50} ${cy+2} C ${cx+42} ${cy+22} ${cx+5} ${cy+30} ${cx-30} ${cy+22} C ${cx-48} ${cy+12} ${cx-48} ${cy-2} ${cx-40} ${cy-15} Z`, fill:'#eef2f6', opacity:0.9 }));
    // wing feather lines
    for(let i=0;i<7;i++){
      const t=i/7;
      const sx = cx-30+t*65, sy = cy-8+t*18;
      g.appendChild(el('path',{ d:`M ${sx} ${sy} Q ${sx+12} ${sy+8} ${sx+30} ${sy+18}`, stroke:'#cfd7e0','stroke-width':1.6, fill:'none','stroke-linecap':'round'}));
    }
    // body feather streaks
    for(let i=0;i<9;i++){
      const sx = cx-55+i*13, sy = cy+20+i*1;
      g.appendChild(el('path',{ d:`M ${sx} ${sy} Q ${sx+8} ${sy+8} ${sx+16} ${sy+10}`, stroke:'#dbe2e9','stroke-width':1.2, fill:'none'}));
    }

    // neck (long, S-curve)
    const nx1 = cx-40, ny1 = cy-22;
    const headX = nx1-8, headY = ny1-110;
    g.appendChild(el('path',{ d:`M ${nx1-9} ${ny1} C ${nx1-22} ${ny1-50} ${nx1-18} ${ny1-75} ${headX-6} ${headY+18} L ${headX+8} ${headY+22} C ${nx1+6} ${ny1-70} ${nx1+2} ${ny1-45} ${nx1+11} ${ny1+2} Z`, fill:'url(#bird)'}));
    // neck feather lines
    for(let i=0;i<6;i++){
      const t=i/6;
      const pxx = nx1-14+t*16, pyy = ny1-10-t*95;
      g.appendChild(el('path',{ d:`M ${pxx-4} ${pyy} L ${pxx+4} ${pyy-2}`, stroke:'#dfe5ec','stroke-width':1.2}));
    }

    // head
    g.appendChild(el('ellipse',{cx:headX+4, cy:headY+14, rx:17, ry:15, fill:'url(#bird)'}));
    // crown
    g.appendChild(el('path',{ d:`M ${headX-8} ${headY+2} Q ${headX+4} ${headY-8} ${headX+16} ${headY+2} Q ${headX+4} ${headY+4} ${headX-8} ${headY+2} Z`, fill:'#f7fafc' }));
    // eye
    g.appendChild(el('circle',{cx:headX+8, cy:headY+12, r:3, fill:'#20303a'}));
    g.appendChild(el('circle',{cx:headX+9, cy:headY+11, r:1, fill:'#ffffff'}));
    // beak
    g.appendChild(el('path',{ d:`M ${headX+18} ${headY+14} L ${headX+48} ${headY+18} L ${headX+18} ${headY+22} Z`, fill:'#7f8b96' }));
    g.appendChild(el('path',{ d:`M ${headX+18} ${headY+16} L ${headX+42} ${headY+18} L ${headX+18} ${headY+18} Z`, fill:'#9aa5af', opacity:0.6}));

    // soft body sheen
    g.appendChild(el('ellipse',{cx:cx+10, cy:cy-10, rx:35, ry:22, fill:'#ffffff', opacity:0.25}));

    return g;
  }
  svg.appendChild(bird());

  // ---- DAPPLED SHADOWS (canopy light) ----
  for(let i=0;i<28;i++){
    const dx = r(0,W), dy = horizon + r(0, H-horizon);
    const dr = r(20,60);
    const o = r(0.05,0.18);
    const c = Math.random()>0.45 ? '#27401f' : '#ffffff';
    svg.appendChild(el('ellipse',{cx:dx, cy:dy, rx:dr, ry:dr*0.4, fill:c, opacity:o, filter:'url(#soft)'}));
  }
  // a few light spots
  for(let i=0;i<12;i++){
    const dx = r(0,W), dy = horizon + r(5, H-horizon);
    svg.appendChild(el('ellipse',{cx:dx, cy:dy, rx:r(15,40), ry:r(6,16), fill:'#fffbe6', opacity:r(0.08,0.2), filter:'url(#soft)'}));
  }

  // gentle vignette
  const vg = el('radialGradient',{ id:'vig', cx:0.5, cy:0.5, r:0.75 });
  vg.appendChild(el('stop',{offset:0.6,'stop-color':'#000','stop-opacity':0}));
  vg.appendChild(el('stop',{offset:1,'stop-color':'#1a2a12','stop-opacity':0.22}));
  defs.appendChild(vg);
  svg.appendChild(el('rect',{x:0,y:0,width:W,height:H,fill:'url(#vig)'}));
}