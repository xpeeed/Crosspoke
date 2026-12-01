Here is the result of "fetch" for the Page with URL https://app.notion.com/p/429f73ae951f81f1a431e62d507c9f6b as of 2026-12-01T14:03:53.978Z:
<page url="https://app.notion.com/p/429f73ae951f81f1a431e62d507c9f6b" icon="📦">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8143-8026-000b31ef4bcd" name="Crosspoke – Change Log"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace" title="Crosspoke – Change Log"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Einzelbeleg":"__NO__","Nachweis":"https://crosspoke-test.do-peter.chatgpt.site","Name":"Update 001","Status":"Erledigt","Typ":"Dokumentation","Veröffentlichung":"Nicht erforderlich","date:Datum:is_datetime":0,"date:Datum:start":"2026-12-01","url":"https://app.notion.com/p/429f73ae951f81f1a431e62d507c9f6b"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"📦"}</iconMetadata>
<content>
<page url="https://app.notion.com/p/429f73ae951f80cbad3df536e2a7bbd3">
Launch
</page>

<p />

<p />

<page url="https://app.notion.com/p/429f73ae951f81b5a82ad65a47c495b7">
Interface 002 – Prüfung und Prompt zur Freigabe vorbereitet
</page>

<page url="https://app.notion.com/p/429f73ae951f814d8a20e3acdb883907">
Notion-Bestand gesichert und Projektübersicht neu geordnet
</page>

<page url="https://app.notion.com/p/429f73ae951f815eb7e9d241f9d306f6">
Technischen Probelauf und Gruppen-Testvorlage dokumentiert
</page>

<page url="https://app.notion.com/p/429f73ae951f81639e00fa25953bf222">
Versionspolitik und technische Historie festgehalten
</page>

<page url="https://app.notion.com/p/429f73ae951f8177a791f8662471bd55">
Fragenqualität auf alltagsnahen Einstieg ausgerichtet
</page>

<page url="https://app.notion.com/p/429f73ae951f8188a267f8684d630794">
Startbildschirm mit Neues Spiel und Spiel fortsetzen
</page>

<page url="https://app.notion.com/p/429f73ae951f818ab60ae03b517f2595">
Hypothetisches Online-Gesamtkonzept erstellt
</page>

<page url="https://app.notion.com/p/429f73ae951f81aa99fdd6636fe461ac">
Bildvorschauen und optionale Motive geprüft
</page>

<page url="https://app.notion.com/p/429f73ae951f81b09ba7e9526c018660">
Wiederherstellung laufender Partien eingebaut
</page>

<page url="https://app.notion.com/p/429f73ae951f81bbbe60ff464ab1b605">
Feste Bezeichnung Crosspoke – Testversion 1.0
</page>

<page url="https://app.notion.com/p/429f73ae951f81c38e9fe0d57e430a63">
Projektbestand auf Mac übernommen
</page>

<page url="https://app.notion.com/p/429f73ae951f81d7a241ee6df9a5ceba">
Aktuelle Auswahl von 20 Fragebildern veröffentlicht
</page>

<page url="https://app.notion.com/p/429f73ae951f81dbab00ed003ef2ff7e">
186 Testfragen und Rundungsanzeige ins Spiel übernommen
</page>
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
	"Vision" TEXT, -- JSON array of page URLs relating to {{collection://429f73ae-951f-8197-96c6-000b602c269d}} data source, you must "view" {{collection://429f73ae-951f-8197-96c6-000b602c269d}} to query this column
	"Name" TEXT
)
</sqlite-table>
</parent-data-source-schema>
