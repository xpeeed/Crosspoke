# Prüfbericht Bot Game 001 · 03.12.2026

## Bot Game 001 abgeschlossen · 03.12.2026

Fassung 1 ausdrücklich freigegeben, umgesetzt, geprüft und auf https://crosspoke-test.do-peter.chatgpt.site veröffentlicht (gleiche Testversion 1.0, intern Sites-Version 18). Einstieg „Mit Bots testen“: ein Mensch plus 1–7 Testbots, voreingestellt 3/Quick. Generische Schätzheuristiken ohne verborgene Lösung oder fremde Schätzungen; einfache Risikostile, serverseitig maximal eine Botaktion pro authentifiziertem Poll, CAS und persistierter Seed/Counter. Pause, Reload, nächste Runde und Beobachten nach eigenem Ausscheiden geprüft. Fortschritt benötigt geöffnete Seite; keine externe KI.

58/58 Tests einschließlich 90 vollständiger Botturniere bestanden; bestehende 400 Engine-Simulationen separat, drei Prüfskripte/Build/Diffprüfung bestanden. Tatsächlicher Browserablauf gegen 1/7 Bots sowie Zweimenschenregression, mobile Browseransicht und Desktop; Live-3-Botraum nach Reload erhalten und pausiert. Keine physische Geräte-/Tastatur-/Haptik-/Balancingabnahme. Bericht docs/PRUEFBERICHT-BOT-GAME-001-2026-12-03.md. Vision https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221 umgesetzt/bestätigt; Change Log https://app.notion.com/p/42bf73ae951f814facccc62bcf274b8d . Render unverändert. Frühere offene Planungsangaben sind Historie.

## Umsetzung und Veröffentlichung · 03.12.2026

Freigegebene Fassung 1 umgesetzt. Einstieg „Mit Bots testen“, 1–7 Testbots (Standard 3), Quick voreingestellt. Serverseitige Einzelaktionen über authentifizierte Polls mit CAS; keine externe KI. Bots erhalten ausschließlich ihre gefilterte Sicht und lesen keine verborgenen Lösungen oder fremden Schätzungen. Pause, Wiederherstellung, explizite nächste Runde und Beobachten nach eigenem Ausscheiden sind enthalten.

Prüfung: 58/58 automatisierte Tests einschließlich 90 vollständiger deterministischer Botturniere (1/3/7 Bots × Quick/Standard/Deep × 10 Seeds). Bestehende Engine-Simulationen (400) separat erhalten. Drei bestehende Prüfskripte, Build und Diffprüfung bestanden. Tatsächlicher lokaler Browserablauf gegen 1 und 7 Bots, Sidepots/All-in, Pause/Reload/nächste Runde/Beobachten sowie normale Zweimenschenpartie geprüft. Mobile Browseransicht 390×844, kleiner Fallback 320×568 und Desktop geprüft; keine physische Handy-/Tastatur-/Haptik- oder Balancingabnahme.

Dieselbe öffentliche [Testversion 1.0](https://crosspoke-test.do-peter.chatgpt.site) aktualisiert, Sites-Version 18, Veröffentlichung erfolgreich. Live ohne Anmeldung: Raum mit 3 Bots erstellt, automatische Schätzungen, eigener Zug und Schätzung 17 Zentimeter nach Reload erhalten, danach pausiert. HTTP 200 anonym bestätigt.

Quelle Sites 0257c04b15a699c981e2871de528e92d8412703f; Deployment appgdep_6b1171081dec819190df2f42a21f5383. Neue Boträume Schema 2, Menschenräume unverändert Schema 1; frühere Stände verweigern unbekannte Boträume sicher. Rückkehr bevorzugt auf Bot-kompatiblen Stand. Render unverändert. Generische Testbots prüfen Abläufe und Oberfläche, keine menschliche Wissensqualität; Fortschritt benötigt geöffnetes Spiel.

## Technischer Nachweis

58 Tests mit node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs, drei scripts/check-sync.cjs/check-question-update.cjs/check-restoration.cjs, node online/build.mjs und git diff --check bestanden. Botturniere: 10 Seeds je Kombination 1/3/7 Bots × Quick/Standard/Deep, alle beendet, Chipbilanz und legale Aktionen geprüft. Zusätzliche Verträge für Informationsgrenzen, Präzision einschließlich kleiner Dezimalwerte ohne Exponentialnotation, deterministischen Seed, Fälligkeit, parallele Polls/CAS, Replay, SQLite-Neuöffnung, unberechtigte Botfelder, Pause, Fehlfrage/Refund, Rematch und ausgeschiedenen Host.

Browser tatsächlich lokal über D1-kompatiblen SQLite-Service: 1-Bot-Raum e83e5ec42b6a (Friends, Schätzung 1994, alle Hinweise bis Ergebnis Pot 100 und nächste Runde); 7-Bot-Raum b92bddf1d391 (absichtlich falsche Menschenschätzung als Eliminierungstest, All-in, 4175 Chips über Haupt-/Sidepots, Mensch ausgeschieden, Beobachten/nächste Runde). Normale Zweimenschenpartie 5f6c5378d378 mit Schätzungen, Call/Check, Pause und Reload. Ansichten 390×844, 320×568 mit vertikalem Fallback und 1280×720 geprüft. Live-Raum 9bb9b77aa126: 3 Bots, Quick, automatische Schätzungen/Call, eigene 17 cm nach Reload erhalten, danach pausiert.

Build: sourceBytes 11000968, gzipBytes 6957796, 97 Assets. Veröffentlichung siehe Bot-Game-001-Veröffentlichung.json. Archiv SHA256 0ad802af5956b5948258a25d50b3af9a664f7eb7449b2095458c74fd1e19a689. Kein SQL-Schemawechsel, kein neues Hosting oder KI-Anbieter.

## Grenzen und Wiederherstellung

Bots besitzen generische, teils schwache Schätzungen und verstehen Hinweise nicht semantisch. Tests belegen Abläufe und technische Verträge, keine menschliche Schwierigkeit oder Spielspaß/Balancing. Reale Gerätehaptik, physische Bildschirmtastatur, reale Achtmenschenrunde und Lasttest nicht durchgeführt. Fortschritt hängt von offenen authentifizierten Polls ab; keine Hintergrundgarantie. Alte Schema-1-Räume erhalten. Schema-2-Boträume nur mit Bot-kompatiblen Ständen spielen; frühere Stände verweigern unbekanntes Schema sicher. Keine stillen Raumlöschungen.
