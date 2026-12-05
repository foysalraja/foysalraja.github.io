// =========================================
// Archery Logic
// =========================================

document.addEventListener('DOMContentLoaded', function() {
    const canvas = document.getElementById('archCanvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    const startBtn = document.getElementById('archStart');
    const scoreEl = document.getElementById('archScore');
    const arrowsEl = document.getElementById('archArrows');
    
    let score, arrows, playing = false, target;
    let bowX, bowY, aiming = false, aimStart = null, aimEnd = null, arrowsInFlight = [];

    function newTarget() {
        const r = 50 + Math.random() * 20;
        target = { x: 200 + (Math.random() - 0.5) * 200, y: 50 + Math.random() * 100, r, rings: 5 };
    }

    function reset() {
        score = 0;
        arrows = 10;
        if (scoreEl) scoreEl.innerText = 0;
        if (arrowsEl) arrowsEl.innerText = 10;
        arrowsInFlight = [];
        newTarget();
        drawScene();
    }

    function drawScene() {
        ctx.fillStyle = '#0b1120';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(0, canvas.height - 40, canvas.width, 40);
        
        if (target) {
            const colors = ['#ffffff','#ef4444','#ffffff','#00d4ff','#ffffff'];
            for (let i = 0; i < 5; i++) {
                ctx.beginPath();
                ctx.arc(target.x, target.y, target.r * (1 - i / 5), 0, Math.PI * 2);
                ctx.fillStyle = colors[i];
                ctx.fill();
            }
            ctx.beginPath();
            ctx.arc(target.x, target.y, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#000';
            ctx.fill();
        }
        
        if (bowX !== undefined) {
            ctx.strokeStyle = '#8b5cf6';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.arc(bowX, bowY, 25, Math.PI * 0.75, Math.PI * 2.25);
            ctx.stroke();
            ctx.strokeStyle = '#fff';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(bowX - 18, bowY - 18);
            ctx.lineTo(bowX + (aiming && aimEnd ? (aimEnd.x - bowX) * 0.3 : 0), bowY + (aiming && aimEnd ? (aimEnd.y - bowY) * 0.3 : 0));
            ctx.lineTo(bowX - 18, bowY + 18);
            ctx.stroke();
            
            if (aiming && aimEnd) {
                ctx.strokeStyle = '#eab308';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.moveTo(bowX, bowY);
                ctx.lineTo(aimEnd.x, aimEnd.y);
                ctx.stroke();
            }
        }
        
        arrowsInFlight.forEach(a => {
            ctx.fillStyle = '#eab308';
            ctx.beginPath();
            ctx.arc(a.x, a.y, 3, 0, Math.PI * 2);
            ctx.fill();
        });
    }

    function getPos(e) {
        const rect = canvas.getBoundingClientRect();
        const scale = canvas.width / rect.width;
        const p = e.touches ? e.touches[0] : e;
        return {
            x: (p.clientX - rect.left) * scale,
            y: (p.clientY - rect.top) * scale
        };
    }

    function startAim(e) {
        if (!playing || arrows <= 0) return;
        const p = getPos(e);
        bowX = 50;
        bowY = canvas.height - 100;
        aiming = true;
        aimEnd = { ...p };
    }

    function moveAim(e) {
        if (!aiming) return;
        aimEnd = getPos(e);
        drawScene();
    }

    function releaseAim() {
        if (!aiming) return;
        aiming = false;
        if (aimEnd) {
            const dx = aimEnd.x - bowX, dy = aimEnd.y - bowY;
            const len = Math.sqrt(dx * dx + dy * dy);
            if (len > 5) {
                const power = Math.min(len, 150) / 10;
                arrowsInFlight.push({
                    x: bowX, y: bowY,
                    vx: dx / len * power,
                    vy: dy / len * power,
                    arrow: arrows
                });
                arrows--;
                if (arrowsEl) arrowsEl.innerText = arrows;
            }
        }
        aimEnd = null;
        drawScene();
    }

    let isDragging = false;
    canvas.addEventListener('mousedown', function(e) {
        isDragging = true;
        startAim(e);
    });
    canvas.addEventListener('mousemove', function(e) {
        if (isDragging) moveAim(e);
    });
    canvas.addEventListener('mouseup', function() {
        isDragging = false;
        releaseAim();
    });
    canvas.addEventListener('touchstart', function(e) {
        e.preventDefault();
        isDragging = true;
        startAim(e);
    }, { passive: false });
    canvas.addEventListener('touchmove', function(e) {
        e.preventDefault();
        if (isDragging) moveAim(e);
    }, { passive: false });
    canvas.addEventListener('touchend', function(e) {
        e.preventDefault();
        isDragging = false;
        releaseAim();
    }, { passive: false });

    function updateArrows() {
        if (!playing) return;
        let stillFlying = false;
        
        arrowsInFlight.forEach(a => {
            a.x += a.vx;
            a.y += a.vy;
            a.vy += 0.15;
            
            if (target) {
                const dist = Math.sqrt((a.x - target.x) ** 2 + (a.y - target.y) ** 2);
                if (dist < target.r) {
                    const pts = Math.max(1, 5 - Math.floor(dist / (target.r / 5)));
                    score += pts;
                    if (scoreEl) scoreEl.innerText = score;
                    playSound('click');
                    a.hit = true;
                }
            }
            
            if (a.x > canvas.width || a.y > canvas.height || a.hit) {
                a.done = true;
            } else {
                stillFlying = true;
            }
        });
        
        arrowsInFlight = arrowsInFlight.filter(a => !a.done);
        drawScene();
        
        if (arrows <= 0 && arrowsInFlight.length === 0) {
            playing = false;
            playSound('win');
            showVictory('Game Over!', 'Final Score: ' + score, function() {
                startBtn.style.display = 'inline-block';
                startBtn.innerText = 'Play Again';
            });
            return;
        }
        if (stillFlying || playing) requestAnimationFrame(updateArrows);
    }

    if (startBtn) startBtn.addEventListener('click', function() {
        if (playing) return;
        reset();
        playing = true;
        startBtn.style.display = 'none';
        updateArrows();
    });
});
