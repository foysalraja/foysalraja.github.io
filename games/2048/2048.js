// 2048 গেমের লজিক

document.addEventListener('DOMContentLoaded', function() {
    if (!document.getElementById('grid')) return;

    let board2048 = [], score2048 = 0;
    let best2048 = parseInt(localStorage.getItem('best2048Score')) || 0;
    let game2048Over = false;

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

    function move2048(direction) {
        if (game2048Over) return;
        const oldBoard = [...board2048];
        
        if (direction === 'left' || direction === 'right') {
            for (let i = 0; i < 16; i += 4) {
                let row = [board2048[i], board2048[i+1], board2048[i+2], board2048[i+3]];
                row = row.filter(v => v !== 0);
                if (direction === 'right') row.reverse();
                for (let j = 0; j < row.length - 1; j++) {
                    if (row[j] === row[j+1]) {
                        row[j] *= 2;
                        score2048 += row[j];
                        row.splice(j+1, 1);
                    }
                }
                if (direction === 'right') row.reverse();
                while (row.length < 4) direction === 'left' ? row.push(0) : row.unshift(0);
                board2048[i] = row[0];
                board2048[i+1] = row[1];
                board2048[i+2] = row[2];
                board2048[i+3] = row[3];
            }
        } else {
            for (let i = 0; i < 4; i++) {
                let col = [board2048[i], board2048[i+4], board2048[i+8], board2048[i+12]];
                col = col.filter(v => v !== 0);
                if (direction === 'down') col.reverse();
                for (let j = 0; j < col.length - 1; j++) {
                    if (col[j] === col[j+1]) {
                        col[j] *= 2;
                        score2048 += col[j];
                        col.splice(j+1, 1);
                    }
                }
                if (direction === 'down') col.reverse();
                while (col.length < 4) direction === 'up' ? col.push(0) : col.unshift(0);
                board2048[i] = col[0];
                board2048[i+4] = col[1];
                board2048[i+8] = col[2];
                board2048[i+12] = col[3];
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
                game2048Over = true;
                playSound('win');
                showVictory("You Win! 🎉", "You reached 2048!", init2048);
                return;
            }
            if (!canMove2048()) {
                game2048Over = true;
                showVictory("Game Over!", "Score: " + score2048, init2048);
            }
        }
    }

    function canMove2048() {
        if (board2048.includes(0)) return true;
        for (let i = 0; i < 16; i++) {
            if (i % 4 !== 3 && board2048[i] === board2048[i+1]) return true;
            if (i < 12 && board2048[i] === board2048[i+4]) return true;
        }
        return false;
    }

    function init2048() {
        board2048 = Array(16).fill(0);
        score2048 = 0;
        game2048Over = false;
        const scoreEl = document.getElementById('score');
        const bestEl = document.getElementById('bestScore');
        if (scoreEl) scoreEl.innerText = 0;
        if (bestEl) bestEl.innerText = best2048;
        addRandom2048();
        addRandom2048();
        render2048();
    }

    function setup2048Controls() {
        document.addEventListener('keydown', function(e) {
            if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.key)) return;
            e.preventDefault();
            move2048({ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key]);
        });
        
        const grid = document.getElementById('grid');
        if (!grid || grid.dataset.touch === '1') return;
        grid.dataset.touch = '1';
        
        let sx = 0, sy = 0;
        grid.addEventListener('touchstart', function(e) {
            sx = e.touches[0].clientX;
            sy = e.touches[0].clientY;
        }, { passive: true });
        
        grid.addEventListener('touchend', function(e) {
            const dx = e.changedTouches[0].clientX - sx;
            const dy = e.changedTouches[0].clientY - sy;
            if (Math.abs(dx) > Math.abs(dy)) {
                if (Math.abs(dx) > 30) move2048(dx > 0 ? 'right' : 'left');
            } else {
                if (Math.abs(dy) > 30) move2048(dy > 0 ? 'down' : 'up');
            }
        }, { passive: true });
    }

    const rBtn = document.getElementById('restartBtn');
    if (rBtn) rBtn.addEventListener('click', init2048);
    
    init2048();
    setup2048Controls();
});
