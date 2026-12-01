## Live-Mehrclientprüfung abgeschlossen · 01.12.2026

Nach ausdrücklicher Nutzerzustimmung normale ChatGPT-Anmeldung im zweiten Browser bestätigt. Zwei unabhängige Browser auf veröffentlichter Site: Einladung, private Schätzungen 2737/0 zur Golden Gate Bridge, Pause, Reload, gemeinsame Fortsetzung, All-in und einmaliger Hauptpot 2.000 Chips an Test Anna bis Turniersieg bestanden. Stale-Fortsetzen korrekt abgewiesen, nach Laden des aktuellen Stands angenommen. Kein Bypass-Token verwendet. Der zuvor offene zweite Live-Anmeldeschritt ist erledigt. Screenshotbelege im outputs-Ordner. Noch offen: reale Geräte-/Gruppen- und größere Last-/Kostenabnahme sowie unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist und Bereinigung bei API-Zugriffen implementiert; kein bestätigter Cron-Auslöser.

# Gameplay 001 – Prüf- und Veröffentlichungsbericht · 01.12.2026

## Freigabe und Ergebnis
Vollständiger Umsetzungsprompt Fassung 1 nach Nutzerantwort „leg los“ freigegeben. Online-Domain, Raumdienst, private Schätzungen, digitale Chips/Pots und zugweise Bedienung implementiert. Neues Offline-Spiel / Neues Online-Spiel starten; Fortsetzen nur bei tatsächlich fortsetzbarer Partie. Alte Offline-Partien bleiben im selben IndexedDB-Speicher.

Sites-Worker mit eigener D1-Bindung DB bereitgestellt. Additive Tabellen crosspoke_rooms, crosspoke_commands, crosspoke_presence und crosspoke_limits über Migration angelegt; native Datenbankübersicht bestätigt diese vier Tabellen. Quelle b2b227d3be1bf77c1326b41394eacd59cd8a873e; Deployment appgdep_6b0ee29b25dc8191b16b1bb874f2e04d: succeeded. Bestehende Adresse und Sites-Zugangsrechte bewahrt: https://crosspoke-test.do-peter.chatgpt.site . Sichtbar weiter Testversion 1.0; Render und andere Spiele unverändert.

## Tatsächlich bestandene Prüfungen
- 21 Online-Tests: BB-Option, Phasen/Projektionen, falscher Zug, unveränderliche Schätzung, ungültige Zahlen, volle/kurze/kumulierte All-ins, Wiedereröffnungsrechte, Side Pots, Gleichstand, Überschuss/Chipbilanz, Fold, Pause/Annullierung, neue Zustimmung bei Poolwiederholung.
- Vollständige 2-/3-/8-Spielerturniere sowie 200 deterministisch erzeugte vollständige Partien mit legalen Zufallsentscheidungen und Chip-/Zuginvarianten.
- Tatsächlicher SQLite-Speicher: Raum schließen/Verbindung neu öffnen, Origins, Sitzberechtigung, veraltete Revisionen, wiederholte Command-ID, verlorene Bestätigungen über Replay, letzte Lobbyposition bei parallelem Beitritt, Schreibfehler ohne Zustandsänderung, Datenablauf, Hostübergabe und private API-Projektionen in jeder der vier Setzrunden.
- Online-Referenzwerte nach vorhandener verpflichtender Genauigkeit gerundet, Vergleiche mit exakten BigInt-Dezimaldifferenzen. Übermäßige Nachkommastellen abgewiesen; keine Umschreibung der redaktionellen Fragendaten.
- Drei bestehende Offline-Prüfskripte bestanden: 188 Notion-Einträge / 186 spielbare Fragen, 20 unveränderte Bilder, 744 Phasenprojektionen, 21 Standalone-Speicherverträge. Keine Lockerung bestehender Tests.
- Browser lokal: unabhängige IAB-/Chrome-Profile, Einladung bis bestätigte private Schätzungen (7,32 / 100), All-in-Bestätigung, letzter Call und Turniersieg mit 2.000 Chips; getrennte Sichten vor dem Showdown. Reload im Online-Zug erhält Zustand.
- Browser lokal: 390×844, 320×568, 844×390 und Desktop; kein horizontaler Überlauf. Isolierte 200%-Schrift-Fixture bei 320×568: tatsächlich 32 px Wurzelschrift, Breite 320 px. Keine echte Geräteemulation als Geräteabnahme bezeichnet.
- Offline-Browserregression: neue Startauswahl ohne deaktivierte Fortsetzen-Platzhalter; Offline starten, Rheinfrage mit geladenem SVG, H1 aufdecken, Reload, Offline-Spiel fortsetzen → gleiche Rheinfrage/H1. Bestehende Dateibytes und 20 Zuordnungen erhalten.
- Worker-Syntax und reproduzierbarer Build geprüft. 97 Routeneinträge einschließlich Root-Alias für 96 vorhandene statische Dateien, identische Bildbytes dedupliziert. Worker gzip etwa 6,94 MB. Kein Framework-Build erfunden.

## Live-Befund und behobener Integrationsfehler
Erste Online-Veröffentlichung hatte einen Konflikt zwischen app-eigenem Authorization-Bearer und Sites-Sign-in. Lösung: Sitzkennung ausschließlich im HTTPS-JSON-Inhalt gleichursprünglicher POST-Anfragen. Kein privater Spieltoken in URL/automatischem Header-Log. Sites-Anmeldung unverändert; Server speichert nur Tokenhash. Danach live D1-Raum erstellt, Bereitschaft bestätigt, wiederholtes Polling erfolgreich und Reload mit gleichem Raum/Sitz verifiziert. Produktionslogs zeigen erfolgreiche POST-Lese-/Schreibzugriffe.

## Ausstehende Prüfungen und Betriebsgrenzen
Der zusätzliche zweite Live-Browser steht vor der regulären ChatGPT-Anmeldung. Automatische Sicherheitsprüfung verlangt ausdrückliche Zustimmung zur Übertragung von Name/E-Mail an Crosspoke; diese wurde im Chat angefragt und ist noch offen. Kein Bypass-Token erzeugt oder verwendet. Die lokale Mehrclient-Abnahme ersetzt keine bestätigte zweite Anmeldung auf der veröffentlichten Site. Bestehende Sites-Zugangsrechte können den Mitspielerzugang weiterhin beschränken; sie wurden nicht erweitert.

Keine echte iPhone-/Safari-/physische Haptikprüfung, keine menschliche Gruppenrunde und keine großskalige Lastabnahme. Polling alle etwa zwei Sekunden je aktivem Client; 8 Teilnehmer entsprechen etwa 14.400 Zustandsabfragen pro Raumstunde, zuzüglich Aktionen und Präsenz-/Limit-/Bereinigungsabfragen. Kein gemessener Kapazitäts- oder Kostenbeleg. Weitere Veröffentlichung für breiten Betrieb erst nach realem Gruppentest und Last-/Kostenbewertung.

Räume sind nach sieben Tagen ohne Aktion nicht mehr zugänglich; abgelaufene persönliche Raum-/Command-/Präsenzdaten werden bei API-Zugriff in Batches physisch gelöscht. Scheduled-Handler vorbereitet, aber unabhängiger Sites-Cron-Auslöser nicht bestätigt: keine sekundengenaue physische Löschung während völlig ausbleibender Nutzung zusagen. Das weicht von einer harten maximalen Aufbewahrungsfrist ab und bleibt für die endgültige Betriebsfreigabe offen.

Öffentliche Offline-Fragen bleiben technisch recherchierbar. Keine Anti-Cheat-Garantie. Verlust lokaler Sitzkennung ist nicht per Namenseingabe heilbar. Neue versionierte Online-Raumdaten müssen bei künftigen Regeländerungen kompatibel behandelt werden. Rückkehrweg und tatsächliche Bereinigungsgrenze stehen in online/README.md.

## Status
Implementiert und als Teststand veröffentlicht. Live-Raumdienst für ersten Sitz geprüft; zweite Live-Anmeldung, reale Geräte-/Gruppenabnahme und garantierter unabhängiger Löschzeitplan offen. Keine vollständige Produktions-/Releaseabnahme behaupten.
