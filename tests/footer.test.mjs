import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const footer = html.slice(html.indexOf('<footer'), html.indexOf('</footer>') + 9);

test('footer has the company identity block', () => {
  for (const text of [
    'CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM',
    'MST: 0317244534 – Giấy CNĐKDN do Sở Kế hoạch và Đầu tư TP. Hồ Chí Minh cấp lần đầu ngày 12/04/2022',
    '96 Đường số 6, Phường Bình Trưng, Thành phố Hồ Chí Minh, Việt Nam',
    '0968 099 119',
    'href="tel:+84968099119"',
    'href="mailto:info@vietspecialtycoffee.com"',
    'Thứ 2 – Thứ 6: 8h00 – 17h00; Thứ 7: 8h00 – 12h00',
    '© 2026 Cô Hai Phin. Thương hiệu thuộc Công ty Cổ phần Dịch vụ FNB Việt Nam.',
  ]) assert.ok(footer.includes(text), `footer is missing: ${text}`);
});

test('footer links the sister brands', () => {
  for (const href of [
    'https://hapiicoffee.com.vn/',
    'https://elyscoffee.vn/',
    'https://moncha.vn/',
    'https://www.vietspecialtycoffee.vn/',
  ]) assert.ok(footer.includes(`href="${href}"`), `footer is missing link: ${href}`);
  assert.ok(footer.includes('Thương hiệu của FNB Việt Nam'));
});

test('no page link uses the old ELYS address', () => {
  assert.ok(!html.includes('admin@elyscoffee.vn'));
  assert.ok(html.includes('href="mailto:info@vietspecialtycoffee.com?subject=Co%20Hai%20Phin%20coffee%20gifts%20-%20where%20to%20buy"'));
});
