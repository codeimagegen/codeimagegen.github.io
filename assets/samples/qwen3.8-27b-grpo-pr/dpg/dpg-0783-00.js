async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  const W = 512, H = 512;
  const rand = (() => {
    let s = 928371;
    return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
  })();

  function roundedRect(x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  // Warm aged plaster and mortar base
  const bg = ctx.createLinearGradient(0, 0, 512, 512);
  bg.addColorStop(0, "#9b5e42");
  bg.addColorStop(0.45, "#804731");
  bg.addColorStop(1, "#5e3428");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  // Brick courses
  const brickH = 27;
  for (let row = -1; row < 21; row++) {
    const y = row * brickH;
    const offset = row % 2 === 0 ? 0 : -42;
    for (let col = -1; col < 8; col++) {
      const x = col * 76 + offset;
      const bw = 69 + rand() * 5;
      const bh = 21 + rand() * 2;
      const tones = [
        [139, 75, 49], [157, 88, 55], [122, 62, 43],
        [174, 105, 66], [112, 55, 39], [145, 76, 50],
        [151, 94, 61], [128, 58, 40]
      ];
      const t = tones[Math.floor(rand() * tones.length)];
      const g = ctx.createLinearGradient(x, y, x + bw, y + bh);
      g.addColorStop(0, `rgb(${t[0]+18},${t[1]+13},${t[2]+10})`);
      g.addColorStop(0.5, `rgb(${t[0]},${t[1]},${t[2]})`);
      g.addColorStop(1, `rgb(${t[0]-20},${t[1]-14},${t[2]-10})`);
      ctx.fillStyle = g;
      ctx.fillRect(x + 3, y + 3, bw, bh);

      ctx.fillStyle = "rgba(255,210,155,0.10)";
      ctx.fillRect(x + 5, y + 4, bw - 4, 2);
      ctx.fillStyle = "rgba(45,20,15,0.22)";
      ctx.fillRect(x + 4, y + bh - 2, bw - 3, 2);

      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = `rgba(45,22,15,${0.04 + rand() * 0.08})`;
        ctx.fillRect(x + 8 + rand() * (bw - 16), y + 6 + rand() * (bh - 9), 1 + rand() * 3, 1);
      }
    }
    ctx.fillStyle = "rgba(48,27,22,0.45)";
    ctx.fillRect(0, y + brickH - 2, W, 3);
    ctx.fillStyle = "rgba(220,157,108,0.12)";
    ctx.fillRect(0, y + brickH - 4, W, 1);
  }

  // Weather stains
  for (let i = 0; i < 35; i++) {
    const x = rand() * 512, y = rand() * 512;
    ctx.fillStyle = `rgba(35,20,15,${0.025 + rand() * 0.045})`;
    ctx.beginPath();
    ctx.ellipse(x, y, 3 + rand() * 14, 8 + rand() * 28, rand() * Math.PI, 0, Math.PI * 2);
    ctx.fill();
  }

  // Clock cast shadow
  ctx.save();
  ctx.shadowColor = "rgba(20,10,8,0.75)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetX = 7;
  ctx.shadowOffsetY = 9;
  ctx.fillStyle = "#241b16";
  ctx.beginPath();
  ctx.arc(211, 232, 151, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Outer bronze rim
  const rim = ctx.createRadialGradient(185, 195, 30, 211, 232, 158);
  rim.addColorStop(0, "#d4a84e");
  rim.addColorStop(0.25, "#6e4320");
  rim.addColorStop(0.52, "#c28b35");
  rim.addColorStop(0.72, "#4a2b18");
  rim.addColorStop(0.88, "#b47a2d");
  rim.addColorStop(1, "#2e1c13");
  ctx.fillStyle = rim;
  ctx.beginPath();
  ctx.arc(211, 232, 153, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = "#e2b95e";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(211, 232, 148, 0, Math.PI * 2);
  ctx.stroke();

  // Green clock face
  const face = ctx.createRadialGradient(175, 185, 15, 211, 232, 137);
  face.addColorStop(0, "#78966b");
  face.addColorStop(0.45, "#4d7054");
  face.addColorStop(0.78, "#315440");
  face.addColorStop(1, "#1d382e");
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.arc(211, 232, 137, 0, Math.PI * 2);
  ctx.fill();

  // Face patina
  for (let i = 0; i < 90; i++) {
    const a = rand() * Math.PI * 2;
    const r = Math.sqrt(rand()) * 128;
    const x = 211 + Math.cos(a) * r, y = 232 + Math.sin(a) * r;
    ctx.fillStyle = `rgba(190,210,145,${0.015 + rand() * 0.035})`;
    ctx.beginPath();
    ctx.arc(x, y, 1 + rand() * 4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.strokeStyle = "rgba(218,181,91,0.7)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(211, 232, 126, 0, Math.PI * 2);
  ctx.stroke();

  // Minute ticks
  for (let i = 0; i < 60; i++) {
    const a = i * Math.PI / 30 - Math.PI / 2;
    const inner = i % 5 === 0 ? 111 : 116;
    const outer = 122;
    ctx.strokeStyle = i % 5 === 0 ? "#d9b45a" : "rgba(218,190,110,0.65)";
    ctx.lineWidth = i % 5 === 0 ? 2 : 1;
    ctx.beginPath();
    ctx.moveTo(211 + Math.cos(a) * inner, 232 + Math.sin(a) * inner);
    ctx.lineTo(211 + Math.cos(a) * outer, 232 + Math.sin(a) * outer);
    ctx.stroke();
  }

  // Roman numerals with gold highlights
  const numerals = ["XII", "I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI"];
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  ctx.font = "italic 22px Georgia, serif";
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6 - Math.PI / 2;
    const x = 211 + Math.cos(a) * 91;
    const y = 232 + Math.sin(a) * 91;
    ctx.save();
    ctx.translate(x + 1.5, y + 2);
    ctx.fillStyle = "rgba(20,35,24,0.8)";
    ctx.fillText(numerals[i], 0, 0);
    ctx.translate(-1.5, -2);
    const ng = ctx.createLinearGradient(x - 10, y - 10, x + 10, y + 10);
    ng.addColorStop(0, "#fff0a8");
    ng.addColorStop(0.35, "#c69a3e");
    ng.addColorStop(0.7, "#f3d674");
    ng.addColorStop(1, "#8a5e20");
    ctx.fillStyle = ng;
    ctx.fillText(numerals[i], 0, 0);
    ctx.restore();
  }

  // Clock hands, pointing around 10:08
  function hand(angle, length, width, color) {
    ctx.save();
    ctx.translate(211, 232);
    ctx.rotate(angle);
    ctx.strokeStyle = "rgba(18,20,15,0.7)";
    ctx.lineWidth = width + 3;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(length, 0);
    ctx.stroke();
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(-8, 0);
    ctx.lineTo(length, 0);
    ctx.stroke();
    ctx.restore();
  }
  hand(-Math.PI / 3 + Math.PI / 6, 68, 5, "#d9b45a");
  hand(Math.PI / 6 * 1.5 - Math.PI / 2, 88, 3, "#e5c76a");
  ctx.fillStyle = "#c69a3e";
  ctx.beginPath();
  ctx.arc(211, 232, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = "#f4d77b";
  ctx.beginPath();
  ctx.arc(209, 230, 3, 0, Math.PI * 2);
  ctx.fill();

  // Arched window shadow
  ctx.save();
  ctx.shadowColor = "rgba(15,10,8,0.8)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetX = 5;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#241914";
  ctx.beginPath();
  ctx.moveTo(354, 407);
  ctx.lineTo(354, 278);
  ctx.arc(405, 278, 51, Math.PI, 0);
  ctx.lineTo(456, 407);
  ctx.closePath();
  ctx.fill();
  ctx.restore();

  // Window stone surround
  const stone = ctx.createLinearGradient(348, 220, 462, 410);
  stone.addColorStop(0, "#c4a27a");
  stone.addColorStop(0.5, "#8e694e");
  stone.addColorStop(1, "#5d4031");
  ctx.fillStyle = stone;
  ctx.beginPath();
  ctx.moveTo(344, 414);
  ctx.lineTo(344, 276);
  ctx.arc(405, 276, 61, Math.PI, 0);
  ctx.lineTo(466, 414);
  ctx.closePath();
  ctx.fill();

  // Window interior
  const glass = ctx.createLinearGradient(365, 230, 445, 405);
  glass.addColorStop(0, "#1d3030");
  glass.addColorStop(0.45, "#34483e");
  glass.addColorStop(1, "#101c1d");
  ctx.fillStyle = glass;
  ctx.beginPath();
  ctx.moveTo(360, 402);
  ctx.lineTo(360, 279);
  ctx.arc(405, 279, 45, Math.PI, 0);
  ctx.lineTo(450, 402);
  ctx.closePath();
  ctx.fill();

  // Warm interior glow
  const glow = ctx.createRadialGradient(405, 330, 5, 405, 330, 65);
  glow.addColorStop(0, "rgba(235,174,83,0.45)");
  glow.addColorStop(1, "rgba(235,174,83,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(358, 250, 94, 155);

  // Lattice bars
  ctx.strokeStyle = "#b89a6c";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  for (let x = 370; x <= 440; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x, 247);
    ctx.lineTo(x, 403);
    ctx.stroke();
  }
  for (let y = 285; y <= 395; y += 24) {
    ctx.beginPath();
    ctx.moveTo(359, y);
    ctx.lineTo(451, y);
    ctx.stroke();
  }
  ctx.strokeStyle = "#5a402d";
  ctx.lineWidth = 1.5;
  for (let x = 370; x <= 440; x += 18) {
    ctx.beginPath();
    ctx.moveTo(x - 2, 247);
    ctx.lineTo(x - 2, 403);
    ctx.stroke();
  }

  // Window sill
  ctx.fillStyle = "#6b4936";
  ctx.fillRect(337, 405, 136, 12);
  ctx.fillStyle = "#c09a6d";
  ctx.fillRect(340, 403, 130, 5);
  ctx.fillStyle = "rgba(30,15,10,0.5)";
  ctx.fillRect(337, 417, 136, 5);

  // Subtle vignette
  const vignette = ctx.createRadialGradient(256, 250, 180, 256, 256, 390);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(18,8,5,0.42)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}