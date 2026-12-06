import { workingViaPensionFAQ, workingViaZzpContractFAQ } from './working-via';

export const faqGroups = [
  {
    title: "Over Wedeploy",
    items: [
      { question: "Wat doet Wedeploy?", answer: "We zoeken en selecteren mensen voor vaste banen en tijdelijke opdrachten. Dat doen we via werving & selectie, detachering en interim." },
      { question: "In welke vakgebieden werkt Wedeploy?", answer: "Onze focus ligt op projectmanagement en PMO, vastgoed en huisvesting, Facility Management, workplace management en hospitality. Ook voor management- en ondersteunende functies kun je je vraag voorleggen." },
      { question: "Waar werkt Wedeploy?", answer: "Wedeploy is gevestigd in Amsterdam en werkt landelijk. Je kunt ons benaderen voor een vacature of opdracht in heel Nederland." },
    ],
  },
  {
    title: "Voor opdrachtgevers",
    items: [
      { question: "Wat is werving & selectie?", answer: "We zoeken en selecteren kandidaten voor een vaste functie. De kandidaat komt rechtstreeks bij jouw organisatie in dienst. Vooraf spreken we het zoekprofiel, de aanpak en de vergoeding af." },
      { question: "Wat is detachering?", answer: "De professional is in dienst bij Wedeploy en werkt voor een afgesproken periode binnen jouw organisatie. We bespreken vooraf de functie, inzet en arbeidsvoorwaarden." },
      { question: "Wat betekent detavast?", answer: "De professional is eerst in dienst bij Wedeploy en werkt bij jouw organisatie, met uitzicht op een overstap. We leggen de periode en voorwaarden vooraf vast. Voor de overstap moeten jij en de professional allebei akkoord zijn." },
      { question: "Wat is het verschil tussen interim en zzp?", answer: "Interim beschrijft tijdelijke inzet voor een opdracht. Een zzp’er is zelfstandig ondernemer. Interim werk kan door een zelfstandige worden gedaan, maar ‘interim’ en ‘zzp’ betekenen niet hetzelfde. We bespreken per opdracht welke inzet past." },
      { question: "Hoe vraag ik een beschikbare professional aan?", answer: "Gebruik de contactknop bij het profiel of vertel welke rol je zoekt. We bespreken jouw vraag en stemmen een kennismaking af met de professional." },
      { question: "Hoe start een zoekopdracht?", answer: "We bespreken de functie, het team en de ervaring die nodig is. Daarna ontvang je een voorstel met de aanpak en kosten. Na jouw akkoord beginnen we met zoeken." },
      { question: "Wat kost recruitment of detachering?", answer: "Bij werving & selectie betaal je voor het vinden van een nieuwe collega. Bij detachering betaal je voor de uren die de professional werkt. Je ontvangt vooraf een voorstel met de prijs en voorwaarden." },
      { question: "Moeten we exclusief samenwerken?", answer: "Nee. We maken vooraf afspraken over de samenwerking. Als je exclusief met ons werkt, is Wedeploy voor een afgesproken periode het enige bureau dat voor jouw vacature werft." },
    ],
  },
  {
    title: "Voor professionals",
    items: [
      { question: "Kan ik mijn cv sturen zonder vacature?", answer: "Ja. Laat jouw cv achter en vertel kort welk werk je zoekt. We nemen contact met je op om een persoonlijke kennismaking te plannen, ook als er nog geen passende vacature openstaat." },
      { question: "Kan mijn profiel anoniem op de website staan?", answer: "Dat bespreken we samen. We plaatsen alleen een met jou afgestemde beschrijving, zonder naam, foto of cv. Ook jouw beschikbaarheid en de informatie die we delen spreken we vooraf af." },
      { question: "Wordt mijn cv met opdrachtgevers gedeeld?", answer: "We bespreken een mogelijke functie of opdracht eerst met jou. Je cv of herkenbare profiel delen we pas met jouw toestemming." },
      { question: "Wie is mijn werkgever bij detachering?", answer: "Bij detachering ben je in dienst bij Wedeploy en werk je voor een afgesproken periode bij een opdrachtgever. De arbeidsvoorwaarden en opdracht bespreken we voordat je beslist." },
      workingViaPensionFAQ,
      { question: "Kan ik vooraf mijn contractvoorwaarden bekijken?", answer: "Ja. Bij een concreet detacheringsvoorstel ontvang je de voorlopige afspraken en toegang tot de voorbeelddocumenten en het personeelshandboek. De definitieve voorwaarden ontvang je vóór ondertekening." },
      { question: "Wanneer zijn mijn arbeidsvoorwaarden definitief?", answer: "We maken vooraf een inschatting en leggen de definitieve voorwaarden vast zodra de plaatsing en de benodigde informatie zijn bevestigd." },
      { question: "Moet ik een screening of VOG doorlopen?", answer: "Dat hangt af van de opdracht. Als een screening of VOG verplicht is, moet deze succesvol zijn afgerond voordat je kunt starten. Dit kan extra tijd kosten." },
      { question: "Kan ik als zzp’er reageren op een opdracht?", answer: "Dat hangt af van de opdracht en de manier waarop het werk wordt ingericht. We bespreken de werkzaamheden en voorwaarden eerst. Niet elke tijdelijke functie is geschikt voor zelfstandige inzet." },
      workingViaZzpContractFAQ,
      { question: "Wat gebeurt er na mijn cv-inzending?", answer: "We nemen contact op voor een kennismaking over jouw ervaring en het werk dat je zoekt. Bij een passende vacature of opdracht bespreken we die eerst met jou. We delen jouw cv alleen met je toestemming." },
    ],
  },
];

export const faqItems = faqGroups.flatMap(group => group.items);
