## Live-Mehrclientprüfung abgeschlossen · 01.12.2026

Nach ausdrücklicher Nutzerzustimmung normale ChatGPT-Anmeldung im zweiten Browser bestätigt. Zwei unabhängige Browser auf veröffentlichter Site: Einladung, private Schätzungen 2737/0 zur Golden Gate Bridge, Pause, Reload, gemeinsame Fortsetzung, All-in und einmaliger Hauptpot 2.000 Chips an Test Anna bis Turniersieg bestanden. Stale-Fortsetzen korrekt abgewiesen, nach Laden des aktuellen Stands angenommen. Kein Bypass-Token verwendet. Der zuvor offene zweite Live-Anmeldeschritt ist erledigt. Screenshotbelege im outputs-Ordner. Noch offen: reale Geräte-/Gruppen- und größere Last-/Kostenabnahme sowie unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist und Bereinigung bei API-Zugriffen implementiert; kein bestätigter Cron-Auslöser.

## Gameplay 001 – Online-Teststand veröffentlicht, Restabnahmen offen · 01.12.2026

Prompt Fassung 1 ausdrücklich freigegeben. Vollständige Online-Domain, D1-Raumdienst, private Schätzungen, digitale Pokeraktionen/Pots und Online-Oberfläche unter online/ implementiert. Startauswahl Offline/Online getrennt, Fortsetzen nur bei vorhandener Partie. 21 Online-Tests einschließlich 200 generierter kompletter Partien, SQLite-Integration und bestehende Offline-Prüfungen bestanden. Zwei getrennte Browser lokal bis Turniersieg; live Raum erstellen, Bereitschaft, Polling und Reload erfolgreich. Zusätzliche zweite Live-Anmeldung wartet auf ausdrückliche Zustimmung zur normalen ChatGPT-Profilweitergabe. Keine Bypass-Tokens verwendet.

Sites succeeded: https://crosspoke-test.do-peter.chatgpt.site . Quelle b2b227d3be1bf77c1326b41394eacd59cd8a873e; Deployment appgdep_6b0ee29b25dc8191b16b1bb874f2e04d. Sichtbare Version 1.0 / Zugang erhalten. D1-Migration bestätigt, Workergröße gzip ca. 6,94 MB. Reproduzierbar node online/build.mjs; Ausgabe online/artifact/. site/.openai/hosting.json jetzt d1:DB. Alle 186 Fragen und 20 Bilder erhalten. Render unverändert.

Offen: zweite Live-Anmeldung, echte Geräte-/Gruppenabnahme, breitere Last-/Kostenprüfung und unabhängig garantierter Löschzeitplan. Sieben Tage Zugangsfrist, physische Bereinigung bei API-Zugriffen; Cron-Auslöser nicht bestätigt. Vollständiger Bericht docs/PRUEFBERICHT-GAMEPLAY-001-2026-12-01.md und Betrieb/Rückkehr in online/README.md. Kein fertiger Release behaupten. Frühere Konzept-/Freigabeaussagen unten sind Historie.

## Gameplay 001 – Umsetzungsprompt Fassung 1 zur Freigabe · 01.12.2026

Nutzer hat Umsetzung angefordert. Nach Projektregel Prüfung → vollständiger konkreter Prompt → ausdrückliche Fassungfreigabe liegt jetzt der Prompt vor: docs/konzept/Gameplay-001-Umsetzungsprompt.md und Definition/Prompt in https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11 . Status Zu besprechen / Vorschlag; konkrete Fassung noch nicht freigegeben. Keine Code-/Server-/Sites-Änderung. Enthält neue Startauswahl, echte Online-Partien, digitale Setz-/Potengine, private Schätzungen, Sitzrückkehr, Prüfplan und Veröffentlichungsablauf. Konkrete Detailvorschläge: ohne Zugtimer, Moving-Button-Hausregel, sieben Tage Ablauf. Worker-/D1-Verfügbarkeit vor Infrastrukturänderung zu prüfen, keine Zusage bestehender Bindings. Keine Tests für reine Dokumentation. Aktuelle Testseite https://crosspoke-test.do-peter.chatgpt.site . Render unverändert.

# Gameplay 001

Notion: https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11?pvs=204

Status: Zu besprechen; Freigabe: Nur Konzept; Horizont Mid-Term (Orientierung, kein Termin).

<b><u>Idee</u></b>

Crosspoke soll zusätzlich zum bisherigen Offline-/Table-Modus vollständig online mit Freunden spielbar werden, ähnlich dem gemeinsamen Online-Spiel bei Stichwerk. Alle spielen auf dem eigenen Gerät im selben Raum. Das Setzen erfolgt zugweise reihum wie beim Poker: Ein Spieler führt seine Aktion aus, anschließend ist der nächste berechtigte Spieler an der Reihe. Es werden keine Stichwerk-Kartenregeln übernommen.

## Auftrag und Stand · <date start="2026-12-01" />

Beauftragt ist die Aufnahme und Konkretisierung dieser Idee im Vision Board. Keine Online-Implementierung, keine Änderung der veröffentlichten Startseite und keine Infrastruktur beauftragt. Interface 002 ist abgeschlossen; Gameplay 001 ist eine separate neue Konzeptaufgabe. Ein endgültiger Umsetzungsprompt wird erst nach Klärung und Prüfung erstellt und anschließend ausdrücklich freigegeben.

<toggle>
<b><u>Definition/Konzept</u></b>

### Startbildschirm – neue Nutzeranforderung

Die spätere gemeinsame Startseite soll folgende Einstiege anbieten:

- „Neues Offline-Spiel“ als neue Bezeichnung für das bisherige „Neues Spiel“.
- „Neues Online-Spiel starten“ als zusätzlicher Einstieg.
- „Offline-Spiel fortsetzen“ nur dann anzeigen, wenn tatsächlich eine fortsetzbare lokale Partie existiert.
- „Online-Spiel fortsetzen“ nur dann anzeigen, wenn tatsächlich eine für diesen Spieler zugängliche, fortsetzbare Online-Partie existiert.

Fortsetzen wird bei fehlender Partie vollständig ausgeblendet; keine ausgegrauten Platzhalter. Existieren beide Spielstände, können beide Fortsetzen-Aktionen erscheinen. Offline- und Online-Spielstände bleiben getrennt. Offline-Partien werden nicht in Online-Partien umgewandelt. Regeln bleiben erreichbar. Die Vorgabe ersetzt für die spätere Gameplay-001-Umsetzung die abweichenden Menüvorschläge im bisherigen Online-Entwurf; die aktuelle Testseite wird jetzt noch nicht verändert.

### Online-Spiel – Nutzeridee

Frage, Einheit, nötige Genauigkeit, sinnvolles Fragebild sowie Hinweis 1, Hinweis 2 und Lösung können sich an der Offline-Ansicht orientieren. Zusätzlich digitale Mitspieler, Chips und Pot sowie eine eindeutig erkennbare Zugreihenfolge darstellen. Die konkrete Anordnung der Spielansicht ist neu auszuarbeiten; die Idee ist keine Freigabe eines fertigen Layouts.

Unten ein Bedienbereich für die zulässigen Pokeraktionen. Gewünscht sind Checken, Passen/Folden und Setzen beziehungsweise Erhöhen. Ein Regler bestimmt den Betrag; bei Einsatz aller verbleibenden eigenen Chips wird ausdrücklich „All-in“ angezeigt. Nur der Spieler am Zug kann eine Setzaktion verbindlich ausführen. Nach angenommener Aktion geht es an den nächsten berechtigten Spieler; die Phase wechselt erst nach vollständig abgeschlossener Setzrunde.

### Fachliche Präzisierung und Gestaltungsvorschläge

- „Passen“ bedeutet Fold und damit Aufgabe dieser Hand. „Checken“ ist nur möglich, wenn nichts nachzuzahlen ist. Bei bestehendem gegnerischem Einsatz braucht es außerdem „Mitgehen“ mit sichtbarem Nachzahlbetrag. Das ist die notwendige Poker-Unterscheidung, keine Gleichsetzung von Check und Fold.
- Beim Regler klar unterscheiden, ob ein Gesamtbetrag „Erhöhen auf …“ oder zusätzliche Chips gemeint sind. Empfehlung: Gesamtbetrag und tatsächliche Nachzahlung gemeinsam anzeigen, zusätzlich direkt bedienbares Zahlenfeld oder Schrittknöpfe für präzise Eingabe. Die endgültige Beschriftung und Bedienung sind noch festzulegen.
- Regler-Maximum bezeichnet den gesamten verbleibenden eigenen Stack, nicht einen beliebig hohen Betrag. All-in kann auch nur ein kurzer Call oder eine nicht volle Erhöhung sein; daraus folgen nicht automatisch neue Raise-Rechte für alle.
- Auswahl am Regler allein setzt noch keine Chips. Eine klar beschriftete Bestätigungsaktion sendet den gewählten Einsatz. Bereits abgesendete Aktionen dürfen bei wiederholtem Tippen oder Reconnect nicht doppelt gebucht werden.
- Untere Aktionsfläche muss Frage und Hinweise lesbar lassen und auf kleinen Handys gegebenenfalls geordnetes Scrollen erlauben. Andere Spieler sehen nachvollziehbar „… ist am Zug“ und warten.
- Server prüft Zug, zulässige Aktion, Einsatzhöhe, Chipstand und Spielrevision. Fremde Schätzungen bleiben bis zum vorgesehenen Showdown privat; Lösung nicht vor ihrer Phase ausliefern.

Diese Präzisierungen sind Konzeptvorschläge für die nächste Ausarbeitung, kein bereits freigegebener technischer Umsetzungsprompt.

### Vorhandene Grundlage weiterverwenden

Das bestehende Gesamtkonzept beschreibt bereits private Räume für 2–8 Menschen, verbindliche private Schätzungen, vier Setzrunden, All-in/Side Pots, Wiederverbindung, Autoritäts-/Datenschutzgrenzen und den späteren Prüfplan. Dieses Wissen weiterverwenden statt ein zweites unabhängiges Online-Regelwerk aufbauen. Neuere ausdrückliche Nutzeranforderungen hier ersetzen widersprechende ältere Menüentwürfe.

### Nächster Schritt

Start- und Online-Spielansicht zusammenhängend konkretisieren, offene Online-Hausregeln und Technik prüfen, anschließend vollständigen Umsetzungsprompt erstellen. Erst dessen ausdrückliche Freigabe erlaubt Code, Server/Infrastruktur und Veröffentlichung.
</toggle>

<mention url="https://app.notion.com/p/429f73ae951f81c49bb4f5ad8763a147">Online-Modus – Hypothetisches Gesamtkonzept</mention>
<mention url="https://app.notion.com/p/429f73ae951f8115a8f2ddd3572ca8bc">Online mit Freunden – vollständiger digitaler Modus</mention>
<mention url="https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974">Interface 002 – abgeschlossene Startbildschirmgestaltung</mention>
