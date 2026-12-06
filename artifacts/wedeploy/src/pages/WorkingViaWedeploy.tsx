import { PageLayout, Section, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20via%20Wedeploy#contact';
const terms = [
  { title: 'Salaris & arbeidsvoorwaarden', text: 'Je ontvangt gelijkwaardige arbeidsvoorwaarden, passend bij je functie en opdrachtgever.' },
  { title: 'Pensioen', text: 'Je bouwt pensioen op via StiPP.' },
  { title: 'Vakantie & verlof', text: 'Je vakantiegeld, vakantiedagen en verlof volgen uit de arbeidsvoorwaarden die voor jouw opdracht gelden.' },
  { title: 'Persoonlijke begeleiding', text: 'Korte lijnen en een vast aanspreekpunt gedurende je opdracht.' },
];
export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label="Detachering & detavast" title="Werken via Wedeploy"
    intro="Je werkt bij een opdrachtgever en bent in dienst bij Wedeploy. We bespreken vooraf wat je gaat doen, wat je verdient en welke afspraken voor jou gelden."
    cta="Bekijk onze vacatures" ctaHref="/vacatures" secondary={{ label: 'Maak kennis', href: contact }}>
    <Section id="werkgever" tone="white"><div className="work-section-heading"><h2 className="section-title">Weet vooraf waar je aan toe bent</h2><p>Bij detachering werk je tijdelijk bij een andere organisatie. Wedeploy is jouw werkgever en blijft je aanspreekpunt. Bij detavast is een overstap naar de opdrachtgever het doel.</p></div></Section>
    <Section id="arbeidsvoorwaarden" navy><h2 className="section-title">Wat je van ons mag verwachten</h2><dl className="work-terms">{terms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}{term.title === 'Pensioen' && <a className="work-term-link" href="https://www.stippensioen.nl/">Meer over StiPP</a>}</dd></div>)}</dl></Section>
    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo werken we samen" title="Van kennismaking tot start" tone="wash" layout="rows" items={[
      { title: 'Kennismaking', body: <p>We bespreken jouw ervaring, de opdracht en de voorlopige arbeidsvoorwaarden.</p> },
      { title: 'Voorstellen en selectie', body: <p>Na jouw akkoord stellen we je voor. Bij interesse volgen gesprekken met de opdrachtgever.</p> },
      { title: 'Definitieve afspraken', body: <p>Na selectie en eventuele screening ontvang je jouw definitieve arbeidsvoorwaarden en contract.</p> },
      { title: 'Aan de slag', body: <p>Na ondertekening en afronding van de vereiste controles bereiden we je eerste werkdag voor.</p> },
    ]} /></div>
    <Section tone="white" className="work-documents"><div><h2 className="section-title">Personeelshandboek</h2><p>Bij een concreet traject krijg je toegang tot onze kandidaatpagina. Daar vind je de vervolgstappen, voorbeelddocumenten en het personeelshandboek. Zo kun je de afspraken vooraf rustig bekijken.</p></div></Section>
    <ClosingCTA title="Wat wordt jouw volgende stap?" text="We maken graag kennis met je." label="Plan een kennismaking" href={contact} />
  </PageLayout>;
}
