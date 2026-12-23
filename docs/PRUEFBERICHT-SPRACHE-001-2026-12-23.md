# Sprache 001 – Deutsch + Vietnamesisch im Offline-Modus

## Freigabe und Ergebnis

Der Nutzer hat Prompt Fassung1 ausdrücklich mit „freigegeben“ bestätigt. Alle290 aktiven Fragen sind vorab ins Vietnamesische übersetzt: Frage, H1, H2, Einheit, Antworterklärung und gegebenenfalls Kontext. Die zwölf ausgeschlossenen Fragen bleiben ausgeschlossen. Deutsche Fragen, Zahlenwerte, Revisionen, Quellen, Qualitäts-/Playteststatus und alle20 Bildzuordnungen sind unverändert.

Button „Tiếng Việt anzeigen“ unmittelbar an der Offline-Frage; aktiv „Tiếng Việt ausblenden“, Deutsch bleibt stehen und Vietnamesisch folgt pro Block darunter. Pro neuer Partie zunächst Deutsch, aktuelle Auswahl an eindeutige Partie-ID gebunden im selben Browserprofil erhalten. Keine Änderung des IndexedDB-Spielstandschemas. Anzeigepräferenzfehler werden als Sitzungsmodus behandelt, Spielaktionen scheitern daran nicht. Keine Cloudpräferenz oder sprachbezogene Telemetrie.

Übersetzungsdaten data/questions-vi.json enthalten jeID Quellrevision und Original-Feldsatz. Exakte Gleichheit von Frage/H1/H2/Einheit/Kontext/Erklärung/Bezugsdatum/Antwortwert ist Voraussetzung. Veraltete gespeicherte Fragen bleiben deutsch bedienbar, ein fehlender passender Übersetzungsstand wird sichtbar gemeldet. Hilfsmodul offline/bilingual.cjs bildet ausschließlich bereits freigegebene Inhalte ab. Keine zukünftigen Hinweise/Antworten in versteckten Anzeigeelementen. Die bestehenden Offline-Quelldaten sind technisch einsehbar; kein neuer Schutz gegen Quelltexteinsicht behauptet.

## Redaktionelle Übersetzungsprüfung

Alle290 deutschen/vietnamesischen Paare beim Erstellen gegengelesen: Antwortbezug und Zahlen, Groß-/Kleineinheiten (nghìn/Tausend, tỷ/Milliarde, nghìn tỷ/Billion), Zeitspanne versus Jahreszahl, brutto/netto, Maximal-/Mittelwerte, Negativtemperaturen, Modell-/Gebiets-/Datumsgrenzen und Hinweise einzeln/gemeinsam. Vollständige vietnamesische Diakritika in NFC. Kein Kulturbezug still durch einen anderen Fragegegenstand ersetzt, keine Antwortwerte umgerechnet.

99 Feldpaare mit unterschiedlicher Reihenfolge oder Schreibweise numerischer Literale geprüft: vor allem ausgeschriebene deutsche Monatsnamen werden Monatszahlen, ausgeschriebene Jahrzehnte werden numerische Jahrzehnte, Datumstrennzeichen ändern sich, gleiche Zahlen wechseln grammatische Reihenfolge; „mittlere Hälfte“ entspricht50Prozent. Keine ungeklärte numerische Abweichung festgestellt. SPO-0020 H2 nachgeschärft: „nhỉnh hơn bốn mươi“ vermeidet eine mögliche Lesart als41 statt „etwas über40“. Die deutschen Grenzen bleiben unverändert. Audit in docs/redaktion/sprache-001-2026-12-23/uebersetzungspruefung.json.

Diese Prüfung stammt vom erstellenden Assistenten. Keine unabhängige Muttersprachlerabnahme, reale Familien-/Gruppenrunde oder neue fachliche Quellen-Endfreigabe behauptet. Vorhandene Playtests pending bleiben erhalten.

## Technische Prüfungen

- scripts/check-bilingual.cjs: PASS290 eindeutige vollständige Einträge,1450 phasengeschützte Übersetzungsprojektionen einschließlich settled;2320 Fälle mit dem tatsächlichen HTML-Renderer (290×4Phasen×Deutsch/zweisprachig), zusätzlich Pause/Fold/optionale Antwort,20Bilder jeweils einmal. Test der Feld-/Revisionsalterung für jedes Quellfeld, Genauigkeit einschließlich dreiNachkommastellen, proPartie-Auswahl, Neuladen, neuerPartie und Fehlern des Präferenzspeichers. Kein echter DOM-Browserdurchlauf für alle2320Fälle behauptet: das sind Rendererprüfungen im Node-VM-Kontext.
- scripts/check-sync.cjs: bestehender302/290-Notion-/Spielpool- und Bildabgleich bestanden. Parser gezielt an den zusätzlichen Modul-/Datenabschnitt vor const main angepasst.
- scripts/check-question-update.cjs: bestehende290Ziehungen ohneWiederholung,1160geschützte deutsche Projektionen, Genauigkeit und Release-Sperren bestanden.
- scripts/check-question-pool.mjs: bestehende290Online-Ziehpositionen/1160Tischprojektionen bestanden.
- scripts/check-restoration.cjs:21Memory-Verträge bestanden; diese ersetzen keine echte IndexedDB-Abnahme.
- Bestehende61Online-/Bot-/Chip-/Tischtests bestanden, darin vorhandene400Engine-Simulationen und90Botturniere. Engine, Service, Bots und Online-Tischdateien bytegleich zum Ausgangscommit.
- Reproduzierbarer Worker-Build:12802609Bytes, gzip7393810Bytes,98Assetrouten. Neue statische Übersetzungsroute und eingebettete Daten. Kein externer Laufzeit-Übersetzungsdienst, keine zusätzlichen Übersetzungsaufrufe während des Spiels.

## Tatsächliche Browserprüfung

Lokale isolierte Fixtures aus aktueller Standalone, Originalfragen und denselben Übersetzungen. Eigener QA-Speichername, keine Produktionspartie angelegt.

- SPO-0020 bei390×844: Deutschvorgabe, Sprachknopf aktivieren, Frage/H1/H2/Lösung jeweils nur nach Freigabe. Gemeinsame numerische Lösung42,195 mit deutschen/vietnamesischen Einheiten und jeweils3Nachkommastellen. Tatsächlicher Reload→Startauswahl→Fortsetzen erhält H1 und Sprache. Erklärung geöffnet; Sprache ausblenden erhält Lösung und offenen Erklärungszustand, keine vi-Anzeigeelemente mehr. Fokus nach Sprachklick am Knopf erhalten.
- ENT-0008 bei320×568: documentElement.scrollWidth320/innerWidth320, ein vollständig geladenes Harfenbild (276×150, natürlicheBreite225), Sprachknopf44pxhoch, vietnamesischer Fragetext20px. Screenshot visuell auf Diakritika/Umbruch betrachtet. Desktop1280×720 ebenfalls Breite1280/einBild. Vertikales Scrollen bei zweisprachigem Text vorgesehen.
- Lange HUM-0013 bei390×844 mit200Prozent Schrift: vietnamesischer Fragetext40px, Sprachknopf108,39pxhoch mit Umbruch, Seitenbreite390ohne horizontalen Überlauf. Hauptaktion vorhanden/erreichbar. Pause blendet beide Sprachen vollständig aus, Fortsetzen erhält Sprache. Viewport zurückgesetzt.

Keine physische iPhone-/Safari-/Bildschirmtastatur-/Haptik-/Gruppenabnahme. Keine vollständige Nutzung ohne initiale Internetverbindung/PWA zugesagt; nach Laden benötigen Übersetzungen keine eigene Abfrage.

## Dokumentation und Veröffentlichung

Übersetzungen als acht zusätzliche Felder in denselben Notion-Fragedatensätzen, keine neue Fragenbank. Vor Schreiben alle290 deutschen Quellstände mit aktuellem Notion-Bestand verglichen: keine Differenz. Vollständige Rückleseprüfung und bestätigter Sites-Beleg werden nach Abschluss der Übernahme unten ergänzt.

Bestehende Site-ID appgprj_6b088e014a708191901daa5359dc984d und öffentliche Adresse https://crosspoke-test.do-peter.chatgpt.site bewahren. Rückkehrpunkt vor Sprache001: Sites21, Quelle35f94fbb6d3a5ea2ffecf6e21c41936261ff4f1c. Online-D1/Spielstände/Chipregeln erhalten, keine Schemaänderung. Render nicht aktiv aktualisieren; GitHub-Commits mit [skip render]. Notion-Change-Log unverändert, Verlauf ausschließlich in Vision Sprache001.


## Abschlussnachweis

Alle290 Übersetzungen in Notion gespeichert und2320 neue Feldwerte vollständig ohne Abweichung zurückgelesen. Aktueller302er-Snapshot docs/notion/rows.json. Deutsche Quell- und Statusfelder unverändert gegengeprüft, zwölf Ausschlüsse ohne Übersetzung.

Sites22 erfolgreich veröffentlicht (succeeded) auf https://crosspoke-test.do-peter.chatgpt.site . Quellef05d48dc621f49d16bad283dec59e4d505b5ca10, Version appgprj_6b088e014a708191901daa5359dc984d~appgver_ee3d4cbd061081918a5ce007caf6ecac, Deployment appgdep_6b2b9e220cf481918f9bbb03e50a6f95. Archiv101Dateien/25251840Bytes. Getesteter lokaler Worker bytegleich zur gesicherten Sites-Quelle. Vollständige Rücklese-/Veröffentlichungsbelege unter docs/redaktion/sprache-001-2026-12-23/veroeffentlichung.json.
