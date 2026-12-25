## Ausdrückliche Freigabe · 25.12.2026

Der Nutzer hat Fassung1 mit „freigegeben“ zur Umsetzung, Prüfung und Aktualisierung derselben öffentlichen Testversion bestätigt. Frühere Hinweise auf offene Freigabe im erhaltenen Prompt sind historisch.

# Skip 001 – Offline nur vor Hinweis 1

Vision: https://app.notion.com/p/441f73ae951f81e09404da3c0eb22bf0 .

Stand: 25.12.2026. Umsetzungsprompt Fassung1 zur ausdrücklichen Nutzerfreigabe. Dieser Auftrag erstellt Idee und Prompt; noch keine Spielcodeänderung oder Veröffentlichung.

## Idee und verbindliche Entscheidung

Im Offline-Spiel soll eine Frage direkt auf der Fragenanzeige übersprungen werden können, ohne sie durch alle Hinweis- und Antwortphasen klicken zu müssen. Ein Tippen auf „Frage überspringen“ wechselt unmittelbar zu einer neuen passenden Frage, ohne Bestätigungsdialog und ohne weitere Hinweise oder die Lösung der alten Frage zu zeigen.

Die jüngste Nutzerentscheidung schränkt dies ausdrücklich ein: **Überspringen ist nur vor dem Aufdecken von Hinweis1 erlaubt. Sobald Hinweis1 geöffnet wurde, ist Skip für diese Frage nicht mehr möglich – weder über den sichtbaren Button noch über das Menü.** Keine Sonderausnahme über die Meldung einer Frage vorsehen.

Die zunächst gezeigte Designvorschau enthält links einen dezenten Skip-Button unter der primären Aufdeckaktion. Diese Platzierung dient als Designrichtung. Die rechte Vorschau mit einem Skip-Button in der Hinweisphase ist durch die jüngste Entscheidung überholt und darf nicht umgesetzt werden. Es ist keine neue Vorschau oder ein neuer Bildasset für das Spiel beauftragt.

## Bestandsprüfung

Aktive Arbeitskopie: `/Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke`, Ausgangscommit `ce5c83b7530e49dcfa96b1efba8cfc661a461a7d`. Öffentliche Testversion1.0: https://crosspoke-test.do-peter.chatgpt.site, Sites24. 390 spielbare Fragen,20 Bilder,390 zusätzliche vietnamesische Offline-Fassungen; zwölf ausgeschlossene IDs bleiben ausgeschlossen. Kategorienauswahl pro Offline-Partie ist umgesetzt.

Der aktive Offline-Code in `index.html` besitzt bereits einen Menüpunkt „Frage überspringen“. Er öffnet bisher den Dialog „Frage ersetzen?“ mit Rücknahmebestätigung für die physischen Einsätze. Der bestehende Skip-Zweig erlaubt derzeit auch Hinweis-/Antwortphasen, solange die Hand nicht „settled“ ist. Er sperrt die alte Frage für die Partie, zieht über denselben kategoriengefilterten Folgepfad eine Ersatzfrage und erhöht die abgeschlossenen Hände nicht. UI und Core müssen daher gemeinsam angepasst werden; ein zusätzlicher sichtbarer Button allein reicht nicht.

Bestehender Hauptaktionsschutz verwendet eine kurze450ms-Sperre gegen schnelle Mehrfachbetätigung für Aufdecken/Handabschluss. Atomare Speicherung, Versionsvergleich, idempotente Befehle und Modal-Kontextprüfung bestehen. Neue Offline-Spielstände verwenden Zustandsschema2 mit Kategorie-ID-Satz; echte schema1-Altpartien bleiben mit allen Kategorien fortsetzbar. Online-/Bot-Implementierung ist separat.

Im Vision Board wurde kein bestehender Skip-/Überspringen-Eintrag gefunden. „Skip 001“ ist frei. Historische Entwicklungspakete bleiben erhalten.

## Definition/Prompt – Fassung 1

### 1. Ziel und Umfang

Ergänze ausschließlich im Offline-Modus der bestehenden Crosspoke-Testversion1.0 eine unmittelbar bedienbare Skip-Aktion auf dem Fragenbildschirm und begrenze alle Offline-Skip-Zugänge auf die reine Fragenphase vor Hinweis1. Ein Tippen ersetzt die Frage ohne Bestätigung und ohne Aufdeckung. Die Freigabe dieser vollständigen Fassung autorisiert die begrenzten Änderungen an Offline-Anzeige, Menü, Aktionsbehandlung und Core-Phasensperre sowie erforderliche Prüfungen, Dokumentation und Aktualisierung derselben öffentlichen Testseite.

Online-/Bot-Modus, Karten-/Pokerregeln, Startchips, Blinds, Spielerzahl, Kategorienauswahl, Schwierigkeitsverteilung und fachlicher Fragenbestand bleiben erhalten. Keine neuen Fragen, Übersetzungen, Bilder, Sounds, Haptik, Analytics, Fremddienste oder Abhängigkeiten. Keine zusätzliche Spielvariante, Rückgängig-Funktion oder freie Phasenwahl einführen.

### 2. Sichtbarer Button und Bedienung

Auf der aktiven Offline-Fragenanzeige direkt unter der primären Aktion „Hinweis1 aufdecken“ einen sekundären Button „Frage überspringen“ anbieten. Bestehende Gold-/Navy-Gestaltung erhalten: dezenter Umriss und gut lesbarer Text, optional kleines vorhandenes beziehungsweise schlichtes Skip-Symbol. Die goldene Aufdeckaktion bleibt visuell dominant. Mindestbedienfläche44×44CSS-Pixel, deutliche Tastaturfokusmarkierung und verständlicher zugänglicher Name. Keine reine Symbolschaltfläche und keine rote Gefahrenoptik.

Der Knopf ist nur sichtbar und bedienbar, wenn die lokale Partie aktiv ist, eine konkrete reguläre Frage vorliegt und die Phase exakt `question` ist. Kein Skip bei Pause, wartendem/leerem Pool, bereits abgeschlossenem oder abgebrochenem Spiel, vorzeitig beendetem Fold, All-in-Auflösung, Hinweis1, Hinweis2 oder Antwort. „Frage erklären“ als neutraler Kontext sowie Sprachwahl Deutsch/Vietnamesisch sind keine Hinweisfreigabe und ändern die Skip-Verfügbarkeit nicht.

Sobald Hinweis1 regulär geöffnet wird, den Skip-Button vollständig entfernen, nicht ausgegraut stehen lassen. Er kehrt für dieselbe Frage nicht durch Pause/Fortsetzen, Reload, Rückkehr zur Startseite, Sprachwechsel oder Wiederherstellung zurück. Erst die reine Fragenphase einer neuen regulären Frage darf Skip wieder anbieten. Keine Möglichkeit schaffen, Hinweise zurückzusetzen, um die Sperre zu umgehen.

Der optionale kurze Hilfstext „Neue Frage, gleiche Runde.“ aus der Vorschau darf direkt unter dem Button stehen, wenn er den kompakten Fragebereich nicht unnötig verlängert. Keine neue Warnkarte, Pflichtbestätigung oder modale Erklärung. Vorhandene Inhalte und primäre Aktion bleiben erreichbar; bei langen oder zweisprachigen Fragen vertikales Scrollen zulassen statt Texte oder Bilder abzuschneiden.

### 3. Menü und Fragenmeldung

Im Menü „Weitere Spielaktionen“ denselben Skip-Zugang nur dann zeigen, wenn auch der direkte Button zulässig ist. Beide bedienen genau denselben zentralen Aktionspfad. Auch der Menüpunkt ersetzt sofort ohne Bestätigungsdialog. Keine verdeckte zweite Aktion „Frage ersetzen“ als Umgehung erhalten.

„Frage melden“ weiterhin als eigene lokale Meldung anbieten, soweit es bisher zulässig ist; eine Meldung deckt nichts auf und ersetzt nicht automatisch. Den bisherigen Meldedialogtext, der uneingeschränkt ein Überspringen anbietet, phasengerecht anpassen: Nach Hinweis1 nicht mehr auf eine dort gesperrte Skip-Aktion verweisen. Die bestehende Sperrmarkierung durch Meldung bleibt erhalten und ist keine Erlaubnis, eine bereits begonnene Hinweisrunde auszutauschen.

### 4. Core-Regel und sicherer Zustandswechsel

Die Skip-Zulässigkeit nicht nur im DOM prüfen. Auch im aktiven Offline-Core vor jedem Skip die aktive Partie, eine vorhandene reguläre Frage ohne Wartezustand und exakt die Fragenphase verlangen. Unzulässiger Skip nach Hinweis1 oder in anderen ausgeschlossenen Zuständen muss ohne gespeicherte Änderung, Ersatzfrage, Sperr-/Historienänderung oder Rundenzähleränderung scheitern. Die vorhandene Core-Transaktionslogik verwenden.

Die alte Pflicht zur UI-Rücknahmebestätigung entfernen; keinen erfundenen Nachweis einer vom Nutzer bestätigten Chiprückgabe erzeugen. Das bisherige Feld `confirmedRefund` darf im Offline-Skip-Pfad keine erforderliche Nutzerbestätigung mehr darstellen. Veraltete interne Aufrufer beziehungsweise Tests im freigegebenen Offline-Umfang konsistent anpassen; ein gegebenenfalls noch mitgesendetes altes Flag hebt die neue Phasensperre niemals auf. Eine nach Hinweis1 direkt ausgelöste Skip-Aktion muss auch mit diesem Flag zurückgewiesen werden.

Beim erlaubten Skip die alte Frage wie bisher für die laufende Partie sperren und genau eine Ersatzfrage über den vorhandenen Auswahlpfad ziehen. Kategorie-ID-Satz der Partie, Qualitätsstatus, bereits gezeigte Fragen, globale Historienpriorität und weitere Sperren beachten. Die alte Frage in der bisherigen Gezeigt-Historie belassen; keinen zweiten Aufruf für dieselbe Anzeige zählen. Sperre nicht als globale Löschung oder dauerhafte Sperre für alle künftigen Partien behandeln. Keine zusätzliche Fehlermeldung oder Fehlerstatistik allein wegen eines freiwilligen Skips anlegen.

Eine ausgewählte Ersatzfrage startet bei `question` mit ihren eigenen Inhalten; keine Texte, aufgeklappten Kontexte/Erklärungen oder Bildfehlermeldungen der alten Frage übernehmen. Weitere Hinweise, Antwortwert, Erklärung und Quellen der übersprungenen Frage weder kurz aufblitzen lassen noch in verstecktes HTML/ARIA schreiben. Die neue Frage erhält dieselbe vorhandene Aufdecklogik; ein Überspringen ruft nicht mehrfach „advance“ auf.

### 5. Runde, Blinds und physische Chips

Überspringen ist ein Austausch der aktuellen Frage, kein regulärer Handabschluss. Abgeschlossene-Hände-Zähler, Rundennummer, Blindstufe, Spielerzahl und Dealer-/Blindposition am physischen Tisch nicht weiterschalten. Kein Winner-/Potabschluss und keine neue Blind-Erhöhung auslösen. Bestehende genaue Rücknahme-/Ersatzlogik erhalten.

Die App verwaltet im Offline-Modus keine tatsächlichen Chipbewegungen. Falls bereits Chips gesetzt wurden, werden sie für die Ersatzfrage am Tisch zurückgenommen und die Schätzungen neu notiert; daraus entsteht kein zusätzlicher Bestätigungsdialog und keine digitale Behauptung, die App habe Chips zurückgebucht. Falls ein entsprechender Satz im vorhandenen Offline-Regeltext angepasst werden muss, knapp und sachlich dort erläutern. Keine neue Rückfrage oder Pflichtaktion als Ersatz für die ausdrücklich abgewählte Bestätigung einführen.

### 6. Mehrfachklicks, konkurrierende Aktionen und Fehler

Skip in den vorhandenen Schutz gegen rasche doppelte Hauptaktionen einbeziehen. Ein einzelnes Antippen, Doppeltippen oder eine Enter-Wiederholung darf nicht versehentlich mehrere neue Fragen nacheinander überspringen. Während laufender Speicherung alle betroffenen Aktionen gegen erneute Verarbeitung schützen. Keine künstliche Aufdeckanimation oder lange Ladepause einführen.

Konkurrierende Betätigung von Skip und Hinweis1 sowie veraltete Menü-/Tabzustände müssen anhand der aktuellen Partienversion entschieden werden. Wird Hinweis1 zuerst gespeichert, ist ein alter Skip-Befehl unwirksam. Wird Skip zuerst gespeichert, darf ein veralteter Hinweis1-Befehl nicht den ersten Hinweis der neu gezogenen Frage öffnen. Bestehende erwartete Versionsnummern und idempotente Befehls-IDs verwenden; keine stale Aktion automatisch gegen einen frisch geladenen Stand erneut ausführen. Kurze lokale Mehrfachklicksperre muss beide Aktionen abdecken.

Zustandswechsel erst nach erfolgreicher atomarer Speicherung anzeigen. Scheitert der Commit, bleiben Frage, Phase, Filter, Sperren, Historie und Zähler auf dem zuletzt bestätigten Stand; bestehende verständliche Speicherfehleranzeige und Wiederholungsmöglichkeit erhalten. Kein weiterer automatischer Ziehversuch nach einem Speicherfehler.

Ist innerhalb der gewählten Kategorien keine neue zulässige Frage verfügbar, vorhandenen Zustand für ausgeschöpften beziehungsweise leeren Pool verwenden. Kein automatischer Wechsel zu abgewählten Kategorien und kein stilles Aufheben von Sperren. Die vorherige Frage dabei nicht als Antwort anzeigen. Eine bestehende bewusste Wiederholungsbestätigung für den Fragenpool ist eine eigene Entscheidung und wird durch „kein Skip-Bestätigungsdialog“ nicht abgeschafft. Gesperrte Skip-Fragen bleiben auch bei erlaubter Wiederholung gesperrt.

### 7. Wiederherstellung, Sprachen und Abgrenzung

Bestehende schema1-/schema2-Spielstände, Filter und gespeicherte Frage-Snapshots weiter lesen und atomar schreiben. Für diesen begrenzten Phasenschutz keinen weiteren Speicherschemawechsel oder IndexedDB-/D1-Umbau vorsehen. Nach Reload einer Fragenphase Skip anbieten; nach Reload einer bereits geöffneten Hinweisphase nicht. Nach einem erfolgreich gespeicherten Skip dieselbe Ersatzfrage fortsetzen, nicht erneut ziehen.

Die proPartie aktivierte vietnamesische Zusatzanzeige erhalten. Übersetzungen der Ersatzfrage weiterhin nur bei passender ID/Quellrevision zeigen; die alte Übersetzung nicht übernehmen. Skip-Button und Menü bleiben wie die bisherigen Menüs deutsch. Kein neuer Übersetzungsbestand erforderlich. Bestehende20 Fragebilder, Proportionen, Alttexte und Ladefehlerbehandlung erhalten.

Keine neue Serverdatenerfassung, kein Dashboard und keine Telemetrie. Lokale Meldungen und vorhandene Historie nach bisherigen Regeln erhalten. Historische Entwicklungspakete unverändert. Die neue Regel gilt in der aktualisierten Anwendung; bereits geladene alte App-Stände kennen sie noch nicht und müssen neu geladen werden. Keine rückwirkende Durchsetzung in unverändert laufenden Alt-Clients behaupten.

### 8. Abnahme und risikogerechte Prüfung

- Direkter Button und Menü in Fragenphase sichtbar; genau ein sofortiger Wechsel ohne Dialog. Kein Hinweis-/Antwortinhalt der alten Frage, neue Phase `question`; aktuelle Kategorien, Sperren und Historienpriorität respektiert. Zähler/Blinds unverändert.
- Nach Hinweis1, Hinweis2 und Antwort weder direkter noch Menü-Skip; direkte Core-Skip-Befehle einschließlich altem `confirmedRefund` werden ohne Zustandsänderung abgewiesen. Pause, Fold, All-in, Pool-Wartezustand, beendete Partie und Abbruch gezielt prüfen.
- Meldung vor/nach Hinweis1, phasengerechter Meldetext, kein automatisches Ersetzen und keine Umgehung der Skip-Sperre. Filter mit einer Kategorie, repräsentativer Teilmenge und allen Kategorien; leerer/gesperrter Pool und bestehende Wiederholungsentscheidung prüfen.
- Doppeltippen/Enter-Wiederholung, Skip gegen Hinweis1, zwei Tabs mit derselben Ausgangsversion und idempotente Befehle gezielt prüfen. Nach erfolgreicher erster Aktion darf die zweite stale Aktion weder eine weitere Frage überspringen noch einen Hinweis der Ersatzfrage öffnen. Fehlgeschlagener Commit verändert keinen bestätigten Zustand.
- Reload/Fortsetzen nach Skip erhält Ersatzfrage und Sprachwahl, nach Hinweis1 bleibt Skip gesperrt. schema1-Altpartie und schema2 mit Kategorienfilter gezielt in bestehenden Wiederherstellungsverträgen prüfen; echte IndexedDB zusätzlich für die betroffenen Übergänge verwenden.
- Bestehende sechs Skripte `check-sync.cjs`, `check-question-update.cjs`, `check-question-pool.mjs`, `check-restoration.cjs`, `check-bilingual.cjs`, `check-categories.cjs`, bestehende Online-/Bot-/Chip-/Tischsuite, Worker-Build und `git diff --check` ausführen. Relevante Skip-/Phasenverträge ergänzen; bestehende Skip-Tests auf den neuen bestätigungsfreien Ablauf anpassen, keine übrigen Sicherungen entfernen.
- Browser320×568,390×844, Desktop1280×720 und große Schrift200% anhand passender Fälle: Button auffindbar/erreichbar, primäre Aktion dominant, keine horizontalen Überläufe, Verhalten bei langer oder zweisprachiger Frage und Bildfrage. Hinweis1 entfernt den Button auch aus dem Menü. Repräsentativen echten Screenshot der Fragenphase und der nun Skip-freien Hinweisphase liefern.
- Presets anhand passender Zähler-/Blindgrenzfälle wiederverwenden; keine zusätzliche pauschale Stichwerk-Massensimulationsmatrix auf Crosspoke übertragen. Tatsächliche Browser-/Speicherprüfung, automatisierte Tests und offene physische Geräte-/Gruppenprüfung getrennt dokumentieren.

### 9. Freigabe, Veröffentlichung und Rückkehr

Erst nach ausdrücklicher Nutzerfreigabe dieser vollständigen Fassung programmieren. Nach bestandenen erforderlichen Prüfungen dieselbe öffentliche Crosspoke-Testversion1.0 unter https://crosspoke-test.do-peter.chatgpt.site aktualisieren. Site-ID `appgprj_6b088e014a708191901daa5359dc984d`, URL, öffentlicher Zugang und Online-D1 erhalten. Keine neue sichtbare Versionsnummer oder neue Site.

Vorherigen Sites24-Stand als technischen Rückkehrpunkt dokumentieren; er unterstützt die bestehenden Kategorien-Spielstände, besitzt aber die frühere großzügigere Skip-Regel und den Bestätigungsdialog. Ein Rollback dorthin ist daher keine fachlich identische Fortsetzung der neuen Regel. Bevorzugt kompatibel vorwärts korrigieren beziehungsweise Phasensperre bei einem UI-Rückbau erhalten. Keine Speicherstände löschen oder Filter aufheben; bekannte Einschränkungen bereits geladener Alt-Anwendungen offen benennen.

Mac, Notion-Vision, GitHub und Sites-Ergebnis gezielt manuell abgleichen; keine automatische Synchronisierung behaupten. GitHub-Commits mit `[skip render]`, Render nicht aktualisieren. Nur diesen Vision-Eintrag für Idee/Prompt/Freigabe/Umsetzung/Tests/Veröffentlichung pflegen; Notion Change Log bleibt beim Nutzer. Lokalen Prüfbericht, HANDOVER und ZUSAMMENFASSUNG aktualisieren, bestätigten Testlink und tatsächliche Prüfgrenzen zurückgeben.

## Freigabe und aktueller Status

- Nutzerentscheidung: keine Skip-Bestätigung; Skip nur vor Hinweis1, danach auch im Menü gesperrt.
- Umsetzungsprompt Fassung1: erstellt, ausdrückliche Umsetzungsfreigabe offen.
- Spielcode, Fragenbank, Speicher und Testseite in diesem Planungsschritt unverändert.
- Reine Dokumentation: keine neuen Spieltests oder Veröffentlichung erforderlich. Nächster Schritt ist die Freigabe dieser konkreten Fassung.
