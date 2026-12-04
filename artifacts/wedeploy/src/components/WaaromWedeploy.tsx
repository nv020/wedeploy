import { sitePhotography } from "@/data/editorial-images";

export function WaaromWedeploy() {
  const photo = sitePhotography['persoonlijk-gesprek'];
  return <section id="aanpak" className="practice-section"><div className="container mx-auto px-4 md:px-6">
    <div className="practice-intro grid md:grid-cols-2 gap-8">
      <div className="practice-heading"><h2 className="section-title">Een vaste collega of tijdelijke versterking?</h2>
        <div className="practice-photo"><img src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} loading="lazy" decoding="async" style={{ objectPosition: photo.position }} /></div>
      </div>
      <div className="practice-copy">
        <p>Met <a className="inline-action" href="/werving-selectie">werving & selectie</a> zoeken we een nieuwe collega die bij jouw organisatie in dienst komt. Heb je tijdelijk iemand nodig? Dan helpen we je met <a className="inline-action" href="/detachering">detachering</a> of een <a className="inline-action" href="/interim-zzp">interim professional</a>.</p>
        <p>Onze ervaring omvat facilitair management, vastgoed en projectmanagement. We zoeken ook voor andere functies en bespreken samen wie jouw team nodig heeft.</p>
        <details className="practice-background"><summary>Recruitment vanuit de praktijk</summary><p>We hebben zelf facilitaire teams aangestuurd, vastgoed beheerd en projecten begeleid. Daardoor begrijpen we wat het werk vraagt en kunnen we gericht doorvragen bij kandidaten.</p></details>
        <a href="/contact?type=opdrachtgever#contact" className="action-arrow practice-service-link">Bespreek wie je zoekt</a>
      </div>
    </div>
    <nav className="audience-routes" aria-label="Versterking voor jouw organisatie">
      <article><p className="route-caption">Een vaste collega</p><h3>Werving & selectie</h3><p>Vertel wie je zoekt. We bespreken de functie en benaderen geschikte kandidaten.</p><a href="/werving-selectie" className="action-arrow">Meer over werving & selectie</a></article>
      <article><p className="route-caption">Tijdelijke inzet</p><h3>Interim & detachering</h3><p>Voor vervanging, extra werk of een project zoeken we een passende professional.</p><a href="/interim-zzp" className="action-arrow mr-5">Bekijk interim & zzp</a><a href="/detachering" className="action-arrow">Bekijk detachering</a></article>
    </nav>
  </div></section>;
}
