import { icon } from '../icons.js';
import { byId, img } from '../catalog.js';
import { GUIDES } from '../guides.js';
import { main, params, boot, card, crumbs } from '../ui.js';

const g = GUIDES.find(x => x.k === params().get('b')) || GUIDES[0];
document.title = `${g.t} | ADComputer`;
main().innerHTML = `${crumbs([['Cẩm nang', 'cam-nang.html'], [g.t]])}<article class="wrap art"><header><small>${g.tag} · ${g.min} phút đọc</small><h1>${g.t}</h1></header><div class="po-im ${g.c}"><img src="${img(byId.get(g.im))}" alt=""></div><div class="rich">${g.body}</div><button type="button" class="btn" data-share>${icon('share-2')} Chia sẻ bài viết</button></article>
<section class="sec wrap nar2"><div class="sec-h"><h2>Sản phẩm trong bài</h2></div><div class="grid g3">${g.rel.map(i => card(byId.get(i))).join('')}</div></section><section class="sec wrap nar2"><div class="sec-h"><h2>Đọc tiếp</h2></div><div class="posts p3">${GUIDES.filter(x => x !== g).map(x => `<a href="bai-viet.html?b=${x.k}"><span class="po-im ${x.c}"><img src="${img(byId.get(x.im))}" alt="" loading="lazy"></span><small>${x.tag}</small><b>${x.t}</b></a>`).join('')}</div></section>`;
boot();
