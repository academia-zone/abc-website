document.addEventListener('DOMContentLoaded', () => {

    /* =========================================
       1. Sticky Navigation & Active Links
    ========================================= */
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const scrollTopBtn = document.getElementById('scroll-top');

    window.addEventListener('scroll', () => {
        let current = '';
        const scrollY = window.scrollY;

        // Sticky Navbar
        if (scrollY > 50) {
            navbar.classList.add('sticky');
        } else {
            navbar.classList.remove('sticky');
        }

        // Scroll to Top Button Visibility
        if (scrollY > 500) {
            scrollTopBtn.classList.add('show');
        } else {
            scrollTopBtn.classList.remove('show');
        }

        // Current section for active link
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (scrollY >= (sectionTop - 200)) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

    // Scroll to Top Button Action
    scrollTopBtn.addEventListener('click', (e) => {
        e.preventDefault();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    /* =========================================
       2. Hamburger Menu (Mobile)
    ========================================= */
    const hamburger = document.getElementById('hamburger');
    const navLinksContainer = document.getElementById('nav-links');

    hamburger.addEventListener('click', () => {
        navLinksContainer.classList.toggle('active');
        // Toggle Icon (Bars to X)
        const icon = hamburger.querySelector('i');
        if (navLinksContainer.classList.contains('active')) {
            icon.classList.remove('fa-bars');
            icon.classList.add('fa-times');
        } else {
            icon.classList.remove('fa-times');
            icon.classList.add('fa-bars');
        }
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (navLinksContainer.classList.contains('active')) {
                navLinksContainer.classList.remove('active');
                hamburger.querySelector('i').classList.remove('fa-times');
                hamburger.querySelector('i').classList.add('fa-bars');
            }
        });
    });

    /* =========================================
       3. Typing Effect (Hero Section)
    ========================================= */
    const textElement = document.getElementById('typing-text');
    const textToType = "Grow Your Business Digitally";
    const typingSpeed = 100; // ms per character
    let charIndex = 0;

    function typeEffect() {
        if (charIndex < textToType.length) {
            textElement.textContent += textToType.charAt(charIndex);
            charIndex++;
            setTimeout(typeEffect, typingSpeed);
        }
    }

    // Delay start for smooth load
    setTimeout(typeEffect, 500);

    /* =========================================
       4. Scroll Reveal Animations
    ========================================= */
    const reveals = document.querySelectorAll('.reveal');

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target); // Optional: Stops observing once revealed to keep it visible
            }
        });
    }, {
        threshold: 0.15, // Trigger when 15% visible
        rootMargin: "0px 0px -50px 0px" // Slight offset
    });

    reveals.forEach(reveal => {
        revealOnScroll.observe(reveal);
    });

    /* =========================================
       5. Form Submission -> WhatsApp Redirection
    ========================================= */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get form values
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const serviceType = document.getElementById('service-type').value;
            const message = document.getElementById('message').value;

            // Format WhatsApp Message professionally
            const whatsappNumber = "923363489741";
            const whatsappText = `Hello BeVance Designer! 👋%0A%0AI would like to discuss a project with you.%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Interested In:* ${serviceType}%0A*Message:* ${message}`;

            const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${whatsappText}`;

            // Provide UI feedback for submission
            const submitBtn = contactForm.querySelector('.submit-btn');
            const originalText = submitBtn.innerHTML;

            submitBtn.innerHTML = 'Connecting to WhatsApp... <i class="fab fa-whatsapp"></i>';
            submitBtn.style.background = 'linear-gradient(90deg, #25D366, #128C7E)';
            submitBtn.style.boxShadow = '0 4px 15px rgba(37, 211, 102, 0.4)';

            // Open WhatsApp in a new tab
            window.open(whatsappUrl, '_blank');

            contactForm.reset();

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.style.background = '';
                submitBtn.style.boxShadow = '';
            }, 3000);
        });
    }

    /* =========================================
       6. Portfolio Modal Logic
    ========================================= */
    const modal = document.getElementById('portfolio-modal');
    const closeBtn = document.querySelector('.close-modal');
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    const modalImg = document.getElementById('modal-img');
    const modalTitle = document.getElementById('modal-title');
    const modalCategory = document.getElementById('modal-category');

    const modalDesc = document.getElementById('modal-desc');
    const modalFeaturesList = document.getElementById('modal-features-list');

    if (modal && portfolioItems.length > 0) {
        portfolioItems.forEach(item => {
            item.addEventListener('click', () => {
                const img = item.querySelector('img').src;
                const title = item.querySelector('h3').textContent;
                const category = item.querySelector('p').textContent;
                const desc = item.getAttribute('data-desc');
                const featuresStr = item.getAttribute('data-features');

                modalImg.src = img;
                modalTitle.textContent = title;
                modalCategory.textContent = category;

                if (desc) {
                    modalDesc.textContent = desc;
                }

                if (featuresStr) {
                    const features = featuresStr.split(', ');
                    modalFeaturesList.innerHTML = features.map(f => `<li><i class="fas fa-check"></i> ${f}</li>`).join('');
                }

                modal.classList.add('active');
                document.body.style.overflow = 'hidden';
            });
        });

        if (closeBtn) {
            closeBtn.addEventListener('click', () => {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            });
        }

        window.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }

    /* =========================================
       7. Interactive Review System
    ========================================= */
    const stars = document.querySelectorAll('.star-rating i');
    const reviewStarsInput = document.getElementById('review-stars');
    const reviewForm = document.getElementById('review-form');
    const slider = document.querySelector('.testimonials-slider');

    if (stars.length > 0) {
        stars.forEach(star => {
            star.addEventListener('click', (e) => {
                const val = parseInt(e.target.getAttribute('data-val'));
                reviewStarsInput.value = val;
                stars.forEach((s, index) => {
                    if (index < val) {
                        s.classList.replace('far', 'fas');
                        s.style.color = '#FFD700'; // Gold color active
                    } else {
                        s.classList.replace('fas', 'far');
                        s.style.color = 'var(--text-muted)';
                    }
                });
            });
        });
    }

    if (reviewForm) {
        reviewForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('review-name').value;
            const role = document.getElementById('review-role').value;
            const text = document.getElementById('review-text').value;
            const rating = parseInt(reviewStarsInput.value);

            let starsHTML = '';
            for (let i = 0; i < 5; i++) {
                if (i < rating) starsHTML += '<i class="fas fa-star" style="color:#FFD700;"></i>';
                else starsHTML += '<i class="far fa-star"></i>';
            }

            // Create new Review Element
            const reviewEl = document.createElement('div');
            reviewEl.className = 'testimonial-card glass-card reveal active';
            reviewEl.innerHTML = `
                <div class="stars">${starsHTML}</div>
                <p class="quote">"${text}"</p>
                <div class="client-info">
                    <div class="client-img" style="background:var(--accent-blue); width:50px; height:50px; border-radius:50%; display:flex; align-items:center; justify-content:center; color:#fff; font-weight:bold;">
                        ${name.charAt(0).toUpperCase()}
                    </div>
                    <div class="client-details">
                        <h4>${name}</h4>
                        <span>${role}</span>
                    </div>
                </div>
            `;

            // Append natively
            slider.prepend(reviewEl);

            reviewForm.innerHTML = '<h3 style="color: #25D366;"><i class="fas fa-check-circle"></i> Thank You! Your review has been added.</h3>';
        });
    }

    /* =========================================
       8. Custom Translation Logic
    ========================================= */
    const langSwitch = document.getElementById('lang-switch');
    if (langSwitch) {
        // Set initial select value based on translation cookie if present
        const match = document.cookie.match(/googtrans=\/en\/([a-zA-Z-]+)/);
        if (match && match[1]) {
            langSwitch.value = match[1];
        }

        langSwitch.addEventListener('change', function () {
            const val = this.value;

            if (val === 'en') {
                // To revert to original language, clear the Google Translate cookies and reload
                document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
                document.cookie = "googtrans=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/; domain=" + location.hostname;
                window.location.reload();
                return;
            }

            const googleSelect = document.querySelector('.goog-te-combo');
            if (googleSelect) {
                // Dispatch event so Google Translate catches the change
                googleSelect.value = val;
                googleSelect.dispatchEvent(new Event('change', { bubbles: true }));
            }

            // Set cookie as backup for persistence
            document.cookie = `googtrans=/en/${val}; path=/;`;
        });
    }
});
