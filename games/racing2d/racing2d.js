// =========================================
// 2D Racing Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('raceCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('raceStart');
    const scoreEl = document.getElementById('raceScore');
    const bestEl = document.getElementById('raceBest');
    
    let best = parseInt(localStorage.getItem('raceBest')) || 0;
    if (bestEl) bestEl.innerText = best;
    
    let car, enemies, score, playing = false, speed, keys = {}, lineOffset = 0;

    function reset() {
        car = { x: canvas.width / 2 - 15, y: canvas.height - 80, w: 30, h: 50, speed: 6 };
        enemies = [];
        score = 0;
        speed = 4;
        lineOffset = 0;
        if (scoreEl) scoreEl.innerText = 0;
    }

    document.addEventListener('keydown', function(e) {
        keys[e.key] = true;
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
    });
    document.addEventListener('keyup', function(e) {
        keys[e.key] = false;
    });

    canvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        car.x = (e.touches[0].clientX - rect.left) * scale - car.w / 2;
        car.x = Math.max(10, Math.min(canvas.width - car.w - 10, car.x));
    }, { passive: false });

    function loop() {
        if (!playing) return;
        
        if (keys['ArrowLeft'] || keys['a']) car.x -= car.speed;
        if (keys['ArrowRight'] || keys['d']) car.x += car.speed;
        if (keys['ArrowUp'] || keys['w']) {
            speed = Math.min(10, speed + 0.1);
        } else {
            speed = Math.max(3, speed - 0.05);
        }
        car.x = Math.max(10, Math.min(canvas.width - car.w - 10, car.x));
        
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(30, 0, canvas.width - 60, canvas.height);
        
        ctx.fillStyle = '#94a3b8';
        lineOffset = (lineOffset + speed) % 60;
        for (let y = lineOffset; y < canvas.height; y += 60) {
            ctx.fillRect(canvas.width / 2 - 2, y, 4, 30);
        }
        
        if (Math.random() < 0.02) {
            const lane = Math.floor(Math.random() * 3);
            const laneX = 40 + lane * ((canvas.width - 80) / 3);
            enemies.push({
                x: laneX, y: -60, w: 30, h: 50,
                color: `hsl(${Math.random() * 360}, 70%, 50%)`
            });
        }
        
        enemies.forEach((en, i) => {
            en.y += speed;
            ctx.fillStyle = en.color;
            ctx.fillRect(en.x, en.y, en.w, en.h);
            
            if (en.x < car.x + car.w && en.x + en.w > car.x && en.y < car.y + car.h && en.y + en.h > car.y) {
                playing = false;
                if (score > best) {
                    best = score;
                    localStorage.setItem('raceBest', best);
                    if (bestEl) bestEl.innerText = best;
                }
                playSound('win');
                showVictory('Crashed! 💥', 'Score: ' + score + ' | Best: ' + best, function() {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                });
                return;
            }
            if (en.y > canvas.height) {
                enemies.splice(i, 1);
                score++;
                if (scoreEl) scoreEl.innerText = score;
            }
        });
        
        ctx.fillStyle = '#00d4ff';
        ctx.beginPath();
        if (ctx.roundRect) {
            ctx.roundRect(car.x, car.y + 10, car.w, car.h - 20, 5);
        } else {
            ctx.rect(car.x, car.y + 10, car.w, car.h - 20);
        }
        ctx.fill();
        
        ctx.fillStyle = '#000';
        ctx.fillRect(car.x - 2, car.y + 15, 5, 15);
        ctx.fillRect(car.x + car.w - 3, car.y + 15, 5, 15);
        ctx.fillRect(car.x - 2, car.y + car.h - 25, 5, 15);
        ctx.fillRect(car.x + car.w - 3, car.y + car.h - 25, 5, 15);
        ctx.fillStyle = '#fff';
        ctx.fillRect(car.x + 5, car.y + 15, car.w - 10, 10);
        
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
