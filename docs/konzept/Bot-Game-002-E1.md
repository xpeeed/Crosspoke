# Bot Game 002 – Ergänzung E1 Fassung 2

Am 04.12.2026 ausdrücklich freigegeben, umgesetzt, geprüft und veröffentlicht. Nachfolgender ursprünglicher Prompt bleibt als Freigabebeleg; offene Formulierungen sind historisch.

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