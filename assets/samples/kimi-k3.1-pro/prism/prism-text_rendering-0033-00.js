async function render(stage) {
  stage.replaceChildren();
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "#e7e5df";

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" style="display:block;width:100%;height:100%">
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f3f1eb"/>
        <stop offset=".48" stop-color="#e4e2dc"/>
        <stop offset="1" stop-color="#c9c9c5"/>
      </linearGradient>
      <radialGradient id="studioLight" cx="24%" cy="14%" r="82%">
        <stop offset="0" stop-color="#fff" stop-opacity=".72"/>
        <stop offset=".58" stop-color="#fff" stop-opacity=".08"/>
        <stop offset="1" stop-color="#5d6163" stop-opacity=".13"/>
      </radialGradient>
      <linearGradient id="floor" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dad9d4"/>
        <stop offset="1" stop-color="#bcbdb9"/>
      </linearGradient>
      <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2=".25">
        <stop offset="0" stop-color="#202224"/>
        <stop offset=".18" stop-color="#101214"/>
        <stop offset=".66" stop-color="#07090a"/>
        <stop offset="1" stop-color="#17191a"/>
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#080a0b"/>
        <stop offset=".55" stop-color="#242627"/>
        <stop offset="1" stop-color="#101112"/>
      </linearGradient>
      <linearGradient id="boxTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#37393a"/>
        <stop offset="1" stop-color="#121415"/>
      </linearGradient>
      <radialGradient id="headBlack" cx="27%" cy="18%" r="88%">
        <stop offset="0" stop-color="#55595b"/>
        <stop offset=".16" stop-color="#303436"/>
        <stop offset=".39" stop-color="#141719"/>
        <stop offset=".72" stop-color="#050708"/>
        <stop offset="1" stop-color="#010202"/>
      </radialGradient>
      <radialGradient id="earBlack" cx="30%" cy="24%" r="78%">
        <stop offset="0" stop-color="#4c5052"/>
        <stop offset=".28" stop-color="#1c2022"/>
        <stop offset=".72" stop-color="#050708"/>
        <stop offset="1" stop-color="#010202"/>
      </radialGradient>
      <linearGradient id="torsoBlack" x1="0" y1="0" x2="1" y2=".15">
        <stop offset="0" stop-color="#090b0c"/>
        <stop offset=".12" stop-color="#313537"/>
        <stop offset=".28" stop-color="#1b1e20"/>
        <stop offset=".58" stop-color="#080a0b"/>
        <stop offset=".85" stop-color="#030405"/>
        <stop offset="1" stop-color="#191c1d"/>
      </linearGradient>
      <linearGradient id="leftLimb" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#060809"/>
        <stop offset=".22" stop-color="#303436"/>
        <stop offset=".43" stop-color="#171a1c"/>
        <stop offset=".78" stop-color="#050607"/>
        <stop offset="1" stop-color="#111415"/>
      </linearGradient>
      <linearGradient id="rightLimb" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#030405"/>
        <stop offset=".5" stop-color="#0a0c0d"/>
        <stop offset=".82" stop-color="#272b2d"/>
        <stop offset="1" stop-color="#090b0c"/>
      </linearGradient>
      <linearGradient id="legBlack" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#080a0b"/>
        <stop offset=".18" stop-color="#292d2f"/>
        <stop offset=".42" stop-color="#121517"/>
        <stop offset=".78" stop-color="#030405"/>
        <stop offset="1" stop-color="#141718"/>
      </linearGradient>
      <linearGradient id="neckBlack" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#090b0c"/>
        <stop offset=".35" stop-color="#303436"/>
        <stop offset=".7" stop-color="#080a0b"/>
        <stop offset="1" stop-color="#020303"/>
      </linearGradient>
      <filter id="objectShadow" x="-35%" y="-25%" width="180%" height="175%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7" result="blur"/>
        <feOffset dy="8" dx="2" result="offset"/>
        <feColorMatrix in="offset" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 .34 0" result="shade"/>
        <feMerge><feMergeNode in="shade"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="3.2"/></filter>
      <filter id="softer"><feGaussianBlur stdDeviation="7"/></filter>
      <filter id="contact"><feGaussianBlur stdDeviation="6"/></filter>
      <filter id="grain" x="0" y="0" width="100%" height="100%">
        <feTurbulence type="fractalNoise" baseFrequency=".72" numOctaves="3" seed="14"/>
        <feColorMatrix type="saturate" values="0"/>
      </filter>
      <clipPath id="headClip">
        <path d="M318 132H395C414 132 426 147 426 167L423 215C422 236 408 249 388 249H324C303 249 289 235 288 214L286 169C285 148 298 132 318 132Z"/>
      </clipPath>
      <style>
        text{font-family:Arial,Helvetica,sans-serif}
        .boxType{fill:#e5e5df;text-anchor:middle}
        .toyType{fill:#d9dcd9;text-anchor:middle;paint-order:stroke;stroke:#ffffff;stroke-width:.08}
      </style>
    </defs>

    <rect width="512" height="512" fill="url(#wall)"/>
    <rect width="512" height="512" fill="url(#studioLight)"/>
    <path d="M0 365C130 357 354 358 512 365V512H0Z" fill="url(#floor)"/>
    <path d="M0 365C151 360 369 360 512 365" fill="none" stroke="#858884" stroke-opacity=".12"/>
    <rect width="512" height="512" filter="url(#grain)" opacity=".025"/>

    <ellipse cx="162" cy="435" rx="123" ry="15" fill="#26292a" opacity=".25" filter="url(#contact)"/>
    <ellipse cx="356" cy="442" rx="105" ry="15" fill="#111314" opacity=".36" filter="url(#contact)"/>
    <ellipse cx="356" cy="441" rx="67" ry="5" fill="#08090a" opacity=".43" filter="url(#soft)"/>

    <g filter="url(#objectShadow)">
      <polygon points="227,99 251,85 251,418 227,433" fill="url(#boxSide)"/>
      <polygon points="45,99 69,85 251,85 227,99" fill="url(#boxTop)"/>
      <path d="M69 86H249M228 100L250 87" stroke="#929593" stroke-opacity=".19" stroke-width=".8"/>
      <path d="M247 91V413L230 427" fill="none" stroke="#7c7f7d" stroke-opacity=".13"/>
      <rect x="45" y="99" width="182" height="334" fill="url(#boxFront)"/>
      <rect x="45.5" y="99.5" width="181" height="333" fill="none" stroke="#555858" stroke-opacity=".48"/>
      <rect x="51" y="105" width="170" height="322" fill="none" stroke="#fff" stroke-opacity=".045"/>
      <path d="M48 103V428" stroke="#b7bab7" stroke-opacity=".12"/>
      <path d="M222 104V428" stroke="#000" stroke-opacity=".55"/>

      <path d="M63 120H209" stroke="#c7c9c4" stroke-opacity=".35" stroke-width=".7"/>
      <text class="boxType" x="136" y="143" font-size="15.5" font-weight="700" letter-spacing=".65">BE@RBRICK™</text>
      <text class="boxType" x="136" y="162" font-size="9.4" letter-spacing=".6">15th Anniversary</text>

      <g transform="translate(94 176) scale(.78)" fill="none" stroke="#c9cbc6" stroke-width="2.25" stroke-linecap="round" stroke-linejoin="round" opacity=".91">
        <circle cx="24" cy="23" r="14"/>
        <circle cx="86" cy="23" r="14"/>
        <rect x="8" y="18" width="94" height="72" rx="27"/>
        <path d="M42 89V99H68V89M31 98Q55 91 79 98L86 137Q88 149 77 152H33Q22 149 24 137Z"/>
        <path d="M26 101Q15 97 10 108L3 136Q0 147 10 151Q21 154 24 142L31 116M84 101Q95 97 100 108L107 136Q110 147 100 151Q89 154 86 142L79 116"/>
        <path d="M27 150V169Q27 178 36 178H51V151M59 151V178H74Q83 178 83 169V150"/>
        <path d="M10 137Q16 140 24 139M86 139Q94 140 100 137M31 161H50M60 161H80" stroke-opacity=".55"/>
      </g>

      <path d="M64 329H208" stroke="#c7c9c4" stroke-opacity=".28" stroke-width=".7"/>
      <text class="boxType" x="136" y="348" font-size="5.4" letter-spacing="1.65" opacity=".55">DESIGN CREDITS</text>
      <text class="boxType" x="136" y="369" font-size="6.35" letter-spacing=".05" opacity=".86">Puckele Odes Buicking • Mealibs</text>
      <text class="boxType" x="136" y="383" font-size="6.35" letter-spacing=".05" opacity=".86">Cimenes de Baimares • Choff Morissy.</text>
      <path d="M76 398H196" stroke="#c7c9c4" stroke-opacity=".17" stroke-width=".6"/>
      <text class="boxType" x="136" y="415" font-size="5.6" letter-spacing="1.15" opacity=".48">MEDICOM TOY  •  2001—2016</text>

      <text x="241" y="290" transform="rotate(-90 241 290)" fill="#a5a7a2" opacity=".4" font-size="5.6" letter-spacing="1.7" text-anchor="middle">BE@RBRICK — 15TH ANNIVERSARY</text>
    </g>

    <g filter="url(#objectShadow)">
      <circle cx="310" cy="137" r="25" fill="url(#earBlack)" stroke="#030405" stroke-width="1.2"/>
      <circle cx="402" cy="137" r="25" fill="url(#earBlack)" stroke="#030405" stroke-width="1.2"/>
      <path d="M294 130C298 118 310 113 320 117" fill="none" stroke="#d7dad8" stroke-opacity=".22" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M390 118C402 112 415 120 419 130" fill="none" stroke="#a9adaa" stroke-opacity=".12" stroke-width="1.7" stroke-linecap="round"/>
      <ellipse cx="301" cy="128" rx="7" ry="10" fill="#fff" opacity=".08" filter="url(#soft)" transform="rotate(35 301 128)"/>

      <rect x="337" y="236" width="40" height="31" rx="9" fill="url(#neckBlack)"/>
      <ellipse cx="357" cy="244" rx="19" ry="5.5" fill="#303436" opacity=".48"/>
      <path d="M339 256H375" stroke="#000" stroke-opacity=".7" stroke-width="2"/>

      <path d="M289 250C275 248 265 257 262 270L252 317C248 332 255 344 268 348C282 352 293 343 296 330L306 284C310 268 303 253 289 250Z" fill="url(#leftLimb)" stroke="#050607" stroke-width="1.2"/>
      <path d="M423 250C437 248 447 257 450 270L460 317C464 332 457 344 444 348C430 352 419 343 416 330L406 284C402 268 409 253 423 250Z" fill="url(#rightLimb)" stroke="#050607" stroke-width="1.2"/>
      <path d="M268 270C264 287 260 306 258 318" fill="none" stroke="#e4e6e3" stroke-opacity=".22" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M452 285L457 316" fill="none" stroke="#c6cac7" stroke-opacity=".12" stroke-width="1.5" stroke-linecap="round"/>
      <path d="M257 323Q274 333 294 326M418 326Q438 333 455 323" fill="none" stroke="#000" stroke-opacity=".66" stroke-width="1.5"/>
      <path d="M270 259C281 253 295 260 299 270M442 259C431 253 417 260 413 270" fill="none" stroke="#55595a" stroke-opacity=".38" stroke-width="1.2"/>
      <path d="M261 334Q269 346 281 340" fill="none" stroke="#8e9290" stroke-opacity=".15"/>

      <path d="M307 345H354L353 413C353 429 345 439 330 440H309C296 440 289 431 291 417L296 367C297 355 300 349 307 345Z" fill="url(#legBlack)" stroke="#040506" stroke-width="1.2"/>
      <path d="M360 345H405C413 349 416 357 417 369L422 417C424 431 416 440 403 440H381C367 440 360 430 360 415Z" fill="url(#legBlack)" stroke="#040506" stroke-width="1.2"/>
      <path d="M300 365L295 415C294 424 298 431 305 434" fill="none" stroke="#d8dcda" stroke-opacity=".18" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M366 365V416C366 426 371 433 378 435" fill="none" stroke="#b7bcb9" stroke-opacity=".1" stroke-width="1.8"/>
      <path d="M295 423Q319 432 351 423M362 423Q389 432 419 423" fill="none" stroke="#000" stroke-opacity=".58" stroke-width="1.7"/>
      <path d="M303 437H338M376 437H410" stroke="#606463" stroke-opacity=".25" stroke-width="1.2" stroke-linecap="round"/>
      <path d="M301 354Q323 361 351 354M363 354Q387 361 412 354" fill="none" stroke="#45494a" stroke-opacity=".42" stroke-width="1.3"/>

      <path d="M316 242H396C411 244 420 257 419 274L412 339C410 355 400 364 384 365H327C311 364 302 354 301 339L295 275C293 258 301 246 316 242Z" fill="url(#torsoBlack)" stroke="#040506" stroke-width="1.3"/>
      <path d="M312 251C302 261 303 279 305 297L309 332C310 344 315 353 324 357" fill="none" stroke="#f2f3ef" stroke-opacity=".18" stroke-width="2.4" stroke-linecap="round"/>
      <path d="M408 260C413 278 409 309 406 327" fill="none" stroke="#c8ccca" stroke-opacity=".11" stroke-width="1.7" stroke-linecap="round"/>
      <path d="M306 259Q356 243 409 260" fill="none" stroke="#65696a" stroke-opacity=".22" stroke-width="1.1"/>
      <path d="M307 344Q355 357 407 344" fill="none" stroke="#000" stroke-opacity=".52" stroke-width="1.4"/>
      <ellipse cx="335" cy="266" rx="20" ry="11" fill="#fff" opacity=".035" filter="url(#softer)"/>

      <text class="toyType" x="356" y="292" font-size="11.2" font-weight="700" letter-spacing=".25" opacity=".9">BE@RBRICK™</text>
      <text class="toyType" x="356" y="311" font-size="9.1" letter-spacing=".25" opacity=".86">15th Anniversary</text>
      <path d="M326 321H386" stroke="#d7dad6" stroke-opacity=".25" stroke-width=".65"/>
      <text class="toyType" x="356" y="337" font-size="5.1" letter-spacing="1.5" opacity=".4">MEDICOM TOY</text>

      <path d="M318 132H395C414 132 426 147 426 167L423 215C422 236 408 249 388 249H324C303 249 289 235 288 214L286 169C285 148 298 132 318 132Z" fill="url(#headBlack)" stroke="#030405" stroke-width="1.4"/>
      <g clip-path="url(#headClip)">
        <path d="M306 143C320 134 344 132 366 137C335 141 315 154 307 176C300 196 304 217 313 232C294 220 288 195 292 171C294 157 298 149 306 143Z" fill="#fff" opacity=".1" filter="url(#soft)"/>
        <ellipse cx="327" cy="142" rx="36" ry="10" fill="#fff" opacity=".075" filter="url(#soft)"/>
        <ellipse cx="411" cy="198" rx="11" ry="43" fill="#8e9698" opacity=".055" filter="url(#softer)"/>
        <path d="M300 157C294 174 296 199 301 213" fill="none" stroke="#fff" stroke-opacity=".3" stroke-width="2.3" stroke-linecap="round"/>
        <path d="M305 149C313 140 325 137 340 136" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.7" stroke-linecap="round"/>
        <path d="M419 157C425 178 421 208 416 222" fill="none" stroke="#bfc5c4" stroke-opacity=".12" stroke-width="1.5"/>
      </g>
      <path d="M295 227Q355 244 417 227" fill="none" stroke="#000" stroke-opacity=".52" stroke-width="1.5"/>
      <path d="M299 231Q355 246 413 231" fill="none" stroke="#666b6c" stroke-opacity=".14" stroke-width=".8"/>
      <path d="M320 134H382" stroke="#e2e5e2" stroke-opacity=".13" stroke-width="1.2" stroke-linecap="round"/>
    </g>

    <path d="M45 433H227" stroke="#08090a" stroke-opacity=".48"/>
    <path d="M292 440H422" stroke="#101213" stroke-opacity=".2"/>
    <rect x=".5" y=".5" width="511" height="511" fill="none" stroke="#777" stroke-opacity=".08"/>
  </svg>`;

  stage.insertAdjacentHTML("beforeend", svg);
}