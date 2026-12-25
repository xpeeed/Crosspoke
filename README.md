# Crosspoke

Table Mode **Testversion 1.0**, Fragenbestand **v0.9** (390 Testfragen, kein Release).

- [Sites-Testversion](https://crosspoke-test.do-peter.chatgpt.site) – bestehender Zugang; Testversion 1.0 erfolgreich veröffentlicht (succeeded); 390 Fragen, 20 gezielt ausgewählte Bilder.
- [Notion](https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7)
- [GitHub](https://github.com/xpeeed/Crosspoke)

## Fragenausbau 002 übernommen und veröffentlicht · 24.12.2026

Ausdrückliche Nutzerfreigabe umgesetzt: 100 neue Fragen (zehn je Kategorie, 80 leicht / 20 mittelschwer) in derselben Notion-Fragenbank und Testversion 1.0. Jetzt 402 Notion-Einträge, davon 390 spielbar; zwölf ausgeschlossene IDs und ihre unfreigegebenen Ersatzfassungen bleiben ausgeschlossen. Alle bisherigen 290 deutschen Fragen und deren vietnamesische Fassungen unverändert. Alle 100 neuen Fragen zusätzlich auf Vietnamesisch im Offline-Modus. Kein neues Bildasset; 20 bestehende Zuordnungen erhalten.

Aktuelle öffentliche Testversion: https://crosspoke-test.do-peter.chatgpt.site . Sites23 erfolgreich veröffentlicht, Quelle98f4345cf2fb42ac26f2af3342d7dbc5710ca120, Deployment appgdep_6b2d46d76ef08191888379ff78332041. Sichtbare Version unverändert1.0, öffentlicher Zugang erhalten. Auswahlmanifest data/testfragen-update-002.json; aktueller Snapshot docs/notion/rows.json. Vision: https://app.notion.com/p/440f73ae951f81328e65d06c9c3202f3 . Notion Change Log und Render nicht aktualisiert.

2.900 neue Notion-Eigenschaftswerte vollständig ohne Abweichung zurückgelesen; alle302 alten Datensätze unverändert. Fünf bestehende Prüfscripte,61 bestehende Online-/Bot-/Chip-/Tischtests und Build bestanden. 390 eindeutige Offline-/Online-Ziehpositionen,1.560 phasengeschützte Ansichten,1.950 Sprachprojektionen,3.120 tatsächliche HTML-Rendererfälle sowie26 echte IndexedDB-Browserfälle geprüft. Neue Fragen lokal in320-/390-Pixel-Ansichten und am Desktop betrachtet, Aufdeckphasen/Einheit/Dezimalangabe/Sprachwahl/Reload/Fortsetzen kontrolliert. Einzelheiten und Grenzen: docs/PRUEFBERICHT-TESTFRAGEN-UPDATE-002-2026-12-24.md.

Neue Fragen bleiben source_checked, Hinweise passed, Playtest pending; releaseReady=false. Keine unabhängige Quellen-Endfreigabe, muttersprachliche Abnahme oder physische Geräte-/Gruppenabnahme behauptet. Schwierigkeit ist eine redaktionelle Einschätzung. Die folgenden datierten Abschnitte sind historische Ausgangsstände.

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

Freigegebenes Sprachupdate:390 vorab redaktionell geprüfte vietnamesische Übersetzungen in data/questions-vi.json, gebunden an ID/Quellrevision/Original-Feldsatz. Offline-Knopf zeigt Vietnamesisch zusätzlich, proPartie gespeichert, neuePartie zunächst Deutsch. Keine Änderung deutscher Werte, Regeln oder Online-/Bot-Ansichten. Keine unabhängige Muttersprachler-/Gruppenabnahme behauptet.

UI-Hilfen: offline/bilingual.cjs; Einbettung synchronisieren mit node scripts/sync-bilingual.cjs, anschließend bestehende Prüfungen und node scripts/check-bilingual.cjs. Keine Handbearbeitung des eingebetteten Übersetzungsabschnitts. Bei deutschen Inhaltsrevisionen Übersetzung in Notion/JSON mitprüfen; unpassende Quellstände werden nicht angezeigt. Veröffentlichungsevidenz im aktuellen Sprache001-Prüfbericht.

## Kategorien im Offline-Spiel

Vor einer neuen Offline-Partie über „Kategorien / Auswahl anpassen“ einzelne Kategorien an- oder abwählen. Standard ist die gesamte Sammlung; mindestens eine Kategorie bleibt aktiv. Erst „Auswahl übernehmen“ bestätigt den Entwurf. Die Auswahl gilt für die gesamte Partie und bleibt nach Reload/Fortsetzen erhalten. Online-/Bot-Partien verwenden weiterhin alle Kategorien.

Neue Offline-Spielstände verwenden Zustandsschema2. Bestehende schema1-Partien bleiben mit allen Kategorien fortsetzbar; ältere App-Versionen verweigern neue Spielstände sicher. Kein Rückgriff auf Sites23 als vollständig kompatiblen Rollback. Zusätzliche Prüfung: `node scripts/check-categories.cjs`; lokale Browserfixtures: `python3 scripts/create-categories-browser-qa.py`. [Prüfbericht](docs/PRUEFBERICHT-KATEGORIEN-001-2026-12-25.md).

## Offline-Fragen überspringen

Vor Hinweis1 direkt über „Frage überspringen“ unter der Aufdeckaktion oder im Aktionsmenü wechseln. Ohne Bestätigung, ohne Hinweis-/Lösungsaufdeckung; gewählte Kategorien, Runde und Blinds bleiben erhalten. Ab Hinweis1 ist Skip nicht mehr verfügbar. Bereits gesetzte physische Chips am Tisch für die Ersatzfrage zurücknehmen. Neue Regel nach Laden der aktuellen Appversion. Zusätzliche Prüfung: `node scripts/check-skip.cjs`; temporäre Browserfixtures: `python3 scripts/create-skip-browser-qa.py`. [Prüfbericht](docs/PRUEFBERICHT-SKIP-001-2026-12-25.md).
