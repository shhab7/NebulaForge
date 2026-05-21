// ============================================================
//  shared.js — NebulaForge Shared JavaScript
//  Handles: navbar scroll, mobile menu, language switching,
//           scroll-reveal, active nav link.
//  Edit this file to change site-wide behavior.
// ============================================================

// ── CURRENT LANGUAGE ─────────────────────────────────────────
// Persisted in localStorage so users keep their preference
function getLang() {
  return localStorage.getItem('nf_lang') || 'en';
}
function setLang(code) {
  localStorage.setItem('nf_lang', code);
  applyLang(code);
}

// ── APPLY LANGUAGE ────────────────────────────────────────────
// Elements with data-i18n="key" get their text from TRANSLATIONS
function applyLang(code) {
  const html = document.documentElement;
  const langObj = LANGUAGES.find(l => l.code === code);
  html.setAttribute('lang', code);
  html.setAttribute('dir', langObj ? langObj.dir : 'ltr');

  // Translate all [data-i18n] elements
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const keys = el.getAttribute('data-i18n').split('.');
    let val = TRANSLATIONS[code];
    keys.forEach(k => { val = val ? val[k] : undefined; });
    if (val !== undefined) el.textContent = val;
  });

  // Update lang button label
  const btn = document.getElementById('langBtn');
  if (btn && langObj) {
    btn.querySelector('.lang-flag').textContent = langObj.flag;
    btn.querySelector('.lang-label').textContent = langObj.label;
  }

  // Mark active option in dropdown
  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.classList.toggle('active', opt.dataset.code === code);
  });

  // Fire page-specific lang hook if defined
  if (typeof onLangChange === 'function') onLangChange(code);
}

// ── BUILD NAVBAR ──────────────────────────────────────────────
function buildNavbar(activePage) {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const lang = getLang();
  const langObj = LANGUAGES.find(l => l.code === lang) || LANGUAGES[0];

  // Logo
  const logo = document.createElement('a');
  logo.href = 'hero.html';
  logo.className = 'nav-logo';
  logo.innerHTML = `
    <svg viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
      <polygon points="14,2 26,22 2,22" fill="none" stroke="#00f5ff" stroke-width="1.5"/>
      <polygon points="14,8 22,20 6,20" fill="rgba(0,245,255,0.15)" stroke="#c77dff" stroke-width="1"/>
      <circle cx="14" cy="14" r="2" fill="#00f5ff"/>
    </svg>
    ${COMPANY.name}`;

  // Nav links
  const ul = document.createElement('ul');
  ul.className = 'nav-links';
  NAV_LINKS.forEach(link => {
    const li = document.createElement('li');
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label[lang] || link.label['en'];
    a.setAttribute('data-i18n-nav', link.key);
    if (link.key === activePage) a.classList.add('active');
    li.appendChild(a);
    ul.appendChild(li);
  });

  // Language switcher
  const langSwitcher = document.createElement('div');
  langSwitcher.className = 'lang-switcher';
  langSwitcher.innerHTML = `
    <button class="lang-btn" id="langBtn" aria-label="Switch language">
      <span class="lang-flag">${langObj.flag}</span>
      <span class="lang-label">${langObj.label}</span>
      <svg width="10" height="6" viewBox="0 0 10 6" fill="none" style="margin-left:2px">
        <path d="M1 1l4 4 4-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
      </svg>
    </button>
    <div class="lang-dropdown" id="langDropdown">
      ${LANGUAGES.map(l => `
        <div class="lang-option ${l.code === lang ? 'active' : ''}" data-code="${l.code}">
          <span class="flag">${l.flag}</span>
          <span>${l.label}</span>
        </div>`).join('')}
    </div>`;

  // Right group
  const navRight = document.createElement('div');
  navRight.className = 'nav-right';
  navRight.appendChild(langSwitcher);

  // Hamburger
  const hamburger = document.createElement('button');
  hamburger.className = 'hamburger';
  hamburger.setAttribute('aria-label', 'Toggle menu');
  hamburger.innerHTML = '<span></span><span></span><span></span>';
  navRight.appendChild(hamburger);

  navbar.appendChild(logo);
  navbar.appendChild(ul);
  navbar.appendChild(navRight);

  // Mobile drawer
  const mobileMenu = document.createElement('div');
  mobileMenu.className = 'mobile-menu';
  mobileMenu.id = 'mobileMenu';
  NAV_LINKS.forEach(link => {
    const a = document.createElement('a');
    a.href = link.href;
    a.textContent = link.label[lang] || link.label['en'];
    a.setAttribute('data-i18n-nav', link.key);
    if (link.key === activePage) a.classList.add('active');
    mobileMenu.appendChild(a);
  });
  navbar.insertAdjacentElement('afterend', mobileMenu);

  // ── Events ──────────────────────────────────────────────────

  // Scroll → navbar shrink
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger toggle
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('open');
    mobileMenu.classList.toggle('open');
  });

  // Language dropdown toggle
  const langBtn = document.getElementById('langBtn');
  const langDropdown = document.getElementById('langDropdown');
  langBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    langDropdown.classList.toggle('open');
  });
  document.addEventListener('click', () => langDropdown.classList.remove('open'));

  // Language option selection
  langDropdown.querySelectorAll('.lang-option').forEach(opt => {
    opt.addEventListener('click', () => {
      setLang(opt.dataset.code);
      langDropdown.classList.remove('open');
      // Update nav link labels
      updateNavLabels();
    });
  });
}

// Update nav text after lang switch
function updateNavLabels() {
  const lang = getLang();
  document.querySelectorAll('[data-i18n-nav]').forEach(el => {
    const key = el.getAttribute('data-i18n-nav');
    const link = NAV_LINKS.find(l => l.key === key);
    if (link) el.textContent = link.label[lang] || link.label['en'];
  });
}

// ── SCROLL REVEAL ─────────────────────────────────────────────
function initScrollReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach(el => el.classList.add('visible'));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(el => obs.observe(el));
}

// ── BUILD FOOTER ──────────────────────────────────────────────
function buildFooter() {
  const lang = getLang();
  const footer = document.getElementById('footer');
  if (!footer) return;
  footer.innerHTML = `
    <div class="footer-logo">${COMPANY.name}</div>
    <span class="footer-copy">© ${COMPANY.founded}–${new Date().getFullYear()} ${COMPANY.name}. All rights reserved.</span>
    <div class="footer-links">
      <a href="#">Privacy</a>
      <a href="#">Terms</a>
      <a href="contact.html">Contact</a>
    </div>`;
}

// ── INIT ──────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const activePage = document.body.getAttribute('data-page') || '';

  // Clear navbar in case of hot-reload or cached HTML
  const navbar = document.getElementById('navbar');
  if (navbar) navbar.innerHTML = '';

  buildNavbar(activePage);
  buildFooter();

  // setTimeout(0) lets the page-specific inline <script> define
  // TRANSLATIONS and render functions before applyLang runs
  setTimeout(() => {
    applyLang(getLang());
    initScrollReveal();
  }, 0);
});
