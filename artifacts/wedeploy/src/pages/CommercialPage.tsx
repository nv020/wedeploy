import { commercialPages } from '@/data/commercial';
import { PageLayout, Section, ActionLink, FAQ, RelatedLinks, ClosingCTA } from '@/components/PageLayout';
import { vacancyContact } from '@/data/hiring';
import NotFound from './not-found';

/** Shared employer template: reading column, practical list and a clear next step. */
export function CommercialPage({ path }: { path: string }) {
  const page = commercialPages.find(item => item.path === path);
  if (!page) return <NotFound />;
  return <PageLayout composition="feature" className="commercial-page" label={page.label} title={page.heading} intro={page.intro} photo={page.image}
    cta={page.cta} ctaHref={vacancyContact(page.context)} secondary={{ label: 'Bespreek het telefonisch', href: 'tel:+31852128668' }}
    breadcrumbs={[page.parent]}>
    {page.sections.map((section, index) => <Section key={section.title} tone={section.points ? 'wash' : index === 0 ? 'white' : 'plain'} className={`commercial-section${index === 0 ? ' commercial-opening' : ''}${section.points ? ' commercial-checklist' : ''}`}>
      <div className={`commercial-composition${section.points ? ' commercial-with-points' : ''}`}>
        <header><h2>{section.title}</h2></header>
        <div className="commercial-copy">{section.paragraphs.map(text => <p key={text}>{text}</p>)}
          {section.points && <ul>{section.points.map(point => <li key={point}>{point}</li>)}</ul>}
          {index === 1 && <ActionLink href={vacancyContact(page.context)}>{page.cta}</ActionLink>}
        </div>
      </div>
    </Section>)}
    <RelatedLinks /><FAQ items={page.faq} />
    <ClosingCTA title={page.cta} text="Neem contact op voor een voorstel voor jouw vacature of opdracht." label={page.cta} href={vacancyContact(page.context)} />
  </PageLayout>;
}
