import { Fragment } from 'react';

// Link explicit invitations only; descriptions of our work remain ordinary text.
const invitations = /\b(?:vraag (?:het |een )?(?:volledige )?profiel op|stuur (?:gerust )?(?:je|jouw) cv|laat (?:je|jouw) cv achter|neem contact(?: met ons)? op|bekijk (?:de )?profielen|bekijk (?:de|onze) mogelijkheden|bekijk wie we op dit moment begeleiden|lees onze artikelen)\b/gi;

export function ActionText({ text, contactHref = '/contact#contact' }: { text: string; contactHref?: string }) {
  const parts = [];
  let cursor = 0;
  for (const match of text.matchAll(invitations)) {
    const phrase = match[0];
    const start = match.index!;
    const href = /^vraag|^bekijk (?:de )?profielen|^bekijk wie/i.test(phrase) ? '/professionals#beschikbare-professionals'
      : /^(?:stuur|laat)/i.test(phrase) ? '/vacatures#inschrijven'
      : /^bekijk (?:de|onze) mogelijkheden/i.test(phrase) ? '/vacatures'
      : /^lees onze artikelen/i.test(phrase) ? '/kennisbank#artikelen' : contactHref;
    parts.push(<Fragment key={start}>{text.slice(cursor, start)}<a className="inline-action" href={href}>{phrase}</a></Fragment>);
    cursor = start + phrase.length;
  }
  return <>{parts}{text.slice(cursor)}</>;
}
