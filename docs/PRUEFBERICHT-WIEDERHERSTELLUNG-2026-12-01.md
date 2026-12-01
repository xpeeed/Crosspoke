# Wiederherstellung laufender Partien · 01.12.2026

## Ergebnis

Crosspoke Standalone v0.2.6 verwendet `IndexedDbStorage` unter der separaten Datenbank `crosspoke-standalone-v1`. Der bestehende Controller speichert vor erfolgreicher Aktionsrückgabe; die UI zeigt erst danach die neue Phase. Der historische Core/Web-Stand bleibt unverändert. Keine Fragen-, Hinweis-, Bild- oder Regeländerung: 186 Testfragen, Daten v0.9, 20 Bilder.

Nach Reload oder erneutem Öffnen: kompatiblen Stand laden, `recover` ohne erneute Fragenauswahl ausführen, laufende Partie direkt anzeigen. Erhalten bleiben Frage-Snapshot, Phase/aufgedeckte Hinweise/Antwort, Pause, Preset, Spielerzahlen, abgeschlossene Hände und daraus berechnete Blinds, Historie, gesehene/gesperrte Fragen und lokale Meldungen. Wiederherstellung zählt keine neue Hand/Fragenanzeige; geschlossene Zeit wird nicht angerechnet. Physische Chips und Papierantworten werden weiterhin nicht digital erfasst.

IndexedDB-Transaktionen prüfen die erwartete Version, konkurrierende Tabs können keinen neueren Stand überschreiben. BroadcastChannel informiert über neue Versionen; Fokus/Visibility aktualisiert ebenfalls. Veraltete Bestätigungsdialoge schließen bei semantischem Zustandswechsel, normale Heartbeats lassen sie offen. Fehlerhafte/inkompatible Daten werden erhalten und nicht still ersetzt. Expliziter Sitzungsmodus beginnt nur im Arbeitsspeicher; die dauerhafte Datenbank bleibt unangetastet. Speicherfehler lassen die Aktion scheitern, statt einen ungespeicherten Fortschritt vorzutäuschen.

## Tatsächlich geprüft

- `node scripts/check-restoration.cjs`: 21 aktuelle Standalone-Verträge im Speicheradapter bestanden: vier Phasen, vier Pausenphasen, Early Fold mit/ohne Auflösung, All-in, Blindgrenze, Meldungen/Sperren, Spielenden, Frage-Snapshot trotz Datensatzänderung, veraltete/duplizierte Aktion, fehlgeschlagener Commit, beide Pool-Wartezustände.
- Dieselben 21 Verträge im In-App-Browser gegen echte IndexedDB bestanden; zusätzlich atomare gleichzeitige Commits (genau einer erfolgreich) und vier beschädigte Stände (Schema/Phase/Snapshot/Historie) zurückgewiesen und unverändert erhalten. Insgesamt 26 Datenbankfälle. Reproduzierbar mit `python3 scripts/create-restoration-browser-qa.py`, erzeugte Dateien nur lokal über HTTP bereitstellen und `Persistenztests starten` wählen. Temporäre QA-Datenbanken haben einen eigenen Präfix; keine Produktionsdaten verändert.
- Aktuelle UI im lokalen Browser: Start → Frage → Reload identische Frage; H1 → Reload identische Phase; Pause → Reload weiterhin verborgen; Fortsetzen → Tab schließen → neue Registerkarte identische Frage/H1; H2 → Antwort → Reload identische Auflösung; Hand abschließen → Reload identische neue Frage. Bei parallelen Tabs wird ein bereits geöffneter Ersetzungsdialog geschlossen, sobald der andere Tab H2 aufdeckt. Simulierter Speicheröffnungsfehler zeigt Retry/Sitzungsmodus, bewusster Sitzungsmodus mit deutlicher Verlustanzeige funktioniert.
- `node scripts/check-question-update.cjs`: Syntax, 186 Fragen ohne Wiederholung, 744 geschützte Phasenprojektionen, Release-Sperre und Genauigkeitsvorgaben bestanden.
- `node scripts/check-sync.cjs`: 188 Notion-Zeilen/186 Testfragen, erste 30 unverändert laut Bestandsschutz, HTML/JSON/Sites-Ausgabe und alle 20 Bildassets konsistent.

Ein erster Test deckte eine zu strenge Snapshot-Prüfung beim regulär abgearbeiteten Fragenpool auf. Regulär abgeschlossene Hände dürfen `settled` mit anderem Grund als Early Fold haben. Validierung gezielt korrigiert, gesamte aktuelle Vertrags-/IndexedDB-Suite erneut bestanden.

## Grenzen

Browserprüfung bei effektiv 1280×720. Die versuchte Viewport-Umschaltung lieferte weiterhin `innerWidth=1280`; daher keine neue Handy-/Safari-/iPhone-Abnahme behauptet. Keine reale Gruppenrunde oder Browserprozess-/Betriebssystem-Absturzprüfung. Wiederherstellung im gleichen Browserprofil, Gerät und Ursprung; keine Cloud-/Gerätesynchronisierung. Browserdatenlöschung, Speicherbereinigung und privates Browsen können Daten entfernen. Kein Service Worker/Offline-Erststart. Aktive Zeit bleibt heartbeatbasiert und näherungsweise. Historische Core/Web-Tests sind kein Ersatz für diese aktuellen Standalone-Checks und wurden für diese Änderung nicht als aktuelle Coverage gezählt.

## Abgleich und Veröffentlichung

Notion-Hauptseite und M4.2 aktualisiert, lokale Snapshots werden zurückgelesen. Aktiver Mac-Pfad: `/Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke`. Bestehende Testadresse: https://crosspoke-test.do-peter.chatgpt.site . v0.2.6 erfolgreich auf Sites veröffentlicht (succeeded). GitHub-Inhalt fe80c3e5d6055e80ba44c7dd593ad0140dded897; Sites-Quelle fbbcbe996f050d4d6b1f5a8632c1a512afa1fc7c; Deployment appgdep_6b0e6bd916688191864360e78cc9a941. Alle 96 statischen Ausgabedateien bytegleich mit dem geprüften Mac-Artefakt. Bestehende Site-ID und Zugang bleiben erhalten. Render unverändert, GitHub-Commits mit `[skip render]`.
