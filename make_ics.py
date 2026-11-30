"""Erzeugt erinnerungen.ics: jeden Tag 9:00 und 18:00 Uhr eine Erinnerung.
Aufruf: python3 make_ics.py https://<name>.github.io/Senioren_App/"""
import sys
url = sys.argv[1] if len(sys.argv) > 1 else ''
tz = """BEGIN:VTIMEZONE
TZID:Europe/Berlin
BEGIN:DAYLIGHT
TZOFFSETFROM:+0100
TZOFFSETTO:+0200
TZNAME:MESZ
DTSTART:19700329T020000
RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU
END:DAYLIGHT
BEGIN:STANDARD
TZOFFSETFROM:+0200
TZOFFSETTO:+0100
TZNAME:MEZ
DTSTART:19701025T030000
RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU
END:STANDARD
END:VTIMEZONE"""
def ev(uid, start, end, title, text):
    lines = ["BEGIN:VEVENT", f"UID:{uid}@opas-aktivwoche", "DTSTAMP:20261130T120000Z",
             f"DTSTART;TZID=Europe/Berlin:20261201T{start}", f"DTEND;TZID=Europe/Berlin:20261201T{end}",
             "RRULE:FREQ=DAILY", f"SUMMARY:{title}", f"DESCRIPTION:{text}", "TRANSP:TRANSPARENT"]
    if url: lines.append(f"URL:{url}")
    lines += ["BEGIN:VALARM", "ACTION:DISPLAY", f"DESCRIPTION:{title}", "TRIGGER:PT0M", "END:VALARM", "END:VEVENT"]
    return "\n".join(lines)
cal = "\n".join(["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Opas Aktivwoche//DE", "CALSCALE:GREGORIAN",
                 "METHOD:PUBLISH", "X-WR-CALNAME:Opas Aktivwoche", tz,
                 ev("morgen", "090000", "091500", "Aktivwoche: Vorschläge für heute",
                    "Guten Morgen! In der Aktivwoche-App stehen die Vorschläge für heute."),
                 ev("abend", "180000", "181500", "Aktivwoche: Heute schon aktiv gewesen?",
                    "Bitte in der Aktivwoche-App abhaken\\, was Sie heute gemacht haben."),
                 "END:VCALENDAR"])
open("erinnerungen.ics", "w", newline="").write(cal.replace("\n", "\r\n") + "\r\n")
