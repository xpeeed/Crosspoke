# Ergänzender Umsetzungsprompt – Gameplay 002: Chipwerte und Startmix
Ergänzung E1 · 02.12.2026 · Ausdrücklich freigegeben, umgesetzt, geprüft und veröffentlicht. Prüfbericht: docs/PRUEFBERICHT-GAMEPLAY-002-E1-2026-12-02.md.

## Ziel und verbindliche Ausgangslage

Überarbeite ausschließlich Crosspokes Online-Chipdarstellung und die zugehörigen Bedienknöpfe. Grundlage ist die bereits veröffentlichte Gameplay-002-Fassung1 mit Regeln1/2, kleinster Einheit25 für neue Räume und unveränderten Legacy-Einerpartien. Vor Umsetzung AGENTS.md, vollständige Projektanweisungen, HANDOVER/Zusammenfassung, Gameplay002, Bericht docs/PRUEFBERICHT-GAMEPLAY-002-2026-12-02.md und online/chips.mjs, Client/Table/CSS sowie aktuelle Tests lesen. Mac/GitHub/Sites erneut abgleichen.

Diese Ergänzung ersetzt nach Freigabe ausschließlich die bisherigen Chipwerte25/100/500/1.000 und die reine Größtwertzerlegung des verfügbaren Vorrats aus Fassung1. Alle übrigen Anforderungen gelten weiter, insbesondere Sicherheit, private Schätzungen, persönliche Reiter, Zugrahmen, mobile Lesbarkeit, öffentliche Testversion1.0, Offline-Bestand und Schutz laufender Partien.

Keine neue Setzregel, Blind-Leiter, Startsumme, Potteilung, Regelversion, persistierte physische Chipinventare, zusätzliche Datenbankfelder oder SQL-Migration einführen. Die Chipmischung ist eine exakte Darstellung bereits bestätigter numerischer Werte.

## 1. Vier Chipwerte und Farben

Für Quick, Standard und Deep einheitlich25/100/200/500 verwenden. Keine50er und keine1.000er mehr in sichtbaren Gruppen, Legende oder Chipknöpfen. Hohe Beträge weiterhin vollständig als Zahlen anzeigen; z.B. Betrag1.000 ist erlaubt, lediglich keine einzelne1.000er-Chipscheibe.

| Wert | Farbe | Gestaltungsbasis |
| --- | --- | --- |
| 25 | Grün | #276749, weiße Zahl, gestrichelter Rand |
| 100 | Schwarz/Anthrazit | #202329, weiße Zahl, helle durchgezogene Kontur |
| 200 | Blau | #245A9B, weiße Zahl, doppelter Rand |
| 500 | Violett | #6B46C1, weiße Zahl, gepunkteter Rand |

Blauer200er ist eine eigene Crosspoke-Zuordnung, kein behaupteter universeller Pokerstandard. Kleine Chips weiterhin gut lesbar, Mindestschrift14px, normale Textkontraste mindestens4,5:1 rechnerisch und am tatsächlichen Design prüfen. Unterschiedliche Zahlen/Ränder erhalten, nicht nur Farbe. Bestehende eigene CSS/SVG-Gestaltung weiterverwenden, keine neuen externen Assets, Sounds oder Vibrationsfunktionen.

## 2. Nominaler Startmix

Vor dem Abzug der automatischen Blinds gilt je Spieler:

| Preset | 25er | 100er | 200er | 500er | Gesamtwert |
| --- | --- | --- | --- | --- | --- |
| Quick | 8 | 4 | 2 | 0 | 1.000 |
| Standard | 8 | 4 | 2 | 2 | 2.000 |
| Deep Stack | 8 | 4 | 2 | 6 | 4.000 |

Damit sind es14/16/20 tatsächliche gedachte Chips, nicht1.000/2.000/4.000 physische Scheiben. Diese Zahlen sind Darstellungsanzahlen und ändern keinen Spielwert. Quick startet ohne500er, darf später durch gewonnene Chips auch500er-Gruppen anzeigen; nicht künstlich dauerhaft auf kleine Werte beschränken.

Beim ersten sichtbaren Spieltisch sind Blinds bereits gebucht. Nicht fälschlich den vollen Startmix zusätzlich zum Blind zeigen. Beispiel Standard: SB25 → verfügbar1.975 mit7×25+4×100+2×200+2×500 und Einsatz1×25; BB50 → verfügbar1.950 mit6×25+4×100+2×200+2×500 und Einsatz2×25. Bei mehr als zwei Spielern unbeteiligte Plätze zunächst vollen Startmix darstellen. Nach steigenden Blinds oder späteren Händen jeweils tatsächlichen Stack, nicht erneut Startchips vergeben.

## 3. Deterministische Vorratsdarstellung ohne gespeichertes Inventar

Für verfügbaren Vorrat aus players[].stack eine reine Funktion balancedStock(value,preset,unit) verwenden. Ausgangspunkt ist jedes Mal der nominale Startmix des Presets; die Funktion verändert weder Spielzustand noch Datenbank. Gleicher numerischer Wert/Preset/Einheit erzeugt nach Reload, Poll oder auf anderem Gerät dieselbe Mischung.

Konkrete Berechnung:
- Bei genau nominalem Startwert unveränderten Tabellenmix liefern.
- Bei höherem Wert den Überschuss zusätzlich in500/200/100/25 absteigend zerlegen und zu den Basisanzahlen addieren.
- Bei niedrigerem Wert die Differenz aus dem Basismix abziehen: zunächst vorhandene25er, dann100er,200er,500er, jeweils möglichst viele vollständig benötigte Scheiben.
- Ist der noch abzuziehende Rest kleiner als der kleinste vorhandene Chip, genau einen Chip dieser kleinsten verfügbaren höheren Sorte automatisch in niedrigere Sorten umwechseln und weiter abziehen. Wechselzerlegung ebenfalls absteigend:500→2×200+1×100;200→2×100;100→4×25. In Legacy-Einheit1 kann25 in25×1 gewechselt werden. Für Einheit25 niemals1er erzeugen.
- Mengen in einem Schritt verrechnen; nicht pro einzelner Spielwerteinheit iterieren. Sehr große Beträge müssen unabhängig von ihrem Wert wenige Wertgruppen und begrenzte DOM-Mengen behalten.
- Gleiche Wertgruppen nach jedem Schritt zusammenfassen. Kein negativer Zähler; Summe Anzahl×Wert muss genau value ergeben. Null liefert leeren Vorrat.
- Legacy-Restbestände bleiben auf den Punkt exakt, z.B.263. Weiße1er bleiben ausschließlich Kompatibilitätsdarstellung; kein neuer1er-Knopf.

Eine tatsächliche Chipkombination ist niemals Voraussetzung einer zulässigen Aktion. Wechselgeld automatisch, kein manuelles Tauschen und kein Ablehnen eines gültigen Einsatzes wegen der gezeichneten Stücke. Die Mischung wird aus dem aktuellen Wert neu berechnet und darf daher nach Buchung sichtbar umwechseln. Keine Kontinuität eines echten physischen Inventars versprechen.

Nominale Startmix-Summen gegen tatsächliche PRESETS prüfen. Keine unkontrolliert abweichenden Kopien von Startwerten zwischen Client und Engine entstehen lassen; ohne fachlichen Bedarf keinen Engine-Umbau daraus ableiten.

## 4. Einsatzgruppen und eindeutige Zahlen

Rundeneinsätze players[].round weiterhin exakt und kompakt zerlegen, hier500/200/100/25 absteigend, bei Legacy zuletzt1. Vorrat und Einsatz verwenden absichtlich unterschiedliche Darstellungsziele: ausgewogener Vorrat, kompakter tatsächlich gesetzter Betrag.

Beispiele:225 =1×200+1×25;275 =1×200+3×25;500 =1×500;1.275 =2×500+1×200+3×25. Weder50er noch1.000er zum bequemen Zerlegen hinzufügen. Vollständigen Zahlenwert „Einsatz X“ und „Verfügbar Y“ beibehalten, Pot nicht nochmals addieren.

Maximal drei gezeichnete Scheiben pro Wertgruppe mit tatsächlicher Anzahl×Wert; keine unbegrenzten Stapel. Höchstens vier Wertgruppen, Legacy höchstens fünf. Mobile Kompaktansicht mit höchstens zwei repräsentativen Gruppen und sichtbarer Kompaktkennzeichnung sowie vollständigen zugänglichen Details aus Fassung1 erhalten. Beispielnominalmix acht25er muss als×8 nachvollziehbar sein, nicht als drei echte25er ausgegeben werden.

## 5. Bedienung und Kompatibilität

Chipknöpfe jetzt+25/+100/+200/+500;+1.000 entfällt, kein+50. Alle beschriften, mindestens44×44px Trefferfläche, Tastaturbedienung und deaktivierte Überschreitungen erhalten. Regler und Zahlenfeld bleiben synchron mit serverseitigen Mindest-/Maximalgrenzen und aktueller Einheit. Zulässige Zielbeträge können weiterhin1.000,2.000 usw. sein.

Minimum, Maximum/All-in, Bestätigungsdialoge, exakte Nachzahlung, ungültige Eingaben und erhaltene Entwürfe/Fokus bleiben unverändert. Kein API-Request allein durch Chipauswahl/Wechselgeld/Legendenwechsel. Nur bestätigte Serverbuchungen ändern Vorrat/Einsatz.

Bereits bestehende25er- und Legacy-Räume dürfen dieselbe neue grafische Palette/Mischfunktion verwenden, weil nur die Darstellung wechselt. Ihre numerischen Stacks, Einsätze, Regelmetadaten, Schätzungen, Hand, Status, Revision und Abrechnung nicht konvertieren. Bestehender263er-Restwert muss vollständig bleiben. Keine neue chipRules3 nötig. Fehlende/unklare Presets nicht durch freie Fantasiemischung ersetzen; nach Prüfung nur bekannte Presets verwenden, bei defektem Darstellungswert verständliche numerische Ersatzanzeige statt falscher Chips.

## 6. Umsetzung und Grenzen

Vorrangig online/chips.mjs, online/client-source.mjs/client.html, online/table-view.mjs und online/table.css sowie relevante Tests bearbeiten. Nominaler Startmix ausschließlich Vorratsrenderer; derselbe gemeinsame Wertekatalog für Einsatzgruppen, Legende, Knöpfe und Details. Bestehende Codestellen/Tests auf angenommene1.000er prüfen. Generierten Worker nur reproduzierbar über online/build.mjs erzeugen.

Engine-/Service-/Schemaänderungen sind für diese Ergänzung nicht beauftragt. Ergibt die Bestandsprüfung einen tatsächlichen zusätzlichen Regelbedarf, diesen vor einer Ausweitung konkret klären. Keine Frage-/Offline-/Startseiten-/Dashboard-/Loginänderung, andere Spiele und Render unverändert. Spielgefühl ist ein begründetes Gestaltungsziel, keine bereits gemessene Verbesserung.

## 7. Prüfung und Abnahme

Reine Promptarbeit benötigt keine Spieltests. Nach Freigabe bestehende Checks/Suite und Build ausführen:
node scripts/check-sync.cjs
node scripts/check-question-update.cjs
node scripts/check-restoration.cjs
node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs
node online/build.mjs

Bestehende Tests nicht abschwächen; Chipdarstellungs-Erwartungen bewusst auf neue Werte aktualisieren, Legacy-/Pot-/Privacy-/400-Generatorabdeckung behalten. Keine zusätzliche Massensimulationsmatrix für diesen Darstellungsumbau.

Gezielt ergänzen:
- Nominalmix aller drei Presets exakt8/4/2/0,8/4/2/2,8/4/2/6; Startsumme/25er-Invariante.
- Erster Spieltisch nach SB25 und BB50 zeigt korrekten Restvorrat plus Einsatz, keine doppelten Startchips. Spätere Hände/Blindstufen und gewonnene Stacks ohne erneute Chipvergabe.
- balancedStock für0,25,75,225,263Legacy,500,975,1.000,1.275,1.950,1.975,2.000,4.000,32.000 je relevantem Preset: Summe, Grenzen, deterministische Wiederholung, keine Mutation. Automatisches Wechseln von100/200/500; Legacy1er-Rest bleibt exakt. Fehlerhafte/negative/dezimale Werte abfangen.
- Einsatzzerlegung der obigen Beispiele exakt; kein50er/1.000er in Gruppen/Knöpfen/Legende. Gesamtwert1.000 bleibt ausdrücklich erlaubt. Höchstens12 gezeichnete Scheiben pro Betragsgruppe bzw.15Legacy.
- Farben/Muster/Zahlen/200er-Kontrast; Knopf+200, entfernte+1.000, Grenzwerte, Minimum/All-in, Entwurf/Fokus bei Poll und persönlichem Blättern.
- Browser: Quick/Standard/Deep-Start sichtbar prüfen, 2/4/8 Sitzplätze an Desktop1280×720 und Handy390×844; zusätzlicher320px-Fall, Querformat und200%-Schrift risikogerecht mit einer repräsentativen Mischung. Keine Überlagerung/horizontale Überbreite, mobile Details ohne Hover.
- Mindestens ein echter lokaler Zweiclient-Ablauf mit Startblinds, Chipauswahl, bestätigtem Einsatz/Call und Reload; gleiche numerische Werte und Darstellungsregeln auf beiden Clients, keine doppelte Buchung. Synthetische Fixtures getrennt kennzeichnen.
- Nach Veröffentlichung öffentlichen Start/Online ohne ChatGPT-Anmeldung und bestehende Sitzrückkehr prüfen; Desktop-/Handy-Belege sichern. Geräte-/Gruppen-/Haptik-/Lastabnahme nur behaupten, wenn wirklich durchgeführt.

## 8. Freigabe, Veröffentlichung und Dokumentation

Dieser ergänzende Prompt E1 bedarf eigener ausdrücklicher Nutzerfreigabe. Die frühere Freigabe von Fassung1 ist keine automatische Freigabe dieser Änderung. Erst danach implementieren und nach bestandenen Prüfungen dieselbe öffentliche Site appgprj_6b088e014a708191901daa5359dc984d auf https://crosspoke-test.do-peter.chatgpt.site aktualisieren. SichtbarTestversion1.0 und vorhandene Räume erhalten. Kein neues Siteprojekt oder erneute Anmeldepflicht.

Kompatiblen Regeln1+2-Rückkehrstand bewahren; ältere Engineversion13 bleibt ungeeignet für25er-Räume. Prompt E1, Freigabe, tatsächliche Umsetzung, Prüfbericht und Veröffentlichung in Gameplay002 getrennt von bereits erledigter Fassung1 dokumentieren. Frühere Fassung1 und deren Nachweise nicht überschreiben. Mac/GitHub/Notion-Snapshot/HANDOVER/Zusammenfassung abgleichen, Change Log erst den wirklichen Fortschritt melden. Render unverändert; Commits [skip render].
