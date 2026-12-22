/* ===== Tech Zone — منطق الموقع المشترك ===== */
const SHIPPING = { fee: 70, freeFrom: 15000 };
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
const money = n => Number(n).toLocaleString('en-US') + ' ج.م';
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- icons ---------- */
const ICONS = {
  laptop: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M2 20h20"/></svg>',
  gpu: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="8" cy="12" r="2.5"/><path d="M14 9h5M14 15h5"/></svg>',
  cpu: '<svg viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/><path d="M9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3"/></svg>',
  ram: '<svg viewBox="0 0 24 24"><rect x="2" y="8" width="20" height="8" rx="1.5"/><path d="M6 16v3M12 16v3M18 16v3M6 8V6M12 8V6M18 8V6"/></svg>',
  ssd: '<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="12" cy="12" r="3"/><path d="M17 9v.01M17 15v.01"/></svg>',
  monitor: '<svg viewBox="0 0 24 24"><rect x="2" y="3" width="20" height="13" rx="2"/><path d="M8 21h8M12 16v5"/></svg>',
  case: '<svg viewBox="0 0 24 24"><rect x="5" y="2.5" width="14" height="19" rx="2"/><circle cx="12" cy="8" r="2.2"/><path d="M9 14h6M9 17.5h6"/></svg>',
  keyboard: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M6 10h.01M10 10h.01M14 10h.01M18 10h.01M8 14h8"/></svg>',
  truck: '<svg viewBox="0 0 24 24"><path d="M1 3h13v13H1z"/><path d="M14 8h4l3 3v5h-7z"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/></svg>',
  shield: '<svg viewBox="0 0 24 24"><path d="M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z"/><path d="M9 12l2 2 4-4"/></svg>',
  support: '<svg viewBox="0 0 24 24"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
  cash: '<svg viewBox="0 0 24 24"><rect x="2" y="6" width="20" height="12" rx="2"/><circle cx="12" cy="12" r="3"/></svg>',
  user: '<svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/></svg>',
  cart: '<svg viewBox="0 0 24 24"><circle cx="9" cy="20" r="1.6"/><circle cx="18" cy="20" r="1.6"/><path d="M2 3h3l2.6 12h11L21 7H6"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24"><path d="M21 11.5a8.5 8.5 0 0 1-12.6 7.5L3 21l2-5.4A8.5 8.5 0 1 1 21 11.5z"/><path d="M8.5 9c0 3 2.5 5.5 5.5 5.5"/></svg>'
};

/* ---------- storage helpers ---------- */
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); }
};

/* ---------- cart ---------- */
const Cart = {
  items() { return store.get('tz_cart', {}); },
  save(items) { store.set('tz_cart', items); renderCartCount(); },
  add(id, qty = 1) {
    const it = Cart.items(); it[id] = (it[id] || 0) + qty; Cart.save(it);
    const p = PRODUCTS.find(x => x.id === id);
    toast('تمت إضافة "' + (p ? p.name.slice(0, 34) : 'المنتج') + '" للسلة');
  },
  setQty(id, qty) { const it = Cart.items(); if (qty <= 0) delete it[id]; else it[id] = qty; Cart.save(it); },
  remove(id) { const it = Cart.items(); delete it[id]; Cart.save(it); },
  clear() { Cart.save({}); },
  count() { return Object.values(Cart.items()).reduce((a, b) => a + b, 0); },
  lines() {
    const it = Cart.items();
    return Object.keys(it).map(id => {
      const p = PRODUCTS.find(x => x.id === id);
      return p ? { p, qty: it[id], total: p.price * it[id] } : null;
    }).filter(Boolean);
  },
  subtotal() { return Cart.lines().reduce((a, l) => a + l.total, 0); },
  shipping() { const s = Cart.subtotal(); return s === 0 ? 0 : (s >= SHIPPING.freeFrom ? 0 : SHIPPING.fee); },
  total() { return Cart.subtotal() + Cart.shipping(); }
};

/* ---------- cloud backend (Supabase) ---------- */
const CLOUD = {
  url: 'https://aigawedopffkeudizotm.supabase.co',
  key: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFpZ2F3ZWRvcGZma2V1ZGl6b3RtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTc5MjkzODYsImV4cCI6MjExMzUwNTM4Nn0.ER_tS-DV5Y7DlxyteOvVzZTtuAKdo3UrBARLc5gF41M',
  lib: 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.js'
};
const DB = {
  client: null, online: false, session: null, tried: false,
  async init() {
    if (this.tried) return this.online;
    this.tried = true;
    try {
      if (!window.supabase) {
        await new Promise((res, rej) => {
          const sc = document.createElement('script');
          sc.src = CLOUD.lib; sc.async = true;
          const t = setTimeout(() => rej(new Error('lib timeout')), 6000);
          sc.onload = () => { clearTimeout(t); res(); };
          sc.onerror = () => { clearTimeout(t); rej(new Error('lib error')); };
          document.head.appendChild(sc);
        });
      }
      if (!window.supabase || !window.supabase.createClient) throw new Error('no lib');
      this.client = window.supabase.createClient(CLOUD.url, CLOUD.key, { auth: { persistSession: true, autoRefreshToken: true } });
      const { data } = await this.client.auth.getSession();
      this.session = (data && data.session) || null;
      this.online = true;
    } catch (e) {
      this.online = false; this.client = null; this.session = null;
    }
    return this.online;
  },
  async profile() {
    if (!this.online || !this.client || !this.session) return null;
    try {
      const { data, error } = await this.client.from('profiles').select('full_name,phone').eq('id', this.session.user.id).maybeSingle();
      if (error) return null;
      return data || null;
    } catch (e) { return null; }
  }
};

/* ---------- auth ---------- */
async function hashPass(txt) {
  try {
    const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('tz|' + txt));
    return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
  } catch (e) {
    let h = 0; for (let i = 0; i < txt.length; i++) { h = (h * 31 + txt.charCodeAt(i)) | 0; }
    return 'f' + Math.abs(h);
  }
}

function authError(msg) {
  const m = String(msg || '');
  if (/Invalid login credentials/i.test(m)) return 'الإيميل أو كلمة السر غلط.';
  if (/Email not confirmed/i.test(m)) return 'لازم تأكد إيميلك الأول — افتح اللينك اللي بعتناه على إيميلك.';
  if (/already registered|already been registered/i.test(m)) return 'الإيميل ده مسجّل قبل كده، جرّب تسجيل الدخول.';
  if (/Password should be at least/i.test(m)) return 'كلمة السر قصيرة، لازم 6 حروف على الأقل.';
  if (/rate limit|too many/i.test(m)) return 'محاولات كتير، استنى شوية وجرّب تاني.';
  if (/Invalid email/i.test(m)) return 'الإيميل مش صحيح.';
  return 'حصلت مشكلة: ' + m;
}

const Auth = {
  /* local (offline) accounts kept as a fallback when the server can't be reached */
  users() { return store.get('tz_users', []); },
  current() { return store.get('tz_user_cache', null); },
  isCloud() { return !!(DB.online && DB.session); },
  init() {
    if (!Auth._p) Auth._p = Auth._init();
    return Auth._p;
  },
  async _init() {
    await DB.init();
    if (DB.online && DB.session) {
      const u = DB.session.user;
      const p = await DB.profile();
      const meta = u.user_metadata || {};
      const user = {
        id: u.id, email: u.email,
        name: (p && p.full_name) || meta.full_name || String(u.email || '').split('@')[0],
        phone: (p && p.phone) || meta.phone || '',
        cloud: true
      };
      store.set('tz_user_cache', user);
      return user;
    }
    const ph = store.get('tz_session', null);
    const local = ph ? Auth.users().find(x => x.phone === ph) : null;
    if (local) { store.set('tz_user_cache', Object.assign({}, local, { cloud: false })); return Auth.current(); }
    store.set('tz_user_cache', null);
    return null;
  },
  async register({ name, phone, email, pass }) {
    if (DB.online) {
      const { data, error } = await DB.client.auth.signUp({
        email, password: pass,
        options: {
          emailRedirectTo: location.origin + location.pathname.replace(/[^/]*$/, '') + 'account.html',
          data: { full_name: name, phone }
        }
      });
      if (error) throw new Error(authError(error.message));
      if (!data.session) return { pending: true, email };
      DB.session = data.session;
      const u = data.session.user;
      store.set('tz_user_cache', { id: u.id, email: u.email, name, phone, cloud: true });
      return { pending: false, user: Auth.current() };
    }
    /* offline fallback: local account on this device only */
    const users = Auth.users();
    if (users.some(u => u.phone === phone)) throw new Error('الرقم ده مسجّل قبل كده، جرّب تسجيل الدخول.');
    const u = { name, phone, email, hash: await hashPass(pass), at: new Date().toISOString() };
    users.push(u); store.set('tz_users', users); store.set('tz_session', phone);
    store.set('tz_user_cache', Object.assign({}, u, { cloud: false }));
    return { pending: false, user: Auth.current() };
  },
  async login(idOrPhone, pass) {
    const v = String(idOrPhone || '').trim();
    if (DB.online && v.includes('@')) {
      const { data, error } = await DB.client.auth.signInWithPassword({ email: v, password: pass });
      if (error) throw new Error(authError(error.message));
      DB.session = data.session;
      const u = data.session.user;
      const p = await DB.profile();
      const meta = u.user_metadata || {};
      store.set('tz_user_cache', {
        id: u.id, email: u.email,
        name: (p && p.full_name) || meta.full_name || String(u.email).split('@')[0],
        phone: (p && p.phone) || meta.phone || '', cloud: true
      });
      return Auth.current();
    }
    const u = Auth.users().find(x => x.phone === v || x.email === v);
    if (!u) throw new Error(DB.online ? 'اكتب إيميلك عشان تدخل (الحسابات بقت على السيرفر).' : 'مفيش حساب بالرقم ده.');
    if (u.hash !== await hashPass(pass)) throw new Error('كلمة السر غلط.');
    store.set('tz_session', u.phone);
    store.set('tz_user_cache', Object.assign({}, u, { cloud: false }));
    return Auth.current();
  },
  async logout() {
    if (DB.online && DB.client) { try { await DB.client.auth.signOut(); } catch (e) {} }
    DB.session = null;
    localStorage.removeItem('tz_session');
    store.set('tz_user_cache', null);
  }
};

/* ---------- orders ---------- */
const Orders = {
  all() { return store.get('tz_orders', []); },
  byCode(code) { return Orders.all().find(o => o.code === code) || null; },
  async create(order) {
    order.code = order.code || ('TZ-' + String(Date.now()).slice(-6));
    order.at = new Date().toISOString();
    order.status = order.status || 'قيد المراجعة';
    order.cloud = false;
    if (DB.online && DB.client) {
      try {
        const row = {
          code: order.code,
          name: order.name, phone: order.phone,
          governorate: order.gov, city: order.city, address: order.address,
          notes: order.notes, payment: order.pay,
          items: order.items, subtotal: order.subtotal,
          shipping: order.shipping, total: order.total
        };
        if (DB.session) row.user_id = DB.session.user.id; /* guests: no user_id, same table */
        const { error } = await DB.client.from('orders').insert(row);
        if (!error) order.cloud = true; else order.syncError = error.message;
      } catch (e) { order.syncError = e.message; }
    }
    const all = Orders.all(); all.push(order); store.set('tz_orders', all);
    return order;
  },
  async list() {
    if (DB.online && DB.client && DB.session) {
      try {
        const { data, error } = await DB.client.from('orders')
          .select('code,created_at,status,items,total,payment,address,governorate,city')
          .order('created_at', { ascending: false });
        if (!error && data) {
          return data.map(r => ({
            code: r.code, at: r.created_at,
            status: r.status === 'pending' ? 'قيد المراجعة' : r.status,
            items: r.items || [], total: Number(r.total),
            pay: r.payment, address: r.address, cloud: true
          }));
        }
      } catch (e) { /* fall through to local */ }
    }
    const u = Auth.current();
    const all = Orders.all().slice();
    const mine = (u && u.phone) ? all.filter(o => o.phone === u.phone) : all;
    return mine.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
  }
};

/* ---------- ui bits ---------- */
function toast(msg) {
  let t = $('#toast');
  if (!t) { t = document.createElement('div'); t.id = 'toast'; document.body.appendChild(t); }
  t.textContent = msg; t.classList.add('show');
  clearTimeout(window.__tt); window.__tt = setTimeout(() => t.classList.remove('show'), 2400);
}
function renderCartCount() {
  $$('.js-cart-count').forEach(el => {
    const n = Cart.count(); el.textContent = n; el.style.display = n ? 'grid' : 'none';
  });
}

/* ---------- header & footer ---------- */
function renderHeader(active) {
  const host = $('#site-header'); if (!host) return;
  const u = Auth.current();
  const catLinks = CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}" class="${active === c.id ? 'on' : ''}">${c.name}</a>`).join('');
  host.innerHTML = `
  <div class="topstrip"><div class="container">
    <div class="items">
      <span>${ICONS.truck} توصيل لكل محافظات مصر</span>
      <span>${ICONS.shield} ضمان الوكيل على كل المنتجات</span>
      <span>${ICONS.cash} الدفع عند الاستلام متاح</span>
    </div>
    <a href="account.html">${u ? 'أهلاً ' + esc(u.name.split(' ')[0]) : 'تسجيل الدخول / حساب جديد'}</a>
  </div></div>
  <div class="container">
    <div class="headbar">
      <a href="index.html" class="logo"><span class="mark">TZ</span><span>تك زون<small>Tech Zone Egypt</small></span></a>
      <form class="searchbox" action="shop.html" method="get" role="search">
        <input type="search" name="q" placeholder="ابحث عن لابتوب، كارت شاشة، معالج..." aria-label="بحث">
        <button type="submit">بحث</button>
      </form>
      <div class="headacts">
        <a class="act" href="account.html">${ICONS.user}<span class="lbl">حسابي</span></a>
        <a class="act" href="cart.html">${ICONS.cart}<span class="lbl">السلة</span><span class="badge js-cart-count">0</span></a>
      </div>
    </div>
  </div>
  <nav class="cats"><div class="container">
    <a href="shop.html" class="${active === 'all' ? 'on' : ''}">كل المنتجات</a>${catLinks}
  </div></nav>`;
  renderCartCount();
}

function renderFooter() {
  const host = $('#site-footer'); if (!host) return;
  host.innerHTML = `
  <div class="container">
    <div class="demo">نسخة تجريبية (Demo) — الموقع ده نموذج شغل من Omar Abdelrhman Design. الأسعار والمواصفات مأخوذة من متجر ${PRICE_SOURCE.store} بتاريخ ${PRICE_SOURCE.date}، والحساب والطلبات محفوظين على سيرفر آمن (Supabase)، ونسخة على جهازك لو النت قطع.</div>
    <div class="cols">
      <div class="about">
        <div class="logo" style="color:#fff"><span class="mark">TZ</span><span style="color:#fff">تك زون<small style="color:#8ea3c0">Tech Zone Egypt</small></span></div>
        <p>متجر متخصص في مستلزمات الكمبيوتر: لابتوبات، كروت شاشة، معالجات، رامات، تخزين، شاشات وأطراف — بأسعار السوق المصري.</p>
      </div>
      <div><h5>الأقسام</h5>${CATEGORIES.map(c => `<a href="shop.html?cat=${c.id}">${c.name}</a>`).join('')}</div>
      <div><h5>حسابي</h5>
        <a href="account.html">تسجيل الدخول</a>
        <a href="account.html#register">حساب جديد</a>
        <a href="cart.html">سلة المشتريات</a>
        <a href="account.html#orders">طلباتي</a>
      </div>
      <div><h5>المتجر</h5>
        <a href="shop.html?sort=price-asc">أرخص المنتجات</a>
        <a href="shop.html?cat=laptops">لابتوبات</a>
        <a href="shop.html?cat=gpu">كروت شاشة</a>
        <a href="https://wa.me/201080872577" target="_blank" rel="noopener">تواصل واتساب</a>
      </div>
    </div>
    <div class="bottom">
      <span>© 2026 تك زون — نموذج تجريبي من Omar Abdelrhman Design</span>
      <span>الأسعار محدّثة بتاريخ ${PRICE_SOURCE.date}</span>
    </div>
  </div>`;
}

/* ---------- product card ---------- */
function cardHTML(p, i = 99) {
  const eager = i < 4;
  return `<article class="card">
    <a class="thumb" href="product.html?id=${p.id}"><img src="${p.img}" alt="${esc(p.name)}"
      loading="${eager ? 'eager' : 'lazy'}" decoding="${eager ? 'sync' : 'async'}"${eager ? ' fetchpriority="high"' : ''}
      onerror="this.style.visibility='hidden'"></a>
    <div class="body">
      <span class="brand">${esc(p.brand)}</span>
      <h3><a href="product.html?id=${p.id}" title="${esc(p.name)}">${esc(p.name)}</a></h3>
      <div class="price"><b>${money(p.price)}</b><span>/ قطعة</span></div>
      <button class="add" data-add="${p.id}">أضف للسلة</button>
    </div>
  </article>`;
}
function bindAddButtons(root = document) {
  $$('[data-add]', root).forEach(b => b.onclick = e => { e.preventDefault(); Cart.add(b.dataset.add); });
}
function catName(id) { const c = CATEGORIES.find(x => x.id === id); return c ? c.name : id; }

/* ---------- boot ---------- */
document.addEventListener('DOMContentLoaded', async () => {
  try { await Auth.init(); } catch (e) { console.warn('auth init failed', e); }
  const page = document.body.dataset.page;
  renderHeader(page);
  renderFooter();
  bindAddButtons();
  renderCartCount();
});

/* debug handle (also handy for support) */
window.TZ = { DB, Auth, Orders, Cart };
