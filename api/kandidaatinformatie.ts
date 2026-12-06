import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createHash, timingSafeEqual } from 'node:crypto';

const documents = [
  { key: 'arbeidsovereenkomst', title: 'Voorbeeldarbeidsovereenkomst', env: 'CANDIDATE_CONTRACT_URL' },
  { key: 'plaatsingsbevestiging', title: 'Voorbeeldplaatsingsbevestiging', env: 'CANDIDATE_PLACEMENT_URL' },
  { key: 'personeelshandboek', title: 'Personeelshandboek', env: 'CANDIDATE_HANDBOOK_URL' },
];
const steps = [
  ['Kennismaking en afspraken', 'We bespreken de opdracht, jouw ervaring, beschikbaarheid, salarisindicatie en contractvorm. Je ontvangt de voorlopige afspraken per mail.'],
  ['Voorstellen en selectie', 'Na jouw akkoord stellen we je voor. Bij interesse volgen één of meerdere gesprekken met de opdrachtgever.'],
  ['Uitslag en eventuele screening', 'Je hoort of je bent geselecteerd. Bij openbare inhuur kan de gunning worden gepubliceerd. Soms is een screening of VOG nodig.'],
  ['Definitieve afspraken', 'Zodra je plaatsing en de benodigde informatie zijn bevestigd, ontvang je jouw arbeidsovereenkomst en plaatsingsbevestiging. Op verzoek maken we een pro-formaloonstrook.'],
  ['Ondertekening en voorbereiding', 'Na ondertekening regelen we je indiensttreding, salarisadministratie en pensioen. Je ontvangt de praktische informatie voor je start.'],
  ['Je eerste werkdag', 'Je gaat aan de slag. Wedeploy blijft je werkgever en aanspreekpunt gedurende de opdracht.'],
];
const digest = (value: string) => createHash('sha256').update(value).digest();
function authenticated(req: VercelRequest, password: string) {
  const header = req.headers.authorization;
  if (typeof header !== 'string' || !header.startsWith('Basic ')) return false;
  const decoded = Buffer.from(header.slice(6), 'base64').toString('utf8');
  return timingSafeEqual(digest(decoded), digest('kandidaat:' + password));
}
function page() {
  return `<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Jouw traject bij Wedeploy</title><style>
  *{box-sizing:border-box}body{margin:0;color:#172b43;background:#f5f7fa;font:16px/1.65 system-ui,sans-serif}header{background:#142d4b;color:white;padding:32px max(24px,calc((100vw - 960px)/2)) 48px}header a{color:white;font-weight:700;text-decoration:none;letter-spacing:.04em}h1{font-size:clamp(32px,5vw,52px);line-height:1.12;margin:36px 0 12px;letter-spacing:-.035em}header p{max-width:650px;margin:0;color:#e0eaf6}main{max-width:960px;margin:auto;padding:40px 24px 56px;display:grid;gap:32px}h2{font-size:24px;line-height:1.2;margin:0 0 16px}h3{font-size:18px;margin:0 0 4px;line-height:1.4}p{margin:0}ol{list-style:none;padding:0;margin:0}li{display:grid;grid-template-columns:44px 1fr;gap:16px;padding:16px 0;border-bottom:1px solid #d4dce5}li:last-child{border:0}li span{font-size:24px;font-weight:650;color:#3f648b;font-variant-numeric:tabular-nums}aside{background:#e4edf6;padding:24px;border-left:3px solid #3f648b}section,aside{min-width:0}.documents{display:grid;gap:0}.documents div{padding:16px 0;border-bottom:1px solid #d4dce5}.documents a{color:#173f68;text-underline-offset:4px;font-weight:600}.muted{color:#53677c;font-size:14px}footer{border-top:1px solid #d4dce5;padding-top:24px}footer a{color:inherit}a:focus-visible{outline:3px solid #5c90bf;outline-offset:4px}
  </style></head><body><header><a href="/werken-via-wedeploy">WEDEPLOY</a><h1>Jouw traject bij Wedeploy</h1><p>Van ons eerste gesprek tot je eerste werkdag. Hier lees je wat je kunt verwachten en vind je de documenten die je vooraf kunt bekijken.</p></header><main><section><h2>Wat gebeurt er hierna?</h2><ol>${steps.map(([title, text], index) => `<li><span>${String(index+1).padStart(2,'0')}</span><div><h3>${title}</h3><p>${text}</p></div></li>`).join('')}</ol></section><aside><h2>Goed om te weten</h2><p>Iedere opdracht is anders. De volgorde en doorlooptijd kunnen verschillen. Een screening of VOG kan extra tijd kosten. Is die verplicht, dan kun je pas starten als deze succesvol is afgerond. We houden je op de hoogte, ook bij vertraging of afwijzing.</p></aside><section><h2>Documenten ter voorbereiding</h2><p>De voorbeelden geven inzicht in onze afspraken. Jouw persoonlijke voorwaarden leggen we later definitief vast.</p><div class="documents">${documents.map(doc => `<div>${process.env[doc.env] ? `<a href="/kandidaatinformatie?document=${doc.key}">${doc.title} (PDF downloaden)</a>` : `<strong>${doc.title}</strong><p class="muted">Vraag dit document op bij je contactpersoon.</p>`}</div>`).join('')}</div></section><footer>Vragen? Neem contact op met je vaste contactpersoon of mail <a href="mailto:info@wedeploy.nl">info@wedeploy.nl</a>.</footer></main></body></html>`;
}
export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'private, no-store');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'");
  if (req.method !== 'GET') return res.status(405).end();
  const password = process.env.CANDIDATE_PAGE_PASSWORD;
  if (!password || password.length < 16) return res.status(503).send('Deze pagina is nog niet beschikbaar.');
  if (!authenticated(req, password)) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Wedeploy kandidaat", charset="UTF-8"');
    return res.status(401).send('Gebruik de inloggegevens van Wedeploy.');
  }
  if (req.query.document !== undefined) {
    const document = documents.find(doc => doc.key === req.query.document);
    const source = document && process.env[document.env];
    if (!document || !source) return res.status(404).end();
    try {
      const url = new URL(source);
      if (url.protocol !== 'https:') return res.status(503).end();
      const token = process.env.CANDIDATE_DOCUMENT_TOKEN;
      const response = await fetch(url, { redirect: 'error', headers: token ? { Authorization: 'Bearer ' + token } : {}, signal: AbortSignal.timeout(8000) });
      if (!response.ok || !response.headers.get('content-type')?.toLowerCase().startsWith('application/pdf')) return res.status(503).end();
      const data = Buffer.from(await response.arrayBuffer());
      if (data.length > 4_000_000 || data.subarray(0, 5).toString() !== '%PDF-') return res.status(503).end();
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="' + document.key + '.pdf"');
      return res.status(200).send(data);
    } catch { return res.status(503).end(); }
  }
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  return res.status(200).send(page());
}
