import { icon } from '../icons.js';
import { byId, esc } from '../catalog.js';
import { store } from '../store.js';
import { $, main, boot, card, crumbs, empty, field, bindForm, toast } from '../ui.js';
import { orderRow } from '../order-view.js';

const TAB = [['tong-quan', 'Tổng quan', 'user'], ['don-hang', 'Đơn hàng', 'package'], ['yeu-thich', 'Yêu thích', 'heart'], ['thong-tin', 'Thông tin', 'file-text']];
const draw = () => {
  const s = store.get(), u = s.user, k = TAB.some(t => '#' + t[0] === location.hash) ? location.hash.slice(1) : 'tong-quan';
  if (!u) {
    main().innerHTML = `<div class="wrap"><div class="login bx"><div><h1>Đăng nhập nhanh</h1><p class="mute">Xem đơn hàng, lưu địa chỉ và sản phẩm yêu thích.</p><form>${field('name', 'Họ và tên', 'name', { ac: 'name' })}${field('phone', 'Số điện thoại', 'phone', { mode: 'tel', ac: 'tel' })}<button class="btn pri w lg" type="submit">Đăng nhập</button></form><p class="mute sm">Bản demo không cần mật khẩu. Hãy nhập thông tin thử, dữ liệu chỉ lưu trên trình duyệt này.</p></div><ul>${[['package', 'Theo dõi đơn hàng'], ['heart', 'Lưu sản phẩm yêu thích'], ['receipt', 'Lưu địa chỉ cho lần sau'], ['shield-check', 'Tra cứu bảo hành']].map(([i, t]) => `<li>${icon(i)}${t}</li>`).join('')}</ul></div></div>`;
    return bindForm($('form', main()), v => { store.set('user', { name: v.name.trim(), phone: v.phone }); toast(`Xin chào ${esc(v.name)}`); });
  }
  const body = {
    'tong-quan': () => `<div class="st3">${[['package', s.orders.length, 'đơn hàng', '#don-hang'], ['heart', s.wish.length, 'yêu thích', '#yeu-thich'], ['shopping-cart', store.totals().count, 'trong giỏ', 'gio-hang.html']].map(([i, n, t, h]) => `<a class="bx" href="${h}">${icon(i)}<b>${n}</b><span>${t}</span></a>`).join('')}</div><div class="bx"><h2>Đơn gần đây</h2>${s.orders.length ? s.orders.slice(0, 3).map(orderRow).join('') : '<p class="mute">Bạn chưa có đơn hàng nào.</p>'}</div>`,
    'don-hang': () => `<div class="bx"><h2>Đơn hàng của tôi</h2>${s.orders.length ? s.orders.map(orderRow).join('') : empty('package', 'Chưa có đơn hàng', 'Đặt thử một đơn để xem theo dõi đơn hàng.')}</div>`,
    'yeu-thich': () => (s.wish.length ? `<div class="grid g4">${s.wish.map(i => card(byId.get(i))).join('')}</div>` : `<div class="bx">${empty('heart', 'Chưa có sản phẩm yêu thích', 'Bấm hình trái tim trên sản phẩm để lưu lại.')}</div>`),
    'thong-tin': () => `<div class="bx"><h2>Thông tin cá nhân</h2><form class="fg2" id="uf">${field('name', 'Họ và tên', 'name', { v: u.name })}${field('phone', 'Số điện thoại', 'phone', { v: u.phone, mode: 'tel' })}${field('email', 'Email', 'emailOpt', { v: u.email, type: 'email' })}${field('addr', 'Số nhà, tên đường', '', { v: u.addr })}<div class="full"><button class="btn pri" type="submit">Lưu thay đổi</button></div></form></div>`,
  }[k]();
  main().innerHTML = `${crumbs([['Tài khoản']])}<div class="wrap acc"><aside class="bx"><div class="av"><span>${esc(u.name.trim().split(' ').pop()[0].toUpperCase())}</span><div><b>${esc(u.name)}</b><small>${esc(u.phone)}</small></div></div><nav>${TAB.map(([h, t, i]) => `<a href="#${h}"${h === k ? ' aria-current="page"' : ''}>${icon(i)}${t}</a>`).join('')}<button type="button" data-logout>${icon('log-out')}Đăng xuất</button></nav></aside><div class="acc-b">${body}</div></div>`;
  if ($('#uf')) bindForm($('#uf'), v => { store.set('user', { ...u, ...v }); toast('Đã lưu thông tin'); });
};
draw(); boot();
addEventListener('hashchange', draw);
store.on(k => { if (['user', 'all', 'wish'].includes(k)) draw(); });
