// Shared code for every page: mobile menu, language switcher,
// contact details from config.js, and the contact form.

const LANGS = ['en', 'tr', 'el'];
const LOCALES = { en: 'en-GB', tr: 'tr-TR', el: 'el-GR' };

// A link like visa.html?lang=tr opens the page in Turkish (and remembers it).
(function langFromUrl() {
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if (LANGS.includes(fromUrl)) {
    try { localStorage.setItem('lang', fromUrl); } catch (e) { /* private mode */ }
    window.__langOverride = fromUrl;
  }
})();

function currentLang() {
  if (window.__langOverride) return window.__langOverride;
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch (e) { /* private mode */ }
  return LANGS.includes(saved) ? saved : 'en';
}

// Translate a key into the current language (falls back to English).
function t(key) {
  const lang = currentLang();
  return (I18N[lang] && I18N[lang][key]) || I18N.en[key] || key;
}

// Pick the right language from a { en, tr, el } object.
function tr(value) {
  if (value && typeof value === 'object') return value[currentLang()] || value.en;
  return value;
}

// Make text safe to put inside HTML (stops "<" etc. breaking the page).
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function applyLanguage() {
  const lang = currentLang();
  document.documentElement.lang = lang;

  document.querySelectorAll('[data-i18n]').forEach(el => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => {
    el.setAttribute('aria-label', t(el.dataset.i18nAria));
  });
  document.querySelectorAll('.lang-switch button').forEach(btn => {
    const active = btn.dataset.lang === lang;
    btn.classList.toggle('active', active);
    btn.setAttribute('aria-pressed', active);
  });

  const titleKey = document.body.dataset.titleKey;
  if (titleKey) {
    document.title = titleKey === 'title.home'
      ? 'Falcon Real Estate – ' + t(titleKey)
      : t(titleKey) + ' – Falcon Real Estate';
  }

  document.dispatchEvent(new CustomEvent('languagechange'));
}

function setLanguage(lang) {
  window.__langOverride = null;
  try { localStorage.setItem('lang', lang); } catch (e) { /* private mode */ }
  applyLanguage();
}

// ---------- Contact details from config.js ----------
function fillContactDetails() {
  const hrefFor = {
    phone: v => 'tel:' + v.replace(/[^\d+]/g, ''),
    whatsapp: v => 'https://wa.me/' + v.replace(/\D/g, ''),
    email: v => 'mailto:' + v,
    address: v => 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(v),
  };

  document.querySelectorAll('[data-contact]').forEach(el => {
    const key = el.dataset.contact;
    const value = (SITE[key] || '').trim();
    if (!value) { el.hidden = true; return; }
    const link = el.matches('a') ? el : el.querySelector('a');
    if (link && hrefFor[key]) {
      link.href = hrefFor[key](value);
      // WhatsApp and Google Maps open in a new tab.
      if (key === 'whatsapp' || key === 'address') { link.target = '_blank'; link.rel = 'noopener'; }
    }
    const text = el.querySelector('[data-value]');
    if (text) text.textContent = value;
  });

  // Hide a whole block (e.g. "Contact details") if nothing in it is filled in.
  document.querySelectorAll('[data-contact-block]').forEach(block => {
    if (!block.querySelector('[data-contact]:not([hidden])')) block.hidden = true;
  });

  // Contact page: centre the form when there are no details to show beside it.
  const layout = document.getElementById('contact-layout');
  const aside = layout && layout.querySelector('.contact-details');
  if (aside && aside.hidden) layout.classList.add('single');
}

// ---------- Contact form (Formspree) ----------
function setupContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const status = form.querySelector('.form-status');
  const button = form.querySelector('button[type="submit"]');
  const showStatus = (key, kind) => {
    status.textContent = t(key);
    status.className = 'form-status ' + kind;
  };

  // Pre-fill the message when coming from a project ("Ask about this project"),
  // or from one apartment in its table (?project=etolikou-77&unit=G1).
  const params = new URLSearchParams(location.search);
  const projectId = params.get('project');
  if (projectId && typeof projects !== 'undefined') {
    const p = projects.find(x => x.id === projectId);
    if (p) {
      const unit = (p.units || []).find(u => u.unit === params.get('unit'));
      const unitText = unit ? ', ' + t('form.unit') + ' ' + unit.unit : '';
      form.querySelector('[name="Project"]').value = p.name.en + (unit ? ', unit ' + unit.unit : '') + ' (' + p.id + ')';
      const message = form.querySelector('#message');
      if (!message.value) message.value = t('form.projectPrefix') + ' ' + tr(p.name) + unitText + '\n\n';
    }
  }

  form.addEventListener('submit', async event => {
    event.preventDefault();
    form.querySelector('[name="Language"]').value = currentLang();

    // No Formspree form yet: open the visitor's email app with the message
    // already written, so no enquiry is lost.
    if (!SITE.formspreeId) {
      if (!SITE.email) { showStatus('form.error', 'error'); return; }
      const v = name => (form.querySelector(`[name="${name}"]`).value || '').trim();
      const body = [
        v('Message'), '',
        v('First Name') + ' ' + v('Last Name'),
        v('email'), v('Phone'),
        v('Project') ? 'Project: ' + v('Project') : '',
        'Interest: ' + v('Interest'),
      ].filter((line, i) => line || i === 1).join('\n');
      location.href = 'mailto:' + SITE.email +
        '?subject=' + encodeURIComponent('Falcon Real Estate website' + (v('Project') ? ' – ' + v('Project') : '')) +
        '&body=' + encodeURIComponent(body);
      showStatus('form.mailto', 'success');
      return;
    }

    button.disabled = true;
    button.textContent = t('form.sending');
    try {
      const response = await fetch('https://formspree.io/f/' + SITE.formspreeId, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) throw new Error('Formspree returned ' + response.status);
      form.reset();
      showStatus('form.success', 'success');
    } catch (err) {
      console.error(err);
      showStatus('form.error', 'error');
    } finally {
      button.disabled = false;
      button.textContent = t('form.send');
    }
  });
}

// ---------- Start ----------
document.addEventListener('DOMContentLoaded', () => {
  // Mobile menu
  const burger = document.querySelector('.hamburger');
  const nav = document.getElementById('main-nav');
  if (burger && nav) {
    const setMenu = open => {
      nav.classList.toggle('show', open);
      burger.setAttribute('aria-expanded', open);
      document.body.classList.toggle('menu-open', open);
    };
    burger.addEventListener('click', () => setMenu(!nav.classList.contains('show')));
    // The Esc key closes the menu and puts the keyboard focus back on the button.
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('show')) { setMenu(false); burger.focus(); }
    });
  }

  // Highlight the current page in the menu
  let page = location.pathname.split('/').pop() || 'index.html';
  if (page === 'project.html') page = 'projects.html'; // one project counts as "Projects"
  document.querySelectorAll('#main-nav a').forEach(a => {
    if (a.getAttribute('href') === page) a.setAttribute('aria-current', 'page');
  });

  // Header shadow once you scroll
  const header = document.querySelector('.site-header');
  const onScroll = () => header && header.classList.toggle('scrolled', window.scrollY > 10);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  document.querySelectorAll('.lang-switch button').forEach(btn => {
    btn.addEventListener('click', () => setLanguage(btn.dataset.lang));
  });
  document.querySelectorAll('[data-year]').forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  fillContactDetails();
  setupContactForm();
  applyLanguage();
});
