// =========================================
// Pong Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('pongCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('pongStart');
    const modeBtn = document.getElementById('pongMode');
    const p1El = document.getElementById('pongP1');
    const p2El = document.getElementById('pongP2');
    
    const paddleH = 60, paddleW = 10;
    let p1, p2, ball, s1 = 0, s2 = 0;
    let playing = false, vsAI = true;
    let upKey = false, downKey = false;

    function reset() {
        p1 = { x: 10, y: canvas.height / 2 - paddleH / 2, h: paddleH, w: paddleW, speed: 6 };
        p2 = { x: canvas.width - 20, y: canvas.height / 2 - paddleH / 2, h: paddleH, w: paddleW, speed: 4 };
        ball = { x: canvas.width / 2, y: canvas.height / 2, r: 6, dx: 4, dy: 3 };
        s1 = 0;
        s2 = 0;
        if (p1El) p1El.innerText = 0;
        if (p2El) p2El.innerText = 0;
    }

    if (modeBtn) modeBtn.addEventListener('click', function() {
        vsAI = !vsAI;
        modeBtn.innerText = vsAI ? 'Mode: vs AI' : 'Mode: 2 Player';
    });

    document.addEventListener('keydown', function(e) {
        if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') upKey = true;
        if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') downKey = true;
        if (['w','W','s','S','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
    });

    document.addEventListener('keyup', function(e) {
        if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') upKey = false;
        if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') downKey = false;
    });

    canvas.addEventListener('mousemove', function(e) {
        if (!playing) return;
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.height / rect.height;
        const my = (e.clientY - rect.top) * scale;
        p1.y = Math.max(0, Math.min(canvas.height - p1.h, my - p1.h / 2));
    });

    canvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        if (!playing) return;
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.height / rect.height;
        const my = (e.touches[0].clientY - rect.top) * scale;
        p1.y = Math.max(0, Math.min(canvas.height - p1.h, my - p1.h / 2));
    }, { passive: false });

    function loop() {
        if (!playing) return;
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        // Middle line
        ctx.setLineDash([8, 8]);
        ctx.strokeStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(canvas.width / 2, 0);
        ctx.lineTo(canvas.width / 2, canvas.height);
        ctx.stroke();
        ctx.setLineDash([]);

        if (upKey) p1.y -= p1.speed;
        if (downKey) p1.y += p1.speed;
        p1.y = Math.max(0, Math.min(canvas.height - p1.h, p1.y));

        if (vsAI) {
            if (p2.y + p2.h / 2 < ball.y - 5) p2.y += p2.speed;
            else if (p2.y + p2.h / 2 > ball.y + 5) p2.y -= p2.speed;
        } else {
            if (upKey) p2.y -= p2.speed;
            if (downKey) p2.y += p2.speed;
        }
        p2.y = Math.max(0, Math.min(canvas.height - p2.h, p2.y));

        ball.x += ball.dx;
        ball.y += ball.dy;
        
        if (ball.y < ball.r || ball.y > canvas.height - ball.r) ball.dy = -ball.dy;
        
        if (ball.x - ball.r < p1.x + p1.w && ball.y > p1.y && ball.y < p1.y + p1.h && ball.dx < 0) {
            ball.dx = -ball.dx;
            ball.dx *= 1.05;
        }
        if (ball.x + ball.r > p2.x && ball.y > p2.y && ball.y < p2.y + p2.h && ball.dx > 0) {
            ball.dx = -ball.dx;
            ball.dx *= 1.05;
        }
        
        if (ball.x < 0) {
            s2++;
            if (p2El) p2El.innerText = s2;
            ball.x = canvas.width / 2;
            ball.y = canvas.height / 2;
            ball.dx = 4;
            ball.dy = 3;
        } else if (ball.x > canvas.width) {
            s1++;
            if (p1El) p1El.innerText = s1;
            ball.x = canvas.width / 2;
            ball.y = canvas.height / 2;
            ball.dx = -4;
            ball.dy = -3;
        }

        if (s1 >= 7 || s2 >= 7) {
            playing = false;
            playSound('win');
            showVictory('Game Over!', s1 > s2 ? 'You Win! 🎉' : 'CPU Wins!', function() {
                startBtn.style.display = 'inline-block';
                startBtn.innerText = 'Play Again';
            });
            return;
        }

        ctx.fillStyle = '#00d4ff';
        ctx.fillRect(p1.x, p1.y, p1.w, p1.h);
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(p2.x, p2.y, p2.w, p2.h);
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI * 2);
        ctx.fillStyle = '#fff';
        ctx.fill();
        
        requestAnimationFrame(loop);
    }

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        loop();
    });
});
