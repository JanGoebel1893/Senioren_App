# Opas Aktivwoche

Web-App mit täglichen Aktivitätsvorschlägen, Punkten und Statistik für Basdorf/Edersee.
Läuft über GitHub Pages und wird auf dem iPhone über Safari → Teilen → „Zum Home-Bildschirm“ installiert.

- `index.html` – die App (Daten im Browser-Speicher des Geräts)
- `erinnerungen.ics` – tägliche Kalender-Erinnerungen 9:00 und 18:00 (erzeugt mit `python3 make_ics.py <URL>`)
- `sw.js`, `manifest.webmanifest`, `icons/` – Offline-Betrieb und Home-Bildschirm-Symbol

Nach Änderungen an `index.html` in `sw.js` die Versionsnummer in `CACHE` erhöhen.
