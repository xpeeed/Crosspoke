# Umsetzungsprompt – Crosspoke Spieltisch 001
Fassung 1 · 02.12.2026 · Vom Nutzer ausdrücklich mit „Freigegeben“ bestätigt. Umsetzung und Veröffentlichung abgeschlossen; ursprünglicher Prompttext bleibt als Auftragsnachweis erhalten.

## Ziel, Ausgangslage und Umfang
Gestalte ausschließlich den Spieltisch der bestehenden Crosspoke-Online-Testversion als gut lesbaren Quiz-Pokertisch. Aktive Mac-Kopie: /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Lies AGENTS.md, vollständige Projektanweisungen, aktuellen HANDOVER und Zusammenfassung, Spieltisch 001, online/client.html, online/engine.mjs und bisherigen Gameplay-Prüfbericht. Vor Änderungen aktuellen Mac-/GitHub-/Sites-Stand abgleichen.

Derzeit stehen Mitspieler in einem Raster oberhalb fortlaufender Frage-/Hinweis-/Lösungskarten; der aktive Spieler hat einen statischen Goldrand. Eigene Schätzung und Aktionen folgen darunter. Der Server liefert bereits feste Sitznummern, eigene Sitznummer, Akteur, Dealer/SB/BB, Rundeneinsätze, Stacks, Gesamtpot und phasenweise gefilterte Inhalte. Verwende diese Daten unverändert. Kein Eingriff in Spielregeln, Setzreihenfolge, Serveraktionen, Authentifizierung, Datenbankschema, Geheimhaltung, Antwortwert, Rundung oder Auszahlung. Offline-Modus, Startbildschirm und Lobby bleiben gestalterisch/funktional erhalten. Keine neuen Features in Gameplay 001, keine Löschzeitplan- oder Lastinfrastruktur in diesem Auftrag.

## Layout und Gestaltung
Behalte Crosspokes Petrol-/Dunkelblau-/Gold-Palette, Systemschrift für Lesetexte und zurückhaltende Georgia-Überschriften. Tisch als ruhige ovale beziehungsweise abgerundet rechteckige Fläche mit dezenter Kontur, keine neue Bilddatei, kein 3D-Rendering und keine dekorativen Karten. CSS eindeutig auf Online-Spieltisch begrenzen.

Desktop ab etwa 1000 CSS-Pixeln: Spieler am Tischrand rings um den zentralen Inhaltsbereich verteilen. Eigener Platz unten mittig, Gegner im Uhrzeigersinn in tatsächlicher Sitzreihenfolge relativ zur eigenen Sitznummer. Für 8 Plätze: eigener unten mittig, Gegner unten links, links mittig, oben links, oben mittig, oben rechts, rechts mittig, unten rechts. Für weniger Teilnehmer freie Positionen ausgewogen nutzen; die relative Sitzreihenfolge bleibt erhalten. Sitzplätze beim Fold/Ausscheiden nicht neu sortieren. Keine pixelgenauen absoluten Textpositionen, die bei langen Namen/Schriftvergrößerung kollidieren.

Smartphone/enge Ansichten: Gegner kompakt am oberen Tischrand, eigener Platz unten, zentraler Inhalt über die volle nutzbare Breite. Konkreter Vorschlag: bei rund 390 px bis zu vier Gegnerfelder pro Zeile, sieben Gegner auf zwei Zeilen; bei 320 px höchstens drei pro Zeile, erforderlichenfalls drei Zeilen. Felder müssen mindestens Name, Stack und Zustand lesbar zeigen, Chips/Marker dürfen nichts verdecken. Schrift nicht unter 14 px drücken, um alles in eine Zeile zu zwingen. Lange Namen sinnvoll bis zwei Zeilen umbrechen; vollständiger Name muss zugänglich bleiben. Bei vergrößerter Schrift Zahl der Spalten weiter reduzieren.

Zwischen etwa 600 und 999 px je nach tatsächlich verfügbarer Breite kompakte obere Gegneranordnung oder seitliche Plätze nutzen; zentralem Inhalt mindestens eine gut lesbare Spalte lassen. Keine eng gequetschte Desktop-Ovalansicht auf dem Handy. Bei 2–8 Teilnehmern keine horizontale Überbreite. Scrollen bei kleiner Höhe, langen Fragen oder großer Schrift ist zulässig und besser als Überlagerung.

## Pot, Einsätze und Positionschips
Zentral oberhalb des Inhalts Gesamtpot mit Beschriftung „Pot“ und vollständigem numerischen Chipbetrag anzeigen. Pro Spieler seinen serverseitigen aktuellen Rundeneinsatz als kleine Chipscheibe plus „Einsatz X“ unmittelbar zum Tisch hin anzeigen; Stack daneben eindeutig „X Chips“. Keine animierte Doppelzählung, keine erfundenen Chipstapelwerte, keine Berechnung eines anderen Pots im Client.

D / SB / BB als eigenständige kontrastreiche Positionsmarker, nicht als Einsatzbeträge. Zugängliche Namen „Dealer“, „Small Blind“, „Big Blind“. Position ausschließlich aus hand.dealer / hand.sb / hand.bb, Darstellung relativ zur eigenen Sitznummer drehen, keine unabhängige Buttonlogik. Heads-up: D und SB gemeinsam am selben Platz; BB am anderen. Marker beim tatsächlichen Handwechsel an neue Position setzen. Keine notwendige Fluganimation; bei reduzierter Bewegung unmittelbar aktualisieren. In Lobby oder ohne gültige Hand keine alten Marker anzeigen.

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
Bestehende node scripts/check-sync.cjs, check-question-update.cjs, check-restoration.cjs, node --test tests/online*.test.mjs und node online/build.mjs am endgültigen Stand ausführen. Bestehende Tests nicht abschwächen. Reiner Client-Umbau: keine zusätzliche Massensimulationsmatrix oder neue Regeländerung.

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
Erst nach ausdrücklicher Freigabe dieser Fassung implementieren. Nach bestandenen erforderlichen Checks dieselbe Site appgprj_6b088e014a708191901daa5359dc984d auf https://crosspoke-test.do-peter.chatgpt.site aktualisieren. Testversion 1.0, Zugang, Offline-Speicher und aktive Online-Partien erhalten. Kein D1-Schemawechsel und keine neue öffentliche Site. Render nicht aktualisieren; Commits mit [skip render].

Mac, GitHub, Notion und geprüftes Sites-Artefakt abgleichen. Idee, Prompt, Freigabe, Umsetzung, Prüfung und Veröffentlichung in Spieltisch 001 getrennt pflegen. Change Log nur für tatsächlichen Stand, HANDOVER/Zusammenfassung/Testlink und ehrlichen Prüfbericht aktualisieren. Frühere Gameplay-Betriebsgrenzen wie fehlender unabhängiger Löschzeitplan bleiben davon getrennt und nicht als erledigt markieren.
