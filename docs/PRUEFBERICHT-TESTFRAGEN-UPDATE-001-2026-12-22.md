# Testfragen-Update 001 · 22.12.2026

## Ergebnis und Umfang

Auf Nutzerentscheidung die zehn neuen Problemfälle vollständig vom Spiel ausschließen, keine Ersatzfassungen übernehmen. Bestehende öffentliche Testversion1.0 mit 104 neuen Fragen auf 290 erweitert. Bisherige186 in Inhalt, Revision und Reihenfolge vollständig unverändert. Notion bleibt redaktionelle Quelle mit302 Einträgen; zwölf ausgeschlossen. Alle zehn neuen Problemseiten mit ausdrücklicher Nutzerentscheidung ergänzt, nicht gelöscht. Spielstatus bleibt Test: source_checked/pending, releaseReady=false.

Auswahl und Ausschlüsse: data/testfragen-update-001.json. Originale Redaktion docs/redaktion/fragenausbau-300-2026-12-08/ unverändert; vorheriger186er-Spielpool und188er-Notion-Snapshot gesondert unter docs/redaktion/testfragen-update-001-2026-12-22/ gesichert. Aktueller Snapshot docs/notion/rows.json vollständig302. Abgleich aller alten relevanten Notion-Felder vor Übernahme ohne Differenz. Neue104 Wortlaute, H1/H2, Antwortwerte, Erklärungen und Quellen mit dem Redaktionspaket abgeglichen; technische Feldprojektion gegen aktuellen Snapshot geprüft.

## Genauigkeit und Spielschutz

FOD-0029 Liter/1, SCI-0024 Tage/1, SPO-0020 Kilometer/3, SPO-0021 Meter/2, SPO-0023 Zentimeter/2 Nachkommastellen. Einheit und Genauigkeit getrennt, um doppelte Textzeilen zu vermeiden; fünf Notion-Einheiten mit Revision2 normalisiert und einzeln zurückgelesen. Wortlaut/Antwort/Hinweise unverändert. Offline-Ausgabe unterstützt nun zusätzlich drei Nachkommastellen. Abseits der eingebetteten Daten und Genauigkeitstabelle ist dies die einzige Änderung des Standalone-Spielcodes. Online-Engine, Server, Bots, Chipregeln und Tischgestaltung unverändert. Keine Datenbankschemamigration oder Raumlöschung.

Keine neuen Bilder; bestehende20 Zuordnungen/Assets bytegleich. Die drei empfohlenen und zwei optionalen neuen Motive sind weiterhin lediglich redaktionelle Empfehlungen. Keine Quellen-Endfreigabe, echten Gruppenplaytests oder Bildproduktion behauptet.

## Tatsächlich ausgeführte Prüfungen

- node scripts/check-sync.cjs: PASS302 Notion-Einträge/290 Spiel-IDs,186 vollständig unverändert,104 neue und zwölf Ausschlüsse, JSON/Standalone/site/dist und20 Bilder konsistent.
- node scripts/check-question-update.cjs: PASS290 eindeutige Ziehungen bis zur expliziten Wiederholungsbestätigung,1160 Offline-Phasenprojektionen, Import/Syntax/defekte Daten/Release-Sperre, fünf neue Genauigkeitsangaben und exakte Ausgabe42,195.
- node scripts/check-question-pool.mjs: PASS alle290 tatsächlichen Online-Ziehpositionen,1160 öffentliche Ansichten und Tischdarstellungen, Phasenschutz für Hinweise/Lösung/Erklärung, Einheiten/Genauigkeit, unveränderte gespeicherte Frage-Snapshots.
- node scripts/check-restoration.cjs: PASS21 bestehende Wiederherstellungsverträge mit Memoryadapter. Kein Ersatz für echte IndexedDB-Prüfung.
- node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs: PASS61/61 bestehende Tests, darunter400 Engine-Simulationen und90 deterministische Botturniere, SQLite-Neuöffnung, private Ansichten, Replay/CAS und Präzisionsprüfung. Keine Änderung der Engine/Botpolicy und keine zusätzliche pauschale Massensimulation.
- node online/build.mjs: PASS. Worker11636205 Bytes, gzip7088212 Bytes,97Assetrouten; erzeugter Worker bytegleich zur gesicherten Sites-Quelle.
- git diff --check: PASS. JSON-Schema-Bibliothek lokal nicht vorhanden; vorhandene strikte Runtime-Importvalidierung ausgeführt, keine vollständige externe Schema-Validatorausführung behauptet.

## Tatsächliche Browserprüfung

Lokaler veröffentlichungsidentischer Worker unter127.0.0.1:8915: Startanzeige290 Testfragen/20 Bilder; Offline-Spiel gestartet, H1 aufgedeckt, Reload → Startauswahl → Fortsetzen zeigt dieselbe Frage und H1. Echte Browser-IndexedDB in diesem Ablauf verwendet. Keine Produktionspartie angelegt.

Zusätzlich isolierte temporäre QA-Fassung der aktuellen Standalone mit genau einer echten neuen Frage SPO-0020 und eigenem Speicher-Namen; nicht veröffentlicht. Bei390×844 durch Frage, H1, H2, Lösung und Erklärung geklickt. Einheit „Kilometer · 3 Nachkommastellen“ bereits bei der Frage, Lösung „42,195“, Erklärung und Quellenlink erst nach Aufdeckung. Gemessene documentElement.scrollWidth390 bei innerWidth390, kein horizontaler Überlauf. Viewport danach zurückgesetzt. Dies ist eine Browser-Handyansicht, keine physische iPhone-/Safari-/Tastatur-/Gruppenabnahme.

## Veröffentlichung und Rückkehr

Öffentlich erfolgreich veröffentlicht: https://crosspoke-test.do-peter.chatgpt.site . Sichtbar weiter Testversion1.0, kein neuer Link. Native Sites-Antwort status=succeeded.

- Sites-Version21: appgprj_6b088e014a708191901daa5359dc984d~appgver_8c55bc8afcb88191846f17227994abd4
- Sites-Quelle35f94fbb6d3a5ea2ffecf6e21c41936261ff4f1c
- Deployment appgdep_6b2ad34daedc8191840a4250646c71e1
- Archiv101 Dateien/24084480 Bytes; vollständiger Beleg in docs/redaktion/testfragen-update-001-2026-12-22/veroeffentlichung.json.
- Rückkehrpunkt: Sites20, Quellec8379f03b1365bda164edcc5d6a30f09f67ba149, unterstützt vorhandene Online-/Bot-/Chipräume. Bei späteren Rückkehrfällen erhaltene Frage-Snapshots beachten; keine rückwirkende Änderung laufender Frage.

Notion-Nachweise nur im bestehenden Vision-Eintrag https://app.notion.com/p/429f73ae951f81399438d7030e6e9976 und betroffenen Frage-Seiten. Change Log ausschließlich beim Nutzer; nicht bearbeitet. Render nicht aktiv aktualisiert, GitHub-Commits mit [skip render]. User-eigener unversionierter work/-Ordner unverändert.
