async function render(stage) {
  const W = 512, H = 512;
  const dpr = Math.min(2, window.devicePixelRatio || 1);
  stage.innerHTML = "";
  stage.style.cssText = "position:relative;overflow:hidden;background:#041320;width:512px;height:512px;";

  const canvas = document.createElement("canvas");
  canvas.width = W * dpr;
  canvas.height = H * dpr;
  canvas.style.cssText = "width:100%;height:100%;display:block;";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);

  let seed = 827341;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const layer = () => {
    const c = document.createElement("canvas");
    c.width = W * dpr;
    c.height = H * dpr;
    const x = c.getContext("2d");
    x.scale(dpr, dpr);
    return [c, x];
  };

  // Deep arctic sky
  const sky = ctx.createLinearGradient(0, 0, 0, 390);
  sky.addColorStop(0, "#020814");
  sky.addColorStop(.35, "#07182a");
  sky.addColorStop(.72, "#0b3041");
  sky.addColorStop(1, "#27616a");
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, W, H);

  // Subtle celestial haze
  const haze = ctx.createRadialGradient(336, 164, 10, 336, 164, 310);
  haze.addColorStop(0, "rgba(45,146,142,.15)");
  haze.addColorStop(.5, "rgba(16,73,88,.08)");
  haze.addColorStop(1, "rgba(0,0,0,0)");
  ctx.fillStyle = haze;
  ctx.fillRect(0, 0, W, 390);

  // Stars
  for (let i = 0; i < 180; i++) {
    const x = rnd() * W;
    const y = 8 + rnd() * 282;
    const r = rnd() < .08 ? .9 + rnd() * .75 : .18 + rnd() * .48;
    const a = .22 + rnd() * .63;
    ctx.fillStyle = `rgba(${190 + rnd() * 55},${220 + rnd() * 35},255,${a})`;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    if (r > 1.2) {
      ctx.strokeStyle = `rgba(210,245,255,${a * .3})`;
      ctx.lineWidth = .45;
      ctx.beginPath();
      ctx.moveTo(x - 3, y);
      ctx.lineTo(x + 3, y);
      ctx.moveTo(x, y - 3);
      ctx.lineTo(x, y + 3);
      ctx.stroke();
    }
  }

  // Aurora glow layer
  const [auroraCanvas, a] = layer();
  a.globalCompositeOperation = "screen";

  function auroraBand(points, width, colorStops, blur, alpha = 1) {
    a.save();
    a.globalAlpha = alpha;
    a.filter = `blur(${blur}px)`;
    const g = a.createLinearGradient(0, 20, 0, 310);
    colorStops.forEach(s => g.addColorStop(s[0], s[1]));
    a.strokeStyle = g;
    a.lineWidth = width;
    a.lineCap = "round";
    a.lineJoin = "round";
    a.beginPath();
    a.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i += 3) {
      a.bezierCurveTo(
        points[i][0], points[i][1],
        points[i + 1][0], points[i + 1][1],
        points[i + 2][0], points[i + 2][1]
      );
    }
    a.stroke();
    a.restore();
  }

  auroraBand(
    [[-55,72],[55,37],[109,121],[190,111],[267,101],[328,37],[573,45]],
    78,
    [[0,"rgba(67,225,191,0)"],[.24,"rgba(72,239,195,.42)"],[.62,"rgba(58,211,176,.25)"],[1,"rgba(27,116,149,0)"]],
    24,.95
  );
  auroraBand(
    [[-34,125],[50,73],[111,157],[198,141],[293,121],[345,60],[550,74]],
    36,
    [[0,"rgba(72,255,192,0)"],[.32,"rgba(87,255,194,.68)"],[.75,"rgba(70,199,185,.28)"],[1,"rgba(48,100,178,0)"]],
    11,.9
  );
  auroraBand(
    [[47,-25],[79,70],[162,97],[195,194],[225,272],[281,246],[316,183]],
    49,
    [[0,"rgba(105,105,255,.08)"],[.35,"rgba(83,234,206,.30)"],[.7,"rgba(103,255,175,.43)"],[1,"rgba(45,144,160,0)"]],
    19,.75
  );
  auroraBand(
    [[287,-50],[337,17],[312,91],[391,137],[430,171],[484,136],[566,117]],
    58,
    [[0,"rgba(111,101,255,.04)"],[.25,"rgba(95,224,212,.36)"],[.64,"rgba(95,255,180,.4)"],[1,"rgba(39,130,165,0)"]],
    19,.76
  );

  // Fine vertical aurora curtains
  a.filter = "blur(4px)";
  a.lineCap = "round";
  for (let i = 0; i < 80; i++) {
    const x = -15 + i * 7 + rnd() * 5;
    const base = 66 + Math.sin(i * .17) * 21 + Math.sin(i * .071) * 29;
    const len = 48 + rnd() * 122;
    const g = a.createLinearGradient(x, base, x, base + len);
    g.addColorStop(0, "rgba(135,255,211,0)");
    g.addColorStop(.15, `rgba(115,255,204,${.08 + rnd() * .16})`);
    g.addColorStop(1, "rgba(55,199,180,0)");
    a.strokeStyle = g;
    a.lineWidth = .7 + rnd() * 3.3;
    a.beginPath();
    a.moveTo(x, base);
    a.bezierCurveTo(x + 7, base + len * .3, x - 5, base + len * .72, x + 2, base + len);
    a.stroke();
  }
  ctx.drawImage(auroraCanvas, 0, 0, W, H);

  // Crisp aurora filaments
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  ctx.lineCap = "round";
  for (let j = 0; j < 10; j++) {
    ctx.strokeStyle = `rgba(129,255,213,${.12 + rnd() * .14})`;
    ctx.lineWidth = .45 + rnd() * 1.05;
    ctx.beginPath();
    ctx.moveTo(-20, 82 + j * 5);
    ctx.bezierCurveTo(85, 45 + j * 6, 118, 139 + j * 2, 211, 118 + j * 3);
    ctx.bezierCurveTo(315, 96 + j * 2, 339, 47 + j * 4, 535, 60 + j * 3);
    ctx.stroke();
  }
  ctx.restore();

  // Distant mountain silhouettes
  const mountains = ctx.createLinearGradient(0, 245, 0, 369);
  mountains.addColorStop(0, "#0a2637");
  mountains.addColorStop(1, "#183f4d");
  ctx.fillStyle = mountains;
  ctx.beginPath();
  ctx.moveTo(0, 326);
  ctx.lineTo(0, 296);
  ctx.lineTo(48, 264);
  ctx.lineTo(74, 288);
  ctx.lineTo(121, 242);
  ctx.lineTo(155, 281);
  ctx.lineTo(202, 253);
  ctx.lineTo(239, 296);
  ctx.lineTo(291, 254);
  ctx.lineTo(327, 282);
  ctx.lineTo(372, 239);
  ctx.lineTo(425, 286);
  ctx.lineTo(466, 259);
  ctx.lineTo(512, 299);
  ctx.lineTo(512, 372);
  ctx.closePath();
  ctx.fill();

  // Snow caps
  ctx.fillStyle = "rgba(173,215,221,.28)";
  ctx.beginPath();
  ctx.moveTo(92,270); ctx.lineTo(121,242); ctx.lineTo(145,269);
  ctx.lineTo(127,258); ctx.lineTo(120,267); ctx.lineTo(113,255); ctx.closePath();
  ctx.moveTo(345,265); ctx.lineTo(372,239); ctx.lineTo(400,266);
  ctx.lineTo(380,254); ctx.lineTo(372,262); ctx.lineTo(365,251); ctx.closePath();
  ctx.fill();

  // Atmospheric mist at horizon
  const mist = ctx.createLinearGradient(0, 277, 0, 382);
  mist.addColorStop(0, "rgba(129,205,207,0)");
  mist.addColorStop(.6, "rgba(153,218,217,.17)");
  mist.addColorStop(1, "rgba(205,235,231,.34)");
  ctx.fillStyle = mist;
  ctx.fillRect(0, 270, W, 115);

  // Snow field
  const snow = ctx.createLinearGradient(0, 330, 0, 512);
  snow.addColorStop(0, "#9dc7c6");
  snow.addColorStop(.28, "#c0d9d5");
  snow.addColorStop(.7, "#d9e7e2");
  snow.addColorStop(1, "#afc9c8");
  ctx.fillStyle = snow;
  ctx.beginPath();
  ctx.moveTo(0, 350);
  ctx.bezierCurveTo(104, 328, 180, 361, 278, 342);
  ctx.bezierCurveTo(376, 323, 447, 349, 512, 337);
  ctx.lineTo(512,512); ctx.lineTo(0,512); ctx.closePath();
  ctx.fill();

  // Rolling snow shadows
  ctx.fillStyle = "rgba(37,103,119,.13)";
  ctx.beginPath();
  ctx.moveTo(0,414);
  ctx.bezierCurveTo(110,386,180,430,285,405);
  ctx.bezierCurveTo(385,381,452,399,512,389);
  ctx.lineTo(512,436);
  ctx.bezierCurveTo(408,445,315,429,221,449);
  ctx.bezierCurveTo(116,470,61,438,0,463);
  ctx.closePath();
  ctx.fill();

  ctx.fillStyle = "rgba(255,255,255,.27)";
  ctx.beginPath();
  ctx.moveTo(0,370);
  ctx.bezierCurveTo(89,350,153,380,238,361);
  ctx.bezierCurveTo(322,342,415,358,512,347);
  ctx.lineTo(512,361);
  ctx.bezierCurveTo(407,369,344,357,244,376);
  ctx.bezierCurveTo(146,393,87,365,0,388);
  ctx.closePath();
  ctx.fill();

  // Igloo shadow
  ctx.save();
  ctx.filter = "blur(10px)";
  ctx.fillStyle = "rgba(7,41,52,.34)";
  ctx.beginPath();
  ctx.ellipse(390, 419, 125, 22, -.05, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();

  // Igloo warm internal glow
  const glow = ctx.createRadialGradient(316, 356, 5, 316, 356, 79);
  glow.addColorStop(0, "rgba(255,227,150,.9)");
  glow.addColorStop(.23, "rgba(255,212,126,.48)");
  glow.addColorStop(1, "rgba(255,200,105,0)");
  ctx.fillStyle = glow;
  ctx.fillRect(235, 274, 165, 160);

  // Igloo dome
  const domePath = new Path2D();
  domePath.moveTo(278, 391);
  domePath.bezierCurveTo(278, 314, 311, 258, 373, 245);
  domePath.bezierCurveTo(436, 249, 476, 307, 478, 390);
  domePath.quadraticCurveTo(383, 405, 278, 391);
  domePath.closePath();

  const dome = ctx.createRadialGradient(344, 301, 16, 401, 340, 145);
  dome.addColorStop(0, "#e8fbf2");
  dome.addColorStop(.25, "#cce8e2");
  dome.addColorStop(.62, "#94c2c3");
  dome.addColorStop(1, "#527f8c");
  ctx.fillStyle = dome;
  ctx.fill(domePath);

  ctx.save();
  ctx.clip(domePath);

  // Light and cool shading across the ice
  let domeLight = ctx.createLinearGradient(275, 0, 480, 0);
  domeLight.addColorStop(0, "rgba(255,247,204,.38)");
  domeLight.addColorStop(.28, "rgba(235,255,244,.16)");
  domeLight.addColorStop(.78, "rgba(42,105,123,.13)");
  domeLight.addColorStop(1, "rgba(13,54,72,.35)");
  ctx.fillStyle = domeLight;
  ctx.fillRect(270, 235, 215, 170);

  // Ice block seams
  ctx.strokeStyle = "rgba(46,100,112,.42)";
  ctx.lineWidth = 1.15;
  const rows = [
    [385, 16], [369, 22], [350, 27], [329, 32], [305, 40], [280, 50]
  ];
  for (let r = 0; r < rows.length; r++) {
    const y = rows[r][0];
    ctx.beginPath();
    ctx.moveTo(267, y);
    ctx.bezierCurveTo(326, y + 7, 418, y + 8, 487, y - 1);
    ctx.stroke();

    const cell = rows[r][1];
    const offset = r % 2 ? cell * .55 : 0;
    for (let x = 280 + offset; x < 485; x += cell) {
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + (x < 374 ? -4 : 4), y + 23);
      ctx.stroke();
    }
  }

  // Frost and glints on blocks
  for (let i = 0; i < 150; i++) {
    const x = 279 + rnd() * 202;
    const y = 247 + rnd() * 147;
    ctx.fillStyle = `rgba(240,255,251,${.06 + rnd() * .24})`;
    ctx.fillRect(x, y, .4 + rnd() * 2.4, .3 + rnd() * 1.2);
  }
  ctx.restore();

  // Dome rim highlight
  ctx.strokeStyle = "rgba(232,255,249,.64)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(280,380);
  ctx.bezierCurveTo(281,310,316,260,374,247);
  ctx.stroke();

  // Entrance tunnel body
  const entranceBody = new Path2D();
  entranceBody.moveTo(272,397);
  entranceBody.lineTo(272,356);
  entranceBody.bezierCurveTo(274,327,292,311,314,313);
  entranceBody.bezierCurveTo(338,316,350,337,350,365);
  entranceBody.lineTo(351,400);
  entranceBody.closePath();
  const eg = ctx.createLinearGradient(270, 320, 354, 395);
  eg.addColorStop(0, "#cce6dd");
  eg.addColorStop(.48, "#85b2b1");
  eg.addColorStop(1, "#4d7c86");
  ctx.fillStyle = eg;
  ctx.fill(entranceBody);
  ctx.strokeStyle = "rgba(35,83,94,.5)";
  ctx.lineWidth = 1.2;
  ctx.stroke(entranceBody);

  // Entrance blocks
  ctx.strokeStyle = "rgba(45,92,99,.43)";
  ctx.beginPath();
  ctx.moveTo(273,376); ctx.quadraticCurveTo(311,382,350,376);
  ctx.moveTo(276,349); ctx.quadraticCurveTo(311,355,346,349);
  ctx.moveTo(286,325); ctx.lineTo(292,350);
  ctx.moveTo(326,319); ctx.lineTo(323,352);
  ctx.moveTo(292,376); ctx.lineTo(291,400);
  ctx.moveTo(329,378); ctx.lineTo(332,400);
  ctx.stroke();

  // Warm doorway opening
  const door = new Path2D();
  door.moveTo(289,398);
  door.lineTo(289,360);
  door.bezierCurveTo(289,338,299,327,311,327);
  door.bezierCurveTo(325,327,334,341,334,361);
  door.lineTo(334,400);
  door.closePath();
  const dg = ctx.createRadialGradient(309,367,4,309,367,46);
  dg.addColorStop(0,"#fff0b6");
  dg.addColorStop(.36,"#f4c773");
  dg.addColorStop(.78,"#b87338");
  dg.addColorStop(1,"#3b4c4a");
  ctx.fillStyle = dg;
  ctx.fill(door);

  ctx.strokeStyle = "rgba(237,255,246,.65)";
  ctx.lineWidth = 2.5;
  ctx.stroke(door);

  // Light cast on snow
  ctx.save();
  ctx.globalCompositeOperation = "screen";
  const cast = ctx.createRadialGradient(309,405,3,309,405,102);
  cast.addColorStop(0,"rgba(255,220,145,.46)");
  cast.addColorStop(.45,"rgba(246,213,146,.16)");
  cast.addColorStop(1,"rgba(255,221,155,0)");
  ctx.fillStyle = cast;
  ctx.beginPath();
  ctx.ellipse(308,425,102,29,0,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // Footprints leading to the figure
  ctx.fillStyle = "rgba(49,94,103,.25)";
  const prints = [[198,472,9,4,-.25],[207,453,8,3,.2],[199,436,7,3,-.2],[211,421,6,2.5,.18],[214,406,5,2,-.15]];
  prints.forEach(p => {
    ctx.save();
    ctx.translate(p[0],p[1]);
    ctx.rotate(p[4]);
    ctx.beginPath();
    ctx.ellipse(0,0,p[2],p[3],0,0,Math.PI*2);
    ctx.fill();
    ctx.restore();
  });

  // Figure shadow
  ctx.save();
  ctx.filter = "blur(5px)";
  ctx.fillStyle = "rgba(15,44,52,.4)";
  ctx.beginPath();
  ctx.ellipse(230,423,28,7,-.08,0,Math.PI*2);
  ctx.fill();
  ctx.restore();

  // Solitary figure, looking toward igloo
  ctx.save();

  // Legs
  ctx.strokeStyle = "#081820";
  ctx.lineWidth = 8;
  ctx.lineCap = "round";
  ctx.beginPath();
  ctx.moveTo(224,381); ctx.lineTo(221,415);
  ctx.moveTo(239,381); ctx.lineTo(241,415);
  ctx.stroke();

  // Boots
  ctx.fillStyle = "#06151d";
  ctx.beginPath();
  ctx.ellipse(217,417,10,4,-.08,0,Math.PI*2);
  ctx.ellipse(244,417,10,4,.08,0,Math.PI*2);
  ctx.fill();

  // Parka body
  const coat = ctx.createLinearGradient(211,327,250,393);
  coat.addColorStop(0,"#18323a");
  coat.addColorStop(.55,"#0b2029");
  coat.addColorStop(1,"#07171f");
  ctx.fillStyle = coat;
  ctx.beginPath();
  ctx.moveTo(219,337);
  ctx.quadraticCurveTo(230,329,242,338);
  ctx.lineTo(251,383);
  ctx.quadraticCurveTo(233,394,211,383);
  ctx.lineTo(216,348);
  ctx.closePath();
  ctx.fill();

  // Arm angled slightly toward body
  ctx.strokeStyle = "#0a1d25";
  ctx.lineWidth = 9;
  ctx.beginPath();
  ctx.moveTo(218,348); ctx.lineTo(207,377);
  ctx.moveTo(243,348); ctx.lineTo(251,375);
  ctx.stroke();
  ctx.fillStyle = "#07171d";
  ctx.beginPath();
  ctx.arc(206,379,5,0,Math.PI*2);
  ctx.arc(252,377,5,0,Math.PI*2);
  ctx.fill();

  // Fur hood halo
  ctx.fillStyle = "#55676a";
  ctx.beginPath();
  ctx.arc(230,325,16,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = "#101f25";
  ctx.beginPath();
  ctx.arc(230,325,12,0,Math.PI*2);
  ctx.fill();

  // Face turned to the right, faintly lit
  const face = ctx.createRadialGradient(235,325,1,235,325,10);
  face.addColorStop(0,"#d9b48b");
  face.addColorStop(.5,"#9e765e");
  face.addColorStop(1,"#243237");
  ctx.fillStyle = face;
  ctx.beginPath();
  ctx.ellipse(234,325,7,9,-.12,0,Math.PI*2);
  ctx.fill();
  ctx.fillStyle = "#10191d";
  ctx.beginPath();
  ctx.arc(238,324,1,0,Math.PI*2);
  ctx.fill();

  // Hood rim and coat highlights from doorway
  ctx.strokeStyle = "rgba(246,210,142,.27)";
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(230,325,14,-1.25,1.25);
  ctx.moveTo(244,344); ctx.lineTo(249,377);
  ctx.stroke();

  ctx.strokeStyle = "rgba(119,193,190,.18)";
  ctx.beginPath();
  ctx.moveTo(217,340); ctx.lineTo(212,379);
  ctx.stroke();
  ctx.restore();

  // Fine blowing snow and foreground sparkle
  for (let i = 0; i < 170; i++) {
    const y = 337 + rnd() * 172;
    const x = rnd() * W;
    const r = .25 + rnd() * 1.05;
    const alpha = .08 + rnd() * .32;
    ctx.fillStyle = `rgba(244,255,252,${alpha})`;
    ctx.beginPath();
    ctx.ellipse(x,y,r * (1 + rnd()),r * .45,rnd() * Math.PI,0,Math.PI*2);
    ctx.fill();
  }

  // Vignette
  const vignette = ctx.createRadialGradient(256,260,170,256,260,390);
  vignette.addColorStop(0,"rgba(0,0,0,0)");
  vignette.addColorStop(.7,"rgba(0,7,13,.08)");
  vignette.addColorStop(1,"rgba(0,4,10,.58)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0,0,W,H);

  // Film-like grain
  ctx.save();
  ctx.globalCompositeOperation = "soft-light";
  for (let i = 0; i < 6000; i++) {
    const v = rnd() > .5 ? 255 : 0;
    ctx.fillStyle = `rgba(${v},${v},${v},${.008 + rnd() * .012})`;
    ctx.fillRect(rnd() * W, rnd() * H, .6, .6);
  }
  ctx.restore();

  await new Promise(resolve => requestAnimationFrame(resolve));
}