/**
 * Navigation Module
 * Handles navbar scroll behavior, mobile menu toggle,
 * and active section highlighting.
 */

/**
 * Initialise the mobile hamburger menu.
 * Opens / closes the nav-links panel and animates the hamburger icon.
 */
export function initMobileMenu() {
    const btn = document.getElementById('mobileMenuBtn');
    const links = document.getElementById('navLinks');
    if (!btn || !links) return;

    btn.addEventListener('click', () => {
        links.classList.toggle('open');
        btn.classList.toggle('active');
    });

    // Close the menu whenever a nav-link is clicked
    links.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            links.classList.remove('open');
            btn.classList.remove('active');
        });
    });
}

/**
 * Adds a subtle opacity shift to the navbar as the user scrolls.
 */
export function initNavbarScroll() {
    const navbar = document.getElementById('navbar');
    if (!navbar) return;

    let lastY = 0;

    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        navbar.style.opacity = y > 100 ? (y > lastY ? '0.85' : '1') : '1';
        lastY = y;
    }, { passive: true });
}

/**
 * Uses IntersectionObserver to highlight the nav-link that
 * corresponds to the section currently in the viewport.
 */
export function initActiveNavLinks() {
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');
    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navLinks.forEach(link => {
                    link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
                });
            }
        });
    }, { threshold: 0.3, rootMargin: '-80px 0px -50% 0px' });

    sections.forEach(section => observer.observe(section));
}
