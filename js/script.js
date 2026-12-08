// =========================================
// Main Script - Safe & Bug-Free Version
// =========================================

document.addEventListener('DOMContentLoaded', function () {

    // ============ Splash Screen ============
    const splash = document.getElementById('splash-screen');
    const mainWebsite = document.getElementById('main-website');

    if (splash && mainWebsite) {
        // main website কে শুরুতে লুকিয়ে রাখো (splash এর নিচে থাকলেও নিরাপদ)
        mainWebsite.style.opacity = '0';
        mainWebsite.style.pointerEvents = 'none';

        // আগে ভিজিট করা থাকলে splash সরাসরি hide
        if (sessionStorage.getItem('visited_site') === 'true') {
            splash.style.display = 'none';
            mainWebsite.style.opacity = '1';
            mainWebsite.style.pointerEvents = 'auto';
        } else {
            const enterBtn = splash.querySelector('.enter-btn');
            if (enterBtn) {
                enterBtn.addEventListener('click', function () {
                    splash.classList.add('splash-hidden');
                    sessionStorage.setItem('visited_site', 'true');

                    // main website show
                    mainWebsite.style.opacity = '1';
                    mainWebsite.style.pointerEvents = 'auto';

                    setTimeout(function () {
                        splash.style.display = 'none';
                    }, 800);
                });
            }
        }
    }

    // ============ Hamburger Menu ============
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');

    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });

        document.querySelectorAll('.nav-links a').forEach(function (link) {
            link.addEventListener('click', function () {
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

    // ============ Typing Animation ============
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
        // স্ক্রল করার ইভেন্ট
        window.addEventListener('scroll', function () {
            // স্ক্রিনে স্ক্রল করা অবস্থায় ক্লাস থেকে রঙ সরিয়ে ফেলা হবে
            backToTopBtn.classList.remove("is-clicked");

            // ২০০ পিক্সেল নিচে নামলে বাটনটি দেখাবে
            if (window.scrollY > 200) {
                backToTopBtn.classList.add("show");
            } else {
                backToTopBtn.classList.remove("show");
            }
        });

        // ক্লিক করার ইভেন্ট
        backToTopBtn.addEventListener('click', function () {
            // ক্লিক করলে রঙিন হবে
            this.classList.add("is-clicked");
            
            // উপরে স্ক্রল করবে
            window.scrollTo({ top: 0, behavior: 'smooth' });
            
            // ৬০০ মিলি সেকেন্ড (০.৬ সেকেন্ড) পর রঙ আবার ফাঁকা হয়ে যাবে
            const btn = this;
            setTimeout(function () { 
                btn.classList.remove("is-clicked"); 
            }, 600);
        });
    }
    // ============ Uniform Mini Scrollbar (All Tabs) ============
    const scrollThumb = document.createElement('div');
    scrollThumb.id = 'miniScrollThumb';
    document.body.appendChild(scrollThumb);

    let scrollHideTimer;

    function updateMiniScroll() {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 10) {
            scrollThumb.classList.remove('visible');
            return;
        }
        const progress = window.scrollY / maxScroll;
        const thumbHeight = 46;
        const padding = 10;
        const topPos = padding + progress * (window.innerHeight - thumbHeight - padding * 2);

        scrollThumb.style.top = `${topPos}px`;
        scrollThumb.classList.add('visible');

        clearTimeout(scrollHideTimer);
        scrollHideTimer = setTimeout(function () {
            scrollThumb.classList.remove('visible');
        }, 800);
    }

    window.addEventListener('scroll', updateMiniScroll, { passive: true });

});
