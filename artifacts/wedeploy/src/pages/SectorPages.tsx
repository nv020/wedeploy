import { vakgebieden, type VakgebiedKey } from '@/data/vakgebieden';
import { PageLayout, Section, ActionLink, FAQ, RelatedLinks, ClosingCTA } from '@/components/PageLayout';
import { EditorialSection, StatementSection, SituationList, ServiceRoutes } from '@/components/PageSections';
import { VacancyCards } from '@/components/VacancyCards';
import { hiringPages } from '@/data/hiring';
export function SectorPage({ sector, candidate = false }: {sector: VakgebiedKey; candidate?: boolean}) {
  const page = vakgebieden[sector];
  const query = `/contact?type=opdrachtgever&onderwerp=${encodeURIComponent(page.label)}#contact`;
  const signUp = `/vacatures?type=kandidaat&onderwerp=${encodeURIComponent(page.label)}#inschrijven`;
  const candidateLabel = sector === 'projecten' ? 'Werken in projectmanagement & PMO' : sector === 'facility' ? 'Werken in Facility Management' : 'Werken in vastgoed';
  const hiring = hiringPages.find(item => item.sector === sector);
  if (candidate) return <PageLayout composition="directory" label={candidateLabel} title={sector === 'projecten' ? 'Werken in projectmanagement' : candidateLabel} intro={page.candidateIntro} variant="editorial" cta="Laat jouw cv achter" ctaHref={signUp} secondary={{label:'Bekijk vacatures & opdrachten',href:'#mogelijkheden'}}>
    <EditorialSection eyebrow="Voor professionals" title={page.candidateHeading}>{page.candidateParagraphs.map(text => <p key={text}>{text}</p>)}</EditorialSection>
    <Section tone="white"><p className="eyebrow">Functies binnen dit vakgebied</p><h2 className="section-title">Welke rol past bij jou?</h2><p className="section-lead">Je kunt op verschillende manieren bijdragen. Bekijk de rollen hieronder en vertel welke werkzaamheden en verantwoordelijkheid jij zoekt.</p><div className="role-directory mt-7">{page.roles.map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div></Section>
    <EditorialSection eyebrow="Persoonlijke kennismaking" title="Eerst leren we jou kennen."><p>{page.candidateFit}</p><p>We nemen contact op voor een kennismaking. Je vertelt welk werk je zoekt, waar je wilt werken en wanneer je beschikbaar bent.</p><p>Bij een passende vacature of opdracht vertellen we je meer over het werk en de organisatie. We stellen je alleen voor met jouw toestemming.</p></EditorialSection>
    <Section id="mogelijkheden" tone="white"><p className="eyebrow">Actuele mogelijkheden</p><h2 className="section-title mb-6">Vacatures & opdrachten.</h2><VacancyCards emptyVariant="listing" sector={sector} /><div className="mt-6 flex flex-wrap gap-x-6 gap-y-2"><ActionLink href="/vacatures">Bekijk alle vacatures</ActionLink><ActionLink secondary href={signUp}>Laat jouw cv achter</ActionLink></div></Section>
    <RelatedLinks /><FAQ items={[{question:'Kan ik reageren zonder openstaande vacature?',answer:'Ja. Stuur jouw cv en een korte toelichting op de functie of opdracht die je zoekt. We nemen contact met je op om een persoonlijke kennismaking te plannen.'},{question:'Kan ik vast én tijdelijk werken?',answer:'Dat hangt af van de functie of opdracht. We bespreken werving & selectie, detachering en zelfstandige inzet. De voorwaarden en verwachtingen maken we duidelijk voordat je kiest.'}]} />
    <ClosingCTA title="Toe aan een volgende stap?" text="Deel jouw ervaring en vertel welk werk je zoekt. We nemen contact met je op om een persoonlijke kennismaking te plannen." label="Laat jouw cv achter" href={signUp} />
  </PageLayout>;
  return <PageLayout className={`sector-page sector-${sector}`} label={page.label} title={sector === 'techniek' ? 'Technisch beheer' : page.label} intro={page.intro} variant={sector === 'vastgoed' ? 'split' : 'editorial'} cta="Bespreek jouw personeelsvraag" ctaHref={query} secondary={{label:'Ik zoek werk',href:page.candidatePath}}>
    <EditorialSection className="sector-intro" eyebrow="Voor opdrachtgevers" title={page.heading}>{page.paragraphs.map(text => <p key={text}>{text}</p>)}</EditorialSection>
    <Section tone="white" className="sector-situations"><div className="scenario-composition"><header><p className="eyebrow">Herkenbare situaties</p><h2 className="section-title">Wanneer heb je versterking nodig?</h2></header><SituationList items={page.situations} /></div></Section>
    <Section className="sector-roles"><p className="eyebrow">Concrete rollen</p><h2 className="section-title">Functies waarvoor we zoeken</h2><div className="role-directory mt-7">{page.roles.map(([title,text]) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div><a className="action-arrow inline-flex font-bold text-accent mt-7" href="/professionals">Bekijk ons netwerk</a></Section>
    <StatementSection eyebrow="Onze zoektocht" title={page.searchHeading} dark={sector === 'projecten'}><p>{page.searchText}</p><p>Je ontvangt vooraf een voorstel met onze aanpak en kosten. Tijdens de zoektocht houden we je op de hoogte.</p></StatementSection>
    <Section tone="white" className="sector-options"><h2 className="section-title">Vast of tijdelijk: wat past bij jouw vraag?</h2><ServiceRoutes hiringHref={hiring ? '/' + hiring.slug : '/werving-selectie'} /></Section>
    <RelatedLinks /><FAQ items={[...page.faq]} /><ClosingCTA title="Wie heeft jouw team nodig?" text="Vertel over het werk, de gewenste start en de ervaring die je zoekt. We bespreken samen het profiel en de aanpak." label="Bespreek jouw personeelsvraag" href={query} />
  </PageLayout>;
}
