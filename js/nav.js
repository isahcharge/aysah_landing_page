/**
 * AYSAH — Navigation Module
 * Handles: scroll state, mobile menu toggle, active link tracking
 */

export function initNavigation() {
  const nav        = document.getElementById('nav');
  const toggle     = document.getElementById('navToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const navLinks   = document.querySelectorAll('.nav__link');
  const mobileLinks = document.querySelectorAll('.nav__mobile-link');

  if (!nav) return;

  // ── Scroll state ──
  function onScroll() {
    if (window.scrollY > 20) {
      nav.classList.add('nav--scrolled');
    } else {
      nav.classList.remove('nav--scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // ── Mobile toggle ──
  function setMobileMenuOpen(isOpen) {
    toggle?.classList.toggle('is-open', isOpen);
    mobileMenu?.classList.toggle('is-open', isOpen);
    toggle?.setAttribute('aria-expanded', isOpen.toString());
    document.body.style.overflow = isOpen ? 'hidden' : '';
  }

  if (toggle && mobileMenu) {
    toggle.addEventListener('click', () => {
      setMobileMenuOpen(!mobileMenu.classList.contains('is-open'));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') setMobileMenuOpen(false);
    });
  }

  // ── Close mobile on link click ──
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      setMobileMenuOpen(false);
    });
  });

  // ── Active section tracking ──
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          navLinks.forEach(link => {
            link.classList.toggle('nav__link--active', link.getAttribute('href') === `#${id}`);
          });
        }
      });
    },
    { rootMargin: '-50% 0px -50% 0px' }
  );

  sections.forEach(section => observer.observe(section));
}
