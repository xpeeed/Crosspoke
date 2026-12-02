# Prüfbericht – Gameplay 002 Ergänzung E1
Stand 02.12.2026. Konkreter Prompt ausdrücklich mit „Freigegeben“ bestätigt.

## Ergebnis und Umfang
Chipwerte 25 grün / 100 schwarz / 200 blau / 500 violett für Quick, Standard und Deep. Keine 50er/1.000er-Scheiben oder entsprechenden Bedienknöpfe. Zahlenwerte wie 1.000 bleiben zulässig. nominaler Mix vor Blinds (Anzahlen 25/100/200/500): Quick 8/4/2/0 = 1.000, Standard 8/4/2/2 = 2.000, Deep 8/4/2/6 = 4.000.

Vorräte werden deterministisch aus dem jeweiligen Basismix berechnet: Gewinne ergänzen mit Größtwertzerlegung, Verluste entfernen kleinste verfügbare Werte und wechseln nötigenfalls automatisch. Einsätze bleiben kompakt absteigend zerlegt. Keine persistierten physischen Inventare. Regeln, Engine, Service, SQL-Schema, Startwerte, private Schätzungen und Offline-Code unverändert. Legacy-Einerwerte bleiben exakt erhalten.

## Automatisierte Prüfung
- node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs: 44/44 bestanden, einschließlich bestehender 200 Legacy- und 200 Einheit25-Turniere. Keine neue pauschale Simulationsmatrix nötig.
- Neue Prüfungen: nominale Startmischungen gegen echte Presets; reale Engine-Startblinds; sämtliche ganzzahligen Bestände von 0 bis Presetstartwert in Legacy sowie sämtliche 25er-Werte; größere Bestände; Exaktheit, Determinismus, begrenzte Gruppen, keine Mutation; kompakte Einsätze und ungültige Daten.
- scripts/check-sync.cjs: 188 redaktionell / 186 aktiv / 20 Bilder konsistent.
- scripts/check-question-update.cjs: 744 Projektionen und Import-/Genauigkeits-/Freigabeverträge bestanden.
- scripts/check-restoration.cjs: 21 Speicherverträge bestanden (keine neue physische Geräte-IndexedDB-Abnahme).
- node online/build.mjs bestanden: 10.972.328 Sourcebytes / 6.950.956 Gzipbytes / 97 Routen.
- git diff --check bestanden. Engine-/Service-Diff leer.

## Browserprüfung – synthetische Fixtures
1280×720: Quick2, Standard4, Deep8; 390×844: Quick8, Standard2, Deep4, Standard8; 320×568 Standard8; 844×390 Standard8; 390×844 Standard8 mit 200%-Schrift. Kein horizontaler Überlauf, Chipzahlen mindestens14px, keine 50er/1.000er-Klassen. Standard-SB1.975 mit 7×25+4×100+2×200+2×500, BB1.950 mit6×25 bestätigt. Quick-SB975 und Deep-SB3.975 korrekt. Chipknopf+200 im Standard-Entwurf verändert Ziel300 auf500, zusätzliche Zahlung450 bei bereits50. Dies sind Browseransichten mit simulierten Zuständen, keine echten Mehrspielerpartien.

## Echter lokaler Zweiclient-Ablauf
Quick-Raum cb394be60ff3 mit zwei Browserprofilen über normale Oberfläche erstellt und gespielt. Startblinds: A975/B950. A eigene Schätzung2008, B2010 privat bestätigt. +200 per Tastatur wählt Ziel300 ab Minimum100; tatsächliche zusätzliche Zahlung275. Bestätigter Einsatz200+100, Rest700 als2×200+3×100. B callt250; nächste Hinweisphase, Pot600, beide700 und Rundeneinsatz0. Reload des zweiten Clients erhält Zustand, Mix und Pot ohne Doppelbuchung. Keine neue vollständige lokale Turnier-/Auszahlungsabnahme behauptet; bestehende automatisierte Abrechnungstests blieben grün.

## Live-Veröffentlichung
Bestehende öffentliche Testversion1.0: https://crosspoke-test.do-peter.chatgpt.site
Site appgprj_6b088e014a708191901daa5359dc984d, interne Version15.
Quelle 1be308f21b17c8dc1f8ef72669fd68e4e663f8d4.
Deployment appgdep_6b1018ff78bc81919257aeb32644d061: succeeded am 2026-12-02T13:11:41.886196+00:00.
Archiv SHA256 a816933aeb61be31ae2708985da01dd01fe3b04b98ae208f9ef7eb56c73c1af8, 23.418.880 Bytes,101 Dateien.
Lokaler Worker und veröffentlichter Sites-Checkout bytegleich. Anonymer /online-Aufruf HTTP200. Vorhandener Live-Sitz nach Reload: unverändert Anna2.000/Ben0 und Ergebnis/Schätzung erhalten, Vorrat jetzt2×500+2×200+4×100+8×25 statt2×1.000. Keine neue Anmeldung nötig. Bereits geöffnete Tabs benötigen Neuladen für neue Darstellung.

Notion Gameplay002 bestätigt/umgesetzt; eigener E1-Change-Log-Nachweis: https://app.notion.com/p/42af73ae951f81a0bae6d50d4b61db9f
Mac/GitHub-Abgleich erfolgt als gemeinsamer Abschlusscommit [skip render]. Render unverändert.
Kompatibler Rückkehrstand: Regeln1+2 unterstützende Version14 oder15; Version13 weiterhin ungeeignet für25er-Räume.

## Grenzen und Belege
Keine neue physische Smartphone-, Gruppen-, Haptik- oder Lastabnahme. Screenshots in den Gesprächsausgaben: Desktop/Handy als Fixtures, Mehrclient als echte lokale Partie, Live als bestehende veröffentlichte Partie. Keine Behauptung empirisch besserer Haptik/Spielspaß.
