// Main JavaScript file
document.addEventListener('DOMContentLoaded', function() {
    console.log('Document ready!');
    
    // Mobile menu functionality
    const hamburger = document.querySelector('.header .nav-bar .nav-list .hamburger');
    const mobile_menu = document.querySelector('.header .nav-bar .nav-list ul');
    const menu_items = document.querySelectorAll('.header .nav-bar .nav-list ul li a');
    const header = document.querySelector('.header.container');

    // Toggle mobile menu
    if (hamburger && mobile_menu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            mobile_menu.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on menu items
    menu_items.forEach((item) => {
        item.addEventListener('click', () => {
            if (hamburger && mobile_menu) {
                hamburger.classList.remove('active');
                mobile_menu.classList.remove('active');
            }
        });
    });

    // Header background change on scroll
    document.addEventListener('scroll', () => {
        const scroll_position = window.scrollY;
        const headerElement = document.querySelector('#header');
        
        if (headerElement) {
            if (scroll_position > 250) {
                headerElement.style.backgroundColor = '#29323c';
            } else {
                headerElement.style.backgroundColor = 'rgba(0, 0, 0, 0.7)';
            }
        }
    });

    // Smooth scrolling for anchor links
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    
    anchorLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                const headerHeight = document.querySelector('#header').offsetHeight;
                const targetPosition = targetSection.offsetTop - headerHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Add animation to service items on scroll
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

    // Observe service items and project items
    const animatedElements = document.querySelectorAll('.service-item, .project-item, .contact-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });

    // Close mobile menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mobile_menu && hamburger) {
            const isClickInsideNav = mobile_menu.contains(e.target) || hamburger.contains(e.target);
            
            if (!isClickInsideNav && mobile_menu.classList.contains('active')) {
                hamburger.classList.remove('active');
                mobile_menu.classList.remove('active');
            }
        }
    });

    // Prevent scrolling when mobile menu is open
    const body = document.body;
    
    if (hamburger) {
        hamburger.addEventListener('click', () => {
            if (mobile_menu.classList.contains('active')) {
                body.style.overflow = 'hidden';
            } else {
                body.style.overflow = 'auto';
            }
        });
    }

    // Reset body overflow when window is resized
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            body.style.overflow = 'auto';
            if (hamburger && mobile_menu) {
                hamburger.classList.remove('active');
                mobile_menu.classList.remove('active');
            }
        }
    });
});
