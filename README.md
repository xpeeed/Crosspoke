# Crosspoke

Table Mode **Testversion 1.0**, Fragenbestand **v0.9** (290 Testfragen, kein Release).

- [Sites-Testversion](https://crosspoke-test.do-peter.chatgpt.site) – bestehender Zugang; Testversion 1.0 erfolgreich veröffentlicht (succeeded); 290 Fragen, 20 gezielt ausgewählte Bilder.
- [Notion](https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7)
- [GitHub](https://github.com/xpeeed/Crosspoke)

## Ablage
- `index.html`, `questions-v0.9.json`: aktueller Teststand. `questions-v0.8.json` bleibt als unveränderter 30-Fragen-Vorstand erhalten.
- `site/`: Sites-Quellrepository, Hostingmanifest und statische Ausgabe.
- `data/`: Fragenbank, Schema, Übersicht, Qualitätsstandard.
- `docs/konzept`, `docs/regeln`, `docs/pruefberichte`: Konzept, Regeln und überprüfbare Prüfberichte.
- `docs/notion`: 34 abgerufene Notion-Entitäten (Hauptseite, zwei Dokumentseiten, Datenbankschema und 30 Fragedatensätze), Markdown/JSON sowie CSV mit allen abgefragten Eigenschaften. API-Snapshot, kein nativer Notion-Export oder Versionsverlauf.
- `development/core-web-v0.2.0`: vollständiges historisches Entwicklungspaket, einschließlich TypeScript, kompilierten Modulen, UI und Tests.
- `exports/`: unverändertes Übergabe-ZIP und zehn historische Pakete.

## Lokal starten
`python3 -m http.server 4173 --bind 127.0.0.1`, anschließend http://127.0.0.1:4173 öffnen.

Der aktuelle Standalone speichert laufende Partien atomar in IndexedDB. Nach Neuladen oder erneutem Öffnen erscheint der Startbildschirm mit „Neues Spiel“ und „Spiel fortsetzen“. Fortsetzen kehrt zur selben Frage und Phase zurück; ohne laufende Partie ist es deaktiviert. Das gilt im selben Browserprofil und auf derselben Seitenadresse; Browserdatenlöschung entfernt den Stand. Bei Speicherausfall ist ein ausdrücklich wählbarer Sitzungsmodus verfügbar. Keine zentrale Analytics-Anbindung. Historische Entwicklungspakete besitzen abweichende Funktionen und bleiben getrennt.

Vor Änderungen `AGENTS.md` lesen. Sync-Prüfung: `node scripts/check-sync.cjs`.

Zusätzliche Prüfung: `node scripts/check-restoration.cjs`. Echte IndexedDB-Browser-QA: `python3 scripts/create-restoration-browser-qa.py` und erzeugtes temporäres Verzeichnis lokal per HTTP bereitstellen; nicht deployen. [Prüfbericht](docs/PRUEFBERICHT-WIEDERHERSTELLUNG-2026-12-01.md).

Die sichtbare Bezeichnung bleibt bei normalen Updates **Crosspoke – Testversion 1.0**; derselbe Testlink wird aktualisiert. Technische Sicherungsstände bleiben in GitHub/Sites. Details: [Versionspolitik](docs/VERSIONIERUNG.md).

[Online-Gesamtkonzept](docs/konzept/Online-Gesamtkonzept.md) – hypothetischer Entwurf, noch keine Umsetzung oder Freigabe.

Notion-Projektzentrale mit [Vision Board](https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54), [Change Log](https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace) und [gesichertem bisherigen Verlauf](https://app.notion.com/p/429f73ae951f811084abda324edf1008). Details: [Notion-Struktur](docs/NOTION-PROJEKTORGANISATION.md).


## Sprache001 – Deutsch und Vietnamesisch im Offline-Modus

Freigegebenes Sprachupdate:290 vorab redaktionell geprüfte vietnamesische Übersetzungen in data/questions-vi.json, gebunden an ID/Quellrevision/Original-Feldsatz. Offline-Knopf zeigt Vietnamesisch zusätzlich, proPartie gespeichert, neuePartie zunächst Deutsch. Keine Änderung deutscher Werte, Regeln oder Online-/Bot-Ansichten. Keine unabhängige Muttersprachler-/Gruppenabnahme behauptet.

UI-Hilfen: offline/bilingual.cjs; Einbettung synchronisieren mit node scripts/sync-bilingual.cjs, anschließend bestehende Prüfungen und node scripts/check-bilingual.cjs. Keine Handbearbeitung des eingebetteten Übersetzungsabschnitts. Bei deutschen Inhaltsrevisionen Übersetzung in Notion/JSON mitprüfen; unpassende Quellstände werden nicht angezeigt. Veröffentlichungsevidenz im aktuellen Sprache001-Prüfbericht.
