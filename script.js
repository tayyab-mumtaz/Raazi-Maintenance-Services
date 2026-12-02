// ============================================
// RAAZI MAINTENANCE SERVICES — SCRIPT
// ============================================

(function () {
  'use strict';

  const WA_NUMBER = '966592755670';
  let currentLang = localStorage.getItem('raazi-lang') || 'en';

  const htmlRoot = document.getElementById('html-root');
  const langToggle = document.getElementById('lang-toggle');
  const langLabel = document.getElementById('lang-label');
  const qrNote = document.getElementById('qr-note');

  function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('raazi-lang', lang);

    if (lang === 'ar') {
      htmlRoot.setAttribute('lang', 'ar');
      htmlRoot.setAttribute('dir', 'rtl');
      langLabel.textContent = 'English';
      document.title = 'خدمات رازي للصيانة — المدينة المنورة | Raazi Maintenance Services';
    } else {
      htmlRoot.setAttribute('lang', 'en');
      htmlRoot.setAttribute('dir', 'ltr');
      langLabel.textContent = 'عربي';
      document.title = 'Raazi Maintenance Services — Madinah | خدمات رازي للصيانة';
    }

    document.querySelectorAll('[data-en][data-ar]').forEach(el => {
      const text = el.getAttribute('data-' + lang);
      if (text) el.textContent = text;
    });

    if (qrNote) {
      const ph = qrNote.getAttribute('data-placeholder-' + lang);
      if (ph) qrNote.setAttribute('placeholder', ph);
    }

    const fallbackMsg = lang === 'ar'
      ? 'مرحباً بخدمات رازي للصيانة، أحتاج إلى مساعدة في خدمة بالمدينة المنورة.'
      : 'Hello Raazi Maintenance Services, I need help with a service in Madinah.';

    document.querySelectorAll('a[href*="wa.me"]').forEach(a => {
      const base = a.href.split('?')[0];
      const msg = a.getAttribute('data-wa-' + lang) || fallbackMsg;
      a.href = base + '?text=' + encodeURIComponent(msg);
    });
  }

  langToggle.addEventListener('click', () => {
    applyLanguage(currentLang === 'en' ? 'ar' : 'en');
  });

  applyLanguage(currentLang);

  // ---- INTERACTIVE QUICK-REQUEST BUILDER ----
  const chips = document.querySelectorAll('.qr-chip');
  const qrSubmit = document.getElementById('qr-submit');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');
    });
  });

  if (qrSubmit) {
    qrSubmit.addEventListener('click', () => {
      const activeChip = document.querySelector('.qr-chip.active');
      const serviceName = activeChip
        ? activeChip.getAttribute('data-service-' + currentLang)
        : (currentLang === 'ar' ? 'صيانة عامة' : 'General Maintenance');
      const note = qrNote ? qrNote.value.trim() : '';

      let msg;
      if (currentLang === 'ar') {
        msg = `مرحباً بخدمات رازي للصيانة، أحتاج إلى خدمة: ${serviceName} في المدينة المنورة.`;
        if (note) msg += ` التفاصيل: ${note}`;
      } else {
        msg = `Hello Raazi Maintenance Services, I need ${serviceName} in Madinah.`;
        if (note) msg += ` Details: ${note}`;
      }

      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    });
  }

  // ---- CATEGORY FILTER TABS ----
  const filterTabs = document.querySelectorAll('.filter-tab');
  const serviceCards = document.querySelectorAll('.bento-card');

  filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filter = tab.getAttribute('data-filter');
      serviceCards.forEach(card => {
        const match = filter === 'all' || card.getAttribute('data-category') === filter;
        card.classList.toggle('hidden', !match);
      });
    });
  });

  // ---- MOBILE HAMBURGER MENU ----
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('nav-links');
  const navbar = document.getElementById('navbar');
  let menuOpen = false;

  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    navLinks.classList.toggle('open', menuOpen);
    hamburger.setAttribute('aria-expanded', String(menuOpen));
  });

  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      menuOpen = false;
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    });
  });

  document.addEventListener('click', (e) => {
    if (menuOpen && !navbar.contains(e.target)) {
      menuOpen = false;
      navLinks.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
    }
  });

  // ---- ACTIVE NAV HIGHLIGHT ON SCROLL ----
  const sections = document.querySelectorAll('section[id]');
  const navAnchors = document.querySelectorAll('.nav-menu a[href^="#"]');

  function updateActiveNav() {
    const scrollY = window.scrollY + 120;
    let current = '';
    sections.forEach(sec => {
      if (sec.offsetTop <= scrollY) current = sec.getAttribute('id');
    });
    navAnchors.forEach(a => {
      a.classList.toggle('active', a.getAttribute('href') === '#' + current);
    });
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  updateActiveNav();
})();
