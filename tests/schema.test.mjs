import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const blocks = [...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map((m) => JSON.parse(m[1]));
const org = blocks.find((b) => b['@type'] === 'Organization');

test('homepage has an Organization block linked to FNB Việt Nam', () => {
  assert.ok(org, 'no Organization JSON-LD on the page');
  assert.equal(org['@id'], 'https://cohaiphin.com/#organization');
  assert.equal(org.url, 'https://cohaiphin.com/');
  assert.equal(org.email, 'info@vietspecialtycoffee.com');
  assert.equal(org.telephone, '+84968099119');
  assert.equal(org.parentOrganization['@id'], 'https://www.vietspecialtycoffee.vn/#fnb-vietnam');
  assert.equal(org.parentOrganization.name, 'CÔNG TY CỔ PHẦN DỊCH VỤ FNB VIỆT NAM');
});
