# Prüfbericht – Crosspoke Spieltisch 002
03.12.2026 · Umsetzungsprompt Fassung1 ausdrücklich mit „Freigegeben“ bestätigt.

## Ergebnis
Mobiler Sitzring3oben/2links/2rechts/eigener Platz unten; vorhandene zyklische Sitzfolge erhalten. Kompakte Spielerfelder, Einsatzgrafiken zum Inneren, Vorratsdetails auf Abruf. Eigene Schätzung und Aktionen in reservierter unterer Leiste. Erhöhen als lokales Panel mit getrenntem Ziel/Nachzahlung/Bestätigung. Breitere Leseansicht, exklusive Zusatzpanels, Rundenzählung aus vorhandenen öffentlichen Daten. Relevante Online-Texte verwenden Runde statt Hand. Desktopvorräte erhalten.

Nur Client/Präsentation und QA-Fixtures/Tests geändert. Engine, Service, Regeln, Schema, Authentifizierung, Daten und Offline unverändert. Kein neues Storagefeld, kein neues API-Kommando, keine neue Telemetrie, Audio oder Vibration.

## Automatisierte Prüfungen
- Finale Gesamtsuite: node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs:48/48 bestanden. Darin bestehende400 generierte vollständige Turniere(200Legacy/200Einheit25); keine zusätzliche Massenmatrix.
- Vier zusätzliche UI-Verträge: alle2–8 Sitzmengen/eigene Sitzpositionen und genau ein eigener Platz, Rundenzähler bei Reveal/Ergebnis/Pause/Ersatz/Revanche, exklusive lokale Panels mit Kontextwechsel, escaped eigene Schätzung und öffentliche Details.
- scripts/check-sync.cjs:188Notion/186aktiv/20Bilder konsistent.
- scripts/check-question-update.cjs:744Inhaltsprojektionen, Import/Syntax, Genauigkeit und Releaseverträge bestanden.
- scripts/check-restoration.cjs:21Memory-Verträge bestanden; keine neue physische IndexedDB-Geräteabnahme.
- Finale Buildquelle10.990.311Bytes, Gzip6.954.397Bytes,97Assetrouten; Build und git diff --check bestanden.
- Engine-/Service-Diff leer; lokaler Worker und finaler Sites-Checkout bytegleich.

## Browserprüfung – synthetische Zustände
390×844:8Spieler kurze Frage, lange Rheinfrage mitBild, Schätzphase, eigener Setzzug, Erhöhen, Leseansicht und Ergebnis mit2Pots. Normale8-Spieler-Ansicht und Schätzen: Dokumenthöhe844, eigener Bereich endet839; normale Aktionen44px hoch, relevante Labels14px. Kein horizontaler Seitenüberlauf. Top3 undje2seitlich; lange Namen auf2Zeilen begrenzt, vollständige Namen in Details. Mobiler redundanter Wartet-Text entfällt, besondere Zustände erhalten. Kleine Einsatzgrafik als komp. markiert, exakte Zahl zusätzlich.

Weitere repräsentative Fälle:390px mit3/4Spielern und eigener anderer Sitznummer,420×844 mit8;360×780 als breiterer Inhaltsfallback;320×568 mit8,844×390 mit8,390×844 bei200%-Schrift;1280×720 mit2/8. Keine horizontale Seitenüberbreite. Kleiner Viewport/Querformat/200%-Schrift darf insgesamt vertikal scrollen; Gegnerleiste intern horizontal. Keine pauschale Scrollfreiheitsbehauptung für diese Ausnahmen. Tisch/Lesemodus verschieben keine Serverplätze.

Panelprüfung: Chipknopf perEnter, Ziel500 und Nachzahlung450 bei bereits50 gesetzt; gewöhnliche neue Revision erhält Entwurf und persönlich gewählte Frage.263 in25er-Raum wird sichtbar abgelehnt. Escape/Schließen, eigene Details, statischer Reduced-Motion-Rahmen(strokeDasharray none), Pause ohne Rahmen, kurzerAll-in100 und Legacy263=200+2×25+13×1 geprüft. BestehendeContentPager-/Privacytests erhalten. Achtspieleransichten sind UI-Fixtures, keine echte achtköpfige Gruppe.

## Echte lokale Zweiclient-Partie
Raum6af4b9f04d44, Quick, TischQA A/B, zwei unabhängige Browser. Private Schätzungen77/80 zur Mona-Lisa-Höhe. D+SB gemeinsam beiA undBBbeiB; Start975/950. A wählt+200 ab Ziel100, Ziel300 mit Nachzahlung275; bestätigter Pot350/Stack700. B callt250; Pot600/beide700, Hinweis1, Rundennummer bleibt1. BReload erhält Pot/Stack/Schätzung; A schautFrage, BHint1 unabhängig. Pause und gemeinsame Fortsetzung bestanden. BMaximum/All-in700 mitBestätigung, AAll-in-Call700 mitBestätigung; automatischer Runout und einmaliger Hauptpot2.000 anA beiLösung77, B0. Runde1 bleibt amErgebnis korrekt. Stale-Ready vorStart korrekt abgewiesen, nach aktuellem Stand wiederholt. Kein Fehlverhalten still umgangen.

## Veröffentlichung und Liveprüfung
Gleiche öffentliche Testversion1.0: https://crosspoke-test.do-peter.chatgpt.site
Site appgprj_6b088e014a708191901daa5359dc984d, finale interneVersion17.
Finale Quelle6109e93aeaec2b5b35595c64a8dfc24b7dba9f7b.
Deployment appgdep_6b115a9c7abc81918729d72c7ae408eb succeeded am2026-12-03T12:03:54.765758+00:00.
Archiv SHA2567eb987269ad84c5f9946de72cb22e6559880c6644ec4173cf2e1788d7e3970d7,23.439.360Bytes,101Dateien.
Version16 war interne erste Veröffentlichung;17 verbessert den im Screenshot erkannten schmalen Umbruch. Sichtbare Version unverändert1.0. Kein neues Siteprojekt und keine neue Anmeldepflicht.
Anonymer finaler /online-Aufruf HTTP200. Vorhandener Live-Legacysitz nachReload: Runde1/Rundenergebnis, Anna2.000/Ben0 und eigene Schätzung0m erhalten; finale waiting-Klasse bestätigt. Keine neue Live-Spielpartie nötig; lokale Funktionsprüfung und vorhandene Live-Sitzrückkehr getrennt belegt.
Kompatible Rückkehrquelle vorUpdate: E1 1be308f21b17c8dc1f8ef72669fd68e4e663f8d4; weiterhin nur Regeln1+2-kompatible Stände, keine alteVersion13.
Render unverändert. NotionVision bestätigt/umgesetzt https://app.notion.com/p/42bf73ae951f81c4af08e22c121832a5 ; ChangeLog https://app.notion.com/p/42bf73ae951f818abe6ff16563329a17 .

## Grenzen
Keine physische Smartphone-, reale Bildschirmtastatur-, Gerätehaptik-, Gruppen-, Last-/Kostenabnahme. Viewports/200%-Schrift sind Browserprüfungen. Tastatur-/visualViewport-Fallback implementiert; reale OS-Bildschirmtastatur nicht mit verfügbarer Desktopumgebung geprüft. Subjektives Pokergefühl muss der Nutzer im Spiel bewerten. Bestehende offene Betriebs-/Löschzeitplanfragen bleiben eigenständig.
Browser-Vorschauprozess beendet. Temporäre Viewport-Overrides zurückgesetzt. Generierte Konzeptgrafiken nicht als Abnahme verwendet.

## Screenshotbelege
Gesprächsausgaben: Crosspoke-Spieltisch-002-Handy.jpg und -Erhoehen.jpg zeigen endgültige lokale8-Spieler-Fixtures; -Leseansicht.jpg, -Klein.jpg, -Desktop.jpg, -Ergebnis-Fixture.jpg zusätzliche Ansichten; -Mehrclient.jpg/-Ergebnis.jpg echte lokalePartie; -Live.jpg bestehender veröffentlichterSitz. Ältere Zusatzbelege vor abschließender rein visueller Umbruchkorrektur bleiben gültige Funktionsbelege; Haupt-Handy-/Erhöhen- undLivebeleg final aktualisiert.
