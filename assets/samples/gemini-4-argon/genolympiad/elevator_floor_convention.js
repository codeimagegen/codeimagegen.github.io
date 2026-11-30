async function render(stage) {
  // Set up outer container / elevator interior wall
  stage.style.position = 'relative';
  stage.style.width = '512px';
  stage.style.height = '512px';
  stage.style.backgroundColor = '#1c1e22';
  stage.style.backgroundImage = `
    radial-gradient(circle at 50% 20%, rgba(255,255,255,0.08) 0%, transparent 60%),
    repeating-linear-gradient(90deg, rgba(255,255,255,0.015) 0px, rgba(255,255,255,0.015) 1px, transparent 1px, transparent 3px),
    linear-gradient(135deg, #2b2f36 0%, #15171b 100%)
  `;
  stage.style.display = 'flex';
  stage.style.justifyContent = 'center';
  stage.style.alignItems = 'center';
  stage.style.overflow = 'hidden';
  stage.style.fontFamily = '"Helvetica Neue", Helvetica, Arial, sans-serif';
  stage.style.userSelect = 'none';

  // Inject styles for realistic brushed metal, bevels, and glowing buttons
  const style = document.createElement('style');
  style.textContent = `
    .elevator-panel {
      position: relative;
      width: 356px;
      height: 484px;
      border-radius: 8px;
      background: 
        repeating-linear-gradient(
          90deg,
          rgba(255, 255, 255, 0.04) 0px,
          rgba(255, 255, 255, 0.04) 1px,
          rgba(0, 0, 0, 0.04) 1px,
          rgba(0, 0, 0, 0.04) 2px
        ),
        linear-gradient(135deg, #d8dce0 0%, #aeb4bc 35%, #c5cbd3 50%, #8f96a0 85%, #a2a9b2 100%);
      box-shadow: 
        0 20px 40px rgba(0, 0, 0, 0.7),
        0 4px 12px rgba(0, 0, 0, 0.5),
        inset 0 2px 2px rgba(255, 255, 255, 0.8),
        inset 0 -2px 3px rgba(0, 0, 0, 0.5),
        inset 2px 0 2px rgba(255, 255, 255, 0.5),
        inset -2px 0 2px rgba(0, 0, 0, 0.4);
      border: 1px solid #555b62;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 16px 22px;
      box-sizing: border-box;
    }

    .screw {
      position: absolute;
      width: 12px;
      height: 12px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 35%, #e4e8ec, #7a8088);
      box-shadow: 
        inset 0 1px 2px rgba(0,0,0,0.6),
        0 1px 1px rgba(255,255,255,0.7);
      display: flex;
      justify-content: center;
      align-items: center;
    }
    .screw::after {
      content: '';
      width: 8px;
      height: 1.5px;
      background: #454a50;
      box-shadow: 0 0.5px 0 rgba(255,255,255,0.5);
      transform: rotate(var(--rot, 35deg));
    }

    .header-plate {
      width: 100%;
      display: flex;
      flex-direction: column;
      align-items: center;
      margin-bottom: 10px;
      padding-bottom: 8px;
      border-bottom: 2px groove rgba(255, 255, 255, 0.5);
    }

    .country-caption {
      font-size: 13px;
      font-weight: 800;
      letter-spacing: 3.5px;
      text-transform: uppercase;
      color: #24282c;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.75);
      margin-bottom: 8px;
    }

    .led-display {
      width: 190px;
      height: 50px;
      background: linear-gradient(180deg, #0d0404 0%, #1d0707 100%);
      border-radius: 5px;
      border: 2px solid #5a6067;
      box-shadow: 
        inset 0 3px 8px rgba(0,0,0,0.95),
        0 1px 1px rgba(255,255,255,0.8);
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 0 22px;
      box-sizing: border-box;
      position: relative;
      overflow: hidden;
    }
    .led-display::after {
      content: '';
      position: absolute;
      top: 0; left: 0; right: 0; height: 48%;
      background: linear-gradient(180deg, rgba(255,255,255,0.14) 0%, rgba(255,255,255,0.03) 100%);
      pointer-events: none;
    }

    .led-arrow {
      font-size: 22px;
      color: #ff2a1a;
      text-shadow: 0 0 8px #ff2a1a, 0 0 14px #ff0000;
      line-height: 1;
    }
    .led-digits {
      font-family: 'Courier New', Courier, monospace;
      font-size: 32px;
      font-weight: bold;
      color: #ff2a1a;
      text-shadow: 0 0 8px #ff2a1a, 0 0 16px #ff0000;
      letter-spacing: 2px;
    }
    .led-subtext {
      font-size: 8px;
      color: #993333;
      letter-spacing: 1px;
      text-transform: uppercase;
      display: flex;
      flex-direction: column;
      align-items: flex-end;
      font-weight: 700;
    }
    .led-subtext span.active {
      color: #ff4d4d;
      text-shadow: 0 0 5px #ff0000;
    }

    .buttons-grid {
      width: 100%;
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      padding: 4px 6px;
      box-sizing: border-box;
    }

    .button-row {
      display: flex;
      justify-content: space-around;
      align-items: center;
      width: 100%;
    }

    .button-unit {
      display: flex;
      flex-direction: column;
      align-items: center;
      position: relative;
    }

    .round-btn {
      width: 52px;
      height: 52px;
      border-radius: 50%;
      background: radial-gradient(circle at 35% 30%, #68707a 0%, #363b40 60%, #222629 100%);
      padding: 4px;
      box-sizing: border-box;
      box-shadow: 
        0 3px 5px rgba(0,0,0,0.55),
        0 1px 1px rgba(255,255,255,0.7),
        inset 0 1px 1px rgba(255,255,255,0.4);
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .halo-ring {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      padding: 2.5px;
      box-sizing: border-box;
      background: rgba(255, 245, 220, 0.25);
      box-shadow: 
        inset 0 0 3px rgba(0, 0, 0, 0.7),
        0 0 2px rgba(255, 220, 150, 0.2);
      display: flex;
      justify-content: center;
      align-items: center;
    }

    .round-btn.active .halo-ring {
      background: #ffaa22;
      box-shadow: 
        0 0 10px 2px rgba(255, 145, 0, 0.9),
        inset 0 0 4px #ffffff;
    }

    .btn-cap {
      width: 100%;
      height: 100%;
      border-radius: 50%;
      background: 
        radial-gradient(circle at 30% 25%, rgba(255,255,255,0.95) 0%, rgba(230,234,238,0.6) 25%, transparent 60%),
        conic-gradient(
          from 45deg,
          #d2d6da 0deg,
          #eef1f4 45deg,
          #b4bac2 110deg,
          #8e949c 150deg,
          #ced3d8 215deg,
          #f3f5f7 265deg,
          #a0a6ae 315deg,
          #d2d6da 360deg
        );
      box-shadow: 
        inset 0 1px 2px rgba(255, 255, 255, 0.9),
        inset 0 -2px 3px rgba(0, 0, 0, 0.4),
        0 1px 2px rgba(0,0,0,0.6);
      display: flex;
      justify-content: center;
      align-items: center;
      position: relative;
    }

    .btn-number {
      font-size: 19px;
      font-weight: 800;
      color: #1a1d20;
      letter-spacing: -0.5px;
      text-shadow: 0 1px 0 rgba(255, 255, 255, 0.8);
      font-family: "Arial Black", Impact, system-ui, sans-serif;
    }

    .round-btn.active .btn-number {
      color: #b84200;
      text-shadow: 0 0 6px rgba(255, 160, 40, 0.7), 0 1px 0 rgba(255,255,255,0.9);
    }

    .star-badge {
      position: absolute;
      left: -17px;
      top: 50%;
      transform: translateY(-50%);
      font-size: 15px;
      color: #202428;
      text-shadow: 0 1px 0 rgba(255,255,255,0.7);
    }

    .braille-plate {
      margin-top: 3px;
      padding: 1px 6px;
      height: 8px;
      background: #23272b;
      border-radius: 2px;
      box-shadow: 0 1px 0 rgba(255,255,255,0.6), inset 0 1px 2px rgba(0,0,0,0.8);
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 2px;
    }

    .braille-dot {
      width: 2px;
      height: 2px;
      border-radius: 50%;
      background: #d8dde2;
      box-shadow: 0 0.5px 0 rgba(0,0,0,0.8);
    }

    .footer-plate {
      width: 100%;
      margin-top: 6px;
      padding-top: 6px;
      border-top: 2px groove rgba(255, 255, 255, 0.5);
      display: flex;
      justify-content: space-between;
      align-items: center;
      font-size: 9px;
      font-weight: 700;
      color: #363b40;
      letter-spacing: 1px;
      text-shadow: 0 1px 0 rgba(255,255,255,0.7);
    }
  `;
  stage.appendChild(style);

  // Main Panel Element
  const panel = document.createElement('div');
  panel.className = 'elevator-panel';

  // Corner Screws
  const screwPositions = [
    { top: '10px', left: '10px', rot: '25deg' },
    { top: '10px', right: '10px', rot: '110deg' },
    { bottom: '10px', left: '10px', rot: '-40deg' },
    { bottom: '10px', right: '10px', rot: '65deg' }
  ];
  screwPositions.forEach(pos => {
    const screw = document.createElement('div');
    screw.className = 'screw';
    if (pos.top) screw.style.top = pos.top;
    if (pos.bottom) screw.style.bottom = pos.bottom;
    if (pos.left) screw.style.left = pos.left;
    if (pos.right) screw.style.right = pos.right;
    screw.style.setProperty('--rot', pos.rot);
    panel.appendChild(screw);
  });

  // Header with Country Caption and LED indicator
  const header = document.createElement('div');
  header.className = 'header-plate';
  header.innerHTML = `
    <div class="country-caption">United States</div>
    <div class="led-display">
      <div class="led-arrow">▲</div>
      <div class="led-digits">14</div>
      <div class="led-subtext">
        <span class="active">IN USE</span>
        <span>ASME A17.1</span>
      </div>
    </div>
  `;
  panel.appendChild(header);

  // US Convention: 15 above-ground floors omit the 13th floor -> numbered 1 to 12, then 14 to 16 (total 15 buttons)
  // Arranged with lowest floor at the bottom and higher floors above it:
  const rowsFloorNumbers = [
    [14, 15, 16], // Top row (highest floors)
    [10, 11, 12],
    [7,  8,  9],
    [4,  5,  6],
    [1,  2,  3]   // Bottom row (lowest floors)
  ];

  // Illuminated buttons for realism
  const activeFloors = new Set([1, 14]);

  const grid = document.createElement('div');
  grid.className = 'buttons-grid';

  rowsFloorNumbers.forEach(rowNums => {
    const rowEl = document.createElement('div');
    rowEl.className = 'button-row';

    rowNums.forEach(floorNum => {
      const unit = document.createElement('div');
      unit.className = 'button-unit';

      const btn = document.createElement('div');
      btn.className = 'round-btn' + (activeFloors.has(floorNum) ? ' active' : '');

      // Main entry level (Floor 1) in US elevators features a tactile star
      if (floorNum === 1) {
        const star = document.createElement('div');
        star.className = 'star-badge';
        star.textContent = '★';
        unit.appendChild(star);
      }

      const halo = document.createElement('div');
      halo.className = 'halo-ring';

      const cap = document.createElement('div');
      cap.className = 'btn-cap';

      const numLabel = document.createElement('span');
      numLabel.className = 'btn-number';
      numLabel.textContent = String(floorNum);

      cap.appendChild(numLabel);
      halo.appendChild(cap);
      btn.appendChild(halo);
      unit.appendChild(btn);

      // Subtle tactile braille bar underneath each button
      const braille = document.createElement('div');
      braille.className = 'braille-plate';
      const dotCount = floorNum >= 10 ? 5 : 3;
      for (let i = 0; i < dotCount; i++) {
        const dot = document.createElement('div');
        dot.className = 'braille-dot';
        braille.appendChild(dot);
      }
      unit.appendChild(braille);

      rowEl.appendChild(unit);
    });

    grid.appendChild(rowEl);
  });

  panel.appendChild(grid);

  // Footer engraving plate
  const footer = document.createElement('div');
  footer.className = 'footer-plate';
  footer.innerHTML = `
    <span>CAPACITY 3500 LBS</span>
    <span>15 FLOORS SERVED</span>
  `;
  panel.appendChild(footer);

  stage.appendChild(panel);
}