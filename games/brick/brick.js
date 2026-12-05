// =========================================
// Brick Breaker Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const brickCanvas = document.getElementById('gameCanvas');
    if (!brickCanvas) return;

    const brickCtx = brickCanvas.getContext('2d');
    const brickBallRadius = 8;
    let brickX, brickY, brickDX, brickDY;
    const brickPaddleHeight = 10;
    const brickPaddleWidth = 75;
    let brickPaddleX;
    let brickRightPressed = false, brickLeftPressed = false;
    const brickRowCount = 5, brickColumnCount = 5;
    const brickWidth = 50, brickHeight = 20, brickPadding = 10;
    const brickOffsetTop = 30, brickOffsetLeft = 20;
    let bricks = [], brickScore = 0, brickInterval = null, brickIsPlaying = false;
    let brickHighScore = parseInt(localStorage.getItem('brickHighScore')) || 0;

    const highEl = document.getElementById('highScore');
    if (highEl) highEl.innerText = brickHighScore;

    document.addEventListener('keydown', function(e) {
        if (e.key === 'Right' || e.key === 'ArrowRight') brickRightPressed = true;
        if (e.key === 'Left' || e.key === 'ArrowLeft') brickLeftPressed = true;
    });
    document.addEventListener('keyup', function(e) {
        if (e.key === 'Right' || e.key === 'ArrowRight') brickRightPressed = false;
        if (e.key === 'Left' || e.key === 'ArrowLeft') brickLeftPressed = false;
    });

    brickCanvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        const rect = brickCanvas.getBoundingClientRect();
        const scaleX = brickCanvas.width / rect.width;
        const relX = (e.touches[0].clientX - rect.left) * scaleX;
        brickPaddleX = Math.max(0, Math.min(brickCanvas.width - brickPaddleWidth, relX - brickPaddleWidth / 2));
    }, { passive: false });

    const startBtn = document.getElementById('startBtn');
    if (startBtn) startBtn.addEventListener('click', startBrick);

    function startBrick() {
        if (brickIsPlaying) return;
        playSound('click');
        brickIsPlaying = true;
        if (startBtn) startBtn.style.display = 'none';
        brickX = brickCanvas.width / 2;
        brickY = brickCanvas.height - 30;
        brickDX = 3;
        brickDY = -3;
        brickPaddleX = (brickCanvas.width - brickPaddleWidth) / 2;
        brickScore = 0;
        if (document.getElementById('score')) document.getElementById('score').innerText = 0;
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
                    const bx = (c * (brickWidth + brickPadding)) + brickOffsetLeft;
                    const by = (r * (brickHeight + brickPadding)) + brickOffsetTop;
                    bricks[c][r].x = bx;
                    bricks[c][r].y = by;
                    brickCtx.beginPath();
                    brickCtx.rect(bx, by, brickWidth, brickHeight);
                    brickCtx.fillStyle = "#ef4444";
                    brickCtx.fill();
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
                const hit = (brickX - (brickPaddleX + brickPaddleWidth / 2)) / (brickPaddleWidth / 2);
                brickDX = hit * 5;
            }
        }

        // Bottom (game over)
        if (brickY + brickDY > brickCanvas.height - brickBallRadius) {
            clearInterval(brickInterval);
            brickIsPlaying = false;
            if (brickScore > brickHighScore) {
                brickHighScore = brickScore;
                localStorage.setItem('brickHighScore', brickHighScore);
                if (document.getElementById('highScore')) document.getElementById('highScore').innerText = brickHighScore;
            }
            showVictory("Game Over!", "Score: " + brickScore, function() {
                if (startBtn) {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                }
            });
            return;
        }

        // Brick collision
        for (let c = 0; c < brickColumnCount; c++) {
            for (let r = 0; r < brickRowCount; r++) {
                const b = bricks[c][r];
                if (b.status === 1 &&
                    brickX > b.x - brickBallRadius &&
                    brickX < b.x + brickWidth + brickBallRadius &&
                    brickY > b.y - brickBallRadius &&
                    brickY < b.y + brickHeight + brickBallRadius) {
                    brickDY = -brickDY;
                    b.status = 0;
                    brickScore++;
                    if (document.getElementById('score')) document.getElementById('score').innerText = brickScore;
                    if (brickScore === brickRowCount * brickColumnCount) {
                        clearInterval(brickInterval);
                        brickIsPlaying = false;
                        if (brickScore > brickHighScore) {
                            brickHighScore = brickScore;
                            localStorage.setItem('brickHighScore', brickHighScore);
                        }
                        playSound('win');
                        showVictory("You Win! 🎉", "All bricks destroyed!", function() {
                            if (startBtn) {
                                startBtn.style.display = 'inline-block';
                                startBtn.innerText = 'Play Again';
                            }
                        });
                        return;
                    }
                }
            }
        }

        if (brickRightPressed && brickPaddleX < brickCanvas.width - brickPaddleWidth) brickPaddleX += 7;
        if (brickLeftPressed && brickPaddleX > 0) brickPaddleX -= 7;

        brickX += brickDX;
        brickY += brickDY;
    }
});
