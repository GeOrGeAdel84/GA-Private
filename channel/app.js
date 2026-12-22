/* فكرة وتطبيق — لوحة إدارة المنصات
   ٣ صفحات: داشبورد تفصيلي، مقارنة المنصات، خطة ٣٠ يوم. البيانات من data.json + Firestore لما يبقى متاح. */

const PLATFORMS = [
  { key: 'youtube',   label: 'يوتيوب',   color: '#ff3b3b' },
  { key: 'facebook',  label: 'فيسبوك',   color: '#1877f2' },
  { key: 'instagram', label: 'إنستجرام', color: '#e1306c' },
  { key: 'tiktok',    label: 'تيك توك',  color: '#00f2ea' }
];
const ICONS = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.6-.46-5.33a2.78 2.78 0 0 0-1.95-1.96C18.86 4.25 12 4.25 12 4.25s-6.86 0-8.59.46A2.78 2.78 0 0 0 1.46 6.67C1 8.4 1 12 1 12s0 3.6.46 5.33a2.78 2.78 0 0 0 1.95 1.96c1.73.46 8.59.46 8.59.46s6.86 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96C23 15.6 23 12 23 12ZM9.75 15.5v-7l6 3.5-6 3.5Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.65.51.7.27 1.3.64 1.9 1.23.58.59.95 1.19 1.22 1.9.27.69.46 1.47.51 2.64.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.51 2.65-.27.7-.64 1.3-1.23 1.9-.59.58-1.19.95-1.9 1.22-.69.27-1.47.46-2.64.51-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.65-.51a5.1 5.1 0 0 1-1.9-1.23 5.1 5.1 0 0 1-1.22-1.9c-.27-.69-.46-1.47-.51-2.64C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.96.51-2.65.27-.7.64-1.3 1.23-1.9.59-.58 1.19-.95 1.9-1.22.69-.27 1.47-.46 2.64-.51C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.14 0-3.5.01-4.74.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71-.06 1.24-.07 1.6-.07 4.74s.01 3.5.07 4.74c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.24.07-1.6.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.39-.32-1.71a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.32-.13-.81-.28-1.71-.32-1.24-.06-1.6-.07-4.74-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.2-2.1a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32Z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A5.9 5.9 0 0 1 15.3 2h-3.1v13.1a2.6 2.6 0 1 1-1.85-2.49V9.45a5.72 5.72 0 1 0 4.95 5.66V8.9a8.9 8.9 0 0 0 4.3 1.34V7.15a5.6 5.6 0 0 1-2.99-1.33Z"/></svg>'
};
const STATUS3 = {
  published: { label: 'تم النشر',        cls: 'st-pub'  },
  approved:  { label: 'تمت الموافقة',    cls: 'st-app'  },
  pending:   { label: 'لم يتم التأكيد',  cls: 'st-pend' }
};
const CLOTHES = ['تيشيرت', 'هودي', 'بدلة', 'كلاسيك'];
const SHIRT_COLORS = [
  { hex: '#1F2937', name: 'كحلي' }, { hex: '#111111', name: 'أسود' },
  { hex: '#3F4A2E', name: 'زيتي' }, { hex: '#5B5F66', name: 'رمادي' },
  { hex: '#E8E4DA', name: 'أوف وايت' }, { hex: '#7A3B2E', name: 'عنابي' },
  { hex: '#2B4C6F', name: 'أزرق' }, { hex: '#C9A227', name: 'ذهبي' }
];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const state = {
  data: null, days: [], weeks: [], snaps: [], notes: [],
  user: null, db: null, live: false,
  period: 'today', metric: 'all', platforms: new Set(PLATFORMS.map(p => p.key)),
  editing: {}
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ar = n => (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (v, t) => t ? Math.round((v / t) * 100) : 0;

function toast(msg, ms = 2400) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, ms); }
function dateLabel(iso) { if (!iso) return ''; const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? '' : d.getDate() + ' ' + MONTHS[d.getMonth()]; }
function status3(d) { if (d.status === 'published') return 'published'; if (['approved', 'scheduled', 'ready'].includes(d.status)) return 'approved'; return 'pending'; }
function timeLabel(iso) { try { return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso)); } catch (e) { return iso; } }
function pIcon(p, size) { return `<span class="picon" style="--pc:${p.color};${size ? 'width:' + size + 'px;height:' + size + 'px' : ''}">${ICONS[p.key]}</span>`; }

/* ---------- boot ---------- */
async function boot() {
  try {
    const res = await fetch('data.json', { cache: 'no-store' });
    const d = await res.json();
    state.days = d.days || []; state.weeks = d.weeks || []; state.snaps = d.snapshots || [];
    state.notes = d.notes || []; state.data = d;
  } catch (e) { console.error(e); }
  renderAll();
  route();
  connectFirebase();
}

function connectFirebase() {
  const cfg = window.FIREBASE_CONFIG || {};
  if (!cfg.apiKey) { $('#syncPill').textContent = 'بيانات محلية'; return; }
  try {
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    state.db = firebase.firestore();
    firebase.auth().onAuthStateChanged(u => {
      state.user = u;
      if (u) { $('#syncPill').className = 'pill pill-on'; $('#syncPill').textContent = 'متصل بقاعدة البيانات'; $('#authBtn').textContent = 'متصل'; $('#authBtn').disabled = true; loadFirestore(); }
      else { $('#syncPill').className = 'pill pill-warn'; $('#syncPill').textContent = 'القراءة من الملف'; $('#authBtn').textContent = 'تسجيل الدخول'; }
    });
    firebase.auth().signInAnonymously().catch(() => { $('#syncPill').className = 'pill pill-warn'; $('#syncPill').textContent = 'القراءة من الملف'; });
  } catch (e) { console.error(e); }
}

async function loadFirestore() {
  try {
    const [daysSnap, snapsSnap] = await Promise.all([
      state.db.collection('days').orderBy('day').get(),
      state.db.collection('snapshots').orderBy('ts').get()
    ]);
    if (!daysSnap.empty) {
      const byDay = {};
      daysSnap.docs.forEach(d => { byDay[d.data().day] = d.data(); });
      state.days = state.days.map(d => Object.assign({}, d, byDay[d.day] || {}));
      state.live = true;
      renderAll();
    }
    if (!snapsSnap.empty) {
      state.snaps = snapsSnap.docs.map(d => d.data());
      renderAll();
    }
  } catch (e) { console.warn('firestore read', e); }
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  let m;
  if ((m = h.match(/^day\/(\d+)$/))) { showTab('plan'); renderDay(Number(m[1])); return; }
  if ((m = h.match(/^video\/([^/]+)(?:\/([a-z]+))?$/))) { showTab('detail'); renderVideoDrill(m[1], m[2] || null); return; }
  if ((m = h.match(/^followers\/([a-z]+)$/))) { showTab('compare'); renderFollowerDrill(m[1]); return; }
  if (h === 'compare' || h === 'plan' || h === 'detail') showTab(h);
  else showTab('detail');
}
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
  if (name === 'detail' && !/^#\/?(video|followers)\//.test(location.hash)) { $('#detailMain').hidden = false; $('#detailDrill').hidden = true; }
  if (name === 'compare' && !/^#\/?followers\//.test(location.hash)) { $('#compareMain').hidden = false; $('#compareDrill').hidden = true; }
  if (name === 'plan' && !/^#\/?day\//.test(location.hash)) { $('#planMain').hidden = false; $('#dayDetail').hidden = true; }
}
function renderAll() {
  renderDetail(); renderCompare(); renderPlan();
  const h = location.hash.replace(/^#\/?/, '');
  let m;
  if ((m = h.match(/^day\/(\d+)$/))) renderDay(Number(m[1]));
  else if ((m = h.match(/^video\/([^/]+)(?:\/([a-z]+))?$/))) renderVideoDrill(m[1], m[2] || null);
  else if ((m = h.match(/^followers\/([a-z]+)$/))) renderFollowerDrill(m[1]);
}

/* ---------- shared data helpers ---------- */
function latestSnap() { return state.snaps[state.snaps.length - 1] || {}; }
function firstSnap() { return state.snaps[0] || {}; }
function inRange(s) {
  const p = state.period;
  if (p === 'all') return true;
  const d = s.ts && s.ts.toDate ? s.ts.toDate() : new Date(s.ts || 0);
  const now = new Date(), start = new Date(now);
  if (p === 'today') start.setHours(0, 0, 0, 0);
  else if (p === 'week') start.setDate(now.getDate() - 6);
  else start.setDate(now.getDate() - 29);
  return d >= start;
}
function snapsRange() { return state.snaps.filter(inRange); }
function shownPlatforms() { return PLATFORMS.filter(p => state.platforms.has(p.key)); }
function sumViews(snap, pk) { return (snap.videos || []).reduce((a, v) => a + ((((v.platforms || {})[pk]) || {}).views || 0), 0); }
function sumField(snap, pk, field) { return (snap.videos || []).reduce((a, v) => a + ((((v.platforms || {})[pk]) || {})[field] || 0), 0); }

/* ---------- 1) الداشبورد التفصيلي ---------- */
function renderDetail() {
  const snaps = snapsRange();
  const latest = snaps[snaps.length - 1] || latestSnap();
  const shown = shownPlatforms();
  const f = latest.followers || {};

  const kpis = shown.map(p => `
    <button class="kpi-card drillable" data-drill="followers:${p.key}">
      <div class="kpi-top">${pIcon(p)}<span>${p.label}</span></div>
      <strong>${ar(f[p.key])}</strong>
      <span class="kpi-sub">متابعين · اضغط للتفاصيل</span>
    </button>`).join('');

  const vids = latest.videos || [];
  const videoCards = vids.map(v => {
    const cells = shown.map(p => {
      const m = ((v.platforms || {})[p.key]) || {};
      const none = m.views == null && m.likes == null && m.comments == null;
      return `<div class="plat drillable" data-drill="video:${v.id}:${p.key}">
        <div class="pn">${pIcon(p)}<span>${p.label}</span></div>
        ${none ? `<div class="na">${esc(m.note || 'مفيش قراءة')}</div>` : `
          <div class="row"><span>مشاهدات</span><b>${ar(m.views)}</b></div>
          <div class="row"><span>لايكات</span><b>${ar(m.likes)}</b></div>
          <div class="row"><span>كومنتات</span><b>${ar(m.comments)}</b></div>`}
      </div>`;
    }).join('');
    return `<article class="glass vcard">
      <header class="vcard-head drillable" data-drill="video:${v.id}">
        <h3>${esc(v.label)}</h3>
        ${v.day ? `<span class="chip">يوم ${v.day}</span>` : ''}
      </header>
      <div class="plats" style="grid-template-columns:repeat(${shown.length},1fr)">${cells}</div>
    </article>`;
  }).join('');

  $('#detailMain').innerHTML = `
    <div class="page-head">
      <div><h1>الداشبورد التفصيلي</h1><p class="muted small">آخر قراءة: ${esc(latest.label || '—')} · كل رقم بيفتح تفاصيله</p></div>
      <div class="filters">
        ${['today:النهاردة','week:آخر ٧ أيام','month:آخر ٣٠ يوم','all:كل الفترة'].map(x => { const [k, l] = x.split(':'); return `<button class="fbtn ${state.period === k ? 'active' : ''}" data-period="${k}">${l}</button>`; }).join('')}
      </div>
    </div>
    <div class="pfilters">${PLATFORMS.map(p => `<button class="pfilter ${state.platforms.has(p.key) ? 'active' : ''}" style="--pc:${p.color}" data-pfilter="${p.key}" title="${p.label}">${ICONS[p.key]}</button>`).join('')}
      <button class="pfilter pfilter-all" data-pfilter="all">الكل</button></div>
    <div class="kpi-grid">${kpis}</div>
    <div class="glass chart-card"><div class="chart-head"><h3>المشاهدات على مدار اليوم</h3><span class="muted small">لكل منصة</span></div>
      <div class="chart-wrap"><canvas id="chartViewsTime"></canvas></div></div>
    <div class="glass chart-card"><div class="chart-head"><h3>المشاهدات لكل فيديو</h3><span class="muted small">آخر قراءة</span></div>
      <div class="chart-wrap"><canvas id="chartViewsVideo"></canvas></div></div>
    <h2 class="sec-title">الفيديوهات</h2>
    <div class="videos">${videoCards || '<div class="note">مفيش بيانات فيديوهات.</div>'}</div>
    <div class="notes">${state.notes.map(n => `<div class="note">${esc(n)}</div>`).join('')}</div>`;

  drawChart('chartViewsTime', snaps.map(s => s.label || ''), shown.map(p => ({
    label: p.label, borderColor: p.color, backgroundColor: p.color + '22',
    data: snaps.map(s => sumViews(s, p.key)), tension: .35, pointRadius: 3, borderWidth: 2, spanGaps: true
  })), { legend: shown.length > 1 });

  drawChart('chartViewsVideo', vids.map(v => v.label), shown.map(p => ({
    label: p.label, backgroundColor: p.color + 'cc',
    data: vids.map(v => (((v.platforms || {})[p.key]) || {}).views || 0)
  })), { bar: true, legend: shown.length > 1 });
}

/* ---------- 2) مقارنة المنصات (تصميم جورج) ---------- */
function compareTotals() {
  const snaps = snapsRange();
  const latest = snaps[snaps.length - 1] || latestSnap();
  const first = snaps[0] || firstSnap();
  const out = {};
  PLATFORMS.forEach(p => {
    out[p.key] = {
      followers: (latest.followers || {})[p.key] ?? 0,
      followersDelta: ((latest.followers || {})[p.key] ?? 0) - ((first.followers || {})[p.key] ?? 0),
      views: sumViews(latest, p.key),
      likes: sumField(latest, p.key, 'likes'),
      comments: sumField(latest, p.key, 'comments'),
      shares: sumField(latest, p.key, 'shares')
    };
    out[p.key].engagement = out[p.key].likes + out[p.key].comments + out[p.key].shares;
  });
  return out;
}

function barCard(title, sub, key, icon, totals) {
  const shown = shownPlatforms();
  const total = shown.reduce((a, p) => a + (totals[p.key][key] || 0), 0);
  const rows = shown.map(p => {
    const v = totals[p.key][key] || 0;
    return `<div class="bar-row drillable" data-drill="followers:${p.key}">
      <div class="bar-top"><span class="bar-label">${pIcon(p)} ${p.label}</span><span class="bar-val">${ar(v)} <em>${pct(v, total)}%</em></span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct(v, total)}%;background:${p.color}"></div></div>
    </div>`;
  }).join('');
  return `<section class="glass stat-card">
    <header class="stat-head"><div><h3>${title}</h3><p class="muted small">${sub}</p></div><div class="stat-icon">${icon}</div></header>
    <div class="stat-total"><span>الإجمالي</span><strong>${ar(total)}</strong></div>
    <div class="bars">${rows}</div>
  </section>`;
}

function renderCompare() {
  const totals = compareTotals();
  const shown = shownPlatforms();
  const metrics = [
    { k: 'views', t: 'المشاهدات', s: 'مقارنة مشمولة المنصات', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>' },
    { k: 'followers', t: 'المتابعون', s: 'إجمالي المتابعين', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><circle cx="9" cy="8" r="3.2"/><path d="M2 20c0-3.3 3.1-5 7-5s7 1.7 7 5"/><circle cx="17.5" cy="9" r="2.4"/><path d="M17 15c2.8 0 5 1.3 5 4"/></svg>' },
    { k: 'likes', t: 'الإعجابات', s: 'لايكات كل المنصات', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#f5c542"><path d="M12 21s-8-4.9-8-10.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 3.6C20 16.1 12 21 12 21Z"/></svg>' },
    { k: 'comments', t: 'التعليقات', s: 'كومنتات كل المنصات', icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/></svg>' }
  ];
  const active = state.metric === 'all' ? metrics : metrics.filter(m => m.k === state.metric);

  const table = `<section class="glass">
    <header class="stat-head"><div><h3>جدول المقارنة</h3><p class="muted small">كل الأرقام من آخر قراءة</p></div></header>
    <div class="table-wrap"><table class="ctable">
      <thead><tr><th>المنصة</th><th>مشاهدات</th><th>لايكات</th><th>كومنتات</th><th>شير</th><th>متابعين</th></tr></thead>
      <tbody>${shown.map(p => { const t = totals[p.key]; return `<tr class="drillable" data-drill="followers:${p.key}">
        <td class="pcell">${pIcon(p)} ${p.label}</td>
        <td>${ar(t.views)}</td><td>${ar(t.likes)}</td><td>${ar(t.comments)}</td><td>${ar(t.shares)}</td><td>${ar(t.followers)}</td></tr>`; }).join('')}
      </tbody></table></div>
  </section>`;

  $('#compareMain').innerHTML = `
    <div class="page-head"><div><h1>مقارنة المنصات</h1><p class="muted small">٤ منصات · نفس الهوية</p></div></div>
    <div class="glass panel">
      <div class="panel-row"><span class="panel-label">🎯 المنصة</span>
        <div class="chips">${PLATFORMS.map(p => `<button class="chip-btn ${state.platforms.has(p.key) ? 'on' : ''}" style="--pc:${p.color}" data-pfilter="${p.key}">${pIcon(p)} ${p.label}</button>`).join('')}
        <button class="chip-btn all ${state.platforms.size === PLATFORMS.length ? 'on' : ''}" data-pfilter="all">مقارنة الكل</button></div>
      </div>
      <div class="panel-row"><span class="panel-label">📅 الفترة</span>
        <div class="chips">${['today:اليوم','week:الأسبوع','month:الشهر'].map(x => { const [k, l] = x.split(':'); return `<button class="chip-btn ${state.period === k ? 'on' : ''}" data-period="${k}">${l}</button>`; }).join('')}</div>
      </div>
      <div class="panel-row"><span class="panel-label">📊 المؤشر</span>
        <div class="chips">${[['all', 'الكل'], ['views', 'المشاهدات'], ['followers', 'المتابعون'], ['engagement', 'التفاعل']].map(([k, l]) => `<button class="chip-btn ${state.metric === k ? 'on' : ''}" data-metric="${k}">${l}</button>`).join('')}</div>
      </div>
    </div>
    <div class="stats-grid">${active.map(m => barCard(m.t, m.s, m.k, m.icon, totals)).join('')}</div>
    ${table}`;
}

/* ---------- 3) خطة ٣٠ يوم ---------- */
function renderPlan() {
  const normal = state.days.filter(d => !d.extra);
  const extra = state.days.filter(d => d.extra);
  const counts = { published: 0, approved: 0, pending: 0 };
  state.days.forEach(d => counts[status3(d)]++);

  const card = d => {
    const st = STATUS3[status3(d)];
    const p = PLATFORMS.find(x => x.label === d.platform) || null;
    return `<button class="day-card glass" data-day="${d.day}">
      <div class="poster">${d.imageUrl ? `<img src="${esc(d.imageUrl)}" alt="بوستر اليوم ${d.day}" loading="lazy">` : `<span class="poster-ph">${d.day}</span>`}
        <span class="day-num">${d.day}</span>
      </div>
      <div class="day-meta">
        <h4>${esc(d.title)}</h4>
        <div class="day-sub">${p ? pIcon(p) + ' ' + p.label : esc(d.platform || '')} · ${dateLabel(d.date)}</div>
        <span class="status3 ${st.cls}">${st.label}</span>
      </div>
    </button>`;
  };

  const weeksHtml = state.weeks.map(w => {
    const list = normal.filter(d => (w.days || []).includes(d.day));
    if (!list.length) return '';
    return `<div class="week"><div class="week-head"><h3>${esc(w.label)}</h3><span class="muted small">${esc(w.title || '')}</span></div>
      <div class="day-grid">${list.map(card).join('')}</div></div>`;
  }).join('');

  $('#planMain').innerHTML = `
    <div class="page-head"><div><h1>خطة ٣٠ يوم</h1>
      <p class="muted small">${counts.published} تم النشر · ${counts.approved} تمت الموافقة · ${counts.pending} لم يتم التأكيد</p></div></div>
    <div class="legend">
      <span class="status3 st-pub">تم النشر</span>
      <span class="status3 st-app">تمت الموافقة</span>
      <span class="status3 st-pend">لم يتم التأكيد</span>
    </div>
    ${weeksHtml}
    ${extra.length ? `<div class="week"><div class="week-head"><h3>أيام إضافية</h3><span class="muted small">أفكار بعد ال٣٠ يوم</span></div>
      <div class="day-grid">${extra.map(card).join('')}</div></div>` : ''}`;
}

/* ---------- صفحة اليوم ---------- */
function renderDay(n) {
  const d = state.days.find(x => x.day === n);
  $('#planMain').hidden = true;
  const box = $('#dayDetail'); box.hidden = false;
  if (!d) { box.innerHTML = '<div class="note">اليوم مش موجود</div>'; return; }
  const st = STATUS3[status3(d)];
  const ch = d.choices || {};
  const hist = d.history || [];
  const field = (label, name, value, opts = {}) => `<label class="efield"><span>${label}</span>
      ${opts.area ? `<textarea data-edit="${d.day}" data-field="${name}" data-label="${label}" rows="${opts.rows || 3}">${esc(value)}</textarea>`
        : `<input data-edit="${d.day}" data-field="${name}" data-label="${label}" value="${esc(value)}">`}</label>`;

  box.innerHTML = `
    <button class="btn btn-ghost" data-back="plan">→ رجوع للخطة</button>
    <div class="page-head" style="margin-top:10px"><div><h1>يوم ${d.day} — ${esc(d.title)}</h1>
      <p class="muted small">${esc(d.platform || '')} · ${dateLabel(d.date)}</p></div>
      <span class="status3 ${st.cls}">${st.label}</span></div>
    <div class="day-cols">
      <div class="glass col">
        <h4>السكريبت والهوك <span class="hint">اضغط وعدّل، الحفظ تلقائي</span></h4>
        ${field('العنوان', 'title', d.title)}
        ${field('الهوك', 'hook', ch.hook || d.hook || '')}
        ${field('المشكلة', 'problem', d.problem || '', { area: true, rows: 2 })}
        ${field('الخطوات (سطر لكل خطوة)', 'steps', (d.steps || []).join('\n'), { area: true, rows: 4 })}
        ${field('الكلام اللي بيتقال', 'narration', d.narration || '', { area: true, rows: 6 })}
        ${field('CTA', 'cta', d.cta || '')}
      </div>
      <div class="glass col">
        <h4>الصورة</h4>
        <div class="poster big">${d.imageUrl ? `<img src="${esc(d.imageUrl)}" alt="بوستر اليوم ${d.day}">` : '<span class="poster-ph">لسه مفيش صورة</span>'}</div>
        ${field('رابط الصورة', 'imageUrl', d.imageUrl || '')}
        <h4 style="margin-top:14px">الفيديو</h4>
        <div class="poster big">${d.videoUrl ? `<img src="${esc(d.videoUrl)}" alt="فيديو اليوم ${d.day}">` : '<span class="poster-ph">لسه مفيش فيديو</span>'}</div>
        ${field('رابط الفيديو', 'videoUrl', d.videoUrl || '')}
      </div>
    </div>
    <div class="glass col" style="margin-top:12px">
      <h4>اللبس والهوك</h4>
      <div class="ctl-grid">
        <div class="ctl"><label>نوع اللبس</label><div class="seg">${CLOTHES.map(t => `<button class="seg-btn ${(ch.shirtType || '') === t ? 'on' : ''}" data-type="${d.day}" data-val="${t}">${t}</button>`).join('')}</div></div>
        <div class="ctl"><label>لون اللبس</label><div class="swatches">${SHIRT_COLORS.map(c => `<button class="sw ${ch.shirtColor === c.hex ? 'on' : ''}" title="${c.name}" style="background:${c.hex}" data-color="${d.day}" data-hex="${c.hex}"></button>`).join('')}</div></div>
        <div class="ctl"><label>اللحية</label><div class="seg">
          <button class="seg-btn ${ch.beard !== false ? 'on' : ''}" data-beard="${d.day}" data-val="1">بلحية</button>
          <button class="seg-btn ${ch.beard === false ? 'on' : ''}" data-beard="${d.day}" data-val="0">بدون</button></div></div>
        <div class="ctl"><label>الحالة</label><div class="seg">
          ${Object.entries(STATUS3).map(([k, v]) => `<button class="seg-btn ${status3(d) === k ? 'on' : ''}" data-status3="${d.day}" data-val="${k}">${v.label}</button>`).join('')}</div></div>
      </div>
      <div class="dactions">
        <button class="btn btn-gold" data-gen="${d.day}">جهّز الطلب (Generate)</button>
        <button class="btn btn-solid" data-pub="${d.day}">اطلب النشر (Publish)</button>
      </div>
    </div>
    <div class="glass col" style="margin-top:12px">
      <h4>هيستوري التعديلات <span class="hint">${hist.length} تعديل</span></h4>
      ${hist.length ? `<div class="hist">${hist.map(h => `<div class="hist-row">
        <div class="hist-field">${esc(h.field)}</div>
        <div class="hist-vals"><span class="old">${esc(h.from || '—')}</span><span class="arrow">←</span><span class="new">${esc(h.to || '—')}</span></div>
        <div class="hist-time">${esc(timeLabel(h.at))}</div></div>`).join('')}</div>` : '<div class="na">لسه مفيش تعديلات مسجلة.</div>'}
    </div>`;
}

/* ---------- drill downs ---------- */
function renderVideoDrill(id, platform) {
  const snaps = state.snaps;
  const vid = snaps.reduce((acc, s) => acc || (s.videos || []).find(v => v.id === id), null) || {};
  const plat = platform ? PLATFORMS.find(p => p.key === platform) : null;
  const plats = plat ? [plat] : shownPlatforms();
  const main = $('#detailMain'); main.hidden = true;
  const box = $('#detailDrill'); box.hidden = false;

  const cards = plats.map(p => {
    const rows = snaps.map(s => {
      const v = (s.videos || []).find(x => x.id === id) || {};
      const m = (v.platforms || {})[p.key] || {};
      return { label: s.label, views: m.views, likes: m.likes, comments: m.comments, shares: m.shares };
    });
    const last = rows.filter(r => r.views != null).slice(-1)[0] || {};
    return `<div class="glass col" style="margin-bottom:12px">
      <h4>${pIcon(p)} ${p.label}</h4>
      <div class="kpi-grid tight">
        <div class="kpi-card"><div class="kpi-top">مشاهدات</div><strong>${ar(last.views)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">لايكات</div><strong>${ar(last.likes)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">كومنتات</div><strong>${ar(last.comments)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">شير</div><strong>${ar(last.shares)}</strong></div>
      </div>
      <div class="chart-wrap" style="height:150px"><canvas id="dv-${p.key}"></canvas></div>
      <div class="table-wrap"><table class="ctable"><thead><tr><th>الوقت</th><th>مشاهدات</th><th>لايكات</th><th>كومنتات</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${ar(r.views)}</td><td>${ar(r.likes)}</td><td>${ar(r.comments)}</td></tr>`).join('')}</tbody></table></div>
    </div>`;
  }).join('');

  box.innerHTML = `<button class="btn btn-ghost" data-back="detail">→ رجوع</button>
    <div class="page-head" style="margin-top:10px"><h1>${esc(vid.label || id)}</h1><span class="muted small">${snaps.length} قراءة</span></div>
    ${vid.day ? `<div class="dactions" style="margin-bottom:14px"><a class="btn btn-solid" href="#/day/${vid.day}">صفحة اليوم ${vid.day} (السكريبت والاختيارات)</a></div>` : ''}
    ${cards}`;

  plats.forEach(p => {
    const rows = snaps.map(s => {
      const v = (s.videos || []).find(x => x.id === id) || {};
      return { label: s.label, v: ((v.platforms || {})[p.key] || {}).views };
    });
    drawChart('dv-' + p.key, rows.map(r => r.label), [{
      label: 'مشاهدات', borderColor: p.color, backgroundColor: p.color + '22',
      data: rows.map(r => r.v), tension: .35, pointRadius: 3, borderWidth: 2, spanGaps: true
    }], {});
  });
}

function renderFollowerDrill(key) {
  const p = PLATFORMS.find(x => x.key === key) || PLATFORMS[0];
  const rows = state.snaps.map(s => ({ label: s.label, v: (s.followers || {})[p.key] }));
  const last = rows.length ? rows[rows.length - 1].v : null;
  const first = rows.length ? rows[0].v : null;
  $('#compareMain').hidden = true;
  const box = $('#compareDrill'); box.hidden = false;
  box.innerHTML = `<button class="btn btn-ghost" data-back="compare">→ رجوع للمقارنة</button>
    <div class="page-head" style="margin-top:10px"><h1>${pIcon(p)} ${p.label}</h1><span class="muted small">${rows.length} قراءة</span></div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-top">آخر قراءة</div><strong>${ar(last)}</strong></div>
      <div class="kpi-card"><div class="kpi-top">التغيير في الفترة</div><strong>${last != null && first != null ? (last - first > 0 ? '+' : '') + ar(last - first) : '—'}</strong></div>
    </div>
    <div class="glass chart-card"><div class="chart-head"><h3>${p.label} مع الوقت</h3></div><div class="chart-wrap"><canvas id="chartFollow"></canvas></div></div>
    <div class="glass col"><h4>القراءات</h4><div class="table-wrap"><table class="ctable"><thead><tr><th>الوقت</th><th>متابعين</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${ar(r.v)}</td></tr>`).join('')}</tbody></table></div></div>`;
  drawChart('chartFollow', rows.map(r => r.label), [{
    label: p.label, borderColor: p.color, backgroundColor: p.color + '22',
    data: rows.map(r => r.v), tension: .35, pointRadius: 3, borderWidth: 2, spanGaps: true
  }], {});
}

function drawChart(id, labels, datasets, opts = {}) {
  const el = document.getElementById(id);
  if (!el || typeof Chart === 'undefined') return;
  if (el._chart) el._chart.destroy();
  el._chart = new Chart(el, {
    type: opts.bar ? 'bar' : 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false, rtl: true,
      plugins: { legend: { display: !!opts.legend, labels: { color: '#94a3b8', font: { family: 'Cairo', size: 11 } } } },
      scales: {
        x: { ticks: { color: '#94a3b8', font: { family: 'Cairo', size: 10 } }, grid: { color: 'rgba(255,255,255,.06)' } },
        y: { beginAtZero: true, ticks: { color: '#94a3b8', font: { family: 'Cairo', size: 10 }, precision: 0 }, grid: { color: 'rgba(255,255,255,.06)' } }
      }
    }
  });
}

/* ---------- حفظ ---------- */
function saveDay(d, quiet) {
  if (state.db && state.user) {
    const { id, ...rest } = d;
    state.db.collection('days').doc('day-' + String(d.day).padStart(2, '0')).set(rest, { merge: true })
      .then(() => { if (!quiet) toast('اتحفظ ✓'); })
      .catch(e => { console.warn(e); toast('اتحفظ محلياً — الداتابيز مقفولة دلوقتي'); });
  } else if (!quiet) { toast('اتحفظ على الشاشة — الداتابيز لسه مقفولة'); }
}
function patchDay(d, field, value, label) {
  const before = d[field];
  if (JSON.stringify(before) === JSON.stringify(value)) return;
  d[field] = value;
  d.history = [{ field: label || field, from: Array.isArray(before) ? before.join(' | ') : String(before ?? ''), to: Array.isArray(value) ? value.join(' | ') : String(value ?? ''), at: new Date().toISOString() }].concat(d.history || []).slice(0, 80);
  saveDay(d);
  if (location.hash.includes('/day/')) renderDay(d.day);
}

/* ---------- أحداث ---------- */
document.addEventListener('click', e => {
  const t = e.target.closest('[data-drill],[data-pfilter],[data-period],[data-metric],[data-day],[data-back],[data-gen],[data-pub],[data-color],[data-type],[data-beard],[data-status3]');
  if (!t) return;
  if (t.dataset.drill) { location.hash = '#/' + t.dataset.drill.replace(/:/g, '/'); return; }
  if (t.dataset.pfilter) {
    const k = t.dataset.pfilter;
    if (k === 'all' || (state.platforms.size === 1 && state.platforms.has(k))) state.platforms = new Set(PLATFORMS.map(p => p.key));
    else state.platforms = new Set([k]);
    renderDetail(); renderCompare(); return;
  }
  if (t.dataset.period) { state.period = t.dataset.period; renderDetail(); renderCompare(); return; }
  if (t.dataset.metric) { state.metric = t.dataset.metric; renderCompare(); return; }
  if (t.dataset.day) { location.hash = '#/day/' + t.dataset.day; return; }
  if (t.dataset.back) { location.hash = '#/' + t.dataset.back; return; }
  if (t.dataset.color) { const d = state.days.find(x => x.day === Number(t.dataset.color)); d.choices = Object.assign({}, d.choices, { shirtColor: t.dataset.hex }); saveDay(d); renderDay(d.day); return; }
  if (t.dataset.type) { const d = state.days.find(x => x.day === Number(t.dataset.type)); d.choices = Object.assign({}, d.choices, { shirtType: t.dataset.val }); saveDay(d); renderDay(d.day); return; }
  if (t.dataset.beard) { const d = state.days.find(x => x.day === Number(t.dataset.beard)); d.choices = Object.assign({}, d.choices, { beard: t.dataset.val === '1' }); saveDay(d); renderDay(d.day); return; }
  if (t.dataset.status3) {
    const d = state.days.find(x => x.day === Number(t.dataset.status3));
    const v = t.dataset.val;
    patchDay(d, 'status', v === 'published' ? 'published' : (v === 'approved' ? 'approved' : 'draft'), 'الحالة');
    renderPlan(); return;
  }
  if (t.dataset.gen || t.dataset.pub) {
    const n = Number(t.dataset.gen || t.dataset.pub);
    const d = state.days.find(x => x.day === n);
    const type = t.dataset.gen ? 'generate' : 'publish';
    const payload = { type, day: d.day, title: d.title, hook: (d.choices || {}).hook || d.hook,
      look: { shirtType: (d.choices || {}).shirtType, shirtColor: (d.choices || {}).shirtColor, beard: (d.choices || {}).beard !== false },
      script: { narration: d.narration, steps: d.steps, cta: d.cta }, platform: d.platform, date: d.date,
      requestedAt: new Date().toISOString() };
    $('#modalTitle').textContent = type === 'generate' ? `طلب توليد — يوم ${d.day}` : `طلب نشر — يوم ${d.day}`;
    $('#modalHint').textContent = 'النشر والتوليد بينفذهم Instinct. الطلب بيتسجل والنتيجة بترجع على نفس اليوم.';
    $('#modalBody').textContent = JSON.stringify(payload, null, 2);
    $('#modal').hidden = false;
    $('#modalCopy').onclick = () => navigator.clipboard.writeText(JSON.stringify(payload, null, 2)).then(() => toast('اتنسخ ✓'), () => toast('النسخ مش متاح'));
    $('#modalSend').onclick = () => {
      if (state.db && state.user) {
        state.db.collection('requests').add(Object.assign({ status: 'pending', createdAt: new Date().toISOString() }, payload))
          .then(() => { $('#modal').hidden = true; toast('الطلب اتسجل ✓'); })
          .catch(() => { $('#modal').hidden = true; toast('الطلب جاهز للنسخ — الداتابيز مقفولة'); });
      } else { $('#modal').hidden = true; toast('الطلب جاهز للنسخ — انسخه وابعته'); }
    };
    return;
  }
});

document.addEventListener('change', e => {
  const ed = e.target.dataset && e.target.dataset.edit;
  if (!ed) return;
  const d = state.days.find(x => x.day === Number(ed));
  let v = e.target.value;
  if (e.target.dataset.field === 'steps') v = v.split('\n').map(s => s.trim()).filter(Boolean);
  patchDay(d, e.target.dataset.field, v, e.target.dataset.label);
});

$$('.tab').forEach(t => t.addEventListener('click', () => { location.hash = '#/' + t.dataset.tab; }));
$('#modalClose').onclick = () => $('#modal').hidden = true;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
$('#authBtn').onclick = () => { if (state.db) firebase.auth().signInAnonymously().catch(() => toast('تسجيل الدخول مش متاح')); };
window.addEventListener('hashchange', route);

boot();
