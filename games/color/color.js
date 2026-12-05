// =========================================
// Color Match Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('colorGrid');
    if (!grid) return;
    
    const startBtn = document.getElementById('colorStart');
    const targetNameEl = document.getElementById('targetName');
    const scoreEl = document.getElementById('colorScore');
    const timeEl = document.getElementById('colorTime');
    
    const colorList = [
        { name: 'RED', code: '#ef4444' },
        { name: 'BLUE', code: '#00d4ff' },
        { name: 'GREEN', code: '#10b981' },
        { name: 'YELLOW', code: '#eab308' },
        { name: 'PURPLE', code: '#8b5cf6' },
        { name: 'ORANGE', code: '#f97316' },
        { name: 'PINK', code: '#ec4899' },
        { name: 'WHITE', code: '#ffffff' },
        { name: 'CYAN', code: '#06b6d4' }
    ];
    
    let score = 0, timeLeft = 30, timer = null, playing = false, targetColor = null;

    function render() {
        grid.innerHTML = '';
        const shuffled = [...colorList].sort(() => Math.random() - 0.5).slice(0, 6);
        targetColor = shuffled[Math.floor(Math.random() * shuffled.length)];
        if (targetNameEl) targetNameEl.innerText = targetColor.name;
        
        shuffled.forEach(c => {
            const div = document.createElement('div');
            div.style.cssText = `width:80px;height:80px;background:${c.code};border-radius:10px;border:2px solid #334155;cursor:pointer;transition:0.2s;`;
            div.addEventListener('click', function() {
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

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        playing = true;
        score = 0;
        timeLeft = 30;
        if (scoreEl) scoreEl.innerText = 0;
        if (timeEl) timeEl.innerText = 30;
        startBtn.style.display = 'none';
        render();
        clearInterval(timer);
        timer = setInterval(function() {
            timeLeft--;
            if (timeEl) timeEl.innerText = timeLeft;
            if (timeLeft <= 0) {
                clearInterval(timer);
                playing = false;
                playSound('win');
                showVictory('Time Up! ⏰', 'Final Score: ' + score, function() {
                    startBtn.style.display = 'inline-block';
                    startBtn.innerText = 'Play Again';
                });
            }
        }, 1000);
    });
});
