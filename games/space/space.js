// =========================================
// Space Shooter Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('spaceCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('spaceStart');
    const scoreEl = document.getElementById('spaceScore');
    const livesEl = document.getElementById('spaceLives');
    
    let ship, bullets, enemies, keys = {}, playing = false;
    let score = 0, lives = 3, enemyTimer = 0, lastShot = 0;

    // Fire button for mobile
    if (!document.getElementById('shootBtn')) {
        const shootBtn = document.createElement('button');
        shootBtn.id = 'shootBtn';
        shootBtn.innerText = 'Fire 🚀';
        canvas.parentNode.appendChild(shootBtn);
        
        const fireHandler = function(e) {
            e.preventDefault();
            fireBullet();
        };
        shootBtn.addEventListener('touchstart', fireHandler, { passive: false });
        shootBtn.addEventListener('mousedown', fireBullet);
    }

    function fireBullet() {
        if (playing && Date.now() - lastShot > 200) {
            bullets.push({ x: ship.x, y: ship.y - 20, speed: 8 });
            lastShot = Date.now();
        }
    }

    function reset() {
        ship = { x: canvas.width / 2, y: canvas.height - 40, w: 30, h: 30, speed: 6 };
        bullets = [];
        enemies = [];
        score = 0;
        lives = 3;
        enemyTimer = 0;
        if (scoreEl) scoreEl.innerText = 0;
        if (livesEl) livesEl.innerText = 3;
    }

    document.addEventListener('keydown', function(e) {
        keys[e.key] = true;
        if (e.key === ' ' || e.key === 'ArrowUp') fireBullet();
    });
    document.addEventListener('keyup', function(e) {
        keys[e.key] = false;
    });

    canvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        if (!playing) return;
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        ship.x = (e.touches[0].clientX - rect.left) * scale;
        ship.x = Math.max(20, Math.min(canvas.width - 20, ship.x));
    }, { passive: false });

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        const btn = document.getElementById('shootBtn');
        if (btn) btn.style.display = 'block';
        loop();
    });

    function loop() {
        if (!playing) return;
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        
        if (keys['ArrowLeft'] || keys['a']) ship.x -= ship.speed;
        if (keys['ArrowRight'] || keys['d']) ship.x += ship.speed;
        ship.x = Math.max(15, Math.min(canvas.width - 15, ship.x));
        
        enemyTimer++;
        if (enemyTimer > 60) {
            enemies.push({
                x: Math.random() * (canvas.width - 40) + 20,
                y: -20, w: 30, h: 30,
                speed: 2 + Math.random() * 1.5,
                color: '#ef4444'
            });
            enemyTimer = 0;
        }

        ctx.fillStyle = '#00d4ff';
        bullets.forEach((b, i) => {
            b.y -= b.speed;
            ctx.fillRect(b.x - 2, b.y - 8, 4, 10);
            if (b.y < -10) bullets.splice(i, 1);
        });

        enemies.forEach((en, i) => {
            en.y += en.speed;
            ctx.fillStyle = en.color;
            ctx.beginPath();
            ctx.arc(en.x, en.y, en.w / 2, 0, Math.PI * 2);
            ctx.fill();
            
            bullets.forEach((b, bi) => {
                if (b.x > en.x - 15 && b.x < en.x + 15 && b.y > en.y - 15 && b.y < en.y + 15) {
                    enemies.splice(i, 1);
                    bullets.splice(bi, 1);
                    score++;
                    if (scoreEl) scoreEl.innerText = score;
                }
            });
            
            if (en.y > ship.y - 20 && en.y < ship.y + 20 && Math.abs(en.x - ship.x) < 20) {
                enemies.splice(i, 1);
                lives--;
                if (livesEl) livesEl.innerText = lives;
                if (lives <= 0) {
                    playing = false;
                    const btn = document.getElementById('shootBtn');
                    if (btn) btn.style.display = 'none';
                    playSound('win');
                    showVictory('Game Over!', 'Score: ' + score, function() {
                        startBtn.style.display = 'inline-block';
                        startBtn.innerText = 'Play Again';
                    });
                    return;
                }
            }
            if (en.y > canvas.height + 30) enemies.splice(i, 1);
        });

        ctx.fillStyle = '#00d4ff';
        ctx.beginPath();
        ctx.moveTo(ship.x, ship.y - ship.h / 2);
        ctx.lineTo(ship.x - ship.w / 2, ship.y + ship.h / 2);
        ctx.lineTo(ship.x + ship.w / 2, ship.y + ship.h / 2);
        ctx.closePath();
        ctx.fill();
        
        if (playing) requestAnimationFrame(loop);
    }
});
