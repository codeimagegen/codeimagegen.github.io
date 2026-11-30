async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#dfe9ef;";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  const W = 512, H = 512;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function path(points, fill, stroke, width = 1) {
    c.beginPath();
    c.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) c.lineTo(points[i][0], points[i][1]);
    c.closePath();
    if (fill) { c.fillStyle = fill; c.fill(); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    c.beginPath();
    c.moveTo(x1, y1); c.lineTo(x2, y2);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  }

  // sky
  const sky = c.createLinearGradient(0, 0, 0, 250);
  sky.addColorStop(0, "#80b7d1");
  sky.addColorStop(.55, "#bed7e1");
  sky.addColorStop(1, "#e7e4d8");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, 255);

  // subtle clouds
  c.globalAlpha = .18;
  for (const cl of [[74,83,72],[273,62,64],[405,113,88],[177,126,62]]) {
    c.fillStyle = "#fff";
    c.beginPath();
    c.ellipse(cl[0], cl[1], cl[2], 10, 0, 0, Math.PI * 2);
    c.ellipse(cl[0] - cl[2] * .35, cl[1] + 4, cl[2] * .4, 9, 0, 0, Math.PI * 2);
    c.ellipse(cl[0] + cl[2] * .35, cl[1] + 3, cl[2] * .45, 8, 0, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  // distant Berlin skyline
  const skyline = [
    [0,205,24,221],[23,185,42,221],[41,199,60,221],[59,174,80,221],
    [79,204,98,221],[97,181,120,221],[119,193,138,221],[137,164,158,221],
    [157,197,181,221],[180,187,198,221],[197,202,224,221],[223,172,247,221],
    [246,194,264,221],[263,151,290,221],[289,188,311,221],[310,202,333,221],
    [332,176,356,221],[355,198,375,221],[374,181,398,221],[397,191,420,221],
    [419,168,442,221],[441,195,463,221],[462,183,482,221],[481,201,512,221]
  ];
  c.fillStyle = "#71858a";
  for (const b of skyline) {
    c.fillRect(b[0], b[1], b[2] - b[0], b[3] - b[1]);
    c.fillStyle = "rgba(224,228,214,.32)";
    for (let x = b[0] + 5; x < b[2] - 3; x += 9)
      for (let y = b[1] + 7; y < b[3] - 5; y += 13) c.fillRect(x, y, 3, 5);
    c.fillStyle = "#71858a";
  }
  // Fernsehturm
  c.fillStyle = "#657a80";
  c.fillRect(449, 126, 3, 96);
  c.beginPath(); c.arc(450.5, 122, 7, 0, Math.PI * 2); c.fill();
  c.fillRect(447.5, 111, 6, 9);
  line(450.5, 104, 450.5, 119, "#53676d", 1);
  c.fillStyle = "#9aa7a4";
  c.fillRect(445, 126, 11, 5);
  c.fillRect(446, 132, 9, 3);

  // horizon haze
  const haze = c.createLinearGradient(0, 198, 0, 235);
  haze.addColorStop(0, "rgba(245,241,226,.8)");
  haze.addColorStop(1, "rgba(245,241,226,0)");
  c.fillStyle = haze; c.fillRect(0, 195, W, 45);

  // rooftop parapet and roof
  path([[0,218],[512,218],[512,231],[0,231]], "#69716f");
  path([[0,230],[512,230],[512,245],[0,245]], "#b7b2a2");
  path([[0,244],[512,244],[512,512],[0,512]], "#6f7772");

  // roof tile seams / perspective
  c.globalAlpha = .32;
  for (let y = 267; y < 520; y += 27) {
    c.beginPath(); c.moveTo(0, y); c.lineTo(512, y - 35); c.strokeStyle = "#3e4947"; c.lineWidth = 2; c.stroke();
  }
  for (let x = -240; x < 650; x += 67) line(x, 245, x + 74, 512, "#4b5552", 1);
  c.globalAlpha = 1;

  // drain gutter at edge
  c.fillStyle = "#373f3d"; c.fillRect(0, 235, 512, 8);
  c.fillStyle = "#9d9b8d"; c.fillRect(0, 235, 512, 2);

  // rooftop small fixtures
  path([[35,280],[75,269],[96,282],[56,294]], "#555c58", "#282e2d", 1);
  path([[56,268],[56,237],[78,237],[78,278]], "#68706a", "#303936", 1);
  line(67,239,67,282,"#a3a599",2);
  path([[410,282],[448,271],[474,280],[437,292]], "#535b57", "#292f2d", 1);
  line(440,270,440,245,"#39413e",2);
  c.fillStyle = "#747b72"; c.fillRect(436,242,8,5);

  // Compass rose, foreground right
  const cx = 391, cy = 391, r = 91;
  c.save();
  c.shadowColor = "rgba(0,0,0,.28)";
  c.shadowBlur = 10; c.shadowOffsetY = 5;
  c.fillStyle = "rgba(222,218,196,.96)";
  c.beginPath(); c.arc(cx, cy, r + 5, 0, Math.PI * 2); c.fill();
  c.restore();
  c.lineWidth = 3; c.strokeStyle = "#515b57";
  c.beginPath(); c.arc(cx, cy, r, 0, Math.PI * 2); c.stroke();
  c.beginPath(); c.arc(cx, cy, 61, 0, Math.PI * 2); c.strokeStyle = "#8b9080"; c.lineWidth = 1; c.stroke();
  // compass radial ticks
  for (let a = 0; a < 360; a += 15) {
    const rad = (a - 90) * Math.PI / 180;
    const inner = a % 45 === 0 ? 69 : 76;
    line(cx + Math.cos(rad) * inner, cy + Math.sin(rad) * inner,
         cx + Math.cos(rad) * 84, cy + Math.sin(rad) * 84, "#737a70", a % 45 === 0 ? 2 : 1);
  }
  // cardinal pointer star
  const star = [
    [cx,cy-76],[cx+7,cy-14],[cx+53,cy-33],[cx+20,cy-8],[cx+72,cy],
    [cx+20,cy+10],[cx+50,cy+37],[cx+7,cy+19],[cx,cy+74],
    [cx-7,cy+19],[cx-49,cy+38],[cx-19,cy+10],[cx-72,cy],
    [cx-20,cy-9],[cx-52,cy-33],[cx-7,cy-14]
  ];
  path(star, "#d6d3bc", "#6b7168", 1);
  path([[cx,cy-76],[cx+7,cy-14],[cx,cy],[cx-7,cy-14]], "#b44e42");
  path([[cx+72,cy],[cx+20,cy+10],[cx,cy],[cx+20,cy-9]], "#e0dfc9");
  c.fillStyle = "#3e4844"; c.font = "bold 14px Arial"; c.textAlign = "center"; c.textBaseline = "middle";
  const labels = [["N",0,-84],["NE",60,-60],["E",88,0],["SE",60,60],["S",0,88],["SW",-60,60],["W",-88,0],["NW",-60,-60]];
  for (const [t,x,y] of labels) c.fillText(t,cx+x,cy+y);

  // dish mounting shadow and rear support
  c.save();
  c.shadowColor = "rgba(0,0,0,.45)"; c.shadowBlur = 9; c.shadowOffsetX = 7; c.shadowOffsetY = 9;
  c.fillStyle = "#303836";
  c.beginPath(); c.ellipse(188, 395, 54, 11, -.15, 0, Math.PI * 2); c.fill();
  c.restore();

  // mast and pole
  path([[190,354],[200,356],[197,454],[187,454]], "#4e5753", "#29312f", 1);
  line(193,452,163,476,"#303835",5);
  line(194,452,224,476,"#303835",5);
  line(157,477,178,477,"#222927",3);
  line(218,477,242,477,"#222927",3);
  c.fillStyle = "#a9aaa0"; c.beginPath(); c.arc(194,357,8,0,Math.PI*2); c.fill();
  c.strokeStyle="#313a37"; c.lineWidth=2; c.stroke();

  // dish, aimed downward/south: shallow parabolic reflector
  c.save();
  c.translate(191, 326);
  c.rotate(-0.11);
  c.shadowColor = "rgba(0,0,0,.38)"; c.shadowBlur = 12; c.shadowOffsetY = 10;
  c.beginPath();
  c.moveTo(-70,-22);
  c.bezierCurveTo(-49,-51,42,-56,72,-19);
  c.bezierCurveTo(51,14,-39,23,-70,-22);
  c.closePath();
  const dish = c.createLinearGradient(0,-50,0,25);
  dish.addColorStop(0,"#e8e8dc"); dish.addColorStop(.45,"#bfc7c1"); dish.addColorStop(1,"#687471");
  c.fillStyle = dish; c.fill();
  c.shadowColor = "transparent";
  c.strokeStyle = "#39423f"; c.lineWidth = 3; c.stroke();

  // reflective bands
  c.globalAlpha = .35;
  for (let i=0;i<5;i++) {
    c.beginPath();
    c.moveTo(-58 + i*3, -22 + i*2);
    c.bezierCurveTo(-26, 3+i*2, 25, 7+i*2, 59-i*2, -18+i*2);
    c.strokeStyle = "#fff"; c.lineWidth=1; c.stroke();
  }
  c.globalAlpha = 1;
  // central feed arm and LNB facing south/equator
  line(0,-23,0,8,"#333b38",3);
  line(0,-25,-18,-42,"#333b38",3);
  line(-18,-42,-25,-42,"#333b38",3);
  c.fillStyle="#252d2b"; c.beginPath(); c.arc(-26,-42,5,0,Math.PI*2); c.fill();
  c.restore();

  // aim arrow, points toward southern edge of rooftop / compass south
  c.save();
  c.shadowColor = "rgba(0,0,0,.3)"; c.shadowBlur = 3;
  line(169,311,169,383,"#df634e",5);
  path([[169,394],[157,377],[181,377]], "#df634e");
  c.restore();
  c.strokeStyle="#fff1df"; c.lineWidth=1.2;
  line(169,314,169,379,"#fff1df",1.2);

  // small antenna cable
  c.beginPath(); c.moveTo(212,346); c.bezierCurveTo(237,347,237,385,216,403);
  c.strokeStyle="#202825"; c.lineWidth=2; c.stroke();
  c.beginPath(); c.moveTo(214,348); c.bezierCurveTo(229,351,226,378,212,395);
  c.strokeStyle="#70776c"; c.lineWidth=1; c.stroke();

  // foreground roof highlight and tiny debris
  c.globalAlpha=.25;
  for(let i=0;i<35;i++){
    c.fillStyle="#d4d1b8";
    c.fillRect(rnd(8,505),rnd(430,505),rnd(1,4),rnd(1,3));
  }
  c.globalAlpha=1;

  // crisp rooftop edge in front
  line(0,244,512,244,"#d1cbb5",2);
  line(0,247,512,247,"rgba(35,43,41,.6)",2);
}