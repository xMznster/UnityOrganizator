/* Spritelathe landing page script. Reads window.SPRITELATHE_SITE (site.config.js).
   Without JavaScript the page still works: the Pro buttons stay in the "coming soon" state. */
(function () {
  'use strict';
  var cfg = window.SPRITELATHE_SITE || {};

  function validItchUrl(value) {
    if (typeof value !== 'string' || !value.trim()) return '';
    try {
      var u = new URL(value.trim());
      return u.protocol === 'https:' || u.protocol === 'http:' ? u.href : '';
    } catch (e) {
      return '';
    }
  }

  var url = validItchUrl(cfg.itchUrl);
  var price = Number(cfg.priceUsd);
  var hasPrice = isFinite(price) && price > 0;

  // Price and version text.
  if (hasPrice) {
    document.querySelectorAll('[data-price]').forEach(function (el) { el.textContent = String(price); });
  }
  if (cfg.version) {
    document.querySelectorAll('[data-version]').forEach(function (el) { el.textContent = String(cfg.version); });
  }

  // "Get Pro" buttons: plain text while itchUrl is empty, links once it is set.
  document.querySelectorAll('[data-pro-cta]').forEach(function (el) {
    if (!url) return;
    var a = document.createElement('a');
    a.className = el.className.replace(/\bpro-soon\b/, '').replace(/\bsl-btn--outline\b/, 'sl-btn--primary-alt').trim();
    a.href = url;
    a.rel = 'noopener';
    a.textContent = hasPrice ? 'Get Pro on itch.io: USD ' + price : 'Get Pro on itch.io';
    a.setAttribute('data-pro-cta', '');
    el.replaceWith(a);
  });
  document.querySelectorAll('[data-pro-note]').forEach(function (el) { el.hidden = !!url; });

  // Mobile navigation.
  var toggle = document.querySelector('[data-nav-toggle]');
  var nav = document.getElementById('site-nav');
  if (toggle && nav) {
    var setOpen = function (open) {
      nav.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    };
    toggle.addEventListener('click', function () { setOpen(!nav.classList.contains('is-open')); });
    nav.addEventListener('click', function (e) { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
  }

  // Copy buttons on code blocks.
  document.querySelectorAll('[data-copy]').forEach(function (btn) {
    var target = document.getElementById(btn.getAttribute('data-copy'));
    if (!target || !navigator.clipboard) { btn.hidden = true; return; }
    btn.addEventListener('click', function () {
      navigator.clipboard.writeText(target.textContent).then(function () {
        var old = btn.textContent;
        btn.textContent = 'Copied';
        setTimeout(function () { btn.textContent = old; }, 1500);
      }, function () {});
    });
  });
})();
