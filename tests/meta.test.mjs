import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const html = readFileSync(new URL('../out/index.html', import.meta.url), 'utf8');
const meta = (attr, key) => {
  const tag = html.match(new RegExp(`<meta[^>]*${attr}="${key}"[^>]*>`));
  return tag && tag[0].match(/content="([^"]*)"/)[1];
};

test('homepage declares its canonical URL', () => {
  assert.match(html, /<link rel="canonical" href="https:\/\/cohaiphin\.com"\/?>|<link rel="canonical" href="https:\/\/cohaiphin\.com\/"\/?>/);
});

test('homepage has Open Graph tags for link previews', () => {
  assert.equal(meta('property', 'og:type'), 'website');
  assert.match(meta('property', 'og:url'), /^https:\/\/cohaiphin\.com\/?$/);
  assert.equal(meta('property', 'og:site_name'), 'Cô Hai Phin Coffee');
  assert.equal(meta('property', 'og:locale'), 'vi_VN');
  assert.ok(meta('property', 'og:title'), 'no og:title');
  assert.ok(meta('property', 'og:description'), 'no og:description');
  assert.equal(meta('property', 'og:image'), 'https://cohaiphin.com/assets/lon-sua-da.jpg');
});

test('homepage has a large Twitter card', () => {
  assert.equal(meta('name', 'twitter:card'), 'summary_large_image');
  assert.equal(meta('name', 'twitter:image'), 'https://cohaiphin.com/assets/lon-sua-da.jpg');
});
