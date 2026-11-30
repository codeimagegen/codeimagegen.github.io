async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText += ";position:relative;overflow:hidden;background:#c8dddf;";
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.style.display = "block";
  let seed = 43;
  const rand = () => ((seed = (seed * 1664525 + 1013904223) >>> 0) / 4294967296);
  let siding = "", foliage = "", flowers = "", grass = "";
  for (let y = 150; y < 373; y += 15) {
    siding += `<path d="M66 ${y}H458" stroke="#a98436" stroke-opacity=".3"/><path d="M66 ${y + 1.5}H458" stroke="#fff4b7" stroke-opacity=".55"/>`;
  }
  for (let i = 0; i < 260; i++) {
    const right = i % 2, x = right ? 468 + rand() * 80 : -42 + rand() * 111;
    const y = rand() * 352, r = 5 + rand() * 19;
    foliage += `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .8}" fill="${["#315943", "#456f45", "#5b8249", "#78934d", "#8caa61"][i % 5]}" opacity="${.45 + rand() * .5}"/>`;
  }
  for (let i = 0; i < 95; i++) {
    const x = rand() * 512, y = 369 + rand() * 58;
    if (x > 174 && x < 346) continue;
    flowers += `<path d="M${x} ${y + 12}q-4-12 1-20" stroke="#4a733e" stroke-width="1.4"/><circle cx="${x + 1}" cy="${y - 7}" r="${2 + rand() * 2}" fill="${["#fff5c7", "#d99288", "#d8a8c1", "#f2d25c", "#eae7e0"][i % 5]}"/>`;
  }
  for (let i = 0; i < 320; i++) {
    const x = rand() * 512, y = 421 + rand() * 91;
    if (x > 139 && x < 377) continue;
    grass += `<path d="M${x} ${y}l${rand() * 7 - 3.5} ${-3 - rand() * 9}" stroke="${i % 2 ? "#8eaa5b" : "#426c3a"}" opacity=".45" stroke-width=".8"/>`;
  }

  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1"><stop stop-color="#b3d5e6"/><stop offset="1" stop-color="#eff2dc"/></linearGradient>
    <linearGradient id="wall" x2="1" y2=".3"><stop stop-color="#dfb851"/><stop offset=".48" stop-color="#f0d47d"/><stop offset="1" stop-color="#d5ae4f"/></linearGradient>
    <linearGradient id="roof" x2=".3" y2="1"><stop stop-color="#77756b"/><stop offset=".5" stop-color="#514f49"/><stop offset="1" stop-color="#383d39"/></linearGradient>
    <linearGradient id="glass" x2=".3" y2="1"><stop stop-color="#5d8689"/><stop offset=".47" stop-color="#bed3cd"/><stop offset=".5" stop-color="#849a91"/><stop offset="1" stop-color="#3c625c"/></linearGradient>
    <linearGradient id="door" x2="1" y2="0"><stop stop-color="#344f47"/><stop offset=".6" stop-color="#49695b"/><stop offset="1" stop-color="#263f39"/></linearGradient>
    <linearGradient id="lawn" x2="0" y2="1"><stop stop-color="#87995d"/><stop offset="1" stop-color="#668647"/></linearGradient>
    <linearGradient id="path" x2=".8" y2="1"><stop stop-color="#b7b3a1"/><stop offset="1" stop-color="#e3d9c4"/></linearGradient>
    <radialGradient id="skin" cx=".32" cy=".27" r=".8"><stop stop-color="#ffe2bc"/><stop offset=".48" stop-color="#edbb92"/><stop offset=".8" stop-color="#ce936d"/><stop offset="1" stop-color="#ad7052"/></radialGradient>
    <linearGradient id="arm" x2="0" y2="1"><stop stop-color="#efc29c"/><stop offset=".5" stop-color="#e8b18b"/><stop offset="1" stop-color="#bd7d5d"/></linearGradient>
    <linearGradient id="neck" x2="1" y2=".4"><stop stop-color="#bf805e"/><stop offset=".5" stop-color="#edbb92"/><stop offset="1" stop-color="#d89b74"/></linearGradient>
    <linearGradient id="hair" x2="1" y2=".5"><stop stop-color="#34281f"/><stop offset=".38" stop-color="#755039"/><stop offset=".63" stop-color="#4e3428"/><stop offset="1" stop-color="#2d2520"/></linearGradient>
    <linearGradient id="shirt" x2="1" y2=".6"><stop stop-color="#e1dfd4"/><stop offset=".35" stop-color="#fffdf2"/><stop offset=".65" stop-color="#f4f0e5"/><stop offset="1" stop-color="#c2c5bc"/></linearGradient>
    <linearGradient id="pants" x2="1" y2=".2"><stop stop-color="#234c52"/><stop offset=".35" stop-color="#47747a"/><stop offset=".7" stop-color="#335e65"/><stop offset="1" stop-color="#1b414a"/></linearGradient>
    <linearGradient id="paper" x2=".4" y2="1"><stop stop-color="#fffef5"/><stop offset="1" stop-color="#e7e5d9"/></linearGradient>
    <radialGradient id="vignette"><stop offset=".55" stop-color="#34331e" stop-opacity="0"/><stop offset="1" stop-color="#34331e" stop-opacity=".15"/></radialGradient>
    <filter id="shadow" x="-40%" y="-40%" width="180%" height="190%"><feDropShadow dx="1" dy="4" stdDeviation="4" flood-color="#182b22" flood-opacity=".27"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="1.2"/></filter>
    <filter id="grain"><feTurbulence baseFrequency=".8" numOctaves="3" stitchTiles="stitch" type="fractalNoise"/><feColorMatrix type="saturate" values="0"/><feComponentTransfer><feFuncA type="linear" slope=".065"/></feComponentTransfer></filter>
    <clipPath id="houseclip"><path d="M66 141L257 50L458 141V378H66Z"/></clipPath>
  </defs>
  <rect width="512" height="512" fill="url(#sky)"/>
  <g fill="#fff" opacity=".35" filter="url(#soft)">
    <ellipse cx="113" cy="49" rx="102" ry="18"/><ellipse cx="394" cy="82" rx="88" ry="17"/>
  </g>
  <g filter="url(#soft)">
    <path d="M7 366L22 77M488 363L475 46" stroke="#5f6650" stroke-width="17"/>
    ${foliage}
  </g>
  <path d="M0 379Q94 355 184 382T512 374V512H0" fill="url(#lawn)"/>
  <path d="M229 374L285 374 385 512H131Z" fill="url(#path)"/>
  <path d="M157 477L357 477M186 435L326 435M212 401L302 401" fill="none" stroke="#a8a696" opacity=".65"/>
  <g filter="url(#shadow)">
    <path d="M66 141L257 50L458 141V378H66Z" fill="url(#wall)"/>
    <g clip-path="url(#houseclip)">${siding}</g>
    <path d="M362 88V34H392V104" fill="#9e7760"/>
    <path d="M358 32H396V40H358" fill="#b1967c"/>
    <path d="M365 49H390M363 61H392M365 73H391M377 41V49M382 61V73" stroke="#c2aa8b" stroke-width="1.2"/>
    <path d="M37 145L255 34 484 145 468 154 255 55 54 155Z" fill="url(#roof)"/>
    <g fill="none" stroke="#a1a08c" stroke-opacity=".25">
      <path d="M73 127L255 41 443 127M105 112L255 43 409 112M137 97L255 43 378 97"/>
      <path d="M122 107L130 117M165 85L174 95M205 65L214 76M307 65L297 75M349 85L339 96M390 106L380 117"/>
    </g>
    <path d="M48 151L255 51 474 151" fill="none" stroke="#faf3d8" stroke-width="9"/>
    <path d="M59 157L255 63 463 157" fill="none" stroke="#8f793e" stroke-width="3" opacity=".4"/>
    <path d="M75 153V369M449 153V369" stroke="#f9efd3" stroke-width="12"/>
    <circle cx="256" cy="108" r="23" fill="#aa925a"/>
    <circle cx="256" cy="107" r="19" fill="url(#glass)" stroke="#fff7df" stroke-width="6"/>
    <path d="M238 107H274M256 89V126" stroke="#f9f3de" stroke-width="3"/>
    <rect x="94" y="180" width="91" height="121" fill="#b4954c"/>
    <rect x="99" y="178" width="83" height="117" fill="#f8f0db"/>
    <rect x="106" y="185" width="69" height="102" fill="url(#glass)"/>
    <path d="M109 188Q120 206 115 283H108ZM172 188Q158 213 165 283H173Z" fill="#eee7cf" opacity=".65"/>
    <path d="M140 184V289M105 234H175" stroke="#fbf4e0" stroke-width="5"/>
    <path d="M93 297H188" stroke="#fcf4da" stroke-width="8"/>
    <rect x="326" y="178" width="87" height="117" fill="#f8f0db"/>
    <rect x="333" y="185" width="73" height="102" fill="url(#glass)"/>
    <path d="M335 186Q351 219 342 287H334ZM404 186Q389 218 397 287H405" fill="#eee7cf" opacity=".7"/>
    <path d="M370 184V289M332 234H407" stroke="#faf2dc" stroke-width="5"/>
    <path d="M319 297H419" stroke="#fcf4da" stroke-width="8"/>
    <path d="M84 180H94V292H84ZM187 180H197V292H187ZM314 180H324V292H314ZM417 180H427V292H417Z" fill="#526953"/>
    <rect x="218" y="195" width="80" height="172" fill="#9c854b"/>
    <rect x="224" y="193" width="68" height="175" fill="url(#door)" stroke="#f7eed4" stroke-width="8"/>
    <rect x="236" y="207" width="44" height="57" rx="1" fill="#a3bbb1" stroke="#6a8270" stroke-width="4"/>
    <path d="M258 208V262M236 237H280" stroke="#d8decc" stroke-width="3"/>
    <rect x="237" y="280" width="43" height="64" fill="none" stroke="#7d9580" stroke-opacity=".5" stroke-width="3"/>
    <circle cx="282" cy="280" r="3" fill="#d2b670"/>
    <path d="M198 195L257 157 317 195Z" fill="#666a5c"/>
    <path d="M197 195L257 161 318 195" fill="none" stroke="#fff4da" stroke-width="7"/>
    <path d="M207 198V368M308 198V368" stroke="#f4e9cd" stroke-width="8"/>
    <path d="M194 369H319V380H194Z" fill="#b1af9d"/>
    <path d="M185 380H329V391H185" fill="#ceccba"/>
    <path d="M175 391H340V400H175" fill="#ddd8c3"/>
    <path d="M70 351H197M318 351H448" stroke="#e9dfc0" stroke-width="7"/>
    <g stroke="#e9dfc0" stroke-width="5">
      <path d="M82 353V378M105 353V378M128 353V378M151 353V378M174 353V378M332 353V378M355 353V378M378 353V378M401 353V378M424 353V378M444 353V378"/>
    </g>
    <path d="M67 379H192M320 379H453" stroke="#a7a18a" stroke-width="8"/>
    <path d="M199 215V233" stroke="#505847" stroke-width="3"/>
    <path d="M193 214H205L203 229H195Z" fill="#ffe8ab" stroke="#465044" stroke-width="2"/>
  </g>
  <g fill="#446b3e"><ellipse cx="61" cy="376" rx="55" ry="27"/><ellipse cx="113" cy="386" rx="48" ry="23"/><ellipse cx="414" cy="381" rx="59" ry="28"/><ellipse cx="477" cy="382" rx="42" ry="36"/></g>
  <g fill="#7c9450" opacity=".7"><ellipse cx="48" cy="362" rx="31" ry="12"/><ellipse cx="110" cy="375" rx="29" ry="13"/><ellipse cx="414" cy="365" rx="37" ry="12"/><ellipse cx="480" cy="363" rx="24" ry="14"/></g>
  ${flowers}${grass}
  <ellipse cx="260" cy="502" rx="78" ry="11" fill="#4b5441" opacity=".2" filter="url(#soft)"/>
  <!-- Hair behind the shoulders -->
  <path d="M222 282C202 263 205 222 219 208C233 192 262 192 280 204C300 217 300 244 297 264C296 282 305 298 298 318L218 321C205 308 213 293 222 282Z" fill="url(#hair)"/>
  <path d="M225 386Q216 408 221 446L226 499Q237 506 250 498L255 436 261 410 265 449 278 500Q291 505 300 496L293 438Q293 407 282 384Z" fill="url(#pants)"/>
  <path d="M231 403Q228 439 236 489M274 406Q281 441 288 489" fill="none" stroke="#709398" opacity=".27" stroke-width="3"/>
  <path d="M253 400L256 428M225 414L239 407M278 406L290 414" fill="none" stroke="#153e47" stroke-width="2" opacity=".6"/>
  <path d="M226 495L225 504Q223 511 235 511H251L250 496" fill="#b08c68"/>
  <path d="M279 496L277 505Q279 512 296 511L307 510Q310 506 299 495" fill="#ad8662"/>
  <path d="M227 504Q235 508 250 505M281 505L304 507" stroke="#e3c3a0" stroke-width="2" fill="none"/>
  <!-- Blouse and outstretched arms -->
  <path d="M231 290Q216 291 205 305L185 338 203 351 221 330 219 375 214 393Q249 406 292 391L287 345 298 351 319 334 300 306Q290 292 273 290Z" fill="url(#shirt)" filter="url(#shadow)"/>
  <path d="M191 331Q182 347 173 359L156 375Q151 380 155 387Q161 392 168 386L191 368 206 348Z" fill="url(#arm)"/>
  <path d="M311 331Q322 345 331 359L349 375Q354 382 348 387Q343 391 336 385L316 368 298 347Z" fill="url(#arm)"/>
  <path d="M188 331L204 342 201 352 182 341Z" fill="#f7f3e6"/>
  <path d="M300 341L314 330 322 340 305 353Z" fill="#e5e4d9"/>
  <path d="M239 273L237 294 251 311 270 294 267 274" fill="url(#neck)"/>
  <path d="M238 285Q253 298 269 283L269 275 239 272Z" fill="#9e684b" opacity=".2"/>
  <path d="M236 291L251 310 241 324 227 299ZM271 290L251 310 262 323 282 299Z" fill="#fffff7" stroke="#d8d7ca" stroke-width=".8"/>
  <path d="M251 312L254 394" stroke="#c6c8bc" stroke-width="1.5"/>
  <g fill="#d1caba"><circle cx="253" cy="334" r="1.5"/><circle cx="253" cy="357" r="1.5"/><circle cx="254" cy="379" r="1.5"/></g>
  <path d="M217 313Q211 328 217 343M227 346L222 380M279 343L285 384M224 384Q237 389 246 386M263 390L280 385" stroke="#a8afa7" stroke-width="1.5" opacity=".4" fill="none"/>
  <!-- Face -->
  <ellipse cx="222" cy="251" rx="5" ry="10" fill="#d99d75"/>
  <ellipse cx="282" cy="251" rx="5" ry="10" fill="#c78b66"/>
  <path d="M224 229Q224 211 248 209Q274 208 281 231L280 258Q276 278 262 286Q253 291 241 283Q225 273 223 253Z" fill="url(#skin)"/>
  <path d="M223 238Q217 222 231 211Q248 199 269 212Q275 216 281 234Q267 229 257 216Q243 231 223 235Z" fill="url(#hair)"/>
  <path d="M225 231Q239 225 253 212M218 247Q213 219 235 207M263 208Q289 219 286 255" fill="none" stroke="#b18a5b" stroke-opacity=".38" stroke-width="2"/>
  <path d="M216 255Q216 284 225 301M287 246Q284 279 294 304M214 270Q212 292 217 306" fill="none" stroke="#a4774c" stroke-opacity=".35" stroke-width="2"/>
  <path d="M231 242Q237 238 244 241M260 241Q267 237 274 242" stroke="#644635" stroke-width="2.2" stroke-linecap="round" fill="none"/>
  <path d="M230 248Q237 242 245 248Q237 252 230 248M259 248Q267 242 274 248Q266 252 259 248" fill="#f7ead9"/>
  <ellipse cx="238" cy="247" rx="3.1" ry="3.4" fill="#5c6c55"/><ellipse cx="266" cy="247" rx="3.1" ry="3.4" fill="#5c6c55"/>
  <ellipse cx="238.4" cy="247.3" rx="1.6" ry="2.4" fill="#2d2d25"/><ellipse cx="265.7" cy="247.3" rx="1.6" ry="2.4" fill="#2d2d25"/>
  <circle cx="239" cy="246" r="1" fill="#fff"/><circle cx="267" cy="246" r=".9" fill="#fff"/>
  <path d="M230 248Q236 243 245 248M259 248Q267 243 274 248" stroke="#6a4939" stroke-width="1" fill="none"/>
  <path d="M251 245Q250 253 247 258Q251 261 256 258" stroke="#b77a58" stroke-width="1" fill="none"/>
  <path d="M253 247L255 255" stroke="#ffe3bd" stroke-width="2" stroke-linecap="round"/>
  <ellipse cx="234" cy="259" rx="8" ry="4" fill="#d77f70" opacity=".18"/>
  <ellipse cx="270" cy="259" rx="8" ry="4" fill="#d77f70" opacity=".18"/>
  <path d="M238 265Q252 271 267 264Q261 279 252 279Q243 278 238 265Z" fill="#9a5143"/>
  <path d="M240 266Q252 270 265 266L262 271Q252 275 243 271Z" fill="#fff9e9"/>
  <path d="M244 276Q252 280 261 274" stroke="#e09886" stroke-width="2" fill="none"/>
  <path d="M235 260L232 265M271 260L274 264" stroke="#c28b69" stroke-width=".8" fill="none"/>
  <ellipse cx="252" cy="283" rx="5" ry="1.6" fill="#f5d0a7" opacity=".65"/>
  <circle cx="222" cy="259" r="2.1" fill="#f5d894"/><circle cx="282" cy="259" r="2.1" fill="#ebcc7e"/>
  <!-- Wooden sign handles -->
  <g filter="url(#shadow)">
    <path d="M139 342L150 341 166 413 158 415Z" fill="#b28a53"/>
    <path d="M141 345L144 344 161 411 159 412Z" fill="#e0bf85"/>
    <path d="M352 337L362 339 347 413 338 411Z" fill="#b18b56"/>
    <path d="M355 341L359 342 344 409 341 409Z" fill="#ddbd88"/>
  </g>
  <!-- Hands wrapping the stakes -->
  <path d="M154 373Q149 367 147 371Q145 374 151 382L153 391Q155 395 160 394L168 389Q171 386 166 381L162 375Q158 372 154 373Z" fill="url(#skin)"/>
  <path d="M149 377L158 384M153 382L161 388M157 389L164 390" fill="none" stroke="#b88060" stroke-width="1" stroke-linecap="round"/>
  <path d="M349 373Q355 367 357 372Q358 376 351 383L350 391Q347 395 342 392L336 388Q333 384 339 379Q342 373 349 373Z" fill="url(#skin)"/>
  <path d="M354 378L345 384M351 383L342 388M347 390L340 389" fill="none" stroke="#b88060" stroke-width="1" stroke-linecap="round"/>
  <!-- Signs are deliberately clean and clearly legible -->
  <g transform="rotate(-8 116 321)" filter="url(#shadow)">
    <rect x="44" y="280" width="145" height="81" rx="2" fill="#b6b4a2"/>
    <rect x="43" y="278" width="145" height="81" rx="2" fill="url(#paper)"/>
    <rect x="49" y="284" width="133" height="69" rx="1" fill="none" stroke="#476c60" stroke-width="2"/>
    <text x="115.5" y="333" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="43" font-weight="800" letter-spacing="1" fill="#294f46">BUY</text>
    <circle cx="115" cy="350" r="1.5" fill="#b6b4a6"/>
  </g>
  <g transform="rotate(7 396 320)" filter="url(#shadow)">
    <rect x="325" y="281" width="146" height="81" rx="2" fill="#b6b4a2"/>
    <rect x="324" y="279" width="146" height="81" rx="2" fill="url(#paper)"/>
    <rect x="330" y="285" width="134" height="69" rx="1" fill="none" stroke="#476c60" stroke-width="2"/>
    <text x="397" y="333" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-size="37" font-weight="800" letter-spacing=".3" fill="#294f46">RENT</text>
    <circle cx="397" cy="350" r="1.5" fill="#b6b4a6"/>
  </g>
  <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
  <rect width="512" height="512" filter="url(#grain)" opacity=".6" style="mix-blend-mode:multiply" pointer-events="none"/>
  `;
  stage.appendChild(svg);
}