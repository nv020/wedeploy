import { EditorialPhoto } from './EditorialPhoto';
import heroImg from '@assets/hero-professionals.webp';

const heroPhoto = {
  src: heroImg,
  alt: 'Twee professionals bespreken hun werk aan een tafel',
  width: 900,
  height: 600,
  position: 'center top',
  mobilePosition: 'center top',
};

export function Hero() {
  return <section id="home" className="brand-home-hero">
    <div className="brand-hero-media"><EditorialPhoto photo={heroPhoto} priority sizes="(min-width: 900px) 65vw, 100vw" /></div>
    <div className="brand-hero-angle" aria-hidden="true" />
    <div className="container mx-auto relative brand-hero-grid">
      <div className="brand-hero-copy">
        <h1>Goed werk<br className="brand-hero-break" /> begint bij de<br className="brand-hero-break" /> juiste mensen<span>.</span></h1>
        <div className="brand-heading-rule" aria-hidden="true" />
        <p>Vanuit ons netwerk en kennis van de praktijk vinden we professionals die bij jouw organisatie passen. Voor werving &amp; selectie, detachering en interim.</p>
        <div className="brand-hero-actions">
          <a href="/opdrachtgevers" className="brand-button brand-button-primary">Ik zoek versterking</a>
          <a href="/vacatures" className="brand-button brand-button-outline">Ik zoek werk</a>
        </div>
      </div>
    </div>
    <span className="brand-hero-corner" aria-hidden="true" />
  </section>;
}
