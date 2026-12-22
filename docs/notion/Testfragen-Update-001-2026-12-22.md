## Testfragen-Update 001 – veröffentlicht und geprüft

Die bestehende öffentliche [Crosspoke-Testversion1.0](https://crosspoke-test.do-peter.chatgpt.site) ist erfolgreich aktualisiert: 290 Testfragen, davon 186 unverändert und 104 neu. Keine neue Spielseite oder sichtbare Versionsnummer. Notion enthält weiterhin302 Datensätze; zwölf sind vom Spielpool ausgeschlossen, darunter die zehn vom Nutzer verworfenen Problemfälle. Keine vorgeschlagene Ersatzfassung übernommen.

Fünf Einheitenfelder von redundanten Präzisionswörtern befreit (Revision2), Genauigkeit separat in der Spielanzeige: Magnum1, Neumond1, Marathon3, Volleyballnetz2 und Tischtennisnetz2 Nachkommastellen. Fragewortlaut, Antwort und Hinweise dabei unverändert. Alle übrigen neuen Revisionen1. 20 vorhandene Bilder, keine neuen Assets.

Prüfungen bestanden: Notion-Feldabgleich302/290, alte186 unverändert,104 neue und zwölf Ausschlüsse nachgewiesen; 290 Offline-Ziehungen ohne Wiederholung und1160 geschützte Phasenansichten; zusätzlich290 Online-Ziehpositionen und1160 öffentliche Tischansichten; 21 Wiederherstellungsverträge (Memoryadapter), 61 bestehende Online-/Bot-/Chip-/Tischtests und reproduzierbarer Worker-Build. Darin bestehende400 Engine-Simulationen und90 Botturniere, keine neu erfundene zusätzliche Massensimulationspflicht. Lokaler tatsächlicher Browser: 290er-Startanzeige und H1 nach Reload/Fortsetzen erhalten. Isolierte Marathonfixture im390×844-Format durch Frage/H1/H2/Lösung/Erklärung, Ausgabe42,195 und kein horizontaler Überlauf. Keine neue physische Geräte-, Gruppen- oder Produktionsspielrunde behauptet; Playtests pending und releaseReady=false bleiben bestehen.

Sites-Version21, Quelle35f94fbb6d3a5ea2ffecf6e21c41936261ff4f1c, Deployment appgdep\_6b2ad34daedc8191840a4250646c71e1: succeeded. Geprüfter lokaler Worker bytegleich zur gesicherten Sites-Quelle. D1 und vorhandene Räume erhalten, keine Schema-/Engine-/Botänderung; gespeicherte Frage-Snapshots bleiben bestehen. Rückkehrpunkt: Sites20, Quellec8379f03b1365bda164edcc5d6a30f09f67ba149 (bestehende Online-/Botkompatibilität).

Lokaler Prüfbericht: docs/[PRUEFBERICHT-TESTFRAGEN-UPDATE-001-2026-12-22.md](http://PRUEFBERICHT-TESTFRAGEN-UPDATE-001-2026-12-22.md). Auswahlmanifest data/testfragen-update-001.json, alter186er-Bestand und Veröffentlichungsevidenz unter docs/redaktion/testfragen-update-001-2026-12-22/. Aktueller Notion-Snapshot302 unter docs/notion/rows.json. Technischer Versionsstand und Prüfnachweise werden im bestehenden [GitHub-Projekt Crosspoke](https://github.com/xpeeed/Crosspoke) gesichert; der konkrete Abschluss wird im Chat bestätigt. Notion Change Log und Render unverändert.

## Testfragen-Update 001 – Umsetzung und Nutzerentscheidung

Der Nutzer hat ausdrücklich entschieden: „lass die 10 problemfälle einfach weg.. Dann kannts du zu bestehende testversion aktualisieren übergehen“. Die zehn neuen Problemfälle werden vom Spielpool ausgeschlossen; ihre Frage-Seiten und bisherigen Vorschläge bleiben als zurückgestellt erhalten. Keine Ersatzfragen übernehmen. Hinzu kommen ausschließlich die 104 source\_checked/passed-Fragen aus Fragenausbau001; 186 bisherige Fragen unverändert erhalten. Ergebnis: 290 Testfragen, zwölf zurückgestellte Datensätze von 302.

### Konkreter Übernahmeplan / Prompt

Den aktuellen Notion-Bestand vollständig rücklesen und gegen den dokumentierten Redaktionsstand abgleichen. Nur die 104 geprüften Fragen mit identischen IDs, Revisionen, Wortlauten, Hinweisen, Antworten und Quellen in den technischen Datensatz aufnehmen. Bestehende 186 Fragen unverändert lassen. Qualitätsstatus source\_checked und Playtest pending beibehalten, keine endgültige Releasefreigabe behaupten. Zehn Problemfälle zusätzlich zu CUR-0012/CUR-0013 technisch explizit sperren. Historische v0.8-Dateien und Original-Redaktionspaket erhalten.

Standalone-Dateneinbettung, JSON-Kopien und Online-Worker aus demselben 290er-Pool erzeugen. Einheiten und notwendige Nachkommastellen sichtbar halten; bestehende Ausgabe für die neue Drei-Nachkommastellen-Frage technisch ergänzen, ohne Schätz-/Wertungs-/Botlogik zu ändern. Keine neuen Bilder: die 20 vorhandenen erhalten. Keine Startseiten-/Tischgestaltung, Serverregeln, Konten, Telemetrie, Datenbankschema oder Speicherformate ändern. Bereits laufende Runden müssen ihren gespeicherten Frage-Snapshot behalten; neue Fragen stehen ab folgenden Ziehungen zur Verfügung.

Abnahme: 290 eindeutige IDs; 104 neue IDs und zwölf Ausschlüsse vollständig nachgewiesen; keine Änderungen an den alten 186; Notion-Feldabgleich; eindeutige Einheiten/Genauigkeit; keine Lösungs-/Hinweislecks vor der richtigen Phase; 290 Ziehungen ohne Wiederholung; Wiederherstellung; bestehende Online-/Bot-/Chip-/Tischtests und reproduzierbarer Worker-Build. Gezielte lokale Ansichten/Phasen prüfen, soweit Werkzeuge verfügbar. Tatsächliche Gruppen-/physische Geräteplaytests bleiben offen.

Nach bestandenen Prüfungen dieselbe öffentliche Crosspoke-Testversion1.0 aktualisieren, URL und vorhandene Räume/D1 erhalten. Vorherigen Sites-Stand20 als Rückkehrpunkt dokumentieren. Mac/Notion-Vision/GitHub und Sites-Ergebnis abgleichen, Commit mit \[skip render\]. Change Log bleibt beim Nutzer; Render nicht aktiv aktualisieren. Der Nutzerauftrag ist eine Freigabe dieser begrenzten Inhaltsübernahme einschließlich bestehender nötiger Formatanpassung, keine Freigabe neuer Gameplayfunktionen.

Status: umgesetzt und erfolgreich auf bestehender Testversion veröffentlicht; siehe Ergebnisabschnitt oben.

## Ziel und aktueller Stand

Ziel sind 300 nach fachlicher Abnahme freigegebene Fragen, 30 je Kategorie. Am 8. Dezember 2026 wurden auf ausdrücklichen Nutzerauftrag 114 neue Fragen direkt in die bestehende Datenbank aufgenommen. Dort stehen nun 302 Datensätze: 300 Kandidaten plus zwei alte Zurückstellungen. Zehn neue Problemfälle bleiben als Entwürfe zur Entscheidung markiert. Der Nutzer hat anschließend die zehn Problemfälle vom Spiel ausgeschlossen und die Aktualisierung der bestehenden Testversion beauftragt. Der geprüfte technische Pool enthält jetzt 290 Fragen; Veröffentlichung wird im neuesten Ergebnisabschnitt dokumentiert. Endgültige Quellen-Endfreigabe und tatsächliche Gruppenplaytests bleiben offen. Qualität und zugänglicher Einstieg gehen vor bloßer Anzahl.

## Pflegehinweis

Der Nutzer hat Redaktion, Prüfung und Aufnahme der 114 neuen Fragen ausdrücklich beauftragt. Nachfolgend ausdrücklich bestätigt ist auch die Testübernahme der 104 geprüften Fragen mit Veröffentlichung auf derselben Site; die zehn Problemfälle und ihre Alternativen bleiben ausgeschlossen. Ideen, Entscheidungen und Prüfnachweise ausschließlich hier im Vision Board pflegen. Das Change Log bearbeitet der Nutzer selbst.

<mention url="https://app.notion.com/p/425f73ae951f81e3aa4bf2a6f9c8d1c1">Fragenqualität</mention>

## Fragenausbau 001 – Auftrag und Ergebnis

<b>Auftrag:</b> 114 weitere Fragen bis zum Zielbestand von 300 Kandidaten ausarbeiten, mehrfach kritisch prüfen und direkt in die bestehende Fragendatenbank aufnehmen. Kein separater Fragenbestand und keine stillschweigende Veröffentlichung.

<b>Ergebnis:</b> 114 neue eindeutige Fragen-IDs. Rückgelesen wurden alle 114 Datensätze und 2394 beauftragte Feldwerte ohne Abweichung. Insgesamt 302 unterschiedliche IDs. Je Kategorie 30 Kandidaten, bei Kurioses Wissen zusätzlich die zwei bereits früher zurückgestellten Fragen.

<b>Status:</b> 104 neue Fragen source\_checked, zehn recherchierte Problemfälle draft. Hinweisprüfung 104 passed / zehn needs\_revision. Playtest für alle 114 pending. Keine neue Frage ist approved. Vorläufig 90 leicht / 24 mittelschwer; kein künstlicher anspruchsvoller Anteil. Die DVD-Einstufung steht mit dem Vorschlag nochmals zur Diskussion.

<mention url="https://app.notion.com/p/424f73ae951f81efab83fcc7c8c0df38" type="database">Crosspoke – Fragenbestand</mention>

## Prüfnachweise und Grenzen

Fünf getrennte redaktionelle Perspektiven: Quellen/Fakten; eindeutiger Bezugsrahmen und Rundung; H1/H2 einschließlich Lösungslecks; begründbare erste Schätzung und Zugänglichkeit; Dopplungen, Bildnutzen und Paketvielfalt. Pro Frage zusätzlich Q01–Q58 dokumentiert. Das sind keine fünf unabhängigen Prüfer oder fünf unabhängigen Quellen je Frage.

Quellenzuordnung umfasst 174 unterschiedliche URLs einschließlich Hinweisreferenzen. Primär-, Behörden-, Hersteller-, Verbands- und Fachquellen bevorzugt. Beispielsweise Amazon 1994/1995 und Nutella 1964/1965 durch klar benannten Meilenstein getrennt. Badmintons kommende Zählumstellung berücksichtigt: statt der geplanten 21-Punkte-Frage eine stabile Frage zu 16 Naturfedern. Reine Ganzzahlfragen erhalten keine zusätzliche Nachkommastellenangabe; sieben Fragen benötigen ausdrücklich Dezimalgenauigkeit. Massen- und Volumenprozent sind getrennt bezeichnet.

Spieler-Antworterklärungen sind von internen Prüfanmerkungen getrennt. Der Spieler-Fragekontext bleibt leer und enthält keine Lösungen. Quellen-Endfreigabe, tatsächliches Handy-/Großbildschirmlayout, Bildrechte/-proportionen und Gruppenplaytests bleiben eigene offene Prüfungen. Kalenderanker und Zahlenbegrenzungen sind im Paket häufig; Auswahl und Wirkung vor dem endgültigen Release prüfen. Exaktes Wissen bleibt ausdrücklich erlaubt.

## Historische Vorschläge – zehn Problemfälle inzwischen ausgeschlossen

Nutzerentscheidung für alle zehn Fälle: aus dem Spielpool auslassen. Keine Alternative übernehmen; kein weiterer Entscheidungsbedarf für dieses Update. Bisherige Fragen und Vorschläge mit H1/H2/Lösung/Belegen bleiben in denselben Seiten historisch erhalten.

1. <b>GEO-0029: Behalten, Erklärung ergänzen.</b> Behördenbezug beibehalten; abweichende Messungen transparent erklären.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f8154815ecbdccb9e4418">Wie lang ist der Panamakanal laut Kanalbehörde ungefähr?</mention>
   </p>
2. <b>SCI-0029: Ersetzen.</b> Die technische Achsenfrage durch eine leichter vorstellbare Mars-Dauer ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f810a92ded20dff93ee3c">Um wie viel Grad ist die Erdachse zur Senkrechten auf die Bahnebene ungefähr geneigt?</mention>
   </p>
3. <b>TEC-0028: Formulierung und Einstufung ändern.</b> Die korrekte DVD-Frage kürzer formulieren und vorläufig als Mittelschwer einstufen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f81c49fa6c20ef1d45f49">Welche Nennkapazität hat eine einseitige einschichtige DVD-R in dezimalen Gigabyte?</mention>
   </p>
4. <b>TEC-0030: Ersetzen.</b> Die interne MP3-Namensfestlegung durch den vertrauteren App-Store-Start ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f812fb3d7ffd479cc6d0a">In welchem Jahr wurde die Dateiendung .mp3 festgelegt?</mention>
   </p>
5. <b>SPO-0025: Ersetzen.</b> Die im Wort Elfmeter steckende Antwort durch die Torraumtiefe ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f81e7831bc7b3d4fe36f3">Wie weit liegt der Elfmeterpunkt beim Fußball von der Torlinie entfernt?</mention>
   </p>
6. <b>SPO-0026: Ersetzen.</b> Snooker-Spezialwissen durch die maximale Bowlingpunktzahl ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f8189abfeea7312327e11">Wie viele Punkte zählt das klassische Maximum-Break beim Snooker ohne Free Ball?</mention>
   </p>
7. <b>HUM-0028: Ersetzen.</b> Die Lungenlappen-Zählung durch einen vertrauteren Bewegungsrichtwert ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f812296dfff400aeb00c6">Wie viele Lungenlappen besitzt ein Mensch normalerweise insgesamt?</mention>
   </p>
8. <b>HUM-0030: Ersetzen.</b> Die Augenmuskel-Fachzählung durch die empfohlene Zahnputzdauer ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f81878425e218c10ef1c6">Wie viele äußere Muskeln bewegen jeweils einen menschlichen Augapfel?</mention>
   </p>
9. <b>CUR-0027: Ersetzen.</b> Die editionsabhängige UNO-Kartenanzahl durch die Startkarten pro Spieler ersetzen.
   <p>
   <mention url="https://app.notion.com/p/43ef73ae951f81ee93f4d52c660b5812">Wie viele Karten enthält UNO Classic GDJ85 laut Mattel einschließlich Zusatzkarten?</mention>
   </p>
10. <b>CUR-0029: Behalten, H2 ändern.</b> Als seltene leichte Wissensfrage behalten, H2 weniger eng formulieren.
    <p>
    <mention url="https://app.notion.com/p/43ef73ae951f81259025dfdf3eb2ad38">Wie viele Ecken hat das normale deutsche STOP-Verkehrsschild?</mention>
    </p>

## Bildauswahl

Empfohlen: FOD-0029 Magnum neben normaler Flasche; TEC-0025 microSD neben normaler SD; CUR-0032 genau das hohe BILLY ohne Aufsatz. Optional: TEC-0019 ursprünglicher grauer Game Boy und TEC-0020 erste Switch zur Modellabgrenzung. Die übrigen 109 neuen Fragen ohne Bildempfehlung. Keine dekorativen Motive, keine Zahlen/Skalen/Kapazitätsaufdrucke, keine zählbaren Lösungen. Konkrete Bilder sind noch nicht erstellt oder freigegeben.

## Technischer Stand und Ablage

Historischer Redaktionsabschluss vor dem anschließenden Testimport: Die Testversion unter [https://crosspoke-test.do-peter.chatgpt.site](https://crosspoke-test.do-peter.chatgpt.site) enthielt damals 186 Fragen. Der neuere 290er-Testimport ist oben gesondert dokumentiert. Kein Code-, Regel-, Bot- oder Site-Update in diesem Redaktionsschritt. Mac-Paket unter Codex Crosspoke/docs/redaktion/fragenausbau-300-2026-12-08; es ersetzt nicht questions-v0.9.json und nicht den bisherigen 188er technischen Notion-Snapshot. Neue Redaktion und technischer Release sind ausdrücklich getrennt. Change Log und Render nicht bearbeitet.
