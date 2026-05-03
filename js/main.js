/**
 * AYSAH CLOUD TECHNOLOGIES
 * Main JavaScript Entry Point
 * ─────────────────────────────
 * Orchestrates all modules on DOMContentLoaded
 */

import { initNavigation }  from './nav.js';
import { initScrollReveal, initCounters, initHeroBars, initTypewriter } from './animations.js';
import { initContactForm } from './form.js';

document.addEventListener('DOMContentLoaded', () => {
  document.documentElement.classList.add('js');

  initNavigation();
  initScrollReveal();
  initCounters();
  initHeroBars();
  initTypewriter();
  initContactForm();
});
