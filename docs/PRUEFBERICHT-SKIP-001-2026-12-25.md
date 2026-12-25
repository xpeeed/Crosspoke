# Skip 001 – Prüfbericht · 25.12.2026

## Ergebnis

Fassung1 ausdrücklich mit „freigegeben“ bestätigt und umgesetzt. Bestehende öffentliche Testversion1.0 aktualisiert: https://crosspoke-test.do-peter.chatgpt.site . Offline-Fragen können vor Hinweis1 direkt unter der primären Aufdeckaktion oder im Aktionsmenü ohne Bestätigung übersprungen werden. Ab Hinweis1 ist Skip in der Anzeige, im Menü und im Core gesperrt. Die frühere rechte Designvorschau mit Skip in der Hinweisphase wurde ausdrücklich nicht umgesetzt.

Aktive Standalone `index.html` und bytegleiche Sites-Kopie geändert. Quellen-/Fragen-/VI-Dateien,390 aktive IDs/20 Bilder/zwölf Ausschlüsse, Kategorienwahl, Online-/Bot-Engine und Chipregeln unverändert. Kein neuer Zustandsschema-, IndexedDB- oder D1-Wechsel. Historische Entwicklungspakete erhalten.

## Verhalten und Absicherung

Gemeinsame Core-Funktion C.canSkip prüft aktive Partie, konkrete reguläre Frage, keine Pool-Wartephase und exakt `question`. Derselbe Zustand steuert Hauptbutton und Menü. Der Core prüft unabhängig von der Anzeige; ein veraltetes confirmedRefund-Flag kann die Phasensperre nicht aufheben. Das frühere Flag ist keine Pflichtbestätigung mehr und wird nicht vom neuen UI gesendet.

Erlaubter Skip sperrt die alte Frage für die laufende Partie und zieht über den bestehenden kategoriengefilterten Pfad genau eine Ersatzfrage. Zähler, Blindstufe und Spielerzahl bleiben erhalten; keine zusätzliche Fehlermeldung/Statistik allein wegen freiwilligem Skip. Alte Hinweise/Lösung werden nicht gerendert. Ein leerer Pool fällt nicht auf abgewählte Kategorien zurück, bestätigt keine Wiederholung automatisch und zeigt keine alte Antwort. Globale Gezeigt-Historie bleibt bestehen.

Aufdecken, Skip und Handabschluss teilen den vorhandenen450ms-Schutz jetzt zentral auch bei Menüaktionen. Während Speicherung schützt busy; erwartete Version/CAS und idempotente Befehle verhindern doppelte konkurrierende Übergänge. Veraltete Aktionsmenüs werden zusätzlich gegen den aktuellen Partienkontext geprüft; stale Befehle werden nicht automatisch neu versucht. Ein fehlgeschlagener Commit zeigt keine ungespeicherte Ersatzfrage.

Meldungen ersetzen weiterhin nicht automatisch und umgehen die Phasensperre nicht. Meldetext angepasst; Offline-Regeltext erläutert die Rücknahme bereits gesetzter physischer Einsätze ohne Dialog oder digitale Rückbuchungsbehauptung. Deutsch/Vietnamesisch und jeweilige Quellstandbindung erhalten.

## Automatisierte Nachweise

- `check-skip.cjs`:19 neue Verträge im Memory-Adapter plus tatsächlicher gemeinsamer450ms-Aktionsfilter. Quick/Standard/Deep Stack vor jeweiliger Blindgrenze: Ersatz ohne Rundensprung, erhaltene Filter/Historie und keine Meldung. H1/H2/Antwort mit und ohne altes Flag abgewiesen; Pause/Fold/All-in/Ende/Abbruch geschützt. Meldung keine Umgehung. Skip/Advance in beiden konkurrierenden Reihenfolgen: genau ein Commit, kein Hinweis der Ersatzfrage durch stale Befehl. Duplizierte Befehls-ID idempotent, fehlgeschlagener Commit unverändert. Recovery, erschöpfter/gesperrter Auswahlpool und schema1-Altpartie geprüft.
- Tatsächlicher Browser mit echter IndexedDB: dieselben19 Skipverträge bestanden. Zwei konkurrierende Controllerbefehle verwenden dieselbe reale Datenbank; dies ist keine Behauptung einer manuell durchgespielten Zwei-Geräte-Runde.
- Bestehende Wiederherstellung:21 Memory-Verträge und26 echte IndexedDB-Fälle bestanden, einschließlich atomarer konkurrierender Schreibversuche, beschädigter Speicherstände und gespeicherter Frage über Datenwechsel.
-23 bestehende Kategorienverträge bestanden; bestehende Skip-Aufrufe auf bestätigungsfreien Ablauf angepasst, übrige Absicherungen beibehalten.
- Bestehende Fragen-/Sync-/Poolskripte bestanden:402 Notion-Snapshotzeilen/390 aktive Fragen/zwölf Ausschlüsse/20 Bilder synchron,390 Offline-/Online-Ziehpositionen und1.560 phasengeschützte Ansichten. Keine neue redaktionelle Notion-Fragenbearbeitung.
- Sprachprüfung:1.950 Projektionen und3.120 tatsächliche HTML-Rendererfälle plus bestehende Randfälle bestanden. Alle390 Fragen in beiden Anzeigevarianten und vier Phasen prüfen jetzt zusätzlich: Skip ausschließlich bei `question`, bei Pause kein Skip.
-61 bestehende Online-/Bot-/Chip-/Tischtests bestanden, keine Fehler/übersprungenen Tests. Bestehende Simulationen wiederverwendet; keine pauschale zusätzliche Stichwerk-Matrix für Crosspoke.
- Build:13.867.907 Quellbytes,7.632.973 gzip-Bytes,98 Asset-Routen. Worker und statische Ausgabe bytegleich in die vor Änderung geöffnete Sites-Quelle übernommen. `git diff --check` bestanden.

Vollständige Protokolle in `docs/pruefberichte/Skip-001/`. Browserfixtures reproduzierbar mit `python3 scripts/create-skip-browser-qa.py`, bestehende Speicherfixtures mit `create-restoration-browser-qa.py`; nur temporär lokal, nicht veröffentlicht.

## Tatsächliche Browserbedienung und Grenzen

Chrome auf dem Mac mit expliziten Prüfansichten, separatem lokalen Speicher und tatsächlichen UI-Aktionen; keine Produktionspartie überschrieben.

-390×844, normaler390er-Pool: Fragenphase zeigt direkten Button. Tatsächlicher Doppelklick wechselt unmittelbar ohne Dialog von der Weitsprung- zur Koffeinfrage; keine alte Aufdeckung. Gemeinsamer Aktionsfilter zusätzlich automatisiert gegen rasche Folgebefehle geprüft. Nach Aktivieren von Vietnamesisch und Hinweis1 kein direkter Skip und kein Menü-Skip. Meldedialog nennt die richtige Grenze. Reload→Startauswahl→Fortsetzen erhält dieselbe Koffeinfrage, H1 und Sprachwahl, weiterhin ohne Skip.
-320×568, isolierte tatsächliche Harfenfrage: Bild vollständig geladen (naturalWidth225, keine is-missing-Klasse). Beide Aktionen erreichbar, Skip44,40px hoch bei y462,41–506,80; documentElement.scrollWidth320/innerWidth320. Der Menü-Skip funktioniert in der Fragenphase ohne Dialog; bei absichtlich nur einer verfügbaren Frage folgt sicher „Keine Frage verfügbar“, ohne alte Hinweise/Antwort. Das lokal gerenderte Ein-Fragen-Fixture ist keine Änderung des Produktionspools.
-1280×720: Bildfrage mit primärer Aufdeckaktion und sekundärem Skip visuell geprüft und aufgenommen.
-390×844 mit200% Grundschrift: lange zweisprachige Bettwäschefrage vollständig scrollbar; Skip32px Text,66,80px hoch, nach Fokussieren erreichbar bei y613,62–680,41. documentElement.scrollWidth390/innerWidth390. Keine Garantie vollständiger Scrollfreiheit bei langen Texten. Temporäre Viewport-Overrides zurückgesetzt.

Echte Screenshots `frage-390.jpg`, `hinweis1-390.jpg`, `bildfrage-320.jpg`, `desktop-1280.jpg`, `grossschrift-390.jpg` dokumentieren die Umsetzung; generierte Konzeptbilder sind keine Prüfnachweise. Keine physische iPhone-/Safari-/Tastatur-/Haptik-/Gruppenabnahme behauptet. Nicht jede mögliche Schrift-/Geräte-/Latenzkombination getestet.

## Veröffentlichung, Rückkehr und Ablage

Sites25 erfolgreich (`succeeded`) unter derselben öffentlichen Testversion1.0. Quelle `3c53d590091f98ce87c24541ba97ddde68429366`, Version `appgprj_6b088e014a708191901daa5359dc984d~appgver_5edbd8f6eab881919b1b123da3014a32`, Deployment `appgdep_6b2e4f08db508191adb8676e00e39249`. Archiv102 Dateien/28.190.720 Bytes; SHA256 `9696784e629343fb8554590041d40caaaffb767d01a196f0046f8b769c08ea61`. Nativer vollständiger Beleg in `veroeffentlichung.json`. Site-ID/URL/öffentlicher Zugang/D1 bewahrt.

Technischer Rückkehrpunkt Sites24/Quellea4f3fb98a4111a1275e5abcac5966e55cc94f2d9 liest dieselben Speicherformate, besitzt aber alte großzügigere Skipregel und Bestätigung; fachlich kein identischer Rollback. Bei Bedarf vorwärts korrigieren oder Phasensperre beim UI-Rückbau erhalten. Bereits geöffnete alte Appseiten müssen neu geladen werden; keine rückwirkende Regeldurchsetzung in unverändert laufenden Alt-Clients zugesagt.

Nur zuständiges Vision Board https://app.notion.com/p/441f73ae951f81e09404da3c0eb22bf0 gepflegt; Change Log und Render unangetastet. GitHub-Commits mit [skip render]. HANDOVER/ZUSAMMENFASSUNG/README/AGENTS aktualisiert, `work/` erhalten. Keine automatische Vier-Wege-Synchronisierung behauptet.
