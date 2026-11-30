async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.replaceChildren(canvas);
  stage.style.cssText += ";overflow:hidden;background:#c9d7d5";
  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 15731;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const gradient = (x, y, x2, y2, stops) => {
    const g = ctx.createLinearGradient(x, y, x2, y2);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fillStyle = fill;
    ctx.fill();
  };
  function path(points, fill, stroke, width = 1) {
    ctx.beginPath();
    points(ctx);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  }
  function shadow(x, y, rx, ry, opacity = .25) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, .1, 0, 0, 1);
    g.addColorStop(0, `rgba(25,29,20,${opacity})`);
    g.addColorStop(1, "rgba(25,29,20,0)");
    ellipse(0, 0, 1, 1, g);
    ctx.restore();
  }

  ctx.fillStyle = gradient(0, 0, 0, 155, [[0, "#91b8c9"], [.65, "#d5e2df"], [1, "#eff0d8"]]);
  ctx.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 26; i++) {
    const x = rand() * 580 - 30, y = 20 + rand() * 52;
    shadow(x, y, 30 + rand() * 45, 4 + rand() * 9, 0);
    ellipse(x, y, 25 + rand() * 45, 3 + rand() * 8, "rgba(255,255,255,.12)");
  }
  path(p => {
    p.moveTo(0, 113);
    p.bezierCurveTo(65, 62, 115, 96, 172, 80);
    p.bezierCurveTo(248, 49, 305, 97, 372, 81);
    p.bezierCurveTo(433, 62, 476, 74, 512, 91);
    p.lineTo(512, 180); p.lineTo(0, 180); p.closePath();
  }, "#8daba0");
  path(p => {
    p.moveTo(0, 123);
    p.bezierCurveTo(97, 88, 169, 119, 238, 101);
    p.bezierCurveTo(336, 83, 411, 109, 512, 98);
    p.lineTo(512, 180); p.lineTo(0, 180); p.closePath();
  }, "#6f8d71");
  for (let i = 0; i < 150; i++) {
    const x = rand() * 512, y = 102 + rand() * 24;
    ellipse(x, y, 4 + rand() * 10, 7 + rand() * 11, `rgba(60,89,59,${.12 + rand() * .22})`);
  }

  ctx.fillStyle = gradient(0, 112, 0, 512, [[0, "#87946d"], [.4, "#899667"], [1, "#a0a172"]]);
  ctx.fillRect(0, 127, 512, 385);
  path(p => {
    p.moveTo(291, 115); p.lineTo(512, 115); p.lineTo(512, 512);
    p.lineTo(274, 512); p.bezierCurveTo(268, 370, 283, 227, 291, 115);
  }, gradient(290, 110, 470, 512, [[0, "#a9aba1"], [.5, "#b6b7ac"], [1, "#c3c0b2"]]));
  path(p => {
    p.moveTo(289, 118); p.bezierCurveTo(277, 263, 269, 400, 274, 512);
  }, null, "#d5cfb8", 4);

  for (let i = 0; i < 11500; i++) {
    const x = rand() * 512, y = 127 + rand() * 385;
    if (x > 285 - (y - 127) * .03) {
      ctx.fillStyle = rand() > .5 ? "rgba(255,255,246,.09)" : "rgba(57,57,44,.065)";
      ctx.fillRect(x, y, .5 + rand(), .4 + rand() * .6);
    } else {
      const colors = ["#b9b384", "#788758", "#69774d", "#a7ac75", "#c1ba85"];
      ctx.strokeStyle = colors[Math.floor(rand() * colors.length)];
      ctx.globalAlpha = .25 + rand() * .32;
      ctx.lineWidth = .45;
      ctx.beginPath(); ctx.moveTo(x, y);
      ctx.lineTo(x + (rand() - .5) * 3, y - 1 - rand() * (1 + y / 130));
      ctx.stroke();
    }
  }
  ctx.globalAlpha = 1;

  function bear(x, y, scale, tone) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    shadow(3, 6, 50, 11, .34);

    const dark = tone ? "#392c23" : "#30271f";
    const mid = tone ? "#77583b" : "#65503a";
    const light = tone ? "#a28257" : "#8c7754";

    function furShape(draw, fill, n, bounds, direction = 1) {
      ctx.save();
      path(draw, fill);
      ctx.clip();
      for (let i = 0; i < n; i++) {
        const fx = bounds[0] + rand() * bounds[2], fy = bounds[1] + rand() * bounds[3];
        const v = rand();
        ctx.strokeStyle = v < .32 ? "rgba(20,16,12,.24)" : v < .72 ? "rgba(201,173,124,.24)" : "rgba(232,206,153,.19)";
        ctx.lineWidth = .35 + rand() * .45;
        ctx.beginPath();
        ctx.moveTo(fx, fy);
        ctx.quadraticCurveTo(fx + 1.1, fy + 1.2, fx + (rand() * 2.5 - .3) * direction, fy + 1.6 + rand() * 3.1);
        ctx.stroke();
      }
      ctx.restore();
    }
    const leg = (lx, top, bottom, col) => furShape(p => {
      p.moveTo(lx - 7, top);
      p.bezierCurveTo(lx - 8, top + 14, lx - 6, bottom - 6, lx - 8, bottom - 2);
      p.quadraticCurveTo(lx - 8, bottom + 3, lx + 10, bottom + 2);
      p.quadraticCurveTo(lx + 15, bottom - 1, lx + 7, bottom - 5);
      p.lineTo(lx + 6, top); p.closePath();
    }, col, 135, [lx - 10, top, 26, bottom - top + 4]);
    leg(-18, -28, 1, dark);
    leg(25, -29, 0, dark);
    furShape(p => {
      p.moveTo(-37, -24);
      p.bezierCurveTo(-42, -43, -30, -54, -11, -52);
      p.bezierCurveTo(0, -59, 15, -58, 24, -48);
      p.bezierCurveTo(34, -42, 34, -24, 24, -17);
      p.bezierCurveTo(8, -9, -18, -10, -30, -17);
      p.quadraticCurveTo(-38, -19, -37, -24);
    }, gradient(0, -59, 6, -10, [[0, light], [.37, mid], [1, dark]]), 1400, [-42, -60, 79, 53]);
    leg(-29, -28, 6, gradient(-34, -20, -20, 8, [[0, mid], [1, dark]]));
    leg(14, -28, 7, gradient(9, -20, 24, 7, [[0, mid], [1, dark]]));
    for (const lx of [-29, 14]) {
      for (let j = 0; j < 3; j++) {
        path(p => { p.moveTo(lx + 5 + j * 2.4, 6); p.lineTo(lx + 6 + j * 2.4, 7.7); }, null, "#b1a18a", .7);
      }
    }
    ellipse(24, -53, 6.1, 7, dark);
    ellipse(24, -53, 3.5, 4.5, "#957552");
    ellipse(39, -51, 5.2, 6.2, dark);
    furShape(p => {
      p.moveTo(17, -45);
      p.bezierCurveTo(17, -59, 36, -59, 44, -47);
      p.bezierCurveTo(51, -41, 49, -27, 39, -25);
      p.bezierCurveTo(27, -23, 17, -31, 17, -45);
    }, gradient(22, -55, 44, -24, [[0, light], [.45, mid], [1, dark]]), 490, [17, -58, 35, 36]);
    furShape(p => {
      p.moveTo(36, -39);
      p.quadraticCurveTo(44, -42, 52, -35);
      p.quadraticCurveTo(57, -31, 49, -28);
      p.quadraticCurveTo(39, -26, 34, -32);
      p.closePath();
    }, gradient(36, -39, 44, -27, [[0, "#a38a65"], [1, "#766246"]]), 115, [33, -41, 23, 15]);
    ellipse(51, -34, 4.5, 3, "#201e19");
    ellipse(51, -35, 2.2, .65, "#666153");
    path(p => { p.moveTo(50, -31); p.quadraticCurveTo(45, -27, 39, -30); }, null, "#32291f", .8);
    ellipse(37.3, -43, 2, 1.7, "#171711");
    ellipse(37.8, -43.5, .55, .5, "#e6d8b5");
    path(p => { p.moveTo(33.5, -45.6); p.quadraticCurveTo(37, -47, 40, -45); }, null, light, 1);
    ctx.restore();
  }

  function car(x, y, scale = 1) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(scale, scale);
    shadow(0, 8, 95, 14, .34);
    const wheel = (wx, wy) => {
      ellipse(wx, wy, 14.4, 16.2, "#24272a");
      ellipse(wx + 1, wy, 11.4, 12.7, "#11191e");
      ellipse(wx + 1, wy, 8.4, 9.2, gradient(wx - 8, wy - 9, wx + 8, wy + 9, [[0, "#d9e0df"], [.45, "#6f7b83"], [1, "#b5bec2"]]));
      ellipse(wx + 1, wy, 6.5, 7.3, "#38424b");
      for (let j = 0; j < 5; j++) {
        const a = j * Math.PI * 2 / 5;
        path(p => { p.moveTo(wx + 1, wy); p.lineTo(wx + 1 + Math.cos(a) * 7, wy + Math.sin(a) * 8); }, null, "#bcc6ca", 2);
      }
      ellipse(wx + 1, wy, 2.3, 2.5, "#cdd3d3");
      path(p => { p.ellipse(wx, wy, 12.7, 14.4, 0, Math.PI * 1.1, Math.PI * 1.9); }, null, "#4f5355", .8);
    };
    wheel(-55, 0); wheel(55, 0);
    path(p => {
      p.moveTo(-85, -22);
      p.quadraticCurveTo(-81, -30, -65, -32);
      p.lineTo(-44, -50);
      p.quadraticCurveTo(-38, -55, -24, -55);
      p.lineTo(18, -54);
      p.quadraticCurveTo(29, -52, 47, -33);
      p.lineTo(75, -27);
      p.quadraticCurveTo(86, -23, 88, -15);
      p.lineTo(87, 1);
      p.quadraticCurveTo(76, 5, 70, 5);
      p.bezierCurveTo(71, -20, 40, -22, 40, 4);
      p.lineTo(-39, 4);
      p.bezierCurveTo(-40, -21, -70, -22, -71, 3);
      p.lineTo(-83, 0);
      p.quadraticCurveTo(-89, -7, -85, -22);
      p.closePath();
    }, gradient(0, -55, 0, 5, [[0, "#f9bed1"], [.28, "#ee9ebd"], [.48, "#f8adc9"], [.6, "#e88bb1"], [.83, "#ce6392"], [1, "#a84673"]]), "#9e5c78", .65);
    path(p => {
      p.moveTo(-59, -32); p.lineTo(-39, -48);
      p.quadraticCurveTo(-36, -50, -27, -50);
      p.lineTo(-12, -50); p.lineTo(-12, -32); p.closePath();
    }, gradient(0, -50, 0, -30, [[0, "#67848e"], [.55, "#364f5a"], [1, "#20333d"]]), "#b26e8d", 1);
    path(p => {
      p.moveTo(-7, -50); p.lineTo(16, -49);
      p.quadraticCurveTo(23, -47, 38, -33);
      p.lineTo(-7, -32); p.closePath();
    }, gradient(0, -51, 15, -29, [[0, "#9eb9c2"], [.4, "#4c6876"], [1, "#233844"]]), "#ae6887", 1);
    path(p => {
      p.moveTo(21, -49); p.lineTo(28, -47); p.lineTo(48, -32);
      p.lineTo(41, -33); p.closePath();
    }, "#6f8d99");
    path(p => {
      p.moveTo(-52, -34); p.lineTo(-33, -48); p.lineTo(-23, -48); p.lineTo(-41, -34);
      p.closePath();
    }, "rgba(208,226,231,.22)");
    path(p => { p.moveTo(-4, -48); p.lineTo(14, -48); p.lineTo(32, -35); }, null, "rgba(225,240,242,.35)", 1.1);
    path(p => { p.moveTo(-10, -29); p.lineTo(-10, -4); p.lineTo(34, -4); p.lineTo(35, -27); }, null, "rgba(123,50,82,.55)", .65);
    path(p => { p.moveTo(-59, -28); p.lineTo(-65, -19); }, null, "#ba6389", .6);
    path(p => { p.moveTo(-76, -26); p.quadraticCurveTo(-18, -28, 42, -27); p.lineTo(76, -21); }, null, "#ffcade", 1.3);
    path(p => { p.moveTo(-34, 0); p.lineTo(35, 0); }, null, "#f6a3c0", 1);
    path(p => {
      p.moveTo(45, -29); p.lineTo(73, -25); p.lineTo(80, -21);
      p.lineTo(50, -23); p.closePath();
    }, "rgba(255,211,226,.5)");
    for (const hx of [-24, 25]) {
      path(p => { p.moveTo(hx - 4, -24); p.lineTo(hx + 3, -24); }, null, "#a9547d", 2.5);
      path(p => { p.moveTo(hx - 4, -24.5); p.lineTo(hx + 3, -24.5); }, null, "#edc1ce", 1);
    }
    ellipse(37, -31, 6.2, 3.4, "#df85a8");
    path(p => { p.moveTo(34, -33); p.lineTo(40, -32); }, null, "#ffd0e0", 1);
    path(p => { p.moveTo(73, -20); p.lineTo(84, -17); p.lineTo(83, -12); p.lineTo(71, -14); p.closePath(); },
      gradient(70, -21, 82, -12, [[0, "#fbfbeb"], [.5, "#d9e5e8"], [1, "#9cb1bd"]]), "#a96b88", .6);
    path(p => { p.moveTo(77, -8); p.lineTo(87, -7); p.lineTo(85, -3); p.lineTo(76, -3); p.closePath(); }, "#3e343d");
    path(p => { p.moveTo(-85, -22); p.lineTo(-80, -23); p.lineTo(-80, -14); p.lineTo(-86, -15); p.closePath(); }, "#a73454");
    path(p => { p.moveTo(-84, -20); p.lineTo(-81, -20); }, null, "#fa797f", 1.5);
    path(p => { p.moveTo(76, 1); p.lineTo(85, 0); }, null, "#deb4c4", 1.2);
    ctx.restore();
  }

  bear(66, 164, .97, 0);
  bear(191, 209, .91, 1);
  bear(64, 260, 1.04, 1);
  bear(189, 305, .98, 0);
  bear(67, 359, 1.06, 0);
  bear(191, 406, 1.00, 1);
  bear(72, 462, 1.11, 1);

  car(388, 170, .99);
  car(387, 268, 1);
  car(385, 366, 1.015);
  car(383, 465, 1.035);

  const vignette = ctx.createRadialGradient(255, 240, 160, 256, 256, 365);
  vignette.addColorStop(0, "rgba(35,42,31,0)");
  vignette.addColorStop(1, "rgba(35,42,31,.16)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
}