async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:transparent;";
  
  const ns = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Transparent laboratory beaker containing supersaturated sodium chloride solution");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <linearGradient id="glassSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#dff7ff" stop-opacity=".13"/>
        <stop offset=".12" stop-color="#ffffff" stop-opacity=".52"/>
        <stop offset=".27" stop-color="#b8e5f3" stop-opacity=".08"/>
        <stop offset=".67" stop-color="#ffffff" stop-opacity=".06"/>
        <stop offset=".88" stop-color="#d8f5ff" stop-opacity=".3"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".55"/>
      </linearGradient>

      <linearGradient id="solution" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#d9f7fa" stop-opacity=".62"/>
        <stop offset=".11" stop-color="#c4edf2" stop-opacity=".55"/>
        <stop offset=".72" stop-color="#a7dce4" stop-opacity=".48"/>
        <stop offset="1" stop-color="#7dbdc9" stop-opacity=".6"/>
      </linearGradient>

      <radialGradient id="solutionGlow" cx=".48" cy=".05" r=".9">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".55"/>
        <stop offset=".47" stop-color="#eaffff" stop-opacity=".08"/>
        <stop offset="1" stop-color="#5b9da9" stop-opacity=".14"/>
      </radialGradient>

      <linearGradient id="crystalFace" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".34" stop-color="#f2ffff"/>
        <stop offset=".72" stop-color="#b8d9de"/>
        <stop offset="1" stop-color="#87b6bf"/>
      </linearGradient>

      <linearGradient id="crystalTop" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="1" stop-color="#d6f0f2"/>
      </linearGradient>

      <filter id="softShadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur stdDeviation="8"/>
      </filter>

      <filter id="glassBlur" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.2"/>
      </filter>

      <filter id="crystalGlow" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="1.1" result="blur"/>
        <feFlood flood-color="#eaffff" flood-opacity=".8" result="color"/>
        <feComposite in="color" in2="blur" operator="in" result="glow"/>
        <feMerge><feMergeNode in="glow"/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <clipPath id="beakerClip">
        <path d="M130 88 L130 393 Q130 434 166 444 Q256 466 346 444 Q382 434 382 393 L382 88 Z"/>
      </clipPath>

      <clipPath id="liquidClip">
        <path d="M137 208 L137 392 Q137 426 169 435 Q255 454 342 435 Q375 426 375 392 L375 208 Z"/>
      </clipPath>
    </defs>

    <ellipse cx="256" cy="459" rx="137" ry="17" fill="#668b96" opacity=".16" filter="url(#softShadow)"/>

    <g clip-path="url(#beakerClip)">
      <path d="M135 207
               C178 202 206 211 255 207
               C304 203 338 211 377 207
               L377 398
               Q375 426 344 436
               Q256 456 168 436
               Q135 426 135 398 Z"
            fill="url(#solution)"/>
      <path d="M137 207
               C174 199 207 213 255 207
               C305 201 341 213 375 207
               C342 216 304 212 256 216
               C208 212 174 216 137 207 Z"
            fill="#f5ffff" opacity=".72"/>
      <path d="M137 211
               C184 208 205 219 256 214
               C306 209 342 219 375 211"
            fill="none" stroke="#6eaab5" stroke-opacity=".42" stroke-width="1.3"/>
      <path d="M143 218 C187 212 217 223 257 219 C299 215 340 222 370 216 L370 424
               Q311 445 255 445 Q201 445 142 424 Z"
            fill="url(#solutionGlow)" opacity=".56"/>

      <g opacity=".35" filter="url(#glassBlur)">
        <path d="M154 226 C162 286 151 361 169 414" fill="none" stroke="#fff" stroke-width="12"/>
        <path d="M345 231 C354 297 365 368 342 425" fill="none" stroke="#78b6c0" stroke-width="9"/>
      </g>

      <g filter="url(#crystalGlow)">
        <g transform="translate(167 371) rotate(-9)">
          <path d="M0 16 L19 6 L40 16 L40 39 L20 50 L0 39 Z" fill="url(#crystalFace)" stroke="#8ebdc5" stroke-width="1"/>
          <path d="M0 16 L19 6 L40 16 L20 26 Z" fill="url(#crystalTop)" opacity=".94"/>
          <path d="M20 26 L40 16 L40 39 L20 50 Z" fill="#a8d1d7" opacity=".72"/>
        </g>
        <g transform="translate(197 389) rotate(7)">
          <path d="M0 13 L17 4 L35 13 L35 33 L18 43 L0 33 Z" fill="url(#crystalFace)" stroke="#87b7c0" stroke-width="1"/>
          <path d="M0 13 L17 4 L35 13 L18 23 Z" fill="url(#crystalTop)"/>
          <path d="M18 23 L35 13 L35 33 L18 43 Z" fill="#91c1c8" opacity=".68"/>
        </g>
        <g transform="translate(226 359) rotate(4)">
          <path d="M0 19 L24 7 L49 19 L49 47 L25 60 L0 47 Z" fill="url(#crystalFace)" stroke="#86b5bd" stroke-width="1.2"/>
          <path d="M0 19 L24 7 L49 19 L25 32 Z" fill="url(#crystalTop)"/>
          <path d="M25 32 L49 19 L49 47 L25 60 Z" fill="#9ac8ce" opacity=".74"/>
          <path d="M4 22 L22 13" stroke="#fff" stroke-opacity=".8" stroke-width="1.2"/>
        </g>
        <g transform="translate(269 385) rotate(-6)">
          <path d="M0 17 L21 7 L43 17 L43 42 L22 54 L0 42 Z" fill="url(#crystalFace)" stroke="#88b7bf" stroke-width="1"/>
          <path d="M0 17 L21 7 L43 17 L22 29 Z" fill="url(#crystalTop)"/>
          <path d="M22 29 L43 17 L43 42 L22 54 Z" fill="#90c0c7" opacity=".73"/>
        </g>
        <g transform="translate(308 366) rotate(10)">
          <path d="M0 14 L18 5 L37 14 L37 35 L19 45 L0 35 Z" fill="url(#crystalFace)" stroke="#8ebdc4" stroke-width="1"/>
          <path d="M0 14 L18 5 L37 14 L19 25 Z" fill="url(#crystalTop)"/>
          <path d="M19 25 L37 14 L37 35 L19 45 Z" fill="#a3ced3" opacity=".75"/>
        </g>
        <g transform="translate(325 403) rotate(-4)">
          <path d="M0 11 L14 4 L29 11 L29 28 L15 36 L0 28 Z" fill="url(#crystalFace)" stroke="#8ab9c1" stroke-width=".8"/>
          <path d="M0 11 L14 4 L29 11 L15 19 Z" fill="#faffff"/>
        </g>
        <g transform="translate(150 406) rotate(12)">
          <path d="M0 10 L13 3 L27 10 L27 26 L14 34 L0 26 Z" fill="url(#crystalFace)" stroke="#91bcc3" stroke-width=".8"/>
          <path d="M0 10 L13 3 L27 10 L14 18 Z" fill="#fff"/>
        </g>
      </g>

      <g opacity=".58">
        <circle cx="188" cy="335" r="2.2" fill="#fff"/>
        <circle cx="349" cy="318" r="1.7" fill="#fff"/>
        <circle cx="329" cy="348" r="1.1" fill="#e8ffff"/>
        <circle cx="210" cy="302" r="1.15" fill="#fff"/>
        <circle cx="300" cy="278" r=".9" fill="#fff"/>
      </g>
    </g>

    <path d="M130 87 L130 393 Q130 434 166 444 Q256 466 346 444 Q382 434 382 393 L382 87"
          fill="url(#glassSide)" stroke="#9fcbd3" stroke-opacity=".78" stroke-width="2.2"/>
    <path d="M136 91 L136 390 Q136 425 169 435 Q256 455 343 435 Q376 425 376 390 L376 91"
          fill="none" stroke="#ffffff" stroke-opacity=".55" stroke-width="1.1"/>

    <path d="M130 88
             C130 75 157 70 256 70
             C355 70 382 75 382 88
             C382 101 355 106 256 106
             C157 106 130 101 130 88 Z"
          fill="#d8f3f7" fill-opacity=".22" stroke="#9ccbd3" stroke-width="2"/>
    <ellipse cx="256" cy="87" rx="119" ry="13.7" fill="#faffff" fill-opacity=".22" stroke="#ffffff" stroke-opacity=".78" stroke-width="1.2"/>
    <ellipse cx="256" cy="89" rx="111" ry="9.8" fill="#6fa5af" fill-opacity=".09"/>

    <path d="M145 112 L145 379" stroke="#ffffff" stroke-opacity=".7" stroke-width="4.2" stroke-linecap="round"/>
    <path d="M153 116 L153 289" stroke="#ffffff" stroke-opacity=".34" stroke-width="1.2" stroke-linecap="round"/>
    <path d="M365 109 L365 384" stroke="#8dc2cc" stroke-opacity=".48" stroke-width="2"/>
    <path d="M374 105 L374 367" stroke="#ffffff" stroke-opacity=".66" stroke-width="1.3"/>

    <g fill="none" stroke="#77a9b1" stroke-opacity=".55" stroke-width="1.15">
      <path d="M361 148 L373 148"/>
      <path d="M353 178 L373 178"/>
      <path d="M361 208 L373 208"/>
      <path d="M353 238 L373 238"/>
      <path d="M361 268 L373 268"/>
      <path d="M353 298 L373 298"/>
      <path d="M361 328 L373 328"/>
    </g>

    <g font-family="Arial, Helvetica, sans-serif" fill="#55828b" opacity=".57">
      <text x="174" y="180" font-size="16" font-weight="500">NaCl</text>
      <text x="176" y="197" font-size="9.5" letter-spacing="1.2">SUPERSATURATED</text>
      <text x="330" y="174" font-size="9">250</text>
      <text x="333" y="186" font-size="7">mL</text>
    </g>

    <path d="M164 442 Q256 462 348 442" fill="none" stroke="#80adb6" stroke-opacity=".72" stroke-width="2"/>
    <path d="M173 446 Q256 462 339 446" fill="none" stroke="#ffffff" stroke-opacity=".64" stroke-width="1"/>
  `;
  
  stage.appendChild(svg);
}