# Opas Aktivwoche

Web-App mit täglichen Aktivitätsvorschlägen, Punkten und Statistik für Basdorf/Edersee.
Läuft über GitHub Pages: https://jangoebel1893.github.io/Senioren_App/
Auf dem iPhone über Safari → Teilen → „Zum Home-Bildschirm“ installieren.

- `index.html` – die App (Daten im Speicher des Geräts)
- `shared.js` – Aktivitäten, Punkte, Ausflugsziele und Vorschlags-Logik
- `sw.js`, `manifest.webmanifest`, `icons/` – Offline-Betrieb und Home-Bildschirm-Symbol

Nach Änderungen an der App in `sw.js` die Versionsnummer in `CACHE` erhöhen.

Die Ortssuche bei den Ausflügen nutzt OpenStreetMap (Nominatim für den Ort, Overpass für Ausflugsziele im Umkreis).
Das Wetter für Basdorf kommt von Open-Meteo (kostenlos, ohne Anmeldung). Die Vorschläge richten sich nach dem Wetter beim ersten Öffnen des Tages.

## Veranstaltungen
`tools/events.py` sammelt Termine aus Vöhl (iCal-Export), Korbach und Bad Wildungen (Veranstaltungsseiten)
und schreibt `events.json`. Der GitHub-Ablauf `.github/workflows/events.yml` macht das jede Nacht.
Manuell starten: Reiter „Actions“ → „Veranstaltungen aktualisieren“ → „Run workflow“.
