/* Trạng thái khách hàng, lưu trong localStorage của trình duyệt. Không gửi đi đâu. */
import { byId } from './catalog.js';

const KEY = 'adc-store-v2';
const EMPTY = { cart: [], wish: [], cmp: [], seen: [], orders: [], user: null, coupon: '', words: [], reviews: {} };
const COUPONS = { ADNEW: { n: 'Giảm 5%, tối đa 100.000₫', f: t => Math.min(100000, Math.round(t * 0.05 / 1000) * 1000) } };

const read = () => {
  let s;
  try { s = { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { s = { ...EMPTY }; }
  s.cart = s.cart.filter(l => byId.has(l.id) && l.q > 0);
  for (const k of ['wish', 'cmp', 'seen']) s[k] = s[k].filter(id => byId.has(id));
  return s;
};
let state = read();
const bus = new EventTarget();
const save = what => {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch { /* trình duyệt chặn lưu: vẫn chạy trong phiên */ }
  bus.dispatchEvent(new CustomEvent('change', { detail: what }));
};
/* đồng bộ giữa các tab và khi quay lại trang từ bộ nhớ đệm */
addEventListener('storage', e => { if (e.key === KEY) { state = read(); bus.dispatchEvent(new CustomEvent('change', { detail: 'all' })); } });
addEventListener('pageshow', e => { if (e.persisted) { state = read(); bus.dispatchEvent(new CustomEvent('change', { detail: 'all' })); } });

export const store = {
  get: () => state,
  on: f => bus.addEventListener('change', e => f(e.detail)),
  set(k, v) { state[k] = v; save(k); },
  maxQty: id => byId.get(id).q || 99,
  /** Trả về số lượng thực sự thêm được (bị chặn theo tồn kho). */
  add(id, q = 1) {
    if (!byId.get(id)?.st) return 0;
    const l = state.cart.find(x => x.id === id), max = this.maxQty(id), cur = l ? l.q : 0, n = Math.min(q, max - cur);
    if (n <= 0) return 0;
    l ? (l.q += n) : state.cart.unshift({ id, q: n });
    save('cart');
    return n;
  },
  qty(id, q) {
    const l = state.cart.find(x => x.id === id);
    if (!l) return;
    l.q = Math.max(1, Math.min(q, this.maxQty(id)));
    save('cart');
  },
  remove(id) { const l = state.cart.find(x => x.id === id); state.cart = state.cart.filter(x => x.id !== id); save('cart'); return l; },
  restore(l, i = 0) { state.cart.splice(i, 0, l); save('cart'); },
  toggle(k, id, max = 50) {
    const on = state[k].includes(id);
    if (!on && state[k].length >= max) return null;
    state[k] = on ? state[k].filter(x => x !== id) : [id, ...state[k]];
    save(k);
    return !on;
  },
  see(id) { state.seen = [id, ...state.seen.filter(x => x !== id)].slice(0, 12); save('seen'); },
  word(w) { state.words = [w, ...state.words.filter(x => x !== w)].slice(0, 6); save('words'); },
  coupon(code) {
    const c = code.trim().toUpperCase();
    if (c && !COUPONS[c]) return false;
    state.coupon = c; save('cart'); return true;
  },
  totals() {
    const count = state.cart.reduce((a, l) => a + l.q, 0);
    const sub = state.cart.reduce((a, l) => a + byId.get(l.id).p * l.q, 0);
    const list = state.cart.reduce((a, l) => a + (byId.get(l.id).o || byId.get(l.id).p) * l.q, 0);
    const c = COUPONS[state.coupon], cut = c && sub ? c.f(sub) : 0;
    return { count, sub, list, saved: list - sub, cut, couponName: c?.n, total: sub - cut };
  },
  order(data) {
    const t = this.totals();
    const o = { code: 'AD' + String(Date.now()).slice(-8), at: Date.now(), items: state.cart.map(l => ({ id: l.id, q: l.q, p: byId.get(l.id).p })), cut: t.cut, total: t.total, ...data };
    state.orders = [o, ...state.orders]; state.cart = []; state.coupon = '';
    save('all');
    return o;
  },
};
