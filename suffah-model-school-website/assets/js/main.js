/* Suffah Model School - main.js */

(function () {
  const root = document.documentElement;

  // Language
  const storedLang = localStorage.getItem('sms_lang');
  const initialLang = storedLang === 'te' ? 'te' : 'en';
  setLang(initialLang);

  const langBtn = document.querySelector('[data-lang-toggle]');
  if (langBtn) {
    langBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-lang') === 'te' ? 'en' : 'te';
      setLang(next);
      localStorage.setItem('sms_lang', next);
    });
  }

  function setLang(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);

    // Update toggle label to show the OTHER language
    if (langBtn) {
      langBtn.textContent = lang === 'te' ? 'English' : 'తెలుగు';
      langBtn.setAttribute('aria-label', lang === 'te' ? 'Switch language to English' : 'భాషను తెలుగు కి మార్చండి');
    }
  }

  // Mobile nav
  const navToggle = document.querySelector('[data-nav-toggle]');
  const nav = document.querySelector('[data-nav]');

  if (navToggle && nav) {
    // Start closed; CSS will show it on desktop.
    nav.setAttribute('data-open', 'false');
    navToggle.setAttribute('aria-expanded', 'false');

    navToggle.addEventListener('click', () => {
      const isOpen = nav.getAttribute('data-open') === 'true';
      nav.setAttribute('data-open', String(!isOpen));
      navToggle.setAttribute('aria-expanded', String(!isOpen));
    });

    // Close on link click (mobile)
    nav.addEventListener('click', (e) => {
      const t = e.target;
      if (t && t.matches && t.matches('a')) {
        nav.setAttribute('data-open', 'false');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  const year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());

  // Contact form (placeholder)
  const form = document.querySelector('[data-contact-form]');
  const formStatus = document.querySelector('[data-form-status]');

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (formStatus) {
        formStatus.textContent = root.getAttribute('data-lang') === 'te'
          ? 'ధన్యవాదాలు! మీ సందేశం స్థానికంగా సేవ్ చేయబడింది (ఇది డెమో ఫారమ్).'
          : 'Thank you! Your message was saved locally (this is a demo form).';
      }

      try {
        const fd = new FormData(form);
        const entry = {
          name: String(fd.get('name') || ''),
          phone: String(fd.get('phone') || ''),
          message: String(fd.get('message') || ''),
          at: new Date().toISOString(),
        };
        const key = 'sms_contact_messages';
        const existing = JSON.parse(localStorage.getItem(key) || '[]');
        existing.push(entry);
        localStorage.setItem(key, JSON.stringify(existing));
      } catch (_) {
        // ignore
      }

      form.reset();
    });
  }
})();
