async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512; canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // ---------- SKY ----------
  let g = ctx.createLinearGradient(0, 0, 0, 440);
  g.addColorStop(0, '#26355f');
  g.addColorStop(0.45, '#5f83ad');
  g.addColorStop(0.75, '#a9c3d4');
  g.addColorStop(1, '#f0cf9a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 440);

  ctx.fillStyle = 'rgba(255,255,255,0.35)';
  const cloud = (cx, cy, s) => {
    ctx.beginPath();
    ctx.ellipse(cx, cy, 46*s, 12*s, 0, 0, 7);
    ctx.ellipse(cx-28*s, cy+4*s, 26*s, 9*s, 0, 0, 7);
    ctx.ellipse(cx+30*s, cy+5*s, 28*s, 9*s, 0, 0, 7);
    ctx.fill();
  };
  cloud(105, 95, 1); cloud(395, 70, 0.8); cloud(430, 150, 0.65); cloud(70, 180, 0.55);

  ctx.strokeStyle = 'rgba(30,40,60,0.6)';
  ctx.lineWidth = 1.6;
  const bird = (bx, by, s) => {
    ctx.beginPath();
    ctx.moveTo(bx-6*s, by); ctx.quadraticCurveTo(bx-2*s, by-4*s, bx, by);
    ctx.quadraticCurveTo(bx+2*s, by-4*s, bx+6*s, by);
    ctx.stroke();
  };
  bird(140, 120, 1); bird(168, 104, 0.8); bird(410, 105, 0.9);

  ctx.fillStyle = 'rgba(40,55,85,0.35)';
  [[0,398,26,42],[30,408,18,32],[52,392,22,48],[78,404,16,36],[120,406,20,34],
   [392,402,20,38],[416,394,24,46],[444,406,18,34],[466,398,22,42],[492,408,20,32]]
    .forEach(r => ctx.fillRect(r[0], r[1], r[2], r[3]));

  // ---------- WATER ----------
  g = ctx.createLinearGradient(0, 420, 0, 512);
  g.addColorStop(0, '#d9b57e');
  g.addColorStop(0.18, '#8aa3b8');
  g.addColorStop(0.5, '#4a6f96');
  g.addColorStop(1, '#22405f');
  ctx.fillStyle = g;
  ctx.fillRect(0, 420, 512, 92);

  ctx.strokeStyle = 'rgba(255,255,255,0.18)';
  for (let i = 0; i < 14; i++) {
    const wy = 428 + i*6;
    ctx.lineWidth = 1 + (i%3)*0.5;
    ctx.beginPath();
    for (let wx = 0; wx <= 512; wx += 32) {
      const yy = wy + Math.sin(wx*0.05 + i)*2;
      wx === 0 ? ctx.moveTo(wx, yy) : ctx.lineTo(wx, yy);
    }
    ctx.stroke();
  }
  g = ctx.createLinearGradient(0, 420, 0, 512);
  g.addColorStop(0, 'rgba(255,170,70,0.45)');
  g.addColorStop(1, 'rgba(255,170,70,0)');
  ctx.fillStyle = g;
  for (let i = 0; i < 8; i++) {
    const wy = 426 + i*10, ww = Math.max(4, 26 - i*2.4);
    ctx.fillRect(356 - ww/2 + Math.sin(i*1.7)*3, wy, ww, 4);
  }

  // ---------- PEDESTAL ----------
  ctx.fillStyle = 'rgba(10,20,35,0.35)';
  ctx.beginPath(); ctx.ellipse(256, 484, 130, 12, 0, 0, 7); ctx.fill();

  g = ctx.createLinearGradient(170, 0, 342, 0);
  g.addColorStop(0, '#6b655b'); g.addColorStop(0.5, '#948c7e'); g.addColorStop(1, '#5d574e');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(178, 392); ctx.lineTo(334, 392); ctx.lineTo(346, 470); ctx.lineTo(166, 470);
  ctx.closePath(); ctx.fill();

  g = ctx.createLinearGradient(0, 376, 0, 396);
  g.addColorStop(0, '#a89f8f'); g.addColorStop(1, '#7e7668');
  ctx.fillStyle = g;
  ctx.fillRect(172, 378, 168, 16);

  ctx.strokeStyle = 'rgba(40,36,30,0.4)'; ctx.lineWidth = 1.5;
  [412, 434, 455].forEach(y => { ctx.beginPath(); ctx.moveTo(172, y); ctx.lineTo(340, y); ctx.stroke(); });
  ctx.beginPath(); ctx.moveTo(230, 392); ctx.lineTo(226, 470); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(290, 392); ctx.lineTo(294, 470); ctx.stroke();

  ctx.fillStyle = 'rgba(220,210,190,0.5)';
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const r = i % 2 === 0 ? 14 : 6;
    const a = -Math.PI/2 + i*Math.PI/5;
    const px = 256 + Math.cos(a)*r, py = 424 + Math.sin(a)*r;
    i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py);
  }
  ctx.closePath(); ctx.fill();

  g = ctx.createLinearGradient(0, 470, 0, 486);
  g.addColorStop(0, '#8a8172'); g.addColorStop(1, '#5c554a');
  ctx.fillStyle = g;
  ctx.fillRect(150, 470, 212, 10);
  ctx.fillStyle = '#4e473d';
  ctx.fillRect(136, 480, 240, 8);

  // ---------- STATUE ----------
  ctx.fillStyle = 'rgba(20,35,30,0.35)';
  ctx.beginPath(); ctx.ellipse(256, 380, 62, 7, 0, 0, 7); ctx.fill();

  // robe
  g = ctx.createLinearGradient(330, 120, 190, 385);
  g.addColorStop(0, '#8cc4b0'); g.addColorStop(0.45, '#4e8a76'); g.addColorStop(1, '#2a5346');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(227, 190);
  ctx.bezierCurveTo(212, 214, 203, 252, 199, 292);
  ctx.bezierCurveTo(195, 326, 187, 356, 180, 380);
  ctx.lineTo(332, 380);
  ctx.bezierCurveTo(325, 356, 317, 326, 313, 292);
  ctx.bezierCurveTo(309, 252, 300, 214, 285, 190);
  ctx.bezierCurveTo(270, 181, 242, 181, 227, 190);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = 'rgba(15,35,30,0.3)';
  ctx.beginPath();
  ctx.moveTo(180, 380); ctx.lineTo(332, 380); ctx.lineTo(328, 366); ctx.lineTo(184, 366);
  ctx.closePath(); ctx.fill();

  // folds
  ctx.lineCap = 'round';
  ctx.strokeStyle = 'rgba(18,42,35,0.4)'; ctx.lineWidth = 2.2;
  [[244,272,238,306,230,344,222,378],[256,274,256,312,254,348,253,379],
   [268,272,274,308,282,346,290,378],[232,276,224,312,212,350,202,375],
   [282,276,292,312,302,350,311,375]].forEach(f => {
    ctx.beginPath(); ctx.moveTo(f[0], f[1]);
    ctx.bezierCurveTo(f[2], f[3], f[4], f[5], f[6], f[7]); ctx.stroke();
  });
  ctx.strokeStyle = 'rgba(255,214,150,0.35)'; ctx.lineWidth = 2;
  [[298,260,308,300,316,340,322,372],[308,280,316,316,324,350,330,374]].forEach(f => {
    ctx.beginPath(); ctx.moveTo(f[0], f[1]);
    ctx.bezierCurveTo(f[2], f[3], f[4], f[5], f[6], f[7]); ctx.stroke();
  });

  // diagonal sash
  g = ctx.createLinearGradient(226, 190, 290, 270);
  g.addColorStop(0, '#93c9b5'); g.addColorStop(1, '#3f7564');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(231, 193);
  ctx.bezierCurveTo(250, 214, 268, 240, 286, 264);
  ctx.lineTo(277, 273);
  ctx.bezierCurveTo(261, 251, 245, 228, 224, 205);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(18,42,35,0.35)'; ctx.lineWidth = 1.2; ctx.stroke();

  // raised right arm
  ctx.strokeStyle = '#4e8a76'; ctx.lineWidth = 17; ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(281, 197);
  ctx.quadraticCurveTo(310, 172, 323, 140);
  ctx.quadraticCurveTo(333, 114, 341, 99);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,150,0.45)'; ctx.lineWidth = 4;
  ctx.beginPath(); ctx.moveTo(286, 190);
  ctx.quadraticCurveTo(312, 168, 324, 138); ctx.stroke();
  ctx.strokeStyle = 'rgba(30,60,50,0.5)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.moveTo(276, 205);
  ctx.quadraticCurveTo(296, 196, 312, 178); ctx.stroke();
  ctx.fillStyle = '#5d9a85';
  ctx.beginPath(); ctx.arc(343, 95, 8, 0, 7); ctx.fill();

  // left arm
  ctx.strokeStyle = '#45806c'; ctx.lineWidth = 15;
  ctx.beginPath();
  ctx.moveTo(231, 197);
  ctx.quadraticCurveTo(213, 220, 215, 242);
  ctx.quadraticCurveTo(220, 256, 233, 257);
  ctx.stroke();
  ctx.strokeStyle = 'rgba(255,214,150,0.3)'; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(236, 192);
  ctx.quadraticCurveTo(220, 214, 219, 238); ctx.stroke();

  // tablet of law
  ctx.save();
  ctx.translate(243, 240); ctx.rotate(-0.14);
  g = ctx.createLinearGradient(-18, -32, 20, 30);
  g.addColorStop(0, '#7fb9a6'); g.addColorStop(1, '#3a6c5c');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(-17, -28); ctx.lineTo(17, -28); ctx.lineTo(19, 22);
  ctx.quadraticCurveTo(19, 30, 11, 30); ctx.lineTo(-11, 30);
  ctx.quadraticCurveTo(-19, 30, -19, 22);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(240,220,180,0.55)'; ctx.lineWidth = 1.6; ctx.stroke();
  ctx.strokeStyle = 'rgba(20,45,38,0.6)'; ctx.lineWidth = 1.6;
  [-18, -10, -2, 6, 14].forEach((yy, i) => {
    ctx.beginPath(); ctx.moveTo(-11, yy); ctx.lineTo(i === 4 ? 2 : 11, yy); ctx.stroke();
  });
  ctx.restore();
  ctx.fillStyle = '#5d9a85';
  ctx.beginPath(); ctx.arc(233, 256, 7, 0, 7); ctx.fill();

  // head
  ctx.fillStyle = '#4e8a76';
  ctx.fillRect(249, 172, 14, 16);
  ctx.fillStyle = '#2c5347';
  ctx.beginPath(); ctx.ellipse(256, 150, 20, 23, 0, 0, 7); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(238, 148); ctx.bezierCurveTo(234, 162, 236, 174, 241, 180);
  ctx.lineTo(246, 176); ctx.bezierCurveTo(241, 168, 241, 158, 244, 150);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(274, 148); ctx.bezierCurveTo(278, 162, 276, 174, 271, 180);
  ctx.lineTo(266, 176); ctx.bezierCurveTo(271, 168, 271, 158, 268, 150);
  ctx.closePath(); ctx.fill();

  g = ctx.createRadialGradient(263, 142, 4, 256, 152, 30);
  g.addColorStop(0, '#8ec9b4'); g.addColorStop(0.6, '#5d9a85'); g.addColorStop(1, '#3a6c5c');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.ellipse(256, 151, 17, 20, 0, 0, 7); ctx.fill();

  ctx.strokeStyle = 'rgba(25,50,42,0.75)'; ctx.lineWidth = 1.4;
  ctx.beginPath(); ctx.moveTo(246, 146); ctx.quadraticCurveTo(250, 144, 254, 146); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(258, 146); ctx.quadraticCurveTo(262, 144, 266, 146); ctx.stroke();
  ctx.fillStyle = 'rgba(25,50,42,0.85)';
  ctx.beginPath(); ctx.ellipse(250, 151, 2.4, 1.5, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(262, 151, 2.4, 1.5, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(25,50,42,0.6)';
  ctx.beginPath(); ctx.moveTo(256, 153); ctx.lineTo(254, 162);
  ctx.quadraticCurveTo(256, 165, 259, 163); ctx.stroke();
  ctx.strokeStyle = '#7c4636'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(251, 169); ctx.quadraticCurveTo(256, 172, 261, 169); ctx.stroke();
  ctx.fillStyle = 'rgba(25,50,42,0.15)';
  ctx.beginPath(); ctx.ellipse(256, 168, 8, 4, 0, 0, 7); ctx.fill();

  // crown spikes
  const cxh = 256, cyh = 149;
  g = ctx.createLinearGradient(230, 100, 285, 150);
  g.addColorStop(0, '#e8b06a'); g.addColorStop(1, '#a8642c');
  ctx.fillStyle = g;
  for (let i = 0; i < 7; i++) {
    const a = (-170 + i * (160/6)) * Math.PI/180;
    const bx = cxh + Math.cos(a)*18, by = cyh + Math.sin(a)*20;
    const tx = cxh + Math.cos(a)*46, ty = cyh + Math.sin(a)*48;
    const px = Math.cos(a + Math.PI/2)*4.6, py = Math.sin(a + Math.PI/2)*4.6;
    ctx.beginPath();
    ctx.moveTo(bx + px, by + py); ctx.lineTo(tx, ty); ctx.lineTo(bx - px, by - py);
    ctx.closePath(); ctx.fill();
  }
  ctx.strokeStyle = '#d99a58'; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.ellipse(cxh, cyh, 18.5, 20.5, 0, Math.PI*1.08, Math.PI*1.92); ctx.stroke();
  ctx.strokeStyle = 'rgba(255,230,180,0.6)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.ellipse(cxh, cyh, 18.5, 20.5, 0, Math.PI*1.15, Math.PI*1.5); ctx.stroke();
  ctx.fillStyle = 'rgba(255,240,200,0.85)';
  for (let i = 0; i < 5; i++) {
    const a = (200 + i*20) * Math.PI/180;
    ctx.beginPath();
    ctx.arc(cxh + Math.cos(a)*18.5, cyh + Math.sin(a)*20.5, 1.6, 0, 7);
    ctx.fill();
  }

  // warm torchlight cast on statue
  g = ctx.createRadialGradient(355, 40, 10, 355, 40, 190);
  g.addColorStop(0, 'rgba(255,190,100,0.28)');
  g.addColorStop(1, 'rgba(255,190,100,0)');
  ctx.fillStyle = g;
  ctx.fillRect(140, 0, 372, 400);
  ctx.strokeStyle = 'rgba(255,220,150,0.55)'; ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(285, 190);
  ctx.bezierCurveTo(300, 214, 309, 252, 313, 292);
  ctx.bezierCurveTo(317, 326, 325, 356, 331, 379);
  ctx.stroke();

  // ---------- TORCH & FLAME ----------
  g = ctx.createLinearGradient(340, 95, 356, 60);
  g.addColorStop(0, '#a05c2c'); g.addColorStop(1, '#d99a58');
  ctx.strokeStyle = g; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(343, 94); ctx.lineTo(353, 66); ctx.stroke();
  ctx.strokeStyle = 'rgba(90,45,20,0.7)'; ctx.lineWidth = 2;
  ctx.beginPath(); ctx.moveTo(346, 84); ctx.lineTo(350, 82); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(348, 76); ctx.lineTo(352, 74); ctx.stroke();

  g = ctx.createLinearGradient(340, 48, 368, 68);
  g.addColorStop(0, '#e8a862'); g.addColorStop(0.6, '#b06a30'); g.addColorStop(1, '#7c4520');
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(340, 68); ctx.lineTo(366, 68); ctx.lineTo(360, 50); ctx.lineTo(346, 50);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = 'rgba(60,30,10,0.5)'; ctx.lineWidth = 1.2; ctx.stroke();

  g = ctx.createRadialGradient(355, 32, 4, 355, 32, 62);
  g.addColorStop(0, 'rgba(255,220,140,0.85)');
  g.addColorStop(0.35, 'rgba(255,170,70,0.45)');
  g.addColorStop(1, 'rgba(255,150,50,0)');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.arc(355, 32, 62, 0, 7); ctx.fill();

  ctx.fillStyle = '#ff7a1a';
  ctx.beginPath();
  ctx.moveTo(353, 52);
  ctx.bezierCurveTo(343, 44, 341, 32, 348, 20);
  ctx.bezierCurveTo(350, 15, 354, 9, 357, 4);
  ctx.bezierCurveTo(362, 12, 366, 24, 363, 36);
  ctx.bezierCurveTo(361, 46, 358, 51, 353, 52);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#ffb52e';
  ctx.beginPath();
  ctx.moveTo(353, 50);
  ctx.bezierCurveTo(346, 43, 346, 33, 351, 24);
  ctx.bezierCurveTo(353, 20, 356, 15, 357, 12);
  ctx.bezierCurveTo(360, 18, 362, 27, 360, 36);
  ctx.bezierCurveTo(358, 45, 356, 49, 353, 50);
  ctx.closePath(); ctx.fill();

  ctx.fillStyle = '#fff3b8';
  ctx.beginPath();
  ctx.moveTo(353, 49);
  ctx.bezierCurveTo(349, 43, 350, 35, 354, 28);
  ctx.bezierCurveTo(356, 24, 357, 21, 357, 19);
  ctx.bezierCurveTo(359, 24, 360, 31, 358, 38);
  ctx.bezierCurveTo(357, 44, 355, 48, 353, 49);
  ctx.closePath(); ctx.fill();

  // ---------- DETAILS ----------
  ctx.fillStyle = '#274a3e';
  ctx.beginPath(); ctx.ellipse(240, 377, 9, 4, 0, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.ellipse(272, 377, 9, 4, 0, 0, 7); ctx.fill();

  ctx.strokeStyle = '#3d434b'; ctx.lineWidth = 2.4;
  for (let i = 0; i < 4; i++) {
    ctx.save();
    ctx.translate(296 + i*8, 373 + (i%2 ? -1.5 : 1.5));
    ctx.rotate(i%2 ? Math.PI/2 : 0.15);
    ctx.beginPath(); ctx.ellipse(0, 0, 4.6, 2.8, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }
  ctx.beginPath(); ctx.arc(330, 371, 3.4, 0.4, Math.PI*1.6); ctx.stroke();
  for (let i = 0; i < 3; i++) {
    ctx.save();
    ctx.translate(206 - i*7, 374 + (i%2 ? 1.5 : -1.5));
    ctx.rotate(i%2 ? Math.PI/2 : -0.15);
    ctx.beginPath(); ctx.ellipse(0, 0, 4.4, 2.7, 0, 0, 7); ctx.stroke();
    ctx.restore();
  }

  // vignette
  g = ctx.createRadialGradient(256, 240, 180, 256, 256, 380);
  g.addColorStop(0, 'rgba(0,0,0,0)');
  g.addColorStop(1, 'rgba(8,12,24,0.35)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 512);
}