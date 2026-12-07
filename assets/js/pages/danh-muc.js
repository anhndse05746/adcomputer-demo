import { icon } from '../icons.js';
import { CATS, LISTED, byId, catOf, search, vnd, off, esc, img, catUrl } from '../catalog.js';
import { $, $$, main, params, boot, card, crumbs, empty, dialog } from '../ui.js';

const PER = 24, SORTS = { '': 'Nổi bật', giam: 'Giảm nhiều nhất', tang: 'Giá thấp đến cao', cao: 'Giá cao đến thấp', moi: 'Mới nhất' };
const PRESET = [[0, 200000, 'Dưới 200.000₫'], [200000, 500000, '200.000₫ – 500.000₫'], [500000, 1000000, '500.000₫ – 1 triệu'], [1000000, 3000000, '1 – 3 triệu'], [3000000, 5000000, '3 – 5 triệu'], [5000000, 1e9, 'Trên 5 triệu']];
let f;
const read = () => {
  const q = params(), c = catOf(q.get('c'));
  f = { c: c?.k || '', s: c && c.subs[q.get('s')] ? q.get('s') : '', q: (q.get('q') || '').trim(), b: (q.get('hang') || '').split(',').filter(Boolean), min: +q.get('tu') || 0, max: +q.get('den') || 0, st: q.get('con') === '1', sale: q.get('giam') === '1', sort: SORTS[q.get('sx')] ? q.get('sx') : '', pg: Math.max(1, +q.get('trang') || 1), view: localStorage.getItem('adc-view') === 'list' ? 'list' : 'grid' };
};
const write = push => {
  const q = new URLSearchParams();
  for (const [k, v] of [['c', f.c], ['s', f.s], ['q', f.q], ['hang', f.b.join(',')], ['tu', f.min], ['den', f.max], ['con', f.st ? 1 : ''], ['giam', f.sale ? 1 : ''], ['sx', f.sort], ['trang', f.pg > 1 ? f.pg : '']]) if (v) q.set(k, v);
  history[push ? 'pushState' : 'replaceState'](null, '', 'danh-muc.html' + (q.size ? '?' + q : ''));
};
/** Lọc theo mọi tiêu chí, trừ tiêu chí `skip` để đếm số lượng cho chính nhóm đó. */
const base = () => (f.q ? search(f.q) : LISTED);
const match = skip => base().filter(p => (!f.c || p.c === f.c) && (skip === 's' || !f.s || p.s === f.s) && (skip === 'b' || !f.b.length || f.b.includes(p.b)) && (skip === 'p' || ((!f.min || p.p >= f.min) && (!f.max || p.p <= f.max))) && (!f.st || p.st) && (!f.sale || off(p) >= 10));
const sorted = r => {
  const g = { giam: (a, b) => off(b) - off(a), tang: (a, b) => a.p - b.p, cao: (a, b) => b.p - a.p, moi: (a, b) => b.id - a.id }[f.sort];
  if (g) return [...r].sort(g);
  return f.q ? r : f.sale && !f.c ? [...r].sort((a, b) => off(b) - off(a)) : [...r].sort((a, b) => b.st - a.st);
};
const title = () => (f.q ? `Kết quả cho “${esc(f.q)}”` : f.s ? catOf(f.c).subs[f.s] : f.c ? catOf(f.c).n : f.sale ? 'Deal hôm nay' : f.b.length === 1 ? esc(f.b[0]) : 'Tất cả sản phẩm');
const active = () => [...f.b.map(b => ['b:' + b, b]), ...(f.min || f.max ? [['p', f.max >= 1e9 || !f.max ? `Từ ${vnd(f.min)}` : f.min ? `${vnd(f.min)} – ${vnd(f.max)}` : `Dưới ${vnd(f.max)}`]] : []), ...(f.st ? [['st', 'Còn hàng']] : []), ...(f.sale && (f.c || f.q || f.b.length) ? [['sale', 'Đang giảm giá']] : [])];

const filters = () => {
  const cnt = (r, k) => r.reduce((m, p) => m.set(p[k], (m.get(p[k]) || 0) + 1), new Map());
  const bs = [...cnt(match('b'), 'b')].sort((a, b) => b[1] - a[1]);
  f.b.forEach(b => { if (!bs.some(x => x[0] === b)) bs.push([b, 0]); });
  const pr = match('p');
  return `<details class="fg" open><summary>Danh mục ${icon('chevron-down')}</summary>${f.c ? `<a class="fl back" href="danh-muc.html${f.q ? '?q=' + encodeURIComponent(f.q) : ''}" data-c="">${icon('chevron-left')} Tất cả danh mục</a>${Object.entries(catOf(f.c).subs).map(([k, n]) => `<a class="fl${f.s === k ? ' on' : ''}" href="${catUrl(f.c, k)}" data-s="${k}">${n}<small>${match('s').filter(p => p.s === k).length}</small></a>`).join('')}` : CATS.map(c => [c, base().filter(p => p.c === c.k && (!f.b.length || f.b.includes(p.b)) && (!f.sale || off(p) >= 10)).length]).filter(x => x[1]).map(([c, n]) => `<a class="fl" href="${catUrl(c.k)}" data-c="${c.k}">${c.n}<small>${n}</small></a>`).join('')}</details>
  <details class="fg" open><summary>Thương hiệu ${icon('chevron-down')}</summary><div class="fbs">${bs.map(([b, n]) => `<label class="ck"><input type="checkbox" data-b="${esc(b)}"${f.b.includes(b) ? ' checked' : ''}><i>${icon('check')}</i><span>${esc(b)}</span><small>${n}</small></label>`).join('')}</div></details>
  <details class="fg" open><summary>Khoảng giá ${icon('chevron-down')}</summary>${PRESET.map(([a, b, t], i) => [pr.filter(p => p.p >= a && p.p <= b).length, `<label class="ck r"><input type="radio" name="pr" data-p="${i}"${f.min === a && f.max === b ? ' checked' : ''}><i></i><span>${t}</span>`]).filter(x => x[0]).map(x => x[1] + `<small>${x[0]}</small></label>`).join('')}<form class="pf" data-pf><input inputmode="numeric" name="a" placeholder="Từ" aria-label="Giá từ" value="${f.min || ''}"><span>–</span><input inputmode="numeric" name="b" placeholder="Đến" aria-label="Giá đến" value="${f.max && f.max < 1e9 ? f.max : ''}"><button class="btn sm" type="submit">Lọc</button></form></details>
  <div class="fg"><label class="sw"><input type="checkbox" data-st${f.st ? ' checked' : ''}><i></i>Chỉ hiện hàng có sẵn</label><label class="sw"><input type="checkbox" data-sale${f.sale ? ' checked' : ''}><i></i>Đang giảm giá</label></div>`;
};
const pager = n => {
  if (n < 2) return '';
  const s = [...new Set([1, f.pg - 1, f.pg, f.pg + 1, n])].filter(i => i >= 1 && i <= n);
  return `<nav class="pager" aria-label="Phân trang"><button type="button" data-pg="${f.pg - 1}"${f.pg === 1 ? ' disabled' : ''} aria-label="Trang trước">${icon('chevron-left')}</button>${s.map((i, k) => (k && i - s[k - 1] > 1 ? '<span>…</span>' : '') + `<button type="button" data-pg="${i}"${i === f.pg ? ' aria-current="page"' : ''}>${i}</button>`).join('')}<button type="button" data-pg="${f.pg + 1}"${f.pg === n ? ' disabled' : ''} aria-label="Trang sau">${icon('chevron-right')}</button></nav>`;
};
let sheet;
function draw() {
  const r = sorted(match()), n = Math.ceil(r.length / PER), c = catOf(f.c), ac = active();
  f.pg = Math.min(f.pg, n || 1);
  document.title = title().replace(/&quot;/g, '"') + ' | ADComputer';
  const keep = document.activeElement?.dataset, sel = keep && (keep.b ? `[data-b="${CSS.escape(keep.b)}"]` : keep.p ? `[data-p="${keep.p}"]` : 'st' in keep ? '[data-st]' : 'sale' in keep ? '[data-sale]' : '');
  main().innerHTML = `${crumbs([...(f.q ? [['Tìm kiếm']] : c ? [...(f.s ? [[c.n, catUrl(c.k)], [c.subs[f.s]]] : [[c.n]])] : [[title()]])])}
  <div class="wrap"><div class="li-h"><h1>${title()}</h1><span>${r.length} sản phẩm</span></div>
  ${c && !f.q ? `<div class="subs"><a href="${catUrl(c.k)}" data-s="" class="${f.s ? '' : 'on'}"><span>${icon(c.ic)}</span>Tất cả</a>${Object.entries(c.subs).map(([k, t]) => { const p = LISTED.find(x => x.c === c.k && x.s === k); return `<a href="${catUrl(c.k, k)}" data-s="${k}" class="${f.s === k ? 'on' : ''}"><span><img src="${img(p, 0, 1)}" alt=""></span>${t}</a>`; }).join('')}</div>` : ''}
  <div class="li"><aside class="flt" aria-label="Bộ lọc">${filters()}</aside>
  <div class="li-m"><div class="li-b"><button type="button" class="btn m-only" data-sheet>${icon('sliders-horizontal')} Bộ lọc${ac.length ? ` <em>${ac.length}</em>` : ''}</button><label class="sort"><span>Sắp xếp</span><select data-sort aria-label="Sắp xếp">${Object.entries(SORTS).map(([k, t]) => `<option value="${k}"${f.sort === k ? ' selected' : ''}>${t}</option>`).join('')}</select></label><div class="vw"><button type="button" data-view="grid" aria-pressed="${f.view === 'grid'}" aria-label="Dạng lưới">${icon('layout-grid')}</button><button type="button" data-view="list" aria-pressed="${f.view === 'list'}" aria-label="Dạng danh sách">${icon('list')}</button></div></div>
  ${ac.length ? `<div class="acs">${ac.map(([k, t]) => `<button type="button" class="chip on" data-rm="${esc(k)}">${esc(t)} ${icon('x')}</button>`).join('')}<button type="button" class="lnk" data-rm="all">Xoá tất cả</button></div>` : ''}
  ${r.length ? `<div class="grid g4 ${f.view}">${r.slice((f.pg - 1) * PER, f.pg * PER).map(card).join('')}</div>${pager(n)}` : empty('search', 'Không tìm thấy sản phẩm phù hợp', f.q ? 'Thử từ khoá ngắn hơn, hoặc xem theo danh mục.' : 'Thử bỏ bớt bộ lọc.', '<button type="button" class="btn pri" data-rm="all">Xoá bộ lọc</button>')}</div></div></div>`;
  if (sheet?.isConnected) { const b = $('.dw-b', sheet), y = b.scrollTop; b.innerHTML = filters(); b.scrollTop = y; $('.dw-f .pri', sheet).textContent = `Xem ${r.length} sản phẩm`; }
  if (sel) $((sheet?.isConnected ? 'dialog ' : 'aside ') + sel)?.focus({ preventScroll: true });
}
const upd = (o, push = true) => { Object.assign(f, { pg: 1 }, o); write(push); draw(); };

document.addEventListener('click', e => {
  const t = e.target.closest('[data-c],[data-s],[data-rm],[data-pg],[data-view],[data-sheet]');
  if (!t || t.closest('#hd,.nav-dw')) return;
  const d = t.dataset;
  if (e.metaKey || e.ctrlKey) return;
  if ('c' in d && t.matches('.fl')) { e.preventDefault(); upd({ c: d.c, s: '' }); }
  else if ('s' in d && t.matches('.fl,.subs a')) { e.preventDefault(); upd({ s: f.s === d.s ? '' : d.s }); }
  else if ('rm' in d) { const k = d.rm; upd(k === 'all' ? { b: [], min: 0, max: 0, st: false, sale: false, ...(f.q && !match().length ? { q: '', c: '', s: '' } : {}) } : k === 'p' ? { min: 0, max: 0 } : k === 'st' ? { st: false } : k === 'sale' ? { sale: false } : { b: f.b.filter(x => 'b:' + x !== k) }); }
  else if (d.pg) { upd({ pg: +d.pg }); scrollTo({ top: 0, behavior: 'smooth' }); }
  else if (d.view) { f.view = d.view; localStorage.setItem('adc-view', d.view); draw(); }
  else if ('sheet' in d) sheet = dialog(`<div class="dw-h"><h2>Bộ lọc</h2><button class="ib" type="button" data-close aria-label="Đóng">${icon('x')}</button></div><div class="dw-b">${filters()}</div><div class="dw-f two"><button type="button" class="btn" data-rm="all">Đặt lại</button><button type="button" class="btn pri" data-close>Xem ${match().length} sản phẩm</button></div>`, 'drawer bottom', 'Bộ lọc');
});
document.addEventListener('change', e => {
  const d = e.target.dataset;
  if ('b' in d) upd({ b: e.target.checked ? [...f.b, d.b] : f.b.filter(x => x !== d.b) });
  else if ('p' in d) { const [a, b] = PRESET[d.p]; upd({ min: a, max: b }); }
  else if ('st' in d) upd({ st: e.target.checked });
  else if ('sale' in d) upd({ sale: e.target.checked });
  else if ('sort' in d) upd({ sort: e.target.value });
});
document.addEventListener('submit', e => {
  if (!e.target.matches('[data-pf]')) return;
  e.preventDefault();
  let [a, b] = ['a', 'b'].map(k => +e.target[k].value.replace(/\D/g, '') || 0);
  if (a && b && a > b) [a, b] = [b, a];
  upd({ min: a, max: b });
});
addEventListener('popstate', () => { read(); draw(); });
read(); draw(); boot();
