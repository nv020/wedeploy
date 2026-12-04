import { networkMessage } from "@/data/network-message";

export function WaaromWedeploy() {
  return <section id="aanpak" className="practice-section"><div className="container mx-auto px-4 md:px-6">
    <div className="practice-intro grid md:grid-cols-2 gap-8">
      <div><h2 className="section-title">{networkMessage.title}</h2></div>
      <div className="practice-copy">{networkMessage.paragraphs.map(text => <p key={text}>{text}</p>)}<p>We hebben zelf teams aangestuurd, vastgoed beheerd en projecten begeleid. Daardoor begrijpen we wat het werk vraagt en kunnen we gericht doorvragen bij kandidaten.</p><a href="/werving-selectie" className="action-arrow practice-service-link">Zo helpen we bij werving & selectie</a><a href={networkMessage.articleHref} className="commercial-inline-link">{networkMessage.articleLabel}</a></div>
    </div>
    <nav className="audience-routes" aria-label="Kies jouw volgende stap">
      <article><p className="route-caption">Voor organisaties</p><h3>Ik zoek versterking</h3><p>Een vaste collega of tijdelijke versterking voor jouw team.</p><a href="/opdrachtgevers" className="action-arrow">Bekijk hoe we helpen</a></article>
      <article><p className="route-caption">Voor professionals</p><h3>Ik zoek een volgende stap</h3><p>Op zoek naar een vaste baan of nieuwe opdracht? <a className="inline-action" href="/vacatures">Bekijk de mogelijkheden</a> of <a className="inline-action" href="/vacatures#inschrijven">stuur je cv</a>.</p><a href="/vacatures" className="action-arrow">Bekijk vacatures en opdrachten</a></article>
    </nav>
  </div></section>;
}
