async function render(stage) {
  const canvas = document.createElement("canvas");
  const S = 2;
  canvas.width = canvas.height = 512 * S;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  stage.style.overflow = "hidden";
  const ctx = canvas.getContext("2d");
  ctx.scale(S, S);

  let seed = 714923;
  const rnd = () => ((seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + (b - a) * rnd();
  const rgba = (r, g, b, a) => `rgba(${r},${g},${b},${a})`;
  function gradient(x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function ellipse(x, y, rx, ry, color) {
    ctx.fillStyle = color;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // A clear sky and the cool, wooded hills on the opposite shore.
  ctx.fillStyle = gradient(0, 0, 0, 170, [
    [0, "#78b6d8"], [.55, "#bddce4"], [1, "#d7e8e4"]
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.fillStyle = "#789b9e";
  ctx.beginPath();
  ctx.moveTo(0, 91);
  ctx.bezierCurveTo(47, 71, 58, 49, 103, 55);
  ctx.bezierCurveTo(150, 51, 169, 83, 204, 75);
  ctx.bezierCurveTo(260, 58, 281, 42, 324, 56);
  ctx.bezierCurveTo(378, 70, 411, 29, 456, 45);
  ctx.lineTo(512, 65);
  ctx.lineTo(512, 150);
  ctx.lineTo(0, 150);
  ctx.fill();

  const skyline = x => 86 + 11 * Math.sin(x / 53) + 7 * Math.sin(x / 23) - 20 * Math.exp(-((x - 465) / 100) ** 2);
  ctx.fillStyle = "#315d4b";
  ctx.beginPath();
  ctx.moveTo(0, 145);
  for (let x = 0; x <= 512; x += 3) ctx.lineTo(x, skyline(x));
  ctx.lineTo(512, 150);
  ctx.closePath();
  ctx.fill();

  for (let i = 0; i < 3400; i++) {
    const x = range(-10, 522), top = skyline(x), y = range(top, 148);
    const light = rnd();
    ellipse(x, y, range(1.2, 6), range(1.4, 5.3),
      light > .72 ? rgba(98, 127, 63, range(.35, .8)) :
      light > .28 ? rgba(46, 88, 55, range(.3, .85)) :
      rgba(24, 65, 49, range(.25, .75)));
  }
  for (let i = 0; i < 95; i++) {
    const x = range(0, 512), y = skyline(x) + range(-10, 10), h = range(8, 24);
    ctx.fillStyle = rnd() > .5 ? "#355e4e" : "#416d54";
    ctx.beginPath();
    ctx.moveTo(x, y - h);
    ctx.lineTo(x - h * .28, y + h * .3);
    ctx.lineTo(x + h * .29, y + h * .3);
    ctx.closePath();
    ctx.fill();
  }

  // Lake, with broad reflected forest colors and small horizontal ripples.
  ctx.fillStyle = gradient(0, 139, 0, 512, [
    [0, "#628e8d"], [.15, "#478eaa"], [.42, "#2187b0"],
    [.72, "#167ca4"], [1, "#477e7b"]
  ]);
  ctx.fillRect(0, 139, 512, 373);
  for (let i = 0; i < 370; i++) {
    const x = range(0, 512), y = range(140, 220);
    const fade = 1 - (y - 140) / 80;
    ctx.fillStyle = rnd() > .48 ? rgba(36, 76, 52, .12 * fade) : rgba(137, 161, 96, .15 * fade);
    ctx.fillRect(x, y, range(3, 31), range(.6, 4));
  }
  for (let i = 0; i < 4600; i++) {
    const y = range(144, 512), x = range(0, 512);
    const d = (y - 140) / 372;
    const w = range(1, 13) * (.4 + d * 1.4);
    ctx.strokeStyle = rnd() > .43
      ? rgba(170, 217, 224, range(.025, .14))
      : rgba(6, 72, 93, range(.025, .12));
    ctx.lineWidth = range(.25, .75);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.bezierCurveTo(x + w * .3, y - .5, x + w * .7, y + .5, x + w, y);
    ctx.stroke();
  }

  // Near bank: submerged earth gives way to a grassy, pebbled margin.
  function bankPath(offset = 0) {
    ctx.beginPath();
    ctx.moveTo(0, 108);
    ctx.bezierCurveTo(20 + offset, 150, 10 + offset, 220, 35 + offset, 274);
    ctx.bezierCurveTo(54 + offset, 337, 59 + offset, 383, 99 + offset, 419);
    ctx.bezierCurveTo(156, 471 - offset * .25, 324, 469 - offset * .2, 512, 493 - offset * .25);
    ctx.lineTo(512, 512);
    ctx.lineTo(0, 512);
    ctx.closePath();
  }
  bankPath(23);
  ctx.fillStyle = "rgba(75,91,53,.25)";
  ctx.fill();
  bankPath(9);
  ctx.fillStyle = "#738773";
  ctx.fill();
  bankPath();
  ctx.fillStyle = gradient(0, 190, 170, 512, [
    [0, "#465d32"], [.47, "#797c47"], [.75, "#8d8761"], [1, "#a49b75"]
  ]);
  ctx.fill();

  ctx.save();
  bankPath();
  ctx.clip();
  for (let i = 0; i < 10500; i++) {
    const x = range(0, 512), y = range(120, 512);
    const warm = rnd();
    ellipse(x, y, range(.3, 2.2), range(.2, 1),
      warm > .66 ? rgba(190, 176, 131, .5) :
      warm > .3 ? rgba(52, 67, 31, .36) : rgba(95, 82, 52, .5));
  }
  for (let i = 0; i < 1800; i++) {
    const x = range(-3, 520), y = range(165, 530);
    if (x > 70 && y < 463) continue;
    const h = range(3, 14);
    ctx.strokeStyle = rnd() > .5 ? rgba(76, 100, 41, .8) : rgba(111, 127, 56, .8);
    ctx.lineWidth = range(.4, 1);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-2, 2), y - h * .6, x + range(-5, 5), y - h);
    ctx.stroke();
  }
  ctx.restore();

  for (let i = 0; i < 100; i++) {
    const t = rnd();
    const x = 93 + t * 420;
    const y = 438 + 51 * Math.sqrt(t) + range(-4, 10);
    const r = range(1, 4);
    ellipse(x + 1, y + 1, r * 1.3, r * .65, "rgba(37,47,34,.25)");
    ellipse(x, y, r, r * .65, ["#9d9c82", "#b3ad92", "#7b8272", "#b7b197"][i % 4]);
    ellipse(x - r * .2, y - r * .2, r * .6, r * .19, "rgba(220,215,185,.3)");
  }

  function hullPath(w, l) {
    ctx.beginPath();
    ctx.moveTo(0, -l * .51);
    ctx.bezierCurveTo(-w * .28, -l * .43, -w * .51, -l * .22, -w * .5, l * .1);
    ctx.bezierCurveTo(-w * .49, l * .3, -w * .4, l * .43, -w * .31, l * .47);
    ctx.quadraticCurveTo(0, l * .52, w * .31, l * .47);
    ctx.bezierCurveTo(w * .4, l * .43, w * .49, l * .3, w * .5, l * .1);
    ctx.bezierCurveTo(w * .51, -l * .22, w * .28, -l * .43, 0, -l * .51);
    ctx.closePath();
  }

  function boat(x, y, angle, w, l) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);

    // Soft contact shadows and a restrained reflection below the hull.
    ctx.save();
    ctx.translate(7, 9);
    ctx.filter = "blur(5px)";
    hullPath(w + 10, l + 5);
    ctx.fillStyle = "rgba(8,35,37,.34)";
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(3, 4);
    hullPath(w + 4, l + 1);
    ctx.fillStyle = "rgba(12,39,40,.56)";
    ctx.fill();
    ctx.restore();

    hullPath(w, l);
    ctx.fillStyle = gradient(-w / 2, 0, w / 2, 0, [
      [0, "#746047"], [.08, "#463729"], [.48, "#352c22"], [.88, "#201e19"], [1, "#110f0c"]
    ]);
    ctx.fill();
    ctx.strokeStyle = "#27271f";
    ctx.lineWidth = 1;
    ctx.stroke();

    ctx.save();
    hullPath(w - 8, l - 14);
    ctx.clip();
    ctx.fillStyle = gradient(-w / 2, 0, w / 2, 0, [
      [0, "#151d18"], [.22, "#3c3728"], [.48, "#50422e"], [.75, "#342d21"], [1, "#151c17"]
    ]);
    ctx.fillRect(-w, -l, w * 2, l * 2);

    // Longitudinal floorboards, their seams, and fine irregular wood grain.
    for (let j = -3; j <= 3; j++) {
      const xx = j * (w - 15) / 7;
      ctx.strokeStyle = j % 2 ? "#25261d" : "#65533a";
      ctx.lineWidth = j % 2 ? 1.1 : .65;
      ctx.beginPath();
      ctx.moveTo(xx * .13, -l * .46);
      ctx.quadraticCurveTo(xx * 1.1, 0, xx * .85, l * .47);
      ctx.stroke();
    }
    for (let i = 0; i < 180; i++) {
      const xx = range(-w / 2, w / 2), yy = range(-l / 2, l / 2);
      ctx.strokeStyle = rnd() > .5 ? "rgba(149,117,72,.16)" : "rgba(12,17,12,.21)";
      ctx.lineWidth = .4;
      ctx.beginPath();
      ctx.moveTo(xx, yy);
      ctx.lineTo(xx + range(-.8, .8), yy + range(3, 22));
      ctx.stroke();
    }

    for (let yy = -l * .31; yy <= l * .38; yy += 22) {
      ctx.beginPath();
      ctx.moveTo(-w * .48, yy - 3);
      ctx.quadraticCurveTo(0, yy + 6, w * .48, yy - 3);
      ctx.strokeStyle = "#1b221a";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.strokeStyle = "#716044";
      ctx.lineWidth = 1.6;
      ctx.stroke();
    }

    // Three solid thwarts, with shadowed edges and worn upper surfaces.
    for (const yy of [-l * .235, l * .065, l * .335]) {
      ctx.fillStyle = "rgba(0,9,6,.48)";
      ctx.fillRect(-w * .5, yy + 2, w, 12);
      ctx.fillStyle = gradient(0, yy - 5, 0, yy + 5, [
        [0, "#8a7250"], [.15, "#6b5238"], [.8, "#59432f"], [1, "#30291e"]
      ]);
      ctx.fillRect(-w * .5, yy - 5, w, 9);
      ctx.fillStyle = "rgba(198,164,111,.42)";
      ctx.fillRect(-w * .5, yy - 5, w, .7);
      for (let k = 0; k < 5; k++) {
        ctx.strokeStyle = "rgba(27,23,16,.23)";
        ctx.lineWidth = .45;
        ctx.beginPath();
        ctx.moveTo(-w * .4, yy - 3 + k * 1.4);
        ctx.lineTo(w * .4, yy - 3 + k * 1.4 + range(-.4, .4));
        ctx.stroke();
      }
      for (const xx of [-w * .31, w * .31]) {
        ellipse(xx, yy - 1.5, .7, .7, "#292a23");
      }
    }
    ctx.restore();

    // Tucked-in wooden oars: slim shafts, carved blades, and rounded grips.
    function oar(ox, oy, a, length) {
      ctx.save();
      ctx.translate(ox, oy);
      ctx.rotate(a);
      ctx.shadowColor = "rgba(0,0,0,.55)";
      ctx.shadowBlur = 3;
      ctx.shadowOffsetX = 1;
      ctx.shadowOffsetY = 2;
      ctx.strokeStyle = "#ae9162";
      ctx.lineWidth = 2.5;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(0, -length / 2);
      ctx.lineTo(0, length / 2 - 25);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(-1.1, length / 2 - 32);
      ctx.bezierCurveTo(-2, length / 2 - 23, -4.2, length / 2 - 19, -3.6, length / 2 - 1);
      ctx.quadraticCurveTo(0, length / 2 + 2, 3.6, length / 2 - 1);
      ctx.bezierCurveTo(4.2, length / 2 - 19, 2, length / 2 - 23, 1.1, length / 2 - 32);
      ctx.closePath();
      ctx.fillStyle = "#8e714c";
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.strokeStyle = "rgba(208,175,117,.6)";
      ctx.lineWidth = .6;
      ctx.beginPath();
      ctx.moveTo(-.7, -length / 2 + 2);
      ctx.lineTo(-.7, length / 2 - 4);
      ctx.stroke();
      ctx.restore();
    }
    oar(-w * .23, l * .015, -.055, l * .71);
    oar(w * .24, l * .035, .065, l * .69);

    // Gunwales catch the sun; the right edge falls into deep shade.
    hullPath(w - 3, l - 3);
    ctx.strokeStyle = "#8f7754";
    ctx.lineWidth = 2.1;
    ctx.stroke();
    hullPath(w - 7, l - 12);
    ctx.strokeStyle = "#262a20";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, -l * .5);
    ctx.bezierCurveTo(-w * .27, -l * .42, -w * .49, -l * .21, -w * .48, l * .1);
    ctx.bezierCurveTo(-w * .47, l * .3, -w * .38, l * .43, -w * .3, l * .465);
    ctx.strokeStyle = "rgba(202,178,128,.68)";
    ctx.lineWidth = .85;
    ctx.stroke();

    ctx.fillStyle = "#5c4831";
    ctx.beginPath();
    ctx.moveTo(0, -l * .49);
    ctx.lineTo(-w * .115, -l * .4);
    ctx.quadraticCurveTo(0, -l * .375, w * .115, -l * .4);
    ctx.closePath();
    ctx.fill();
    ellipse(0, -l * .435, 1.3, 1.8, "#b2a68a");

    for (const side of [-1, 1]) {
      ctx.fillStyle = "#8d9384";
      ctx.fillRect(side * (w * .485) - 1.5, -l * .027, 3, 5);
      ctx.strokeStyle = "#242f2a";
      ctx.lineWidth = .8;
      ctx.strokeRect(side * (w * .485) - 1.5, -l * .027, 3, 5);
    }
    ctx.restore();
  }

  boat(156, 342, .39, 55, 208);
  boat(259, 350, .31, 57, 213);
  boat(365, 348, .24, 55, 204);

  // Sparse foreground blades and warm shoreline details.
  for (let i = 0; i < 220; i++) {
    const x = range(0, 512), y = range(491, 526);
    ctx.strokeStyle = rnd() > .5 ? "#62753b" : "#89944d";
    ctx.lineWidth = range(.5, 1.2);
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.quadraticCurveTo(x + range(-4, 4), y - range(5, 11), x + range(-8, 8), y - range(10, 23));
    ctx.stroke();
  }

  // Subtle optical falloff and fine photographic texture.
  const vignette = ctx.createRadialGradient(255, 235, 130, 256, 256, 365);
  vignette.addColorStop(0, "rgba(10,25,20,0)");
  vignette.addColorStop(1, "rgba(7,25,24,.19)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  const image = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const pixels = image.data;
  for (let i = 0; i < pixels.length; i += 4) {
    const n = (rnd() - .5) * 5;
    pixels[i] += n;
    pixels[i + 1] += n;
    pixels[i + 2] += n;
  }
  ctx.putImageData(image, 0, 0);
}