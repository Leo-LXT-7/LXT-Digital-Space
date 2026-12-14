/* ==========================================================================
   LXT Digital Space — interactions
   轻量、克制：滚动状态、移动端菜单、进入淡入、章节高亮
   ========================================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var header = document.querySelector('[data-header]');
  var body = document.body;
  var toggle = document.querySelector('.nav-toggle');
  var toggleText = toggle ? toggle.querySelector('.nav-toggle-text') : null;
  var nav = document.getElementById('primary-nav');

  /* ---------- header scrolled state ---------- */
  var lastScrolled = null;
  function onScroll() {
    var scrolled = window.scrollY > 12;
    if (scrolled !== lastScrolled && header) {
      header.classList.toggle('is-scrolled', scrolled);
      lastScrolled = scrolled;
    }
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------- mobile nav ---------- */
  function closeNav() {
    body.classList.remove('nav-open');
    if (toggle) toggle.setAttribute('aria-expanded', 'false');
    if (toggle) toggle.setAttribute('aria-label', 'Open menu');
    if (toggleText) toggleText.textContent = 'Menu';
  }
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = body.classList.toggle('nav-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      if (toggleText) toggleText.textContent = open ? 'Close' : 'Menu';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });
  }

  /* ---------- reveal on enter ---------- */
  var revealTargets = [
    '.hero-copy > *',
    '.hero-figure',
    '.section-head',
    '.work-card',
    '.service',
    '.services-cta',
    '.process-head',
    '.process-step',
    '.about-text p',
    '.about-pillars',
    '.about-door',
    '.about-quote',
    '.contact-title',
    '.contact-copy',
    '.contact-actions',
    '.contact-side'
  ];

  var items = [];
  revealTargets.forEach(function (sel) {
    Array.prototype.forEach.call(document.querySelectorAll(sel), function (el, i) {
      el.classList.add('reveal');
      el.style.setProperty('--d', Math.min(i, 4) * 70 + 'ms');
      items.push(el);
    });
  });

  if (reduceMotion || !('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-in'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  }

  /* ---------- active nav ---------- */
  var sections = Array.prototype.slice.call(document.querySelectorAll('main section[id]'));
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a'));
  if (sections.length && navLinks.length && 'IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = entry.target.id;
        navLinks.forEach(function (a) {
          var on = a.getAttribute('href') === '#' + id;
          a.classList.toggle('is-active', on);
          if (on) a.setAttribute('aria-current', 'true');
          else a.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });
  }
})();
