async function render(stage) {
  stage.innerHTML = "";
  stage.style.position = "relative";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "linear-gradient(180deg, #fafcfd 0%, #f1f5f7 100%)";

  stage.innerHTML = `
  <svg xmlns="http://www.w3.org/2000/svg" width="512" height="512" viewBox="0 0 512 512" role="img" aria-label="Transparent beaker containing supersaturated sodium chloride solution">
    <defs>
      <linearGradient id="glass" x1="0" x2="1">
        <stop offset="0" stop-color="#d7e3e7" stop-opacity=".65"/>
        <stop offset=".12" stop-color="#fff" stop-opacity=".22"/>
        <stop offset=".48" stop-color="#dce9ec" stop-opacity=".08"/>
        <stop offset=".84" stop-color="#fff" stop-opacity=".36"/>
        <stop offset="1" stop-color="#b8cbd1" stop-opacity=".52"/>
      </linearGradient>
      <linearGradient id="liquid" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#e8f5f7" stop-opacity=".55"/>
        <stop offset=".45" stop-color="#d6edf0" stop-opacity=".46"/>
        <stop offset="1" stop-color="#c9e1e5" stop-opacity=".58"/>
      </linearGradient>
      <linearGradient id="rim" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".88"/>
        <stop offset=".55" stop-color="#d7e4e8" stop-opacity=".35"/>
        <stop offset="1" stop-color="#aebfc4" stop-opacity=".45"/>
      </linearGradient>
      <linearGradient id="crystal" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff"/>
        <stop offset=".55" stop-color="#f3f7f7"/>
        <stop offset="1" stop-color="#d4e0e2"/>
      </linearGradient>
      <filter id="shadow" x="-40%" y="-40%" width="180%" height="190%">
        <feGaussianBlur stdDeviation="7"/>
      </filter>
      <clipPath id="inside">
        <path d="M142 132 L370 132 L351 399 Q349 408 339 408 L173 408 Q163 408 161 398 Z"/>
      </clipPath>
    </defs>

    <ellipse cx="256" cy="438" rx="130" ry="15" fill="#73878c" opacity=".18" filter="url(#shadow)"/>
    <ellipse cx="256" cy="433" rx="117" ry="9" fill="#85989d" opacity=".12"/>

    <!-- Clear saturated solution -->
    <g clip-path="url(#inside)">
      <path d="M140 226 Q256 218 372 226 L356 412 L156 412 Z" fill="url(#liquid)"/>
      <ellipse cx="256" cy="226" rx="114" ry="9" fill="#f4fbfc" opacity=".74"/>
      <path d="M144 228 Q256 237 369 228" fill="none" stroke="#b8d4d9" stroke-width="1.2" opacity=".68"/>

      <!-- Fine suspended salt crystals -->
      <g fill="#fff" stroke="#cbd9db" stroke-width=".65" opacity=".75">
        <path d="M197 273 l4-3 4 4-3 4-5-1z"/>
        <path d="M315 296 l3-4 5 2-1 5-5 1z"/>
        <path d="M236 316 l3-3 4 2-1 4-4 1z"/>
        <path d="M285 250 l3-2 3 3-2 3-4-1z"/>
        <path d="M180 337 l3-3 4 2-1 4-4 1z"/>
        <path d="M333 352 l3-3 4 2-2 4-4 1z"/>
        <path d="M264 285 l2-3 4 2-1 4-4 0z"/>
      </g>

      <!-- Crystalline sodium chloride sediment -->
      <g stroke="#c7d5d8" stroke-width="1" stroke-linejoin="round">
        <path d="M157 394 L176 380 L190 386 L203 373 L216 384 L232 375 L246 387 L260 377 L274 385 L290 371 L304 383 L320 376 L339 389 L354 383 L357 412 L155 412 Z"
              fill="#e8eff0"/>
        <path d="M174 389 L183 375 L195 382 L191 396 Z" fill="url(#crystal)"/>
        <path d="M190 396 L195 382 L208 378 L215 393 Z" fill="#f9fbfb"/>
        <path d="M208 393 L216 378 L229 383 L232 398 Z" fill="#e3ecee"/>
        <path d="M229 398 L229 383 L243 377 L252 392 Z" fill="url(#crystal)"/>
        <path d="M252 392 L243 377 L258 373 L267 387 Z" fill="#f8fbfb"/>
        <path d="M267 387 L258 373 L274 379 L281 395 Z" fill="#dce7e9"/>
        <path d="M281 395 L274 379 L290 371 L301 390 Z" fill="url(#crystal)"/>
        <path d="M301 390 L290 371 L307 380 L315 396 Z" fill="#f8fbfb"/>
        <path d="M315 396 L307 380 L321 375 L337 391 Z" fill="#e3ecee"/>
        <path d="M337 391 L321 375 L337 382 L351 395 Z" fill="url(#crystal)"/>
        <path d="M161 401 L178 391 L192 398 L207 393 L222 402 L239 394 L253 402 L271 393 L288 401 L307 393 L325 402 L342 393 L355 402 L355 412 L158 412 Z"
              fill="#f6f9f9"/>
        <path d="M185 402 l7-8 8 7-4 10h-10z" fill="#dce7e9"/>
        <path d="M233 404 l8-10 8 7-2 10h-12z" fill="#fff"/>
        <path d="M286 403 l8-9 10 8-5 10h-11z" fill="#e4edef"/>
        <path d="M326 403 l7-10 9 7-2 10h-11z" fill="#fff"/>
      </g>
    </g>

    <!-- Beaker body, transparent walls -->
    <path d="M135 123 L377 123 L356 401 Q354 416 338 416 L174 416 Q158 416 156 401 Z"
          fill="url(#glass)" stroke="#9db1b7" stroke-width="2"/>
    <path d="M140 130 L371 130 L351 398 Q350 408 339 408 L173 408 Q163 408 161 398 Z"
          fill="none" stroke="#fff" stroke-width="2" opacity=".72"/>
    <path d="M146 140 L164 394 Q165 404 173 405" fill="none" stroke="#fff" stroke-width="5" opacity=".56"/>
    <path d="M363 139 L346 396 Q345 404 338 407" fill="none" stroke="#91a8ae" stroke-width="4" opacity=".28"/>
    <path d="M151 144 L166 362" fill="none" stroke="#fff" stroke-width="2" opacity=".52"/>
    <path d="M356 148 L344 330" fill="none" stroke="#fff" stroke-width="2" opacity=".42"/>

    <!-- Rolled open rim and small pouring lip -->
    <path d="M137 123 Q134 119 138 115 Q142 111 151 113 L361 113 Q371 112 378 117 L390 124 L377 132 L136 132 Z"
          fill="url(#rim)" stroke="#9aafb5" stroke-width="1.8"/>
    <path d="M140 120 Q148 116 158 117 L360 117 Q369 117 380 123" fill="none" stroke="#fff" stroke-width="3" opacity=".9"/>
    <path d="M137 127 Q250 135 377 127" fill="none" stroke="#b8c9cd" stroke-width="1" opacity=".8"/>
    <ellipse cx="256" cy="124" rx="117" ry="8" fill="#f7fbfc" fill-opacity=".17" stroke="#d6e2e5" stroke-width="1"/>

    <!-- Graduations -->
    <g stroke="#8fa5ab" stroke-width="1.4" opacity=".72">
      <path d="M148 190 h22"/><path d="M150 206 h13"/><path d="M149 222 h20"/>
      <path d="M151 254 h13"/><path d="M150 270 h20"/><path d="M152 286 h13"/>
      <path d="M150 318 h20"/><path d="M151 334 h13"/><path d="M149 350 h20"/>
      <path d="M344 190 h18"/><path d="M347 206 h11"/><path d="M345 222 h17"/>
      <path d="M347 254 h11"/><path d="M345 270 h17"/><path d="M347 286 h11"/>
      <path d="M344 318 h17"/><path d="M347 334 h11"/><path d="M344 350 h17"/>
    </g>
    <g fill="#789096" font-family="Arial, sans-serif" font-size="10" opacity=".64">
      <text x="172" y="193">250</text>
      <text x="172" y="225">200</text>
      <text x="172" y="273">150</text>
      <text x="172" y="321">100</text>
    </g>

    <!-- Glass base highlight -->
    <path d="M174 412 Q255 420 338 412" fill="none" stroke="#fff" stroke-width="3" opacity=".75"/>
    <path d="M180 416 Q256 421 331 416" fill="none" stroke="#91a7ad" stroke-width="1" opacity=".48"/>
  </svg>`;
}