async function render(stage) {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 1024;
  canvas.style.cssText = 'width:512px;height:512px;display:block;border-radius:2px;';
  stage.style.cssText += ';width:512px;height:512px;overflow:hidden;background:#070912;position:relative;';
  stage.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  ctx.scale(2, 2);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';

  const TAU = Math.PI * 2;
  let seed = 93271;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) - 1) / 2147483646;
  const lg = (x0, y0, x1, y1, stops) => {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const rg = (x0, y0, r0, x1, y1, r1, stops) => {
    const g = ctx.createRadialGradient(x0, y0, r0, x1, y1, r1);
    stops.forEach(s => g.addColorStop(s[0], s[1]));
    return g;
  };
  const path = (d, fill, stroke, width = 1) => {
    const p = new Path2D(d);
    if (fill) { ctx.fillStyle = fill; ctx.fill(p); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(p); }
    return p;
  };
  const oval = (x, y, rx, ry, rot, fill, stroke, width = 1) => {
    ctx.beginPath();
    ctx.ellipse(x, y, rx, ry, rot, 0, TAU);
    if (fill) { ctx.fillStyle = fill; ctx.fill(); }
    if (stroke) { ctx.strokeStyle = stroke; ctx.lineWidth = width; ctx.stroke(); }
  };
  const stroke = (d, color, width = 1) => path(d, null, color, width);
  const glow = (x, y, r, inner, outer = 'rgba(0,0,0,0)') => {
    ctx.fillStyle = rg(x, y, 0, x, y, r, [[0, inner], [1, outer]]);
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  };

  // Deep stage and atmospheric color.
  ctx.fillStyle = lg(0, 0, 0, 512, [
    [0, '#070914'], [.38, '#111126'], [.72, '#101322'], [1, '#03050b']
  ]);
  ctx.fillRect(0, 0, 512, 512);
  glow(122, 166, 230, 'rgba(0,149,255,.20)');
  glow(424, 178, 225, 'rgba(191,32,194,.18)');
  glow(246, 215, 195, 'rgba(255,150,71,.10)');

  // Overhead truss, lamps, and haze.
  ctx.globalAlpha = .34;
  stroke('M0 39 L512 24 M0 47 L512 32', '#43445c', 3);
  for (let x = -20; x < 540; x += 42) {
    stroke(`M${x} 37 L${x + 22} 45 M${x + 20} 35 L${x} 46`, '#25293a', 1);
  }
  ctx.globalAlpha = 1;

  const lamps = [
    [54, 39, '#78ddff'], [129, 35, '#8d8bff'], [205, 33, '#ffd0a1'],
    [309, 30, '#ff975d'], [392, 29, '#ef78e8'], [467, 28, '#8dcfff']
  ];
  lamps.forEach(([x, y, c]) => {
    oval(x, y, 13, 7, -.03, '#111522', '#4e5061', 1);
    oval(x, y + 3, 8, 4, 0, c);
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    glow(x, y + 4, 24, c.replace(')', ',.5)').replace('#', '#'));
    ctx.restore();
  });

  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  let beam = lg(60, 35, 183, 470, [[0, 'rgba(115,220,255,.24)'], [.55, 'rgba(38,139,255,.075)'], [1, 'rgba(30,90,210,0)']]);
  path('M43 40 L65 39 L266 478 L34 478 Z', beam);
  beam = lg(449, 28, 337, 470, [[0, 'rgba(255,107,225,.23)'], [.6, 'rgba(157,51,213,.065)'], [1, 'rgba(90,30,180,0)']]);
  path('M455 29 L476 29 L483 477 L267 477 Z', beam);
  beam = lg(301, 31, 234, 420, [[0, 'rgba(255,177,100,.20)'], [.65, 'rgba(255,121,53,.035)'], [1, 'rgba(255,100,30,0)']]);
  path('M294 31 L314 30 L361 443 L113 443 Z', beam);
  ctx.restore();

  // Soft floating haze.
  ctx.save();
  ctx.filter = 'blur(20px)';
  oval(238, 263, 225, 52, -.07, 'rgba(104,117,180,.055)');
  oval(353, 155, 135, 34, .2, 'rgba(204,87,186,.045)');
  oval(141, 356, 170, 38, .1, 'rgba(44,132,190,.05)');
  ctx.restore();

  // Backline equipment.
  ctx.globalAlpha = .65;
  path('M24 285 L112 281 L116 390 L20 394 Z', '#090d16', '#303448', 2);
  path('M31 294 L103 291 L105 345 L29 348 Z', lg(0, 290, 0, 350, [[0, '#202534'], [1, '#090c13']]), '#414556', 1);
  for (let y = 300; y < 343; y += 6) stroke(`M34 ${y} L99 ${y - 2}`, 'rgba(116,125,145,.16)', .6);
  oval(46, 286, 2, 2, 0, '#e66b44');
  oval(58, 285, 2, 2, 0, '#70788a');
  path('M431 286 L498 290 L501 394 L426 389 Z', '#080b13', '#282c40', 2);
  ctx.globalAlpha = 1;

  // Drummer and drum kit, softened by distance and stage haze.
  ctx.save();
  ctx.globalAlpha = .74;

  // Cymbal stands.
  stroke('M310 180 L303 338 M303 294 L283 344 M303 294 L324 344', '#697080', 1.6);
  stroke('M427 157 L414 334 M414 292 L393 345 M414 292 L437 344', '#656b7b', 1.5);
  stroke('M466 219 L453 345 M453 308 L437 349 M453 308 L470 349', '#50596d', 1.2);

  const cymbal = (x, y, rx, ry, rot = 0) => {
    oval(x, y, rx, ry, rot, lg(x - rx, y - ry, x + rx, y + ry, [
      [0, '#665037'], [.24, '#d0a466'], [.48, '#756044'], [.72, '#d5aa69'], [1, '#4b3e31']
    ]), 'rgba(255,210,133,.42)', .8);
    oval(x, y - 1, rx * .18, ry * .6, rot, '#b68c52', '#efd08c', .6);
    for (let i = 1; i < 5; i++) {
      ctx.beginPath();
      ctx.ellipse(x, y, rx * i / 5, ry * i / 5, rot, 0, TAU);
      ctx.strokeStyle = 'rgba(40,28,20,.22)';
      ctx.lineWidth = .5;
      ctx.stroke();
    }
  };
  cymbal(307, 181, 55, 9, -.07);
  cymbal(429, 158, 57, 9, .04);
  cymbal(466, 218, 37, 7, .06);
  cymbal(284, 229, 29, 6, -.06);

  // Drummer's body.
  path('M345 157 C354 149 382 149 391 158 C406 174 407 208 401 239 L337 237 C331 205 332 176 345 157 Z',
    lg(338, 160, 405, 226, [[0, '#56313c'], [.45, '#271e2c'], [1, '#111522']]), '#74424d', .7);
  path('M354 154 L357 143 L379 143 L382 157 C374 165 362 165 354 154 Z', '#9b6955');
  oval(367, 126, 22, 27, -.04, rg(355, 112, 1, 370, 131, 35, [
    [0, '#c68d68'], [.5, '#885d50'], [1, '#3b3038']
  ]));
  path('M345 124 C344 104 355 96 369 98 C385 99 392 111 389 126 C382 115 375 110 361 111 C355 116 351 120 345 124 Z', '#14141d');
  path('M350 112 C357 98 380 99 387 113 C376 107 362 106 350 112 Z', '#29212a');
  stroke('M355 130 Q361 127 365 130 M373 129 Q379 127 382 130', '#3b2830', 1.2);
  stroke('M363 143 Q369 146 376 142', '#4d2b30', 1.4);
  oval(388, 129, 4, 7, 0, '#775046');

  // Arms and sticks.
  path('M344 164 C333 166 326 178 319 187 L298 177 L293 185 C305 201 321 205 332 195 L353 178 Z',
    lg(300, 170, 345, 192, [[0, '#bb8060'], [1, '#60464a']]));
  path('M389 163 C400 164 406 176 412 184 L429 171 L435 178 C425 197 411 203 400 193 L382 177 Z',
    lg(391, 162, 430, 193, [[0, '#8b5b50'], [1, '#bf8060']]));
  oval(295, 181, 7, 5, .5, '#b47b5e');
  oval(432, 175, 7, 5, -.5, '#b87d5c');
  stroke('M296 179 L267 128', '#e5c496', 2);
  stroke('M431 174 L451 118', '#e5c496', 2);
  stroke('M296 179 L267 128', 'rgba(255,244,207,.5)', .55);
  stroke('M431 174 L451 118', 'rgba(255,244,207,.5)', .55);

  // Drums.
  const drum = (x, y, rx, ry, h, color) => {
    path(`M${x - rx} ${y} L${x - rx + 3} ${y + h} Q${x} ${y + h + ry} ${x + rx - 3} ${y + h} L${x + rx} ${y} Z`,
      lg(x - rx, y, x + rx, y, [[0, '#141a28'], [.22, color], [.58, '#512b36'], [1, '#101521']]), '#747480', 1);
    oval(x, y + h, rx - 3, ry * .75, 0, 'rgba(8,12,20,.35)', '#6f6c77', 1);
    oval(x, y, rx, ry, 0, rg(x - 8, y - 4, 1, x, y, rx, [[0, '#a5a6aa'], [.55, '#555967'], [1, '#252b39']]), '#a4a0a1', 1.5);
    oval(x, y, rx - 5, Math.max(2, ry - 3), 0, 'rgba(24,28,38,.62)', 'rgba(224,213,195,.3)', .7);
  };
  drum(340, 239, 31, 9, 34, '#793541');
  drum(391, 235, 32, 9, 37, '#6e303d');
  drum(299, 270, 34, 8, 23, '#454657');
  drum(438, 268, 34, 9, 54, '#66303d');

  // Bass drum.
  oval(374, 313, 59, 61, 0, '#151321', '#8c6970', 4);
  oval(374, 313, 53, 55, 0, rg(353, 287, 4, 374, 313, 62, [
    [0, '#3b3544'], [.45, '#171824'], [1, '#070a12']
  ]), '#343545', 2);
  oval(374, 313, 45, 47, 0, null, 'rgba(137,126,145,.15)', 1);
  oval(393, 334, 12, 12, 0, '#05070c', '#292b35', 1);
  path('M348 302 Q373 280 400 301 Q374 293 348 302 Z', 'rgba(130,154,181,.12)');
  for (let a = 0; a < TAU; a += TAU / 12) {
    oval(374 + Math.cos(a) * 56, 313 + Math.sin(a) * 58, 1.7, 1.7, 0, '#b4a4a0');
  }
  stroke('M326 344 L311 364 M419 345 L437 364', '#727584', 3);

  // Hardware highlights.
  stroke('M300 280 L294 348 M440 278 L449 348', '#858492', 1.5);
  ctx.restore();

  // A translucent veil pushes the drummer into the background.
  ctx.fillStyle = lg(0, 120, 0, 380, [[0, 'rgba(78,71,120,.02)'], [.55, 'rgba(68,84,128,.08)'], [1, 'rgba(10,16,28,0)']]);
  ctx.fillRect(260, 90, 252, 300);

  // Floor monitors and cables.
  path('M53 415 L146 406 L165 450 L35 451 Z', '#080b12', '#252b39', 1.5);
  path('M58 417 L140 411 L150 438 L47 440 Z', lg(0, 412, 0, 442, [[0, '#242a36'], [1, '#090c12']]));
  for (let x = 56; x < 143; x += 7) stroke(`M${x} 418 L${x + 5} 437`, 'rgba(111,121,139,.13)', .7);
  stroke('M80 468 C134 446 180 481 242 463 C310 443 346 482 429 459', 'rgba(2,3,7,.9)', 4);
  stroke('M80 467 C134 445 180 480 242 462 C310 442 346 481 429 458', 'rgba(61,66,82,.35)', .7);

  // Performer's legs.
  path('M176 391 C173 432 165 473 159 512 L213 512 L231 424 L244 512 L302 512 C292 470 286 425 282 390 Z',
    lg(159, 400, 298, 485, [[0, '#101b2a'], [.42, '#111522'], [.72, '#080b13'], [1, '#03050a']]));
  stroke('M230 418 L221 512 M240 423 L252 512', 'rgba(85,100,126,.15)', 1);
  stroke('M180 429 Q195 438 215 431 M250 448 Q269 454 287 444', 'rgba(89,104,126,.12)', 2);

  // Neck, lit by warm stage light.
  path('M211 188 C216 207 211 217 203 226 C217 243 243 244 260 224 C247 216 244 203 246 184 Z',
    lg(205, 194, 256, 221, [[0, '#d89262'], [.35, '#b76f51'], [.75, '#724751'], [1, '#3b2d3d']]));
  path('M216 196 C224 211 238 211 246 197 C244 214 236 224 225 225 C218 216 215 207 216 196 Z', 'rgba(67,36,43,.28)');

  // Torso and shirt.
  const torso = path('M202 216 C184 215 167 222 157 237 C149 250 147 272 153 291 L164 323 L166 409 C190 429 255 433 285 408 L282 324 L294 278 C298 254 286 230 262 219 L253 215 C242 234 218 237 202 216 Z',
    lg(150, 234, 294, 364, [[0, '#233047'], [.17, '#111b2c'], [.52, '#111522'], [.82, '#090d18'], [1, '#191226']]), '#252c40', 1);
  ctx.save();
  ctx.shadowColor = 'rgba(56,191,255,.4)';
  ctx.shadowBlur = 13;
  stroke('M202 216 C180 214 163 225 156 241', 'rgba(88,183,223,.5)', 1.8);
  ctx.restore();
  stroke('M261 218 C282 225 294 244 294 264', 'rgba(222,91,168,.38)', 2);
  path('M201 216 C211 237 241 242 255 215 L261 219 C251 250 211 253 193 220 Z', '#080d17', '#303449', .8);
  path('M158 239 C148 250 147 269 151 280 L177 273 L181 229 C171 230 164 233 158 239 Z',
    lg(150, 240, 180, 270, [[0, '#27344a'], [1, '#0b111e']]));
  path('M267 222 C286 229 296 248 294 267 L272 273 L257 229 Z',
    lg(263, 224, 294, 268, [[0, '#171a2a'], [1, '#24162a']]));

  // Shirt folds and small sweat-sheen highlights.
  ctx.save();
  ctx.clip(torso);
  path('M180 259 C199 275 197 307 188 332 C211 309 214 278 202 250 Z', 'rgba(69,85,113,.10)');
  path('M257 254 C244 293 253 322 277 344 C261 310 267 284 273 263 Z', 'rgba(0,0,0,.25)');
  path('M176 373 C199 358 248 364 278 389 C243 374 210 377 176 391 Z', 'rgba(56,68,91,.10)');
  stroke('M183 244 Q197 263 195 289 M272 246 Q257 268 260 290 M180 397 Q218 408 269 397', 'rgba(102,118,146,.16)', 1);
  stroke('M167 308 Q181 315 187 337 M271 320 Q260 344 274 365 M210 249 Q218 276 213 296', 'rgba(0,0,0,.36)', 2);
  for (let i = 0; i < 24; i++) {
    const x = 166 + rnd() * 114, y = 238 + rnd() * 170;
    stroke(`M${x} ${y} q${rnd() * 6 - 3} 5 ${rnd() * 9 - 4} 11`, `rgba(108,121,149,${.025 + rnd() * .04})`, .6);
  }
  ctx.restore();

  // Guitar strap behind the instrument.
  path('M257 224 C267 224 274 230 275 240 C259 285 232 338 198 402 L183 397 C213 336 242 278 257 224 Z',
    lg(257, 225, 195, 396, [[0, '#4d352d'], [.5, '#241d20'], [1, '#0f1219']]), '#725046', .8);
  stroke('M263 234 C247 289 222 343 191 396', 'rgba(215,153,102,.23)', 1);

  // Head and facial modeling.
  ctx.save();
  ctx.translate(223, 155);
  ctx.rotate(-.13);
  ctx.translate(-223, -155);

  const face = path('M220 108 C202 108 193 119 191 136 C190 143 192 148 188 153 L181 160 C179 163 184 166 190 166 C188 172 189 180 193 187 C198 198 209 204 221 204 C236 203 248 191 253 176 C258 161 259 140 251 124 C245 113 234 108 220 108 Z',
    lg(181, 128, 258, 175, [[0, '#f0b477'], [.23, '#d99563'], [.52, '#b66f54'], [.78, '#714653'], [1, '#392c3d']]));

  ctx.save();
  ctx.clip(face);
  oval(202, 139, 27, 39, -.1, rg(187, 119, 2, 201, 145, 47, [
    [0, 'rgba(255,222,158,.62)'], [.55, 'rgba(255,180,106,.12)'], [1, 'rgba(255,170,90,0)']
  ]));
  path('M235 107 C256 125 250 145 243 155 C237 167 245 181 234 196 L263 204 L270 103 Z', 'rgba(41,31,48,.22)');
  path('M188 167 C202 161 211 166 214 179 C204 175 198 178 192 185 Z', 'rgba(255,183,117,.12)');
  path('M208 191 C219 197 232 189 239 180 C235 198 224 207 211 202 Z', 'rgba(65,34,40,.24)');
  ctx.restore();

  // Ear.
  oval(249, 157, 9, 14, .1, lg(242, 145, 256, 169, [[0, '#b57459'], [1, '#66404b']]), '#7d4b4d', .6);
  path('M249 149 C255 149 255 158 250 163 C248 160 252 157 249 154', null, 'rgba(67,37,43,.65)', 1.1);

  // Eyes, brows and nose.
  path('M195 140 Q204 134 215 139 Q205 137 197 142 Z', '#714638');
  stroke('M196 147 Q204 151 212 146', '#452d32', 1.5);
  stroke('M199 148 Q204 150 209 147', 'rgba(240,176,116,.55)', .55);
  path('M220 137 Q229 133 237 137', null, '#664038', 1.8);
  stroke('M222 145 Q228 147 233 143', '#4b3035', 1.1);
  path('M193 142 C192 151 187 155 182 160 C185 163 191 163 195 160', null, 'rgba(105,53,43,.68)', 1);
  stroke('M187 162 Q191 164 195 161', '#6d3b39', .9);
  stroke('M195 135 Q201 130 209 132', 'rgba(255,211,147,.38)', 1.2);

  // Singing mouth.
  path('M190 171 C196 168 204 170 209 176 C207 184 201 188 195 185 C191 182 189 176 190 171 Z', '#4a2028', '#8d4b45', .8);
  path('M192 172 C197 171 203 172 206 176 L193 177 Z', '#f1d4b5');
  path('M194 183 Q200 178 206 181 Q201 187 194 183 Z', '#a85856');
  stroke('M190 170 Q197 166 204 170', '#6d3737', 1.2);
  stroke('M192 187 Q200 191 207 184', 'rgba(91,45,43,.55)', .8);

  // Stubble and skin texture.
  ctx.save();
  ctx.clip(face);
  for (let i = 0; i < 82; i++) {
    const x = 190 + rnd() * 53, y = 163 + rnd() * 41;
    const a = .08 + rnd() * .17;
    stroke(`M${x.toFixed(1)} ${y.toFixed(1)} l${(rnd() * 1.6 - .5).toFixed(1)} ${(1 + rnd()).toFixed(1)}`, `rgba(42,31,38,${a})`, .55);
  }
  for (let i = 0; i < 24; i++) {
    const x = 190 + rnd() * 50, y = 123 + rnd() * 55;
    oval(x, y, .35, .35, 0, 'rgba(91,49,45,.16)');
  }
  ctx.restore();
  stroke('M202 200 Q215 207 227 200', 'rgba(255,183,119,.24)', .8);
  stroke('M197 126 Q193 137 195 141', 'rgba(255,224,165,.38)', 1);

  // Tousled blond hair.
  const hair = path('M190 139 C184 132 185 122 190 115 L185 112 L195 108 L191 102 L204 103 C208 95 219 92 229 96 L234 90 L239 98 L248 95 L248 103 C258 109 261 120 257 132 L253 145 L246 134 C242 124 238 118 230 116 C218 121 207 116 199 124 C195 128 194 135 190 139 Z',
    lg(187, 98, 256, 139, [[0, '#f2c875'], [.23, '#c99a51'], [.51, '#927043'], [.8, '#574536'], [1, '#302d32']]), '#6e5338', .6);
  ctx.save();
  ctx.clip(hair);
  for (let i = 0; i < 45; i++) {
    const x = 187 + rnd() * 70;
    const y = 94 + rnd() * 34;
    const c = rnd() > .45 ? `rgba(255,222,143,${.14 + rnd() * .28})` : `rgba(60,43,34,${.12 + rnd() * .25})`;
    stroke(`M${x} ${y + 18} Q${x - 5 + rnd() * 10} ${y + 7} ${x + rnd() * 9 - 4} ${y}`, c, .5 + rnd() * .7);
  }
  ctx.restore();
  stroke('M192 115 Q199 102 212 101 M203 105 Q214 96 226 99 M232 99 Q246 103 251 114', 'rgba(255,224,150,.46)', 1.1);
  stroke('M192 111 L187 105 M203 101 L201 95 M237 98 L240 91 M249 105 L255 101', 'rgba(213,170,94,.65)', 1);
  ctx.restore();

  // Acoustic guitar, angled across the torso.
  ctx.save();
  ctx.translate(235, 352);
  ctx.rotate(.96);

  // Neck and headstock.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.65)';
  ctx.shadowBlur = 10;
  ctx.shadowOffsetX = 4;
  ctx.shadowOffsetY = 5;
  path('M-10 -58 L10 -58 L8 -199 L-8 -199 Z', lg(-12, -120, 12, -120, [
    [0, '#291c19'], [.35, '#61432d'], [.55, '#392720'], [1, '#17151a']
  ]), '#171319', 1.2);
  ctx.restore();
  path('M-8 -194 C-13 -203 -14 -218 -10 -229 L9 -229 C14 -217 12 -202 8 -194 Z',
    lg(-12, -215, 12, -215, [[0, '#6d4529'], [.45, '#a06a38'], [1, '#34251f']]), '#21191a', 1.2);
  path('M-5 -224 Q0 -228 5 -224 L4 -202 L-4 -202 Z', 'rgba(40,24,20,.35)');
  for (const yy of [-220, -210, -201]) {
    stroke(`M-11 ${yy} L-16 ${yy + 1} M11 ${yy} L16 ${yy + 1}`, '#b9ad91', 1.7);
    oval(-16, yy + 1, 2.3, 1.7, 0, '#c9c1aa', '#49464a', .5);
    oval(16, yy + 1, 2.3, 1.7, 0, '#c9c1aa', '#49464a', .5);
  }
  for (let y = -190; y < -68; y += 10.5) {
    const half = 8 + (y + 190) * .015;
    stroke(`M${-half} ${y} L${half} ${y}`, 'rgba(202,188,158,.7)', .65);
  }
  [-177, -155, -134, -112].forEach(y => oval(0, y, 1.4, 1.4, 0, 'rgba(220,211,182,.7)'));

  const bodyD = 'M0 -70 C-25 -74 -47 -63 -48 -41 C-49 -26 -39 -18 -35 -7 C-32 4 -59 15 -61 42 C-64 70 -39 87 0 88 C39 87 64 70 61 42 C59 15 32 4 35 -7 C39 -18 49 -26 48 -41 C47 -63 25 -74 0 -70 Z';
  const body = new Path2D(bodyD);

  ctx.save();
  ctx.translate(4, 5);
  ctx.fillStyle = 'rgba(0,0,0,.48)';
  ctx.shadowColor = 'rgba(0,0,0,.75)';
  ctx.shadowBlur = 15;
  ctx.fill(body);
  ctx.restore();

  ctx.fillStyle = '#4b2a1c';
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#3a241e';
  ctx.fill(body);
  ctx.stroke(body);
  ctx.fillStyle = rg(-20, -38, 2, 3, 10, 104, [
    [0, '#f2bd65'], [.25, '#d8943f'], [.54, '#b86829'], [.79, '#83421f'], [1, '#542b20']
  ]);
  ctx.fill(body);
  ctx.lineWidth = 2;
  ctx.strokeStyle = '#e7b872';
  ctx.stroke(body);
  ctx.lineWidth = .7;
  ctx.strokeStyle = 'rgba(70,35,22,.8)';
  ctx.stroke(body);

  // Wood grain and lacquer reflections.
  ctx.save();
  ctx.clip(body);
  for (let i = 0; i < 72; i++) {
    const x = -65 + i * 1.85;
    const sway = (rnd() - .5) * 8;
    stroke(`M${x} -76 C${x + sway} -37 ${x - sway} 12 ${x + sway * .4} 91`,
      `rgba(${rnd() > .5 ? '77,37,17' : '255,207,121'},${.025 + rnd() * .075})`, .35 + rnd() * .45);
  }
  path('M-38 -55 C-52 -24 -25 -22 -38 2 C-55 23 -55 50 -37 65 C-47 37 -26 20 -24 4 C-22 -15 -39 -25 -28 -54 Z', 'rgba(255,224,154,.10)');
  path('M18 -62 C39 -55 43 -39 35 -23 C26 -9 28 -2 39 9 C51 23 54 47 42 62 C58 28 30 16 25 2 C20 -14 42 -35 18 -62 Z', 'rgba(63,24,17,.12)');
  oval(-18, -40, 25, 38, -.2, rg(-29, -57, 0, -17, -37, 48, [
    [0, 'rgba(255,241,190,.23)'], [1, 'rgba(255,225,160,0)']
  ]));
  ctx.restore();

  // Pickguard.
  path('M9 -25 C30 -25 40 -9 34 9 C31 20 22 29 10 31 C18 18 12 10 8 2 C4 -7 7 -16 9 -25 Z',
    lg(7, -20, 35, 24, [[0, '#3a241e'], [.5, '#171518'], [1, '#512a21']]), 'rgba(224,154,83,.28)', .7);

  // Rosette and sound hole.
  oval(0, -17, 25, 25, 0, '#8a4c26', '#edc17d', 1);
  oval(0, -17, 22.5, 22.5, 0, null, '#3d251c', 2);
  oval(0, -17, 20.5, 20.5, 0, null, '#d4a25d', 1.2);
  oval(0, -17, 18.5, 18.5, 0, rg(-5, -23, 1, 0, -17, 20, [
    [0, '#171312'], [.6, '#08090b'], [1, '#241713']
  ]), '#321f18', 1);
  path('M-15 -27 Q0 -38 15 -27', null, 'rgba(255,213,134,.18)', 1);

  // Bridge, saddle, pins.
  path('M-24 42 Q0 37 24 42 L21 55 Q0 59 -21 55 Z',
    lg(0, 40, 0, 57, [[0, '#4b3024'], [1, '#1e1919']]), '#2a1b18', .8);
  stroke('M-15 43 Q0 41 15 43', '#e6d5b4', 1.4);
  [-10, -6, -2, 2, 6, 10].forEach(x => oval(x, 50, 1.25, 1.25, 0, '#e5d5b8', '#46372d', .35));

  // Strings running continuously from headstock to bridge.
  for (let i = 0; i < 6; i++) {
    const x = -4.2 + i * 1.68;
    stroke(`M${x * .65} -224 L${x} 43`, i < 3 ? 'rgba(238,225,190,.68)' : 'rgba(211,178,116,.72)', i < 3 ? .38 : .55);
  }
  stroke('M-5 -196 L5 -196', '#e8d8b5', 1.4);
  path('M-54 36 C-59 54 -45 71 -29 76', null, 'rgba(255,210,130,.38)', 1.2);
  oval(0, 86, 2.5, 1.8, 0, '#2c2020', '#b18452', .6);
  ctx.restore();

  // Right arm and strumming hand.
  path('M157 257 C147 269 146 288 154 306 C163 326 183 338 205 348 L220 330 C201 318 187 307 180 289 C176 278 180 268 174 258 Z',
    lg(147, 265, 215, 341, [[0, '#d99464'], [.27, '#c7835c'], [.61, '#9b5d4f'], [1, '#563b47']]), '#6e4546', .7);
  path('M154 269 C151 287 158 307 172 318 C163 302 162 283 169 265 Z', 'rgba(255,197,131,.18)');
  path('M177 303 C187 318 199 324 214 332 L207 341 C187 332 174 322 165 310 Z', 'rgba(64,35,43,.16)');
  stroke('M156 272 Q153 295 169 313', 'rgba(255,201,138,.38)', 1.2);
  stroke('M175 314 Q187 328 200 331', 'rgba(73,38,42,.45)', 1);

  // Strumming wrist and palm.
  path('M199 328 C207 324 216 326 221 332 C226 337 228 344 224 349 C219 354 211 351 207 347 L197 340 Z',
    lg(198, 328, 226, 351, [[0, '#d58b61'], [.5, '#b77055'], [1, '#71434a']]), '#734349', .6);
  path('M215 331 C219 330 224 333 227 337 L232 345 C233 348 230 350 228 347 L222 340 C225 347 224 350 221 348 L215 339 C217 346 215 348 213 344 L208 336 Z', '#b97858');
  stroke('M221 337 L228 346 M216 339 L222 348 M211 340 L216 347', 'rgba(80,42,42,.65)', .65);
  stroke('M202 330 Q210 327 216 331', 'rgba(255,199,138,.38)', .9);

  // Colorful wristbands.
  path('M193 326 L202 322 L210 339 L201 343 Z', '#202b45', '#596072', .5);
  stroke('M195 327 L204 341', '#47a7ba', 2);
  stroke('M198 324 L207 339', '#d8c15d', 1.5);
  stroke('M201 324 L209 336', '#bd5764', 1.2);

  // Left arm reaching to the fretboard.
  path('M276 247 C289 246 298 256 305 267 L316 277 C322 275 327 269 334 269 C343 268 349 275 347 283 C345 292 338 298 329 297 L311 291 C298 288 286 279 278 269 L270 260 Z',
    lg(278, 247, 344, 294, [[0, '#a96955'], [.35, '#c7835f'], [.68, '#a66552'], [1, '#5b3c48']]), '#70454a', .7);
  path('M280 251 C293 254 297 268 310 278 L321 282 L316 288 C297 282 286 269 280 251 Z', 'rgba(244,170,111,.16)');
  stroke('M282 251 Q295 256 302 270', 'rgba(255,187,126,.3)', 1);
  stroke('M310 288 Q320 292 329 291', 'rgba(71,39,43,.42)', .9);

  // Fretting palm and fingers wrapped around the neck.
  path('M326 270 C331 265 339 265 344 270 C349 275 348 282 344 287 C340 291 333 289 330 285 L324 281 Z',
    lg(326, 266, 347, 290, [[0, '#db9365'], [.55, '#b16e53'], [1, '#75434a']]), '#6d4145', .6);
  path('M329 270 C333 267 338 268 341 271 L345 277 C346 280 343 282 341 279 L337 274 C339 280 337 282 335 279 L331 274 C333 280 331 282 329 278 L325 274 Z', '#c4805a');
  stroke('M337 272 L342 279 M332 273 L337 280 M327 274 L332 280', 'rgba(79,42,40,.65)', .7);
  path('M341 282 C345 282 346 286 342 290 C338 294 332 292 329 287 C334 289 338 287 341 282 Z', '#9b5d4d');
  stroke('M329 269 Q335 266 340 269', 'rgba(255,202,142,.38)', .8);

  // Watch and bands on fretting wrist.
  path('M309 276 L318 272 L325 289 L315 293 Z', '#182433', '#5d6370', .6);
  stroke('M312 276 L320 291', '#4a91a4', 2);
  oval(317, 282, 4.5, 5.2, -.45, '#18212b', '#9a927e', .8);
  oval(317, 282, 2.8, 3.4, -.45, '#38505c');
  stroke('M317 280 L317 283 L319 284', '#c6c4ae', .55);

  // Microphone stand, cable and microphone in the foreground.
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.8)';
  ctx.shadowBlur = 5;
  stroke('M151 500 L161 205', '#05070c', 6);
  ctx.restore();
  stroke('M153 500 L163 205', lg(150, 200, 166, 500, [[0, '#737887'], [.25, '#222a38'], [.7, '#424858'], [1, '#121722']]), 2.3);
  stroke('M155 493 L164 210', 'rgba(184,206,223,.28)', .55);
  oval(151, 500, 40, 5, 0, '#05070b', '#292e3a', 1);
  path('M145 491 L157 491 L160 500 L142 500 Z', '#111620', '#454b59', .8);
  path('M157 215 L166 214 L168 227 L157 228 Z', '#10151f', '#656a78', .8);
  stroke('M160 218 C142 265 137 351 147 405 C151 433 134 456 111 470', 'rgba(2,4,8,.9)', 2.2);
  stroke('M160 218 C142 265 137 351 147 405', 'rgba(77,82,96,.25)', .55);

  // Microphone body aimed toward the singer's mouth.
  ctx.save();
  ctx.translate(174, 187);
  ctx.rotate(.69);
  path('M-7 3 L7 3 L6 31 Q0 36 -6 31 Z',
    lg(-8, 12, 8, 12, [[0, '#10141d'], [.3, '#555d6c'], [.5, '#202631'], [.8, '#080c13'], [1, '#363c48']]), '#05070c', 1);
  oval(0, 0, 10.5, 15, 0,
    lg(-10, -8, 10, 8, [[0, '#858b91'], [.23, '#303741'], [.5, '#111720'], [.72, '#626975'], [1, '#11151c']]), '#080b10', 1.2);
  ctx.save();
  ctx.beginPath();
  ctx.ellipse(0, 0, 9.2, 13.5, 0, 0, TAU);
  ctx.clip();
  for (let i = -15; i <= 15; i += 3) {
    stroke(`M-12 ${i} L12 ${i + 8}`, 'rgba(180,188,193,.26)', .55);
    stroke(`M-12 ${i + 8} L12 ${i}`, 'rgba(0,0,0,.45)', .55);
  }
  ctx.restore();
  stroke('M-7 9 L7 9', '#90939a', .8);
  ctx.restore();

  // Warm facial spill and cool rim accents.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  glow(181, 151, 86, 'rgba(255,161,79,.055)');
  glow(142, 276, 120, 'rgba(38,158,255,.04)');
  ctx.restore();

  // Tiny airborne dust caught by the lights.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  for (let i = 0; i < 95; i++) {
    const x = rnd() * 512, y = 40 + rnd() * 390;
    const r = .25 + rnd() * 1.15;
    const warm = rnd() > .55;
    oval(x, y, r, r, 0, warm ? `rgba(255,200,146,${.05 + rnd() * .23})` : `rgba(149,201,255,${.04 + rnd() * .18})`);
  }
  ctx.restore();

  // Out-of-focus audience at the edges.
  ctx.fillStyle = lg(0, 454, 0, 512, [[0, 'rgba(4,6,12,.5)'], [1, '#020309']]);
  path('M0 478 C15 465 32 468 43 482 C52 468 69 470 78 486 C91 477 109 480 119 496 L127 512 L0 512 Z', ctx.fillStyle);
  path('M393 512 L399 492 C410 477 429 476 440 489 C450 470 471 466 484 482 C496 475 505 479 512 487 L512 512 Z', ctx.fillStyle);
  path('M21 489 C15 472 12 454 17 439 C20 432 25 433 27 439 L30 459 L34 434 C35 428 41 429 42 435 L40 467 L50 484 Z', '#04060b');
  path('M478 489 L483 452 L480 432 C480 426 486 425 488 432 L492 451 L497 438 C500 432 505 435 503 442 L498 469 L496 492 Z', '#03050a');

  // Subtle lens flare.
  ctx.save();
  ctx.globalCompositeOperation = 'screen';
  oval(76, 100, 27, 2.2, -.2, 'rgba(88,190,255,.08)');
  oval(74, 100, 4, 4, 0, 'rgba(188,231,255,.18)');
  oval(109, 145, 8, 8, 0, 'rgba(77,141,255,.035)');
  oval(414, 82, 18, 1.8, .15, 'rgba(255,114,221,.07)');
  ctx.restore();

  // Photographic grain.
  const noise = document.createElement('canvas');
  noise.width = noise.height = 512;
  const nctx = noise.getContext('2d');
  const image = nctx.createImageData(512, 512);
  for (let i = 0; i < image.data.length; i += 4) {
    const v = 70 + Math.floor(rnd() * 120);
    image.data[i] = image.data[i + 1] = image.data[i + 2] = v;
    image.data[i + 3] = 22;
  }
  nctx.putImageData(image, 0, 0);
  ctx.save();
  ctx.globalCompositeOperation = 'soft-light';
  ctx.globalAlpha = .34;
  ctx.drawImage(noise, 0, 0, 512, 512);
  ctx.restore();

  // Vignette and final contrast.
  ctx.fillStyle = rg(244, 242, 135, 256, 256, 380, [
    [0, 'rgba(0,0,0,0)'], [.58, 'rgba(0,0,0,.04)'], [.82, 'rgba(0,0,0,.29)'], [1, 'rgba(0,0,0,.7)']
  ]);
  ctx.fillRect(0, 0, 512, 512);
  ctx.fillStyle = lg(0, 0, 0, 512, [[0, 'rgba(2,4,12,.16)'], [.25, 'rgba(0,0,0,0)'], [.8, 'rgba(0,0,0,0)'], [1, 'rgba(0,0,0,.25)']]);
  ctx.fillRect(0, 0, 512, 512);
}