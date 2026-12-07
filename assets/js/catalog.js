/* Danh mục, sản phẩm và tìm kiếm. Không phụ thuộc DOM để dùng được cả khi build. */
import PRODUCTS from '../../data/products.js';

export { PRODUCTS };
export const byId = new Map(PRODUCTS.map(p => [p.id, p]));
/** Sản phẩm hiển thị trong danh sách: mỗi nhóm biến thể chỉ lấy một đại diện. */
export const LISTED = PRODUCTS.filter(p => !p.g || p.g === p.id);
export const variantsOf = p => (p.g ? PRODUCTS.filter(x => x.g === p.g) : []);

export const CATS = [
  { k: 'am-thanh', n: 'Loa & Tai nghe', ic: 'speaker', cover: 76419, subs: { loa: 'Loa máy tính', 'tai-nghe': 'Tai nghe' } },
  { k: 'hub', n: 'Hub & Chuyển đổi', ic: 'usb', cover: 76382, subs: { hub: 'Hub, Docking', 'bo-chia': 'Bộ chia, kéo dài HDMI', 'chuyen-doi': 'Cáp & đầu chuyển' } },
  { k: 'cap', n: 'Cáp kết nối', ic: 'cable', cover: 76315, subs: { hdmi: 'Cáp HDMI', displayport: 'DisplayPort, VGA', 'cap-mang': 'Cáp mạng', 'am-thanh': 'Cáp âm thanh', usb: 'Cáp USB, máy in' } },
  { k: 'chuot-phim', n: 'Chuột & Bàn phím', ic: 'mouse', cover: 34781, subs: { chuot: 'Chuột', 'ban-phim': 'Bàn phím', combo: 'Combo phím chuột' } },
  { k: 'man-hinh', n: 'Màn hình', ic: 'monitor', cover: 73462, subs: { gaming: 'Màn hình gaming', 'van-phong': 'Màn hình văn phòng' } },
  { k: 'mang', n: 'Thiết bị mạng', ic: 'router', cover: 73615, subs: { router: 'Router Wi-Fi', switch: 'Switch mạng', 'card-mang': 'Card mạng, USB Wi-Fi' } },
  { k: 'luu-tru', n: 'Lưu trữ & RAM', ic: 'hard-drive', cover: 57268, subs: { ssd: 'Ổ cứng SSD', usb: 'USB, thẻ nhớ', 'hop-dung': 'Hộp ổ cứng, đọc thẻ', ram: 'RAM' } },
  { k: 'camera', n: 'Webcam & Camera', ic: 'camera', cover: 37917, subs: { webcam: 'Webcam, họp trực tuyến', camera: 'Camera an ninh' } },
  { k: 'sac', n: 'Sạc & Pin dự phòng', ic: 'battery-charging', cover: 57912, subs: { 'cu-sac': 'Củ sạc nhanh', 'cap-sac': 'Cáp sạc', pin: 'Pin, trạm sạc' } },
  { k: 'phan-mem', n: 'Phần mềm bản quyền', ic: 'key-round', cover: 73446, subs: { kaspersky: 'Kaspersky', bkav: 'Bkav', microsoft: 'Microsoft 365' } },
];
export const catOf = k => CATS.find(c => c.k === k);
export const BRANDS = [...LISTED.reduce((m, p) => m.set(p.b, (m.get(p.b) || 0) + 1), new Map())].sort((a, b) => b[1] - a[1]);

/* ---------- Định dạng ---------- */
export const vnd = n => n.toLocaleString('vi-VN') + '₫';
export const off = p => (p.o ? Math.round((1 - p.p / p.o) * 100) : 0);
export const esc = t => String(t).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
export const fold = t => t.normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/gi, 'd').toLowerCase();
export const img = (p, i = 0, small) => `img/p/${p.im[i] || p.im[0]}${small ? '-s' : ''}.webp`;
export const url = p => `san-pham.html?sp=${fold(p.n).replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60)}-${p.id}`;
export const catUrl = (c, s) => `danh-muc.html?c=${c}${s ? `&s=${s}` : ''}`;
export const brandUrl = b => `danh-muc.html?hang=${encodeURIComponent(b)}`;

/* ---------- Tìm kiếm không dấu ---------- */
const norm = t => fold(t).replace(/wi-fi/g, 'wifi').replace(/type[ -]c|usb[ -]c/g, 'usbc').replace(/display ?port/g, 'displayport').replace(/bo phat wifi/g, 'router wifi');
const HAY = new Map(PRODUCTS.map(p => {
  const c = catOf(p.c);
  return [p.id, { name: norm(p.n), all: norm(`${p.n} ${p.b} ${p.sku} ${c.n} ${c.subs[p.s]} ${p.t.join(' ')}`) }];
}));
export function search(q) {
  const words = norm(q).split(/\s+/).filter(Boolean);
  if (!words.length) return [];
  const score = p => {
    const h = HAY.get(p.id);
    let s = 0;
    for (const w of words) {
      if (!h.all.includes(w)) return 0;
      s += h.name.startsWith(w) ? 6 : new RegExp(`(^|\\s)${w.replace(/[^\w]/g, '\\$&')}`).test(h.name) ? 4 : h.name.includes(w) ? 2 : 1;
    }
    return s + (h.name.includes(words.join(' ')) ? 5 : 0) + (p.st ? 1 : 0);
  };
  return LISTED.map(p => [score(p), p]).filter(x => x[0]).sort((a, b) => b[0] - a[0]).map(x => x[1]);
}

/** Sản phẩm mua kèm hợp lý theo nhóm hàng. */
const PAIR = { 'am-thanh': ['cap/am-thanh', 'hub/chuyen-doi'], hub: ['cap/hdmi', 'sac/cu-sac'], cap: ['hub/hub', 'hub/bo-chia'], 'chuot-phim': ['chuot-phim/ban-phim', 'hub/hub'], 'man-hinh': ['cap/displayport', 'hub/hub'], mang: ['cap/cap-mang', 'mang/switch'], 'luu-tru': ['luu-tru/hop-dung', 'hub/hub'], camera: ['cap/usb', 'hub/hub'], sac: ['sac/cap-sac', 'hub/hub'], 'phan-mem': ['luu-tru/usb', 'chuot-phim/chuot'] };
export const pairs = p => (PAIR[p.c] || []).map(k => LISTED.find(x => `${x.c}/${x.s}` === k && x.st && x.id !== p.id && x.s !== p.s) || LISTED.find(x => x.st && `${x.c}/${x.s}` === k && x.id !== p.id)).filter(Boolean);
export const similar = p => LISTED.filter(x => x.c === p.c && x.id !== p.id && x.id !== p.g).sort((a, b) => (b.s === p.s) - (a.s === p.s) || b.st - a.st || Math.abs(a.p - p.p) - Math.abs(b.p - p.p));
export const deals = () => LISTED.filter(p => p.st && off(p) >= 18).sort((a, b) => off(b) - off(a));
