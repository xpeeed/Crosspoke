# Crosspoke v0.2.5 – gezielte Bildauswahl

58 Kandidaten nach der verschärften Nutzerregel geprüft: acht bisherige Bilder beibehalten, zwölf entfernt, zwölf optionale aufgenommen. Insgesamt 20 von 186 Fragen bebildert; Fragenbank v0.9 bytegleich. Keine Änderung von Frage, Hinweisen, Antwort, Einheit oder Revision. Kein Regel-, Engine- oder Wertungseingriff.

Neue Vergleichsmotive: Straußenei neben Hühnerei; Bowlingkugel neben Tennisball. Reale ungefähre Größenrelationen als qualitative Orientierung, keine Maß-/Gewichtsangaben oder behauptete Gewichtsrelation. Bowling-Tennisball-Größe nach gezielter ImageGen-Korrektur plausibilisiert. Ozeanien-Karte enger auf den Pazifikraum zugeschnitten, Amerika nicht sichtbar, keine Grenzen/Flaggen/Staats-Zählpunkte. Quellen und vollständige Prompts in docs/redaktion/2026-11-28-bildassets.json.

Aktuelle Bildergalerie: https://crosspoke-test.do-peter.chatgpt.site/bilder-aktuell/ . Frühere Galerien als historische Vorschau gekennzeichnet. Testseite: https://crosspoke-test.do-peter.chatgpt.site . Neue Veröffentlichung noch nicht bestätigt.

## Tatsächlich durchgeführt

- 58 Notion-Bildentscheidungen/Prüfnotizen gespeichert und zurückgelesen, keine Abweichung. Historie in den Feldern erhalten.
- Bestehende Sync-Prüfung: 188 Notion-Einträge, 186 Testfragen, erste 30 Inhalte unverändert, JSON/HTML/Sites konsistent. Bildmapping zusätzlich gegen Aufnahme-/Verzichtsliste geprüft.
- Bestehende Standalone-Prüfung: Syntax/Import, 186 Fragen ohne Wiederholung, 744 Phasenprojektionen, Release-Sperre und Genauigkeitsanzeige bestanden.
- Browser: 20/20 Galerie-Assets und alle 20 im echten Spiel-Fragetemplate geladen. Zwölf entfernte Spielbilder sowie sechs ausdrücklich abgelehnte optionale Motive ohne Bildknoten. Übrige Ausschlüsse durch vollständige Mappingprüfung abgedeckt.
- Straußenei Frage→H1→H2→Antwort mit Bild und Einheit, Pause ohne Bild/Frage; simulierter Bild-Ladefehler bei Bowling blockiert H1 nicht. Schnelle Doppelklick-Sperre arbeitet unverändert.
- Handy-Viewport 390×844 ohne horizontalen Überlauf; Desktop 1200×900 geprüft. Screenshots gespeichert. Deterministische Einzelfragen nur durch lokalen QA-Server in HTTP-Antworten eingesetzt, nicht in Produktionscode.

## Grenzen

Kein realer iPhone-/Safari-Hardwaretest, keine Gruppenpartie und keine neue unabhängige Quellen-Endfreigabe aller Fragen. Bilder sind vereinfachte erkennbare Modellmotive, keine technischen Produktfotos oder Vermessung. Neue Vergleiche visuell und gegen Größenreferenzen geprüft; qualitative Illustration, keine präzise Maßgrafik. Reale Schätz-/Bluffwirkung bleibt Playtestpunkt. Render bleibt unverändert; GitHub-Commits mit [skip render].

## Auswahl

| ID | Status | Konkreter Nutzen / Verzicht |
| --- | --- | --- |
| CUR-0010 | beibehalten | Große FRAKTA-Variante gegenüber beliebiger Einkaufstasche klären; keine Belastungs-/Kapazitätsangabe im Bild. |
| CUR-0011 | beibehalten | Konkrete DIXI-B-Kabinenform gegenüber Mini/anderen Modellen einordnen; keine Gewichte oder Vergleichskabinen. |
| ENT-0008 | beibehalten | Ungewohntes Konzertinstrument als große Pedalharfe verständlich machen; reduzierte Form ohne abzählbare Saiten. |
| FOD-0010 | beibehalten | Konkrete Pastaform/Nummer gegenüber den beiden Hinweisvarianten klären; keine Kochzeit. |
| GEO-0004 | beibehalten | Rheinverlauf räumlich verorten, ohne Kilometer/Skala oder vergleichend vermaßte Flüsse. |
| HIS-0009 | beibehalten | Ersten Kassetten-Walkman vom späteren CD-/Digitalgerät unterscheiden; keine Jahreszahl. |
| TEC-0008 | beibehalten | Erstes iPhone-Modell gegenüber späteren Generationen identifizieren; keine Gewichtsangabe oder Vergleichstelefone. |
| TEC-0010 | beibehalten | Konkretes AAA/E92-Format identifizieren; kein Gewichts-/Kapazitätsaufdruck. |
| CUR-0015 | neu | Dobble Classic als konkrete Spielausgabe klären, geschlossene Dose ohne Karten-/Stückzahl. |
| FOD-0006 | neu | Ganzer Parmigiano-Laib gegenüber Supermarktstück klären; keine Milchmenge, Gewichtsstempel oder Größenreferenz. |
| FOD-0012 | neu | Die gemeinte einzelne Toffifee-Praline als Portion verdeutlichen, ohne Verpackungs-/Kalorienangaben. |
| GEO-0016 | neu | Berlin und Buenos Aires gemeinsam verorten; grobe Längengradvorstellung ohne Gradnetz/Zeitzonen/Uhrzeiten. |
| GEO-0019 | neu | Ungewohnte Region Ozeanien in einem engeren Pazifikausschnitt verorten; Amerika entfällt, keine Staatsgrenzen/Flaggen/Zählpunkte. |
| GEO-0022 | neu | Berlin und Los Angeles gemeinsam verorten; grobe Lagevorstellung ohne Zeitangaben oder Gradnetz. |
| SCI-0014 | neu | Straußenei neben Hühnerei als zulässiger grober Größenvergleich; keine Maß-/Gewichtsangaben oder Gewichtsrelation. |
| SPO-0011 | neu | Bowlingkugel neben Tennisball als vertraute grobe Größenreferenz; keine Gewichtsrelation oder aufgeprägte Gewichtsnummer. |
| TEC-0006 | neu | Die besondere Überschallflugzeug-Konfiguration der Concorde für die Geschwindigkeitsfrage klären; kein Bild bei der separaten Betriebsjahrefrage. |
| TEC-0011 | neu | OLED-Modell gegenüber ursprünglicher Switch erkennbar machen; keine Zoll-/Maßangaben oder Vergleichskonsole. |
| TEC-0016 | neu | AA/E91 gegenüber AAA-Format klären; keine Gewichts-/Kapazitätsangabe. |
| TEC-0017 | neu | Bewegliche Minifigur gegenüber älterer starrer Figur klären; keine Jahres-/Jubiläumsangabe. |
| FOD-0007 | ohne Bild | Bekannter Cheeseburger ohne zusätzlichen Nutzen für die Kalorienschätzung. |
| GEO-0012 | ohne Bild | Portalansicht verbessert die Längenschätzung nicht; Straßentunnel ist im Text bereits abgegrenzt. |
| GEO-0013 | ohne Bild | Bekannter Afrika-Umriss liefert für die Staatenanzahl keinen ausreichenden Zusatznutzen. |
| GEO-0014 | ohne Bild | Bekannter Südamerika-Umriss liefert für die Staatenanzahl keinen ausreichenden Zusatznutzen. |
| HIS-0006 | ohne Bild | Fahrzeugbild hilft nicht bei der abgefragten Strecke; Modell ist nicht die gesuchte Größe. |
| SCI-0005 | ohne Bild | Haiporträt liefert keinen Nutzen für die Altersschätzung. |
| SCI-0008 | ohne Bild | Bisheriges geschlossenes Giraffenmaul zeigt die gesuchte Zunge nicht; ein bloßes Porträt genügt nicht. |
| SCI-0009 | ohne Bild | Gepardenporträt liefert keine zusätzliche Schätzgrundlage für die Geschwindigkeit. |
| SCI-0010 | ohne Bild | Einzelner Bambustrieb liefert keine Wachstumsvorstellung pro Tag. |
| SCI-0012 | ohne Bild | Stehendes Känguru hilft nicht bei der Sprungweite. |
| SPO-0010 | ohne Bild | Isoliertes Zielzentrum liefert gegenüber dem Fragetext keinen notwendigen zusätzlichen Bezug für die Montagehöhe. |
| TEC-0005 | ohne Bild | Flugzeugbild zeigt keine hilfreiche Information zur Dauer des ersten Flugs. |
| CUR-0017 | ohne Bild | Bildproportionen mit H2-Breite würden die Höhe zu genau berechenbar machen. |
| CUR-0018 | ohne Bild | Bekannte Tischplattenbreite und Bildproportionen könnten die Höhe zu genau verraten. |
| ECO-0007 | ohne Bild | Ausdrückliche Nutzerablehnung: bekannte Münze ohne Mehrwert. |
| ECO-0014 | ohne Bild | Lottoschein erklärt den Preis nicht; Gebühren-/Einsatzangaben könnten Lösung verraten. |
| ENT-0006 | ohne Bild | Beliebige Orgel erklärt die Aufführungsdauer nicht; Projektzeitpläne wären verräterisch. |
| ENT-0011 | ohne Bild | Filmbild bringt keine Laufzeitorientierung, bekannte Version steht schon im Text. |
| FOD-0009 | ohne Bild | Bekanntes Cola-Produkt; Original Taste steht bereits eindeutig im Text, Bild kein zusätzlicher Schätznutzen. |
| GEO-0005 | ohne Bild | Isolierter bekannter Landesumriss hilft ohne Vergleich nicht bei der Fläche. |
| GEO-0006 | ohne Bild | Isolierter bekannter Kontinentumriss hilft ohne Vergleich nicht bei der Fläche. |
| GEO-0007 | ohne Bild | Turmporträt liefert keine Orientierung zur Aufzugfahrzeit. |
| GEO-0009 | ohne Bild | Fassade liefert keine Information zur Treppenstufenzahl; Treppenbild könnte wiederum abzählbar werden. |
| GEO-0010 | ohne Bild | Gipfelmotiv ohne Höhenbezug liefert keinen Nutzen für Meereshöhe; zusätzliche Modelltreueunsicherheit. |
| GEO-0011 | ohne Bild | Ausdrückliche Nutzerablehnung: Seeumriss hilft nicht bei Tiefe. |
| HIS-0005 | ohne Bild | Ausdrückliche Nutzerablehnung: Fassade hilft nicht bei Bauzeit. |
| HIS-0011 | ohne Bild | Ausdrückliche Nutzerablehnung: einzelnes Flugzeugbild hilft nicht bei Betriebszeitspanne. Keine erfundenen ersten/letzten Modelle. |
| SCI-0006 | ohne Bild | Ausdrückliche Nutzerablehnung: Bienenporträt hilft nicht bei Frequenz. |
| SCI-0007 | ohne Bild | Ausdrückliche Nutzerablehnung: Elefantenporträt hilft nicht bei Tragzeit. |
| SCI-0011 | ohne Bild | Geschlossenes Katzenmaul hilft nicht bei Zahnzahl; offenes Gebiss könnte Antwort abzählbar machen. |
| SCI-0013 | ohne Bild | Katzenporträt hilft nicht bei Tragzeit. |
| SCI-0015 | ohne Bild | Giraffenkopf ohne Größenbezug hilft nicht bei Gesamthöhe. |
| SCI-0017 | ohne Bild | Brütendes Huhn zeigt den vertrauten Vorgang, nicht dessen Dauer. |
| SPO-0005 | ohne Bild | Rennradbild hilft nicht bei der Tour-Streckenlänge; keine bloße Zeitdekoration. |
| SPO-0008 | ohne Bild | Ringnahaufnahme ohne Bezug liefert für die bekannte Ringhöhe keinen ausreichenden Zusatznutzen. |
| SPO-0014 | ohne Bild | Ein Trikotbild hilft nicht beim Durchschnittspreis mehrerer Vereine. |
| SPO-0016 | ohne Bild | Bahnansicht mit bekannten Proportionen kann Länge zu genau ausmessbar machen. |
| SPO-0017 | ohne Bild | Bekannter Ball ohne Vergleich liefert keinen Nutzen für dessen Gewicht. |

Referenzen zur Vergleichskonzeption: [San Diego Zoo – Strauß](https://animals.sandiegozoo.org/animals/ostrich), [Zoo – Eier](https://sandiegozoowildlifealliance.org/story-hub/zoonooz/avian-eggs), [ITF 2026](https://www.itftennis.com/media/7221/2026-rules-of-tennis-english.pdf), [USBC Equipment Specs](https://bowl.com/getmedia/08ef148d-c0e4-4e00-9e0d-855ba4729ad5/equipment-specs-manual.pdf). Karten: Natural Earth, Public Domain.

## Veröffentlichung v0.2.5 beauftragt · 28.11.2026

Testseite https://crosspoke-test.do-peter.chatgpt.site ; aktuelle Bilder https://crosspoke-test.do-peter.chatgpt.site/bilder-aktuell/ . Letzter Sites-Status pending/publishing, neuer Live-Erfolg noch nicht bestätigt. Deployment appgprj_6b088e014a708191901daa5359dc984d~appgdep_dfc195558bdc8191b4e757a610192daf. Sites-Quelle d6ff1a2ea6d8a681214a0513129fbb40e8943ac0; GitHub-Inhalt 8bc142a044879bc00f12b8f588830300bd55b040. 186 unveränderte Fragen, 20 Bilder: acht beibehalten, zwölf entfernt, zwölf ergänzt. 58 Notion-Bildmetadaten verifiziert. Bei Statusnachfrage dieses Deployment prüfen, nicht neu veröffentlichen. Render unverändert. Nachweis: docs/redaktion/2026-11-28-bildauswahl-veroeffentlichung.json.

## Live-Bestätigung 28.11.2026

Sites succeeded/ready; v0.2.5/186 Fragen/20 Bilder und Eiervergleich im Live-Browser bestätigt. Technischer Probelauf separat in docs/PRUEFBERICHT-PROBELAUF-2026-11-28.md.
