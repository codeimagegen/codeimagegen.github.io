async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "An ancient olive tree overlooking the Aegean countryside");
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 734219;
  function random() {
    seed |= 0;
    seed = seed + 0x6D2B79F5 | 0;
    let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
    t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
    return ((t ^ t >>> 14) >>> 0) / 4294967296;
  }
  const rnd = (a, b) => a + random() * (b - a);
  const pick = a => a[Math.floor(random() * a.length)];

  // Mediterranean sky.
  let g = ctx.createLinearGradient(0, 0, 0, 370);
  g.addColorStop(0, "#91b9cd");
  g.addColorStop(0.43, "#c4d7d8");
  g.addColorStop(0.78, "#eadfc4");
  g.addColorStop(1, "#f3d6a5");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);

  const haze = ctx.createRadialGradient(402, 104, 4, 402, 104, 210);
  haze.addColorStop(0, "rgba(255,244,204,.65)");
  haze.addColorStop(0.35, "rgba(255,230,184,.22)");
  haze.addColorStop(1, "rgba(255,225,180,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(180, 0, 332, 330);

  // Thin, sunlit clouds.
  ctx.save();
  ctx.filter = "blur(7px)";
  for (let i = 0; i < 17; i++) {
    ctx.fillStyle = `rgba(255,250,231,${rnd(.025, .09)})`;
    ctx.beginPath();
    ctx.ellipse(rnd(-30, 500), rnd(60, 215), rnd(30, 90), rnd(3, 10), rnd(-.12, .12), 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();

  // Remote mountains and islands.
  function ridge(points, color) {
    ctx.beginPath();
    ctx.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) ctx.lineTo(points[i][0], points[i][1]);
    ctx.lineTo(512, 354);
    ctx.lineTo(0, 354);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
  }
  ridge([[0,272],[30,258],[58,264],[91,235],[117,250],[149,226],[181,246],[213,240],[248,266],[278,249],[310,260],[345,228],[374,240],[405,211],[432,228],[461,218],[492,246],[512,238]], "#91a9ad");
  ridge([[0,289],[45,277],[77,284],[120,263],[157,277],[197,260],[237,285],[284,269],[326,282],[366,254],[397,268],[440,244],[474,261],[512,250]], "#829b9c");

  // Aegean water.
  g = ctx.createLinearGradient(0, 268, 0, 365);
  g.addColorStop(0, "#9ebdc0");
  g.addColorStop(.45, "#7fa9ae");
  g.addColorStop(1, "#a6b5a4");
  ctx.fillStyle = g;
  ctx.fillRect(0, 278, 512, 90);
  for (let i = 0; i < 145; i++) {
    const y = rnd(284, 353);
    const x = rnd(0, 512);
    ctx.strokeStyle = `rgba(${random() > .5 ? "236,229,195" : "59,111,119"},${rnd(.05,.2)})`;
    ctx.lineWidth = rnd(.35, .9);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + rnd(3, 25) * (y - 270) / 80, y + rnd(-.4, .4));
    ctx.stroke();
  }

  // Layered cultivated hills.
  ctx.beginPath();
  ctx.moveTo(0, 323);
  ctx.bezierCurveTo(75, 289, 123, 300, 191, 328);
  ctx.bezierCurveTo(260, 353, 333, 290, 398, 298);
  ctx.bezierCurveTo(451, 303, 477, 318, 512, 303);
  ctx.lineTo(512, 407);
  ctx.lineTo(0, 407);
  ctx.closePath();
  g = ctx.createLinearGradient(0, 300, 0, 410);
  g.addColorStop(0, "#909a70");
  g.addColorStop(1, "#a59c68");
  ctx.fillStyle = g;
  ctx.fill();

  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.bezierCurveTo(96, 322, 144, 356, 221, 350);
  ctx.bezierCurveTo(312, 342, 364, 316, 512, 337);
  ctx.lineTo(512, 430);
  ctx.lineTo(0, 430);
  ctx.closePath();
  ctx.fillStyle = "#a79d68";
  ctx.fill();

  // Tiny classical temple on the far slope.
  ctx.save();
  ctx.translate(421, 284);
  ctx.fillStyle = "rgba(62,72,61,.18)";
  ctx.beginPath();
  ctx.ellipse(0, 15, 32, 4, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#c9c2a4";
  ctx.fillRect(-22, 10, 44, 3);
  ctx.fillStyle = "#ddd2b2";
  ctx.beginPath();
  ctx.moveTo(-24, -4);
  ctx.lineTo(0, -14);
  ctx.lineTo(24, -4);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#b8b091";
  ctx.fillRect(-23, -3, 46, 3);
  for (let x = -17; x <= 17; x += 8.5) {
    ctx.fillStyle = "#e1d6b7";
    ctx.fillRect(x, 0, 3.3, 11);
    ctx.fillStyle = "rgba(92,91,72,.25)";
    ctx.fillRect(x + 2.3, 0, 1, 11);
  }
  ctx.restore();

  // Distant groves.
  function distantOlive(x, y, s) {
    ctx.strokeStyle = "rgba(68,69,46,.6)";
    ctx.lineWidth = s * .09;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + s * .03, y - s * .65);
    ctx.stroke();
    for (let i = 0; i < 8; i++) {
      ctx.fillStyle = pick(["rgba(70,87,60,.65)","rgba(91,105,72,.7)","rgba(115,122,83,.65)"]);
      ctx.beginPath();
      ctx.ellipse(x + rnd(-s*.35,s*.35), y - s*rnd(.55,.95), s*rnd(.22,.38), s*rnd(.14,.25), rnd(-.5,.5), 0, Math.PI*2);
      ctx.fill();
    }
  }
  [[30,341,18],[66,335,15],[105,348,21],[149,340,14],[358,331,15],[390,340,18],[475,329,17],[452,350,22]].forEach(v => distantOlive(...v));

  // Foreground earth.
  g = ctx.createLinearGradient(0, 355, 0, 512);
  g.addColorStop(0, "#a79a68");
  g.addColorStop(.48, "#948156");
  g.addColorStop(1, "#695b40");
  ctx.fillStyle = g;
  ctx.fillRect(0, 368, 512, 144);

  // Agricultural contours.
  ctx.strokeStyle = "rgba(222,199,133,.23)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 7; i++) {
    ctx.beginPath();
    ctx.moveTo(-20, 354 + i * 8);
    ctx.bezierCurveTo(110, 338 + i * 11, 342, 385 + i * 6, 540, 344 + i * 10);
    ctx.stroke();
  }

  // Dry-stone terrace wall behind the tree.
  ctx.fillStyle = "rgba(52,50,36,.24)";
  ctx.fillRect(0, 408, 512, 16);
  for (let row = 0; row < 2; row++) {
    let x = -18 + row * 13;
    while (x < 512) {
      const w = rnd(25, 49), h = rnd(16, 21), y = 384 + row * 19 + rnd(-2, 2);
      const shade = Math.floor(rnd(126, 166));
      ctx.beginPath();
      ctx.moveTo(x + 2, y + 2);
      ctx.lineTo(x + w - 4, y + rnd(0, 3));
      ctx.lineTo(x + w, y + h - 4);
      ctx.lineTo(x + w - 5, y + h);
      ctx.lineTo(x + 1, y + h - 1);
      ctx.closePath();
      ctx.fillStyle = `rgb(${shade+13},${shade+7},${shade-13})`;
      ctx.fill();
      ctx.strokeStyle = "rgba(63,60,43,.38)";
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.strokeStyle = "rgba(236,218,173,.22)";
      ctx.lineWidth = .7;
      ctx.beginPath();
      ctx.moveTo(x + 4, y + 4);
      ctx.lineTo(x + w - 6, y + 3);
      ctx.stroke();
      x += w - 1;
    }
  }

  // Soil texture and stones.
  for (let i = 0; i < 850; i++) {
    const x = rnd(0,512), y = rnd(405,512);
    ctx.fillStyle = pick(["rgba(48,43,29,.13)","rgba(225,199,142,.13)","rgba(104,91,54,.18)"]);
    ctx.fillRect(x, y, rnd(.4,2.2), rnd(.3,1.1));
  }

  // Tree's long shadow.
  ctx.save();
  ctx.filter = "blur(8px)";
  ctx.fillStyle = "rgba(43,46,30,.25)";
  ctx.beginPath();
  ctx.ellipse(277, 461, 143, 20, .08, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  const clusters = [
    [102,185,61,43], [143,132,67,49], [213,94,72,52],
    [282,91,73,54], [350,123,72,54], [398,170,60,48],
    [372,219,70,42], [302,208,75,54], [224,188,78,57],
    [153,211,73,48], [91,236,47,34], [423,218,39,32]
  ];

  // Soft masses beneath the individual foliage.
  for (const [x,y,rx,ry] of clusters) {
    ctx.save();
    ctx.translate(x,y);
    ctx.scale(rx,ry);
    const cg = ctx.createRadialGradient(.18,-.2,.05,0,0,1);
    cg.addColorStop(0,"rgba(105,119,82,.47)");
    cg.addColorStop(.55,"rgba(64,82,55,.40)");
    cg.addColorStop(1,"rgba(49,67,45,0)");
    ctx.fillStyle = cg;
    ctx.beginPath();
    ctx.arc(0,0,1,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
    for (let j = 0; j < 16; j++) {
      const a = rnd(0,Math.PI*2), r = Math.sqrt(random());
      ctx.fillStyle = pick(["rgba(48,67,43,.12)","rgba(130,137,96,.11)","rgba(76,93,58,.16)"]);
      ctx.beginPath();
      ctx.ellipse(x+Math.cos(a)*rx*r, y+Math.sin(a)*ry*r, rnd(8,20), rnd(5,13), rnd(0,Math.PI), 0, Math.PI*2);
      ctx.fill();
    }
  }

  function smoothPoints(points, steps = 12) {
    const out = [];
    for (let i = 0; i < points.length - 1; i++) {
      const p0 = points[Math.max(0,i-1)], p1 = points[i];
      const p2 = points[i+1], p3 = points[Math.min(points.length-1,i+2)];
      for (let j = 0; j < steps; j++) {
        const t = j / steps, t2 = t*t, t3 = t2*t;
        out.push([
          .5*((2*p1[0])+(-p0[0]+p2[0])*t+(2*p0[0]-5*p1[0]+4*p2[0]-p3[0])*t2+(-p0[0]+3*p1[0]-3*p2[0]+p3[0])*t3),
          .5*((2*p1[1])+(-p0[1]+p2[1])*t+(2*p0[1]-5*p1[1]+4*p2[1]-p3[1])*t2+(-p0[1]+3*p1[1]-3*p2[1]+p3[1])*t3)
        ]);
      }
    }
    out.push(points[points.length-1]);
    return out;
  }

  function branch(points, w0, w1, color = "#62543b") {
    const pts = smoothPoints(points);
    const left = [], right = [];
    for (let i = 0; i < pts.length; i++) {
      const a = pts[Math.max(0,i-1)], b = pts[Math.min(pts.length-1,i+1)];
      const dx = b[0]-a[0], dy = b[1]-a[1], d = Math.hypot(dx,dy) || 1;
      const t = i/(pts.length-1), w = (w0*(1-t)+w1*t)/2;
      left.push([pts[i][0]-dy/d*w,pts[i][1]+dx/d*w]);
      right.push([pts[i][0]+dy/d*w,pts[i][1]-dx/d*w]);
    }
    ctx.beginPath();
    ctx.moveTo(left[0][0],left[0][1]);
    left.forEach(p=>ctx.lineTo(p[0],p[1]));
    right.reverse().forEach(p=>ctx.lineTo(p[0],p[1]));
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = "rgba(39,38,26,.35)";
    ctx.lineWidth = .8;
    ctx.stroke();
    ctx.beginPath();
    pts.forEach((p,i)=>i?ctx.lineTo(p[0]+w0*.08,p[1]):ctx.moveTo(p[0]+w0*.08,p[1]));
    ctx.strokeStyle = "rgba(190,164,111,.25)";
    ctx.lineWidth = Math.max(.5,w0*.1);
    ctx.stroke();
  }

  // Exposed ancient roots.
  branch([[229,421],[211,441],[179,455],[153,457]],18,1.5,"#66563c");
  branch([[252,425],[275,443],[308,451],[333,450]],17,1.2,"#6d5b3e");
  branch([[235,437],[230,457],[213,473]],15,1,"#584b35");
  branch([[255,437],[268,460],[291,470]],12,1,"#746044");

  // Gnarled scaffold limbs.
  const limbs = [
    [[[239,300],[232,255],[239,216],[224,174],[211,137]],23,3],
    [[[231,310],[209,280],[179,256],[151,226],[119,207],[94,177]],23,2],
    [[[209,278],[187,239],[177,197],[153,161],[143,121]],15,1.7],
    [[[181,255],[153,251],[124,237],[83,225]],10,1],
    [[[254,310],[278,279],[311,257],[340,228],[375,207],[400,174]],22,2],
    [[[279,279],[294,236],[320,200],[327,160],[351,128]],15,1.8],
    [[[313,255],[348,257],[382,241],[426,222]],10,1],
    [[[246,244],[264,201],[267,155],[282,116],[283,78]],17,1.5],
    [[[239,214],[215,183],[197,147],[174,116]],11,1.2],
    [[[267,157],[302,139],[329,108],[349,84]],9,1],
    [[[177,197],[145,186],[112,160],[84,151]],8,1],
    [[[320,200],[359,181],[389,151],[420,142]],8,1]
  ];
  limbs.forEach(v=>branch(v[0],v[1],v[2]));

  // Fine twigs visible between leaves.
  ctx.strokeStyle = "rgba(69,66,43,.68)";
  ctx.lineCap = "round";
  for (const [x,y,rx,ry] of clusters) {
    for (let i=0;i<5;i++) {
      const sx=x+rnd(-rx*.35,rx*.35), sy=y+rnd(0,ry*.55);
      ctx.lineWidth=rnd(.5,1.2);
      ctx.beginPath();
      ctx.moveTo(sx,sy);
      ctx.quadraticCurveTo(sx+rnd(-12,12),sy-rnd(5,15),sx+rnd(-25,25),sy-rnd(14,32));
      ctx.stroke();
    }
  }

  // Massive, twisted trunk.
  const trunk = new Path2D();
  trunk.moveTo(201,454);
  trunk.bezierCurveTo(211,430,207,409,214,385);
  trunk.bezierCurveTo(222,359,211,337,222,309);
  trunk.bezierCurveTo(232,286,231,265,219,242);
  trunk.bezierCurveTo(211,224,216,205,225,188);
  trunk.bezierCurveTo(229,214,240,229,244,249);
  trunk.bezierCurveTo(250,229,263,207,273,183);
  trunk.bezierCurveTo(278,211,265,238,263,258);
  trunk.bezierCurveTo(260,280,268,294,264,316);
  trunk.bezierCurveTo(259,341,267,359,262,382);
  trunk.bezierCurveTo(256,409,267,432,276,454);
  trunk.bezierCurveTo(254,465,222,464,201,454);
  trunk.closePath();

  g = ctx.createLinearGradient(199,0,278,0);
  g.addColorStop(0,"#3f3d2c");
  g.addColorStop(.18,"#5b5038");
  g.addColorStop(.48,"#827052");
  g.addColorStop(.7,"#9b825b");
  g.addColorStop(1,"#514832");
  ctx.fillStyle = g;
  ctx.fill(trunk);

  ctx.save();
  ctx.clip(trunk);
  // Broad areas of age and weathering.
  for (let i=0;i<34;i++) {
    ctx.strokeStyle = pick(["rgba(38,37,27,.26)","rgba(210,183,128,.18)","rgba(75,62,41,.30)"]);
    ctx.lineWidth = rnd(1,5);
    const x = rnd(204,273), y = rnd(230,455);
    ctx.beginPath();
    ctx.moveTo(x,y-rnd(20,55));
    ctx.bezierCurveTo(x+rnd(-12,12),y-15,x+rnd(-10,10),y+15,x+rnd(-6,6),y+rnd(25,65));
    ctx.stroke();
  }
  for (let i=0;i<105;i++) {
    const x=rnd(202,275), y=rnd(210,463);
    ctx.strokeStyle = pick(["rgba(34,33,24,.43)","rgba(225,199,145,.25)","rgba(111,91,59,.5)"]);
    ctx.lineWidth = rnd(.35,1.2);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.bezierCurveTo(x+rnd(-5,5),y+8,x+rnd(-6,6),y+16,x+rnd(-4,4),y+rnd(20,39));
    ctx.stroke();
  }
  ctx.restore();

  // Deep hollow and old knots.
  ctx.save();
  ctx.translate(237,351);
  ctx.rotate(-.16);
  ctx.fillStyle = "rgba(44,39,27,.48)";
  ctx.beginPath();
  ctx.ellipse(0,0,12,23,0,0,Math.PI*2);
  ctx.fill();
  const kg = ctx.createRadialGradient(2,-4,1,0,0,11);
  kg.addColorStop(0,"#171e18");
  kg.addColorStop(.65,"#2b2b20");
  kg.addColorStop(1,"#69583d");
  ctx.fillStyle = kg;
  ctx.beginPath();
  ctx.ellipse(1,0,6.8,16,0,0,Math.PI*2);
  ctx.fill();
  ctx.strokeStyle = "rgba(202,172,115,.38)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.ellipse(-1,0,10,21,0,.7,4.7);
  ctx.stroke();
  ctx.restore();

  ctx.strokeStyle = "rgba(48,41,28,.5)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(236,409,8,4,.2,0,Math.PI*2);
  ctx.stroke();

  // Silver-green olive leaves.
  const leafColors = ["#3f5942","#50684c","#5f7656","#708265","#829079","#99a18a","#b0b29a","#65775d"];
  function leaf(x,y,l,w,a,color,vein=false) {
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(a);
    ctx.beginPath();
    ctx.moveTo(-l*.5,0);
    ctx.quadraticCurveTo(0,-w,l*.5,0);
    ctx.quadraticCurveTo(0,w,-l*.5,0);
    ctx.closePath();
    ctx.fillStyle = color;
    ctx.fill();
    if (vein) {
      ctx.strokeStyle = "rgba(226,222,184,.38)";
      ctx.lineWidth = .35;
      ctx.beginPath();
      ctx.moveTo(-l*.35,0);
      ctx.lineTo(l*.38,0);
      ctx.stroke();
    }
    ctx.restore();
  }

  function sprig(x,y,a,len) {
    ctx.strokeStyle = "rgba(75,75,48,.68)";
    ctx.lineWidth = .55;
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.lineTo(x+Math.cos(a)*len,y+Math.sin(a)*len);
    ctx.stroke();
    const pairs = 3 + Math.floor(random()*3);
    for (let j=1;j<=pairs;j++) {
      const t=j/(pairs+1), px=x+Math.cos(a)*len*t, py=y+Math.sin(a)*len*t;
      for (const side of [-1,1]) {
        const la=a+side*rnd(.65,1.12);
        const off=side*rnd(1.2,2.8);
        const lx=px+Math.cos(a+Math.PI/2)*off+Math.cos(la)*2;
        const ly=py+Math.sin(a+Math.PI/2)*off+Math.sin(la)*2;
        let ci=Math.floor(rnd(0,leafColors.length));
        if (lx>285 && ly<175 && random()<.48) ci=Math.min(leafColors.length-1,ci+2);
        leaf(lx,ly,rnd(6,11),rnd(1.1,2),la,leafColors[ci],random()<.18);
      }
    }
    leaf(x+Math.cos(a)*len,y+Math.sin(a)*len,rnd(6,9),1.4,a,pick(leafColors),false);
  }

  for (const [x,y,rx,ry] of clusters) {
    for (let i=0;i<22;i++) {
      const ang=rnd(0,Math.PI*2), rad=Math.sqrt(random());
      const px=x+Math.cos(ang)*rx*rad, py=y+Math.sin(ang)*ry*rad;
      sprig(px,py,rnd(-Math.PI,Math.PI),rnd(10,23));
    }
    for (let i=0;i<28;i++) {
      const ang=rnd(0,Math.PI*2), rad=Math.sqrt(random());
      const px=x+Math.cos(ang)*rx*rad, py=y+Math.sin(ang)*ry*rad;
      leaf(px,py,rnd(5,10),rnd(.8,1.8),rnd(0,Math.PI),pick(leafColors),random()<.12);
    }
  }

  // A few bright rim leaves and dark fruit.
  for (let i=0;i<105;i++) {
    const c=pick(clusters), a=rnd(0,Math.PI*2), r=rnd(.65,1.03);
    const x=c[0]+Math.cos(a)*c[2]*r, y=c[1]+Math.sin(a)*c[3]*r;
    leaf(x,y,rnd(6,10),rnd(1,1.8),rnd(-.5,.5)+a,pick(["#aab098","#bdc0a7","#8e9b82"]),random()<.3);
  }

  for (let i=0;i<68;i++) {
    const c=pick(clusters), a=rnd(0,Math.PI*2), r=Math.sqrt(random())*.82;
    const x=c[0]+Math.cos(a)*c[2]*r, y=c[1]+Math.sin(a)*c[3]*r+rnd(2,7);
    ctx.save();
    ctx.translate(x,y);
    ctx.rotate(rnd(-.3,.3));
    ctx.fillStyle=pick(["#30372c","#3d3a31","#474038","#51463e","#29352b"]);
    ctx.beginPath();
    ctx.ellipse(0,0,rnd(1.5,2.3),rnd(2.3,3.4),0,0,Math.PI*2);
    ctx.fill();
    ctx.fillStyle="rgba(210,200,159,.38)";
    ctx.beginPath();
    ctx.ellipse(-.55,-.8,.45,.7,0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  }

  // Terracotta amphora: a quiet reference to ancient Greek farming.
  ctx.save();
  ctx.fillStyle="rgba(42,37,25,.28)";
  ctx.beginPath();
  ctx.ellipse(423,487,34,8,-.08,0,Math.PI*2);
  ctx.fill();

  // Handles behind the vessel.
  ctx.strokeStyle="#865137";
  ctx.lineWidth=6;
  ctx.beginPath();
  ctx.moveTo(414,422);
  ctx.bezierCurveTo(391,418,392,449,407,451);
  ctx.moveTo(432,422);
  ctx.bezierCurveTo(454,419,453,448,439,452);
  ctx.stroke();
  ctx.strokeStyle="rgba(215,144,91,.45)";
  ctx.lineWidth=1.4;
  ctx.beginPath();
  ctx.moveTo(412,423);
  ctx.bezierCurveTo(396,423,397,443,406,446);
  ctx.moveTo(434,423);
  ctx.bezierCurveTo(449,423,448,442,440,447);
  ctx.stroke();

  const jar = new Path2D();
  jar.moveTo(415,410);
  jar.lineTo(431,410);
  jar.lineTo(430,423);
  jar.bezierCurveTo(445,435,446,457,437,475);
  jar.bezierCurveTo(433,483,430,486,429,491);
  jar.lineTo(416,491);
  jar.bezierCurveTo(415,486,410,482,407,475);
  jar.bezierCurveTo(398,456,401,435,416,423);
  jar.closePath();
  g=ctx.createLinearGradient(399,0,446,0);
  g.addColorStop(0,"#74452f");
  g.addColorStop(.25,"#a9633f");
  g.addColorStop(.55,"#c47d4e");
  g.addColorStop(.78,"#a45e3b");
  g.addColorStop(1,"#663e2d");
  ctx.fillStyle=g;
  ctx.fill(jar);

  ctx.save();
  ctx.clip(jar);
  ctx.fillStyle="rgba(71,48,35,.67)";
  ctx.fillRect(399,438,49,3);
  ctx.fillRect(399,443,49,1);
  ctx.fillRect(399,469,49,4);
  ctx.fillStyle="rgba(232,158,99,.22)";
  ctx.fillRect(413,426,3,53);
  for(let i=0;i<45;i++){
    ctx.fillStyle=pick(["rgba(66,39,26,.15)","rgba(244,177,111,.12)"]);
    ctx.fillRect(rnd(402,443),rnd(423,487),rnd(.4,1.3),rnd(.4,1.5));
  }
  // Small olive sprig painted on the amphora.
  ctx.strokeStyle="rgba(61,55,38,.72)";
  ctx.lineWidth=1;
  ctx.beginPath();
  ctx.moveTo(417,461);
  ctx.quadraticCurveTo(425,454,429,448);
  ctx.stroke();
  for(let i=0;i<4;i++){
    const x=420+i*2.1,y=458-i*2.2;
    ctx.fillStyle="rgba(61,55,38,.7)";
    ctx.beginPath();
    ctx.ellipse(x-2,y-1,2.5,.8,-.6,0,Math.PI*2);
    ctx.ellipse(x+2,y-2,2.5,.8,.6,0,Math.PI*2);
    ctx.fill();
  }
  ctx.restore();
  ctx.fillStyle="#71452f";
  ctx.fillRect(414,407,18,4);
  ctx.fillStyle="#c38152";
  ctx.fillRect(414,406,18,2);
  ctx.fillStyle="#4c382b";
  ctx.beginPath();
  ctx.ellipse(423,406,8,2,0,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle="#9a5a39";
  ctx.fillRect(416,490,14,3);
  ctx.restore();

  // Grasses, thyme and fallen olives around the roots.
  for (let i=0;i<210;i++) {
    const x=rnd(0,512), y=rnd(438,518);
    if (x>190 && x<287 && y<474) continue;
    const h=rnd(3,17), lean=rnd(-5,5);
    ctx.strokeStyle=pick(["rgba(66,72,42,.65)","rgba(111,105,58,.7)","rgba(157,141,78,.55)","rgba(54,65,39,.55)"]);
    ctx.lineWidth=rnd(.45,1);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+lean*.3,y-h*.55,x+lean,y-h);
    ctx.stroke();
    if(random()<.13){
      ctx.fillStyle="rgba(180,169,118,.65)";
      ctx.beginPath();
      ctx.ellipse(x+lean,y-h,1.3,2.4,lean*.1,0,Math.PI*2);
      ctx.fill();
    }
  }
  for(let i=0;i<19;i++){
    const x=rnd(175,321),y=rnd(463,493);
    ctx.fillStyle=pick(["#34372b","#494137","#514438"]);
    ctx.beginPath();
    ctx.ellipse(x,y,rnd(1.5,2.3),rnd(1.2,1.8),rnd(0,Math.PI),0,Math.PI*2);
    ctx.fill();
  }
  for(let i=0;i<25;i++){
    leaf(rnd(145,350),rnd(462,498),rnd(5,8),rnd(.8,1.4),rnd(0,Math.PI),pick(["#696c4b","#7c7953","#555e42"]));
  }

  // Warm atmospheric glaze and a restrained vignette.
  const warm=ctx.createLinearGradient(0,0,512,512);
  warm.addColorStop(0,"rgba(255,231,181,.025)");
  warm.addColorStop(.7,"rgba(236,180,103,.035)");
  warm.addColorStop(1,"rgba(62,49,30,.06)");
  ctx.fillStyle=warm;
  ctx.fillRect(0,0,512,512);

  const vignette=ctx.createRadialGradient(260,235,170,256,256,390);
  vignette.addColorStop(0,"rgba(32,35,25,0)");
  vignette.addColorStop(.75,"rgba(32,35,25,.025)");
  vignette.addColorStop(1,"rgba(29,31,23,.18)");
  ctx.fillStyle=vignette;
  ctx.fillRect(0,0,512,512);

  // Very fine natural film grain.
  for(let i=0;i<1800;i++){
    ctx.fillStyle=random()>.5?"rgba(255,244,214,.025)":"rgba(29,35,28,.025)";
    ctx.fillRect(rnd(0,512),rnd(0,512),rnd(.3,.8),rnd(.3,.8));
  }
}