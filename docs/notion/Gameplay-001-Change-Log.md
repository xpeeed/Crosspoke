Here is the result of "fetch" for the Page with URL https://app.notion.com/p/429f73ae951f81fbbeafd67c7405149d as of 2026-12-01T15:16:15.984Z:
<page url="https://app.notion.com/p/429f73ae951f81fbbeafd67c7405149d">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8143-8026-000b31ef4bcd" name="Crosspoke – Change Log"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace" title="Crosspoke – Change Log"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Einzelbeleg":"__NO__","Nachweis":"https://crosspoke-test.do-peter.chatgpt.site","Name":"Gameplay 001 – Online-Teststand","Status":"In Arbeit","Typ":"Spielupdate","Veröffentlichung":"Erfolgreich veröffentlicht","date:Datum:is_datetime":0,"date:Datum:start":"2026-12-01","url":"https://app.notion.com/p/429f73ae951f81fbbeafd67c7405149d"}
</properties>
<iconMetadata>null</iconMetadata>
<content>
## Live-Mehrclientprüfung abgeschlossen · <date start="2026-12-01" />

Nach ausdrücklicher Nutzerzustimmung wurde die normale ChatGPT-Anmeldung im zweiten Browser bestätigt. Zwei unabhängige Browser auf der veröffentlichten Site: Einladung, private Schätzungen 2737/0 zur Golden Gate Bridge, Pause, Reload mit erhaltenem Sitz/Zustand, gemeinsame Fortsetzung, All-in 975/950 und einmalige Auszahlung 2.000 Chips an Test Anna bis Turniersieg erfolgreich. Veraltete gleichzeitige Fortsetzen-Aktion wurde korrekt abgewiesen, nach Laden des aktuellen Stands angenommen. Kein Bypass-Token verwendet. Der zuvor offene zweite Live-Anmeldeschritt ist damit erledigt.

Offen bleiben menschliche Gruppen-/reale Geräteprüfung, breitere Last-/Kostenabnahme und ein unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist und Bereinigung bei API-Zugriff sind implementiert; kein bestätigter Cron-Auslöser. Dies ist ein veröffentlichter Teststand, keine endgültige Betriebs-/Releasefreigabe.

## Umsetzung und Veröffentlichung

Online-Modus nach freigegebenem Prompt Fassung 1 implementiert und auf bestehender Testversion 1.0 veröffentlicht. Private Räume/Antworten, digitale Chips/Pots, reihum setzen, Regler/All-in, Pause und Rückkehr. Offline-Modus und 186 Fragen/20 Bilder erhalten. Sites-Quelle b2b227d3be1bf77c1326b41394eacd59cd8a873e; Deployment appgdep\_6b0ee29b25dc8191b16b1bb874f2e04d succeeded. Zugang erhalten, Render unverändert.

## Prüfung und offene Restarbeiten

21 Online-Tests einschließlich 200 generierter vollständiger Partien, 2-/3-/8-Spielerturnieren, SQLite-Persistenz, parallelen Beitritten, CAS/Replay, Geheimhaltung und exakter Wertung bestanden. Drei Offline-Prüfungen bestanden. Zwei unabhängige Browser lokal bis Turniersieg. Live: D1-Migration, Raum erstellen, Bereitschaft, Polling und Reload bestätigt.

Zusätzlicher zweiter Live-Browser wartet auf Zustimmung zur normalen ChatGPT-Anmeldung; automatische Sicherheitsprüfung verlangt ausdrückliche Bestätigung zur Profilweitergabe. Keine Bypass-Tokens erzeugt/verwendet. Reale Geräte-/Gruppenabnahme und größere Last-/Kostenabnahme offen. Sieben Tage Zugangsfrist; physische Bereinigung bei API-Zugriffen, unabhängiger Cron-Auslöser nicht bestätigt. Status bleibt In Arbeit statt vollständiger Abschluss.

<mention url="https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11">Gameplay 001</mention>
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
