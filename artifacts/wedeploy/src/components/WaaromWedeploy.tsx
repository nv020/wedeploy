const principles = [
  { title: "We luisteren eerst", text: "Wat moet de nieuwe collega kunnen, hoe werkt het team en wat wil iemand zelf bereiken? We beginnen met die vragen." },
  { title: "We kennen de mensen", text: "We onderhouden ons netwerk ook als er geen vacature is. Zo bereiken we professionals die niet actief solliciteren." },
  { title: "We stellen gericht voor", text: "Geen stapel cv’s. We spreken kandidaten persoonlijk en leggen uit waarom we een kennismaking voorstellen." },
  { title: "We blijven betrokken", text: "We houden contact tijdens de zoektocht, de gesprekken en rond de start. Ook als een volgende vraag pas later komt." },
];
export function WaaromWedeploy() {
  return <section id="aanpak" className="practice-section"><div className="container mx-auto px-4 md:px-6">
    <div className="practice-intro grid md:grid-cols-2 gap-8">
      <div className="practice-heading"><h2 className="section-title">Een goede match begint met elkaar begrijpen.</h2><p className="practice-lead">Wij willen een recruitmentpartner zijn die jouw organisatie kent, niet alleen jouw vacature.</p><a href="/contact?type=opdrachtgever#contact" className="action-arrow practice-service-link">Bespreek wie je zoekt</a></div>
      <div className="promise-principles">{principles.map(({title,text}) => <article key={title}><h3>{title}</h3><p>{text}</p></article>)}</div>
    </div>
    <nav className="audience-routes" aria-label="Versterking voor jouw organisatie">
      <article><p className="route-caption">Een vaste collega</p><h3>Werving &amp; selectie</h3><p>We zoeken en spreken kandidaten voor een functie bij jouw organisatie. Je krijgt een gerichte introductie, met onze toelichting.</p><a href="/werving-selectie" className="action-arrow">Meer over werving &amp; selectie</a></article>
      <article><p className="route-caption">Tijdelijke inzet</p><h3>Interim &amp; detachering</h3><p>Voor vervanging, extra capaciteit of een project bespreken we welke expertise nodig is en zoeken we in ons netwerk.</p><a href="/interim-zzp" className="action-arrow mr-5">Bekijk interim &amp; zzp</a><a href="/detachering" className="action-arrow">Bekijk detachering</a></article>
    </nav>
  </div></section>;
}
