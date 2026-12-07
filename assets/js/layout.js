/* Khung trang dùng chung (header, menu, footer). Chạy lúc build, sinh HTML tĩnh cho mọi trang. */
import { icon } from './icons.js';
import { CATS, LISTED, BRANDS, byId, vnd, off, esc, img, url, catUrl, brandUrl } from './catalog.js';

export const CONTACT = { hotline: '0972.590.455', office: '024.6292.4186', warranty: '0397.891.646', zalo: 'https://zalo.me/0972590455', mail: 'adcomputer@adcomputer.vn' };
export const tel = n => 'tel:' + n.replace(/\D/g, '');

const LOGO = `<svg viewBox="30 70 445 325" role="img" aria-label="ADComputer"><path fill="#7BC71B" fill-rule="evenodd" d="M36 306 138 78h40l81 186h95c36 0 60-27 60-67s-24-67-60-67H228l-22-52h150c68 0 112 48 112 115s-46 113-112 113H228l-26-60h-86l-26 60Zm122-156-23 56h46Z"/><text x="34" y="388" font-family="'Be Vietnam Pro',Arial,sans-serif" font-weight="800" font-size="69" textLength="430" lengthAdjust="spacingAndGlyphs" fill="#F28A1E">COMPUTER</text></svg>`;
const logo = `<a class="logo" href="index.html" aria-label="ADComputer, về trang chủ">${LOGO}</a>`;

const featured = c => LISTED.filter(p => p.c === c.k && p.st).sort((a, b) => off(b) - off(a)).slice(0, 4);

export const megaPanel = (c, i) => {
  const brands = [...new Set(LISTED.filter(p => p.c === c.k).map(p => p.b))].slice(0, 8);
  return `<div class="mp${i === 0 ? ' on' : ''}" data-panel="${c.k}">
    <div><h3>${c.n}</h3><ul>${Object.entries(c.subs).map(([k, n]) => `<li><a href="${catUrl(c.k, k)}">${n}<small>${LISTED.filter(p => p.c === c.k && p.s === k).length}</small></a></li>`).join('')}</ul><a class="more" href="${catUrl(c.k)}">Xem tất cả ${icon('arrow-right')}</a></div>
    <div><h3>Thương hiệu</h3><div class="mp-br">${brands.map(b => `<a href="${catUrl(c.k)}&hang=${encodeURIComponent(b)}">${b}</a>`).join('')}</div></div>
    <div class="mp-f"><h3>Đang giá tốt</h3><div>${featured(c).map(p => `<a href="${url(p)}"><img src="${img(p, 0, 1)}" alt="" loading="lazy" width="72" height="72"><span>${esc(p.n)}<b>${vnd(p.p)}</b></span></a>`).join('')}</div></div>
  </div>`;
};

export const header = page => `
<a class="skip" href="#main">Bỏ qua tới nội dung</a>
<div class="notice"><div class="wrap"><span><b>Bản demo</b> giao diện mới, đơn hàng không được xử lý</span><nav aria-label="Liên kết nhanh"><a href="tra-cuu.html">Tra cứu đơn hàng</a><a href="tra-cuu.html#bao-hanh">Tra cứu bảo hành</a><a href="showroom.html">Showroom</a><a href="${tel(CONTACT.hotline)}">${icon('phone')} ${CONTACT.hotline}</a></nav></div></div>
<header class="hd" id="hd">
  <div class="wrap hd-main">
    <button class="ib m-only" type="button" data-nav aria-label="Mở menu">${icon('menu')}</button>
    ${logo}
    <button class="cat-btn" type="button" id="catBtn" aria-expanded="false" aria-controls="mega">${icon('layout-grid')}<span>Danh mục</span></button>
    <form class="search" id="search" role="search" action="danh-muc.html" autocomplete="off">
      ${icon('search')}<input type="search" name="q" aria-label="Tìm sản phẩm" placeholder="Bạn cần tìm gì? Ví dụ: loa edifier, hub usb-c" role="combobox" aria-expanded="false" aria-controls="sg" aria-autocomplete="list">
      <button class="s-x" type="button" aria-label="Xoá từ khoá" hidden>${icon('x')}</button><button class="s-go" type="submit">Tìm kiếm</button>
      <div class="sg" id="sg" hidden></div>
    </form>
    <div class="hd-acts">
      <div class="act has-dd d-only"><a href="tai-khoan.html">${icon('user')}<span data-username>Tài khoản</span></a><div class="dd" data-userdd></div></div>
      <a class="act d-only" href="so-sanh.html">${icon('scale')}<span>So sánh</span><em data-n="cmp" hidden>0</em></a>
      <a class="act d-only" href="yeu-thich.html">${icon('heart')}<span>Yêu thích</span><em data-n="wish" hidden>0</em></a>
      <button class="act" type="button" data-cart aria-label="Mở giỏ hàng">${icon('shopping-cart')}<span>Giỏ hàng</span><em data-n="cart" hidden>0</em></button>
    </div>
  </div>
  <div class="hd-nav"><nav class="wrap" aria-label="Điều hướng chính">
    ${[['danh-muc.html?giam=1', 'Deal hôm nay', 'flame', 'hot'], ['danh-muc.html?c=am-thanh', 'Loa & Tai nghe'], ['danh-muc.html?c=hub', 'Hub & Chuyển đổi'], ['danh-muc.html?c=mang', 'Thiết bị mạng']].map(([h, t, i, k]) => `<a class="${k || ''}" href="${h}">${i ? icon(i) : ''}${t}</a>`).join('')}
    <div class="has-dd"><button type="button" aria-haspopup="true">Thương hiệu ${icon('chevron-down')}</button><div class="dd dd-br">${BRANDS.map(([b, n]) => `<a href="${brandUrl(b)}">${b}<small>${n}</small></a>`).join('')}</div></div>
    <a href="phan-mem.html"${page === 'phan-mem' ? ' aria-current="page"' : ''}>Phần mềm bản quyền</a>
    <a href="goc-lam-viec.html"${page === 'goc-lam-viec' ? ' aria-current="page"' : ''}>Góc làm việc</a>
    <a href="doanh-nghiep.html"${page === 'doanh-nghiep' ? ' aria-current="page"' : ''}>Khách doanh nghiệp</a>
    <a href="cam-nang.html"${page === 'cam-nang' ? ' aria-current="page"' : ''}>Cẩm nang</a>
  </nav></div>
  <div class="mega" id="mega" hidden><div class="wrap mega-in"><ul class="mega-l">${CATS.map((c, i) => `<li><a class="${i ? '' : 'on'}" href="${catUrl(c.k)}" data-cat="${c.k}">${icon(c.ic)}<span>${c.n}</span>${icon('chevron-right')}</a></li>`).join('')}</ul><div class="mega-r">${CATS.map(megaPanel).join('')}</div></div></div>
</header>
<div class="mega-bg" id="megaBg"></div>`;

const POL = [['doi-tra', 'Đổi trả hàng'], ['bao-hanh', 'Bảo hành'], ['van-chuyen', 'Vận chuyển'], ['thanh-toan', 'Thanh toán'], ['bao-mat', 'Bảo mật thông tin']];
export const footer = () => `
<section class="nl"><div class="wrap"><div><h2>Nhận tin khuyến mãi</h2><p>Deal mới từ Ugreen, Edifier, Logitech và các hãng khác, gửi qua email.</p></div><form data-newsletter novalidate><input type="email" name="email" placeholder="Email của bạn" aria-label="Email" required><button class="btn pri" type="submit">Đăng ký</button><p class="err" hidden></p></form></div></section>
<footer class="ft"><div class="wrap">
  <div class="ft-g">
    <div class="ft-a">${logo}<p>Công ty Cổ phần ADCOMPUTER. Chuyên phụ kiện, thiết bị mạng, âm thanh và phần mềm bản quyền từ năm 2007.</p><a class="ft-h" href="${tel(CONTACT.hotline)}">${icon('phone')}<span>Hotline mua hàng<b>${CONTACT.hotline}</b></span></a></div>
    <details open><summary>Sản phẩm ${icon('chevron-down')}</summary>${CATS.slice(0, 8).map(c => `<a href="${catUrl(c.k)}">${c.n}</a>`).join('')}</details>
    <details open><summary>Hỗ trợ ${icon('chevron-down')}</summary><a href="tra-cuu.html">Tra cứu đơn hàng</a><a href="tra-cuu.html#bao-hanh">Tra cứu bảo hành</a>${POL.map(([k, n]) => `<a href="chinh-sach.html?p=${k}">${n}</a>`).join('')}<a href="doanh-nghiep.html">Báo giá doanh nghiệp</a></details>
    <details open><summary>Showroom ${icon('chevron-down')}</summary><p><b>Hà Nội</b><br>Lô BT4-7 + BT4-10, KĐG Tứ Hiệp – Ngũ Hiệp, Thanh Trì<br><a href="tel:02432007957">024.3200.7957</a></p><p><b>TP. Hồ Chí Minh</b><br>266/82/18 Tô Hiến Thành, P. Hòa Hưng<br><a href="tel:0903793307">0903.793.307</a></p><a href="showroom.html">Xem bản đồ</a></details>
  </div>
  <div class="ft-b"><span>© 2026 ADComputer. Bản demo giao diện, không phải website bán hàng chính thức.</span><span class="pay"><i>COD</i><i>VietQR</i><i>VISA</i><i>MoMo</i></span></div>
</div></footer>
<nav class="tabs-m" aria-label="Thanh điều hướng di động">${[['index', 'index.html', 'house', 'Trang chủ'], ['', '#nav', 'layout-grid', 'Danh mục'], ['yeu-thich', 'yeu-thich.html', 'heart', 'Yêu thích', 'wish'], ['gio-hang', 'gio-hang.html', 'shopping-cart', 'Giỏ hàng', 'cart'], ['tai-khoan', 'tai-khoan.html', 'user', 'Tài khoản']].map(([k, h, i, t, n]) => `<a href="${h}" data-tab="${k}"${h === '#nav' ? ' data-nav' : ''}>${icon(i)}<span>${t}</span>${n ? `<em data-n="${n}" hidden>0</em>` : ''}</a>`).join('')}</nav>
<div class="fab"><button type="button" class="fab-top" aria-label="Lên đầu trang">${icon('arrow-up')}</button><div class="fab-c"><div class="fab-m"><a href="${CONTACT.zalo}" target="_blank" rel="noopener"><i class="za">Zalo</i><span>Chat Zalo<small>Tư vấn mua hàng</small></span></a><a href="${tel(CONTACT.hotline)}"><i>${icon('phone')}</i><span>${CONTACT.hotline}<small>Hotline mua hàng</small></span></a><a href="${tel(CONTACT.warranty)}"><i>${icon('shield-check')}</i><span>${CONTACT.warranty}<small>Phòng bảo hành</small></span></a></div><button type="button" class="fab-b" aria-expanded="false" aria-label="Liên hệ tư vấn">${icon('message-circle', 'a')}${icon('x', 'b')}</button></div></div>
<div class="toasts" id="toasts" role="status" aria-live="polite"></div>`;

/** Menu trượt trên di động. */
export const mobileNav = () => `<div class="dw-h">${logo}<button class="ib" type="button" data-close aria-label="Đóng">${icon('x')}</button></div><div class="dw-b mn">
  ${CATS.map(c => `<details name="mn"><summary>${icon(c.ic)}<span>${c.n}</span>${icon('chevron-down')}</summary><a href="${catUrl(c.k)}"><b>Tất cả ${c.n}</b></a>${Object.entries(c.subs).map(([k, n]) => `<a href="${catUrl(c.k, k)}">${n}</a>`).join('')}</details>`).join('')}
  <div class="mn-x"><a href="danh-muc.html?giam=1">${icon('flame')} Deal hôm nay</a><a href="phan-mem.html">${icon('key-round')} Phần mềm bản quyền</a><a href="goc-lam-viec.html">${icon('lamp-desk')} Góc làm việc</a><a href="doanh-nghiep.html">${icon('building-2')} Khách doanh nghiệp</a><a href="cam-nang.html">${icon('newspaper')} Cẩm nang</a><a href="tra-cuu.html">${icon('package')} Tra cứu đơn, bảo hành</a><a href="so-sanh.html">${icon('scale')} So sánh</a><a href="showroom.html">${icon('map-pin')} Showroom</a></div></div>
  <div class="dw-f"><a class="btn pri w" href="${tel(CONTACT.hotline)}">${icon('phone')} Gọi ${CONTACT.hotline}</a></div>`;
