// Walkthrough logic. All supplier companies are fictional sample data.
const OPPS=[
 {id:'pay',short:'Software code',cfg:'codebase.yaml + lab_a.yaml',what:'a codebase like yours',owner:['Alex','AK','#4f46e5'],
  mustTxt:['history: 3+ years','rights: seller owns IP'],
  rfp:[['Private codebases from software companies, ideally ',''],['payments or fintech backends','domain'],['. Code must ',''],['not be publicly available','private'],[', with ',''],['at least 3 years of commit history','hist'],['. Preferred: ',''],['Java, Go or Python','stack'],['. ',''],['Linked tickets and PRs are a plus','nice'],['. Seller must ',''],['own the IP outright','rights'],[', with ',''],['secrets and customer data removed','pii'],['. Budget ',''],['up to $650K','budget'],['.','']],
  spec:[['domain','Domain','Payments / fintech',1],['private','Private','Required',1],['hist','History','3+ years',1],['stack','Stack','Java, Go, Python',0],['nice','Nice to have','Tickets, PRs',0],['rights','Rights','Seller owns IP',1],['pii','Privacy','Secrets + PII removed',1],['budget','Budget','≤ $650K',0],['deadline','Deadline','Jan 12',0],['aud','Audience','Invited vendors',0],['q','Exclusivity','Not stated',2]],
  crit:[['stack','Stack match',.30],['hist','History depth',.20],['domain','Domain fit',.20],['rights','Rights clarity',.15],['size','Org size',.15]],
  sup:[
   {n:'Ledgerline Payments',p:'A',sig:'Listed a reconciliation service in Nov',s:{stack:.95,hist:.9,domain:.95,rights:.9,size:.7},why:'your 7-year Java payments core is a close fit',flags:[]},
   {n:'Settlr',p:'B',sig:'Inactive since 2025 · Go',s:{stack:.9,hist:.75,domain:.9,rights:.85,size:.6},why:'your Go payments API and four years of history match what they need',flags:[]},
   {n:'Northbridge Fintech',p:'B',sig:'Hiring Java + Kafka engineers',s:{stack:.8,hist:.85,domain:.8,rights:.8,size:.9},why:'your payments platform has the history and stack they are asking for',flags:[]},
   {n:'Paystream Inc',p:'B',sig:'Acquired 2024',s:{stack:.85,hist:.8,domain:.85,rights:.45,size:.65},why:'',flags:['Check acquirer owns IP']},
   {n:'Kestrel Dev Studio',p:'B',sig:'Agency · client builds',s:{stack:.75,hist:.7,domain:.6,rights:.25,size:.5},why:'',flags:['Client-owned code']},
   {n:'Coinvista',p:'B',sig:'Inactive · 18 months of code',s:{stack:.5,hist:.35,domain:.5,rights:.8,size:.3},why:'',flags:['Under 3 years']}
  ],must:s=>s.hist>=.5&&s.rights>=.3,
  ev:{n:'Ledgerline Payments',checks:[['Sample first','Two services shared before full prep; the estimator first ran on counts only (lines, years, languages)','ok'],['Coverage against the spec','Java payments core, 7 years of commits, linked tickets; history mark corrected 90 → 95','ok'],['Rights and provenance','Own product; no exclusive license in force; open-source code excluded','ok'],['Secrets and personal data','14 API keys and 2 test-card files found; removal list sent to the vendor','warn'],['Duplicates','9% is copied open-source code, excluded from size','ok'],['Size','1.2M lines after exclusions','ok'],['Estimator','Advisory value range fits the budget','ok']]},
  rel:{n:'Ledgerline Payments',rows:[['Owner','Alex Kim'],['Has','Reconciliation service (listed Nov)'],['Licensed to','1 AI lab, non-exclusive'],['Last AI lab passed because','No AI lab has passed yet'],['Might have next','Fraud-rules engine, after their Q1 migration'],['Next follow-up','Apr 15 · ask about the fraud engine']]}},
 {id:'mfg',short:'Manufacturing ops',cfg:'company_data.yaml + lab_a.yaml',what:'plant operations data like yours',owner:['Alex','AK','#4f46e5'],
  mustTxt:['domain: discrete manufacturing','history: several years'],
  rfp:[['Shop-floor records from ',''],['discrete manufacturers','domain'],[': ',''],['production, maintenance and inspection records','vol'],['. ',''],['Several years of records','hist'],[' from an operating or recently closed plant. Data must be ',''],['de-identified','pii'],[' and ',''],['owned by the manufacturer','rights'],['. ',''],['Machine telemetry is a plus','nice'],['. Budget ',''],['up to $1.95M','budget'],['.','']],
  spec:[['type','Asset','Company operations data',1],['domain','Domain','Discrete manufacturing',1],['vol','Contents','Production, maintenance, inspection',1],['hist','History','Several years',1],['nice','Nice to have','Machine telemetry',0],['rights','Rights','Manufacturer owns',1],['pii','Privacy','De-identified',1],['budget','Budget','≤ $1.95M',0],['deadline','Deadline','Jan 15',0],['aud','Audience','Invited vendors',0],['q','Format','Not stated',2]],
  crit:[['domain','Domain fit',.25],['size','Data coverage',.25],['hist','History depth',.20],['rights','Rights clarity',.20],['stack','Systems in use',.10]],
  sup:[
   {n:'Tallow Precision Parts',p:'A',sig:'Listed inspection records in Sep',s:{domain:.9,size:.8,hist:.85,rights:.9,stack:.8},why:'the inspection records you listed in September show you have what they need',flags:[]},
   {n:'Granite Forge Co',p:'B',sig:'Hiring MES engineers · 22 years operating',s:{domain:.9,size:.75,hist:.95,rights:.8,stack:.85},why:'two decades of plant records and a modern MES make you a strong fit',flags:[]},
   {n:'Vexel Components',p:'B',sig:'Closed a plant in 2025',s:{domain:.85,size:.7,hist:.8,rights:.75,stack:.7},why:'the records from your closed plant look like a strong fit for one of them',flags:[]},
   {n:'Northfield Contract Mfg',p:'B',sig:'Contract manufacturer',s:{domain:.85,size:.8,hist:.85,rights:.3,stack:.8},why:'',flags:['Customer-owned data']},
   {n:'Plantwise Analytics',p:'B',sig:'Analytics software, not a plant',s:{domain:.6,size:.35,hist:.5,rights:.45,stack:.6},why:'',flags:['Aggregated, not raw']}
  ],must:s=>s.domain>=.7&&s.hist>=.5,
  ev:{n:'Tallow Precision Parts',checks:[['Sample first','One month of exports shared before full prep','ok'],['Coverage against the spec','Production and inspection records for 5 years; maintenance only from 2024; coverage mark corrected 80 → 72','warn'],['Rights and provenance','Own plant data; no customer-owned records; no exclusive license in force','ok'],['Personal data','Operator names in 3% of rows, masked automatically','ok'],['Duplicates','Two exports overlap; 11% of rows removed','ok'],['Size','4.1M records after clean-up','ok'],['Estimator','Advisory value range fits the budget','ok']]},
  rel:{n:'Tallow Precision Parts',rows:[['Owner','Alex Kim'],['Has','Inspection records (listed Sep)'],['Licensed to','1 AI lab, non-exclusive'],['Last AI lab passed because','Wanted maintenance records before 2024'],['Might have next','Machine telemetry, once their new system is live'],['Next follow-up','Jan 20 · ask about telemetry data']]}},
 {id:'legal',short:'Legal matters',cfg:'company_data.yaml + lab_b.yaml',what:'closed matter files',owner:['Maya','MR','#c2410c'],
  mustTxt:['rights: firm confirms it can license'],
  rfp:[['Complete files from ',''],['closed legal matters','type'],[': ',''],['pleadings, drafts, redlines and outcomes','vol'],[', in ',''],['litigation or M&A','domain'],['. Files must be ',''],['covered by client consent or fully anonymized','pii'],[', and the firm must ',''],['confirm it can license them','rights'],['. ',''],['Full draft history preferred','nice'],['. Budget ',''],['up to $1.65M','budget'],['.','']],
  spec:[['type','Asset','Closed matter files',1],['vol','Contents','Pleadings → outcomes',1],['domain','Practice','Litigation / M&A',1],['pii','Privacy','Consent or anonymized',1],['rights','Rights','Firm confirms',1],['nice','Nice to have','Draft history',0],['budget','Budget','≤ $1.65M',0],['deadline','Deadline','Dec 18',0],['aud','Audience','Invited vendors',0],['q','Jurisdiction','Not stated',2]],
  crit:[['domain','Practice fit',.30],['hist','Volume',.25],['size','Completeness',.20],['rights','Rights & consent',.25]],
  sup:[
   {n:'Ashworth & Vale LLP',p:'A',sig:'Asked about legal data in Nov',s:{domain:.9,hist:.85,size:.8,rights:.8},why:'your litigation archive looks close to what one of them wants',flags:[]},
   {n:'Calder Partners',p:'B',sig:'Dissolved M&A boutique',s:{domain:.85,hist:.8,size:.7,rights:.55},why:'',flags:['Verify client terms']},
   {n:'Ironbridge Disputes',p:'B',sig:'Litigation firm',s:{domain:.95,hist:.9,size:.85,rights:.35},why:'',flags:['Consent is hard']},
   {n:'Brightwell Legal Tech',p:'B',sig:'Drafting product data',s:{domain:.6,hist:.5,size:.5,rights:.4},why:'',flags:['Templates, not matters']}
  ],must:s=>s.rights>=.3,
  ev:{n:'Ashworth & Vale LLP',checks:[['Sample first','50 anonymized matters shared before full prep','ok'],['Coverage against the spec','2,300 matters from pleadings to outcome; M&A is thin','warn'],['Consent and personal data','Client consent on file for 61%; the rest need anonymizing','warn'],['Duplicates','Template drafts removed (8% of files)','ok'],['Size','2,300 matters, 410K documents','ok'],['Estimator','Advisory value range for litigation; M&A valued separately','ok']]},
  rel:{n:'Ashworth & Vale LLP',rows:[['Owner','Maya Rao'],['Has','Litigation archive (asked about selling in Nov)'],['Licensed to','Nobody yet'],['Last AI lab passed because','No AI lab has passed yet'],['Might have next','Employment matters archive'],['Next follow-up','Jan 12 · send consent template']]}}
];
// Asset type is shown first in every spec.
OPPS[0].spec.unshift(['type','Asset','Codebase',1]);

const TAG={full:'Full match',partial:'Partial match',outside:'Outside'};
let oi=0, W={}, open=null, base={}, di=0;
const approved={};
const $=id=>document.getElementById(id);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const O=()=>OPPS[oi];

function initW(){W={};O().crit.forEach(([k,,w])=>W[k]=w);base={};ranked().forEach((s,i)=>base[s.n]=i)}
function sc(s){let t=0,w=0;O().crit.forEach(([k])=>{t+=(s.s[k]||0)*W[k];w+=W[k]});return w?Math.round(t/w*1000)/1000:0}
function tag(s,v){if(!O().must(s.s))return'outside';const p=Math.round(v*100),t=p>=75?'full':p>=50?'partial':'outside';return t==='full'&&s.flags.length?'partial':t}
function ranked(){return O().sup.map(s=>{const v=sc(s);return{...s,v,t:tag(s,v)}}).sort((a,b)=>b.v-a.v)}

const seg=$('oppSeg');
OPPS.forEach((o,i)=>{const b=document.createElement('button');b.textContent=o.short;b.onclick=()=>{oi=i;open=null;di=0;initW();all()};seg.appendChild(b)});

function drawRead(){
  [...seg.children].forEach((b,i)=>b.setAttribute('aria-pressed',i===oi));
  $('req').innerHTML=O().rfp.map(([t,k])=>k?`<mark data-k="${k}">${esc(t)}</mark>`:esc(t)).join('');
  $('fields').innerHTML=O().spec.map(([k,l,v,m])=>`<div class="f ${m===2?'q':''}" data-k="${k}"><span class="k">${l}</span><span class="v">${esc(v)}</span>${m===1?'<span class="must">must</span>':m===2?'<span class="qtag">ask</span>':'<span></span>'}</div>`).join('');
  const unlink=()=>document.querySelectorAll('#step1 .on').forEach(e=>e.classList.remove('on'));
  document.querySelectorAll('#step1 [data-k]').forEach(e=>{
    e.onmouseenter=()=>document.querySelectorAll(`#step1 [data-k="${e.dataset.k}"]`).forEach(x=>x.classList.add('on'));
    e.onmouseleave=unlink;
    e.onclick=()=>{unlink();document.querySelectorAll(`#step1 [data-k="${e.dataset.k}"]`).forEach(x=>x.classList.add('on'))};
  });
  document.querySelectorAll('.oppName').forEach(e=>e.textContent=O().short);
}
function drawPools(){
  const r=ranked(), a=r.filter(s=>s.p==='A'), b=r.filter(s=>s.p==='B');
  $('srcCount').textContent=`${a.length} existing · ${b.length} new`;
  const row=s=>`<div class="row"><span class="dot" style="background:${s.p==='A'?'#4f46e5':'#a1a1aa'}"></span><span class="nm">${esc(s.n)}</span><span class="meta hide-xs">${esc(s.sig)}</span><span class="r">${s.flags.map(f=>`<span class="badge flag">${esc(f)}</span>`).join('')}<span class="badge ${s.t}">${TAG[s.t]}</span></span></div>`;
  $('pools').innerHTML=`<div class="lbl">Existing vendors · matched first, and asked for referrals</div>${a.map(row).join('')}<div class="ghost-row"><i style="width:28%"></i><i style="width:18%;margin-left:auto"></i></div>
  <div class="lbl" style="margin-top:16px">New supply · inactive and acquired companies, hiring signals, vendor referrals, curated lists</div>${b.map(row).join("")}<div class="ghost-row"><i style="width:34%"></i><i style="width:14%;margin-left:auto"></i></div>`;
}
function drawScore(){
  $('cfgName').textContent=O().cfg;
  $('weights').innerHTML=`<div class="lbl">Weights</div>`+O().crit.map(([k,l])=>`<div class="w"><label>${l}<span class="mono" id="v-${k}">${W[k].toFixed(2)}</span></label><input type="range" min="0" max="0.5" step="0.05" value="${W[k]}" data-k="${k}" aria-label="${l}"></div>`).join('')+
    `<div class="cfg mono">must_have:\n${O().mustTxt.map(x=>'  '+x).join('\n')}</div>`;
  document.querySelectorAll('#weights input').forEach(r=>r.oninput=()=>{W[r.dataset.k]=+r.value;$('v-'+r.dataset.k).textContent=(+r.value).toFixed(2);drawRank();drawPools();drawKan();drawDraft()});
  drawRank();
}
function drawRank(){
  const r=ranked();
  $('rank').innerHTML=r.map((s,i)=>{
    const was=base[s.n], mv=was===undefined||was===i?'<span class="move"></span>':was>i?'<span class="move">▲</span>':'<span class="move dn">▼</span>';
    return `<tr class="s" data-n="${esc(s.n)}"><td>${mv}<b style="font-weight:500">${esc(s.n)}</b>${s.flags.map(f=>` <span class="badge flag">${esc(f)}</span>`).join('')}<div class="bar"><b style="width:${Math.round(s.v*100)}%"></b></div></td><td class="hide-xs" style="color:var(--mute)">${esc(s.sig)}</td><td class="num">${Math.round(s.v*100)}</td><td><span class="badge ${s.t}">${TAG[s.t]}</span></td></tr>`+
    (open===s.n?`<tr class="ex"><td colspan="4"><div class="mini">${O().crit.map(([k,l])=>`<div><span>${l}</span><span class="mono">${Math.round((s.s[k]||0)*100)}</span></div>`).join('')}</div>${!O().must(s.s)?'<div style="margin-top:8px;color:var(--red)">Fails a must-have, so it stays outside regardless of score.</div>':s.flags.length&&s.v>=.75?'<div style="margin-top:8px;color:var(--amber)">High score, but the risk flag holds it at partial until someone checks.</div>':''}</td></tr>`:'');
  }).join('');
  document.querySelectorAll('#rank tr.s').forEach(tr=>tr.onclick=()=>{open=open===tr.dataset.n?null:tr.dataset.n;drawRank()});
}
function fulls(){return ranked().filter(s=>s.t==='full')}
function drawDraft(){
  const f=fulls(), ap=approved[O().id]||[];
  if(!f.length){$('draftTo').textContent='No full matches at these weights';$('draftBody').textContent='';$('draftState').className='badge outside';$('draftState').textContent='Nothing to draft';$('tl').innerHTML='';$('approve').disabled=true;return}
  const s=f[di%f.length], done=ap.includes(s.n);
  $('draftTo').innerHTML=`To <b style="color:var(--ink);font-weight:500">${esc(s.n)}</b> · ${s.p==='A'?'existing vendor':'new supplier'} · ${di%f.length+1} of ${f.length}`;
  const what=O().what;
  $('draftBody').textContent=`Hi,\n\nWe work with AI labs that are looking for ${what}, and ${s.why}.\n\nAI labs license it for training while you keep ownership, and we help you remove secrets and personal data first. Open to a 15-minute call this week to see what it could be worth?\n\n[SDR name]`;
  $('draftState').className='badge '+(done?'full':'partial');$('draftState').textContent=done?'Sent':'Waiting for approval';
  $('approve').textContent=done?'Sent ✓':'Approve and send';$('approve').disabled=done;
  const [nm,ini,col]=O().owner;
  $('tl').innerHTML=`<li><span class="av" style="background:#a1a1aa">✦</span><span><b>Prospector</b> drafted from the spec</span></li>
    <li><span class="av" style="background:${col}">${ini[0]}</span><span><b>${nm}</b> left a note</span></li>
    <div class="note">Mention the personal-data cleanup up front; owners always ask.</div>
    ${done?`<li><span class="av" style="background:#16a34a">✓</span><span><b>${nm}</b> approved and sent it</span></li>`:'<li><span class="av" style="background:#e4e4e7;color:#71717a">·</span><span style="color:var(--faint)">Waiting for a person to approve and send</span></li>'}`;
}
$('approve').onclick=()=>{const f=fulls();if(!f.length)return;const s=f[di%f.length];approved[O().id]=[...(approved[O().id]||[]),s.n];drawDraft();drawKan()};
$('nextDraft').onclick=()=>{di++;drawDraft()};
function drawKan(){
  const r=ranked(), ap=approved[O().id]||[], li=evDec[O().id]==='Accepted for listing'?[O().ev.n]:[];
  const cols=[['Needs review',r.filter(s=>s.t==='partial'&&!ap.includes(s.n)&&!li.includes(s.n))],['Drafted',r.filter(s=>s.t==='full'&&!ap.includes(s.n)&&!li.includes(s.n))],['Approved and sent',r.filter(s=>ap.includes(s.n)&&!li.includes(s.n))],['Listed',r.filter(s=>li.includes(s.n))]];
  $('kan').innerHTML=cols.map(([h,l])=>`<div class="colk"><h4>${h}<span>${l.length}</span></h4>${l.map(s=>`<div class="kc">${esc(s.n)}<small>${Math.round(s.v*100)} · ${TAG[s.t]}</small></div>`).join('')||(h==='Listed'?'<small style="color:var(--faint);font-size:12px">Moves here when the data is accepted for listing</small>':'')}</div>`).join('');
}
let evRun={}, evDec={};
function drawEval(){
  const e=O().ev, ran=evRun[O().id], dec=evDec[O().id];
  $('evWho').textContent=e.n;
  $('evList').innerHTML=e.checks.map(([l,r,st],i)=>`<li class="ck ${ran?st:'wait'}" style="${ran?`animation-delay:${i*120}ms`:''}"><span class="ck-i">${ran?(st==='ok'?'✓':'!'):'·'}</span><span><b>${l}</b><small>${ran?esc(r):'Not run yet'}</small></span></li>`).join('');
  $('evRun').hidden=!!ran;
  $('evDecide').hidden=!ran||!!dec;
  $('evState').className='badge '+(dec?'full':ran?'partial':'outside');
  $('evState').textContent=dec?dec:ran?'Waiting for Customer Ops':'Sample shared · ready';
}
$('evRun').onclick=()=>{evRun[O().id]=1;drawEval()};
$('evAccept').onclick=()=>{evDec[O().id]='Accepted for listing';drawEval();drawKan()};
$('evFix').onclick=()=>{evDec[O().id]='Fixes requested from vendor';drawEval();drawKan()};
function drawRel(){
  const r=O().rel;
  $('relWho').textContent=r.n;
  $('relRows').innerHTML=r.rows.map(([k,v])=>`<div><span>${k}</span><b>${esc(v)}</b></div>`).join('');
}
function all(){drawRead();drawPools();drawScore();drawDraft();drawEval();drawRel();drawKan()}
initW();all();
