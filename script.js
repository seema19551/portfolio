document.addEventListener('DOMContentLoaded', () => {
    
    // ==========================================================================
    // INITIALIZE LUCIDE ICONS
    // ==========================================================================
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }

    // Remove loading class from body
    document.body.classList.remove('loading');

    // ==========================================================================
    // STICKY HEADER & SCROLL SPY NAVIGATION
    // ==========================================================================
    const header = document.querySelector('.sticky-header');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.portfolio-section');
    
    window.addEventListener('scroll', () => {
        // Sticky Header scroll styling
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scroll Spy active navigation highlight
        let currentSectionId = 'landing';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            if (link.getAttribute('data-section') === currentSectionId) {
                link.classList.add('active');
            } else {
                link.classList.remove('active');
            }
        });
    });

    // Smooth scroll for anchor triggers
    const scrollTriggers = document.querySelectorAll('.scroll-trigger');
    scrollTriggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = trigger.getAttribute('href');
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = 80;
                const offsetPosition = targetElement.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // ==========================================================================
    // MOBILE NAVIGATION DRAWER MENU
    // ==========================================================================
    const mobileToggle = document.getElementById('mobile-toggle');
    const navMenu = document.getElementById('nav-menu');

    if (mobileToggle && navMenu) {
        mobileToggle.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            const isActive = navMenu.classList.contains('active');
            mobileToggle.innerHTML = isActive ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
            if (typeof lucide !== 'undefined') {
                lucide.createIcons();
            }
        });

        // Close menu on nav link clicks
        navMenu.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                mobileToggle.innerHTML = '<i data-lucide="menu"></i>';
                if (typeof lucide !== 'undefined') {
                    lucide.createIcons();
                }
            });
        });
    }

    // ==========================================================================
    // DESIGNATION TYPING ANIMATION (LANDING SECTION)
    // ==========================================================================
    const designations = [
        "Aspiring SOC Analyst",
        "Blue Team Enthusiast",
        "Cybersecurity Intern"
    ];
    
    let desIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typewriterElement = document.getElementById('typewriter-designation');
    
    function typeDesignation() {
        if (!typewriterElement) return;

        const currentText = designations[desIndex];
        
        if (isDeleting) {
            typewriterElement.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typewriterElement.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
        }
        
        let typingSpeed = isDeleting ? 40 : 80;
        
        if (!isDeleting && charIndex === currentText.length) {
            typingSpeed = 2000; // Wait at full word
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            desIndex = (desIndex + 1) % designations.length;
            typingSpeed = 500; // Pause before typing next word
        }
        
        setTimeout(typeDesignation, typingSpeed);
    }
    
    // Start designation typing animation
    setTimeout(typeDesignation, 1200);

    // ==========================================================================
    // INITIAL CERTIFICATIONS ROTATIONS & HOVER TILT EFFECTS
    // ==========================================================================
    const certCards = document.querySelectorAll('.cert-card');
    
    certCards.forEach(card => {
        // Assign random rotation between -2 and +2 degrees
        const randomRot = (Math.random() * 4 - 2).toFixed(2);
        card.style.transform = `rotate(${randomRot}deg) scale(0.92)`;
        card.setAttribute('data-init-rot', randomRot);
        
        // Mouse follow tilt 3D hover effect
        card.addEventListener('mousemove', (e) => {
            if (!card.classList.contains('animate-cert')) return;
            
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left; // x coordinate within client
            const y = e.clientY - rect.top;  // y coordinate within client
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            // Calculate tilt angle (max 4 degrees)
            const tiltY = ((x - centerX) / centerX * 4).toFixed(2);
            const tiltX = -((y - centerY) / centerY * 4).toFixed(2);
            
            card.style.transform = `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.03) translateZ(10px)`;
            card.style.zIndex = '10';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1) translateZ(0)';
            card.style.zIndex = '1';
        });
    });

    // ==========================================================================
    // INTERSECTION OBSERVER FOR TRIGGERING SCROLL ANIMATIONS
    // ==========================================================================
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.15 // Trigger when 15% of section is visible
    };

    // Tracks if specific animations have executed once
    const animationTriggers = {
        skills: false,
        achievements: false,
        certifications: false
    };

    const sectionObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const sectionId = entry.target.getAttribute('id');
                entry.target.classList.add('visible');
                
                // Specific Section Animation Triggers
                if (sectionId === 'education') {
                    animateEducationCards();
                } else if (sectionId === 'skills' && !animationTriggers.skills) {
                    animateSkillsSection();
                    animationTriggers.skills = true;
                } else if (sectionId === 'certifications' && !animationTriggers.certifications) {
                    animateCertificationsWaterfall();
                    animationTriggers.certifications = true;
                } else if (sectionId === 'achievements' && !animationTriggers.achievements) {
                    animateStatsCounters();
                    animationTriggers.achievements = true;
                } else if (sectionId === 'contact') {
                    animateContactSectionLines();
                }
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        sectionObserver.observe(section);
    });

    // 1. Education Animations (Join together)
    function animateEducationCards() {
        const edu1 = document.getElementById('edu-card-1');
        const edu2 = document.getElementById('edu-card-2');
        if (edu1 && edu2) {
            setTimeout(() => edu1.classList.add('animate-edu'), 100);
            setTimeout(() => edu2.classList.add('animate-edu'), 100);
        }
    }

    // 2. Skills Animation (Bars grow & counters count up in sync)
    function animateSkillsSection() {
        const skillBars = document.querySelectorAll('.skill-bar');
        
        skillBars.forEach(bar => {
            const targetPct = bar.getAttribute('data-pct');
            bar.style.width = targetPct + '%';
        });

        const skillPcts = document.querySelectorAll('.skill-pct');
        skillPcts.forEach(pctElement => {
            const target = parseInt(pctElement.getAttribute('data-target'), 10);
            let count = 0;
            const duration = 1200; // 1.2 seconds in sync with CSS transitions
            const stepTime = Math.floor(duration / target);
            
            const timer = setInterval(() => {
                count++;
                pctElement.textContent = count + '%';
                if (count === target) {
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    // 3. Certifications Cascade Waterfall (Cards dealt flat)
    function animateCertificationsWaterfall() {
        const cards = Array.from(document.querySelectorAll('.cert-card'));
        
        // Staggered deal-out animation
        cards.forEach((card, index) => {
            setTimeout(() => {
                card.classList.add('animate-cert');
                // Snap flat from random rotation
                card.style.transform = 'rotate(0deg) scale(1)';
            }, index * 100); // 100ms cascade delay between cards
        });
    }

    // 4. Stats Counters (Achievements Section)
    function animateStatsCounters() {
        const counterNumbers = document.querySelectorAll('.stat-count-number');
        
        counterNumbers.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'), 10);
            let count = 0;
            const duration = 1500; // 1.5 seconds count duration
            const stepTime = Math.floor(duration / target);
            
            const timer = setInterval(() => {
                count++;
                counter.textContent = count;
                if (count === target) {
                    clearInterval(timer);
                }
            }, stepTime);
        });
    }

    // 5. Contact Section Lines Sequencing
    function animateContactSectionLines() {
        const borderLines = document.querySelectorAll('.cyber-form .focus-border-line');
        const submitBtn = document.getElementById('btn-submit');
        
        borderLines.forEach((line, index) => {
            // Draw sequential outline indicators left-to-right briefly to guide focus flow
            setTimeout(() => {
                line.style.width = '100%';
                setTimeout(() => {
                    line.style.width = '0%';
                }, 400);
            }, index * 300);
        });

        // Gently pulse the submit button after lines sequence
        if (submitBtn) {
            setTimeout(() => {
                submitBtn.style.transform = 'scale(1.03)';
                setTimeout(() => submitBtn.style.transform = 'scale(1)', 300);
            }, borderLines.length * 300 + 200);
        }
    }

    // ==========================================================================
    // CERTIFICATION LIGHTBOX MODAL TRIGGER
    // ==========================================================================
    const lightbox = document.getElementById('cert-lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxTitle = document.getElementById('lightbox-title');
    const lightboxDownload = document.getElementById('lightbox-download');
    const lightboxClose = document.querySelector('.lightbox-close');
    const viewButtons = document.querySelectorAll('.btn-cert-view');

    if (lightbox && lightboxImg && lightboxTitle && lightboxDownload && lightboxClose) {
        viewButtons.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const imgSrc = btn.getAttribute('data-img');
                const pdfSrc = btn.getAttribute('data-pdf');
                const titleText = btn.getAttribute('data-title');

                lightboxImg.src = imgSrc;
                lightboxTitle.textContent = titleText;
                lightboxDownload.href = pdfSrc;

                lightbox.classList.add('active');
            });
        });

        // Close via close button
        lightboxClose.addEventListener('click', () => {
            lightbox.classList.remove('active');
        });

        // Close by clicking outside card
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) {
                lightbox.classList.remove('active');
            }
        });

        // Close on ESC key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                lightbox.classList.remove('active');
            }
        });
    }

    // ==========================================================================
    // CERTIFICATION CATEGORY FILTER LOGIC
    // ==========================================================================
    const filterButtons = document.querySelectorAll('.filter-btn');
    const certsGrid = document.querySelector('.certifications-grid');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            // Toggle active button
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            // Hide/Show cards based on category filter
            certCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                
                if (filterValue === 'all' || categories.includes(filterValue)) {
                    card.style.display = 'flex';
                    // Reapply snap flat transform
                    setTimeout(() => {
                        card.style.opacity = '1';
                        card.style.transform = 'rotate(0deg) scale(1)';
                    }, 50);
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'scale(0.8)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    });

    // ==========================================================================
    // CONTACT FORM VALIDATION & MAILTO SCRIPT
    // ==========================================================================
    const contactForm = document.getElementById('portfolio-contact-form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('form-name').value.trim();
            const email = document.getElementById('form-email').value.trim();
            const subject = document.getElementById('form-subject').value.trim();
            const message = document.getElementById('form-message').value.trim();

            if (!name || !email || !subject || !message) {
                alert('Please fill in all form fields before sending.');
                return;
            }

            // Create mailto prefilled fields link
            const emailReceiver = 'seemaa1955131@gmail.com';
            const mailtoBody = `Sender Name: ${name}%0D%0ASender Email: ${email}%0D%0A%0D%0AMessage:%0D%0A${encodeURIComponent(message)}`;
            const mailtoUrl = `mailto:${emailReceiver}?subject=${encodeURIComponent(subject)}&body=${mailtoBody}`;

            // Trigger client email software launch
            window.location.href = mailtoUrl;

            // Reset form details
            contactForm.reset();
        });
    }
});
