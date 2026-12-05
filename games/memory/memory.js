// =========================================
// Memory Match Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const grid = document.getElementById('memGrid');
    if (!grid) return;

    const emojis = ['🍎','🍌','🍇','🍓','🍒','🥝','🍑','🍍'];
    let cards = [], flipped = [], matched = 0, moves = 0, lock = false;
    const movesEl = document.getElementById('memMoves');
    const matchedEl = document.getElementById('memMatched');

    function init() {
        cards = [...emojis, ...emojis].sort(() => Math.random() - 0.5);
        flipped = [];
        matched = 0;
        moves = 0;
        lock = false;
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

    function flip(el) {
        if (lock || el.classList.contains('flipped') || el.classList.contains('matched')) return;
        el.classList.add('flipped');
        el.innerText = el.dataset.emoji;
        flipped.push(el);
        
        if (flipped.length === 2) {
            moves++;
            if (movesEl) movesEl.innerText = moves;
            const [a, b] = flipped;
            if (a.dataset.emoji === b.dataset.emoji) {
                a.classList.add('matched');
                b.classList.add('matched');
                matched++;
                if (matchedEl) matchedEl.innerText = matched;
                flipped = [];
                if (matched === emojis.length) {
                    playSound('win');
                    setTimeout(() => showVictory('You Win! 🎉', `Completed in ${moves} moves!`, init), 400);
                }
            } else {
                lock = true;
                setTimeout(() => {
                    a.classList.remove('flipped');
                    a.innerText = '';
                    b.classList.remove('flipped');
                    b.innerText = '';
                    flipped = [];
                    lock = false;
                }, 800);
            }
        }
    }

    const resetBtn = document.getElementById('memReset');
    if (resetBtn) resetBtn.addEventListener('click', init);
    init();
});
