async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = `
    width:512px;height:512px;position:relative;overflow:hidden;
    background:transparent;
  `;

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("aria-label", "Transparent beaker containing supersaturated sodium chloride solution");
  svg.innerHTML = `
    <defs>
      <linearGradient id="glass" x1="0" x2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".42"/>
        <stop offset=".14" stop-color="#dff6ff" stop-opacity=".12"/>
        <stop offset=".5" stop-color="#ffffff" stop-opacity=".04"/>
        <stop offset=".83" stop-color="#c8eef8" stop-opacity=".16"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".48"/>
      </linearGradient>

      <linearGradient id="glassEdge" x1="0" x2="1">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".8"/>
        <stop offset=".5" stop-color="#bde9f4" stop-opacity=".24"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".82"/>
      </linearGradient>

      <linearGradient id="brine" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#dffaff" stop-opacity=".66"/>
        <stop offset=".18" stop-color="#9be3f1" stop-opacity=".48"/>
        <stop offset=".55" stop-color="#62c9df" stop-opacity=".4"/>
        <stop offset="1" stop-color="#1688af" stop-opacity=".56"/>
      </linearGradient>

      <linearGradient id="brineGlow" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#ffffff" stop-opacity=".28"/>
        <stop offset=".45" stop-color="#b8f3ff" stop-opacity=".06"/>
        <stop offset="1" stop-color="#ffffff" stop-opacity=".27"/>
      </linearGradient>

      <linearGradient id="salt" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset=".45" stop-color="#e8f7fb"/>
        <stop offset="1" stop-color="#a7dce8"/>
      </linearGradient>

      <linearGradient id="saltSide" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#b8e4ed"/>
        <stop offset="1" stop-color="#6db4c8"/>
      </linearGradient>

      <filter id="shadow" x="-40%" y="-40%" width="180%" height="180%">
        <feGaussianBlur stdDeviation="10"/>
      </filter>
      <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
        <feGaussianBlur stdDeviation="2.5"/>
      </filter>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="5"/>
      </filter>

      <clipPath id="inside">
        <path d="M145 101 L367 101 L337 427 Q336 438 325 438 L187 438 Q176 438 175 427 Z"/>
      </clipPath>
    </defs>

    <ellipse cx="256" cy="461" rx="137" ry="17" fill="#123c4b" opacity=".22" filter="url(#shadow)"/>

    <!-- faint atmospheric refraction behind glass -->
    <path d="M141 98 L371 98 L340 431 Q338 444 325 447 L187 447 Q174 444 172 431Z"
      fill="#d9f8ff" opacity=".08" filter="url(#soft)"/>

    <!-- solution -->
    <g clip-path="url(#inside)">
      <path d="M141 247 Q256 232 371 247 L344 450 L168 450Z" fill="url(#brine)"/>
      <path d="M141 246 Q256 231 371 246 Q256 261 141 246Z"
        fill="#d8fbff" opacity=".54"/>
      <ellipse cx="256" cy="247" rx="111" ry="11" fill="none"
        stroke="#e6fdff" stroke-width="2" opacity=".62"/>
      <path d="M149 270 Q249 258 363 269 L342 438 L174 438Z"
        fill="url(#brineGlow)" opacity=".35"/>

      <!-- suspended microcrystals -->
      <g fill="#effeff" opacity=".52">
        <rect x="204" y="296" width="5" height="5" transform="rotate(18 206 298)"/>
        <rect x="286" y="279" width="4" height="4" transform="rotate(36 288 281)"/>
        <rect x="319" y="333" width="5" height="5" transform="rotate(18 321 335)"/>
        <rect x="183" y="350" width="4" height="4" transform="rotate(32 185 352)"/>
        <rect x="247" y="322" width="3" height="3" transform="rotate(45 248 323)"/>
        <rect x="273" y="374" width="5" height="5" transform="rotate(12 275 376)"/>
        <rect x="227" y="390" width="4" height="4" transform="rotate(30 229 392)"/>
      </g>

      <!-- crystalline sediment -->
      <g stroke="#73b8c9" stroke-width="1">
        <g transform="translate(177 397)">
          <path d="M0 23 L16 4 L36 12 L31 34 L10 39Z" fill="url(#salt)"/>
          <path d="M16 4 L18 25 L0 23Z" fill="#ffffff" opacity=".7"/>
          <path d="M18 25 L36 12 L31 34Z" fill="url(#saltSide)"/>
        </g>
        <g transform="translate(215 408) scale(.85)">
          <path d="M0 23 L16 4 L36 12 L31 34 L10 39Z" fill="url(#salt)"/>
          <path d="M16 4 L18 25 L0 23Z" fill="#ffffff" opacity=".75"/>
          <path d="M18 25 L36 12 L31 34Z" fill="url(#saltSide)"/>
        </g>
        <g transform="translate(255 396) scale(1.1)">
          <path d="M0 23 L16 4 L36 12 L31 34 L10 39Z" fill="url(#salt)"/>
          <path d="M16 4 L18 25 L0 23Z" fill="#ffffff" opacity=".78"/>
          <path d="M18 25 L36 12 L31 34Z" fill="url(#saltSide)"/>
        </g>
        <g transform="translate(302 407) scale(.8)">
          <path d="M0 23 L16 4 L36 12 L31 34 L10 39Z" fill="url(#salt)"/>
          <path d="M16 4 L18 25 L0 23Z" fill="#ffffff" opacity=".76"/>
          <path d="M18 25 L36 12 L31 34Z" fill="url(#saltSide)"/>
        </g>
        <g transform="translate(333 391) scale(.67)">
          <path d="M0 23 L16 4 L36 12 L31 34 L10 39Z" fill="url(#salt)"/>
          <path d="M16 4 L18 25 L0 23Z" fill="#ffffff" opacity=".72"/>
          <path d="M18 25 L36 12 L31 34Z" fill="url(#saltSide)"/>
        </g>
      </g>

      <g fill="#effcff" opacity=".72" stroke="#8ec8d5" stroke-width=".8">
        <path d="M194 385 l10-12 12 5-3 14-13 4z"/>
        <path d="M237 374 l8-10 11 5-2 12-12 3z"/>
        <path d="M282 386 l12-13 13 7-3 15-15 3z"/>
        <path d="M319 373 l8-9 10 5-2 11-11 3z"/>
      </g>
    </g>

    <!-- glass body -->
    <path d="M128 82 L384 82 L348 430 Q346 447 328 451 L184 451 Q166 447 164 430Z"
      fill="url(#glass)" stroke="#bdebf4" stroke-width="2.2" opacity=".9"/>
    <path d="M145 101 L367 101 L337 427 Q336 438 325 438 L187 438 Q176 438 175 427Z"
      fill="none" stroke="#ffffff" stroke-opacity=".46" stroke-width="1.4"/>

    <!-- glass side refractions -->
    <path d="M143 111 L159 416 Q160 432 174 441" fill="none"
      stroke="#ffffff" stroke-width="7" opacity=".25" filter="url(#soft)"/>
    <path d="M368 111 L347 419 Q345 435 334 442" fill="none"
      stroke="#8ed7e6" stroke-width="5" opacity=".24" filter="url(#soft)"/>
    <path d="M157 130 L178 403" fill="none" stroke="#ffffff" stroke-width="2" opacity=".7"/>
    <path d="M350 143 L332 393" fill="none" stroke="#ffffff" stroke-width="1.5" opacity=".5"/>

    <!-- beaker rim -->
    <ellipse cx="256" cy="82" rx="129" ry="18" fill="#dcf8ff" opacity=".18"
      stroke="#ffffff" stroke-width="2.5"/>
    <ellipse cx="256" cy="82" rx="116" ry="10" fill="#8bd6e5" opacity=".13"
      stroke="#ffffff" stroke-opacity=".66" stroke-width="1.5"/>
    <path d="M127 80 Q256 59 385 80 L384 94 Q256 75 128 94Z"
      fill="url(#glassEdge)" opacity=".62"/>
    <path d="M133 82 Q256 65 379 82" fill="none" stroke="#ffffff" stroke-width="2" opacity=".82"/>

    <!-- subtle graduation marks -->
    <g stroke="#ffffff" stroke-width="1.4" opacity=".35">
      <path d="M151 188h22"/><path d="M149 226h19"/><path d="M146 264h22"/>
      <path d="M143 302h18"/><path d="M140 340h20"/>
    </g>

    <!-- front highlight -->
    <path d="M205 112 Q195 224 204 382" fill="none"
      stroke="#ffffff" stroke-width="8" stroke-linecap="round" opacity=".16" filter="url(#glow)"/>
    <path d="M204 123 Q198 238 207 354" fill="none"
      stroke="#ffffff" stroke-width="2.5" stroke-linecap="round" opacity=".58"/>
  `;

  stage.appendChild(svg);
}