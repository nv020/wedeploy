import { PageLayout, Section, ActionLink, FAQ, ClosingCTA } from '@/components/PageLayout';
import { NumberedSection } from '@/components/PageSections';
import { workingViaPage, workingViaRoutes, workingViaSteps, workingViaTerms, workingViaZzpTerms, workingViaPractical, workingViaFAQ } from '@/data/working-via';
import '@/working-via.css';

const contact = '/contact?type=kandidaat&onderwerp=Werken%20via%20Wedeploy#contact';

export function WorkingViaWedeploy() {
  return <PageLayout composition="direct" className="candidate-work-page" label={workingViaPage.label} title="Werken via Wedeploy"
    intro="In loondienst of als zelfstandig professional: vooraf weet je met wie je een overeenkomst sluit en welke afspraken gelden. Hier lees je hoe werken via Wedeploy gaat, van kennismaking tot start."
    cta="Stel jouw vraag" ctaHref={contact} secondary={{ label: 'Bekijk de stappen', href: '#zo-werkt-het' }}>
    <nav className="work-page-links" aria-label="Op deze pagina"><div className="container mx-auto px-4 md:px-6">
      <a href="#werkgever">Samenwerkingsvormen</a><a href="#zo-werkt-het">Van kennismaking tot start</a><a href="#arbeidsvoorwaarden">Loondienst</a><a href="#zzp">Zzp</a><a href="#praktisch">Praktische afspraken</a><a href="#vragen">Veelgestelde vragen</a>
    </div></nav>

    <Section id="werkgever" tone="white"><h2 className="section-title">Hoe werk je via Wedeploy?</h2>
      <div className="work-routes">{workingViaRoutes.map(route => <article key={route.title}><h3>{route.title}</h3><p className="work-contract-party">{route.contract}</p><p>{route.text}</p><a className="inline-action" href={route.href}>{route.link}</a></article>)}</div>
      <p className="work-other-routes">Zoek je een vaste baan via werving & selectie? Dan kom je rechtstreeks bij de opdrachtgever in dienst. Bekijk <a className="inline-action" href="/vacatures">vacatures en opdrachten</a> of deel je beschikbaarheid voor <a className="inline-action" href="/zzp-opdrachten">zzp-opdrachten</a>.</p>
    </Section>

    <div id="zo-werkt-het"><NumberedSection eyebrow="Zo gaat het" title="Van kennismaking tot start" tone="wash" layout="rows"
      items={workingViaSteps.map(step => ({ title: step.title, body: <p>{step.text}</p> }))} /></div>

    <Section id="arbeidsvoorwaarden" navy><div className="work-section-heading"><h2 className="section-title">In loondienst bij Wedeploy</h2><p>Bij detachering en detavast is Wedeploy jouw werkgever. Je ontvangt jouw arbeidsvoorwaarden in een persoonlijk voorstel en de bijbehorende arbeidsovereenkomst.</p></div>
      <dl className="work-terms">{workingViaTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}</dd></div>)}</dl>
    </Section>

    <Section id="zzp" tone="wash"><div className="work-section-heading"><h2 className="section-title">Als zzp’er: jouw opdracht en afspraken</h2><p>Je kunt rechtstreeks met de opdrachtgever contracteren of via Wedeploy. Vooraf leggen we vast welke route geldt en hoe contractering, facturatie en betaling zijn geregeld.</p></div>
      <dl className="work-terms">{workingViaZzpTerms.map(term => <div key={term.title}><dt>{term.title}</dt><dd>{term.text}</dd></div>)}</dl>
    </Section>

    <Section id="praktisch" tone="white"><div className="work-practical"><header><h2 className="section-title">Goed geregeld voor je eerste werkdag</h2><p>Je krijgt vooraf uitleg over de praktische afspraken. Zo weet je waar je terechtkunt en wat je moet aanleveren.</p></header>
      <dl>{workingViaPractical.map(item => <div key={item.title}><dt>{item.title}</dt><dd>{item.text}</dd></div>)}</dl>
    </div></Section>

    <Section tone="wash" className="work-documents"><div><h2 className="section-title">Jouw afspraken op papier</h2><p>Je ontvangt een persoonlijk voorstel met jouw salaris of tarief, inzet, looptijd, contractpartij en specifieke voorwaarden. Vóór ondertekening krijg je de overeenkomst die bij jouw samenwerkingsvorm hoort en de bijbehorende documenten.</p><p>Bij loondienst bespreken we waar nodig een pro-forma loonberekening. Is er een personeelshandboek van toepassing op jouw dienstverband, dan ontvang je daarbij de juiste handboekversie. Bij zzp ontvang je de opdrachtovereenkomst met de opdrachtgever of met Wedeploy.</p><ActionLink secondary href={contact}>Bespreek jouw voorwaarden</ActionLink></div></Section>

    <div id="vragen"><FAQ items={workingViaFAQ} showMore={false} /></div>
    <ClosingCTA title="Zullen we jouw mogelijkheden bespreken?" text="Vertel welk werk je zoekt of stel je vraag over werken via Wedeploy. We nemen de mogelijkheden en afspraken met je door." label="Neem contact op" href={contact} />
  </PageLayout>;
}
