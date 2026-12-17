# AERIS

Een tweede herkende douchebeurt tijdens het nadrogen krijgt een nieuwe boostperiode. Bij handmatige overname of terugval door ontbrekende meetgegevens begint de droogbevestiging opnieuw zodra de regeling weer geldige droge metingen krijgt. In de modus douche-eerst stuurt alleen de douchezone de ventilatie. Andere ruimtes blijven zichtbaar als meetbron.

Zelfstandige Home Assistant-integratie voor ventilatie en luchtkwaliteit, geïnspireerd op ZEPHYR.

**Dit is een Shadow Mode-observatiebèta. De volledige opdracht is nog niet afgerond. Een beheerder kan fysieke sturing per sessie activeren. Na een herstart start AERIS weer in simulatie.** Zie [projectstatus](PROJECT_STATUS.md) voor de precieze stand en beperkingen.

Voeg in HACS/Marketplace de aangepaste integratierepository `https://github.com/remb0/aeris` toe. Schakel bètaweergave in, download een gepubliceerde bètaversie en herstart Home Assistant als HACS daarom vraagt. Voeg daarna AERIS toe via Instellingen → Apparaten & diensten. Stel bronnen en zones in het zijbalkpaneel in; YAML is niet nodig.

Behoud bestaande automatiseringen, helpers en statistieken. Er worden geen bestaande entiteiten hernoemd, verwijderd of naar een tweede verbruiksteller gekopieerd. Ontbrekende metingen/kosten blijven onbekend. Besparing is pas aantoonbaar met een gekalibreerde referentie en bekende onzekerheid.

Het paneel bevat Plan, Ventilatie, Besparing, Instellingen en Diagnose. Er is een losse `custom:aeris-card`. De gebouwde frontend en lettertypen zitten in de integratie; Home Assistant heeft geen Node nodig.

Maak vóór installatie een geschikte back-up en controleer de voltooiing. Terugdraaien: schakel uitsluitend deze nieuwe config-entry uit. Bestaande regelingen blijven bestaan; een databaseherstel is hiervoor niet nodig. Bewaar configuratie-export met persoonlijke bronselecties privé.

Meer technische instructies: [English README](README.md), [specificatie](docs/SPECIFICATION.md), [analyse ZEPHYR](docs/ZEPHYR_ANALYSIS.md) en [volledige opdracht zonder privé-inventarisatie](docs/APPROVED_ASSIGNMENT.nl.md).

## Besluitlogboek

**Berekend advies** volgt uit de regels. **Voorgesteld doel** is de uitkomst na de actieve voorwaarden. **Gemeten toestand** is wat het apparaat rapporteerde. Bij gelijke waarden zie je één regel **Advies en voorgesteld doel**. Een eventuele blokkade staat bij het besluit. In **Simulatie (Shadow)** blijft het bij een berekening.

Bij **Advies Stand 1** en **Voorstel Stand 1** komt AERIS in beide stappen uit op Stand 1. De gemeten stand laat zien hoe de ventilator werkelijk stond.
