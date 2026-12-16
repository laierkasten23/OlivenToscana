import { SITE_CONFIG } from './config.js';
import { HARVESTS } from './harvests.js';
import {
  applyStaticTranslations,
  getLang,
  pickLocalized,
  setupLangSwitcher,
  t
} from './i18n.js';

const state = {
  selectedYear: HARVESTS[0]?.year ?? 2026,
  quantities: Object.fromEntries(SITE_CONFIG.canisters.map((c) => [c.sizeL, 0]))
};

document.documentElement.classList.add('js-ready');

function showToast(message) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    toast.classList.remove('is-visible');
  }, 2600);
}

function applyBrandConfig() {
  const { brand } = SITE_CONFIG;
  const lang = getLang();
  const subtitle = pickLocalized(brand.subtitle, lang);
  const region = pickLocalized(brand.region, lang);
  const tagline = pickLocalized(brand.tagline, lang);
  const footerNote = pickLocalized(brand.footerNote, lang);

  document.title = `${brand.name} · ${t('meta.titleSuffix')}`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc) {
    metaDesc.setAttribute('content', t('meta.description'));
  }

  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = brand.name;
  });
  document.querySelectorAll('[data-brand-subtitle]').forEach((el) => {
    el.textContent = subtitle;
  });
  document.querySelectorAll('[data-brand-region]').forEach((el) => {
    el.textContent = region;
  });

  const eyebrow = document.getElementById('hero-eyebrow');
  if (eyebrow) {
    eyebrow.textContent = `${tagline} · ${region}`;
  }

  const footerNoteEl = document.getElementById('footer-note');
  if (footerNoteEl) {
    footerNoteEl.textContent = footerNote;
  }
}

function setupMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const nav = document.getElementById('nav-links');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function renderCanisters(immediateVisible = false) {
  const grid = document.getElementById('canister-grid');
  if (!grid) return;

  const lang = getLang();

  grid.innerHTML = SITE_CONFIG.canisters
    .map((c) => {
      const badgeText = pickLocalized(c.badge, lang);
      const isFeatured = c.badgeKey === 'popular' || badgeText === 'Beliebt';
      const featuredClass = isFeatured ? ' canister-card--featured' : '';
      const badgeHtml = badgeText ? `<span class="canister-badge">${badgeText}</span>` : '';
      const visibleClass = immediateVisible ? ' is-visible' : '';
      return `
        <article class="canister-card${featuredClass} reveal${visibleClass}">
          ${badgeHtml}
          <div>
            <div class="canister-size">${c.sizeL} ${t('oil.sizeUnit')}</div>
            <div class="canister-tagline">${pickLocalized(c.tagline, lang)}</div>
            <p class="canister-desc">${pickLocalized(c.description, lang)}</p>
          </div>
          <div class="canister-footer">
            <span class="canister-note">${t('oil.onRequest')}</span>
            <button type="button" class="btn btn--secondary btn--sm" data-select-canister="${c.sizeL}">
              ${t('oil.selectBtn')}
            </button>
          </div>
        </article>
      `;
    })
    .join('');

  grid.querySelectorAll('[data-select-canister]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sizeL = Number(btn.dataset.selectCanister);
      state.quantities[sizeL] = (state.quantities[sizeL] || 0) + 1;
      updateStepperUI();
      updateMailPreview();
      document.getElementById('anfrage')?.scrollIntoView({ behavior: 'smooth' });
      showToast(t('oil.addedToast', { size: sizeL }));
    });
  });
}

function renderYearTabs() {
  const tabsEl = document.getElementById('year-tabs');
  if (!tabsEl) return;

  const lang = getLang();

  tabsEl.innerHTML = HARVESTS.map(
    (h) => `
      <button
        type="button"
        role="tab"
        class="year-tab${h.year === state.selectedYear ? ' is-active' : ''}"
        aria-selected="${h.year === state.selectedYear}"
        data-year="${h.year}"
      >
        ${pickLocalized(h.label, lang)}
      </button>
    `
  ).join('');

  tabsEl.querySelectorAll('[data-year]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.selectedYear = Number(btn.dataset.year);
      renderYearTabs();
      renderHarvestLab();
    });
  });
}

function renderHarvestLab() {
  const container = document.getElementById('harvest-lab-container');
  if (!container) return;

  const lang = getLang();
  const harvest = HARVESTS.find((h) => h.year === state.selectedYear) || HARVESTS[0];
  if (!harvest) return;

  const highlightCardsHtml = harvest.highlights
    .map((item) => {
      const fillClass = item.barMode === 'higher-is-better' ? 'lab-meter-fill lab-meter-fill--gold' : 'lab-meter-fill';
      return `
        <article class="lab-card">
          <div class="lab-card-top">
            <div>
              <div class="lab-card-title">${pickLocalized(item.title, lang)}</div>
              <div class="lab-card-italian">${item.labName || item.italianName || ''}</div>
            </div>
            <span class="lab-badge">${pickLocalized(item.badge, lang)}</span>
          </div>

          <div class="lab-value-row">
            <span class="lab-value">${pickLocalized(item.displayValue, lang)}</span>
            <span class="lab-unit">${pickLocalized(item.unit, lang)}</span>
          </div>

          <div class="lab-meter">
            <div class="lab-meter-track">
              <div class="${fillClass}" style="width: ${Math.max(6, Math.min(100, item.barPercent))}%"></div>
            </div>
            <span class="lab-benchmark">${pickLocalized(item.benchmarkLabel, lang)}</span>
          </div>

          <p class="lab-explanation">${pickLocalized(item.explanation, lang)}</p>
        </article>
      `;
    })
    .join('');

  let lastCategory = '';
  const parameterRowsHtml = harvest.allParameters
    .map((p) => {
      const cat = pickLocalized(p.category, lang);
      const groupRow =
        cat !== lastCategory
          ? `<tr class="lab-group-row"><td colspan="6">${cat}</td></tr>`
          : '';
      lastCategory = cat;
      const range = p.min === '–' && p.max === '–' ? t('lab.refFallback') : `${p.min} – ${p.max}`;
      const displayName = pickLocalized(p.displayName || p.germanName, lang);
      return `
        ${groupRow}
        <tr>
          <td><strong>${displayName}</strong><br><span style="font-size:0.78rem;color:var(--ink-subtle)">${p.name}</span></td>
          <td class="num">${p.value}</td>
          <td>${p.unit}</td>
          <td>${range}</td>
          <td style="color:var(--ink-muted)">${pickLocalized(p.note, lang)}</td>
        </tr>
      `;
    })
    .join('');

  const method = pickLocalized(harvest.method, lang);
  const location = pickLocalized(harvest.location, lang);

  container.innerHTML = `
    <div class="harvest-meta-bar">
      <div>
        <div class="meta-item-label">${t('lab.metaDate')}</div>
        <div class="meta-item-value">${harvest.analysisDate}</div>
      </div>
      <div>
        <div class="meta-item-label">${t('lab.metaMill')}</div>
        <div class="meta-item-value">${harvest.mill}</div>
      </div>
      <div>
        <div class="meta-item-label">${t('lab.metaClass')}</div>
        <div class="meta-item-value">${harvest.productClass}</div>
      </div>
      <div>
        <div class="meta-item-label">${t('lab.metaMethod')}</div>
        <div class="meta-item-value">${method} · #${harvest.batchRef}</div>
      </div>
    </div>

    <p class="harvest-summary-note">${pickLocalized(harvest.summaryNote, lang)}</p>

    <div class="lab-grid">
      ${highlightCardsHtml}
    </div>

    <div class="lab-accordion">
      <button
        type="button"
        class="lab-accordion-trigger"
        id="lab-accordion-btn"
        aria-expanded="false"
        aria-controls="lab-accordion-panel"
      >
        <span>${t('lab.accordionTrigger', { count: harvest.allParameters.length, year: harvest.year })}</span>
        <svg class="lab-accordion-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div class="lab-accordion-panel" id="lab-accordion-panel" hidden>
        <table class="lab-table">
          <thead>
            <tr>
              <th>${t('lab.thParam')}</th>
              <th>${t('lab.thValue')}</th>
              <th>${t('lab.thUnit')}</th>
              <th>${t('lab.thLimit')}</th>
              <th>${t('lab.thNote')}</th>
            </tr>
          </thead>
          <tbody>
            ${parameterRowsHtml}
          </tbody>
        </table>
        <p class="lab-privacy-note">
          ${t('lab.privacyNote', { method, date: harvest.analysisDate, location })}
        </p>
      </div>
    </div>
  `;

  const accBtn = document.getElementById('lab-accordion-btn');
  const accPanel = document.getElementById('lab-accordion-panel');
  if (accBtn && accPanel) {
    accBtn.addEventListener('click', () => {
      const expanded = accBtn.getAttribute('aria-expanded') === 'true';
      accBtn.setAttribute('aria-expanded', String(!expanded));
      accPanel.hidden = expanded;
    });
  }
}

function renderInquirySteppers() {
  const list = document.getElementById('inquiry-steppers');
  if (!list) return;

  list.innerHTML = SITE_CONFIG.canisters
    .slice()
    .sort((a, b) => b.sizeL - a.sizeL)
    .map(
      (c) => `
        <div class="stepper-box">
          <div class="stepper-title">${t('inquiry.canisterLabel', { size: c.sizeL })}</div>
          <div class="stepper-controls">
            <button type="button" class="stepper-btn" data-step="-1" data-size="${c.sizeL}" aria-label="${t('inquiry.decAria', { size: c.sizeL })}">−</button>
            <span class="stepper-count" id="stepper-count-${c.sizeL}">0</span>
            <button type="button" class="stepper-btn" data-step="1" data-size="${c.sizeL}" aria-label="${t('inquiry.incAria', { size: c.sizeL })}">+</button>
          </div>
        </div>
      `
    )
    .join('');

  list.querySelectorAll('[data-step]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const sizeL = Number(btn.dataset.size);
      const delta = Number(btn.dataset.step);
      state.quantities[sizeL] = Math.max(0, (state.quantities[sizeL] || 0) + delta);
      updateStepperUI();
      updateMailPreview();
    });
  });

  updateStepperUI();
}

function updateStepperUI() {
  let totalLiters = 0;
  const parts = [];

  for (const c of SITE_CONFIG.canisters.slice().sort((a, b) => b.sizeL - a.sizeL)) {
    const qty = state.quantities[c.sizeL] || 0;
    const el = document.getElementById(`stepper-count-${c.sizeL}`);
    if (el) el.textContent = String(qty);
    if (qty > 0) {
      totalLiters += qty * c.sizeL;
      parts.push(`${qty}× ${c.sizeL} L`);
    }
  }

  const summary = document.getElementById('inquiry-total-summary');
  if (summary) {
    summary.textContent =
      parts.length > 0
        ? t('inquiry.summaryFormat', { parts: parts.join(' · '), total: totalLiters })
        : t('inquiry.noneSelected');
  }
}

function getRecipients() {
  const primary = SITE_CONFIG.contact.primaryEmail.trim();
  const ccEntries = (SITE_CONFIG.contact.additionalEmails || []).filter(
    (item) => item.enabled && item.email && item.email.trim()
  );
  return { primary, ccEntries };
}

function renderRecipients() {
  const container = document.getElementById('recipient-list');
  if (!container) return;

  const { primary, ccEntries } = getRecipients();
  const rows = [
    `
      <div class="recipient-pill">
        <span>${primary}</span>
        <span class="recipient-tag">${t('inquiry.tagTo')}</span>
      </div>
    `,
    ...ccEntries.map(
      (cc) => `
        <div class="recipient-pill">
          <span>${cc.email}</span>
          <span class="recipient-tag">${cc.label || 'CC'}</span>
        </div>
      `
    )
  ];

  container.innerHTML = rows.join('');
}

function buildMailPayload() {
  const lang = getLang();
  const name = document.getElementById('inq-name')?.value.trim() || '';
  const location = document.getElementById('inq-location')?.value.trim() || '';
  const note = document.getElementById('inq-message')?.value.trim() || '';

  const orderLines = [];
  let totalLiters = 0;

  for (const c of SITE_CONFIG.canisters.slice().sort((a, b) => b.sizeL - a.sizeL)) {
    const qty = state.quantities[c.sizeL] || 0;
    if (qty > 0) {
      const sub = qty * c.sizeL;
      totalLiters += sub;
      orderLines.push(t('inquiry.mailLine', { qty, size: c.sizeL, sub }));
    }
  }

  const subjectPrefix = pickLocalized(SITE_CONFIG.contact.defaultSubjectPrefix, lang);
  const subject = `${subjectPrefix} – ${SITE_CONFIG.brand.name}${
    totalLiters > 0 ? ` (${totalLiters} L)` : ''
  }`;

  const bodyLines = [
    t('inquiry.mailGreeting'),
    '',
    t('inquiry.mailIntro', { brand: SITE_CONFIG.brand.name }),
    ''
  ];

  if (orderLines.length > 0) {
    bodyLines.push(t('inquiry.mailSelectedHeader'));
    bodyLines.push(...orderLines);
    bodyLines.push(t('inquiry.mailTotalLine', { total: totalLiters }));
    bodyLines.push('');
  } else {
    bodyLines.push(t('inquiry.mailGeneral'));
    bodyLines.push('');
  }

  if (note) {
    bodyLines.push(t('inquiry.mailNoteHeader'));
    bodyLines.push(note);
    bodyLines.push('');
  }

  bodyLines.push(t('inquiry.mailNameLine', { name: name || t('inquiry.mailNameMissing') }));
  if (location) {
    bodyLines.push(t('inquiry.mailLocationLine', { location }));
  }
  bodyLines.push('');
  bodyLines.push(t('inquiry.mailClosing'));

  const body = bodyLines.join('\n');
  const { primary, ccEntries } = getRecipients();
  const ccList = ccEntries.map((c) => c.email.trim());

  const params = [];
  if (ccList.length > 0) {
    params.push(`cc=${encodeURIComponent(ccList.join(','))}`);
  }
  params.push(`subject=${encodeURIComponent(subject)}`);
  params.push(`body=${encodeURIComponent(body)}`);

  const mailtoUrl = `mailto:${encodeURIComponent(primary)}?${params.join('&')}`;
  return { subject, body, primary, ccList, mailtoUrl };
}

function updateMailPreview() {
  const preview = document.getElementById('mail-preview');
  if (!preview) return;
  const { subject, body } = buildMailPayload();
  preview.textContent = `${t('inquiry.previewSubjectPrefix')} ${subject}\n\n${body}`;
}

function setupInquiryForm() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;

  ['inq-name', 'inq-location', 'inq-message'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', updateMailPreview);
  });

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const nameInput = document.getElementById('inq-name');
    if (nameInput && !nameInput.value.trim()) {
      nameInput.focus();
      showToast(t('inquiry.toastNameRequired'));
      return;
    }

    const { mailtoUrl } = buildMailPayload();
    window.location.href = mailtoUrl;
    showToast(t('inquiry.toastOpeningMail'));
  });

  document.getElementById('copy-recipients-btn')?.addEventListener('click', async () => {
    const { primary, ccList } = buildMailPayload();
    const all = [primary, ...ccList].join(', ');
    try {
      await navigator.clipboard.writeText(all);
      showToast(t('inquiry.toastRecipientsCopied'));
    } catch {
      showToast(t('inquiry.toastRecipientsFallback', { all }));
    }
  });

  document.getElementById('copy-message-btn')?.addEventListener('click', async () => {
    const { subject, body } = buildMailPayload();
    try {
      await navigator.clipboard.writeText(`${t('inquiry.previewSubjectPrefix')} ${subject}\n\n${body}`);
      showToast(t('inquiry.toastMessageCopied'));
    } catch {
      showToast(t('inquiry.toastCopyFailed'));
    }
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -32px 0px' }
  );

  elements.forEach((el) => observer.observe(el));
}

function applyLanguage(isInitial = false) {
  applyStaticTranslations();
  applyBrandConfig();
  renderCanisters(!isInitial);
  renderYearTabs();
  renderHarvestLab();
  renderInquirySteppers();
  renderRecipients();
  updateMailPreview();
}

function init() {
  setupMobileNav();
  setupLangSwitcher(() => applyLanguage(false));
  applyLanguage(true);
  setupInquiryForm();
  setupRevealAnimations();
}

init();
