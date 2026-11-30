async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#b8d4e4";

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const r = (a, b) => a + (b - a) * rnd();

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function line(points, color, width = 1, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.stroke();
    ctx.restore();
  }

  function ellipse(x, y, rx, ry, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  // Winter sky
  const sky = ctx.createLinearGradient(0, 0, 0, 320);
  sky.addColorStop(0, "#7197b0");
  sky.addColorStop(0.42, "#a9c6d5");
  sky.addColorStop(0.78, "#dce6e5");
  sky.addColorStop(1, "#edf1ec");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle high atmospheric glow
  const glow = ctx.createRadialGradient(365, 118, 5, 365, 118, 230);
  glow.addColorStop(0, "rgba(255,255,244,.55)");
  glow.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 512, 300);

  // Soft distant clouds
  function cloud(x, y, s, alpha) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = "#f4f6f1";
    ctx.beginPath();
    ctx.ellipse(x, y + 9*s, 48*s, 12*s, 0, 0, Math.PI*2);
    ctx.ellipse(x - 25*s, y + 4*s, 27*s, 14*s, 0, 0, Math.PI*2);
    ctx.ellipse(x + 5*s, y - 6*s, 35*s, 22*s, 0, 0, Math.PI*2);
    ctx.ellipse(x + 36*s, y + 5*s, 28*s, 15*s, 0, 0, Math.PI*2);
    ctx.fill();
    ctx.restore();
  }
  cloud(93, 83, 1.02, .38);
  cloud(360, 61, .72, .34);
  cloud(443, 141, .9, .32);
  cloud(198, 132, .48, .2);

  // Far forest and snowy hills
  path([[0,225],[28,207],[48,213],[71,193],[95,211],[119,197],[149,215],[174,201],[202,215],[232,194],[257,213],[285,198],[314,215],[343,190],[370,207],[400,191],[424,208],[455,196],[512,212],[512,307],[0,307]], "#607b76");
  path([[0,244],[58,227],[111,235],[160,218],[207,233],[261,216],[309,229],[359,213],[415,232],[466,219],[512,227],[512,321],[0,321]], "#94a9a2");

  // Far snowy banks
  path([[0,270],[65,255],[131,267],[204,249],[274,263],[338,246],[407,258],[512,244],[512,345],[0,345]], "#dce5df");
  for (let i = 0; i < 75; i++) {
    const x = r(0, 512), y = r(254, 292);
    line([[x, y], [x + r(8, 32), y + r(-2, 3)]], "#b7cbc8", r(.4, 1.2), .35);
  }

  // Frozen waterway
  const ice = ctx.createLinearGradient(0, 286, 0, 512);
  ice.addColorStop(0, "#b8d4d9");
  ice.addColorStop(.3, "#cde1df");
  ice.addColorStop(.68, "#dce9e5");
  ice.addColorStop(1, "#a9c9d0");
  path([[0,290],[90,283],[169,294],[251,281],[328,289],[418,277],[512,286],[512,512],[0,512]], ice);

  // Waterway shadow edges
  path([[0,291],[88,284],[167,294],[251,281],[328,289],[418,277],[512,286],[512,297],[420,289],[330,301],[251,292],[169,305],[88,295],[0,302]], "rgba(102,145,157,.36)");
  for (let i = 0; i < 58; i++) {
    const y = r(305, 500);
    const x = r(0, 480);
    const len = r(8, 65) * (y / 420);
    line([[x, y], [x + len, y + r(-2, 2)]], rnd() > .35 ? "#f3f8f4" : "#87b4c1", r(.35, 1.4), r(.18, .5));
  }
  // Ice cracks
  for (let i = 0; i < 18; i++) {
    const x = r(15, 495), y = r(350, 500);
    const pts = [[x, y]];
    for (let j = 1; j < 4; j++) pts.push([pts[j-1][0] + r(-20,20), pts[j-1][1] + r(8,22)]);
    line(pts, "#76a9b6", .7, .27);
  }

  // Distant bare trees
  function bareTree(x, y, h, w, color, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = color;
    ctx.lineWidth = Math.max(1, h / 38);
    ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + r(-3,3), y-h);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      const yy = y - h * r(.18,.83);
      const len = w * r(.35,.72) * (1 - (yy-y+h)/h*.45);
      ctx.beginPath();
      ctx.moveTo(x, yy);
      ctx.lineTo(x-len*r(.35,1), yy-len*r(.15,.5));
      if (rnd() > .3) {
        ctx.moveTo(x, yy+2);
        ctx.lineTo(x+len*r(.35,1), yy-len*r(.1,.45));
      }
      ctx.stroke();
    }
    ctx.restore();
  }
  for (let i = 0; i < 28; i++) bareTree(r(0,512), r(264,286), r(25,55), r(15,32), "#586f6b", .35);

  // House shadow behind
  ellipse(284, 313, 116, 18, "#718a88", .28);

  // Main farmhouse body
  path([[157,193],[350,193],[364,306],[151,306]], "#704b42", "#493b3a", 1);
  // Brick gradient
  const brick = ctx.createLinearGradient(0, 190, 0, 310);
  brick.addColorStop(0, "#8a5a4a");
  brick.addColorStop(1, "#68453f");
  path([[157,195],[350,195],[364,306],[151,306]], brick);

  // Brick seams
  ctx.save();
  ctx.beginPath();
  ctx.rect(154, 196, 196, 108);
  ctx.clip();
  for (let y = 203; y < 307; y += 11) {
    line([[151,y],[357,y]], "rgba(57,41,38,.22)", .7);
    const offset = ((Math.floor((y-203)/11)) % 2) * 11;
    for (let x = 151 - offset; x < 365; x += 22) {
      line([[x,y],[x+r(-1,1),y+11]], "rgba(55,39,36,.20)", .65);
    }
  }
  ctx.restore();

  // Front gable
  path([[174,194],[229,145],[285,194]], "#754b43", "#4b3c3b", 1);
  path([[177,192],[229,150],[282,192]], "#8d5c4c");
  for (let y = 170; y < 192; y += 9) line([[229-(y-148)*.8,y],[229+(y-148)*.8,y]], "rgba(52,39,37,.24)", .7);

  // Porch
  path([[202,226],[322,226],[334,306],[190,306]], "rgba(56,46,43,.5)");
  path([[195,224],[324,224],[333,235],[190,235]], "#503f3b");
  // porch posts
  for (const x of [205,263,316]) {
    ctx.fillStyle = "#604744";
    ctx.fillRect(x-3,229,6,76);
    ctx.fillStyle = "rgba(232,235,224,.45)";
    ctx.fillRect(x-3,229,2,76);
  }
  // porch steps
  path([[193,302],[326,302],[333,310],[187,310]], "#574744");
  path([[186,309],[334,309],[338,316],[181,316]], "#b8b9aa");

  // Door
  ctx.fillStyle = "#3e4240";
  ctx.fillRect(244,243,31,63);
  ctx.strokeStyle = "#987957";
  ctx.lineWidth = 1;
  ctx.strokeRect(244,243,31,63);
  line([[259,244],[259,305]], "#242d2c", 1);
  ellipse(270,274,1.6,1.6,"#c5a36d");

  // Windows
  function window(x, y, w, h) {
    ctx.fillStyle = "#273a40";
    ctx.fillRect(x,y,w,h);
    ctx.fillStyle = "#91b5bb";
    ctx.fillRect(x+3,y+3,w-6,h-6);
    const g = ctx.createLinearGradient(x,y,x+w,y+h);
    g.addColorStop(0,"rgba(240,249,231,.55)");
    g.addColorStop(1,"rgba(44,78,89,.15)");
    ctx.fillStyle = g;
    ctx.fillRect(x+3,y+3,w-6,h-6);
    line([[x+w/2,y+2],[x+w/2,y+h-2]], "#343d3a", 1.3);
    line([[x+2,y+h/2],[x+w-2,y+h/2]], "#343d3a", 1.3);
    ctx.strokeStyle = "#b4aaa0";
    ctx.lineWidth = 2;
    ctx.strokeRect(x,y,w,h);
  }
  window(181,215,31,34);
  window(289,215,31,34);
  window(174,256,27,31);

  // Chimneys
  function chimney(x, y, w, h) {
    ctx.fillStyle = "#775047";
    ctx.fillRect(x,y,w,h);
    ctx.fillStyle = "#a36d59";
    ctx.fillRect(x+2,y+2,w-4,h-2);
    ctx.fillStyle = "#3e4140";
    ctx.fillRect(x-2,y-3,w+4,5);
    path([[x+1,y],[x+w-1,y],[x+w-3,y+7],[x+2,y+7]], "#eef0e9");
    for(let yy=y+11;yy<y+h;yy+=9) line([[x+1,yy],[x+w-1,yy]],"#543d3c",.7,.45);
  }
  chimney(188,112,25,82);
  chimney(294,105,26,88);

  // Roof and snow
  path([[143,198],[226,124],[365,194],[354,205],[226,145],[154,208]], "#303c40");
  path([[145,193],[226,119],[367,189],[360,198],[226,135],[153,202]], "#37464a");
  path([[142,190],[226,116],[370,187],[365,196],[226,130],[148,200]], "#edf2ed");
  path([[154,193],[226,130],[365,194],[359,200],[226,143],[158,205]], "#d5e3e2");
  line([[154,193],[226,130],[365,194]], "#ffffff", 2, .7);

  // Roof snow irregular edges
  for (let i=0;i<13;i++) {
    const x = 160+i*13;
    const y = 190-(x-154)*.47;
    line([[x,y],[x+r(2,8),y+r(2,5)]], "#ffffff", r(1,3), .7);
  }

  // Snow on foundation
  path([[146,302],[369,302],[378,312],[142,312]], "#edf2eb");
  for (let i=0;i<18;i++) ellipse(r(148,367),r(308,317),r(2,7),r(.5,1.6),"#ffffff",.75);

  // Foreground bare trees
  function foregroundTree(x, base, h, spread, side = 1) {
    const col = "#3f3b38";
    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = col;
    ctx.lineWidth = Math.max(2, h/42);
    ctx.beginPath();
    ctx.moveTo(x,base);
    ctx.lineTo(x+side*5,base-h*.45);
    ctx.lineTo(x+side*2,base-h);
    ctx.stroke();
    const branches = [
      [.22,.55],[.32,.38],[.42,.55],[.52,.30],[.64,.45],[.73,.24],[.83,.38],[.9,.18]
    ];
    branches.forEach((b, i) => {
      const yy = base-h*b[0];
      const dir = i%2 ? -side : side;
      const reach = spread*b[1];
      ctx.lineWidth = Math.max(1,h/65);
      ctx.beginPath();
      ctx.moveTo(x+side*5*(1-b[0]), yy);
      ctx.quadraticCurveTo(x+dir*reach*.35,yy-r*3-5,x+dir*reach,yy-reach*.48);
      ctx.stroke();
      if (i>2) {
        ctx.lineWidth = .9;
        ctx.beginPath();
        ctx.moveTo(x+dir*reach*.65,yy-reach*.3);
        ctx.lineTo(x+dir*reach*.9,yy-reach*.66);
        ctx.stroke();
      }
    });
    ctx.restore();
  }
  foregroundTree(32,340,135,95,1);
  foregroundTree(474,330,150,112,-1);
  foregroundTree(414,310,83,57,-1);

  // Fence in front of house and water bank
  ctx.save();
  ctx.strokeStyle = "#5a493d";
  ctx.lineCap = "round";
  const railY = 322;
  line([[0,322],[121,326],[204,321],[303,327],[412,320],[512,326]], "#59483d", 5);
  line([[0,340],[120,344],[204,339],[303,346],[412,338],[512,343]], "#655144", 4);
  for (let x = 15; x < 520; x += 47) {
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(x,307+r(-2,2));
    ctx.lineTo(x+r(-1,1),355);
    ctx.stroke();
    ctx.fillStyle = "#8b725d";
    ctx.beginPath();
    ctx.moveTo(x-3,307);
    ctx.lineTo(x+2,302);
    ctx.lineTo(x+5,309);
    ctx.lineTo(x+1,313);
    ctx.closePath();
    ctx.fill();
    line([[x-2,310],[x+1,305]], "#eef1e9", 1.4, .8);
  }
  ctx.restore();

  // Snow over fence rails
  line([[0,319],[121,323],[204,318],[303,324],[412,317],[512,323]], "#f0f2eb", 2, .85);
  line([[0,337],[120,341],[204,336],[303,343],[412,335],[512,340]], "#dce5e0", 1.4, .75);

  // Snowbanks around scene
  path([[0,348],[34,342],[76,350],[118,342],[167,351],[206,344],[262,353],[307,344],[363,351],[417,342],[470,350],[512,343],[512,373],[0,373]], "#edf1eb");
  for (let i=0;i<38;i++) {
    ellipse(r(0,512),r(347,366),r(4,16),r(.4,1.8),"#ffffff",r(.35,.9));
  }

  // Foreground snow patches
  path([[0,430],[48,416],[92,426],[132,416],[179,431],[221,421],[268,435],[313,425],[358,439],[405,424],[454,434],[512,419],[512,512],[0,512]], "rgba(235,242,237,.42)");
  for (let i=0;i<35;i++) {
    const x=r(0,512), y=r(380,505);
    ellipse(x,y,r(2,15),r(.3,1.5),"#f5f8f4",r(.2,.65));
  }

  // A few crisp ice glints
  for (let i=0;i<15;i++) {
    const x=r(10,500), y=r(380,490);
    line([[x,y],[x+r(8,30),y+r(-1,1)]],"#ffffff",.8,.55);
  }

  // Fine atmospheric grain
  for (let i=0;i<1100;i++) {
    const x=r(0,512), y=r(0,512);
    ctx.fillStyle = rnd()>.5 ? "rgba(255,255,255,.025)" : "rgba(25,50,55,.018)";
    ctx.fillRect(x,y,1,1);
  }
}