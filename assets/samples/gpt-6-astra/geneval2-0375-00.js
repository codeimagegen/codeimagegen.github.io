async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;background:#e8d7a0;width:512px;height:512px";
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1536;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(3, 3);
  let seed = 1807;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const range = (a, b) => a + rand() * (b - a);
  const path = (d, fill, stroke, width = 1) => {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = width; c.stroke(p); }
    return p;
  };
  const ellipse = (x, y, rx, ry, color) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };
  const grad = (x1, y1, x2, y2, stops) => {
    let g = c.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([p, col]) => g.addColorStop(p, col));
    return g;
  };
  c.fillStyle = grad(0, 0, 0, 320, [[0, "#9fbabb"], [.43, "#d8d5b8"], [1, "#f8df9b"]]);
  c.fillRect(0, 0, 512, 512);
  const sun = c.createRadialGradient(390, 94, 2, 390, 94, 110);
  sun.addColorStop(0, "rgba(fff,245,196,0)".replace("fff", "255"));
  sun.addColorStop(.15, "rgba(255,245,195,.57)");
  sun.addColorStop(1, "rgba(255,238,182,0)");
  c.fillStyle = sun; c.fillRect(260, 0, 252, 230);
  ellipse(389, 86, 25, 25, "rgba(255,244,201,.54)");
  path("M0 179 Q48 143 96 161 Q143 122 193 158 Q245 136 295 166 Q351 132 405 155 Q456 141 512 162 L512 245 L0 245Z", "#a5aa93");
  path("M0 197 Q88 167 166 193 Q251 160 331 187 Q420 163 512 188 L512 265 L0 265Z", "#b2af88");
  c.fillStyle = grad(0, 190, 0, 512, [[0, "#c6b782"], [.46, "#c1a260"], [1, "#b2914e"]]);
  c.fillRect(0, 210, 512, 302);
  path("M0 340 Q159 259 331 299 Q440 321 512 293 L512 395 Q360 350 240 363 Q125 365 0 418Z", "#cbb17a");
  function tree(x, y, s) {
    c.save(); c.translate(x, y); c.scale(s, s);
    path("M-3 0 L0 -47 L-15 -64 L-28 -69 L-28 -72 L-10 -69 L4 -53 L14 -72 L26 -77 L28 -74 L18 -69 L8 -43 L6 0Z", "#777b61");
    for (let i = 0; i < 36; i++) ellipse(range(-46, 48), range(-87, -70), range(9, 22), range(4, 9), i % 3 ? "#80866a" : "#919678");
    c.restore();
  }
  tree(63, 215, .83); tree(466, 212, 1.12); tree(308, 205, .33);
  for (let i = 0; i < 3500; i++) {
    const y = range(213, 512), x = range(0, 512), h = (y - 190) / 310;
    c.strokeStyle = ["#a68d53", "#dfc58b", "#907c49", "#dac18a"][i % 4];
    c.globalAlpha = range(.12, .42);
    c.lineWidth = range(.3, .8);
    c.beginPath(); c.moveTo(x, y); c.lineTo(x + range(-4, 4) * h, y - range(2, 13) * h); c.stroke();
  }
  c.globalAlpha = 1;

  function zebra(x, y, s, flip, variation) {
    c.save(); c.translate(x, y); c.scale(s * flip, s);
    const shadow = c.createRadialGradient(0, 53, 1, 0, 53, 83);
    shadow.addColorStop(0, "rgba(63,48,24,.3)"); shadow.addColorStop(1, "rgba(63,48,24,0)");
    c.save(); c.scale(1, .19); ellipse(0, 279, 95, 41, shadow); c.restore();
    const gold = grad(-20, -45, 10, 24, [[0, "#fff07c"], [.28, "#edce3e"], [.7, "#d6a622"], [1, "#9a701c"]]);
    const neckGold = grad(30, -63, 66, -14, [[0, "#ffe66c"], [.5, "#e7bf31"], [1, "#a47b1d"]]);
    const dark = "#302b20";
    function leg(d, far, strips) {
      const p = path(d, far ? "#ae8725" : grad(0, -5, 12, 56, [[0, "#e5bb34"], [1, "#c79926"]]), "#8b7028", .45);
      c.save(); c.clip(p);
      for (let j = 0; j < strips.length; j++) path(strips[j], null, far ? "#48412b" : dark, 3 + (j % 2));
      c.restore();
    }
    leg("M-48 3 Q-39 9 -35 21 L-44 37 L-47 52 L-56 53 L-53 35 L-49 20Z", true,
      ["M-54 17 L-35 22", "M-56 30 L-39 34", "M-58 42 L-43 45"]);
    leg("M22 3 L34 4 L35 27 L48 48 L46 53 L39 52 L26 31Z", true,
      ["M23 16 L38 18", "M26 27 L40 29", "M31 39 L47 37", "M37 48 L51 45"]);
    path("M-58 -24 Q-78 -21 -77 3 Q-78 18 -86 24", null, "#aa8222", 3);
    path("M-85 18 Q-91 24 -88 35 Q-80 31 -81 22Z", "#302b21");
    const body = path("M-62 -25 C-56 -44 -28 -48 -3 -40 C18 -41 36 -31 39 -13 C44 2 28 13 7 17 C-15 20 -49 12 -58 2 C-66 -6 -68 -16 -62 -25Z", gold, "#a18328", .7);
    c.save(); c.clip(body);
    for (let i = 0; i < 13; i++) {
      let xx = -66 + i * 8.1;
      let lean = (i - 5) * 1.2;
      path(`M${xx} -47 C${xx - 7} -28 ${xx + 8 + lean} -17 ${xx + lean} 22 L${xx + 5 + lean} 24 C${xx + 13 + lean} -12 ${xx + 1} -29 ${xx + 6} -46Z`, dark);
    }
    for (let i = 0; i < 180; i++) {
      let xx = range(-63, 40), yy = range(-43, 18);
      path(`M${xx} ${yy} l${range(1, 3)} ${range(-.5, 1)}`, null, "rgba(255,237,145,.14)", .35);
    }
    c.restore();
    leg("M-44 1 Q-36 7 -30 16 L-35 32 L-33 53 L-42 54 L-43 32 L-47 21Z", false,
      ["M-49 14 L-30 17", "M-46 24 L-31 27", "M-44 35 L-31 37", "M-43 45 L-31 47"]);
    leg("M17 3 Q27 -1 31 4 L29 25 L25 53 L16 54 L18 29Z", false,
      ["M15 13 L32 15", "M14 23 L32 26", "M14 35 L30 37", "M13 46 L29 48"]);
    path("M-43 50 L-33 50 L-31 56 L-43 56Z M16 50 L25 50 L28 55 L15 55Z M-56 49 L-47 49 L-46 54 L-58 54Z M39 49 L47 48 L51 53 L40 54Z", "#39352b");
    path("M13 -35 Q21 -59 41 -83 L50 -84 Q32 -58 31 -21Z", "#302b21");
    for (let i = 0; i < 15; i++) {
      let t = i / 14, xx = 18 + 25 * t, yy = -38 - 42 * t;
      path(`M${xx} ${yy} l-3 -7 l7 2Z`, "#312e24");
    }
    const neck = path("M8 -25 Q25 -49 43 -78 Q47 -85 58 -81 L69 -67 Q55 -55 48 -29 Q44 -9 27 1Z", neckGold, "#b08a21", .55);
    c.save(); c.clip(neck);
    for (let i = 0; i < 10; i++) {
      let yy = -79 + i * 8;
      path(`M15 ${yy - 7} Q39 ${yy + 8} 68 ${yy + 2} L68 ${yy + 6} Q38 ${yy + 12} 12 ${yy - 2}Z`, dark);
    }
    c.restore();
    path("M48 -77 Q38 -94 43 -105 Q54 -103 58 -83Z", "#e7c43b", "#6d581d", .7);
    path("M47 -98 L52 -83 L47 -86Z", "#463b25");
    path("M61 -80 Q60 -98 69 -105 Q75 -94 68 -78Z", "#f2d452", "#806526", .7);
    path("M68 -99 Q65 -91 65 -84 L70 -91Z", "#4b3b22");
    const head = path("M48 -80 Q58 -90 70 -80 Q77 -72 84 -68 L96 -60 Q100 -55 95 -49 Q89 -45 78 -50 L60 -59 Q47 -61 48 -80Z",
      grad(50, -82, 85, -49, [[0, "#ffe77b"], [.52, "#dcb32b"], [1, "#a87c23"]]), "#967522", .6);
    c.save(); c.clip(head);
    path("M51 -88 Q56 -73 50 -60 L55 -57 Q65 -70 58 -87Z M65 -87 Q70 -76 62 -60 L66 -57 Q76 -72 71 -81Z M77 -77 L72 -57 L77 -54 L82 -72Z", dark);
    path("M89 -66 Q81 -58 83 -49 L102 -45 L105 -62Z", "#665333");
    c.restore();
    ellipse(67, -74, 3, 2.4, "#9b751e");
    ellipse(67.6, -74.5, 1.7, 1.7, "#171b18");
    ellipse(68.1, -75.1, .55, .55, "#fff8ce");
    ellipse(92, -56, 2, 1.4, "#211f19");
    path("M86 -50 Q91 -49 96 -52", null, "#322d22", .8);
    path("M-50 -35 Q-23 -43 -4 -36", null, "rgba(fff,246,161,.4)".replace("fff", "255"), 1.2);
    c.restore();
  }

  zebra(90, 273, .71, 1, 0);
  zebra(253, 260, .74, -1, 1);
  zebra(416, 281, .72, -1, 2);
  zebra(162, 360, .98, 1, 3);
  zebra(365, 365, .98, -1, 4);

  function dog(x, y, s, flip) {
    c.save(); c.translate(x, y); c.scale(s * flip, s);
    const sh = c.createRadialGradient(0, 44, 1, 0, 44, 74);
    sh.addColorStop(0, "rgba(58,41,20,.32)"); sh.addColorStop(1, "rgba(58,41,20,0)");
    c.save(); c.translate(0, 44); c.scale(1, .18); ellipse(0, 0, 80, 33, sh); c.restore();
    const fur = grad(-15, -37, 15, 25, [[0, "#ffe479"], [.3, "#ecc044"], [.7, "#d3a02d"], [1, "#9b6e22"]]);
    path("M-43 -19 Q-66 -21 -76 -48 Q-81 -58 -83 -54 Q-81 -29 -65 -17 Q-57 -10 -45 -7Z", "#d7a735", "#a87924", .7);
    path("M-36 0 L-20 6 L-28 24 L-25 40 Q-16 45 -22 47 L-35 46 L-37 23Z M22 0 L34 0 L29 39 Q38 40 36 45 L22 45 L20 20Z", "#b2842b");
    path("M-48 -21 C-38 -34 -15 -30 4 -30 Q20 -39 35 -25 Q48 -11 33 7 Q19 17 -5 10 Q-29 13 -45 5 Q-54 -7 -48 -21Z", fur, "#a77b29", .6);
    path("M-47 -1 Q-36 -2 -29 10 L-38 27 L-36 42 Q-24 43 -27 48 L-42 48 Q-46 44 -44 32 L-47 20Z",
      grad(-45, 0, -29, 48, [[0, "#e5b83d"], [1, "#d5a232"]]), "#b3852d", .6);
    path("M19 0 Q29 -5 33 4 L29 24 L29 43 Q40 44 38 48 L23 48 Q19 46 20 39 L18 23Z", "#e2b23c", "#a67a26", .6);
    path("M20 -23 Q29 -39 32 -52 Q35 -63 47 -61 Q59 -58 61 -45 L70 -38 Q77 -37 76 -30 Q73 -24 63 -25 L52 -26 Q49 -8 34 1Z", fur, "#a77927", .65);
    path("M35 -56 Q27 -53 28 -39 Q28 -24 35 -22 Q43 -23 46 -42 Q47 -55 42 -57Z",
      grad(29, -48, 43, -25, [[0, "#bd8b2d"], [.5, "#a97522"], [1, "#d1a03c"]]), "#9d7025", .7);
    path("M54 -43 Q59 -38 70 -37 L75 -32 Q67 -28 56 -32", "#e8c15c");
    path("M70 -38 Q78 -39 78 -34 Q77 -30 72 -31 L69 -34Z", "#343126");
    ellipse(55, -47, 2.1, 1.8, "#30291d");
    ellipse(55.5, -47.5, .6, .6, "#fff1bf");
    path("M58 -29 Q64 -25 72 -29", null, "#614924", 1);
    path("M61 -27 Q61 -20 66 -21 Q69 -21 68 -27Z", "#b47354");
    path("M64 -25 L64 -22", null, "#8b4f3e", .5);
    path("M-33 44 L-33 47 M-38 44 L-38 47 M29 44 L29 47 M34 45 L34 47", null, "#9e772d", .6);
    for (let i = 0; i < 125; i++) {
      const xx = range(-42, 26), yy = range(-22, 4);
      path(`M${xx} ${yy} l${range(1, 3)} ${range(0, 1.4)}`, null, i % 2 ? "rgba(255,230,138,.23)" : "rgba(131,93,26,.12)", .45);
    }
    path("M-39 -24 Q-21 -28 -4 -24", null, "rgba(255,236,157,.5)", 1.3);
    c.restore();
  }
  dog(91, 437, .79, 1);
  dog(417, 441, .81, -1);

  for (let i = 0; i < 550; i++) {
    let x = range(0, 512), y = range(388, 520);
    if (y < 473 && ((x > 31 && x < 157) || (x > 351 && x < 479))) continue;
    let h = range(3, 16) * (y / 512);
    c.strokeStyle = ["#d7bd76", "#7e783e", "#a4914f", "#e1ca8c"][i % 4];
    c.globalAlpha = range(.35, .75);
    c.lineWidth = .6;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 1, y - h * .7, x + range(-5, 5), y - h); c.stroke();
    if (i % 6 === 0) ellipse(x, y - h, .7, 1.6, "#c5ae6e");
  }
  c.globalAlpha = 1;
  const vignette = c.createRadialGradient(256, 235, 150, 256, 250, 365);
  vignette.addColorStop(0, "rgba(65,47,16,0)");
  vignette.addColorStop(1, "rgba(65,47,16,.22)");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
  const image = c.getImageData(0, 0, 1536, 1536);
  for (let i = 0; i < image.data.length; i += 4) {
    const grain = (rand() - .5) * 7;
    image.data[i] += grain;
    image.data[i + 1] += grain;
    image.data[i + 2] += grain;
  }
  c.putImageData(image, 0, 0);
}