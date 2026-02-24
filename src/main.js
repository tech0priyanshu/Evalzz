/**
 * ═══════════════════════════════════════════════════════════
 *  COMPOUND – Landing Page Clone
 *  Main entry point
 *
 *  Architecture:
 *    src/
 *      main.js              ← you are here (orchestrator)
 *      style.css            ← global styles + design tokens
 *      modules/
 *        navigation.js      ← navbar, mobile menu, active links
 *        dashboard.js       ← hero chart tab switching
 *        usecases.js        ← use-case panel switching
 *        pricing.js         ← monthly / annual toggle
 *        faq.js             ← accordion behaviour
 *        animations.js      ← GSAP scroll-driven animations
 * ═══════════════════════════════════════════════════════════
 */

/* ─── Styles ─── */
import './style.css';

/* ─── Modules ─── */
import { initMobileMenu, initNavbarScroll, initActiveNavLinks } from './modules/navigation.js';
import { initDashboardTabs } from './modules/dashboard.js';
import { initUseCaseTabs } from './modules/usecases.js';
import { initPricingToggle } from './modules/pricing.js';
import { initFaqAccordion } from './modules/faq.js';
import { initAnimations, initCardTilt, initCounterAnimation } from './modules/animations.js';

/**
 * Bootstrap every module once the DOM is ready.
 */
document.addEventListener('DOMContentLoaded', () => {
  /* Navigation */
  initMobileMenu();
  initNavbarScroll();
  initActiveNavLinks();

  /* Interactive sections */
  initDashboardTabs();
  initUseCaseTabs();
  initPricingToggle();
  initFaqAccordion();

  /* GSAP animations (scroll-triggered) */
  initAnimations();
  initCardTilt();
  initCounterAnimation();
});
