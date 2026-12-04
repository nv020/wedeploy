import { useState } from 'react';
import { sitePhotography } from '@/data/editorial-images';

const areas = [
  { title: 'Projectmanagement', text: 'Projectmanagers, projectleiders en PMO’ers die projecten leiden of ondersteunen.', href: '/projectmanagement', photo: sitePhotography.projectplanning },
  { title: 'Facility Management', text: 'Mensen die facilitaire teams, leveranciers en de dagelijkse dienstverlening aansturen.', href: '/facility-management', photo: sitePhotography.werkomgeving },
  { title: 'Vastgoed & huisvesting', text: 'Professionals voor het beheren, onderhouden en verbeteren van gebouwen.', href: '/vastgoed', photo: sitePhotography.vastgoedportefeuille },
  { title: 'Technisch beheer', text: 'Technische coördinatoren en projectleiders voor onderhoud en gebouwinstallaties.', href: '/technisch-beheer', photo: sitePhotography.gebouwinstallaties },
];

export function ExpertiseAreas() {
  const [selected, setSelected] = useState(areas[0].href);
  return <section id="diensten-expertise" className="home-expertise">
    <div className="container mx-auto px-4 md:px-6">
      <header className="home-expertise-heading">
        <h2>Onze vakgebieden</h2>
        <p>We zoeken professionals voor vaste functies en tijdelijke opdrachten binnen deze vakgebieden.</p>
      </header>
      <div className="expertise-explorer">
        <div className="expertise-choices" role="group" aria-label="Kies een vakgebied">
          {areas.map(area => <button key={area.href} type="button" aria-pressed={selected === area.href} aria-controls={`expertise-${area.href.slice(1)}`} onClick={() => setSelected(area.href)}>{area.title === 'Projectmanagement' ? <>Project<wbr />management</> : area.title}</button>)}
        </div>
        <div className="expertise-panels">{areas.map(area => <article id={`expertise-${area.href.slice(1)}`} className="expertise-panel" hidden={selected !== area.href} key={area.href}>
          <div className="home-expertise-photo"><img src={area.photo.src} alt={area.photo.alt} width={area.photo.width} height={area.photo.height} loading="lazy" decoding="async" style={area.photo.position ? { objectPosition: area.photo.position } : undefined} /></div>
          <div className="home-expertise-copy"><h3>{area.title}</h3><p>{area.text}</p><a className="expertise-detail-link" href={area.href}>Meer over {area.title.toLocaleLowerCase('nl-NL')}</a></div>
        </article>)}</div>
      </div>
    </div>
  </section>;
}
