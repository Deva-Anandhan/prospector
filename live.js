// Live run: renders the real request, pools, scored shortlist and call-first drafts from live-data.js.
(() => {
  const L = window.LIVE, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TAG = { full: 'Matches', partial: 'Partly matches', outside: 'Falls outside' };
  const W = {}; L.crit.forEach(([k, , w]) => W[k] = w);
  let seg = 'all', open = null, base = {};

  const score = s => { let t = 0, w = 0; L.crit.forEach(([k]) => { t += (s.s[k] || 0) * W[k]; w += W[k]; }); return w ? Math.round(t / w * 100) : 0; };
  const tag = (s, v) => { if (!L.must(s.s)) return 'outside'; const t = v >= 75 ? 'full' : v >= 50 ? 'partial' : 'outside'; return t === 'full' && s.flags.length ? 'partial' : t; };
  const ranked = () => L.sup.map(s => { const v = score(s); return { ...s, v, t: tag(s, v) }; }).sort((a, b) => b.v - a.v || a.n.localeCompare(b.n));
  const setBase = () => { base = {}; ranked().forEach((s, i) => base[s.n] = i); };

  // Hero stats
  const drawStats = () => {
    const r = ranked(), pass = L.sup.filter(s => L.must(s.s)).length, full = r.filter(s => s.t === 'full').length;
    $('liveStats').innerHTML = [[L.sup.length, 'Real companies researched'], [pass, 'Pass the must-have screen'], [full, 'Full matches at these weights'], [0, 'Contacted']]
      .map(([b, t]) => `<div class="stat"><b>${b}</b><span>${t}</span></div>`).join('');
  };

  // Step 1: the request
  const q = L.request, list = (h, a, cls) => `<div><div class="lbl">${h}</div><ul class="lr-list ${cls}">${a.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>`;
  $('lrReq').innerHTML = `<p class="lr-tag">${esc(q.tagline)} <span class="mono">${esc(q.profile)}</span></p>
    <div class="lr-cols">${list('Must-haves → the screen', q.must, 'must')}${list('Nice-to-haves → the weights', q.nice, 'nice')}${list('Not a fit → excluded', q.not, 'not')}</div>`;

  // Step 2: pools
  $('lrPools').innerHTML = Object.entries(L.segs).map(([k, [name, d]]) => {
    const n = L.sup.filter(s => s.seg === k).length;
    return `<div><span class="n mono">${n} COMPANIES</span><h3>${esc(name)}</h3><p>${esc(d)}</p></div>`;
  }).join('');

  // Step 3: weights, filter, table
  $('lrWeights').innerHTML = `<div class="lbl">Weights</div>` + L.crit.map(([k, l, , d]) =>
    `<div class="w"><label title="${esc(d)}">${l}<span class="mono" id="lv-${k}">${W[k].toFixed(2)}</span></label><input type="range" min="0" max="0.5" step="0.05" value="${W[k]}" data-k="${k}" aria-label="${l}"></div>`).join('') +
    `<button class="b b-light" id="lrReset" style="margin-top:6px">Reset weights</button>`;
  document.querySelectorAll('#lrWeights input').forEach(r => {
    r.oninput = () => { W[r.dataset.k] = +r.value; $('lv-' + r.dataset.k).textContent = (+r.value).toFixed(2); drawRank(); drawStats(); };
    r.onchange = () => { setBase(); drawRank(); };
  });
  $('lrReset').onclick = () => { L.crit.forEach(([k, , w]) => { W[k] = w; $('lv-' + k).textContent = w.toFixed(2); document.querySelector(`#lrWeights input[data-k="${k}"]`).value = w; }); setBase(); drawRank(); drawStats(); };

  const segs = [['all', 'All'], ...Object.entries(L.segs).map(([k, [n]]) => [k, n])];
  $('lrSeg').innerHTML = segs.map(([k, n]) => `<button aria-pressed="${k === seg}" data-k="${k}">${esc(n)}</button>`).join('');
  $('lrSeg').onclick = e => { const b = e.target.closest('button'); if (!b) return; seg = b.dataset.k; $('lrSeg').querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); drawRank(); };

  const detail = s => `<tr class="ex"><td colspan="4">
      <div class="mini">${L.crit.map(([k, l]) => `<div><span>${l}</span><span class="mono">${Math.round((s.s[k] || 0) * 100)}</span></div>`).join('')}</div>
      <dl class="lr-dl">
        <div><dt>What it is</dt><dd>${esc(s.ind)}. ${esc(s.facts)}</dd></div>
        <div><dt>Stack</dt><dd>${esc(s.stackNote)}</dd></div>
        <div><dt>Why now</dt><dd>${esc(s.whyNote)}</dd></div>
        <div><dt>Risk to check</dt><dd>${esc(s.risk)}</dd></div>
        <div><dt>Who to approach</dt><dd>${esc(s.who)}</dd></div>
        <div><dt>Sources</dt><dd>${s.src.map(([t, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(t)} ↗</a>`).join(' · ')}</dd></div>
      </dl>
      ${!L.must(s.s) ? '<div class="lr-note red">Fails the must-have screen, so it stays outside regardless of score.</div>' : s.flags.length && s.v >= 75 ? '<div class="lr-note amber">High score, but the risk flag holds it at partial until someone checks.</div>' : ''}
    </td></tr>`;

  const drawRank = () => {
    const r = ranked(), rows = r.filter(s => seg === 'all' || s.seg === seg);
    $('lrRank').innerHTML = rows.map(s => {
      const i = r.indexOf(s), was = base[s.n];
      const mv = was === undefined || was === i ? '<span class="move"></span>' : was > i ? '<span class="move">▲</span>' : '<span class="move dn">▼</span>';
      return `<tr class="s" tabindex="0" aria-expanded="${open === s.n}" data-n="${esc(s.n)}"><td>${mv}<b style="font-weight:500">${esc(s.n)}</b>${s.flags.map(f => ` <span class="badge flag">${esc(f)}</span>`).join('')}<div class="lr-ind">${esc(s.ind)}</div><div class="bar"><b style="width:${s.v}%"></b></div></td>
        <td class="hide-xs" style="color:var(--mute)">${esc(L.segs[s.seg][0])}</td><td class="num">${s.v}</td><td><span class="badge ${s.t}">${TAG[s.t]}</span></td></tr>` + (open === s.n ? detail(s) : '');
    }).join('');
  };
  const toggle = tr => { const n = tr.dataset.n; open = open === n ? null : n; drawRank(); };
  $('lrRank').onclick = e => { const tr = e.target.closest('tr.s'); if (tr && !e.target.closest('a')) toggle(tr); };
  $('lrRank').onkeydown = e => { const tr = e.target.closest('tr.s'); if (tr && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); toggle(tr); $('lrRank').querySelector(`tr.s[data-n="${CSS.escape(tr.dataset.n)}"]`).focus(); } };

  // Step 4: call first
  $('lrCalls').innerHTML = L.callFirst.map((c, i) => {
    const s = L.sup.find(x => x.n === c.n);
    return `<div class="lr-call"><div class="lr-call-h"><span class="mono">0${i + 1}</span><b>${esc(c.n)}</b><span class="badge src">${esc(L.segs[s.seg][0])}</span></div>
      <p class="lr-why">${esc(c.why)}</p><div class="lbl">To: ${esc(s.who)}</div><div class="msg lr-msg">${esc(c.draft)}</div>
      <div class="lr-state">Draft · not sent</div></div>`;
  }).join('');

  setBase(); drawStats(); drawRank();
})();
