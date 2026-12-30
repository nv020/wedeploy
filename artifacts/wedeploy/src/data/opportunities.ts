import catalog from '@/content/opportunities.json';
import { isVacancyPublic, isVacancyOpen, isProfessionalPublic, validateOpportunities, type Vacancy, type AvailableProfessional, type SectorKey } from './publication';
import { getOpenWerecruitReferrals } from './werecruit-referrals';
export type { Vacancy, AvailableProfessional } from './publication';
const jobs = catalog.vacancies as Vacancy[];
const profiles = catalog.professionals as AvailableProfessional[];
validateOpportunities(jobs, profiles);
export const publicVacancies = jobs.filter(job => isVacancyPublic(job));
export const vacancies = jobs.filter(job => isVacancyOpen(job));
export const availableProfessionals = profiles.filter(profile => isProfessionalPublic(profile));

// Fixed roles handled by our recruitment label appear in the same listings without a duplicate detail page.
export function getVisibleVacancyCards(sector?: SectorKey, now = Date.now()) {
  const local = jobs.filter(job => isVacancyOpen(job, now) && (!sector || job.sector === sector)).map(job => ({
    slug: job.slug, title: job.title, contract: job.contract, meta: [job.location, job.hours, 'Start: ' + job.start].join(' · '),
    intro: job.intro, salary: undefined as string | undefined, href: '/vacatures/' + job.slug, action: 'Bekijk de vacature & reageer'
  }));
  const partner = getOpenWerecruitReferrals(now).filter(job => !sector || job.sector === sector).map(job => ({
    slug: 'werecruit-' + job.slug, title: job.title, contract: job.contract === 'jaarcontract' ? 'Jaarcontract bij opdrachtgever' : 'Vast contract bij opdrachtgever', meta: job.location,
    intro: job.summary, salary: job.salary, href: job.href, action: 'Bekijk vacature bij Werecruit'
  }));
  return [...local, ...partner];
}
