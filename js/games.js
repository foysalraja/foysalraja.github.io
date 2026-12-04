// =========================================
// All Games Logic
// =========================================

// ============ SOUND HELPER ============
function playSound(type) {
    const clickSound = document.getElementById('clickSound');
    const winSound = document.getElementById('winSound');

    if (type === 'click' && clickSound) {
        clickSound.play().catch(() => {});
    }
    if (type === 'win' && winSound) {
        winSound.play().catch(() => {});
    }
}

// ============ VICTORY MODAL ============
function showVictory(title, text, callback) {
    const modal = document.getElementById('victoryModal');
    if (!modal) return;

    document.getElementById('victoryTitle').innerText = title;
    document.getElementById('victoryText').innerText = text;
    modal.classList.add('active');

    const playAgainBtn = modal.querySelector('.btn');
    if (playAgainBtn) {
        const newBtn = playAgainBtn.cloneNode(true);
        playAgainBtn.parentNode.replaceChild(newBtn, playAgainBtn);
        newBtn.addEventListener('click', function () {
            playSound('click');
            modal.classList.remove('active');
            if (callback) callback();
        });
    }
}

// =========================================
// 2048 GAME
// =========================================
let board2048 = [], score2048 = 0;
let best2048 = parseInt(localStorage.getItem('best2048Score')) || 0;

function init2048() {
    const grid = document.getElementById('grid');
    if (!grid) return;

    board2048 = Array(16).fill(0);
    score2048 = 0;

    const scoreEl = document.getElementById('score');
    const bestEl = document.getElementById('bestScore');
    if (scoreEl) scoreEl.innerText = 0;
    if (bestEl) bestEl.innerText = best2048;

    addRandom2048();
    addRandom2048();
    render2048();

    document.addEventListener('keydown', handle2048Key);
    setup2048Touch();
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

function handle2048Key(e) {
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    e.preventDefault();

    const map = {
        ArrowUp: 'up',
        ArrowDown: 'down',
        ArrowLeft: 'left',
        ArrowRight: 'right'
    };
    move2048(map[e.key]);
}

function move2048(direction) {
    let moved = false;
    const oldBoard = [...board2048];

    if (direction === 'left' || direction === 'right') {
        for (let i = 0; i < 16; i += 4) {
            let row = [board2048[i], board2048[i + 1], board2048[i + 2], board2048[i + 3]];
            row = row.filter(v => v !== 0);
            if (direction === 'right') row.reverse();

            for (let j = 0; j < row.length - 1; j++) {
                if (row[j] === row[j + 1]) {
                    row[j] *= 2;
                    score2048 += row[j];
                    row.splice(j + 1, 1);
                }
            }

            if (direction === 'right') row.reverse();
            while (row.length < 4) {
                direction === 'left' ? row.push(0) : row.unshift(0);
            }

            board2048[i] = row[0];
            board2048[i + 1] = row[1];
            board2048[i + 2] = row[2];
            board2048[i + 3] = row[3];
        }
    } else {
        for (let i = 0; i < 4; i++) {
            let col = [board2048[i], board2048[i + 4], board2048[i + 8], board2048[i + 12]];
            col = col.filter(v => v !== 0);
            if (direction === 'down') col.reverse();

            for (let j = 0; j < col.length - 1; j++) {
                if (col[j] === col[j + 1]) {
                    col[j] *= 2;
                    score2048 += col[j];
                    col.splice(j + 1, 1);
                }
            }

            if (direction === 'down') col.reverse();
            while (col.length < 4) {
                direction === 'up' ? col.push(0) : col.unshift(0);
            }

            board2048[i] = col[0];
            board2048[i + 4] = col[1];
            board2048[i + 8] = col[2];
            board2048[i + 12] = col[3];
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
            playSound('win');
            showVictory("You Win! 🎉", "You reached 2048!", () => init2048());
        }
    }
}

function setup2048Touch() {
    const grid = document.getElementById('grid');
    if (!grid) return;

    let startX = 0, startY = 0;

    grid.addEventListener('touchstart', e => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
    }, { passive: true });

    grid.addEventListener('touchend', e => {
        const endX = e.changedTouches[0].clientX;
        const endY = e.changedTouches[0].clientY;
        const dx = endX - startX;
        const dy = endY - startY;

        if (Math.abs(dx) > Math.abs(dy)) {
            if (Math.abs(dx) > 30) move2048(dx > 0 ? 'right' : 'left');
        } else {
            if (Math.abs(dy) > 30) move2048(dy > 0 ? 'down' : 'up');
        }
    }, { passive: true });
}

// =========================================
// BRICK BREAKER
// =========================================
let brickCanvas, brickCtx;
let brickBallRadius = 8, brickX, brickY, brickDX, brickDY;
let brickPaddleHeight = 10, brickPaddleWidth = 75, brickPaddleX;
let brickRightPressed = false, brickLeftPressed = false;
let brickRowCount = 5, brickColumnCount = 5;
let brickWidth = 50, brickHeight = 20, brickPadding = 10;
let brickOffsetTop = 30, brickOffsetLeft = 20;
let bricks = [], brickScore = 0;
let brickInterval, brickIsPlaying = false;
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
        const rect = brickCanvas.getBoundingClientRect();
        const relativeX = e.touches[0].clientX - rect.left;
        if (relativeX > 0 && relativeX < brickCanvas.width) {
            brickPaddleX = relativeX - brickPaddleWidth / 2;
        }
    }, { passive: true });

    const startBtn = document.getElementById('startBtn');
    if (startBtn) {
        startBtn.addEventListener('click', startBrick);
    }
}

function startBrick() {
    if (brickIsPlaying) return;
    playSound('click');
    brickIsPlaying = true;

    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.style.display = 'none';

    brickX = brickCanvas.width / 2;
    brickY = brickCanvas.height - 30;
    brickDX = 3;
    brickDY = -3;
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
    brickCtx.arc(brickX, brickY, brickBallRadius, 0, Math.PI * 2);
    brickCtx.fillStyle = "#00d4ff";
    brickCtx.fill();
    brickCtx.closePath();

    // Paddle
    brickCtx.beginPath();
    brickCtx.rect(brickPaddleX, brickCanvas.height - brickPaddleHeight - 5, brickPaddleWidth, brickPaddleHeight);
    brickCtx.fillStyle = "#8b5cf6";
    brickCtx.fill();
    brickCtx.closePath();

    // Bricks
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            if (bricks[c][r].status === 1) {
                const brickXPos = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                const brickYPos = (r * (brickHeight + brickPadding)) + brickOffsetTop;
                bricks[c][r].x = brickXPos;
                bricks[c][r].y = brickYPos;

                brickCtx.beginPath();
                brickCtx.rect(brickXPos, brickYPos, brickWidth, brickHeight);
                brickCtx.fillStyle = "#ef4444";
                brickCtx.fill();
                brickCtx.closePath();
            }
        }
    }

    // Wall collision
    if (brickX + brickDX > brickCanvas.width - brickBallRadius || brickX + brickDX < brickBallRadius) {
        brickDX = -brickDX;
    }
    if (brickY + brickDY < brickBallRadius) {
        brickDY = -brickDY;
    } else if (brickY + brickDY > brickCanvas.height - brickBallRadius - brickPaddleHeight - 5) {
        if (brickX > brickPaddleX && brickX < brickPaddleX + brickPaddleWidth) {
            brickDY = -brickDY;
        } else if (brickY + brickDY > brickCanvas.height) {
            clearInterval(brickInterval);
            brickIsPlaying = false;
            playSound('win');

            if (brickScore > brickHighScore) {
                brickHighScore = brickScore;
                localStorage.setItem('brickHighScore', brickHighScore);
            }

            showVictory("Game Over!", "Your Score: " + brickScore, () => {
                const btn = document.getElementById('startBtn');
                if (btn) {
                    btn.style.display = 'inline-block';
                    btn.innerText = 'Play Again';
                }
            });
            return;
        }
    }

    // Brick collision
    for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
            const b = bricks[c][r];
            if (b.status === 1) {
                if (brickX > b.x && brickX < b.x + brickWidth && brickY > b.y && brickY < b.y + brickHeight) {
                    brickDY = -brickDY;
                    b.status = 0;
                    brickScore++;
                    const scoreEl = document.getElementById('score');
                    if (scoreEl) scoreEl.innerText = brickScore;

                    if (brickScore === brickRowCount * brickColumnCount) {
                        clearInterval(brickInterval);
                        brickIsPlaying = false;
                        playSound('win');

                        if (brickScore > brickHighScore) {
                            brickHighScore = brickScore;
                            localStorage.setItem('brickHighScore', brickHighScore);
                            const highEl = document.getElementById('highScore');
                            if (highEl) highEl.innerText = brickHighScore;
                        }

                        showVictory("You Win! 🎉", "All bricks destroyed!", () => {
                            const btn = document.getElementById('startBtn');
                            if (btn) {
                                btn.style.display = 'inline-block';
                                btn.innerText = 'Play Again';
                            }
                        });
                        return;
                    }
                }
            }
        }
    }

    // Paddle movement
    if (brickRightPressed && brickPaddleX < brickCanvas.width - brickPaddleWidth) {
        brickPaddleX += 7;
    }
    if (brickLeftPressed && brickPaddleX > 0) {
        brickPaddleX -= 7;
    }

    brickX += brickDX;
    brickY += brickDY;
}

// =========================================
// ROCK PAPER SCISSORS
// =========================================
let rpsMode = 'computer';
let rpsPlayerScore = 0, rpsCpuScore = 0;
let rpsGameOver = false;

function initRPS() {
    const modeSelection = document.getElementById('modeSelection');
    const gameArea = document.getElementById('gameArea');
    if (!modeSelection || !gameArea) return;

    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', function () {
            rpsMode = this.getAttribute('data-mode');
            modeSelection.style.display = 'none';
            gameArea.style.display = 'block';
            resetRPS();
        });
    });

    document.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', function () {
            if (rpsGameOver) return;
            playRPS(this.getAttribute('data-choice'));
        });
    });

    const resetBtn = document.getElementById('resetRPS');
    if (resetBtn) {
        resetBtn.addEventListener('click', function () {
            rpsMode = 'computer';
            resetRPS();
            modeSelection.style.display = 'block';
            gameArea.style.display = 'none';
        });
    }
}

function resetRPS() {
    rpsPlayerScore = 0;
    rpsCpuScore = 0;
    rpsGameOver = false;

    const pScore = document.getElementById('playerScore');
    const cScore = document.getElementById('cpuScore');
    if (pScore) pScore.innerText = 0;
    if (cScore) cScore.innerText = 0;

    const pChoice = document.getElementById('playerChoice');
    const cChoice = document.getElementById('cpuChoice');
    if (pChoice) pChoice.innerText = '❔';
    if (cChoice) cChoice.innerText = '❔';

    const result = document.getElementById('resultText');
    if (result) result.innerText = 'Choose your move!';
}

function playRPS(playerChoice) {
    const choices = ['rock', 'paper', 'scissors'];
    const emojis = { rock: '✊', paper: '✋', scissors: '✌️' };

    let cpuChoice;
    if (rpsMode === 'computer') {
        cpuChoice = choices[Math.floor(Math.random() * choices.length)];
    } else {
        // Two-player mode: alternate? Simple random AI for now
        cpuChoice = choices[Math.floor(Math.random() * choices.length)];
    }

    const pChoiceEl = document.getElementById('playerChoice');
    const cChoiceEl = document.getElementById('cpuChoice');
    const resultEl = document.getElementById('resultText');

    if (pChoiceEl) pChoiceEl.innerText = emojis[playerChoice];
    if (cChoiceEl) cChoiceEl.innerText = emojis[cpuChoice];

    let result = '';
    if (playerChoice === cpuChoice) {
        result = "It's a Tie! 🤝";
        if (resultEl) resultEl.className = 'result-text tie-text';
    } else if (
        (playerChoice === 'rock' && cpuChoice === 'scissors') ||
        (playerChoice === 'paper' && cpuChoice === 'rock') ||
        (playerChoice === 'scissors' && cpuChoice === 'paper')
    ) {
        result = 'You Win! 🎉';
        rpsPlayerScore++;
        if (resultEl) resultEl.className = 'result-text win-text';
        playSound('win');
    } else {
        result = 'You Lose! 😢';
        rpsCpuScore++;
        if (resultEl) resultEl.className = 'result-text lose-text';
    }

    const pScoreEl = document.getElementById('playerScore');
    const cScoreEl = document.getElementById('cpuScore');
    if (pScoreEl) pScoreEl.innerText = rpsPlayerScore;
    if (cScoreEl) cScoreEl.innerText = rpsCpuScore;

    if (resultEl) resultEl.innerText = result;

    if (rpsPlayerScore === 5 || rpsCpuScore === 5) {
        rpsGameOver = true;
        const winner = rpsPlayerScore === 5 ? 'You' : 'Computer';
        showVictory("Game Over! 🎮", `${winner} won the match!`, resetRPS);
    }
}

// =========================================
// SNAKE GAME (Basic Implementation)
// =========================================
function initSnake() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const box = 15;
    let snake = [{ x: 10 * box, y: 10 * box }];
    let direction = 'RIGHT';
    let food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };
    let snakeScore = 0;
    let snakeInterval;
    let snakePlaying = false;

    const scoreEl = document.getElementById('snakeScore');
    if (scoreEl) scoreEl.innerText = 0;

    document.addEventListener('keydown', e => {
        if (!snakePlaying) return;
        if (e.key === 'ArrowLeft' && direction !== 'RIGHT') direction = 'LEFT';
        if (e.key === 'ArrowUp' && direction !== 'DOWN') direction = 'UP';
        if (e.key === 'ArrowRight' && direction !== 'LEFT') direction = 'RIGHT';
        if (e.key === 'ArrowDown' && direction !== 'UP') direction = 'DOWN';
    });

    const startBtn = document.getElementById('snakeStart');
    if (startBtn) {
        startBtn.addEventListener('click', function () {
            if (snakePlaying) return;
            snakePlaying = true;
            this.style.display = 'none';
            snake = [{ x: 10 * box, y: 10 * box }];
            direction = 'RIGHT';
            snakeScore = 0;
            if (scoreEl) scoreEl.innerText = 0;
            food = {
                x: Math.floor(Math.random() * 20) * box,
                y: Math.floor(Math.random() * 20) * box
            };
            clearInterval(snakeInterval);
            snakeInterval = setInterval(drawSnake, 100);
        });
    }

    function drawSnake() {
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Snake
        for (let i = 0; i < snake.length; i++) {
            ctx.fillStyle = i === 0 ? '#00d4ff' : '#8b5cf6';
            ctx.fillRect(snake[i].x, snake[i].y, box, box);
            ctx.strokeStyle = '#0b1120';
            ctx.strokeRect(snake[i].x, snake[i].y, box, box);
        }

        // Food
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(food.x, food.y, box, box);

        // Movement
        let snakeX = snake[0].x;
        let snakeY = snake[0].y;

        if (direction === 'LEFT') snakeX -= box;
        if (direction === 'UP') snakeY -= box;
        if (direction === 'RIGHT') snakeX += box;
        if (direction === 'DOWN') snakeY += box;

        // Eat food
        if (snakeX === food.x && snakeY === food.y) {
            snakeScore++;
            if (scoreEl) scoreEl.innerText = snakeScore;
            food = {
                x: Math.floor(Math.random() * 20) * box,
                y: Math.floor(Math.random() * 20) * box
            };
        } else {
            snake.pop();
        }

        const newHead = { x: snakeX, y: snakeY };

        // Collision
        if (
            snakeX < 0 || snakeX >= canvas.width ||
            snakeY < 0 || snakeY >= canvas.height ||
            snake.some(seg => seg.x === snakeX && seg.y === snakeY)
        ) {
            clearInterval(snakeInterval);
            snakePlaying = false;
        if (
            snakeX < 0 || snakeX >= canvas.width ||
            snakeY < 0 || snakeY >= canvas.height ||
            snake.some(seg => seg.x === snakeX && seg.y === snakeY)
        ) {
            clearInterval(snakeInterval);
            snakePlaying = false;
            playSound('win');
            showVictory('Game Over!', 'Score: ' + snakeScore, () => {
                if (startBtn) {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                }
            });
            return;
        }

        snake.unshift(newHead);
    }
}

// =========================================
// TIC TAC TOE
// =========================================
function initTicTacToe() {
    const boardEl = document.getElementById('tttBoard');
    if (!boardEl) return;

    let currentPlayer = 'X';
    let gameState = ['', '', '', '', '', '', '', '', ''];
    let gameActive = true;

    const cells = boardEl.querySelectorAll('.ttt-cell');
    const statusEl = document.getElementById('tttStatus');

    const winPatterns = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];

    cells.forEach((cell, index) => {
        cell.addEventListener('click', () => handleCellClick(cell, index));
    });

    function handleCellClick(cell, index) {
        if (gameState[index] !== '' || !gameActive) return;

        gameState[index] = currentPlayer;
        cell.innerText = currentPlayer;
        cell.classList.add(currentPlayer.toLowerCase());

        checkResult();
    }

    function checkResult() {
        let roundWon = false;
        for (const pattern of winPatterns) {
            const [a, b, c] = pattern;
            if (gameState[a] && gameState[a] === gameState[b] && gameState[a] === gameState[c]) {
                roundWon = true;
                break;
            }
        }

        if (roundWon) {
            gameActive = false;
            playSound('win');
            showVictory('Game Over!', `${currentPlayer} Wins! 🎉`, resetTicTacToe);
            return;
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
        gameState = ['', '', '', '', '', '', '', '', ''];
        gameActive = true;
        currentPlayer = 'X';
        cells.forEach(cell => {
            cell.innerText = '';
            cell.classList.remove('x', 'o');
        });
        if (statusEl) statusEl.innerText = "Player X's turn";
    }

    const resetBtn = document.getElementById('tttReset');
    if (resetBtn) {
        resetBtn.addEventListener('click', resetTicTacToe);
    }
}

// =========================================
// INITIALIZE ON PAGE LOAD
// =========================================
document.addEventListener('DOMContentLoaded', function () {
    // 2048
    if (document.getElementById('grid')) {
        init2048();
        const restartBtn = document.getElementById('restartBtn');
        if (restartBtn) {
            restartBtn.addEventListener('click', init2048);
        }
    }

    // Brick Breaker
    if (document.getElementById('gameCanvas')) {
        initBrick();
    }

    // RPS
    if (document.getElementById('modeSelection')) {
        initRPS();
    }

    // Snake
    if (document.getElementById('snakeCanvas')) {
        initSnake();
    }

    // Tic Tac Toe
    if (document.getElementById('tttBoard')) {
        initTicTacToe();
    }
});
