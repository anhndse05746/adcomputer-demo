import { icon } from '../icons.js';
import { byId, catOf, search, vnd, off, esc, img, url } from '../catalog.js';
import { store } from '../store.js';
import { $, main, boot, crumbs, empty, stock, price, detail, dialog, toast } from '../ui.js';

let diff = false, seq = 0;
async function draw() {
  const me = ++seq, ids = store.get().cmp, ps = ids.map(i => byId.get(i)), ds = await Promise.all(ids.map(detail));
  if (me !== seq) return;
  const keys = [...new Set(ds.flatMap(d => d.specs.map(s => s[0])))].filter(k => !/thương hiệu|mã sản phẩm/i.test(k));
  const row = (t, f, cls = '') => { const v = ps.map(f), same = v.length > 1 && v.every(x => x === v[0]); return diff && same && !cls ? '' : `<tr class="${cls}${!same && ps.length > 1 && !cls ? 'df' : ''}"><th scope="row">${t}</th>${v.map(x => `<td>${x || '<span class="mute">Chưa có</span>'}</td>`).join('')}${ps.length < 4 ? '<td></td>' : ''}</tr>`; };
  main().innerHTML = `${crumbs([['So sánh']])}<div class="wrap"><div class="li-h"><h1>So sánh sản phẩm</h1>${ps.length > 1 ? `<label class="sw"><input type="checkbox" id="df"${diff ? ' checked' : ''}><i></i>Chỉ hiện điểm khác nhau</label>` : ''}</div>${ps.length ? `<div class="cmp-w bx"><table class="cmp" style="--n:${Math.min(4, ps.length + 1)}"><thead><tr><th></th>${ps.map(p => `<td><button type="button" class="ib sm" data-cmp="${p.id}" aria-label="Bỏ ${esc(p.n)}">${icon('x')}</button><a href="${url(p)}"><img src="${img(p, 0, 1)}" alt="" width="150" height="150"><b>${esc(p.n)}</b></a><div class="price">${price(p)}</div>${p.st ? `<button type="button" class="btn pri sm w" data-add="${p.id}">Thêm vào giỏ</button>` : ''}</td>`).join('')}${ps.length < 4 ? `<td><button type="button" class="cmp-a" data-more>${icon('plus')}Thêm sản phẩm</button></td>` : ''}</tr></thead><tbody>${row('Thương hiệu', p => p.b)}${row('Nhóm hàng', p => catOf(p.c).subs[p.s])}${row('Tình trạng', p => stock(p))}${row('Giảm giá', p => (off(p) ? off(p) + '%' : 'Không'))}${row('Điểm nổi bật', (p, i) => ds[i].hl.length ? `<ul>${ds[i].hl.map(t => `<li>${esc(t)}</li>`).join('')}</ul>` : '')}${keys.map(k => row(esc(k), (p, i) => esc(ds[i].specs.find(s => s[0] === k)?.[1] || ''))).join('')}</tbody></table></div>` : empty('scale', 'Chưa có sản phẩm để so sánh', 'Bấm biểu tượng cái cân trên sản phẩm, chọn tối đa 4 món.')}</div>`;
}
draw().then(boot);
store.on(k => { if (k === 'cmp' || k === 'all') draw(); });
main().addEventListener('change', e => { if (e.target.id === 'df') { diff = e.target.checked; draw(); } });
main().addEventListener('click', e => {
  if (!e.target.closest('[data-more]')) return;
  const first = byId.get(store.get().cmp[0]), d = dialog(`<div class="dw-h"><h2>Thêm sản phẩm</h2><button class="ib" type="button" data-close aria-label="Đóng">${icon('x')}</button></div><div class="pk-s">${icon('search')}<input placeholder="Tìm sản phẩm" aria-label="Tìm sản phẩm"></div><div class="dw-b pk"></div>`, 'modal pick-d', 'Thêm sản phẩm so sánh');
  const show = q => { const r = (q ? search(q) : search(catOf(first.c).subs[first.s].split(',')[0])).filter(p => !store.get().cmp.includes(p.id)).slice(0, 20); $('.pk', d).innerHTML = r.map(p => `<button type="button" data-p="${p.id}"><img src="${img(p, 0, 1)}" alt="" width="56" height="56"><span>${esc(p.n)}</span><b>${vnd(p.p)}</b></button>`).join('') || '<p class="mute">Không tìm thấy sản phẩm.</p>'; };
  show(''); $('input', d).oninput = x => show(x.target.value);
  d.addEventListener('click', x => { const b = x.target.closest('[data-p]'); if (b) { store.set('cmp', [...store.get().cmp, +b.dataset.p].slice(0, 4)); d.bye(); } });
});
