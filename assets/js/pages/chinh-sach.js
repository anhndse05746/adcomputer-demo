import { CONTACT, tel } from '../layout.js';
import { main, params, boot, crumbs } from '../ui.js';

const wait = '<p class="wait">Nội dung mẫu, chờ ADComputer xác nhận trước khi đăng chính thức.</p>';
const P = {
  'doi-tra': ['Đổi trả hàng', `<h3>Hàng giao bị rách, nát hoặc thiếu</h3><p>Đổi hoặc hoàn tiền 100%. Vui lòng kiểm tra số lượng, tem và niêm phong trước khi nhận. Khiếu nại được tiếp nhận trong 48 giờ kể từ khi nhận hàng.</p><h3>Hàng lỗi kỹ thuật</h3><p>Đổi hoặc hoàn tiền 100% khi lỗi được trung tâm kỹ thuật, trung tâm bảo hành của nhà sản xuất hoặc nhà cung cấp xác nhận.</p><h3>Thời gian đổi hàng</h3><ul><li>Nội thành Hà Nội: 12 đến 48 giờ.</li><li>Tỉnh, thành khác: 2 đến 4 ngày.</li><li>Vùng sâu, vùng xa, hải đảo: tới 7 ngày.</li></ul><p>ADComputer chịu chi phí vận chuyển. Vui lòng giữ giấy gửi hàng khi gửi qua bưu điện.</p><p>Không nhận đổi, trả vì lý do chủ quan từ phía khách hàng.</p>`],
  'bao-hanh': ['Bảo hành', `${wait}<p>Thời hạn bảo hành theo từng sản phẩm và hãng sản xuất. Bạn có thể <a href="tra-cuu.html#bao-hanh">tra cứu bảo hành</a> bằng số serial.</p><h3>Nơi tiếp nhận</h3><ul><li>Hà Nội: tầng 1, Lô BT4-7 + BT4-10, KĐG Tứ Hiệp – Ngũ Hiệp, Thanh Trì.</li><li>TP. Hồ Chí Minh: 266/82/18 Tô Hiến Thành, P. Hòa Hưng.</li></ul><p>Phòng bảo hành: <a href="${tel(CONTACT.warranty)}">${CONTACT.warranty}</a>.</p>`],
  'van-chuyen': ['Vận chuyển', `${wait}<p>Sau khi bạn đặt hàng, nhân viên gọi xác nhận, báo phí và thời gian giao dự kiến. Bạn có thể nhận hàng miễn phí tại showroom Hà Nội hoặc TP. Hồ Chí Minh.</p>`],
  'thanh-toan': ['Thanh toán', `${wait}<ul><li>Thanh toán khi nhận hàng (COD).</li><li>Chuyển khoản ngân hàng qua VietQR.</li><li>Thẻ VISA, Mastercard hoặc ví điện tử.</li></ul><p>Đơn công ty được xuất hoá đơn VAT.</p>`],
  'bao-mat': ['Bảo mật thông tin', `<h3>Thông tin được thu thập</h3><p>Họ tên, địa chỉ, số điện thoại, email, thông tin công ty và lịch sử mua hàng, để phục vụ mua hàng và chăm sóc khách hàng.</p><h3>Mục đích sử dụng</h3><p>Giới thiệu sản phẩm, chương trình khuyến mại, nâng cao dịch vụ và giải quyết bảo hành hoặc tranh chấp.</p><h3>Quảng cáo</h3><p>Website và đối tác như Google, Facebook có thể dùng cookie để hiển thị quảng cáo phù hợp.</p><h3>Cam kết</h3><p>Không bán hay trao đổi thông tin cho bên thứ ba, trừ khi pháp luật yêu cầu.</p><p class="wait">Riêng bản demo này không thu thập và không gửi dữ liệu của bạn đi đâu.</p>`],
};
const k = P[params().get('p')] ? params().get('p') : 'doi-tra';
document.title = `${P[k][0]} | ADComputer`;
main().innerHTML = `${crumbs([['Chính sách'], [P[k][0]]])}<div class="wrap acc"><aside class="bx"><nav>${Object.entries(P).map(([x, [t]]) => `<a href="chinh-sach.html?p=${x}"${x === k ? ' aria-current="page"' : ''}>${t}</a>`).join('')}</nav></aside><article class="bx rich"><h1>${P[k][0]}</h1>${P[k][1]}</article></div>`;
boot();
