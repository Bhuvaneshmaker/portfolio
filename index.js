// Enhanced Portfolio Interactive Behavior
// Author: Bhuvanesh N
// Version: 0.1

document.addEventListener('DOMContentLoaded', () => {
    // DOM Elements
    const navToggle = document.getElementById('nav-toggle');
    const siteNav = document.getElementById('site-nav');
    const toTop = document.getElementById('to-top');
    const modal = document.getElementById('modal');
    const modalClose = document.getElementById('modal-close');
    const modalBody = document.getElementById('modal-body');
    const contactForm = document.getElementById('contact-form');
    const formStatus = document.getElementById('form-status');
    const mainContent = document.getElementById('main');

    // State
    let lastFocused = null;
    let modalKeydownHandler = null;

    // ==================== NAVIGATION ====================

    // Mobile Navigation Toggle
    if (navToggle && siteNav) {
        navToggle.addEventListener('click', () => {
            const expanded = navToggle.getAttribute('aria-expanded') === 'true';
            navToggle.setAttribute('aria-expanded', String(!expanded));
            siteNav.classList.toggle('open');

            // Animate hamburger
            const hamburger = navToggle.querySelector('.hamburger');
            if (hamburger) {
                hamburger.style.transform = expanded ? 'rotate(0deg)' : 'rotate(45deg)';
            }
        });

        // Close nav when clicking outside
        document.addEventListener('click', (e) => {
            if (siteNav.classList.contains('open') &&
                !siteNav.contains(e.target) &&
                !navToggle.contains(e.target)) {
                siteNav.classList.remove('open');
                navToggle.setAttribute('aria-expanded', 'false');
            }
        });
    }

    // Smooth scroll for internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const href = anchor.getAttribute('href');
            if (!href || href === '#') return;

            if (href.startsWith('#')) {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });

                    // Close mobile nav after navigation
                    if (siteNav && siteNav.classList.contains('open')) {
                        siteNav.classList.remove('open');
                        if (navToggle) navToggle.setAttribute('aria-expanded', 'false');
                    }

                    // Focus the target for accessibility
                    target.setAttribute('tabindex', '-1');
                    target.focus();
                }
            }
        });
    });

    // ==================== BACK TO TOP ====================

    if (toTop) {
        const toggleBackToTop = () => {
            if (window.scrollY > 400) {
                toTop.style.display = 'grid';
            } else {
                toTop.style.display = 'none';
            }
        };

        window.addEventListener('scroll', toggleBackToTop);
        toggleBackToTop(); // Initial check

        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // ==================== PROJECT MODAL ====================

    const projectData = {
        'task-manager': {
            title: 'Task Manager App',
            body: `
                <p>A comprehensive full-stack task management application designed to help teams organize and track their work efficiently.</p>
                <p><strong>Key Features:</strong></p>
                <ul style="color: var(--muted); line-height: 1.8; margin-left: 20px;">
                    <li>User authentication with JWT tokens</li>
                    <li>Real-time task updates using WebSockets</li>
                    <li>CRUD operations for tasks with priority levels</li>
                    <li>Responsive React frontend with Redux state management</li>
                    <li>RESTful API built with Node.js and Express</li>
                    <li>MongoDB database with Mongoose ODM</li>
                    <li>Comprehensive unit and integration tests</li>
                    <li>Docker containerization for easy deployment</li>
                </ul>
                <p><strong>Technologies:</strong> React, Node.js, Express, MongoDB, Socket.io, Docker</p>
            `
        },
        'portfolio': {
            title: 'Portfolio Website',
            body: `
                <p>A modern, accessible, and performant personal portfolio website showcasing projects and skills.</p>
                <p><strong>Key Features:</strong></p>
                <ul style="color: var(--muted); line-height: 1.8; margin-left: 20px;">
                    <li>Semantic HTML5 structure for better SEO</li>
                    <li>Modern CSS with custom properties and animations</li>
                    <li>Fully responsive design that works on all devices</li>
                    <li>WCAG 2.1 Level AA accessibility compliant</li>
                    <li>Optimized performance with lazy loading</li>
                    <li>Interactive UI with smooth transitions</li>
                    <li>Hosted on GitHub Pages with CI/CD</li>
                </ul>
                <p><strong>Technologies:</strong> HTML5, CSS3, JavaScript, GitHub Pages</p>
            `
        },
        'blog-platform': {
            title: 'Blog Platform',
            body: `
                <p>A scalable content management system for bloggers with advanced features and admin capabilities.</p>
                <p><strong>Key Features:</strong></p>
                <ul style="color: var(--muted); line-height: 1.8; margin-left: 20px;">
                    <li>User registration and authentication system</li>
                    <li>Rich text editor for content creation</li>
                    <li>Comment system with moderation</li>
                    <li>Category and tag management</li>
                    <li>Search functionality with full-text indexing</li>
                    <li>Admin dashboard with analytics</li>
                    <li>PostgreSQL database for reliable data storage</li>
                    <li>RESTful API architecture</li>
                </ul>
                <p><strong>Technologies:</strong> Django, PostgreSQL, Redis, Celery, Nginx</p>
            `
        }
    };

    // Modal Helper Functions
    function trapFocus(modalEl) {
        const focusableElements = Array.from(
            modalEl.querySelectorAll(
                'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'
            )
        );

        const firstFocusable = focusableElements[0];
        const lastFocusable = focusableElements[focusableElements.length - 1];

        modalKeydownHandler = function(e) {
            if (e.key === 'Tab') {
                if (!firstFocusable) {
                    e.preventDefault();
                    return;
                }

                if (e.shiftKey && document.activeElement === firstFocusable) {
                    e.preventDefault();
                    lastFocusable.focus();
                } else if (!e.shiftKey && document.activeElement === lastFocusable) {
                    e.preventDefault();
                    firstFocusable.focus();
                }
            } else if (e.key === 'Escape') {
                e.preventDefault();
                closeModal();
            }
        };

        document.addEventListener('keydown', modalKeydownHandler);
    }

    function releaseFocusTrap() {
        if (modalKeydownHandler) {
            document.removeEventListener('keydown', modalKeydownHandler);
            modalKeydownHandler = null;
        }
    }

    function openModal(content) {
        if (!modal) return;

        lastFocused = document.activeElement;

        if (modalBody) {
            modalBody.innerHTML = content;
        }

        modal.setAttribute('aria-hidden', 'false');

        if (mainContent) {
            mainContent.setAttribute('aria-hidden', 'true');
        }

        const modalContent = modal.querySelector('.modal-content');
        if (modalContent) {
            setTimeout(() => {
                modalContent.focus();
                trapFocus(modal);
            }, 100);
        }
    }

    function closeModal() {
        if (!modal) return;

        modal.setAttribute('aria-hidden', 'true');

        if (mainContent) {
            mainContent.removeAttribute('aria-hidden');
        }

        if (modalBody) {
            modalBody.innerHTML = '';
        }

        releaseFocusTrap();

        if (lastFocused && typeof lastFocused.focus === 'function') {
            lastFocused.focus();
        }

        lastFocused = null;
    }

    // Open Project Modals
    document.querySelectorAll('[data-open]').forEach(button => {
        button.addEventListener('click', () => {
            const projectKey = button.getAttribute('data-open');
            const data = projectData[projectKey];

            if (data) {
                openModal(`<h4>${data.title}</h4>${data.body}`);
            }
        });
    });

    // Close Modal Events
    if (modalClose) {
        modalClose.addEventListener('click', closeModal);
    }

    if (modal) {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                closeModal();
            }
        });
    }

    // ==================== CONTACT FORM ====================

    if (contactForm) {
        contactForm.addEventListener('submit', async(e) => {
            e.preventDefault();

            // Clear previous status
            if (formStatus) {
                formStatus.textContent = '';
                formStatus.className = 'form-status';
            }

            // Get form data safely
            const name = contactForm.name && contactForm.name.value ? contactForm.name.value.trim() : '';
            const email = contactForm.email && contactForm.email.value ? contactForm.email.value.trim() : '';
            const message = contactForm.message && contactForm.message.value ? contactForm.message.value.trim() : '';

            // Validation
            if (!name || !email || !message) {
                showFormStatus('Please fill in all fields.', 'error');
                return;
            }

            // Email validation
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(email)) {
                showFormStatus('Please enter a valid email address.', 'error');
                return;
            }

            // Get submit button
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn ? submitBtn.textContent : '';

            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = 'Sending...';
            }

            try {
                // Simulate API call
                await new Promise(resolve => setTimeout(resolve, 1500));

                // Show success and reset form
                showFormStatus('Message sent successfully! I will reply soon.', 'success');
                contactForm.reset();

            } catch (error) {
                showFormStatus('An error occurred. Please try again later.', 'error');
                console.error('Form submission error:', error);
            } finally {
                if (submitBtn) {
                    submitBtn.disabled = false;
                    submitBtn.textContent = originalText;
                }
            }
        });
    }

    function showFormStatus(message, type) {
        if (!formStatus) return;

        formStatus.textContent = message;
        formStatus.className = `form-status ${type} show`;

        // Auto-hide success messages after 5 seconds
        if (type === 'success') {
            setTimeout(() => {
                formStatus.classList.remove('show');
            }, 5000);
        }
    }

    // ==================== SKILL BARS ANIMATION ====================

    // Initialize skill bars
    document.querySelectorAll('.bar > div').forEach(bar => {
        const fill = bar.getAttribute('data-fill');
        if (fill) {
            bar.style.width = '0%';
            bar.setAttribute('data-fill', fill);
        }
    });

    // ==================== SCROLL REVEAL ANIMATION ====================

    const observerOptions = {
        threshold: 0.15,
        rootMargin: '0px 0px -50px 0px'
    };

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;

                // Add stagger delay for skill rows
                if (element.classList.contains('skill-row')) {
                    const index = Array.from(element.parentElement.children).indexOf(element);
                    setTimeout(() => {
                        element.classList.add('visible');
                        animateSkillBar(element);
                    }, index * 100);
                } else {
                    element.classList.add('visible');

                    // Animate skill bars in this section
                    element.querySelectorAll('.bar > div').forEach(bar => {
                        animateSkillBar(bar.closest('.skill-row'));
                    });
                }

                revealObserver.unobserve(element);
            }
        });
    }, observerOptions);

    // Observe elements
    document.querySelectorAll('.reveal, .project-card, .skill-row').forEach(el => {
        revealObserver.observe(el);
    });

    function animateSkillBar(skillRow) {
        if (!skillRow) return;

        const bar = skillRow.querySelector('.bar > div');
        if (!bar) return;

        const fill = bar.getAttribute('data-fill');
        if (fill) {
            requestAnimationFrame(() => {
                bar.style.width = `${fill}%`;
            });
        }
    }

    // ==================== ACCESSIBILITY ====================

    // Show focus outlines when tabbing
    document.body.addEventListener('keydown', (e) => {
        if (e.key === 'Tab') {
            document.documentElement.classList.add('user-is-tabbing');
        }
    });

    document.body.addEventListener('mousedown', () => {
        document.documentElement.classList.remove('user-is-tabbing');
    });

    // ==================== VIDEO AUTOPLAY FIX ====================

    // Ensure social media videos play on hover
    document.querySelectorAll('.social-link video').forEach(video => {
        const parent = video.closest('.social-link');

        if (parent) {
            parent.addEventListener('mouseenter', () => {
                video.play().catch(err => {
                    console.log('Video autoplay prevented:', err);
                });
            });

            parent.addEventListener('mouseleave', () => {
                video.pause();
                video.currentTime = 0;
            });
        }
    });

    // ==================== PERFORMANCE OPTIMIZATIONS ====================

    // Debounce function for scroll events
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

    // Optimize scroll events
    const handleScroll = debounce(() => {
        if (toTop) {
            if (window.scrollY > 400) {
                toTop.style.display = 'grid';
            } else {
                toTop.style.display = 'none';
            }
        }
    }, 100);

    window.addEventListener('scroll', handleScroll, { passive: true });

    // ==================== THEME & ANIMATIONS ====================

    // Add entrance animation to hero content
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        setTimeout(() => {
            heroContent.style.opacity = '1';
            heroContent.style.transform = 'translateY(0)';
        }, 100);
    }

    // Parallax effect for hero section (subtle)
    const hero = document.querySelector('.hero');
    if (hero) {
        const handleHeroScroll = () => {
            const scrolled = window.scrollY;
            if (scrolled < window.innerHeight) {
                hero.style.transform = `translateY(${scrolled * 0.3}px)`;
                hero.style.opacity = 1 - (scrolled / window.innerHeight) * 0.5;
            }
        };

        window.addEventListener('scroll', handleHeroScroll, { passive: true });
    }

    // ==================== DYNAMIC PROJECT CARDS ====================

    // Add hover effect enhancement for project cards
    document.querySelectorAll('.project-card').forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.zIndex = '10';
        });

        card.addEventListener('mouseleave', function() {
            this.style.zIndex = '1';
        });
    });

    // ==================== FORM ENHANCEMENTS ====================

    // Character counter for message textarea
    const messageTextarea = document.getElementById('message');
    if (messageTextarea) {
        const maxLength = 500;
        const counter = document.createElement('div');
        counter.style.cssText = 'text-align: right; color: var(--muted); font-size: 0.85rem; margin-top: 4px;';
        counter.textContent = `0 / ${maxLength}`;
        messageTextarea.setAttribute('maxlength', maxLength);

        const formRow = messageTextarea.closest('.form-row');
        if (formRow) {
            formRow.appendChild(counter);
        }

        messageTextarea.addEventListener('input', () => {
            const length = messageTextarea.value.length;
            counter.textContent = `${length} / ${maxLength}`;

            if (length > maxLength * 0.9) {
                counter.style.color = 'var(--accent)';
            } else {
                counter.style.color = 'var(--muted)';
            }
        });
    }

    // Real-time email validation
    const emailInput = document.getElementById('email');
    if (emailInput) {
        let emailTimeout;
        emailInput.addEventListener('input', () => {
            clearTimeout(emailTimeout);
            emailTimeout = setTimeout(() => {
                const email = emailInput.value.trim();
                if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                    emailInput.style.borderColor = 'var(--accent)';
                } else if (email) {
                    emailInput.style.borderColor = '#2ed573';
                } else {
                    emailInput.style.borderColor = 'rgba(255, 255, 255, 0.1)';
                }
            }, 500);
        });
    }

    // ==================== EASTER EGGS ====================

    // Konami code easter egg
    let konamiCode = [];
    const konamiSequence = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];

    document.addEventListener('keydown', (e) => {
        konamiCode.push(e.key);
        konamiCode = konamiCode.slice(-10);

        if (konamiCode.join('') === konamiSequence.join('')) {
            activateEasterEgg();
        }
    });

    function activateEasterEgg() {
        const sharingan = document.querySelector('.sharingan');
        if (sharingan) {
            sharingan.style.animation = 'rotate 1s linear infinite, rainbow 3s linear infinite';

            if (!document.getElementById('rainbow-style')) {
                const style = document.createElement('style');
                style.id = 'rainbow-style';
                style.textContent = `
                    @keyframes rainbow {
                        0% { filter: hue-rotate(0deg); }
                        100% { filter: hue-rotate(360deg); }
                    }
                `;
                document.head.appendChild(style);
            }

            setTimeout(() => {
                sharingan.style.animation = 'rotate 8s linear infinite';
            }, 5000);
        }
    }

    // ==================== CONSOLE MESSAGE ====================

    console.log('%cðŸ‘‹ Hello, Developer!', 'font-size: 20px; font-weight: bold; color: #e11d2d;');
    console.log('%cInterested in the code? Check out my GitHub!', 'font-size: 14px; color: #9aa2a6;');
    console.log('%chttps://github.com/Bhuvaneshmaker', 'font-size: 14px; color: #e11d2d; text-decoration: underline;');
    console.log('%cðŸŽ® Easter Egg: Try the Konami code!', 'font-size: 12px; color: #2ed573;');

    // ==================== ANALYTICS (Placeholder) ====================

    window.addEventListener('load', () => {
        const loadTime = performance.now();
        console.log(`âš¡ Page loaded in ${loadTime.toFixed(2)}ms`);
    });

    // Track section views
    const sectionObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.id;
                if (sectionId) {
                    console.log(`ðŸ“ User viewed section: ${sectionId}`);
                }
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('section[id]').forEach(section => {
        sectionObserver.observe(section);
    });

    // ==================== NETWORK STATUS ====================

    window.addEventListener('online', () => {
        console.log('ðŸŒ Connection restored');
        showNotification('You are back online!', 'success');
    });

    window.addEventListener('offline', () => {
        console.log('ðŸ“¡ Connection lost');
        showNotification('You are offline. Some features may not work.', 'error');
    });

    function showNotification(message, type) {
        const notification = document.createElement('div');
        notification.style.cssText = `
            position: fixed;
            top: 80px;
            right: 20px;
            padding: 16px 24px;
            background: ${type === 'success' ? 'rgba(46, 213, 115, 0.1)' : 'rgba(225, 29, 45, 0.1)'};
            color: ${type === 'success' ? '#2ed573' : 'var(--accent)'};
            border: 1px solid ${type === 'success' ? 'rgba(46, 213, 115, 0.3)' : 'rgba(225, 29, 45, 0.3)'};
            border-radius: 8px;
            font-weight: 600;
            z-index: 1000;
            animation: slideIn 0.3s ease;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
        `;
        notification.textContent = message;
        document.body.appendChild(notification);

        setTimeout(() => {
            notification.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Add notification animations
    if (!document.getElementById('notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            @keyframes slideIn {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            @keyframes slideOut {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }

    // ==================== KEYBOARD SHORTCUTS ====================

    const shortcuts = {
        'h': () => window.location.hash = '#main',
        'a': () => window.location.hash = '#about',
        's': () => window.location.hash = '#skills',
        'p': () => window.location.hash = '#projects',
        'c': () => window.location.hash = '#contact',
        't': () => window.scrollTo({ top: 0, behavior: 'smooth' })
    };

    document.addEventListener('keydown', (e) => {
        if (e.target.tagName === 'INPUT' ||
            e.target.tagName === 'TEXTAREA' ||
            (modal && modal.getAttribute('aria-hidden') === 'false')) {
            return;
        }

        const handler = shortcuts[e.key.toLowerCase()];
        if (handler && !e.ctrlKey && !e.metaKey && !e.altKey) {
            e.preventDefault();
            handler();
        }
    });

    console.log('%câŒ¨ï¸ Keyboard Shortcuts', 'font-size: 14px; font-weight: bold; color: #e11d2d;');
    console.log('%cH - Home | A - About | S - Skills | P - Projects | C - Contact | T - Top', 'font-size: 12px; color: #9aa2a6;');

    // ==================== INITIALIZATION COMPLETE ====================

    console.log('%câœ¨ Portfolio initialized successfully!', 'font-size: 14px; font-weight: bold; color: #2ed573;');

    setTimeout(() => {
        document.body.classList.add('loaded');
    }, 100);
});

// ==================== SERVICE WORKER (Optional) ====================

if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        // Uncomment to register service worker
        // navigator.serviceWorker.register('/sw.js')
        //     .then(reg => console.log('Service Worker registered:', reg))
        //     .catch(err => console.log('Service Worker registration failed:', err));
    });
}
