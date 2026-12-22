/* فكرة وتطبيق — لوحة الخطة والإحصائيات
   البيانات كلها في Firestore. الواجهة للقراءة والكتابة بس، مفيش توليد ولا نشر من المتصفح. */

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
const SHIRT_COLORS = [
  { hex: '#1F2937', name: 'كحلي غامق' }, { hex: '#111111', name: 'أسود' },
  { hex: '#3F4A2E', name: 'أخضر زيتي' }, { hex: '#5B5F66', name: 'رمادي' },
  { hex: '#E8E4DA', name: 'أوف وايت' },  { hex: '#7A3B2E', name: 'عنابي' },
  { hex: '#2B4C6F', name: 'أزرق' },      { hex: '#C9A227', name: 'ذهبي' }
];
const SHIRT_TYPES = ['هودي', 'تيشيرت', 'قميص', 'بولو'];

const state = {
  days: [], snapshots: [], videos: [], meta: {},
  user: null, db: null, ready: false,
  period: 'today', chart: null, chart2: null, openDay: null
};

/* ---------- helpers ---------- */
const $  = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ar = n => (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

function toast(msg, ms = 2600) {
  const t = $('#toast'); t.textContent = msg; t.hidden = false;
  clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden = true; }, ms);
}
function fmtDate(d) {
  try { return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' }).format(d); }
  catch (e) { return d.toISOString(); }
}
function dayId(n) { return 'day-' + String(n).padStart(2, '0'); }
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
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

/* ---------- firebase ---------- */
function initFirebase() {
  if (window.MOCK_DATA) {
    state.days = window.MOCK_DATA.days || [];
    state.snapshots = window.MOCK_DATA.snapshots || [];
    state.meta = { weeks: window.MOCK_DATA.weeks || [] };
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
    if (u) { btn.textContent = 'مستخدم مسجل'; btn.disabled = true; $('#syncPill').className = 'pill pill-on'; $('#syncPill').textContent = 'متصل بقاعدة البيانات'; loadAll(); }
    else { btn.textContent = 'تسجيل الدخول'; btn.disabled = false; }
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
    const [daysSnap, statsSnap, videosSnap] = await Promise.all([
      state.db.collection('days').orderBy('day').get(),
      state.db.collection('stats').doc('latest').get(),
      state.db.collection('snapshots').orderBy('ts').get()
    ]);
    state.days = daysSnap.docs.map(d => Object.assign({ id: d.id }, d.data()));
    state.meta = statsSnap.exists ? statsSnap.data() : {};
    state.snapshots = videosSnap.docs.map(d => d.data());
    state.ready = true;
    renderAll();
  } catch (e) {
    console.error(e);
    $('#syncPill').className = 'pill pill-warn';
    $('#syncPill').textContent = 'تعذّر تحميل البيانات';
    toast('مش قادر أقرأ البيانات من قاعدة البيانات');
  }
}

function saveDay(day) {
  if (!state.db || !state.user) { toast('التعديل محتاج تسجيل دخول'); return; }
  const { id, ...rest } = day;
  rest.updatedAt = firebase.firestore.FieldValue.serverTimestamp();
  state.db.collection('days').doc(id || dayId(day.day)).set(rest, { merge: true })
    .then(() => { $('#syncPill').textContent = 'متزامن'; })
    .catch(e => { console.error(e); toast('الحفظ فشل — جرّب تاني'); });
}

function writeRequest(day, type, payload) {
  if (!state.db || !state.user) { toast('تسجيل الدخول مطلوب'); return Promise.reject(new Error('auth')); }
  return state.db.collection('requests').add({
    day: day.day, type, payload, status: 'pending',
    createdAt: firebase.firestore.FieldValue.serverTimestamp()
  });
}

/* ---------- routing ---------- */
function route() {
  const h = location.hash.replace(/^#\/?/, '');
  const m = h.match(/^day\/(\d+)$/);
  if (m) { showTab('plan'); renderDay(Number(m[1])); return; }
  else if (h === 'plan') showTab('plan');
  else if (h === 'dashboard') showTab('dashboard');
  else showTab('dashboard');
}
function showTab(name) {
  if (name === 'plan' && !location.hash.includes('/day/')) {
    const w = $('#weeks'), dd = $('#dayDetail');
    if (w) w.hidden = false; if (dd) dd.hidden = true;
  }
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
}

/* ---------- dashboard ---------- */
function periodRange(period) {
  const now = new Date();
  const start = new Date(now);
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

  $('#statsUpdated').textContent = latest.label ? 'آخر قراءة: ' + latest.label : 'لسه مفيش قراءة';

  // followers
  const f = latest.followers || {};
  const f0 = first.followers || {};
  const growth = k => (f[k] != null && f0[k] != null && f[k] !== f0[k]) ? (f[k] - f0[k]) : null;
  $('#followers').innerHTML = PLATFORMS.map(p => {
    const g = growth(p.key);
    return `<div class="follower">
      <div class="pf"><span class="dot" style="background:${p.color}"></span>${p.label}</div>
      <div class="num">${f[p.key] == null ? '—' : ar(f[p.key])}</div>
      <div class="sub">${g === null ? '&nbsp;' : (g > 0 ? '+' + ar(g) + ' في الفترة' : ar(g) + ' في الفترة')}</div>
    </div>`;
  }).join('');

  // charts
  const sumViews = (snap, pk) => (snap.videos || []).reduce((a, v) => a + (((v.platforms || {})[pk] || {}).views || 0), 0);
  const labels = snaps.map(s => s.label || '');
  drawChart('chartFollowers', labels, PLATFORMS.map(p => ({
    label: p.label, borderColor: p.color, backgroundColor: p.color + '22',
    data: snaps.map(s => sumViews(s, p.key)), tension: .35, spanGaps: true, pointRadius: 3, borderWidth: 2
  })), { legend: true });

  // per-video cards
  const vids = latest.videos || [];
  $('#videoCards').innerHTML = vids.length ? vids.map(v => `
    <div class="vcard">
      <div class="vcard-head"><h3>${esc(v.label)}</h3>${v.day ? `<span class="status st-published">يوم ${v.day}</span>` : ''}</div>
      <div class="plats">
        ${PLATFORMS.map(p => {
          const m = (v.platforms || {})[p.key] || {};
          const none = m.views == null && m.likes == null && m.comments == null;
          return `<div class="plat">
            <div class="pn"><span class="dot" style="background:${p.color}"></span> ${p.label}</div>
            ${none ? `<div class="na">${esc(m.note || 'مفيش قراءة')}</div>` : `
              <div class="row"><span>مشاهدات</span><span>${ar(m.views)}</span></div>
              <div class="row"><span>لايكات</span><span>${ar(m.likes)}</span></div>
              <div class="row"><span>كومنتات</span><span>${ar(m.comments)}</span></div>
              <div class="row"><span>شير</span><span>${ar(m.shares)}</span></div>`}
          </div>`;
        }).join('')}
      </div>
    </div>`).join('') : '<div class="note">لسه مفيش أرقام فيديوهات في قاعدة البيانات.</div>';

  // views chart across videos
  const vlabels = vids.map(v => v.label);
  const dsV = PLATFORMS.map(p => ({
    label: p.label, backgroundColor: p.color + 'cc',
    data: vids.map(v => ((v.platforms || {})[p.key] || {}).views ?? 0)
  }));
  drawChart('chartViews', vlabels, dsV, { bar: true, legend: true });

  const notes = (latest.notes || []);
  $('#statsNotes').innerHTML = notes.map(n => `<div class="note">${esc(n)}</div>`).join('');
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
      indexAxis: opts.horizontal ? 'y' : 'x',
      plugins: { legend: { display: !!opts.legend, labels: { color: '#9A9AA5', font: { family: 'Cairo', size: 11 } } } },
      scales: {
        x: { ticks: { color: '#9A9AA5', font: { family: 'Cairo', size: 10 } }, grid: { color: '#1E1E26' } },
        y: { beginAtZero: true, ticks: { color: '#9A9AA5', font: { family: 'Cairo', size: 10 } }, grid: { color: '#1E1E26' } }
      }
    }
  });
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

function dayCard(d) {
  const st = STATUS[d.status] || STATUS.draft;
  const open = state.openDay === d.day;
  const ch = d.choices || {};
  const hook = ch.hook || d.hook || '';
  const hasScript = !!(d.narration && d.narration.length > 40);
  const chips = [dateLabel(d.date), d.platform, (d.category && d.category !== d.platform) ? d.category : ''].filter(Boolean)
    .map((c, i) => `<span class="chip${i === 0 && isToday(d.date) ? ' chip-today' : ''}">${esc(c)}</span>`).join('');

  return `<article class="day ${open ? 'open' : ''}" id="day-${d.day}">
    <div class="day-top" data-toggle="${d.day}">
      <div class="dnum">${d.day}</div>
      <div class="dmid">
        <div class="dtitle">${esc(d.title)}</div>
        <div class="dhook">${esc(hook)}</div>
        <div class="chips">${chips}</div>
      </div>
      <span class="status ${st.cls}">${st.label}</span>
    </div>
    <div class="day-body">
      <div class="cols">
        <div class="col">
          <h4>السكريبت</h4>
          ${hasScript ? `
            ${d.problem ? `<p><strong>المشكلة:</strong> ${esc(d.problem)}</p>` : ''}
            ${(d.steps || []).length ? `<ol>${d.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol>` : ''}
            <div class="script">${esc(d.narration)}</div>
            ${d.cta ? `<p style="margin-top:8px"><strong>CTA:</strong> ${esc(d.cta)}</p>` : ''}
            <p class="muted small">${d.narrationWords || ''} كلمة · ~${d.estimatedSeconds || ''} ثانية</p>`
          : `<div class="empty-script">السكريبت لسه — هيتبعت من وكيل الإنتاج لما يبني اليوم ده.</div>
             <p class="muted small">الهوك المعتمد: ${esc(d.hook || '')}</p>`}
        </div>
        <div class="col">
          <h4>الصورة</h4>
          <div class="thumb">${d.imageUrl ? `<img src="${esc(d.imageUrl)}" alt="صورة اليوم ${d.day}" loading="lazy">` : 'لسه مفيش صورة'}</div>
          ${d.imageUrl ? `<div class="linkline"><a href="${esc(d.imageUrl)}" target="_blank" rel="noopener">افتح الصورة</a></div>` : ''}
        </div>
        <div class="col">
          <h4>الفيديو</h4>
          <div class="thumb">${d.videoUrl ? `<img src="${esc(d.videoUrl)}" alt="فيديو اليوم ${d.day}" loading="lazy">` : 'لسه مفيش فيديو'}</div>
          ${d.videoUrl ? `<div class="linkline"><a href="${esc(d.videoUrl)}" target="_blank" rel="noopener">افتح الفيديو</a></div>` : ''}
          <div class="linkline"><a href="#/day/${d.day}">صفحة اليوم والأرقام ←</a></div>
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
  return `
  <div class="day-detail">
    <button class="btn btn-ghost" onclick="location.hash='#/plan'">→ رجوع للخطة</button>
    <div class="section-head" style="margin-top:10px">
      <h2>يوم ${d.day} — ${esc(d.title)}</h2>
      <span class="status ${st.cls}">${st.label}</span>
    </div>
    <div class="cols" style="grid-template-columns:1fr 1fr">
      <div class="col"><h4>السكريبت الكامل</h4>${d.narration && d.narration.length > 40 ? `<div class="script" style="max-height:none">${esc(d.narration)}</div>` : '<div class="empty-script">السكريبت لسه — هيتبعت من وكيل الإنتاج.</div>'}
        <p class="muted small">${d.narrationWords || ''} كلمة · ~${d.estimatedSeconds || ''} ثانية</p>
        <p><strong>الهوك المختار:</strong> ${esc((d.choices || {}).hook || d.hook)}</p>
        <p><strong>الهدوم:</strong> ${esc((d.choices || {}).shirtType || '')} · ${esc((d.choices || {}).shirtColor || '')} · ${(d.choices || {}).beard === false ? 'بدون لحية' : 'بلحية'}</p>
      </div>
      <div class="col"><h4>أرقام اليوم على المنصات</h4>
        ${vid ? `<div class="plats" style="grid-template-columns:1fr 1fr">${PLATFORMS.map(p => {
          const m = (vid.platforms || {})[p.key] || {};
          return `<div class="plat"><div class="pn"><span class="dot" style="background:${p.color}"></span> ${p.label}</div>
            <div class="row"><span>مشاهدات</span><span>${ar(m.views)}</span></div>
            <div class="row"><span>لايكات</span><span>${ar(m.likes)}</span></div>
            <div class="row"><span>كومنتات</span><span>${ar(m.comments)}</span></div></div>`;
        }).join('')}</div>` : '<div class="na">اليوم ده لسه منزلش، مفيش أرقام.</div>'}
      </div>
    </div>
    <div class="cols" style="grid-template-columns:1fr 1fr;margin-top:12px">
      <div class="col"><h4>الصورة</h4><div class="thumb" style="aspect-ratio:9/16">${d.imageUrl ? `<img src="${esc(d.imageUrl)}">` : 'لسه مفيش صورة'}</div></div>
      <div class="col"><h4>الفيديو</h4><div class="thumb" style="aspect-ratio:9/16">${d.videoUrl ? `<img src="${esc(d.videoUrl)}">` : 'لسه مفيش فيديو'}</div></div>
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
  $('#modalCopy').onclick = () => { navigator.clipboard.writeText(body).then(() => toast('اتنسخ'), () => toast('النسخ مش متاح')); };
  $('#modalSend').onclick = onSend;
}

/* ---------- wiring ---------- */
document.addEventListener('click', e => {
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
      () => { writeRequest(d, 'generate', payload).then(() => { $('#modal').hidden = true; toast('الطلب متسجل — هبدأ فيه'); }).catch(() => {}); });
    return;
  }
  if (t.dataset.pub) {
    const d = state.days.find(x => x.day === Number(t.dataset.pub));
    const payload = buildPayload(d, 'publish');
    openModal(`طلب نشر — يوم ${d.day}`, 'النشر مش بيحصل من المتصفح. الطلب بيتسجل، وأنا بنشر وأحدّث الحالة.',
      JSON.stringify(payload, null, 2),
      () => { writeRequest(d, 'publish', payload).then(() => {
        d.status = 'ready'; saveDay(d); $('#modal').hidden = true; toast('طلب النشر متسجل'); renderPlan();
      }).catch(() => {}); });
    return;
  }
});

document.addEventListener('change', e => {
  const hook = e.target.dataset && e.target.dataset.hook;
  if (hook) {
    const d = state.days.find(x => x.day === Number(hook));
    const idx = Number(e.target.value);
    d.choices = Object.assign({}, d.choices, { hook: (d.hookOptions || [d.hook])[idx] });
    saveDay(d); renderPlan(); return;
  }
  const st = e.target.dataset && e.target.dataset.status;
  if (st) {
    const d = state.days.find(x => x.day === Number(st));
    d.status = e.target.value; saveDay(d); renderPlan();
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
