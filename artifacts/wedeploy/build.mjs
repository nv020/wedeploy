import { build } from 'vite';
import assert from 'node:assert/strict';
import sharp from 'sharp';
import { readFile, writeFile, mkdir, rm } from 'node:fs/promises';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const root = import.meta.dirname;
process.env.NODE_ENV = 'production';
// A renamed landing page must not survive as stale HTML in repeated builds.
await rm(path.join(root, 'dist/public'), { recursive: true, force: true });
await build({ configFile: path.join(root, 'vite.config.ts') });
await build({ configFile: path.join(root, 'vite.config.ts'), build: { ssr: path.join(root, 'src/entry-server.tsx'), outDir: path.join(root, 'dist/server'), emptyOutDir: true } });
const { render, pages, siteUrl, vacancies, publicVacancies, diensten, knowledgeArticles, functionPages, hiringPages, commercialPages } = await import(pathToFileURL(path.join(root, 'dist/server/entry-server.js')).href);
const output = path.join(root, 'dist/public');
const template = await readFile(path.join(output, 'index.html'), 'utf8');
const escape = value => value.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const decode = value => value.replace(/&(?:amp|quot|lt|gt|#x27|#39);/g, entity => ({ '&amp;': '&', '&quot;': '"', '&lt;': '<', '&gt;': '>', '&#x27;': "'", '&#39;': "'" })[entity]);
const sitemapImages = new Map();
const imageMetadata = new Map();
const titles = new Set(), descriptions = new Set(), urls = new Set();
const attrs = markup => Object.fromEntries([...markup.matchAll(/([\w:-]+)="([^"]*)"/g)].map(([, key, value]) => [key, decode(value)]));
const plainText = markup => decode(markup.replace(/<[^>]*>/g, '')).replace(/\s+/g, ' ').trim();
// Collect every editorial photograph and portrait actually present in the rendered page.
async function pagePhotos(markup, route) {
  const main = markup.match(/<main\b[^>]*>([\s\S]*?)<\/main>/)?.[1] ?? '';
  const photos = new Map();
  for (const [, attributes] of main.matchAll(/<img\b([^>]*)>/g)) {
    const image = attrs(attributes);
    assert(image.alt?.trim(), 'Missing image alternative text on ' + route + ': ' + image.src);
    assert(image.src?.startsWith('/'), 'Image is not hosted on this site: ' + image.src);
    if (!imageMetadata.has(image.src)) imageMetadata.set(image.src, await sharp(path.join(output, image.src.slice(1))).metadata());
    const size = imageMetadata.get(image.src);
    assert(size.width > 0 && size.height > 0, 'Invalid image: ' + image.src);
    const url = new URL(image.src, siteUrl).href;
    photos.set(url, { '@type': 'ImageObject', url, contentUrl: url, width: size.width, height: size.height, description: image.alt });
  }
  return [...photos.values()];
}
function visibleFAQs(markup) {
  const questions = new Map();
  for (const [, attributes, details] of markup.matchAll(/<details\b([^>]*)>([\s\S]*?)<\/details>/g)) {
    if (!attrs(attributes).class?.split(/\s+/).includes('faq-item')) continue;
    const question = plainText(details.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/)?.[1] ?? '').replace(/\s*\+$/, '');
    const answer = plainText(details.match(/<p\b[^>]*>([\s\S]*?)<\/p>/)?.[1] ?? '');
    if (question && answer) questions.set(question, { '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } });
  }
  return [...questions.values()];
}
const brandPreviewPath = '/og-wedeploy-20261227-v2.jpg';
const brandPreview = await sharp(path.join(output, brandPreviewPath.slice(1))).metadata();
assert.equal(brandPreview.width, 1200);
assert.equal(brandPreview.height, 630);
assert.equal(brandPreview.format, 'jpeg');
for (const page of pages) {
  const url = siteUrl + (page.path === '/' ? '/' : page.path);
  const markup = render(page.path);
  assert(!urls.has(url), 'Duplicate canonical ' + url); urls.add(url);
  assert(page.title?.trim() && !titles.has(page.title), 'Missing or duplicate title ' + page.path); titles.add(page.title);
  assert(page.description?.trim() && !descriptions.has(page.description), 'Missing or duplicate description ' + page.path); descriptions.add(page.description);
  assert.equal((markup.match(/<h1(?:\s|>)/g) ?? []).length, 1, 'Expected one H1: ' + page.path);
  const photos = await pagePhotos(markup, page.path);
  const photo = photos[0];
  if (photos.length) sitemapImages.set(page.path, photos.map(image => image.contentUrl));
  const job = publicVacancies.find(job => page.path === `/vacatures/${job.slug}`);
  const openJob = job && vacancies.some(vacancy => vacancy.slug === job.slug);
  const role = functionPages.find(item => page.path === item.path);
  const article = knowledgeArticles.find(item => page.path === `/kennisbank/${item.slug}`);
  const commercial = commercialPages.find(item => page.path === item.path);
  const hiring = hiringPages.find(item => page.path === '/' + item.slug);
  let html = template.replace(/<title>[^<]*<\/title>/, `<title>${escape(page.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*("\s*\/?>)/, `$1${escape(page.description)}$2`)
    .replace(/(<link rel="canonical" href=")[^"]*("\s*\/?>)/, `$1${url}$2`)
    .replace(/(<meta property="og:url" content=")[^"]*("\s*\/?>)/, `$1${url}$2`);
  if (page.path !== '/') for (const attribute of ['property="og:title"', 'name="twitter:title"']) html = html.replace(new RegExp(`(<meta ${attribute} content=")[^"]*("\\s*\\/?>)`), `$1${escape(page.title)}$2`);
  if (page.path !== '/') for (const attribute of ['property="og:description"', 'name="twitter:description"']) html = html.replace(new RegExp(`(<meta ${attribute} content=")[^"]*("\\s*\\/?>)`), `$1${escape(page.description)}$2`);
  assert(html.includes('property="og:image" content="' + siteUrl + brandPreviewPath + '"'), 'Missing branded preview: ' + page.path);
  assert(html.includes('name="twitter:image" content="' + siteUrl + brandPreviewPath + '"'), 'Missing X preview: ' + page.path);
  assert(html.includes('rel="canonical" href="' + url + '"'), 'Canonical mismatch: ' + page.path);
  const graph = [{ '@type': 'WebPage', '@id': url + '#webpage', url, name: page.title, description: page.description, inLanguage: 'nl-NL', isPartOf: { '@id': siteUrl + '/#website' }, about: { '@id': siteUrl + '/#organization' } }];
  // Social previews deliberately use the branded 1200 × 630 JPEG on every URL.
  // Search engines still receive visible page photographs in ImageObject and the sitemap.
  if (photo) graph[0].primaryImageOfPage = photo;
  const faqs = visibleFAQs(markup);
  if (faqs.length) graph.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faqs });
  if (page.path !== '/') graph.push({ '@type': 'BreadcrumbList', itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl + '/' }, ...((article || role || hiring || commercial || job) ? [{ '@type': 'ListItem', position: 2, name: commercial ? commercial.parent.label : article ? 'Kennisbank' : role ? 'Functies' : job ? 'Vacatures & opdrachten' : 'Werving & selectie', item: siteUrl + (commercial ? commercial.parent.href : article ? '/kennisbank' : role ? '/functies' : job ? '/vacatures' : '/werving-selectie') }] : []), { '@type': 'ListItem', position: (article || role || hiring || commercial || job) ? 3 : 2, name: page.label, item: url }] });
  if (article) {
    graph.push({ '@type': 'Article', '@id': url + '#article', headline: article.title, description: article.description, image: [siteUrl + article.image.src], dateModified: article.updated, inLanguage: 'nl-NL', author: { '@id': siteUrl + '/#organization' }, publisher: { '@id': siteUrl + '/#organization' }, mainEntityOfPage: { '@id': url + '#webpage' } });
    html = html.replace('property="og:type" content="website"', 'property="og:type" content="article"');
  }
  if (page.path === '/kennisbank') graph.push({ '@type': 'CollectionPage', '@id': url + '#collection', name: 'Kennisbank Wedeploy', mainEntity: { '@type': 'ItemList', itemListElement: knowledgeArticles.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: siteUrl + '/kennisbank/' + item.slug })) } });
  if (role) {
    graph.push({ '@type': 'Article', '@id': url + '#article', headline: role.heading, description: role.intro, image: [siteUrl + role.image.src], dateModified: role.updated, inLanguage: 'nl-NL', author: { '@id': siteUrl + '/#organization' }, publisher: { '@id': siteUrl + '/#organization' }, mainEntityOfPage: { '@id': url + '#webpage' }, about: { '@type': 'Occupation', name: role.title, description: role.definition[0] } });
    html = html.replace('property="og:type" content="website"', 'property="og:type" content="article"');
  }
  if (page.path === '/functies') graph.push({ '@type': 'CollectionPage', '@id': url + '#collection', name: 'Functies bij Wedeploy', mainEntity: { '@type': 'ItemList', itemListElement: functionPages.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.title, url: siteUrl + item.path })) } });
  const service = Object.values(diensten).find(service => service.path === page.path);
  if (service) {
    graph.push({ '@type': 'Service', '@id': url + '#service', name: service.label, serviceType: service.label, description: page.description, url, provider: { '@id': siteUrl + '/#organization' }, areaServed: { '@type': 'Country', name: 'Nederland' } });
  }
  if (hiring) {
    graph.push({ '@type': 'Service', '@id': url + '#service', name: hiring.label, serviceType: hiring.label, description: page.description, url, image: siteUrl + hiring.image.src, provider: { '@id': siteUrl + '/#organization' }, areaServed: hiring.sector ? { '@type': 'Country', name: 'Nederland' } : { '@type': 'City', name: 'Amsterdam' } });
  }
  if (commercial) {
    graph.push({ '@type': 'Service', '@id': url + '#service', name: commercial.label, serviceType: commercial.path === '/kosten-werving-selectie' ? 'Werving & selectie' : commercial.label, description: page.description, url, provider: { '@id': siteUrl + '/#organization' }, areaServed: { '@type': 'Country', name: 'Nederland' } });
  }
  const sectorServices = {
    '/projectmanagement': 'Werving en detachering voor projectmanagement en PMO',
    '/facility-management': 'Werving en detachering voor facility management',
    '/vastgoed': 'Werving en detachering voor vastgoed en huisvesting',
    '/technisch-beheer': 'Werving en detachering voor technisch beheer',
    '/opdrachtgevers': 'Recruitment en personeelsbemiddeling',
  };
  if (sectorServices[page.path]) graph.push({ '@type': 'Service', '@id': url + '#service', name: sectorServices[page.path], serviceType: sectorServices[page.path], description: page.description, url, provider: { '@id': siteUrl + '/#organization' }, areaServed: { '@type': 'Country', name: 'Nederland' } });
  if (openJob) graph.push({ '@type': 'JobPosting', '@id': url + '#job', url, title: job.title, description: `<p>${escape(job.intro)}</p><h2>Werkzaamheden</h2><ul>${job.responsibilities.map(item => `<li>${escape(item)}</li>`).join('')}</ul><h2>Eisen</h2><ul>${job.requirements.map(item => `<li>${escape(item)}</li>`).join('')}</ul><h2>Voorwaarden</h2><ul>${job.benefits.map(item => `<li>${escape(item)}</li>`).join('')}</ul>`, datePosted: job.published, validThrough: job.deadline, employmentType: job.employmentType, identifier: { '@type': 'PropertyValue', name: 'Wedeploy', value: job.reference }, hiringOrganization: { '@type': 'Organization', name: job.employer }, jobLocation: { '@type': 'Place', address: { '@type': 'PostalAddress', addressLocality: job.location, addressCountry: 'NL' } } });
  const mainEntity = graph.find(item => ['Service', 'Article', 'JobPosting', 'CollectionPage'].includes(item['@type']));
  if (mainEntity?.['@id']) graph[0].mainEntity = { '@id': mainEntity['@id'] };
  html = html.replace('</head>' , `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replaceAll('<', '\\u003c')}</script>\n</head>`)
    .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
  const directory = page.path === '/' ? output : path.join(output, page.path.slice(1));
  await mkdir(directory, { recursive: true });
  await writeFile(path.join(directory, 'index.html'), html);
}
await writeFile(path.join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n${pages.map(page => `  <url><loc>${siteUrl}${page.path === '/' ? '/' : page.path}</loc>${sitemapImages.has(page.path) ? sitemapImages.get(page.path).map(imageUrl => `<image:image><image:loc>${escape(imageUrl)}</image:loc></image:image>`).join('') : ''}</url>`).join('\n')}\n</urlset>\n`);
console.log(`Generated and validated full HTML, metadata and sitemap for ${pages.length} pages with ${imageMetadata.size} unique visible images.`);
