import { PageLayout, Section, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20bij%20Wedeploy#contact';
const terms = [
  { title: 'Salaris & arbeidsvoorwaarden', text: 'Je ontvangt gelijkwaardige arbeidsvoorwaarden, passend bij je functie en opdrachtgever.' },
  { title: 'Pensioen', text: 'Je bouwt pensioen op via StiPP.' },
  { title: 'Vakantie & verlof', text: 'Vakantiegeld, vakantiedagen en verlof volgens de toepasselijke arbeidsvoorwaarden.' },
  { title: 'Persoonlijke begeleiding', text: 'Korte lijnen en een vast aanspreekpunt gedurende je opdracht.' },
];
export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label="Werken bij Wedeploy" title="Jouw expertise. Nieuwe mogelijkheden."
    intro="In dienst bij Wedeploy, aan de slag bij onze opdrachtgevers. Met heldere arbeidsvoorwaarden, persoonlijke begeleiding en ruimte voor jouw ambities."
    cta="Bekijk onze vacatures" ctaHref="/vacatures" secondary={{ label: 'Maak kennis', href: contact }}>
    <Section id="werkgever" tone="white"><div className="work-section-heading"><h2 className="section-title">Goed geregeld, vanaf het begin.</h2><p>Je werkt aan opdrachten die aansluiten bij jouw kennis, ervaring en ambities. Wedeploy is jouw werkgever en blijft gedurende de opdracht jouw aanspreekpunt. Bij detavast werk je bovendien met uitzicht op een overstap naar de opdrachtgever.</p></div></Section>
    <Section id="arbeidsvoorwaarden" navy><h2 className="section-title">Wat je van ons mag verwachten</h2><dl className="work-terms">{terms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}{term.title === 'Pensioen' && <a className="work-term-link" href="https://www.stippensioen.nl/">Meer over StiPP</a>}</dd></div>)}</dl></Section>
    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo werken we samen" title="Van kennismaking tot start" tone="wash" layout="rows" items={[
      { title: 'Kennismaking', body: <p>We leren je kennen en bespreken jouw ambities.</p> },
      { title: 'De juiste match', body: <p>We zoeken een opdracht die bij je past.</p> },
      { title: 'Persoonlijk voorstel', body: <p>Je ontvangt een voorstel met je arbeidsvoorwaarden.</p> },
      { title: 'Aan de slag', body: <p>Na ondertekening start je bij de opdrachtgever.</p> },
    ]} /></div>
    <Section tone="white" className="work-documents"><div><h2 className="section-title">Personeelshandboek</h2><p>Voor aanvang van je dienstverband ontvang je ons personeelshandboek. Hierin vind je alle praktische informatie en afspraken rondom jouw dienstverband.</p></div></Section>
    <ClosingCTA title="Wat wordt jouw volgende stap?" text="We maken graag kennis met je." label="Plan een kennismaking" href={contact} />
  </PageLayout>;
}
