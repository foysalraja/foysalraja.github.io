// =========================================
// Main Script - Hamburger Menu, Clock, Splash
// =========================================

document.addEventListener('DOMContentLoaded', function () {
    // ============ Hamburger Menu ============
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            });
        });
    }

    // ============ Live Clock ============
    const clockTime = document.getElementById('clockTime');
    const clockDate = document.getElementById('clockDate');

    if (clockTime && clockDate) {
        function updateClock() {
            const now = new Date();
            let hours = now.getHours();
            const minutes = String(now.getMinutes()).padStart(2, '0');
            const seconds = String(now.getSeconds()).padStart(2, '0');
            const ampm = hours >= 12 ? 'PM' : 'AM';

            hours = hours % 12;
            hours = hours ? hours : 12;

            clockTime.innerText = `${hours}:${minutes}:${seconds} ${ampm}`;
            clockDate.innerText = now.toLocaleDateString('en-US', {
                weekday: 'long',
                month: 'short',
                day: 'numeric'
            }).toUpperCase();
        }
        setInterval(updateClock, 1000);
        updateClock();
    }

    // ============ Splash Screen (Index only) ============
    const splash = document.getElementById('splash-screen');
    if (splash) {
        if (sessionStorage.getItem('visited_site')) {
            splash.style.display = 'none';
        }

        const enterBtn = document.querySelector('.enter-btn');
        if (enterBtn) {
            enterBtn.addEventListener('click', function () {
                splash.classList.add('splash-hidden');
                sessionStorage.setItem('visited_site', 'true');
                setTimeout(() => {
                    splash.style.display = 'none';
                }, 800);
            });
        }
    }

    // ============ Typing Animation (About page) ============
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const text = "Web Developer • Gamer • Rider • Explorer";
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typingText.innerHTML += text.charAt(i);
                i++;
                setTimeout(typeWriter, 100);
            }
        }
        setTimeout(typeWriter, 500);
    }
// Back to Top (With Smooth Fade & Click Color Effect)
const backToTopBtn = document.getElementById("backToTop");

if (backToTopBtn) {
    // স্ক্রল করলে বাটন দেখাবে
    window.addEventListener('scroll', function() {
        if (window.scrollY > 200) {
            backToTopBtn.classList.add("show"); // ২০০px নিচে গেলে বাটন আসবে
        } else {
            backToTopBtn.classList.remove("show"); // উপরে গেলে লুকাবে
        }
    });

    // ক্লিক করলে কালার হবে এবং উপরে যাবে
    backToTopBtn.addEventListener('click', function() {
        // ১. ক্লিক করার সাথে সাথে রঙিন হবে
        this.classList.add("is-clicked"); 

        // ২. স্মুথলি উপরে নিয়ে যাবে
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // ৩. ০.৬ সেকেন্ড পর আবার ফাঁকা (Transparent) হয়ে যাবে
            setTimeout(() => {
                this.classList.remove("is-clicked");
            }, 600);
        });
    }
});
