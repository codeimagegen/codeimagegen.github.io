async function render(stage) {
  const canvas = document.createElement("canvas");
  const S = 2;
  canvas.width = canvas.height = 512 * S;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#a7d8e9";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 718193;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const rand = (a, b) => a + rnd() * (b - a);
  const mix = (a, b, t) => a + (b - a) * t;
  const point = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];
  function polygon(p, color) {
    ctx.beginPath();
    p.forEach((v, i) => i ? ctx.lineTo(...v) : ctx.moveTo(...v));
    ctx.closePath();
    if (color) { ctx.fillStyle = color; ctx.fill(); }
  }
  function line(a, b, color, width = 1) {
    ctx.beginPath(); ctx.moveTo(...a); ctx.lineTo(...b);
    ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke();
  }
  function ellipse(x, y, rx, ry, color) {
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = color; ctx.fill();
  }

  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#55a9d4");
  sky.addColorStop(.52, "#add8e7");
  sky.addColorStop(1, "#e7eee2");
  ctx.fillStyle = sky; ctx.fillRect(0, 0, 512, 512);
  const glow = ctx.createRadialGradient(60, 25, 0, 60, 25, 380);
  glow.addColorStop(0, "rgba(255,249,210,.42)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow; ctx.fillRect(0, 0, 512, 512);

  // The metropolitan horizon dissolves into pale atmospheric layers.
  for (let layer = 0; layer < 3; layer++) {
    const base = 326 + layer * 22;
    for (let x = -15; x < 530;) {
      const w = rand(7, 24), h = rand(14, 66) * (.65 + layer * .18);
      const y = base - h;
      const v = Math.floor(rand(-10, 10));
      ctx.fillStyle = `rgb(${167 - layer * 16 + v},${191 - layer * 15 + v},${193 - layer * 14 + v})`;
      ctx.fillRect(x, y, w, h);
      ctx.fillStyle = `rgba(240,240,218,${.25 + layer * .07})`;
      ctx.fillRect(x, y, 2, h);
      if (rnd() < .25) {
        polygon([[x,y],[x+w/2,y-rand(4,12)],[x+w,y]], "#a9bab8");
        if (rnd() < .4) line([x+w/2,y-5],[x+w/2,y-19],"#a2b7ba",.6);
      }
      for (let yy = y + 5; yy < base; yy += 5)
        for (let xx = x + 4; xx < x + w - 2; xx += 4) {
          ctx.fillStyle = rnd() < .5 ? "rgba(78,117,126,.25)" : "rgba(236,238,219,.3)";
          ctx.fillRect(xx, yy, 1.4, 2.3);
        }
      x += w + rand(2, 6);
    }
  }
  const ground = ctx.createLinearGradient(0, 340, 0, 512);
  ground.addColorStop(0, "#8dada0");
  ground.addColorStop(.5, "#71947b");
  ground.addColorStop(1, "#355f47");
  polygon([[0,346],[512,334],[512,512],[0,512]],ground);

  function bush(x, y, r, bright = 1, count = 23) {
    ellipse(x + r * .13, y + r * .3, r, r * .47, "rgba(16,49,36,.36)");
    const palette = bright > .8
      ? ["#214e35","#315e39","#426e3e","#527e42","#72954b","#88a554","#a2b666"]
      : ["#173d30","#244d32","#345c37","#426a3a","#5d7b42"];
    for (let k = 0; k < count; k++) {
      const a = rand(0, Math.PI * 2), d = Math.sqrt(rnd());
      const dx = Math.cos(a) * r * d, dy = Math.sin(a) * r * .66 * d;
      const light = Math.max(0, Math.min(palette.length - 1,
        Math.floor((1 - (dx / r + dy / r) * .35) * rnd() * palette.length)));
      ellipse(x + dx, y + dy, rand(.55, 1.75) * Math.max(.65, r / 7),
        rand(.45, 1.2) * Math.max(.7, r / 7), palette[light]);
    }
  }
  for (let i = 0; i < 380; i++) {
    const y = rand(345, 466);
    bush(rand(-10, 522), y, rand(3, 8) * (y - 270) / 150, 1, 15);
  }

  function tower(o) {
    const {A, B, C, h, floors, bright} = o;
    const lean = o.lean || 0;
    const at = (v, t) => [v[0] + lean * t, v[1] + h * t];
    const AB = at(A,1), BB = at(B,1), CB = at(C,1);
    // Broad sheets of reflective glass, divided into individually tinted units.
    for (const [L, R, isSide] of [[A,B,false],[B,C,true]]) {
      const botL = at(L,1), botR = at(R,1);
      const glass = ctx.createLinearGradient(L[0], 0, R[0], 330);
      glass.addColorStop(0, isSide ? "#acd8df" : "#719fa9");
      glass.addColorStop(.35, isSide ? "#6496a1" : "#476f7a");
      glass.addColorStop(.72, isSide ? "#a6c3bc" : "#6b9695");
      glass.addColorStop(1, "#3c6460");
      polygon([L,R,botR,botL], glass);
      const cols = Math.max(4,Math.round((R[0]-L[0])/8));
      for (let f = 0; f < floors; f++) {
        for (let j = 0; j < cols; j++) {
          const t0 = f/floors, t1 = (f+1)/floors;
          const p1 = at(point(L,R,j/cols),t0);
          const p2 = at(point(L,R,(j+1)/cols),t0);
          const p3 = at(point(L,R,(j+1)/cols),t1);
          const p4 = at(point(L,R,j/cols),t1);
          const n = rnd();
          polygon([p1,p2,p3,p4], n < .3 ? `rgba(218,239,222,${rand(.08,.32)})`
            : `rgba(15,57,68,${rand(.02,.25)})`);
          line(p1,p4,isSide ? "rgba(220,235,221,.48)" : "rgba(193,217,205,.38)",.55);
          line(p4,p3,"rgba(24,60,65,.58)",.8);
          if (rnd() < .25) line([p1[0]+1,p1[1]+2],[p4[0]+1,p4[1]-1],"rgba(245,245,205,.32)",.7);
        }
      }
      ctx.save();
      polygon([L,R,botR,botL]); ctx.clip();
      // Broken, elongated city reflections.
      for(let i=0;i<20;i++){
        const xx=rand(L[0],R[0]), yy=rand(L[1]+20,L[1]+h);
        const ww=rand(2,9), hh=rand(15,80);
        polygon([[xx,yy],[xx+ww,yy-ww*.2],[xx+ww+3,yy+hh],[xx+2,yy+hh+3]],
          rnd()<.5 ? "rgba(214,231,205,.10)" : "rgba(18,57,62,.13)");
      }
      ctx.restore();
    }
    line(A,AB,"rgba(220,228,207,.9)",1.5);
    line(B,BB,"#d6e2ce",1.5);
    line(C,CB,"rgba(226,236,221,.75)",1.2);

    // Cantilevered garden terraces with deep shadows and pale stone fascias.
    for (let f = 0; f <= floors; f++) {
      const t = f/floors;
      const a = at(A,t), b = at(B,t), c = at(C,t);
      const garden = f % 3 === 0 || f === floors || (f % 7 === 2);
      const ext = garden ? 4.8 : 1.9;
      const aa=[a[0]-ext,a[1]], bb=[b[0],b[1]-ext*.4], cc=[c[0]+ext,c[1]];
      polygon([[a[0],a[1]+1],[b[0],b[1]+1],[c[0],c[1]+1],
        [c[0],c[1]+4.5],[b[0],b[1]+4.5],[a[0],a[1]+4.5]],"rgba(11,38,36,.48)");
      polygon([aa,bb,cc,[cc[0],cc[1]+2],[bb[0],bb[1]+2],[aa[0],aa[1]+2]],
        garden ? "#b9c3ae" : "#94ada4");
      line(aa,bb,"#dce0c7",.8);
      line(bb,cc,"#e2e5d0",.85);
      if (!garden) continue;
      for (const [p,q,side] of [[aa,bb,0],[bb,cc,1]]) {
        line([p[0],p[1]-5],[q[0],q[1]-5],"rgba(206,225,210,.6)",.65);
        for(let j=0;j<=6;j++){
          const v=point(p,q,j/6);
          line(v,[v[0],v[1]-5],"rgba(204,223,211,.65)",.55);
        }
        const n=Math.round(Math.hypot(q[0]-p[0],q[1]-p[1])/4);
        for(let k=0;k<n;k++){
          if(rnd()<.13 && f !== 0)continue;
          const v=point(p,q,(k+.35)/n), r=rand(2.3,4.8);
          bush(v[0],v[1]-1.7,r,side ? 1 : bright,19);
          if(rnd()<.43){
            const len=rand(4,14);
            ctx.beginPath();ctx.moveTo(v[0],v[1]);
            ctx.quadraticCurveTo(v[0]-2,v[1]+len*.6,v[0]+rand(-2,2),v[1]+len);
            ctx.strokeStyle="#355d36";ctx.lineWidth=1;ctx.stroke();
            for(let z=2;z<len;z+=2)
              bush(v[0]+Math.sin(z)*1.1,v[1]+z,rand(.8,1.8),.7,5);
          }
        }
      }
      if (f % 6 === 0) {
        for(let k=0;k<3;k++){
          const v=point(aa,bb,rand(.12,.85));
          const th=rand(7,13);
          line([v[0],v[1]-2],[v[0]-.5,v[1]-th],"#5c6140",.8);
          bush(v[0]-.5,v[1]-th,rand(3.5,6),1,30);
        }
      }
    }
    polygon([[A[0]-3,A[1]-2],[B[0],B[1]-4],[C[0]+3,C[1]-2],
      [C[0]-8,C[1]-8],[B[0],B[1]-12],[A[0]+8,A[1]-9]],"#879c7d");
    for(let i=0;i<27;i++){
      const u=rnd(), v=point(A,B,u);
      bush(v[0]+rand(0,12),v[1]-rand(3,8),rand(2.4,5.3),1,22);
    }
  }

  // A more distant garden tower, softened by intervening air.
  tower({A:[230,170],B:[267,155],C:[300,173],h:216,floors:25,bright:.8});
  ctx.fillStyle="rgba(194,222,215,.12)";
  polygon([[225,147],[303,147],[307,395],[225,395]],ctx.fillStyle);

  tower({A:[307,63],B:[374,35],C:[427,61],h:345,floors:36,bright:.9,lean:6});
  tower({A:[79,114],B:[151,82],C:[207,108],h:289,floors:31,bright:1,lean:-3});

  // A small foreground pavilion and walkways woven into the woodland.
  ctx.save();
  ctx.beginPath();
  ctx.moveTo(243,383);
  ctx.bezierCurveTo(212,417,307,426,281,453);
  ctx.bezierCurveTo(259,476,204,468,179,516);
  ctx.strokeStyle="#596f58";ctx.lineWidth=13;ctx.stroke();
  ctx.strokeStyle="#c3bea0";ctx.lineWidth=8;ctx.stroke();
  ctx.strokeStyle="rgba(237,224,187,.65)";ctx.lineWidth=3;ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(512,437);ctx.bezierCurveTo(426,419,399,473,286,457);
  ctx.strokeStyle="#6e7f5f";ctx.lineWidth=9;ctx.stroke();
  ctx.strokeStyle="#c6c3a2";ctx.lineWidth=5;ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(0,456);ctx.bezierCurveTo(68,434,111,466,223,433);
  ctx.strokeStyle="#c6c5a7";ctx.lineWidth=5;ctx.stroke();
  ctx.restore();

  polygon([[329,428],[370,414],[398,426],[357,442]],"#aab9a0");
  polygon([[329,428],[357,442],[357,453],[329,439]],"#506e63");
  polygon([[357,442],[398,426],[398,438],[357,453]],"#799689");
  for(let i=0;i<30;i++)bush(rand(335,385),rand(424,432),rand(2,4),1,13);

  function tree(x,y,r){
    ellipse(x+5,y+5,r*1.3,r*.45,"rgba(16,43,31,.26)");
    line([x,y],[x-1,y-r*1.35],"#5e6041",Math.max(.6,r*.13));
    bush(x,y-r*.9,r,.9,Math.floor(r*6));
    bush(x-r*.25,y-r*1.25,r*.65,1,Math.floor(r*4));
  }
  for(let i=0;i<180;i++){
    const x=rand(-12,524),y=rand(399,520);
    // Preserve glimpses of the wandering central path.
    const pathx = y<448 ? 246+(y-400)*.6 : 285-(y-448)*1.45;
    if(Math.abs(x-pathx)<rand(11,24))continue;
    if(x>330&&x<399&&y>417&&y<451)continue;
    tree(x,y,rand(3,8)*(0.65+(y-380)/130));
  }
  for(let i=0;i<22;i++){
    const x=rand(-15,530),y=rand(491,531);
    if(x>162&&x<203)continue;
    tree(x,y,rand(9,17));
  }
  // Minute human figures lend the monumental towers a sense of scale.
  for(const [x,y] of [[273,448],[267,451],[224,480],[412,443],[239,412]]){
    ellipse(x+1.5,y+2,2,.65,"rgba(29,47,35,.25)");
    line([x,y-2.2],[x,y+.6],"#43554c",1);
    ellipse(x,y-3,.65,.75,"#d6c0a2");
  }

  // Fine photographic grain rather than perfectly smooth computer surfaces.
  const image = ctx.getImageData(0,0,1024,1024);
  const d=image.data;
  for(let i=0;i<d.length;i+=4){
    const n=(rnd()-.5)*5;
    d[i]+=n;d[i+1]+=n;d[i+2]+=n;
  }
  ctx.putImageData(image,0,0);
  const vignette=ctx.createRadialGradient(250,230,160,250,230,380);
  vignette.addColorStop(0,"rgba(16,50,48,0)");
  vignette.addColorStop(1,"rgba(16,50,48,.13)");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,512,512);
}