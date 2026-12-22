# Crosspoke – Prüfbericht zum Fragenausbau

Datum:08.12.2026. Auftrag:114 neue Fragen ausarbeiten, direkt im bestehenden Notion-Bestand anlegen, kritisch prüfen und Problemfälle gesammelt mit Vorschlägen vorlegen. Keine Code-/UI-/Regeländerung und keine Veröffentlichung beauftragt oder erfolgt.

## Bestand und Rückprüfung

- Vorher 188 Datensätze, davon 186 im technischen Testpool und zwei alte Zurückstellungen.
- Neu 114 eindeutige IDs. Insgesamt 302 Datensätze, davon 300 Kandidaten ohne die zwei alten Haltefälle.
- Neun Kategorien haben insgesamt 30 Einträge, Kurioses Wissen 32 einschließlich der zwei alten Haltefälle.
- Quellenstatus: 104 source_checked und 10 recherchierte, zur Entscheidung zurückgestellte draft. Hinweisprüfung: 104 passed / 10 needs_revision. Playtest für alle 114 pending. Keine neue Frage als approved markiert.
- Finale Feldrückprüfung: bestanden. Vergleichszahlen: 2394; Abweichungen: 0.
- Alte 188 Datensätze nicht bearbeitet. Aktiver technischer Datensatz und Site behalten 186 Testfragen.

## Fünf redaktionelle Prüfperspektiven

1. Antwortwert, Referenzquelle und zusätzliche Tatsachen/Quellen recherchiert. Belastbare Primär-, Hersteller-, Verbands-, Behörden- und Fachquellen bevorzugt. Gleichlautende Angaben derselben Institution nicht als unabhängige Belege zählen.
2. Eindeutigkeit von Objekt, Variante, Bezugsdatum, Messgröße, Einheit, Vorzeichen und Rundung geprüft. Historische Einführung und spätere Marktstarts getrennt.
3. Beide Hinweise einzeln und gemeinsam gelesen. Keine vollständige Lösungsrechnung mit allen offengelegten Faktoren; bekannte exakte Lösungen sind erlaubt. Zehn fachliche Problemfälle bleiben sichtbar.
4. Pro Frage eine individuelle mögliche Erstschätzung notiert. Zugänglichkeit und Schwierigkeit vorläufig eingeschätzt; Vorwissen/Fandom nicht als einzige Lösungsmöglichkeit verlangen.
5. Gegen 188 Bestandsfragen auf sachliche Dopplungen abgeglichen, verwandte Fragen dokumentiert und den zusätzlichen Bildnutzen bewertet. Keine neuen Bilder erzeugt oder eingebaut.

Das sind fünf Perspektiven desselben Bearbeiters, keine fünf unabhängigen Gutachten und keine fünf unabhängigen Quellen je Frage. Die komplette Q01–Q58-Matrix steht pro Frage in Notion und in fragen-114.json. Unabhängige Quellen-Endfreigabe, realer Darstellungstest, Gruppenplaytest und endgültige Spielfreigabe bleiben offen.

## Konkrete Korrekturen während der Ausarbeitung

- Badminton:die geplante 21-Punkte-Frage wegen beschlossener Umstellung ab Januar 2027 ersetzt durch den stabilen 16-Federn-Regelwert.
- Stromberg:historischen Sendestart anhand der ursprünglichen Pro Sieben-Mitteilung abgesichert; eine frühe falsche interne Tagesangabe nicht übernommen. Lösungsjahr 2004.
- Amazon:Unternehmensgründung 1994 ausdrücklich vom Verkaufsstart 1995 getrennt.
- Nutella:Einführung unter dem Namen 1964 vom deutschen Marktstart 1965 getrennt.
- Maus:Premiere der Lach-und Sachgeschichten 1971 vom späteren Sendungsnamen 1972 unterschieden.
- Elizabeth Tower:96 bzw 96,3 Meter ergeben beide 96 bei der ausdrücklich gefragten Ganzmeterrundung.
- Honig,Kühlschrank,Einlagensicherung und Umsatzsteuer mit genau bezeichnetem Geltungs-/Empfehlungsrahmen, keine pauschalen Universalwerte.
- Zahlen aus internen Notizen nicht in den Spieler-Fragekontext kopiert; das Feld bleibt leer. Spieler-Antworterklärungen getrennt von redaktionellen Prüfnotizen formuliert.
- Notion-interne Quellenverweise wurden für den auslesbaren Quellenexport durch direkt lesbare externe Belege ersetzt. Anschließend Felder erneut verglichen.

## Kategorien der Ergänzungen

| Kategorie | Neu |
| --- | ---: |
|Geografie|8|
|Geschichte|13|
|Food & Drinks|12|
|Wissenschaft & Natur|13|
|Technologie|12|
|Sport|11|
|Wirtschaft|11|
|Film & Musik|8|
|Mensch & Psychologie|12|
|Kurioses Wissen|14|

## Quellenumfang und Grenzen

174 unterschiedliche Quellen-URLs in der Zuordnung, einschließlich Referenzen für Hinweise. Verteilung der verlinkten Quellen pro Frage: {1: 35, 2: 51, 3: 25, 4: 3}. URL-Anzahl ist kein unabhängiger Prüfgrad. Herstellerrezepturen bleiben als Herstellerangaben bezeichnet, Näherungswerte als Näherungen. Quellenrecherche ist kein praktisches Nachmessen.

## Bildauswahl

Empfohlen:FOD-0029 Magnumvergleich,TEC-0025microSD/SD,CUR-0032 hohes BILLY. Optional:TEC-0019 Original Game Boy,TEC-0020 erste Switch. Sonst 109 ohne Bildempfehlung. Keine dekorativen Tierporträts, keine zählbaren Lösungen, keine Maße oder Kapazitätsaufdrucke. Für die fünf möglichen Motive bleiben konkrete Gestaltung, Rechte, Proportionen und mobile Darstellung offen.

## Technischer Rahmen für einen späteren Import

Dieses Paket ist ein redaktionelles Erweiterungspaket und kein Ersatz fürquestions-v0.9.json. Bei späterer Übernahme Einheiten und sieben nötige Dezimalpräzisionen strukturiert übernehmen; Ganzzahlfragen erhalten keine pauschale Nachkommastellenzeile. Negative Temperaturen sind numerisch zulässig; aus dem bloßen Lesen der vorhandenen Eingabe-/Botlogik wird kein neuer Live- oder Bot-Balancingtest behauptet. Die Testbots bleiben einfache generische Heuristiken; ihre Schätzqualität ist kein Ersatz für einen Gruppenplaytest.

Keine neue unabhängige Quellenfreigabe, keine neuen Geräte-/Gruppen-/Bildtests, kein Site-Deployment. Vorher 188er Notion-Release-Snapshot bleibt als technische Baseline erhalten, das neue 114er Redaktionssnapshot liegt getrennt. Notion Change Log und Render nicht bearbeitet.

## Lokale Prüfungen

Beide bestehenden Prüfskripte bestanden: check-sync.cjs und check-question-update.cjs. Der erste Check bezieht sich auf den bisherigen 188er technischen Release-Snapshot und 186 aktive Testfragen, nicht auf die neue Cloudanzahl von 302. Der separate Abgleich der 114 neuen Notion-Datensätze umfasst 2394 Feldwerte ohne Abweichung. Zusätzliche Datenprüfung: 114 Fragen, 6612 Kriterienzeilen, zehn Entwürfe und sieben Präzisionsangaben stimmen zwischen JSON und Feldsnapshot überein. Kein neuer Spielcode; deshalb keine neue Engine-, Bot- oder Partiensimulation erforderlich.
