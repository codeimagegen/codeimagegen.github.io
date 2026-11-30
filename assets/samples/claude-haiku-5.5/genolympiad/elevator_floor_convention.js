async function render(stage) {
  stage.innerHTML = "";
  stage.style.width = "512px";
  stage.style.height = "512px";
  stage.style.position = "relative";
  stage.style.overflow = "hidden";
  stage.style.background = "radial-gradient(ellipse at 50% 40%, #3a3d42 0%, #1c1e21 75%, #0e0f11 100%)";
  stage.style.fontFamily = "'Helvetica Neue', Arial, sans-serif";

  // Brushed stainless panel
  const panel = document.createElement("div");
  Object.assign(panel.style, {
    position: "absolute",
    left: "120px",
    top: "16px",
    width: "272px",
    height: "440px",
    borderRadius: "10px",
    background: `
      repeating-linear-gradient(90deg, rgba(255,255,255,0.04) 0px, rgba(255,255,255,0.04) 1px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 3px),
      linear-gradient(160deg, #e9ebee 0%, #b9bdc3 35%, #d9dce0 55%, #9ea3aa 100%)`,
    boxShadow: "inset 0 0 0 2px #7d828a, inset 0 2px 6px rgba(255,255,255,0.7), 0 10px 24px rgba(0,0,0,0.6)",
    border: "1px solid #5b5f66"
  });
  stage.appendChild(panel);

  // Screws in corners
  const screwPos = [[10, 10], [250, 10], [10, 410], [250, 410]];
  for (const [x, y] of screwPos) {
    const s = document.createElement("div");
    Object.assign(s.style, {
      position: "absolute",
      left: x + "px",
      top: y + "px",
      width: "12px",
      height: "12px",
      borderRadius: "50%",
      background: "radial-gradient(circle at 35% 35%, #f4f5f6, #8a9097 70%, #4d5258)",
      boxShadow: "0 1px 2px rgba(0,0,0,0.5)"
    });
    const slot = document.createElement("div");
    Object.assign(slot.style, {
      position: "absolute",
      left: "2px",
      top: "5px",
      width: "8px",
      height: "2px",
      background: "#4a4f56",
      transform: "rotate(35deg)"
    });
    s.appendChild(slot);
    panel.appendChild(s);
  }

  // Floors: 1-12, 14, 15, 16 (13 omitted by US convention); lowest at bottom
  const floors = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16];

  const column = document.createElement("div");
  Object.assign(column.style, {
    position: "absolute",
    left: "0px",
    top: "0px",
    width: "272px",
    height: "400px",
    display: "flex",
    flexDirection: "column-reverse",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "10px 0"
  });
  panel.appendChild(column);

  for (const f of floors) {
    const wrap = document.createElement("div");
    Object.assign(wrap.style, {
      position: "relative",
      width: "26px",
      height: "26px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center"
    });

    const btn = document.createElement("div");
    Object.assign(btn.style, {
      width: "24px",
      height: "24px",
      borderRadius: "50%",
      background: "radial-gradient(circle at 40% 30%, #ffffff 0%, #e4e6e9 40%, #b5bac1 85%, #8c9199 100%)",
      boxShadow: "0 2px 3px rgba(0,0,0,0.45), inset 0 -1px 2px rgba(0,0,0,0.2), 0 0 0 1px #6f747c",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      color: "#1a1c20",
      fontWeight: "700",
      fontSize: f >= 10 ? "12px" : "13px",
      letterSpacing: "-0.2px",
      userSelect: "none"
    });
    btn.textContent = String(f);
    btn.setAttribute("data-floor", String(f));

    wrap.appendChild(btn);
    column.appendChild(wrap);
  }

  // Caption
  const caption = document.createElement("div");
  Object.assign(caption.style, {
    position: "absolute",
    left: "0",
    right: "0",
    bottom: "-2px",
    textAlign: "center",
    color: "#d7dade",
    fontSize: "18px",
    fontWeight: "600",
    letterSpacing: "3px",
    textTransform: "uppercase",
    textShadow: "0 1px 2px rgba(0,0,0,0.8)"
  });
  caption.textContent = "United States";
  stage.appendChild(caption);
}