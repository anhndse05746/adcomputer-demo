import { icon } from '../icons.js';
import { byId, vnd, esc, img } from '../catalog.js';
import { store } from '../store.js';
import { $, $$, main, boot, crumbs, empty, field, bindForm, dialog, toast } from '../ui.js';

const CITY = 'An Giang,Bắc Ninh,Cà Mau,Cao Bằng,Cần Thơ,Đà Nẵng,Đắk Lắk,Điện Biên,Đồng Nai,Đồng Tháp,Gia Lai,Hà Nội,Hà Tĩnh,Hải Phòng,Huế,Hưng Yên,Khánh Hòa,Lai Châu,Lạng Sơn,Lào Cai,Lâm Đồng,Nghệ An,Ninh Bình,Phú Thọ,Quảng Ngãi,Quảng Ninh,Quảng Trị,Sơn La,Tây Ninh,Thái Nguyên,Thanh Hóa,TP. Hồ Chí Minh,Tuyên Quang,Vĩnh Long'.split(',');
const opt = (n, v, t, d, ic, on) => `<label class="op"><input type="radio" name="${n}" value="${v}"${on ? ' checked' : ''}><i></i>${icon(ic)}<span><b>${t}</b><small>${d}</small></span></label>`;
const sumHtml = () => {
  const { cart, coupon } = store.get(), t = store.totals();
  return `<h2>Đơn hàng <small>${t.count} sản phẩm</small></h2><ul class="mini">${cart.map(l => { const p = byId.get(l.id); return `<li><span class="mi"><img src="${img(p, 0, 1)}" alt="" width="60" height="60"><em>${l.q}</em></span><span>${esc(p.n)}${p.vl ? `<small>${p.vl}</small>` : ''}</span><b>${vnd(p.p * l.q)}</b></li>`; }).join('')}</ul><a class="more" href="gio-hang.html">Sửa giỏ hàng</a><div class="cp"><input id="cpi" placeholder="Mã giảm giá (thử: ADNEW)" aria-label="Mã giảm giá" value="${esc(coupon)}"><button class="btn" type="button" data-cp>Áp dụng</button></div><div class="row"><span>Tạm tính</span><span>${vnd(t.sub)}</span></div>${t.cut ? `<div class="row ok"><span>Mã ${esc(coupon)}</span><span>-${vnd(t.cut)}</span></div>` : ''}<div class="row"><span>Phí giao hàng</span><span data-ship>Báo khi xác nhận</span></div><div class="row tot"><span>Tổng cộng</span><b>${vnd(t.total)}</b></div><button class="btn pri w lg" type="submit" form="cof">Đặt hàng</button><p class="mute sm">Đây là bản demo: hãy nhập thông tin thử. Đơn hàng không được gửi đi và không phát sinh thanh toán.</p>`;
};
const u = store.get().user || {};
if (!store.get().cart.length) main().innerHTML = `<div class="wrap">${empty('shopping-cart', 'Chưa có sản phẩm để thanh toán', 'Giỏ hàng của bạn đang trống.')}</div>`;
else main().innerHTML = `${crumbs([['Giỏ hàng', 'gio-hang.html'], ['Thanh toán']])}<div class="wrap"><h1 class="h1">Thanh toán</h1><div class="co"><form id="cof" class="cof">
<fieldset class="bx"><legend>1. Người nhận</legend><div class="fg2">${field('name', 'Họ và tên', 'name', { v: u.name, ac: 'name' })}${field('phone', 'Số điện thoại', 'phone', { v: u.phone, mode: 'tel', ac: 'tel' })}${field('email', 'Email', 'emailOpt', { v: u.email, type: 'email', ac: 'email', full: 1, ph: 'Để nhận xác nhận đơn hàng' })}</div></fieldset>
<fieldset class="bx"><legend>2. Cách nhận hàng</legend><div class="ops">${opt('ship', 'giao', 'Giao tận nơi', 'Nhân viên gọi báo phí và thời gian giao', 'truck', 1)}${opt('ship', 'shop', 'Nhận tại showroom', 'Miễn phí, giữ hàng cho bạn', 'store')}</div><div class="fg2" data-for="giao">${field('city', 'Tỉnh, thành phố', 'need', { opts: CITY, v: u.city })}${field('ward', 'Phường, xã', 'need', {})}${field('addr', 'Số nhà, tên đường', 'need', { v: u.addr, ac: 'street-address', full: 1 })}</div><div class="ops col" data-for="shop" hidden>${opt('room', 'Hà Nội', 'Showroom Hà Nội', 'Lô BT4-7 + BT4-10, KĐG Tứ Hiệp – Ngũ Hiệp, Thanh Trì', 'map-pin', 1)}${opt('room', 'TP. Hồ Chí Minh', 'Showroom TP. Hồ Chí Minh', '266/82/18 Tô Hiến Thành, P. Hòa Hưng', 'map-pin')}</div>${field('note', 'Ghi chú', '', { area: 1, full: 1, ph: 'Ví dụ: giao giờ hành chính' })}</fieldset>
<fieldset class="bx"><legend>3. Thanh toán</legend><div class="ops col">${opt('pay', 'COD', 'Thanh toán khi nhận hàng (COD)', 'Kiểm tra hàng rồi trả tiền', 'wallet', 1)}${opt('pay', 'VietQR', 'Chuyển khoản VietQR', 'Quét mã bằng ứng dụng ngân hàng', 'qr-code')}${opt('pay', 'Thẻ, ví điện tử', 'Thẻ hoặc ví điện tử', 'VISA, Mastercard, MoMo', 'credit-card')}</div></fieldset>
<fieldset class="bx"><legend class="vh">Hoá đơn</legend><label class="sw"><input type="checkbox" name="vat" id="vat"><i></i>Xuất hoá đơn VAT cho công ty</label><div class="fg2" id="vatf" hidden>${field('co', 'Tên công ty', 'need', { full: 1 })}${field('tax', 'Mã số thuế', 'tax')}${field('coaddr', 'Địa chỉ công ty', 'need')}</div></fieldset></form><aside class="bx sum" id="sum">${sumHtml()}</aside></div></div><div class="pay-m"><span><small>Tổng cộng</small><b data-total>${vnd(store.totals().total)}</b></span><button class="btn pri lg" type="submit" form="cof">Đặt hàng</button></div>`;
boot();
const f = $('#cof');
if (f) {
  const ship = () => { const v = f.ship.value; $$('[data-for]').forEach(e => { e.hidden = e.dataset.for !== v; }); $('[data-ship]').textContent = v === 'shop' ? 'Miễn phí' : 'Báo khi xác nhận'; };
  f.addEventListener('change', e => { if (e.target.name === 'ship') ship(); if (e.target.id === 'vat') $('#vatf').hidden = !e.target.checked; });
  ship();
  let placed = false;
  store.on(k => { if (placed || (k !== 'cart' && k !== 'all')) return; if (!store.get().cart.length) return location.reload(); $('#sum').innerHTML = sumHtml(); $('[data-total]').textContent = vnd(store.totals().total); ship(); });
  const apply = () => { const ok = store.coupon($('#cpi').value); toast(ok ? 'Đã cập nhật mã giảm giá' : 'Mã giảm giá không đúng', ok ? {} : { kind: 'bad' }); };
  $('#sum').addEventListener('click', e => { if (e.target.closest('[data-cp]')) apply(); });
  $('#sum').addEventListener('keydown', e => { if (e.target.id === 'cpi' && e.key === 'Enter') { e.preventDefault(); apply(); } });
  bindForm(f, v => {
    const done = () => { placed = true; const o = store.order({ name: v.name, phone: v.phone.replace(/\D/g, ''), pay: v.pay, ship: v.ship === 'shop' ? `Nhận tại showroom ${v.room}` : `${v.addr}, ${v.ward}, ${v.city}`, vat: v.vat ? v.co : '' }); location.href = `don-hang.html?ma=${o.code}&moi=1`; };
    if (v.pay === 'COD') return done();
    const qr = v.pay === 'VietQR', d = dialog(`<button class="ib x" type="button" data-close aria-label="Đóng">${icon('x')}</button><div class="qr"><h2>${qr ? 'Quét mã VietQR' : 'Thẻ hoặc ví điện tử'}</h2>${qr ? `<div class="qr-b" aria-label="Mã QR minh hoạ">${qrArt()}<span>MÃ MINH HOẠ</span></div>` : `<div class="qr-c">${icon('credit-card')}</div><p class="mute">Trên website thật, bước này chuyển sang cổng thanh toán của ngân hàng.</p>`}<div class="row"><span>Số tiền</span><b class="big">${vnd(store.totals().total)}</b></div><button type="button" class="btn pri w lg" data-ok>Giả lập đã thanh toán</button><button type="button" class="btn w" data-close>Đổi cách thanh toán</button></div>`, 'modal sm', 'Thanh toán');
    $('[data-ok]', d).onclick = e => { e.target.classList.add('busy'); e.target.disabled = true; setTimeout(done, 900); };
  });
}
/** Hoạ tiết giống QR nhưng không quét được. */
function qrArt() {
  let s = '', r = 7;
  for (let y = 0; y < 25; y++) for (let x = 0; x < 25; x++) { const c = (x < 8 && y < 8) || (x > 16 && y < 8) || (x < 8 && y > 16); r = (r * 1103515245 + 12345) & 0x7fffffff; if (!c && (r >> 8) & 1) s += `<rect x="${x}" y="${y}" width="1" height="1"/>`; }
  return `<svg viewBox="-1 -1 27 27">${s}${[[0, 0], [18, 0], [0, 18]].map(([x, y]) => `<path fill-rule="evenodd" d="M${x} ${y}h7v7h-7zM${x + 1} ${y + 1}v5h5v-5zM${x + 2} ${y + 2}h3v3h-3z"/>`).join('')}</svg>`;
}
