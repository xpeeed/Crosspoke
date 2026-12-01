Here is the result of "fetch" for the Page with URL https://app.notion.com/p/429f73ae951f813590d7e478cb4f06c3 as of 2026-12-01T14:15:50.610Z:
<page url="https://app.notion.com/p/429f73ae951f813590d7e478cb4f06c3">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8143-8026-000b31ef4bcd" name="Crosspoke – Change Log"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace" title="Crosspoke – Change Log"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Einzelbeleg":"__NO__","Nachweis":"https://crosspoke-test.do-peter.chatgpt.site","Name":"Interface 002 – Startbildschirm","Status":"Erledigt","Typ":"Spielupdate","Veröffentlichung":"Erfolgreich veröffentlicht","date:Datum:is_datetime":0,"date:Datum:start":"2026-12-01","url":"https://app.notion.com/p/429f73ae951f813590d7e478cb4f06c3"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
## Ergebnis

Nach ausdrücklicher Nutzerfreigabe des finalen Prompts umgesetzt und auf bestehender Testversion 1.0 veröffentlicht: neue Home-Gestaltung mit Stichwerk-Palette und Drucktiefe. Neues Spiel, Fortsetzen und Regeln erhalten. 186 Fragen, 20 Bilder und Speicher-/Spielregeln unverändert.

## Prüfung

Drei bestehende Prüfskripte bestanden; 21 Speicherverträge, 744 Phasenprojektionen. Browseransichten 390×844, 1280×720, 320×568 und Querformat. Fortsetzen identischer Frage/H1 nach Reload, Neustart abbrechen, Pause, Tastaturfokus und Regeln geprüft. 200%-Schriftumbruch korrigiert. Reduzierte Bewegung sowie Speicher-/Vollbildfehler in isolierten Fixtures; 11 simulierte Feedbackzweige. Keine echte iPhone-/Safari-/Gerätevibrationsabnahme. Nutzerbewertung der Gestaltung offen.

## Veröffentlichung

[Crosspoke – Testversion 1.0](https://crosspoke-test.do-peter.chatgpt.site). Sites succeeded; Quelle 8dfd8776035024653a504e0898bf1339bba21175; Deployment appgdep\_6b0ed6540eb481919f11558b3bdac2f4. Zugang erhalten, Render unverändert.

<mention url="https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974">Interface 002</mention>

Update 001 bleibt die abgeschlossene vorherige Bestandsaufnahme; dieser Eintrag dokumentiert die anschließende neue Umsetzung.
</content>
</page>

<parent-data-source-schema url="collection://429f73ae-951f-8143-8026-000b31ef4bcd">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
<sqlite-table>
CREATE TABLE IF NOT EXISTS "collection://429f73ae-951f-8143-8026-000b31ef4bcd" (
	url TEXT UNIQUE,
	createdTime TEXT, -- ISO-8601 datetime string, automatically set. This is the canonical time for when the page was created.
	"Einzelbeleg" TEXT, -- "__YES__" = true, "__NO__" = false, NULL defaults to false
	"date:Datum:start" TEXT, -- ISO-8601 date or datetime string. Use the expanded property (date:<column_name>:start) to set this value.
	"date:Datum:end" TEXT, -- ISO-8601 date or datetime string, can be empty. Must be NULL if the date is a single date, and must be present if the date is a range. Use the expanded property (date:<column_name>:end) to set this value.
	"date:Datum:is_datetime" INTEGER, -- 1 if the date is a datetime, 0 if it is a date, NULL defaults to 0. Use the expanded property (date:<column_name>:is_datetime) to set this value.
	"Nachweis" TEXT,
	"Update" TEXT, -- JSON array of page URLs relating to {{collection://429f73ae-951f-8143-8026-000b31ef4bcd}} data source, you must "view" {{collection://429f73ae-951f-8143-8026-000b31ef4bcd}} to query this column
	"Status" TEXT, -- one of ["Offen", "In Arbeit", "Erledigt"] Default: "Offen".
	"Veröffentlichung" TEXT, -- one of ["Erfolgreich veröffentlicht", "Nicht erforderlich", "Nur Konzept", "Nicht separat bestätigt"]
	"Typ" TEXT, -- one of ["Spielupdate", "Fragen", "Bilder", "Prüfung", "Konzept", "Dokumentation"]
	"Name" TEXT
)
</sqlite-table>
</parent-data-source-schema>
