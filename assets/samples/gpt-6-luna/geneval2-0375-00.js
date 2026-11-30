async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";

  const zebras = [
    [25, 154, 0.72],
    [145, 136, 0.76],
    [294, 150, 0.73],
    [70, 245, 0.94],
    [286, 240, 0.98]
  ];

  const zebra = (i, x, y, s) => `
    <g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="58" cy="91" rx="49" ry="7" fill="#75613a" opacity=".20"/>
      <defs>
        <clipPath id="body${i}">
          <path d="M14 47 C24 36 58 34 80 42 C94 47 99 59 92 72
                   C86 84 63 87 35 82 C18 79 9 67 14 47Z"/>
        </clipPath>
        <clipPath id="neck${i}">
          <path d="M66 58 C70 44 75 25 87 17 L101 21
                   C100 37 91 52 87 67 L74 69Z"/>
        </clipPath>
      </defs>
      <path d="M23 70 L21 101 L27 103 L33 73Z M40 76 L39 105 L45 106 L50 77Z
               M72 75 L75 103 L81 104 L82 71Z M85 68 L91 97 L97 97 L94 62Z"
            fill="#e6c24a" stroke="#554333" stroke-width="2"/>
      <path d="M21 95 L28 95 L28 103 L19 104Z M39 99 L46 99 L46 106 L38 106Z
               M74 97 L82 97 L83 104 L75 105Z M90 91 L97 91 L99 98 L91 99Z"
            fill="#403329"/>
      <path d="M14 47 C24 36 58 34 80 42 C94 47 99 59 92 72
               C86 84 63 87 35 82 C18 79 9 67 14 47Z"
            fill="#f0cf58" stroke="#594532" stroke-width="2"/>
      <g clip-path="url(#body${i})" fill="none" stroke="#49382d" stroke-linecap="round">
        <path d="M17 35 Q27 55 18 84" stroke-width="6"/>
        <path d="M27 35 Q39 56 27 88" stroke-width="5"/>
        <path d="M38 34 Q48 54 39 88" stroke-width="6"/>
        <path d="M50 34 Q60 55 50 89" stroke-width="5"/>
        <path d="M62 35 Q72 54 63 87" stroke-width="6"/>
        <path d="M75 39 Q84 55 75 82" stroke-width="5"/>
        <path d="M88 45 Q95 58 87 74" stroke-width="4"/>
      </g>
      <path d="M67 58 C70 44 75 25 87 17 L101 21
               C100 37 91 52 87 67 L74 69Z"
            fill="#f0cf58" stroke="#594532" stroke-width="2"/>
      <g clip-path="url(#neck${i})" fill="none" stroke="#49382d" stroke-linecap="round">
        <path d="M67 59 Q84 53 103 47" stroke-width="5"/>
        <path d="M70 49 Q87 44 103 38" stroke-width="5"/>
        <path d="M75 38 Q89 34 102 29" stroke-width="4"/>
        <path d="M81 26 Q92 23 102 20" stroke-width="4"/>
      </g>
      <path d="M83 20 L82 8 L88 16 L94 6 L96 20
               C104 19 111 24 113 31 L108 39 L96 40 L88 34Z"
            fill="#f0cf58" stroke="#594532" stroke-width="2"/>
      <path d="M97 22 Q105 25 108 31 L105 35 L97 33Z" fill="#49382d"/>
      <circle cx="101" cy="23" r="1.8" fill="#201d19"/>
      <path d="M82 18 C78 31 77 44 72 53 C69 58 67 61 65 63"
            fill="none" stroke="#342c27" stroke-width="5" stroke-linecap="round"/>
      <path d="M15 51 C8 47 6 39 3 37 M4 37 Q1 42 5 45"
            fill="none" stroke="#44352b" stroke-width="2.5" stroke-linecap="round"/>
      <path d="M18 46 Q26 43 34 44 M48 43 Q57 41 64 44 M76 48 Q83 48 89 52"
            fill="none" stroke="#fff0ad" stroke-width="2" opacity=".65"/>
    </g>`;

  const dog = (x, y, s, flip = false) => `
    <g transform="translate(${x} ${y})">
      <g transform="${flip ? "translate(116 0) scale(-1 1)" : ""} scale(${s})">
        <ellipse cx="55" cy="67" rx="44" ry="6" fill="#75613a" opacity=".21"/>
        <path d="M26 28 C35 19 60 18 76 25 C86 30 88 45 80 53
                 C68 63 39 59 26 50 C20 44 20 35 26 28Z"
              fill="#d89c39" stroke="#755026" stroke-width="2"/>
        <path d="M28 44 L25 62 L31 63 L36 48 M46 49 L45 64 L51 64 L55 49
                 M68 49 L70 63 L76 63 L77 46 M79 41 L87 58 L93 57 L87 35"
              fill="#d99d3e" stroke="#755026" stroke-width="2" stroke-linecap="round"/>
        <path d="M23 32 C14 29 10 23 12 17 C19 19 25 23 29 28"
              fill="none" stroke="#a96f2d" stroke-width="4" stroke-linecap="round"/>
        <path d="M69 28 C74 18 84 15 94 20 C101 24 103 33 99 40
                 C95 47 85 48 77 43 L70 40Z"
              fill="#e6ad4b" stroke="#755026" stroke-width="2"/>
        <path d="M77 25 C74 13 79 8 86 10 C90 16 89 23 86 28Z"
              fill="#a96f2d" stroke="#755026" stroke-width="1.5"/>
        <path d="M91 34 C99 31 106 34 108 39 C104 44 97 45 89 42Z"
              fill="#e8bd78" stroke="#755026" stroke-width="1.5"/>
        <circle cx="94" cy="27" r="2" fill="#2c241d"/>
        <ellipse cx="107" cy="38" rx="3" ry="2.5" fill="#30251d"/>
        <path d="M38 25 Q56 21 70 27" fill="none" stroke="#f6d184" stroke-width="3" opacity=".75"/>
        <path d="M26 54 L32 54 L31 63 L24 63 M45 56 L52 56 L51 64 L44 64
                 M69 55 L76 54 L77 63 L69 63 M87 52 L93 51 L95 58 L88 59"
              fill="#704a28"/>
        <path d="M43 39 Q58 45 75 40" fill="none" stroke="#b47a30" stroke-width="2" opacity=".6"/>
      </g>
    </g>`;

  const svg = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512">
    <defs>
      <linearGradient id="sky" x2="0" y2="1">
        <stop stop-color="#d9e8d2"/><stop offset="1" stop-color="#f2e5b8"/>
      </linearGradient>
      <linearGradient id="earth" x2="0" y2="1">
        <stop stop-color="#c5ad67"/><stop offset="1" stop-color="#8e7944"/>
      </linearGradient>
      <radialGradient id="sun">
        <stop stop-color="#fff6c7"/><stop offset="1" stop-color="#f3d985" stop-opacity=".35"/>
      </radialGradient>
    </defs>
    <rect width="512" height="512" fill="url(#sky)"/>
    <circle cx="418" cy="89" r="57" fill="url(#sun)"/>
    <path d="M0 214 Q82 167 171 204 Q263 158 348 201 Q424 168 512 197 L512 332 L0 332Z"
          fill="#b2b27a" opacity=".55"/>
    <path d="M0 255 Q92 216 177 245 Q288 205 376 243 Q452 221 512 241 L512 350 L0 350Z"
          fill="#9d9f68" opacity=".56"/>
    <rect y="290" width="512" height="222" fill="url(#earth)"/>
    <path d="M0 316 Q98 293 199 314 Q307 289 512 314 L512 352 L0 352Z"
          fill="#a89958" opacity=".48"/>
    <g fill="none" stroke="#6d7944" stroke-width="2" opacity=".7">
      <path d="M18 333 l-4 -14 m4 14 l8 -12 M118 351 l-2 -16 m2 16 l9 -12"/>
      <path d="M210 325 l-3 -15 m3 15 l8 -13 M475 346 l-2 -18 m2 18 l10 -13"/>
      <path d="M344 335 l-4 -14 m4 14 l8 -11 M66 407 l-3 -14 m3 14 l8 -12"/>
      <path d="M168 450 l-4 -16 m4 16 l9 -12 M449 420 l-3 -16 m3 16 l9 -11"/>
    </g>
    ${zebras.map((z, i) => zebra(i, ...z)).join("")}
    ${dog(23, 383, 0.88)}
    ${dog(377, 378, 0.91, true)}
    <g fill="#e9d58e" opacity=".5">
      <ellipse cx="129" cy="487" rx="34" ry="5"/>
      <ellipse cx="315" cy="475" rx="45" ry="6"/>
    </g>
  </svg>`;

  stage.innerHTML = svg;
}