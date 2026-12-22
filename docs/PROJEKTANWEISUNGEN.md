## Live-Mehrclientprüfung abgeschlossen · 01.12.2026

Nach ausdrücklicher Nutzerzustimmung normale ChatGPT-Anmeldung im zweiten Browser bestätigt. Zwei unabhängige Browser auf veröffentlichter Site: Einladung, private Schätzungen 2737/0 zur Golden Gate Bridge, Pause, Reload, gemeinsame Fortsetzung, All-in und einmaliger Hauptpot 2.000 Chips an Test Anna bis Turniersieg bestanden. Stale-Fortsetzen korrekt abgewiesen, nach Laden des aktuellen Stands angenommen. Kein Bypass-Token verwendet. Der zuvor offene zweite Live-Anmeldeschritt ist erledigt. Screenshotbelege im outputs-Ordner. Noch offen: reale Geräte-/Gruppen- und größere Last-/Kostenabnahme sowie unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist und Bereinigung bei API-Zugriffen implementiert; kein bestätigter Cron-Auslöser.

Gameplay 001 Fassung 1 auf Nutzerantwort „leg los“ freigegeben. Online-Teststand implementiert und veröffentlicht, Details im aktuellen Prüfbericht. Frühere reine Konzeptstände bleiben historisch erhalten.

## Verbindlicher Prüf-, Prompt- und Freigabeprozess · 01.12.2026

Auf ausdrückliche Nutzeranweisung gilt für Crosspoke nun ebenso der Ablauf: erst prüfen, dann konkreten vollständigen Umsetzungsprompt erstellen, danach ausdrückliche Nutzerfreigabe, erst anschließend Spielcode ändern und nach bestandenen Prüfungen veröffentlichen.

1. Vor Spielcode-, UI- oder Spielablaufänderungen aktuellen Bestand, Projektanweisungen, fachliche Regeln, betroffene Bereiche, Risiken und offene Entscheidungen prüfen. Relevante Perspektiven: Software Engineering, UI/UX, Game Design und QA; reale Beobachtungen von Annahmen trennen.
2. Einen eigenständig verständlichen Prompt mit Ziel, Ausgangslage, konkreten Änderungen, Grenzen, Speicher-/Sicherheitsfolgen, Dashboard-/Datenerfassungsfolgen, Abnahmekriterien, risikogerechtem Prüfplan, Veröffentlichung und Übergabe erstellen. Erst einen tatsächlich konkreten Prompt unter Definition/Prompt des passenden Vision-Board-Eintrags hinterlegen; einen Platzhalter nicht als fertigen Prompt ausgeben.
3. Ideenfreigabe oder Auftrag zur Prüfung sind keine Freigabe des finalen Umsetzungsprompts. Erst die ausdrückliche Zustimmung zu dessen konkreter Fassung erlaubt die Programmierung. Planung, Bestandsprüfung und beauftragte Dokumentation sind davor zulässig. Keine Umsetzung während die Freigabe aussteht.
4. Bei wesentlicher Umfangserweiterung Prompt überarbeiten und erneut freigeben lassen. Rein technische Details innerhalb des freigegebenen Rahmens eigenständig entscheiden.
5. Tests nach tatsächlicher Wirkung: vorhandene Prüfungen wiederverwenden, UI gezielt in relevanten Ansichten und Bedienzuständen prüfen. Stichwerks Site-IDs und Engine-/Bot-Massensimulationsmatrix gelten nicht automatisch für Crosspoke. Reine Dokumentation benötigt keine Spieltests oder Veröffentlichung.
6. Visuelles Druckgefühl und physische Gerätehaptik unterscheiden. Browser-/Geräte-/Audio-/Haptikprüfungen nur als durchgeführt bezeichnen, wenn tatsächlich geprüft. Gestalterische Wirkung abschließend vom Nutzer bewerten lassen.
7. Idee, Prompt, Freigabe, Umsetzung, Prüfung und Veröffentlichung in Notion getrennt dokumentieren. Sichtbare Testversion 1.0, bestehende Crosspoke-Site und deren Zugang bewahren; Render nicht aktiv aktualisieren. Kein neuer Online-Auftrag durch eine UI-Aufgabe.

Erster Anwendungsfall: [Interface 002](https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974?pvs=204), Short-Term. Vorliegende Promptfassung am 01.12.2026 ausdrücklich freigegeben, umgesetzt und auf bestehender Testversion 1.0 veröffentlicht; Prüfbericht docs/PRUEFBERICHT-INTERFACE-002-2026-12-01.md.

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

# Crosspoke – Projektanweisungen

Autorisiert am 26.11.2026: vollständige lokale Übernahme, GitHub-/Notion-Abgleich und Sites-Testveröffentlichung.

## Verbindlicher Arbeitsablauf
- Aktive Mac-Kopie: `/Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke`.
- Vor Änderungen Notion-Hauptseite, Fragendatenbank, technische Spezifikation und lokale Übergabe lesen. Neuere bestätigte Entscheidungen ersetzen ältere Entwürfe; historische Pakete bleiben unverändert.
- Redaktionelle Quelle: Notion. Technischer Versionsstand: GitHub xpeeed/Crosspoke, main. Hosting: bestehende Crosspoke-Site. Keine automatische Vier-Wege-Synchronisierung behaupten.
- Vereinbarte Inhaltsänderungen zuerst in Notion pflegen, dann JSON mit identischen IDs, Revisionen und Status. Fragenänderungen benötigen ihre fachliche Freigabe; diese Migration ändert keine Fragen oder Spielregeln.
- `questions-v0.9.json` ist der aktuelle technische Datensatz (v0.8 bleibt als Historie erhalten); `data/` enthält Schema und Leseübersicht. `index.html` ist die aktuelle Standalone-Testseite. `site/dist/` wird daraus kopiert; mit `node scripts/check-sync.cjs` vor jedem Commit prüfen.
- Nach Änderungen Mac, GitHub, Notion-Snapshot und Sites abgleichen; Prüfergebnisse, Version und bestätigten Deploymentstatus in HANDOVER und Zusammenfassung pflegen. Nur unveränderte, getestete Artefakte veröffentlichen.
- Render nicht aktiv aktualisieren, Dienst nicht löschen. Auto-Deploy war aktiviert und wird durch diesen Auftrag nicht umkonfiguriert. Alle GitHub-Commits mit `[skip render]` versehen, damit sie kein Auto-Deployment auslösen. https://render.com/docs/deploys#skipping-an-auto-deploy
- Sites-ID: `appgprj_6b088e014a708191901daa5359dc984d`. Bestehende Site wiederverwenden; Zugang zunächst privat. Keine neue Site pro Änderung.

## Qualität und Abgrenzung
- Regeln: docs/regeln/Regelwerk-Table-Mode.md. Redaktionelle Anforderungen: data/Qualitaetsstandard.md und docs/notion/Fragendatenbank.md.
- Aktuell 186 Testfragen, zehn Kategorien, v0.9; zwei weitere Notion-Einträge zurückgestellt, keine abschließende Release-/Playtestfreigabe. Keine weiteren Fragen ohne Auftrag; Ziel 300 bleibt Release-Aufgabe.
- Hinweise einzeln und gemeinsam auf Informationsgewinn, Fakten, Kürze und Lösungslecks prüfen. H1 ungewöhnliche grobe Orientierung, H2 zusätzlicher konkreter Nutzen; keine präzise Berechenbarkeit.
- Bestehende Tests und gezielte Prüfungen je Änderung; historische Tests nicht als Tests der aktuellen Standalone ausgeben. Browser-, Geräte- und Playtestgrenzen ausdrücklich nennen.
- Die aktuelle Testversion 1.0 speichert die Partie atomar in IndexedDB und stellt sie im selben Browserprofil nach Reload wieder her. Speicherfehler sichtbar behandeln; beschädigte Stände nicht still löschen. Core/Web v0.2.0 besitzt eine andere Persistenz-/UI-Architektur und v0.7-Daten. Das Paket unter development/ bleibt historisch und darf nicht als aktueller Release ausgegeben werden.
- Analytics-Backend, vollständige Geräteprüfung, Quellen-Endprüfung und spätere Zusammenführung der Entwicklungsstände bleiben offen.


## Nutzerauftrag vom 27.11.2026

Aufnahmeprüfung und anschließende Behebung der Fehler/Rundungen sowie Aktualisierung der bestehenden Testversion ausdrücklich beauftragt. Die zugestimmten Korrekturen sind damit autorisiert. Vollständige Revisionen: docs/redaktion/2026-11-27-aufnahme-korrekturen.json. Die ersten 30 Fragen werden nicht erneut redaktionell bearbeitet; eine bereits in Notion dokumentierte Hinweisrevision wird technisch synchronisiert.

## Notion-Struktur seit 01.12.2026

Hauptseite als Projektzentrale mit eingebettetem Vision Board (Ziele/Horizont/Status/Freigabe) und Change Log (tatsächliche Änderungen/Datum/Veröffentlichung/Nachweis). Sachbezogene Karten pflegen statt fortlaufender großer Statusblöcke auf der Hauptseite. Neue Vorschläge nicht als Umsetzungsfreigabe markieren; Online nur Konzept. Alter Hauptseitentext vollständig im datierten Gesamtbestand-Archiv, nicht als aktuelle Aufgabenlage lesen und nicht überschreiben. Original-Fragenbank und Dokument-Unterseiten bleiben maßgeblich. Technische IDs/Views: docs/NOTION-PROJEKTORGANISATION.md. Dokumentationsänderungen benötigen keine erneute Sites-Veröffentlichung.

## Nutzerpräferenz seit 04.12.2026: Notion nur Vision Board
Neue Ideen, Erweiterungen, Freigaben, Umsetzung und Prüfnachweise ausschließlich im jeweiligen Vision-Board-Eintrag anlegen/bearbeiten. Das Notion Change Log pflegt der Nutzer selbst: dort keine Einträge anlegen, bearbeiten oder verschieben. Diese neuere Vorgabe ersetzt ältere Change-Log-Pflichten. Bestehende Einträge unverändert lassen. Lokale technische Übergabe und GitHub-/Sites-Abgleich bleiben erhalten.


## Testfragen-Update 001 · 22.12.2026

Die neuere Nutzerentscheidung „lass die 10 problemfälle einfach weg.. Dann kannts du zu bestehende testversion aktualisieren übergehen“ autorisiert den begrenzten Import der übrigen 104 Fragen und Veröffentlichung auf derselben öffentlichen Testversion1.0. Insgesamt290 Testfragen, zwölf von302 Notion-Einträgen ausgeschlossen; keine Ersatzfragen. Konkrete Umsetzung und Grenzen im Vision-Eintrag Release-Fragenpool sowie docs/konzept/Testfragen-Update-001.md. Fünf Einheitenfelder fachlich unverändert ohne redundant angehängte Präzisionswörter, notwendige Genauigkeit separat. Keine Regel-/Bot-/Schema-/Authentifizierungsänderung. Frühere186/188-Zahlen bleiben historische Ausgangsstände.
