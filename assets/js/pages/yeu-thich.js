import { byId } from '../catalog.js';
import { store } from '../store.js';
import { main, boot, card, crumbs, empty } from '../ui.js';

const draw = () => { const w = store.get().wish; main().innerHTML = `${crumbs([['Yêu thích']])}<div class="wrap"><div class="li-h"><h1>Sản phẩm yêu thích</h1>${w.length ? `<span>${w.length} sản phẩm</span>` : ''}</div>${w.length ? `<div class="grid g5">${w.map(i => card(byId.get(i))).join('')}</div>` : empty('heart', 'Chưa có sản phẩm yêu thích', 'Bấm hình trái tim trên sản phẩm để lưu lại xem sau.')}</div>`; };
draw(); boot();
store.on(k => { if (k === 'wish' || k === 'all') draw(); });
