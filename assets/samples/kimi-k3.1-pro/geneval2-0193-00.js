async function render(stage) {
  stage.replaceChildren();
  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  canvas.style.display = "block";
  stage.appendChild(canvas);

  const ctx = canvas.getContext("2d");
  ctx.scale(2, 2);

  let seed = 927341;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  function fillPath(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill(p);
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke(p);
    }
    return p;
  }

  function strokePath(d, color, width = 1) {
    const p = new Path2D(d);
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.stroke(p);
  }

  function ellipse(x, y, rx, ry, fill, rotation = 0, stroke, width = 1) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.strokeStyle = stroke;
      ctx.lineWidth = width;
      ctx.stroke();
    }
  }

  function softEllipse(x, y, rx, ry, inner, outer) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(rx, ry);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, inner);
    g.addColorStop(1, outer);
    ctx.fillStyle = g;
    ctx.fillRect(-1, -1, 2, 2);
    ctx.restore();
  }

  // Humid, softly lit wetland sky.
  let g = ctx.createLinearGradient(0, 0, 0, 270);
  g.addColorStop(0, "#9fbfc4");
  g.addColorStop(0.52, "#d2ddd5");
  g.addColorStop(1, "#f1dfc5");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 512, 285);

  softEllipse(92, 72, 116, 94, "rgba(255,239,199,.48)", "rgba(255,239,199,0)");
  softEllipse(350, 78, 150, 40, "rgba(247,244,226,.30)", "rgba(247,244,226,0)");
  softEllipse(406, 115, 105, 27, "rgba(255,248,231,.24)", "rgba(255,248,231,0)");
  softEllipse(184, 143, 134, 27, "rgba(244,239,220,.18)", "rgba(244,239,220,0)");

  // Distant low shoreline.
  fillPath(
    "M0 218 C39 211 67 215 98 207 C128 201 155 211 188 207 C225 199 252 210 284 205 C326 197 353 207 390 201 C431 194 467 202 512 194 L512 241 L0 241 Z",
    "#879b82"
  );
  fillPath(
    "M0 222 C68 215 107 224 166 214 C221 207 267 222 329 211 C387 204 443 212 512 204 L512 239 L0 239 Z",
    "rgba(91,116,94,.62)"
  );

  for (let i = 0; i < 115; i++) {
    const x = rnd() * 512;
    const y = 207 + rnd() * 20;
    const h = 3 + rnd() * 17;
    strokePath(
      `M${x.toFixed(1)} ${y.toFixed(1)} Q${(x + rnd() * 3 - 1.5).toFixed(1)} ${(y - h * .55).toFixed(1)} ${(x + rnd() * 5 - 2.5).toFixed(1)} ${(y - h).toFixed(1)}`,
      `rgba(65,88,70,${.12 + rnd() * .22})`,
      .45 + rnd() * .55
    );
  }

  // Shallow water.
  g = ctx.createLinearGradient(0, 222, 0, 397);
  g.addColorStop(0, "#a9beb0");
  g.addColorStop(.35, "#b7c8b9");
  g.addColorStop(.72, "#c8c7aa");
  g.addColorStop(1, "#c9b995");
  ctx.fillStyle = g;
  ctx.fillRect(0, 224, 512, 185);

  for (let i = 0; i < 100; i++) {
    const y = 230 + rnd() * 153;
    const x = rnd() * 512;
    const len = 5 + rnd() * (y - 190) * .34;
    strokePath(
      `M${x.toFixed(1)} ${y.toFixed(1)} Q${(x + len * .45).toFixed(1)} ${(y - 1).toFixed(1)} ${(x + len).toFixed(1)} ${y.toFixed(1)}`,
      rnd() > .42 ? `rgba(241,235,204,${.08 + rnd() * .2})` : `rgba(72,111,105,${.04 + rnd() * .12})`,
      .45 + rnd() * .65
    );
  }

  softEllipse(117, 246, 150, 22, "rgba(246,228,188,.20)", "rgba(246,228,188,0)");
  softEllipse(383, 283, 116, 15, "rgba(242,229,199,.14)", "rgba(242,229,199,0)");

  // Muddy sandy foreground.
  g = ctx.createLinearGradient(0, 346, 0, 512);
  g.addColorStop(0, "rgba(190,178,142,.30)");
  g.addColorStop(.18, "#b9aa83");
  g.addColorStop(.62, "#a28e68");
  g.addColorStop(1, "#817154");
  ctx.fillStyle = g;
  ctx.fillRect(0, 346, 512, 166);

  fillPath(
    "M0 366 C68 351 126 370 186 358 C251 345 299 366 361 352 C422 340 470 349 512 342 L512 377 C443 366 391 382 329 370 C268 360 217 380 151 369 C91 360 43 378 0 372 Z",
    "rgba(215,200,158,.36)"
  );

  for (let i = 0; i < 430; i++) {
    const x = rnd() * 512;
    const y = 361 + rnd() * 151;
    const r = .25 + rnd() * 1.2;
    ellipse(x, y, r * (1 + rnd() * 2), r * .45, rnd() > .5 ? "rgba(68,59,43,.12)" : "rgba(238,219,171,.15)");
  }

  // Sparse reeds, kept away from the animals' silhouettes.
  for (let i = 0; i < 34; i++) {
    const left = i < 17;
    const x = left ? rnd() * 35 : 482 + rnd() * 30;
    const y = 373 + rnd() * 139;
    const h = 18 + rnd() * 62;
    const bend = (rnd() - .5) * 15;
    strokePath(`M${x} ${y} Q${x + bend * .25} ${y - h * .55} ${x + bend} ${y - h}`, `rgba(62,75,48,${.24 + rnd() * .28})`, .7 + rnd());
    if (rnd() > .55) {
      strokePath(`M${x + bend * .45} ${y - h * .52} q${left ? 9 : -9} -8 ${left ? 14 : -14} -5`, "rgba(78,87,53,.35)", .7);
    }
  }

  function drawFlamingo(x, y, s, type, lifted = false) {
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(s, s);

    // Contact shadow and a broken reflection in the shallow water.
    ellipse(2, 122, 31, 5.5, "rgba(54,59,45,.16)");
    ctx.save();
    ctx.globalAlpha = .12;
    strokePath("M-7 124 Q-12 132 -6 139 M-3 126 Q2 134 -2 143 M12 124 Q17 131 13 136", "#b86f74", 2);
    strokePath("M-21 133 Q-2 130 19 133 M-15 141 Q1 139 13 141", "#f1c1ad", 1);
    ctx.restore();

    function leg(d, dark = false) {
      strokePath(d, dark ? "#9b6868" : "#b96870", 2.5);
      strokePath(d, dark ? "#c38a83" : "#e39a91", .85);
    }

    leg("M9 14 L16 62 L7 118", true);
    if (lifted) {
      leg("M-7 15 L-13 58 L2 72 L-4 83");
      ellipse(7, 118, 2.1, 2.5, "#9d6668");
      strokePath("M7 118 l-10 3 M7 118 l8 3 M7 118 l1 4", "#966568", 1.25);
    } else {
      leg("M-8 15 L-15 62 L-7 118");
      ellipse(-15, 62, 1.9, 2.2, "#a56d70");
      ellipse(16, 62, 1.8, 2.2, "#96666a");
      strokePath("M-7 118 l-11 3 M-7 118 l9 3 M-7 118 l1 4 M7 118 l-7 4 M7 118 l11 2", "#956267", 1.2);
    }

    let neck, hx, hy, angle;
    if (type === "tall") {
      neck = "M-24 -7 C-47 -29 -43 -58 -27 -77 C-13 -93 -22 -111 -8 -122 C0 -129 10 -128 16 -123";
      hx = 15; hy = -123; angle = .08;
    } else if (type === "curved") {
      neck = "M-24 -7 C-50 -27 -47 -58 -28 -75 C-10 -91 -3 -105 -13 -117 C-22 -128 -17 -138 -4 -139";
      hx = -3; hy = -139; angle = .18;
    } else if (type === "feeding") {
      neck = "M-24 -5 C-50 -18 -53 -45 -38 -58 C-20 -73 3 -62 -2 -44 C-7 -27 -34 -25 -44 -6 C-52 8 -54 27 -62 39";
      hx = -63; hy = 40; angle = 1.88;
    } else {
      neck = "M-23 -7 C-48 -25 -48 -55 -29 -68 C-8 -82 14 -69 14 -49 C14 -33 5 -25 3 -18";
      hx = 3; hy = -17; angle = .88;
    }

    strokePath(neck, "#bf777e", 11);
    strokePath(neck, "#eda39f", 8.2);
    ctx.save();
    ctx.translate(-1.25, -.7);
    strokePath(neck, "rgba(255,205,188,.72)", 2.6);
    ctx.restore();

    // Body, black flight feathers, and layered wing.
    g = ctx.createLinearGradient(-18, -31, 14, 27);
    g.addColorStop(0, "#ffd4c5");
    g.addColorStop(.35, "#f4aaa5");
    g.addColorStop(.72, "#df888e");
    g.addColorStop(1, "#b96876");
    const body = fillPath(
      "M-42 -3 C-41 -22 -17 -33 11 -28 C35 -25 47 -12 43 4 C39 20 15 29 -11 24 C-31 21 -43 12 -42 -3 Z",
      g,
      "rgba(151,87,93,.38)",
      .8
    );

    fillPath("M27 -17 C42 -14 48 -7 53 1 L39 0 L51 9 C42 13 33 9 26 5 Z", "#4c4950");
    fillPath("M31 -13 C42 -10 46 -5 48 -1 L34 -2 Z", "#74616a");

    g = ctx.createLinearGradient(-17, -24, 15, 18);
    g.addColorStop(0, "#ffc9bb");
    g.addColorStop(.5, "#ed9999");
    g.addColorStop(1, "#cb737f");
    fillPath(
      "M-25 -14 C-10 -29 20 -24 33 -10 C39 -3 34 9 23 14 C6 21 -15 14 -28 3 C-31 -3 -30 -9 -25 -14 Z",
      g
    );

    for (let i = 0; i < 8; i++) {
      const yy = -12 + i * 3.1;
      strokePath(
        `M${-21 + i * .55} ${yy} C-5 ${yy - 8} 16 ${yy - 5} ${29 - i * .7} ${yy + 5}`,
        i % 2 ? "rgba(255,207,190,.35)" : "rgba(151,76,88,.22)",
        .85
      );
    }
    strokePath("M-31 7 C-15 22 13 26 31 14", "rgba(255,188,175,.25)", 1.1);

    ctx.save();
    ctx.clip(body);
    for (let i = 0; i < 32; i++) {
      const fx = -36 + rnd() * 72;
      const fy = -23 + rnd() * 43;
      strokePath(`M${fx} ${fy} q4 -2 8 0`, rnd() > .5 ? "rgba(255,225,207,.18)" : "rgba(133,70,81,.10)", .55);
    }
    ctx.restore();

    // Head and characteristically bent bill.
    ctx.save();
    ctx.translate(hx, hy);
    ctx.rotate(angle);
    g = ctx.createLinearGradient(-7, -8, 5, 8);
    g.addColorStop(0, "#ffd0bd");
    g.addColorStop(.65, "#ed9b98");
    g.addColorStop(1, "#c97881");
    ellipse(0, 0, 10.5, 7.8, g, 0, "rgba(151,84,91,.3)", .6);
    fillPath(
      "M7 -3 C14 -4 21 -2 24 2 C26 7 22 14 16 18 L12 13 C16 9 15 6 8 5 Z",
      "#f0c1a9",
      "rgba(127,84,82,.4)",
      .55
    );
    fillPath("M20 0 C24 1 26 4 24 8 C22 13 19 16 16 18 L12 13 C16 9 17 4 20 0 Z", "#34343b");
    strokePath("M9 4 Q14 5 17 4", "rgba(132,75,73,.48)", .65);
    ellipse(2.8, -3, 1.55, 1.55, "#f5d47a");
    ellipse(3, -3, .9, .95, "#25262b");
    ellipse(2.65, -3.35, .28, .28, "#fffbe8");
    ctx.restore();

    ctx.restore();
  }

  // Five flamingos at different depths and in different poses.
  drawFlamingo(395, 231, .64, "curved");
  drawFlamingo(451, 275, .55, "tall");
  drawFlamingo(322, 272, .82, "tall");
  drawFlamingo(261, 313, .70, "feeding");
  drawFlamingo(379, 329, .91, "preen", true);

  // Pig's soft contact shadow.
  softEllipse(122, 433, 105, 17, "rgba(49,42,32,.34)", "rgba(49,42,32,0)");
  ellipse(119, 432, 76, 8, "rgba(54,43,32,.13)");

  // Curled tail behind the body.
  strokePath("M192 321 C209 306 222 309 219 321 C216 333 201 328 205 318 C208 312 216 317 211 321", "#a96762", 5);
  strokePath("M192 319 C208 306 219 310 217 319 C215 326 207 326 206 321", "#e5a093", 2);

  // Far legs.
  g = ctx.createLinearGradient(0, 353, 0, 433);
  g.addColorStop(0, "#c77f75");
  g.addColorStop(1, "#9b625b");
  fillPath("M89 350 L113 353 L110 407 L116 426 Q110 434 94 429 L92 421 L96 405 Z", g);
  fillPath("M153 354 L177 354 L175 405 L181 425 Q174 433 158 428 L156 420 L161 403 Z", g);
  fillPath("M93 422 Q104 426 115 422 L116 429 Q105 436 94 429 Z", "#66534b");
  fillPath("M157 421 Q168 425 179 421 L181 427 Q171 434 158 428 Z", "#66534b");

  // Near legs, subsequently overlapped by the torso.
  g = ctx.createLinearGradient(0, 356, 0, 437);
  g.addColorStop(0, "#db9183");
  g.addColorStop(.62, "#bd776c");
  g.addColorStop(1, "#9c6259");
  fillPath("M106 357 C117 354 127 359 129 369 L126 410 L132 428 C127 436 111 436 106 429 L111 408 Z", g, "rgba(119,73,66,.28)", .8);
  fillPath("M171 354 C183 351 191 358 191 370 L187 409 L193 428 C187 436 172 435 167 428 L173 407 Z", g, "rgba(119,73,66,.28)", .8);
  fillPath("M106 425 Q119 430 130 424 L132 429 Q125 437 107 431 Z", "#584a45");
  fillPath("M168 424 Q180 429 191 424 L193 429 Q184 437 168 430 Z", "#584a45");
  strokePath("M119 428 L119 434 M181 428 L181 434", "rgba(33,31,29,.55)", .8);

  // Main torso.
  g = ctx.createLinearGradient(85, 282, 148, 396);
  g.addColorStop(0, "#f3b8a6");
  g.addColorStop(.24, "#e7a091");
  g.addColorStop(.58, "#d3897d");
  g.addColorStop(.84, "#bb766c");
  g.addColorStop(1, "#9f645c");
  const pigBody = fillPath(
    "M76 301 C102 282 150 281 179 298 C202 311 213 339 202 363 C193 384 169 393 135 390 L103 385 C80 381 66 365 63 341 C60 324 64 310 76 301 Z",
    g,
    "rgba(116,70,64,.38)",
    1
  );

  ctx.save();
  ctx.clip(pigBody);
  softEllipse(121, 302, 74, 28, "rgba(255,220,197,.27)", "rgba(255,220,197,0)");
  softEllipse(180, 363, 42, 38, "rgba(105,60,53,.15)", "rgba(105,60,53,0)");

  // Irregular dried mud on the belly and rear.
  fillPath("M73 356 C89 348 96 359 110 355 C126 351 131 364 145 360 C160 355 174 361 184 373 L181 393 L90 391 Z", "rgba(104,82,60,.20)");
  fillPath("M176 313 C190 317 198 330 197 343 C186 338 182 344 174 337 C166 330 170 322 176 313 Z", "rgba(116,81,61,.15)");
  for (let i = 0; i < 55; i++) {
    const x = 69 + rnd() * 132;
    const y = 294 + rnd() * 91;
    const len = 1.2 + rnd() * 3.2;
    strokePath(`M${x} ${y} l${(-.7 - rnd()).toFixed(2)} ${(-len).toFixed(2)}`, rnd() > .48 ? "rgba(255,224,201,.22)" : "rgba(112,66,59,.14)", .45);
  }
  for (let i = 0; i < 26; i++) {
    ellipse(73 + rnd() * 125, 350 + rnd() * 37, 1 + rnd() * 4, .6 + rnd() * 2, "rgba(80,65,48,.10)", rnd());
  }
  ctx.restore();

  strokePath("M86 300 C111 287 150 288 174 300", "rgba(255,215,192,.35)", 1.4);
  strokePath("M193 335 C199 351 192 367 180 375", "rgba(114,63,59,.22)", 1.2);
  strokePath("M95 381 Q133 391 165 384", "rgba(100,60,54,.18)", 1);

  // Ears behind and around the head.
  fillPath("M83 315 C84 298 91 286 103 282 C105 297 101 311 94 322 Z", "#bd776f", "rgba(112,65,61,.4)", .8);
  fillPath("M88 309 C91 298 95 292 100 289 C100 300 97 308 93 314 Z", "#925e61");

  g = ctx.createLinearGradient(45, 304, 70, 379);
  g.addColorStop(0, "#efb09f");
  g.addColorStop(.45, "#dc9285");
  g.addColorStop(1, "#b9756c");
  fillPath(
    "M80 306 C62 300 46 309 40 325 C31 336 30 353 39 366 C49 380 73 380 89 368 C104 357 107 337 98 321 C94 314 88 309 80 306 Z",
    g,
    "rgba(116,69,63,.38)",
    .9
  );

  // Near ear with a folded tip.
  g = ctx.createLinearGradient(58, 280, 76, 317);
  g.addColorStop(0, "#f0ad9e");
  g.addColorStop(1, "#bb746e");
  fillPath("M76 313 C66 305 55 292 57 278 C69 281 83 289 87 303 C85 310 82 313 76 313 Z", g, "rgba(116,66,62,.42)", .9);
  fillPath("M62 284 C70 288 78 294 81 302 C75 301 69 305 65 301 C61 296 60 290 62 284 Z", "#a96468");
  strokePath("M58 279 Q67 280 75 286", "rgba(255,202,182,.45)", 1);

  // Snout and face.
  softEllipse(51, 325, 25, 16, "rgba(255,208,184,.20)", "rgba(255,208,184,0)");
  g = ctx.createLinearGradient(24, 340, 44, 370);
  g.addColorStop(0, "#e9a392");
  g.addColorStop(.55, "#cf847b");
  g.addColorStop(1, "#aa6965");
  fillPath(
    "M47 337 C34 336 23 342 21 352 C18 362 29 370 45 370 C58 370 67 365 67 355 C67 345 59 339 47 337 Z",
    g,
    "rgba(112,67,64,.4)",
    .85
  );
  g = ctx.createLinearGradient(20, 346, 39, 365);
  g.addColorStop(0, "#d99187");
  g.addColorStop(1, "#a96364");
  ellipse(27, 354, 10.5, 14, g, -.12, "rgba(110,62,62,.35)", .7);
  ellipse(24, 350, 2.1, 3.1, "#704d50", -.18);
  ellipse(29.5, 358.5, 2, 3, "#704d50", -.18);
  ellipse(23.4, 349.2, .65, 1, "rgba(244,174,155,.38)");
  strokePath("M41 368 Q52 371 61 365", "rgba(107,61,58,.34)", .8);

  // Small, natural eye and subtle facial folds.
  strokePath("M45 328 Q53 323 61 328", "rgba(119,68,63,.5)", 1.5);
  ellipse(52.5, 330.5, 3.2, 2.8, "#493b39");
  ellipse(52, 330, 1.55, 1.65, "#181d1c");
  ellipse(51.5, 329.3, .65, .65, "#fff4dc");
  strokePath("M43 335 Q49 338 55 337", "rgba(151,82,75,.34)", .8);
  strokePath("M72 316 Q84 323 87 336 M77 369 Q88 361 91 350", "rgba(130,71,66,.24)", 1);
  strokePath("M39 342 Q44 338 52 339", "rgba(255,195,173,.26)", 1);

  // Mud on lower legs and tiny clumps at the hooves.
  fillPath("M109 400 Q118 396 127 402 L127 416 Q118 412 109 417 Z", "rgba(83,68,49,.24)");
  fillPath("M171 398 Q180 394 189 401 L188 416 Q179 411 170 416 Z", "rgba(83,68,49,.25)");
  ellipse(104, 435, 12, 2.2, "rgba(64,52,39,.20)");
  ellipse(184, 435, 14, 2.3, "rgba(64,52,39,.20)");
  ellipse(135, 437, 2.3, 1.2, "rgba(73,59,43,.32)");
  ellipse(157, 432, 1.7, .9, "rgba(73,59,43,.28)");

  // A few foreground blades provide depth without hiding the subjects.
  for (let i = 0; i < 22; i++) {
    const x = rnd() * 512;
    if ((x > 13 && x < 215) || (x > 230 && x < 464)) continue;
    const y = 475 + rnd() * 38;
    const h = 12 + rnd() * 35;
    strokePath(`M${x} ${y} Q${x - 3} ${y - h * .6} ${x + (rnd() - .5) * 13} ${y - h}`, "rgba(49,60,38,.38)", .8 + rnd() * .7);
  }

  // Fine photographic grain and a restrained vignette.
  ctx.save();
  for (let i = 0; i < 6500; i++) {
    const v = rnd() > .5 ? 255 : 35;
    ctx.fillStyle = `rgba(${v},${v},${v},${.012 + rnd() * .018})`;
    ctx.fillRect(rnd() * 512, rnd() * 512, .7, .7);
  }
  const vignette = ctx.createRadialGradient(256, 242, 150, 256, 256, 375);
  vignette.addColorStop(0, "rgba(38,42,34,0)");
  vignette.addColorStop(1, "rgba(38,42,34,.15)");
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);
  ctx.restore();
}