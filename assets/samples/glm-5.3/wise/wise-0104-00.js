async function render(stage) {
  const c = document.createElement('canvas');
  c.width = 512; c.height = 512;
  stage.appendChild(c);
  const x = c.getContext('2d');

  // Sky gradient (dusk)
  const sky = x.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#0b1d3a');
  sky.addColorStop(0.5, '#2b3a5e');
  sky.addColorStop(0.8, '#7a5a6e');
  sky.addColorStop(1, '#c98a5a');
  x.fillStyle = sky;
  x.fillRect(0, 0, 512, 512);

  // Sun glow
  const sun = x.createRadialGradient(180, 400, 5, 180, 400, 220);
  sun.addColorStop(0, 'rgba(255,200,130,0.9)');
  sun.addColorStop(1, 'rgba(255,200,130,0)');
  x.fillStyle = sun;
  x.fillRect(0, 180, 512, 332);

  // Clouds
  x.globalAlpha = 0.25;
  x.fillStyle = '#e8c8a0';
  [[300, 110, 70, 14], [360, 130, 90, 12], [120, 90, 80, 13], [430, 80, 60, 10], [80, 150, 100, 12]].forEach(([cx, cy, w, h]) => {
    x.beginPath();
    x.ellipse(cx, cy, w, h, 0, 0, Math.PI * 2);
    x.fill();
  });
  x.globalAlpha = 1;

  // Distant water
  const water = x.createLinearGradient(0, 400, 0, 512);
  water.addColorStop(0, '#3a4a66');
  water.addColorStop(1, '#1a2540');
  x.fillStyle = water;
  x.fillRect(0, 400, 512, 112);
  // water shimmer
  x.globalAlpha = 0.3;
  x.strokeStyle = '#ffb877';
  x.lineWidth = 1.5;
  for (let i = 0; i < 25; i++) {
    const y = 405 + i * 4 + Math.random() * 2;
    const wx = 130 + Math.random() * 100;
    x.beginPath();
    x.moveTo(wx, y);
    x.lineTo(wx + 20 + Math.random() * 60, y);
    x.stroke();
  }
  x.globalAlpha = 1;

  // Pedestal + star-shaped fort base
  x.fillStyle = '#5a4a42';
  x.beginPath();
  x.moveTo(196, 512); x.lineTo(196, 470);
  x.lineTo(206, 458); x.lineTo(306, 458); x.lineTo(316, 470);
  x.lineTo(316, 512); x.closePath(); x.fill();

  x.fillStyle = '#6b5a4e';
  x.fillRect(186, 452, 140, 12); // base step
  x.fillStyle = '#756455';
  x.fillRect(200, 438, 112, 16); // pedestal lower
  x.fillStyle = '#806e5d';
  x.fillRect(210, 420, 92, 18);   // pedestal upper
  x.fillStyle = '#8a7866';
  x.fillRect(220, 406, 72, 16);   // top tier
  // pedestal shading
  x.fillStyle = 'rgba(0,0,0,0.2)';
  x.fillRect(200, 438, 14, 16);
  x.fillRect(210, 420, 12, 18);
  x.fillRect(220, 406, 10, 16);
  x.fillStyle = 'rgba(255,230,180,0.15)';
  x.fillRect(272, 420, 30, 18);
  x.fillRect(282, 406, 10, 16);

  const copper = (y) => {
    const g = x.createLinearGradient(190, y, 330, y);
    g.addColorStop(0, '#3e6b5e');
    g.addColorStop(0.35, '#6fa48e');
    g.addColorStop(0.55, '#8cc2a8');
    g.addColorStop(0.75, '#5d8f78');
    g.addColorStop(1, '#35594e');
    return g;
  };

  // Robe (body)
  x.fillStyle = copper(300);
  x.beginPath();
  x.moveTo(238, 406);
  x.lineTo(226, 340);
  x.quadraticCurveTo(220, 290, 238, 250);
  x.lineTo(262, 245);
  x.quadraticCurveTo(282, 300, 278, 340);
  x.lineTo(272, 406);
  x.closePath();
  x.fill();

  // Robe folds
  x.strokeStyle = 'rgba(20,50,40,0.5)';
  x.lineWidth = 2.5;
  [[246, 250, 250, 400], [258, 255, 260, 400], [270, 260, 268, 340]].forEach(([a, b, cc, d]) => {
    x.beginPath(); x.moveTo(a, b); x.lineTo(cc, d); x.stroke();
  });
  // highlight
  x.strokeStyle = 'rgba(220,255,230,0.35)';
  x.lineWidth = 3;
  x.beginPath(); x.moveTo(240, 260); x.lineTo(236, 400); x.stroke();

  // Right arm raised with torch
  x.strokeStyle = copper(200);
  x.lineWidth = 16;
  x.lineCap = 'round';
  x.beginPath();
  x.moveTo(255, 260);
  x.quadraticCurveTo(300, 240, 318, 180);
  x.stroke();
  // forearm
  x.beginPath();
  x.moveTo(318, 185);
  x.lineTo(326, 130);
  x.stroke();

  // Torch handle
  x.strokeStyle = '#9c7a4a';
  x.lineWidth = 7;
  x.beginPath(); x.moveTo(326, 128); x.lineTo(328, 100); x.stroke();
  // Torch flame
  const flame = x.createRadialGradient(328, 80, 2, 328, 85, 40);
  flame.addColorStop(0, '#fff8d0');
  flame.addColorStop(0.3, '#ffd060');
  flame.addColorStop(0.6, 'rgba(255,150,40,0.6)');
  flame.addColorStop(1, 'rgba(255,120,20,0)');
  x.fillStyle = flame;
  x.beginPath(); x.arc(328, 85, 40, 0, Math.PI * 2); x.fill();
  x.fillStyle = '#ffe690';
  x.beginPath();
  x.moveTo(322, 100);
  x.quadraticCurveTo(310, 80, 320, 62);
  x.quadraticCurveTo(326, 55, 330, 70);
  x.quadraticCurveTo(340, 82, 336, 96);
  x.quadraticCurveTo(330, 108, 322, 100);
  x.fill();
  x.fillStyle = '#fff2c0';
  x.beginPath();
  x.ellipse(328, 92, 5, 10, 0, 0, Math.PI * 2);
  x.fill();

  // Left arm holding tablet
  x.strokeStyle = copper(320);
  x.lineWidth = 15;
  x.beginPath();
  x.moveTo(240, 265);
  x.quadraticCurveTo(215, 290, 214, 320);
  x.stroke();
  // Tablet
  x.fillStyle = copper(330);
  x.beginPath();
  x.moveTo(206, 305); x.lineTo(228, 312); x.lineTo(232, 352); x.lineTo(210, 344);
  x.closePath(); x.fill();
  x.strokeStyle = 'rgba(25,60,50,0.6)';
  x.lineWidth = 1.5;
  x.stroke();
  x.strokeStyle = 'rgba(255,255,230,0.3)';
  x.beginPath(); x.moveTo(211, 312); x.lineTo(226, 317); x.stroke();

  // Neck & head
  x.fillStyle = copper(230);
  x.beginPath();
  x.ellipse(256, 236, 9, 10, 0, 0, Math.PI * 2);
  x.fill();
  // Face
  x.beginPath();
  x.moveTo(244, 205);
  x.quadraticCurveTo(243, 178, 256, 172);
  x.quadraticCurveTo(270, 178, 268, 205);
  x.quadraticCurveTo(266, 222, 256, 226);
  x.quadraticCurveTo(246, 222, 244, 205);
  x.closePath();
  x.fill();
  // Nose
  x.beginPath();
  x.moveTo(258, 190); x.lineTo(263, 202); x.lineTo(256, 204);
  x.closePath(); x.fill();
  // Crown
  x.fillStyle = copper(160);
  x.beginPath();
  x.moveTo(242, 182);
  x.lineTo(236, 150);
  x.lineTo(244, 168);
  x.lineTo(248, 142);
  x.lineTo(252, 166);
  x.lineTo(256, 138);
  x.lineTo(260, 166);
  x.lineTo(264, 142);
  x.lineTo(268, 168);
  x.lineTo(276, 150);
  x.lineTo(270, 182);
  x.closePath();
  x.fill();
  // crown band
  x.fillRect(240, 176, 32, 8);

  // Facial shading
  x.fillStyle = 'rgba(20,50,45,0.35)';
  x.beginPath(); x.ellipse(250, 200, 3, 2, 0, 0, Math.PI * 2); x.fill();
  x.beginPath(); x.ellipse(262, 200, 3, 2, 0, 0, Math.PI * 2); x.fill();
  x.strokeStyle = 'rgba(220,255,235,0.4)';
  x.lineWidth = 2;
  x.beginPath(); x.moveTo(250, 182); x.quadraticCurveTo(256, 178, 262, 182); x.stroke();

  // Rim light on statue (sunset from left)
  x.strokeStyle = 'rgba(255,190,120,0.35)';
  x.lineWidth = 3;
  x.beginPath(); x.moveTo(232, 300); x.quadraticCurveTo(224, 280, 236, 252); x.stroke();
  x.beginPath(); x.moveTo(244, 180); x.quadraticCurveTo(246, 174, 256, 171); x.stroke();

  // Birds
  x.strokeStyle = 'rgba(40,40,60,0.7)';
  x.lineWidth = 1.5;
  [[110, 90], [130, 105], [95, 115], [420, 60], [400, 75]].forEach(([bx, by]) => {
    x.beginPath();
    x.moveTo(bx - 7, by);
    x.quadraticCurveTo(bx - 3, by - 4, bx, by);
    x.quadraticCurveTo(bx + 3, by - 4, bx + 7, by);
    x.stroke();
  });
}