/**
 * Panduranga B P — Portfolio Website
 * JavaScript: Animations, Particles, Scroll Effects & Interactivity
 */

// ============================================
// Particle Background Animation (Canvas)
// ============================================
class ParticleSystem {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d');
    this.particles = [];
    this.connections = [];
    this.mouse = { x: null, y: null, radius: 150 };
    this.animationId = null;

    this.resize();
    this.init();
    this.animate();

    window.addEventListener('resize', () => this.resize());
    window.addEventListener('mousemove', (e) => {
      this.mouse.x = e.clientX;
      this.mouse.y = e.clientY;
    });
    window.addEventListener('mouseout', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });
  }

  resize() {
    this.canvas.width = window.innerWidth;
    this.canvas.height = window.innerHeight;
  }

  init() {
    this.particles = [];
    const numParticles = Math.min(Math.floor((this.canvas.width * this.canvas.height) / 15000), 80);
    
    for (let i = 0; i < numParticles; i++) {
      this.particles.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 0.5,
        opacity: Math.random() * 0.5 + 0.1,
        color: Math.random() > 0.5 ? '0, 212, 170' : '14, 165, 233'
      });
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    
    this.particles.forEach((p, i) => {
      // Update position
      p.x += p.vx;
      p.y += p.vy;

      // Bounce off edges
      if (p.x < 0 || p.x > this.canvas.width) p.vx *= -1;
      if (p.y < 0 || p.y > this.canvas.height) p.vy *= -1;

      // Mouse interaction
      if (this.mouse.x !== null && this.mouse.y !== null) {
        const dx = this.mouse.x - p.x;
        const dy = this.mouse.y - p.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          p.x -= dx * force * 0.02;
          p.y -= dy * force * 0.02;
        }
      }

      // Draw particle
      this.ctx.beginPath();
      this.ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(${p.color}, ${p.opacity})`;
      this.ctx.fill();

      // Draw connections
      for (let j = i + 1; j < this.particles.length; j++) {
        const p2 = this.particles[j];
        const dx = p.x - p2.x;
        const dy = p.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        
        if (dist < 150) {
          const opacity = (1 - dist / 150) * 0.15;
          this.ctx.beginPath();
          this.ctx.moveTo(p.x, p.y);
          this.ctx.lineTo(p2.x, p2.y);
          this.ctx.strokeStyle = `rgba(0, 212, 170, ${opacity})`;
          this.ctx.lineWidth = 0.5;
          this.ctx.stroke();
        }
      }
    });

    this.animationId = requestAnimationFrame(() => this.animate());
  }
}

// ============================================
// Scroll-Triggered Reveal Animations
// ============================================
class ScrollReveal {
  constructor() {
    this.elements = [];
    this.observer = null;
    this.init();
  }

  init() {
    this.elements = document.querySelectorAll('.reveal, .stagger-children, .experience__item');
    
    this.observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Don't unobserve to allow re-triggering if needed
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    this.elements.forEach(el => this.observer.observe(el));
  }
}

// ============================================
// Navbar Scroll Effect
// ============================================
class Navbar {
  constructor() {
    this.navbar = document.getElementById('navbar');
    this.links = document.querySelectorAll('.navbar__link');
    this.hamburger = document.getElementById('nav-hamburger');
    this.navLinks = document.getElementById('nav-links');
    this.overlay = document.getElementById('mobile-overlay');
    this.sections = document.querySelectorAll('section[id]');
    
    this.init();
  }

  init() {
    // Scroll effect
    window.addEventListener('scroll', () => this.onScroll());
    
    // Mobile menu
    this.hamburger.addEventListener('click', () => this.toggleMenu());
    this.overlay.addEventListener('click', () => this.closeMenu());
    
    // Close menu on link click
    this.navLinks.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => this.closeMenu());
    });

    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector(anchor.getAttribute('href'));
        if (target) {
          const navHeight = this.navbar.offsetHeight;
          const targetPosition = target.offsetTop - navHeight;
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }
      });
    });
  }

  onScroll() {
    // Add scrolled class
    if (window.scrollY > 50) {
      this.navbar.classList.add('scrolled');
    } else {
      this.navbar.classList.remove('scrolled');
    }

    // Update active link
    let current = '';
    this.sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 200) {
        current = section.getAttribute('id');
      }
    });

    this.links.forEach(link => {
      link.classList.remove('active');
      if (link.getAttribute('href') === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  toggleMenu() {
    this.hamburger.classList.toggle('active');
    this.navLinks.classList.toggle('open');
    this.overlay.classList.toggle('active');
    document.body.style.overflow = this.navLinks.classList.contains('open') ? 'hidden' : '';
  }

  closeMenu() {
    this.hamburger.classList.remove('active');
    this.navLinks.classList.remove('open');
    this.overlay.classList.remove('active');
    document.body.style.overflow = '';
  }
}

// ============================================
// Counter Animation
// ============================================
class CounterAnimation {
  constructor() {
    this.counters = document.querySelectorAll('.about__stat-value');
    this.animated = new Set();
    this.init();
  }

  init() {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && !this.animated.has(entry.target)) {
          this.animated.add(entry.target);
          this.animateCounter(entry.target);
        }
      });
    }, { threshold: 0.5 });

    this.counters.forEach(counter => observer.observe(counter));
  }

  animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const suffix = el.textContent.replace(/[0-9]/g, '');
    let current = 0;
    const increment = target / 40;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current) + suffix;
    }, 50);
  }
}

// ============================================
// Typing Effect for Hero
// ============================================
class TypingEffect {
  constructor(element, texts, speed = 100) {
    this.element = element;
    this.texts = texts;
    this.speed = speed;
    this.currentText = 0;
    this.currentChar = 0;
    this.isDeleting = false;
    this.type();
  }

  type() {
    const current = this.texts[this.currentText];
    
    if (this.isDeleting) {
      this.element.textContent = current.substring(0, this.currentChar - 1);
      this.currentChar--;
    } else {
      this.element.textContent = current.substring(0, this.currentChar + 1);
      this.currentChar++;
    }

    let typeSpeed = this.speed;

    if (!this.isDeleting && this.currentChar === current.length) {
      typeSpeed = 2000; // Pause at end
      this.isDeleting = true;
    } else if (this.isDeleting && this.currentChar === 0) {
      this.isDeleting = false;
      this.currentText = (this.currentText + 1) % this.texts.length;
      typeSpeed = 500;
    } else if (this.isDeleting) {
      typeSpeed = 50;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// ============================================
// Form Handler
// ============================================
class FormHandler {
  constructor() {
    this.form = document.getElementById('contact-form');
    if (this.form) {
      this.form.addEventListener('submit', (e) => this.handleSubmit(e));
    }
  }

  handleSubmit(e) {
    e.preventDefault();
    const btn = this.form.querySelector('button[type="submit"]');
    const originalText = btn.innerHTML;
    
    btn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
    btn.disabled = true;
    
    // Simulate sending (replace with actual form submission)
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-check"></i> Message Sent!';
      btn.style.background = 'linear-gradient(135deg, #10b981, #059669)';
      
      this.form.reset();
      
      setTimeout(() => {
        btn.innerHTML = originalText;
        btn.style.background = '';
        btn.disabled = false;
      }, 3000);
    }, 1500);
  }
}

// ============================================
// Tilt Effect on Cards
// ============================================
class TiltEffect {
  constructor() {
    this.cards = document.querySelectorAll('.project-card, .skills__category');
    this.init();
  }

  init() {
    this.cards.forEach(card => {
      card.addEventListener('mousemove', (e) => this.handleMove(e, card));
      card.addEventListener('mouseleave', (e) => this.handleLeave(e, card));
    });
  }

  handleMove(e, card) {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = (y - centerY) / 20;
    const rotateY = (centerX - x) / 20;
    
    card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  }

  handleLeave(e, card) {
    card.style.transform = '';
  }
}

// ============================================
// Magnetic Cursor Effect on Buttons
// ============================================
class MagneticButtons {
  constructor() {
    this.buttons = document.querySelectorAll('.btn--primary, .navbar__cta');
    this.init();
  }

  init() {
    this.buttons.forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
      });
      
      btn.addEventListener('mouseleave', () => {
        btn.style.transform = '';
      });
    });
  }
}

// ============================================
// Initialize Everything
// ============================================
document.addEventListener('DOMContentLoaded', () => {
  // Particle system
  const canvas = document.getElementById('bg-particles');
  if (canvas) {
    new ParticleSystem(canvas);
  }

  // Navbar
  new Navbar();

  // Scroll reveal animations
  new ScrollReveal();

  // Counter animation
  new CounterAnimation();

  // Form handler
  new FormHandler();

  // Tilt effect
  new TiltEffect();

  // Magnetic buttons
  new MagneticButtons();

  // Add loading animation
  document.body.style.opacity = '0';
  document.body.style.transition = 'opacity 0.5s ease';
  
  requestAnimationFrame(() => {
    document.body.style.opacity = '1';
  });

  console.log('%c🚀 Panduranga B P — Portfolio Website', 
    'color: #00d4aa; font-size: 16px; font-weight: bold;');
  console.log('%cBuilt with passion and precision.', 
    'color: #94a3b8; font-size: 12px;');
});

// Preload images for smooth experience
window.addEventListener('load', () => {
  const images = document.querySelectorAll('img[loading="lazy"]');
  images.forEach(img => {
    const src = img.getAttribute('src');
    if (src) {
      const preload = new Image();
      preload.src = src;
    }
  });
});
