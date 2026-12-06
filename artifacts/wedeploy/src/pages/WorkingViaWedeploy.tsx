import { PageLayout, Section, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import { workingViaPage, workingViaSteps, workingViaTerms } from '@/data/working-via';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20bij%20Wedeploy#contact';

export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label={workingViaPage.label} title="Werken bij Wedeploy"
    intro="In dienst bij Wedeploy, aan de slag bij onze opdrachtgevers. Je brengt jouw kennis mee; wij zorgen voor heldere afspraken en persoonlijk contact."
    cta="Bekijk onze vacatures" ctaHref="/vacatures" secondary={{ label: 'Maak kennis', href: contact }}>
    <Section id="werkgever" tone="white"><div className="work-section-heading">
      <h2 className="section-title">Een opdracht die bij je past</h2>
      <p>Bij detachering ben je in dienst bij Wedeploy en werk je bij een opdrachtgever. We zoeken samen naar werk dat aansluit op jouw ervaring en ambities. Bij detavast is een latere overstap naar de opdrachtgever het doel.</p>
    </div></Section>
    <Section id="arbeidsvoorwaarden" navy>
      <h2 className="section-title">Wat je van ons mag verwachten</h2>
      <dl className="work-terms">{workingViaTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}{term.href && <a className="work-term-link" href={term.href}>{term.link}</a>}</dd></div>)}</dl>
    </Section>
    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo werken we samen" title="Van kennismaking tot start" tone="wash" layout="rows"
      items={workingViaSteps.map(step => ({ title: step.title, body: <p>{step.text}</p> }))}>
      <p className="work-start-note">Sommige opdrachtgevers vragen om een screening of VOG. Als dat nodig is, stemmen we de startdatum af op de afronding daarvan.</p>
    </NumberedSection></div>
    <Section tone="white" className="work-documents"><div><h2 className="section-title">De praktische afspraken ontvang je van ons</h2><p>Voor je dienstverband begint, ontvang je ons personeelshandboek. Daarin staan de praktische informatie en afspraken die je tijdens je werk nodig hebt.</p></div></Section>
    <ClosingCTA title="Welk werk zoek jij?" text="Vertel over jouw ervaring en de stap die je wilt zetten. We maken graag kennis." label="Maak kennis met ons" href={contact} />
  </PageLayout>;
}
