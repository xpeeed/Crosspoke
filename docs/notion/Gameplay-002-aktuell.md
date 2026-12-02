Here is the result of "fetch" for the Page with URL https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 as of 2026-12-02T11:56:50.582Z:
<page url="https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2" icon="🎲">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Online","Freigabe":"Nur Konzept","Horizont":"Short-Term","Name":"Gameplay 002","Quelle":"https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11","Status":"Zu besprechen","url":"https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🎲"}</iconMetadata>
<content>
## Idee: Chipstückelung und sichtbare Einsätze · <date start="2026-12-02" />

<b>Stand: zur Besprechung, noch kein Umsetzungsprompt und keine Umsetzungsfreigabe.</b> Eigenständige Weiterentwicklung der Chipmechanik. Die frühere Freigabe von Gameplay 001 umfasst diese neue Regeländerung nicht.

### Nutzeridee

Das Erhöhen soll sich stärker an echten Pokerchips orientieren. Chipwerte sollen die wählbaren Beträge sinnvoll strukturieren. Gesetzte Chips sollen als sichtbare Chips beziehungsweise Stapel neben dem jeweiligen Spieler auf dem Tisch liegen, um Einsätze greifbarer und das Spielgefühl stärker zu machen.

### Geprüfter Bestand

Aktuell gelten bereits Mindest-Einsatz, Mindest-Erhöhung, eigener Chipbestand und All-in-Ausnahmen. Innerhalb dieser Grenzen erlaubt der Server beliebige ganze Zahlen; Regler und Zahlenfeld laufen in Einer-Schritten. Es sind also nicht unbegrenzt hohe oder beliebig kleine Erhöhungen erlaubt, aber auch untypische Zwischenbeträge. Am Tisch steht bisher ein einzelnes Chipsymbol plus Einsatzbetrag, keine wertmäßig dargestellten Stapel.

### Fachlicher Vorschlag zur Diskussion

- Feste Chipwerte, beispielsweise 25 / 100 / 500 / 1.000. Die kleinste Stückelung 25 passt zu den derzeitigen Startblinds 25/50; Werte noch nicht beschlossen.
- Betragsauswahl in zulässigen Chip-Schritten, optional antippbare Chips zum Zusammenstellen. „Erhöhen auf“ und tatsächliche Nachzahlung bleiben eindeutig; eine Auswahl löst noch keinen Einsatz aus.
- Beispiel bei kleinster Stückelung 25: 250, 275 oder 300 wären wählbar, 263 regulär nicht. Mindest-Raise und eigener Bestand gelten zusätzlich. Es geht um Stückelung, nicht automatisch um eine neue Obergrenze oder begrenzte Anzahl von Erhöhungen.
- Sichtbare Einsatzstapel direkt vor/neben dem jeweiligen Spieler zum Tisch hin; verbleibender eigener Chipvorrat räumlich davon getrennt. Chipwerte durch Zahl und Gestaltung unterscheiden, nicht nur Farbe. Exakten Gesamtbetrag immer zusätzlich anzeigen.
- Darstellung begrenzen/zusammenfassen, damit acht Spieler auf dem Handy lesbar bleiben. Chipzahl/Stapelwert muss nachvollziehbar sein; eine bloß dekorative Stapelhöhe darf keinen falschen Betrag suggerieren.
- Wechselgeld automatisch behandeln statt Spieler wegen ihrer gerade gezeichneten Chipkombination zu blockieren. Erst bestätigte Einsätze am Tisch buchen; kurze Bewegung zum Einsatz/Pot als spätere Gestaltungsoption, Reduced Motion berücksichtigen.

### Vor einem konkreten Prompt klären

Kleinste Stückelung und Chipwerte; reine Einsatzstückelung oder tatsächlich verwaltete Chipinventare; Bedienung per Regler/Chips oder Kombination; Gleichstände und Restchips bei Potteilung; kurze All-ins und Restbestände. Kleinste Einheit 25 erfordert konsistente Auszahlung in dieser Einheit, nicht nur einen anderen Regler. Laufende Partien mit bisherigen Einerbeträgen erhalten oder alte Regeln bis zum Ende verwenden; keine stille Rundung/Chipvernichtung.

Einschätzung: sichtbare, nachvollziehbare Chipstapel und verständliche Setzschritte können Entscheidungen greifbarer machen und das Pokergefühl stärken. Das ist eine Gestaltungshypothese, noch keine nachgewiesene Verbesserung des Spielgefühls. Keine neuen Sounds oder Gerätehaptik beschlossen.

Bezug zur bestehenden Tischdarstellung: <mention url="https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089">Spieltisch 001</mention>.

Nur Idee dokumentiert. Spielcode, Regeln, Sites und Render unverändert.

Ausgangsbasis: <mention url="https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11">Gameplay 001</mention>. Auf Nutzerkorrektur als eigener nächster freier Gameplay-Eintrag geführt.
</content>
</page>

<parent-data-source-schema url="collection://429f73ae-951f-8197-96c6-000b602c269d">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
Rows mode can also query it: it takes structured filters and sorts, returns up to 100 rows, and keeps mentions, links, and formatting in property values.
<sqlite-table>
CREATE TABLE IF NOT EXISTS "collection://429f73ae-951f-8197-96c6-000b602c269d" (
	url TEXT UNIQUE,
	createdTime TEXT, -- ISO-8601 datetime string, automatically set. This is the canonical time for when the page was created.
	"Horizont" TEXT, -- one of ["Short-Term", "Mid-Term", "Long-Term"]
	"Status" TEXT, -- one of ["Idee", "Zu besprechen", "Offen", "Teilweise umgesetzt", "Umgesetzt"]
	"Freigabe" TEXT, -- one of ["Bestätigt", "Ziel ohne aktuellen Auftrag", "Nur Konzept", "Vorschlag"]
	"Quelle" TEXT,
	"Bereich" TEXT, -- one of ["Spiel", "Fragenqualität", "Bilder", "Technik", "Online", "Prüfung", "Dokumentation"]
	"Name" TEXT
)
</sqlite-table>
</parent-data-source-schema>