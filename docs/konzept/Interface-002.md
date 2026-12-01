## Aktueller Beschluss · 01.12.2026

Vorliegende Promptfassung ausdrücklich mit „Ja, Prompt freigeben und umsetzen“ freigegeben. Home umgesetzt, vorgeschriebene Prüfungen bestanden; bestehende Testversion 1.0 erfolgreich veröffentlicht (Quelle 8dfd8776035024653a504e0898bf1339bba21175). Nachfolgende ausstehende Freigaben beschreiben den historischen Planungsstand. Prüfbericht: docs/PRUEFBERICHT-INTERFACE-002-2026-12-01.md.

# Interface 002 – Startbildschirm an Stichwerk angleichen

## Idee

Auftrag vom 01.12.2026: Crosspoke-Startbildschirm an Stichwerks Farbdesign und Haptik/Wertigkeit angleichen. Zuerst prüfen, danach einen konkreten vollständigen Umsetzungsprompt erstellen, erst nach ausdrücklicher Nutzerfreigabe implementieren. Vision-Board-Karte Interface 002 unter Short-Term, Aufbau Idee und aufklappbare Definition/Prompt wie bei Stichwerk.

Notion: https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974 . Status Zu besprechen, Freigabe Vorschlag. Analyse und Prompt sind beauftragt; Spielcodeänderung und Veröffentlichung sind noch nicht freigegeben.

## Ergebnis der Bestandsprüfung

Crosspoke hat eigene AGENTS.md und docs/PROJEKTANWEISUNGEN.md. Ein allgemeiner ausdrücklicher finaler Prompt-Freigabeschritt war dort bisher nicht so verbindlich wie bei Stichwerk formuliert. Der Nutzer hat ihn jetzt ausdrücklich verlangt; deshalb in Crosspokes Projektanweisungen und M4.2 ergänzt. Stichwerks Site-IDs und Spiel-/Bot-Simulationsmatrix bleiben davon getrennt.

Stichwerk im Live-Browser bei tatsächlich 1280×720 und in lokalen Quellen geprüft (Commit 78c93720fe5b6ae06172e8f178a0fa576d5da848). Beobachtet: radialer Petrol-/Dunkelblau-Verlauf, Gold #efb643, Georgia für zentrale Beschriftung, Knöpfe mit 17 px Rundung und plastischer 6-px-Unterkante. Lokaler CSS-Code beschreibt 4-px-Druckweg und 80-ms-Übergang; lokaler JS-Code enthält optionale 10-ms-Vibration. Eine physische Gerätewirkung wurde nicht geprüft. Crosspoke live zeigt flache Knöpfe ohne Schatten, rund 10 px Radius, blasseres Gold und einen übergroßen serifenlosen Schriftzug.

Die Synthese ist ein Vorschlag: kompakte eigene Pik-/Crosspoke-Markenzone, Stichwerk-Palette und Knopftiefe, gleiche bestehenden Home-Aktionen, visuelles Druckgefühl und nur optionale Vibration. Kein Kartenfächer, keine fremden Figuren, keine neuen Menüs, kein Audio und kein Online-Modus. Kein neues Crosspoke-Design gebaut oder optisch abgenommen.

Quellen: Codex Stichwerk/ui/index.html (Menüfarben und Regeln ab ca. 1750), ui/client.js (Menühaptik ab ca. 4590), docs/REFERENZEN-SPIELGEFUEHL.md, Stichwerks Projektanweisungen und vorhandene Notion-Karten Interface 001/009. Live-Referenz https://stichwerk-v2-test.do-peter.chatgpt.site ; Ausgangslage https://crosspoke-test.do-peter.chatgpt.site . Browserhaptik-Grenze aktuell nachgelesen: https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API . Screenshots im userseitigen outputs-Ordner sind ausdrücklich aktuelle Referenzen/Ausgangslage, keine Umsetzung oder Mockups.

## Prüfstand und nächste Aktion

Bestandsprüfung und Notion-/Dateiabgleich durchgeführt. Keine neuen UI-/Funktions-/Gerätetests eines Redesigns möglich, da noch nicht implementiert. Keine Änderung an index.html, site/dist, Assets, Fragen oder Speicherung. Keine Sites-Veröffentlichung; Render und Stichwerk unverändert. Konkreten Prompt nach Abschluss der Prüfung unter Definition/Prompt hinterlegt und zurückgelesen. Als nächstes Nutzerentscheidung zu genau dieser Fassung abwarten. Bei geänderter Vorgabe Prompt aktualisieren, nicht vorzeitig programmieren.

## Definition/Prompt – noch nicht freigegeben

# Umsetzungsprompt – Crosspoke Interface 002

**Status: konkreter Vorschlag zur ausdrücklichen Nutzerfreigabe. Noch nicht freigegeben. Erst nach Freigabe dieser Fassung ausführen.**

## Ziel und Ausgangslage

Gestalte ausschließlich Crosspokes Startbildschirm hochwertiger und als erkennbare Designfamilie mit Stichwerk. Die aktive Crosspoke-Testversion 1.0 besitzt Neues Spiel, Spiel fortsetzen, Spielregeln, Vollbild sowie eine lokale Spielstand-Wiederherstellung. Diese Funktionen bleiben erhalten. Der Start wirkt derzeit flach und roh: sehr großer serifenloser Schriftzug, blasser Goldton, einfache Rahmenknöpfe und viel ungenutzter Raum.

Referenz sind der tatsächlich betrachtete Stichwerk-Startbildschirm und dessen aktuelle lokale Menügestaltung. Übertrage Farben, Typografie-Hierarchie, Oberflächentiefe und unmittelbare Knopfrückmeldung; keine Stichwerk-Spielkarten, Figuren, Profile oder Spielmodi. Crosspoke bleibt ein eigenständiges Quiz-Poker-Spiel.

## Vorarbeit und Geltungsbereich

Lies Crosspokes AGENTS.md, docs/PROJEKTANWEISUNGEN.md, aktuellen HANDOVER und den Eintrag Interface 002 im Short-Term-Vision-Board. Prüfe vor Umsetzung den dann aktuellen Mac-/GitHub-/Sites-Stand. Arbeite an der aktiven Mac-Kopie unter /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Historische development-Pakete und andere Spiele bleiben unverändert.

Betroffen sind die Home-Ausgabe in index.html, daran gebundene CSS-Regeln und ausschließlich dafür benötigte Interaktionsrückmeldungen. Die geprüfte Ausgabe wird nach site/dist/index.html gespiegelt. Nutze eine eindeutige Home-Kennung, damit neue Farben, Schriften, Schatten und Knopfeffekte nicht versehentlich Setup, Fragebildschirm, Spielaktionen oder Ergebnisansicht umgestalten. Der beim Neustart aus der Startseite geöffnete Bestätigungsdialog darf innerhalb dieses Kontexts optisch angeglichen werden; seine Logik bleibt unverändert. Kein Frameworkwechsel, keine neue Abhängigkeit und keine neuen extern geladenen Schrift- oder Bilddateien.

## Konkrete Gestaltung

1. Verwende für die Startansicht Stichwerks dunklen Petrol-/Blautonzusammenhang: Hintergrund als ruhiger radialer Verlauf von #073a3b zu #06141f, Flächen #102438 und #142b40, Konturen #29445a, Haupttext #f7f3e8, zurückgenommener Text #9fb0bd und Gold #efb643. Diese Werte gelten für den Startkontext, nicht als unkontrollierter globaler Austausch aller Crosspoke-Variablen.
2. Führe die Inhalte in einer mittigen Spalte mit maximal etwa 580 px Breite. Nutze am Handy mindestens 16 px Seitenabstand plus nötige Safe-Area-Abstände. Der Kopfbereich mit bisherigen Funktionen wird optisch ruhiger und kompakter; kein zusätzliches Profil oder Einstellungsmenü erfinden.
3. Ersetze den übergroßen, breit laufenden Home-Schriftzug durch eine kompakte Markenzone: vorhandenes Pik-Zeichen als eigener dezenter Goldakzent, darunter „Crosspoke“ in Georgia beziehungsweise lokal verfügbarer Serifenschrift, etwa 40–56 px responsiv. Der Slogan „Schätze. Setze. Überrasche.“ bleibt erhalten und wird als goldener Untertitel geführt. Für Bedien- und Infotexte bleibt eine gut lesbare Systemschrift. Keine Übernahme von Stichwerks Kartenfächer oder Figuren; kein neues Bildasset erforderlich.
4. Behalte die Reihenfolge Neues Spiel → Spiel fortsetzen → Spielregeln. Neues Spiel erhält den goldenen Hauptknopf mit Verlauf #ffd47c → #efb643 → #d99525 und dunkler Beschriftung #251b08. Spiel fortsetzen erhält eine dunkelblaue plastische Fläche mit Verlauf #243a4f → #1d3042 → #18293a. Die beiden Hauptaktionen haben ungefähr 64–68 px Mindesthöhe, etwa 17 px Rundung und eine klare Beschriftung. Spielregeln bleibt gut erreichbar, optisch nachgeordnet und mindestens 44 px hoch.
5. Gib den Hauptknöpfen eine feste sichtbare Unterkante und weichen Schatten wie in Stichwerk: im Ruhezustand etwa 6 px tiefe Kante, beim Drücken um 4 px absenken und die Kante auf etwa 2 px verkürzen. Verwende ungefähr 80 ms Übergang für Transformation und Schatten. Das sind konkrete Übertragungswerte aus der Referenz, kein Nachweis bereits geprüften Crosspoke-Spielgefühls. Keine zusätzliche Introanimation, kein Dauerpulsieren oder Glitzern.
6. Ohne laufende Partie bleibt Spiel fortsetzen deaktiviert. Verwende einen erkennbar gedämpften, dennoch lesbaren Zustand; kein Hover-/Druck-/Vibrationseffekt auf deaktivierten Knöpfen. Ein kurzer Hinweis „Keine laufende Partie“ kann die Ursache direkt am Knopf erklären. Mit gespeicherter Partie bleibt die vorhandene Preset-/SB-/BB-Information erhalten, wird aber kompakter als ruhiger Infobereich gestaltet.
7. Ordne Nebeninformationen so, dass die Aktionen im Mittelpunkt stehen: 2–8 Spieler und benötigte physische Materialien als kurze Orientierung; Fragen-/Bildanzahl weiterhin aus den vorhandenen Daten beziehen und zurückhaltend darstellen. Die sichtbare Bezeichnung bleibt „Crosspoke – Testversion 1.0“. Hinweise zum lokalen Speicher verständlich und lesbar halten, nicht mehrfach wiederholen. Speicherfehler und der Sitzungsmodus ohne dauerhafte Speicherung dürfen weder versteckt noch beschönigt werden.
8. Keine fixierte untere Leiste darf Aktionen verdecken. Bei 390×844 und 1280×720 sollen beide Hauptaktionen und Spielregeln direkt erreichbar sein. Bei 320×568, Querformat oder vergrößerter Schrift ist geordnetes Scrollen zulässig; keine abgeschnittenen Knöpfe oder horizontale Überbreite. Nebeninformationen dürfen unterhalb der ersten Ansicht stehen.

## Haptik und Bedienung

Das visuell vermittelte Druckgefühl muss auch ohne Gerätehaptik funktionieren. Aktive Knöpfe erhalten klare Zustände für Berührung, Maus, Tastaturfokus und deaktivierte Bedienung. Fokus darf nicht allein durch Farbe erkennbar sein. Touch-Ziele mindestens 44×44 px; normale Bedien-/Hinweistexte möglichst 16 px, regelmäßig gelesene sekundäre Texte mindestens 14 px. Kontrast der tatsächlich zusammengesetzten Farben prüfen.

Analog zur Stichwerk-Menülogik ist ein einzelner optionaler Vibrationsimpuls von ungefähr 10 ms bei bewusster Berührung eines aktiven Home-Knopfs vorgesehen, ausschließlich wenn die Browser-API vorhanden und nutzbar ist. Abweisung, false-Rückgabe oder fehlende Unterstützung darf die Bedienung niemals blockieren. Keine Vibration bei Rendern, Wiederherstellen, deaktivierten Knöpfen oder durch eine zweite parallele Touch-/Click-Behandlung. Echte Gerätehaptik wird nur nach tatsächlicher Prüfung so bezeichnet; keine allgemeine iPhone-/Safari- oder Gerätegarantie. Die Vibration API ist laut MDN nur eingeschränkt verfügbar: https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API .

Bei prefers-reduced-motion: reduce entfallen Druckbewegung und Vibration; ein statischer, kontrastreicher Zustandswechsel bleibt. Native Klick-/Tastatursemantik und bisherige Aktionsauslösung erhalten. Insbesondere keine Spielaktion bereits beim pointerdown ausführen und keine Doppelaktionen ergänzen. Keine Musik, Klicksounds oder weiteren Audiofunktionen in diesem Auftrag.

## Funktionsschutz und Abgrenzung

Neue Partie öffnet weiterhin das bestehende Setup. Bei laufender Partie bleibt die Rückfrage vor Abbruch erhalten; deren Abbrechen muss den gespeicherten Stand unverändert lassen. Spiel fortsetzen kehrt zur gleichen Frage, Hinweisphase und gegebenenfalls Pause zurück. Während noch keine Aktion bestätigt ist, darf eine visuelle Reaktion keinen vermeintlich erfolgreichen Spielstart oder gespeicherten Fortschritt darstellen.

Keine Änderung an IndexedDB-Name, Schema, Controller, Spielregeln, Blinds, Fragen, Hinweis-/Antwortdaten, Bildzuordnungen oder der Zahl von 186 Testfragen und 20 Bildern. Keine Daten löschen oder migrieren. Setup, laufende Partie und bestehende übrige Dialoge behalten ihre bisherige Gestaltung außerhalb des ausdrücklich genannten Startkontexts. Online-Modus bleibt reines Konzept. Keine Konten, Platzhalterfunktionen oder neue Statistik-Erfassung.

Dashboard-Folgenprüfung: kein Dashboard-Effekt vorgesehen, weil lediglich Home-Gestaltung und lokale Rückmeldung geändert werden; keine neuen Spielereignisse, Datenfelder oder Analytics. Falls sich bei Umsetzung doch ein Effekt zeigt, vor einer Ausweitung klären.

## Abnahme und risikogerechte Prüfung

Nach Umsetzung am endgültigen Stand bestehende Prüfungen ausführen: node scripts/check-sync.cjs, node scripts/check-question-update.cjs und node scripts/check-restoration.cjs. Buildless-Standalone: kein erfundener Framework-Build. Bestehende Tests nicht abschwächen. Keine Stichwerk-Partienmatrix oder zusätzlichen Massensimulationen für diese begrenzte UI-Änderung.

Gezielte Browserprüfung mit belegter tatsächlicher Größe:
- 390×844 ohne Spielstand: Reihenfolge, deaktiviertes Fortsetzen, kein Clipping und erreichbare Aktionen.
- 390×844 mit aktiver sowie pausierter Partie: gespeicherte Informationen, Fortsetzen identischer Zustand, Neustart-Rückfrage abbrechen erhält den Stand.
- 1280×720: Spaltenbreite, visuelle Hierarchie, Mauszustand und Tastaturfokus.
- 320×568: sinnvoller Scroll-Fallback, keine verdeckten Aktionen; mindestens eine Ansicht mit 200 % Schrift-/Zoomvergrößerung.
- Reduzierte Bewegung: keine Druckbewegung/Vibration, weiterhin eindeutiger Zustand.
- Gerätehaptik vorhanden, nicht vorhanden und abgewiesen: keine Bedienungsfehler; API-Simulation und echte Geräteprüfung getrennt berichten.
- Navigation Home → Setup → zurück sowie Home → Fortsetzen → Frage/Hinweis/Pause: kein Auslaufen der Home-Farben und -Effekte in andere Bildschirme; Regeln/Vollbild bleiben zugänglich, native Browserablehnung von Vollbild verständlich abgefangen.

Screenshots der tatsächlich umgesetzten Home-Ansicht mit und ohne gespeicherte Partie festhalten. Funktionsprüfung, technische Messwerte und subjektive optische Bewertung getrennt berichten. Fehlende echte iPhone-/Safari-/Vibrationsprüfung offen nennen; keine Desktop-Emulation als Geräteabnahme ausgeben. Die abschließende optische Bewertung übernimmt der Nutzer.

## Veröffentlichung und Dokumentation nach Freigabe

Erst nach ausdrücklicher Freigabe dieses Prompts programmieren. Nach bestandenen erforderlichen Prüfungen dieselbe Crosspoke-Site mit unverändertem Zugang und sichtbarer Testversion 1.0 aktualisieren: https://crosspoke-test.do-peter.chatgpt.site . Site-ID appgprj_6b088e014a708191901daa5359dc984d erhalten; keine neue Testseite und keine Veröffentlichung auf Stichwerk. Render nicht aktualisieren; GitHub-Commits mit [skip render].

Mac, GitHub, Notion und tatsächlich veröffentlichtes Artefakt nachvollziehbar abgleichen. Unter Interface 002 Idee und endgültigen Prompt erhalten; Freigabe, Umsetzung, Prüfung und Veröffentlichung getrennt dokumentieren. Im Change Log erst den wirklichen Stand als solchen eintragen. HANDOVER und Zusammenfassung mit aktuellem Testlink und ehrlichem Prüfbericht aktualisieren. Bei wesentlicher Umfangserweiterung den Prompt anpassen und erneut freigeben lassen.
