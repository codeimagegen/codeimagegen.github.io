async function render(stage) {
    const canvas = stage;
    const ctx = canvas.getContext('2d');
    const W = 512;
    const H = 512;

    // Clear canvas
    ctx.fillStyle = '#e6e6fa'; // Soft sky background
    ctx.fillRect(0, 0, W, H);

    // --- Drawing the Compass Rose ---
    const cx = W / 2;
    const cy = H / 2;
    const radius = 40;
    
    ctx.lineWidth = 2;
    ctx.strokeStyle = '#333';
    ctx.font = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    // Draw lines and labels
    const directions = [
        { dir: 'N', angle: -Math.PI / 2, offset: 0 },
        { dir: 'NE', angle: -Math.PI / 4, offset: 0 },
        { dir: 'E', angle: 0, offset: 0 },
        { dir: 'SE', angle: Math.PI / 4, offset: 0 },
        { dir: 'S', angle: Math.PI / 2, offset: 0 },
        { dir: 'SW', angle: Math.PI * 0.75, offset: 0 },
        { dir: 'W', angle: -Math.PI * 0.25, offset: 0 },
        { dir: 'NW', angle: -Math.PI * 1.25, offset: 0 }
    ];

    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    directions.forEach(d => {
        const x = cx + Math.cos(d.angle) * (radius + 5);
        const y = cy + Math.sin(d.angle) * (radius + 5);
        
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(x, y);
        ctx.stroke();

        ctx.fillStyle = '#000';
        ctx.fillText(d.dir, x, y + 2);
    });

    // --- Drawing the Satellite Dish ---
    // In Berlin, the satellite is in the southern sky (below the horizon plane), 
    // so the dish must face South (downward relative to the map view).
    
    // Dish Position
    const dishX = cx + radius + 30;
    const dishY = cy;

    // --- Dish Construction Function ---
    function drawDish(x, y, size, tilt) {
        const w = size;
        const h = size;
        
        ctx.save();
        ctx.translate(x, y);
        
        // The dish faces the equator (South). 
        // In this top-down/compass view, South is Down.
        // We need to tilt the dish slightly to the right (East) or left (West) slightly 
        // to show it's an object in 3D space, but the primary vector is Down (South).
        // Let's rotate the canvas context for the dish to face roughly South-East 
        // as a standard view, but for a pure "aiming at equator" visual, 
        // the face should point towards the 'S' label.
        
        // To make it look realistic as an object:
        // We will define the dish such that its "front" face points towards 'S'.
        
        ctx.rotate(-Math.PI / 2); // Face South

        // Dish Body (White metal)
        ctx.beginPath();
        ctx.ellipse(0, 10, w, h, 0, 0, Math.PI * 2);
        ctx.fillStyle = '#f0f0f0';
        ctx.fill();
        ctx.lineWidth = 1;
        ctx.strokeStyle = '#ccc';
        ctx.stroke();

        // Back of dish (visible on left side due to rotation)
        ctx.beginPath();
        ctx.arc(0, 0, w, -Math.PI/2, Math.PI/2, true);
        ctx.fillStyle = '#ddd'; // Slightly darker
        ctx.fill();

        // Feed horn/LNB (Center of dish)
        ctx.beginPath();
        ctx.arc(0, -5, w / 4, 0, Math.PI * 2);
        ctx.fillStyle = '#444'; // Dark equipment
        ctx.fill();
        ctx.beginPath();
        ctx.arc(0, -5, w / 6, 0, Math.PI * 2);
        ctx.fillStyle = '#222'; // LNB unit
        ctx.fill();

        // Support Arm (Lattice structure)
        ctx.beginPath();
        ctx.moveTo(0, -h/2);
        ctx.quadraticCurveTo(w/4, -h/4, w/2, -h/2 + 10); // Top support
        ctx.lineTo(w/2, h/2 - 10);
        ctx.quadraticCurveTo(w/4, h/4, 0, h/2);
        ctx.stroke();
        
        // Legs/Stabilizer
        ctx.beginPath();
        ctx.moveTo(w/2, h/2 - 10);
        ctx.lineTo(w/2, h/2 + 15);
        ctx.moveTo(-w/2, h/2 - 10);
        ctx.lineTo(-w/2, h/2 + 15);
        ctx.strokeStyle = '#888'; // Metal legs
        ctx.stroke();

        ctx.restore();
    }

    // Draw the dish facing South (Down on the map)
    // We place it slightly offset from center to accommodate the rose
    drawDish(dishX, dishY, 50, 0);

    // --- Drawing the Aim Arrow ---
    // The dish faces South. The arrow should start from the center/dish and point to 'S'.
    
    const arrowStartX = dishX;
    const arrowStartY = dishY;
    const arrowEndX = dishX + 40; // Point towards South (Down)
    const arrowEndY = dishY + 40;

    // Arrow Shaft
    ctx.beginPath();
    ctx.moveTo(arrowStartX, arrowStartY);
    ctx.lineTo(arrowEndX, arrowEndY);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#000';
    ctx.stroke();

    // Arrow Head
    ctx.beginPath();
    ctx.moveTo(arrowEndX, arrowEndY);
    ctx.lineTo(arrowEndX - 5, arrowEndY - 8);
    ctx.lineTo(arrowEndX + 5, arrowEndY - 8);
    ctx.closePath();
    ctx.fillStyle = '#000';
    ctx.fill();

    // --- Adding Visual Context: The "Equator" Concept ---
    // Since we are in the Northern Hemisphere looking South, 
    // the bottom of the image is the Equator.
    // We will draw a subtle indicator or just rely on the 'S' label 
    // and the fact that the dish faces 'S'. 
    // To make it "Realistic", let's add a small sun or horizon line hint 
    // to the south.
    
    // Horizon line to the South (bottom)
    ctx.beginPath();
    ctx.moveTo(cx - 100, H / 2 + radius);
    ctx.lineTo(cx + 100, H / 2 + radius);
    ctx.strokeStyle = '#777';
    ctx.lineWidth = 1;
    ctx.setLineDash([5, 5]);
    ctx.stroke();
    ctx.setLineDash([]);

    // Sun (Sun is visible in the Southern sky in the morning/evening, 
    // or simply the direction of the sun which is in the South)
    // Let's place a sun in the South to emphasize the direction.
    const sunX = cx - 20; // West of center
    const sunY = cy + 60; // Towards Equator (South)
    
    ctx.beginPath();
    ctx.arc(sunX, sunY, 8, 0, Math.PI * 2);
    ctx.fillStyle = '#FFD700';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(sunX, sunY, 10, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 215, 0, 0.3)';
    ctx.fill();

    // Label "EQUATOR" at the bottom
    ctx.fillStyle = '#555';
    ctx.font = '10px Arial';
    ctx.textAlign = 'center';
    ctx.fillText("EQUATOR", cx, H / 2 + radius + 15);

    // --- Additional Roof Details (Realism) ---
    // Draw some roof tiles/shingles to ground the scene
    
    // Roof surface
    ctx.fillStyle = '#556';
    ctx.fillRect(0, H/2 + radius, W, H - radius);

    // Shingle lines (Z-pattern)
    ctx.strokeStyle = '#445';
    ctx.lineWidth = 2;
    
    // Create a shingle pattern
    const shingleWidth = 30;
    const shingleHeight = 15;
    
    // Offset to align with compass center
    const startX = cx - 80;
    const startY = (H/2 + radius);

    for(let x = startX; x < W; x += shingleWidth) {
        // Zigzag pattern
        const isOffset = x % (shingleWidth * 2) < shingleWidth;
        const y = isOffset ? startY + (shingleWidth/2) : startY + shingleHeight;
        
        for(let i = 0; i < H - radius - y; i += shingleHeight) {
            ctx.beginPath();
            ctx.moveTo(x, y + i);
            ctx.lineTo(x + shingleWidth/2, y + i + shingleHeight/2);
            ctx.lineTo(x + shingleWidth, y + i);
            ctx.fill(); // Fill with darker color for depth
            ctx.strokeStyle = '#334';
            ctx.stroke();
        }
    }
}