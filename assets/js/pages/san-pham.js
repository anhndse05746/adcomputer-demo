import { icon } from '../icons.js';
import { byId, catOf, pairs, similar, vnd, off, esc, img, url, catUrl, brandUrl } from '../catalog.js';
import { store } from '../store.js';
import { CONTACT, tel } from '../layout.js';
import { $, $$, main, params, boot, rail, crumbs, empty, stock, price, stepper, variantBtns, detail, dialog, toast, addToCart, initRails, bindForm, field } from '../ui.js';

const id = +(params().get('sp') || '').match(/\d+$/)?.[0], p = byId.get(id);
if (!p) { main().innerHTML = `<div class="wrap">${empty('package', 'Không tìm thấy sản phẩm', 'Sản phẩm có thể đã ngừng bán hoặc đường dẫn chưa đúng.')}</div>`; boot(); }
else show();

async function show() {
  const c = catOf(p.c), x = await detail(p.id), n = p.im.length, kit = p.st ? [p, ...pairs(p).filter(q => q.st)] : [];
  document.title = `${p.n} | ADComputer`;
  const stars = k => Array.from({ length: 5 }, (_, i) => icon('star', i < k ? 'f' : '')).join('');
  const reviews = () => { const r = store.get().reviews[p.id] || []; return r.length ? `<ul class="rvs">${r.map(v => `<li><b>${esc(v.name)}</b><span class="stars">${stars(v.s)}</span><p>${esc(v.t)}</p><small>${new Date(v.at).toLocaleDateString('vi-VN')}</small></li>`).join('')}</ul>` : '<p class="mute">Chưa có đánh giá nào. Hãy là người đầu tiên chia sẻ trải nghiệm.</p>'; };
  main().innerHTML = `${crumbs([[c.n, catUrl(c.k)], [c.subs[p.s], catUrl(c.k, p.s)], [p.n]])}
  <div class="wrap pd" data-fly>
    <div class="gal${n > 1 ? '' : ' one'}"><div class="gal-m" id="gal">${p.im.map((_, i) => `<figure><img src="${img(p, i)}" alt="${i ? `${esc(p.n)}, ảnh ${i + 1}` : esc(p.n)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></figure>`).join('')}</div>${off(p) ? `<span class="sale">-${off(p)}%</span>` : ''}<button type="button" class="gal-z" data-zoom aria-label="Phóng to ảnh">${icon('zoom-in')}</button>${n > 1 ? `<span class="gal-c" aria-hidden="true">1/${n}</span><div class="gal-t">${p.im.map((_, i) => `<button type="button" data-i="${i}" class="${i ? '' : 'on'}" aria-label="Xem ảnh ${i + 1}"><img src="${img(p, i, 1)}" alt=""></button>`).join('')}</div>` : ''}</div>
    <div class="pd-b"><a class="card-br" href="${brandUrl(p.b)}">${p.b}</a><h1>${esc(p.n)}</h1>
      <div class="meta">${stock(p)}${p.sku ? `<span>Mã: ${esc(p.sku)}</span>` : ''}<a href="#danh-gia">${icon('star')} Viết đánh giá</a></div>
      <div class="pbox"><div class="price big">${price(p)}</div>${p.o ? `<small>Tiết kiệm <b>${vnd(p.o - p.p)}</b> so với giá niêm yết</small>` : ''}</div>
      ${variantBtns(p)}
      ${x.hl.length ? `<ul class="hl">${x.hl.map(t => `<li>${icon('check')}${esc(t)}</li>`).join('')}</ul>` : ''}
      ${p.st ? `<div class="buy" id="buy">${stepper(1, store.maxQty(p.id))}<button type="button" class="btn ol lg" data-atc>${icon('shopping-cart')} Thêm vào giỏ</button><button type="button" class="btn pri lg" data-now>Mua ngay</button></div>` : `<div class="buy" id="buy"><button type="button" class="btn pri lg" data-notify>${icon('mail')} Báo tôi khi có hàng</button><a class="btn ol lg" href="${tel(CONTACT.hotline)}">${icon('phone')} Hỏi hàng</a></div>`}
      <div class="pd-x"><button type="button" data-wish="${p.id}">${icon('heart')} Yêu thích</button><button type="button" data-cmp="${p.id}">${icon('scale')} So sánh</button><button type="button" data-share>${icon('share-2')} Chia sẻ</button></div>
    </div>
    <aside class="pd-s"><div class="bx"><h2>Yên tâm khi mua</h2><ul>${[['badge-check', 'Hàng chính hãng, có hoá đơn VAT'], ['refresh-cw', '<a href="chinh-sach.html?p=doi-tra">Lỗi kỹ thuật: đổi hoặc hoàn 100%</a>'], ['store', '<a href="showroom.html">Nhận tại showroom Hà Nội, TP.HCM</a>'], ['credit-card', 'COD hoặc chuyển khoản VietQR']].map(([i, t]) => `<li>${icon(i)}<span>${t}</span></li>`).join('')}</ul></div><div class="bx hlp"><h2>Cần tư vấn?</h2><a class="btn w" href="${CONTACT.zalo}" target="_blank" rel="noopener">${icon('message-circle')} Chat Zalo</a><a class="btn w" href="${tel(CONTACT.hotline)}">${icon('phone')} ${CONTACT.hotline}</a></div></aside>
  </div>
  ${kit.length > 1 ? `<section class="wrap sec"><div class="sec-h"><h2>Mua kèm tiện hơn</h2></div><div class="kit bx">${kit.map((q, i) => `${i ? `<span class="kp">${icon('plus')}</span>` : ''}<label class="kt"><input type="checkbox" data-kit="${q.id}" checked${i ? '' : ' disabled'}><i>${icon('check')}</i><img src="${img(q, 0, 1)}" alt="" width="110" height="110"><span>${i ? `<a href="${url(q)}">${esc(q.n)}</a>` : `<b>Đang xem:</b> ${esc(q.n)}`}</span><b>${vnd(q.p)}</b></label>`).join('')}<div class="ks"><small>Tổng <span id="kn"></span> sản phẩm</small><b id="kt"></b><button type="button" class="btn pri" data-kitadd>Thêm tất cả vào giỏ</button></div></div></section>` : ''}
  <div class="wrap pd-i"><nav class="pt" aria-label="Thông tin sản phẩm">${[['mo-ta', 'Mô tả'], ['thong-so', 'Thông số'], ['danh-gia', 'Đánh giá']].map(([k, t], i) => `<a href="#${k}" class="${i ? '' : 'on'}">${t}</a>`).join('')}</nav>
    <div class="pd-g"><section id="mo-ta" class="bx"><h2>Mô tả sản phẩm</h2><div class="rich" id="desc">${x.desc.length > 40 ? x.desc : `<p>${esc(p.n)}. Liên hệ <a href="${tel(CONTACT.hotline)}">${CONTACT.hotline}</a> để được tư vấn chi tiết về sản phẩm.</p>`}</div><button type="button" class="btn rich-m" hidden>Xem thêm ${icon('chevron-down')}</button></section>
    <section id="thong-so" class="bx"><h2>Thông số kỹ thuật</h2><table class="spec">${[...x.specs, ['Nhóm hàng', c.subs[p.s]], ...(p.sku && !x.specs.some(s => /mã sản phẩm/i.test(s[0])) ? [['Mã sản phẩm', p.sku]] : [])].map(([a, b]) => `<tr><th>${esc(a)}</th><td>${esc(b)}</td></tr>`).join('')}</table></section>
    <section id="danh-gia" class="bx full"><h2>Đánh giá</h2><div class="rv2"><div id="rvs">${reviews()}</div><form id="rvf"><h3>Viết đánh giá</h3><fieldset class="pick"><legend class="vh">Số sao</legend>${[5, 4, 3, 2, 1].map(i => `<input type="radio" name="s" id="s${i}" value="${i}"${i === 5 ? ' checked' : ''}><label for="s${i}" aria-label="${i} sao">${icon('star')}</label>`).join('')}</fieldset>${field('name', 'Tên của bạn', 'name', { v: store.get().user?.name })}${field('t', 'Nhận xét', 'need', { area: 1, ph: 'Bạn thích hoặc chưa hài lòng điều gì?' })}<button class="btn pri" type="submit">Gửi đánh giá</button></form></div></section></div></div>
  ${rail('sim', 'Sản phẩm tương tự', similar(p).slice(0, 12), catUrl(p.c, p.s))}${rail('seen', 'Bạn vừa xem', store.get().seen.filter(i => i !== p.id).map(i => byId.get(i)))}
  <div class="bb" id="bb" inert><div class="wrap"><img src="${img(p, 0, 1)}" alt="" width="48" height="48"><span class="bb-n">${esc(p.n)}</span><span class="price">${price(p)}</span>${p.st ? `<button type="button" class="btn ol" data-atc>${icon('shopping-cart')}<span>Thêm vào giỏ</span></button><button type="button" class="btn pri" data-now>Mua ngay</button>` : '<button type="button" class="btn pri" data-notify>Báo khi có hàng</button>'}</div></div>`;
  boot();
  store.see(p.id);

  /* ---------- Bộ ảnh: vuốt trên di động, rê chuột phóng to trên máy tính ---------- */
  const g = $('#gal'), th = $$('.gal-t button'), cnt = $('.gal-c');
  let cur = 0;
  const mark = i => { cur = i; th.forEach((b, k) => b.classList.toggle('on', k === i)); if (cnt) cnt.textContent = `${i + 1}/${n}`; const t = th[i]; if (t) t.parentElement.scrollTo({ left: t.offsetLeft - 80, top: t.offsetTop - 120, behavior: 'smooth' }); };
  const to = (i, b = 'smooth') => g.scrollTo({ left: g.clientWidth * i, behavior: b });
  g.addEventListener('scroll', () => { const i = Math.round(g.scrollLeft / g.clientWidth); if (i !== cur) mark(i); }, { passive: true });
  th.forEach((b, i) => { b.onclick = () => to(i); b.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { to(i, 'instant'); mark(i); } }); });
  $$('figure', g).forEach(fi => {
    const im = $('img', fi);
    fi.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r = fi.getBoundingClientRect(); im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; fi.classList.add('zm'); });
    fi.addEventListener('pointerleave', () => fi.classList.remove('zm'));
    fi.addEventListener('click', () => light(cur));
  });
  $('[data-zoom]').onclick = () => light(cur);
  function light(i) {
    const d = dialog(`<button class="ib x" type="button" data-close aria-label="Đóng">${icon('x')}</button><img src="${img(p, i)}" alt="${esc(p.n)}">${n > 1 ? `<button class="rb prev" type="button" aria-label="Ảnh trước">${icon('chevron-left')}</button><button class="rb next" type="button" aria-label="Ảnh sau">${icon('chevron-right')}</button><span class="gal-c">${i + 1}/${n}</span>` : ''}`, 'light', 'Ảnh sản phẩm');
    const set = k => { i = (k + n) % n; const im = $('img', d); im.src = img(p, i); im.animate([{ opacity: 0.2 }, { opacity: 1 }], 180); $('.gal-c', d).textContent = `${i + 1}/${n}`; };
    if (n < 2) return;
    $('.prev', d).onclick = () => set(i - 1); $('.next', d).onclick = () => set(i + 1);
    d.addEventListener('keydown', e => { if (e.key === 'ArrowLeft') set(i - 1); if (e.key === 'ArrowRight') set(i + 1); });
    let x0; d.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true }); d.addEventListener('touchend', e => { const v = e.changedTouches[0].clientX - x0; if (Math.abs(v) > 50) set(i - Math.sign(v)); });
  }

  /* ---------- Mua hàng ---------- */
  const qty = () => +($('#buy .step input')?.value || 1);
  main().addEventListener('click', e => {
    if (e.target.closest('[data-atc]')) addToCart(p.id, qty());
    else if (e.target.closest('[data-now]')) { if (store.get().cart.some(l => l.id === p.id) || addToCart(p.id, qty(), true)) location.href = 'thanh-toan.html'; }
    else if (e.target.closest('[data-notify]')) { const d = dialog(`<button class="ib x" type="button" data-close aria-label="Đóng">${icon('x')}</button><form><h2>Báo khi có hàng</h2><p class="mute">${esc(p.n)}</p>${field('phone', 'Số điện thoại', 'phone', { mode: 'tel' })}<button class="btn pri w lg" type="submit">Đăng ký</button></form>`, 'modal sm', 'Báo khi có hàng'); bindForm($('form', d), () => { d.bye(); toast('Đã ghi nhận. Chúng tôi sẽ báo bạn khi có hàng.'); }); }
    else if (e.target.closest('[data-kitadd]')) { const k = $$('[data-kit]:checked').map(i => +i.dataset.kit); const ok = k.filter(i => store.add(i)).length; toast(ok ? `Đã thêm ${ok} sản phẩm vào giỏ` : 'Giỏ hàng đã đủ số lượng còn lại', ok ? { act: 'Xem giỏ', run: () => $('[data-cart]').click() } : { kind: 'bad' }); }
  });
  const bb = $('#bb');
  new IntersectionObserver(([e]) => { const on = !e.isIntersecting && e.boundingClientRect.top < innerHeight; const show2 = on && e.boundingClientRect.bottom < 120; bb.classList.toggle('on', show2); bb.inert = !show2; document.body.classList.toggle('has-bb', show2); }, { threshold: 0, rootMargin: '-80px 0px 0px' }).observe($('#buy'));
  if ($('#kt')) { const sum = () => { const k = $$('[data-kit]:checked').map(i => byId.get(+i.dataset.kit)); $('#kt').textContent = vnd(k.reduce((a, q) => a + q.p, 0)); $('#kn').textContent = k.length; }; sum(); main().addEventListener('change', e => { if (e.target.dataset.kit) { e.target.closest('.kt').classList.toggle('off', !e.target.checked); sum(); } }); }

  /* ---------- Mô tả dài, tab theo vị trí cuộn, đánh giá ---------- */
  const de = $('#desc'), dm = $('.rich-m');
  if (de.scrollHeight > 520) { de.classList.add('cut'); dm.hidden = false; dm.onclick = () => { const cut = de.classList.toggle('cut'); dm.innerHTML = cut ? `Xem thêm ${icon('chevron-down')}` : 'Thu gọn'; if (cut) $('#mo-ta').scrollIntoView({ behavior: 'smooth' }); }; }
  const ss = ['mo-ta', 'thong-so', 'danh-gia'].map(k => $('#' + k));
  addEventListener('scroll', () => { const k = [...ss].filter(s => s.getBoundingClientRect().top < 220).sort((a, b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0] || ss[0]; $$('.pt a').forEach(a => a.classList.toggle('on', a.hash === '#' + k.id)); }, { passive: true });
  bindForm($('#rvf'), v => { const r = store.get().reviews; store.set('reviews', { ...r, [p.id]: [{ name: v.name, s: +v.s, t: v.t, at: Date.now() }, ...(r[p.id] || [])] }); $('#rvs').innerHTML = reviews(); $('#rvf').reset(); $$('#rvf .fi').forEach(i => i.classList.remove('good')); toast('Cảm ơn bạn đã đánh giá'); });
}
