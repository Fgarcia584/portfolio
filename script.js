// ==================== GSAP Initialization ====================
gsap.registerPlugin(ScrollTrigger);

// ==================== Hero Animations ====================
function initHeroAnimations() {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Animate hero lines
    tl.to(".hero-line", {
        y: 0,
        opacity: 1,
        duration: 1,
        stagger: 0.2,
    })
    .to(".hero-subtitle", {
        opacity: 1,
        duration: 0.8,
    }, "-=0.4")
    .to(".hero-cta", {
        opacity: 1,
        duration: 0.8,
    }, "-=0.4")
    .to(".scroll-indicator", {
        opacity: 1,
        duration: 0.8,
    }, "-=0.4");
}

// ==================== Smooth Scroll Navigation ====================
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));

            if (target) {
                const navHeight = document.querySelector('.nav').offsetHeight;
                const targetPosition = target.offsetTop - navHeight;

                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// ==================== Section Reveal Animations ====================
function initSectionAnimations() {
    // Animate section titles
    gsap.utils.toArray('.section-title').forEach(title => {
        gsap.from(title, {
            scrollTrigger: {
                trigger: title,
                start: "top 80%",
                end: "top 50%",
                toggleActions: "play none none reverse",
            },
            y: 50,
            opacity: 0,
            duration: 1,
            ease: "power3.out"
        });
    });

    // About section animations
    gsap.from('.about-intro', {
        scrollTrigger: {
            trigger: '.about-intro',
            start: "top 80%",
            toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from('.highlight-item', {
        scrollTrigger: {
            trigger: '.about-highlights',
            start: "top 80%",
            toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });
}

// ==================== Skills Animations ====================
function initSkillsAnimations() {
    // Animate skill categories
    gsap.from('.skill-category', {
        scrollTrigger: {
            trigger: '.skills-grid',
            start: "top 70%",
            toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Animate skill progress bars
    const skillBars = document.querySelectorAll('.skill-progress');

    skillBars.forEach(bar => {
        const progress = bar.getAttribute('data-progress');

        gsap.to(bar, {
            scrollTrigger: {
                trigger: bar,
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
            width: `${progress}%`,
            duration: 1.5,
            ease: "power2.out",
            delay: 0.3
        });
    });

    // Animate tech pills
    gsap.from('.tech-pill', {
        scrollTrigger: {
            trigger: '.tech-pills',
            start: "top 80%",
            toggleActions: "play none none reverse",
        },
        scale: 0,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "back.out(1.7)"
    });
}

// ==================== Projects Animations ====================
function initProjectsAnimations() {
    gsap.from('.project-card', {
        scrollTrigger: {
            trigger: '.projects-grid',
            start: "top 70%",
            toggleActions: "play none none reverse",
        },
        y: 100,
        opacity: 0,
        duration: 0.8,
        stagger: 0.2,
        ease: "power3.out"
    });

    // Hover effect for project images
    const projectCards = document.querySelectorAll('.project-card');

    projectCards.forEach(card => {
        const overlay = card.querySelector('.project-overlay');

        card.addEventListener('mouseenter', () => {
            gsap.to(overlay, {
                backgroundColor: 'rgba(0, 0, 0, 0.7)',
                duration: 0.3
            });
        });

        card.addEventListener('mouseleave', () => {
            gsap.to(overlay, {
                backgroundColor: 'rgba(0, 0, 0, 0.5)',
                duration: 0.3
            });
        });
    });
}

// ==================== Contact Animations ====================
function initContactAnimations() {
    gsap.from('.contact-intro', {
        scrollTrigger: {
            trigger: '.contact-intro',
            start: "top 80%",
            toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
    });

    gsap.from('.contact-btn', {
        scrollTrigger: {
            trigger: '.contact-methods',
            start: "top 80%",
            toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: "power3.out"
    });
}

// ==================== Navigation Background on Scroll ====================
function initNavScroll() {
    const nav = document.querySelector('.nav');

    ScrollTrigger.create({
        start: 'top -80',
        end: 99999,
        toggleClass: {
            className: 'nav-scrolled',
            targets: '.nav'
        }
    });

    // Add active link highlighting
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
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
}

// ==================== Parallax Effects ====================
function initParallaxEffects() {
    // Subtle parallax on hero
    gsap.to('.hero-content', {
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        },
        y: 100,
        opacity: 0.5,
        ease: 'none'
    });
}

// ==================== Mouse Cursor Effect (Optional) ====================
function initCursorEffect() {
    const cursor = document.createElement('div');
    cursor.className = 'custom-cursor';
    document.body.appendChild(cursor);

    let mouseX = 0;
    let mouseY = 0;
    let cursorX = 0;
    let cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animate() {
        const dx = mouseX - cursorX;
        const dy = mouseY - cursorY;

        cursorX += dx * 0.1;
        cursorY += dy * 0.1;

        cursor.style.left = cursorX + 'px';
        cursor.style.top = cursorY + 'px';

        requestAnimationFrame(animate);
    }

    animate();

    // Interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .contact-btn, .tech-pill');

    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.style.transform = 'scale(2)';
            cursor.style.backgroundColor = 'rgba(99, 102, 241, 0.3)';
        });

        el.addEventListener('mouseleave', () => {
            cursor.style.transform = 'scale(1)';
            cursor.style.backgroundColor = 'rgba(99, 102, 241, 0.5)';
        });
    });
}

// Add cursor styles
const cursorStyles = `
    .custom-cursor {
        width: 20px;
        height: 20px;
        border-radius: 50%;
        background: rgba(99, 102, 241, 0.5);
        position: fixed;
        pointer-events: none;
        z-index: 9999;
        transition: transform 0.2s ease, background-color 0.2s ease;
        mix-blend-mode: difference;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = cursorStyles;
document.head.appendChild(styleSheet);

// ==================== Initialize Everything ====================
function init() {
    // Initialize all animations
    initHeroAnimations();
    initSmoothScroll();
    initSectionAnimations();
    initSkillsAnimations();
    initProjectsAnimations();
    initContactAnimations();
    initNavScroll();
    initParallaxEffects();

    // Optional: Only init cursor on desktop
    if (window.innerWidth > 768) {
        initCursorEffect();
    }

    // Refresh ScrollTrigger on window resize
    window.addEventListener('resize', () => {
        ScrollTrigger.refresh();
    });
}

// ==================== Page Load ====================
// Wait for page to load
window.addEventListener('load', () => {
    init();
});

// ==================== Additional Utility Functions ====================

// Add smooth reveal for images when they load
document.querySelectorAll('img').forEach(img => {
    img.addEventListener('load', function() {
        gsap.to(this, {
            opacity: 1,
            duration: 0.5,
            ease: 'power2.out'
        });
    });
});

// Performance optimization: Reduce animations on mobile
if (window.innerWidth <= 768) {
    gsap.globalTimeline.timeScale(1.5); // Speed up animations on mobile
}

// Add loading indicator
const loadingIndicator = document.createElement('div');
loadingIndicator.className = 'loading-indicator';
loadingIndicator.innerHTML = '<div class="spinner"></div>';
document.body.appendChild(loadingIndicator);

const loadingStyles = `
    .loading-indicator {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: #0f172a;
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 10000;
        transition: opacity 0.5s ease;
    }

    .spinner {
        width: 50px;
        height: 50px;
        border: 3px solid rgba(99, 102, 241, 0.3);
        border-top-color: #6366f1;
        border-radius: 50%;
        animation: spin 1s linear infinite;
    }

    @keyframes spin {
        to { transform: rotate(360deg); }
    }

    .loading-indicator.hidden {
        opacity: 0;
        pointer-events: none;
    }
`;

const loadingStyleSheet = document.createElement('style');
loadingStyleSheet.textContent = loadingStyles;
document.head.appendChild(loadingStyleSheet);

// Hide loading indicator when page is ready
window.addEventListener('load', () => {
    setTimeout(() => {
        loadingIndicator.classList.add('hidden');
        setTimeout(() => {
            loadingIndicator.remove();
        }, 500);
    }, 500);
});
