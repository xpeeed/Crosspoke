# Prüfbericht – Crosspoke Gameplay 002 · 02.12.2026

Fassung 1 ausdrücklich mit „Freigegeben“ bestätigt. Ausgangspunkt Mac/GitHub 3497701880009944223ea66d6250b609fd215885, Sites-Quelle 08b5cf88c15ee616288cd7e772f48709433e51a9. Bestand vor Änderungen geprüft, keine fremden lokalen Änderungen außer schon vorhandenem untracked work/.

## Umsetzung

Gemeinsames Modul online/chips.mjs: Chipwerte/Farben/Muster, versionsgebundene Einheit, reine Betragsprüfung, deterministische Stückelung und begrenzte Gruppen. Neue Räume chipUnit25/chipRules2. Fehlende beide Felder bleiben Legacy-Einheit1; unvollständige/unbekannte Metadaten abgewiesen. Keine D1-Tabellenmigration. Einheit in öffentlicher View und legal, keine private Datenfreigabe.

Raise serverseitig auf gültige Stückelung, Turn, Mindest-Raise, Raise-Recht und Stack geprüft. Chipbilanz und sämtliche gebundenen Werte in Einheit25 invariant. Potverteilung pro Pot in kleinsten Einheiten, verbleibende Einheiten nach bestehender Reihenfolge. Alte Räume/Lobbys/Revanchen bleiben1, keine stillen Rundungen oder entfernten Restbestände. Schätzwerte bleiben unverändert exakt; keine Antwort auf25 runden.

25grün,100anthrazit,500violett,1.000gelb. Zahlen und vier unterschiedliche Randmuster, Kontrasttest. Chipwert1000 auf kleiner Scheibe ohne Tausenderpunkt lesbar; Gesamtwerte weiter deutsch formatiert. Verfügbare Chips und Rundeneinsatz getrennt, Maximal3 gezeichnete Scheiben pro Wertgruppe mit echter Anzahl. Keine endlichen Chipinventare, automatische Wechselgeldzerlegung. Mobil maximal2 repräsentative Wertgruppen, sichtbar „kompakt“; exakte Gesamtwerte und alle Anzahl×Wert-Angaben über Details/ARIA erreichbar. Keine falsche Stapel-/Potaddition.

Regler/Zahlenfeld/Chipknöpfe, Minimum/Maximum, explizite Buchung und bestehende All-in-Bestätigung. Keine stillen Rundungen, ungültige263 bleibt im Feld und blockiert Senden. Kurzer All-in unter regulärem Minimum nur als All-in, ohne irreführenden Regler. Entwurf/Fokus/persönliche Reiter erhalten; geänderte Spielsituation validiert Auswahl neu. Keine neuen Sounds/Vibrationen/Fluganimationen.

## Automatische Prüfungen

Alle39 Tests in node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs bestanden. Darin bestehende Engine-/Service-/Tabtests und9 neue Chiptests plus neuer API-Test;400 generierte vollständige Turniere:200 Legacy1 und200 Einheit25, Teilnehmer2–8, Quick/Standard/Deep-Stacks. Abbruchgrenze prüft jetzt zusätzlich tatsächlich finished, nicht nur fehlendes Hängen. Bestehende Legacy-Raise-/Side-Pot-Abdeckung erhalten, Raumfixture explizit ohne neue Regelmerkmale.

Gezielt: manipulierte263/dezimale/negative/unsichere/zu hohe/zu kleine Ziele, falscher Zug; Stückelung/Invariant; volle/kurze/kumulierte Raises und Wiedereröffnen; Haupt-/Side-Pots und ungecallte Rückzahlung; Annullierung; Legacy-Pot1000→334/333/333 versus25er-Pot1000→350/325/325 in tatsächlicher Gewinnerreihenfolge; Revanche bleibt Legacy. Verteilung separat pro Pot, einmaliges Settlement. API263 abgewiesen ohne Revision/Chipänderung, gültiger Einsatz und identisches Replay. Echte SQLite-Datei jeweils geschlossen/neu geöffnet: neue25er-Partie und Legacy-Partie mit263er-Einsatz erhalten samt privater Projektion. Unbekannte Versionen haben verständliche Clientmeldung.

Chipzerlegung0/25/75/100/275/1.275/32.000 sowie263 Legacy exakt; höchstens12 gezeichnete Scheiben (Legacy15) pro Betragsgruppe. Berechneter Textkontrast aller vier Farben mindestens4,5:1; Zahlen/Muster ohne reine Farbkodierung.

Pflichtskripte bestanden: check-sync.cjs (188 redaktionelle Einträge/186 Testfragen/20 Bildzuordnungen und Artefaktsynchronität), check-question-update.cjs (744 geschützte Phasenprojektionen, Syntax/Import/Release-/Präzisionsschutz), check-restoration.cjs (21 Standalone-Speicherverträge, Memory-Adapter). Kein erneuter echter IndexedDB-Gerätetest behauptet. node online/build.mjs bestanden:97 Routen,10.968.715 Source-Bytes,6.949.707 gzip-Bytes. Finale Workerdatei bytegleich mit Sites-Quelle.

Eine erste zusätzliche Side-Pot-Fixture versuchte gegen ausschließlich all-in Gegner zu erhöhen und wurde erwartungsgemäß abgewiesen. Fixture auf legal erreichbare Konstellation korrigiert, Engine nicht gelockert. Kein offener Testfehler.

## Browser-Fixtures

2/4/8 Personen bei1280×720 und390×844, zusätzlich320×568,844×390 und390×844 mit200%-Schrift. Keine horizontale Überbreite, wichtige Chip-/Namensschrift mindestens14px. Begrenzte DOM-Menge (8er-Fixture65 Chip-Scheiben einschließlich Bedienung) und lokale lange Namen/Frage/Bild. Mobile Dichte nach Sichtprüfung mit freigegebener repräsentativer Kompaktdarstellung reduziert. Scrollen bei kleiner Höhe/großer Schrift notwendig und zulässig; keine Behauptung, alle acht Plätze und gesamte Frage passten gleichzeitig ohne Scrollen.

Ungültige263 bleibt ausdrücklich unverändert, Fehlermeldung und Senden deaktiviert. Chip+25 erhöht300→325; persönliche Frageseite und325 bleiben nach unveränderter Revision erhalten. Maximum wählt1.925 mit tatsächlicher Nachzahlung1.875, zusätzliche Chips deaktiviert. Kurzer All-in100: kein Regler, nur gültiger All-in-Button. Legacy263 zerlegt2×100+2×25+13×1, Einer-Schritte akzeptieren363. Tastatur-Enter auf Chip und Pfeiltaste auf Inhalt geprüft. Simulierte Reduced-Motion-Präferenz statischer Zugpfad. Kein eigener physischer Geräte-/Screenreader-Langzeittest oder Bildratenbenchmark.

## Echte lokale Zweiclient-Partie

Getrennte IAB-/Chrome-Profile, Raum21ea37c4a88d, Chip QA A/B. Neue Standard-Partie mit2.000 je Spieler,25/50 Blinds. Frage Parmigiano Reggiano, Schätzungen500/600 Liter privat. A wählt mit+25 und+100 Ziel225, Nachzahlung200 aus bereits25; bestätigter Einsatz2×100+1×25 und Rest1.775. B callt175: Pot450, neue H1-Runde Einsatzstapel0. Pause, tatsächlicher Reload, gemeinsame Fortsetzung erhalten. B wählt Maximum1.775, bestätigt All-in; A bestätigt Call1.775. Referenz550 ergibt Gleichstand, einmaliger Hauptpot4.000 zu2.000/2.000, Stacks2.000, keine Einsätze mehr. Kein Verlust/duplizierte Zahlung.

Side-Pot-/Dreifach-Restchipfälle sind automatische Tests/Fixtures, keine neue echte Drei-/Achtclient-Partie. Neuer vollständiger Mehrclientdurchlauf war lokal, kein vollständiger Live-Mehrclientdurchlauf.

## Veröffentlichung und Live-Nachweis

Erfolgreich veröffentlicht: https://crosspoke-test.do-peter.chatgpt.site . Sichtbar weiterTestversion1.0; access_mode public bestätigt. Cookies-/loginfreie HTTP-Aufrufe / und /online?new=1 jeweils200, Online-HTML enthält Chipmodul. Keine ChatGPT-Pflicht oder Bypass-Tokens.

Quelle b0c2b094a506bff27cc23e6bde87894a057e033c; Version appgprj_6b088e014a708191901daa5359dc984d~appgver_21b9ff1fb3c48191bb2f7536960922d0; Deployment appgdep_6b100d6c88e88191be85531756c4dc34 meldet succeeded. Archiv sha256:52d3b9db09212da440532532baeb199e368e8590f33b1999c1cadfc5e7d0e7e9.

Normaler Chrome-Livezugriff stellt bestehende Test-Anna/Ben-Partie im Raum21aaaa60cb00 mit erhaltenem Sitz/Schätzung/2.000er-Auszahlung wieder her. Farbige Chips, Legende und Erklärung „bestehender Raum behält Einer-Schritte, auch Revanche“ sichtbar bestätigt. Diese alte reale Testpartie wurde nicht neu gestartet oder umgerechnet.

Screenshotbelege im Nutzeroutputs-Ordner: Crosspoke-Gameplay-002-Desktop.jpg und -Handy.jpg (UI-Fixtures), -Ergebnis.jpg (echte lokale Zweiclient-Partie), -Live-Legacy.jpg (bestehende veröffentlichte Partie). Fixture-Fragezusatz/Spieler/Serverwerte sind lokale QA-Daten, keine Fragenänderung.

## Rückkehr und offene Grenzen

Dies ist der erste Regeln1+2-kompatible Rückkehrstand (Sites-Version14, Quelle oben). Nicht die unveränderte ältere Engine ausVersion13 deployen, wenn25er-Räume bestehen: sie würde neue Metadaten ignorieren und falsch in1ern abrechnen. Bei künftigen Problemen aktuellen kompatiblen Stand erneut deployen oder Frontendänderung mit erhaltener neuer Regelengine zurücknehmen. Kein D1-Downgrade/Bestandsrundenlöschen; Offline-Sicherung und Origin bleiben erhalten. Versionsgebundener Rollback ist dokumentiert, kein destruktiver Live-Rollbacktest durchgeführt.

Offen: Nutzerbewertung des Spielgefühls, reale iPhone-/Safari-/Gruppen-/physische Haptik-/Last-/Kostenabnahme. Unabhängiger Löschzeitplan ausGameplay001 bleibt offen. Fragen/Assets, Offline-HTML, Auth/Sitzsicherheit, DB-Schema, andere Spiele und Render unverändert. Dokumentierter Vier-Wege-Abgleich, kein Hintergrunddienst.
