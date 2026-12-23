import { AvailableProfessionals } from "./AvailableProfessionals";

export function ProfessionalPreview() {
  return <section className="network-preview" id="professionals">
    <div className="container mx-auto">
      <header className="brand-split-heading">
        <h2 className="section-title">Maak kennis met ons netwerk</h2>
        <p>Een greep uit de professionals die we begeleiden. Interesse in een profiel? We stemmen de actuele beschikbaarheid persoonlijk af.</p>
      </header>
      <AvailableProfessionals limit={3} />
      <div className="home-preview-actions">
        <a href="/professionals" className="action-arrow brand-button brand-button-primary">Bekijk alle professionals</a>
        <a className="brand-text-link" href="/contact?type=opdrachtgever#contact">Bespreek wie je zoekt</a>
      </div>
    </div>
  </section>;
}
