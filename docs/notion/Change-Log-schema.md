<database url="{{https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace}}" inline="false">
The title of this Database is: Crosspoke – Change Log
<ancestor-path>
<parent-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-2-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-3-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
Here are the Database's Data Sources:
You can use the "fetch" tool on the URL of any Data Source to see its full schema configuration.
<data-sources>
<data-source url="{{collection://429f73ae-951f-8143-8026-000b31ef4bcd}}">
The title of this Data Source is: Crosspoke – Change Log
The description of this Data Source is: Nachvollziehbare Änderungen. Erledigt bedeutet nicht automatisch veröffentlicht; Konzeptabschluss ist keine Online-Implementierung.

Here is the database's configurable state:
Properties with `readOnly: true` are synced or system-managed. Do not try to update their values with page update tools.
<data-source-state>
{"name":"Crosspoke – Change Log","schema":{"Datum":{"description":"","name":"Datum","querySqlColumns":{"columns":[{"name":"date:Datum:start","sqlType":"TEXT"},{"name":"date:Datum:end","sqlType":"TEXT"},{"name":"date:Datum:is_datetime","sqlType":"INTEGER"}],"usage":"For connections.notion.querySql. Main schema name not queryable."},"type":"date"},"Nachweis":{"description":"","name":"Nachweis","type":"url"},"Name":{"description":"","name":"Name","type":"title"},"Status":{"defaultOption":"Offen","description":"","groups":{"complete":[{"color":"green","description":"","name":"Erledigt","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/aUVgWQ/OTcwY2Q1ODEtNDgzZi00YWRlLTgxY2ItNGM4NTYzN2M2OTg2"}],"current":[],"future":[],"in_progress":[{"color":"blue","description":"","name":"In Arbeit","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/aUVgWQ/MjQ0ODc2OTctODFmZi00NTBhLWEyYTktYWY5ZjEyYzY0MmQz"}],"to_do":[{"color":"gray","description":"","name":"Offen","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/aUVgWQ/MDZhNGZlZTQtNWZmOC00YzQ4LTg1NDAtODUyMThiNjNlZjc0"}]},"name":"Status","type":"status"},"Typ":{"description":"","name":"Typ","options":[{"color":"blue","description":"","name":"Spielupdate","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/NDMwZTMzNmUtNzg5My00ZTllLWJhOWYtMDQ5ZjhkZGZhM2I0"},{"color":"orange","description":"","name":"Fragen","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/MDI3ZTJmMWYtYmE1Zi00N2ExLTkyOTgtM2ZiMzE5NzQ3NGQ5"},{"color":"pink","description":"","name":"Bilder","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/ZGZkOTgzMDYtMDBmZi00MTQzLTgwNTItYjE2OTdlM2NiOWJl"},{"color":"red","description":"","name":"Prüfung","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/NDc4NTRmM2EtMjg5Zi00ZjIzLWI4MzctYzg5NmVjN2Y5ZTdh"},{"color":"purple","description":"","name":"Konzept","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/ODhkMzNiYjUtMzFlMC00MDQ0LTgyNTMtNmQ4OTc0N2Q2MDg3"},{"color":"brown","description":"","name":"Dokumentation","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/flVxdA/Y2YzZjRiYmYtYTcxMC00OThkLWI4MmYtNjRlZjhjYjg4NTZj"}],"type":"select"},"Veröffentlichung":{"description":"","name":"Veröffentlichung","options":[{"color":"green","description":"","name":"Erfolgreich veröffentlicht","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/azp4Vg/MjgyM2M1NjQtYjFhNS00MzJhLTgwMTktMTgwZDFlMWVlZmI3"},{"color":"gray","description":"","name":"Nicht erforderlich","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/azp4Vg/NjVjODQyY2MtZjhlMS00MWY2LWIyNTAtZWJmYmY0MDRmNmM2"},{"color":"purple","description":"","name":"Nur Konzept","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/azp4Vg/ZjkwODdiNWYtM2YwZi00MzhjLWFlOWItYTgxYzA2ZGZhMTNi"},{"color":"yellow","description":"","name":"Nicht separat bestätigt","url":"collectionPropertyOption://429f73ae-951f-8143-8026-000b31ef4bcd/azp4Vg/NDZkZThhZmItMTEwYy00Mzc1LWJiMTMtZGZiNjhjNzUzMTMx"}],"type":"select"},"Vision":{"dataSourceUrl":"collection://429f73ae-951f-8197-96c6-000b602c269d","description":"","name":"Vision","type":"relation"}},"url":"collection://429f73ae-951f-8143-8026-000b31ef4bcd"}
</data-source-state>

Here is the SQLite table definition for this data source.
<sqlite-table>
CREATE TABLE IF NOT EXISTS "collection://429f73ae-951f-8143-8026-000b31ef4bcd" (
	url TEXT UNIQUE,
	createdTime TEXT, -- ISO-8601 datetime string, automatically set. This is the canonical time for when the page was created.
	"date:Datum:start" TEXT, -- ISO-8601 date or datetime string. Use the expanded property (date:<column_name>:start) to set this value.
	"date:Datum:end" TEXT, -- ISO-8601 date or datetime string, can be empty. Must be NULL if the date is a single date, and must be present if the date is a range. Use the expanded property (date:<column_name>:end) to set this value.
	"date:Datum:is_datetime" INTEGER, -- 1 if the date is a datetime, 0 if it is a date, NULL defaults to 0. Use the expanded property (date:<column_name>:is_datetime) to set this value.
	"Nachweis" TEXT,
	"Status" TEXT, -- one of ["Offen", "In Arbeit", "Erledigt"] Default: "Offen".
	"Veröffentlichung" TEXT, -- one of ["Erfolgreich veröffentlicht", "Nicht erforderlich", "Nur Konzept", "Nicht separat bestätigt"]
	"Typ" TEXT, -- one of ["Spielupdate", "Fragen", "Bilder", "Prüfung", "Konzept", "Dokumentation"]
	"Vision" TEXT, -- JSON array of page URLs relating to {{collection://429f73ae-951f-8197-96c6-000b602c269d}} data source, you must "view" {{collection://429f73ae-951f-8197-96c6-000b602c269d}} to query this column
	"Name" TEXT
)
</sqlite-table>
</data-source>
</data-sources>
Here are the Database's Views:
You can use the "fetch" tool on the URL of any View to see its full configuration.
<views>
<view url="{{view://429f73ae-951f-81d4-ae8d-000cdacae9b1}}">
{"dataSourceUrl":"{{collection://429f73ae-951f-8143-8026-000b31ef4bcd}}","displayProperties":["Name","Datum","Nachweis","Status","Typ","Veröffentlichung","Vision"],"name":"Default view","type":"table"}
</view>
</views>
</database>