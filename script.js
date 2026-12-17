/* TEKA portfolio — interactions */
(function () {
  'use strict';

  /* ---------- theme ---------- */
  var root = document.documentElement;
  var stored = null;
  try { stored = localStorage.getItem('teka-theme'); } catch (e) {}
  if (stored === 'light' || stored === 'dark') root.setAttribute('data-theme', stored);

  var themeBtn = document.getElementById('themeToggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('teka-theme', next); } catch (e) {}
    });
  }

  /* ---------- scroll progress ---------- */
  var bar = document.getElementById('scroll-progress');
  function onScroll() {
    var h = document.documentElement;
    var max = h.scrollHeight - h.clientHeight;
    var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
    if (bar) bar.style.width = pct + '%';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveal ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('in'); });
  }

  /* ---------- active section ---------- */
  var sections = ['work', 'about', 'stack', 'contact'].map(function (id) {
    return document.getElementById(id);
  }).filter(Boolean);
  var navLinks = Array.prototype.slice.call(document.querySelectorAll('.nav a, .mobile-dock a'));
  function markActive() {
    var pos = window.scrollY + window.innerHeight * 0.35;
    var current = '';
    sections.forEach(function (s) {
      if (s.offsetTop <= pos) current = s.id;
    });
    navLinks.forEach(function (a) {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }
  window.addEventListener('scroll', markActive, { passive: true });
  markActive();

  /* ---------- ide tabs ---------- */
  var tabs = document.querySelectorAll('.ide-tab');
  var panes = document.querySelectorAll('.ide-content .pane');
  var gutter = document.getElementById('ideGutter');
  tabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      tabs.forEach(function (t) { t.classList.remove('active'); });
      tab.classList.add('active');
      var key = tab.getAttribute('data-tab');
      panes.forEach(function (p) {
        p.classList.toggle('active', p.getAttribute('data-pane') === key);
      });
      if (gutter) {
        var lines = document.querySelector('.pane.active').textContent.split('\n').length;
        var out = [];
        for (var i = 1; i <= lines; i++) out.push(i);
        gutter.innerHTML = out.join('<br>');
      }
    });
  });

  /* ---------- run button ---------- */
  var runBtn = document.getElementById('runBtn');
  var consoleBox = document.getElementById('ideConsole');
  var consoleLines = document.getElementById('consoleLines');
  var closeBtn = document.getElementById('consoleClose');
  var running = false;

  var output = [
    { text: '> python teka.py', cls: 'dim', delay: 120 },
    { text: 'shipping  noor.apk .......... done', cls: 'ok', delay: 420 },
    { text: 'shipping  tekadev.dev ....... done', cls: 'ok', delay: 380 },
    { text: 'shipping  python series ..... in progress', cls: '', delay: 400 },
    { text: '"still learning"', cls: 'ok', delay: 320 }
  ];

  function typeLines() {
    running = true;
    consoleLines.innerHTML = '';
    var i = 0;
    function next() {
      if (i >= output.length) { running = false; return; }
      var line = output[i++];
      var el = document.createElement('div');
      el.className = line.cls;
      el.textContent = line.text;
      consoleLines.appendChild(el);
      setTimeout(next, line.delay);
    }
    next();
  }

  if (runBtn && consoleBox) {
    runBtn.addEventListener('click', function () {
      if (running) return;
      consoleBox.classList.add('open');
      typeLines();
    });
  }
  if (closeBtn) {
    closeBtn.addEventListener('click', function () {
      consoleBox.classList.remove('open');
    });
  }

  /* ---------- spotlight cards ---------- */
  document.querySelectorAll('.spotlight-card').forEach(function (card) {
    card.addEventListener('mousemove', function (e) {
      var r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  /* ---------- toast ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }

  /* WhatsApp links: gentle confirmation that a new tab opened */
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (a) {
    a.addEventListener('click', function () { showToast('Opening WhatsApp…'); });
  });
})();
