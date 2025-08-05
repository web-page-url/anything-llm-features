
// Add smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Add animation to feature cards on scroll
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);

document.querySelectorAll('.card-hover').forEach(card => {
    card.classList.add('step-animation');
    observer.observe(card);
});

// Add hover effects to all cards
const cards = document.querySelectorAll('.card-hover');
cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-12px)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(0)';
    });
});

// Animate the hero section elements
window.addEventListener('load', function () {
    const heroElements = document.querySelectorAll('.hero-gradient h2, .hero-gradient p, .hero-gradient .flex');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 300 * index);
    });
});

// Scroll to top button functionality
const scrollToTopBtn = document.getElementById("scrollToTopBtn");
const scrollThreshold = 300; // Pixels from top to show button

window.addEventListener("scroll", () => {
    if (window.pageYOffset > scrollThreshold) {
        scrollToTopBtn.classList.remove("scale-0", "opacity-0");
        scrollToTopBtn.classList.add("scale-100", "opacity-100");
    } else {
        scrollToTopBtn.classList.remove("scale-100", "opacity-100");
        scrollToTopBtn.classList.add("scale-0", "opacity-0");
    }
});

scrollToTopBtn.addEventListener("click", () => {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});

// Mobile menu toggle functionality
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');

mobileMenuToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
    const icon = mobileMenuToggle.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    } else {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    }
});

// Close mobile menu when clicking on links
const mobileMenuLinks = mobileMenu.querySelectorAll('a');
mobileMenuLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
        const icon = mobileMenuToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Dark mode toggle functionality
const darkModeToggle = document.getElementById('darkModeToggle');
const darkModeToggleDesktop = document.getElementById('darkModeToggleDesktop');
const html = document.documentElement;

// Check local storage for dark mode preference
if (localStorage.getItem('darkMode') === 'enabled') {
    html.classList.add('dark');
}

// Function to toggle dark mode
function toggleDarkMode() {
    html.classList.toggle('dark');
    // Save preference to local storage
    if (html.classList.contains('dark')) {
        localStorage.setItem('darkMode', 'enabled');
    } else {
        localStorage.setItem('darkMode', 'disabled');
    }
}

// Add event listeners to both mobile and desktop dark mode toggles
darkModeToggle.addEventListener('click', toggleDarkMode);
darkModeToggleDesktop.addEventListener('click', toggleDarkMode);
