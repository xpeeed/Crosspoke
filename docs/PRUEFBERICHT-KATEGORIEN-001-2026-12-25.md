# Kategorien 001 – Prüfbericht · 25.12.2026

## Ergebnis und Umfang

Umsetzungsprompt Fassung1 ausdrücklich mit „leg los“ freigegeben. Bestehende öffentliche Testversion1.0 aktualisiert: https://crosspoke-test.do-peter.chatgpt.site . Neue Offline-Partien beginnen mit allen zehn Kategorien/390 Fragen. Der Auswahldialog verwaltet einen getrennten Entwurf, zeigt aktuelle Fragenmengen und übernimmt erst nach Bestätigung. Mindestens eine Kategorie; keine globale Vorliebe für spätere neue Partien. Online und Bots behalten den vollständigen Pool.

Aktive Standalone `index.html` und bytegleiche Sites-Kopie geändert. Fragen-/VI-Dateien, Antworten, Quellen, Revisionen, Präzision,390 aktive IDs/20 Bilder und zwölf Ausschlüsse unverändert. Historische Entwicklungspakete erhalten. UI-Fallback nur für den Offline-Spielstart ergänzt; keine Tisch-/Bot-/Chip-/Netzregeländerung.

## Speicherung und Ziehung

Neue Offline-Partien speichern Zustandsschema2 und einen verpflichtenden, eindeutigen, nach C.CATEGORIES kanonisch sortierten Satz game.categoryIds. Erste Frage und gemeinsame Folge-/Ersatz-/Wiederholungsziehung verwenden denselben Filter zusätzlich zu vorhandenen Qualitäts-/Modus-/Historien-/Sperrregeln. Kein Wechsel in abgewählte Kategorien, kein automatisches Wiederholen. „Alle Kategorien“ liefert bei gleichem Zustand und Zufallswert dieselben Ergebnisse wie zuvor.

Bestehende schema1-Partien bleiben ohne Migration mit allen Kategorien fortsetzbar. Laufende Frage-Snapshots bleiben erhalten. Atomare Speicherung/Versionsvergleich/idempotente Befehle/Speicherfehler erhalten. IndexedDB bleibt im selben Browsernamen mit Datenbankversion1; kein D1-Eingriff. Neue state-schema2-Stände werden von der tatsächlichen alten Anwendung sicher abgewiesen, auch beim Schreibversuch in dieselbe IndexedDB. Ungültige gespeicherte Filter bleiben unverändert und werden nicht durch „alle“ ersetzt.

## Automatisierte Nachweise

- `check-categories.cjs`:23 Kategorienverträge bestanden. Alle zehn Einzelkategorien bis zur Erschöpfung gezogen, insgesamt390 eindeutige Kategoriepositionen; nur bestätigte Wiederholung im selben Pool. „Alle“ gegen tatsächlichen vorherigen Algorithmus mit drei Zufallswerten und zwei Historienständen verglichen. Leere/duplizierte/unbekannte/falsch typisierte Startfilter ohne Zustandsänderung verweigert. Quick/Standard/Deep Stack durch reguläre Phasen, Pause und jeweilige Blindgrenze geprüft. Ersatzfragen, Meldung/Sperre, leeren Pool und Datenentfall gezielt getestet. Legacy-schema1 und schema2-Snapshot-Erhaltung geprüft.
- Tatsächlicher Browser mit echter IndexedDB: dieselben23 Kategorienverträge plus sieben beschädigte Filtervarianten als ein zusätzlicher Vertrag, insgesamt24 PASS. Fehlende/leere/duplizierte/unbekannte/nicht kanonische/null/falsch typisierte Filter beim Laden verweigert, gespeicherte Bytes erhalten. Tatsächlicher alter Core aus Commit270763e statt nachgebautem Versionsmodell verwendet; Alt-Client kann schema2 weder lesen noch überschreiben.
- Bestehende Wiederherstellung:21 Memory-Verträge und26 echte IndexedDB-Fälle bestanden, einschließlich atomarer konkurrierender Schreibversuche, beschädigter Speicherstände und gespeicherter Frage über Datenwechsel.
- Bestehende `check-sync.cjs`, `check-question-update.cjs`, `check-question-pool.mjs` und `check-bilingual.cjs` bestanden:402 Notion-Einträge/390 Fragen/zwölf Ausschlüsse/20 Bilder synchron,390 Offline-/Online-Ziehpositionen,1.560 phasengeschützte Ansichten,1.950 Sprachprojektionen und3.120 tatsächliche HTML-Rendererfälle plus bestehende Randfälle.
- Bestehende61 Online-/Bot-/Chip-/Tischtests bestanden, keine Fehler/übersprungenen Tests. Bestehende Simulationen wiederverwendet; keine pauschale zusätzliche Stichwerk-Matrix auf Crosspoke übertragen.
- Build nach endgültiger CSS-Korrektur:13.866.935 Quellbytes,7.632.684 gzip-Bytes,98 Asset-Routen. Erzeugter Worker und Standalone bytegleich in das geöffnete Sites-Quellrepository übernommen. `git diff --check` bestanden.

Protokolle und Screenshots unter `docs/pruefberichte/Kategorien-001/`. Reproduzierbare lokale Kategorienfixtures erzeugt `python3 scripts/create-categories-browser-qa.py`; bestehende Speicherfixtures über `create-restoration-browser-qa.py`. Fixtures bleiben temporär und sind nicht Bestandteil des deployten Workers.

## Tatsächliche Browserbedienung

Chrome auf dem Mac mit expliziten Prüfansichten, separatem lokalen Speicher und tatsächlichen Checkbox-/Dialogaktionen. Kein Produktionsspiel überschrieben.

-390×844: Standard zehn Kategorien/390 Fragen, vier Kategorien abgewählt → sechs/236. „Auswahl übernehmen“ aktualisiert Setup und gibt Fokus zurück. Alle auswählen innerhalb eines nicht übernommenen Entwurfs und X erhalten die vorige Sechserauswahl. Letzte Kategorie abwählen erhält diese Kategorie und sagt den Grund an. Spielerwechsel erhält Auswahl.
-320×568: vollständige Kategoriennamen/Fragenzahlen, natürliche Listenscrollfunktion bis zur letzten Kategorie und erreichbare Bestätigung. Gemessen documentElement.scrollWidth320/innerWidth320; Bestätigung y485–533, letzte Kategorie nach Hinblättern y336,68–405,58. Gefilterte Geografie-Partie gestartet, Vietnamesisch zugeschaltet, H1 aufgedeckt; Reload→Startauswahl→Fortsetzen erhält dieselbe Frage und H1 einschließlich Sprachwahl. Temporär falscher Asset-Basispfad der lokalen Fixture korrigiert; Produktionsassets unverändert.
-1280×720: vollständiger Dialog mit Breite560, Höhe696 innerhalb des Viewports, keine horizontale Überbreite. Neue Partie nach bestehender Neustartbestätigung wieder alle Kategorien. Escape verwirft Entwurf, Fokus zurück zum Auslöser.
-390×844 bei200% Grundschrift: tatsächlicher Kategorien-Text32px, Listenscrollen, Umbruch und Bestätigung erreichbar. Nach Korrektur documentElement.scrollWidth390/innerWidth390; Bestätigung y683–809. Zunächst beobachtete schrumpfende Listenzeilen beziehungsweise Überschneidung bei Großschrift durch nicht schrumpfende Flexzeilen, zweizeilige mobile Zeilen und Wortumbruch behoben. Vorhandener Headerüberlauf im Setup bei großer Schrift durch begrenzten Umbruch innerhalb des Setups korrigiert und gezielt nachgeprüft.

Screenshots `mobil-390.jpg`, `mobil-320.jpg`, `desktop-1280.jpg`, `grossschrift-390.jpg` sind echte lokale Browseraufnahmen der Implementierung. Ursprüngliches generiertes Konzeptbild bleibt getrennt unter `docs/konzept/Kategorien-001/Designvorschau.png`. Keine physische iPhone-/Safari-/Tastatur-/Haptik-/Gruppenabnahme behauptet; keine Garantie vollständiger Scrollfreiheit bei beliebiger Schriftgröße oder Bildschirmhöhe.

## Veröffentlichung, Rückkehr und Dokumentation

Sites24 erfolgreich veröffentlicht (`succeeded`) auf derselben öffentlichen Testversion1.0. Quelle `a4f3fb98a4111a1275e5abcac5966e55cc94f2d9`, Version `appgprj_6b088e014a708191901daa5359dc984d~appgver_82d60a4493d48191a4946dab97e799dc`, Deployment `appgdep_6b2e3c688afc8191bc91bca5e5a9a906`. Archiv102 Dateien/28.190.720 Bytes, SHA256 `68e6ec6afc652359688620dd5082ca316f3a1537ff28e312072a823c42cef901`. Nativer vollständiger Beleg in `veroeffentlichung.json`. Site-ID, URL, öffentlicher Zugang und D1 erhalten.

Vorheriger Sites23-Stand `98f4345cf2fb42ac26f2af3342d7dbc5710ca120` kennt schema2 nicht und ist kein vollständig kompatibler Rollback für neue Partien. Bevorzugte Rückkehr: kompatible Vorwärtskorrektur oder UI-Rückbau bei erhaltenem schema2-/Filterkern. Bei unvermeidbarem alten Stand sichere Verweigerung statt Datenverlust; mit kompatibler Anwendung später wieder fortsetzbar.

Freigabe/Umsetzung/Prüfung nur im zuständigen Vision-Eintrag https://app.notion.com/p/441f73ae951f81598a2dd58cd40cbd11 . Change Log und Render unangetastet. GitHub-Commits mit [skip render]. HANDOVER/ZUSAMMENFASSUNG/README/AGENTS aktualisiert, `work/` erhalten. Keine automatische Vier-Wege-Synchronisierung behauptet.
