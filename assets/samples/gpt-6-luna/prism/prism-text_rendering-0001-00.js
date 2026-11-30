async function render(stage) {
  stage.innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" width="100%" height="100%" role="img" aria-label="A WHISTLEPIG rye whiskey bottle between two whiskey glasses">
      <defs>
        <linearGradient id="bg" x2="0" y2="1">
          <stop stop-color="#252421"/><stop offset=".58" stop-color="#39352d"/><stop offset="1" stop-color="#171614"/>
        </linearGradient>
        <radialGradient id="glow" cx=".5" cy=".34" r=".64">
          <stop stop-color="#827354" stop-opacity=".48"/><stop offset=".55" stop-color="#594d38" stop-opacity=".16"/><stop offset="1" stop-color="#171614" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="table" x2="0" y2="1">
          <stop stop-color="#4d3826"/><stop offset=".18" stop-color="#312419"/><stop offset="1" stop-color="#17120e"/>
        </linearGradient>
        <linearGradient id="bottleGlass" x1="0" x2="1">
          <stop stop-color="#4b210b"/><stop offset=".12" stop-color="#b66a20"/><stop offset=".3" stop-color="#7c390f"/>
          <stop offset=".52" stop-color="#d38b35"/><stop offset=".68" stop-color="#71300b"/><stop offset=".88" stop-color="#a45116"/><stop offset="1" stop-color="#3b1b0a"/>
        </linearGradient>
        <linearGradient id="neckGlass" x1="0" x2="1">
          <stop stop-color="#54240b"/><stop offset=".25" stop-color="#bb7027"/><stop offset=".52" stop-color="#e0a14a"/><stop offset=".76" stop-color="#7c3b12"/><stop offset="1" stop-color="#3d1d0c"/>
        </linearGradient>
        <linearGradient id="label" x2="0" y2="1">
          <stop stop-color="#f5edda"/><stop offset=".48" stop-color="#e9dfc6"/><stop offset="1" stop-color="#cfc2a4"/>
        </linearGradient>
        <linearGradient id="whisky" x2="0" y2="1">
          <stop stop-color="#d28a36" stop-opacity=".68"/><stop offset=".2" stop-color="#a85b1c" stop-opacity=".85"/><stop offset="1" stop-color="#67300e"/>
        </linearGradient>
        <linearGradient id="glass" x1="0" x2="1">
          <stop stop-color="#d9e0dd" stop-opacity=".12"/><stop offset=".17" stop-color="#f4ffff" stop-opacity=".55"/>
          <stop offset=".35" stop-color="#c8d4d2" stop-opacity=".08"/><stop offset=".76" stop-color="#eaf5f4" stop-opacity=".24"/><stop offset="1" stop-color="#faffff" stop-opacity=".6"/>
        </linearGradient>
        <filter id="shadow" x="-50%" y="-50%" width="200%" height="220%">
          <feGaussianBlur stdDeviation="9"/>
        </filter>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="2"/>
        </filter>
      </defs>

      <rect width="512" height="512" fill="url(#bg)"/>
      <rect width="512" height="430" fill="url(#glow)"/>
      <path d="M0 373 Q125 358 250 370 T512 364 V512 H0Z" fill="url(#table)"/>
      <path d="M0 391 Q102 378 200 389 T512 382" fill="none" stroke="#80613d" stroke-opacity=".2" stroke-width="2"/>
      <path d="M0 463 Q155 452 302 466 T512 455" fill="none" stroke="#a17a4b" stroke-opacity=".12"/>
      <ellipse cx="256" cy="452" rx="161" ry="22" fill="#080706" opacity=".66" filter="url(#shadow)"/>

      <!-- Left tumbler -->
      <ellipse cx="104" cy="430" rx="43" ry="9" fill="#0b0b09" opacity=".65" filter="url(#soft)"/>
      <path d="M66 325 Q66 319 74 319 H134 Q142 319 142 325 L136 414 Q134 430 121 434 H87 Q74 430 72 414Z"
            fill="url(#glass)" stroke="#d9e2dd" stroke-opacity=".67" stroke-width="2"/>
      <path d="M71 370 Q103 365 138 370 L135 414 Q133 427 120 430 H88 Q76 427 74 414Z" fill="url(#whisky)" opacity=".9"/>
      <path d="M71 369 Q104 365 138 369" fill="none" stroke="#efbd6e" stroke-opacity=".75" stroke-width="2"/>
      <ellipse cx="104" cy="325" rx="38" ry="6" fill="#eaf1ef" fill-opacity=".15" stroke="#f2f7f4" stroke-opacity=".72" stroke-width="2"/>
      <path d="M76 329 Q79 393 81 417" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
      <path d="M132 332 Q127 398 125 417" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="2"/>
      <path d="M84 426 Q103 432 126 426" fill="none" stroke="#e8f2ed" stroke-opacity=".78" stroke-width="2"/>

      <!-- Right tumbler -->
      <ellipse cx="409" cy="430" rx="43" ry="9" fill="#0b0b09" opacity=".65" filter="url(#soft)"/>
      <path d="M371 325 Q371 319 379 319 H439 Q447 319 447 325 L441 414 Q439 430 426 434 H392 Q379 430 377 414Z"
            fill="url(#glass)" stroke="#d9e2dd" stroke-opacity=".67" stroke-width="2"/>
      <path d="M376 370 Q408 365 443 370 L440 414 Q438 427 425 430 H393 Q381 427 379 414Z" fill="url(#whisky)" opacity=".9"/>
      <path d="M376 369 Q409 365 443 369" fill="none" stroke="#efbd6e" stroke-opacity=".75" stroke-width="2"/>
      <ellipse cx="409" cy="325" rx="38" ry="6" fill="#eaf1ef" fill-opacity=".15" stroke="#f2f7f4" stroke-opacity=".72" stroke-width="2"/>
      <path d="M381 329 Q384 393 386 417" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="3"/>
      <path d="M437 332 Q432 398 430 417" fill="none" stroke="#fff" stroke-opacity=".38" stroke-width="2"/>
      <path d="M389 426 Q408 432 431 426" fill="none" stroke="#e8f2ed" stroke-opacity=".78" stroke-width="2"/>

      <!-- Bottle silhouette -->
      <path d="M224 82 Q224 75 232 75 H280 Q288 75 288 82 L289 128
               Q289 139 300 147 Q328 165 337 188 Q344 205 344 224
               L344 425 Q344 445 326 449 Q256 460 186 449 Q168 445 168 425
               L168 224 Q168 205 175 188 Q184 165 212 147 Q223 139 223 128Z"
            fill="url(#bottleGlass)" stroke="#321608" stroke-width="3"/>
      <!-- Bottle interior depth and shoulders -->
      <path d="M232 83 L232 128 Q232 146 216 157 Q184 177 181 207 L181 424 Q181 440 195 443"
            fill="none" stroke="#e0a24e" stroke-opacity=".38" stroke-width="5"/>
      <path d="M280 83 L280 128 Q280 146 296 157 Q327 178 331 207 L331 425"
            fill="none" stroke="#2a1208" stroke-opacity=".65" stroke-width="8"/>
      <path d="M191 220 Q256 213 321 220 L321 426 Q256 438 191 426Z" fill="#bc6d24" opacity=".18"/>
      <path d="M198 219 L198 419" stroke="#f2bd68" stroke-opacity=".28" stroke-width="3"/>
      <path d="M314 228 L314 420" stroke="#321509" stroke-opacity=".47" stroke-width="4"/>

      <!-- Neck and closure -->
      <path d="M224 79 H288 V133 Q288 144 279 151 H233 Q224 144 224 133Z" fill="url(#neckGlass)" stroke="#4b230d" stroke-width="2"/>
      <rect x="219" y="66" width="74" height="19" rx="3" fill="#271811" stroke="#9a6938" stroke-width="1.5"/>
      <path d="M222 70 H290 M222 78 H290" stroke="#c29a64" stroke-opacity=".65" stroke-width="1"/>
      <rect x="225" y="85" width="62" height="40" rx="2" fill="#772f13" opacity=".9"/>
      <path d="M229 89 H283 V121 H229Z" fill="#9c4519" stroke="#d69d58" stroke-width="1"/>
      <text x="256" y="104" text-anchor="middle" fill="#f0d9ac" font-family="Georgia,serif" font-size="9" letter-spacing="1.7">PIGGYBACK</text>
      <text x="256" y="116" text-anchor="middle" fill="#f0d9ac" font-family="Georgia,serif" font-size="7" letter-spacing="1">STRAIGHT RYE</text>

      <!-- Main label -->
      <path d="M185 232 Q256 224 327 232 L327 373 Q256 382 185 373Z" fill="#4d2c17" opacity=".56" transform="translate(1 3)"/>
      <path d="M184 229 Q256 221 328 229 L328 370 Q256 379 184 370Z" fill="url(#label)" stroke="#85663a" stroke-width="2"/>
      <path d="M191 236 Q256 230 321 236 L321 363 Q256 371 191 363Z" fill="none" stroke="#9d7d4d" stroke-width="1"/>
      <path d="M196 242 Q256 237 316 242" fill="none" stroke="#b39a6e" stroke-width="1"/>
      <text x="256" y="263" text-anchor="middle" fill="#38291a" font-family="Georgia,'Times New Roman',serif" font-size="22" font-weight="700" letter-spacing="1.7">WHISTLEPIG</text>
      <path d="M211 270 H301" stroke="#786044" stroke-width="1"/>
      <circle cx="256" cy="291" r="15" fill="none" stroke="#88714c" stroke-width="1.5"/>
      <path d="M246 293 Q250 284 255 290 L260 284 Q267 285 267 293 Q263 300 256 301 Q249 299 246 293Z"
            fill="none" stroke="#725b39" stroke-width="1.5"/>
      <path d="M250 288 L248 282 M261 288 L264 282" stroke="#725b39" stroke-width="1.5"/>
      <text x="256" y="321" text-anchor="middle" fill="#332519" font-family="Georgia,'Times New Roman',serif" font-size="13" font-weight="700" letter-spacing="1">SMOKED</text>
      <text x="256" y="339" text-anchor="middle" fill="#332519" font-family="Georgia,'Times New Roman',serif" font-size="13" font-weight="700" letter-spacing=".7">BARREL-AGED RYE</text>
      <path d="M211 347 H301" stroke="#9a8057" stroke-width="1"/>
      <text x="256" y="359" text-anchor="middle" fill="#66543a" font-family="Georgia,serif" font-size="7" letter-spacing="1.8">STRAIGHT RYE WHISKEY</text>

      <!-- Glass highlights and bottle reflections -->
      <path d="M232 159 Q216 168 207 187 Q200 204 200 216" fill="none" stroke="#ffcf7a" stroke-opacity=".32" stroke-width="3"/>
      <path d="M230 160 Q216 171 211 185" fill="none" stroke="#fff1c9" stroke-opacity=".22" stroke-width="1"/>
      <path d="M280 161 Q307 176 318 199" fill="none" stroke="#f9c978" stroke-opacity=".24" stroke-width="2"/>
      <path d="M174 389 Q175 427 184 438" fill="none" stroke="#e5a14e" stroke-opacity=".27" stroke-width="4"/>
      <path d="M338 391 Q337 429 328 439" fill="none" stroke="#f7bd66" stroke-opacity=".24" stroke-width="3"/>
      <ellipse cx="256" cy="449" rx="73" ry="5" fill="#f1bc68" opacity=".16"/>
    </svg>`;
  stage.style.overflow = "hidden";
  stage.style.display = "block";
}