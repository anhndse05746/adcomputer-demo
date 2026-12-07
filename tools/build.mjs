/* Sinh các trang HTML tĩnh từ khung chung: node tools/build.mjs */
import fs from 'node:fs';
import crypto from 'node:crypto';
import { header, footer } from '../assets/js/layout.js';

const PAGES = { index: 'ADComputer | Phụ kiện, thiết bị mạng, âm thanh chính hãng', 'danh-muc': 'Sản phẩm', 'san-pham': 'Sản phẩm', 'gio-hang': 'Giỏ hàng', 'thanh-toan': 'Thanh toán', 'don-hang': 'Đơn hàng', 'tai-khoan': 'Tài khoản', 'yeu-thich': 'Yêu thích', 'so-sanh': 'So sánh', 'goc-lam-viec': 'Tự phối góc làm việc', 'phan-mem': 'Phần mềm bản quyền', 'doanh-nghiep': 'Khách doanh nghiệp', 'cam-nang': 'Cẩm nang mua sắm', 'bai-viet': 'Cẩm nang', showroom: 'Showroom và liên hệ', 'tra-cuu': 'Tra cứu', 'chinh-sach': 'Chính sách', 404: 'Không tìm thấy trang' };
const root = new URL('..', import.meta.url);
const v = crypto.createHash('md5').update(fs.readFileSync(new URL('assets/css/site.css', root))).digest('hex').slice(0, 8);
for (const [k, t] of Object.entries(PAGES)) {
  fs.writeFileSync(new URL(`${k}.html`, root), `<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<meta name="robots" content="noindex,nofollow">
<meta name="theme-color" content="#0A2A5E">
<meta name="description" content="Bản demo giao diện mới của ADComputer: phụ kiện, thiết bị mạng, âm thanh và phần mềm bản quyền.">
<meta property="og:title" content="${t}${k === 'index' ? '' : ' | ADComputer'} (demo)"><meta property="og:description" content="Bản demo giao diện mới của ADComputer">
<title>${t}${k === 'index' ? '' : ' | ADComputer'}</title>${k === '404' ? '\n<base href="/adcomputer-demo/">' : ''}
<link rel="icon" href="img/icon.svg" type="image/svg+xml">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:wght@400;500;600;700;800&display=swap">
<link rel="stylesheet" href="assets/css/site.css?v=${v}">
${['ui', 'store', 'catalog', 'layout', 'icons'].map(m => `<link rel="modulepreload" href="assets/js/${m}.js">`).join('')}<link rel="modulepreload" href="data/products.js">
<script type="module" src="assets/js/pages/${k}.js" blocking="render"></script>
</head>
<body data-page="${k}">
${header(k)}
<main id="main" tabindex="-1"><noscript><p class="wrap">Vui lòng bật JavaScript để xem bản demo.</p></noscript></main>
${footer()}
</body>
</html>
`);
}
console.log(`${Object.keys(PAGES).length} trang`);
