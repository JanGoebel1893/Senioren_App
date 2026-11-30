# Opas Aktivwoche

Web-App mit täglichen Aktivitätsvorschlägen, Punkten und Statistik für Basdorf/Edersee.
Läuft über GitHub Pages: https://jangoebel1893.github.io/Senioren_App/
Auf dem iPhone über Safari → Teilen → „Zum Home-Bildschirm“ installieren.

- `index.html` – die App (Daten im Speicher des Geräts)
- `shared.js` – Aktivitäten, Punkte, Ausflugsziele und Vorschlags-Logik (auch vom Push-Server genutzt)
- `sw.js`, `manifest.webmanifest`, `icons/` – Offline-Betrieb, Push-Empfang, Home-Bildschirm-Symbol
- `push/` – Cloudflare Worker, der um 9 und 18 Uhr Push-Mitteilungen sendet

Nach Änderungen an der App in `sw.js` die Versionsnummer in `CACHE` erhöhen.

## Push-Server
Der private VAPID-Schlüssel liegt nur als Worker-Secret `VAPID_PRIVATE_JWK` bei Cloudflare, nie im Repository.
Der öffentliche Schlüssel steht in `push/wrangler.toml` und `index.html` (`VAPID_PUBLIC`).
