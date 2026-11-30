async function render(stage){
  const S=512;
  const cv=document.createElement('canvas');
  cv.width=S; cv.height=S;
  cv.style.cssText='width:100%;height:100%;display:block';
  stage.appendChild(cv);
  const ctx=cv.getContext('2d');

  let seed=987654321;
  const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
  const rr=(a,b)=>a+(b-a)*rnd();
  const pick=a=>a[Math.floor(rnd()*a.length)];

  const GREENS=['#2e7d32','#388e3c','#43a047','#4caf50','#66bb6a','#7cc47f','#1b5e20','#558b2f','#8bc34a'];

  function shade(hex,amt){
    const n=parseInt(hex.slice(1),16);
    const r=Math.max(0,Math.min(255,(n>>16)+amt));
    const g=Math.max(0,Math.min(255,((n>>8)&255)+amt));
    const b=Math.max(0,Math.min(255,(n&255)+amt));
    return 'rgb('+r+','+g+','+b+')';
  }

  // ---------------- SKY ----------------
  const sky=ctx.createLinearGradient(0,0,0,S);
  sky.addColorStop(0,'#0d57bd');
  sky.addColorStop(0.35,'#3f8fdd');
  sky.addColorStop(0.62,'#8ec7ef');
  sky.addColorStop(0.78,'#cfeafc');
  sky.addColorStop(1,'#eaf6ff');
  ctx.fillStyle=sky; ctx.fillRect(0,0,S,S);

  // sun
  const sunX=408, sunY=62;
  let sg=ctx.createRadialGradient(sunX,sunY,4,sunX,sunY,160);
  sg.addColorStop(0,'rgba(255,255,240,0.95)');
  sg.addColorStop(0.15,'rgba(255,244,200,0.55)');
  sg.addColorStop(1,'rgba(255,244,200,0)');
  ctx.fillStyle=sg; ctx.fillRect(0,0,S,S);
  ctx.fillStyle='#fffdf0';
  ctx.beginPath(); ctx.arc(sunX,sunY,21,0,Math.PI*2); ctx.fill();

  // clouds
  function cloud(x,y,s,a){
    ctx.fillStyle='rgba(255,255,255,'+a+')';
    const b=[[0,0,26,12],[18,-6,22,11],[-20,-4,20,10],[8,6,30,10],[-10,7,24,9]];
    for(const o of b){
      ctx.beginPath();
      ctx.ellipse(x+o[0]*s,y+o[1]*s,o[2]*s,o[3]*s,0,0,Math.PI*2);
      ctx.fill();
    }
  }
  cloud(88,68,1.1,0.85); cloud(205,118,0.8,0.6); cloud(322,38,0.7,0.7);
  cloud(58,168,0.6,0.45); cloud(462,148,0.9,0.5); cloud(148,205,0.5,0.35);

  // birds
  ctx.strokeStyle='rgba(30,50,75,0.55)'; ctx.lineWidth=1.4;
  for(let i=0;i<6;i++){
    const bx=rr(40,470), by=rr(55,195), s=rr(3,6);
    ctx.beginPath();
    ctx.moveTo(bx-s,by);
    ctx.quadraticCurveTo(bx-s*0.4,by-s,bx,by);
    ctx.quadraticCurveTo(bx+s*0.4,by-s,bx+s,by);
    ctx.stroke();
  }

  // ---------------- DISTANT SKYLINES ----------------
  const horizon=402;
  function skyline(baseY,hMin,hMax,color,alpha,win){
    ctx.save(); ctx.globalAlpha=alpha;
    let x=-12;
    while(x<S+20){
      const w=rr(18,46), h=rr(hMin,hMax);
      const g=ctx.createLinearGradient(0,baseY-h,0,baseY);
      g.addColorStop(0,color);
      g.addColorStop(1,shade(color,-22));
      ctx.fillStyle=g;
      ctx.fillRect(x,baseY-h,w,h);
      if(win){
        ctx.fillStyle='rgba(255,255,255,0.32)';
        for(let wy=baseY-h+6; wy<baseY-4; wy+=9)
          for(let wx=x+3; wx<x+w-3; wx+=7)
            if(rnd()<0.5) ctx.fillRect(wx,wy,2.4,3.4);
      }
      x+=w+rr(2,10);
    }
    ctx.restore();
  }
  skyline(horizon,40,130,'#a9c3dd',0.8,false);
  skyline(horizon+8,80,215,'#7d9cc2',0.95,true);
  skyline(horizon+16,50,120,'#5f82ad',1,true);

  // atmospheric haze
  const hz=ctx.createLinearGradient(0,270,0,418);
  hz.addColorStop(0,'rgba(255,255,255,0)');
  hz.addColorStop(1,'rgba(255,255,255,0.45)');
  ctx.fillStyle=hz; ctx.fillRect(0,270,S,148);

  // ---------------- HELPERS FOR GREENERY ----------------
  function qpoint(p0,c,p1,t){
    const u=1-t;
    return [u*u*p0[0]+2*u*t*c[0]+t*t*p1[0], u*u*p0[1]+2*u*t*c[1]+t*t*p1[1]];
  }
  function bush(x,y,r){
    ctx.fillStyle=pick(GREENS);
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(230,255,210,0.20)';
    ctx.beginPath(); ctx.arc(x-r*0.3,y-r*0.35,r*0.45,0,Math.PI*2); ctx.fill();
  }
  function vine(x,y,len){
    const c=[x+rr(-7,7), y+len*rr(0.4,0.65)];
    const e=[x+rr(-12,12), y+len];
    ctx.strokeStyle='rgba(46,110,52,0.85)';
    ctx.lineWidth=rr(1,1.8);
    ctx.beginPath(); ctx.moveTo(x,y); ctx.quadraticCurveTo(c[0],c[1],e[0],e[1]); ctx.stroke();
    const n=Math.max(2,Math.floor(len/7));
    for(let i=1;i<=n;i++){
      const p=qpoint([x,y],c,e,i/(n+1));
      ctx.fillStyle=pick(GREENS);
      ctx.beginPath(); ctx.ellipse(p[0]+rr(-2,2),p[1],rr(1.4,2.6),rr(1,2),rr(0,3),0,Math.PI*2); ctx.fill();
    }
  }
  function branch(x,y,ang,len,depth){
    if(depth<=0||len<2) return;
    const x2=x+Math.cos(ang)*len, y2=y+Math.sin(ang)*len;
    ctx.strokeStyle=depth>2?'#2e6b34':'#3f8f46';
    ctx.lineWidth=Math.max(0.6,depth*0.9);
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x2,y2); ctx.stroke();
    branch(x2,y2,ang-rr(0.25,0.6),len*0.72,depth-1);
    branch(x2,y2,ang+rr(0.25,0.6),len*0.72,depth-1);
    if(rnd()<0.6) branch(x2,y2,ang+rr(-0.2,0.2),len*0.6,depth-1);
  }

  // ---------------- MAIN TOWERS ----------------
  function tower(x,w,top,greenP){
    const base=S+12;

    // glass body
    const g=ctx.createLinearGradient(x,0,x+w,0);
    g.addColorStop(0,'#f2faff');
    g.addColorStop(0.18,'#c4e0f6');
    g.addColorStop(0.45,'#8ab8e2');
    g.addColorStop(0.7,'#a5c9ea');
    g.addColorStop(1,'#e6f4ff');
    ctx.fillStyle=g;
    ctx.fillRect(x,top,w,base-top);

    ctx.save();
    ctx.beginPath(); ctx.rect(x,top,w,base-top); ctx.clip();

    // sky glow near top
    const tg=ctx.createLinearGradient(0,top,0,top+70);
    tg.addColorStop(0,'rgba(255,255,255,0.55)');
    tg.addColorStop(1,'rgba(255,255,255,0)');
    ctx.fillStyle=tg; ctx.fillRect(x,top,w,70);

    // mullions
    for(let px=x+6; px<x+w; px+=9){
      ctx.strokeStyle='rgba(255,255,255,0.28)'; ctx.lineWidth=1;
      ctx.beginPath(); ctx.moveTo(px,top); ctx.lineTo(px,base); ctx.stroke();
      ctx.strokeStyle='rgba(25,55,90,0.10)';
      ctx.beginPath(); ctx.moveTo(px+1,top); ctx.lineTo(px+1,base); ctx.stroke();
    }
    // floor lines
    ctx.strokeStyle='rgba(20,50,85,0.12)'; ctx.lineWidth=1;
    for(let py=top+8; py<base; py+=11){
      ctx.beginPath(); ctx.moveTo(x,py); ctx.lineTo(x+w,py); ctx.stroke();
    }
    // darker window cells
    for(let py=top+8; py<base; py+=11){
      for(let px=x+6; px<x+w; px+=9){
        if(rnd()<0.25){
          ctx.fillStyle='rgba(20,50,90,'+rr(0.05,0.14)+')';
          ctx.fillRect(px-3,py-4,6,8);
        }
      }
    }
    // mirrored sun streaks
    for(let s=0;s<2;s++){
      const sx=x+rr(w*0.05,w*0.75), sw=rr(w*0.12,w*0.3);
      const mg=ctx.createLinearGradient(sx,top,sx+sw,base);
      mg.addColorStop(0,'rgba(255,255,255,0)');
      mg.addColorStop(0.35,'rgba(255,255,255,0.55)');
      mg.addColorStop(0.55,'rgba(255,246,214,0.42)');
      mg.addColorStop(0.8,'rgba(255,255,255,0.12)');
      mg.addColorStop(1,'rgba(255,255,255,0)');
      ctx.fillStyle=mg;
      ctx.beginPath();
      ctx.moveTo(sx,top); ctx.lineTo(sx+sw,top);
      ctx.lineTo(sx+sw-w*0.25,base); ctx.lineTo(sx-w*0.25,base);
      ctx.closePath(); ctx.fill();
    }
    // tiny reflected city shapes inside glass
    ctx.fillStyle='rgba(255,255,255,0.28)';
    for(let i=0;i<Math.floor(w/14);i++){
      const rx=x+rr(4,w-8), ry=top+rr(20,(base-top)*0.7), rh=rr(6,18);
      ctx.fillRect(rx,ry,rr(4,8),rh);
    }

    // green terraces
    for(let py=top+10; py<base-30; py+=11){
      if(rnd()<greenP){
        ctx.fillStyle='#d7dee3';
        ctx.fillRect(x-3,py,w+6,4);
        ctx.fillStyle='rgba(0,0,0,0.15)';
        ctx.fillRect(x-3,py+4,w+6,2);
        const n=Math.max(2,Math.floor(w/9));
        for(let i=0;i<=n;i++)
          bush(x+(i+0.5)*(w/n)+rr(-2,2), py-rr(1,3), rr(2.6,5.2));
        const nv=Math.floor(rr(2,5));
        for(let i=0;i<nv;i++)
          vine(x+rr(4,w-4), py+5, rr(12,44));
        if(rnd()<0.35)
          branch(x+rr(8,w-8), py-2, -Math.PI/2+rr(-0.35,0.35), rr(8,14), 3);
      }
    }

    // cascading ivy walls
    const nc=Math.floor(rr(2,4));
    for(let c=0;c<nc;c++){
      const gx=x+rr(6,w-20), gw=rr(8,18);
      const gy1=top+rr(10,(base-top)*0.5);
      const gy2=Math.min(base-20, gy1+rr(40,150));
      const count=Math.floor((gy2-gy1)*gw/13);
      for(let i=0;i<count;i++)
        bush(gx+rr(0,gw), gy1+rr(0,gy2-gy1), rr(2.5,5));
      const nd=Math.floor(rr(2,4));
      for(let i=0;i<nd;i++)
        vine(gx+rr(0,gw), gy2, rr(10,36));
    }

    // sparkle glints
    const ns=Math.floor(rr(2,5));
    for(let i=0;i<ns;i++){
      const gx=x+rr(4,w-4), gy=top+rr(10,(base-top)*0.6), r=rr(3,6);
      ctx.strokeStyle='rgba(255,255,255,0.9)'; ctx.lineWidth=1;
      ctx.beginPath();
      ctx.moveTo(gx-r,gy); ctx.lineTo(gx+r,gy);
      ctx.moveTo(gx,gy-r); ctx.lineTo(gx,gy+r);
      ctx.stroke();
    }
    ctx.restore();

    // rooftop garden
    ctx.fillStyle='#cfd8dc';
    ctx.fillRect(x-3,top-5,w+6,6);
    for(let i=0;i<=w/8;i++)
      bush(x+rr(2,w-2), top-6-rr(1,3), rr(3,5.5));
    const nt=Math.floor(rr(1,3));
    for(let i=0;i<nt;i++){
      const tx=x+rr(10,w-10);
      ctx.strokeStyle='#5d4037'; ctx.lineWidth=2;
      ctx.beginPath(); ctx.moveTo(tx,top-5); ctx.lineTo(tx,top-5-rr(8,14)); ctx.stroke();
      for(let k=0;k<5;k++)
        bush(tx+rr(-6,6), top-6-rr(8,16), rr(3,5));
    }
    branch(x+rr(8,w-8), top-5, -Math.PI/2+rr(-0.3,0.3), rr(10,16), 3);

    // outline
    ctx.strokeStyle='rgba(30,60,95,0.35)'; ctx.lineWidth=1.5;
    ctx.strokeRect(x+0.5,top+0.5,w-1,base-top-1);
  }

  tower(150,46,150,0.45);   // slim rear tower
  tower(36,112,96,0.55);    // left
  tower(206,138,42,0.72);   // center tallest
  tower(392,102,128,0.5);   // right

  // antenna on center tower
  ctx.strokeStyle='#9fb4c6'; ctx.lineWidth=2;
  ctx.beginPath(); ctx.moveTo(275,42); ctx.lineTo(275,18); ctx.stroke();
  ctx.fillStyle='#ff5252';
  ctx.beginPath(); ctx.arc(275,16,2.4,0,Math.PI*2); ctx.fill();

  // ---------------- FOREGROUND PARK ----------------
  const pg=ctx.createLinearGradient(0,440,0,S);
  pg.addColorStop(0,'rgba(62,125,58,0.96)');
  pg.addColorStop(1,'#173f1e');
  ctx.fillStyle=pg;
  ctx.beginPath();
  ctx.moveTo(0,S); ctx.lineTo(0,462);
  ctx.quadraticCurveTo(128,446,256,456);
  ctx.quadraticCurveTo(384,466,512,450);
  ctx.lineTo(512,S);
  ctx.closePath(); ctx.fill();

  // winding pathways
  function path(pts){
    ctx.lineCap='round'; ctx.lineJoin='round';
    for(const [wd,col] of [[17,'#c9b78e'],[10,'#e6dab8']]){
      ctx.strokeStyle=col; ctx.lineWidth=wd;
      ctx.beginPath(); ctx.moveTo(pts[0][0],pts[0][1]);
      for(let i=1;i<pts.length-1;i++){
        const mx=(pts[i][0]+pts[i+1][0])/2, my=(pts[i][1]+pts[i+1][1])/2;
        ctx.quadraticCurveTo(pts[i][0],pts[i][1],mx,my);
      }
      ctx.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]);
      ctx.stroke();
    }
  }
  path([[28,518],[66,494],[95,470]]);
  path([[250,520],[258,494],[272,468]]);
  path([[488,518],[458,496],[442,470]]);
  path([[158,520],[188,502],[212,486]]);
  path([[340,520],[330,500],[330,482]]);

  // dense tree canopy
  for(let i=0;i<120;i++){
    const y=rr(450,520);
    const t=(y-450)/70;
    const r=rr(4,9)+t*rr(6,13);
    const x=rr(-8,S+8);
    ctx.fillStyle='rgba(0,20,0,0.25)';
    ctx.beginPath(); ctx.arc(x+2,y+3,r,0,Math.PI*2); ctx.fill();
    ctx.fillStyle=pick(GREENS);
    ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    ctx.fillStyle='rgba(220,255,200,0.22)';
    ctx.beginPath(); ctx.arc(x-r*0.32,y-r*0.35,r*0.5,0,Math.PI*2); ctx.fill();
  }
  // a few large corner trees
  for(const [tx,ty,tr] of [[-6,516,26],[518,514,28],[60,522,20],[470,524,22]]){
    ctx.fillStyle='rgba(0,20,0,0.3)';
    ctx.beginPath(); ctx.arc(tx+3,ty+4,tr,0,Math.PI*2); ctx.fill();
    for(let k=0;k<7;k++){
      ctx.fillStyle=pick(GREENS);
      ctx.beginPath(); ctx.arc(tx+rr(-tr*0.6,tr*0.6), ty+rr(-tr*0.6,tr*0.4), rr(tr*0.4,tr*0.7), 0, Math.PI*2); ctx.fill();
    }
    ctx.fillStyle='rgba(220,255,200,0.25)';
    ctx.beginPath(); ctx.arc(tx-tr*0.3,ty-tr*0.4,tr*0.45,0,Math.PI*2); ctx.fill();
  }

  // soft vignette
  const vg=ctx.createRadialGradient(S/2,S/2,S*0.35,S/2,S/2,S*0.75);
  vg.addColorStop(0,'rgba(0,0,0,0)');
  vg.addColorStop(1,'rgba(10,25,45,0.18)');
  ctx.fillStyle=vg; ctx.fillRect(0,0,S,S);
}