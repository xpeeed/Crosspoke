Here is the result of "fetch" for the Page with URL https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11 as of 2026-12-01T14:25:43.180Z:
<page url="https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11" icon="🎲">
<ancestor-path>
<parent-data-source url="collection://429f73ae-951f-8197-96c6-000b602c269d" name="Crosspoke – Vision Board"/>
<ancestor-2-database url="https://app.notion.com/p/429f73ae951f81ae985cf4ebeb467d54" title="Crosspoke – Vision Board"/>
<ancestor-3-page url="https://app.notion.com/p/424f73ae951f8142944ff6f38e741eb7" title="Crosspoke"/>
<ancestor-4-page url="https://app.notion.com/p/3e5f73ae951f808b91dcdfa9d3932ac0" title="Gamifications"/>
<ancestor-5-page url="https://app.notion.com/p/fb4d8127bc5f4155a3312e2046a26377" title="Work "/>
</ancestor-path>
<properties>
{"Bereich":"Online","Freigabe":"Nur Konzept","Horizont":"Mid-Term","Name":"Gameplay 001","Quelle":"https://app.notion.com/p/429f73ae951f81c49bb4f5ad8763a147","Status":"Zu besprechen","url":"https://app.notion.com/p/429f73ae951f814e898dc202ddf13b11"}
</properties>
<iconMetadata>{"type":"emoji","emoji":"🎲"}</iconMetadata>
<content>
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

<mention url="https://app.notion.com/p/429f73ae951f81c49bb4f5ad8763a147">Online-Modus – Hypothetisches Gesamtkonzept</mention><br /><mention url="https://app.notion.com/p/429f73ae951f8115a8f2ddd3572ca8bc">Online mit Freunden – vollständiger digitaler Modus</mention><br /><mention url="https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974">Interface 002</mention>
</content>
</page>

<parent-data-source-schema url="collection://429f73ae-951f-8197-96c6-000b602c269d">
The SQLite table definition for this page's parent data source. Use these column names and option values to set this page's properties, create sibling pages, or query the data source.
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
