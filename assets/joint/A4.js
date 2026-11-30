async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#9bc7d5";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);
  const ellipse = (x, y, rx, ry, fill, rot = 0) => {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill;
    c.fill();
    c.restore();
  };
  const path = (commands, fill, stroke, lw = 1) => {
    c.beginPath();
    commands.forEach(q => {
      if (q[0] === "M") c.moveTo(q[1], q[2]);
      else if (q[0] === "L") c.lineTo(q[1], q[2]);
      else if (q[0] === "C") c.bezierCurveTo(...q.slice(1));
      else if (q[0] === "Q") c.quadraticCurveTo(...q.slice(1));
      else if (q[0] === "Z") c.closePath();
    });
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
  };
  const line = (x1, y1, x2, y2, color, w = 1) => {
    c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = w; c.lineCap = "round"; c.stroke();
  };

  // sky
  const sky = c.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#75abc4");
  sky.addColorStop(.55, "#b9d7dc");
  sky.addColorStop(1, "#e6d5ad");
  c.fillStyle = sky; c.fillRect(0, 0, W, H);

  // soft clouds
  ellipse(84, 78, 55, 15, "rgba(255,255,255,.28)");
  ellipse(128, 75, 38, 19, "rgba(255,255,255,.22)");
  ellipse(390, 95, 70, 17, "rgba(255,255,255,.2)");
  ellipse(434, 88, 32, 20, "rgba(255,255,255,.2)");

  // distant fields and trees
  path([["M",0,265],["C",75,239,124,263,190,244],["C",265,224,310,259,380,238],["C",438,222,476,245,512,231],["L",512,360],["L",0,360],["Z"]], "#789879");
  path([["M",0,294],["C",96,268,149,290,224,272],["C",300,255,382,285,512,261],["L",512,370],["L",0,370],["Z"]], "#a1ad72");
  for (let i = 0; i < 26; i++) {
    const x = rnd(0, 512), y = rnd(220, 282);
    ellipse(x, y, rnd(9, 21), rnd(8, 17), i % 2 ? "#526f62" : "#647f61");
    line(x, y + 5, x, y + 25, "#4c6252", 2);
  }

  // road
  const road = c.createLinearGradient(0, 320, 0, 512);
  road.addColorStop(0, "#a58b67"); road.addColorStop(1, "#5e5146");
  path([["M",170,292],["C",250,302,330,305,420,292],["C",438,355,482,434,512,512],["L",45,512],["C",93,430,138,353,170,292],["Z"]], road);
  line(168, 300, 82, 500, "rgba(226,201,153,.35)", 2);
  line(421, 300, 469, 505, "rgba(35,31,28,.25)", 2);
  for (let i = 0; i < 35; i++) {
    const x = rnd(55, 480), y = rnd(330, 505);
    line(x, y, x + rnd(-5, 5), y - rnd(2, 8), "rgba(236,205,153,.22)", rnd(.4, 1.2));
  }

  // grass foreground
  path([["M",0,350],["C",64,335,109,352,166,340],["C",231,327,300,348,362,335],["C",427,322,473,341,512,326],["L",512,512],["L",0,512],["Z"]], "#42664b");
  for (let i = 0; i < 150; i++) {
    const x = rnd(0, 512), y = rnd(342, 512);
    line(x, y, x + rnd(-3, 3), y - rnd(3, 12), `rgba(${rnd(65,110)},${rnd(92,142)},${rnd(56,88)},.75)`, .65);
  }

  // horse shadow
  ellipse(270, 350, 102, 17, "rgba(38,31,26,.28)", -.04);

  // horse rear legs
  path([["M",214,283],["C",209,310,202,328,190,348],["L",196,354],["C",214,338,226,315,233,286],["Z"]], "#6d3b25", "#39251b", 2);
  path([["M",270,282],["C",269,309,276,330,291,348],["L",299,345],["C",289,320,288,299,285,278],["Z"]], "#754129", "#39251b", 2);
  path([["M",190,348],["C",185,350,183,355,188,358],["C",198,359,202,356,199,351],["Z"]], "#34241d");
  path([["M",291,346],["C",287,351,289,355,296,356],["C",303,356,305,352,301,348],["Z"]], "#34241d");

  // horse body
  const bodyGrad = c.createLinearGradient(205, 236, 312, 300);
  bodyGrad.addColorStop(0, "#a9663a"); bodyGrad.addColorStop(.5, "#7e452b"); bodyGrad.addColorStop(1, "#4d2a20");
  path([["M",201,250],["C",213,226,249,218,285,230],["C",305,237,320,254,310,279],["C",300,300,265,306,226,294],["C",201,286,190,271,201,250],["Z"]], bodyGrad, "#3a241b", 2);
  ellipse(234, 267, 28, 18, "rgba(194,117,64,.28)", -.2);
  line(222, 238, 209, 220, "#3c241b", 5);
  line(209, 220, 198, 229, "#3c241b", 3);
  line(291, 237, 304, 217, "#3c241b", 4);

  // horse neck and head
  path([["M",285,251],["C",294,231,299,207,290,185],["C",286,175,290,164,301,159],["C",315,153,333,161,338,173],["L",331,193],["C",321,205,313,224,316,250],["Z"]], "#884a2c", "#3a241b", 2);
  path([["M",296,178],["C",303,162,316,152,332,155],["C",346,158,353,170,347,183],["C",339,191,325,191,313,187],["Z"]], "#a96338", "#3a241b", 2);
  path([["M",338,173],["C",348,174,355,179,359,186],["C",353,193,345,195,337,190],["Z"]], "#71402c");
  ellipse(331, 169, 3, 3, "#15120f");
  ellipse(355, 185, 3, 2, "#211814");
  path([["M",316,158],["C",307,145,308,133,316,124],["L",322,153],["Z"]], "#4b2a20");
  path([["M",330,157],["C",334,143,342,137,349,135],["L",337,162],["Z"]], "#5b3021");
  // mane
  path([["M",302,169],["C",291,182,292,202,283,215],["L",290,225],["C",301,207,306,189,312,170],["Z"]], "#30211c");
  // bridle
  line(307, 177, 343, 182, "#27201b", 1.7);
  line(316, 161, 317, 185, "#27201b", 1.5);
  line(333, 157, 331, 190, "#27201b", 1.5);
  // front legs
  path([["M",301,267],["C",306,286,306,305,300,334],["L",307,347],["L",315,344],["C",314,311,320,289,320,269],["Z"]], "#713d29", "#3a241b", 2);
  path([["M",255,287],["C",255,309,247,329,235,346],["L",242,351],["L",251,347],["C",265,323,270,306,268,286],["Z"]], "#87492b", "#3a241b", 2);
  line(301, 344, 316, 344, "#281d19", 4);
  line(234, 347, 248, 347, "#281d19", 4);

  // dogs
  function dog(x, y, s, fur, pose = 0) {
    c.save(); c.translate(x, y); c.scale(s, s);
    ellipse(0, 18, 24, 7, "rgba(25,24,20,.25)");
    // tail
    path([["M",-17,7],["C",-30,-1,-27,-15,-17,-15],["C",-22,-5,-16,1,-8,2]], null, fur, 3);
    // legs
    path([["M",-12,11],["L",-14,29],["L",-9,29],["L",-3,12],["Z"]], fur, "#39281f", 1);
    path([["M",10,11],["L",14,29],["L",19,28],["L",18,8],["Z"]], fur, "#39281f", 1);
    // body
    ellipse(0, 2, 19, 13, fur);
    ellipse(-10, 4, 7, 5, "rgba(255,220,165,.18)");
    // neck/head
    path([["M",-12,5],["C",-17,-3,-15,-14,-7,-17],["C",4,-21,15,-13,14,-3],["L",9,8],["Z"]], fur, "#39281f", 1.3);
    // ears
    path([["M",-10,-13],["C",-20,-21,-17,-31,-8,-25],["L",-3,-15],["Z"]], fur, "#39281f", 1);
    path([["M",5,-15],["C",9,-27,18,-27,17,-18],["L",11,-10],["Z"]], fur, "#39281f", 1);
    // muzzle
    ellipse(7, -5, 8, 5, "#d5a779");
    ellipse(12, -6, 2.5, 2, "#211916");
    ellipse(1, -11, 2, 2, "#171411");
    line(-2, 1, 7, 4, "#2b211b", 1);
    // collar
    line(-13, -4, 11, -2, "#286079", 2.5);
    ellipse(8, -1, 1.8, 1.8, "#d9b34b");
    c.restore();
  }
  dog(148, 323, .83, "#b98a58");
  dog(190, 346, .72, "#514038");
  dog(224, 312, .65, "#d4b27b");
  dog(246, 367, .62, "#8d5637");
  dog(169, 381, .55, "#eee1bf");
  dog(116, 356, .56, "#714532");

  // umbrellas, foreground
  function umbrella(cx, top, radius, palette, lean = 0) {
    const base = top + radius * .92;
    // pole behind canopy
    line(cx + lean * .2, top + 15, cx + lean, 478, "#4b4337", 3);
    line(cx + lean, 475, cx + lean - 8, 488, "#4b4337", 2);
    c.save();
    c.beginPath();
    c.moveTo(cx - radius, base);
    c.quadraticCurveTo(cx, top - 3, cx + radius, base);
    c.lineTo(cx + radius - 9, base + 7);
    c.quadraticCurveTo(cx + radius - 15, base + 1, cx + radius - 23, base + 8);
    c.quadraticCurveTo(cx + radius - 30, base + 2, cx + radius - 38, base + 8);
    c.quadraticCurveTo(cx + radius - 45, base + 2, cx + radius - 53, base + 8);
    c.quadraticCurveTo(cx + radius - 61, base + 2, cx + radius - 69, base + 8);
    c.quadraticCurveTo(cx + radius - 77, base + 2, cx + radius - 85, base + 8);
    c.quadraticCurveTo(cx + radius - 94, base + 2, cx + radius - radius * 2, base + 8);
    c.closePath();
    c.save(); c.clip();
    const cell = radius / 4;
    for (let r = 0; r < 5; r++) for (let col = 0; col < 9; col++) {
      const xx = cx - radius + col * cell, yy = top - 4 + r * cell;
      c.fillStyle = (r + col) % 2 ? palette[0] : palette[1];
      c.fillRect(xx, yy, cell + 1, cell + 1);
    }
    c.restore();
    c.strokeStyle = "#443a32"; c.lineWidth = 1.2; c.stroke();
    line(cx - radius + 5, base, cx - radius + 5, base + 5, "#332d27", 1);
    line(cx + radius - 5, base, cx + radius - 5, base + 5, "#332d27", 1);
    ellipse(cx, top + 1, 3, 3, "#302a25");
    c.restore();
  }
  umbrella(66, 331, 57, ["#d9b248", "#3e5960"], -2);
  umbrella(170, 354, 67, ["#c85f4d", "#e5d2a1"], 2);
  umbrella(302, 337, 73, ["#4e7380", "#e1d0a3"], -1);
  umbrella(435, 350, 62, ["#d4a23f", "#53665b"], 3);

  // small foreground flowers
  for (let i = 0; i < 18; i++) {
    const x = rnd(8, 505), y = rnd(438, 505);
    line(x, y, x + rnd(-2, 2), y - 8, "#294c37", 1);
    ellipse(x - 2, y - 9, 2, 2, "#e3c15b");
    ellipse(x + 2, y - 9, 2, 2, "#e3c15b");
    ellipse(x, y - 12, 2, 2, "#df8d67");
  }

  // subtle vignette
  const v = c.createRadialGradient(256, 260, 160, 256, 260, 360);
  v.addColorStop(0, "rgba(255,245,210,0)");
  v.addColorStop(1, "rgba(25,34,31,.22)");
  c.fillStyle = v; c.fillRect(0, 0, W, H);
}