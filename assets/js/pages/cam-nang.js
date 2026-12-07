import { byId, img } from '../catalog.js';
import { GUIDES } from '../guides.js';
import { main, boot, crumbs } from '../ui.js';

main().innerHTML = `${crumbs([['Cẩm nang']])}<div class="wrap"><div class="li-h"><h1>Cẩm nang mua sắm</h1></div><div class="posts big">${GUIDES.map(g => `<a href="bai-viet.html?b=${g.k}"><span class="po-im ${g.c}"><img src="${img(byId.get(g.im))}" alt=""></span><small>${g.tag} · ${g.min} phút đọc</small><b>${g.t}</b></a>`).join('')}</div></div>`;
boot();
