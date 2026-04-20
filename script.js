(function() {
    // --- Interactive Background Orbs ---
    const orbs = document.querySelectorAll('.interactive-orb');
    if (orbs.length >= 3) {
        window.addEventListener('mousemove', (e) => {
            const x = e.clientX / window.innerWidth;
            const y = e.clientY / window.innerHeight;
            
            orbs[0].style.transform = `translate(${x * 50}px, ${y * 50}px)`;
            orbs[1].style.transform = `translate(${x * -60}px, ${y * -60}px)`;
            orbs[2].style.transform = `translate(${x * 30}px, ${y * -30}px)`;
        });
    }

    // --- 3D Card Hover Effect ---
    const cards = document.querySelectorAll('.card-3d');
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = ((y - centerY) / centerY) * -5;
            const rotateY = ((x - centerX) / centerX) * 5;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)`;
        });
    });

    // --- Before/After Slider Logic ---
    const sliderContainer = document.getElementById('main-slider');
    const sliderHandle = document.getElementById('slider-handle');
    const sliderLine = document.getElementById('slider-line');
    const imgBefore = document.getElementById('img-before');
    const imgAfter = document.getElementById('img-after');

    if (sliderContainer && imgBefore && imgAfter && sliderHandle && sliderLine) {
        let isDragging = false;

        const setSliderPosition = (clientX) => {
            const rect = sliderContainer.getBoundingClientRect();
            let x = clientX - rect.left;
            if (x < 0) x = 0;
            if (x > rect.width) x = rect.width;

            const percent = (x / rect.width) * 100;
            imgBefore.style.clipPath = `polygon(0 0, ${percent}% 0, ${percent}% 100%, 0 100%)`;
            sliderHandle.style.left = `${percent}%`;
            sliderLine.style.left = `${percent}%`;
        };

        // Mouse events
        sliderContainer.addEventListener('mousedown', (e) => {
            e.preventDefault();
            isDragging = true;
            setSliderPosition(e.clientX);
        });

        document.addEventListener('mousemove', (e) => {
            if (isDragging) {
                e.preventDefault();
                setSliderPosition(e.clientX);
            }
        });

        document.addEventListener('mouseup', () => {
            isDragging = false;
        });

        // Touch events
        sliderContainer.addEventListener('touchstart', (e) => {
            isDragging = true;
            setSliderPosition(e.touches[0].clientX);
        }, { passive: true });

        document.addEventListener('touchmove', (e) => {
            if (isDragging) {
                e.preventDefault();
                setSliderPosition(e.touches[0].clientX);
            }
        }, { passive: false });

        document.addEventListener('touchend', () => {
            isDragging = false;
        });

        // Set initial position at 50%
        const initRect = sliderContainer.getBoundingClientRect();
        setSliderPosition(initRect.left + initRect.width / 2);
    }

    // --- Thumbnail Selector ---
    const thumbs = document.querySelectorAll('.thumb');
    if (thumbs.length > 0 && imgBefore && imgAfter) {
        thumbs.forEach(thumb => {
            thumb.addEventListener('click', function() {
                // Remove active from all
                thumbs.forEach(t => t.classList.remove('active'));
                // Add active to clicked
                this.classList.add('active');

                const beforeSrc = this.getAttribute('data-before');
                const afterSrc = this.getAttribute('data-after');

                // Fade out
                imgBefore.style.opacity = '0';
                imgAfter.style.opacity = '0';

                setTimeout(() => {
                    imgBefore.src = beforeSrc;
                    imgAfter.src = afterSrc;
                    
                    // Reset slider to 50%
                    if (sliderHandle && sliderLine) {
                        imgBefore.style.clipPath = 'polygon(0 0, 50% 0, 50% 100%, 0 100%)';
                        sliderHandle.style.left = '50%';
                        sliderLine.style.left = '50%';
                    }

                    // Fade in
                    setTimeout(() => {
                        imgBefore.style.opacity = '1';
                        imgAfter.style.opacity = '1';
                    }, 100);
                }, 300);
            });
        });
    }

    // --- Navbar scroll effect ---
    window.addEventListener('scroll', () => {
        const navbar = document.getElementById('navbar');
        if (navbar) {
            if (window.scrollY > 50) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        }
    });

    // --- Scroll Reveal Animation ---
    const reveals = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { root: null, rootMargin: '0px', threshold: 0.1 });

        reveals.forEach(el => observer.observe(el));
    } else {
        // Fallback for old browsers
        reveals.forEach(el => el.classList.add('active'));
    }

    // Safety Net - force show all after 1.5s
    setTimeout(() => {
        reveals.forEach(el => {
            if (!el.classList.contains('active')) {
                el.classList.add('active');
            }
        });
    }, 1500);
})();
