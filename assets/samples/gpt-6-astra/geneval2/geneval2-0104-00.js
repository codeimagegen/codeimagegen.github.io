async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1024;
  canvas.style.cssText = 'width:100%;height:100%;display:block;';
  stage.style.cssText += ';overflow:hidden;background:#151613;';
  stage.appendChild(canvas);
  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);

  const path = s => new Path2D(s);
  function fill(s, style) {
    ctx.fillStyle = style;
    ctx.fill(typeof s === 'string' ? path(s) : s);
  }
  function stroke(s, style, width = 1) {
    ctx.strokeStyle = style;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.stroke(typeof s === 'string' ? path(s) : s);
  }
  function linear(x1, y1, x2, y2, stops) {
    const g = ctx.createLinearGradient(x1, y1, x2, y2);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    return g;
  }
  function glow(x, y, r, stops) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    stops.forEach(([p, c]) => g.addColorStop(p, c));
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }
  function ellipse(x, y, rx, ry, style, rotation = 0, outline) {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rotation, 0, Math.PI * 2);
    if (style) { ctx.fillStyle = style; ctx.fill(); }
    if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = 1; ctx.stroke(); }
  }

  ctx.fillStyle = linear(0, 0, 512, 400, [
    [0, '#121b1d'], [.5, '#242723'], [1, '#28231a']
  ]);
  ctx.fillRect(0, 0, 512, 512);
  glow(319, 294, 240, [[0, 'rgba(174,111,45,.21)'], [.45, 'rgba(105,75,39,.10)'], [1, 'rgba(0,0,0,0)']]);
  glow(128, 180, 190, [[0, 'rgba(86,118,122,.10)'], [1, 'rgba(0,0,0,0)']]);

  ctx.fillStyle = linear(0, 345, 0, 512, [[0, '#34322a'], [.25, '#3b352b'], [1, '#211e1a']]);
  ctx.fillRect(0, 354, 512, 158);
  stroke('M0 354 L512 354', 'rgba(155,140,111,.08)', .7);

  let seed = 9032;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < 380; i++) {
    const y = 358 + rand() * 154, x = rand() * 512;
    stroke(`M${x} ${y} q${30 + rand() * 70} ${rand() * 3 - 1.5} ${80 + rand() * 160} ${rand() * 2 - 1}`,
      `rgba(${rand() > .5 ? '143,119,85' : '9,10,9'},${.02 + rand() * .06})`, .3 + rand() * .7);
  }

  ctx.save();
  ctx.filter = 'blur(13px)';
  ellipse(245, 370, 177, 18, 'rgba(0,0,0,.44)', -.05);
  ellipse(331, 444, 68, 12, 'rgba(0,0,0,.7)');
  ctx.restore();

  // Cool, transparent glass: dark refractive edges and narrow reflected light.
  function tube(s, w = 12, warm = false) {
    stroke(s, 'rgba(2,9,10,.75)', w + 3);
    stroke(s, warm ? 'rgba(177,160,116,.44)' : 'rgba(151,179,177,.40)', w + 1);
    stroke(s, 'rgba(19,32,32,.67)', w - 1.5);
    stroke(s, linear(80, 230, 350, 310, [
      [0, 'rgba(127,174,180,.26)'],
      [.35, 'rgba(206,220,205,.12)'],
      [.7, 'rgba(203,168,102,.18)'],
      [1, 'rgba(246,194,100,.33)']
    ]), w - 4);
    ctx.save();
    ctx.translate(-1, -w * .30);
    stroke(s, 'rgba(210,233,224,.61)', 1.05);
    ctx.restore();
    ctx.save();
    ctx.translate(1, w * .29);
    stroke(s, 'rgba(133,159,151,.25)', .85);
    ctx.restore();
  }

  // The low return bow of the trumpet rests just above the tabletop.
  tube('M304 237 C325 255 328 292 304 309 C282 324 202 331 147 327 C114 325 99 312 103 292 C107 273 128 271 170 269 L248 262', 15);
  stroke('M108 304 C111 318 129 321 149 322 C203 326 272 317 295 309', 'rgba(222,231,201,.55)', 1.1);
  stroke('M127 331 C182 339 274 329 303 316', 'rgba(75,96,90,.6)', 1.5);
  stroke('M154 326 C190 329 230 326 254 322', 'rgba(255,198,100,.24)', 2.2);

  // Three U-shaped tuning slides, seen through the valve cluster.
  tube('M198 248 L174 251 C163 252 163 278 174 280 L202 279', 8);
  tube('M227 246 L207 249 C196 251 198 289 211 289 L231 287', 8);
  tube('M257 242 L240 245 C229 248 232 295 245 294 L269 290', 8);
  tube('M68 244 C116 243 150 240 190 235 L297 220 C312 216 320 214 330 212', 11);

  // Mouthpiece with a flared glass cup and rolled lip.
  fill('M57 236 Q62 238 68 240 L85 239 L86 248 L69 249 Q62 251 58 253 Z',
    linear(55, 235, 62, 253, [[0, 'rgba(211,226,217,.65)'], [.3, 'rgba(96,120,119,.24)'], [.7, 'rgba(21,32,31,.7)'], [1, 'rgba(206,217,198,.56)']]));
  ellipse(57, 244.5, 4.5, 10, 'rgba(86,108,106,.17)', -.07, 'rgba(217,231,220,.65)');
  ellipse(56.5, 244.5, 2.4, 7.7, 'rgba(11,21,23,.65)', -.07, 'rgba(127,164,165,.45)');
  stroke('M65 240 L86 241', 'rgba(244,246,228,.65)', .8);

  // Bell: the far edge, translucent wall, and inner concave reflections.
  const bell = 'M290 218 C329 207 356 182 369 147 C373 136 378 123 384 116 C393 105 410 111 424 133 C440 157 450 192 442 214 C437 229 427 235 415 229 C388 218 365 218 342 225 L296 238 Z';
  fill(bell, linear(326, 160, 405, 246, [
    [0, 'rgba(126,161,161,.11)'],
    [.25, 'rgba(211,228,218,.19)'],
    [.42, 'rgba(29,47,47,.15)'],
    [.68, 'rgba(18,28,27,.35)'],
    [.84, 'rgba(217,185,117,.23)'],
    [1, 'rgba(243,214,151,.38)']
  ]));
  stroke('M291 218 C334 205 355 182 369 147 C374 131 380 118 386 114', 'rgba(203,226,221,.67)', 1.5);
  stroke('M296 238 C352 220 375 217 415 229', 'rgba(228,211,166,.59)', 1.5);
  stroke('M298 234 C344 219 377 209 404 216', 'rgba(229,205,150,.21)', 3);
  stroke('M307 220 C344 205 366 178 378 143', 'rgba(120,160,164,.36)', 1);

  ctx.save();
  ctx.translate(410, 172);
  ctx.rotate(-.34);
  const bellFace = new Path2D();
  bellFace.ellipse(0, 0, 27, 62, 0, 0, Math.PI * 2);
  ctx.fillStyle = linear(-28, -30, 28, 28, [
    [0, 'rgba(181,212,208,.21)'], [.2, 'rgba(64,88,88,.08)'],
    [.57, 'rgba(13,26,26,.36)'], [.84, 'rgba(145,157,125,.12)'], [1, 'rgba(215,223,190,.29)']
  ]);
  ctx.fill(bellFace);
  ctx.lineWidth = 3.5;
  ctx.strokeStyle = 'rgba(11,25,27,.7)';
  ctx.stroke(bellFace);
  ctx.lineWidth = 2;
  ctx.strokeStyle = 'rgba(183,209,195,.72)';
  ctx.stroke(bellFace);
  ctx.beginPath();
  ctx.ellipse(.3, 0, 23.9, 58.9, 0, 0, Math.PI * 2);
  ctx.strokeStyle = 'rgba(215,229,208,.26)';
  ctx.lineWidth = .8;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 27, 62, 0, Math.PI * .86, Math.PI * 1.58);
  ctx.strokeStyle = 'rgba(244,251,235,.91)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.beginPath();
  ctx.ellipse(0, 0, 26, 61, 0, -.15, .83);
  ctx.strokeStyle = 'rgba(246,210,141,.83)';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.restore();

  fill('M329 213 C350 196 374 166 383 135 C378 171 358 205 339 218 Z', 'rgba(192,219,210,.08)');
  stroke('M365 193 C379 173 385 149 388 132', 'rgba(229,240,219,.18)', 2.5);
  stroke('M386 204 Q401 218 421 220', 'rgba(252,215,148,.32)', 1);
  stroke('M306 224 L321 218', 'rgba(255,232,173,.55)', 1.2);

  // Valve casings and the three unmistakable finger buttons.
  for (let i = 0; i < 3; i++) {
    const x = 198 + i * 29;
    const y = 223 - i * 4;
    const body = `M${x - 7} ${y} L${x - 7} ${y + 55} Q${x} ${y + 62} ${x + 7} ${y + 54} L${x + 7} ${y} Z`;
    fill(body, linear(x - 8, 0, x + 8, 0, [
      [0, 'rgba(210,226,208,.65)'], [.16, 'rgba(70,95,93,.55)'],
      [.4, 'rgba(163,192,178,.23)'], [.63, 'rgba(17,33,31,.7)'],
      [.85, 'rgba(225,211,164,.56)'], [1, 'rgba(55,73,65,.7)']
    ]));
    stroke(body, 'rgba(185,205,186,.36)', .8);
    ellipse(x, y + 54, 7, 3, 'rgba(63,79,68,.65)', 0, 'rgba(211,221,186,.45)');
    ellipse(x, y, 8, 3.2, 'rgba(177,196,175,.32)', 0, 'rgba(223,232,207,.67)');
    tube(`M${x} ${y - 1} L${x} ${y - 18}`, 4.5);
    ellipse(x, y - 19, 10, 3.6, 'rgba(31,46,44,.85)', -.06, 'rgba(191,218,207,.64)');
    ellipse(x, y - 20.5, 9.5, 3, 'rgba(151,185,176,.43)', -.06, 'rgba(228,240,219,.7)');
    stroke(`M${x - 4.5} ${y + 7} L${x - 4.5} ${y + 47}`, 'rgba(239,241,211,.52)', .8);
    for (let k = 0; k < 3; k++)
      stroke(`M${x - 6} ${y + 3 + k * 2} Q${x} ${y + 6 + k * 2} ${x + 6} ${y + 3 + k * 2}`, 'rgba(214,218,185,.24)', .6);
  }
  tube('M269 260 Q290 257 291 243', 6);
  stroke('M130 242 L132 267 M136 241 L138 267', 'rgba(173,191,170,.44)', 2);
  ellipse(169, 228, 10, 12, null, .1, 'rgba(178,204,191,.47)');
  stroke('M163 237 L164 242', 'rgba(221,228,195,.6)', 2);

  // Warm optical caustics on the worn tabletop.
  ctx.save();
  ctx.filter = 'blur(2px)';
  stroke('M110 365 Q175 383 277 363', 'rgba(159,183,149,.11)', 2);
  stroke('M362 357 Q412 346 452 358', 'rgba(220,191,123,.15)', 1.4);
  ctx.restore();

  // A low ceramic saucer under the foreground candle.
  ellipse(327, 440, 57, 13, '#191b17');
  ellipse(327, 436, 57, 12, linear(270, 430, 378, 445, [
    [0, '#4c4a3b'], [.25, '#8d8060'], [.6, '#5f513a'], [1, '#292a22']
  ]), 0, 'rgba(200,177,128,.32)');
  ellipse(327, 434, 45, 7.7, '#39362a');
  fill('M296 434 Q289 430 301 425 L344 424 Q365 429 356 435 Q339 441 319 437 Q306 440 296 434', '#b5a279');

  const candle = 'M298 331 C298 327 352 326 355 331 L357 425 C358 440 299 441 296 427 Z';
  fill(candle, linear(295, 0, 358, 0, [
    [0, '#a18d64'], [.12, '#cfbc8e'], [.35, '#e6d3a4'],
    [.58, '#dac290'], [.82, '#b49a68'], [1, '#826b47']
  ]));
  glow(325, 332, 58, [[0, 'rgba(255,195,87,.16)'], [1, 'rgba(255,177,50,0)']]);
  ctx.save();
  ctx.clip(path(candle));
  for (let i = 0; i < 80; i++) {
    const x = 297 + rand() * 60;
    stroke(`M${x} ${337 + rand() * 10} Q${x - 2} 386 ${x + rand() * 3} 435`,
      `rgba(${i % 2 ? '255,241,190' : '97,77,44'},${rand() * .06})`, .4 + rand());
  }
  ctx.restore();

  // Softly rounded melted rim and hardened wax runs.
  fill('M298 331 Q302 323 311 328 Q319 332 326 327 Q336 322 343 328 Q351 326 355 332 L354 347 Q350 354 347 347 L346 339 Q342 335 339 339 L338 369 Q335 380 331 371 L330 343 Q327 336 323 340 L321 351 Q317 357 314 350 L313 339 Q307 333 304 342 L303 359 Q299 363 298 356 Z',
    linear(300, 328, 353, 365, [[0, '#f0dcad'], [.5, '#ddc797'], [1, '#b59a68']]));
  stroke('M333 344 L333 368 Q334 375 336 369', 'rgba(255,237,191,.43)', 1.3);
  stroke('M300 340 L300 355', 'rgba(255,239,192,.43)', 1);
  ellipse(326, 331, 25, 6.7, '#d8bc81');
  ellipse(326, 331, 17, 4.4, linear(310, 328, 338, 335, [[0, '#ad8043'], [.5, '#edc77f'], [1, '#b78e4d']]));
  ellipse(325, 330, 9, 2.7, '#b68640');
  stroke('M325 332 Q328 326 325 319', '#32231a', 2.3);
  stroke('M325 321 L326 324', '#e89535', 1.2);

  // Candlelight, with a luminous white heart and a blue base.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  glow(325, 304, 83, [[0, 'rgba(255,159,38,.19)'], [.24, 'rgba(255,132,19,.10)'], [1, 'rgba(255,105,10,0)']]);
  glow(325, 305, 25, [[0, 'rgba(255,185,64,.38)'], [.4, 'rgba(255,145,23,.16)'], [1, 'rgba(255,120,10,0)']]);
  ctx.restore();
  const flame = 'M325 323 C313 318 315 305 320 296 C325 288 329 283 327 273 C335 285 333 293 336 303 C339 313 334 321 325 323 Z';
  ctx.save();
  ctx.shadowColor = '#ffae35';
  ctx.shadowBlur = 14;
  fill(flame, linear(0, 275, 0, 324, [[0, '#e88b26'], [.24, '#ffbf46'], [.62, '#ffe39a'], [.85, '#fff2c1'], [1, '#bf8b55']]));
  ctx.restore();
  fill('M325 320 C319 315 321 305 324 300 C327 295 328 290 328 286 C332 299 334 311 330 317 Z', '#fff7d4');
  fill('M321 322 Q317 316 322 310 Q323 317 326 319 Q330 316 331 312 Q335 321 328 324 Z', 'rgba(102,141,183,.62)');
  stroke('M325 324 L325 320', '#502c22', 1.5);

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  glow(337, 420, 66, [[0, 'rgba(211,151,66,.045)'], [1, 'rgba(0,0,0,0)']]);
  ctx.restore();

  // Photographic vignette and fine sensor grain.
  const vignette = ctx.createRadialGradient(265, 261, 130, 256, 256, 355);
  vignette.addColorStop(0, 'rgba(0,0,0,0)');
  vignette.addColorStop(.68, 'rgba(0,0,0,.09)');
  vignette.addColorStop(1, 'rgba(0,0,0,.53)');
  ctx.fillStyle = vignette;
  ctx.fillRect(0, 0, 512, 512);

  const image = ctx.getImageData(0, 0, 1024, 1024);
  for (let i = 0; i < image.data.length; i += 4) {
    const n = (rand() + rand() + rand() - 1.5) * 3;
    image.data[i] += n;
    image.data[i + 1] += n;
    image.data[i + 2] += n;
  }
  ctx.putImageData(image, 0, 0);
}