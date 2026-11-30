async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;position:relative;background:#e7e3dc;";
  
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.style.display = "block";
  stage.appendChild(svg);

  svg.innerHTML = `
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="0.9" y2="1">
        <stop offset="0" stop-color="#f2f0eb"/>
        <stop offset=".55" stop-color="#dedbd5"/>
        <stop offset="1" stop-color="#c8c4bd"/>
      </linearGradient>
      <linearGradient id="boxFront" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#faf9f5"/>
        <stop offset=".55" stop-color="#efede7"/>
        <stop offset="1" stop-color="#d8d5ce"/>
      </linearGradient>
      <linearGradient id="boxSide" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stop-color="#bcbab4"/>
        <stop offset="1" stop-color="#e5e2db"/>
      </linearGradient>
      <linearGradient id="plastic" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#343434"/>
        <stop offset=".22" stop-color="#101010"/>
        <stop offset=".55" stop-color="#020202"/>
        <stop offset=".82" stop-color="#151515"/>
        <stop offset="1" stop-color="#000"/>
      </linearGradient>
      <linearGradient id="shine" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".38"/>
        <stop offset=".28" stop-color="#fff" stop-opacity=".04"/>
        <stop offset="1" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <filter id="shadow" x="-30%" y="-30%" width="160%" height="170%">
        <feGaussianBlur in="SourceAlpha" stdDeviation="8"/>
        <feOffset dx="3" dy="8"/>
        <feComponentTransfer><feFuncA type="linear" slope=".28"/></feComponentTransfer>
        <feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge>
      </filter>
      <filter id="soft"><feGaussianBlur stdDeviation="13"/></filter>
    </defs>

    <rect width="512" height="512" fill="url(#bg)"/>
    <ellipse cx="262" cy="461" rx="205" ry="29" fill="#817d76" opacity=".24" filter="url(#soft)"/>
    <path d="M0 385 C130 360 330 373 512 352 L512 512 L0 512Z" fill="#d2cec7" opacity=".34"/>
    
    <!-- box shadow -->
    <path d="M177 76 L395 91 L458 136 L454 410 L248 442 L174 397Z" fill="#625f5a" opacity=".24" filter="url(#shadow)"/>
    
    <!-- box side -->
    <path d="M388 100 L443 133 L441 390 L389 416Z" fill="url(#boxSide)" stroke="#aaa7a1" stroke-width="1"/>
    <path d="M405 132 L425 145 L423 376 L403 386Z" fill="#fff" opacity=".18"/>
    <path d="M391 350 L438 370" stroke="#99968f" stroke-width="1" opacity=".55"/>
    
    <!-- box top -->
    <path d="M178 76 L388 100 L443 133 L231 111Z" fill="#d3d0c9" stroke="#aaa7a1" stroke-width="1"/>
    <path d="M194 80 L384 101 L420 124 L234 105Z" fill="#ebe9e4" opacity=".76"/>
    
    <!-- box front -->
    <path d="M178 76 L388 100 L389 416 L178 392Z" fill="url(#boxFront)" stroke="#aaa7a1" stroke-width="1"/>
    <path d="M183 81 L383 103 L383 408 L183 386Z" fill="none" stroke="#fff" stroke-opacity=".72"/>
    
    <!-- box typography -->
    <g fill="#151515">
      <text x="198" y="122" font-family="Arial, Helvetica, sans-serif" font-size="12" font-weight="700" letter-spacing=".6">BE@RBRICK™</text>
      <text x="198" y="139" font-family="Arial, Helvetica, sans-serif" font-size="7.2" font-weight="600" letter-spacing=".35">15th Anniversary</text>
      <line x1="198" y1="150" x2="365" y2="162" stroke="#151515" stroke-width=".8"/>
      <text x="198" y="357" font-family="Arial, Helvetica, sans-serif" font-size="5.5" letter-spacing=".15">Puckele Odes Buicking • Mealibs</text>
      <text x="198" y="369" font-family="Arial, Helvetica, sans-serif" font-size="5.5" letter-spacing=".15">Cimenes de Baimares • Choff Morissy</text>
      <text x="198" y="379" font-family="Arial, Helvetica, sans-serif" font-size="4.7" fill="#4c4c4c">© 2015 BE@RBRICK 15th Anniversary Collection</text>
    </g>
    
    <!-- outline bear on packaging -->
    <g fill="none" stroke="#1c1c1c" stroke-width="3" stroke-linejoin="round" stroke-linecap="round">
      <circle cx="285" cy="204" r="30"/>
      <circle cx="264" cy="176" r="12"/>
      <circle cx="306" cy="180" r="12"/>
      <path d="M260 233
               C247 240 244 256 245 278
               L245 313
               L258 313 L259 281
               C266 286 303 286 311 281
               L314 314 L328 314
               L327 276
               C328 254 321 240 310 234
               C322 228 326 217 326 204
               C326 187 315 177 301 173
               C295 168 278 168 271 173
               C255 177 248 187 249 202
               C249 216 255 228 260 233Z"/>
      <path d="M260 249 C247 252 237 261 238 276 L244 294 L255 291 L257 270"/>
      <path d="M310 249 C323 252 333 260 333 275 L327 294 L316 291 L314 270"/>
      <path d="M264 313 L263 327 C264 335 274 337 280 330 L281 317"/>
      <path d="M305 314 L305 328 C304 336 294 337 288 330 L287 317"/>
    </g>
    <circle cx="276" cy="203" r="2.5" fill="#111"/>
    <circle cx="297" cy="205" r="2.5" fill="#111"/>
    <path d="M282 214 Q287 218 291 213" fill="none" stroke="#1c1c1c" stroke-width="1.5"/>

    <!-- figurine shadow -->
    <ellipse cx="133" cy="443" rx="84" ry="19" fill="#4c4a47" opacity=".38" filter="url(#soft)"/>
    
    <!-- figurine behind/arms -->
    <g filter="url(#shadow)">
      <!-- ears -->
      <circle cx="91" cy="180" r="27" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <circle cx="174" cy="180" r="27" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <circle cx="90" cy="179" r="16" fill="#111"/>
      <circle cx="174" cy="179" r="16" fill="#111"/>
      <!-- head -->
      <path d="M91 192
               C103 177 153 176 167 192
               C181 208 179 248 170 269
               C161 290 108 291 98 269
               C89 248 87 208 91 192Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <!-- torso -->
      <path d="M105 272
               C91 277 81 290 78 310
               L73 367
               C72 385 86 397 100 396
               L168 396
               C184 395 193 383 191 366
               L186 308
               C184 289 174 278 162 273
               C150 281 118 281 105 272Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <!-- left arm -->
      <path d="M80 299 C65 306 58 321 60 342 L68 374
               C71 386 84 390 94 382 L104 358 L103 316Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <!-- right arm -->
      <path d="M186 298 C201 305 208 321 206 342 L199 374
               C196 386 183 390 174 382 L164 358 L165 316Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <!-- legs -->
      <path d="M92 382 L128 382 L128 427
               C128 443 118 451 104 449
               C91 447 86 440 87 427Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <path d="M138 382 L174 382 L177 427
               C178 440 171 447 158 449
               C145 451 136 443 137 427Z" fill="url(#plastic)" stroke="#050505" stroke-width="2"/>
      <!-- feet -->
      <path d="M87 430 C91 444 108 447 126 439 L128 450 C119 460 92 460 84 450Z" fill="#080808"/>
      <path d="M138 450 C145 460 173 460 181 450 L177 438 C163 446 146 444 138 430Z" fill="#080808"/>
      
      <!-- face -->
      <ellipse cx="115" cy="222" rx="7" ry="8.5" fill="#050505"/>
      <ellipse cx="151" cy="222" rx="7" ry="8.5" fill="#050505"/>
      <ellipse cx="133" cy="236" rx="7" ry="5.2" fill="#080808"/>
      <path d="M128 245 Q133 250 139 245" fill="none" stroke="#353535" stroke-width="1.5" stroke-linecap="round"/>
      
      <!-- glossy reflections -->
      <path d="M105 192 C112 184 126 183 136 184
               C119 193 111 211 110 235
               C109 249 114 260 117 267
               C101 259 97 226 105 192Z" fill="url(#shine)" opacity=".55"/>
      <path d="M91 303 C84 318 86 352 94 369" fill="none" stroke="#fff" stroke-opacity=".12" stroke-width="4" stroke-linecap="round"/>
      <path d="M116 284 L116 374" stroke="#fff" stroke-opacity=".06" stroke-width="3"/>
      <ellipse cx="151" cy="204" rx="3" ry="4" fill="#fff" opacity=".14"/>
      <ellipse cx="115" cy="219" rx="1.7" ry="2.2" fill="#fff" opacity=".24"/>
    </g>
    
    <!-- small foreground contact shadows -->
    <ellipse cx="106" cy="451" rx="27" ry="5" fill="#373532" opacity=".22"/>
    <ellipse cx="158" cy="451" rx="27" ry="5" fill="#373532" opacity=".22"/>
  `;
}