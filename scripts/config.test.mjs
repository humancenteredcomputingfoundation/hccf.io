import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readdir, readFile } from 'node:fs/promises';
const root = new URL('../', import.meta.url);
const config = JSON.parse(await readFile(new URL('vercel.json', root), 'utf8'));
test('one HTML entry point, no generated HTML in public', async () => {
  assert((await readFile(new URL('index.html',root),'utf8')).includes('/src/main.tsx'));
  const files = await readdir(new URL('public/', root), {recursive:true});
  assert.equal(files.filter(f => f.endsWith('.html')).length, 0);
});
test('WordPress proxy and SPA routes', () => {
  assert.equal(config.rewrites[0].source, '/api/wordpress/posts');
  assert.equal(config.rewrites[1].destination, '/index.html');
  const matcher = new RegExp('^'+config.rewrites[1].source.replace('/:path(', '/(')+'$');
  for (const path of ['/about','/waitlist','/waitlist/','/blog/test-post/','/2026/07/06/article/','/unknown']) assert(matcher.test(path),path);
  for (const path of ['/assets/logo.png','/src/main.tsx','/api/wordpress/posts','/dot-self.pdf','/wp-content/uploads/file.pdf']) assert(!matcher.test(path),path);
});
test('permanent crowdfunding and legacy redirects', () => {
  const redirect = config.redirects[0];
  assert(new RegExp('^'+redirect.has[0].value+'$').test('crowdfunding.example.org'));
  assert.equal(redirect.statusCode,301);
  assert.equal(redirect.destination,'https://www.zeffy.com/en-US/donation-form/donate-to-change-lives-13253');
  for (const route of ['/self','/gtld-journey']) assert(config.redirects.some(r=>r.source===route&&r.destination==='/self-gtld'&&r.statusCode===301));
});

test('waitlist route, correct Zeffy form and separate campaign', async () => {
  const app = await readFile(new URL('src/App.tsx',root),'utf8');
  const page = await readFile(new URL('src/pages/WaitlistPage.tsx',root),'utf8');
  const site = await readFile(new URL('src/services/siteConfig.ts',root),'utf8');
  assert(app.includes("{ path: '/waitlist', Component: WaitlistPage }"));
  assert(site.includes('/en-US/embed/newsletter-form/join-the-self-waitlist'));
  assert(site.includes('/en-US/donation-form/self-help-build-a-more-human-centered-internet'));
  assert(page.includes('does not grant priority or ownership'));
  assert(page.includes('A donation is not required to join the waitlist.'));
  assert(page.includes('to="/self-gtld"'));
});
