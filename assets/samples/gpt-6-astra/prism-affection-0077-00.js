async function render(stage) {
  const canvas = document.createElement("canvas");
  const W = 512, H = 512, scale = 2;
  canvas.width = W * scale;
  canvas.height = H * scale;
  canvas.style.cssText = "width:100%;height:100%;display:block;object-fit:cover";
  stage.style.cssText += ";overflow:hidden;background:#071521";
  stage.appendChild(canvas);
  const ctx = canvas.getContext("2d");
  ctx.scale(scale, scale);

  let seed = 34187;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const noise = (x, y) => {
    const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
    return n - Math.floor(n);
  };
  const gradient = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  };
  const ellipse = (x, y, rx, ry, fill) => {
    ctx.fillStyle = fill;
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2);
    ctx.fill();
  };
  const glow = (x, y, radius, color) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, radius);
    g.addColorStop(0, color);
    g.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = g;
    ctx.fillRect(x - radius, y - radius, radius * 2, radius * 2);
  };

  ctx.fillStyle = gradient(0, 0, 0, 330, [
    [0, "#030e1d"], [.48, "#102a38"], [1, "#41616a"]
  ]);
  ctx.fillRect(0, 0, W, H);

  // The faint, granular star field remains visible through the curtains.
  for (let i = 0; i < 1050; i++) {
    const x = rand() * W, y = rand() * 292;
    const a = (.12 + rand() * .65) * (1 - .62 * y / 292);
    const r = rand() < .035 ? .8 : .17 + rand() * .38;
    ellipse(x, y, r, r, `rgba(211,234,239,${a})`);
    if (r > .7) glow(x, y, 3, "rgba(175,219,231,.12)");
  }

  const aurora = document.createElement("canvas");
  aurora.width = 1024;
  aurora.height = 650;
  const ac = aurora.getContext("2d");
  ac.scale(2, 2);
  ac.globalCompositeOperation = "screen";

  function curtain(offset, strength, phase) {
    const ridge = x => 106 + offset +
      28 * Math.sin(x / 78 + phase) -
      43 * Math.sin(x / 195 + .1) -
      .085 * x;
    for (let x = -35; x < 550; x += .65) {
      const y = ridge(x);
      const wave = .5 + .5 * Math.sin(x * .073 + phase);
      const length = 57 + 68 * wave + 20 * Math.sin(x * .019);
      const intensity = strength * (.35 + .65 * noise(Math.floor(x * 1.8), phase));
      const g = ac.createLinearGradient(x, y - length, x, y + 12);
      g.addColorStop(0, "rgba(60,111,166,0)");
      g.addColorStop(.28, `rgba(78,135,178,${intensity * .08})`);
      g.addColorStop(.65, `rgba(64,207,158,${intensity * .20})`);
      g.addColorStop(.91, `rgba(119,247,181,${intensity * .59})`);
      g.addColorStop(1, "rgba(80,217,164,0)");
      ac.strokeStyle = g;
      ac.lineWidth = 1.05;
      ac.beginPath();
      ac.moveTo(x - 27 - wave * 9, y - length);
      ac.bezierCurveTo(x - 14, y - length * .62, x + 10, y - 23, x, y + 12);
      ac.stroke();
    }
  }
  curtain(5, .72, .2);
  curtain(-49, .34, 1.2);
  curtain(69, .20, 2.4);

  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.filter = "blur(12px)";
  ctx.globalAlpha = .65;
  ctx.drawImage(aurora, 0, 0, 512, 325);
  ctx.filter = "blur(1.1px)";
  ctx.globalAlpha = .88;
  ctx.drawImage(aurora, 0, 0, 512, 325);
  ctx.restore();

  glow(116, 129, 155, "rgba(72,167,136,.09)");

  // Distant, wind-scoured ridges.
  ctx.fillStyle = "#28434f";
  ctx.beginPath();
  ctx.moveTo(0, 287);
  [[0,267],[26,259],[47,266],[75,250],[97,255],[125,234],[143,244],
   [164,261],[183,253],[206,268],[236,252],[260,265],[287,252],[318,261],
   [352,250],[383,267],[414,259],[450,271],[481,254],[512,266],[512,330],[0,330]]
    .forEach(p => ctx.lineTo(...p));
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "#51717a";
  ctx.beginPath();
  ctx.moveTo(79, 255);
  ctx.lineTo(125,234); ctx.lineTo(143,244); ctx.lineTo(164,261);
  ctx.lineTo(137,251); ctx.lineTo(125,241); ctx.lineTo(111,255);
  ctx.lineTo(102,252); ctx.closePath(); ctx.fill();
  ctx.fillStyle = "rgba(118,150,155,.35)";
  ctx.beginPath();
  ctx.moveTo(234,255); ctx.lineTo(237,252); ctx.lineTo(260,265);
  ctx.lineTo(248,262); ctx.closePath(); ctx.fill();

  ctx.fillStyle = gradient(0, 279, 0, 512, [
    [0, "#65828c"], [.28, "#829da5"], [.66, "#587986"], [1, "#284654"]
  ]);
  ctx.beginPath();
  ctx.moveTo(0, 292);
  ctx.bezierCurveTo(111, 277, 169, 302, 276, 286);
  ctx.bezierCurveTo(369, 271, 444, 291, 512, 281);
  ctx.lineTo(512, 512); ctx.lineTo(0, 512); ctx.closePath(); ctx.fill();

  ctx.fillStyle = gradient(0, 310, 0, 397, [
    [0, "rgba(172,193,193,.44)"], [1, "rgba(85,121,136,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(0,327);
  ctx.bezierCurveTo(123,303,197,326,307,313);
  ctx.bezierCurveTo(388,302,456,311,512,304);
  ctx.lineTo(512,406); ctx.lineTo(0,406); ctx.closePath(); ctx.fill();

  for (let i = 0; i < 2300; i++) {
    const y = 290 + rand() * 222, x = rand() * 512;
    const depth = (y - 280) / 232;
    ctx.strokeStyle = rand() < .5
      ? `rgba(197,217,218,${.035 + depth * .055})`
      : `rgba(13,49,65,${.025 + depth * .07})`;
    ctx.lineWidth = .3 + depth * .6;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(x + 2 + rand() * (4 + depth * 19), y - rand() * 1.2);
    ctx.stroke();
  }

  // Broad blue contact shadow, set into the snow rather than floating above it.
  ctx.save();
  ctx.filter = "blur(8px)";
  ellipse(352, 362, 119, 16, "rgba(18,48,64,.47)");
  ctx.restore();

  const cx = 355, by = 350, rx = 109, ry = 100, dep = 15;
  const project = (lat, lon) => [
    cx + rx * Math.cos(lat) * Math.sin(lon),
    by - ry * Math.sin(lat) + dep * Math.cos(lat) * Math.cos(lon)
  ];
  function blockPath(a, b, l, r) {
    ctx.beginPath();
    let p = project(a, l);
    ctx.moveTo(...p);
    for (let j = 1; j <= 10; j++) ctx.lineTo(...project(a, l + (r - l) * j / 10));
    for (let j = 1; j <= 5; j++) ctx.lineTo(...project(a + (b - a) * j / 5, r));
    for (let j = 1; j <= 10; j++) ctx.lineTo(...project(b, r + (l - r) * j / 10));
    for (let j = 1; j <= 5; j++) ctx.lineTo(...project(b + (a - b) * j / 5, l));
    ctx.closePath();
  }
  const rows = [0, .19, .39, .60, .83, 1.07, 1.32, Math.PI / 2];
  blockPath(0, Math.PI / 2, -Math.PI / 2, Math.PI / 2);
  ctx.fillStyle = "#4c8192"; ctx.fill();

  for (let row = 0; row < rows.length - 1; row++) {
    const a = rows[row], b = rows[row + 1];
    const count = [12, 12, 11, 9, 7, 5, 3][row];
    const step = Math.PI / count;
    const shift = row % 2 ? step * .5 : 0;
    for (let j = -1; j < count; j++) {
      const l = Math.max(-Math.PI / 2, -Math.PI / 2 + j * step + shift);
      const r = Math.min(Math.PI / 2, -Math.PI / 2 + (j + 1) * step + shift);
      if (r <= l) continue;
      blockPath(a + .006, b - .006, l + .004, r - .004);
      const p = project((a + b) / 2, (l + r) / 2);
      const light = Math.max(0, 1 - Math.hypot((p[0] - 354) / 94, (p[1] - 343) / 83));
      const face = Math.cos((l + r) / 2);
      const v = rand() * 15;
      const red = Math.round(91 + 43 * face + 42 * light + v);
      const green = Math.round(145 + 28 * face + 11 * light + v);
      const blue = Math.round(164 + 25 * face - 19 * light + v);
      ctx.fillStyle = gradient(p[0], p[1] - 12, p[0] + 5, p[1] + 14, [
        [0, `rgb(${red + 12},${green + 12},${blue + 10})`],
        [.3, `rgb(${red},${green},${blue})`],
        [1, `rgb(${red - 17},${green - 16},${blue - 13})`]
      ]);
      ctx.fill();
      ctx.strokeStyle = "rgba(26,70,88,.50)";
      ctx.lineWidth = 1.05;
      ctx.stroke();
      ctx.save();
      ctx.clip();
      for (let k = 0; k < 25; k++) {
        const x = p[0] + (rand() - .5) * 61;
        const y = p[1] + (rand() - .5) * 30;
        ctx.strokeStyle = `rgba(225,249,244,${rand() * .15})`;
        ctx.lineWidth = .35;
        ctx.beginPath(); ctx.moveTo(x, y);
        ctx.lineTo(x + rand() * 8, y - rand() * 3); ctx.stroke();
      }
      ctx.restore();
    }
  }

  // A low arched entrance with thick, translucent wedge-shaped ice.
  const dx = 352, spring = 332, outer = 30, inner = 20;
  function arch(radius, bottom) {
    ctx.beginPath();
    ctx.moveTo(dx - radius, bottom);
    ctx.lineTo(dx - radius, spring);
    ctx.arc(dx, spring, radius, Math.PI, Math.PI * 2);
    ctx.lineTo(dx + radius, bottom);
    ctx.closePath();
  }
  arch(outer + 3, 365);
  ctx.fillStyle = "rgba(39,77,88,.7)"; ctx.fill();
  arch(outer, 363);
  ctx.fillStyle = gradient(323, 312, 384, 366, [[0,"#c1d8ce"],[.5,"#b2c9b6"],[1,"#5a8792"]]);
  ctx.fill();

  for (let i = 0; i < 7; i++) {
    const a = Math.PI + i * Math.PI / 7;
    const b = Math.PI + (i + 1) * Math.PI / 7;
    ctx.beginPath();
    ctx.arc(dx, spring, outer, a + .012, b - .012);
    ctx.arc(dx, spring, inner, b - .012, a + .012, true);
    ctx.closePath();
    ctx.fillStyle = i < 4 ? "#bdcdc0" : "#92b7b6";
    ctx.fill();
    ctx.strokeStyle = "rgba(57,91,93,.65)";
    ctx.lineWidth = 1;
    ctx.stroke();
  }
  for (const side of [-1, 1]) {
    for (let j = 0; j < 2; j++) {
      ctx.fillStyle = side < 0 ? "#b5c9bc" : "#8dafab";
      ctx.fillRect(dx + (side < 0 ? -outer : inner), 333 + j * 15, 10, 14);
      ctx.fillStyle = "rgba(238,220,157,.36)";
      ctx.fillRect(dx + (side < 0 ? -inner - 2 : inner), 333 + j * 15, 2, 13);
    }
  }
  arch(inner, 363);
  ctx.fillStyle = gradient(333, 323, 366, 361, [
    [0, "#493e2a"], [.35, "#88602f"], [.75, "#e2aa57"], [1, "#ffd590"]
  ]);
  ctx.fill();
  ctx.save();
  arch(inner,363); ctx.clip();
  ellipse(350, 331, 13, 26, "rgba(61,43,28,.45)");
  glow(366, 351, 30, "rgba(255,198,102,.7)");
  ctx.restore();
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  glow(352, 347, 61, "rgba(240,163,64,.18)");
  ctx.restore();

  ctx.fillStyle = gradient(352, 358, 345, 429, [
    [0, "rgba(255,211,137,.56)"], [.4,"rgba(238,195,128,.17)"], [1,"rgba(235,193,131,0)"]
  ]);
  ctx.beginPath();
  ctx.moveTo(332,361); ctx.lineTo(372,361);
  ctx.bezierCurveTo(379,388,405,411,419,438);
  ctx.lineTo(272,438); ctx.closePath(); ctx.fill();

  ctx.strokeStyle = "rgba(198,220,219,.55)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(249,353); ctx.quadraticCurveTo(284,368,326,366);
  ctx.moveTo(384,365); ctx.quadraticCurveTo(431,365,466,352); ctx.stroke();

  // A quiet trail of shallow footprints.
  for (let i = 0; i < 12; i++) {
    const t = i / 11;
    const x = 216 - 43 * t + Math.sin(t * 5) * 11 + (i % 2 ? 5 : -5);
    const y = 397 + 119 * t;
    ctx.save();
    ctx.translate(x,y); ctx.rotate(-.23);
    ellipse(0,0,2.1 + t * 1.6,4 + t * 2.4,"rgba(22,52,66,.24)");
    ctx.strokeStyle = "rgba(174,200,205,.26)";
    ctx.lineWidth = .6;
    ctx.beginPath(); ctx.ellipse(0,1,2.3+t*1.6,4+t*2.4,0,0,Math.PI); ctx.stroke();
    ctx.restore();
  }

  // The observer, back turned: heavy hood, a small pack, and snow-dusted boots.
  ctx.save();
  ctx.filter = "blur(3px)";
  ellipse(220,397,18,4,"rgba(13,34,46,.58)");
  ctx.beginPath(); ctx.moveTo(214,393); ctx.lineTo(228,392);
  ctx.lineTo(194,445); ctx.lineTo(180,442); ctx.closePath();
  ctx.fillStyle = "rgba(22,48,61,.18)"; ctx.fill();
  ctx.restore();

  ctx.fillStyle = "#101d29";
  ctx.beginPath();
  ctx.moveTo(210,359); ctx.lineTo(222,359); ctx.lineTo(219,382);
  ctx.lineTo(216,395); ctx.lineTo(208,395); ctx.lineTo(211,378);
  ctx.closePath(); ctx.fill();
  ctx.beginPath();
  ctx.moveTo(221,358); ctx.lineTo(231,358); ctx.lineTo(232,380);
  ctx.lineTo(234,395); ctx.lineTo(226,396); ctx.lineTo(222,378);
  ctx.closePath(); ctx.fill();
  ellipse(211,395,6,3,"#0b1822");
  ellipse(232,396,7,3,"#0b1822");

  ctx.fillStyle = gradient(201,327,238,346, [
    [0,"#111f2a"], [.5,"#233540"], [.83,"#293b43"], [1,"#5b6257"]
  ]);
  ctx.beginPath();
  ctx.moveTo(212,317);
  ctx.quadraticCurveTo(201,321,200,336);
  ctx.lineTo(198,352); ctx.quadraticCurveTo(199,356,204,355);
  ctx.lineTo(209,338); ctx.lineTo(207,365);
  ctx.quadraticCurveTo(220,370,234,364);
  ctx.lineTo(232,338); ctx.lineTo(239,351);
  ctx.quadraticCurveTo(244,353,245,348);
  ctx.lineTo(238,328); ctx.quadraticCurveTo(235,319,225,316);
  ctx.closePath(); ctx.fill();

  ellipse(202,355,3,4,"#14232b");
  ellipse(242,351,3,4,"#1a292e");

  ctx.fillStyle = "#152630";
  ctx.beginPath();
  ctx.moveTo(211,327); ctx.quadraticCurveTo(220,323,227,329);
  ctx.lineTo(229,349); ctx.quadraticCurveTo(220,356,209,350);
  ctx.closePath(); ctx.fill();
  ctx.strokeStyle = "#40515a"; ctx.lineWidth = 1;
  ctx.beginPath(); ctx.moveTo(212,327); ctx.lineTo(209,346);
  ctx.moveTo(226,327); ctx.lineTo(231,347); ctx.stroke();
  ctx.strokeStyle = "rgba(127,148,149,.25)";
  ctx.beginPath(); ctx.moveTo(211,332); ctx.quadraticCurveTo(219,329,226,333); ctx.stroke();

  ellipse(219,310,11,13,"#53616a");
  ellipse(219,310,9.5,11.5,"#243640");
  ellipse(221,309,7.5,9,"#182b35");
  ctx.strokeStyle = "rgba(178,184,158,.56)";
  ctx.lineWidth = 1.5;
  ctx.beginPath(); ctx.ellipse(219,310,10,12,0,-1.5,.68); ctx.stroke();
  for (let i = 0; i < 40; i++) {
    const a = rand() * Math.PI * 2;
    const x = 219 + Math.cos(a) * 10, y = 310 + Math.sin(a) * 12;
    ctx.strokeStyle = `rgba(144,157,155,${.1 + rand() * .3})`;
    ctx.lineWidth = .55;
    ctx.beginPath(); ctx.moveTo(x,y);
    ctx.lineTo(x + Math.cos(a)*1.8,y+Math.sin(a)*1.8); ctx.stroke();
  }
  ctx.strokeStyle = "rgba(207,184,128,.42)";
  ctx.lineWidth = .8;
  ctx.beginPath(); ctx.moveTo(231,322); ctx.quadraticCurveTo(237,330,239,340);
  ctx.moveTo(233,351); ctx.lineTo(234,363);
  ctx.moveTo(231,379); ctx.lineTo(234,392); ctx.stroke();

  // Fine snow crystals and a restrained photographic grain.
  for (let i = 0; i < 650; i++) {
    const x = rand()*512, y = 369+rand()*143;
    ellipse(x,y,.18+rand()*.45,.2,`rgba(214,231,227,${rand()*.24})`);
  }
  const vignette = ctx.createRadialGradient(284,255,120,260,260,365);
  vignette.addColorStop(0,"rgba(1,9,18,0)");
  vignette.addColorStop(.7,"rgba(1,9,18,.06)");
  vignette.addColorStop(1,"rgba(1,9,18,.45)");
  ctx.fillStyle = vignette; ctx.fillRect(0,0,512,512);

  const image = ctx.getImageData(0,0,1024,1024);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = (rand() - .5) * 5;
    image.data[i] += n;
    image.data[i+1] += n;
    image.data[i+2] += n;
  }
  ctx.putImageData(image,0,0);
}