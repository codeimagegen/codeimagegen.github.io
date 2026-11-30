async function render(stage) {
  stage.style.position = 'relative';
  stage.innerHTML = '';
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  c.style.cssText = 'width:512px;height:512px;display:block;';
  stage.appendChild(c);
  const x = c.getContext('2d');
  const TAU = Math.PI * 2;

  function ell(cx, cy, rx, ry, fill, stroke, lw) {
    x.beginPath(); x.ellipse(cx, cy, rx, ry, 0, 0, TAU);
    if (fill) { x.fillStyle = fill; x.fill(); }
    if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 1; x.stroke(); }
  }

  // background
  let g = x.createLinearGradient(0, 0, 0, 512);
  g.addColorStop(0, '#04060c'); g.addColorStop(0.55, '#0b1220'); g.addColorStop(1, '#05070b');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  g = x.createRadialGradient(250, 220, 20, 250, 220, 330);
  g.addColorStop(0, 'rgba(80,130,190,0.20)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);

  // table
  g = x.createLinearGradient(0, 360, 0, 512);
  g.addColorStop(0, '#171a20'); g.addColorStop(0.35, '#241c16'); g.addColorStop(1, '#090807');
  x.fillStyle = g; x.fillRect(0, 360, 512, 152);
  x.fillStyle = 'rgba(255,190,110,0.05)';
  x.beginPath(); x.ellipse(256, 386, 230, 22, 0, 0, TAU); x.fill();

  // glass trumpet behind the candle
  x.save();
  x.lineJoin = 'round'; x.lineCap = 'round';
  // bell body
  g = x.createLinearGradient(300, 235, 465, 235);
  g.addColorStop(0, 'rgba(120,190,255,0.05)');
  g.addColorStop(0.55, 'rgba(190,235,255,0.16)');
  g.addColorStop(1, 'rgba(255,255,255,0.25)');
  x.beginPath();
  x.moveTo(315, 236);
  x.bezierCurveTo(355, 176, 405, 132, 452, 145);
  x.bezierCurveTo(474, 190, 474, 282, 452, 326);
  x.bezierCurveTo(405, 338, 355, 296, 315, 236);
  x.closePath();
  x.fillStyle = g; x.fill();
  x.strokeStyle = 'rgba(205,240,255,0.55)'; x.lineWidth = 2; x.stroke();
  // bell rim and dark mouth
  ell(452, 235, 36, 96, 'rgba(8,16,28,0.42)', 'rgba(235,250,255,0.75)', 3);
  ell(452, 235, 27, 84, 'rgba(2,6,12,0.55)', 'rgba(160,220,255,0.35)', 1.5);
  // main tube / lead pipe
  g = x.createLinearGradient(0, 224, 0, 248);
  g.addColorStop(0, 'rgba(255,255,255,0.32)');
  g.addColorStop(0.45, 'rgba(140,205,255,0.10)');
  g.addColorStop(1, 'rgba(40,80,130,0.20)');
  x.beginPath();
  x.moveTo(82, 232);
  x.bezierCurveTo(150, 224, 235, 224, 318, 236);
  x.lineTo(318, 246);
  x.bezierCurveTo(235, 236, 150, 238, 82, 242);
  x.closePath();
  x.fillStyle = g; x.fill();
  x.strokeStyle = 'rgba(215,245,255,0.5)'; x.lineWidth = 1.6; x.stroke();
  // mouthpiece
  ell(76, 237, 13, 6, 'rgba(220,245,255,0.18)', 'rgba(240,255,255,0.65)', 1.5);
  // valves
  for (let i = 0; i < 3; i++) {
    const vx = 176 + i * 38;
    g = x.createLinearGradient(vx - 9, 0, vx + 9, 0);
    g.addColorStop(0, 'rgba(255,255,255,0.30)');
    g.addColorStop(0.5, 'rgba(150,220,255,0.12)');
    g.addColorStop(1, 'rgba(20,50,90,0.28)');
    x.beginPath(); x.roundRect(vx - 9, 202, 18, 38, 6); x.fillStyle = g; x.fill();
    x.strokeStyle = 'rgba(220,245,255,0.45)'; x.lineWidth = 1.2; x.stroke();
    ell(vx, 201, 12, 5, 'rgba(235,255,255,0.25)', 'rgba(255,255,255,0.65)', 1.4);
    ell(vx, 240, 11, 4, 'rgba(10,20,35,0.35)', null, 0);
  }
  // lower tubing loops
  x.beginPath();
  x.moveTo(120, 240); x.bezierCurveTo(150, 285, 230, 292, 285, 250);
  x.bezierCurveTo(320, 230, 330, 250, 318, 246);
  x.strokeStyle = 'rgba(170,225,255,0.28)'; x.lineWidth = 7; x.stroke();
  x.strokeStyle = 'rgba(235,250,255,0.55)'; x.lineWidth = 1.5; x.stroke();
  // glass highlights
  x.shadowColor = 'rgba(220,245,255,0.8)'; x.shadowBlur = 8;
  x.beginPath(); x.moveTo(326, 232); x.bezierCurveTo(365, 180, 410, 145, 448, 154);
  x.strokeStyle = 'rgba(255,255,255,0.72)'; x.lineWidth = 3; x.stroke();
  x.beginPath(); x.moveTo(95, 233); x.bezierCurveTo(180, 226, 250, 227, 310, 238);
  x.strokeStyle = 'rgba(255,255,255,0.55)'; x.lineWidth = 2; x.stroke();
  x.shadowBlur = 0;
  x.restore();

  // warm light cast over the glass from the candle
  x.save();
  x.globalCompositeOperation = 'screen';
  g = x.createRadialGradient(256, 262, 10, 256, 262, 230);
  g.addColorStop(0, 'rgba(255,190,90,0.34)');
  g.addColorStop(0.45, 'rgba(255,140,50,0.12)');
  g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  x.restore();

  // candle shadow and reflection
  x.save();
  x.filter = 'blur(7px)';
  ell(256, 466, 82, 18, 'rgba(0,0,0,0.55)', null, 0);
  x.filter = 'none';
  g = x.createLinearGradient(256, 360, 256, 500);
  g.addColorStop(0, 'rgba(255,170,80,0.20)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g;
  x.fillRect(226, 360, 60, 140);
  x.restore();

  // candle body
  g = x.createLinearGradient(226, 0, 286, 0);
  g.addColorStop(0, '#fff6dc'); g.addColorStop(0.38, '#f4dcae');
  g.addColorStop(0.72, '#c79a6d'); g.addColorStop(1, '#6f4f39');
  x.beginPath();
  x.moveTo(227, 313);
  x.bezierCurveTo(227, 303, 285, 303, 285, 313);
  x.lineTo(285, 449);
  x.bezierCurveTo(285, 462, 227, 462, 227, 449);
  x.closePath();
  x.fillStyle = g; x.fill();
  x.strokeStyle = 'rgba(60,35,20,0.35)'; x.lineWidth = 1; x.stroke();
  // top and melted pool
  ell(256, 312, 29, 10, '#f8e8c6', 'rgba(255,255,255,0.5)', 1);
  ell(256, 311, 22, 6.5, '#fff8df', null, 0);
  // wax drips
  x.fillStyle = 'rgba(248,232,198,0.92)';
  x.beginPath(); x.moveTo(232, 314); x.bezierCurveTo(229, 330, 234, 344, 231, 356); x.bezierCurveTo(237, 350, 236, 326, 238, 314); x.closePath(); x.fill();
  x.beginPath(); x.moveTo(279, 315); x.bezierCurveTo(284, 332, 278, 352, 282, 372); x.bezierCurveTo(275, 360, 276, 333, 273, 315); x.closePath(); x.fill();
  // warm left highlight, cool right edge
  x.beginPath(); x.moveTo(232, 316); x.lineTo(232, 448); x.strokeStyle = 'rgba(255,244,210,0.75)'; x.lineWidth = 3; x.stroke();
  x.beginPath(); x.moveTo(281, 316); x.lineTo(281, 448); x.strokeStyle = 'rgba(30,45,70,0.35)'; x.lineWidth = 4; x.stroke();
  // wick
  x.beginPath(); x.moveTo(256, 308); x.quadraticCurveTo(259, 300, 257, 291);
  x.strokeStyle = '#1b1210'; x.lineWidth = 3.2; x.stroke();

  // big halo behind flame
  x.save();
  x.globalCompositeOperation = 'screen';
  g = x.createRadialGradient(256, 255, 4, 256, 255, 150);
  g.addColorStop(0, 'rgba(255,220,130,0.55)');
  g.addColorStop(0.25, 'rgba(255,160,60,0.25)');
  g.addColorStop(1, 'rgba(255,120,30,0)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  x.restore();

  // flame
  x.save();
  x.shadowColor = 'rgba(255,170,50,0.95)'; x.shadowBlur = 28;
  g = x.createLinearGradient(0, 294, 0, 218);
  g.addColorStop(0, 'rgba(70,110,255,0.95)');
  g.addColorStop(0.22, 'rgba(255,120,20,0.95)');
  g.addColorStop(0.62, 'rgba(255,210,80,0.95)');
  g.addColorStop(1, 'rgba(255,255,230,1)');
  x.beginPath();
  x.moveTo(256, 293);
  x.bezierCurveTo(243, 278, 245, 252, 256, 220);
  x.bezierCurveTo(267, 252, 269, 278, 256, 293);
  x.closePath();
  x.fillStyle = g; x.fill();
  x.shadowBlur = 12;
  g = x.createLinearGradient(0, 290, 0, 238);
  g.addColorStop(0, 'rgba(255,255,255,0.15)');
  g.addColorStop(1, 'rgba(255,255,255,0.95)');
  x.beginPath();
  x.moveTo(256, 289);
  x.bezierCurveTo(249, 276, 250, 260, 256, 241);
  x.bezierCurveTo(262, 260, 263, 276, 256, 289);
  x.closePath();
  x.fillStyle = g; x.fill();
  x.fillStyle = 'rgba(80,130,255,0.65)';
  x.beginPath(); x.ellipse(256, 291, 7, 5, 0, 0, TAU); x.fill();
  x.restore();

  // foreground glints and vignette
  x.save();
  x.globalCompositeOperation = 'screen';
  g = x.createRadialGradient(256, 255, 20, 256, 255, 190);
  g.addColorStop(0, 'rgba(255,230,160,0.20)'); g.addColorStop(1, 'rgba(0,0,0,0)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);
  x.restore();
  g = x.createRadialGradient(256, 250, 120, 256, 256, 360);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,0.62)');
  x.fillStyle = g; x.fillRect(0, 0, 512, 512);

  // subtle grain
  for (let i = 0; i < 2600; i++) {
    const px = Math.random() * 512, py = Math.random() * 512;
    x.fillStyle = Math.random() > 0.5 ? `rgba(255,255,255,${Math.random() * 0.025})` : `rgba(0,0,0,${Math.random() * 0.04})`;
    x.fillRect(px, py, 1, 1);
  }
}