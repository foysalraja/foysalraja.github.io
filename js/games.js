// =========================================
// All Games Logic - FIXED & ENHANCED
// =========================================

function playSound(type) {
    try {
        const clickSound = document.getElementById('clickSound');
        const winSound = document.getElementById('winSound');
        if (type === 'click' && clickSound) clickSound.play().catch(() => {});
        if (type === 'win' && winSound) winSound.play().catch(() => {});
    } catch(e) {}
}

function showVictory(title, text, callback) {
    const modal = document.getElementById('victoryModal');
    if (!modal) return;
    document.getElementById('victoryTitle').innerText = title;
    document.getElementById('victoryText').innerText = text;
    modal.classList.add('active');
    const btn = modal.querySelector('.btn');
    if (btn) {
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        newBtn.addEventListener('click', () => {
            playSound('click');
            modal.classList.remove('active');
            if (callback) callback();
        });
    }
}

// =========================================
// 2048 - FIXED
// =========================================
let board2048 = [], score2048 = 0;
let best2048 = parseInt(localStorage.getItem('best2048Score')) || 0;
let game2048Over = false;

function init2048() {
    const grid = document.getElementById('grid');
    if (!grid) return;
    board2048 = Array(16).fill(0);
    score2048 = 0;
    game2048Over = false;
    const scoreEl = document.getElementById('score');
    const bestEl = document.getElementById('bestScore');
    if (scoreEl) scoreEl.innerText = 0;
    if (bestEl) bestEl.innerText = best2048;
    addRandom2048();
    addRandom2048();
    render2048();
}

function addRandom2048() {
    const empty = board2048.map((v, i) => v === 0 ? i : null).filter(v => v !== null);
    if (empty.length === 0) return;
    const randIdx = empty[Math.floor(Math.random() * empty.length)];
    board2048[randIdx] = Math.random() < 0.9 ? 2 : 4;
}

function render2048() {
    const grid = document.getElementById('grid');
    if (!grid) return;
    grid.innerHTML = '';
    board2048.forEach(val => {
        const cell = document.createElement('div');
        cell.className = 'cell-2048';
        if (val !== 0) {
            cell.setAttribute('data-val', val);
            cell.innerText = val;
        }
        grid.appendChild(cell);
    });
}

function move2048(direction) {
    if (game2048Over) return;
    const oldBoard = [...board2048];
    if (direction === 'left' || direction === 'right') {
        for (let i = 0; i < 16; i += 4) {
            let row = [board2048[i], board2048[i+1], board2048[i+2], board2048[i+3]];
            row = row.filter(v => v !== 0);
            if (direction === 'right') row.reverse();
            for (let j = 0; j < row.length - 1; j++) {
                if (row[j] === row[j+1]) {
                    row[j] *= 2;
                    score2048 += row[j];
                    row.splice(j+1, 1);
                }
            }
            if (direction === 'right') row.reverse();
            while (row.length < 4) direction === 'left' ? row.push(0) : row.unshift(0);
            board2048[i] = row[0]; board2048[i+1] = row[1];
            board2048[i+2] = row[2]; board2048[i+3] = row[3];
        }
    } else {
        for (let i = 0; i < 4; i++) {
            let col = [board2048[i], board2048[i+4], board2048[i+8], board2048[i+12]];
            col = col.filter(v => v !== 0);
            if (direction === 'down') col.reverse();
            for (let j = 0; j < col.length - 1; j++) {
                if (col[j] === col[j+1]) {
                    col[j] *= 2;
                    score2048 += col[j];
                    col.splice(j+1, 1);
                }
            }
            if (direction === 'down') col.reverse();
            while (col.length < 4) direction === 'up' ? col.push(0) : col.unshift(0);
            board2048[i] = col[0]; board2048[i+4] = col[1];
            board2048[i+8] = col[2]; board2048[i+12] = col[3];
        }
    }
    if (JSON.stringify(oldBoard) !== JSON.stringify(board2048)) {
        addRandom2048();
        render2048();
        const scoreEl = document.getElementById('score');
        if (scoreEl) scoreEl.innerText = score2048;
        if (score2048 > best2048) {
            best2048 = score2048;
            localStorage.setItem('best2048Score', best2048);
            const bestEl = document.getElementById('bestScore');
            if (bestEl) bestEl.innerText = best2048;
        }
        if (board2048.includes(2048)) {
            game2048Over = true;
            playSound('win');
            showVictory("You Win! 🎉", "You reached 2048!", init2048);
            return;
        }
        // Check game over
        if (!canMove2048()) {
            game2048Over = true;
            showVictory("Game Over!", "Score: " + score2048, init2048);
        }
    }
}

function canMove2048() {
    if (board2048.includes(0)) return true;
    for (let i = 0; i < 16; i++) {
        if (i % 4 !== 3 && board2048[i] === board2048[i+1]) return true;
        if (i < 12 && board2048[i] === board2048[i+4]) return true;
    }
    return false;
}

function setup2048Controls() {
    document.removeEventListener('keydown', handle2048Key);
    document.addEventListener('keydown', handle2048Key);
    const grid = document.getElementById('grid');
    if (!grid || grid.dataset.touch === '1') return;
    grid.dataset.touch = '1';
    let sx = 0, sy = 0;
    grid.addEventListener('touchstart', e => {
        sx = e.touches[0].clientX; sy = e.touches[0].clientY;
    }, { passive: true });
    grid.addEventListener('touchend', e => {
        const dx = e.changedTouches[0].clientX - sx;
        const dy = e.changedTouches[0].clientY - sy;
        if (Math.abs(dx) > Math.abs(dy)) {
            if (Math.abs(dx) > 30) move2048(dx > 0 ? 'right' : 'left');
        } else {
            if (Math.abs(dy) > 30) move2048(dy > 0 ? 'down' : 'up');
        }
    }, { passive: true });
}

function handle2048Key(e) {
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
    e.preventDefault();
    move2048({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key]);
}

// =========================================
// BRICK BREAKER - FIXED
// =========================================
let brickCanvas, brickCtx;
let brickBallRadius = 8, brickX, brickY, brickDX, brickDY;
let brickPaddleHeight = 10, brickPaddleWidth = 75, brickPaddleX;
let brickRightPressed = false, brickLeftPressed = false;
let brickRowCount = 5, brickColumnCount = 5;
let brickWidth = 50, brickHeight = 20, brickPadding = 10;
let brickOffsetTop = 30, brickOffsetLeft = 20;
let bricks = [], brickScore = 0;
let brickInterval = null, brickIsPlaying = false;
let brickHighScore = parseInt(localStorage.getItem('brickHighScore')) || 0;

function initBrick() {
    brickCanvas = document.getElementById('gameCanvas');
    if (!brickCanvas) return;
    brickCtx = brickCanvas.getContext('2d');
    const highEl = document.getElementById('highScore');
    if (highEl) highEl.innerText = brickHighScore;
    
    document.addEventListener('keydown', e => {
        if (e.key === 'Right' || e.key === 'ArrowRight') brickRightPressed = true;
        if (e.key === 'Left' || e.key === 'ArrowLeft') brickLeftPressed = true;
    });
    document.addEventListener('keyup', e => {
        if (e.key === 'Right' || e.key === 'ArrowRight') brickRightPressed = false;
        if (e.key === 'Left' || e.key === 'ArrowLeft') brickLeftPressed = false;
    });
    brickCanvas.addEventListener('touchmove', e => {
        e.preventDefault();
        const rect = brickCanvas.getBoundingClientRect();
        const scaleX = brickCanvas.width / rect.width;
        const relX = (e.touches[0].clientX - rect.left) * scaleX;
        brickPaddleX = Math.max(0, Math.min(brickCanvas.width - brickPaddleWidth, relX - brickPaddleWidth/2));
    }, { passive: false });
    
    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.addEventListener('click', startBrick);
}

function startBrick() {
    if (brickIsPlaying) return;
    playSound('click');
    brickIsPlaying = true;
    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.style.display = 'none';
    brickX = brickCanvas.width / 2;
    brickY = brickCanvas.height - 30;
    brickDX = 3; brickDY = -3;
    brickPaddleX = (brickCanvas.width - brickPaddleWidth) / 2;
    brickScore = 0;
    const scoreEl = document.getElementById('score');
    if (scoreEl) scoreEl.innerText = 0;
    bricks = [];
    for (let c = 0; c < brickColumnCount; c++) {
        bricks[c] = [];
        for (let r = 0; r < brickRowCount; r++) {
            bricks[c][r] = { x: 0, y: 0, status: 1 };
        }
    }
    clearInterval(brickInterval);
    brickInterval = setInterval(drawBrick, 10);
}

function drawBrick() {
    brickCtx.clearRect(0, 0, brickCanvas.width, brickCanvas.height);
    // Ball
    brickCtx.beginPath();
    brickCtx.arc(brickX, brickY, brickBallRadius, 0, Math.PI*2);
    brickCtx.fillStyle = "#00d4ff"; brickCtx.fill();
    brickCtx.closePath();
    // Paddle
    brickCtx.beginPath();
    brickCtx.rect(brickPaddleX, brickCanvas.height - brickPaddleHeight - 5, brickPaddleWidth, brickPaddleHeight);
    brickCtx.fillStyle = "#8b5cf6"; brickCtx.fill();
    brickCtx.closePath();
    // Bricks
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status === 1) {
                const bx = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                const by = (r * (brickHeight + brickPadding)) + brickOffsetTop;
                bricks[c][r].x = bx; bricks[c][r].y = by;
                brickCtx.beginPath();
                brickCtx.rect(bx, by, brickWidth, brickHeight);
                brickCtx.fillStyle = "#ef4444"; brickCtx.fill();
                brickCtx.closePath();
            }
        }
    }
    // Wall collision
    if (brickX + brickDX > brickCanvas.width - brickBallRadius || brickX + brickDX < brickBallRadius) brickDX = -brickDX;
    if (brickY + brickDY < brickBallRadius) brickDY = -brickDY;
    // Paddle collision
    const paddleTop = brickCanvas.height - brickPaddleHeight - 5;
    if (brickY + brickDY + brickBallRadius > paddleTop && brickY + brickDY - brickBallRadius < paddleTop + brickPaddleHeight) {
        if (brickX > brickPaddleX && brickX < brickPaddleX + brickPaddleWidth) {
            brickDY = -Math.abs(brickDY);
            const hit = (brickX - (brickPaddleX + brickPaddleWidth/2)) / (brickPaddleWidth/2);
            brickDX = hit * 5;
        }
    }
    // Bottom
    if (brickY + brickDY > brickCanvas.height - brickBallRadius) {
        clearInterval(brickInterval);
        brickIsPlaying = false;
        if (brickScore > brickHighScore) {
            brickHighScore = brickScore;
            localStorage.setItem('brickHighScore', brickHighScore);
            const hEl = document.getElementById('highScore');
            if (hEl) hEl.innerText = brickHighScore;
        }
        showVictory("Game Over!", "Score: " + brickScore, () => {
            const btn = document.getElementById('startBtn');
            if (btn) { btn.style.display = 'inline-block'; btn.innerText = 'Play Again'; }
        });
        return;
    }
    // Brick collision
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const b = bricks[c][r];
            if (b.status === 1 && brickX > b.x - brickBallRadius && brickX < b.x + brickWidth + brickBallRadius &&
                brickY > b.y - brickBallRadius && brickY < b.y + brickHeight + brickBallRadius) {
                brickDY = -brickDY;
                b.status = 0;
                brickScore++;
                const sEl = document.getElementById('score');
                if (sEl) sEl.innerText = brickScore;
                if (brickScore === brickRowCount * brickColumnCount) {
                    clearInterval(brickInterval);
                    brickIsPlaying = false;
                    if (brickScore > brickHighScore) {
                        brickHighScore = brickScore;
                        localStorage.setItem('brickHighScore', brickHighScore);
                    }
                    playSound('win');
                    showVictory("You Win! 🎉", "All bricks destroyed!", () => {
                        const btn = document.getElementById('startBtn');
                        if (btn) { btn.style.display = 'inline-block'; btn.innerText = 'Play Again'; }
                    });
                    return;
                }
            }
        }
    }
    if (brickRightPressed && brickPaddleX < brickCanvas.width - brickPaddleWidth) brickPaddleX += 7;
    if (brickLeftPressed && brickPaddleX > 0) brickPaddleX -= 7;
    brickX += brickDX; brickY += brickDY;
}

// =========================================
// RPS - WITH 2-PLAYER MODE
// =========================================
let rpsMode = 'computer';
let rpsPlayerScore = 0, rpsCpuScore = 0;
let rpsGameOver = false;
let rpsPlayer2Turn = false;

function initRPS() {
    const modeSelection = document.getElementById('modeSelection');
    const gameArea = document.getElementById('gameArea');
    if (!modeSelection || !gameArea) return;
    
    // Add 2-player button dynamically if not exists
    if (!document.getElementById('pvpBtn')) {
        const pvpBtn = document.createElement('button');
        pvpBtn.id = 'pvpBtn';
        pvpBtn.className = 'btn';
        pvpBtn.style.margin = '5px';
        pvpBtn.innerText = '2 Player Mode 👥';
        modeSelection.appendChild(pvpBtn);
    }
    
    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', function() {
            rpsMode = this.getAttribute('data-mode');
            modeSelection.style.display = 'none';
            gameArea.style.display = 'block';
            resetRPS();
        });
    });
    const pvpBtn = document.getElementById('pvpBtn');
    if (pvpBtn) pvpBtn.addEventListener('click', () => {
        rpsMode = 'pvp';
        modeSelection.style.display = 'none';
        gameArea.style.display = 'block';
        resetRPS();
    });
    
    document.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', function() {
            if (rpsGameOver) return;
            playRPS(this.getAttribute('data-choice'));
        });
    });
    
    const resetBtn = document.getElementById('resetRPS');
    if (resetBtn) resetBtn.addEventListener('click', () => {
        rpsMode = 'computer';
        resetRPS();
        modeSelection.style.display = 'block';
        gameArea.style.display = 'none';
    });
}

function resetRPS() {
    rpsPlayerScore = 0; rpsCpuScore = 0; rpsGameOver = false; rpsPlayer2Turn = false;
    const p = document.getElementById('playerScore');
    const c = document.getElementById('cpuScore');
    if (p) p.innerText = 0;
    if (c) c.innerText = 0;
    const pc = document.getElementById('playerChoice');
    const cc = document.getElementById('cpuChoice');
    if (pc) pc.innerText = '❔';
    if (cc) cc.innerText = '❔';
    const r = document.getElementById('resultText');
    if (r) { r.innerText = rpsMode === 'pvp' ? 'Player 1: Choose your move!' : 'Choose your move!'; r.className = 'result-text'; }
}

function playRPS(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const emojis = { rock: '✊', paper: '✋', scissors: '✌️' };
    const pChoiceEl = document.getElementById('playerChoice');
    const cChoiceEl = document.getElementById('cpuChoice');
    const resultEl = document.getElementById('resultText');
    
    if (rpsMode === 'pvp') {
        // 2-player: hidden choices, alternate
        if (!rpsPlayer2Turn) {
            // Player 1 chose
            if (pChoiceEl) pChoiceEl.innerText = emojis[playerChoice];
            rpsPlayer2Turn = true;
            if (resultEl) resultEl.innerText = 'Player 2: Choose your move!';
            return;
        } else {
            // Player 2 chose - resolve
            const p2Choice = playerChoice;
            if (cChoiceEl) cChoiceEl.innerText = emojis[p2Choice];
            const p1Choice = Object.keys(emojis).find(k => emojis[k] === pChoiceEl.innerText);
            let result = '';
            if (p1Choice === p2Choice) {
                result = "It's a Tie! 🤝";
                resultEl.className = 'result-text tie-text';
            } else if ((p1Choice==='rock'&&p2Choice==='scissors')||(p1Choice==='paper'&&p2Choice==='rock')||(p1Choice==='scissors'&&p2Choice==='paper')) {
                result = 'Player 1 Wins! 🎉';
                rpsPlayerScore++;
                resultEl.className = 'result-text win-text';
            } else {
                result = 'Player 2 Wins! 🎉';
                rpsCpuScore++;
                resultEl.className = 'result-text lose-text';
            }
            resultEl.innerText = result;
            rpsPlayer2Turn = false;
        }
    } else {
        const cpuChoice = choices[Math.floor(Math.random()*choices.length)];
        if (pChoiceEl) pChoiceEl.innerText = emojis[playerChoice];
        if (cChoiceEl) cChoiceEl.innerText = emojis[cpuChoice];
        let result = '';
        if (playerChoice === cpuChoice) {
            result = "It's a Tie! 🤝";
            resultEl.className = 'result-text tie-text';
        } else if ((playerChoice==='rock'&&cpuChoice==='scissors')||(playerChoice==='paper'&&cpuChoice==='rock')||(playerChoice==='scissors'&&cpuChoice==='paper')) {
            result = 'You Win! 🎉';
            rpsPlayerScore++;
            resultEl.className = 'result-text win-text';
            playSound('win');
        } else {
            result = 'You Lose! 😢';
            rpsCpuScore++;
            resultEl.className = 'result-text lose-text';
        }
        resultEl.innerText = result;
    }
    
    const pScoreEl = document.getElementById('playerScore');
    const cScoreEl = document.getElementById('cpuScore');
    if (pScoreEl) pScoreEl.innerText = rpsPlayerScore;
    if (cScoreEl) cScoreEl.innerText = rpsCpuScore;
    
    if (rpsPlayerScore === 5 || rpsCpuScore === 5) {
        rpsGameOver = true;
        const winner = rpsPlayerScore === 5 ? (rpsMode === 'pvp' ? 'Player 1' : 'You') : (rpsMode === 'pvp' ? 'Player 2' : 'Computer');
        showVictory("Game Over! 🎮", `${winner} won the match!`, resetRPS);
    }
}

// =========================================
// SNAKE GAME - FIXED
// =========================================
function initSnake() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const box = 15;
    let snake = [];
    let direction = 'RIGHT';
    let nextDirection = 'RIGHT';
    let food = { x: 0, y: 0 };
    let snakeScore = 0;
    let snakeInterval = null;
    let snakePlaying = false;
    const scoreEl = document.getElementById('snakeScore');
    const startBtn = document.getElementById('snakeStart');
    
    // Touch controls
    let touchStartX = 0, touchStartY = 0;
    canvas.addEventListener('touchstart', e => {
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
    }, { passive: true });
    canvas.addEventListener('touchend', e => {
        if (!snakePlaying) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 30 && direction !== 'LEFT') nextDirection = 'RIGHT';
            else if (dx < -30 && direction !== 'RIGHT') nextDirection = 'LEFT';
        } else {
            if (dy > 30 && direction !== 'UP') nextDirection = 'DOWN';
            else if (dy < -30 && direction !== 'DOWN') nextDirection = 'UP';
        }
    }, { passive: true });
    
    document.addEventListener('keydown', e => {
        if (!snakePlaying) return;
        if (e.key === 'ArrowLeft' && direction !== 'RIGHT') nextDirection = 'LEFT';
        if (e.key === 'ArrowUp' && direction !== 'DOWN') nextDirection = 'UP';
        if (e.key === 'ArrowRight' && direction !== 'LEFT') nextDirection = 'RIGHT';
        if (e.key === 'ArrowDown' && direction !== 'UP') nextDirection = 'DOWN';
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
    });
    
    function spawnFood() {
        food = {
            x: Math.floor(Math.random() * (canvas.width / box)) * box,
            y: Math.floor(Math.random() * (canvas.height / box)) * box
        };
    }
    
    if (startBtn) startBtn.addEventListener('click', () => {
        if (snakePlaying) return;
        snakePlaying = true;
        startBtn.style.display = 'none';
        snake = [{ x: 10*box, y: 10*box }];
        direction = 'RIGHT'; nextDirection = 'RIGHT';
        snakeScore = 0;
        if (scoreEl) scoreEl.innerText = 0;
        spawnFood();
        clearInterval(snakeInterval);
        snakeInterval = setInterval(drawSnake, 100);
    });
    
    function drawSnake() {
        direction = nextDirection;
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        for (let i = 0; i < snake.length; i++) {
            ctx.fillStyle = i === 0 ? '#00d4ff' : '#8b5cf6';
            ctx.fillRect(snake[i].x, snake[i].y, box, box);
            ctx.strokeStyle = '#0b1120';
            ctx.strokeRect(snake[i].x, snake[i].y, box, box);
        }
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(food.x, food.y, box, box);
        
        let headX = snake[0].x, headY = snake[0].y;
        if (direction === 'LEFT') headX -= box;
        if (direction === 'UP') headY -= box;
        if (direction === 'RIGHT') headX += box;
        if (direction === 'DOWN') headY += box;
        
        if (headX < 0 || headX >= canvas.width || headY < 0 || headY >= canvas.height ||
            snake.some(s => s.x === headX && s.y === headY)) {
            clearInterval(snakeInterval);
            snakePlaying = false;
            playSound('win');
            showVictory('Game Over!', 'Score: ' + snakeScore, () => {
                if (startBtn) { startBtn.style.display = 'inline-block'; startBtn.innerText = 'Play Again'; }
            });
            return;
        }
        
        if (headX === food.x && headY === food.y) {
            snakeScore++;
            if (scoreEl) scoreEl.innerText = snakeScore;
            spawnFood();
        } else {
            snake.pop();
        }
        snake.unshift({ x: headX, y: headY });
    }
}

// =========================================
// TIC TAC TOE - WITH AI
// =========================================
function initTicTacToe() {
    const boardEl = document.getElementById('tttBoard');
    if (!boardEl) return;
    let currentPlayer = 'X';
    let gameState = ['','','','','','','','',''];
    let gameActive = true;
    let vsAI = false;
    const cells = boardEl.querySelectorAll('.ttt-cell');
    const statusEl = document.getElementById('tttStatus');
    
    // Add AI mode toggle
    if (!document.getElementById('tttModeBtn')) {
        const modeBtn = document.createElement('button');
        modeBtn.id = 'tttModeBtn';
        modeBtn.className = 'btn';
        modeBtn.style.marginTop = '10px';
        modeBtn.innerText = 'Play vs AI 🤖';
        boardEl.parentNode.insertBefore(modeBtn, boardEl.nextSibling);
        modeBtn.addEventListener('click', () => {
            vsAI = !vsAI;
            modeBtn.innerText = vsAI ? 'Play vs Human 👥' : 'Play vs AI 🤖';
            resetTicTacToe();
        });
    }
    
    const winPatterns = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
    
    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(cell, index));
    });
    
    function handleCellClick(cell, index) {
        if (gameState[index] !== '' || !gameActive || (vsAI && currentPlayer === 'O')) return;
        makeMove(cell, index);
        if (gameActive && vsAI && currentPlayer === 'O') {
            setTimeout(aiMove, 400);
        }
    }
    
    function makeMove(cell, index) {
        gameState[index] = currentPlayer;
        cell.innerText = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());
        checkResult();
    }
    
    function aiMove() {
        if (!gameActive) return;
        // Simple AI: win, block, else random
        let move = findBestMove();
        if (move === -1) {
            const empty = gameState.map((v,i) => v === '' ? i : -1).filter(i => i !== -1);
            if (empty.length === 0) return;
            move = empty[Math.floor(Math.random()*empty.length)];
        }
        const cell = cells[move];
        makeMove(cell, move);
    }
    
    function findBestMove() {
        // Win move
        for (const p of winPatterns) {
            const [a,b,c] = p;
            const vals = [gameState[a], gameState[b], gameState[c]];
            if (vals.filter(v => v === 'O').length === 2 && vals.includes('')) {
                return [a,b,c][vals.indexOf('')];
            }
        }
        // Block move
        for (const p of winPatterns) {
            const [a,b,c] = p;
            const vals = [gameState[a], gameState[b], gameState[c]];
            if (vals.filter(v => v === 'X').length === 2 && vals.includes('')) {
                return [a,b,c][vals.indexOf('')];
            }
        }
        // Center
        if (gameState[4] === '') return 4;
        return -1;
    }
    
    function checkResult() {
        for (const p of winPatterns) {
            const [a,b,c] = p;
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                gameActive = false;
                playSound('win');
                showVictory('Game Over!', `${currentPlayer} Wins! 🎉`, resetTicTacToe);
                return;
            }
        }
        if (!gameState.includes('')) {
            gameActive = false;
            showVictory('Draw!', "It's a tie! 🤝", resetTicTacToe);
            return;
        }
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        if (statusEl) statusEl.innerText = `Player ${currentPlayer}'s turn`;
    }
    
    function resetTicTacToe() {
        gameState = ['','','','','','','','',''];
        gameActive = true;
        currentPlayer = 'X';
        cells.forEach(cell => { cell.innerText = ''; cell.classList.remove('x','o'); });
        if (statusEl) statusEl.innerText = "Player X's turn";
    }
    
    const resetBtn = document.getElementById('tttReset');
    if (resetBtn) resetBtn.addEventListener('click', resetTicTacToe);
}

// =========================================
// INIT
// =========================================
document.addEventListener('DOMContentLoaded', () => {
    if (document.getElementById('grid')) {
        init2048();
        setup2048Controls();
        const rBtn = document.getElementById('restartBtn');
        if (rBtn) {
            const newBtn = rBtn.cloneNode(true);
            rBtn.parentNode.replaceChild(newBtn, rBtn);
            newBtn.addEventListener('click', () => { init2048(); setup2048Controls(); });
        }
    }
    if (document.getElementById('gameCanvas')) initBrick();
    if (document.getElementById('modeSelection')) initRPS();
    if (document.getElementById('snakeCanvas')) initSnake();
    if (document.getElementById('tttBoard')) initTicTacToe();
});
