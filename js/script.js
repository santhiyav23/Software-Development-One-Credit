/* ==========================================
   PORTFOLIO WEBSITE SCRIPTS
   ========================================== */

// ==========================================
// 1. CANVAS ANIMATION (AI-Generated Graphics)
// ==========================================

function initializeCanvasAnimation() {
    const canvas = document.getElementById('canvas-animation');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;

    let animationFrameId;
    const particles = [];
    const particleCount = 50;

    // Create particles
    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 2,
            vy: (Math.random() - 0.5) * 2,
            radius: Math.random() * 3 + 1,
            color: `hsl(${240 + Math.random() * 60}, ${70 + Math.random() * 30}%, ${60 + Math.random() * 20}%)`,
            opacity: Math.random() * 0.5 + 0.3,
        });
    }
    
    // Store particles on canvas for theme updates
    canvas.__particles = particles;

    function drawParticles() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        particles.forEach((particle, index) => {
            // Update position
            particle.x += particle.vx;
            particle.y += particle.vy;

            // Bounce off walls
            if (particle.x - particle.radius < 0 || particle.x + particle.radius > canvas.width) {
                particle.vx *= -1;
                particle.x = Math.max(particle.radius, Math.min(canvas.width - particle.radius, particle.x));
            }
            if (particle.y - particle.radius < 0 || particle.y + particle.radius > canvas.height) {
                particle.vy *= -1;
                particle.y = Math.max(particle.radius, Math.min(canvas.height - particle.radius, particle.y));
            }

            // Draw particle
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.opacity;
            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
            ctx.fill();
            ctx.globalAlpha = 1;

            // Draw connections
            for (let j = index + 1; j < particles.length; j++) {
                const dx = particles[j].x - particle.x;
                const dy = particles[j].y - particle.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 150) {
                    ctx.strokeStyle = `rgba(99, 102, 241, ${0.2 * (1 - distance / 150)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particle.x, particle.y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        });

        animationFrameId = requestAnimationFrame(drawParticles);
    }

    drawParticles();

    // Resize canvas on window resize
    window.addEventListener('resize', () => {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    });

    return () => cancelAnimationFrame(animationFrameId);
}

// ==========================================
// 2. NAVIGATION & SCROLL EFFECTS
// ==========================================

function initializeNavigation() {
    const navbar = document.getElementById('navbar');
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Navbar background on scroll
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Hamburger menu toggle
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });
    }

    // Close menu when nav link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger?.classList.remove('active');
            navMenu?.classList.remove('active');
        });
    });

    // Smooth scroll for nav links
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            if (href.startsWith('#')) {
                e.preventDefault();
                const target = document.querySelector(href);
                if (target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });
}

// ==========================================
// MODALS & POPUPS HANDLING
// ==========================================

function initializeModals() {
    // Resume Modal
    const resumeModal = document.getElementById('resumeModal');
    const downloadResumeBtn = document.getElementById('downloadResumeBtn');
    const heroResumeBtn = document.getElementById('heroResumeBtn');
    const closeResumeModal = document.getElementById('closeResumeModal');

    // Open resume modal
    if (downloadResumeBtn) {
        downloadResumeBtn.addEventListener('click', () => {
            resumeModal.classList.add('active');
        });
    }

    if (heroResumeBtn) {
        heroResumeBtn.addEventListener('click', () => {
            resumeModal.classList.add('active');
        });
    }

    // Close resume modal
    if (closeResumeModal) {
        closeResumeModal.addEventListener('click', () => {
            resumeModal.classList.remove('active');
        });
    }

    // Click outside modal to close
    window.addEventListener('click', (e) => {
        if (e.target === resumeModal) {
            resumeModal.classList.remove('active');
        }
    });

    // Project modals
    const projectModals = ['hospitalModal', 'ecommerceModal', 'taskmanagerModal'];
    const viewProjectBtns = document.querySelectorAll('.view-project-btn');

    viewProjectBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            const projectId = btn.getAttribute('data-project');
            
            let modalId;
            switch(projectId) {
                case 'hospital':
                    modalId = 'hospitalModal';
                    break;
                case 'ecommerce':
                    modalId = 'ecommerceModal';
                    break;
                case 'taskmanager':
                    modalId = 'taskmanagerModal';
                    break;
            }

            if (modalId) {
                const modal = document.getElementById(modalId);
                if (modal) {
                    modal.classList.add('active');
                }
            }
        });
    });

    // Close project modals
    const closeButtons = document.querySelectorAll('.close');
    const modalCloseButtons = document.querySelectorAll('.modal-close');

    closeButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    modalCloseButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const modal = btn.closest('.modal');
            if (modal) {
                modal.classList.remove('active');
            }
        });
    });

    // Close modals by clicking outside
    window.addEventListener('click', (e) => {
        if (e.target.classList.contains('modal')) {
            e.target.classList.remove('active');
        }
    });

    // Close with Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            document.querySelectorAll('.modal.active').forEach(modal => {
                modal.classList.remove('active');
            });
        }
    });
}

// ==========================================
// 3. SKILL BARS ANIMATION
// ==========================================

function initializeSkillBars() {
    const skillBars = document.querySelectorAll('.skill-progress');
    const options = {
        threshold: 0.5,
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const percentage = entry.target.getAttribute('data-percentage');
                entry.target.style.width = percentage + '%';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    skillBars.forEach(bar => {
        observer.observe(bar);
    });
}

// ==========================================
// 4. SCROLL REVEAL ANIMATIONS
// ==========================================

function initializeScrollReveal() {
    const elements = document.querySelectorAll('.education-item, .timeline-item, .project-card, .certification-card');
    const options = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
                observer.unobserve(entry.target);
            }
        });
    }, options);

    elements.forEach(element => {
        element.style.opacity = '0';
        observer.observe(element);
    });
}

// ==========================================
// 5. CONTACT FORM HANDLING
// ==========================================

function initializeContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Get form values
        const name = form.querySelector('input[name="name"]').value;
        const email = form.querySelector('input[name="email"]').value;
        const message = form.querySelector('textarea[name="message"]').value;

        // Validate
        if (!name || !email || !message) {
            showNotification('Please fill in all fields!', 'error');
            return;
        }

        // Validate email
        if (!isValidEmail(email)) {
            showNotification('Please enter a valid email address!', 'error');
            return;
        }

        // Here you would typically send data to a backend
        // For now, we'll just show a success message
        console.log('Form submitted:', { name, email, message });
        
        // Create mailto link as fallback
        const mailtoLink = `mailto:santhiya191@gmail.com?subject=Contact from ${encodeURIComponent(name)}&body=${encodeURIComponent(`From: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;
        
        // Show success message
        showNotification('Message sent successfully! Redirecting to email client...', 'success');
        
        // Open email client after short delay
        setTimeout(() => {
            window.location.href = mailtoLink;
        }, 1500);

        // Reset form
        form.reset();
    });
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function showNotification(message, type) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#10b981' : '#ef4444'};
        color: white;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInDown 0.3s ease-out;
        font-weight: 500;
        max-width: 400px;
    `;

    document.body.appendChild(notification);

    // Remove notification after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideInUp 0.3s ease-out forwards';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// ==========================================
// 6. TEXT ANIMATION ON LOAD
// ==========================================

function initializeTextAnimation() {
    const heroTitle = document.querySelector('.hero-title');
    if (!heroTitle) return;

    const text = heroTitle.textContent;
    heroTitle.textContent = '';

    let index = 0;
    const speed = 50; // milliseconds per character

    function typeText() {
        if (index < text.length) {
            heroTitle.textContent += text[index];
            index++;
            setTimeout(typeText, speed);
        }
    }

    // Start animation after page load
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', typeText);
    } else {
        typeText();
    }
}

// ==========================================
// 7. DARK MODE / THEME TOGGLE (Optional)
// ==========================================

function initializeThemeToggle() {
    // Check for saved theme preference or default to light
    const currentTheme = localStorage.getItem('theme') || 'light';
    
    // You can add theme toggle functionality here if desired
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
    }
}

// ==========================================
// 8. PARALLAX SCROLL EFFECT
// ==========================================

function initializeParallax() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    
    window.addEventListener('scroll', () => {
        parallaxElements.forEach(element => {
            const scrollPosition = window.pageYOffset;
            const elementOffset = element.offsetTop;
            const distance = scrollPosition - elementOffset;
            
            if (Math.abs(distance) < window.innerHeight) {
                element.style.transform = `translateY(${distance * 0.5}px)`;
            }
        });
    });
}

// ==========================================
// 9. STATS COUNTER ANIMATION
// ==========================================

function initializeCounterAnimation() {
    const counters = document.querySelectorAll('[data-count]');
    const options = {
        threshold: 0.5
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const count = parseInt(target.getAttribute('data-count'));
                animateCounter(target, count);
                observer.unobserve(target);
            }
        });
    }, options);

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, targetCount) {
    let currentCount = 0;
    const increment = Math.ceil(targetCount / 50);
    
    const counter = setInterval(() => {
        currentCount += increment;
        if (currentCount >= targetCount) {
            element.textContent = targetCount;
            clearInterval(counter);
        } else {
            element.textContent = currentCount;
        }
    }, 30);
}

// ==========================================
// 10. KEYBOARD NAVIGATION
// ==========================================

function initializeKeyboardNavigation() {
    document.addEventListener('keydown', (e) => {
        // Press 'h' to go to home
        if (e.key === 'h' && !isInputActive()) {
            document.querySelector('#home')?.scrollIntoView({ behavior: 'smooth' });
        }
        // Press 'c' to go to contact
        if (e.key === 'c' && !isInputActive()) {
            document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' });
        }
    });
}

function isInputActive() {
    return document.activeElement.tagName === 'INPUT' || 
           document.activeElement.tagName === 'TEXTAREA';
}

// ==========================================
// 11. THEME TOGGLE FUNCTIONALITY
// ==========================================

function initializeThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    if (!themeToggle) return;

    const themes = ['light', 'dark', 'colorful'];
    const themeIcons = ['🌙', '☀️', '🌈'];
    let currentThemeIndex = 0;

    // Load saved theme from localStorage
    const savedTheme = localStorage.getItem('portfolio-theme');
    if (savedTheme && themes.includes(savedTheme)) {
        currentThemeIndex = themes.indexOf(savedTheme);
        applyTheme(savedTheme);
    } else {
        // Default to light theme
        applyTheme('light');
    }

    // Update button icon
    themeToggle.textContent = themeIcons[currentThemeIndex];

    // Toggle theme on click
    themeToggle.addEventListener('click', () => {
        currentThemeIndex = (currentThemeIndex + 1) % themes.length;
        const newTheme = themes[currentThemeIndex];
        
        applyTheme(newTheme);
        themeToggle.textContent = themeIcons[currentThemeIndex];
        
        // Save to localStorage
        localStorage.setItem('portfolio-theme', newTheme);
        
        // Add click animation
        themeToggle.style.transform = 'scale(0.9)';
        setTimeout(() => {
            themeToggle.style.transform = 'scale(1)';
        }, 150);
    });
}

function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    
    // Update canvas particles color for theme
    updateCanvasTheme(theme);
}

function updateCanvasTheme(theme) {
    const canvas = document.getElementById('canvas-animation');
    if (!canvas) return;
    
    // Update particle colors based on theme
    const particles = canvas.__particles || [];
    particles.forEach(particle => {
        switch(theme) {
            case 'dark':
                particle.color = `hsl(${220 + Math.random() * 40}, ${80 + Math.random() * 20}%, ${70 + Math.random() * 20}%)`;
                break;
            case 'colorful':
                particle.color = `hsl(${Math.random() * 360}, ${80 + Math.random() * 20}%, ${60 + Math.random() * 20}%)`;
                break;
            default: // light
                particle.color = `hsl(${240 + Math.random() * 60}, ${70 + Math.random() * 30}%, ${60 + Math.random() * 20}%)`;
                break;
        }
    });
}

// ==========================================
// 12. INITIALIZE ALL ON DOM READY
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize all features
    initializeModals();
    initializeCanvasAnimation();
    initializeNavigation();
    initializeSkillBars();
    initializeScrollReveal();
    initializeContactForm();
    initializeTextAnimation();
    initializeThemeToggle();
    initializeParallax();
    initializeCounterAnimation();
    initializeKeyboardNavigation();

    console.log('Portfolio website initialized successfully!');
});

// ==========================================
// 12. SMOOTH SCROLL POLYFILL
// ==========================================

if (!('scrollBehavior' in document.documentElement.style)) {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
}

// ==========================================
// 13. PERFORMANCE OPTIMIZATION
// ==========================================

// Debounce function for resize events
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Lazy load images
if ('IntersectionObserver' in window) {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                observer.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// ==========================================
// 14. MOBILE MENU ENHANCEMENTS
// ==========================================

function enhanceMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            const hamburger = document.querySelector('.hamburger');
            const isClickInsideMenu = navMenu.contains(e.target);
            const isClickOnHamburger = hamburger?.contains(e.target);
            
            if (!isClickInsideMenu && !isClickOnHamburger && navMenu.classList.contains('active')) {
                hamburger?.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

document.addEventListener('DOMContentLoaded', enhanceMobileMenu);

// ==========================================
// 15. ANALYTICS PLACEHOLDER
// ==========================================

// Add functions to track user interactions (for analytics)
function trackEvent(category, action, label) {
    console.log(`Event tracked: ${category} - ${action} - ${label}`);
    
    // If you add Google Analytics or another analytics service:
    // gtag('event', action, {
    //     'event_category': category,
    //     'event_label': label
    // });
}

// Track skill section views
const skillsSection = document.querySelector('#skills');
if (skillsSection) {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                trackEvent('engagement', 'skills_section_viewed', 'skills section');
                observer.unobserve(entry.target);
            }
        });
    });
    observer.observe(skillsSection);
}

// ==========================================
// END OF SCRIPT
// ==========================================
