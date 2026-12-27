/* Navigation, tabs, back-to-top and footer year. No dependencies. */
(function () {
  'use strict';

  var header = document.querySelector('.site-header');
  var menuButton = document.querySelector('.menu-button');
  var nav = document.getElementById('site-nav');
  var toTop = document.querySelector('.to-top');

  /* Footer year */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* Header background and back-to-top button */
  function onScroll() {
    header.classList.toggle('is-scrolled', window.scrollY > 12);
    if (toTop) { toTop.classList.toggle('is-visible', window.scrollY > window.innerHeight); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  function setMenu(open) {
    header.classList.toggle('is-open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.querySelector('.menu-button__label').textContent = open ? 'Close' : 'Menu';
  }
  function isOpen() { return header.classList.contains('is-open'); }

  menuButton.addEventListener('click', function () { setMenu(!isOpen()); });
  nav.addEventListener('click', function (event) {
    if (event.target.closest('a')) { setMenu(false); }
  });
  document.addEventListener('click', function (event) {
    if (isOpen() && !header.contains(event.target)) { setMenu(false); }
  });
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && isOpen()) { setMenu(false); menuButton.focus(); }
  });
  header.addEventListener('focusout', function (event) {
    if (isOpen() && event.relatedTarget && !header.contains(event.relatedTarget)) { setMenu(false); }
  });
  window.matchMedia('(min-width: 1021px)').addEventListener('change', function (query) {
    if (query.matches) { setMenu(false); }
  });

  /* Highlight the section being read: main navigation on the home page,
     side navigation on longer pages */
  function spy(links, getId, value) {
    var pairs = links.map(function (link) {
      return { link: link, section: document.getElementById(getId(link)) };
    }).filter(function (pair) { return pair.section; });
    if (!pairs.length || !('IntersectionObserver' in window)) { return; }
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        pairs.forEach(function (pair) {
          if (pair.section !== entry.target) { return; }
          if (entry.isIntersecting) { pair.link.setAttribute('aria-current', value); }
          else { pair.link.removeAttribute('aria-current'); }
        });
      });
    }, { rootMargin: '-35% 0px -64% 0px' });
    pairs.forEach(function (pair) { observer.observe(pair.section); });
  }
  spy(Array.from(document.querySelectorAll('[data-spy]')), function (a) { return a.dataset.spy; }, 'location');
  spy(Array.from(document.querySelectorAll('.side-nav a')), function (a) { return a.hash.slice(1); }, 'location');

  /* Tabs: without JavaScript every panel is simply shown */
  document.querySelectorAll('[data-tabs]').forEach(function (root) {
    var tabs = Array.from(root.querySelectorAll('[role="tab"]'));
    var list = root.querySelector('[role="tablist"]');
    var narrow = window.matchMedia('(max-width: 1020px)');

    function select(tab, focus) {
      tabs.forEach(function (item) {
        var active = item === tab;
        item.setAttribute('aria-selected', String(active));
        item.tabIndex = active ? 0 : -1;
        document.getElementById(item.getAttribute('aria-controls')).hidden = !active;
      });
      if (narrow.matches) {
        list.scrollTo({ left: tab.offsetLeft - list.offsetLeft - 24, behavior: 'auto' });
      }
      if (focus) { tab.focus({ preventScroll: true }); }
    }
    function setOrientation() {
      list.setAttribute('aria-orientation', narrow.matches ? 'horizontal' : 'vertical');
    }
    root.addEventListener('click', function (event) {
      var tab = event.target.closest('[role="tab"]');
      if (tab) { select(tab, false); }
    });
    list.addEventListener('keydown', function (event) {
      var index = tabs.indexOf(document.activeElement);
      var next = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: tabs.length - 1 }[event.key];
      if (next === undefined || index < 0) { return; }
      event.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
    narrow.addEventListener('change', setOrientation);
    setOrientation();
    root.classList.add('has-tabs');
    select(tabs[0], false);
  });
})();
