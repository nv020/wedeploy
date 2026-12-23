/** Search copy is managed here, separately from visible headings and article intros.
 * Character counts are editorial guardrails, not Google's display limits.
 * Lead with the subject; use a next step suited to each page's search intent.
 */
import { commercialSitePages } from "./commercial";

type SearchCopy = { title: string; description: string };
const entries: [string, string, string][] = [
  ['/', 'Wedeploy | Recruitment, detachering & interim in Amsterdam', 'Wedeploy verbindt organisaties met de juiste mensen. Werving & selectie, detachering en interim in projectmanagement, facility management en vastgoed.'],
  ['/opdrachtgevers', 'Personeel vinden | Recruitment & tijdelijke inzet | Wedeploy', 'Een vaste collega vinden of jouw team tijdelijk versterken? Wedeploy zoekt en spreekt professionals voor werving & selectie, detachering en interim.'],
  ['/professionals', 'Beschikbare professionals | Ons netwerk | Wedeploy', 'Bekijk professionals uit ons netwerk voor vaste functies of tijdelijke opdrachten in projectmanagement, facilitair management, vastgoed en andere vakgebieden.'],
  ['/vacatures', 'Vacatures & opdrachten | Vast, detachering en zzp | Wedeploy', 'Op zoek naar een baan of opdracht in projectmanagement, facility management of vastgoed? Bekijk de mogelijkheden en stuur je cv naar Wedeploy.'],
  ['/expertise-diensten', 'Recruitment in projectmanagement, facility & vastgoed | Wedeploy', 'Ontdek onze expertise in projectmanagement en PMO, facilitair management, vastgoed en technisch beheer. Voor vaste functies en tijdelijke opdrachten.'],
  ['/over-ons', 'Over Wedeploy | Recruitment- en detacheringsbureau Amsterdam', 'Wedeploy verbindt organisaties met professionals vanuit een persoonlijk netwerk en praktijkervaring in projectmanagement, facility management en vastgoed.'],
  ['/contact', 'Contact | Recruitmentbureau Wedeploy Amsterdam', 'Een vacature invullen, tijdelijke versterking zoeken of jouw volgende stap bespreken? Neem contact op met Wedeploy in Amsterdam. Bel 085 212 8668.'],
  ['/privacy', 'Privacyverklaring | Wedeploy', 'Lees hoe Wedeploy omgaat met jouw persoonsgegevens, cv en sollicitatie, welke rechten je hebt en hoe je contact kunt opnemen over privacy.'],
  ['/veelgestelde-vragen', 'Veelgestelde vragen over recruitment & detachering | Wedeploy', 'Lees antwoorden op vragen over werving & selectie, detachering, interim en zzp-bemiddeling. Voor opdrachtgevers en professionals.'],
  ['/projectmanagement', 'Recruitment Projectmanagement & PMO | Wedeploy', 'Een projectmanager, projectleider of PMO’er nodig? Wedeploy werft en bemiddelt professionals in projectmanagement voor vaste en tijdelijke functies.'],
  ['/facility-management', 'Facility management recruitment & detachering | Wedeploy', 'Een facilitair manager, workplace manager of hospitalityprofessional nodig? Wedeploy bemiddelt voor vaste functies en tijdelijke opdrachten.'],
  ['/vastgoed', 'Vastgoed recruitment & detachering | Wedeploy', 'Een property manager, vastgoedbeheerder of huisvestingsprofessional nodig? Wedeploy zoekt mensen voor vaste functies en tijdelijke opdrachten.'],
  ['/technisch-beheer', 'Recruitment technisch beheer & gebouwinstallaties | Wedeploy', 'Zoek je een technisch beheerder, coördinator of installatieverantwoordelijke? Wedeploy helpt bij werving, detachering en interim-inzet.'],
  ['/werken-in-projectmanagement', 'Werken in projectmanagement & PMO | Deel jouw cv | Wedeploy', 'Toe aan een volgende stap in projectmanagement of PMO? Ontdek functies en mogelijkheden voor vast of tijdelijk werk. Deel jouw cv en plan een intake met ons.'],
  ['/werken-in-facility-management', 'Werken in Facility Management | Deel jouw cv | Wedeploy', 'Een volgende stap in Facility Management, workplace of hospitality? Ontdek vaste functies en tijdelijke opdrachten. Deel jouw cv en maak kennis met ons.'],
  ['/werken-in-vastgoed', 'Werken in vastgoed & huisvesting | Deel jouw cv | Wedeploy', 'Op zoek naar werk in vastgoedbeheer, property management of huisvesting? Ontdek de mogelijkheden en deel jouw cv. In een intake bespreken we wat bij jou past.'],
  ['/werving-selectie', 'Werving & selectie bureau | Recruitment | Wedeploy', 'Wedeploy werft vaste collega’s voor projectmanagement, facilitair management en vastgoed. Van zoekprofiel tot indiensttreding. Bespreek jouw vacature.'],
  ['/detachering', 'Detachering & detavast | Detacheringsbureau Wedeploy', 'Tijdelijk een professional inzetten of toewerken naar een vaste aanstelling? Ontdek detachering en detavast voor projectmanagement, facility management en vastgoed.'],
  ['/interim-zzp', 'Interim professional of zzp’er inhuren | Wedeploy', 'Een interim professional of zzp’er inhuren voor projectmanagement, facilitair management of vastgoed? Bespreek jouw opdracht en benodigde ervaring.'],
  ['/zzp-opdrachten', 'Zzp-opdrachten in projectmanagement, facility & vastgoed | Wedeploy', 'Op zoek naar een zzp-opdracht in projectmanagement, facility management of vastgoed? Deel jouw expertise en beschikbaarheid met Wedeploy.'],
  ['/kennisbank', 'Kennisbank over recruitment, detachering & interim | Wedeploy', 'Lees praktische artikelen over werving & selectie, recruitment uitbesteden, het invullen van vacatures, detachering en interim-inzet.'],
  ['/kennisbank/wat-is-detavast', 'Wat is detavast? Ontdek hoe de overstap werkt | Wedeploy', 'Eerst werken via detachering, daarna mogelijk in vaste dienst: dat is detavast. Lees wie de werkgever is, hoe de overstap werkt en wat je vooraf afspreekt.'],
  ['/kennisbank/detachering-interim-werving-selectie', 'Detachering, interim of werving? Vergelijk de opties | Wedeploy', 'Een vaste collega of tijdelijke expertise nodig? Vergelijk werving & selectie, detachering, interim en detavast. Ontdek welke oplossing bij jouw vraag past.'],
  ['/kennisbank/werken-via-detachering', 'Werken via detachering? Ontdek wat het inhoudt | Wedeploy', 'Wie is jouw werkgever bij detachering en wat spreek je vooraf af? Lees over opdrachten, arbeidsvoorwaarden en begeleiding. Ontdek of deze manier van werken past.'],
  ['/kennisbank/zzper-worden', 'Zzp’er worden? Bekijk de praktische checklist | Wedeploy', 'Wil je starten als zzp’er? Bekijk de checklist voor administratie, geldzaken, risico’s en opdrachten vinden. Lees de voordelen en aandachtspunten vóór je begint.'],
  ['/kennisbank/interim-professional-inhuren', 'Interim professional inhuren? Begin hier | Wedeploy', 'Hoe vind je een interim professional voor jouw organisatie? Lees wat je vastlegt over de opdracht, ervaring, uren en looptijd. Bereid jouw aanvraag gericht voor.'],
  ['/functies', 'Functies in projectmanagement, facility & vastgoed | Wedeploy', 'Ontdek werkzaamheden, ervaring en werkomgevingen voor projectmanagers, PMO’ers, facilitair managers, vastgoedbeheerders en andere professionals.'],
  ['/werving-selectie-amsterdam', 'Werving & selectie Amsterdam | Recruitmentbureau Wedeploy', 'Een recruitmentbureau in Amsterdam zoeken? Wedeploy werft vaste collega’s voor projectmanagement, Facility Management en vastgoed. Bespreek jouw vacature.'],
  ['/werving-selectie-facility-management', 'Werving & selectie Facility Management | Wedeploy', 'Een facilitair manager, coördinator of workplace manager werven? Wedeploy zoekt en spreekt kandidaten vanuit ervaring in facilitair management. Bespreek de functie.'],
  ['/werving-selectie-projectmanagement', 'Werving & selectie projectmanagement en PMO | Wedeploy', 'Een vaste projectmanager, projectleider of PMO-professional zoeken? Wedeploy helpt met gerichte werving en persoonlijke selectie. Bespreek jouw vacature.'],
  ['/werving-selectie-vastgoed', 'Werving & selectie vastgoed | Vastgoedrecruitment | Wedeploy', 'Een vastgoedmanager, beheerder of huisvestingsprofessional werven? Wedeploy zoekt een vaste collega voor jouw organisatie. Bespreek de functie en aanpak.'],
  ['/werving-selectie-technisch-beheer', 'Werving & selectie technisch beheer | Wedeploy', 'Een technisch beheerder, coördinator of installatieverantwoordelijke werven? Wedeploy zoekt naar ervaring met jouw gebouwen en installaties. Bespreek de vacature.'],
];

const roles: [string, string, string][] = [
  ['projectmanager', 'Projectmanager', 'planning, budget, teams en projectresultaten'],
  ['projectleider', 'Projectleider', 'uitvoering, planning en afstemming binnen projecten'],
  ['projectcoordinator', 'Projectcoördinator', 'projectplanning, acties en dagelijkse afstemming'],
  ['pmo', 'PMO’er', 'projectondersteuning, voortgang en projectbeheersing'],
  ['projectsecretaris', 'Projectsecretaris', 'overleg, besluiten en informatie binnen projecten'],
  ['procesadviseur', 'Procesadviseur', 'procesanalyse, knelpunten en verbeteringen'],
  ['verandermanager', 'Verandermanager', 'organisatieverandering, uitvoering en draagvlak'],
  ['facilitair-manager', 'Facilitair manager', 'facilitaire teams, budgetten en leveranciers'],
  ['facilitair-coordinator', 'Facilitair coördinator', 'dagelijkse dienstverlening, meldingen en leveranciers'],
  ['workplace-manager', 'Workplace manager', 'ruimtegebruik, werkplekken en dienstverlening'],
  ['hospitality-manager', 'Hospitality manager', 'gastvrijheid, teamleiding en service in organisaties'],
  ['hospitality-medewerker', 'Hospitality medewerker', 'ontvangst, bezoekers en service op locatie'],
  ['contractmanager', 'Contractmanager', 'leveranciersafspraken, prestaties en kosten'],
  ['vastgoedmanager', 'Vastgoedmanager', 'vastgoedportefeuilles, beheer en investeringskeuzes'],
  ['vastgoedbeheerder', 'Vastgoedbeheerder', 'gebouwbeheer, onderhoud en huurderscontact'],
  ['assetmanager-vastgoed', 'Assetmanager vastgoed', 'waarde, risico’s en investeringen in vastgoed'],
  ['huisvestingsmanager', 'Huisvestingsmanager', 'huisvestingsplannen, ruimtebehoefte en verhuizingen'],
  ['technisch-beheerder', 'Technisch beheerder', 'gebouwinstallaties, onderhoud en storingen'],
  ['technisch-coordinator', 'Technisch coördinator', 'onderhoudsplanning en technische werkzaamheden'],
  ['installatieverantwoordelijke', 'Installatieverantwoordelijke', 'elektrische veiligheid, bevoegdheden en beheer'],
  ['monteur-elektrotechniek', 'Monteur elektrotechniek', 'gebouwinstallaties, onderhoud en storingsonderzoek'],
  ['managementassistent', 'Managementassistent', 'agenda’s, informatie en managementondersteuning'],
  ['office-manager', 'Office manager', 'kantoororganisatie, voorzieningen en ondersteuning'],
  ['administratief-medewerker', 'Administratief medewerker', 'dossiers, informatie en administratieve verwerking'],
  ['financieel-medewerker', 'Financieel medewerker', 'facturen, betalingen en financiële administratie'],
  ['manager-bedrijfsvoering', 'Manager bedrijfsvoering', 'ondersteunende teams, middelen en werkprocessen'],
];
for (const [slug, name, topics] of roles) {
  entries.push([
    `/functies/${slug}`,
    `Wat doet ${slug === 'pmo' ? 'een PMO’er' : 'een ' + name.toLocaleLowerCase('nl-NL')}? | Wedeploy`,
    `Wat doet een ${slug === 'pmo' ? 'PMO’er' : name.toLocaleLowerCase('nl-NL')}? Lees over ${topics}. Bekijk de taken en mogelijkheden voor werk of inhuur.`,
  ]);
}
for (const page of commercialSitePages) entries.push([page.path, page.title, page.description]);

export const searchCopy: Record<string, SearchCopy> = Object.fromEntries(entries.map(([path, title, description]) => [path, { title, description }]));
