import type { PageImage } from './page-images';

export type CommercialLink = { href: string; label: string };
export type CommercialSection = { title: string; paragraphs: string[]; points?: string[] };
export type CommercialPage = {
  path: string; label: string; title: string; description: string;
  heading: string; intro: string; image: PageImage;
  parent: CommercialLink; cta: string; context: string;
  sections: CommercialSection[];
  faq: { question: string; answer: string }[];
};

export const commercialPages: CommercialPage[] = [
  {
    path: '/kosten-werving-selectie', label: 'Kosten werving & selectie',
    title: 'Kosten werving & selectie | Aanpak en afspraken | Wedeploy',
    description: 'Wat kost het om een vacature via een bureau in te vullen? Lees hoe Wedeploy de vergoeding, werkzaamheden en betaling vooraf met je afspreekt.',
    heading: 'Wat kost werving & selectie?',
    intro: 'Je wilt weten wat je uitbesteedt en wat dat kost. Bij Wedeploy ontvang je vooraf een voorstel voor jouw vacature, met de werkzaamheden, vergoeding en betaalafspraken.',
    image: { src: '/images/context-contractmanager-v2.webp', alt: 'Professionals bespreken documenten en afspraken aan tafel', width: 1100, height: 800 },
    parent: { href: '/werving-selectie', label: 'Werving & selectie' },
    cta: 'Bespreek jouw vacature', context: 'Voorstel werving & selectie',
    sections: [
      { title: 'De functie en de zoektocht bepalen het voorstel', paragraphs: ['Een facilitair coördinator werven vraagt om een andere zoektocht dan het vinden van een ervaren vastgoedmanager. We bespreken de verantwoordelijkheid, gewenste ervaring, werklocatie, uren en arbeidsvoorwaarden. Ook de werving die je zelf al hebt gedaan nemen we mee.', 'Op basis daarvan stellen we een aanpak en vergoeding voor. Zo kun je beoordelen of de samenwerking past voordat we starten. Er staat daarom geen standaardprijs op deze pagina.'] },
      { title: 'Wat neemt Wedeploy uit handen?', paragraphs: ['In het voorstel staat welke onderdelen Wedeploy verzorgt. We maken het zoekprofiel scherp, zoeken en benaderen kandidaten, voeren persoonlijke intakes en begeleiden de afgesproken selectie. De precieze taakverdeling stemmen we met je af.'], points: ['Het functieprofiel en de manier waarop we kandidaten benaderen.', 'De gesprekken met kandidaten over ervaring, motivatie en verwachtingen.', 'De introducties, gesprekken met jouw organisatie en terugkoppeling.', 'De afstemming over voorwaarden en een mogelijke start.'] },
      { title: 'Wanneer betaal je?', paragraphs: ['We leggen vooraf vast wanneer een vergoeding verschuldigd is en welke betaaltermijn geldt. Ook eventuele aanvullende werkzaamheden bespreken we vooraf. Zo kun je het voorstel vergelijken op zowel de prijs als de inhoud.', 'Wil je weten of een vergoeding alleen bij een plaatsing mogelijk is? Leg de vacature voor. We bespreken welke afspraken passen; een bepaalde betaalvorm geldt niet automatisch voor iedere zoekopdracht.'] },
      { title: 'Exclusiviteit en garantie zijn afspraken op maat', paragraphs: ['Bij een exclusieve zoekopdracht spreek je af dat Wedeploy gedurende een bepaalde periode de werving verzorgt. We leggen vast wat die periode is, hoe we samenwerken en hoe we de voortgang bespreken.', 'Als we een garantieregeling overeenkomen, staat in het voorstel wanneer die geldt en wat er gebeurt als een plaatsing anders loopt dan verwacht. De voorwaarden en de eventuele vervolgstappen leggen we vooraf vast.'] },
      { title: 'Een voorstel voor jouw vacature', paragraphs: ['Een functietitel, korte omschrijving, standplaats en gewenste inzet zijn genoeg om het gesprek te beginnen. Heb je al een vacaturetekst? Stuur de tekst gerust mee in je bericht. We bespreken de vraag en werken de aanpak uit.'] },
    ],
    faq: [
      { question: 'Kan ik een voorstel vragen zonder complete vacaturetekst?', answer: 'Ja. Beschrijf kort de functie, locatie en gewenste ervaring. We bespreken wat nog nodig is om de zoektocht en vergoeding te bepalen.' },
      { question: 'Is een gesprek over de kosten vrijblijvend?', answer: 'Ja. We bespreken jouw vraag vrijblijvend. We starten een zoekopdracht pas nadat je akkoord bent met het voorstel.' },
      { question: 'Is werving & selectie hetzelfde als detachering?', answer: 'Nee. Bij werving & selectie komt de kandidaat rechtstreeks bij jouw organisatie in dienst. Bij detachering is Wedeploy de werkgever en spreek je een vergoeding voor de inzet af.' },
    ],
  },
  {
    path: '/interim-projectmanager', label: 'Interim projectmanager inhuren',
    title: 'Interim projectmanager inhuren | Projectmanagement | Wedeploy',
    description: 'Tijdelijk een projectmanager, projectleider of PMO-professional nodig? Wedeploy zoekt ervaring voor jouw project. Bespreek de opdracht en gewenste start.',
    heading: 'Een interim projectmanager nodig?',
    intro: 'Een project starten, een vertrokken projectmanager vervangen of een vastgelopen traject weer organiseren. We zoeken tijdelijke versterking die past bij de opgave en het projectteam.',
    image: { src: '/images/functie-projectleider.webp', alt: 'Projectteam bespreekt plannen rond een vergadertafel', width: 1100, height: 800 },
    parent: { href: '/projectmanagement', label: 'Projectmanagement & PMO' },
    cta: 'Bespreek jouw project', context: 'Interim projectmanager inhuren',
    sections: [
      { title: 'Welke verantwoordelijkheid moet iemand overnemen?', paragraphs: ['Een verhuizing begeleiden, een nieuwe werkwijze invoeren of verschillende partijen rond een vastgoedproject bij elkaar brengen: het vraagt niet steeds om dezelfde projectmanager. We bespreken het resultaat, de projectfase en de ruimte die iemand krijgt om besluiten te nemen.', 'Onze praktijkervaring ligt in projectmanagement, Facility Management en vastgoed. Ook een project in een andere omgeving kun je voorleggen. We beoordelen of we passende ervaring kunnen vinden.'] },
      { title: 'Projectmanager, projectleider of PMO?', paragraphs: ['Zoek je iemand die verantwoordelijk wordt voor resultaat, planning en budget? Dan ligt een projectmanager of projectleider voor de hand. Heeft de projectleiding vooral ondersteuning nodig bij informatie, acties en rapportages, dan kan een PMO-professional of projectcoördinator beter passen.'], points: ['Projectmanagement: samenhang, besluitvorming en verantwoordelijkheid voor de voortgang.', 'Projectleiding: uitvoering en afstemming met gebruikers, adviseurs en leveranciers.', 'PMO en projectondersteuning: planning, rapportages, acties en informatie op orde houden.'] },
      { title: 'Een opdracht die vooraf duidelijk is', paragraphs: ['Voor we zoeken, bespreken we wat iemand moet opleveren en welke ervaring daarvoor nodig is. Uren, looptijd en aanwezigheid op locatie horen daarbij. Zo zoek je niet alleen op functietitel, maar op de bijdrage die jouw organisatie nodig heeft.'], points: ['Het doel, de huidige projectfase en de belangrijkste knelpunten.', 'De verantwoordelijkheid, beslisruimte en samenwerking met het team.', 'De gewenste start, uren, looptijd, locatie en het beschikbare budget.'] },
      { title: 'Gericht zoeken en persoonlijk kennismaken', paragraphs: ['We bekijken ons netwerk en benaderen waar nodig andere professionals. In een persoonlijke intake bespreken we relevante projecten, werkwijze en beschikbaarheid. Bij een mogelijke aansluiting stemmen we een kennismaking met jouw organisatie af.', 'Wedeploy is gevestigd in Amsterdam en werkt landelijk. De werklocatie en benodigde aanwezigheid bepalen mede welke professionals we benaderen.'] },
      { title: 'Interim gaat over de inzet, niet vanzelf over zzp', paragraphs: ['Een tijdelijke opdracht kan via detachering worden ingevuld of, waar de opdracht en manier van samenwerken zich daarvoor lenen, door een zelfstandig professional. We bespreken de inzetvorm en voorwaarden voordat iemand start.', 'Wil je juist een vaste projectmanager aannemen? Dan helpen we met werving & selectie. De kandidaat komt in dat geval rechtstreeks bij jouw organisatie in dienst.'] },
    ],
    faq: [
      { question: 'Kan ik ook tijdelijke PMO-ondersteuning aanvragen?', answer: 'Ja. We bespreken of jouw projectteam een PMO-professional, projectcoördinator of projectsecretaris nodig heeft. De werkzaamheden en gewenste zelfstandigheid bepalen het zoekprofiel.' },
      { question: 'Hoe snel kan een projectmanager starten?', answer: 'Dat hangt af van het profiel en de beschikbaarheid. Geef jouw gewenste start door; we bespreken welke zoektocht haalbaar is. We beloven vooraf geen vaste starttermijn.' },
      { question: 'Wat kost een interim projectmanager?', answer: 'De vergoeding hangt af van de verantwoordelijkheid, ervaring, inzetvorm en afgesproken werkzaamheden. Je ontvangt vooraf een voorstel voor de opdracht.' },
    ],
  },
  {
    path: '/interim-facilitair-manager', label: 'Interim facilitair manager',
    title: 'Interim facilitair manager | Tijdelijke versterking | Wedeploy',
    description: 'Een interim facility manager nodig voor vervanging, leiding of facilitaire regie? Wedeploy zoekt passende ervaring. Bespreek jouw tijdelijke personeelsvraag.',
    heading: 'Een interim facilitair manager nodig?',
    intro: 'Tijdelijke leiding voor de facilitaire organisatie, vervanging of extra ervaring bij een verandering. We zoeken een facility manager die past bij de dienstverlening, locaties en mensen.',
    image: { src: '/images/context-workplace-manager-v2.webp', alt: 'Professionals bespreken de werkomgeving tijdens een rondgang op kantoor', width: 1100, height: 800 },
    parent: { href: '/facility-management', label: 'Facility Management' },
    cta: 'Bespreek jouw facilitaire vraag', context: 'Interim facilitair manager',
    sections: [
      { title: 'Continuïteit of een verandering begeleiden', paragraphs: ['Een manager valt uit, een vaste vacature staat nog open of de organisatie verandert. Je wilt dat de dienstverlening doorgaat en dat duidelijk is wie de regie heeft. Een interim facilitair manager kan tijdelijk verantwoordelijkheid overnemen.', 'Gaat het vooral om een verhuizing, een aanbesteding of het verbeteren van processen? Dan bespreken we of een facilitair projectleider of een specialist beter past. De opgave bepaalt wie je nodig hebt.'] },
      { title: 'De facilitaire omgeving maakt het verschil', paragraphs: ['Een kantoor met hospitality en workplace services vraagt om andere ervaring dan een organisatie met meerdere locaties en veel technisch beheer. We bespreken de verdeling tussen eigen medewerkers en leveranciers, de budgetten en de verantwoordelijkheid voor hard en soft services.'], points: ['Leidinggeven aan een facilitair team en afstemming met de organisatie.', 'Regie op schoonmaak, beveiliging, catering, ontvangst en andere diensten.', 'Leveranciers, contractafspraken en facilitaire budgetten bewaken.', 'Workplace management, huisvesting en veranderingen in dienstverlening.'] },
      { title: 'Ervaring aan opdrachtgeverszijde', paragraphs: ['Onze achtergrond ligt in het aansturen van facilitaire dienstverlening, vastgoedbeheer en projecten. Daardoor kunnen we gericht doorvragen over de situatie: waar is continuïteit nodig, welke beslissingen liggen er en wat verwacht het team?', 'We bespreken ook welke taken bij andere afdelingen of leveranciers blijven. Dat helpt om de tijdelijke opdracht uitvoerbaar te maken en de juiste ervaring te zoeken.'] },
      { title: 'Van opdracht naar kennismaking', paragraphs: ['We maken afspraken over taken, uren, looptijd, werkplek en gewenste start. Daarna zoeken we in ons netwerk en benaderen we passende professionals. Iedereen die we voorstellen spreken we eerst persoonlijk.', 'Vanuit Amsterdam bemiddelen we landelijk. We stemmen vooraf af op welke locaties iemand nodig is. De beschikbaarheid bevestigen we bij een concrete aanvraag.'] },
      { title: 'Tijdelijk versterken of een vaste collega werven', paragraphs: ['Bij tijdelijke inzet bespreken we detachering of een zzp-opdracht, afhankelijk van de werkzaamheden en manier van samenwerken. De vergoeding, verantwoordelijkheid en voorwaarden leggen we vooraf vast.', 'Zoek je structurele versterking? Via werving & selectie zoeken we een facilitair manager, coördinator of workplace manager die rechtstreeks bij jouw organisatie in dienst komt.'] },
    ],
    faq: [
      { question: 'Is een facility manager hetzelfde als een facilitair manager?', answer: 'De benamingen worden vaak voor vergelijkbaar werk gebruikt. Verantwoordelijkheid, teamomvang en diensten kunnen wel verschillen. Daarom bespreken we het takenpakket in plaats van alleen de titel.' },
      { question: 'Zoeken jullie ook facilitair coördinatoren?', answer: 'Ja. Gaat het vooral om dagelijkse coördinatie en het afstemmen van dienstverlening, dan kan een facilitair coördinator passend zijn. We bespreken het niveau en de benodigde zelfstandigheid.' },
      { question: 'Kan de opdracht voor meerdere locaties zijn?', answer: 'Ja. We nemen de locaties, benodigde aanwezigheid en reisbewegingen mee in het zoekprofiel. Zo weten professionals vooraf wat de opdracht praktisch vraagt.' },
    ],
  },
];

export const commercialSitePages = commercialPages.map(({ path, label, title, description }) => ({ path, label, title, description }));

// Each page links to the next useful commercial step, not to every service.
export const commercialLinksByPath: Record<string, CommercialLink[]> = {
  '/': [{ href: '/werving-selectie', label: 'Werving & selectie' }, { href: '/werving-selectie-amsterdam', label: 'Een recruitmentbureau in Amsterdam' }],
  '/opdrachtgevers': [{ href: '/werving-selectie', label: 'Een vaste collega werven' }, { href: '/kosten-werving-selectie', label: 'Kosten en afspraken' }],
  '/werving-selectie': [{ href: '/kosten-werving-selectie', label: 'Kosten werving & selectie' }, { href: '/werving-selectie-amsterdam', label: 'Werving & selectie Amsterdam' }],
  '/werving-selectie-amsterdam': [{ href: '/werving-selectie-projectmanagement', label: 'Werving projectmanagement & PMO' }, { href: '/werving-selectie-facility-management', label: 'Werving Facility Management' }, { href: '/werving-selectie-vastgoed', label: 'Werving vastgoed' }, { href: '/kosten-werving-selectie', label: 'Kosten en afspraken' }],
  '/werving-selectie-facility-management': [{ href: '/kosten-werving-selectie', label: 'Kosten werving & selectie' }, { href: '/interim-facilitair-manager', label: 'Tijdelijk een facilitair manager inzetten' }],
  '/werving-selectie-projectmanagement': [{ href: '/kosten-werving-selectie', label: 'Kosten werving & selectie' }, { href: '/interim-projectmanager', label: 'Een interim projectmanager inhuren' }],
  '/werving-selectie-vastgoed': [{ href: '/kosten-werving-selectie', label: 'Kosten werving & selectie' }, { href: '/vastgoed', label: 'Tijdelijke versterking in vastgoed' }],
  '/werving-selectie-technisch-beheer': [{ href: '/kosten-werving-selectie', label: 'Kosten werving & selectie' }, { href: '/technisch-beheer', label: 'Technisch beheer en tijdelijke inzet' }],
  '/projectmanagement': [{ href: '/werving-selectie-projectmanagement', label: 'Een projectmanager of PMO’er werven' }, { href: '/interim-projectmanager', label: 'Interim projectmanagement' }],
  '/facility-management': [{ href: '/werving-selectie-facility-management', label: 'Werving & selectie Facility Management' }, { href: '/interim-facilitair-manager', label: 'Een interim facilitair manager inzetten' }],
  '/vastgoed': [{ href: '/werving-selectie-vastgoed', label: 'Werving & selectie vastgoed' }, { href: '/interim-zzp', label: 'Interim professionals' }],
  '/technisch-beheer': [{ href: '/werving-selectie-technisch-beheer', label: 'Technische professionals werven' }, { href: '/detachering', label: 'Detachering en detavast' }],
  '/interim-zzp': [{ href: '/interim-projectmanager', label: 'Interim projectmanager inhuren' }, { href: '/interim-facilitair-manager', label: 'Interim facilitair manager' }],
  '/kosten-werving-selectie': [{ href: '/werving-selectie', label: 'Onze aanpak bij werving & selectie' }, { href: '/detachering', label: 'Detachering en detavast' }],
  '/interim-projectmanager': [{ href: '/werving-selectie-projectmanagement', label: 'Een vaste projectmanager werven' }, { href: '/projectmanagement', label: 'Projectmanagement & PMO' }, { href: '/kennisbank/interim-professional-inhuren', label: 'Een interim opdracht voorbereiden' }],
  '/interim-facilitair-manager': [{ href: '/werving-selectie-facility-management', label: 'Een vaste facilitair manager werven' }, { href: '/facility-management', label: 'Facility Management' }, { href: '/kennisbank/detachering-interim-werving-selectie', label: 'Welke inzetvorm past?' }],
  '/professionals': [{ href: '/werving-selectie', label: 'Een gerichte zoekopdracht bespreken' }],
};

const hiringByGroup: Record<string, string> = {
  projecten: '/werving-selectie-projectmanagement', facility: '/werving-selectie-facility-management',
  vastgoed: '/werving-selectie-vastgoed', techniek: '/werving-selectie-technisch-beheer',
};
export function employerLinksForRole(group: string): CommercialLink[] {
  const links = [{ href: hiringByGroup[group] ?? '/werving-selectie', label: 'Werving & selectie voor deze functie' }];
  if (group === 'projecten') links.push({ href: '/interim-projectmanager', label: 'Tijdelijke projectleiding of PMO' });
  if (group === 'facility') links.push({ href: '/interim-facilitair-manager', label: 'Tijdelijke facilitaire versterking' });
  return links;
}
