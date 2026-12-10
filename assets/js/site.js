/* Emmanuel J. Onyango — portfolio interactions. Plain JavaScript, no dependencies. */
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js-ready');

  var reduceMotion = window.matchMedia &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle (the initial theme is set inline in <head>) ---------- */
  var themeButton = document.querySelector('.js-theme-toggle');

  function currentTheme() {
    return root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function labelThemeButton() {
    if (!themeButton) return;
    var next = currentTheme() === 'dark' ? 'light' : 'dark';
    themeButton.setAttribute('aria-label', 'Switch to ' + next + ' theme');
  }

  if (themeButton) {
    labelThemeButton();
    themeButton.addEventListener('click', function () {
      var next = currentTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) { /* private mode */ }
      labelThemeButton();
    });
  }

  /* ---------- Mobile menu ---------- */
  var menuButton = document.querySelector('.js-menu-toggle');
  var nav = document.getElementById('site-nav');

  function setMenu(open) {
    nav.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  if (menuButton && nav) {
    menuButton.addEventListener('click', function () {
      setMenu(!nav.classList.contains('is-open'));
    });
    nav.addEventListener('click', function (event) {
      if (event.target.closest('a')) setMenu(false);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        setMenu(false);
        menuButton.focus();
      }
    });
  }

  /* ---------- Header hairline once the page scrolls ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- Local time in Kenya ---------- */
  var clocks = document.querySelectorAll('[data-clock]');
  var formatter = null;
  try {
    formatter = new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Africa/Nairobi'
    });
  } catch (e) { /* very old browser: keep the static fallback text */ }

  if (clocks.length && formatter) {
    var tick = function () {
      var time = formatter.format(new Date());
      clocks.forEach(function (el) {
        el.textContent = el.getAttribute('data-clock') === 'time' ? time : time + ' EAT';
      });
    };
    tick();
    setInterval(tick, 15000);
  }

  /* ---------- Copy email ---------- */
  function fallbackCopy(text) {
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
    document.body.removeChild(area);
    return ok;
  }

  document.querySelectorAll('.js-copy').forEach(function (button) {
    var label = button.querySelector('.js-copy-label');
    var original = label ? label.textContent : '';
    var timer;

    function showCopied() {
      button.classList.add('is-copied');
      if (label) label.textContent = 'Copied';
      clearTimeout(timer);
      timer = setTimeout(function () {
        button.classList.remove('is-copied');
        if (label) label.textContent = original;
      }, 1800);
    }

    button.addEventListener('click', function () {
      var text = button.getAttribute('data-copy');
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(showCopied, function () {
          if (fallbackCopy(text)) showCopied();
        });
      } else if (fallbackCopy(text)) {
        showCopied();
      }
    });
  });

  /* ---------- Footer year ---------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  /* ---------- Reveal sections as they scroll into view ---------- */
  var revealables = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('is-visible'); });
  } else {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    revealables.forEach(function (el) { observer.observe(el); });
  }
})();
