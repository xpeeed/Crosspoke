# Prüfbericht – Testfragen-Update 002 · 24.12.2026

## Auftrag und Umfang

Die vorliegende 100er-Fassung wurde ausdrücklich mit „freigegeben“ bestätigt. Unveränderte Übernahme der genehmigten deutschen Fragen, Hinweise, Werte und Schwierigkeiten plus100 zusätzliche vietnamesische Offline-Fassungen. Die vorhandene Site und öffentliche Adresse werden aktualisiert. Keine Änderung an Engine, Bots, Chipregeln, Netzlogik, UI-Funktionen, Datenbankschema oder bestehenden Online-Räumen. Keine neuen Bilder; Empfehlungen bleiben redaktionelle Metadaten.

## Bestand und Redaktion

Vor Änderungen vollständiger Abgleich der302 Notion-Einträge mit dem bisherigen Snapshot: keine Differenzen. Nun402 eindeutige Einträge,390 spielbare Fragen. Alle bisherigen290 Fragen und290 VI-Einträge strukturell unverändert. Alle302 alten Notion-Datensätze unverändert. Alle zwölf Ausschlüsse erhalten, keine Ersatzfassungen wieder aufgenommen. Neues Manifest data/testfragen-update-002.json; bisheriges Manifest001 unverändert.

100 neue Fragen in derselben Notion-Datenbank angelegt,29 Eigenschaften je Frage vollständig zurückgelesen:2.900 Werte, null Differenzen. Je Frage Q01–Q58, Quellen, erster Schätzansatz, Hinweiswirkung und Bildentscheidung dokumentiert. Quellen-/Rechenprüfungen im freigegebenen Paket docs/redaktion/fragenausbau-100-2026-12-24/ erhalten. Vier Bildempfehlungen, zwei optionale Karten,94 ohne Bild, keine neuen Assets. Neue Schwierigkeiten80 leicht/20 mittelschwer; gesamte aktive Bank308 leicht/78 mittelschwer/4 anspruchsvoll aus dem Altbestand.

100 vollständige VI-Fassungen: Frage,H1,H2,Einheit,Erklärung, optionale Kontexte null. Eigene semantische Gegenprüfung von500 nichtleeren Feldpaaren sowie100 optionalen Kontextpaaren; Zahlenschreibweisen, Monatsnamen, Vergleichsrichtungen und Geltungsbereiche geprüft.28 numerische Textunterschiede nachvollziehbar erklärt, keine ungelösten Abweichungen. Keine unabhängige muttersprachliche Prüfung behauptet. Quellrevision und Original-Feldsatz weiterhin verbindlich.

## Automatisierte Prüfungen

- check-sync.cjs:402 Notion-Einträge/390 Fragen,12 Ausschlüsse,20 Bilder, JSON/HTML/Sites-Daten synchron; alter290er-/186er-/30er-Bestand erhalten.
- check-question-update.cjs:390 eindeutige Offline-Ziehpositionen,1.560 Phasenprojektionen, vorhandene und neue Dezimalfälle, Qualitäts-/Freigabeschranken bestanden.
- check-question-pool.mjs:390 tatsächliche Online-Ziehpositionen,1.560 phasengeschützte Tischansichten, Einheiten/Genauigkeit/Erklärungen/Ausschlüsse bestanden.
- check-bilingual.cjs:390 vollständige VI-Einträge,1.950 geschützte Projektionen,3.120 tatsächliche HTML-Rendererfälle plus Pause/Fold/optionale Erklärung/veraltete Quellen/Präzision/Sprachpräferenz/Reload/Speicherfehler bestanden. Alte290 Übersetzungen unverändert.
- check-restoration.cjs:21 Memory-Verträge bestanden, einschließlich gespeicherter Fragensnapshots bei geändertem Datenbestand.
- Bestehende Gesamtsuite:61 Online-/Bot-/Chip-/Tischtests bestanden, keine Fehler/übersprungenen Tests. Bestehende Engine-/Bot-Simulationen wiederverwendet; keine Spiellogik verändert und keine zusätzliche Massenmatrix erforderlich.
- online/build.mjs:13.855.531 Quellbytes,7.629.898 gzip-Bytes,98 Asset-Routen. Erzeugter Worker und statische Dateien bytegleich in das bestehende Sites-Quellrepository übernommen.

## Tatsächliche Browserprüfung

Lokale isolierte Fixtures aus aktueller Standalone mit denselben Frage-/VI-Texten; einzelne Fragen zur gezielten Anzeige ausgewählt. Eigene IndexedDB-Namen, keine Produktionspartie angelegt. Separat echte390er-Startseite mit „390 Testfragen ·20 mit Bild“ sichtbar bestätigt.

- GEO-0034 bei390×844: Frage/VI/Einheit und1 Nachkommastelle lesbar, H1/H2/Lösung jeweils nur nach Bedienung sichtbar; gemeinsame Lösung50,5. Erklärung erreichbar, Reload→Startauswahl→Fortsetzen erhält Antwortphase und aktivierte Sprachwahl.
- TEC-0040 bei320×844: lange deutsche und vietnamesische Frage, Diakritika und Präzisionszeile im Screenshot ohne sichtbare horizontale Abschneidung; Sprachknopf und Hauptaktion erreichbar.
- FOD-0039 am Desktop: neue deutsch-vietnamesische Frage mit historischer Quellenabgrenzung und Präzisionszeile visuell geprüft.
- Echte IndexedDB:21 bestehende Wiederherstellungsverträge plus gleichzeitiger atomarer CAS und vier beschädigte Speicherstände, insgesamt26 PASS. Beschädigte Daten nicht überschrieben; Snapshots über geänderten Fragenpool hinweg erhalten.

Temporärer erster QA-Generator schnitt den JSON-Inhalt an einem Semikolon im Fragetext ab; ausschließlich lokale Fixture betroffen, korrigiert auf echten JSON-Decoder, danach Browserfälle erfolgreich. Keine Produktionsdatei davon betroffen. Keine physische iPhone-/Safari-/Tastatur-/Haptik-/Gruppenabnahme. Keine vollständige Nutzung ohne initiales Laden/PWA zugesagt.

## Veröffentlichung und Rückkehr

Bestehende Testversion1.0 erfolgreich veröffentlicht: https://crosspoke-test.do-peter.chatgpt.site . Öffentlicher Zugang erhalten. Sites23, Quelle98f4345cf2fb42ac26f2af3342d7dbc5710ca120, Deployment appgdep_6b2d46d76ef08191888379ff78332041, Status succeeded. Archiv102 Dateien/28.170.240 Bytes, SHA256 1d4f72ab77dac7f68acf67b300cfb15c162e4794df4f233fa99e10670062c55e. Vollständiger nativer Beleg im Redaktionsordner veroeffentlichung.json. Vorheriger kompatibler Stand Sites22, Quellef05d48dc621f49d16bad283dec59e4d505b5ca10. Ein Rollback entfernt nur die100 neuen Ziehfragen/VI-Fassungen aus dem angebotenen Pool; gespeicherte Fragen-Snapshots bleiben erhalten. Keine D1-Migration, keine Löschung laufender Räume. Ältere vor Chip-/Bot-Kompatibilität entstandene Versionen nicht verwenden.

Nur zuständiges Vision Board dokumentiert; Notion Change Log und Render unangetastet. GitHub-Commits mit [skip render]. Neue Inhalte bleiben source_checked / Hinweise passed / Playtest pending / releaseReady=false. Nutzerfreigabe ist keine unabhängige Quellen-Endfreigabe oder empirische Schwierigkeitsabnahme.
