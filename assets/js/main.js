import { SITE_CONFIG } from './config.js';
import { HARVESTS } from './harvests.js';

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
  document.title = `${brand.name} · Olivenöl EVO aus der Toskana`;

  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = brand.name;
  });
  document.querySelectorAll('[data-brand-subtitle]').forEach((el) => {
    el.textContent = brand.subtitle;
  });
  document.querySelectorAll('[data-brand-region]').forEach((el) => {
    el.textContent = brand.region;
  });

  const eyebrow = document.getElementById('hero-eyebrow');
  if (eyebrow) {
    eyebrow.textContent = `${brand.tagline} · ${brand.region}`;
  }

  const footerNote = document.getElementById('footer-note');
  if (footerNote) {
    footerNote.textContent = brand.footerNote;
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

function renderCanisters() {
  const grid = document.getElementById('canister-grid');
  if (!grid) return;

  grid.innerHTML = SITE_CONFIG.canisters
    .map((c) => {
      const featuredClass = c.badge === 'Beliebt' ? ' canister-card--featured' : '';
      const badgeHtml = c.badge ? `<span class="canister-badge">${c.badge}</span>` : '';
      return `
        <article class="canister-card${featuredClass} reveal">
          ${badgeHtml}
          <div>
            <div class="canister-size">${c.sizeL} Liter</div>
            <div class="canister-tagline">${c.tagline}</div>
            <p class="canister-desc">${c.description}</p>
          </div>
          <div class="canister-footer">
            <span class="canister-note">Auf Anfrage</span>
            <button type="button" class="btn btn--secondary btn--sm" data-select-canister="${c.sizeL}">
              Auswählen &amp; Anfragen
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
      showToast(`${sizeL} Liter Kanister zur Anfrage hinzugefügt.`);
    });
  });
}

function renderYearTabs() {
  const tabsEl = document.getElementById('year-tabs');
  if (!tabsEl) return;

  tabsEl.innerHTML = HARVESTS.map(
    (h) => `
      <button
        type="button"
        role="tab"
        class="year-tab${h.year === state.selectedYear ? ' is-active' : ''}"
        aria-selected="${h.year === state.selectedYear}"
        data-year="${h.year}"
      >
        ${h.label}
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

  const harvest = HARVESTS.find((h) => h.year === state.selectedYear) || HARVESTS[0];
  if (!harvest) return;

  const highlightCardsHtml = harvest.highlights
    .map((item) => {
      const fillClass = item.barMode === 'higher-is-better' ? 'lab-meter-fill lab-meter-fill--gold' : 'lab-meter-fill';
      return `
        <article class="lab-card">
          <div class="lab-card-top">
            <div>
              <div class="lab-card-title">${item.title}</div>
              <div class="lab-card-italian">${item.italianName}</div>
            </div>
            <span class="lab-badge">${item.badge}</span>
          </div>

          <div class="lab-value-row">
            <span class="lab-value">${item.displayValue}</span>
            <span class="lab-unit">${item.unit}</span>
          </div>

          <div class="lab-meter">
            <div class="lab-meter-track">
              <div class="${fillClass}" style="width: ${Math.max(6, Math.min(100, item.barPercent))}%"></div>
            </div>
            <span class="lab-benchmark">${item.benchmarkLabel}</span>
          </div>

          <p class="lab-explanation">${item.explanation}</p>
        </article>
      `;
    })
    .join('');

  let lastCategory = '';
  const parameterRowsHtml = harvest.allParameters
    .map((p) => {
      const groupRow =
        p.category !== lastCategory
          ? `<tr class="lab-group-row"><td colspan="6">${p.category}</td></tr>`
          : '';
      lastCategory = p.category;
      const range = p.min === '–' && p.max === '–' ? 'Richtwert' : `${p.min} – ${p.max}`;
      return `
        ${groupRow}
        <tr>
          <td><strong>${p.germanName}</strong><br><span style="font-size:0.78rem;color:var(--ink-subtle)">${p.name}</span></td>
          <td class="num">${p.value}</td>
          <td>${p.unit}</td>
          <td>${range}</td>
          <td style="color:var(--ink-muted)">${p.note}</td>
        </tr>
      `;
    })
    .join('');

  container.innerHTML = `
    <div class="harvest-meta-bar">
      <div>
        <div class="meta-item-label">Analysedatum</div>
        <div class="meta-item-value">${harvest.analysisDate}</div>
      </div>
      <div>
        <div class="meta-item-label">Ölmühle &amp; Region</div>
        <div class="meta-item-value">${harvest.mill}</div>
      </div>
      <div>
        <div class="meta-item-label">Klassifizierung</div>
        <div class="meta-item-value">${harvest.productClass}</div>
      </div>
      <div>
        <div class="meta-item-label">Prüfverfahren · Charge</div>
        <div class="meta-item-value">${harvest.method} · #${harvest.batchRef}</div>
      </div>
    </div>

    <p class="harvest-summary-note">${harvest.summaryNote}</p>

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
        <span>Alle ${harvest.allParameters.length} Laborparameter der Analyse ${harvest.year} im Detail ansehen</span>
        <svg class="lab-accordion-chevron" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div class="lab-accordion-panel" id="lab-accordion-panel" hidden>
        <table class="lab-table">
          <thead>
            <tr>
              <th>Parameter</th>
              <th>Messwert</th>
              <th>Einheit</th>
              <th>Referenz / Limit</th>
              <th>Einordnung</th>
            </tr>
          </thead>
          <tbody>
            ${parameterRowsHtml}
          </tbody>
        </table>
        <p class="lab-privacy-note">
          Hinweis: Alle Werte stammen direkt aus der offiziellen Laboruntersuchung (${harvest.method}, ${harvest.analysisDate}, ${harvest.location}). Zum Schutz privater Daten wird das Originaldokument nicht öffentlich hochgeladen.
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
          <div class="stepper-title">${c.sizeL} Liter Kanister</div>
          <div class="stepper-controls">
            <button type="button" class="stepper-btn" data-step="-1" data-size="${c.sizeL}" aria-label="${c.sizeL} Liter verringern">−</button>
            <span class="stepper-count" id="stepper-count-${c.sizeL}">0</span>
            <button type="button" class="stepper-btn" data-step="1" data-size="${c.sizeL}" aria-label="${c.sizeL} Liter erhöhen">+</button>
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
      parts.length > 0 ? `${parts.join(' · ')} (gesamt ${totalLiters} Liter)` : 'Noch kein Kanister ausgewählt';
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
        <span class="recipient-tag">An</span>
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
      orderLines.push(`- ${qty}× ${c.sizeL} Liter Kanister (${sub} L)`);
    }
  }

  const subject = `${SITE_CONFIG.contact.defaultSubjectPrefix} – ${SITE_CONFIG.brand.name}${
    totalLiters > 0 ? ` (${totalLiters} L)` : ''
  }`;

  const bodyLines = [
    `Hallo zusammen,`,
    '',
    `ich interessiere mich für euer toskanisches Olivenöl (${SITE_CONFIG.brand.name}, Ernte 2026).`,
    ''
  ];

  if (orderLines.length > 0) {
    bodyLines.push('Gewünschte Kanister:');
    bodyLines.push(...orderLines);
    bodyLines.push(`Gesamtmenge: ${totalLiters} Liter`);
    bodyLines.push('');
  } else {
    bodyLines.push('Ich möchte mich vorab allgemein nach Verfügbarkeit und Preisen erkundigen.');
    bodyLines.push('');
  }

  if (note) {
    bodyLines.push('Nachricht:');
    bodyLines.push(note);
    bodyLines.push('');
  }

  bodyLines.push(`Name: ${name || '(bitte ergänzen)'}`);
  if (location) {
    bodyLines.push(`Ort / Telefon: ${location}`);
  }
  bodyLines.push('');
  bodyLines.push('Herzliche Grüße');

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
  preview.textContent = `Betreff: ${subject}\n\n${body}`;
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
      showToast('Bitte gib kurz deinen Namen an.');
      return;
    }

    const { mailtoUrl } = buildMailPayload();
    window.location.href = mailtoUrl;
    showToast('E-Mail-Programm wird geöffnet …');
  });

  document.getElementById('copy-recipients-btn')?.addEventListener('click', async () => {
    const { primary, ccList } = buildMailPayload();
    const all = [primary, ...ccList].join(', ');
    try {
      await navigator.clipboard.writeText(all);
      showToast('Empfängeradresse(n) kopiert.');
    } catch {
      showToast(`Empfänger: ${all}`);
    }
  });

  document.getElementById('copy-message-btn')?.addEventListener('click', async () => {
    const { subject, body } = buildMailPayload();
    try {
      await navigator.clipboard.writeText(`Betreff: ${subject}\n\n${body}`);
      showToast('Anfragetext in die Zwischenablage kopiert.');
    } catch {
      showToast('Kopieren fehlgeschlagen – bitte Text aus der Vorschau markieren.');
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

function init() {
  applyBrandConfig();
  setupMobileNav();
  renderCanisters();
  renderYearTabs();
  renderHarvestLab();
  renderInquirySteppers();
  renderRecipients();
  updateMailPreview();
  setupInquiryForm();
  setupRevealAnimations();
}

init();
