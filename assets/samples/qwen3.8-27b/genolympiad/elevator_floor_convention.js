async function render(stage) {
  // US convention: 13th floor is omitted.
  // Serving 15 above-ground floors: 1,2,3,4,5,6,7,8,9,10,11,12,14,15,16
  const floors = [1,2,3,4,5,6,7,8,9,10,11,12,14,15,16];

  stage.innerHTML = `
    <div style="
      width:100%; height:100%;
      background: linear-gradient(135deg, #3a3a3a, #2b2b2b 40%, #1f1f1f);
      display:flex; align-items:center; justify-content:center;
      font-family:'Helvetica Neue', Arial, sans-serif;
      box-sizing:border-box;
    ">
      <div style="
        width:200px;
        background: linear-gradient(180deg, #c0c0c0, #a8a8a8 15%, #b0b0b0 50%, #9a9a9a 85%, #8a8a8a);
        border-radius:12px;
        padding:18px 14px 14px;
        box-shadow:
          0 6px 24px rgba(0,0,0,0.6),
          inset 0 1px 0 rgba(255,255,255,0.4),
          inset 0 -1px 0 rgba(0,0,0,0.2);
        display:flex; flex-direction:column; align-items:center;
      ">
        <!-- Country label -->
        <div style="
          width:100%; text-align:center;
          font-size:10px; letter-spacing:1.5px;
          color:#222; font-weight:700;
          margin-bottom:12px; text-transform:uppercase;
          text-shadow:0 1px 0 rgba(255,255,255,0.3);
        ">United States</div>

        <!-- Buttons column: lowest floor at bottom -->
        <div id="btn-col" style="
          display:flex; flex-direction:column; align-items:center;
          gap:6px; width:100%;
        "></div>
      </div>
    </div>
  `;

  const col = document.getElementById('btn-col');
  // Reverse so that the lowest floor (1) is at the bottom
  const reversed = [...floors].reverse();

  for (const num of reversed) {
    const btn = document.createElement('div');
    btn.style.cssText = `
      width:56px; height:56px;
      border-radius:50%;
      background: radial-gradient(circle at 35% 35%, #e8e8e8, #d0d0d0 40%, #b8b8b8 70%, #a0a0a0);
      box-shadow:
        0 3px 6px rgba(0,0,0,0.35),
        inset 0 2px 3px rgba(255,255,255,0.7),
        inset 0 -2px 4px rgba(0,0,0,0.15);
      display:flex; align-items:center; justify-content:center;
      font-size:18px; font-weight:700; color:#1a1a1a;
      cursor:pointer;
      user-select:none;
      transition: transform 0.1s;
      text-shadow: 0 1px 0 rgba(255,255,255,0.4);
    `;
    btn.textContent = num;
    btn.addEventListener('mousedown', function(){ this.style.transform='scale(0.94)'; this.style.boxShadow='0 1px 3px rgba(0,0,0,0.4), inset 0 1px 2px rgba(0,0,0,0.2)'; });
    btn.addEventListener('mouseup', function(){ this.style.transform='scale(1)'; this.style.boxShadow='0 3px 6px rgba(0,0,0,0.35), inset 0 2px 3px rgba(255,255,255,0.7), inset 0 -2px 4px rgba(0,0,0,0.15)'; });
    btn.addEventListener('mouseleave', function(){ this.style.transform='scale(1)'; this.style.boxShadow='0 3px 6px rgba(0,0,0,0.35), inset 0 2px 3px rgba(255,255,255,0.7), inset 0 -2px 4px rgba(0,0,0,0.15)'; });
    col.appendChild(btn);
  }
}