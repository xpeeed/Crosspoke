## Testfragen-Update 001 – Umsetzung und Nutzerentscheidung

Der Nutzer hat ausdrücklich entschieden: „lass die 10 problemfälle einfach weg.. Dann kannts du zu bestehende testversion aktualisieren übergehen“. Die zehn neuen Problemfälle werden vom Spielpool ausgeschlossen; ihre Frage-Seiten und bisherigen Vorschläge bleiben als zurückgestellt erhalten. Keine Ersatzfragen übernehmen. Hinzu kommen ausschließlich die 104 source_checked/passed-Fragen aus Fragenausbau001; 186 bisherige Fragen unverändert erhalten. Ergebnis: 290 Testfragen, zwölf zurückgestellte Datensätze von 302.

### Konkreter Übernahmeplan / Prompt

Den aktuellen Notion-Bestand vollständig rücklesen und gegen den dokumentierten Redaktionsstand abgleichen. Nur die 104 geprüften Fragen mit identischen IDs, Revisionen, Wortlauten, Hinweisen, Antworten und Quellen in den technischen Datensatz aufnehmen. Bestehende 186 Fragen unverändert lassen. Qualitätsstatus source_checked und Playtest pending beibehalten, keine endgültige Releasefreigabe behaupten. Zehn Problemfälle zusätzlich zu CUR-0012/CUR-0013 technisch explizit sperren. Historische v0.8-Dateien und Original-Redaktionspaket erhalten.

Standalone-Dateneinbettung, JSON-Kopien und Online-Worker aus demselben 290er-Pool erzeugen. Einheiten und notwendige Nachkommastellen sichtbar halten; bestehende Ausgabe für die neue Drei-Nachkommastellen-Frage technisch ergänzen, ohne Schätz-/Wertungs-/Botlogik zu ändern. Keine neuen Bilder: die 20 vorhandenen erhalten. Keine Startseiten-/Tischgestaltung, Serverregeln, Konten, Telemetrie, Datenbankschema oder Speicherformate ändern. Bereits laufende Runden müssen ihren gespeicherten Frage-Snapshot behalten; neue Fragen stehen ab folgenden Ziehungen zur Verfügung.

Abnahme: 290 eindeutige IDs; 104 neue IDs und zwölf Ausschlüsse vollständig nachgewiesen; keine Änderungen an den alten 186; Notion-Feldabgleich; eindeutige Einheiten/Genauigkeit; keine Lösungs-/Hinweislecks vor der richtigen Phase; 290 Ziehungen ohne Wiederholung; Wiederherstellung; bestehende Online-/Bot-/Chip-/Tischtests und reproduzierbarer Worker-Build. Gezielte lokale Ansichten/Phasen prüfen, soweit Werkzeuge verfügbar. Tatsächliche Gruppen-/physische Geräteplaytests bleiben offen.

Nach bestandenen Prüfungen dieselbe öffentliche Crosspoke-Testversion1.0 aktualisieren, URL und vorhandene Räume/D1 erhalten. Vorherigen Sites-Stand20 als Rückkehrpunkt dokumentieren. Mac/Notion-Vision/GitHub und Sites-Ergebnis abgleichen, Commit mit [skip render]. Change Log bleibt beim Nutzer; Render nicht aktiv aktualisieren. Der Nutzerauftrag ist eine Freigabe dieser begrenzten Inhaltsübernahme einschließlich bestehender nötiger Formatanpassung, keine Freigabe neuer Gameplayfunktionen.

Status: Übernahme vorbereitet; noch nicht veröffentlicht.
