Here is the result of "fetch" for the Page with URL https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974 as of 2026-12-01T14:15:29.201Z:
<page url="https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974" icon="🎨">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Spiel","Freigabe":"Bestätigt","Horizont":"Short-Term","Name":"Interface 002","Quelle":"https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7","Status":"Umgesetzt","url":"https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🎨"}</iconMetadata>
<content>
## Umsetzung, Prüfung und Veröffentlichung · <date start="2026-12-01" />

Freigegebenen Prompt umgesetzt: Home mit Petrol-/Dunkelblau-Verlauf, Georgia-Schriftzug, Goldknopf, plastischer Druckrückmeldung, klaren Hauptaktionen und kompakter Partieinfo. Bestehende Spiel-/Speicherlogik, 186 Fragen und 20 Bilder erhalten. Optionale 10-ms-Vibration ausschließlich bei aktivem Touch; reduzierte Bewegung und API-Fehler berücksichtigt.

Alle drei bestehenden Prüfskripte bestanden (einschließlich 21 Speicherverträgen und 744 Phasenprojektionen). Browser: 390×844, 1280×720, 320×568, 844×390; H1 nach Reload und abgebrochenem Neustart erhalten, Pause erhalten, Regeln und Tastaturfokus geprüft. 200%-Schriftüberlauf behoben und nachgeprüft. Isolierte QA-Fixtures für Bewegung, Speicher- und Vollbildfehler; 11 simulierte Feedbackzweige. Keine reale iPhone-/Safari-/Vibrationsabnahme oder neue Gruppenrunde. Optische Bewertung durch Nutzer noch offen.

[Bestehende Testversion 1.0 öffnen](https://crosspoke-test.do-peter.chatgpt.site) – Sites succeeded. Quelle: 8dfd8776035024653a504e0898bf1339bba21175; Deployment: appgdep\_6b0ed6540eb481919f11558b3bdac2f4. Zugang unverändert. Render nicht aktualisiert. Vollständiger lokaler Bericht: docs/[PRUEFBERICHT-INTERFACE-002-2026-12-01.md](http://PRUEFBERICHT-INTERFACE-002-2026-12-01.md). Nachfolgende Planungsstände bleiben historisch erhalten.

## Ausdrückliche Promptfreigabe · <date start="2026-12-01" />

Nutzer hat die vorliegende Fassung von Interface 002 mit „Ja, Prompt freigeben und umsetzen“ ausdrücklich zur Umsetzung und anschließenden Aktualisierung der bestehenden Testseite freigegeben. Der unten erhaltene Vorschlagstext dokumentiert die freigegebene Fassung; frühere Hinweise auf ausstehende Freigabe sind historisch. Umsetzung begonnen; Prüfung und Veröffentlichung noch offen.

<b><u>Idee</u></b>

Crosspokes Startbildschirm an Farbdesign, Wertigkeit und fühlbare Bedienung von Stichwerk angleichen. Der aktuelle Bildschirm wirkt dem Nutzer zu roh. Crosspoke soll seine Spielidentität und bestehenden Funktionen behalten.

## Auftrag und Freigabegrenze

Beauftragt sind zunächst Bestandsprüfung, Vergleich mit Stichwerk und ein konkreter vollständiger Umsetzungsprompt. Erst nach ausdrücklicher Nutzerfreigabe dieses Prompts darf Spielcode geändert werden. Noch keine Umsetzung oder Veröffentlichung.

## Prüfung

Eigene Crosspoke-Projektanweisungen sind vorhanden. Der ausdrückliche Ablauf Prüfung → konkreter Prompt → Freigabe → Umsetzung wird als verbindliche Ergänzung dokumentiert. Stichwerks Freigabeverfahren ist Vorbild; dessen Site-IDs und Spiel-/Bot-Testmatrix werden nicht auf Crosspoke übertragen.

## Ergebnis der Bestandsprüfung

Stichwerk im Live-Browser bei tatsächlich 1280×720 und in den lokalen Menüregeln verglichen: Petrol-/Dunkelblau-Verlauf, Gold #efb643, Georgia für zentrale Überschriften, Knöpfe mit 17 px Rundung, fester Unterkante und 80 ms Druckrückmeldung. Crosspoke hat aktuell flache Knöpfe ohne Schatten und einen sehr großen serifenlosen Schriftzug. Diese Beobachtung begründet den untenstehenden konkreten Vorschlag; sie ist noch keine Abnahme eines neuen Crosspoke-Designs.

Stichwerks Code enthält optionale 10-ms-Vibration; echte Gerätewirkung wurde hier nicht gemessen. Die Vibration API ist eingeschränkt verfügbar. [MDN](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API). Vorschlag: visuelle Druckrückmeldung zuverlässig, physische Vibration nur als nicht notwendige Ergänzung. Keine neuen Sounds oder Musik.

<mention url="https://app.notion.com/p/424f73ae951f816f9da0e84530307823">M4.2 – Technische Spezifikation</mention>

<toggle>
<b><u>Definition/Prompt</u></b>

# Umsetzungsprompt – Crosspoke Interface 002

<b>Status: konkreter Vorschlag zur ausdrücklichen Nutzerfreigabe. Noch nicht freigegeben. Erst nach Freigabe dieser Fassung ausführen.</b>

## Ziel und Ausgangslage

Gestalte ausschließlich Crosspokes Startbildschirm hochwertiger und als erkennbare Designfamilie mit Stichwerk. Die aktive Crosspoke-Testversion 1.0 besitzt Neues Spiel, Spiel fortsetzen, Spielregeln, Vollbild sowie eine lokale Spielstand-Wiederherstellung. Diese Funktionen bleiben erhalten. Der Start wirkt derzeit flach und roh: sehr großer serifenloser Schriftzug, blasser Goldton, einfache Rahmenknöpfe und viel ungenutzter Raum.

Referenz sind der tatsächlich betrachtete Stichwerk-Startbildschirm und dessen aktuelle lokale Menügestaltung. Übertrage Farben, Typografie-Hierarchie, Oberflächentiefe und unmittelbare Knopfrückmeldung; keine Stichwerk-Spielkarten, Figuren, Profile oder Spielmodi. Crosspoke bleibt ein eigenständiges Quiz-Poker-Spiel.

## Vorarbeit und Geltungsbereich

Lies Crosspokes [AGENTS.md](http://AGENTS.md), docs/[PROJEKTANWEISUNGEN.md](http://PROJEKTANWEISUNGEN.md), aktuellen HANDOVER und den Eintrag Interface 002 im Short-Term-Vision-Board. Prüfe vor Umsetzung den dann aktuellen Mac-/GitHub-/Sites-Stand. Arbeite an der aktiven Mac-Kopie unter /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Historische development-Pakete und andere Spiele bleiben unverändert.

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

Analog zur Stichwerk-Menülogik ist ein einzelner optionaler Vibrationsimpuls von ungefähr 10 ms bei bewusster Berührung eines aktiven Home-Knopfs vorgesehen, ausschließlich wenn die Browser-API vorhanden und nutzbar ist. Abweisung, false-Rückgabe oder fehlende Unterstützung darf die Bedienung niemals blockieren. Keine Vibration bei Rendern, Wiederherstellen, deaktivierten Knöpfen oder durch eine zweite parallele Touch-/Click-Behandlung. Echte Gerätehaptik wird nur nach tatsächlicher Prüfung so bezeichnet; keine allgemeine iPhone-/Safari- oder Gerätegarantie. Die Vibration API ist laut MDN nur eingeschränkt verfügbar: [https://developer.mozilla.org/en-US/docs/Web/API/Vibration\_API](https://developer.mozilla.org/en-US/docs/Web/API/Vibration_API) .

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

Erst nach ausdrücklicher Freigabe dieses Prompts programmieren. Nach bestandenen erforderlichen Prüfungen dieselbe Crosspoke-Site mit unverändertem Zugang und sichtbarer Testversion 1.0 aktualisieren: [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site) . Site-ID appgprj\_6b088e014a708191901daa5359dc984d erhalten; keine neue Testseite und keine Veröffentlichung auf Stichwerk. Render nicht aktualisieren; GitHub-Commits mit \[skip render\].

Mac, GitHub, Notion und tatsächlich veröffentlichtes Artefakt nachvollziehbar abgleichen. Unter Interface 002 Idee und endgültigen Prompt erhalten; Freigabe, Umsetzung, Prüfung und Veröffentlichung getrennt dokumentieren. Im Change Log erst den wirklichen Stand als solchen eintragen. HANDOVER und Zusammenfassung mit aktuellem Testlink und ehrlichem Prüfbericht aktualisieren. Bei wesentlicher Umfangserweiterung den Prompt anpassen und erneut freigeben lassen.
</toggle>

## Status

Planung und Analyse beauftragt. Umsetzung nicht freigegeben. Online-Modus bleibt zurückgestellt.
</content>
</page>

<parent-data-source-schema url="collection://429f73ae-951f-8197-96c6-000b602c269d">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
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
