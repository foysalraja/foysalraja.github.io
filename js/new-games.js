// =========================================
// NEW GAMES - Foysal Raja
// Safety-guarded version
// =========================================

// Fallback helpers if games.js not loaded
if (typeof window.playSound !== 'function') {
    window.playSound = function(){};
}
if (typeof window.showVictory !== 'function') {
    window.showVictory = function(title, text, cb){
        alert(title + '\n' + text);
        if (cb) cb();
    };
}
// ============ MEMORY MATCH ============
(function(){
    const grid = document.getElementById('memGrid');
    if (!grid) return;
    const emojis = ['🍎','🍌','🍇','🍓','🍒','🥝','🍑','🍍'];
    let cards = [], flipped = [], matched = 0, moves = 0, lock = false;
    const movesEl = document.getElementById('memMoves');
    const matchedEl = document.getElementById('memMatched');

    function init(){
        cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
        flipped = []; matched = 0; moves = 0; lock = false;
        if (movesEl) movesEl.innerText = 0;
        if (matchedEl) matchedEl.innerText = 0;
        grid.innerHTML = '';
        cards.forEach((emoji, i) => {
            const div = document.createElement('div');
            div.className = 'mem-card';
            div.innerText = '';
            div.dataset.emoji = emoji;
            div.dataset.index = i;
            div.addEventListener('click', () => flip(div));
            grid.appendChild(div);
        });
    }

    function flip(el){
        if (lock || el.classList.contains('flipped') || el.classList.contains('matched')) return;
        el.classList.add('flipped');
        el.innerText = el.dataset.emoji;
        flipped.push(el);
        if (flipped.length === 2) {
            moves++; if (movesEl) movesEl.innerText = moves;
            const [a,b] = flipped;
            if (a.dataset.emoji === b.dataset.emoji) {
                a.classList.add('matched'); b.classList.add('matched');
                matched++; if (matchedEl) matchedEl.innerText = matched;
                flipped = [];
                if (matched === emojis.length) {
                    playSound('win');
                    setTimeout(() => showVictory('You Win! 🎉', `Completed in ${moves} moves!`, init), 400);
                }
            } else {
                lock = true;
                setTimeout(() => {
                    a.classList.remove('flipped'); a.innerText = '';
                    b.classList.remove('flipped'); b.innerText = '';
                    flipped = []; lock = false;
                }, 800);
            }
        }
    }

    const resetBtn = document.getElementById('memReset');
    if (resetBtn) resetBtn.addEventListener('click', init);
    init();
})();

// ============ SPACE SHOOTER ============
(function(){
    const canvas = document.getElementById('spaceCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('spaceStart');
    const scoreEl = document.getElementById('spaceScore');
    const livesEl = document.getElementById('spaceLives');
    let ship, bullets, enemies, particles, keys = {}, playing = false, score = 0, lives = 3;
    let enemyTimer = 0, lastShot = 0;

    function reset(){
        ship = {x: canvas.width/2, y: canvas.height - 40, w: 30, h: 30, speed: 5};
        bullets = []; enemies = []; particles = [];
        score = 0; lives = 3; enemyTimer = 0;
        if (scoreEl) scoreEl.innerText = 0;
        if (livesEl) livesEl.innerText = 3;
    }

    document.addEventListener('keydown', e => {
        keys[e.key] = true;
        if (e.key === ' ') e.preventDefault();
    });
    document.addEventListener('keyup', e => keys[e.key] = false);

    canvas.addEventListener('touchmove', e => {
        e.preventDefault();
        if (!playing) return;
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        ship.x = (e.touches[0].clientX - rect.left) * scale;
        ship.x = Math.max(15, Math.min(canvas.width - 15, ship.x));
    }, {passive:false});

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        reset(); playing = true; startBtn.style.display = 'none';
        loop();
    });

    function spawnEnemy(){
        const w = 25 + Math.random()*15;
        enemies.push({
            x: Math.random()*(canvas.width-w) + w/2,
            y: -20, w: w, h: w, speed: 1.5 + Math.random()*1.5,
            hp: 1, color: `hsl(${Math.random()*60}, 90%, 60%)`
        });
    }

    function drawShip(){
        ctx.fillStyle = '#00d4ff';
        ctx.beginPath();
        ctx.moveTo(ship.x, ship.y - ship.h/2);
        ctx.lineTo(ship.x - ship.w/2, ship.y + ship.h/2);
        ctx.lineTo(ship.x + ship.w/2, ship.y + ship.h/2);
        ctx.closePath();
        ctx.fill();
        // Thruster
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(ship.x - 5, ship.y + ship.h/2);
        ctx.lineTo(ship.x + 5, ship.y + ship.h/2);
        ctx.lineTo(ship.x, ship.y + ship.h/2 + 10 + Math.random()*8);
        ctx.closePath();
        ctx.fill();
    }

    function loop(){
        if (!playing) return;
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Stars
        ctx.fillStyle = '#334155';
        for (let i = 0; i < 30; i++) {
            ctx.fillRect((i*47) % canvas.width, (i*31 + Date.now()/30) % canvas.height, 2, 2);
        }

        // Move ship
        if (keys['ArrowLeft'] || keys['a']) ship.x -= ship.speed;
        if (keys['ArrowRight'] || keys['d']) ship.x += ship.speed;
        ship.x = Math.max(15, Math.min(canvas.width-15, ship.x));

        // Shoot
        if ((keys[' '] || keys['ArrowUp']) && Date.now() - lastShot > 180) {
            bullets.push({x: ship.x, y: ship.y - ship.h/2, speed: 7});
            lastShot = Date.now();
        }

        // Enemy spawn
        enemyTimer++;
        if (enemyTimer > 45) { spawnEnemy(); enemyTimer = 0; }

        // Bullets
        ctx.fillStyle = '#00d4ff';
        bullets.forEach((b,i) => {
            b.y -= b.speed;
            ctx.fillRect(b.x-2, b.y-8, 4, 10);
            if (b.y < -10) bullets.splice(i,1);
        });

        // Enemies
        enemies.forEach((en,i) => {
            en.y += en.speed;
            ctx.fillStyle = en.color;
            ctx.fillRect(en.x - en.w/2, en.y - en.h/2, en.w, en.h);
            // Hit detection with bullets
            bullets.forEach((b,bi) => {
                if (b.x > en.x - en.w/2 && b.x < en.x + en.w/2 && b.y > en.y - en.h/2 && b.y < en.y + en.h/2) {
                    enemies.splice(i,1); bullets.splice(bi,1);
                    score++; if (scoreEl) scoreEl.innerText = score;
                }
            });
            // Hit player
            if (en.y > ship.y - 20 && en.y < ship.y + 20 && Math.abs(en.x - ship.x) < 20) {
                enemies.splice(i,1);
                lives--; if (livesEl) livesEl.innerText = lives;
                if (lives <= 0) {
                    playing = false;
                    playSound('win');
                    showVictory('Game Over!', 'Score: ' + score, () => {
                        startBtn.style.display = 'inline-block';
                        startBtn.innerText = 'Play Again';
                    });
                    return;
                }
            }
            if (en.y > canvas.height + 30) enemies.splice(i,1);
        });

        drawShip();

        if (playing) requestAnimationFrame(loop);
    }
})();

// ============ TETRIS ============
(function(){
    const canvas = document.getElementById('tetCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('tetStart');
    const scoreEl = document.getElementById('tetScore');
    const linesEl = document.getElementById('tetLines');
    const COLS = 10, ROWS = 20, SIZE = 25;
    let board, piece, score = 0, lines = 0, playing = false, dropInterval, dropCounter, dropSpeed = 600, lastTime = 0;
    const colors = [null,'#00d4ff','#f59e0b','#8b5cf6','#10b981','#ef4444','#ec4899','#eab308'];
    const pieces = [
        [[1,1,1,1]],
        [[1,1],[1,1]],
        [[0,1,0],[1,1,1]],
        [[1,0,0],[1,1,1]],
        [[0,0,1],[1,1,1]],
        [[1,1,0],[0,1,1]],
        [[0,1,1],[1,1,0]]
    ];

    function newBoard(){ return Array.from({length: ROWS}, () => Array(COLS).fill(0)); }

    function newPiece(){
        const idx = Math.floor(Math.random()*pieces.length);
        const shape = pieces[idx].map(r => [...r]);
        return { shape, x: Math.floor(COLS/2) - Math.ceil(shape[0].length/2), y: 0, color: idx+1 };
    }

    function collide(p, board){
        for (let y = 0; y < p.shape.length; y++)
        for (let x = 0; x < p.shape[y].length; x++) {
            if (p.shape[y][x]) {
                const nx = p.x + x, ny = p.y + y;
                if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
                if (ny >= 0 && board[ny][nx]) return true;
            }
        }
        return false;
    }

    function merge(p, board){
        p.shape.forEach((row, y) => row.forEach((v, x) => {
            if (v && p.y + y >= 0) board[p.y + y][p.x + x] = p.color;
        }));
    }

    function rotate(p){
        const N = p.shape.length;
        const M = p.shape[0].length;
        const r = Array.from({length: M}, () => Array(N).fill(0));
        for (let y = 0; y < N; y++) for (let x = 0; x < M; x++) r[x][N-1-y] = p.shape[y][x];
        return {...p, shape: r};
    }

    function clearLines(){
        let cleared = 0;
        for (let y = ROWS-1; y >= 0; y--) {
            if (board[y].every(v => v)) {
                board.splice(y, 1);
                board.unshift(Array(COLS).fill(0));
                cleared++; y++;
            }
        }
        if (cleared) {
            score += [0,100,300,500,800][cleared];
            lines += cleared;
            if (scoreEl) scoreEl.innerText = score;
            if (linesEl) linesEl.innerText = lines;
            playSound('click');
        }
    }

    function drawBoard(){
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Grid
        ctx.strokeStyle = '#1e293b';
        for (let y = 0; y < ROWS; y++) for (let x = 0; x < COLS; x++) {
            if (board[y][x]) {
                ctx.fillStyle = colors[board[y][x]];
                ctx.fillRect(x*SIZE, y*SIZE, SIZE-1, SIZE-1);
            } else {
                ctx.strokeRect(x*SIZE, y*SIZE, SIZE, SIZE);
            }
        }
        // Piece
        if (piece) {
            ctx.fillStyle = colors[piece.color];
            piece.shape.forEach((row,y) => row.forEach((v,x) => {
                if (v) ctx.fillRect((piece.x+x)*SIZE, (piece.y+y)*SIZE, SIZE-1, SIZE-1);
            }));
        }
    }

    function update(time = 0){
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
                    showVictory('Game Over!', 'Score: ' + score, () => {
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

    document.addEventListener('keydown', e => {
        if (!playing || !piece) return;
        if (e.key === 'ArrowLeft') { piece.x--; if (collide(piece,board)) piece.x++; }
        else if (e.key === 'ArrowRight') { piece.x++; if (collide(piece,board)) piece.x--; }
        else if (e.key === 'ArrowDown') { piece.y++; if (collide(piece,board)) piece.y--; }
        else if (e.key === 'ArrowUp') {
            const r = rotate(piece);
            if (!collide(r, board)) piece = r;
        }
        if (['ArrowLeft','ArrowRight','ArrowDown','ArrowUp'].includes(e.key)) e.preventDefault();
    });

    // Touch controls
    let tx = 0, ty = 0;
    canvas.addEventListener('touchstart', e => {
        tx = e.touches[0].clientX; ty = e.touches[0].clientY;
    }, {passive:true});
    canvas.addEventListener('touchend', e => {
        if (!playing) return;
        const dx = e.changedTouches[0].clientX - tx;
        const dy = e.changedTouches[0].clientY - ty;
        if (Math.abs(dx) > Math.abs(dy)) {
            if (dx > 30) { piece.x++; if (collide(piece,board)) piece.x--; }
            else if (dx < -30) { piece.x--; if (collide(piece,board)) piece.x++; }
        } else {
            if (dy > 30) { piece.y++; if (collide(piece,board)) piece.y--; }
            else if (dy < -30) {
                const r = rotate(piece);
                if (!collide(r,board)) piece = r;
            }
        }
    }, {passive:true});

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        board = newBoard(); piece = newPiece();
        score = 0; lines = 0; dropCounter = 0; lastTime = 0;
        if (scoreEl) scoreEl.innerText = 0;
        if (linesEl) linesEl.innerText = 0;
        playing = true;
        startBtn.style.display = 'none';
        update();
    });
})();

// ============ PONG ============
(function(){
    const canvas = document.getElementById('pongCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('pongStart');
    const modeBtn = document.getElementById('pongMode');
    const p1El = document.getElementById('pongP1');
    const p2El = document.getElementById('pongP2');
    let paddleH = 60, paddleW = 10;
    let p1, p2, ball, s1 = 0, s2 = 0, playing = false, vsAI = true;
    let upKey = false, downKey = false;

    function reset(){
        p1 = {x: 10, y: canvas.height/2 - paddleH/2, h: paddleH, w: paddleW, speed: 6};
        p2 = {x: canvas.width - 20, y: canvas.height/2 - paddleH/2, h: paddleH, w: paddleW, speed: 4};
        ball = {x: canvas.width/2, y: canvas.height/2, r: 6, dx: 4, dy: 3};
        s1 = 0; s2 = 0;
        if (p1El) p1El.innerText = 0;
        if (p2El) p2El.innerText = 0;
    }

    if (modeBtn) modeBtn.addEventListener('click', () => {
        vsAI = !vsAI;
        modeBtn.innerText = vsAI ? 'Mode: vs AI' : 'Mode: 2 Player';
    });

    document.addEventListener('keydown', e => {
        if (e.key === 'w' || e.key === 'W') upKey = true;
        if (e.key === 's' || e.key === 'S') downKey = true;
        if (['w','W','s','S','ArrowUp','ArrowDown'].includes(e.key)) {
            if (e.key === 'ArrowUp') upKey = true;
            if (e.key === 'ArrowDown') downKey = true;
            e.preventDefault();
        }
    });
    document.addEventListener('keyup', e => {
        if (e.key === 'w' || e.key === 'W' || e.key === 'ArrowUp') upKey = false;
        if (e.key === 's' || e.key === 'S' || e.key === 'ArrowDown') downKey = false;
    });

    function mouseMove(e){
        if (!playing) return;
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.height / rect.height;
        const my = (e.clientY - rect.top) * scale;
        if (!vsAI) {
            // Both players mouse? only first for p1
            p1.y = Math.max(0, Math.min(canvas.height - p1.h, my - p1.h/2));
        } else {
            p1.y = Math.max(0, Math.min(canvas.height - p1.h, my - p1.h/2));
        }
    }
    canvas.addEventListener('mousemove', mouseMove);
    canvas.addEventListener('touchmove', e => {
        e.preventDefault();
        mouseMove(e.touches[0]);
    }, {passive:false});

    function loop(){
        if (!playing) return;
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Net
        ctx.setLineDash([8,8]);
        ctx.strokeStyle = '#334155';
        ctx.beginPath(); ctx.moveTo(canvas.width/2, 0); ctx.lineTo(canvas.width/2, canvas.height); ctx.stroke();
        ctx.setLineDash([]);

        // P1 input
        if (upKey) p1.y -= p1.speed;
        if (downKey) p1.y += p1.speed;
        p1.y = Math.max(0, Math.min(canvas.height - p1.h, p1.y));

        // AI
        if (vsAI) {
            const target = ball.y - p2.h/2;
            if (p2.y + p2.h/2 < ball.y - 5) p2.y += p2.speed;
            else if (p2.y + p2.h/2 > ball.y + 5) p2.y -= p2.speed;
        } else {
            if (upKey) p2.y -= p2.speed;
            if (downKey) p2.y += p2.speed;
        }
        p2.y = Math.max(0, Math.min(canvas.height - p2.h, p2.y));

        // Ball
        ball.x += ball.dx; ball.y += ball.dy;
        if (ball.y < ball.r || ball.y > canvas.height - ball.r) ball.dy = -ball.dy;
        // Paddle collision
        if (ball.x - ball.r < p1.x + p1.w && ball.y > p1.y && ball.y < p1.y + p1.h && ball.dx < 0) {
            ball.dx = -ball.dx; ball.dx *= 1.05;
        }
        if (ball.x + ball.r > p2.x && ball.y > p2.y && ball.y < p2.y + p2.h && ball.dx > 0) {
            ball.dx = -ball.dx; ball.dx *= 1.05;
        }
        // Score
        if (ball.x < 0) {
            s2++; if (p2El) p2El.innerText = s2;
            ball.x = canvas.width/2; ball.y = canvas.height/2;
            ball.dx = 4; ball.dy = 3;
        } else if (ball.x > canvas.width) {
            s1++; if (p1El) p1El.innerText = s1;
            ball.x = canvas.width/2; ball.y = canvas.height/2;
            ball.dx = -4; ball.dy = -3;
        }

        if (s1 >= 7 || s2 >= 7) {
            playing = false;
            playSound('win');
            showVictory('Game Over!', s1 > s2 ? 'You Win! 🎉' : 'CPU Wins!', () => {
                startBtn.style.display = 'inline-block';
                startBtn.innerText = 'Play Again';
            });
            return;
        }

        // Draw
        ctx.fillStyle = '#00d4ff'; ctx.fillRect(p1.x, p1.y, p1.w, p1.h);
        ctx.fillStyle = '#ef4444'; ctx.fillRect(p2.x, p2.y, p2.w, p2.h);
        ctx.beginPath(); ctx.arc(ball.x, ball.y, ball.r, 0, Math.PI*2);
        ctx.fillStyle = '#fff'; ctx.fill();

        requestAnimationFrame(loop);
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        reset(); playing = true;
        startBtn.style.display = 'none';
        loop();
    });
})();

// ============ COLOR MATCH ============
(function(){
    const grid = document.getElementById('colorGrid');
    if (!grid) return;
    const startBtn = document.getElementById('colorStart');
    const targetNameEl = document.getElementById('targetName');
    const scoreEl = document.getElementById('colorScore');
    const timeEl = document.getElementById('colorTime');
    const colorList = [
        {name:'RED', code:'#ef4444'},
        {name:'BLUE', code:'#00d4ff'},
        {name:'GREEN', code:'#10b981'},
        {name:'YELLOW', code:'#eab308'},
        {name:'PURPLE', code:'#8b5cf6'},
        {name:'ORANGE', code:'#f97316'},
        {name:'PINK', code:'#ec4899'},
        {name:'WHITE', code:'#ffffff'},
        {name:'CYAN', code:'#06b6d4'}
    ];
    let score = 0, timeLeft = 30, timer = null, playing = false;
    let targetColor = null;

    function shuffle(a){ return a.sort(() => Math.random() - 0.5); }

    function render(){
        grid.innerHTML = '';
        const shuffled = shuffle([...colorList]).slice(0, 6);
        targetColor = shuffled[Math.floor(Math.random()*shuffled.length)];
        if (targetNameEl) targetNameEl.innerText = targetColor.name;
        shuffled.forEach(c => {
            const div = document.createElement('div');
            div.style.cssText = `width:80px;height:80px;background:${c.code};border-radius:10px;border:2px solid #334155;cursor:pointer;transition:0.2s;`;
            div.addEventListener('click', () => {
                if (!playing) return;
                if (c.name === targetColor.name) {
                    score += 10;
                    if (scoreEl) scoreEl.innerText = score;
                    playSound('click');
                      render();
                } else {
                    score = Math.max(0, score - 5);
                    if (scoreEl) scoreEl.innerText = score;
                    div.style.borderColor = '#ef4444';
                    setTimeout(() => div.style.borderColor = '#334155', 300);
                }
            });
            grid.appendChild(div);
        });
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        playing = true; score = 0; timeLeft = 30;
        if (scoreEl) scoreEl.innerText = 0;
        if (timeEl) timeEl.innerText = 30;
        startBtn.style.display = 'none';
        render();
        clearInterval(timer);
        timer = setInterval(() => {
            timeLeft--;
            if (timeEl) timeEl.innerText = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                playing = false;
                playSound('win');
                showVictory('Time Up! ⏰', 'Final Score: ' + score, () => {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                });
            }
        }, 1000);
    });
})();

// ============ FLAPPY BIRD ============
(function(){
    const canvas = document.getElementById('flapCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('flapStart');
    const scoreEl = document.getElementById('flapScore');
    const bestEl = document.getElementById('flapBest');
    let best = parseInt(localStorage.getItem('flappyBest')) || 0;
    if (bestEl) bestEl.innerText = best;
    let bird, pipes, score, playing = false, frame, gravity = 0.4, jump = -7;

    function reset(){
        bird = {x: 80, y: canvas.height/2, r: 12, vy: 0};
        pipes = [];
        score = 0;
        if (scoreEl) scoreEl.innerText = 0;
        frame = 0;
    }

    function flap(){
        if (!playing) return;
        bird.vy = jump;
    }

    document.addEventListener('keydown', e => {
        if (e.key === ' ' || e.key === 'ArrowUp') { e.preventDefault(); flap(); }
    });
    canvas.addEventListener('mousedown', flap);
    canvas.addEventListener('touchstart', e => { e.preventDefault(); flap(); }, {passive:false});

    function loop(){
        if (!playing) return;
        frame++;
        // Physics
        bird.vy += gravity;
        bird.y += bird.vy;

        // Pipes
        if (frame % 90 === 0) {
            const gap = 130;
            const topH = 50 + Math.random()*(canvas.height - gap - 150);
            pipes.push({x: canvas.width, topH, gap, scored: false, w: 50});
        }
        pipes.forEach(p => p.x -= 2.5);

        // Draw
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Ground
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, canvas.height - 20, canvas.width, 20);

        // Pipes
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

        // Bird
        ctx.beginPath();
        ctx.arc(bird.x, bird.y, bird.r, 0, Math.PI*2);
        ctx.fillStyle = '#eab308';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(bird.x + 4, bird.y - 3, 2.5, 0, Math.PI*2);
        ctx.fillStyle = '#000';
        ctx.fill();

        // Collision
        for (const p of pipes) {
            if (bird.x + bird.r > p.x && bird.x - bird.r < p.x + p.w) {
                if (bird.y - bird.r < p.topH || bird.y + bird.r > p.topH + p.gap) {
                    return gameOver();
                }
            }
        }
        if (bird.y + bird.r > canvas.height - 20 || bird.y - bird.r < 0) return gameOver();

        // Remove off-screen
        pipes = pipes.filter(p => p.x > -p.w);

        requestAnimationFrame(loop);
    }

    function gameOver(){
        playing = false;
        if (score > best) {
            best = score;
            localStorage.setItem('flappyBest', best);
            if (bestEl) bestEl.innerText = best;
        }
        playSound('win');
        showVictory('Game Over!', 'Score: ' + score + ' | Best: ' + best, () => {
            startBtn.style.display = 'inline-block';
            startBtn.innerText = 'Play Again';
        });
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        loop();
    });
})();

// ============ 2D RACING ============
(function(){
    const canvas = document.getElementById('raceCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('raceStart');
    const scoreEl = document.getElementById('raceScore');
    const bestEl = document.getElementById('raceBest');
    let best = parseInt(localStorage.getItem('raceBest')) || 0;
    if (bestEl) bestEl.innerText = best;
    let car, enemies, score, playing = false, speed, keys = {}, lineOffset = 0;

    function reset(){
        car = {x: canvas.width/2 - 15, y: canvas.height - 80, w: 30, h: 50, speed: 6};
        enemies = []; score = 0; speed = 4; lineOffset = 0;
        if (scoreEl) scoreEl.innerText = 0;
    }

    document.addEventListener('keydown', e => {
        keys[e.key] = true;
        if (['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key)) e.preventDefault();
    });
    document.addEventListener('keyup', e => keys[e.key] = false);

    canvas.addEventListener('touchmove', e => {
        e.preventDefault();
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        car.x = (e.touches[0].clientX - rect.left) * scale - car.w/2;
        car.x = Math.max(10, Math.min(canvas.width - car.w - 10, car.x));
    }, {passive:false});

    function loop(){
        if (!playing) return;
        // Controls
        if (keys['ArrowLeft'] || keys['a']) car.x -= car.speed;
        if (keys['ArrowRight'] || keys['d']) car.x += car.speed;
        if (keys['ArrowUp'] || keys['w']) { speed = Math.min(10, speed + 0.1); }
        else speed = Math.max(3, speed - 0.05);
        car.x = Math.max(10, Math.min(canvas.width - car.w - 10, car.x));

        // Draw
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Road
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(30, 0, canvas.width - 60, canvas.height);
        // Lines
        ctx.fillStyle = '#94a3b8';
        lineOffset = (lineOffset + speed) % 60;
        for (let y = lineOffset; y < canvas.height; y += 60) {
            ctx.fillRect(canvas.width/2 - 2, y, 4, 30);
        }

        // Spawn enemy
        if (Math.random() < 0.02) {
            const lane = Math.floor(Math.random()*3);
            const laneX = 40 + lane * ((canvas.width - 80) / 3);
            enemies.push({x: laneX, y: -60, w: 30, h: 50, color: `hsl(${Math.random()*360},70%,50%)`});
        }

        // Enemies
        enemies.forEach((en, i) => {
            en.y += speed;
            ctx.fillStyle = en.color;
            ctx.fillRect(en.x, en.y, en.w, en.h);
            // Collision
            if (en.x < car.x + car.w && en.x + en.w > car.x && en.y < car.y + car.h && en.y + en.h > car.y) {
                playing = false;
                if (score > best) {
                    best = score;
                    localStorage.setItem('raceBest', best);
                    if (bestEl) bestEl.innerText = best;
                }
                playSound('win');
                showVictory('Crashed! 💥', 'Score: ' + score + ' | Best: ' + best, () => {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                });
                return;
            }
            if (en.y > canvas.height) {
                enemies.splice(i,1);
                score++;
                if (scoreEl) scoreEl.innerText = score;
            }
        });

        // Draw car
        ctx.fillStyle = '#00d4ff';
        ctx.fillRect(car.x, car.y, car.w, car.h);
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(car.x + 5, car.y + 8, 6, 12);
        ctx.fillRect(car.x + car.w - 11, car.y + 8, 6, 12);

        requestAnimationFrame(loop);
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        loop();
    });
})();

// ============ ARCHERY ============
(function(){
    const canvas = document.getElementById('archCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('archStart');
    const scoreEl = document.getElementById('archScore');
    const arrowsEl = document.getElementById('archArrows');
    let score, arrows, playing = false, target, bowX, bowY, aiming = false, aimStart = null, aimEnd = null, arrowsInFlight = [];

    function newTarget(){
        const r = 50 + Math.random()*20;
        target = {
            x: 200 + (Math.random() - 0.5) * 200,
            y: 50 + Math.random()*100,
            r,
            rings: 5
        };
    }

    function reset(){
        score = 0; arrows = 10;
        if (scoreEl) scoreEl.innerText = 0;
        if (arrowsEl) arrowsEl.innerText = 10;
        arrowsInFlight = [];
        newTarget();
        drawScene();
    }

    function drawScene(){
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        // Ground
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
        // Target
        if (target) {
            const colors = ['#ffffff','#ef4444','#ffffff','#00d4ff','#ffffff'];
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.arc(target.x, target.y, target.r * (1 - i/5), 0, Math.PI*2);
                ctx.fillStyle = colors[i];
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(target.x, target.y, 5, 0, Math.PI*2);
            ctx.fillStyle = '#000'; ctx.fill();
        }
        // Bow
        if (bowX !== undefined) {
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(bowX, bowY, 25, Math.PI * 0.75, Math.PI * 2.25);
            ctx.stroke();
            // String
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(bowX - 18, bowY - 18);
            ctx.lineTo(bowX + (aiming && aimEnd ? (aimEnd.x - bowX) * 0.3 : 0), bowY + (aiming && aimEnd ? (aimEnd.y - bowY) * 0.3 : 0));
            ctx.lineTo(bowX - 18, bowY + 18);
            ctx.stroke();
            // Arrow aiming
            if (aiming && aimEnd) {
                ctx.strokeStyle = '#eab308';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(bowX, bowY);
                ctx.lineTo(aimEnd.x, aimEnd.y);
                ctx.stroke();
            }
        }
        // Arrows in flight
        arrowsInFlight.forEach(a => {
            ctx.fillStyle = '#eab308';
            ctx.beginPath();
            ctx.arc(a.x, a.y, 3, 0, Math.PI*2);
            ctx.fill();
        });
    }

    function getPos(e){
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        const p = e.touches ? e.touches[0] : e;
        return {x: (p.clientX - rect.left) * scale, y: (p.clientY - rect.top) * scale};
    }

    function startAim(e){
        if (!playing || arrows <= 0) return;
        const p = getPos(e);
        bowX = p.x; bowY = p.y;
        aiming = true; aimEnd = {...p};
    }
    function moveAim(e){
        if (!aiming) return;
        aimEnd = getPos(e);
        drawScene();
    }
    function releaseAim(){
        if (!aiming) return;
        aiming = false;
        if (aimEnd) {
            const dx = aimEnd.x - bowX, dy = aimEnd.y - bowY;
            const len = Math.sqrt(dx*dx + dy*dy);
            if (len > 5) {
                const power = Math.min(len, 150) / 10;
                arrowsInFlight.push({
                    x: bowX, y: bowY,
                    vx: dx/len * power, vy: dy/len * power,
                    arrow: arrows
                });
                arrows--;
                if (arrowsEl) arrowsEl.innerText = arrows;
            }
        }
        aimEnd = null;
        drawScene();
    }

    canvas.addEventListener('mousedown', startAim);
    canvas.addEventListener('mousemove', moveAim);
    canvas.addEventListener('mouseup', releaseAim);
    canvas.addEventListener('touchstart', e => { e.preventDefault(); startAim(e); }, {passive:false});
    canvas.addEventListener('touchmove', e => { e.preventDefault(); moveAim(e); }, {passive:false});
    canvas.addEventListener('touchend', e => { e.preventDefault(); releaseAim(); }, {passive:false});

    function updateArrows(){
        if (!playing) return;
        let stillFlying = false;
        arrowsInFlight.forEach(a => {
            a.x += a.vx; a.y += a.vy;
            a.vy += 0.15;
            // Hit target
            if (target) {
                const dist = Math.sqrt((a.x - target.x)**2 + (a.y - target.y)**2);
                if (dist < target.r) {
                    const pts = Math.max(1, 5 - Math.floor(dist / (target.r/5)));
                    score += pts;
                    if (scoreEl) scoreEl.innerText = score;
                    playSound('click');
                    a.hit = true;
                }
            }
            if (a.x > canvas.width || a.y > canvas.height || a.hit) {
                a.done = true;
            } else stillFlying = true;
        });
        arrowsInFlight = arrowsInFlight.filter(a => !a.done);
        drawScene();
        if (arrows <= 0 && arrowsInFlight.length === 0) {
            playing = false;
            playSound('win');
            showVictory('Game Over!', 'Final Score: ' + score, () => {
                startBtn.style.display = 'inline-block';
                startBtn.innerText = 'Play Again';
            });
            return;
        }
        if (stillFlying || playing) requestAnimationFrame(updateArrows);
    }

    if (startBtn) startBtn.addEventListener('click', () => {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        updateArrows();
    });
})();

console.log('✅ All new games loaded!');
