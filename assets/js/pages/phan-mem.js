import { icon } from '../icons.js';
import { LISTED, byId, vnd, off, esc, img, url, catUrl } from '../catalog.js';
import { main, boot, card, detail, crumbs, $ } from '../ui.js';

const K = [73436, 73441, 73446].map(i => byId.get(i)), B = [57952, 57947, 57950].map(i => byId.get(i));
const plan = (p, hot, short) => `<div class="plan bx${hot ? ' hot' : ''}" data-fly>${hot ? '<span class="pl-h">Đầy đủ nhất</span>' : ''}<img src="${img(p, 0, 1)}" alt="" width="120" height="120"><h3>${short}</h3><div class="price big"><b>${vnd(p.p)}</b>${p.o ? `<s>${vnd(p.o)}</s>` : ''}</div><ul class="hl" data-hl="${p.id}"></ul><button type="button" class="btn ${hot ? 'pri' : 'ol'} w" data-add="${p.id}">Thêm vào giỏ</button><a class="more" href="${url(p)}">Xem chi tiết</a></div>`;
main().innerHTML = `<section class="sw-h"><div class="wrap"><div><span class="kick">Phần mềm bản quyền</span><h1>Bảo vệ máy tính bằng key chính hãng</h1><p>Kaspersky, Bkav và Microsoft 365 cho cá nhân, gia đình và doanh nghiệp.</p><div class="cta"><a class="btn lime lg" href="#kaspersky">Chọn gói</a><a class="btn lg ghost-l" href="doanh-nghiep.html">Mua cho công ty</a></div></div><div class="sw-i">${[73441, 73446, 57952].map(i => `<img src="${img(byId.get(i))}" alt="">`).join('')}</div></div></section>
${crumbs([['Phần mềm bản quyền']])}
<section class="sec wrap" id="kaspersky"><div class="sec-h"><h2>Kaspersky cho cá nhân</h2><small class="mute">1 thiết bị, 1 năm</small></div><div class="plans">${K.map((p, i) => plan(p, i === 2, p.n.split(' 1 ')[0])).join('')}</div></section>
<section class="sec wrap"><div class="sec-h"><h2>Bkav Pro Internet Security AI</h2><small class="mute">Bản quyền 1 năm</small></div><div class="plans">${B.map((p, i) => plan(p, false, ['1 máy tính', '3 máy tính', '5 máy tính'][i])).join('')}</div></section>
<section class="sec wrap"><div class="sec-h"><h2>Cách mua</h2></div><ol class="steps">${[['Chọn gói', 'Thêm gói phù hợp vào giỏ hàng.'], ['Thanh toán', 'Chuyển khoản hoặc thanh toán khi nhận.'], ['Nhận key', 'Nhân viên gửi mã kích hoạt và hướng dẫn cài đặt.']].map(([a, b], i) => `<li class="bx"><i>${i + 1}</i><b>${a}</b><span>${b}</span></li>`).join('')}</ol></section>
<section class="sec wrap"><div class="sec-h"><h2>Phần mềm khác</h2><a class="more" href="${catUrl('phan-mem')}">Xem tất cả ${icon('arrow-right')}</a></div><div class="grid g5">${LISTED.filter(p => p.c === 'phan-mem' && ![...K, ...B].includes(p)).map(card).join('')}</div></section>`;
boot();
for (const p of [...K, ...B]) detail(p.id).then(d => { $(`[data-hl="${p.id}"]`).innerHTML = d.hl.slice(0, 5).map(t => `<li>${icon('check')}${esc(t)}</li>`).join(''); });
