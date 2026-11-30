async function render(stage) {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = "width:100%;height:100%;display:block";
  stage.style.cssText += ";overflow:hidden;background:#677350";
  stage.appendChild(canvas);
  const c = canvas.getContext("2d");
  c.scale(2, 2);
  let seed = 763291;
  const rnd = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  const R = (a, b) => a + rnd() * (b - a);
  const P = s => new Path2D(s);
  function ellipse(x, y, rx, ry, color, angle = 0) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(x, y, rx, ry, angle, 0, Math.PI * 2);
    c.fill();
  }
  function line(x, y, X, Y, color, width = 1) {
    c.strokeStyle = color; c.lineWidth = width;
    c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke();
  }
  function gradient(x, y, X, Y, stops) {
    const g = c.createLinearGradient(x, y, X, Y);
    stops.forEach(([n, color]) => g.addColorStop(n, color));
    return g;
  }
  c.fillStyle = gradient(0, 0, 0, 512, [[0, "#aeb8a2"], [.38, "#697a51"], [.7, "#56643e"], [1, "#9a9670"]]);
  c.fillRect(0, 0, 512, 512);

  // The softly receding grove.
  c.save();
  c.filter = "blur(2px)";
  for (let i = 0; i < 1200; i++) {
    const x = R(-30, 540), y = R(-20, 355);
    const lum = R(0, 1);
    ellipse(x, y, R(4, 25), R(3, 19),
      lum < .22 ? "rgba(192,202,151,.36)" :
      lum < .6 ? "rgba(75,103,55,.42)" : "rgba(33,65,37,.44)", R(0, 6));
  }
  for (let i = 0; i < 27; i++) {
    const x = R(0, 512), w = R(3, 10);
    c.fillStyle = gradient(x - w, 0, x + w, 0, [[0, "#414d38"], [.48, "#7a8063"], [1, "#344933"]]);
    c.beginPath();
    c.moveTo(x - w, 358); c.lineTo(x - w * .35 + R(-16, 16), 0);
    c.lineTo(x + w * .4, 0); c.lineTo(x + w, 358); c.fill();
  }
  c.restore();

  const trunks = [
    [34, 32, -4, "#494d35"], [102, 18, 125, "#5d5c43"],
    [461, 31, 488, "#414835"], [423, 12, 407, "#5f6448"],
    [174, 12, 150, "#686b4e"]
  ];
  trunks.forEach(([x, w, top, col]) => {
    const path = P(`M ${x-w} 391 Q ${x-7} 255 ${top-w*.48} -12 L ${top+w*.46} -12 Q ${x+w*.3} 222 ${x+w} 391 Z`);
    c.fillStyle = gradient(x - w, 0, x + w, 0, [[0, "#303b2b"], [.36, col], [.63, "#85816a"], [1, "#37402e"]]);
    c.fill(path);
    c.save(); c.clip(path);
    for (let i = 0; i < 190; i++) {
      let xx = R(x - w - 20, x + w + 20), yy = R(0, 400);
      line(xx, yy, xx + R(-3, 3), yy + R(8, 65), rnd() > .5 ? "rgba(22,28,19,.31)" : "rgba(191,181,145,.22)", R(.3, 1.6));
    }
    c.restore();
    c.strokeStyle = col; c.lineWidth = w * .34; c.lineCap = "round";
    c.beginPath(); c.moveTo(top, 130); c.quadraticCurveTo(top - 35, 90, top - 75, 49); c.stroke();
    c.lineWidth = w * .26;
    c.beginPath(); c.moveTo(top, 190); c.quadraticCurveTo(top + 40, 132, top + 75, 114); c.stroke();
  });

  for (let i = 0; i < 2050; i++) {
    let x = R(-20, 532), y = R(-10, 220);
    if (y > 93 && rnd() < .59) continue;
    let light = rnd();
    ellipse(x, y, R(2, 10), R(1.4, 5.5),
      light < .28 ? "rgba(26,53,28,.85)" : light < .7 ? "rgba(58,86,36,.78)" : "rgba(116,139,65,.8)",
      R(-2, 2));
  }

  // Sunlit earth, leaf litter and grass at the edge of the grove.
  c.fillStyle = gradient(0, 338, 100, 512, [[0, "#67704a"], [.35, "#858264"], [1, "#a59b79"]]);
  c.beginPath(); c.moveTo(0, 365); c.quadraticCurveTo(220, 324, 512, 358); c.lineTo(512, 512); c.lineTo(0, 512); c.fill();
  for (let i = 0; i < 4500; i++) {
    let x = R(0, 512), y = R(343, 512), s = (y - 290) / 170;
    ellipse(x, y, R(.3, 2.6) * s, R(.15, .9) * s,
      ["rgba(59,62,34,.28)", "rgba(214,199,150,.3)", "rgba(107,102,61,.38)", "rgba(41,62,31,.25)"][i % 4], R(0, 3));
  }
  c.save();
  c.filter = "blur(7px)";
  for (let i = 0; i < 65; i++) {
    ellipse(R(-30, 540), R(345, 512), R(8, 43), R(2, 10),
      rnd() < .65 ? "rgba(26,44,24,.24)" : "rgba(230,218,159,.29)", -.3);
  }
  c.restore();

  // The dinosaur is a weathered, life-size green garden sculpture.
  c.save();
  c.filter = "blur(5px)";
  ellipse(387, 421, 109, 15, "rgba(25,38,22,.46)", -.1);
  c.restore();

  const tail = P("M 418 249 C 452 247 470 264 488 272 C 498 277 504 274 511 266 C 507 282 500 290 485 286 C 458 282 441 280 418 284 Z");
  const farLeg1 = P("M 325 278 C 341 282 353 308 346 342 L 337 397 Q 338 406 350 409 L 350 418 L 315 418 Q 311 412 317 396 L 315 342 L 303 307 Z");
  const farLeg2 = P("M 421 279 Q 451 290 453 316 L 447 365 L 463 397 L 461 409 L 430 411 Q 423 407 426 397 L 418 366 L 416 322 Z");
  c.fillStyle = "#263f32"; c.fill(tail); c.fill(farLeg1); c.fill(farLeg2);

  const dinosaur = P(
    "M 299 68 " +
    "C 307 62 321 65 327 73 C 332 79 330 90 328 100 " +
    "C 331 129 343 149 352 170 C 363 194 369 215 382 223 " +
    "C 400 224 430 229 446 248 C 461 269 463 296 446 311 " +
    "C 439 318 434 328 433 345 L 439 399 " +
    "Q 443 408 444 415 Q 436 422 409 419 L 405 409 " +
    "L 403 359 Q 393 334 392 317 " +
    "C 377 325 355 325 337 312 " +
    "L 333 355 L 325 409 Q 330 416 331 425 " +
    "Q 320 432 295 426 L 293 417 L 302 350 " +
    "C 298 330 287 306 288 284 " +
    "C 289 260 303 244 313 233 " +
    "C 321 217 319 197 315 177 " +
    "C 311 155 305 132 302 111 " +
    "L 287 103 Q 279 104 278 96 L 277 84 " +
    "Q 278 77 288 77 Z"
  );
  c.fillStyle = gradient(285, 180, 452, 246, [[0, "#6f8455"], [.2, "#586f46"], [.48, "#405d3c"], [.78, "#355139"], [1, "#223e30"]]);
  c.fill(dinosaur);
  c.save();
  c.clip(dinosaur);

  let g = c.createRadialGradient(325, 249, 3, 345, 275, 100);
  g.addColorStop(0, "rgba(147,159,94,.49)"); g.addColorStop(1, "rgba(65,85,42,0)");
  c.fillStyle = g; c.fillRect(270, 205, 200, 170);

  c.strokeStyle = "rgba(13,36,27,.28)"; c.lineWidth = 14;
  c.beginPath(); c.moveTo(316, 100); c.bezierCurveTo(325, 160, 351, 204, 343, 242); c.stroke();
  c.strokeStyle = "rgba(150,166,109,.23)"; c.lineWidth = 8;
  c.beginPath(); c.moveTo(304, 110); c.bezierCurveTo(311, 174, 338, 220, 316, 257); c.stroke();
  c.fillStyle = gradient(0, 290, 0, 329, [[0, "rgba(18,38,26,0)"], [1, "rgba(15,34,25,.62)"]]);
  c.fillRect(280, 291, 180, 44);
  c.fillStyle = "rgba(17,39,28,.28)";
  c.beginPath(); c.ellipse(429, 283, 20, 34, -.2, 0, 7); c.fill();
  for (let i = 0; i < 10500; i++) {
    const x = R(276, 465), y = R(64, 435);
    const size = R(.45, 1.65);
    ellipse(x, y, size, size * R(.5, .85),
      rnd() < .55 ? `rgba(9,27,18,${R(.08,.28)})` : `rgba(191,199,139,${R(.05,.2)})`, R(0, 3));
  }
  // Irregular pebbled scales, darker seams and tiny raised highlights.
  for (let y = 76; y < 426; y += 4.5) {
    for (let x = 279; x < 460; x += 4.8) {
      let xx = x + R(-1.3, 1.3), yy = y + R(-1.2, 1.2);
      c.beginPath(); c.ellipse(xx, yy, R(1.2, 2.3), R(.8, 1.8), R(-.4, .4), .2, 5.8);
      c.strokeStyle = "rgba(18,37,24,.22)"; c.lineWidth = .5; c.stroke();
      line(xx - 1.1, yy - 1.5, xx + .6, yy - 1.5, "rgba(186,194,132,.16)", .45);
    }
  }
  c.restore();

  // Folds around the shoulder and the load-bearing legs.
  c.lineCap = "round";
  const folds = [
    "M 311 254 Q 326 263 328 288", "M 307 260 Q 320 274 322 294",
    "M 305 309 Q 315 316 331 313", "M 304 347 Q 316 353 329 349",
    "M 304 354 Q 315 361 328 355", "M 405 355 Q 418 362 432 355",
    "M 405 364 Q 419 370 434 365", "M 353 299 Q 375 308 388 302",
    "M 285 96 Q 300 100 311 95", "M 304 118 Q 312 121 324 116"
  ];
  folds.forEach(s => { c.strokeStyle = "rgba(18,39,27,.42)"; c.lineWidth = 1; c.stroke(P(s)); });
  for (const [x, y] of [[299, 423], [309, 425], [320, 424], [412, 416], [423, 417], [433, 416]]) {
    ellipse(x, y, 3.4, 3, "#8b8b67", -.15);
    line(x - 2, y, x + 2, y - 1, "#adb090", .6);
  }
  // Small sculpted head, brow, nostril, and amber glass eye.
  ellipse(304, 82, 6.7, 4, "#344d32", -.1);
  ellipse(303, 82, 2.9, 2.6, "#b1a764");
  ellipse(303.1, 82.2, 1.2, 2, "#13291c");
  ellipse(302.3, 81.3, .65, .6, "#e4dfb1");
  c.strokeStyle = "#7b8d59"; c.lineWidth = 2;
  c.stroke(P("M 296 79 Q 303 75 310 79"));
  ellipse(282.5, 85, 1.8, 1.2, "#233e2b");
  c.strokeStyle = "#243c29"; c.lineWidth = 1.1;
  c.stroke(P("M 280 94 Q 292 97 302 94"));
  for (let i = 0; i < 11; i++) {
    const y = 110 + i * 10, x = 329 + i * 3.4;
    c.fillStyle = "#49613d";
    c.beginPath(); c.moveTo(x - 1, y); c.lineTo(x + 1, y - 4); c.lineTo(x + 4, y + 5); c.fill();
  }

  // Low vegetation partly hides the sculpture's pedestal-like feet.
  for (let i = 0; i < 460; i++) {
    let x = R(0, 512), y = R(375, 444);
    if (x > 190 && x < 282) continue;
    const h = R(2, 13);
    c.strokeStyle = ["#53613b", "#767e46", "#92965b", "#3d5233"][i % 4];
    c.lineWidth = R(.4, 1.1);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + R(-3, 3), y - h * .7, x + R(-6, 6), y - h); c.stroke();
  }

  // White egret, close to the camera.
  c.save(); c.filter = "blur(5px)";
  ellipse(229, 480, 63, 8, "rgba(37,42,26,.34)", -.08);
  ellipse(270, 473, 58, 6, "rgba(38,44,27,.22)", -.26);
  c.restore();

  // Long dark, jointed legs and spreading toes.
  c.lineJoin = "round"; c.lineCap = "round";
  const legs = [
    "M 218 372 C 219 393 224 409 226 425 L 219 470",
    "M 242 374 Q 245 400 242 423 L 250 467"
  ];
  legs.forEach(s => { c.strokeStyle = "#333c31"; c.lineWidth = 4; c.stroke(P(s)); });
  c.strokeStyle = "#868774"; c.lineWidth = 1.1;
  c.stroke(P("M 217 381 L 224 425 L 218 468"));
  c.stroke(P("M 241 384 L 240 421 L 248 463"));
  ellipse(225, 425, 2.8, 3.2, "#454d3b");
  ellipse(242, 423, 2.7, 3, "#444e3c");
  const toes = ["M 219 469 Q 212 475 198 478", "M 220 470 Q 228 474 237 475", "M 219 470 L 216 480",
    "M 250 465 Q 261 471 273 471", "M 250 467 Q 246 473 238 476", "M 251 467 L 259 476"];
  toes.forEach(s => { c.strokeStyle = "#3b4233"; c.lineWidth = 2; c.stroke(P(s)); });
  for (let i = 0; i < 12; i++) {
    line(219 + (i < 6 ? 2 : 24), 440 + (i % 6) * 4, 222 + (i < 6 ? 2 : 24), 440 + (i % 6) * 4, "rgba(165,161,125,.38)", .65);
  }

  const bird = P(
    "M 170 363 C 167 349 174 329 190 318 " +
    "C 205 307 225 311 240 315 " +
    "C 247 311 251 301 249 291 " +
    "C 247 279 237 270 237 258 " +
    "C 236 244 244 227 254 221 " +
    "C 263 214 275 217 281 225 " +
    "Q 285 230 281 237 " +
    "C 276 243 267 240 262 241 " +
    "C 254 244 251 252 253 260 " +
    "C 255 270 267 279 270 292 " +
    "C 275 311 265 328 259 340 " +
    "C 263 353 257 367 246 375 " +
    "C 226 388 195 380 181 374 " +
    "L 158 378 Z"
  );
  c.fillStyle = gradient(180, 296, 268, 354, [[0, "#fcfdf3"], [.4, "#f7f8ef"], [.68, "#e4e8dd"], [1, "#b1bdb4"]]);
  c.fill(bird);
  c.save(); c.clip(bird);
  let bg = c.createRadialGradient(212, 327, 3, 215, 330, 63);
  bg.addColorStop(0, "#fffff8"); bg.addColorStop(.6, "rgba(253,254,246,.8)"); bg.addColorStop(1, "rgba(216,226,215,0)");
  c.fillStyle = bg; c.fillRect(150, 300, 125, 85);

  c.strokeStyle = "rgba(142,162,151,.32)"; c.lineWidth = 4;
  c.stroke(P("M 258 240 C 244 254 249 264 257 276 C 272 295 263 313 251 328"));
  c.strokeStyle = "rgba(255,255,248,.94)"; c.lineWidth = 5;
  c.stroke(P("M 250 231 C 235 251 241 265 251 277 C 262 291 258 303 254 310"));
  for (let i = 0; i < 1000; i++) {
    let x = R(157, 282), y = R(217, 384);
    line(x, y, x + R(-1, 2), y + R(1, 3.5), rnd() < .5 ? "rgba(255,255,255,.16)" : "rgba(131,153,140,.055)", .5);
  }
  c.restore();

  // Layered folded wing and individually resolved flight feathers.
  const wing = P("M 189 329 C 207 313 235 321 246 339 C 245 356 218 370 172 373 C 179 357 178 342 189 329 Z");
  c.fillStyle = gradient(196, 321, 216, 377, [[0, "#fffef5"], [.48, "#eff2e9"], [1, "#c3cec4"]]);
  c.fill(wing);
  for (let i = 0; i < 24; i++) {
    const t = i / 23;
    const sx = 193 + t * 41, sy = 327 + t * 9;
    const ex = 165 + t * 43, ey = 375 + Math.sin(t * 3) * 3;
    c.beginPath(); c.moveTo(sx, sy); c.bezierCurveTo(sx + 7, sy + 16, ex + 21, ey - 6, ex, ey);
    c.strokeStyle = `rgba(147,165,153,${.13 + .1 * t})`; c.lineWidth = 1; c.stroke();
    c.beginPath(); c.moveTo(sx - 1, sy); c.bezierCurveTo(sx + 5, sy + 16, ex + 20, ey - 7, ex - 1, ey - 1);
    c.strokeStyle = "rgba(255,255,250,.82)"; c.lineWidth = 1.4; c.stroke();
  }
  for (let i = 0; i < 100; i++) {
    const x = R(188, 237), y = R(326, 350);
    if (!c.isPointInPath(wing, x * 2, y * 2)) continue;
    c.strokeStyle = "rgba(166,181,167,.18)"; c.lineWidth = .55;
    c.beginPath(); c.moveTo(x - 2, y - 2); c.quadraticCurveTo(x + 3, y + 5, x + 5, y); c.stroke();
  }
  // Fine ornamental plumes trail over the tail.
  for (let i = 0; i < 43; i++) {
    const x = R(198, 233), y = R(323, 341), endX = R(143, 181), endY = R(378, 399);
    c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x - 11, y + 26, endX + 20, endY - 11, endX, endY);
    c.strokeStyle = i % 4 ? "rgba(252,253,241,.76)" : "rgba(177,191,178,.48)";
    c.lineWidth = R(.35, .8); c.stroke();
  }
  for (let i = 0; i < 16; i++) {
    c.beginPath(); c.moveTo(251 + R(-4, 3), 313 + R(-3, 7));
    c.quadraticCurveTo(263 + R(-2, 5), 340, 251 + R(-5, 6), 359 + R(-5, 6));
    c.strokeStyle = "rgba(253,254,245,.65)"; c.lineWidth = .65; c.stroke();
  }

  // Slender golden spear-shaped bill.
  const beak = P("M 278 227 L 327 234 L 279 237 Q 282 232 278 227 Z");
  c.fillStyle = gradient(0, 227, 0, 238, [[0, "#e4b93e"], [.45, "#d49c2d"], [.57, "#8b6e28"], [1, "#c38c26"]]);
  c.fill(beak);
  line(282, 232.6, 325, 234, "#795a22", .7);
  line(282, 228.2, 317, 232.4, "#f2ce68", .7);
  c.fillStyle = "#bbc27c";
  c.fill(P("M 269 226 Q 276 225 282 229 L 280 235 L 270 235 Z"));
  ellipse(271.5, 229.5, 3.8, 3.6, "#a5aa70");
  ellipse(271.8, 229.5, 2.65, 2.65, "#ded179");
  ellipse(272.1, 229.5, 1.65, 1.85, "#151e17");
  ellipse(271.5, 228.8, .65, .65, "#ffffff");
  c.strokeStyle = "#fafff3"; c.lineWidth = 1.1;
  c.stroke(P("M 264 224 Q 270 222 276 225"));
  // Wispy nape feathers.
  for (let i = 0; i < 9; i++) {
    c.beginPath(); c.moveTo(255 + R(-2, 4), 223 + R(0, 6));
    c.quadraticCurveTo(245, 236, 232 - i * 1.3, 244 + i * .9);
    c.strokeStyle = "rgba(247,250,237,.77)"; c.lineWidth = .5; c.stroke();
  }

  // Crisp foreground blades and scattered dry leaves.
  for (let i = 0; i < 190; i++) {
    let x = R(0, 512), y = R(455, 515);
    if (x > 185 && x < 282 && y < 485) continue;
    c.strokeStyle = rnd() < .55 ? "rgba(83,92,45,.68)" : "rgba(145,144,82,.8)";
    c.lineWidth = R(.5, 1.1);
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 1, y - R(3, 10), x + R(-5, 5), y - R(7, 18)); c.stroke();
  }
  for (let i = 0; i < 34; i++) {
    const x = R(0, 512), y = R(405, 512);
    ellipse(x, y, R(2, 5), R(.7, 1.8), ["#796e45", "#b8a16b", "#68623d"][i % 3], R(-1, 1));
  }

  // Gentle photographic falloff and fine sensor grain.
  const vignette = c.createRadialGradient(259, 260, 155, 256, 256, 365);
  vignette.addColorStop(0, "rgba(11,23,12,0)");
  vignette.addColorStop(1, "rgba(13,25,12,.26)");
  c.fillStyle = vignette; c.fillRect(0, 0, 512, 512);
  c.setTransform(1, 0, 0, 1, 0, 0);
  const image = c.getImageData(0, 0, 1024, 1024);
  const d = image.data;
  for (let i = 0; i < d.length; i += 4) {
    const n = (rnd() - .5) * 5;
    d[i] += n; d[i + 1] += n; d[i + 2] += n;
  }
  c.putImageData(image, 0, 0);
}