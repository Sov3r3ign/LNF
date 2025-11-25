// =====================================
// LNF EVENTS - COMPLETE WEBSITE SCRIPT
// =====================================

// Hero Video Optimization
const heroVideo = document.querySelector('.hero-video');

if (heroVideo) {
    // Pause video on mobile to save bandwidth
    if (window.innerWidth < 768) {
        heroVideo.pause();
        heroVideo.style.display = 'none';
    }
    
    // Video error handling
    heroVideo.addEventListener('error', function() {
        console.log('Video failed to load');
        this.style.display = 'none';
    });
    
    // Ensure video plays on load
    heroVideo.addEventListener('canplay', function() {
        this.play().catch(err => console.log('Autoplay blocked'));
    });
}

// Mobile Menu Toggle
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navMenu = document.getElementById('navMenu');
let menuOpen = false;

mobileMenuBtn.addEventListener('click', () => {
    menuOpen = !menuOpen;
    
    if (menuOpen) {
        navMenu.style.display = 'flex';
        navMenu.style.flexDirection = 'column';
        navMenu.style.position = 'absolute';
        navMenu.style.top = '70px';
        navMenu.style.left = '0';
        navMenu.style.right = '0';
        navMenu.style.background = '#2C2C2C';
        navMenu.style.padding = '2rem';
        navMenu.style.gap = '1.5rem';
        navMenu.style.boxShadow = '0 4px 20px rgba(0,0,0,0.3)';
        mobileMenuBtn.setAttribute('aria-expanded', 'true');
    } else {
        navMenu.style.display = 'none';
        mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
});

// Smooth Scrolling & Active Nav Links
const navLinks = document.querySelectorAll('.nav-link');
const sections = document.querySelectorAll('section[id]');

navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70;
            
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
            
            // Update active state
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            // Close mobile menu
            if (menuOpen) {
                navMenu.style.display = 'none';
                menuOpen = false;
                mobileMenuBtn.setAttribute('aria-expanded', 'false');
            }
        }
    });
});

// Update active nav link on scroll
window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (scrollY >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Navbar Background Change on Scroll
const navbar = document.getElementById('navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 100) {
        navbar.style.background = 'rgba(44, 44, 44, 0.98)';
    } else {
        navbar.style.background = 'rgba(44, 44, 44, 0.95)';
    }
    
    lastScroll = currentScroll;
});

// Gallery Item Click Handler (for video play)
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', function() {
        if (this.classList.contains('video-item')) {
            alert('Video player would open here. Integrate with your video hosting platform (YouTube, Vimeo, or custom player).');
        }
    });
});

// Service Item Hover Effects
const serviceItems = document.querySelectorAll('.service-item');

serviceItems.forEach(item => {
    const serviceImage = item.querySelector('.service-image');
    
    item.addEventListener('mouseenter', function() {
        if (serviceImage) {
            serviceImage.style.transform = 'scale(1.05)';
            serviceImage.style.transition = 'transform 0.5s ease';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        if (serviceImage) {
            serviceImage.style.transform = 'scale(1)';
        }
    });
});

// Form File Upload Display
const fileUpload = document.getElementById('cv-upload');
const fileLabel = document.querySelector('.file-upload-label');

if (fileUpload && fileLabel) {
    fileUpload.addEventListener('change', function() {
        if (this.files && this.files[0]) {
            const fileName = this.files[0].name;
            fileLabel.textContent = `📎 ${fileName}`;
            fileLabel.style.background = 'rgba(255, 200, 87, 0.3)';
            fileLabel.style.borderColor = 'var(--gold)';
        }
    });
}

// Scroll Reveal Animation
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Apply animation to elements
document.addEventListener('DOMContentLoaded', () => {
    const animateElements = document.querySelectorAll(
        '.service-item, .gallery-item, .testimonial-card, .stat-card, .contact-method'
    );
    
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// Stats Counter Animation
const animateCounter = (element, target, duration = 2000) => {
    let start = 0;
    const increment = target / (duration / 16);
    
    const updateCounter = () => {
        start += increment;
        if (start < target) {
            if (element.textContent.includes('★')) {
                element.textContent = start.toFixed(1) + '★';
            } else {
                element.textContent = Math.floor(start) + '+';
            }
            requestAnimationFrame(updateCounter);
        } else {
            if (element.textContent.includes('★')) {
                element.textContent = target.toFixed(1) + '★';
            } else {
                element.textContent = target + '+';
            }
        }
    };
    
    updateCounter();
};

// Animate stats when visible
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
            const statNumbers = entry.target.querySelectorAll('.stat-number');
            statNumbers.forEach(stat => {
                const text = stat.textContent;
                if (text.includes('★')) {
                    animateCounter(stat, 5.0);
                } else {
                    const number = parseInt(text.replace(/\D/g, ''));
                    animateCounter(stat, number);
                }
            });
            entry.target.classList.add('animated');
        }
    });
}, { threshold: 0.5 });

// Observe all stat containers
document.querySelectorAll('.stat-card, .overall-rating').forEach(stat => {
    statsObserver.observe(stat);
});

// Form Input Focus Effects
const formInputs = document.querySelectorAll('.form-input');

formInputs.forEach(input => {
    input.addEventListener('focus', function() {
        this.style.transform = 'scale(1.02)';
        this.style.borderColor = 'var(--gold)';
    });
    
    input.addEventListener('blur', function() {
        this.style.transform = 'scale(1)';
    });
});

// Parallax Effect for Hero Video
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const heroVideoContainer = document.querySelector('.hero-video-container');
    
    if (heroVideoContainer && scrolled < window.innerHeight) {
        heroVideoContainer.style.transform = `translateY(${scrolled * 0.3}px)`;
    }
});

// Window Resize Handler
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 968) {
            navMenu.style.display = 'flex';
            navMenu.style.position = 'static';
            navMenu.style.flexDirection = 'row';
            navMenu.style.padding = '0';
            navMenu.style.background = 'transparent';
            menuOpen = false;
            mobileMenuBtn.setAttribute('aria-expanded', 'false');
        } else {
            navMenu.style.display = 'none';
        }
    }, 250);
});

// Testimonial Card Hover Animation
const testimonialCards = document.querySelectorAll('.testimonial-card');

testimonialCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
        this.style.boxShadow = '0 15px 40px rgba(255, 200, 87, 0.3)';
    });
    
    card.addEventListener('mouseleave', function() {
        this.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
    });
});

// Gallery Item Hover Effects
galleryItems.forEach(item => {
    const caption = item.querySelector('.gallery-caption');
    
    item.addEventListener('mouseenter', function() {
        if (caption) {
            caption.style.opacity = '1';
        }
    });
    
    item.addEventListener('mouseleave', function() {
        if (caption) {
            caption.style.opacity = '0';
        }
    });
});

// Social Icons Animation
const socialIcons = document.querySelectorAll('.social-icon');

socialIcons.forEach(icon => {
    icon.addEventListener('mouseenter', function() {
        this.style.transform = 'scale(1.2) rotate(5deg)';
    });
    
    icon.addEventListener('mouseleave', function() {
        this.style.transform = 'scale(1) rotate(0deg)';
    });
});

// Button Click Effects
document.querySelectorAll('.btn-service, .btn-primary, .btn-hero').forEach(btn => {
    btn.addEventListener('click', function(e) {
        // Create ripple effect
        const ripple = document.createElement('span');
        ripple.style.position = 'absolute';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.6)';
        ripple.style.width = '100px';
        ripple.style.height = '100px';
        ripple.style.transform = 'scale(0)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        
        const rect = this.getBoundingClientRect();
        ripple.style.left = (e.clientX - rect.left - 50) + 'px';
        ripple.style.top = (e.clientY - rect.top - 50) + 'px';
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes dynamically
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

console.log('LNF Events Website Loaded Successfully! 🎉');