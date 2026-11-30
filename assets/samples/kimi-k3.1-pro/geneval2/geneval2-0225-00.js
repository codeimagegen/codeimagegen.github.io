async function render(stage) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Two dogs and a pink pig sitting in front of a large chocolate chip cookie");
  svg.style.display = "block";
  svg.style.width = "100%";
  svg.style.height = "100%";

  const cookiePath = "M255 64C279 59 298 72 316 76C338 72 355 89 369 105C390 112 398 132 397 153C409 173 402 194 404 214C402 237 390 252 385 271C374 290 351 295 336 309C314 317 294 330 271 327C250 337 228 327 208 326C184 320 173 301 153 292C138 275 121 261 120 239C108 219 116 198 111 177C116 155 128 138 136 119C152 103 171 94 190 80C211 78 233 62 255 64Z";
  const goldBody = "M108 280C86 299 76 337 77 379C69 407 73 441 95 455C117 469 160 464 179 447C193 426 188 385 182 351C181 315 159 287 144 279Z";
  const goldHead = "M94 185C110 168 145 166 164 183C180 198 179 226 174 251C169 278 151 296 127 297C101 297 83 278 79 251C75 225 77 201 94 185Z";
  const darkBody = "M351 284C330 309 324 355 330 405C325 433 339 457 367 463L423 462C446 452 450 426 443 396C447 351 434 309 413 285Z";
  const darkHead = "M350 183C369 165 406 167 424 188C440 207 438 242 429 267C419 291 400 303 378 299C353 296 336 275 334 246C331 220 335 197 350 183Z";
  const pigHead = "M212 290C232 272 283 269 307 288C327 304 333 337 326 365C320 395 293 413 259 414C224 414 197 398 188 369C180 340 190 309 212 290Z";

  let seed = 73129;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  let pores = "";
  for (let i = 0; i < 230; i++) {
    const x = 108 + rnd() * 300;
    const y = 60 + rnd() * 274;
    const r = 0.35 + rnd() * 1.55;
    pores += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(2)}" fill="${rnd() > .46 ? "#7f451f" : "#f7cf82"}" opacity="${(.1 + rnd() * .28).toFixed(2)}"/>`;
  }

  function fur(x, y, w, h, count, colors, opacity = .25) {
    let out = "";
    for (let i = 0; i < count; i++) {
      const px = x + rnd() * w;
      const py = y + rnd() * h;
      const len = 1.5 + rnd() * 4.5;
      const bend = (rnd() - .5) * 1.8;
      out += `<path d="M${px.toFixed(1)} ${py.toFixed(1)}q${bend.toFixed(1)} ${(len * .45).toFixed(1)} ${(bend * .35).toFixed(1)} ${len.toFixed(1)}" fill="none" stroke="${colors[Math.floor(rnd() * colors.length)]}" stroke-width="${(.35 + rnd() * .55).toFixed(2)}" opacity="${(opacity * (.45 + rnd() * .55)).toFixed(2)}" stroke-linecap="round"/>`;
    }
    return out;
  }

  const chips = [
    [199, 99, 1.05, -16], [266, 91, .88, 20], [329, 118, 1.18, -8],
    [158, 143, .82, 30], [231, 145, 1.22, 8], [302, 164, .92, -24],
    [365, 177, 1.08, 13], [139, 207, .83, -11], [199, 211, 1.08, 27],
    [274, 218, .94, -20], [343, 242, 1.15, 11], [177, 273, .91, -28],
    [245, 280, .82, 17], [303, 285, 1.02, -8], [381, 137, .54, 25],
    [286, 126, .48, 0], [217, 248, .48, 17], [354, 95, .48, -15]
  ].map(([x, y, s, r]) => `
    <g transform="translate(${x} ${y}) rotate(${r}) scale(${s})">
      <path d="M-10-7L-2-11L8-7L11 2L5 10L-6 8L-12 1Z" fill="url(#chip)" stroke="#5c301d" stroke-width=".7"/>
      <path d="M-7-5L-2-8L5-6" fill="none" stroke="#b47750" stroke-width="1.3" opacity=".55" stroke-linecap="round"/>
      <path d="M7-4L8 1L5 4" fill="none" stroke="#3e2118" stroke-width="1" opacity=".5"/>
    </g>`).join("");

  svg.innerHTML = `
    <title>Two dogs and a pig in front of a chocolate chip cookie</title>
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="0.85" y2="1">
        <stop stop-color="#f4e5ce"/><stop offset=".52" stop-color="#dfc7a7"/><stop offset="1" stop-color="#b89473"/>
      </linearGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop stop-color="#a47755"/><stop offset=".45" stop-color="#855b41"/><stop offset="1" stop-color="#553a30"/>
      </linearGradient>
      <radialGradient id="cookie" cx="34%" cy="23%" r="79%">
        <stop stop-color="#f7cf7d"/><stop offset=".36" stop-color="#dda556"/><stop offset=".76" stop-color="#bd7837"/><stop offset="1" stop-color="#8d4d26"/>
      </radialGradient>
      <linearGradient id="chip" x1=".2" y1="0" x2=".8" y2="1">
        <stop stop-color="#865039"/><stop offset=".35" stop-color="#59301f"/><stop offset="1" stop-color="#2e1a16"/>
      </linearGradient>
      <radialGradient id="gold" cx="34%" cy="20%" r="82%">
        <stop stop-color="#f4cc82"/><stop offset=".38" stop-color="#dca557"/><stop offset=".76" stop-color="#b87837"/><stop offset="1" stop-color="#82502c"/>
      </radialGradient>
      <linearGradient id="goldEar" x1=".15" y1="0" x2=".85" y2="1">
        <stop stop-color="#c98c46"/><stop offset=".5" stop-color="#a56834"/><stop offset="1" stop-color="#70442a"/>
      </linearGradient>
      <radialGradient id="cream" cx="38%" cy="24%" r="85%">
        <stop stop-color="#fff0c9"/><stop offset=".55" stop-color="#e9c58b"/><stop offset="1" stop-color="#bd884f"/>
      </radialGradient>
      <radialGradient id="darkFur" cx="31%" cy="19%" r="88%">
        <stop stop-color="#5b5b58"/><stop offset=".3" stop-color="#353735"/><stop offset=".72" stop-color="#1c201f"/><stop offset="1" stop-color="#101413"/>
      </radialGradient>
      <linearGradient id="darkEar" x1="0" y1="0" x2="1" y2="1">
        <stop stop-color="#424542"/><stop offset=".55" stop-color="#202422"/><stop offset="1" stop-color="#101312"/>
      </linearGradient>
      <radialGradient id="whiteFur" cx="35%" cy="20%" r="90%">
        <stop stop-color="#fffdf1"/><stop offset=".48" stop-color="#e8e4d6"/><stop offset="1" stop-color="#aaa99f"/>
      </radialGradient>
      <radialGradient id="pigSkin" cx="34%" cy="21%" r="86%">
        <stop stop-color="#ffd8d1"/><stop offset=".4" stop-color="#efa9a5"/><stop offset=".76" stop-color="#d68486"/><stop offset="1" stop-color="#aa626b"/>
      </radialGradient>
      <linearGradient id="pigEar" x1=".2" y1="0" x2=".8" y2="1">
        <stop stop-color="#f5b7b1"/><stop offset=".55" stop-color="#dc8c90"/><stop offset="1" stop-color="#a75f6b"/>
      </linearGradient>
      <radialGradient id="snout" cx="38%" cy="28%" r="76%">
        <stop stop-color="#ffd8d0"/><stop offset=".52" stop-color="#e99b9b"/><stop offset="1" stop-color="#bd6f7b"/>
      </radialGradient>
      <radialGradient id="nose" cx="32%" cy="20%" r="80%">
        <stop stop-color="#66615b"/><stop offset=".24" stop-color="#353331"/><stop offset=".75" stop-color="#171817"/><stop offset="1" stop-color="#090a09"/>
      </radialGradient>
      <radialGradient id="brownEye" cx="35%" cy="28%" r="70%">
        <stop stop-color="#b47b3c"/><stop offset=".45" stop-color="#69411f"/><stop offset="1" stop-color="#17130f"/>
      </radialGradient>
      <radialGradient id="vignette" cx="50%" cy="43%" r="72%">
        <stop offset=".52" stop-color="#26160e" stop-opacity="0"/><stop offset="1" stop-color="#26160e" stop-opacity=".37"/>
      </radialGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="7" stdDeviation="7" flood-color="#321c15" flood-opacity=".34"/>
      </filter>
      <filter id="smallShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-color="#351c16" flood-opacity=".3"/>
      </filter>
      <filter id="blur12"><feGaussianBlur stdDeviation="12"/></filter>
      <filter id="blur4"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".78" numOctaves="3" seed="12"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="cookieClip"><path d="${cookiePath}"/></clipPath>
      <clipPath id="goldBodyClip"><path d="${goldBody}"/></clipPath>
      <clipPath id="goldHeadClip"><path d="${goldHead}"/></clipPath>
      <clipPath id="darkBodyClip"><path d="${darkBody}"/></clipPath>
      <clipPath id="darkHeadClip"><path d="${darkHead}"/></clipPath>
      <clipPath id="pigHeadClip"><path d="${pigHead}"/></clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <g opacity=".34" filter="url(#blur12)">
      <circle cx="66" cy="86" r="52" fill="#fff8df"/>
      <circle cx="443" cy="104" r="44" fill="#f8e2b9"/>
      <circle cx="454" cy="279" r="34" fill="#8c674e"/>
      <circle cx="51" cy="285" r="28" fill="#fff0cf"/>
    </g>
    <path d="M0 337C135 327 356 329 512 340V512H0Z" fill="url(#floor)"/>
    <path d="M0 342C161 332 359 334 512 344" fill="none" stroke="#e5c39c" stroke-width="3" opacity=".25"/>
    <g opacity=".13" stroke="#e0b383" fill="none">
      <path d="M0 400C131 390 359 391 512 403"/>
      <path d="M0 459C151 447 363 451 512 464"/>
      <path d="M92 337L54 512M223 334L208 512M376 336L402 512"/>
    </g>
    <ellipse cx="258" cy="458" rx="218" ry="31" fill="#281a17" opacity=".35" filter="url(#blur12)"/>

    <g filter="url(#shadow)">
      <path d="${cookiePath}" fill="#75401f" transform="translate(0 5)" opacity=".72"/>
      <path d="${cookiePath}" fill="url(#cookie)" stroke="#9b5a2c" stroke-width="2.2"/>
      <g clip-path="url(#cookieClip)">
        <path d="M123 156C159 87 242 58 315 82C240 78 173 113 137 178Z" fill="#ffe3a0" opacity=".24"/>
        <path d="M384 153C400 214 369 279 314 310C359 268 374 211 363 163Z" fill="#713a20" opacity=".17"/>
        ${pores}
        ${chips}
        <g fill="none" stroke="#935526" stroke-linecap="round" opacity=".53">
          <path d="M177 108l10 9l-4 11l12 8" stroke-width="1.8"/>
          <path d="M277 107l-8 13l5 9l-11 11" stroke-width="1.5"/>
          <path d="M328 191l-13 7l2 12l-12 8" stroke-width="1.8"/>
          <path d="M158 232l14-5l8 9l12-4" stroke-width="1.5"/>
          <path d="M235 183l9 9l-4 13" stroke-width="1.4"/>
          <path d="M282 257l10 8l-5 10" stroke-width="1.5"/>
        </g>
        <g fill="none" stroke="#ffe0a0" stroke-width="1" opacity=".4">
          <path d="M178 106l10 9M276 105l-8 13M327 189l-13 7M157 230l14-5"/>
        </g>
      </g>
      <path d="M151 119C180 85 220 72 252 69" fill="none" stroke="#ffe7ac" stroke-width="3" opacity=".43" stroke-linecap="round"/>
    </g>

    <ellipse cx="126" cy="456" rx="71" ry="17" fill="#291c17" opacity=".38" filter="url(#blur4)"/>
    <ellipse cx="390" cy="457" rx="70" ry="17" fill="#211917" opacity=".4" filter="url(#blur4)"/>

    <g id="golden-dog">
      <path d="M94 355C64 340 44 350 46 370C47 388 65 398 80 387C90 379 84 367 74 370C65 373 69 382 75 380" fill="none" stroke="#a66d36" stroke-width="17" stroke-linecap="round"/>
      <path d="M91 352C65 343 51 351 51 363" fill="none" stroke="#e0ad61" stroke-width="5" opacity=".55" stroke-linecap="round"/>
      <path d="${goldBody}" fill="url(#gold)" filter="url(#smallShadow)"/>
      <g clip-path="url(#goldBodyClip)">${fur(73, 280, 116, 183, 150, ["#f7d58f", "#8b562f", "#d39a50"], .34)}</g>
      <path d="M111 288C102 319 108 347 124 365C139 348 151 318 144 285Z" fill="url(#cream)" opacity=".82"/>
      <path d="M80 377C65 399 70 437 92 450C104 455 116 445 111 430C104 411 106 391 112 374Z" fill="#a66c35" opacity=".75"/>
      <path d="M99 351C94 385 94 424 99 450C103 462 124 463 130 453C132 423 128 384 130 353Z" fill="url(#gold)"/>
      <path d="M139 350C137 387 139 426 143 452C149 463 170 461 174 450C174 419 166 380 165 348Z" fill="url(#gold)"/>
      <path d="M96 447C102 441 122 441 130 450C132 459 123 464 110 463C98 463 92 457 96 447Z" fill="#d9a45f"/>
      <path d="M141 448C149 441 167 442 174 450C176 458 167 463 155 462C144 462 138 457 141 448Z" fill="#c68e4c"/>
      <g stroke="#835632" stroke-width="1" opacity=".58" stroke-linecap="round">
        <path d="M106 451l-1 7M114 450v9M122 451l1 6M150 451l-1 7M158 450v8M166 451l1 6"/>
      </g>

      <path d="M101 190C78 178 58 196 60 226C60 254 73 284 90 287C105 278 110 250 111 220Z" fill="url(#goldEar)" filter="url(#smallShadow)"/>
      <path d="M157 187C181 183 195 207 188 238C183 263 169 287 153 281C145 262 147 230 143 208Z" fill="url(#goldEar)" filter="url(#smallShadow)"/>
      <path d="M76 203C66 221 73 254 87 269" fill="none" stroke="#e1a65c" stroke-width="4" opacity=".35" stroke-linecap="round"/>
      <path d="M174 203C183 222 173 253 161 267" fill="none" stroke="#e2a85f" stroke-width="3" opacity=".28" stroke-linecap="round"/>
      <path d="${goldHead}" fill="url(#gold)" filter="url(#smallShadow)"/>
      <g clip-path="url(#goldHeadClip)">${fur(77, 169, 102, 129, 130, ["#ffe0a0", "#9b6233", "#e8b76c"], .32)}</g>
      <path d="M105 180C119 174 139 174 151 181C139 183 131 197 127 215C122 196 115 185 105 180Z" fill="#f8d38d" opacity=".35"/>
      <path d="M83 237C87 261 99 277 111 282C97 283 83 268 79 250Z" fill="#87552e" opacity=".18"/>
      <path d="M169 231C170 253 159 277 145 285C161 281 172 266 175 248Z" fill="#77492a" opacity=".2"/>

      <path d="M91 218C98 211 109 211 116 218" fill="none" stroke="#9b6837" stroke-width="3" stroke-linecap="round"/>
      <path d="M138 216C145 209 156 210 162 217" fill="none" stroke="#966233" stroke-width="3" stroke-linecap="round"/>
      <ellipse cx="104" cy="228" rx="8.7" ry="9.8" fill="#2b2118"/>
      <ellipse cx="150" cy="227" rx="8.7" ry="9.8" fill="#2b2118"/>
      <ellipse cx="104" cy="229" rx="5.4" ry="6.6" fill="url(#brownEye)"/>
      <ellipse cx="150" cy="228" rx="5.4" ry="6.6" fill="url(#brownEye)"/>
      <ellipse cx="104" cy="230" rx="2.8" ry="4.8" fill="#0c0d0b"/>
      <ellipse cx="150" cy="229" rx="2.8" ry="4.8" fill="#0c0d0b"/>
      <circle cx="101" cy="224" r="2.4" fill="#fffbe8"/>
      <circle cx="147" cy="223" r="2.4" fill="#fffbe8"/>
      <circle cx="107" cy="232" r=".8" fill="#e9c891"/>
      <circle cx="153" cy="231" r=".8" fill="#e9c891"/>

      <path d="M91 254C96 240 111 238 126 248C139 238 157 241 163 255C169 272 151 287 128 287C103 288 85 273 91 254Z" fill="url(#cream)"/>
      <path d="M106 248C112 241 140 241 147 249C149 256 141 264 127 265C114 264 105 257 106 248Z" fill="#c89961" opacity=".28"/>
      <path d="M112 247C117 242 137 242 142 247C145 252 139 261 127 262C116 261 109 253 112 247Z" fill="url(#nose)"/>
      <ellipse cx="120" cy="248" rx="4.5" ry="2" fill="#aaa39a" opacity=".45"/>
      <path d="M127 261V270M127 270C119 278 108 275 105 270M127 270C135 278 147 275 150 269" fill="none" stroke="#6c4730" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M116 278C121 281 133 281 138 277C137 288 132 292 127 292C121 292 117 287 116 278Z" fill="#7b403d"/>
      <path d="M120 280C124 282 132 282 135 280C134 287 131 289 127 289C124 289 121 286 120 280Z" fill="#d88c85"/>
      <g fill="#755037" opacity=".65">
        <circle cx="101" cy="260" r="1"/><circle cx="106" cy="265" r=".9"/><circle cx="99" cy="267" r=".8"/>
        <circle cx="153" cy="260" r="1"/><circle cx="148" cy="265" r=".9"/><circle cx="156" cy="267" r=".8"/>
      </g>
      <g stroke="#f4d9a4" stroke-width=".8" opacity=".52" stroke-linecap="round">
        <path d="M104 265L84 262M105 269L85 271M149 264L168 260M149 269L169 271"/>
      </g>
    </g>

    <g id="dark-dog">
      <path d="M432 354C458 346 476 359 471 379C468 393 454 399 443 391" fill="none" stroke="#1b201e" stroke-width="18" stroke-linecap="round"/>
      <path d="M460 389C468 387 472 382 472 376" fill="none" stroke="#e5e2d5" stroke-width="12" stroke-linecap="round"/>
      <path d="${darkBody}" fill="url(#darkFur)" filter="url(#smallShadow)"/>
      <g clip-path="url(#darkBodyClip)">${fur(327, 284, 120, 179, 155, ["#777872", "#090d0c", "#444844"], .33)}</g>
      <path d="M365 286C354 318 355 349 367 374C363 397 369 421 385 440C401 419 406 397 400 374C414 343 411 313 402 286C391 299 377 300 365 286Z" fill="url(#whiteFur)"/>
      <path d="M337 377C324 404 332 443 353 454C366 457 374 445 366 431C356 412 357 391 361 374Z" fill="#171c1a"/>
      <path d="M345 351C340 387 341 426 347 451C354 462 373 462 379 451C379 420 373 383 375 351Z" fill="url(#darkFur)"/>
      <path d="M397 350C397 387 398 427 402 452C409 463 429 460 433 449C431 417 425 380 423 347Z" fill="url(#darkFur)"/>
      <path d="M345 443C352 438 371 439 378 449C381 458 372 464 359 463C347 463 341 455 345 443Z" fill="url(#whiteFur)"/>
      <path d="M401 444C408 438 426 439 433 449C435 457 427 462 415 462C403 462 397 455 401 444Z" fill="url(#whiteFur)"/>
      <g stroke="#77786f" stroke-width="1" opacity=".65">
        <path d="M353 450v8M361 449v10M369 450v8M409 450v8M417 449v9M425 450v7"/>
      </g>

      <path d="M354 202L339 157C335 143 341 137 351 145C362 153 371 166 380 183L373 216Z" fill="url(#darkEar)" filter="url(#smallShadow)"/>
      <path d="M399 183L424 149C434 136 441 140 438 156L430 207L413 220Z" fill="url(#darkEar)" filter="url(#smallShadow)"/>
      <path d="M346 154L353 187L365 181C358 168 352 159 346 154Z" fill="#79665d" opacity=".48"/>
      <path d="M430 153L421 187L410 182C417 169 424 158 430 153Z" fill="#79665d" opacity=".42"/>
      <path d="${darkHead}" fill="url(#darkFur)" filter="url(#smallShadow)"/>
      <g clip-path="url(#darkHeadClip)">${fur(332, 168, 107, 133, 135, ["#747670", "#080c0b", "#414541"], .34)}</g>
      <path d="M379 172C389 170 399 174 404 179C394 194 395 208 400 223C396 238 394 250 397 264C388 272 374 271 366 264C372 249 371 235 368 222C376 206 375 190 379 172Z" fill="url(#whiteFur)"/>
      <path d="M341 244C346 266 357 281 370 288C360 286 348 280 341 269Z" fill="#090d0c" opacity=".35"/>
      <path d="M426 239C426 262 414 282 401 290C416 285 427 273 431 257Z" fill="#080b0a" opacity=".4"/>

      <path d="M345 216C352 209 364 209 371 217" fill="none" stroke="#111513" stroke-width="4" stroke-linecap="round"/>
      <path d="M398 216C405 208 417 209 423 217" fill="none" stroke="#111513" stroke-width="4" stroke-linecap="round"/>
      <ellipse cx="359" cy="228" rx="8.5" ry="9.5" fill="#10120f"/>
      <ellipse cx="409" cy="228" rx="8.5" ry="9.5" fill="#10120f"/>
      <ellipse cx="359" cy="228" rx="5.6" ry="6.8" fill="url(#brownEye)"/>
      <ellipse cx="409" cy="228" rx="5.6" ry="6.8" fill="url(#brownEye)"/>
      <ellipse cx="359" cy="229" rx="2.8" ry="5" fill="#080a08"/>
      <ellipse cx="409" cy="229" rx="2.8" ry="5" fill="#080a08"/>
      <circle cx="356" cy="224" r="2.4" fill="#fffde9"/>
      <circle cx="406" cy="224" r="2.4" fill="#fffde9"/>
      <circle cx="362" cy="231" r=".8" fill="#e7c489"/>
      <circle cx="412" cy="231" r=".8" fill="#e7c489"/>

      <path d="M348 255C354 242 369 241 383 250C397 240 416 243 421 257C426 274 408 289 385 289C361 289 342 274 348 255Z" fill="url(#whiteFur)"/>
      <path d="M367 249C373 243 396 243 402 249C405 256 397 264 384 264C372 263 365 256 367 249Z" fill="url(#nose)"/>
      <ellipse cx="376" cy="249" rx="4.4" ry="1.9" fill="#b5b0a7" opacity=".45"/>
      <path d="M384 264V272M384 272C377 279 365 277 362 271M384 272C392 279 404 277 407 270" fill="none" stroke="#59534b" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M373 281C380 284 390 284 397 280C395 289 391 293 385 293C379 293 375 289 373 281Z" fill="#744342"/>
      <path d="M378 283C382 285 390 285 393 283C392 289 389 291 385 291C381 291 379 288 378 283Z" fill="#ce8783"/>
      <g fill="#777168" opacity=".62">
        <circle cx="358" cy="261" r=".9"/><circle cx="363" cy="266" r=".9"/><circle cx="411" cy="261" r=".9"/><circle cx="406" cy="266" r=".9"/>
      </g>
      <g stroke="#f4f0df" stroke-width=".75" opacity=".55">
        <path d="M361 265L343 262M362 270L344 272M406 265L425 261M406 270L424 272"/>
      </g>
    </g>

    <ellipse cx="259" cy="460" rx="91" ry="20" fill="#2d1b1b" opacity=".42" filter="url(#blur4)"/>
    <g id="pig">
      <path d="M323 376C345 365 354 381 344 391C335 400 326 389 333 383C340 378 346 387 340 391" fill="none" stroke="#c4777e" stroke-width="7" stroke-linecap="round"/>
      <path d="M199 349C181 372 180 417 197 444C216 470 302 471 324 445C341 422 338 378 320 351C294 331 224 330 199 349Z" fill="url(#pigSkin)" filter="url(#smallShadow)"/>
      <path d="M191 387C180 412 188 445 207 454C220 459 229 449 222 435C214 417 215 399 221 382Z" fill="#c77b80" opacity=".68"/>
      <path d="M325 385C339 410 331 443 314 454C301 460 291 449 298 434C306 416 304 397 298 382Z" fill="#b96f78" opacity=".55"/>
      <path d="M207 402C204 422 205 448 210 459C216 469 237 469 243 459C245 440 241 419 242 400Z" fill="url(#pigSkin)"/>
      <path d="M276 400C276 421 274 442 278 460C284 470 305 469 310 458C313 438 307 417 309 400Z" fill="url(#pigSkin)"/>
      <path d="M209 454C217 450 235 451 242 458L240 466C231 470 218 469 211 465Z" fill="#885966"/>
      <path d="M278 457C286 451 302 451 310 457L308 465C299 470 286 469 279 465Z" fill="#805461"/>
      <path d="M226 454L226 467M294 454L294 467" stroke="#5e414e" stroke-width="1.5" opacity=".8"/>
      <path d="M215 405C216 423 217 440 219 449M285 405C285 424 286 441 288 450" fill="none" stroke="#ffd3cc" stroke-width="2" opacity=".3" stroke-linecap="round"/>

      <path d="M215 308C196 308 179 288 184 267C185 261 190 260 196 263C213 268 225 281 229 296Z" fill="url(#pigEar)" filter="url(#smallShadow)"/>
      <path d="M294 296C302 277 321 261 334 264C342 266 339 280 334 290C327 304 316 313 305 314Z" fill="url(#pigEar)" filter="url(#smallShadow)"/>
      <path d="M192 270C204 274 216 286 218 298C205 294 196 284 192 270Z" fill="#b76d7b" opacity=".68"/>
      <path d="M330 271C325 287 317 296 306 301C309 286 319 276 330 271Z" fill="#ac6472" opacity=".66"/>
      <path d="M188 267C198 265 211 275 217 283" fill="none" stroke="#ffd4cc" stroke-width="2.5" opacity=".48" stroke-linecap="round"/>
      <path d="M331 267C320 269 312 277 307 284" fill="none" stroke="#ffd2ca" stroke-width="2.3" opacity=".4" stroke-linecap="round"/>

      <path d="${pigHead}" fill="url(#pigSkin)" filter="url(#smallShadow)"/>
      <g clip-path="url(#pigHeadClip)">${fur(184, 275, 146, 139, 90, ["#ffe2da", "#b76e78", "#f3b2ad"], .19)}</g>
      <path d="M207 300C226 280 265 277 287 283C251 284 220 303 200 333C199 319 201 309 207 300Z" fill="#ffe6dd" opacity=".28"/>
      <path d="M189 348C190 379 210 400 235 408C210 405 192 391 186 370Z" fill="#a85f6c" opacity=".16"/>
      <path d="M326 340C331 368 312 397 287 407C310 399 324 385 329 363Z" fill="#9f5c69" opacity=".18"/>
      <ellipse cx="213" cy="354" rx="22" ry="27" fill="#ed9b9d" opacity=".18"/>
      <ellipse cx="306" cy="353" rx="20" ry="27" fill="#c97680" opacity=".15"/>

      <path d="M208 316C215 309 227 309 234 316" fill="none" stroke="#b9757b" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M282 315C289 308 301 309 307 317" fill="none" stroke="#ad6b75" stroke-width="2.4" stroke-linecap="round"/>
      <ellipse cx="222" cy="327" rx="7.8" ry="9" fill="#493337"/>
      <ellipse cx="294" cy="327" rx="7.8" ry="9" fill="#493337"/>
      <ellipse cx="222" cy="328" rx="4.3" ry="6.2" fill="#211c1d"/>
      <ellipse cx="294" cy="328" rx="4.3" ry="6.2" fill="#211c1d"/>
      <circle cx="219.5" cy="323.5" r="2.2" fill="#fff8eb"/>
      <circle cx="291.5" cy="323.5" r="2.2" fill="#fff8eb"/>
      <circle cx="224" cy="331" r=".75" fill="#e9b4ac"/>
      <circle cx="296" cy="331" r=".75" fill="#e9b4ac"/>

      <ellipse cx="258" cy="365" rx="51" ry="35" fill="#aa626e" opacity=".22" transform="translate(0 3)"/>
      <ellipse cx="258" cy="361" rx="50" ry="34" fill="url(#snout)" stroke="#c47c83" stroke-width="1"/>
      <ellipse cx="247" cy="349" rx="25" ry="10" fill="#ffe0d6" opacity=".24"/>
      <ellipse cx="240" cy="361" rx="7.2" ry="10" fill="#9e5b69" transform="rotate(-9 240 361)"/>
      <ellipse cx="276" cy="361" rx="7.2" ry="10" fill="#9e5b69" transform="rotate(9 276 361)"/>
      <ellipse cx="239" cy="358" rx="3.2" ry="5.5" fill="#734551" opacity=".72"/>
      <ellipse cx="277" cy="358" rx="3.2" ry="5.5" fill="#734551" opacity=".72"/>
      <path d="M240 389C250 396 268 396 278 388" fill="none" stroke="#a7616c" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M250 397C255 399 263 399 268 397" fill="none" stroke="#f4b1ad" stroke-width="1" opacity=".55" stroke-linecap="round"/>
      <g fill="#b66f78" opacity=".46">
        <circle cx="204" cy="363" r="1"/><circle cx="209" cy="369" r=".85"/><circle cx="313" cy="363" r="1"/><circle cx="308" cy="369" r=".85"/>
      </g>
      <g fill="none" stroke="#ffe0d6" stroke-width=".75" opacity=".45" stroke-linecap="round">
        <path d="M207 369L191 367M209 373L193 377M309 369L325 366M308 374L324 378"/>
      </g>
      <g stroke="#ffe4dc" stroke-width=".8" opacity=".43" stroke-linecap="round">
        <path d="M229 287l-2-7M237 284l-1-8M246 282v-7M286 285l2-7"/>
      </g>
    </g>

    <path d="M52 478C172 487 349 488 467 477" fill="none" stroke="#e1b58a" stroke-width="1" opacity=".09"/>
    <rect width="512" height="512" fill="url(#vignette)" pointer-events="none"/>
    <rect width="512" height="512" filter="url(#grain)" opacity=".045" style="mix-blend-mode:soft-light" pointer-events="none"/>
  `;

  stage.replaceChildren(svg);
  return svg;
}