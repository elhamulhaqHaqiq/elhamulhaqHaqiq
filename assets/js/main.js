/* ==========================================================================
   Elhamulhaq Haqiq — Portfolio interactions
   ========================================================================== */
(function () {
  'use strict';

  var root = document.documentElement;
  var body = document.body;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Theme toggle ---------- */
  var themeBtn = document.getElementById('theme-toggle');
  var themeMeta = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    root.setAttribute('data-theme', theme);
    if (themeMeta) themeMeta.setAttribute('content', theme === 'dark' ? '#070b14' : '#f7f8fc');
    themeBtn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }
  applyTheme(root.getAttribute('data-theme') || 'dark');

  themeBtn.addEventListener('click', function () {
    var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });

  /* ---------- Mobile navigation ---------- */
  var navToggle = document.getElementById('nav-toggle');
  var navLinks = document.getElementById('nav-links');

  function setNav(open) {
    body.classList.toggle('nav-open', open);
    navToggle.setAttribute('aria-expanded', String(open));
    navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }
  navToggle.addEventListener('click', function () {
    setNav(!body.classList.contains('nav-open'));
  });
  navLinks.addEventListener('click', function (e) {
    if (e.target.closest('a')) setNav(false);
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      setNav(false);
      navToggle.focus();
    }
  });
  document.addEventListener('click', function (e) {
    if (body.classList.contains('nav-open') && !e.target.closest('.nav')) setNav(false);
  });
  window.matchMedia('(min-width: 981px)').addEventListener('change', function (mq) {
    if (mq.matches) setNav(false);
  });

  /* ---------- Scroll: header state, progress bar, back-to-top ---------- */
  var header = document.getElementById('header');
  var progress = document.querySelector('.scroll-progress');
  var toTop = document.getElementById('to-top');
  var ticking = false;

  function onScroll() {
    var y = window.scrollY;
    var max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle('is-scrolled', y > 20);
    toTop.classList.toggle('is-visible', y > 600);
    progress.style.transform = 'scaleX(' + (max > 0 ? y / max : 0) + ')';
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
  }, { passive: true });
  onScroll();

  /* ---------- Active nav link (scroll spy) ---------- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.nav__link'));
  var sections = links
    .map(function (l) { return document.querySelector(l.getAttribute('href')); })
    .filter(Boolean);

  if ('IntersectionObserver' in window) {
    var spy = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        links.forEach(function (l) {
          var active = l.getAttribute('href') === id;
          l.classList.toggle('is-active', active);
          if (active) l.setAttribute('aria-current', 'true'); else l.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(function (s) { spy.observe(s); });

    // Clear the highlight when back at the top (hero)
    var hero = document.getElementById('home');
    new IntersectionObserver(function (entries) {
      if (entries[0].isIntersecting) links.forEach(function (l) { l.classList.remove('is-active'); l.removeAttribute('aria-current'); });
    }, { rootMargin: '-45% 0px -50% 0px' }).observe(hero);
  }

  /* ---------- Reveal on scroll (with light stagger) ---------- */
  var reveals = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduceMotion) {
    var revealObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var el = entry.target;
        var siblings = Array.prototype.filter.call(el.parentElement.children, function (c) {
          return c.classList.contains('reveal');
        });
        var index = siblings.indexOf(el);
        el.style.transitionDelay = Math.min(index, 6) * 70 + 'ms';
        el.classList.add('is-visible');
        revealObs.unobserve(el);
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    reveals.forEach(function (el) { revealObs.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-visible'); });
  }

  /* ---------- Animated counters ---------- */
  var counters = document.querySelectorAll('[data-count]');
  function runCounter(el) {
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (reduceMotion) { el.textContent = target; return; }
    var duration = 1400;
    var start = null;
    function step(ts) {
      if (!start) start = ts;
      var p = Math.min((ts - start) / duration, 1);
      var eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(eased * target);
      if (p < 1) window.requestAnimationFrame(step);
    }
    window.requestAnimationFrame(step);
  }
  if ('IntersectionObserver' in window) {
    var countObs = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { runCounter(entry.target); countObs.unobserve(entry.target); }
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { countObs.observe(c); });
  } else {
    counters.forEach(function (c) { c.textContent = c.getAttribute('data-count'); });
  }

  /* ---------- Typing effect ---------- */
  var typed = document.getElementById('typed');
  var roles = ['Software Engineer', 'Web Developer', 'Database Designer', 'Problem Solver', 'Hydro-Technical Engineer'];
  var dariRoles = ['انجنیر نرم‌افزار', 'انکشاف‌دهنده وب', 'طراح پایگاه داده', 'حل‌کننده مشکلات', 'انجنیر هایدروتخنیک'];
  var isDari = document.documentElement.lang === 'fa-AF';
  document.addEventListener('portfolio-language-change', function (event) {
    isDari = event.detail.language === 'fa';
    roles = isDari
      ? dariRoles
      : ['Software Engineer', 'Web Developer', 'Database Designer', 'Problem Solver', 'Hydro-Technical Engineer'];
    if (typed) typed.textContent = roles[0];
  });

  if (typed && !reduceMotion) {
    var roleIndex = 0;
    var charIndex = roles[0].length;
    var deleting = true;
    var pause = 1800;

    function tick() {
      var delay;
      if (deleting) {
        charIndex--;
        delay = 45;
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          delay = 350;
        }
      } else {
        charIndex++;
        delay = 85;
        if (charIndex === roles[roleIndex].length) {
          deleting = true;
          delay = pause;
        }
      }
      typed.textContent = roles[roleIndex].slice(0, charIndex) || '​';
      setTimeout(tick, delay);
    }
    setTimeout(tick, pause + 600);
  }

  /* ---------- Copy email ---------- */
  var toast = document.getElementById('toast');
  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 2200);
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        btn.classList.add('is-copied');
        showToast(isDari ? 'نشانی ایمیل کاپی شد' : 'Email address copied to clipboard');
        setTimeout(function () { btn.classList.remove('is-copied'); }, 2000);
      };
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done, function () { fallbackCopy(text); done(); });
      } else {
        fallbackCopy(text); done();
      }
    });
  });
  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
  }

  /* ---------- Contact form (opens the visitor's email app) ---------- */
  var form = document.getElementById('contact-form');
  var note = document.getElementById('form-note');
  var EMAIL = 'elhamulhaq2002@gmail.com';
  var emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = form.elements;
    var data = {
      name: f.namedItem('name').value.trim(),
      email: f.namedItem('email').value.trim(),
      subject: f.namedItem('subject').value.trim(),
      message: f.namedItem('message').value.trim()
    };

    var invalid = [];
    ['name', 'email', 'subject', 'message'].forEach(function (key) {
      var input = f.namedItem(key);
      var bad = !data[key] || (key === 'email' && !emailRe.test(data[key]));
      input.closest('.field').classList.toggle('has-error', bad);
      if (bad) invalid.push(input);
    });

    if (invalid.length) {
      note.textContent = isDari ? 'لطفاً تمام خانه‌ها را با معلومات درست و نشانی معتبر ایمیل خانه‌پُری کنید.' : 'Please fill in all fields with a valid email address.';
      note.className = 'form-note is-error';
      invalid[0].focus();
      return;
    }

    var bodyText = data.message + '\n\n— ' + data.name + '\n' + data.email;
    window.location.href = 'mailto:' + EMAIL +
      '?subject=' + encodeURIComponent(data.subject) +
      '&body=' + encodeURIComponent(bodyText);

    note.textContent = isDari ? 'برنامه ایمیل شما باز می‌شود؛ از تماس‌تان سپاس‌گزارم!' : 'Opening your email app… Thank you for reaching out!';
    note.className = 'form-note is-success';
    form.reset();
  });

  form.addEventListener('input', function (e) {
    var field = e.target.closest('.field');
    if (field) field.classList.remove('has-error');
  });

  /* ---------- Footer year ---------- */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
