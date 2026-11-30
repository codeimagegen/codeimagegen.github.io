async function render(stage) {
  stage.innerHTML = "";
  stage.style.cssText = "width:512px;height:512px;overflow:hidden;background:#d9eff7;";
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 512 512");
  svg.setAttribute("width", "512");
  svg.setAttribute("height", "512");
  svg.setAttribute("preserveAspectRatio", "xMidYMid slice");
  svg.innerHTML = `
  <defs>
    <linearGradient id="sky" x2="0" y2="1">
      <stop stop-color="#73b8dc"/><stop offset=".62" stop-color="#d4e8dc"/><stop offset="1" stop-color="#f4d69e"/>
    </linearGradient>
    <radialGradient id="sun"><stop stop-color="#fff9c8" stop-opacity=".95"/><stop offset="1" stop-color="#fff9c8" stop-opacity="0"/></radialGradient>
    <linearGradient id="grass" x2="0" y2="1"><stop stop-color="#99c873"/><stop offset="1" stop-color="#315c3d"/></linearGradient>
    <linearGradient id="mane" x2=".8" y2="1"><stop stop-color="#7f351d"/><stop offset=".5" stop-color="#bd6030"/><stop offset="1" stop-color="#4d211c"/></linearGradient>
    <linearGradient id="lion" x2="0" y2="1"><stop stop-color="#d99143"/><stop offset=".7" stop-color="#a85c2d"/><stop offset="1" stop-color="#713620"/></linearGradient>
    <linearGradient id="dog" x2="0" y2="1"><stop stop-color="#e8c28b"/><stop offset=".65" stop-color="#a66b42"/><stop offset="1" stop-color="#70402f"/></linearGradient>
    <filter id="blur"><feGaussianBlur stdDeviation="10"/></filter>
    <filter id="soft"><feGaussianBlur stdDeviation="3"/></filter>
    <filter id="glow"><feGaussianBlur stdDeviation="2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
    <filter id="shadow"><feGaussianBlur in="SourceAlpha" stdDeviation="5"/><feOffset dy="5"/><feComponentTransfer><feFuncA type="linear" slope=".3"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>

  <rect width="512" height="512" fill="url(#sky)"/>
  <circle cx="390" cy="93" r="115" fill="url(#sun)" filter="url(#blur)"/>
  <path d="M0 275 Q85 220 164 270 T330 260 T512 235 V350 H0Z" fill="#789a73" opacity=".55"/>
  <path d="M0 315 Q110 270 215 310 T420 285 T512 300 V390 H0Z" fill="#496e51" opacity=".65"/>
  <g opacity=".45" fill="#254c3b">
    <path d="M42 313v-72l-25 52h18l-25 35h34l-14-38h20z"/>
    <path d="M455 310v-92l-28 57h20l-26 40h39l-14-38h23z"/>
    <path d="M105 300v-56l-20 39h16l-21 29h27l-12-28h17z"/>
  </g>
  <path d="M0 365 Q130 340 260 365 T512 350 V512 H0Z" fill="url(#grass)"/>
  <g fill="none" stroke="#315c3d" stroke-width="2" opacity=".7">
    <path d="M20 470q5-25 2-43M25 469q16-22 18-36M72 493q-3-27 2-47M82 483q13-22 26-31M463 480q-4-29 2-48M470 470q13-19 28-29M397 499q-4-25 5-40"/>
  </g>

  <ellipse cx="260" cy="385" rx="157" ry="25" fill="#284d38" opacity=".35" filter="url(#soft)"/>

  <!-- jumping lion -->
  <g filter="url(#shadow)" stroke-linejoin="round" stroke-linecap="round">
    <path d="M140 230 C143 180 183 145 241 143 C294 141 332 165 351 204 C361 225 356 252 337 265 C318 277 284 271 259 262 C229 252 181 268 153 255 C140 249 137 239 140 230Z" fill="url(#lion)" stroke="#66351f" stroke-width="3"/>
    <path d="M156 190 C128 178 113 158 122 136 C130 114 157 103 183 108 C199 111 215 122 221 138 C207 156 185 169 156 190Z" fill="url(#mane)" stroke="#5c2b20" stroke-width="3"/>
    <path d="M130 136 C126 119 139 104 156 99 L160 119 C149 126 145 139 145 151 C135 150 130 145 130 136Z" fill="#71301f"/>
    <path d="M191 118 C202 105 215 106 221 114 L217 132 C207 126 199 123 191 118Z" fill="#71301f"/>
    <path d="M145 139 Q169 116 198 130 Q213 137 213 153 Q207 179 177 188 Q151 184 138 164Z" fill="#c9793d" stroke="#71351f" stroke-width="2"/>
    <path d="M151 157 Q166 145 183 151 Q196 155 204 168 Q189 184 166 178 Q153 172 151 157Z" fill="#e5ae6b"/>
    <ellipse cx="170" cy="151" rx="5" ry="4" fill="#191513"/><ellipse cx="199" cy="153" rx="5" ry="4" fill="#191513"/>
    <path d="M174 166q9-6 17 0l-8 6z" fill="#301819"/><path d="M177 173q7 7 16 0" fill="none" stroke="#53231e" stroke-width="2"/>
    <path d="M128 132q-17-17-7-30q15 3 20 22" fill="#9f4d2a"/>
    <path d="M206 133q18-17 27-9q-2 16-18 24" fill="#9f4d2a"/>
    <path d="M266 226 C289 235 318 247 337 263 C351 275 349 289 337 294 C326 298 316 286 304 279 L251 257Z" fill="url(#lion)" stroke="#66351f" stroke-width="3"/>
    <path d="M272 239 C260 252 245 271 238 291 C234 304 239 312 250 309 C263 305 274 286 288 268Z" fill="#bc7139" stroke="#66351f" stroke-width="3"/>
    <path d="M321 270q19 5 30 17q-4 11-17 7l-19-9z" fill="#3d2821"/>
    <path d="M228 202 C205 213 187 230 176 247 C166 262 172 273 184 271 C199 267 210 247 228 234Z" fill="#c4773c" stroke="#66351f" stroke-width="3"/>
    <path d="M218 211 C199 222 183 238 171 251 C161 261 164 273 176 275 C187 275 202 252 224 243Z" fill="#bc7139" stroke="#66351f" stroke-width="3"/>
    <path d="M190 247q-17-4-26 5q1 12 13 12l18-9z" fill="#3b2924"/>
    <path d="M155 231 C139 244 116 245 99 238 C87 233 81 239 86 247 C95 258 122 266 148 254Z" fill="#b86b37" stroke="#66351f" stroke-width="3"/>
    <path d="M145 237 C124 239 104 230 87 220 C76 214 68 219 72 228 C83 244 115 253 145 248Z" fill="#aa6235" stroke="#66351f" stroke-width="3"/>
    <path d="M99 243q-19-2-28 9q8 10 20 4l13-8z" fill="#3b2924"/>
    <path d="M84 221 C61 206 47 191 53 177 C58 166 70 172 81 183 C91 193 99 207 105 220Z" fill="none" stroke="#73341f" stroke-width="7"/>
    <path d="M48 174q-8-10-1-19q13 4 16 17" fill="#8c4024"/>
    <path d="M159 207q-8-20-22-26" fill="none" stroke="#e1a15c" stroke-width="4" opacity=".6"/>
  </g>

  <!-- sparkling dog -->
  <g filter="url(#shadow)" stroke-linejoin="round" stroke-linecap="round">
    <ellipse cx="290" cy="397" rx="70" ry="36" fill="url(#dog)" stroke="#59372d" stroke-width="3"/>
    <path d="M248 383q-28-22-24-50q3-18 22-17q17 2 25 21l5 32z" fill="#a96e46" stroke="#59372d" stroke-width="3"/>
    <path d="M228 324q-16-29-5-45q20 1 31 25l-3 24z" fill="#674037" stroke="#59372d" stroke-width="3"/>
    <path d="M264 342q15-27 39-31q19 3 30 18q10 16 3 35q-10 19-34 20q-29 0-42-17z" fill="url(#dog)" stroke="#59372d" stroke-width="3"/>
    <path d="M298 322q23-15 40-2q11 10 7 25l-13 20l-27-5z" fill="#d39a67"/>
    <path d="M328 342q14-12 28-5q10 8 2 18q-13 10-30 3z" fill="#442b29"/>
    <circle cx="320" cy="333" r="4" fill="#171312"/><circle cx="344" cy="337" r="4" fill="#171312"/>
    <path d="M341 352q9 5 16-2" fill="none" stroke="#5a2d29" stroke-width="3"/>
    <path d="M263 414l-4 39q2 11 14 7l12-39M314 423l5 31q5 10 16 4l3-38" fill="#a66b42" stroke="#59372d" stroke-width="3"/>
    <path d="M258 449h20M316 455h19" stroke="#3b2928" stroke-width="5"/>
    <path d="M344 397q44 4 49-23q-12-6-20 4q-9 13-30 9" fill="none" stroke="#8d573b" stroke-width="10"/>
    <path d="M237 352q-17 13-27 5q-8-8 1-17q11-8 25-2" fill="#bd8055" stroke="#59372d" stroke-width="3"/>
  </g>

  <!-- sparkle field -->
  <g fill="#fffce0" filter="url(#glow)">
    <path d="M224 311l5 16 16 5-16 5-5 16-5-16-16-5 16-5z"/>
    <path d="M367 303l4 13 13 4-13 4-4 14-4-14-13-4 13-4z"/>
    <path d="M382 375l4 14 14 4-14 4-4 15-4-15-14-4 14-4z"/>
    <path d="M278 276l3 10 10 3-10 3-3 11-3-11-10-3 10-3z"/>
    <path d="M401 340l2 7 7 2-7 2-2 8-2-8-7-2 7-2z"/>
    <path d="M205 395l2 7 7 2-7 2-2 8-2-8-7-2 7-2z"/>
  </g>
  <g fill="#fff" opacity=".9"><circle cx="390" cy="278" r="3"/><circle cx="246" cy="288" r="2.5"/><circle cx="416" cy="401" r="3"/><circle cx="216" cy="365" r="2"/></g>
  `;
  stage.appendChild(svg);
}