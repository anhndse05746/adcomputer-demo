import { icon } from '../icons.js';
import { LISTED, byId, vnd, off, esc, fold, img, url } from '../catalog.js';
import { store } from '../store.js';
import { $, $$, main, boot, crumbs, dialog, toast } from '../ui.js';

const SLOT = [['man', 'Màn hình', 'monitor', p => p.c === 'man-hinh'], ['phim', 'Bàn phím', 'lamp-desk', p => p.s === 'ban-phim' || p.s === 'combo'], ['chuot', 'Chuột', 'mouse', p => p.s === 'chuot'], ['loa', 'Loa', 'speaker', p => p.s === 'loa'], ['tai', 'Tai nghe', 'headphones', p => p.s === 'tai-nghe'], ['hub', 'Hub, docking', 'usb', p => p.s === 'hub'], ['cam', 'Webcam', 'camera', p => p.s === 'webcam'], ['wifi', 'Router Wi-Fi', 'router', p => p.s === 'router']];
const SET = { 'Văn phòng': { man: 73256, phim: 31733, chuot: 29524, hub: 76289, cam: 76214, loa: 76417 }, 'Chơi game': { man: 73462, phim: 34633, chuot: 34781, tai: 34439, wifi: 73582 }, 'Nghe nhạc, sáng tạo': { man: 34164, phim: 34633, chuot: 30383, loa: 76419, tai: 72804, hub: 76382 }, 'Tiết kiệm': { man: 34306, phim: 31688, chuot: 29442, tai: 34219 } };
const KEY = 'adc-desk';
let pick, name;
try { const s = JSON.parse(localStorage.getItem(KEY)); pick = s.pick; name = s.name; } catch { /* lần đầu */ }
pick = Object.fromEntries(Object.entries(pick || SET['Văn phòng']).filter(([k, i]) => byId.has(i) && SLOT.some(s => s[0] === k)));
name ??= 'Văn phòng';

function draw() {
  try { localStorage.setItem(KEY, JSON.stringify({ pick, name })); } catch { /* bỏ qua */ }
  const ps = SLOT.map(s => byId.get(pick[s[0]])).filter(Boolean), sum = ps.reduce((a, p) => a + p.p, 0), save = ps.reduce((a, p) => a + (p.o ? p.o - p.p : 0), 0);
  main().innerHTML = `${crumbs([['Góc làm việc']])}<section class="wrap"><div class="dk-h"><div><h1>Tự phối góc làm việc</h1><p>Chọn một mẫu có sẵn rồi đổi từng món theo ý bạn. Tổng tiền cập nhật ngay.</p></div><div class="tabs">${Object.keys(SET).map(k => `<button type="button" data-set="${k}" aria-selected="${k === name}" role="tab">${k}</button>`).join('')}</div></div>
  <div class="co"><div class="dk">${SLOT.map(([k, n, ic]) => { const p = byId.get(pick[k]); return `<div class="bx dk-i${p ? '' : ' none'}"><span class="dk-k">${icon(ic)}<span>${n}</span></span>${p ? `<a class="dk-p" href="${url(p)}"><img src="${img(p, 0, 1)}" alt="" width="76" height="76"><span><b>${esc(p.n)}</b><span class="price"><b>${vnd(p.p)}</b>${p.o ? `<s>${vnd(p.o)}</s>` : ''}</span></span></a><span class="dk-a"><button type="button" class="btn sm" data-ch="${k}">Đổi</button><button type="button" class="ib sm" data-rm="${k}" aria-label="Bỏ ${n}">${icon('x')}</button></span>` : `<button type="button" class="btn sm" data-ch="${k}">${icon('plus')} Chọn ${n.toLowerCase()}</button>`}</div>`; }).join('')}</div>
  <aside class="bx sum"><h2>Tổng bộ <small>${ps.length} món</small></h2><div class="dk-c">${ps.map(p => `<img src="${img(p, 0, 1)}" alt="${esc(p.n)}">`).join('') || '<p class="mute">Chưa chọn món nào.</p>'}</div>${save ? `<div class="row ok"><span>Tiết kiệm so với niêm yết</span><span>${vnd(save)}</span></div>` : ''}<div class="row tot"><span>Tổng cộng</span><b>${vnd(sum)}</b></div><button type="button" class="btn pri w lg" data-all${ps.length ? '' : ' disabled'}>${icon('shopping-cart')} Thêm cả bộ vào giỏ</button><button type="button" class="btn w" data-print${ps.length ? '' : ' disabled'}>${icon('printer')} In danh sách</button></aside></div></section>`;
}
draw(); boot();
main().addEventListener('click', e => {
  const t = e.target.closest('[data-set],[data-ch],[data-rm],[data-all],[data-print]');
  if (!t) return;
  const d = t.dataset;
  if (d.set) { name = d.set; pick = { ...SET[name] }; draw(); }
  else if (d.rm) { delete pick[d.rm]; name = ''; draw(); }
  else if (d.ch) choose(SLOT.find(s => s[0] === d.ch));
  else if ('print' in d) print();
  else { const n = Object.values(pick).filter(i => store.add(i)).length; toast(n ? `Đã thêm ${n} món vào giỏ` : 'Giỏ hàng đã đủ số lượng còn lại', n ? { act: 'Xem giỏ', run: () => $('[data-cart]').click() } : { kind: 'bad' }); }
});
function choose([k, n, , test]) {
  const all = LISTED.filter(p => test(p) && p.st).sort((a, b) => a.p - b.p);
  const d = dialog(`<div class="dw-h"><h2>Chọn ${n.toLowerCase()}</h2><button class="ib" type="button" data-close aria-label="Đóng">${icon('x')}</button></div><div class="pk-s">${icon('search')}<input placeholder="Tìm theo tên, hãng" aria-label="Tìm"></div><div class="dw-b pk"></div>`, 'modal pick-d', 'Chọn ' + n);
  const show = q => { const r = all.filter(p => fold(p.n).includes(fold(q))); $('.pk', d).innerHTML = r.map(p => `<button type="button" data-p="${p.id}" class="${pick[k] === p.id ? 'on' : ''}"><img src="${img(p, 0, 1)}" alt="" width="56" height="56"><span>${esc(p.n)}${off(p) ? `<small>Giảm ${off(p)}%</small>` : ''}</span><b>${vnd(p.p)}</b></button>`).join('') || '<p class="mute">Không có sản phẩm phù hợp.</p>'; };
  show(''); $('input', d).oninput = x => show(x.target.value);
  d.addEventListener('click', x => { const b = x.target.closest('[data-p]'); if (b) { pick[k] = +b.dataset.p; name = ''; d.bye(); draw(); } });
}
