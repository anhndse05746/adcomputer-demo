import { icon } from '../icons.js';
import { byId, esc, img } from '../catalog.js';
import { store } from '../store.js';
import { CONTACT, tel } from '../layout.js';
import { $, $$, main, boot, crumbs, field, bindForm } from '../ui.js';
import { orderFull, orderRow } from '../order-view.js';

const draw = () => {
  const w = location.hash === '#bao-hanh', o = store.get().orders;
  main().innerHTML = `${crumbs([['Tra cứu']])}<div class="wrap nar"><h1 class="h1">Tra cứu</h1><div class="tabs lg"><a role="tab" href="#don-hang" aria-selected="${!w}">${icon('package')} Đơn hàng</a><a role="tab" href="#bao-hanh" aria-selected="${w}">${icon('shield-check')} Bảo hành</a></div><div class="bx"><form class="lk">${w ? field('k', 'Số serial hoặc mã sản phẩm', 'need', { ph: 'Ví dụ: DEMO123' }) : field('k', 'Mã đơn hàng hoặc số điện thoại', 'need', { ph: 'Ví dụ: AD12345678' })}<button class="btn pri" type="submit">${icon('search')} Tra cứu</button></form><p class="mute sm">${w ? 'Bản demo: nhập <b>DEMO123</b> để xem kết quả mẫu.' : o.length ? `Đơn demo gần nhất của bạn: <button type="button" class="lnk" data-fill="${o[0].code}">${o[0].code}</button>` : 'Bản demo: hãy đặt thử một đơn, rồi nhập mã đơn vào đây.'}</p></div><div id="res" aria-live="polite"></div></div>`;
  bindForm($('.lk'), v => {
    const k = v.k.trim().toUpperCase(), n = k.replace(/\D/g, '');
    if (w) { const p = byId.get(76419); $('#res').innerHTML = k === 'DEMO123' ? `<div class="bx war"><img src="${img(p, 0, 1)}" alt="" width="110" height="110"><div><span class="tagx g">Còn bảo hành</span><h2>${esc(p.n)}</h2><dl><dt>Serial</dt><dd>DEMO123 (dữ liệu mẫu)</dd><dt>Ngày mua</dt><dd>01/10/2026</dd><dt>Hết hạn</dt><dd>01/10/2027</dd></dl><a class="btn" href="${tel(CONTACT.warranty)}">${icon('phone')} Gọi bảo hành ${CONTACT.warranty}</a></div></div>` : none('Không tìm thấy thông tin bảo hành', `Kiểm tra lại số serial, hoặc gọi ${CONTACT.warranty}.`); return; }
    const r = store.get().orders.filter(x => x.code === k.replace('#', '') || (n.length === 10 && x.phone === n));
    $('#res').innerHTML = r.length === 1 ? orderFull(r[0]) : r.length ? `<div class="bx">${r.map(orderRow).join('')}</div>` : none('Không tìm thấy đơn hàng', 'Kiểm tra lại mã đơn hoặc số điện thoại đặt hàng.');
  });
};
const none = (a, b) => `<div class="bx empty">${icon('search')}<h2>${a}</h2><p>${b}</p></div>`;
draw(); boot();
addEventListener('hashchange', draw);
main().addEventListener('click', e => { const b = e.target.closest('[data-fill]'); if (b) { $('.lk input').value = b.dataset.fill; $('.lk').requestSubmit(); } });
