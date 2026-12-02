Here is the result of "fetch" for the Page with URL https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089 as of 2026-12-02T07:58:40.665Z:
<page url="https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089" icon="♠️">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Online","Freigabe":"Bestätigt","Horizont":"Short-Term","Name":"Spieltisch 001","Quelle":"https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11","Status":"Umgesetzt","url":"https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"♠️"}</iconMetadata>
<content>
## Fassung 1 freigegeben · <date start="2026-12-02" />

Nutzer hat auf die konkrete Freigabefrage mit „Freigegeben“ zugestimmt. Umsetzung von Spieltisch 001 gemäß Fassung 1 beauftragt. Clientgestaltung umgesetzt, erforderliche Prüfungen bestanden und bestehende Testseite erfolgreich aktualisiert. Aktueller Abschluss siehe unten; frühere Planungsstände bleiben als Historie erhalten. Frühere ausstehende Freigaben sind historisch.

<b><u>Idee</u></b>

Desktop: Mitspieler rings um einen angedeuteten Pokertisch; eigener Platz unten. Smartphone: platzsparende Anordnung nach dem Prinzip von Stichwerk, zentraler Inhalt bleibt gut lesbar. Die konkrete Smartphone-Anordnung wird im Prompt als Vorschlag festgelegt und vor Umsetzung freigegeben.

Frage und Hinweise zentral. Pro Phase zunächst den neuesten verfügbaren Inhalt zeigen: Frage, Hinweis 1, Hinweis 2, danach Lösung. Jeder Spieler kann lokal zu bereits aufgedeckten Inhalten zurückblättern; dies ändert weder gemeinsame Phase noch Zug. Neue Inhalte beim Aufdecken automatisch anzeigen. Einheit und nötige Genauigkeit bleiben sichtbar.

Gesamtpot zentral oberhalb des Inhalts. Aktuelle Rundeneinsätze als Chipanzeige unmittelbar am jeweiligen Spielerplatz; verbleibender Chipstand klar davon getrennt beim Namen.

Dealer, Small Blind und Big Blind als beschriftete Chips D / SB / BB an den Spielerplätzen anzeigen. Sie folgen den tatsächlichen serverseitigen Positionen zur nächsten Hand, nicht den gesetzten Chipbeträgen. Im Heads-up trägt der Dealer auch den SB-Marker.

Eigene geheime Schätzung und Aktionen unten. Spieler am Zug mit goldener umlaufender Rahmenmarkierung wie beim Stichwerk-Prinzip kennzeichnen; zusätzlich „Am Zug“ beziehungsweise „Du bist dran“. Kein Countdown suggerieren. Bei reduzierter Bewegung statischer Rahmen. Keine neuen Sounds oder physischen Vibrationsfunktionen aus dieser Idee ableiten.

Nutzer hat am 02.12.2026 beauftragt, diese gemeinsam besprochene Richtung als Idee festzuhalten und den konkreten Umsetzungsprompt auszuarbeiten. Ideenbestätigung ist keine Freigabe der endgültigen Promptfassung.

## Auftrag · <date start="2026-12-02" />

Vision-Board-Eintrag anlegen, anschließend Ideen gemeinsam sammeln. Geltungsbereich: Online-Spieltisch. Der bestehende Offline-Modus und der Startbildschirm sind nicht automatisch Teil dieser Aufgabe.

## Gesprächsgrundlage

Mögliche Themen für die gemeinsame Besprechung, noch keine beschlossenen Anforderungen:

- Anordnung von Mitspielern, Chipständen, Einsätzen und Pot.
- Platz und Lesbarkeit von Frage, Bildern und Hinweisen.
- Eigene geheime Schätzung und eindeutige Zuganzeige.
- Bedienfläche für Checken, Mitgehen, Passen, Erhöhen und All-in.
- Spielgefühl und Rückmeldungen beim Setzen und bei der Potvergabe.
- Handyansicht und verfügbare Fläche.

Erst bestätigte Ergebnisse als Anforderungen festhalten. Einen konkreten Umsetzungsprompt nach Bestandsprüfung und Brainstorming erstellen; noch kein fertiger Prompt und keine Umsetzungsfreigabe. Keine Spielregeln oder Setzlogik durch Gestaltungsentscheidungen verändern.

<mention url="https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11">Gameplay 001</mention>

## Bestandsprüfung · <date start="2026-12-02" />

Online-Client und Serverprojektion der aktiven Mac-Kopie geprüft (GitHub-/Mac-Ausgangspunkt f97c1a98abeb4abeed33d6e3d6cb4221ce1837c3). Alle notwendigen Positions-/Einsatz-/Inhaltsdaten bereits vorhanden. Stichwerks lokale .turn-ring-Regeln und updateTurnIndicators gelesen: SVG-Kontur mit umlaufender Lücke, 3-Sekunden-Schleife, erhaltener Zeitbasis und statischer Reduced-Motion-Darstellung. Nur Quellcodebeobachtung; keine neue Browser-/Geräte-/Animationsabnahme. Konkrete mobile Rasteranordnung ist ein Vorschlag dieser Promptfassung, keine Behauptung identischer Stichwerk-Darstellung.

<toggle>
<b><u>Definition/Prompt – Fassung 1 zur Freigabe</u></b>

# Umsetzungsprompt – Crosspoke Spieltisch 001

Fassung 1 · 02.12.2026 · Vorschlag zur ausdrücklichen Nutzerfreigabe. Noch nicht ausführen.

## Ziel, Ausgangslage und Umfang

Gestalte ausschließlich den Spieltisch der bestehenden Crosspoke-Online-Testversion als gut lesbaren Quiz-Pokertisch. Aktive Mac-Kopie: /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Lies [AGENTS.md](http://AGENTS.md), vollständige Projektanweisungen, aktuellen HANDOVER und Zusammenfassung, Spieltisch 001, online/client.html, online/engine.mjs und bisherigen Gameplay-Prüfbericht. Vor Änderungen aktuellen Mac-/GitHub-/Sites-Stand abgleichen.

Derzeit stehen Mitspieler in einem Raster oberhalb fortlaufender Frage-/Hinweis-/Lösungskarten; der aktive Spieler hat einen statischen Goldrand. Eigene Schätzung und Aktionen folgen darunter. Der Server liefert bereits feste Sitznummern, eigene Sitznummer, Akteur, Dealer/SB/BB, Rundeneinsätze, Stacks, Gesamtpot und phasenweise gefilterte Inhalte. Verwende diese Daten unverändert. Kein Eingriff in Spielregeln, Setzreihenfolge, Serveraktionen, Authentifizierung, Datenbankschema, Geheimhaltung, Antwortwert, Rundung oder Auszahlung. Offline-Modus, Startbildschirm und Lobby bleiben gestalterisch/funktional erhalten. Keine neuen Features in Gameplay 001, keine Löschzeitplan- oder Lastinfrastruktur in diesem Auftrag.

## Layout und Gestaltung

Behalte Crosspokes Petrol-/Dunkelblau-/Gold-Palette, Systemschrift für Lesetexte und zurückhaltende Georgia-Überschriften. Tisch als ruhige ovale beziehungsweise abgerundet rechteckige Fläche mit dezenter Kontur, keine neue Bilddatei, kein 3D-Rendering und keine dekorativen Karten. CSS eindeutig auf Online-Spieltisch begrenzen.

Desktop ab etwa 1000 CSS-Pixeln: Spieler am Tischrand rings um den zentralen Inhaltsbereich verteilen. Eigener Platz unten mittig, Gegner im Uhrzeigersinn in tatsächlicher Sitzreihenfolge relativ zur eigenen Sitznummer. Für 8 Plätze: eigener unten mittig, Gegner unten links, links mittig, oben links, oben mittig, oben rechts, rechts mittig, unten rechts. Für weniger Teilnehmer freie Positionen ausgewogen nutzen; die relative Sitzreihenfolge bleibt erhalten. Sitzplätze beim Fold/Ausscheiden nicht neu sortieren. Keine pixelgenauen absoluten Textpositionen, die bei langen Namen/Schriftvergrößerung kollidieren.

Smartphone/enge Ansichten: Gegner kompakt am oberen Tischrand, eigener Platz unten, zentraler Inhalt über die volle nutzbare Breite. Konkreter Vorschlag: bei rund 390 px bis zu vier Gegnerfelder pro Zeile, sieben Gegner auf zwei Zeilen; bei 320 px höchstens drei pro Zeile, erforderlichenfalls drei Zeilen. Felder müssen mindestens Name, Stack und Zustand lesbar zeigen, Chips/Marker dürfen nichts verdecken. Schrift nicht unter 14 px drücken, um alles in eine Zeile zu zwingen. Lange Namen sinnvoll bis zwei Zeilen umbrechen; vollständiger Name muss zugänglich bleiben. Bei vergrößerter Schrift Zahl der Spalten weiter reduzieren.

Zwischen etwa 600 und 999 px je nach tatsächlich verfügbarer Breite kompakte obere Gegneranordnung oder seitliche Plätze nutzen; zentralem Inhalt mindestens eine gut lesbare Spalte lassen. Keine eng gequetschte Desktop-Ovalansicht auf dem Handy. Bei 2–8 Teilnehmern keine horizontale Überbreite. Scrollen bei kleiner Höhe, langen Fragen oder großer Schrift ist zulässig und besser als Überlagerung.

## Pot, Einsätze und Positionschips

Zentral oberhalb des Inhalts Gesamtpot mit Beschriftung „Pot“ und vollständigem numerischen Chipbetrag anzeigen. Pro Spieler seinen serverseitigen aktuellen Rundeneinsatz als kleine Chipscheibe plus „Einsatz X“ unmittelbar zum Tisch hin anzeigen; Stack daneben eindeutig „X Chips“. Keine animierte Doppelzählung, keine erfundenen Chipstapelwerte, keine Berechnung eines anderen Pots im Client.

D / SB / BB als eigenständige kontrastreiche Positionsmarker, nicht als Einsatzbeträge. Zugängliche Namen „Dealer“, „Small Blind“, „Big Blind“. Position ausschließlich aus [hand.dealer](http://hand.dealer) / [hand.sb](http://hand.sb) / [hand.bb](http://hand.bb), Darstellung relativ zur eigenen Sitznummer drehen, keine unabhängige Buttonlogik. Heads-up: D und SB gemeinsam am selben Platz; BB am anderen. Marker beim tatsächlichen Handwechsel an neue Position setzen. Keine notwendige Fluganimation; bei reduzierter Bewegung unmittelbar aktualisieren. In Lobby oder ohne gültige Hand keine alten Marker anzeigen.

Ergebnisdarstellung darf den Gesamtpot aus den bereits abgerechneten Potgrößen als „Verteilter Pot“ kennzeichnen; der Server setzt gebundene Einsätze nach Auszahlung auf null. Nicht versehentlich „Pot 0“ als verlorene Gewinne darstellen. Haupt-/Side-Pot-Ergebnisse und Auszahlungen bleiben nachvollziehbar erreichbar. Diese Anzeigeänderung darf keine Abrechnung auslösen.

## Zentraler Inhalt mit persönlichem Blättern

Zeige genau eine zentrale Inhaltsseite: Frage, H1, H2 oder Lösung. Kompakte erreichbare Reiter mit eindeutiger Auswahl und Tastaturbedienung. Nur bereits vom Server ausgelieferte Inhalte aktivieren; noch nicht freigegebene Reiter als gesperrt erklären, niemals aus dem öffentlichen Offline-Datensatz vorladen. Verfügbarkeit anhand tatsächlich enthaltener Felder bestimmen, nicht bloß anhand einer Phasenzahl. Insbesondere gibt ein unangefochtenes Fold-Ergebnis die Lösung nicht automatisch frei.

Bei erster Ansicht oder neuer Hand neueste tatsächlich veröffentlichte Seite auswählen. Bei neuem Hinweis/Lösung automatisch zur gerade neu veröffentlichten Seite wechseln. Danach persönliche Auswahl über normale Polls, Präsenz-/Ready-Updates, eigene Setzaktionen und DOM-Neuaufbau erhalten. Nur neue Hand oder neu verfügbare Inhalte dürfen die Auswahl automatisch ändern; nicht jede Raumrevision. Nach einem Reload darf initial wieder der neueste Inhalt erscheinen. Auswahl nur lokaler UI-Zustand, keine Serveraktion und kein gemeinsamer Zustand.

Die aktuelle gemeinsame Spielphase bleibt unabhängig von der persönlich betrachteten Seite beschriftet, etwa „Setzrunde Hinweis 2 · Ansicht: Frage“. Wechsel zwischen Reitern setzt keine Chips und bestätigt keine Aktion. „Du bist dran“ und erlaubte Pokeraktionen gelten weiterhin für die tatsächliche aktuelle Phase.

Einheit und gegebenenfalls nötige Nachkommastellen als dauerhaft sichtbare Metazeile anzeigen. Fragebild und neutraler Fragekontext auf der Frageseite; Kontext nur über bestehendes Aufklappen. Auf H1/H2 nur jeweiliger Hinweis mit kurzer Überschrift, keine zweite gleichzeitige Fragekarte. Lösungsseite mit Referenzwert/Einheit und vorhandener Erklärung. Lange Texte und vorhandene Bilder skalieren/scrollen ohne Beschnitt. Fehlerhafte Bilder behalten sinnvolle Alternativinformation. Keine neuen Bilder oder Frageänderungen.

## Eigener Platz und Bedienfläche

Eigener Spielerplatz bleibt unten bei eigener geheimer Schätzung und Bedienung verankert. Vor Abgabe bisherige Eingabe und Bestätigung erhalten; nach Abgabe nur eigene bestätigte Zahl sichtbar. Eigene Schätzung auch beim Betrachten älterer Inhalte verfügbar. Andere Spielerwerte nicht durch Tischansicht, Tooltips oder ARIA zugänglich machen.

Vorhandene Aktionen Check/Call/Fold/Raise, Regler, Zahlenfeld, Zusatzbetrag und All-in-Bestätigung weiterverwenden. Bottom-Bereich im normalen Fluss, auf ausreichend hohen Ansichten optional sticky innerhalb klar begrenzter Fläche; niemals Frage, Mitspieler, Dialoge oder Browser-/Safe-Area verdecken. Bei geringer Höhe oder 200%-Schrift Sticky-Verhalten zugunsten Scrollen aufheben. Keine neue fixe Leiste über anderen Inhalten.

Keine Aktionen außerhalb eigener Berechtigung; während Bestätigung/Senden bestehende Sperren erhalten. Poll-/Renderupdates dürfen Fokus, Schätzungsentwurf oder Reglerauswahl nicht unnötig verlieren. Wird ein Einsatz durch eine neue echte Spielsituation ungültig, Auswahl sichtbar neu validieren und nicht heimlich absenden.

Pause, Verbindungsfehler, ausgeschiedene/gefaltete/all-in Spieler und wartende Schätzungen klar unterscheiden. In Pause keine aktive Zuganimation und keine vorgetäuschte ausführbare Setzaktion. Regeln, Meldung, Fehlfrage, Aufgabe, Fortsetzen und Ergebnis weiterhin erreichbar; nicht alles gleichzeitig als dominante Hauptaktion darstellen.

## Goldene Zugmarkierung

Stichwerks lokale Referenz verwendet einen SVG-Rechteckpfad mit goldener Kontur, umlaufender Lücke und linearer 3-Sekunden-Schleife. Übertrage das Prinzip auf den jeweils aktiven Spielerplatz, beim eigenen Zug auf den eigenen Platz. Zusätzlich statischer Status „Am Zug“ / „Du bist dran“; nicht allein Farbe/Bewegung verwenden.

Eine gleichmäßig umlaufende Kontur beziehungsweise Lücke, keine sich leerende Fortschrittsanzeige, kein Countdown, kein Blinken und keine animierte gesamte Kartenfläche. Pointer-Ereignisse durchlassen, keine Layoutverschiebung. Größe/Radius an tatsächliche Karte anpassen; Animationsphase bei unverändertem Akteur/Hand/Spielphase über Poll-/Renderupdates erhalten. Beim Akteur- oder Handwechsel sauber wechseln, alte Animationen entfernen. Bei Größenänderung korrekt nachführen. prefers-reduced-motion sowie Pause/verborgener Tab: statische klare Kontur beziehungsweise pausierte Animation; keine neue Vibration oder Audio.

## Sicherheit, Technik und fachliche Grenzen

Vorrangig online/client.html und gegebenenfalls daraus sauber ausgelagerte Client-Module bearbeiten; online/build.mjs nur bei nötiger Einbindung ändern. Keine neue Bibliothek oder Frameworkmigration. Online-Engine, D1-Raumstand, Command-IDs, Revisionen, Sitzkennung, Herkunftsprüfung, Antwortprojektionen und Settlement unverändert. Keine zusätzliche Telemetrie oder Dashboardfelder. Client-UI-Auswahl darf keinen API-Request zum Phasenwechsel erzeugen. Falls für Gestaltung fehlende Daten auffallen, nur risikoarme öffentliche Darstellungsfelder nach konkreter Prüfung ergänzen; keine stillen Geheimhaltungs-/Ablaufänderungen. Wesentliche Ausweitung neu freigeben lassen.

Referenzbeobachtung und Vorschlag trennen: lokale Stichwerk-Quellen gelesen, keine erneute echte Geräte-/Animationsmessung behaupten. Keine Stichwerk-Assets, Karten, Texte oder dessen Site-Identität übernehmen.

## Abnahme und gezielte Prüfung

Bestehende node scripts/check-sync.cjs, check-question-update.cjs, check-restoration.cjs, node --test tests/online\*.test.mjs und node online/build.mjs am endgültigen Stand ausführen. Bestehende Tests nicht abschwächen. Reiner Client-Umbau: keine zusätzliche Massensimulationsmatrix oder neue Regeländerung.

Gezielte UI-/Clienttests:

- 2, 4 und 8 Teilnehmer bei Desktop 1280×720 und Handy 390×844; 320×568 mit 8 Teilnehmern, Querformat und 200%-Schrift. Keine Kollision, horizontale Überbreite oder verdeckte Aktion. Mindestens eine Frage mit Bild und eine lange Frage/Hinweis.
- Tatsächliche eigene Sitzposition an verschiedenen Server-Sitzen; Reihenfolge, Dealer/SB/BB, Heads-up-Doppelmarker, nächste Hand sowie Fold/Ausscheiden/All-in ohne ungewollte Neusortierung.
- Frage → H1 → zurück zur Frage; normaler Poll/Ready/Zug bewahrt lokale Auswahl; H2-Veröffentlichung wechselt auf H2. Zweiter Client kann währenddessen unabhängig einen anderen freigegebenen Inhalt ansehen. Kein gemeinsamer Zustandswechsel durch Reiter.
- Gesperrte H2/Lösung weder DOM/ARIA noch API-Datenzugriff vor Freigabe; Fold-Ergebnis ohne ausgelieferte Lösung; Runout mit übersprungenen Phasen; neue/ersetzte Hand, Reload und Raumwechsel ohne alte Inhalte.
- Aktiver Rahmen bei Gegner/eigenem Zug, erhaltene Zeitbasis, Größenänderung, Pause und reduzierte Bewegung; keine Vorstellung einer Frist und keine doppelten Animationsschleifen.
- Schätzung bestätigen, Check/Call, Regler/All-in, Pause/Fortsetzen und Ergebnis in mindestens einer echten lokalen Mehrclient-Partie. Stale-Aktion und verlorene Verbindung bleiben verständlich, keine Doppelaktion durch Blättern.
- Ergebnis mit Haupt-/Side-Pot und keine optisch verlorene Auszahlung; vorhandene Servertests als Regelbeleg, UI-Fixtures ausdrücklich als solche kennzeichnen.

Screenshotbelege für Desktop-/Handytisch, H1 mit persönlicher Rückblättermöglichkeit, Marker/aktiver Rahmen und Ergebnis sichern. Nach Deployment normal authentifizierten Live-Zugriff prüfen. Notwendige Anmeldung nur im bereits autorisierten Rahmen; keine Bypass-Tokens oder Erweiterung der Sites-Sichtbarkeit. Funktionsprüfung, Animationseindruck und echte Geräteabnahme getrennt berichten. Endgültige optische Bewertung durch Nutzer.

## Veröffentlichung und Dokumentation

Erst nach ausdrücklicher Freigabe dieser Fassung implementieren. Nach bestandenen erforderlichen Checks dieselbe Site appgprj\_6b088e014a708191901daa5359dc984d auf [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site) aktualisieren. Testversion 1.0, Zugang, Offline-Speicher und aktive Online-Partien erhalten. Kein D1-Schemawechsel und keine neue öffentliche Site. Render nicht aktualisieren; Commits mit \[skip render\].

Mac, GitHub, Notion und geprüftes Sites-Artefakt abgleichen. Idee, Prompt, Freigabe, Umsetzung, Prüfung und Veröffentlichung in Spieltisch 001 getrennt pflegen. Change Log nur für tatsächlichen Stand, HANDOVER/Zusammenfassung/Testlink und ehrlichen Prüfbericht aktualisieren. Frühere Gameplay-Betriebsgrenzen wie fehlender unabhängiger Löschzeitplan bleiben davon getrennt und nicht als erledigt markieren.
</toggle>

Historischer Planungsstatus vor der späteren ausdrücklichen Freigabe: Idee und Fassung 1 ausgearbeitet; Umsetzung damals noch offen.

## Umsetzung und Prüfung · <date start="2026-12-02" />

Online-Spieltisch mit Gegnern ringsum am Desktop, kompaktem oberen Raster auf schmalen Ansichten und eigenem Platz unten umgesetzt. Pot zentral, Rundeneinsätze und Chipstände getrennt, D/SB/BB aus Serverpositionen. Lange Namen mobil bis zwei Zeilen, vollständiger Name zugänglich. Benannter Verbindungsindikator.

Persönliche Reiter Frage/H1/H2/Lösung verwenden ausschließlich ausgelieferte Felder. Normale Updates und eigene Aktionen bewahren die Auswahl; neue Hinweise und Hände wählen den neuesten Inhalt. Einheit/Genauigkeit bleiben sichtbar. Eigene Schätzung und bestehende Setz-/All-in-Bedienung darunter; weitere Aktionen aufklappbar, Fehlermeldungen unabhängig sichtbar. Goldener SVG-Zugrahmen mit erhaltener Zeitbasis und statischer Reduced-Motion-Darstellung.

Drei bestehende Prüfskripte bestanden: 186 Fragen, 20 Bildzuordnungen, 744 geschützte Phasenprojektionen, 21 Standalone-Speicherverträge. 21 Online-Tests plus 7 neue Clienttests und Worker-Build bestanden. Engine, Raumdienst, Authentifizierung, Datenbankschema, Fragen und Offline-HTML unverändert.

Browser-Fixtures: 2/4/8 Spieler bei 1280×720 und 390×844, zusätzlich 320×568, 844×390 und 200%-Schrift; keine horizontale Überbreite. Blättern, Tastatur, neue Hinweise, laufender Rahmen nach Neurendern, Pause und simulierte reduzierte Bewegung geprüft. Fixtures sind keine echten Mehrspielerpartien.

Echte lokale Mehrclient-Partie mit getrennten Browserprofilen: private Schätzungen, Check/Call, Erhöhung, H1/H2, unterschiedliche persönliche Ansichten, Pause/Fortsetzen und All-in bis einmaliger Auszahlung von 4.000 Chips bestanden. Revanche setzt Inhalte zurück. Geplanter Verbindungsabbruch erhält Tisch und Eingabeentwurf; Stale-Revision verständlich abgewiesen. Keine echte iPhone-/Safari-, Gruppen-, physische Haptik- oder Lastabnahme.

## Veröffentlichung

[Crosspoke – Testversion 1.0](https://crosspoke-test.do-peter.chatgpt.site) erfolgreich aktualisiert. Bestehende Site und Zugang unverändert. Quelle 08b5cf88c15ee616288cd7e772f48709433e51a9; Deployment appgdep\_6b0fcf1b02c48191a068c3bfbc5966ed. Normal authentifizierter Live-Zugriff über vorhandene Anmeldung erfolgreich: vorhandene Partie wiederhergestellt, neue Tischansicht, Lösung und persönliches Zurückblättern bestätigt. Keine Bypass-Tokens.

Render unverändert. Frühere Gameplay-Betriebsgrenzen (unabhängiger Löschzeitplan, reale Geräte-/Gruppen- und Last-/Kostenabnahme) bleiben offen. Optische Endbewertung durch Nutzer.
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