#!/usr/bin/env python3
"""Synchronizacja kalendarzy Airbnb <-> strona.
1. Pobiera kalendarze Airbnb (linki w sekretach GitHub AIRBNB_ICAL_SYLVIA, AIRBNB_ICAL_CHRISTINA)
   i zapisuje zajete dni do availability.js (strona pokazuje je w kalendarzu).
2. Z rezerwacje-strona.json robi kalendarz/<willa>.ics, ktory Airbnb importuje i blokuje te dni.
Same biblioteki standardowe Pythona. Bez linkow z Airbnb zostawia przykladowe dane."""
import json, os, re, sys, urllib.request
from datetime import date, datetime, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
VILLAS = {'sylvia': 'AIRBNB_ICAL_SYLVIA', 'christina': 'AIRBNB_ICAL_CHRISTINA'}


def d8(s):
    s = re.sub(r'[^0-9]', '', s)[:8]
    return date(int(s[:4]), int(s[4:6]), int(s[6:8]))


def fetch_busy(url):
    req = urllib.request.Request(url, headers={'User-Agent': 'villa-calendar-sync'})
    txt = urllib.request.urlopen(req, timeout=30).read().decode('utf-8', 'replace')
    txt = re.sub(r'\r?\n[ \t]', '', txt)  # zawiniete linie iCal
    out = []
    for ev in re.findall(r'BEGIN:VEVENT(.*?)END:VEVENT', txt, re.S):
        s = re.search(r'^DTSTART[^:]*:(\S+)', ev, re.M)
        e = re.search(r'^DTEND[^:]*:(\S+)', ev, re.M)
        if s and e:
            out.append((d8(s.group(1)), d8(e.group(1))))
    return out


def merge(ranges):
    ranges = sorted(r for r in ranges if r[1] > r[0])
    res = []
    for a, b in ranges:
        if res and a <= res[-1][1]:
            res[-1] = (res[-1][0], max(res[-1][1], b))
        else:
            res.append((a, b))
    return res


def main():
    site = json.load(open(os.path.join(ROOT, 'rezerwacje-strona.json'), encoding='utf-8'))
    today = date.today()
    stamp = datetime.now(timezone.utc).strftime('%Y%m%dT%H%M%SZ')

    # 2. kalendarz dla Airbnb: tylko rezerwacje ze strony (bez danych gosci)
    os.makedirs(os.path.join(ROOT, 'kalendarz'), exist_ok=True)
    for v in VILLAS:
        lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//villa-site//calendar//EN', 'CALSCALE:GREGORIAN']
        for i, r in enumerate(site.get(v, [])):
            a, b = date.fromisoformat(r['od']), date.fromisoformat(r['do'])
            lines += ['BEGIN:VEVENT', f'UID:strona-{v}-{a:%Y%m%d}-{b:%Y%m%d}@villa-site', f'DTSTAMP:{stamp}',
                      f'DTSTART;VALUE=DATE:{a:%Y%m%d}', f'DTEND;VALUE=DATE:{b:%Y%m%d}', 'SUMMARY:Rezerwacja ze strony', 'END:VEVENT']
        lines.append('END:VCALENDAR')
        open(os.path.join(ROOT, 'kalendarz', f'{v}.ics'), 'w', encoding='utf-8', newline='').write('\r\n'.join(lines) + '\r\n')

    # 1. zajete dni dla strony
    urls = {v: os.environ.get(k, '').strip() for v, k in VILLAS.items()}
    if not all(urls.values()):
        print('Brak linkow kalendarzy Airbnb w sekretach. availability.js bez zmian (przyklad).')
        return
    villas = {}
    for v, url in urls.items():
        try:
            busy = fetch_busy(url)
        except Exception as e:  # nie nadpisuj dobrych danych blednymi
            print(f'Blad pobierania kalendarza {v}: {e}', file=sys.stderr)
            sys.exit(1)
        busy += [(date.fromisoformat(r['od']), date.fromisoformat(r['do'])) for r in site.get(v, [])]
        villas[v] = [[a.isoformat(), b.isoformat()] for a, b in merge(busy) if b > today]
    data = {'demo': False, 'updated': today.isoformat(), 'villas': villas}
    open(os.path.join(ROOT, 'availability.js'), 'w', encoding='utf-8').write(
        '/* Zajete dni (przyjazd wlacznie, wyjazd wylacznie). Plik nadpisuje automat skrypty/kalendarz.py. */\n'
        'window.SV_AVAIL=' + json.dumps(data, ensure_ascii=False) + ';\n')
    print('Zapisano availability.js:', {v: len(r) for v, r in villas.items()})


if __name__ == '__main__':
    main()
