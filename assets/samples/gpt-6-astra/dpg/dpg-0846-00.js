async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";background:#111519;overflow:hidden";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(3, 3);
  let seed = 1847;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  const clamp = v => Math.max(0, Math.min(255, v));

  // Fine, directional nap, with broad soft folds in the velvet.
  const fabric = document.createElement("canvas");
  fabric.width = fabric.height = 1024;
  const fc = fabric.getContext("2d");
  const pixels = fc.createImageData(1024, 1024);
  for (let y = 0; y < 1024; y++) {
    for (let x = 0; x < 1024; x++) {
      const xx = x / 2, yy = y / 2;
      const fold = 3.5 * Math.sin(xx * .024 + yy * .009)
        + 2.8 * Math.sin(xx * .047 - yy * .015)
        + 2 * Math.sin(xx * .009 + yy * .025);
      const nap = (rand() - .5) * 9 + (rand() - .5) * 3;
      const glow = 8 * Math.exp(-((xx - 190) ** 2 + (yy - 160) ** 2) / 60000);
      const v = 15 + fold + nap + glow;
      const i = (y * 1024 + x) * 4;
      pixels.data[i] = clamp(v * .83);
      pixels.data[i + 1] = clamp(v * .93);
      pixels.data[i + 2] = clamp(v + 2);
      pixels.data[i + 3] = 255;
    }
  }
  fc.putImageData(pixels, 0, 0);
  c.drawImage(fabric, 0, 0, 512, 512);
  for (let i = 0; i < 4600; i++) {
    const x = rand() * 512, y = rand() * 512;
    c.strokeStyle = rand() > .5 ? "rgba(180,187,191,.022)" : "rgba(0,0,0,.08)";
    c.lineWidth = .25;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + .5, y + 1 + rand() * 2);
    c.stroke();
  }

  function stemPath() {
    const p = new Path2D();
    p.moveTo(-5.1, 70);
    p.bezierCurveTo(-3.5, 94, -3.8, 111, -4.7, 135);
    p.bezierCurveTo(-5.3, 175, -6, 215, -8, 258);
    p.bezierCurveTo(-8.5, 274, -10.2, 286, -10, 299);
    p.bezierCurveTo(-9.7, 310, -14.2, 320, -13.4, 330);
    p.bezierCurveTo(-13, 340, -7.8, 347, 0, 349);
    p.bezierCurveTo(7.8, 347, 13, 340, 13.4, 330);
    p.bezierCurveTo(14.2, 320, 9.7, 310, 10, 299);
    p.bezierCurveTo(10.2, 286, 8.5, 274, 8, 258);
    p.bezierCurveTo(6, 215, 5.3, 175, 4.7, 135);
    p.bezierCurveTo(3.8, 111, 3.5, 94, 5.1, 70);
    p.closePath();
    return p;
  }
  function bowlPath() {
    const p = new Path2D();
    p.moveTo(0, 0);
    p.bezierCurveTo(-16, -.3, -26.4, 12, -27, 31);
    p.bezierCurveTo(-28, 51, -17.5, 72, -6, 82);
    p.bezierCurveTo(-2.3, 85.4, 2.3, 85.4, 6, 82);
    p.bezierCurveTo(17.5, 72, 28, 51, 27, 31);
    p.bezierCurveTo(26.4, 12, 16, -.3, 0, 0);
    p.closePath();
    return p;
  }
  function engraved(draw, width = .8) {
    c.save();
    c.translate(.44, .55);
    c.strokeStyle = "rgba(255,255,244,.75)";
    c.lineWidth = width + .17;
    c.beginPath(); draw(c); c.stroke();
    c.translate(-.74, -.85);
    c.strokeStyle = "rgba(34,36,34,.84)";
    c.lineWidth = width;
    c.beginPath(); draw(c); c.stroke();
    c.restore();
  }
  function leaf(x, y, s, side) {
    engraved(p => {
      p.moveTo(x, y);
      p.bezierCurveTo(x + side * s * .9, y - s * .15, x + side * s, y - s, x + side * s * .65, y - s * 1.5);
      p.bezierCurveTo(x + side * s * .2, y - s * 1.3, x - side * s * .12, y - s * .5, x, y);
      p.moveTo(x, y);
      p.lineTo(x + side * s * .6, y - s * 1.22);
    }, .48);
  }
  function flower(x, y, r) {
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 3;
      engraved(p => {
        const ux = Math.cos(a), uy = Math.sin(a);
        const vx = -uy, vy = ux;
        p.moveTo(x, y);
        p.bezierCurveTo(x + ux * r * .5 + vx * r * .52, y + uy * r * .5 + vy * r * .52,
          x + ux * r + vx * r * .4, y + uy * r + vy * r * .4, x + ux * r, y + uy * r);
        p.bezierCurveTo(x + ux * r - vx * r * .5, y + uy * r - vy * r * .5,
          x + ux * r * .4 - vx * r * .4, y + uy * r * .4 - vy * r * .4, x, y);
      }, .52);
    }
    c.fillStyle = "#696b64";
    c.beginPath(); c.arc(x, y, .95, 0, Math.PI * 2); c.fill();
    c.fillStyle = "#faf9e9";
    c.beginPath(); c.arc(x + .3, y + .4, .4, 0, Math.PI * 2); c.fill();
  }

  function spoon(index) {
    c.save();
    c.translate(94 + index * 69, 56 + index * 3.1);
    c.rotate(.115 + (index - 2.5) * .004);
    const stem = stemPath(), bowl = bowlPath();

    c.save();
    c.shadowColor = "rgba(0,0,0,.9)";
    c.shadowBlur = 9;
    c.shadowOffsetX = 5;
    c.shadowOffsetY = 6;
    c.fillStyle = "#777974";
    c.fill(stem); c.fill(bowl);
    c.restore();
    c.save();
    c.shadowColor = "rgba(0,0,0,.8)";
    c.shadowBlur = 2;
    c.shadowOffsetX = 1;
    c.shadowOffsetY = 2;
    c.fill(stem); c.fill(bowl);
    c.restore();

    const metal = c.createLinearGradient(-15, 0, 15, 0);
    [[0,"#444844"],[.12,"#c2c4b9"],[.21,"#faf9e9"],[.30,"#92978e"],
     [.43,"#d3d5cb"],[.59,"#f1f0e6"],[.73,"#a1a69e"],[.86,"#515953"],[.95,"#efeee0"],[1,"#6c716a"]]
      .forEach(([p, col]) => metal.addColorStop(p, col));
    c.fillStyle = metal;
    c.fill(stem);
    c.strokeStyle = "#b7b9ae"; c.lineWidth = .6; c.stroke(stem);

    c.save();
    c.clip(stem);
    const shade = c.createLinearGradient(0, 80, 0, 350);
    shade.addColorStop(0, "rgba(17,23,21,.45)");
    shade.addColorStop(.22, "rgba(255,255,245,.08)");
    shade.addColorStop(.58, "rgba(24,30,27,.15)");
    shade.addColorStop(.85, "rgba(255,255,243,.12)");
    shade.addColorStop(1, "rgba(35,30,22,.2)");
    c.fillStyle = shade; c.fillRect(-20, 70, 40, 285);
    for (let j = 0; j < 150; j++) {
      const x = (rand() - .5) * 27, y = 100 + rand() * 248;
      c.strokeStyle = rand() > .5 ? "rgba(255,255,242,.2)" : "rgba(34,37,31,.15)";
      c.lineWidth = .15 + rand() * .14;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + (rand() - .5) * 1.6, y + 2 + rand() * 12); c.stroke();
    }
    c.restore();

    // Raised, double-beaded borders and intertwined floral scrollwork.
    for (const side of [-1, 1]) {
      engraved(p => {
        p.moveTo(side * 2.2, 112);
        p.bezierCurveTo(side * 2.3, 170, side * 3.8, 235, side * 6.4, 275);
        p.bezierCurveTo(side * 7.6, 293, side * 6.8, 308, side * 10.6, 326);
        p.bezierCurveTo(side * 11.7, 335, side * 6.6, 342, 0, 345);
      }, .7);
      engraved(p => {
        p.moveTo(side * 3, 247);
        p.bezierCurveTo(side * 3.2, 273, side * 6.5, 295, side * 3.4, 312);
        p.bezierCurveTo(side * 1, 322, side * 9.5, 329, side * 8, 334);
        p.bezierCurveTo(side * 6.5, 338, side * 2.9, 334, side * 5.8, 332);
      }, .8);
      for (let j = 0; j < 9; j++) {
        const y = 264 + j * 7.5;
        leaf(side * (2.2 + j * .28), y, 3.5 + j * .12, side);
      }
      engraved(p => {
        p.moveTo(0, 195);
        p.bezierCurveTo(side * 5.3, 183, side * 3.7, 171, side * 1.7, 168);
        p.bezierCurveTo(-side * .5, 164, side * 3, 157, side * 3, 164);
      }, .52);
      for (let j = 0; j < 5; j++) leaf(side * .7, 208 + j * 9, 2.6, side);
      for (let j = 0; j < 23; j++) {
        const y = 266 + j * 3.1;
        const x = side * (7.2 + Math.max(0, y - 309) * .115);
        c.fillStyle = "rgba(51,54,46,.65)";
        c.beginPath(); c.arc(x, y, .45, 0, Math.PI * 2); c.fill();
        c.fillStyle = "rgba(255,255,237,.85)";
        c.beginPath(); c.arc(x + .28, y + .35, .31, 0, Math.PI * 2); c.fill();
      }
    }
    flower(0, 321, 5.1);
    flower(0, 299, 3.8);
    flower(0, 253, 3.2);
    engraved(p => {
      p.moveTo(0, 337); p.bezierCurveTo(-3, 333, -2, 329, 0, 327);
      p.bezierCurveTo(2, 329, 3, 333, 0, 337);
      p.moveTo(0, 289); p.bezierCurveTo(-4, 281, -3, 270, 0, 265);
      p.bezierCurveTo(3, 270, 4, 281, 0, 289);
      p.moveTo(0, 240); p.lineTo(0, 211);
    }, .6);

    const silver = c.createLinearGradient(-28, 20, 28, 42);
    [[0,"#333d3c"],[.055,"#f1f1e6"],[.13,"#d0d4cd"],[.24,"#737d79"],
     [.40,"#7c8682"],[.55,"#aeb6b0"],[.72,"#e1e4db"],[.86,"#faf9ed"],
     [.95,"#b2bab2"],[1,"#555e57"]].forEach(([p, col]) => silver.addColorStop(p,col));
    c.fillStyle = silver; c.fill(bowl);
    c.save();
    c.clip(bowl);
    const reflection = c.createRadialGradient(-7, 28, 2, 0, 38, 49);
    reflection.addColorStop(0, "rgba(13,23,24,.44)");
    reflection.addColorStop(.43, "rgba(37,46,45,.23)");
    reflection.addColorStop(.76, "rgba(242,243,229,.13)");
    reflection.addColorStop(1, "rgba(255,255,240,.65)");
    c.fillStyle = reflection; c.fillRect(-30, -2, 60, 90);

    const topLight = c.createLinearGradient(0, 0, 0, 85);
    topLight.addColorStop(0, "rgba(255,255,247,.83)");
    topLight.addColorStop(.13, "rgba(249,251,240,.36)");
    topLight.addColorStop(.28, "rgba(255,255,248,0)");
    topLight.addColorStop(.65, "rgba(0,0,0,0)");
    topLight.addColorStop(.9, "rgba(38,45,38,.2)");
    topLight.addColorStop(1, "rgba(255,255,239,.5)");
    c.fillStyle = topLight; c.fillRect(-30, 0, 60, 86);

    c.filter = "blur(1.6px)";
    c.strokeStyle = "rgba(255,255,247,.52)";
    c.lineWidth = 3.1;
    c.beginPath();
    c.moveTo(14, 10); c.bezierCurveTo(27, 27, 22, 54, 9, 73); c.stroke();
    c.filter = "none";
    for (let j = 0; j < 175; j++) {
      const x = (rand() - .5) * 48, y = rand() * 83;
      c.strokeStyle = rand() > .52 ? "rgba(255,255,245,.13)" : "rgba(43,51,46,.105)";
      c.lineWidth = .14 + rand() * .15;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + 1, y + 2, x + (rand() - .5) * 4, y + rand() * 6);
      c.stroke();
    }
    c.restore();
    c.strokeStyle = "rgba(245,246,231,.9)";
    c.lineWidth = .85; c.stroke(bowl);
    c.save();
    c.translate(0, 2);
    c.scale(.947, .947);
    c.strokeStyle = "rgba(40,48,42,.43)";
    c.lineWidth = .65; c.stroke(bowl);
    c.restore();
    c.strokeStyle = "rgba(255,255,245,.9)";
    c.lineWidth = .65;
    c.beginPath(); c.moveTo(-24, 22);
    c.bezierCurveTo(-22, 7, -12, 1.3, 0, 1.1);
    c.bezierCurveTo(10, 1, 17, 6, 21, 13); c.stroke();
    c.restore();
  }
  for (let i = 0; i < 6; i++) spoon(i);
  const vignette = c.createRadialGradient(255, 237, 135, 256, 256, 360);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(0,0,0,.36)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, 512, 512);
}