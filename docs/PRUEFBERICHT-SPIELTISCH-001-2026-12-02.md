# Prüfbericht – Spieltisch 001 · 02.12.2026

Fassung 1 ausdrücklich mit „Freigegeben“ bestätigt. Nur Online-Clientgestaltung umgesetzt. Ausgangspunkt Mac/GitHub 244222f3a0d88f26f6b795b3fc7a34131b8b3625; Sites vor Änderung b2b227d3be1bf77c1326b41394eacd59cd8a873e. Bestand vor Änderungen geprüft.

## Ergebnis

Desktop-Tisch mit stabiler relativer Sitzreihenfolge; eigenes Feld unten. Mobil obere Gegnerfelder (390 px vier, 320 px drei Spalten; bei 200%-Schrift weniger), Namen bis zwei Zeilen, vollständiger Name in zugänglicher Beschriftung/Tooltip. Pot zentral, Rundeneinsätze, Stacks und D/SB/BB getrennt. Persönliche Inhaltsreiter, nur tatsächlich ausgelieferte Felder aktiv. Keine vorab versteckten Frageninhalte. Fragebild nur bei Frage. Einheit/Genauigkeit dauerhaft sichtbar. Eigene Schätzung/Aktionen darunter im normalen Fluss; zusätzliche Aktionen aufklappbar, Fehler außerhalb sichtbar.

SVG-Zugkontur: 3 s linear, Zeitbasis bei unverändertem Akteur/Hand/Phase erhalten, maximal ein Rahmen. Größenbeobachtung passt Kontur an. Reduced Motion/verborgener Tab statisch, Pause ohne aktiven Rahmen. Keine Frist, kein Audio und keine physische Haptik neu eingebaut.

## Automatische Prüfungen am endgültigen Code

- node scripts/check-sync.cjs: PASS; 188 Notion-Einträge, 186 aktive Fragen, 30 bestehende Fragen, JSON/Standalone/Sites synchron; 20 Bildzuordnungen konsistent.
- node scripts/check-question-update.cjs: PASS; Syntax/Import, 186 Fragen ohne Wiederholung, 744 geschützte Phasenprojektionen, Release-Sperre, Genauigkeit.
- node scripts/check-restoration.cjs: 21 Speicherverträge PASS (Memory-Adapter; kein erneuter echter IndexedDB-Gerätetest).
- node --test tests/online*.test.mjs tests/table-ui.test.mjs: 28/28 PASS, davon 21 bestehende Server-/Engine-/Integrationstests und 7 neue Clienttests. Bestehende generierte Spielsequenzen unverändert genutzt, keine neue Massensimulationsmatrix.
- node online/build.mjs: PASS; 97 eingebettete Routen, 10.956.717 Source-Bytes, 6.946.279 gzip-Bytes. Komponierter Client syntaktisch geprüft, keine Runtime-Modulimporte.

Neue Tests prüfen persönliche Auswahl bei Revision/Zug/neuen Feldern/neuer Hand, zwei unabhängige Pager, nur gewählte Seite im Markup, Fold-Ergebnis ohne Lösung trotz Phase 3, Sitzrotation aller eigenen Sitze bei 2/4/8, Heads-up-Doppelmarker, öffentliche Einsätze, Escaping und Clientkomposition.

## Browser-Fixtures (synthetische Ansichten)

2/4/8 Teilnehmer bei 1280×720 und 390×844; zusätzlich 8 Teilnehmer bei 320×568, 844×390 und 390×844 mit 200%-Schrift. Keine horizontale Überbreite, Spielerlabels mindestens 14 px. Lange Frage/Hinweis, Rheinbild, langer Name, Fold/Ausscheiden als Fixture. Scrollen bei kleiner Höhe/großer Schrift ausdrücklich vorgesehen. Keine Behauptung, alle Inhalte passten ohne Scrollen auf einen Handybildschirm.

Frage nach H1 manuell ausgewählt, unveränderte Revision neu gerendert: Auswahl bleibt Frage. H2-Freigabe wählt H2. Pfeiltasten wechseln zwischen verfügbaren Reitern. Reglerentwurf 150 bleibt beim Reiterwechsel. Animierter berechneter Dashoffset vor/nach Neurendern -49,8055/-59,7045 px statt Neustart; genau ein SVG. Simulierte Reduced-Motion-Präferenz: statischer Pfad, Pause: kein SVG. Kein präziser Bildraten-/Latenzbenchmark und keine physische Gerätebeobachtung. Side-Pot-Darstellung als Fixture/Unit-Test (Summe der Ergebnis-Pots) und bestehende Abrechnungs-Tests; kein neuer echter Mehrclient-Side-Pot-Playtest.

## Echte lokale Mehrclient-Partie

IAB und Chrome mit getrennten lokalen Browser-Sitzkennungen im Raum c74f34f8fdef. Tisch QA A/B. Schätzungen 30,5/31,2 Jahre zur ersten Heirat von Frauen in Deutschland 2024. Vor Aufdeckung nur eigene Schätzung sichtbar. Heads-up: D+SB an A, BB an B; eigene Position jeweils unten.

Call 25, Check, H1, B erhöht auf 150, A betrachtet Frage während B H1 betrachtet. Auswahl bleibt über Polls und Pause/Fortsetzen. A callt 150, H2 erscheint automatisch. B setzt 1.800 All-in nach Dialog; A callt All-in nach Dialog. Genau ein Hauptpot 4.000 an B, zentrale Anzeige „Verteilter Pot 4.000“, Lösung 32,9, kein aktiver Rahmen. Revanche → Lobby → neuer Start: neue Frage, keine alten Hinweise/Antworten und keine alte Schätzung.

Stale-Bereitschaft wurde tatsächlich abgewiesen, aktueller Stand geladen; erneuter Versuch erfolgreich. Während der Prüfung lag eine Fehlermeldung im eingeklappten Menü; am endgültigen Stand außerhalb platziert. Präsenzaktualisierung so korrigiert, dass kompakte Verbindungsanzeige erhalten bleibt. Menüöffnung über Updates erhalten. Geplanter lokaler Serverstopp: verständliche Verbindungsanzeige, bestätigter Tisch und Entwurf 120 erhalten; nach Neustart wieder verbunden, Entwurf unverändert. Kein Browser-Automationseingriff in API-/Speicherzustand.

## Veröffentlichung und Live-Nachweis

Bestehende Site: https://crosspoke-test.do-peter.chatgpt.site . Sichtbare Version 1.0, Zugang beibehalten, kein Schemawechsel. Quellworkflow aus frischer Sites-Kopie, finaler Worker bytegleich geprüft. Quelle 08b5cf88c15ee616288cd7e772f48709433e51a9. Saved Version appgprj_6b088e014a708191901daa5359dc984d~appgver_335565bc83808191addb0d68650eb807. Deployment appgdep_6b0fcf1b02c48191a068c3bfbc5966ed meldet succeeded. Archiv-Hash sha256:ae288eb422cb076102c8caee71ab8099fb3dd5fd0ff8310f22d5550d1b9a2f62.

Normal authentifizierter Chrome-Livezugriff mit vorhandener Anmeldung erfolgreich. Bereits bestehende Testpartie aus vorigem Auftrag erhalten: Golden Gate Bridge, Test Anna/Ben, 2.000 ausgezahlt. Neue Tischansicht, Lösung, Einheit und persönliches Zurückblättern zur Frage bestätigt. Keine Bypass-Tokens, keine Zugangserweiterung. Kein neuer kompletter Live-Mehrclient-Durchlauf in diesem UI-Auftrag; der vollständige neue Mehrclient-Durchlauf war lokal.

Belege im Nutzeroutputs-Ordner: Crosspoke-Spieltisch-001-Desktop.jpg und -Handy.jpg (Fixtures), -Ergebnis.jpg (echte lokale Partie), -Live.jpg (normale Anmeldung/veröffentlichte Seite). Die Fixture-Donauhinweise und verlängerte Rheinfrage sind ausschließlich Testtexte, kein Fragenupdate.

## Grenzen

Echte iPhone-/Safari-/Gruppenabnahme, subjektive optische Nutzerbewertung und Last-/Kostenabnahme offen. Bestehende Gameplay-Grenze unabhängiger Löschzeitplan bleibt offen. Engine, Raumdienst, Authentifizierung, Datenbankschema, Fragen/Assets, Offline-HTML, Startseite, andere Spiele und Render unverändert. Vier-Wege-Abgleich ist ein dokumentierter Arbeitsschritt, kein Hintergrunddienst.
