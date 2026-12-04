Here is the result of "fetch" for the Page with URL https://app.notion.com/p/42cf73ae951f812faf1ed0b6d7b6b708 as of 2026-12-04T07:07:07.295Z:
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