import { getVisibleVacancyCards } from "@/data/opportunities";
import { ArrowUpRight } from "lucide-react";

export function VacaturePreview() {
  const jobs = getVisibleVacancyCards();
  return <section id="vacatures" className={`vacancy-preview ${jobs.length ? "has-vacancies" : "open-registration"}`}>
    <div className="container mx-auto">
      {jobs.length ? <>
        <header className="vacancy-home-heading">
          <h2 className="section-title">Vacatures & opdrachten</h2>
          <a className="brand-button brand-button-primary" href="/vacatures">Bekijk alle vacatures</a>
        </header>
        <div className="vacancy-home-list">
          {jobs.slice(0,3).map(job => <article className="vacancy-home-card" key={job.slug}>
            <div className="vacancy-home-content">
              <div className="vacancy-home-meta"><span>{job.meta}</span><span>{job.contract}</span></div>
              <h3><a href={job.href}>{job.title}</a></h3>
              <p>{job.intro}</p>
            </div>
            <div className="vacancy-home-action">
              {job.salary && <p className="vacancy-home-salary">{job.salary}</p>}
              <a className="vacancy-home-link" href={job.href}>{job.action}<ArrowUpRight size={17} aria-hidden="true" /></a>
            </div>
          </article>)}
        </div>
      </> : <div className="brand-registration">
        <div><h2 className="section-title">Toe aan een volgende stap?</h2><p>Vertel welk werk je zoekt. We bespreken jouw ervaring en wensen, ook als er nu geen passende vacature is.</p></div>
        <a className="brand-button brand-button-primary" href="/vacatures#inschrijven">Laat je cv achter</a>
      </div>}
    </div>
  </section>;
}
