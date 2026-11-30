async function render(stage) {
  const W = 512, H = 512;
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;width:512px;height:512px;overflow:hidden;background:#08090f;";

  const canvas = document.createElement("canvas");
  canvas.width = W * 2;
  canvas.height = H * 2;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const rand = (() => {
    let s = 928374;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function grad(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }
  function ellipse(x, y, rx, ry, fill) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  }
  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }

  // Dark concert background
  ctx.fillStyle = grad(0, 0, 0, H, [
    [0, "#07080d"], [0.45, "#10121a"], [1, "#040509"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // Stage haze
  const haze = ctx.createRadialGradient(255, 210, 15, 255, 220, 280);
  haze.addColorStop(0, "rgba(123,144,178,.23)");
  haze.addColorStop(.42, "rgba(55,69,104,.13)");
  haze.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, H);

  // Spotlights
  function beam(x, y, targetX, targetY, color, width) {
    const g = ctx.createLinearGradient(x, y, targetX, targetY);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(x - width / 2, y);
    ctx.lineTo(x + width / 2, y);
    ctx.lineTo(targetX + width * 2.2, targetY);
    ctx.lineTo(targetX - width * 2.2, targetY);
    ctx.closePath();
    ctx.fill();
  }
  beam(58, -10, 250, 355, "rgba(123,175,255,.15)", 22);
  beam(453, -8, 290, 350, "rgba(118,164,255,.13)", 24);
  beam(257, -8, 252, 315, "rgba(224,237,255,.10)", 32);

  // Audience silhouettes at bottom
  for (let i = 0; i < 46; i++) {
    const x = i * 12 + rand() * 8 - 4;
    const headY = 453 + rand() * 28;
    const r = 5 + rand() * 6;
    ellipse(x, headY, r, r * 1.15, "rgba(3,4,8,.94)");
    path([[x-r*1.7,512],[x-r*1.25,headY+9],[x+r*1.25,headY+9],[x+r*1.7,512]], "rgba(3,4,8,.96)");
  }

  // Background drummer shadow / drum kit
  ctx.save();
  ctx.globalAlpha = .75;
  ellipse(403, 262, 48, 39, "#14151c");
  ctx.strokeStyle = "#656978";
  ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(403, 263, 31, 25, 0, 0, Math.PI*2); ctx.stroke();
  ctx.fillStyle = "#252631";
  ctx.beginPath(); ctx.ellipse(403, 252, 30, 8, 0, 0, Math.PI*2); ctx.fill();
  ctx.strokeStyle = "rgba(174,181,196,.45)";
  ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(371,252);ctx.lineTo(337,236);ctx.moveTo(435,252);ctx.lineTo(468,228);ctx.stroke();
  ellipse(348, 240, 13, 4, "rgba(183,191,203,.42)");
  ellipse(456, 233, 15, 5, "rgba(183,191,203,.42)");
  path([[386,284],[421,284],[431,350],[376,350]], "#111219", "#4d5160", 1);
  ctx.restore();

  // Drummer figure
  path([[373,202],[397,190],[423,201],[433,247],[416,269],[380,259],[365,232]], "#252630");
  ellipse(398, 174, 18, 22, "#4b4140");
  ellipse(399, 171, 16, 18, "#a58069");
  path([[382,169],[387,151],[408,149],[416,165],[409,159],[394,159]], "#171820");
  ellipse(393, 174, 2, 1.5, "#1a1719");
  ellipse(405, 174, 2, 1.5, "#1a1719");
  // arms and sticks
  ctx.strokeStyle = "#a7806b"; ctx.lineWidth = 7; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(381,211);ctx.lineTo(365,239);ctx.moveTo(418,211);ctx.lineTo(432,232);ctx.stroke();
  ctx.strokeStyle = "#d6c8ae";ctx.lineWidth=1.3;
  ctx.beginPath();ctx.moveTo(367,239);ctx.lineTo(339,223);ctx.moveTo(432,232);ctx.lineTo(462,215);ctx.stroke();

  // Main performer torso silhouette
  path([[199,282],[222,263],[256,259],[288,273],[313,313],[323,421],[177,425],[179,337]], "#15161d");
  // jacket edge
  path([[213,272],[233,265],[247,311],[226,354],[201,333]], "#24252d", "#4d505c", 1);
  path([[273,269],[291,282],[304,337],[274,351],[259,306]], "#111219", "#3d404b", 1);
  // shirt
  path([[235,264],[267,265],[278,357],[217,358],[224,290]], grad(220,265,275,360, [
    [0,"#303442"], [.55,"#191c28"], [1,"#0b0c13"]
  ]));
  // neck
  path([[235,242],[263,241],[267,270],[244,277],[229,263]], "#9a735d");
  ellipse(250, 224, 31, 39, "#a77d65");
  // Hair
  path([[220,223],[219,204],[229,187],[252,181],[272,191],[281,210],[272,220],[263,207],[249,204],[236,209],[228,225]], "#1a1b20");
  path([[223,208],[231,190],[254,185],[271,196],[275,204],[257,197],[241,201]], "#292a2c");
  // ears / face
  ellipse(274, 224, 5, 8, "#946c58");
  ellipse(226, 225, 4, 7, "#9b725d");
  // facial light
  const faceLight = ctx.createRadialGradient(255,222,4,252,224,34);
  faceLight.addColorStop(0,"rgba(238,191,151,.36)");
  faceLight.addColorStop(1,"rgba(238,191,151,0)");
  ctx.fillStyle=faceLight;ctx.beginPath();ctx.ellipse(252,224,28,34,0,0,Math.PI*2);ctx.fill();
  // eyes brow
  ctx.strokeStyle="#44352f";ctx.lineWidth=1.5;
  ctx.beginPath();ctx.moveTo(238,219);ctx.lineTo(247,218);ctx.moveTo(258,218);ctx.lineTo(267,219);ctx.stroke();
  ellipse(243,223,1.5,1.2,"#20202a");
  ellipse(262,223,1.5,1.2,"#20202a");
  // nose mouth singing
  ctx.strokeStyle="rgba(81,48,40,.7)";ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(253,225);ctx.lineTo(251,235);ctx.lineTo(256,236);ctx.stroke();
  ctx.beginPath();ctx.ellipse(253,244,8,4,0,0,Math.PI*2);ctx.fillStyle="#593d40";ctx.fill();
  ctx.strokeStyle="rgba(235,174,157,.65)";ctx.lineWidth=.8;
  ctx.beginPath();ctx.moveTo(247,243);ctx.quadraticCurveTo(253,246,260,243);ctx.stroke();

  // Guitar neck behind hands
  ctx.save();
  ctx.translate(269,303);
  ctx.rotate(-0.35);
  ctx.fillStyle="#9b6a3e";
  ctx.fillRect(20,-7,145,14);
  ctx.fillStyle="#c79962";
  ctx.fillRect(20,-5,145,4);
  for(let i=0;i<11;i++){
    ctx.strokeStyle="rgba(50,31,20,.7)";ctx.lineWidth=1;
    ctx.beginPath();ctx.moveTo(25+i*13,-7);ctx.lineTo(25+i*13,7);ctx.stroke();
  }
  ctx.fillStyle="#4a3023";ctx.fillRect(160,-10,17,20);
  for(let i=-4;i<=4;i+=2){ellipse(169, i,2,1,"#d6d1c2");}
  ctx.restore();

  // Guitar body
  ctx.save();
  ctx.translate(278, 350);
  ctx.rotate(-0.18);
  const guitarBody = ctx.createRadialGradient(-5,-8,5,0,0,65);
  guitarBody.addColorStop(0,"#e1a55b");
  guitarBody.addColorStop(.45,"#bd7133");
  guitarBody.addColorStop(.78,"#743b20");
  guitarBody.addColorStop(1,"#341b15");
  ctx.fillStyle=guitarBody;
  ctx.beginPath();
  ctx.moveTo(0,-61);
  ctx.bezierCurveTo(34,-69,50,-45,43,-17);
  ctx.bezierCurveTo(70,-8,68,34,42,47);
  ctx.bezierCurveTo(22,59,1,55,-6,45);
  ctx.bezierCurveTo(-13,57,-42,57,-55,39);
  ctx.bezierCurveTo(-70,18,-58,-13,-38,-20);
  ctx.bezierCurveTo(-42,-48,-23,-64,0,-61);
  ctx.fill();
  ctx.strokeStyle="#321a14";ctx.lineWidth=2;ctx.stroke();
  ellipse(0,-10,16,16,"#241611");
  ellipse(0,-10,13,13,"#0c0b0b");
  ctx.strokeStyle="#e7c787";ctx.lineWidth=2;
  ctx.beginPath();ctx.arc(0,-10,21,.15,Math.PI*2-.15);ctx.stroke();
  // strings
  ctx.strokeStyle="rgba(244,228,188,.7)";ctx.lineWidth=.65;
  for(let i=-3;i<=3;i+=1.5){
    ctx.beginPath();ctx.moveTo(-36,-25);ctx.lineTo(83,-37+i*.2);ctx.stroke();
  }
  ctx.fillStyle="#d9c697";ctx.fillRect(-42,18,42,5);
  ctx.restore();

  // Fretting hand on neck
  path([[257,284],[267,278],[286,284],[288,292],[276,298],[263,295]], "#aa8068");
  ctx.strokeStyle="#745344";ctx.lineWidth=1;
  for(let i=0;i<3;i++){
    ctx.beginPath();ctx.moveTo(265+i*6,284);ctx.lineTo(275+i*4,294);ctx.stroke();
  }

  // Strumming arm over guitar
  path([[290,280],[306,288],[297,319],[274,341],[264,334],[280,313]], "#a57b63");
  ellipse(270,336,8,7,"#ae826a");
  // jacket sleeve
  path([[291,278],[310,284],[306,304],[285,320],[279,310]], "#171820", "#454650", 1);

  // Microphone stand
  ctx.strokeStyle="rgba(180,187,197,.7)";ctx.lineWidth=2;
  ctx.beginPath();ctx.moveTo(332,390);ctx.lineTo(318,235);ctx.stroke();
  ctx.beginPath();ctx.moveTo(318,390);ctx.lineTo(351,407);ctx.stroke();
  ctx.strokeStyle="rgba(222,225,220,.6)";ctx.lineWidth=1;
  ctx.beginPath();ctx.moveTo(318,235);ctx.lineTo(300,219);ctx.stroke();
  ellipse(298,216,5,8,"#25272d");
  ctx.strokeStyle="#a4a8af";ctx.stroke();

  // Stage floor reflection
  ctx.fillStyle=grad(0,385,0,452,[[0,"rgba(85,103,139,.08)"],[1,"rgba(0,0,0,0)"]]);
  ctx.fillRect(0,380,W,80);
  ctx.fillStyle="rgba(119,151,200,.18)";
  ctx.fillRect(143,425,187,2);

  // subtle photo grain
  ctx.globalAlpha = .08;
  for (let i=0;i<8500;i++) {
    const x=rand()*W,y=rand()*H;
    ctx.fillStyle=rand()>.5?"#fff":"#000";
    ctx.fillRect(x,y,.45,.45);
  }
  ctx.globalAlpha=1;

  // vignette
  const vignette=ctx.createRadialGradient(256,245,190,256,255,390);
  vignette.addColorStop(.45,"rgba(0,0,0,0)");
  vignette.addColorStop(1,"rgba(0,0,0,.62)");
  ctx.fillStyle=vignette;ctx.fillRect(0,0,W,H);
}