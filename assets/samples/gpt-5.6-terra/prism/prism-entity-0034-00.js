async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#07040b;";

  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  const W = 1024, H = 1024;
  const rnd = (a, b) => a + Math.random() * (b - a);

  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function radial(x, y, r, stops) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    ctx.closePath();
    if (fill) ctx.fillStyle = fill, ctx.fill();
    if (stroke) ctx.strokeStyle = stroke, ctx.lineWidth = width, ctx.stroke();
  }

  // dark concert atmosphere
  ctx.fillStyle = gradient(0, 0, 0, H, [
    [0, "#05030b"], [0.35, "#160924"], [0.7, "#090817"], [1, "#020207"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // hazy colored stage light
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.fillStyle = radial(195, 140, 490, [
    [0, "rgba(48,120,255,.35)"], [.25, "rgba(23,78,238,.19)"], [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(0, 0, W, H);
  ctx.fillStyle = radial(770, 120, 470, [
    [0, "rgba(255,42,135,.32)"], [.34, "rgba(167,20,133,.16)"], [1, "rgba(0,0,0,0)"]
  ]);
  ctx.fillRect(0, 0, W, H);
  ctx.restore();

  // spotlights
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (const b of [
    [230, -40, 470, 780, "rgba(80,139,255,.13)"],
    [775, -30, 548, 755, "rgba(255,47,155,.11)"],
    [515, -20, 390, 810, "rgba(255,210,138,.12)"]
  ]) {
    ctx.beginPath();
    ctx.moveTo(b[0] - 28, b[1]);
    ctx.lineTo(b[0] + 28, b[1]);
    ctx.lineTo(b[2] + 115, b[3]);
    ctx.lineTo(b[2] - 115, b[3]);
    ctx.closePath();
    ctx.fillStyle = b[4];
    ctx.fill();
  }
  ctx.restore();

  // bokeh lights
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  for (let i = 0; i < 95; i++) {
    const x = rnd(25, 999), y = rnd(25, 670), r = rnd(2, 11);
    const cols = ["rgba(255,61,170,.48)", "rgba(72,153,255,.48)", "rgba(255,216,104,.43)", "rgba(255,255,255,.28)"];
    ctx.fillStyle = radial(x, y, r * 3, [[0, cols[i % cols.length]], [.25, cols[i % cols.length]], [1, "rgba(0,0,0,0)"]]);
    ctx.fillRect(x-r*3, y-r*3, r*6, r*6);
  }
  ctx.restore();

  // drummer silhouette/backline
  ctx.save();
  ctx.globalAlpha = .72;
  ctx.fillStyle = "#090812";
  ctx.beginPath();
  ctx.ellipse(765, 325, 54, 70, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillRect(720, 392, 100, 153);

  // drummer head
  ctx.fillStyle = "#4c2632";
  ctx.beginPath(); ctx.ellipse(763, 277, 35, 45, 0, 0, Math.PI * 2); ctx.fill();
  ctx.fillStyle = "#120c16";
  ctx.beginPath(); ctx.ellipse(761, 259, 39, 29, 0, 0, Math.PI * 2); ctx.fill();

  // arms and drumsticks
  ctx.strokeStyle = "#ad7180"; ctx.lineWidth = 16; ctx.lineCap = "round";
  ctx.beginPath(); ctx.moveTo(733, 391); ctx.lineTo(674, 353); ctx.lineTo(639, 302); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(793, 392); ctx.lineTo(858, 339); ctx.lineTo(887, 270); ctx.stroke();
  ctx.strokeStyle = "#e4c590"; ctx.lineWidth = 5;
  ctx.beginPath(); ctx.moveTo(624, 275); ctx.lineTo(707, 367); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(896, 245); ctx.lineTo(835, 369); ctx.stroke();

  // drums
  function drum(x, y, rx, ry) {
    ctx.fillStyle = "#181b34";
    ctx.beginPath(); ctx.ellipse(x, y+20, rx, ry, 0, 0, Math.PI*2); ctx.fill();
    ctx.fillStyle = "#395275";
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry*.56, 0, 0, Math.PI*2); ctx.fill();
    ctx.strokeStyle = "#b8d8ed"; ctx.globalAlpha=.45; ctx.lineWidth=4;
    ctx.beginPath(); ctx.ellipse(x, y, rx, ry*.56, 0, 0, Math.PI*2); ctx.stroke();
    ctx.globalAlpha=.72;
  }
  drum(694, 483, 67, 34); drum(834, 466, 68, 34); drum(770, 570, 112, 57);
  ctx.strokeStyle="#d8c998"; ctx.lineWidth=6;
  ctx.beginPath();ctx.moveTo(631,408);ctx.lineTo(880,408);ctx.stroke();
  ctx.fillStyle="#d7b951";
  ctx.beginPath();ctx.ellipse(757,405,119,15,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#f2dc76";
  ctx.beginPath();ctx.ellipse(757,400,119,11,0,0,Math.PI*2);ctx.fill();
  ctx.restore();

  // stage floor
  ctx.fillStyle = gradient(0, 700, 0, 1024, [[0,"rgba(18,8,26,.35)"],[1,"#020205"]]);
  ctx.fillRect(0,700,W,324);
  ctx.save();
  ctx.globalCompositeOperation="screen";
  ctx.fillStyle=radial(490,890,340,[[0,"rgba(252,91,155,.19)"],[.46,"rgba(67,95,250,.08)"],[1,"rgba(0,0,0,0)"]]);
  ctx.fillRect(0,670,W,354);
  ctx.restore();

  // audience
  for (let i = 0; i < 42; i++) {
    const x = i * 28 + rnd(-12, 10), y = rnd(890, 980), r = rnd(17, 32);
    ctx.fillStyle = i % 4 === 0 ? "#151020" : "#080811";
    ctx.beginPath(); ctx.ellipse(x, y, r, r*1.15, 0, 0, Math.PI*2); ctx.fill();
    if (i % 7 === 0) {
      ctx.strokeStyle="#191a2c";ctx.lineWidth=11;ctx.lineCap="round";
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+rnd(-20,20),y-rnd(45,100));ctx.stroke();
    }
  }

  // singer legs
  path([[427,690],[514,692],[538,940],[478,985],[421,825]], "#15182b");
  path([[519,687],[609,677],[688,930],[630,989],[554,816]], "#111426");
  ctx.fillStyle="#0a0b14";
  ctx.beginPath();ctx.ellipse(456,972,56,17,-.08,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(653,975,58,17,.07,0,Math.PI*2);ctx.fill();

  // torso jacket
  path([[410,419],[480,388],[572,410],[638,531],[608,716],[505,749],[396,674],[370,525]], gradient(390,400,620,740, [[0,"#182955"],[.45,"#3658a2"],[1,"#101637"]]));
  path([[480,397],[515,454],[492,710],[443,700],[418,495]], "#111933");
  path([[519,404],[565,450],[599,679],[525,714]], "#416db8");
  ctx.strokeStyle="rgba(156,202,255,.48)";ctx.lineWidth=4;
  ctx.beginPath();ctx.moveTo(503,428);ctx.lineTo(510,712);ctx.stroke();

  // right strumming arm
  ctx.strokeStyle="#28447b";ctx.lineWidth=66;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(566,460);ctx.lineTo(680,565);ctx.lineTo(648,670);ctx.stroke();
  ctx.strokeStyle="#e8ad86";ctx.lineWidth=27;
  ctx.beginPath();ctx.moveTo(648,660);ctx.lineTo(627,704);ctx.stroke();

  // neck left arm
  ctx.strokeStyle="#31528e";ctx.lineWidth=62;ctx.lineCap="round";
  ctx.beginPath();ctx.moveTo(425,458);ctx.lineTo(355,563);ctx.lineTo(289,568);ctx.stroke();
  ctx.strokeStyle="#e5ad85";ctx.lineWidth=25;
  ctx.beginPath();ctx.moveTo(305,566);ctx.lineTo(259,564);ctx.stroke();

  // guitar neck behind hand
  ctx.save();
  ctx.translate(286,560); ctx.rotate(-.13);
  ctx.fillStyle="#4b2414";ctx.fillRect(-90,-14,400,29);
  ctx.fillStyle="#c17a3b";ctx.fillRect(-90,-10,400,8);
  for(let i=0;i<16;i++){ctx.strokeStyle="rgba(255,229,166,.55)";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(-60+i*21,-14);ctx.lineTo(-60+i*21,15);ctx.stroke();}
  ctx.fillStyle="#171015";ctx.fillRect(-102,-22,35,45);
  ctx.restore();

  // acoustic guitar body
  ctx.save();
  ctx.translate(500,648);ctx.rotate(-.28);
  ctx.fillStyle="#301408";
  ctx.beginPath();
  ctx.moveTo(-25,-130);
  ctx.bezierCurveTo(85,-157,148,-89,105,-17);
  ctx.bezierCurveTo(179,42,107,165,8,126);
  ctx.bezierCurveTo(-75,161,-147,85,-106,14);
  ctx.bezierCurveTo(-153,-67,-101,-129,-25,-130);
  ctx.fill();
  ctx.fillStyle=gradient(-120,-130,130,150,[[0,"#743016"],[.32,"#dc7930"],[.7,"#7e2e14"],[1,"#2a0c08"]]);
  ctx.beginPath();
  ctx.moveTo(-22,-120);
  ctx.bezierCurveTo(71,-143,126,-78,94,-12);
  ctx.bezierCurveTo(156,41,97,148,11,116);
  ctx.bezierCurveTo(-59,145,-130,75,-96,16);
  ctx.bezierCurveTo(-136,-62,-86,-119,-22,-120);
  ctx.fill();
  ctx.fillStyle="#24100b";ctx.beginPath();ctx.ellipse(13,9,38,42,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#f6bd63";ctx.lineWidth=6;ctx.beginPath();ctx.ellipse(13,9,49,53,0,0,Math.PI*2);ctx.stroke();
  ctx.strokeStyle="rgba(255,238,179,.72)";ctx.lineWidth=2;
  for(let i=-3;i<=3;i++){ctx.beginPath();ctx.moveTo(-70, i*4-5);ctx.lineTo(90,i*4-5);ctx.stroke();}
  ctx.fillStyle="#1c0c08";ctx.fillRect(-30,65,82,13);
  ctx.restore();

  // face / neck
  ctx.fillStyle="#d99a78";
  path([[470,369],[468,419],[505,451],[541,418],[535,355]], "#d89b79");
  ctx.fillStyle="#edae86";
  ctx.beginPath();ctx.ellipse(504,319,74,91,.06,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="rgba(190,104,88,.45)";
  ctx.beginPath();ctx.ellipse(554,333,25,36,.1,0,Math.PI*2);ctx.fill();

  // blond hair
  ctx.fillStyle="#b98655";
  ctx.beginPath();
  ctx.moveTo(434,304);ctx.bezierCurveTo(427,222,469,189,528,204);
  ctx.bezierCurveTo(592,215,594,281,567,309);
  ctx.bezierCurveTo(548,260,521,250,490,262);
  ctx.bezierCurveTo(469,271,456,300,434,304);ctx.fill();
  ctx.fillStyle="#e3bd79";
  for(let i=0;i<20;i++){
    ctx.strokeStyle=i%2 ? "#e5c47e" : "#9e6f48";ctx.lineWidth=rnd(3,7);
    ctx.beginPath();ctx.moveTo(rnd(450,550),rnd(220,250));ctx.quadraticCurveTo(rnd(460,560),rnd(230,285),rnd(447,568),rnd(258,301));ctx.stroke();
  }

  // facial details
  ctx.fillStyle="#432b34";ctx.beginPath();ctx.ellipse(481,320,8,5,0,0,Math.PI*2);ctx.fill();
  ctx.beginPath();ctx.ellipse(531,316,8,5,0,0,Math.PI*2);ctx.fill();
  ctx.strokeStyle="#6c4040";ctx.lineWidth=4;ctx.beginPath();ctx.moveTo(489,365);ctx.quadraticCurveTo(513,383,537,362);ctx.stroke();
  ctx.strokeStyle="rgba(105,58,44,.7)";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(502,324);ctx.lineTo(497,345);ctx.lineTo(506,347);ctx.stroke();

  // microphone stand and mic
  ctx.strokeStyle="#161927";ctx.lineWidth=10;
  ctx.beginPath();ctx.moveTo(397,955);ctx.lineTo(427,374);ctx.stroke();
  ctx.strokeStyle="#4e5267";ctx.lineWidth=3;ctx.beginPath();ctx.moveTo(397,955);ctx.lineTo(427,374);ctx.stroke();
  ctx.save();ctx.translate(430,296);ctx.rotate(-.2);
  ctx.fillStyle="#161923";ctx.fillRect(-10,5,20,73);
  ctx.fillStyle="#686b76";ctx.beginPath();ctx.ellipse(0,0,29,20,0,0,Math.PI*2);ctx.fill();
  ctx.fillStyle="#252833";ctx.beginPath();ctx.ellipse(0,-2,23,15,0,0,Math.PI*2);ctx.fill();
  for(let i=-14;i<=14;i+=7){ctx.strokeStyle="#9498a3";ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(i,-14);ctx.lineTo(i,10);ctx.stroke();}
  ctx.restore();

  // foreground hand on strings
  ctx.fillStyle="#efb28a";
  ctx.beginPath();ctx.ellipse(620,680,24,33,-.5,0,Math.PI*2);ctx.fill();

  // bright edge lighting
  ctx.save();
  ctx.globalCompositeOperation="screen";
  ctx.strokeStyle="rgba(103,180,255,.55)";ctx.lineWidth=5;
  ctx.beginPath();ctx.moveTo(410,426);ctx.quadraticCurveTo(355,542,397,670);ctx.stroke();
  ctx.strokeStyle="rgba(255,116,172,.48)";
  ctx.beginPath();ctx.moveTo(606,491);ctx.quadraticCurveTo(663,551,643,626);ctx.stroke();
  ctx.restore();

  // grain
  const img = ctx.getImageData(0,0,W,H);
  const d = img.data;
  for(let i=0;i<d.length;i+=4){
    const n = (Math.random()-.5)*12;
    d[i]+=n; d[i+1]+=n; d[i+2]+=n;
  }
  ctx.putImageData(img,0,0);

  // vignette
  ctx.fillStyle=radial(512,500,720,[[.56,"rgba(0,0,0,0)"],[1,"rgba(0,0,0,.68)"]]);
  ctx.fillRect(0,0,W,H);
}