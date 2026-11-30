async function render(stage) {
  stage.replaceChildren();
  Object.assign(stage.style, {
    position: "relative",
    overflow: "hidden",
    width: "512px",
    height: "512px",
    background: "#d9a35a"
  });

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 14827;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const range = (a, b) => a + rand() * (b - a);

  function ellipse(x, y, rx, ry, fill, alpha = 1) {
    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }

  function leaf(x, y, size, color, angle, alpha = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.globalAlpha = alpha;
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.bezierCurveTo(size * .45, -size * .45, size * .72, -size * .1, size, 0);
    ctx.bezierCurveTo(size * .55, size * .12, size * .35, size * .5, 0, 0);
    ctx.fill();
    ctx.restore();
  }

  // Warm autumn sky
  let g = ctx.createLinearGradient(0, 0, 0, 300);
  g.addColorStop(0, "#93b7c5");
  g.addColorStop(.34, "#c9d3cf");
  g.addColorStop(.68, "#ead8ad");
  g.addColorStop(1, "#e0af62");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 310);

  // Soft sunlight
  const sun = ctx.createRadialGradient(424, 62, 4, 424, 62, 126);
  sun.addColorStop(0, "rgba(255,247,202,.88)");
  sun.addColorStop(.2, "rgba(255,226,162,.38)");
  sun.addColorStop(1, "rgba(255,220,160,0)");
  ctx.fillStyle = sun;
  ctx.fillRect(290, 0, 222, 210);

  // Distant hazy clouds
  ctx.save();
  ctx.globalAlpha = .2;
  ctx.filter = "blur(9px)";
  for (let i = 0; i < 10; i++) {
    ellipse(range(-40, 540), range(30, 135), range(40, 110), range(7, 18), "#fff9de");
  }
  ctx.restore();

  // Faint far tree line
  ctx.fillStyle = "rgba(76,78,51,.5)";
  ctx.beginPath();
  ctx.moveTo(0, 213);
  for (let x = 0; x <= 512; x += 8) {
    const y = 194 + Math.sin(x * .042) * 13 + Math.sin(x * .11) * 7 + range(-4, 4);
    ctx.lineTo(x, y);
  }
  ctx.lineTo(512, 265);
  ctx.lineTo(0, 265);
  ctx.closePath();
  ctx.fill();

  // Large trees on both sides
  function tree(x, y, s, side) {
    // trunk
    ctx.save();
    ctx.strokeStyle = "#453526";
    ctx.lineCap = "round";
    ctx.lineWidth = 17 * s;
    ctx.beginPath();
    ctx.moveTo(x, y + 92 * s);
    ctx.bezierCurveTo(x + side * 7 * s, y + 53 * s, x + side * 2 * s, y + 20 * s, x + side * 10 * s, y - 38 * s);
    ctx.stroke();

    ctx.strokeStyle = "#604631";
    ctx.lineWidth = 5 * s;
    for (let i = 0; i < 7; i++) {
      const bx = x + side * range(-8, 12) * s;
      const by = y + range(-28, 50) * s;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(bx + side * range(20, 45) * s, by + range(-18, 10) * s);
      ctx.stroke();
    }
    ctx.restore();

    const colors = ["#8c3c1c", "#b84b1e", "#d96c24", "#cf7c21", "#84422a", "#e59a36", "#704024"];
    for (let i = 0; i < 180; i++) {
      const cx = x + side * range(0, 100) * s;
      const cy = y + range(-68, 112) * s;
      const d = Math.hypot((cx - x) / 1.15, (cy - y) / .9);
      if (d < 114 * s) {
        ellipse(
          cx + range(-10, 10) * s,
          cy + range(-10, 10) * s,
          range(8, 20) * s,
          range(5, 14) * s,
          colors[(rand() * colors.length) | 0],
          range(.25, .85)
        );
      }
    }
  }

  tree(23, 164, .92, 1);
  tree(493, 149, .83, -1);

  // Field base
  g = ctx.createLinearGradient(0, 206, 0, 512);
  g.addColorStop(0, "#9b7a36");
  g.addColorStop(.25, "#87672c");
  g.addColorStop(.66, "#665121");
  g.addColorStop(1, "#4a3c1e");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.moveTo(0, 225);
  ctx.bezierCurveTo(125, 214, 357, 219, 512, 211);
  ctx.lineTo(512, 512);
  ctx.lineTo(0, 512);
  ctx.closePath();
  ctx.fill();

  // Curving crop rows and earth
  const vanX = 284;
  const rows = [
    [-140, .105], [-103, .07], [-66, .042], [-31, .017],
    [0, 0], [32, .02], [69, .048], [108, .08], [147, .12]
  ];
  for (const [bottom, slope] of rows) {
    const bx = vanX + bottom;
    ctx.strokeStyle = "rgba(62,48,17,.45)";
    ctx.lineWidth = range(1.2, 2.5);
    ctx.beginPath();
    ctx.moveTo(vanX + bottom * .06, 218);
    ctx.bezierCurveTo(vanX + bottom * .28, 300, bx + bottom * slope, 388, bx, 512);
    ctx.stroke();

    ctx.strokeStyle = "rgba(180,139,61,.25)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(vanX + bottom * .05 - 2, 218);
    ctx.bezierCurveTo(vanX + bottom * .27, 304, bx + bottom * slope - 3, 405, bx - 3, 512);
    ctx.stroke();
  }

  // Field texture and distant plants
  ctx.save();
  ctx.lineCap = "round";
  for (let i = 0; i < 1800; i++) {
    const y = range(224, 512);
    const t = (y - 224) / 288;
    const x = range(0, 512);
    const h = range(.7, 2.2 + 7 * t);
    const col = rand() < .42 ? "#4c4b1f" : rand() < .56 ? "#686826" : "#755d25";
    ctx.strokeStyle = col;
    ctx.globalAlpha = range(.2, .72);
    ctx.lineWidth = range(.25, .75 + t);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-2, 2), y - h * .55, x + range(-3, 3), y - h);
    ctx.stroke();
  }
  ctx.restore();

  // Vine leaves
  function vine(y, x, scale, color = "#526126") {
    const s = .22 + ((y - 220) / 292) * 1.15;
    ctx.save();
    ctx.strokeStyle = color;
    ctx.globalAlpha = .74;
    ctx.lineWidth = Math.max(.6, 1.5 * s);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + range(-15, 15) * s, y - 7 * s, x + range(-25, 25) * s, y - 12 * s, x + range(-32, 32) * s, y - 15 * s);
    ctx.stroke();
    for (let i = 0; i < 5; i++) {
      const px = x + range(-28, 28) * s;
      const py = y - range(3, 17) * s;
      const lobes = [];
      for (let j = 0; j < 6; j++) {
        const a = j * Math.PI / 3;
        lobes.push([Math.cos(a) * range(5, 8) * s, Math.sin(a) * range(3, 6) * s]);
      }
      ctx.fillStyle = rand() < .45 ? "#596a28" : color;
      ctx.beginPath();
      ctx.moveTo(px, py);
      lobes.forEach(p => ctx.lineTo(px + p[0], py + p[1]));
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();
  }

  for (let i = 0; i < 270; i++) {
    const y = range(235, 508);
    const x = range(2, 510);
    vine(y, x, 1, rand() < .5 ? "#4f6426" : "#63712a");
  }

  function drawPumpkin(x, y, rx, ry, palette = 0, rotation = 0, stem = true) {
    const colors = [
      ["#b34812", "#e07820", "#f0a03a"],
      ["#a6370d", "#d96116", "#ed8b28"],
      ["#c45d15", "#ed8d26", "#f7b148"],
      ["#9d4b12", "#c77321", "#e49d44"]
    ][palette % 4];

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rotation);
    ctx.globalAlpha = 1;

    // Cast shadow
    ctx.save();
    ctx.rotate(-rotation);
    ctx.filter = `blur(${Math.max(1, rx * .12)}px)`;
    ellipse(rx * .13, ry * .88, rx * .98, ry * .24, "#2e2917", .43);
    ctx.restore();

    // Outer lobes
    const lobes = [-.68, -.39, -.15, .14, .39, .66];
    for (let i = 0; i < lobes.length; i++) {
      const lx = lobes[i] * rx;
      const lrx = rx * (.48 + .11 * Math.cos(lobes[i] * 3));
      const grad = ctx.createRadialGradient(lx - lrx * .25, -ry * .38, 0, lx, 0, lrx * 1.4);
      grad.addColorStop(0, i === 2 || i === 3 ? colors[2] : colors[1]);
      grad.addColorStop(.48, colors[1]);
      grad.addColorStop(1, colors[0]);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.moveTo(lx, -ry * .7);
      ctx.bezierCurveTo(lx + lrx, -ry * .48, lx + lrx * .98, ry * .56, lx, ry);
      ctx.bezierCurveTo(lx - lrx, ry * .52, lx - lrx * .94, -ry * .46, lx, -ry * .7);
      ctx.fill();
    }

    // Main silhouette
    const main = ctx.createRadialGradient(-rx * .28, -ry * .48, 1, 0, 0, rx * 1.05);
    main.addColorStop(0, colors[2]);
    main.addColorStop(.42, colors[1]);
    main.addColorStop(1, colors[0]);
    ctx.fillStyle = main;
    ctx.beginPath();
    ctx.moveTo(0, -ry * .78);
    ctx.bezierCurveTo(rx * .55, -ry * 1.03, rx, -ry * .44, rx * .92, ry * .14);
    ctx.bezierCurveTo(rx * .86, ry * .72, rx * .45, ry, 0, ry);
    ctx.bezierCurveTo(-rx * .54, ry, -rx * .95, ry * .64, -rx * .94, 0);
    ctx.bezierCurveTo(-rx * .93, -ry * .53, -rx * .45, -ry * 1.02, 0, -ry * .78);
    ctx.fill();

    // Dark ribs
    for (const q of [-.72, -.42, -.18, .19, .45, .73]) {
      ctx.strokeStyle = "rgba(96,39,10,.22)";
      ctx.lineWidth = Math.max(.6, rx * .045);
      ctx.beginPath();
      ctx.moveTo(q * rx * .25, -ry * .78);
      ctx.bezierCurveTo(q * rx * .84, -ry * .57, q * rx * .82, ry * .5, q * rx * .32, ry * .92);
      ctx.stroke();
    }

    // Fine speckles
    ctx.globalAlpha = .22;
    for (let i = 0; i < Math.max(8, rx * .9); i++) {
      const px = range(-rx * .72, rx * .72);
      const py = range(-ry * .58, ry * .64);
      ctx.fillStyle = rand() < .5 ? "#742e0c" : "#ffd071";
      ellipse(px, py, range(.25, .75), range(.25, .75), ctx.fillStyle);
    }

    // Stem
    if (stem) {
      ctx.save();
      ctx.globalAlpha = 1;
      ctx.rotate(-.12);
      ctx.strokeStyle = "#394321";
      ctx.lineWidth = Math.max(1.5, rx * .09);
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -ry * .73);
      ctx.bezierCurveTo(rx * .05, -ry * 1.12, -rx * .08, -ry * 1.27, rx * .05, -ry * 1.48);
      ctx.stroke();
      ctx.strokeStyle = "rgba(140,123,63,.55)";
      ctx.lineWidth = Math.max(.4, rx * .022);
      ctx.beginPath();
      ctx.moveTo(rx * .01, -ry * .8);
      ctx.lineTo(rx * .07, -ry * 1.37);
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }

  // Background pumpkins
  const bg = [
    [118, 252, 11, 8], [208, 264, 13, 9], [340, 254, 15, 10], [432, 276, 18, 12],
    [73, 289, 19, 13], [284, 284, 20, 14], [372, 304, 25, 17], [152, 316, 29, 20],
    [455, 330, 33, 22], [322, 337, 31, 21], [91, 345, 37, 25], [214, 362, 43, 29]
  ];
  bg.sort((a, b) => a[2] - b[2]);
  for (const [x, y, rx, ry] of bg) {
    drawPumpkin(x, y, rx, ry, (rand() * 4) | 0, range(-.15, .15));
  }

  // Ground shadows and foreground pumpkin vines
  ctx.save();
  ctx.strokeStyle = "#3f5021";
  ctx.lineWidth = 5;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(292, 420);
  ctx.bezierCurveTo(382, 398, 438, 421, 530, 405);
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < 40; i++) {
    const x = range(270, 540);
    const y = range(377, 445);
    vine(y, x, 1, "#43551f");
  }

  // Main foreground pumpkins
  drawPumpkin(379, 435, 67, 55, 2, -.07);
  drawPumpkin(119, 447, 87, 67, 1, .07);
  drawPumpkin(250, 476, 82, 58, 0, -.03);

  // Foreground leaves over pumpkin base
  for (let i = 0; i < 55; i++) {
    const x = range(0, 512);
    const y = range(438, 518);
    const s = range(4, 12);
    ctx.save();
    ctx.globalAlpha = range(.45, .9);
    ctx.strokeStyle = rand() < .5 ? "#384a20" : "#5b6425";
    ctx.lineWidth = range(.5, 1.3);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-9, 9), y - s, x + range(-16, 16), y - s * 2);
    ctx.stroke();
    ctx.fillStyle = rand() < .35 ? "#776c24" : "#526426";
    ctx.beginPath();
    ctx.moveTo(x + range(-8, 8), y - range(3, 10));
    ctx.lineTo(x + range(-12, -4), y - range(6, 13));
    ctx.lineTo(x + range(-3, 6), y - range(2, 8));
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  // Fallen leaves
  const fallen = ["#b84918", "#d26c1f", "#8a3619", "#d99a32", "#742f1b"];
  for (let i = 0; i < 95; i++) {
    leaf(range(-10, 522), range(235, 520), range(2, 6.5), fallen[(rand() * fallen.length) | 0], range(0, Math.PI * 2), range(.4, .9));
  }

  // Gentle vignette
  const vignette = ctx.createRadialGradient(256, 273, 140, 256, 273, 365);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(.72, "rgba(38,25,12,.04)");
  vignette.addColorStop(1, "rgba(29,18,10,.38)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  // Subtle film grain
  const image = ctx.getImageData(0, 0, 512, 512);
  const data = image.data;
  for (let i = 0; i < data.length; i += 4) {
    const n = (rand() - .5) * 5;
    data[i] = Math.max(0, Math.min(255, data[i] + n));
    data[i + 1] = Math.max(0, Math.min(255, data[i + 1] + n));
    data[i + 2] = Math.max(0, Math.min(255, data[i + 2] + n));
  }
  ctx.putImageData(image, 0, 0);
}