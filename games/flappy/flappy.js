// =========================================
// Flappy Bird Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('flapCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('flapStart');
    const scoreEl = document.getElementById('flapScore');
    const bestEl = document.getElementById('flapBest');
    
    let best = parseInt(localStorage.getItem('flappyBest')) || 0;
    if (bestEl) bestEl.innerText = best;
    
    let bird, pipes, score, playing = false, frame;
    const gravity = 0.4, jump = -7;

    function reset() {
        bird = { x: 80, y: canvas.height / 2, r: 12, vy: 0 };
        pipes = [];
        score = 0;
        if (scoreEl) scoreEl.innerText = 0;
        frame = 0;
    }

    function flap() {
        if (!playing) return;
        bird.vy = jump;
    }

    document.addEventListener('keydown', function(e) {
        if (e.key === ' ' || e.key === 'ArrowUp') {
            e.preventDefault();
            flap();
        }
    });
    canvas.addEventListener('mousedown', flap);
    canvas.addEventListener('touchstart', function(e) {
        e.preventDefault();
        flap();
    }, { passive: false });

    function loop() {
        if (!playing) return;
        frame++;
        bird.vy += gravity;
        bird.y += bird.vy;
        
        if (frame % 90 === 0) {
            const gap = 130;
            const topH = 50 + Math.random() * (canvas.height - gap - 150);
            pipes.push({ x: canvas.width, topH, gap, scored: false, w: 50 });
        }
        
        pipes.forEach(p => p.x -= 2.5);
        
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);
        
        pipes.forEach(p => {
            ctx.fillStyle = '#10b981';
            ctx.fillRect(p.x, 0, p.w, p.topH);
            ctx.fillRect(p.x, p.topH + p.gap, p.w, canvas.height - p.topH - p.gap);
            if (!p.scored && p.x + p.w < bird.x) {
                p.scored = true;
                score++;
                if (scoreEl) scoreEl.innerText = score;
            }
        });

        // Draw Bird
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(bird.x, bird.y, bird.r, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(bird.x, bird.y);
        ctx.lineTo(bird.x - 15, bird.y - 5);
        ctx.lineTo(bird.x - 10, bird.y + 5);
        ctx.fill();
        
        ctx.beginPath();
        ctx.arc(bird.x + 4, bird.y - 3, 2.5, 0, Math.PI * 2);
        ctx.fillStyle = '#000';
        ctx.fill();
        
        ctx.fillStyle = '#ef4444';
        ctx.beginPath();
        ctx.moveTo(bird.x + bird.r, bird.y);
        ctx.lineTo(bird.x + bird.r + 5, bird.y - 2);
        ctx.lineTo(bird.x + bird.r + 5, bird.y + 2);
        ctx.fill();

        for (const p of pipes) {
            if (bird.x + bird.r > p.x && bird.x - bird.r < p.x + p.w) {
                if (bird.y - bird.r < p.topH || bird.y + bird.r > p.topH + p.gap) return gameOver();
            }
        }
        if (bird.y + bird.r > canvas.height - 20 || bird.y - bird.r < 0) return gameOver();
        
        pipes = pipes.filter(p => p.x > -p.w);
        requestAnimationFrame(loop);
    }

    function gameOver() {
        playing = false;
        if (score > best) {
            best = score;
            localStorage.setItem('flappyBest', best);
            if (bestEl) bestEl.innerText = best;
        }
        playSound('win');
        showVictory('Game Over!', 'Score: ' + score + ' | Best: ' + best, function() {
            startBtn.style.display = 'inline-block';
            startBtn.innerText = 'Play Again';
        });
    }

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        loop();
    });
});
