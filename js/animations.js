/* Scroll reveal, process timeline and the interactive order example.
   Everything still works, without movement, when reduced motion is requested. */
(function () {
  'use strict';

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* Scroll reveal: only content that starts below the screen is ever hidden */
  if (!reduced && 'IntersectionObserver' in window) {
    var targets = document.querySelectorAll('.section-head, .split > *, .service-group, .tabs, .reasons, .tech > li, .contact-grid > *, .principles, .facts-layout > *');
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) { return; }
        entry.target.classList.add('is-in');
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -8% 0px' });
    targets.forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight) {
        el.classList.add('reveal');
        observer.observe(el);
      }
    });
    /* The sticky group headings need an untransformed parent once revealed */
    document.addEventListener('transitionend', function (event) {
      if (event.target.classList && event.target.classList.contains('is-in')) {
        event.target.classList.remove('reveal', 'is-in');
      }
    });
  }

  /* Timeline: the line follows the reader down the seven stages */
  var timeline = document.querySelector('[data-timeline]');
  if (timeline && !reduced) {
    var steps = Array.from(timeline.querySelectorAll('.step'));
    var waiting = false;
    var draw = function () {
      waiting = false;
      var line = window.innerHeight * 0.62;
      var first = steps[0].getBoundingClientRect().top + 26;
      var last = steps[steps.length - 1].getBoundingClientRect().top + 26;
      var progress = Math.max(0, Math.min(1, (line - first) / (last - first)));
      timeline.style.setProperty('--line-length', (last - first) + 'px');
      timeline.style.setProperty('--progress', progress.toFixed(4));
      steps.forEach(function (step) {
        step.classList.toggle('is-pending', step.getBoundingClientRect().top + 26 > line + 1);
      });
    };
    var request = function () {
      if (!waiting) { waiting = true; window.requestAnimationFrame(draw); }
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    draw();
  }

  /* Interactive order example. All figures are sample data. */
  var demo = document.querySelector('[data-demo]');
  if (!demo) { return; }

  var PRICE = 3200;
  var START = { qty: 12, stock: 48, reorder: 40, receivable: 214500, queue: 3, week: 186000 };
  var qty = START.qty;
  var confirmed = false;
  var timers = [];

  var qtyOut = demo.querySelector('[data-qty]');
  var totalOut = demo.querySelector('[data-total]');
  var weekOut = demo.querySelector('[data-week]');
  var today = demo.querySelector('[data-today]');
  var confirmButton = demo.querySelector('[data-confirm]');
  var stepButtons = Array.from(demo.querySelectorAll('[data-step]'));
  var message = document.querySelector('[data-demo-message]');
  var introText = message.textContent;

  function money(value) { return value.toLocaleString('en-US'); }

  function setModule(name, value, status, updated) {
    var el = demo.querySelector('[data-module="' + name + '"]');
    el.querySelector('[data-value]').textContent = value;
    el.querySelector('[data-status]').textContent = status;
    el.classList.toggle('is-updated', updated);
  }

  function showOrder() {
    qtyOut.textContent = qty;
    totalOut.textContent = 'BDT ' + money(qty * PRICE);
    stepButtons[0].disabled = confirmed || qty <= 1;
    stepButtons[1].disabled = confirmed || qty >= START.stock;
  }

  function reset() {
    timers.forEach(window.clearTimeout);
    timers = [];
    confirmed = false;
    qty = START.qty;
    setModule('stock', START.stock, 'Above reorder level', false);
    setModule('accounts', money(START.receivable), 'No new invoice', false);
    setModule('delivery', START.queue, 'Next pickup scheduled', false);
    weekOut.textContent = money(START.week);
    today.style.setProperty('--h', '22%');
    confirmButton.textContent = 'Confirm order';
    message.textContent = introText;
    demo.classList.remove('is-sending');
    showOrder();
  }

  function applyOrder() {
    var total = qty * PRICE;
    var left = START.stock - qty;
    setModule('stock', left, left === 0 ? 'Out of stock, reorder now' : left <= START.reorder ? 'Reorder suggested' : 'Above reorder level', true);
    setModule('accounts', money(START.receivable + total), 'Invoice INV-2207 created', true);
    setModule('delivery', START.queue + 1, 'SO-1042 ready to pack', true);
    weekOut.textContent = money(START.week + total);
    today.style.setProperty('--h', Math.min(96, 22 + total / 1700).toFixed(0) + '%');
    message.textContent = 'One entry updated stock, accounts and delivery. Nobody typed it twice.';
  }

  demo.addEventListener('click', function (event) {
    var step = event.target.closest('[data-step]');
    if (step && !confirmed) {
      qty = Math.max(1, Math.min(START.stock, qty + Number(step.dataset.step)));
      showOrder();
      return;
    }
    if (!event.target.closest('[data-confirm]')) { return; }
    if (confirmed) { reset(); return; }
    confirmed = true;
    confirmButton.textContent = 'Start again';
    showOrder();
    if (reduced) { applyOrder(); return; }
    demo.classList.add('is-sending');
    timers.push(window.setTimeout(applyOrder, 650));
  });

  showOrder();
})();
