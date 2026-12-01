# Crosspoke
Zuerst `docs/PROJEKTANWEISUNGEN.md`, `HANDOVER.md` und `docs/ZUSAMMENFASSUNG.md` lesen. Diese Anweisungen sind projektspezifisch; Stichwerk-Site-IDs und Stichwerk-Testmatrizen nicht auf Crosspoke übertragen. Keine anderen Spiele verändern. Render nicht aktualisieren; GitHub-Commits immer mit `[skip render]`. Bestehende Crosspoke-Site-ID in `site/.openai/hosting.json` bewahren.

Aktueller technischer Stand seit 01.12.2026: Standalone Testversion 1.0 (Basis des bisherigen Entwicklungsstands v0.2.7) und questions-v0.9.json mit 186 Testfragen. v0.8-Dateien sind unveränderte Historie. Vollständiger redaktioneller Snapshot: docs/notion/rows.json (188 Einträge, zwei zurückgestellt). Nach Änderungen beide scripts/check-sync.cjs und scripts/check-question-update.cjs ausführen.

Laufende Partien werden in IndexedDB (`crosspoke-standalone-v1`) atomar gespeichert und im gleichen Browserprofil wiederhergestellt. Zusätzlich `node scripts/check-restoration.cjs` ausführen; Browser-QA erzeugen mit `python3 scripts/create-restoration-browser-qa.py` (nur temporäre lokale Fixtures, nicht veröffentlichen). Details: docs/PRUEFBERICHT-WIEDERHERSTELLUNG-2026-12-01.md.

Seit v0.2.7 nach Laden immer Startauswahl Neues Spiel / Spiel fortsetzen; kein automatischer Sprung zur Partie.

Sichtbare Version dauerhaft „Crosspoke – Testversion 1.0“ und bestehender Testlink; bei normalen Updates keine neue sichtbare Versionsnummer vergeben. Interne Sicherungsstände über GitHub/Sites. docs/VERSIONIERUNG.md beachten. Online-Gesamtkonzept unter docs/konzept/Online-Gesamtkonzept.md ist nur hypothetisch; ausdrücklich keine Implementierung ohne weiteren Auftrag.

Notion seit 01.12.2026: Hauptseite ist Projektzentrale mit eingebettetem Vision Board und Change Log. Ziele/Freigaben im Vision Board pflegen, tatsächliche Änderungen inklusive Veröffentlichungsstatus im Change Log; nicht wieder unstrukturierte Verlaufsblöcke auf der Hauptseite anhäufen. IDs, Views und Archiv: docs/NOTION-PROJEKTORGANISATION.md. Bestehende Fragenbank/Unterseiten erhalten; datiertes Gesamtbestand-Archiv nicht überschreiben. Online weiter nur Konzept.
