# Actuele werking en status — 8 december 2026

THERMIS v0.6.0-beta.2; AERIS v0.5.1-beta.1. Dit document beschrijft de huidige implementatie; oudere validatiebestanden zijn historische meetmomenten. Praktijkresultaten zijn beperkt tot de afzonderlijk vermelde controles.

AERIS blijft douche-eerst: Plan combineert doucheherkenning, vochtigheid en werkelijke ventilatiestand. Airco hoort bij THERMIS; AERIS neemt geen aircobevoegdheid over.

## Aanwezigheid en uitsluitingen

De geselecteerde persoon bepaalt de aanwezigheid van die persoon. Een gekoppelde router/wifi-tracker kan thuis aantonen wanneer GPS buiten de thuiszone valt; configureer deze via de native persooninstellingen, niet via een geforceerde entiteitsstatus. Binnenbeweging bewijst alleen dat iemand aanwezig is. Positieve beweging blijft standaard 15 minuten bruikbaar; UIT-transities en oud vaststaand AAN verlengen dit niet. De bronstatus en naam zijn zichtbaar op Plan. Het kantoorpatroon (standaard dinsdag/donderdag 07:30–17:00 lokale tijd) is een verwachting en overschrijft thuis of onbekend niet. Een thuisblijvende persoon is dus ook tijdens kantooruren thuis.

Instellingen → Uitsluiten van sturing biedt zones en verdiepingen. Uitsluiten houdt metingen en diagnose zichtbaar, maar haalt de zone uit de stuurvraag en uit gedeelde ventilatievraag, blokkeert de fysieke dispatch en geldt ook voor airco die aan deze zone is gekoppeld. De bestaande schakelaar per zone blijft bestaan. Andere integraties en automations worden niet uitgeschakeld. Een weergavefilter op Plan sluit geen sturing uit; gebruik daarvoor de instellingen.

## Spreadsheet: wat betekent een regel?

`apparaat` is de friendly name; `apparaat_entity_id` bewaart de technische koppeling. `modus=shadow` betekent alleen rekenen/loggen, zonder fysieke opdrachten. `automatisch_bevoegd=true` geldt uitsluitend bij expliciete automatische bevoegdheid zonder toestemming per voorstel. `fysieke_bevoegdheid` onderscheidt Geen (Shadow), Toestemming per voorstel en Automatisch. De kolommen regeladvies, effectief voorstel, werkelijk en blokkade zijn onafhankelijk: een advies is geen uitgevoerde opdracht. `fysieke_opdracht_door_dit_log=false` beschrijft de logger; de echte uitvoerregistratie staat in de actie-audit. Niet-uitgevoerde effecten zijn niet gemeten.

`eigenaren` bevat alleen namen van direct gevonden regelaars. Algemene/onzekere scriptverwijzingen staan niet als eigenaars in de spreadsheet. Volledige technische onzekerheden blijven in Diagnose beschikbaar en kunnen fysieke sturing blijven blokkeren. De persoonbron is apart vastgelegd. Oude logregels worden niet herschreven wanneer een aanwezigheidsbron wordt gecorrigeerd; beoordeel historische regels met de destijds gebruikte bronconfiguratie.

Gewijzigde beslissingen en anders elke 15 minuten worden lokaal met een uniek ID bewaard. Google Sheets-aflevering wordt teruggelezen. Onduidelijke ontvangst wordt niet blind opnieuw geschreven. Bestaande tabbladen, dagtotalen en klassieke schrijvers blijven intact. Formuleachtige namen blijven tekst. Wachtrij/overloop worden gerapporteerd.

## UI-stijl

De header volgt de feitelijke ZEPHYR-header: eigen vectorlogo en productnaam, pill-tabs, status en versie, dezelfde spacing, lettertypen en lichte/donkere kleurvariabelen. De grafieken gebruiken ZEPHYR-kleuren voor meetlijn, doel, zachte modusvlakken en voorwaardelijke voorspellingen. Meetgaten blijven zichtbaar. Instellingen volgen de zij-navigatie met categorieën, korte uitleg en een informatie-icoon dat nadere uitleg, standaard en grenzen toont. Opslaan blijft expliciet. Nieuwe frontendbestanden hebben een nieuwe versie-URL; vernieuw een al geopende pagina na installatie.
