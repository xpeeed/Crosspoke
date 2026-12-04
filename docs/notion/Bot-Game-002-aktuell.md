Here is the result of "fetch" for the Page with URL https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708 as of 2026-12-04T08:50:50.187Z:
<page url="https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708" icon="📱">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Online","Freigabe":"Bestätigt","Horizont":"Short-Term","Name":"Bot Game 002","Quelle":"https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221","Status":"Umgesetzt","url":"https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"📱"}</iconMetadata>
<content>
## E1 Fassung 2 freigegeben · <date start="2026-12-04" />

Ausdrücklich mit „Freigegeben“ bestätigt. Umsetzung, Prüfung und Aktualisierung derselben öffentlichen Testseite beauftragt. E1-Freigabe ersetzt die offenen Angaben im nachfolgenden historischen Prompt. Umsetzung, Prüfung und Veröffentlichung von E1 Fassung 2 abgeschlossen. Nachfolgende offene Promptformulierungen sind historische Freigabebelege. Change Log bleibt unverändert.

<toggle heading="h2">
Ergänzung E1 – Umsetzungsprompt Fassung 2 zur Freigabe · <date start="2026-12-04" />

Idee und Prüfung um die fünf besprochenen Optimierungen ergänzt. Diese Fassung ersetzt den vorherigen E1-Entwurf. Bot Game 002 Fassung 1 bleibt abgeschlossen; E1 Fassung 2 ist noch nicht zur Programmierung freigegeben.

## Ziel und geprüfter Ausgangspunkt

Optik der Crosspoke-Kopfzeile vereinheitlichen und die zentrale Fragefläche besser nutzen. Nutzer wünscht goldene Drei-Punkte-Aktionen im gleichen Stil wie das Haus sowie Entfernung von „Inhalt vergrößern“. Ergänzend wurden Fragetextpriorität, inhaltsbezogene Scrollstände, adaptive Bildhöhe, dezente Scrollanzeige und kurze Einheitenanzeige besprochen.

Codeprüfung: Fragetext steht bereits vor dem Bild. Dass das neue Foto nur die Harfe zeigt, beweist deshalb keinen neuen Textverlust; die Ansicht könnte bereits nach unten gescrollt sein. Die gemeinsame Wiederherstellung von data-scroll="content" übernimmt derzeit jedoch Scrollpositionen ohne Inhaltsidentität. Das birgt das Risiko, dass eine neue Frage/ein neuer Hinweis mit fremdem alten Scrollstand beginnt. Dies gezielt reproduzieren und beheben, nicht als bereits vollständig reproduzierten Gerätefehler darstellen.

Vor Umsetzung aktuelle [AGENTS.md](http://AGENTS.md), vollständige Projektanweisungen, HANDOVER/Zusammenfassung und diesen Eintrag lesen. Aktive Kopie: /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Technische Basis: bestehender Bot-Game-002-Stand, öffentliche Testversion 1.0, intern Sites-Version 19. Neuere Nutzeranweisung: Notion ausschließlich Vision Board; Change Log nicht anfassen.

## 1. Einheitliche Kopfzeile

Haus und Drei-Punkte-Menü beide goldfarben wie bisher das Haus, ohne dauerhaften Rahmen, gefüllte Buttonfläche oder Schatten. Gleiches 22px-Symbolraster und optisch ausgewogene Strich-/Punktgröße, identische mindestens 44×44px große Klickflächen, gleiche Ausrichtung und passende Abstände. Symbol und Klickfläche getrennt behandeln: unsichtbare größere Trefferfläche erhalten. Sichtbare Fokusmarkierung, zugängliche Namen „Startseite“/„Weitere Aktionen“, aria-expanded und bestehende Navigation/Menüfunktionen bewahren. Nur Crosspoke-Kopfzeile ändern; äußere Browser-/App-Bedienelemente bleiben außerhalb des Auftrags.

## 2. Vergrößern-Button entfernen und Höhe freigeben

„Inhalt vergrößern“ und manuellen Rückwechsel „Zur Tischansicht“ einschließlich unnötiger manueller Lesemoduszustände/-Ereignisse entfernen. Zugehörige CSS-Regeln und Tests sauber anpassen, keine wirkungslosen Schalter belassen.

Zentrales Grid und Höhenberechnung auf die verbleibenden Elemente umstellen: keine leere fünfte Zeile, reservierte Buttonhöhe oder überzählige Abstände. Frei werdenden Platz dem ausgewählten Inhalt geben. Automatischen platzabhängigen Fallback mit Spielerleiste und mindestens 120px Inhaltsbereich ausdrücklich erhalten. Er ist unabhängig vom entfallenden manuellen Lesemodus. Kleine Viewports/große Schrift dürfen zugänglich vertikal scrollen.

## 3. Frage priorisieren und Scrollstände trennen

Kategorie und Fragetext bleiben vor dem optionalen Bild. Neue Frage startet oben, sodass der Fragetext zuerst erscheint; keine automatische Verschiebung zum Bild, keine weggeblendete Frage zur Platzersparnis.

Scrollposition lokal nach Raum/Runde beziehungsweise tatsächlicher Frage und ausgewählter Inhaltsseite unterscheiden. Bei erstmals aufgedecktem oder erstmals geöffnetem Hinweis/Lösung oben beginnen. Bei normalem Poll, eigener Aktion, Botzug oder geöffnetem/geschlossenem Menü denselben Inhalt am bisherigen Lesestand erhalten. Bewusstes Zurückblättern zu bereits gelesener Frage/Hinweis darf dessen eigenen bisherigen Scrollstand wiederherstellen; niemals den Stand einer anderen Inhaltsseite übernehmen. Neue Runde/Ersatzfrage/Raumwechsel verwirft nicht mehr passende Einträge; Speicher begrenzen. Keine dauerhafte Browser-/Serverdatenerfassung dafür nötig.

Bisherige automatische Auswahl neu freigegebener Hinweise, manuelle Seitenwahl, Fokus, Schätzentwurf und Panel-Exklusivität erhalten. Änderungen dürfen nicht zu Sprüngen bei jedem Poll oder nach Bildladeereignissen führen. Nur bereits veröffentlichte View-Inhalte verwenden; keine verborgenen Hinweise/Lösung für Messungen in DOM/ARIA einsetzen.

## 4. Bildhöhe anpassen

Bildgröße an nutzbare zentrale Höhe und Breite anpassen, damit Orientierung und Fragetext gemeinsam besser nutzbar sind. Bestehende Bilder unverändert verwenden. Seitenverhältnis und vollständiges Motiv erhalten, object-fit:contain; weder zuschneiden noch verzerren. Bei langen Fragen/kleinem Viewport darf der gesamte Frageinhalt intern scrollbar bleiben. Keine Garantie vortäuschen, dass beliebig langer Text und jedes Bild vollständig gleichzeitig passen.

Adaptive Größe nicht auf null schrumpfen lassen und keine winzige unlesbare Abbildung erzwingen; bei Platzmangel scrollbaren Inhalt bevorzugen. Ladefehlerbehandlung, Alttexte und neutrale Bildzuordnung erhalten. Reale Harfenfrage sowie lange Bild-/Textfrage als Abnahmefälle verwenden.

## 5. Scrollbarkeit dezent anzeigen

Am unteren Rand des zentralen Inhalts einen dezenten Verlauf beziehungsweise Scrollschatten zeigen, ausschließlich wenn weiterer Inhalt unterhalb der aktuellen Position liegt. Bei vollständig passendem Inhalt und am tatsächlichen Ende ausblenden. Bei Scrollen, Seitenwechsel, Bildladen und Größenänderungen aktualisieren; keine dauerhafte Animation, neue Textkarte oder zusätzliche reservierte Höhe.

Indikator dekorativ und aria-hidden, nicht anklickbar, pointer-events:none. Letzte Textzeile/Bild/Erklärungsbedienung nicht unlesbar überdecken: tatsächlichen Inhalt erreichbar halten. Vorhandene native Scrollfunktion und Tastaturbedienung erhalten. Keine äußere Seitenscrollanzeige mit innerem Inhalt verwechseln.

## 6. Einheit knapp und eindeutig

„Gesuchte Einheit: Saiten“ durch „in Saiten“ ersetzen, entsprechend dynamisch für jede Einheit. Einheit gut sichtbar direkt beim Inhalt, notwendige Nachkommastellen weiterhin daneben. Vorhandene fachliche Genauigkeitsregeln nicht verändern; keine neue Nachkommastellenpflicht hinzufügen. Semantische Beschriftung verständlich lassen. Keine inhaltliche Überarbeitung der Fragenbank.

## Technische Grenzen

Voraussichtlich online/client.html, online/table-view.mjs, online/table.css und gezielte UI-Tests/ lokale Fixtures. Generierten Worker nicht von Hand bearbeiten. Bestehende Sitzfolge/D-SB-BB/Goldrahmen, genaue Chipanzeigen, Schätzbestätigung, Aktionen und private Daten erhalten. Kein Engine-/Botpolicy-/Regel-/Backend-/Speicherschema-/Offline-/Startseitenwechsel, keine neue Abhängigkeit oder Telemetrie. Spielerfelder und eigenes Dock außerhalb dieser Änderungen erhalten; keine zusätzliche Neugestaltung.

## Prüfung und Abnahme

Vorhandene Tests weiterverwenden und nur durch die Inhalts-/Scrolländerung betroffene Verträge anpassen. Gezielte sinnvolle Verträge für neue Frage/Seite oben, Poll erhält Position, unabhängige Seitenstände, neue Runde/Ersatzfrage resetten und keine verborgenen Inhalte. Entfallenen manuellen Lesemodus nicht weiter als Feature testen.

Browser bei 8 Teilnehmern mit Harfen-Bildfrage und langer Text-/Bildfrage: 390×680/740/844, kleiner Fallback 320×568, größere Schrift und Desktop. Tatsächliche innerWidth/innerHeight/visualViewport messen. Bei 2/4 Teilnehmern passende kurze Regressionen statt pauschaler Kreuzmatrix.

Header: Goldfarbe, Symbolraster, gleiche Klickflächen und Ausrichtung messen; Menü/Escape/Fokus und Hausnavigation bei bestehendem Raumzugang prüfen. Inhalt: neue Frage oben, bis zum Ende scrollbar; eine heruntergescrollte Frage über Poll/Botzug erhalten, neu aufgedeckten Hinweis oben beginnen lassen, zurück zur Frage mit eigenem Stand, neue Runde ohne alten Stand. Verlauf nur bei echtem weiterem Inhalt und am Ende weg, auch nach Bildladen/Resize. Keine leere Buttonfläche; mindestens 120px Inhalt, keine neuen Überlagerungen/horizontalen Seitenüberläufe. Bilder vollständig und proportional; Einheit/Nachkommastellen sichtbar. Automatischen Fallback erhalten.

Bestehende Gesamttests (aktuell 59), drei Skripte check-sync/check-question-update/check-restoration, Build und git diff --check ausführen. Bestehende Simulationen laufen im Testsatz mit; keine zusätzliche Massensimulationsmatrix für diese UI-Korrektur. Aussagekräftigen aktuellen Screenshot der Bildfrage liefern. Reale Geräte-/OS-Tastatur-/Haptik-/Gruppen- oder Live-Prüfung nur behaupten, wenn tatsächlich durchgeführt; lokale Fixtures von echter Serverpartie trennen.

## Freigabe, Veröffentlichung und Übergabe

Erst nach ausdrücklicher Nutzerfreigabe dieser vollständigen E1-Fassung 2 programmieren. Nach bestandenen Prüfungen dieselbe öffentliche Crosspoke-Testversion 1.0 unter [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site) aktualisieren, Site-ID appgprj\_6b088e014a708191901daa5359dc984d und öffentlichen Zugang bewahren. Kein neues Siteprojekt oder Login.

Mac/GitHub/Notion-Vision/Sites gezielt abgleichen, Prüfbericht und lokale Übergabe aktualisieren, Abschluss und Freigabe nur im Vision Board dokumentieren. Change Log vollständig unverändert, Render unverändert, Commits mit \[skip render\]. Vorheriger botkompatibler Stand 19 bleibt Rückkehrmöglichkeit ohne Datenmigration.

Freigabe E1 Fassung 2: offen. Dieser Schritt dokumentiert Idee und Prompt; keine Spielcodeänderung oder Veröffentlichung.
</toggle>

## Fassung 1 freigegeben · <date start="2026-12-04" />

Ausdrücklich mit „Fassung freigegeben“ bestätigt. Umsetzung und Aktualisierung derselben Testseite beauftragt. Neuere Nutzeranweisung: ausschließlich Vision Board pflegen; Change Log wird vom Nutzer selbst geführt und bleibt unangetastet. Historische gegenteilige Promptformulierung gilt nicht mehr. Umsetzung, Prüfung und Veröffentlichung abgeschlossen. Ursprünglicher Prompt bleibt als Freigabebeleg erhalten; offene Formulierungen unten sind historische Planungsstände.

## Idee und Nutzerbeleg

<date start="2026-12-04" />: Nutzerfoto zeigt Achtspieler-Botpartie: Frage nicht sichtbar, seitliche Spielertexte überlappen/werden abgeschnitten; eigener Bedienbereich nimmt fast halben Bildschirm ein. Gewünscht: Haus statt „Startseite“, obere Drei-Punkte-Aktionen statt unterem großen Button, redundante Synchronisierungszeile, Dezimal-Hilfetext und Wartekarte entfernen; mehr Platz für Spieltisch/Frage.

## Fachliche Bewertung

Kürzungen sinnvoll; zusätzlich Mindesthöhe für Frage und robuste Sitz-/Fallbacklogik erforderlich. Fehler betrifft gemeinsame Online-Tischdarstellung, keine neue Botmechanik. Technische Ursache aus CSS plausibel, genaue Viewport-/Schriftkonstellation des Nutzerfotos noch nicht reproduziert. Bisherige Browserabnahme wird durch tatsächlichen Nutzerbeleg eingeschränkt. Drei Punkte für Aktionen, kein Fragezeichen.

Grundlage: <mention url="https://app.notion.com/p/42bf73ae951f8131931cfce31e67d221">Bot Game 001</mention> und <mention url="https://app.notion.com/p/42bf73ae951f81c4af08e22c121832a5">Spieltisch 002</mention>.

<toggle heading="h2">
Definition/Prompt – Fassung 1 zur Freigabe

Fassung 1 · <date start="2026-12-04" /> · Zur ausdrücklichen Promptfreigabe. Nur Planung; noch keine Spielcodeänderung oder Veröffentlichung.

## Ausgangslage und Ziel

Behebe den vom Nutzer fotografisch belegten mobilen Layoutfehler im Online-Spieltisch von Crosspoke. Im Achtspieler-Botspiel verschwindet die Frage vollständig, seitliche Spielertexte überlagern sich oder laufen aus ihren Karten, während der eigene Bedienbereich fast die halbe nutzbare Höhe belegt. Bestehende Browserprüfungen deckten diese tatsächliche Ansicht nicht ausreichend ab. Kein bloß kosmetisches Problem; Frage und Aktionen müssen gemeinsam benutzbar bleiben.

Codebefund: mobiles Layout verteilt nach Header/Status/Rundenzeile und automatisch hohem Dock die Resthöhe auf den Tisch; obere Sitzreihe fest 100px, danach seitliche Felder. Zentrale Inhaltszeile minmax(0,1fr) kann auf null schrumpfen; Spielerkarten haben max-height:100% bei sichtbarem Überlauf. Unterer Bereich enthält eigene Daten, Eingabe, Bestätigung, Hilfetext, zusätzliche Wartekarte und Aktionsbutton. Das erklärt den wahrscheinlichen Mechanismus. Exakte Browser-/Schrift-/Viewportkonstellation des Fotos ist noch nicht gemessen; keine bestätigte Einzelursache behaupten.

Ziel: Frage von Beginn an lesbar, kompakter eigener Bereich, überlappungsfreie Sitze und erreichbare Aktionen. Poker-Ring 3 oben/2 links/2 rechts/eigener Platz unten und feste Sitzfolge möglichst erhalten. Bei unzureichendem Platz zugänglicher Fallback statt unsichtbarer Frage oder geschrumpfter Schrift.

## Konkrete Umsetzung

1. Im aktiven Online-Spieltisch oben rechts „Startseite“ durch Haus-Symbol ersetzen, daneben Drei-Punkte-Button „Weitere Aktionen“. Beide mindestens 44×44 CSS-Pixel, zugänglicher Name, Fokusmarkierung, ausreichender Abstand; klare SVG-Symbole statt missverständlichem Fragezeichen. Haus führt wie bisher zur Startseite, gibt keine Partie auf. Lobby/Setup sinnvoll erhalten.
2. Unteren „Weitere Aktionen“-Button entfernen; dieselben berechtigten Funktionen über oberen Drei-Punkte-Button öffnen. Bestehende Panel-Exklusivität erhalten, maximal ein Bedienpanel gleichzeitig. Aktionsmenü sichtbar beim Header verankern oder als begrenztes Overlay, nicht außerhalb des Viewports; Schließen/Escape/Fokuszurückgabe. Es darf die Frage beim Öffnen zeitweise überdecken, aber nach Schließen keine Resthöhe reservieren. Pause, Melden, Fehlfrage, Aufgabe, Rauminfo und Chipregeln bleiben zugänglich, inklusive bestehender Bestätigungen.
3. Erfolgsstatus „Testbots · Stand synchronisiert“ und normale redundante Synchronisierungszeile im aktiven Tisch platzsparend ausblenden, ohne leeren Höhenplatz. Verbindungsfehler, Wiederverbinden, fehlgeschlagene Speicherung, abgelaufener Zugang und wichtige Aktionsrückmeldung bleiben sichtbar und für assistive Technik angekündigt; keine pauschale Entfernung der Fehleranzeige.
4. Dauertext „Komma oder Punkt … Nach Bestätigung unveränderlich“ unter Schätzeingabe entfernen. Komma/Punkt weiterhin annehmen. Präzisionsanforderung und Einheit bei Bedarf anzeigen; verbindliche Bestätigung mit Wert/Einheit unverändert bewahren. Keine zusätzliche Warnkarte als Ersatz.
5. Separate Wartekarte „Warten auf die übrigen Schätzungen“ entfernen. Noch fehlende Abgaben über Sitzstatus anzeigen; nach eigener Abgabe bleibt die eigene Zahl sichtbar. In Setzrunden menschlichen/botseitigen aktiven Zug über Goldrahmen und knappe vorhandene Zuganzeige erkennbar halten. Nicht zugleich notwendige Pause-/Ergebnis-/Fortsetzensteuerung entfernen.
6. Eigenes Dock kompakt: Identität/Dealer-/Blindmarker plus kleine Chipdetails-Schaltfläche und exakte verfügbare Chips/Einsatz; danach nur relevante Eingabe beziehungsweise eigene Schätzung und Aktionen. Keine dauerhaft große Chipgrafik, doppelte Statuskarte oder unnötige Leerflächen. Schätzeingabe und Hauptbutton nicht unter 44px verkleinern; Buttontext lesbar und nötigenfalls sinnvoll zweizeilig. Nachkommastellenregel nicht verstecken.
7. Mobile Tischhöhe aus tatsächlich verfügbarem Viewport und gemessenen Header-/Dockhöhen bestimmen. Keine Annahme eines gesamten nominellen Handybildschirms: App-/Browserleisten, visualViewport, Safe Areas und dynamische Größen berücksichtigen. Keine Schleifen bei ResizeObserver/Rendering und keine Sprünge durch jeden Poll. Zentralem Fragetextbereich mindestens etwa 120px nutzbare Höhe reservieren, zusätzlich zu Pot/Tabs/Einheit/Leseansicht. Frage darf bei langen Texten innerhalb klar erkennbaren Lesebereichs scrollen, aber niemals auf null Höhe verschwinden. „Inhalt vergrößern“ bleibt verfügbar, ersetzt nicht die anfängliche Sichtbarkeit der Frage.
8. Seitliche Sitzkarten auf die tatsächlich nötigen Angaben reduzieren: eindeutiger Name, Stack, D/SB/BB, relevanter Kurzstatus und numerischer Einsatz. Status beispielsweise „✓“ mit zugänglichem „Schätzung abgegeben“ beziehungsweise kurze verständliche Bezeichnung; keine Silbenkaskade „Ge-schätzt“. Keine Textüberlagerung oder abgeschnittenen Zahlen. Lange Namen gezielt mit Ellipse plus vollständigem Namen über Spielerinfo, keine Informationsverluste bei Beträgen. Grafische Einsatzchips dort nur wenn ausreichend Platz; exakte Zahlen bleiben erhalten. Nicht durch winzige Schrift oder pauschales overflow:hidden reparieren.
9. Reicht der Platz auch nach Kürzungen nicht für Ring und Mindestinhalt, automatisch auf bestehende kompakte Spielerleiste/Leseansicht mit breiter Frage und nötigenfalls vertikalem Seitenscroll wechseln. Kriterien an wirklichem Platzbedarf ausrichten, nicht nur starre Höhen-Breakpoints; auch größere Schrift/Zoom berücksichtigen. Reihenfolge sowie D/SB/BB-Zuordnung bleiben exakt. Normale ausreichend große Handyansicht möglichst ohne Seitenscroll, schmale/kurze Ansichten ausdrücklich lesbar vor scrollfrei. Tastatur darf Eingabe/Bestätigung nicht unerreichbar machen.
10. Gemeinsame Tischkomponenten risikogerecht korrigieren, damit normale Menschenräume denselben Darstellungsfehler nicht behalten. Botlogik, Engine, Server, Regeln, Schätzwerte, Chiplogik, Reihenfolge, Datenbank, Offline-Spiel und Startseite bleiben fachlich unverändert. Kein neuer Botmodus und keine neue Infrastruktur. Keine zusätzliche Datenerfassung.

## Betroffene Bereiche und Grenzen

Vor Umsetzung aktuelle [AGENTS.md](http://AGENTS.md), vollständige docs/[PROJEKTANWEISUNGEN.md](http://PROJEKTANWEISUNGEN.md), HANDOVER/Zusammenfassung sowie Bot Game 001 und Spieltisch 002 lesen. Erwartete Dateien online/client.html, online/table-view.mjs, online/table.css, gegebenenfalls client-source/gezielte UI-Tests. Generierten online/artifact nicht manuell ändern. Bestehende Geheimhaltung und lokale UI-Zustände/Fokus/Schätzentwurf über Poll und Reload erhalten. Kein Backend-/Speicherschemawechsel; keine fremden Schätzungen, verborgenen Hinweise oder Lösungen zur Layoutmessung in DOM/ARIA einsetzen. Keine Bibliothek nötig.

## Prüfung und Abnahme

Zuerst Fehler anhand des Fotos mit 8 Teilnehmern und Schätzphase reproduzieren. Neben 390×844 ausdrücklich reduzierte Inhalts-Viewports z.B. 390×740, 390×680 sowie 375×667 und 320×568 prüfen; sichtbare Browser-/Appleisten nicht als Teil der Webseitenfläche rechnen. Breiteres Handy und Desktop als Regression. Echte gemessene innerWidth/innerHeight/visualViewport protokollieren.

Mit 2/4/8 Teilnehmern die relevanten Ansichten prüfen, Schwerpunkt 8: vor/nach eigener Schätzung, ausstehende Bots, eigener/fremder Zug, Raisepanel, Pause, Ergebnis und Beobachten. Nicht alle Kreuzkombinationen erzwingen. Lange Frage, Bildfrage, lange Einheit, Nachkommastellen, lange Namen, große Chips, normal/große Schrift und geöffnete Bildschirmtastatur/Fallback gezielt prüfen. Reale Tastatur/physisches Handy nur als geprüft berichten, wenn tatsächlich verfügbar.

Geometrische Prüfung: zentraler Textbereich besitzt Mindesthöhe und sichtbaren Fragetext; seitliche Texte/Marker/Beträge überlappen keine Nachbarsitze oder Frage; kein horizontaler Seitenscroll, Zahlen nicht abgeschnitten. Bei großem Text darf der dokumentierte Fallback scrollen. Headerbuttons, Menü und geschlossene Panels hinterlassen keinen unnötigen Höhenplatz; Fokus/Scroll/Entwurf bleiben während Polls stabil.

Tatsächliche Serverpartie gegen 7 Bots mit Frage→Schätzung→Zug sowie Menü/Pause/Fortsetzen/Reload prüfen; normalen Menschenraum mindestens als UI-Regression und bestehende Rechteverträge prüfen. Vorhandene 58 Tests, drei Prüfskripte, Build und git diff --check ausführen; bestehende Bot-/Engine-Simulationen laufen im vorhandenen Testsatz mit. Keine zusätzliche Massensimulationsmatrix für reine UI-Korrektur. Aussagekräftige aktuelle Screenshots vor/nach im reduzierten Handyviewport und mit 8 Teilnehmern liefern. Grenzen offen benennen; Nutzerfoto als Gegenbeleg zur früheren unzureichenden Layoutabnahme dokumentieren.

## Veröffentlichung und Übergabe

Erst nach ausdrücklicher Freigabe dieser Fassung implementieren. Nach bestandenen Prüfungen dieselbe öffentliche Crosspoke-Testversion 1.0 aktualisieren: [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site), Site-ID appgprj\_6b088e014a708191901daa5359dc984d. Kein neues Siteprojekt oder Login. Render unverändert, Commits \[skip render\]. Mac/GitHub/Notion/Sites gezielt abgleichen, Vision-Freigabe/Umsetzung/Tests/Veröffentlichung getrennt führen, Change Log/HANDOVER/Zusammenfassung/Prüfbericht aktualisieren. Bis dahin Status Zu besprechen/Vorschlag, nicht umgesetzt.
</toggle>

## Stand

## Umsetzung, Prüfung und Veröffentlichung · <date start="2026-12-04" />

Freigegebene Fassung 1 umgesetzt: Haus und Drei-Punkte-Aktionen im Header, kompakte Chipdetails als Symbol, kein unterer Aktionsbutton, kein sichtbarer redundanter Synchronisierungs-/Dezimalhilfetext und keine separate Schätz-Wartekarte. Wichtige Fehler-/Verbindungsmeldungen bleiben sichtbar. Seitliche Botnamen kurz und eindeutig; Status kompakt, genaue Einsätze erhalten. Mindesthöhe 120px für ausgewählten Inhalt, platzabhängiger Fallback mit Spielerleiste und vertikalem Scrollen.

Fehler lokal reproduziert: Achtspieler-Schätzphase 390×680, Fragebereich 6px, Dock 319,7px. Nachher bei gleicher einfacher Frage 131,2px Fragebereich und 178,8px Dock; kein horizontaler Seitenscroll oder überlappende Sitzkarten. Ring bei 390×844/740/680 und 430×800, Fallback bei 375×667 und 320×568. Lange Frage/Bild, lange Einheit, Nachkommastellen, große Zahlen und 200% Schrift geprüft; einen dabei gefundenen Großschriftüberlauf des Chipdetails-Buttons korrigiert. Desktop 1280×720 und 2-/4-/8-Spieler-UI-Fixtures geprüft; Desktop darf weiterhin vertikal scrollen.

59/59 automatisierte Tests einschließlich bestehender 90 vollständiger Botturniere bestanden; drei bestehende Prüfskripte, Build und Diffprüfung bestanden. Tatsächlicher lokaler SQLite-Serverraum 713b98fb7227: 7 Bots, eigene Schätzung 40 Felder, automatische Schätzungen/Setzen bis eigenem Zug; Erhöhen-Menü, Wechsel zum Aktionsmenü, Escape/Fokusrückgabe, Pause/Fortsetzen und Reload mit gleicher Schätzung/Einsätzen geprüft. Ergebnis-/Beobachteransicht zusätzlich als lokale UI-Fixtures geprüft. Keine neue echte Zweimenschenpartie, physische Handy-/OS-Tastatur-/Haptik-/Gruppen- oder Lastabnahme; reduzierte Höhe 390×400 prüft nur Fallback, keine echte Tastatur. Lange Inhalte bleiben intern scrollbar.

Dieselbe öffentliche [Testversion 1.0](https://crosspoke-test.do-peter.chatgpt.site) aktualisiert, intern Sites-Version 19. Quelle 6db41284aabc892558c54bc334f5816e86df65f5; Deployment appgdep\_6b126663b8d4819182142f09320df0d4 erfolgreich. Kein Regel-/Engine-/Service-/Schema-/Offline-/Fragenwechsel. Render unverändert. Change Log auf ausdrücklichen Nutzerwunsch unverändert; Abschluss nur hier im Vision Board. Technische Nachweise lokal/GitHub in docs/[PRUEFBERICHT-BOT-GAME-002-2026-12-04.md](http://PRUEFBERICHT-BOT-GAME-002-2026-12-04.md).

## E1 Fassung 2 abgeschlossen · <date start="2026-12-04" />

Freigegebene Ergänzung umgesetzt: goldene rahmenlose Header-Symbole mit identischen 44×44px Klickflächen und 22px Symbolraster; manueller Vergrößern-/Lesemodus entfernt, automatischer Fallback erhalten. Zentrale Fläche hat vier statt fünf Zeilen. Einheit kurz „in …“, notwendige Genauigkeit erhalten. Proportionale Bildhöhe 112–240px aus tatsächlich verbleibendem Platz nach Fragetext. Dekorativer Verlauf nur bei weiterem Inhalt unterhalb der Leseposition, am Ende ausgeblendet.

Scrollstände getrennt nach Raum/Runde/tatsächlicher Frage/Inhaltsseite, höchstens vier Seitenstände im Arbeitsspeicher. Neue Frage/Runde/Ersatzfrage und erstmals geöffnete Hinweise oben; normale Aktualisierung erhält Lesestand; zurückgeblätterte Frage erhält eigenen Stand. Keine neue Telemetrie oder persistierte Nutzerdatenerfassung.

Prüfung: 61/61 Tests einschließlich bestehender Bot-/Engine-Simulationen, drei bestehende Prüfskripte, Build und Diffprüfung bestanden. Browser-Fixtures mit 2/4/8 Spielern, langer Rheinfrage und tatsächlicher Harfenfrage: 390×680/740/844, 320×568, 200% Schrift und Desktop1280×720. Achtspieler-Harfe bei 680px: 180px Inhalt statt zuvor131px; bei740px 240px Inhalt und vollständiges Bild zusammen sichtbar. Keine Kartenüberschneidung oder horizontaler Seitenüberlauf in gemessenen Fällen. Harfe am Ende bei scrollTop44 vollständig erreichbar; Verlauf aus. Rhein-Lesestand88 über UI-Revision erhalten, neuer H1 bei0, zurück zur Frage88, neue Runde0. Headerfarbe identisch rgb(239,182,67), beide transparent/rahmenlos.

Bestehende echte lokale SQLite-Serverpartie713b98fb7227 mit8Teilnehmern wiederhergestellt: Schätzung40Felder und Chips erhalten; Menü/Escape/Fokus geprüft, Haus→Startseite→Online-Spiel fortsetzen erhält dieselbe Partie. Harfen-/Scrollwechselprüfungen waren lokale UI-Fixtures, keine echte neue Live-Partie. Keine physische Handy-/OS-Tastatur-/Haptik-/Gruppen-/Lastabnahme; nach Veröffentlichung keine zusätzliche Produktionspartie behauptet.

Dieselbe öffentliche [Testversion1.0](https://crosspoke-test.do-peter.chatgpt.site) aktualisiert, intern Sites-Version20. Quelle c8379f03b1365bda164edcc5d6a30f09f67ba149, Deployment appgdep\_6b127eb06cf0819190c245707c1e97a1 erfolgreich. Geprüfter Worker bytegleich zur Sites-Quelle. Kein Regel-/Engine-/Botpolicy-/Server-/Offline-/Fragenwechsel. Rückkehr auf botkompatiblen Stand19 möglich. Change Log unverändert; Abschluss nur im Vision Board. Render unverändert. Technischer Bericht: docs/[PRUEFBERICHT-BOT-GAME-002-E1-2026-12-04.md](http://PRUEFBERICHT-BOT-GAME-002-E1-2026-12-04.md).
</content>
</page>

<parent-data-source-schema url="collection://429f73ae-951f-8197-96c6-000b602c269d">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
Rows mode can also query it: it takes structured filters and sorts, returns up to 100 rows, and keeps mentions, links, and formatting in property values.
<sqlite-table>
CREATE TABLE IF NOT EXISTS "collection://429f73ae-951f-8197-96c6-000b602c269d" (
	url TEXT UNIQUE,
	createdTime TEXT, -- ISO-8601 datetime string, automatically set. This is the canonical time for when the page was created.
	"Horizont" TEXT, -- one of ["Short-Term", "Mid-Term", "Long-Term"]
	"Status" TEXT, -- one of ["Idee", "Zu besprechen", "Offen", "Teilweise umgesetzt", "Umgesetzt"]
	"Freigabe" TEXT, -- one of ["Bestätigt", "Ziel ohne aktuellen Auftrag", "Nur Konzept", "Vorschlag"]
	"Quelle" TEXT,
	"Bereich" TEXT, -- one of ["Spiel", "Fragenqualität", "Bilder", "Technik", "Online", "Prüfung", "Dokumentation"]
	"Name" TEXT
)
</sqlite-table>
</parent-data-source-schema>