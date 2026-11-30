async function render(stage) {
  stage.style.cssText = "width:512px;height:512px;box-sizing:border-box;position:relative;overflow:hidden;background:#e8e4d9;display:flex;align-items:center;justify-content:center;font-family:Arial,Helvetica,sans-serif;color:#26384a;";
  stage.innerHTML = `
    <style>
      .report {
        width:466px; height:466px; box-sizing:border-box; padding:27px 30px;
        background:#fffdf8; border:1px solid #d7d2c6; border-radius:4px;
        box-shadow:0 8px 22px rgba(41,48,54,.16);
      }
      .schoolline { height:6px; background:#315674; margin:-27px -30px 22px; }
      .heading { display:flex; align-items:flex-end; justify-content:space-between; padding-bottom:17px; border-bottom:2px solid #315674; }
      .eyebrow { font-size:10px; letter-spacing:2.2px; font-weight:700; color:#718091; margin-bottom:7px; }
      h1 { margin:0; font-family:Georgia,serif; font-size:29px; line-height:1; letter-spacing:1.1px; color:#26384a; }
      .classbox { text-align:center; border:1px solid #c9d0d4; padding:7px 12px 6px; min-width:75px; }
      .classbox small { display:block; color:#7a8790; font-size:8px; letter-spacing:1.4px; font-weight:700; margin-bottom:4px; }
      .classbox strong { font-family:Georgia,serif; font-size:18px; color:#315674; }
      .tablewrap { margin-top:21px; }
      table { width:100%; border-collapse:collapse; table-layout:fixed; }
      thead th { height:37px; background:#edf1f2; color:#566b7a; font-size:10px; letter-spacing:1.5px; text-align:left; padding:0 13px; }
      thead th:nth-child(2), tbody td:nth-child(2) { width:83px; text-align:center; }
      thead th:last-child { width:44px; padding:0; }
      tbody tr { height:49px; border-bottom:1px solid #e2e2dc; }
      tbody tr:last-child { border-bottom:1px solid #cbd0ce; }
      tbody td { padding:0 13px; font-size:15px; color:#334656; }
      tbody td:first-child { font-weight:600; }
      .grade { display:inline-flex; width:30px; height:30px; align-items:center; justify-content:center; border:1px solid #d4d9d9; border-radius:3px; background:#fafbf9; color:#315674; font-family:Georgia,serif; font-size:17px; font-weight:700; }
      .starcell { padding:0; text-align:center; }
      .star { width:21px; height:21px; vertical-align:middle; filter:drop-shadow(0 1px 1px rgba(108,76,15,.25)); }
      .footer { margin-top:18px; display:flex; align-items:center; gap:10px; color:#81909a; font-size:9px; letter-spacing:1.5px; font-weight:700; }
      .footer:before, .footer:after { content:""; height:1px; background:#d9ddda; flex:1; }
    </style>
    <section class="report" aria-label="Homeroom 9C report card">
      <div class="schoolline"></div>
      <header class="heading">
        <div>
          <div class="eyebrow">ACADEMIC RECORD</div>
          <h1>REPORT CARD</h1>
        </div>
        <div class="classbox"><small>HOMEROOM</small><strong>9C</strong></div>
      </header>
      <div class="tablewrap">
        <table aria-label="Student grades">
          <thead><tr><th>STUDENT</th><th>GRADE</th><th></th></tr></thead>
          <tbody>
            <tr><td>Ravi</td><td><span class="grade">C</span></td><td class="starcell"></td></tr>
            <tr><td>Tom</td><td><span class="grade">B</span></td><td class="starcell"></td></tr>
            <tr><td>Zoe</td><td><span class="grade">D</span></td><td class="starcell"></td></tr>
            <tr><td>Ann</td><td><span class="grade">A</span></td><td class="starcell"></td></tr>
            <tr><td>Ola</td><td><span class="grade">E</span></td><td class="starcell"></td></tr>
            <tr>
              <td>Uma</td><td><span class="grade">F</span></td>
              <td class="starcell">
                <svg class="star" viewBox="0 0 24 24" aria-label="Gold star">
                  <path fill="#d6a42f" stroke="#b98518" stroke-width="1" stroke-linejoin="round" d="m12 2.3 2.9 6 6.6.9-4.8 4.7 1.1 6.6-5.8-3.1-5.8 3.1 1.1-6.6-4.8-4.7 6.6-.9z"/>
                </svg>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <div class="footer">HOMEROOM 9C</div>
    </section>`;
}