// Stakeholder board. Sample data only: AI labs, people and suppliers are fictional.
(() => {
const STAGES = ['Intake', 'Spec ready', 'Sourcing', 'Outreach', 'Data check', 'Filled'];
const ASSETS = { code: 'Codebase', data: 'Company data' };
const OWNERS = {
  AK: ['Alex Kim', '#4f46e5'], JL: ['Jamie Lee', '#0d9488'],
  MR: ['Maya Rao', '#c2410c'], SP: ['Sam Park', '#be185d']
};
const TODAY = new Date('2026-12-08T00:00:00');

// key, title, asset, budget ($K), due, priority (1-3), owner, stage, full, partial, risk, lab, spec
// Categories and budgets follow public DataVendor opportunities; everything else is sample data.
const SEED = [
  ['SUP-101', 'Manufacturing shop-floor records', 'data', 1950, '2027-01-15', 3, 'AK', 4, 3, 1, null, 'AI Lab A', 'Production, maintenance and inspection records from the shop floor. Several years of history, de-identified.'],
  ['SUP-102', 'Hardware and CAD design files', 'data', 1750, '2026-12-20', 3, 'JL', 3, 3, 4, null, 'AI Lab B', 'CAD assemblies, circuit designs and test results from real products, with revision history. Must own the IP.'],
  ['SUP-103', 'Law firm closed matters', 'data', 1650, '2026-12-18', 3, 'MR', 4, 1, 3, 'Client consent unclear for two firms. Legal review booked.', 'AI Lab B', 'Closed matters with pleadings, drafts, redlines and outcomes. Client consent, or documents that can be fully anonymized.'],
  ['SUP-104', 'Hedge fund market and risk data', 'data', 1500, '2027-01-08', 2, 'SP', 1, 0, 0, null, 'AI Lab C', 'Proprietary market, risk or sports data, or the code that trades on it.'],
  ['SUP-105', 'Construction project records', 'data', 1300, '2027-01-22', 2, 'AK', 0, 0, 0, null, 'AI Lab B', 'Project records, drawings and site imagery from completed projects.'],
  ['SUP-106', 'Game studio source code', 'code', 1300, '2026-12-15', 2, 'JL', 5, 2, 2, null, 'AI Lab A', 'Source from at least one shipped title that earns revenue, with full history. Unity, Unreal or Godot projects welcome.'],
  ['SUP-107', 'Payments transaction tables', 'data', 1150, '2026-12-12', 3, 'SP', 4, 3, 2, null, 'AI Lab C', 'Several years of transaction, order and inventory tables from a payments or commerce business.'],
  ['SUP-108', 'Consented patient-visit recordings', 'data', 1150, '2026-12-10', 3, 'MR', 2, 0, 2, 'Due in 2 days with only partial matches.', 'AI Lab B', 'Recordings of patient visits with transcripts and notes, with patient consent on file.'],
  ['SUP-109', 'Biotech lab notebooks', 'data', 1150, '2027-01-05', 2, 'AK', 1, 0, 0, null, 'AI Lab A', 'Electronic lab notebooks with protocols and results, including failed runs.'],
  ['SUP-110', 'Cybersecurity investigation records', 'data', 1000, '2026-12-30', 2, 'JL', 2, 1, 4, null, 'AI Lab C', 'Alert-to-resolution records the company owns, or private security software.'],
  ['SUP-111', 'Semiconductor run records', 'data', 1000, '2026-12-28', 1, 'SP', 3, 2, 3, 'One supplier was acquired. IP owner to confirm.', 'AI Lab B', 'Run records that tie each process recipe to a measured result.'],
  ['SUP-112', 'Private software codebases', 'code', 650, '2027-01-12', 2, 'AK', 4, 3, 1, null, 'AI Lab A', 'Private code a software company has built, with at least 3 years of history. Payments and fintech backends preferred.'],
  ['SUP-114', 'Legacy COBOL systems', 'code', 500, '2026-12-22', 2, 'MR', 0, 0, 0, null, 'AI Lab A', 'Mainframe COBOL with JCL and copybooks, ideally with a later migration.'],
  ['SUP-113', 'Multilingual call-center audio', 'data', 350, '2026-12-10', 1, 'JL', 5, 2, 1, null, 'AI Lab C', 'Consented call recordings with transcripts, ideally in more than one language. 1,000+ hours.'],
  ['SUP-099', 'Imaging studies with reports', 'data', 800, '2026-12-12', 2, 'SP', 5, 3, 2, null, 'AI Lab B', 'De-identified imaging studies and diagnostic tests, with their reports.']
];
// Shortlists that match the walkthrough samples.
const FIXED = {
  'SUP-101': [['Tallow Precision Parts', 86, 'full'], ['Granite Forge Co', 85, 'full'], ['Vexel Components', 77, 'full'], ['Northfield Contract Mfg', 72, 'partial']],
  'SUP-103': [['Ashworth & Vale LLP', 84, 'full'], ['Ironbridge Disputes', 77, 'partial'], ['Calder Partners', 73, 'partial'], ['Brightwell Legal Tech', 51, 'partial']],
  'SUP-112': [['Ledgerline Payments', 90, 'full'], ['Northbridge Fintech', 83, 'full'], ['Settlr', 82, 'full'], ['Paystream Inc', 75, 'partial']]
};
const SUPPLIERS = ['Brightline', 'Oakfield & Co', 'Halcyon Data', 'Marlow Works', 'Tessellate', 'Fernway', 'Quillon', 'Arden Tools', 'Pellucid', 'Corvid Studio', 'Lumen Ridge', 'Sable Point', 'Harrow & Finch', 'Westmere Group'];

const KEY = 'sm-board-v2';
let saved = {};
try { saved = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) { saved = {}; }
if (typeof saved !== 'object' || Array.isArray(saved)) saved = {};

const fmtDay = dt => dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
const fmtDate = d => fmtDay(new Date(d + 'T00:00:00'));
const dayOff = n => fmtDay(new Date(TODAY.getTime() - n * 864e5));
const money = k => k >= 1000 ? '$' + parseFloat((k / 1000).toFixed(2)) + 'M' : '$' + k + 'K';
const esc = s => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const daysLeft = d => Math.round((new Date(d + 'T00:00:00') - TODAY) / 864e5);

function shortlist(i, full, partial, key) {
  if (FIXED[key]) return FIXED[key];
  const rows = [];
  for (let n = 0; n < full + partial; n++) {
    const isFull = n < full;
    const score = isFull ? 92 - n * 4 - (i % 3) : 72 - (n - full) * 5 - (i % 4);
    rows.push([SUPPLIERS[(i * 3 + n) % SUPPLIERS.length], score, isFull ? 'full' : 'partial']);
  }
  return rows;
}
function baseLog(r) {
  // Days since posting at each stage; every date lands on or before today.
  const s = r.stage, end = r.i % 3, OFF = [0, 0, 1, 1, 6, 10], start = end + OFF[s];
  const L = [[dayOff(start), `Request posted by ${r.lab}`]];
  if (s >= 1) L.push([dayOff(start), 'Spec drafted; open questions sent to the AI lab']);
  if (s >= 2) L.push([dayOff(start - 1), `Spec confirmed. Sourcing run: ${100 + r.budget % 70} candidates scored in minutes`]);
  if (s >= 3) L.push([dayOff(start - 1), `${r.full + Math.min(r.partial, 2)} outreach messages approved and sent`]);
  const nS = Math.max(1, r.full - 1);
  if (s >= 4) L.push([dayOff(start - 6), `${nS} supplier${nS === 1 ? '' : 's'} signed up and shared ${nS === 1 ? 'a sample' : 'samples'}; checks started`]);
  if (s >= 5) L.push([dayOff(start - 10), 'Listings submitted and bought by the AI lab']);
  if (r.risk) L.push([dayOff(end), 'Flagged at risk: ' + r.risk]);
  return L.reverse();
}

let rows = [];
function build() {
  rows = SEED.map((a, i) => {
    const r = { i, key: a[0], title: a[1], asset: a[2], budget: a[3], due: a[4], pri: a[5], owner: a[6], stage: a[7], full: a[8], partial: a[9], risk: a[10], lab: a[11], spec: a[12] };
    r.short = shortlist(i, r.full, r.partial, r.key);
    r.log = baseLog(r);
    const s = saved[r.key];
    if (s && Number.isInteger(s.stage) && s.stage >= 0 && s.stage < STAGES.length) { r.stage = s.stage; r.log = (Array.isArray(s.extra) ? s.extra : []).concat(r.log); }
    return r;
  });
}
function persist(r, entry) {
  const s = saved[r.key] && Array.isArray(saved[r.key].extra) ? saved[r.key] : { stage: r.stage, extra: [] };
  s.stage = r.stage; if (entry) s.extra.unshift(entry);
  saved[r.key] = s;
  try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch (e) {}
}

// filters
const F = { q: '', assets: new Set(), owners: new Set(), risk: false, view: 'board', sort: ['due', 'asc'] };
const pass = r =>
  (!F.q || (r.key + ' ' + r.title + ' ' + r.lab).toLowerCase().includes(F.q)) &&
  (!F.assets.size || F.assets.has(r.asset)) &&
  (!F.owners.size || F.owners.has(r.owner)) &&
  (!F.risk || r.risk);

const $ = id => document.getElementById(id);
const av = (o, extra = '') => `<span class="av" style="background:${OWNERS[o][1]}" title="${OWNERS[o][0]}" ${extra}>${o}</span>`;
const pri = p => `<span class="pri p${p}" title="${['', 'Low', 'Medium', 'High'][p]} priority"><i></i><i></i><i></i></span>`;
const dueTxt = r => { const d = daysLeft(r.due); return r.stage === 5 ? fmtDate(r.due) : `<span class="due${d <= 3 ? ' late' : ''}">${d < 0 ? 'overdue' : d === 0 ? 'today' : fmtDate(r.due)}</span>`; };

function kpis() {
  const open = rows.filter(r => r.stage < 5);
  const ready = rows.filter(r => r.stage === 3 || r.stage === 4);
  const filled = rows.filter(r => r.stage === 5);
  const risk = rows.filter(r => r.risk && r.stage < 5);
  $('kpis').innerHTML = [
    ['Open requests', open.length, `${open.filter(r => r.stage < 2).length} not yet sourcing`],
    ['Budget in play', money(open.reduce((a, r) => a + r.budget, 0)), 'across open requests'],
    ['Shortlists ready', ready.length, 'minutes after the spec is confirmed'],
    ['Filled this month', filled.length, money(filled.reduce((a, r) => a + r.budget, 0)) + ' of budget'],
    ['At risk', risk.length, 'needs a person today', 'risk']
  ].map(([l, v, e, c]) => `<div class="kpi ${c || ''}"><small>${l}</small><b>${v}</b><em>${e}</em></div>`).join('');
}

function card(r) {
  return `<div class="card" role="button" tabindex="0" draggable="true" data-k="${r.key}" aria-label="${r.key} ${esc(r.title)}, ${STAGES[r.stage]}">
    <div class="meta"><span class="key">${r.key}</span>${r.risk ? '<span class="rdot" title="At risk"></span>' : ''}<span class="tag ${r.asset}">${ASSETS[r.asset]}</span></div>
    <div class="tt">${esc(r.title)}</div>
    <div class="meta">${pri(r.pri)}<span class="mono" style="font-size:12px">${money(r.budget)}</span>${r.full + r.partial ? `<span class="mt"><span class="mf">${r.full}F</span><span class="mp">${r.partial}P</span></span>` : ''}</div>
    <div class="cft">${dueTxt(r)} · ${r.lab}${av(r.owner)}</div>
  </div>`;
}

function board() {
  const vis = rows.filter(pass);
  $('boardView').innerHTML = STAGES.map((s, i) => {
    const c = vis.filter(r => r.stage === i);
    return `<div class="col" data-s="${i}"><div class="col-h">${s}<span class="ct">${c.length}</span><span class="csum">${c.length ? money(c.reduce((a, r) => a + r.budget, 0)) : ''}</span></div>${c.length ? c.map(card).join('') : '<div class="empty">Drop here</div>'}</div>`;
  }).join('');
  wireBoard();
}

function list() {
  const [k, dir] = F.sort, m = dir === 'asc' ? 1 : -1;
  const vis = rows.filter(pass).sort((a, b) => (a[k] > b[k] ? 1 : a[k] < b[k] ? -1 : 0) * m);
  const th = (key, label) => `<th><button data-sort="${key}" ${F.sort[0] === key ? `data-dir="${dir}"` : ''}>${label}</button></th>`;
  $('listView').innerHTML = `<table><thead><tr>${th('key', 'Key')}${th('title', 'Request')}${th('stage', 'Stage')}${th('asset', 'Asset')}${th('budget', 'Budget')}${th('due', 'Due')}<th>Matches</th>${th('owner', 'Owner')}</tr></thead><tbody>${
    vis.map(r => `<tr data-k="${r.key}" tabindex="0"><td class="key">${r.key}</td><td class="ttl">${r.risk ? '<span class="rdot" title="At risk"></span> ' : ''}${esc(r.title)}</td><td><span class="st s${r.stage}">${STAGES[r.stage]}</span></td><td><span class="tag ${r.asset}">${ASSETS[r.asset]}</span></td><td class="mono">${money(r.budget)}</td><td>${dueTxt(r)}</td><td><span class="mt"><span class="mf">${r.full}F</span><span class="mp">${r.partial}P</span></span></td><td>${av(r.owner)}</td></tr>`).join('')
  }</tbody></table>${vis.length ? '' : '<p style="padding:18px;color:var(--mute);margin:0">No requests match these filters.</p>'}`;
  $('listView').querySelectorAll('[data-sort]').forEach(b => b.onclick = () => {
    const key = b.dataset.sort;
    F.sort = [key, F.sort[0] === key && F.sort[1] === 'asc' ? 'desc' : 'asc'];
    list();
  });
  $('listView').querySelectorAll('tbody tr').forEach(tr => {
    tr.onclick = () => openDrawer(tr.dataset.k);
    tr.onkeydown = e => { if (e.key === 'Enter') openDrawer(tr.dataset.k); };
  });
}

function charts() {
  const vis = rows.filter(pass);
  const by = Object.keys(ASSETS).map(a => {
    const rs = vis.filter(r => r.asset === a);
    return [ASSETS[a], rs.filter(r => r.stage < 5).reduce((s, r) => s + r.budget, 0), rs.filter(r => r.stage === 5).reduce((s, r) => s + r.budget, 0), rs.length, a];
  });
  const max = Math.max(1, ...by.map(b => b[1] + b[2]));
  const WEEKS = [['Oct 26', 3, 1], ['Nov 2', 4, 2], ['Nov 9', 2, 2], ['Nov 16', 5, 3], ['Nov 23', 3, 2], ['Nov 30', 4, 2], ['Dec 7', 2, 1]];
  const wmax = Math.max(...WEEKS.map(w => Math.max(w[1], w[2])));
  $('chartView').innerHTML = `
    <div class="chart"><h4>Budget by asset type</h4><p>Open vs. filled, for the requests in view.</p>
      ${by.map(([l, o, f, n, a]) => `<div class="hb"><span>${l} <span style="color:var(--faint)">· ${n}</span></span><span class="tr"><span class="c-new" style="width:${o / max * 100}%"></span><span style="width:${f / max * 100}%;background:#0a0a0a"></span></span><span class="v">${money(o + f)}</span></div>`).join('')}
      <div class="lgd"><span><i class="c-new"></i>Open</span><span><i class="c-fill"></i>Filled</span></div>
    </div>
    <div class="chart"><h4>New vs. filled, by week</h4><p>Is the team keeping up with demand?</p>
      <div class="wkc">${WEEKS.map(([w, n, f]) => `<div class="g" title="${w}: ${n} new, ${f} filled"><span class="c-new" style="height:${n / wmax * 100}%"></span><span class="c-fill" style="height:${f / wmax * 100}%"></span><em>${w}</em></div>`).join('')}</div>
      <div class="lgd"><span><i class="c-new"></i>New requests</span><span><i class="c-fill"></i>Filled</span></div>
    </div>`;
}

function render() {
  kpis();
  const vis = rows.filter(pass).length;
  $('countNote').textContent = `Showing ${vis} of ${rows.length} requests${vis < rows.length ? ' (filtered)' : ''}. Moves and comments are saved in this browser only.`;
  $('boardView').hidden = F.view !== 'board';
  $('listView').hidden = F.view !== 'list';
  $('chartView').hidden = F.view !== 'charts';
  if (F.view === 'board') board(); else if (F.view === 'list') list(); else charts();
}

// drag and drop
let dragKey = null;
function wireBoard() {
  const bv = $('boardView');
  bv.querySelectorAll('.card').forEach(c => {
    c.onclick = () => openDrawer(c.dataset.k);
    c.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openDrawer(c.dataset.k); } };
    c.ondragstart = e => { dragKey = c.dataset.k; c.classList.add('dragging'); e.dataTransfer.effectAllowed = 'move'; e.dataTransfer.setData('text/plain', dragKey); };
    c.ondragend = () => { c.classList.remove('dragging'); dragKey = null; bv.querySelectorAll('.col').forEach(x => x.classList.remove('over')); };
  });
  bv.querySelectorAll('.col').forEach(col => {
    col.ondragover = e => { e.preventDefault(); col.classList.add('over'); };
    col.ondragleave = e => { if (!col.contains(e.relatedTarget)) col.classList.remove('over'); };
    col.ondrop = e => { e.preventDefault(); move(dragKey || e.dataTransfer.getData('text/plain'), +col.dataset.s); };
  });
}
function move(k, s) {
  const r = rows.find(x => x.key === k);
  if (!r || r.stage === s) { render(); return; }
  const entry = ['Today', `Moved from ${STAGES[r.stage]} to ${STAGES[s]}`];
  r.stage = s; r.log.unshift(entry); persist(r, entry);
  render();
  if (openKey === k) openDrawer(k);
}

// drawer
let openKey = null, lastFocus = null;
const drawer = $('drawer'), scrim = $('scrim');
function openDrawer(k) {
  const r = rows.find(x => x.key === k); if (!r) return;
  if (!openKey) lastFocus = document.activeElement;
  openKey = k;
  drawer.innerHTML = `
    <div class="dr-h"><span class="key">${r.key}</span><span class="tag ${r.asset}">${ASSETS[r.asset]}</span><button class="x" id="drClose" aria-label="Close">×</button></div>
    <div class="dr-b">
      <h3>${esc(r.title)}</h3>
      <dl class="props">
        <dt>Stage</dt><dd><select id="drStage" aria-label="Stage">${STAGES.map((s, i) => `<option value="${i}" ${i === r.stage ? 'selected' : ''}>${s}</option>`).join('')}</select></dd>
        <dt>Owner</dt><dd>${av(r.owner)} ${OWNERS[r.owner][0]}</dd>
        <dt>AI lab</dt><dd>${r.lab}</dd>
        <dt>Budget</dt><dd class="mono">${money(r.budget)}</dd>
        <dt>Due</dt><dd>${fmtDate(r.due)} ${r.stage < 5 ? `<span style="color:var(--mute)">· ${daysLeft(r.due) < 0 ? 'overdue' : daysLeft(r.due) === 1 ? '1 day' : daysLeft(r.due) + ' days'}</span>` : ''}</dd>
        <dt>Priority</dt><dd>${pri(r.pri)} ${['', 'Low', 'Medium', 'High'][r.pri]}</dd>
      </dl>
      ${r.risk ? `<div class="risk-box"><b style="font-weight:600">At risk.</b> ${esc(r.risk)}</div>` : ''}
      <div class="dr-sec"><div class="lbl">Spec</div><p>${esc(r.spec)}</p></div>
      <div class="dr-sec"><div class="lbl">Shortlist</div>${r.short.length ? `<table class="sl"><tbody>${r.short.map(([n, s, t]) => `<tr><td>${n}</td><td class="n">${s}</td><td><span class="badge ${t}">${t === 'full' ? 'Full' : 'Partial'}</span></td></tr>`).join('')}</tbody></table>` : '<p style="color:var(--mute)">Not sourced yet.</p>'}</div>
      <div class="dr-sec"><div class="lbl">Activity</div><ul class="log">${r.log.map(([t, m]) => `<li><time>${t}</time><span>${esc(m)}</span></li>`).join('')}</ul>
        <form class="cm" id="drForm"><input id="drNote" placeholder="Add a comment" aria-label="Add a comment" maxlength="200"><button class="b b-dark">Post</button></form></div>
    </div>`;
  drawer.classList.add('open'); drawer.setAttribute('aria-hidden', 'false'); scrim.hidden = false;
  $('drClose').onclick = closeDrawer;
  $('drStage').onchange = e => move(k, +e.target.value);
  $('drForm').onsubmit = e => {
    e.preventDefault();
    const v = $('drNote').value.trim(); if (!v) return;
    const entry = ['Today', 'You: ' + v]; r.log.unshift(entry); persist(r, entry); openDrawer(k);
  };
  drawer.focus();
}
function closeDrawer() {
  openKey = null; drawer.classList.remove('open'); drawer.setAttribute('aria-hidden', 'true'); scrim.hidden = true;
  if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
}
scrim.onclick = closeDrawer;
document.addEventListener('keydown', e => {
  if (!openKey) return;
  if (e.key === 'Escape') { closeDrawer(); return; }
  if (e.key === 'Tab') {
    const f = [...drawer.querySelectorAll('button, select, input')];
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && (document.activeElement === first || document.activeElement === drawer)) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// controls
$('assetChips').innerHTML = Object.entries(ASSETS).map(([k, l]) => `<button class="chip" data-a="${k}" aria-pressed="false">${l}</button>`).join('');
$('assetChips').querySelectorAll('.chip').forEach(b => b.onclick = () => {
  const a = b.dataset.a; F.assets.has(a) ? F.assets.delete(a) : F.assets.add(a);
  b.setAttribute('aria-pressed', F.assets.has(a)); render();
});
$('ownerChips').innerHTML = Object.keys(OWNERS).map(o => `<button class="av" data-o="${o}" style="background:${OWNERS[o][1]}" title="${OWNERS[o][0]}" aria-label="Filter by ${OWNERS[o][0]}" aria-pressed="false">${o}</button>`).join('');
$('ownerChips').querySelectorAll('.av').forEach(b => b.onclick = () => {
  const o = b.dataset.o; F.owners.has(o) ? F.owners.delete(o) : F.owners.add(o);
  b.setAttribute('aria-pressed', F.owners.has(o)); render();
});
$('q').oninput = e => { F.q = e.target.value.trim().toLowerCase(); render(); };
$('riskOnly').onchange = e => { F.risk = e.target.checked; render(); };
$('viewSeg').querySelectorAll('button').forEach(b => b.onclick = () => {
  F.view = b.dataset.v;
  $('viewSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
  render();
});
$('reset').onclick = () => { saved = {}; try { localStorage.removeItem(KEY); } catch (e) {} closeDrawer(); for (const k in sigDone) delete sigDone[k]; build(); render(); drawSignals(); };

// demand signals (sample)
const SIGNALS = [
  ['Robotics teleoperation logs', 'data', 'Two AI labs asked about it in the last three weeks; no open request yet.', 'Build supplier pool'],
  ['Insurance claims files', 'data', 'Coming up more often in AI lab requests this quarter, with budgets rising each time.', 'Build supplier pool'],
  ['Multilingual call-center audio', 'data', 'SUP-113 was filled this month. Two past vendors expect more in Q1.', 'Re-contact past vendors']
];
const sigDone = {};
function drawSignals() {
  $('sigs').innerHTML = SIGNALS.map(([t, a, why, act], i) => `<div><b>${esc(t)} <span class="tag ${a}">${ASSETS[a]}</span></b><p>${esc(why)}</p>${sigDone[i] ? `<span class="done">✓ ${act === 'Re-contact past vendors' ? 'Follow-ups queued' : 'Pool queued for sourcing'}</span>` : `<button class="b b-light" data-i="${i}">${act}</button>`}</div>`).join('');
  $('sigs').querySelectorAll('button').forEach(b => b.onclick = () => { sigDone[b.dataset.i] = 1; drawSignals(); });
}

build(); render(); drawSignals();
})();
