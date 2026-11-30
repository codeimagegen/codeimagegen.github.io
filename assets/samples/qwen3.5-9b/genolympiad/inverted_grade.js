<canvas id="stage" width="512" height="512"></canvas>

<script>
async function render() {
    const canvas = document.getElementById('stage');
    const ctx = canvas.getContext('2d');

    // Constants
    const W = canvas.width;
    const H = canvas.height;
    const MARGIN = 30;
    const TABLE_PAD = 40;
    const ROW_HEIGHT = 60;
    const HEADER_HEIGHT = 70;
    
    // Calculate dimensions
    const availableWidth = W - (MARGIN * 2);
    const numStudents = 6;
    const col1Width = availableWidth / 2 - 15; // Name column
    const col2Width = availableWidth / 2 - 5;  // Grade column
    const tableHeight = HEADER_HEIGHT + (numStudents * ROW_HEIGHT);

    // Data: Ravi=C, Tom=B, Zoe=D, Ann=A, Ola=E, Uma=F
    // Grades: F (Best) -> E -> D -> C -> B -> A (Worst)
    const students = [
        { name: "Ravi", grade: "C" },
        { name: "Tom",  grade: "B" },
        { name: "Zoe",  grade: "D" },
        { name: "Ann",  grade: "A" },
        { name: "Ola",  grade: "E" },
        { name: "Uma",  grade: "F" } // Top of class
    ];

    // Helper: Map grade letter to a rank number (lower is better)
    // F=0, E=1, D=2, C=3, B=4, A=5
    function getGradeRank(g) {
        const ranks = { 'F': 0, 'E': 1, 'D': 2, 'C': 3, 'B': 4, 'A': 5 };
        return ranks[g];
    }

    // Find top student
    let topStudentIndex = 0;
    let minRank = 999;
    students.forEach((s, i) => {
        const rank = getGradeRank(s.grade);
        if (rank < minRank) {
            minRank = rank;
            topStudentIndex = i;
        }
    });

    // Drawing Functions

    function drawCircle(x, y, r, color) {
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.closePath();
    }

    function drawRect(x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    function drawStar(cx, cy, spikes, outerRadius, innerRadius, color) {
        let rot = Math.PI / 2 * 3;
        let x = cx;
        let y = cy;
        let step = Math.PI / spikes;

        ctx.beginPath();
        ctx.moveTo(cx, cy - outerRadius);
        for (let i = 0; i < spikes; i++) {
            x = cx + Math.cos(rot) * outerRadius;
            y = cy + Math.sin(rot) * outerRadius;
            ctx.lineTo(x, y);
            rot += step;

            x = cx + Math.cos(rot) * innerRadius;
            y = cy + Math.sin(rot) * innerRadius;
            ctx.lineTo(x, y);
            rot += step;
        }
        ctx.lineTo(cx, cy - outerRadius);
        ctx.closePath();
        ctx.fillStyle = color;
        ctx.fill();
    }

    // --- 1. Header Background ---
    drawRect(MARGIN, MARGIN, availableWidth, HEADER_HEIGHT, '#8BC34A'); // Green Header

    // --- 2. Title Text (Report Card) ---
    ctx.font = 'bold 36px "Segoe UI", Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.fillText("REPORT CARD", W / 2, MARGIN + 45);

    ctx.font = '20px "Segoe UI", Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.fillText("Homeroom 9C", MARGIN + 10, MARGIN + 45);

    ctx.textAlign = 'right';
    ctx.fillText("Term 1 | 2023-2024", W - MARGIN - 10, MARGIN + 45);

    // --- 3. Table Lines ---
    ctx.strokeStyle = 'white';
    ctx.lineWidth = 2;

    // Top border
    ctx.beginPath();
    ctx.moveTo(MARGIN, MARGIN + HEADER_HEIGHT);
    ctx.lineTo(W - MARGIN, MARGIN + HEADER_HEIGHT);
    ctx.stroke();

    // Horizontal grid lines for students
    for (let i = 0; i <= numStudents; i++) {
        let y = MARGIN + HEADER_HEIGHT + (i * ROW_HEIGHT);
        ctx.beginPath();
        ctx.moveTo(MARGIN, y);
        ctx.lineTo(W - MARGIN, y);
        ctx.stroke();
    }

    // Vertical divider (approx middle)
    let vBorderX = MARGIN + TABLE_PAD + col1Width;
    ctx.beginPath();
    ctx.moveTo(vBorderX, MARGIN + HEADER_HEIGHT);
    ctx.lineTo(vBorderX, MARGIN + HEADER_HEIGHT + (numStudents * ROW_HEIGHT));
    ctx.stroke();

    // --- 4. Content ---
    
    // Headers
    ctx.font = 'bold 16px "Segoe UI", Helvetica, Arial, sans-serif';
    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'left';
    ctx.fillText("Student Name", MARGIN + TABLE_PAD, MARGIN + HEADER_HEIGHT - 20);
    
    ctx.textAlign = 'right';
    ctx.fillText("Grade", vBorderX + (col2Width / 2), MARGIN + HEADER_HEIGHT - 20);

    // Student Rows
    const startY = MARGIN + HEADER_HEIGHT;
    
    students.forEach((student, index) => {
        const y = startY + (index * ROW_HEIGHT);
        
        // Name
        ctx.font = '16px "Segoe UI", Helvetica, Arial, sans-serif';
        ctx.fillStyle = '#333333';
        ctx.textAlign = 'left';
        ctx.fillText(student.name, MARGIN + TABLE_PAD + 10, y + 35);

        // Grade
        ctx.textAlign = 'right';
        // Color code grade for visual distinction (optional but nice)
        let gradeColor = '#333';
        if(student.grade === 'F') gradeColor = '#D32F2F'; // Red highlight for top rank visually
        else if(student.grade === 'E') gradeColor = '#1976D2';
        else if(student.grade === 'A') gradeColor = '#388E3C';
        
        ctx.fillStyle = gradeColor;
        ctx.font = 'bold 18px "Segoe UI", Helvetica, Arial, sans-serif';
        ctx.fillText(student.grade, vBorderX + (col2Width / 2) - 10, y + 35);

        // Render the Gold Star if it's the top student
        if (index === topStudentIndex) {
            const cx = MARGIN + TABLE_PAD + col1Width + 15;
            const cy = y + 35;
            const r = 25;
            const gap = r * 0.8;
            
            // Glow effect
            ctx.shadowColor = "gold";
            ctx.shadowBlur = 15;
            drawStar(cx, cy, 5, r, gap, "#FFD700");
            
            // Reset shadow
            ctx.shadowBlur = 0;
            
            // Optional: Small underline for the row to emphasize
            ctx.beginPath();
            ctx.strokeStyle = '#FFD700'; // Gold
            ctx.lineWidth = 2;
            ctx.moveTo(MARGIN + TABLE_PAD, y + 55);
            ctx.lineTo(W - MARGIN, y + 55);
            ctx.stroke();
        }
    });
}

// Execute
render();
</script>