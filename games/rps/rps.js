// =========================================
// Rock Paper Scissors with 2-Player Mode
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const modeSelection = document.getElementById('modeSelection');
    const gameArea = document.getElementById('gameArea');
    if (!modeSelection || !gameArea) return;

    let rpsMode = 'computer';
    let rpsPlayerScore = 0, rpsCpuScore = 0;
    let rpsGameOver = false;
    let rpsPlayer2Turn = false;
    let p1HiddenChoice = '';

    // Add 2 Player Button
    if (!document.getElementById('pvpBtn')) {
        const pvpBtn = document.createElement('button');
        pvpBtn.id = 'pvpBtn';
        pvpBtn.className = 'btn';
        pvpBtn.style.margin = '5px';
        pvpBtn.innerText = '2 Player Mode 👥';
        modeSelection.appendChild(pvpBtn);
    }

    document.querySelectorAll('[data-mode]').forEach(btn => {
        btn.addEventListener('click', function() {
            rpsMode = this.getAttribute('data-mode');
            modeSelection.style.display = 'none';
            gameArea.style.display = 'block';
            resetRPS();
        });
    });

    const pvpBtn = document.getElementById('pvpBtn');
    if (pvpBtn) {
        pvpBtn.addEventListener('click', function() {
            rpsMode = 'pvp';
            modeSelection.style.display = 'none';
            gameArea.style.display = 'block';
            resetRPS();
        });
    }

    document.querySelectorAll('[data-choice]').forEach(btn => {
        btn.addEventListener('click', function() {
            if (!rpsGameOver) playRPS(this.getAttribute('data-choice'));
        });
    });

    const resetBtn = document.getElementById('resetRPS');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            rpsMode = 'computer';
            resetRPS();
            modeSelection.style.display = 'block';
            gameArea.style.display = 'none';
        });
    }

    function resetRPS() {
        rpsPlayerScore = 0;
        rpsCpuScore = 0;
        rpsGameOver = false;
        rpsPlayer2Turn = false;
        document.getElementById('playerScore').innerText = 0;
        document.getElementById('cpuScore').innerText = 0;
        document.getElementById('playerChoice').innerText = '❔';
        document.getElementById('cpuChoice').innerText = '❔';
        document.getElementById('resultText').innerText = rpsMode === 'pvp' ? 'Player 1: Choose your move!' : 'Choose your move!';
    }

    function playRPS(playerChoice) {
        const emojis = { rock: '✊', paper: '✋', scissors: '✌️' };
        const pChoiceEl = document.getElementById('playerChoice');
        const cChoiceEl = document.getElementById('cpuChoice');
        const resultEl = document.getElementById('resultText');

        if (rpsMode === 'pvp') {
            if (!rpsPlayer2Turn) {
                pChoiceEl.innerText = '❓';
                p1HiddenChoice = playerChoice;
                rpsPlayer2Turn = true;
                resultEl.innerText = 'Player 2: Choose your move!';
                return;
            } else {
                cChoiceEl.innerText = emojis[playerChoice];
                pChoiceEl.innerText = emojis[p1HiddenChoice];
                if (p1HiddenChoice === playerChoice) {
                    resultEl.innerText = "It's a Tie! 🤝";
                    resultEl.className = 'result-text tie-text';
                } else if (
                    (p1HiddenChoice==='rock' && playerChoice==='scissors') ||
                    (p1HiddenChoice==='paper' && playerChoice==='rock') ||
                    (p1HiddenChoice==='scissors' && playerChoice==='paper')
                ) {
                    resultEl.innerText = 'Player 1 Wins! 🎉';
                    rpsPlayerScore++;
                    resultEl.className = 'result-text win-text';
                } else {
                    resultEl.innerText = 'Player 2 Wins! 🎉';
                    rpsCpuScore++;
                    resultEl.className = 'result-text lose-text';
                }
                rpsPlayer2Turn = false;
            }
        } else {
            const choices = ['rock', 'paper', 'scissors'];
            const cpuChoice = choices[Math.floor(Math.random() * choices.length)];
            pChoiceEl.innerText = emojis[playerChoice];
            cChoiceEl.innerText = emojis[cpuChoice];
            
            if (playerChoice === cpuChoice) {
                resultEl.innerText = "It's a Tie! 🤝";
                resultEl.className = 'result-text tie-text';
            } else if (
                (playerChoice==='rock' && cpuChoice==='scissors') ||
                (playerChoice==='paper' && cpuChoice==='rock') ||
                (playerChoice==='scissors' && cpuChoice==='paper')
            ) {
                resultEl.innerText = 'You Win! 🎉';
                rpsPlayerScore++;
                resultEl.className = 'result-text win-text';
                playSound('win');
            } else {
                resultEl.innerText = 'You Lose! 😢';
                rpsCpuScore++;
                resultEl.className = 'result-text lose-text';
            }
        }
        
        document.getElementById('playerScore').innerText = rpsPlayerScore;
        document.getElementById('cpuScore').innerText = rpsCpuScore;
        
        if (rpsPlayerScore === 5 || rpsCpuScore === 5) {
            rpsGameOver = true;
            const winner = rpsPlayerScore === 5 
                ? (rpsMode === 'pvp' ? 'Player 1' : 'You') 
                : (rpsMode === 'pvp' ? 'Player 2' : 'Computer');
            showVictory("Game Over! 🎮", `${winner} won the match!`, resetRPS);
        }
    }
});
