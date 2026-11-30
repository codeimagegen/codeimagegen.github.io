async function render(stage){
  stage.innerHTML='';
  const S=512;
  const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
  svg.setAttribute('width',S);svg.setAttribute('height',S);
  svg.setAttribute('viewBox','0 0 512 512');
  stage.appendChild(svg);
  const NS='http://www.w3.org/2000/svg';
  const el=(t,a)=>{const e=document.createElementNS(NS,t);for(const k in a)e.setAttribute(k,a[k]);return e;};

  const defs=el('defs',{});
  // soft vignette / lighting gradient over whole scene
  const lg=el('linearGradient',{id:'wall',x1:'0',y1:'0',x2:'0',y2:'1'});
  lg.appendChild(el('stop',{offset:'0','stop-color':'#ffffff'}));
  lg.appendChild(el('stop',{offset:'0.55','stop-color':'#f7f7f6'}));
  lg.appendChild(el('stop',{offset:'1','stop-color':'#eeeeec'}));
  defs.appendChild(lg);

  const bg=el('linearGradient',{id:'bench',x1:'0',y1:'0',x2:'0',y2:'1'});
  bg.appendChild(el('stop',{offset:'0','stop-color':'#c9c9c8'}));
  bg.appendChild(el('stop',{offset:'0.35','stop-color':'#c3c3c2'}));
  bg.appendChild(el('stop',{offset:'1','stop-color':'#bdbdbc'}));
  defs.appendChild(bg);

  // radial light falloff
  const rg=el('radialGradient',{id:'glow',cx:'0.5',cy:'0.35',r:'0.9'});
  rg.appendChild(el('stop',{offset:'0','stop-color':'#ffffff','stop-opacity':'0.18'}));
  rg.appendChild(el('stop',{offset:'0.6','stop-color':'#ffffff','stop-opacity':'0'}));
  rg.appendChild(el('stop',{offset:'1','stop-color':'#5a5a58','stop-opacity':'0.10'}));
  defs.appendChild(rg);

  // disc gradients (flat matte, very subtle shading, no highlight)
  const rg1=el('radialGradient',{id:'red',cx:'0.42',cy:'0.42',r:'0.65'});
  rg1.appendChild(el('stop',{offset:'0','stop-color':'#c22620'}));
  rg1.appendChild(el('stop',{offset:'0.75','stop-color':'#b8221c'}));
  rg1.appendChild(el('stop',{offset:'1','stop-color':'#a91e18'}));
  defs.appendChild(rg1);

  const rg2=el('radialGradient',{id:'green',cx:'0.42',cy:'0.42',r:'0.65'});
  rg2.appendChild(el('stop',{offset:'0','stop-color':'#2e8b3a'}));
  rg2.appendChild(el('stop',{offset:'0.75','stop-color':'#278133'}));
  rg2.appendChild(el('stop',{offset:'1','stop-color':'#21732c'}));
  defs.appendChild(rg2);

  // tray gradient
  const tg=el('linearGradient',{id:'tray',x1:'0',y1:'0',x2:'0',y2:'1'});
  tg.appendChild(el('stop',{offset:'0','stop-color':'#9a9a99'}));
  tg.appendChild(el('stop',{offset:'1','stop-color':'#8d8d8c'}));
  defs.appendChild(tg);

  const gs=el('filter',{id:'soft',x:'-40%',y:'-40%',width:'180%',height:'180%'});
  const fb=el('feGaussianBlur',{stdDeviation:'3'});
  gs.appendChild(fb);defs.appendChild(gs);

  svg.appendChild(defs);

  // ---- wall ----
  svg.appendChild(el('rect',{x:0,y:0,width:512,height:512,fill:'url(#wall)'}));

  // subtle wall texture noise via faint lines
  for(let i=0;i<60;i++){
    const y=Math.random()*512;
    svg.appendChild(el('line',{x1:0,y1:y,x2:512,y2:y,stroke:'#000', 'stroke-opacity':0.012,'stroke-width':0.6}));
  }

  // ---- white magnetic board ----
  const bx=46,by=52,bw=420,bh=190;
  // board drop shadow on wall
  svg.appendChild(el('rect',{x:bx+6,y:by+7,width:bw,height:bh,fill:'#555',opacity:0.22,rx:4,filter:'url(#soft)'}));
  // board frame (aluminium)
  svg.appendChild(el('rect',{x:bx-5,y:by-5,width:bw+10,height:bh+10,rx:5,fill:'#b9b9b8'}));
  svg.appendChild(el('rect',{x:bx-5,y:by-5,width:bw+10,height:bh+10,rx:5,fill:'none',stroke:'#8f8f8e','stroke-width':1}));
  // board surface pure white matte
  svg.appendChild(el('rect',{x:bx,y:by,width:bw,height:bh,fill:'#fdfdfd'}));
  // faint board sheen (even)
  svg.appendChild(el('rect',{x:bx,y:by,width:bw,height:bh,fill:'url(#glow)'}));

  // ---- bench ----
  const benchTop=300;
  svg.appendChild(el('rect',{x:0,y:benchTop,width:512,height:212,fill:'url(#bench)'}));
  // bench edge highlight
  svg.appendChild(el('rect',{x:0,y:benchTop,width:512,height:2,fill:'#fff',opacity:0.35}));
  // bench front face darker
  svg.appendChild(el('rect',{x:0,y:benchTop+180,width:512,height:32,fill:'#adada9'}));
  svg.appendChild(el('rect',{x:0,y:benchTop+178,width:512,height:2,fill:'#8f8f8c',opacity:0.5}));

  // ---- tray ----
  const tx=80,ty=335,tw=352,th=130;
  // tray shadow
  svg.appendChild(el('rect',{x:tx+7,y:ty+9,width:tw,height:th,rx:12,fill:'#000',opacity:0.20,filter:'url(#soft)'}));
  // tray outer
  svg.appendChild(el('rect',{x:tx,y:ty,width:tw,height:th,rx:12,fill:'url(#tray)'}));
  svg.appendChild(el('rect',{x:tx,y:ty,width:tw,height:th,rx:12,fill:'none',stroke:'#7d7d7c','stroke-width':1.2}));
  // tray inner recess
  const ix=tx+14,iy=ty+12,iw=tw-28,ih=th-24;
  svg.appendChild(el('rect',{x:ix,y:iy,width:iw,height:ih,rx:8,fill:'#a2a2a1'}));
  svg.appendChild(el('rect',{x:ix,y:iy,width:iw,height:ih,rx:8,fill:'none',stroke:'#767675','stroke-width':0.8}));
  // inner shading (bottom edge)
  svg.appendChild(el('rect',{x:ix,y:iy+ih-5,width:iw,height:5,rx:3,fill:'#8a8a89',opacity:0.7}));

  // ---- placement helper: poisson-ish scatter with minimum gap ----
  function scatter(n,cx,cy,halfW,halfH,r,minGap,seedBase){
    const pts=[];let seed=seedBase;
    const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647;};
    let tries=0;
    while(pts.length<n&&tries<20000){
      tries++;
      const x=cx+(rnd()*2-1)*(halfW-r-2);
      const y=cy+(rnd()*2-1)*(halfH-r-2);
      let ok=true;
      for(const p of pts){
        const dx=p.x-x,dy=p.y-y;
        if(dx*dx+dy*dy<(2*r+minGap)*(2*r+minGap)){ok=false;break;}
      }
      if(ok)pts.push({x,y});
    }
    return pts;
  }

  // 14 red discs -> 56 green magnets (exactly 4x)
  const NDISCS=14;
  const discR=17, magR=11;

  // discs scattered inside tray inner
  const discPts=scatter(NDISCS,ix+iw/2,iy+ih/2,iw/2-4,ih/2-4,discR,10,12345);

  // green magnets on board, well apart
  const magPts=scatter(56,bx+bw/2,by+bh/2,bw/2-8,bh/2-8,magR,16,987654);

  // render discs: flat shadow + matte disc + thin darker rim
  function drawDisc(p,r,fillId){
    const g=el('g',{});
    g.appendChild(el('ellipse',{cx:p.x+1.5,cy:p.y+2.2,rx:r+1,ry:r+0.8,fill:'#000',opacity:0.18,filter:'url(#soft)'}));
    g.appendChild(el('circle',{cx:p.x,cy:p.y,r:r,fill:'url(#'+fillId+')'}));
    g.appendChild(el('circle',{cx:p.x,cy:p.y,r:r,fill:'none',stroke:'#000','stroke-opacity':0.22,'stroke-width':0.8}));
    svg.appendChild(g);
  }

  // draw discs first (they sit inside tray)
  for(const p of discPts)drawDisc(p,discR,'red');

  // draw magnets on board (above discs in z-order? board is behind bench, fine; draw now so they sit on board visually)
  for(const p of magPts){
    const g=el('g',{});
    g.appendChild(el('circle',{cx:p.x+1,cy:p.y+1.5,r:magR+0.5,fill:'#000',opacity:0.13,filter:'url(#soft)'}));
    g.appendChild(el('circle',{cx:p.x,cy:p.y,r:magR,fill:'url(#green)'}));
    g.appendChild(el('circle',{cx:p.x,cy:p.y,r:magR,fill:'none',stroke:'#000','stroke-opacity':0.22,'stroke-width':0.7}));
    svg.appendChild(g);
  }

  // final ambient light overlay across everything
  svg.appendChild(el('rect',{x:0,y:0,width:512,height:512,fill:'url(#glow)'}));
  // very faint grain
  for(let i=0;i<300;i++){
    svg.appendChild(el('rect',{x:Math.random()*512,y:Math.random()*512,width:1,height:1,fill:'#000',opacity:0.02}));
  }
}