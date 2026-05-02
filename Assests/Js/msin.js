// ===== Burger Menu Toggle =====
const burger = document.querySelector('.burger');
const nav = document.querySelector('nav');

burger.addEventListener('click', () => {
    const isOpen = nav.style.display === 'block';
    nav.style.display = isOpen ? 'none' : 'block';

    // Animate burger lines
    burger.classList.toggle('open', !isOpen);
});

// Close nav when a link is clicked (mobile UX)
document.querySelectorAll('nav ul li a').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 460) {
            nav.style.display = 'none';
            burger.classList.remove('open');
        }
    });
});


// ===== Accordion =====
const accordians = document.querySelectorAll('.accordian');

accordians.forEach(item => {
    item.addEventListener('click', () => {
        const panel = item.nextElementSibling; // .acc-panel

        const isOpen = panel && panel.classList.contains('open');

        // Close all panels
        accordians.forEach(other => {
            const otherPanel = other.nextElementSibling;
            if (otherPanel && otherPanel.classList.contains('acc-panel')) {
                otherPanel.classList.remove('open');
            }
            other.classList.remove('active');
        });

        // Open clicked panel if it was closed
        if (!isOpen && panel && panel.classList.contains('acc-panel')) {
            panel.classList.add('open');
            item.classList.add('active');
        }
    });
});


// ===== Banner READ MORE toggle =====
const showBtn = document.getElementById('show');
const hiddenPara = document.querySelector('.banner .hide');

if (showBtn && hiddenPara) {
    showBtn.addEventListener('click', () => {
        const isHidden = hiddenPara.style.display === 'none' || hiddenPara.style.display === '';
        hiddenPara.style.display = isHidden ? 'block' : 'none';
        showBtn.textContent = isHidden ? 'READ LESS' : 'READ MORE';
    });
}

// ===== Counter Animation (triggers when section scrolls into view) =====
const counters = document.querySelectorAll('.counter');
let counterStarted = false;

function startCounters() {
    counters.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        const suffix = counter.getAttribute('data-suffix') || '';
        const duration = 2000; // ms
        const stepTime = 16;   // ~60fps
        const steps = duration / stepTime;
        const increment = target / steps;
        let current = 0;

        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            counter.textContent = Math.floor(current) + suffix;
        }, stepTime);
    });
}

// Use IntersectionObserver to trigger only when .wrap-3 is visible
const wrap3 = document.querySelector('.wrap-3');

if (wrap3 && counters.length > 0) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !counterStarted) {
                counterStarted = true;
                startCounters();
                observer.disconnect(); // run only once
            }
        });
    }, { threshold: 0.3 }); // trigger when 30% of section is visible

    observer.observe(wrap3);
}
