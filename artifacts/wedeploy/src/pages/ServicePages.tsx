import { diensten, type DienstKey } from '@/data/diensten';
import { vakgebieden } from '@/data/vakgebieden';
import { PageLayout, Section, ActionLink, FAQ, RelatedLinks, ClosingCTA } from '@/components/PageLayout';
import { EditorialSection, NumberedSection, StatementSection } from '@/components/PageSections';
import { HiringLanding } from './HiringPage';
export function ServicePage({ serviceKey }: { serviceKey: DienstKey }) {
  if (serviceKey === 'werving') return <HiringLanding />;
  const page = diensten[serviceKey];
  return <PageLayout className={`service-page service-${serviceKey}`} label={page.label} title={page.title} intro={page.intro} variant={serviceKey === 'detachering' ? 'split' : 'editorial'} cta="Bespreek jouw personeelsvraag" ctaHref={`/contact?type=opdrachtgever&onderwerp=${encodeURIComponent(page.label)}#contact`} secondary={{label:'Ik zoek werk',href:serviceKey === 'detachering' ? '/werken-via-wedeploy' : '#voor-professionals'}}>
    <EditorialSection eyebrow="Voor opdrachtgevers" offset={serviceKey === 'interim'} title={page.heading}>{page.paragraphs.map(text => <p key={text}>{text}</p>)}</EditorialSection>
    {serviceKey === 'interim' && <EditorialSection className="service-briefing" eyebrow="De opdracht voorbereiden" title="Wat moet de professional oppakken?" tone="white">
      <p>Een bruikbare opdrachtomschrijving gaat verder dan een functietitel. Benoem wat er aan het einde klaar moet zijn en welke problemen nu om aandacht vragen.</p>
      <ul className="list-disc pl-5 space-y-2 mt-4">
        <li>Het resultaat en de werkzaamheden die daarbij horen.</li><li>De ervaring die iemand direct moet meebrengen.</li><li>De gewenste start, verwachte duur en uren per week.</li><li>De werklocaties en afspraken over aanwezigheid.</li><li>Het budget, beschikbare ondersteuning en wie besluiten neemt.</li>
      </ul>
      <p>Is een vaste vacature nog niet ingevuld? Geef aan welk werk tijdelijk moet doorgaan en wat de nieuwe vaste collega later overneemt.</p>
    </EditorialSection>}
    <NumberedSection eyebrow="Zo werken we" title="Van eerste gesprek tot start" items={page.steps.map(([title,body]) => ({title,body:<p>{body}</p>}))} layout={serviceKey === 'detachering' ? 'rows' : 'steps'} />
    <div id={serviceKey === 'detachering' ? 'detavast' : undefined}><StatementSection eyebrow={serviceKey === 'detachering' ? 'Met uitzicht op vast' : 'Passende ervaring'} title={page.decisionTitle} dark={serviceKey === 'interim'}><p>{page.decision}</p><p>{page.agreements}</p></StatementSection></div>
    {serviceKey === 'interim' && <EditorialSection eyebrow="Kosten en afspraken" title="Wat staat er in het voorstel?" tone="white">
      <p>Je ontvangt vooraf het tarief en een toelichting op wat daarin is inbegrepen. We maken duidelijk hoe onze vergoeding is verwerkt en welke reis- of andere kosten eventueel apart worden berekend.</p>
      <p>Ook uren, looptijd, facturatie en de afspraken bij verlengen of eerder stoppen leggen we vast. Zo kun je voorstellen op dezelfde uitgangspunten vergelijken.</p>
      <ActionLink secondary href="/kennisbank/interim-professional-inhuren">Lees hoe je een interim opdracht voorbereidt</ActionLink>
    </EditorialSection>}
    <Section className="service-fields"><h2 className="section-title">Voor welk werk zoek je iemand?</h2><nav className="field-links" aria-label="Bekijk een vakgebied">{Object.values(vakgebieden).map(area => <a key={area.path} href={area.path}>{area.path === "/projectmanagement" ? <>Project<wbr />management & PMO</> : area.path === "/technisch-beheer" ? "Technisch beheer" : area.label}</a>)}</nav><p>Ook een andere functie bespreken we graag. <a className="inline-action" href="/contact?type=opdrachtgever#contact">Vertel wie je zoekt</a>.</p></Section>
    <div id="voor-professionals"><EditorialSection eyebrow="Voor professionals" title={page.candidateTitle} tone="white"><p>{serviceKey === 'detachering' ? 'In dienst bij Wedeploy en aan het werk bij een opdrachtgever. Lees hoe de kennismaking verloopt en welke afspraken we vóór de start met je maken.' : page.candidate}</p><div className="flex flex-wrap gap-x-6 gap-y-2"><ActionLink href={serviceKey === 'interim' ? '/zzp-opdrachten#contracteren' : '/werken-via-wedeploy'}>{serviceKey === 'interim' ? 'Zo werkt contracteren als zzp’er' : 'Meer over werken bij Wedeploy'}</ActionLink><ActionLink secondary href={serviceKey === 'interim' ? '/zzp-opdrachten' : '/vacatures#inschrijven'}>{serviceKey === 'interim' ? 'Deel jouw beschikbaarheid' : 'Laat jouw cv achter'}</ActionLink></div></EditorialSection></div>
    <RelatedLinks /><FAQ items={[...page.faq]} /><ClosingCTA title={serviceKey === 'detachering' ? 'Tijdelijke versterking nodig?' : 'Een interim professional nodig?'} text={serviceKey === 'detachering' ? 'Vertel wie je zoekt en voor welke periode. We bespreken de mogelijkheden.' : 'Vertel ons over de opdracht, de gewenste ervaring en de startdatum.'} label="Bespreek jouw personeelsvraag" href={`/contact?type=opdrachtgever&onderwerp=${encodeURIComponent(page.label)}#contact`} />
  </PageLayout>;
}
