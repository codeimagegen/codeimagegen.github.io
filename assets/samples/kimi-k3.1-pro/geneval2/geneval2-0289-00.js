async function render(stage) {
  const canvas = document.createElement("canvas");
  const size = 512, dpr = 2;
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.replaceChildren(canvas);
  stage.style.overflow = "hidden";

  const c = canvas.getContext("2d");
  c.scale(dpr, dpr);

  let seed = 918273;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const linear = (x0, y0, x1, y1, stops) => {
    const g = c.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, v]) => g.addColorStop(p, v));
    return g;
  };
  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = c.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([p, v]) => g.addColorStop(p, v));
    return g;
  };
  const ell = (x, y, rx, ry, fill, rot = 0, stroke = null, lw = 1) => {
    c.beginPath();
    c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    if (fill) {
      c.fillStyle = fill;
      c.fill();
    }
    if (stroke) {
      c.strokeStyle = stroke;
      c.lineWidth = lw;
      c.stroke();
    }
  };
  const rr = (x, y, w, h, r) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + w - r, y);
    c.quadraticCurveTo(x + w, y, x + w, y + r);
    c.lineTo(x + w, y + h - r);
    c.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    c.lineTo(x + r, y + h);
    c.quadraticCurveTo(x, y + h, x, y + h - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  };

  // Dim, atmospheric stage.
  c.fillStyle = linear(0, 0, 0, 512, [
    [0, "#111426"], [0.55, "#20283a"], [1, "#11121c"]
  ]);
  c.fillRect(0, 0, 512, 512);

  c.fillStyle = radial(256, 72, 5, 256, 205, 330, [
    [0, "rgba(159,181,209,.25)"],
    [.45, "rgba(91,115,151,.10)"],
    [1, "rgba(4,7,17,0)"]
  ]);
  c.fillRect(0, 0, 512, 440);

  c.save();
  c.globalCompositeOperation = "screen";
  c.fillStyle = linear(0, 0, 0, 400, [
    [0, "rgba(191,204,255,.075)"], [1, "rgba(191,204,255,0)"]
  ]);
  c.beginPath();
  c.moveTo(197, 0); c.lineTo(315, 0); c.lineTo(405, 404); c.lineTo(102, 404);
  c.closePath(); c.fill();
  c.restore();

  c.fillStyle = linear(0, 384, 0, 512, [
    [0, "#222330"], [.18, "#171923"], [1, "#090b12"]
  ]);
  c.fillRect(0, 384, 512, 128);
  c.fillStyle = "rgba(144,154,183,.09)";
  c.fillRect(0, 384, 512, 1);

  for (let i = 0; i < 42; i++) {
    const x = rnd() * 512, y = 45 + rnd() * 320;
    const r = .35 + rnd() * 1.25;
    ell(x, y, r, r, `rgba(211,207,235,${.025 + rnd() * .10})`);
  }

  ell(145, 417, 105, 20, "rgba(0,0,0,.46)");
  ell(367, 417, 105, 20, "rgba(0,0,0,.46)");
  ell(145, 414, 74, 10, "rgba(115,64,146,.10)");
  ell(367, 414, 74, 10, "rgba(101,58,139,.10)");

  function drawGuitar(pal) {
    c.save();
    c.translate(4, -56);
    c.rotate(-0.40);

    // Neck and headstock.
    c.shadowColor = "rgba(0,0,0,.38)";
    c.shadowBlur = 7;
    c.shadowOffsetX = 4;
    c.shadowOffsetY = 5;

    c.beginPath();
    c.moveTo(-8.5, -39);
    c.lineTo(-7, -179);
    c.lineTo(7, -179);
    c.lineTo(8.5, -39);
    c.closePath();
    c.fillStyle = linear(-10, 0, 10, 0, [
      [0, pal.neckDark], [.45, pal.neck], [1, pal.neckDark]
    ]);
    c.fill();

    c.beginPath();
    c.moveTo(-7, -174);
    c.lineTo(-11, -199);
    c.quadraticCurveTo(-10, -207, -5, -209);
    c.lineTo(5, -209);
    c.quadraticCurveTo(10, -207, 11, -199);
    c.lineTo(7, -174);
    c.closePath();
    c.fillStyle = linear(-12, -205, 12, -178, [
      [0, pal.neckDark], [.5, pal.neck], [1, pal.neckDark]
    ]);
    c.fill();
    c.strokeStyle = "rgba(245,215,164,.45)";
    c.lineWidth = 1;
    c.stroke();

    c.shadowColor = "transparent";
    for (const side of [-1, 1]) {
      for (let i = 0; i < 3; i++) {
        const y = -184 - i * 9;
        c.strokeStyle = "#b9b5ae";
        c.lineWidth = 1.4;
        c.beginPath();
        c.moveTo(side * 8, y);
        c.lineTo(side * 14, y + 1);
        c.stroke();
        ell(side * 15, y + 1, 3.1, 2.3,
          linear(side * 12, y, side * 18, y, [[0, "#777a80"], [.5, "#e0ded4"], [1, "#696b70"]]));
      }
    }

    function bodyOutline() {
      c.beginPath();
      c.moveTo(0, -52);
      c.bezierCurveTo(18, -53, 32, -45, 33, -31);
      c.bezierCurveTo(34, -20, 27, -13, 23, -7);
      c.bezierCurveTo(20, -2, 25, 3, 33, 9);
      c.bezierCurveTo(45, 19, 45, 40, 34, 51);
      c.bezierCurveTo(25, 61, 10, 64, 0, 63);
      c.bezierCurveTo(-10, 64, -25, 61, -34, 51);
      c.bezierCurveTo(-45, 40, -45, 19, -33, 9);
      c.bezierCurveTo(-25, 3, -20, -2, -23, -7);
      c.bezierCurveTo(-27, -13, -34, -20, -33, -31);
      c.bezierCurveTo(-32, -45, -18, -53, 0, -52);
      c.closePath();
    }

    bodyOutline();
    c.shadowColor = "rgba(0,0,0,.50)";
    c.shadowBlur = 10;
    c.shadowOffsetX = 5;
    c.shadowOffsetY = 7;
    c.fillStyle = radial(-13, -21, 3, 2, 10, 70, [
      [0, pal.woodLight], [.42, pal.wood], [.78, pal.woodDark], [1, "#3c1c20"]
    ]);
    c.fill();
    c.shadowColor = "transparent";

    c.save();
    bodyOutline();
    c.clip();
    for (let i = 0; i < 19; i++) {
      const y = -52 + i * 6.4;
      c.beginPath();
      c.moveTo(-48, y);
      c.bezierCurveTo(-15, y - 3 + rnd() * 5, 16, y + 4 - rnd() * 6, 48, y - 1);
      c.strokeStyle = i % 2 ? "rgba(73,32,20,.10)" : "rgba(255,230,174,.075)";
      c.lineWidth = .65;
      c.stroke();
    }
    c.fillStyle = linear(-44, 0, 44, 0, [
      [0, "rgba(255,255,255,.02)"],
      [.25, "rgba(255,244,205,.18)"],
      [.39, "rgba(255,255,255,.025)"],
      [1, "rgba(0,0,0,.18)"]
    ]);
    c.fillRect(-48, -56, 96, 124);
    c.restore();

    bodyOutline();
    c.strokeStyle = pal.binding;
    c.lineWidth = 2.1;
    c.stroke();
    bodyOutline();
    c.strokeStyle = "rgba(67,31,28,.65)";
    c.lineWidth = .65;
    c.stroke();

    // Fingerboard and frets.
    c.beginPath();
    c.moveTo(-6.4, -48);
    c.lineTo(-5.5, -177);
    c.lineTo(5.5, -177);
    c.lineTo(6.4, -48);
    c.closePath();
    c.fillStyle = linear(-7, 0, 7, 0, [
      [0, "#21191b"], [.5, "#49312d"], [1, "#171317"]
    ]);
    c.fill();

    for (let i = 0; i < 12; i++) {
      const y = -59 - i * 9.1;
      c.strokeStyle = "rgba(220,215,198,.78)";
      c.lineWidth = .8;
      c.beginPath();
      c.moveTo(-6.1 + i * .035, y);
      c.lineTo(6.1 - i * .035, y);
      c.stroke();
      if ([2, 4, 6, 8].includes(i)) {
        ell(0, y - 4.3, 1.25, 1.25, "rgba(225,216,190,.72)");
      }
    }
    c.fillStyle = "#ddd2b5";
    c.fillRect(-6, -176.5, 12, 2);

    // Rosette and sound hole.
    ell(0, -11, 20, 20, null, 0, "rgba(247,217,160,.78)", 1.4);
    ell(0, -11, 18, 18, null, 0, "rgba(66,31,27,.85)", 2);
    ell(0, -11, 16.3, 16.3, null, 0, "rgba(234,189,118,.75)", 1);
    ell(0, -11, 14.7, 14.7,
      radial(-4, -16, 1, 0, -11, 16, [[0, "#191113"], [.65, "#09080b"], [1, "#020305"]]));
    c.beginPath();
    c.arc(0, -11, 12.8, Math.PI * .08, Math.PI * .92);
    c.strokeStyle = "rgba(255,222,162,.14)";
    c.lineWidth = 1;
    c.stroke();

    // Pickguard.
    c.beginPath();
    c.moveTo(13, -17);
    c.bezierCurveTo(28, -12, 30, 5, 20, 22);
    c.bezierCurveTo(14, 17, 12, 7, 14, -1);
    c.bezierCurveTo(17, -8, 14, -12, 13, -17);
    c.closePath();
    c.fillStyle = "rgba(48,20,29,.72)";
    c.fill();
    c.strokeStyle = "rgba(222,146,105,.22)";
    c.lineWidth = .7;
    c.stroke();

    rr(-21, 32, 42, 10, 3);
    c.fillStyle = linear(0, 32, 0, 42, [[0, "#503128"], [1, "#21171a"]]);
    c.fill();
    c.strokeStyle = "rgba(235,192,134,.25)";
    c.lineWidth = .7;
    c.stroke();
    c.fillStyle = "#e5d5b4";
    c.fillRect(-14, 34.2, 28, 1.4);
    for (let i = 0; i < 6; i++) {
      ell(-7.5 + i * 3, 38.2, .8, .8, "#d9c9aa");
    }

    // Six strings.
    for (let i = 0; i < 6; i++) {
      const xb = -3.75 + i * 1.5;
      const xt = -2.8 + i * 1.12;
      c.beginPath();
      c.moveTo(xb, 35);
      c.lineTo(xt, -199);
      c.strokeStyle = i < 3 ? "rgba(245,225,184,.74)" : "rgba(213,213,205,.72)";
      c.lineWidth = i < 3 ? .55 : .38;
      c.stroke();
    }

    c.beginPath();
    c.moveTo(-26, -40);
    c.bezierCurveTo(-37, -23, -27, -15, -25, -12);
    c.strokeStyle = "rgba(255,244,211,.30)";
    c.lineWidth = 1.3;
    c.stroke();
    c.restore();
  }

  function drawLion(x, y, scale, mirror, pal, guitarPal) {
    c.save();
    c.translate(x, y);
    c.scale(scale * mirror, scale);

    const bodyGradient = linear(-54, -174, 54, -5, [
      [0, pal.bodyDark], [.28, pal.bodyLight], [.56, pal.body], [1, pal.bodyDark]
    ]);

    // Tail behind the body.
    c.save();
    c.lineCap = "round";
    c.beginPath();
    c.moveTo(-39, -70);
    c.bezierCurveTo(-78, -61, -109, -43, -98, -82);
    c.strokeStyle = pal.bodyDark;
    c.lineWidth = 16;
    c.stroke();
    c.beginPath();
    c.moveTo(-40, -72);
    c.bezierCurveTo(-77, -62, -103, -45, -96, -80);
    c.strokeStyle = pal.body;
    c.lineWidth = 10;
    c.stroke();
    ell(-97, -88, 14, 21,
      radial(-102, -98, 1, -97, -88, 23, [[0, pal.maneLight], [.5, pal.maneMid], [1, pal.maneDark]]), -.35);
    for (let i = 0; i < 13; i++) {
      const a = i / 13 * Math.PI * 2;
      c.beginPath();
      c.moveTo(-97 + Math.cos(a) * 6, -88 + Math.sin(a) * 10);
      c.lineTo(-97 + Math.cos(a) * 16, -88 + Math.sin(a) * 23);
      c.strokeStyle = "rgba(218,164,237,.18)";
      c.lineWidth = 1;
      c.stroke();
    }
    c.restore();

    // Seated haunches.
    ell(-37, -48, 39, 49, bodyGradient, -.15, pal.outline, 1.1);
    ell(37, -48, 39, 49, bodyGradient, .15, pal.outline, 1.1);
    ell(-46, -7, 31, 13,
      radial(-53, -13, 1, -46, -7, 34, [[0, pal.bodyLight], [.65, pal.body], [1, pal.bodyDark]]), 0, pal.outline, 1);
    ell(46, -7, 31, 13,
      radial(38, -13, 1, 46, -7, 34, [[0, pal.bodyLight], [.65, pal.body], [1, pal.bodyDark]]), 0, pal.outline, 1);

    // Torso.
    ell(0, -99, 51, 84, bodyGradient, 0, pal.outline, 1.25);
    ell(-3, -105, 30, 67,
      radial(-15, -146, 3, -2, -98, 74, [
        [0, "rgba(211,162,229,.40)"],
        [.55, "rgba(154,96,184,.16)"],
        [1, "rgba(62,26,88,0)"]
      ]));

    c.save();
    c.beginPath();
    c.ellipse(0, -99, 50, 83, 0, 0, Math.PI * 2);
    c.clip();
    for (let i = 0; i < 105; i++) {
      const px = -53 + rnd() * 106;
      const py = -180 + rnd() * 160;
      c.beginPath();
      c.moveTo(px, py);
      c.quadraticCurveTo(px - 2, py + 2.5, px - 1 + rnd() * 3, py + 5 + rnd() * 3);
      c.strokeStyle = rnd() > .45 ? "rgba(231,191,241,.12)" : "rgba(40,15,62,.13)";
      c.lineWidth = .55 + rnd() * .45;
      c.stroke();
    }
    c.restore();

    // Forelegs and broad paws.
    c.lineCap = "round";
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 25, -115);
      c.quadraticCurveTo(side * 29, -66, side * 27, -17);
      c.strokeStyle = pal.bodyDark;
      c.lineWidth = 25;
      c.stroke();
      c.beginPath();
      c.moveTo(side * 23, -113);
      c.quadraticCurveTo(side * 25, -66, side * 25, -18);
      c.strokeStyle = bodyGradient;
      c.lineWidth = 20;
      c.stroke();
      ell(side * 27, -7, 24, 13,
        radial(side * 20, -13, 1, side * 27, -6, 27, [
          [0, pal.bodyLight], [.62, pal.body], [1, pal.bodyDark]
        ]), 0, pal.outline, 1);
      for (let j = -1; j <= 1; j++) {
        c.beginPath();
        c.moveTo(side * 27 + j * 7, -10);
        c.quadraticCurveTo(side * 27 + j * 7 - 1, -4, side * 27 + j * 7, 0);
        c.strokeStyle = "rgba(43,19,60,.52)";
        c.lineWidth = .9;
        c.stroke();
      }
    }

    // Mane's irregular outer silhouette.
    const pts = [];
    const count = 72;
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2;
      const spike = i % 2 === 0 ? 8 + rnd() * 7 : -2 + rnd() * 3;
      const r = 66 + spike;
      pts.push({ x: Math.cos(a) * r, y: -190 + Math.sin(a) * r * 1.04 });
    }
    c.beginPath();
    const firstMid = {
      x: (pts[0].x + pts[count - 1].x) / 2,
      y: (pts[0].y + pts[count - 1].y) / 2
    };
    c.moveTo(firstMid.x, firstMid.y);
    for (let i = 0; i < count; i++) {
      const p = pts[i], n = pts[(i + 1) % count];
      c.quadraticCurveTo(p.x, p.y, (p.x + n.x) / 2, (p.y + n.y) / 2);
    }
    c.closePath();
    c.shadowColor = "rgba(0,0,0,.42)";
    c.shadowBlur = 13;
    c.shadowOffsetY = 6;
    c.fillStyle = radial(-20, -220, 4, 0, -188, 88, [
      [0, pal.maneLight], [.38, pal.maneMid], [.76, pal.maneDark], [1, "#1b102d"]
    ]);
    c.fill();
    c.shadowColor = "transparent";

    // Ears.
    for (const side of [-1, 1]) {
      ell(side * 38, -222, 16, 21, pal.bodyDark, side * .30, pal.outline, 1);
      ell(side * 38, -222, 9.5, 13.5,
        radial(side * 35, -228, 1, side * 38, -221, 15, [
          [0, "#b56caa"], [.55, "#754078"], [1, "#392344"]
        ]), side * .30);
      c.beginPath();
      c.arc(side * 38, -224, 11, Math.PI * 1.08, Math.PI * 1.88);
      c.strokeStyle = "rgba(226,172,226,.28)";
      c.lineWidth = 1.2;
      c.stroke();
    }

    // Layered, tapered mane locks.
    for (let i = 0; i < 34; i++) {
      const a = i / 34 * Math.PI * 2 + (rnd() - .5) * .05;
      const spread = .085 + rnd() * .055;
      const root = 43 + rnd() * 8;
      const tip = 67 + rnd() * 13;
      const x1 = Math.cos(a - spread) * root;
      const y1 = -190 + Math.sin(a - spread) * root * 1.04;
      const x2 = Math.cos(a + spread) * root;
      const y2 = -190 + Math.sin(a + spread) * root * 1.04;
      const tx = Math.cos(a) * tip;
      const ty = -190 + Math.sin(a) * tip * 1.04;
      c.beginPath();
      c.moveTo(x1, y1);
      c.quadraticCurveTo(Math.cos(a - spread * .5) * (tip - 9), -190 + Math.sin(a - spread * .5) * (tip - 9) * 1.04, tx, ty);
      c.quadraticCurveTo(Math.cos(a + spread * .45) * (tip - 13), -190 + Math.sin(a + spread * .45) * (tip - 13) * 1.04, x2, y2);
      c.closePath();
      c.fillStyle = [pal.maneMid, pal.maneDark, pal.maneLight][i % 3];
      c.globalAlpha = i % 3 === 2 ? .25 : .40;
      c.fill();
    }
    c.globalAlpha = 1;

    for (let i = 0; i < 95; i++) {
      const a = rnd() * Math.PI * 2;
      const r1 = 48 + rnd() * 10;
      const r2 = 63 + rnd() * 13;
      c.beginPath();
      c.moveTo(Math.cos(a) * r1, -190 + Math.sin(a) * r1 * 1.04);
      c.quadraticCurveTo(
        Math.cos(a + .025) * ((r1 + r2) / 2),
        -190 + Math.sin(a + .025) * ((r1 + r2) / 2) * 1.04,
        Math.cos(a) * r2,
        -190 + Math.sin(a) * r2 * 1.04
      );
      c.strokeStyle = rnd() > .45 ? "rgba(226,174,241,.16)" : "rgba(20,8,37,.24)";
      c.lineWidth = .5 + rnd() * .65;
      c.stroke();
    }

    // Face.
    c.beginPath();
    c.moveTo(-35, -217);
    c.bezierCurveTo(-20, -231, 20, -231, 35, -217);
    c.bezierCurveTo(45, -201, 43, -175, 32, -153);
    c.bezierCurveTo(23, -136, 12, -132, 0, -132);
    c.bezierCurveTo(-12, -132, -23, -136, -32, -153);
    c.bezierCurveTo(-43, -175, -45, -201, -35, -217);
    c.closePath();
    c.fillStyle = radial(-14, -207, 2, 0, -177, 66, [
      [0, pal.faceLight], [.47, pal.bodyLight], [.78, pal.body], [1, pal.bodyDark]
    ]);
    c.fill();
    c.strokeStyle = pal.outline;
    c.lineWidth = 1.1;
    c.stroke();

    // Forehead planes and cheek fur.
    c.beginPath();
    c.moveTo(0, -222);
    c.bezierCurveTo(-8, -207, -7, -185, 0, -173);
    c.bezierCurveTo(7, -185, 8, -207, 0, -222);
    c.fillStyle = "rgba(220,170,232,.15)";
    c.fill();
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 35, -181);
      c.quadraticCurveTo(side * 43, -169, side * 31, -151);
      c.strokeStyle = "rgba(40,17,57,.25)";
      c.lineWidth = 2;
      c.stroke();
      for (let i = 0; i < 8; i++) {
        const yy = -184 + i * 5;
        c.beginPath();
        c.moveTo(side * (31 + rnd() * 4), yy);
        c.lineTo(side * (39 + rnd() * 5), yy + 3);
        c.strokeStyle = "rgba(230,187,237,.16)";
        c.lineWidth = .7;
        c.stroke();
      }
    }

    // Eyes, lids and brows.
    for (const side of [-1, 1]) {
      c.beginPath();
      c.moveTo(side * 33, -195);
      c.quadraticCurveTo(side * 22, -204, side * 10, -194);
      c.quadraticCurveTo(side * 21, -184, side * 33, -195);
      c.closePath();
      c.fillStyle = "#d7ae52";
      c.fill();
      c.strokeStyle = "#2a1732";
      c.lineWidth = 1.8;
      c.stroke();
      ell(side * 21.5, -194, 3.2, 6.3, "#17131d");
      ell(side * 20.3, -197, 1.25, 1.6, "rgba(255,247,202,.92)");
      c.beginPath();
      c.moveTo(side * 34, -202);
      c.quadraticCurveTo(side * 22, -209, side * 9, -201);
      c.strokeStyle = pal.bodyDark;
      c.lineWidth = 3.2;
      c.lineCap = "round";
      c.stroke();
      c.beginPath();
      c.moveTo(side * 31, -205);
      c.quadraticCurveTo(side * 22, -210, side * 13, -205);
      c.strokeStyle = "rgba(222,174,231,.25)";
      c.lineWidth = 1;
      c.stroke();
    }

    // Muzzle.
    ell(-11.5, -153, 18, 14.5,
      radial(-17, -159, 1, -11, -153, 21, [[0, "#c59acc"], [.65, "#a576b3"], [1, "#775080"]]), -.08);
    ell(11.5, -153, 18, 14.5,
      radial(5, -159, 1, 11, -153, 21, [[0, "#c59acc"], [.65, "#a576b3"], [1, "#775080"]]), .08);
    ell(0, -140, 13, 8, "rgba(174,125,185,.75)");

    c.beginPath();
    c.moveTo(-11, -165);
    c.quadraticCurveTo(0, -171, 11, -165);
    c.lineTo(7, -156);
    c.quadraticCurveTo(0, -150, -7, -156);
    c.closePath();
    c.fillStyle = linear(0, -170, 0, -151, [[0, "#493248"], [.45, "#241b2b"], [1, "#110f19"]]);
    c.fill();
    c.beginPath();
    c.moveTo(-7, -165);
    c.quadraticCurveTo(-1, -168, 5, -165);
    c.strokeStyle = "rgba(231,201,222,.35)";
    c.lineWidth = 1;
    c.stroke();

    c.beginPath();
    c.moveTo(0, -153);
    c.lineTo(0, -145);
    c.moveTo(0, -145);
    c.quadraticCurveTo(-7, -139, -14, -144);
    c.moveTo(0, -145);
    c.quadraticCurveTo(7, -139, 14, -144);
    c.strokeStyle = "#3b243f";
    c.lineWidth = 1.35;
    c.lineCap = "round";
    c.stroke();

    for (const side of [-1, 1]) {
      for (let i = 0; i < 4; i++) {
        ell(side * (9 + (i % 2) * 6), -153 + Math.floor(i / 2) * 5, .85, .85, "rgba(49,28,54,.70)");
      }
      for (let i = 0; i < 3; i++) {
        c.beginPath();
        c.moveTo(side * 18, -153 + i * 4);
        c.quadraticCurveTo(side * 36, -157 + i * 6, side * (52 + i * 3), -153 + i * 8);
        c.strokeStyle = "rgba(228,210,232,.48)";
        c.lineWidth = .65;
        c.stroke();
      }
    }

    // Small chin tuft.
    c.beginPath();
    c.moveTo(-10, -137);
    c.quadraticCurveTo(-6, -124, 0, -120);
    c.quadraticCurveTo(7, -125, 10, -137);
    c.fillStyle = pal.maneMid;
    c.globalAlpha = .65;
    c.fill();
    c.globalAlpha = 1;

    drawGuitar(guitarPal);

    // Arms and paws resting naturally on the instrument.
    function arm(pathCommands, width) {
      c.lineCap = "round";
      c.beginPath();
      pathCommands();
      c.strokeStyle = pal.bodyDark;
      c.lineWidth = width + 3;
      c.stroke();
      c.beginPath();
      pathCommands();
      c.strokeStyle = bodyGradient;
      c.lineWidth = width;
      c.stroke();
    }

    arm(() => {
      c.moveTo(-29, -130);
      c.quadraticCurveTo(-39, -139, -42, -154);
    }, 17);
    ell(-42, -157, 12.5, 15,
      radial(-47, -164, 1, -42, -157, 18, [[0, pal.bodyLight], [.65, pal.body], [1, pal.bodyDark]]), -.18, pal.outline, .9);

    arm(() => {
      c.moveTo(29, -128);
      c.quadraticCurveTo(38, -91, 23, -57);
    }, 18);
    ell(21, -52, 14.5, 17,
      radial(14, -60, 1, 21, -52, 21, [[0, pal.bodyLight], [.62, pal.body], [1, pal.bodyDark]]), .48, pal.outline, .9);

    for (let i = -1; i <= 1; i++) {
      c.beginPath();
      c.moveTo(-46 + i * 4, -164);
      c.quadraticCurveTo(-47 + i * 4, -157, -44 + i * 4, -151);
      c.strokeStyle = "rgba(44,19,57,.55)";
      c.lineWidth = .8;
      c.stroke();

      c.beginPath();
      c.moveTo(15 + i * 5, -59);
      c.quadraticCurveTo(17 + i * 5, -52, 20 + i * 5, -47);
      c.strokeStyle = "rgba(44,19,57,.50)";
      c.lineWidth = .85;
      c.stroke();
    }

    c.restore();
  }

  const leftPal = {
    bodyDark: "#492360",
    body: "#77439a",
    bodyLight: "#a66cbc",
    faceLight: "#c18bd0",
    maneDark: "#2a123f",
    maneMid: "#5c2478",
    maneLight: "#9a4fb0",
    outline: "rgba(43,18,57,.72)"
  };
  const rightPal = {
    bodyDark: "#3e285f",
    body: "#6c4397",
    bodyLight: "#9b72bd",
    faceLight: "#b692ce",
    maneDark: "#21163f",
    maneMid: "#4c286f",
    maneLight: "#8350a4",
    outline: "rgba(37,20,57,.75)"
  };

  drawLion(145, 412, 1.06, 1, leftPal, {
    woodLight: "#f4c878",
    wood: "#c9853f",
    woodDark: "#824323",
    neck: "#8a502e",
    neckDark: "#3d271f",
    binding: "rgba(246,215,157,.88)"
  });

  drawLion(367, 414, 1.04, -1, rightPal, {
    woodLight: "#dc9368",
    wood: "#a64f43",
    woodDark: "#59273a",
    neck: "#734031",
    neckDark: "#34212a",
    binding: "rgba(236,190,143,.86)"
  });

  // Soft lens vignette and a faint pool of stage light.
  c.fillStyle = radial(256, 265, 165, 256, 256, 375, [
    [0, "rgba(0,0,0,0)"],
    [.60, "rgba(0,0,0,.025)"],
    [1, "rgba(0,0,8,.48)"]
  ]);
  c.fillRect(0, 0, 512, 512);
}