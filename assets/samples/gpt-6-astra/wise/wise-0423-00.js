async function render(stage) {
  const W = 512, H = 512, S = 2;
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#344b28";
  const canvas = document.createElement("canvas");
  canvas.width = W * S;
  canvas.height = H * S;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 183729;
  const rand = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const rr = (a, b) => a + rand() * (b - a);
  const pick = a => a[Math.floor(rand() * a.length)];
  const ellipse = (c, x, y, rx, ry, fill, a = 0) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, a, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  };

  let bg = ctx.createLinearGradient(0, 0, 400, 512);
  bg.addColorStop(0, "#d6ddaa");
  bg.addColorStop(.28, "#829b60");
  bg.addColorStop(.6, "#476443");
  bg.addColorStop(1, "#192e24");
  ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);

  const distant = document.createElement("canvas");
  distant.width = 1024; distant.height = 1024;
  const d = distant.getContext("2d"); d.scale(2, 2);
  for (let i = 0; i < 380; i++) {
    const x = rr(-50, 562), y = rr(-40, 550), r = rr(8, 44);
    ellipse(d, x, y, r, r * rr(.5, 1.7), pick([
      "#889e5d", "#b5c184", "#536d42", "#344d35", "#718b53", "#d5d9ab"
    ]));
  }
  for (let i = 0; i < 110; i++) {
    let x = rr(0, 512), y = rr(155, 510);
    d.strokeStyle = pick(["#768e47", "#415c36", "#99aa61"]);
    d.lineWidth = rr(1, 4);
    d.beginPath(); d.moveTo(x + rr(-25, 25), 550);
    d.quadraticCurveTo(x - 20, y + 90, x, y); d.stroke();
    ellipse(d, x, y, rr(3, 12), rr(3, 8), pick(["#bd718d", "#e4a4b4", "#d3b5db", "#e2b757", "#eee5bd", "#996184"]));
  }
  ctx.save(); ctx.filter = "blur(12px)"; ctx.drawImage(distant, 0, 0, 512, 512); ctx.restore();

  for (let i = 0; i < 85; i++) {
    let x = rr(-30, 540), y = rr(0, 380), r = rr(2, 20);
    let g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(255,248,189,${rr(.04, .24)})`);
    g.addColorStop(.8, "rgba(248,242,183,.035)");
    g.addColorStop(1, "rgba(255,249,202,0)");
    ctx.fillStyle = g; ctx.fillRect(x-r, y-r, r*2, r*2);
  }

  function leaf(x, y, length, width, angle, color) {
    ctx.save(); ctx.translate(x, y); ctx.rotate(angle);
    let g = ctx.createLinearGradient(0, -width, 0, width);
    g.addColorStop(0, "#9cab5b"); g.addColorStop(.42, color); g.addColorStop(1, "#243f29");
    ctx.beginPath(); ctx.moveTo(0, 0);
    ctx.bezierCurveTo(length*.24, -width, length*.78, -width*.7, length, 0);
    ctx.bezierCurveTo(length*.63, width*.7, length*.2, width*.7, 0, 0);
    ctx.fillStyle = g; ctx.fill();
    ctx.strokeStyle = "rgba(190,202,119,.34)"; ctx.lineWidth = .6;
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(length*.93, 0); ctx.stroke();
    for(let j=1;j<6;j++) {
      let u=j/7;
      ctx.beginPath(); ctx.moveTo(length*u,0); ctx.lineTo(length*(u+.13),-width*.44); ctx.stroke();
    }
    ctx.restore();
  }
  function stem(x, y, baseX, thickness = 2, leaves = true) {
    ctx.beginPath(); ctx.moveTo(baseX, 540);
    ctx.bezierCurveTo(baseX-9, y+115, x+7, y+70, x, y);
    ctx.strokeStyle = "#254b2a"; ctx.lineWidth = thickness+1.1; ctx.stroke();
    ctx.strokeStyle = "#809450"; ctx.lineWidth = thickness*.5; ctx.stroke();
    if(leaves) {
      for(let k=0;k<3;k++){
        let t=.3+k*.22, lx=x+(baseX-x)*t, ly=y+(530-y)*t;
        leaf(lx,ly,rr(24,50),rr(5,11), k%2 ? -.65 : -2.5, pick(["#4b713d","#527c40","#668443"]));
      }
    }
  }

  ctx.save(); ctx.filter = "blur(2.1px)";
  for(let i=0;i<58;i++){
    let x=rr(-20,530), y=rr(260,490);
    stem(x,y,x+rr(-65,65),rr(.6,1.5),false);
    leaf(x,y+rr(20,60),rr(20,65),rr(3,9),rr(-3,-.3),"#4f7541");
  }
  ctx.restore();

  function flower(x, y, radius, palette, tilt = .72, rotation = 0, count = 12) {
    ctx.save(); ctx.translate(x,y); ctx.rotate(rotation);
    const [dark, mid, light] = palette;
    for(let layer=0;layer<2;layer++){
      for(let i=0;i<count;i++){
        const a=i*Math.PI*2/count+layer*.22+rr(-.045,.045);
        const len=radius*rr(.82,1.13)*(layer ? .84:1);
        const w=radius*rr(.18,.27);
        ctx.save(); ctx.scale(1,tilt); ctx.rotate(a);
        let g=ctx.createLinearGradient(0,0,0,-len);
        g.addColorStop(0,dark); g.addColorStop(.38,mid); g.addColorStop(.83,light); g.addColorStop(1,mid);
        ctx.beginPath(); ctx.moveTo(-w*.28,-2);
        ctx.bezierCurveTo(-w*.55,-len*.35,-w*1.12,-len*.8,-w*.65,-len*.94);
        ctx.bezierCurveTo(-w*.3,-len*1.04,w*.26,-len*1.02,w*.69,-len*.93);
        ctx.bezierCurveTo(w,-len*.73,w*.49,-len*.28,w*.22,-2);
        ctx.closePath(); ctx.fillStyle=g; ctx.fill();
        ctx.strokeStyle="rgba(255,226,239,.17)"; ctx.lineWidth=.45; ctx.stroke();
        for(let j=-1;j<=1;j++){
          ctx.beginPath();ctx.moveTo(j*w*.12,-radius*.22);
          ctx.quadraticCurveTo(j*w*.42,-len*.58,j*w*.38,-len*.91);
          ctx.strokeStyle= layer ? "rgba(255,240,241,.16)" : "rgba(107,25,72,.16)";
          ctx.lineWidth=.5;ctx.stroke();
        }
        ctx.restore();
      }
    }
    let cr=radius*.22;
    ellipse(ctx,0,0,cr*1.18,cr*.85,"#604322");
    for(let i=0;i<145;i++){
      let a=rr(0,Math.PI*2),r=Math.sqrt(rand())*cr;
      let px=Math.cos(a)*r,py=Math.sin(a)*r*.72;
      ellipse(ctx,px,py-1,rr(.45,1.15),rr(.5,1.1),pick(["#e8bd45","#dd9c20","#f9d469","#a67721","#795120"]));
    }
    ctx.restore();
  }

  const pink=["#9e285e","#d95d92","#f7a4bf"];
  const pale=["#bd648d","#edabca","#f9d8e4"];
  const white=["#b4b79c","#eeeeda","#fffced"];
  for(let i=0;i<21;i++){
    const x=rr(-10,525),y=rr(258,425),r=rr(8,17);
    ctx.save();ctx.filter="blur(1.1px)";
    stem(x,y,x+rr(-35,35),1,false);
    flower(x,y,r,pick([pink,pale,white]),rr(.5,.8),rr(-.3,.3),10);
    ctx.restore();
  }

  const blooms=[
    [45,340,25,pale,.66,-.22],[110,286,27,pink,.65,.15],
    [181,382,31,pale,.73,-.1],[250,323,22,white,.6,.18],
    [353,357,33,pink,.67,-.2],[455,292,27,pale,.62,.3],
    [493,401,32,pink,.8,-.3],[75,456,37,pink,.8,.12],
    [284,469,33,pale,.73,-.1],[411,480,38,white,.8,.15]
  ];
  blooms.forEach(([x,y,r,p,t,a])=>stem(x,y,x+rr(-38,38),2.1,true));
  for(let i=0;i<25;i++){
    let x=rr(0,512),y=rr(380,550);
    leaf(x,y,rr(28,72),rr(4,12),rr(-3,-.2),pick(["#416535","#365f36","#658647"]));
  }
  blooms.forEach(v=>flower(...v));

  // Slender purple verbena in the sun.
  for (const [x,y] of [[23,235],[206,236],[394,251],[477,211]]) {
    stem(x,y,x+rr(-20,20),1.1,false);
    for(let j=0;j<20;j++){
      let xx=x+rr(-10,10), yy=y+rr(-7,10);
      for(let k=0;k<4;k++)ellipse(ctx,xx+Math.cos(k*1.57)*2,yy+Math.sin(k*1.57)*2,2.2,1.6,pick(["#aa82b6","#d3b5d6","#795491"]));
      ellipse(ctx,xx,yy,.7,.7,"#e4d2c0");
    }
  }

  function butterfly(x,y,size,rotation,kind="monarch",asym=1) {
    ctx.save();ctx.translate(x,y);ctx.rotate(rotation);ctx.scale(size,size);
    const wing = (side) => {
      ctx.save();ctx.scale(side*(side===1?asym:1),1);
      const upper = new Path2D();
      upper.moveTo(0,1);
      upper.bezierCurveTo(10,-15,29,-45,47,-48);
      upper.bezierCurveTo(57,-50,55,-34,50,-21);
      upper.bezierCurveTo(45,-8,24,4,4,10);
      upper.closePath();
      const lower = new Path2D();
      lower.moveTo(3,4);
      lower.bezierCurveTo(17,3,37,6,41,18);
      lower.bezierCurveTo(45,29,32,42,22,40);
      lower.bezierCurveTo(10,41,4,23,1,10);lower.closePath();
      let g=ctx.createLinearGradient(0,15,43,-40);
      if(kind==="white"){
        g.addColorStop(0,"#b9b789");g.addColorStop(.4,"#f2eec7");g.addColorStop(1,"#fffce5");
      }else{
        g.addColorStop(0,"#a64a12");g.addColorStop(.35,"#ed831f");g.addColorStop(.75,"#ffae42");g.addColorStop(1,"#f2a03a");
      }
      for(const path of [lower,upper]){
        ctx.fillStyle="#29251e";ctx.fill(path);
        ctx.save();ctx.clip(path);
        ctx.fillStyle=g;ctx.fill(path);
        ctx.strokeStyle=kind==="white"?"#555845":"#211e19";
        ctx.lineWidth=kind==="white"?2.5:6.4;ctx.stroke(path);
        if(kind==="monarch"){
          ctx.strokeStyle="#30251c";ctx.lineWidth=1.15;
          const veins=[
            [3,6,18,-13,39,-44],[3,6,24,-5,51,-28],
            [3,6,24,2,48,-16],[3,6,21,-19,27,-37],
            [5,10,19,15,39,18],[5,10,17,23,32,37],
            [5,10,11,28,20,39],[5,6,23,8,37,11]
          ];
          veins.forEach(v=>{
            ctx.beginPath();ctx.moveTo(v[0],v[1]);ctx.quadraticCurveTo(v[2],v[3],v[4],v[5]);ctx.stroke();
          });
          ctx.beginPath();ctx.moveTo(15,-12);ctx.lineTo(27,-12);ctx.lineTo(34,-6);
          ctx.moveTo(22,-25);ctx.lineTo(34,-21);ctx.lineTo(42,-24);
          ctx.moveTo(17,22);ctx.lineTo(27,24);ctx.lineTo(34,29);
          ctx.stroke();
        } else {
          ellipse(ctx,32,-16,3.1,4.4,"#535442",-.4);
          ellipse(ctx,20,19,2,2.8,"rgba(92,100,62,.3)");
          ctx.strokeStyle="rgba(116,122,80,.24)";ctx.lineWidth=.6;
          for(let k=0;k<6;k++){
            ctx.beginPath();ctx.moveTo(3,7);ctx.lineTo(14+k*6,-37+k*8);ctx.stroke();
          }
        }
        for(let k=0;k<850;k++){
          const px=rr(0,57),py=rr(-51,43);
          ctx.fillStyle=rand()>.5?"rgba(255,235,165,.12)":"rgba(74,36,10,.10)";
          ctx.fillRect(px,py,rr(.15,.55),rr(.2,.75));
        }
        ctx.restore();
      }
      if(kind==="monarch"){
        const dots=[[46,-44],[50,-37],[48,-29],[44,-21],[38,-13],[31,-7],[23,-2],
          [37,17],[38,23],[34,29],[29,34],[23,36],[17,34],[12,29]];
        dots.forEach(([px,py],i)=>{
          ellipse(ctx,px,py,i<7?1.1:1,1.45,"#f4edcb",.5);
        });
        [[39,-39],[43,-33],[39,-26],[32,-29]].forEach(([px,py])=>ellipse(ctx,px,py,1.3,1.8,"#ffe1a0",.4));
      }
      ctx.restore();
    };
    wing(-1);wing(1);
    ctx.shadowColor="rgba(0,0,0,.3)";ctx.shadowBlur=2;
    ellipse(ctx,0,10,2.5,13,"#272923",-.03);
    ctx.shadowBlur=0;
    ellipse(ctx,0,-1,3.1,5,"#302d22");
    ellipse(ctx,0,-7,2.7,2.7,"#24271f");
    ctx.strokeStyle="#c5b687";ctx.lineWidth=.55;
    ctx.beginPath();ctx.moveTo(-.7,0);ctx.lineTo(-.6,18);ctx.stroke();
    ctx.strokeStyle="#282a20";ctx.lineWidth=.65;
    for(const sign of [-1,1]){
      ctx.beginPath();ctx.moveTo(sign*1.3,-8);
      ctx.quadraticCurveTo(sign*5,-16,sign*8,-18);ctx.stroke();
      ellipse(ctx,sign*8,-18,.8,.8,"#28291f");
      for(let k=0;k<3;k++){
        ctx.beginPath();ctx.moveTo(sign*2,k*3);
        ctx.lineTo(sign*(5+k),5+k*3);ctx.lineTo(sign*(7+k),3+k*4);ctx.stroke();
      }
    }
    ctx.restore();
  }

  butterfly(311,192,1.04,.28,"monarch",.87);
  butterfly(120,151,.63,-.37,"monarch",.74);
  butterfly(413,105,.49,.4,"white",.83);
  butterfly(224,83,.30,-.24,"white",.7);
  butterfly(429,365,.40,-.6,"monarch",.62);

  // Fine foreground grasses.
  for(let i=0;i<33;i++){
    let x=rr(-20,540),y=rr(411,535);
    ctx.beginPath();ctx.moveTo(x+rr(-20,20),540);
    ctx.quadraticCurveTo(x-12,y+20,x+rr(-25,25),y-rr(10,45));
    ctx.lineWidth=rr(.5,1.5);ctx.strokeStyle=pick(["#73894d","#455f35","#9da565","#2e4c30"]);ctx.stroke();
  }
  let light=ctx.createRadialGradient(75,5,0,75,5,390);
  light.addColorStop(0,"rgba(255,246,191,.22)");
  light.addColorStop(.5,"rgba(253,232,164,.045)");
  light.addColorStop(1,"rgba(255,237,176,0)");
  ctx.fillStyle=light;ctx.fillRect(0,0,512,512);
  let vignette=ctx.createRadialGradient(256,235,160,256,235,375);
  vignette.addColorStop(0,"rgba(16,35,16,0)");
  vignette.addColorStop(1,"rgba(14,29,16,.24)");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,512,512);

  const image=ctx.getImageData(0,0,1024,1024);
  const pixels=image.data;
  for(let i=0;i<pixels.length;i+=4){
    const n=(rand()-.5)*4;
    pixels[i]+=n;pixels[i+1]+=n;pixels[i+2]+=n;
  }
  ctx.putImageData(image,0,0);
}