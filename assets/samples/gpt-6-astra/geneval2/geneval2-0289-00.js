async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#181124";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);

  let seed = 91273;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const mix = (a, b, t) => a + (b - a) * t;
  const ellipse = (x, y, rx, ry, fill) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = fill; c.fill();
  };
  const grad = (x, y, r, stops) => {
    const g = c.createRadialGradient(x, y, 1, x, y, r);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  };
  const line = (x, y, X, Y, color, width = 1) => {
    c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y);
    c.strokeStyle = color; c.lineWidth = width; c.stroke();
  };

  const bg = c.createLinearGradient(0, 0, 0, 512);
  bg.addColorStop(0, "#100d1d");
  bg.addColorStop(.65, "#342039");
  bg.addColorStop(1, "#17121e");
  c.fillStyle = bg; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 40; i++) {
    const x = rand() * 512;
    c.fillStyle = `rgba(112,64,117,${rand() * .055})`;
    c.fillRect(x, 0, 3 + rand() * 14, 440);
  }
  c.fillStyle = grad(255, 180, 310, [[0, "#79536766"], [1, "#79536700"]]);
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = grad(60, 40, 340, [[0, "#e3ad7060"], [1, "#d8aa6400"]]);
  c.fillRect(0, 0, 512, 512);
  c.fillStyle = grad(470, 100, 270, [[0, "#9973e24a"], [1, "#6853bb00"]]);
  c.fillRect(0, 0, 512, 512);

  const floor = c.createLinearGradient(0, 403, 0, 512);
  floor.addColorStop(0, "#46323c"); floor.addColorStop(1, "#201822");
  c.fillStyle = floor; c.fillRect(0, 425, 512, 87);
  for (let i = 0; i < 100; i++) {
    const y = 426 + rand() * 86;
    line(0, y, 512, y + rand() * 2, `rgba(197,144,118,${rand() * .065})`, .6);
  }
  line(0, 426, 512, 426, "#100e1960", 2);
  for (const x of [146, 365]) {
    c.save();
    c.filter = "blur(12px)";
    ellipse(x, 451, 106, 18, "#080612c9");
    c.restore();
  }

  function furryBody(x, flip) {
    c.save(); c.translate(x, 0); c.scale(flip, 1);
    c.beginPath(); c.moveTo(-53, 337);
    c.bezierCurveTo(-100, 360, -107, 431, -72, 440);
    c.bezierCurveTo(-47, 449, -49, 421, -70, 419);
    c.strokeStyle = "#553174"; c.lineWidth = 13; c.lineCap = "round"; c.stroke();
    ellipse(-69, 419, 14, 10, "#382140");

    ellipse(0, 326, 66, 116, grad(-22, 279, 158, [[0, "#a37bba"], [.47, "#75518e"], [1, "#2b1c40"]]));
    ellipse(-44, 398, 32, 50, grad(-53, 375, 75, [[0, "#9871aa"], [1, "#3e2856"]]));
    ellipse(44, 398, 30, 50, grad(33, 374, 73, [[0, "#9367a9"], [1, "#382342"]]));
    ellipse(-41, 440, 33, 16, grad(-46, 432, 47, [[0, "#b08fc0"], [1, "#513465"]]));
    ellipse(42, 440, 32, 16, grad(34, 433, 45, [[0, "#b08fc0"], [1, "#513465"]]));

    for (let i = 0; i < 3300; i++) {
      const xx = (rand() * 2 - 1) * 64, yy = 237 + rand() * 204;
      if ((xx / 66) ** 2 + ((yy - 326) / 116) ** 2 > 1) continue;
      const length = 3 + rand() * 9;
      line(xx, yy, xx + xx / 35 + rand() * 2, yy + length,
        `rgba(${rand() > .46 ? "199,160,218" : "43,24,65"},${.06 + rand() * .17})`, .45 + rand() * .55);
    }
    for (let side of [-1, 1]) {
      for (let j = 0; j < 3; j++) {
        c.beginPath();
        c.moveTo(side * 41 - 15 + j * 12, 442);
        c.quadraticCurveTo(side * 41 - 14 + j * 12, 447, side * 41 - 11 + j * 12, 450);
        c.strokeStyle = "#3b254b99"; c.lineWidth = 1; c.stroke();
      }
    }
    c.restore();
  }

  furryBody(144, 1);
  furryBody(369, -1);

  function lion(x, y, mirror) {
    c.save(); c.translate(x, y); c.scale(mirror, 1);
    ellipse(0, 5, 91, 108, grad(-25, -32, 136, [[0, "#ab7dc3"], [.36, "#744594"], [.75, "#422651"], [1, "#25162d"]]));
    const colors = ["#533160", "#633977", "#76458c", "#8b58a3", "#9d6db6", "#b286c6", "#48244f", "#6c3c7d"];
    for (let i = 0; i < 11500; i++) {
      const a = rand() * Math.PI * 2;
      const r = .39 + Math.pow(rand(), .65) * .64;
      const rx = 87 * (1 + .045 * Math.sin(a * 9));
      const ry = 102 * (1 + .04 * Math.cos(a * 11));
      const xx = Math.cos(a) * rx * r;
      const yy = Math.sin(a) * ry * r + 5;
      const len = 5 + rand() * 18;
      const dx = Math.cos(a), dy = Math.sin(a);
      let color = colors[Math.floor(rand() * colors.length)];
      c.strokeStyle = color;
      c.globalAlpha = .26 + rand() * .5;
      c.lineWidth = .35 + rand() * .9;
      c.beginPath(); c.moveTo(xx, yy);
      c.bezierCurveTo(xx + dx * len * .35 - dy * 3, yy + dy * len * .35 + dx * 3,
        xx + dx * len * .7 - dy * 2, yy + dy * len * .7 + dx * 2,
        xx + dx * len, yy + dy * len);
      c.stroke();
    }
    c.globalAlpha = 1;

    for (const s of [-1, 1]) {
      ellipse(s * 43, -43, 17, 21, "#9b73b3");
      ellipse(s * 44, -43, 11, 15, "#35233e");
      ellipse(s * 44, -40, 7, 11, "#705078");
      for (let j = 0; j < 85; j++) {
        const a = rand() * Math.PI * 2;
        const xx = s * 43 + Math.cos(a) * 14, yy = -43 + Math.sin(a) * 18;
        line(xx, yy, xx + Math.cos(a) * 4, yy + Math.sin(a) * 5, "#c3a0d088", .6);
      }
    }
    c.beginPath();
    c.moveTo(0, -64);
    c.bezierCurveTo(-35, -65, -54, -38, -49, -7);
    c.bezierCurveTo(-48, 21, -29, 52, 0, 56);
    c.bezierCurveTo(29, 52, 48, 21, 49, -7);
    c.bezierCurveTo(54, -38, 35, -65, 0, -64);
    c.fillStyle = grad(-14, -35, 97, [[0, "#c09ad1"], [.45, "#9a74b1"], [.75, "#76528d"], [1, "#483053"]]);
    c.fill();

    for (let i = 0; i < 2600; i++) {
      const xx = rand() * 96 - 48, yy = rand() * 105 - 59;
      if ((xx / 49) ** 2 + ((yy + 7) / 57) ** 2 > 1) continue;
      line(xx, yy, xx + xx / 32, yy + 2 + rand() * 4,
        rand() > .4 ? "#e0bee02c" : "#39234226", .45);
    }

    for (const s of [-1, 1]) {
      c.save(); c.translate(s * 24, -15); c.rotate(s * -.11);
      ellipse(0, 0, 13, 8, "#4d365e");
      c.beginPath(); c.moveTo(-12, 0);
      c.quadraticCurveTo(0, -9, 12, -1);
      c.quadraticCurveTo(1, 8, -12, 0);
      c.fillStyle = "#211a2a"; c.fill();
      ellipse(0, -.5, 5.8, 5.1, "#d6ac55");
      ellipse(.6, -.5, 2.4, 4.5, "#171220");
      ellipse(-1.8, -2, 1.45, 1.2, "#fff5cf");
      c.beginPath(); c.moveTo(-13, -3); c.quadraticCurveTo(0, -11, 13, -4);
      c.strokeStyle = "#b995cd"; c.lineWidth = 3.7; c.stroke();
      c.beginPath(); c.moveTo(-12, 3); c.quadraticCurveTo(0, 8, 10, 2);
      c.strokeStyle = "#d2b1d180"; c.lineWidth = 1; c.stroke();
      c.restore();
    }

    const noseBridge = c.createLinearGradient(-12, 0, 12, 0);
    noseBridge.addColorStop(0, "#604077"); noseBridge.addColorStop(.5, "#bd94c8"); noseBridge.addColorStop(1, "#78518e");
    c.beginPath(); c.moveTo(-11, -17); c.quadraticCurveTo(-7, 7, -16, 18);
    c.lineTo(16, 18); c.quadraticCurveTo(7, 7, 11, -17); c.closePath();
    c.fillStyle = noseBridge; c.fill();

    ellipse(0, 40, 22, 14, grad(-4, 34, 32, [[0, "#c9afcf"], [1, "#745779"]]));
    ellipse(-15, 27, 23, 18, grad(-20, 20, 36, [[0, "#e0c7df"], [.6, "#bb9ec2"], [1, "#765480"]]));
    ellipse(15, 27, 23, 18, grad(10, 20, 35, [[0, "#dfc7dc"], [.6, "#b799c0"], [1, "#765480"]]));

    c.beginPath(); c.moveTo(-16, 16);
    c.bezierCurveTo(-12, 10, 12, 10, 16, 16);
    c.quadraticCurveTo(11, 25, 0, 28);
    c.quadraticCurveTo(-11, 25, -16, 16);
    c.fillStyle = grad(-5, 13, 27, [[0, "#69475e"], [.5, "#352336"], [1, "#1f1727"]]);
    c.fill();
    c.beginPath(); c.moveTo(-10, 15); c.quadraticCurveTo(0, 12, 10, 15);
    c.strokeStyle = "#be92ac77"; c.lineWidth = 1.2; c.stroke();
    line(0, 27, 0, 37, "#342333", 1.7);
    c.beginPath(); c.moveTo(-18, 38); c.quadraticCurveTo(-9, 44, 0, 37);
    c.quadraticCurveTo(9, 44, 18, 38);
    c.strokeStyle = "#50364e"; c.lineWidth = 1.4; c.stroke();

    for (const s of [-1, 1]) {
      for (let i = 0; i < 19; i++) {
        const xx = s * (7 + rand() * 21), yy = 23 + rand() * 12;
        ellipse(xx, yy, .65, .65, "#63496799");
      }
      for (let i = 0; i < 9; i++) {
        const xx = s * (16 + rand() * 9), yy = 27 + rand() * 11;
        c.beginPath(); c.moveTo(xx, yy);
        c.quadraticCurveTo(s * 42, yy - 8 + i, s * (55 + rand() * 16), yy - 13 + i * 3.2);
        c.strokeStyle = `rgba(235,215,235,${.25 + rand() * .3})`;
        c.lineWidth = .45; c.stroke();
      }
    }
    c.restore();
  }
  lion(144, 167, 1);
  lion(369, 165, -1);

  function guitar(x, y, angle, dark) {
    c.save(); c.translate(x, y); c.rotate(angle);
    c.save(); c.filter = "blur(5px)";
    ellipse(5, 7, 45, 61, "#0a061a99"); c.restore();

    const shape = () => {
      c.beginPath(); c.moveTo(0, -66);
      c.bezierCurveTo(-23, -66, -37, -57, -34, -38);
      c.bezierCurveTo(-32, -22, -19, -23, -29, -9);
      c.bezierCurveTo(-53, 11, -51, 44, -30, 55);
      c.bezierCurveTo(-15, 64, 15, 64, 30, 55);
      c.bezierCurveTo(51, 44, 53, 11, 29, -9);
      c.bezierCurveTo(19, -23, 32, -22, 34, -38);
      c.bezierCurveTo(37, -57, 23, -66, 0, -66);
      c.closePath();
    };
    c.save(); c.translate(3, 3); shape(); c.fillStyle = "#512717"; c.fill(); c.restore();
    shape();
    const wood = c.createLinearGradient(-48, 0, 48, 0);
    wood.addColorStop(0, dark ? "#8f431e" : "#b57432");
    wood.addColorStop(.22, dark ? "#d28b40" : "#eab35e");
    wood.addColorStop(.55, dark ? "#e9b365" : "#f2cc83");
    wood.addColorStop(1, "#a95e27");
    c.fillStyle = wood; c.fill();
    c.strokeStyle = "#e6cda0"; c.lineWidth = 3; c.stroke();
    c.strokeStyle = "#5b371f"; c.lineWidth = .9; c.stroke();

    c.save(); shape(); c.clip();
    for (let i = 0; i < 240; i++) {
      const xx = -48 + rand() * 96;
      c.beginPath(); c.moveTo(xx, -67);
      c.bezierCurveTo(xx + rand() * 2, -20, xx - rand() * 2, 22, xx + rand() * 2, 65);
      c.strokeStyle = `rgba(106,53,20,${.025 + rand() * .11})`;
      c.lineWidth = .25 + rand() * .55; c.stroke();
    }
    c.fillStyle = grad(-21, -29, 98, [[0, "#fff7c133"], [1, "#fff0ab00"]]);
    c.fillRect(-55, -70, 110, 140);
    c.restore();

    ellipse(0, -34, 16.3, 16.3, "#5b3521");
    ellipse(0, -34, 14.8, 14.8, "#e6c890");
    ellipse(0, -34, 13.7, 13.7, "#4d3020");
    ellipse(0, -34, 12.5, 12.5, "#dfbd7b");
    ellipse(0, -34, 11.4, 11.4, "#1b1513");
    c.beginPath(); c.moveTo(16, -45); c.quadraticCurveTo(34, -31, 23, -8);
    c.quadraticCurveTo(14, -4, 9, -12); c.quadraticCurveTo(23, -24, 16, -45);
    c.fillStyle = "#582c22"; c.fill();

    c.fillStyle = "#432a22"; c.fillRect(-7.6, -164, 15.2, 112);
    const neck = c.createLinearGradient(-7, 0, 7, 0);
    neck.addColorStop(0, "#261b1c"); neck.addColorStop(.5, "#583c30"); neck.addColorStop(1, "#281b1b");
    c.fillStyle = neck; c.fillRect(-6.4, -163, 12.8, 111);
    for (let i = 0; i < 18; i++) {
      const yy = -160 + 110 * (1 - Math.pow(.928, i)) / (1 - Math.pow(.928, 18));
      line(-6.6, yy, 6.6, yy, "#c1b7a0", .75);
      if ([3, 5, 7, 9, 12, 15].includes(i)) ellipse(0, yy - 3, 1, 1, "#d1c5a6");
    }
    c.beginPath(); c.moveTo(-7, -162); c.lineTo(-11, -185); c.lineTo(-8, -196);
    c.quadraticCurveTo(0, -200, 8, -196); c.lineTo(11, -185); c.lineTo(7, -162);
    c.closePath(); c.fillStyle = "#754326"; c.fill();
    c.strokeStyle = "#d4a269"; c.lineWidth = 1; c.stroke();
    for (const s of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const yy = -188 + i * 9;
        line(s * 7, yy, s * 13, yy, "#a7a6a0", 2);
        ellipse(s * 14, yy, 3, 2.2, "#d2d1c4");
        ellipse(s * 5, yy, 1.7, 1.7, "#bfb6a0");
      }
    }
    c.fillStyle = "#33211d"; c.fillRect(-18, 24, 36, 8);
    c.fillStyle = "#e9d4ac"; c.fillRect(-11, 25, 22, 2);
    for (let i = 0; i < 6; i++) {
      const xx = -4.4 + i * 1.76;
      line(xx, -171 - (i % 3) * 8, xx, 29, i < 3 ? "#d9cfadbb" : "#f4ebd6b0", .35 + i * .045);
      ellipse(-7.5 + i * 3, 30, .8, .8, "#e2cfaa");
    }
    line(-6.5, -162, 6.5, -162, "#f0dfbb", 2);
    c.restore();
  }
  guitar(158, 382, -.15, false);
  guitar(355, 382, .15, true);

  function paw(x, y, rotation) {
    c.save(); c.translate(x, y); c.rotate(rotation);
    ellipse(0, 0, 15, 24, grad(-6, -9, 40, [[0, "#b997ca"], [.5, "#9268a7"], [1, "#543763"]]));
    for (let i = 0; i < 250; i++) {
      const xx = rand() * 28 - 14, yy = rand() * 44 - 22;
      if ((xx / 15) ** 2 + (yy / 24) ** 2 > 1) continue;
      line(xx, yy, xx + .6, yy + 3 + rand() * 4, rand() > .5 ? "#d4b6dd66" : "#4b2e5b44", .5);
    }
    for (let i = 0; i < 3; i++) {
      c.beginPath(); c.moveTo(-8 + i * 7, 12); c.quadraticCurveTo(-7 + i * 7, 17, -8 + i * 7, 21);
      c.strokeStyle = "#52385e"; c.lineWidth = .8; c.stroke();
    }
    c.restore();
  }
  paw(101, 351, -.55);
  paw(199, 294, .25);
  paw(411, 350, .55);
  paw(313, 293, -.25);

  // Fine photographic grain and gentle corner falloff.
  c.save();
  c.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 33000; i++) {
    const v = rand() > .5 ? 255 : 0;
    c.fillStyle = `rgba(${v},${v},${v},${rand() * .045})`;
    c.fillRect(rand() * 512, rand() * 512, .7, .7);
  }
  c.restore();
  const vignette = c.createRadialGradient(256, 252, 170, 256, 252, 355);
  vignette.addColorStop(0, "#08061200");
  vignette.addColorStop(1, "#08061299");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
}