/* فكرة وتطبيق — لوحة إدارة المنصات
   ٣ صفحات: داشبورد تفصيلي، مقارنة المنصات، خطة ٣٠ يوم. البيانات من data.json + Firestore لما يبقى متاح. */
/* ---------- الترجمة ---------- */
const I18N = {
  ar: {
    perf: 'لوحة الأداء', plat: 'لوحة المنصات', plan: 'خطة ٣٠ يوم',
    tabPerf: 'لوحة الأداء', tabPlat: 'لوحة المنصات', tabPlan: 'خطة ٣٠ يوم',
    perfSub: 'كل رقم بيفتح تفاصيله', lastRead: 'آخر قراءة',
    today: 'النهاردة', week7: 'آخر ٧ أيام', month30: 'آخر ٣٠ يوم', allPeriod: 'كل الفترة',
    all: 'الكل', todayS: 'اليوم', weekS: 'الأسبوع', monthS: 'الشهر',
    followers: 'متابعين', followersT: 'المتابعون', followersSub: 'إجمالي المتابعين',
    views: 'مشاهدات', likes: 'إعجابات', comments: 'تعليقات', shares: 'مشاركات',
    viewsT: 'المشاهدات', likesT: 'الإعجابات', commentsT: 'التعليقات',
    viewsSub: 'المشاهدات على المنصات المختارة', likesSub: 'إعجابات كل المنصات', commentsSub: 'تعليقات كل المنصات',
    engagement: 'التفاعل',
    total: 'الإجمالي', platform: 'المنصة', period: 'الفترة', metric: 'المؤشر',
    compareAll: 'مقارنة الكل', compareTable: 'جدول المقارنة', allNums: 'كل الأرقام من آخر قراءة',
    videos: 'الفيديوهات', viewsOverDay: 'المشاهدات على مدار اليوم', perPlatform: 'لكل منصة',
    viewsPerVideo: 'المشاهدات لكل فيديو',
    published: 'تم النشر', approved: 'تمت الموافقة', pending: 'لم يتم التأكيد',
    extra: 'أيام إضافية', extraSub: 'أفكار بعد ال٣٠ يوم',
    back: '→ رجوع', backPlan: '→ رجوع للخطة', backCompare: '→ رجوع للمقارنة',
    script: 'نص الفيديو وبدايته', scriptHint: 'اضغط وعدّل، الحفظ تلقائي',
    title: 'العنوان', hook: 'الهوك', problem: 'المشكلة', steps: 'الخطوات (سطر لكل خطوة)',
    narration: 'الكلام اللي بيتقال', cta: 'المطلوب من المشاهد', image: 'الصورة', video: 'الفيديو',
    imageUrl: 'رابط الصورة', videoUrl: 'رابط الفيديو', noImage: 'لسه مفيش صورة', noVideo: 'لسه مفيش فيديو',
    clothes: 'اللبس', clothType: 'نوع اللبس', clothColor: 'لون اللبس', beard: 'اللحية',
    withBeard: 'بلحية', withoutBeard: 'بدون', status: 'الحالة',
    gen: 'اطلب تجهيز الفيديو', pub: 'اطلب النشر',
    history: 'سجل التعديلات', noHistory: 'لسه مفيش تعديلات مسجلة', edits: 'تعديل',
    change: 'التغيير في الفترة', readings: 'القراءات', time: 'الوقت', perHour: 'القراءات بالساعة',
    noData: 'مفيش بيانات', noReads: 'مفيش قراءة',
    saved: 'اتحفظ ✓', savedLocal: 'اتحفظ على الشاشة — قاعدة البيانات لسه مقفولة',
    savedDb: 'اتحفظ محلياً — قاعدة البيانات مقفولة دلوقتي', reqSaved: 'الطلب اتسجل ✓', reqCopy: 'الطلب جاهز للنسخ',
    copied: 'اتنسخ ✓', copyFail: 'النسخ مش متاح', local: 'بيانات محلية', online: 'متصل بقاعدة البيانات',
    login: 'تسجيل الدخول',
    lockPub: 'منشور — التعديل مقفول',
    lockSoon: 'مقفول قبل النشر بساعة', editingNow: 'جاري التعديل', editingUntil: 'يقفل', noSchedule: 'مش مجدول', lockedEdit: 'التعديل مقفول',
    lockToast: 'اليوم ده مقفول للتعديل',
    publishAt: 'موعد النشر',
    lockHint: 'الفتح للتعديل بيقفل ساعة قبل معاد النشر'
  },
  en: {
    perf: 'Performance Dashboard', plat: 'Platforms Dashboard', plan: '30-Day Plan',
    tabPerf: 'Performance', tabPlat: 'Platforms', tabPlan: 'Plan',
    perfSub: 'Every number opens its details', lastRead: 'Last reading',
    today: 'Today', week7: 'Last 7 days', month30: 'Last 30 days', allPeriod: 'All time',
    all: 'All', todayS: 'Today', weekS: 'Week', monthS: 'Month',
    followers: 'Followers', followersT: 'Followers', followersSub: 'Total followers',
    views: 'Views', likes: 'Likes', comments: 'Comments', shares: 'Shares',
    viewsT: 'Views', likesT: 'Likes', commentsT: 'Comments',
    viewsSub: 'Across shown platforms', likesSub: 'Likes on all platforms', commentsSub: 'Comments on all platforms',
    engagement: 'Engagement',
    total: 'Total', platform: 'Platform', period: 'Period', metric: 'Metric',
    compareAll: 'Compare all', compareTable: 'Comparison table', allNums: 'All numbers from the latest reading',
    videos: 'Videos', viewsOverDay: 'Views through the day', perPlatform: 'Per platform',
    viewsPerVideo: 'Views per video',
    published: 'Published', approved: 'Approved', pending: 'Not confirmed',
    extra: 'Extra days', extraSub: 'Ideas beyond day 30',
    back: '← Back', backPlan: '← Back to plan', backCompare: '← Back to comparison',
    script: 'Script & hook', scriptHint: 'Click and edit, saves automatically',
    title: 'Title', hook: 'Hook', problem: 'Problem', steps: 'Steps (one per line)',
    narration: 'Narration', cta: 'المطلوب من المشاهد', image: 'Image', video: 'Video',
    imageUrl: 'Image URL', videoUrl: 'Video URL', noImage: 'No image yet', noVideo: 'No video yet',
    clothes: 'Outfit', clothType: 'Outfit type', clothColor: 'Outfit color', beard: 'Beard',
    withBeard: 'With beard', withoutBeard: 'Without', status: 'Status',
    gen: 'Generate request', pub: 'Request publish',
    history: 'Edit history', noHistory: 'No edits yet', edits: 'edits',
    change: 'Change in period', readings: 'Readings', time: 'Time', perHour: 'Hourly readings',
    noData: 'No data', noReads: 'No reading',
    saved: 'Saved ✓', savedLocal: 'Saved on screen — database is locked',
    savedDb: 'Saved locally — database is locked', reqSaved: 'Request logged ✓', reqCopy: 'Request ready to copy',
    copied: 'Copied ✓', copyFail: 'Copy not available', local: 'Local data', online: 'Connected to database',
    login: 'Sign in',
    lockPub: 'Published — editing locked',
    lockSoon: 'Locked one hour before publish', editingNow: 'Editing open', editingUntil: 'Closes at', noSchedule: 'Not scheduled', lockedEdit: 'Editing locked',
    lockToast: 'This day is locked for editing',
    publishAt: 'Publish time',
    lockHint: 'Editing locks one hour before the publish time'
  }
};
let LANG = localStorage.getItem('ga-lang') || 'ar';
function T(k) { return (I18N[LANG] && I18N[LANG][k]) || (I18N.ar[k] || k); }
function applyLang() {
  document.documentElement.lang = LANG;
  document.documentElement.dir = LANG === 'en' ? 'ltr' : 'rtl';
  document.body.classList.toggle('en', LANG === 'en');
  const b = document.getElementById('langBtn'); if (b) b.textContent = LANG === 'en' ? 'ع' : 'EN';
  const en = LANG === 'en';
  if(b){b.setAttribute('aria-label',en?'العربية':'English'); b.title=en?'العربية':'English';}
  const theme=document.getElementById('themeBtn');if(theme){theme.title=en?'Color theme':'ألوان الواجهة';theme.setAttribute('aria-label',theme.title);}
  document.getElementById('pwBtn').textContent=en?'Password':'كلمة السر';
  document.getElementById('signOutBtn').textContent=en?'Sign out':'خروج';
  document.querySelector('.brand-text span').textContent=en?'Channel dashboard':'لوحة إدارة المنصات';
  const sync=document.getElementById('syncPill');
  if(sync.classList.contains('pill-on'))sync.textContent=T('online');
  else if(sync.classList.contains('pill-warn'))sync.textContent=en?'Not connected':'مش متصل';

  const tabs = { detail: 'tabPerf', compare: 'tabPlat', plan: 'tabPlan' };
  document.querySelectorAll('.tab').forEach(t => {
    const k = tabs[t.dataset.tab]; if (!k) return;
    const en = t.querySelector('.tab-en');
    t.firstChild.nodeValue = T(k);
    if (en) en.style.display = LANG === 'en' ? 'none' : '';
  });
}


const PLATFORMS = [
  { key: 'youtube',   label: 'يوتيوب',   labelEn: 'YouTube',   color: '#ff3b3b' },
  { key: 'facebook',  label: 'فيسبوك',   labelEn: 'Facebook',  color: '#1877f2' },
  { key: 'instagram', label: 'إنستجرام', labelEn: 'Instagram', color: '#e1306c' },
  { key: 'tiktok',    label: 'تيك توك',  labelEn: 'TikTok',    color: '#00f2ea' }
];
function pLabel(p) { return (LANG === 'en' && p && p.labelEn) ? p.labelEn : (p ? p.label : ''); }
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
/* what the renderer can actually draw tonight. the hoodie works end to end; the
   tee's neckline and the suit's jacket are still being fixed, and a garment that
   comes back refused must not be offered as if it worked. */
/* the garments the renderer draws correctly. the shirt went off with the tee and
   the suit in one sweep at 8:29pm, but the shirt is not broken: day 4's published
   render is a shirt (off-white, collar clean, no jagged neckline), so it goes back
   on. the tee and the suit stay off until their art is fixed. */
const RENDER_GARMENTS = { hoodie: 1, shirt: 1 };
const CLOTHES = [
  { key: 'shirt', ar: 'قميص', en: 'Shirt' },
  { key: 'tshirt', ar: 'تيشيرت', en: 'T-shirt' },
  { key: 'hoodie', ar: 'هودي', en: 'Hoodie' },
  { key: 'suit', ar: 'بدلة', en: 'Suit' }
];
/* a garment is usable the moment its own neutral layer exists for every pose,
   so publishing the art is all it takes - no code change, no silent fallback */
function clothReady(key) {
  if (key === 'shirt') return true;
  const poses = (state.poses && state.poses.poses) || [];
  if (!poses.length) return false;
  return poses.every(p => !!(p && p[key] && p[key].neutral));
}
function clothMissing(key) {
  const poses = (state.poses && state.poses.poses) || [];
  if (!poses.length) return true;
  return poses.some(p => !(p && p[key] && p[key].neutral));
}
const CLOTH_ALIASES = {
  'shirt': 'shirt', 'قميص': 'shirt', 'classic': 'shirt', 'كلاسيك': 'shirt',
  'suit': 'suit', 'بدلة': 'suit',
  'tshirt': 'tshirt', 't-shirt': 'tshirt', 'تيشيرت': 'tshirt', 'تي شيرت': 'tshirt',
  'hoodie': 'hoodie', 'هودي': 'hoodie'
};
function clothKey(v) {
  const raw = String(v || '').trim();
  if (!raw) return '';
  const direct = CLOTH_ALIASES[raw.toLowerCase()] || CLOTH_ALIASES[raw];
  if (direct) return direct;
  /* Arabic gets typed several ways (هودى / هودي), so compare a normalised form:
     no diacritics or tatweel, alef maqsura as yaa, taa marbuta as haa, no spaces */
  const norm = raw.toLowerCase()
    .replace(/[\u064B-\u0652\u0640]/g, '')
    .replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647')
    .replace(/\s+/g, '');
  for (const k of Object.keys(CLOTH_ALIASES)) {
    const nk = k.replace(/[\u064B-\u0652\u0640]/g, '').replace(/\u0649/g, '\u064A').replace(/\u0629/g, '\u0647').replace(/\s+/g, '');
    if (nk && nk === norm) return CLOTH_ALIASES[k];
  }
  return '';
}
function clothLabel(v, en) {
  const k = clothKey(v);
  const c = CLOTHES.find(x => x.key === k);
  if (!c) return String(v || '');
  return (en === undefined ? LANG === 'en' : en) ? c.en : c.ar;
}
const SHIRT_COLORS = [
  { hex: '#1F2937', name: 'كحلي' }, { hex: '#111111', name: 'أسود' },
  { hex: '#3F4A2E', name: 'زيتي' }, { hex: '#5B5F66', name: 'رمادي' },
  { hex: '#E8E4DA', name: 'أوف وايت' }, { hex: '#7A3B2E', name: 'عنابي' },
  { hex: '#2B4C6F', name: 'أزرق' }, { hex: '#C9A227', name: 'ذهبي' },
  { hex: '#F5C542', name: 'أصفر' }, { hex: '#2E9E9B', name: 'تركواز' },
  { hex: '#7B4FD1', name: 'بنفسجي' }, { hex: '#F08A7A', name: 'سالمون' },
  { hex: '#7ED957', name: 'أخضر فاتح' }
];
const MONTHS = ['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];

const state = {
  data: null, days: [], weeks: [], snaps: [], notes: [],
  user: null, db: null, live: false,
  period: 'today', metric: 'all', platforms: new Set(PLATFORMS.map(p => p.key)),
  editing: {}, statusFilter: new Set(), renders: {}, rendersDone: {}, drafts: {}, custom: {}, renderSeen: {}, logos: [],
  poses: null, poseId: 1, imgCache: {}, shown: {}
};

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const ar = n => (n === null || n === undefined) ? '—' : Number(n).toLocaleString('en-US');
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pct = (v, t) => t ? Math.round((v / t) * 100) : 0;

/* single source of truth: the cache marker on this file's own <script src> (?v=perf-53 in index.html) */
const APP_VERSION = (function () {
  try {
    const s = document.currentScript || Array.prototype.find.call(document.scripts, t => /(^|\/)app\.js(\?|$)/.test(t.src || ''));
    const v = s && s.src ? new URL(s.src, location.href).searchParams.get('v') : '';
    return v || 'perf-53';
  } catch (e) { return 'perf-53'; }
})();
/* ---------- the address he looks at ----------
   the page used to move itself to ?b=<build> the moment it found a newer build.
   that parameter stayed in his address bar and travelled into anything he copied
   from it, and he does not want it. it is removed on the way in, before anything
   else runs, and nothing writes it any more. the hash is kept, so the tab and the
   day he was on are the same ones. */
(function stripBuildParam() {
  try {
    const u = new URL(location.href);
    if (!u.search || !u.searchParams.has('b')) return;
    u.searchParams.delete('b');
    const q = u.searchParams.toString();
    history.replaceState(null, '', u.pathname + (q ? '?' + q : '') + u.hash);
  } catch (e) { /* an old browser keeps the parameter; the page still works */ }
})();
/* ---------- سجل الضغطات والأخطاء (تاب «السجل») ---------- */
const LOG_KEY = 'ga.log.v1';
const LOG_MAX = 400;
let logSeq = 0;
let logCtx = null;
function logRead() { try { const a = JSON.parse(localStorage.getItem(LOG_KEY) || '[]'); return Array.isArray(a) ? a : []; } catch (e) { return []; } }
function logWrite(a) { try { localStorage.setItem(LOG_KEY, JSON.stringify(a.slice(0, LOG_MAX))); } catch (e) {} }
var CRUMBS = [];   /* declared before logPush: it is called during boot */
const LOG_SENT_AT = {};
const LOG_WRITE_CAP = 30;
function logHourKey() { return 'ga-logwrites-' + new Date().toISOString().slice(0, 13); }
function logWritesThisHour() { try { return Number(localStorage.getItem(logHourKey()) || 0) || 0; } catch (e) { return 0; } }
function logWriteLeft() { return Math.max(0, LOG_WRITE_CAP - logWritesThisHour()); }
function spendLogWrite() { try { localStorage.setItem(logHourKey(), String(logWritesThisHour() + 1)); } catch (e) {} }
function logPush(level, action, message, extra) {
  if (level !== 'error') crumb(action);
  let e = null;
  try {
    e = { id: 'l' + Date.now().toString(36) + (++logSeq).toString(36), ts: new Date().toISOString(),
          level: String(level || 'info'), action: String(action || '').slice(0, 120),
          message: String(message || '').slice(0, 400),
          dayId: extra && extra.dayId ? String(extra.dayId) : null,
          press: (extra && extra.press) || logCtx, v: APP_VERSION };
    const arr = logRead(); arr.unshift(e); logWrite(arr);
    /* ---------- what may go to the database ----------
       this used to write a document for every log line, including every noop and every edit, and
       that is what ate the daily write quota in an afternoon. now: errors only, the same error at
       most once an hour, a hard ceiling of thirty an hour, and nothing at all once the database
       has refused a write for quota. the local log above still keeps everything. */
    if (state.live && state.db && String(e.level) === 'error' && !quotaDead() && logWriteLeft() > 0) {
      const k = e.action + '|' + e.message;
      if (!LOG_SENT_AT[k] || Date.now() - LOG_SENT_AT[k] > 3600 * 1000) {
        LOG_SENT_AT[k] = Date.now();
        spendLogWrite();
        state.db.collection('logs').add({ ts: e.ts, level: e.level, action: e.action, message: e.message,
          stack: extra && extra.stack ? String(extra.stack).slice(0, 1200) : null, url: location.href.slice(0, 300),
          ua: (navigator.userAgent || '').slice(0, 200), dayId: e.dayId, appVersion: APP_VERSION }).catch(() => {});
      }
    }
  } catch (err) {}
  return e ? e.id : null;
}
function appLog(level, action, message, extra) { return logPush(level, action, message, extra); }
/* a cross-origin script gives no message and no file, so record every script
   that is injected at runtime and name the newest one when an error fires */
const INJECTED = [];
(function trackScripts() {
  try {
    const orig = Node.prototype.appendChild;
    Node.prototype.appendChild = function (n) {
      try {
        if (n && n.tagName === 'SCRIPT' && n.src) { INJECTED.push({ src: String(n.src).slice(0, 180), at: Date.now() }); if (INJECTED.length > 40) INJECTED.shift(); }
      } catch (e) {}
      return orig.apply(this, arguments);
    };
  } catch (e) {}
})();
function lastInjected() {
  const now = Date.now();
  const near = INJECTED.filter(x => now - x.at < 8000);
  return near.length ? near[near.length - 1].src : '';
}
/* one line per distinct error, with everything the browser will give us:
   file, line, column, the error object's stack, and the trail of what just
   happened. A burst of the same error inside 3s collapses into one line with a
   count, so eight identical events cannot flood the log. */
const ERR_BURST = new Map();
/* one line per missing file for the whole session: the same 404 on every repaint
   is what turned his log into a wall he could not read */
const MISSING_LOGGED = new Set();
function errLine(e) {
  const msg = (e && e.message) || 'script error';
  const file = e && e.filename ? String(e.filename) : '';
  const where = file ? (file.split('/').pop() + ':' + (e.lineno || 0) + ':' + (e.colno || 0)) : '';
  const st = e && e.error && e.error.stack ? String(e.error.stack).split('\n').slice(0, 3).join(' | ') : '';
  const nm = e && e.error && (e.error.name || e.error.code) ? ' [' + [e.error.name, e.error.code].filter(Boolean).join('/') + ']' : '';
  const inj = lastInjected();
  let out = msg + nm + (where ? ' @ ' + where : '') + (st ? ' @ ' + st : '') + (inj ? ' @script=' + inj : '');
  /* a blanked message is a cross-origin throw, and this page loads no cross-origin
     script any more. the build stamp is what tells a stale tab apart from a real
     fault: a tab left open across a publish keeps running the file it loaded. */
  /* a masked message hides which script threw it. name every other origin the
     page has loaded from at that moment, so the next one can be identified
     instead of argued about. */
  if (/^Script error\.?$/i.test(msg)) {
    try {
      const hosts = [];
      performance.getEntriesByType('resource').forEach(r => {
        try {
          const h = new URL(r.name).host;
          if (h && h !== location.host && hosts.indexOf(h) < 0) hosts.push(h);
        } catch (e) {}
      });
      if (hosts.length) out += ' @أصول=' + hosts.slice(0, 6).join(',');
      else out += ' @أصول=مفيش';
    } catch (e) {}
  }
  out += ' @ إصدار=' + APP_VERSION + (BUILD_LATEST && BUILD_LATEST !== APP_VERSION ? ' (الأحدث على السيرفر: ' + BUILD_LATEST + ')' : '');
  if (!where && !inj && crumbTrail()) out += ' @ بعد: ' + crumbTrail();
  return { out, key: (file ? file.split('/').pop() : '') + '|' + msg.slice(0, 60) };
}
function logError(e) {
  const { out, key } = errLine(e);
  const now = Date.now();
  const seen = ERR_BURST.get(key);
  if (seen && now - seen.at < 3000) {
    seen.n += 1; seen.at = now;
    clearTimeout(seen.t);
    seen.t = setTimeout(() => { appLog('error', 'window', out + ' ×' + seen.n); ERR_BURST.delete(key); }, 1200);
    return;
  }
  const rec = { at: now, n: 1, t: null };
  ERR_BURST.set(key, rec);
  rec.t = setTimeout(() => { if (rec.n > 1) appLog('error', 'window', out + ' ×' + rec.n); ERR_BURST.delete(key); }, 1200);
  appLog('error', 'window', out);
}
window.addEventListener('error', e => {
  const t = e && e.target;
  if (t && t !== window && t.tagName) {
    /* a file that failed to load: name it, once per url */
    const src = String(t.src || t.href || '').slice(0, 180);
    const tag = String(t.tagName).toLowerCase();
    if (src && (tag === 'img' || tag === 'script' || tag === 'link')) {
      /* a poster has posterFallback and one 'الغلاف' line of its own */
      if (tag === 'img' && t.dataset && t.dataset.posterDay) return;
      const k = tag + '|' + src;
      if (!MISSING_LOGGED.has(k)) { MISSING_LOGGED.add(k); appLog('error', 'ملف مالنّش: ' + tag, src); }
    }
    return;
  }
  logError(e);
}, true);
window.addEventListener('unhandledrejection', e => {
  const r = e && e.reason;
  const msg = (r && (r.message || r.code)) || String(r);
  const st = r && r.stack ? String(r.stack).split('\n').slice(0, 3).join(' | ') : '';
  appLog('error', 'promise', String(msg).slice(0, 200) + (st ? ' @ ' + st : '') + (crumbTrail() ? ' @ بعد: ' + crumbTrail() : ''));
});
/* a 1s tick that throws would otherwise be invisible: name it and keep the screen name */
function tick() {
  try {
    if (!state.ready || needsPasswordChange || $('#appShell').hidden) return;
    const leftEl = document.getElementById('rLeft');
    if (leftEl) {
      const sent = Number(leftEl.dataset.sent) || 0;
      const est = Number(leftEl.dataset.est) || 0;
      if (sent && est) {
        const elapsed = Math.max(0, Math.round((Date.now() - sent) / 1000));
        const text = renderLeftText({ left: Math.max(0, est - elapsed), elapsed, est, over: elapsed >= est, sent });
        if (text !== leftEl.textContent) leftEl.textContent = text;
      }
    }
    const id = Number(location.hash.match(/^#\/day\/(\d+)$/)?.[1]);
    const d = id ? state.days.find(x => x.day === id) : null;
    if (d && lockInfo(d).locked && !$('#dayDetail .lockbanner.is-pub, #dayDetail .lockbanner.is-soon')) renderDay(id);
    if ($('#tab-plan.active') && !$('#planMain').hidden) {
      const changed = state.days.some(day => { const card = $(`#planMain [data-day="${day.day}"]`); return card && lockInfo(day).locked !== Boolean(card.querySelector('.lockchip')); });
      if (changed) renderPlan();
    }
  } catch (e) {
    logPush('error', 'tick ' + (location.hash || '#/'), String((e && e.message) || e), { stack: e && e.stack });
  }
}
function toast(msg, ms = 2400) { const t = $('#toast'); t.textContent = msg; t.hidden = false; clearTimeout(toast._t); toast._t = setTimeout(() => t.hidden = true, ms); }
function dateLabel(iso) { if (!iso) return ''; const d = new Date(iso + 'T12:00:00'); return isNaN(d) ? '' : d.getDate() + ' ' + MONTHS[d.getMonth()]; }
function statusLabel(key) { return T(key); }
/* A published day is proved by evidence, not only by the status field.
   The status field is one writer among several and it drifts: a day can be live
   with status=script_only and scheduledAt=null (a migration cleared it) while the
   link is recorded and the publish request exists. Any such proof makes the day
   published and locked, with no button to press. */
function daySlotAt(d) {
  const t = Date.parse(((d && d.date) || '') + 'T22:00:00+02:00');
  return Number.isFinite(t) ? t : null;
}
function hasLiveContent(d) {
  if (!d) return false;
  const link = Object.keys(d.links || {}).some(k => String((d.links || {})[k] || '').trim());
  if (link) return true;
  const id = 'day-' + String(d.day).padStart(2, '0');
  const r = (state.renders || {})[id];
  if (r && r.status === 'done' && r.videoUrl) return true;
  const m = (typeof PLAYABLE_MEDIA === 'object' && PLAYABLE_MEDIA[id]) || null;
  return !!(m && m.video);
}
function publishEvidence(d) {
  if (!d) return null;
  const nums = [];
  const push = v => { const n = typeof v === 'number' ? v : Date.parse(String(v || '')); if (Number.isFinite(n)) nums.push(n); };
  push(d.publishedAt && d.publishedAt.toMillis ? d.publishedAt.toMillis() : d.publishedAt);
  push(d.scheduledAt && d.scheduledAt.toMillis ? d.scheduledAt.toMillis() : d.scheduledAt);
  push(d.publishRequestedAt);
  Object.values(d.publishedTimes || {}).forEach(push);
  if (state.pubReq && Number.isFinite(state.pubReq[d.day])) nums.push(state.pubReq[d.day]);
  const now = Date.now();
  const past = nums.filter(n => n <= now).sort((a, b) => a - b);
  if (past.length) return past[0];
  /* no timestamp anywhere. Fall back to the day's own slot: once the slot has
     passed AND the day carries something live (a recorded link or a finished
     video), it is published. A day whose slot has not come yet stays open, and
     a day with nothing live stays open too. */
  const slot = daySlotAt(d);
  if (slot != null && slot <= now && hasLiveContent(d)) return slot;
  return null;
}
/* Safari masks an error thrown inside a cross-origin callback (a Firestore
   snapshot, for one) as a bare "Script error." with no file and no line. These
   helpers keep the real message, and the trail of what just happened. */
function crumb(s) { try { const t = String(s || '').slice(0, 46); if (t) { CRUMBS.push(t); if (CRUMBS.length > 5) CRUMBS.shift(); } } catch (e) {} }
function crumbTrail() { return CRUMBS.length ? CRUMBS.join(' → ') : ''; }
function errText(e) {
  if (!e) return 'خطأ من غير تفاصيل';
  const msg = e.message || (e.reason && e.reason.message) || String(e);
  const st = String((e.stack || (e.reason && e.reason.stack)) || '').split('\n')[1] || '';
  return String(msg).slice(0, 220) + (st ? ' @ ' + st.trim().slice(0, 120) : '') + (crumbTrail() ? ' @ بعد: ' + crumbTrail() : '');
}
function autoPublished(d) { return !!d && d.status !== 'published' && publishEvidence(d) !== null; }
function isPublished(d) { return !!d && (d.status === 'published' || publishEvidence(d) !== null); }
function status3(d) { if (isPublished(d)) return 'published'; if (['approved', 'scheduled', 'ready'].includes(d.status)) return 'approved'; return 'pending'; }
function hookText(d) { return (d && d.choices || {}).hook || (d && d.hook) || ''; }
/* a render records the script it was built from, so the panel can say whether the
   script has moved on since - by comparing that record with the page, not by
   guessing from timestamps. an edit that restores the same text is not a change. */
/* a list field can come back as a list or, after a save from an older tab, as the
   text the box held. reading it as a list either way is what stops one string from
   taking the whole day page down: `(... || []).join` threw, renderDay caught it, and
   the page drew nothing at all. */
function asList(v) {
  if (Array.isArray(v)) return v;
  if (v === null || v === undefined || v === '') return [];
  return String(v).split('\n').map(x => x.trim()).filter(Boolean);
}
function scriptSig(d) {
  const parts = [fieldVal(d, 'title', d.title), fieldVal(d, 'hook', hookText(d)), d.problem || '',
    asList(fieldVal(d, 'steps', d.steps)).join('\n'), fieldVal(d, 'cta', d.cta || ''),
    fieldVal(d, 'narration', d.narration || '')];
  const s = parts.join('\u0001');
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h * 33) ^ s.charCodeAt(i)) >>> 0;
  return 's' + h.toString(36) + '-' + s.length.toString(36);
}
function splitWords(text) { return String(text || '').split(/\s+/).filter(Boolean).map(t => ({ text: t })); }
/* the words of the hook he is looking at now, not the words of the last save.
   a chip list built from the stored array stops matching the field the moment he
   edits the hook, and then a colour lands on a word he never chose. */
/* a colour belongs to the word he coloured, and the hook can hold the same word
   twice ("شوف الموبايل شوف السبب"). position alone moves the colour when the text
   is re-split; the bare word alone colours every copy of it. so a coloured word is
   remembered as "the nth copy of this word", and that is what gets the colour.
   the chips and the drawn poster both come through here, so they cannot disagree. */
function colourWordsByOccurrence(text, savedWords) {
  const words = splitWords(text);
  const arr = Array.isArray(savedWords) ? savedWords : [];
  const key = w => String((w && w.text) || '').replace(POSTER_CLEAN, '');
  const saved = {};
  const seen = {};
  arr.forEach(w => {
    const k = key(w);
    if (!k) return;
    seen[k] = (seen[k] || 0) + 1;
    if (w && w.color) saved[k + '#' + seen[k]] = w.color;
  });
  const seenLive = {};
  return words.map(t => {
    const k = key(t);
    if (!k) return { text: t.text, color: '' };
    seenLive[k] = (seenLive[k] || 0) + 1;
    return { text: t.text, color: saved[k + '#' + seenLive[k]] || '' };
  });
}
function liveHookWords(d) {
  const ch = (d && d.choices) || {};
  const live = String(fieldVal(d, 'hook', ch.hook || (d && d.hook) || '')).trim();
  return colourWordsByOccurrence(live, fieldVal(d, 'hookWords', hookWords(d)) || []);
}
function hookWords(d) {
  const arr = (d && d.choices || {}).hookWords;
  if (Array.isArray(arr) && arr.length) return arr.filter(w => w && typeof w.text === 'string' && w.text.trim()).map(w => ({ text: w.text, color: (typeof w.color === 'string' && /^#[0-9a-fA-F]{3,8}$/.test(w.color)) ? w.color : '' }));
  return splitWords(hookText(d));
}
const HOOK_COLORS = ['#ff5a5a', '#f5c542', '#10b981', '#38bdf8', '#a78bfa', '#fb923c', '#ffffff'];
function coloredWords(words, cls, day) {
  if (!words.length) return '';
  const dd = day ? state.days.find(x => x.day === Number(day)) : null;
  const imgs = dd ? hookImagesOf(dd) : {};
  return `<span class="${cls}">${words.map(w => {
    const src = HOOK_TOKEN.test(String(w.text || '').trim()) ? String(imgs[String(w.text).trim()] || '') : '';
    if (src) return `<img class="hook-em" src="${esc(src)}" alt="">`;
    return `<span class="hw"${w.color ? ` style="color:${esc(w.color)}"` : ''}>${esc(w.text)}</span>`;
  }).join(' ')}</span>`;
}
function timeLabel(iso) { try { return new Intl.DateTimeFormat('ar-EG', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date(iso)); } catch (e) { return iso; } }
function pIcon(p, size) { return `<span class="picon" style="--pc:${p.color};${size ? 'width:' + size + 'px;height:' + size + 'px' : ''}">${ICONS[p.key]}</span>`; }


/* ---------- boot ---------- */
const LOGIN_EMAIL = 'ga@fekratadbe2.app';
const LOGIN_USER = 'ga';
const OWNER_UID = '63ogDp5i8yOCO7mfNg0z8weGvT02';
const INITIAL_PASSWORD_CUTOFF = Date.parse('2026-12-22T18:08:00Z');
let needsPasswordChange = false;

async function passwordRotated(user) {
  const key = window.FIREBASE_CONFIG.apiKey;
  const res = await fetch(`https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(key)}`, {
    method: 'POST', headers: {'Content-Type':'application/json'}, body: JSON.stringify({idToken: await user.getIdToken()})
  });
  if (!res.ok) throw new Error('Account verification failed');
  const item = (await res.json()).users?.[0];
  if (!item || item.localId !== user.uid) throw new Error('Account mismatch');
  return Number(item.passwordUpdatedAt) > INITIAL_PASSWORD_CUTOFF;
}
function showPasswordForm(required) {
  $('#appShell').hidden = true;
  $('#authGate').hidden = false;
  $('#loginForm').hidden = true;
  $('#pwForm').hidden = false;
  $('#pwRequired').hidden = !required;
  $('#pwCancel').textContent = required ? 'خروج' : 'رجوع';
  $('#pwMsg').hidden = true;
  $('#pwForm').reset();
}
function showLogin() {
  state.days = []; state.weeks = []; state.snaps = []; state.notes = []; state.intro = null; state.live = false; state.ready = false;
  state.pubReq = {};   /* day -> earliest recorded publish request (ms), used as publish proof */
  needsPasswordChange = false;
  $('#modal').hidden = true; $('#modalBody').textContent = '';
  for (const id of ['detailMain','detailDrill','compareMain','compareDrill','planMain','dayDetail']) $('#' + id).replaceChildren();
  $('#authGate').hidden = false; $('#appShell').hidden = true;
  $('#loginForm').hidden = false; $('#pwForm').hidden = true;
  $('#loginPass').value = ''; $('#pwForm').reset();
}
/* a tab left open keeps running the file it loaded, and every fix after that
   looks broken to whoever is looking at it. the page asks the server which build
   it serves and says so plainly when this tab is behind. */
let BUILD_LATEST = '';
let BUILD_ASKED = 0;
function buildBar(show) {
  let bar = document.getElementById('buildBar');
  if (!show) { if (bar) bar.remove(); return; }
  if (!bar) {
    bar = document.createElement('div');
    bar.id = 'buildBar';
    bar.style.cssText = 'position:fixed;left:0;right:0;top:0;z-index:9999;display:flex;gap:10px;align-items:center;justify-content:center;padding:9px 12px;background:#f5c542;color:#1a1205;font:700 13px/1.35 Cairo,system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.35)';
    document.body.appendChild(bar);
  }
  bar.innerHTML = '<span>الصفحة دي على إصدار قديم (' + esc(APP_VERSION) + ') — فيه نسخة أحدث (' + esc(BUILD_LATEST) + ')</span>' +
    '<button type="button" id="buildReload" style="border:0;border-radius:8px;padding:7px 14px;background:#1a1205;color:#f5c542;font:700 13px Cairo,sans-serif;cursor:pointer">حدّث الصفحة</button>';
  const b = document.getElementById('buildReload');
  if (b) b.onclick = () => location.reload();
}
async function checkBuild() {
  if (Date.now() - BUILD_ASKED < 60000) return;
  BUILD_ASKED = Date.now();
  try {
    const res = await fetch('index.html?t=' + Date.now(), { cache: 'no-store', credentials: 'omit' });
    if (!res.ok) return;
    const html = await res.text();
    const m = html.match(/app\.js\?v=([\w.\-]+)/);
    if (!m) return;
    BUILD_LATEST = m[1];
    const stale = BUILD_LATEST && BUILD_LATEST !== APP_VERSION;
    if (stale) {
      /* the page used to move itself to a new URL the moment it found a newer
         build, which is a full document reload: it emptied his Network tab and
         pulled every frame, every still and the film again. it never reloads
         itself now. the bar says a newer build exists and he presses it when he
         wants to; until then the page he is working in keeps working. */
    }
    buildBar(stale);
    if (stale) logPush('noop', 'إصدار الصفحة', 'الصفحة شغالة على ' + APP_VERSION + ' والسيرفر بيقدم ' + BUILD_LATEST + ' — محتاجة تحديث');
  } catch (e) { /* offline: nothing to compare */ }
}
function firebaseReady() {
  try {
    return !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey && window.firebase
      && window.firebase.initializeApp && window.firebase.auth && window.firebase.firestore);
  } catch (e) { return false; }
}
/* a first visit while the host is slow can reach this file before the vendor scripts
   have arrived. the page used to give up there and sit on a login screen reading
   «الدخول مش متاح», which reads like a wrong password and is not one. it now fetches
   whatever is missing and boots again by itself, and only says there is a problem
   when it truly cannot start. */
function loadScriptAgain(src) {
  return new Promise((res, rej) => {
    const s = document.createElement('script');
    s.src = src + (src.indexOf('?') >= 0 ? '&' : '?') + 'r=' + Date.now();
    s.onload = () => res(true);
    s.onerror = () => rej(new Error('script failed: ' + src));
    document.head.appendChild(s);
  });
}
async function refetchPageScripts() {
  const want = [
    ['firebase-config.js?v=perf-3', () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey)],
    ['vendor/firebase-app-compat.js?v=10.12.2', () => !!(window.firebase && window.firebase.initializeApp)],
    ['vendor/firebase-auth-compat.js?v=10.12.2', () => { try { return !!(window.firebase && window.firebase.auth); } catch (e) { return false; } }],
    ['vendor/firebase-firestore-compat.js?v=10.12.2', () => { try { return !!(window.firebase && window.firebase.firestore); } catch (e) { return false; } }]
  ];
  for (const pair of want) {
    let have = false;
    try { have = !!pair[1](); } catch (e) { have = false; }
    if (have) continue;
    try { await loadScriptAgain(pair[0]); } catch (e) { try { appLog('error', 'boot', String((e && e.message) || e)); } catch (e2) {} }
  }
}
function boot(attempt) {
  attempt = Number(attempt) || 0;
  try {
    const cfg = window.FIREBASE_CONFIG;
    if (!cfg?.apiKey || !window.firebase) throw new Error('Firebase not loaded');
    if (!firebase.apps.length) firebase.initializeApp(cfg);
    state.db = firebase.firestore();
    const auth = firebase.auth();
    auth.onAuthStateChanged(async u => {
      state.user = null;
      if (!u) { showLogin(); return; }
      if (u.uid !== OWNER_UID || u.email?.toLowerCase() !== LOGIN_EMAIL) { await auth.signOut(); loginError('الحساب ده مش حساب صاحب اللوحة.'); return; }
      try {
        needsPasswordChange = !(await passwordRotated(u));
        if (auth.currentUser !== u) return;
        state.user = u;
        $('#loginPass').value = '';
        if (needsPasswordChange) { showPasswordForm(true); return; }
        $('#authGate').hidden = true; $('#appShell').hidden = false;
        await loadFirestore();
        if (state.live) { canRefreshNow._last = Date.now(); await importReadings(true); }
      } catch (e) {
        await auth.signOut();
        loginError('مقدرناش نأكد حالة الحساب. جرّب تاني.');
      }
    });
    $('#loginBtn').disabled = false;
  } catch (e) {
    if (!firebaseReady() && attempt < 2) {
      loginError('الصفحة بتجهّز نفسها… استنى لحظة.');
      refetchPageScripts().then(() => setTimeout(() => boot(attempt + 1), 400));
      return;
    }
    loginError('الصفحة محتاجة تحديث: ملفاتها مش كاملة. حدّث الصفحة وجرب تاني.');
  }
}

function loginError(msg) {
  const el = $('#loginErr'); el.hidden = false; el.textContent = msg; el.classList.remove('ok');
}

async function migratePrivateSeed(database) {
  const doc = await database.doc('settings/bootstrap').get({source:'server'});
  if (!doc.exists) return false;
  const chunks = [0,1,2,3].map(i => doc.get('part' + i));
  if (chunks.some(x => typeof x !== 'string' || !x)) throw new Error('Private seed is incomplete');
  const packed = Uint8Array.from(atob(chunks.join('')), c => c.charCodeAt(0));
  const stream = new Blob([packed]).stream().pipeThrough(new DecompressionStream('gzip'));
  const seed = await new Response(stream).json();
  if (seed.days.length !== 32 || !seed.days.every((d,i)=>d.day===i+1) || !Array.isArray(seed.snapshots)) throw new Error('Seed shape invalid');
  const batch = database.batch();
  for (const day of seed.days) {
    const scheduledAt = day.scheduledAt?.__ts__ ? firebase.firestore.Timestamp.fromDate(new Date(day.scheduledAt.__ts__)) : null;
    batch.set(dayRef(day.day), {...day, scheduledAt});
  }
  for (const snap of seed.snapshots) {
    batch.set(database.doc('snapshots/snap-' + snap.ts.replace(/[^0-9]/g,'')),snap);
  }
  batch.set(database.doc('settings/dashboard'),{weeks:seed.weeks,notes:seed.notes,intro:seed.intro});
  await batch.commit();
  return true;
}

/* a read that never answers leaves the page a dark empty screen with no words on
   it, and a man looking at that cannot tell a slow connection from a broken page
   or a broken upload. the wait now says so after six seconds, keeps a retry in
   front of him, and gives up on the attempt after forty-five so the page can say
   it could not connect instead of pretending to load for ever. */
const LOAD_SLOW_MS = 6000;
const LOAD_CEILING_MS = 45000;
function connectRetryBtn() {
  return '<button type="button" class="btn btn-ghost" style="margin-inline-start:8px;padding:4px 10px" data-retry="1">'
    + (LANG === 'en' ? 'Try again' : 'حاول تاني') + '</button>'
    + '<button type="button" class="btn btn-ghost" style="margin-inline-start:8px;padding:4px 10px" data-reconnect="1">'
    + (LANG === 'en' ? 'Rebuild the connection' : 'إعادة الاتصال') + '</button>';
}
/* ?slow=<ms> holds the first read back on purpose, so the waiting state can be
   seen and tested without sitting through a real slow connection. */
function slowTestMs() {
  const m = String(location.search || '').match(/[?&]slow=(\d+)/);
  return m ? Math.min(Number(m[1]) || 0, 180000) : 0;
}
/* ?stub=1 draws a refused five-second row, and ?running=<seconds ago> draws a
   render that started that long ago. both are in memory only and write nothing:
   they exist so the refusal line and the countdown can be seen on demand without
   waiting for a real render to misbehave. */
const DIAG_STUB = /[?&]stub=1/.test(String(location.search || ''));
const DIAG_RUNNING = Number((String(location.search || '').match(/[?&]running=(\d+)/) || [])[1] || 0);
function applyRenderDiagnostic() {
  const m = String(location.hash || '').match(/day\/(\d+)/);
  const n = m ? Number(m[1]) : 0;
  if (!n) return;
  const id = dayDocId(n);
  if (DIAG_STUB) {
    const row = { dayId: id, day: n, version: 900, status: 'done', durationSec: 5, videoUrl: 'media/day-06/v12-1700837a.mp4', posterUrl: '', renderedAt: new Date().toISOString() };
    const refused = renderStubReason(row);
    state.renders[id] = Object.assign({}, row, { status: 'failed', error: refused, videoUrl: '', posterUrl: '', durationSec: null, requestedAt: { toMillis: () => Date.now() - 120000 } });
    logPush('noop', 'اختبار', 'صف ٥ ثواني محقون للتجربة — مش جاي من الشيت');
  }
  if (DIAG_RUNNING > 0) {
    state.renders[id] = Object.assign({}, state.renders[id], { dayId: id, day: n, status: 'running', version: 901, progress: 30, requestedAt: { toMillis: () => Date.now() - DIAG_RUNNING * 1000 } });
    logPush('noop', 'اختبار', 'رندر شغال محقون للتجربة — بدأ قبل ' + DIAG_RUNNING + ' ثانية');
  }
  paintRender(n);
}

async function loadFirestore(quiet = false) {
  const user = state.user;
  if (!user || needsPasswordChange) return;
  if (state.loading) return;   /* one attempt at a time: a hung read used to stack */
  state.loading = true;
  const pill = $('#syncPill');
  const notice = $('#dataNotice');
  let slowTimer = null, ceilingTimer = null, settled = false;
  const stopTimers = () => {
    settled = true; state.loading = false;
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    if (ceilingTimer) { clearTimeout(ceilingTimer); ceilingTimer = null; }
  };
  if (!quiet) {
    notice.hidden = false;
    notice.textContent = LANG === 'en' ? 'Loading dashboard data…' : 'بنحمّل بيانات اللوحة…';
    pill.className = 'pill pill-warn'; pill.textContent = LANG === 'en' ? 'Connecting' : 'جاري الاتصال';
    slowTimer = setTimeout(() => {
      if (settled || state.user !== user) return;
      notice.hidden = false;
      notice.innerHTML = (LANG === 'en'
        ? 'This is taking longer than it should. Still waiting for the database… '
        : 'القراءة بتاخد وقت أطول من العادي، لسه بستنى قاعدة البيانات… ') + connectRetryBtn();
    }, LOAD_SLOW_MS);
  }
  try {
    const ceiling = new Promise((_res, rej) => { ceilingTimer = setTimeout(() => rej(new Error('connect-ceiling')), LOAD_CEILING_MS); });
    const reads = (async () => {
      const slow = slowTestMs();
      if (slow) await new Promise(r => setTimeout(r, slow));
      return Promise.all([
        state.db.collection('days').orderBy('day').get({source:'server'}),
        state.db.collection('snapshots').orderBy('ts').get({source:'server'}),
        state.db.doc('settings/dashboard').get({source:'server'})
      ]);
    })();
    const [days, snaps, meta] = await Promise.race([reads, ceiling]);
    stopTimers();
    if (state.user !== user) return;
    if (days.empty && !meta.exists && await migratePrivateSeed(state.db)) {
      if (state.user === user) return loadFirestore();
      return;
    }
    if (days.empty || !meta.exists) throw new Error('Dashboard data not seeded');
    /* the picture of a day lives in its own document beside it, days/<day>__poster,
       and a backup beside that. both carry `day`, so orderBy('day') returns them and
       the plan drew them as days: every day with a picture appeared twice, and the
       copy - which holds no cover - drew as an empty card. only real day documents
       become days. */
    /* a read that comes back short is not a plan: Firestore answers with a partial
       result when its daily quota runs out, and painting that drew a page where
       nothing was published. a short read is treated as a failed read. */
    const dayDocs = days.docs.filter(x => String(x.id).indexOf('__') === -1);
    if (dayDocs.length < 20) throw new Error('partial read: ' + dayDocs.length + ' day documents');
    state.days = dayDocs.map(x => x.data());
    /* the poster documents ride along in the same read: days/<day>__poster carries a
       `day` field, so orderBy('day') returns it beside its day. keeping them here is
       what stops one extra document read per card on every load - thirty reads a
       cold load, which is what spent the daily allowance. */
    state.posters = {};
    days.docs.forEach(x => {
      const id = String(x.id);
      if (id.indexOf('__poster') < 0) return;
      const base = id.replace(/__poster.*$/, '');
      const data = String((x.data() || {}).data || '');
      if (/^data:image\//.test(data)) state.posters[base] = data;
      else { const u = String((x.data() || {}).url || ''); if (u) { state.posterFiles = state.posterFiles || {}; state.posterFiles[base] = u; } }
      state.postersSawList = true;
    });
    /* the light copy of the picture rides on the same document, and the card reads it
       from the day: without this the board had a thumbnail stored and no way to see
       it, which is why every card fell back to a box */
    const posterMeta = {};
    days.docs.forEach(x => {
      const id = String(x.id);
      if (id.indexOf('__poster') < 0) return;
      const dd = x.data() || {};
      const tu = String(dd.thumbUrl || ''), td = String(dd.thumbData || '');
      if (tu || /^data:image\//.test(td)) posterMeta[id.replace(/__poster.*$/, '')] = { thumbUrl: tu, thumbData: /^data:image\//.test(td) ? td : '' };
    });
    state.days.forEach(d => {
      const m = posterMeta['day-' + String(d.day).padStart(2, '0')];
      if (!m) return;
      if (m.thumbUrl) d.thumbUrl = m.thumbUrl;
      if (m.thumbData) d.thumbData = m.thumbData;
    });
    state.snaps = snaps.docs.map(x => x.data());
    /* the readings file and the period fit are extras. neither may decide whether
       the dashboard is writable: when one of them threw, the whole boot fell into
       read-only mode while he was signed in, and every save was refused with «مش
       متصل» - which is the shape of "I saved it and nothing happened". */
    try { await mergeReadingsFile(); } catch (e) { logPush('fail', 'ملف القراءات', errText(e)); }
    try { fitPeriod(); } catch (e) { logPush('fail', 'الفترة', errText(e)); }
    state.weeks = meta.get('weeks') || []; state.notes = meta.get('notes') || []; state.intro = meta.get('intro') || null;
    const waitCard = document.getElementById('waitCard'); if (waitCard) waitCard.remove();
    state.live = true; state.ready = true; notice.hidden = true; watchRenders();
    loadPublishRequests();
    loadLogos().then(ok => { if (ok && /^#\/day\//.test(location.hash || '')) route(); });
    loadPoses().then(ok => { if (ok && /^#\/day\//.test(location.hash || '')) route(); });
    loadFrames(Number((location.hash || '').match(/^#\/day\/(\d+)/)?.[1]) || 0).catch(() => {});
    refreshRenderState();
    /* no request storm: nothing is polled while nothing is rendering. while a
       request for the open day is queued or running, one document is read every
       twenty seconds - the render's own document, which carries status and
       percentage together - and the reads stop by themselves the moment it
       finishes or fails. an idle page makes no reads from here at all. */
    setInterval(() => {
      const mm = (location.hash || '').match(/^#\/day\/(\d+)/);
      if (!mm || !state.live || !state.db) return;
      const did = dayDocId(Number(mm[1]));
      const rr = state.renders[did] || {};
      if (rr.status !== 'queued' && rr.status !== 'running') return;
      state.db.collection('renders').doc(did).get({ source: 'server' }).then(sn => {
        if (!sn || !sn.exists) return;
        const data = sn.data() || {};
        const prev = state.renders[did] || {};
        if (prev.status === data.status && prev.progress === data.progress) return;
        state.renders[did] = Object.assign({}, data);
        if (data.status === 'done' && data.videoUrl) { try { applyRender(data); } catch (e) {} }
        try { paintRender(Number(mm[1])); } catch (e) {}
      }).catch(() => {});
    }, 20000);
    setInterval(() => {
      const eta = document.getElementById('rEta');
      const el = document.getElementById('rElapsed');
      const start = Number((eta && eta.dataset.start) || (el && el.dataset.start) || 0);
      if (!start) return;
      const sec = Math.max(0, Math.round((Date.now() - start) / 1000));
      if (eta) { const est = Number(eta.dataset.est) || 0; eta.textContent = fmtRemain(RENDER_TOTAL - Math.max(sec, est)); }
      if (el) el.textContent = LANG === 'en' ? 'Elapsed ' + sec + 's' : 'عدّى ' + perfNum(sec) + ' ثانية';
    }, 1000);
    pill.className = 'pill pill-on'; pill.textContent = T('online');
    renderAll(); route();
    try { applyRenderDiagnostic(); } catch (_diag) {}
  } catch (e) {
    if (slowTimer) { clearTimeout(slowTimer); slowTimer = null; }
    if (ceilingTimer) { clearTimeout(ceilingTimer); ceilingTimer = null; }
    state.loading = false;
    if (state.user !== user) return;
    pill.textContent = LANG === 'en' ? 'Not connected' : 'مش متصل';
    /* say why in the log, in his own language: a read-only page with no reason in
       it is the thing that made a whole evening look like the page ignoring him */
    try { logPush('fail', 'الاتصال بقاعدة البيانات', errText(e)); } catch (_e) {}
    if (quiet) return;
    /* the static data.json carries no statuses and no covers. painting it as the
       plan is what showed «٠ تم النشر» and a card with no poster for a moment:
       a state that does not exist. a read that failed says so instead, and asks
       to be retried - it never stands in for the database. */
    try {
      if (state.user !== user) return;
      state.ready = true;
      notice.hidden = false;
      /* this message carries a button, so it is written as markup: with textContent
         the retry arrived on screen as the word "button" and a wall of attributes,
         and there was nothing to press. a wait that hit the ceiling says that it
         stopped waiting, not that the database refused. */
      const timedOut = String((e && e.message) || '') === 'connect-ceiling';
      notice.innerHTML = (timedOut
        ? (LANG === 'en'
          ? 'The database did not answer in 45 seconds, so I stopped waiting. Nothing has changed in the data. '
          : 'قاعدة البيانات ماردّتش في ٤٥ ثانية، فبطلت أستنى. البيانات ما اتغيرتش. ')
        : (LANG === 'en'
          ? 'The database could not be read just now, so the plan is not shown. Nothing has changed in the data. '
          : 'مش قادر أقرا قاعدة البيانات دلوقتي، فمش هعرض الخطة. البيانات نفسها ما اتغيرتش. '))
        + connectRetryBtn();
      /* the waiting card sits right under the notice, outside the tab panels: put
         inside them it landed in a panel he was not looking at and the page stayed
         blank under the notice. it is taken away again the moment data arrives. */
      if (!state.days.length) {
        const stale = document.getElementById('waitCard'); if (stale) stale.remove();
        const card = document.createElement('div');
        card.id = 'waitCard'; card.className = 'glass col'; card.style.marginTop = '12px';
        card.innerHTML = '<p class="muted">'
          + (LANG === 'en'
            ? 'Waiting for the database. Nothing is broken: press Try again above when the connection is back.'
            : 'مستني قاعدة البيانات. مفيش حاجة بايظة — دوس «حاول تاني» فوق لما الاتصال يرجع.')
          + '</p>';
        if (notice && notice.parentElement) notice.parentElement.insertBefore(card, notice.nextSibling);
      }
      setTimeout(function () { if (state.user === user && !state.live) loadFirestore(true); }, 3000);
    } catch (_err) {
      if (state.user !== user) return;
      if (await mergeReadingsFile()) {
        fitPeriod();
        state.ready = true; state.live = false;
        notice.hidden = false;
        notice.textContent = LANG === 'en' ? 'Numbers are coming from the readings file. Saving is unavailable right now.' : 'الأرقام من ملف القراءات. الحفظ مش متاح دلوقتي.';
        renderAll(); route();
        return;
      }
      notice.textContent = LANG === 'en' ? 'Signed in. Private dashboard data is not available yet.' : 'سجّلت الدخول. بيانات اللوحة الخاصة لسه مش متاحة.';
    }
  }
}

/* ---------- routing ---------- */
function routeKey(key) { try { return decodeURIComponent(key); } catch { return key; } }
function route() {
  if (!state.ready) return;
  const h = location.hash.replace(/^#\/?/, '');
  let m;
  if ((m = h.match(/^day\/(\d+)$/))) { showTab('plan'); renderDay(Number(m[1])); return; }
  if ((m = h.match(/^video\/([^/]+)(?:\/([a-z]+))?$/))) { showTab('detail'); renderVideoDrill(routeKey(m[1]), m[2] || null); return; }
  if ((m = h.match(/^followers\/([a-z]+)$/))) { showTab('compare'); renderFollowerDrill(m[1]); return; }
  if (h === 'compare' || h === 'plan' || h === 'detail' || h === 'log') showTab(h);
  else showTab('detail');
}
function showTab(name) {
  $$('.tab').forEach(t => t.classList.toggle('active', t.dataset.tab === name));
  $$('.tab-panel').forEach(p => p.classList.toggle('active', p.id === 'tab-' + name));
  if (name === 'detail' && !/^#\/?(video|followers)\//.test(location.hash)) { $('#detailMain').hidden = false; $('#detailDrill').hidden = true; }
  if (name === 'compare' && !/^#\/?followers\//.test(location.hash)) { $('#compareMain').hidden = false; $('#compareDrill').hidden = true; }
  if (name === 'plan' && !/^#\/?day\//.test(location.hash)) { $('#planMain').hidden = false; $('#dayDetail').hidden = true; }
  if (name === 'log') renderLog();
}
function renderAll() {
  if (!state.ready) return;
  renderDetail(); renderCompare(); renderPlan();
  setTimeout(paintAllPosters, 0);
  const h = location.hash.replace(/^#\/?/, '');
  let m;
  if ((m = h.match(/^day\/(\d+)$/))) renderDay(Number(m[1]));
  else if ((m = h.match(/^video\/([^/]+)(?:\/([a-z]+))?$/))) renderVideoDrill(routeKey(m[1]), m[2] || null);
  else if ((m = h.match(/^followers\/([a-z]+)$/))) renderFollowerDrill(m[1]);
}

/* ---------- shared data helpers ---------- */
function latestSnap() { return state.snaps[state.snaps.length - 1] || {}; }
function firstSnap() { return state.snaps[0] || {}; }
function latestVideoId() {
  const pub = (state.days || []).filter(d => isPublished(d))
    .map(d => ({ id: 'day' + d.day, at: d.publishedAt?.toMillis?.() || publishAt(d) || (typeof d.date === 'string' ? Date.parse(d.date + 'T22:00:00+02:00') : NaN) }))
    .filter(x => Number.isFinite(x.at)).sort((a, b) => b.at - a.at);
  if (pub.length) return pub[0].id;
  const last = state.snaps[state.snaps.length - 1];
  const vids = (last?.videos || []).filter(v => v.id !== 'welcome');
  return vids.length ? vids[vids.length - 1].id : '';
}
function latestVideoStart() {
  const id = latestVideoId();
  if (!id) return NaN;
  const d = (state.days || []).find(x => 'day' + x.day === id);
  if (d) { const at = d.publishedAt?.toMillis?.() || publishAt(d); if (Number.isFinite(at)) return at; }
  const first = state.snaps.find(s => (s.videos || []).some(v => v.id === id));
  return first ? perfDate(first).getTime() : NaN;
}
function monthEndKey(k) { const [y, m] = k.split('-').map(Number); return new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10); }
function rangeBounds(mode, custom) {
  const today = perfDayKey(new Date());
  const shift = (k, n) => { const dd = new Date(k + 'T12:00:00Z'); dd.setUTCDate(dd.getUTCDate() + n); return dd.toISOString().slice(0, 10); };
  if (mode === 'all') return { from: '0000-01-01', to: '9999-12-31' };
  if (mode === 'today') return { from: today, to: today };
  if (mode === 'yesterday') { const y = shift(today, -1); return { from: y, to: y }; }
  if (mode === 'week') return { from: shift(today, -6), to: today };
  if (mode === 'month30') return { from: shift(today, -29), to: today };
  if (mode === 'month') return { from: today.slice(0, 8) + '01', to: monthEndKey(today) };
  if (mode === 'custom') { const c = custom || {}; return { from: c.from || today, to: c.to || today }; }
  return { from: today, to: today };
}
function snapDate(s) { return s.ts && s.ts.toDate ? s.ts.toDate() : new Date(s.ts || 0); }
function inRange(s) {
  if (state.period === 'video') { const at = latestVideoStart(); return Number.isFinite(at) ? snapDate(s).getTime() >= at : true; }
  const r = rangeBounds(state.period, state.custom);
  const k = perfDayKey(snapDate(s));
  return k >= r.from && k <= r.to;
}
function snapsRange() { return state.snaps.filter(inRange); }
function shownPlatforms() { return PLATFORMS.filter(p => state.platforms.has(p.key)); }
function sumViews(snap, pk) { return (snap.videos || []).reduce((a, v) => a + ((((v.platforms || {})[pk]) || {}).views || 0), 0); }
function sumField(snap, pk, field) { return (snap.videos || []).reduce((a, v) => a + ((((v.platforms || {})[pk]) || {})[field] || 0), 0); }

/* Performance: observed readings and a paginated video library. */
const perf = {period:'video', from:'', to:'', video:'', chartPlatform:'', libraryPlatform:'youtube', search:'', sort:'newest', ascending:false, page:0, size:10};
const PERF_WORDS = {
  ar:{trend:'حركة المشاهدات', trendSub:'اختار الفيديو والمنصة والفترة', library:'مكتبة الفيديوهات', librarySub:'كل صف يفتح تفاصيل الفيديو', allVideos:'كل الفيديوهات', allPlatforms:'كل المنصات', search:'ابحث باسم الفيديو', lastViews:'مشاهدة في آخر قراءة متاحة', changeViews:'تغيّر المشاهدات', dateRead:'وقت القراءة', inPage:'في الصفحة', prev:'السابق', next:'التالي', page:'عرض', from:'من', empty:'مفيش قراءات في الفترة دي', notFound:'مفيش فيديو مطابق للبحث', unknown:'شرطة تعني إن الرقم مش متاح، مش صفر.', recorded:'بنعرض القراءات المسجلة بس. المشاهدات إجمالي تراكمي، مش عدد أشخاص مختلفين.', daily:'للفترات الطويلة بنعرض آخر قراءة في كل يوم بتوقيت القاهرة.', coverage:'لما تختار كل الفيديوهات، الإجمالي بيشمل الفيديوهات اللي ليها قراءات في كل نقطة.', readable:'عرض القراءات بالأرقام', commonInterval:'بنحسب التغيّر بين أول وآخر قراءة للفيديو في الفترة المختارة.', last:'آخر قراءة', browse:'اختار الفيديو', metricSort:'الترتيب', sortedDesc:'تنازلي', sortedAsc:'تصاعدي', noVideos:'مفيش فيديوهات لها قراءات للفترة دي.', sortTitle:'اسم الفيديو', sortViews:'المشاهدات', sortLikes:'الإعجابات', sortComments:'التعليقات', sortDelta:'تغيّر المشاهدات', sortShares:'المشاركات', latestVideo:'آخر فيديو', sortNewest:'الأحدث أولاً', totalViews:'إجمالي المشاهدات', noReading:'لسه مفيش قراءة', platforms:'المنصات'},
  en:{trend:'Views over time', trendSub:'Choose a video, platform and period', library:'Video library', librarySub:'Open any row for video details', allVideos:'All videos', allPlatforms:'All platforms', search:'Search videos', lastViews:'views at latest available reading', changeViews:'Change in views', dateRead:'Reading time', inPage:'per page', prev:'Previous', next:'Next', page:'Showing', from:'of', empty:'No readings in this period', notFound:'No videos match your search', unknown:'A dash means the figure is unavailable, not zero.', recorded:'Only recorded readings are shown. Views are cumulative, not unique viewers.', daily:'For longer periods, the chart uses the last reading of each Cairo day.', coverage:'All-video totals include only videos with readings at each point.', readable:'Show readings as numbers', commonInterval:'Change is measured between the first and last reading for each video in the selected period.', last:'Latest reading', browse:'Choose a video', metricSort:'Sort by', sortedDesc:'Descending', sortedAsc:'Ascending', noVideos:'No videos have readings in this period.', sortTitle:'Video name', sortViews:'Views', sortLikes:'Likes', sortComments:'Comments', sortDelta:'Change in views', sortShares:'Shares', latestVideo:'Latest video', sortNewest:'Newest first', totalViews:'Total views', noReading:'No reading yet', platforms:'Platforms'}
};
const P = k => (PERF_WORDS[LANG] || PERF_WORDS.ar)[k];
const perfMetricKeys = ['views','likes','comments','shares'];
const perfDayFmt = new Intl.DateTimeFormat('en-CA',{timeZone:'Africa/Cairo',year:'numeric',month:'2-digit',day:'2-digit'});
function perfDate(s) { return s?.ts?.toDate?.() || new Date(s?.ts || NaN); }
function perfDay(d) { return Object.fromEntries(perfDayFmt.formatToParts(d).map(t=>[t.type,t.value])); }
function perfDayKey(d) { const {year,month,day}=perfDay(d);return `${year}-${month}-${day}`; }
function perfRange() {
  const reads = state.snaps.filter(s => Number.isFinite(+perfDate(s))).slice().sort((a, b) => perfDate(a) - perfDate(b));
  if (perf.period === 'all') return reads;
  if (perf.period === 'video') {
    const at = latestVideoStart();
    return Number.isFinite(at) ? reads.filter(s => perfDate(s).getTime() >= at) : reads;
  }
  const r = rangeBounds(perf.period, { from: perf.from, to: perf.to });
  return reads.filter(s => { const k = perfDayKey(perfDate(s)); return k >= r.from && k <= r.to; });
}
function perfLabel(s, withDate=false) {
  const opts = withDate ? {day:'numeric',month:'short',hour:'2-digit',minute:'2-digit',hour12:false} : {hour:'2-digit',minute:'2-digit',hour12:false};
  try{return new Intl.DateTimeFormat(LANG==='en'?'en-GB':'ar-EG',{timeZone:'Africa/Cairo',...opts}).format(perfDate(s));}catch{return '–';}
}
const perfNum=(n)=>Number.isFinite(n)?new Intl.NumberFormat(LANG==='en'?'en-GB':'ar-EG').format(n):'–';
const perfDelta=n=>Number.isFinite(n)?`${n>0?'+':n<0?'−':''}${perfNum(Math.abs(n))}`:'–';
const perfAvail=m=>perfMetricKeys.some(k=>Number.isFinite(m?.[k]));
function perfPlatforms(type, current, all) {
  const buttons = all ? [{key:'',label:P('allPlatforms'),color:'var(--gold)'},...PLATFORMS] : PLATFORMS;
  return buttons.map(p=>{const label=p.key?pLabel(p):p.label;return `<button class="perf-chip ${current===p.key?'on':''}" type="button" data-perf-${type}="${p.key}" aria-pressed="${current===p.key}" title="${esc(label)}" aria-label="${esc(label)}">${p.key?pIcon(p,19):esc(label)}${p.key&&current===p.key?`<span>${esc(label)}</span>`:''}</button>`;}).join('');
}
function perfRows(reads) {
  const index = new Map();
  const ensure = (id, label, day) => {
    if (!index.has(id)) index.set(id, { id, label: label || id, day: day || null, publishedAt: null, platforms: {}, first: {}, readings: 0, latest: null });
    const r = index.get(id);
    if (label) r.label = label;
    if (day) r.day = day;
    return r;
  };
  for (const d of state.days || []) {
    if (!isPublished(d)) continue;
    const r = ensure('day' + d.day, d.title, d.day);
    const at = d.publishedAt?.toMillis?.() || publishAt(d) || (typeof d.date === 'string' ? Date.parse(d.date + 'T22:00:00+02:00') : null);
    if (Number.isFinite(at)) r.publishedAt = at;
  }
  for (const snap of reads) for (const v of snap.videos || []) {
    if (!v?.id) continue;
    const r = ensure(v.id, v.label, v.day);
    r.latest = snap;
    let counted = false;
    for (const p of PLATFORMS) {
      const m = v.platforms?.[p.key];
      if (!perfAvail(m)) continue;
      r.platforms[p.key] = m;
      if (Number.isFinite(m.views)) { if (r.first[p.key] == null) r.first[p.key] = m.views; counted = true; }
    }
    if (counted) r.readings++;
  }
  return [...index.values()].map(r => {
    const sum = k => PLATFORMS.reduce((a, p) => a + (Number.isFinite(r.platforms[p.key]?.[k]) ? r.platforms[p.key][k] : 0), 0);
    const firstSum = PLATFORMS.reduce((a, p) => a + (Number.isFinite(r.first[p.key]) ? r.first[p.key] : 0), 0);
    const hasViews = PLATFORMS.some(p => Number.isFinite(r.platforms[p.key]?.views));
    const views = sum('views');
    return { ...r, views, likes: sum('likes'), comments: sum('comments'), shares: sum('shares'), hasViews, delta: r.readings > 1 && hasViews ? views - firstSum : null };
  });
}
function perfTitle(v) {
  if (v.day) return LANG==='en' ? `Day ${v.day}` : 'اليوم '+perfNum(v.day);
  return v.id==='welcome' ? (LANG==='en'?'Channel intro':'فيديو التعريف') : '';
}
function renderPerfTable() {
  const target = $('#perfResults'); if(!target)return;
  const rows=perfRows(state.snaps), query=perf.search.trim().toLocaleLowerCase();
  const filtered=rows.filter(v=>!query || `${v.label} ${perfTitle(v)} ${v.day || ''}`.toLocaleLowerCase().includes(query));
  const key=perf.sort, dir=perf.ascending?1:-1, val=(v,k)=>k==='delta'?v.delta:v[k];
  filtered.sort((a,b)=>{
    if(key==='title')return dir*a.label.localeCompare(b.label,LANG);
    if(key==='newest')return ((b.publishedAt||0)-(a.publishedAt||0)) || ((b.day||0)-(a.day||0)) || a.label.localeCompare(b.label,LANG);
    const x=val(a,key),y=val(b,key);
    if(!Number.isFinite(x)||!Number.isFinite(y))return (Number.isFinite(y)?1:0)-(Number.isFinite(x)?1:0) || a.label.localeCompare(b.label,LANG);
    return dir*(x-y) || a.label.localeCompare(b.label,LANG);
  });
  const max=Math.max(0,Math.ceil(filtered.length/perf.size)-1);perf.page=Math.max(0,Math.min(max,perf.page));
  const start=perf.page*perf.size, batch=filtered.slice(start,start+perf.size);
  const dateFmt=new Intl.DateTimeFormat(LANG==='en'?'en-GB':'ar-EG',{timeZone:'Africa/Cairo',day:'numeric',month:'short'});
  const head=`<tr><th scope="col"><button type="button" data-perf-sort="title" class="${key==='title'?'chosen':''}">${P('sortTitle')}${key==='title'?(perf.ascending?' ↑':' ↓'):''}</button></th>
    ${PLATFORMS.map(p=>`<th scope="col" class="perf-pl-head">${pIcon(p,15)}<span class="perf-pl-name">${esc(pLabel(p))}</span></th>`).join('')}
    <th scope="col"><button type="button" data-perf-sort="views" class="${key==='views'?'chosen':''}">${P('totalViews')}${key==='views'?(perf.ascending?' ↑':' ↓'):''}</button></th></tr>`;
  target.innerHTML=batch.length?`<table class="perf-table">
    <thead>${head}</thead>
    <tbody>${batch.map(r=>{
      const meta=[perfTitle(r), r.publishedAt?dateFmt.format(new Date(r.publishedAt)):'', r.latest?perfLabel(r.latest,true):P('noReading')].filter(Boolean).map(esc).join(' · ');
      return `<tr>
      <th scope="row"><a class="perf-video-link" href="#/video/${encodeURIComponent(r.id)}">${esc(r.label)} <span aria-hidden="true">${LANG==='en'?'›':'‹'}</span></a><small>${meta}</small></th>
      ${PLATFORMS.map(p=>{const m=r.platforms[p.key]; const v=m&&Number.isFinite(m.views)?m.views:null; return `<td class="${v==null?'perf-na':''}"><span class="perf-mobile-label">${esc(pLabel(p))}</span><bdi dir="ltr">${v==null?'–':perfNum(v)}</bdi></td>`;}).join('')}
      <td><span class="perf-mobile-label">${P('totalViews')}</span><bdi class="perf-total" dir="ltr">${r.hasViews?perfNum(r.views):'–'}</bdi></td>
    </tr>`;}).join('')}</tbody></table>`:`<p class="perf-empty">${P(query?'notFound':'noVideos')}</p>`;
  $('#perfPageInfo').textContent=filtered.length?`${P('page')} ${perfNum(start+1)}–${perfNum(start+batch.length)} ${P('from')} ${perfNum(filtered.length)}`:perfNum(0);
  $('#perfPrev').disabled=perf.page===0;$('#perfNext').disabled=perf.page>=max;
  /* a disabled button says why, in his language, on the button itself */
  $('#perfPrev').title = perf.page===0 ? (LANG==='en'?'No earlier page — you are on the first one':'مفيش صفحة قبل دي — إنت في أول صفحة') : '';
  $('#perfNext').title = perf.page>=max ? (LANG==='en'?'No later page — this is the last one':'مفيش صفحة بعد دي — دي آخر صفحة') : '';
  $('#perfSortMobile').value=perf.sort;
  $('#perfSortDirection').textContent=perf.ascending?'↑':'↓';$('#perfSortDirection').title=P(perf.ascending?'sortedAsc':'sortedDesc');
  $('#perfSortDirection').setAttribute('aria-label',P(perf.ascending?'sortedAsc':'sortedDesc'));
}
function renderDetail() {
  if (perf.period === 'video' && !perf.video) perf.video = latestVideoId();
  const rawReads=perfRange(), all=latestSnap();
  const reads=[...new Map(rawReads.filter(s=>Number.isFinite(perfDate(s).getTime())).map(s=>[perfDate(s).getTime(),s])).values()].sort((a,b)=>perfDate(a)-perfDate(b));
  const dateCount=new Set(reads.map(s=>perfDayKey(perfDate(s)))).size;
  const daily=perf.period!=='today'&&dateCount>1;
  const chartReads=daily?[...new Map(reads.map(s=>[perfDayKey(perfDate(s)),s])).values()]:reads;
  const picked=perfRows(reads).sort((a,b)=>(a.day??0)-(b.day??0)||a.label.localeCompare(b.label,LANG));
  if(perf.video&&!picked.some(v=>v.id===perf.video))perf.video='';
  const shown=perf.chartPlatform?PLATFORMS.filter(p=>p.key===perf.chartPlatform):PLATFORMS;
  const data=shown.map(p=>({p,values:chartReads.map(s=>{
    const videos=perf.video?(s.videos||[]).filter(v=>v.id===perf.video):(s.videos||[]);
    const known=videos.map(v=>v.platforms?.[p.key]?.views).filter(Number.isFinite);
    return known.length?known.reduce((a,b)=>a+b,0):null;
  })}));
  const available=data.filter(d=>d.values.some(Number.isFinite));
  const labels=chartReads.map(s=>daily?new Intl.DateTimeFormat(LANG==='en'?'en-GB':'ar-EG',{timeZone:'Africa/Cairo',day:'numeric',month:'short'}).format(perfDate(s)):perfLabel(s));
  const kpis=PLATFORMS.map(p=>`<button class="kpi-card drillable perf-kpi" data-drill="followers:${p.key}" type="button" aria-label="${esc(`${pLabel(p)} · ${T('followers')}`)}"><span class="perf-icon">${pIcon(p,19)}</span><span><strong>${perfNum(all.followers?.[p.key])}</strong><span class="kpi-sub">${pLabel(p)} · ${T('followers')}</span></span></button>`).join('');
  const legend=available.map(({p,values})=>{const idx=values.findLastIndex(Number.isFinite);return `<span title="${esc(perfLabel(chartReads[idx],true))}">${pIcon(p,14)} ${pLabel(p)} <strong>${perfNum(values[idx])}</strong></span>`;}).join('');
  const lastOnOne=available.length===1&&perf.chartPlatform?available[0].values.filter(Number.isFinite).at(-1):null;
  const selectors=`<label class="perf-field"><span>${P('browse')}</span><select id="perfVideo"><option value="">${P('allVideos')}</option>${picked.map(v=>`<option value="${esc(v.id)}" ${perf.video===v.id?'selected':''}>${esc(v.label)}</option>`).join('')}</select></label>`;
  const head=`<header class="page-head perf-head"><div><h1>${T('perf')}</h1><p class="muted small">${T('lastRead')}: ${all.ts?perfLabel(all,true):'–'}</p></div></header>`;
  const root=$('#detailMain');const chart=$('#perfChart');if(chart?._chart)chart._chart.destroy();
  root.innerHTML=head+`<div class="kpi-grid perf-kpis">${kpis}</div>
    <section class="glass perf-panel" aria-labelledby="perfTrendHeading"><div class="perf-heading"><div><h2 id="perfTrendHeading">${P('trend')}</h2><p class="muted small">${P('trendSub')}</p></div>
      <div class="perf-controls">${[['video',P('latestVideo')],['today',T('todayS')],['yesterday',LANG==='en'?'Yesterday':'امبارح'],['week',T('week7')],['month30',T('month30')],['month',LANG==='en'?'This month':'الشهر'],['all',T('allPeriod')]].map(([key,label])=>`<button type="button" class="perf-chip ${key===perf.period?'on':''}" data-perf-period="${key}" aria-pressed="${key===perf.period}">${label}</button>`).join('')}</div></div>
      <div class="range-row"><label class="muted small">${LANG==='en'?'From':'من'}</label><input type="date" class="time-in" data-perf-from value="${esc(perf.from||'')}"><label class="muted small">${LANG==='en'?'To':'إلى'}</label><input type="date" class="time-in" data-perf-to value="${esc(perf.to||'')}"></div>
      <div class="perf-trend-controls">${selectors}<div class="perf-controls">${perfPlatforms('chart-platform',perf.chartPlatform,true)}</div></div>
      ${available.length?`${lastOnOne!==null?`<p class="perf-readout"><strong>${perfNum(lastOnOne)}</strong><span>${P('lastViews')}</span></p>`:''}
        <div class="chart-wrap perf-chart-wrap"><canvas id="perfChart" role="img" aria-label="${P('trend')}"></canvas></div><div class="perf-legend">${legend}</div>
        <details class="perf-readings"><summary>${P('readable')}</summary><div class="perf-readings-list"><table class="perf-reading-table"><thead><tr><th>${P('dateRead')}</th>${available.map(d=>`<th>${pLabel(d.p)}</th>`).join('')}</tr></thead><tbody>${chartReads.map((snap,i)=>`<tr><td>${esc(perfLabel(snap,true))}</td>${available.map(d=>`<td>${perfNum(d.values[i])}</td>`).join('')}</tr>`).join('')}</tbody></table></div></details>`:`<p class="perf-empty">${P('empty')}</p>`}
      <p class="perf-note">${P('recorded')} ${!perf.video?P('coverage'):''} ${daily?P('daily'):''}</p>
    </section>
    <section class="glass perf-panel perf-library" aria-labelledby="perfLibraryHeading"><div class="perf-heading"><div><h2 id="perfLibraryHeading">${P('library')}</h2><p class="muted small">${P('librarySub')}</p></div><label class="perf-field perf-search"><span class="perf-visually-hidden">${P('search')}</span><input type="search" id="perfSearch" placeholder="${P('search')}" value="${esc(perf.search)}"></label></div>
      <div class="perf-trend-controls"><div class="perf-controls"><span class="perf-field"><span>${P('platforms')}</span><span class="perf-pl-note">${PLATFORMS.map(p=>pIcon(p,15)).join(' ')}</span></span></div><div class="perf-mobile-sort"><label class="perf-field"><span>${P('metricSort')}</span><select id="perfSortMobile">${[['newest','sortNewest'],['views','sortViews'],['likes','sortLikes'],['comments','sortComments'],['shares','sortShares'],['delta','sortDelta'],['title','sortTitle']].map(([k,v])=>`<option value="${k}" ${perf.sort===k?'selected':''}>${P(v)}</option>`).join('')}</select></label><button type="button" class="perf-chip" id="perfSortDirection"></button></div></div>
      <div id="perfResults"></div><div class="perf-pager"><span id="perfPageInfo" class="muted small" aria-live="polite"></span><div class="perf-controls"><label class="perf-field perf-page-size"><select id="perfPageSize" aria-label="${P('inPage')}">${[10,20,50].map(n=>`<option value="${n}" ${n===perf.size?'selected':''}>${perfNum(n)} ${P('inPage')}</option>`).join('')}</select></label><button type="button" class="perf-chip" id="perfPrev">${P('prev')}</button><button type="button" class="perf-chip" id="perfNext">${P('next')}</button></div></div>
      <p class="perf-note">${P('unknown')} ${P('commonInterval')}</p>
    </section><details class="glass perf-panel admin-tools"><summary>${LANG === 'en' ? 'Admin tools (not needed for normal use)' : 'أدوات إدارية (مش محتاجها في الاستخدام العادي)'}</summary>
      <div class="authrow" style="margin:8px 0 12px"><button type="button" class="btn btn-solid" data-selftest>${LANG === 'en' ? 'Run UI self test' : 'تشغيل اختبار الواجهة'}</button><span class="muted small">${LANG === 'en' ? 'Opens every screen and clicks every button with a mocked database' : 'بيفتح كل الشاشات ويدوس كل زرار مع قاعدة وهمية، وما بيغيّرش بيانات حقيقية. النتيجة بتتسجل كمان في تاب «السجل»'}</span></div>
      ${readingPanelHtml()}</details><div class="notes">${state.notes.map(n=>`<div class="note">${esc(n)}</div>`).join('')}</div>`;
  if(available.length)drawChart('perfChart',labels,available.map(({p,values})=>({label:pLabel(p),data:values,borderColor:p.color,backgroundColor:p.color+'20',pointRadius:chartReads.length>18?1.5:3.5,pointHoverRadius:5,borderWidth:2.5,tension:0,spanGaps:false,fill:available.length===1})),{performance:true,titles:chartReads.map(s=>perfLabel(s,true))});
  renderPerfTable();
}

$('#detailMain').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.dataset.perfPeriod){perf.period=b.dataset.perfPeriod;perf.periodTouched=true;perf.page=0;renderDetail();}
  else if('perfChartPlatform' in b.dataset){perf.chartPlatform=b.dataset.perfChartPlatform;renderDetail();}
  else if(b.dataset.perfLibraryPlatform){perf.libraryPlatform=b.dataset.perfLibraryPlatform;perf.page=0;renderDetail();}
  else if(b.dataset.perfSort){const key=b.dataset.perfSort;perf.ascending=perf.sort===key?!perf.ascending:key==='title';perf.sort=key;perf.page=0;renderPerfTable();$(`[data-perf-sort="${key}"]`)?.focus();}
  else if(b.id==='perfPrev'||b.id==='perfNext'){perf.page+=b.id==='perfPrev'?-1:1;renderPerfTable();}
  else if(b.id==='perfSortDirection'){perf.ascending=!perf.ascending;perf.page=0;renderPerfTable();}
});
$('#detailMain').addEventListener('input',e=>{if(e.target.id==='perfSearch'){perf.search=e.target.value;perf.page=0;renderPerfTable();}});
$('#detailMain').addEventListener('change',e=>{
  const el=e.target;
  if(el.id==='perfVideo'){perf.video=el.value;renderDetail();$('#perfVideo')?.focus();}
  else if(el.id==='perfPageSize'){perf.size=Number(el.value);perf.page=0;renderPerfTable();}
  else if(el.id==='perfSortMobile'){perf.sort=el.value;perf.ascending=el.value==='title';perf.page=0;renderPerfTable();}
});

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
      <div class="bar-top"><span class="bar-label">${pIcon(p)} ${pLabel(p)}</span><span class="bar-val">${ar(v)} <em>${pct(v, total)}%</em></span></div>
      <div class="bar-track"><div class="bar-fill" style="width:${pct(v, total)}%;background:${p.color}"></div></div>
    </div>`;
  }).join('');
  return `<section class="glass stat-card">
    <header class="stat-head"><div><h3>${title}</h3><p class="muted small">${sub}</p></div><div class="stat-icon">${icon}</div></header>
    <div class="stat-total"><span>${T('total')}</span><strong>${ar(total)}</strong></div>
    <div class="bars">${rows}</div>
  </section>`;
}

function renderCompare() {
  const totals = compareTotals();
  const shown = shownPlatforms();
  const metrics = [
    { k: 'views', t: T('viewsT'), s: T('viewsSub'), icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7S1 12 1 12Z"/><circle cx="12" cy="12" r="3"/></svg>' },
    { k: 'followers', t: T('followersT'), s: T('followersSub'), icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><circle cx="9" cy="8" r="3.2"/><path d="M2 20c0-3.3 3.1-5 7-5s7 1.7 7 5"/><circle cx="17.5" cy="9" r="2.4"/><path d="M17 15c2.8 0 5 1.3 5 4"/></svg>' },
    { k: 'likes', t: T('likesT'), s: T('likesSub'), icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="#f5c542"><path d="M12 21s-8-4.9-8-10.4A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8 3.6C20 16.1 12 21 12 21Z"/></svg>' },
    { k: 'comments', t: T('commentsT'), s: T('commentsSub'), icon: '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#f5c542" stroke-width="2"><path d="M21 12a8 8 0 0 1-11.6 7.1L4 21l1.9-5.4A8 8 0 1 1 21 12Z"/></svg>' }
  ];
  const active = state.metric === 'all' ? metrics : metrics.filter(m => m.k === state.metric);

  const table = `<section class="glass">
    <header class="stat-head"><div><h3>${T('compareTable')}</h3><p class="muted small">${T('allNums')}</p></div></header>
    <div class="table-wrap"><table class="ctable">
      <thead><tr><th>${T('platform')}</th><th>${T('views')}</th><th>${T('likes')}</th><th>${T('comments')}</th><th>${T('shares')}</th><th>${T('followers')}</th></tr></thead>
      <tbody>${shown.map(p => { const t = totals[p.key]; return `<tr class="drillable" data-drill="followers:${p.key}">
        <td class="pcell">${pIcon(p)} ${pLabel(p)}</td>
        <td>${ar(t.views)}</td><td>${ar(t.likes)}</td><td>${ar(t.comments)}</td><td>${ar(t.shares)}</td><td>${ar(t.followers)}</td></tr>`; }).join('')}
      </tbody></table></div>
  </section>`;

  $('#compareMain').innerHTML = `
    <div class="page-head"><div><h1>${T('plat')}</h1><p class="muted small">${LANG==='en'?'4 platforms · same identity':'٤ منصات · نفس الهوية'}</p></div></div>
    <div class="glass panel">
      <div class="panel-row"><span class="panel-label">${T('platform')}</span>
        <div class="chips">${PLATFORMS.map(p => `<button class="chip-btn ${state.platforms.has(p.key) ? 'on' : ''}" style="--pc:${p.color}" data-pfilter="${p.key}">${pIcon(p)} ${pLabel(p)}</button>`).join('')}
        <button class="chip-btn all ${state.platforms.size === PLATFORMS.length ? 'on' : ''}" data-pfilter="all">${T('compareAll')}</button></div>
      </div>
      <div class="panel-row"><span class="panel-label">${T('period')}</span>
        <div class="chips">${[['video', LANG === 'en' ? 'Latest video' : 'آخر فيديو'], ['today', T('todayS')], ['yesterday', LANG === 'en' ? 'Yesterday' : 'امبارح'], ['week', T('weekS')], ['month', LANG === 'en' ? 'This month' : 'الشهر'], ['all', LANG === 'en' ? 'All' : 'الكل']].map(x => { const [k, l] = x; return `<button class="chip-btn ${state.period === k ? 'on' : ''}" data-period="${k}">${l}</button>`; }).join('')}</div>
        <div class="range-row"><label class="muted small">${LANG === 'en' ? 'From' : 'من'}</label><input type="date" class="time-in" data-cmp-from value="${esc(state.custom.from || '')}"><label class="muted small">${LANG === 'en' ? 'To' : 'إلى'}</label><input type="date" class="time-in" data-cmp-to value="${esc(state.custom.to || '')}"></div>
      </div>
      <div class="panel-row"><span class="panel-label">${T('metric')}</span>
        <div class="chips">${[['all', T('all')], ['views', T('viewsT')], ['followers', T('followersT')], ['engagement', LANG==='en'?'Engagement':'التفاعل']].map(([k, l]) => `<button class="chip-btn ${state.metric === k ? 'on' : ''}" data-metric="${k}">${l}</button>`).join('')}</div>
      </div>
    </div>
    <div class="stats-grid">${active.map(m => barCard(m.t, m.s, m.k, m.icon, totals)).join('')}</div>
    ${table}`;
}

/* ---------- 3) خطة ٣٠ يوم ---------- */
function migrationPill() {
  if (!state.live) return '';
  /* the plan is thirty-two days. a day beyond them is a real record he keeps, but
     it is not a plan day: counting it read as "33 of 32", which is not a number a
     person should ever have to interpret. */
  /* the plan is the days the week lists hold. a fixed 32 said "30/32" once the
     weeks were set back to the thirty days he actually runs, and a number that
     does not add up is the thing he objected to. */
  const weekDays = new Set();
  (state.weeks || []).forEach(w => (w.days || []).forEach(x => weekDays.add(Number(x))));
  const planMax = weekDays.size || 32;
  const inPlan = d => !d.scratch && !d.extra && weekDays.size ? weekDays.has(Number(d.day)) : (!d.scratch && !d.extra && Number(d.day) >= 1 && Number(d.day) <= planMax);
  const plan = state.days.filter(inPlan);
  const extras = state.days.filter(d => !d.scratch).length - plan.length;
  const loaded = new Set(plan.map(d => d.day));
  const ok = loaded.size >= planMax;
  const n = perfNum(loaded.size);
  const total = LANG === 'en' ? String(planMax) : perfNum(planMax);
  const extraTxt = extras > 0 ? (LANG === 'en' ? ' + ' + extras + ' extra' : ' + ' + perfNum(extras) + ' إضافي') : '';
  return `<span class="pill ${ok ? 'pill-on' : 'pill-warn'}" title="${LANG === 'en' ? 'Plan day records loaded from the database' : 'مستندات أيام الخطة المحمّلة من قاعدة البيانات'}">${LANG === 'en' ? 'Plan days ' + n + '/' + total : 'أيام الخطة ' + n + '/' + total}${extraTxt}</span>`;
}
/* ---------- تاب السجل ---------- */
function logLevelLabel(l) {
  const en = LANG === 'en';
  if (l === 'error') return en ? 'Error' : 'خطأ';
  if (l === 'fail') return en ? 'Not applied' : 'ما اتنفذش';
  if (l === 'noop') return en ? 'No change' : 'مفيش تغيير';
  if (l === 'press') return en ? 'Press' : 'ضغطة';
  return en ? 'Applied' : 'اتنفذ';
}
function logLevelColor(l) {
  return l === 'error' ? '#ff5a5a' : l === 'fail' ? '#fb923c' : l === 'noop' ? '#f5c542' : l === 'press' ? '#8b93a7' : '#10b981';
}
async function logFetchRemote() {
  if (!(state.live && state.db)) return null;
  try {
    const snap = await state.db.collection('logs').orderBy('ts', 'desc').limit(120).get();
    const out = [];
    snap.forEach(doc => { const x = doc.data() || {}; out.push({ ts: x.ts, level: x.level || 'error', action: x.action || '', message: x.message || '', dayId: x.dayId || null }); });
    return out;
  } catch (e) { return null; }
}
async function clearLog() {
  const en = LANG === 'en';
  let remote = 0, remoteErr = '';
  if (state.live && state.db) {
    try {
      const snap = await state.db.collection('logs').limit(500).get();
      const batch = state.db.batch();
      let n = 0;
      snap.forEach(doc => { batch.delete(doc.ref); n += 1; });
      if (n) { await batch.commit(); remote = n; }
    } catch (e) { remoteErr = String((e && e.message) || e); }
  }
  logWrite([]);
  /* the old version wrote an «السجل اتمسح» line straight back into the log it had just emptied,
     so a press never produced an empty list and he pressed again. the outcome is reported to him
     directly instead of being filed as a new entry. */
  toast((en ? 'Log cleared — ' + remote + ' rows deleted' : 'السجل اتمسح — اتمسح ' + remote + ' سطر من قاعدة البيانات') +
        (remoteErr ? (en ? ' (older rows remain: ' : ' (القديم لسه موجود: ') + remoteErr + ')' : ''), 6000);
  renderLog();
}
async function renderLog() {
  const box = $('#logMain'); if (!box) return;
  const en = LANG === 'en';
  box.innerHTML = '<p class="muted small">' + (en ? 'Loading…' : 'بيحمّل…') + '</p>';
  const remote = await logFetchRemote();
  let rows = logRead().slice();
  if (remote && remote.length) {
    const seen = new Set(rows.map(r => String(r.ts) + '|' + String(r.action)));
    rows = rows.concat(remote.filter(r => !seen.has(String(r.ts) + '|' + String(r.action))));
    rows.sort((a, b) => String(b.ts || '').localeCompare(String(a.ts || '')));
  }
  const filter = state.logFilter || 'all';
  const logClearAsk = false;
  const isErr = r => r.level === 'error' || r.level === 'fail';
  const shown = rows.filter(r => filter === 'errors' ? isErr(r) : filter === 'press' ? r.level === 'press' : true);
  const chip = (k, label, n) => '<button type="button" class="btn ' + (filter === k ? 'btn-gold' : 'btn-ghost') + '" data-logf="' + k + '" style="padding:4px 12px;font-size:12px">' + label + ' (' + n + ')</button>';
  const src = remote ? (en ? 'database + this device' : 'قاعدة البيانات + الجهاز') : (en ? 'this device only' : 'الجهاز ده بس');
  const body = shown.length ? shown.slice(0, 200).map(r =>
    '<div class="logrow" style="display:flex;gap:10px;align-items:flex-start;padding:7px 10px;border-bottom:1px solid rgba(255,255,255,.07)">' +
      '<span style="flex:0 0 58px;font-size:11px;opacity:.6;direction:ltr">' + esc(String(r.ts || '').slice(11, 19)) + '</span>' +
      '<span style="flex:0 0 78px;font-size:11px;font-weight:700;color:' + logLevelColor(r.level) + '">' + esc(logLevelLabel(r.level)) + '</span>' +
      '<span style="flex:1;font-size:12px;word-break:break-word"><b>' + esc(r.action || '') + '</b>' + (r.message ? ' — ' + esc(r.message) : '') + '</span>' +
    '</div>').join('') : '<p class="muted small">' + (en ? 'Nothing logged yet.' : 'مفيش حاجة متسجلة لسه.') + '</p>';
  box.innerHTML =
    '<div class="card" style="padding:14px;min-width:0">' +
      '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:baseline;justify-content:space-between;min-width:0">' +
        '<div><b>' + (en ? 'Log' : 'السجل') + '</b> <span class="muted small">' + esc(src) + ' · v' + esc(APP_VERSION) + '</span></div>' +
      '</div>' +
      '<div style="display:flex;flex-direction:column;gap:8px;margin-top:10px;min-width:0">' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0;width:100%">' +
          '<button type="button" class="btn ' + (logClearAsk ? 'btn-solid' : 'btn-gold') + '" data-logclear="1" style="flex:0 0 auto;padding:7px 14px;font-size:12.5px">' + (logClearAsk ? (en ? 'Tap again to clear' : 'دوس تاني للمسح') : (en ? 'Clear log' : 'امسح السجل')) + '</button>' +
          '<button type="button" class="btn btn-ghost" data-logcopy="1" style="flex:0 0 auto;padding:7px 14px;font-size:12.5px">' + (en ? 'Copy' : 'انسخ') + '</button>' +
          '<button type="button" class="btn btn-ghost" data-logrefresh="1" style="flex:0 0 auto;padding:7px 14px;font-size:12.5px">' + (en ? 'Refresh' : 'تحديث') + '</button>' +
        '</div>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;align-items:center;min-width:0;width:100%">' +
          chip('all', en ? 'All' : 'الكل', rows.length) +
          chip('errors', en ? 'Errors' : 'أخطاء', rows.filter(isErr).length) +
          chip('press', en ? 'Presses' : 'ضغطات', rows.filter(r => r.level === 'press').length) +
        '</div>' +
      '</div>' +
      '<p class="muted small" style="margin:8px 0">' + (en ? 'Every press, every edit, and why an edit did not apply.' : 'كل ضغطة، وكل تعديل، وليه التعديل ما اتطبقش.') + '</p>' +
      '<div id="logList">' + body + '</div>' +
    '</div>';
  box.querySelectorAll('[data-logf]').forEach(b => b.addEventListener('click', () => { state.logFilter = b.dataset.logf; renderLog(); }));
  const rf = box.querySelector('[data-logrefresh]'); if (rf) rf.addEventListener('click', () => renderLog());
  const lc = box.querySelector('[data-logclear]'); if (lc) lc.addEventListener('click', async () => {
    await clearLog();
  });
  const cp = box.querySelector('[data-logcopy]'); if (cp) cp.addEventListener('click', () => {
    const txt = rows.map(r => r.ts + ' | ' + r.level + ' | ' + r.action + ' | ' + (r.message || '')).join('\n');
    navigator.clipboard.writeText(txt).then(() => toast(en ? 'Copied' : 'اتنسخ'), () => toast(T('copyFail')));
  });
}
function renderPlan() {
  const editableNow = d => state.live && !lockInfo(d).locked;
  const passes = d => { const f = state.statusFilter; if (!f.size) return true; for (const k of f) { if (k === 'editing') { if (editableNow(d)) return true; } else if (status3(d) === k) return true; } return false; };
  /* a scratch day is a day that exists to be tested on: it is not part of the plan,
     so it never draws a card, never joins the extras block and never counts in the
     pill. the day page still opens it by url, which is the whole point of it. */
  const planDays = state.days.filter(d => !d.scratch);
  const counts = { published: 0, approved: 0, pending: 0, editing: 0 };
  planDays.forEach(d => { counts[status3(d)]++; if (editableNow(d)) counts.editing++; });
  const shownDays = planDays.filter(passes);
  const fcounts = { published: 0, approved: 0, pending: 0, editing: 0 };
  shownDays.forEach(d => { fcounts[status3(d)]++; if (editableNow(d)) fcounts.editing++; });
  const filtered = state.statusFilter.size > 0;
  const normal = shownDays.filter(d => !d.extra);
  const extra = shownDays.filter(d => d.extra);

  /* a finished video belongs to the card he is working on, not only to the day
     page: the card opens into the poster, the version, the length and a player,
     and it re-renders when a new version lands. */
  const openVideos = state.openVideos || (state.openVideos = new Set());
  const cardVideo = d => {
    const id = dayDocId(d.day);
    const r = mediaRender(d.day) || {};
    const cur = state.renders[id] || {};
    const vid = r.videoUrl ? playableUrl(id, 'video', r.videoUrl, r.version) : (d.videoUrl || repoMedia(d.day).video || '');
    const pos = r.posterUrl ? playableUrl(id, 'poster', r.posterUrl, r.version) : (posterFor(d) || '');
    const v = Number(r.version) || 0;
    const dur = Number(r.durationSec) || 0;
    const running = cur.status === 'queued' || cur.status === 'running';
    const en = LANG === 'en';
    const meta = [
      v ? (en ? 'Version ' : 'نسخة ') + perfNum(v) : '',
      dur ? perfNum(Math.round(dur * 10) / 10) + (en ? ' sec' : ' ثانية') : '',
      running ? (en ? 'a new version is rendering' : 'فيه نسخة جديدة بتتجهز') : ''
    ].filter(Boolean).join(' · ');
    return `<div class="day-video"${openVideos.has(d.day) ? '' : ' hidden'}>
      ${pos && !vid ? `<div class="dv-poster"><img src="${esc(pos)}" alt="${en ? 'Cover' : 'الغلاف'}" loading="lazy" onerror="posterFallback(this)"></div>` : ''}
      ${vid ? (/^https?:\/\//i.test(vid) && !/\.(mp4|webm|m4v|mov)(\?|$)/i.test(vid)
        ? `<a class="vlink" href="${esc(vid)}" target="_blank" rel="noopener"><span class="vplay">▶</span><span>${en ? 'Watch the video' : 'شاهد الفيديو'}</span></a>`
        : `<video class="dv-video" controls playsinline preload="metadata"${pos ? ` poster="${esc(pos)}"` : ''} src="${esc(vid)}"></video>`)
        : `<p class="muted small">${en ? 'No finished video for this day yet' : 'مفيش فيديو خلص لليوم ده لسه'}</p>`}
      ${meta ? `<p class="muted small dv-meta">${esc(meta)}</p>` : ''}
    </div>`;
  };
  const card = d => {
    try { return cardInner(d); }
    catch (err) {
      logPush('error', 'كارت يوم ' + d.day, String((err && err.message) || err));
      return `<div class="day-cell"><button class="day-card glass" data-day="${d.day}">
        <div class="poster"><span class="day-num">${d.day}</span></div>
        <div class="day-meta"><h4>${esc(String(d.title || ''))}</h4><div class="day-sub">${esc(String(d.platform || ''))}</div></div>
        <div class="day-state-chips"><span class="status3">${(LANG === 'en' ? 'could not draw this card' : 'الكارت ده ما اترسمش')}</span></div>
      </button></div>`;
    }
  };
  /* the words that stand in for a picture. they are drawn under the picture and shown
     when there is none - or when the file is not there yet, which is the same thing
     to the person looking at the board */
  const cardWords = (d, label, cls) => `<strong style="font-size:13px;color:#fff;line-height:1.35">${esc(String(d.title || ''))}</strong>
      <span class="muted small" style="font-size:11px">${esc(String(d.platform || ''))}${d.date ? ' · ' + esc(String(dateLabel(d.date))) : ''}</span>
      <span class="status3 ${cls || ''}" style="margin:4px auto 0">${esc(String(label || ''))}</span>`;
  const cardPic = (d, label, cls) => {
    const thumb = String(d.thumbUrl || '');
    const data = String(d.thumbData || '');
    const raw = thumb ? (safeUrl(thumb) || thumb) : '';
    const src = raw ? raw + (raw.indexOf('?') >= 0 ? '&' : '?') + 'v=' + APP_VERSION : (/^data:image\//.test(data) ? data : '');
    const layer = (show) => `<div class="card-fallback" style="position:absolute;inset:0;display:${show ? 'flex' : 'none'};flex-direction:column;justify-content:center;gap:4px;padding:12px;text-align:center;background:#0d1526">${cardWords(d, label, cls)}</div>`;
    if (src) return layer(false) + `<img class="card-thumb" src="${esc(src)}" alt="" loading="lazy" decoding="async" onerror="this.parentNode.classList.add('picfail');this.remove()" style="width:100%;height:100%;object-fit:cover;display:block">`;
    /* a day that has a cover still draws it: the stored thumbnail is the light copy,
       and this is the fallback for a day whose thumbnail has not been written yet */
    if (posterFor(d)) return layer(false) + `<canvas data-poster-canvas="${d.day}" width="360" height="640" style="width:100%;height:100%;object-fit:cover;display:block"></canvas>`;
    return layer(true);
  };
  const cardInner = d => {
    const st = STATUS3[status3(d)];
    const rsCard = renderState(d.day);
    /* a version that finished is the day's state on the card: the status field is
       his own bookkeeping and the renderer never writes it */
    /* a day he has already published says "published". the version chip belongs to a
       day whose film is finished but which is not out yet, so it must not hide the
       state he asked to read on the card. */
    const stLabel = (rsCard.v && !isPublished(d)) ? ((LANG === 'en' ? 'Ready · v' : 'جاهز · نسخة ') + perfNum(rsCard.v)) : st.label;
    const p = PLATFORMS.find(x => x.label === d.platform) || null;
    const hook = (d.choices || {}).hook || d.hook || '';
    const lk = lockInfo(d);
    const closed = lk.locked || !state.live;
    /* «جاري التعديل» is off every card: it made a finished plan read like a page of drafts */
    const editChip = '';
    const pubTab = `<span class="pub-tab ${isPublished(d) ? 'ok' : 'no'}">${esc(stLabel)}</span>`;
    /* the other edge carries the day, so a card says which day it is without a word
       inside the picture */
    const dayTab = `<span class="pub-tab day-tab">${LANG === 'en' ? 'Day ' : 'يوم '}${perfNum(d.day)}</span>`;
    return `<div class="day-cell">
      <div class="day-wrap">
        <button class="day-card glass" data-day="${d.day}">
          <div class="poster">${cardPic(d, stLabel, rsCard.v && !isPublished(d) ? 'st-app' : st.cls)}${pubTab}${dayTab}</div>
        </button>
        <div class="day-line"><b>${perfNum(d.day)}</b> ${esc(d.title)} <span class="muted">· ${p ? pLabel(p) : esc(d.platform || '')} · ${dateLabel(d.date)}</span></div>
      </div>
    </div>`;
  };

  /* the row is the template now, not the week: five days in a row, each row named
     by the design its own cards are made in. the week headings and their date
     ranges are gone from this page. */
  const rowDays = normal.slice().sort((a, b) => Number(a.day) - Number(b.day));
  const weeksHtml = rowDays.reduce((rows, d, i) => {
    if (i % 5 === 0) rows.push([]);
    rows[rows.length - 1].push(d);
    return rows;
  }, []).map(list => {
    const first = Number(list[0].day), last = Number(list[list.length - 1].day);
    return `<div class="week"><div class="week-head"><h3>${esc(templateName(templateKeyOf(list[0])))}</h3><span class="muted small">${LANG === 'en' ? 'days ' : 'أيام '}${perfNum(first)}–${perfNum(last)}</span></div>
      <div class="day-grid">${list.map(card).join('')}</div></div>`;
  }).join('');

  const fchip = (key, cls, label, n) => `<button type="button" class="status3 filter-chip ${cls} ${state.statusFilter.has(key) ? 'on' : ''}" data-sf="${key}" aria-pressed="${state.statusFilter.has(key)}">${label} <b>${perfNum(n)}</b></button>`;
  const emptyNote = filtered && !shownDays.length ? `<p class="muted small">${LANG==='en'?'No days match this filter.':'مفيش أيام مطابقة للفلتر ده.'}</p>` : '';
  $('#planMain').innerHTML = `
    <div class="page-head"><div><h1>${T('plan')}</h1>
      <p class="muted small">${perfNum(fcounts.published)} ${T('published')} · ${perfNum(fcounts.approved)} ${T('approved')} · ${perfNum(fcounts.pending)} ${T('pending')}${filtered ? ` · ${LANG==='en'?'showing':'بيعرض'} ${perfNum(shownDays.length)} ${LANG==='en'?'of':'من'} ${perfNum(state.days.length)}` : ''}</p></div>${migrationPill()}</div>
    <div class="legend" role="group" aria-label="${LANG==='en'?'Filter by status':'فلتر بالحالة'}">
      ${fchip('published','st-pub',T('published'),counts.published)}
      ${fchip('approved','st-app',T('approved'),counts.approved)}
      ${fchip('pending','st-pend',T('pending'),counts.pending)}
      ${'' /* the editing filter is gone: nothing is 'in edit' on this page now, and a chip that counted every day read as if the whole plan were drafts */}
      ${filtered ? `<button type="button" class="status3 filter-chip reset" data-sf="all">${LANG==='en'?'All':'الكل'}</button>` : ''}
    </div>
    ${emptyNote}
    ${state.intro ? `<section class="glass intro-row"><div><div class="muted small">${LANG === 'en' ? 'Channel intro · separate from the plan' : 'فيديو التعريف · خارج خطة الـ٣٠ يوم'}</div><strong>${esc(state.intro.title)}</strong> <span class="muted small">${state.intro.seconds} ${LANG === 'en' ? 'sec' : 'ثانية'}</span></div>${platformLinks(state.intro.links)}</section>` : ''}
    ${weeksHtml}
    ${extra.length ? `<div class="week"><div class="week-head"><h3>${T('extra')}</h3><span class="muted small">${T('extraSub')}</span></div>
      <div class="day-grid">${extra.map(card).join('')}</div></div>` : ''}`;

  /* the grid builds fresh canvases every time it runs. nothing painted them until
     something else asked, which is why a fresh load showed empty cards and the
     theme toggle was the only thing that filled them in. paint them here, once per
     frame, from the images already in memory. */
  repaintPostersSoon();
}

/* ---------- قفل التعديل ---------- */
const LOCK_SVG = '<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><path d="M12 2a5 5 0 0 0-5 5v2H6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-9a2 2 0 0 0-2-2h-1V7a5 5 0 0 0-5-5Zm0 2a3 3 0 0 1 3 3v2H9V7a3 3 0 0 1 3-3Zm0 10a1.8 1.8 0 0 1 1 3.3V19a1 1 0 0 1-2 0v-1.7A1.8 1.8 0 0 1 12 14Z"/></svg>';
function safeUrl(raw) { try { const u = new URL(raw); return ['https:','http:'].includes(u.protocol) ? u.href : ''; } catch (_) { return ''; } }
function repoMedia(day) { return PLAYABLE_MEDIA['day-' + String(day).padStart(2, '0')] || {}; }
/* the poster is drawn from the day's own fields, so a title edit or a hook word
   colour shows up on it straight away instead of sitting in a baked PNG */
const POSTER_W = 1080, POSTER_H = 1920;
const POSTER_TEXT = { x: 48, y: 420, w: 984, h: 500 };
const POSTER_FONT = '"Cairo", system-ui, -apple-system, sans-serif';
const POSTER_CLEAN = /[^\u0600-\u06FFA-Za-z0-9]/g;
function shownOf(sec, n) { return (state.shown && state.shown[sec + '@' + n]) || null; }
function posterWordList(d) {
  const shown = shownOf('first', d.day);
  const hook = String((shown ? shown.hook : fieldVal(d, 'hook', (d.choices || {}).hook || d.hook || '')) || '').trim();
  const saved = shown ? (shown.hookWords || hookWords(d)) : (fieldVal(d, 'hookWords', hookWords(d)) || []);
  /* the hook is the only text on the first screen. the title is the video's
     title in the platform; it is never drawn onto the poster. */
  return colourWordsByOccurrence(hook, saved);
}
function dayExpectsPoster(d) {
  const id = dayDocId(d.day);
  if (d.publishedAt || d.videoUrl) return true;
  if (state.renders[id] || state.rendersDone[id]) return true;
  const row = REPO_MEDIA[id];
  return !!(row && Object.keys(row.poster || {}).length);
}
function drawPoster(ctx, W, H, d) {
  const sc = W / POSTER_W;
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, W, H);
  const src = posterFor(d);
  const base = src ? img(src) : null;
  /* his own upload is shown whole at its own shape: the canvas takes the picture's
     size, so the box around it follows the picture instead of cropping it into a
     9:16 frame */
  const fullUp = !!(base && ctx.canvas && ctx.canvas.dataset && ctx.canvas.dataset.posterFull === '1' && /^data:image\//.test(src || ''));
  if (fullUp) {
    const cw = base.naturalWidth || base.width || 0, chh = base.naturalHeight || base.height || 0;
    if (cw && chh && (ctx.canvas.width !== cw || ctx.canvas.height !== chh)) { ctx.canvas.width = cw; ctx.canvas.height = chh; }
    W = ctx.canvas.width; H = ctx.canvas.height;
  }
  if (base) ctx.drawImage(base, 0, 0, W, H);
  else if (src) {
    /* the file is named and on its way: paint the card flat and keep asking for a
       repaint until it has decoded. a card that stays flat because the one repaint
       it asked for happened before the path even arrived is how his poster went
       missing for a whole page load. */
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H);
    posterPendingTick();
    return;
  }
  else if (dayExpectsPoster(d)) {
    /* this day has a render or is published, so a poster exists somewhere: while
       the row and the file listing are still on their way, paint the card flat and
       wait. drawing the live words here is what made the words look like the poster
       for the two seconds before the real one arrived. */
    ctx.fillStyle = '#0b1220'; ctx.fillRect(0, 0, W, H);
    posterPendingTick();
    return;
  }
  else {
    /* no poster for this day: draw the day's number, never an empty card. the
       surface is a lighter slate and the frame is dashed, so a day with nothing
       made yet reads as a placeholder - the near-black panel read as a broken
       picture, which is the one thing it is not. */
    ctx.fillStyle = '#1b2740'; ctx.fillRect(0, 0, W, H);
    ctx.save();
    ctx.strokeStyle = 'rgba(245,197,66,0.45)'; ctx.lineWidth = Math.max(2, Math.round(W * 0.008));
    ctx.setLineDash([Math.round(W * 0.03), Math.round(W * 0.02)]);
    const inset = Math.round(W * 0.03);
    ctx.strokeRect(inset, inset, W - inset * 2, H - inset * 2);
    ctx.restore();
    /* the number sits under the text zone, so the day's own words can be drawn
       above it without covering it */
    ctx.fillStyle = '#3b4a63';
    ctx.font = '900 ' + Math.round(W * 0.34) + 'px ' + POSTER_FONT;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.direction = 'ltr';
    ctx.fillText(String(d.day || ''), W / 2, H * 0.8);
    /* a card with no cover file draws the day's words so it is never empty - but
       that must not read as the design. a cover that failed to load says so on the
       card, so a broken image can never pass for a layout. */
    const doneRow = state.rendersDone[dayDocId(d.day)] || {};
    const tagTxt = LANG === 'en'
      ? (Number(doneRow.version) ? 'Cover not on the page yet - preview' : 'No cover yet - preview')
      : (Number(doneRow.version) ? 'ملف الغلاف مش متنشر على الصفحة — دي معاينة' : 'لسه مفيش ملف غلاف — دي معاينة');
    ctx.direction = 'rtl'; ctx.textAlign = 'center'; ctx.textBaseline = 'top';
    ctx.font = '700 ' + Math.round(W * 0.034) + 'px ' + POSTER_FONT;
    const tw = ctx.measureText(tagTxt).width + W * 0.06;
    const th = Math.round(W * 0.068);
    const tx = Math.max(4, (W - tw) / 2), ty = Math.round(H * 0.035);
    ctx.fillStyle = 'rgba(245,197,66,0.95)'; ctx.fillRect(tx, ty, tw, th);
    ctx.fillStyle = '#1a1205'; ctx.fillText(tagTxt, W / 2, ty + Math.round(th * 0.18));
    /* no poster yet: the day's own words are the preview, so they are drawn */
  }
  /* every stored poster is a finished frame: the renderer baked the day's hook
     into it. drawing the live words on top of that doubles the text - day 1 was
     showing a hook its video never had - so a day that has a poster file shows
     that file as it is, nothing drawn over it. the text layer belongs to a day
     with no poster at all. */
  if (base) return;
  /* no image yet: img() only hands one over once it is decoded, and it repaints
     the cards when it lands (see img). nothing else to do here. */
  const bx = POSTER_TEXT.x * sc, by = POSTER_TEXT.y * sc, bw = POSTER_TEXT.w * sc, bh = POSTER_TEXT.h * sc;
  let bg = '#0b1220';
  if (base) {
    try { const px = ctx.getImageData(Math.round(bx + 2), Math.round(by + 2), 1, 1).data; bg = 'rgb(' + px[0] + ',' + px[1] + ',' + px[2] + ')'; } catch (e) { /* tainted canvas: keep the default */ }
  }
  const words = posterWordList(d);
  /* nothing written on this day yet: leave the one slate surface and its dashed
     frame alone. filling the text zone here painted a second, darker band across
     the middle of an empty card, which is what read as a broken box. */
  if (!words.length) return;
  ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
  const lhOf = sz => Math.round(sz * 1.18);
  /* lines are measured and drawn with the same font, so the text can never
     spill past the zone it was fitted into */
  const buildLines = sz => {
    ctx.font = '900 ' + sz + 'px ' + POSTER_FONT;
    const lines = []; let cur = []; let sum = 0;
    words.forEach(w => {
      const wd = HOOK_TOKEN.test(String(w.text || '').trim()) ? sz + Math.round(sz * 0.14) : ctx.measureText(w.text + ' ').width;
      if (cur.length && sum + wd > bw) { lines.push(cur); cur = []; sum = 0; }
      cur.push({ w: w, wd: wd }); sum += wd;
    });
    if (cur.length) lines.push(cur);
    return lines;
  };
  /* fit first, then paint the zone to the height that was actually used: the old
     order filled a fixed box and drew whatever the wrap produced, so a line that
     did not fit showed as the tops of its letters over the artwork. */
  let size = Math.round(bw * 0.105);
  let lines = buildLines(size);
  while (size > 14 && lines.length * lhOf(size) > bh) { size -= 2; lines = buildLines(size); }
  let lh = lhOf(size);
  let needH = lines.length * lh;
  /* even at the smallest size a long hook can need more room: grow the zone down
     the poster, never let a line hang over the artwork */
  const maxH = Math.max(bh, H - by - 2 * sc);
  const boxH = Math.min(Math.max(bh, needH), maxH);
  if (needH > boxH) {
    /* the last resort: shrink until it fits the room the poster has */
    while (size > 10 && lines.length * lhOf(size) > boxH) { size -= 1; lines = buildLines(size); lh = lhOf(size); needH = lines.length * lh; }
  }
  ctx.fillStyle = bg; ctx.fillRect(bx, by, bw, Math.min(boxH, Math.max(needH, bh)));
  ctx.direction = 'rtl'; ctx.textAlign = 'right'; ctx.textBaseline = 'top';
  ctx.font = '900 ' + size + 'px ' + POSTER_FONT;
  lines.forEach((ln, i) => {
    let x = bx + bw; const y = by + i * lh;
    if (y + size > by + Math.min(boxH, Math.max(needH, bh)) + 1) return;   /* never draw past the zone */
    ln.forEach(cell => {
      const tokSrc = HOOK_TOKEN.test(String(cell.w.text || '').trim()) ? hookImageFor(d, cell.w.text) : '';
      if (tokSrc) {
        const el = img(tokSrc);
        if (el) ctx.drawImage(el, x - size, y, size, size);
        x -= size + Math.round(size * 0.14);
        return;
      }
      ctx.fillStyle = cell.w.color || (base ? '#ffffff' : '#dbe4f3'); ctx.fillText(cell.w.text, x, y); x -= cell.wd;
    });
  });
}
/* one poster, one source of truth: every canvas on the page - the plan grid's
   card and the day page - is painted by drawPoster from the day's own saved hook
   and word colours. a baked image is the renderer's copy of an older hook, which
   is why the grid and the day page used to disagree. */
/* one repaint per frame no matter how many images land together */
let REPAINT_PENDING = 0;
/* while any card is waiting on an image, paint again every 300 ms for a few
   seconds. it stops on its own and costs nothing once every poster is drawn. */
let POSTER_WAIT = 0;
function posterPendingTick() {
  if (POSTER_WAIT) return;
  POSTER_WAIT = 1;
  let tries = 0;
  const tick = () => {
    try { paintAllPosters(); } catch (e) {}
    if (++tries < 20) setTimeout(tick, 300); else POSTER_WAIT = 0;
  };
  setTimeout(tick, 300);
}
function repaintPostersSoon() {
  if (REPAINT_PENDING) return;
  REPAINT_PENDING = setTimeout(() => { REPAINT_PENDING = 0; try { paintAllPosters(); } catch (e) {} }, 0);
  /* a poster can decode after the paint that asked for it, and a re-render can
     replace the canvas in between: two more passes settle both without waiting
     for anything the browser tells us */
  [400, 1500, 4000].forEach(ms => setTimeout(() => { try { paintAllPosters(); } catch (e) {} }, ms));
}
function paintAllPosters() {
  document.querySelectorAll('[data-poster-canvas]').forEach(cv => {
    const n = Number(cv.dataset.posterCanvas);
    const d = state.days.find(x => x.day === n);
    if (!d) return;
    try { drawPoster(cv.getContext('2d'), cv.width, cv.height, d); } catch (e) {}
  });
}
function paintPoster(n) {
  paintPoster.last = n;
  const boxes = document.querySelectorAll('[data-poster-canvas="' + n + '"]');
  if (!boxes.length) return;
  const d = state.days.find(x => x.day === Number(n));
  if (!d) return;
  boxes.forEach(cv => drawPoster(cv.getContext('2d'), cv.width, cv.height, d));
  /* the webfont lands after the first paint; repaint once it is ready */
  if (!paintPoster.fontsDone && document.fonts && document.fonts.ready) {
    paintPoster.fontsDone = true;
    document.fonts.ready.then(() => paintPoster(n)).catch(() => {});
  }
}
/* a cover that is not on the server must never look like a broken page: fall
   back to the poster of the published version, then say plainly that the file is
   missing, and name the path once in the log. */
/* before showing a cover, ask the server whether the file is there. A 404 is
   caught here instead of after a broken image flashes, and the answer is cached
   per url so one check is enough. */
const POSTER_CHECK = new Map();
function sameOriginUrl(u) { try { return new URL(u, location.href).origin === location.origin; } catch (e) { return false; } }
function verifyPosterNodes(root) {
  const nodes = (root || document).querySelectorAll('img[data-poster-day]');
  Array.prototype.forEach.call(nodes, img => {
    const src = img.getAttribute('src') || '';
    if (!src || /^data:/.test(src)) return;
    if (!sameOriginUrl(src)) return;   /* a remote host answers its own 404s */
    const known = POSTER_CHECK.get(src);
    if (known === 'missing') { posterFallback(img); return; }
    if (known) return;
    POSTER_CHECK.set(src, 'pending');
    const done = ok => {
      POSTER_CHECK.set(src, ok ? 'ok' : 'missing');
      if (!ok) posterFallback(img);
    };
    try {
      fetch(src, { method: 'HEAD', cache: 'no-store' }).then(r => done(r.ok), () => done(false));
    } catch (e) { done(false); }
  });
}
const POSTER_MISSING = new Set();
function posterFallback(img) {
  try {
    const day = Number(img.dataset.posterDay || 0);
    const src = String(img.getAttribute('src') || '');
    if (src && !sameOriginUrl(src)) return;
    const repo = (repoMedia(day) || {}).poster || '';
    if (repo && src && !src.endsWith(repo) && !img.dataset.fell) {
      img.dataset.fell = '1';
      img.src = repo;
      if (!POSTER_MISSING.has(src)) { POSTER_MISSING.add(src); logPush('fail', 'الغلاف', 'الملف مش على السيرفر — بيستخدم غلاف النسخة المنشورة: ' + src.slice(-70)); }
      return;
    }
    if (img.dataset.dead) return;
    img.dataset.dead = '1';
    img.style.display = 'none';
    const note = document.createElement('span');
    note.className = 'poster-ph';
    note.textContent = LANG === 'en' ? 'The cover file is not on the server' : 'ملف الغلاف مش موجود على السيرفر';
    if (img.parentNode) img.parentNode.appendChild(note);
    if (!POSTER_MISSING.has(src)) { POSTER_MISSING.add(src); logPush('fail', 'الغلاف', 'مفيش ملف غلاف على المسار: ' + src.slice(-90)); }
  } catch (e) {}
}
/* the sheet row is the renderer's own record of which file it published, so its
   path wins over anything the page keeps in memory. that is how a corrected
   poster (the one without the badge) reaches both the card and the day page
   without a new version of the page pointing at it. */
function rowPosterPath(d) {
  const id = dayDocId(d.day);
  const done = state.rendersDone[id] || {};
  const cur = state.renders[id] || {};
  const p = String(done.W || done.posterPath || cur.W || cur.posterPath || '').trim();
  if (!/^media\/[A-Za-z0-9._\/-]+\.(png|jpe?g|webp)$/i.test(p)) return '';
  /* the row names the file the renderer wrote, not the file the page has: a row
     that says "done" before its files are pushed names a 404, and a 404 poster is
     a blank card with the words drawn over it. the listing decides. */
  if (!repoHasPath(id, p)) return '';
  return p;
}
/* the pictures used to travel inside the day documents, so every load carried all
   of them: five pictures were nine tenths of everything the page downloaded before
   it could show a day. each one now lives in its own document, days/<day>__poster,
   which the list query does not return (it has no day field), and is read the
   moment a day that has one is shown. days/<day>__poster-bak holds a second copy. */
const POSTER_ASKED = {};
async function loadPoster(n) {
  const id = dayDocId(n);
  /* a refreshed list rebuilds every day object without its picture bytes, and this
     guard used to return before putting them back: the picture he had just uploaded
     vanished from the page until a reload, and the day page then said there was no
     hook picture. the cached bytes and link are re-attached here instead. */
  const dayNow = state.days.find(x => x.day === Number(n));
  const cachedBytes = (state.posters && state.posters[id]) || '';
  const cachedLink = (state.posterFiles && state.posterFiles[id]) || '';
  if (POSTER_ASKED[id]) {
    if (dayNow && !hookPic(dayNow)) {
      if (cachedBytes) dayNow.posterData = cachedBytes;
      else if (cachedLink) dayNow.posterFile = cachedLink;
    }
    return dayNow ? hookPic(dayNow) : '';
  }
  if (!state.live || !state.db) return '';
  POSTER_ASKED[id] = 1;
  try {
    const held = state.posters && state.posters[id];
    const fileHeld = (state.posterFiles && state.posterFiles[id]) || '';
    const dd = state.days.find(x => x.day === Number(n));
    /* a day that says it has no picture (the pointer was cleared when the upload was
       removed) is not read for one. */
    if (!held && !fileHeld && dd && dd.hookImage === null) return '';
    /* the list read carries every picture document that exists, because each one
       holds a `day` field. a day with no picture there has none - and asking the
       server for it again was one round-trip per card on every load: thirty-one of
       the sixty-three server reads a single plan load made. a picture document that
       rode along is used directly, never read a second time. */
    if (!held && !fileHeld && dd && state.postersSawList && !dd.hookImage) { dd.posterData = ''; dd.posterFile = ''; return ''; }
    if (!held && fileHeld && dd && !dd.posterData) { dd.posterFile = fileHeld; return dd.posterFile; }
    const snap = held ? null : await state.db.collection('days').doc(id + '__poster').get({source:'server'});
    const doc = snap ? (snap.data() || {}) : {};
    const data = held || String(doc.data || '');
    const d = dd;
    const had = d ? (d.posterData || '') + '|' + (d.posterFile || '') : '';
    if (d) {
      d.posterData = /^data:image\//.test(data) ? data : '';
      /* after the bytes are published as a file the document holds only its link;
         that link is the picture, and the old bytes stay readable until then */
      d.posterFile = d.posterData ? '' : String(doc.url || (state.posterFiles && state.posterFiles[id]) || '');
    }
    /* only redraw when a picture actually arrived. redrawing for the days that have
       none blanked and repainted every card on the page once per day, and a card
       whose picture comes from a file rather than from the document could be left
       blank in the middle of that storm. */
    if (d && (d.posterData || '') + '|' + (d.posterFile || '') !== had) {
      try { renderPlan(); } catch (e) {}
      if (location.hash === '#/day/' + Number(n)) { try { renderDay(Number(n)); } catch (e) {} }
    }
    return d ? hookPic(d) : '';
  } catch (e) { POSTER_ASKED[id] = 0; return ''; }
}
async function writePoster(n, data, label) {
  const id = dayDocId(n);
  const d = state.days.find(x => x.day === Number(n));
  const ref = state.db.collection('days').doc(id + '__poster');
  const at = new Date().toISOString();
  /* the day keeps a pointer to its own picture. before this the picture lived in
     days/<day>__poster and the day said nothing about it: a fresh tab had to read
     that document on spec for every day, and a render press sent the picture with
     no link because nothing on the day carried one. the pointer carries the doc
     path, its size, when it was written, and the published link once it has one -
     a new upload drops the old link with the old bytes. */
  const pointer = data ? {doc: 'days/' + id + '__poster', bytes: data.length, at: at, url: ''} : null;
  if (data) await ref.set({day: Number(n), data: data, bytes: data.length, at: at});
  else await ref.delete();
  /* the cached copy is what a refreshed list puts back on the day, so it has to move
     with the upload: keeping the old bytes here would restore the previous picture. */
  state.posters = state.posters || {};
  state.posterFiles = state.posterFiles || {};
  if (data) { state.posters[id] = data; delete state.posterFiles[id]; }
  else { delete state.posters[id]; delete state.posterFiles[id]; }
  if (d) d.posterData = data || '';
  POSTER_ASKED[id] = 1;
  const row = {field: label, from: '', to: data ? 'صورة مرفوعة · ' + Math.round(data.length / 1024) + ' KB' : 'اتشالت', at: at};
  const history = [row].concat((d && d.history) || []).slice(0, 80);
  if (d) { d.history = history; d.hookImage = pointer; if (!data) d.posterFile = ''; }
  try { await state.db.collection('days').doc(id).update({history: history, hookImage: pointer}); }
  catch (e) {
    /* the picture is saved but the day does not point at it: a page that reloads
       then shows the day with no picture. say it instead of swallowing it. */
    appLog('error', 'poster-pointer', String((e && e.message) || e));
    logPush('fail', label, (LANG === 'en' ? 'the picture is saved but the day could not record it: ' : 'الصورة اتحفظت لكن اليوم ما سجلهاش: ') + String((e && e.message) || e));
  }
}
/* a hook picture is one of two things: the bytes still inside the day's picture
   document, or - once those bytes are published as a file - its link. both mean
   "he has a picture of his own", and both outrank whatever the renderer drew. */
function hookPic(d) {
  if (/^data:image\//.test((d && d.posterData) || '')) return String(d.posterData);
  return String((d && d.posterFile) || '');
}
/* the renderer reads its request with a limit of about fifty thousand characters, so
   a picture sent as bytes has to be small. when his picture has no published link
   yet, the request carries a smaller copy of the same picture instead of refusing
   the press: the film still starts from his own first screen, just a lighter copy
   of it, and the full-size picture stays in the day untouched. */
async function shrinkForRequest(dataUrl) {
  try {
    const im = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = dataUrl; });
    const w0 = im.naturalWidth || im.width, h0 = im.naturalHeight || im.height;
    if (!w0 || !h0) return '';
    for (const w of [720, 640, 560, 480, 400, 320]) {
      const h = Math.round(w * h0 / w0);
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(im, 0, 0, w, h);
      for (const q of [0.72, 0.62, 0.52, 0.42, 0.34]) {
        const d2 = c.toDataURL('image/webp', q);
        if (d2 && d2.length <= 38000) return d2;
      }
    }
    return '';
  } catch (e) { return ''; }
}
function posterFor(d) {
  /* his own upload comes first: a poster he made outside is the poster, whatever
     the renderer published. it is read on demand, never with the list. */
  if (!hookPic(d) && state.live) loadPoster(d.day);
  if (hookPic(d)) return hookPic(d);
  const fromRow = rowPosterPath(d);
  if (fromRow) return fromRow;
  const repo = (repoMedia(d.day) || {}).poster || repoMediaBest(dayDocId(d.day), 'poster', 9999) || '';
  /* the renderer stores its cover as a repo path (media/day-04/...png), and safeUrl
     only accepts an absolute url, so a stored path was dropped and the card stayed
     flat. a repo path resolves from this page, so it is kept as it is. */
  const storedRaw = String(d.imageUrl || '').trim();
  const stored = safeUrl(storedRaw) || (/^media\/[A-Za-z0-9._\/-]+\.(png|jpe?g|webp)$/i.test(storedRaw) ? storedRaw : '');
  if (repo) return repo;                     /* the newest published cover is the one that loads */
  /* a YouTube thumbnail is the channel's brand artwork, not the film's poster: it
     made day 1 look like a logo card and disagree with the design its block uses.
     a day with a film but no poster file shows the design its block is made in;
     a day with nothing at all keeps its empty state. */
  if (stored && !/drive\.google\.com|docs\.google\.com|dropbox\.com/i.test(stored) && !/ytimg\.com|youtube\.com|youtu\.be/i.test(stored)) return stored;
  /* nothing of its own to show: the slot stays empty. a stand-in picture here is
     the same artwork on card after card, which is what he objected to. the card
     still carries its number and its title. */
  return '';
}
function platformLinks(links) {
  const items = PLATFORMS.filter(p => safeUrl(links?.[p.key]));
  return items.length ? `<div class="platform-links">${items.map(p => `<a class="btn btn-ghost" href="${esc(safeUrl(links[p.key]))}" target="_blank" rel="noopener noreferrer">${pIcon(p)} <span>${pLabel(p)}</span></a>`).join('')}</div>` : '';
}
/* the repo file is the one the page can play and draw. A stored repo path from
   an older version, or a Drive page link, must never beat it. */
function dayVideoUrl(d) {
  const repo = (repoMedia(d.day) || {}).video || repoMediaBest(dayDocId(d.day), 'video', 9999) || '';
  /* the day document stores the film as a path inside the site, not as an absolute
     url - and safeUrl only accepts absolute ones, so the player fell back to the
     repo listing and showed nothing whenever that listing had not loaded yet. a
     relative media path is resolved against the page itself. */
  const raw = String(d.videoUrl || '').trim();
  const stored = safeUrl(raw) || (/\.(mp4|webm|m4v)(\?|$)/i.test(raw) ? raw : '');
  /* a Drive page is not a video: the player cannot stream it, and a stored Drive
     link must never outrank the file that is published and playable */
  const hosted = /drive\.google\.com|docs\.google\.com|dropbox\.com/i.test(stored);
  if (repo && (hosted || !stored || !/^https?:/i.test(stored))) return repo;
  return stored || repo;
}
const ICON_PLAY = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>';
const ICON_PAUSE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>';
const ICON_VOL = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M16.5 12a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4z"/></svg>';
const ICON_MUTE = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M3 9v6h4l5 4V5L7 9H3z"/><path d="M15.5 8.5l1.4-1.4 4.6 4.6-1.4 1.4z"/><path d="M20.1 8.5l1.4 1.4-4.6 4.6-1.4-1.4z"/></svg>';
const ICON_FS = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M4 9V4h5v2H6v3H4zm11-5h5v5h-2V6h-3V4zM4 15h2v3h3v2H4v-5zm14 0h2v5h-5v-2h3v-3z"/></svg>';
function videoBlock(d) {
  const links = platformLinks(d.links);
  if (links) return links;

  const u = dayVideoUrl(d);
  /* no film yet is still the film's shape: the same 9:16 panel the player will
     take, carrying the day's own poster, so the row around it is not distorted by
     an empty box - and one line saying what fills it. nothing invented: his own
     picture and his own words. */
  if (!u) {
    const po = posterFor(d);
    const label = d.day === 3 && d.status !== 'published' ? (LANG === 'en' ? 'Not published' : 'مش منشور') : T('noVideo');
    return '<div class="film film-empty">' +
      (po ? '<img class="film-video" src="' + esc(po) + '" alt="" onerror="this.style.visibility=\'hidden\'">' : '<div class="film-video"></div>') +
      '<div class="film-empty-note"><strong>' + label + '</strong>' +
      '<span>' + (LANG === 'en' ? 'Press “Render” and the film lands here' : 'دوس «جهّز» والفيلم بيتحط هنا') + '</span></div>' +
      '</div>';
  }
  const isYt = /youtube\.com|youtu\.be/.test(u);
  const isImg = /\.(png|jpe?g|webp|gif)(\?|$)/i.test(u);
  if (/drive\.google\.com|docs\.google\.com|dropbox\.com/i.test(u)) return '<div class="poster big"><span class="poster-ph">' + (LANG === 'en' ? 'The video is not on the page yet' : 'الفيديو لسه مش على الصفحة') + '</span></div>';
  if (isImg) return '<div class="poster big"><img src="' + esc(u) + '" alt="فيديو اليوم ' + d.day + '" data-poster-day="' + d.day + '" onerror="posterFallback(this)"></div>';
  if (/\.(mp4|webm)(\?|$)/i.test(u)) {
    const po = posterFor(d);
    /* the player he pointed at: the film's own picture, and along its bottom edge a
       play control, the time, a scrub line, the volume and fullscreen - on the film,
       not in a strip below it, and nothing of the browser's over it. */
    return '<div class="film" data-film>' +
      '<video class="film-video" playsinline preload="metadata"' + (po ? ' poster="' + esc(po) + '"' : '') + ' src="' + esc(u) + '"></video>' +
      '<div class="fp-bar" data-fp-bar>' +
        '<button type="button" class="fp-btn" data-fp-play aria-label="تشغيل">' + ICON_PLAY + '</button>' +
        '<span class="fp-time" data-fp-cur>0:00</span>' +
        '<input type="range" class="fp-seek" data-fp-seek min="0" max="1000" step="1" value="0" aria-label="الشريط">' +
        '<span class="fp-time" data-fp-dur>0:00</span>' +
        '<button type="button" class="fp-btn" data-fp-mute aria-label="الصوت">' + ICON_VOL + '</button>' +
        '<input type="range" class="fp-vol" data-fp-vol min="0" max="1" step="0.05" value="1" aria-label="مستوى الصوت">' +
        '<button type="button" class="fp-btn" data-fp-fs aria-label="شاشة كاملة">' + ICON_FS + '</button>' +
      '</div>' +
      '</div>';
  }
  return '<a class="vlink" href="' + esc(u) + '" target="_blank" rel="noopener"><span class="vplay">▶</span><span>' + (isYt ? 'شاهد على يوتيوب' : 'شاهد الفيديو') + '</span></a>';
}
const LOCK_MINUTES = 60;
const CAIRO = 'Africa/Cairo';
const cairoParts = new Intl.DateTimeFormat('en-GB', {timeZone:CAIRO, year:'numeric', month:'2-digit', day:'2-digit', hour:'2-digit', minute:'2-digit', hourCycle:'h23'});
function publishAt(d) { return d?.scheduledAt?.toMillis?.() || null; }
function cairoTime(date, time) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || !/^\d{2}:\d{2}$/.test(time)) return null;
  const target = date + 'T' + time;
  const naive = Date.parse(target + 'Z');
  const candidates = [2,3].map(h => naive - h*3600000).filter(ms => {
    if (!Number.isFinite(ms)) return false;
    const p = Object.fromEntries(cairoParts.formatToParts(ms).map(x => [x.type,x.value]));
    return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}` === target;
  });
  return candidates.length === 1 ? candidates[0] : null;
}
function lockInfo(d) {
  /* a published day is read-only: it is live, so nothing about it changes.
     The lock is shown, never silent — every control is disabled and the day
     carries a banner. A day within an hour of its publish time is closed the
     same way. Every refused edit is written to the log tab. */
  if (!d) return { locked: false, published: false, closesAt: null };
  const published = isPublished(d);
  const at = publishAt(d);
  const closesAt = at ? at - LOCK_MINUTES * 60000 : null;
  /* a published day stays open. he keeps setting things on it all evening and the
     page has to execute them; the file that already went out does not change, and
     the banner says so. a lock here was refusing his saves while the button said
     «اتحفظ» — that is the one thing this page must never do. */
  if (published) return { locked: false, published: true, auto: autoPublished(d), reason: 'published', at, closesAt: null };
  /* an unpublished day stays open however close its publish time is: he works on
     a day until it is right, and a clock must not take the controls away */
  return { locked: false, published: false, reason: null, at, closesAt };
}
function formatCairoClock(ms, withDate=false) {
  const opts={timeZone:CAIRO,hour:'numeric',minute:'2-digit',hour12:true};
  if(withDate)Object.assign(opts,{day:'numeric',month:'short'});
  return new Intl.DateTimeFormat(LANG==='en'?'en-GB':'ar-EG',opts).format(new Date(ms));
}
function editStateText(lk) {
  return esc(T('editingNow') + (lk.closesAt ? ' · '+T('editingUntil')+' '+formatCairoClock(lk.closesAt) : ''));
}
function lockBanner(d, lk) {
  if (!state.live) return '';
  const en = LANG === 'en';
  if (lk.reason === 'published') {
    const head = en ? 'Published — editing stays open' : 'منشور — والتعديل شغال';
    const sub = (lk.auto
      ? (en ? 'Counted as published once the scheduled time passed. ' : 'اتحسب منشور لما الميعاد عدّى. ')
      : '') + (en ? 'Anything you change here saves right away; the file that already went out does not change.'
                  : 'أي تعديل هنا بيتحفظ على طول، والملف اللي نزل على المنصات مش بيتغير.');
    return '<div class="lockbanner is-pub" style="flex-wrap:wrap;row-gap:4px"><span class="lockicon">' + LOCK_SVG + '</span><strong>' + head + '</strong><span class="lockwhen" style="flex:1 1 100%">' + esc(sub) + '</span></div>';
  }
  if (lk.reason === 'soon' && lk.at) {
    return '<div class="lockbanner is-soon" style="flex-wrap:wrap;row-gap:4px"><span class="lockicon">' + LOCK_SVG + '</span><strong>' +
      (en ? 'Publishing at ' + formatCairoClock(lk.at, true) + ' — editing is locked from an hour before'
          : 'النشر الساعة ' + formatCairoClock(lk.at, true) + ' — التعديل مقفول من ساعة قبلها') +
      '</strong><span class="lockwhen">' + esc(en ? 'Locked since ' + formatCairoClock(lk.closesAt) : 'مقفول من ' + formatCairoClock(lk.closesAt)) + '</span></div>';
  }
  return `<div class="lockbanner is-open"><strong>${editStateText(lk)}</strong>${!lk.closesAt ? `<span class="lockwhen">${T('noSchedule')}</span>` : ''}</div>`;
}

/* ---------- فيديو اليوم ---------- */
const dayDocId = n => 'day-' + String(n).padStart(2, '0');
function currentRender(n) {
  const id = dayDocId(n);
  /* the two diagnostics below answer here, at the one place every paint asks what
     the render is doing, so a refresh cannot wipe them. nothing is written. */
  if (DIAG_STUB) {
    const row = { dayId: id, day: Number(n), version: 900, status: 'done', durationSec: 5, videoUrl: 'media/day-06/v12-1700837a.mp4', posterUrl: '', renderedAt: new Date().toISOString() };
    return Object.assign({}, row, { status: 'failed', error: renderStubReason(row), videoUrl: '', posterUrl: '', durationSec: null, requestedAt: { toMillis: () => Date.now() - 120000 } });
  }
  if (DIAG_RUNNING > 0) {
    return Object.assign({}, state.renders[id] || {}, { dayId: id, day: Number(n), status: 'running', version: 901, progress: 30, requestedAt: { toMillis: () => Date.now() - DIAG_RUNNING * 1000 } });
  }
  return state.renders[id] || null;
}
async function loadLogos() {
  try {
    const res = await fetch('assets/logos/manifest.json?v=' + APP_VERSION, { cache: 'no-cache' });
    if (!res.ok) return false;
    const list = await res.json();
    const byId = {};
    (Array.isArray(list) ? list : []).forEach(e => {
      if (!e || !e.id) return;
      const b = byId[e.id] || (byId[e.id] = { id: e.id, name: e.name || e.id, nameAr: e.nameAr || e.name || e.id, files: {} });
      b.files[e.variant || 'default'] = e.file;
    });
    state.logos = Object.values(byId).map(b => ({
      id: b.id, name: b.name, nameAr: b.nameAr, files: b.files,
      file: b.files.white || b.files.black || b.files.color || Object.values(b.files)[0] || ''
    })).filter(l => l.file);
    return state.logos.length > 0;
  } catch (e) { return false; }
}
function logoById(id) { return state.logos.find(l => l.id === id) || null; }
/* the only logo that exists is the NB mark; an old stored id (adidas, nike, …)
   resolves to it instead of drawing a brand that is no longer offered */
const ONLY_LOGO = 'new-balance';
function normLogoId(v) {
  const raw = String(v || '').trim();
  if (!raw) return '';
  const key = raw.toLowerCase().replace(/[\s_-]+/g, '');
  if (key === 'nb' || key === 'newbalance') return ONLY_LOGO;
  /* the id he picked, as he picked it. the page used to answer every brand with
     the new-balance id, which is how a brand he never chose could be written */
  return raw;
}
/* one resolver for the garment he is looking at. The preview, the header, the
   render document and the request all read this, so the brand on the chest is
   the brand in the payload. Draft first, then the saved choices, then the day. */
function outfitNow(n, savedOnly) {
  const d = state.days.find(x => x.day === Number(n));
  if (!d) return { garment: '', type: 'hoodie', color: '', colorName: '', logoId: '', logoSize: '' };
  const ch = d.choices || {};
  /* savedOnly reads the day as it was saved, ignoring anything staged for a
     preview: a render request must carry what he committed, not what he was
     looking at */
  const pick = (field, saved) => savedOnly ? saved : fieldVal(d, field, saved);
  const garment = clothKey(pick('shirtType', ch.shirtType));
  const color = String(pick('shirtColor', ch.shirtColor) || '');
  const raw = String(pick('logoId', ch.logoId || d.logoId) || '').trim();
  const logoId = normLogoId(raw);
  const size = String(pick('logoSize', ch.logoSize) || '');
  const logoInk = logoInkKey(pick('logoInk', ch.logoInk));
  return {
    garment: garment,
    /* the type is the garment he chose: it used to say hoodie for every day, so a
       day set to a t-shirt still sent hoodie to the renderer */
    type: garment || 'hoodie',
    color: color,
    colorName: colorNameFor(color) || String(ch.shirtColorName || '').trim() || color,
    logoId: logoId,
    logoSize: logoId ? (size === 'large' ? 'large' : 'small') : '',
    logoInk: logoId ? logoInk : ''
  };
}
/* the outfit canvas draws a snapshot taken when عرض was pressed. The brand is
   the one field that must never lag behind it, or the page shows a logo the
   save does not have. */
function syncShownOutfit(n) {
  const snap = state.shown && state.shown['outfit@' + n];
  if (!snap) return;
  const o = outfitNow(n);
  if (o.garment) snap.shirtType = o.garment;
  if (o.color) snap.shirtColor = o.color;
  snap.logoId = o.logoId;
  snap.logoSize = o.logoSize;
}

/* ---------- live outfit preview (canvas, matches the render engine) ---------- */
const POSE_DIR = 'assets/poses/';
const LOGO_DIR = 'assets/logos/';

async function loadPoses() {
  try {
    /* force-cache kept serving a manifest from before the hoodie blocks existed, so
       pose.hoodie was undefined and the preview silently fell back to the shirt art.
       the release tag in the URL makes every publish fetch its own manifest. */
    const res = await fetch(POSE_DIR + 'manifest.json?v=' + APP_VERSION, { cache: 'no-cache' });
    if (!res.ok) return false;
    const raw = await res.json();
    const m = normPoses(raw || {});
    if (!m.poses.length) return false;
    state.poses = m;
    if (!m.poses.some(p => Number(p.id) === Number(state.poseId))) state.poseId = Number(m.poses[0].id) || 1;
    return true;
  } catch (e) { return false; }
}

function normPoses(raw) {
  const cv = raw.canvas || {};
  const W = Number(cv.w || cv.width) || 1086;
  const H = Number(cv.h || cv.height) || 1448;
  const out = { canvas: { width: W, height: H }, logo: raw.logo || {}, tint: raw.tint || {}, poses: [], engine: !Array.isArray(raw.poses) };
  if (Array.isArray(raw.poses)) {
    raw.poses.forEach((p, i) => {
      const g = k => (p[k] ? { file: p[k].file || p[k], box: p[k].box || null, mask: p[k].mask || '' } : null);
      out.poses.push({ id: Number(p.id) || i + 1, base: p.base || p.body || '', shirt: g('shirt'), tshirt: g('tshirt'), hoodie: g('hoodie'), suit: g('suit'), handOver: p.hand ? { file: p.hand } : null });
    });
    return out;
  }
  Object.keys(raw.poses || {}).forEach(k => {
    const p = raw.poses[k];
    const mk = g => (g ? {
      body: g.body || '', bodyHoodie: g.body_hoodie || g.bodyHoodie || '', mask: g.mask || '', neutral: g.neutral_layer || '', hand: g.hand || '',
      boxSmall: (g.logo_box_px || {}).small_15 || null,
      boxLarge: (g.logo_box_px || {}).large_30 || null,
      largeTop: Number(g.large_logo_top_y),
      largeCx: Number(g.large_logo_centre_x),
      printed: g.engine_printed_box_px || null,
      smallC: g.small_logo_centre || null,
      strings: g.strings_layer || '',
      chestW: Number(g.chest_width_w) || null
    } : null);
    out.poses.push({ id: Number(k) || 0, shirt: mk(p.shirt), tshirt: mk(p.tshirt), hoodie: mk(p.hoodie), suit: mk(p.suit) });
  });
  out.poses.sort((a, b) => a.id - b.id);
  return out;
}

function img(url) {
  if (!url || typeof url !== 'string') return null;
  /* the art files keep their names when the render ships a new mask, so the release tag
     is what makes a browser load the fresh copy instead of its cached one */
  if ((url.indexOf(POSE_DIR) === 0 || url.indexOf(LOGO_DIR) === 0) && url.indexOf('?v=') < 0) url += '?v=' + APP_VERSION;
  const hit = state.imgCache[url];
  if (hit) {
    /* some browsers finish decoding the bytes and never fire load on an element
       made off-screen: naturalWidth is the fact, the event is not. a record that
       kept saying "not done" while the pixels were already there left the poster
       canvas blank for the whole session - the file loaded, the page just refused
       to draw it. */
    if (!hit.done && hit.el && hit.el.naturalWidth > 0) hit.done = true;
    return hit.done ? hit.el : null;
  }
  const el = new Image();
  el.decoding = 'async';
  const rec = { el, done: false };
  state.imgCache[url] = rec;
  /* the first paint happens before a new image is decoded, so every card that
     asked for this picture was left empty. the only thing that used to repaint
     them was the theme toggle, which is why he had to flip the theme to see his
     own posters. an image that arrives now repaints every card, once, on the next
     frame - and an image that fails repaints too, so a card shows its placeholder
     instead of staying blank. */
  el.onload = () => { rec.done = true; paintPreview(); if (paintPoster.last) paintPoster(paintPoster.last); repaintPostersSoon(); };
  el.onerror = () => {
    rec.failed = true; repaintPostersSoon();
    /* a file that 404s for a second while a deploy is landing must not stay
       missing for the rest of the session: drop the record once and ask again */
    if (!rec.retried) {
      rec.retried = true;
      setTimeout(() => {
        delete state.imgCache[url];
        repaintPostersSoon();
        if (paintPoster.last) paintPoster(paintPoster.last);
      }, 2500);
    }
  };
  el.src = url;
  return null;
}
function poseById(id) { return state.poses ? (state.poses.poses || []).find(p => Number(p.id) === Number(id)) : null; }
function garmentOf(pose, kind) {
  if (!pose) return null;
  if (!kind) return null;
  return pose[kind] || null;
}

/* ink rule from the manifest: black ink on light fabric, white on dark */
function inkFor(color) {
  const c = String(color || '').replace('#', '');
  if (c.length !== 6) return 'white';
  const r = parseInt(c.slice(0, 2), 16) / 255, g = parseInt(c.slice(2, 4), 16) / 255, b = parseInt(c.slice(4, 6), 16) / 255;
  const luma = 0.2126 * r + 0.7152 * g + 0.0722 * b;
  return luma > 0.55 ? 'black' : 'white';
}
function logoUrl(id, ink) {
  const l = logoById(id);
  if (!l) return '';
  const files = l.files || {};
  const want = files[ink] || files.white || files.black || files.color || Object.values(files)[0] || l.file || '';
  return want ? LOGO_DIR + want : '';
}

function hexToHsv(hex) {
  const c = String(hex || '').replace('#', '');
  if (c.length !== 6) return null;
  const r = parseInt(c.slice(0, 2), 16) / 255, g = parseInt(c.slice(2, 4), 16) / 255, b = parseInt(c.slice(4, 6), 16) / 255;
  const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
  let h = 0;
  if (d) {
    if (max === r) h = ((g - b) / d) % 6;
    else if (max === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  return { h, s: max ? d / max : 0, v: max };
}
function hsvToRgb(h, s, v) {
  const c = v * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = v - c;
  let r = 0, g = 0, b = 0;
  if (h < 60) { r = c; g = x; } else if (h < 120) { r = x; g = c; } else if (h < 180) { g = c; b = x; }
  else if (h < 240) { g = x; b = c; } else if (h < 300) { r = x; b = c; } else { r = c; b = x; }
  return [(r + m) * 255, (g + m) * 255, (b + m) * 255];
}
/* the fabric the mask stops short of (collar band, shoulder tops, placket):
   flood the mask out through fabric-coloured body pixels only. Skin, hair,
   glasses and trousers are saturated or dark, so the fill cannot cross them. */
/* interior holes in the neutral layer (the watch and other punch-outs): transparent
   pixels that are not connected to the outside of the art. The collar band is transparent
   too but it opens onto the neckline, so it is reachable and stays fillable. */
function neutralHoles(neutral, w, h) {
  const N = w * h, seen = new Uint8Array(N), stack = new Int32Array(N);
  let sp = 0;
  const push = i => { if (!seen[i] && neutral[i * 4 + 3] < 20) { seen[i] = 1; stack[sp++] = i; } };
  for (let x = 0; x < w; x++) { push(x); push((h - 1) * w + x); }
  for (let y = 0; y < h; y++) { push(y * w); push(y * w + w - 1); }
  while (sp > 0) {
    const i = stack[--sp], y = (i / w) | 0, x = i - y * w;
    if (x > 0) push(i - 1);
    if (x < w - 1) push(i + 1);
    if (y > 0) push(i - w);
    if (y < h - 1) push(i + w);
  }
  const hole = new Uint8Array(N);
  for (let i = 0; i < N; i++) if (!seen[i] && neutral[i * 4 + 3] < 20) hole[i] = 1;
  return hole;
}

function growFabric(inc, body, w, h, hole, maxY) {
  const N = w * h;
  const fab = new Uint8Array(N);
  const limit = (maxY > 0 && maxY < h) ? maxY : h;
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    if (body[p + 3] < 160) continue;
    if (hole && hole[i]) continue;
    /* the fill is for the collar band and the shoulder tops, nothing lower down */
    if (((i / w) | 0) > limit) continue;
    const r = body[p], g = body[p + 1], b = body[p + 2];
    const mx = r > g ? (r > b ? r : b) : (g > b ? g : b);
    const mn = r < g ? (r < b ? r : b) : (g < b ? g : b);
    if (mx < 90) continue;
    if ((mx - mn) / mx > 0.18) continue;
    fab[i] = 1;
  }
  const stack = new Int32Array(N);
  let sp = 0, added = 0;
  for (let i = 0; i < N; i++) if (inc[i] && fab[i]) stack[sp++] = i;
  while (sp > 0) {
    const i = stack[--sp];
    const y = (i / w) | 0, xx = i - y * w;
    if (xx > 0 && !inc[i - 1] && fab[i - 1]) { inc[i - 1] = 1; stack[sp++] = i - 1; added++; }
    if (xx < w - 1 && !inc[i + 1] && fab[i + 1]) { inc[i + 1] = 1; stack[sp++] = i + 1; added++; }
    if (y > 0 && !inc[i - w] && fab[i - w]) { inc[i - w] = 1; stack[sp++] = i - w; added++; }
    if (y < h - 1 && !inc[i + w] && fab[i + w]) { inc[i + w] = 1; stack[sp++] = i + w; added++; }
  }
  return added;
}
function tintLayer(neutral, mask, color, bodySrc, targetW) {
  const t = hexToHsv(color);
  const nw = neutral.naturalWidth || neutral.width, nh = neutral.naturalHeight || neutral.height;
  const w = targetW && targetW > 0 && targetW < nw ? Math.round(targetW) : nw;
  const h = Math.round(nh * w / nw);
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  const x = c.getContext('2d');
  x.drawImage(neutral, 0, 0, w, h);
  if (!t) return c;
  const nData = x.getImageData(0, 0, w, h);
  const d = nData.data;
  const mc = document.createElement('canvas');
  mc.width = w; mc.height = h;
  const mx = mc.getContext('2d');
  mx.drawImage(mask, 0, 0, w, h);
  const mData = mx.getImageData(0, 0, w, h).data;
  const N = w * h;
  const inc = new Uint8Array(N);
  let topRow = h;
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    if (mData[p + 3] && mData[p] > 4) {
      inc[i] = 1;
      const y = (i / w) | 0;
      if (y < topRow) topRow = y;
    }
  }
  let body = null;
  if (bodySrc && topRow > 0 && topRow < h) {
    const bc = document.createElement('canvas');
    bc.width = w; bc.height = h;
    const bx = bc.getContext('2d');
    bx.drawImage(bodySrc, 0, 0, w, h);
    body = bx.getImageData(0, 0, w, h).data;
    c.fabricAdded = growFabric(inc, body, w, h, neutralHoles(d, w, h), topRow + Math.round(0.25 * h));
  }
  for (let i = 0, p = 0; i < N; i++, p += 4) {
    const mIn = mData[p + 3] ? (mData[p] * 0.299 + mData[p + 1] * 0.587 + mData[p + 2] * 0.114) / 255 : 0;
    if (mIn <= 0.004 && !inc[i]) { d[p + 3] = 0; continue; }
    const m = mIn > 0.004 ? mIn : 1;
    /* the engine tints the shirt's own pixels (orig) - same source everywhere,
       so the collar fill and the masked body share one brightness curve */
    const sr = body ? body[p] : d[p], sg = body ? body[p + 1] : d[p + 1], sb = body ? body[p + 2] : d[p + 2];
    const pv = (sr > sg ? (sr > sb ? sr : sb) : (sg > sb ? sg : sb)) / 255;
    const s = Math.max(0, Math.min(1, t.s * (0.62 + 0.38 * pv)));
    const v = t.v >= 0.45 ? pv * (0.94 + 0.08 * t.v) : pv * (0.34 + 0.66 * t.v);
    const rgb = hsvToRgb(t.h, s, Math.max(0, Math.min(1, v)));
    d[p] = sr * (1 - m) + rgb[0] * m;
    d[p + 1] = sg * (1 - m) + rgb[1] * m;
    d[p + 2] = sb * (1 - m) + rgb[2] * m;
    /* the neutral layer carries the punch-outs (watch, hardware): never paint where it has no
       pixel. The grown fabric fill (collar band, shoulder tops) has no neutral pixel by design,
       so it keeps full alpha. */
    d[p + 3] = mIn > 0.004 ? Math.min(255 * m, d[p + 3]) : 255;
  }
  x.putImageData(nData, 0, 0);
  return c;
}
function tintedGarment(poseId, kind, g, color, targetW, bodyFile) {
  if (!g || !g.neutral) return null;
  const key = 'tint:' + poseId + ':' + kind + ':' + String(color || '').toLowerCase() + ':' + (targetW || 0) + ':' + (bodyFile || '');
  const hit = state.imgCache[key];
  if (hit && hit.done) return hit.el;
  const neutral = img(POSE_DIR + g.neutral);
  const mask = g.mask ? img(POSE_DIR + g.mask) : null;
  const srcBody = (kind === 'hoodie') ? null : (bodyFile || g.body);
  const bodyEl = srcBody ? img(POSE_DIR + srcBody) : null;
  if (!neutral) return null;
  const cv = color && mask ? tintLayer(neutral, mask, color, bodyEl, targetW) : neutral;
  /* cache only once the body layer is decoded, so the collar fill is never lost */
  if (color && mask && (bodyEl || !g.body)) state.imgCache[key] = { el: cv, done: true };
  return cv;
}

function previewOpts() {
  const d = state.days.find(x => x.day === Number(state.previewDay)) || {};
  const ch = d.choices || {};
  /* nothing reaches the canvas until عرض is pressed for this section */
  const shown = shownOf('outfit', Number(state.previewDay));
  const val = f => (shown ? shown[f] : ch[f]);
  const wanted = String(val('shirtType') || '');
  const typeKey = clothKey(wanted);
  const ready = typeKey && clothReady(typeKey) ? typeKey : null;
  /* a garment whose art is missing for any pose must never be drawn as a shirt
     without saying so - paintPreview() shows the reason under the canvas */
  const artMissing = !!(typeKey && state.poses && (state.poses.poses || []).some(p => !garmentOf(p, typeKey)));
  return {
    garment: ready && !artMissing ? typeKey : 'shirt',
    wanted: wanted,
    wantedKey: typeKey,
    unmapped: !!wanted && !typeKey,
    artMissing: artMissing,
    notReady: !!typeKey && !ready,
    color: val('shirtColor') || '',
    logoId: val('logoId') || '',
    logoSize: val('logoSize') || 'small'
  };
}
function previewWarning(o) {
  const en = LANG === 'en';
  if (o.unmapped) return en ? 'Outfit type "' + o.wanted + '" is not recognised - showing the shirt.' : 'نوع اللبس «' + o.wanted + '» مش معروف للمنصة — المعاينة بالقميص.';
  if (o.notReady) {
    const name = clothLabel(o.wantedKey, en) || o.wanted;
    return en ? 'The ' + name + ' is not available yet - showing the shirt.' : 'ال' + name + ' لسه مش متاح — المعاينة بالقميص.';
  }
  if (o.artMissing) {
    const name = clothLabel(o.wantedKey, en) || o.wanted;
    return en ? 'The ' + name + ' artwork is missing - showing the shirt.' : 'أرت ال' + name + ' مش موجود على الريبو — المعاينة بالقميص.';
  }
  return '';
}
function drawPose(ctx, canvas, pose, o, m) {
  const W = canvas.width, H = canvas.height;
  ctx.clearRect(0, 0, W, H);
  const sx = W / m.canvas.width, sy = H / m.canvas.height;
  const g = garmentOf(pose, o.garment) || garmentOf(pose, 'shirt');
  if (!g) return;
  /* a hoodie day stands on its own body layer; the shirt body has the collar and
     buttons baked in, which is what made a hoodie read as a shirt behind the mask */
  const bodyFile = (o.garment === 'hoodie' && g.bodyHoodie) ? g.bodyHoodie : g.body;
  const body = img(POSE_DIR + bodyFile);
  if (body) ctx.drawImage(body, 0, 0, W, H);
  const painted = tintedGarment(pose.id, o.garment, g, o.color, W, bodyFile);
  if (painted) ctx.drawImage(painted, 0, 0, W, H);
  if (o.logoId) {
    const large = o.logoSize === 'large';
    const box = large ? g.boxLarge : g.boxSmall;
    let lx = null, ly = null, lw = null, lh = null;
    const pr = g.printed;
    if (large && pr && isFinite(pr.x) && isFinite(pr.y) && isFinite(pr.w) && isFinite(pr.h)) {
      /* the box the render engine actually printed in the video */
      lx = Number(pr.x); ly = Number(pr.y); lw = Number(pr.w); lh = Number(pr.h);
    } else if (box && box.length >= 2) {
      lw = box[0]; lh = box[1];
      if (large) { lx = g.largeCx - lw / 2; ly = g.largeTop; }
      else if (g.smallC) {
        lx = g.smallC.x - lw / 2; ly = g.smallC.y - lh / 2;
        /* the hoodie's drawstrings hang from the collar row: the print goes on the
           fabric below them, at the line the render engine itself prints on */
        if (o.garment === 'hoodie' && isFinite(Number(g.collarRow))) {
          const belowStrings = Number(g.collarRow) + 85;
          if (ly < belowStrings) ly = belowStrings;
        }
      }
    }
    const li = img(logoUrl(o.logoId, logoInkFor(o)));
    if (li && lx !== null && ly !== null) {
      const px = { x: lx * sx, y: ly * sy, w: lw * sx, h: lh * sy };
      /* the print is burned into the fabric, then everything that stands in
         front of the fabric is drawn over it: the cords, then the hand, then the
         watch that rides on the hand layer. nothing is punched out of the print,
         so no hole shows through where they cross. */
      ctx.drawImage(li, px.x, px.y, px.w, px.h);
      const cords = (o.garment === 'hoodie' && g.strings) ? img(POSE_DIR + g.strings) : null;
      if (cords) ctx.drawImage(cords, 0, 0, W, H);
      const hand = g.hand ? img(POSE_DIR + g.hand) : null;
      if (hand) ctx.drawImage(hand, 0, 0, W, H);
    }
  }
}

function paintPreview() {
  const wrap = document.getElementById('outfitPreview');
  if (!wrap) return;
  const m = state.poses;
  const note = wrap.querySelector('[data-preview-note]');
  if (!m) { if (note) note.hidden = false; return; }
  const o = previewOpts();
  const warnText = previewWarning(o);
  if (note) {
    note.hidden = !warnText;
    if (warnText) { note.textContent = '⚠ ' + warnText; note.style.color = '#f5c542'; }
  }
  const main = wrap.querySelector('[data-preview-main]');
  if (main) {
    const pose = poseById(state.poseId) || (m.poses || [])[0];
    if (pose) drawPose(main.getContext('2d'), main, pose, o, m);
  }
  wrap.querySelectorAll('[data-pose-canvas]').forEach(cv => {
    const pose = poseById(cv.dataset.poseCanvas);
    if (pose) drawPose(cv.getContext('2d'), cv, pose, o, m);
  });
  const lab = wrap.querySelector('[data-preview-label]');
  if (lab) {
    const li = logoById(o.logoId);
    const ink = logoInkKey(o.logoInk);
    const inkLabel = ink === 'auto' ? '' : ' · ' + (ink === 'white' ? (LANG === 'en' ? 'white' : 'أبيض') : (LANG === 'en' ? 'black' : 'أسود'));
    const brand = li ? ' · ' + li.name + ' (' + (o.logoSize === 'large' ? (LANG === 'en' ? 'large' : 'كبير') : (LANG === 'en' ? 'small' : 'صغير')) + ')' + inkLabel : '';
    lab.textContent = outfitText({ type: o.garment, color: o.color }) + brand;
  }
}
function previewHtml(d) {
  const m = state.poses;
  const en = LANG === 'en';
  if (!m) {
    return `<div class="glass col" style="margin-top:12px" id="outfitPreview"><h4>${en ? 'Live preview' : 'معاينة اللبس'}</h4>
      <div class="na" data-preview-note>${en ? 'Preview artwork is not published yet.' : 'أرت المعاينة لسه مش منشور.'}</div></div>`;
  }
  const cw = Math.round(m.canvas.width / 2), chh = Math.round(m.canvas.height / 2);
  return `<div class="glass col" style="margin-top:12px" id="outfitPreview">
    <h4>${en ? 'Live preview' : 'معاينة اللبس'} <span class="hint" data-preview-label></span></h4>
    <div class="preview-wrap">
      <canvas data-preview-main width="${cw}" height="${chh}" class="preview-main"></canvas>
      <div class="pose-strip">${(m.poses || []).map(p => `
        <button type="button" class="pose-thumb${Number(p.id) === Number(state.poseId) ? ' on' : ''}" data-pose-pick="${p.id}" title="${en ? 'Pose ' : 'بوزة '}${p.id}">
          <canvas data-pose-canvas="${p.id}" width="${Math.round(cw / 2.6)}" height="${Math.round(chh / 2.6)}"></canvas>
        </button>`).join('')}</div>
    </div>
    <div class="muted small" data-preview-note hidden>${en ? 'Preview artwork is not published yet.' : 'أرت المعاينة لسه مش منشور.'}</div>
  </div>`;
}
const LOGO_SIZES = [{ key: 'small', ar: 'صغير', en: 'Small' }, { key: 'large', ar: 'كبير', en: 'Large' }];
/* the print's own colour: white on a dark garment, black on a light one, or his
   own choice when the automatic one is not what he wants */
const LOGO_INKS = [{ key: 'auto', ar: 'تلقائي', en: 'Auto' }, { key: 'white', ar: 'أبيض', en: 'White' }, { key: 'black', ar: 'أسود', en: 'Black' }];
function logoInkKey(v) {
  const k = String(v || '').trim().toLowerCase();
  return (k === 'white' || k === 'black') ? k : 'auto';
}
function logoInkFor(o) {
  const k = logoInkKey(o && o.logoInk);
  if (k !== 'auto') return k;
  return inkFor(o && o.color);
}
const SCRIPT_STRIPPED = {};
function deleteFieldValue() {
  try {
    if (window.firebase && firebase.firestore && firebase.firestore.FieldValue && firebase.firestore.FieldValue.delete) return firebase.firestore.FieldValue.delete();
  } catch (e) {}
  return null;
}
function stripRenderScript(id, status) {
  /* the render document keeps its script. the worker reads renders/<day>.script to
     know what to build, and deleting it after a finished render left the next
     request with nothing to read - which is how a day gets re-rendered into the
     wrong thing. nothing on this page deletes it now. */
  return;
}
/* the publish request is the second proof of publication: the button writes it
   to `requests`, so a day with a recorded publish request is live even when the
   status field never got updated. Read once, best effort, never blocking. */
async function loadPublishRequests() {
  if (!state.live || !state.db) return;
  try {
    const snap = await state.db.collection('requests').orderBy('createdAt', 'desc').limit(80).get({ source: 'server' });
    const map = {};
    snap.forEach(doc => {
      const r = doc.data() || {};
      if (r.type !== 'publish') return;
      const day = Number(r.day);
      const at = Date.parse(String(r.createdAt || r.requestedAt || ''));
      if (!Number.isFinite(day) || !Number.isFinite(at)) return;
      if (!map[day] || at < map[day]) map[day] = at;
    });
    state.pubReq = map;
    if (Object.keys(map).length) { renderAll(); if (/^#\/day\//.test(location.hash || '')) route(); }
  } catch (e) {
    logPush('fail', 'طلبات النشر', 'مش مقدرة تتقري — ' + ((e && e.message) || 'خطأ') + ' (اليوم بيتحسب منشور من اللينك برضه)');
  }
}
function watchRenders() {
  if (!state.live || !state.db || state.renderUnsub) return;
  try {
    state.renderUnsub = state.db.collection('renders').onSnapshot(snap => {
      try {
      let changed = false;
      snap.forEach(doc => {
        const prev = state.renders[doc.id];
        const data0 = doc.data() || {};
        /* the document is the path a refresh reads: a finished row that is not a
           real video is turned into a failure here too, so a reload can never
           bring a stub back as the day's video. */
        const stub0 = renderStubReason(data0);
        const data = stub0 ? Object.assign({}, data0, { status: 'failed', error: stub0, videoUrl: '', posterUrl: '', durationSec: null }) : data0;
        if (!prev || prev.status !== data.status || prev.progress !== data.progress || prev.version !== data.version) changed = true;
        state.renders[doc.id] = data;
        if (data.status === 'done') {
          const pv = Number((state.rendersDone[doc.id] || {}).version) || 0;
          if (!state.rendersDone[doc.id] || (Number(data.version) || 0) >= pv) state.rendersDone[doc.id] = Object.assign({ dayId: doc.id }, data);
        }
        if (data.status === 'done' && data.videoUrl) applyRender(data);
        if ((data.status === 'done' || data.status === 'failed') && data.script) stripRenderScript(doc.id, data.status);
        if (prev && prev.status !== 'done' && data.status === 'done') {
          /* a finished render is not a film on the page: the push lands after it, so
             the toast says which of the two happened instead of calling both ready */
          const onPage = !!(data.videoUrl && repoMediaFile(doc.id, Number(data.version) || 0, 'video'));
          toast((onPage ? (LANG === 'en' ? 'The video is ready' : 'الفيديو جاهز')
                        : (LANG === 'en' ? 'The film is finished - it is being uploaded to the page' : 'الفيلم خلص — بيترفع على الصفحة'))
            + (data.version ? ' · ' + (LANG === 'en' ? 'v' : 'نسخة ') + perfNum(data.version) : ''));
        }
      });
      const m = (location.hash || '').match(/^#\/day\/(\d+)/);
      if (m) paintRender(Number(m[1]));
      if (changed) renderPlan();
      } catch (err) {
        logPush('error', 'تحديث الفيديو (لحظي)', errText(err));
      }
    }, err => logPush('fail', 'تحديث الفيديو', 'الاشتراك اللحظي وقع — ' + errText(err)));
  } catch (e) { /* realtime not available */ }
}
/* nothing here. this table used to hold a poster, a video and a version for a few
   days, written into the source by hand - so every time he changed his colours the
   page could still draw the file it had been told about months earlier, and the old
   word came back red. the row on the render sheet and the published files decide
   now; there is no third answer. */
const PLAYABLE_MEDIA = {};
/* the repo copy is the only thing the page can actually play and draw, but it is
   only the right copy when it is the same version or newer than the render the
   card is showing. an older repo file must never win over a newer render, which
   is what made a finished video fall back to an earlier version. */
const REPO_MEDIA = {};
const REPO_MEDIA_ASKED = {};
const REPO_MEDIA_ERR = {};
/* a listing read before a version was published does not know that version. asking
   once per day and version turns that into a refetch instead of a fallback to an
   older film, which is what the player used to show. */
const REPO_MEDIA_REFETCHED = {};
function refetchRepoMedia(dayId, version) {
  const key = dayId + ':' + (Number(version) || 0);
  if (REPO_MEDIA_REFETCHED[key]) return;
  REPO_MEDIA_REFETCHED[key] = 1;
  loadRepoMedia(dayId);
}
/* a stored media path is only worth a request when the repo listing has the file.
   a path from an older version 404s, and a 404 poster is a blank card. the listing
   is the only thing that knows which files exist, so it is what answers here.
   when the listing itself could not be read, the stored path is trusted rather
   than leaving the page with no cover at all. */
function repoHasPath(dayId, path) {
  const want = String(path || '').replace(/^\.?\//, '');
  if (!want) return false;
  if (REPO_MEDIA_ERR[dayId]) return true;
  const row = REPO_MEDIA[dayId];
  if (!row) return false;
  /* every name in the folder counts, not only the ones the version pattern
     recognises: a poster the renderer publishes under its own name is still a file
     the page can show, and refusing it was a fallback the row never asked for */
  if (row.all && row.all[want.slice(want.lastIndexOf('/') + 1)]) return true;
  return Object.values(row.poster || {}).includes(want) || Object.values(row.video || {}).includes(want);
}
function repoMediaFile(dayId, version, kind) {
  const v = Number(version) || 0;
  if (!v) return '';
  const row = REPO_MEDIA[dayId];
  if (row && row[kind] && row[kind][v]) return row[kind][v];
  if (!REPO_MEDIA_ASKED[dayId]) { REPO_MEDIA_ASKED[dayId] = 1; loadRepoMedia(dayId); }
  /* the listing we already hold was read before this version existed, so ask for it
     again instead of letting the caller settle for a file from an older version */
  else refetchRepoMedia(dayId, v);
  return '';
}
/* the video and poster files are published under media/<day>/v<version>-<hash>,
   so the version in the render document finds its own file without a list kept
   in this source file */
async function loadRepoMedia(dayId) {
  try {
    const res = await fetch('https://api.github.com/repos/GeOrGeAdel84/GA-Private/contents/channel/media/' + encodeURIComponent(dayId), { cache: 'no-cache' });
    if (!res.ok) { REPO_MEDIA_ERR[dayId] = 1; delete REPO_MEDIA_ASKED[dayId]; return; }
    const list = await res.json();
    const out = { video: {}, poster: {}, all: {} };
    (Array.isArray(list) ? list : []).forEach(f => {
      const name = String((f && f.name) || '');
      if (name) out.all[name] = 1;
      /* one published file per version: v<version>-<hash>.mp4 and
         v<version>-<hash>-poster.png, with the older poster-v<n>-<hash>.png
         names still understood */
      const mm = name.match(/^(?:poster-)?v(\d+)-([0-9a-z]+)(?:-poster)?\.(mp4|webm|mov|png|jpe?g|webp)$/i);
      if (!mm) return;
      const ver = Number(mm[1]);
      if (/^(mp4|webm|mov)$/i.test(mm[3])) out.video[ver] = 'media/' + dayId + '/' + name;
      else out.poster[ver] = 'media/' + dayId + '/' + name;
    });
    REPO_MEDIA[dayId] = out; delete REPO_MEDIA_ERR[dayId];
    /* the published file is the one the page can stream, so its path is written
       back into the render document once: from then on the document carries the
       path instead of the page having to work it out */
    const cur = state.renders[dayId] || {};
    const vDone = Number(cur.version) || 0;
    if (cur.status === 'done' && vDone && out.video[vDone] && !cur.mediaPublishedAt && !cur.videoUrl && state.db && state.user) {
      const vid = out.video[vDone];
      const pos = out.poster[vDone] || '';
      state.db.collection('renders').doc(dayId).update({ videoUrl: vid, posterUrl: pos, mediaPublishedAt: new Date().toISOString() })
        .then(() => {
          state.renders[dayId] = Object.assign({}, state.renders[dayId] || {}, { videoUrl: vid, posterUrl: pos });
          logPush('ok', 'ملف الفيديو', dayId + ' — نسخة ' + vDone + ' اتكتب مسارها من الريبو');
        })
        .catch(() => {});
    }
    const m = (location.hash || '').match(/^#\/day\/(\d+)/);
    if (m && dayDocId(m[1]) === dayId) paintRender(Number(m[1]));
    renderPlan();
  } catch (e) { REPO_MEDIA_ERR[dayId] = 1; delete REPO_MEDIA_ASKED[dayId]; }
}
function playableUrl(dayId, kind, url, version) {
  const m = PLAYABLE_MEDIA[String(dayId)];
  const isHosted = /drive\.google\.com|docs\.google\.com|dropbox\.com/i.test(url || '');
  const v = Number(version) || 0;
  const mv = Number((m || {}).version) || 0;
  if (m && m[kind] && mv >= v && (isHosted || !url)) return m[kind];
  const own = repoMediaFile(dayId, v, kind);
  if (own) return own;
  /* a poster must be an image: a Drive page can never be one, so the newest
     published cover stands in rather than a broken picture */
  if (kind === 'poster') {
    const best = repoMediaBest(dayId, 'poster', v);
    if (best) return best;
    if (isHosted) return '';
  }
  /* the last gate before a path reaches an <img> or a <video>: a relative media
     path the repo listing does not have is not requested at all.
     for a film the answer is never a different version: the render document only
     carries a path once the worker published that file, so the path stands, and the
     listing is refetched behind it. swapping in the newest file the stale listing
     happens to know is how the player showed an older film as if it were the new
     one, and on a day with more than one version that is the wrong film. */
  if (url && /^media\//i.test(url) && !repoHasPath(dayId, url)) {
    if (kind === 'video') { refetchRepoMedia(dayId, v); return url; }
    return repoMediaBest(dayId, kind, 9999) || '';
  }
  return url || '';
}
/* the newest published file for this day at or below the version asked for */
function repoMediaBest(dayId, kind, version) {
  const v = Number(version) || 0;
  const row = REPO_MEDIA[dayId];
  if (!row || !row[kind]) return '';
  const keys = Object.keys(row[kind]).map(Number).filter(k => k > 0 && k <= v).sort((a, b) => b - a);
  return keys.length ? row[kind][keys[0]] : '';
}
/* the newest completed render, kept even while a newer version is still queued:
   the card keeps showing the last video that exists instead of falling back to
   an older file */
function mediaRender(n) {
  const id = dayDocId(n);
  return state.rendersDone[id] || state.renders[id] || null;
}
const RENDER_SHEET_ID = '1LjU_3beq0Y5Tfm5CxYGpAEJBzkko-RevPRxM0nBMLFc';
const RENDER_JSON = '../renders.json';
/* the renderer cannot write the render document (rules refuse it), so the page
   mirrors the sheet row into it: queued -> rendering -> done/failed. Without this
   the document stays "queued" for ever and the card never acknowledges a press. */
const RENDER_SYNCED = new Map();
/* what the render sheet itself holds: the highest version it has a row for, and
   whether it has ever been read. a request with no row there is a request the
   pipeline never took. */
const SHEET_MAX = {};
let SHEET_OK = false;
async function syncRenderDoc(id, row) {
  if (!state.live || !state.user || !state.db) return;
  const stub = renderStubReason(row);
  if (stub) row = Object.assign({}, row, { status: 'failed', error: stub, videoUrl: '', posterUrl: '', durationSec: null });
  const status = String(row.status || '').toLowerCase();
  if (!status || status === 'queued') return;          /* the page's own request wrote that */
  const v = Number(String(row.version == null ? '' : row.version).replace(/[^0-9.]/g, '')) || 0;
  if (!v) return;
  const progress = Math.max(0, Math.min(100, Math.round(Number(row.progress) || 0)));
  const message = String(row.message || '').slice(0, 400);
  /* C, E, F and G are what he is waiting on: status, the readable line, the video
     and the poster. A change in any of them is mirrored. */
  const sig = [status, v, progress, message, row.videoUrl || '', row.posterUrl || ''].join('|');
  if (RENDER_SYNCED.get(id) === sig) return;
  const cur = state.renders[id] || {};
  const cv = Number(cur.version) || 0;
  /* the document is ahead on the version number, but a finished row that came
     after the request settles it: writing that row is what clears a document
     stuck on "queued" for a request the renderer never took. */
  const settles = (cur.status === 'queued' || cur.status === 'running') && status === 'done' ? sheetDoneAfter(id, cur) : null;
  if (cv > v && !(settles && Number(settles.version) === v)) return;
  /* the mirror must never walk a day backwards. the render document is not the
     only place a version is recorded: the day itself carries renderMeta.version
     and the version in its own media path. a sheet row that is older than either
     of those is not news - it is the row that overwrote the approved film once
     already. refuse it, say so in the log, and keep the document as it is. */
  const dayNum = Number(String(id).replace(/\D+/g, '')) || 0;
  const dayDoc = state.days.find(x => Number(x.day) === dayNum) || null;
  const metaV = Number((((dayDoc || {}).choices || {}).renderMeta || {}).version) || 0;
  const pathV = (function () { const m = String((dayDoc || {}).videoUrl || '').match(/\/v(\d+)-/); return m ? Number(m[1]) : 0; })();
  const storedV = Math.max(cv, metaV, pathV);
  if (v < storedV) {
    RENDER_SYNCED.set(id, sig);
    logPush('noop', 'قفل الريندر', id + ' — صف الشيت نسخة ' + v + ' أقدم من المحفوظ (نسخة ' + storedV + ') — الوثيقة ما اتنزلتش');
    return;
  }
  /* a failure in the sheet is only news for the version the document is on. an
     old failed row must never be written back over a newer state: that is how the
     request the page had just sent, and the script text with it, was erased. */
  if (status === 'failed' && (cv !== v || cur.status === 'failed')) return;
  RENDER_SYNCED.set(id, sig);
  const ms = x => (x && x.toMillis ? x.toMillis() : (Date.parse(String(x || '')) || null));
  const ts = m => (window.firebase && firebase.firestore && firebase.firestore.Timestamp) ? firebase.firestore.Timestamp.fromMillis(m) : new Date(m).toISOString();
  const fields = { status, version: v, progress, message };
  const outfit = {
    type: row.outfitType || '',
    color: row.outfitColor || '',
    colorName: row.outfitColorName || ''
  };
  if (outfit.type || outfit.color || outfit.colorName) fields.outfit = outfit;
  /* both keys every time: an empty value is a fact, a missing key is not */
  fields.logoId = row.logoId || cur.logoId || '';
  fields.logoSize = row.logoSize || ((row.logoId || cur.logoId) ? (cur.logoSize || 'small') : '');
  if (status === 'done') {
    const at = ms(row.renderedAt) || Date.now();
    Object.assign(fields, {
      progress: 100,
      videoUrl: row.videoUrl || '',
      posterUrl: row.posterUrl || '',
      durationSec: Number(row.durationSec) || null,
      renderedAt: ts(at),
      finishedAt: ts(Date.now()),
      error: null
    });
  } else if (status === 'failed') {
    Object.assign(fields, { error: String(row.error || message || 'فشل'), finishedAt: ts(Date.now()) });
  } else if (row.startedAt) {
    const st = ms(row.startedAt);
    if (st) fields.startedAt = ts(st);
  }
  /* THIS FUNCTION USED TO WRITE. it mirrored the sheet row straight into
     renders/<day> - status, version, progress, message, outfit, logoId, logoSize,
     and on a done row also videoUrl, posterUrl, durationSec, renderedAt and a
     finishedAt stamped from the page's own clock. that write is what walked day 7
     back from version 22 to 21 and pointed it at the old film: the sheet's row for
     21 was "done", the page had not yet seen the 22 request, so the guard compared
     21 against the day's own renderMeta (also 21) and let it through.
     a page load is not a source of truth about a render. the renderer and the
     backend own this document; the page only reads it. the row is still read, and
     what it says is still shown, but nothing here is written back. */
  state.renders[id] = Object.assign({}, cur, fields, { dayId: id, day: Number(id.replace(/\D+/g, '')) || 0 });
  const m = (location.hash || '').match(/^#\/day\/(\d+)/);
  if (m && Number(m[1]) === Number(state.renders[id].day)) { try { paintRender(Number(m[1])); } catch (e) {} }
  logPush('noop', 'قفل الريندر', id + ' — صف الشيت v' + v + ' ' + status + ' — قراءة بس، الوثيقة ملك الريندر');
}
/* a finished render has to be a real video. the renderer once reported a 5 s
   stub as done and the page played it as the day's video, so a duration below
   this floor is refused here, at the one place every source passes through,
   and it is never shown as finished. */
const MIN_REAL_RENDER_SEC = 20;
function renderStubReason(row) {
  const st = String((row && row.status) || '').toLowerCase();
  if (st !== 'done') return '';
  const d = Number(row && row.durationSec);
  if (!Number.isFinite(d) || d <= 0) return 'النسخة رجعت من غير مدة — مش فيديو كامل، ما اتعرضتش';
  if (d < MIN_REAL_RENDER_SEC) return 'النسخة اللي رجعت طولها ' + Math.round(d) + ' ثانية بس — مش فيديو كامل، ما اتعرضتش';
  return '';
}
function mergeRenderRow(row) {
  if (!row || !row.dayId) return;
  const stub = renderStubReason(row);
  if (stub) row = Object.assign({}, row, { status: 'failed', error: stub, videoUrl: '', posterUrl: '', durationSec: null });
  const id = String(row.dayId);
  const cur = state.renders[id] || {};
  const v = Number(String(row.version || '').replace(/[^0-9.]/g, '')) || 0;
  if (v > (Number(SHEET_MAX[id]) || 0)) SHEET_MAX[id] = v;
  const cv = Number(cur.version) || 0;
  /* publishing is a state the page was told about from outside the sheet; a row that
     only says queued or running must not take it back to waiting */
  if (cur.status === 'publishing' && (String(row.status) === 'queued' || String(row.status) === 'running')) return;
  if (String(row.status) === 'done') {
    const prevDone = state.rendersDone[id];
    const pv = Number(prevDone && prevDone.version) || 0;
    if (!prevDone || v >= pv) {
      const done = Object.assign({}, row, { dayId: id, version: v, day: Number(id.replace(/\D+/g, '')) || 0 });
      if (row.renderedAt) done.renderedAt = { toMillis: () => Date.parse(row.renderedAt) || null };
      state.rendersDone[id] = done;
    }
  }
  /* the document can be ahead on the version number and still be behind on the
     facts: a queued request the renderer never took, while its own row finished
     afterwards. that finished row is the truth for this day. */
  const late = (cur.status === 'queued' || cur.status === 'running') ? sheetDoneAfter(id, cur) : null;
  if (cv > v && !(String(row.status) === 'done' && late && Number(late.version) === v)) return;
  if (cv === v && cur.status === 'done' && row.status !== 'done') return;
  const next = Object.assign({}, cur, row, { dayId: id, version: v, progress: Number(row.progress) || 0, day: Number(id.replace(/\D+/g, '')) || 0 });
  renderSeen(id, next);
  if (row.renderedAt) next.renderedAt = { toMillis: () => Date.parse(row.renderedAt) || null };
  if (next.day === undefined) next.day = Number(id.replace(/\D+/g, '')) || cur.day || 0;
  state.renders[id] = next;
  /* the sheet is the truth about a request the page only queued: a row that says the
     renderer set the request aside has to reach the panel, or the panel keeps counting
     down on a request nobody took. */
  if (location.hash === '#/day/' + next.day) { try { paintRender(next.day); } catch (e) {} }
  if (next.status === 'done' && (next.videoUrl || (PLAYABLE_MEDIA[id] && PLAYABLE_MEDIA[id].video))) applyRender(next);
  syncRenderDoc(id, Object.assign({}, row, { version: v }));
  try { refreshRenderStateChip(); } catch (e) {}
  if (next.status === 'done' || next.status === 'failed') stripRenderScript(id, next.status);
}
/* the bus file is published separately from the page, so a missing or broken
   renders.json must not turn into a request every few seconds: each failure
   pushes the next attempt further out (5s -> 10 -> 20 -> 40 -> 60s cap) and a
   good read resets it. The console stays quiet, the page keeps its last state. */
let renderBusFails = 0;
let renderBusNextAt = 0;
async function loadRenderBus(force) {
  const now = Date.now();
  if (!force && renderBusNextAt && now < renderBusNextAt) return false;
  try {
    const res = await fetch(RENDER_JSON + '?t=' + now, { cache: 'no-store' });
    if (!res.ok) {
      renderBusFails += 1;
      renderBusNextAt = Date.now() + Math.min(60000, 5000 * Math.pow(2, Math.min(renderBusFails - 1, 4)));
      return false;
    }
    const data = await res.json();
    const rows = Array.isArray(data) ? data : (data.renders || []);
    if (rows.length) rows.forEach(mergeRenderRow);
    renderBusFails = 0; renderBusNextAt = Date.now() + 30000;
    return true;
  } catch (e) {
    renderBusFails += 1;
    renderBusNextAt = Date.now() + Math.min(60000, 5000 * Math.pow(2, Math.min(renderBusFails - 1, 4)));
    return false;
  }
}
let sheetPromise = null, sheetAt = 0, sheetFails = 0, sheetStopped = false;
function applySheetPayload(payload) {
  const cols = (payload.table.cols || []).map(c => c.label || c.id || '');
  const rows = (payload.table.rows || []).map(r => {
    const obj = {};
    cols.forEach((name, i) => { const cell = r.c && r.c[i]; obj[name] = cell ? (cell.v == null ? '' : (typeof cell.v === 'object' ? (cell.f || '') : cell.v)) : ''; });
    return obj;
  });
  rows.forEach(mergeRenderRow);
  return rows.length;
}
/* no script tag, ever: a <script> from another origin blanks every error it
   throws to "Script error." with no file and no line, and no handler can
   recover it. The sheet is data only. When the direct read is refused, the last
   good answer kept on this device is shown instead and the log says so. */
const SHEET_CACHE_KEY = 'ga.sheet.v1';
const SHEET_AT_KEY = 'ga.sheet.at';
/* the sheet is the live truth for what the renderer is doing. when it cannot be
   read the page used to fall back to the copy on the device and say nothing, so a
   status from last night looked like a status from now. this keeps what happened
   and puts it on the page, in his language, with the time of the copy being shown. */
let SHEET_FALLBACK = null;
function sheetNotice() {
  let el = document.getElementById('sheetWarn');
  if (!SHEET_FALLBACK) { if (el) el.remove(); return; }
  if (!el) {
    el = document.createElement('div');
    el.id = 'sheetWarn';
    el.style.cssText = 'position:fixed;inset-inline:0;bottom:0;z-index:9999;padding:10px 14px;font:600 13px/1.6 "Cairo",system-ui,sans-serif;background:#3a2a00;color:#ffd479;border-top:1px solid #7a5c00;text-align:center;';
    document.body.appendChild(el);
  }
  const en = LANG === 'en';
  const when = SHEET_FALLBACK.at ? formatCairoClock(SHEET_FALLBACK.at) : '';
  const src2 = SHEET_FALLBACK.kind === 'bus'
    ? (en ? 'the published status file' : 'ملف الحالة المنشور')
    : (SHEET_FALLBACK.kind === 'cache' ? (en ? 'a copy saved on this device' : 'نسخة محفوظة على الجهاز') : (en ? 'nothing' : 'ولا حاجة'));
  /* the status code, not a story about his device: a 404 is an address that did not
     answer, and saying anything more than that would be a guess dressed as a reason. */
  const code = SHEET_FALLBACK.code ? ' (HTTP ' + SHEET_FALLBACK.code + ')' : '';
  el.textContent = en
    ? 'The status sheet could not be read just now' + code + '. What you see comes from ' + src2 + (when ? ', ' + when : '') + '. Retrying.'
    : 'شيت الحالة مقروءش دلوقتي' + code + '. اللي شايفه جاي من ' + src2 + (when ? '، الساعة ' + when : '') + '. بحاول تاني.';
}

function loadSheetCache() {
  try { const t = localStorage.getItem(SHEET_CACHE_KEY); if (!t) return null; const p = JSON.parse(t); return p && p.table && p.table.cols ? p : null; } catch (e) { return null; }
}
function saveSheetCache(payload) { try { localStorage.setItem(SHEET_CACHE_KEY, JSON.stringify(payload)); localStorage.setItem(SHEET_AT_KEY, String(Date.now())); } catch (e) {} }
function sheetCacheAt() { try { return Number(localStorage.getItem(SHEET_AT_KEY)) || 0; } catch (e) { return 0; } }
/* the sheet is fetched, not injected: a <script> tag from another origin blanks
   every error to "Script error." with no file and no line, and a slow or empty
   answer becomes a burst of uncaught errors. As data it is one failure with a
   message, and a 404 or an empty sheet is just an empty list. */
function loadRenderSheet(force) {
  if (!RENDER_SHEET_ID) return Promise.resolve(false);
  const now = Date.now();
  if (!force) {
    if (sheetStopped) return Promise.resolve(false);
    if (sheetPromise && now - sheetAt < 120000) return sheetPromise;
    if (sheetFails && now - sheetAt < Math.min(300000, 60000 * sheetFails)) return Promise.resolve(false);
  }
  sheetAt = now;
  /* ?diagSheet=1 asks the sheet for a spreadsheet that does not exist, so the
     fallback can be seen and tested instead of only reasoned about. */
  const url = /[?&]diagSheet=1/.test(location.search)
    ? 'https://docs.google.com/spreadsheets/d/DIAGNOSTIC-NO-SUCH-SHEET/gviz/tq?tqx=out:json&sheet=renders&headers=1&t=' + now
    : 'https://docs.google.com/spreadsheets/d/' + RENDER_SHEET_ID + '/gviz/tq?tqx=out:json&sheet=renders&headers=1&t=' + now;
  sheetPromise = fetch(url, { cache: 'no-store', credentials: 'omit' })
    .then(res => {
      if (!res.ok) { const err = new Error('الشيت رجّع HTTP ' + res.status); err.httpStatus = res.status; throw err; }
      return res.text();
    })
    .then(text => {
      const a = text.indexOf('{');
      const b = text.lastIndexOf('}');
      if (a < 0 || b <= a) throw new Error('رد الشيت مش JSON');
      const payload = JSON.parse(text.slice(a, b + 1));
      if (payload.status && payload.status !== 'ok') throw new Error('الشيت رجّع: ' + payload.status);
      const n = applySheetPayload(payload);
      SHEET_OK = true;
      sheetFails = 0;
      saveSheetCache(payload);
      if (SHEET_FALLBACK) { SHEET_FALLBACK = null; sheetNotice(); try { renderPlan(); paintRender(state.dayView || 0); } catch (e) {} }
      return n >= 0;
    })
    .catch(async e => {
      /* a blocked Google endpoint cannot be routed around by retrying, so before
         falling back to the device copy the page tries the status file published
         beside it, which lives on this page's own origin and no blocker touches. */
      const why = errText(e);
      const httpCode = (e && e.httpStatus) || '';
      let kind = 'none', at = 0;
      /* the bus file sits beside this page, so no blocker can touch it. it exists
         but can be empty, and an empty file is not a source: it only counts when it
         actually carries a row the page can use. */
      try {
        const busRes = await fetch(RENDER_JSON + '?t=' + Date.now(), {cache:'no-store'});
        if (busRes.ok) {
          const busData = await busRes.json();
          const busRows = Array.isArray(busData) ? busData : (busData.renders || []);
          if (busRows.length) { busRows.forEach(mergeRenderRow); kind = 'bus'; at = Date.now(); }
        }
      } catch (err) {}
      if (kind === 'none') {
        const cached = loadSheetCache();
        if (cached) {
          try { applySheetPayload(cached); kind = 'cache'; at = sheetCacheAt(); } catch (err) {}
        }
      }
      sheetFails += 1;
      SHEET_FALLBACK = {kind: kind, at: at, err: why, code: httpCode};
      sheetNotice();
      try { renderPlan(); } catch (err) {}
      logPush(kind === 'none' ? 'error' : 'fail', 'شيت الحالة',
        (kind === 'bus' ? 'القراءة المباشرة اترفضت — معروض ملف الحالة المنشور: '
          : kind === 'cache' ? 'القراءة المباشرة اترفضت — معروض آخر نسخة محفوظة على الجهاز: '
          : 'مش راضي يقرا الشيت: ') + why);
      /* keep trying, slower each time, but never stop for the life of the tab */
      return false;
    });
  return sheetPromise;
}
const NOTIFY_KEY = 'ga-notified-renders';
function notifiedSet() { try { return new Set(JSON.parse(localStorage.getItem(NOTIFY_KEY) || '[]')); } catch (e) { return new Set(); } }
function markNotified(key) { try { const set = notifiedSet(); set.add(key); localStorage.setItem(NOTIFY_KEY, JSON.stringify([...set].slice(-200))); } catch (e) {} }
function isIOS() { return /iPad|iPhone|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1); }
function isStandalone() { try { return navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches); } catch (e) { return false; } }
function canNotify() { return ('Notification' in window) && Notification.permission === 'granted'; }
function askNotifyPermission() {
  try {
    if (!('Notification' in window)) return;
    if (Notification.permission !== 'default') return;
    const p = Notification.requestPermission();
    if (p && p.catch) p.catch(() => {});
  } catch (e) {}
}
function iosHintOnce() {
  try {
    if (!isIOS() || isStandalone()) return;
    if (localStorage.getItem('ga-ios-notify-hint')) return;
    localStorage.setItem('ga-ios-notify-hint', '1');
    const en = LANG === 'en';
    const el = document.createElement('div');
    el.className = 'ios-notify-hint';
    el.textContent = en ? 'To get notifications on iPhone, add this page to your Home Screen.' : 'عشان يوصلك إشعار على الآيفون، ضيف الصفحة على الشاشة الرئيسية.';
    document.body.appendChild(el);
    setTimeout(() => { el.classList.add('fade'); setTimeout(() => { try { el.remove(); } catch (e) {} }, 700); }, 9000);
  } catch (e) {}
}
function checkRenderNotifications() {
  const rows = Object.entries(state.renders).filter(([, r]) => r && r.status === 'done' && (String(r.notify) === '1' || r.notify === 1 || r.notify === true));
  if (!rows.length) return;
  const seen = notifiedSet();
  if (!localStorage.getItem('ga-notify-baseline')) {
    rows.forEach(([id, r]) => {
      const at = r.renderedAt && r.renderedAt.toMillis ? r.renderedAt.toMillis() : (Date.parse(r.renderedAt || '') || 0);
      if (!at || Date.now() - at > 30 * 60000) seen.add(id + ':' + (r.version || 1));
    });
    try { localStorage.setItem('ga-notified-renders', JSON.stringify([...seen].slice(-200))); localStorage.setItem('ga-notify-baseline', '1'); } catch (e) {}
    return;
  }
  const en = LANG === 'en';
  rows.forEach(([id, r]) => {
    const key = id + ':' + (r.version || 1);
    if (seen.has(key)) return;
    markNotified(key);
    const dayNum = Number(String(id).replace(/\D+/g, '')) || 0;
    const title = en ? 'The video is ready — day ' + dayNum : 'الفيديو جاهز — يوم ' + perfNum(dayNum);
    const body = r.message ? String(r.message).slice(0, 120) : (en ? 'Tap to open the day' : 'دوس تفتح صفحة اليوم');
    if (canNotify()) {
      try {
        const n = new Notification(title, { body: body, tag: key });
        n.onclick = () => { try { window.focus(); } catch (e) {} location.hash = '#/day/' + dayNum; try { n.close(); } catch (e) {} };
        return;
      } catch (e) {}
    }
    toast(title);
    iosHintOnce();
  });
}
function refreshRenderState(force) {
  const m = (location.hash || '').match(/^#\/day\/(\d+)/);
  const id = m ? dayDocId(Number(m[1])) : '';
  const cur = (id && state.renders[id]) || {};
  const row = id ? REPO_MEDIA[id] : null;
  /* a finished render whose file the listing does not have yet: the listing is the
     only thing that knows the push landed, so it is what gets re-read - otherwise
     the page waits for a reload to see a film that is already on the site */
  const recheck = !!(row && Number(cur.version) > 0 && (cur.status === 'done' || cur.status === 'publishing')
    && !((row.video || {})[Number(cur.version)]));
  return Promise.all([loadRenderBus(), loadRenderSheet(force), recheck ? loadRepoMedia(id) : null]).then(() => {
    if (m) paintRender(Number(m[1]));
    checkRenderNotifications();
  });
}

async function applyRender(r) {
  const n = Number(r.day); if (!n) return;
  const d = state.days.find(x => x.day === n); if (!d) return;
  const meta = (d.choices || {}).renderMeta || {};
  /* the version that finished is the version that goes on the day; a list kept
     in this file must not outrank a real render */
  const target = Number(r.version) || 0;
  if (Number(meta.version || 0) >= target && d.videoUrl) return;
  if (!state.live || lockInfo(d).locked) return;
  const at = r.renderedAt && r.renderedAt.toMillis ? r.renderedAt.toMillis() : (Date.parse(r.renderedAt || '') || null);
  /* the countdown is built from real renders: this one just became a measurement */
  const sentAt = startMs(r);
  if (at && sentAt) recordRenderTime((at - sentAt) / 1000);
  const vid = playableUrl(r.dayId, 'video', r.videoUrl, r.version);
  const pos = playableUrl(r.dayId, 'poster', r.posterUrl, r.version);
  if (!vid) return;
  const changes = {
    videoUrl: vid,
    imageUrl: pos || d.imageUrl || '',
    choices: { ...(d.choices || {}), renderMeta: { version: target, durationSec: Number(r.durationSec) || null, renderedAt: at, posterUrl: pos || '' } },
    history: [{ field: 'الفيديو', from: meta.version ? 'نسخة ' + meta.version : 'بدون', to: 'نسخة ' + (target || 1), at: new Date().toISOString() }, ...(d.history || [])].slice(0, 80)
  };
  try { await dayRef(n).update(changes); Object.assign(d, changes); renderPlan(); } catch (e) { /* rules or offline */ }
}
function serverTs() {
  try {
    if (window.firebase && firebase.firestore && firebase.firestore.FieldValue && firebase.firestore.FieldValue.serverTimestamp) return firebase.firestore.FieldValue.serverTimestamp();
  } catch (e) {}
  return new Date().toISOString();
}
/* the renderer runs from a spec (render_day.py in the production kit). the page
   writes that spec into the request so the worker only passes it through: the day's
   own hook, words and narration, the template's ten segments and five screens, the
   outfit the poses were shot in, and the five named poses the kit expects. */
const TEMPLATE_SCRIPT = {"gaps":{"lead":0.3,"first":0.6,"between":0.8,"tail":2.2},"segments":[{"id":"seg0","wav":"seg0.wav","phrases":["فكرة وتطبيق"]},{"id":"seg1","wav":"seg1.wav","phrases":["اكتب الكود ده في موبايلك وشوف هيحصل إيه."]},{"id":"seg2","wav":"seg2.wav","phrases":["خمس أكواد مكتوبة جوه موبايلك من غير أي تطبيق","وكل واحد فيهم بيشتغل على تليفون معين","فخلينا ناخدهم واحد واحد ونشوف النتيجة"]},{"id":"seg3","wav":"seg3.wav","phrases":["أول كود، سامسونج بس","اكتب نجمة شباك صفر شباك","بيفتح اختبار الشاشة والألوان واللمس","قبل ما تشتري موبايل مستعمل"]},{"id":"seg4","wav":"seg4.wav","phrases":["تاني كود، أندرويد","نجمة شباك نجمة شباك أربعة ستة تلاتة ستة شباك نجمة شباك نجمة","بيفتح معلومات الجهاز والشبكة والبطارية","وممكن يكون مقفول على جهازك"]},{"id":"seg5","wav":"seg5.wav","phrases":["تالت كود، آيفون بس","نجمة شباك تلاتة آلاف وواحد شباك واحد تلاتة أربعة خمسة شباك نجمة","بيفتح معلومات الشبكة والإشارة"]},{"id":"seg6","wav":"seg6.wav","phrases":["رابع كود، على أي موبايل","نجمة شباك صفر ستة شباك","بيطلعلك رقم الـIMEI، رقم الجهاز نفسه","صوره واحفظه، بيه تعرف إذا كان الجهاز مسروق"]},{"id":"seg7","wav":"seg7.wav","phrases":["خامس كود، على أي موبايل","نجمة شباك واحد وعشرين شباك","بيعرض حالة تحويل المكالمات","ومش كاشف تجسس، ده استعلام على الشبكة بس"]},{"id":"seg8","wav":"seg8.wav","phrases":["الفكرة بسيطة، والتطبيق هو اللي بيفرق"]},{"id":"seg9","wav":"seg9.wav","phrases":["جرّبهم وقولي ظهرلك إيه","وبكرة: فيديو جديد"]}],"screens":[{"at":"seg3","template":"panel","data":{"title":"الكود الأول","big":"*#0*#","sub":"سامسونج بس","rows":[{"label":"الألوان","value":"أحمر أخضر أزرق"},{"label":"اللمس","value":"كل نقطة على الشاشة"},{"label":"قبل ما تشتري","value":"موبايل مستعمل"}]}},{"at":"seg4","template":"panel","data":{"title":"الكود التاني","big":"*#*#4636#*#*","sub":"أندرويد — وممكن يكون مقفول","rows":[{"label":"الشبكة","value":"الإشارة والقوة"},{"label":"البطارية","value":"الحرارة والصحة"},{"label":"الاستخدام","value":"كل تطبيق لوحده"}]}},{"at":"seg5","template":"panel","data":{"title":"الكود التالت","big":"*#3001#12345#*","sub":"آيفون بس","rows":[{"label":"السيل","value":"التردد والبرج"},{"label":"الإشارة","value":"قوة الاستقبال"},{"label":"الشبكة","value":"الجيل الرابع والخامس"}]}},{"at":"seg6","template":"panel","data":{"title":"الكود الرابع","big":"*#06#","sub":"على أي موبايل","rows":[{"label":"الرقم","value":"خمستاشر رقم"},{"label":"صوره","value":"واحفظه معاك"},{"label":"بيه تعرف","value":"لو الجهاز مسروق"}]}},{"at":"seg7","template":"panel","data":{"title":"الكود الخامس","big":"*#21#","sub":"على أي موبايل، لو الشبكة بتدعمه","rows":[{"label":"مفيش تحويل","value":"الوضع طبيعي"},{"label":"فيه تحويل","value":"بيظهر الرقم"},{"label":"مش انت اللي عملته","value":"شيله من الإعدادات"}]}}]};
/* which of his uploaded poses plays which role. the kit names the five roles; a pose
   that is not in this table travels by id and the worker can name it itself. */
const POSE_ROLE = {
  'day-07__pose-my2gn102ok0u': 'finger-up',
  'day-07__pose-my2gmzdea42c': 'palms-up',
  'day-07__pose-ok-f91856f3': 'ok-sign',
  'day-07__pose-my2gn0i9nuoc': 'arms-crossed',
  'day-07__pose-my2gn1gwe33b': 'hands-open',
  'day-07__pose-my2gmzyktduu': 'thumbs-up',
  'day-07__pose-my2gn1xm2e03': 'hand-on-chest',
  /* day 8 - the white hoodie set, in the order he uploaded them */
  'day-08__pose-my4guaiejjgf': 'ok-sign',
  'day-08__pose-my4gubt0rtoy': 'palms-up',
  'day-08__pose-my4gudm8yc53': 'thumbs-up',
  'day-08__pose-my4guea0l7vi': 'hands-open',
  'day-08__pose-my4guewsmw0w': 'arms-crossed',
  'day-08__pose-my4gufkvzcpg': 'hands-pocket',
  /* day 9 - the blue shirt set */
  'day-09__pose-my4jy2hm39bf': 'hands-open',
  'day-09__pose-my4jy53p43iq': 'ok-sign',
  'day-09__pose-my4jy6qvg9yc': 'finger-up',
  'day-09__pose-my4jy7rrussj': 'palms-up',
  'day-09__pose-my4jy8n8pfwn': 'arms-crossed'
};
function buildRenderSpec(d, payload) {
  const id = dayDocId(d.day);
  const ptr = d.hookImage || null;
  /* a pose document can name its own role and order (poseRole/poseOrder, written on
     the pose itself), so a new day's set does not need a code change to travel named;
     the table stays as the fallback for the sets that predate the fields. */
  const poses = (payload.poses || [])
    .map(p => ({ role: p.role || p.poseRole || POSE_ROLE[p.id] || '', id: p.id, url: p.url, order: (typeof p.poseOrder === 'number' ? p.poseOrder : null) }))
    .sort((a, b) => ((a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order)))
    .map(p => ({ role: p.role, id: p.id, url: p.url }));
  /* the tease line is the film's last segment and it has its own frame, so the
     request has to carry it as the last line of the narration even when the box was
     saved without it - otherwise the voice and the closing frame disagree */
  const teaseLine = String(fieldVal(d, 'tease', d.tease || '') || '').trim();
  const narrRaw = String(fieldVal(d, 'narration', d.narration || '') || '').trim();
  const narrLast = narrRaw.split(/\n+/).map(x => x.trim()).filter(Boolean).slice(-1)[0] || '';
  const narration = (teaseLine && narrLast !== teaseLine) ? (narrRaw ? narrRaw + '\n' + teaseLine : teaseLine) : narrRaw;
  return {
    dayId: id,
    /* 'current' renders the old design; the template the film is built on is 5, which
       the kit calls green */
    template: 'green',
    title: String(d.title || ''),
    hook: String(hookText(d) || ''),
    hookWords: hookWords(d),
    /* the garment comes from the day's own clothing fields, which were set from the
       poses he actually shot: a spec that hardcodes a garment renders clothes the
       film's own stills do not wear. no brand saved is a real answer, sent as null. */
    outfit: { type: (payload.outfit && payload.outfit.type) || 'hoodie', color: (payload.outfit && payload.outfit.color) || '', colorName: (payload.outfit && payload.outfit.colorName) || '' },
    logo: (payload.outfit && payload.outfit.logoId) ? { id: payload.outfit.logoId, size: payload.outfit.logoSize || 'large', ink: payload.outfit.logoInk || '' } : null,
    gaps: TEMPLATE_SCRIPT.gaps,
    segments: TEMPLATE_SCRIPT.segments,
    screens: TEMPLATE_SCRIPT.screens,
    narration: narration,
    poster: { hookWords: [], posterUpload: 'days/' + id + '__poster', url: (ptr && ptr.url) || '', bytes: (ptr && ptr.bytes) || 0, frame: 0 },
    /* the frames he can see and change on the page are the frames the film is built
       from: each slot travels as a fetchable link, its hold, and the hash of the
       bytes. a slot with no published file yet, or one whose bytes could not be
       hashed, is left out rather than sent as a link that will not resolve - the
       renderer falls back to its approved edit for a slot it is not given, so the
       film is always whole. */
    frames: frameSlotsFor(d.day).map(sl => {
      const f = frameAt(d.day, sl.role);
      /* a typing segment travels as its run: the segment's url is the first still,
         its hash is that still's hash, and the stills ride beside it with their own
         holds. every other segment travels as one picture, exactly as before. */
      const run = stillRunFor(sl);
      const url = run ? run[0].url : frameFileUrl(f);
      const sha = run ? run[0].sha256 : (url ? (FRAME_SHA.get(url) || '') : '');
      const stale = sha && FRAME_STALE[sl.role] === sha;
      const entry = { role: sl.role, url: url, hold: sl.hold,
        sha256: sha, from: sl.from, to: sl.to, id: (f && f.id) || '', present: !!(url && sha && !stale) };
      if (run) entry.stills = run.map(st => ({ url: st.url, sha256: st.sha256, hold: st.hold }));
      return entry;
    }).filter(x => x.present),
    poses: poses,
    notes: {
      wavs: 'ten 48 kHz mono wavs, seg0..seg9, spoken from narration and the segment phrases',
      screens_source: 'phones.py: dialer() + samsung_test()/testing_menu()/field_test()/imei_dialog()/forwarding_dialog()',
      poster: 'frame 0 is the uploaded hook picture as it is, no crop and no text over it'
    }
  };
}
/* ---------- the day's audio ----------
   the voice is recorded and published outside the page; the page's job is to hand
   the renderer the exact file it has to mux, with its hash and its length, and to
   say so plainly when there is none - a silent film that looks finished is worse
   than a refusal he can read. */
function dayAudioUrl(n) { return 'uploads/' + dayDocId(n) + '/track.wav'; }
async function dayAudio(n) {
  const url = dayAudioUrl(n);
  try {
    const res = await fetch(url + '?t=' + Date.now(), { cache: 'no-store' });
    if (!res.ok) return null;
    const buf = await res.arrayBuffer();
    if (!buf.byteLength) return null;
    const dig = await crypto.subtle.digest('SHA-256', buf);
    const sha256 = Array.prototype.map.call(new Uint8Array(dig), b => ('0' + b.toString(16)).slice(-2)).join('');
    const durationSec = await new Promise(resolve => {
      try {
        const a = document.createElement('audio');
        a.preload = 'metadata';
        a.onloadedmetadata = () => resolve(Math.round((a.duration || 0) * 1000) / 1000);
        a.onerror = () => resolve(null);
        a.src = url;
      } catch (e) { resolve(null); }
    });
    return { url: url, sha256: sha256, durationSec: durationSec };
  } catch (e) { return null; }
}
async function requestRender(n, auto) {
  askNotifyPermission();
  const d = state.days.find(x => x.day === n); if (!d) return;
  const en = LANG === 'en';
  if (!state.live || lockInfo(d).locked) { toast(T('lockToast')); return; }
  /* a second press while the last request is still queued or running would replace
     that document with set() and the worker would lose the one it is working on. he
     will press twice out of impatience; the second press says so instead. */
  let busyStatus = '';
  try {
    const bs = await state.db.collection('renders').doc(dayDocId(n)).get({ source: 'server' });
    if (bs && bs.exists) busyStatus = String((bs.data() || {}).status || '');
  } catch (_e) { busyStatus = String((state.renders[dayDocId(n)] || {}).status || ''); }
  if (busyStatus === 'queued' || busyStatus === 'running') {
    /* nothing here promises a finish: with no scheduled runner a queued request can wait, and
       telling him to "wait for it to finish" would be a promise the platform cannot keep. */
    const msgBusy = en
      ? 'The request is still waiting for the renderer — nothing new was sent.'
      : 'الطلب لسه مستني الريندرر — مفيش حاجة جديدة اتبعتت.';
    logPush('noop', 'طلب رندر', msgBusy, { dayId: dayDocId(n) });
    toast(msgBusy, 8000);
    return;
  }
  /* what the button reads to decide there is speech: the narration saved on the
     document, then the server copy when this tab is old, and only then what he is
     typing right now. it used to read the field, and a field can hold an empty
     draft left behind by a re-render - which refused day 7, a day whose paragraph
     is 739 characters long and whose film was built from it. a draft is never
     allowed to blank a saved narration either, so this check runs before any save. */
  const savedNarr = String(d.narration || '').trim();
  let narrText = savedNarr;
  let narrServer = savedNarr ? savedNarr.length : 0;
  if (!narrText) {
    try {
      const fresh = await state.db.collection('days').doc(dayDocId(n)).get({source:'server'});
      const freshText = fresh && fresh.exists ? String((fresh.data() || {}).narration || '').trim() : '';
      narrServer = freshText.length;
      if (freshText) { narrText = freshText; d.narration = freshText; }
    } catch (_e) {}
  }
  const draftNarrText = String(((draftOf(n) || {}).narration || {}).value || '').trim();
  if (!narrText && draftNarrText) narrText = draftNarrText;
  try { logPush('noop', 'طلب رندر', (LANG === 'en' ? 'what the button read: saved ' : 'اللي الزرار قريه: المحفوظ ') + savedNarr.length + (LANG === 'en' ? ' chars, server ' : ' حرف، السيرفر ') + narrServer + (LANG === 'en' ? ', draft ' : '، المسودة ') + draftNarrText.length, { dayId: dayDocId(n) }); } catch (_e) {}
  if (!narrText) {
    const msgNarr = en
      ? 'No narration recorded for this day, so there is nothing to speak. Write the narration first — nothing was sent.'
      : 'مفيش كلام متسجل لليوم ده، فمفيش حاجة تتقال. اكتب الكلام الأول — الطلب مابعتش.';
    logPush('fail', 'طلب رندر', msgNarr, { dayId: dayDocId(n) });
    toast(msgNarr, 9000);
    paintRender(n);
    return;
  }
  /* what he picked is what he wants rendered. a brand he chose and did not press
     Save for is saved here, exactly like a text edit, and only then is the
     request built. refusing instead sent him to a save button in another block,
     and the request that did go out carried no brand at all. */
  const stagedOutfit = Object.keys(draftOf(n)).filter(k => ['shirtType', 'shirtColor', 'logoId', 'logoSize', 'logoInk'].indexOf(k) >= 0);
  if (stagedOutfit.length) {
    await saveDraft(n, stagedOutfit);
    logPush('ok', 'طلب رندر', 'اللبس اللي اخترته اتحفظ الأول (' + stagedOutfit.join(' · ') + ')', { dayId: dayDocId(n) });
  }
  /* text edits are what he wrote, so they go in first */
  if (draftCount(n)) {
    const pending = Object.keys(draftOf(n)).map(k => (draftOf(n)[k].label || k)).join(' · ');
    await saveDraft(n);
    logPush('ok', 'طلب رندر', 'اتحفظ الأول: ' + pending, { dayId: dayDocId(n) });
  }
  const id = dayDocId(n);
  const cur = state.renders[id] || {};
  /* the press answers itself at once: nothing else on this page waits for a round
     trip to tell him the button was taken */
  state.pressAck = state.pressAck || {};
  state.pressAck[n] = { at: Date.now(), txt: en ? 'Saving…' : 'جاري الحفظ…' };
  paintRender(n);
  /* the version comes from the document on the server, not from whatever this
     tab last saw: two presses must never write the same version twice */
  let serverVersion = 0;
  try {
    const snap = await state.db.collection('renders').doc(id).get();
    if (snap && snap.exists) serverVersion = Number((snap.data() || {}).version) || 0;
  } catch (e) { /* offline: fall back to what is in memory */ }
  /* his picture is its own document now, and this tab may have been opened before
     he uploaded it. a press must never send a request with no picture just because
     the tab is old: read the picture document fresh and take it from there. */
  let POSTER_LINK = '';
  try {
    const ps = await state.db.collection('days').doc(id + '__poster').get({source:'server'});
    POSTER_LINK = ps.exists ? String((ps.data() || {}).url || '') : '';
    const pd = ps.exists ? String((ps.data() || {}).data || '') : '';
    if (!pd && ps.exists && String((ps.data() || {}).url || '')) d.posterFile = String((ps.data() || {}).url || '');
    if (/^data:image\//.test(pd) && pd !== d.posterData) {
      d.posterData = pd;
      d.posterFile = '';
      logPush('ok', 'صورة الهوك', LANG === 'en' ? 'taken from the saved day, not from this tab' : 'اتقرأت من اليوم المحفوظ، مش من التاب');
    } else if (!pd && d.posterData) {
      d.posterData = '';
    }
  } catch (e) { /* offline: the tab copy is all there is */ }
  if (!POSTER_LINK && d.hookImage && d.hookImage.url) POSTER_LINK = String(d.hookImage.url);
  if (d.hookImage && !d.hookImage.url && d.hookImage.bytes) logPush('noop', LANG === 'en' ? 'Hook poster' : 'صورة الهوك', (LANG === 'en' ? 'stored in the day, no published link yet — ' : 'محفوظة في اليوم، لسه من غير لينك منشور — ') + Math.round(d.hookImage.bytes / 1024) + ' KB');
  const version = Math.max(Number(cur.version) || 0, serverVersion) + 1;
  const ch = d.choices || {};
  const o = outfitNow(n, true);
  /* the garment he picked is what gets sent. this used to be hardcoded to 'hoodie'
     on the reasoning that the renderer only draws a hoodie - so every day he set a
     shirt on came back a hoodie and nothing said why. if the renderer cannot draw
     what he chose, it must refuse and say so, not quietly draw something else. */
  /* the clothing controls are off the page now, so a day with no saved colour is
     normal: the look comes from his hook picture. the request still carries the
     outfit it knows about, and nothing is refused for a missing colour. */
  if (!o.color) logPush('noop', 'طلب رندر', LANG === 'en' ? 'no saved colour - the look comes from the hook picture' : 'مفيش لون محفوظ — الشكل جاي من صورة الهوك');
  /* a brand is his choice, not a requirement: no brand is a valid outfit and it
     is sent as an empty value, which is a fact the renderer can read. */
  if (!o.logoId) logPush('noop', 'طلب رندر', 'من غير براند — الطلب بيتبعت كده');
  const outfit = { type: clothKey(fieldVal(d, 'shirtType', ch.shirtType)) || 'hoodie', color: o.color, colorName: o.colorName, logoId: o.logoId, logoSize: o.logoSize, logoInk: o.logoInk };
  /* the six poses belong to the renderer, keyed on its side: the page sends the
     set id and nothing else. filenames from channel/assets/poses are not these. */
  const POSE_SET_ID = 'george-six-v1';
  const payload = {
    dayId: id, day: n, status: 'queued', progress: 0, message: LANG === 'en' ? 'Queued' : 'في الطابور', version,
    requestedAt: serverTs(), startedAt: null, finishedAt: null, error: null,
    videoUrl: null, posterUrl: null, durationSec: null, renderedAt: null,
    script: {
      title: fieldVal(d, 'title', d.title),
      hook: fieldVal(d, 'hook', hookText(d)),
      hookWords: hookWords(d),
      hookImages: hookImagesOf(d),
      narration: fieldVal(d, 'narration', d.narration || ''),
      cta: fieldVal(d, 'cta', d.cta || ''),
      ctaLine1: fieldVal(d, 'ctaLine1', ch.ctaLine1 || ''),
      ctaLine2: fieldVal(d, 'ctaLine2', ch.ctaLine2 || ''),
      outfit,
      templateId: templateKeyOf(d),
      poseSetId: POSE_SET_ID,
      /* his own first screen, when he uploaded one: the renderer draws the video
         on top of it instead of composing a poster of its own */
      posterUpload: /^data:image\//.test(d.posterData || '') ? d.posterData : ''
    },
    outfit,
    logoId: o.logoId,
    logoSize: o.logoSize,
    logoInk: o.logoInk,
    /* which of the five designs this block of five uses */
    templateId: templateKeyOf(d),
    templateBlock: blockOf(n),
    poseSetId: POSE_SET_ID,
    scriptSig: scriptSig(d)
  };
  /* his uploaded first screen travels with the request. the renderer cannot read
     the day document, so the picture itself goes in the request: `posterUpload`
     carries the stored image, and `poster.upload` is the same value for a reader
     that looks for it there. a day with no upload carries neither field - an empty
     string would read as "there is an upload" and paste nothing. */
  /* a picture published as a file travels as its link: 132 KB of base64 inside a
     request is a document the renderer cannot read, and three copies of it is what
     kept day seven queued all night. the bytes stay only for a picture that has no
     link yet. */
  let upPoster = POSTER_LINK || (/^data:image\//.test(d.posterData || '') ? String(d.posterData) : '');
  if (!POSTER_LINK && upPoster.length > 38000) {
    const small = await shrinkForRequest(upPoster);
    if (small) {
      upPoster = small;
      logPush('ok', LANG === 'en' ? 'Hook poster' : 'صورة الهوك', (LANG === 'en'
        ? 'the request carries a smaller copy of it (' + Math.round(small.length / 1024) + ' KB) — the full picture stays in the day'
        : 'الطلب رايح بنسخة أصغر من الصورة (' + Math.round(small.length / 1024) + ' كيلو) — الأصل الكامل محفوظ في اليوم'));
    }
  }
  /* the renderer reads the request with a limit of about fifty thousand characters.
     a picture sent as bytes can blow past that on its own, and then the request is
     written, never read, and the day sits queued for hours while he waits. when the
     picture has no published link and is too big to travel, the press is refused
     here with the reason and the fix, instead of quietly sending something that
     cannot be read. */
  if (!POSTER_LINK && upPoster.length > 40000) {
    const msg = en
      ? 'The hook picture is not published as a file yet, and sending it inside the request makes it too big for the renderer to read (' + Math.round(upPoster.length / 1024) + ' KB). Nothing was sent.'
      : 'صورة الهوك لسه مش منشورة كملف، ولو راحت جوه الطلب هتكبر عليه ومش هتتقرا (' + Math.round(upPoster.length / 1024) + ' كيلو). الطلب مابعتش.';
    logPush('fail', 'طلب رندر', msg, { dayId: id });
    toast(msg, 9000);
    paintRender(n);
    return;
  }
  if (!POSTER_LINK && upPoster) logPush('noop', 'طلب رندر', (en ? 'the picture travels inside the request (' : 'الصورة رايحة جوه الطلب (') + Math.round(upPoster.length / 1024) + (en ? ' KB, under the limit)' : ' كيلو، تحت الحد)'));
  /* his own poses travel as links. one that is still being published is not a
     reason to send a request the renderer cannot use: the press is refused with
     what is missing and how long ago it was uploaded. */
  if (state.live && poseUploadsOf(n) === null) await loadPoseUploads(n);
  if (state.live && framesOf(n) === null) await loadFrames(n);
  const poseList = poseUploadsOf(n) || [];
  const posePending = poseList.filter(p => !p.url);
  if (posePending.length && !auto) {
    /* he drops a pose and presses straight away: that is how he works. refusing him
       there is the worst answer. the pose is flagged for publishing, he is told in
       one line, and the page presses again by itself the moment the link lands. */
    for (const p of posePending) {
      try { await state.db.collection('days').doc(p.id).update({publishRequested: new Date().toISOString()}); } catch (e) {}
    }
    state.poseWait = state.poseWait || {};
    state.poseWait[n] = { since: Date.now(), count: posePending.length };
    const msg2 = en
      ? 'Publishing your pose image now. The render starts by itself the moment it is up — you do not need to press again.'
      : 'صورتك بتروح للنشر دلوقتي. الرندر بيبدأ لوحده أول ما تتنشر — مش محتاج تدوس تاني.';
    logPush('ok', 'طلب رندر', msg2, { dayId: id });
    toast(msg2, 9000);
    paintRender(n);
    waitForPoses(n);
    return;
  }
  if (posePending.length && auto) {
    logPush('fail', 'طلب رندر', (en ? 'the pose is still publishing — press again in a minute' : 'الصورة لسه بتتنشر — دوس تاني بعد دقيقة'), { dayId: id });
    return;
  }
  /* the pose carries its own role and order when the document names them, so a day
     whose set was never added to POSE_ROLE still travels with named roles. */
  payload.poses = poseList.filter(p => p.url)
    .map(p => ({ id: p.id, url: p.url, role: p.poseRole || p.role || '', order: (typeof p.poseOrder === 'number' ? p.poseOrder : null) }))
    .sort((a, b) => ((a.order == null ? 99 : a.order) - (b.order == null ? 99 : b.order)));
  if (payload.poses.length) logPush('ok', 'طلب رندر', (en ? payload.poses.length + ' pose image(s) travel as links' : payload.poses.length + ' صورة وضعية رايحة كروابط'));
  if (POSTER_LINK) payload.posterUploadUrl = POSTER_LINK;
  if (upPoster) {
    payload.posterUpload = upPoster;
    payload.poster = { upload: upPoster };
    payload.posterUploadPath = 'days/' + id + '__poster';
    logPush('ok', LANG === 'en' ? 'Render request' : 'طلب رندر', (LANG === 'en' ? 'his uploaded poster travels with it, ' : 'صورته المرفوعة رايحة مع الطلب، ') + Math.round(upPoster.length / 1024) + ' KB', { dayId: id });
  }
  /* the hashes the request will carry are read from the published files, so they
     are fetched once here and the spec is built from them */
  try { await primeFrameHashes(n); } catch (e) { appLog('error', 'frame-hash', String((e && e.message) || e)); }
  /* the spec travels inside the request: the worker runs render_day.py on it */
  /* the stills have to be in the request, not only on the page: one read of the
     renderer's own manifest before the spec is built, so a typing segment never
     travels without its run */
  try { await loadStillManifest(); } catch (e) { appLog('error', 'still-manifest', String((e && e.message) || e)); }
  try { payload.spec = buildRenderSpec(d, payload); } catch (e) { appLog('error', 'render-spec', String((e && e.message) || e)); }
  /* the film's voice: the published track for this day, with its hash and length, or
     null. the worker refuses a request with no audio instead of rendering a silent
     film, so the absence is logged here where he can read it. */
  try { payload.audio = await dayAudio(n); } catch (e) { payload.audio = null; }
  if (payload.spec) payload.spec.audio = payload.audio;
  if (!payload.audio) logPush('noop', 'طلب رندر', LANG === 'en' ? 'no published audio for this day (' + dayAudioUrl(n) + ') — the worker will refuse this request' : 'مفيش ملف صوت منشور لليوم ده (' + dayAudioUrl(n) + ') — العامل هيرفض الطلب', { dayId: id });
  else logPush('ok', 'طلب رندر', (LANG === 'en' ? 'audio travels with the request: ' : 'الصوت رايح مع الطلب: ') + dayAudioUrl(n) + ' · ' + String(payload.audio.sha256 || '').slice(0, 8) + ' · ' + (payload.audio.durationSec == null ? '?' : payload.audio.durationSec + (LANG === 'en' ? ' s' : ' ث')), { dayId: id });
  /* the script block and the spec must not disagree about the last thing said */
  if (payload.spec && payload.script) payload.script.narration = payload.spec.narration;
  /* the film is built from the spec, so the request's own outfit and logo fields and
     the day are brought to the spec before it is sent: two answers to "what is he
     wearing" is how a navy hoodie got rendered on a white t-shirt day. */
  try {
    const sp = payload.spec;
    if (sp && sp.outfit) {
      payload.outfit = Object.assign({}, payload.outfit, { type: sp.outfit.type, color: sp.outfit.color, colorName: sp.outfit.colorName, logoId: (sp.logo && sp.logo.id) || '', logoSize: (sp.logo && sp.logo.size) || '' });
      payload.logoId = (sp.logo && sp.logo.id) || '';
      payload.logoSize = (sp.logo && sp.logo.size) || '';
      const ch = d.choices || {};
      if (ch.shirtType !== sp.outfit.type || ch.shirtColor !== sp.outfit.color || ch.logoId !== payload.logoId || ch.logoSize !== payload.logoSize) {
        const nextCh = Object.assign({}, ch, { shirtType: sp.outfit.type, shirtColor: sp.outfit.color, shirtColorName: sp.outfit.colorName, logoId: payload.logoId, logoSize: payload.logoSize });
        d.choices = nextCh;
        await state.db.collection('days').doc(id).update({ choices: nextCh, logoId: payload.logoId, logoSize: payload.logoSize });
        logPush('ok', LANG === 'en' ? 'Outfit' : 'اللبس', (LANG === 'en' ? 'the day now matches the spec: ' : 'اليوم بقى مطابق للـspec: ') + sp.outfit.type + ' · ' + sp.outfit.colorName);
      }
    }
  } catch (e) { appLog('error', 'render-outfit', String((e && e.message) || e)); }
  try {
    await state.db.collection('renders').doc(id).set(payload);
    state.renders[id] = { ...payload, requestedAt: { toMillis: () => Date.now() } };
    state.pressAck[n] = { at: Date.now(), txt: LANG === 'en' ? 'Saved — rendering' : 'تم الحفظ — جاري التجهيز' };
    paintRender(n);
    toast(LANG === 'en' ? 'Request saved with the current hook — the worker picks it up in its next cycle (up to 5 min)' : 'الطلب اتسجل بالهوك الحالي — العامل بياخده في أقرب دورة (٥ دقايق كتير)', 5000);
    logPush('ok', 'طلب رندر', 'v' + version + ' اتبعت', { dayId: id });
    refreshRenderState(true);
  } catch (e) {
    appLog('error', 'render-request', String((e && e.message) || e), { stack: e && e.stack });
    if (state.pressAck) delete state.pressAck[n];
    logPush('fail', 'طلب رندر', 'ما اتبعتش: ' + String((e && e.message) || e), { dayId: id });
    toast(LANG === 'en' ? 'The request was not sent. Try again.' : 'الطلب مابعتش. جرّب تاني.');
  }
}
const RENDER_STAGES = [[5, 'بيكتب السكريبت', 'Writing the script', 1], [20, 'بيجهز الصوت', 'Preparing the audio', 61], [35, 'بيعمل الشاشات', 'Building the screens', 65], [90, 'بيركب الفيديو', 'Assembling the video', 142], [95, 'بيترمّز', 'Encoding', 144], [100, 'بيرفع', 'Uploading', 154]];
const RENDER_TOTAL = 154;
function renderStage(pct) {
  const i = RENDER_STAGES.findIndex(x => pct < x[0]);
  const st = RENDER_STAGES[i === -1 ? RENDER_STAGES.length - 1 : i];
  return { pct, ar: st[1], en: st[2], estSec: st[3] };
}
function renderSeen(id, data) {
  const prev = state.renderSeen[id];
  if (!prev || prev.progress !== data.progress || prev.status !== data.status) state.renderSeen[id] = { progress: data.progress, status: data.status, at: Date.now() };
}
function startMs(r) {
  if (r && r.requestedAt && r.requestedAt.toMillis) return r.requestedAt.toMillis();
  const seen = state.renderSeen[r && r.dayId];
  return seen ? seen.at : null;
}
function fmtRemain(sec) {
  sec = Math.max(0, Math.round(sec));
  const m = Math.floor(sec / 60), s2 = sec % 60;
  return (LANG === 'en' ? m + ':' + String(s2).padStart(2, '0') + ' left' : 'باقي حوالي ' + perfNum(m) + ':' + String(s2).padStart(2, '0'));
}
function paintLook(n) {
  const d = state.days.find(x => x.day === n); if (!d) return;
  const ch = d.choices || {};
  const type = fieldVal(d, 'shirtType', ch.shirtType) || '';
  const color = String(fieldVal(d, 'shirtColor', ch.shirtColor) || '');
  const typeKey = clothKey(type);
  document.querySelectorAll('[data-type]').forEach(b => {
    if (Number(b.dataset.type) !== n) return;
    const item = CLOTHES.find(c => c.key === b.dataset.val);
    b.classList.toggle('on', !!item && item.ready && b.dataset.val === typeKey);
  });
  document.querySelectorAll('[data-color]').forEach(b => { if (Number(b.dataset.color) === n) b.classList.toggle('on', String(b.dataset.hex).toLowerCase() === color.toLowerCase()); });
  const hexIn = document.querySelector('[data-custom-hex]');
  if (hexIn && document.activeElement !== hexIn) hexIn.value = color;
  const pick = document.querySelector('[data-custom-pick]');
  if (pick && /^#[0-9a-fA-F]{6}$/.test(color)) pick.value = color;
}
function outfitText(o) {
  if (!o) return '';
  const name = o.colorName || ((SHIRT_COLORS.find(c => String(c.hex).toLowerCase() === String(o.color || '').toLowerCase()) || {}).name) || o.color || '';
  return [clothLabel(o.type), name].filter(Boolean).join(' · ');
}
function outfitLine(d, r, id, en) {
  const ch = d.choices || {};
  const chosenType = clothKey(fieldVal(d, 'shirtType', ch.shirtType));
  const chosenItem = CLOTHES.find(c => c.key === chosenType);
  const notReady = chosenItem && !chosenItem.ready;
  const chosenLogo = fieldVal(d, 'logoId', ch.logoId || d.logoId) || '';
  const chosenLogoSize = chosenLogo ? (fieldVal(d, 'logoSize', ch.logoSize) || 'small') : '';
  const logoItem = logoById(chosenLogo);
  const brandText = logoItem ? ' · ' + logoItem.name + ' (' + (chosenLogoSize === 'large' ? (en ? 'large' : 'كبير') : (en ? 'small' : 'صغير')) + ')' : '';
  const chosen = outfitText({ type: chosenType, color: fieldVal(d, 'shirtColor', ch.shirtColor) }) + brandText
    + (notReady ? (en ? ' (not available yet — renders as a shirt)' : ' (مش متاح لسه — هيتولّد بقميص)') : '');
  const fromDoc = r && r.outfit && (r.outfit.colorName || r.outfit.color) ? r.outfit : null;
  const fromSheet = r && (r.outfitColorName || r.outfitColor) ? { type: r.outfitType, color: r.outfitColor, colorName: r.outfitColorName } : null;
  const rendered = fromDoc || fromSheet || (PLAYABLE_MEDIA[id] || {}).outfit || null;
  let renderedText = rendered ? outfitText(rendered) : '';
  if (rendered && rendered.logoId) {
    const li = logoById(rendered.logoId);
    renderedText += ' · ' + (li ? li.name : rendered.logoId) + ' (' + (rendered.logoSize === 'large' ? (en ? 'large' : 'كبير') : (en ? 'small' : 'صغير')) + ')';
  }
  const swHex = rendered && /^#[0-9a-fA-F]{6}$/.test(String(rendered.color || '')) ? rendered.color : '';
  const sw = swHex ? '<span class="outfit-sw" style="background:' + esc(swHex) + '"></span>' : '';
  if (renderedText && chosen && renderedText !== chosen) {
    return (en ? 'Chosen: ' : 'المختار: ') + esc(chosen) + ' — ' + (en ? 'in the last render: ' : 'في آخر نسخة: ') + sw + esc(renderedText);
  }
  if (renderedText) return (en ? 'Outfit in the last render: ' : 'اللبس في آخر نسخة: ') + sw + esc(renderedText);
  if (chosen) return (en ? 'Requested outfit: ' : 'اللبس المطلوب: ') + esc(chosen) + (en ? ' (not recorded in the render)' : ' (مش مسجل في آخر نسخة)');
  return en ? 'Outfit: not set' : 'اللبس: مش محدد';
}
/* how long a render really takes: measured, not promised. every finished render
   records requestedAt -> renderedAt and the countdown counts from the median of
   those. the one real measurement so far is day-4 v4 at 696 s, which is the
   starting value until more arrive. */
const RENDER_TIME_KEY = 'ga.render.times';
/* measured on the renderer's completed runs: audio 0.6 s, poster 10 s, poses 40 s,
   frames and encode 48 s, mux 1.3 s, plus spec, upload and closing the row — about
   110 s from pickup to done, plus a poll wait of up to 60 s, typically 30 s. so a
   normal run is about 2:20 and anything under that is not an overrun. */
const RENDER_TIME_DEFAULT = 30;
const RENDER_TIME_MIN = 8;
const RENDER_TIME_MAX = 600;
function renderTimes() {
  try {
    const a = JSON.parse(localStorage.getItem(RENDER_TIME_KEY) || '[]');
    return Array.isArray(a) ? a.map(Number).filter(n => Number.isFinite(n) && n >= RENDER_TIME_MIN && n <= RENDER_TIME_MAX) : [];
  } catch (e) { return []; }
}
function recordRenderTime(sec) {
  const n = Math.round(Number(sec));
  /* a run that waited an hour in the queue is not a measurement of how long a
     render takes, so it is not allowed to move the estimate */
  if (!Number.isFinite(n) || n < RENDER_TIME_MIN || n > RENDER_TIME_MAX) return;
  const base = renderTimes();
  /* the first measurement keeps the day-4 one as a prior, so one new render
     nudges the estimate instead of replacing it */
  const a = (base.length ? base : [RENDER_TIME_DEFAULT]).concat([n]).sort((x, y) => x - y).slice(-10);
  try { localStorage.setItem(RENDER_TIME_KEY, JSON.stringify(a)); } catch (e) {}
}
function renderEstimateSec(r) {
  /* the renderer records its own stage timings on a run; when the document holds
     them, the estimate comes from those instead of any older sample */
  const st = (r && (r.stages || r.timings)) || null;
  if (st && typeof st === 'object') {
    const total = Number(st.totalSec || st.total || st.endToEndSec || 0);
    if (Number.isFinite(total) && total >= RENDER_TIME_MIN && total <= RENDER_TIME_MAX) return Math.round(total);
  }
  const a = renderTimes().sort((x, y) => x - y);
  if (!a.length) return RENDER_TIME_DEFAULT;
  const mid = Math.floor(a.length / 2);
  return a.length % 2 ? a[mid] : Math.round((a[mid - 1] + a[mid]) / 2);
}
/* what is left, from the render document's own timestamps. it never counts below
   zero and it never restarts: past the estimate it reports how long it has
   actually been, and whether the pipeline ever produced a row for this version. */
/* a finished row that arrived after the request was sent settles that request.
   the renderer numbered its own row lower than the queued request and never wrote
   the higher version at all, so the document sat on "queued" while a real video
   existed and the page kept saying the request was never taken. */
function sheetDoneAfter(id, r) {
  const done = state.rendersDone[id];
  if (!done || !done.version) return null;
  const at = done.renderedAt && done.renderedAt.toMillis ? done.renderedAt.toMillis() : (Date.parse(String(done.renderedAt || '')) || null);
  if (!at) return null;
  const sent = startMs(r);
  if (sent && at + 1000 < sent) return null;
  return done;
}
/* a request the renderer is holding has a reason, and the reason is what he
   needs to read - not an implication that the worker is dead. the worker records
   it on the request; any of these keys is taken, the first one that has text. */
function holdReason(r) {
  if (!r) return '';
  const keys = ['refusalReason', 'refusal', 'holdReason', 'heldReason', 'reason', 'heldMessage'];
  for (const k of keys) {
    const v = r[k];
    if (typeof v === 'string' && v.trim()) return v.trim();
  }
  const st = String(r.status || '').toLowerCase();
  if ((st === 'held' || st === 'refused') && typeof r.message === 'string' && r.message.trim()) return r.message.trim();
  return '';
}
function renderClock(r, id) {
  const est = renderEstimateSec(r);
  const sent = startMs(r);
  const version = Number(r && r.version) || 0;
  const sheetV = Number(SHEET_MAX[id]) || 0;
  if (!sent) return { est, sent: null, elapsed: null, left: null, over: false, ignored: false, version, sheetV };
  const elapsed = Math.max(0, Math.round((Date.now() - sent) / 1000));
  const left = Math.max(0, est - elapsed);
  const over = elapsed >= est;
  const ignored = over && SHEET_OK && version > 0 && sheetV < version && !sheetDoneAfter(id, r);
  return { est, sent, elapsed, left, over, ignored, version, sheetV };
}
function renderLeftText(c) {
  const en = LANG === 'en';
  if (c.left === null) return en ? 'Waiting for the renderer' : 'مستني الريندرر';
  if (c.over) {
    const mins = Math.floor(c.elapsed / 60);
    const waited = mins >= 1 ? (en ? 'it has been ' + perfNum(mins) + ' min' : 'عدّى عليه ' + perfNum(mins) + ' دقيقة') : (en ? 'it has been ' + perfNum(c.elapsed) + ' sec' : 'عدّى عليه ' + perfNum(c.elapsed) + ' ثانية');
    return (en ? 'Taking longer than usual — ' : 'بياخد أطول من المعتاد — ') + waited;
  }
  const s = Math.round(c.left);
  if (s >= 90) {
    const m = Math.round(s / 60);
    const word = m === 2 ? (en ? 'two minutes' : 'دقيقتين') : (m <= 10 ? (en ? perfNum(m) + ' minutes' : perfNum(m) + ' دقايق') : (en ? perfNum(m) + ' minutes' : perfNum(m) + ' دقيقة'));
    return en ? 'About ' + word + ' until the video is done' : 'فاضل ' + word + ' والفيديو يخلص';
  }
  if (s >= 50) return en ? 'About a minute until the video is done' : 'فاضل دقيقة والفيديو يخلص';
  const tens = Math.max(10, Math.round(s / 10) * 10);
  return en ? 'About ' + tens + ' seconds until the video is done' : 'فاضل ' + perfNum(tens) + ' ثانية والفيديو يخلص';
}
/* what the render sheet and the published files say about this day, in one line.
   the day's own status field is his bookkeeping; this is the truth about the video,
   and it is what stops a finished day from reading as pending. */
function renderState(n) {
  const id = dayDocId(n);
  const en = LANG === 'en';
  const cur = currentRender(n) || {};
  const running = cur.status === 'queued' || cur.status === 'running';
  const done = state.rendersDone[id] || null;
  const v = Number(done && done.version) || 0;
  const listed = !!REPO_MEDIA[id] || !!REPO_MEDIA_ERR[id];
  const published = v ? !!repoMediaFile(id, v, 'video') : false;
  const when = done && done.renderedAt && done.renderedAt.toMillis ? done.renderedAt.toMillis() : (done ? (Date.parse(String(done.renderedAt || '')) || 0) : 0);
  let text;
  if (v && published) text = (en ? 'Ready: version ' : 'جاهز: نسخة ') + perfNum(v) + (when ? ' · ' + formatCairoClock(when) : '');
  else if (v) text = listed
    ? (en ? 'Version ' : 'نسخة ') + perfNum(v) + (en ? ' finished on the sheet — its files are not on the page yet' : ' خلصت على الشيت — ملفاتها لسه متنشرتش على الصفحة')
    : (en ? 'Ready: version ' : 'جاهز: نسخة ') + perfNum(v);
  else if (running) text = (en ? 'Rendering version ' : 'بتتجهز نسخة ') + perfNum(Number(cur.version) || 0);
  else text = en ? 'No finished version yet' : 'لسه مفيش نسخة جاهزة';
  if (running && v) text += (en ? ' · a new version is rendering' : ' · وفيه نسخة جديدة بتتجهز');
  return { text, v, published, running, tone: (v && published) ? 'ok' : (running ? 'wait' : 'none') };
}
function renderStateChip(n) {
  const rs = renderState(n);
  const c = rs.tone === 'ok' ? '#34d399' : rs.tone === 'wait' ? '#f5c542' : '#94a3b8';
  return `<div class="rstate" id="rstate" style="display:flex;align-items:center;gap:8px;margin:8px 0 2px;padding:9px 12px;border-radius:10px;background:rgba(255,255,255,.04);border:1px solid rgba(255,255,255,.08);font-size:13px;font-weight:700;color:#e2e8f0"><span style="width:8px;height:8px;border-radius:50%;flex:0 0 8px;background:${c}"></span><span>${esc(rs.text)}</span></div>`;
}
/* the render sheet arrives after the day page is drawn: the state line has to
   follow it, or the page keeps saying "nothing ready yet" about a version that
   finished and is published */
function refreshRenderStateChip() {
  const m = (location.hash || '').match(/^#\/day\/(\d+)/);
  if (!m) return;
  const el = document.getElementById('rstate');
  if (!el) return;
  const n = Number(m[1]);
  el.outerHTML = renderStateChip(n);
}
function renderStateText(n) { const s = renderState(n); return 'آخر نسخة: ' + (s.v ? s.v : '—') + (s.published ? ' (ملفاتها على الصفحة)' : (s.v ? ' (ملفاتها لسه متنشرتش)' : '')) + (s.running ? ' · فيه طلب جديد شغال' : ''); }
/* the row is the truth about a finished version. this compares what the day holds
   now with what that version was rendered from, so the page can say "ready" and
   stop asking for a press that can only produce the same file again. */
function normWordsSig(a) { return (Array.isArray(a) ? a : []).map(w => String((w && w.text) || '').trim() + '|' + String((w && w.color) || '')).join(','); }
function renderMatchesContent(d, r) {
  if (!d || !r || String(r.status) !== 'done' || !Number(r.version)) return false;
  const sc = r.script || {};
  const ch = d.choices || {};
  const hookNow = String(hookText(d) || '').trim();
  const hookThen = String(sc.hook || '').trim();
  const wordsNow = normWordsSig(hookWords(d));
  const wordsThen = normWordsSig(sc.hookWords);
  const o = sc.outfit || {};
  const colorNow = String(fieldVal(d, 'shirtColor', ch.shirtColor || '') || '');
  const typeNow = String(ch.shirtType || ch.garment || '');
  const hookSame = !hookThen || hookNow === hookThen;
  const wordsSame = !wordsThen || wordsNow === wordsThen;
  const colorSame = !o.color || String(o.color) === colorNow;
  const typeSame = !o.type || String(o.type) === typeNow;
  return hookSame && wordsSame && colorSame && typeSame;
}
/* the look is his hook picture now, so the render panel says that instead of
   describing garments and brands that are no longer chosen on the page */
function lookLine(d, en) {
  /* the pointer on the day is proof the picture exists even when this device has
     not read the picture bytes yet: a slow or failed read used to tell him there
     was no hook picture while his picture was sitting on the day. */
  const ptr = (d && d.hookImage) || null;
  const has = !!hookPic(d) || !!(ptr && (ptr.doc || ptr.url || Number(ptr.bytes) > 0));
  return has
    ? (en ? 'The look: your uploaded hook picture is the first frame.' : 'الشكل: صورة الهوك اللي رفعتها هي أول فريم.')
    : (en ? 'No hook picture yet. Upload one above and the video is made from it.' : 'مفيش صورة هوك مرفوعة. ارفع صورة فوق، والفيديو هيتعمل منها.');
}
/* the bar, the press acknowledgement and the done state, under the button */
function paintLive(n, progressBlock) {
  const live = document.getElementById('renderLive');
  if (!live) return;
  const ack = state.pressAck && state.pressAck[n];
  const ackLine = (ack && (Date.now() - ack.at) < 20000)
    ? `<div class="rrow"><strong>${esc(ack.txt || '')}</strong></div>`
    : '';
  const st = state.renders[dayDocId(n)] || {};
  const done = progressBlock.indexOf('rprog-done') >= 0;
  live.innerHTML = ackLine + progressBlock;
  live.style.display = (ackLine || progressBlock) ? '' : 'none';
  live.classList.toggle('is-done', done);
  if (done && !live.dataset.greened) {
    live.dataset.greened = '1';
    try { toast(LANG === 'en' ? 'The film is on the page' : 'الفيلم على الصفحة', 6000); } catch (e) {}
  }
  if (!done) delete live.dataset.greened;
}
  /* the renderer cannot write Firestore, so its start line is carried into the render
     document as text and read here: "started v21 at 16:30:26, render id v21-...".
     the date is today's, because the line is written the moment it starts. */
function parseStartLine(txt) {
  const m = String(txt || '').match(/started\s+v?(\d+)\s+at\s+(\d{1,2}):(\d{2}):(\d{2})/i);
  if (!m) return null;
  const now = new Date();
  let ms = new Date(now.getFullYear(), now.getMonth(), now.getDate(), Number(m[2]), Number(m[3]), Number(m[4]), 0).getTime();
  if (ms > Date.now() + 60000) ms -= 86400000;
  return { version: Number(m[1]) || 0, ms: ms };
}

function paintRender(n) {
  const box = document.getElementById('renderPanel');
  if (!box) return;
  const d = state.days.find(x => x.day === n) || {};
  const id = dayDocId(n);
  const stored = currentRender(n) || {};
  const settled = (stored.status === 'queued' || stored.status === 'running') ? sheetDoneAfter(id, stored) : null;
  const r = settled ? Object.assign({}, stored, { status: 'done', progress: 100, version: settled.version,
    videoUrl: settled.videoUrl || '', posterUrl: settled.posterUrl || '', durationSec: settled.durationSec || null,
    renderedAt: settled.renderedAt || null, error: null }) : stored;
  const rDone = (r.status === 'done') ? r : (mediaRender(n) || {});
  const en = LANG === 'en';
  const baseMeta = PLAYABLE_MEDIA[id] || {};
  const meta = Object.assign({ version: baseMeta.version, durationSec: baseMeta.durationSec, renderedAt: baseMeta.renderedAt, posterUrl: baseMeta.poster }, (d.choices || {}).renderMeta || {});
  const isQueued = r.status === 'queued';
  const isRunning = r.status === 'running';
  const running = isQueued || isRunning;
  const held = !running && !!(holdReason(r) && String(r.status || '').toLowerCase() !== 'done');
  const pct = Math.max(0, Math.min(100, Math.round(Number(r.progress) || 0)));
  const video = rDone.videoUrl ? playableUrl(id, 'video', rDone.videoUrl, rDone.version) : (d.videoUrl || repoMedia(n).video || '');
  /* the day's own poster outranks a path kept on the day's renderMeta: that field is
     written when a render finishes and is not rewritten when a newer film is put on
     the page, so a stale one pointed the panel at v20's cover under a v21 film. */
  const poster = rDone.posterUrl ? playableUrl(id, 'poster', rDone.posterUrl, rDone.version) : (posterFor(d) || meta.posterUrl || '');
  const locked = !state.live || lockInfo(d).locked;
  const label = video ? (en ? 'Render again' : 'جهّز تاني') : (en ? 'Render the video' : 'جهّز الفيديو');
  const v = Number(Math.max(Number(rDone.version) || 0, Number(meta.version) || 0)) || 0;
  const dur = Number(rDone.durationSec) || Number(meta.durationSec) || 0;
  const when = rDone.renderedAt || meta.renderedAt;
  const whenMs = when && when.toMillis ? when.toMillis() : (typeof when === 'number' ? when : (Date.parse(when || '') || null));
  /* the banner used to compare the newest history row's time with the render's
     time, so any edit after a render - even one that only restored the same text -
     claimed the script had changed. a render now records the script it was built
     from; the banner compares that record with the script on the page. a render
     that carries no record (one the page did not request) says nothing. */
  const sig = rDone.scriptSig || r.scriptSig || '';
  const stale = v > 0 && !!sig && sig !== scriptSig(d);
  /* a film older than the frames on the page is not the film the page is describing */
  const framesStale = (v > 0 || r.status === 'done') ? framesNewerThanRender(n, Object.assign({}, r, { spec: (r.spec || (state.renders[id] || {}).spec || null) })) : '';
  const stage = renderStage(pct);
  const st = startMs(r);
  const seen = state.renderSeen[id] || {};
  const stalled = isRunning && seen.at && (Date.now() - seen.at) > 6 * 60000;
  const remain = st ? Math.max(0, RENDER_TOTAL - Math.max((Date.now() - st) / 1000, stage.estSec)) : null;
  const stageName = en ? stage.en : stage.ar;
  /* ---------- the press, as four states ----------
     recorded -> waiting for the renderer -> publishing -> on the page.
     100 is tied to the published file, never to a clock: a bar that fills on a
     timer ends up sitting full over the old film, which is the failure this
     whole panel exists to avoid. */
  const wantV = Number(r.version) || 0;
  const onPage = wantV > 0 && !!(repoMediaFile(id, wantV, 'video'));
  const finished = r.status === 'done' || r.status === 'publishing' || !!settled;
  const phase = onPage ? 'ready' : finished ? 'publishing' : (running ? 'waiting' : 'idle');
  const sentTxt = st ? (en ? 'Sent ' : 'اتبعث ') + formatCairoClock(st) : '';
  const barBlock = (w, anim) => `<div class="rbar"><span style="width:${w}%${anim ? ';animation:rwait 6s ease-out both' : ''}"></span></div>`;
  /* the four things he reads are all the render's own state: when the request was
     recorded, what is left, what time it should be done, and the percentage done.
     none of them comes from a timer. while the renderer has not reported a
     percentage there is no honest finish time, so the panel says that in words
     instead of inventing one. */
  const realPct = Number(r.progress);
  const hasReal = r.status === 'running' && Number.isFinite(realPct) && realPct > 0;
  const startLine = parseStartLine(r.startLine || r.start_line || '');
  const startedMs = (r.startedAt && r.startedAt.toMillis ? r.startedAt.toMillis() : (typeof r.startedAt === 'number' ? r.startedAt : 0)) || (startLine ? startLine.ms : 0);
  const recMs = r.requestedAt && r.requestedAt.toMillis ? r.requestedAt.toMillis() : (typeof r.requestedAt === 'number' ? r.requestedAt : 0);
  const recClock = recMs ? formatCairoClock(recMs) : '';
  const elapsedSec = startedMs ? Math.max(0, (Date.now() - startedMs) / 1000) : 0;
  /* the estimate is his own measured render time - the median of the renders this
     page has actually seen finish - never a number made up for the occasion */
  const estSec = (function () { try { return renderEstimateSec(r); } catch (e) { return RENDER_TIME_DEFAULT; } })();
  const livePct = hasReal ? realPct : (startedMs && estSec ? Math.min(99, Math.max(1, Math.round(elapsedSec / estSec * 100))) : 0);
  const etaSec = hasReal && startedMs && realPct < 100
    ? Math.max(0, elapsedSec * (100 - realPct) / realPct)
    : (startedMs && estSec ? Math.max(0, estSec - elapsedSec) : null);
  const etaClock = etaSec != null ? formatCairoClock(Date.now() + etaSec * 1000) : '';
  const remainLine = etaSec != null
    ? (en ? 'About ' + Math.max(1, Math.round(etaSec / 60)) + ' min left' : 'فاضل حوالي ' + perfNum(Math.max(1, Math.round(etaSec / 60))) + ' دقيقة')
    : '';
  const progressBlock = phase === 'waiting'
    ? `<div class="rprog">${barBlock(hasReal ? Math.round(realPct) : 0, false)}
        <div class="rrow"><strong>${recClock ? (en ? 'Request recorded at ' : 'الطلب اتسجل الساعة ') + esc(recClock) : (en ? 'Request recorded' : 'الطلب اتسجل')}</strong></div>
        ${startedMs
          ? `<div class="rrow"><span class="muted small">${en ? 'Rendering — ' : 'بيتجهز — '}${perfNum(Math.round(livePct))}%${hasReal ? '' : (en ? ' (estimated from his own renders)' : ' (تقدير من أزمنة الريندر بتاعته)')}</span></div>
             <div class="rrow"><span class="muted small">${en ? 'Started ' : 'بدأ '}${esc(formatCairoClock(startedMs))}${etaSec != null ? (en ? ' · ' : ' · ') + esc(remainLine) + (etaClock ? (en ? ', should finish around ' : ' · المفروض يخلص الساعة ') + esc(etaClock) : '') : ''}</span></div>`
          : `<div class="rrow"><span class="muted small">${en ? 'Waiting for the renderer to start — no percentage before it starts' : 'مستني الريندرر يبدأ — مفيش نسبة قبل ما يبدأ'}</span></div>
             <div class="rrow"><span class="muted small">${recMs ? (en ? 'In the queue for ' : 'فات في الطابور ') + perfNum(Math.max(0, Math.round((Date.now() - recMs) / 60000))) + (en ? ' min without starting' : ' دقيقة من غير ما يبدأ') : ''}</span></div>`}</div>`
    : phase === 'publishing'
    ? `<div class="rprog">${barBlock(90, false)}
        <div class="rrow"><strong>${en ? 'The video is ready — publishing' : 'الفيديو جاهز — جاري النشر'}</strong></div>
        <div class="rrow"><span class="muted small">${en ? 'Uploading to the page. It switches over by itself — nothing to press.' : 'بيترفع على الصفحة، والصفحة هتقلب عليه لوحدها — مفيش حاجة تدوسها.'}</span></div></div>`
    : phase === 'ready'
    ? `<div class="rprog rprog-done">${barBlock(100, false)}
        <div class="rrow rdone"><span class="rdone-tick">✓</span><strong>${en ? 'Finished — the film is on the page' : 'خلص — الفيلم على الصفحة'}</strong></div></div>`
    : '';
  /* the live subscription repaints this panel on every document update, and a
     rebuild of this markup throws away the <video> element - which is what stopped
     his film two or three seconds in. nothing is replaced unless something it shows
     has actually changed. */
  const panelSig = [phase, wantV, onPage, video, poster, r.status, String(stale), String(framesStale), String(locked),
    (state.pressAck && state.pressAck[n] && state.pressAck[n].txt) || '', (state.poseWait && state.poseWait[n]) ? 'w' : ''].join('|');
  if (box.dataset.sig === panelSig && box.querySelector('video, a.vlink')) {
    paintLive(n, progressBlock);
    return;
  }
  box.dataset.sig = panelSig;
  box.innerHTML = `<h4>${en ? 'Today\u2019s video' : 'فيديو اليوم'}</h4>
    ${(state.poseWait && state.poseWait[n]) ? `<p class="rneeds">${en ? 'Publishing your pose image… the render starts by itself when it is up (' : 'صورتك بتروح للنشر… الرندر بيبدأ لوحده أول ما تتنشر ('}${Math.round((Date.now() - state.poseWait[n].since) / 1000)}${en ? 's)' : ' ث)'}</p>` : ''}
    ${held ? `<p class="rerr">${en ? 'This request is held' : 'الطلب موقوف'}${holdReason(r) ? ' — ' + esc(holdReason(r)) : ''}</p>` : ''}
    ${r.status === 'failed' ? (r.error
      ? `<p class="rerr">${en ? 'The render failed' : 'التجهيز فشل'} — ${esc(r.error)}</p>
      <p class="muted small">${en ? 'Nothing is running. Fix what the line above asks for, then press “Render again”.' : 'مفيش حاجة شغالة. ظبط اللي مكتوب فوق، وبعدين اضغط «جهّز تاني».'}</p>`
      : (String(r.message || '').trim()
        ? `<p class="rerr">${en ? 'This request is on hold' : 'الطلب موقوف'} — ${esc(String(r.message).trim())}</p>
      <p class="muted small">${en ? 'Nothing is wrong on your side, and nothing is running: the renderer set this request aside. Press “Render again” when the reason above is cleared.' : 'مفيش حاجة غلط عندك، ومفيش رندر شغال: الريندرر وقّف الطلب ده. اضغط «جهّز تاني» لما السبب اللي فوق يتشال.'}</p>`
        : `<p class="rerr">${en ? 'The render failed' : 'التجهيز فشل'}</p>
      <p class="muted small">${en ? 'Nothing is running. Fix what the line above asks for, then press “Render again”.' : 'مفيش حاجة شغالة. ظبط اللي مكتوب فوق، وبعدين اضغط «جهّز تاني».'}</p>`)) : ''}
    ${'' /* no second cover here: the preview above is the poster he edits, and a
         copy of the stored file below it is a second answer to "what does my poster
         look like" - it showed the old one next to the new one. one poster, the
         preview, and the video. */}
    ${video ? (/^https?:\/\//i.test(video) && !/\.(mp4|webm|m4v|mov)(\?|$)/i.test(video)
        ? `<a class="vlink" href="${esc(video)}" target="_blank" rel="noopener"><span class="vplay">▶</span><span>${en ? 'Watch the video' : 'شاهد الفيديو'}</span></a>`
        : `<p class="muted small" style="margin:6px 0 0">${en ? 'The film is beside the hook at the top of the page.' : 'الفيلم فوق جنب الهوك في أول الصفحة.'}</p>` + (!onPage && (running || finished)
          ? `<p style="margin:6px 0 0"><span class="btn btn-ghost" style="display:inline-flex;opacity:.45;cursor:default" aria-disabled="true">⬇ ${en ? 'Download (publishing)' : 'نزّل الفيلم (بيتنشر)'}</span></p>`
          : `<p style="margin:6px 0 0"><a class="btn btn-ghost" style="display:inline-flex" href="${esc(video)}" download="${esc('day-' + String(n).padStart(2, '0') + '-v' + (Number(v) || 0) + '.mp4')}" rel="noopener">⬇ ${en ? 'Download the film' : 'نزّل الفيلم'}</a></p>`)) : ''}
    ${stale ? `<p class="rneeds">${en ? 'The script changed after the last render — render again' : 'عدّلت السكربت بعد آخر نسخة — محتاج توليد جديد'}</p>` : ''}
    ${framesStale ? `<p class="rneeds">${en ? 'This film was built before the frames changed (' + framesStale + ') — press render again to build it from the frames above.' : 'الفيلم ده اتبنى قبل ما الفريمات تتغير (' + framesStale + ') — اضغط «جهّز» تاني عشان يتبنى من الفريمات اللي فوق.'}</p>` : ''}
    ${!String(fieldVal(d, 'narration', d.narration || '') || d.narration || '').trim() ? `<p class="rneeds">${en ? 'No narration recorded yet — write the narration before pressing, or there is nothing to speak.' : 'مفيش كلام متسجل لسه — اكتب الكلام قبل ما تدوس، وإلا مفيش حاجة هتتقال.'}</p>` : ''}
    <p class="muted small">${lookLine(d, en)}</p>
    ${(video || v) ? `<p class="muted small">${v ? (en ? 'Version ' : 'نسخة ') + perfNum(v) : ''}${dur ? ' · ' + perfNum(Math.round(dur * 10) / 10) + (en ? ' sec' : ' ثانية') : ''}${whenMs ? ' · ' + timeLabel(new Date(whenMs).toISOString()) : ''}</p>` : ''}`;
  paintLive(n, progressBlock);
  setTimeout(() => verifyPosterNodes(document), 0);
}

/* ---------- صفحة اليوم ---------- */
/* ---------- an emoji he made himself (Genmoji) ----------
   A Genmoji is not a Unicode character, it is an image, and a text field will not
   hold it. So the hook carries a word-token {img1} where the picture goes, and the
   picture itself is stored with the day as a data URL. The preview draws it, the
   render request carries it, and the renderer draws it at the token. */
const HOOK_TOKEN = /^\{img(\d+)\}$/;
const HOOK_IMG_MAX_BYTES = 300 * 1024;
function hookImagesOf(d) { const m = (d && d.choices || {}).hookImages; return (m && typeof m === 'object') ? m : {}; }
function hookImageFor(d, token) { const m = hookImagesOf(d); const k = String(token || '').trim(); return HOOK_TOKEN.test(k) ? String(m[k] || '') : ''; }
function nextHookImageToken(d) {
  const m = hookImagesOf(d); let n = 1;
  Object.keys(m).forEach(k => { const x = Number((HOOK_TOKEN.exec(k) || [])[1]) || 0; if (x >= n) n = x + 1; });
  return '{img' + n + '}';
}
/* square, transparent, small: what the renderer wants, and what keeps the whole
   day document far below Firestore's 1 MiB */
function downscaleHookImage(file) {
  return new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onerror = () => reject(new Error('read'));
    fr.onload = () => {
      const im = new Image();
      im.onerror = () => reject(new Error('decode'));
      im.onload = () => {
        const sizes = [256, 192, 128, 96];
        for (const side of sizes) {
          const cv = document.createElement('canvas');
          cv.width = side; cv.height = side;
          const ctx = cv.getContext('2d');
          const sc = Math.min(side / im.width, side / im.height);
          const w = Math.max(1, Math.round(im.width * sc)), h = Math.max(1, Math.round(im.height * sc));
          ctx.drawImage(im, Math.round((side - w) / 2), Math.round((side - h) / 2), w, h);
          const url = cv.toDataURL('image/png');
          if (url.length * 0.75 <= HOOK_IMG_MAX_BYTES) return resolve(url);
        }
        resolve(null);
      };
      im.src = String(fr.result || '');
    };
    fr.readAsDataURL(file);
  });
}
async function addHookImage(day, file) {
  const d = state.days.find(x => x.day === Number(day));
  if (!d || !file) return;
  if (!state.live) { toast(LANG === 'en' ? 'Not connected' : 'الصفحة مش متصلة'); return; }
  try {
    const dataUrl = await downscaleHookImage(file);
    if (!dataUrl) { toast(LANG === 'en' ? 'That image is too big even after shrinking' : 'الصورة كبيرة — جرّب صورة أصغر'); return; }
    const token = nextHookImageToken(d);
    const map = Object.assign({}, hookImagesOf(d), { [token]: dataUrl });
    await patchDay(d, 'hookImages', map, LANG === 'en' ? 'Hook emoji image' : 'إيموجي الهوك', true);
    /* never say "saved" for a write the document did not take: a locked day
       refuses the write, and a page that reports success for it is lying to him */
    if (!hookImagesOf(d)[token]) {
      logPush('fail', 'إيموجي الهوك', 'الصورة ما اتحفظتش — اليوم مقفول أو الصفحة مش متصلة');
      toast(LANG === 'en' ? 'The image was not saved - this day is locked' : 'الصورة ما اتحفظتش — اليوم مقفول');
      renderDay(d.day);
      return;
    }
    insertHookToken(d, token);
    logPush('ok', 'إيموجي الهوك', 'اتحفظت صورة ' + token + ' (' + Math.round(dataUrl.length * 0.75 / 1024) + ' كيلوبايت)');
    renderDay(d.day);
  } catch (e) {
    logPush('fail', 'إيموجي الهوك', (e && e.message) || 'upload');
    toast(LANG === 'en' ? 'The image was not added' : 'الصورة ما اتضافتش');
  }
}
/* the token goes where his cursor is, so the picture lands where he meant it */
function insertHookToken(d, token) {
  const line = document.querySelector('[data-hook-line="' + d.day + '"]');
  if (line) {
    /* put the picture where the caret is, then let the normal input path save it */
    try { line.focus(); } catch (e) {}
    const sel = window.getSelection();
    let range = sel && sel.rangeCount ? sel.getRangeAt(0) : null;
    if (!range || !line.contains(range.startContainer)) {
      range = document.createRange();
      range.selectNodeContents(line);
      range.collapse(false);
    }
    range.deleteContents();
    const img = document.createElement('img');
    img.className = 'hook-em';
    img.dataset.token = token;
    img.src = (hookImagesOf(d) || {})[token] || '';
    img.alt = token;
    range.insertNode(img);
    const after = document.createTextNode(' ');
    img.parentNode.insertBefore(after, img.nextSibling);
    const r2 = document.createRange();
    r2.setStartAfter(after); r2.collapse(true);
    sel.removeAllRanges(); sel.addRange(r2);
    line.dispatchEvent(new Event('input', { bubbles: true }));
    return;
  }
  const f = document.querySelector('[data-edit="' + d.day + '"][data-field="hook"]');
  if (!f) return;
  const v = String(f.value || '');
  const at = (typeof f.selectionStart === 'number') ? f.selectionStart : v.length;
  const before = v.slice(0, at), after = v.slice(at);
  const sep = (before && !/\s$/.test(before)) ? ' ' : '';
  /* the token has to stand alone as a word, or the renderer and the card read it
     as part of the neighbouring word and draw the text instead of the picture */
  const sepAfter = (after && !/^\s/.test(after)) ? ' ' : '';
  f.value = before + sep + token + sepAfter + after;
  f.dispatchEvent(new Event('input', { bubbles: true }));
}
(function tplStyles() {
  try {
    if (document.getElementById('tplCss')) return;
    const st = document.createElement('style');
    st.id = 'tplCss';
    st.textContent = '.tpl-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px;margin-top:10px}'
      + '.tpl-card{display:flex;flex-direction:column;gap:6px;padding:6px 6px 7px;border:1px solid rgba(255,255,255,.14);border-radius:12px;background:rgba(255,255,255,.04);color:#cbd5e1;font:inherit;cursor:pointer;transition:border-color .15s,box-shadow .15s}'
      + '.tpl-card:hover{border-color:rgba(245,197,66,.55)}'
      + '.tpl-thumb{position:relative;display:block}'
      + '.tpl-thumb img{width:100%;aspect-ratio:9/16;object-fit:cover;display:block;border-radius:8px;background:#0b1424}'
      + '.tpl-tick{position:absolute;top:6px;right:6px;width:22px;height:22px;border-radius:50%;background:var(--gold,#f5c542);color:#06101f;font-size:13px;font-weight:900;display:none;align-items:center;justify-content:center}'
      + '.tpl-card .tpl-name{font-size:12.5px;font-weight:700;text-align:center}'
      + '.tpl-card.on{border-color:var(--gold,#f5c542);box-shadow:0 0 0 2px rgba(245,197,66,.55);color:#fff}'
      + '.tpl-card.on .tpl-tick{display:flex}'
      + '.tpl-card.on .tpl-name{color:var(--gold,#f5c542)}'
      + '@media(max-width:900px){.tpl-grid{grid-template-columns:repeat(3,minmax(0,1fr))}}'
      + '@media(max-width:560px){.tpl-grid{grid-template-columns:repeat(2,minmax(0,1fr))}}'
      + 'body.light .tpl-card{background:#fff;border-color:rgba(15,23,42,.12);color:#334155}'
      + 'body.light .tpl-card.on{border-color:#b8860b;box-shadow:0 0 0 2px rgba(184,134,11,.25);color:#0f172a}'
      + 'body.light .tpl-card.on .tpl-name{color:#8a6508}';
    document.head.appendChild(st);
  } catch (e) {}
})();
(function hookImgStyles() {
  try {
    if (document.getElementById('hookImgCss')) return;
    const st = document.createElement('style');
    st.id = 'hookImgCss';
    st.textContent = '.hook-em{height:1em;width:auto;vertical-align:-.15em;display:inline-block}'
      + '.hook-img-row{display:flex;align-items:center;gap:10px;margin-top:8px;flex-wrap:wrap}'
      + '.hook-img-pick{cursor:pointer}'
      + '.hook-img-list{display:flex;gap:8px;margin-top:8px;flex-wrap:wrap}'
      + '.hook-img-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 8px;border:1px solid rgba(255,255,255,.16);border-radius:8px;cursor:pointer;font-size:11px}'
      + '.hook-img-chip img{height:22px;width:22px;object-fit:contain}'
      + '.hook-line{min-height:38px;padding:9px 11px;border:1px solid rgba(255,255,255,.14);border-radius:10px;background:rgba(255,255,255,.03);color:#f1f5f9;font:inherit;line-height:1.7;outline:none;white-space:pre-wrap;word-break:break-word}'
      + '.hook-line:focus{border-color:#f5c542}'
      + '.hook-line .hook-em{height:1.1em;width:auto;vertical-align:-.2em;display:inline-block;margin:0 1px}';
    document.head.appendChild(st);
  } catch (e) {}
})();
/* the hook he edits is a line of text with his pictures in it. a text input
   cannot hold an image, so the field is an editable line that draws {img1} as the
   picture itself, at the height of the text, and the text behind it still carries
   the plain token - which is what gets saved, sent and rendered. */
function hookInlineHtml(d, text) {
  const imgs = hookImagesOf(d);
  const parts = String(text || '').split(/(\{img\d+\})/g);
  return parts.map(part => {
    if (!part) return '';
    if (HOOK_TOKEN.test(part) && imgs[part]) {
      return `<img class="hook-em" data-token="${esc(part)}" src="${esc(imgs[part])}" alt="${esc(part)}">`;
    }
    return esc(part);
  }).join('');
}
function hookFieldHtml(d, value, DIS) {
  return `<input type="hidden" data-edit="${d.day}" data-field="hook" data-label="${T('hook')}" value="${esc(value)}"${DIS}>
    <div class="hook-line" data-hook-line="${d.day}" contenteditable="${DIS ? 'false' : 'true'}" spellcheck="false" dir="rtl">${hookInlineHtml(d, value)}</div>`;
}
/* what the editable line says, back as the plain string he would have typed */
function hookLineText(el) {
  let out = '';
  el.childNodes.forEach(n => {
    if (n.nodeType === 3) { out += n.textContent; return; }
    if (n.nodeType !== 1) return;
    if (n.dataset && n.dataset.token) { out += n.dataset.token; return; }
    if (n.tagName === 'BR') { out += '\n'; return; }
    out += n.textContent;
  });
  return out;
}
function hookEditor(d, lk, DIS) {
  const words = liveHookWords(d);
  const en = LANG === 'en';
  const pick = state.hookPick && state.hookPick.day === d.day ? state.hookPick.i : -1;
  const locked = lk.locked || !state.live;
  /* the poster on the page is a file the renderer made, and it carries the colours
     of the version it was rendered from. when he changes a colour after that, the
     chips show his new setting and the poster still shows the old one - which reads
     as "the page ignored me". say which is which instead of letting him guess. */
  const doneRow = state.rendersDone[dayDocId(d.day)] || {};
  const doneAt = doneRow.renderedAt && doneRow.renderedAt.toMillis ? doneRow.renderedAt.toMillis() : (Date.parse(String(doneRow.renderedAt || '')) || 0);
  /* only a colour or hook edit counts here: the newest history row is usually the
     render result itself, and counting that would warn him on every day */
  const colourEdit = (d.history || []).find(h => /ألوان|الهوك|Hook|colour/i.test(String((h && h.field) || '')));
  const lastEdit = colourEdit ? (Date.parse(String(colourEdit.at || '')) || 0) : 0;
  const newerThanRender = !!(doneAt && lastEdit > doneAt + 1000);
  const renderNote = !doneRow.version ? '' : (newerThanRender
    ? `<div class="muted small" style="margin-top:6px;color:#f5c542">${en
        ? 'These colours are saved and will be on the poster of the next version - the poster above is version ' + perfNum(doneRow.version) + '.'
        : 'الألوان دي محفوظة وهتظهر على بوستر النسخة الجديدة — البوستر اللي فوق من نسخة ' + perfNum(doneRow.version) + '.'}</div>`
    : '');
  return `<div class="hook-words-wrap"><span class="hw-label">${en ? 'Hook word colours' : 'ألوان كلمات الهوك'}</span>
    <div class="hook-words">${words.map((w, i) => `<button type="button" class="hw-btn ${i === pick ? 'sel' : ''}" data-hw="${d.day}" data-hw-i="${i}" style="${w.color ? 'color:' + esc(w.color) + ';border-color:' + esc(w.color) : ''}"${DIS}>${esc(w.text)}</button>`).join('')}</div>
    ${locked ? '' : `<div class="hw-palette ${pick >= 0 ? 'open' : ''}">
      <span class="muted small">${en ? 'Pick a word, then its colour' : 'دوس على كلمة وبعدها اختار لونها'}</span>
      ${HOOK_COLORS.map(c => `<button type="button" class="hw-sw" style="background:${c}" data-hw-color="${d.day}" data-hw-i="${pick}" data-hex="${c}" aria-label="${c}"></button>`).join('')}
      <button type="button" class="hw-sw none" data-hw-color="${d.day}" data-hw-i="${pick}" data-hex="" aria-label="${en ? 'No colour' : 'بدون لون'}">×</button>
    </div>
    <div class="hook-img-row">
      <label class="btn btn-ghost hook-img-pick">${en ? 'Hook emoji image' : 'إيموجي صورة في الهوك'}
        <input type="file" accept="image/png,image/jpeg,image/webp,image/*" data-hook-img="${d.day}" hidden></label>
      <span class="muted small">${en ? 'pick or paste an image - it goes into the hook as an emoji' : 'اختار أو الصق صورة — بتتحول لإيموجي جوّه الهوك'}</span>
    </div>
    ${renderNote}
    ${Object.keys(hookImagesOf(d)).length ? `<div class="hook-img-list">${Object.keys(hookImagesOf(d)).map(k => `<span class="hook-img-chip" data-hook-img-del="${d.day}" data-token="${esc(k)}" title="${en ? 'tap to remove' : 'دوس عشان تشيلها'}"><img src="${esc(hookImagesOf(d)[k])}" alt=""><span>${esc(k)}</span></span>`).join('')}</div>` : ''}`}</div>`;
}
/* ---------- التمبلتات ---------- */
/* five designs for the channel, one per block of five videos. the artwork is the
   video agent's work; this page records which design a block uses, saves that on
   every day in the block like any other setting, and hands it to the render
   request so the worker knows what to draw. */
/* the first video is video 0. the five after it are 1-5 and share one design, the
   next five are 6-10 and share another; nothing about the labels 1-30 moved. «الرقم»
   is gone: its slot carries the current design. */
const TEMPLATES = [
  {key:'green', ar:'أول خمس تيام', en:'First five'},
  {key:'light', ar:'الفاتح', en:'Light'},
  {key:'mobile', ar:'الموبايل', en:'Mobile'},
  {key:'beforeafter', ar:'قبل/بعد', en:'Before / after'},
  {key:'current', ar:'الحالي', en:'Current'},
  /* the four the video agent built: each has its own finished preview still in
     templates/preview-<key>.png, so the picker shows the design itself */
  {key:'charcoal', ar:'الفحمي', en:'Charcoal'},
  {key:'terracotta', ar:'الطيني', en:'Terracotta'},
  {key:'paperband', ar:'الورقي', en:'Paper band'},
  {key:'split', ar:'المايل', en:'Split'}
];
const TEMPLATE_SIZE = 5;
/* block 1 is video 0 and videos 1-5; block 2 is 6-10; block 3 is 11-15 ... */
function blockOf(day) {
  const n = Number(day);
  return n <= TEMPLATE_SIZE ? 1 : Math.floor((n - TEMPLATE_SIZE - 1) / TEMPLATE_SIZE) + 2;
}
function blockDays(day) {
  const b = blockOf(day);
  if (b === 1) return [0, TEMPLATE_SIZE];
  const start = (b - 2) * TEMPLATE_SIZE + TEMPLATE_SIZE + 1;
  return [start, start + TEMPLATE_SIZE - 1];
}
/* a block he has not chosen for yet shows the design that block is being made in:
   the first five in the first-five design, everything after it in the current one */
function defaultTemplateFor(day) { return blockOf(day) === 1 ? 'green' : 'current'; }
function templateKeyOf(d) {
  const k = String(fieldVal(d, 'templateId', (d.choices || {}).templateId) || '');
  /* a key that no longer exists (الرقم) must fall back to the block's own design,
     not to a design he never picked */
  return TEMPLATES.some(t => t.key === k) ? k : defaultTemplateFor(d.day);
}
function templateName(key) { const t = TEMPLATES.find(x => x.key === key); return t ? (LANG === 'en' ? t.en : t.ar) : key; }
function templateBlockHtml(d, dis) {
  const en = LANG === 'en';
  const bd = blockDays(d.day);
  /* block 1 is videos 1-5. its first day is 1, never 0: there is no day zero on
     this page, and a label that said «0–5» counted a card he deleted himself. */
  const from = Math.max(1, Number(bd[0]) || 1);
  const cur = templateKeyOf(d);
  return `<div class="glass col" style="margin-top:12px" id="templateBlock">
    <h4>${en ? 'Template' : 'التمبلت'}</h4>
    <div class="tpl-grid">${TEMPLATES.map(t => `<button type="button" class="tpl-card${cur === t.key ? ' on' : ''}" data-template="${d.day}" data-val="${t.key}" aria-pressed="${cur === t.key ? 'true' : 'false'}"${dis}>
      <span class="tpl-thumb"><img src="templates/preview-${t.key}.png?v=2" alt="${esc(en ? t.en : t.ar)}" loading="lazy" decoding="async"><span class="tpl-tick" aria-hidden="true">✓</span></span>
      <span class="tpl-name">${en ? t.en : t.ar}</span>
    </button>`).join('')}</div>
    <div class="muted small" style="margin-top:6px">${en
      ? 'This choice saves on this video only. The other videos of the block keep their own design.'
      : 'الاختيار ده بيتحفظ على الفيديو ده بس. باقي فيديوهات البلوك (' + ar(from) + '–' + ar(bd[1]) + ') بتفضل على تصميمها.'}</div>
    <div style="margin-top:8px"><button type="button" class="btn btn-ghost" data-template-block="${d.day}" data-val="${cur}"${dis}>${en ? 'Apply «' + esc(templateName(cur)) + '» to the whole block (' + from + '–' + bd[1] + ')' : 'طبّق «' + esc(templateName(cur)) + '» على الخمسة كلهم (' + ar(from) + '–' + ar(bd[1]) + ')'}</button></div>
  </div>`;
}
/* a pick lands on the one video he picked it for. the block default is still
   there, but it is a separate click and it never overwrites a day he chose for */
async function setTemplate(day, key) {
  const en = LANG === 'en';
  if (!TEMPLATES.some(t => t.key === key)) return;
  const target = state.days.find(d => Number(d.day) === Number(day));
  if (!target) { toast(en ? 'No such day' : 'اليوم ده مش موجود'); return; }
  /* the write can be refused (the database has refused writes when its daily
     quota ran out). a toast that says "saved" on a refused write is a lie he
     would only find out about on the next reload. */
  const saved = await patchDay(target, 'templateId', key, en ? 'Template' : 'التمبلت', true);
  if (saved === false) { toast(en ? 'Not saved — the database refused the write' : 'ما اتحفظش — قاعدة البيانات رفضت الكتابة', 6000); return; }
  if (templateKeyOf(target) === key) {
    /* nothing to write: say that, and only that. a save that reports a change it
       did not make is the small lie that makes the honest ones worthless. */
    toast((en ? 'Nothing changed — video ' : 'مفيش تغيير — فيديو ') + ar(day) + ' · ' + templateName(key), 4000);
    return;
  }
  logPush('ok', en ? 'Template' : 'التمبلت', templateName(key) + ' — ' + (en ? 'video ' : 'فيديو ') + ar(day));
  toast((en ? 'Changed — video ' : 'تم التغيير — فيديو ') + ar(day) + ' · ' + templateName(key), 5000);
  renderPlan();
  if (location.hash === '#/day/' + day) renderDay(day);
}
async function setTemplateBlock(day, key) {
  const en = LANG === 'en';
  if (!TEMPLATES.some(t => t.key === key)) return;
  const bd = blockDays(day);
  const list = state.days.filter(d => d.day >= bd[0] && d.day <= bd[1]);
  if (!list.length) { toast(en ? 'No days in this block' : 'مفيش أيام في البلوك ده'); return; }
  logPush('ok', en ? 'Template' : 'التمبلت', templateName(key) + ' — ' + bd[0] + '–' + bd[1] + ' · ' + list.length + ' ' + (en ? 'videos' : 'فيديو'));
  let failed = 0;
  for (const d of list) { const r = await patchDay(d, 'templateId', key, en ? 'Template' : 'التمبلت', true); if (r === false) failed++; }
  if (failed) { toast((en ? 'Not saved on ' : 'ما اتحفظش على ') + ar(failed) + (en ? ' videos — the database refused the write' : ' فيديوهات — قاعدة البيانات رفضت الكتابة'), 6000); return; }
  const done = state.days.filter(d => d.day >= bd[0] && d.day <= bd[1] && templateKeyOf(d) === key).length;
  toast((en ? 'Changed — videos ' : 'تم التغيير — فيديوهات ') + ar(bd[0]) + '–' + ar(bd[1]) + ' (' + ar(done) + ' ' + (en ? 'of ' : 'من ') + ar(list.length) + ') · ' + templateName(key), 5000);
  renderPlan();
  if (location.hash === '#/day/' + day) renderDay(day);
}
/* ---------- صورة الهوك المرفوعة ---------- */
/* he designs the first screen outside and uploads it. a public page holds no
   token, so it cannot write into the repo the way the renderer does; the file is
   kept in the day document as an image blob instead - the same place the page
   already reads first for the preview, so the poster he uploaded is the poster
   the page shows. nothing else on the day is touched: one field, nothing reset. */
/* ---------- his own pose images ----------
   he asked for the door: upload the poses himself, in the outfit he wants, instead
   of us cutting them out of whatever we hold. each image is its own document beside
   the day, published to the repo as a file, and the url is written back. the render
   request carries urls only, never bytes: a pose that is still publishing blocks the
   press with the reason, so a video is never built from a picture the renderer could
   not read. the documents carry `poseDay` and no `day`, so the plan's list query
   (orderBy day) never returns them. */
function poseUploadsOf(n) {
  const m = state.poseUploads || {};
  return m[Number(n)] || null;
}
async function loadPoseUploads(n) {
  if (!state.live || !state.db) return [];
  try {
    const q = await state.db.collection('days').where('poseDay', '==', Number(n)).get({source:'server'});
    const list = q.docs.map(x => Object.assign({ id: x.id }, x.data() || {}))
      .sort((a, b) => String(a.at || '').localeCompare(String(b.at || '')));
    state.poseUploads = state.poseUploads || {};
    state.poseUploads[Number(n)] = list;
    if (location.hash === '#/day/' + Number(n)) { try { renderDay(Number(n)); } catch (e) {} }
    return list;
  } catch (e) {
    logPush('fail', LANG === 'en' ? 'Pose images' : 'صور الوضعيات', errText(e));
    return [];
  }
}
/* ---------- فيلم اليوم: الفريمات اللي الفيلم بيتبني منها ----------
   كل فريم بيتحفظ في مستنده هو، days/<day>__frame-<role>، زي صور الوضعيات بالظبط:
   الفريم بيتفتح لوحده بالحجم الكامل، ويتستبدل، ويتشال، والرندر بياخد اللي موجود. */
const FRAME_SLOTS_DAY7 = [
  { role: '01-hook', ar: '١ · الهوك', en: '1 · Hook', t: '0.00–4.97', from: 0, to: 4.97 },
  { role: '02-intro', ar: '٢ · الافتتاحية', en: '2 · Intro', t: '4.97–14.46', from: 4.97, to: 14.46 },
  { role: '03-code1-typing', ar: '٣ · الكود الأول — كتابة', en: '3 · Code 1 — typing', t: '14.46–18.54', from: 14.46, to: 18.54 },
  { role: '04-code1-result', ar: '٤ · الكود الأول — نتيجة', en: '4 · Code 1 — result', t: '18.54–24.02', from: 18.54, to: 24.02 },
  { role: '05-code2-typing', ar: '٥ · الكود التاني — كتابة', en: '5 · Code 2 — typing', t: '24.02–29.69', from: 24.02, to: 29.69 },
  { role: '06-code2-result', ar: '٦ · الكود التاني — نتيجة', en: '6 · Code 2 — result', t: '29.69–37.12', from: 29.69, to: 37.12 },
  { role: '07-code3-typing', ar: '٧ · الكود التالت — كتابة', en: '7 · Code 3 — typing', t: '37.12–41.95', from: 37.12, to: 41.95 },
  { role: '08-code3-result', ar: '٨ · الكود التالت — نتيجة', en: '8 · Code 3 — result', t: '41.95–48.36', from: 41.95, to: 48.36 },
  { role: '09-code4-typing', ar: '٩ · الكود الرابع — كتابة', en: '9 · Code 4 — typing', t: '48.36–52.84', from: 48.36, to: 52.84 },
  { role: '10-code4-result', ar: '١٠ · الكود الرابع — نتيجة', en: '10 · Code 4 — result', t: '52.84–58.82', from: 52.84, to: 58.82 },
  { role: '11-code5-typing', ar: '١١ · الكود الخامس — كتابة', en: '11 · Code 5 — typing', t: '58.82–63.93', from: 58.82, to: 63.93 },
  { role: '12-code5-result', ar: '١٢ · الكود الخامس — نتيجة', en: '12 · Code 5 — result', t: '63.93–70.67', from: 63.93, to: 70.67 },
  { role: '13-summary', ar: '١٣ · الخلاصة', en: '13 · Summary', t: '70.67–74.11', from: 70.67, to: 74.11 },
  { role: '14-cta', ar: '١٤ · الختام', en: '14 · CTA', t: '74.11–79.58', from: 74.11, to: 79.58 },
  { role: '15-tease', ar: '١٥ · التشويق', en: '15 · Tease', t: '', from: 79.58, to: 80.738 }
];
/* the holds are the manifest's, not a guess: the audio is cut to them, and a request
   carrying anything else is held by the renderer, which names the delta in
   milliseconds and renders nothing. the label under each card is drawn from the same
   numbers, so what he reads and what the request sends cannot drift apart. */
const FRAME_HOLDS_DAY7 = [
  ['01-hook', 5.537],
  ['02-intro', 8.732],
  ['03-code1-typing', 4.939],
  ['04-code1-result', 5.581],
  ['05-code2-typing', 9.332],
  ['06-code2-result', 2.884],
  ['07-code3-typing', 7.052],
  ['08-code3-result', 3.318],
  ['09-code4-typing', 3.963],
  ['10-code4-result', 7.123],
  ['11-code5-typing', 4.511],
  ['12-code5-result', 6.262],
  ['13-summary', 3.636],
  ['14-cta', 2.121],
  ['15-tease', 3.418]
];
/* every day's film is its own cut. the slots are the segments the renderer's
   manifest names, in its order, with its holds - so a day whose film is not day 7's
   film shows its own fifteen or ten cards instead of day 7's code segments. a day
   with no table shows no slots and sends no frames; nothing is invented for it. */
const FRAME_SLOTS_DAY8 = [
  { role: '01-hook', ar: '١ · الهوك', en: '1 · Hook' },
  { role: '02-problem', ar: '٢ · المشكلة', en: '2 · Problem' },
  { role: '03-iphone-one', ar: '٣ · آيفون — أول', en: '3 · iPhone 1' },
  { role: '04-iphone-two', ar: '٤ · آيفون — تاني', en: '4 · iPhone 2' },
  { role: '05-android-one', ar: '٥ · أندرويد — أول', en: '5 · Android 1' },
  { role: '06-android-two', ar: '٦ · أندرويد — تاني', en: '6 · Android 2' },
  { role: '07-samsung', ar: '٧ · سامسونج', en: '7 · Samsung' },
  { role: '08-empty-bin', ar: '٨ · السلة فاضية', en: '8 · Empty bin' },
  { role: '09-icloud-warning', ar: '٩ · تحذير آي كلاود', en: '9 · iCloud warning' },
  { role: '10-software-claim', ar: '١٠ · كلام البرامج', en: '10 · Software claim' },
  { role: '11-realistic', ar: '١١ · الواقعي', en: '11 · Realistic' },
  { role: '12-auto-backup', ar: '١٢ · النسخ التلقائي', en: '12 · Auto backup' },
  { role: '13-idea', ar: '١٣ · الفكرة', en: '13 · Idea' },
  { role: '14-cta', ar: '١٤ · الختام', en: '14 · CTA' },
  { role: '15-tease', ar: '١٥ · التشويق', en: '15 · Tease' }
];
const FRAME_HOLDS_DAY8 = [
  ['01-hook', 2.114],
  ['02-problem', 11.545],
  ['03-iphone-one', 4.550],
  ['04-iphone-two', 12.991],
  ['05-android-one', 5.560],
  ['06-android-two', 9.012],
  ['07-samsung', 5.168],
  ['08-empty-bin', 3.190],
  ['09-icloud-warning', 8.127],
  ['10-software-claim', 8.415],
  ['11-realistic', 5.040],
  ['12-auto-backup', 8.291],
  ['13-idea', 3.397],
  ['14-cta', 3.333],
  ['15-tease', 4.366]
];
const FRAME_SLOTS_DAY9 = [
  { role: '01-hook', ar: '١ · الهوك', en: '1 · Hook' },
  { role: '02-problem', ar: '٢ · المشكلة', en: '2 · Problem' },
  { role: '03-iphone-one', ar: '٣ · آيفون — أول', en: '3 · iPhone 1' },
  { role: '04-iphone-two', ar: '٤ · آيفون — تاني', en: '4 · iPhone 2' },
  { role: '05-android', ar: '٥ · أندرويد', en: '5 · Android' },
  { role: '06-cache', ar: '٦ · الكاش', en: '6 · Cache' },
  { role: '07-cleaning', ar: '٧ · التنضيف', en: '7 · Cleaning' },
  { role: '08-idea', ar: '٨ · الفكرة', en: '8 · Idea' },
  { role: '09-cta', ar: '٩ · الختام', en: '9 · CTA' },
  { role: '10-tease', ar: '١٠ · التشويق', en: '10 · Tease' }
];
const FRAME_HOLDS_DAY9 = [
  ['01-hook', 5.662],
  ['02-problem', 9.007],
  ['03-iphone-one', 19.193],
  ['04-iphone-two', 17.954],
  ['05-android', 15.992],
  ['06-cache', 10.216],
  ['07-cleaning', 5.819],
  ['08-idea', 3.514],
  ['09-cta', 2.849],
  ['10-tease', 5.058]
];
const FRAME_TABLES = {
  7: { slots: FRAME_SLOTS_DAY7, holds: FRAME_HOLDS_DAY7 },
  8: { slots: FRAME_SLOTS_DAY8, holds: FRAME_HOLDS_DAY8 },
  9: { slots: FRAME_SLOTS_DAY9, holds: FRAME_HOLDS_DAY9 },
  /* day 99 is the scratch day the render loop is proved on: it builds the same ten
     segments as day 9, from its own frame documents, which point at the day 9 files */
  99: { slots: FRAME_SLOTS_DAY9, holds: FRAME_HOLDS_DAY9 }
};
function frameSlotsFor(n) { const t = FRAME_TABLES[Number(n)]; return (t && t.slots) || []; }
function frameHoldsFor(n) { const t = FRAME_TABLES[Number(n)]; return (t && t.holds) || []; }
function stampFrameHolds(slots, holds) {
  let at = 0;
  slots.forEach((sl, i) => {
    const h = holds[i];
    if (!h || h[0] !== sl.role) throw new Error('frame holds out of order at ' + sl.role);
    sl.hold = h[1];
    sl.from = Math.round(at * 1000) / 1000;
    at = Math.round((at + h[1]) * 1000) / 1000;
    sl.to = at;
    sl.t = sl.from.toFixed(2) + '–' + sl.to.toFixed(2);
  });
}
Object.keys(FRAME_TABLES).forEach(k => stampFrameHolds(FRAME_TABLES[k].slots, FRAME_TABLES[k].holds));

/* the keystroke runs. a typing segment is not one picture: it is a run of stills,
   one per keystroke, and the film is built from that run. the run's urls, hashes and
   per-still holds come from the manifest the renderer publishes beside the stills -
   one source, so a hold or a hash cannot drift between the page and the film. the
   page never computes a still's hold and never guesses a hash. */
const KS_MANIFEST_PATH = 'uploads/day-07/ks/manifest.json';
const KS_RANGES = [
  ['03-code1-typing', 1, 11],
  ['05-code2-typing', 12, 36],
  ['07-code3-typing', 37, 63],
  ['09-code4-typing', 64, 74],
  ['11-code5-typing', 75, 85]
];
let KS_BY_INDEX = null, KS_PROMISE = null, KS_ERR = '';
function ksBase() {
  try { return new URL('.', location.href).href; } catch (e) { return location.href; }
}
function ksAbs(u) {
  const t = String(u || '').trim();
  if (!t) return '';
  if (/^https?:/i.test(t)) return t;
  try { return new URL(t, ksBase()).href; } catch (e) { return t; }
}
function loadStillManifest() {
  if (KS_BY_INDEX) return Promise.resolve(KS_BY_INDEX);
  if (KS_PROMISE) return KS_PROMISE;
  const url = ksAbs(KS_MANIFEST_PATH) + '?t=' + Date.now();
  KS_PROMISE = fetch(url, { cache: 'no-store', credentials: 'omit' })
    .then(r => { if (!r.ok) { const e = new Error('manifest HTTP ' + r.status); e.httpStatus = r.status; throw e; } return r.json(); })
    .then(j => {
      const arr = Array.isArray(j) ? j : (j.stills || j.frames || j.entries || []);
      const map = new Map();
      arr.forEach(x => {
        /* the manifest names its still by its file name, '001.webp', not by a bare
           number: the number inside it is the index the ranges are written in */
        const m = String((x && x.index) == null ? '' : x.index).match(/(\d+)/);
        const i = m ? Number(m[1]) : 0;
        if (!i) return;
        map.set(i, { index: i, url: ksAbs(x.url), sha256: String(x.sha256 || '').trim().toLowerCase(), hold: Number(x.hold) || 0 });
      });
      if (!map.size) throw new Error('manifest carries no stills');
      KS_BY_INDEX = map;
      KS_ERR = '';
      return map;
    })
    .catch(e => { KS_ERR = String((e && e.message) || e); KS_PROMISE = null; throw e; });
  return KS_PROMISE;
}
function stillRun(role) {
  if (!KS_BY_INDEX) return null;
  const r = KS_RANGES.find(x => x[0] === role);
  if (!r) return null;
  const out = [];
  for (let i = r[1]; i <= r[2]; i++) {
    const st = KS_BY_INDEX.get(i);
    if (!st || !st.url || !st.sha256 || !(st.hold > 0)) return null;
    out.push(st);
  }
  return out;
}
/* a segment whose stills do not add up to its own hold is not sent: the renderer
   holds the press on exactly that difference, and a film that quietly loses its
   keystrokes is worse than a page that says the numbers disagree. */
function stillRunFor(slot) {
  const run = stillRun(slot.role);
  if (!run) return null;
  const sum = Math.round(run.reduce((a, x) => a + x.hold, 0) * 1000) / 1000;
  if (Math.abs(sum - slot.hold) > 0.005) {
    appLog('error', 'still-run', slot.role + ': stills add to ' + sum + ' s, the segment holds ' + slot.hold + ' s');
    return null;
  }
  return run;
}
let KS_AT = 0;
function ensureStills() {
  if (KS_BY_INDEX || KS_PROMISE) return;
  /* one attempt a minute while the manifest is missing, not one per render */
  if (KS_ERR && Date.now() - KS_AT < 60000) return;
  KS_AT = Date.now();
  loadStillManifest().then(() => {
    try { if (state.dayView) paintRender(state.dayView); } catch (e) {}
  }).catch(() => {});
}

/* the film was built from the frames that were on the page when it was requested.
   when a slot changes afterwards the film is older than the frames, and the page has
   to say so instead of showing them side by side as if they matched. */
function framesNewerThanRender(n, r) {
  const list = framesOf(n);
  if (!list || !r) return '';
  const sent = r.requestedAt && r.requestedAt.toMillis ? r.requestedAt.toMillis() : 0;
  if (!sent) return '';
  const built = {};
  ((r.spec && r.spec.frames) || []).forEach(f => { if (f && f.present) built[f.role] = 1; });
  const now = {};
  let newer = '';
  for (const f of list) {
    const role = String(f.role || '');
    if (!role) continue;
    now[role] = 1;
    const at = Date.parse(String(f.at || '')) || 0;
    if (!newer && at && at > sent + 1500) newer = role;
  }
  if (newer) return newer;
  const added = Object.keys(now).find(k => !built[k]);
  if (added) return added;
  const removed = Object.keys(built).find(k => !now[k]);
  if (removed) return removed;
  return '';
}
function framesOf(n) {
  const m = state.frames || {};
  return m[Number(n)] || null;
}
async function loadFrames(n) {
  if (!state.live || !state.db) return [];
  try {
    const q = await state.db.collection('days').where('frameDay', '==', Number(n)).get({source: 'server'});
    const list = q.docs.map(x => Object.assign({ id: x.id }, x.data() || {}));
    state.frames = state.frames || {};
    state.frames[Number(n)] = list;
    if (location.hash === '#/day/' + Number(n)) { try { renderDay(Number(n)); } catch (e) {} }
    return list;
  } catch (e) {
    logPush('fail', LANG === 'en' ? 'Film frames' : 'فريمات الفيلم', errText(e));
    return [];
  }
}
function frameDoc(n, role) {
  return state.db.collection('days').doc('day-' + String(n).padStart(2, '0') + '__frame-' + role);
}
function frameAt(n, role) {
  const list = framesOf(n) || [];
  return list.find(f => String(f.role || '') === role) || null;
}
/* the fifteen pictures the film is built from, published by the renderer beside the
   page as uploads/day-07/frames/<role>.png. a day with a published set uses it role
   for role, so the page and the film are the same fifteen pictures and cannot drift.
   a frame he uploads on the page after the set was published still wins: the upload
   carries its own time and that time is later than the set's. */
const PUBLISHED_FRAMES = {
  7: { base: 'uploads/day-07/frames/', at: Date.parse('2026-12-26T17:10:00+02:00') },
  8: { base: 'uploads/day-08/frames/', at: Date.parse('2026-12-26T23:27:46+02:00') },
  9: { base: 'uploads/day-09/frames/', at: Date.parse('2026-12-26T23:29:34+02:00') },
  /* the scratch day reads the day 9 set: its frame documents carry that path, and a
     relative path on its own is not a fetchable link, so the base has to be known */
  99: { base: 'uploads/day-09/frames/', at: Date.parse('2026-12-27T12:00:00+02:00') }
};
function publishedFramePath(f) {
  if (!f) return '';
  const p = PUBLISHED_FRAMES[Number(f.frameDay)];
  if (!p) return '';
  const ownAt = f.at ? Date.parse(f.at) : 0;
  if (Number.isFinite(ownAt) && ownAt > p.at) return '';
  return p.base + String(f.role || '') + '.png';
}
function frameFileUrl(f) {
  if (!f) return '';
  const pub = publishedFramePath(f);
  const u = pub ? ksAbs(pub) : (safeUrl(f.url) || '');
  if (!u) return '';
  return u + (u.indexOf('?') >= 0 ? '&' : '?') + 'v=' + APP_VERSION;
}
function frameSrc(f) {
  if (!f) return '';
  /* a frame file that was requested before it was published sits in the browser's
     cache as a 404, and a broken-image mark is what he sees afterwards. the version
     makes the browser ask again for the file this build knows about */
  const u = frameFileUrl(f);
  if (u) return u;
  return String(f.data || '');
}
/* ---------- what a press says about each frame ----------
   the film is built from the frames on the page, so each one travels in the request
   as a link the renderer can fetch with no session, the hold the audio is locked to,
   and the sha256 of the bytes it will get. the hash is read from the published file
   itself, not from the copy in the document: the file is what the renderer fetches. */
/* a frame the page is still showing the old picture of must not travel: the
   renderer would rebuild the film from art that was already replaced. the hash of
   the known-old file is what marks it, so the moment the real file is published and
   its hash changes, the slot joins the list again with nothing else to edit. */
const FRAME_STALE = {
  '02-intro': '9cd46ad9e427ac9f074b24315c3ed84ff2e5b974c760f08e720d27c2c23037aa',
  '03-code1-typing': 'e0bacfd34fe34a51f334ed3e7b57b4a1cffb847cdfef3842735db71eaa5ff2d9',
  '04-code1-result': 'd9e8d8c254131b9a0e3666d762950e151591d1d8515ca3cbfc1e41f815ff1b76',
  '05-code2-typing': '00d0ca509b5fdbc10c0cbe56dc3bf3d9be3496c2e93d7d12352d6ef27ab818ab',
  '06-code2-result': '7b9d0867a5d87b961f32896d8281989b65ff272bb3e1fc5961d0a55dbfe9ac8b',
  '07-code3-typing': '5e0346b2af992af6446253857ef7718e4abb6d7c2e0b4266e24b6d7bd7051849',
  '08-code3-result': '7898a5a09237c0fd42b89abf1dd376f92d68baecfa7a43bd32ae8d50452a20b1',
  '09-code4-typing': 'abfe7bdc4cc50f5eff187134d0165b5b18a96b4d4ca036799415db9b3a4c65c8',
  '10-code4-result': '4830f451ac9bfeb17367be3d956ece4429d2b93d8639e5e10508dfb2ab4fc543',
  '11-code5-typing': '56153a480282c1cbd59c2c13c094a8e271b4f4438ca70a8f27f84030450b571e',
  '12-code5-result': '1f0d2a532b714bdf4a05e416113def6387d503ab6bfbb3b682033c88c790dd8a',
  '13-summary': 'dd2d16691c0dab50447df4568a33e918f2e055d502399656654b80adec1dd6cb',
  '14-cta': '2eb481a2c8569ad86673e7fe609eea733b21dee65a80a5aeb3d25c3402212de7'
};
const FRAME_SHA = new Map();
async function sha256OfUrl(url) {
  if (!url) return '';
  if (FRAME_SHA.has(url)) return FRAME_SHA.get(url);
  FRAME_SHA.set(url, '');
  try {
    const res = await fetch(url, { cache: 'no-store' });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const buf = await res.arrayBuffer();
    const dig = await crypto.subtle.digest('SHA-256', buf);
    const hex = Array.prototype.map.call(new Uint8Array(dig), b => ('0' + b.toString(16)).slice(-2)).join('');
    FRAME_SHA.set(url, hex);
    return hex;
  } catch (e) {
    appLog('error', 'frame-hash', url.split('/').pop() + ': ' + String((e && e.message) || e));
    return '';
  }
}
async function primeFrameHashes(n) {
  const list = framesOf(n) || [];
  await Promise.all(list.map(f => sha256OfUrl(frameFileUrl(f))));
}
function framesHtml(d, dis) {
  const en = LANG === 'en';
  const list = framesOf(d.day);
  ensureStills();
  const rows = frameSlotsFor(d.day).map((slot, i) => {
    const f = frameAt(d.day, slot.role);
    const run = stillRunFor(slot);
    const src = frameSrc(f);
    const when = f && f.at ? formatCairoClock(Date.parse(f.at)) : '';
    const stateTxt = f ? (f.url ? (en ? 'ready' : 'جاهز') : (en ? 'saved in the day' : 'محفوظ في اليوم')) : (en ? 'empty' : 'فاضي');
    /* every card is the same height and every picture starts on the same line:
       the title keeps a fixed two lines whatever it says, the picture takes the
       room that is left, and the buttons sit under it - so one long title can no
       longer push its own picture down and break the row */
    return `<div class="frame-slot" data-frame-slot="${esc(slot.role)}" style="border:1px solid rgba(255,255,255,.14);border-radius:12px;padding:8px;display:flex;flex-direction:column;gap:6px;min-width:0;height:100%">
      <strong style="font-size:12.5px;line-height:1.3;height:34px;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden">${esc(en ? slot.en : slot.ar)}</strong>
      <span class="muted small" style="font-size:11px;line-height:1.2;height:14px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis">${esc(slot.t)} · ${esc(stateTxt)}</span>
      ${src ? `<button type="button" class="frame-open" data-frame-open="${esc(slot.role)}" data-frame-day="${d.day}" style="padding:0;border:0;background:none;cursor:zoom-in;flex:0 0 auto;aspect-ratio:9/16;min-height:0;display:block">
          <img src="${esc(src)}" alt="" loading="lazy" decoding="async" style="width:100%;height:100%;max-height:240px;object-fit:contain;border-radius:8px;background:transparent;display:block">
        </button>`
      : `<div class="muted small frame-void" style="flex:1 1 auto;min-height:120px;display:flex;align-items:center;justify-content:center;border:1px dashed rgba(255,255,255,.18);border-radius:8px">${en ? 'no frame yet' : 'مفيش فريم لسه'}</div>`}
      ${run ? `<div class="ks-run" data-ks-run="${esc(slot.role)}" style="display:flex;gap:2px;overflow-x:auto;overflow-y:hidden;padding-bottom:2px;border-radius:6px">${run.map(st => `<img src="${esc(st.url)}" alt="" loading="lazy" decoding="async" style="height:26px;width:auto;flex:0 0 auto;border-radius:4px;background:#0b1220;display:block">`).join('')}</div>
        <span class="muted small" style="font-size:10.5px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${perfNum(run.length)} ${en ? 'keystroke stills' : 'لقطة كتابة'} · ${perfNum(Math.round(run.reduce((a, x) => a + x.hold, 0) * 1000) / 1000)} ${en ? 's' : 'ث'}</span>` : ''}
      <div style="display:flex;gap:4px;flex-wrap:wrap;align-content:flex-start;min-height:44px">
        <label class="btn btn-ghost" style="cursor:pointer;display:inline-flex;font-size:12px">${f ? (en ? 'Replace' : 'استبدل') : (en ? 'Upload frame' : 'ارفع الفريم')}
          <input type="file" accept="image/*" data-frame-upload="${esc(slot.role)}" data-frame-day="${d.day}" style="display:none"${dis}></label>
        ${src ? `<button type="button" class="btn btn-ghost" data-frame-open="${esc(slot.role)}" data-frame-day="${d.day}" style="font-size:12px">${en ? 'Open full size' : 'افتح بالحجم الكامل'}</button>` : ''}
        ${f ? `<button type="button" class="btn btn-ghost" data-frame-del="${esc(f.id)}" data-frame-day="${d.day}" style="font-size:12px" aria-label="${en ? 'Delete this frame' : 'امسح الفريم ده'}">✕</button>` : ''}
      </div>
    </div>`;
  }).join('');
  return `<div class="frames" style="margin-top:14px">
    <h4>${en ? 'Film frames' : 'فريمات الفيلم'}</h4>
    <p class="muted small">${en ? 'The frames the film is built from, in order. Open any one at full size, replace it, or remove it — the next render uses what is here.' : 'الفريمات اللي الفيلم بيتبني منها بالترتيب. افتح أي واحد بالحجم الكامل، استبدله، أو شيله — الرندر الجاي بياخد اللي موجود هنا.'}</p>
    <div class="frames-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));grid-auto-rows:1fr;gap:6px;margin-top:8px">${rows}</div>
  </div>`;
}
async function frameEncodeFile(file) {
  const im = await new Promise((res, rej) => { const i = new Image(); const u = URL.createObjectURL(file); i.onload = () => { URL.revokeObjectURL(u); res(i); }; i.onerror = rej; i.src = u; });
  const natW = im.naturalWidth || im.width, natH = im.naturalHeight || im.height;
  const cv = document.createElement('canvas'), cx = cv.getContext('2d');
  const enc = sc => {
    const w = Math.max(1, Math.round(natW * sc)), h = Math.max(1, Math.round(natH * sc));
    cv.width = w; cv.height = h;
    cx.clearRect(0, 0, w, h);
    cx.drawImage(im, 0, 0, w, h);
    for (const q of [0.92, 0.85, 0.75]) {
      let out = '';
      try { out = cv.toDataURL('image/webp', q); } catch (e) { out = ''; }
      if (out && out.indexOf('data:image/') === 0) return { out: out, w: w, h: h };
    }
    return { out: '', w: w, h: h };
  };
  for (const sc of [1, 0.8, 0.6, 0.45, 0.3]) {
    const r = enc(sc);
    if (r.out && r.out.length <= 620000) return r;
  }
  throw new Error('too-large');
}
async function uploadFrame(n, role, file) {
  const en = LANG === 'en';
  if (!file || !/^image\//.test(file.type || '')) { toast(en ? 'Pick an image file' : 'اختار ملف صورة'); return; }
  try {
    const r = await frameEncodeFile(file);
    if (!r.out) throw new Error('encode failed');
    await frameDoc(n, role).set({ frameDay: Number(n), role: role, data: r.out, bytes: r.out.length, w: r.w, h: r.h, at: new Date().toISOString(), publishRequested: new Date().toISOString() });
    logPush('ok', en ? 'Film frame' : 'فريم الفيلم', (en ? 'saved: ' : 'اتحفظ: ') + role + ' · ' + Math.round(r.out.length / 1024) + ' KB');
    await loadFrames(n);
  } catch (e) {
    appLog('error', 'frame-upload', String((e && e.message) || e));
    toast(en ? 'That frame could not be read. Try another image.' : 'الفريم ده ما اتقراش. جرّب صورة تانية.', 6000);
  }
}
async function deleteFrame(n, id) {
  const en = LANG === 'en';
  try {
    await state.db.collection('days').doc(id).delete();
    logPush('ok', en ? 'Film frame' : 'فريم الفيلم', en ? 'removed' : 'اتشال');
    await loadFrames(n);
  } catch (e) { logPush('fail', en ? 'Film frame' : 'فريم الفيلم', errText(e)); }
}
function frameViewerItems(n) {
  const en = LANG === 'en';
  const out = [];
  const d = state.days.find(x => x.day === Number(n));
  const hookRaw = d ? String(posterFor(d) || '') : '';
  if (hookRaw) out.push({ key: 'hook', title: (en ? 'Hook picture' : 'صورة الهوك'), src: /^data:image\//.test(hookRaw) ? hookRaw : (safeUrl(hookRaw) || hookRaw) });
  frameSlotsFor(n).forEach(slot => {
    const f = frameAt(n, slot.role);
    const src = frameSrc(f);
    if (src) out.push({ key: slot.role, title: (en ? slot.en : slot.ar), src: src });
  });
  return out;
}
/* one viewer for the whole day: the hook picture first, then the frames in film
   order, wrapping at both ends, so browsing is a flip instead of close-and-open.
   the arrows sit in the header row, never on top of the picture. */
function openFrameViewer(n, role) {
  const items = frameViewerItems(n);
  if (!items.length) return;
  let idx = items.findIndex(x => x.key === role);
  if (idx < 0) idx = 0;
  const en = LANG === 'en';
  let box = document.getElementById('frameViewer');
  if (!box) {
    box = document.createElement('div');
    box.id = 'frameViewer';
    box.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(4,8,16,.94);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:12px;gap:8px';
    box.innerHTML = '<div style="display:flex;gap:8px;align-items:center;justify-content:space-between;width:min(96vw,900px)">'
      + '<button type="button" id="frameViewerPrev" class="btn btn-ghost" style="font-size:20px;line-height:1;padding:6px 14px">\u2039</button>'
      + '<strong id="frameViewerTitle" style="color:#fff;text-align:center;flex:1"></strong>'
      + '<button type="button" id="frameViewerNext" class="btn btn-ghost" style="font-size:20px;line-height:1;padding:6px 14px">\u203A</button>'
      + '<button type="button" id="frameViewerClose" class="btn btn-ghost">\u2715</button>'
      + '</div><img id="frameViewerImg" alt="" style="max-width:96vw;max-height:80vh;object-fit:contain;border-radius:10px;background:#0b1220">';
    document.body.appendChild(box);
    box.addEventListener('click', ev => {
      if (ev.target === box || ev.target.id === 'frameViewerClose') { box.remove(); document.removeEventListener('keydown', frameViewerKey); return; }
      if (ev.target.id === 'frameViewerPrev') frameViewerStep(-1);
      if (ev.target.id === 'frameViewerNext') frameViewerStep(1);
    });
    let tx = 0, ty = 0;
    box.addEventListener('touchstart', ev => { const t = ev.touches[0]; if (t) { tx = t.clientX; ty = t.clientY; } }, { passive: true });
    box.addEventListener('touchend', ev => {
      const t = (ev.changedTouches && ev.changedTouches[0]) || null; if (!t) return;
      const dx = t.clientX - tx, dy = t.clientY - ty;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) frameViewerStep(dx < 0 ? 1 : -1);
    }, { passive: true });
    document.addEventListener('keydown', frameViewerKey);
  }
  frameViewerState.items = items;
  frameViewerState.idx = idx;
  frameViewerPaint();
}
const frameViewerState = { items: [], idx: 0 };
function frameViewerPaint() {
  const it = frameViewerState.items[frameViewerState.idx];
  if (!it) return;
  const t = document.getElementById('frameViewerTitle');
  const img = document.getElementById('frameViewerImg');
  if (t) t.textContent = it.title + '  \u00b7  ' + (frameViewerState.idx + 1) + ' / ' + frameViewerState.items.length;
  if (img) img.src = it.src;
}
function frameViewerStep(dir) {
  const n = frameViewerState.items.length;
  if (!n) return;
  frameViewerState.idx = (frameViewerState.idx + dir + n) % n;
  frameViewerPaint();
}
function frameViewerKey(ev) {
  if (!document.getElementById('frameViewer')) return;
  if (ev.key === 'ArrowRight') { frameViewerStep(1); ev.preventDefault(); }
  else if (ev.key === 'ArrowLeft') { frameViewerStep(-1); ev.preventDefault(); }
  else if (ev.key === 'Escape') { const b = document.getElementById('frameViewer'); if (b) b.remove(); }
}

function posesHtml(d, dis) {
  const en = LANG === 'en';
  const list = poseUploadsOf(d.day);
  const rows = (list || []).map(p => {
    const url = p.url ? safeUrl(p.url) : '';
    const thumb = url || (p.data ? String(p.data) : '');
    const when = p.at ? formatCairoClock(Date.parse(p.at)) : '';
    const state2 = url
      ? (en ? 'ready' : 'جاهزة')
      : (en ? 'publishing…' : 'قيد النشر');
    return `<div class="pose-up-item" style="display:flex;align-items:center;gap:8px;padding:6px;border:1px solid rgba(255,255,255,.12);border-radius:10px">${thumb ? `<img src="${esc(thumb)}" alt="" style="width:54px;height:96px;object-fit:cover;border-radius:6px;display:block">` : ''}
      <span class="pose-up-state">${esc(state2)}${when ? ' · ' + esc(when) : ''}</span>
      <button type="button" class="btn btn-ghost" data-pose-del="${esc(p.id)}" data-pose-day="${d.day}" aria-label="${en ? 'Delete this pose' : 'امسح الصورة دي'}">✕</button></div>`;
  }).join('');
  return `<div class="pose-up" style="margin-top:10px">
    <h4>${en ? 'Your pose images' : 'صور الوضعيات'}</h4>
    <p class="muted small">${en ? 'Upload the poses you want, in the outfit you want. Each image is published as a file first, then the video is built from it.' : 'ارفع الوضعيات اللي انت عايزها، باللبس اللي انت عايزه. كل صورة بتتنشر كملف الأول، وبعدها الفيديو بيتبني منها.'}</p>
    <label class="btn btn-ghost" style="cursor:pointer;display:inline-flex">${en ? 'Upload pose images' : 'ارفع صور الوضعيات'}
      <input type="file" accept="image/*" multiple data-pose-upload="${d.day}" style="display:none"${dis}></label>
    <div class="pose-up-list" style="display:flex;flex-wrap:wrap;gap:8px;margin-top:8px">${rows || `<p class="muted small">${en ? 'No pose images yet.' : 'مفيش صور وضعيات لسه.'}</p>`}</div>
  </div>`;
}
async function uploadPoseImages(n, files) {
  const en = LANG === 'en';
  if (!files || !files.length) return;
  const d = state.days.find(x => x.day === Number(n));
  if (!d || !state.live) { toast(en ? 'Not connected' : 'الصفحة مش متصلة'); return; }
  let ok = 0, bad = 0;
  for (const file of files) {
    if (!/^image\//.test(file.type || '')) { bad += 1; continue; }
    try {
      const im = await fileToImage(file);
      const enc = posterEncode(im);
      if (!enc) throw new Error('encode failed');
      const id = 'day-' + String(n).padStart(2, '0') + '__pose-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
      await state.db.collection('days').doc(id).set({
        poseDay: Number(n), data: enc, bytes: enc.length,
        w: im.naturalWidth || im.width || 0, h: im.naturalHeight || im.height || 0,
        at: new Date().toISOString()
      });
      ok += 1;
    } catch (e) {
      bad += 1;
      appLog('error', 'pose-upload', String((e && e.message) || e));
      if (e && e.tooLarge) {
        toast(en ? 'One pose picture is too big even after shrinking (' + Math.round(e.tooLarge / 1024) + ' KB). Try a smaller one.' : 'فيه صورة وضعية كبيرة حتى بعد التصغير (' + Math.round(e.tooLarge / 1024) + ' كيلو). جرّب صورة أصغر.', 9000);
      }
    }
  }
  await loadPoseUploads(n);
  logPush(ok ? 'ok' : 'fail', en ? 'Pose images' : 'صور الوضعيات',
    (en ? ok + ' uploaded' : ok + ' صورة اترفعت') + (bad ? (en ? ', ' + bad + ' failed' : '، ' + bad + ' فشلت') : '') +
    (ok ? (en ? ' — each one is published as a file before a render uses it' : ' — كل واحدة بتتنشر كملف قبل ما الرندر يستخدمها') : ''));
  if (bad && !ok) toast(en ? 'Those files could not be read. Try other images.' : 'الملفات دي ما اتقريتش. جرّب صور تانية.', 8000);
}
async function deletePoseUpload(n, id) {
  const en = LANG === 'en';
  try {
    await state.db.collection('days').doc(id).delete();
    logPush('ok', en ? 'Pose images' : 'صور الوضعيات', en ? 'one pose removed' : 'صورة وضعية اتشالت');
  } catch (e) { logPush('fail', en ? 'Pose images' : 'صور الوضعيات', errText(e)); }
  await loadPoseUploads(n);
}
const POSTER_UP_MAX = 620000;      /* base64 characters kept in the document */
function posterUploadHtml(d, dis) {
  const en = LANG === 'en';
  const has = !!hookPic(d);
  return `<div class="poster-up" style="margin-top:8px">
    <label class="btn btn-ghost" style="cursor:pointer;display:inline-flex">
      ${en ? 'Upload the hook image' : 'ارفع صورة الهوك'}
      <input type="file" accept="image/*" data-poster-upload="${d.day}" style="display:none"${dis}>
    </label>
    ${has ? `<button type="button" class="btn btn-ghost" data-poster-clear="${d.day}"${dis}>${en ? 'Remove the uploaded image' : 'امسح الصورة المرفوعة'}</button>` : ''}
    <div class="muted small" style="margin-top:6px">${en
      ? (has ? 'The poster above is the image you uploaded. Remove it to go back to the generated cover.'
             : 'Pick a file from your device and the poster above shows it straight away. It saves with the day and nothing else changes.')
      : (has ? 'البوستر اللي فوق هو الصورة اللي رفعتها. امسحها ترجع للغلاف اللي بيتولّد لوحده.'
             : 'اختار ملف من جهازك، والبوستر اللي فوق هيعرضه على طول. بيتحفظ مع اليوم ومش بيغيّر أي حاجة تانية.')}</div>
  </div>`;
}
function fileToImage(file) {
  return new Promise((res, rej) => {
    const fr = new FileReader();
    fr.onerror = () => rej(new Error('read failed'));
    fr.onload = () => {
      const im = new Image();
      im.onload = () => res(im);
      im.onerror = () => rej(new Error('decode failed'));
      im.src = String(fr.result || '');
    };
    fr.readAsDataURL(file);
  });
}
function posterEncode(im) {
  /* his picture is kept whole at its own shape: no matte, no bars, no crop. the
     longest side is capped so the day document stays small. */
  const natW = im.naturalWidth || im.width || 0, natH = im.naturalHeight || im.height || 0;
  if (!natW || !natH) throw new Error('empty image');
  const tries = [['image/webp', 0.9], ['image/webp', 0.75], ['image/jpeg', 0.8], ['image/png', 1]];
  const encodeAt = scale => {
    const w = Math.max(1, Math.round(natW * scale)), h = Math.max(1, Math.round(natH * scale));
    const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
    const cx = cv.getContext('2d');
    cx.imageSmoothingQuality = 'high';
    cx.drawImage(im, 0, 0, w, h);
    for (const t of tries) {
      let out = '';
      try { out = cv.toDataURL(t[0], t[1]); } catch (e) { out = ''; }
      if (out && out.indexOf('data:image/') === 0) return out;
    }
    return '';
  };
  /* the document has a hard ceiling: Firestore refuses a field over 1,048,487 bytes
     and says so in English, which used to surface as "the picture could not be read"
     while the preview sat black. a phone photo at 1600px and quality 0.9 can pass
     that ceiling, so the ladder keeps going down until the picture fits, and when it
     cannot fit at all it says that instead of handing the write a value it will
     refuse. */
  /* the film's frame is 1080x1920. a hook picture under that is upscaled by the
     renderer and comes out soft, so the ladder must not shrink a picture below the
     frame size: the cap was 1600 on the long side, which turned a 1080x1920 upload
     into 900x1600 before it ever reached the document. */
  const frameMin = 1920;
  const scales = [Math.min(1, Math.max(1600, frameMin) / Math.max(natW, natH)), 1, 0.85, 0.7, 0.55, 0.4, 0.3, 0.22, 0.16, 0.12]
    .filter((v, i, a) => v > 0 && v <= 1 && a.indexOf(v) === i)
    .sort((x, y) => y - x);
  let out = '';
  for (const sc of scales) {
    out = encodeAt(sc);
    if (out && out.length <= POSTER_UP_MAX) return out;
  }
  const err = new Error('too-large');
  err.tooLarge = out ? out.length : 0;
  throw err;
}
/* the film's first frame is 1080x1920. a smaller picture is upscaled by the renderer
   and the opening comes out soft, which is exactly what he saw on day 7. he is told
   before it is stored, in his own words, and can still go ahead with what he has. */
function askSmallHook(w, h) {
  const en = LANG === 'en';
  return new Promise(resolve => {
    const box = document.createElement('div');
    box.id = 'smallHookAsk';
    box.style.cssText = 'position:fixed;inset:0;z-index:100000;background:rgba(4,8,16,.9);display:flex;align-items:center;justify-content:center;padding:18px';
    box.innerHTML = `<div style="max-width:440px;background:#101a2b;border:1px solid rgba(255,255,255,.16);border-radius:14px;padding:18px;display:flex;flex-direction:column;gap:12px;text-align:right">
      <strong style="color:#ffd76a;font-size:15px">${en ? 'This picture is smaller than the film frame' : 'الصورة دي أصغر من فريم الفيلم'}</strong>
      <div style="color:#e8eefc;font-size:13px;line-height:1.7">${en
        ? 'The picture is ' + w + '×' + h + ' and the film frame is 1080×1920, so the opening of the video will be stretched and will look soft.'
        : 'الصورة مقاسها ' + w + '×' + h + ' وفريم الفيلم 1080×1920، فبداية الفيديو هتتمدّد وهتطلع مش واضحة.'}
        <br>${en ? 'Upload the original, bigger picture if you have it.' : 'ارفع الأصل لو موجود، وبكده البداية تطلع واضحة.'}</div>
      <div style="display:flex;gap:8px;justify-content:flex-start;flex-wrap:wrap">
        <button type="button" class="btn" data-small-hook="keep">${en ? 'Use it anyway' : 'كمّل بالصورة دي'}</button>
        <button type="button" class="btn btn-ghost" data-small-hook="cancel">${en ? 'Pick another' : 'ارفع الأصل'}</button>
      </div></div>`;
    document.body.appendChild(box);
    box.addEventListener('click', ev => {
      const b = ev.target.closest ? ev.target.closest('[data-small-hook]') : null;
      if (!b) return;
      box.remove();
      resolve(b.dataset.smallHook === 'keep');
    });
  });
}
async function readPosterFile(n, file) {
  const d = state.days.find(x => x.day === n);
  const en = LANG === 'en';
  if (!d) return;
  if (!file || !/^image\//.test(file.type || '')) { toast(en ? 'Pick an image file' : 'اختار ملف صورة'); return; }
  toast(en ? 'Reading the image…' : 'بيقرا الصورة…', 3000);
  try {
    const im = await fileToImage(file);
    const iw = im.naturalWidth || im.width || 0, ih = im.naturalHeight || im.height || 0;
    if ((iw && ih) && (iw < 1080 || ih < 1920)) {
      const keep = await askSmallHook(iw, ih);
      if (!keep) { toast(en ? 'Nothing was saved. Pick the original picture.' : 'مفيش حاجة اتحفظت. ارفع الصورة الأصلية.', 6000); return; }
    }
    const enc = posterEncode(im);
    if (!enc) throw new Error('encode failed');
    await writePoster(n, enc, en ? 'Uploaded hook poster' : 'صورة الهوك المرفوعة');
    logPush('ok', en ? 'Hook poster' : 'صورة الهوك', (en ? 'uploaded, ' : 'اترفعت، ') + Math.round(enc.length / 1024) + ' KB');
    paintPoster(n); repaintPostersSoon();
    if (location.hash === '#/day/' + n) renderDay(n);
  } catch (e) {
    appLog('error', 'poster-upload', String((e && e.message) || e));
    if (e && e.tooLarge) {
      const kb = Math.round(e.tooLarge / 1024);
      toast(en ? 'That picture is too big for this day (' + kb + ' KB even after shrinking). Try a smaller picture or a lower-resolution one.' : 'الصورة دي كبيرة على اليوم ده (' + kb + ' كيلو حتى بعد التصغير). جرّب صورة أصغر أو بدقة أقل.', 9000);
      return;
    }
    toast(en ? 'That image could not be read. Try another file.' : 'الصورة دي ما اتقريتش. جرّب ملف تاني.', 6000);
  }
}
async function clearPosterUpload(n) {
  const d = state.days.find(x => x.day === n);
  const en = LANG === 'en';
  if (!d) return;
  await writePoster(n, '', en ? 'Uploaded hook poster removed' : 'شيل صورة الهوك المرفوعة');
  logPush('ok', en ? 'Hook poster' : 'صورة الهوك', en ? 'removed, back to the generated cover' : 'اتشالت — رجع الغلاف اللي بيتولّد لوحده');
  paintPoster(n); repaintPostersSoon();
  if (location.hash === '#/day/' + n) renderDay(n);
}
function waitForPoses(n) {
  const started = Date.now();
  const tick = async () => {
    if (!state.poseWait || !state.poseWait[n]) return;
    if (Date.now() - started > 20 * 60000) {
      delete state.poseWait[n];
      logPush('fail', 'طلب رندر', LANG === 'en' ? 'the pose did not finish publishing — nothing was sent' : 'الصورة ماخلصتش نشر — الطلب مابعتش');
      paintRender(n);
      return;
    }
    const list = await loadPoseUploads(n);
    const pending = (list || []).filter(p => !p.url);
    if (!pending.length) {
      delete state.poseWait[n];
      logPush('ok', 'طلب رندر', LANG === 'en' ? 'the pose is published — the render starts now' : 'الصورة اتنشرت — الرندر بيبدأ دلوقتي');
      paintRender(n);
      requestRender(n, true);
      return;
    }
    if (location.hash === '#/day/' + n) paintRender(n);
    setTimeout(tick, 5000);
  };
  setTimeout(tick, 5000);
}
function renderDay(n) {
  if (state.live && poseUploadsOf(n) === null) { loadPoseUploads(n); }
  if (state.live && framesOf(n) === null) { loadFrames(n); }
  try {
  const d = state.days.find(x => x.day === n);
  $('#planMain').hidden = true;
  const freshDay = state.lastDayShown !== n;
  state.lastDayShown = n;
  const box = $('#dayDetail'); box.hidden = false;
  if (!d) { box.innerHTML = '<div class="note">اليوم مش موجود</div>'; return; }
  /* an edit that survived a reconnect is put back into its box once the boxes exist */
  setTimeout(() => { try { applyStash(); } catch (e) {} }, 0);
  /* the page does not redraw itself under him. a data update that changes nothing
     he can see - the render document ticking, a subscription firing, the same day
     read again - now does nothing at all to this page. only a real change to what
     is displayed, or his own edit, rebuilds it. this is what stopped the film
     restarting every few seconds: there was nothing wrong with the player, the
     page was being rebuilt around it. */
  const daySig = (function () {
    try {
      const fr = (framesOf(n) || []).map(f => f.role + ':' + (f.url || '') + ':' + (f.at || '')).join('|');
      const ps = (poseUploadsOf(n) || []).map(x => x.id + ':' + (x.url || '')).join('|');
      /* the save confirmation is part of what he sees: it is what lights the render
         button. it was left out of this signature, so a save that confirmed nothing
         new left the page exactly as it was and the button stayed dark - the page
         refusing to redraw itself under him, which is right, hiding the one thing
         that had just changed. */
      return JSON.stringify([n, d.title, d.hook, d.narration, d.videoUrl, d.posterUrl, d.status, d.publishedAt || '',
        draftCount(n), !!(state.savedOk && state.savedOk[n]), fr, ps, LANG, state.live, box.hidden]);
    } catch (e) { return null; }
  })();
  if (daySig && state.daySig === daySig && !box.hidden && box.children.length) {
    try { paintRender(n); paintDraftBar(n); } catch (e) {}
    return;
  }
  state.daySig = daySig;
  setTimeout(() => { if (!freshDay) return; try { box.querySelectorAll('.logo-row,.swatches').forEach(el => { el.scrollLeft = 0; }); } catch (e) {} }, 0);
  if (freshDay) logPush('info', 'فتح يوم ' + n, 'اختياره: ' + status3(d) + ' · status=' + (d.status || '—') + ' · ' + renderStateText(n) + ' · لينك=' + (d.videoUrl ? 'أيوه' : 'لأ'));
  const st = STATUS3[status3(d)];
  const ch = d.choices || {};
  const hist = d.history || [];
  const lk = lockInfo(d);
  const DIS = lk.locked || !state.live ? ' disabled' : '';
  /* the renderer only draws the hoodie, so the brand row is always offered:
     hiding it on a day saved as a suit is how a brand the request needs could
     stay invisible on the page */
  const logoId = fieldVal(d, 'logoId', ch.logoId || d.logoId) || '';
  const logoSize = fieldVal(d, 'logoSize', ch.logoSize) || 'small';
  /* a box that shows four lines of a twenty line narration is how a paragraph
     turns into a blob he has to hunt through: the box grows with the text */
  const autoRows = (text, min, max) => Math.min(max, Math.max(min, String(text || '').split('\n').length + 1));
  const field = (label, name, value, opts = {}) => `<label class="efield"><span>${label}</span>
      ${(name === 'hook' && !opts.plain)
        ? hookFieldHtml(d, value, DIS)
        : (opts.area ? `<textarea data-edit="${d.day}" data-field="${name}" data-label="${label}" rows="${opts.rows || 3}"${DIS}>${esc(value)}</textarea>`
        : `<input data-edit="${d.day}" data-field="${name}" data-label="${label}" value="${esc(value)}"${DIS}>`)}</label>`;

  /* the film must survive the page being rebuilt. the day page is re-rendered on
     every data update, and rebuilding it used to throw the <video> element away -
     which is the film stopping a few seconds in, every time he pressed play. the
     element is lifted out before the markup is replaced and put back into the new
     film box with its position and play state intact. */
  const keptFilm = (function () {
    const v = document.querySelector('#dayDetail [data-film] video');
    if (!v) return null;
    const st = { src: v.currentSrc || v.src, t: Number(v.currentTime) || 0, playing: !v.paused && !v.ended, node: v };
    try { v.parentNode.removeChild(v); } catch (e) {}
    return st;
  })();
  box.innerHTML = `
    <button class="btn btn-ghost" data-back="plan">${T('backPlan')}</button>
    ${lockBanner(d, lk)}
    ${renderStateChip(d.day)}
    ${state.live && !lk.locked ? `<div class="draftbar ${draftCount(d.day) ? 'on' : ''}"><span>${draftCount(d.day) ? (LANG === 'en' ? perfNum(draftCount(d.day)) + ' unsaved changes' : perfNum(draftCount(d.day)) + ' تعديلات لم تُحفظ') : (LANG === 'en' ? 'No unsaved changes' : 'مفيش تغييرات غير محفوظة')}</span><span class="muted small">${LANG === 'en' ? 'Actions are at the bottom of the page' : 'الأزرار في آخر الصفحة'}</span></div>` : ''}
    ${templateBlockHtml(d, DIS)}
    <div class="page-head" style="margin-top:10px"><div><h1>${LANG==='en'?'Day':'يوم'} ${d.day} — ${esc(d.title)}</h1>
      <p class="muted small">${esc(d.platform || '')} · ${dateLabel(d.date)}</p>
      ${d.publishedTimes ? `<p class="muted small">${PLATFORMS.filter(p=>d.publishedTimes[p.key]).map(p=>{const t=Date.parse(d.publishedTimes[p.key]);return `${pLabel(p)}: ${Number.isFinite(t)?formatCairoClock(t):esc(d.publishedTimes[p.key])}`;}).join(' · ')}</p>` : ''}</div>
      <span class="status3 ${st.cls}">${d.status==='script_only' && !isPublished(d) ? (LANG==='en'?'Script ready':'النص جاهز') : statusLabel(status3(d))}</span></div>
    <div class="glass col" style="margin-top:12px" id="firstScreenBlock">
      ${secHead(LANG === 'en' ? 'First screen' : 'أول سكرين', d.day, 'first', { view: true, dis: DIS })}
      <div class="day-cols day-top" style="margin-top:8px">
        <div class="col">
          ${field(T('title'), 'title', fieldVal(d, 'title', d.title))}
          ${field(T('hook'), 'hook', fieldVal(d, 'hook', ch.hook || d.hook || ''))}
          ${hookEditor(d, lk, DIS)}
        </div>
        <div class="col" id="videoCol">
          ${secHead(T('video'), d.day, 'video', { publish: true, dis: DIS })}
          ${typeof d.duration_seconds === 'number' && d.duration_seconds > 0 ? `<p class="muted small">${LANG === 'en' ? 'Duration' : 'مدة الفيديو'}: ${new Intl.NumberFormat(LANG === 'en' ? 'en' : 'ar-EG').format(d.duration_seconds)} ${LANG === 'en' ? 'seconds' : 'ثانية'}${d.duration_estimated===true ? ` · ${LANG === 'en' ? 'estimated' : 'تقديري'}` : ''}</p>` : ''}
          ${videoBlock(d)}
          ${field(T('videoUrl'), 'videoUrl', dayVideoUrl(d))}
        </div>
      </div>
      <div class="day-cols day-mid" style="margin-top:8px">
        <div class="col" id="posterCol">
          <h4>${T('image')}</h4>
          <div class="poster big${hookPic(d) ? ' is-upload' : ''}" style="max-width:340px"><canvas data-poster-canvas="${d.day}"${hookPic(d) ? ' data-poster-full="1"' : ''} width="${POSTER_W}" height="${POSTER_H}" style="width:100%;max-width:340px;height:auto;display:block"></canvas></div>
          ${field(T('imageUrl'), 'imageUrl', d.imageUrl || '')}
          ${posterUploadHtml(d, DIS)}
        </div>
        <div class="col" id="framesCol">${framesHtml(d, DIS)}</div>
        <div class="col" id="posesCol">${posesHtml(d, DIS)}</div>
      </div>
    </div>
    <div class="glass col" style="margin-top:12px" id="lookNote">
      <h4>${LANG === 'en' ? 'The look' : 'الشكل'}</h4>
      <div class="muted small" style="margin-top:6px">${LANG === 'en'
        ? 'The look comes from the hook picture you send: the character is already wearing the clothes in it, and the video is made from that picture. There is no clothing or brand choice on this page any more.'
        : 'الشكل بقى جاي من صورة الهوك اللي تبعتها: الشخصية لابسة الهدوم فيها، والفيديو بيتعمل من الصورة دي. مفيش اختيار لبس أو براند على الصفحة خلاص.'}</div>
    </div>
    <div class="glass col" style="margin-top:12px" id="scriptBlock">
      ${secHead(T('script') + ' ' + (lk.locked || !state.live ? '' : `<span class="hint">${T('scriptHint')}</span>`), d.day, 'script', { dis: DIS })}
      ${d.status === 'published' && d.published_title ? `<div class="efield"><span>${LANG === 'en' ? 'Published title' : 'عنوان النشر'}</span><strong>${esc(d.published_title)}</strong></div>` : ''}
      ${field(T('problem'), 'problem', fieldVal(d, 'problem', d.problem || ''), { area: true, rows: 2 })}
      ${field(T('steps'), 'steps', asList(fieldVal(d, 'steps', d.steps)).join('\n'), { area: true, rows: 4 })}
      ${field(T('narration'), 'narration', fieldVal(d, 'narration', d.narration || ''), { area: true, rows: autoRows(fieldVal(d, 'narration', d.narration || ''), 8, 28) })}
      ${field(LANG === 'en' ? 'Opening line (on screen)' : 'أول سطر في الفيديو (اللي بيظهر على الشاشة)', 'openLine', fieldVal(d, 'openLine', d.openLine || ''), { area: true, rows: 2 })}
      ${field(LANG === 'en' ? 'Post text (caption)' : 'نص البوست (الكابشن)', 'caption', fieldVal(d, 'caption', d.caption || ''), { area: true, rows: autoRows(fieldVal(d, 'caption', d.caption || ''), 4, 20) })}
      ${field(LANG === 'en' ? 'CTA line 1' : 'الـCTA — سطر 1', 'ctaLine1', fieldVal(d, 'ctaLine1', ch.ctaLine1 || ''))}
      ${field(LANG === 'en' ? 'CTA line 2' : 'الـCTA — سطر 2', 'ctaLine2', fieldVal(d, 'ctaLine2', ch.ctaLine2 || ''))}
      ${field(T('cta'), 'cta', fieldVal(d, 'cta', d.cta || ''))}
      ${field(LANG === 'en' ? 'Tomorrow\u2019s tease' : 'تشويق بكرة', 'tease', fieldVal(d, 'tease', d.tease || ''), { area: true, rows: 2 })}
    </div>
    <section class="glass col" style="margin-top:12px" id="renderPanel"></section>
    <div class="glass col" style="margin-top:12px" id="publishBlock">
      <div class="ctl-grid">
        <div class="ctl ctl-wide"><label>${T('publishAt')}</label>
          <div class="sched-row">
            <input class="time-in" type="date" data-sched-date="${d.day}" value="${esc(schedDate({ ...d, scheduledAt: { toMillis: () => Number(fieldVal(d, 'scheduledAt', publishAt(d))) } }))}"${DIS}>
            <input class="time-in" type="time" data-sched-time="${d.day}" value="${esc(d.publishTime || '')}"${DIS}>
          </div>
          <div class="sched-quick">
            <button type="button" class="seg-btn" data-sched-quick="today" data-day-n="${d.day}"${DIS}>${LANG === 'en' ? 'Today' : 'النهاردة'}</button>
            <button type="button" class="seg-btn" data-sched-quick="tomorrow" data-day-n="${d.day}"${DIS}>${LANG === 'en' ? 'Tomorrow' : 'بكرة'}</button>
            <button type="button" class="seg-btn" data-sched-quick="ten" data-day-n="${d.day}"${DIS}>${LANG === 'en' ? '10 PM' : '١٠م'}</button>
          </div>
          <small class="muted">${publishAt(d) ? (LANG === 'en' ? 'Cairo time' : 'بتوقيت القاهرة') : (LANG === 'en' ? 'Not scheduled' : 'مش مجدول')}</small></div>
        <div class="ctl"><label>${T('status')}</label><div class="seg">
          ${Object.entries(STATUS3).map(([k, v]) => `<button class="seg-btn ${status3({ ...d, status: fieldVal(d, 'status', d.status) }) === k ? 'on' : ''}" data-status3="${d.day}" data-val="${k}"${DIS}>${statusLabel(k)}</button>`).join('')}</div></div>
      </div>
    </div>
    ${releasePanelHtml(d)}
    <div class="glass col" style="margin-top:12px">
      <h4>${T('history')} <span class="hint">${hist.length} ${T('edits')}</span></h4>
      ${hist.length ? `<div class="hist">${hist.map(h => `<div class="hist-row">
        <div class="hist-field">${esc(h.field)}</div>
        <div class="hist-vals"><span class="old">${esc(h.from || '—')}</span><span class="arrow">←</span><span class="new">${esc(h.to || '—')}</span></div>
        <div class="hist-time">${esc(timeLabel(h.at))}</div></div>`).join('')}</div>` : '<div class="na">'+T('noHistory')+'</div>'}
    </div>
    ${state.live && !lk.locked ? `<div class="day-actions">
      ${(() => {
        /* he generates whenever he wants. the page says what is already done in the
           line above; it never takes the button away. */
        const rs = renderState(d.day);
        const rNow = currentRender(d.day) || {};
        const busy = rNow.status === 'queued' || rNow.status === 'running';
        const label = busy ? (LANG === 'en' ? 'Render again' : 'جهّز تاني') : ((rs.v || d.videoUrl) ? (LANG === 'en' ? 'Render again' : 'جهّز تاني') : (LANG === 'en' ? 'Render the video' : 'جهّز الفيديو'));
        /* the bar lives under the button, where his finger is: pressing and watching
           happen in one place instead of the panel far above it */
        /* two steps, his order: save and confirm first, then the button lights up.
           the generate button is dark and unpressable until that save happened */
        /* the gate exists so he cannot render with edits that were never saved. with
           nothing pending there is nothing to protect against, so the button is live -
           including after a reload, which used to leave it dark with no way to light it. */
        const ready = !!(state.savedOk && state.savedOk[d.day]) || draftCount(d.day) === 0;
        return `<button type="button" class="btn btn-gold${ready ? '' : ' is-locked'}" data-render="${d.day}"${ready ? '' : ' disabled'}>${label}</button>
          <div id="renderLive" class="render-live"></div>`;
      })()}
      <button type="button" class="btn btn-solid" data-review="${d.day}" data-save-all>${LANG === 'en' ? 'Review & save' : 'مراجعة وحفظ'}${draftCount(d.day) ? ' (' + perfNum(draftCount(d.day)) + ')' : ''}</button>
      <button type="button" class="btn btn-ghost" data-pub="${d.day}">${T('pub')}</button>
    </div>` : ''}`;
  paintRender(n);
  syncRenderButton(n);
  bindFilms();
  if (keptFilm) {
    const holder = document.querySelector('#dayDetail [data-film]');
    const fresh = holder && holder.querySelector('video');
    if (holder && fresh) {
      /* only when it is the same film: a new version is a new file and must load */
      const same = String(fresh.src || '') === String(keptFilm.src || '');
      if (same) {
        fresh.replaceWith(keptFilm.node);
        try { keptFilm.node.currentTime = keptFilm.t; } catch (e) {}
        if (keptFilm.playing) { try { keptFilm.node.play().catch(() => {}); } catch (e) {} }
        bindFilm(holder);
      }
    }
  }
  state.previewDay = n;
  paintPreview();
  paintPoster(n);
  setTimeout(() => verifyPosterNodes(box), 0);
  } catch (err) {
    logPush('error', 'رسم اليوم', 'يوم ' + n + ' — ' + errText(err));
  }

  /* the day page builds fresh canvases every time it runs. nothing painted them until
     something else asked, which is why a fresh load showed empty cards and the
     theme toggle was the only thing that filled them in. paint them here, once per
     frame, from the images already in memory. */
  repaintPostersSoon();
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
    const last = rows.filter(perfAvail).at(-1) || {};
    return `<div class="glass col" style="margin-bottom:12px">
      <h4>${pIcon(p)} ${pLabel(p)}</h4>
      <div class="kpi-grid tight">
        <div class="kpi-card"><div class="kpi-top">${T('views')}</div><strong>${ar(last.views)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">${T('likes')}</div><strong>${ar(last.likes)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">${T('comments')}</div><strong>${ar(last.comments)}</strong></div>
        <div class="kpi-card"><div class="kpi-top">${T('shares')}</div><strong>${ar(last.shares)}</strong></div>
      </div>
      <div class="chart-wrap" style="height:150px"><canvas id="dv-${p.key}"></canvas></div>
      <div class="table-wrap"><table class="ctable"><thead><tr><th>${T('time')}</th><th>${T('views')}</th><th>${T('likes')}</th><th>${T('comments')}</th></tr></thead>
        <tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${ar(r.views)}</td><td>${ar(r.likes)}</td><td>${ar(r.comments)}</td></tr>`).join('')}</tbody></table></div>
    </div>`;
  }).join('');

  box.innerHTML = `<button class="btn btn-ghost" data-back="detail">${T('back')}</button>
    <div class="page-head" style="margin-top:10px"><h1>${esc(vid.label || id)}</h1><span class="muted small">${snaps.length} ${T('readings')}</span></div>
    ${vid.day ? `<div class="dactions" style="margin-bottom:14px"><a class="btn btn-solid" href="#/day/${vid.day}">${LANG==='en' ? 'Open day '+vid.day+' in the plan' : 'صفحة اليوم '+perfNum(vid.day)+' في الخطة'}</a></div>` : ''}
    ${cards}`;

  plats.forEach(p => {
    const rows = snaps.map(s => {
      const v = (s.videos || []).find(x => x.id === id) || {};
      return { label: s.label, v: ((v.platforms || {})[p.key] || {}).views };
    });
    drawChart('dv-' + p.key, rows.map(r => r.label), [{
      label: T('views'), borderColor: p.color, backgroundColor: p.color + '22',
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
  box.innerHTML = `<button class="btn btn-ghost" data-back="compare">${T('backCompare')}</button>
    <div class="page-head" style="margin-top:10px"><h1>${pIcon(p)} ${pLabel(p)}</h1><span class="muted small">${rows.length} ${T('readings')}</span></div>
    <div class="kpi-grid">
      <div class="kpi-card"><div class="kpi-top">${T('lastRead')}</div><strong>${ar(last)}</strong></div>
      <div class="kpi-card"><div class="kpi-top">${T('change')}</div><strong>${last != null && first != null ? (last - first > 0 ? '+' : '') + ar(last - first) : '—'}</strong></div>
    </div>
    <div class="glass chart-card"><div class="chart-head"><h3>${pLabel(p)} مع الوقت</h3></div><div class="chart-wrap"><canvas id="chartFollow"></canvas></div></div>
    <div class="glass col"><h4>${T('readings')}</h4><div class="table-wrap"><table class="ctable"><thead><tr><th>الوقت</th><th>متابعين</th></tr></thead>
      <tbody>${rows.map(r => `<tr><td>${esc(r.label)}</td><td>${ar(r.v)}</td></tr>`).join('')}</tbody></table></div></div>`;
  drawChart('chartFollow', rows.map(r => r.label), [{
    label: pLabel(p), borderColor: p.color, backgroundColor: p.color + '22',
    data: rows.map(r => r.v), tension: .35, pointRadius: 3, borderWidth: 2, spanGaps: true
  }], {});
}

function drawChart(id, labels, datasets, opts = {}) {
  const el = document.getElementById(id);
  if (!el || typeof Chart === 'undefined') return;
  if (el._chart) el._chart.destroy();
  const light = document.body.classList.contains('light');
  const tick = light ? '#475569' : '#aab9d2';
  const grid = light ? 'rgba(15,23,42,.10)' : 'rgba(255,255,255,.085)';
  el._chart = new Chart(el, {
    type: opts.bar ? 'bar' : 'line',
    data: { labels, datasets },
    options: {
      responsive: true, maintainAspectRatio: false, rtl: LANG === 'ar', animation: opts.performance ? false : undefined, interaction: opts.performance ? {mode:'index',intersect:false} : undefined,
      plugins: { legend: { display: !!opts.legend, labels: { color: tick, font: { family: 'Cairo', size: 11 } } },
        ...(opts.titles ? { tooltip: { callbacks: { title: items => opts.titles[items[0].dataIndex] || items[0].label } } } : {}) },
      scales: {
        x: { ticks: { color: tick, font: { family: 'Cairo', size: 10 } }, grid: { color: grid } },
        y: { beginAtZero: !opts.performance, afterFit: sc => { sc.width = Math.max(sc.width + 20, 66); }, ticks: { color: tick, font: { family: 'Cairo', size: 10 }, precision: 0, padding: 6, callback: opts.performance ? (n=>perfNum(n)) : undefined }, grid: { color: grid } }
      }
    }
  });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { try { el._chart && el._chart.resize(); } catch (_) {} });
}

/* ---------- حفظ ---------- */
const dayRef = n => state.db.doc('days/day-' + String(n).padStart(2,'0'));
function draftOf(n) { return state.drafts['d' + n] || {}; }
function draftCount(n) { return Object.keys(draftOf(n)).length; }
function fieldVal(d, field, saved) { const e = draftOf(d.day)[field]; return e ? e.value : saved; }
function colorName(hex) {
  const m = { '#ff5a5a': 'أحمر', '#f5c542': 'ذهبي', '#10b981': 'أخضر', '#38bdf8': 'سماوي', '#a78bfa': 'بنفسجي', '#fb923c': 'برتقالي', '#ffffff': 'أبيض', '': 'بدون' };
  return m[hex] === undefined ? (hex || 'بدون') : m[hex];
}
/* a value written into the edit history or the review rows is read by a person, so
   an object is never printed as [object Object]: a hook image map says how many
   pictures it holds, and anything else object-shaped is named by its keys. */
function histText(v, en) {
  if (v === null || v === undefined || v === '') return en ? 'Empty' : 'فاضي';
  if (Array.isArray(v)) return v.map(x => histText(x, en)).join(' / ');
  if (typeof v === 'object') {
    const keys = Object.keys(v);
    if (!keys.length) return en ? 'Empty' : 'فاضي';
    if (keys.every(k => /^\{?img\d+\}?$/i.test(k))) return (en ? keys.length + ' hook image(s)' : perfNum(keys.length) + ' صورة في الهوك');
    return (en ? 'set: ' : 'متغير: ') + keys.slice(0, 6).join(', ') + (keys.length > 6 ? '…' : '');
  }
  return String(v);
}
function describeChange(field, before, after, entry) {
  const en = LANG === 'en';
  if (field === 'hookWords') {
    const a = (before || []), b = (after || []);
    const diffs = [];
    b.forEach((w, i) => { const prev = a[i] && a[i].text === w.text ? a[i].color : undefined; if ((prev || '') !== (w.color || '')) diffs.push(w.text + ': ' + colorName(prev || '') + ' ← ' + colorName(w.color || '')); });
    return { label: en ? 'Hook word colours' : 'ألوان كلمات الهوك', from: '', to: diffs.join(' · ') || (en ? 'updated' : 'اتغيّرت') };
  }
  if (field === 'scheduledAt') {
    const f = ms => Number.isFinite(ms) ? formatCairoClock(ms, true) : (en ? 'Empty' : 'فاضي');
    return { label: en ? 'Publish time' : 'موعد النشر', from: f(before), to: f(after) };
  }
  if (field === 'status') return { label: en ? 'Status' : 'الحالة', from: statusLabel(status3({ status: before })), to: statusLabel(status3({ status: after })) };
  if (field === 'shirtType') return { label: en ? 'Outfit type' : 'نوع اللبس', from: clothLabel(before, en) || '—', to: clothLabel(after, en) || '—' };
  if (field === 'shirtColor') return { label: en ? 'Outfit colour' : 'لون اللبس', from: (SHIRT_COLORS.find(c => c.hex === before) || {}).name || before || '—', to: (SHIRT_COLORS.find(c => c.hex === after) || {}).name || after || '—' };
  const label = (entry && entry.label) || field;
  const fmt = v => histText(v, en);
  const cut = t => t.length > 90 ? t.slice(0, 90) + '…' : t;
  return { label, from: cut(fmt(before)), to: cut(fmt(after)) };
}
/* what he sees when the save is done, and the moment the generate button is
   allowed to light up */
/* the render button's enabled state is read from the state every time it is about
   to matter, instead of only when the page happens to redraw: the page deliberately
   does not redraw itself under him, so a button painted while a draft was pending
   stayed dark long after the draft was gone. */
function syncRenderButton(n) {
  try {
    const btn = document.querySelector('#dayDetail [data-render="' + n + '"]');
    if (!btn) return;
    const ready = !!(state.savedOk && state.savedOk[n]) || draftCount(n) === 0;
    btn.disabled = !ready;
    btn.classList.toggle('is-locked', !ready);
  } catch (e) {}
}
function confirmSaved(n) {
  state.savedOk = state.savedOk || {};
  state.savedOk[n] = Date.now();
  const en = LANG === 'en';
  toast(en ? 'All data saved' : 'تم حفظ جميع البيانات', 6000);
  logPush('ok', en ? 'Save & review' : 'حفظ ومراجعة', en ? 'All data saved - the generate button is now live' : 'تم حفظ جميع البيانات — زر «جهّز» بقى شغال', { dayId: 'day-' + String(n).padStart(2, '0') });
  paintDraftBar(n);
  try { renderDay(n); } catch (e) {}
  syncRenderButton(n);
}

/* the film and its controls. the picture is the button: a press on it plays and a
   press again pauses, as on the player he pointed at. the bar along the bottom
   carries play, the time, the scrub line, the volume and fullscreen, and it hides
   itself while the film runs so nothing sits over the picture. */
function filmClock(t) {
  const s = Math.max(0, Math.floor(Number(t) || 0));
  return Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2);
}
function paintFilm(root) {
  if (!root) return;
  const v = root.querySelector('video');
  if (!v) return;
  const dur = Number(v.duration) || 0;
  const cur = Number(v.currentTime) || 0;
  const playing = !v.paused && !v.ended;
  const play = root.querySelector('[data-fp-play]');
  if (play) play.innerHTML = playing ? ICON_PAUSE : ICON_PLAY;
  const curEl = root.querySelector('[data-fp-cur]');
  const durEl = root.querySelector('[data-fp-dur]');
  if (curEl) curEl.textContent = filmClock(cur);
  if (durEl) durEl.textContent = dur ? filmClock(dur) : '0:00';
  const seek = root.querySelector('[data-fp-seek]');
  if (seek) {
    const pct = dur ? Math.min(100, cur / dur * 100) : 0;
    if (document.activeElement !== seek) seek.value = String(Math.round(pct * 10));
    seek.style.setProperty('--p', pct.toFixed(2) + '%');
  }
  const mute = root.querySelector('[data-fp-mute]');
  if (mute) mute.innerHTML = (v.muted || v.volume === 0) ? ICON_MUTE : ICON_VOL;
  root.classList.toggle('is-playing', playing);
  root.classList.toggle('is-ended', !!v.ended);
}
function bindFilm(root) {
  if (!root) return;
  const v = root.querySelector('video');
  if (!v) return;
  /* property handlers, not addEventListener: the film element is kept alive across
     re-renders (perf-268), and a listener bound once to an earlier video node kept
     firing on an element that was no longer on the page. binding the current node
     every time is what makes a press play the film that is on the screen. */
  const play = root.querySelector('[data-fp-play]');
  const seek = root.querySelector('[data-fp-seek]');
  const vol = root.querySelector('[data-fp-vol]');
  const mute = root.querySelector('[data-fp-mute]');
  const fs = root.querySelector('[data-fp-fs]');
  const toggle = () => {
    if (v.ended) { try { v.currentTime = 0; } catch (e) {} }
    if (v.paused) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
    paintFilm(root);
  };
  const stop = e => { e.stopPropagation(); };
  if (play) { play.onclick = e => { stop(e); e.preventDefault(); toggle(); }; play.onpointerdown = stop; }
  if (seek) {
    seek.onpointerdown = stop;
    seek.onclick = stop;
    seek.oninput = e => {
      stop(e);
      const d = Number(v.duration) || 0;
      if (d) { try { v.currentTime = Number(seek.value) / 1000 * d; } catch (err) {} }
      paintFilm(root);
    };
  }
  if (vol) {
    vol.onpointerdown = stop;
    vol.onclick = stop;
    vol.oninput = e => {
      stop(e);
      v.volume = Math.max(0, Math.min(1, Number(vol.value)));
      v.muted = v.volume === 0;
      paintFilm(root);
    };
  }
  if (mute) { mute.onclick = e => {
    stop(e); e.preventDefault();
    v.muted = !v.muted;
    if (!v.muted && v.volume === 0) v.volume = 1;
    if (vol) vol.value = String(v.muted ? 0 : v.volume);
    paintFilm(root);
  }; mute.onpointerdown = stop; }
  if (fs) { fs.onclick = e => {
    stop(e); e.preventDefault();
    try {
      if (document.fullscreenElement) { document.exitFullscreen(); }
      else if (root.requestFullscreen) { root.requestFullscreen(); }
      else if (v.webkitEnterFullscreen) { v.webkitEnterFullscreen(); }
    } catch (err) {}
  }; fs.onpointerdown = stop; }
  /* the picture itself takes the press; the bar does not toggle the film */
  root.onclick = e => {
    if (e.target.closest && e.target.closest('.fp-bar')) return;
    e.preventDefault();
    toggle();
  };
  v.ontimeupdate = () => paintFilm(root);
  v.onplay = () => paintFilm(root);
  v.onpause = () => paintFilm(root);
  v.onended = () => paintFilm(root);
  v.onloadedmetadata = () => paintFilm(root);
  v.ondurationchange = () => paintFilm(root);
  v.onvolumechange = () => paintFilm(root);
  root.dataset.filmBound = '1';
  paintFilm(root);
}
function bindFilms() {
  document.querySelectorAll('[data-film]').forEach(bindFilm);
}

function paintDraftBar(n) {
  paintPoster(n);
  /* the block's own Save button is drawn with `disabled` when it renders, and a
     text edit only repaints this bar - so the button stayed disabled after he
     typed and pressing it did nothing at all. every section button is
     re-evaluated here, which is the one place that always runs. */
  try {
    document.querySelectorAll('[data-sec-save]').forEach(btn => {
      const dn = Number(btn.dataset.secSave), sec = btn.dataset.sec;
      const cnt2 = sectionDrafts(dn, sec).length;
      btn.disabled = !state.live || cnt2 === 0;
      const en2 = LANG === 'en';
      btn.textContent = (en2 ? 'Save' : 'حفظ') + (cnt2 ? ' (' + perfNum(cnt2) + ')' : '');
    });
  } catch (e) { /* a missing button must never stop the bar */ }
  const bar = document.querySelector('.draftbar');
  if (!bar) return;
  const c = draftCount(n);
  bar.classList.toggle('on', c > 0);
  const label = bar.querySelector('span');
  if (label) label.textContent = c ? (LANG === 'en' ? perfNum(c) + ' unsaved changes' : perfNum(c) + ' تعديلات لم تُحفظ') : (LANG === 'en' ? 'No unsaved changes' : 'مفيش تغييرات غير محفوظة');
  const btn = bar.querySelector('[data-review]');
  if (btn) btn.disabled = !c;
  const saveBtn = document.querySelector('[data-save-all]');
  if (saveBtn) saveBtn.disabled = false;
  /* the button was re-locked here with the old rule - confirmation or nothing -
     right after the markup had drawn it live because nothing was pending. that is
     the whole reason it stayed dark: this bar runs on every draft change, so the
     stricter rule always won. the bar now asks syncRenderButton, which applies the
     one rule the markup uses. */
  syncRenderButton(n);
}
/* the hook lives inside choices, with the word colours. staging it as a plain
   field made the save compare it with a top level copy and read it back from
   there, so the write went to choices while the check quoted the other value and
   the log said the two disagreed. every field in this list is read and written
   at choices[field]. */
const HOOK_CHOICE_FIELDS = ['hook', 'ctaLine1', 'ctaLine2'];
/* one pending autosave per day and field */
const AUTOSAVE_T = {};
function stage(d, field, value, label, choice = false, light = false) {
  if (!d) { logPush('fail', 'تعديل:' + field, 'اليوم مش موجود'); return; }
  if (!state.live) { logPush('fail', 'تعديل:' + field, 'الصفحة مش متصلة — التعديل ما اتنفذش'); toast(LANG === 'en' ? 'Not connected' : 'الصفحة مش متصلة — التعديل ما اتنفذش'); return; }
  const key = 'd' + d.day;
  const draft = state.drafts[key] || (state.drafts[key] = {});
  const saved = choice ? (d.choices || {})[field] : d[field];
  const sameVal = JSON.stringify(value ?? null) === JSON.stringify(saved ?? null);
  if (sameVal) { delete draft[field]; logPush('noop', 'تعديل:' + field, 'نفس القيمة المحفوظة — التعديل اتشال'); }
  else { draft[field] = { value, label: label || field, choice }; logPush('ok', 'تعديل:' + field, 'مستني حفظ: ' + String(value === null ? 'بدون' : value).slice(0, 140) + (lockInfo(d).published ? ' (اليوم منشور)' : '')); }
  if (!Object.keys(draft).length) delete state.drafts[key];
  /* an edit after a save means the film he would press for is no longer the film
     he confirmed: the generate button goes dark until he saves and confirms again */
  if (state.savedOk && state.savedOk[d.day]) { delete state.savedOk[d.day]; }
  if (light) { paintDraftBar(d.day); syncRenderButton(d.day); return; }
  renderDay(d.day); renderPlan();
}
function dropDraftField(n, field) {
  const key = 'd' + n;
  if (state.drafts[key]) { delete state.drafts[key][field]; if (!Object.keys(state.drafts[key]).length) delete state.drafts[key]; }
  renderDay(n); renderPlan();
}
/* which draft fields belong to which block on the day page, so a section's
   save button commits only its own edits */
/* if anything above throws during init, the main click handler at the end of
   this file is never registered and every button goes dead with no message. this
   listener is registered before that risk and takes over the two buttons he needs
   most, saying in the log that it did. */
let MAIN_CLICK_BOUND = false;
/* ---------- a button that shows it is working ----------
   he pressed things and could not tell whether anything happened. every button now takes a busy
   state the moment it is pressed: it dims, it stops taking a second press, and it comes back when
   the handler is done. capture phase, so it applies before any handler runs. */
function markBusy(btn) {
  if (!btn || btn.dataset.busyAt) return;
  btn.dataset.busyAt = String(Date.now());
  btn.dataset.wasDisabled = btn.disabled ? '1' : '';
  btn.classList.add('is-busy');
  btn.setAttribute('aria-busy', 'true');
  btn.disabled = true;
}
function clearBusy(btn) {
  if (!btn || !btn.dataset.busyAt) return;
  delete btn.dataset.busyAt;
  btn.classList.remove('is-busy');
  btn.removeAttribute('aria-busy');
  if (!btn.dataset.wasDisabled) btn.disabled = false;
  delete btn.dataset.wasDisabled;
}
document.addEventListener('click', e => {
  const b = e.target && e.target.closest ? e.target.closest('button, [role="button"]') : null;
  if (b) {
    markBusy(b);
    /* the handler may be sync or async; either way the button comes back on its own, and a
       handler that finishes sooner just gives it back sooner */
    setTimeout(() => clearBusy(b), 900);
    setTimeout(() => clearBusy(b), 2500);
  }
}, true);
document.addEventListener('click', e => {
  if (MAIN_CLICK_BOUND) return;
  const t = e.target.closest('[data-sec-save],[data-sec-view]');
  if (!t) return;
  try {
    logPush('fail', 'الأزرار', 'المعالج الرئيسي مش متسجل — اشتغلت من المسار الاحتياطي');
    if (t.dataset.secSave) {
      try { if (typeof syncDraftFromDom === 'function') syncDraftFromDom(Number(t.dataset.secSave), t.dataset.sec); } catch (e) {}
      if (typeof saveDraft === 'function') saveDraft(Number(t.dataset.secSave), (typeof SECTION_FIELDS === 'object' ? SECTION_FIELDS[t.dataset.sec] : null) || null);
    } else if (t.dataset.secView) {
      if (typeof openSectionView === 'function') openSectionView(Number(t.dataset.secView), t.dataset.sec);
    }
  } catch (err) { logPush('error', 'الأزرار', errText(err)); }
}, true);
const SECTION_FIELDS = {
  first: ['title', 'hook', 'hookWords', 'imageUrl'],
  outfit: ['shirtType', 'shirtColor', 'logoId', 'logoSize', 'logoInk', 'beard'],
  script: ['problem', 'steps', 'openLine', 'narration', 'caption', 'cta', 'ctaLine1', 'ctaLine2', 'tease'],
  video: ['videoUrl', 'scheduledAt', 'publishTime']
};
function sectionDrafts(n, sec) {
  const draft = draftOf(n); const keys = SECTION_FIELDS[sec] || [];
  return Object.keys(draft).filter(k => keys.indexOf(k) >= 0);
}
function secHead(title, n, sec, opts) {
  const en = LANG === 'en';
  const dis = !!(opts && opts.dis) || !state.live;
  const cnt = sectionDrafts(n, sec).length;
  const saveBtn = `<button type="button" class="btn btn-ghost" style="padding:6px 14px;font-size:13px" data-sec-save="${n}" data-sec="${sec}"${dis ? ' disabled' : ''}>${en ? 'Save' : 'حفظ'}${cnt ? ' (' + perfNum(cnt) + ')' : ''}</button>`;
  const viewBtn = opts && opts.view ? `<button type="button" class="btn btn-ghost" style="padding:6px 14px;font-size:13px" data-sec-view="${n}" data-sec="${sec}">${en ? 'View' : 'عرض'}</button>` : '';
  const pubBtn = opts && opts.publish ? `<button type="button" class="btn btn-solid" style="padding:6px 14px;font-size:13px" data-pub="${n}"${dis ? ' disabled' : ''}>${en ? 'Publish' : 'نشر'}</button>` : '';
  return `<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap"><h4 style="margin:0">${title}</h4><div style="display:flex;gap:8px">${viewBtn}${saveBtn}${pubBtn}</div></div>`;
}
/* عرض: show this section's visual on its own, full size - the poster for the
   first screen, the outfit render for the clothes block. Nothing is written. */
function openSectionView(n, sec) {
  const d = state.days.find(x => x.day === n); if (!d) return;
  let box = document.getElementById('secView');
  if (!box) {
    box = document.createElement('div'); box.id = 'secView';
    box.style.cssText = 'position:fixed;inset:0;background:rgba(5,8,14,.88);z-index:9999;display:flex;align-items:center;justify-content:center;padding:24px;cursor:zoom-out';
    box.addEventListener('click', () => box.remove());
    document.body.appendChild(box);
  }
  box.innerHTML = '';
  if (sec === 'first') {
    const cv = document.createElement('canvas');
    cv.width = POSTER_W; cv.height = POSTER_H;
    cv.dataset.posterCanvas = String(d.day);
    cv.style.cssText = 'max-height:92vh;max-width:92vw;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)';
    drawPoster(cv.getContext('2d'), cv.width, cv.height, d);
    box.appendChild(cv);
  } else {
    const m = state.poses; if (!m) return;
    const cv = document.createElement('canvas');
    cv.width = m.canvas.width; cv.height = m.canvas.height;
    cv.style.cssText = 'max-height:92vh;max-width:92vw;border-radius:14px;box-shadow:0 20px 60px rgba(0,0,0,.6)';
    const pose = poseById(state.poseId) || (m.poses || [])[0];
    if (pose) drawPose(cv.getContext('2d'), cv, pose, previewOpts(), m);
    box.appendChild(cv);
  }
}
/* the pickup builds from renders/<day>. A save that only touches days/<day>
   leaves the render document holding an older outfit (or none at all), which is
   how a burgundy render came out of an orange choice. So every save mirrors the
   chosen garment, colour and logo into the render document, creating it when it
   does not exist yet, and never touching status or version. */
function colorNameFor(hex) {
  const h = String(hex || '').toUpperCase();
  const hit = (typeof SHIRT_COLORS !== 'undefined' ? SHIRT_COLORS : []).find(c => String(c.hex || '').toUpperCase() === h);
  return hit ? hit.name : '';
}
async function syncOutfitDoc(n, day, loud) {
  if (!state.live || !state.user || !state.db) return true;
  const id = 'day-' + String(n).padStart(2, '0');
  const en = LANG === 'en';
  const o = outfitNow(n);
  if (!o.color) { if (loud) logPush('noop', 'اللبس في السجل', id + ' — مفيش لون متسجل'); return true; }
  /* logoId and logoSize go in on every save, empty when no brand is picked. A
     missing key is what let a logo-less request reach the renderer while the
     page was showing a brand on the chest; an empty value is a fact. */
  /* no brand is a valid choice: it goes to the renderer as an empty value so the
     document says "no logo", instead of the field being missing. */
  if (!o.logoId) logPush('noop', 'اللبس في السجل', id + ' — من غير براند، بيتسجل كده');
  /* a queued or running request belongs to one press: the outfit it carries is
     what the renderer is working from. a later save must not rewrite it under the
     same version — that is how one request came to say new-balance and then puma.
     the change waits for the next press, which gets its own version. */
  const cur = state.renders[id] || {};
  if (cur.status === 'queued' || cur.status === 'running') {
    logPush('noop', 'اللبس في السجل', id + ' — الطلب ' + (cur.version ? 'نسخة ' + cur.version : 'الحالي') + ' شغال، التعديل هيروح مع الطلب الجاي');
    if (loud) toast(en ? 'Saved here. The request in flight keeps the outfit it was sent with — your change goes with the next render.' : 'اتحفظ هنا. الطلب اللي شغال بيفضل بلبسه اللي اتبعت بيه — تعديلك هيروح مع الريندر الجاي.', 8000);
    return true;
  }
  /* the garment he picked, not a fixed one. only the render request payload
     narrows it to what the renderer can draw; this mirror is the record of his
     choice, and the page shows the same thing. */
  const garment = o.garment || 'hoodie';
  const payload = {
    dayId: id,
    day: Number(n),
    outfit: { type: garment, color: o.color, colorName: o.colorName },
    logoId: o.logoId,
    logoSize: o.logoSize,
    logoInk: o.logoInk,
    outfitUpdatedAt: new Date().toISOString()
  };
  try {
    await state.db.collection('renders').doc(id).set(payload, { merge: true });
    logPush('ok', 'اللبس في السجل', id + ' — ' + garment + ' · ' + o.color + (o.colorName && o.colorName !== o.color ? ' ' + o.colorName : '') + ' · ' + (o.logoId || 'بدون براند') + ' ' + o.logoSize);
    try {
      const chk = await state.db.collection('renders').doc(id).get();
      const got = (chk && chk.exists ? (chk.data() || {}) : {});
      const gotType = (got.outfit || {}).type || '';
      const gotColor = (got.outfit || {}).color || '';
      if (gotType && gotType !== garment) logPush('error', 'اللبس في السجل', id + ' — السجل فيه ' + gotType + ' والمفروض ' + garment);
      else logPush('ok', 'اللبس في السجل', id + ' — اتأكد من السجل: ' + gotType + ' · ' + gotColor);
    } catch (e2) {}
    return true;
  } catch (e) {
    logPush('fail', 'اللبس في السجل', id + ' — ما اتكتبش: ' + errText(e));
    toast(LANG === 'en' ? 'Saved here, but the renderer did not receive the outfit' : 'اتحفظ هنا، بس اللبس ما وصلش للريندرر');
    return false;
  }
}
/* what is on the screen is what gets written. the page's own change tracking can
   miss an edit (a value typed back to the same text, an input that never fired),
   and a save that then did nothing and said nothing is the thing he read as a
   broken page. this reads the section's fields out of the DOM first. */
const CHOICE_FIELDS = ['hook', 'hookWords', 'templateId', 'shirtType', 'shirtColor', 'logoId', 'logoSize', 'logoInk', 'beard', 'ctaLine1', 'ctaLine2'];
function syncDraftFromDom(n, sec) {
  const root = document.querySelector('#dayDetail');
  if (!root) return 0;
  const fields = SECTION_FIELDS[sec] || [];
  const d = state.days.find(x => x.day === n);
  if (!d || !fields.length) return 0;
  let touched = 0;
  root.querySelectorAll('[data-edit]').forEach(el => {
    const f = el.dataset.field;
    if (!f || fields.indexOf(f) < 0) return;
    const v = ('value' in el) ? el.value : el.textContent;
    const choice = CHOICE_FIELDS.indexOf(f) >= 0;
    const saved = choice ? (d.choices || {})[f] : d[f];
    if (JSON.stringify(v ?? null) === JSON.stringify(saved ?? null)) return;
    stage(d, f, v, el.dataset.label || f, choice, true);
    touched++;
  });
  return touched;
}
/* a write the database refuses for quota is not a failed edit: it is the whole
   project out of allowance until the daily reset. it must say that, and it must
   stop the page retrying on every keystroke - every retry is another write. */
function isQuotaError(e) {
  try {
    const code = Number((e && (e.code || (e.cause && e.cause.code))) || 0);
    const msg = String((e && e.message) || '') + ' ' + String((e && e.status) || '');
    return code === 429 || /RESOURCE_EXHAUSTED|Quota exceeded|quota/i.test(msg);
  } catch (x) { return false; }
}
function quotaStopped() {
  if (!state.quotaDead) {
    state.quotaDead = Date.now();
    toast(LANG === 'en'
      ? 'The database is paused: the daily quota is used up. It comes back around 10:00 Cairo. Your edits stay on this device until then.'
      : 'قاعدة البيانات واقفة مؤقتًا — الكوتة اليومية خلصت. بترجع حوالي ١٠:٠٠ الصبح بتوقيت القاهرة. تعديلاتك محفوظة على الجهاز لحد ما ترجع.', 12000);
  }
  logPush('error', 'قاعدة البيانات', 'الكتابة مرفوضة — الكوتة اليومية خلصت (429)');
}
function quotaDead() {
  return !!state.quotaDead && (Date.now() - state.quotaDead) < 6 * 3600 * 1000;
}
/* ---------- our own ceiling ----------
   Firebase gives 20,000 document writes a day and says nothing until they are gone. A loop in
   this page can eat that in an afternoon, and then every write fails at once and he cannot tell
   a full quota from a broken page. So the page keeps its own count and stops well before the
   real ceiling, on its own terms, with its own sentence. The count is per local day. */
const WRITE_CAP = 1200;
function writeKey() { return 'ga-writes-' + new Date().toISOString().slice(0, 10); }
function writesToday() { try { return Number(localStorage.getItem(writeKey()) || 0) || 0; } catch (e) { return 0; } }
function budgetLeft() { return Math.max(0, WRITE_CAP - writesToday()); }
function spendWrite() {
  try { localStorage.setItem(writeKey(), String(writesToday() + 1)); } catch (e) {}
  return budgetLeft();
}
function budgetStopped() {
  if (state.budgetDead) return;
  state.budgetDead = Date.now();
  toast(LANG === 'en'
    ? 'This page has done all the saving it will do today — it stops well before the database limit. Nothing is lost: your edits stay on this device.'
    : 'الصفحة عملت كل الحفظ المسموح بيه النهاردة — بتوقف قبل حد قاعدة البيانات بمسافة. مفيش حاجة ضاعت: تعديلاتك محفوظة على الجهاز.', 12000);
  logPush('error', 'حفظ', 'وقف الحفظ الذاتي — الحد اليومي للصفحة خلص (' + writesToday() + ' كتابة)');
}
/* ---------- a stuck connection ----------
   the client can wedge: an operation that is abandoned while the sdk still holds it
   (a transaction raced against a timeout) leaves every later read queued behind it,
   and then even a cache read never answers. «حاول تاني» cannot fix that - the client
   itself has to be rebuilt. so the page keeps his unsaved edit, rebuilds the client
   and comes back to it, instead of showing him a frozen page on a publish night. */
const DRAFT_STASH = 'ga-drafts-stash';
function stashDrafts(why) {
  try {
    const out = { at: Date.now(), why: String(why || ''), days: {} };
    Object.keys(state.drafts || {}).forEach(k => { out.days[k] = state.drafts[k]; });
    sessionStorage.setItem(DRAFT_STASH, JSON.stringify(out));
    return Object.keys(out.days).length;
  } catch (e) { return 0; }
}
function takeStash() {
  try {
    const raw = sessionStorage.getItem(DRAFT_STASH);
    if (!raw) return null;
    sessionStorage.removeItem(DRAFT_STASH);
    const j = JSON.parse(raw);
    if (!j || !j.days || !Object.keys(j.days).length) return null;
    if (Date.now() - Number(j.at || 0) > 12 * 3600 * 1000) return null;
    return j;
  } catch (e) { return null; }
}
function recoverClient(why) {
  const en = LANG === 'en';
  const n = stashDrafts(why);
  try { toast((en ? 'The database connection is stuck — the page is rebuilding it' : 'الاتصال بقاعدة البيانات اتعلّق — الصفحة بتعيد نفسها') + (n ? (en ? ', your unsaved edit is kept' : '، والتعديل اللي ما اتحفظش محفوظ هنا') : ''), 9000); } catch (e) {}
  setTimeout(() => {
    try { if (state.db && state.db.terminate) state.db.terminate(); } catch (e) {}
    location.reload();
  }, 900);
}
/* after the rebuild the page puts his unsaved words back in the boxes, marked
   unsaved, so the edit is never silently lost and never silently written either */
function applyStash() {
  const j = takeStash();
  if (!j) return;
  let restored = 0;
  Object.keys(j.days).forEach(key => {
    const n = Number(String(key).replace(/^d/, ''));
    const fields = j.days[key] || {};
    if (!state.days.some(x => Number(x.day) === n)) return;
    state.drafts[key] = fields;
    Object.keys(fields).forEach(f => {
      const el = document.querySelector('[data-edit="' + n + '"][data-field="' + f + '"]');
      if (!el) return;
      const v = fields[f] ? fields[f].value : '';
      el.value = Array.isArray(v) ? v.join('\n') : (v == null ? '' : String(v));
      restored++;
    });
    try { paintDraftBar(n); } catch (e) {}
  });
  if (restored) {
    const en = LANG === 'en';
    toast(en ? 'Your unsaved edit is back — press save' : 'التعديل اللي ما اتحفظش رجع زي ما كان — دوس حفظ', 10000);
    logPush('ok', 'حفظ', en ? 'unsaved edit restored after the reconnect' : 'التعديل اللي ما اتحفظش رجع بعد إعادة الاتصال');
  }
}
function withTimeout(p, ms, why) {
  return Promise.race([
    p,
    new Promise((_res, rej) => setTimeout(() => rej(new Error(why || 'timeout')), ms))
  ]);
}
async function saveDraft(n, onlyFields) {
  const key = 'd' + n; const full = state.drafts[key];
  const d = state.days.find(x => x.day === n);
  if (!d || !full || !Object.keys(full).length) {
    logPush('noop', 'حفظ', 'مفيش تعديلات مستنية');
    /* a press of save with nothing pending still confirms: the render button is
       gated on that confirmation, and a save that quietly does nothing is what he
       read as a broken page. */
    confirmSaved(n);
    return;
  }
  const draft = onlyFields ? Object.fromEntries(Object.entries(full).filter(([k]) => onlyFields.indexOf(k) >= 0)) : full;
  if (!Object.keys(draft).length) { logPush('noop', 'حفظ', 'مفيش تعديلات في السكشن ده'); toast(LANG === 'en' ? 'Nothing to change in this block' : 'مفيش تغيير في البلوك ده — البيان محفوظ زي ما هو', 4000); return; }
  const en = LANG === 'en';
  /* once the database has refused a write for quota, or this page has spent its own allowance,
     there is nothing to gain from trying again: every attempt is another refused call, and a
     refused call is what made tonight look like a broken page. */
  if (quotaDead() || state.budgetDead) {
    logPush('noop', 'حفظ', 'مش بيحاول يحفظ — الكتابة واقفة لحد ما الحصة ترجع');
    quotaStopped();
    return;
  }
  if (budgetLeft() <= 0) { budgetStopped(); return; }
  spendWrite();
  try {
    /* the save is written inside a transaction, and a project out of daily quota
       refuses transactions while ordinary writes still land - which is exactly
       what happened tonight: every save failed and nothing he typed could be
       stored, while a plain update went through. the same body now runs against a
       plain read-then-update when the transaction is refused, so his edit lands,
       and he is told the quota is what is wrong rather than his edit. */
    const saveBody = async tx => {
      const ref = dayRef(n);
      const snap = await tx.get(ref); const old = snap.data();
      if (!old || lockInfo(old).locked) throw new Error('locked');
      const changes = {}; let choices = { ...(old.choices || {}) }; let choicesTouched = false; const history = [];
      for (const [field, e] of Object.entries(draft)) {
        const before = (e.choice || HOOK_CHOICE_FIELDS.indexOf(field) >= 0) ? (old.choices || {})[field] : old[field];
        history.push({ field: e.label, from: histText(before, false).slice(0, 400), to: histText(e.value, false).slice(0, 400), at: new Date().toISOString() });
        if (field === 'hook') {
          /* the same text in both places: a day document that still carries the
             old top level hook is the value that was quoted back as "the record
             disagrees" while the page showed the new text */
          changes.hook = e.value;
          /* keep the colour of every word that survives the edit */
          const keep = {};
          ((old.choices || {}).hookWords || []).forEach(w => { const k = String((w && w.text) || '').replace(POSTER_CLEAN, ''); if (k && w && w.color) keep[k] = w.color; });
          choices = { ...choices, hook: e.value, hookWords: splitWords(e.value).map(t => ({ text: t.text, color: keep[String(t.text).replace(POSTER_CLEAN, '')] || '' })) };
          choicesTouched = true;
        }
        else if (field === 'hookWords') { choices = { ...choices, hookWords: e.value }; choicesTouched = true; }
        else if (e.choice) { choices = { ...choices, [field]: e.value }; choicesTouched = true; }
        else if (field === 'narration' && !String(e.value || '').trim() && String(old.narration || '').trim()) {
          /* an empty box is not an instruction to delete the paragraph */
          logPush('noop', 'حفظ', 'الكلام فاضي في المسودة — المحفوظ ما اتمسحش');
          history.pop();
          continue;
        }
        else changes[field] = e.value;
      }
      if (Object.prototype.hasOwnProperty.call(changes, 'scheduledAt')) {
        const ms = Number(changes.scheduledAt);
        if (Number.isFinite(ms)) {
          const pp = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: CAIRO, hour: '2-digit', minute: '2-digit', hour12: false }).formatToParts(new Date(ms)).map(x => [x.type, x.value]));
          changes.publishTime = pp.hour + ':' + pp.minute;
        } else { changes.publishTime = ''; changes.scheduledAt = null; }
      }
      if (choicesTouched) changes.choices = choices;
      changes.history = [...history, ...(old.history || [])].slice(0, 80);
      tx.update(ref, changes);
      return { ...old, ...changes };
    };
    let next;
    try {
      next = await withTimeout(state.db.runTransaction(saveBody), 20000, 'quota-or-network');
    } catch (eTx) {
      const whyTx = String((eTx && eTx.message) || '');
      /* our own twenty seconds ran out: the transaction is still in the client's
         queue, and every later read - even a cache read - waits behind it. the
         honest move is to rebuild the client with his edit kept, not to send a
         second write into the same jam. */
      if (whyTx === 'quota-or-network') { stashDrafts('save-timeout'); recoverClient('save-timeout'); return; }
      if (!isQuotaError(eTx)) throw eTx;
      const plainTx = { get: r => r.get({ source: 'server' }), update: (r, ch) => r.update(ch) };
      next = await saveBody(plainTx);
      logPush('noop', 'حفظ', 'اتحفظ من غير المعاملة — قاعدة البيانات رافضة المعاملات');
      quotaStopped();
    }
    if (onlyFields) {
      const rest = state.drafts[key] || {};
      onlyFields.forEach(f => { delete rest[f]; });
      if (!Object.keys(rest).length) delete state.drafts[key]; else state.drafts[key] = rest;
    } else {
      delete state.drafts[key];
    }
    Object.assign(d, next);
    if (state.shown) { delete state.shown['first@' + n]; delete state.shown['outfit@' + n]; }
    renderPlan(); renderDay(n); setTimeout(paintAllPosters, 0);
    toast(en ? 'Saved' : 'تم الحفظ');
    logPush('ok', 'حفظ', 'اتحفظ: ' + Object.keys(draft).map(k => (draft[k].label || k)).join(' · '), { dayId: 'day-' + String(n).padStart(2, '0') });
    /* every save mirrors the outfit, not only the ones that touch it: a day
       saved before a brand was picked still needs the brand once it is. */
    const touchedOutfit = Object.keys(draft).some(k => ['shirtColor', 'shirtType', 'logoId', 'logoSize', 'logoInk'].indexOf(k) >= 0);
    try {
      const snap2 = await state.db.collection('days').doc('day-' + String(n).padStart(2, '0')).get({ source: 'server' });
      const stored = (snap2 && snap2.exists ? (snap2.data() || {}) : null);
      if (stored) {
        const norm = v => (Array.isArray(v) ? JSON.stringify(v) : String(v === undefined || v === null ? '' : v));
        const bad = [];
        Object.keys(draft).forEach(k => {
          const want = draft[k].value;
          const got = (draft[k].choice || HOOK_CHOICE_FIELDS.indexOf(k) >= 0) ? ((stored.choices || {})[k]) : stored[k];
          if (norm(got) !== norm(want)) bad.push(k + ': السجل فيه «' + norm(got).slice(0, 40) + '» والمفروض «' + norm(want).slice(0, 40) + '»');
        });
        if (bad.length) logPush('error', 'حفظ', 'اتكتب في الصفحة بس السجل مختلف — ' + bad.join(' · '), { dayId: 'day-' + String(n).padStart(2, '0') });
        else logPush('ok', 'حفظ', 'اتأكد من السجل: ' + Object.keys(draft).join(' · '), { dayId: 'day-' + String(n).padStart(2, '0') });
      }
    } catch (e3) {}
    await syncOutfitDoc(n, d, touchedOutfit);
    /* his order: the save comes first, the confirmation second, and only then does
       the generate button light up */
    confirmSaved(n);
  } catch (e) {
    appLog('error', 'saveDraft', (e && e.code) || (e && e.message) || 'unknown', { stack: e && e.stack, dayId: 'day-' + String(n).padStart(2, '0') });
    const why = String((e && e.message) || (e && e.code) || 'unknown');
    logPush('fail', 'حفظ', (why === 'locked') ? 'اليوم مقفول' : ('ما اتحفظش: ' + why), { dayId: 'day-' + String(n).padStart(2, '0') });
    /* the old line said «جرّب تاني» for every failure, including a database that
       is refusing every write until tomorrow - so he retried an edit that could
       never land and blamed himself for it. the message now names the failure. */
    if (isQuotaError(e) || why === 'quota-or-network') quotaStopped();
    else if (why === 'locked') toast(T('lockToast'));
    else toast(en ? ('Not saved: ' + why) : ('التعديل ما اتحفظش — ' + why), 8000);
  }
}
async function runSelfTest() {
  const en = LANG === 'en';
  const results = [];
  /* the clothing section is off the page: its steps are not failures any more,
     they are simply not part of the page */
  const GARMENT_STEPS = ['day colour swatches', 'day outfit type', 'day beard', 'clothes types',
    'brand logo picker', 'custom outfit colour', 'outfit from the sheet row', 'render request',
    'hoodie request carries colour and logo', 'دوس لون → تعديل مستني حفظ',
    'حفظ سكشن اللبس → القيمة في الكتابة', 'البراند بيتسجل كـchoice وبيوصل للطلب',
    'طلب الرندر بيشيل البراند والحجم', 'الحالة واللحية ونوع اللبس'];
  const outfitGone = () => !document.querySelector('#dayDetail [data-type]');
  const step = async (name, fn) => {
    if (GARMENT_STEPS.indexOf(name) >= 0 && outfitGone()) {
      results.push({ name, pass: true, skipped: true });
      logPush('noop', 'اختبار: ' + name, 'اللبس اتشال من الصفحة — الخطوة مش مطلوبة');
      return;
    }
    try { await fn(); results.push({ name, pass: true }); logPush('ok', 'اختبار: ' + name, 'عدّى'); }
    catch (e) {
      results.push({ name, pass: false, err: String((e && e.message) || e) });
      appLog('error', 'selftest:' + name, String((e && e.message) || e), { stack: e && e.stack });
      logPush('fail', 'اختبار: ' + name, String((e && e.message) || e));
    }
  };
  const savedDb = state.db;
  const writes = [];
  state.db = {
    collection: () => ({
      add: async d => { writes.push(d); return { id: 'mock' }; },
      doc: () => ({ set: async d => { writes.push(d); }, get: async () => ({ exists: false, data: () => ({}) }), onSnapshot: () => () => {} })
    }),
    doc: () => ({ update: async ch => { writes.push(ch); } }),
    runTransaction: async fn => fn({ get: async () => ({ data: () => JSON.parse(JSON.stringify(state.days.find(x => x.day === 4) || {})) }), update: (ref, ch) => { writes.push(ch); } })
  };
  try {
    for (const r of ['#/plan', '#/detail', '#/compare', '#/day/4']) {
      await step('screen ' + r, async () => {
        location.hash = r;
        await new Promise(res => setTimeout(res, 500));
        if (document.body.innerText.trim().length < 40) throw new Error('empty screen');
      });
    }
    const clickAll = async (route, selector, label) => {
      location.hash = route;
      await new Promise(res => setTimeout(res, 500));
      const els = [...document.querySelectorAll(selector)];
      if (!els.length) throw new Error('no ' + label);
      for (const el of els) {
        el.click();
        await new Promise(res => setTimeout(res, 60));
        const modal = document.getElementById('draftModal');
        if (modal && !modal.hidden) modal.hidden = true;
        if (document.body.innerText.trim().length < 40) throw new Error('screen broke after ' + label);
      }
      return els.length;
    };
    await step('period chips', () => clickAll('#/compare', '[data-period]', 'period chips'));
    await step('platform chips', () => clickAll('#/compare', '[data-pfilter]', 'platform chips'));
    await step('metric chips', () => clickAll('#/compare', '[data-metric]', 'metric chips'));
    await step('perf period chips', () => clickAll('#/detail', '[data-perf-period]', 'perf chips'));
    await step('plan status filters', () => clickAll('#/plan', '[data-sf]', 'status filters'));
    await step('day colour swatches', () => clickAll('#/day/4', '[data-color]', 'colour swatches'));
    await step('day outfit type', () => clickAll('#/day/4', '[data-type]', 'outfit buttons'));
    await step('day beard', () => clickAll('#/day/4', '[data-beard]', 'beard buttons'));
    await step('day status', () => clickAll('#/day/4', '[data-status3]', 'status buttons'));
    await step('hook words', () => clickAll('#/day/4', '.hw-btn', 'hook words'));
    await step('schedule quick buttons', () => clickAll('#/day/4', '[data-sched-quick]', 'schedule buttons'));
    await step('review + save', async () => {
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 500));
      const d4 = state.days.find(x => x.day === 4);
      stage(d4, 'title', (d4.title || '') + ' · test', 'العنوان');
      await new Promise(res => setTimeout(res, 200));
      const rev = document.querySelector('[data-review]');
      if (!rev) throw new Error('no review button');
      rev.click();
      await new Promise(res => setTimeout(res, 250));
      const box = document.getElementById('draftModal');
      if (!box || box.hidden) throw new Error('review did not open');
      if (!box.querySelectorAll('.drow').length) throw new Error('no change rows');
      const save = box.querySelector('[data-draft-save]');
      if (!save) throw new Error('no save button');
      save.click();
      await new Promise(res => setTimeout(res, 400));
      if (draftCount(4)) throw new Error('draft not cleared after save');
      if (!writes.length) throw new Error('no write attempted');
    });
    await step('clothes types', async () => {
      const d4 = state.days.find(x => x.day === 4);
      if (d4) { d4.status = 'script_only'; d4.scheduledAt = null; d4.choices = { ...(d4.choices || {}), shirtType: 'classic' }; }
      state.drafts['d4'] = {};
      location.hash = '#/plan';
      await new Promise(res => setTimeout(res, 200));
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 450));
      const btns = [...document.querySelectorAll('[data-type]')];
      const vals = btns.map(b => b.dataset.val);
      if (vals.join(',') !== 'shirt,tshirt,hoodie,suit') throw new Error('types: ' + vals.join(','));
      /* only the hoodie can be drawn today: shirt, tee and suit are offered but
         disabled, each with its «مش جاهز» badge and the reason under the row */
      const soon = btns.filter(b => b.disabled && b.querySelector('.soon-badge'));
      if (soon.length !== 3) throw new Error('shirt, tshirt and suit must be marked soon and disabled, got ' + soon.length);
      if (!btns.find(b => b.dataset.val === 'hoodie' && !b.disabled)) throw new Error('hoodie must be selectable');
      if (!btns.find(b => b.dataset.val === 'shirt' && b.disabled)) throw new Error('shirt must be disabled until the art is published');
      const on = btns.filter(b => b.classList.contains('on')).map(b => b.dataset.val);
      if (on.indexOf('shirt') >= 0) throw new Error('a disabled garment must not be marked on');
    });
    await step('brand logo picker', async () => {
      const d4b = state.days.find(x => x.day === 4);
      if (d4b) { d4b.status = 'script_only'; d4b.scheduledAt = null; d4b.choices = { ...(d4b.choices || {}), logoId: '', logoSize: '' }; }
      state.drafts['d4'] = {};
      location.hash = '#/plan';
      await new Promise(res => setTimeout(res, 200));
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 450));
      if (!state.logos.length) throw new Error('logo manifest did not load');
      const chips = [...document.querySelectorAll('[data-logo]')];
      if (chips.length !== state.logos.length + 1) throw new Error('brand chips: ' + chips.length);
      if (document.querySelector('[data-logo-size]')) throw new Error('size control must be hidden without a brand');
      const nike = chips.find(c => c.dataset.logoId === 'nike');
      if (!nike) throw new Error('nike chip missing');
      if (!nike.querySelector('img')) throw new Error('logo thumbnail missing');
      nike.click();
      await new Promise(res => setTimeout(res, 400));
      const sizes = [...document.querySelectorAll('[data-logo-size]')];
      if (sizes.length !== 2) throw new Error('size control did not appear');
      const big = sizes.find(b => b.dataset.val === 'large');
      big.click();
      await new Promise(res => setTimeout(res, 400));
      const draft = draftOf(4);
      if (!draft.logoId || draft.logoId.value !== 'nike') throw new Error('brand not staged');
      if (!draft.logoSize || draft.logoSize.value !== 'large') throw new Error('size not staged');
      const line = (document.getElementById('renderPanel') || {}).innerText || '';
      if (line.indexOf('Nike') === -1) throw new Error('brand missing from the outfit line');
    });
    await step('render request', async () => {
      state.drafts['d4'] = {};
      const d4r = state.days.find(x => x.day === 4);
      if (d4r) { d4r.status = 'script_only'; d4r.scheduledAt = null; if (d4r.choices) { delete d4r.choices.publishTime; } }
      location.hash = '#/plan';
      await new Promise(res => setTimeout(res, 250));
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 500));
      renderDay(4);
      const sw = document.querySelector('[data-color][data-hex="#F5C542"]');
      if (!sw) throw new Error('no yellow swatch');
      sw.click();
      await new Promise(res => setTimeout(res, 150));
      const nikeChip = document.querySelector('[data-logo][data-logo-id="nike"]');
      if (!nikeChip) throw new Error('no brand chip in the render step');
      nikeChip.click();
      await new Promise(res => setTimeout(res, 350));
      const bigSize = [...document.querySelectorAll('[data-logo-size]')].find(b => b.dataset.val === 'large');
      if (!bigSize) throw new Error('no logo size control in the render step');
      bigSize.click();
      await new Promise(res => setTimeout(res, 350));
      const before = writes.length;
      const btn = document.querySelector('[data-render]');
      if (!btn) throw new Error('no render button');
      btn.click();
      await new Promise(res => setTimeout(res, 400));
      if (writes.length <= before) throw new Error('render request wrote nothing');
      const pay = writes.slice(before).reverse().find(w => w && w.dayId === 'day-04');
      if (!pay) throw new Error('request doc missing');
      if (!pay.script || !pay.script.outfit || !pay.script.outfit.color) throw new Error('script.outfit missing');
      if (!pay.outfit || !pay.outfit.colorName) throw new Error('outfit missing');
      const d4x = state.days.find(x => x.day === 4);
      const eff = String(fieldVal(d4x, 'shirtColor', (d4x.choices || {}).shirtColor) || '');
      if (String(pay.outfit.color).toLowerCase() !== eff.toLowerCase()) throw new Error('outfit colour does not match the chosen one: ' + pay.outfit.color + ' vs ' + eff);
      if (String(pay.outfit.color).toUpperCase() !== '#F5C542') throw new Error('unsaved colour did not reach the request: ' + pay.outfit.color);
      if (pay.outfit.colorName !== 'أصفر') throw new Error('colour name missing: ' + pay.outfit.colorName);
      if (pay.outfit.type !== 'hoodie') throw new Error('render type must be the only drawable one (hoodie), got: ' + pay.outfit.type);
      if (pay.logoId !== 'nike' || pay.logoSize !== 'large') throw new Error('logo fields missing from the request: ' + pay.logoId + '/' + pay.logoSize);
      if (!pay.outfit.logoId || pay.outfit.logoSize !== 'large') throw new Error('logo fields missing from outfit');
      if (pay.script.outfit.color !== pay.outfit.color) throw new Error('script.outfit and outfit disagree');
    });
    await step('strip render script', async () => {
      const seen = [];
      if (!deleteFieldValue()) {
        window.firebase = window.firebase || {};
        firebase.firestore = firebase.firestore || {};
        firebase.firestore.FieldValue = firebase.firestore.FieldValue || {};
        if (!firebase.firestore.FieldValue.delete) firebase.firestore.FieldValue.delete = () => ({ __delete: true });
      }
      if (!deleteFieldValue()) throw new Error('FieldValue.delete unavailable');
      const saved = state.db;
      state.db = { collection: () => ({ doc: () => ({ update: async ch => { seen.push(ch); } }) }) };
      try {
        stripRenderScript('zz-selftest', 'done');
        await new Promise(res => setTimeout(res, 80));
        if (!seen.length || !('script' in seen[0])) throw new Error('script not deleted');
      } finally { state.db = saved; }
    });
    await step('custom outfit colour', async () => {
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 500));
      const inp = document.querySelector('[data-custom-hex]');
      if (!inp) throw new Error('no custom colour field');
      inp.value = '#7b4fd1';
      inp.dispatchEvent(new Event('change', { bubbles: true }));
      await new Promise(res => setTimeout(res, 120));
      const draft = draftOf(4);
      if (!draft.shirtColor || String(draft.shirtColor.value).toUpperCase() !== '#7B4FD1') throw new Error('custom colour not staged');
      const shown = document.querySelector('[data-custom-hex]');
      if (!shown || shown.value.toUpperCase() !== '#7B4FD1') throw new Error('custom colour not shown');
    });
    await step('render notification', async () => {
      const savedN = window.Notification;
      const shown = [];
      function FakeN(t, o) { shown.push({ t: t, o: o }); this.close = () => {}; }
      FakeN.permission = 'granted';
      FakeN.requestPermission = async () => 'granted';
      window.Notification = FakeN;
      try {
        try { localStorage.setItem('ga-notify-baseline', '1'); localStorage.removeItem(NOTIFY_KEY); } catch (e) {}
        state.renders['day-04'] = { status: 'done', notify: '1', version: 99, dayId: 'day-04', message: 'test' };
        checkRenderNotifications();
        if (!shown.length) throw new Error('no notification shown');
        shown.length = 0;
        checkRenderNotifications();
        if (shown.length) throw new Error('notification repeated');
      } finally {
        window.Notification = savedN;
        try { localStorage.removeItem(NOTIFY_KEY); localStorage.removeItem('ga-notify-baseline'); } catch (e) {}
        delete state.renders['day-04'];
      }
    });
    await step('outfit from the sheet row', async () => {
      state.renders['day-04'] = { status: 'done', version: 99, dayId: 'day-04', outfitColor: '#2E9E9B', outfitColorName: 'تركواز', outfitType: 'تيشيرت' };
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 400));
      paintRender(4);
      const txt = (document.getElementById('renderPanel') || {}).innerText || '';
      if (txt.indexOf('تركواز') === -1) throw new Error('sheet colour not shown');
      if (!document.querySelector('.outfit-sw')) throw new Error('no colour swatch');
      delete state.renders['day-04'];
    });
    await step('sheet drive link maps to the repo file', async () => {
      state.renders['day-04'] = { status: 'done', version: 4, dayId: 'day-04', videoUrl: 'https://drive.google.com/file/d/REPLACE/view', posterUrl: 'https://drive.google.com/file/d/POSTER/view', durationSec: 57.462 };
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 400));
      paintRender(4);
      const v = document.querySelector('.rvideo');
      if (!v) throw new Error('no player');
      /* there is no list of playable files in this source any more: the published
         render names the file and the repo listing decides whether it is there */
      const src = v.getAttribute('src') || '';
      if (!/^media\/day-04\/.+\.(mp4|webm)$/i.test(src)) throw new Error('player not using the repo file: ' + src);
      const p = document.querySelector('.rposter img');
      if (!p || !/^media\/day-04\/.+\.(png|jpe?g|webp)$/i.test(p.getAttribute('src') || '')) throw new Error('poster not using the repo file');
      delete state.renders['day-04'];
    });
    await step('hoodie request carries colour and logo', async () => {
      const d4h = state.days.find(x => x.day === 4);
      if (!d4h) throw new Error('no day 4');
      d4h.status = 'script_only'; d4h.scheduledAt = null;
      state.drafts['d4'] = {
        shirtType: { value: 'hoodie', label: 'نوع اللبس', choice: true },
        shirtColor: { value: '#2E9E9B', label: 'لون اللبس', choice: true },
        logoId: { value: 'adidas', label: 'البراند', choice: true },
        logoSize: { value: 'large', label: 'حجم اللوجو', choice: true }
      };
      location.hash = '#/plan';
      await new Promise(res => setTimeout(res, 200));
      location.hash = '#/day/4';
      await new Promise(res => setTimeout(res, 450));
      renderDay(4);
      const saved = state.db;
      const got = [];
      state.db = { collection: () => ({ doc: () => ({ set: async p => { got.push(p); } }) }), doc: () => ({ update: async () => {} }) };
      try {
        await requestRender(4);
      } finally { state.db = saved; }
      const pay = got.find(p => p && p.dayId === 'day-04');
      if (!pay) throw new Error('no request written');
      if (pay.outfit.type !== 'hoodie') throw new Error('hoodie type not sent: ' + pay.outfit.type);
      if (String(pay.outfit.color).toUpperCase() !== '#2E9E9B') throw new Error('colour not sent with the hoodie');
      if (pay.logoId !== 'adidas' || pay.logoSize !== 'large') throw new Error('logo not sent with the hoodie');
      if (!pay.script.outfit || pay.script.outfit.type !== 'hoodie') throw new Error('script.outfit missing the hoodie');
    });
    await step('دوس لون → تعديل مستني حفظ', async () => {
      location.hash = '#/plan'; await new Promise(r => setTimeout(r, 150));
      location.hash = '#/day/4'; await new Promise(r => setTimeout(r, 400));
      state.drafts = {};
      const sw = [...document.querySelectorAll('#dayDetail [data-color]')];
      if (!sw.length) throw new Error('مفيش ألوان');
      if (sw.filter(b => b.disabled).length) throw new Error('ألوان معطّلة');
      const target = sw.find(b => (b.dataset.hex || '').toUpperCase() === '#7A3B2E') || sw[0];
      const hex = String(target.dataset.hex || '').toUpperCase();
      target.click(); await new Promise(r => setTimeout(r, 120));
      const d = draftOf(4).shirtColor;
      if (!d || String(d.value).toUpperCase() !== hex) throw new Error('اللون ما اتسجلش في الـdraft');
    });
    await step('حفظ سكشن اللبس → القيمة في الكتابة', async () => {
      const before = writes.length;
      const btn = document.querySelector('#dayDetail [data-sec-save="4"][data-sec="outfit"]');
      if (!btn) throw new Error('مفيش زر حفظ للبس');
      if (btn.disabled) throw new Error('زر الحفظ معطّل');
      btn.click(); await new Promise(r => setTimeout(r, 500));
      const ch = writes.slice(before).map(w => w && w.choices).filter(Boolean).pop();
      if (!ch) throw new Error('مفيش كتابة choices');
      if (!ch.shirtColor) throw new Error('اللون ما وصلش للكتابة: ' + JSON.stringify(ch).slice(0, 120));
      if (draftOf(4).shirtColor) throw new Error('الـdraft ما اتمسحش بعد الحفظ');
    });
    await step('البراند بيتسجل كـchoice وبيوصل للطلب', async () => {
      state.drafts = {};
      const opts = [...document.querySelectorAll('#dayDetail [data-logo]')];
      if (!opts.length) throw new Error('مفيش اختيارات براند');
      const pick = opts.find(b => b.dataset.logoId && b.dataset.logoId !== '');
      if (!pick) throw new Error('مفيش براند غير «بدون»');
      pick.click(); await new Promise(r => setTimeout(r, 150));
      const d = draftOf(4).logoId;
      if (!d) throw new Error('البراند ما اتسجلش في الـdraft');
      if (d.choice !== true) throw new Error('البراند اتسجل كحقل يوم مش كchoice — مش هيوصل للطلب');
      const before = writes.length;
      const btn = document.querySelector('#dayDetail [data-sec-save="4"][data-sec="outfit"]');
      btn.click(); await new Promise(r => setTimeout(r, 500));
      const ch = writes.slice(before).map(w => w && w.choices).filter(Boolean).pop();
      if (!ch || ch.logoId !== pick.dataset.logoId) throw new Error('البراند ما وصلش للكتابة');
    });
    await step('طلب الرندر بيشيل البراند والحجم', async () => {
      const got = [];
      const saved = state.db;
      state.db = { collection: () => ({ doc: () => ({ set: async p => { got.push(p); } }) }), doc: () => ({ update: async () => {} }) };
      try { await requestRender(4); } finally { state.db = saved; }
      const pay = got.find(p => p && p.dayId === 'day-04');
      if (!pay) throw new Error('الطلب ما اتكتبش');
      if (!pay.logoId) throw new Error('الطلب مفيهوش براند');
      if (!pay.outfit || !pay.outfit.logoId) throw new Error('outfit مفيهوش براند');
    });
    await step('الحالة واللحية ونوع اللبس', async () => {
      state.drafts = {};
      const type = [...document.querySelectorAll('#dayDetail [data-type]')].find(b => b.dataset.val === 'hoodie');
      if (!type || type.disabled) throw new Error('الهودي مش متاح');
      type.click(); await new Promise(r => setTimeout(r, 100));
      if ((draftOf(4).shirtType || {}).value !== 'hoodie') throw new Error('النوع ما اتسجلش');
      const beard = [...document.querySelectorAll('#dayDetail [data-beard]')].find(b => String(b.dataset.val) === '0');
      if (beard) { beard.click(); await new Promise(r => setTimeout(r, 100)); if (!draftOf(4).beard) throw new Error('اللحية ما اتسجلتش'); }
      const st = [...document.querySelectorAll('#dayDetail [data-status3]')].find(b => b.dataset.val === 'approved');
      if (st) { st.click(); await new Promise(r => setTimeout(r, 100)); if (!draftOf(4).status) throw new Error('الحالة ما اتسجلتش'); }
    });
    await step('مراجعة + حفظ الكل + الغاء تعديل', async () => {
      const rev = document.querySelector('#dayDetail [data-review]');
      if (!rev) throw new Error('مفيش زر مراجعة');
      rev.click(); await new Promise(r => setTimeout(r, 250));
      const box = document.getElementById('draftModal');
      if (!box || box.hidden) throw new Error('المودال مفتحش');
      if (!box.querySelectorAll('.drow').length) throw new Error('مفيش صفوف تغيير');
      const x = box.querySelector('[data-drop]');
      if (x) { x.click(); await new Promise(r => setTimeout(r, 250)); }
      const box2 = document.getElementById('draftModal');
      const save = box2 && box2.querySelector('[data-draft-save]');
      if (save) { save.click(); await new Promise(r => setTimeout(r, 500)); }
      if (Object.keys(draftOf(4)).length) throw new Error('التعديلات ما اتمسحتش بعد الحفظ');
    });
    await step('نشر سريع + عرض سكشن', async () => {
      state.drafts = {};
      const q = [...document.querySelectorAll('#dayDetail [data-sched-quick]')].find(b => b.dataset.schedQuick === 'tomorrow');
      if (!q) throw new Error('مفيش زر بكرة');
      q.click(); await new Promise(r => setTimeout(r, 120));
      const s = draftOf(4).scheduledAt;
      if (!s || !(Number(s.value) > Date.now())) throw new Error('موعد النشر ما اتسجلش');
      state.drafts = {};
      const v = document.querySelector('#dayDetail [data-sec-view="4"][data-sec="outfit"]');
      if (!v) throw new Error('مفيش زر عرض للبس');
      v.click(); await new Promise(r => setTimeout(r, 200));
      if (!state.shown || !state.shown['outfit@4']) throw new Error('العرض ما اتطبقش');
      state.drafts = {};
    });
    await step('tabs + language + theme', async () => {
      for (const t of document.querySelectorAll('.tab')) { t.click(); await new Promise(res => setTimeout(res, 200)); }
      const lang = document.getElementById('langBtn'); if (lang) { lang.click(); await new Promise(res => setTimeout(res, 200)); lang.click(); }
      const th = document.getElementById('themeBtn'); if (th) { th.click(); await new Promise(res => setTimeout(res, 150)); th.click(); }
    });
  } finally {
    state.db = savedDb;
    state.drafts = {};
    location.hash = '#/detail';
    renderDetail(); renderPlan(); renderCompare();
  }
  const failed = results.filter(r => !r.pass);
  appLog(failed.length ? 'error' : 'info', 'selftest', failed.length ? failed.map(f => f.name + ': ' + f.err).join(' | ') : 'all passed');
  let box = document.getElementById('draftModal');
  if (!box) { box = document.createElement('div'); box.id = 'draftModal'; box.className = 'dmodal'; box.addEventListener('click', e => { if (e.target === box) box.hidden = true; }); document.body.appendChild(box); }
  box.innerHTML = '<div class="dmodal-card"><h3>' + (en ? 'Self test' : 'اختبار الواجهة') + ' <span class="pill">' + perfNum(results.length - failed.length) + '/' + perfNum(results.length) + '</span></h3><div class="drows">' + results.map(r => '<div class="drow"><span class="drow-x" style="border-color:' + (r.pass ? 'rgba(16,185,129,.5)' : 'rgba(255,90,90,.5)') + ';background:' + (r.pass ? 'rgba(16,185,129,.12)' : 'rgba(255,90,90,.12)') + ';color:' + (r.pass ? '#7ff0c4' : '#ff9a9a') + '">' + (r.pass ? '✓' : '✕') + '</span><div class="drow-body"><div class="drow-label">' + esc(r.name) + '</div>' + (r.err ? '<div class="drow-vals"><span style="color:#ff9a9a">' + esc(r.err) + '</span></div>' : '') + '</div></div>').join('') + '</div><div class="dmodal-actions"><button type="button" class="btn btn-ghost" data-draft-cancel="4">' + (en ? 'Close' : 'إغلاق') + '</button></div></div>';
  box.hidden = false;
  return { passed: results.length - failed.length, total: results.length, failed };
}

function openReview(n) {
  const d = state.days.find(x => x.day === n); const draft = draftOf(n);
  const en = LANG === 'en';
  let box = document.getElementById('draftModal');
  if (!box) {
    box = document.createElement('div');
    box.id = 'draftModal'; box.className = 'dmodal';
    box.addEventListener('click', e => { if (e.target === box) box.hidden = true; });
    document.body.appendChild(box);
  }
  const rows = Object.entries(draft).map(([field, e]) => {
    const before = e.choice ? (d.choices || {})[field] : d[field];
    const info = describeChange(field, before, e.value, e);
    return `<div class="drow"><button type="button" class="drow-x" data-drop="${n}" data-drop-field="${field}" aria-label="${en ? 'Undo this change' : 'الغ التغيير ده'}">✕</button><div class="drow-body"><div class="drow-label">${esc(info.label)}</div><div class="drow-vals"><span class="old">${esc(info.from)}</span><span class="arrow">←</span><span class="new">${esc(info.to)}</span></div></div></div>`;
  }).join('');
  box.innerHTML = `<div class="dmodal-card"><h3>${en ? 'Changes not saved yet' : 'تعديلات لم تُحفظ'} <span class="pill">${perfNum(Object.keys(draft).length)}</span></h3>
    <div class="drows">${rows || '<p class="muted small">' + (en ? 'Nothing to save' : 'مفيش تغييرات') + '</p>'}</div>
    <div class="dmodal-actions"><button type="button" class="btn btn-ghost" data-draft-cancel="${n}">${en ? 'Cancel' : 'إلغاء'}</button><button type="button" class="btn btn-gold" data-draft-save="${n}"${Object.keys(draft).length ? '' : ' disabled'}>${en ? 'Save all' : 'حفظ الكل'}</button></div></div>`;
  box.hidden = false;
}

async function patchDay(d, field, value, label, choice = false) {
  /* a published day is not a frozen day: he sets things on it all evening and they
     must be executed. only a destructive action keeps a guard of its own. */
  if (!d || !state.live) { toast(LANG === 'en' ? 'Not connected' : 'الصفحة مش متصلة — التعديل ما اتحفظش'); return false; }
  const user = state.user;
  try {
    const next = await state.db.runTransaction(async tx => {
      const ref = dayRef(d.day);
      const snap = await tx.get(ref); const old = snap.data();
      if (!old || lockInfo(old).locked) throw new Error('locked');
      const before = field === 'hookWords' ? (old.choices || {}).hookWords : (choice ? old.choices?.[field] : old[field]);
      if (JSON.stringify(before ?? null) === JSON.stringify(value ?? null)) return null;
      const changes = choice ? { choices: { ...old.choices, [field]: value } }
        : (field === 'hookWords' ? {} : { [field]: value });
      /* the uploaded picture is his, not a cache of the image URL. saving that one
         field used to delete it, so an edit to the URL silently threw away the
         picture he uploaded. the upload goes only through its own remove control. */
      /* the hook text and its word colours are two settings, not one: re-splitting
         the text used to hand back words with no colour, so saving a typo erased
         every colour he had set on that hook. the colours are carried over by the
         word and its occurrence, exactly as they are drawn. */
      if (field === 'hook') {
        /* a token glued to a word is not a word: put the space in, and change
           nothing else in what he typed */
        const norm = String(value || '').replace(/([^\s])(\{img\d+\})/g, '$1 $2').replace(/(\{img\d+\})([^\s])/g, '$1 $2');
        changes.choices = {...old.choices, hook: norm, hookWords: colourWordsByOccurrence(norm, (old.choices || {}).hookWords)};
      }
      if (field === 'hookWords') changes.choices = {...(old.choices || {}), hookWords: value};
      if (field === 'publishTime') {
        const ms = value ? cairoTime(old.date,value) : null;
        if (value && (!ms || ms <= Date.now() + 3600000)) throw new Error('schedule');
        changes.scheduledAt = ms ? firebase.firestore.Timestamp.fromMillis(ms) : null;
      }
      /* an uploaded poster is a picture, not a word: writing the whole image into
         the history row doubles the size of the day document for nothing, and a
         big enough upload would push it over the document limit. history keeps
         what changed and how big it was. */
      const shownVal = v => {
        const t = String(v ?? '');
        if (/^data:image\//.test(t)) return 'صورة مرفوعة · ' + Math.round(t.length / 1024) + ' KB';
        return t.length > 400 ? t.slice(0, 400) + '…' : t;
      };
      changes.history = [{field:label || field,from:shownVal(before),to:shownVal(value),at:new Date().toISOString()},...(old.history || [])].slice(0,80);
      tx.update(ref,changes); return {...old,...changes};
    });
    if (!next || state.user !== user) return;
    Object.assign(d,next); renderPlan();
    /* rebuilding the editor while he is typing in it replaces the field he is in
       and drops whatever was half-typed into it. the field already holds the text
       he typed, so there is nothing to redraw until he leaves it. */
    const act = document.activeElement;
    const typing = !!(act && act.dataset && act.dataset.edit && Number(act.dataset.edit) === Number(d.day));
    if (location.hash === '#/day/' + d.day && !typing) renderDay(d.day);
    toast(T('saved'));
  } catch (e) {
    if (state.user !== user) return;
    appLog('error', 'save:' + field, (e && e.code) || (e && e.message) || 'unknown', { stack: e && e.stack, dayId: 'day-' + String(d.day).padStart(2, '0') });
    if (location.hash === '#/day/' + d.day) renderDay(d.day);
    toast(e.message === 'locked' ? T('lockToast') : e.message === 'schedule' ? (LANG === 'en' ? 'Choose a Cairo time more than one hour away' : 'اختار معاد بتوقيت القاهرة بعد أكتر من ساعة') : (LANG === 'en' ? 'Not saved. Try again.' : 'التعديل ما اتحفظش. جرّب تاني.'));
  }
}

function schedDate(d) {
  const at = publishAt(d);
  if (Number.isFinite(at)) {
    const p = Object.fromEntries(new Intl.DateTimeFormat('en-CA', { timeZone: CAIRO, year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date(at)).map(x => [x.type, x.value]));
    return p.year + '-' + p.month + '-' + p.day;
  }
  return typeof d.date === 'string' ? d.date : '';
}
function shiftDateKey(key, days) {
  const d = new Date(key + 'T12:00:00Z');
  d.setUTCDate(d.getUTCDate() + days);
  return d.toISOString().slice(0, 10);
}
function setSchedule(n, dateStr, timeStr) {
  const d = state.days.find(x => x.day === n); if (!d) return;
  if (!state.live || lockInfo(d).locked) { toast(T('lockToast')); return; }
  const en = LANG === 'en';
  const ds = /^\d{4}-\d{2}-\d{2}$/.test(dateStr || '') ? dateStr : schedDate(d);
  const t = /^\d{2}:\d{2}$/.test(timeStr || '') ? timeStr : (d.publishTime || '22:00');
  const ms = cairoTime(ds, t);
  if (!ms) { toast(en ? 'Pick a date and a time' : 'حدد التاريخ والوقت'); return; }
  if (ms <= Date.now() + 3600000) { toast(en ? 'Pick a Cairo time more than one hour away' : 'اختار معاد بتوقيت القاهرة بعد أكتر من ساعة'); return; }
  stage(d, 'scheduledAt', ms, en ? 'Publish time' : 'موعد النشر', false, true);
}

function setHookColor(n, i, color) {
  const d = state.days.find(x => x.day === n); if (!d) return;
  const words = liveHookWords(d);
  if (!(i >= 0 && i < words.length)) return;
  const next = words.map((w, k) => k === i ? { text: w.text, color } : { text: w.text, ...(w.color ? { color: w.color } : {}) });
  stage(d, 'hookWords', next, LANG === 'en' ? 'Hook word colours' : 'ألوان كلمات الهوك', true);
}

/* ---------- أحداث ---------- */
function logControl(el) {
  if (!el) return '?';
  const ds = el.dataset || {};
  const map = [['secSave', 'حفظ سكشن'], ['secView', 'عرض سكشن'], ['pub', 'نشر'], ['gen', 'توليد'], ['render', 'جهّز الفيديو'],
    ['color', 'لون'], ['type', 'نوع اللبس'], ['logoId', 'براند'], ['logoSize', 'حجم اللوجو'], ['posePick', 'بوز'],
    ['beard', 'لحية'], ['status3', 'حالة'], ['sf', 'فلتر حالة'], ['period', 'فترة'], ['metric', 'مقياس'], ['pfilter', 'منصة'],
    ['day', 'يوم'], ['back', 'رجوع'], ['review', 'مراجعة'], ['draftSave', 'حفظ التعديلات'], ['draftCancel', 'إلغاء'],
    ['drop', 'الغاء تعديل'], ['schedQuick', 'نشر سريع'], ['hw', 'كلمة هوك'], ['hwColor', 'لون كلمة'], ['selftest', 'اختبار'],
    ['drill', 'تفاصيل'], ['customHex', 'لون مخصص'], ['customPick', 'لون مخصص']];
  for (const pair of map) {
    const k = pair[0], label = pair[1];
    if (Object.prototype.hasOwnProperty.call(ds, k) && ds[k] !== undefined && ds[k] !== '') {
      let v = ds[k];
      if (k === 'secSave' || k === 'secView') v = (ds.sec || '') + '@' + ds[k];
      else if (k === 'color') v = ds.hex || ds.color;
      else if (k === 'type' || k === 'beard' || k === 'status3' || k === 'logoSize') v = ds.val || ds[k];
      return label + ' ' + String(v === undefined ? '' : v).slice(0, 32);
    }
  }
  if (el.classList && el.classList.contains('tab')) return 'تاب ' + (ds.tab || '');
  if (el.id) return '#' + el.id;
  return (el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 40) || el.tagName.toLowerCase();
}
document.addEventListener('click', e => {
  const el = e.target && e.target.closest ? e.target.closest('button,[data-day],[data-drill],[data-period],[data-metric],[data-pfilter],[data-sf],.tab,.hw-btn') : null;
  if (!el) return;
  const ctl = logControl(el);
  logCtx = ctl + '#' + (++logSeq).toString(36);
  logPush('press', ctl, '', { press: logCtx });
  const keep = logCtx;
  setTimeout(() => { if (logCtx === keep) logCtx = null; }, 1500);
}, true);
/* a publish request must leave a trace on the day itself: otherwise the day stays
   "script_only" for ever and no «تم النشر» chip, no lock, ever appears.
   scheduled in the future -> approved (it counts as published when the time passes)
   published now -> published (and the day locks) */
async function recordPublish(d, type) {
  if (type !== 'publish') return;
  const now = Date.now();
  const at = publishAt(d);
  const iso = new Date().toISOString();
  const hist = (to) => [{ field: 'status', from: d.status, to, at: iso }, ...(d.history || [])].slice(0, 80);
  try {
    if (Number.isFinite(at) && at > now) {
      await dayRef(d.day).update({ status: 'approved', publishRequestedAt: iso, history: hist('approved') });
      d.status = 'approved'; d.publishRequestedAt = iso; d.history = hist('approved');
      logPush('ok', 'طلب نشر', 'يوم ' + d.day + ' — اتسجل، وهيتحسب منشور ' + formatCairoClock(at));
    } else {
      const ts = (window.firebase && firebase.firestore && firebase.firestore.Timestamp) ? firebase.firestore.Timestamp.fromMillis(now) : new Date(now).toISOString();
      await dayRef(d.day).update({ status: 'published', publishedAt: ts, publishRequestedAt: iso, history: hist('published') });
      d.status = 'published'; d.publishRequestedAt = iso; d.publishedAt = { toMillis: () => now }; d.history = hist('published');
      logPush('ok', 'طلب نشر', 'يوم ' + d.day + ' — اتسجل منشور، واليوم اتقفل للتعديل');
    }
    renderAll();
  } catch (e) {
    logPush('fail', 'طلب نشر', 'يوم ' + d.day + ' — الطلب اتسجل بس الحالة ما اتحدثتش: ' + ((e && e.message) || 'خطأ'));
  }
}
document.addEventListener('click', async e => {
  MAIN_CLICK_BOUND = true;
  const t = e.target.closest('[data-sec-save],[data-sec-view],[data-drill],[data-pfilter],[data-period],[data-metric],[data-day],[data-back],[data-gen],[data-pub],[data-color],[data-type],[data-logo],[data-logo-size],[data-pose-pick],[data-custom-hex],[data-custom-pick],[data-beard],[data-status3],[data-sf],[data-hw],[data-hw-color],[data-render],[data-sched-quick],[data-template],[data-template-block],[data-poster-clear],[data-retry],[data-reconnect],[data-review],[data-draft-save],[data-draft-cancel],[data-drop],[data-selftest]');
  if (!t) return;
  if (t.hasAttribute('data-selftest')) { runSelfTest(); return; }
  if (t.dataset.templateBlock) { setTemplateBlock(Number(t.dataset.templateBlock), String(t.dataset.val || '')); return; }
  if (t.dataset.template) { setTemplate(Number(t.dataset.template), String(t.dataset.val || '')); return; }
  if (t.dataset.posterClear) { clearPosterUpload(Number(t.dataset.posterClear)); return; }
  if (t.dataset.review) {
    const rn = Number(t.dataset.review);
    /* nothing pending is not a reason to put up a save dialog that says both
       "unsaved changes" and "nothing to save". it is a confirmation: the button he
       presses next lights up, and the page says so. */
    if (draftCount(rn) === 0) {
      confirmSaved(rn);
      logPush('noop', LANG === 'en' ? 'Save & review' : 'حفظ ومراجعة', LANG === 'en' ? 'Nothing was edited - the render button is live' : 'مفيش تعديلات مستنية — زر «جهّز» بقى شغال');
      return;
    }
    openReview(rn);
    return;
  }
  if (t.dataset.draftSave) { const box = document.getElementById('draftModal'); if (box) box.hidden = true; saveDraft(Number(t.dataset.draftSave)); return; }
  if (t.dataset.review && !draftCount(Number(t.dataset.review))) {
    /* nothing to save: the press is still the confirmation he wanted, and the
       generate button lights up from it */
    confirmSaved(Number(t.dataset.review));
    return;
  }
  if (t.dataset.draftCancel) { const box = document.getElementById('draftModal'); if (box) box.hidden = true; return; }
  if (t.dataset.drop) { dropDraftField(Number(t.dataset.drop), t.dataset.dropField); openReview(Number(t.dataset.drop)); return; }
  if (t.dataset.schedQuick) {
    const n = Number(t.dataset.dayN);
    const d = state.days.find(x => x.day === n) || {};
    const today = schedDate(d) || new Date().toISOString().slice(0, 10);
    const mode = t.dataset.schedQuick;
    if (mode === 'today') setSchedule(n, today, d.publishTime || '22:00');
    else if (mode === 'tomorrow') setSchedule(n, shiftDateKey(today, 1), d.publishTime || '22:00');
    else setSchedule(n, schedDate(d), '22:00');
    return;
  }
  if (t.dataset.vid) {
    const n = Number(t.dataset.vid);
    const open = state.openVideos || (state.openVideos = new Set());
    if (open.has(n)) open.delete(n); else open.add(n);
    renderPlan();
    return;
  }
  if (t.dataset.render) { requestRender(Number(t.dataset.render)); return; }
  if (t.dataset.hw) {
    state.hookPick = { day: Number(t.dataset.hw), i: Number(t.dataset.hwI) };
    document.querySelectorAll('.hw-btn').forEach(b => b.classList.toggle('sel', b === t));
    document.querySelectorAll('.hw-sw').forEach(s => { s.dataset.hwI = t.dataset.hwI; });
    const pal = document.querySelector('.hw-palette'); if (pal) pal.classList.add('open');
    return;
  }
  if (t.dataset.hwColor) { const day = Number(t.dataset.hwColor), i = Number(t.dataset.hwI); if (i >= 0) setHookColor(day, i, t.dataset.hex || ''); return; }
  if (t.dataset.retry) { loadFirestore(); return; }
  /* «حاول تاني» asks the same wedged client again; «إعادة الاتصال» throws the client
     away and builds a new one, which is the only thing that clears a stuck queue */
  if (t.dataset.reconnect) { recoverClient('manual'); return; }
  if (t.dataset.sf) { const k = t.dataset.sf; if (k === 'all') state.statusFilter.clear(); else if (state.statusFilter.has(k)) state.statusFilter.delete(k); else state.statusFilter.add(k); renderPlan(); return; }
  if (t.dataset.drill) { location.hash = '#/' + t.dataset.drill.replace(/:/g, '/'); return; }
  if (t.dataset.pfilter) {
    const k = t.dataset.pfilter;
    if (k === 'all' || (state.platforms.size === 1 && state.platforms.has(k))) state.platforms = new Set(PLATFORMS.map(p => p.key));
    else state.platforms = new Set([k]);
    renderDetail(); renderCompare(); return;
  }
  if (t.dataset.period) { state.period = t.dataset.period; state.periodTouched = true; renderDetail(); renderCompare(); return; }
  if (t.dataset.metric) { state.metric = t.dataset.metric; renderCompare(); return; }
  if (t.dataset.day) { location.hash = '#/day/' + t.dataset.day; return; }
  if (t.dataset.back) { location.hash = '#/' + t.dataset.back; return; }
  if (t.dataset.posePick) {
    state.poseId = Number(t.dataset.posePick);
    const wrap = document.getElementById('outfitPreview');
    if (wrap) wrap.querySelectorAll('[data-pose-pick]').forEach(b => b.classList.toggle('on', Number(b.dataset.posePick) === state.poseId));
    paintPreview();
    return;
  }
  if (t.dataset.logo !== undefined && t.dataset.logoId !== undefined) {
    const d = state.days.find(x => x.day === Number(t.dataset.logo));
    stage(d, 'logoId', t.dataset.logoId, LANG === 'en' ? 'Brand' : 'البراند', true);
    syncShownOutfit(d.day);
    paintPreview();
    return;
  }
  if (t.dataset.logoInk) {
    const d = state.days.find(x => x.day === Number(t.dataset.logoInk));
    stage(d, 'logoInk', t.dataset.val, LANG === 'en' ? 'Logo colour' : 'لون اللوجو', true);
    syncShownOutfit(d.day);
    renderDay(d.day);
    paintPreview();
    return;
  }
  if (t.dataset.logoSize) {
    const d = state.days.find(x => x.day === Number(t.dataset.logoSize));
    stage(d, 'logoSize', t.dataset.val, LANG === 'en' ? 'Logo size' : 'حجم اللوجو', true);
    syncShownOutfit(d.day);
    renderDay(d.day);
    paintPreview();
    return;
  }
  if (t.dataset.color || t.dataset.type || t.dataset.beard) {
    const d = state.days.find(x => x.day === Number(t.dataset.color || t.dataset.type || t.dataset.beard));
    if (t.dataset.color) { stage(d,'shirtColor',t.dataset.hex,T('clothColor'),true); paintLook(d.day); paintPreview(); }
    if (t.dataset.type) { stage(d,'shirtType',t.dataset.val,T('clothType'),true); paintLook(d.day); paintPreview(); }
    if (t.dataset.beard) stage(d,'beard',t.dataset.val === '1',T('beard'),true);
    return;
  }
  if (t.dataset.status3) {
    const d = state.days.find(x => x.day === Number(t.dataset.status3));
    const v = t.dataset.val;
    stage(d, 'status', v === 'published' ? 'published' : (v === 'approved' ? 'approved' : (d?.status==='script_only' ? 'script_only' : 'draft')), LANG === 'en' ? 'Status' : 'الحالة');
    return;
  }
  if (t.dataset.secSave) { try { syncDraftFromDom(Number(t.dataset.secSave), t.dataset.sec); } catch (e) {} saveDraft(Number(t.dataset.secSave), SECTION_FIELDS[t.dataset.sec] || null); return; }
  if (t.dataset.secView) {
    const n = Number(t.dataset.secView), sec = t.dataset.sec;
    const d = state.days.find(x => x.day === n);
    if (!d) return;
    state.shown = state.shown || {};
    if (sec === 'first') {
      state.shown['first@' + n] = {
        title: fieldVal(d, 'title', d.title),
        hook: fieldVal(d, 'hook', (d.choices || {}).hook || d.hook || ''),
        hookWords: fieldVal(d, 'hookWords', hookWords(d))
      };
      paintPoster(n);
    } else if (sec === 'outfit') {
      const ch = d.choices || {};
      state.shown['outfit@' + n] = {
        shirtType: fieldVal(d, 'shirtType', ch.shirtType),
        shirtColor: fieldVal(d, 'shirtColor', ch.shirtColor),
        logoId: fieldVal(d, 'logoId', ch.logoId || d.logoId),
        logoSize: fieldVal(d, 'logoSize', ch.logoSize),
        logoInk: fieldVal(d, 'logoInk', ch.logoInk),
        beard: fieldVal(d, 'beard', ch.beard)
      };
      state.previewDay = n;
      paintPreview();
    }
    /* preview must always end in something on screen, and say so in the log when
       it does not: pressing it and seeing nothing is what he reported. */
    try {
      openSectionView(n, sec);
      const box = document.getElementById('secView');
      if (!box || !box.children.length) logPush('fail', 'عرض سكشن', sec + '@' + n + ' — مفيش حاجة اتعرضت');
    } catch (err) {
      logPush('error', 'عرض سكشن', sec + '@' + n + ' — ' + errText(err));
      toast(LANG === 'en' ? 'Preview failed' : 'العرض فشل');
    }
    return;
  }
  if (t.dataset.gen || t.dataset.pub) {
    const n = Number(t.dataset.gen || t.dataset.pub);
    const d = state.days.find(x => x.day === n);
    if (!d || !state.live || lockInfo(d).locked) { toast(T('lockToast')); return; }
    /* publish and generate send what is saved, so pending edits go in first */
    if (draftCount(n)) { await saveDraft(n); }
    const type = t.dataset.gen ? 'generate' : 'publish';
    const payload = { type, day: d.day, dayId: 'day-' + String(d.day).padStart(2,'0'), title: d.title, hook: (d.choices || {}).hook || d.hook, hookWords: hookWords(d), hookImages: hookImagesOf(d),
      look: { shirtType: clothKey(fieldVal(d, 'shirtType', (d.choices || {}).shirtType)) || 'hoodie', shirtColor: (d.choices || {}).shirtColor, beard: (d.choices || {}).beard !== false,
        logoId: normLogoId((d.choices || {}).logoId || d.logoId), logoSize: normLogoId((d.choices || {}).logoId || d.logoId) ? ((d.choices || {}).logoSize || 'small') : '' },
      script: { narration: d.narration, steps: d.steps, cta: d.cta,
        ctaLine1: (d.choices || {}).ctaLine1 || '', ctaLine2: (d.choices || {}).ctaLine2 || '' },
      platform: d.platform, date: d.date,
      requestedAt: new Date().toISOString() };
    $('#modalTitle').textContent = type === 'generate' ? `طلب توليد — يوم ${d.day}` : `طلب نشر — يوم ${d.day}`;
    $('#modalHint').textContent = 'النشر والتوليد بينفذهم Instinct. الطلب بيتسجل والنتيجة بترجع على نفس اليوم.';
    $('#modalBody').textContent = JSON.stringify(payload, null, 2);
    $('#modal').hidden = false;
    $('#modalCopy').onclick = () => navigator.clipboard.writeText(JSON.stringify(payload, null, 2)).then(() => toast(T('copied')), () => toast(T('copyFail')));
    $('#modalSend').onclick = () => {
      if (lockInfo(d).locked) { $('#modal').hidden = true; toast(T('lockToast')); return; }
      if (state.live && state.user) {
        state.db.collection('requests').add(Object.assign({ status: 'pending', createdAt: new Date().toISOString() }, payload))
          .then(() => { $('#modal').hidden = true; toast(T('reqSaved')); logPush('ok', 'طلب ' + type, 'اتسجل: يوم ' + d.day); recordPublish(d, type); })
          .catch(() => { $('#modal').hidden = true; toast(T('reqCopy')); logPush('fail', 'طلب ' + type, 'ما اتسجلش — انسخه بإيدك'); });
      } else { $('#modal').hidden = true; toast(T('reqCopy')); logPush('fail', 'طلب ' + type, 'مش متصل — الطلب ما اتسجلش'); }
    };
    return;
  }
});

document.addEventListener('input', e => {
  const ds = e.target.dataset || {};
  /* typing is an edit. staging it here means the block's Save button is live the
     moment he types, instead of waiting for the field to lose focus. the log line
     still comes from the change handler, once, with the final value. */
  if (ds.edit) {
    const dn = Number(ds.edit);
    const dd = state.days.find(x => x.day === dn);
    if (dd && state.live && !lockInfo(dd).locked) {
      const fld = ds.field;
      let val = e.target.value;
      if (fld === 'steps') val = String(val).split('\n').map(x => x.trim()).filter(Boolean);
      const key = 'd' + dn;
      /* a box typed in and then put back exactly as it was is not an edit. this
         handler used to stage every keystroke without comparing, so an undo left a
         draft that never cleared: the page said there were unsaved changes, the
         generate button stayed dark, and the autosave below wrote a history row
         for a change that did not happen. */
      const isChoice = HOOK_CHOICE_FIELDS.indexOf(fld) >= 0;
      const savedVal = isChoice ? ((dd.choices || {})[fld]) : dd[fld];
      if (JSON.stringify(val == null ? null : val) === JSON.stringify(savedVal == null ? null : savedVal)) {
        const pending = state.drafts[key];
        if (pending && Object.prototype.hasOwnProperty.call(pending, fld)) {
          delete pending[fld];
          if (!Object.keys(pending).length) delete state.drafts[key];
        }
        clearTimeout(AUTOSAVE_T[dn + '|' + fld]);
        delete AUTOSAVE_T[dn + '|' + fld];
        paintDraftBar(dn);
        return;
      }
      const draft = state.drafts[key] || (state.drafts[key] = {});
      draft[fld] = { value: val, label: ds.label || fld, choice: HOOK_CHOICE_FIELDS.indexOf(fld) >= 0 };
      paintDraftBar(dn);
      /* the edit saves itself once he stops typing. this branch used to return
         before the autosave below it, so a typed edit sat in a draft and was only
         written when he pressed Save - which is why an edit could look ignored.
         the wait lets a composition finish, so an emoji is stored whole. */
      const k = dn + '|' + fld;
      clearTimeout(AUTOSAVE_T[k]);
      if (quotaDead()) return;
      AUTOSAVE_T[k] = setTimeout(() => {
        delete AUTOSAVE_T[k];
        if (!draftOf(dn)[fld]) return;
        logPush('ok', 'حفظ تلقائي', (ds.label || fld) + ' — بيتحفظ لوحده', { dayId: 'day-' + String(dn).padStart(2, '0') });
        saveDraft(dn, [fld]);
      }, 900);
    }
    return;
  }
  if (!('customPick' in ds)) return;
  const n = Number(ds.customPick);
  const d = state.days.find(x => x.day === n);
  if (!d || !state.live || lockInfo(d).locked) return;
  stage(d, 'shirtColor', String(e.target.value || '').toUpperCase(), T('clothColor'), true);
  const hexIn = document.querySelector('[data-custom-hex]');
  if (hexIn) hexIn.value = String(e.target.value || '').toUpperCase();
  paintLook(n);
});
document.addEventListener('change', e => {
  const poseInp = e.target && e.target.closest ? e.target.closest('input[data-pose-upload]') : null;
  if (poseInp) {
    const files = [].slice.call(poseInp.files || []);
    poseInp.value = '';
    if (files.length) uploadPoseImages(Number(poseInp.dataset.poseUpload), files);
    return;
  }
  const frInp = e.target && e.target.closest ? e.target.closest('input[data-frame-upload]') : null;
  if (frInp) {
    const f = (frInp.files && frInp.files[0]) || null;
    const role = frInp.dataset.frameUpload;
    const day = Number(frInp.dataset.frameDay);
    frInp.value = '';
    if (f && role && day) uploadFrame(day, role, f);
    return;
  }
  const upInp = e.target && e.target.closest ? e.target.closest('input[data-poster-upload]') : null;
  if (upInp) {
    const f = (upInp.files && upInp.files[0]) || null;
    upInp.value = '';
    if (f) readPosterFile(Number(upInp.dataset.posterUpload), f);
    return;
  }
  const ds0 = e.target.dataset || {};
  if ('perfFrom' in ds0 || 'perfTo' in ds0) {
    const f = document.querySelector('[data-perf-from]'), t2 = document.querySelector('[data-perf-to]');
    perf.from = f ? f.value : perf.from; perf.to = t2 ? t2.value : perf.to;
    perf.period = 'custom'; perf.periodTouched = true; perf.page = 0; renderDetail(); return;
  }
  if ('cmpFrom' in ds0 || 'cmpTo' in ds0) {
    const f = document.querySelector('[data-cmp-from]'), t2 = document.querySelector('[data-cmp-to]');
    state.custom.from = f ? f.value : state.custom.from; state.custom.to = t2 ? t2.value : state.custom.to;
    state.period = 'custom'; state.periodTouched = true; renderCompare(); return;
  }
  /* the two publish fields were drawn and never read: typing a date or a time
     changed nothing and nothing said so. they go through the same setSchedule the
     quick buttons use, so a bad time answers in his language instead of vanishing. */
  if ('schedDate' in ds0 || 'schedTime' in ds0) {
    const n = Number(ds0.schedDate || ds0.schedTime);
    const di = document.querySelector('[data-sched-date="' + n + '"]');
    const ti = document.querySelector('[data-sched-time="' + n + '"]');
    setSchedule(n, di ? di.value : '', ti ? ti.value : '');
    return;
  }
  if ('customHex' in ds0 || 'customPick' in ds0) {
    const n = Number(ds0.customHex || ds0.customPick);
    const d = state.days.find(x => x.day === n);
    if (!d) return;
    if (!state.live || lockInfo(d).locked) { toast(T('lockToast')); return; }
    let v = String(e.target.value || '').trim().toLowerCase();
    if (/^[0-9a-f]{3}$/.test(v.replace('#', ''))) { const h = v.replace('#', ''); v = '#' + h.split('').map(c => c + c).join(''); }
    if (!/^#[0-9a-f]{6}$/.test(v)) { toast(LANG === 'en' ? 'Use a hex colour like #F5C542' : 'اكتب اللون بالشكل ده: #F5C542'); paintLook(n); return; }
    stage(d, 'shirtColor', v.toUpperCase(), T('clothColor'), true); paintLook(n); return;
  }
  const ed = ds0.edit;
  if (!ed) return;
  const d = state.days.find(x => x.day === Number(ed));
  if (d && lockInfo(d).locked) { toast(T('lockToast')); renderDay(d.day); return; }
  let v = e.target.value;
  const fld = e.target.dataset.field;
  if (fld === 'steps') v = v.split('\n').map(x => x.trim()).filter(Boolean);
  const isChoice = HOOK_CHOICE_FIELDS.indexOf(fld) >= 0;
  stage(d, fld, v, e.target.dataset.label, isChoice, true);
  /* the edit saves itself. a block whose Save button never receives a press is a
     block that loses his work, so there is nothing left for him to press. */
  if (d && state.live && !lockInfo(d).locked && draftOf(d.day)[fld]) {
    /* typing must not save mid-character: an emoji from the keyboard arrives as a
       composition, and a write that fires between its halves stores the text
       without it. the save waits for the typing to stop. */
    const k = d.day + '|' + fld;
    clearTimeout(AUTOSAVE_T[k]);
    AUTOSAVE_T[k] = setTimeout(() => {
      delete AUTOSAVE_T[k];
      if (!draftOf(d.day)[fld]) return;
      logPush('ok', 'حفظ تلقائي', (e.target.dataset.label || fld) + ' — بيتحفظ لوحده', { dayId: 'day-' + String(d.day).padStart(2, '0') });
      saveDraft(d.day, [fld]);
    }, 900);
  }
});

/* typing in the editable hook line: the plain text goes into the hidden input,
   which is the field every other part of the page already reads and saves */
document.addEventListener('input', e => {
  const line = e.target && e.target.closest ? e.target.closest('[data-hook-line]') : null;
  if (!line) return;
  const n = Number(line.dataset.hookLine);
  const hidden = document.querySelector('input[type=hidden][data-edit="' + n + '"][data-field="hook"]');
  if (!hidden) return;
  hidden.value = hookLineText(line);
  hidden.dispatchEvent(new Event('input', { bubbles: true }));
});
/* picking an image, or pasting one, puts it in the hook as an emoji */
document.addEventListener('change', e => {
  const inp = e.target && e.target.closest ? e.target.closest('input[data-hook-img]') : null;
  if (!inp) return;
  const f = (inp.files && inp.files[0]) || null;
  inp.value = '';
  if (f) addHookImage(inp.dataset.hookImg, f);
});
document.addEventListener('paste', e => {
  const m = (location.hash || '').match(/^#\/day\/(\d+)/);
  if (!m) return;
  const items = (e.clipboardData && e.clipboardData.items) || [];
  for (const it of items) {
    if (it && it.type && it.type.indexOf('image/') === 0) {
      const f = it.getAsFile();
      if (f) { e.preventDefault(); addHookImage(Number(m[1]), f); return; }
    }
  }
});
document.addEventListener('click', async e => {
  const poseDel = e.target && e.target.closest ? e.target.closest('[data-pose-del]') : null;
  if (poseDel) { deletePoseUpload(Number(poseDel.dataset.poseDay), poseDel.dataset.poseDel); return; }
  const frameOpen = e.target && e.target.closest ? e.target.closest('[data-frame-open]') : null;
  if (frameOpen) { e.preventDefault(); openFrameViewer(Number(frameOpen.dataset.frameDay), frameOpen.dataset.frameOpen); return; }
  const frameDel = e.target && e.target.closest ? e.target.closest('[data-frame-del]') : null;
  if (frameDel) { e.preventDefault(); deleteFrame(Number(frameDel.dataset.frameDay), frameDel.dataset.frameDel); return; }
  const del = e.target && e.target.closest ? e.target.closest('[data-hook-img-del]') : null;
  if (!del) return;
  e.preventDefault();
  const d = state.days.find(x => x.day === Number(del.dataset.hookImgDel));
  if (!d || !state.live || lockInfo(d).locked) { toast(T('lockToast')); return; }
  const token = String(del.dataset.token || '');
  const map = Object.assign({}, hookImagesOf(d));
  delete map[token];
  await patchDay(d, 'hookImages', map, LANG === 'en' ? 'Hook emoji image' : 'إيموجي الهوك', true);
  const f = document.querySelector('[data-edit="' + d.day + '"][data-field="hook"]');
  if (f && token) {
    f.value = String(f.value || '').split(token).join(' ').replace(/\s+/g, ' ').trim();
    f.dispatchEvent(new Event('input', { bubbles: true }));
  }
  renderDay(d.day);
}, true);
$$('.tab').forEach(t => t.addEventListener('click', () => { location.hash = '#/' + t.dataset.tab; }));
(function initTheme(){
  const saved = localStorage.getItem('ga-theme') || 'dark';
  document.body.classList.toggle('light', saved === 'light');

})();
$('#langBtn').onclick = () => {
  LANG = LANG === 'ar' ? 'en' : 'ar';
  localStorage.setItem('ga-lang', LANG);
  applyLang(); renderAll();
};
/* a theme change only changes colours that live in CSS. rebuilding the panels
   threw away every decoded poster and every video element, so the screen went
   black until they were fetched and decoded again. now the canvases are painted
   from the images already in memory and the charts are recoloured in place, so
   nothing on screen is emptied. */
function rethemeCharts() {
  const light = document.body.classList.contains('light');
  const tick = light ? '#475569' : '#aab9d2';
  const grid = light ? 'rgba(15,23,42,.10)' : 'rgba(255,255,255,.085)';
  document.querySelectorAll('canvas').forEach(el => {
    const ch = el._chart;
    if (!ch || !ch.options) return;
    const o = ch.options;
    if (o.scales) Object.keys(o.scales).forEach(k => {
      const sc = o.scales[k] || {};
      if (sc.ticks) sc.ticks.color = tick;
      if (sc.grid) sc.grid.color = grid;
    });
    try {
      if (o.plugins && o.plugins.legend && o.plugins.legend.labels) o.plugins.legend.labels.color = tick;
      ch.update('none');
    } catch (e) {}
  });
}
$('#themeBtn').onclick = () => {
  const light = !document.body.classList.contains('light');
  document.body.classList.toggle('light', light);
  localStorage.setItem('ga-theme', light ? 'light' : 'dark');
  try { paintAllPosters(); } catch (e) {}
  try { rethemeCharts(); } catch (e) {}
};
$('#modalClose').onclick = () => $('#modal').hidden = true;
$('#modal').addEventListener('click', e => { if (e.target.id === 'modal') $('#modal').hidden = true; });
window.addEventListener('hashchange', route);
setInterval(tick, 1000);

/* ---------- تسجيل قراءة جديدة وتسجيل النشر ---------- */
function readingPanelHtml() {
  if (!state.live) return '';
  const en = LANG === 'en';
  return `<section class="glass perf-panel" id="readingPanel">
    <div class="perf-heading"><div><h2>${en ? 'Add a reading' : 'أضف قراءة'}</h2><p class="muted small">${en ? 'Paste one reading as JSON, in the same shape as the stats report.' : 'الصق قراءة واحدة بصيغة JSON، بنفس شكل تقرير الإحصائيات.'}</p></div></div>
    <div class="authrow" style="margin-bottom:10px"><button class="btn btn-gold" type="button" id="readingImport">${en ? 'Import new readings' : 'استيراد القراءات الجديدة'}</button><span id="importMsg" class="muted small" role="status"></span></div>
    <p class="muted small">${en ? 'Import reads readings.json from this site and adds only the readings that are not saved yet.' : 'الاستيراد بيقرا ملف readings.json من نفس الموقع وبيضيف اللي مش متسجل بس.'}</p>
    <label class="efield"><span>${en ? 'Or paste one reading as JSON' : 'أو الصق قراءة واحدة JSON'}</span><textarea id="readingJson" rows="6" spellcheck="false" placeholder='{"ts":"2026-12-22T22:57:00+02:00","followers":{"youtube":28,"facebook":5100,"instagram":26,"tiktok":12},"videos":[{"id":"welcome","label":"فيديو الترحيب","platforms":{"youtube":{"views":540,"likes":14,"comments":7,"shares":null}}}]}'></textarea></label>
    <div class="authrow"><button class="btn btn-gold" type="button" id="readingSave">${en ? 'Save reading' : 'سجّل القراءة'}</button><span id="readingMsg" class="muted small" role="status"></span></div>
  </section>`;
}
function releasePanelHtml(d) {
  if (!state.live || d.status === 'published') return '';
  const en = LANG === 'en';
  const links = d.links || {};
  return `<section class="glass col" style="margin-top:12px" id="releaseBox">
    <h4>${en ? 'Record the release' : 'تسجيل النشر'}</h4>
    <p class="muted small">${en ? 'The status turns to “Published” by itself once the scheduled publish time passes. This form is only to record the real link and time, and the button below is a manual correction.' : 'الحالة بتتحول لـ«تم النشر» أوتوماتيك لما ميعاد النشر يعدّي. الفورم ده لتسجيل اللينك والوقت الحقيقي، والزرار اللي تحت تصحيح يدوي بس.'}</p>
    <div class="ctl-grid">
      ${PLATFORMS.map(p => `<div class="ctl"><label>${en ? 'Video link after publishing' : 'لينك الفيديو بعد النشر'} — ${pLabel(p)}</label>
        <input data-rel-url="${p.key}" value="${esc(links[p.key] || '')}" placeholder="https://" dir="ltr">
        <small class="muted">${en ? 'Leave it empty if it is not published yet' : 'سيبه فاضي لو لسه مش منشور'}</small></div>`).join('')}
    </div>
    <div class="authrow"><button class="btn btn-solid" type="button" id="releaseSave" data-day="${d.day}">${en ? 'Manual correction: mark as published' : 'تصحيح يدوي: علّم كمنشور'}</button><span id="releaseMsg" class="muted small" role="status"></span></div>
  </section>`;
}
function panelMsg(id, text, ok) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
  el.style.color = ok ? 'var(--green)' : 'var(--gold)';
}
function readingIssue(obj) {
  const en = LANG === 'en';
  if (!obj || typeof obj !== 'object') return en ? 'The reading must be an object' : 'القراءة لازم تكون كائن';
  const ts = typeof obj.ts === 'string' ? obj.ts : '';
  if (!Number.isFinite(Date.parse(ts))) return en ? 'ts needs a date, time and timezone' : 'لازم ts يكون تاريخ ووقت والمنطقة الزمنية';
  if (!Array.isArray(obj.videos) || !obj.videos.length) return en ? 'videos must list at least one video' : 'videos لازم فيها فيديو واحد على الأقل';
  for (const v of obj.videos) {
    if (!v || typeof v.id !== 'string' || !v.id) return en ? 'Every video needs an id' : 'كل فيديو لازم يكون له id';
    if (!v.platforms || typeof v.platforms !== 'object') return en ? 'Every video needs platforms' : 'كل فيديو لازم يكون له platforms';
    for (const [pk, m] of Object.entries(v.platforms)) {
      if (!PLATFORMS.some(p => p.key === pk)) return (en ? 'Unknown platform: ' : 'منصة مش معروفة: ') + pk;
      if (!m || typeof m !== 'object') return en ? 'Platform metrics must be an object' : 'مقاييس المنصة لازم تكون كائن';
      for (const k of perfMetricKeys) if (m[k] != null && !Number.isFinite(m[k])) return (en ? 'Must be a number or null: ' : 'لازم رقم أو null: ') + pk + '.' + k;
    }
  }
  if (obj.followers && typeof obj.followers === 'object') {
    for (const [pk, n] of Object.entries(obj.followers)) {
      if (!PLATFORMS.some(p => p.key === pk)) return (en ? 'Unknown platform: ' : 'منصة مش معروفة: ') + pk;
      if (n != null && !Number.isFinite(n)) return en ? 'Followers must be a number' : 'المتابعين لازم يكونوا رقم';
    }
  }
  return '';
}
function mergeSnap(reading) {
  const at = Date.parse(reading.ts);
  state.snaps = [...state.snaps.filter(s => perfDate(s).getTime() !== at), reading].sort((a, b) => perfDate(a) - perfDate(b));
}
async function mergeReadingsFile() {
  try {
    const data = await fetchReadingsFile();
    const list = Array.isArray(data) ? data : (Array.isArray(data.readings) ? data.readings : []);
    const good = list.filter(r => !readingIssue(r)).map(r => ({ ts: r.ts, label: r.label || perfLabel({ ts: r.ts }), followers: r.followers || {}, videos: r.videos }));
    if (!good.length) return false;
    const byTs = new Map(state.snaps.map(s => [perfDate(s).getTime(), s]));
    let added = 0;
    for (const r of good) { const at = Date.parse(r.ts); if (!byTs.has(at)) { byTs.set(at, r); added++; } }
    if (added) state.snaps = [...byTs.values()].sort((x, y) => perfDate(x) - perfDate(y));
    return added > 0;
  } catch (_) { return false; }
}
function periodHasReads(p) {
  const prev = state.period; state.period = p;
  const ok = state.snaps.some(inRange);
  state.period = prev;
  return ok;
}
function fitPeriod() {
  if (!state.snaps.length) return;
  const pick = ['video', 'week', 'month', 'today'].find(periodHasReads) || 'all';
  if (!state.periodTouched) state.period = periodHasReads('video') ? 'video' : pick;
  else if (!periodHasReads(state.period)) state.period = pick;
  if (!perf.periodTouched) perf.period = periodHasReads('video') ? 'video' : pick;
  else if (!periodHasReads(perf.period)) perf.period = pick;
}
async function fetchReadingsFile() {
  let lastErr = null;
  for (const path of ['../readings.json', 'readings.json']) {
    try {
      const res = await fetch(path + '?t=' + Date.now(), { cache: 'no-store' });
      if (!res.ok) { lastErr = new Error('HTTP ' + res.status + ' · ' + path); continue; }
      return await res.json();
    } catch (err) { lastErr = err; }
  }
  throw lastErr || new Error('readings.json not found');
}
async function importReadings(silent = false) {
  if (!state.live) return;
  const en = LANG === 'en';
  const btn = $('#readingImport');
  if (btn) btn.disabled = true;
  if (!silent) panelMsg('importMsg', en ? 'Reading readings.json…' : 'بيقرا readings.json…', true);
  try {
    const data = await fetchReadingsFile();
    const list = Array.isArray(data) ? data : (Array.isArray(data.readings) ? data.readings : null);
    if (!list) return panelMsg('importMsg', en ? 'The file must be a list of readings or {"readings": [...]}' : 'الملف لازم يكون قائمة قراءات أو {"readings": [...]}', false);
    let added = 0, skipped = 0, bad = 0;
    for (const raw of list) {
      if (readingIssue(raw)) { bad++; continue; }
      const reading = { ts: raw.ts, label: raw.label || perfLabel({ ts: raw.ts }), followers: raw.followers || {}, videos: raw.videos };
      const ref = state.db.doc('snapshots/snap-' + raw.ts.replace(/[^0-9]/g, ''));
      const seen = await ref.get();
      if (seen.exists) { skipped++; continue; }
      await ref.set(reading);
      mergeSnap(reading);
      added++;
    }
    if (added > 0) { fitPeriod(); renderDetail(); }
    if (!silent || added > 0 || bad > 0) panelMsg('importMsg', en
      ? 'Added ' + added + ' · already saved ' + skipped + (bad ? ' · invalid ' + bad : '')
      : 'اتضاف ' + perfNum(added) + ' قراءة · موجودة قبل كده ' + perfNum(skipped) + (bad ? ' · ' + perfNum(bad) + ' قراءة مش صالحة' : ''), added > 0 || (!silent && skipped > 0));
  } catch (err) {
    if (!silent) panelMsg('importMsg', (en ? 'Import failed — ' : 'الاستيراد فشل — ') + ((err && err.message) || 'error'), false);
  } finally {
    const b = $('#readingImport');
    if (b) b.disabled = false;
  }
}
async function saveReading() {
  const en = LANG === 'en';
  const raw = ($('#readingJson')?.value || '').trim();
  if (!raw) return panelMsg('readingMsg', en ? 'Paste the reading JSON first' : 'الصق قراءة JSON الأول', false);
  let obj;
  try { obj = JSON.parse(raw); } catch { return panelMsg('readingMsg', en ? 'That is not valid JSON' : 'دي مش JSON صحيحة', false); }
  const issue = readingIssue(obj);
  if (issue) return panelMsg('readingMsg', issue, false);
  const ts = obj.ts;
  const btn = $('#readingSave');
  if (btn) btn.disabled = true;
  try {
    const reading = { ts, label: obj.label || perfLabel({ ts }), followers: obj.followers || {}, videos: obj.videos };
    const ref = state.db.doc('snapshots/snap-' + ts.replace(/[^0-9]/g, ''));
    const seen = await ref.get();
    if (seen.exists) return panelMsg('readingMsg', en ? 'This reading is already saved' : 'القراءة دي متسجلة قبل كده', false);
    await ref.set(reading);
    mergeSnap(reading);
    renderDetail();
    panelMsg('readingMsg', (en ? 'Saved · ' : 'اتسجلت ✓ · ') + perfLabel(reading, true), true);
  } catch (err) {
    panelMsg('readingMsg', (en ? 'Not saved — ' : 'ماتسجلتش — ') + ((err && err.code) || (en ? 'error' : 'خطأ')), false);
  } finally {
    const b = $('#readingSave');
    if (b) b.disabled = false;
  }
}
async function saveRelease(n) {
  const en = LANG === 'en';
  const d = state.days.find(x => x.day === n);
  if (!d) return;
  const links = {}, times = {};
  document.querySelectorAll('[data-rel-url]').forEach(el => { const u = safeUrl((el.value || '').trim()); if (u) links[el.dataset.relUrl] = u; });
  if (!Object.keys(links).length) return panelMsg('releaseMsg', en ? 'Add at least one link' : 'ضيف لينك واحد على الأقل', false);
  const btn = $('#releaseSave');
  if (btn) btn.disabled = true;
  try {
    const stamps = Object.values(times).map(Date.parse).filter(Number.isFinite);
    const at = stamps.length ? Math.min(...stamps) : Date.now();
    const history = [{ field: 'status', from: d.status, to: 'published', at: new Date().toISOString() }, ...(d.history || [])].slice(0, 80);
    await dayRef(n).update({ status: 'published', links, publishedTimes: times, publishedAt: firebase.firestore.Timestamp.fromMillis(at), history });
    state.days[state.days.findIndex(x => x.day === n)] = { ...d, status: 'published', links, publishedTimes: times, publishedAt: { toMillis: () => at }, history };
    renderPlan();
    renderDay(n);
  } catch (err) {
    panelMsg('releaseMsg', (en ? 'Not saved — ' : 'ماتسجلش — ') + ((err && err.code) || (en ? 'error' : 'خطأ')), false);
  } finally {
    const b = $('#releaseSave');
    if (b) b.disabled = false;
  }
}
document.addEventListener('click', e => {
  if (e.target && e.target.id === 'readingImport') { importReadings(); return; }
  if (e.target && e.target.id === 'readingSave') { saveReading(); return; }
  if (e.target && e.target.id === 'releaseSave') { saveRelease(Number(e.target.dataset.day)); }
});

/* ---------- تحديث تلقائي مع كل فتح وكل رجوع للتاب ---------- */
async function refreshAll() {
  if (!state.user || needsPasswordChange) return;
  try { await loadFirestore(true); } catch (_) {}
  try { await importReadings(true); } catch (_) {}
}
function canRefreshNow() {
  if (!state.user || needsPasswordChange) return false;
  if (document.visibilityState !== 'visible') return false;
  const el = document.activeElement;
  if (el && /^(INPUT|TEXTAREA|SELECT)$/.test(el.tagName)) return false;
  const modal = document.getElementById('modal');
  if (modal && !modal.hidden) return false;
  const now = Date.now();
  if (now - (canRefreshNow._last || 0) < 8000) return false;
  canRefreshNow._last = now;
  return true;
}
function scheduleRefresh() { if (canRefreshNow()) refreshAll(); }
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') scheduleRefresh(); });
window.addEventListener('focus', scheduleRefresh);
window.addEventListener('pageshow', e => { if (e.persisted) scheduleRefresh(); });

/* ---------- الدخول ---------- */
/* perf-314: the early inline handler in index.html owns the submit event and
   calls __doLogin (or queues __pendingLogin if app.js has not loaded yet),
   so login feedback never depends on boot/Firebase succeeding first. */
window.__doLogin = async (u, p) => {
  if (u !== LOGIN_USER) { loginError('اسم المستخدم مش صحيح'); return; }
  $('#loginBtn').disabled = true;
  loginError('جاري الدخول…');
  try {
    const auth = firebase.auth();
    /* SESSION persistence: first sign-in in a fresh profile must not depend on
       IndexedDB (LOCAL default) or the gapi auth iframe; both can hang silently
       when an extension blocks apis.google.com / third-party storage. */
    await Promise.race([
      auth.setPersistence(firebase.auth.Auth.Persistence.SESSION),
      new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error('persistence timeout'), { code: 'auth/timeout' })), 5000))
    ]).catch(() => {});
    await Promise.race([
      auth.signInWithEmailAndPassword(LOGIN_EMAIL, p),
      new Promise((_, reject) => setTimeout(() => reject(Object.assign(new Error('sign-in timeout'), { code: 'auth/timeout' })), 8000))
    ]);
  } catch (err) {
    const c = (err && err.code) || ''; console.error('sign-in failed', c, err);
    if (c.includes('wrong-password') || c.includes('invalid-credential') || c.includes('invalid-login')) loginError('كلمة السر غلط');
    else if (c.includes('too-many-requests')) loginError('محاولات كتير — استنى شوية وجرب تاني');
    else if (c.includes('timeout')) loginError('الدخول علّق — حدّث الصفحة وجرّب تاني');
    else if (c.includes('network')) loginError('النت مش متاح');
    else loginError('الدخول مش متاح دلوقتي');
  } finally { $('#loginBtn').disabled = false; }
};
if (window.__pendingLogin) { const q = window.__pendingLogin; window.__pendingLogin = null; window.__doLogin(q.u, q.p); }

$('#pwBtn').onclick = () => showPasswordForm(false);
$('#pwCancel').onclick = () => { $('#pwForm').reset(); if (needsPasswordChange) firebase.auth().signOut(); else { $('#pwForm').hidden = true; $('#authGate').hidden = true; $('#appShell').hidden = false; } };
$('#signOutBtn').onclick = () => firebase.auth().signOut();

$('#pwForm').addEventListener('submit', async e => {
  e.preventDefault();
  const msg = $('#pwMsg');
  const setMsg = (t, ok) => { msg.hidden = false; msg.textContent = t; msg.classList.toggle('ok', !!ok); };
  const oldP = $('#pwOld').value, n1 = $('#pwNew').value, n2 = $('#pwNew2').value;
  if (n1.length < 14) return setMsg('كلمة السر الجديدة لازم تكون ١٤ حرف أو أكتر');
  if (n1 === oldP) return setMsg('اختار كلمة سر مختلفة عن القديمة');
  if (n1 !== n2) return setMsg('التأكيد مش مطابق');
  const user = firebase.auth().currentUser;
  if (!user) return setMsg('لازم تدخل الأول');
  $('#pwSave').disabled = true;
  try {
    const cred = firebase.auth.EmailAuthProvider.credential(LOGIN_EMAIL, oldP);
    await user.reauthenticateWithCredential(cred);
    await user.updatePassword(n1);
    await firebase.auth().signOut();
    const notice = $('#loginErr'); notice.hidden = false; notice.classList.add('ok');
    notice.textContent = 'كلمة السر اتغيّرت ✓ سجّل الدخول بالكلمة الجديدة';
  } catch (err) {
    const c = (err && err.code) || ''; console.error('sign-in failed', c, err);
    if (c.includes('wrong-password') || c.includes('invalid-credential')) setMsg('كلمة السر الحالية غلط');
    else if (c.includes('weak-password')) setMsg('اختار كلمة سر أقوى');
    else if (c.includes('requires-recent-login')) setMsg('سجّل خروج ودخول تاني وبعدها غيّرها');
    else setMsg('التغيير مش متاح دلوقتي');
  } finally { $('#pwSave').disabled = false; }
});

applyLang();
boot();
setTimeout(checkBuild, 4000);
setInterval(checkBuild, 180000);
document.addEventListener('visibilitychange', function () { if (!document.hidden) { BUILD_ASKED = 0; checkBuild(); } });
