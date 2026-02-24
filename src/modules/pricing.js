/**
 * Pricing Module
 * Manages the Monthly ↔ Annual toggle and updates every pricing card
 * with a short animated transition.
 */

/**
 * Wire up the toggle button and animate price / billing text changes.
 */
export function initPricingToggle() {
    const toggle = document.getElementById('pricingToggle');
    const labels = document.querySelectorAll('.toggle-label');
    if (!toggle) return;

    let isAnnual = false;

    toggle.addEventListener('click', () => {
        isAnnual = !isAnnual;
        toggle.classList.toggle('active', isAnnual);

        // Highlight the correct label
        labels.forEach((label, i) => {
            if (i === 0) label.dataset.active = (!isAnnual).toString();
            if (i === 1) label.dataset.active = isAnnual.toString();
        });

        // Animate price amounts
        document.querySelectorAll('.price-amount[data-monthly]').forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(-10px)';

            setTimeout(() => {
                el.textContent = isAnnual ? el.dataset.annual : el.dataset.monthly;
                el.style.opacity = '1';
                el.style.transform = 'translateY(0)';
            }, 200);
        });

        // Animate billing descriptors
        document.querySelectorAll('.plan-billing[data-monthly]').forEach(el => {
            el.style.opacity = '0';
            setTimeout(() => {
                el.innerHTML = isAnnual ? el.dataset.annual : el.dataset.monthly;
                el.style.opacity = '1';
            }, 200);
        });

        // Update the primary CTA label on the featured card
        const proBtn = document.querySelector('.pricing-card.featured .btn');
        if (proBtn) proBtn.textContent = isAnnual ? 'Go annual' : 'Subscribe';
    });

    // Ensure inline transitions are set
    document.querySelectorAll('.price-amount, .plan-billing').forEach(el => {
        el.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    });
}
