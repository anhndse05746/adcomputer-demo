import { icon } from '../icons.js';
import { store } from '../store.js';
import { main, params, boot, crumbs, empty } from '../ui.js';
import { orderFull } from '../order-view.js';

const o = store.get().orders.find(x => x.code === params().get('ma'));
main().innerHTML = o ? `${crumbs([['Tài khoản', 'tai-khoan.html'], ['Đơn ' + o.code]])}<div class="wrap nar">${params().get('moi') ? `<div class="ok-h"><span>${icon('check')}</span><h1>Đặt hàng thành công</h1><p>Cảm ơn ${o.name.replace(/[<>&"]/g, '')}. Trên website thật, nhân viên sẽ gọi xác nhận đơn.<br><small>Bản demo: đơn này chỉ lưu trên trình duyệt của bạn.</small></p></div>` : ''}${orderFull(o)}<div class="cen"><a class="btn pri" href="index.html">Tiếp tục mua sắm</a><a class="btn" href="tai-khoan.html#don-hang">Đơn hàng của tôi</a></div></div>` : `<div class="wrap">${empty('package', 'Không tìm thấy đơn hàng', 'Đơn demo chỉ lưu trên trình duyệt đã đặt.')}</div>`;
boot();
