// =========================================
// Tic Tac Toe Logic with AI
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const boardEl = document.getElementById('tttBoard');
    if (!boardEl) return;
    
    let currentPlayer = 'X';
    let gameState = ['','','','','','','','',''];
    let gameActive = true;
    let vsAI = false;
    
    const cells = boardEl.querySelectorAll('.ttt-cell');
    const statusEl = document.getElementById('tttStatus');

    if (!document.getElementById('tttModeBtn')) {
        const modeBtn = document.createElement('button');
        modeBtn.id = 'tttModeBtn';
        modeBtn.className = 'btn';
        modeBtn.style.marginTop = '10px';
        modeBtn.innerText = 'Play vs AI 🤖';
        boardEl.parentNode.insertBefore(modeBtn, boardEl.nextSibling);
        modeBtn.addEventListener('click', function() {
            vsAI = !vsAI;
            modeBtn.innerText = vsAI ? 'Play vs Human 👥' : 'Play vs AI 🤖';
            resetTicTacToe();
        });
    }

    const winPatterns = [
        [0,1,2],[3,4,5],[6,7,8],
        [0,3,6],[1,4,7],[2,5,8],
        [0,4,8],[2,4,6]
    ];

    cells.forEach((cell, index) => {
        cell.addEventListener('click', function() {
            if (gameState[index] !== '' || !gameActive || (vsAI && currentPlayer === 'O')) return;
            gameState[index] = currentPlayer;
            cell.innerText = currentPlayer;
            cell.classList.add(currentPlayer.toLowerCase());
            checkResult();
            if (gameActive && vsAI && currentPlayer === 'O') setTimeout(aiMove, 400);
        });
    });

    function aiMove() {
        if (!gameActive) return;
        let move = -1;
        
        // Try to win
        for (const p of winPatterns) {
            const vals = [gameState[p[0]], gameState[p[1]], gameState[p[2]]];
            if (vals.filter(v => v === 'O').length === 2 && vals.includes('')) {
                move = p[vals.indexOf('')];
                break;
            }
        }
        
        // Block opponent
        if (move === -1) {
            for (const p of winPatterns) {
                const vals = [gameState[p[0]], gameState[p[1]], gameState[p[2]]];
                if (vals.filter(v => v === 'X').length === 2 && vals.includes('')) {
                    move = p[vals.indexOf('')];
                    break;
                }
            }
        }
        
        // Take center
        if (move === -1 && gameState[4] === '') move = 4;
        
        // Random
        if (move === -1) {
            const empty = gameState.map((v,i) => v === '' ? i : -1).filter(i => i !== -1);
            move = empty[Math.floor(Math.random() * empty.length)];
        }
        
        gameState[move] = 'O';
        cells[move].innerText = 'O';
        cells[move].classList.add('o');
        checkResult();
    }

    function checkResult() {
        for (const p of winPatterns) {
            if (gameState[p[0]] && gameState[p[0]] === gameState[p[1]] && gameState[p[0]] === gameState[p[2]]) {
                gameActive = false;
                playSound('win');
                showVictory('Game Over!', `${currentPlayer} Wins! 🎉`, resetTicTacToe);
                return;
            }
        }
        if (!gameState.includes('')) {
            gameActive = false;
            showVictory('Draw!', "It's a tie! 🤝", resetTicTacToe);
            return;
        }
        currentPlayer = currentPlayer === 'X' ? 'O' : 'X';
        if (statusEl) statusEl.innerText = `Player ${currentPlayer}'s turn`;
    }

    function resetTicTacToe() {
        gameState = ['','','','','','','','',''];
        gameActive = true;
        currentPlayer = 'X';
        cells.forEach(cell => {
            cell.innerText = '';
            cell.classList.remove('x','o');
        });
        if (statusEl) statusEl.innerText = "Player X's turn";
    }

    const resetBtn = document.getElementById('tttReset');
    if (resetBtn) resetBtn.addEventListener('click', resetTicTacToe);
});
