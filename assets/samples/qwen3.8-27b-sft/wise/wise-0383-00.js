async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.overflow = "hidden";
  stage.style.background = "#f7f5f1";

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "100%");
  svg.setAttribute("height", "100%");
  svg.setAttribute("role", "img");
  svg.setAttribute("aria-label", "Human lungs responsible for gas exchange");
  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fffdfa"/>
        <stop offset="1" stop-color="#eeeae3"/>
      </linearGradient>

      <linearGradient id="leftLung" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#e5685b"/>
        <stop offset=".42" stop-color="#ca403c"/>
        <stop offset="1" stop-color="#8c252b"/>
      </linearGradient>

      <linearGradient id="rightLung" x1="1" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#eb7365"/>
        <stop offset=".45" stop-color="#ca403b"/>
        <stop offset="1" stop-color="#8b252b"/>
      </linearGradient>

      <linearGradient id="trachea" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#8f3940"/>
        <stop offset=".48" stop-color="#d65d57"/>
        <stop offset="1" stop-color="#863138"/>
      </linearGradient>

      <linearGradient id="bronchus" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#7d3038"/>
        <stop offset=".5" stop-color="#dc6b60"/>
        <stop offset="1" stop-color="#923239"/>
      </linearGradient>

      <radialGradient id="lobeShine" cx=".28" cy=".16" r=".9">
        <stop offset="0" stop-color="#ffaaa0" stop-opacity=".62"/>
        <stop offset=".42" stop-color="#f57868" stop-opacity=".15"/>
        <stop offset="1" stop-color="#691d26" stop-opacity=".3"/>
      </radialGradient>

      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
        <feOffset dx="0" dy="10" result="o"/>
        <feColorMatrix in="o" type="matrix"
          values="0 0 0 0 0.16  0 0 0 0 0.08  0 0 0 0 0.09  0 0 0 .32 0"/>
        <feBlend in="SourceGraphic"/>
      </filter>

      <filter id="soft" x="-20%" y="-20%" width="140%" height="140%">
        <feGaussianBlur stdDeviation="1.1"/>
      </filter>

      <pattern id="alveoli" width="12" height="11" patternUnits="userSpaceOnUse">
        <circle cx="3" cy="4" r="2.1" fill="#f99584" opacity=".22"/>
        <circle cx="9" cy="7" r="2.6" fill="#78212a" opacity=".23"/>
        <circle cx="8" cy="1" r="1.15" fill="#fff0eb" opacity=".22"/>
      </pattern>

      <clipPath id="leftClip">
        <path d="M246 143 C226 119 196 104 164 109 C116 117 77 167 72 235 C66 311 83 407 126 435 C153 452 193 435 212 397 C233 354 247 291 250 217 C252 181 255 157 246 143Z"/>
      </clipPath>
      <clipPath id="rightClip">
        <path d="M266 143 C286 119 316 104 348 109 C396 117 435 167 440 235 C446 311 429 407 386 435 C359 452 319 435 300 397 C279 354 265 291 262 217 C260 181 257 157 266 143Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="458" rx="174" ry="20" fill="#8b756a" opacity=".18" filter="url(#soft)"/>

    <g filter="url(#shadow)">
      <path d="M244 53 C245 39 247 27 256 22 C265 27 267 39 268 53 L268 135
               C268 148 256 157 244 143Z"
            fill="url(#trachea)"/>

      <g stroke="#722833" stroke-width="2.2" opacity=".8">
        <path d="M246 64 Q256 69 268 64"/>
        <path d="M245 77 Q256 82 269 77"/>
        <path d="M245 90 Q256 95 269 90"/>
        <path d="M245 104 Q256 109 269 104"/>
        <path d="M245 118 Q256 123 269 118"/>
        <path d="M245 132 Q256 137 269 132"/>
      </g>

      <path d="M247 137 C224 148 208 159 191 178 C174 197 161 222 147 254"
            fill="none" stroke="url(#bronchus)" stroke-width="22" stroke-linecap="round"/>
      <path d="M265 137 C288 148 304 159 321 178 C338 197 351 222 365 254"
            fill="none" stroke="url(#bronchus)" stroke-width="22" stroke-linecap="round"/>

      <path d="M246 143 C226 119 196 104 164 109 C116 117 77 167 72 235
               C66 311 83 407 126 435 C153 452 193 435 212 397
               C233 354 247 291 250 217 C252 181 255 157 246 143Z"
            fill="url(#leftLung)"/>
      <path d="M266 143 C286 119 316 104 348 109 C396 117 435 167 440 235
               C446 311 429 407 386 435 C359 452 319 435 300 397
               C279 354 265 291 262 217 C260 181 257 157 266 143Z"
            fill="url(#rightLung)"/>

      <path d="M246 143 C226 119 196 104 164 109 C116 117 77 167 72 235
               C66 311 83 407 126 435 C153 452 193 435 212 397
               C233 354 247 291 250 217 C252 181 255 157 246 143Z"
            fill="url(#lobeShine)"/>
      <path d="M266 143 C286 119 316 104 348 109 C396 117 435 167 440 235
               C446 311 429 407 386 435 C359 452 319 435 300 397
               C279 354 265 291 262 217 C260 181 257 157 266 143Z"
            fill="url(#lobeShine)"/>

      <g clip-path="url(#leftClip)" opacity=".56">
        <rect x="64" y="102" width="190" height="345" fill="url(#alveoli)"/>
      </g>
      <g clip-path="url(#rightClip)" opacity=".56">
        <rect x="258" y="102" width="190" height="345" fill="url(#alveoli)"/>
      </g>

      <path d="M88 206 C125 217 178 214 230 190" fill="none"
            stroke="#77232b" stroke-width="2" opacity=".42"/>
      <path d="M424 206 C387 217 334 214 282 190" fill="none"
            stroke="#77232b" stroke-width="2" opacity=".42"/>

      <path d="M217 274 C180 267 145 259 111 238" fill="none"
            stroke="url(#bronchus)" stroke-width="13" stroke-linecap="round" opacity=".9"/>
      <path d="M295 274 C332 267 367 259 401 238" fill="none"
            stroke="url(#bronchus)" stroke-width="13" stroke-linecap="round" opacity=".9"/>

      <path d="M177 215 C153 224 129 240 113 263" fill="none"
            stroke="url(#bronchus)" stroke-width="8" stroke-linecap="round"/>
      <path d="M176 228 C151 245 141 267 137 292" fill="none"
            stroke="url(#bronchus)" stroke-width="7" stroke-linecap="round"/>
      <path d="M182 260 C157 275 145 299 143 327" fill="none"
            stroke="url(#bronchus)" stroke-width="6.5" stroke-linecap="round"/>

      <path d="M335 215 C359 224 383 240 399 263" fill="none"
            stroke="url(#bronchus)" stroke-width="8" stroke-linecap="round"/>
      <path d="M336 228 C361 245 371 267 375 292" fill="none"
            stroke="url(#bronchus)" stroke-width="7" stroke-linecap="round"/>
      <path d="M330 260 C355 275 367 299 369 327" fill="none"
            stroke="url(#bronchus)" stroke-width="6.5" stroke-linecap="round"/>

      <path d="M246 153 C229 169 219 193 215 219 C210 255 208 310 216 351"
            fill="none" stroke="#f68b7a" stroke-width="3" opacity=".32"/>
      <path d="M266 153 C283 169 293 193 297 219 C302 255 304 310 296 351"
            fill="none" stroke="#f68b7a" stroke-width="3" opacity=".32"/>

      <path d="M107 177 C121 143 154 123 186 124" fill="none"
            stroke="#ffafa1" stroke-width="8" stroke-linecap="round" opacity=".32"/>
      <path d="M405 177 C391 143 358 123 326 124" fill="none"
            stroke="#ffafa1" stroke-width="8" stroke-linecap="round" opacity=".32"/>
    </g>

    <g opacity=".65">
      <circle cx="256" cy="174" r="2.2" fill="#ffd7ce"/>
      <circle cx="256" cy="195" r="1.7" fill="#ffd7ce"/>
      <circle cx="256" cy="216" r="1.2" fill="#ffd7ce"/>
    </g>
  `;

  stage.appendChild(svg);
}