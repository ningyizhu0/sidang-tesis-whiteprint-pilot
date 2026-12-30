/* Sidang Tesis OVO — deck.js
   Small progressive enhancement layer on top of html-ppt runtime.js.
   - count-up for [data-count] inside the active slide (respects reduced motion)
   - keeps the final value in the DOM for print / no-JS
*/
(function () {
  'use strict';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fmt = new Intl.NumberFormat('id-ID');
  var running = new WeakMap();

  function finalValue(el) {
    var to = parseFloat(el.getAttribute('data-count'));
    if (isNaN(to)) return;
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    el.textContent = prefix + fmt.format(dec ? Number(to.toFixed(dec)) : Math.round(to)) + suffix;
    if (dec) {
      el.textContent = prefix + to.toFixed(dec).replace('.', ',') + suffix;
    }
  }

  function runCounter(el) {
    var to = parseFloat(el.getAttribute('data-count'));
    if (isNaN(to)) return;
    var dec = parseInt(el.getAttribute('data-decimals') || '0', 10);
    var dur = parseInt(el.getAttribute('data-dur') || '900', 10);
    var prefix = el.getAttribute('data-prefix') || '';
    var suffix = el.getAttribute('data-suffix') || '';
    if (reduce.matches) { finalValue(el); return; }
    if (running.has(el)) cancelAnimationFrame(running.get(el));
    var start = performance.now();
    function frame(now) {
      var t = Math.min(1, (now - start) / dur);
      var eased = 1 - Math.pow(1 - t, 3);
      var v = to * eased;
      var txt = dec ? v.toFixed(dec).replace('.', ',') : fmt.format(Math.round(v));
      el.textContent = prefix + txt + suffix;
      if (t < 1) running.set(el, requestAnimationFrame(frame));
      else { running.delete(el); finalValue(el); }
    }
    running.set(el, requestAnimationFrame(frame));
  }

  function activate(slide) {
    if (!slide) return;
    slide.querySelectorAll('[data-count]').forEach(runCounter);
  }

  window.addEventListener('beforeprint', function () {
    document.querySelectorAll('[data-count]').forEach(finalValue);
  });

  function init() {
    var slides = Array.prototype.slice.call(document.querySelectorAll('.slide'));
    if (!slides.length) return;
    // initial static values (also works with JS disabled)
    document.querySelectorAll('[data-count]').forEach(finalValue);
    var active = document.querySelector('.slide.is-active') || slides[0];
    activate(active);

    var deck = document.querySelector('.deck') || document.body;
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var el = muts[i].target;
        if (el.classList && el.classList.contains('slide') && el.classList.contains('is-active')) {
          activate(el);
          break;
        }
      }
    });
    slides.forEach(function (s) { mo.observe(s, { attributes: true, attributeFilter: ['class'] }); });

    // re-run when the window returns from print / tab switch
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) {
        var a = document.querySelector('.slide.is-active');
        if (a) activate(a);
      }
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
