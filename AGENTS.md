# Crosspoke
Zuerst `docs/PROJEKTANWEISUNGEN.md`, `HANDOVER.md` und `docs/ZUSAMMENFASSUNG.md` lesen. Diese Anweisungen sind projektspezifisch; Stichwerk-Site-IDs und Stichwerk-Testmatrizen nicht auf Crosspoke übertragen. Keine anderen Spiele verändern. Render nicht aktualisieren; GitHub-Commits immer mit `[skip render]`. Bestehende Crosspoke-Site-ID in `site/.openai/hosting.json` bewahren.

Aktueller technischer Stand seit 24.12.2026: Testversion1.0, questions-v0.9.json mit390 Testfragen (290 unverändert+100 neue, davon80 leicht/20 mittelschwer). Aktueller Notion-Snapshot docs/notion/rows.json enthält402 Einträge. Manifest data/testfragen-update-002.json dokumentiert390 spielbare IDs und dieselben zwölf Ausschlüsse wie Update001; keine ausgeschlossenen Ersatzfragen freigegeben. v0.8 und historische Redaktionspakete erhalten. Alle390 aktiven Fragen zusätzlich auf Vietnamesisch offline. Neue Fragen source_checked/passed, Playtests pending, releaseReady=false. Bericht docs/PRUEFBERICHT-TESTFRAGEN-UPDATE-002-2026-12-24.md. Nach Änderungen scripts/check-sync.cjs, scripts/check-question-update.cjs, scripts/check-question-pool.mjs, scripts/check-restoration.cjs und scripts/check-bilingual.cjs ausführen. Bestehende öffentliche Site mit Sites23 aktualisiert; sichtbare Version1.0 beibehalten.

Laufende Partien werden in IndexedDB (`crosspoke-standalone-v1`) atomar gespeichert und im gleichen Browserprofil wiederhergestellt. Zusätzlich `node scripts/check-restoration.cjs` ausführen; Browser-QA erzeugen mit `python3 scripts/create-restoration-browser-qa.py` (nur temporäre lokale Fixtures, nicht veröffentlichen). Details: docs/PRUEFBERICHT-WIEDERHERSTELLUNG-2026-12-01.md.

Seit v0.2.7 nach Laden immer Startauswahl Neues Spiel / Spiel fortsetzen; kein automatischer Sprung zur Partie.

Sichtbare Version dauerhaft „Crosspoke – Testversion 1.0“ und bestehender Testlink; bei normalen Updates keine neue sichtbare Versionsnummer vergeben. Interne Sicherungsstände über GitHub/Sites. docs/VERSIONIERUNG.md beachten. Online-Gesamtkonzept unter docs/konzept/Online-Gesamtkonzept.md ist nur hypothetisch; ausdrücklich keine Implementierung ohne weiteren Auftrag.

Notion seit 01.12.2026: Hauptseite ist Projektzentrale mit eingebettetem Vision Board und Change Log. Ziele/Freigaben im Vision Board pflegen, tatsächliche Änderungen inklusive Veröffentlichungsstatus im Change Log; nicht wieder unstrukturierte Verlaufsblöcke auf der Hauptseite anhäufen. IDs, Views und Archiv: docs/NOTION-PROJEKTORGANISATION.md. Bestehende Fragenbank/Unterseiten erhalten; datiertes Gesamtbestand-Archiv nicht überschreiben. Online weiter nur Konzept.

## Verbindlicher Freigabeprozess seit 01.12.2026

Vor Spielcode-, UI- und Spielablaufänderungen: Bestand/Projektanweisungen prüfen → konkreten vollständigen Umsetzungsprompt erstellen und unter Definition/Prompt der zuständigen Notion-Vision dokumentieren → ausdrückliche Nutzerfreigabe dieser Fassung abwarten → erst dann programmieren und nach bestandenen Prüfungen veröffentlichen. Idee/Analyseauftrag ist keine Promptfreigabe. Bei wesentlicher Umfangserweiterung Prompt erneut abstimmen. Beauftragte Planung/Dokumentation ist vor Freigabe zulässig. Keine Übernahme von Stichwerks Site-IDs oder pauschaler Partienmatrix. Vollständige Regel: docs/PROJEKTANWEISUNGEN.md.

Aktuell Interface 002 (Short-Term), docs/konzept/Interface-002.md und https://app.notion.com/p/429f73ae951f8183ad48ed05aa96f974 : vorliegender Prompt am 01.12.2026 ausdrücklich mit „Ja, Prompt freigeben und umsetzen“ freigegeben. Begrenzte Home-Umsetzung und anschließende Veröffentlichung beauftragt.

## Gameplay 001 seit 01.12.2026

Vollständiger Umsetzungsprompt Fassung 1 auf Nutzerantwort „leg los“ freigegeben. Online-Implementierung unter online/; zusätzlich `node --test tests/online*.test.mjs` und `node online/build.mjs` ausführen. site/.openai/hosting.json nutzt jetzt Worker/D1-Bindung DB; aktive Offline-HTML-/Daten-Synchronität weiter bewahren. online/artifact/ ist reproduzierbar und ignoriert. Vor Veröffentlichung README und aktuellen Gameplay-Prüfbericht lesen. Bestehende Sites-Anmeldung erhalten; Spiel-Sitzkennung ausschließlich im HTTPS-JSON-Inhalt, nicht in URL/Authorization/Logs. Keine SIWC-Bypass-Tokens ohne ausdrücklichen separaten Auftrag. Neue Online-Spiele /online?new=1, Fortsetzen /online. Physische Ablaufbereinigung bei API-Zugriffen; unabhängiger Cron-Auslöser nicht bestätigt. Keine automatisch sekundengenaue Datenlöschung oder Geräteabnahme behaupten.

## Aktuelle neue Gestaltung: Spieltisch 001 · 02.12.2026

Idee dokumentiert und konkreter Prompt Fassung 1 ausgearbeitet: docs/konzept/Spieltisch-001-Umsetzungsprompt.md und https://app.notion.com/p/42af73ae951f8185a529f6ec0e1ae089 . Fassung 1 am 02.12.2026 ausdrücklich mit „Freigegeben“ bestätigt; Umsetzung beauftragt. Gilt nur für Online-Spieltisch; kein Regel-/Server-/Offline-/Startseitenumbau.

Spieltisch 001 seit 02.12.2026 umgesetzt/veröffentlicht. Zusätzlich `node --test tests/table-ui.test.mjs` ausführen. Clientkomposition über online/client-source.mjs, Darstellung online/table-view.mjs und online/table.css; keine Handbearbeitung des generierten online/artifact/. Prüfbericht docs/PRUEFBERICHT-SPIELTISCH-001-2026-12-02.md. Vorherige reine Konzeptaussagen zu Gameplay sind historische Ausgangsstände.

Seit 02.12.2026 auf Nutzerwunsch öffentlicher Zugang wie Stichwerk (Sites access_mode public). ChatGPT-Anmeldung zum Spielen nicht erforderlich. Diesen Zugang bei Updates bewahren. Nachweis docs/ZUGANG.md.

## Gameplay 002 seit 02.12.2026

Fassung1 ausdrücklich freigegeben und veröffentlicht. Neue Räume chipRules2/chipUnit25, fehlende beide Merkmale Legacy1. Nie bestehende Räume/Restchips still umrechnen. Gemeinsames online/chips.mjs für Regeln, Validierung und Darstellung; zusätzlich `node --test tests/chips.test.mjs` ausführen. Vollständige Pflichtprüfung `node --test tests/online*.test.mjs tests/table-ui.test.mjs tests/chips.test.mjs`. Alte Sites-Version13 ist für bereits vorhandene25er-Räume kein kompatibler Rollback; mindestens Regeln1+2 unterstützenden Stand nutzen. Details/Rückkehr docs/PRUEFBERICHT-GAMEPLAY-002-2026-12-02.md.

Gameplay002-Ergänzung E1 seit02.12.2026 ausdrücklich freigegeben, umgesetzt und veröffentlicht. Werte25/100/200/500 und ausgewogener Vorrat aus START_MIX über balancedStock; Einsätze bleiben greedy splitChips. Kein persistiertes Inventar oder Regelwechsel. Prompt docs/konzept/Gameplay-002-Ergaenzung-E1.md, Prüfbericht docs/PRUEFBERICHT-GAMEPLAY-002-E1-2026-12-02.md.

## Spieltisch 002 seit03.12.2026
Fassung1 ausdrücklich freigegeben, umgesetzt und veröffentlicht. Mobile Ringansicht, reservierter eigener Bedienbereich, lokale exklusive Panels und Leseansicht. Code/TablePanels/roundNumber in online/table-view.mjs; keine Engine-/Serveränderung. Prompt docs/konzept/Spieltisch-002-Umsetzungsprompt.md, Bericht docs/PRUEFBERICHT-SPIELTISCH-002-2026-12-03.md. Normal390×844 ohne Seitenscroll; kleine Viewports/große Schrift mit zugänglichem Fallback. Reale OS-Bildschirmtastatur/physische Geräteabnahme offen.

## Bot Game 001 · 03.12.2026
Solo-Testmodus: Schema 2/mode solo-test/botVersion 1, ein Mensch + 1–7 Bots. Normale Räume Schema 1 erhalten. Botentscheidungen nur aus gefilterter View, Seed/Counter/Plan privat, maximal eine fällige Aktion pro authentifiziertem Poll mit CAS. Keine externe KI. Nächste Runde/Rematch nur nach Menschenschritt; ausgeschiedener Host darf beobachten/fortsetzen, nicht setzen. Rückkehr nur botkompatibel oder sicher verweigern. Bericht docs/PRUEFBERICHT-BOT-GAME-001-2026-12-03.md.

## Nutzerpräferenz seit 04.12.2026: Notion nur Vision Board
Neue Ideen, Erweiterungen, Freigaben, Umsetzung und Prüfnachweise ausschließlich im jeweiligen Vision-Board-Eintrag anlegen/bearbeiten. Das Notion Change Log pflegt der Nutzer selbst: dort keine Einträge anlegen, bearbeiten oder verschieben. Diese neuere Vorgabe ersetzt ältere Change-Log-Pflichten. Bestehende Einträge unverändert lassen. Lokale technische Übergabe und GitHub-/Sites-Abgleich bleiben erhalten.

## Bot Game 002 E1 seit04.12.2026
E1 Fassung2 freigegeben/veröffentlicht. Manueller Lesemodus entfernt, automatischer Fallback erhalten. ContentScroll im Tischmodul trennt flüchtige Scrollstände pro öffentlicher Inhaltsseite und aktueller Raum/Hand/Fragenidentität; beim Rendern alten DOM-Inhalt vor Pagerwechsel sichern. Neue Inhalte oben, Polls erhalten Lesestand. Vierzeiliges Zentrum mit dekorativem bedingtem Scrollverlauf und adaptiven proportionalen Bildern. Bericht docs/PRUEFBERICHT-BOT-GAME-002-E1-2026-12-04.md.


## Sprache 001 · 23.12.2026

Idee für zusätzliche vietnamesische Offline-Inhalte bestätigt. Vollständiger Prompt Fassung1 in docs/konzept/Sprache-001-Umsetzungsprompt.md und https://app.notion.com/p/43ff73ae951f8100b7a9f8e99a1bc51f . Fassung1 ausdrücklich freigegeben, umgesetzt und veröffentlicht (Sites22). Nur290 aktiveFragen, Deutsch bleibt sichtbar, Vietnamesisch auf Knopfdruck, gleiche Aufdecklogik, proPartie gehalten. Keine Online-/Bot-/Regelübersetzung und keine Live-Übersetzungs-API. Daten data/questions-vi.json, Helper offline/bilingual.cjs; nach Änderungen node scripts/sync-bilingual.cjs und node scripts/check-bilingual.cjs zusätzlich zu bestehenden Prüfungen. Bericht docs/PRUEFBERICHT-SPRACHE-001-2026-12-23.md. Aktuelle öffentliche Testversion1.0 unter derselben Adresse.

## Kategorien 001 · 25.12.2026

Fassung1 mit „leg los“ ausdrücklich freigegeben, umgesetzt und auf derselben öffentlichen Testversion1.0 veröffentlicht (Sites24). Offline-Setup: alle Kategorien als Standard, Dialog mit Entwurf/Übernehmen/Abbruch, mindestens eine Kategorie. Auswahl gilt für sämtliche Ziehpfade und bleibt proPartie gespeichert; keine Änderung an Online-/Bot-Ziehung oder390er-Datenbank. Neue Offline-Partien Zustandsschema2 mit Pflichtfeld game.categoryIds, kanonisch nach C.CATEGORIES; bestehende schema1-Partien ohne Filter weiter alle Kategorien. IndexedDB bleibt Version1/im selben Browsernamen. Alte Apps kennen schema2 nicht und verweigern sicher; Sites23 ist daher kein kompatibler Rollback für neue Partien. Zusätzlich node scripts/check-categories.cjs ausführen. Echte Browser-QA mit python3 scripts/create-categories-browser-qa.py, temporäre Fixtures niemals veröffentlichen. Bericht docs/PRUEFBERICHT-KATEGORIEN-001-2026-12-25.md.

## Skip 001 · 25.12.2026

Fassung1 ausdrücklich freigegeben, umgesetzt und auf derselben öffentlichen Testversion1.0 veröffentlicht (Sites25). Direkter Offline-Skip und Menü-Skip nur bei aktiver regulärer Fragenphase vor Hinweis1; beide sofort ohne Bestätigung. Gemeinsames C.canSkip schützt UI/Core. Ab Hinweis1 kein Skip, auch nicht per altem confirmedRefund-Flag. Skip behält Runde/Blinds/Kategorien, sperrt alte Frage fürPartie und deckt nichts auf. Gemeinsame450ms-Sperre für Aufdecken/Skip/Handabschluss auch bei Menüaktionen, Modal-Kontextprüfung erhalten. Kein weiterer Speicherschemawechsel; alte geladene Appversionen erst nach Reload mit neuer Regel. Zusätzlich node scripts/check-skip.cjs; temporäre Browserfixtures mit python3 scripts/create-skip-browser-qa.py, nie deployen. Bericht docs/PRUEFBERICHT-SKIP-001-2026-12-25.md.
