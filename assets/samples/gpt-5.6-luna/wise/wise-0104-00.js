async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#9cbec9;";
  const c = document.createElement("canvas");
  c.width = c.height = 512;
  c.style.cssText = "display:block;width:512px;height:512px;";
  stage.appendChild(c);
  const x = c.getContext("2d");

  const W = 512, H = 512;
  const rand = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, sw = 1) {
    x.beginPath();
    points.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]));
    x.closePath();
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = sw; x.stroke(); }
  }
  function ellipse(cx, cy, rx, ry, fill, alpha = 1) {
    x.save(); x.globalAlpha = alpha;
    x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2);
    x.fillStyle = fill; x.fill(); x.restore();
  }
  function line(points, color, width = 1, alpha = 1) {
    x.save(); x.globalAlpha = alpha; x.strokeStyle = color; x.lineWidth = width;
    x.lineCap = "round"; x.lineJoin = "round"; x.beginPath();
    points.forEach((p, i) => i ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]));
    x.stroke(); x.restore();
  }

  let sky = x.createLinearGradient(0, 0, 0, 355);
  sky.addColorStop(0, "#7ea8b8");
  sky.addColorStop(.46, "#a9c6ca");
  sky.addColorStop(1, "#d8d3bb");
  x.fillStyle = sky; x.fillRect(0, 0, W, 512);

  // sunlit haze
  let haze = x.createRadialGradient(390, 115, 8, 390, 115, 190);
  haze.addColorStop(0, "rgba(255,241,190,.42)");
  haze.addColorStop(1, "rgba(255,241,190,0)");
  x.fillStyle = haze; x.fillRect(0, 0, W, 330);

  // clouds
  for (const cloud of [
    [71, 106, 72, 15, .22], [407, 73, 83, 17, .18], [270, 168, 96, 13, .14],
    [435, 223, 91, 17, .16]
  ]) {
    for (let i = 0; i < 7; i++) {
      ellipse(cloud[0] + rand(-cloud[2], cloud[2]), cloud[1] + rand(-7, 7),
        rand(22, 48), rand(5, 13), "#f1f0dc", cloud[4]);
    }
  }

  // distant harbor and skyline
  let water = x.createLinearGradient(0, 320, 0, 512);
  water.addColorStop(0, "#728f94");
  water.addColorStop(1, "#304d58");
  x.fillStyle = water; x.fillRect(0, 318, W, 194);

  x.fillStyle = "rgba(42,67,71,.48)";
  for (let i = 0; i < 36; i++) {
    let bx = i * 15 + rand(-5, 4), bh = rand(10, 39);
    x.fillRect(bx, 317 - bh, rand(8, 19), bh);
    if (Math.random() < .22) x.fillRect(bx + 3, 317 - bh - 7, 2, 7);
  }
  for (let i = 0; i < 90; i++) {
    let yy = rand(347, 496), xx = rand(0, 512);
    line([[xx, yy], [xx + rand(5, 30), yy]], "#b6c5bc", rand(.3, 1.3), rand(.08, .25));
  }

  // island / base shadow
  ellipse(256, 465, 194, 25, "#263d42", .38);
  x.fillStyle = "#887c6a";
  x.fillRect(123, 407, 267, 65);
  x.fillStyle = "#6e665a";
  x.fillRect(106, 470, 302, 42);
  let stone = x.createLinearGradient(106, 470, 408, 512);
  stone.addColorStop(0, "#a99b83"); stone.addColorStop(1, "#625e55");
  x.fillStyle = stone; x.fillRect(106, 470, 302, 42);
  x.strokeStyle = "rgba(37,39,36,.42)"; x.lineWidth = 2;
  x.strokeRect(106, 470, 302, 42);
  for (let yy = 481; yy < 510; yy += 14) line([[108, yy], [406, yy]], "#514f49", 1, .5);
  for (let xx = 120; xx < 405; xx += 38) line([[xx, 470], [xx - 2, 512]], "#544f48", 1, .45);

  // statue shadow
  x.save(); x.shadowColor = "rgba(9,28,28,.7)"; x.shadowBlur = 18; x.shadowOffsetX = 8;
  let copper = x.createLinearGradient(168, 100, 334, 430);
  copper.addColorStop(0, "#779b95");
  copper.addColorStop(.35, "#507d79");
  copper.addColorStop(.7, "#315f60");
  copper.addColorStop(1, "#20484d");

  // robe/body silhouette
  x.beginPath();
  x.moveTo(208, 174); x.lineTo(220, 158); x.lineTo(245, 153);
  x.lineTo(268, 157); x.lineTo(286, 177); x.lineTo(294, 214);
  x.lineTo(320, 268); x.lineTo(337, 322); x.lineTo(352, 405);
  x.lineTo(160, 405); x.lineTo(177, 319); x.lineTo(190, 268);
  x.lineTo(200, 214); x.closePath();
  x.fillStyle = copper; x.fill(); x.restore();

  // robe highlights and folds
  path([[205,190],[223,163],[231,401],[184,401]], "rgba(154,181,165,.27)");
  path([[259,161],[279,190],[306,401],[263,401]], "rgba(10,49,52,.32)");
  path([[235,180],[250,166],[250,402],[224,402]], "rgba(173,190,168,.13)");
  line([[212,202],[198,293],[185,393]], "#183f44", 5, .48);
  line([[267,190],[282,285],[312,394]], "#9bb3a4", 3, .22);
  line([[238,221],[234,385]], "#b0c0a8", 2, .2);

  // raised right arm
  path([[270,184],[280,157],[290,124],[299,91],[309,94],[307,132],[301,169],[300,201]], copper);
  line([[287,158],[300,127],[305,94]], "#aac0ac", 3, .24);
  // torch arm / wrist
  path([[297,103],[300,89],[309,86],[317,96],[310,108]], "#3b6969");
  // torch stem
  line([[307,98],[310,58]], "#315b5c", 7);
  line([[307,97],[310,58]], "#91ada0", 2, .5);
  // torch bowl
  path([[298,58],[321,58],[326,70],[293,70]], "#668984", "#284f51", 1);
  // flame
  path([[298,57],[302,43],[308,29],[310,45],[318,33],[317,55],[312,62]], "#e6b75d", "#a36d38", 1);
  path([[305,56],[309,42],[312,55]], "#fff1ad");

  // left arm holding tablet
  path([[207,183],[194,173],[179,183],[169,208],[177,214],[193,194],[218,205]], copper);
  line([[193,177],[176,204]], "#a4b9aa", 3, .25);

  // tablet
  let tab = x.createLinearGradient(174, 196, 225, 294);
  tab.addColorStop(0, "#71948c"); tab.addColorStop(1, "#335f62");
  path([[176,192],[224,198],[220,292],[169,287]], tab, "#23494d", 2);
  line([[185,209],[211,212]], "#b4c2ad", 1, .48);
  line([[183,218],[209,221]], "#b4c2ad", 1, .35);
  line([[181,229],[207,231]], "#b4c2ad", 1, .26);

  // neck and head
  x.fillStyle = "#527d78"; x.fillRect(235, 123, 28, 37);
  ellipse(249, 112, 26, 32, "#527d78");
  path([[228,101],[235,84],[249,78],[264,88],[273,105],[263,126],[239,128]], "#5c8781", "#294f52", 1);
  // face planes
  path([[251,88],[267,101],[259,112],[249,108]], "rgba(173,190,166,.28)");
  line([[237,105],[246,104],[252,108]], "#294f52", 2, .55);
  line([[253,119],[263,117]], "#254a4c", 1, .6);

  // crown band
  path([[226,84],[230,74],[268,75],[274,86],[265,91],[235,90]], "#416e6d", "#224b4d", 1);
  // crown spikes
  const spikes = [[231,78,216,58],[239,76,231,51],[248,76,246,45],[257,76,264,49],[265,79,282,59]];
  spikes.forEach(s => path([[s[0],s[1]],[s[2],s[3]],[s[0]+4,s[1]+4]], "#5c8981", "#244e50", 1));

  // seams / patina
  for (let i = 0; i < 95; i++) {
    let px = rand(175, 332), py = rand(165, 400);
    if (Math.random() < .55) ellipse(px, py, rand(.3, 1.3), rand(.2, .8), "#c1c9a8", rand(.04, .14));
  }

  // atmospheric foreground mist
  let mist = x.createLinearGradient(0, 330, 0, 430);
  mist.addColorStop(0, "rgba(221,222,194,0)");
  mist.addColorStop(1, "rgba(221,222,194,.13)");
  x.fillStyle = mist; x.fillRect(0, 300, 512, 130);

  // fine photographic grain
  x.globalCompositeOperation = "overlay";
  for (let i = 0; i < 3300; i++) {
    let a = rand(.015, .055);
    x.fillStyle = Math.random() > .5 ? `rgba(255,255,235,${a})` : `rgba(0,20,25,${a})`;
    x.fillRect(rand(0, 512), rand(0, 512), 1, 1);
  }
  x.globalCompositeOperation = "source-over";
}