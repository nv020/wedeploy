import { sitePhotography } from '@/data/editorial-images';

const areas = [
  { title: 'Projectmanagement', text: 'Projectmanagers, projectleiders en PMO’ers die projecten leiden of ondersteunen.', href: '/projectmanagement', photo: sitePhotography.projectplanning },
  { title: 'Facility Management', text: 'Mensen die facilitaire teams, leveranciers en de dagelijkse dienstverlening aansturen.', href: '/facility-management', photo: sitePhotography.werkomgeving },
  { title: 'Vastgoed & huisvesting', text: 'Professionals voor het beheren, onderhouden en verbeteren van gebouwen.', href: '/vastgoed', photo: sitePhotography.vastgoedportefeuille },
  { title: 'Technisch beheer', text: 'Technische coördinatoren en projectleiders voor onderhoud en gebouwinstallaties.', href: '/technisch-beheer', photo: sitePhotography.gebouwinstallaties },
];

export function ExpertiseAreas() {
  return <section id="diensten-expertise" className="home-expertise">
    <div className="container mx-auto px-4 md:px-6">
      <header className="home-expertise-heading">
        <h2>Onze vakgebieden</h2>
        <p>We zoeken professionals voor vaste functies en tijdelijke opdrachten binnen deze vakgebieden.</p>
      </header>
      <div className="home-expertise-grid">{areas.map(area => <a className="home-expertise-link" href={area.href} key={area.href}>
        <div className="home-expertise-photo"><img src={area.photo.src} alt={area.photo.alt} width={area.photo.width} height={area.photo.height} loading="lazy" decoding="async" style={area.photo.position ? { objectPosition: area.photo.position } : undefined} /></div>
        <div className="home-expertise-copy"><h3>{area.title}</h3><p>{area.text}</p><span className="action-arrow">Bekijk het vakgebied</span></div>
      </a>)}</div>
    </div>
  </section>;
}
