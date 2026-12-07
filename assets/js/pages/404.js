import { deals } from '../catalog.js';
import { main, boot, rail, empty } from '../ui.js';

main().innerHTML = `<div class="wrap">${empty('search', 'Không tìm thấy trang', 'Đường dẫn này không tồn tại hoặc đã được đổi.', '<a class="btn pri" href="index.html">Về trang chủ</a>')}</div>${rail('d', 'Có thể bạn quan tâm', deals().slice(0, 10), 'danh-muc.html?giam=1')}`;
boot();
