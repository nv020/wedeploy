import { sitePhotography } from './editorial-images';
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
    intro: 'Voor werving & selectie betaal je Wedeploy een vergoeding voor het vinden van een nieuwe collega. De kandidaat komt rechtstreeks bij jouw organisatie in dienst. Je ontvangt vooraf een voorstel met de kosten en voorwaarden.',
    image: sitePhotography["wervingskosten"],
    parent: { href: '/werving-selectie', label: 'Werving & selectie' },
    cta: 'Bespreek jouw vacature', context: 'Voorstel werving & selectie',
    sections: [
      { title: 'Hoe bepalen we de vergoeding?', paragraphs: ['De kosten hangen af van de functie en de werkzaamheden die we voor je uitvoeren. Je ontvangt vooraf een voorstel met de prijs en het moment waarop je betaalt. De zoektocht start na jouw akkoord.'] },
      { title: 'Wat doen we voor je?', paragraphs: ['We zoeken en benaderen kandidaten, voeren gesprekken en stellen geschikte mensen aan je voor. Je ontvangt hun cv met een toelichting op ervaring en motivatie. We organiseren de kennismakingen en begeleiden de selectie tot aan de start.', 'In het voorstel staat welke werkzaamheden zijn inbegrepen. Ook eventuele exclusiviteit en garantie leggen we daarin vast.'] },
      { title: 'Wat maakt de ene zoektocht anders dan de andere?', paragraphs: ['Voor een nieuwe functie moeten we soms eerst samen bepalen welke ervaring nodig is. Ook het aantal geschikte kandidaten, de salarisruimte en de werklocatie beïnvloeden hoe we kunnen zoeken. Een vacaturetekst plaatsen is dan vaak slechts een deel van het werk.', 'Vertel welke werving al is gedaan en wat die heeft opgeleverd. Dan kunnen we bespreken wat we toevoegen, welke taken je zelf blijft doen en hoe we eigen sollicitanten behandelen.'] },
      { title: 'Welke afspraken wil je naast de prijs weten?', paragraphs: ['Vraag wanneer je betaalt en wat er gebeurt als de zoektocht wordt aangepast of stopgezet. Bespreek ook hoe lang het bureau zoekt, hoe je op de hoogte blijft en wie het contact met kandidaten verzorgt.'], points: ['Is de vergoeding een vast bedrag of een percentage, en waarover wordt dat percentage berekend?', 'Zijn er afzonderlijke kosten voor advertenties of andere werkzaamheden?', 'Welke afspraken gelden als een kandidaat niet begint of kort na de start vertrekt?', 'Hoe worden eigen sollicitanten en kandidaten van andere bureaus behandeld?'] },

    ],
    faq: [],
  },
  {
    path: '/interim-projectmanager', label: 'Interim projectmanager inhuren',
    title: 'Interim projectmanager inhuren | Projectmanagement | Wedeploy',
    description: 'Tijdelijk een projectmanager, projectleider of PMO-professional nodig? Wedeploy zoekt ervaring voor jouw project. Bespreek de opdracht en gewenste start.',
    heading: 'Een interim projectmanager nodig?',
    intro: 'Een project starten, een projectmanager vervangen of een vastgelopen project verder helpen? We zoeken iemand die de leiding tijdelijk overneemt.',
    image: sitePhotography["projectuitvoering"],
    parent: { href: '/projectmanagement', label: 'Projectmanagement & PMO' },
    cta: 'Bespreek jouw project', context: 'Interim projectmanager inhuren',
    sections: [
      { title: 'Voor welk project zoek je iemand?', paragraphs: ['Een verhuizing, renovatie of verandering in de organisatie vraagt om iemand die planning, budget en uitvoering bewaakt. We zoeken een projectmanager met ervaring in vergelijkbare projecten. Onze achtergrond ligt in vastgoed, huisvesting en Facility Management.'] },
      { title: 'Projectleiding of ondersteuning?', paragraphs: ['Een projectmanager of projectleider stuurt het project aan. Een PMO’er, projectcoördinator of projectsecretaris ondersteunt het team en houdt planning, acties en rapportages bij. We helpen je bepalen welke rol nodig is.'] },
      { title: 'Zo vinden we tijdelijke versterking', paragraphs: ['We bepalen samen de taken, benodigde ervaring, startdatum, uren en duur. Daarna zoeken en spreken we kandidaten. Je ontvangt een voorstel met hun ervaring, beschikbaarheid en tarief.', 'Tijdelijke inzet kan via detachering of als zzp-opdracht, afhankelijk van het werk en de manier van samenwerken. Vóór de start leggen we de afspraken vast.'] },
    ],
    faq: [
      { question: 'Hoe snel kan een projectmanager starten?', answer: 'Dat hangt af van de benodigde ervaring en de beschikbaarheid van kandidaten. Bij je aanvraag laten we weten welke mogelijkheden we zien voor de gewenste startdatum.' },
      { question: 'Wat kost een interim projectmanager?', answer: 'Het tarief hangt af van de ervaring, verantwoordelijkheden en duur van de opdracht. Je ontvangt vooraf een voorstel met het tarief en wat daarin is inbegrepen.' },
    ],
  },
  {
    path: '/interim-facilitair-manager', label: 'Interim facilitair manager',
    title: 'Interim facilitair manager | Tijdelijke versterking | Wedeploy',
    description: 'Een interim facility manager nodig voor vervanging, leiding of facilitaire regie? Wedeploy zoekt passende ervaring. Bespreek jouw tijdelijke personeelsvraag.',
    heading: 'Een interim facilitair manager nodig?',
    intro: 'Tijdelijke leiding voor de facilitaire organisatie, vervanging of extra ervaring bij een verandering. We zoeken een facility manager die past bij de dienstverlening, locaties en mensen.',
    image: sitePhotography["facilitair-management"],
    parent: { href: '/facility-management', label: 'Facility Management' },
    cta: 'Bespreek jouw opdracht', context: 'Interim facilitair manager',
    sections: [
      { title: 'Tijdelijk de leiding overnemen', paragraphs: ['Een manager valt uit, een vaste vacature staat nog open of de dienstverlening moet anders worden georganiseerd. Een interim facilitair manager neemt de leiding over en zorgt dat het werk doorgaat.', 'Voor een verhuizing, aanbesteding of ander facilitair project kan een projectleider beter passen. We zoeken de ervaring die voor het werk nodig is.'] },
      { title: 'Ervaring met jouw dienstverlening', paragraphs: ['We kennen het aansturen van facilitaire teams en leveranciers uit eigen ervaring. Bij de selectie kijken we naar het soort locaties, de omvang van het team en de diensten waarvoor iemand verantwoordelijk wordt.'], points: ['Leidinggeven aan het facilitaire team.', 'Aansturen van schoonmaak, beveiliging, catering en ontvangst.', 'Bewaken van contractafspraken en budgetten.', 'Organiseren van werkplekken en huisvesting.'] },
      { title: 'Van aanvraag naar start', paragraphs: ['We bepalen de taken, startdatum, uren en duur en zoeken daar passende kandidaten bij. Iedereen die we voorstellen spreken we eerst persoonlijk. Je ontvangt een toelichting op de ervaring, beschikbaarheid en het tarief.', 'De opdracht kan via detachering of als zzp-opdracht worden ingevuld, afhankelijk van het werk en de manier van samenwerken. We leggen de afspraken vast voordat iemand begint.'] },
    ],
    faq: [
      { question: 'Zoeken jullie ook facilitair coördinatoren?', answer: 'Ja. Voor het organiseren van de dagelijkse dienstverlening zoeken we ook facilitair coördinatoren.' },
      { question: 'Kan de opdracht voor meerdere locaties zijn?', answer: 'Ja. We zoeken iemand met de benodigde ervaring en bespreken de reistijd en aanwezigheid op de verschillende locaties vooraf.' },
    ],
  },
];

export const commercialSitePages = commercialPages.map(({ path, label, title, description }) => ({ path, label, title, description }));

// Each page links to the next useful commercial step, not to every service.
export const commercialLinksByPath: Record<string, CommercialLink[]> = {
  '/': [{ href: '/werving-selectie', label: 'Werving & selectie' }, { href: '/werving-selectie-amsterdam', label: 'Een recruitmentbureau in Amsterdam' }],
  '/opdrachtgevers': [{ href: '/werving-selectie', label: 'Een vaste collega werven' }, { href: '/kosten-werving-selectie', label: 'Kosten en afspraken' }, { href: '/interim-zzp', label: 'Een zzp’er of interim professional inhuren' }],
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
