import type { VercelRequest, VercelResponse } from '@vercel/node';
import { createHash, timingSafeEqual, randomBytes } from 'node:crypto';

// Temporary, high-entropy private demo credential; only its one-way hash is committed.
// Set WEDEPLOY_WERKPROFIEL_HASH (SHA-256 hex) to rotate the credential without a code change.
const defaultHash = '6be5a5d4b0de26f7c369d074e981d9ed13836dd32c124aa9714b5705b25aaf13';
const groups = [
  {
    "title": "Werkstijl",
    "description": "Hoe organiseer je dagelijkse werkzaamheden?",
    "questions": [
      [
        "Wat helpt jou om aan een nieuwe taak te beginnen?",
        "Een duidelijk plan",
        "Een eerste verkenning",
        "Samen afstemmen",
        "Hangt af van de taak"
      ],
      [
        "Hoe verdeel je je tijd het liefst?",
        "Langere blokken met focus",
        "Afwisselende korte taken",
        "Een combinatie",
        "Geen vaste voorkeur"
      ],
      [
        "Hoe wil je prioriteiten bepalen?",
        "Zelf keuzes maken",
        "Samen bespreken",
        "Vanuit afgesproken kaders",
        "Hangt af van de situatie"
      ],
      [
        "Wanneer werk je het prettigst aan een project?",
        "Met duidelijke mijlpalen",
        "Met ruimte om te experimenteren",
        "Met korte afstemmingen",
        "Een combinatie"
      ],
      [
        "Wat doe je bij een wijziging in de planning?",
        "Eerst overzicht maken",
        "Direct alternatieven uitproberen",
        "Eerst afstemmen met betrokkenen",
        "Hangt af van de impact"
      ],
      [
        "Geef een voorbeeld van een werkdag die voor jou goed werkt."
      ]
    ]
  },
  {
    "title": "Samenwerking",
    "description": "Wat zoek je in samenwerking met anderen?",
    "questions": [
      [
        "Hoe werk je het liefst samen?",
        "Veel gezamenlijk overleg",
        "Zelfstandig met afstemmomenten",
        "In duo’s of kleine teams",
        "Afhankelijk van het werk"
      ],
      [
        "Welke rol pak je graag in een team?",
        "Coördineren",
        "Inhoudelijk bijdragen",
        "Verbinden en ondersteunen",
        "Wisselt per team"
      ],
      [
        "Hoe ontvang je het liefst feedback?",
        "Direct in het moment",
        "In een gepland gesprek",
        "Schriftelijk met tijd voor reflectie",
        "Een combinatie"
      ],
      [
        "Hoe bespreek je een verschil van mening?",
        "Rechtstreeks in gesprek",
        "Eerst de informatie verzamelen",
        "Samen zoeken naar opties",
        "Afhankelijk van het onderwerp"
      ],
      [
        "Hoe wil je informatie uitwisselen?",
        "Korte gesprekken",
        "Schriftelijke updates",
        "Vaste overlegmomenten",
        "Een combinatie"
      ],
      [
        "Wat waardeer je vooral aan collega’s met wie je goed samenwerkt?"
      ]
    ]
  },
  {
    "title": "Verantwoordelijkheid",
    "description": "Welke afspraken en ruimte helpen jou?",
    "questions": [
      [
        "Welke mate van autonomie past bij jouw gewenste rol?",
        "Zelf richting en aanpak bepalen",
        "Vrijheid binnen duidelijke doelen",
        "Regelmatig afstemmen",
        "Hangt af van de ervaring met het werk"
      ],
      [
        "Hoe wil je worden begeleid bij een nieuwe functie?",
        "Een duidelijk inwerkplan",
        "Een vast aanspreekpunt",
        "Ruimte om zelf te verkennen",
        "Een combinatie"
      ],
      [
        "Waar haal je het meeste plezier uit?",
        "Uitvoering en resultaten",
        "Regie en overzicht",
        "Specialistische inhoud",
        "Mensen ondersteunen"
      ],
      [
        "Wat voor beslissingen neem je graag?",
        "Operationele keuzes",
        "Projectmatige keuzes",
        "Strategische keuzes",
        "Geen specifieke voorkeur"
      ],
      [
        "Hoe wil je verwachtingen afspreken?",
        "Concrete resultaten",
        "Duidelijke verantwoordelijkheden",
        "Regelmatige evaluaties",
        "Een combinatie"
      ],
      [
        "Welke verantwoordelijkheid zou je in je volgende functie graag pakken?"
      ]
    ]
  },
  {
    "title": "Motivatie en ontwikkeling",
    "description": "Waar wil je naartoe met je werk?",
    "questions": [
      [
        "Wat zoek je vooral in een volgende stap?",
        "Meer inhoudelijke verdieping",
        "Meer verantwoordelijkheid",
        "Nieuwe omgeving of opdracht",
        "Continuïteit en stabiliteit"
      ],
      [
        "Welke werkzaamheden geven je het meeste energie?",
        "Problemen oplossen",
        "Projecten realiseren",
        "Relaties en dienstverlening",
        "Structuur en kwaliteit verbeteren"
      ],
      [
        "Hoe leer je het liefst iets nieuws?",
        "Door het zelf te doen",
        "Samenwerken met ervaren collega’s",
        "Een opleiding of training",
        "Een combinatie"
      ],
      [
        "Wat wil je vaker terugzien in je werk?",
        "Uitdaging",
        "Afwisseling",
        "Rust en overzicht",
        "Samenwerking"
      ],
      [
        "Wat maakt een werkomgeving aantrekkelijk?",
        "Duidelijke doelen",
        "Ruimte voor initiatief",
        "Een betrokken team",
        "Ontwikkelmogelijkheden"
      ],
      [
        "Welke nieuwe ervaring wil je de komende tijd opdoen?"
      ]
    ]
  },
  {
    "title": "Werkomgeving en richting",
    "description": "Wat past bij de omstandigheden waarin je wilt werken?",
    "questions": [
      [
        "In welk type omgeving werk je graag?",
        "Een kleinere organisatie",
        "Een grotere organisatie",
        "Een projectorganisatie",
        "Geen vaste voorkeur"
      ],
      [
        "Welke mate van verandering spreekt je aan?",
        "Een stabiele inrichting",
        "Een omgeving in ontwikkeling",
        "Een combinatie",
        "Geen voorkeur"
      ],
      [
        "Welke vorm van inzet past bij je huidige wensen?",
        "Een vaste functie",
        "Een tijdelijke opdracht",
        "Detachering",
        "Ik sta open voor meerdere vormen"
      ],
      [
        "Welke werkindeling spreekt je aan?",
        "Voornamelijk op locatie",
        "Hybride",
        "Voornamelijk op afstand",
        "Hangt af van de functie"
      ],
      [
        "Wat bespreek je graag vooraf over een nieuwe rol?",
        "Taken en verwachtingen",
        "Samenwerking en aansturing",
        "Arbeidsvoorwaarden en werkafspraken",
        "Alle drie"
      ],
      [
        "Wat zou je tijdens een intake verder willen bespreken?"
      ]
    ]
  }
];
const style = ":root{color-scheme:light;font-family:'Plus Jakarta Sans',system-ui,sans-serif;color:#172f4d;background:#f3f6f9;line-height:1.55}*{box-sizing:border-box}body{margin:0}header{background:#172f4d;color:white;padding:1rem max(1.25rem,calc((100vw - 760px)/2));display:flex;align-items:center;justify-content:space-between;gap:12px}header strong{font-size:1.4rem;letter-spacing:-.06em}header span{font-size:.875rem;color:#c9dff0}main{max-width:760px;margin:0 auto;padding:1.5rem 1rem 4rem}.notice{font-size:.875rem;line-height:1.6;color:#415a70;margin:0 0 1.5rem}.note{font-size:.875rem;color:#415a70}.panel{background:white;border:1px solid #d6e1ea;border-radius:12px;padding:clamp(1rem,4vw,2.4rem)}.progressline{display:flex;align-items:center;gap:1rem;margin-bottom:1.25rem;color:#415a70;font-size:.875rem}progress{width:100%;height:8px;accent-color:#2874a9}h1{font-size:clamp(1.8rem,5vw,2.45rem);line-height:1.15;letter-spacing:-.045em;margin:0}h2{font-size:1.4rem;margin:0 0 1rem}h3{font-size:1rem;margin:1rem 0 .25rem}.intro{margin:.75rem 0 1.5rem;color:#415a70}fieldset{border:0;padding:0;margin:0 0 1.5rem;min-width:0}legend{font-weight:700;margin-bottom:.65rem;line-height:1.35}.option{display:flex;align-items:center;gap:.7rem;border:1px solid #dae3ec;border-radius:7px;padding:.7rem .8rem;margin:.4rem 0;cursor:pointer;min-height:44px}.option:has(input:checked){border-color:#2874a9;background:#e8f4fd}.option input{accent-color:#2874a9;width:18px;height:18px;flex-shrink:0}textarea{width:100%;border:1px solid #aebfce;background:white;color:#172f4d;border-radius:7px;padding:.8rem;margin-top:.4rem;font:inherit;resize:vertical}button{border:1px solid #b1c2d1;min-height:44px;padding:.75rem 1rem;border-radius:100px;font:inherit;font-weight:650;color:#172f4d;background:white;cursor:pointer}button:disabled{opacity:.45;cursor:default}#next,.controls button:first-child{background:#172f4d;color:white;border-color:#172f4d}button:focus-visible,input:focus-visible,textarea:focus-visible{outline:3px solid #357fba;outline-offset:3px}#actions,.controls{display:flex;gap:.7rem;flex-wrap:wrap;justify-content:space-between;margin-top:1.5rem}#actions[hidden]{display:none}.report-section{border-top:1px solid #dae3ec;padding:1.2rem 0}.report-section p{white-space:pre-wrap;margin:0;overflow-wrap:anywhere}.report-section .followup{padding:.75rem;background:#edf5fb;margin-top:1rem;font-weight:600}.controls{justify-content:flex-start}@media print{header,.notice,.progressline,.controls,#actions,.note{display:none!important}body,main,.panel{background:white;margin:0;border:0;padding:0;max-width:none}.report-section{break-inside:avoid}}";
const script = "let groupIndex=0;\nconst answers=groups.map(g=>g.questions.map(()=>null));\nconst area=document.getElementById('area'), back=document.getElementById('back'), next=document.getElementById('next'), progress=document.getElementById('progress'), step=document.getElementById('step'), actions=document.getElementById('actions');\nfunction node(tag,text,cls){const el=document.createElement(tag);if(text!==undefined)el.textContent=text;if(cls)el.className=cls;return el}\nfunction render(){\n  const group=groups[groupIndex];area.replaceChildren();step.textContent='Onderdeel '+(groupIndex+1)+' van '+groups.length;progress.value=groupIndex+1;\n  area.append(node('h1',group.title),node('p',group.description,'intro'));\n  group.questions.forEach((question,i)=>{\n    const field=node('fieldset');const legend=node('legend',question[0]);field.append(legend);\n    if(question.length===1){const label=node('label','Optioneel · maximaal 500 tekens','note');label.htmlFor='open-'+groupIndex+'-'+i;const input=node('textarea');input.id=label.htmlFor;input.maxLength=500;input.rows=4;input.placeholder='Schrijf hier jouw antwoord';input.value=answers[groupIndex][i]||'';input.addEventListener('input',()=>answers[groupIndex][i]=input.value);field.append(label,input)}\n    else {question.slice(1).concat('Liever niet beantwoorden').forEach((option,j)=>{let label=node('label',undefined,'option');let input=node('input');input.type='radio';input.name='q-'+groupIndex+'-'+i;input.value=option;input.checked=answers[groupIndex][i]===option;input.addEventListener('change',()=>answers[groupIndex][i]=input.value);label.append(input,node('span',option));field.append(label)})}\n    area.append(field)\n  });back.disabled=groupIndex===0;next.textContent=groupIndex===groups.length-1?'Bekijk mijn werkprofiel':'Volgende';actions.hidden=false;window.scrollTo(0,0);\n}\nfunction report(){\n  area.replaceChildren();step.textContent='Jouw werkprofiel';progress.value=groups.length;actions.hidden=true;\n  area.append(node('h1','Jouw gespreksprofiel'),node('p','Een overzicht van wat jij zelf hebt aangegeven. Gebruik dit als voorbereiding op een gesprek, niet als beoordeling van geschiktheid.','intro'));\n  let output=['Wedeploy Werkprofiel – proefversie','Eigen antwoorden; geen beoordeling of selectie.'];\n  groups.forEach((g,gi)=>{const section=node('section',undefined,'report-section');section.append(node('h2',g.title));output.push('',g.title);g.questions.forEach((q,qi)=>{let a=answers[gi][qi];if(a&&a!=='Liever niet beantwoorden'){section.append(node('h3',q[0]),node('p',a));output.push(q[0],a)}});\n  let prompt=['Welk voorbeeld laat zien wanneer deze werkstijl goed werkt?','Welke afspraken zijn voor jou belangrijk in een team?','Hoe ziet de juiste balans tussen ruimte en begeleiding eruit?','Welke concrete ontwikkelstap zou je willen zetten?','Welke voorwaarden wil je bij een kennismaking bespreken?'][gi];\n  section.append(node('p','Gesprekstip: '+prompt,'followup'));output.push('Gesprekstip: '+prompt);area.append(section)});\n  const controls=node('div',undefined,'controls');const copy=node('button','Kopieer overzicht');const print=node('button','Druk af / bewaar als PDF');const edit=node('button','Antwoorden aanpassen');const reset=node('button','Opnieuw beginnen');const status=node('p','', 'note');status.setAttribute('role','status');\n  copy.addEventListener('click',async()=>{try{await navigator.clipboard.writeText(output.join('\\n'));status.textContent='Overzicht gekopieerd.'}catch{status.textContent='Kopiëren is niet beschikbaar. Gebruik afdrukken.'}});\n  print.addEventListener('click',()=>window.print());edit.addEventListener('click',()=>{groupIndex=0;render()});reset.addEventListener('click',()=>{if(confirm('Alle antwoorden wissen en opnieuw beginnen?')){answers.forEach(a=>a.fill(null));groupIndex=0;render()}});\n  controls.append(copy,print,edit,reset);area.append(controls,status);window.scrollTo(0,0)\n}\nback.addEventListener('click',()=>{if(groupIndex>0){groupIndex--;render()}});\nnext.addEventListener('click',()=>{if(groupIndex<groups.length-1){groupIndex++;render()}else{report()}});\nrender();";

export default function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('Cache-Control', 'private, no-store, max-age=0');
  res.setHeader('X-Robots-Tag', 'noindex, nofollow, noarchive');
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('Vary', 'Authorization');
  if (req.method !== 'GET' && req.method !== 'HEAD') return res.status(405).setHeader('Allow', 'GET, HEAD').end();
  const configured = process.env.WEDEPLOY_WERKPROFIEL_HASH ?? defaultHash;
  if (!/^[a-f0-9]{64}$/i.test(configured)) return res.status(503).end();
  const auth = req.headers.authorization ?? '';
  const token = auth.match(/^Basic ([A-Za-z0-9+/=]+)$/i)?.[1];
  const decoded = token ? Buffer.from(token, 'base64').toString('utf8') : '';
  const prefix = 'wedeploy:';
  const supplied = createHash('sha256').update(decoded.startsWith(prefix) ? decoded.slice(prefix.length) : '').digest();
  if (!decoded.startsWith(prefix) || !timingSafeEqual(supplied, Buffer.from(configured,'hex'))) {
    res.setHeader('WWW-Authenticate', 'Basic realm="Wedeploy Werkprofiel", charset="UTF-8"');
    return res.status(401).send('Afgeschermde proefversie.');
  }
  const nonce = randomBytes(18).toString('base64');
  res.setHeader('Content-Security-Policy', "default-src 'none'; script-src 'nonce-" + nonce + "'; style-src 'nonce-" + nonce + "'; font-src 'self'; base-uri 'none'; form-action 'none'; frame-ancestors 'none'");
  res.setHeader('Content-Type','text/html; charset=utf-8');
  if (req.method === 'HEAD') return res.status(200).end();
  const html = '<!doctype html><html lang="nl"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow"><title>Wedeploy Werkprofiel | Proefversie</title><style nonce="' + nonce + '">'+style+'</style></head><body><header><strong>wedeploy.</strong><span>Werkprofiel · proefversie</span></header><main><p class="notice">Een vrijwillige vragenlijst om een intake voor te bereiden. Dit is geen gevalideerde persoonlijkheidstest of selectie-instrument. Gebruik fictieve antwoorden tijdens het testen. Je antwoorden blijven in deze pagina; wij bewaren of versturen ze niet. Duur: circa 6–8 minuten.</p><div class="progressline"><span id="step"></span><progress id="progress" max="5" value="1" aria-label="Voortgang"></progress></div><div class="panel"><div id="area"></div><div id="actions"><button id="back" type="button">Vorige</button><button id="next" type="button">Volgende</button></div><noscript>Schakel JavaScript in om de vragenlijst te testen.</noscript></div></main><script nonce="'+nonce+'">const groups='+JSON.stringify(groups).replace(/</g,'\\u003c')+';'+script+'</script></body></html>';
  return res.status(200).send(html);
}
