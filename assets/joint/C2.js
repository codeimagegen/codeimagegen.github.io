async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#17151b";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  const W = 512, H = 512;

  function rr(x, y, w, h, r) {
    c.beginPath();
    c.roundRect(x, y, w, h, r);
  }

  function ellipse(x, y, rx, ry) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
  }

  function shadow(x, y, rx, ry, alpha = .35) {
    c.save();
    c.fillStyle = `rgba(0,0,0,${alpha})`;
    c.filter = "blur(8px)";
    ellipse(x, y, rx, ry);
    c.fill();
    c.restore();
  }

  function gradient(x0, y0, x1, y1, stops) {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  }

  function sparkle(x, y, r, color = "#fff") {
    c.save();
    c.translate(x, y);
    c.shadowColor = color;
    c.shadowBlur = 10;
    c.fillStyle = color;
    c.beginPath();
    c.moveTo(0, -r);
    c.quadraticCurveTo(r * .18, -r * .18, r, 0);
    c.quadraticCurveTo(r * .18, r * .18, 0, r);
    c.quadraticCurveTo(-r * .18, r * .18, -r, 0);
    c.quadraticCurveTo(-r * .18, -r * .18, 0, -r);
    c.fill();
    c.restore();
  }

  // Background
  const bg = c.createRadialGradient(255, 170, 25, 255, 245, 390);
  bg.addColorStop(0, "#51465c");
  bg.addColorStop(.48, "#282331");
  bg.addColorStop(1, "#100f16");
  c.fillStyle = bg;
  c.fillRect(0, 0, W, H);

  c.fillStyle = "rgba(255,220,120,.06)";
  c.beginPath();
  c.moveTo(0, 0); c.lineTo(150, 0); c.lineTo(0, 210); c.closePath();
  c.fill();

  // Clock shadow and casing
  shadow(257, 196, 166, 166, .55);
  c.save();
  c.shadowColor = "rgba(0,0,0,.7)";
  c.shadowBlur = 18;
  c.shadowOffsetY = 9;
  c.fillStyle = gradient(105, 55, 385, 320, [
    [0, "#7a5530"], [.18, "#e7bd63"], [.45, "#8c5d2d"], [.72, "#f0ca73"], [1, "#5a371f"]
  ]);
  ellipse(256, 190, 157, 157);
  c.fill();
  c.restore();

  // Clock rim
  c.strokeStyle = "#f9df8c";
  c.lineWidth = 7;
  ellipse(256, 190, 148, 148);
  c.stroke();
  c.strokeStyle = "#59371e";
  c.lineWidth = 4;
  ellipse(256, 190, 139, 139);
  c.stroke();

  // Clock face
  const face = c.createRadialGradient(235, 160, 10, 256, 190, 140);
  face.addColorStop(0, "#fffde5");
  face.addColorStop(.6, "#e8d9a8");
  face.addColorStop(1, "#a98b58");
  c.fillStyle = face;
  ellipse(256, 190, 134, 134);
  c.fill();
  c.strokeStyle = "rgba(83,53,29,.7)";
  c.lineWidth = 2;
  c.stroke();

  // Face subtle grain
  for (let i = 0; i < 500; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.random() * 128;
    const x = 256 + Math.cos(a) * r, y = 190 + Math.sin(a) * r;
    c.fillStyle = `rgba(100,70,30,${Math.random() * .045})`;
    c.fillRect(x, y, 1, 1);
  }

  // Clock ticks and numerals
  c.save();
  c.translate(256, 190);
  c.textAlign = "center";
  c.textBaseline = "middle";
  c.font = "bold 18px Georgia";
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    const outer = 119, inner = i % 3 === 0 ? 101 : 108;
    c.strokeStyle = "#49321e";
    c.lineWidth = i % 3 === 0 ? 3 : 1.5;
    c.beginPath();
    c.moveTo(Math.sin(a) * inner, -Math.cos(a) * inner);
    c.lineTo(Math.sin(a) * outer, -Math.cos(a) * outer);
    c.stroke();
    const n = i === 0 ? 12 : i;
    c.fillStyle = "#49321e";
    c.fillText(String(n), Math.sin(a) * 89, -Math.cos(a) * 89 + 1);
  }
  c.restore();

  // Clock hands
  c.save();
  c.translate(256, 190);
  c.rotate(-.92);
  c.strokeStyle = "#3a281d";
  c.lineWidth = 5;
  c.lineCap = "round";
  c.beginPath(); c.moveTo(0, 5); c.lineTo(0, -77); c.stroke();
  c.rotate(2.25);
  c.lineWidth = 4;
  c.beginPath(); c.moveTo(0, 3); c.lineTo(0, -54); c.stroke();
  c.restore();
  c.fillStyle = "#bd7730";
  ellipse(256, 190, 8, 8); c.fill();
  c.fillStyle = "#f6d777";
  ellipse(256, 190, 3, 3); c.fill();

  // Glass highlights
  c.save();
  c.globalCompositeOperation = "screen";
  c.strokeStyle = "rgba(255,255,230,.3)";
  c.lineWidth = 4;
  c.beginPath(); c.arc(256, 190, 126, 3.65, 5.2); c.stroke();
  c.restore();
  sparkle(143, 82, 8, "#fff5b0");
  sparkle(370, 107, 6, "#fff5b0");
  sparkle(390, 258, 8, "#fff5b0");
  sparkle(125, 282, 5, "#fff5b0");
  sparkle(177, 44, 4, "#fff");

  // Ground
  const floor = c.createLinearGradient(0, 345, 0, 512);
  floor.addColorStop(0, "rgba(40,30,42,.2)");
  floor.addColorStop(1, "rgba(8,7,11,.8)");
  c.fillStyle = floor;
  c.fillRect(0, 340, 512, 172);

  function bear(x, y, s, tilt = 0, dark = false) {
    c.save();
    c.translate(x, y);
    c.rotate(tilt);
    const gold = dark ? "#b76b13" : "#f4a91f";
    const light = dark ? "#dc8c1e" : "#ffd35a";
    const edge = "#7a4313";

    shadow(0, 94 * s, 42 * s, 11 * s, .28);

    // body
    c.fillStyle = gradient(-30*s, 30*s, 35*s, 95*s, [[0, light], [.48, gold], [1, "#a85b12"]]);
    ellipse(0, 48*s, 35*s, 48*s); c.fill();
    c.strokeStyle = edge; c.lineWidth = 2*s; c.stroke();

    // legs
    c.fillStyle = gold;
    rr(-27*s, 76*s, 20*s, 27*s, 9*s); c.fill(); c.stroke();
    rr(7*s, 76*s, 20*s, 27*s, 9*s); c.fill(); c.stroke();

    // arms
    c.fillStyle = light;
    ellipse(-34*s, 46*s, 12*s, 28*s); c.fill(); c.stroke();
    ellipse(34*s, 46*s, 12*s, 28*s); c.fill(); c.stroke();

    // ears
    c.fillStyle = gold;
    ellipse(-25*s, -22*s, 15*s, 16*s); c.fill(); c.stroke();
    ellipse(25*s, -22*s, 15*s, 16*s); c.fill(); c.stroke();
    c.fillStyle = "#d77a21";
    ellipse(-25*s, -22*s, 8*s, 9*s); c.fill();
    ellipse(25*s, -22*s, 8*s, 9*s); c.fill();

    // head
    c.fillStyle = gradient(-25*s, -45*s, 30*s, 30*s, [[0, "#ffe17b"], [.42, light], [1, gold]]);
    ellipse(0, -5*s, 39*s, 37*s); c.fill();
    c.strokeStyle = edge; c.lineWidth = 2*s; c.stroke();

    // muzzle
    c.fillStyle = "#ffd976";
    ellipse(0, 10*s, 22*s, 16*s); c.fill();
    c.fillStyle = "#51301b";
    ellipse(0, 5*s, 7*s, 5*s); c.fill();
    c.beginPath();
    c.arc(0, 8*s, 8*s, .15, 1.55);
    c.strokeStyle = "#51301b"; c.lineWidth = 1.7*s; c.stroke();

    // eyes
    c.fillStyle = "#321d18";
    ellipse(-13*s, -9*s, 3.2*s, 4*s); c.fill();
    ellipse(13*s, -9*s, 3.2*s, 4*s); c.fill();
    c.fillStyle = "#fff5b0";
    ellipse(-12*s, -10*s, 1*s, 1.3*s); c.fill();
    ellipse(14*s, -10*s, 1*s, 1.3*s); c.fill();

    // belly sheen
    c.strokeStyle = "rgba(255,231,130,.38)";
    c.lineWidth = 3*s;
    c.beginPath(); c.arc(-7*s, 35*s, 22*s, 2.65, 4.4); c.stroke();
    c.restore();
  }

  // Six bears, arranged in depth
  bear(90, 275, .72, -.05, true);
  bear(170, 258, .78, .02, false);
  bear(255, 246, .82, -.01, false);
  bear(344, 260, .77, .04, false);
  bear(425, 278, .72, .06, true);
  bear(286, 304, .86, -.02, false);

  // Foreground checkered toy shadow
  shadow(255, 440, 112, 22, .65);

  // Toy rounded body
  c.save();
  c.shadowColor = "rgba(0,0,0,.7)";
  c.shadowBlur = 14;
  c.shadowOffsetY = 9;
  c.fillStyle = "#e7c86b";
  rr(174, 340, 166, 101, 18);
  c.fill();
  c.restore();

  // checkered fabric top and front
  c.save();
  rr(174, 340, 166, 101, 18);
  c.clip();

  const cell = 20.75;
  for (let row = 0; row < 5; row++) {
    for (let col = 0; col < 8; col++) {
      const x = 174 + col * cell;
      const y = 340 + row * cell;
      const checker = (row + col) % 2;
      const g = c.createLinearGradient(x, y, x + cell, y + cell);
      if (checker) {
        g.addColorStop(0, "#f7df82");
        g.addColorStop(.55, "#d7a83b");
        g.addColorStop(1, "#9f6c21");
      } else {
        g.addColorStop(0, "#fff3ad");
        g.addColorStop(.55, "#e9c65f");
        g.addColorStop(1, "#b57e29");
      }
      c.fillStyle = g;
      c.fillRect(x, y, cell + .7, cell + .7);
      c.strokeStyle = "rgba(91,56,18,.22)";
      c.lineWidth = .7;
      c.strokeRect(x, y, cell, cell);
    }
  }
  c.fillStyle = "rgba(255,255,220,.18)";
  c.fillRect(174, 340, 166, 13);
  c.restore();

  c.strokeStyle = "#754715";
  c.lineWidth = 3;
  rr(174, 340, 166, 101, 18); c.stroke();

  // toy seams
  c.strokeStyle = "rgba(84,49,16,.55)";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(175, 388); c.lineTo(339, 388);
  c.moveTo(175, 431); c.lineTo(339, 431);
  c.stroke();

  // top rim
  c.fillStyle = "#b8842c";
  rr(181, 333, 152, 16, 8); c.fill();
  c.fillStyle = "#f5d66f";
  rr(187, 334, 140, 8, 4); c.fill();
  c.strokeStyle = "#704313"; c.lineWidth = 2;
  rr(181, 333, 152, 16, 8); c.stroke();

  // front badge
  c.fillStyle = "rgba(255,240,157,.9)";
  rr(233, 397, 47, 29, 8); c.fill();
  c.strokeStyle = "#9b6820"; c.lineWidth = 2; c.stroke();
  c.fillStyle = "#8a571c";
  c.font = "bold 10px Arial";
  c.textAlign = "center";
  c.fillText("PLAY", 256, 416);

  // toy highlight and tiny glints
  c.strokeStyle = "rgba(255,255,210,.6)";
  c.lineWidth = 3;
  c.beginPath(); c.moveTo(190, 350); c.quadraticCurveTo(220, 345, 243, 349); c.stroke();
  sparkle(349, 356, 5, "#fff2a0");
  sparkle(164, 430, 3, "#fff2a0");
}