import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = (file) => readFileSync(new URL(`../out/${file}`, import.meta.url), 'utf8');

test('robots.txt allows crawling and points to the sitemap', () => {
  const robots = read('robots.txt');
  assert.match(robots, /User-Agent: \*/);
  assert.match(robots, /Allow: \//);
  assert.match(robots, /Sitemap: https:\/\/cohaiphin\.com\/sitemap\.xml/);
});

test('sitemap.xml lists the homepage', () => {
  const sitemap = read('sitemap.xml');
  assert.match(sitemap, /<urlset /);
  assert.ok(sitemap.includes('<loc>https://cohaiphin.com/</loc>'));
});
