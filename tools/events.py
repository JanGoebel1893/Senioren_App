#!/usr/bin/env python3
"""Sammelt Veranstaltungen aus der Region und schreibt events.json für die App.

Quellen (alle öffentlich):
  - Gemeinde Vöhl: offizieller iCal-Export des Veranstaltungskalenders
  - Korbach: Veranstaltungsliste auf korbach.de
  - Bad Wildungen: Veranstaltungsliste auf bad-wildungen.de
Läuft jede Nacht über GitHub Actions (.github/workflows/events.yml). Nur Python-Standardbibliothek.
"""
import datetime as dt, html, json, re, sys, time, urllib.request
from zoneinfo import ZoneInfo

TZ = ZoneInfo('Europe/Berlin')
UA = {'User-Agent': 'Mozilla/5.0 (compatible; Mittendrin-Kalender/1.0)'}
DAYS_AHEAD = 60

# Für Opa uninteressant: Gremien, Kinder- und Jugendangebote, Dienstleistungen
SKIP = re.compile(r'Ausschuss|Sitzung|Stadtverordnet|Gemeindevertret|Ortsbeirat|Magistrat|Parlament|Fraktion|Jugend|Kinder|Krabbel|Baby|Kita|'
                  r'Schüler|Sprechstunde|Bürgerhilfe|Beratung|Müll|Sperrmüll|Wertstoff|Impf|Offener Betrieb|Ferienspiele|Abfuhr|Wahl|'
                  r'ab \d+ Jahren|\bAG\b|Nightsoccer|Basketball|Fußballtraining|Edeka|Truck|Graffiti|Kreativ Angebot', re.I)
ICONS = [(r'Weihnacht|Advent|Nikolaus|Krippe|Christkind|Silvester', 'tree'), (r'Konzert|Chor|Musik|Orchester|Singen|Lieder', 'mic'),
         (r'Ausstellung|Museum|Galerie', 'landmark'), (r'Markt|Basar|Flohmarkt', 'star'), (r'Wander|Führung|Spaziergang|Rundgang', 'footprints'),
         (r'Vortrag|Lesung|Seminar|Kurs', 'book'), (r'Senior|Kaffee|Café|Frühstück|Stammtisch|Nachmittag', 'coffee'),
         (r'Kirche|Gottesdienst|Andacht', 'church'), (r'Fest|Feier|Kirmes|Party|Tanz|Ball', 'users'), (r'Theater|Kino|Film|Kabarett', 'tv')]

def get(url, enc=None, timeout=30):
    for attempt in range(3):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers=UA), timeout=timeout) as r:
                raw = r.read()
                return raw.decode(enc or r.headers.get_content_charset() or 'utf-8', errors='replace')
        except Exception as e:
            print('  Fehler', url, e, file=sys.stderr); time.sleep(3)
    return ''

clean = lambda s: re.sub(r'\s+', ' ', html.unescape(s or '')).strip()
icon = lambda t: next((i for p, i in ICONS if re.search(p, t, re.I)), 'cal')

def voehl():
    raw = get('https://www.voehl.de/index.php/veranstaltungskalender?format=raw&layout=ics', timeout=90)
    raw = re.sub(r'\r?\n[ \t]', '', raw)  # gefaltete Zeilen zusammenfügen
    out = []
    for ev in raw.split('BEGIN:VEVENT')[1:]:
        f = {}
        for line in ev.splitlines():
            m = re.match(r'([A-Z-]+)((?:;[^:]*)?):(.*)', line)
            if m: f.setdefault(m.group(1), (m.group(2), m.group(3)))
        if 'DTSTART' not in f or 'SUMMARY' not in f: continue
        par, val = f['DTSTART']
        if 'VALUE=DATE' in par or len(val) == 8:
            day, tm = dt.datetime.strptime(val[:8], '%Y%m%d').date(), ''
        else:
            d = dt.datetime.strptime(val[:15], '%Y%m%dT%H%M%S')
            # Der Vöhler Export markiert Ortszeit fälschlich als UTC ("Z"); die Website zeigt dieselbe Uhrzeit ohne Umrechnung
            day, tm = d.date(), d.strftime('%H:%M')
        unesc = lambda s: s.replace('\\,', ',').replace('\\;', ';').replace('\\n', ' ')
        loc = unesc(f.get('LOCATION', ('', ''))[1])
        place = loc.split(',')[0].strip()
        town = 'Basdorf' if 'Basdorf' in loc else (re.search(r'Vöhl\s*-\s*(\w+)|Vöhl-(\w+)', loc) and next(g for g in re.search(r'Vöhl\s*-\s*(\w+)|Vöhl-(\w+)', loc).groups() if g)) or 'Vöhl'
        out.append({'t': clean(unesc(f['SUMMARY'][1])), 'date': day.isoformat(), 'time': tm, 'place': place, 'town': town,
                    'km': 0 if town == 'Basdorf' else 7, 'url': clean(f.get('URL', ('', 'https://www.voehl.de/index.php/veranstaltungskalender'))[1]), 'src': 'Gemeinde Vöhl'})
    return out

def korbach():
    out, base = [], 'https://www.korbach.de/Tourismus/Erlebnisse/Veranstaltungen/index.php?NavID=3889.65&sfvort=1&sfreg=1&sfort=1&kuo=1&ModID=11&ofs_3='
    for ofs in range(0, 500, 25):
        s = get(base + str(ofs), 'latin-1')
        items = re.findall(r'<li>\s*<a href="(/Tourismus/Erlebnisse/Veranstaltungen/[^"]+)"[^>]*>(.*?)</a>\s*</li>', s, re.S)
        if not items: break
        for href, body in items:
            t = re.search(r'class="list-title">(.*?)</h3>', body, re.S)
            d = re.search(r'<time datetime="(\d{4}-\d\d-\d\d) (\d\d:\d\d)', body)
            if not t or not d: continue
            tm = re.search(r'Uhrzeit: </span>(\d\d:\d\d)', body)
            out.append({'t': clean(t.group(1)), 'date': d.group(1), 'time': tm.group(1) if tm else '', 'place': '', 'town': 'Korbach', 'km': 16,
                        'url': 'https://www.korbach.de' + html.unescape(href), 'src': 'Stadt Korbach'})
        time.sleep(1)
    return out

def badwildungen():
    out = []
    for page in range(1, 6):
        s = get('https://www.bad-wildungen.de/events/' + (f'page/{page}/' if page > 1 else ''))
        arts = re.findall(r'<article\s+aria-label="Teaser-Veranstaltung – (.*?)"(.*?)</article>', s, re.S)
        if not arts: break
        for title, body in arts:
            link = re.search(r'href="(https://www\.bad-wildungen\.de/events/[^"/]+/(\d{9,11}))/?"', body)
            if not link: continue
            start = dt.datetime.fromtimestamp(int(link.group(2)), dt.timezone.utc).astimezone(TZ)
            tm = re.search(r'aria-label="Startzeit: (\d\d:\d\d)"', body)
            loc = re.search(r'aria-label="Veranstaltungsort: ([^"]+)"', body)
            out.append({'t': clean(title).strip('"„“'), 'date': start.date().isoformat(), 'time': tm.group(1) if tm else '',
                        'place': clean(loc.group(1)).replace(', Bad Wildungen', '') if loc else '', 'town': 'Bad Wildungen', 'km': 32,
                        'url': link.group(1), 'src': 'Stadt Bad Wildungen'})
        time.sleep(1)
    return out

def main(path='events.json'):
    today = dt.datetime.now(TZ).date(); until = today + dt.timedelta(days=DAYS_AHEAD)
    found, errors = [], []
    try: old = json.load(open(path, encoding='utf-8')).get('events', [])
    except Exception: old = []
    for name, src, fn in [('Vöhl', 'Gemeinde Vöhl', voehl), ('Korbach', 'Stadt Korbach', korbach), ('Bad Wildungen', 'Stadt Bad Wildungen', badwildungen)]:
        try: ev = fn()
        except Exception as e: print(f'{name}: Fehler {e}', file=sys.stderr); ev = []
        print(f'{name}: {len(ev)} Termine')
        if not ev:
            # Quelle nicht erreichbar: die zuletzt bekannten Termine dieser Quelle behalten
            errors.append(name)
            keep = [{k: v for k, v in e.items() if k != 'i'} for e in old if e.get('src') == src and (e.get('end') or e['date']) >= today.isoformat()]
            for e in keep: e['date'] = max(e['date'], today.isoformat())
            print(f'  {name}: {len(keep)} ältere Termine übernommen'); ev = keep
        found += ev
    ev = [e for e in found if e['t'] and today.isoformat() <= e['date'] <= until.isoformat() and not SKIP.search(e['t'])]
    # Mehrtägige Veranstaltungen (z. B. Ausstellungen) nur einmal zeigen, mit Enddatum
    groups = {}
    for e in sorted(ev, key=lambda e: (e['date'], e['time'])):
        k = (e['t'].lower(), e['town'])
        if k in groups: groups[k]['end'] = e['date']
        else: groups[k] = {**e, 'end': e.get('end', ''), 'i': icon(e['t'])}
    events = sorted(groups.values(), key=lambda e: (e['date'], e['time'] or '99', e['km']))[:200]
    # Wenn alle Quellen ausfallen, alte Datei behalten
    if not events:
        print('Keine Termine gefunden, events.json bleibt unverändert.'); return 1
    json.dump({'updated': dt.datetime.now(TZ).isoformat(timespec='minutes'), 'missing': errors, 'events': events},
              open(path, 'w', encoding='utf-8'), ensure_ascii=False, indent=0)
    print(f'{len(events)} Termine gespeichert.')
    return 0

if __name__ == '__main__':
    sys.exit(main(*sys.argv[1:]))
