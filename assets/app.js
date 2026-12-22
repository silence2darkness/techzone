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
const Auth = {
  users() { return store.get('tz_users', []); },
  session() { return store.get('tz_session', null); },
  current() { const s = Auth.session(); return s ? Auth.users().find(u => u.phone === s) || null : null; },
  async register({ name, phone, email, pass }) {
    const users = Auth.users();
    if (users.some(u => u.phone === phone)) throw new Error('الرقم ده مسجّل قبل كده، جرّب تسجيل الدخول.');
    const u = { name, phone, email, hash: await hashPass(pass), at: new Date().toISOString() };
    users.push(u); store.set('tz_users', users); store.set('tz_session', phone);
    return u;
  },
  async login(phone, pass) {
    const u = Auth.users().find(x => x.phone === phone);
    if (!u) throw new Error('مفيش حساب بالرقم ده.');
    if (u.hash !== await hashPass(pass)) throw new Error('كلمة السر غلط.');
    store.set('tz_session', phone); return u;
  },
  logout() { localStorage.removeItem('tz_session'); }
};

/* ---------- orders ---------- */
const Orders = {
  all() { return store.get('tz_orders', []); },
  forUser(phone) { return Orders.all().filter(o => o.phone === phone).sort((a, b) => b.at.localeCompare(a.at)); },
  create(order) {
    const all = Orders.all();
    order.code = 'TZ-' + String(Date.now()).slice(-6);
    order.at = new Date().toISOString();
    order.status = 'قيد المراجعة';
    all.push(order); store.set('tz_orders', all); return order;
  },
  byCode(code) { return Orders.all().find(o => o.code === code) || null; }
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
    <div class="demo">نسخة تجريبية (Demo) — الموقع ده نموذج شغل من Omar Abdelrhman Design. الأسعار والمواصفات مأخوذة من متجر ${PRICE_SOURCE.store} بتاريخ ${PRICE_SOURCE.date}، والطلب والتسجيل محفوظين على جهازك فقط لحد ما نربط قاعدة بيانات حقيقية.</div>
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
document.addEventListener('DOMContentLoaded', () => {
  const page = document.body.dataset.page;
  renderHeader(page);
  renderFooter();
  bindAddButtons();
  renderCartCount();
});
