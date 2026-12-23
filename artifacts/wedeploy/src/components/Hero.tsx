import { EditorialPhoto } from './EditorialPhoto';

const heroPhoto = {
  src: '/images/editorial/homepage-hero-20261223.webp',
  alt: 'Twee professionals lopen in gesprek door een moderne werkomgeving',
  width: 1536,
  height: 1024,
  position: '62% 48%',
  mobilePosition: 'center 45%',
};

export function Hero() {
  return <section id="home" className="brand-home-hero">
    <div className="brand-hero-media"><EditorialPhoto photo={heroPhoto} priority sizes="(min-width: 900px) 65vw, 100vw" /></div>
    <div className="brand-hero-angle" aria-hidden="true" />
    <div className="container mx-auto relative brand-hero-grid">
      <div className="brand-hero-copy">
        <h1>Goed werk begint bij de juiste mensen<span>.</span></h1>
        <div className="brand-heading-rule" aria-hidden="true" />
        <p>Met een sterk netwerk, kennis van de praktijk en persoonlijke aandacht verbinden we organisaties en professionals. Voor werving &amp; selectie, detachering en interim.</p>
        <div className="brand-hero-actions">
          <a href="/opdrachtgevers" className="brand-button brand-button-primary">Ik zoek versterking</a>
          <a href="/vacatures" className="brand-button brand-button-outline">Ik zoek werk</a>
        </div>
      </div>
    </div>
    <span className="brand-hero-corner" aria-hidden="true" />
  </section>;
}
