async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#c5b798";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 314159;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const rr = (a, b) => a + random() * (b - a);
  const path = d => new Path2D(d);
  const fill = (p, color) => { c.fillStyle = color; c.fill(p); };
  const stroke = (p, color, width = 1) => { c.strokeStyle = color; c.lineWidth = width; c.stroke(p); };
  const ellipse = (x, y, rx, ry, color, rotation = 0) => {
    c.beginPath(); c.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    c.fillStyle = color; c.fill();
  };
  const gradient = (x, y, xx, yy, stops) => {
    const g = c.createLinearGradient(x, y, xx, yy);
    stops.forEach(([p, color]) => g.addColorStop(p, color));
    return g;
  };
  function texture(p, bounds, n, light, dark, size = 1.2) {
    c.save(); c.clip(p);
    for (let i = 0; i < n; i++) {
      const x = rr(bounds[0], bounds[2]), y = rr(bounds[1], bounds[3]);
      c.globalAlpha = rr(.025, .17);
      c.fillStyle = random() < .48 ? light : dark;
      const s = rr(.2, size);
      c.fillRect(x, y, s, s * rr(.35, 1.4));
    }
    c.restore();
  }

  // Warm, hazy open country.
  c.fillStyle = gradient(0, 0, 0, 365, [
    [0, "#9eafad"], [.48, "#d1cdb5"], [.83, "#e5d6ad"], [1, "#cab98d"]
  ]);
  c.fillRect(0, 0, 512, 512);
  const glow = c.createRadialGradient(96, 99, 0, 96, 99, 250);
  glow.addColorStop(0, "rgba(255,240,198,.42)");
  glow.addColorStop(1, "rgba(255,240,198,0)");
  c.fillStyle = glow; c.fillRect(0, 0, 512, 380);
  fill(path("M0 322 Q53 290 102 308 Q168 278 228 306 Q279 276 338 302 Q422 276 512 310 L512 380 L0 380Z"), "#aaa98a");
  fill(path("M0 341 Q83 310 163 332 Q240 306 311 327 Q404 312 512 332 L512 391 L0 391Z"), "#a9a47d");

  function tree(x, y, s, alpha) {
    c.save(); c.translate(x, y); c.scale(s, s); c.globalAlpha = alpha;
    fill(path("M-3 0 L0 -55 L-22 -76 L-19 -79 L3 -61 L22 -83 L26 -82 L6 -54 L5 0Z"), "#655f45");
    for (let i = 0; i < 38; i++) {
      const xx = rr(-62, 62);
      ellipse(xx, -83 + Math.abs(xx) * .12 + rr(-7, 7), rr(10, 24), rr(4, 8), "#747954");
    }
    c.restore();
  }
  tree(447, 339, .79, .43);
  tree(69, 332, .43, .26);
  tree(270, 329, .38, .28);
  c.fillStyle = gradient(0, 329, 0, 512, [[0, "#b2aa7b"], [.4, "#b4a379"], [1, "#99896a"]]);
  fill(path("M0 344 Q110 330 247 345 Q398 329 512 343 L512 512 L0 512Z"), c.fillStyle);

  for (let i = 0; i < 3800; i++) {
    const y = rr(340, 512), x = rr(0, 512);
    const depth = (y - 335) / 177;
    c.strokeStyle = ["#827e53", "#cec094", "#9a8e60", "#bba975"][i % 4];
    c.globalAlpha = rr(.15, .55);
    c.lineWidth = rr(.35, .8);
    c.beginPath(); c.moveTo(x, y);
    c.lineTo(x + rr(-3, 3) * depth, y - rr(2, 13) * depth); c.stroke();
  }
  c.globalAlpha = 1;

  function shadow(x, y, rx, ry, opacity) {
    c.save(); c.translate(x, y); c.scale(rx, ry);
    const g = c.createRadialGradient(0, 0, .05, 0, 0, 1);
    g.addColorStop(0, `rgba(52,46,31,${opacity})`);
    g.addColorStop(1, "rgba(52,46,31,0)");
    c.fillStyle = g; c.beginPath(); c.arc(0, 0, 1, 0, Math.PI * 2); c.fill();
    c.restore();
  }
  shadow(379, 443, 105, 18, .34);
  shadow(163, 427, 117, 25, .45);

  // Giraffe: the far legs and tail sit behind the body.
  const backLeg1 = path("M369 315 Q381 328 378 351 L369 384 L367 434 L356 437 L357 425 L358 382 L360 348 L357 321Z");
  const backLeg2 = path("M426 312 L440 324 L428 362 L433 392 L434 437 L424 440 L421 393 L415 366 L416 332Z");
  fill(backLeg1, "#a98149"); fill(backLeg2, "#aa824a");
  stroke(path("M444 286 Q462 310 457 342 Q455 354 463 363"), "#82704a", 3);
  fill(path("M462 352 Q473 360 469 377 Q460 372 458 363Z"), "#493f2c");

  const nearLeg1 = path("M341 309 Q350 308 361 326 L355 362 Q351 378 350 391 L349 439 Q346 446 336 442 L338 430 L338 389 L341 358 L339 334Z");
  const nearLeg2 = path("M410 310 Q426 309 434 320 L421 361 Q416 369 420 382 L428 432 L427 442 L416 443 L415 434 L408 390 Q402 371 406 359 L412 337Z");
  const torso = path("M335 277 Q354 268 382 276 Q410 273 433 285 Q451 294 447 315 Q439 335 416 335 Q389 337 367 328 Q343 328 332 308Z");
  const neck = path("M309 121 Q320 121 334 118 Q332 157 343 197 Q350 232 365 279 L346 311 Q330 300 325 277 Q320 241 315 212 Q309 170 309 121Z");
  const head = path("M311 93 Q326 89 339 101 Q344 113 333 126 L317 134 Q306 140 296 137 L283 131 Q279 127 284 122 L300 112Z");

  const animal = new Path2D();
  [nearLeg1, nearLeg2, torso, neck, head].forEach(p => animal.addPath(p));
  fill(animal, gradient(293, 210, 450, 260, [
    [0, "#e5c284"], [.26, "#d9b272"], [.62, "#c99e60"], [1, "#af844a"]
  ]));
  stroke(animal, "rgba(111,80,42,.3)", .65);

  function spots(p, box, spacingX, spacingY, darkness = 1) {
    c.save(); c.clip(p);
    let row = 0;
    for (let y = box[1]; y < box[3]; y += spacingY) {
      row++;
      for (let x = box[0] - spacingX; x < box[2] + spacingX; x += spacingX) {
        const xx = x + (row % 2) * spacingX * .5 + rr(-2, 2);
        const yy = y + rr(-3, 3);
        const rx = spacingX * rr(.33, .45), ry = spacingY * rr(.34, .46);
        c.beginPath();
        const count = 6;
        for (let k = 0; k < count; k++) {
          const a = k * Math.PI * 2 / count + .2;
          const r = rr(.85, 1.12);
          const px = xx + Math.cos(a) * rx * r, py = yy + Math.sin(a) * ry * r;
          k ? c.lineTo(px, py) : c.moveTo(px, py);
        }
        c.closePath();
        const v = Math.floor(rr(-10, 13));
        c.fillStyle = `rgb(${133 + v},${88 + v},${43 + Math.floor(v / 2)})`;
        c.globalAlpha = darkness;
        c.fill();
        c.lineWidth = .6; c.strokeStyle = "rgba(105,68,32,.25)"; c.stroke();
      }
    }
    c.restore();
  }
  spots(backLeg1, [350, 320, 380, 429], 10, 16, .85);
  spots(backLeg2, [410, 320, 440, 428], 10, 16, .85);
  spots(neck, [302, 136, 366, 305], 19, 23);
  spots(torso, [333, 279, 450, 340], 24, 25);
  spots(nearLeg1, [333, 329, 363, 422], 10, 16, .8);
  spots(nearLeg2, [402, 331, 433, 426], 10, 16, .85);
  spots(head, [300, 96, 340, 126], 12, 13, .8);

  c.save(); c.clip(animal);
  fill(path("M309 128 Q309 200 329 281 Q333 310 361 318 Q412 332 448 310 L458 350 L326 351 L298 130Z"),
    gradient(320, 260, 353, 260, [[0, "rgba(81,55,29,.26)"], [.65, "rgba(95,61,27,0)"], [1, "rgba(70,48,26,.13)"]]));
  stroke(path("M318 144 Q321 213 340 274"), "rgba(255,224,164,.24)", 5);
  c.restore();
  texture(animal, [280, 90, 450, 445], 13000, "#fff0c3", "#644422", .65);

  // Short bristled mane down the back of the neck.
  stroke(path("M333 121 Q333 164 344 205 Q352 246 365 279"), "#735131", 3.7);
  for (let i = 0; i < 95; i++) {
    const t = i / 94;
    const y = 125 + t * 153;
    const x = 332 + 32 * t * t;
    stroke(path(`M${x} ${y} l${rr(2, 4)} ${rr(-1, 2)}`), "#62452b", .65);
  }
  stroke(path("M346 333 Q349 353 345 374"), "rgba(104,74,37,.4)", 1);
  stroke(path("M422 337 L412 365 Q408 374 414 390"), "rgba(91,63,34,.4)", 1);
  [ [336,439,349,446], [356,434,367,440], [416,439,428,446], [424,435,435,442] ].forEach(b => {
    fill(path(`M${b[0]+2} ${b[1]} L${b[2]-1} ${b[1]-1} L${b[2]} ${b[3]} Q${(b[0]+b[2])/2} ${b[3]+2} ${b[0]} ${b[3]}Z`), "#514735");
  });

  // Ears, ossicones and facial anatomy.
  fill(path("M330 101 Q340 79 354 83 Q353 98 335 105Z"), "#c5a06b");
  fill(path("M334 99 Q343 86 351 86 Q345 97 334 101Z"), "#796449");
  stroke(path("M335 101 Q346 90 351 86"), "#e3c692", 1);
  fill(path("M312 99 Q296 94 295 81 Q307 79 319 95Z"), "#d5b480");
  fill(path("M312 96 Q302 91 299 84 Q309 86 315 95Z"), "#8d7050");
  stroke(path("M319 96 L315 76"), "#b38e59", 5);
  stroke(path("M330 96 L332 76"), "#b99460", 5);
  ellipse(314.8, 74.5, 4, 4.2, "#5b4832");
  ellipse(332.4, 74.3, 3.9, 4.3, "#58432f");
  stroke(path("M315 80 L318 93"), "#e2c18a", 1.3);

  fill(path("M302 114 Q296 119 283 123 Q278 128 286 132 L299 135 Q306 130 307 125Z"), "#c8aa79");
  ellipse(286, 126.6, 2.5, 1.5, "#554c39", -.3);
  stroke(path("M282 130 Q291 133 299 131"), "#746046", .9);
  stroke(path("M302 137 Q313 139 318 132"), "#967447", 1.4);
  ellipse(319, 110, 5, 4.1, "#a57b48", -.2);
  ellipse(319, 109.7, 3.3, 2.8, "#2e2b22", -.2);
  ellipse(318.1, 108.7, .9, .8, "#eee0b6");
  stroke(path("M314 108 Q319 104 324 108"), "#5c452a", 1.2);
  for (let i = 0; i < 5; i++) {
    stroke(path(`M${315 + i * 1.5} 107 L${314 + i * 1.7} ${104 - random() * 2}`), "#3c3325", .55);
  }
  stroke(path("M327 116 Q324 123 316 126"), "rgba(109,76,39,.45)", 1);

  // A massive weathered stone mushroom in the foreground.
  const stem = path("M130 263 Q145 256 169 266 Q166 304 170 334 Q172 373 188 410 Q190 420 173 424 Q149 432 119 422 Q111 419 118 406 Q130 374 128 341 Q128 300 130 263Z");
  fill(stem, gradient(115, 330, 186, 337, [[0, "#8a887c"], [.3, "#b4b1a0"], [.58, "#aaa898"], [.85, "#797b70"], [1, "#62695d"]]));
  c.save(); c.clip(stem);
  for (let i = 0; i < 45; i++) {
    const x = rr(119, 185);
    c.strokeStyle = random() < .5 ? "rgba(60,65,57,.11)" : "rgba(231,227,202,.15)";
    c.lineWidth = rr(.4, 3);
    c.beginPath(); c.moveTo(x, 276);
    c.bezierCurveTo(x - 5, 324, x + rr(-8, 8), 372, x + rr(-13, 16), 425); c.stroke();
  }
  const stemShade = c.createLinearGradient(0, 275, 0, 354);
  stemShade.addColorStop(0, "rgba(37,43,36,.67)");
  stemShade.addColorStop(1, "rgba(37,43,36,0)");
  c.fillStyle = stemShade; c.fillRect(105, 260, 95, 170);
  c.restore();
  texture(stem, [112, 263, 190, 432], 15000, "#f2edd7", "#424c42", 1.25);

  const underside = path("M35 260 Q75 245 144 251 Q224 244 269 259 Q267 274 242 281 Q200 295 154 291 Q83 292 45 275 Q36 270 35 260Z");
  fill(underside, gradient(0, 254, 0, 294, [[0, "#88877a"], [.45, "#696f63"], [1, "#535e52"]]));
  c.save(); c.clip(underside);
  for (let i = 0; i < 85; i++) {
    const x = 34 + i * 2.8;
    stroke(path(`M151 276 Q${(x + 151) / 2} ${280 + rr(-3, 5)} ${x} ${266 + rr(-3, 7)}`), i % 3 ? "rgba(192,189,164,.13)" : "rgba(39,47,38,.22)", rr(.4, 1.1));
  }
  c.restore();
  texture(underside, [33, 249, 272, 296], 6500, "#cbc9b3", "#333e32", 1.3);

  const cap = path("M34 259 Q39 245 52 232 Q69 213 91 203 Q109 192 137 191 Q167 187 193 198 Q222 207 242 229 Q260 244 270 260 Q265 268 252 268 Q231 272 213 271 Q190 277 166 273 Q143 278 122 273 Q96 276 78 270 Q57 274 43 267 Q33 267 34 259Z");
  fill(cap, gradient(94, 191, 183, 278, [[0, "#c4c0aa"], [.25, "#b6b4a1"], [.65, "#999d8e"], [1, "#777e70"]]));
  c.save(); c.clip(cap);
  for (let i = 0; i < 460; i++) {
    const x = rr(31, 273), y = rr(189, 279);
    const r = rr(2, 17);
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, random() < .5 ? "rgba(224,218,187,.12)" : "rgba(51,65,52,.13)");
    g.addColorStop(1, "rgba(90,100,80,0)");
    c.fillStyle = g; c.fillRect(x - r, y - r, r * 2, r * 2);
  }
  for (let i = 0; i < 160; i++) {
    const x = rr(38, 264), y = rr(198, 271), r = rr(.6, 4);
    ellipse(x, y, r, r * rr(.3, .7), random() < .5 ? "rgba(205,204,170,.19)" : "rgba(73,87,64,.19)");
  }
  c.restore();
  texture(cap, [33, 190, 271, 278], 26000, "#eeead2", "#414f41", 1.4);

  // Fine faults, shallow chips and pale mineral seams.
  const cracks = [
    "M89 207 l8 9 -3 9 9 8 -1 8 8 5",
    "M97 216 l12 1 7 5",
    "M196 204 l-7 13 4 8 -10 13 3 9 -8 7",
    "M192 225 l14 4 8 -2",
    "M53 251 l17 -5 10 3 6 -3",
    "M223 250 l-11 4 -3 10",
    "M138 198 l5 7 11 2",
    "M147 367 l-4 11 3 8 -5 15",
    "M167 301 l-4 10 4 12"
  ];
  cracks.forEach((d, i) => {
    stroke(path(d), i < 7 ? "rgba(55,68,56,.35)" : "rgba(56,64,54,.3)", .75);
    c.save(); c.translate(.7, .7); stroke(path(d), "rgba(226,222,194,.25)", .55); c.restore();
  });
  stroke(path("M40 259 Q55 266 78 265 M94 270 L119 270 M178 270 Q200 273 216 268 M239 265 L258 263"), "rgba(212,212,185,.38)", 1.4);
  for (let i = 0; i < 240; i++) {
    const x = rr(119, 187), y = rr(401, 424);
    c.save(); c.clip(stem);
    ellipse(x, y, rr(.5, 2.6), rr(.3, 1.6), ["#6e7953", "#818563", "#596a4b", "#a4a17a"][i % 4]);
    c.restore();
  }

  // Small stones and sparse dry stems anchor both subjects.
  for (let i = 0; i < 34; i++) {
    const x = rr(15, 501), y = rr(412, 500), r = rr(1, 5);
    shadow(x + 1, y + 1, r * 1.6, r * .5, .2);
    ellipse(x, y, r, r * .47, ["#a7a18b", "#827f6c", "#beb59a"][i % 3], rr(-.3, .3));
    ellipse(x - r * .2, y - r * .16, r * .65, r * .15, "rgba(225,216,187,.3)");
  }
  function tuft(x, y, size) {
    for (let j = 0; j < 14; j++) {
      const dx = rr(-size, size), h = rr(size * .3, size * 1.5);
      c.beginPath(); c.moveTo(x + rr(-3, 3), y);
      c.quadraticCurveTo(x + dx * .3, y - h * .7, x + dx, y - h);
      c.strokeStyle = ["#777749", "#a39866", "#cfbd85", "#898252"][j % 4];
      c.lineWidth = rr(.5, 1.1); c.stroke();
      if (j % 4 === 0) ellipse(x + dx, y - h, .8, 2.6, "#b3a371", -.2);
    }
  }
  tuft(102, 430, 18); tuft(191, 428, 15);
  tuft(307, 456, 17); tuft(466, 450, 20);
  tuft(43, 477, 24); tuft(239, 493, 22);
  tuft(391, 480, 13);

  // Photographic grain and gentle edge falloff.
  const vignette = c.createRadialGradient(253, 235, 160, 256, 256, 365);
  vignette.addColorStop(0, "rgba(45,44,31,0)");
  vignette.addColorStop(1, "rgba(43,41,28,.21)");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
  const grain = document.createElement("canvas");
  grain.width = grain.height = 512;
  const gc = grain.getContext("2d");
  const image = gc.createImageData(512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = random() > .5 ? 255 : 0;
    image.data[i] = image.data[i + 1] = image.data[i + 2] = n;
    image.data[i + 3] = Math.floor(rr(2, 12));
  }
  gc.putImageData(image, 0, 0);
  c.drawImage(grain, 0, 0, 512, 512);
}