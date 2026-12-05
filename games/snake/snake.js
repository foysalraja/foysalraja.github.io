// =========================================
// Snake Game Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('snakeCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const box = 15;
    let snake = [], direction = 'RIGHT', nextDirection = 'RIGHT';
    let food = { x: 0, y: 0 }, snakeScore = 0;
    let snakeInterval = null, snakePlaying = false;
    const scoreEl = document.getElementById('snakeScore');
    const startBtn = document.getElementById('snakeStart');

    // Mobile Control Buttons
    if (!document.getElementById('snakeControls')) {
        const btnContainer = document.createElement('div');
        btnContainer.id = 'snakeControls';
        btnContainer.innerHTML = `
            <button class="btn" onclick="changeSnakeDir('UP')">↑</button>
            <button class="btn" onclick="changeSnakeDir('LEFT')">←</button>
            <button class="btn" onclick="changeSnakeDir('DOWN')">↓</button>
            <button class="btn" onclick="changeSnakeDir('RIGHT')">→</button>
        `;
        canvas.parentNode.appendChild(btnContainer);
    }

    window.changeSnakeDir = function(dir) {
        if (dir === 'LEFT' && direction !== 'RIGHT') nextDirection = 'LEFT';
        if (dir === 'UP' && direction !== 'DOWN') nextDirection = 'UP';
        if (dir === 'RIGHT' && direction !== 'LEFT') nextDirection = 'RIGHT';
        if (dir === 'DOWN' && direction !== 'UP') nextDirection = 'DOWN';
    };

    document.addEventListener('keydown', function(e) {
        if (!snakePlaying) return;
        if (e.key === 'ArrowLeft') changeSnakeDir('LEFT');
        if (e.key === 'ArrowUp') changeSnakeDir('UP');
        if (e.key === 'ArrowRight') changeSnakeDir('RIGHT');
        if (e.key === 'ArrowDown') changeSnakeDir('DOWN');
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
    });

    function spawnFood() {
        food = {
            x: Math.floor(Math.random() * (canvas.width / box)) * box,
            y: Math.floor(Math.random() * (canvas.height / box)) * box
        };
    }

    if (startBtn) startBtn.addEventListener('click', function() {
        if (snakePlaying) return;
        snakePlaying = true;
        startBtn.style.display = 'none';
        snake = [{ x: 10 * box, y: 10 * box }];
        direction = 'RIGHT';
        nextDirection = 'RIGHT';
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
            showVictory('Game Over!', 'Score: ' + snakeScore, function() {
                startBtn.style.display = 'inline-block';
                startBtn.innerText = 'Play Again';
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
});
