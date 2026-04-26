// ===== Preloader =====
window.addEventListener('load', () => {
    setTimeout(() => {
        const loader = document.getElementById('loader');
        if (loader) {
            loader.classList.add('fade-out');
            document.body.classList.remove('loading');
        }
    }, 1500); // Matches the loader bar animation time
});

// ===== Animated Background Canvas =====
const canvas = document.getElementById('bg-canvas');
const ctx = canvas.getContext('2d');
let particles = [];
let mouse = { x: 0, y: 0 };

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
let docHeight = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, window.innerHeight);
let shootingStars = [];

class Star {
    constructor() {
        this.reset();
        this.y = Math.random() * canvas.height;
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.z = Math.random() * 5 + 1; // Depth layer
        this.size = (1.5 / this.z) + 0.5;
        this.opacity = Math.random() * 0.5 + 0.3;
        this.twinkleSpeed = Math.random() * 0.05 + 0.01;
        this.twinkleFactor = 0;
    }
    update() {
        this.twinkleFactor += this.twinkleSpeed;
    }
    draw() {
        // Parallax scroll effect
        let scrollY = window.scrollY * (0.2 / this.z);
        let screenY = (this.y - scrollY) % canvas.height;
        if (screenY < 0) screenY += canvas.height;

        let alpha = this.opacity + Math.sin(this.twinkleFactor) * 0.2;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(this.x, screenY, this.size, 0, Math.PI * 2);
        ctx.fill();
        
        // Add subtle glow to closer stars
        if (this.z < 2) {
            ctx.shadowBlur = 4;
            ctx.shadowColor = 'white';
        } else {
            ctx.shadowBlur = 0;
        }
    }
}

class ShootingStar {
    constructor() {
        this.reset();
    }
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height * 0.5;
        this.length = Math.random() * 80 + 50;
        this.speed = Math.random() * 10 + 15;
        this.angle = Math.PI / 4 + (Math.random() - 0.5) * 0.2;
        this.active = false;
        this.wait = Math.random() * 500;
    }
    update() {
        if (!this.active) {
            this.wait--;
            if (this.wait <= 0) this.active = true;
            return;
        }
        this.x += Math.cos(this.angle) * this.speed;
        this.y += Math.sin(this.angle) * this.speed;
        if (this.x > canvas.width || this.y > canvas.height) this.reset();
    }
    draw() {
        if (!this.active) return;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.5)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(this.x, this.y);
        ctx.lineTo(this.x - Math.cos(this.angle) * this.length, this.y - Math.sin(this.angle) * this.length);
        ctx.stroke();
    }
}

function initSpace() {
    particles = [];
    shootingStars = [];
    const count = 300;
    for (let i = 0; i < count; i++) {
        particles.push(new Star());
    }
    for (let i = 0; i < 3; i++) {
        shootingStars.push(new ShootingStar());
    }
}
initSpace();

window.addEventListener('resize', () => {
    resizeCanvas();
    initSpace();
});

function animateCanvas() {
    // Clear the canvas completely for crisp stars
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw all stars (culling handles off-screen ones)
    particles.forEach(p => { 
        p.update(); 
        p.draw(); 
    });

    shootingStars.forEach(s => {
        s.update();
        s.draw();
    });
    
    requestAnimationFrame(animateCanvas);
}
animateCanvas();

// ===== Navbar Scroll Effect =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== Mobile Nav Toggle =====
const navToggle = document.getElementById('nav-toggle');
const navLinks = document.getElementById('nav-links');
navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
navLinks.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => navLinks.classList.remove('open'));
});

// ===== Active Nav Link on Scroll =====
const sections = document.querySelectorAll('.section');
const navLinkEls = document.querySelectorAll('.nav-link');
const observerNav = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const id = entry.target.id;
            navLinkEls.forEach(l => l.classList.toggle('active', l.dataset.section === id));
        }
    });
}, { threshold: 0.3 });
sections.forEach(s => observerNav.observe(s));

// ===== Scroll Reveal Animations =====
const revealEls = document.querySelectorAll(
    '.section-container, .about-grid, .skills-grid, .timeline-item, .projects-grid, .contact-grid, .artworks-grid, .blog-card, .resume-paper'
);
const observerReveal = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
            observerReveal.unobserve(entry.target);
        }
    });
}, { threshold: 0.1 });
revealEls.forEach(el => observerReveal.observe(el));

// ===== Hero Animate-In =====
window.addEventListener('DOMContentLoaded', () => {
    document.querySelectorAll('.animate-in').forEach((el, i) => {
        setTimeout(() => el.classList.add('visible'), 200 + i * 150);
    });
});

// ===== Skill Bar Animation =====
const skillBars = document.querySelectorAll('.skill-progress');
const observerSkills = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animated');
            observerSkills.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });
skillBars.forEach(bar => observerSkills.observe(bar));

// ===== Contact Form =====
const form = document.getElementById('contact-form');
form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = document.getElementById('submit-btn');
    btn.innerHTML = '<span>Message Sent! ✓</span>';
    btn.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';
    setTimeout(() => {
        btn.innerHTML = '<span>Send Message</span><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>';
        btn.style.background = '';
        form.reset();
    }, 3000);
});

// ===== Smooth Scroll for all anchor links =====
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const target = document.querySelector(a.getAttribute('href'));
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== Art Modal Logic =====
const modal = document.getElementById('art-modal');
const modalImg = document.getElementById('modal-img');
const captionText = document.getElementById('modal-caption');
const closeModal = document.querySelector('.close-modal');

document.querySelectorAll('.art-card').forEach(card => {
    card.style.cursor = 'pointer'; // Make it clear it's clickable
    card.addEventListener('click', () => {
        const img = card.querySelector('img');
        const title = card.querySelector('.art-title').innerText;
        modal.style.display = "block";
        modalImg.src = img.src;
        captionText.innerHTML = title;
        document.body.style.overflow = 'hidden'; // Prevent scroll while open
    });
});

if (closeModal) {
    closeModal.onclick = () => {
        modal.style.display = "none";
        document.body.style.overflow = 'auto';
    }
}

if (modal) {
    window.onclick = (event) => {
        if (event.target == modal) {
            modal.style.display = "none";
            document.body.style.overflow = 'auto';
        }
    }
}

// ===== Artwork Scroll Buttons =====
const artPrev = document.getElementById('art-prev');
const artNext = document.getElementById('art-next');
const artGrid = document.querySelector('.artworks-grid');

if (artPrev && artNext && artGrid) {
    artPrev.addEventListener('click', () => {
        artGrid.scrollBy({ left: -400, behavior: 'smooth' });
    });
    artNext.addEventListener('click', () => {
        artGrid.scrollBy({ left: 400, behavior: 'smooth' });
    });
}
