/* ============================================
   AVRUPA MACERAM - JavaScript
   ============================================ */

// ============ PARTICLES ============
function createParticles() {
    const container = document.getElementById('particles');
    const colors = ['#7C3AED', '#A855F7', '#EC4899', '#F472B6', '#F59E0B'];
    
    for (let i = 0; i < 30; i++) {
        const particle = document.createElement('div');
        particle.classList.add('particle');
        
        const size = Math.random() * 6 + 2;
        const color = colors[Math.floor(Math.random() * colors.length)];
        const left = Math.random() * 100;
        const duration = Math.random() * 20 + 15;
        const delay = Math.random() * 15;
        
        particle.style.cssText = `
            width: ${size}px;
            height: ${size}px;
            background: ${color};
            left: ${left}%;
            bottom: -20px;
            animation-duration: ${duration}s;
            animation-delay: ${delay}s;
        `;
        
        container.appendChild(particle);
    }
}

// ============ NAVBAR SCROLL ============
function initNavbar() {
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ============ MOBILE MENU ============
function toggleMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.getElementById('navToggle');
    navLinks.classList.toggle('open');
    
    const spans = toggle.querySelectorAll('span');
    if (navLinks.classList.contains('open')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '';
        spans[2].style.transform = '';
    }
}

function closeMenu() {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.getElementById('navToggle');
    navLinks.classList.remove('open');
    const spans = toggle.querySelectorAll('span');
    spans.forEach(s => s.style.transform = s.style.opacity = '');
}

// ============ TIMELINE ACCORDION ============
function initTimeline() {
    const items = document.querySelectorAll('.timeline-item');
    
    items.forEach(item => {
        const content = item.querySelector('.timeline-content');
        content.addEventListener('click', () => {
            const isOpen = item.classList.contains('open');
            
            // Close all
            items.forEach(i => i.classList.remove('open'));
            
            // Open clicked if wasn't open
            if (!isOpen) {
                item.classList.add('open');
            }
        });
    });
    
    // Open first item by default
    if (items.length > 0) {
        items[0].classList.add('open');
    }
}

// ============ RESTAURANT TABS ============
function showCity(cityId) {
    // Hide all panels
    document.querySelectorAll('.food-panel').forEach(p => p.classList.remove('active'));
    document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
    
    // Show selected
    document.getElementById(cityId).classList.add('active');
    
    // Activate corresponding tab
    const tabMap = {
        'amsterdam-food': 'tab-amsterdam',
        'bruksel-food': 'tab-bruksel',
        'paris-food': 'tab-paris',
        'luksemburg-food': 'tab-luksemburg',
        'dusseldorf-food': 'tab-dusseldorf'
    };
    
    const tabId = tabMap[cityId];
    if (tabId) {
        document.getElementById(tabId).classList.add('active');
    }
}

// ============ SCROLL ANIMATIONS ============
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Animate cards
    const animatedElements = document.querySelectorAll(
        '.city-card, .restaurant-card, .market-card, .transport-card, .tips-category, .info-card'
    );
    
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.05}s, transform 0.6s ease ${index * 0.05}s, border-color 0.35s ease, box-shadow 0.35s ease`;
        observer.observe(el);
    });
}

// ============ COUNTER ANIMATION ============
function animateCounters() {
    const counters = document.querySelectorAll('.info-number');
    
    const observerOptions = {
        threshold: 0.5
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = el.textContent.replace('+', '');
                const isPlus = el.textContent.includes('+');
                const duration = 1500;
                const startTime = performance.now();
                
                if (isNaN(parseInt(target))) return;
                
                const start = 0;
                const end = parseInt(target);
                
                function updateCounter(currentTime) {
                    const elapsed = currentTime - startTime;
                    const progress = Math.min(elapsed / duration, 1);
                    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
                    const current = Math.floor(start + (end - start) * eased);
                    
                    el.textContent = current + (isPlus ? '+' : '');
                    
                    if (progress < 1) {
                        requestAnimationFrame(updateCounter);
                    }
                }
                
                requestAnimationFrame(updateCounter);
                observer.unobserve(el);
            }
        });
    }, observerOptions);
    
    counters.forEach(counter => observer.observe(counter));
}

// ============ ACTIVE NAV LINK ============
function initActiveNav() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    window.addEventListener('scroll', () => {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                current = section.getAttribute('id');
            }
        });
        
        navLinks.forEach(link => {
            link.style.color = '';
            link.style.background = '';
            
            if (link.getAttribute('href') === `#${current}`) {
                link.style.color = 'white';
                link.style.background = 'rgba(124, 58, 237, 0.3)';
            }
        });
    });
}

// ============ SMOOTH ANCHOR SCROLL ============
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            e.preventDefault();
            const target = document.querySelector(anchor.getAttribute('href'));
            if (target) {
                const offset = 80;
                const top = target.offsetTop - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });
}

// ============ CLOSE NAV ON OUTSIDE CLICK ============
document.addEventListener('click', (e) => {
    const navLinks = document.getElementById('navLinks');
    const toggle = document.getElementById('navToggle');
    
    if (navLinks.classList.contains('open') && 
        !navLinks.contains(e.target) && 
        !toggle.contains(e.target)) {
        closeMenu();
    }
});

// ============ TODAY HIGHLIGHT ============
function highlightToday() {
    const today = new Date();
    const tourStart = new Date('2026-07-12');
    const tourEnd = new Date('2026-07-19');
    
    if (today >= tourStart && today <= tourEnd) {
        const dayIndex = Math.floor((today - tourStart) / (1000 * 60 * 60 * 24));
        const items = document.querySelectorAll('.timeline-item');
        
        if (items[dayIndex]) {
            items[dayIndex].classList.add('today');
            items[dayIndex].scrollIntoView({ behavior: 'smooth', block: 'center' });
            
            // Add today badge
            const dot = items[dayIndex].querySelector('.timeline-dot');
            dot.style.background = 'linear-gradient(135deg, #10B981, #059669)';
            dot.style.boxShadow = '0 0 20px rgba(16, 185, 129, 0.6)';
            
            const header = items[dayIndex].querySelector('.timeline-header');
            const badge = document.createElement('div');
            badge.style.cssText = `
                padding: 4px 12px;
                border-radius: 50px;
                background: rgba(16, 185, 129, 0.2);
                border: 1px solid rgba(16, 185, 129, 0.4);
                font-size: 0.75rem;
                font-weight: 700;
                color: #34D399;
            `;
            badge.textContent = '📍 BUGÜN';
            header.appendChild(badge);
        }
    }
}

// ============ TOAST NOTIFICATION ============
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const colors = {
        info: '#7C3AED',
        success: '#10B981',
        warning: '#F59E0B'
    };
    
    toast.style.cssText = `
        position: fixed;
        bottom: 24px;
        right: 24px;
        padding: 16px 24px;
        border-radius: 12px;
        background: rgba(18, 18, 42, 0.95);
        border: 1px solid ${colors[type]}40;
        color: #F0F0FF;
        font-size: 0.9rem;
        font-family: 'Outfit', sans-serif;
        z-index: 9999;
        max-width: 320px;
        backdrop-filter: blur(20px);
        box-shadow: 0 8px 32px rgba(0,0,0,0.4);
        animation: slideInToast 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        border-left: 3px solid ${colors[type]};
    `;
    toast.textContent = message;
    
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInToast {
            from { opacity: 0; transform: translateX(100%); }
            to { opacity: 1; transform: translateX(0); }
        }
        @keyframes slideOutToast {
            from { opacity: 1; transform: translateX(0); }
            to { opacity: 0; transform: translateX(100%); }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(toast);
    
    setTimeout(() => {
        toast.style.animation = 'slideOutToast 0.4s cubic-bezier(0.4, 0, 0.2, 1) forwards';
        setTimeout(() => toast.remove(), 400);
    }, 3500);
}

// ============ CHECKLIST SAVE ============
function initChecklist() {
    const checkboxes = document.querySelectorAll('.check-item input[type="checkbox"]');
    
    // Load saved state
    checkboxes.forEach((cb, index) => {
        const saved = localStorage.getItem(`check_${index}`);
        if (saved === 'true') {
            cb.checked = true;
            cb.closest('.check-item').style.opacity = '0.6';
            cb.closest('.check-item').style.textDecoration = 'line-through';
        }
        
        cb.addEventListener('change', () => {
            localStorage.setItem(`check_${index}`, cb.checked);
            
            if (cb.checked) {
                cb.closest('.check-item').style.opacity = '0.6';
                cb.closest('.check-item').style.textDecoration = 'line-through';
                showToast('✅ Tamamlandı!', 'success');
            } else {
                cb.closest('.check-item').style.opacity = '';
                cb.closest('.check-item').style.textDecoration = '';
            }
        });
    });
}

// ============ INIT ============
document.addEventListener('DOMContentLoaded', () => {
    createParticles();
    initNavbar();
    initTimeline();
    initScrollAnimations();
    animateCounters();
    initActiveNav();
    initSmoothScroll();
    initChecklist();
    highlightToday();
    
    // Welcome toast
    setTimeout(() => {
        showToast('💕 İyi tatiller! Seyahat rehberin hazır ✈️', 'info');
    }, 2000);
});

// ============ WINDOW RESIZE ============
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMenu();
    }
});
