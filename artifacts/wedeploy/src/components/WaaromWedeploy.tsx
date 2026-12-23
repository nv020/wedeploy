import { ArrowRight, UsersRound, Layers, MessageCircle, Target } from 'lucide-react';
import { sitePhotography } from '@/data/editorial-images';
import { EditorialPhoto } from './EditorialPhoto';

const benefits = [
  { title: 'Sterk netwerk', text: 'Ook buiten de actieve arbeidsmarkt.', icon: UsersRound },
  { title: 'Kennis van de praktijk', text: 'We kennen het werk waarvoor we zoeken.', icon: Layers },
  { title: 'Persoonlijk contact', text: 'We luisteren naar beide kanten.', icon: MessageCircle },
  { title: 'Gericht voorstellen', text: 'Kwaliteit boven een stapel cv’s.', icon: Target },
];

const services = [
  { title: 'Werving & selectie', href: '/werving-selectie', photo: sitePhotography['persoonlijk-gesprek'], description: 'Een vaste collega die past bij jouw organisatie.' },
  { title: 'Detachering', href: '/detachering', photo: sitePhotography['werkomgeving'], description: 'Flexibele versterking voor jouw team.' },
  { title: 'Interim & zzp', href: '/interim-zzp', photo: sitePhotography['zelfstandig-werken'], description: 'Specialistische expertise voor jouw opdracht.' },
];

export function WaaromWedeploy() {
  return <>
    <section id="aanpak" className="brand-benefits" aria-label="Waarom Wedeploy">
      <div className="container mx-auto brand-benefit-grid">
        {benefits.map(({ title, text, icon: Icon }) => <article key={title} className="brand-benefit">
          <Icon aria-hidden="true" strokeWidth={1.7} size={36} />
          <div><h3>{title}</h3><p>{text}</p></div>
        </article>)}
      </div>
    </section>
    <section id="diensten" className="brand-services">
      <div className="container mx-auto">
        <header className="brand-services-heading">
          <h2>Versterking op de manier die bij jou past.</h2>
          <p>Een vaste collega, tijdelijke versterking of specialistische expertise voor een project? We bespreken wat jouw organisatie nodig heeft en zoeken gericht naar de juiste professional.</p>
        </header>
        <div className="brand-service-grid">
          {services.map(service => <article key={service.href}>
            <a href={service.href} className="brand-service-card">
              <EditorialPhoto photo={service.photo} decorative sizes="(min-width: 900px) 30vw, 100vw" />
              <div className="brand-service-caption"><h3>{service.title}</h3><ArrowRight size={25} aria-hidden="true" /></div>
            </a>
            <p>{service.description}</p>
          </article>)}
        </div>
      </div>
    </section>
  </>;
}

export function HomeVision() {
  return <section className="brand-vision" aria-labelledby="brand-vision-title">
    <div className="brand-vision-image"><EditorialPhoto photo={sitePhotography['facilitair-management']} sizes="(min-width: 900px) 50vw, 100vw" /></div>
    <div className="container mx-auto brand-vision-grid">
      <div className="brand-vision-copy"><div className="brand-heading-rule" aria-hidden="true" />
        <h2 id="brand-vision-title">Een match die verder gaat dan het cv.</h2>
        <p>We leren jouw organisatie en de professional kennen. We kijken naar ervaring, motivatie en wat iemand nodig heeft om goed te kunnen werken. Zo bouwen we aan relaties die ook na de start blijven werken.</p>
        <a className="brand-text-link" href="/over-ons">Leer Wedeploy kennen <ArrowRight size={18} aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
