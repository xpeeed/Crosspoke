# Umsetzungsprompt – Crosspoke Spieltisch 002
Fassung 1 · 03.12.2026 · Ausdrücklich freigegeben, umgesetzt, geprüft und veröffentlicht. Prüfbericht docs/PRUEFBERICHT-SPIELTISCH-002-2026-12-03.md; ursprüngliche Anforderungen unten erhalten.

## 1. Ziel und geprüfte Ausgangslage
Optimiere ausschließlich den bestehenden Online-Spieltisch für Smartphones: räumlicher Pokertisch mit acht Plätzen, gut lesbare Frage und ohne Seitenscroll erreichbare normale Spielaktionen. Grundlage sind Spieltisch001 und Gameplay002 einschließlich E1. Aktive Kopie: /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Vor Umsetzung AGENTS.md, vollständige Projektanweisungen, HANDOVER/Zusammenfassung, diese Vision, aktuelle Prüfberichte und betroffene Quellen lesen; Mac/GitHub/Sites erneut abgleichen.

Geprüfter Ausgangsstand: online/table-view.mjs ordnet Sitze relativ zum eigenen Sitz an; unter1000px stehen Gegner oberhalb des Inhalts. Eigener Vorratsblock, private Schätzung und Aktionen folgen darunter. Der Erhöhungsbereich ist aktuell stets vollständig sichtbar. Online-Engine liefert feste Sitze, Akteur, D/SB/BB, Stacks, Rundeneinsätze, Pot, completed und gefilterte Inhalte. Diese Daten reichen aus; keine Engine-, Server-, API-, Speicher- oder Regeländerung erforderlich.

Beide generierten Handyentwürfe sind Konzeptbilder, keine geprüften Layouts oder fachlichen Referenzspielstände. Verbindlich ist die zuletzt gewünschte räumliche Anordnung, nicht das ursprüngliche obere Gegner-Raster. Sichtbare Beträge, Marker, Phasen und Aktionen stets aus realem Zustand übernehmen.

## 2. Umfang und Grenzen
Responsive Clientdarstellung, lokale Panels und sichtbare Online-Bezeichnungen bearbeiten. Startseite, Lobbylayout, Offline, Fragen/Assets, Inhalte, Schätzabweichungswertung, Setzreihenfolge, Blindlogik, Chipregeln, Presets und Auszahlungen bewahren. Keine neuen Sounds, Vibrationen, Chipflug-/Potanimationen, Bibliotheken, Telemetrie, Dashboardfelder oder Infrastruktur.

Vorrangig online/table-view.mjs, online/table.css, online/client.html beziehungsweise client-source-Komposition und vorhandene QA-Fixtures/Tests bearbeiten; kleine Clientmodule bei Bedarf. Generierte online/artifact-Dateien nicht handbearbeiten. Engine und service unverändert. Wesentliche Ausweitung neu abstimmen.

## 3. Räumliche Sitzanordnung und Identität
Eigener Spieler unten. Sieben Gegner bei8 Spielern: drei oben, je zwei links/rechts. Reihenfolge ausschließlich nach vorhandener Sitznummer, zyklisch relativ zum eigenen Sitz; keine Sortierung nach Rolle, Name, Stack, Fold oder Onlinezustand. Auf jedem Endgerät derselbe Sitzring, lediglich auf den eigenen Platz unten gedreht.

Geometrische Slots in Spielrichtung vom eigenen unteren Sitz:1 links unten,2 links oben,3 oben links,4 oben Mitte,5 oben rechts,6 rechts oben,7 rechts unten. Für Spielerzahlen2–8 die bisherigen ausgewogenen Slotmengen beibehalten:2:[4],3:[3,5],4:[2,4,6],5:[2,3,5,6],6:[2,3,4,5,6],7:[1,2,3,5,6,7],8:[1,2,3,4,5,6,7]. Aufsteigende relative Gegnerreihenfolge auf diese Slots verteilen. Darstellung reagiert auf tatsächliche Raumteilnehmerzahl, nicht auf Anzahl noch aktiver Spieler. Fold/Ausscheiden/Verbindungsverlust verschieben keine Plätze.

Das entspricht von unten zunächst links aufwärts, dann oben links nach rechts und rechts abwärts zurück zum eigenen Sitz. Zugmarkierung muss zur tatsächlich vom Server gelieferten nächsten Aktion passen; sichtbare Nummern, falls verwendet, zeigen echte feste Sitznummer+1, keine pro Client neu vergebenen Rangnummern. Vollständige Namen in zugänglichen Details, in kompakten Feldern maximal zwei sichtbare Zeilen.

D/SB/BB ausschließlich aus hand.dealer/sb/bb. Bei mehr als zwei aktiven Spielern folgt SB auf D und BB auf SB entlang der Engine-Sitzfolge; bei Heads-up D+SB gemeinsam, BB beim anderen. Kein UI-Zwang, der eine tatsächliche Sonderposition aus der Engine korrigiert. Normale Positionierung läuft gemäß bestehender Engine beim Rundenwechsel weiter; keine unabhängige Dealeranimation/-logik. Unterbrochene/annullierte Runden behalten vorhandene Regeln.

## 4. Gestaltung und Platzaufteilung
Ruhiger Petrol-/Dunkelblau-Tisch, dezenter ovaler Rand und zurückhaltender Schatten. Keine Bildtexturdatei oder zusätzliche goldene Großflächen. Leerräume im unteren Filzbereich reduzieren; kompakte Kopfzeile mit Rundenzähler und Verbindungshinweis, bestehendes Menü erreichbar.

Gegnerfelder flach: Name, verfügbarer Betrag und Zustand/Rundeneinsatz; D/SB/BB klein an der Ecke. Keine vollständigen grafischen Vorräte an jedem Gegner. Einsätze zur Tischmitte orientieren: kleine wertkodierte, begrenzte Chipgruppen plus exakter Gesamtbetrag. 25grün/100schwarz/200blau/500violett und neutrale Legacy1er beibehalten. Vorhandene splitChips/balancedStock verwenden, keine neue Zahlenlogik. Scheiben zusammenfassen statt Text zu verkleinern; vollständige Anzahl×Wert-Liste per zugänglichem Spieler-/Chipdetail. Bei enger Breite darf ein als kompakt gekennzeichnetes repräsentatives Chipsymbol mit exaktem Einsatzbetrag die Gruppengrafik ersetzen; Zahl bleibt maßgeblich. Null ohne scheinbaren Einsatz. Einsätze sind bereits Bestandteil des Pots, nicht nochmals addieren.

Normale relevante Zahlen/Namen mindestens14 CSSpx, Frage vorzugsweise18–20px oder größer; Zoom nicht blockieren. Chip- und Aktionsbuttons mindestens44×44 CSSpx, normale Kontraste mindestens4,5:1. Positionmarker sind beschriftete Informationen, keine winzigen Pflichtbuttons.

Desktop ab1000px in seiner bestehenden ringförmigen Anordnung und Bedienbarkeit bewahren; keine mobile Leiste darüberlegen. Gemeinsame Beschriftungen/Datenkorrektheit gelten geräteübergreifend.

## 5. Viewport und vergrößerbarer Inhalt
Auf normalem Handy-Hochformat ab ungefähr390×844 ohne geöffnete Tastatur muss bei8 Spielern die3oben/2links/2rechts-Anordnung, Pot, aktuelle Inhaltsseite, kompakter eigener Bereich und normale Aktionsreihe in der verfügbaren Ansicht erreichbar sein, ohne die gesamte Seite zu verschieben. Nicht alle langen Inhalte müssen gleichzeitig vollständig sichtbar sein. Zentrale Inhaltsregion darf vertikal scrollen; keine horizontale Seitenüberbreite.

Viewport dynamisch berücksichtigen (dvh mit geeignetem Fallback, Safe Areas, Browserleisten). Layout mit Grid/Flex und definierbaren schrumpfbaren Inhaltsregionen statt festen Pixelkoordinaten für Text. Höhe der unteren Leiste im Layout reservieren, nicht über Frage/Spieler legen. Keine künstliche Mindesthöhe, die den kompletten Tisch wieder lang macht.

Expliziter Button „Inhalt vergrößern“ öffnet eine reine lokale Lesedarstellung: zentralen Inhalt breiter/höher anzeigen, Ring vorübergehend durch eine kompakte erreichbare Spielerübersicht ersetzen; eigener Status und normale Aktionen weiter erreichbar. Beschriftung „Zur Tischansicht“ zum Rückweg. Keine Serveraktion; Schätz-/Raiseentwürfe und persönlicher Inhaltsreiter bleiben erhalten. Zugname/-status auch in Leseansicht sichtbar. Bild bei Bedarf über vorhandenen Inhalt in ausreichender Größe sehen, nicht verzerren oder wichtige Teile abschneiden.

Bei320px, geringer Höhe/Querformat,200%-Schrift oder geöffneter Tastatur darf die Lesedarstellung mit kompakter Spielerübersicht als zugänglicher Fallback genutzt werden. Beim tastaturbedingten Fallback nach Schließen wieder zur zuvor gewählten Ansicht zurückkehren; keine Poll-gesteuerten Layoutsprünge. Falls die verfügbare Höhe nicht einmal für sinnvollen Inhalt plus Bedienung reicht, kontrolliertes normales Scrollen zulassen statt Teile unzugänglich zu machen. Keine allgemeine Garantie „auf jedem Handy alles ohne Scrollen“. Diese Ausnahmen im Prüfbericht offenlegen.

## 6. Eigener Bereich und Aktionen
Großen separaten eigenen mobilen Spielerblock durch eine kompakte untere Leiste ersetzen: eigener Name/Marker, verfügbarer Betrag, Einsatz, eigene bestätigte Schätzung mit Einheit und tatsächlicher Status. Vollständigen Vorrat nur auf Abruf. Kein doppelter eigener Sitz/Chipstand im mobilen Tisch. Eigener aktiver Rahmen gehört an diesen eigenen Bereich.

Schätzphase: Eingabefeld, Einheit/Genauigkeit, verbindliche Abgabe und bestehende Bestätigung im unteren Bereich. Entwurf, Cursor und Fokus über Poll/Render bewahren; Bildschirmtastatur darf Eingabe/Bestätigung nicht verdecken. Nach Abgabe ausschließlich eigene bestätigte Schätzung sichtbar, keine Werte anderer Spieler.

Bei eigenem Setzzug kompakte Reihe: Passen, Checken ODER Mitgehen samt tatsächlicher Nachzahlung, Erhöhen sofern erlaubt. Keine ungültige Checkoption oder immer identische Dreierreihe erzwingen. Passen ruhig/neutral, Check/Mitgehen klar und Erhöhen goldakzentuiert; nicht alle drei vollgold. Keine zusätzliche Warnbestätigung für gewöhnliches Fold/Check/Call. Bestehende All-in-Bestätigung erhalten.

Erhöhen öffnet nur lokalen Entwurf, sendet keine Aktion. Ein ausklappbarer eigener Bereich unmittelbar über der Hauptaktionsleiste enthält Chipknöpfe25/100/200/500, Regler, Zahlenfeld, Minimum, Maximum/All-in, „Erhöhen auf X“ und „Zusätzlich Y“. Eigene Rundenzahl bei der Nachzahlung berücksichtigen. Explizites Bestätigen und Abbrechen/Zuklappen; All-in unverändert bestätigen. Bei geringem Platz darf der Erhöhungsinhalt selbst scrollen; Ziel/Nachzahlung/Bestätigung bleiben erreichbar. Einzelne Bedienknöpfe niemals verdecken.

Panel zunächst geschlossen; nach bestätigter Aktion, eigener Zugverlust oder Runden-/Raumwechsel schließen. Gewöhnliches Poll/Präsenzupdate erhält Öffnung, Entwurf/Fokus und Scrollposition; echte geänderte Grenzen neu validieren und verständlich melden, nie automatisch senden oder still runden. Ungültige Eingaben bleiben markiert; chipUnit25 beziehungsweise Legacy1 weiterhin aus tatsächlicher View. Während busy/fehlender Berechtigung keine Doppelaktion. Öffnen/Schließen verändert weder Chips noch Berechtigung.

Nicht eigener Zug: kompakter Wartezustand mit Name des aktiven Spielers statt großer leeren Aktionskarte. Schätzphase/Warten, Pause, All-in, Fold, ausgeschieden, abgegebene Schätzung und Verbindungsfehler unterscheiden. Fehler/Reconnect/Stale-Meldungen in erreichbarer Nähe; Pause/Fortsetzen, Frage melden, Fehlfrage, Aufgabe, Hilfe und Ergebnis weiterhin über „Weitere Aktionen“ beziehungsweise passende Panels. Ergebnisse samt Haupt-/Side-Pots und tatsächlichen Auszahlungen lesbar abrufbar; nächste Runde/Revanche nicht verstecken.

Lokale Panels: höchstens ein platzverbrauchendes Zusatzpanel gleichzeitig (Erhöhen, Spieler-/Chipdetails oder Weitere Aktionen). Schließen ohne Aktion möglich; Fokus sinnvoll zurücksetzen, Esc unterstützen. Erforderliche modale Bestätigungen darüber haben Vorrang. Kein Fokus unter verdeckten Bereichen, keine mehrfach vorhandenen IDs oder parallelen aktiven Schätz-/Raiseinputs.

## 7. Inhalt, Rundenzählung und Zugfeedback
Gemeinsame Phase und persönliche Ansicht auseinanderhalten: etwa „Runde3 · Hinweis1“ und bei persönlicher Rückblätterung „Ansicht: Frage“. Frage/H1/H2/Lösung zählen nicht als neue Runde. Bestehenden ContentPager einschließlich neuester verfügbarer Seite bei echtem Aufdecken und Erhalt persönlicher Auswahl bei normalen Revisionen bewahren. Verfügbarkeit nur anhand ausgelieferter Felder; keine gesperrten Hinweise/Lösung aus Offline-Dateien holen. Fold-Ergebnis ohne freigegebene Lösung bleibt gesperrt.

Rundennummer aus bestehender View: bei laufender/nicht abgerechneter hand completed+1, bei hand.result completed. Pause behält Nummer, Annullierung erhöht sie nicht; neue Partie/Revanche startet gemäß Engine wieder1. Kein Zählen nach Phasen oder Parsen der hand.id. Bei Poolzustand ohne neue Hand kein erfundenes neues Rundendatum/-ergebnis. Sichtbare hand-bezogene Online-Texte konsistent als Runde/Rundenergebnis/nächste Runde/gültige Runden benennen, einschließlich vorhandener Lobbyhinweistexte; technische Feldnamen und Regeln unverändert.

Frage/Hinttext, Kategorie, Einheit und notwendige Nachkommastellen lesbar. Reiter touch-/tastaturbedienbar, gesperrte Seiten eindeutig beschriftet. Fragebilder proportional, Alternativtexte und Fehlerfall erhalten. Nicht Text/Bild abschneiden, um die normale Ansicht zu erzwingen.

Bestehenden SVG-Zugrahmen nur am tatsächlich aktiven Platz zeigen; bei eigenem Zug an eigener Leiste. Animationsphase über gewöhnliche Polls erhalten, keine zweite parallele Animation. Zusätzlich Textstatus. Keine Countdownwirkung, kein Blinken oder neue Bewegungs-/Audioeffekte. Reduced Motion, Pause, unsichtbarer Tab und Größenwechsel beachten. Gepasste Spieler nur leicht gedämpft mit Zustand; weiterhin lesbar. Kein automatischer Wechsel aus persönlicher Leseansicht beim Zugwechsel.

## 8. Sicherheit und Persistenz
Reine lokale Darstellung. Bestehende Schätzung, Sitzberechtigung, Raumtoken, Revisionen, CAS, Command-ID/Replay, Herkunftsprüfung, Pausenrechte und genau-einmalige Auszahlung unverändert. Keine neuen Datenbankfelder, Storagekeys oder Servercommands für Ansichten. UI-Präferenzen/Panelzustände nur im Clientspeicher des laufenden Dokuments; Reload darf Standardansicht laden und vorhandene Schätz-/Partiewiederherstellung beibehalten. Keine Übernahme fremder privater Schätzungen in DOM/ARIA/Details.

## 9. Abnahme und risikogerechte Prüfung
Bestehende Tests nicht abschwächen. Finale Quelle: node scripts/check-sync.cjs; node scripts/check-question-update.cjs; node scripts/check-restoration.cjs; node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs; node online/build.mjs; git diff --check. Vorhandene400 generierte Turniere sind bestehende Suite; keine zusätzliche Massenmatrix für Clientlayout.

Gezielte sinnvolle Fälle, keine vollständigen Kreuzprodukte:
-390×844 mit8 Spielern kurzer Frage und beiden eigenen Zuständen Schätzen/Setzen: Ring3/2/2, richtige Reihenfolge, alle normalen Aktionen ohne Seitenscroll erreichbar; zusätzlich360px/420px repräsentativ,320×568,844×390 und200%-Schrift mit dokumentiertem Fallback. Mindestens eine Frage mit Bild und eine lange Frage/Hinweis in Normal-/Leseansicht. Desktop1280×720 mit2/8, mobil2/3/4 neben8.
- Verschiedene eigene Sitznummern einschließlich Wrap-around, alle Slotzuordnungen per gezieltem UItest; D/SB/BB und Heads-up-Doppelmarker, nächste Runde, Fold/Ausscheiden ohne Umordnung. Sichtreihenfolge und DOM-/Tastaturfolge nachvollziehbar.
- Rundennummer initial1, Hinweiswechsel konstant, Ergebnis ohne Sprung, nächste Runde+1, Pause/Annullierung konstant, Revanche1.
- Panel öffnen/abbrechen/bestätigen, Ziel/Nachzahlung, Minimum/Maximum, zu kleiner All-in, Legacy263/1er-Restbestand, ungültige Eingabe und All-in-Bestätigung. Zahlendarstellung und Summen unverändert.
- Poll während Eingabe/Erhöhen/Lesen/Details; echter Akteur-/Phasenwechsel; Fokus/Entwurf/Scroll erhalten oder nachvollziehbar zurückgesetzt. Touchziele, Tastatur/Esc/Fokus, Safe Area und Bildschirmtastatur tatsächlich prüfen soweit Werkzeug verfügbar; echte Geräteprüfung nicht simuliert behaupten.
- Persönlich unabhängig Frage/H1 ansehen mit2 Clients; keine Freigabe gesperrter Daten. Pause/Reconnect/Stale/Fehler/Resultat samt Side-Pots gezielt, Rahmen/Reduced Motion.
- Mindestens ein echter lokaler Zweiclient-Ablauf mit privater Schätzung, Chipentwurf und bestätigtem Raise/Call, Inhaltswechsel und Reload. Achtspieleransichten als Fixtures kennzeichnen, keine echte achtköpfige Testgruppe behaupten.

Screenshots aus tatsächlich gerenderter Umsetzung:8-Spieler-Handy normal, eigene Aktion/Erhöhen, Fragebild/Leseansicht, kleiner Fallback, Desktop. Generierte Konzeptgrafiken nicht als Abnahmebeleg verwenden. Ehrlicher Bericht mit bestanden/offen und Geräte-/Animationseindruck getrennt. Sollten normale390×844-Ziele trotz kompakter Gestaltung nicht lesbar erreichbar sein, konkrete Abweichung vor Veröffentlichung mit Nutzer klären statt Schrift schrumpfen oder Anforderung still ändern.

## 10. Freigabe, Veröffentlichung und Übergabe
Erst nach ausdrücklicher Freigabe dieser vollständigen Fassung Spielcode ändern. Nach bestandenen notwendigen Prüfungen bestehende öffentliche Site appgprj_6b088e014a708191901daa5359dc984d auf https://crosspoke-test.do-peter.chatgpt.site aktualisieren, sichtbarTestversion1.0; keine ChatGPT-Anmeldepflicht oder neue Site. Aktive Online-/Legacyräume und Offline-Speicher erhalten. Kompatibler Rückkehrstand muss Regeln1+2 unterstützen (zuletzt E1-Quelle1be308f21b17c8dc1f8ef72669fd68e4e663f8d4); keinen alten inkompatiblen Engine-Stand veröffentlichen.

Nach Veröffentlichung öffentlichen Start/Online-Zugriff sowie vorhandene Sitzrückkehr prüfen. Mac, GitHub, Notion und geprüftes Sites-Artefakt abgleichen; Idee/Prompt/Freigabe/Umsetzung/Prüfung/Veröffentlichung in Spieltisch002 getrennt, tatsächlichen Fortschritt im Change Log, HANDOVER/Zusammenfassung/Testlink und Prüfbericht pflegen. Render unverändert, Commits [skip render]. Bestehende offene Betriebs-/Gruppen-/Lastfragen nicht als durch UI erledigt darstellen.
