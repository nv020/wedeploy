import { sitePhotography } from '@/data/editorial-images';
import { EditorialPhoto } from './EditorialPhoto';

export function Hero() {
  return <section id="home" className="home-hero wedeploy-promise bg-primary text-white">
    <div className="container mx-auto px-4 md:px-6 promise-grid">
      <div className="promise-copy">
        <h1>De juiste mensen.<br />Niet de meeste cv’s.</h1>
        <p>Wij helpen organisaties aan vaste collega’s en tijdelijke versterking. Vanuit ons netwerk, met kennis van het werk en oprechte interesse in de mensen die het doen.</p>
        <p className="promise-services">Werving &amp; selectie · Detachering · Interim</p>
        <div className="promise-actions">
          <a href="/opdrachtgevers" className="action-arrow">Ik zoek versterking</a>
          <a href="/vacatures" className="action-arrow">Ik zoek een volgende stap</a>
        </div>
      </div>
      <div className="promise-image">
        <EditorialPhoto photo={sitePhotography['facilitair-management']} priority sizes="(min-width: 768px) 44vw, 100vw" />
        <p>Projectmanagement · Facility Management · Vastgoed · Technisch beheer</p>
      </div>
    </div>
  </section>;
}
