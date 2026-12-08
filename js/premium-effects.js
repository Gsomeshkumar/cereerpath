/* CareerPath AI - Premium Visual Effects (Scroll Reveal, Animated Counters, Smooth Scroll) */
(function (global) {
  'use strict';

  var CP = (global.CP = global.CP || {});
  var doc = global.document;

  function initScrollReveal() {
    var targets = doc.querySelectorAll('.home-mid-grid, .home-bottom-grid, .grid-3, .grid-2, .card');
    if (!global.IntersectionObserver || (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches)) {
      return;
    }
    var obs = new global.IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.06 });

    targets.forEach(function (el) {
      if (!el.closest('.hero-banner')) {
        el.classList.add('cp-reveal');
        obs.observe(el);
      }
    });
  }

  function animateCounters() {
    if (global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    doc.querySelectorAll('[data-count-to]').forEach(function (el) {
      if (el.dataset.counted) return;
      el.dataset.counted = '1';
      var endVal = Number(el.getAttribute('data-count-to') || 0);
      var suffix = el.getAttribute('data-count-suffix') || '';
      if (isNaN(endVal) || endVal <= 0) {
        el.textContent = endVal + suffix;
        return;
      }
      var start = performance.now();
      var dur = 550;
      function step(now) {
        var t = Math.min(1, (now - start) / dur);
        var cur = Math.round(endVal * (1 - Math.pow(1 - t, 3)));
        el.textContent = cur + suffix;
        if (t < 1) global.requestAnimationFrame(step);
      }
      global.requestAnimationFrame(step);
    });
  }

  function initEffects() {
    initScrollReveal();
    animateCounters();
  }

  CP.effects = {
    init: initEffects,
    animateCounters: animateCounters
  };

  if (doc.readyState === 'loading') {
    doc.addEventListener('DOMContentLoaded', initEffects);
  } else {
    initEffects();
  }
})(window);
