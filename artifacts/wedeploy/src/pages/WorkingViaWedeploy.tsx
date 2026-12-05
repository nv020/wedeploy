import { PageLayout, Section, ActionLink, FAQ, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import { workingViaPage, workingViaRoutes, workingViaSteps, workingViaTerms, workingViaZzpTerms, workingViaPractical, workingViaFAQ } from '@/data/working-via';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20via%20Wedeploy#contact';

export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label={workingViaPage.label} title="Werken via Wedeploy"
    intro="Via Wedeploy werk je in loondienst of als zzp’er aan een opdracht. Van de eerste kennismaking tot je start: dit kun je van ons verwachten."
    cta="Stel jouw vraag" ctaHref={contact} secondary={{ label: 'Bekijk de stappen', href: '#zo-werkt-het' }}>
    <nav className="work-page-links" aria-label="Op deze pagina"><div className="container mx-auto px-4 md:px-6">
      <a href="#werkgever">Samenwerkingsvormen</a><a href="#zo-werkt-het">Van kennismaking tot start</a><a href="#arbeidsvoorwaarden">Loondienst</a><a href="#zzp">Zzp</a><a href="#praktisch">Praktische afspraken</a><a href="#vragen">Veelgestelde vragen</a>
    </div></nav>

    <Section id="werkgever" tone="white"><h2 className="section-title">Hoe werk je via Wedeploy?</h2>
      <div className="work-routes">{workingViaRoutes.map(route => <article key={route.title}><h3>{route.title}</h3><p className="work-contract-party">{route.contract}</p><p>{route.text}</p><a className="inline-action" href={route.href}>{route.link}</a></article>)}</div>
      <p className="work-other-routes">Bij werving & selectie kom je rechtstreeks bij de opdrachtgever in dienst. Bekijk onze <a className="inline-action" href="/vacatures">vacatures en opdrachten</a> of deel je beschikbaarheid voor <a className="inline-action" href="/zzp-opdrachten">zzp-opdrachten</a>.</p>
    </Section>

    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo gaat het" title="Van kennismaking tot start" tone="wash" layout="rows"
      items={workingViaSteps.map(step => ({ title: step.title, body: <p>{step.text}</p> }))} /></div>

    <Section id="arbeidsvoorwaarden" navy><div className="work-section-heading"><h2 className="section-title">In loondienst bij Wedeploy</h2><p>Bij detachering en detavast ben je werknemer van Wedeploy. Dit regelen we voor je.</p></div>
      <dl className="work-terms">{workingViaTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}{term.href && <a className="work-term-link" href={term.href}>{term.link}</a>}</dd></div>)}</dl>
    </Section>

    <Section id="zzp" tone="wash"><div className="work-section-heading"><h2 className="section-title">Werken als zzp’er</h2><p>Je contracteert rechtstreeks met de opdrachtgever of met Wedeploy. In beide gevallen leggen we deze zaken vast.</p></div>
      <dl className="work-terms">{workingViaZzpTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}</dd></div>)}</dl>
    </Section>

    <Section id="praktisch" tone="white"><div className="work-practical"><header><h2 className="section-title">Tijdens je opdracht</h2><p>Je weet wie je kunt bellen en hoe je uren en kosten doorgeeft.</p></header>
      <dl>{workingViaPractical.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
    </div></Section>

    <Section tone="wash" className="work-documents"><div><h2 className="section-title">Je persoonlijke voorwaarden en handboek</h2><p>Je persoonlijke voorwaarden staan in je voorstel en overeenkomst. Bij loondienst ontvang je waar nodig een pro-forma loonberekening, zodat je inzicht krijgt in je verwachte nettosalaris.</p><p>Het personeelshandboek is bedoeld voor medewerkers in loondienst. Als het bij jouw overeenkomst hoort, sturen we bij ondertekening de bijbehorende versie mee.</p><ActionLink secondary href={contact}>Stel je vraag over de voorwaarden</ActionLink></div></Section>

    <div id="vragen"><FAQ items={workingViaFAQ} showMore={false} /></div>
    <ClosingCTA title="Wat wordt jouw volgende stap?" text="Vertel welk werk je zoekt en wanneer je beschikbaar bent. We maken graag kennis." label="Plan een kennismaking" href={contact} />
  </PageLayout>;
}
