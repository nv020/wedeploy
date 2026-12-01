import { searchCopy } from './search-copy';
import type { PageImage } from './page-images';
import type { SectorKey } from './publication';

type HiringPage = {
  slug: string; label: string; heroTitle: string; intro: string;
  heading: string; paragraphs: string[]; image: PageImage;
  situations: [string, string][]; roles: { title: string; text: string; href: string }[];
  selectionTitle: string; selection: string[]; sector?: SectorKey;
  contextTitle: string; context: string; areaPath?: string;
  faq: { question: string; answer: string }[];
};

export const hiringPages: HiringPage[] = [
  {
    heroTitle: 'Werving & selectie voor Facility Management',
    slug: 'werving-selectie-facility-management', label: 'Werving & selectie Facility Management',
    intro: 'Een facilitair manager, coördinator of workplace manager nodig? We zoeken en spreken kandidaten voor jouw organisatie. De nieuwe collega komt rechtstreeks bij je in dienst.',
    heading: 'Wie heeft jouw facilitaire team nodig?',
    paragraphs: [
      'Een team aansturen, leveranciers aan afspraken houden of de werkomgeving verbeteren: facilitaire functies verschillen per organisatie. We kijken naar de taken, het team en de diensten waarvoor de nieuwe collega verantwoordelijk wordt.',
      'We hebben zelf facilitaire teams en leveranciers aangestuurd. Die ervaring helpt ons om de functie te begrijpen en kandidaten te beoordelen op het werk dat ze bij jou gaan doen.'
    ],
    image: { src: '/images/context-workplace-manager-v2.webp', alt: 'Twee professionals tijdens een rondgang op kantoor', width: 1100, height: 800 },
    situations: [
      ['De facilitaire organisatie versterken', 'Een manager of coördinator vertrekt, het aantal locaties groeit of het team krijgt een ander takenpakket. We bespreken welke verantwoordelijkheid de nieuwe collega overneemt en wat diegene moet kunnen organiseren.'],
      ['Meer regie op dienstverlening', 'Je wilt de samenwerking met leveranciers verbeteren, afspraken beter bewaken of workplace en hospitality verder ontwikkelen. We zoeken naar ervaring met de diensten en de omgeving waarin iemand gaat werken.']
    ],
    roles: [
      { title: 'Facilitair manager', text: 'Voor leiding aan de facilitaire organisatie, budgetten en leveranciers.', href: '/functies/facilitair-manager' },
      { title: 'Facilitair coördinator', text: 'Voor het organiseren van onderhoud, schoonmaak, catering en andere facilitaire diensten.', href: '/functies/facilitair-coordinator' },
      { title: 'Workplace manager', text: 'Voor werkplekken, ruimtegebruik en de dienstverlening aan medewerkers.', href: '/functies/workplace-manager' },
      { title: 'Contractmanager', text: 'Voor leveranciersafspraken, prestaties en contractbeheer binnen FM.', href: '/functies/contractmanager' }
    ],
    selectionTitle: 'Wat vraagt jouw facilitaire omgeving?',
    selection: ['Ervaring met vergelijkbare locaties en dienstverlening.', 'Ervaring met dagelijkse aansturing en het maken van plannen.', 'Ervaring met leveranciers, contracten en budgetten.', 'De manier van samenwerken met medewerkers, gebruikers en management.'],
    sector: 'facility', areaPath: '/facility-management',
    contextTitle: 'Ook workplace en hospitality.',
    context: 'Een hospitality manager, teamleider of andere facilitaire functie invullen? We bespreken de rol binnen jouw organisatie. Gaat het om tijdelijke vervanging of een verbeteropdracht, dan kijken we ook naar detachering en interim.',
    faq: [
      { question: 'Werven jullie ook voor workplace en hospitality?', answer: 'Ja. Deze functies vallen binnen onze expertise in Facility Management. We bespreken of de nadruk ligt op ontvangst en service, het aansturen van een team of het organiseren van de werkomgeving.' },
      { question: 'Komt de kandidaat bij ons in dienst?', answer: 'Ja. Bij werving & selectie sluit de kandidaat rechtstreeks een arbeidsovereenkomst met jouw organisatie. Voor tijdelijke inzet bespreken we apart detachering of interim.' },
      { question: 'Wat kost de zoektocht?', answer: 'De vergoeding stemmen we af op de functie en de afgesproken aanpak. Je ontvangt vooraf een voorstel met kosten, betaalmomenten en voorwaarden. We starten na jouw akkoord.' }
    ]
  },
  {
    heroTitle: 'Een projectmanager of PMO-professional werven',
    slug: 'werving-selectie-projectmanagement', label: 'Werving & selectie projectmanagement',
    intro: 'Een projectmanager, projectleider of PMO’er voor jouw organisatie? We zoeken naar mensen met de ervaring en manier van werken die bij jouw projecten passen.',
    heading: 'Welke ervaring vraagt het project?',
    paragraphs: [
      'Een projectmanager voor een verhuizing heeft andere ervaring nodig dan iemand die een organisatieverandering begeleidt. Ook binnen PMO lopen functies uiteen: van praktische ondersteuning tot planning, rapportage en projectbeheersing.',
      'We zoeken mensen die vergelijkbare projecten hebben uitgevoerd. Daarbij letten we op hun verantwoordelijkheid voor planning en budget en de manier waarop ze samenwerken met het team en andere betrokkenen.'
    ],
    image: { src: '/images/functie-projectleider.webp', alt: 'Een projectteam bespreekt plannen rond een vergadertafel', width: 1100, height: 800 },
    situations: [
      ['Een eigen projectorganisatie opbouwen', 'Er komen meer projecten of je wilt minder afhankelijk zijn van tijdelijke inzet. We zoeken een vaste collega die past bij de opgaven en de manier waarop jouw organisatie projecten uitvoert.'],
      ['Meer overzicht en voortgang', 'Het projectteam heeft hulp nodig bij planning, rapportages en het opvolgen van afspraken. We zoeken een PMO’er of projectcoördinator die dat werk oppakt.']
    ],
    roles: [
      { title: 'Projectmanager', text: 'Voor het aansturen van projecten en bewaken van resultaat, budget en planning.', href: '/functies/projectmanager' },
      { title: 'Projectleider', text: 'Voor de uitvoering en dagelijkse afstemming binnen een project.', href: '/functies/projectleider' },
      { title: 'PMO’er', text: 'Voor projectondersteuning, rapportages en het bewaken van afspraken.', href: '/functies/pmo' },
      { title: 'Projectcoördinator', text: 'Voor planning, acties en de samenwerking tussen betrokkenen.', href: '/functies/projectcoordinator' }
    ],
    selectionTitle: 'Waar letten we op bij de selectie?',
    selection: ['Ervaring met vergelijkbare projecten en projectfases.', 'De omvang van budgetten, teams en verantwoordelijkheden.', 'Omgaan met verschillende belangen en besluitvorming.', 'De balans tussen organiseren, uitvoeren en rapporteren.'],
    sector: 'projecten', areaPath: '/projectmanagement',
    contextTitle: 'Van huisvesting tot procesverbetering.',
    context: 'We hebben ervaring met projecten rond vastgoed, huisvesting en dienstverlening. Zoek je iemand voor één project of voor tijdelijke vervanging? Dan helpen we ook met interim of detachering.',
    faq: [
      { question: 'Zoeken jullie ook PMO’ers?', answer: 'Ja. We zoeken ook projectondersteuners, projectcoördinatoren en projectsecretarissen. We bespreken de taken en het gewenste niveau van zelfstandigheid om het profiel goed af te bakenen.' },
      { question: 'Kan de functie ook tijdelijk worden ingevuld?', answer: 'Ja. Naast werving & selectie bespreken we detachering en interim. De looptijd, verantwoordelijkheden en gewenste samenwerking bepalen welke vorm we verder uitwerken.' }
    ]
  },
  {
    heroTitle: 'Werving & selectie voor vastgoed',
    slug: 'werving-selectie-vastgoed', label: 'Werving & selectie vastgoed',
    intro: 'Een vaste collega voor vastgoedbeheer, property management of huisvesting? We zoeken professionals die aansluiten op jouw portefeuille, organisatie en gebruikers.',
    heading: 'Vastgoed vraagt om verschillende soorten ervaring.',
    paragraphs: [
      'Een vastgoedbeheerder organiseert onderhoud en houdt contact met huurders en leveranciers. Een vastgoedmanager is daarnaast verantwoordelijk voor de plannen en budgetten voor meerdere gebouwen. We zoeken de ervaring die bij jouw vastgoed en organisatie past.',
      'Onze achtergrond ligt in vastgoedbeheer en huisvesting. We kennen de samenwerking met eigenaren, gebruikers en onderhoudspartijen en nemen die ervaring mee in de selectie.'
    ],
    image: { src: '/images/functie-vastgoedmanager.webp', alt: 'Gevels van moderne kantoorgebouwen vanaf straatniveau', width: 1100, height: 800 },
    situations: [
      ['Versterking voor vastgoedbeheer', 'Meer locaties, een andere verdeling van taken of het vertrek van een collega. We bespreken hoeveel verantwoordelijkheid bij de functie hoort en hoe technisch, commercieel en administratief beheer samenkomen.'],
      ['Huisvesting en beheer beter verbinden', 'Verbouwingen, verhuizingen of onderhoudsplannen raken ook de dagelijkse bedrijfsvoering. We zoeken naar ervaring met de gebouwen én de afstemming met gebruikers en betrokken afdelingen.']
    ],
    roles: [
      { title: 'Vastgoedmanager', text: 'Voor de samenhang tussen portefeuille, beheer en investeringskeuzes.', href: '/functies/vastgoedmanager' },
      { title: 'Vastgoedbeheerder', text: 'Voor onderhoud, leveranciers en de dagelijkse vragen rond gebouwen.', href: '/functies/vastgoedbeheerder' },
      { title: 'Assetmanager vastgoed', text: 'Voor prestaties, risico’s en de ontwikkeling van een portefeuille.', href: '/functies/assetmanager-vastgoed' },
      { title: 'Huisvestingsmanager', text: 'Voor huisvestingsplannen, ruimtebehoefte en veranderingen in locaties.', href: '/functies/huisvestingsmanager' }
    ],
    selectionTitle: 'Aansluiting op jouw portefeuille.',
    selection: ['Het type vastgoed en de omvang van de portefeuille.', 'Verantwoordelijkheid voor budgetten, onderhoud en investeringen.', 'Ervaring met eigenaren, huurders, gebruikers en leveranciers.', 'De verdeling tussen strategische keuzes en dagelijks beheer.'],
    sector: 'vastgoed', areaPath: '/vastgoed',
    contextTitle: 'Ook voor technisch en facilitair beheer',
    context: 'Zoek je iemand die ook technisch of facilitair beheer oppakt? We nemen die taken mee in de zoektocht. Voor tijdelijke vervanging of een huisvestingsproject helpen we ook met detachering en interim.',
    faq: [
      { question: 'Werven jullie ook property managers?', answer: 'Ja. We bespreken eerst wat property management binnen jouw organisatie inhoudt. De verdeling tussen technisch, commercieel en administratief beheer verschilt per portefeuille en werkgever.' },
      { question: 'Kan ik eerst een beschikbaar profiel opvragen?', answer: 'Ja. Vraag het volledige profiel op via ons netwerk. We bevestigen de actuele beschikbaarheid en bespreken de functie met de professional voordat we een kennismaking afstemmen.' }
    ]
  },
  {
    heroTitle: 'Technische professionals werven',
    slug: 'werving-selectie-technisch-beheer', label: 'Werving & selectie technisch beheer',
    intro: 'Een vaste collega die grip houdt op onderhoud en installaties? We zoeken technisch beheerders en coördinatoren die weten wat er op locatie nodig is en goed afstemmen met gebruikers en onderhoudspartners.',
    heading: 'Wie houdt overzicht op locatie?',
    paragraphs: [
      'We zoeken technisch beheerders en coördinatoren voor onderhoud, storingen en het aansturen van onderhoudspartijen. Daarbij kijken we naar de gebouwen en installaties waarmee de kandidaat heeft gewerkt.',
      'Benodigde vakkennis, certificaten en verantwoordelijkheid voor veiligheid nemen we mee in de selectie.'
    ],
    image: { src: '/images/context-technisch-beheer-v2.webp', alt: 'Technicus bekijkt een tablet bij een luchtbehandelingsinstallatie', width: 1100, height: 800 },
    situations: [
      ['Onderhoud beter organiseren', 'Je zoekt een collega die meldingen, onderhoudsplanning en de voortgang van leveranciers bij elkaar houdt.'],
      ['Veilig werken organiseren', 'Je zoekt een collega die inspecties en veilig werken organiseert. We bespreken vooraf welke bevoegdheden en aanwijzingen de functie vraagt.']
    ],
    roles: [
      { title: 'Technisch beheerder', text: 'Houdt grip op installaties, meldingen en gepland onderhoud.', href: '/functies/technisch-beheerder' },
      { title: 'Technisch coördinator', text: 'Stemt werkzaamheden, planning en leveranciers af.', href: '/functies/technisch-coordinator' },
      { title: 'Installatieverantwoordelijke', text: 'Is verantwoordelijk voor het veilig beheren van elektrische installaties, binnen de formeel vastgelegde taken en bevoegdheden.', href: '/functies/installatieverantwoordelijke' }
    ],
    selectionTitle: 'Welke techniek moet iemand kennen?',
    selection: ['Ervaring met de gebouwtypen en installaties in jouw portefeuille.', 'Dagelijks beheer, onderhoudsplanning of regie op contractpartners.', 'Afstemming bij storingen en werkzaamheden in gebouwen die in gebruik blijven.', 'Vereiste bevoegdheden, certificaten en eventuele bereikbaarheidsdiensten.'],
    sector: 'techniek', areaPath: '/technisch-beheer',
    contextTitle: 'Een vaste collega of eerst tijdelijke versterking?',
    context: 'Voor structureel beheer zoeken we een vaste collega. Is er eerst vervanging nodig of loopt er een afgebakend onderhoudsproject? Dan bespreken we ook detachering of interim-inzet.',
    faq: [
      { question: 'Kunnen jullie zoeken op specifieke installatiekennis?', answer: 'Ja. We spreken af welke installaties, disciplines en bevoegdheden centraal staan. Die eisen gebruiken we bij de zoektocht en de gesprekken.' },
      { question: 'Komt de kandidaat rechtstreeks bij ons in dienst?', answer: 'Ja. Bij werving & selectie neemt jouw organisatie de kandidaat rechtstreeks in dienst. Voor tijdelijke inzet bespreken we een andere vorm.' }
    ]
  },
  {
    heroTitle: 'Werving & selectie in Amsterdam',
    slug: 'werving-selectie-amsterdam', label: 'Werving & selectie Amsterdam',
    intro: 'Wedeploy is een recruitmentbureau op IJburg. We helpen organisaties in Amsterdam en daarbuiten aan vaste collega’s in projectmanagement, Facility Management en vastgoed.',
    heading: 'Een bureau in Amsterdam, met ervaring in de praktijk.',
    paragraphs: [
      'We hebben zelf teams aangestuurd, vastgoed beheerd en projecten begeleid. Daardoor weten we welke vragen belangrijk zijn bij het aannemen van een nieuwe collega.',
      'We nemen de zoektocht en selectie uit handen: van het bepalen van het profiel tot gesprekken met kandidaten en het begeleiden van de start. De nieuwe collega komt rechtstreeks bij jouw organisatie in dienst.'
    ],
    image: { src: '/images/context-facilitair-manager-v2.webp', alt: 'Twee professionals bespreken documenten in een lichte vergaderruimte', width: 1100, height: 800 },
    situations: [
      ['Een vacature blijft openstaan', 'Er komen weinig passende reacties of de zoektocht kost intern veel tijd. We bespreken het profiel, de voorwaarden en de werving tot nu toe. Daarna bepalen we hoe we gericht mensen kunnen benaderen.'],
      ['Een gerichte of vertrouwelijke zoektocht', 'Je wilt een sleutelrol invullen of kandidaten persoonlijk laten benaderen. Vooraf spreken we af welke informatie gedeeld kan worden, wie de contacten begeleidt en hoe de selectie verloopt.']
    ],
    roles: [
      { title: 'Projectmanagement & PMO', text: 'Projectmanagers, projectleiders en ondersteuning van projectteams.', href: '/werving-selectie-projectmanagement' },
      { title: 'Facility Management', text: 'Facilitaire regie, workplace management en hospitality.', href: '/werving-selectie-facility-management' },
      { title: 'Vastgoed & huisvesting', text: 'Vastgoedbeheer, property management en huisvestingsfuncties.', href: '/werving-selectie-vastgoed' },
      { title: 'Een andere functie', text: 'Bespreek ook management, ondersteuning of een aanverwante personeelsvraag.', href: '/expertise-diensten#andere-functies' }
    ],
    selectionTitle: 'De locatie hoort bij het zoekprofiel.',
    selection: ['Standplaats en eventuele andere werklocaties.', 'Aanwezigheid op locatie en mogelijkheden voor hybride werken.', 'Uren, salaris en de gewenste startdatum.', 'De bereikbaarheid en reisbereidheid van kandidaten.'],
    contextTitle: 'Amsterdam en daarbuiten',
    context: 'We werken ook voor organisaties in Amstelveen, Diemen, de Zaanstreek en Haarlemmermeer, en elders in Nederland. Bij de selectie houden we rekening met de werklocatie, reistijd en mogelijkheden om thuis te werken.',
    faq: [
      { question: 'Waar in Amsterdam is Wedeploy gevestigd?', answer: 'Ons vestigingsadres is Krijn Taconiskade 461, 1087 HW Amsterdam, op IJburg. Neem contact op om een kennismaking af te spreken; dat kan telefonisch, online of op een afgesproken locatie.' },
      { question: 'Zoeken jullie alleen kandidaten uit Amsterdam?', answer: 'Nee. We zoeken naar mensen die inhoudelijk passen en voor wie de werklocatie haalbaar is. Woonplaats, aanwezigheid op kantoor en reisbereidheid bespreken we met de kandidaat.' },
    ]
  }
];

export const hiringSitePages = hiringPages.map(page => {
  const path = '/' + page.slug;
  const copy = searchCopy[path];
  if (!copy) throw new Error(`Missing search copy for ${path}`);
  return { path, label: page.label, ...copy };
});
export function vacancyContact(topic: string) {
  return `/contact?type=opdrachtgever&onderwerp=${encodeURIComponent(topic)}#contact`;
}
