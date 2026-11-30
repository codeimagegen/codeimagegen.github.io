async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 512;
  canvas.style.cssText = "display:block;width:512px;height:512px";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");

  let seed = 817231;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const pick = a => a[(rnd() * a.length) | 0];

  // Clear, softly clouded sky.
  let g = c.createLinearGradient(0, 0, 0, 194);
  g.addColorStop(0, "#78b6d3");
  g.addColorStop(.52, "#b5d9e5");
  g.addColorStop(1, "#e5ede5");
  c.fillStyle = g;
  c.fillRect(0, 0, 512, 194);

  const sun = c.createRadialGradient(91, 42, 2, 91, 42, 145);
  sun.addColorStop(0, "rgba(255,250,221,.43)");
  sun.addColorStop(.45, "rgba(255,250,229,.12)");
  sun.addColorStop(1, "rgba(255,255,255,0)");
  c.fillStyle = sun;
  c.fillRect(0, 0, 280, 190);

  function cloud(x, y, s, alpha) {
    c.save();
    c.translate(x, y);
    c.scale(s, s);
    c.filter = "blur(6px)";
    c.globalAlpha = alpha;
    const cg = c.createLinearGradient(0, -16, 0, 17);
    cg.addColorStop(0, "#ffffff");
    cg.addColorStop(1, "#d7e4e5");
    c.fillStyle = cg;
    const blobs = [
      [-37, 5, 31, 9], [-16, -1, 30, 13], [7, -7, 27, 16],
      [30, 1, 34, 12], [49, 7, 26, 8], [4, 8, 62, 9]
    ];
    for (const b of blobs) {
      c.beginPath();
      c.ellipse(b[0], b[1], b[2], b[3], 0, 0, Math.PI * 2);
      c.fill();
    }
    c.restore();
  }
  cloud(363, 56, 1.05, .32);
  cloud(180, 96, .7, .19);
  cloud(483, 117, .58, .17);

  // Hazy wooded ridges beyond the lake.
  c.fillStyle = "#9bb8ae";
  c.beginPath();
  c.moveTo(-10, 177);
  c.lineTo(-10, 157);
  c.lineTo(35, 143);
  c.lineTo(72, 150);
  c.lineTo(126, 119);
  c.lineTo(166, 140);
  c.lineTo(213, 125);
  c.lineTo(264, 149);
  c.lineTo(319, 116);
  c.lineTo(363, 137);
  c.lineTo(411, 122);
  c.lineTo(462, 148);
  c.lineTo(522, 127);
  c.lineTo(522, 184);
  c.closePath();
  c.fill();

  c.fillStyle = "#739889";
  c.globalAlpha = .72;
  c.beginPath();
  c.moveTo(-10, 185);
  c.lineTo(-10, 169);
  c.lineTo(39, 154);
  c.lineTo(91, 164);
  c.lineTo(146, 143);
  c.lineTo(199, 163);
  c.lineTo(250, 146);
  c.lineTo(298, 166);
  c.lineTo(355, 143);
  c.lineTo(406, 158);
  c.lineTo(458, 145);
  c.lineTo(522, 163);
  c.lineTo(522, 190);
  c.closePath();
  c.fill();
  c.globalAlpha = 1;

  // Dense, varied trees on the far bank.
  c.fillStyle = "#315b43";
  c.beginPath();
  c.moveTo(0, 190);
  for (let x = 0; x <= 512; x += 8) {
    c.lineTo(x, 171 + rnd() * 12);
  }
  c.lineTo(512, 194);
  c.lineTo(0, 194);
  c.closePath();
  c.fill();

  const trees = [];
  const greens = ["#214b38", "#29543a", "#356142", "#3e6944", "#4b7348", "#587b4d"];
  for (let i = 0; i < 108; i++) {
    trees.push({
      x: -8 + rnd() * 528,
      base: 184 + rnd() * 8,
      h: 17 + rnd() * 39,
      r: 5 + rnd() * 10,
      color: pick(greens)
    });
  }
  trees.sort((a, b) => a.h - b.h);
  for (const t of trees) {
    c.strokeStyle = "rgba(42,48,31,.65)";
    c.lineWidth = Math.max(1, t.r * .12);
    c.beginPath();
    c.moveTo(t.x, t.base);
    c.lineTo(t.x + (rnd() - .5) * 2, t.base - t.h * .72);
    c.stroke();

    for (let j = 0; j < 7; j++) {
      const ang = rnd() * Math.PI * 2;
      const rr = rnd() * t.r * .75;
      const x = t.x + Math.cos(ang) * rr;
      const y = t.base - t.h * .72 + Math.sin(ang) * rr - rnd() * t.h * .2;
      c.fillStyle = j < 2 ? "#678352" : t.color;
      c.globalAlpha = j < 2 ? .48 : .92;
      c.beginPath();
      c.ellipse(x, y, t.r * (.55 + rnd() * .55), t.r * (.55 + rnd() * .65), rnd(), 0, Math.PI * 2);
      c.fill();
    }
    c.globalAlpha = 1;
    c.fillStyle = "rgba(157,177,104,.19)";
    for (let j = 0; j < 4; j++) {
      c.beginPath();
      c.arc(t.x - t.r * .45 + rnd() * t.r, t.base - t.h + rnd() * t.h * .4, .6 + rnd() * 1.3, 0, Math.PI * 2);
      c.fill();
    }
  }

  // Azure water, colored by the open sky.
  g = c.createLinearGradient(0, 182, 0, 512);
  g.addColorStop(0, "#65aeb7");
  g.addColorStop(.18, "#369bad");
  g.addColorStop(.53, "#18849f");
  g.addColorStop(1, "#075c78");
  c.fillStyle = g;
  c.fillRect(0, 182, 512, 330);

  const waterGlow = c.createRadialGradient(150, 210, 10, 150, 260, 270);
  waterGlow.addColorStop(0, "rgba(189,226,218,.23)");
  waterGlow.addColorStop(.5, "rgba(107,192,195,.08)");
  waterGlow.addColorStop(1, "rgba(30,128,153,0)");
  c.fillStyle = waterGlow;
  c.fillRect(0, 182, 512, 330);

  // Broken reflections of the forest.
  for (const t of trees) {
    const depth = 20 + t.h * 1.25;
    const rg = c.createLinearGradient(0, 183, 0, 183 + depth);
    rg.addColorStop(0, "rgba(29,72,48,.29)");
    rg.addColorStop(.5, "rgba(31,85,61,.12)");
    rg.addColorStop(1, "rgba(28,93,78,0)");
    c.fillStyle = rg;
    c.beginPath();
    c.moveTo(t.x - t.r * .7, 183);
    c.lineTo(t.x + t.r * .65, 183);
    c.lineTo(t.x + t.r * .35 + (rnd() - .5) * 8, 183 + depth);
    c.lineTo(t.x - t.r * .45 + (rnd() - .5) * 8, 183 + depth);
    c.closePath();
    c.fill();
  }

  for (let i = 0; i < 540; i++) {
    const y = 184 + Math.pow(rnd(), 1.65) * 104;
    const x = rnd() * 512;
    const len = 2 + rnd() * (8 + (y - 184) * .18);
    c.strokeStyle = pick(["#295f50", "#3b7966", "#77aca0", "#1f7884", "#a2c7b7"]);
    c.globalAlpha = .08 + rnd() * .18;
    c.lineWidth = .5 + rnd() * .8;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(x + len, y + (rnd() - .5) * .8);
    c.stroke();
  }

  // Fine, irregular horizontal ripples.
  for (let i = 0; i < 1550; i++) {
    const y = 184 + Math.pow(rnd(), .77) * 326;
    const depth = (y - 184) / 326;
    const x = rnd() * 512;
    const len = 2 + rnd() * (8 + depth * 43);
    c.strokeStyle = pick(["#b8dedd", "#75c1c7", "#075b77", "#0b6b84", "#42a5b4"]);
    c.globalAlpha = .035 + rnd() * (.10 + depth * .11);
    c.lineWidth = .35 + rnd() * .65;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + len * .48, y + (rnd() - .5) * 1.2, x + len, y + (rnd() - .5) * .6);
    c.stroke();
  }
  c.globalAlpha = 1;

  c.strokeStyle = "rgba(225,231,197,.43)";
  c.lineWidth = 1;
  c.beginPath();
  c.moveTo(0, 184);
  for (let x = 0; x <= 512; x += 12) c.lineTo(x, 184 + rnd() * 2);
  c.stroke();

  function hullPath(l, w) {
    const h = w / 2;
    c.beginPath();
    c.moveTo(-l * .5, 0);
    c.bezierCurveTo(-l * .39, -h * .72, -l * .20, -h * .98, l * .08, -h * .94);
    c.bezierCurveTo(l * .31, -h * .82, l * .44, -h * .34, l * .5, 0);
    c.bezierCurveTo(l * .40, h * .48, l * .19, h * .96, -l * .10, h * .98);
    c.bezierCurveTo(-l * .31, h * .92, -l * .44, h * .46, -l * .5, 0);
    c.closePath();
  }

  const boats = [
    { x: 126, y: 321, l: 174, w: 52, a: -.13 },
    { x: 253, y: 358, l: 186, w: 56, a: -.10 },
    { x: 372, y: 402, l: 176, w: 54, a: -.15 }
  ];

  // Soft, fragmented boat reflections.
  for (const b of boats) {
    c.save();
    c.translate(b.x + 4, b.y + 24);
    c.rotate(b.a);
    c.scale(1, .61);
    c.filter = "blur(3px)";
    c.globalAlpha = .28;
    c.fillStyle = "#062f38";
    hullPath(b.l * .98, b.w * 1.04);
    c.fill();
    c.restore();

    for (let i = 0; i < 18; i++) {
      const yy = b.y + b.w * .42 + rnd() * 30;
      const xx = b.x - b.l * .37 + rnd() * b.l * .65;
      c.strokeStyle = "rgba(4,48,54,.20)";
      c.lineWidth = .7 + rnd();
      c.beginPath();
      c.moveTo(xx, yy);
      c.lineTo(xx + 7 + rnd() * 29, yy);
      c.stroke();
    }
  }

  function localPoint(b, x, y) {
    const co = Math.cos(b.a), si = Math.sin(b.a);
    return { x: b.x + x * co - y * si, y: b.y + x * si + y * co };
  }

  // Slack mooring lines disappearing toward the grassy bank.
  const p1 = localPoint(boats[0], -48, 15);
  const p3 = localPoint(boats[2], -6, 24);
  c.strokeStyle = "rgba(190,179,139,.72)";
  c.lineWidth = .85;
  c.beginPath();
  c.moveTo(p1.x, p1.y);
  c.bezierCurveTo(45, 349, 39, 357, 31, 371);
  c.moveTo(p3.x, p3.y);
  c.bezierCurveTo(382, 446, 391, 452, 399, 477);
  c.stroke();

  function seat(x, w) {
    c.save();
    c.shadowColor = "rgba(0,0,0,.45)";
    c.shadowBlur = 2;
    c.shadowOffsetY = 2;
    const sg = c.createLinearGradient(0, -w * .32, 0, w * .32);
    sg.addColorStop(0, "#9a7045");
    sg.addColorStop(.4, "#694526");
    sg.addColorStop(1, "#38261a");
    c.fillStyle = sg;
    c.beginPath();
    c.moveTo(x - 6, -w * .31);
    c.lineTo(x + 6, -w * .30);
    c.lineTo(x + 7, w * .30);
    c.lineTo(x - 7, w * .31);
    c.closePath();
    c.fill();
    c.shadowColor = "transparent";
    c.strokeStyle = "rgba(25,17,11,.8)";
    c.lineWidth = .8;
    c.stroke();
    c.strokeStyle = "rgba(221,174,108,.23)";
    c.lineWidth = .55;
    for (let j = -1; j <= 1; j++) {
      c.beginPath();
      c.moveTo(x - 4 + j * 3, -w * .27);
      c.lineTo(x - 3 + j * 3, w * .27);
      c.stroke();
    }
    c.restore();
  }

  function oar(l, y, shift) {
    const start = -l * .35 + shift;
    const neck = l * .245 + shift;
    const tip = l * .415 + shift;

    c.strokeStyle = "rgba(0,0,0,.5)";
    c.lineWidth = 3.4;
    c.beginPath();
    c.moveTo(start, y + 1.4);
    c.lineTo(neck + 3, y + 1.4);
    c.stroke();

    const bg = c.createLinearGradient(0, y - 5, 0, y + 5);
    bg.addColorStop(0, "#a98555");
    bg.addColorStop(.48, "#795636");
    bg.addColorStop(1, "#3f2d20");
    c.fillStyle = bg;
    c.beginPath();
    c.moveTo(neck - 2, y - 1.7);
    c.bezierCurveTo(neck + l * .045, y - 5, tip - l * .025, y - 4.5, tip, y - 1.3);
    c.lineTo(tip, y + 1.3);
    c.bezierCurveTo(tip - l * .025, y + 4.5, neck + l * .045, y + 5, neck - 2, y + 1.7);
    c.closePath();
    c.fill();
    c.strokeStyle = "rgba(39,27,18,.8)";
    c.lineWidth = .65;
    c.stroke();

    c.strokeStyle = "#b18b58";
    c.lineWidth = 1.8;
    c.beginPath();
    c.moveTo(start, y);
    c.lineTo(neck + 3, y);
    c.stroke();
    c.strokeStyle = "rgba(240,208,145,.52)";
    c.lineWidth = .55;
    c.beginPath();
    c.moveTo(start + 2, y - .55);
    c.lineTo(neck, y - .55);
    c.stroke();

    c.fillStyle = "#4b3523";
    c.beginPath();
    c.ellipse(start - 2, y, 3.2, 2.1, 0, 0, Math.PI * 2);
    c.fill();
  }

  function drawBoat(b, index) {
    const { l, w } = b;
    c.save();
    c.translate(b.x, b.y);
    c.rotate(b.a);

    c.shadowColor = "rgba(0,20,25,.55)";
    c.shadowBlur = 7;
    c.shadowOffsetY = 5;
    const outer = c.createLinearGradient(0, -w / 2, 0, w / 2);
    outer.addColorStop(0, "#715139");
    outer.addColorStop(.18, "#3d2c20");
    outer.addColorStop(.58, "#191916");
    outer.addColorStop(1, "#0a1415");
    c.fillStyle = outer;
    hullPath(l, w);
    c.fill();
    c.shadowColor = "transparent";

    c.strokeStyle = "#0b1110";
    c.lineWidth = 1.8;
    c.stroke();

    // Visible lower strake of the dark wooden hull.
    c.fillStyle = "rgba(7,12,12,.52)";
    c.beginPath();
    c.moveTo(-l * .47, 3);
    c.bezierCurveTo(-l * .30, w * .34, l * .21, w * .39, l * .47, 3);
    c.bezierCurveTo(l * .34, w * .30, -l * .18, w * .52, -l * .47, 3);
    c.fill();

    c.strokeStyle = "#a07b51";
    c.lineWidth = 2;
    c.globalAlpha = .82;
    hullPath(l * .985, w * .95);
    c.stroke();
    c.globalAlpha = 1;

    const inner = c.createLinearGradient(0, -w * .38, 0, w * .38);
    inner.addColorStop(0, "#211913");
    inner.addColorStop(.42, "#3c281b");
    inner.addColorStop(1, "#654329");
    c.fillStyle = inner;
    hullPath(l * .90, w * .73);
    c.fill();
    c.strokeStyle = "#12130f";
    c.lineWidth = 1.7;
    c.stroke();

    // Curved planks and ribs inside the boat.
    c.save();
    hullPath(l * .885, w * .70);
    c.clip();
    for (let j = 0; j < 10; j++) {
      const yy = -w * .29 + j * w * .064;
      c.strokeStyle = j % 2 ? "rgba(189,131,72,.14)" : "rgba(5,8,7,.25)";
      c.lineWidth = .65;
      c.beginPath();
      c.moveTo(-l * .41, yy * .35);
      c.bezierCurveTo(-l * .20, yy * 1.2, l * .18, yy * 1.14, l * .41, yy * .25);
      c.stroke();
    }
    for (const xx of [-l * .31, -l * .04, l * .31]) {
      c.strokeStyle = "rgba(10,10,8,.52)";
      c.lineWidth = 2;
      c.beginPath();
      c.moveTo(xx, -w * .29);
      c.quadraticCurveTo(xx - 3, 0, xx, w * .30);
      c.stroke();
      c.strokeStyle = "rgba(157,110,63,.26)";
      c.lineWidth = .65;
      c.beginPath();
      c.moveTo(xx + 1.3, -w * .27);
      c.quadraticCurveTo(xx - 1, 0, xx + 1.3, w * .28);
      c.stroke();
    }
    c.restore();

    seat(-l * .18, w);
    seat(l * .16, w);

    // Small floor boards between the seats.
    c.fillStyle = "rgba(20,15,11,.45)";
    c.beginPath();
    c.ellipse(0, 2, l * .10, w * .14, 0, 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(156,107,62,.23)";
    c.lineWidth = .7;
    for (let j = -2; j <= 2; j++) {
      c.beginPath();
      c.moveTo(-l * .085, j * 2.1 + 2);
      c.lineTo(l * .085, j * 2.1 + 2);
      c.stroke();
    }

    oar(l, -3.4, index === 1 ? -2 : 0);
    oar(l, 5.1, index === 2 ? -5 : -1);

    // Rowlocks and fasteners.
    for (const yy of [-w * .335, w * .335]) {
      c.fillStyle = "#151713";
      c.beginPath();
      c.arc(-1, yy, 2.1, 0, Math.PI * 2);
      c.fill();
      c.fillStyle = "#9a8c64";
      c.beginPath();
      c.arc(-1.4, yy - .5, .75, 0, Math.PI * 2);
      c.fill();
    }

    // Sunlit far rim and tiny grain marks.
    c.strokeStyle = "rgba(226,193,139,.58)";
    c.lineWidth = .75;
    c.beginPath();
    c.moveTo(-l * .46, -1);
    c.bezierCurveTo(-l * .31, -w * .39, -l * .04, -w * .48, l * .18, -w * .39);
    c.bezierCurveTo(l * .33, -w * .32, l * .42, -w * .17, l * .47, -2);
    c.stroke();

    c.strokeStyle = "rgba(211,161,100,.23)";
    c.lineWidth = .5;
    for (let j = 0; j < 13; j++) {
      const x = -l * .34 + rnd() * l * .65;
      const y = w * .37 + rnd() * 2;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(x + 4 + rnd() * 10, y - .5);
      c.stroke();
    }
    c.restore();
  }

  for (let i = 0; i < boats.length; i++) drawBoat(boats[i], i);

  // Near bank: a narrow earthy edge with lush grass.
  function shoreLine() {
    c.beginPath();
    c.moveTo(0, 328);
    c.bezierCurveTo(20, 340, 30, 367, 52, 389);
    c.bezierCurveTo(77, 414, 105, 428, 140, 440);
    c.bezierCurveTo(178, 453, 198, 455, 220, 459);
    c.bezierCurveTo(278, 470, 329, 463, 380, 474);
    c.bezierCurveTo(426, 483, 470, 463, 512, 466);
  }

  c.save();
  shoreLine();
  c.strokeStyle = "rgba(3,46,45,.47)";
  c.lineWidth = 10;
  c.stroke();
  c.restore();

  shoreLine();
  c.lineTo(512, 512);
  c.lineTo(0, 512);
  c.closePath();
  g = c.createLinearGradient(0, 350, 0, 512);
  g.addColorStop(0, "#77785a");
  g.addColorStop(.18, "#555e40");
  g.addColorStop(.58, "#344a32");
  g.addColorStop(1, "#1c3025");
  c.fillStyle = g;
  c.fill();

  shoreLine();
  c.strokeStyle = "#999475";
  c.lineWidth = 4;
  c.stroke();
  shoreLine();
  c.strokeStyle = "rgba(211,199,151,.46)";
  c.lineWidth = .8;
  c.stroke();

  const shorePoints = [[0,328],[25,355],[52,389],[85,416],[140,440],[220,459],[300,467],[380,474],[450,474],[512,466]];
  function shoreY(x) {
    for (let i = 1; i < shorePoints.length; i++) {
      if (x <= shorePoints[i][0]) {
        const a = shorePoints[i - 1], b = shorePoints[i];
        const t = (x - a[0]) / (b[0] - a[0]);
        return a[1] + (b[1] - a[1]) * t;
      }
    }
    return 466;
  }

  // Soil texture, exposed roots, and pebbles.
  for (let i = 0; i < 480; i++) {
    const x = rnd() * 512;
    const y = shoreY(x) + 4 + rnd() * Math.max(4, 508 - shoreY(x));
    c.fillStyle = pick(["#82906a", "#263d2b", "#182f25", "#a49a74", "#4b5638"]);
    c.globalAlpha = .12 + rnd() * .25;
    c.beginPath();
    c.ellipse(x, y, .5 + rnd() * 2.4, .4 + rnd() * 1.2, rnd() * 3, 0, Math.PI * 2);
    c.fill();
  }
  c.globalAlpha = 1;

  for (let i = 0; i < 45; i++) {
    const x = rnd() * 512;
    const y = shoreY(x) + rnd() * 14 + 2;
    const r = 1 + rnd() * 3.5;
    c.fillStyle = pick(["#878675", "#5e6858", "#aaa189", "#3d4b40"]);
    c.beginPath();
    c.ellipse(x, y, r * 1.4, r * .65, rnd(), 0, Math.PI * 2);
    c.fill();
    c.strokeStyle = "rgba(221,216,183,.25)";
    c.lineWidth = .5;
    c.stroke();
  }

  c.strokeStyle = "rgba(58,47,30,.52)";
  c.lineWidth = 1.2;
  c.beginPath();
  c.moveTo(12, 359);
  c.bezierCurveTo(35, 375, 20, 399, 61, 412);
  c.moveTo(434, 483);
  c.bezierCurveTo(452, 477, 463, 494, 493, 487);
  c.stroke();

  // Individual grass blades keep the foreground organic.
  const grassColors = ["#243e2b", "#315234", "#486541", "#62784a", "#7e8b54", "#1a3528"];
  for (let i = 0; i < 760; i++) {
    const x = rnd() * 512;
    const top = shoreY(x);
    const y = top + rnd() * Math.min(62, 512 - top);
    const h = 3 + rnd() * 19;
    const bend = (rnd() - .5) * 10;
    c.strokeStyle = pick(grassColors);
    c.globalAlpha = .48 + rnd() * .48;
    c.lineWidth = .45 + rnd() * 1.05;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + bend * .25, y - h * .55, x + bend, y - h);
    c.stroke();
  }
  c.globalAlpha = 1;

  // Low leafy clumps at the corners.
  for (let i = 0; i < 100; i++) {
    const left = i < 52;
    const x = left ? rnd() * 65 : 452 + rnd() * 68;
    const y = 475 + rnd() * 45;
    c.fillStyle = pick(["#1c3829", "#294831", "#3c5938", "#526a42"]);
    c.beginPath();
    c.ellipse(x, y, 2 + rnd() * 5, 1.5 + rnd() * 3.5, rnd() * Math.PI, 0, Math.PI * 2);
    c.fill();
  }

  // Two understated mooring stakes.
  c.fillStyle = "#403729";
  c.fillRect(29, 361, 3, 18);
  c.fillStyle = "#8a7955";
  c.fillRect(29, 361, 1, 17);
  c.fillStyle = "#3d3528";
  c.fillRect(397, 469, 3, 18);
  c.fillStyle = "#8a7a57";
  c.fillRect(397, 469, 1, 17);

  // Gentle photographic vignette and very fine grain.
  const vignette = c.createRadialGradient(256, 250, 150, 256, 250, 390);
  vignette.addColorStop(0, "rgba(3,18,22,0)");
  vignette.addColorStop(.72, "rgba(3,18,22,.035)");
  vignette.addColorStop(1, "rgba(3,18,22,.20)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, 512, 512);

  for (let i = 0; i < 3800; i++) {
    c.fillStyle = rnd() > .5 ? "rgba(255,255,255,.025)" : "rgba(0,15,20,.025)";
    c.fillRect(rnd() * 512, rnd() * 512, .7, .7);
  }
}