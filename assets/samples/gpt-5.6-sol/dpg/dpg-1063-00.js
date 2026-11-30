async function render(stage) {
  stage.innerHTML = `
    <svg viewBox="0 0 512 512" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Bright modern white bathroom">
      <defs>
        <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fefefe"/>
          <stop offset=".58" stop-color="#f6f6f4"/>
          <stop offset="1" stop-color="#e7e8e6"/>
        </linearGradient>
        <linearGradient id="rightWall" x1="0" y1=".3" x2="1" y2=".5">
          <stop offset="0" stop-color="#f4f4f1"/>
          <stop offset="1" stop-color="#dedfdd"/>
        </linearGradient>
        <linearGradient id="floor" x1=".5" y1="0" x2=".5" y2="1">
          <stop offset="0" stop-color="#d9dad8"/>
          <stop offset="1" stop-color="#bfc2c1"/>
        </linearGradient>
        <linearGradient id="windowLight" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#effaff"/>
          <stop offset=".5" stop-color="#d8e9ec"/>
          <stop offset="1" stop-color="#aebfc0"/>
        </linearGradient>
        <linearGradient id="tubOuter" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".46" stop-color="#f8f8f7"/>
          <stop offset=".77" stop-color="#e1e3e2"/>
          <stop offset="1" stop-color="#c7cbcb"/>
        </linearGradient>
        <linearGradient id="tubInner" x1="0" y1="0" x2=".9" y2="1">
          <stop offset="0" stop-color="#9ea9aa"/>
          <stop offset=".36" stop-color="#dce3e2"/>
          <stop offset="1" stop-color="#fafafa"/>
        </linearGradient>
        <linearGradient id="ceramic" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".58" stop-color="#f4f5f4"/>
          <stop offset="1" stop-color="#cdd1d0"/>
        </linearGradient>
        <linearGradient id="chrome" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#666d70"/>
          <stop offset=".16" stop-color="#f8ffff"/>
          <stop offset=".35" stop-color="#92999b"/>
          <stop offset=".58" stop-color="#ffffff"/>
          <stop offset=".82" stop-color="#858c8e"/>
          <stop offset="1" stop-color="#dce4e5"/>
        </linearGradient>
        <radialGradient id="basin" cx=".45" cy=".2" r=".8">
          <stop offset="0" stop-color="#fff"/>
          <stop offset=".65" stop-color="#e9eceb"/>
          <stop offset="1" stop-color="#c4c9c8"/>
        </radialGradient>
        <linearGradient id="sunbeam" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff" stop-opacity=".64"/>
          <stop offset="1" stop-color="#fff" stop-opacity="0"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feGaussianBlur stdDeviation="7"/>
        </filter>
        <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="2.5"/>
        </filter>
        <filter id="grain">
          <feTurbulence baseFrequency=".72" numOctaves="2" seed="8" type="fractalNoise"/>
          <feColorMatrix values="1 0 0 0 0
                                 0 1 0 0 0
                                 0 0 1 0 0
                                 0 0 0 .025 0"/>
        </filter>
        <clipPath id="floorClip">
          <path d="M0 351 L512 326 L512 512 L0 512Z"/>
        </clipPath>
        <clipPath id="windowClip">
          <rect x="31" y="45" width="141" height="210" rx="1"/>
        </clipPath>
      </defs>

      <!-- architecture -->
      <rect width="512" height="512" fill="#eeeeec"/>
      <path d="M0 0H395L389 345L0 365Z" fill="url(#wall)"/>
      <path d="M395 0H512V326L389 345Z" fill="url(#rightWall)"/>
      <path d="M0 365L389 345L512 326V512H0Z" fill="url(#floor)"/>
      <path d="M389 0V345" stroke="#d0d1cf" stroke-width="1.2"/>
      <path d="M0 365L389 345L512 326" fill="none" stroke="#afb2b1" stroke-width="2"/>

      <!-- floor tile perspective -->
      <g clip-path="url(#floorClip)" fill="none" stroke="#aeb2b1" stroke-width=".8" opacity=".72">
        <path d="M39 363L-8 512"/>
        <path d="M116 359L82 512"/>
        <path d="M190 355L171 512"/>
        <path d="M259 352L255 512"/>
        <path d="M326 348L340 512"/>
        <path d="M390 343L429 512"/>
        <path d="M448 337L512 484"/>
        <path d="M0 397L512 370"/>
        <path d="M0 438L512 419"/>
        <path d="M0 488L512 483"/>
      </g>
      <g clip-path="url(#floorClip)" opacity=".18">
        <path d="M0 365L512 326V512H0Z" filter="url(#grain)"/>
      </g>

      <!-- window -->
      <rect x="24" y="38" width="155" height="224" fill="#d1d4d3" opacity=".55" filter="url(#shadow)"/>
      <rect x="24" y="38" width="155" height="224" fill="#fafafa" stroke="#c8cac8" stroke-width="3"/>
      <rect x="31" y="45" width="141" height="210" fill="url(#windowLight)"/>
      <g clip-path="url(#windowClip)">
        <rect x="31" y="45" width="141" height="210" fill="#eaf5f6"/>
        <circle cx="67" cy="83" r="47" fill="#fff" opacity=".62" filter="url(#soft)"/>
        <path d="M18 242Q59 188 96 225T185 203V267H18Z" fill="#bdc9c7" opacity=".35"/>
        <path d="M15 257Q58 216 91 242T187 217V271H15Z" fill="#94aaa4" opacity=".28"/>
      </g>
      <rect x="96" y="43" width="8" height="214" fill="#f8f8f7" stroke="#d1d3d2"/>
      <rect x="29" y="145" width="145" height="8" fill="#fafafa" stroke="#d1d3d2"/>
      <path d="M22 263H181" stroke="#b9bcbb" stroke-width="4"/>
      <path d="M28 48V251M174 48V251" stroke="#fff" stroke-width="2" opacity=".8"/>

      <!-- sunlight -->
      <path d="M42 255L175 252L399 512H74Z" fill="url(#sunbeam)" opacity=".42"/>
      <path d="M94 260L137 257L336 512H258Z" fill="#fff" opacity=".15"/>

      <!-- minimalist wall art -->
      <g>
        <rect x="227" y="72" width="99" height="126" fill="#bfc1bf" opacity=".25" filter="url(#soft)"/>
        <rect x="222" y="67" width="99" height="126" fill="#fafaf8" stroke="#b9bab7" stroke-width="3"/>
        <rect x="230" y="75" width="83" height="110" fill="#eeeae2"/>
        <path d="M251 161C249 134 262 115 283 97C278 124 288 144 296 161" fill="none" stroke="#80857f" stroke-width="2"/>
        <path d="M271 145C259 135 250 126 246 113M279 130C291 121 298 110 302 96" fill="none" stroke="#9da099" stroke-width="1.4"/>
        <ellipse cx="270" cy="149" rx="7" ry="3" transform="rotate(38 270 149)" fill="#afb1aa"/>
      </g>

      <!-- sink shadow -->
      <ellipse cx="420" cy="433" rx="71" ry="24" fill="#69706f" opacity=".18" filter="url(#shadow)"/>

      <!-- pedestal sink -->
      <path d="M401 286C403 317 402 357 394 420C393 435 405 443 425 443C445 443 457 435 455 420C446 355 446 319 449 286Z"
            fill="url(#ceramic)" stroke="#c4c8c7" stroke-width="1.2"/>
      <path d="M408 307C421 312 436 311 447 306" fill="none" stroke="#fff" stroke-width="4" opacity=".65"/>
      <ellipse cx="425" cy="282" rx="63" ry="26" fill="url(#ceramic)" stroke="#c2c6c5" stroke-width="1.4"/>
      <ellipse cx="425" cy="279" rx="49" ry="16" fill="url(#basin)" stroke="#d7d9d8"/>
      <ellipse cx="425" cy="280" rx="7" ry="3.4" fill="#788082"/>
      <ellipse cx="425" cy="279" rx="3.2" ry="1.5" fill="#293335"/>

      <!-- sink tap -->
      <ellipse cx="425" cy="257" rx="13" ry="4" fill="#71787a" opacity=".3"/>
      <path d="M416 270V240C416 226 439 225 439 240V253" fill="none" stroke="#62696b" stroke-width="8" stroke-linecap="round"/>
      <path d="M416 269V240C416 229 436 228 436 240V253" fill="none" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
      <path d="M435 252H443" stroke="url(#chrome)" stroke-width="7" stroke-linecap="round"/>
      <path d="M394 264V253M456 264V253" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
      <path d="M386 251H402M448 251H464" stroke="url(#chrome)" stroke-width="4" stroke-linecap="round"/>

      <!-- tub floor shadow -->
      <ellipse cx="222" cy="457" rx="166" ry="36" fill="#555d5c" opacity=".22" filter="url(#shadow)"/>

      <!-- freestanding bathtub -->
      <path d="M55 350C61 399 75 452 111 471C151 492 299 489 345 462C371 446 382 394 384 354Z"
            fill="url(#tubOuter)" stroke="#bfc4c3" stroke-width="1.5"/>
      <path d="M67 365C76 424 91 455 121 468C163 484 292 478 335 454C355 442 366 403 373 368"
            fill="none" stroke="#fff" stroke-width="5" opacity=".68"/>
      <ellipse cx="219" cy="351" rx="166" ry="57" fill="#fcfcfb" stroke="#bcc1c0" stroke-width="2"/>
      <ellipse cx="219" cy="351" rx="146" ry="43" fill="url(#tubInner)" stroke="#d3d6d5" stroke-width="2"/>
      <ellipse cx="219" cy="351" rx="129" ry="33" fill="#e8eeee"/>
      <path d="M93 347C119 326 168 317 224 319C284 321 328 333 350 350C313 339 276 336 220 337C161 336 125 340 93 347Z"
            fill="#fff" opacity=".78"/>
      <ellipse cx="236" cy="372" rx="8" ry="4" fill="#778082"/>
      <ellipse cx="236" cy="371" rx="4" ry="2" fill="#303a3c"/>
      <path d="M113 456C159 472 280 470 333 445" fill="none" stroke="#b8bdbc" opacity=".65"/>

      <!-- tub filler -->
      <ellipse cx="367" cy="397" rx="23" ry="9" fill="#555c5d" opacity=".22" filter="url(#soft)"/>
      <path d="M367 389V290" stroke="#555d60" stroke-width="10" stroke-linecap="round"/>
      <path d="M367 389V290" stroke="url(#chrome)" stroke-width="7" stroke-linecap="round"/>
      <path d="M368 302C368 281 352 275 340 282C331 287 332 304 332 319" fill="none" stroke="#596164" stroke-width="9" stroke-linecap="round"/>
      <path d="M368 301C368 284 354 278 343 284C335 289 336 304 336 319" fill="none" stroke="url(#chrome)" stroke-width="6" stroke-linecap="round"/>
      <path d="M335 318H322" stroke="url(#chrome)" stroke-width="8" stroke-linecap="round"/>
      <path d="M383 338V313" stroke="#646c6e" stroke-width="5"/>
      <path d="M374 312H392" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
      <circle cx="383" cy="339" r="7" fill="url(#chrome)" stroke="#626a6c"/>
      <path d="M386 346C388 355 390 366 388 378" fill="none" stroke="#7d8586" stroke-width="2"/>

      <!-- small decor and towels -->
      <g>
        <rect x="448" y="118" width="39" height="4" rx="2" fill="#a8abaa"/>
        <rect x="458" y="84" width="18" height="34" rx="2" fill="#d8d5cd"/>
        <path d="M463 84C462 70 457 62 451 56M468 84C470 68 477 59 484 51M472 83C472 69 469 60 466 53"
              fill="none" stroke="#78837a" stroke-width="2"/>
        <ellipse cx="452" cy="55" rx="8" ry="3" transform="rotate(38 452 55)" fill="#89948a"/>
        <ellipse cx="483" cy="51" rx="8" ry="3" transform="rotate(-38 483 51)" fill="#7d8a80"/>
      </g>

      <g opacity=".92">
        <path d="M468 180V258" stroke="url(#chrome)" stroke-width="5"/>
        <path d="M445 183H489" stroke="url(#chrome)" stroke-width="5" stroke-linecap="round"/>
        <path d="M450 185V243Q468 251 484 243V185" fill="#f5f4f0" stroke="#d9dad7"/>
        <path d="M452 216H482" stroke="#dddeda"/>
      </g>

      <!-- highlights -->
      <path d="M78 379C91 422 105 448 128 458" fill="none" stroke="#fff" stroke-width="7" opacity=".72" stroke-linecap="round"/>
      <path d="M404 327C401 369 401 407 405 424" fill="none" stroke="#fff" stroke-width="4" opacity=".7"/>
      <rect width="512" height="512" fill="transparent" filter="url(#grain)" pointer-events="none"/>
    </svg>
  `;

  Object.assign(stage.style, {
    width: "512px",
    height: "512px",
    overflow: "hidden",
    background: "#f4f4f2"
  });
}