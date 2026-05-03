/**
 * AYSAH — Animations Module
 * Handles: scroll reveal, counter animation, bar chart animation
 */

// ── Scroll Reveal ──
export function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach(el => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target); // fire once
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach(el => observer.observe(el));
}

// ── Counter Animation ──
export function initCounters() {
  const counters = document.querySelectorAll('[data-count]');
  if (!counters.length) return;

  if (!('IntersectionObserver' in window)) {
    counters.forEach(animateCounter);
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

function animateCounter(el) {
  const target   = parseFloat(el.dataset.count);
  const suffix   = el.dataset.suffix || '';
  const prefix   = el.dataset.prefix || '';
  const decimals = el.dataset.decimals ? parseInt(el.dataset.decimals) : 0;
  const duration = 1800;
  const start    = performance.now();

  function update(now) {
    const elapsed  = now - start;
    const progress = Math.min(elapsed / duration, 1);
    // easeOutQuart
    const eased    = 1 - Math.pow(1 - progress, 4);
    const current  = target * eased;

    el.textContent = prefix + current.toFixed(decimals) + suffix;

    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// ── Hero Bar Chart Animation ──
export function initHeroBars() {
  const bars = document.querySelectorAll('.hero__bar');
  if (!bars.length) return;

  const heights = [40, 65, 52, 78, 58, 85, 70, 90];

  setTimeout(() => {
    bars.forEach((bar, i) => {
      const h = heights[i % heights.length];
      bar.style.height = `${h}%`;
    });
  }, 600);
}

// ── Typewriter effect for hero title ──
export function initTypewriter() {
  const el = document.getElementById('heroTypewriter');
  if (!el) return;

  const words = ['Scalable', 'Secure', 'Reliable', 'Innovative'];
  let wordIndex = 0;
  let charIndex = 0;
  let deleting  = false;
  let paused    = false;

  function type() {
    const word    = words[wordIndex];
    const current = deleting
      ? word.substring(0, charIndex - 1)
      : word.substring(0, charIndex + 1);

    el.textContent = current;

    if (!deleting) charIndex++;
    else charIndex--;

    let delay = deleting ? 60 : 110;

    if (!deleting && charIndex === word.length) {
      delay  = 1800;
      paused = true;
      setTimeout(() => { deleting = true; paused = false; setTimeout(type, 60); }, 1800);
      return;
    }

    if (deleting && charIndex === 0) {
      deleting  = false;
      wordIndex = (wordIndex + 1) % words.length;
      delay     = 300;
    }

    setTimeout(type, delay);
  }

  type();
}
