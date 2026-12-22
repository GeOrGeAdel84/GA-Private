/* فكرة وتطبيق — لوحة الخطة والإحصائيات
   البيانات كلها في Firestore. كل نص في الصفحة قابل للتعديل، وكل تعديل بيتسجل في هيستوري. */

const STATUS = {
  draft:     { label: 'مسودة',         cls: 'st-draft' },
  approved:  { label: 'متوافق عليه',   cls: 'st-approved' },
  scheduled: { label: 'مجدول',         cls: 'st-scheduled' },
  ready:     { label: 'جاهز للنشر',    cls: 'st-ready' },
  published: { label: 'منشور',         cls: 'st-published' }
};
const PLATFORMS = [
  { key: 'youtube',   label: 'يوتيوب',    color: '#FF4D4D' },
  { key: 'facebook',  label: 'فيسبوك',    color: '#4E8CFF' },
  { key: 'instagram', label: 'إنستجرام',  color: '#E1568C' },
  { key: 'tiktok',    label: 'تيك توك',   color: '#43E0D0' }
];
const ICONS = {
  youtube: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23 12s0-3.6-.46-5.33a2.78 2.78 0 0 0-1.95-1.96C18.86 4.25 12 4.25 12 4.25s-6.86 0-8.59.46A2.78 2.78 0 0 0 1.46 6.67C1 8.4 1 12 1 12s0 3.6.46 5.33a2.78 2.78 0 0 0 1.95 1.96c1.73.46 8.59.46 8.59.46s6.86 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.96C23 15.6 23 12 23 12ZM9.75 15.5v-7l6 3.5-6 3.5Z"/></svg>',
  facebook: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.1 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2.16c3.2 0 3.58.01 4.85.07 1.17.05 1.96.24 2.65.51.7.27 1.3.64 1.9 1.23.58.59.95 1.19 1.22 1.9.27.69.46 1.47.51 2.64.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.24 1.96-.51 2.65-.27.7-.64 1.3-1.23 1.9-.59.58-1.19.95-1.9 1.22-.69.27-1.47.46-2.64.51-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.96-.24-2.65-.51a5.1 5.1 0 0 1-1.9-1.23 5.1 5.1 0 0 1-1.22-1.9c-.27-.69-.46-1.47-.51-2.64C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85c.05-1.17.24-1.96.51-2.65.27-.7.64-1.3 1.23-1.9.59-.58 1.19-.95 1.9-1.22.69-.27 1.47-.46 2.64-.51C8.42 2.17 8.8 2.16 12 2.16Zm0 1.8c-3.14 0-3.5.01-4.74.07-.9.04-1.39.19-1.71.32-.43.17-.74.37-1.06.69-.32.32-.52.63-.69 1.06-.13.32-.28.81-.32 1.71-.06 1.24-.07 1.6-.07 4.74s.01 3.5.07 4.74c.04.9.19 1.39.32 1.71.17.43.37.74.69 1.06.32.32.63.52 1.06.69.32.13.81.28 1.71.32 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c.9-.04 1.39-.19 1.71-.32.43-.17.74-.37 1.06-.69.32-.32.52-.63.69-1.06.13-.32.28-.81.32-1.71.06-1.24.07-1.6.07-4.74s-.01-3.5-.07-4.74c-.04-.9-.19-1.39-.32-1.71a2.9 2.9 0 0 0-.69-1.06 2.9 2.9 0 0 0-1.06-.69c-.32-.13-.81-.28-1.71-.32-1.24-.06-1.6-.07-4.74-.07Zm0 3.06a4.98 4.98 0 1 1 0 9.96 4.98 4.98 0 0 1 0-9.96Zm0 1.8a3.18 3.18 0 1 0 0 6.36 3.18 3.18 0 0 0 0-6.36Zm5.2-2.1a1.16 1.16 0 1 1 0 2.32 1.16 1.16 0 0 1 0-2.32Z"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M16.6 5.82A5.9 5.9 0 0 1 15.3 2h-3.1v13.1a2.6 2.6 0 1 1-1.85-2.49V9.45a5.72 5.72 0 1 0 4.95 5.66V8.9a8.9 8.9 0 0 0 4.3 1.34V7.15a5.6 5.6 0 0 1-2.99-1.33Z"/></svg>'
};
const SHIRT_COLORS = [
  { hex: '#1F2937', name: 'كحلي غامق' }, { hex: '#111111', name: 'أسود' },
  { hex: '#3F4A2E', name: 'أخضر زيتي' }, { hex: '#5B5F66', name: 'رمادي' },
  { hex: '#E8E4DA', name: 'أوف وايت' },  { hex: '#7A3B2E', name: 'عنابي' },
  { hex: '#2B4C6F', name: 'أزرق' },      { hex: '#C9A227', name: 'ذهبي' }
];
const SHIRT_TYPES = ['هودي', 'تيشيرت', 'قيمص', 'بولو'].map(t => t === 'قيمص' ? 'قميص' : t);
const PLATFORM_KEYS = PLATFORMS.map(p => p.key);

const state = {
  days: [], snapshots: [], meta: {},
  user: null, db: null, ready: false,
  period: 'today', platforms: new Set(PLATFORM_KEYS),
  openDay: null, saveTimer: null, drill: null
};

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ar = n => (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

function toast(msg, ms = 2400) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, ms);
}
function dateLabel(iso) {
  if (!iso) return '';
  const d = new Date(iso + 'T12:00:00');
  if (isNaN(d)) return '';
  return d.getDate() + ' ' + MONTHS[d.getMonth()];
}
function isToday(iso) {
  if (!iso) return false;
  const d = new Date(iso + 'T12:00:00'), n = new Date();
  return d.getDate() === n.getDate() && d.getMonth() === n.getMonth() && d.getFullYear() === n.getFullYear();
}
function timeLabel(iso) {
  try {
    const d = new Date(iso);
    return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(d);
  } catch (e) { return iso; }
}
function dayId(n) { return 'day-' + String(n).padStart(2, '0'); }

/* ---------- firebase ---------- */
function initFirebase() {
  if (window.MOCK_DATA) {
    state.days = window.MOCK_DATA.days || [];
    state.snapshots = window.MOCK_DATA.snapshots || [];
    state.meta = { weeks: window.MOCK_DATA.weeks || [], notes: window.MOCK_DATA.notes || [] };
    state.user = { uid: 'mock' };
    state.ready = true;
    $('#syncPill').className = 'pill pill-on';
    $('#syncPill').textContent = 'متصل بقاعدة البيانات';
    renderAll();
    return true;
  }
  const cfg = window.FIREBASE_CONFIG || {};
  if (!cfg.apiKey || !cfg.projectId) return false;
  firebase.initializeApp(cfg);
  state.db = firebase.firestore();
  firebase.auth().onAuthStateChanged(u => {
    state.user = u;
    const btn = $('#authBtn');
    if (u) {
      btn.textContent = 'متصل'; btn.disabled = true;
      $('#syncPill').className = 'pill pill-on';
      $('#syncPill').textContent = 'متصل بقاعدة البيانات';
      loadAll();
    } else { btn.textContent = 'تسجيل الدخول'; btn.disabled = false; }
  });
  firebase.auth().signInAnonymously().catch(err => {
    console.error('auth', err);
    $('#syncPill').className = 'pill pill-warn';
    $('#syncPill').textContent = 'محتاج تسجيل دخول';
  });
  return true;
}

async function loadAll() {
  try {
    const [daysSnap, statsSnap, snapsSnap] = await Promise.all([
      state.db.collection('days').orderBy('day').get(),
      state.db.collection('stats').doc('latest').get(),
      state.db.collection('snapshots').orderBy('ts').get()
    ]);
    state.days = daysSnap.docs.map(d => Object.assign({ id: d.id }, d.data()));
    state.meta = statsSnap.exists ? statsSnap.data() : {};
    state.snapshots = snapsSnap.docs.map(d => d.data());
    state.ready = true;
    renderAll();
  } catch (e) {
    console.error(e);
    $('#syncPill').className = 'pill pill-warn';
    $('#syncPill').textContent = 'تعذّر تحميل البيانات';
    toast('مش قادر أقرأ البيانات من قاعدة البيانات');
  }
}

function saveDay(day, quiet) {
  if (!state.db || !state.user) { toast('التعديل محتاج تسجيل دخول'); return; }
  const { id, ...rest } = day;
  rest.updatedAt = new Date().toISOString();
  state.db.collection('days').doc(id || dayId(day.day)).set(rest, { merge: true })
    .then(() => {
      $('#syncPill').textContent = 'متزامن';
      if (!quiet) toast('اتحفظ ✓');
    })
    .catch(e => { console.error(e); toast('الحفظ فشل — جرّب تاني'); });
}

/* تعديل أي حقل + تسجيله في الهيستوري */
function patchDay(day, field, value, label) {
  const before = day[field];
  const same = JSON.stringify(before) === JSON.stringify(value);
  if (same) return;
  day[field] = value;
  const entry = {
    field: label || field,
    from: Array.isArray(before) ? before.join(' | ') : String(before == null ? '' : before),
    to: Array.isArray(value) ? value.join(' | ') : String(value == null ? '' : value),
    at: new Date().toISOString()
  };
  day.history = [entry].concat(day.history || []).slice(0, 80);
  saveDay(day);
  if (state.openDay === day.day) renderPlan();
}

function writeRequest(day, type, payload) {
  if (!state.db || !state.user) { toast('تسجيل الدخول مطلوب'); return Promise.reject(new Error('auth')); }
  return state.db.collection('requests').add({
    day: day.day, type, payload, status: 'pending',
    createdAt: new Date().toISOString()
  });
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const m = h.match(/^day\/(\d+)$/);
  if (m) { showTab('plan'); renderDay(Number(m[1])); return; }
  const dv = h.match(/^video\/([^/]+)(?:\/([a-z]+))?$/);
  const df = h.match(/^followers\/([a-z]+)$/);
  if (dv) { showTab('dashboard'); renderDrill({ kind: 'video', id: dv[1], platform: dv[2] || null }); return; }
  if (df) { showTab('dashboard'); renderDrill({ kind: 'followers', platform: df[1] }); return; }
  if (h === 'plan') showTab('plan');
  else showTab('dashboard');
  if (state.ready) { renderDashboard(); renderPlan(); }
}
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
  if (name === 'plan' && !location.hash.includes('/day/')) {
    const w = $('#weeks'), dd = $('#dayDetail');
    if (w) w.hidden = false;
    if (dd) dd.hidden = true;
  }
  if (name === 'dashboard' && !/^#\/?(video|followers)\//.test(location.hash)) {
    const dm = $('#dashMain'), dr = $('#drill');
    if (dm) dm.hidden = false;
    if (dr) { dr.hidden = true; dr.innerHTML = ''; }
  }
}

/* ---------- dashboard ---------- */
function periodRange(period) {
  const now = new Date(), start = new Date(now);
  if (period === 'today') start.setHours(0, 0, 0, 0);
  else if (period === 'week') start.setDate(now.getDate() - 6);
  else if (period === 'month') start.setDate(now.getDate() - 29);
  else return null;
  return start;
}
function snapshotsInRange() {
  const start = periodRange(state.period);
  if (!start) return state.snapshots.slice();
  return state.snapshots.filter(s => {
    const d = s.ts && s.ts.toDate ? s.ts.toDate() : new Date(s.ts || 0);
    return d >= start;
  });
}

function renderDashboard() {
  const snaps = snapshotsInRange();
  const latest = snaps[snaps.length - 1] || {};
  const first = snaps[0] || {};
  const shown = PLATFORMS.filter(p => state.platforms.has(p.key));

  $('#statsUpdated').textContent = latest.label ? 'آخر قراءة: ' + latest.label : 'لسه مفيش قراءة';

  // أيقونات المنصات (فلتر)
  $('#pfilters').innerHTML = PLATFORMS.map(p => `
      <button class="pfilter ${state.platforms.has(p.key) ? 'active' : ''}" data-pfilter="${p.key}" title="${p.label}" aria-label="${p.label}" style="--pc:${p.color}">${ICONS[p.key]}</button>`).join('')
    + `<button class="pfilter pfilter-all" data-pfilter="all" title="كل المنصات">الكل</button>`;

  const f = latest.followers || {}, f0 = first.followers || {};
  const growth = k => (f[k] != null && f0[k] != null && f[k] !== f0[k]) ? (f[k] - f0[k]) : null;
  $('#followers').innerHTML = shown.map(p => {
    const g = growth(p.key);
    return `<div class="follower drillable" data-drill="followers:${p.key}">
      <div class="pf"><span class="picon" style="--pc:${p.color}">${ICONS[p.key]}</span>${p.label}</div>
      <div class="num">${f[p.key] == null ? '—' : ar(f[p.key])}</div>
      <div class="sub">${g === null ? '&nbsp;' : (g > 0 ? '+' + ar(g) + ' في الفترة' : ar(g) + ' في الفترة')}</div>
    </div>`;
  }).join('');

  const sumViews = (snap, pk) => (snap.videos || []).reduce((a, v) => a + (((v.platforms || {})[pk] || {}).views || 0), 0);
  drawChart('chartFollowers', snaps.map(s => s.label || ''), shown.map(p => ({
    label: p.label, borderColor: p.color, backgroundColor: p.color + '22',
    data: snaps.map(s => sumViews(s, p.key)), tension: .35, spanGaps: true, pointRadius: 3, borderWidth: 2
  })), { legend: shown.length > 1 });

  const vids = latest.videos || [];
  $('#videoCards').innerHTML = vids.length ? vids.map(v => `
    <div class="vcard">
      <div class="vcard-head drillable" data-drill="video:${v.id}"><h3>${esc(v.label)}</h3>${v.day ? `<span class="status st-published">يوم ${v.day}</span>` : ''}</div>
      <div class="plats" style="grid-template-columns:repeat(${shown.length},1fr)">
        ${shown.map(p => {
          const m = (v.platforms || {})[p.key] || {};
          const none = m.views == null && m.likes == null && m.comments == null;
          return `<div class="plat drillable" data-drill="video:${v.id}:${p.key}">
            <div class="pn"><span class="picon" style="--pc:${p.color}">${ICONS[p.key]}</span> ${p.label}</div>
            ${none ? `<div class="na">${esc(m.note || 'مفيش قراءة')}</div>` : `
              <div class="row"><span>مشاهدات</span><span>${ar(m.views)}</span></div>
              <div class="row"><span>لايكات</span><span>${ar(m.likes)}</span></div>
              <div class="row"><span>كومنتات</span><span>${ar(m.comments)}</span></div>
              <div class="row"><span>شير</span><span>${ar(m.shares)}</span></div>`}
          </div>`;
        }).join('')}
      </div>
    </div>`).join('') : '<div class="note">لسه مفيش أرقام فيديوهات في قاعدة البيانات.</div>';

  drawChart('chartViews', vids.map(v => v.label), shown.map(p => ({
    label: p.label, backgroundColor: p.color + 'cc',
    data: vids.map(v => ((v.platforms || {})[p.key] || {}).views ?? 0)
  })), { bar: true, legend: shown.length > 1 });

  $('#statsNotes').innerHTML = (latest.notes || state.meta.notes || []).map(n => `<div class="note">${esc(n)}</div>`).join('');
}

function drawChart(canvasId, labels, datasets, opts) {
  const el = document.getElementById(canvasId);
  if (!el || typeof Chart === 'undefined') return;
  if (el._chart) el._chart.destroy();
  el._chart = new Chart(el, {
    type: opts.bar ? 'bar' : 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false, rtl: true,
      plugins: { legend: { display: !!opts.legend, labels: { color: '#9A9AA5', font: { family: 'Cairo', size: 11 } } } },
      scales: {
        x: { ticks: { color: '#9A9AA5', font: { family: 'Cairo', size: 10 }, maxRotation: 0, autoSkip: true }, grid: { color: '#1E1E26' } },
        y: { beginAtZero: true, ticks: { color: '#9A9AA5', font: { family: 'Cairo', size: 10 }, precision: 0 }, grid: { color: '#1E1E26' } }
      }
    }
  });
}

/* ---------- drill down ---------- */
function renderDrill(opts) {
  const box = $('#drill'), main = $('#dashMain');
  if (!box) return;
  main.hidden = true; box.hidden = false;
  const snaps = state.snapshots.slice();
  const back = `<button class="btn btn-ghost" onclick="location.hash='#/dashboard'">→ رجوع للداشبورد</button>`;

  if (opts.kind === 'followers') {
    const p = PLATFORMS.find(x => x.key === opts.platform) || PLATFORMS[0];
    const rows = snaps.map(s => ({ label: s.label, v: (s.followers || {})[p.key] }));
    const last = rows.length ? rows[rows.length - 1].v : null;
    const firstV = rows.length ? rows[0].v : null;
    const diff = (last != null && firstV != null) ? last - firstV : null;
    box.innerHTML = `${back}
      <div class="section-head"><h2><span class="picon" style="--pc:${p.color}">${ICONS[p.key]}</span> متابعين ${p.label}</h2>
        <span class="muted small">${rows.length} قراءة</span></div>
      <div class="kpis">
        <div class="kpi"><span>آخر قراءة</span><strong>${ar(last)}</strong></div>
        <div class="kpi"><span>التغيير في الفترة</span><strong>${diff == null ? '—' : (diff > 0 ? '+' : '') + ar(diff)}</strong></div>
      </div>
      <div class="chart-card"><div class="chart-head"><h3>المتابعين مع الوقت</h3></div>
        <div class="chart-wrap"><canvas id="chartDrill"></canvas></div></div>
      <div class="col"><h4>القراءات</h4>${table(['الوقت', 'متابعين'], rows.map(r => [r.label, ar(r.v)]))}</div>`;
    drawChart('chartDrill', rows.map(r => r.label), [{
      label: p.label, borderColor: p.color, backgroundColor: p.color + '22',
      data: rows.map(r => r.v), tension: .35, spanGaps: true, pointRadius: 3, borderWidth: 2
    }], {});
    return;
  }

  const vid = snaps.reduce((acc, s) => acc || (s.videos || []).find(v => v.id === opts.id), null) || {};
  const day = vid.day;
  const plat = opts.platform ? PLATFORMS.find(p => p.key === opts.platform) : null;
  const plats = plat ? [plat] : PLATFORMS;

  const cards = plats.map(p => {
    const rows = snaps.map(s => {
      const v = (s.videos || []).find(x => x.id === opts.id) || {};
      const m = (v.platforms || {})[p.key] || {};
      return { label: s.label, views: m.views, likes: m.likes, comments: m.comments, shares: m.shares };
    });
    const lastRow = rows.filter(r => r.views != null).slice(-1)[0] || {};
    return `<div class="col" style="margin-bottom:12px">
      <h4><span class="picon" style="--pc:${p.color}">${ICONS[p.key]}</span> ${p.label}</h4>
      <div class="kpis small-kpis">
        <div class="kpi"><span>مشاهدات</span><strong>${ar(lastRow.views)}</strong></div>
        <div class="kpi"><span>لايكات</span><strong>${ar(lastRow.likes)}</strong></div>
        <div class="kpi"><span>كومنتات</span><strong>${ar(lastRow.comments)}</strong></div>
        <div class="kpi"><span>شير</span><strong>${ar(lastRow.shares)}</strong></div>
      </div>
      <div class="chart-wrap" style="height:160px"><canvas id="dv-${p.key}"></canvas></div>
      <div class="muted small" style="margin-top:6px">القراءات بالساعة</div>
      ${table(['الوقت', 'مشاهدات', 'لايكات', 'كومنتات'], rows.map(r => [r.label, ar(r.views), ar(r.likes), ar(r.comments)]))}
    </div>`;
  }).join('');

  box.innerHTML = `${back}
    <div class="section-head"><h2>${esc(vid.label || opts.id)}</h2>
      <span class="muted small">${snaps.length} قراءة</span></div>
    ${day ? `<div class="dactions" style="margin-bottom:14px">
        <a class="btn btn-solid" href="#/day/${day}">افتح صفحة اليوم ${day} (السكريبت والاختيارات)</a>
      </div>` : ''}
    <div class="cols" style="grid-template-columns:1fr">${cards}</div>`;

  plats.forEach(p => {
    const rows = snaps.map(s => {
      const v = (s.videos || []).find(x => x.id === opts.id) || {};
      return { label: s.label, v: ((v.platforms || {})[p.key] || {}).views };
    });
    drawChart('dv-' + p.key, rows.map(r => r.label), [{
      label: 'مشاهدات', borderColor: p.color, backgroundColor: p.color + '22',
      data: rows.map(r => r.v), tension: .35, spanGaps: true, pointRadius: 3, borderWidth: 2
    }], {});
  });
}

function table(headers, rows) {
  return `<table class="dtable"><thead><tr>${headers.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead>
    <tbody>${rows.map(r => `<tr>${r.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody></table>`;
}

/* ---------- plan ---------- */
function renderPlan() {
  const weeks = state.meta.weeks || [];
  const normal = state.days.filter(d => !d.extra);
  const extra = state.days.filter(d => d.extra);
  const byWeek = {};
  normal.forEach(d => { (byWeek[d.week] = byWeek[d.week] || []).push(d); });

  const pub = state.days.filter(d => d.status === 'published').length;
  $('#planProgress').textContent = `${pub} منشور · ${normal.length} يوم`;

  const weekHtml = weeks.map(w => {
    const list = byWeek[w.key] || normal.filter(d => (w.days || []).includes(d.day));
    if (!list.length) return '';
    return `<div class="week">
      <div class="week-head">
        <h3>${esc(w.label || '')}</h3>
        ${w.title ? `<span class="wt">${esc(w.title)}</span>` : ''}
        ${w.note ? `<span class="wn">${esc(w.note)}</span>` : ''}
      </div>
      <div class="days">${list.map(dayCard).join('')}</div>
    </div>`;
  }).join('');

  const extraHtml = extra.length ? `<div class="week">
      <div class="week-head"><h3>أيام إضافية</h3><span class="wt">أفكار جاهزة بعد ال٣٠ يوم</span></div>
      <div class="days">${extra.map(dayCard).join('')}</div>
    </div>` : '';

  $('#weeks').innerHTML = weekHtml + extraHtml;
}

function field(label, day, name, value, opts) {
  opts = opts || {};
  const common = `data-edit="${day.day}" data-field="${name}" data-label="${label}"`;
  if (opts.textarea) {
    return `<label class="efield"><span>${label}</span>
      <textarea ${common} rows="${opts.rows || 3}" placeholder="${opts.ph || ''}">${esc(value)}</textarea></label>`;
  }
  if (opts.select) {
    return `<label class="efield"><span>${label}</span>
      <select ${common}>${opts.select.map(o => `<option value="${esc(o)}" ${value === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}</select></label>`;
  }
  return `<label class="efield"><span>${label}</span>
    <input ${common} type="${opts.type || 'text'}" value="${esc(value)}" placeholder="${opts.ph || ''}"></label>`;
}

function dayCard(d) {
  const st = STATUS[d.status] || STATUS.draft;
  const open = state.openDay === d.day;
  const ch = d.choices || {};
  const hook = ch.hook || d.hook || '';
  const chips = [dateLabel(d.date), d.platform, (d.category && d.category !== d.platform) ? d.category : '']
    .filter(Boolean).map((c, i) => `<span class="chip${i === 0 && isToday(d.date) ? ' chip-today' : ''}">${esc(c)}</span>`).join('');
  const hist = (d.history || []).length;

  return `<article class="day ${open ? 'open' : ''}" id="day-${d.day}">
    <div class="day-top" data-toggle="${d.day}">
      <div class="dnum">${d.day}</div>
      <div class="dmid">
        <div class="dtitle">${esc(d.title)}</div>
        <div class="dhook">${esc(hook)}</div>
        <div class="chips">${chips}${hist ? `<span class="chip chip-hist">✎ ${hist} تعديل</span>` : ''}</div>
      </div>
      <span class="status ${st.cls}">${st.label}</span>
    </div>
    <div class="day-body">
      <div class="cols">
        <div class="col">
          <h4>السكريبت <span class="hint">اضغط على أي نص وعدّله</span></h4>
          ${field('العنوان', d, 'title', d.title)}
          ${field('المشكلة', d, 'problem', d.problem, { textarea: true, rows: 2 })}
          ${field('الخطوات (سطر لكل خطوة)', d, 'steps', (d.steps || []).join('\n'), { textarea: true, rows: 4 })}
          ${field('الكلام اللي بيتقال', d, 'narration', d.narration, { textarea: true, rows: 6 })}
          ${field('CTA', d, 'cta', d.cta)}
          ${field('المنصة', d, 'platform', d.platform, { select: ['يوتيوب', 'فيسبوك', 'إنستجرام', 'تيك توك'] })}
          ${field('التصنيف', d, 'category', d.category)}
          ${field('التاريخ', d, 'date', d.date, { type: 'date' })}
        </div>
        <div class="col">
          <h4>الصورة</h4>
          <div class="thumb">${d.imageUrl ? `<img src="${esc(d.imageUrl)}" alt="صورة اليوم ${d.day}" loading="lazy">` : 'لسه مفيش صورة'}</div>
          ${field('رابط الصورة', d, 'imageUrl', d.imageUrl || '', { ph: 'https://…' })}
        </div>
        <div class="col">
          <h4>الفيديو</h4>
          <div class="thumb">${d.videoUrl ? `<img src="${esc(d.videoUrl)}" alt="فيديو اليوم ${d.day}" loading="lazy">` : 'لسه مفيش فيديو'}</div>
          ${field('رابط الفيديو', d, 'videoUrl', d.videoUrl || '', { ph: 'https://…' })}
          <div class="linkline"><a href="#/day/${d.day}">صفحة اليوم والهيستوري ←</a></div>
        </div>
      </div>

      <div class="controls">
        <div class="ctl-grid">
          <div class="ctl">
            <label>الهوك</label>
            <div class="hooks">${(d.hookOptions || [d.hook]).map((h, i) => `
              <label class="hook-opt ${hook === h ? 'sel' : ''}">
                <input type="radio" name="hook-${d.day}" value="${i}" ${hook === h ? 'checked' : ''} data-hook="${d.day}">
                <span>${esc(h)}</span>
              </label>`).join('')}
            </div>
            <div class="addhook">
              <input type="text" placeholder="أضف هوك بديل…" data-addhook="${d.day}">
              <button type="button" class="btn btn-ghost" data-addhookbtn="${d.day}">إضافة</button>
            </div>
            ${field('الهوك المختار (قابل للتعديل)', d, 'hook', d.hook, {})}
          </div>
          <div>
            <div class="ctl" style="margin-bottom:10px">
              <label>لون الهدوم</label>
              <div class="swatches">${SHIRT_COLORS.map(c => `<button type="button" class="sw ${ch.shirtColor === c.hex ? 'sel' : ''}" title="${c.name}" style="background:${c.hex}" data-color="${d.day}" data-hex="${c.hex}"></button>`).join('')}</div>
            </div>
            <div class="ctl" style="margin-bottom:10px">
              <label>نوع الهدوم</label>
              <div class="seg">${SHIRT_TYPES.map(t => `<button type="button" class="${ch.shirtType === t ? 'sel' : ''}" data-type="${d.day}" data-val="${t}">${t}</button>`).join('')}</div>
            </div>
            <div class="ctl">
              <label>اللحية</label>
              <div class="seg">
                <button type="button" class="${ch.beard !== false ? 'sel' : ''}" data-beard="${d.day}" data-val="1">بلحية</button>
                <button type="button" class="${ch.beard === false ? 'sel' : ''}" data-beard="${d.day}" data-val="0">بدون</button>
              </div>
            </div>
          </div>
        </div>
        <div class="dactions">
          <button class="btn btn-gold" data-gen="${d.day}">جهّز الطلب (Generate)</button>
          <button class="btn btn-solid" data-pub="${d.day}">اطلب النشر (Publish)</button>
          <select class="status-select" data-status="${d.day}">
            ${Object.entries(STATUS).map(([k, v]) => `<option value="${k}" ${d.status === k ? 'selected' : ''}>${v.label}</option>`).join('')}
          </select>
          <a class="btn btn-ghost" href="#/day/${d.day}">تفاصيل اليوم</a>
        </div>
      </div>
    </div>
  </article>`;
}

/* ---------- day detail ---------- */
function renderDayDetail(n) {
  const d = state.days.find(x => x.day === n);
  if (!d) return '<div class="note">اليوم مش موجود</div>';
  const st = STATUS[d.status] || STATUS.draft;
  const snaps = state.snapshots.filter(s => (s.videos || []).some(v => v.day === n));
  const last = snaps[snaps.length - 1] || { videos: [] };
  const vid = (last.videos || []).find(v => v.day === n);
  const shown = PLATFORMS.filter(p => state.platforms.has(p.key));
  const hist = d.history || [];

  return `
  <div class="day-detail">
    <button class="btn btn-ghost" onclick="location.hash='#/plan'">→ رجوع للخطة</button>
    <div class="section-head" style="margin-top:10px">
      <h2>يوم ${d.day} — ${esc(d.title)}</h2>
      <span class="status ${st.cls}">${st.label}</span>
    </div>
    <div class="cols" style="grid-template-columns:1fr 1fr">
      <div class="col"><h4>السكريبت الكامل</h4>
        ${d.narration && d.narration.length > 40 ? `<div class="script" style="max-height:none">${esc(d.narration)}</div>` : '<div class="empty-script">السكريبت لسه — هيتبعت من وكيل الإنتاج.</div>'}
        <p class="muted small">${d.narrationWords || ''} كلمة · ~${d.estimatedSeconds || ''} ثانية</p>
        <p><strong>الهوك المختار:</strong> ${esc((d.choices || {}).hook || d.hook)}</p>
        <p><strong>الهدوم:</strong> ${esc((d.choices || {}).shirtType || '')} · ${esc((d.choices || {}).shirtColor || '')} · ${(d.choices || {}).beard === false ? 'بدون لحية' : 'بلحية'}</p>
      </div>
      <div class="col"><h4>أرقام اليوم على المنصات</h4>
        ${vid ? `<div class="plats" style="grid-template-columns:1fr 1fr">${shown.map(p => {
          const m = (vid.platforms || {})[p.key] || {};
          return `<div class="plat drillable" data-drill="video:${v.id}:${p.key}"><div class="pn"><span class="picon" style="--pc:${p.color}">${ICONS[p.key]}</span> ${p.label}</div>
            <div class="row"><span>مشاهدات</span><span>${ar(m.views)}</span></div>
            <div class="row"><span>لايكات</span><span>${ar(m.likes)}</span></div>
            <div class="row"><span>كومنتات</span><span>${ar(m.comments)}</span></div></div>`;
        }).join('')}</div>` : '<div class="na">اليوم ده لسه منزلش، مفيش أرقام.</div>'}
      </div>
    </div>
    <div class="cols" style="grid-template-columns:1fr 1fr;margin-top:12px">
      <div class="col"><h4>الصورة</h4><div class="thumb">${d.imageUrl ? `<img src="${esc(d.imageUrl)}">` : 'لسه مفيش صورة'}</div></div>
      <div class="col"><h4>الفيديو</h4><div class="thumb">${d.videoUrl ? `<img src="${esc(d.videoUrl)}">` : 'لسه مفيش فيديو'}</div></div>
    </div>
    <div class="col" style="margin-top:12px">
      <h4>هيستوري التعديلات <span class="hint">${hist.length} تعديل</span></h4>
      ${hist.length ? `<div class="hist">${hist.map(h => `
        <div class="hist-row">
          <div class="hist-field">${esc(h.field)}</div>
          <div class="hist-vals"><span class="old">${esc(h.from || '—')}</span><span class="arrow">←</span><span class="new">${esc(h.to || '—')}</span></div>
          <div class="hist-time">${esc(timeLabel(h.at))}</div>
        </div>`).join('')}</div>` : '<div class="na">لسه مفيش تعديلات مسجلة.</div>'}
    </div>
    <div class="controls" style="border-top:none">
      <div class="dactions">
        <button class="btn btn-gold" data-gen="${d.day}">جهّز طلب التوليد</button>
        <button class="btn btn-solid" data-pub="${d.day}">اطلب النشر</button>
      </div>
    </div>
  </div>`;
}

/* ---------- actions ---------- */
function buildPayload(d, type) {
  const ch = d.choices || {};
  return {
    type, day: d.day, title: d.title,
    hook: ch.hook || d.hook,
    look: { shirtType: ch.shirtType, shirtColor: ch.shirtColor, beard: ch.beard !== false },
    script: { narration: d.narration, steps: d.steps, cta: d.cta, seconds: d.estimatedSeconds },
    format: { ratio: '9:16', captions: true, logo: 'gold moving GA' },
    requestedAt: new Date().toISOString(),
    requestedBy: 'dashboard'
  };
}
function openModal(title, hint, body, onSend) {
  $('#modalTitle').textContent = title;
  $('#modalHint').textContent = hint;
  $('#modalBody').textContent = body;
  $('#modal').hidden = false;
  $('#modalCopy').onclick = () => { navigator.clipboard.writeText(body).then(() => toast('اتنسخ ✓'), () => toast('النسخ مش متاح')); };
  $('#modalSend').onclick = onSend;
}

/* ---------- wiring ---------- */
document.addEventListener('click', e => {
  const dr = e.target.closest('[data-drill]');
  if (dr) { location.hash = '#/' + dr.dataset.drill.replace(/:/g, '/'); return; }
  const pf = e.target.closest('[data-pfilter]');
  if (pf) {
    const k = pf.dataset.pfilter;
    if (k === 'all') state.platforms = new Set(PLATFORM_KEYS);
    else if (state.platforms.size === 1 && state.platforms.has(k)) state.platforms = new Set(PLATFORM_KEYS);
    else state.platforms = new Set([k]);
    renderDashboard();
    return;
  }
  const t = e.target.closest('[data-toggle],[data-gen],[data-pub],[data-color],[data-type],[data-beard],[data-addhookbtn]');
  if (!t) return;
  if (t.dataset.toggle) {
    const n = Number(t.dataset.toggle);
    state.openDay = state.openDay === n ? null : n;
    renderPlan();
    return;
  }
  if (t.dataset.color) {
    const d = state.days.find(x => x.day === Number(t.dataset.color));
    d.choices = Object.assign({}, d.choices, { shirtColor: t.dataset.hex });
    saveDay(d); renderPlan(); return;
  }
  if (t.dataset.type) {
    const d = state.days.find(x => x.day === Number(t.dataset.type));
    d.choices = Object.assign({}, d.choices, { shirtType: t.dataset.val });
    saveDay(d); renderPlan(); return;
  }
  if (t.dataset.beard) {
    const d = state.days.find(x => x.day === Number(t.dataset.beard));
    d.choices = Object.assign({}, d.choices, { beard: t.dataset.val === '1' });
    saveDay(d); renderPlan(); return;
  }
  if (t.dataset.addhookbtn) {
    const n = Number(t.dataset.addhookbtn);
    const inp = document.querySelector(`input[data-addhook="${n}"]`);
    const val = (inp && inp.value || '').trim();
    if (!val) return;
    const d = state.days.find(x => x.day === n);
    d.hookOptions = (d.hookOptions || [d.hook]).concat([val]);
    d.choices = Object.assign({}, d.choices, { hook: val });
    saveDay(d); renderPlan(); return;
  }
  if (t.dataset.gen) {
    const d = state.days.find(x => x.day === Number(t.dataset.gen));
    const payload = buildPayload(d, 'generate');
    openModal(`طلب توليد — يوم ${d.day}`, 'ده اللي هيتنفذ. سجّله وأنا أرجّع الصورة والفيديو على نفس اليوم.',
      JSON.stringify(payload, null, 2),
      () => { writeRequest(d, 'generate', payload).then(() => { $('#modal').hidden = true; toast('الطلب متسجل ✓'); }).catch(() => {}); });
    return;
  }
  if (t.dataset.pub) {
    const d = state.days.find(x => x.day === Number(t.dataset.pub));
    const payload = buildPayload(d, 'publish');
    openModal(`طلب نشر — يوم ${d.day}`, 'النشر مش بيحصل من المتصفح. الطلب بيتسجل، وأنا بنشر وأحدّث الحالة.',
      JSON.stringify(payload, null, 2),
      () => { writeRequest(d, 'publish', payload).then(() => {
        d.status = 'ready'; saveDay(d); $('#modal').hidden = true; toast('طلب النشر متسجل ✓'); renderPlan();
      }).catch(() => {}); });
    return;
  }
});

/* الحفظ من الحقول القابلة للتعديل */
document.addEventListener('change', e => {
  const hook = e.target.dataset && e.target.dataset.hook;
  if (hook) {
    const d = state.days.find(x => x.day === Number(hook));
    const idx = Number(e.target.value);
    const val = (d.hookOptions || [d.hook])[idx];
    patchDay(d, 'hook', val, 'الهوك');
    d.choices = Object.assign({}, d.choices, { hook: val });
    saveDay(d, true); renderPlan(); return;
  }
  const st = e.target.dataset && e.target.dataset.status;
  if (st) {
    const d = state.days.find(x => x.day === Number(st));
    patchDay(d, 'status', e.target.value, 'الحالة'); renderPlan(); return;
  }
  const ed = e.target.dataset && e.target.dataset.edit;
  if (ed) {
    const d = state.days.find(x => x.day === Number(ed));
    const f = e.target.dataset.field, label = e.target.dataset.label;
    let val = e.target.value;
    if (f === 'steps') val = val.split('\n').map(s => s.trim()).filter(Boolean);
    patchDay(d, f, val, label);
  }
});

$$('.tab').forEach(t => t.addEventListener('click', () => { location.hash = '#/' + t.dataset.tab; }));
$$('.fbtn').forEach(b => b.addEventListener('click', () => {
  state.period = b.dataset.period;
  $$('.fbtn').forEach(x => x.classList.toggle('active', x === b));
  renderDashboard();
}));
$('#modalClose').onclick = () => { $('#modal').hidden = true; };
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
$('#authBtn').onclick = () => { if (state.db) firebase.auth().signInAnonymously().catch(() => toast('تسجيل الدخول فشل')); };
window.addEventListener('hashchange', route);

/* ---------- boot ---------- */
function renderAll() {
  renderDashboard();
  renderPlan();
  const m = location.hash.replace(/^#\/?/, '').match(/^day\/(\d+)$/);
  if (m) renderDay(Number(m[1]));
}
function renderDay(n) {
  const box = $('#dayDetail');
  if (!box) return;
  $('#weeks').hidden = true;
  box.hidden = false;
  box.innerHTML = renderDayDetail(n);
}
function boot() {
  const ok = initFirebase();
  if (!ok) {
    $('#syncPill').className = 'pill pill-warn';
    $('#syncPill').textContent = 'محتاج إعداد Firebase';
    $('#weeks').innerHTML = '<div class="note">إعدادات Firebase لسه مش متحطة في firebase-config.js.</div>';
  }
  route();
  if (!ok) renderPlan();
}
boot();
