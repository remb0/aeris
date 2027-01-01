"""Canonical public settings metadata, including bilingual help."""

from typing import Any

FIELDS: list[dict[str, Any]] = [
    {
        "key": "mode",
        "kind": "select",
        "default": "shadow",
        "label": {"nl": "Bedrijfsmodus", "en": "Operating mode"},
        "help": {
            "nl": "Shadow berekent voorstellen zonder apparaten aan te sturen. Automatisch en advies vereisen apart verleende, tijdelijke aanstuurbevoegdheid; een herstart trekt die in, tenzij je sturing laat hervatten.",
            "en": "Shadow computes proposals without controlling devices. Automatic and advice need separate temporary control authority; restart revokes it unless control may resume.",
        },
        "options": ["monitoring", "shadow", "advice", "automatic", "paused"],
        "group": "general",
    },
    {
        "key": "stale_seconds",
        "kind": "number",
        "default": 900,
        "label": {"nl": "Maximale meetleeftijd", "en": "Maximum sample age"},
        "help": {
            "nl": "Oudere meldingen zijn onbruikbaar voor aansturing. Kies passend bij de rapportagefrequentie; te ruim kan een sensorstoring verbergen.",
            "en": "Older reports cannot authorize control. Match sensor reporting frequency; too long can hide a failure.",
        },
        "minimum": 60,
        "maximum": 86400,
        "unit": "s",
        "group": "general",
    },
    {
        "key": "min_switch_seconds",
        "kind": "number",
        "default": 300,
        "label": {"nl": "Minimale schakeltijd", "en": "Minimum switching interval"},
        "help": {
            "nl": "Beschermt apparaten tegen snel herhalen. Verlagen kan slijtage verhogen; verhogen vertraagt comfortaanpassingen.",
            "en": "Protects devices against rapid repeated changes. Lower values can increase wear; higher values delay comfort changes.",
        },
        "minimum": 30,
        "maximum": 3600,
        "unit": "s",
        "group": "advanced",
    },
    {
        "key": "forecast_hours",
        "kind": "number",
        "default": 24,
        "label": {"nl": "Voorspellingshorizon", "en": "Forecast horizon"},
        "help": {
            "nl": "Maximaal beschikbare brongegevens; geen verzonnen verlenging als weergegevens ontbreken.",
            "en": "Limited to available source coverage; missing weather is never fabricated.",
        },
        "minimum": 1,
        "maximum": 72,
        "unit": "h",
        "group": "general",
    },
    {
        "key": "learning_samples",
        "kind": "number",
        "default": 20,
        "label": {"nl": "Minimale leermonsters", "en": "Minimum learning samples"},
        "help": {
            "nl": "Aantal betrouwbare intervallen voor een opwarm- of afkoelsnelheid. Meer monsters voorkomt overhaaste conclusies.",
            "en": "Number of valid intervals required for a thermal rate. More samples reduce premature conclusions.",
        },
        "minimum": 5,
        "maximum": 500,
        "unit": "samples",
        "group": "advanced",
    },
    {
        "key": "outdoor_temperature",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Buitentemperatuur", "en": "Outdoor temperature"},
        "help": {
            "nl": "Temperatuursensor in °C of °F; noodzakelijk voor warmteverlies en lokaal woningmodel.",
            "en": "Sensor in °C or °F; required for heat-loss and local thermal models.",
        },
        "domains": ["sensor"],
        "group": "sources",
    },
    {
        "key": "outdoor_humidity",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Buitenvochtigheid", "en": "Outdoor humidity"},
        "help": {
            "nl": "Relatieve vochtigheid in %. Nodig om absolute vochtigheid binnen en buiten te vergelijken.",
            "en": "Relative humidity in %. Needed to compare indoor and outdoor absolute humidity.",
        },
        "domains": ["sensor"],
        "group": "sources",
    },
    {
        "key": "weather",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Weersverwachting", "en": "Weather forecast"},
        "help": {
            "nl": "Een weather-entiteit met uurlijkse voorspelling. Zonder bron verschijnt geen toekomstige temperatuurreeks.",
            "en": "A weather entity with an hourly forecast. No future temperature series appears without a source.",
        },
        "domains": ["weather"],
        "group": "sources",
    },
    {
        "key": "presence",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Aanwezigheid", "en": "Presence"},
        "help": {
            "nl": "Thuis/on betekent aanwezig. Unknown/onbeschikbaar betekent onbekend, nooit bewezen afwezig.",
            "en": "Home/on means present. Unknown/unavailable means unknown, never confirmed absence.",
        },
        "domains": ["person", "binary_sensor", "input_boolean"],
        "group": "sources",
    },
    {
        "key": "vacation",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Vakantiesignaal", "en": "Vacation signal"},
        "help": {
            "nl": "Optionele gedeelde vakantiebron. Geplande perioden blijven apart configureerbaar.",
            "en": "Optional shared vacation signal. Scheduled periods are configured separately.",
        },
        "domains": ["input_boolean", "binary_sensor"],
        "group": "sources",
    },
    {
        "key": "manual_pause",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Bestaande handmatige override", "en": "Existing manual override"},
        "help": {
            "nl": "Een actief signaal blokkeert aansturing; bestaande handbediening houdt voorrang. Ontbrekende geconfigureerde bron blokkeert ook.",
            "en": "An active signal blocks control; existing manual control has priority. Missing configured source also blocks control.",
        },
        "domains": ["input_boolean", "binary_sensor"],
        "group": "sources",
    },
    {
        "key": "shower",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Doucheactiviteit", "en": "Shower activity"},
        "help": {
            "nl": "Optionele bestaande of gedeelde douchebron. Unknown blijft onbekend; bron kan ook van AERIS komen.",
            "en": "Optional existing or shared shower signal. Unknown remains unknown; can also come from AERIS.",
        },
        "domains": ["binary_sensor"],
        "group": "sources",
    },
    {
        "key": "electricity_price",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Elektriciteitsprijs", "en": "Electricity price"},
        "help": {
            "nl": "Alleen €/kWh-bron gebruiken. Controleer of belastingen al zijn inbegrepen. ZEPHYR of leverancierssensor kan als bron dienen.",
            "en": "Use a €/kWh source. Check whether taxes are included. A ZEPHYR or supplier sensor can be selected.",
        },
        "domains": ["sensor"],
        "group": "sources",
    },
    {
        "key": "manual_electricity_price",
        "kind": "number",
        "default": 0.3,
        "label": {"nl": "Handmatige stroomprijs", "en": "Manual electricity price"},
        "help": {
            "nl": "All-in prijs alleen gebruikt als geen stroomprijsbron is ingesteld. Geen vervanging voor ontbrekende historische tarieven.",
            "en": "All-in price used only when no electricity price source is configured. Does not replace missing historical prices.",
        },
        "minimum": 0,
        "maximum": 10,
        "unit": "€/kWh",
        "group": "tariffs",
    },
    {
        "key": "vacation_start",
        "kind": "datetime",
        "default": "",
        "label": {"nl": "Vakantie vanaf", "en": "Vacation start"},
        "help": {
            "nl": "Datum en tijd met tijdzone. Zonder geldig begin en einde is er geen geplande vakantie.",
            "en": "Date and time with timezone. Both valid start and end are required for a scheduled vacation.",
        },
        "group": "general",
    },
    {
        "key": "vacation_end",
        "kind": "datetime",
        "default": "",
        "label": {"nl": "Vakantie tot", "en": "Vacation end"},
        "help": {
            "nl": "Einde is exclusief. Verwachte terugkeer herstelt het gewone programma; controleer comfort na langere afwezigheid.",
            "en": "End is exclusive. Expected return restores the normal schedule; check comfort after long absences.",
        },
        "group": "general",
    },
    {
        "key": "zones",
        "kind": "zones",
        "default": [],
        "label": {"nl": "Zones", "en": "Zones"},
        "help": {
            "nl": "Voeg ruimtes en bronentiteiten toe. Een fysieke actuator mag maar één eigenaar hebben. Zonder geldige bron geen aansturing.",
            "en": "Add rooms and source entities. Each physical actuator must have exactly one owner. No valid source means no control.",
        },
        "group": "zones",
    },
    {
        "key": "power",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Ventilatorvermogen", "en": "Fan power"},
        "help": {
            "nl": "Gemeten elektrisch vermogen in W of kW. Geen apparaatvermogen of andere ventilatie-installatie optellen.",
            "en": "Measured electrical power in W or kW. Do not add unrelated device power or another ventilation installation.",
        },
        "domains": ["sensor"],
        "group": "sources",
    },
    {
        "key": "energy_meter",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Ventilatie-energiemeter", "en": "Ventilation energy meter"},
        "help": {
            "nl": "Cumulatieve kWh-meter heeft voorkeur boven vermogensintegratie. Geen tweede energiestroom registreren.",
            "en": "Cumulative kWh is preferred over power integration. Do not register a duplicate energy stream.",
        },
        "domains": ["sensor"],
        "group": "sources",
    },
    {
        "key": "cooking",
        "kind": "entity",
        "default": "",
        "label": {"nl": "Kookdetectie", "en": "Cooking detection"},
        "help": {
            "nl": "Optioneel actief signaal vraagt boost. Basisventilatie blijft noodzakelijk zonder deze bron.",
            "en": "Optional active signal requests boost. Base ventilation remains necessary without this input.",
        },
        "domains": ["binary_sensor", "input_boolean"],
        "group": "sources",
    },
    {
        "key": "base_percentage",
        "kind": "number",
        "default": 30,
        "label": {"nl": "Basisventilatie", "en": "Base ventilation"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 30 %. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 30 %. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 10,
        "maximum": 80,
        "unit": "%",
        "group": "ventilation",
    },
    {
        "key": "boost_percentage",
        "kind": "number",
        "default": 100,
        "label": {"nl": "Boostventilatie", "en": "Boost ventilation"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 100 %. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 100 %. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 30,
        "maximum": 100,
        "unit": "%",
        "group": "ventilation",
    },
    {
        "key": "fallback_percentage",
        "kind": "number",
        "default": 60,
        "label": {"nl": "Veilige terugval", "en": "Safe fallback"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 60 %. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 60 %. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 20,
        "maximum": 100,
        "unit": "%",
        "group": "ventilation",
    },
    {
        "key": "humidity_high",
        "kind": "number",
        "default": 70,
        "label": {"nl": "Vochtigheid hoog", "en": "High humidity"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 70 %. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 70 %. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 40,
        "maximum": 95,
        "unit": "%",
        "group": "advanced",
    },
    {
        "key": "humidity_low",
        "kind": "number",
        "default": 60,
        "label": {"nl": "Vochtigheid hersteld", "en": "Recovered humidity"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 60 %. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 60 %. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 30,
        "maximum": 85,
        "unit": "%",
        "group": "advanced",
    },
    {
        "key": "humidity_rise",
        "kind": "number",
        "default": 1,
        "label": {"nl": "Vochtstijging", "en": "Humidity rise"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 1 %/min. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 1 %/min. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 0.1,
        "maximum": 10,
        "unit": "%/min",
        "group": "advanced",
    },
    {
        "key": "co2_high",
        "kind": "number",
        "default": 1200,
        "label": {"nl": "CO₂ hoog", "en": "High CO₂"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 1200 ppm. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 1200 ppm. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 600,
        "maximum": 2500,
        "unit": "ppm",
        "group": "advanced",
    },
    {
        "key": "co2_low",
        "kind": "number",
        "default": 900,
        "label": {"nl": "CO₂ hersteld", "en": "Recovered CO₂"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 900 ppm. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 900 ppm. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 400,
        "maximum": 2000,
        "unit": "ppm",
        "group": "advanced",
    },
    {
        "key": "voc_high",
        "kind": "number",
        "default": 500,
        "label": {"nl": "VOC hoog", "en": "High VOC"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 500 µg/m³. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 500 µg/m³. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 50,
        "maximum": 5000,
        "unit": "µg/m³",
        "group": "advanced",
    },
    {
        "key": "voc_low",
        "kind": "number",
        "default": 250,
        "label": {"nl": "VOC hersteld", "en": "Recovered VOC"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 250 µg/m³. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 250 µg/m³. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 0,
        "maximum": 3000,
        "unit": "µg/m³",
        "group": "advanced",
    },
    {
        "key": "boost_min_minutes",
        "kind": "number",
        "default": 5,
        "label": {"nl": "Minimale boostduur", "en": "Minimum boost duration"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 5 min. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 5 min. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 1,
        "maximum": 60,
        "unit": "min",
        "group": "ventilation",
    },
    {
        "key": "boost_max_minutes",
        "kind": "number",
        "default": 60,
        "label": {"nl": "Maximale timerboost", "en": "Maximum timed boost"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 60 min. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 60 min. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 5,
        "maximum": 180,
        "unit": "min",
        "group": "ventilation",
    },
    {
        "key": "dry_confirm_minutes",
        "kind": "number",
        "default": 5,
        "label": {"nl": "Droogbevestiging", "en": "Dry confirmation"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 5 min. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 5 min. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 1,
        "maximum": 30,
        "unit": "min",
        "group": "ventilation",
    },
    {
        "key": "airflow",
        "kind": "number",
        "default": 150,
        "label": {"nl": "Nominaal luchtdebiet", "en": "Nominal airflow"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 150 m³/h. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 150 m³/h. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 0,
        "maximum": 1500,
        "unit": "m³/h",
        "group": "advanced",
    },
    {
        "key": "heat_recovery",
        "kind": "number",
        "default": 0,
        "label": {"nl": "WTW-rendement", "en": "Heat recovery efficiency"},
        "help": {
            "nl": "Stelt de drempel of modelparameter in. Aanbevolen beginwaarde: 0 fraction. Gezonde lucht heeft voorrang; basisventilatie minimaal 10%. Verkeerde grens kan onvoldoende droging of extra warmteverlies veroorzaken. CO₂/VOC vereist een passende gemeten sensor; VOC-index is niet µg/m³.",
            "en": "Sets the threshold or model parameter. Suggested initial value: 0 fraction. Healthy air takes priority; base ventilation is at least 10%. Incorrect values can cause inadequate drying or extra heat loss. CO₂/VOC requires a compatible measured sensor; a VOC index is not µg/m³.",
        },
        "minimum": 0,
        "maximum": 0.98,
        "unit": "fraction",
        "group": "advanced",
    },
]

FIELDS.extend(
    [
        {
            "key": "electricity_price_source",
            "kind": "select",
            "default": "entity",
            "label": {"nl": "Bron elektriciteitstarieven", "en": "Electricity tariff source"},
            "help": {
                "nl": "ZEPHYR: neemt all-in kwartierprijzen over, zonder opnieuw belasting toe te voegen. Gas blijft apart. Bij ontbrekende ZEPHYR-prijzen blijft de prijs onbekend.",
                "en": "ZEPHYR supplies all-in quarter-hour prices without adding taxes again. Gas is separate. Missing ZEPHYR prices remain unknown.",
            },
            "options": ["entity", "zephyr"],
            "group": "tariffs",
        },
        {
            "key": "notification_service",
            "kind": "text",
            "default": "",
            "label": {"nl": "Telefoon voor keuzenotificaties", "en": "Phone for actionable notifications"},
            "help": {
                "nl": "Optionele notify.mobile_app-dienst. Voorstellen zijn altijd ook in het paneel beschikbaar. Shadow-testkeuzes sturen nooit apparaten aan.",
                "en": "Optional notify.mobile_app service. Proposals are always available in the panel. Shadow test choices never control devices.",
            },
            "group": "notifications",
        },
        {
            "key": "proposal_seconds",
            "kind": "number",
            "default": 300,
            "minimum": 60,
            "maximum": 1800,
            "unit": "s",
            "label": {"nl": "Geldigheid keuzevoorstel", "en": "Proposal lifetime"},
            "help": {
                "nl": "Na deze tijd vervalt een voorstel. Voor uitvoering worden bronnen, conflicten en doel opnieuw gecontroleerd.",
                "en": "Proposals expire after this duration. Sources, conflicts and target are checked again before execution.",
            },
            "group": "advanced",
        },
    ]
)


FIELDS.extend(
    [
        {
            "key": "manual_hold_minutes",
            "kind": "number",
            "default": 120,
            "minimum": 5,
            "maximum": 1440,
            "unit": "min",
            "group": "general",
            "label": {"nl": "Handmatige bediening respecteren", "en": "Respect manual control"},
            "help": {
                "nl": "Een veranderde apparaatinstelling van buiten deze integratie pauzeert de zone tijdelijk. Hervat eerder via de zoneknop. Eigen opdrachten worden via hun context herkend.",
                "en": "A changed device target from outside this integration temporarily pauses the zone. Resume earlier with the zone button. Own commands are recognized by context.",
            },
        },
        {
            "key": "sensor_flatline_hours",
            "kind": "number",
            "default": 24,
            "minimum": 2,
            "maximum": 168,
            "unit": "h",
            "group": "advanced",
            "label": {"nl": "Waarschuwing onveranderde sensor", "en": "Unchanged sensor warning"},
            "help": {
                "nl": "Langdurig exact dezelfde waarde is een aandachtspunt, geen bewezen storing. Uitschieters worden alleen uitgesloten wanneer twee andere onafhankelijke bronnen overeenstemmen.",
                "en": "An unchanged value is a warning, not proof of failure. Outliers are excluded only when two independent peers agree.",
            },
        },
        {
            "key": "maintenance_delay_minutes",
            "kind": "number",
            "default": 30,
            "minimum": 5,
            "maximum": 1440,
            "unit": "min",
            "group": "advanced",
            "label": {"nl": "Melding langdurige bronuitval", "en": "Sustained source outage warning"},
            "help": {
                "nl": "Aanhoudende bronuitval wordt apart als onderhoudspunt getoond. Normale bronbewaking blijft direct actief.",
                "en": "Sustained outages are also shown as maintenance items. Ordinary source checks remain immediate.",
            },
        },
        {
            "key": "predictive_start",
            "kind": "boolean",
            "default": True,
            "group": "comfort",
            "label": {"nl": "Geleerd voorverwarmen voorstellen", "en": "Propose learned preheating"},
            "help": {
                "nl": "Alleen met voldoende opwarm- en afkoelmetingen. Respecteert vakantie, ramen, handbediening en aanstuurbevoegdheid.",
                "en": "Requires qualified heating and cooling samples. Respects vacation, windows, manual control and authority.",
            },
        },
        {
            "key": "predictive_stop",
            "kind": "boolean",
            "default": True,
            "group": "comfort",
            "label": {"nl": "Geleerd eerder stoppen voorstellen", "en": "Propose learned early stop"},
            "help": {
                "nl": "Alleen vlak voor een lager doel en wanneer de conservatieve afkoelschatting het huidige comfort behoudt.",
                "en": "Only shortly before a lower target when the conservative cooling estimate preserves current comfort.",
            },
        },
        {
            "key": "preheat_max_minutes",
            "kind": "number",
            "default": 180,
            "minimum": 15,
            "maximum": 360,
            "unit": "min",
            "group": "comfort",
            "label": {"nl": "Maximale voorverwarmtijd", "en": "Maximum preheat lead"},
            "help": {
                "nl": "Harde bovengrens; zonder passend geleerd model wordt geen vervroeging voorgesteld.",
                "en": "Hard limit; without a qualified learned model no earlier start is proposed.",
            },
        },
    ]
)

FIELDS[:] = [f for f in FIELDS if f["key"] not in ("predictive_start", "predictive_stop", "preheat_max_minutes")]

FIELDS.extend(
    [
        {
            "key": "water_meter",
            "kind": "entity",
            "default": "",
            "domains": ["sensor"],
            "group": "sources",
            "label": {"nl": "Watermeter totaal", "en": "Total water meter"},
            "help": {
                "nl": "Bestaande cumulatieve watermeter in L of m³. Alleen lezen; geen dubbele meter aanmaken.",
                "en": "Existing cumulative meter in L or m³. Read only; no duplicate meter is created.",
            },
        },
        {
            "key": "water_flow",
            "kind": "entity",
            "default": "",
            "domains": ["sensor"],
            "group": "sources",
            "label": {"nl": "Actuele waterstroom", "en": "Current water flow"},
            "help": {
                "nl": "Debiet in L/min of m³/h, zichtbaar naast de douche-status. Watermeter van de woning is geen afzonderlijke douchemeting.",
                "en": "Flow in L/min or m³/h, plotted alongside shower status. A household meter is not a dedicated shower measurement.",
            },
        },
        {
            "key": "water_today",
            "kind": "entity",
            "default": "",
            "domains": ["sensor"],
            "group": "sources",
            "label": {"nl": "Waterverbruik vandaag", "en": "Water consumption today"},
            "help": {
                "nl": "Selecteer de bestaande dagteller in L of m³. Zonder dagteller wordt alleen de waargenomen hoeveelheid sinds installatie getoond.",
                "en": "Select the existing daily counter in L or m³. Without it only consumption observed since installation is shown.",
            },
        },
        {
            "key": "shower_status",
            "kind": "entity",
            "default": "",
            "domains": ["sensor", "input_select"],
            "group": "sources",
            "label": {"nl": "Douche-status in grafiek", "en": "Shower status in chart"},
            "help": {
                "nl": "De tekststatus wordt als aparte statusstrook getoond, naast de bestaande aan/uit-detectie. Onbekend blijft zichtbaar als onbekend.",
                "en": "Textual status is shown in a separate chart lane beside the existing binary detection. Unknown remains unknown.",
            },
        },
    ]
)

FIELDS.append(
    {
        "key": "inspection_sources",
        "kind": "entities",
        "default": [],
        "domains": ["sensor", "binary_sensor", "input_boolean", "select"],
        "group": "sources",
        "label": {"nl": "Aanvullende bronnen en bronvergelijking", "en": "Supporting sources and source comparison"},
        "help": {
            "nl": "Bestaande CV-, vocht-, trend- en nachtmetingen tonen zonder hun waarden in het regelgemiddelde op te nemen. De grafiek leest bestaande Recorder-historie.",
            "en": "Show existing boiler, humidity, trend and night measurements without including them in the control aggregate. Charts read existing Recorder history.",
        },
    }
)

FIELDS.append(
    {
        "key": "vacation_enabled",
        "kind": "boolean",
        "default": False,
        "group": "general",
        "label": {"nl": "Langdurig afwezig", "en": "Extended absence"},
        "help": {
            "nl": "Interne optie ter vervanging van een losse afwezigheidshelper.",
            "en": "Internal option replacing a standalone absence helper.",
        },
    }
)

FIELDS.append(
    {
        "key": "cv_comparison_sources",
        "kind": "entities",
        "default": [],
        "domains": ["sensor"],
        "group": "sources",
        "label": {"nl": "CV-bronnen apart vergelijken", "en": "Compare boiler sources separately"},
        "help": {
            "nl": "Deze temperatuurbronnen krijgen een aparte CV-grafiek, zodat kamertemperatuur niet wordt platgedrukt door warm water.",
            "en": "These temperature sources get a separate boiler chart so hot water does not flatten the room-temperature scale.",
        },
    }
)

FIELDS.extend(
    [
        {
            "key": "vacation_when_away",
            "kind": "boolean",
            "default": False,
            "group": "general",
            "label": {"nl": "Vakantie als niemand thuis is", "en": "Vacation when nobody is home"},
            "help": {
                "nl": "Vanzelf aan na 24 uur zonder iemand thuis. Uit zodra iemand terug is. Onbekende locatie telt niet als afwezigheid. Standaard uit.",
                "en": "On after 24 hours with nobody home. Off as soon as somebody returns. Unknown location does not count as absence. Off by default.",
            },
        },
        {
            "key": "home_zone",
            "kind": "entity",
            "default": "zone.home",
            "domains": ["zone"],
            "group": "sources",
            "label": {"nl": "Thuiszone voor automatische vakantie", "en": "Home zone for automatic vacation"},
            "help": {
                "nl": "Gebruik het aantal personen in de thuiszone, zodat één afwezige persoon niet betekent dat niemand thuis is.",
                "en": "Use the home zone person count, so one absent person does not imply an empty house.",
            },
        },
    ]
)

FIELDS.append(
    {
        "key": "pause_enabled",
        "kind": "boolean",
        "default": False,
        "group": "general",
        "label": {"nl": "Voorstellen pauzeren", "en": "Pause proposals"},
        "help": {
            "nl": "Bewaarde pauze voor deze integratie. De bestaande ventilatieregeling blijft apart.",
            "en": "Persisted pause for this integration. The existing ventilation controller stays separate.",
        },
    }
)

FIELDS.extend(
    [
        {
            "key": "shower_detection_mode",
            "kind": "select",
            "default": "external",
            "group": "shower",
            "label": {"nl": "Douche-inschatting", "en": "Shower inference"},
            "help": {
                "nl": "Externe bron of afgeleid met positieve beweging plus warmwater en waterstroom/vochtstijging. Geen OFF-overgang als beweging tellen.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "options": ["external", "motion_supported"],
        },
        {
            "key": "shower_zone",
            "kind": "text",
            "default": "",
            "group": "shower",
            "label": {"nl": "Badkamerzone voor douche-inschatting", "en": "Bathroom zone for shower inference"},
            "help": {
                "nl": "Zone-ID met het betrouwbare vochtgemiddelde.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
        },
        {
            "key": "shower_motion_sources",
            "kind": "entities",
            "default": [],
            "group": "shower",
            "label": {"nl": "Beweging in de badkamer", "en": "Bathroom occupancy"},
            "help": {
                "nl": "Kies echte bewegings- of aanwezigheidsmelders, geen batterij- of storingsmelders.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "domains": ["binary_sensor"],
        },
        {
            "key": "shower_area_motion_sources",
            "kind": "entities",
            "default": [],
            "group": "shower",
            "label": {"nl": "Beweging boven als aanvullende aanwijzing", "en": "Upstairs occupancy as supporting evidence"},
            "help": {
                "nl": "Bovenbeweging alleen is onvoldoende; ook vochtstijging en warmwater zijn vereist.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "domains": ["binary_sensor"],
        },
        {
            "key": "shower_hot_water",
            "kind": "entity",
            "default": "",
            "group": "shower",
            "label": {"nl": "Warmwaterbron voor douche-inschatting", "en": "Hot water source for shower inference"},
            "help": {
                "nl": "Gebruik de bestaande temperatuurbron.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "domains": ["sensor"],
        },
        {
            "key": "shower_motion_minutes",
            "kind": "number",
            "default": 5,
            "group": "shower",
            "label": {"nl": "Beweging telt maximaal mee", "en": "motion minutes"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 1,
            "maximum": 15,
            "unit": "min",
        },
        {
            "key": "shower_max_minutes",
            "kind": "number",
            "default": 45,
            "group": "shower",
            "label": {"nl": "Maximale doucheduur", "en": "max minutes"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 5,
            "maximum": 90,
            "unit": "min",
        },
        {
            "key": "shower_stop_minutes",
            "kind": "number",
            "default": 2,
            "group": "shower",
            "label": {"nl": "Stop na ontbreken van water/vochtstijging", "en": "stop minutes"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 1,
            "maximum": 10,
            "unit": "min",
        },
        {
            "key": "shower_dry_minutes",
            "kind": "number",
            "default": 30,
            "group": "shower",
            "label": {"nl": "Nadrogen maximaal zichtbaar", "en": "dry minutes"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 5,
            "maximum": 120,
            "unit": "min",
        },
        {
            "key": "shower_hot_threshold",
            "kind": "number",
            "default": 29,
            "group": "shower",
            "label": {"nl": "Warmwaterdrempel", "en": "hot threshold"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 15,
            "maximum": 70,
            "unit": "°C",
        },
        {
            "key": "shower_min_flow",
            "kind": "number",
            "default": 2,
            "group": "shower",
            "label": {"nl": "Minimaal woningdebiet als aanwijzing", "en": "min flow"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 0.2,
            "maximum": 20,
            "unit": "L/min",
        },
        {
            "key": "shower_rise_threshold",
            "kind": "number",
            "default": 0.3,
            "group": "shower",
            "label": {"nl": "Minimale vochtstijging", "en": "rise threshold"},
            "help": {
                "nl": "Instellen zonder onbeperkte detectieduur. Een maximumbereik moet eerst rustig worden voordat een nieuwe episode mag starten.",
                "en": "Bounded motion-supported shower inference. Whole-house water never proves a shower by itself.",
            },
            "minimum": 0.05,
            "maximum": 5,
            "unit": "%/min",
        },
    ]
)

FIELDS.append(
    {
        "key": "ventilation_focus",
        "kind": "select",
        "default": "all_factors",
        "options": ["shower_first", "all_factors"],
        "group": "general",
        "label": {"nl": "Regelfase", "en": "Control phase"},
        "help": {
            "nl": "Eerst douche en vocht: alleen de doucheruimte bepaalt het ventilatieadvies. CO₂, koken, tarieven en andere ruimtes worden wel gemeten maar sturen dit advies nog niet. Alle factoren voegt deze later weer toe. Automatische bevoegdheid blijft apart.",
            "en": "Shower and humidity first: only the shower room determines ventilation advice. CO₂, cooking, prices and other rooms remain observed but do not drive this advice yet. All factors adds them later. Physical authority remains separate.",
        },
    }
)

FIELDS.extend(
    [
        {
            "key": "presence_strategy",
            "kind": "select",
            "default": "configured",
            "options": ["configured", "person_with_motion"],
            "group": "presence",
            "label": {"nl": "Aanwezigheid bepalen", "en": "Presence strategy"},
            "help": {
                "nl": "Persoon met beweging: jouw persoon bepaalt of jij thuis bent. Recente binnenbeweging kan bewoning aantonen, ook door iemand anders. Een kantoorpatroon is een verwachting, geen bewijs van afwezigheid.",
                "en": "Person with motion: your person determines whether you are home. Recent indoor motion can establish occupancy by someone else. Office hours are an expectation, not proof of absence.",
            },
        },
        {
            "key": "presence_motion_sources",
            "kind": "entities",
            "default": [],
            "domains": ["binary_sensor"],
            "group": "presence",
            "label": {"nl": "Beweging binnenshuis", "en": "Indoor motion"},
            "help": {
                "nl": "Alleen echte beweging of bezetting binnen. Gebruik geen buiten-, camera-, batterij- of storingsmeldingen. Een overgang naar uit telt niet als beweging.",
                "en": "Use actual indoor motion or occupancy, not outdoor/camera/battery/fault entities. An off transition does not count as movement.",
            },
        },
        {
            "key": "presence_motion_minutes",
            "kind": "number",
            "default": 15,
            "minimum": 1,
            "maximum": 60,
            "unit": "min",
            "group": "presence",
            "label": {"nl": "Recente beweging", "en": "Recent motion"},
            "help": {
                "nl": "Hoe lang een positieve beweging als aanvullend bewijs van bewoning meetelt.",
                "en": "How long positive motion supports household occupancy.",
            },
        },
        {
            "key": "office_schedule_enabled",
            "kind": "boolean",
            "default": False,
            "group": "presence",
            "label": {"nl": "Verwacht kantoorpatroon", "en": "Expected office pattern"},
            "help": {
                "nl": "Een gebruikelijk patroon naast je persoon. Thuisblijven wordt niet overschreven door het rooster; onbekende locatie wordt niet als bewezen afwezig gelogd.",
                "en": "A usual pattern alongside your person. Staying home overrides the schedule; unknown location is not logged as proven absence.",
            },
        },
        {
            "key": "office_days",
            "kind": "weekdays",
            "default": ["tue", "thu"],
            "options": ["mon", "tue", "wed", "thu", "fri", "sat", "sun"],
            "group": "presence",
            "label": {"nl": "Gebruikelijke kantoordagen", "en": "Usual office days"},
            "help": {"nl": "Dagen waarop je meestal naar kantoor gaat.", "en": "Days when you usually go to the office."},
        },
        {
            "key": "office_start",
            "kind": "time",
            "default": "07:30",
            "group": "presence",
            "label": {"nl": "Verwacht weg vanaf", "en": "Expected away from"},
            "help": {"nl": "Lokale Home Assistant-tijd; alleen verwachting.", "en": "Local Home Assistant time; expectation only."},
        },
        {
            "key": "office_end",
            "kind": "time",
            "default": "17:00",
            "group": "presence",
            "label": {"nl": "Verwacht terug om", "en": "Expected return at"},
            "help": {
                "nl": "Lokale Home Assistant-tijd; thuiskomst blijft gebaseerd op de persoon/beweging.",
                "en": "Local Home Assistant time; actual return still uses person/motion evidence.",
            },
        },
        {
            "key": "decision_log_enabled",
            "kind": "boolean",
            "default": False,
            "group": "decision_log",
            "label": {"nl": "Beslislog naar spreadsheet", "en": "Decision log to spreadsheet"},
            "help": {
                "nl": "Legt gewijzigde adviezen en periodieke meetmomenten vast, ook in Shadow. Dit geeft geen fysieke bevoegdheid en bewijst nog geen optimale werking.",
                "en": "Records changed advice and periodic observations, including Shadow. This never grants physical authority or proves optimal operation.",
            },
        },
        {
            "key": "decision_sheets_entry",
            "kind": "text",
            "default": "",
            "group": "decision_log",
            "label": {"nl": "Google Sheets-koppeling voor beslislog", "en": "Decision log Google Sheets entry"},
            "help": {
                "nl": "Config-entry-ID van een bestaande Google Sheets-koppeling. Dagtotalen en andere tabbladen blijven intact.",
                "en": "Config entry ID of an existing Google Sheets integration. Day totals and other tabs are retained.",
            },
        },
        {
            "key": "decision_sheet_tab",
            "kind": "text",
            "default": "Beslislog",
            "group": "decision_log",
            "label": {"nl": "Tabblad beslislog", "en": "Decision log worksheet"},
            "help": {
                "nl": "Een apart tabblad voor deze integratie. Het wordt alleen bij ingeschakeld loggen aangemaakt als het nog ontbreekt.",
                "en": "A dedicated tab for this integration. Created only when logging is enabled and the tab does not yet exist.",
            },
        },
        {
            "key": "decision_log_interval",
            "kind": "number",
            "default": 15,
            "minimum": 1,
            "maximum": 60,
            "unit": "min",
            "group": "decision_log",
            "label": {"nl": "Periodieke logregel", "en": "Periodic log row"},
            "help": {
                "nl": "Naast relevante besliswijzigingen maximaal dit interval tussen meetmomenten. Kleine meetfluctuaties maken niet steeds een nieuwe regel.",
                "en": "In addition to decision changes, the maximum time between observations. Small fluctuations do not create a row each time.",
            },
        },
    ]
)

for _field in FIELDS:
    if _field["key"] == "decision_sheets_entry":
        _field["kind"] = "sheet_entry"
        _field["label"] = {"nl": "Spreadsheet voor beslislog", "en": "Decision log spreadsheet"}
        _field["help"] = {
            "nl": "Kies een bestaande Google Sheets-koppeling. Andere tabbladen en dagtotalen blijven intact.",
            "en": "Choose an existing Google Sheets integration. Other tabs and day totals are retained.",
        }

for _field in FIELDS:
    if _field["key"] == "presence":
        _field["group"] = "presence"

FIELDS.extend(
    [
        {
            "key": "ignored_zones",
            "kind": "zone_choices",
            "default": [],
            "group": "exclusions",
            "label": {"nl": "Zones negeren bij sturing", "en": "Zones excluded from control"},
            "help": {
                "nl": "Metingen en diagnose blijven zichtbaar. Deze zones leveren geen stuurvraag en kunnen niet worden bediend via deze integratie.",
                "en": "Observations remain visible. Excluded zones cannot request or receive control.",
            },
        },
        {
            "key": "ignored_floors",
            "kind": "choices",
            "options": ["begane_grond", "eerste_verdieping", "zolder"],
            "default": [],
            "group": "exclusions",
            "label": {"nl": "Verdiepingen negeren bij sturing", "en": "Floors excluded from control"},
            "help": {
                "nl": "Sluit alle zones op deze verdieping uit, inclusief airco en gedeelde ventilatievraag. Andere integraties en automations worden niet aangepast.",
                "en": "Exclude every zone on the floor, including AC and shared ventilation demand. Other controllers remain unchanged.",
            },
        },
    ]
)

FIELDS.extend(
    [
        {
            "key": "resume_control",
            "kind": "boolean",
            "default": False,
            "group": "safety",
            "label": {"nl": "Sturing hervatten na herstart", "en": "Resume control after restart"},
            "help": {
                "nl": "Hervat de door jou gekozen bevoegdheid na een herstart, een tijdelijke storing of een gewone instellingswijziging. Dat gebeurt pas als ventilator en vochtmeting beschikbaar zijn. Uit: elke herstart zet AERIS terug naar Shadow Mode. Importeren, een ander apparaat of Shadow kiezen trekt de bevoegdheid altijd in.",
                "en": "Resumes the authority you chose after a restart, a temporary failure or an ordinary settings change, once the fan and humidity measurement are available. Off: every restart returns AERIS to Shadow Mode. An import, another device or choosing Shadow always revokes authority.",
            },
        },
        {
            "key": "shower_ends_hold",
            "kind": "boolean",
            "default": True,
            "group": "shower",
            "label": {"nl": "Nieuwe douchebeurt beëindigt handbediening", "en": "A new shower ends manual control"},
            "help": {
                "nl": "Een lagere stand die je vóór het douchen koos, houdt extra ventilatie dan niet tegen. Een keuze tijdens of na het begin van het douchen blijft gelden, net als de aparte handmatige pauze.",
                "en": "A lower stage chosen before the shower no longer prevents extra ventilation. A choice made after the shower started stays in force, as does the separate manual pause.",
            },
        },
        {
            "key": "drying_end",
            "kind": "select",
            "options": ["until_humidity_low", "until_shower_dry"],
            "default": "until_humidity_low",
            "group": "drying",
            "label": {"nl": "Terugschakelen na het douchen", "en": "Return to base after a shower"},
            "help": {
                "nl": "Tot vocht hersteld: ventileer tot de ingestelde vochtgrens, desnoods lang op de terugvalstand. Tot badkamer nagedroogd: stop als het vocht weer dicht bij de waarde van vóór het douchen ligt of de nadroogtijd voorbij is, plus de bevestigingstijd. Dat past beter bij een huis dat in de winter of zomer zelf boven de grens zit.",
                "en": "Until humidity recovered: ventilate down to the configured limit, for long periods at the fallback stage if needed. Until bathroom dried: stop when humidity is close to its value before the shower or the drying time has passed, plus the confirmation time. This suits a house that is itself above the limit in some seasons.",
            },
        },
    ]
)
