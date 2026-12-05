// =========================================
// Shared Game Utilities
// =========================================

window.playSound = function(type) {
    try {
        const clickSound = document.getElementById('clickSound');
        const winSound = document.getElementById('winSound');
        if (type === 'click' && clickSound) clickSound.play().catch(() => {});
        if (type === 'win' && winSound) winSound.play().catch(() => {});
    } catch(e) {}
};

window.showVictory = function(title, text, callback) {
    const modal = document.getElementById('victoryModal');
    if (!modal) return;
    document.getElementById('victoryTitle').innerText = title;
    document.getElementById('victoryText').innerText = text;
    modal.classList.add('active');
    const btn = modal.querySelector('.btn');
    if (btn) {
        const newBtn = btn.cloneNode(true);
        btn.parentNode.replaceChild(newBtn, btn);
        newBtn.addEventListener('click', () => {
            playSound('click');
            modal.classList.remove('active');
            if (callback) callback();
        });
    }
};
