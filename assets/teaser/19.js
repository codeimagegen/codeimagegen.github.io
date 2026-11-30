async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;background:#e9dfc5;width:512px;height:512px;";
  const canvas = document.createElement("canvas");
  const dpr = 2;
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const ink = "#263038";
  const dark = "#18232b";
  const paper = "#e9dfc5";
  const light = "#f4ecd8";

  function line(x1, y1, x2, y2, color = ink, w = 1) {
    ctx.strokeStyle = color;
    ctx.lineWidth = w;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }
  function poly(points, fill, stroke = ink, w = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = w;
      ctx.stroke();
    }
  }
  function ellipse(x, y, rx, ry, fill, stroke = ink, w = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = w;
      ctx.stroke();
    }
  }
  function text(t, x, y, size, align = "left", weight = "") {
    ctx.fillStyle = dark;
    ctx.font = `${weight} ${size}px Georgia, serif`;
    ctx.textAlign = align;
    ctx.textBaseline = "middle";
    ctx.fillText(t, x, y);
  }

  // Paper ground
  ctx.fillStyle = paper;
  ctx.fillRect(0, 0, 512, 512);

  // Fine paper grain
  ctx.save();
  ctx.globalAlpha = 0.13;
  for (let i = 0; i < 1800; i++) {
    const x = Math.random() * 512, y = Math.random() * 512;
    ctx.fillStyle = i % 3 ? "#8b7658" : "#fffbea";
    ctx.fillRect(x, y, Math.random() * 1.4 + .3, Math.random() * .7 + .2);
  }
  ctx.restore();

  // Borders
  ctx.strokeStyle = dark;
  ctx.lineWidth = 2;
  ctx.strokeRect(12, 12, 488, 488);
  ctx.lineWidth = .65;
  ctx.strokeRect(17, 17, 478, 478);

  // Title
  text("ANATOMY OF A SAILING SHIP", 256, 39, 20, "center", "bold");
  line(76, 55, 436, 55, dark, 1);
  line(91, 59, 421, 59, dark, .55);
  text("A CUTAWAY VIEW OF THE INTERIOR", 256, 70, 7.5, "center");

  // Waves behind ship
  ctx.strokeStyle = "#52626a";
  ctx.lineWidth = 1;
  for (let r = 0; r < 4; r++) {
    ctx.beginPath();
    for (let x = 34; x <= 478; x += 5) {
      const y = 392 + r * 10 + Math.sin(x * .09 + r * 1.7) * 3 + Math.sin(x * .21) * 1.5;
      x === 34 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
  ctx.globalAlpha = .35;
  for (let i = 0; i < 90; i++) {
    const x = 28 + Math.random() * 456;
    const y = 395 + Math.random() * 66;
    line(x, y, x + 5 + Math.random() * 14, y + Math.sin(x) * 1.5, "#43565f", .55);
  }
  ctx.globalAlpha = 1;

  // Masts behind hull
  const masts = [
    { x: 145, top: 86, bottom: 354 },
    { x: 255, top: 72, bottom: 354 },
    { x: 365, top: 91, bottom: 354 }
  ];
  masts.forEach((m, i) => {
    ctx.strokeStyle = dark;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(m.x - 2, m.bottom);
    ctx.lineTo(m.x - 1, m.top);
    ctx.moveTo(m.x + 3, m.bottom);
    ctx.lineTo(m.x + 1, m.top);
    ctx.stroke();
    ctx.strokeStyle = "#9b8768";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(m.x + 1, m.bottom);
    ctx.lineTo(m.x, m.top + 2);
    ctx.stroke();

    // Yardarms
    const ys = i === 1 ? [113, 164, 220] : [124, 178];
    ys.forEach((y, j) => {
      line(m.x - (38 + j * 7), y, m.x + (38 + j * 7), y, dark, 2.2);
      line(m.x - (38 + j * 7), y - 2, m.x + (38 + j * 7), y - 2, "#806f55", .7);
    });

    // Furled sails
    ys.forEach((y, j) => {
      const half = 29 + j * 5;
      ctx.fillStyle = "#d8ccb0";
      ctx.strokeStyle = dark;
      ctx.lineWidth = .8;
      ctx.beginPath();
      ctx.moveTo(m.x - half, y + 2);
      ctx.quadraticCurveTo(m.x, y + 9, m.x + half, y + 2);
      ctx.lineTo(m.x + half - 2, y + 8);
      ctx.quadraticCurveTo(m.x, y + 15, m.x - half + 2, y + 8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (let q = -half + 7; q < half; q += 8) line(m.x + q, y + 3, m.x + q, y + 10, "#887963", .45);
    });

    // Small top pennant
    poly([[m.x, m.top], [m.x + 18, m.top + 5], [m.x, m.top + 9]], "#bd6044", dark, .8);
  });

  // Rigging lines
  const rig = [
    [145,91,62,357],[145,91,229,357],[145,124,111,356],
    [255,76,94,355],[255,76,419,355],[255,113,210,355],[255,113,300,355],
    [365,96,279,356],[365,96,461,356],[365,124,426,356],
    [145,91,255,76],[255,76,365,96]
  ];
  rig.forEach(p => line(p[0],p[1],p[2],p[3],"#566068",.65));

  // Hull outer silhouette
  poly([
    [69,326],[79,350],[100,367],[414,367],[442,351],[451,329],
    [435,388],[397,424],[130,424],[91,405],[69,326]
  ], "#8b5d3e", dark, 2);

  // Cutaway interior
  poly([
    [82,331],[439,331],[430,386],[396,411],[128,411],[94,394]
  ], "#d7c6a5", dark, 1.5);

  // Upper deck line
  line(78,331,441,331,dark,2.4);
  line(87,326,434,326,"#f0e4c9",2);
  // Railing
  for (let x = 88; x <= 433; x += 14) line(x,326,x,319,dark,.7);
  line(87,319,434,319,dark,.8);

  // Deck divisions
  line(87,359,434,359,dark,1.6);
  line(91,391,430,391,dark,1.6);
  line(126,391,126,411,dark,1);
  line(397,389,397,411,dark,1);

  // Hull planking
  ctx.save();
  ctx.globalAlpha = .55;
  for (let y = 337; y < 405; y += 8) line(82 + (y-337)*.12, y, 438 - (y-337)*.13, y, "#664a36", .55);
  ctx.restore();

  // Lower hull shadow
  ctx.save();
  ctx.globalAlpha = .25;
  poly([[70,394],[440,394],[430,405],[397,425],[130,425],[91,407]], "#3b2b22", null);
  ctx.restore();

  // Bow and stern details
  poly([[69,326],[58,337],[65,351],[80,350]], "#754b32", dark, 1.5);
  poly([[439,326],[452,331],[444,352],[432,350]], "#754b32", dark, 1.5);
  line(61,337,78,337,dark,1);

  // Upper deck cabins
  const cabins = [
    [112,337,38,17,"OFFICERS' QUARTERS"],
    [157,337,35,17,"CAPTAIN'S CABIN"],
    [334,337,42,17,"PILOT'S ROOM"],
    [382,337,34,17,"CABIN"]
  ];
  cabins.forEach(([x,y,w,h]) => {
    ctx.fillStyle = "#eadfc6";
    ctx.fillRect(x,y,w,h);
    ctx.strokeStyle = dark;
    ctx.lineWidth = .8;
    ctx.strokeRect(x,y,w,h);
    line(x+w*.48,y,x+w*.48,y+h,dark,.55);
    ellipse(x+w*.73,y+h*.52,1.2,1.2,dark,null);
  });

  // Stairs upper
  poly([[300,337],[319,337],[326,359],[307,359]], "#d0bd98", dark, .8);
  for(let y=340;y<359;y+=4) line(302+(y-340)*.35,y,323,y,dark,.55);

  // Main deck barrels
  function barrel(x,y,s) {
    ctx.fillStyle="#b17a45";
    ctx.strokeStyle=dark;
    ctx.lineWidth=.8;
    ctx.beginPath();
    ctx.ellipse(x,y, s*.62,s*.88,0,0,Math.PI*2);
    ctx.fill(); ctx.stroke();
    ellipse(x,y-s*.88,s*.62,s*.22,"#c99658",dark,.7);
    line(x-s*.55,y-s*.18,x+s*.55,y-s*.18,dark,.65);
    line(x-s*.6,y+s*.28,x+s*.6,y+s*.28,dark,.65);
  }
  barrel(99,374,8); barrel(113,376,7); barrel(127,374,8);
  barrel(207,374,7); barrel(219,376,8);
  barrel(298,374,8); barrel(312,376,7);
  barrel(397,373,8); barrel(413,375,7);

  // Lower deck cannons
  function cannon(x, flip=false) {
    ctx.save();
    ctx.translate(x,399);
    ctx.scale(flip?-1:1,1);
    ellipse(0,0,7,5,"#45505a",dark,.8);
    poly([[-5,-3],[10,-5],[14,-1],[10,2],[-5,3]],"#59636a",dark,.8);
    line(11,-3,15,-2,dark,.7);
    ellipse(-5,0,3,3,"#303b42",dark,.7);
    ellipse(11,0,1.5,2,"#202b31",null);
    ctx.restore();
  }
  [111,143,175,270,302,334,370].forEach((x,i)=>cannon(x,i>5));

  // Galley at right
  ctx.fillStyle="#e3d5b8";
  ctx.fillRect(414,343,18,39);
  ctx.strokeStyle=dark; ctx.lineWidth=.8; ctx.strokeRect(414,343,18,39);
  poly([[413,343],[434,343],[438,338],[410,338]],"#74634f",dark,.8);
  ctx.fillStyle="#b45635";
  ctx.fillRect(418,350,10,10);
  ctx.strokeStyle=dark; ctx.strokeRect(418,350,10,10);
  ellipse(423,356,2.2,2.2,"#e6d2ad",dark,.5);
  line(420,368,431,368,dark,.7);
  line(420,373,431,373,dark,.7);

  // Hammocks between decks
  function hammock(x,y,w) {
    line(x,y,x+w,y+5,dark,.75);
    line(x+w,y,x,y+5,dark,.75);
    ctx.beginPath();
    ctx.moveTo(x,y);
    ctx.quadraticCurveTo(x+w/2,y+8,x+w,y+5);
    ctx.strokeStyle="#735c48";
    ctx.lineWidth=1;
    ctx.stroke();
    for(let i=3;i<w-2;i+=4) line(x+i,y+(i< w/2 ? i/2 : (w-i)/2 + 5),x+i+1,y+3,dark,.25);
  }
  hammock(174,344,28); hammock(239,344,29); hammock(267,368,27);

  // Anchor and rope
  line(62,352,48,382,dark,.7);
  ctx.beginPath();
  ctx.arc(48,385,7,Math.PI*.15,Math.PI*.85);
  ctx.strokeStyle=dark;ctx.lineWidth=1.2;ctx.stroke();
  line(48,382,48,394,dark,1);

  // Labels and leader lines
  const labels = [
    {t:"FOURTEEN-FOOT MAIN MAST", x:256, y:105, side:"center", tx:256, ty:18, anchor:[255,78]},
    {t:"FURLED SQUARE SAIL", x:91, y:151, side:"left", tx:101, ty:151, anchor:[126,124]},
    {t:"GALLEY", x:456, y:294, side:"right", tx:452, ty:294, anchor:[425,355]},
    {t:"CANNON", x:68, y:386, side:"left", tx:84, ty:386, anchor:[111,399]},
    {t:"CARGO BARRELS", x:184, y:458, side:"left", tx:194, ty:458, anchor:[214,378]},
    {t:"HABITATION CABINS", x:104, y:306, side:"left", tx:119, ty:306, anchor:[174,345]},
    {t:"HABITABLE HAMMOCKS", x:398, y:267, side:"right", tx:395, ty:267, anchor:[277,349]},
    {t:"BALLAST AND LOWER HOLD", x:314, y:463, side:"left", tx:314, ty:463, anchor:[296,408]}
  ];

  labels.forEach(l => {
    // leader line
    line(l.tx + (l.side==="right" ? 3 : -3), l.ty, l.anchor[0], l.anchor[1], dark, .7);
    ellipse(l.anchor[0],l.anchor[1],1.5,1.5,dark,null);
    text(l.t, l.x, l.y, 6.7, l.side==="center"?"center":l.side==="right"?"right":"left", "bold");
  });

  // Small plate number
  text("PLATE VII", 462, 480, 6.5, "right");
  line(393,474,462,474,dark,.5);

  // Corner ornaments
  [[20,20,1,1],[492,20,-1,1],[20,492,1,-1],[492,492,-1,-1]].forEach(([x,y,sx,sy])=>{
    line(x,x+10*sx,dark,.8);
    line(x,y+10*sy,dark,.8);
    line(x+3,y+3,x+9*sx,y+3,dark,.45);
    line(x+3,y+3,x+3,y+9*sy,dark,.45);
  });
}