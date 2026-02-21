// Particle Background
const canvas = document.getElementById('bg-particles');
const ctx = canvas.getContext('2d');
let particles = [];

function init() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    particles = [];
    for (let i = 0; i < 150; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 2,
            speed: Math.random() * 0.5,
            opacity: Math.random()
        });
    }
}

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach(p => {
        ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();

        p.y -= p.speed;
        if (p.y < 0) p.y = canvas.height;
    });
    requestAnimationFrame(animate);
}

window.addEventListener('resize', init);
init();
animate();

// Cursor Logic
const cursor = document.querySelector('.cursor');
const follower = document.querySelector('.cursor-follower');

document.addEventListener('mousemove', (e) => {
    cursor.style.left = e.clientX + 'px';
    cursor.style.top = e.clientY + 'px';

    setTimeout(() => {
        follower.style.left = e.clientX + 6 + 'px';
        follower.style.top = e.clientY + 6 + 'px';
    }, 50);
});

document.querySelectorAll('a, button, input, select, .card').forEach(el => {
    el.addEventListener('mouseenter', () => {
        cursor.style.transform = 'scale(2)';
        cursor.style.background = 'rgba(0, 242, 255, 0.1)';
    });
    el.addEventListener('mouseleave', () => {
        cursor.style.transform = 'scale(1)';
        cursor.style.background = 'transparent';
    });
});

// Scroll Progress & Nav Change
const nav = document.getElementById('main-nav');
const progressBar = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    progressBar.style.width = scrolled + "%";

    if (winScroll > 50) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
});

// Reveal animations
function reveal() {
    var reveals = document.querySelectorAll(".reveal");
    for (var i = 0; i < reveals.length; i++) {
        var windowHeight = window.innerHeight;
        var elementTop = reveals[i].getBoundingClientRect().top;
        var elementVisible = 150;
        if (elementTop < windowHeight - elementVisible) {
            reveals[i].classList.add("active");
        }
    }
}
window.addEventListener("scroll", reveal);
reveal(); // Run once in case elements are already visible

// Form Handling
const launchForm = document.getElementById('launch-form');
const feedback = document.getElementById('form-feedback');

if (launchForm) {
    launchForm.addEventListener('submit', (e) => {
        e.preventDefault();
        feedback.style.display = 'block';
        launchForm.querySelector('button').disabled = true;
        launchForm.querySelector('button').innerText = 'Sequence Initiated...';

        // Reset form visual but keep feedback
        setTimeout(() => {
            launchForm.reset();
        }, 1000);
    });
}

// Active link highlighting
const navLinks = document.querySelectorAll('.nav-links a');
window.addEventListener('scroll', () => {
    let current = '';
    document.querySelectorAll('section').forEach(section => {
        const sectionTop = section.offsetTop;
        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(a => {
        a.classList.remove('active');
        if (a.getAttribute('href').includes(current)) {
            a.style.color = 'var(--primary)';
            a.style.textShadow = 'var(--text-glow)';
        } else {
            a.style.color = 'white';
            a.style.textShadow = 'none';
        }
    });
});

// Flight Simulator Logic
const simCanvas = document.getElementById('sim-canvas');
const sCtx = simCanvas.getContext('2d');
const speedEl = document.getElementById('sim-speed');
const altEl = document.getElementById('sim-alt');

let ship = {
    x: 0, y: 0,
    vx: 0, vy: 0,
    angle: -Math.PI / 2,
    size: 20,
    throttle: false,
    left: false, right: false
};

function initSim() {
    simCanvas.width = simCanvas.offsetWidth;
    simCanvas.height = simCanvas.offsetHeight;
    ship.x = simCanvas.width / 2;
    ship.y = simCanvas.height / 2;
}

window.addEventListener('resize', initSim);
initSim();

window.addEventListener('keydown', (e) => {
    if (['w', 'ArrowUp'].includes(e.key)) ship.throttle = true;
    if (['a', 'ArrowLeft'].includes(e.key)) ship.left = true;
    if (['d', 'ArrowRight'].includes(e.key)) ship.right = true;
});

window.addEventListener('keyup', (e) => {
    if (['w', 'ArrowUp'].includes(e.key)) ship.throttle = false;
    if (['a', 'ArrowLeft'].includes(e.key)) ship.left = false;
    if (['d', 'ArrowRight'].includes(e.key)) ship.right = false;
});

function updateSim() {
    if (ship.throttle) {
        ship.vx += Math.cos(ship.angle) * 0.2;
        ship.vy += Math.sin(ship.angle) * 0.2;
    }
    if (ship.left) ship.angle -= 0.05;
    if (ship.right) ship.angle += 0.05;

    // Friction
    ship.vx *= 0.98;
    ship.vy *= 0.98;

    ship.x += ship.vx;
    ship.y += ship.vy;

    // Boundaries
    if (ship.x < 0) ship.x = simCanvas.width;
    if (ship.x > simCanvas.width) ship.x = 0;
    if (ship.y < 0) ship.y = simCanvas.height;
    if (ship.y > simCanvas.height) ship.y = 0;

    // Stats
    speedEl.innerText = Math.floor(Math.sqrt(ship.vx ** 2 + ship.vy ** 2) * 100);
    altEl.innerText = Math.floor(ship.y);
}

function drawSim() {
    sCtx.fillStyle = '#000';
    sCtx.fillRect(0, 0, simCanvas.width, simCanvas.height);

    // Draw Ship (Triangle)
    sCtx.save();
    sCtx.translate(ship.x, ship.y);
    sCtx.rotate(ship.angle);

    sCtx.strokeStyle = '#00f2ff';
    sCtx.lineWidth = 2;
    sCtx.beginPath();
    sCtx.moveTo(20, 0);
    sCtx.lineTo(-10, -10);
    sCtx.lineTo(-10, 10);
    sCtx.closePath();
    sCtx.stroke();

    if (ship.throttle) {
        sCtx.fillStyle = '#b400ff';
        sCtx.beginPath();
        sCtx.moveTo(-10, 0);
        sCtx.lineTo(-20, 0);
        sCtx.stroke();
    }
    sCtx.restore();

    updateSim();
    requestAnimationFrame(drawSim);
}
drawSim();

// Marketplace Logic
let balance = 500000;
const balanceEl = document.getElementById('balance');

document.querySelectorAll('.buy-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        const card = btn.closest('.market-card');
        const price = parseInt(card.dataset.price);
        const name = card.dataset.name;

        if (balance >= price) {
            balance -= price;
            balanceEl.innerText = balance.toLocaleString();
            btn.innerText = 'Owned';
            btn.disabled = true;
            btn.style.borderColor = '#444';
            btn.style.color = '#888';

            // Visual feedback
            const notification = document.createElement('div');
            notification.style.cssText = `
                position: fixed; bottom: 20px; left: 50%; transform: translateX(-50%);
                background: var(--nav-bg); border: 1px solid var(--primary);
                padding: 15px 30px; border-radius: 10px; z-index: 10002;
                font-family: Orbitron; color: var(--primary);
                animation: fadeInOut 3s forwards;
            `;
            notification.innerHTML = `🚀 Successfully Acquired: ${name}`;
            document.body.appendChild(notification);
            setTimeout(() => notification.remove(), 3000);
        } else {
            alert('Insufficient Chrono Credits (CC)!');
        }
    });
});

const style = document.createElement('style');
style.innerHTML = `@keyframes fadeInOut { 0% { opacity:0; } 10% { opacity:1; } 90% { opacity:1; } 100% { opacity:0; } }`;
document.head.appendChild(style);
