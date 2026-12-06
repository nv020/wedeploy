import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = fileURLToPath(new URL('./dist/public/', import.meta.url));
const sitemap = await readFile(path.join(root, 'sitemap.xml'), 'utf8');
const paths = [...sitemap.matchAll(/<loc>https:\/\/www\.wedeploy\.nl([^<]*)<\/loc>/g)].map(match => match[1]);
const html = new Map(await Promise.all(paths.map(async route => [route, await readFile(path.join(root, route.slice(1), 'index.html'), 'utf8')])));
const newPaths = ['/kosten-werving-selectie', '/interim-projectmanager', '/interim-facilitair-manager'];

test('new commercial pages are rendered, linked, canonical and described in structured data', () => {
  for (const route of newPaths) {
    const page = html.get(route);
    assert(page, `Missing page: ${route}`);
    assert(page.includes(`rel="canonical" href="https://www.wedeploy.nl${route}"`));
    const graph = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? []);
    assert(graph.some(item => item['@type'] === 'Service' && item.url === `https://www.wedeploy.nl${route}`));
    assert(graph.some(item => item['@type'] === 'BreadcrumbList' && item.itemListElement.at(-1).item === `https://www.wedeploy.nl${route}`));
    assert([...html.entries()].some(([from, body]) => from !== route && body.includes(`href="${route}"`)), `Orphan: ${route}`);
    assert(page.includes('type=opdrachtgever'), `No employer CTA: ${route}`);
    assert.equal((page.match(/class="next-reading-layout"/g) ?? []).length, 1);
  }
});

test('all generated pages retain unique titles, descriptions, one heading and valid JSON-LD', () => {
  const titles = new Set();
  for (const [route, page] of html) {
    const title = page.match(/<title>([^<]+)<\/title>/)?.[1];
    assert(title && !titles.has(title), `Missing or duplicate title: ${route}`);
    titles.add(title);
    assert.match(page, /<meta name="description" content="[^"\n]+"/);
    assert.equal((page.match(/<h1(?:\s|>)/g) ?? []).length, 1, route);
    for (const match of page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) JSON.parse(match[1]);
  }
});

test('function guides link to matching recruitment services and hiring pages render their situations', () => {
  assert(html.get('/functies/facilitair-manager').includes('href="/werving-selectie-facility-management"'));
  assert(html.get('/functies/projectmanager').includes('href="/interim-projectmanager"'));
  assert(html.get('/werving-selectie-facility-management').includes('De facilitaire organisatie versterken'));
  assert(html.get('/werving-selectie-vastgoed').includes('Wanneer we kunnen helpen'));
  assert(html.get('/werving-selectie-amsterdam').includes('recruitmentbureau in Amsterdam'));
});

test('internal page links and fragment destinations exist across the generated site', () => {
  for (const [route, body] of html) {
    for (const [, href] of body.matchAll(/<a\b[^>]*\bhref="([^"]+)"/g)) {
      const target = new URL(href.replaceAll('&amp;', '&'), `https://www.wedeploy.nl${route}`);
      if (target.origin !== 'https://www.wedeploy.nl') continue;
      const destination = target.pathname.replace(/\/+$/, '') || '/';
      assert(html.has(destination), `${route} links to missing page ${href}`);
      if (target.hash) assert(html.get(destination).includes(`id="${decodeURIComponent(target.hash.slice(1))}"`), `${route} links to missing fragment ${href}`);
    }
  }
});

test('the employee page and its search data describe employment, without stale ZZP FAQ schema', () => {
  const body = html.get('/werken-via-wedeploy');
  assert.match(body, /<h1[^>]*>Werken bij Wedeploy<\/h1>/);
  assert.match(body, /<title>Werken bij Wedeploy \| Detachering &amp; detavast<\/title>/);
  const main = body.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)[1];
  assert.doesNotMatch(main, /zzp|ABU|urenregistratie|ziekmeld|verlof aanvraag/i);
  const graph = [...body.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1])['@graph'] ?? []);
  assert(!graph.some(item => item['@type'] === 'FAQPage'));
  assert.doesNotMatch(graph.find(item => item['@type'] === 'WebPage').description, /zzp/i);
});
