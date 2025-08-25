// UPDATED: Clean i-Pro Solutions JavaScript - Fixed Mobile Navigation & Simple Design

class iProfSolutionsFixed {
    constructor() {
        this.currentPage = 'home-page';
        this.countersAnimated = false;
        this.isAnimating = false;
        this.lastScrollY = window.scrollY;
        this.init();
    }

    init() {
        this.createStars();
        this.setupNavigation();
        this.setupMobileMenu();
        this.setupFormHandling();
        this.setupScrollAnimations();
        this.setupGlitterEffects();
        this.setupFAQAccordion();
        this.setupCounterAnimations();
        this.setupTrackingForm();
        this.setupScrollNavigation();
        this.setupWhatsAppButtons();
        this.addEventListeners();
        
        // Initialize page state with smooth animation
        setTimeout(() => {
            const initialPage = window.location.hash.substring(1) || 'home-page';
            this.navigateToPage(initialPage, false);
        }, 100);

        console.log('FIXED i-Pro Solutions website initialized with working mobile navigation!');
    }

    // Setup WhatsApp button functionality
    setupWhatsAppButtons() {
        // Handle all WhatsApp Connect Now buttons
        document.addEventListener('click', (e) => {
            const connectBtn = e.target.closest('.connect-now-btn');
            if (connectBtn && connectBtn.href && connectBtn.href.includes('wa.me')) {
                e.preventDefault();
                
                // Get the WhatsApp URL
                const whatsappUrl = connectBtn.href;
                console.log('Opening WhatsApp URL:', whatsappUrl);
                
                // Show notification
                this.showNotification('Opening WhatsApp...', 'success');
                
                // Open WhatsApp in new tab
                setTimeout(() => {
                    window.open(whatsappUrl, '_blank');
                }, 500);
                
                // Track the event
                this.trackEvent('whatsapp', 'connect_now');
            }
        });

        console.log('WhatsApp Connect Now buttons initialized successfully');
    }

    // Create floating star particles
    createStars() {
        const starsContainer = document.querySelector('.stars-container');
        if (!starsContainer) return;
        
        const starCount = window.innerWidth < 768 ? 100 : 150;

        for (let i = 0; i < starCount; i++) {
            const star = document.createElement('div');
            star.className = 'star';
            
            star.style.left = Math.random() * 100 + '%';
            star.style.top = Math.random() * 100 + '%';
            star.style.animationDelay = Math.random() * 3 + 's';
            star.style.animationDuration = (Math.random() * 2 + 2) + 's';
            
            const size = Math.random() * (window.innerWidth < 768 ? 2 : 3) + 1;
            star.style.width = size + 'px';
            star.style.height = size + 'px';
            
            star.style.animation += `, float ${(Math.random() * 10 + 10)}s infinite ease-in-out`;
            star.style.animationDelay += `, ${Math.random() * 5}s`;
            
            starsContainer.appendChild(star);
        }

        const interval = window.innerWidth < 768 ? 5000 : 3000;
        setInterval(() => {
            if (Math.random() < 0.1) {
                this.createShootingStar();
            }
        }, interval);
    }

    createShootingStar() {
        const starsContainer = document.querySelector('.stars-container');
        if (!starsContainer) return;
        
        const star = document.createElement('div');
        star.className = 'shooting-star';
        star.style.cssText = `
            position: absolute;
            width: 2px;
            height: 2px;
            background: white;
            border-radius: 50%;
            box-shadow: 0 0 10px 2px rgba(255, 255, 255, 0.8);
            left: -10px;
            top: ${Math.random() * 50}%;
            animation: shoot 2s linear forwards;
        `;

        if (!document.querySelector('#shoot-animation')) {
            const style = document.createElement('style');
            style.id = 'shoot-animation';
            style.textContent = `
                @keyframes shoot {
                    0% {
                        transform: translateX(0) translateY(0);
                        opacity: 1;
                    }
                    100% {
                        transform: translateX(${window.innerWidth + 100}px) translateY(${Math.random() * 200 - 100}px);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }

        starsContainer.appendChild(star);

        setTimeout(() => {
            if (star.parentNode) {
                star.remove();
            }
        }, 2000);
    }

    // FIXED: Setup navigation system
    setupNavigation() {
        console.log('Setting up navigation system...');
        
        // Handle desktop navigation link clicks
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const pageId = href.substring(1);
                    console.log('Desktop nav link clicked:', pageId);
                    this.navigateToPageWithAnimation(pageId);
                }
            });
        });

        // Handle mobile navigation link clicks
        document.querySelectorAll('.mobile-nav-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    const pageId = href.substring(1);
                    console.log('Mobile nav link clicked:', pageId);
                    this.navigateToPageWithAnimation(pageId);
                    this.closeMobileMenu();
                }
            });
        });

        // Handle footer navigation links
        document.querySelectorAll('.footer-links a').forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('#')) {
                    e.preventDefault();
                    const pageId = href.substring(1);
                    console.log('Footer link clicked:', pageId);
                    this.navigateToPageWithAnimation(pageId);
                }
            });
        });

        // Handle browser back/forward
        window.addEventListener('popstate', (e) => {
            if (!this.isAnimating) {
                const page = e.state ? e.state.page : 'home-page';
                this.navigateToPageWithAnimation(page, false);
            }
        });

        this.setupSpecificNavigation();
    }

    setupSpecificNavigation() {
        // Enhanced button handlers
        document.querySelectorAll('.hero-cta .btn, .cta-buttons .btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (btn.textContent.includes('Get Started') || 
                    btn.textContent.includes('Book Free Consultation') ||
                    btn.textContent.includes('Schedule Consultation')) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.navigateToPageWithAnimation('contact-page');
                } else if (btn.textContent.includes('Explore Services')) {
                    e.preventDefault();
                    e.stopPropagation();
                    this.navigateToPageWithAnimation('services-page');
                }
            });
        });

        // Service card links
        document.querySelectorAll('.service-link').forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                this.navigateToPageWithAnimation('services-page');
            });
        });
    }

    // Enhanced navigation with better error handling
    navigateToPageWithAnimation(pageId, addToHistory = true) {
        if (this.isAnimating) return;
        
        console.log('Navigating with animation to:', pageId);
        this.isAnimating = true;
        
        const overlay = document.querySelector('.page-transition-overlay');
        if (overlay) {
            overlay.classList.add('active');
        }
        
        setTimeout(() => {
            try {
                this.navigateToPage(pageId, addToHistory);
            } catch (error) {
                console.error('Navigation error:', error);
                this.navigateToPage('home-page', false);
            }
            
            setTimeout(() => {
                if (overlay) {
                    overlay.classList.remove('active');
                }
                this.isAnimating = false;
            }, 300);
        }, 250);
    }

    // Core navigation function with better error handling
    navigateToPage(pageId, addToHistory = true) {
        console.log('Navigating to page:', pageId);
        
        try {
            // Normalize page ID
            if (!pageId.includes('-page') && pageId !== 'home-page') {
                const pageMap = {
                    'home': 'home-page',
                    'services': 'services-page',
                    'about': 'about-page',
                    'contact': 'contact-page',
                    'track': 'track-page',
                    'legal-resources': 'legal-resources-page',
                    'business-setup': 'business-setup-page'
                };
                pageId = pageMap[pageId] || pageId + '-page';
            }
            
            // Hide all pages
            document.querySelectorAll('.page').forEach(page => {
                page.classList.remove('active');
                page.style.display = 'none';
            });

            // Show target page
            const targetPage = document.getElementById(pageId);
            if (targetPage) {
                targetPage.style.display = 'block';
                targetPage.classList.add('active');
                this.currentPage = pageId;
                
                // Update navigation active states
                document.querySelectorAll('.nav-link, .mobile-nav-link').forEach(link => {
                    link.classList.remove('active');
                });
                
                const activeLinks = document.querySelectorAll(`[href="#${pageId}"]`);
                activeLinks.forEach(link => {
                    if (link.classList.contains('nav-link') || link.classList.contains('mobile-nav-link')) {
                        link.classList.add('active');
                    }
                });

                // Add to browser history
                if (addToHistory) {
                    window.history.pushState({ page: pageId }, '', `#${pageId}`);
                }

                // Smooth scroll to top
                window.scrollTo({ top: 0, behavior: 'smooth' });

                // Trigger animations
                setTimeout(() => {
                    this.animatePageElements(targetPage);
                    
                    if (pageId === 'home-page' && !this.countersAnimated) {
                        this.animateCounters();
                        this.countersAnimated = true;
                    }
                }, 100);
                
                console.log('Successfully navigated to:', pageId);
            } else {
                console.error('Page not found:', pageId);
                throw new Error(`Page not found: ${pageId}`);
            }
        } catch (error) {
            console.error('Navigation error:', error);
            if (pageId !== 'home-page') {
                this.navigateToPage('home-page', false);
            }
        }
    }

    // FIXED: Enhanced mobile menu functionality
    setupMobileMenu() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const overlay = document.getElementById('mobile-menu-overlay');
        const closeBtn = document.getElementById('mobile-menu-close');

        console.log('Setting up mobile menu...', { toggle, overlay, closeBtn });

        if (toggle && overlay) {
            // Toggle button click
            toggle.addEventListener('click', (e) => {
                e.preventDefault();
                e.stopPropagation();
                
                console.log('Mobile menu toggle clicked');
                
                const isActive = overlay.classList.contains('active');
                
                if (isActive) {
                    this.closeMobileMenu();
                } else {
                    this.openMobileMenu();
                }
            });

            // Close button click
            if (closeBtn) {
                closeBtn.addEventListener('click', (e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    console.log('Mobile menu close button clicked');
                    this.closeMobileMenu();
                });
            }

            // Close menu when clicking overlay background
            overlay.addEventListener('click', (e) => {
                if (e.target === overlay) {
                    console.log('Clicked outside mobile menu');
                    this.closeMobileMenu();
                }
            });

            // Close menu on escape key
            document.addEventListener('keydown', (e) => {
                if (e.key === 'Escape' && overlay.classList.contains('active')) {
                    console.log('Escape key pressed - closing mobile menu');
                    this.closeMobileMenu();
                }
            });

            // Handle resize
            window.addEventListener('resize', () => {
                if (window.innerWidth > 768) {
                    this.closeMobileMenu();
                }
                
                // Recreate stars on resize
                const starsContainer = document.querySelector('.stars-container');
                if (starsContainer) {
                    starsContainer.innerHTML = '';
                    this.createStars();
                }
            });

            console.log('Mobile menu setup completed successfully');
        } else {
            console.error('Mobile menu elements not found:', { toggle, overlay, closeBtn });
        }
    }

    openMobileMenu() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const overlay = document.getElementById('mobile-menu-overlay');
        
        console.log('Opening mobile menu...');
        
        if (toggle && overlay) {
            // Add active classes
            overlay.classList.add('active');
            toggle.classList.add('active');
            
            // Prevent body scrolling
            document.body.style.overflow = 'hidden';
            
            // Animate menu items
            const menuItems = overlay.querySelectorAll('.mobile-nav-link');
            menuItems.forEach((item, index) => {
                item.style.opacity = '0';
                item.style.transform = 'translateX(-20px)';
                
                setTimeout(() => {
                    item.style.transition = 'all 0.3s ease';
                    item.style.opacity = '1';
                    item.style.transform = 'translateX(0)';
                }, index * 50 + 100);
            });
            
            console.log('Mobile menu opened successfully');
        }
    }

    closeMobileMenu() {
        const toggle = document.getElementById('mobile-menu-toggle');
        const overlay = document.getElementById('mobile-menu-overlay');
        
        console.log('Closing mobile menu...');
        
        if (toggle && overlay) {
            // Remove active classes
            overlay.classList.remove('active');
            toggle.classList.remove('active');
            
            // Restore body scrolling
            document.body.style.overflow = '';
            
            // Reset menu item animations
            const menuItems = overlay.querySelectorAll('.mobile-nav-link');
            menuItems.forEach(item => {
                item.style.transition = '';
                item.style.opacity = '';
                item.style.transform = '';
            });
            
            console.log('Mobile menu closed successfully');
        }
    }

    setupScrollNavigation() {
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const currentScrollY = window.scrollY;
                    const navbar = document.querySelector('.navbar');
                    
                    if (navbar) {
                        if (currentScrollY > this.lastScrollY && currentScrollY > 100) {
                            navbar.classList.add('nav-hidden');
                        } else {
                            navbar.classList.remove('nav-hidden');
                        }
                    }
                    
                    this.lastScrollY = currentScrollY;
                    ticking = false;
                });
                ticking = true;
            }
        });
    }

    // Setup FAQ accordion
    setupFAQAccordion() {
        document.addEventListener('click', (e) => {
            if (e.target.matches('.faq-question, .faq-question *')) {
                e.preventDefault();
                e.stopPropagation();
                
                const faqQuestion = e.target.closest('.faq-question');
                const faqItem = faqQuestion.closest('.faq-item');
                const faqAnswer = faqItem.querySelector('.faq-answer');
                
                if (faqItem && faqAnswer) {
                    const isActive = faqItem.classList.contains('active');
                    
                    // Close all other FAQ items
                    document.querySelectorAll('.faq-item').forEach(item => {
                        if (item !== faqItem) {
                            item.classList.remove('active');
                            const answer = item.querySelector('.faq-answer');
                            if (answer) {
                                answer.style.maxHeight = '0';
                                setTimeout(() => {
                                    answer.style.display = 'none';
                                }, 300);
                            }
                        }
                    });
                    
                    // Toggle current item
                    if (!isActive) {
                        faqItem.classList.add('active');
                        faqAnswer.style.display = 'block';
                        faqAnswer.style.maxHeight = '0';
                        setTimeout(() => {
                            faqAnswer.style.maxHeight = faqAnswer.scrollHeight + 'px';
                        }, 10);
                    } else {
                        faqAnswer.style.maxHeight = '0';
                        setTimeout(() => {
                            faqItem.classList.remove('active');
                            faqAnswer.style.display = 'none';
                        }, 300);
                    }
                }
            }
        });
    }

    // Setup counter animations
    setupCounterAnimations() {
        this.setupCounterObserver();
    }

    setupCounterObserver() {
        const counterElements = document.querySelectorAll('.counter');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
                    this.animateCounter(entry.target);
                    entry.target.classList.add('counted');
                }
            });
        }, { threshold: 0.5 });

        counterElements.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const start = Date.now();
        const startValue = 0;

        const updateCounter = () => {
            const now = Date.now();
            const progress = Math.min((now - start) / duration, 1);
            const easeOutQuart = 1 - Math.pow(1 - progress, 4);
            const currentValue = Math.floor(startValue + (target - startValue) * easeOutQuart);
            
            element.textContent = currentValue;
            
            if (progress < 1) {
                requestAnimationFrame(updateCounter);
            } else {
                element.textContent = target;
            }
        };

        requestAnimationFrame(updateCounter);
    }

    animateCounters() {
        const counters = document.querySelectorAll('.counter');
        counters.forEach((counter, index) => {
            setTimeout(() => {
                this.animateCounter(counter);
                counter.classList.add('counted');
            }, index * 200);
        });
    }

    // Setup tracking form with proper redirect
    setupTrackingForm() {
        const trackForm = document.getElementById('track-form');
        if (trackForm) {
            trackForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleTrackingSubmission(trackForm);
            });
        }
    }

    handleTrackingSubmission(form) {
        const formData = new FormData(form);
        const appNumber = formData.get('application-number');
        const appType = formData.get('application-type');
        
        if (!appNumber || !appType) {
            this.showNotification('Please fill in all required fields.', 'error');
            return;
        }

        const submitButton = form.querySelector('button[type="submit"]');
        const originalHTML = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Redirecting...';
        submitButton.disabled = true;

        this.showNotification('Redirecting to the official IP India portal for application tracking...', 'success');

        setTimeout(() => {
            window.open('https://ipindiaservices.gov.in/publicsearch/', '_blank');
            
            submitButton.innerHTML = originalHTML;
            submitButton.disabled = false;
            
            setTimeout(() => {
                this.showNotification('You have been redirected to the official IP India portal. Please use your application details to track your status.', 'success');
            }, 1000);
        }, 2000);
    }

    // Setup form handling
    setupFormHandling() {
        document.addEventListener('submit', (e) => {
            if (e.target.matches('.contact-form')) {
                e.preventDefault();
                this.handleFormSubmission(e.target);
            }
        });
        
        // Handle Free Trademark Audit button
        const auditBtn = document.querySelector('.audit-btn');
        if (auditBtn) {
            auditBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.handleTrademarkAudit();
            });
        }
        
        // Handle trademark audit form submission
        const auditForm = document.getElementById('trademark-audit-form');
        if (auditForm) {
            auditForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleAuditFormSubmission(auditForm);
            });
        }
    }

    // Handle trademark audit with working form
    handleTrademarkAudit() {
        const auditBtn = document.querySelector('.audit-btn');
        const originalHTML = auditBtn.innerHTML;
        
        auditBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Opening Form...';
        auditBtn.disabled = true;

        this.showNotification('Opening trademark audit form...', 'success');

        setTimeout(() => {
            // Create and submit a simple contact form for trademark audit
            const auditData = {
                service: 'Free Trademark Audit',
                message: 'I would like to request a free trademark audit for my business.',
                timestamp: new Date().toISOString()
            };
            
            console.log('Trademark audit requested:', auditData);
            
            // Navigate to contact page with audit context
            this.navigateToPageWithAnimation('contact-page');
            
            // Pre-fill the service field if possible
            setTimeout(() => {
                const serviceSelect = document.getElementById('service');
                if (serviceSelect) {
                    serviceSelect.value = 'trademark';
                }
                
                const messageField = document.getElementById('message');
                if (messageField) {
                    messageField.value = 'I would like to request a free trademark audit for my business. Please contact me with the details.';
                }
            }, 500);
            
            auditBtn.innerHTML = originalHTML;
            auditBtn.disabled = false;
            
            this.showNotification('Please fill out the contact form below for your free trademark audit.', 'success');
        }, 1500);
    }

    async handleFormSubmission(form) {
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        
        if (!this.validateForm(form)) {
            this.showNotification('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        const originalHTML = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
        submitButton.disabled = true;

        try {
            await this.simulateFormSubmission(formData);
            this.showNotification('Message sent successfully! We\'ll get back to you within 24 hours.', 'success');
            form.reset();
            this.clearFormValidation(form);
            
            form.style.transform = 'scale(0.98)';
            setTimeout(() => {
                form.style.transform = 'scale(1)';
            }, 200);
            
        } catch (error) {
            console.error('Form submission error:', error);
            this.showNotification('Failed to send message. Please try again or contact us directly at +91 93240 90425.', 'error');
        } finally {
            submitButton.innerHTML = originalHTML;
            submitButton.disabled = false;
        }
    }

    async handleAuditFormSubmission(form) {
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        
        if (!this.validateForm(form)) {
            this.showNotification('Please fill in all required fields correctly.', 'error');
            return;
        }
        
        const originalHTML = submitButton.innerHTML;
        submitButton.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Submitting...';
        submitButton.disabled = true;

        try {
            // Simulate trademark audit submission
            console.log('Trademark audit form submitted:', Object.fromEntries(formData));
            
            await new Promise(resolve => setTimeout(resolve, 2000));
            
            this.showNotification('Trademark audit request submitted successfully! We\'ll send you the detailed audit report within 24 hours.', 'success');
            form.reset();
            this.clearFormValidation(form);
            
        } catch (error) {
            console.error('Audit form submission error:', error);
            this.showNotification('Failed to submit audit request. Please try again or contact us directly.', 'error');
        } finally {
            submitButton.innerHTML = originalHTML;
            submitButton.disabled = false;
        }
    }

    validateForm(form) {
        let isValid = true;
        const requiredFields = form.querySelectorAll('[required]');
        
        requiredFields.forEach(field => {
            const value = field.value.trim();
            let fieldValid = false;

            switch (field.type) {
                case 'email':
                    fieldValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                    break;
                case 'tel':
                    fieldValid = /^\+?[\d\s\-\(\)]+$/.test(value) && value.length >= 10;
                    break;
                case 'select-one':
                    fieldValid = value.length > 0;
                    break;
                default:
                    fieldValid = value.length >= 2;
            }

            field.classList.remove('valid', 'invalid');
            if (value.length > 0) {
                field.classList.add(fieldValid ? 'valid' : 'invalid');
                
                if (fieldValid) {
                    this.addFieldSuccessEffect(field);
                } else {
                    this.addFieldErrorEffect(field);
                }
            }

            if (!fieldValid) {
                isValid = false;
            }
        });

        return isValid;
    }

    addFieldSuccessEffect(field) {
        field.style.borderColor = 'var(--color-success)';
        setTimeout(() => {
            field.style.borderColor = '';
        }, 1000);
    }

    addFieldErrorEffect(field) {
        field.style.borderColor = 'var(--color-error)';
        field.style.animation = 'shake 0.5s ease-in-out';
        
        if (!document.querySelector('#shake-animation')) {
            const style = document.createElement('style');
            style.id = 'shake-animation';
            style.textContent = `
                @keyframes shake {
                    0%, 100% { transform: translateX(0); }
                    25% { transform: translateX(-5px); }
                    75% { transform: translateX(5px); }
                }
            `;
            document.head.appendChild(style);
        }
        
        setTimeout(() => {
            field.style.animation = '';
            field.style.borderColor = '';
        }, 1000);
    }

    clearFormValidation(form) {
        const fields = form.querySelectorAll('.form-control');
        fields.forEach(field => {
            field.classList.remove('valid', 'invalid');
            field.style.borderColor = '';
            field.style.animation = '';
        });
    }

    simulateFormSubmission(formData) {
        return new Promise((resolve, reject) => {
            console.log('Form data:', Object.fromEntries(formData));
            
            setTimeout(() => {
                if (Math.random() > 0.05) {
                    resolve();
                } else {
                    reject(new Error('Network error'));
                }
            }, 2000);
        });
    }

    // Enhanced notification system
    showNotification(message, type = 'success') {
        const existingNotification = document.getElementById('notification');
        if (existingNotification && !existingNotification.classList.contains('hidden')) {
            this.hideNotification();
            setTimeout(() => {
                this.displayNotification(message, type);
            }, 300);
            return;
        }
        
        this.displayNotification(message, type);
    }

    displayNotification(message, type) {
        const notification = document.getElementById('notification');
        if (!notification) return;
        
        const icon = notification.querySelector('.notification-icon');
        const text = notification.querySelector('.notification-text');

        text.textContent = message;
        
        if (type === 'success') {
            icon.className = 'notification-icon fas fa-check-circle';
            notification.classList.remove('error');
        } else {
            icon.className = 'notification-icon fas fa-exclamation-circle';
            notification.classList.add('error');
        }

        notification.classList.remove('hidden');
        
        notification.style.transform = 'translateY(-20px)';
        notification.style.opacity = '0';
        setTimeout(() => {
            notification.style.transform = 'translateY(0)';
            notification.style.opacity = '1';
        }, 10);
        
        const hideTimeout = window.innerWidth < 768 ? 8000 : 6000;
        setTimeout(() => {
            this.hideNotification();
        }, hideTimeout);

        const closeBtn = notification.querySelector('.notification-close');
        if (closeBtn) {
            closeBtn.onclick = () => {
                this.hideNotification();
            };
        }
    }

    hideNotification() {
        const notification = document.getElementById('notification');
        if (notification) {
            notification.style.transform = 'translateY(-20px)';
            notification.style.opacity = '0';
            setTimeout(() => {
                notification.classList.add('hidden');
                notification.style.transform = '';
                notification.style.opacity = '';
            }, 300);
        }
    }

    // Setup scroll animations
    setupScrollAnimations() {
        const observerOptions = {
            threshold: window.innerWidth < 768 ? 0.05 : 0.1,
            rootMargin: '0px 0px -20px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                    
                    const children = entry.target.querySelectorAll('.service-card-modern, .feature-card-modern, .testimonial-card-modern');
                    children.forEach((child, index) => {
                        setTimeout(() => {
                            child.style.opacity = '1';
                            child.style.transform = 'translateY(0)';
                        }, index * 100);
                    });
                }
            });
        }, observerOptions);

        setTimeout(() => {
            const animateElements = document.querySelectorAll('.glitter-card, .service-card-modern, .feature-card-modern, .testimonial-card-modern, .pricing-card');
            animateElements.forEach(el => {
                if (!el.classList.contains('animate-in')) {
                    el.style.opacity = '0';
                    el.style.transform = 'translateY(30px)';
                    el.style.transition = 'all 0.6s ease-out';
                    observer.observe(el);
                }
            });
        }, 500);
    }

    animatePageElements(page) {
        const elements = page.querySelectorAll('.glitter-card, .service-card-modern, .feature-card-modern, .testimonial-card-modern, .pricing-card');
        
        elements.forEach((el, index) => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(30px)';
            
            setTimeout(() => {
                el.style.transition = 'all 0.6s ease-out';
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Enhanced glitter effects
    setupGlitterEffects() {
        const isMobile = window.innerWidth < 768;
        
        if (!isMobile) {
            document.addEventListener('mouseenter', (e) => {
                if (e.target.matches('.glitter-btn') || e.target.closest('.glitter-btn')) {
                    this.createGlitterEffect(e.target.closest('.glitter-btn') || e.target);
                }
            }, true);

            document.addEventListener('mouseenter', (e) => {
                if (e.target.matches('.glitter-card') || e.target.closest('.glitter-card')) {
                    this.createCardGlitter(e.target.closest('.glitter-card') || e.target);
                }
            }, true);
        }

        document.addEventListener('click', (e) => {
            if (e.target.matches('.glitter-btn, .contact-item-modern, .service-card-modern') || 
                e.target.closest('.glitter-btn, .contact-item-modern, .service-card-modern')) {
                this.createRippleEffect(e);
            }
        });
    }

    createGlitterEffect(element) {
        const sparkles = window.innerWidth < 768 ? 8 : 15;
        const rect = element.getBoundingClientRect();
        
        for (let i = 0; i < sparkles; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    width: 3px;
                    height: 3px;
                    background: linear-gradient(45deg, #fff, #ffd700);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 10000;
                    animation: sparkle 1.5s linear forwards;
                `;
                
                sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                sparkle.style.top = (rect.top + Math.random() * rect.height) + 'px';
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.remove();
                    }
                }, 1500);
            }, i * 50);
        }

        if (!document.querySelector('#sparkle-animation')) {
            const style = document.createElement('style');
            style.id = 'sparkle-animation';
            style.textContent = `
                @keyframes sparkle {
                    0% {
                        opacity: 1;
                        transform: scale(1) translateY(0) rotate(0deg);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.2) translateY(-10px) rotate(180deg);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0.5) translateY(-25px) rotate(360deg);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createCardGlitter(card) {
        const glitterCount = window.innerWidth < 768 ? 4 : 8;
        const rect = card.getBoundingClientRect();
        
        for (let i = 0; i < glitterCount; i++) {
            setTimeout(() => {
                const glitter = document.createElement('div');
                glitter.style.cssText = `
                    position: fixed;
                    width: 2px;
                    height: 2px;
                    background: radial-gradient(circle, #FFD700, #FFA500);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 9999;
                    animation: cardGlitter 2s linear forwards;
                `;
                
                glitter.style.left = (rect.left + Math.random() * rect.width) + 'px';
                glitter.style.top = (rect.top + Math.random() * rect.height) + 'px';
                
                document.body.appendChild(glitter);
                
                setTimeout(() => {
                    if (glitter.parentNode) {
                        glitter.remove();
                    }
                }, 2000);
            }, i * 100);
        }

        if (!document.querySelector('#card-glitter-animation')) {
            const style = document.createElement('style');
            style.id = 'card-glitter-animation';
            style.textContent = `
                @keyframes cardGlitter {
                    0% {
                        opacity: 1;
                        transform: scale(1) rotate(0deg) translateY(0);
                    }
                    50% {
                        opacity: 1;
                        transform: scale(1.2) rotate(180deg) translateY(-10px);
                    }
                    100% {
                        opacity: 0;
                        transform: scale(0.8) rotate(360deg) translateY(-20px);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    createRippleEffect(event) {
        const button = event.target.closest('.glitter-btn, .contact-item-modern, .service-card-modern') || event.target;
        const rect = button.getBoundingClientRect();
        const ripple = document.createElement('span');
        
        const size = Math.max(rect.width, rect.height);
        const x = event.clientX - rect.left - size / 2;
        const y = event.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            pointer-events: none;
            animation: ripple 0.6s linear;
        `;
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => {
            if (ripple.parentNode) {
                ripple.remove();
            }
        }, 600);

        if (!document.querySelector('#ripple-animation')) {
            const style = document.createElement('style');
            style.id = 'ripple-animation';
            style.textContent = `
                @keyframes ripple {
                    0% {
                        transform: scale(0);
                        opacity: 1;
                    }
                    100% {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Add various event listeners
    addEventListeners() {
        this.setupContactButtons();
        this.enhanceFormFields();

        let ticking = false;
        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    const stars = document.querySelector('.stars-container');
                    if (stars && window.innerWidth >= 768) {
                        stars.style.transform = `translateY(${scrolled * 0.3}px)`;
                    }
                    ticking = false;
                });
                ticking = true;
            }
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                this.closeMobileMenu();
                this.hideNotification();
            }
            
            if (e.altKey) {
                switch(e.key) {
                    case 'h':
                        this.navigateToPageWithAnimation('home-page');
                        break;
                    case 's':
                        this.navigateToPageWithAnimation('services-page');
                        break;
                    case 'c':
                        this.navigateToPageWithAnimation('contact-page');
                        break;
                }
            }
        });

        this.setupTouchGestures();
    }

    setupTouchGestures() {
        let startX = 0;
        let startY = 0;

        document.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            startY = e.touches[0].clientY;
        });

        document.addEventListener('touchend', (e) => {
            const endX = e.changedTouches[0].clientX;
            const endY = e.changedTouches[0].clientY;
            const diffX = startX - endX;
            const diffY = startY - endY;

            if (Math.abs(diffX) > 50 && Math.abs(diffY) < 100) {
                if (diffX < 0 && Math.abs(diffX) > 100) {
                    const overlay = document.getElementById('mobile-menu-overlay');
                    if (overlay && !overlay.classList.contains('active')) {
                        this.openMobileMenu();
                    }
                }
                else if (diffX > 0 && Math.abs(diffX) > 100) {
                    this.closeMobileMenu();
                }
            }
        });
    }

    setupContactButtons() {
        document.addEventListener('click', (e) => {
            const target = e.target.closest('a, button');
            if (!target) return;

            if (target.href?.includes('wa.me') || target.onclick?.includes('wa.me')) {
                console.log('WhatsApp contact initiated');
                this.trackEvent('contact', 'whatsapp');
                
                if (window.innerWidth < 768) {
                    this.showNotification('Opening WhatsApp...', 'success');
                }
                return;
            }
            
            if (target.href?.startsWith('tel:')) {
                console.log('Phone call initiated');
                this.trackEvent('contact', 'phone');
                
                if (window.innerWidth < 768) {
                    this.showNotification('Initiating call...', 'success');
                }
                return;
            }
            
            if (target.href?.startsWith('mailto:')) {
                console.log('Email contact initiated');
                this.trackEvent('contact', 'email');
                
                if (window.innerWidth < 768) {
                    this.showNotification('Opening email client...', 'success');
                }
                return;
            }
            
            if (target.href?.includes('maps.google')) {
                console.log('Maps/location accessed');
                this.trackEvent('contact', 'location');
                
                if (window.innerWidth < 768) {
                    this.showNotification('Opening maps...', 'success');
                }
                return;
            }
        });
    }

    trackEvent(category, action) {
        console.log(`Event tracked: ${category} - ${action}`);
    }

    enhanceFormFields() {
        document.addEventListener('focus', (e) => {
            if (e.target.matches('.form-control')) {
                const formGroup = e.target.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.add('field-focused');
                }
                
                if (window.innerWidth >= 768) {
                    this.createFieldSparkles(e.target);
                }
            }
        }, true);
        
        document.addEventListener('blur', (e) => {
            if (e.target.matches('.form-control')) {
                const formGroup = e.target.closest('.form-group');
                if (formGroup) {
                    formGroup.classList.remove('field-focused');
                }
            }
        }, true);

        document.addEventListener('input', (e) => {
            if (e.target.matches('.form-control')) {
                this.validateField(e.target);
            }
        });

        if (!document.querySelector('#field-focus-styles')) {
            const style = document.createElement('style');
            style.id = 'field-focus-styles';
            style.textContent = `
                .field-focused .form-label {
                    color: var(--color-primary);
                    transform: translateY(-2px);
                    transition: all 0.3s ease;
                }
                
                .form-control.valid {
                    border-color: var(--color-success);
                    box-shadow: 0 0 0 3px rgba(var(--color-success-rgb), 0.1);
                }
                
                .form-control.invalid {
                    border-color: var(--color-error);
                    box-shadow: 0 0 0 3px rgba(var(--color-error-rgb), 0.1);
                }
            `;
            document.head.appendChild(style);
        }
    }

    createFieldSparkles(field) {
        const rect = field.getBoundingClientRect();
        const sparkleCount = 3;
        
        for (let i = 0; i < sparkleCount; i++) {
            setTimeout(() => {
                const sparkle = document.createElement('div');
                sparkle.style.cssText = `
                    position: fixed;
                    width: 2px;
                    height: 2px;
                    background: var(--color-primary);
                    border-radius: 50%;
                    pointer-events: none;
                    z-index: 10000;
                    animation: fieldSparkle 1.5s ease-out forwards;
                `;
                
                sparkle.style.left = (rect.left + Math.random() * rect.width) + 'px';
                sparkle.style.top = (rect.top + rect.height) + 'px';
                
                document.body.appendChild(sparkle);
                
                setTimeout(() => {
                    if (sparkle.parentNode) {
                        sparkle.remove();
                    }
                }, 1500);
            }, i * 100);
        }

        if (!document.querySelector('#field-sparkle-animation')) {
            const style = document.createElement('style');
            style.id = 'field-sparkle-animation';
            style.textContent = `
                @keyframes fieldSparkle {
                    0% {
                        opacity: 1;
                        transform: translateY(0) scale(1);
                    }
                    100% {
                        opacity: 0;
                        transform: translateY(-30px) scale(0.5);
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    validateField(field) {
        const value = field.value.trim();
        let isValid = false;

        switch (field.type) {
            case 'email':
                isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
                break;
            case 'tel':
                isValid = /^\+?[\d\s\-\(\)]+$/.test(value) && value.length >= 10;
                break;
            case 'select-one':
                isValid = value.length > 0;
                break;
            default:
                isValid = value.length >= 2;
        }

        field.classList.remove('valid', 'invalid');
        if (value.length > 0) {
            field.classList.add(isValid ? 'valid' : 'invalid');
        }

        return isValid;
    }
}

// Global navigation function
window.navigateToSection = function(sectionId) {
    console.log('Global navigate called for:', sectionId);
    if (window.iProApp && !window.iProApp.isAnimating) {
        window.iProApp.navigateToPageWithAnimation(sectionId);
    } else if (window.iProApp) {
        setTimeout(() => {
            if (window.iProApp && !window.iProApp.isAnimating) {
                window.iProApp.navigateToPageWithAnimation(sectionId);
            }
        }, 500);
    } else {
        setTimeout(() => {
            if (window.iProApp) {
                window.iProApp.navigateToPageWithAnimation(sectionId);
            }
        }, 500);
    }
};

// Initialize the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing FIXED i-Pro Solutions app...');
    
    const overlay = document.querySelector('.page-transition-overlay');
    if (overlay) {
        overlay.classList.add('active');
        setTimeout(() => {
            overlay.classList.remove('active');
        }, 1000);
    }
    
    window.iProApp = new iProfSolutionsFixed();
    
    console.log('FIXED i-Pro Solutions website initialized successfully with working mobile navigation!');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (!document.hidden && window.iProApp) {
        console.log('Page visible again - FIXED version running');
        
        if (window.innerWidth < 768) {
            const glitterCards = document.querySelectorAll('.glitter-card');
            glitterCards.forEach(card => {
                if (!card.classList.contains('animate-in')) {
                    card.classList.add('animate-in');
                }
            });
        }
    }
});

// Enhanced error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
    
    if (window.iProApp) {
        window.iProApp.showNotification('An error occurred. Please refresh the page if issues persist.', 'error');
    }
});

console.log('FIXED i-Pro Solutions app loaded with working mobile navigation and clean design!');