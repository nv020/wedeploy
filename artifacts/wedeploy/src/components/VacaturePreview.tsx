import { VacancyCards } from "./VacancyCards";
import { vacancies } from "@/data/opportunities";
import { isVacancyOpen } from "@/data/publication";

export function VacaturePreview() {
  const hasVacancies = vacancies.some(job => isVacancyOpen(job));
  return <section id="vacatures" className={`vacancy-preview ${hasVacancies ? "has-vacancies" : "open-registration"}`}>
    <div className="container mx-auto">
      {hasVacancies ? <>
        <header className="brand-split-heading"><h2 className="section-title">Vacatures & opdrachten</h2><p>Bekijk de mogelijkheden voor een volgende stap.</p></header>
        <VacancyCards limit={3} />
        <div className="home-preview-actions"><a className="brand-button brand-button-primary" href="/vacatures">Bekijk alle vacatures</a></div>
      </> : <div className="brand-registration">
        <div><h2 className="section-title">Toe aan een volgende stap?</h2><p>Vertel welk werk je zoekt. We bespreken jouw ervaring en wensen, ook als er nu geen passende vacature is.</p></div>
        <a className="brand-button brand-button-primary" href="/vacatures#inschrijven">Laat je cv achter</a>
      </div>}
    </div>
  </section>;
}
