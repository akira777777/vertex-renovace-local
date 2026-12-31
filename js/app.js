import { initI18n, setLanguage, setCurrency, setPricingTab, t } from './i18n.js';
import { initCalculator, applyPresetConfig } from './calculator.js';
import { initCatalog } from './catalog.js';
import { initPortfolio } from './portfolio.js';

const APP_EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const APP_LEADS_STORAGE_KEY = 'vertex_leads_log';

const APP_CALC_PRESETS = {
  turnkey: { mode: 'new-build', tier: 'standard', plot: 'flat', wall: 'ceramic', addons: [] },
  shell: { mode: 'new-build', tier: 'shell', plot: 'flat', wall: 'ceramic', addons: [] },
  renovation: { mode: 'renovation', tier: 'medium', plot: 'flat', addons: [] },
  facade: { mode: 'renovation', tier: 'medium', plot: 'flat', addons: ['energy'] },
};

const APP_BRIEF_LABELS = {
  ru: {
    heading: 'VERTEX RENOVACE s.r.o. — КОПИЯ ЗАЯВКИ',
    date: 'Дата',
    name: 'Имя',
    phone: 'Телефон',
    email: 'E-mail',
    location: 'Локация объекта',
    channel: 'Предпочитаемый способ связи',
    service: 'Услуга',
    summary: 'Расчёт из калькулятора',
    message: 'Комментарий',
    footer: 'Офис: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · mozharovich99@gmail.com',
  },
  cs: {
    heading: 'VERTEX RENOVACE s.r.o. — KOPIE POPTÁVKY',
    date: 'Datum',
    name: 'Jméno',
    phone: 'Telefon',
    email: 'E-mail',
    location: 'Lokalita objektu',
    channel: 'Preferovaný způsob kontaktu',
    service: 'Služba',
    summary: 'Odhad z kalkulačky',
    message: 'Poznámka',
    footer: 'Kancelář: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · mozharovich99@gmail.com',
  },
  en: {
    heading: 'VERTEX RENOVACE s.r.o. — INQUIRY BRIEF',
    date: 'Date',
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    location: 'Project location',
    channel: 'Preferred contact channel',
    service: 'Service',
    summary: 'Calculator estimate',
    message: 'Notes',
    footer: 'Office: Jindřicha Plachty 596/8, Smíchov, 150 00 Praha 5 · IČO: 29549639 · mozharovich99@gmail.com',
  },
};

let app_lastSubmittedBrief = '';
let app_lastSubmittedService = '';

function app_prefersReducedMotion() {
  return Boolean(
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
}

function app_wireLanguageAndCurrency() {
  const langBindings = [
    ['lang-ru', 'ru'],
    ['lang-cs', 'cs'],
    ['lang-en', 'en'],
  ];
  langBindings.forEach(([id, lang]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setLanguage(lang));
    }
  });

  const currBindings = [
    ['curr-czk', 'CZK'],
    ['curr-eur', 'EUR'],
  ];
  currBindings.forEach(([id, curr]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setCurrency(curr));
    }
  });
}

function app_wireTablistKeyboard(containerSelector, tabSelector) {
  const container = document.querySelector(containerSelector);
  if (!container) return;

  container.addEventListener('keydown', (event) => {
    const tabs = Array.from(container.querySelectorAll(tabSelector));
    if (!tabs.length) return;
    const currentIndex = tabs.indexOf(document.activeElement);
    if (currentIndex === -1) return;

    let nextIndex = -1;
    if (event.key === 'ArrowRight') {
      nextIndex = (currentIndex + 1) % tabs.length;
    } else if (event.key === 'ArrowLeft') {
      nextIndex = (currentIndex - 1 + tabs.length) % tabs.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== -1) {
      event.preventDefault();
      tabs[nextIndex].focus();
      tabs[nextIndex].click();
    }
  });
}

function app_wirePricingTabs() {
  const tabBindings = [
    ['tab-new-build', 'newBuild'],
    ['tab-renovation', 'renovation'],
    ['tab-stages', 'stages'],
    ['tab-trades', 'trades'],
  ];
  tabBindings.forEach(([id, tabKey]) => {
    const btn = document.getElementById(id);
    if (btn) {
      btn.addEventListener('click', () => setPricingTab(tabKey));
    }
  });
}

function app_wireMobileMenu() {
  const menuBtn = document.getElementById('mobile-menu-btn');
  const mobileNav = document.getElementById('mobile-nav');
  if (!menuBtn || !mobileNav) return;

  const syncMenuLabel = (isOpen) => {
    menuBtn.setAttribute('aria-label', t(isOpen ? 'menu_close' : 'menu_open'));
  };

  const setOpen = (isOpen) => {
    mobileNav.classList.toggle('open', isOpen);
    menuBtn.classList.toggle('open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
    if (isOpen) mobileNav.removeAttribute('inert');
    else mobileNav.setAttribute('inert', '');
    document.body.classList.toggle('nav-open', isOpen);
    syncMenuLabel(isOpen);
  };

  setOpen(false);

  menuBtn.addEventListener('click', () => {
    const nextOpen = !mobileNav.classList.contains('open');
    setOpen(nextOpen);
  });

  mobileNav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileNav.classList.contains('open')) {
      setOpen(false);
      menuBtn.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 1320 && mobileNav.classList.contains('open')) {
      setOpen(false);
    }
  });

  window.addEventListener('vertex:localechange', () => {
    syncMenuLabel(mobileNav.classList.contains('open'));
  });
}

function app_wireScrollChrome() {
  const header = document.getElementById('site-header');
  const links = Array.from(document.querySelectorAll('.nav-link, .mobile-nav-link'));
  const sections = [];
  const seen = new Set();
  links.forEach((link) => {
    const id = (link.getAttribute('href') || '').replace('#', '');
    if (!id || seen.has(id)) return;
    const section = document.getElementById(id);
    if (!section) return;
    seen.add(id);
    sections.push(section);
  });

  const mark = (id) => {
    links.forEach((link) => {
      const on = id !== '' && link.getAttribute('href') === `#${id}`;
      link.classList.toggle('is-current', on);
      if (on) link.setAttribute('aria-current', 'true');
      else link.removeAttribute('aria-current');
    });
  };

  let lastCurrent = null;
  let lastScrolled = null;
  let lastProgress = '';

  const updateChrome = () => {
    // Batch all DOM reads before writes to prevent forced synchronous reflows on scroll.
    const scrollY = window.scrollY;
    const line = scrollY + 140;
    let current = '';
    sections.forEach((section) => {
      if (section.offsetTop <= line) current = section.id;
    });

    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollY / maxScroll)).toFixed(4);
    const isScrolled = scrollY > 24;

    if (current !== lastCurrent) {
      lastCurrent = current;
      mark(current);
    }
    if (header) {
      if (isScrolled !== lastScrolled) {
        lastScrolled = isScrolled;
        header.classList.toggle('scrolled', isScrolled);
      }
      if (progress !== lastProgress) {
        lastProgress = progress;
        header.style.setProperty('--scroll-progress', progress);
      }
    }
  };

  let frame = 0;
  const onScroll = () => {
    if (frame) return;
    frame = window.requestAnimationFrame(() => {
      frame = 0;
      updateChrome();
    });
  };

  updateChrome();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function app_wireProcessBudgetHighlight() {
  const stageEls = Array.from(document.querySelectorAll('[data-budget-stage]'));
  if (!stageEls.length) return;

  const setActiveStage = (stageId) => {
    stageEls.forEach((el) => {
      el.classList.toggle('is-linked', stageId !== '' && el.getAttribute('data-budget-stage') === stageId);
    });
  };

  stageEls.forEach((el) => {
    const stageId = el.getAttribute('data-budget-stage') || '';
    if (!stageId) return;
    el.addEventListener('mouseenter', () => setActiveStage(stageId));
    el.addEventListener('mouseleave', () => setActiveStage(''));
    el.addEventListener('focus', () => setActiveStage(stageId));
    el.addEventListener('blur', () => setActiveStage(''));
    if (el.classList.contains('budget-seg') || el.classList.contains('budget-legend-item')) {
      el.addEventListener('click', () => {
        const card = document.querySelector(`.process-step[data-budget-stage="${stageId}"]`);
        if (card) {
          card.scrollIntoView({
            behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
            block: 'nearest',
          });
          setActiveStage(stageId);
        }
      });
    }
  });
}

function app_wireFaqAccordion() {
  const items = Array.from(document.querySelectorAll('.faq-item'));
  if (!items.length) return;

  items.forEach((item, index) => {
    const questionBtn = item.querySelector('.faq-question');
    if (!questionBtn) return;

    const isDefaultOpen = index === 0;
    item.classList.toggle('open', isDefaultOpen);
    questionBtn.setAttribute('aria-expanded', String(isDefaultOpen));

    questionBtn.addEventListener('click', () => {
      const nextOpen = !item.classList.contains('open');
      items.forEach((other) => {
        const open = other === item && nextOpen;
        const button = other.querySelector('.faq-question');
        other.classList.toggle('open', open);
        if (button) button.setAttribute('aria-expanded', String(open));
      });
    });
  });
}

function app_wireTradeInquiries() {
  const select = document.getElementById('contact-service');
  if (!select) return;

  document.querySelectorAll('[data-inquiry-service]').forEach((link) => {
    link.addEventListener('click', () => {
      const value = link.getAttribute('data-inquiry-service');
      if (!value) return;
      const hasOption = Array.from(select.options).some((option) => option.value === value);
      if (!hasOption) return;
      select.value = value;
      select.classList.remove('is-picked');
      void select.offsetWidth;
      select.classList.add('is-picked');
    });
  });
}

function app_wireCalcPresets() {
  document.querySelectorAll('[data-calc-preset]').forEach((el) => {
    el.addEventListener('click', (event) => {
      const key = el.getAttribute('data-calc-preset');
      const preset = key ? APP_CALC_PRESETS[key] : null;
      if (!preset) return;

      event.preventDefault();
      if (typeof applyPresetConfig === 'function') {
        applyPresetConfig({
          mode: preset.mode,
          tier: preset.tier,
          plot: preset.plot,
          wall: preset.wall,
          addons: [...preset.addons],
        });
      }
    });
  });
}

function app_wireSmoothAnchors() {
  const links = document.querySelectorAll('a[href^="#"]');
  links.forEach((link) => {
    // Modal CTA and service calculator preset links manage their own actions & scrolling.
    if (link.id === 'modal-cta' || link.hasAttribute('data-calc-preset')) return;

    link.addEventListener('click', (event) => {
      const href = link.getAttribute('href');
      if (!href || href === '#') return;

      const targetId = href.slice(1);
      const target = document.getElementById(targetId);
      if (!target) return;

      event.preventDefault();
      target.scrollIntoView({
        behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });

      if (window.history && typeof window.history.pushState === 'function') {
        window.history.pushState(null, '', href);
      }
    });
  });
}

function app_wireScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window) || app_prefersReducedMotion()) {
    elements.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -40px 0px',
    },
  );

  elements.forEach((el) => observer.observe(el));
}

function app_appendLeadRecord(record) {
  try {
    const raw = window.localStorage.getItem(APP_LEADS_STORAGE_KEY);
    const list = raw ? JSON.parse(raw) : [];
    const nextList = Array.isArray(list) ? list : [];
    nextList.push(record);
    const capped = nextList.length > 50 ? nextList.slice(-50) : nextList;
    window.localStorage.setItem(APP_LEADS_STORAGE_KEY, JSON.stringify(capped));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
}

function app_buildBriefText(record, channelLabel) {
  const docLang = document.documentElement.lang;
  const labels = APP_BRIEF_LABELS[docLang] || APP_BRIEF_LABELS.ru;
  const lines = [
    labels.heading,
    '========================================',
    `${labels.date}: ${record.timestamp}`,
    `${labels.name}: ${record.name}`,
    `${labels.phone}: ${record.phone}`,
    `${labels.email}: ${record.email}`,
  ];

  if (record.location) lines.push(`${labels.location}: ${record.location}`);
  if (channelLabel || record.channel) lines.push(`${labels.channel}: ${channelLabel || record.channel}`);
  if (record.service) lines.push(`${labels.service}: ${record.service}`);
  if (record.summary) lines.push(`${labels.summary}: ${record.summary}`);
  if (record.message) {
    lines.push('');
    lines.push(`${labels.message}:`);
    lines.push(record.message);
  }

  lines.push('');
  lines.push('----------------------------------------');
  lines.push(labels.footer);
  return lines.join('\n');
}

function app_wireDownloadBrief() {
  const downloadBtn = document.getElementById('download-brief-btn');
  if (!downloadBtn) return;

  downloadBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    const blob = new Blob([app_lastSubmittedBrief], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'vertex-renovace-request.txt';
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
}

function app_fallbackCopyText(text) {
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return Boolean(ok);
  } catch {
    return false;
  }
}

function app_wireCopyBrief() {
  const copyBtn = document.getElementById('copy-brief-btn');
  if (!copyBtn) return;

  let copyTimer = null;
  const showDone = () => {
    copyBtn.textContent = t('form_copied_brief');
    if (copyTimer) window.clearTimeout(copyTimer);
    copyTimer = window.setTimeout(() => {
      copyTimer = null;
      copyBtn.textContent = t('form_copy_brief');
    }, 2000);
  };

  copyBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(app_lastSubmittedBrief)
        .then(showDone)
        .catch(() => {
          if (app_fallbackCopyText(app_lastSubmittedBrief)) showDone();
        });
    } else if (app_fallbackCopyText(app_lastSubmittedBrief)) {
      showDone();
    }
  });

  window.addEventListener('vertex:localechange', () => {
    if (!copyTimer) {
      copyBtn.textContent = t('form_copy_brief');
    }
  });
}

function app_wireOpenMail() {
  const mailBtn = document.getElementById('open-mail-btn');
  if (!mailBtn) return;

  mailBtn.addEventListener('click', () => {
    if (!app_lastSubmittedBrief) return;
    const serviceLabel = app_lastSubmittedService || 'poptávka';
    const subject = `Vertex Renovace — ${serviceLabel}`;
    const href = `mailto:mozharovich99@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(app_lastSubmittedBrief)}`;
    window.location.href = href;
  });
}

function app_wireContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;

  const nameInput = document.getElementById('contact-name');
  const phoneInput = document.getElementById('contact-phone');
  const emailInput = document.getElementById('contact-email');
  const locationInput = document.getElementById('contact-location');
  const channelSelect = document.getElementById('contact-channel');
  const serviceSelect = document.getElementById('contact-service');
  const messageInput = document.getElementById('contact-message');
  const calcSummaryEl = document.getElementById('contact-calc-summary');
  const errorEl = document.getElementById('contact-error');
  const successEl = document.getElementById('contact-success');
  const successDetailEl = document.getElementById('contact-success-detail');

  const requiredFields = [nameInput, phoneInput, emailInput].filter(Boolean);

  const clearFieldInvalid = (input) => {
    if (!input) return;
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
  };

  const markFieldInvalid = (input) => {
    if (!input) return;
    input.setAttribute('aria-invalid', 'true');
    if (errorEl) input.setAttribute('aria-describedby', 'contact-error');
  };

  const hideError = () => {
    if (!errorEl) return;
    errorEl.textContent = '';
    errorEl.classList.add('hidden');
  };

  const showError = (message) => {
    if (!errorEl) return;
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
    if (successEl) successEl.classList.add('hidden');
  };

  requiredFields.forEach((input) => {
    input.addEventListener('input', () => {
      clearFieldInvalid(input);
      if (errorEl && !errorEl.classList.contains('hidden')) {
        hideError();
      }
    });
  });

  app_wireDownloadBrief();
  app_wireCopyBrief();
  app_wireOpenMail();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    requiredFields.forEach(clearFieldInvalid);

    const name = nameInput ? nameInput.value.trim() : '';
    const phone = phoneInput ? phoneInput.value.trim() : '';
    const email = emailInput ? emailInput.value.trim() : '';
    const location = locationInput ? locationInput.value.trim() : '';
    const message = messageInput ? messageInput.value.trim() : '';

    if (!name || !phone || !email) {
      const emptyInputs = [
        [name, nameInput],
        [phone, phoneInput],
        [email, emailInput],
      ]
        .filter(([val, el]) => !val && el)
        .map(([, el]) => el);
      emptyInputs.forEach(markFieldInvalid);
      showError(t('form_err_required'));
      if (emptyInputs[0]) emptyInputs[0].focus();
      return;
    }

    if (!APP_EMAIL_PATTERN.test(email)) {
      markFieldInvalid(emailInput);
      showError(t('form_err_email'));
      if (emailInput) emailInput.focus();
      return;
    }

    const phoneDigits = phone.replace(/\D/g, '');
    if (phoneDigits.length < 9) {
      markFieldInvalid(phoneInput);
      showError(t('form_err_phone'));
      if (phoneInput) phoneInput.focus();
      return;
    }

    hideError();

    const channel = channelSelect ? channelSelect.value : '';
    const channelLabel = channelSelect && channelSelect.selectedIndex >= 0
      ? channelSelect.options[channelSelect.selectedIndex].textContent.trim()
      : '';

    const selectedService = serviceSelect && serviceSelect.selectedIndex >= 0
      ? serviceSelect.options[serviceSelect.selectedIndex].textContent.trim()
      : '';

    const summaryText = calcSummaryEl && !calcSummaryEl.classList.contains('hidden')
      ? calcSummaryEl.textContent.trim()
      : '';

    const leadRecord = {
      timestamp: new Date().toISOString(),
      name,
      phone,
      email,
      location,
      channel,
      service: selectedService,
      message,
      summary: summaryText,
    };

    app_appendLeadRecord(leadRecord);
    app_lastSubmittedBrief = app_buildBriefText(leadRecord, channelLabel);
    app_lastSubmittedService = selectedService;

    if (successDetailEl) {
      const parts = [name];
      if (location) parts.push(location);
      if (channelLabel) parts.push(channelLabel);
      if (selectedService) parts.push(selectedService);
      if (summaryText) parts.push(summaryText);
      successDetailEl.textContent = parts.join(' · ');
    }

    if (successEl) {
      successEl.classList.remove('hidden');
      successEl.scrollIntoView({
        behavior: app_prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'nearest',
      });
    }

    form.reset();

    if (calcSummaryEl) {
      calcSummaryEl.textContent = '';
      calcSummaryEl.classList.add('hidden');
    }
  });
}

function app_bootstrap() {
  initI18n();
  initCalculator();
  initCatalog();
  initPortfolio();

  app_wireLanguageAndCurrency();
  app_wirePricingTabs();
  app_wireTablistKeyboard('.pricing-tabs', '.tab-btn');
  app_wireTablistKeyboard('#portfolio-filters', '.filter-btn');
  app_wireMobileMenu();
  app_wireScrollChrome();
  app_wireProcessBudgetHighlight();
  app_wireFaqAccordion();
  app_wireCalcPresets();
  app_wireTradeInquiries();
  app_wireSmoothAnchors();
  app_wireScrollReveal();
  app_wireContactForm();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', app_bootstrap);
} else {
  app_bootstrap();
}
