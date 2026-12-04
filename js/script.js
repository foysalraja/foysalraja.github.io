// =========================================
// Main Script - Hamburger, Clock, Splash, BackToTop
// Safe version (works on all pages including games)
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
                setTimeout(() => { splash.style.display = 'none'; }, 800);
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

    // ============ Back to Top ============
    const backToTopBtn = document.getElementById("backToTop");

    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            const splashScreen = document.getElementById('splash-screen');

            // Hide while splash active
            if (splashScreen && !splashScreen.classList.contains('splash-hidden')) {
                backToTopBtn.classList.remove("show");
                return;
            }

            if (window.scrollY > 200) {
                backToTopBtn.classList.add("show");
            } else {
                backToTopBtn.classList.remove("show");
            }
        });

        backToTopBtn.addEventListener('click', function () {
            this.classList.add("is-clicked");
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => { this.classList.remove("is-clicked"); }, 600);
        });
    }
});
