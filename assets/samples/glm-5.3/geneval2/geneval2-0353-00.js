async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 512;
  canvas.height = 512;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');

  // Background: soft gradient sky / grass
  const sky = ctx.createLinearGradient(0, 0, 0, 512);
  sky.addColorStop(0, '#bfe3f5');
  sky.addColorStop(0.72, '#e8f4e0');
  sky.addColorStop(0.72, '#7fbf5e');
  sky.addColorStop(1, '#5da344');
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, 512, 512);

  // ground texture
  ctx.globalAlpha = 0.15;
  for (let i = 0; i < 400; i++) {
    const x = Math.random() * 512, y = 380 + Math.random() * 132;
    ctx.fillStyle = Math.random() > 0.5 ? '#3f8a2e' : '#8fd07a';
    ctx.fillRect(x, y, 2, 2);
  }
  ctx.globalAlpha = 1;

  function drawBear(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    const brown = '#8a5a33', dark = '#5e3c1e';
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.beginPath(); ctx.ellipse(0, 78, 42, 8, 0, 0, Math.PI * 2); ctx.fill();
    // body
    ctx.fillStyle = brown;
    ctx.beginPath(); ctx.ellipse(0, 45, 32, 36, 0, 0, Math.PI * 2); ctx.fill();
    // legs
    ctx.beginPath(); ctx.ellipse(-18, 76, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(18, 76, 10, 12, 0, 0, Math.PI * 2); ctx.fill();
    // arms
    ctx.beginPath(); ctx.ellipse(-32, 40, 9, 20, 0.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(32, 40, 9, 20, -0.4, 0, Math.PI * 2); ctx.fill();
    // head
    ctx.beginPath(); ctx.arc(0, -8, 26, 0, Math.PI * 2); ctx.fill();
    // ears
    ctx.beginPath(); ctx.arc(-19, -28, 10, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(19, -28, 10, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#c99a6a';
    ctx.beginPath(); ctx.arc(-19, -28, 5, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(19, -28, 5, 0, Math.PI * 2); ctx.fill();
    // muzzle
    ctx.beginPath(); ctx.ellipse(0, 2, 12, 9, 0, 0, Math.PI * 2); ctx.fill();
    // eyes
    ctx.fillStyle = '#241609';
    ctx.beginPath(); ctx.arc(-9, -12, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(9, -12, 3.4, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(-10, -13, 1.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(8, -13, 1.2, 0, Math.PI * 2); ctx.fill();
    // nose & mouth
    ctx.fillStyle = dark;
    ctx.beginPath(); ctx.ellipse(0, -2, 4, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = dark; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(0, 3, 5, 0.2, Math.PI - 0.2); ctx.stroke();
    ctx.restore();
  }

  function drawCar(x, y, s) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);
    // shadow
    ctx.fillStyle = 'rgba(0,0,0,0.25)';
    ctx.beginPath(); ctx.ellipse(0, 42, 58, 8, 0, 0, Math.PI * 2); ctx.fill();
    const pink = '#f06ba8', light = '#ffa8cc', dark = '#b04477';
    // wheels
    function wheel(wx) {
      ctx.fillStyle = '#222';
      ctx.beginPath(); ctx.arc(wx, 34, 13, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#999';
      ctx.beginPath(); ctx.arc(wx, 34, 6, 0, Math.PI * 2); ctx.fill();
    }
    wheel(-32); wheel(32);
    // body lower
    ctx.fillStyle = pink;
    ctx.beginPath();
    ctx.moveTo(-56, 26);
    ctx.quadraticCurveTo(-58, 2, -50, 0);
    ctx.lineTo(-42, -8);
    ctx.quadraticCurveTo(-20, -24, 6, -24);
    ctx.quadraticCurveTo(34, -24, 46, -8);
    ctx.lineTo(52, 0);
    ctx.quadraticCurveTo(58, 4, 56, 26);
    ctx.quadraticCurveTo(40, 32, 32, 26);
    ctx.lineTo(-32, 26);
    ctx.quadraticCurveTo(-44, 32, -56, 26);
    ctx.closePath(); ctx.fill();
    // cabin/windows
    ctx.fillStyle = light;
    ctx.beginPath();
    ctx.moveTo(-38, -6);
    ctx.quadraticCurveTo(-18, -20, 4, -20);
    ctx.quadraticCurveTo(26, -20, 40, -6);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#cdeef7';
    ctx.beginPath();
    ctx.moveTo(-32, -8);
    ctx.quadraticCurveTo(-16, -18, -2, -18);
    ctx.lineTo(-2, -8); ctx.closePath(); ctx.fill();
    ctx.beginPath();
    ctx.moveTo(4, -18);
    ctx.quadraticCurveTo(22, -18, 34, -8);
    ctx.lineTo(4, -8); ctx.closePath(); ctx.fill();
    // highlights
    ctx.fillStyle = 'rgba(255,255,255,0.45)';
    ctx.fillRect(-50, 8, 96, 4);
    // lights
    ctx.fillStyle = '#ffe08a';
    ctx.beginPath(); ctx.ellipse(53, 10, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e33';
    ctx.beginPath(); ctx.ellipse(-53, 10, 4, 6, 0, 0, Math.PI * 2); ctx.fill();
    // door line
    ctx.strokeStyle = dark; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.moveTo(2, -8); ctx.lineTo(2, 26); ctx.stroke();
    ctx.restore();
  }

  // seven bears to the left, arranged in two rows
  const bearSpots = [
    [55, 300, 0.85], [130, 300, 0.85], [205, 300, 0.85], [95, 405, 0.8],
    [170, 405, 0.8], [45, 405, 0.8], [225, 200, 0.75]
  ];
  for (const [x, y, s] of bearSpots) drawBear(x, y, s);

  // four pink cars to the right
  const carSpots = [
    [330, 300, 0.75], [330, 420, 0.75], [440, 300, 0.75], [440, 420, 0.75]
  ];
  for (const [x, y, s] of carSpots) drawCar(x, y, s);
}