async function render(stage) {
    // Constants
    const gridSize = 7;
    const totalSteps = 12;
    const antStartRow = 4; // 1-based index from top-left
    const antStartCol = 4;
    const antStartDir = 0; // 0: North, 1: East, 2: South, 3: West
    
    // Directions: 0: North, 1: East, 2: South, 3: West
    const dx = [0, 1, 0, -1];
    const dy = [-1, 0, 1, 0];

    // Initialize 7x7 grid (0 for White, 1 for Black)
    // Note: Using 0-based indexing for the array logic, but mapping to visual rows/cols
    const grid = Array(gridSize).fill(null).map(() => Array(gridSize).fill(0));

    // Simulation State
    let r = antStartRow - 1; // Convert to 0-based
    let c = antStartCol - 1; // Convert to 0-based
    let dir = antStartDir;

    // Execute steps
    for (let step = 0; step < totalSteps; step++) {
        // Check current cell color
        const isWhite = grid[r][c] === 0;

        if (isWhite) {
            // Rule: Turn RIGHT, flip to BLACK, move
            dir = (dir + 1) % 4;
            grid[r][c] = 1; // Flip to Black
            r += dy[dir];
            c += dx[dir];
        } else {
            // Rule: Turn LEFT, flip to WHITE, move
            dir = (dir + 3) % 4; // +3 is equivalent to -1 mod 4
            grid[r][c] = 0; // Flip to White
            r += dy[dir];
            c += dx[dir];
        }
    }

    // Configuration for rendering
    const cellSize = stage.clientWidth / gridSize;
    const cellGap = 1;
    const lineColor = '#cccccc';
    const blackColor = '#000000';
    const whiteColor = '#ffffff';

    // Create the canvas
    const canvas = document.createElement('canvas');
    canvas.width = gridSize * cellSize;
    canvas.height = gridSize * cellSize;
    stage.appendChild(canvas);

    const ctx = canvas.getContext('2d');

    // Draw Grid
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1;
    ctx.beginPath();

    // Vertical lines
    for (let x = 0; x <= gridSize; x++) {
        ctx.moveTo(x * cellSize, 0);
        ctx.lineTo(x * cellSize, canvas.height);
    }
    // Horizontal lines
    for (let y = 0; y <= gridSize; y++) {
        ctx.moveTo(0, y * cellSize);
        ctx.lineTo(canvas.width, y * cellSize);
    }
    ctx.stroke();

    // Draw Cells
    ctx.fillStyle = whiteColor;
    
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            ctx.fillStyle = grid[i][j] === 1 ? blackColor : whiteColor;
            
            // Draw cell with padding to create the "gridline" effect naturally or rely on stroke
            // To make it look like distinct cells with thin lines between them:
            // We draw rectangles with a slight gap, or draw lines over.
            // Let's draw the filled cells with a gap.
            
            const padding = cellGap / 2;
            ctx.fillRect(
                (i * cellSize) + padding, 
                (j * cellSize) + padding, 
                cellSize - cellGap, 
                cellSize - cellGap
            );
        }
    }
    
    // Re-draw lines on top of cells to ensure sharp, thin gridlines regardless of fill method
    ctx.strokeStyle = lineColor;
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let x = 1; x < gridSize; x++) {
        ctx.moveTo(x * cellSize, 0);
        ctx.lineTo(x * cellSize, canvas.height);
    }
    for (let y = 1; y < gridSize; y++) {
        ctx.moveTo(0, y * cellSize);
        ctx.lineTo(canvas.width, y * cellSize);
    }
    ctx.stroke();
}