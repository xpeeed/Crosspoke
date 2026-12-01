# Crosspoke Online – Gameplay 001

Eigenständige JavaScript-Online-Domain, HTTP-Raumdienst und zugweise Pokeroberfläche. Offline-Core/IndexedDB bleiben eigenständig. Kein Geld, keine Bots, kein Zugtimer.

## Dateien und Entwicklung
- engine.mjs: reine Transitionen, Raise-Rechte, Rundenschluss, Beitragsschichten/Pots, exakte Dezimaldifferenzen, private Views.
- service.mjs: D1-Raumrevisionen, atomarer CAS plus Command-Belege, gehashte Sitzkennung, Präsenz, Hostübergabe und Ablauf.
- client.html: Lobby, private Schätzungen, Einsatzregler/Zahlenfeld, Bestätigung und Polling.
- drizzle/: additive SQL-Migration und Journal. Keine Tabellenanlage im Requesthandler.
- build.mjs: reproduzierbarer Worker mit bestehender Offline-Seite, 186 Fragen und allen historischen statischen Routen. Bildbytes dedupliziert, nicht verändert.
- local-db.mjs/dev.mjs: nur lokale SQLite-QA; keine Produktionsmigration im Request. Lokale QA-Datei in /tmp, niemals im Deployment.

Prüfen: `node --test tests/online*.test.mjs` und die drei vorhandenen Skripte check-sync, check-question-update, check-restoration. Bauen: `node online/build.mjs`. Vorschau: `node online/dev.mjs` → http://127.0.0.1:8915 . Die lokale Route /qa-online-large ist ausschließlich im Devserver vorhanden.

Die erzeugte, ignorierte Ausgabe liegt in online/artifact/. Das Sites-Quellrepository enthält daraus .openai/hosting.json, dist/server/index.js und drizzle/. Primäres site/dist/index.html bleibt mit index.html bytegleich für Offline-Regressionen; es ist bei Worker-Hosting nicht allein das Deployment.

## Authentifizierung und Datenschutz
Sites-Anmeldung und Spiel-Sitzkennung sind getrennt. Sitzkennung nur im HTTPS-JSON-Inhalt gleichursprünglicher POST-Anfragen übertragen; keine Spieltokens in URL oder Authorization-Headern. Das verhindert Kollisionen mit Sites-Sign-in und Aufnahme in automatische Request-Header-Logs. Server speichert ausschließlich SHA-256-Ableitung, keine Klartextkennung. JSON-Payloads nicht loggen. Keine Bypass-Tokens erzeugt oder verwendet. Bestehende Sites-Sichtbarkeit nicht geändert; Mitspieler benötigen weiterhin den dort erlaubten Zugang.

Private Views liefern keine fremden Schätzungen vor dem Showdown und keine unveröffentlichten Online-Hinweise/Lösung. Öffentliche Offline-Datensätze bleiben vorhanden: kein Anti-Cheat-Versprechen. Spielerzugang im lokalen Browser gespeichert, kein Kontowiederherstellungsdienst für verlorene Sitzkennung.

Räume verlieren nach sieben Tagen ohne Aktion ihre Zugänglichkeit. Abgelaufene Zeilen samt persönlichen Daten/Command-Belegen/Präsenz werden in atomaren Bereinigungsbatches bei API-Zugriffen gelöscht. Ein scheduled-Handler ist vorhanden; ein unabhängiger zeitgesteuerter Auslöser wurde von Sites nicht bestätigt. Daher keine sekundengenaue physische Löschung während völlig ausbleibender Site-Nutzung behaupten. Diese Betriebsgrenze bei späteren Datenschutz-/Releaseentscheidungen beachten.

## Veröffentlichung und Rückkehr
Bestehende Site appgprj_6b088e014a708191901daa5359dc984d und Testversion 1.0 bewahren. Statischer Rückkehrstand: Sites-Quelle 8dfd8776035024653a504e0898bf1339bba21175 / Version appgprj_6b088e014a708191901daa5359dc984d~appgver_83f142e792bc8191856a1c651a6fb780. Die additive D1-Migration nach einer Rückkehr nicht löschen/umschreiben. Online-Räume würden während statischem Rückkehrstand nicht bedienbar, bleiben bis Ablauf in D1 erhalten; Offline-Spielstände bleiben durch unveränderte Origin und Datenbankkennung fortsetzbar. Spätere Online-Regelupdates müssen schema-/enginekompatibel bleiben oder laufende Räume kontrolliert auslaufen lassen. Render nicht aktualisieren; Commits [skip render].
