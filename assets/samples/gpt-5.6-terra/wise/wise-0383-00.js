async function render(stage) {
  stage.innerHTML = "";
  stage.style.margin = "0";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.overflow = "hidden";
  stage.style.background = "#f5f0e8";

  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("xmlns", svgNS);

  svg.innerHTML = `
    <defs>
      <radialGradient id="bg" cx="50%" cy="38%" r="78%">
        <stop offset="0%" stop-color="#fffdf7"/>
        <stop offset="100%" stop-color="#e8dfd2"/>
      </radialGradient>

      <linearGradient id="trachea" x1="0" x2="1">
        <stop offset="0" stop-color="#c6a68f"/>
        <stop offset=".32" stop-color="#f4d6bd"/>
        <stop offset=".55" stop-color="#fff2df"/>
        <stop offset=".8" stop-color="#d4aa90"/>
        <stop offset="1" stop-color="#9e7868"/>
      </linearGradient>

      <radialGradient id="lungLeft" cx="70%" cy="35%" r="78%">
        <stop offset="0" stop-color="#f7b6a9"/>
        <stop offset=".42" stop-color="#e88680"/>
        <stop offset=".78" stop-color="#bd5959"/>
        <stop offset="1" stop-color="#783b46"/>
      </radialGradient>

      <radialGradient id="lungRight" cx="28%" cy="35%" r="78%">
        <stop offset="0" stop-color="#f9beb0"/>
        <stop offset=".42" stop-color="#e98b85"/>
        <stop offset=".78" stop-color="#be5c5e"/>
        <stop offset="1" stop-color="#773b48"/>
      </radialGradient>

      <linearGradient id="bronchus" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff0d7"/>
        <stop offset=".36" stop-color="#e8af8d"/>
        <stop offset=".72" stop-color="#a75e50"/>
        <stop offset="1" stop-color="#713a40"/>
      </linearGradient>

      <filter id="shadow" x="-30%" y="-25%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="7"/>
        <feOffset dx="1" dy="8" result="offset"/>
        <feColorMatrix in="offset" type="matrix"
          values="0 0 0 0 0.2  0 0 0 0 0.08  0 0 0 0 0.08  0 0 0 .35 0"/>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>

      <filter id="soft">
        <feGaussianBlur stdDeviation="1.1"/>
      </filter>

      <clipPath id="clipL">
        <path d="M236 148 C209 133 168 139 139 165 C107 194 91 243 96 306 C100 362 123 411 163 433 C187 446 215 445 235 427 C248 415 252 396 252 370 L252 199 C252 174 246 156 236 148Z"/>
      </clipPath>
      <clipPath id="clipR">
        <path d="M276 148 C302 133 344 139 373 165 C405 194 421 243 416 306 C412 362 389 411 349 433 C325 446 297 445 277 427 C264 415 260 396 260 370 L260 199 C260 174 266 156 276 148Z"/>
      </clipPath>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="256" cy="455" rx="166" ry="22" fill="#997b70" opacity=".18" filter="url(#soft)"/>

    <g filter="url(#shadow)">
      <path d="M236 148 C209 133 168 139 139 165 C107 194 91 243 96 306 C100 362 123 411 163 433 C187 446 215 445 235 427 C248 415 252 396 252 370 L252 199 C252 174 246 156 236 148Z"
        fill="url(#lungLeft)" stroke="#713b48" stroke-width="3"/>
      <path d="M276 148 C302 133 344 139 373 165 C405 194 421 243 416 306 C412 362 389 411 349 433 C325 446 297 445 277 427 C264 415 260 396 260 370 L260 199 C260 174 266 156 276 148Z"
        fill="url(#lungRight)" stroke="#713b48" stroke-width="3"/>

      <g clip-path="url(#clipL)" opacity=".42" fill="none" stroke="#ffd8c3" stroke-width="1.1">
        <path d="M108 230 C147 212 184 213 239 245"/>
        <path d="M99 271 C144 247 193 254 251 291"/>
        <path d="M101 317 C148 291 197 307 250 343"/>
        <path d="M113 365 C151 342 204 352 246 389"/>
        <path d="M134 404 C169 383 205 390 237 418"/>
        <path d="M149 163 C160 218 161 328 171 437"/>
        <path d="M191 143 C184 222 195 335 203 442"/>
        <path d="M226 157 C219 232 228 324 227 426"/>
      </g>

      <g clip-path="url(#clipR)" opacity=".42" fill="none" stroke="#ffd8c3" stroke-width="1.1">
        <path d="M404 230 C365 212 328 213 273 245"/>
        <path d="M413 271 C368 247 319 254 261 291"/>
        <path d="M411 317 C364 291 315 307 262 343"/>
        <path d="M399 365 C361 342 308 352 266 389"/>
        <path d="M378 404 C343 383 307 390 275 418"/>
        <path d="M363 163 C352 218 351 328 341 437"/>
        <path d="M321 143 C328 222 317 335 309 442"/>
        <path d="M286 157 C293 232 284 324 285 426"/>
      </g>

      <g opacity=".22" fill="#ffe9dc">
        <circle cx="146" cy="209" r="12"/><circle cx="184" cy="184" r="8"/><circle cx="211" cy="234" r="15"/>
        <circle cx="137" cy="283" r="16"/><circle cx="182" cy="320" r="13"/><circle cx="221" cy="371" r="17"/>
        <circle cx="158" cy="391" r="13"/><circle cx="366" cy="209" r="12"/><circle cx="328" cy="184" r="8"/>
        <circle cx="301" cy="234" r="15"/><circle cx="375" cy="283" r="16"/><circle cx="330" cy="320" r="13"/>
        <circle cx="291" cy="371" r="17"/><circle cx="354" cy="391" r="13"/>
      </g>

      <path d="M243 65 C243 53 269 53 269 65 L268 144 C268 157 263 168 256 175 C249 168 244 157 244 144Z"
        fill="url(#trachea)" stroke="#835f58" stroke-width="2.5"/>

      <g fill="none" stroke="#8c695f" opacity=".8" stroke-width="2">
        <path d="M244 77 L268 77"/><path d="M244 89 L268 89"/><path d="M244 101 L268 101"/>
        <path d="M244 113 L268 113"/><path d="M244 125 L268 125"/><path d="M244 137 L268 137"/>
      </g>

      <path d="M256 164 C246 179 233 188 220 196 C201 208 190 222 180 242"
        fill="none" stroke="#774443" stroke-width="17" stroke-linecap="round"/>
      <path d="M256 164 C266 179 279 188 292 196 C311 208 322 222 332 242"
        fill="none" stroke="#774443" stroke-width="17" stroke-linecap="round"/>

      <g fill="none" stroke="url(#bronchus)" stroke-linecap="round" stroke-linejoin="round">
        <path d="M256 158 C247 177 231 185 215 197 C196 211 187 231 176 253" stroke-width="12"/>
        <path d="M256 158 C265 177 281 185 297 197 C316 211 325 231 336 253" stroke-width="12"/>

        <path d="M218 197 C198 202 181 213 164 228" stroke-width="7"/>
        <path d="M216 201 C225 219 229 239 231 258" stroke-width="6"/>
        <path d="M176 250 C156 255 141 267 126 283" stroke-width="6"/>
        <path d="M176 251 C185 270 187 289 185 309" stroke-width="6"/>
        <path d="M185 309 C168 322 157 338 151 356" stroke-width="4"/>
        <path d="M185 309 C201 322 212 337 219 354" stroke-width="4"/>
        <path d="M164 228 C151 229 137 238 125 250" stroke-width="4"/>
        <path d="M231 258 C217 271 210 287 207 304" stroke-width="4"/>

        <path d="M294 197 C314 202 331 213 348 228" stroke-width="7"/>
        <path d="M296 201 C287 219 283 239 281 258" stroke-width="6"/>
        <path d="M336 250 C356 255 371 267 386 283" stroke-width="6"/>
        <path d="M336 251 C327 270 325 289 327 309" stroke-width="6"/>
        <path d="M327 309 C344 322 355 338 361 356" stroke-width="4"/>
        <path d="M327 309 C311 322 300 337 293 354" stroke-width="4"/>
        <path d="M348 228 C361 229 375 238 387 250" stroke-width="4"/>
        <path d="M281 258 C295 271 302 287 305 304" stroke-width="4"/>
      </g>

      <g fill="#f6d2b4" opacity=".9">
        <circle cx="125" cy="250" r="4"/><circle cx="151" cy="356" r="4"/><circle cx="219" cy="354" r="4"/>
        <circle cx="207" cy="304" r="4"/><circle cx="386" cy="283" r="4"/><circle cx="361" cy="356" r="4"/>
        <circle cx="293" cy="354" r="4"/><circle cx="305" cy="304" r="4"/>
      </g>

      <path d="M256 179 C248 197 247 229 248 263 C249 295 245 330 238 360 C234 379 235 399 247 418"
        fill="none" stroke="#7b3d46" stroke-width="4" opacity=".55"/>
      <path d="M256 179 C264 197 265 229 264 263 C263 295 267 330 274 360 C278 379 277 399 265 418"
        fill="none" stroke="#7b3d46" stroke-width="4" opacity=".55"/>
    </g>

    <g fill="#6c4650" opacity=".8">
      <text x="256" y="477" text-anchor="middle" font-family="Georgia, serif" font-size="18" letter-spacing="3">LUNGS</text>
      <text x="256" y="495" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" letter-spacing="1.7">PRIMARY ORGAN OF GAS EXCHANGE</text>
    </g>
  `;

  stage.appendChild(svg);
}