// =========================================
// Tetris Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('tetCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('tetStart');
    const scoreEl = document.getElementById('tetScore');
    const linesEl = document.getElementById('tetLines');
    
    const COLS = 10, ROWS = 20, SIZE = 25;
    let board, piece, score = 0, lines = 0, playing = false;
    let dropInterval, dropCounter, dropSpeed = 600, lastTime = 0;
    
    const colors = [null, '#00d4ff', '#f59e0b', '#8b5cf6', '#10b981', '#ef4444', '#ec4899', '#eab308'];
    const pieces = [
        [[1,1,1,1]],
        [[1,1],[1,1]],
        [[0,1,0],[1,1,1]],
        [[1,0,0],[1,1,1]],
        [[0,0,1],[1,1,1]],
        [[1,1,0],[0,1,1]],
        [[0,1,1],[1,1,0]]
    ];

    // Mobile Controls
    if (!document.getElementById('tetControls')) {
        const tetControls = document.createElement('div');
        tetControls.id = 'tetControls';
        tetControls.innerHTML = `
            <button class="btn" onclick="tetAction('left')">←</button>
            <button class="btn" onclick="tetAction('rotate')">🔄</button>
            <button class="btn" onclick="tetAction('right')">→</button>
            <button class="btn" onclick="tetAction('down')">↓</button>
        `;
        canvas.parentNode.appendChild(tetControls);
        
        window.tetAction = function(action) {
            if (!playing || !piece) return;
            if (action === 'left' && !collide({...piece, x: piece.x - 1}, board)) piece.x--;
            if (action === 'right' && !collide({...piece, x: piece.x + 1}, board)) piece.x++;
            if (action === 'down' && !collide({...piece, y: piece.y + 1}, board)) piece.y++;
            if (action === 'rotate') {
                const r = rotate(piece);
                if (!collide(r, board)) piece = r;
            }
        };
    }

    function newBoard() {
        return Array.from({ length: ROWS }, () => Array(COLS).fill(0));
    }

    function newPiece() {
        const idx = Math.floor(Math.random() * pieces.length);
        const shape = pieces[idx].map(r => [...r]);
        return {
            shape,
            x: Math.floor(COLS / 2) - Math.ceil(shape[0].length / 2),
            y: 0,
            color: idx + 1
        };
    }

    function collide(p, b) {
        for (let y = 0; y < p.shape.length; y++) {
            for (let x = 0; x < p.shape[y].length; x++) {
                if (p.shape[y][x]) {
                    const nx = p.x + x, ny = p.y + y;
                    if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
                    if (ny >= 0 && b[ny][nx]) return true;
                }
            }
        }
        return false;
    }

    function merge(p, b) {
        p.shape.forEach((row, y) => row.forEach((v, x) => {
            if (v && p.y + y >= 0) b[p.y + y][p.x + x] = p.color;
        }));
    }

    function rotate(p) {
        const N = p.shape.length, M = p.shape[0].length;
        const r = Array.from({ length: M }, () => Array(N).fill(0));
        for (let y = 0; y < N; y++) {
            for (let x = 0; x < M; x++) {
                r[x][N - 1 - y] = p.shape[y][x];
            }
        }
        return { ...p, shape: r };
    }

    function clearLines() {
        let cleared = 0;
        for (let y = ROWS - 1; y >= 0; y--) {
            if (board[y].every(v => v)) {
                board.splice(y, 1);
                board.unshift(Array(COLS).fill(0));
                cleared++;
                y++;
            }
        }
        if (cleared) {
            score += [0, 100, 300, 500, 800][cleared];
            lines += cleared;
            if (scoreEl) scoreEl.innerText = score;
            if (linesEl) linesEl.innerText = lines;
            playSound('click');
        }
    }

    function drawBoard() {
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.strokeStyle = '#1e293b';
        for (let y = 0; y < ROWS; y++) {
            for (let x = 0; x < COLS; x++) {
                if (board[y][x]) {
                    ctx.fillStyle = colors[board[y][x]];
                    ctx.fillRect(x * SIZE, y * SIZE, SIZE - 1, SIZE - 1);
                } else {
                    ctx.strokeRect(x * SIZE, y * SIZE, SIZE, SIZE);
                }
            }
        }
        if (piece) {
            ctx.fillStyle = colors[piece.color];
            piece.shape.forEach((row, y) => row.forEach((v, x) => {
                if (v) ctx.fillRect((piece.x + x) * SIZE, (piece.y + y) * SIZE, SIZE - 1, SIZE - 1);
            }));
        }
    }

    function update(time = 0) {
        if (!playing) return;
        const dt = time - lastTime;
        lastTime = time;
        dropCounter += dt;
        if (dropCounter > dropSpeed) {
            piece.y++;
            if (collide(piece, board)) {
                piece.y--;
                merge(piece, board);
                clearLines();
                piece = newPiece();
                if (collide(piece, board)) {
                    playing = false;
                    playSound('win');
                    showVictory('Game Over!', 'Score: ' + score, function() {
                        startBtn.style.display = 'inline-block';
                        startBtn.innerText = 'Play Again';
                    });
                    return;
                }
            }
            dropCounter = 0;
        }
        drawBoard();
        requestAnimationFrame(update);
    }

    document.addEventListener('keydown', function(e) {
        if (!playing || !piece) return;
        if (e.key === 'ArrowLeft') {
            piece.x--;
            if (collide(piece, board)) piece.x++;
        } else if (e.key === 'ArrowRight') {
            piece.x++;
            if (collide(piece, board)) piece.x--;
        } else if (e.key === 'ArrowDown') {
            piece.y++;
            if (collide(piece, board)) piece.y--;
        } else if (e.key === 'ArrowUp') {
            const r = rotate(piece);
            if (!collide(r, board)) piece = r;
        }
        if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)) e.preventDefault();
    });

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        board = newBoard();
        piece = newPiece();
        score = 0;
        lines = 0;
        dropCounter = 0;
        lastTime = 0;
        if (scoreEl) scoreEl.innerText = 0;
        if (linesEl) linesEl.innerText = 0;
        playing = true;
        startBtn.style.display = 'none';
        update();
    });
});
