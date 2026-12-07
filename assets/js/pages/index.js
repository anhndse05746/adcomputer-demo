import { icon } from '../icons.js';
import { CATS, LISTED, BRANDS, byId, deals, vnd, off, esc, img, url, catUrl, brandUrl } from '../catalog.js';
import { store } from '../store.js';
import { $, $$, main, boot, card, rail, railBox, initRails, reveal } from '../ui.js';
import { GUIDES } from '../guides.js';
import { megaPanel } from '../layout.js';

const SLIDES = [
  { id: 76419, c: 's1', k: 'Edifier chính hãng', t: 'Âm thanh phòng thu ngay trên bàn làm việc', d: 'Loa kiểm âm MR4 MKII, Bluetooth 6.0, hỗ trợ LDAC.', b: 'Mua MR4 MKII', h: url(byId.get(76419)), h2: catUrl('am-thanh', 'loa'), b2: 'Xem loa Edifier' },
  { id: 73615, c: 's2', k: 'Cudy Wi-Fi 7', t: 'Nâng cấp Wi-Fi cho cả nhà', d: 'Router WR6500H băng tần kép, cổng 2.5G, sẵn hàng.', b: 'Xem WR6500H', h: url(byId.get(73615)), h2: catUrl('mang', 'router'), b2: 'Tất cả router' },
  { id: 76382, c: 's3', k: 'Ugreen', t: 'Một cổng USB-C, đủ mọi kết nối', d: 'Hub, docking và cáp Ugreen cho laptop, MacBook.', b: 'Chọn hub', h: catUrl('hub', 'hub'), h2: brandUrl('Ugreen'), b2: 'Cửa hàng Ugreen' },
  { id: 34781, c: 's4', k: 'Logitech G', t: 'Phản xạ nhanh hơn một nhịp', d: 'Chuột gaming G502, G102, G Pro X Superlight.', b: 'Xem chuột gaming', h: catUrl('chuot-phim', 'chuot'), h2: brandUrl('Logitech'), b2: 'Tất cả Logitech' },
];
const TABS = [['am-thanh', 'Loa & Tai nghe'], ['hub', 'Hub & Chuyển đổi'], ['mang', 'Thiết bị mạng'], ['chuot-phim', 'Chuột & Bàn phím'], ['man-hinh', 'Màn hình']];
const pick = (c, n) => LISTED.filter(p => p.c === c && p.st).slice(0, n);

main().innerHTML = `
<h1 class="vh">ADComputer, phụ kiện và thiết bị công nghệ chính hãng</h1>
<section class="hero wrap">
  <div class="side" id="side"><ul>${CATS.map(c => `<li><a href="${catUrl(c.k)}" data-side="${c.k}">${icon(c.ic)}<span>${c.n}</span>${icon('chevron-right')}</a></li>`).join('')}</ul><div class="side-fly">${CATS.map(c => megaPanel(c, 1)).join('')}</div></div>
  <div class="slider" id="slider" role="region" aria-roledescription="carousel" aria-label="Nổi bật"><div class="slides">${SLIDES.map((s, i) => `<div class="slide ${s.c}" role="group" aria-label="${i + 1} trên ${SLIDES.length}"><div><span class="kick">${s.k}</span><h2>${s.t}</h2><p>${s.d}</p><div class="cta"><a class="btn pri lg" href="${s.h}">${s.b}</a><a class="btn lg ghost" href="${s.h2}">${s.b2}</a></div></div><img src="${img(byId.get(s.id))}" alt="" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}></div>`).join('')}</div>
    <button class="rb prev" type="button" aria-label="Trước">${icon('chevron-left')}</button><button class="rb next" type="button" aria-label="Sau">${icon('chevron-right')}</button><div class="dots">${SLIDES.map((_, i) => `<button type="button" aria-label="Tới ảnh ${i + 1}"></button>`).join('')}</div></div>
  <div class="promos"><a class="promo p1" href="phan-mem.html"><span class="kick">Bản quyền</span><b>Kaspersky, Bkav, Microsoft 365</b><span class="more">Chọn gói ${icon('arrow-right')}</span><img src="${img(byId.get(51443), 0, 1)}" alt=""></a><a class="promo p2" href="goc-lam-viec.html"><span class="kick">Công cụ mới</span><b>Tự phối góc làm việc</b><span class="more">Bắt đầu ${icon('arrow-right')}</span><img src="${img(byId.get(73462), 0, 1)}" alt=""></a></div>
</section>
<section class="trust wrap">${[['badge-check', 'Hàng chính hãng', 'Ugreen, Edifier, Logitech, MSI'], ['refresh-cw', 'Lỗi kỹ thuật: đổi hoặc hoàn 100%', 'Theo chính sách đổi trả', 'chinh-sach.html?p=doi-tra'], ['store', '2 showroom', 'Hà Nội và TP. Hồ Chí Minh', 'showroom.html'], ['receipt', 'Xuất hoá đơn VAT', 'Báo giá cho doanh nghiệp', 'doanh-nghiep.html']].map(([i, a, b, h]) => `<${h ? `a href="${h}"` : 'div'}>${icon(i)}<span><b>${a}</b><small>${b}</small></span></${h ? 'a' : 'div'}>`).join('')}</section>

<section class="sec wrap"><div class="deal"><div class="deal-h"><h2>${icon('flame')} Deal hôm nay</h2><div class="cd" id="cd" role="timer" aria-label="Thời gian còn lại trong ngày"></div><a class="more" href="danh-muc.html?giam=1">Xem tất cả ${icon('arrow-right')}</a></div>${railBox(deals().slice(0, 14))}</div></section>

<section class="sec wrap"><div class="sec-h"><h2>Mua theo danh mục</h2></div><div class="cats">${CATS.map(c => `<a href="${catUrl(c.k)}"><span><img src="${img(byId.get(c.cover), 0, 1)}" alt="" loading="lazy" width="120" height="120"></span><b>${c.n}</b><small>${LISTED.filter(p => p.c === c.k).length} sản phẩm</small></a>`).join('')}</div></section>

<section class="sec wrap"><div class="sec-h"><h2>Sản phẩm nổi bật</h2><div class="tabs" role="tablist" id="tabs">${TABS.map(([k, n], i) => `<button type="button" role="tab" aria-selected="${!i}" data-t="${k}">${n}</button>`).join('')}</div></div><div class="grid g5" id="tabp" role="tabpanel">${pick('am-thanh', 10).map(card).join('')}</div><div class="cen"><a class="btn" id="tabm" href="${catUrl('am-thanh')}">Xem tất cả Loa & Tai nghe</a></div></section>

<section class="sec wrap duo"><a class="bn b1" href="goc-lam-viec.html"><div><span class="kick">Góc làm việc</span><h2>Phối màn hình, loa, chuột theo ngân sách</h2><span class="btn lime">Phối ngay</span></div><div class="bn-im">${[73462, 76419, 34633].map(i => `<img src="${img(byId.get(i), 0, 1)}" alt="" loading="lazy">`).join('')}</div></a><a class="bn b2" href="doanh-nghiep.html"><div><span class="kick">Doanh nghiệp</span><h2>Báo giá số lượng, xuất hoá đơn VAT</h2><span class="btn">Yêu cầu báo giá</span></div></a></section>

${[['mang', 'Wi-Fi & thiết bị mạng', 73606, 'n1', 'Phủ sóng ổn định, từ căn hộ tới văn phòng'], ['cap', 'Cáp & kết nối', 76315, 'n2', 'HDMI, DisplayPort, cáp mạng đủ độ dài']].map(([k, t, id, cls, d]) => `<section class="sec wrap"><div class="sec-h"><h2>${t}</h2><a class="more" href="${catUrl(k)}">Xem tất cả ${icon('arrow-right')}</a></div><div class="split"><a class="sp-b ${cls}" href="${catUrl(k)}"><b>${d}</b><span class="more">Khám phá ${icon('arrow-right')}</span><img src="${img(byId.get(id))}" alt="" loading="lazy"></a><div class="grid g4">${pick(k, 8).map(card).join('')}</div></div></section>`).join('')}

<section class="sec wrap"><div class="sec-h"><h2>Thương hiệu</h2></div><div class="brands">${BRANDS.slice(0, 12).map(([b, n]) => `<a href="${brandUrl(b)}"><b>${b}</b><small>${n} sản phẩm</small></a>`).join('')}</div></section>

<section class="sec wrap"><div class="sec-h"><h2>Cẩm nang mua sắm</h2><a class="more" href="cam-nang.html">Tất cả bài viết ${icon('arrow-right')}</a></div><div class="posts">${GUIDES.slice(0, 4).map(g => `<a href="bai-viet.html?b=${g.k}"><span class="po-im ${g.c}"><img src="${img(byId.get(g.im))}" alt="" loading="lazy"></span><small>${g.tag} · ${g.min} phút đọc</small><b>${g.t}</b></a>`).join('')}</div></section>
${rail('seen', 'Bạn vừa xem', store.get().seen.map(i => byId.get(i)))}`;

boot();

/* ---------- Băng ảnh lớn ---------- */
{
  const box = $('#slider'), tr = $('.slides', box), dots = $$('.dots button', box), n = SLIDES.length;
  let i = 0, t, x0 = null, dx = 0, moved = false;
  const still = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const go = k => { i = (k + n) % n; tr.style.transform = `translateX(${-100 * i}%)`; dots.forEach((d, j) => { d.classList.toggle('on', j === i); d.toggleAttribute('aria-current', j === i); }); $$('.slide', tr).forEach((s, j) => { s.classList.toggle('on', j === i); s.inert = j !== i; }); };
  const play = () => { clearInterval(t); if (!still) t = setInterval(() => go(i + 1), 5500); };
  const stop = () => clearInterval(t);
  $('.prev', box).onclick = () => go(i - 1); $('.next', box).onclick = () => go(i + 1);
  dots.forEach((d, j) => { d.onclick = () => go(j); });
  box.addEventListener('pointerenter', stop); box.addEventListener('pointerleave', play); box.addEventListener('focusin', stop); box.addEventListener('focusout', play);
  tr.addEventListener('pointerdown', e => { x0 = e.clientX; dx = 0; moved = false; });
  addEventListener('pointermove', e => { if (x0 === null) return; dx = e.clientX - x0; if (Math.abs(dx) > 6) { moved = true; tr.style.transition = 'none'; tr.style.transform = `translateX(calc(${-100 * i}% + ${dx}px))`; } });
  const end = () => { if (x0 === null) return; x0 = null; tr.style.transition = ''; go(Math.abs(dx) > 60 ? i - Math.sign(dx) : i); dx = 0; };
  addEventListener('pointerup', end); addEventListener('pointercancel', end);
  tr.addEventListener('click', e => { if (moved) { e.preventDefault(); moved = false; } }, true);
  tr.addEventListener('dragstart', e => e.preventDefault());
  document.addEventListener('visibilitychange', () => (document.hidden ? stop() : play()));
  go(0); play();
}
/* ---------- Danh mục bên trái: rê chuột mở bảng con ---------- */
{
  const s = $('#side'); let t;
  const set = k => { s.classList.toggle('open', !!k); $$('[data-side]', s).forEach(a => a.classList.toggle('on', a.dataset.side === k)); $$('[data-panel]', s).forEach(p => p.classList.toggle('on', p.dataset.panel === k)); };
  $$('[data-side]', s).forEach(a => { a.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') { clearTimeout(t); t = setTimeout(() => set(a.dataset.side), 80); } }); });
  s.addEventListener('pointerleave', () => { clearTimeout(t); t = setTimeout(() => set(null), 160); });
  s.addEventListener('pointerenter', () => clearTimeout(t));
}
/* ---------- Đếm ngược tới hết ngày ---------- */
{
  const el = $('#cd');
  const tick = () => { const now = new Date(), end = new Date(now); end.setHours(24, 0, 0, 0); const s = Math.floor((end - now) / 1000); el.innerHTML = [s / 3600, (s / 60) % 60, s % 60].map(v => `<b>${String(Math.floor(v)).padStart(2, '0')}</b>`).join('<i>:</i>'); };
  tick(); setInterval(tick, 1000);
}
/* ---------- Tab sản phẩm ---------- */
$('#tabs').addEventListener('click', e => {
  const b = e.target.closest('[data-t]');
  if (!b) return;
  $$('#tabs button').forEach(x => x.setAttribute('aria-selected', x === b));
  b.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  const p = $('#tabp');
  p.innerHTML = pick(b.dataset.t, 10).map(card).join('');
  p.animate([{ opacity: 0, transform: 'translateY(8px)' }, { opacity: 1, transform: 'none' }], 260);
  $('#tabm').href = catUrl(b.dataset.t); $('#tabm').textContent = 'Xem tất cả ' + b.textContent;
});
