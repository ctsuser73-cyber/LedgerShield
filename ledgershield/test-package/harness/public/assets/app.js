'use strict';

const views = ['overview', 'queue', 'detail', 'reconciliation', 'audit'];

function $(id) {
  return document.getElementById(id);
}

async function api(path) {
  const res = await fetch(path, { headers: { Accept: 'application/json' } });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.message || `Request failed (${res.status})`);
    err.status = res.status;
    err.payload = data;
    throw err;
  }
  return data;
}

function showView(name) {
  views.forEach((view) => {
    const section = $(`view-${view}`);
    if (section) section.classList.toggle('is-hidden', view !== name);
  });
  document.querySelectorAll('.nav-btn').forEach((btn) => {
    btn.classList.toggle('is-active', btn.dataset.view === name);
  });
}

function badge(decision) {
  return `<span class="badge badge-${decision}">${decision}</span>`;
}

async function loadOverview() {
  const data = await api('/api/summary');
  const s = data.summary;
  $('summary-stats').innerHTML = [
    ['Total', s.totalPayments],
    ['Release candidate', s.releaseCandidate],
    ['Manual review', s.manualReview],
    ['Repair required', s.repairRequired],
    ['Rejected', s.rejected],
    ['Held', s.held],
  ].map(([label, value]) => `<div class="stat"><span>${label}</span><strong>${value}</strong></div>`).join('');
}

async function loadQueue() {
  const decision = $('decision-filter').value;
  const qs = decision ? `?decision=${encodeURIComponent(decision)}` : '';
  const data = await api(`/api/payments${qs}`);
  const tbody = document.querySelector('#payments-table tbody');
  tbody.innerHTML = '';
  const empty = $('queue-empty');
  if (!data.items.length) {
    empty.classList.remove('is-hidden');
    return;
  }
  empty.classList.add('is-hidden');
  data.items.forEach((p) => {
    const tr = document.createElement('tr');
    tr.tabIndex = 0;
    tr.dataset.paymentId = p.paymentId;
    tr.innerHTML = `
      <td>${p.paymentId}</td>
      <td>${p.currency}</td>
      <td>${p.amountMinor}</td>
      <td>${badge(p.decision)}</td>
      <td>${(p.reasonCodes || []).join(', ')}</td>`;
    const open = () => {
      $('payment-id-input').value = p.paymentId;
      showView('detail');
      loadDetail(p.paymentId);
    };
    tr.addEventListener('click', open);
    tr.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        open();
      }
    });
    tbody.appendChild(tr);
  });
}

async function loadDetail(paymentId) {
  const panel = $('detail-panel');
  const error = $('detail-error');
  error.classList.add('is-hidden');
  panel.classList.add('is-hidden');
  try {
    const p = await api(`/api/payments/${encodeURIComponent(paymentId)}`);
    panel.classList.remove('is-hidden');
    panel.innerHTML = `
      <h2>${p.paymentId}</h2>
      <p data-testid="detail-decision">${badge(p.decision)}</p>
      <dl>
        <dt>Amount (minor)</dt><dd data-testid="detail-amount">${p.amountMinor}</dd>
        <dt>Currency</dt><dd data-testid="detail-currency">${p.currency}</dd>
        <dt>Fraud score</dt><dd>${p.fraudScore}</dd>
        <dt>Watchlist</dt><dd>${p.watchlistMatch || 'none'}</dd>
        <dt>Reason codes</dt><dd>${(p.reasonCodes || []).join(', ')}</dd>
        <dt>Maker / Checker</dt><dd>${p.maker || '—'} / ${p.checker || '—'}</dd>
      </dl>`;
  } catch (err) {
    error.textContent = err.message;
    error.classList.remove('is-hidden');
  }
}

async function loadRecon() {
  const data = await api('/api/reconciliation');
  const panel = $('recon-panel');
  panel.innerHTML = Object.entries(data.totals).map(([ccy, row]) => `
    <div data-testid="recon-${ccy}">
      <h2>${ccy}</h2>
      <p>Input count: ${row.inputCount}</p>
      <p>Input value (minor): ${row.inputValueMinor}</p>
      <p>Held: ${row.heldCount} · Rejected: ${row.rejectedCount} · Release: ${row.releaseCount}</p>
    </div>`).join('');
}

async function loadAudit() {
  const data = await api('/api/audit');
  $('audit-list').innerHTML = data.events.map((e) => `
    <li>
      <strong>${e.eventId}</strong> · ${e.paymentId} · ${e.action}<br />
      <small>prev ${e.previousDigest.slice(0, 12)}… → curr ${e.currentDigest.slice(0, 12)}…</small>
    </li>`).join('');
}

document.querySelectorAll('.nav-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const view = btn.dataset.view;
    showView(view);
    if (view === 'overview') await loadOverview();
    if (view === 'queue') await loadQueue();
    if (view === 'reconciliation') await loadRecon();
    if (view === 'audit') await loadAudit();
  });
});

$('decision-filter').addEventListener('change', () => {
  loadQueue().catch((err) => {
    $('queue-empty').textContent = err.message;
    $('queue-empty').classList.remove('is-hidden');
  });
});

$('lookup-form').addEventListener('submit', (e) => {
  e.preventDefault();
  const id = $('payment-id-input').value.trim();
  loadDetail(id);
});

loadOverview().catch((err) => {
  $('summary-stats').innerHTML = `<p class="error">${err.message}</p>`;
});
