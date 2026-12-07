/* Hành vi chung của mọi trang: thẻ sản phẩm, giỏ hàng trượt, tìm kiếm, menu, hộp thoại. */
import { icon } from './icons.js';
import { PRODUCTS, CATS, LISTED, byId, catOf, variantsOf, vnd, off, esc, fold, img, url, catUrl, search, pairs } from './catalog.js';
import { store } from './store.js';
import { mobileNav } from './layout.js';

export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => [...r.querySelectorAll(s)];
export const params = () => new URLSearchParams(location.search);
export const main = () => $('#main');
const hoverable = matchMedia('(hover:hover) and (pointer:fine)');

/* ---------- Thẻ sản phẩm ---------- */
export const stock = p => (p.st ? (p.q && p.q <= 5 ? `<span class="stk low">Còn ${p.q} sản phẩm</span>` : '<span class="stk">Còn hàng</span>') : '<span class="stk out">Tạm hết hàng</span>');
export const price = p => `<b>${vnd(p.p)}</b>${p.o ? `<s>${vnd(p.o)}</s>` : ''}`;
export const card = p => {
  const st = store.get(), vs = variantsOf(p), on = k => (st[k].includes(p.id) ? ' on' : '');
  return `<article class="card${p.st ? '' : ' oos'}" data-id="${p.id}">
  <a class="card-im" href="${url(p)}" tabindex="-1" aria-hidden="true"><img src="${img(p, 0, 1)}" alt="" loading="lazy" width="340" height="340">${p.im[1] ? `<img class="alt" src="${img(p, 1, 1)}" alt="" loading="lazy" width="340" height="340">` : ''}</a>
  ${off(p) >= 3 ? `<span class="sale">-${off(p)}%</span>` : ''}
  <div class="card-qa"><button type="button" class="q${on('wish')}" data-wish="${p.id}" aria-label="Yêu thích" data-tip="Yêu thích">${icon('heart')}</button><button type="button" class="q${on('cmp')}" data-cmp="${p.id}" aria-label="So sánh" data-tip="So sánh">${icon('scale')}</button><button type="button" class="q d-only" data-quick="${p.id}" aria-label="Xem nhanh" data-tip="Xem nhanh">${icon('eye')}</button></div>
  <div class="card-b"><span class="card-br">${p.b}</span><h3><a href="${url(p)}">${esc(p.n)}</a></h3>
    <div class="tags">${vs.length > 1 ? `<i class="v">${vs.length} ${p.vn.toLowerCase()}</i>` : ''}${p.t.map(t => `<i>${esc(t)}</i>`).join('')}</div>
    <div class="price">${price(p)}</div>
    <div class="card-f">${stock(p)}${p.st ? `<button type="button" class="add" data-add="${p.id}" aria-label="Thêm ${esc(p.n)} vào giỏ">${icon('shopping-cart')}<span>Thêm</span></button>` : `<a class="add" href="${url(p)}"><span>Xem</span></a>`}</div></div>
</article>`;
};
export const rail = (id, title, list, more) => (list.length ? `<section class="sec wrap" id="${id}"><div class="sec-h"><h2>${title}</h2>${more ? `<a class="more" href="${more}">Xem tất cả ${icon('arrow-right')}</a>` : ''}</div>${railBox(list)}</section>` : '');
export const railBox = list => `<div class="rail-w"><button class="rb prev" type="button" aria-label="Lùi" disabled>${icon('chevron-left')}</button><div class="rail">${list.map(card).join('')}</div><button class="rb next" type="button" aria-label="Tiếp">${icon('chevron-right')}</button></div>`;
export const crumbs = list => `<nav class="crumb wrap" aria-label="Đường dẫn"><a href="index.html">Trang chủ</a>${list.map(([t, h]) => icon('chevron-right') + (h ? `<a href="${h}">${esc(t)}</a>` : `<span aria-current="page">${esc(t)}</span>`)).join('')}</nav>`;
export const empty = (ic, t, d, btn) => `<div class="empty">${icon(ic)}<h2>${t}</h2><p>${d}</p>${btn || '<a class="btn pri" href="danh-muc.html">Xem sản phẩm</a>'}</div>`;
export const stepper = (q, max, label = 'Số lượng') => `<div class="step"><button type="button" data-d="-1" aria-label="Giảm"${q <= 1 ? ' disabled' : ''}>${icon('minus')}</button><input inputmode="numeric" value="${q}" data-max="${max}" aria-label="${label}"><button type="button" data-d="1" aria-label="Tăng"${q >= max ? ' disabled' : ''}>${icon('plus')}</button></div>`;

/* ---------- Thông báo & hộp thoại ---------- */
let toastHost;
export function toast(msg, o = {}) {
  const t = document.createElement('div');
  t.className = 'toast ' + (o.kind || '');
  t.innerHTML = `${icon(o.icon || (o.kind === 'bad' ? 'info' : 'circle-check'))}<span>${msg}</span>${o.act ? `<button type="button">${o.act}</button>` : ''}`;
  const box = $('dialog[open]') || document.body, host = (toastHost ||= $('#toasts'));
  if (host.parentElement !== box) box.append(host); // hộp thoại nằm ở lớp trên cùng nên thông báo phải ở trong nó
  host.append(t);
  while (host.children.length > 3) host.firstChild.remove();
  const end = () => { t.classList.add('bye'); setTimeout(() => t.remove(), 250); };
  if (o.act) $('button', t).onclick = () => { o.run(); end(); };
  setTimeout(end, o.act ? 5000 : 2800);
}
export function dialog(html, cls = '', label = '') {
  const d = document.createElement('dialog');
  d.className = cls; d.setAttribute('aria-label', label); d.innerHTML = html;
  document.body.append(d);
  d.bye = () => {
    if (d.classList.contains('closing')) return;
    d.classList.add('closing');
    setTimeout(() => { if (toastHost && d.contains(toastHost)) document.body.append(toastHost); d.close(); d.remove(); if (!$('dialog[open]')) document.documentElement.classList.remove('lock'); }, 220);
  };
  d.addEventListener('cancel', e => { e.preventDefault(); d.bye(); });
  let down = null;
  d.addEventListener('pointerdown', e => { down = e.target; });
  d.addEventListener('click', e => { if ((e.target === d && down === d) || e.target.closest('[data-close]')) d.bye(); });
  document.documentElement.classList.add('lock');
  d.showModal();
  return d;
}

/** Vẽ lại mà không làm mất tiêu điểm bàn phím trong các dòng giỏ hàng. */
export function keepFocus(root, draw) {
  const a = document.activeElement, l = root.contains(a) && a.closest('[data-line]');
  const sel = l && `[data-line="${l.dataset.line}"] ` + (a.dataset.d ? `[data-d="${a.dataset.d}"]` : a.tagName.toLowerCase());
  draw();
  if (sel) $(sel, root)?.focus({ preventScroll: true });
}

/* ---------- Giỏ hàng trượt ---------- */
export const lineHtml = l => {
  const p = byId.get(l.id);
  return `<li class="line" data-line="${p.id}"><a href="${url(p)}"><img src="${img(p, 0, 1)}" alt="" width="84" height="84"></a><div><a class="ln" href="${url(p)}">${esc(p.n)}</a>${p.vl ? `<small>${p.vn}: ${p.vl}</small>` : ''}<div class="line-f">${stepper(l.q, store.maxQty(p.id))}<span class="price"><b>${vnd(p.p * l.q)}</b></span></div></div><button type="button" class="ib sm" data-del aria-label="Xoá ${esc(p.n)}">${icon('trash-2')}</button></li>`;
};
function cartDrawer() {
  if ($('dialog.cart-dw')) return;
  const d = dialog('<div class="in"></div>', 'drawer right cart-dw', 'Giỏ hàng');
  const draw = () => {
    const { cart } = store.get(), t = store.totals(), y = $('.dw-b', d)?.scrollTop || 0;
    const sug = cart.length ? pairs(byId.get(cart[0].id)).filter(p => !cart.some(l => l.id === p.id)).slice(0, 2) : [];
    keepFocus(d, () => { d.firstChild.innerHTML = `<div class="dw-h"><h2>Giỏ hàng <small>${t.count} sản phẩm</small></h2><button class="ib" type="button" data-close aria-label="Đóng">${icon('x')}</button></div>
    <div class="dw-b">${cart.length ? `<ul class="lines">${cart.map(lineHtml).join('')}</ul>${sug.length ? `<div class="sug"><h3>Thường mua kèm</h3>${sug.map(p => `<div><img src="${img(p, 0, 1)}" alt="" width="56" height="56"><span><a href="${url(p)}">${esc(p.n)}</a><b>${vnd(p.p)}</b></span><button type="button" class="btn sm" data-add="${p.id}" data-quiet>${icon('plus')} Thêm</button></div>`).join('')}</div>` : ''}` : empty('shopping-cart', 'Giỏ hàng đang trống', 'Thêm vài món để bắt đầu nhé.')}</div>
    ${cart.length ? `<div class="dw-f"><div class="row"><span>Tạm tính</span><b class="big">${vnd(t.sub)}</b></div>${t.saved ? `<div class="row ok"><span>Bạn tiết kiệm</span><b>${vnd(t.saved)}</b></div>` : ''}<a class="btn pri w lg" href="thanh-toan.html">Thanh toán</a><a class="btn w" href="gio-hang.html">Xem giỏ hàng</a></div>` : ''}`; });
    $('.dw-b', d).scrollTop = y;
  };
  draw();
  store.on(() => d.isConnected && draw());
}
/** Xử lý số lượng và xoá trong mọi danh sách giỏ hàng. */
document.addEventListener('click', e => {
  const b = e.target.closest('.step button');
  if (b) {
    const i = $('input', b.parentElement);
    setStep(i, +i.value + +b.dataset.d);
    return;
  }
  const del = e.target.closest('[data-del]');
  if (del) {
    const id = +del.closest('[data-line]').dataset.line, idx = store.get().cart.findIndex(l => l.id === id), l = store.remove(id);
    toast('Đã xoá khỏi giỏ hàng', { act: 'Hoàn tác', run: () => store.restore(l, idx) });
  }
});
document.addEventListener('change', e => { if (e.target.matches('.step input')) setStep(e.target, parseInt(e.target.value, 10) || 1); });
function setStep(i, v) {
  const max = +i.dataset.max;
  if (v > max) toast(`Chỉ còn ${max} sản phẩm`, { kind: 'bad' });
  v = Math.max(1, Math.min(v, max));
  i.value = v;
  const [a, , c] = i.parentElement.children;
  a.disabled = v <= 1; c.disabled = v >= max;
  const line = i.closest('[data-line]');
  if (line) store.qty(+line.dataset.line, v);
}

/* ---------- Nút hành động trên thẻ ---------- */
export function addToCart(id, q = 1, quiet) {
  const n = store.add(id, q), p = byId.get(id);
  if (!n) return toast(p.st ? `Giỏ hàng đã có đủ ${store.maxQty(id)} sản phẩm còn lại` : 'Sản phẩm đang tạm hết hàng', { kind: 'bad' }), false;
  if (!quiet) cartDrawer();
  else toast('Đã thêm vào giỏ hàng');
  return true;
}
document.addEventListener('click', e => {
  const t = e.target.closest('[data-add],[data-wish],[data-cmp],[data-quick],[data-cart],[data-nav],[data-share]');
  if (!t) return;
  const d = t.dataset;
  if (d.add) { e.preventDefault(); fly(t); $('dialog.quick')?.bye(); addToCart(+d.add, 1, 'quiet' in d || !!t.closest('.card')); }
  else if (d.wish) { e.preventDefault(); const on = store.toggle('wish', +d.wish); toast(on ? 'Đã lưu vào yêu thích' : 'Đã bỏ khỏi yêu thích', on ? { icon: 'heart', act: 'Xem', run: () => { location.href = 'yeu-thich.html'; } } : {}); }
  else if (d.cmp) { e.preventDefault(); if (store.toggle('cmp', +d.cmp, 4) === null) toast('Chỉ so sánh được tối đa 4 sản phẩm', { kind: 'bad' }); }
  else if (d.quick) quick(byId.get(+d.quick));
  else if ('cart' in d) cartDrawer();
  else if ('nav' in d) { e.preventDefault(); if (!$('dialog.nav-dw')) dialog(mobileNav(), 'drawer left nav-dw', 'Menu'); }
  else if ('share' in d) {
    const u = location.href;
    if (navigator.share && !hoverable.matches) navigator.share({ title: document.title, url: u }).catch(() => {});
    else navigator.clipboard?.writeText(u).then(() => toast('Đã sao chép liên kết', { icon: 'copy' }), () => toast('Không sao chép được liên kết', { kind: 'bad' }));
  }
});
/** Ảnh sản phẩm bay vào giỏ. */
function fly(from) {
  const im = $('img', from.closest('.card,[data-fly]') || from), to = $('[data-cart]');
  if (!im || !to.offsetParent || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const a = im.getBoundingClientRect(), b = to.getBoundingClientRect(), g = im.cloneNode();
  g.className = 'flying';
  Object.assign(g.style, { left: a.left + 'px', top: a.top + 'px', width: a.width + 'px', height: a.height + 'px' });
  document.body.append(g);
  g.animate([{ transform: 'none', opacity: 0.9 }, { transform: `translate(${b.left + b.width / 2 - a.left - a.width / 2}px,${b.top + b.height / 2 - a.top - a.height / 2}px) scale(.08)`, opacity: 0.4 }], { duration: 620, easing: 'cubic-bezier(.5,-.1,.3,1)' }).onfinish = () => g.remove();
}

/* ---------- Xem nhanh ---------- */
function quick(p) {
  const d = dialog('<div class="in"></div>', 'modal quick', 'Xem nhanh ' + p.n);
  const draw = v => {
    d.firstChild.innerHTML = `<button class="ib x" type="button" data-close aria-label="Đóng">${icon('x')}</button><div class="qk" data-fly><div class="qk-im"><img src="${img(v)}" alt="${esc(v.n)}">${v.im.length > 1 ? `<div class="qk-th">${v.im.map((h, i) => `<button type="button" class="${i ? '' : 'on'}" data-i="${i}" aria-label="Ảnh ${i + 1}"><img src="${img(v, i, 1)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="qk-b"><span class="card-br">${v.b}</span><h2>${esc(v.n)}</h2><div class="meta">${stock(v)}${v.sku ? `<span>Mã: ${esc(v.sku)}</span>` : ''}</div><div class="price big">${price(v)}${off(v) ? `<span class="sale in">-${off(v)}%</span>` : ''}</div>${variantBtns(v)}<ul class="hl"></ul><div class="buy">${v.st ? `${stepper(1, store.maxQty(v.id))}<button type="button" class="btn pri lg" data-qadd>${icon('shopping-cart')} Thêm vào giỏ</button>` : ''}</div><a class="more" href="${url(v)}">Xem chi tiết sản phẩm ${icon('arrow-right')}</a></div></div>`;
    detail(v.id).then(x => { const u = $('.hl', d); if (u) u.innerHTML = x.hl.slice(0, 4).map(t => `<li>${icon('check')}${esc(t)}</li>`).join(''); });
  };
  draw(p);
  let cur = p;
  d.addEventListener('click', e => {
    const v = e.target.closest('[data-var]'), th = e.target.closest('.qk-th button');
    if (v) { e.preventDefault(); draw(cur = byId.get(+v.dataset.var)); }
    else if (th) { $('.qk-im>img', d).src = img(cur, +th.dataset.i); $$('.qk-th button', d).forEach(b => b.classList.toggle('on', b === th)); }
    else if (e.target.closest('[data-qadd]')) { const q = +$('.step input', d).value; d.bye(); setTimeout(() => addToCart(cur.id, q), 230); }
  });
}
export const detail = id => fetch(`data/p/${id}.json`).then(r => r.json()).catch(() => ({ specs: [], hl: [], desc: '' }));
export const variantBtns = p => {
  const vs = variantsOf(p);
  return vs.length > 1 ? `<div class="vars"><div>${p.vn}: <b>${p.vl}</b></div><div>${vs.map(v => `<a href="${url(v)}" data-var="${v.id}" class="${v.id === p.id ? 'on' : ''}${v.st ? '' : ' off'}"${v.id === p.id ? ' aria-current="true"' : ''}>${p.vn === 'Màu sắc' ? `<img src="${img(v, 0, 1)}" alt="" width="36" height="36">` : ''}<span>${v.vl}<small>${vnd(v.p)}</small></span></a>`).join('')}</div></div>` : '';
};

/* ---------- Số đếm, thanh so sánh, tài khoản ---------- */
function sync() {
  const s = store.get(), n = { cart: store.totals().count, wish: s.wish.length, cmp: s.cmp.length };
  $$('[data-n]').forEach(e => {
    const v = n[e.dataset.n];
    if (e.textContent !== String(v) && !e.hidden) e.animate([{ transform: 'scale(1.5)' }, { transform: 'none' }], 250);
    e.textContent = v > 99 ? '99+' : v; e.hidden = !v;
  });
  $$('[data-wish]').forEach(e => e.classList.toggle('on', s.wish.includes(+e.dataset.wish)));
  $$('[data-cmp]').forEach(e => e.classList.toggle('on', s.cmp.includes(+e.dataset.cmp)));
  $$('[data-username]').forEach(e => { e.textContent = s.user ? s.user.name.split(' ').pop() : 'Tài khoản'; });
  $$('[data-userdd]').forEach(e => { e.innerHTML = (s.user ? `<p>Xin chào, <b>${esc(s.user.name)}</b></p>` : `<a class="btn pri w" href="tai-khoan.html">Đăng nhập</a>`) + `<a href="tai-khoan.html#don-hang">${icon('package')} Đơn hàng của tôi</a><a href="yeu-thich.html">${icon('heart')} Sản phẩm yêu thích</a><a href="tra-cuu.html#bao-hanh">${icon('shield-check')} Tra cứu bảo hành</a>${s.user ? `<button type="button" data-logout>${icon('log-out')} Đăng xuất</button>` : ''}`; });
  let bar = $('#cmpbar');
  if (!s.cmp.length || !['index', 'danh-muc', 'san-pham', 'yeu-thich'].includes(document.body.dataset.page)) return bar?.remove();
  if (!bar) { bar = document.createElement('div'); bar.id = 'cmpbar'; document.body.append(bar); }
  bar.innerHTML = `<div class="wrap"><div class="cb-l">${[0, 1, 2, 3].map(i => { const p = byId.get(s.cmp[i]); return p ? `<div class="cb-i"><img src="${img(p, 0, 1)}" alt="${esc(p.n)}"><button type="button" data-cmp="${p.id}" class="cb-x" aria-label="Bỏ ${esc(p.n)}">${icon('x')}</button></div>` : `<div class="cb-i none">${icon('plus')}</div>`; }).join('')}</div><a class="btn pri${s.cmp.length < 2 ? ' dis' : ''}" href="so-sanh.html">So sánh (${s.cmp.length})</a><button type="button" class="lnk" data-cmpclear>Xoá hết</button></div>`;
}
document.addEventListener('click', e => {
  if (e.target.closest('[data-cmpclear]')) store.set('cmp', []);
  if (e.target.closest('[data-logout]')) { store.set('user', null); toast('Đã đăng xuất'); }
  if (e.target.closest('#cmpbar .dis')) { e.preventDefault(); toast('Chọn thêm ít nhất 1 sản phẩm để so sánh', { kind: 'bad' }); }
});

/* ---------- Tìm kiếm gợi ý ---------- */
function initSearch() {
  const f = $('#search'), i = $('input', f), sg = $('#sg'), x = $('.s-x', f);
  let cur = -1;
  const mark = t => {
    const n = fold(t), hit = fold(i.value).split(/\s+/).filter(w => w.length > 1).map(w => [n.indexOf(w), w.length]).filter(r => r[0] >= 0).sort((a, b) => a[0] - b[0]);
    if (n.length !== t.length) return esc(t);
    let out = '', k = 0;
    for (const [a, l] of hit) { if (a < k) continue; out += esc(t.slice(k, a)) + '<mark>' + esc(t.slice(a, a + l)) + '</mark>'; k = a + l; }
    return out + esc(t.slice(k));
  };
  const show = () => {
    const q = i.value.trim(), w = store.get().words;
    x.hidden = !q; cur = -1; i.removeAttribute('aria-activedescendant');
    if (!q) sg.innerHTML = `${w.length ? `<h4>Tìm gần đây <button type="button" data-clr>Xoá</button></h4><div class="chips">${w.map(t => `<a class="chip" href="danh-muc.html?q=${encodeURIComponent(t)}">${icon('clock')}${esc(t)}</a>`).join('')}</div>` : ''}<h4>Gợi ý cho bạn</h4><div class="chips">${['Loa Edifier', 'Hub Type C', 'Router Wi-Fi 6', 'Chuột Logitech', 'Màn hình 144Hz', 'Kaspersky'].map(t => `<a class="chip" href="danh-muc.html?q=${encodeURIComponent(t)}">${t}</a>`).join('')}</div>`;
    else {
      const r = search(q), cs = [...new Map(r.map(p => [p.c + p.s, p])).values()].slice(0, 3);
      sg.innerHTML = r.length ? `${cs.length ? `<h4>Danh mục</h4>${cs.map(p => `<a class="sg-c" href="${catUrl(p.c, p.s)}">${icon(catOf(p.c).ic)}<span>${catOf(p.c).subs[p.s]}</span><small>${catOf(p.c).n}</small></a>`).join('')}` : ''}<h4>Sản phẩm</h4>${r.slice(0, 5).map(p => `<a class="sg-p" href="${url(p)}"><img src="${img(p, 0, 1)}" alt="" width="52" height="52"><span>${mark(p.n)}</span><span class="price"><b>${vnd(p.p)}</b>${p.o ? `<s>${vnd(p.o)}</s>` : ''}</span></a>`).join('')}<button class="sg-all" type="submit">Xem tất cả ${r.length} kết quả ${icon('arrow-right')}</button>` : `<div class="sg-0">Không tìm thấy sản phẩm cho “<b>${esc(q)}</b>”.<br>Thử từ khoá ngắn hơn, không cần gõ dấu.</div>`;
    }
    $$('a,.sg-all', sg).forEach((a, n) => { a.id = 'sg' + n; });
    sg.hidden = false; f.classList.add('open'); i.setAttribute('aria-expanded', 'true');
  };
  const hide = () => { sg.hidden = true; f.classList.remove('open'); i.setAttribute('aria-expanded', 'false'); };
  i.value = params().get('q') || ''; x.hidden = !i.value;
  i.addEventListener('focus', show); i.addEventListener('input', show);
  x.onclick = () => { i.value = ''; i.focus(); show(); };
  i.addEventListener('keydown', e => {
    const a = $$('a,.sg-all', sg);
    if (e.key === 'Escape') { hide(); i.blur(); }
    else if ((e.key === 'ArrowDown' || e.key === 'ArrowUp') && a.length && !sg.hidden) {
      e.preventDefault();
      cur = (cur + (e.key === 'ArrowDown' ? 1 : -1) + a.length) % a.length;
      a.forEach((n, k) => n.classList.toggle('cur', k === cur));
      i.setAttribute('aria-activedescendant', a[cur].id); a[cur].scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter' && cur >= 0 && a[cur]) { e.preventDefault(); a[cur].click(); }
  });
  f.addEventListener('submit', e => { const q = i.value.trim(); if (!q) { e.preventDefault(); i.focus(); } else store.word(q); });
  sg.addEventListener('click', e => { if (e.target.closest('[data-clr]')) { store.set('words', []); i.focus(); show(); } });
  document.addEventListener('pointerdown', e => { if (!f.contains(e.target)) hide(); });
  f.addEventListener('focusout', e => { if (e.relatedTarget && !f.contains(e.relatedTarget)) hide(); });
  addEventListener('keydown', e => { if (e.key === '/' && !e.target.closest('input,textarea,select,dialog')) { e.preventDefault(); i.focus(); } });
}

/* ---------- Mega menu: mở khi rê chuột, có độ trễ để không nhấp nháy ---------- */
function initMega() {
  const b = $('#catBtn'), m = $('#mega'), bg = $('#megaBg');
  let t;
  const open = () => { clearTimeout(t); if (!m.hidden) return; m.hidden = false; bg.classList.add('on'); b.setAttribute('aria-expanded', 'true'); };
  const close = () => { clearTimeout(t); m.hidden = true; bg.classList.remove('on'); b.setAttribute('aria-expanded', 'false'); };
  const later = () => { clearTimeout(t); t = setTimeout(close, 220); };
  const pick = k => { $$('[data-cat]', m).forEach(a => a.classList.toggle('on', a.dataset.cat === k)); $$('[data-panel]', m).forEach(p => p.classList.toggle('on', p.dataset.panel === k)); };
  b.addEventListener('click', () => (m.hidden ? open() : hoverable.matches && b.matches(':hover') && performance.now() - opened < 500 ? null : close()));
  let opened = 0;
  b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => { opened = performance.now(); open(); }, 90); } });
  b.addEventListener('pointerleave', later); m.addEventListener('pointerleave', later); m.addEventListener('pointerenter', () => clearTimeout(t));
  bg.addEventListener('click', close);
  let pt;
  $$('[data-cat]', m).forEach(a => {
    a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(pt); pt = setTimeout(() => pick(a.dataset.cat), 70); } });
    a.addEventListener('focus', () => pick(a.dataset.cat));
    a.addEventListener('click', e => { if (!hoverable.matches && !a.classList.contains('on')) { e.preventDefault(); pick(a.dataset.cat); } });
  });
  addEventListener('keydown', e => { if (e.key === 'Escape' && !m.hidden) { close(); b.focus(); } });
  return { open, pick };
}

/* ---------- Băng trượt sản phẩm: cuộn, nút, kéo chuột ---------- */
export function initRails(root = document) {
  $$('.rail-w', root).forEach(w => {
    if (w.dataset.ok) return;
    w.dataset.ok = 1;
    const r = $('.rail', w), [p, n] = $$('.rb', w);
    const upd = () => { p.disabled = r.scrollLeft < 4; n.disabled = r.scrollLeft > r.scrollWidth - r.clientWidth - 4; w.classList.toggle('nob', r.scrollWidth <= r.clientWidth + 4); };
    p.onclick = () => r.scrollBy({ left: -r.clientWidth * 0.85, behavior: 'smooth' });
    n.onclick = () => r.scrollBy({ left: r.clientWidth * 0.85, behavior: 'smooth' });
    r.addEventListener('scroll', upd, { passive: true }); new ResizeObserver(upd).observe(r); upd();
    let x0 = null, s0, moved;
    r.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0) { x0 = e.clientX; s0 = r.scrollLeft; moved = false; } });
    addEventListener('pointermove', e => { if (x0 === null) return; if (Math.abs(e.clientX - x0) > 6) { moved = true; r.classList.add('drag'); } if (moved) r.scrollLeft = s0 - (e.clientX - x0); });
    addEventListener('pointerup', () => { if (x0 === null) return; x0 = null; setTimeout(() => r.classList.remove('drag'), 0); });
    r.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    r.addEventListener('dragstart', e => e.preventDefault());
  });
}
export function reveal(root = document) {
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' });
  $$('.sec', root).forEach(s => { if (s.getBoundingClientRect().top > innerHeight) { s.classList.add('rv'); io.observe(s); } });
}

/* ---------- Biểu mẫu ---------- */
export const RULES = {
  name: v => (v.trim().length < 2 ? 'Vui lòng nhập họ tên' : ''),
  phone: v => (/^0\d{9}$/.test(v.replace(/[\s.-]/g, '')) ? '' : 'Số điện thoại gồm 10 số, bắt đầu bằng 0'),
  email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Email chưa đúng, ví dụ: ten@email.com'),
  emailOpt: v => (v.trim() ? RULES.email(v) : ''),
  need: v => (v.trim() ? '' : 'Vui lòng nhập thông tin này'),
  tax: v => (/^\d{10}(-\d{3})?$/.test(v.trim()) ? '' : 'Mã số thuế gồm 10 số, hoặc 10 số-3 số'),
};
export const field = (name, label, rule, o = {}) => `<label class="fi${o.full ? ' full' : ''}"><span>${label}${/Opt$/.test(rule) || !rule ? ' <em>(không bắt buộc)</em>' : ''}</span>${o.area ? `<textarea name="${name}" rows="3" data-rule="${rule}" placeholder="${o.ph || ''}">${esc(o.v || '')}</textarea>` : o.opts ? `<select name="${name}" data-rule="${rule}"><option value="">${o.ph || 'Chọn'}</option>${o.opts.map(x => `<option${x === o.v ? ' selected' : ''}>${x}</option>`).join('')}</select>` : `<input name="${name}" type="${o.type || 'text'}" data-rule="${rule}" placeholder="${o.ph || ''}" value="${esc(o.v || '')}" autocomplete="${o.ac || 'off'}"${o.mode ? ` inputmode="${o.mode}"` : ''}>`}<small class="err" hidden></small></label>`;
const check = el => {
  const m = el.closest('[hidden]') ? '' : RULES[el.dataset.rule]?.(el.value) || '', b = el.closest('.fi');
  b.classList.toggle('bad', !!m); b.classList.toggle('good', !m && !!el.value);
  el.setAttribute('aria-invalid', !!m);
  const s = $('.err', b); s.textContent = m; s.hidden = !m;
  return !m;
};
export function bindForm(f, done) {
  f.noValidate = true;
  f.addEventListener('focusout', e => { if (e.target.dataset?.rule && e.target.value) check(e.target); });
  f.addEventListener('input', e => { if (e.target.closest?.('.fi.bad')) check(e.target); });
  f.addEventListener('submit', async e => {
    e.preventDefault();
    const bad = $$('[data-rule]', f).filter(x => !check(x));
    if (bad.length) { bad[0].focus({ preventScroll: true }); bad[0].scrollIntoView({ block: 'center', behavior: 'smooth' }); return; }
    const b = e.submitter || $('[type=submit]', f);
    b.disabled = true; b.classList.add('busy');
    await new Promise(r => setTimeout(r, 700));
    b.disabled = false; b.classList.remove('busy');
    done(Object.fromEntries(new FormData(f)), f);
  });
}

/* ---------- Khởi động ---------- */
export function boot() {
  initSearch();
  const mega = initMega();
  sync();
  store.on(sync);
  initRails(); reveal();
  const page = document.body.dataset.page;
  $(`.tabs-m [data-tab="${page}"]`)?.setAttribute('aria-current', 'page');
  /* header thu gọn khi cuộn xuống, hiện lại khi cuộn lên */
  let y0 = scrollY, hd = $('#hd');
  addEventListener('scroll', () => {
    const y = scrollY;
    hd.classList.toggle('stuck', y > 60);
    if (Math.abs(y - y0) > 8) { hd.classList.toggle('slim', y > 220 && y > y0); y0 = y; }
    $('.fab').classList.toggle('up', y > 700);
  }, { passive: true });
  $('.fab-top').onclick = () => scrollTo({ top: 0, behavior: 'smooth' });
  const fc = $('.fab-c'), fb = $('.fab-b');
  fb.onclick = () => fb.setAttribute('aria-expanded', fc.classList.toggle('on'));
  document.addEventListener('click', e => { if (!fc.contains(e.target)) { fc.classList.remove('on'); fb.setAttribute('aria-expanded', 'false'); } });
  /* footer dạng gập trên di động */
  const mq = matchMedia('(max-width:767px)'), fold2 = () => $$('.ft details').forEach(d => { d.open = !mq.matches; });
  fold2(); mq.addEventListener('change', fold2);
  $$('.ft summary').forEach(s => s.addEventListener('click', e => { if (!mq.matches) e.preventDefault(); }));
  $$('[data-newsletter]').forEach(f => f.addEventListener('submit', e => {
    e.preventDefault();
    const m = RULES.email(f.email.value), s = $('.err', f);
    s.textContent = m; s.hidden = !m;
    if (!m) { f.reset(); toast('Cảm ơn bạn đã đăng ký nhận tin'); }
  }));
  document.addEventListener('error', e => { if (e.target.tagName === 'IMG') e.target.classList.add('broken'); }, true);
  return { mega };
}
