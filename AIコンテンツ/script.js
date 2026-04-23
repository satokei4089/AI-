/* ============================================
   SHARED SCRIPT
   - Intersection Observer (reveal animation)
   - Nav scroll shadow
   - Stagger children
   ============================================ */

(function () {
  'use strict';

  // --- Reveal on scroll ---
  const revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
  );

  document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

  // --- Stagger children inside a parent with data-stagger ---
  document.querySelectorAll('[data-stagger]').forEach((parent) => {
    const children = parent.querySelectorAll('.reveal');
    children.forEach((child, i) => {
      child.style.transitionDelay = `${i * 0.1}s`;
    });
  });

  // --- Nav shadow on scroll ---
  const nav = document.querySelector('.nav-bar');
  if (nav) {
    window.addEventListener('scroll', () => {
      nav.classList.toggle('scrolled', window.scrollY > 10);
    }, { passive: true });
  }

  // --- Trigger reveals already in viewport on load ---
  window.addEventListener('load', () => {
    document.querySelectorAll('.reveal').forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add('visible');
      }
    });
  });

  // --- Copy to clipboard utility ---
  window.copyToClipboard = function (text, btn) {
    navigator.clipboard.writeText(text).then(() => {
      const original = btn.textContent;
      btn.textContent = 'コピーしました ✓';
      btn.style.background = 'rgba(16,185,129,0.15)';
      btn.style.color = '#10B981';
      setTimeout(() => {
        btn.textContent = original;
        btn.style.background = '';
        btn.style.color = '';
      }, 2000);
    });
  };
})();
