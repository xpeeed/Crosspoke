## Ausdrückliche Freigabe · 25.12.2026

Der Nutzer hat Fassung1 mit „leg los“ zur Umsetzung, Prüfung und Aktualisierung der bestehenden Testversion freigegeben. Frühere Hinweise auf ausstehende Freigabe im unverändert erhaltenen Prompt sind historisch.

# Kategorien 001 – Auswahl im Offline-Spiel

Vision: https://app.notion.com/p/441f73ae951f81598a2dd58cd40cbd11 .

Stand: 25.12.2026. Umsetzungsprompt Fassung 1 zur ausdrücklichen Nutzerfreigabe. Idee und Designvorschau positiv bestätigt; Programmierung und Veröffentlichung noch nicht freigegeben.

## Idee und Ziel

Vor einer neuen Offline-Partie sollen die Mitspielenden auswählen können, welche Kategorien vorkommen. Standardmäßig sind alle zehn Kategorien aktiv. Dadurch lassen sich Familienrunden an gemeinsame Interessen anpassen, ohne die Fragen oder Regeln zu verändern. Die Auswahl gilt für die gesamte Partie und bleibt beim Fortsetzen erhalten.

## Design und bestätigte Richtung

Die im Chat gezeigte Designvorschau wurde mit „sieht gut aus“ bestätigt. Lokal: `docs/konzept/Kategorien-001/Designvorschau.png`. Links kompakter Spielstart mit geschlossenem Kategorienbereich; rechts geöffnete Auswahl als Dialog über dem Spielstart. Das Bild ist ein Gestaltungskonzept, kein Screenshot einer implementierten Funktion. Farben, Hierarchie, Häkchen und Bedienstruktur dienen als Vorlage; tatsächliche kleine Bildschirmbreiten benötigen gegebenenfalls Umbruch und Scrollen statt verkleinerter Texte.

Im Spielstart stehen Spielvariante, Spielerzahl und darunter die Zusammenfassung der Kategorien. Alle Kategorien sind anfänglich gewählt. „Auswahl anpassen“ öffnet einen Dialog mit zehn auswählbaren Zeilen, Fragenzahl je Kategorie, „Alle auswählen“, Gesamtzahl und „Auswahl übernehmen“. Gold markiert die Auswahl. Das gezeigte Beispiel mit Geografie, Geschichte, Food & Drinks, Wissenschaft & Natur, Film & Musik und Kuriosem Wissen ergibt derzeit sechs Kategorien und 236 Fragen.

## Bestandsprüfung

- Aktive Arbeitskopie: `/Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke`, geprüfte Basis GitHub/main `a41cc38dcaef52052315dc451718937223db4d1c`.
- Öffentliche Testversion 1.0: https://crosspoke-test.do-peter.chatgpt.site, Sites23. 390 spielbare Fragen, zehn Kategorien, 20 vorhandene Bilder, 390 zusätzliche vietnamesische Offline-Fassungen; zwölf ausgeschlossene Notion-IDs bleiben ausgeschlossen.
- Aktueller Offline-Spielstart in `index.html`: Quick/Standard/Deep Stack, zwei bis acht Spieler, keine Kategorienauswahl. Ziehung im eingebetteten Offline-Core über `selectQuestion`, erste Ziehung in `start`, Folge-/Ersatzfragen über `setNext`. Auswahl bevorzugt bisher unbekannte beziehungsweise am längsten nicht gezeigte Fragen und beachtet Partie-Wiederholungen und Sperren. Kein neuer Kategorie-Gewichtungsalgorithmus nötig.
- Spielstandschema derzeit 1, atomare Speicherung über IndexedDB mit Versionsvergleich; gespeicherte Frage-Snapshots werden beim Fortsetzen nicht neu gezogen. Die bestehende Validierung ignoriert zusätzliche unbekannte Felder: nur ein neues Filterfeld wäre gegenüber alten geöffneten Clients nicht sicher, weil diese es bei künftigen Ziehungen nicht berücksichtigen würden. Dieses Kompatibilitätsproblem gehört zum begrenzten Umsetzungsumfang.
- Kein bestehender Kategorien-Eintrag im Vision Board gefunden; „Kategorien 001“ ist frei. Historische Entwicklungspakete unter `development/` sind nicht die aktive Standalone und bleiben erhalten.

## Definition/Prompt – Fassung 1

### 1. Umfang

Erweitere ausschließlich den Start neuer Offline-Partien der bestehenden Crosspoke-Testversion 1.0 um die beschriebene Kategorienauswahl und wende sie zuverlässig auf sämtliche Offline-Fragenziehungen dieser Partie an. Alle Kategorien sind der Standard. Die Freigabe dieser vollständigen Fassung autorisiert die begrenzte UI-, Offline-Core- und Speicherkompatibilitätsänderung, gezielte Prüfungen, Dokumentation und anschließende Aktualisierung derselben öffentlichen Testseite.

Online- und Bot-Partien erhalten keine Kategorienauswahl und behalten ihre bisherige Ziehung. Presets, Startchips, Blinds, Spielerzahlen, Pokerregeln, Aufdeckphasen, Punkte-/Potlogik und Bot-Verhalten erhalten. Keine Schwierigkeitseinstellung oder neue Verteilung, keine neuen Fragen, Übersetzungen, Bilder, Sounds, Animationen, Analytics oder Abhängigkeiten hinzufügen. Die bisherigen 390 aktiven Fragen und zwölf Ausschlüsse bleiben fachlich unverändert; die Auswahl ändert nur den erlaubten Pool der neuen Offline-Partie.

### 2. Spielstart und Kategorienzusammenfassung

Unterhalb der Spielerzahl und oberhalb der vorhandenen Vorbereitungshinweise einen kompakten, als Ganzes bedienbaren Bereich „Kategorien“ ergänzen. Bei zehn gewählten Kategorien: „Alle 10 Kategorien“ und „390 Fragen verfügbar“. Bei Teilmengen beispielsweise „6 Kategorien“ und „236 Fragen verfügbar“. Mengen stets aus tatsächlich spielbaren aktuellen Daten berechnen, nicht aus Notion-Gesamtzahl, Zielmengen oder fest eingebauten Zahlen. Singular/Plural korrekt ausgeben.

„Auswahl anpassen“ und ein dezenter Pfeil zeigen die Öffnungsmöglichkeit. Keine zwei ineinander verschachtelten Buttons. Die bestehende Auswahl von Preset und Spielerzahl bleibt beim Öffnen, Schließen und Übernehmen erhalten. Der Startknopf bleibt im Spielstart; die Dialogbestätigung startet keine Partie und zieht keine Frage.

Jeder bewusste Einstieg in die Einrichtung einer neuen Partie beginnt mit allen Kategorien. Während desselben Einrichtungsbesuchs bleibt die bereits übernommene Auswahl bei Änderungen der Spielerzahl oder Variante erhalten. Zurück zur Startseite verwirft den Einrichtungsentwurf; beim nächsten neuen Einrichten wieder alle Kategorien. Keine dauerhafte globale Vorliebe für spätere neue Partien einführen. Eine vorhandene laufende Partie darf durch das reine Bearbeiten eines Entwurfs nicht überschrieben werden; vorhandene Abbruch-/Neustartbestätigung bewahren.

### 3. Auswahldialog

Überschrift „Kategorien auswählen“, darunter „Wähle, was heute mitspielen soll.“; oben Aktion „Alle auswählen“ und Schließen-Symbol mit zugänglichem Namen. In bestehender fester Kategorienreihenfolge alle zehn Kategorien zeigen. Jede Zeile enthält einen Checkboxzustand, vollständigen Namen und aktuelle spielbare Fragenzahl. Gesamte Zeile gut antippbar, genau ein Zustandswechsel pro Bedienung. Namen nicht abschneiden; bei Bedarf umbrechen. Zugehörigkeit über stabile `categoryId` und die bestehende Daten-Kategorieliste, nicht über übersetzte Anzeigenamen oder Positionen zuordnen.

Bestehende Kategorien: Geografie; Geschichte; Food & Drinks; Wissenschaft & Natur; Technologie; Sport; Wirtschaft; Film & Musik; Mensch & Psychologie; Kurioses Wissen. Aktuelle Mengen 39/40/40/39/38/38/40/40/38/38; diese Werte nur als Abgleich des heutigen Datenstands verwenden, nicht als Implementierungskonstanten.

Goldene Häkchen und Umrandung für aktive Zeilen; abgewählte Zeilen mit leerem Kästchen und weiter gut lesbarem Text. Auswahl zusätzlich semantisch vermitteln, nicht nur über Farbe. Native beschriftete Checkboxen beziehungsweise gleichwertige zugängliche Zustände verwenden. Keine dekorativen Kategorieillustrationen.

Unter der Liste die laufend aktualisierte Zusammenfassung „6 Kategorien · 236 Fragen“ sowie „Gilt für diese Partie.“ und den goldenen Knopf „Auswahl übernehmen“ anbieten. „Alle auswählen“ setzt den Dialogentwurf auf alle Kategorien zurück; bereits vollständige Auswahl bleibt unverändert. Kein zusätzlicher Knopf „Alle abwählen“.

Mindestens eine Kategorie muss ausgewählt bleiben. Beim Versuch, die letzte abzuwählen, Auswahl erhalten und knapp „Mindestens eine Kategorie muss ausgewählt bleiben.“ erklären; Fokus erhalten und Meldung zugänglich ansagen. Kategorien ohne aktuell spielbare Fragen als „0 Fragen“ kenntlich machen und nicht neu auswählbar anbieten. Falls insgesamt kein spielbarer Inhalt vorliegt, keine Partie starten und verständlichen Fehler anzeigen, nicht still auf einen anderen Pool wechseln.

Änderungen sind zunächst Dialogentwurf. Erst „Auswahl übernehmen“ überträgt ihn auf das Setup und schließt den Dialog. X, Escape oder bewusstes Schließen ohne Bestätigung verwirft nur Dialogänderungen und erhält den zuvor übernommenen Setup-Stand. Kein unerwartetes Übernehmen beim Schließen. Wiederholtes Öffnen zeigt den übernommenen Stand. Fokus beim Öffnen sinnvoll setzen, im Dialog halten und nach Schließen zum Auslöser zurückführen. Vorhandene Modal-Kontextprüfung und Schutz vor Aktionen in zwischenzeitlich geänderten Partien erhalten.

### 4. Mobile Gestaltung

Bestehende Petrol-/Navy-/Gold-Gestaltung mit vorhandenen Schriften, Abständen und Rundungen fortführen. Die bestätigte Vorschau ist die visuelle Richtung, keine starre Pixelvorlage. Mindestens 44×44 CSS-Pixel pro wichtiger Bedienfläche, Fließtext mindestens 16px und reguläre Labels mindestens 14px. Sichtbare Tastaturfokusse, ausreichend Kontrast und reduzierte Bewegung berücksichtigen. Keine ausschließlich durch Hover zugängliche Funktion.

Auf dem Handy nahezu bildschirmfüllender Dialog mit sicher erreichbarer Überschrift/Schließen sowie Bestätigung; die Kategorienliste darf innerhalb des Dialogs scrollen. Bestätigung und letzte Kategorie dürfen sich nicht überdecken. Safe Areas, Hoch-/Querformat, kleine Höhe und größere Schrift berücksichtigen; bei Platzmangel zugängliches Scrollen zulassen. Keine Garantie, dass alle Kategorien bei jeder Schriftgröße ohne Scrollen passen. Kein horizontaler Seitenüberlauf; keine Textverkleinerung oder abgeschnittenen Namen zur Platzersparnis. Den übrigen Spielstart nicht neu gestalten; im Screenshot verkürzte Presetbeschriftungen sind kein Auftrag, bestehende Informationen zu entfernen.

### 5. Filter und Zufallsziehung

Beim bestätigten Start eine eindeutige, nichtleere, kanonisch sortierte Kopie der erlaubten Kategorie-IDs als Teil der Partie speichern. Setup und Dialog nach Start dürfen diesen Satz nicht mehr verändern. Gilt über alle Fragen und Wiederholungsbestätigungen bis zum Partieende. Keine Kategorieänderung während einer laufenden Partie anbieten.

Den Kategorienfilter zusätzlich zu bestehenden Qualitäts-/Modus-/Sperrregeln anwenden und vor der Auswahl unbekannter beziehungsweise alter Fragen sowie vor Wiederholungsprüfung berücksichtigen. Erste Frage, nächste reguläre Frage, Ersatz nach Überspringen, nach Meldung gesperrte Fragen und bewusst bestätigte Wiederholungen müssen denselben Satz respektieren. Der Filter darf die vorhandene Historie weder löschen noch neu schreiben, solange keine Frage tatsächlich gezogen wird. Preset-/Spielerwahl und Dialogbedienung ändern weder Historie noch Timer, Frage oder gespeicherte Partie.

Mit allen Kategorien ist die Ziehungssemantik zum bisherigen Stand gleich: dieselben Kandidaten, Historienprioritäten, Sperren und Ergebnisse bei gleichem Zufallswert. Bei einer Teilmenge dieselbe bestehende Logik innerhalb des gefilterten Pools verwenden, keine neue Gleichverteilung nach Kategorien, garantierte Kategorienrotation oder Schwierigkeitsgewichtung. Außerhalb der Teilmenge liegende Fragen werden nicht ersatzweise zugelassen.

Sind alle erlaubten, ungesperrten Fragen in dieser Partie verbraucht, bestehende Wiederholungsbestätigung anbieten; sie erlaubt nur Wiederholungen aus den gewählten Kategorien. Einen kurzen Bezug auf den „gewählten Kategorien“ geben, damit der kleinere Vorrat verständlich ist. Sind alle Fragen des erlaubten Pools gesperrt oder nicht mehr verfügbar, bestehenden leeren Pool sicher und verständlich behandeln; Wiederholungsbestätigung hebt Sperren nicht auf. Keine Endlossuche, kein automatisches Wiederholen und kein Zugriff auf abgewählte Kategorien.

### 6. Speicherung und Altstände

Auswahl zusammen mit dem neuen Partiestand atomar im selben bestehenden Speicher ablegen, nicht als ausschließlich lokale Anzeigepräferenz oder lose zweite Datei. Reload, Startseite/Fortsetzen, Pause/Fortsetzen, Browser-Neuöffnung und regulärer Phasenwechsel erhalten sie. Der Fragen-Snapshot einer laufenden Hand wird weder ersetzt noch nachgeladen. Deutsch/Vietnamesisch, Quellstandsprüfung, Hinweise und Antwort bleiben unverändert gekoppelt.

Legacy-Spielstände mit bisherigem Zustandsschema1 und ohne Kategorienfeld bleiben mit allen Kategorien zuverlässig fortsetzbar. Nicht allein durch Laden einen neuen Filter hineinmigrieren oder gespeicherte Fragen umschreiben. Neue Offline-Partien verwenden Zustandsschema2 mit verpflichtendem validiertem Kategorie-ID-Satz, auch wenn alle Kategorien gewählt sind; neue Anwendung liest beide Versionen. Das ist eine Formatversion des gespeicherten Zustands, keine neue IndexedDB-Datenbank oder notwendige Änderung der bestehenden IndexedDB-Versionsnummer. Historische Entwicklungspakete nicht als Implementierungsort verwenden.

Leere, doppelte, unbekannte oder falsch typisierte Kategorie-IDs in neuem Startbefehl oder schema2-Stand sicher zurückweisen. Ein fehlender Filter in schema2 ist ein ungültiger Stand; nur echte Legacy-schema1-Stände haben die Semantik „alle Kategorien“. Beschädigte Daten nicht löschen oder still durch „alle“ ersetzen. IDs an der bekannten Kategorie-Identität prüfen; fehlende aktuelle Fragen einer weiterhin bekannten Kategorie bedeuten einen gegebenenfalls leeren Pool, keinen Kategorienwechsel.

Versionsvergleich, idempotente Befehle, Transaktionsabbruch, sichtbare Speicherfehler und bewusster Sitzungsmodus erhalten. Alte bereits geöffnete Clients und ein Rückschritt zur alten Anwendung dürfen schema2 nicht als schema1 bearbeiten oder den Filter verlieren; ihre vorhandene Schema-Verweigerung nutzen und mit tatsächlichem Alt-Client gezielt testen. Unbekannte zukünftige Versionen weiterhin ablehnen. Keine Änderung an Online-D1, Raumzuständen, Netzwerkzugang oder privaten Schätzungen.

Neue Fragen in bereits gewählten Kategorien dürfen bei späterem regulärem Ziehen wie bisher aus dem aktualisierten Bestand kommen. Neu hinzukommende andere Kategorien werden nicht automatisch einer gespeicherten schema2-Auswahl hinzugefügt. Bestehende Legacy-Partien behalten die ursprüngliche Semantik „alle Kategorien“.

### 7. Datenerfassung und fachliche Grenzen

Nur den erforderlichen Kategorie-ID-Satz der lokalen Partie speichern. Keine Personen-/Familienprofile, Serverübertragung, externe Dienste, Telemetrie oder neues Dashboard. Globale Fragenhistorie, lokale Meldungen und Sperren nach bisherigen Regeln erhalten. Notion-Fragendatenbank, fachliche Qualitätsregeln, deutsche/VI-Texte, Revisionen, Quellen, Präzisionskarte und Bilder unverändert. Spielbare Zählmengen aus derselben bestehenden Freigabelogik wie die Ziehung ableiten; ausgeschlossene IDs nicht durch den Kategorienfilter wieder aufnehmen.

### 8. Abnahmekriterien und risikogerechter Prüfplan

- Neuer Offline-Spielstart: alle zehn Kategorien/390 aktuell spielbare Fragen; gezeigte Sechserauswahl/236 Fragen; Einzelkategorie mit korrekter Menge. Counts, Singular/Plural und stabile IDs prüfen. Alle auswählen, Übernehmen, Öffnen/X/Escape, letzte Kategorie, Null-Pool, Preset-/Spielerwechsel, Zurück und neue Partie als konkrete Bedienfälle.
- Automatisierte Filterverträge für jede der zehn Einzelkategorien und repräsentative Teilmenge. Sämtliche Ziehpfade einschließlich Start, nächster Hand, Skip, Meldung/Sperre und bestätigter Wiederholung prüfen. Mit kleinem Testpool Erschöpfung, alle gesperrt und Datenentfall prüfen. Keine Frage außerhalb des Filters; keine unerlaubte Wiederholung.
- „Alle“ gegenüber bisherigem Algorithmus mit identischer Historie, Seen/Sperren und festen Zufallswerten vergleichen. Bestehende Qualitäts- und Release-Schranken sowie zwölf Ausschlüsse unverändert nachweisen. Filter invalid/leer/doppelt/unbekannt zurückweisen; Startabbruch verändert weder Zustand noch Historie.
- Bestehende Wiederherstellungsverträge beibehalten, um schema1/schema2 gezielt ergänzen: gleiche Frage/Phase/Filter nach Reload/Pause/Fortsetzen, Snapshot über Datenupdate erhalten, ungültige Filterstände ohne Überschreiben ablehnen, Mehrtab/CAS und Speicherfehler erhalten. Alt-Client kann schema2 nicht fortsetzen oder überschreiben. Echte IndexedDB zusätzlich gezielt im Browser prüfen.
- Quick/Standard/Deep Stack mit reduziertem Pool anhand repräsentativer Start-/Handabschluss-/Blinds-Fälle prüfen; Phasenschutz, Fold, All-in, Skip, Poolerschöpfung und zweisprachige Anzeige in passenden bestehenden Verträgen wiederverwenden. Keine pauschale zusätzliche Stichwerk-Matrix für Crosspoke; erforderliche Offline-Vertragsfälle nicht als bloße UI-Aufgabe auslassen.
- Bestehende fünf Skripte `check-sync.cjs`, `check-question-update.cjs`, `check-question-pool.mjs`, `check-restoration.cjs` und `check-bilingual.cjs`, bestehende Online-/Bot-/Chip-/Tischsuite, Worker-Build und `git diff --check` ausführen. Tests für die neue Funktion ergänzen, keine bestehenden Absicherungen entfernen. Online und Bots weiterhin vollständiger Pool ohne Filteränderung.
- Tatsächliche Browserbedienung bei320×568,390×844, Desktop1280×720 und200% Textgröße: geschlossene Zusammenfassung und offener Dialog, Scrollen bis letzte Kategorie, Übernehmen/Schließen/Fokus, Ausgewählt-Markierung und erreichbarer Startknopf. Lange Kategorien vollständig lesen können; keine horizontalen Überläufe. Repräsentative echte Screenshots liefern. Physische Geräte-/Safari-/Gruppenabnahme nur nennen, wenn tatsächlich erfolgt.

### 9. Veröffentlichung und Rückkehr

Erst nach ausdrücklicher Freigabe dieser vollständigen Promptfassung programmieren. Nach bestandenen erforderlichen Prüfungen dieselbe öffentliche Crosspoke-Testversion1.0 unter https://crosspoke-test.do-peter.chatgpt.site aktualisieren. Site-ID `appgprj_6b088e014a708191901daa5359dc984d`, Adresse, öffentlicher Zugang und Online-D1 erhalten. Keine neue Site oder sichtbare Versionsnummer. Ein technischer Sicherungsstand in GitHub/Sites ist weiterhin erwünscht.

Rückkehr vorher konkret prüfen: Sites23 kennt schema2 nicht und darf daher nicht als voll kompatibler Rollback für neue Partien ausgegeben werden. Im Fehlerfall bevorzugt kompatible Vorwärtskorrektur oder eine rückgebaute UI bei erhaltenem schema2-/Filter-Lesekern. Bei einem unvermeidbaren Rückschritt bleiben neue Speicherstände unverändert, werden sicher abgewiesen und erst mit kompatibler Anwendung wieder fortgesetzt. Kein stilles Downgrade, keine Löschung oder Aufhebung der Kategorienauswahl.

Mac, Notion-Vision, GitHub und Sites-Ergebnis gezielt manuell abgleichen; keine automatische Synchronisierung behaupten. GitHub-Commits mit `[skip render]`, Render nicht aktiv aktualisieren. Idee/Prompt/Freigabe/Umsetzung/Tests/Veröffentlichung nur im zuständigen Vision-Eintrag dokumentieren; Notion Change Log pflegt der Nutzer selbst. Lokalen Prüfbericht, HANDOVER und ZUSAMMENFASSUNG aktualisieren, bestätigten Testlink und tatsächliche Prüfgrenzen zurückgeben.

## Freigabe und aktueller Status

- Idee und gezeigte Designrichtung: vom Nutzer positiv bestätigt.
- Auftrag dieses Schritts: vollständigen Prompt und Vision-Eintrag erstellen.
- Umsetzungsprompt Fassung1: erstellt; ausdrückliche Umsetzungsfreigabe offen.
- Spielcode/Schema/Sites: in diesem Planungsschritt unverändert, keine neuen Spieltests oder Veröffentlichung erforderlich.
- Nächster Schritt: Freigabe dieser konkreten Fassung, danach begrenzte Umsetzung und Prüfung.
