// Live run: renders the real request, pools, scored shortlist and call-first drafts from live-data.js.
(() => {
  const L = window.LIVE, $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const TAG = { full: 'Matches', partial: 'Partly matches', outside: 'Falls outside' };
  const W = {}; L.crit.forEach(([k, , w]) => W[k] = w);

  // Private code estimate. Engineers are about 25–40% of headcount, and the average team over a company's
  // life is about 60% of its peak, so engineer-years ≈ peak × 0.15 to 0.24 × years active.
  // If the source counts engineers directly, engineer-years ≈ engineers × 0.6 × years.
  const YEAR = 2026;
  const est = s => {
    const v = s.vol; if (!v || !v.peak || !v.from) return null;
    const yrs = Math.max(1, (v.to === 'now' ? YEAR : v.to) - v.from);
    const [a, b] = v.eng ? [0.5, 0.7] : [0.15, 0.24];
    const r5 = x => x < 50 ? Math.round(x) : Math.round(x / 5) * 5;
    const ey = [r5(v.peak * a * yrs), r5(v.peak * b * yrs)];
    return { yrs, ey, prs: [ey[0] * 100, ey[1] * 250] };
  };
  const volMark = e => { if (!e) return .3; const m = (e.ey[0] + e.ey[1]) / 2;
    return m >= 300 ? 1 : m >= 150 ? .85 : m >= 75 ? .7 : m >= 40 ? .55 : m >= 25 ? .4 : .2; };
  L.sup.forEach(s => { s.est = est(s); s.s.vol = volMark(s.est); });
  const big = n => n >= 1000 ? Math.round(n / 1000).toLocaleString('en-US') + 'K' : String(n);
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
      ${volCard(s)}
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

  function volCard(s) {
    const e = s.est, v = s.vol || {};
    const row = (k, val, note) => `<div class="vc-r"><span>${k}</span><b class="mono">${val}</b><em>${note || ''}</em></div>`;
    return `<div class="vc"><div class="vc-h">Private code estimate <span class="badge src">Estimate · confirm with a sample</span></div>
      ${e ? row('Engineer-years', `${e.ey[0]}–${e.ey[1]}`, `${esc(v.basis || '')}`) +
        row('Pull requests', `${big(e.prs[0])}–${big(e.prs[1])}`, 'Engineer-years × 100 to 250 a year. A rough range, not a count') +
        row('History', `${v.from}–${v.to === 'now' ? 'now' : v.to}`, `About ${e.yrs} years of commits`) +
        row('Team', esc(v.peakLabel), v.url ? `<a href="${esc(v.url)}" target="_blank" rel="noopener">${esc(v.src || 'Source')} ↗</a>` : v.src ? `Per ${esc(v.src)}` : 'Per the shutdown coverage below')
      : row('Engineer-years', 'Unknown', 'No public headcount found, so the volume mark is capped at 30 until the company confirms.')}
      ${v.pub ? row('Public code', esc(v.pubLabel || 'Checked'), esc(v.pub)) : ''}
    </div>`;
  }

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
  // The shortlist draws after load and shifts the page, so land on a linked section again.
  if (location.hash) requestAnimationFrame(() => document.getElementById(location.hash.slice(1))?.scrollIntoView());
})();
