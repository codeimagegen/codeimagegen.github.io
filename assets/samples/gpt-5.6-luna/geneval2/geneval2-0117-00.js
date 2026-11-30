async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#d59b52";

  const canvas = document.createElement("canvas");
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = "512px";
  canvas.style.height = "512px";
  stage.appendChild(canvas);

  const c = canvas.getContext("2d");
  c.scale(2, 2);
  c.lineCap = "round";
  c.lineJoin = "round";

  const W = 512, H = 512;

  function path(d, fill, stroke, width = 1) {
    const p = new Path2D(d);
    if (fill) c.fillStyle = fill, c.fill(p);
    if (stroke) c.strokeStyle = stroke, c.lineWidth = width, c.stroke(p);
  }

  function ellipse(x, y, rx, ry, fill, rot = 0, stroke = null, sw = 1) {
    c.save();
    c.translate(x, y);
    c.rotate(rot);
    c.beginPath();
    c.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    if (fill) c.fillStyle = fill, c.fill();
    if (stroke) c.strokeStyle = stroke, c.lineWidth = sw, c.stroke();
    c.restore();
  }

  function line(x1, y1, x2, y2, color, width = 1) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }

  function sparkle(x, y, s, alpha = 1) {
    c.save();
    c.translate(x, y);
    c.globalAlpha = alpha;
    c.shadowColor = "#fff8b5";
    c.shadowBlur = 12;
    c.fillStyle = "#fffbe0";
    c.beginPath();
    c.moveTo(0, -s);
    c.quadraticCurveTo(s * .18, -s * .18, s, 0);
    c.quadraticCurveTo(s * .18, s * .18, 0, s);
    c.quadraticCurveTo(-s * .18, s * .18, -s, 0);
    c.quadraticCurveTo(-s * .18, -s * .18, 0, -s);
    c.fill();
    c.restore();
  }

  // sky
  const sky = c.createLinearGradient(0, 0, 0, 420);
  sky.addColorStop(0, "#75b7bd");
  sky.addColorStop(.42, "#b9d39a");
  sky.addColorStop(1, "#efc879");
  c.fillStyle = sky;
  c.fillRect(0, 0, W, H);

  // distant haze
  const haze = c.createLinearGradient(0, 220, 0, 420);
  haze.addColorStop(0, "rgba(255,244,184,.05)");
  haze.addColorStop(1, "rgba(255,218,139,.5)");
  c.fillStyle = haze;
  c.fillRect(0, 190, W, 240);

  // clouds
  c.fillStyle = "rgba(255,255,233,.28)";
  ellipse(85, 72, 48, 13, c.fillStyle);
  ellipse(130, 69, 38, 16, c.fillStyle);
  ellipse(163, 76, 50, 10, c.fillStyle);
  ellipse(385, 108, 58, 12, c.fillStyle);
  ellipse(430, 105, 34, 16, c.fillStyle);

  // distant acacia trees
  function tree(x, y, scale) {
    c.strokeStyle = "rgba(83,91,53,.7)";
    c.lineWidth = 3 * scale;
    c.beginPath();
    c.moveTo(x, y + 45 * scale);
    c.lineTo(x + 5 * scale, y - 9 * scale);
    c.stroke();
    c.fillStyle = "rgba(70,91,54,.63)";
    c.beginPath();
    c.ellipse(x - 22 * scale, y - 15 * scale, 30 * scale, 10 * scale, -.1, 0, Math.PI * 2);
    c.ellipse(x + 20 * scale, y - 15 * scale, 28 * scale, 9 * scale, .12, 0, Math.PI * 2);
    c.ellipse(x + 3 * scale, y - 28 * scale, 33 * scale, 12 * scale, -.05, 0, Math.PI * 2);
    c.fill();
  }
  tree(52, 277, 1.1);
  tree(451, 263, .85);
  tree(275, 285, .65);

  // ground
  const ground = c.createLinearGradient(0, 360, 0, 512);
  ground.addColorStop(0, "#bb944b");
  ground.addColorStop(1, "#6c6937");
  c.fillStyle = ground;
  c.fillRect(0, 365, W, 147);

  // grass strokes
  for (let i = 0; i < 95; i++) {
    const x = (i * 83) % 530 - 8;
    const y = 397 + ((i * 47) % 100);
    const h = 5 + ((i * 19) % 14);
    line(x, y, x + ((i % 3) - 1) * 4, y - h, i % 2 ? "rgba(66,75,38,.52)" : "rgba(207,170,77,.58)", 1);
  }

  // dog shadow
  c.save();
  c.globalAlpha = .26;
  c.filter = "blur(7px)";
  ellipse(287, 449, 93, 13, "#302d22");
  c.restore();

  // dog rear legs
  const dogBrown = "#93603c";
  const dogDark = "#553a2a";
  const dogLight = "#bd8050";
  path("M256 394 C246 413 246 438 251 455 C254 463 267 463 270 455 L275 413 Z", dogBrown, dogDark, 1.4);
  path("M331 398 C337 415 342 439 337 454 C334 462 322 462 319 454 L313 415 Z", dogBrown, dogDark, 1.4);
  ellipse(259, 456, 13, 5, dogDark);
  ellipse(329, 456, 13, 5, dogDark);

  // dog body
  const dogBody = c.createLinearGradient(248, 345, 343, 427);
  dogBody.addColorStop(0, "#c58b58");
  dogBody.addColorStop(.55, "#9a623d");
  dogBody.addColorStop(1, "#6f452f");
  path("M239 361 C252 339 292 331 323 344 C346 354 350 386 336 411 C324 431 275 430 251 412 C235 400 231 378 239 361 Z", dogBody, "#563829", 1.5);
  ellipse(282, 387, 25, 34, "rgba(229,178,112,.55)", -.15);

  // dog front legs
  path("M253 386 C243 404 238 430 239 449 C241 459 255 460 259 451 L267 410 Z", dogLight, dogDark, 1.3);
  path("M312 391 C315 412 309 435 313 451 C316 460 329 459 332 451 L329 403 Z", dogLight, dogDark, 1.3);
  ellipse(248, 454, 14, 5, dogDark);
  ellipse(322, 454, 14, 5, dogDark);

  // dog tail
  path("M337 361 C371 356 383 333 365 320 C353 311 343 324 354 332 C364 340 351 348 335 344", "none", dogBrown, 10);
  path("M337 361 C371 356 383 333 365 320", "none", "#d39a5e", 3);

  // dog neck and head
  path("M255 365 C239 355 234 334 242 315 C250 296 273 290 294 299 C315 307 324 330 315 351 C305 372 277 377 255 365 Z", dogBody, dogDark, 1.5);
  // ears
  path("M249 314 C226 307 216 287 225 274 C231 265 250 280 263 299 Z", "#63412e", dogDark, 1.5);
  path("M292 302 C299 278 319 266 328 275 C337 286 321 309 304 319 Z", "#63412e", dogDark, 1.5);
  path("M251 313 C235 306 230 293 234 287 C242 287 252 299 260 307 Z", "#a46b43");
  path("M299 302 C307 286 318 280 322 284 C322 294 313 305 303 311 Z", "#a46b43");

  // dog muzzle
  ellipse(275, 337, 28, 21, "#d6a36a");
  ellipse(278, 332, 9, 7, "#2e2721");
  ellipse(278, 332, 4, 2.5, "#fff4d1");
  c.strokeStyle = "#4c3026";
  c.lineWidth = 1.3;
  c.beginPath();
  c.moveTo(278, 338);
  c.quadraticCurveTo(278, 349, 268, 351);
  c.moveTo(278, 344);
  c.quadraticCurveTo(286, 350, 293, 347);
  c.stroke();
  ellipse(261, 321, 4, 5, "#28221c");
  ellipse(296, 318, 4, 5, "#28221c");
  ellipse(262, 320, 1.3, 1.5, "#fff9dd");
  ellipse(297, 317, 1.3, 1.5, "#fff9dd");

  // dog fur highlights
  for (let i = 0; i < 24; i++) {
    const x = 247 + (i * 17) % 78;
    const y = 355 + (i * 23) % 57;
    line(x, y, x + 3, y - 7, "rgba(238,187,119,.38)", 1);
  }

  // airborne lion shadow
  c.save();
  c.globalAlpha = .18;
  c.filter = "blur(9px)";
  ellipse(185, 369, 120, 15, "#463b24");
  c.restore();

  // lion rear tail
  path("M142 239 C112 220 95 190 111 174 C122 162 136 172 130 185 C124 199 145 211 165 216", "none", "#9d602d", 9);
  path("M113 179 C103 169 106 157 117 153 C128 151 133 161 128 171 Z", "#70401f", "#5b361f", 1);

  // lion flying back leg
  path("M178 252 C154 263 136 286 118 302 C110 309 112 319 123 319 C143 315 166 294 193 279 Z", "#b97535", "#623b24", 1.8);
  path("M121 301 C108 303 102 313 111 321 C119 326 129 320 133 311 Z", "#754221", "#55321e", 1.2);
  // lion front stretched legs
  path("M319 207 C345 211 368 224 392 238 C401 244 398 254 388 255 C365 250 337 239 308 229 Z", "#b87838", "#633b23", 1.8);
  path("M387 239 C399 237 407 244 403 252 C398 260 387 258 382 251 Z", "#754421", "#55321e", 1.2);
  path("M311 220 C336 242 358 264 374 281 C381 289 376 298 366 294 C344 281 320 258 292 239 Z", "#bd7b3a", "#633b23", 1.8);
  path("M367 278 C378 278 384 287 378 294 C371 301 361 294 358 287 Z", "#70411f", "#55321e", 1.2);

  // lion torso
  const lionBody = c.createLinearGradient(155, 178, 328, 257);
  lionBody.addColorStop(0, "#d79a4c");
  lionBody.addColorStop(.48, "#c47b32");
  lionBody.addColorStop(1, "#8d4f28");
  path("M157 195 C180 170 225 164 268 178 C301 188 327 208 318 232 C309 258 266 267 220 259 C181 253 151 229 157 195 Z", lionBody, "#633a24", 2);
  ellipse(260, 224, 39, 27, "rgba(241,178,83,.32)", -.15);

  // lion mane
  const mane = c.createRadialGradient(213, 190, 10, 213, 190, 70);
  mane.addColorStop(0, "#d6923c");
  mane.addColorStop(.55, "#9b5326");
  mane.addColorStop(1, "#56301f");
  path("M161 215 C143 203 145 181 161 170 C148 150 164 136 184 140 C183 119 207 114 220 130 C235 115 257 131 252 149 C274 147 282 168 267 183 C282 201 266 225 247 225 C235 247 205 247 194 229 C174 237 158 228 161 215 Z", mane, "#4c2d20", 2);
  // mane strands
  const maneLines = [
    [170,169,190,151],[158,190,184,178],[164,213,192,201],[183,141,202,166],
    [211,132,212,160],[239,145,226,169],[262,171,238,184],[266,202,239,201],
    [216,230,218,204],[187,222,200,197]
  ];
  maneLines.forEach(a => line(a[0],a[1],a[2],a[3],"rgba(244,169,74,.45)",2));

  // lion head
  const face = c.createLinearGradient(197, 158, 265, 218);
  face.addColorStop(0, "#dba052");
  face.addColorStop(1, "#a85e2d");
  path("M190 164 C200 145 228 140 249 151 C268 161 274 184 263 202 C251 222 220 225 201 208 C188 197 183 180 190 164 Z", face, "#633a24", 1.5);
  // ears
  path("M194 157 C185 143 190 132 202 135 C211 138 213 149 209 158 Z", "#7e4325", "#59331f", 1.2);
  path("M242 150 C247 134 260 133 264 144 C267 153 258 161 250 162 Z", "#7e4325", "#59331f", 1.2);
  path("M195 148 C195 142 201 141 205 148 L202 153 Z", "#d98548");
  path("M251 147 C255 140 260 142 260 148 L254 153 Z", "#d98548");
  // lion muzzle and nose
  ellipse(227, 193, 25, 18, "#e1ad68");
  ellipse(227, 186, 8, 5, "#34251c");
  ellipse(224, 185, 2, 1.5, "#fff4cc");
  ellipse(211, 174, 4.5, 5.5, "#281f1a");
  ellipse(246, 173, 4.5, 5.5, "#281f1a");
  ellipse(212, 172, 1.5, 1.7, "#fff6cf");
  ellipse(247, 171, 1.5, 1.7, "#fff6cf");
  c.strokeStyle = "#57321f";
  c.lineWidth = 1.3;
  c.beginPath();
  c.moveTo(227, 190);
  c.quadraticCurveTo(227, 201, 216, 204);
  c.moveTo(227, 198);
  c.quadraticCurveTo(237, 204, 244, 199);
  c.stroke();

  // body fur accents
  for (let i = 0; i < 33; i++) {
    const x = 172 + (i * 29) % 135;
    const y = 194 + (i * 31) % 54;
    line(x, y, x + 6, y - 3, "rgba(246,181,82,.38)", 1.2);
  }

  // sparkling magical particles around dog
  sparkle(204, 300, 9, .95);
  sparkle(352, 294, 7, .9);
  sparkle(387, 354, 11, .95);
  sparkle(209, 399, 6, .85);
  sparkle(361, 421, 8, .9);
  sparkle(298, 274, 4, .8);
  sparkle(228, 352, 3.5, .75);
  sparkle(338, 322, 3, .85);
  sparkle(397, 407, 4, .7);

  // small glints
  [[190,328],[374,315],[222,430],[351,376],[304,291],[402,374]].forEach(([x,y],i) => {
    line(x - 5, y, x + 5, y, "rgba(255,250,194,.85)", 1);
    line(x, y - 5, x, y + 5, "rgba(255,250,194,.85)", 1);
    if (i % 2 === 0) ellipse(x, y, 1.8, 1.8, "#fffbd1");
  });

  // foreground grass blades
  for (let i = 0; i < 40; i++) {
    const x = (i * 31) % 520;
    const y = 492 - ((i * 13) % 35);
    line(x, y, x + ((i % 4) - 2) * 4, y - 17 - (i % 8), "rgba(52,63,35,.7)", 1.2);
  }

  // subtle vignette
  const vignette = c.createRadialGradient(256, 250, 180, 256, 250, 370);
  vignette.addColorStop(0, "rgba(0,0,0,0)");
  vignette.addColorStop(1, "rgba(35,35,22,.22)");
  c.fillStyle = vignette;
  c.fillRect(0, 0, W, H);

  await new Promise(resolve => requestAnimationFrame(resolve));
}