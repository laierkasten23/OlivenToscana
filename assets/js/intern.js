import { SITE_CONFIG } from './config.js';
import {
  applyStaticTranslations,
  getLang,
  getLocale,
  pickLocalized,
  setupLangSwitcher,
  t
} from './i18n.js';
import {
  deleteRecord,
  getSession,
  importBackupBundle,
  isCloudConfigured,
  loadAllRecords,
  signIn,
  signOut,
  upsertRecord
} from './storage.js';

const portalState = {
  session: null,
  selectedYear: 'all',
  activeTab: 'sales',
  salesSearch: '',
  editingSaleId: null,
  editingExpenseId: null,
  editingHarvestId: null,
  records: {
    harvest_logs: [],
    sales: [],
    expenses: []
  }
};

function todayIso() {
  return new Date().toISOString().slice(0, 10);
}

function escapeHtml(str) {
  return String(str ?? '')
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function fmtNum(val, decimals = 2) {
  const num = Number(val);
  if (!Number.isFinite(num)) return '–';
  return num.toLocaleString(getLocale(), {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals
  });
}

function fmtEur(val) {
  const num = Number(val) || 0;
  return `${fmtNum(num, 2)} €`;
}

function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.add('is-visible');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => toast.classList.remove('is-visible'), 2800);
}

function translateExpenseCategory(cat) {
  const key = `portal.expCat.${cat}`;
  const translated = t(key);
  return translated === key ? cat : translated;
}

function getStatusLabel(status) {
  const key = `portal.status.${status}`;
  const translated = t(key);
  return translated === key ? status : translated;
}

function applyBranding() {
  document.querySelectorAll('[data-brand-name]').forEach((el) => {
    el.textContent = SITE_CONFIG.brand.name;
  });
  document.title = `${t('portal.pageTitlePrefix')} · ${SITE_CONFIG.brand.name}`;
}

function updateSaleSizeOptions() {
  [5, 2, 1].forEach((size) => {
    const opt = document.getElementById(`sale-size-opt-${size}`);
    if (opt) opt.textContent = t('portal.sizeOption', { size });
  });
}

function updateModePill() {
  const pill = document.getElementById('mode-pill');
  if (!pill || !portalState.session) return;
  if (portalState.session.mode === 'firebase') {
    pill.textContent = t('portal.modeLiveBadge', { email: portalState.session.userEmail });
    pill.classList.add('mode-pill--live');
  } else {
    pill.textContent = t('portal.modeLocalBadge');
    pill.classList.remove('mode-pill--live');
  }
}

function configureAuthScreen() {
  const live = isCloudConfigured();
  const banner = document.getElementById('auth-mode-banner');
  const emailField = document.getElementById('login-email-field');
  const emailInput = document.getElementById('login-email');

  if (live) {
    emailField.hidden = false;
    emailInput.required = true;
    banner.textContent = t('portal.cloudBanner');
  } else {
    emailField.hidden = true;
    emailInput.required = false;
    banner.textContent = pickLocalized(SITE_CONFIG.localDemo.hint, getLang());
  }
}

function filterByYear(rows) {
  if (portalState.selectedYear === 'all') return rows;
  const yr = Number(portalState.selectedYear);
  return rows.filter((r) => Number(r.year) === yr);
}

function populateYearFilter() {
  const select = document.getElementById('year-filter');
  if (!select) return;

  const years = new Set([2026]);
  for (const r of [...portalState.records.harvest_logs, ...portalState.records.sales, ...portalState.records.expenses]) {
    if (r.year) years.add(Number(r.year));
  }
  const sorted = Array.from(years).sort((a, b) => b - a);

  const prev = portalState.selectedYear;
  select.innerHTML = [
    `<option value="all">${t('portal.allYears')}</option>`,
    ...sorted.map((y) => `<option value="${y}">${t('portal.yearOption', { year: y })}</option>`)
  ].join('');

  select.value = prev !== 'all' && sorted.includes(Number(prev)) ? String(prev) : 'all';
  portalState.selectedYear = select.value;
}

function renderKpis() {
  const grid = document.getElementById('kpi-grid');
  if (!grid) return;

  const harvests = filterByYear(portalState.records.harvest_logs);
  const sales = filterByYear(portalState.records.sales);
  const expenses = filterByYear(portalState.records.expenses);

  const totalLiters = harvests.reduce((s, r) => s + (Number(r.oil_liters) || 0), 0);
  const totalOilKg = harvests.reduce((s, r) => s + (Number(r.oil_kg) || 0), 0);
  const totalOlivesKg = harvests.reduce((s, r) => s + (Number(r.olives_kg) || 0), 0);

  let avgResa = null;
  if (totalOlivesKg > 0 && totalOilKg > 0) {
    avgResa = (totalOilKg / totalOlivesKg) * 100;
  } else {
    const manualResas = harvests.map((h) => Number(h.resa_percent)).filter((v) => Number.isFinite(v) && v > 0);
    if (manualResas.length) {
      avgResa = manualResas.reduce((a, b) => a + b, 0) / manualResas.length;
    }
  }

  const soldLiters = sales.reduce((s, r) => s + (Number(r.total_liters) || 0), 0);
  const remainingLiters = Math.max(0, totalLiters - soldLiters);
  const soldPct = totalLiters > 0 ? Math.min(100, (soldLiters / totalLiters) * 100) : 0;

  const totalRevenue = sales.reduce((s, r) => s + (Number(r.total_price_eur) || 0), 0);
  const paidRevenue = sales
    .filter((r) => r.status === 'bezahlt')
    .reduce((s, r) => s + (Number(r.total_price_eur) || 0), 0);
  const openRevenue = totalRevenue - paidRevenue;
  const avgPricePerLiter = soldLiters > 0 ? totalRevenue / soldLiters : 0;

  const totalCosts = expenses.reduce((s, r) => s + (Number(r.amount_eur) || 0), 0);
  const costPerLiter = totalLiters > 0 ? totalCosts / totalLiters : 0;

  const balance = totalRevenue - totalCosts;
  const balanceClass = balance >= 0 ? 'kpi-value--positive' : 'kpi-value--negative';

  grid.innerHTML = `
    <article class="kpi-card">
      <div class="kpi-label">${t('portal.kpiHarvest')}</div>
      <div class="kpi-value">${fmtNum(totalLiters, 1)} L</div>
      <div class="kpi-sub">${t('portal.kpiHarvestSub', {
        kg: fmtNum(totalOilKg, 1),
        resa: avgResa ? `${fmtNum(avgResa, 2)} %` : t('portal.kpiResaOpen')
      })}</div>
    </article>

    <article class="kpi-card">
      <div class="kpi-label">${t('portal.kpiSold')}</div>
      <div class="kpi-value">${fmtNum(soldLiters, 1)} L</div>
      <div class="kpi-sub">${t('portal.kpiRemaining', { liters: fmtNum(remainingLiters, 1) })}</div>
      <div class="kpi-progress"><div class="kpi-progress-bar" style="width:${soldPct}%"></div></div>
    </article>

    <article class="kpi-card">
      <div class="kpi-label">${t('portal.kpiRevenue')}</div>
      <div class="kpi-value">${fmtEur(totalRevenue)}</div>
      <div class="kpi-sub">${t('portal.kpiRevenueSub', {
        paid: fmtEur(paidRevenue),
        open: fmtEur(openRevenue),
        avg: fmtNum(avgPricePerLiter, 2)
      })}</div>
    </article>

    <article class="kpi-card">
      <div class="kpi-label">${t('portal.kpiCosts')}</div>
      <div class="kpi-value">${fmtEur(totalCosts)}</div>
      <div class="kpi-sub">${t('portal.kpiCostsSub', {
        costPerL: totalLiters > 0 ? `${fmtNum(costPerLiter, 2)} €/L` : '–'
      })}</div>
    </article>

    <article class="kpi-card">
      <div class="kpi-label">${t('portal.kpiBalance')}</div>
      <div class="kpi-value ${balanceClass}">${balance >= 0 ? '+' : ''}${fmtEur(balance)}</div>
      <div class="kpi-sub">${t('portal.kpiBalanceSub')}</div>
    </article>
  `;
}

function renderSalesTable() {
  const wrap = document.getElementById('sales-table-wrap');
  if (!wrap) return;

  const q = portalState.salesSearch.trim().toLowerCase();
  const rows = filterByYear(portalState.records.sales).filter((r) => {
    if (!q) return true;
    return `${r.buyer_name} ${r.notes} ${r.status} ${getStatusLabel(r.status)}`.toLowerCase().includes(q);
  });

  if (!rows.length) {
    wrap.innerHTML = `<div class="empty-state">${t('portal.salesEmpty')}</div>`;
    return;
  }

  wrap.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>${t('portal.thDate')}</th>
          <th>${t('portal.thBuyer')}</th>
          <th>${t('portal.thAmount')}</th>
          <th>${t('portal.thTotal')}</th>
          <th>${t('portal.thStatus')}</th>
          <th>${t('portal.thActions')}</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td>${escapeHtml(r.sale_date)}<br><span style="font-size:0.75rem;color:var(--ink-subtle)">${escapeHtml(t('portal.yearOption', { year: r.year }))}</span></td>
            <td><strong>${escapeHtml(r.buyer_name)}</strong>${r.notes ? `<br><span style="font-size:0.78rem;color:var(--ink-muted)">${escapeHtml(r.notes)}</span>` : ''}</td>
            <td class="num">${escapeHtml(r.quantity)}× ${fmtNum(r.canister_size_l, 1)} L<br><span style="font-size:0.78rem;color:var(--ink-subtle)">= ${fmtNum(r.total_liters, 1)} L</span></td>
            <td class="num">${fmtEur(r.total_price_eur)}</td>
            <td>
              <button type="button" class="status-badge status-badge--${escapeHtml(r.status)}" data-toggle-sale-status="${escapeHtml(r.id)}" title="${escapeHtml(t('portal.toggleStatusTitle'))}">
                ${escapeHtml(getStatusLabel(r.status))}
              </button>
            </td>
            <td style="white-space:nowrap;">
              <button type="button" class="icon-btn" data-edit-sale="${escapeHtml(r.id)}">${t('portal.editBtn')}</button>
              <button type="button" class="icon-btn icon-btn--danger" data-delete-sale="${escapeHtml(r.id)}">${t('portal.deleteBtn')}</button>
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-toggle-sale-status]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const id = btn.dataset.toggleSaleStatus;
      const item = portalState.records.sales.find((s) => s.id === id);
      if (!item) return;
      const nextStatus = item.status === 'bezahlt' ? 'offen' : 'bezahlt';
      try {
        await upsertRecord('sales', { id, status: nextStatus });
        await refreshData();
        showToast(t('portal.statusChangedToast', { status: getStatusLabel(nextStatus) }));
      } catch (err) {
        showToast(t('portal.saveFailedToast', { error: err.message }));
      }
    });
  });

  wrap.querySelectorAll('[data-edit-sale]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = portalState.records.sales.find((s) => s.id === btn.dataset.editSale);
      if (item) populateSaleForm(item);
    });
  });

  wrap.querySelectorAll('[data-delete-sale]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(t('portal.confirmDeleteSale'))) return;
      try {
        await deleteRecord('sales', btn.dataset.deleteSale);
        await refreshData();
        showToast(t('portal.saleDeletedToast'));
      } catch (err) {
        showToast(t('portal.saveFailedToast', { error: err.message }));
      }
    });
  });
}

function renderExpensesTable() {
  const barsEl = document.getElementById('expense-category-bars');
  const wrap = document.getElementById('expenses-table-wrap');
  if (!wrap || !barsEl) return;

  const rows = filterByYear(portalState.records.expenses);
  const total = rows.reduce((s, r) => s + (Number(r.amount_eur) || 0), 0);

  const byCat = new Map();
  for (const r of rows) {
    byCat.set(r.category, (byCat.get(r.category) || 0) + (Number(r.amount_eur) || 0));
  }

  barsEl.innerHTML = Array.from(byCat.entries())
    .sort((a, b) => b[1] - a[1])
    .map(([cat, amt]) => {
      const pct = total > 0 ? (amt / total) * 100 : 0;
      return `
        <div class="category-bar-row">
          <span>${escapeHtml(translateExpenseCategory(cat))}</span>
          <div class="category-bar-track"><div class="category-bar-fill" style="width:${pct}%"></div></div>
          <span style="text-align:right;font-weight:600;">${fmtEur(amt)}</span>
        </div>
      `;
    })
    .join('');

  if (!rows.length) {
    wrap.innerHTML = `<div class="empty-state">${t('portal.expensesEmpty')}</div>`;
    return;
  }

  wrap.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>${t('portal.thDate')}</th>
          <th>${t('portal.thCategoryDesc')}</th>
          <th>${t('portal.thPaidBy')}</th>
          <th>${t('portal.thAmountEur')}</th>
          <th>${t('portal.thActions')}</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td>${escapeHtml(r.expense_date)}<br><span style="font-size:0.75rem;color:var(--ink-subtle)">${escapeHtml(t('portal.yearOption', { year: r.year }))}</span></td>
            <td>
              <span style="font-size:0.75rem;color:var(--terracotta);font-weight:600;">${escapeHtml(translateExpenseCategory(r.category))}</span><br>
              <strong>${escapeHtml(r.description)}</strong>
              ${r.notes ? `<br><span style="font-size:0.78rem;color:var(--ink-muted)">${escapeHtml(r.notes)}</span>` : ''}
            </td>
            <td>${escapeHtml(r.paid_by || '–')}</td>
            <td class="num">${fmtEur(r.amount_eur)}</td>
            <td style="white-space:nowrap;">
              <button type="button" class="icon-btn" data-edit-expense="${escapeHtml(r.id)}">${t('portal.editBtn')}</button>
              <button type="button" class="icon-btn icon-btn--danger" data-delete-expense="${escapeHtml(r.id)}">${t('portal.deleteBtn')}</button>
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-edit-expense]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = portalState.records.expenses.find((e) => e.id === btn.dataset.editExpense);
      if (item) populateExpenseForm(item);
    });
  });

  wrap.querySelectorAll('[data-delete-expense]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(t('portal.confirmDeleteExpense'))) return;
      try {
        await deleteRecord('expenses', btn.dataset.deleteExpense);
        await refreshData();
        showToast(t('portal.expenseDeletedToast'));
      } catch (err) {
        showToast(t('portal.saveFailedToast', { error: err.message }));
      }
    });
  });
}

function renderHarvestsTable() {
  const wrap = document.getElementById('harvests-table-wrap');
  if (!wrap) return;

  const rows = filterByYear(portalState.records.harvest_logs);
  if (!rows.length) {
    wrap.innerHTML = `<div class="empty-state">${t('portal.harvestsEmpty')}</div>`;
    return;
  }

  wrap.innerHTML = `
    <table class="data-table">
      <thead>
        <tr>
          <th>${t('portal.thYearDate')}</th>
          <th>${t('portal.thMill')}</th>
          <th>${t('portal.thOlives')}</th>
          <th>${t('portal.thOil')}</th>
          <th>${t('portal.thResa')}</th>
          <th>${t('portal.thActions')}</th>
        </tr>
      </thead>
      <tbody>
        ${rows
          .map(
            (r) => `
          <tr>
            <td><strong>${escapeHtml(t('portal.yearOption', { year: r.year }))}</strong><br><span style="font-size:0.76rem;color:var(--ink-subtle)">${escapeHtml(r.harvest_date)}</span></td>
            <td>${escapeHtml(r.mill || '–')}${r.trees_count ? `<br><span style="font-size:0.76rem;color:var(--ink-subtle)">${escapeHtml(t('portal.treesCount', { count: r.trees_count }))}</span>` : ''}${r.notes ? `<br><span style="font-size:0.76rem;color:var(--ink-muted)">${escapeHtml(r.notes)}</span>` : ''}</td>
            <td class="num">${r.olives_kg ? `${fmtNum(r.olives_kg, 1)} kg` : '–'}</td>
            <td class="num">${fmtNum(r.oil_kg, 1)} kg<br><span style="font-size:0.78rem;color:var(--ink-subtle)">${fmtNum(r.oil_liters, 1)} L</span></td>
            <td class="num">${r.resa_percent ? `${fmtNum(r.resa_percent, 2)} %` : '–'}</td>
            <td style="white-space:nowrap;">
              <button type="button" class="icon-btn" data-edit-harvest="${escapeHtml(r.id)}">${t('portal.editBtn')}</button>
              <button type="button" class="icon-btn icon-btn--danger" data-delete-harvest="${escapeHtml(r.id)}">${t('portal.deleteBtn')}</button>
            </td>
          </tr>
        `
          )
          .join('')}
      </tbody>
    </table>
  `;

  wrap.querySelectorAll('[data-edit-harvest]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = portalState.records.harvest_logs.find((h) => h.id === btn.dataset.editHarvest);
      if (item) populateHarvestForm(item);
    });
  });

  wrap.querySelectorAll('[data-delete-harvest]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      if (!confirm(t('portal.confirmDeleteHarvest'))) return;
      try {
        await deleteRecord('harvest_logs', btn.dataset.deleteHarvest);
        await refreshData();
        showToast(t('portal.harvestDeletedToast'));
      } catch (err) {
        showToast(t('portal.saveFailedToast', { error: err.message }));
      }
    });
  });
}

function renderSettingsPanel() {
  const list = document.getElementById('settings-email-list');
  const note = document.getElementById('storage-status-note');
  const guideCard = document.getElementById('cloud-setup-card');
  const live = isCloudConfigured();

  if (list) {
    const items = [
      `<div class="recipient-pill"><span>${escapeHtml(SITE_CONFIG.contact.primaryEmail)}</span><span class="recipient-tag">${escapeHtml(t('portal.tagPrimary'))}</span></div>`,
      ...(SITE_CONFIG.contact.additionalEmails || [])
        .filter((c) => c?.email?.trim())
        .map(
          (c) => `
          <div class="recipient-pill">
            <span>${escapeHtml(c.email.trim())}${c.label ? ` (${escapeHtml(c.label)})` : ''}</span>
            <span class="recipient-tag">${escapeHtml(c.enabled ? t('portal.tagActiveCc') : t('portal.tagInactive'))}</span>
          </div>
        `
        )
    ];
    list.innerHTML = items.join('');
  }
  if (note) {
    note.textContent = live ? t('portal.storageCloud') : t('portal.storageLocal');
  }
  if (guideCard) {
    guideCard.hidden = live;
  }
}

/* Sale Form Helpers */
function updateSaleCalcPreview(source = 'unit') {
  const sizeSel = document.getElementById('sale-size').value;
  const customWrap = document.getElementById('sale-custom-liters-wrap');
  customWrap.hidden = sizeSel !== 'custom';

  const sizeL = sizeSel === 'custom' ? Number(document.getElementById('sale-custom-liters').value) || 0 : Number(sizeSel);
  const qty = Number(document.getElementById('sale-qty').value) || 0;
  const totalLiters = sizeL * qty;

  const unitInput = document.getElementById('sale-unit-price');
  const totalInput = document.getElementById('sale-total-price');

  if (source === 'unit' || source === 'qty') {
    const unit = Number(unitInput.value) || 0;
    totalInput.value = (unit * qty).toFixed(2);
  } else if (source === 'total' && qty > 0) {
    const tot = Number(totalInput.value) || 0;
    unitInput.value = (tot / qty).toFixed(2);
  }

  const finalPrice = Number(totalInput.value) || 0;
  document.getElementById('sale-calc-preview').textContent = t('portal.calcPreview', {
    liters: fmtNum(totalLiters, 1),
    price: fmtEur(finalPrice)
  });
}

function resetSaleForm() {
  portalState.editingSaleId = null;
  document.getElementById('sale-form').reset();
  document.getElementById('sale-id').value = '';
  document.getElementById('sale-year').value = portalState.selectedYear === 'all' ? '2026' : portalState.selectedYear;
  document.getElementById('sale-date').value = todayIso();
  document.getElementById('sale-size').value = '5';
  document.getElementById('sale-qty').value = '1';
  document.getElementById('sale-unit-price').value = '0';
  document.getElementById('sale-total-price').value = '0';
  document.getElementById('sale-form-title').textContent = t('portal.saleFormTitleNew');
  document.getElementById('sale-cancel-btn').hidden = true;
  updateSaleCalcPreview('unit');
}

function populateSaleForm(item) {
  portalState.editingSaleId = item.id;
  document.getElementById('sale-id').value = item.id;
  document.getElementById('sale-year').value = item.year;
  document.getElementById('sale-date').value = item.sale_date;
  document.getElementById('sale-buyer').value = item.buyer_name;

  const preset = ['5', '2', '1'].includes(String(item.canister_size_l));
  document.getElementById('sale-size').value = preset ? String(item.canister_size_l) : 'custom';
  if (!preset) document.getElementById('sale-custom-liters').value = item.canister_size_l;

  document.getElementById('sale-qty').value = item.quantity;
  document.getElementById('sale-unit-price').value = item.unit_price_eur;
  document.getElementById('sale-total-price').value = item.total_price_eur;
  document.getElementById('sale-status').value = item.status;
  document.getElementById('sale-notes').value = item.notes || '';
  document.getElementById('sale-form-title').textContent = t('portal.saleFormTitleEdit');
  document.getElementById('sale-cancel-btn').hidden = false;
  updateSaleCalcPreview('total');
  document.getElementById('sale-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* Expense Form Helpers */
function resetExpenseForm() {
  portalState.editingExpenseId = null;
  document.getElementById('expense-form').reset();
  document.getElementById('expense-id').value = '';
  document.getElementById('expense-year').value = portalState.selectedYear === 'all' ? '2026' : portalState.selectedYear;
  document.getElementById('expense-date').value = todayIso();
  document.getElementById('expense-form-title').textContent = t('portal.expenseFormTitleNew');
  document.getElementById('expense-cancel-btn').hidden = true;
}

function populateExpenseForm(item) {
  portalState.editingExpenseId = item.id;
  document.getElementById('expense-id').value = item.id;
  document.getElementById('expense-year').value = item.year;
  document.getElementById('expense-date').value = item.expense_date;
  document.getElementById('expense-category').value = item.category;
  document.getElementById('expense-desc').value = item.description;
  document.getElementById('expense-amount').value = item.amount_eur;
  document.getElementById('expense-paid-by').value = item.paid_by || '';
  document.getElementById('expense-notes').value = item.notes || '';
  document.getElementById('expense-form-title').textContent = t('portal.expenseFormTitleEdit');
  document.getElementById('expense-cancel-btn').hidden = false;
  document.getElementById('expense-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* Harvest & Resa Form Helpers */
function updateHarvestCalcPreview({ autoFillLiters = false } = {}) {
  const olivesKg = Number(document.getElementById('harvest-olives-kg').value);
  const oilKg = Number(document.getElementById('harvest-oil-kg').value);
  const litersInput = document.getElementById('harvest-oil-liters');
  const resaInput = document.getElementById('harvest-resa');

  if (autoFillLiters && oilKg > 0 && !litersInput.dataset.manualEdited) {
    litersInput.value = (oilKg / 0.916).toFixed(1);
  }

  if (olivesKg > 0 && oilKg > 0) {
    const resa = (oilKg / olivesKg) * 100;
    resaInput.value = resa.toFixed(2);
    document.getElementById('harvest-calc-preview').textContent = t('portal.harvestTipCalc', {
      resa: fmtNum(resa, 2),
      oilKg: fmtNum(oilKg, 1),
      olivesKg: fmtNum(olivesKg, 1)
    });
  } else {
    document.getElementById('harvest-calc-preview').textContent = t('portal.harvestTipDefault');
  }
}

function resetHarvestForm() {
  portalState.editingHarvestId = null;
  document.getElementById('harvest-form').reset();
  document.getElementById('harvest-id').value = '';
  document.getElementById('harvest-year').value = portalState.selectedYear === 'all' ? '2026' : portalState.selectedYear;
  document.getElementById('harvest-date').value = todayIso();
  delete document.getElementById('harvest-oil-liters').dataset.manualEdited;
  document.getElementById('harvest-form-title').textContent = t('portal.harvestFormTitleNew');
  document.getElementById('harvest-cancel-btn').hidden = true;
  updateHarvestCalcPreview();
}

function populateHarvestForm(item) {
  portalState.editingHarvestId = item.id;
  document.getElementById('harvest-id').value = item.id;
  document.getElementById('harvest-year').value = item.year;
  document.getElementById('harvest-date').value = item.harvest_date;
  document.getElementById('harvest-mill').value = item.mill || '';
  document.getElementById('harvest-olives-kg').value = item.olives_kg ?? '';
  document.getElementById('harvest-oil-kg').value = item.oil_kg ?? '';
  const litersInput = document.getElementById('harvest-oil-liters');
  litersInput.value = item.oil_liters ?? '';
  litersInput.dataset.manualEdited = 'true';
  document.getElementById('harvest-resa').value = item.resa_percent ?? '';
  document.getElementById('harvest-trees').value = item.trees_count ?? '';
  document.getElementById('harvest-notes').value = item.notes || '';
  document.getElementById('harvest-form-title').textContent = t('portal.harvestFormTitleEdit');
  document.getElementById('harvest-cancel-btn').hidden = false;
  updateHarvestCalcPreview();
  document.getElementById('harvest-form').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

/* CSV & JSON Exports */
function downloadTextFile(filename, content, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}

function toCsv(headers, rows) {
  const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
  return [headers.map(esc).join(';'), ...rows.map((r) => r.map(esc).join(';'))].join('\n');
}

function applyPortalLanguage() {
  applyStaticTranslations();
  applyBranding();
  configureAuthScreen();
  updateSaleSizeOptions();

  if (portalState.session) {
    updateModePill();
    populateYearFilter();
    renderKpis();
    renderSalesTable();
    renderExpensesTable();
    renderHarvestsTable();
    renderSettingsPanel();
    updateSaleCalcPreview('total');
    updateHarvestCalcPreview();
    document.getElementById('sale-form-title').textContent = t(
      portalState.editingSaleId ? 'portal.saleFormTitleEdit' : 'portal.saleFormTitleNew'
    );
    document.getElementById('expense-form-title').textContent = t(
      portalState.editingExpenseId ? 'portal.expenseFormTitleEdit' : 'portal.expenseFormTitleNew'
    );
    document.getElementById('harvest-form-title').textContent = t(
      portalState.editingHarvestId ? 'portal.harvestFormTitleEdit' : 'portal.harvestFormTitleNew'
    );
  }
}

async function refreshData() {
  try {
    portalState.records = await loadAllRecords();
  } catch (err) {
    portalState.records = { harvest_logs: [], sales: [], expenses: [] };
    showToast(t('portal.loadFailedToast', { error: err.message }));
  } finally {
    populateYearFilter();
    renderKpis();
    renderSalesTable();
    renderExpensesTable();
    renderHarvestsTable();
    renderSettingsPanel();
  }
}

async function showDashboard(session) {
  portalState.session = session;
  resetSaleForm();
  resetExpenseForm();
  resetHarvestForm();
  renderSettingsPanel();
  await refreshData();
  updateModePill();

  document.getElementById('auth-view').hidden = true;
  document.getElementById('dashboard-view').hidden = false;
  window.scrollTo({ top: 0, behavior: 'instant' });
}

function showAuth() {
  portalState.session = null;
  document.getElementById('dashboard-view').hidden = true;
  document.getElementById('auth-view').hidden = false;
  document.getElementById('login-password').value = '';
}

function wireEvents() {
  /* Auth */
  document.getElementById('login-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const errEl = document.getElementById('login-error');
    errEl.hidden = true;
    try {
      const email = document.getElementById('login-email').value.trim();
      const password = document.getElementById('login-password').value;
      const session = await signIn({ email, password });
      await showDashboard(session);
    } catch (err) {
      errEl.textContent = err.message || t('portal.loginFailed');
      errEl.hidden = false;
    }
  });

  document.getElementById('logout-btn').addEventListener('click', async () => {
    await signOut();
    showAuth();
  });

  /* Year filter & Tabs */
  document.getElementById('year-filter').addEventListener('change', (e) => {
    portalState.selectedYear = e.target.value;
    renderKpis();
    renderSalesTable();
    renderExpensesTable();
    renderHarvestsTable();
  });

  document.querySelectorAll('.portal-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      portalState.activeTab = target;
      document.querySelectorAll('.portal-tab').forEach((tEl) => {
        const active = tEl.dataset.tab === target;
        tEl.classList.toggle('is-active', active);
        tEl.setAttribute('aria-selected', String(active));
      });
      document.querySelectorAll('[data-panel]').forEach((panel) => {
        panel.hidden = panel.dataset.panel !== target;
      });
    });
  });

  /* Sale Form */
  ['sale-size', 'sale-custom-liters'].forEach((id) => {
    document.getElementById(id).addEventListener('input', () => updateSaleCalcPreview('unit'));
  });
  document.getElementById('sale-qty').addEventListener('input', () => updateSaleCalcPreview('qty'));
  document.getElementById('sale-unit-price').addEventListener('input', () => updateSaleCalcPreview('unit'));
  document.getElementById('sale-total-price').addEventListener('input', () => updateSaleCalcPreview('total'));
  document.getElementById('sale-cancel-btn').addEventListener('click', resetSaleForm);

  document.getElementById('sale-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const sizeSel = document.getElementById('sale-size').value;
    const sizeL = sizeSel === 'custom' ? Number(document.getElementById('sale-custom-liters').value) : Number(sizeSel);
    const qty = Number(document.getElementById('sale-qty').value);
    const unitPrice = Number(document.getElementById('sale-unit-price').value) || 0;
    const totalPrice = Number(document.getElementById('sale-total-price').value) || 0;

    try {
      await upsertRecord('sales', {
        id: document.getElementById('sale-id').value || undefined,
        year: Number(document.getElementById('sale-year').value),
        sale_date: document.getElementById('sale-date').value,
        buyer_name: document.getElementById('sale-buyer').value.trim(),
        canister_size_l: sizeL,
        quantity: qty,
        total_liters: Number((sizeL * qty).toFixed(2)),
        unit_price_eur: unitPrice,
        total_price_eur: totalPrice,
        status: document.getElementById('sale-status').value,
        notes: document.getElementById('sale-notes').value.trim()
      });

      resetSaleForm();
      await refreshData();
      showToast(t('portal.saleSavedToast'));
    } catch (err) {
      showToast(t('portal.saveFailedToast', { error: err.message }));
    }
  });

  document.getElementById('sales-search').addEventListener('input', (e) => {
    portalState.salesSearch = e.target.value;
    renderSalesTable();
  });

  /* Expense Form */
  document.getElementById('expense-cancel-btn').addEventListener('click', resetExpenseForm);
  document.getElementById('expense-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    try {
      await upsertRecord('expenses', {
        id: document.getElementById('expense-id').value || undefined,
        year: Number(document.getElementById('expense-year').value),
        expense_date: document.getElementById('expense-date').value,
        category: document.getElementById('expense-category').value,
        description: document.getElementById('expense-desc').value.trim(),
        amount_eur: Number(document.getElementById('expense-amount').value) || 0,
        paid_by: document.getElementById('expense-paid-by').value.trim(),
        notes: document.getElementById('expense-notes').value.trim()
      });
      resetExpenseForm();
      await refreshData();
      showToast(t('portal.expenseSavedToast'));
    } catch (err) {
      showToast(t('portal.saveFailedToast', { error: err.message }));
    }
  });

  /* Harvest Form */
  document.getElementById('harvest-olives-kg').addEventListener('input', () => updateHarvestCalcPreview());
  document.getElementById('harvest-oil-kg').addEventListener('input', () => updateHarvestCalcPreview({ autoFillLiters: true }));
  document.getElementById('harvest-oil-liters').addEventListener('input', (e) => {
    e.target.dataset.manualEdited = 'true';
  });
  document.getElementById('harvest-cancel-btn').addEventListener('click', resetHarvestForm);

  document.getElementById('harvest-form').addEventListener('submit', async (e) => {
    e.preventDefault();
    const olivesVal = document.getElementById('harvest-olives-kg').value;
    const resaVal = document.getElementById('harvest-resa').value;
    const treesVal = document.getElementById('harvest-trees').value;

    try {
      await upsertRecord('harvest_logs', {
        id: document.getElementById('harvest-id').value || undefined,
        year: Number(document.getElementById('harvest-year').value),
        harvest_date: document.getElementById('harvest-date').value,
        mill: document.getElementById('harvest-mill').value.trim(),
        olives_kg: olivesVal === '' ? null : Number(olivesVal),
        oil_kg: Number(document.getElementById('harvest-oil-kg').value) || 0,
        oil_liters: Number(document.getElementById('harvest-oil-liters').value) || 0,
        resa_percent: resaVal === '' ? null : Number(resaVal),
        trees_count: treesVal === '' ? null : Number(treesVal),
        notes: document.getElementById('harvest-notes').value.trim()
      });
      resetHarvestForm();
      await refreshData();
      showToast(t('portal.harvestSavedToast'));
    } catch (err) {
      showToast(t('portal.saveFailedToast', { error: err.message }));
    }
  });

  /* Exports & Backup */
  document.getElementById('export-sales-csv').addEventListener('click', () => {
    const rows = filterByYear(portalState.records.sales);
    const csv = toCsv(
      t('portal.csvSalesHeaders'),
      rows.map((r) => [r.year, r.sale_date, r.buyer_name, r.canister_size_l, r.quantity, r.total_liters, r.unit_price_eur, r.total_price_eur, getStatusLabel(r.status), r.notes])
    );
    downloadTextFile(`verkaeufe-${portalState.selectedYear}.csv`, `\uFEFF${csv}`, 'text/csv;charset=utf-8');
  });

  document.getElementById('export-expenses-csv').addEventListener('click', () => {
    const rows = filterByYear(portalState.records.expenses);
    const csv = toCsv(
      t('portal.csvExpensesHeaders'),
      rows.map((r) => [r.year, r.expense_date, translateExpenseCategory(r.category), r.description, r.amount_eur, r.paid_by, r.notes])
    );
    downloadTextFile(`kosten-${portalState.selectedYear}.csv`, `\uFEFF${csv}`, 'text/csv;charset=utf-8');
  });

  document.getElementById('export-json-btn').addEventListener('click', () => {
    const payload = {
      exportedAt: new Date().toISOString(),
      ...portalState.records
    };
    downloadTextFile(`olivenoel-backup-${todayIso()}.json`, JSON.stringify(payload, null, 2), 'application/json');
    showToast(t('portal.jsonExportToast'));
  });

  document.getElementById('import-json-input').addEventListener('change', async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const text = await file.text();
      const parsed = JSON.parse(text);
      const replace = confirm(t('portal.confirmReplaceBackup'));
      await importBackupBundle(parsed, { replace });
      await refreshData();
      showToast(t('portal.importSuccessToast'));
    } catch (err) {
      showToast(t('portal.importFailedToast', { error: err.message }));
    } finally {
      e.target.value = '';
    }
  });
}

async function init() {
  setupLangSwitcher(() => applyPortalLanguage());
  applyPortalLanguage();
  wireEvents();

  try {
    const session = await getSession();
    if (session) {
      await showDashboard(session);
    } else {
      showAuth();
    }
  } catch {
    showAuth();
  }
}

init();
