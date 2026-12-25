## Skip 001 umgesetzt und veröffentlicht · 25.12.2026

Fassung1 ausdrücklich mit „freigegeben“ bestätigt. Direkter Button „Frage überspringen“ unter der Aufdeckaktion und Menü-Skip nur vor Hinweis1. Sofortiger Wechsel ohne Dialog, ohne Aufdeckung; ab Hinweis1 auch intern gesperrt. Gleiche Runde/Blinds, alter Frageintrag fürPartie gesperrt, Kategorieauswahl erhalten. Gemeinsame450ms-Aktionssperre, CAS/idempotente Befehle und Modal-Kontextprüfung gegen doppelte/veraltete Aktionen. Meldung ersetzt nicht automatisch und umgeht die Sperre nicht. Kein neuer Speicher-/D1-/Online-/Bot-/Fragenwechsel.390Fragen/390VI/20Bilder und zwölf Ausschlüsse unverändert.

Öffentliche Testversion1.0 https://crosspoke-test.do-peter.chatgpt.site erfolgreich mitSites25 aktualisiert. Quelle3c53d590091f98ce87c24541ba97ddde68429366, Deployment appgdep_6b2e4f08db508191adb8676e00e39249, Statussucceeded. Vision https://app.notion.com/p/441f73ae951f81e09404da3c0eb22bf0 . Bericht docs/PRUEFBERICHT-SKIP-001-2026-12-25.md, echte Screenshots und Protokolle docs/pruefberichte/Skip-001/.19 neueMemory-/19 echteIndexedDB-Skipverträge,21Memory-/26 echte bestehende Speicherfälle,23Kategorienverträge, bestehendeFragen-/Sprachskripte/61Online-/Bot-/Chip-/Tischtests undBuild bestanden. Tatsächlicher Browser390×844,320×568,1280×720 und200%Schrift; keine physische Geräte-/Safari-/Gruppenabnahme.

Sites24 unterstützt gleiche Speicherformate, aber alte großzügigere Skipregel/Bestätigung; fachlich kein identischer Rollback. Bei Bedarf vorwärts korrigieren oder Phasensperre beim UI-Rückbau erhalten. Bereits geöffnete alte Appseiten neu laden. Change Log und Render unangetastet, work/ erhalten. Folgende Planungsstände sind historisch.

## Skip 001 – Prompt erstellt, Freigabe offen · 25.12.2026

Neuer Vision-Eintrag https://app.notion.com/p/441f73ae951f81e09404da3c0eb22bf0 (Short-Term/Spiel/Zu besprechen/Vorschlag). Vollständiger Umsetzungsprompt Fassung1: docs/konzept/Skip-001-Umsetzungsprompt.md. Verbindliche jüngste Nutzerentscheidung: unmittelbares Offline-Überspringen ohne Bestätigung nur vor Hinweis1; nach dessen Aufdeckung weder Button noch Menü oder Core-Skip zulässig. Rechte frühere Designvorschau mit Skip in der Hinweisphase ausdrücklich überholt. Kategoriegefilterter Ersatz ohne neue Aufdeckung, gleiche Runde/Blinds, Sperre für die Partie; Mehrfachklick-/Mehrtab-/Speicherfehler- und Wiederherstellungsverträge im Prompt. Meldedialog phasengerecht, keine Skip-Ausnahme nach Hinweis1. Online/Bots und Fragenbestand unverändert vorgesehen.

Konkrete Umsetzungsfreigabe offen; nur Planung/Dokumentation beauftragt. Keine Spielcode-/Daten-/Schemaänderung oder Veröffentlichung, daher keine neuen Spieltests. Bestehende öffentliche Testversion1.0 unverändert https://crosspoke-test.do-peter.chatgpt.site . Change Log und Render unangetastet, work/ erhalten. Vor Umsetzung Fassung1 ausdrücklich freigeben lassen.

## Kategorien 001 umgesetzt und veröffentlicht · 25.12.2026

Fassung1 ausdrücklich mit „leg los“ freigegeben. Neue Offline-Partien starten mit allen zehn Kategorien/390Fragen; „Auswahl anpassen“ öffnet den Dialog, Auswahl und Fragenzahl werden proPartie gehalten. Sechs Beispielkategorien ergeben236Fragen. Abbruch/Escape erhalten die letzte übernommene Auswahl, mindestens eine Kategorie bleibt aktiv. Alle regulären/Ersatz-/Wiederholungsziehungen respektieren den Filter. NeuePartie wieder alle Kategorien; bestehende Altpartien bleiben fortsetzbar. Online-/Bot-Pool,390Fragen/390VI-Fassungen/20Bilder und zwölf Ausschlüsse unverändert.

Neue Offline-Partien Zustandsschema2/game.categoryIds; alte schema1-Partien unverändert mit allen Kategorien. Echte Alt-App verweigert schema2, statt Filter zu verlieren. Keine IndexedDB-/D1-Migration. Sites23 ist kein kompatibler Rollback für neue schema2-Partien; Vorwärtskorrektur oder schema2-kompatibler Rückbau erforderlich.

Öffentliche Testversion1.0: https://crosspoke-test.do-peter.chatgpt.site . Sites24 succeeded, Quellea4f3fb98a4111a1275e5abcac5966e55cc94f2d9, Deployment appgdep_6b2e3c688afc8191bc91bca5e5a9a906. Bericht docs/PRUEFBERICHT-KATEGORIEN-001-2026-12-25.md, Belege und echte Screenshots docs/pruefberichte/Kategorien-001/. Vision https://app.notion.com/p/441f73ae951f81598a2dd58cd40cbd11 .23 neue Memory-/24 echte IndexedDB-Kategorienfälle,21Memory-/26 echte bestehende Speicherfälle, fünf bestehendeFragen-/Sprachskripte,61Online-/Bot-/Chip-/Tischtests undBuild bestanden. Tatsächlicher Browser320×568,390×844,1280×720 und200%Schrift; erkannte Zeilenhöhen-/Großschriftprobleme korrigiert und gezielt nachgeprüft. Keine physische Geräte-/Safari-/Gruppenabnahme. Change Log und Render unangetastet. Nachfolgende Planungsstände sind historisch.

## Kategorien 001 – Prompt erstellt, Freigabe offen · 25.12.2026

Nutzer hat die gezeigte Designrichtung positiv bestätigt und Prompt/Notion-Eintrag beauftragt. Vollständige Fassung1: docs/konzept/Kategorien-001-Umsetzungsprompt.md; Designvorschau docs/konzept/Kategorien-001/Designvorschau.png. Vision mit eingebettetem Bild: https://app.notion.com/p/441f73ae951f81598a2dd58cd40cbd11 (Short-Term/Zu besprechen/Vorschlag). Idee: neue Offline-Partie standardmäßig alle Kategorien; kompakte Zusammenfassung, Auswahldialog, mindestens eine Kategorie, aktuelle Fragenzahlen, Auswahl pro Partie. Beispiel6Kategorien/236Fragen. Filter bei allen Ziehpfaden, Erschöpfung innerhalb der Auswahl, Wiederherstellung und sicherer Umgang mit Alt-Clients im Prompt beschrieben; keine neue Kategoriengewichtung oder Schwierigkeitseinstellung. Geplantes Zustandsschema2 für neue Partien, Altstände schema1 weiter mit allen Kategorien; noch nicht implementiert.

Konkrete Promptfreigabe offen. Keine Spielcode-/Daten-/Schemaänderung oder Veröffentlichung; reine Planung, keine neuen Spieltests erforderlich. 390Fragen/20Bilder und bestehende öffentliche Testversion1.0 unverändert: https://crosspoke-test.do-peter.chatgpt.site . Change Log und Render unangetastet, work/ erhalten. Vor Umsetzung konkrete Fassung ausdrücklich freigeben lassen.

## Fragenausbau 002 übernommen und veröffentlicht · 24.12.2026

Ausdrückliche Nutzerfreigabe umgesetzt: 100 neue Fragen (zehn je Kategorie, 80 leicht / 20 mittelschwer) in derselben Notion-Fragenbank und Testversion 1.0. Jetzt 402 Notion-Einträge, davon 390 spielbar; zwölf ausgeschlossene IDs und ihre unfreigegebenen Ersatzfassungen bleiben ausgeschlossen. Alle bisherigen 290 deutschen Fragen und deren vietnamesische Fassungen unverändert. Alle 100 neuen Fragen zusätzlich auf Vietnamesisch im Offline-Modus. Kein neues Bildasset; 20 bestehende Zuordnungen erhalten.

Aktuelle öffentliche Testversion: https://crosspoke-test.do-peter.chatgpt.site . Sites23 erfolgreich veröffentlicht, Quelle98f4345cf2fb42ac26f2af3342d7dbc5710ca120, Deployment appgdep_6b2d46d76ef08191888379ff78332041. Sichtbare Version unverändert1.0, öffentlicher Zugang erhalten. Auswahlmanifest data/testfragen-update-002.json; aktueller Snapshot docs/notion/rows.json. Vision: https://app.notion.com/p/440f73ae951f81328e65d06c9c3202f3 . Notion Change Log und Render nicht aktualisiert.

2.900 neue Notion-Eigenschaftswerte vollständig ohne Abweichung zurückgelesen; alle302 alten Datensätze unverändert. Fünf bestehende Prüfscripte,61 bestehende Online-/Bot-/Chip-/Tischtests und Build bestanden. 390 eindeutige Offline-/Online-Ziehpositionen,1.560 phasengeschützte Ansichten,1.950 Sprachprojektionen,3.120 tatsächliche HTML-Rendererfälle sowie26 echte IndexedDB-Browserfälle geprüft. Neue Fragen lokal in320-/390-Pixel-Ansichten und am Desktop betrachtet, Aufdeckphasen/Einheit/Dezimalangabe/Sprachwahl/Reload/Fortsetzen kontrolliert. Einzelheiten und Grenzen: docs/PRUEFBERICHT-TESTFRAGEN-UPDATE-002-2026-12-24.md.

Neue Fragen bleiben source_checked, Hinweise passed, Playtest pending; releaseReady=false. Keine unabhängige Quellen-Endfreigabe, muttersprachliche Abnahme oder physische Geräte-/Gruppenabnahme behauptet. Schwierigkeit ist eine redaktionelle Einschätzung. Die folgenden datierten Abschnitte sind historische Ausgangsstände.

## Fragenausbau 002 – 100 Entwürfe · 24.12.2026

Zehn neue Fragen je Kategorie ausgearbeitet: insgesamt 80 leicht und 20 mittelschwer, keine neue anspruchsvolle Frage. Vollständige Fragen, H1/H2, Antworten, Einheiten, Erklärungen, Quellen, erster Schätzansatz, Hinweiseffekte und 58 Einzelstatus unter docs/redaktion/fragenausbau-100-2026-12-24/. Vier Bildempfehlungen, zwei optionale Karten, 94 ohne Bild; keine Assets erstellt. Letzte Quellenlücke A3264 durch direkten Original-PDF-Abruf und visuelle Prüfung geschlossen. 23 Rechenfälle, vier datierte Zeitzonendifferenzen sowie Dubletten-, ID- und Textlängenprüfung bestanden. Notion: 100 IDs und 600 Felder ohne Abweichung zurückgelesen; zwei Fettformatierungen automatisch normalisiert.

Vision: https://app.notion.com/p/440f73ae951f81328e65d06c9c3202f3 (Zu besprechen/Vorschlag). Nur Entwürfe; aktive Fragenbank weiterhin 302 Datensätze, 290 spielbare Fragen und zwölf Ausschlüsse. Nach späterer Freigabe und Übernahme aller 100 wären es 390 spielbare Fragen. Keine ausgeschlossenen Ersatzfragen wieder aufgenommen. Nutzerfreigabe, unabhängige Quellen-Endfreigabe, Playtest, echte Spielansicht und 100 vietnamesische Zusatzfassungen noch offen.

Keine Spielcode-, Daten-, Bot- oder UI-Änderung. Für reine Redaktion keine Spieltests oder Veröffentlichung nötig; bestehende öffentliche Testversion 1.0 unverändert: https://crosspoke-test.do-peter.chatgpt.site . Change Log und Render unverändert.

## Sprache001 veröffentlicht · 23.12.2026

Fassung1 ausdrücklich freigegeben, umgesetzt und auf derselben öffentlichen Testversion1.0 veröffentlicht: https://crosspoke-test.do-peter.chatgpt.site .290 vollständige vorab redaktionell geprüfte vietnamesische Übersetzungen zusätzlich zu Deutsch, proPartie-Anzeigeknopf, Reload/Fortsetzen/Pause erhalten. NeuePartie deutsch; passende Quellrevision und Original-Feldsatz erforderlich. Deutsche Werte/Phasen/Regeln,20Bilder und Online-/Bot-/D1 unverändert. Keine unabhängige Muttersprachler-/Gruppen-/physische Geräteabnahme.

Notion290Übersetzungen/2320Felder vollständig ohneAbweichung rückgelesen, deutscheQuellfelder unverändert,302Datensätze inklusive12Ausschlüsse.1450Projektions-/2320tatsächlicheHTML-Rendererfälle plusRandfälle, vier bestehendePrüfskripte,61Online-/Bot-/Chip-/Tischtests/Build bestanden. Tatsächlicher lokalerBrowser320/390/Desktop/200Prozent: Diakritika/Bild/Umbruch, Phasen, Reload undPause geprüft. Bericht docs/PRUEFBERICHT-SPRACHE-001-2026-12-23.md.

Sites22, Quellef05d48dc621f49d16bad283dec59e4d505b5ca10, Deployment appgdep_6b2b9e220cf481918f9bbb03e50a6f95 succeeded; Rückkehr21. Daten data/questions-vi.json, Helper offline/bilingual.cjs; nachÜbersetzungsänderung node scripts/sync-bilingual.cjs und node scripts/check-bilingual.cjs ausführen, bestehendePrüfungen erhalten. Vision https://app.notion.com/p/43ff73ae951f8100b7a9f8e99a1bc51f umgesetzt/bestätigt. ChangeLog/Render unverändert. Frühere offenePlanungsstände nachfolgend historisch.

## Sprache 001 – Prompt Fassung1 zur Freigabe · 23.12.2026

Nutzer hat Vietnamesisch ausdrücklich als gewünschte Zweitsprache bestätigt und Idee/konkreten Umsetzungsprompt beauftragt. Neue Vision https://app.notion.com/p/43ff73ae951f8100b7a9f8e99a1bc51f : Sprache001 – Deutsch+Vietnamesisch (Offline), Short-Term/Zu besprechen/Vorschlag. Vollständiger Prompt docs/konzept/Sprache-001-Umsetzungsprompt.md. Button an der Offline-Frage blendet Vietnamesisch zusätzlich unter Deutsch ein; für dieselbe Partie erhalten, neue Partie deutsch. Alle290 aktiven Fragen/Hinweise/Einheiten/Erklärungen/optionalen Kontexte, keine zwölf ausgeschlossenen Fragen. Numerische Werte/Phasen/Regeln erhalten, vorab geprüfte lokale Übersetzungsdatei mit Quellstandkontrolle und zusätzliche Felder in denselben Notion-Fragedatensätzen vorgesehen. Kein Online-/Bot-/Regelübersetzungsauftrag.

Idee gestartet, konkrete Promptfreigabe offen; noch keine Übersetzungen erstellt/übernommen, keine Spielcodeänderung oder Veröffentlichung. Bestehende öffentliche Testversion https://crosspoke-test.do-peter.chatgpt.site mit290 Fragen/20Bildern unverändert. Change Log und Render unverändert. Reine Dokumentation, keine Spieltests erforderlich.

## Testfragen-Update 001 veröffentlicht · 22.12.2026

Bestehende öffentliche Testversion1.0 unter https://crosspoke-test.do-peter.chatgpt.site erfolgreich mit290 Fragen aktualisiert (186 unverändert+104neu). Auf ausdrücklichen Nutzerwunsch zehn Problemfälle und ihre Ersatzfassungen ausgeschlossen; zusammen mit zwei alten Zurückstellungen zwölf ausgeschlossene IDs von302 Notion-Einträgen. Notion-Entscheidung an zehn Seiten dokumentiert. Auswahlmanifest data/testfragen-update-001.json, alter186er-Bestand und Veröffentlichungsevidenz docs/redaktion/testfragen-update-001-2026-12-22/, aktueller Snapshot docs/notion/rows.json.

Einheiten/Präzision getrennt, drei Nachkommastellen offline unterstützt,20 vorhandene Bilder und Regeln/Engine/Bots/Server/D1 erhalten. Alle bestehenden61Online-/Bot-/Chip-/Tischtests,21Memory-Wiederherstellungsverträge und drei bestehende Prüfscripte bestanden; zusätzliche290Online-Ziehpositionen und1160Tischprojektionen geprüft. Echter lokaler Browser:290er-Startanzeige/Reload-Fortsetzen, neueMarathonfrage im390×844-Format durch allePhasen samt42,195/Erklärung. Keine neue physische Geräte-/Gruppen-/Produktionsspielrunde, Playtests pending/releaseReady=false.

Sites21, Quelle35f94fbb6d3a5ea2ffecf6e21c41936261ff4f1c, Deployment appgdep_6b2ad34daedc8191840a4250646c71e1 succeeded. VorherigeSites20 als botkompatibler Rückkehrpunkt. Bericht docs/PRUEFBERICHT-TESTFRAGEN-UPDATE-001-2026-12-22.md. Vision https://app.notion.com/p/429f73ae951f81399438d7030e6e9976 aktuell, Change Log/Render unverändert. Frühere186/188-Angaben nachfolgend historisch.

## Fragenausbau auf 300 Kandidaten · 08.12.2026

114 neue Fragen auf ausdrücklichen Nutzerauftrag direkt in der bestehenden Notion-Datenbank angelegt. Jetzt 302 eindeutige Datensätze: 300 Kandidaten plus zwei alte Zurückstellungen; 30 Kandidaten je Kategorie. Neue Fragen: 104 source_checked, zehn draft/needs_revision, alle Playtests pending, keine neue Frage approved. Fünf redaktionelle Prüfperspektiven und Q01–Q58 je Frage dokumentiert; 114 Datensätze/2394 Feldwerte abschließend ohne Abweichung rückgelesen. Kein unabhängiger Quellen-Endprüfer, Gruppen-/Geräteplaytest oder neues Bildasset behauptet.

Vollständige lokale Redaktion, Quellenzuordnung, Rücklesesnapshot und zehn Vorher-/Nachher-Vorschläge: docs/redaktion/fragenausbau-300-2026-12-08/. Vision https://app.notion.com/p/429f73ae951f81399438d7030e6e9976 aktualisiert; bestehende Fragenbank https://app.notion.com/p/424f73ae951f81efab83fcc7c8c0df38 . Gegenfassungen stehen in denselben Frage-Seiten, noch nicht als fachlich freigegebene Frageeigenschaften übernommen. Notion Change Log unverändert.

Aktive Spieldateien, questions-v0.9.json, 188er technischer Notion-Release-Snapshot und bestehende Site bleiben beim veröffentlichten Stand mit 186 Testfragen. Das neue Redaktionsexportformat ist kein aktiver Spielpool. Spätere technische Übernahme einschließlich Präzisionsdaten, Darstellung und Regression erst im vereinbarten Ablauf. Drei Bilder empfohlen, zwei optional, noch nicht erstellt. Öffentliche Testversion unverändert: https://crosspoke-test.do-peter.chatgpt.site . Kein Render-Update.

## Bot Game 002 E1 abgeschlossen · 04.12.2026

E1 Fassung2 ausdrücklich freigegeben, umgesetzt und auf https://crosspoke-test.do-peter.chatgpt.site veröffentlicht (intern Sites-Version20, sichtbar Testversion1.0). Beide Header-Symbole gold/rahmenlos mit44×44px Klickfläche; manueller Vergrößern-Modus entfernt, automatische Platzanpassung erhalten. Frageinhalt erhält zusätzliche49px, getrennte Scrollpositionen pro öffentlicher Inhaltsseite, neuer Inhalt startet oben, Verlauf bei weiterem Inhalt und adaptive vollständige Bilder; Einheit kurz „in …“. 61/61Tests/Prüfskripte/Build bestanden. Lokale2/4/8-Spielerfixtures und bestehender echter SQLite-Raum mit40Felder-Schätzung/Menu/Haus/Fortsetzen geprüft. Keine physische Geräte-/Tastaturabnahme oder neue Produktionsspielrunde. Bericht docs/PRUEFBERICHT-BOT-GAME-002-E1-2026-12-04.md. Vision https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708 aktualisiert; Change Log/Render unverändert.

## Bot Game 002 abgeschlossen · 04.12.2026

Fassung 1 ausdrücklich freigegeben, umgesetzt, geprüft und auf https://crosspoke-test.do-peter.chatgpt.site veröffentlicht (intern Sites-Version 19, sichtbare Testversion 1.0). Haus/Drei-Punkte-Menü oben, kompakter eigener Bereich und Chipsymbol; redundante Status-/Hilfs-/Wartekarten entfernt. Frage mindestens 120px, gemessener platzabhängiger Fallback; eindeutige mobile Botnamen/Status, genaue Beträge. Bei 390×680 Vorher 6px Frage/320px Dock, Nachher 131px/179px. 59/59 Tests und bestehende Prüfskripte/Build bestanden; reale lokale 7-Botpartie mit Menü, Pause/Fortsetzen und Reload geprüft. Bericht docs/PRUEFBERICHT-BOT-GAME-002-2026-12-04.md. Keine physische Handy-/Tastaturabnahme. Vision https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708 umgesetzt/bestätigt. Change Log wird ab jetzt ausschließlich vom Nutzer gepflegt und blieb unangetastet; Render unverändert.

## Bot Game 001 abgeschlossen · 03.12.2026

Fassung 1 ausdrücklich freigegeben, umgesetzt, geprüft und auf https://crosspoke-test.do-peter.chatgpt.site veröffentlicht (gleiche Testversion 1.0, intern Sites-Version 18). Einstieg „Mit Bots testen“: ein Mensch plus 1–7 Testbots, voreingestellt 3/Quick. Generische Schätzheuristiken ohne verborgene Lösung oder fremde Schätzungen; einfache Risikostile, serverseitig maximal eine Botaktion pro authentifiziertem Poll, CAS und persistierter Seed/Counter. Pause, Reload, nächste Runde und Beobachten nach eigenem Ausscheiden geprüft. Fortschritt benötigt geöffnete Seite; keine externe KI.

58/58 Tests einschließlich 90 vollständiger Botturniere bestanden; bestehende 400 Engine-Simulationen separat, drei Prüfskripte/Build/Diffprüfung bestanden. Tatsächlicher Browserablauf gegen 1/7 Bots sowie Zweimenschenregression, mobile Browseransicht und Desktop; Live-3-Botraum nach Reload erhalten und pausiert. Keine physische Geräte-/Tastatur-/Haptik-/Balancingabnahme. Bericht docs/PRUEFBERICHT-BOT-GAME-001-2026-12-03.md. Vision https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221 umgesetzt/bestätigt; Change Log https://app.notion.com/p/42bf73ae951f814facccc62bcf274b8d . Render unverändert. Frühere offene Planungsangaben sind Historie.

## Bot Game 001 – eigene Benennung · 03.12.2026

Auf Nutzerwunsch heißt der bereits angelegte Bot-Vision-Eintrag jetzt Bot Game 001: https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221 . Idee und vollständiger Prompt dort erhalten, weiterhin Vorschlag/Zu besprechen ohne Umsetzungsfreigabe. Frühere Bezeichnung Gameplay003 und entsprechende lokale Dateinamen sind Historie; bestehende Prompt-/Snapshotdateien inhaltlich aktualisiert. Keine Spielcode-/Sites-/Renderänderung.

## Gameplay 003 – Solo-Testbots zur Freigabe · 03.12.2026

Nutzer möchte allein gegen Bots testen. Vision https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221 neu angelegt, Nummer003 zuvor frei. Vollständiger Prompt Fassung1: docs/konzept/Gameplay-003-Testbots-Umsetzungsprompt.md. Vorschlag: eigener Solo-Testmodus im bestehenden Online-System,1Mensch+1–7 Testbots, Default3/Quick; generische sichtbare Schätzheuristiken ohne verborgene Lösung/fremde Schätzwerte, einfache Risikostile, serverseitig kontrollierte Einzelaktionen beim authentifizierten Poll, CAS/Replay/Reload/Pause und Hoststeuerung erhalten. Keine externe KI, keine gemischten Mehrmenschen-Boträume. Konkrete Informations-/Kompatibilitäts-/Prüf- und Veröffentlichungsgrenzen im Prompt. Status Zu besprechen/Vorschlag, Promptfreigabe offen. Keine Spielcodeänderung, Spieltests oder Veröffentlichung; bestehende öffentliche URL https://crosspoke-test.do-peter.chatgpt.site unverändert. Render unverändert.

## Spieltisch 002 abgeschlossen · 03.12.2026

Fassung1 ausdrücklich freigegeben, umgesetzt, geprüft und unter https://crosspoke-test.do-peter.chatgpt.site veröffentlicht. Mobiler Sitzring3oben/2links/2rechts/eigener Platzunten; kompakte Felder, exakte Einsätze, untere Bedienleiste, ausklappbares Erhöhen, Leseansicht und Fallback. Runde statt Hand, Sitzfolge/D-SB-BB erhalten. Keine Engine-/Service-/Regel-/Offlineänderung.

48/48 Tests, bestehende drei Prüfskripte/Build bestanden; responsive Fixtures und echte lokale Zweiclient-Partie mit privater Schätzung, Raise/Call, Reload, Pause/Resume undAll-in bisAuszahlung2.000 geprüft. Livebestandsitz erhalten. Keine physische Geräte-/Bildschirmtastatur-/Gruppen-/Haptik-/Lastabnahme. Bericht docs/PRUEFBERICHT-SPIELTISCH-002-2026-12-03.md.

Final Sites-Version17, Quelle6109e93aeaec2b5b35595c64a8dfc24b7dba9f7b, Deployment appgdep_6b115a9c7abc81918729d72c7ae408eb succeeded. Notion https://app.notion.com/p/42bf73ae951f81c4af08e22c121832a5 bestätigt/umgesetzt, ChangeLog https://app.notion.com/p/42bf73ae951f818abe6ff16563329a17 . Render unverändert. Frühere offene Planungsangaben sind Historie.

## Spieltisch 002 – Prompt Fassung1 zur Freigabe · 03.12.2026

Vision https://app.notion.com/p/42bf73ae951f81c4af08e22c121832a5 mit allen Handyideen und vollständigem Prompt ergänzt.3oben/2links/2rechts/eigener Platz unten; feste Sitzfolge/D-SB-BB; Runde statt Hand; kompakte Felder, Einsätze nach innen, reservierte Aktionsleiste, ausklappbares Erhöhen, lokale Leseansicht und barrierearmer Fallback. Definition docs/konzept/Spieltisch-002-Umsetzungsprompt.md, Notion-Snapshot docs/notion/Spieltisch-002-aktuell.md. Status Zu besprechen/Vorschlag, konkrete Promptfreigabe offen. Keine Spielcodeänderung, Spieltests oder Veröffentlichung. Öffentliche Testversion https://crosspoke-test.do-peter.chatgpt.site unverändert, Render unverändert.

## Gameplay 002 – Ergänzung E1 abgeschlossen · 02.12.2026

E1 ausdrücklich freigegeben, umgesetzt, geprüft und auf derselben öffentlichen Testversion1.0 veröffentlicht: https://crosspoke-test.do-peter.chatgpt.site . Werte25grün/100schwarz/200blau/500violett; nominaler Startmix vor Blinds Quick8/4/2/0, Standard8/4/2/2, Deep8/4/2/6. Vorräte exakt aus Basismix, Einsätze kompakt; kein persistiertes Inventar. Regeln/Startwerte/Engine/Service/Offline und Legacy-Beträge unverändert.

44/44 Tests, bestehende drei Prüfskripte und Build bestanden; responsive Fixtures und echte lokale Zweiclient-Quick-Partie mit Startblinds, Chipknopf/Call und Reload geprüft. Live bestehende Partie nach Reload erhalten. Keine echte Geräte-/Gruppen-/Haptik-/Lastabnahme. Bericht docs/PRUEFBERICHT-GAMEPLAY-002-E1-2026-12-02.md.

Sites-Version15, Quelle1be308f21b17c8dc1f8ef72669fd68e4e663f8d4, Deployment appgdep_6b1018ff78bc81919257aeb32644d061 succeeded. Vision https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 bestätigt/umgesetzt; Change Log https://app.notion.com/p/42af73ae951f81a0bae6d50d4b61db9f . Render unverändert. Frühere offene E1-Freigaben unten sind Historie.

## Gameplay 002 – Ergänzung E1 zur Freigabe · 02.12.2026

Nutzer beauftragt Aufnahme und ergänzenden Prompt, keine Umsetzung. E1 in https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 und docs/konzept/Gameplay-002-Ergaenzung-E1.md: Werte25grün/100schwarz/200blau/500violett, kein50er/1.000er, StartmixQuick8/4/2/0,Standard8/4/2/2,Deep8/4/2/6 vor Blinds. Rein deterministische virtuelle Vorratsmischung ab Basismix, automatische Wechselzerlegung, kompakte Einsätze. Regeln/ChipUnit/Startwerte und laufende Partien bleiben unverändert. Kein Codeupdate, keine Tests/Veröffentlichung. Fassung1 bleibt veröffentlicht; Status Teilweise umgesetzt/Vorschlag bezieht sich auf offene E1-Freigabe. Render unverändert.

## Gameplay 002 – freigegeben, umgesetzt und veröffentlicht · 02.12.2026

Nutzer hat Fassung1 ausdrücklich mit „Freigegeben“ bestätigt. Neue Online-Räume Einheit25;25grün/100schwarz/500violett/1.000gelb, automatische Stückelung, farbige Vorräte/Einsätze, Regler/Zahlenfeld/Chipknöpfe. Server validiert Stückelung und verteilt Pots/Restchips in kleinster Einheit. Bestehende Räume ohne Merkmale bleiben Legacy1 samt alten Lobbys/Revanchen; keine Rundung/Migration. Mobile Kompaktansicht mit vollständigen Details.

39 Tests einschließlich400 vollständiger generierter Turniere (200je Einheit), echte SQLite-Neuöffnung von25er-/263er-Legacy-Raum, bestehende drei Prüfskripte und Build bestanden. Browser-Fixtures2/4/8 bei Desktop/Handy,320px,Querformat,200%-Schrift; echte lokale Zweiclient-Partie mit Chipwahl/Pause/Reload/All-in und4.000er-Gleichstand zu2.000/2.000. Live bestehende Legacy-Partie und öffentliche loginfreie HTTP200-Aufrufe bestätigt. Keine neue echte Geräte-/Gruppen-/Haptik-/Lastabnahme.

Sites succeeded: https://crosspoke-test.do-peter.chatgpt.site . SichtbarTestversion1.0, öffentlich. Quelle b0c2b094a506bff27cc23e6bde87894a057e033c, Deployment appgdep_6b100d6c88e88191be85531756c4dc34. Dieser Regeln1+2-kompatible Stand ist Mindest-Rückkehrstand; alteVersion13 nicht unverändert nach25er-Räumen deployen. Bericht docs/PRUEFBERICHT-GAMEPLAY-002-2026-12-02.md. Notion Vision https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 bestätigt/umgesetzt; Change Log https://app.notion.com/p/42af73ae951f81489a92cb9b65f2a519 . Code/Hosting/Fragen sauber abgegrenzt, Render unverändert. Frühere ausstehende Freigaben sind Historie.

## Gameplay 002 – Prompt Fassung 1 zur Freigabe · 02.12.2026

Vollständiger Prompt unter Definition/Prompt in https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 und docs/konzept/Gameplay-002-Umsetzungsprompt.md. Neue Nutzeranforderung: unterschiedliche pokerorientierte Farben je Chipwert. Konkrete Freigabevorschläge:25 grün/100 schwarz/500 violett/1.000 gelb; neue Räume kleinste Einheit25 einschließlich Potteilung; vorhandene Räume bleiben Legacy1; virtuelle automatische Stückelung statt endlichem Inventar; Regler/Zahlenfeld/Chipknöpfe und sichtbare Einsatz-/Vorratsgruppen. Referenzen BetMGM/TDA geprüft, Farbschema keine universelle Norm, keine neue audiovisuelle/physische Beobachtung. Prüf-/Kompatibilitäts-/Rollback-/Veröffentlichungsplan enthalten. Status Zu besprechen/Vorschlag, noch KEINE Umsetzungsfreigabe. Nur Dokumentation, keine Spieltests/Code-/Sites-/Renderänderung. Öffentlicher Testlink unverändert.

## Gameplay 002 – Chipidee separat geführt · 02.12.2026

Nummern im Vision Board geprüft: Gameplay 001 war belegt, Gameplay 002 frei. Auf Nutzerkorrektur Chipstückelung und sichtbare Einsatzstapel als eigenen Eintrag Gameplay 002 angelegt: https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 . Den zuvor eingefügten Ideenabschnitt aus Gameplay 001 entfernt, dessen ursprüngliche Inhalte/Status erhalten. Gameplay 002: Short-Term / Zu besprechen / Nur Konzept. Lokal docs/konzept/Gameplay-002-Chipmechanik-Idee.md. Keine Umsetzung, Tests oder Veröffentlichung; Code/Sites/Render unverändert.

## Neue Gameplay-001-Idee: Chipstückelung · 02.12.2026

Im bestehenden Vision-Board-Eintrag https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11 offene Idee zu festen Chipwerten/Setzschritten und sichtbaren Einsatzstapeln ergänzt. Aktuell bereits Mindest-Raise und Stackgrenzen, aber Einer-Schritte. Beispielstückelung 25/100/500/1.000 nur Vorschlag; Auswirkungen auf geteilte Pots, Restchips, All-in und laufende Partien vor Prompt klären. Keine neue Regel-/Umsetzungsfreigabe. Lokal docs/konzept/Gameplay-001-Chipmechanik-Idee.md; Code/Sites/Render unverändert. Keine Spieltests für Dokumentation.

## Öffentlicher Zugang seit 02.12.2026

Auf ausdrücklichen Nutzerwunsch Crosspoke wie Stichwerk ohne ChatGPT-Anmeldung erreichbar geschaltet: Sites access_mode public, Revision 2, bestätigt 02.12.2026 08:40:43 UTC. Alle mit dem Link dürfen spielen, keine Bearbeitungsrechte erweitert. https://crosspoke-test.do-peter.chatgpt.site . Anonyme HTTP-Aufrufe ohne Cookies von Startseite und /online?new=1 nach kurzer Übernahmezeit HTTP 200 mit jeweiligem Spielclient. Vorherige Erwähnungen eingeschränkten Zugangs sind Historie.

Reine Hosting-Zugangseinstellung, keine Codeänderung, kein neues Deployment und keine neue sichtbare Version. Persönliche Raum-Sitzkennung und private Schätzungen unverändert. Notion-Nachtrag im Change Log https://app.notion.com/p/42af73ae951f81519721c39470da7514 . Render unverändert. Diesen öffentlichen Zugang bei zukünftigen Veröffentlichungen erhalten.

## Spieltisch 001 – umgesetzt und veröffentlicht · 02.12.2026

Fassung 1 ausdrücklich mit „Freigegeben“ bestätigt. Online-Spieltisch mit stabilen ringsum angeordneten Desktop-Sitzen, kompaktem mobilem Gegnerraster, zentralem Pot/Inhaltsreiter, D/SB/BB-Chips und goldenem umlaufendem Zugrahmen umgesetzt. Persönliche Auswahl bleibt über Polls/eigene Aktionen; neue Inhalte wählen neueste Seite. Einheit und nötige Genauigkeit immer sichtbar. Eigene Schätzung/Setzaktionen unten; weitere Aktionen aufklappbar, Fehler sichtbar.

Drei bestehende Prüfskripte, 28 Online-/Clienttests und Build bestanden. Browser-Fixtures 2/4/8 bei Desktop/Handy sowie 320 px, Querformat und 200%-Schrift; echte lokale Zweiclient-Partie mit Pause, Check/Call/Raise/All-in bis 4.000-Chip-Auszahlung. Verbindungsabbruch und Rückkehr erhalten Tisch/Entwurf. Live über normale bestehende Anmeldung neue Ansicht und erhaltene vorige Partie bestätigt. Kein neuer kompletter Live-Mehrclientdurchlauf und keine echte iPhone-/Safari-/Gruppen-/Haptik-/Lastabnahme.

Sites erfolgreich: https://crosspoke-test.do-peter.chatgpt.site . Sichtbar weiter Testversion 1.0; Zugang und Partien erhalten. Quelle 08b5cf88c15ee616288cd7e772f48709433e51a9; Deployment appgdep_6b0fcf1b02c48191a068c3bfbc5966ed. Vollständiger Bericht docs/PRUEFBERICHT-SPIELTISCH-001-2026-12-02.md. Notion Vision bestätigt/umgesetzt https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089 ; Change Log https://app.notion.com/p/42af73ae951f81519721c39470da7514 .

Fragen/Offline-/Startseite/Engine/Server/Auth/Schema unverändert; Render unverändert. Frühere Gameplay-Betriebsgrenzen (unabhängiger Löschzeitplan, reale Geräte/Gruppe, Last/Kosten) bleiben offen. Nachfolgende ausstehende Freigaben sind historische Planungsstände.

## Spieltisch 001 – Idee und Prompt Fassung 1 · 02.12.2026

Besprochene Idee auf Nutzerauftrag in https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089 hinterlegt. Online-Spieltisch: Desktop ringsum, eigener Platz unten; Smartphone platzsparend mit voller Inhaltsbreite. Pro Phase aktueller zentraler Inhalt, persönliche Rückblätterfunktion ohne Serveraktion; Einheit/Genauigkeit dauerhaft. Pot zentral, Rundeneinsätze am Sitz, D/SB/BB nach Serverpositionen, goldener umlaufender Zugrahmen mit Text/Reduced Motion.

Konkreter vollständiger Prompt unter Definition/Prompt und docs/konzept/Spieltisch-001-Umsetzungsprompt.md ausgearbeitet, noch NICHT freigegeben. Neue mobile Konkretisierung im Prompt als Vorschlag: obere Gegnerplätze maximal vier Spalten bei 390 px, drei bei 320 px; bei großer Schrift weniger. Existierende Positions-/Inhaltsdaten ausreichend. Stichwerks lokale SVG-Ringlogik gelesen (3 s linear, Zeitbasis erhalten), keine neue Live-/Gerätebeobachtung. Quellcodebeobachtung und Gestaltungsvorschlag getrennt.

Nur Dokumentation; Online-/Offline-Code, Daten, Assets und Sites unverändert. Keine Spieltests oder Veröffentlichung für diesen Schritt. Erst ausdrückliche Freigabe dieser Fassung erlaubt Umsetzung. Render unverändert. Testlink: https://crosspoke-test.do-peter.chatgpt.site .

## Live-Mehrclientprüfung abgeschlossen · 01.12.2026

Nach ausdrücklicher Nutzerzustimmung normale ChatGPT-Anmeldung im zweiten Browser bestätigt. Zwei unabhängige Browser auf veröffentlichter Site: Einladung, private Schätzungen 2737/0 zur Golden Gate Bridge, Pause, Reload, gemeinsame Fortsetzung, All-in und einmaliger Hauptpot 2.000 Chips an Test Anna bis Turniersieg bestanden. Stale-Fortsetzen korrekt abgewiesen, nach Laden des aktuellen Stands angenommen. Kein Bypass-Token verwendet. Der zuvor offene zweite Live-Anmeldeschritt ist erledigt. Screenshotbelege im outputs-Ordner. Noch offen: reale Geräte-/Gruppen- und größere Last-/Kostenabnahme sowie unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist und Bereinigung bei API-Zugriffen implementiert; kein bestätigter Cron-Auslöser.

## Gameplay 001 – Online-Teststand veröffentlicht, Restabnahmen offen · 01.12.2026

Prompt Fassung 1 ausdrücklich freigegeben. Vollständige Online-Domain, D1-Raumdienst, private Schätzungen, digitale Pokeraktionen/Pots und Online-Oberfläche unter online/ implementiert. Startauswahl Offline/Online getrennt, Fortsetzen nur bei vorhandener Partie. 21 Online-Tests einschließlich 200 generierter kompletter Partien, SQLite-Integration und bestehende Offline-Prüfungen bestanden. Zwei getrennte Browser lokal bis Turniersieg; live Raum erstellen, Bereitschaft, Polling und Reload erfolgreich. Zusätzliche zweite Live-Anmeldung wartet auf ausdrückliche Zustimmung zur normalen ChatGPT-Profilweitergabe. Keine Bypass-Tokens verwendet.

Sites succeeded: https://crosspoke-test.do-peter.chatgpt.site . Quelle b2b227d3be1bf77c1326b41394eacd59cd8a873e; Deployment appgdep_6b0ee29b25dc8191b16b1bb874f2e04d. Sichtbare Version 1.0 / Zugang erhalten. D1-Migration bestätigt, Workergröße gzip ca. 6,94 MB. Reproduzierbar node online/build.mjs; Ausgabe online/artifact/. site/.openai/hosting.json jetzt d1:DB. Alle 186 Fragen und 20 Bilder erhalten. Render unverändert.

Offen: zweite Live-Anmeldung, echte Geräte-/Gruppenabnahme, breitere Last-/Kostenprüfung und unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist, physische Bereinigung bei API-Zugriffen; Cron-Auslöser nicht bestätigt. Vollständiger Bericht docs/PRUEFBERICHT-GAMEPLAY-001-2026-12-01.md und Betrieb/Rückkehr in online/README.md. Kein fertiger Release behaupten. Frühere Konzept-/Freigabeaussagen unten sind Historie.

## Gameplay 001 – Umsetzungsprompt Fassung 1 zur Freigabe · 01.12.2026

Nutzer hat Umsetzung angefordert. Nach Projektregel Prüfung → vollständiger konkreter Prompt → ausdrückliche Fassungfreigabe liegt jetzt der Prompt vor: docs/konzept/Gameplay-001-Umsetzungsprompt.md und Definition/Prompt in https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11 . Status Zu besprechen / Vorschlag; konkrete Fassung noch nicht freigegeben. Keine Code-/Server-/Sites-Änderung. Enthält neue Startauswahl, echte Online-Partien, digitale Setz-/Potengine, private Schätzungen, Sitzrückkehr, Prüfplan und Veröffentlichungsablauf. Konkrete Detailvorschläge: ohne Zugtimer, Moving-Button-Hausregel, sieben Tage Ablauf. Worker-/D1-Verfügbarkeit vor Infrastrukturänderung zu prüfen, keine Zusage bestehender Bindings. Keine Tests für reine Dokumentation. Aktuelle Testseite https://crosspoke-test.do-peter.chatgpt.site . Render unverändert.

## Gameplay 001 – Online-Idee aufgenommen · 01.12.2026

Neue Vision-Board-Karte: https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11?pvs=204 . Zugweises Online-Poker mit privaten Schätzungen, separaten Offline-/Online-Einstiegen und Fortsetzen nur bei tatsächlich vorhandener Partie (sonst ausblenden). Untere Aktionsfläche, Betragsregler und All-in-Anzeige als Nutzeridee aufgenommen. Mitgehen vs. Check/Fold und Gesamtbetrag/Nachzahlung fachlich präzisiert; Layout und technische Detailregeln noch auszuarbeiten. Bestehendes Online-Gesamtkonzept verlinkt, ältere abweichende Menüvorschläge durch neue Nutzeranforderung ersetzt.

Nur Dokumentationsauftrag, keine Code-/Startseiten-/Server-/Sites-Änderung. Status Zu besprechen / Nur Konzept. Vollständigen Umsetzungsprompt erst nach Ausarbeitung erstellen und ausdrücklich freigeben lassen. Aktuelle Testseite weiter https://crosspoke-test.do-peter.chatgpt.site . Render unverändert. Lokale Idee: docs/konzept/Gameplay-001.md.

## Interface 002 – umgesetzt und veröffentlicht · 01.12.2026

Vorliegender Prompt ausdrücklich durch Nutzer mit „Ja, Prompt freigeben und umsetzen“ freigegeben. Home mit Stichwerk-Palette, Georgia-Schriftzug, Goldknopf und plastischer Druckrückmeldung umgesetzt. Neues Spiel/Fortsetzen/Regeln erhalten, CSS durch home-screen begrenzt, einzelner optionaler 10-ms-Touchimpuls mit Fehler-/Reduced-Motion-Schutz. Spiel-/Speicherkern bytegleich; 186 Fragen und 20 Bilder unverändert.

Bestehende drei Prüfskripte bestanden (744 Phasenprojektionen, 21 Speicherverträge). Browser: 390×844, 1280×720, 320×568, 844×390; H1 nach Reload/abgebrochenem Neustart sowie Pause erhalten, Tastaturfokus/Regeln geprüft. 200%-Schriftüberlauf behoben und nachgeprüft. Isolierte QA-Fixtures für Bewegung/Speicher-/Vollbildfehler, 11 simulierte Feedbackzweige. Keine reale iPhone-/Safari-/Vibrationsprüfung, kein neuer Gruppen-Playtest. Vollständiger Bericht: docs/PRUEFBERICHT-INTERFACE-002-2026-12-01.md. Optische Bewertung durch Nutzer offen.

Sites succeeded: https://crosspoke-test.do-peter.chatgpt.site . Sichtbar weiter Testversion 1.0, Zugang erhalten. Sites-Quelle 8dfd8776035024653a504e0898bf1339bba21175; Deployment appgdep_6b0ed6540eb481919f11558b3bdac2f4. Alle 96 statischen Dateien vor Paketierung bytegleich mit aktivem Mac-Stand. Saubere neue Sites-Synchronisationskopie unter /private/tmp/crosspoke-interface002-site/.sites-checkout verwendet, alte site/.git-Arbeitskopie wegen vorhandener Differenzen nicht zurückgesetzt. Aktive Mac-Kopie bleibt unverändert derselbe Projektordner. Render und Stichwerk unverändert.

Notion: Interface 002 bestätigt/umgesetzt; neuer Change-Log-Abschluss https://app.notion.com/p/429f73ae951f813590d7e478cb4f06c3 . Update 001 bleibt vorige Bestandsaufnahme. Nachfolgende ausstehende Freigaben sind historische Planungsstände.

## Update 001 – Einzelbelege als Unterseiten · 01.12.2026

Auf ausdrücklichen Nutzerwunsch alle bisherigen Change-Log-Seiten tatsächlich unter Update 001 verschoben. Fünf waren bei Arbeitsbeginn bereits dort; die übrigen acht nun ebenfalls. Verifiziert: 13 bisherige Einzelbelege plus vorhandene Unterseite Launch innerhalb Update 001; in der Change-Log-Datenquelle verbleibt nur Update 001. Die frühere reine Relation-/Filterbündelung ist damit ersetzt. Bestehende Nutzerbearbeitung der Update-Seite erhalten. Datenbankeigenschaften vor dem Verschieben sind im vorherigen Migrationsnachweis gesichert. Spiel/Sites unverändert, Interface 002 weiter nicht zur Umsetzung freigegeben.

## Update 001 und Interface 002 · 01.12.2026

Auf Nutzerwunsch aktuelle Designaufgabe von Interface 001 auf Interface 002 umbenannt; gleiche Notion-Karte, Prompt inhaltlich unverändert, Umsetzung weiterhin nicht freigegeben. Bisherige 13 Abschlussnachweise in Update 001 gebündelt: https://app.notion.com/p/429f73ae951f81f1a431e62d507c9f6b . Originalseiten/Eigenschaften erhalten, über Einzelbeleg und Update zugeordnet. Neue Hauptansicht ist ein Board mit Update-Karten nach Status, keine Tabelle. Bisherige Tabelle als Originalbelege innerhalb Update 001 erhalten. Stichwerk-Referenzen über Connector gelesen; dort auslesbare Ansichten sind Tabellen, daher keine identische visuelle Dashboard-Kopie behauptet. Keine neue visuelle Browserabnahme.

Nur Dokumentation: Spielcode, Fragen und Sites unverändert; keine Spieltests oder Veröffentlichung nötig. Testlink: https://crosspoke-test.do-peter.chatgpt.site . Render unverändert.

## Interface 002 – Analyse und konkreter Prompt, Freigabe ausstehend · 01.12.2026

Nutzer möchte Crosspokes Startbildschirm gestalterisch und beim Druckgefühl an Stichwerk angleichen. Short-Term-Vision-Board-Karte Interface 002 angelegt: https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974 . Konkreter vollständiger Prompt nach Bestands-/Referenzprüfung unter Definition/Prompt gespeichert; Status Zu besprechen, Freigabe Vorschlag. Lokaler Plan: docs/konzept/Interface-002.md. Erst ausdrückliche Nutzerfreigabe dieser Fassung erlaubt Spielcodeänderung.

Allgemeinen Prüf-/Prompt-/Freigabeprozess auf ausdrückliche Nutzeranweisung in Crosspokes Projektanweisungen und Notion M4.2 verbindlich ergänzt. Stichwerk-Farben, Live-Anzeige und Menü-CSS/JS gelesen; nur bestehende Oberflächen bei tatsächlich 1280×720 beobachtet. Keine neue Oberfläche gebaut, keine physische Haptik abgenommen. Spielcode, Fragen, Sites und Render unverändert. 13 Visionen/13 Change-Log-Einträge; der neue Erledigt-Eintrag betrifft ausschließlich Analyse/Dokumentation, nicht die Interface-Umsetzung. Testlink bleibt https://crosspoke-test.do-peter.chatgpt.site .

## Notion-Projektübersicht und Bestandssicherung · 01.12.2026

Crosspoke-Hauptseite als übersichtliche Projektzentrale neu geordnet. Vollständigen vorherigen Hauptseitentext vor Änderung gesichert: 37 Abschnitte, Textkopie exakt zurückgelesen; Original-Unterseitenverweise als Verweise erhalten. Archiv: https://app.notion.com/p/429f73ae951f811084abda324edf1008 . Keine native Notion-Revisionshistorie oder unabhängige Kopie aller Fragen-Datensätze behaupten.

Vision Board mit 12 Karten: https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54 ; Change Log mit 12 verknüpften Einträgen: https://app.notion.com/p/429f73ae951f813383cbfb3c350bdace . Board nach Short-/Mid-/Long-Term und neueste Änderungen direkt auf Hauptseite eingebettet. Status/Freigabe bzw. Erledigung/Veröffentlichung getrennt. Online weiterhin Nur Konzept, keine Umsetzung. Alle neun vorhandenen/neuen nativen Unterseiten-/Datenbankblöcke bei Neuordnung erhalten; Fragenbank und Originaldokumente unverändert.

Künftige Ideen/Ziele ins Vision Board, tatsächliche Änderungen ins Change Log; Hauptseite knapp und aktuell halten. Archiv ist historischer Bestand und wird nicht laufend überschrieben. Verifizierte Schemata/Views/Datensätze unter docs/notion, Strukturbericht docs/NOTION-PROJEKTORGANISATION.md. Reine Dokumentation: Spielcode und Sites-Ausgabe bytegleich; keine neue Veröffentlichung oder Spieltestabnahme. Testlink unverändert https://crosspoke-test.do-peter.chatgpt.site . Render und Stichwerk unverändert.

## Feste Testversion 1.0 und Online-Konzept · 01.12.2026

Sichtbare Bezeichnung einheitlich „Crosspoke – Testversion 1.0“ (Titel, Kennzeichnung, Fallback, Fußzeile). Bestehende Adresse weiterverwenden und künftig aktualisieren; technische Sicherungsstände bleiben in GitHub/Sites. Sichtbare Nummer nur bei bewusst vereinbartem größerem Schritt ändern. Keine zusätzliche Spielseite pro Update. Fragen-/Releasefreigabe bleibt unverändert offen.

Sites erfolgreich veröffentlicht (succeeded): https://crosspoke-test.do-peter.chatgpt.site . Quelle d6c7110f973ddcd2660860755783e39ebd6ebf3c; Deployment appgdep_6b0ebd8254448191951d9b50fe560ceb. JavaScript-Blöcke bytegleich zum vorherigen Spielstand, 186 Fragen und 20 Bilder unverändert; vorhandene Sync-/Fragen-/21 Wiederherstellungsverträge und tatsächlicher Label-Browsercheck bestanden. Keine neue reale Geräte-/Gruppenabnahme.

Hypothetisches Gesamtkonzept: docs/konzept/Online-Gesamtkonzept.md und https://app.notion.com/p/429f73ae951f81c49bb4f5ad8763a147 . 20 Abschnitte: private Räume, verbindliche geheime Schätzungen, vier Setzrunden, digitale Zugsteuerung/Chips, All-in/Side Pots, Abrechnung, Wiederverbindung, Schutz privater Daten, Architektur und geplanter Prüfplan. Neue Online-Regeln/Technik ausdrücklich Vorschläge; keine Umsetzungsfreigabe, kein Online-Code/Server/Menüeintrag/neue Infrastruktur. Table Mode, Stichwerk und Render bleiben erhalten. Versionspolitik: docs/VERSIONIERUNG.md. Ältere Versionsbezeichnungen nachfolgend sind Historie.

## Startbildschirm v0.2.7 · 01.12.2026

Auf Nutzerwunsch leicht an Stichwerk orientiert: immer zuerst Startauswahl mit „Neues Spiel“ und „Spiel fortsetzen“. Ohne laufende Partie Fortsetzen deaktiviert; Neustart bei vorhandener Partie erst nach Rückfrage. Fortsetzen erhält Frage/Phase/Pause. Crosspoke-Gestaltung und Stichwerk unverändert. Keine Engine-/Regel-/Fragenänderung; 186 Fragen, 20 Bilder.

Browserprüfung: ohne Spielstand, neues Spiel, H1 → Reload → Startauswahl → Fortsetzen gleiche Frage/H1, Neustart-Rückfrage abbrechen erhält Partie. Bestehende Sync-/Fragen-/21 Wiederherstellungsverträge bestanden. Keine neue reale Handy-/Gruppenabnahme. Alle 96 Sites-Ausgabedateien bytegleich mit geprüftem Mac-Stand.

Sites erfolgreich veröffentlicht (succeeded): https://crosspoke-test.do-peter.chatgpt.site . Sites-Quelle 80ebda80af7243f0e8dd33eb1c494d08bd51b1fd; Deployment appgdep_6b0e6d467ca88191975a880dcf483ee4. Bestehender Zugang bewahrt; Render unverändert. Nachfolgende ältere Angaben sind Historie; automatische Partieanzeige aus v0.2.6 durch Startauswahl ersetzt.

## Wiederherstellung laufender Partien v0.2.6 · 01.12.2026

Auf Nutzerauftrag umgesetzt: IndexedDB speichert jede Aktion vor der Anzeige; Reload/erneutes Öffnen stellt Frage-Snapshot, Hinweis-/Antwortphase, Pause, Preset, Spielerzahl, Hände, Blinds und Historie/Sperren wieder her. Kein erneutes Ziehen oder Doppelzählen. Versionierte atomare Commits verhindern Überschreiben durch parallele Tabs; veraltete Dialoge schließen. Defekte Stände bleiben erhalten; sichtbare Speicherfehler und ausdrücklich gewählter Sitzungsmodus statt stiller Datenverluste.

21 aktuelle Standalone-Verträge in Node und 26 Fälle mit echter Browser-IndexedDB bestanden, zusätzlich UI-Reload/Tab-Neuöffnung/Pause/Antwort/nächste Hand/Mehrtabdialog/Fehlermodus geprüft. Standardprüfungen bestanden. 186 Fragen und 20 Bilder unverändert. Nur gleiches Gerät/Browserprofil/Ursprung; Löschen von Browserdaten entfernt den Stand. Keine Cloud-Synchronisierung oder neue reale Geräte-/Gruppenabnahme. Prüfbericht: docs/PRUEFBERICHT-WIEDERHERSTELLUNG-2026-12-01.md.

v0.2.6 erfolgreich auf Sites veröffentlicht (succeeded). GitHub-Inhalt fe80c3e5d6055e80ba44c7dd593ad0140dded897; Sites-Quelle fbbcbe996f050d4d6b1f5a8632c1a512afa1fc7c; Deployment appgdep_6b0e6bd916688191864360e78cc9a941. Alle 96 statischen Ausgabedateien bytegleich mit dem geprüften Mac-Artefakt. Testlink: https://crosspoke-test.do-peter.chatgpt.site . Mac/GitHub/Notion/Sites in diesem Update abgeglichen; Render unverändert. Ältere Stände nachfolgend sind Historie.

## Live-Bestätigung und technischer Probelauf · 28.11.2026

v0.2.5 ist auf Sites succeeded/ready und im Live-Browser als 186 Fragen/20 Bilder bestätigt; eine Hand vollständig bis zur nächsten Frage durchlaufen, aktueller Eiervergleich live vollständig geladen. Zwölf Fragen aus zehn Kategorien bei 390×844 geprüft; fünf vertiefte Phasenfälle bei 1280×720, Bowling zusätzlich vollständig am Handy samt Erklärung/Scrollen. Kein blockierender Fehler in der Stichprobe. Zwei redaktionelle Vorschläge (TEC-0011 H1, SPO-0011 Genauigkeit) noch nicht übernommen; FOD-0012 Beobachtungsfall. Echte Gruppenrunde und reale Geräteabnahme offen, Playtest-Status unverändert pending. Prüfbericht: docs/PRUEFBERICHT-PROBELAUF-2026-11-28.md; Vorlage: docs/GRUPPENRUNDE-TESTVORLAGE.md. Notion: https://app.notion.com/p/426f73ae951f819186fec99b0eca0ba3?pvs=204 . Spielcode/Fragen/Version unverändert, kein neues Deployment. Testlink: https://crosspoke-test.do-peter.chatgpt.site . Render unverändert.

## Veröffentlichung v0.2.5 beauftragt · 28.11.2026

Testseite https://crosspoke-test.do-peter.chatgpt.site ; aktuelle Bilder https://crosspoke-test.do-peter.chatgpt.site/bilder-aktuell/ . Letzter Sites-Status pending/publishing, neuer Live-Erfolg noch nicht bestätigt. Deployment appgprj_6b088e014a708191901daa5359dc984d~appgdep_dfc195558bdc8191b4e757a610192daf. Sites-Quelle d6ff1a2ea6d8a681214a0513129fbb40e8943ac0; GitHub-Inhalt 8bc142a044879bc00f12b8f588830300bd55b040. 186 unveränderte Fragen, 20 Bilder: acht beibehalten, zwölf entfernt, zwölf ergänzt. 58 Notion-Bildmetadaten verifiziert. Bei Statusnachfrage dieses Deployment prüfen, nicht neu veröffentlichen. Render unverändert. Nachweis: docs/redaktion/2026-11-28-bildauswahl-veroeffentlichung.json.

## Gezielte Bildauswahl v0.2.5 · 28.11.2026

58 Kandidaten geprüft: acht bisherige Bilder bleiben, zwölf entfallen, zwölf optionale neu aufgenommen. Insgesamt 20 Bilder bei unveränderten 186 Fragen (v0.9). Straußenei/Hühnerei und Bowlingkugel/Tennisball als qualitative Vergleiche, Ozeanien enger zugeschnitten. Aktuelle Bildgalerie: https://crosspoke-test.do-peter.chatgpt.site/bilder-aktuell/ ; frühere Vorschauen als Historie markiert. 58 Notion-Bildmetadaten gespeichert und verifiziert. Standardprüfungen und tatsächliche Browserchecks bestanden, keine reale Geräte-/Gruppenabnahme. Details: docs/PRUEFBERICHT-BILDAUSWAHL-2026-11-28.md. Veröffentlichung vorbereitet; neuer Live-Erfolg noch nicht bestätigt. Testseite: https://crosspoke-test.do-peter.chatgpt.site . Render unverändert.

## Nutzerpräzisierung Bildnutzen · 27.11.2026

Q45/Q46/Q48/Q50 in Notion und lokal aktualisiert: konkreter fragebezogener Nutzen Pflicht; Tierporträts grundsätzlich entbehrlich, gezielte Körperteil-/Vergleichsbilder möglich; Modell-/Variantenklärung und fokussierte Karten; qualitative Größenvergleiche erlaubt, keine Maße/Gewichte/exakte Bildlösung. Sechs ausdrückliche Ablehnungen auf Weglassen gesetzt, neun Bildprüfungsnotizen verifiziert. Ozeanien-Zoom und Straußenei-/Bowlingkugel-Vergleiche sind offene Überarbeitungsideen. Ursprüngliche 19/12/7-Galerieempfehlung teilweise überholt. Spiel v0.2.4, Bildassets und Sites in diesem Dokumentationsschritt unverändert; kein Deployment erforderlich. Render unverändert. Details: docs/redaktion/2026-11-27-bildregeln-nutzerfeedback.md. Testlink: https://crosspoke-test.do-peter.chatgpt.site .

## Veröffentlichung der optionalen Bildervorschau beauftragt · 27.11.2026

https://crosspoke-test.do-peter.chatgpt.site/bilder-optional/ – letzter Status pending/publishing, neuer Live-Erfolg noch nicht bestätigt. Deployment appgprj_6b088e014a708191901daa5359dc984d~appgdep_f5a4db2ff38881919b3cff88724e1cc4. GitHub-Inhalt 518e0e961ee5e7b6f272d347744468e2f13a8959; Sites-Quelle 721c44ac82e5866b8f00fdb3cdc2a41d3c397dc8. Bei Statusnachfrage dieses Deployment prüfen, nicht erneut veröffentlichen. 38 Karten/31 Bildentwürfe, Empfehlungen 19/12/7. Bestehendes Spiel v0.2.4 unverändert; Render unverändert. Nachweis: docs/redaktion/2026-11-27-optionale-bilder-veroeffentlichung.json.

## Optionale Bildervorschau · 27.11.2026

38 Kandidaten geprüft: 19 sinnvoll, 12 bei Bedarf, sieben besser ohne Bild. 31 Bildzuordnungen in separater Vorschau https://crosspoke-test.do-peter.chatgpt.site/bilder-optional/ ; noch kein neuer Einbau. Aktives Spiel v0.2.4 mit 186 Fragen und 20 Bildern bytegleich erhalten. 38 Notion-Bildprüfungen ergänzt und verifiziert; bisherige Bildentscheidungen/Frageinhalte/Revisionen unverändert. UI-/Asset-Prüfung bestanden, Modell-/Architekturfreigaben für Motivstudien offen. Details: docs/PRUEFBERICHT-OPTIONALE-BILDER-2026-11-27.md. Neue Vorschau noch nicht veröffentlicht; vorheriges v0.2.4-Deployment inzwischen succeeded/ready. Render unverändert.

## Veröffentlichung v0.2.4 beauftragt · 27.11.2026

20 Bilder im Spiel, 186 Fragen unverändert. Letzter Sites-Status: pending/publishing; noch kein bestätigter Live-Erfolg der neuen Version. URL: https://crosspoke-test.do-peter.chatgpt.site . Deployment: appgprj_6b088e014a708191901daa5359dc984d~appgdep_a99c5162ed9081918fe9930912b09efc. Sites-Quellcommit: d2080386ac40cac57d00bd753ea1834f031e1844. GitHub-Inhaltscommit: 202fb7b4d049ce6772eec3dee0fb8ac8fa519454. Bei Statusnachfrage dieses Deployment prüfen, nicht erneut veröffentlichen. Nachweis: docs/redaktion/2026-11-27-bildeinbau-veroeffentlichung.json. Render unverändert.

## Bildeinbau v0.2.4 · 27.11.2026

20 Motive auf Nutzerfreigabe in die Spiel-Fragen eingebaut; Bilder ab Frage sichtbar, bei H1/H2/Auflösung erhalten und bei Pause verborgen. 166 reine Textfragen ohne Leerraum; Ladefehler blockieren das Spiel nicht. Daten v0.9/186 Fragen und Inhalte unverändert. Zuordnung: data/question-images.json. Separate Bildervorschau bleibt erhalten. 20 Notion-Metadaten verifiziert, lokale UI-/Handy-/Desktopprüfungen und bestehende Prüfungen bestanden. Details: docs/PRUEFBERICHT-BILDEINBAU-2026-11-27.md. Aktueller Testlink: https://crosspoke-test.do-peter.chatgpt.site . Veröffentlichung der neuen Version vorbereitet, Render unverändert.

Sites-Veröffentlichung der separaten Bildervorschau beauftragt: pending/publishing. Noch kein bestätigter Live-Erfolg. URL: https://crosspoke-test.do-peter.chatgpt.site/bilder-vorschau/ . Deployment: appgprj_6b088e014a708191901daa5359dc984d~appgdep_5ff6671174708191afab6ba8951e776d. Sites-Quellcommit: 140833ba3958edcf6e08347b402f9cc31f16c717. Bei nächster Statusnachfrage dieses Deployment prüfen, keine neue Site oder erneute Veröffentlichung anlegen. Inhalt auf Mac/GitHub identisch; ursprüngliches Spiel unverändert.

## Separate Bildervorschau · 27.11.2026

20 Bildentwürfe (15 KI-Illustrationen, fünf SVG-Grafiken) mit eigener klickbarer Vorschau unter https://crosspoke-test.do-peter.chatgpt.site/bilder-vorschau/ vorbereitet. Frage & Bild oder Nur Bilder; keine Hinweise/Lösungen. Noch keine Übernahme in die 186 Spielrundenfragen. Originales Spiel-HTML und Fragen-JSON bytegleich bewahrt. 20 Notion-Bildprüfungen ergänzt/verifiziert; Prompts und Asset-Hashes dokumentiert. Browser-/Handyprüfung bestanden; Motiv-/Modellfachfreigabe vor Spielübernahme offen. Details: docs/PRUEFBERICHT-BILDER-2026-11-27.md. Bestehende Site und Zugang bleiben erhalten, Render unverändert.

## Veröffentlichungsnachweis · 27.11.2026

**Umgesetzt:** Crosspoke v0.2.3 / Fragen v0.9 mit 186 Testfragen. Notion enthält 188 Einträge, zwei bleiben zurückgestellt. GitHub-Spielcommit 9732442f23040b62070154e049252eeb5a5ab945; aktive Mac-Kopie inhaltsgleich. Sites-Quellcommit 5b72136b64ca2e1afb397cbfdfcd8bd1f4a568f6; HTML und JSON bytegleich mit dem geprüften Mac-/GitHub-Spielstand.

**Sites: erfolgreich veröffentlicht (succeeded/ready).** Die bestehende Live-Seite zeigt bestätigt 186 Testfragen und Spielversion v0.2.3. Testlink: https://crosspoke-test.do-peter.chatgpt.site. Deployment appgprj_6b088e014a708191901daa5359dc984d~appgdep_ecf5a96c06e08191931d408971b046c7. Keine neue Site angelegt; bestehende Adresse und Zugang bewahrt. Zugang unverändert. Render nicht aktiv aktualisiert; GitHub-Spielcommit enthält [skip render].

Prüfbericht: docs/PRUEFBERICHT-2026-11-27.md. Strukturierter Nachweis: docs/redaktion/2026-11-27-veroeffentlichung.json. Quellen-/Playtestgrenzen bleiben offen. Die nachstehenden älteren Statusangaben dokumentieren den Verlauf.

## Vorbereitungsstand vor Veröffentlichung · 27.11.2026

Spiel v0.2.3, Daten v0.9: 186 Testfragen aus 188 Notion-Einträgen. Zwei zurückgestellt: CUR-0012 (M&M-Hinweis) und CUR-0013 (Papierboot). Erste 30 Fragetexte/Antwortwerte/Einheiten erhalten; bereits dokumentierte Hinweisrevision 7 von HUM-0001 technisch nachgezogen. 19 Quellenfelder und 26 Antworterklärungen ergänzt, Spoilerhinweise und Rundungen korrigiert. Bedingte Genauigkeitsanzeige umgesetzt. Kein endgültiger Release, reale Playtests pending.

Testlink: https://crosspoke-test.do-peter.chatgpt.site. Bestehende Sites-ID und Zugang bleiben erhalten. Die vorherige Veröffentlichung ist succeeded/ready; das neue Update wird veröffentlicht, sobald der technische GitHub-Abgleich abgeschlossen ist. Notion-Abgleich: 156 Aktualisierungen, 710 geänderte Eigenschaften zurückgelesen, keine Abweichung; 188 Einträge bestätigt. Render unverändert; GitHub-Commits mit [skip render].

Prüfung: aktueller Standalone-Import, 186 Fragen ohne Wiederholung, 744 geschützte Phasenprojektionen, Syntax, Release-Sperre und Genauigkeitsvorgaben bestanden. Browserablauf samt Antworterklärung und Handyansicht 390×844 geprüft. Zusätzlich 31 historische Tests bestanden. Ausführlicher Bericht und Grenzen: docs/PRUEFBERICHT-2026-11-27.md. Vollständige Vorher-/Nachher-Historie: docs/redaktion/2026-11-27-aufnahme-korrekturen.json.

# Crosspoke – Übergabe 26.11.2026

Lokaler Zielordner: `/Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke`.
GitHub-Ausgangscommit: `621d584542423d2ddb04bb6752a45480191b154d`.
Sites: https://crosspoke-test.do-peter.chatgpt.site
Sites-ID: `appgprj_6b088e014a708191901daa5359dc984d`.
Sites-Quellcommit: `3ed1e7c7e2916b4cb8a5171e30f864b29b56c130`.
Veröffentlichung beauftragt, Rückmeldung `pending/publishing`; noch keine bestätigte erfolgreiche Bereitstellung. Zugriff privat, URL zeigt Anmeldegate.

Bestand zuerst geprüft: leerer vorhandener Mac-Ordner; zehn identische Download-ZIPs; 63 Dateien im Übergabepaket; zehn innere Archive CRC-fehlerfrei; alle 30 Fragen mit Notion abgeglichen; HTML und JSON stimmen bytegenau mit GitHub überein. Original-ZIP vollständig behalten, Ordnerstruktur an Geschwisterprojekte angeglichen.

Notion-Snapshot enthält Hauptseite, Fragen-Dokumentation, technische Spezifikation, Datenbankschema/Ansichten und alle 30 Datensatzseiten inkl. vorhandener Inhaltshistorie. Kein Anspruch auf Notions interne Revisionshistorie oder nativen Export. Bisherige Dokumentation und alte Core/Web-Pakete vollständig erhalten.

Prüfung: zwei Scriptblöcke syntaktisch gültig; eingebettetes DATA identisch mit JSON; 31/31 historische Core/UI-Tests neu bestanden; aktueller Browserdurchlauf Start→Setup→Frage→H1→H2→Antwort, gemeinsame Darstellung bei 390×844 geprüft. Keine vollständige Geräte-/Browserabnahme. JSON-Schema wurde in dieser Sitzung nicht erneut mit jsonschema geprüft (Modul fehlt); strukturelle Core-Validierung und Gleichheitsprüfungen separat.

Offen: abschließender Sites-Status, Safari/iPhone, alle Textlängen, komplette Browser-E2E, persistente aktuelle Partie, Analytics/Dashboard, unabhängige Fragenfreigabe, spätere Zusammenführung v0.2.2/v0.8 mit vollständigem Core/Web-Paket. Historische Pakete nicht still aktualisieren.

Render: kein manuelles Deployment, keine Einstellungsänderung. GitHub-Übernahme mit `[skip render]`; diese Regel gilt auch künftig. Vier-Wege-Abgleich ist dokumentierter Arbeitsablauf, kein laufender Hintergrunddienst.


## Redaktionelle Aktualisierung 27.11.2026

Notion: 120 Fragen, alle mit Einheit. Acht vom Nutzer beauftragte Überarbeitungen übernommen und revisioniert; Vorher-/Nachher-Fassungen in Notion und docs/redaktion/2026-11-27-acht-ueberarbeitungen.json archiviert. Unabhängige Endprüfung/Playtests offen, insbesondere SMS und M&M weiterhin Hinweisprüfung needs_revision. Quellen-Endprüfung nicht automatisch freigegeben.

Einheitenzeile im aktuellen Fragetemplate bedingungslos vorhanden; 120 Einheiten und 480 Phasenprojektionen per Code geprüft. Kein neuer Browser-/Live-Sites-Test. Bedingte Genauigkeitsangabe pro Frage in Notion Fragenqualität und M4.2 dokumentiert, noch nicht implementiert. Details: docs/redaktion/2026-11-27-einheiten-und-genauigkeit.md. Technischer Datensatz v0.8/Standalone/Sites-Artefaktkopie bleiben unverändert bei 30; kein neuer Release, kein Deployment, Render unverändert. Aktueller bekannter Testlink: https://crosspoke-test.do-peter.chatgpt.site (Verfügbarkeit/Zugriff in dieser Prüfung nicht erneut bestätigt).


## Weitere redaktionelle Ergänzung 27.11.2026

Notion enthält jetzt 132 eindeutige Fragen. Zwölf weitere Entwürfe gemäß Nutzerideen (sechs Jahreszahlen inklusive vier deutschen/US-Serien, drei Geografiefragen, Frauen-Bruttoverdienst 2025, Berliner Lotto-Preis, berechneter Bundesliga-Trikotmittelwert) direkt in die bestehende Datenbank aufgenommen. Je Frage Q01–Q58 dokumentiert; Endprüfung, echtes Layout und Playtests offen. Quellen-/Rechenweg, Notion-IDs und Revision1 in docs/redaktion/2026-11-27-zwoelf-weitere-fragen.json; amtliche Städteauszählung separat. Lokale Quellenkopien unter work/fragen-erweiterung sind Recherchematerial, kein technischer Datensatz. Aktives Spiel/Sites weiterhin unverändert 30 Fragen; kein Release oder Render-Update. Bekannter Testlink https://crosspoke-test.do-peter.chatgpt.site, Verfügbarkeit/Zugriff nicht erneut geprüft.


## Präzisierung · seltene Buchstaben und Alltagsfragen · 27.11.2026

Notion: 135 eindeutige Datensätze, davon134 mit Antwortwert und eine unvollständige Papierboot-Idee ohne Lösung. Vier beauftragte Revisionen (B→J, explizit brutto, Lotto-/Trikotpreisstand und Medienname aus Trikotfrage) sowie zwei ausgearbeitete neue Entwürfe (Dose, Bettwäsche); Papierboot als offene Idee im selben Bestand. Bettwäsche-Hinweisprüfung needs_revision wegen reiner Vergleichsschranken; Papierboot wegen ungeklärter Zählweise. Keine endgültige Spielfreigabe. Notion-Fragenqualität um Nutzerpräzisierungen ergänzt. Vollständige Fassungen, Quellen, Einzelprüfung und verifizierte Notion-IDs: docs/redaktion/2026-11-27-seltene-buchstaben-und-alltag.json und .md. Technischer Datensatz/Standalone/Sites unverändert30 Fragen, kein Import oder Deployment; kein neuer GitHub-Push, Render unverändert. Redaktionelle Mac-Spiegelung aktualisiert, keine vollständige Vier-Wege-Synchronisierung behaupten. Bekannter Testlink https://crosspoke-test.do-peter.chatgpt.site, Zugriff/Verfügbarkeit nicht erneut geprüft.


## Zeitverschiebung, Friends und Kantone ·27.11.2026

Drei weitere Entwürfe direkt in Notion: GEO-0016 Berlin/BuenosAires am15.01.2026=4Stunden, ENT-0017 Friends=10Staffeln, GEO-0017 Schweiz=26Kantone. Jetzt138 eindeutige Datensätze,137 mit Antwortwert und eine offene Papierboot-Idee; keine entsprechende Spielfreigabe behaupten. Q01–Q58 je Entwurf und Bildentscheidung dokumentiert; Zeitverschiebungs-/Friends-Hinweise needs_revision, Kantone pending. Friends ist Alternative zu ENT-0009, deren Fragetext bereits10Staffeln verrät; kein technischer gegenseitiger Ausschluss implementiert. Berlin als fester Bezug und bekannte Gegenstadt mit eindeutigem Datum/Richtung in Notion-Fragenqualität hinterlegt. Lokale Redaktionskopie: docs/redaktion/2026-11-27-zeitverschiebung-friends-kantone.json. Keine Spielcodeänderung, kein technischer Import, GitHub-Push oder Sites-/Render-Deployment; Spielstand weiterhin30Fragen.


27.11.2026 Nutzerpräzisierung: Exaktes Vorwissen erlaubt und erwünschter Teil des Setz-/Bluffspiels. Notion-Fragenqualität Q30/Q38/Q55/Q56 und lokaler Qualitätsstandard angepasst; keine Pflicht, dass die Antwort unbekannt ist. Neue50-Fragen-Ausarbeitung berücksichtigt dies; Zugänglichkeit für Nichtwissende sowie Hinweis-/Bildstandards bleiben. Kein Spielcode/Deployment geändert.


## Fünf neue Fragen je Kategorie ·27.11.2026

50 neueEntwürfe direkt inNotion gespeichert und zehnEigenschaften proFrage zurückgelesen; jetzt188 eindeutigeDatensätze,187mitAntwortwert und eineoffenePapierboot-Idee. Paket vorläufig40leicht/10mittelschwer; Q01–Q58 jeFrage dokumentiert,13optionaleBildmotive ohne erstellteAssets. Nutzerregel exaktesVorwissen ist erlaubt berücksichtigt. Basis:letzte20Fragen und vorhandene,unvollständigeDuell-um-die-Geld-Recherche. Hinweise/Quellen korrigiert, insbesondereOreo-Rechenleck, Stromberg-Dopplung, Bowling-Endpunkte, aktuelleMilka33%, BDEW39,3ct nurNeukundenmodell. UnabhängigeQuellen-Endprüfung, echtesLayout undPlaytests offen; keine endgültigeFreigabe. Vollständiger Notion-Snapshot mitIDs/Revision1/Prüfung:docs/redaktion/2026-11-27-fuenf-je-kategorie.json; lesbareÜbersicht imgleichnamigen.md. Kein Spielcodeimport/GitHub-Push/Sites-/Render-Deployment; technischesSpiel unverändert30Fragen.

Nachprüfung: Bei GEO-0008 auch die Antworterklärung vom früheren Eiffelturmvergleich auf den neuen hypothetischen Vergleich umgestellt; als zusätzliche Revision in Notion und im Vorher-/Nachher-Verlauf erhalten.
