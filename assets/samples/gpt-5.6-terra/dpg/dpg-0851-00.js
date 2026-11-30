async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;position:relative;overflow:hidden;background:#e8e8e1;";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";

  svg.innerHTML = `
    <defs>
      <linearGradient id="wall" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#f5f4ed"/>
        <stop offset=".46" stop-color="#e9e8e0"/>
        <stop offset="1" stop-color="#d6d5cc"/>
      </linearGradient>
      <linearGradient id="greenDoor" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#065b35"/>
        <stop offset=".15" stop-color="#138446"/>
        <stop offset=".48" stop-color="#20a450"/>
        <stop offset=".8" stop-color="#0e733b"/>
        <stop offset="1" stop-color="#034d2e"/>
      </linearGradient>
      <linearGradient id="doorLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#4fc36b" stop-opacity=".42"/>
        <stop offset=".18" stop-color="#0b733c" stop-opacity=".04"/>
        <stop offset="1" stop-color="#012c20" stop-opacity=".25"/>
      </linearGradient>
      <linearGradient id="pavement" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#b8b8ae"/>
        <stop offset="1" stop-color="#8e908a"/>
      </linearGradient>
      <linearGradient id="leather" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#8a5a32"/>
        <stop offset=".45" stop-color="#56331d"/>
        <stop offset="1" stop-color="#25150f"/>
      </linearGradient>
      <filter id="noise">
        <feTurbulence type="fractalNoise" baseFrequency=".7" numOctaves="3" seed="11" result="n"/>
        <feColorMatrix in="n" type="saturate" values="0"/>
        <feComponentTransfer><feFuncA type="table" tableValues="0 .12"/></feComponentTransfer>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="2.2"/></filter>
      <filter id="shadow"><feGaussianBlur in="SourceAlpha" stdDeviation="3"/><feOffset dx="2" dy="4"/><feComponentTransfer><feFuncA type="linear" slope=".38"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    </defs>

    <!-- weathered building wall -->
    <rect width="512" height="455" fill="url(#wall)"/>
    <rect width="512" height="455" filter="url(#noise)" opacity=".45"/>
    <path d="M0 72 C45 68 66 78 112 73 S188 68 238 74 S335 66 410 73 S472 70 512 65" fill="none" stroke="#d0d0c8" stroke-width="2" opacity=".6"/>
    <path d="M0 219 C79 223 130 216 196 221 S339 215 512 220" fill="none" stroke="#d3d2ca" stroke-width="2" opacity=".45"/>

    <!-- wall grime and stains -->
    <g opacity=".24" fill="none" stroke-linecap="round">
      <path d="M22 37 C18 90 27 131 20 172 C16 199 29 221 22 260" stroke="#807e72" stroke-width="5" filter="url(#soft)"/>
      <path d="M32 39 C29 102 37 156 30 205" stroke="#77756d" stroke-width="1.7"/>
      <path d="M95 2 C90 55 98 96 91 147" stroke="#a09e92" stroke-width="3" filter="url(#soft)"/>
      <path d="M401 13 C398 67 406 104 397 162 C393 191 403 236 392 273" stroke="#848277" stroke-width="5" filter="url(#soft)"/>
      <path d="M417 52 C412 111 421 135 416 193" stroke="#77766d" stroke-width="1.5"/>
      <path d="M472 128 C462 164 473 203 463 252" stroke="#a09e94" stroke-width="6" filter="url(#soft)"/>
      <path d="M280 280 C278 308 283 338 276 370" stroke="#98978c" stroke-width="4" filter="url(#soft)"/>
      <path d="M34 330 C77 322 104 333 135 328" stroke="#a3a197" stroke-width="5" filter="url(#soft)"/>
      <path d="M431 335 C457 326 483 334 506 327" stroke="#89877d" stroke-width="5" filter="url(#soft)"/>
    </g>
    <g fill="#77756b" opacity=".17">
      <circle cx="45" cy="116" r="3"/><circle cx="63" cy="293" r="4"/><circle cx="109" cy="314" r="2"/>
      <circle cx="380" cy="268" r="5"/><circle cx="464" cy="293" r="3"/><circle cx="450" cy="77" r="2"/>
      <ellipse cx="31" cy="389" rx="12" ry="3"/><ellipse cx="482" cy="382" rx="16" ry="4"/>
    </g>

    <!-- door recess, frame and threshold -->
    <rect x="119" y="28" width="205" height="404" rx="1" fill="#b7b7ac"/>
    <rect x="124" y="25" width="196" height="407" fill="#484f42"/>
    <rect x="130" y="31" width="184" height="396" fill="url(#greenDoor)"/>
    <rect x="135" y="36" width="7" height="384" fill="#63c574" opacity=".4"/>
    <rect x="142" y="37" width="165" height="384" fill="url(#doorLight)"/>
    <rect x="125" y="25" width="195" height="8" fill="#d6d6cc"/>
    <rect x="122" y="25" width="6" height="408" fill="#a7a79d"/>
    <rect x="316" y="27" width="6" height="405" fill="#8c8e84"/>

    <!-- door panels -->
    <g fill="none" stroke="#03562f" opacity=".72">
      <rect x="151" y="57" width="135" height="143" stroke-width="5"/>
      <rect x="151" y="220" width="135" height="163" stroke-width="5"/>
      <rect x="158" y="64" width="121" height="129" stroke="#3db960" stroke-width="1.3" opacity=".65"/>
      <rect x="158" y="227" width="121" height="149" stroke="#3db960" stroke-width="1.3" opacity=".65"/>
    </g>
    <path d="M171 48 C163 121 174 165 167 195 M251 47 C260 98 252 145 258 190 M180 238 C173 290 183 338 178 378" stroke="#003c28" stroke-width="3" opacity=".18" filter="url(#soft)"/>
    <path d="M292 48 C287 121 296 178 288 221 M145 327 C185 320 226 329 274 322" stroke="#b1e48f" stroke-width="2" opacity=".15"/>
    <circle cx="283" cy="214" r="8" fill="#a5ae90" stroke="#31503c" stroke-width="2"/>
    <circle cx="281" cy="212" r="3" fill="#e3d1a1"/>
    <rect x="111" y="428" width="224" height="10" fill="#777a70"/>
    <rect x="105" y="438" width="238" height="7" fill="#5d6059"/>

    <!-- pavement -->
    <rect y="445" width="512" height="67" fill="url(#pavement)"/>
    <path d="M0 456 C96 449 151 461 245 453 S410 461 512 451" fill="none" stroke="#73766e" stroke-width="2" opacity=".65"/>
    <path d="M14 488 L125 484 M198 501 L317 494 M390 480 L510 478" stroke="#777970" stroke-width="1" opacity=".55"/>
    <g opacity=".22" fill="#555850"><ellipse cx="77" cy="466" rx="18" ry="3"/><ellipse cx="407" cy="468" rx="30" ry="4"/><circle cx="360" cy="493" r="2"/><circle cx="25" cy="500" r="2"/></g>

    <!-- bicycle ground shadow -->
    <ellipse cx="304" cy="453" rx="145" ry="16" fill="#30352f" opacity=".25" filter="url(#soft)"/>

    <!-- bicycle -->
    <g filter="url(#shadow)">
      <!-- wheels -->
      <g fill="none">
        <circle cx="217" cy="393" r="72" stroke="#111514" stroke-width="6"/>
        <circle cx="217" cy="393" r="67.5" stroke="#777b73" stroke-width="1.3"/>
        <circle cx="390" cy="393" r="72" stroke="#101313" stroke-width="6"/>
        <circle cx="390" cy="393" r="67.5" stroke="#777b73" stroke-width="1.3"/>
        <g stroke="#5e625d" stroke-width=".8" opacity=".72">
          <path d="M217 393L217 321 M217 393L253 331 M217 393L279 358 M217 393L289 393 M217 393L278 430 M217 393L253 455 M217 393L217 465 M217 393L181 455 M217 393L155 429 M217 393L145 393 M217 393L155 357 M217 393L181 331"/>
          <path d="M390 393L390 321 M390 393L426 331 M390 393L452 357 M390 393L462 393 M390 393L452 429 M390 393L426 455 M390 393L390 465 M390 393L354 455 M390 393L328 429 M390 393L318 393 M390 393L328 357 M390 393L354 331"/>
        </g>
        <circle cx="217" cy="393" r="7" fill="#202522" stroke="#9a9d92" stroke-width="1"/>
        <circle cx="390" cy="393" r="7" fill="#202522" stroke="#9a9d92" stroke-width="1"/>
      </g>

      <!-- frame -->
      <g fill="none" stroke-linejoin="round" stroke-linecap="round">
        <path d="M217 393 L271 284 L337 394 Z" stroke="#111714" stroke-width="8"/>
        <path d="M271 284 L344 294 L337 394" stroke="#111714" stroke-width="8"/>
        <path d="M217 393 L337 394" stroke="#202825" stroke-width="5"/>
        <path d="M271 284 L259 248" stroke="#111714" stroke-width="7"/>
        <path d="M344 294 L370 247" stroke="#121815" stroke-width="7"/>
        <path d="M337 394 L390 393" stroke="#111714" stroke-width="6"/>
        <path d="M217 393 L204 365" stroke="#111714" stroke-width="5"/>
        <path d="M276 289 L334 298" stroke="#536259" stroke-width="1.5" opacity=".8"/>
      </g>

      <!-- crank, chain -->
      <circle cx="337" cy="394" r="18" fill="none" stroke="#252b27" stroke-width="4"/>
      <circle cx="337" cy="394" r="4" fill="#b0b4a4"/>
      <path d="M338 393 L360 410 L379 410" fill="none" stroke="#171c19" stroke-width="5" stroke-linecap="round"/>
      <path d="M333 407 L224 407" stroke="#5c625a" stroke-width="2"/>
      <path d="M337 382 L224 382" stroke="#222824" stroke-width="2"/>

      <!-- seat post and worn leather saddle -->
      <path d="M259 249 L256 225" stroke="#161b18" stroke-width="7"/>
      <path d="M232 220 C239 211 268 210 280 219 C278 226 268 231 248 230 C239 229 233 226 232 220Z" fill="url(#leather)" stroke="#1b1712" stroke-width="3"/>
      <path d="M240 219 C250 216 264 217 273 221" fill="none" stroke="#bd8751" stroke-width="1.4" opacity=".7"/>
      <path d="M252 213 L250 227 M264 214 L262 228" stroke="#2d1b12" stroke-width="1" opacity=".7"/>

      <!-- handlebars -->
      <path d="M370 247 L380 216 L410 211" fill="none" stroke="#121714" stroke-width="7" stroke-linecap="round"/>
      <path d="M379 217 C392 224 408 224 423 217" fill="none" stroke="#111614" stroke-width="6" stroke-linecap="round"/>
      <path d="M405 211 L427 202" stroke="#101513" stroke-width="7" stroke-linecap="round"/>
      <path d="M416 220 L432 230" stroke="#111614" stroke-width="5" stroke-linecap="round"/>
      <path d="M397 213 L408 211 M421 205 L430 202" stroke="#777b73" stroke-width="1.3" opacity=".8"/>
      <path d="M408 222 C408 241 400 250 392 260" fill="none" stroke="#222925" stroke-width="2"/>
      <!-- cable -->
      <path d="M415 217 C454 255 432 307 398 338" fill="none" stroke="#242a26" stroke-width="1.6"/>
      <path d="M377 220 C342 232 349 263 350 293" fill="none" stroke="#292f2a" stroke-width="1.4"/>
    </g>

    <g opacity=".2" stroke="#6c6b61" stroke-width="2">
      <path d="M350 83 C361 109 346 141 355 165"/>
      <path d="M75 178 C84 205 70 234 79 257"/>
    </g>
  `;

  stage.appendChild(svg);
}