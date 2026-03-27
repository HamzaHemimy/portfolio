document.addEventListener('DOMContentLoaded', () => {
    const themeToggle = document.getElementById('theme-toggle');
    const themeIcon = document.getElementById('theme-icon');
    const htmlElement = document.documentElement;
    const backToTopBtn = document.getElementById('backToTop');
    const navbar = document.querySelector('.navbar');
    const loadingScreen = document.getElementById('loading-screen');

    // --- Loading Screen ---
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.classList.add('fade-out');
            setTimeout(() => {
                loadingScreen.style.display = 'none';
            }, 500);
        }, 1500); // Show loading for 1.5 seconds
    });

    // --- Typing Effect ---
    const typingText = document.getElementById('typing-text');
    const text = "Front-End Developer";
    let index = 0;

    function typeWriter() {
        if (index < text.length) {
            typingText.innerHTML += text.charAt(index);
            index++;
            setTimeout(typeWriter, 100);
        }
    }

    // Start typing after loading screen fades
    setTimeout(() => {
        typeWriter();
    }, 2000);

    // --- Dark/Light Mode Logic ---
    themeToggle.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-bs-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-bs-theme', newTheme);
        
        // Update Icon and Text
        const themeText = document.getElementById('theme-text');
        
        if (newTheme === 'light') {
            themeIcon.classList.replace('bi-sun-fill', 'bi-moon-stars-fill');
            themeText.textContent = 'Dark';
        } else {
            themeIcon.classList.replace('bi-moon-stars-fill', 'bi-sun-fill');
            themeText.textContent = 'Light';
        }
    });

    // --- Scroll Progress Bar ---
    const scrollProgressBar = document.getElementById('scroll-progress-bar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollPercent = (scrollTop / scrollHeight) * 100;
        scrollProgressBar.style.width = scrollPercent + '%';
    });

    // --- Mouse Follower ---
    const mouseFollower = document.getElementById('mouse-follower');
    let mouseX = 0, mouseY = 0;
    let followerX = 0, followerY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        mouseFollower.style.opacity = '1';
    });

    document.addEventListener('mouseleave', () => {
        mouseFollower.style.opacity = '0';
    });

    function updateFollower() {
        followerX += (mouseX - followerX) * 0.1;
        followerY += (mouseY - followerY) * 0.1;
        mouseFollower.style.left = followerX + 'px';
        mouseFollower.style.top = followerY + 'px';
        requestAnimationFrame(updateFollower);
    }
    updateFollower();

    // --- Active Navigation Link ---
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const sections = document.querySelectorAll('section[id]');

    function setActiveLink() {
        const scrollY = window.pageYOffset;
        
        sections.forEach(section => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - 100;
            const sectionId = section.getAttribute('id');
            
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', setActiveLink);
    window.addEventListener('load', setActiveLink);

    // --- Back to Top Logic ---
    window.onscroll = function() {
        if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
            backToTopBtn.style.display = "block";
        } else {
            backToTopBtn.style.display = "none";
        }
        
        // Also update active link on scroll
        setActiveLink();
    };

    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // --- Scroll Animations ---
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
            }
        });
    }, observerOptions);

    // Observe sections
    document.querySelectorAll('section').forEach(section => {
        observer.observe(section);
    });

    // Observe project cards
    document.querySelectorAll('.project-card').forEach(card => {
        observer.observe(card);
    });

    // Observe info cards
    document.querySelectorAll('.info-card').forEach(card => {
        observer.observe(card);
    });
});

// Add this to your existing script.js
document.querySelector('.cta-box button').addEventListener('click', function() {
    const footer = document.querySelector('footer');
    footer.scrollIntoView({ behavior: 'smooth' });
});