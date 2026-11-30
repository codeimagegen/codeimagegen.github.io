```javascript
async function render(stage) {
  stage.innerHTML = `
    <style>
      .scene { width:512px; height:512px; display:block; font-family:Arial, Helvetica, sans-serif; }
      .label { font-size:12px; font-weight:700; fill:#33414b; letter-spacing:.4px; }
      .small { font-size:9px; font-weight:700; fill:#596772; letter-spacing:.3px; }
    </style>
    <svg class="scene" viewBox="0 0 512 512" xmlns="http://www.w3.org/2000/svg" aria-label="Rooftop satellite dish aimed south">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#82bbdf"/>
          <stop offset=".66" stop-color="#d9e8ee"/>
          <stop offset="1" stop-color="#f3dfc5"/>
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#bdc3c6"/>
          <stop offset="1" stop-color="#747e84"/>
        </linearGradient>
        <linearGradient id="dishFace" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8fbfc"/>
          <stop offset=".55" stop-color="#d9e1e4"/>
          <stop offset="1" stop-color="#aab8be"/>
        </linearGradient>
        <linearGradient id="dishShade" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#a8b4b9"/>
          <stop offset="1" stop-color="#65757d"/>
        </linearGradient>
        <filter id="shadow" x="-30%" y="-30%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="5"/>
        </filter>
        <filter id="soft" x="-30%" y="-30%" width="170%" height="170%">
          <feGaussianBlur stdDeviation="1.4"/>
        </filter>
        <marker id="arrowHead" markerWidth="9" markerHeight="9" refX="7" refY="4.5" orient="auto">
          <path d="M0,0 L8,4.5 L0,9 Z" fill="#ef8c33"/>
        </marker>
      </defs>

      <!-- sky -->
      <rect width="512" height="512" fill="url(#sky)"/>
      <path d="M0 181 C74 150 136 170 206 146 C296 115 398 153 512 122 L512 266 L0 266Z" fill="#eaf0ef" opacity=".44"/>
      <g fill="#fff" opacity=".72">
        <path d="M45 89c9-14 30-13 37 0 12-3 21 4 23 13H28c1-8 7-12 17-13z"/>
        <path d="M193 62c8-12 27-11 34 1 13-4 23 4 24 13h-79c1-8 8-13 21-14z"/>
        <path d="M402 89c7-11 24-10 29 1 11-3 19 4 20 11h-66c1-7 7-11 17-12z"/>
      </g>

      <!-- distant Berlin silhouette -->
      <path d="M0 255 L0 222 L16 222 L16 209 L25 209 L25 226 L39 226 L39 196 L50 196 L50 230
               L65 230 L65 214 L78 214 L78 239 L91 239 L91 204 L105 204 L105 227 L119 227
               L119 217 L128 217 L128 237 L143 237 L143 198 L153 198 L153 231 L169 231
               L169 214 L182 214 L182 238 L195 238 L195 208 L210 208 L210 232 L224 232
               L224 219 L237 219 L237 247 L250 247 L250 201 L262 201 L262 240 L275 240
               L275 219 L286 219 L286 243 L302 243 L302 207 L315 207 L315 232 L328 232
               L328 219 L340 219 L340 242 L353 242 L353 187 L359 187 L359 149 L364 149
               L364 187 L370 187 L370 241 L389 241 L389 210 L405 210 L405 231 L421 231
               L421 201 L437 201 L437 239 L451 239 L451 216 L464 216 L464 235 L479 235
               L479 194 L493 194 L493 227 L512 227 L512 270 L0 270Z"
            fill="#687783" opacity=".64"/>
      <path d="M0 258 C101 251 193 260 282 252 C367 244 450 258 512 250 L512 281 L0 281Z" fill="#53636b" opacity=".62"/>

      <!-- roof -->
      <path d="M0 270 L512 270 L512 512 L0 512Z" fill="url(#roof)"/>
      <path d="M0 278 L512 278" stroke="#e4e6e4" stroke-width="5" opacity=".7"/>
      <path d="M0 287 L512 287" stroke="#667278" stroke-width="2" opacity=".65"/>
      <g stroke="#8f999d" stroke-width="1" opacity=".45">
        <path d="M24 340 L180 512"/>
        <path d="M124 288 L338 512"/>
        <path d="M254 288 L472 512"/>
        <path d="M388 288 L512 414"/>
        <path d="M0 405 L512 405"/>
        <path d="M0 466 L512 466"/>
      </g>

      <!-- satellite in southern sky -->
      <g transform="translate(426 145) rotate(-17)">
        <path d="M-20 -6 L-39 -14 L-39 3 L-20 8Z" fill="#3d657e"/>
        <path d="M20 -6 L39 -14 L39 3 L20 8Z" fill="#3d657e"/>
        <path d="M-36 -12 L-22 -7 M-36 -7 L-22 -2 M23 -7 L36 -12 M23 -2 L36 -7" stroke="#a8d2e4" stroke-width="1"/>
        <rect x="-18" y="-11" width="36" height="21" rx="3" fill="#f1f4ed" stroke="#60727a" stroke-width="2"/>
        <circle cx="0" cy="0" r="5" fill="#ee9a39"/>
        <path d="M-5 12 Q0 24 7 13" fill="none" stroke="#536771" stroke-width="2"/>
      </g>
      <path d="M416 162 Q376 189 349 234" fill="none" stroke="#f7f0c8" stroke-width="2" stroke-dasharray="5 6" opacity=".9"/>

      <!-- dish shadow -->
      <ellipse cx="346" cy="397" rx="96" ry="26" fill="#33434a" opacity=".25" filter="url(#shadow)"/>

      <!-- mounting base -->
      <path d="M297 401 L370 389 L398 406 L327 421Z" fill="#3e4f56"/>
      <path d="M307 398 L368 388 L386 400 L326 412Z" fill="#6e7d82"/>
      <ellipse cx="344" cy="400" rx="28" ry="8" fill="#242f34"/>
      <rect x="332" y="325" width="20" height="75" rx="4" fill="#4c5c62"/>
      <path d="M337 327 L346 325 L346 396 L337 398Z" fill="#89979a"/>
      <ellipse cx="342" cy="327" rx="18" ry="10" fill="#43545a"/>

      <!-- dish rear -->
      <path d="M326 319 C289 293 288 251 321 222 C343 202 384 200 408 219
               C382 229 359 252 348 280 C342 295 339 308 340 324Z"
            fill="url(#dishShade)" stroke="#52646b" stroke-width="2"/>
      <!-- dish bowl face directed toward southern side -->
      <path d="M406 220 C428 239 428 273 404 302
               C383 328 344 338 312 319
               C329 304 340 284 347 263
               C354 242 374 225 406 220Z"
            fill="url(#dishFace)" stroke="#687980" stroke-width="2"/>
      <path d="M404 226 C417 245 414 272 396 293 C378 314 346 320 322 313"
            fill="none" stroke="#fff" stroke-width="3" opacity=".72"/>
      <path d="M351 265 C367 257 383 249 404 239" fill="none" stroke="#718187" stroke-width="3"/>
      <circle cx="350" cy="266" r="8" fill="#596b72" stroke="#d4ddde" stroke-width="2"/>
      <path d="M351 265 L380 242" stroke="#53646b" stroke-width="5" stroke-linecap="round"/>
      <rect x="376" y="234" width="18" height="16" rx="3" fill="#34474e" transform="rotate(-31 385 242)"/>
      <rect x="379" y="236" width="10" height="5" rx="1" fill="#a9c6cc" transform="rotate(-31 384 238)"/>

      <!-- clearly aligned aim arrow on roof: toward S on compass -->
      <path d="M343 376 C334 397 319 417 296 434" fill="none" stroke="#ef8c33" stroke-width="4"
            stroke-linecap="round" marker-end="url(#arrowHead)"/>
      <circle cx="343" cy="376" r="5" fill="#fff4dd" stroke="#ef8c33" stroke-width="2"/>

      <!-- compass rose -->
      <g transform="translate(136 405)">
        <circle r="69" fill="#edf0ed" opacity=".88" stroke="#53636b" stroke-width="2"/>
        <circle r="57" fill="none" stroke="#9aa6a8" stroke-width="1"/>
        <g stroke="#53636b" stroke-width="1.5">
          <path d="M0 -57 L0 57 M-57 0 L57 0"/>
          <path d="M-40 -40 L40 40 M40 -40 L-40 40" stroke="#879397"/>
        </g>
        <path d="M0 -51 L8 0 L0 15 L-8 0Z" fill="#263b46"/>
        <path d="M0 51 L8 0 L0 -15 L-8 0Z" fill="#d9e0df"/>
        <path d="M51 0 L0 8 L-15 0 L0 -8Z" fill="#d9e0df"/>
        <path d="M-51 0 L0 8 L15 0 L0 -8Z" fill="#263b46"/>
        <g fill="#ef8c33">
          <circle cx="0" cy="0" r="4"/>
          <path d="M0 54 l-5 -12 h10z"/>
        </g>
        <text class="label" x="0" y="-75" text-anchor="middle">N</text>
        <text class="small" x="49" y="-49" text-anchor="middle">NE</text>
        <text class="label" x="81" y="4" text-anchor="middle">E</text>
        <text class="small" x="51" y="57" text-anchor="middle">SE</text>
        <text class="label" x="0" y="83" text-anchor="middle">S</text>
        <text class="small" x="-51" y="57" text-anchor="middle">SW</text>
        <text class="label" x="-81" y="4" text-anchor="middle">W</text>
        <text class="small" x="-49" y="-49" text-anchor="middle">NW</text>
      </g>

      <!-- subtle rooftop detail -->
      <g opacity=".65">
        <rect x="429" y="350" width="48" height="30" rx="2" fill="#535f64"/>
        <rect x="433" y="345" width="40" height="10" rx="2" fill="#78858a"/>
        <path d="M440 345 L440 332 M466 345 L466 332" stroke="#46565d" stroke-width="3"/>
      </g>
    </svg>
  `;
}
```