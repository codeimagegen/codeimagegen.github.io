async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#557249;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "width:512px;height:512px;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);
  const W = 512, H = 512;

  function rnd(a, b) { return a + Math.random() * (b - a); }
  function path(points, close = true) {
    ctx.beginPath();
    points.forEach((p, i) => i ? ctx.lineTo(p[0], p[1]) : ctx.moveTo(p[0], p[1]));
    if (close) ctx.closePath();
  }
  function ellipse(x, y, rx, ry, rot, fill) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.beginPath();
    ctx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.restore();
  }

  // Soft forest background
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#294b36");
  bg.addColorStop(.35, "#6d8f50");
  bg.addColorStop(.7, "#426e42");
  bg.addColorStop(1, "#1d4435");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Blurred foliage bokeh
  ctx.save();
  ctx.filter = "blur(10px)";
  for (let i = 0; i < 95; i++) {
    const x = rnd(-30, 542), y = rnd(-20, 530);
    const r = rnd(12, 48);
    const colors = ["#315f3d","#709650","#a4b967","#416f47","#8eae5d","#244b3a","#d0c768"];
    ellipse(x, y, r * rnd(.6,1.4), r, rnd(0, Math.PI), colors[i % colors.length]);
  }
  ctx.filter = "blur(5px)";
  for (let i = 0; i < 22; i++) {
    ellipse(rnd(0,512), rnd(260,520), rnd(18,45), rnd(8,22), rnd(0,3), "#d4c94d");
  }
  ctx.restore();

  // Distant stems
  ctx.save();
  ctx.globalAlpha = .42;
  ctx.strokeStyle = "#315b35";
  ctx.lineWidth = 3;
  for (let i = 0; i < 12; i++) {
    ctx.beginPath();
    ctx.moveTo(rnd(0,512), 512);
    ctx.quadraticCurveTo(rnd(0,512), 350, rnd(0,512), rnd(220,430));
    ctx.stroke();
  }
  ctx.restore();

  // Main flower stem and leaves
  ctx.save();
  ctx.strokeStyle = "#35613a";
  ctx.lineWidth = 7;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(292, 492);
  ctx.bezierCurveTo(286, 438, 315, 390, 302, 332);
  ctx.stroke();

  const leafGrad = ctx.createLinearGradient(230, 420, 340, 380);
  leafGrad.addColorStop(0, "#245537");
  leafGrad.addColorStop(1, "#76984a");
  ctx.fillStyle = leafGrad;
  ctx.beginPath();
  ctx.moveTo(291, 421);
  ctx.bezierCurveTo(250, 425, 220, 405, 211, 378);
  ctx.bezierCurveTo(250, 380, 280, 393, 294, 416);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(297, 452);
  ctx.bezierCurveTo(337, 438, 367, 447, 385, 470);
  ctx.bezierCurveTo(347, 478, 315, 470, 297, 452);
  ctx.fill();
  ctx.restore();

  // Yellow flower, blurred petals behind
  ctx.save();
  ctx.translate(302, 337);
  ctx.filter = "blur(1px)";
  for (let i = 0; i < 28; i++) {
    const a = i / 28 * Math.PI * 2 + rnd(-.1,.1);
    const len = rnd(52, 82);
    ctx.save();
    ctx.rotate(a);
    const pg = ctx.createLinearGradient(0, 0, len, 0);
    pg.addColorStop(0, "#f5b914");
    pg.addColorStop(.65, "#ffdd35");
    pg.addColorStop(1, "#f4bd16");
    ctx.fillStyle = pg;
    ctx.beginPath();
    ctx.ellipse(len * .52, 0, len * .52, rnd(10,17), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  ctx.restore();

  // Flower center
  const cg = ctx.createRadialGradient(302,337,3,302,337,31);
  cg.addColorStop(0, "#6b4215");
  cg.addColorStop(.45, "#a86b12");
  cg.addColorStop(1, "#e9a914");
  ellipse(302, 337, 28, 25, 0, cg);
  for (let i = 0; i < 90; i++) {
    ellipse(302 + rnd(-22,22), 337 + rnd(-20,20), rnd(1,2.5), rnd(1,2.5), 0,
      Math.random() > .5 ? "#603a13" : "#f3c83a");
  }

  // Butterfly shadow on flower
  ctx.save();
  ctx.filter = "blur(6px)";
  ellipse(276, 345, 72, 14, -.12, "rgba(20,30,15,.35)");
  ctx.restore();

  // Butterfly wings, upper left
  ctx.save();
  ctx.translate(267, 318);
  ctx.rotate(-.18);

  // left upper wing
  let wg = ctx.createLinearGradient(-105, -125, 15, 45);
  wg.addColorStop(0, "#080d0e");
  wg.addColorStop(.5, "#151d1e");
  wg.addColorStop(1, "#303a39");
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(-4, 5);
  ctx.bezierCurveTo(-45, -15, -88, -65, -119, -126);
  ctx.bezierCurveTo(-91, -132, -43, -119, -10, -83);
  ctx.bezierCurveTo(12, -60, 17, -22, -4, 5);
  ctx.fill();
  ctx.strokeStyle = "#05090a";
  ctx.lineWidth = 4;
  ctx.stroke();

  // left upper white patches
  ctx.fillStyle = "#e8ece4";
  ctx.beginPath();
  ctx.moveTo(-22,-27); ctx.bezierCurveTo(-48,-43,-70,-67,-86,-91);
  ctx.bezierCurveTo(-61,-87,-37,-75,-18,-54);
  ctx.bezierCurveTo(-12,-43,-13,-34,-22,-27); ctx.fill();
  ctx.fillStyle = "#9ebfc5";
  ctx.beginPath();
  ctx.moveTo(-38,-66); ctx.bezierCurveTo(-56,-79,-70,-94,-79,-106);
  ctx.lineTo(-48,-88); ctx.lineTo(-30,-65); ctx.closePath(); ctx.fill();

  // left lower wing
  wg = ctx.createLinearGradient(-105, 15, 5, 110);
  wg.addColorStop(0, "#111819");
  wg.addColorStop(1, "#3b4542");
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(-3, 4);
  ctx.bezierCurveTo(-35, 15, -80, 45, -105, 91);
  ctx.bezierCurveTo(-73, 91, -40, 73, -10, 42);
  ctx.bezierCurveTo(4, 28, 8, 13, -3, 4);
  ctx.fill();
  ctx.strokeStyle = "#060a0a"; ctx.lineWidth = 4; ctx.stroke();

  ctx.fillStyle = "#edf0e8";
  ctx.beginPath();
  ctx.moveTo(-27,25); ctx.bezierCurveTo(-53,38,-73,57,-84,76);
  ctx.bezierCurveTo(-59,70,-37,57,-17,37);
  ctx.bezierCurveTo(-17,30,-20,26,-27,25); ctx.fill();
  ctx.fillStyle = "#508da5";
  ctx.beginPath();
  ctx.moveTo(-70,65); ctx.bezierCurveTo(-83,73,-88,81,-92,84);
  ctx.bezierCurveTo(-76,85,-63,78,-52,68); ctx.closePath(); ctx.fill();

  // right upper wing
  wg = ctx.createLinearGradient(20,-130,115,40);
  wg.addColorStop(0, "#0a1011");
  wg.addColorStop(.6, "#1b2525");
  wg.addColorStop(1, "#46504b");
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(2, 5);
  ctx.bezierCurveTo(25,-33,63,-91,112,-127);
  ctx.bezierCurveTo(127,-94,111,-43,73,-10);
  ctx.bezierCurveTo(49,12,24,20,2,5);
  ctx.fill();
  ctx.strokeStyle = "#050909"; ctx.lineWidth = 4; ctx.stroke();

  ctx.fillStyle = "#e9ece5";
  ctx.beginPath();
  ctx.moveTo(24,-28); ctx.bezierCurveTo(46,-50,65,-76,78,-98);
  ctx.bezierCurveTo(92,-64,77,-27,49,-4);
  ctx.bezierCurveTo(35,3,26,-10,24,-28); ctx.fill();
  ctx.fillStyle = "#5b9bb3";
  ctx.beginPath();
  ctx.moveTo(57,-18); ctx.bezierCurveTo(75,-25,85,-39,91,-54);
  ctx.bezierCurveTo(91,-28,76,-8,55,-1); ctx.closePath(); ctx.fill();

  // right lower wing
  wg = ctx.createLinearGradient(20,10,110,100);
  wg.addColorStop(0, "#172020");
  wg.addColorStop(1, "#414c47");
  ctx.fillStyle = wg;
  ctx.beginPath();
  ctx.moveTo(4,5);
  ctx.bezierCurveTo(38,13,83,35,111,78);
  ctx.bezierCurveTo(86,99,47,91,19,61);
  ctx.bezierCurveTo(7,48,1,19,4,5);
  ctx.fill();
  ctx.strokeStyle = "#050909"; ctx.lineWidth = 4; ctx.stroke();

  ctx.fillStyle = "#e9ece4";
  ctx.beginPath();
  ctx.moveTo(27,25); ctx.bezierCurveTo(50,31,72,45,89,62);
  ctx.bezierCurveTo(65,76,43,68,22,50);
  ctx.bezierCurveTo(17,40,19,31,27,25); ctx.fill();
  ctx.fillStyle = "#4b8da6";
  ctx.beginPath();
  ctx.moveTo(56,58); ctx.bezierCurveTo(72,62,84,67,94,75);
  ctx.bezierCurveTo(79,87,60,83,47,73); ctx.closePath(); ctx.fill();

  // Wing veins
  ctx.strokeStyle = "rgba(180,195,184,.38)";
  ctx.lineWidth = 1;
  const veins = [
    [[0,4],[-76,-91]],[[0,4],[-92,-45]],[[0,4],[-93,73]],
    [[4,5],[78,-100]],[[4,5],[92,-42]],[[4,5],[88,70]]
  ];
  veins.forEach(v => { ctx.beginPath(); ctx.moveTo(...v[0]); ctx.quadraticCurveTo(v[1][0]*.55, v[1][1]*.7, ...v[1]); ctx.stroke(); });

  // Body
  ctx.rotate(.18);
  const body = ctx.createLinearGradient(-5, 0, 8, 0);
  body.addColorStop(0, "#080b0b");
  body.addColorStop(.5, "#66706a");
  body.addColorStop(1, "#090c0c");
  ellipse(0, 15, 7, 43, 0, body);
  ellipse(0, -26, 9, 12, 0, "#111717");

  // antennae
  ctx.strokeStyle = "#111716";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(-3,-34); ctx.quadraticCurveTo(-20,-58,-34,-57);
  ctx.moveTo(3,-34); ctx.quadraticCurveTo(18,-60,31,-57);
  ctx.stroke();
  ellipse(-35,-57,2.2,2.2,0,"#151a18");
  ellipse(32,-57,2.2,2.2,0,"#151a18");
  ctx.restore();

  // Fine foreground grass
  ctx.save();
  ctx.globalAlpha = .55;
  ctx.strokeStyle = "#47733d";
  ctx.lineWidth = 1.5;
  for (let i = 0; i < 25; i++) {
    const x = rnd(0,512);
    ctx.beginPath();
    ctx.moveTo(x,512);
    ctx.quadraticCurveTo(x+rnd(-18,18),470,x+rnd(-28,28),rnd(430,490));
    ctx.stroke();
  }
  ctx.restore();

  // Gentle vignette
  const vig = ctx.createRadialGradient(256,260,180,256,256,390);
  vig.addColorStop(.55, "rgba(0,0,0,0)");
  vig.addColorStop(1, "rgba(8,22,15,.42)");
  ctx.fillStyle = vig;
  ctx.fillRect(0,0,512,512);
}