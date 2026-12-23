import { ArrowRight } from 'lucide-react';

const areas = [
  { title: 'Projectmanagement', href: '/projectmanagement' },
  { title: 'Facility Management', href: '/facility-management' },
  { title: 'Vastgoed & huisvesting', href: '/vastgoed' },
  { title: 'Technisch beheer', href: '/technisch-beheer' },
];

export function ExpertiseAreas() {
  return <section id="diensten-expertise" className="brand-expertise">
    <div className="container mx-auto brand-expertise-layout">
      <h2>Onze vakgebieden</h2>
      <nav aria-label="Onze vakgebieden" className="brand-expertise-links">
        {areas.map(area => <a key={area.href} href={area.href}>{area.title}<ArrowRight size={16} aria-hidden="true" /></a>)}
      </nav>
      <a href="/expertise-diensten" className="brand-text-link brand-expertise-all">Alle expertise <ArrowRight size={16} aria-hidden="true" /></a>
    </div>
  </section>;
}
