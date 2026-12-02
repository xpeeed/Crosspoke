Here is the result of "fetch" for the Page with URL https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2 as of 2026-12-02T12:24:19.875Z:
<page url="https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2" icon="🎲">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Online","Freigabe":"Bestätigt","Horizont":"Short-Term","Name":"Gameplay 002","Quelle":"https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11","Status":"Umgesetzt","url":"https://app.notion.com/p/42af73ae951f81deb1e3d69a023c75a2"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🎲"}</iconMetadata>
<content>
## Fassung 1 freigegeben · <date start="2026-12-02" />

Nutzer hat die konkrete Fassung 1 mit „Freigegeben“ bestätigt. Umsetzung, Prüfungen und Aktualisierung derselben öffentlichen Testseite beauftragt. Frühere ausstehende Freigaben sind historische Planungsstände. Umsetzung, erforderliche Prüfungen und Veröffentlichung abgeschlossen; Nachweis am Seitenende.

## Idee: Chipstückelung und sichtbare Einsätze · <date start="2026-12-02" />

<b>Stand: Fassung 1 ausdrücklich freigegeben, umgesetzt, geprüft und veröffentlicht. Frühere Vorschläge unten sind durch die freigegebene Fassung konkretisiert.</b> Eigenständige Weiterentwicklung der Chipmechanik. Die frühere Freigabe von Gameplay 001 umfasst diese neue Regeländerung nicht.

### Nutzeridee

Das Erhöhen soll sich stärker an echten Pokerchips orientieren. Chipwerte sollen die wählbaren Beträge sinnvoll strukturieren. Gesetzte Chips sollen als sichtbare Chips beziehungsweise Stapel neben dem jeweiligen Spieler auf dem Tisch liegen, um Einsätze greifbarer und das Spielgefühl stärker zu machen.

### Geprüfter Bestand

Aktuell gelten bereits Mindest-Einsatz, Mindest-Erhöhung, eigener Chipbestand und All-in-Ausnahmen. Innerhalb dieser Grenzen erlaubt der Server beliebige ganze Zahlen; Regler und Zahlenfeld laufen in Einer-Schritten. Es sind also nicht unbegrenzt hohe oder beliebig kleine Erhöhungen erlaubt, aber auch untypische Zwischenbeträge. Am Tisch steht bisher ein einzelnes Chipsymbol plus Einsatzbetrag, keine wertmäßig dargestellten Stapel.

### Fachlicher Vorschlag zur Diskussion

- Feste Chipwerte, beispielsweise 25 / 100 / 500 / 1.000. Die kleinste Stückelung 25 passt zu den derzeitigen Startblinds 25/50; Werte noch nicht beschlossen.
- Betragsauswahl in zulässigen Chip-Schritten, optional antippbare Chips zum Zusammenstellen. „Erhöhen auf“ und tatsächliche Nachzahlung bleiben eindeutig; eine Auswahl löst noch keinen Einsatz aus.
- Beispiel bei kleinster Stückelung 25: 250, 275 oder 300 wären wählbar, 263 regulär nicht. Mindest-Raise und eigener Bestand gelten zusätzlich. Es geht um Stückelung, nicht automatisch um eine neue Obergrenze oder begrenzte Anzahl von Erhöhungen.
- Sichtbare Einsatzstapel direkt vor/neben dem jeweiligen Spieler zum Tisch hin; verbleibender eigener Chipvorrat räumlich davon getrennt. Chipwerte durch Zahl und Gestaltung unterscheiden, nicht nur Farbe. Exakten Gesamtbetrag immer zusätzlich anzeigen.
- Darstellung begrenzen/zusammenfassen, damit acht Spieler auf dem Handy lesbar bleiben. Chipzahl/Stapelwert muss nachvollziehbar sein; eine bloß dekorative Stapelhöhe darf keinen falschen Betrag suggerieren.
- Wechselgeld automatisch behandeln statt Spieler wegen ihrer gerade gezeichneten Chipkombination zu blockieren. Erst bestätigte Einsätze am Tisch buchen; kurze Bewegung zum Einsatz/Pot als spätere Gestaltungsoption, Reduced Motion berücksichtigen.

### Vor einem konkreten Prompt klären

Kleinste Stückelung und Chipwerte; reine Einsatzstückelung oder tatsächlich verwaltete Chipinventare; Bedienung per Regler/Chips oder Kombination; Gleichstände und Restchips bei Potteilung; kurze All-ins und Restbestände. Kleinste Einheit 25 erfordert konsistente Auszahlung in dieser Einheit, nicht nur einen anderen Regler. Laufende Partien mit bisherigen Einerbeträgen erhalten oder alte Regeln bis zum Ende verwenden; keine stille Rundung/Chipvernichtung.

Einschätzung: sichtbare, nachvollziehbare Chipstapel und verständliche Setzschritte können Entscheidungen greifbarer machen und das Pokergefühl stärken. Das ist eine Gestaltungshypothese, noch keine nachgewiesene Verbesserung des Spielgefühls. Keine neuen Sounds oder Gerätehaptik beschlossen.

Bezug zur bestehenden Tischdarstellung: <mention url="https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089">Spieltisch 001</mention>.

Nur Idee dokumentiert. Spielcode, Regeln, Sites und Render unverändert.

Ausgangsbasis: <mention url="https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11">Gameplay 001</mention>. Auf Nutzerkorrektur als eigener nächster freier Gameplay-Eintrag geführt.

<toggle>
<b><u>Definition/Prompt – Fassung 1 (freigegeben)</u></b>

# Umsetzungsprompt – Crosspoke Gameplay 002

Fassung 1 · 02.12.2026 · Zur ausdrücklichen Nutzerfreigabe. Noch nicht ausführen.

## 1. Ziel, Bestand und Umfang

Entwickle Crosspokes bestehenden Online-Modus um feste Chipstückelung und wertmäßig nachvollziehbare farbige Chipstapel weiter. Aktive Mac-Kopie: /Users/peterdo/Documents/ChatGPT/Codex-Gamification/Codex Crosspoke. Vor Umsetzung [AGENTS.md](http://AGENTS.md), vollständige Projektanweisungen, HANDOVER/Zusammenfassung, Gameplay 002, aktuellen Spieltisch-Prüfbericht und online/[README.md](http://README.md) lesen; tatsächlichen Mac-/GitHub-/Sites-Stand erneut abgleichen. Historische private Zugangsaussagen sind überholt: Site ist öffentlich, ChatGPT-Anmeldung zum Spielen nicht erforderlich.

Aktuell bereits serverseitige Mindest-Erhöhung, Stackgrenze, Raise-Rechte, kurze All-ins und Side Pots. Beliebige zulässige ganze Einsatzwerte und Einer-Regler; Einsatzdarstellung nur Symbol plus Zahl. Nicht behaupten, es gebe bisher keine Pokerregeln.

Diese Fassung schlägt verbindlich zur Freigabe vor: kleinste Chipwerteinheit 25 für neue Online-Räume; Werte 25/100/500/1.000, automatische Stückelung ohne endliches physisches Chipinventar; Regler plus Zahlenfeld plus Chipknöpfe; sichtbare Einsatz-/Vorratsdarstellung; Abrechnung in derselben kleinsten Einheit. Offline/Table-Modus, Startbildschirm, Fragebestand, Wertung nach Schätzabweichung, vier Inhaltsphasen, bestehende Turn-/Blindpositionsregeln und öffentliche Zugänglichkeit bleiben erhalten. Keine Echtgeldbeträge, käuflichen Chips, Rebuys, Bots oder neue Infrastruktur.

## 2. Chipwerte und Farben

Einheitliche eigene Crosspoke-Chipgestaltung mit Segmentrand und zurückhaltendem Schatten; CSS oder eigenes SVG, keine fremden Casino-Logos/Assets oder neue Bildgenerierung notwendig.

| Chipwert | Grundfarbe | Vorgeschlagene Basis |
| --- | --- | --- |
| 25 | Grün | #276749 |
| 100 | Schwarz/Anthrazit | #202329 |
| 500 | Violett | #6B46C1 |
| 1.000 | Gelb | #E5B94C |

Jeder Chip trägt seinen Wert als sichtbare Zahl. Zusätzlich unterschiedliche Randsegmente/Muster vorsehen; Farbe allein darf nie die einzige Information sein. Gelbe Chips sind Chipwertmarker, keine Zugmarkierung; Goldrahmen für den aktiven Spieler bleibt eindeutig am Spielerplatz. Schwarze Chips mit heller Kontur vom dunklen Tisch abheben. Textkontrast am fertigen Layout prüfen (normale wichtige Schrift mindestens 4,5:1); Palette bei Bedarf innerhalb derselben Farbfamilie korrigieren. Zahlen/Labels mindestens 14 px, interaktive Trefferflächen mindestens 44×44 CSS-Pixel.

Kompakte Legende „25 / 100 / 500 / 1.000“ mit Farben in der Online-Tischhilfe und bei der Einsatzwahl verfügbar. Nur virtuelle Spielwerte, keine Euro-/Dollarzeichen und keine Behauptung weltweiter einheitlicher Pokerfarben.

## 3. Neue Regeln und serverseitige Konsistenz

Neue Online-Räume erhalten explizit chipUnit:25 beziehungsweise ein gleichwertiges versionsgebundenes Regelmerkmal. Alle Chipwerte (Stacks, Beiträge, Targets, Refunds, Entnahmen und Auszahlungen) sind nichtnegative sichere Ganzzahlen in Vielfachen von 25. Bestehende Startwerte Quick 1.000 / Standard 2.000 / Deep 4.000 und Blind-Leiter bleiben unverändert; ihre Verträglichkeit vollständig prüfen. Niedrigste Einheit bleibt während der Partie 25, kein automatisches Color-up.

Reguläres Setzen/Erhöhen in 25er-Schritten, zusätzlich zu vorhandenen Mindest-Raise-, Turn- und Stackbedingungen. Nicht bloß den Slider ändern: Server lehnt beispielsweise 263 als ungültige Stückelung ab, auch wenn ein manipulierter Client dies direkt sendet. Keine automatische Rundung von Clientbeträgen. Check/Call/Fold funktionieren weiterhin nach tatsächlichem Bedarf. Short All-in weiterhin nur nach vorhandenen Rechten; in neuen Räumen aufgrund durchgängiger Invarianten ebenfalls Vielfache von 25. Allein eine kleine Stückelung erlaubt kein zusätzliches Wiedereröffnen. Kein Limit für die Zahl voller Raises hinzufügen.

Gemeinsame zentrale Regel-/Wertdefinition verwenden, damit Engine, View, Eingaben, Darstellung und Tests nicht voneinander abweichen. legal()/öffentliche View um gültige kleinste Einheit und Regelversion ergänzen, ohne vertrauliche Informationen offenzulegen. Server bleibt alleinige Autorität, keine clientseitig gebuchten Chips.

## 4. Pots, Restchips und Beispielrechnung

Potbildung, Berechtigungen, ungecallte Rückzahlungen und genaue Schätzvergleiche erhalten. Verteilung nur in der kleinsten gültigen Einheit: erst Potwert in 25er-Einheiten teilen; gleiche Grundzahl an jede gewinnende Person, verbleibende Einheiten zu je 25 nach bestehender Reihenfolge im Uhrzeigersinn ab links vom Dealer verteilen. Keine 1er-Restbeträge oder Dezimalchips erzeugen. Jeden Haupt-/Side-Pot separat abrechnen; Gesamtbilanz einschließlich Entnahmen muss exakt erhalten bleiben.

Gezieltes Beispiel: Pot 1.000, drei gleichberechtigte Gewinner. 40 Einheiten zu 25 ergeben 13 Einheiten je Person und eine zusätzliche Einheit für den ersten berechtigten Gewinner in bestehender Reihenfolge: 350 / 325 / 325. Beispiel nur für tatsächlich gültig erzeugte Potkonstellation verwenden. Auszahlung genau einmal trotz Command-Replay/Reload. Annullierung/Refund stellt ursprüngliche Werte exakt wieder her. Ergebnis zeigt je Pot und Person den tatsächlichen Betrag; zentrale Anzeige „Verteilter Pot“ beibehalten.

## 5. Kompatibilität laufender Partien

Bestehende gespeicherte Räume ohne neues Regelmerkmal ausdrücklich als Legacy mit Einheit 1 behandeln. Keine Bestandsräume auf 25 umdeuten und keine vorhandenen 263er-/1er-Restbestände runden oder löschen. Auch bereits bestehende Lobbys behalten ihre bisherige Raumregel; Revanche in einem Legacy-Raum bleibt bei dieser Regel. Neue 25er-Regeln gelten erst nach Erstellen eines neuen Raums. Diese Übergangsregel kurz in der Online-Tischhilfe erklären.

Sitzberechtigungen, Raumcode, Schätzung, Ready/Pause, Hand, Command-Belege und Ergebnis erhalten. Neue optionale Felder im bereits gespeicherten Raum-JSON bevorzugen; kein D1-Tabellenschemawechsel erforderlich, sofern Bestandsprüfung dies bestätigt. Für fehlende Felder sicheren expliziten Fallback, unbekannte Versionen verständlich ablehnen. Bei Legacy-Räumen bleiben Werte und Abrechnung in 1er-Einheiten; exakte Darstellung über zusätzliche neutrale weiße 1er-Chips für den Rest unter 25 möglich, ausschließlich als Kompatibilitätsdarstellung. Legacy-Oberfläche nutzt gültige Einheit 1; keine falsche 25er-Sperre. Keine Spielregeln bloß anhand eines Browser-Builds wechseln.

## 6. Einsatzbedienung

Bestehende Check/Call/Fold-/All-in-Dialoge erhalten. Erhöhen bleibt ein Entwurf, erst explizites „Erhöhen auf X“ sendet. Regler und Zahlenfeld synchron, serverseitig gelieferte Grenzen und Einheit verwenden. „Erhöhen auf X“ ist der gesamte eigene Einsatz in dieser Setzrunde; darunter „Zusätzlich Y“ aus X minus eigenem Rundeneinsatz. Beispiel bereits 50 gesetzt, Ziel 150: Nachzahlung 100.

Bei neuen Räumen Schrittweite 25. Im Zahlenfeld eine unzulässige Eingabe wie 263 verständlich markieren und Senden verhindern, nicht unbemerkt auf 250/275 umstellen. Korrekturvorschlag darf als ausdrücklich auswählbare gültige Zahl angeboten werden. Kein negatives oder überzogenes Senden.

Vier Chipknöpfe mit Werten und zugänglicher Beschriftung „Betrag um 25/100/500/1.000 erhöhen“. Jeder Klick erhöht nur den aktuellen Zielentwurf um diesen Wert. Mit aktuellem Minimum beginnen; „Minimum“ setzt den Entwurf auf den kleinsten zulässigen Zielbetrag zurück. Chipknöpfe deaktivieren, wenn die ganze Erhöhung die erlaubte Grenze überschreiten würde; nicht heimlich teilweise hinzufügen. Regler kann weiterhin verringern. Maximum bleibt ausdrücklich wählbar und heißt „All-in“, bestehende Bestätigung weiterverwenden. Bei kurzem All-in unter regulärem Minimum nur die tatsächlich zulässige All-in-Option anbieten.

Entwurf, Fokus und persönliche Frage-/Hinweisansicht bei gewöhnlichem Poll/DOM-Neuaufbau erhalten. Bei einer tatsächlich geänderten Spielsituation neu validieren, Änderungen kurz sichtbar machen, niemals automatisch absenden. Tastatur und Screenreader gleichwertig unterstützen; Chips sind Buttons, kein Drag-and-drop-Zwang und keine Doppelaktion durch schnelles Tippen.

## 7. Sichtbare Chips am Spieltisch

Vor jedem Spieler zum Tisch hin farbige Einsatzchips/-gruppen statt einzelner dekorativer Scheibe anzeigen. Serverseitig bestätigten aktuellen Rundeneinsatz players\[\].round darstellen; exakter Zahlenwert „Einsatz X“ bleibt. Verbleibenden Vorrat players\[\].stack räumlich dahinter beim Spieler platzieren und eindeutig als „Verfügbar X“/Chipstand bezeichnen. D/SB/BB-Positionsmarker bleiben getrennt, beschriftet und an ihren bisherigen Positionen.

Deterministische automatische Zerlegung in 1.000,500,100,25 absteigend; beispielsweise 1.275 = 1×1.000 + 2×100 + 3×25. Kein endliches Inventar speichern: Wechselgeld und Zusammensetzung ergeben sich automatisch aus dem tatsächlichen numerischen Spielwert. Sichtbare Gruppen dürfen sich beim Umwechseln ändern, der Wert nicht. Keine Sonderregeln, weil jemand zeichnerisch gerade keinen 25er besitzt.

Pro Wert höchstens drei versetzt gezeichnete Scheiben, dazu tatsächliche Anzahl „×N“ und zugängliche Zusammenfassung. Die gezeichnete Höhe steht nur für eine zusammengefasste Gruppe; Anzahl/Produkt müssen exakt sein. Nicht tausende DOM-Chips erzeugen. Insgesamt höchstens vier Wertgruppen, in Legacy bis fünf. Ein Gesamtwert von null zeigt „Einsatz 0“ ohne scheinbar gesetzte Chips. Keine Doppelzählung der Gruppen.

Desktop: Einsätze auf Innenseite des Tischplatzes, Vorrat näher beim Namen; Spielerzahl 2–8 berücksichtigen. Mobil: kompakte Gruppen am eigenen Sitzbereich, bei Bedarf mehrzeilig; Zahlen, Namen, Hinweise und Aktionen dürfen nicht verdeckt werden. Bei extrem enger Ansicht zwei repräsentative Scheiben plus sichtbarer Kennzeichnung „kompakt“ zulässig, sofern exakter Gesamtwert und per tastaturbedienbarem „Chipdetails“-Aufklappen die vollständige Wert-/Anzahlliste erreichbar bleiben. Vollständige Auflistung auch ohne Hover und Farbe. Eigener unterer Bereich darf detaillierter sein als Gegnerfeld. Weiterhin kein horizontaler Scrollzwang oder winzige Schrift.

Potbetrag zentral als Gesamtwert aller bereits gebundenen Beiträge erhalten. Nicht gleichzeitig zusätzlich einen zweiten gleichwertigen „Pot“ aus aktuellen Rundeneinsätzen addieren: Einsatzstapel sind Bestandteil des angezeigten Pots. Hier keine neue Potflug-/Gewinnanimation einführen. Beim Rundenschluss aktuelle Einsatzstapel auf 0, Pot bleibt; beim Ergebnis gebundene Einsätze 0 und tatsächlich ausgezahlte Stacks anzeigen.

## 8. Gestaltung und Rückmeldung

Crosspoke-Petrol/Dunkelblau/Gold, persönliche Inhaltsreiter, Fragebilder, Einheit/Genauigkeit und bestehender SVG-Zugrahmen bleiben erhalten. Farbliche Chips sind bewusst sachliche Wertkodierung. Leichte plastische Wirkung durch Rand, Schattierung und gestaffelte Gruppen; keine casinoartige blinkende Effekte oder überladenen 3D-Szenen.

Chipknopf darf dieselbe kurze Druckrückmeldung wie vorhandene Buttons nutzen. Chipstapel nach bestätigter Serveränderung unmittelbar aktualisieren. Kein optimistisches Vorziehen von Chips, keine erneut ausgelösten Effekte durch Polling, keine zusätzlichen Sounds oder Vibrationen. Reduced Motion deaktiviert optionale Übergänge; Zustand muss stets ohne Animation verständlich sein. In dieser Fassung keine neu festgelegten Flug-/Kontaktzeiten und keine behauptete Gerätehaptik.

## 9. Sicherheit und betroffene Dateien

Voraussichtlich online/engine.mjs, online/client.html, online/table-view.mjs, online/table.css und kleine gemeinsame Module; online/service.mjs nur soweit öffentliche Regelprojektion/Kompatibilität tatsächlich erforderlich. build.mjs nur bei nötiger Moduleinbindung. Private Schätzungen und unrevealed Inhalte weiterhin ausschließlich serverseitig filtern. Authentifizierung/Sitzkennung, Origin-Prüfung, Rate-Limits, CAS, Command-ID/Replay und genau-einmalige Auszahlung nicht umgehen. Keine neuen personenbezogenen Daten, Analytics-/Dashboardfelder oder externe Dienste. Offline-HTML, Daten und Assets unverändert; andere Spiele nicht bearbeiten.

## 10. Prüfplan und Abnahme

Nach ausdrücklicher Freigabe vorhandene Tests wiederverwenden, keine abgeschwächten Assertions. Neue Regeltests parallel zu expliziten Legacy-Fällen ergänzen. Alte Einer-Fälle als Legacy kennzeichnen, falls neue Räume ab jetzt 25 verwenden; ihre ursprüngliche Abdeckung erhalten.

- Neue Einheit: gültige 25er-Einsätze und direkte API-Ablehnung 263, Dezimalwerte, negatives/unsicheres/überzogenes Ziel, fremder Zug und falsche Revision. Einmalige Abbuchung trotz Replay.
- Bestehende volle/kurze/kumulierte Raises, BB-Option, Heads-up/Übergang, Short Blinds/All-ins, mehrere Side Pots, Gleichstand einschließlich 1.000→350/325/325 und Restchip-Reihenfolge, ungecallter Überschuss, Fold, Annullierung, Aufgabe, Entnahmen, Poolende/Revanche.
- Invarianten nach jeder Transition: Chipbilanz und Nichtnegativität; neue Räume alle Chipwerte Vielfache25; Legacy exakte alte Werte. Beträge sind weiterhin Spielchips, keine Schätzantworten auf25 runden.
- Vorhandene vollständige 2-/3-/8-Spielerturniere und Generatoren nutzen: bestehende 200 generierte vollständige Legacy-Partien erhalten und 200 mit Einheit25 durchführen; sinnvolle Variation von Stacks/Aktionen/Teilnehmern. Keine zusätzliche Stichwerk-120er-pro-Modus-Matrix übernehmen. Tatsächliche Anzahl und Fehler dokumentieren.
- Persistenz/Service: bestehender Raum ohne Feld mit 263er-Einsatz und Restchip, alter Lobbyraum, neue25er-Partie, Reload/SQLite-Neuöffnung, Pause/Rückkehr, konkurrierende Kommandos, keine neue Sichtbarkeit fremder Werte.
- Darstellung: Zerlegung 0/25/75/100/275/1.275/32.000 sowie Legacy-Rest263 exakt; Anzahl×Wert und Gesamtwert stimmen, keine unbeschränkt große DOM-Menge. Farben/Zahlen/Legende/Schwarzkontrast und kompakte Details testen.
- Browser bei 2/4/8 Personen: 1280×720 und390×844, zusätzlich320×568, Querformat und200%-Schrift. Einzelne lange Namen/Frage/Bild. Chipknöpfe, Slider/Zahl synchron, Überschreiten, ungültige Eingabe, Minimum/All-in, Tastatur/Fokus, persönliche Tabs, Poll und Reduced Motion gezielt.
- Mindestens zwei echte getrennte lokale Browser bis Handabrechnung; Chipbedienung,25er-Auszahlung, Pause/Reload und bestätigte gemeinsame Werte. Side-Pot-/Legacy-Fixtures klar als solche benennen; kein Fixture als echte Mehrclientpartie ausgeben.
- Bestehende node scripts/check-sync.cjs, node scripts/check-question-update.cjs, node scripts/check-restoration.cjs, node --test tests/online\*.test.mjs tests/table-ui.test.mjs und neue relevante Tests; node online/build.mjs. Bestehenden Offline-Stand regressionsprüfen.
- Nach Deployment normaler öffentlicher Zugriff ohne ChatGPT-Anmeldung und bestehende Online-Sitzrückkehr prüfen. Keine Bypass-Tokens. Screenshots von Desktop/Handy mit farbigen Einsätzen und einer Ergebnisverteilung sichern.

Ehrlicher getrennter Bericht: automatisierte Regeln, Integration, UI-Fixtures, echte Browserpartie, tatsächliche Live-Prüfung und offene reale iPhone-/Safari-/Gruppen-/Haptik-/Lastabnahme. Subjektives Spielgefühl abschließend durch Nutzer, nicht aus Quelltext oder Pokerleitfaden als bewiesen ausgeben. Keine Veröffentlichung mit Chipverlust, Geheimhaltungs-, Legacy- oder Replay-Lücke.

## 11. Veröffentlichung, Dokumentation und Referenzgrenzen

Nur nach ausdrücklicher Freigabe genau dieser Fassung implementieren. Gleiche Site appgprj\_6b088e014a708191901daa5359dc984d, [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site), sichtbare Testversion1.0 und öffentlicher Zugang erhalten. Keine neue Site und keine Aktivierung einer Anmeldepflicht. Laufende Räume nach obiger Übergangsregel erhalten; vor Deployment funktionierenden Rückkehrstand sichern. Bei notwendiger Rückkehr auf alten Engine-Build neue25er-Räume nicht still in1er-Räume verwandeln: Rückkehr nur mit kompatiblem Build oder kontrollierter Zugänglichkeit; vor Veröffentlichung dokumentieren.

Gameplay002 Idee/Prompt/Freigabe/Umsetzung/Prüfung/Veröffentlichung getrennt pflegen, Change Log nur tatsächlich Erledigtes, HANDOVER/Zusammenfassung/Notion-Snapshot und GitHub aktualisieren. Reine Promptarbeit veröffentlicht kein Spielupdate. Render unverändert, alle Commits \[skip render\]. Vorherige Gameplay-Betriebsgrenzen unabhängiger Löschzeitplan sowie reale Gruppen-/Last-/Kostenabnahme bleiben separat offen.

Referenzrecherche vom02.12.2026: BetMGM-Leitfaden nennt Grün25, Schwarz100, Violett500, Gelb1.000 als verbreitetes Schema und dokumentiert abweichende Eventfarben. Das ist Farborientierung, kein universeller Standard und keine Echtgeldfunktion. [https://poker.betmgm.com/en/blog/poker-guides/poker-chip-values-how-much-poker-chips-are-worth/](https://poker.betmgm.com/en/blog/poker-guides/poker-chip-values-how-much-poker-chips-are-worth/)<br />Poker TDA2026 beschreibt Restchips in kleinster Stückelung und getrennte Side Pots; nur dieses Prinzip und bestehende Crosspoke-Reihenfolge übernehmen, keine pauschale vollständige TDA-Konformität oder neue Kartenpokerregeln behaupten. [https://www.pokertda.com/view-poker-tda-rules/](https://www.pokertda.com/view-poker-tda-rules/)<br />Stichwerks lokale Referenzrecherche zu Materialwirkung/Lesbarkeit gelesen; keine neuen Audio-, Video-, Animations- oder Gerätebeobachtungen durchgeführt. Farbcodes, UI-Anordnung und konkrete25er-Regel sind eigene Crosspoke-Vorschläge dieser Freigabefassung.
</toggle>

Historischer Planungsstand: Fassung 1 wurde anschließend ausdrücklich freigegeben und umgesetzt. Aktueller Abschluss siehe unten.

## Umsetzung und Prüfung · <date start="2026-12-02" />

Freigegebene Fassung 1 umgesetzt. Neue Online-Räume: kleinste Chipwerteinheit25; 25grün,100schwarz,500violett,1.000gelb. Automatische wertgenaue Zerlegung ohne endliches Inventar. Farbige Vorrats-/Einsatzgruppen, Zahlen, Muster und Legende. Mobil kompakte repräsentative Scheiben mit exaktem Gesamtwert und zugänglichen Details. Regler/Zahlenfeld/Chipknöpfe, Minimum/Maximum und All-in; keine stillen Rundungen oder automatische Abbuchung.

Server validiert Stückelung; Pots und Restchips in derselben Einheit. Beispiel1.000 bei drei Gewinnern350/325/325. Bestehende Räume ohne Regelmerkmale bleiben Einheit1 einschließlich Lobbys/Revanchen, Restbeträge und vorhandene Ergebnisse. Keine SQL-Migration, kein Auth-/Fragen-/Offline-Umbau.

39 automatisierte Tests bestanden, darin200 vollständige generierte Partien mit Legacy-Einheit1 und200 mit Einheit25. Neue Regel-/Side-Pot-/Restchip-/Kontrasttests; API-Ablehnung263, Replay und tatsächliches SQLite-Schließen/Neuöffnen neuer sowie Legacy-Räume mit263er-Einsatz. Bestehende Sync-/Fragen-/21 Speicherverträge und Worker-Build bestanden. Normale Textkontraste der vier Chipfarben rechnerisch mindestens4,5:1.

Browser-Fixtures:2/4/8 bei1280×720 und390×844, zusätzlich320×568,844×390 und200%-Schrift; keine horizontale Überbreite. Ungültige263 bleibt sichtbar und blockiert Senden, Entwurf325 bleibt bei Reiter/Poll erhalten. Tastatur, kompakte Details, kurze All-in-Option ohne Slider und Legacy-Einerwahl geprüft. Reduzierte Bewegung simuliert statisch. Fixtures sind keine echten Spielerpartien.

Echte lokale getrennte IAB-/Chrome-Clients, Raum21ea37c4a88d: Schätzungen500/600 Liter zu Parmigiano Reggiano, Chipknöpfe setzen225 mit200 Nachzahlung aus25, Gegner callt175; Pot450 und Rundeneinsätze0 beiH1. Pause, Reload, gemeinsame Fortsetzung, bestätigte All-ins1.775/1.775. Referenz550 ergibt Gleichstand, einmaliger Hauptpot4.000 zu2.000/2.000. Kein Chipverlust. Keine echte iPhone-/Safari-/physische Haptik-/Gruppen-/Lastabnahme; optische Endbewertung durch Nutzer.

## Veröffentlichung

[Crosspoke – Testversion1.0](https://crosspoke-test.do-peter.chatgpt.site) erfolgreich aktualisiert. Öffentlich ohne ChatGPT-Anmeldung erhalten; anonyme Start-/Online-Aufrufe HTTP200. Quelle b0c2b094a506bff27cc23e6bde87894a057e033c; Deployment appgdep\_6b100d6c88e88191be85531756c4dc34. Live bestehende Test-Anna/Ben-Partie wiederhergestellt, Chipdarstellung und ausdrücklich erhaltene Einer-Regeln bestätigt. Kein neuer kompletter Live-Mehrclientdurchlauf; dieser Durchlauf fand lokal statt.

Kompatibler Rückkehrstand ist diese neue Version; ältere Engineversion13 darf nach Entstehung25er-Räume nicht als unveränderter Rückweg verwendet werden. Rückkehr nur mit Regeln1+2-kompatiblem Build. Unabhängiger Löschzeitplan und bisherige Geräte-/Gruppen-/Last-/Kostenabnahme bleiben separat offen. Render unverändert.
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