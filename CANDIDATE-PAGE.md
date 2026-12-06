# Kandidatenpagina
De openbare informatie staat op /werken-via-wedeploy. De besloten pagina op /kandidaatinformatie is een serverless route, niet opgenomen in de sitemap of navigatie.
## Productieconfiguratie (Vercel)
- CANDIDATE_PAGE_PASSWORD: sterk willekeurig wachtwoord, minimaal 16 tekens. Deel de gebruikersnaam kandidaat en het wachtwoord alleen met geïnteresseerde kandidaten. Zonder wachtwoordconfiguratie is de route gesloten.
- CANDIDATE_CONTRACT_URL, CANDIDATE_PLACEMENT_URL, CANDIDATE_HANDBOOK_URL: HTTPS-URL's naar de definitieve, algemene PDF's (geen persoonsgegevens), in een besloten opslag. De server haalt de PDF's op; kandidaten krijgen geen opslag-URL te zien. Elke PDF moet kleiner zijn dan 4 MB.
- CANDIDATE_DOCUMENT_TOKEN (optioneel): bearer-token voor besloten opslag. Gebruik een opslagdienst die rechtstreekse HTTPS-download zonder redirect ondersteunt. Geen geheimen of documenten in de openbare repository of public-map zetten.
- Herdeploy na configuratie. Controleer dat zowel de pagina als de documentroute zonder inloggegevens 401 teruggeven, met inloggegevens 200 en met ontbrekende configuratie 503. Controleer de PDF's inhoudelijk en op versiedatum. Zonder documentconfiguratie vraagt de pagina de kandidaat het document bij de contactpersoon op te vragen.
- Gedeelde toegang is uitsluitend voor algemene documenten; persoonlijke contracten of loonstroken worden afzonderlijk via een beveiligd persoonlijk kanaal verstrekt.
