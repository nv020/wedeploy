import type { SectorKey } from './publication';

// Approved public fixed-role cross-listings. Werecruit owns the vacancy text and application form.
// Keep the publication window and reference in sync with Werecruit; remove the record when filled.
type WerecruitReferral = {
  slug: string; reference: string; title: string; sector: SectorKey; location: string;
  summary: string; contract: "vast" | "jaarcontract"; salary?: string; publishedAt: string; closesAt: string;
};
const referrals: readonly WerecruitReferral[] = [
  {
    "slug": "facility-property-manager-amsterdam",
    "reference": "WR-2026-001",
    "title": "Facility / Property Manager",
    "sector": "facility",
    "location": "Amsterdam",
    "contract": "jaarcontract",
    "summary": "Verantwoordelijk voor het technisch beheer en onderhoud van meerdere locaties bij een internationale hospitalityorganisatie.",
    "salary": "€ 60.000 – € 84.000 bruto per jaar, exclusief bonus",
    "publishedAt": "2026-12-29T00:00:00+01:00",
    "closesAt": "2027-02-01T00:00:00+01:00"
  }
];

export function getOpenWerecruitReferrals(now = Date.now(), records: readonly WerecruitReferral[] = referrals) {
  return records.filter(job => Date.parse(job.publishedAt) <= now && now < Date.parse(job.closesAt))
    .map(job => ({...job, href: 'https://www.werecruit.nl/vacatures/' + job.slug + '?utm_source=wedeploy&utm_medium=referral&utm_campaign=vacatures'}));
}
