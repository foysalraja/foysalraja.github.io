/* =========================================
   Foysal Raja - Master Core Script (v2.0)
   ========================================= */

document.addEventListener('DOMContentLoaded', function () {
    // 1. Auto-inject Upgrade CSS, Favicon & PWA Manifest on all pages
    const head = document.head;
    if (!document.querySelector('link[href*="upgrade.css"]')) {
        const css = document.createElement('link');
        css.rel = 'stylesheet';
        css.href = 'css/upgrade.css';
        head.appendChild(css);
    }
    if (!document.querySelector('link[rel="icon"]')) {
        const ico = document.createElement('link');
        ico.rel = 'icon';
        ico.href = 'images/logo.jpg';
        head.appendChild(ico);
    }
    if (!document.querySelector('link[rel="manifest"]')) {
        const man = document.createElement('link');
        man.rel = 'manifest';
        man.href = 'manifest.json';
        head.appendChild(man);
    }

    // 2. Standardize Navbar Order Across Every Page
    const navLinks = document.getElementById('navLinks');
    const hamburger = document.getElementById('hamburger');
    const navbar = document.querySelector('.navbar');
    const page = (window.location.pathname.split('/').pop() || 'index.html').toLowerCase();

    if (navLinks) {
        const menuItems = [
            ['index.html', 'Home'],
            ['about.html', 'About'],
            ['projects.html', 'Projects'], ['gallery.html', 'Gallery'],
            ['services.html', 'Services'],
            ['tools.html', 'Tools'],
            ['game.html', 'Games'],
            ['contact.html', 'Contact']
        ];
        navLinks.innerHTML = menuItems.map(([href, label]) => {
            const active = (page === href || (page === '' && href === 'index.html')) ? ' class="active"' : '';
            return `<li><a href="${href}"${active}>${label}</a></li>`;
        }).join('');
    }

    // 3. Theme Accent Switcher (Cyan / Green / Purple)
    const themes = ['cyan', 'green', 'purple'];
    const icons = { cyan: '💠', green: '🟢', purple: '🟣' };
    let curTheme = localStorage.getItem('fr_theme') || 'cyan';
    if (!themes.includes(curTheme)) curTheme = 'cyan';
    document.body.setAttribute('data-theme', curTheme);

    if (navbar && !document.getElementById('themeToggleBtn')) {
        const tBtn = document.createElement('button');
        tBtn.id = 'themeToggleBtn';
        tBtn.className = 'theme-toggle-btn';
        tBtn.title = 'Change Accent Color';
        tBtn.textContent = icons[curTheme];
        tBtn.onclick = function () {
            curTheme = themes[(themes.indexOf(curTheme) + 1) % themes.length];
            document.body.setAttribute('data-theme', curTheme);
            localStorage.setItem('fr_theme', curTheme);
            tBtn.textContent = icons[curTheme];
        };
        if (hamburger) navbar.insertBefore(tBtn, hamburger);
        else navbar.appendChild(tBtn);
    }

    // 4. Splash Screen
    const splash = document.getElementById('splash-screen');
    const mainWebsite = document.getElementById('main-website');
    if (splash && mainWebsite) {
        mainWebsite.style.opacity = '0';
        mainWebsite.style.pointerEvents = 'none';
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
                    mainWebsite.style.opacity = '1';
                    mainWebsite.style.pointerEvents = 'auto';
                    setTimeout(() => { splash.style.display = 'none'; }, 800);
                });
            }
        }
    }

    // 5. Hamburger Menu
    if (hamburger && navLinks) {
        hamburger.addEventListener('click', function () {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
        navLinks.addEventListener('click', function (e) {
            if (e.target.tagName === 'A') {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    }

    // 6. Live Clock
    const clockTime = document.getElementById('clockTime');
    const clockDate = document.getElementById('clockDate');
    if (clockTime && clockDate) {
        function updateClock() {
            const now = new Date();
            let h = now.getHours();
            const m = String(now.getMinutes()).padStart(2, '0');
            const s = String(now.getSeconds()).padStart(2, '0');
            const ampm = h >= 12 ? 'PM' : 'AM';
            h = h % 12 || 12;
            clockTime.innerText = `${h}:${m}:${s} ${ampm}`;
            clockDate.innerText = now.toLocaleDateString('en-US', {
                weekday: 'long', month: 'short', day: 'numeric'
            }).toUpperCase();
        }
        setInterval(updateClock, 1000);
        updateClock();
    }

    // 7. Typing Animation
    const typingText = document.getElementById('typingText');
    if (typingText) {
        const text = 'Web Developer • Gamer • Rider • Explorer';
        let i = 0;
        function typeWriter() {
            if (i < text.length) {
                typingText.innerHTML += text.charAt(i++);
                setTimeout(typeWriter, 95);
            }
        }
        setTimeout(typeWriter, 400);
    }

    // 8. Back to Top Button
    const backToTopBtn = document.getElementById('backToTop');
    if (backToTopBtn) {
        window.addEventListener('scroll', function () {
            backToTopBtn.classList.remove('is-clicked');
            backToTopBtn.classList.toggle('show', window.scrollY > 200);
        }, { passive: true });
        backToTopBtn.addEventListener('click', function () {
            this.classList.add('is-clicked');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setTimeout(() => backToTopBtn.classList.remove('is-clicked'), 600);
        });
    }

    // 9. Uniform Mini Scrollbar
    const scrollThumb = document.createElement('div');
    scrollThumb.id = 'miniScrollThumb';
    document.body.appendChild(scrollThumb);
    let scrollHideTimer;
    window.addEventListener('scroll', function () {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        if (maxScroll <= 10) { scrollThumb.classList.remove('visible'); return; }
        const progress = window.scrollY / maxScroll;
        scrollThumb.style.top = `${10 + progress * (window.innerHeight - 66)}px`;
        scrollThumb.classList.add('visible');
        clearTimeout(scrollHideTimer);
        scrollHideTimer = setTimeout(() => scrollThumb.classList.remove('visible'), 800);
    }, { passive: true });

    // 10. Scroll Reveal Observer
    const reveals = document.querySelectorAll('.reveal');
    if (reveals.length && 'IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) { e.target.classList.add('in-view'); io.unobserve(e.target); }
            });
        }, { threshold: 0.12 });
        reveals.forEach((el) => io.observe(el));
    } else {
        reveals.forEach((el) => el.classList.add('in-view'));
    }
});

