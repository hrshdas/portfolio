// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Definitive fix to prevent jumping to sections on page load/refresh
    // 1. Remove the hash from the URL
    if (history.pushState) {
        history.pushState("", document.title, window.location.pathname + window.location.search);
    }
    // 2. Force scroll to top as a fallback
    window.scrollTo(0, 0);

    // --- Mobile Menu Toggle ---
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            const expanded = hamburger.getAttribute('aria-expanded') === 'true';
            hamburger.setAttribute('aria-expanded', (!expanded).toString());
        });

        // Close mobile menu when clicking on a link
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                hamburger.setAttribute('aria-expanded', 'false');
            });
        });

        // Keyboard accessibility for hamburger
        hamburger.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                hamburger.click();
            }
        });
    }

    // Smooth scrolling for navigation links (with fixed navbar offset)
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);

            if (targetSection) {
                const navbar = document.querySelector('.navbar');
                const navHeight = navbar ? navbar.offsetHeight : 0;
                const targetTop = targetSection.getBoundingClientRect().top + window.pageYOffset - navHeight;
                window.scrollTo({ top: targetTop, behavior: 'smooth' });
            }
        });
    });

    // Navbar background on scroll
    window.addEventListener('scroll', function() {
        const navbar = document.querySelector('.navbar');
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(60, 36, 21, 0.9)';
            navbar.style.backdropFilter = 'blur(50px) saturate(200%)';
            navbar.style.webkitBackdropFilter = 'blur(50px) saturate(200%)';
            navbar.style.boxShadow = '0 8px 32px rgba(26, 17, 8, 0.8), 0 0 0 1px rgba(212, 175, 55, 0.2), inset 0 1px 0 rgba(255, 255, 255, 0.15)';
        } else {
            navbar.style.background = 'rgba(60, 36, 21, 0.85)';
            navbar.style.backdropFilter = 'blur(40px) saturate(180%)';
            navbar.style.webkitBackdropFilter = 'blur(40px) saturate(180%)';
            navbar.style.boxShadow = '0 8px 32px rgba(26, 17, 8, 0.6), 0 0 0 1px rgba(212, 175, 55, 0.1), inset 0 1px 0 rgba(255, 255, 255, 0.1)';
        }
    });

    // Active navigation link highlighting
    window.addEventListener('scroll', function() {
        const sections = document.querySelectorAll('section');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (window.scrollY >= (sectionTop - 200)) {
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

    // Animate progress bars on scroll
    const skillsSection = document.querySelector('.skills');
    const progressBars = document.querySelectorAll('.progress-bar');

    const animateProgress = () => {
        progressBars.forEach(bar => {
            const targetWidth = bar.getAttribute('data-width');
            bar.style.width = targetWidth;
        });
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateProgress();
                observer.unobserve(skillsSection);
            }
        });
    }, { threshold: 0.3 });

    if (skillsSection) {
        observer.observe(skillsSection);
    }

    // Portfolio Filtering & Video Player
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = document.querySelectorAll('.portfolio-item');

    filterButtons.forEach(button => {
        button.setAttribute('aria-pressed', button.classList.contains('active') ? 'true' : 'false');
        button.addEventListener('click', function() {
            const filter = this.getAttribute('data-filter');
            
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            filterButtons.forEach(btn => btn.setAttribute('aria-pressed', btn === this ? 'true' : 'false'));
            
            // Filter portfolio items
            portfolioItems.forEach(item => {
                const category = item.getAttribute('data-category');
                
                if (filter === 'all' || category === filter) {
                    item.classList.remove('hidden');
                    item.classList.add('visible');
                    item.style.display = 'block';
                } else {
                    item.classList.add('hidden');
                    item.classList.remove('visible');
                    setTimeout(() => {
                        if (item.classList.contains('hidden')) {
                            item.style.display = 'none';
                        }
                    }, 300);
                }
            });
        });
    });

    // --- Simplified & Direct Video Playback Logic ---
    const allVideos = document.querySelectorAll('.portfolio-video');
    const playButtons = document.querySelectorAll('.play-btn');

    playButtons.forEach(playBtn => {
        playBtn.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            console.log('Play button clicked.');

            const videoContainer = playBtn.closest('.video-container');
            const video = videoContainer.querySelector('.portfolio-video');

            if (!video) {
                console.error('No video found in this container.');
                return;
            }

            // Pause all other videos
            allVideos.forEach(v => {
                if (v !== video && !v.paused) {
                    console.log('Pausing other video.');
                    v.pause();
                }
            });

            // Toggle play/pause for the clicked video
            if (video.paused) {
                console.log('Playing video.');
                video.play().catch(error => console.error('Video play failed:', error));
            } else {
                console.log('Pausing video.');
                video.pause();
            }
        });
    });

    allVideos.forEach(video => {
        const videoContainer = video.closest('.video-container');
        const overlay = videoContainer.querySelector('.video-overlay');
        const playBtn = videoContainer.querySelector('.play-btn');

        video.addEventListener('play', () => {
            console.log('Video play event triggered.');
            overlay.style.opacity = '0';
            playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        });

        video.addEventListener('pause', () => {
            console.log('Video pause event triggered.');
            overlay.style.opacity = '1';
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        });

        video.addEventListener('ended', () => {
            console.log('Video ended event triggered.');
            overlay.style.opacity = '1';
            playBtn.innerHTML = '<i class="fas fa-play"></i>';
        });

        // Pause videos when scrolled off-screen
        const inViewportObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting && !video.paused) {
                    video.pause();
                }
            });
        }, { threshold: 0.2 });
        inViewportObserver.observe(video);
    });

    // --- End of Video Logic ---

    // --- Fullscreen Button Logic ---
    const fullscreenButtons = document.querySelectorAll('.fullscreen-btn');

    fullscreenButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            e.preventDefault();
            e.stopPropagation();
            const videoContainer = button.closest('.video-container');

            if (videoContainer.requestFullscreen) {
                videoContainer.requestFullscreen();
            } else if (videoContainer.mozRequestFullScreen) { /* Firefox */
                videoContainer.mozRequestFullScreen();
            } else if (videoContainer.webkitRequestFullscreen) { /* Chrome, Safari & Opera */
                videoContainer.webkitRequestFullscreen();
            } else if (videoContainer.msRequestFullscreen) { /* IE/Edge */
                videoContainer.msRequestFullscreen();
            }
        });
    });

    // Image & Video Modal Logic
    const modal = document.getElementById('portfolioModal');
    const modalImage = document.getElementById('modalImage');
    const modalVideo = document.getElementById('modalVideo');
    const closeModal = document.querySelector('.modal .close');

    // For Image Popups
    document.querySelectorAll('.view-btn').forEach(button => {
        button.addEventListener('click', () => {
            const portfolioItem = button.closest('.portfolio-item');
            const image = portfolioItem.querySelector('.portfolio-image');
            if (image) {
                modalImage.src = image.src;
                modalImage.style.display = 'block';
                modalVideo.style.display = 'none';
                modal.style.display = 'block';
            }
        });
    });

    // For Video Popups (if you want to expand them in a modal)
    // This part is not fully implemented in the HTML, but the JS is ready.

    // Close Modal Logic
    if (closeModal) {
        closeModal.addEventListener('click', () => {
            modal.style.display = 'none';
            modalImage.src = '';
            if (!modalVideo.paused) {
                modalVideo.pause();
            }
            modalVideo.src = '';
        });
    }

    window.addEventListener('click', (event) => {
        if (event.target == modal) {
            modal.style.display = 'none';
            modalImage.src = '';
            if (!modalVideo.paused) {
                modalVideo.pause();
            }
            modalVideo.src = '';
        }
    });

    // Notification System
    function showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotifications = document.querySelectorAll('.notification');
        existingNotifications.forEach(notification => notification.remove());
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '100px',
            right: '20px',
            padding: '15px 25px',
            borderRadius: '10px',
            color: '#fff',
            fontWeight: '600',
            zIndex: '10000',
            opacity: '0',
            transform: 'translateX(100%)',
            transition: 'all 0.3s ease',
            maxWidth: '400px',
            boxShadow: '0 10px 30px rgba(0,0,0,0.3)'
        });
        
        // Set background color based on type
        if (type === 'success') {
            notification.style.background = 'linear-gradient(135deg, #4CAF50, #45a049)';
        } else if (type === 'error') {
            notification.style.background = 'linear-gradient(135deg, #f44336, #da190b)';
        } else {
            notification.style.background = 'linear-gradient(135deg, var(--primary-brown), var(--dark-brown))';
        }
        
        // Add to page
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.opacity = '1';
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.opacity = '0';
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => notification.remove(), 300);
        }, 5000);
    }

    // Portfolio link functionality
    const portfolioLinks = document.querySelectorAll('.portfolio-link');
    
    portfolioLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Add your portfolio detail functionality here
            // For now, we'll show a notification
            showNotification('Portfolio details coming soon!', 'info');
        });
    });

    // Smooth animations on scroll for portfolio items
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const portfolioObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe portfolio items for animation
    portfolioItems.forEach(item => {
        portfolioObserver.observe(item);
    });

    // Portfolio modal functionality
    closeModal.addEventListener('click', function() {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
        modalVideo.pause();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modalVideo.pause();
        }
    });

    // Close modal with Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && modal.style.display === 'block') {
            modal.style.display = 'none';
            document.body.style.overflow = 'auto';
            modalVideo.pause();
        }
    });

    // Contact Form Submission with Formspree
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const name = formData.get('name');
            const email = formData.get('email');
            const message = formData.get('message');
            
            // Basic validation
            if (!name || !email || !message) {
                showNotification('Please fill in all fields.', 'error');
                return;
            }
            
            // Email validation
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Show loading state
            const submitBtn = this.querySelector('.submit-btn');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Submit to Formspree
            fetch(this.action, {
                method: 'POST',
                body: formData,
                headers: {
                    'Accept': 'application/json'
                }
            })
            .then(response => {
                if (response.ok) {
                    // Success
                    showNotification('Thank you! Your message has been sent successfully. I\'ll get back to you soon!', 'success');
                    this.reset();
                } else {
                    // Error from Formspree
                    return response.json().then(data => {
                        if (data.errors) {
                            throw new Error(data.errors.map(error => error.message).join(', '));
                        } else {
                            throw new Error('Something went wrong. Please try again.');
                        }
                    });
                }
            })
            .catch(error => {
                console.error('Form submission error:', error);
                showNotification('Sorry, there was an error sending your message. Please try again or contact me directly at bhavyamsharma75@gmail.com', 'error');
            })
            .finally(() => {
                // Reset button state
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
        });
    }
    
    // Scroll animations for elements
    const animateOnScrollObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    // Add animation classes to elements
    const animateElements = document.querySelectorAll('.skill-card, .portfolio-item, .stat-item');
    animateElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        animateOnScrollObserver.observe(el);
    });

    // Add CSS for animation
    const style = document.createElement('style');
    style.textContent = `
        .animate-in {
            opacity: 1 !important;
            transform: translateY(0) !important;
        }
        
        .skill-card:nth-child(1) { transition-delay: 0.1s; }
        .skill-card:nth-child(2) { transition-delay: 0.2s; }
        .skill-card:nth-child(3) { transition-delay: 0.3s; }
        .skill-card:nth-child(4) { transition-delay: 0.4s; }
        .skill-card:nth-child(5) { transition-delay: 0.5s; }
        
        .portfolio-item:nth-child(1) { transition-delay: 0.1s; }
        .portfolio-item:nth-child(2) { transition-delay: 0.2s; }
        .portfolio-item:nth-child(3) { transition-delay: 0.3s; }
        .portfolio-item:nth-child(4) { transition-delay: 0.4s; }
        .portfolio-item:nth-child(5) { transition-delay: 0.5s; }
        .portfolio-item:nth-child(6) { transition-delay: 0.6s; }
    `;
    document.head.appendChild(style);

    // Parallax effect for hero section
    window.addEventListener('scroll', function() {
        const scrolled = window.pageYOffset;
        const heroBackground = document.querySelector('.hero-background');
        const heroContent = document.querySelector('.hero-content');
        
        if (heroBackground && heroContent) {
            heroBackground.style.transform = `translateY(${scrolled * 0.5}px)`;
            heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
        }
    });

    // Typing effect for hero subtitle (optional enhancement)
    const heroSubtitle = document.querySelector('.hero-subtitle');
    if (heroSubtitle) {
        const text = heroSubtitle.textContent;
        heroSubtitle.textContent = '';
        
        setTimeout(() => {
            let i = 0;
            const typeWriter = () => {
                if (i < text.length) {
                    heroSubtitle.textContent += text.charAt(i);
                    i++;
                    setTimeout(typeWriter, 100);
                }
            };
            typeWriter();
        }, 1000);
    }

    // Add loading animation
    window.addEventListener('load', function() {
        const loader = document.createElement('div');
        loader.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, var(--dark-brown) 0%, var(--primary-brown) 100%);
            display: flex;
            justify-content: center;
            align-items: center;
            z-index: 9999;
            transition: opacity 0.5s ease;
        `;
        
        const spinner = document.createElement('div');
        spinner.style.cssText = `
            width: 50px;
            height: 50px;
            border: 3px solid rgba(255, 255, 255, 0.25);
            border-top: 3px solid var(--cream);
            border-radius: 50%;
            animation: spin 1s linear infinite;
        `;
        
        const spinKeyframes = document.createElement('style');
        spinKeyframes.textContent = `
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(spinKeyframes);
        
        loader.appendChild(spinner);
        document.body.appendChild(loader);
        
        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => {
                loader.remove();
            }, 500);
        }, 1500);
    });

});
