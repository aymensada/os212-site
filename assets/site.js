(function () {
  'use strict';

  var root = document.documentElement;
  var lang = root.lang || 'fr';
  var nodes = document.querySelectorAll('[data-fr]');

  // Swaps every [data-fr] element between its French and English text.
  // Those elements only ever contain text, so textContent is safe here.
  function toggleLang() {
    lang = lang === 'fr' ? 'en' : 'fr';
    root.lang = lang;
    for (var i = 0; i < nodes.length; i++) {
      nodes[i].textContent = nodes[i].getAttribute(lang === 'fr' ? 'data-fr' : 'data-en');
    }
  }
  window.toggleLang = toggleLang;

  // Scroll reveal. Elements already on screen when the page loads are shown
  // immediately, so nothing above the fold ever animates or flashes.
  if (root.classList.contains('reveal')) {
    try {
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        var io = new IntersectionObserver(function (entries) {
          for (var i = 0; i < entries.length; i++) {
            if (entries[i].isIntersecting) {
              entries[i].target.classList.add('is-in');
              io.unobserve(entries[i].target);
            }
          }
        }, { rootMargin: '0px 0px -6% 0px' });

        var items = document.querySelectorAll('[data-reveal]');
        for (var j = 0; j < items.length; j++) {
          var box = items[j].getBoundingClientRect();
          if (box.top < window.innerHeight && box.bottom > 0) {
            items[j].classList.add('is-in');
          } else {
            io.observe(items[j]);
          }
        }
      }
    } catch (err) {
      root.classList.remove('reveal');
    }
  }
})();
