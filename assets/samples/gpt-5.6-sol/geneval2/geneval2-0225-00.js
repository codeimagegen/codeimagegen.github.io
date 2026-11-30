async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#d4aa76"
  });

  const canvas = document.createElement("canvas");
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  Object.assign(canvas.style, { width: "512px", height: "512px", display: "block" });
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);
  c.lineCap = "round";
  c.lineJoin = "round";

  let seed = 738291;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const path = (commands) => {
    c.beginPath();
    for (const q of commands) {
      if (q[0] === "M") c.moveTo(q[1], q[2]);
      else if (q[0] === "L") c.lineTo(q[1], q[2]);
      else if (q[0] === "C") c.bezierCurveTo(...q.slice(1));
      else if (q[0] === "Q") c.quadraticCurveTo(...q.slice(1));
      else if (q[0] === "Z") c.closePath();
    }
  };
  const fillPath = (commands, fill, stroke, width = 1) => {
    path(commands);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const ellipse = (x, y, rx, ry, fill, rotation = 0, stroke, width = 1) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = width;
      c.stroke();
    }
  };
  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const linear = (x0, y0, x1, y1, stops) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };

  // Warm studio background
  c.fillStyle = radial(260, 190, 10, 256, 235, 420, [
    [0, "#f6deb5"], [.48, "#d8ac79"], [1, "#896447"]
  ]);
  c.fillRect(0, 0, 512, 512);

  // Soft mottled wall
  c.globalAlpha = .08;
  for (let i = 0; i < 180; i++) {
    const x = rnd() * 512, y = rnd() * 390, r = 5 + rnd() * 28;
    ellipse(x, y, r, r * .5, rnd() > .5 ? "#fff7dd" : "#68462f");
  }
  c.globalAlpha = 1;

  // Table
  c.fillStyle = linear(0, 364, 0, 512, [
    [0, "#9a6846"], [.08, "#815238"], [1, "#4f3025"]
  ]);
  c.fillRect(0, 365, 512, 147);
  c.fillStyle = "rgba(48,25,16,.25)";
  c.fillRect(0, 365, 512, 5);
  for (let i = 0; i < 20; i++) {
    c.strokeStyle = `rgba(42,23,15,${.04 + rnd() * .06})`;
    c.lineWidth = .5 + rnd();
    c.beginPath();
    c.moveTo(0, 380 + rnd() * 125);
    c.bezierCurveTo(150, 370 + rnd() * 140, 360, 390 + rnd() * 110, 512, 375 + rnd() * 130);
    c.stroke();
  }

  // Cookie shadow
  c.save();
  c.filter = "blur(13px)";
  ellipse(262, 353, 172, 28, "rgba(44,25,14,.43)");
  c.restore();

  // Giant cookie, irregular perimeter
  const cookie = [
    ["M", 253, 53], ["C", 289, 48, 320, 61, 343, 78],
    ["C", 370, 73, 397, 95, 403, 124],
    ["C", 426, 144, 420, 175, 415, 198],
    ["C", 424, 227, 407, 253, 390, 269],
    ["C", 384, 303, 354, 320, 327, 327],
    ["C", 303, 346, 268, 338, 245, 331],
    ["C", 216, 344, 187, 326, 173, 308],
    ["C", 141, 305, 124, 279, 119, 253],
    ["C", 97, 232, 104, 197, 113, 177],
    ["C", 104, 150, 123, 121, 143, 108],
    ["C", 151, 78, 180, 67, 203, 67],
    ["C", 216, 51, 237, 53, 253, 53], ["Z"]
  ];
  c.save();
  c.shadowColor = "rgba(45,24,11,.55)";
  c.shadowBlur = 16;
  c.shadowOffsetY = 9;
  fillPath(cookie, radial(220, 110, 12, 260, 190, 180, [
    [0, "#f5c36e"], [.35, "#d99543"], [.76, "#b8692e"], [1, "#7b3e1f"]
  ]), "#713817", 4);
  c.restore();

  // Cookie baked patches clipped to cookie
  c.save();
  path(cookie);
  c.clip();
  c.globalAlpha = .22;
  for (let i = 0; i < 130; i++) {
    const x = 112 + rnd() * 305, y = 56 + rnd() * 273;
    const r = 1 + rnd() * 7;
    ellipse(x, y, r * (1 + rnd()), r, rnd() > .45 ? "#6d351b" : "#ffe0a0", rnd() * Math.PI);
  }
  c.globalAlpha = 1;

  // Cookie cracks
  const cracks = [
    [[170, 135], [187, 147], [182, 164], [199, 177]],
    [[293, 81], [286, 102], [299, 115], [294, 135]],
    [[349, 180], [329, 193], [337, 211], [321, 225]],
    [[205, 250], [222, 239], [235, 252], [248, 243]],
    [[367, 116], [349, 126], [354, 141]]
  ];
  c.strokeStyle = "rgba(104,49,20,.58)";
  c.lineWidth = 2.2;
  cracks.forEach(points => {
    c.beginPath();
    c.moveTo(...points[0]);
    for (let i = 1; i < points.length; i++) c.lineTo(...points[i]);
    c.stroke();
    c.strokeStyle = "rgba(255,207,126,.23)";
    c.lineWidth = .8;
    c.stroke();
    c.strokeStyle = "rgba(104,49,20,.58)";
    c.lineWidth = 2.2;
  });

  // Chocolate chips
  const chips = [
    [166,112,12,10,-.2],[228,91,10,9,.2],[315,108,13,10,-.1],[374,151,10,12,.5],
    [272,151,12,11,.1],[197,186,11,13,-.3],[334,228,13,11,.3],[154,235,10,9,.1],
    [261,276,13,10,-.1],[382,264,8,10,.2],[222,132,7,8,.1],[304,201,8,9,0],
    [132,181,7,9,-.2],[355,91,7,8,.1],[181,288,8,7,0]
  ];
  chips.forEach(([x,y,rx,ry,r]) => {
    ellipse(x+2, y+3, rx, ry, "rgba(72,30,15,.4)", r);
    ellipse(x, y, rx, ry, radial(x-3,y-3,1,x,y,rx,[
      [0,"#6e3925"], [.45,"#3b1b13"], [1,"#1e0e0b"]
    ]), r);
    ellipse(x-3, y-3, rx*.27, ry*.18, "rgba(255,214,161,.34)", r);
  });
  c.restore();

  // Bodies
  ellipse(102, 468, 105, 112, linear(45,380,165,500,[[0,"#d99b50"],[1,"#754223"]]), -.08);
  ellipse(410, 471, 102, 113, linear(356,382,470,510,[[0,"#f1e3ca"],[.55,"#b97a45"],[1,"#63391f"]]), .08);
  ellipse(258, 478, 99, 103, linear(220,398,285,511,[[0,"#f0aaa8"],[1,"#b96870"]]));

  // Left dog ears behind head
  fillPath([
    ["M",77,284],["C",40,284,25,321,31,365],["C",35,402,53,430,77,420],
    ["C",99,410,93,364,104,322],["C",102,297,93,285,77,284],["Z"]
  ], linear(35,300,95,421,[[0,"#9b592e"],[.55,"#6f3b22"],[1,"#3e2419"]]), "#55301e", 2);
  fillPath([
    ["M",144,285],["C",177,293,190,327,181,370],["C",174,408,154,425,135,412],
    ["C",120,390,127,343,121,316],["C",124,297,131,288,144,285],["Z"]
  ], linear(165,294,133,419,[[0,"#a96131"],[1,"#48291b"]]), "#56301d", 2);

  // Left dog head
  const dog1Head = radial(91,315,8,104,365,91,[
    [0,"#efbd72"],[.5,"#c67c3e"],[.84,"#98542d"],[1,"#63381f"]
  ]);
  fillPath([
    ["M",100,273],["C",62,272,48,304,51,344],["C",42,385,62,433,103,446],
    ["C",145,443,168,407,161,362],["C",166,321,146,277,100,273],["Z"]
  ], dog1Head, "#754224", 2);

  // Fur strokes left dog
  c.save();
  c.globalAlpha = .32;
  for (let i = 0; i < 155; i++) {
    const a = rnd()*Math.PI*2, rr = Math.sqrt(rnd());
    const x = 104 + Math.cos(a)*50*rr, y = 355 + Math.sin(a)*78*rr;
    if (x < 52 || x > 159 || y < 280 || y > 435) continue;
    c.strokeStyle = rnd()>.5 ? "#f6cf8e" : "#714021";
    c.lineWidth = .7 + rnd();
    c.beginPath();
    c.moveTo(x,y);
    c.quadraticCurveTo(x+(rnd()-.5)*4,y+4,x+(rnd()-.5)*5,y+7+rnd()*5);
    c.stroke();
  }
  c.restore();

  // Left dog muzzle
  ellipse(103, 391, 48, 40, radial(88,375,3,105,395,53,[
    [0,"#f4d59f"],[.65,"#d9ad75"],[1,"#a66d42"]
  ]));
  ellipse(102, 370, 21, 16, radial(96,365,2,102,372,22,[
    [0,"#554035"],[.45,"#251b18"],[1,"#0e0b0a"]
  ]), -.02);
  ellipse(95,365,6,3,"rgba(255,255,255,.28)",-.25);
  c.strokeStyle="#4c291d"; c.lineWidth=2;
  c.beginPath(); c.moveTo(102,384); c.quadraticCurveTo(102,401,87,404); c.stroke();
  c.beginPath(); c.moveTo(102,398); c.quadraticCurveTo(114,408,126,400); c.stroke();
  fillPath([["M",89,404],["C",96,420,112,421,121,404],["C",111,409,99,409,89,404],["Z"]],"#7f3035");
  ellipse(105,412,12,6,"#d87078");

  // Left eyes
  ellipse(78,344,10,13,"#25180f",-.12);
  ellipse(129,343,10,13,"#25180f",.12);
  ellipse(75,340,3.4,4.5,"#fff5dc");
  ellipse(126,339,3.4,4.5,"#fff5dc");
  ellipse(80,348,2,2,"#8d5a2d");
  ellipse(131,347,2,2,"#8d5a2d");
  c.strokeStyle="#71401f"; c.lineWidth=4;
  c.beginPath(); c.moveTo(65,327); c.quadraticCurveTo(79,320,91,329); c.stroke();
  c.beginPath(); c.moveTo(117,328); c.quadraticCurveTo(132,320,143,331); c.stroke();

  // Right dog ears
  fillPath([
    ["M",369,281],["C",338,286,326,324,337,370],["C",344,405,360,423,378,406],
    ["C",389,376,383,322,393,297],["C",387,285,379,280,369,281],["Z"]
  ],linear(342,288,378,415,[[0,"#814522"],[1,"#3b2017"]]),"#4d291b",2);
  fillPath([
    ["M",440,280],["C",473,284,489,319,480,363],["C",475,398,458,424,437,409],
    ["C",424,380,432,325,419,299],["C",423,286,431,281,440,280],["Z"]
  ],linear(466,285,437,417,[[0,"#915027"],[1,"#402217"]]),"#4d291b",2);

  // Right dog head
  fillPath([
    ["M",407,270],["C",366,269,347,302,352,345],["C",344,386,361,433,405,447],
    ["C",449,443,470,405,463,360],["C",470,315,450,274,407,270],["Z"]
  ],radial(388,307,5,407,365,94,[[0,"#f7eee0"],[.54,"#e2cba8"],[1,"#a96c3d"]]),"#774328",2);

  // Beagle brown patches
  fillPath([
    ["M",354,316],["C",360,284,382,270,407,270],["C",412,290,405,313,388,327],
    ["C",376,337,362,334,354,316],["Z"]
  ],linear(365,275,400,331,[[0,"#a85d2c"],[1,"#6e351e"]]));
  fillPath([
    ["M",428,278],["C",451,288,465,316,464,348],["C",452,344,438,334,428,318],
    ["C",420,303,420,289,428,278],["Z"]
  ],linear(431,280,457,347,[[0,"#a95f31"],[1,"#6c351f"]]));
  // white blaze
  fillPath([
    ["M",407,273],["C",394,298,398,325,391,348],["C",386,369,394,384,406,388],
    ["C",419,383,423,366,417,347],["C",411,324,420,298,407,273],["Z"]
  ],linear(405,274,407,389,[[0,"#fff9ed"],[1,"#e9d7bb"]]));

  // Right muzzle
  ellipse(407,392,49,39,radial(393,376,2,409,395,53,[
    [0,"#fffaf0"],[.65,"#e7d5ba"],[1,"#b88d67"]
  ]));
  ellipse(407,371,21,16,radial(401,365,1,407,372,23,[
    [0,"#55504b"],[.4,"#26211f"],[1,"#0e0d0c"]
  ]));
  ellipse(400,366,6,3,"rgba(255,255,255,.3)",-.2);
  c.strokeStyle="#4b2c22"; c.lineWidth=2;
  c.beginPath(); c.moveTo(407,384); c.quadraticCurveTo(406,400,391,404); c.stroke();
  c.beginPath(); c.moveTo(407,399); c.quadraticCurveTo(420,408,433,400); c.stroke();

  // Right eyes
  ellipse(379,343,10,13,"#2a1b13",-.1);
  ellipse(435,343,10,13,"#2a1b13",.1);
  ellipse(376,339,3.4,4.5,"#fff");
  ellipse(432,339,3.4,4.5,"#fff");
  ellipse(381,347,2,2,"#9d642f");
  ellipse(437,347,2,2,"#9d642f");
  c.strokeStyle="#704023"; c.lineWidth=4;
  c.beginPath(); c.moveTo(366,327); c.quadraticCurveTo(380,320,391,329); c.stroke();
  c.beginPath(); c.moveTo(423,329); c.quadraticCurveTo(438,320,450,331); c.stroke();

  // Pig ears behind head
  fillPath([
    ["M",224,319],["C",203,287,186,277,184,289],["C",181,312,191,343,218,350],["Z"]
  ],linear(188,288,220,349,[[0,"#dc8186"],[1,"#a94f5c"]]),"#963f50",2);
  fillPath([
    ["M",289,319],["C",311,286,328,278,330,291],["C",331,316,319,344,293,350],["Z"]
  ],linear(326,287,293,350,[[0,"#df8589"],[1,"#a84c59"]]),"#963f50",2);
  fillPath([["M",211,322],["C",200,302,192,294,192,302],["C",194,319,201,330,214,335],["Z"]],"#a94757");
  fillPath([["M",301,322],["C",313,303,322,294,322,303],["C",320,319,313,331,300,336],["Z"]],"#a94757");

  // Pig head in the foreground
  c.save();
  c.shadowColor="rgba(50,24,19,.32)"; c.shadowBlur=8; c.shadowOffsetY=4;
  fillPath([
    ["M",256,302],["C",215,300,193,333,196,376],["C",190,420,215,464,256,470],
    ["C",298,464,322,422,316,377],["C",320,335,299,301,256,302],["Z"]
  ],radial(238,337,4,258,389,92,[
    [0,"#ffd2c5"],[.5,"#efa49e"],[.82,"#d77c82"],[1,"#a95161"]
  ]),"#a64f5d",2);
  c.restore();

  // Pig skin texture
  c.save();
  c.globalAlpha=.18;
  for(let i=0;i<80;i++){
    const a=rnd()*Math.PI*2, rr=Math.sqrt(rnd());
    const x=256+Math.cos(a)*55*rr, y=384+Math.sin(a)*75*rr;
    if(y<313||y>452) continue;
    ellipse(x,y,.5+rnd(),.5+rnd(),"#8d4454");
  }
  c.restore();

  // Pig cheeks
  ellipse(219,399,21,15,"rgba(218,87,103,.25)");
  ellipse(293,399,21,15,"rgba(218,87,103,.25)");

  // Pig eyes
  ellipse(232,369,8,11,"#35201e",-.06);
  ellipse(281,369,8,11,"#35201e",.06);
  ellipse(230,365,2.8,3.6,"#fff");
  ellipse(279,365,2.8,3.6,"#fff");
  c.strokeStyle="#a8535e"; c.lineWidth=3;
  c.beginPath(); c.moveTo(220,351); c.quadraticCurveTo(232,344,243,352); c.stroke();
  c.beginPath(); c.moveTo(269,352); c.quadraticCurveTo(282,344,293,353); c.stroke();

  // Pig snout
  ellipse(256,408,40,29,radial(244,395,2,258,411,43,[
    [0,"#ffc4b9"],[.58,"#ec9695"],[1,"#c96673"]
  ]),0,"#af5362",2);
  ellipse(242,408,6.5,9,"#833f4e",-.08);
  ellipse(270,408,6.5,9,"#833f4e",.08);
  ellipse(240,404,2,3,"rgba(255,210,206,.35)");
  ellipse(268,404,2,3,"rgba(255,210,206,.35)");
  c.strokeStyle="#8f4050"; c.lineWidth=2;
  c.beginPath(); c.moveTo(247,432); c.quadraticCurveTo(256,439,266,432); c.stroke();

  // Front paws on tabletop
  ellipse(85,478,35,24,linear(80,456,83,495,[[0,"#d79a57"],[1,"#85502e"]]),-.08);
  ellipse(133,480,34,23,linear(130,458,132,498,[[0,"#daa05d"],[1,"#85502e"]]),.08);
  ellipse(379,480,34,23,linear(378,458,379,499,[[0,"#f0e3cf"],[1,"#a87b58"]]),-.08);
  ellipse(430,479,35,24,linear(431,457,430,499,[[0,"#e8d7bf"],[1,"#98653f"]]),.08);
  ellipse(231,485,34,25,linear(231,461,231,507,[[0,"#eeaaa5"],[1,"#ac5b69"]]),-.08);
  ellipse(280,485,34,25,linear(280,461,280,507,[[0,"#eeaaa5"],[1,"#ac5b69"]]),.08);

  // Toe separations
  c.strokeStyle="rgba(78,39,28,.38)"; c.lineWidth=1.4;
  [[73,476],[91,474],[121,476],[139,476],[369,477],[388,475],[420,475],[440,476]].forEach(([x,y])=>{
    c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-2,y+8,x-1,y+13); c.stroke();
  });
  c.strokeStyle="rgba(126,54,67,.5)";
  [[220,482],[239,481],[269,481],[289,482]].forEach(([x,y])=>{
    c.beginPath(); c.moveTo(x,y); c.quadraticCurveTo(x-1,y+9,x,y+15); c.stroke();
  });

  // Fine whiskers
  c.strokeStyle="rgba(55,35,28,.42)"; c.lineWidth=.7;
  const whiskers = [
    [70,390,43,384],[70,398,39,401],[72,406,45,417],
    [135,390,164,383],[135,398,171,401],[133,406,162,418],
    [376,390,347,383],[376,400,345,402],[438,390,471,383],[438,400,474,404],
    [222,410,194,404],[222,418,190,421],[290,410,319,404],[290,418,322,422]
  ];
  whiskers.forEach(w=>{
    c.beginPath(); c.moveTo(w[0],w[1]);
    c.quadraticCurveTo((w[0]+w[2])/2,w[1]-2,w[2],w[3]); c.stroke();
  });

  // Overall soft highlights
  c.save();
  c.globalCompositeOperation="screen";
  c.globalAlpha=.09;
  c.fillStyle=linear(0,0,512,512,[[0,"#fff"],[.45,"rgba(255,255,255,0)"],[1,"#ffd9b0"]]);
  c.fillRect(0,0,512,512);
  c.restore();

  // Vignette
  c.fillStyle=radial(256,244,190,256,256,382,[
    [0,"rgba(40,20,12,0)"],[.72,"rgba(40,20,12,0)"],[1,"rgba(34,16,10,.38)"]
  ]);
  c.fillRect(0,0,512,512);
}