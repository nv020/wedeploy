import { PageLayout, Section, ActionLink, FAQ, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import { workingViaPage, workingViaSteps, workingViaTerms, workingViaPractical, workingViaFAQ } from '@/data/working-via';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20via%20Wedeploy#contact';

export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label={workingViaPage.label} title="Werken via Wedeploy"
    intro="Een opdracht die bij je past, met duidelijke afspraken over je werk en dienstverband. Hier lees je hoe detachering en detavast via Wedeploy gaan, van kennismaking tot je eerste werkdag."
    cta="Stel jouw vraag" ctaHref={contact} secondary={{ label: 'Bekijk de stappen', href: '#zo-werkt-het' }}>
    <nav className="work-page-links" aria-label="Op deze pagina"><div className="container mx-auto px-4 md:px-6">
      <a href="#werkgever">Je werkgever</a><a href="#zo-werkt-het">Van kennismaking tot start</a><a href="#arbeidsvoorwaarden">Arbeidsvoorwaarden</a><a href="#praktisch">Praktische afspraken</a><a href="#vragen">Veelgestelde vragen</a>
    </div></nav>

    <Section id="werkgever" tone="white"><div className="work-employer">
      <div><h2 className="section-title">In dienst bij Wedeploy. Aan het werk bij een opdrachtgever.</h2>
        <p>Bij detachering sluit je een arbeidsovereenkomst met Wedeploy B.V. Je voert je werk uit bij een opdrachtgever. Bij detavast is een latere overstap naar die organisatie het doel; de afspraken daarover bespreken we vooraf.</p>
      </div>
      <dl className="work-responsibilities"><div><dt>Wedeploy is je werkgever</dt><dd>Voor jouw arbeidsovereenkomst, salaris, arbeidsvoorwaarden en begeleiding tijdens de opdracht.</dd></div>
        <div><dt>De opdrachtgever is je werkplek</dt><dd>Hier stem je de dagelijkse werkzaamheden af met je team en leidinggevende.</dd></div>
      </dl>
    </div><p className="work-other-routes">Een vaste baan via werving & selectie of een opdracht als zelfstandige? Daarvoor gelden andere afspraken. Bekijk <a className="inline-action" href="/vacatures">vacatures en opdrachten</a> of lees over <a className="inline-action" href="/zzp-opdrachten">werken als zzp’er</a>.</p></Section>

    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo gaat het" title="Van kennismaking tot start" tone="wash" layout="rows"
      items={workingViaSteps.map(step => ({ title: step.title, body: <p>{step.text}</p> }))} /></div>

    <Section id="arbeidsvoorwaarden" navy><div className="work-section-heading"><h2 className="section-title">Wat spreek je vooraf af?</h2><p>We bespreken de voorwaarden voor jouw functie en opdracht. Je ontvangt ze in een persoonlijk voorstel en de bijbehorende overeenkomst.</p></div>
      <dl className="work-terms">{workingViaTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}</dd></div>)}</dl>
    </Section>

    <Section id="praktisch" tone="white"><div className="work-practical"><header><h2 className="section-title">Goed geregeld voor je eerste werkdag</h2><p>Je krijgt vooraf uitleg over de praktische afspraken. Zo weet je waar je terechtkunt en wat je moet aanleveren.</p></header>
      <dl>{workingViaPractical.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
    </div></Section>

    <Section tone="wash" className="work-documents"><div><h2 className="section-title">Jouw afspraken op papier</h2><p>Voor deze opdracht bespreken we jouw salaris, uren, looptijd en specifieke voorwaarden. Die ontvang je in een persoonlijk voorstel. Waar nodig volgt een pro-forma loonberekening.</p><p>Vóór ondertekening ontvang je de arbeidsovereenkomst en de bijbehorende documenten. Is er een personeelshandboek van toepassing, dan ontvang je daarbij de handboekversie die bij jouw overeenkomst hoort.</p><ActionLink secondary href={contact}>Bespreek jouw voorwaarden</ActionLink></div></Section>

    <div id="vragen"><FAQ items={workingViaFAQ} showMore={false} /></div>
    <ClosingCTA title="Zullen we jouw mogelijkheden bespreken?" text="Vertel welk werk je zoekt of stel je vraag over werken via Wedeploy. We nemen de mogelijkheden en afspraken met je door." label="Neem contact op" href={contact} />
  </PageLayout>;
}
