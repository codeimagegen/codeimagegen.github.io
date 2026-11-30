async function render(stage) {
  const canvas = document.createElement("canvas");
  const dpr = Math.max(1, window.devicePixelRatio || 1);
  canvas.width = 512 * dpr;
  canvas.height = 512 * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.innerHTML = "";
  stage.style.overflow = "hidden";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";

  const W = 512, H = 512;
  const bg = ctx.createLinearGradient(0, 0, 0, H);
  bg.addColorStop(0, "#f4ead7");
  bg.addColorStop(0.57, "#ead7b7");
  bg.addColorStop(1, "#c49a69");
  ctx.fillStyle = bg;
  ctx.fillRect(0, 0, W, H);

  const glow = ctx.createRadialGradient(260, 145, 15, 260, 160, 300);
  glow.addColorStop(0, "rgba(255,255,245,.78)");
  glow.addColorStop(.55, "rgba(255,240,205,.18)");
  glow.addColorStop(1, "rgba(255,244,220,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, W, 390);

  ctx.fillStyle = "#bc9060";
  ctx.fillRect(0, 372, W, 140);
  const floor = ctx.createLinearGradient(0, 372, 0, 512);
  floor.addColorStop(0, "rgba(255,245,220,.28)");
  floor.addColorStop(1, "rgba(94,48,25,.2)");
  ctx.fillStyle = floor;
  ctx.fillRect(0, 372, W, 140);

  for (let i = 0; i < 100; i++) {
    const x = Math.random() * W;
    const y = 375 + Math.random() * 137;
    ctx.strokeStyle = `rgba(86,47,24,${Math.random() * .065})`;
    ctx.lineWidth = Math.random() * .8 + .2;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 22 + Math.random() * 65, y + Math.random() * 4 - 2);
    ctx.stroke();
  }

  function chair(x, y, scale, colors) {
    const w = 105 * scale, h = 210 * scale;
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);

    ctx.shadowColor = "rgba(55,28,16,.3)";
    ctx.shadowBlur = 13;
    ctx.shadowOffsetY = 9;
    ctx.fillStyle = "#67402b";
    ctx.beginPath();
    ctx.moveTo(8, 75);
    ctx.lineTo(96, 75);
    ctx.lineTo(91, 176);
    ctx.lineTo(14, 176);
    ctx.closePath();
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.fillStyle = "#5a3426";
    ctx.beginPath();
    ctx.moveTo(14, 174);
    ctx.lineTo(27, 174);
    ctx.lineTo(19, 235);
    ctx.lineTo(10, 235);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(78, 174);
    ctx.lineTo(91, 174);
    ctx.lineTo(100, 235);
    ctx.lineTo(91, 235);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#633b29";
    ctx.fillRect(6, 55, 93, 23);
    ctx.fillStyle = "#8a5737";
    ctx.fillRect(10, 58, 85, 14);

    const fabric = ctx.createLinearGradient(10, 80, 94, 174);
    fabric.addColorStop(0, "#f1dfba");
    fabric.addColorStop(.48, colors.base);
    fabric.addColorStop(1, "#b6875b");
    ctx.fillStyle = fabric;
    ctx.beginPath();
    ctx.moveTo(13, 79);
    ctx.quadraticCurveTo(50, 74, 91, 79);
    ctx.lineTo(86, 170);
    ctx.quadraticCurveTo(50, 178, 17, 170);
    ctx.closePath();
    ctx.fill();

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(13, 79);
    ctx.quadraticCurveTo(50, 74, 91, 79);
    ctx.lineTo(86, 170);
    ctx.quadraticCurveTo(50, 178, 17, 170);
    ctx.closePath();
    ctx.clip();

    for (let i = -1; i < 5; i++) {
      const yy = 78 + i * 26;
      ctx.fillStyle = i % 2 === 0 ? colors.stripe : colors.light;
      ctx.beginPath();
      ctx.moveTo(4, yy);
      ctx.bezierCurveTo(28, yy - 13, 67, yy + 13, 101, yy - 3);
      ctx.lineTo(101, yy + 14);
      ctx.bezierCurveTo(66, yy + 28, 26, yy + 5, 4, yy + 20);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = "rgba(255,244,210,.13)";
      ctx.fillRect(0, yy + 2, 105, 3);
    }

    ctx.strokeStyle = "rgba(62,31,19,.26)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.moveTo(16, 80); ctx.quadraticCurveTo(51, 87, 88, 80);
    ctx.moveTo(17, 170); ctx.quadraticCurveTo(50, 179, 86, 170);
    ctx.stroke();
    ctx.restore();

    ctx.fillStyle = "#513020";
    ctx.fillRect(7, 169, 87, 8);
    ctx.fillStyle = "#b37c4e";
    ctx.fillRect(11, 170, 79, 3);

    ctx.strokeStyle = "#71452e";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(17, 78); ctx.lineTo(10, 234);
    ctx.moveTo(87, 78); ctx.lineTo(94, 234);
    ctx.stroke();
    ctx.strokeStyle = "#a46d42";
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(16, 78); ctx.lineTo(9, 234);
    ctx.moveTo(86, 78); ctx.lineTo(93, 234);
    ctx.stroke();

    ctx.fillStyle = "#3e251b";
    ctx.beginPath();
    ctx.ellipse(9, 235, 10, 4, 0, 0, Math.PI * 2);
    ctx.ellipse(94, 235, 10, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  chair(20, 177, .88, { base:"#c99162", stripe:"#704430", light:"#ead0a7" });
  chair(184, 165, 1.08, { base:"#d7a475", stripe:"#7b4733", light:"#f0d5ab" });
  chair(367, 177, .88, { base:"#bf895c", stripe:"#65402e", light:"#e8c99f" });

  function lion() {
    ctx.save();

    ctx.shadowColor = "rgba(53,29,17,.38)";
    ctx.shadowBlur = 18;
    ctx.shadowOffsetY = 11;
    ctx.fillStyle = "rgba(57,31,17,.3)";
    ctx.beginPath();
    ctx.ellipse(256, 410, 95, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "transparent";

    ctx.fillStyle = "#7b4225";
    ctx.beginPath();
    ctx.moveTo(215, 269);
    ctx.quadraticCurveTo(190, 225, 207, 181);
    ctx.quadraticCurveTo(224, 137, 257, 137);
    ctx.quadraticCurveTo(300, 136, 321, 181);
    ctx.quadraticCurveTo(337, 225, 308, 272);
    ctx.quadraticCurveTo(287, 305, 256, 303);
    ctx.quadraticCurveTo(230, 300, 215, 269);
    ctx.fill();

    const mane = ctx.createRadialGradient(255, 198, 18, 255, 206, 101);
    mane.addColorStop(0, "#a9612c");
    mane.addColorStop(.48, "#7d3d20");
    mane.addColorStop(1, "#4d2618");
    ctx.fillStyle = mane;
    ctx.beginPath();
    ctx.moveTo(209, 273);
    ctx.bezierCurveTo(178, 242, 183, 186, 207, 159);
    ctx.bezierCurveTo(222, 140, 240, 130, 256, 137);
    ctx.bezierCurveTo(286, 126, 324, 158, 330, 199);
    ctx.bezierCurveTo(337, 243, 315, 278, 289, 295);
    ctx.bezierCurveTo(258, 316, 222, 298, 209, 273);
    ctx.fill();

    for (let i = 0; i < 45; i++) {
      const a = Math.PI * 2 * i / 45;
      const r = 66 + (i % 3) * 5;
      const x1 = 256 + Math.cos(a) * 45;
      const y1 = 204 + Math.sin(a) * 57;
      const x2 = 256 + Math.cos(a) * r;
      const y2 = 204 + Math.sin(a) * (r * 1.08);
      ctx.strokeStyle = i % 4 === 0 ? "rgba(191,111,47,.48)" : "rgba(49,23,15,.34)";
      ctx.lineWidth = 2 + (i % 3) * .7;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.quadraticCurveTo(
        256 + Math.cos(a + .25) * (r - 7),
        204 + Math.sin(a + .25) * (r - 7),
        x2, y2
      );
      ctx.stroke();
    }

    ctx.fillStyle = "#d99548";
    ctx.beginPath();
    ctx.moveTo(218, 234);
    ctx.quadraticCurveTo(213, 188, 231, 163);
    ctx.quadraticCurveTo(256, 145, 281, 164);
    ctx.quadraticCurveTo(301, 190, 294, 235);
    ctx.quadraticCurveTo(284, 273, 256, 279);
    ctx.quadraticCurveTo(225, 273, 218, 234);
    ctx.fill();

    const face = ctx.createRadialGradient(246, 193, 8, 255, 218, 68);
    face.addColorStop(0, "#edbd6f");
    face.addColorStop(.65, "#d99548");
    face.addColorStop(1, "#a9602e");
    ctx.fillStyle = face;
    ctx.beginPath();
    ctx.moveTo(225, 208);
    ctx.quadraticCurveTo(226, 171, 256, 166);
    ctx.quadraticCurveTo(287, 171, 288, 209);
    ctx.quadraticCurveTo(282, 253, 256, 264);
    ctx.quadraticCurveTo(231, 252, 225, 208);
    ctx.fill();

    ctx.fillStyle = "#d48b42";
    ctx.beginPath();
    ctx.moveTo(224, 187);
    ctx.quadraticCurveTo(214, 158, 229, 151);
    ctx.quadraticCurveTo(244, 154, 245, 181);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(287, 187);
    ctx.quadraticCurveTo(298, 158, 283, 151);
    ctx.quadraticCurveTo(268, 154, 267, 181);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#7c3b28";
    ctx.beginPath();
    ctx.moveTo(225, 174); ctx.quadraticCurveTo(220, 161, 231, 161); ctx.quadraticCurveTo(240, 164, 239, 178); ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(287, 174); ctx.quadraticCurveTo(292, 161, 281, 161); ctx.quadraticCurveTo(272, 164, 273, 178); ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#fff2c9";
    ctx.beginPath();
    ctx.ellipse(240, 205, 13, 10, -.1, 0, Math.PI * 2);
    ctx.ellipse(272, 205, 13, 10, .1, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#5b3420";
    ctx.beginPath();
    ctx.ellipse(241, 205, 5.4, 7, 0, 0, Math.PI * 2);
    ctx.ellipse(271, 205, 5.4, 7, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#17110d";
    ctx.beginPath();
    ctx.ellipse(242, 206, 3.3, 5, 0, 0, Math.PI * 2);
    ctx.ellipse(270, 206, 3.3, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ctx.beginPath();
    ctx.arc(240, 203, 1.3, 0, Math.PI * 2);
    ctx.arc(270, 203, 1.3, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#efbd76";
    ctx.beginPath();
    ctx.ellipse(256, 235, 27, 22, 0, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#633523";
    ctx.beginPath();
    ctx.moveTo(247, 228);
    ctx.quadraticCurveTo(256, 223, 265, 228);
    ctx.quadraticCurveTo(262, 238, 256, 239);
    ctx.quadraticCurveTo(250, 238, 247, 228);
    ctx.fill();

    ctx.strokeStyle = "#613221";
    ctx.lineWidth = 2.3;
    ctx.beginPath();
    ctx.moveTo(256, 238);
    ctx.quadraticCurveTo(252, 247, 242, 248);
    ctx.moveTo(256, 238);
    ctx.quadraticCurveTo(260, 247, 270, 248);
    ctx.stroke();

    ctx.strokeStyle = "rgba(89,48,27,.56)";
    ctx.lineWidth = 1.15;
    for (let side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        const yy = 226 + i * 5;
        ctx.beginPath();
        ctx.moveTo(252 + side * 1, yy);
        ctx.lineTo(252 + side * (34 + i * 2), yy - 3 + Math.abs(i - 1));
        ctx.stroke();
      }
    }

    ctx.fillStyle = "#f0c981";
    ctx.beginPath();
    ctx.moveTo(216, 257);
    ctx.quadraticCurveTo(224, 272, 235, 288);
    ctx.lineTo(256, 300);
    ctx.lineTo(277, 288);
    ctx.quadraticCurveTo(290, 272, 296, 257);
    ctx.quadraticCurveTo(278, 273, 256, 273);
    ctx.quadraticCurveTo(234, 273, 216, 257);
    ctx.fill();

    ctx.fillStyle = "#bf7740";
    ctx.beginPath();
    ctx.ellipse(224, 294, 18, 34, -.26, 0, Math.PI * 2);
    ctx.ellipse(288, 294, 18, 34, .26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "#e4a35a";
    ctx.beginPath();
    ctx.ellipse(225, 296, 11, 25, -.26, 0, Math.PI * 2);
    ctx.ellipse(287, 296, 11, 25, .26, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = "rgba(255,239,190,.32)";
    ctx.beginPath();
    ctx.ellipse(240, 187, 8, 18, -.45, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  lion();

  const vignette = ctx.createRadialGradient(256, 242, 170, 256, 245, 390);
  vignette.addColorStop(.55, "rgba(63,29,13,0)");
  vignette.addColorStop(1, "rgba(60,28,15,.18)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, W, H);
}