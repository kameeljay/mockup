/* Generis Villas: tabs, filters and photo zoom. No libraries needed. */
(function () {
  // Homepage search box: Shortlet | Rent | Buy
  var qtabs = document.querySelectorAll('[data-qtab]');
  qtabs.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-qtab');
      qtabs.forEach(function (b) {
        var on = b === btn;
        b.setAttribute('aria-selected', on ? 'true' : 'false');
        b.style.background = on ? '#F26A0F' : '#fff';
        b.style.color = on ? '#000' : '#444';
      });
      document.querySelectorAll('[data-qgroup]').forEach(function (g) {
        g.style.display = g.getAttribute('data-qgroup') === key ? 'contents' : 'none';
      });
    });
  });

  // Search results: All | Shortlet | Rent | Buy
  var stabs = document.querySelectorAll('[data-stab]');
  function showTab(key) {
    stabs.forEach(function (b) {
      var on = b.getAttribute('data-stab') === key;
      b.setAttribute('aria-selected', on ? 'true' : 'false');
      b.style.background = on ? '#0B0B0B' : 'transparent';
      b.style.color = on ? '#fff' : '#3A3A3A';
    });
    var n = 0;
    document.querySelectorAll('[data-kind]').forEach(function (c) {
      var on = key === 'all' || c.getAttribute('data-kind') === key;
      c.style.display = on ? 'contents' : 'none';
      if (on) n++;
    });
    var count = document.querySelector('[data-count]');
    if (count) count.textContent = '1–' + n;
    document.querySelectorAll('[data-sgroup]').forEach(function (g) {
      var k = g.getAttribute('data-sgroup');
      var on = k === 'notsale' ? key !== 'sale' : k === key;
      g.style.display = on ? 'contents' : 'none';
    });
  }
  stabs.forEach(function (b) {
    b.addEventListener('click', function () { showTab(b.getAttribute('data-stab')); });
  });
  // Open a tab from the address, e.g. search.html#shortlet, #rent or #buy
  var start = { '#shortlet': 'short', '#rent': 'rent', '#buy': 'sale' }[location.hash];
  if (start && stabs.length) showTab(start);
  window.addEventListener('hashchange', function () {
    var k = { '#shortlet': 'short', '#rent': 'rent', '#buy': 'sale' }[location.hash];
    if (k && stabs.length) showTab(k);
  });

  // Photo zoom
  var backdrop = document.querySelector('[data-backdrop]');
  var openBox = null;
  function close() {
    if (!openBox) return;
    var id = openBox.getAttribute('data-zoombox');
    openBox.style.position = 'absolute'; openBox.style.zIndex = '1';
    openBox.style.top = '0'; openBox.style.left = '0';
    openBox.style.transform = 'none'; openBox.style.width = '100%';
    var cap = document.querySelector('[data-zoomcap="' + id + '"]');
    if (cap) cap.style.display = 'none';
    var btn = openBox.querySelector('[data-zoom]');
    if (btn) { btn.setAttribute('aria-label', 'Enlarge photo'); var t = btn.querySelector('span'); if (t) t.textContent = 'Zoom'; }
    if (backdrop) backdrop.hidden = true;
    openBox = null;
  }
  function open(box) {
    close();
    var id = box.getAttribute('data-zoombox');
    box.style.position = 'fixed'; box.style.zIndex = '60';
    box.style.top = '50%'; box.style.left = '50%';
    box.style.transform = 'translate(-50%, -50%)';
    box.style.width = 'min(900px, 94vw)';
    var cap = document.querySelector('[data-zoomcap="' + id + '"]');
    if (cap) cap.style.display = 'block';
    var btn = box.querySelector('[data-zoom]');
    if (btn) { btn.setAttribute('aria-label', 'Close enlarged photo'); var t = btn.querySelector('span'); if (t) t.textContent = 'Close'; }
    if (backdrop) backdrop.hidden = false;
    openBox = box;
  }
  document.querySelectorAll('[data-zoom]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var box = btn.closest('[data-zoombox]');
      if (openBox === box) close(); else open(box);
    });
  });
  if (backdrop) backdrop.addEventListener('click', close);
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
})();

/* Mobile menu and search filters */
(function () {
  var header = document.querySelector('.site-header');
  var toggle = document.querySelector('.nav-toggle');
  if (header && toggle) {
    toggle.addEventListener('click', function () {
      var open = header.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    header.querySelectorAll('.site-nav a').forEach(function (a) {
      a.addEventListener('click', function () {
        header.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.setAttribute('aria-label', 'Open menu');
      });
    });
  }
  var filters = document.querySelector('.filters');
  var ft = document.querySelector('.filters-toggle');
  if (filters && ft) {
    ft.addEventListener('click', function () {
      var open = filters.classList.toggle('is-open');
      ft.setAttribute('aria-expanded', open ? 'true' : 'false');
      ft.textContent = open ? 'Hide filters' : 'Show filters';
    });
  }
})();
