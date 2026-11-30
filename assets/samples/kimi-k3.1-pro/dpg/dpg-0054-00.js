async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.width = '512px';
  canvas.style.height = '512px';
  canvas.style.display = 'block';
  stage.replaceChildren(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  let seed = 739421;
  const rnd = (a = 0, b = 1) => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return a + (seed / 4294967296) * (b - a);
  };
  const path = d => new Path2D(d);
  const ellipse = (x, y, rx, ry, rot, color) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
    ctx.fillStyle = color;
    ctx.fill();
  };
  const stroke = (d, color, width) => {
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.stroke(path(d));
  };
  const linear = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };
  const radial = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  };

  // Hazy woodland light.
  ctx.fillStyle = linear(0, 0, 0, 390, [
    [0, '#819b88'], [.34, '#b5c2a5'], [.72, '#d9d7b6'], [1, '#a6ad87']
  ]);
  ctx.fillRect(0, 0, 512, 390);
  ctx.fillStyle = radial(235, 76, 4, 235, 76, 245, [
    [0, 'rgba(255,250,211,.88)'],
    [.35, 'rgba(242,239,199,.37)'],
    [1, 'rgba(225,231,196,0)']
  ]);
  ctx.fillRect(0, 0, 512, 380);

  // Soft, distant canopy.
  ctx.save();
  ctx.filter = 'blur(3px)';
  const farGreens = ['#405f49', '#527054', '#627b57', '#74885e', '#89976b', '#354f40'];
  for (let i = 0; i < 190; i++) {
    const x = rnd(-45, 557);
    const y = rnd(-45, 278);
    if (x > 145 && x < 365 && y > 75 && rnd() < .72) continue;
    ellipse(x, y, rnd(10, 39), rnd(6, 25), rnd(-1, 1),
      farGreens[(rnd(0, farGreens.length) | 0)] + '');
  }
  ctx.restore();

  ctx.save();
  ctx.filter = 'blur(1.5px)';
  for (let i = 0; i < 25; i++) {
    ellipse(rnd(65, 445), rnd(30, 285), rnd(2, 11), rnd(2, 9), 0,
      `rgba(245,239,190,${rnd(.035, .14)})`);
  }
  ctx.restore();

  // Distant grove trunks.
  ctx.save();
  ctx.filter = 'blur(1.1px)';
  const distantTrunks = [
    [105, 22, 332, 15], [144, 9, 338, 10], [400, 18, 343, 16],
    [429, 5, 340, 12], [64, 18, 345, 13], [373, 28, 340, 9]
  ];
  distantTrunks.forEach(([x, w, bottom, widen], i) => {
    const p = path(`M${x} -10 L${x + w} -10 C${x + w - 2} 115 ${x + w + widen} 235 ${x + widen} ${bottom} L${x - 5} ${bottom} C${x + 4} 220 ${x - 4} 102 ${x} -10 Z`);
    ctx.fillStyle = linear(x, 0, x + w + widen, 0, [
      [0, i % 2 ? '#48564a' : '#536052'],
      [.45, '#78806a'], [1, '#354a3e']
    ]);
    ctx.fill(p);
  });
  stroke('M111 161 C148 128 161 81 177 30', 'rgba(67,80,62,.55)', 9);
  stroke('M405 142 C376 111 367 71 348 25', 'rgba(57,74,57,.48)', 8);
  ctx.restore();

  // Clearing and forest floor.
  const ground = path('M0 327 C92 313 153 335 224 325 C308 313 391 309 512 329 L512 512 L0 512 Z');
  ctx.fillStyle = linear(0, 319, 0, 512, [
    [0, '#798363'], [.22, '#697657'], [.58, '#4e5d43'], [1, '#303e32']
  ]);
  ctx.fill(ground);
  ctx.fillStyle = radial(245, 341, 5, 245, 376, 265, [
    [0, 'rgba(225,213,157,.43)'], [.55, 'rgba(176,170,116,.12)'], [1, 'rgba(30,49,35,0)']
  ]);
  ctx.fill(ground);

  // Low background shrubs.
  ctx.save();
  ctx.filter = 'blur(.7px)';
  for (let i = 0; i < 90; i++) {
    const x = rnd(-10, 522), y = rnd(313, 355);
    ellipse(x, y, rnd(4, 17), rnd(2, 8), rnd(-.8, .8),
      `rgba(${rnd(40, 77) | 0},${rnd(70, 103) | 0},${rnd(43, 65) | 0},${rnd(.25, .65)})`);
  }
  ctx.restore();

  // Large framing trees and bark.
  const leftTrunk = path('M17 -10 L70 -10 C65 66 74 127 63 190 C56 236 64 300 46 366 L5 377 C25 292 19 227 24 168 C29 103 20 51 17 -10 Z');
  ctx.fillStyle = linear(4, 0, 75, 0, [
    [0, '#263b32'], [.27, '#455545'], [.53, '#66705a'], [.75, '#3c4e3f'], [1, '#21382e']
  ]);
  ctx.fill(leftTrunk);
  const rightTrunk = path('M472 -10 L521 -10 L521 371 L477 361 C488 294 475 249 484 183 C492 118 476 57 472 -10 Z');
  ctx.fillStyle = linear(469, 0, 521, 0, [
    [0, '#283d32'], [.35, '#59644f'], [.65, '#3a4d3d'], [1, '#1e342b']
  ]);
  ctx.fill(rightTrunk);
  stroke('M48 177 C92 137 112 74 133 3', '#3b4d3c', 18);
  stroke('M50 172 C91 133 109 76 128 9', 'rgba(115,123,91,.32)', 4);
  stroke('M492 147 C452 112 445 56 416 -4', '#354a39', 16);
  for (let i = 0; i < 24; i++) {
    const x = rnd(19, 62);
    stroke(`M${x} ${rnd(-10, 40)} C${x + rnd(-8, 8)} 106 ${x + rnd(-9, 9)} 231 ${x + rnd(-15, 5)} 353`,
      `rgba(20,38,29,${rnd(.08, .24)})`, rnd(.5, 2));
  }
  for (let i = 0; i < 12; i++) {
    const x = rnd(482, 515);
    stroke(`M${x} 0 C${x - 8} 117 ${x + 5} 238 ${x - 4} 356`,
      `rgba(17,35,27,${rnd(.09, .23)})`, rnd(.6, 2));
  }

  // Crisp leaf silhouettes around the upper edges.
  const leafColors = ['#1f3d2e', '#294834', '#34543a', '#456341', '#526e46'];
  for (let i = 0; i < 125; i++) {
    let x, y;
    if (i < 65) { x = rnd(-25, 530); y = rnd(-20, 65); }
    else if (i < 95) { x = rnd(-20, 72); y = rnd(25, 250); }
    else { x = rnd(450, 535); y = rnd(10, 270); }
    ellipse(x, y, rnd(5, 16), rnd(2, 7), rnd(-1.2, 1.2),
      leafColors[(rnd(0, leafColors.length) | 0)]);
  }

  // Dappled woodland shadows and flecks of sun on the ground.
  ctx.save();
  ctx.globalCompositeOperation = 'multiply';
  for (let i = 0; i < 95; i++) {
    ellipse(rnd(-20, 532), rnd(342, 515), rnd(4, 30), rnd(1.5, 8), rnd(-1, 1),
      `rgba(24,46,31,${rnd(.035, .14)})`);
  }
  ctx.restore();
  for (let i = 0; i < 47; i++) {
    ellipse(rnd(45, 465), rnd(337, 492), rnd(2, 14), rnd(.7, 4), rnd(-.7, .7),
      `rgba(232,220,158,${rnd(.04, .16)})`);
  }

  // Dinosaur sculpture's stone footing and soft shadow.
  ctx.save();
  ctx.filter = 'blur(6px)';
  ellipse(321, 358, 113, 17, -.02, 'rgba(17,30,22,.42)');
  ctx.restore();
  ellipse(322, 356, 82, 12, 0, '#4c584b');
  ellipse(322, 353, 80, 9, 0, linear(0, 344, 0, 362, [
    [0, '#7c8170'], [.45, '#5d6859'], [1, '#3e4b40']
  ]));
  stroke('M246 354 C279 362 361 363 399 354', 'rgba(27,40,31,.5)', 1.2);

  function dinoPart(p, fill, b, count = 160) {
    ctx.save();
    ctx.fillStyle = fill;
    ctx.fill(p);
    ctx.clip(p);
    for (let i = 0; i < count; i++) {
      const x = rnd(b[0], b[2]), y = rnd(b[1], b[3]);
      ellipse(x, y, rnd(.45, 2.3), rnd(.35, 1.5), rnd(-1, 1),
        rnd() > .46 ? `rgba(116,145,83,${rnd(.035, .16)})` : `rgba(3,29,21,${rnd(.04, .19)})`);
    }
    for (let i = 0; i < count / 4; i++) {
      const x = rnd(b[0], b[2]), y = rnd(b[1], b[3]), r = rnd(1.3, 3.4);
      ctx.beginPath();
      ctx.arc(x, y, r, .15, 2.75);
      ctx.strokeStyle = `rgba(152,171,111,${rnd(.04, .12)})`;
      ctx.lineWidth = .55;
      ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(8,31,23,.5)';
    ctx.lineWidth = 1;
    ctx.stroke(p);
  }

  const tail = path('M296 225 C255 220 226 204 187 198 C145 191 107 203 74 226 C111 211 145 213 180 222 C221 233 249 257 287 270 C306 263 313 242 296 225 Z');
  dinoPart(tail, linear(86, 195, 289, 270, [
    [0, '#234c36'], [.35, '#3f6946'], [.7, '#28533b'], [1, '#15392b']
  ]), [73, 190, 310, 272], 240);
  stroke('M86 220 C143 194 195 207 238 224 C258 232 274 236 292 239', 'rgba(115,145,87,.28)', 2);

  const farLeg = path('M283 242 C275 269 278 292 286 311 L277 340 L263 347 C256 351 260 356 269 356 L301 355 C308 353 305 348 297 345 L296 338 L307 309 C320 283 320 260 309 241 Z');
  dinoPart(farLeg, linear(270, 250, 311, 342, [
    [0, '#1c4432'], [.5, '#28523a'], [1, '#102f25']
  ]), [258, 240, 321, 357], 130);

  const nearLeg = path('M329 239 C347 254 353 278 343 299 L333 319 L332 342 L348 347 C362 349 368 355 355 358 L317 357 C309 356 309 351 316 346 L316 316 L307 286 C303 265 311 247 329 239 Z');
  dinoPart(nearLeg, linear(306, 252, 354, 347, [
    [0, '#3e6a47'], [.35, '#315b3e'], [.72, '#204832'], [1, '#173829']
  ]), [303, 238, 366, 359], 190);
  stroke('M329 277 C336 288 331 301 324 310', 'rgba(116,143,87,.28)', 1.5);
  stroke('M321 349 L343 351 M327 353 L356 354', 'rgba(9,29,22,.65)', 1);

  const neck = path('M321 207 C336 183 338 164 329 145 C323 129 332 109 350 105 C365 103 379 119 381 139 C369 159 361 182 363 208 C354 222 333 221 321 207 Z');
  dinoPart(neck, linear(326, 111, 377, 196, [
    [0, '#426f49'], [.38, '#315e40'], [.72, '#244c36'], [1, '#173b2c']
  ]), [321, 102, 383, 220], 180);
  stroke('M342 139 C351 143 362 144 372 141 M339 151 C349 156 359 157 368 154 M337 165 C346 169 355 171 364 169', 'rgba(11,40,28,.42)', 1.2);
  stroke('M335 125 C337 116 345 111 352 110', 'rgba(145,164,103,.25)', 2);

  const body = path('M264 211 C270 184 299 174 326 180 C352 184 371 204 370 229 C370 254 350 274 322 279 C294 283 270 267 262 244 C258 232 259 220 264 211 Z');
  dinoPart(body, radial(285, 190, 3, 315, 231, 91, [
    [0, '#52774e'], [.28, '#3c6645'], [.63, '#28543b'], [1, '#15382a']
  ]), [257, 174, 373, 282], 390);

  const belly = path('M270 237 C284 252 304 258 326 256 C343 254 355 246 367 232 C365 255 346 273 321 277 C295 280 275 264 270 237 Z');
  ctx.fillStyle = 'rgba(105,128,77,.18)';
  ctx.fill(belly);
  stroke('M277 206 C294 187 324 187 344 197', 'rgba(151,167,105,.22)', 2.2);
  stroke('M278 249 C300 267 331 267 351 251', 'rgba(8,34,24,.28)', 1.3);

  // Short forelimbs, including the small clawed fingers.
  const arm = path('M349 202 C360 202 367 211 365 222 C364 228 369 231 377 233 L376 237 C369 237 363 235 359 231 L355 240 L351 239 L353 227 C345 220 342 210 349 202 Z');
  dinoPart(arm, linear(345, 202, 374, 239, [
    [0, '#3c6845'], [1, '#173c2c']
  ]), [342, 200, 379, 242], 55);
  stroke('M374 233 L382 232 M374 236 L381 238', '#173428', 1.4);

  // Massive sculpted skull and jaw.
  const head = path('M337 116 C338 99 353 89 371 93 C386 96 395 105 405 109 L429 116 C439 119 442 126 434 133 L408 139 L396 151 L367 151 C349 148 335 134 337 116 Z');
  dinoPart(head, radial(352, 98, 2, 379, 126, 72, [
    [0, '#577a50'], [.33, '#3d6745'], [.72, '#285239'], [1, '#17392b']
  ]), [334, 89, 442, 154], 220);
  const jaw = path('M354 137 C375 145 404 141 432 132 C425 148 405 159 380 159 C366 158 355 151 354 137 Z');
  dinoPart(jaw, linear(360, 136, 401, 160, [
    [0, '#294f38'], [.6, '#3b6040'], [1, '#1b3d2d']
  ]), [352, 132, 434, 161], 85);
  const mouth = path('M360 135 C382 139 408 136 432 129 C415 143 384 149 361 141 Z');
  ctx.fillStyle = '#10291f';
  ctx.fill(mouth);
  for (let i = 0; i < 7; i++) {
    const x = 374 + i * 7.2;
    const y = 139 - i * .72;
    const tooth = path(`M${x} ${y} l3 -.5 l-1.2 4.2 Z`);
    ctx.fillStyle = 'rgba(151,158,111,.72)';
    ctx.fill(tooth);
  }
  stroke('M359 134 C384 139 410 134 432 128', 'rgba(8,27,20,.85)', 1.2);
  stroke('M347 111 C355 102 370 101 381 107', 'rgba(19,47,31,.65)', 3);
  ellipse(372, 112, 5.5, 4.4, -.15, '#152b20');
  ellipse(373, 111.6, 2.4, 2.5, 0, '#a49752');
  ellipse(373.5, 111.4, 1.15, 1.8, 0, '#13251c');
  ellipse(372.7, 110.6, .65, .65, 0, 'rgba(240,231,167,.75)');
  ellipse(420, 123, 3.1, 1.8, .15, '#153326');
  stroke('M397 115 C408 116 418 119 427 121', 'rgba(126,148,89,.23)', 1.4);

  // Broken leaf-light across the textured green surface.
  ctx.save();
  ctx.clip(body);
  ctx.filter = 'blur(2px)';
  ellipse(287, 194, 18, 6, -.3, 'rgba(218,218,142,.10)');
  ellipse(347, 221, 13, 20, .4, 'rgba(4,28,20,.12)');
  ellipse(303, 263, 21, 5, .1, 'rgba(5,29,21,.09)');
  ctx.restore();
  ctx.save();
  ctx.clip(head);
  ctx.filter = 'blur(1.5px)';
  ellipse(356, 100, 15, 5, -.2, 'rgba(229,221,146,.11)');
  ellipse(406, 129, 17, 8, .2, 'rgba(7,30,21,.09)');
  ctx.restore();

  // Midground grasses around the sculpture.
  for (let i = 0; i < 55; i++) {
    const x = rnd(60, 458), y = rnd(350, 374);
    if (x > 255 && x < 390 && rnd() < .6) continue;
    const h = rnd(4, 20);
    stroke(`M${x} ${y} Q${x + rnd(-5, 5)} ${y - h * .55} ${x + rnd(-8, 8)} ${y - h}`,
      `rgba(43,70,43,${rnd(.3, .65)})`, rnd(.45, 1.1));
  }

  // Egret's soft foreground shadow.
  ctx.save();
  ctx.filter = 'blur(4px)';
  ellipse(204, 461, 78, 10, -.04, 'rgba(18,31,23,.38)');
  ctx.restore();

  // Long dark legs, with subtle lit edges and articulated toes.
  stroke('M209 382 C210 404 202 430 200 454', '#29352f', 3.3);
  stroke('M208.2 386 C208 411 201 434 200 453', 'rgba(139,145,124,.58)', .75);
  stroke('M235 383 C230 409 237 433 236 455', '#303a32', 3.5);
  stroke('M234.3 386 C231 410 237 433 236 454', 'rgba(153,156,132,.55)', .75);
  ellipse(201, 420, 2.2, 2.8, 0, '#28332d');
  ellipse(234, 420, 2.2, 2.8, 0, '#2d3730');
  stroke('M200 453 C196 457 188 459 181 462 M200 454 C204 458 211 459 218 460 M200 454 L195 463', '#26332c', 1.7);
  stroke('M236 454 C231 458 225 460 219 462 M236 455 C243 458 250 458 257 460 M236 455 L239 463', '#27332c', 1.7);
  stroke('M182 462 L176 462 M257 460 L262 461', 'rgba(32,42,35,.8)', .9);

  // Flowing breeding plumes behind the body.
  const plumeFill = linear(108, 340, 183, 386, [
    [0, '#d6ded8'], [.42, '#fbfcf6'], [1, '#c4cfc9']
  ]);
  const plume1 = path('M180 330 C151 335 126 357 101 388 C128 369 153 358 187 352 Z');
  const plume2 = path('M174 340 C145 350 127 375 111 400 C137 378 159 367 190 359 Z');
  const plume3 = path('M171 348 C147 362 137 382 126 401 C148 383 166 373 194 365 Z');
  [plume1, plume2, plume3].forEach(p => {
    ctx.fillStyle = plumeFill;
    ctx.fill(p);
  });
  stroke('M174 337 C145 348 127 367 106 388', 'rgba(255,255,249,.75)', 1.1);
  stroke('M170 349 C148 361 132 380 116 397', 'rgba(255,255,250,.66)', .9);
  stroke('M165 355 C146 369 137 385 128 399', 'rgba(167,181,174,.35)', .65);

  // Long, slender S-shaped neck.
  const birdNeck = path('M229 357 C244 337 251 319 248 299 C245 276 228 256 222 234 C216 213 217 195 228 183 C234 176 246 175 253 181 C258 185 257 192 251 196 C244 192 238 195 237 204 C234 223 244 242 254 259 C268 282 273 304 266 328 C261 346 251 362 244 371 Z');
  ctx.fillStyle = linear(215, 0, 272, 0, [
    [0, '#d7e0db'], [.2, '#f7faf5'], [.43, '#ffffff'], [.75, '#edf2ed'], [1, '#aebcb6']
  ]);
  ctx.fill(birdNeck);
  ctx.save();
  ctx.clip(birdNeck);
  ctx.fillStyle = radial(223, 206, 2, 252, 293, 112, [
    [0, 'rgba(255,255,255,.35)'], [.58, 'rgba(255,255,255,0)'], [1, 'rgba(100,123,116,.15)']
  ]);
  ctx.fillRect(210, 172, 70, 205);
  ctx.filter = 'blur(3px)';
  ellipse(255, 290, 10, 27, -.18, 'rgba(76,100,91,.055)');
  ellipse(230, 231, 7, 16, -.25, 'rgba(255,255,255,.35)');
  ctx.restore();
  stroke('M237 204 C234 224 245 244 254 260 C267 282 271 305 264 327', 'rgba(112,132,124,.25)', .8);
  stroke('M225 190 C219 208 221 224 226 238', 'rgba(255,255,255,.8)', 1.2);

  // Body and layered wing.
  const birdBody = path('M243 333 C220 320 184 322 160 337 C141 349 140 371 157 387 C177 405 214 407 240 390 C261 377 266 349 243 333 Z');
  ctx.fillStyle = radial(181, 334, 4, 208, 369, 83, [
    [0, '#ffffff'], [.38, '#fbfcf8'], [.73, '#e4ebe6'], [1, '#b8c6c0']
  ]);
  ctx.fill(birdBody);
  ctx.strokeStyle = 'rgba(96,116,107,.22)';
  ctx.lineWidth = .8;
  ctx.stroke(birdBody);

  const wing = path('M236 339 C214 329 181 333 163 347 C152 356 158 374 177 384 C198 395 226 386 243 369 C251 357 248 347 236 339 Z');
  ctx.fillStyle = linear(166, 335, 225, 391, [
    [0, '#ffffff'], [.43, '#f5f8f3'], [.77, '#dce5df'], [1, '#c3cfc9']
  ]);
  ctx.fill(wing);

  // Fine overlapping flight feathers.
  for (let i = 0; i < 12; i++) {
    const x = 163 + i * 6.2;
    const y = 346 + Math.sin(i * .42) * 3;
    stroke(`M${x} ${y} C${x - 2} ${y + 12} ${x + 5} ${y + 27} ${x + 20} ${y + 35}`,
      i % 3 === 0 ? 'rgba(142,160,151,.24)' : 'rgba(255,255,252,.63)',
      i % 3 === 0 ? .75 : .9);
  }
  stroke('M161 348 C179 336 211 334 235 342', 'rgba(255,255,255,.88)', 1.5);
  stroke('M172 382 C194 393 222 383 240 368', 'rgba(139,157,148,.22)', .8);
  stroke('M154 369 C158 384 179 396 199 398', 'rgba(255,255,255,.46)', 1.1);

  // Very soft plumage shadows from overhead leaves.
  ctx.save();
  ctx.clip(birdBody);
  ctx.filter = 'blur(3px)';
  ellipse(162, 358, 15, 8, -.4, 'rgba(75,101,91,.045)');
  ellipse(222, 390, 23, 7, -.1, 'rgba(69,93,85,.05)');
  ellipse(202, 332, 17, 6, .1, 'rgba(255,255,255,.35)');
  ctx.restore();

  // Head, lores, bill and delicate crown feathers.
  stroke('M230 181 C222 176 215 175 208 176 M232 179 C225 172 218 170 212 170 M234 178 C230 171 225 167 220 166',
    'rgba(239,244,237,.85)', .85);
  const beak = path('M250 183 C265 183 281 188 298 194 C278 194 264 193 249 191 Z');
  ctx.fillStyle = linear(249, 183, 297, 194, [
    [0, '#d7b54f'], [.38, '#e6c45e'], [.78, '#c89b3e'], [1, '#79663b']
  ]);
  ctx.fill(beak);
  stroke('M252 189 C268 190 282 192 296 194', 'rgba(100,77,36,.6)', .65);
  stroke('M254 184 C267 185 278 188 286 190', 'rgba(255,230,137,.58)', .65);
  const lore = path('M246 181 C251 181 254 184 253 188 C250 190 247 189 244 187 Z');
  ctx.fillStyle = '#b8b85d';
  ctx.fill(lore);
  ellipse(243.5, 183.7, 3.1, 3, 0, '#d7d7a0');
  ellipse(244, 183.6, 1.85, 1.9, 0, '#17231e');
  ellipse(244.5, 183, .55, .55, 0, '#ffffff');
  stroke('M233 178 C240 176 247 178 251 181', 'rgba(255,255,255,.9)', 1.2);

  // A few hairline plumes at the breast and back.
  stroke('M248 348 C256 358 253 373 246 382 M244 351 C250 365 246 380 237 389',
    'rgba(255,255,252,.62)', .8);
  stroke('M153 343 C139 348 128 358 118 370 M158 338 C143 340 132 347 121 356',
    'rgba(246,249,242,.72)', .7);

  // Foreground grasses and small plants, kept clear of the bird's silhouette.
  for (let i = 0; i < 115; i++) {
    const x = rnd(-10, 522), y = rnd(459, 525);
    if (x > 166 && x < 263 && y < 482 && rnd() < .78) continue;
    const h = rnd(5, 34), bend = rnd(-11, 11);
    stroke(`M${x} ${y} Q${x + bend * .25} ${y - h * .55} ${x + bend} ${y - h}`,
      rnd() > .25 ? `rgba(32,58,38,${rnd(.35, .82)})` : `rgba(133,139,80,${rnd(.25, .55)})`,
      rnd(.45, 1.35));
  }
  for (let i = 0; i < 24; i++) {
    const x = rnd() > .5 ? rnd(0, 90) : rnd(421, 512);
    const y = rnd(420, 510);
    ellipse(x, y, rnd(3, 10), rnd(1, 3), rnd(-1.2, 1.2),
      `rgba(42,70,43,${rnd(.4, .8)})`);
  }

  // Gentle photographic vignette and extremely fine grain.
  ctx.fillStyle = radial(256, 244, 155, 256, 256, 385, [
    [0, 'rgba(10,24,17,0)'], [.72, 'rgba(10,24,17,.025)'], [1, 'rgba(7,20,15,.27)']
  ]);
  ctx.fillRect(0, 0, 512, 512);

  ctx.save();
  for (let i = 0; i < 1700; i++) {
    const light = rnd() > .5;
    ctx.fillStyle = light ? `rgba(255,255,235,${rnd(.008, .025)})` : `rgba(8,22,15,${rnd(.008, .025)})`;
    ctx.fillRect(rnd(0, 512), rnd(0, 512), rnd(.3, .8), rnd(.3, .8));
  }
  ctx.restore();

  return canvas;
}