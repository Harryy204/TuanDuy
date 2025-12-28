// Particles + mạng nhện hút theo chuột
particlesJS('particles-js', {
    particles: {
        number: { value: 120 },
        color: { value: ["#ff0066", "#00ffff", "#ff00ff"] },
        shape: { type: "circle" },
        opacity: { value: 0.7, random: true },
        size: { value: 4 },
        line_linked: { enable: true, distance: 180, color: "#ff0066", opacity: 0.5, width: 2 },
        move: { enable: true, speed: 2 }
    },
    interactivity: {
        detect_on: "window",
        events: { onhover: { enable: true, mode: "grab" } },
        modes: { grab: { distance: 200, line_linked: { opacity: 0.9 } } }
    },
    retina_detect: true
});

// Typing tên
new Typed('.typing-name', {
    strings: ['Xin Chào', 'Tôi Là Tuấn Duy'],
    typeSpeed: 70,
    backSpeed: 40,
    loop: true
});

// AOS
AOS.init({ duration: 1200, once: false });

// Timeline line fill đúng chấm + CHỈ TĂNG KHÔNG GIẢM khi scroll lên
const progressLine = document.getElementById('progressLine');
const timelineItems = document.querySelectorAll('.timeline-item');

if (progressLine && timelineItems.length > 0) {
    let maxReachedPercent = 0; // Biến lưu % cao nhất đã đạt

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const position = parseInt(entry.target.getAttribute('data-position'));
                const percent = ((position + 1) / timelineItems.length) * 100;

                if (percent > maxReachedPercent) {
                    maxReachedPercent = percent;
                    progressLine.style.height = maxReachedPercent + '%';
                }
            }
        });
    }, { threshold: 0.6, rootMargin: '0px 0px -50px 0px' });

    timelineItems.forEach(item => observer.observe(item));

    // Fallback scroll để đảm bảo mượt (và vẫn chỉ tăng)
    window.addEventListener('scroll', () => {
        let currentMax = 0;
        timelineItems.forEach(item => {
            const rect = item.getBoundingClientRect();
            const itemVisible = rect.top < window.innerHeight * 0.7 && rect.bottom > 0;
            if (itemVisible) {
                const position = parseInt(item.getAttribute('data-position'));
                const percent = ((position + 1) / timelineItems.length) * 100;
                if (percent > currentMax) currentMax = percent;
            }
        });

        if (currentMax > maxReachedPercent) {
            maxReachedPercent = currentMax;
            progressLine.style.height = maxReachedPercent + '%';
        }
    });
}
// Stats counter animate khi scroll vào view
const counters = document.querySelectorAll('.counter');
const counterObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;
            const target = parseInt(counter.getAttribute('data-target'));
            const increment = target / 200;
            let current = 0;
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    counter.textContent = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    counter.textContent = Math.floor(current).toLocaleString();
                }
            }, 10);
        }
    });
}, { threshold: 0.5 });

counters.forEach(counter => counterObserver.observe(counter));
