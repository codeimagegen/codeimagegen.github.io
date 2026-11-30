async function render(stage) {
  stage.classList.add('page');

  var link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Oswald:wght@500;600;700&family=IBM+Plex+Mono:wght@400;500&family=Special+Elite&display=swap';
  document.head.appendChild(link);
  try {
    await document.fonts.load('700 16px Oswald');
    await document.fonts.load('400 9px "IBM Plex Mono"');
    await document.fonts.ready;
  } catch (e) {}

  stage.innerHTML = `
  <style>
    .page{
      position:relative;width:512px;height:512px;overflow:hidden;
      box-sizing:border-box;
      background-color:#f1ead3;
      background-image:
        linear-gradient(transparent 254px, rgba(70,48,12,.10) 255px, rgba(70,48,12,.10) 256px, transparent 257px),
        radial-gradient(150px 110px at 88% 93%, rgba(150,105,35,.15), rgba(150,105,35,0) 70%),
        radial-gradient(230px 180px at 7% 10%, rgba(140,100,40,.11), rgba(140,100,40,0) 70%),
        radial-gradient(340px 300px at 50% 46%, rgba(0,0,0,0) 55%, rgba(90,60,20,.14) 100%),
        linear-gradient(rgba(96,124,150,.20) 1px, transparent 1px),
        linear-gradient(90deg, rgba(96,124,150,.20) 1px, transparent 1px),
        linear-gradient(rgba(96,124,150,.36) 1px, transparent 1px),
        linear-gradient(90deg, rgba(96,124,150,.36) 1px, transparent 1px);
      background-size:512px 512px, auto, auto, auto, 8px 8px, 8px 8px, 40px 40px, 40px 40px;
      box-shadow: inset 0 0 70px rgba(110,80,30,.30);
      font-family:'IBM Plex Mono', ui-monospace, monospace;
      color:#161616;
    }
    .frame{position:absolute;inset:5px;border:2px solid #262626;pointer-events:none}
    .frame2{position:absolute;inset:9px;border:1px solid rgba(38,38,38,.65);pointer-events:none}
    .masthead{position:absolute;top:15px;left:20px;right:20px;display:flex;align-items:center;gap:10px}
    .masthead .rule{flex:1;height:3px;border-top:2px solid #262626;border-bottom:1px solid #262626}
    .masthead h1{
      font-family:Oswald,'Arial Narrow',Arial,sans-serif;font-weight:700;font-size:16px;
      letter-spacing:.4px;margin:0;white-space:nowrap;color:#131313;
    }
    .figcap{
      position:absolute;top:345px;left:4px;width:346px;text-align:center;
      font-family:Oswald,Arial,sans-serif;font-weight:600;font-size:9px;letter-spacing:2.2px;color:#333;
    }
    svg.art{position:absolute;left:4px;top:52px;display:block}
    .legend{
      position:absolute;left:356px;top:56px;width:150px;
      background:rgba(253,250,240,.78);border:1.5px solid #1c1c1c;
      padding:6px 8px 7px;box-shadow:2px 2px 0 rgba(0,0,0,.15);
    }
    .legend h2{
      font-family:Oswald,Arial,sans-serif;font-weight:600;font-size:11px;letter-spacing:1px;
      text-align:center;margin:0 0 5px;border-bottom:1px solid #1c1c1c;padding-bottom:3px;color:#141414;
    }
    .legend ol{list-style:none;margin:0;padding:0;font-size:8.6px;line-height:1.68}
    .legend li{white-space:nowrap}
    .legend .note{margin-top:5px;padding-top:4px;border-top:1px dotted #444;font-size:6.8px;line-height:1.4;color:#333}
    .torque{
      position:absolute;left:12px;top:364px;width:332px;
      background:rgba(253,250,240,.78);border:1.5px solid #1c1c1c;
      padding:6px 10px 8px;box-shadow:2px 2px 0 rgba(0,0,0,.15);
    }
    .torque h2{
      font-family:Oswald,Arial,sans-serif;font-weight:600;font-size:11px;letter-spacing:2.5px;
      text-align:center;margin:0 0 5px;display:flex;align-items:center;gap:8px;color:#141414;white-space:nowrap;
    }
    .torque h2::before,.torque h2::after{content:'';flex:1;border-top:1px solid #1c1c1c}
    .trow{display:flex;align-items:baseline;font-size:8.8px;line-height:1.62}
    .trow .dots{flex:1;border-bottom:1px dotted #555;margin:0 5px 2px}
    .trow .val{white-space:nowrap;font-weight:500}
    .fineprint{
      position:absolute;right:12px;bottom:7px;
      font-family:'Special Elite',ui-monospace,monospace;font-size:6.8px;letter-spacing:.3px;color:#2a2a2a;
    }
  </style>

  <div class="frame"></div>
  <div class="frame2"></div>

  <div class="masthead">
    <div class="rule"></div>
    <h1>Ford Flathead V8 - 1949 Model - Assembly Guide</h1>
    <div class="rule"></div>
  </div>

  <svg class="art" width="344" height="290" viewBox="0 0 344 290" xmlns="http://www.w3.org/2000/svg">
    <line x1="172" y1="6" x2="172" y2="264" stroke="#8f8f8f" stroke-width="0.6" stroke-dasharray="3 3"/>

    <g stroke="#141414" stroke-width="1.1" fill="#fbf7ea" stroke-linejoin="round">
      <!-- air cleaner -->
      <path d="M138,16 Q172,1 206,16 Z"/>
      <ellipse cx="172" cy="16" rx="34" ry="7"/>
      <circle cx="172" cy="8" r="2.4"/>
      <path d="M146,15 Q172,6 198,15" fill="none" stroke-width="0.8"/>
      <!-- carburetor -->
      <rect x="163" y="28" width="18" height="8" rx="1"/>
      <!-- intake manifold -->
      <path d="M118,36 L226,36 L236,58 L108,58 Z"/>
      <g fill="none" stroke-width="0.8">
        <line x1="134" y1="38" x2="130" y2="56"/>
        <line x1="153" y1="38" x2="150" y2="56"/>
        <line x1="172" y1="37" x2="172" y2="57"/>
        <line x1="191" y1="38" x2="194" y2="56"/>
        <line x1="210" y1="38" x2="214" y2="56"/>
      </g>
      <!-- cylinder heads -->
      <polygon points="56,66 134,66 126,88 48,88"/>
      <polygon points="210,66 288,66 296,88 218,88"/>
      <!-- head gasket -->
      <rect x="64" y="93" width="216" height="4" fill="none" stroke-width="0.9" stroke-dasharray="4 2"/>
      <!-- pistons -->
      <rect x="123" y="100" width="14" height="10"/>
      <rect x="147" y="100" width="14" height="10"/>
      <rect x="171" y="100" width="14" height="10"/>
      <rect x="195" y="100" width="14" height="10"/>
      <g fill="none" stroke-width="0.7">
        <line x1="123" y1="103" x2="137" y2="103"/><line x1="123" y1="106" x2="137" y2="106"/>
        <line x1="147" y1="103" x2="161" y2="103"/><line x1="147" y1="106" x2="161" y2="106"/>
        <line x1="171" y1="103" x2="185" y2="103"/><line x1="171" y1="106" x2="185" y2="106"/>
        <line x1="195" y1="103" x2="209" y2="103"/><line x1="195" y1="106" x2="209" y2="106"/>
      </g>
      <rect x="127.5" y="110" width="5" height="14"/>
      <rect x="151.5" y="110" width="5" height="14"/>
      <rect x="175.5" y="110" width="5" height="14"/>
      <rect x="199.5" y="110" width="5" height="14"/>
      <circle cx="130" cy="105" r="1.4"/><circle cx="154" cy="105" r="1.4"/>
      <circle cx="178" cy="105" r="1.4"/><circle cx="202" cy="105" r="1.4"/>
      <!-- cylinder block -->
      <rect x="110" y="130" width="124" height="58"/>
      <g fill="none" stroke-width="0.8">
        <line x1="124" y1="136" x2="124" y2="182"/><line x1="136" y1="136" x2="136" y2="182"/>
        <line x1="148" y1="136" x2="148" y2="182"/><line x1="160" y1="136" x2="160" y2="182"/>
        <line x1="172" y1="136" x2="172" y2="182"/><line x1="184" y1="136" x2="184" y2="182"/>
        <line x1="196" y1="136" x2="196" y2="182"/><line x1="208" y1="136" x2="208" y2="182"/>
        <line x1="110" y1="160" x2="234" y2="160" stroke-width="0.7" stroke-dasharray="5 3"/>
      </g>
      <circle cx="116" cy="136" r="1.8"/><circle cx="228" cy="136" r="1.8"/>
      <circle cx="116" cy="182" r="1.8"/><circle cx="228" cy="182" r="1.8"/>
      <!-- crankshaft -->
      <rect x="90" y="202" width="10" height="5"/>
      <line x1="90" y1="204.5" x2="233" y2="204.5" fill="none" stroke-width="0.9"/>
      <rect x="100" y="200" width="15" height="9"/>
      <rect x="137" y="200" width="15" height="9"/>
      <rect x="174" y="200" width="15" height="9"/>
      <rect x="211" y="200" width="15" height="9"/>
      <circle cx="126" cy="214" r="4.5"/><circle cx="163" cy="214" r="4.5"/><circle cx="200" cy="214" r="4.5"/>
      <g fill="none" stroke-width="0.8">
        <line x1="115" y1="204.5" x2="122" y2="210"/><line x1="137" y1="204.5" x2="130" y2="210"/>
        <line x1="152" y1="204.5" x2="159" y2="210"/><line x1="174" y1="204.5" x2="167" y2="210"/>
        <line x1="189" y1="204.5" x2="196" y2="210"/><line x1="211" y1="204.5" x2="204" y2="210"/>
      </g>
      <rect x="226" y="197" width="7" height="15"/>
      <!-- oil pan -->
      <path d="M114,240 L230,240 L221,261 L123,261 Z"/>
      <line x1="121" y1="249" x2="223" y2="249" fill="none" stroke-width="0.8"/>
      <g fill="none" stroke-width="0.9">
        <circle cx="118" cy="240" r="1.2"/><circle cx="142" cy="240" r="1.2"/><circle cx="166" cy="240" r="1.2"/>
        <circle cx="190" cy="240" r="1.2"/><circle cx="214" cy="240" r="1.2"/><circle cx="227" cy="240" r="1.2"/>
      </g>
    </g>

    <!-- valve seats on heads -->
    <g fill="#fbf7ea" stroke="#141414" stroke-width="0.9">
      <circle cx="66" cy="77" r="3.1"/><circle cx="82" cy="77" r="3.1"/><circle cx="98" cy="77" r="3.1"/><circle cx="114" cy="77" r="3.1"/>
      <circle cx="230" cy="77" r="3.1"/><circle cx="246" cy="77" r="3.1"/><circle cx="262" cy="77" r="3.1"/><circle cx="278" cy="77" r="3.1"/>
    </g>

    <!-- leader lines -->
    <g stroke="#141414" stroke-width="0.8" fill="none">
      <line x1="206" y1="16" x2="245" y2="16"/>
      <line x1="113" y1="47" x2="71" y2="47"/>
      <line x1="296" y1="77" x2="313" y2="77"/>
      <line x1="280" y1="95" x2="301" y2="95"/>
      <line x1="123" y1="105" x2="79" y2="105"/>
      <line x1="110" y1="159" x2="79" y2="159"/>
      <line x1="236" y1="204" x2="263" y2="204"/>
      <line x1="230" y1="250" x2="251" y2="250"/>
    </g>
    <g fill="#141414">
      <circle cx="206" cy="16" r="1.3"/><circle cx="113" cy="47" r="1.3"/><circle cx="296" cy="77" r="1.3"/>
      <circle cx="280" cy="95" r="1.3"/><circle cx="123" cy="105" r="1.3"/><circle cx="110" cy="159" r="1.3"/>
      <circle cx="236" cy="204" r="1.3"/><circle cx="230" cy="250" r="1.3"/>
    </g>

    <!-- numbered balloons -->
    <g font-family="Oswald, Arial, sans-serif" font-size="9" font-weight="600" text-anchor="middle">
      <g fill="#fbf7ea" stroke="#141414" stroke-width="1">
        <circle cx="252" cy="16" r="7"/><circle cx="64" cy="47" r="7"/><circle cx="320" cy="77" r="7"/>
        <circle cx="308" cy="95" r="7"/><circle cx="72" cy="105" r="7"/><circle cx="72" cy="159" r="7"/>
        <circle cx="270" cy="204" r="7"/><circle cx="258" cy="250" r="7"/>
      </g>
      <text x="252" y="19" fill="#141414" stroke="none">6</text>
      <text x="64" y="50" fill="#141414" stroke="none">5</text>
      <text x="320" y="80" fill="#141414" stroke="none">1</text>
      <text x="308" y="98" fill="#141414" stroke="none">8</text>
      <text x="72" y="108" fill="#141414" stroke="none">2</text>
      <text x="72" y="162" fill="#141414" stroke="none">4</text>
      <text x="270" y="207" fill="#141414" stroke="none">3</text>
      <text x="258" y="253" fill="#141414" stroke="none">7</text>
    </g>
  </svg>

  <div class="figcap">FIG. 1 &#183; EXPLODED VIEW &#8212; V8 POWER ASSEMBLY</div>

  <div class="legend">
    <h2>Component List</h2>
    <ol>
      <li>1. Cylinder Head</li>
      <li>2. Piston Assembly</li>
      <li>3. Crankshaft</li>
      <li>4. Cylinder Block</li>
      <li>5. Intake Manifold</li>
      <li>6. Air Cleaner</li>
      <li>7. Oil Pan</li>
      <li>8. Head Gasket</li>
    </ol>
    <div class="note">Numbers correspond to leader balloons shown in Fig. 1.</div>
  </div>

  <div class="torque">
    <h2>TORQUE SPECIFICATIONS</h2>
    <div class="trow"><span>Head Bolts</span><span class="dots"></span><span class="val">65-70 ft-lbs</span></div>
    <div class="trow"><span>Main Bearing Caps</span><span class="dots"></span><span class="val">110-120 ft-lbs</span></div>
    <div class="trow"><span>Connecting Rod Nuts</span><span class="dots"></span><span class="val">45-50 ft-lbs</span></div>
    <div class="trow"><span>Intake Manifold Bolts</span><span class="dots"></span><span class="val">15-20 ft-lbs</span></div>
    <div class="trow"><span>Flywheel Bolts</span><span class="dots"></span><span class="val">75-85 ft-lbs</span></div>
  </div>

  <div class="fineprint">Manual P/N 49-F-ENG-01, Copyright 1948, Dearborn Motor Company</div>
  `;
}