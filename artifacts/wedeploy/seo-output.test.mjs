import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import sharp from 'sharp';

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

test('every page uses the branded share image and indexes all visible photographs with accurate alt text and dimensions', async () => {
  const attributes = tag => Object.fromEntries([...tag.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, value]));
  const decode = value => value.replaceAll('&quot;', '"').replaceAll('&#x27;', "'").replaceAll('&amp;', '&').replaceAll('&lt;', '<').replaceAll('&gt;', '>');
  const sizes = new Map(), descriptions = new Set();
  const brandUrl = 'https://www.wedeploy.nl/og-wedeploy-20261223-v2.jpg';
  const brand = await sharp(path.join(root, new URL(brandUrl).pathname.slice(1))).metadata();
  assert.equal(brand.format, 'jpeg');
  assert.equal(brand.width, 1200);
  assert.equal(brand.height, 630);
  for (const [route, page] of html) {
    const graph = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? []);
    const primary = graph.find(item => item['@type'] === 'WebPage').primaryImageOfPage;
    const main = page.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
    const photographs = [...main.matchAll(/<img\b[^>]*>/g)].map(([tag]) => attributes(tag));
    for (const photo of photographs) assert(photo.alt?.trim(), 'Missing alt: ' + route + ' ' + photo.src);
    const metadata = new Map([...page.matchAll(/<meta\b[^>]*>/g)].map(([tag]) => {
      const values = attributes(tag); return [values.property ?? values.name, decode(values.content ?? '')];
    }));
    assert(metadata.get('description') && !descriptions.has(metadata.get('description')), 'Duplicate description: ' + route);
    descriptions.add(metadata.get('description'));
    for (const name of ['og:image', 'og:image:secure_url', 'twitter:image']) assert.equal(metadata.get(name), brandUrl, route + ': ' + name);
    for (const name of ['og:image:alt', 'twitter:image:alt']) assert(metadata.get(name)?.includes('Wij verbinden organisaties met de juiste mensen'), route + ': ' + name);
    assert.equal(Number(metadata.get('og:image:width')), 1200);
    assert.equal(Number(metadata.get('og:image:height')), 630);
    assert.equal(metadata.get('og:image:type'), 'image/jpeg');
    assert.equal(metadata.get('og:url'), 'https://www.wedeploy.nl' + route);
    const entry = sitemap.match(new RegExp('<url><loc>https://www\\.wedeploy\\.nl' + route.replace(/[.*+?^\$\{\}()|[\]\\]/g, '\\$&') + '</loc>([\\s\\S]*?)</url>'))?.[1];
    if (!photographs.length) { assert.equal(primary, undefined, route); continue; }
    assert(primary, 'No preferred photo: ' + route);
    const photograph = photographs.find(image => 'https://www.wedeploy.nl' + decode(image.src) === primary.contentUrl);
    assert(photograph, 'Preferred photo absent: ' + route);
    assert.equal(primary.description, decode(photograph.alt), route);
    if (!sizes.has(primary.contentUrl)) sizes.set(primary.contentUrl, await sharp(path.join(root, new URL(primary.contentUrl).pathname.slice(1))).metadata());
    const dimensions = sizes.get(primary.contentUrl);
    assert.equal(primary.width, dimensions.width, route);
    assert.equal(primary.height, dimensions.height, route);
    for (const image of photographs) assert(entry?.includes('<image:loc>https://www.wedeploy.nl' + decode(image.src) + '</image:loc>'), 'Image missing from sitemap: ' + route);
  }
});

test('FAQ schema is based on visible FAQ items and sector pages have service data', () => {
  for (const [route, page] of html) {
    const graph = [...page.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)]
      .flatMap(match => JSON.parse(match[1])['@graph'] ?? []);
    const count = [...page.matchAll(/<details\b[^>]*class="[^"]*\bfaq-item\b[^"]*"/g)].length;
    const faq = graph.find(item => item['@type'] === 'FAQPage');
    assert.equal(faq?.mainEntity?.length ?? 0, count, route);
    if (['/projectmanagement','/facility-management','/vastgoed','/technisch-beheer','/opdrachtgevers'].includes(route)) assert(graph.some(item => item['@type'] === 'Service'), route);
  }
});
