async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#17141c;";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = "display:block;width:100%;height:100%;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  function randomGenerator(seed) {
    return function () {
      seed |= 0;
      seed = seed + 0x6D2B79F5 | 0;
      let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
      t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t;
      return ((t ^ t >>> 14) >>> 0) / 4294967296;
    };
  }

  const rand = randomGenerator(1847);

  // Deep, softly folded velvet with a fine directional nap.
  const velvet = document.createElement("canvas");
  velvet.width = velvet.height = 512;
  const vc = velvet.getContext("2d");
  const pixels = vc.createImageData(512, 512);

  for (let y = 0; y < 512; y++) {
    for (let x = 0; x < 512; x++) {
      const i = (y * 512 + x) * 4;
      const foldCenter1 = 45 + y * 0.31 + 17 * Math.sin(y / 91);
      const foldCenter2 = 405 - y * 0.18 + 21 * Math.sin(y / 126);
      const fold1 = 10 * Math.exp(-Math.pow((x - foldCenter1) / 59, 2));
      const fold2 = 7 * Math.exp(-Math.pow((x - foldCenter2) / 76, 2));
      const valley1 = -8 * Math.exp(-Math.pow((x - foldCenter1 - 67) / 54, 2));
      const valley2 = -6 * Math.exp(-Math.pow((x - foldCenter2 + 63) / 62, 2));
      const light = 18 * Math.exp(-Math.pow((x - 190) / 285, 2) - Math.pow((y - 105) / 340, 2));
      const vignette = 13 * (Math.pow((x - 256) / 355, 2) + Math.pow((y - 245) / 370, 2));
      const nap = 0.65 * Math.sin(x * 2.11 + y * 0.71) + (rand() - 0.5) * 3.5;
      const l = light + fold1 + fold2 + valley1 + valley2 - vignette + nap;

      pixels.data[i] = 21 + l * 1.04;
      pixels.data[i + 1] = 18 + l * 0.84;
      pixels.data[i + 2] = 27 + l * 1.02;
      pixels.data[i + 3] = 255;
    }
  }
  vc.putImageData(pixels, 0, 0);
  ctx.drawImage(velvet, 0, 0);

  let sheen = ctx.createRadialGradient(175, 85, 15, 200, 160, 390);
  sheen.addColorStop(0, "rgba(145,126,153,.105)");
  sheen.addColorStop(0.52, "rgba(87,72,96,.025)");
  sheen.addColorStop(1, "rgba(0,0,0,.12)");
  ctx.fillStyle = sheen;
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  ctx.lineCap = "round";
  for (let i = 0; i < 2400; i++) {
    const x = rand() * 512;
    const y = rand() * 512;
    const len = 0.35 + rand() * 1.5;
    ctx.strokeStyle = rand() > 0.48
      ? `rgba(205,190,211,${0.018 + rand() * 0.035})`
      : `rgba(0,0,0,${0.02 + rand() * 0.04})`;
    ctx.lineWidth = 0.2 + rand() * 0.35;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + len * 0.28, y + len);
    ctx.stroke();
  }
  ctx.restore();

  function handlePath(c) {
    c.beginPath();
    c.moveTo(-4, 151);
    c.bezierCurveTo(-3.4, 178, -4.1, 211, -4, 252);
    c.lineTo(-4.9, 306);
    c.bezierCurveTo(-5, 317, -10.8, 323, -13, 333);
    c.bezierCurveTo(-16.5, 343, -12, 353, -14.7, 365);
    c.bezierCurveTo(-18, 378, -12.3, 388, -14.2, 401);
    c.bezierCurveTo(-16.4, 417, -11.6, 437, -5.7, 447);
    c.quadraticCurveTo(0, 454, 5.7, 447);
    c.bezierCurveTo(11.6, 437, 16.4, 417, 14.2, 401);
    c.bezierCurveTo(12.3, 388, 18, 378, 14.7, 365);
    c.bezierCurveTo(12, 353, 16.5, 343, 13, 333);
    c.bezierCurveTo(10.8, 323, 5, 317, 4.9, 306);
    c.lineTo(4, 252);
    c.bezierCurveTo(4.1, 211, 3.4, 178, 4, 151);
    c.closePath();
  }

  function bowlPath(c) {
    c.beginPath();
    c.moveTo(0, 33);
    c.bezierCurveTo(-8.5, 34, -22, 48.5, -26, 70);
    c.bezierCurveTo(-31, 95, -23.8, 120, -12.6, 142);
    c.bezierCurveTo(-7.6, 152, -5, 159, -4, 165);
    c.lineTo(4, 165);
    c.bezierCurveTo(5, 159, 7.6, 152, 12.6, 142);
    c.bezierCurveTo(23.8, 120, 31, 95, 26, 70);
    c.bezierCurveTo(22, 48.5, 8.5, 34, 0, 33);
    c.closePath();
  }

  function innerBowlPath(c) {
    c.beginPath();
    c.moveTo(0, 38);
    c.bezierCurveTo(-7.4, 39, -19.2, 52, -22.2, 72);
    c.bezierCurveTo(-26.2, 94, -19.7, 116, -9.8, 136);
    c.bezierCurveTo(-5.7, 144, -2.4, 149.5, 0, 152);
    c.bezierCurveTo(2.4, 149.5, 5.7, 144, 9.8, 136);
    c.bezierCurveTo(19.7, 116, 26.2, 94, 22.2, 72);
    c.bezierCurveTo(19.2, 52, 7.4, 39, 0, 38);
    c.closePath();
  }

  function makeSpoon(seed) {
    const sp = document.createElement("canvas");
    sp.width = 224;
    sp.height = 960;
    const c = sp.getContext("2d");
    const r = randomGenerator(seed);
    c.scale(2, 2);
    c.translate(56, 0);
    c.lineCap = "round";
    c.lineJoin = "round";

    function engraved(path, width = 0.62, darkness = 0.72) {
      c.save();
      c.strokeStyle = `rgba(39,42,47,${darkness})`;
      c.lineWidth = width;
      path();
      c.stroke();
      c.translate(-0.3, -0.34);
      c.strokeStyle = "rgba(255,253,242,.66)";
      c.lineWidth = Math.max(0.25, width * 0.48);
      path();
      c.stroke();
      c.restore();
    }

    // Handle and slender shank.
    handlePath(c);
    const metal = c.createLinearGradient(-18, 0, 18, 0);
    metal.addColorStop(0, "#484b51");
    metal.addColorStop(0.07, "#85888b");
    metal.addColorStop(0.16, "#d6d6d1");
    metal.addColorStop(0.25, "#f8f6ed");
    metal.addColorStop(0.35, "#b5b7b6");
    metal.addColorStop(0.49, "#777b80");
    metal.addColorStop(0.61, "#d3d5d3");
    metal.addColorStop(0.72, "#f4f2e9");
    metal.addColorStop(0.84, "#a2a4a5");
    metal.addColorStop(0.94, "#686b70");
    metal.addColorStop(1, "#3e4249");
    c.fillStyle = metal;
    c.fill();
    c.strokeStyle = "#393d43";
    c.lineWidth = 0.85;
    c.stroke();
    c.strokeStyle = "rgba(255,255,247,.52)";
    c.lineWidth = 0.35;
    c.stroke();

    c.save();
    handlePath(c);
    c.clip();

    const age = c.createLinearGradient(0, 155, 0, 452);
    age.addColorStop(0, "rgba(91,80,64,.03)");
    age.addColorStop(0.48, "rgba(255,255,255,.025)");
    age.addColorStop(0.72, "rgba(78,67,52,.10)");
    age.addColorStop(1, "rgba(43,43,45,.12)");
    c.fillStyle = age;
    c.fillRect(-20, 150, 40, 305);

    // A long polished ridge on the shank.
    let ridge = c.createLinearGradient(-3, 0, 3, 0);
    ridge.addColorStop(0, "rgba(255,255,255,0)");
    ridge.addColorStop(0.46, "rgba(255,255,250,.42)");
    ridge.addColorStop(0.62, "rgba(255,255,255,.06)");
    ridge.addColorStop(1, "rgba(0,0,0,.12)");
    c.fillStyle = ridge;
    c.fillRect(-3.2, 163, 6.4, 154);

    engraved(() => {
      c.beginPath();
      c.moveTo(-2.6, 169);
      c.bezierCurveTo(-2.1, 210, -2.9, 264, -2.8, 310);
    }, 0.4, 0.45);
    engraved(() => {
      c.beginPath();
      c.moveTo(2.5, 169);
      c.bezierCurveTo(2.1, 213, 2.8, 266, 2.7, 310);
    }, 0.36, 0.4);

    // Recessed cartouche on the ornate terminal.
    c.beginPath();
    c.moveTo(0, 320);
    c.bezierCurveTo(-4.5, 332, -8.2, 347, -8.3, 365);
    c.bezierCurveTo(-10.2, 387, -8.5, 420, -4.7, 437);
    c.quadraticCurveTo(0, 444, 4.7, 437);
    c.bezierCurveTo(8.5, 420, 10.2, 387, 8.3, 365);
    c.bezierCurveTo(8.2, 347, 4.5, 332, 0, 320);
    c.closePath();
    const panel = c.createLinearGradient(-10, 0, 10, 0);
    panel.addColorStop(0, "rgba(39,43,49,.22)");
    panel.addColorStop(0.35, "rgba(238,237,226,.08)");
    panel.addColorStop(0.62, "rgba(41,45,50,.18)");
    panel.addColorStop(1, "rgba(246,243,230,.12)");
    c.fillStyle = panel;
    c.fill();

    // Edge scrollwork following the silhouette.
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      engraved(() => {
        c.beginPath();
        c.moveTo(4.8, 316);
        c.bezierCurveTo(11.5, 326, 10.8, 337, 11.2, 347);
        c.bezierCurveTo(12, 360, 10.5, 369, 11.3, 381);
        c.bezierCurveTo(12.3, 398, 10.3, 424, 5.1, 441);
      }, 0.72);
      engraved(() => {
        c.beginPath();
        c.moveTo(7.1, 321);
        c.bezierCurveTo(13.3, 333, 12, 343, 12.4, 354);
        c.bezierCurveTo(13.2, 374, 12.4, 398, 10.2, 417);
      }, 0.37, 0.55);

      engraved(() => {
        c.beginPath();
        c.moveTo(0, 319);
        c.bezierCurveTo(3, 326, 11.8, 322, 12.4, 331);
        c.bezierCurveTo(13.2, 339, 5.4, 343, 3.7, 337);
        c.bezierCurveTo(2.5, 332, 8, 330, 8.7, 334);
      }, 0.72);

      engraved(() => {
        c.beginPath();
        c.moveTo(1, 346);
        c.bezierCurveTo(9, 340, 12.4, 350, 8.8, 355);
        c.bezierCurveTo(5.5, 359, 2.8, 353, 6.1, 351);
      }, 0.58);

      engraved(() => {
        c.beginPath();
        c.moveTo(1.2, 427);
        c.bezierCurveTo(8.7, 432, 10.5, 423, 7.6, 419);
        c.bezierCurveTo(4.4, 415, 2.8, 421, 5.8, 422);
      }, 0.58);
      c.restore();
    }

    // Crown-like floral flourish at the shoulder.
    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      engraved(() => {
        c.beginPath();
        c.moveTo(0, 351);
        c.bezierCurveTo(1, 342, 7.8, 341, 7.1, 334);
        c.bezierCurveTo(3.4, 334, 0.7, 340, 0, 351);
        c.closePath();
      }, 0.55);
      c.restore();
    }
    engraved(() => {
      c.beginPath();
      c.moveTo(0, 351);
      c.bezierCurveTo(-3.5, 343, -2.7, 334, 0, 329);
      c.bezierCurveTo(2.7, 334, 3.5, 343, 0, 351);
      c.closePath();
    }, 0.55);

    // Central Ambassador-style flower, with individually cut petals.
    for (let i = 0; i < 8; i++) {
      c.save();
      c.translate(0, 390);
      c.rotate(i * Math.PI / 4);
      engraved(() => {
        c.beginPath();
        c.moveTo(0, -1.5);
        c.bezierCurveTo(-3.9, -4.8, -3.3, -10.4, 0, -12.7);
        c.bezierCurveTo(3.3, -10.4, 3.9, -4.8, 0, -1.5);
        c.closePath();
      }, 0.56);
      engraved(() => {
        c.beginPath();
        c.moveTo(0, -3);
        c.lineTo(0, -10.1);
      }, 0.3, 0.45);
      c.restore();
    }
    c.beginPath();
    c.arc(0, 390, 3.25, 0, Math.PI * 2);
    c.fillStyle = "rgba(61,64,67,.35)";
    c.fill();
    c.strokeStyle = "rgba(249,246,234,.8)";
    c.lineWidth = 0.65;
    c.stroke();
    c.beginPath();
    c.arc(-0.6, 389.3, 1.15, 0, Math.PI * 2);
    c.fillStyle = "rgba(244,241,228,.72)";
    c.fill();

    // Stem, acanthus leaves and a small lower blossom.
    engraved(() => {
      c.beginPath();
      c.moveTo(0, 403);
      c.bezierCurveTo(-1.8, 413, 1.5, 424, 0, 437);
    }, 0.68);

    for (const side of [-1, 1]) {
      c.save();
      c.scale(side, 1);
      engraved(() => {
        c.beginPath();
        c.moveTo(0, 410);
        c.bezierCurveTo(7.7, 403, 9.3, 410, 5.4, 416);
        c.bezierCurveTo(2.8, 417, 1.3, 413, 0, 410);
        c.closePath();
      }, 0.57);
      engraved(() => {
        c.beginPath();
        c.moveTo(1, 411);
        c.lineTo(6.5, 411.5);
      }, 0.3, 0.5);
      engraved(() => {
        c.beginPath();
        c.moveTo(0, 423);
        c.bezierCurveTo(6.2, 417, 8, 424, 4.1, 429);
        c.bezierCurveTo(2.1, 429, 0.8, 426, 0, 423);
        c.closePath();
      }, 0.52);
      c.restore();
    }

    engraved(() => {
      c.beginPath();
      c.moveTo(0, 432);
      c.bezierCurveTo(-4.5, 429, -4.6, 437, 0, 440);
      c.bezierCurveTo(4.6, 437, 4.5, 429, 0, 432);
      c.closePath();
    }, 0.55);

    // Tiny beaded border and hand-cut bright points.
    for (const side of [-1, 1]) {
      for (let y = 363; y <= 425; y += 5.1) {
        const x = side * (10.4 + 0.7 * Math.sin((y - 360) / 13));
        c.beginPath();
        c.arc(x + 0.25, y + 0.3, 0.72, 0, Math.PI * 2);
        c.fillStyle = "rgba(42,45,49,.57)";
        c.fill();
        c.beginPath();
        c.arc(x, y, 0.5, 0, Math.PI * 2);
        c.fillStyle = "rgba(249,246,235,.8)";
        c.fill();
      }
    }

    // Minute maker's stamp along the shank.
    c.save();
    c.translate(0.75, 301);
    c.rotate(-Math.PI / 2);
    c.font = "2.55px Georgia,serif";
    c.textBaseline = "middle";
    c.fillStyle = "rgba(40,43,47,.62)";
    c.fillText("1847 ROGERS BROS.", 0, 0);
    c.fillStyle = "rgba(255,255,247,.25)";
    c.fillText("1847 ROGERS BROS.", -0.18, -0.2);
    c.restore();

    // Hairline wear and traces of old tarnish.
    for (let i = 0; i < 85; i++) {
      const x = (r() - 0.5) * 29;
      const y = 165 + r() * 281;
      c.strokeStyle = r() > 0.35
        ? `rgba(255,255,245,${0.025 + r() * 0.055})`
        : `rgba(50,43,36,${0.025 + r() * 0.045})`;
      c.lineWidth = 0.18 + r() * 0.22;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + (r() - 0.5) * 1.8, y + 1 + r() * 5);
      c.stroke();
    }
    c.restore();

    // Bowl: rolled rim, concave reflective well, and room reflections.
    bowlPath(c);
    const bowlMetal = c.createLinearGradient(-29, 0, 29, 0);
    bowlMetal.addColorStop(0, "#4c5057");
    bowlMetal.addColorStop(0.055, "#a2a5a6");
    bowlMetal.addColorStop(0.13, "#eeeeE8");
    bowlMetal.addColorStop(0.23, "#faf9f0");
    bowlMetal.addColorStop(0.34, "#b8bbb9");
    bowlMetal.addColorStop(0.48, "#777c83");
    bowlMetal.addColorStop(0.60, "#444a53");
    bowlMetal.addColorStop(0.72, "#b4b8b8");
    bowlMetal.addColorStop(0.84, "#f3f2e9");
    bowlMetal.addColorStop(0.93, "#b1b3b2");
    bowlMetal.addColorStop(1, "#50545a");
    c.fillStyle = bowlMetal;
    c.fill();
    c.strokeStyle = "#40444b";
    c.lineWidth = 0.9;
    c.stroke();

    innerBowlPath(c);
    const well = c.createLinearGradient(-25, 45, 25, 125);
    well.addColorStop(0, "#c9cbca");
    well.addColorStop(0.16, "#f4f3eb");
    well.addColorStop(0.31, "#a9adae");
    well.addColorStop(0.49, "#747a82");
    well.addColorStop(0.64, "#4d545e");
    well.addColorStop(0.78, "#b9bcba");
    well.addColorStop(0.91, "#e5e5de");
    well.addColorStop(1, "#8b8f92");
    c.fillStyle = well;
    c.fill();

    c.save();
    innerBowlPath(c);
    c.clip();

    let bowlLight = c.createRadialGradient(-8, 65, 2, -5, 82, 61);
    bowlLight.addColorStop(0, "rgba(255,255,248,.67)");
    bowlLight.addColorStop(0.22, "rgba(255,255,250,.22)");
    bowlLight.addColorStop(0.55, "rgba(255,255,255,0)");
    bowlLight.addColorStop(0.82, "rgba(27,32,40,.13)");
    bowlLight.addColorStop(1, "rgba(20,25,32,.28)");
    c.fillStyle = bowlLight;
    c.fillRect(-29, 34, 58, 125);

    // Dark velvet reflected in the lower curve.
    c.beginPath();
    c.moveTo(-23, 103);
    c.bezierCurveTo(-11, 115, 10, 119, 23, 102);
    c.bezierCurveTo(19, 124, 9, 143, 0, 153);
    c.bezierCurveTo(-9, 143, -19, 124, -23, 103);
    c.closePath();
    const lowerReflection = c.createLinearGradient(0, 103, 0, 153);
    lowerReflection.addColorStop(0, "rgba(30,35,43,.16)");
    lowerReflection.addColorStop(0.34, "rgba(28,32,40,.53)");
    lowerReflection.addColorStop(0.72, "rgba(68,72,77,.31)");
    lowerReflection.addColorStop(1, "rgba(223,222,211,.22)");
    c.fillStyle = lowerReflection;
    c.fill();

    // Soft window-like reflection on the left of the bowl.
    c.filter = "blur(1.1px)";
    c.beginPath();
    c.moveTo(-15, 48);
    c.bezierCurveTo(-24, 67, -21, 91, -14, 105);
    c.bezierCurveTo(-11, 91, -8, 65, -4, 43);
    c.closePath();
    const windowReflection = c.createLinearGradient(-22, 0, -5, 0);
    windowReflection.addColorStop(0, "rgba(255,255,250,0)");
    windowReflection.addColorStop(0.5, "rgba(255,255,249,.34)");
    windowReflection.addColorStop(1, "rgba(255,255,255,0)");
    c.fillStyle = windowReflection;
    c.fill();
    c.filter = "none";

    c.beginPath();
    c.moveTo(8, 42);
    c.bezierCurveTo(19, 57, 23, 78, 18, 96);
    c.strokeStyle = "rgba(255,255,247,.24)";
    c.lineWidth = 2.1;
    c.stroke();

    for (let i = 0; i < 105; i++) {
      const x = (r() - 0.5) * 46;
      const y = 43 + r() * 102;
      c.strokeStyle = r() > 0.45
        ? `rgba(255,255,248,${0.025 + r() * 0.06})`
        : `rgba(39,43,48,${0.018 + r() * 0.045})`;
      c.lineWidth = 0.16 + r() * 0.18;
      c.beginPath();
      c.moveTo(x, y);
      c.quadraticCurveTo(x + 0.7, y + 1.4, x + (r() - 0.5) * 2.5, y + 2 + r() * 4);
      c.stroke();
    }
    c.restore();

    innerBowlPath(c);
    c.strokeStyle = "rgba(41,45,51,.43)";
    c.lineWidth = 0.7;
    c.stroke();

    bowlPath(c);
    const rim = c.createLinearGradient(-27, 35, 27, 150);
    rim.addColorStop(0, "#f8f7ef");
    rim.addColorStop(0.23, "#a2a6a8");
    rim.addColorStop(0.48, "#f4f3ec");
    rim.addColorStop(0.72, "#71767c");
    rim.addColorStop(1, "#e7e5dc");
    c.strokeStyle = rim;
    c.lineWidth = 1.35;
    c.stroke();

    c.beginPath();
    c.moveTo(-1.5, 34.8);
    c.bezierCurveTo(-13, 39, -23, 54, -25.3, 72);
    c.bezierCurveTo(-27.2, 86, -25.3, 99, -22.6, 109);
    c.strokeStyle = "rgba(255,255,249,.82)";
    c.lineWidth = 0.85;
    c.stroke();

    c.beginPath();
    c.moveTo(2, 35.2);
    c.bezierCurveTo(13.5, 40, 22.3, 53, 25, 69);
    c.strokeStyle = "rgba(255,255,248,.48)";
    c.lineWidth = 0.55;
    c.stroke();

    // Polished junction below the bowl.
    const neck = c.createLinearGradient(-5, 0, 5, 0);
    neck.addColorStop(0, "#656970");
    neck.addColorStop(0.34, "#eeeeE8");
    neck.addColorStop(0.58, "#a5a8a9");
    neck.addColorStop(1, "#51565e");
    c.beginPath();
    c.moveTo(-4, 151);
    c.quadraticCurveTo(0, 158, 4, 151);
    c.lineTo(3.8, 171);
    c.quadraticCurveTo(0, 174, -3.8, 171);
    c.closePath();
    c.fillStyle = neck;
    c.fill();
    c.strokeStyle = "rgba(51,54,59,.5)";
    c.lineWidth = 0.4;
    c.stroke();

    return sp;
  }

  const positions = [62, 139, 216, 293, 370, 447];
  const angles = [-0.022, 0.008, -0.006, 0.009, -0.008, 0.018];
  const heights = [1, 3, 0, 4, 1, 3];

  for (let i = 0; i < 6; i++) {
    const spoon = makeSpoon(9200 + i * 137);
    ctx.save();
    ctx.translate(positions[i], 239 + heights[i]);
    ctx.rotate(angles[i]);
    ctx.shadowColor = "rgba(0,0,0,.76)";
    ctx.shadowBlur = 8;
    ctx.shadowOffsetX = 3.2;
    ctx.shadowOffsetY = 5.5;
    ctx.drawImage(spoon, -56, -239, 112, 480);
    ctx.restore();

    // A faint, close contact shadow anchors each piece in the velvet pile.
    ctx.save();
    ctx.translate(positions[i] + 0.8, 239 + heights[i] + 1.4);
    ctx.rotate(angles[i]);
    ctx.globalAlpha = 0.17;
    ctx.filter = "blur(1.7px)";
    ctx.drawImage(spoon, -56, -239, 112, 480);
    ctx.restore();
  }

  const finalVignette = ctx.createRadialGradient(256, 218, 150, 256, 256, 386);
  finalVignette.addColorStop(0, "rgba(0,0,0,0)");
  finalVignette.addColorStop(0.67, "rgba(0,0,0,.025)");
  finalVignette.addColorStop(1, "rgba(0,0,0,.38)");
  ctx.fillStyle = finalVignette;
  ctx.fillRect(0, 0, 512, 512);
}