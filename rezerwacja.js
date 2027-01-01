/* Zapytanie o rezerwacje: kalendarz zajetosci z Airbnb + wiadomosc WhatsApp do gospodarza.
   Dane o zajetych dniach: availability.js (window.SV_AVAIL), aktualizowane automatem z GitHuba. */
(function () {
  var HOST_WA = '306909112806';
  var VILLAS = {
    sylvia: { name: 'Sylvia’s Villa', max: 4, airbnb: 'https://www.airbnb.com/rooms/45336428' },
    christina: { name: 'Christina’s Villa', max: 5, airbnb: 'https://www.airbnb.com/rooms/45480773' }
  };
  var T = {
    el: {
      title: 'Αίτημα κράτησης', villa: 'Βίλα', arrive: 'Άφιξη', leave: 'Αναχώρηση', guests: 'Επισκέπτες', name: 'Το όνομά σας',
      pick: 'Επιλέξτε άφιξη και αναχώρηση στο ημερολόγιο.', pickOut: 'Τώρα επιλέξτε την ημέρα αναχώρησης.',
      busy: 'Κρατημένο', free: 'Ελεύθερο', sel: 'Η επιλογή σας', night1: 'διανυκτέρευση', nightN: 'διανυκτερεύσεις',
      send: 'Αποστολή αιτήματος στο WhatsApp', conflict: 'Το διάστημα περιλαμβάνει κρατημένες ημέρες. Επιλέξτε άλλες ημερομηνίες.',
      note: 'Η διαθεσιμότητα έρχεται από το Airbnb και ενημερώνεται αρκετές φορές την ημέρα. Ο οικοδεσπότης επιβεβαιώνει κάθε κράτηση.',
      demo: 'Δείγμα: οι κρατημένες ημέρες δεν είναι ακόμη πραγματικές.', prev: 'Προηγούμενος μήνας', next: 'Επόμενος μήνας',
      msg: 'Γεια σας! Θα ήθελα να κάνω κράτηση στη {villa}: {ci} έως {co} ({n} {nw}), {g} επισκέπτες. Όνομα: {name}'
    },
    en: {
      title: 'Booking request', villa: 'Villa', arrive: 'Check-in', leave: 'Check-out', guests: 'Guests', name: 'Your name',
      pick: 'Choose check-in and check-out in the calendar.', pickOut: 'Now choose your check-out day.',
      busy: 'Booked', free: 'Available', sel: 'Your dates', night1: 'night', nightN: 'nights',
      send: 'Send request on WhatsApp', conflict: 'These dates include booked days. Please choose other dates.',
      note: 'Availability comes from Airbnb and is updated several times a day. The host confirms every booking.',
      demo: 'Sample: the booked days are not real yet.', prev: 'Previous month', next: 'Next month',
      msg: 'Hello! I would like to book {villa}: {ci} to {co} ({n} {nw}), {g} guests. Name: {name}'
    },
    fr: {
      title: 'Demande de réservation', villa: 'Villa', arrive: 'Arrivée', leave: 'Départ', guests: 'Voyageurs', name: 'Votre nom',
      pick: 'Choisissez l’arrivée et le départ dans le calendrier.', pickOut: 'Choisissez maintenant le jour du départ.',
      busy: 'Réservé', free: 'Disponible', sel: 'Vos dates', night1: 'nuit', nightN: 'nuits',
      send: 'Envoyer la demande sur WhatsApp', conflict: 'Ces dates comprennent des jours réservés. Choisissez d’autres dates.',
      note: 'Les disponibilités viennent d’Airbnb et sont mises à jour plusieurs fois par jour. L’hôte confirme chaque réservation.',
      demo: 'Exemple : les jours réservés ne sont pas encore réels.', prev: 'Mois précédent', next: 'Mois suivant',
      msg: 'Bonjour ! Je souhaite réserver {villa} : du {ci} au {co} ({n} {nw}), {g} voyageurs. Nom : {name}'
    },
    de: {
      title: 'Buchungsanfrage', villa: 'Villa', arrive: 'Anreise', leave: 'Abreise', guests: 'Gäste', name: 'Ihr Name',
      pick: 'Wählen Sie An- und Abreise im Kalender.', pickOut: 'Wählen Sie jetzt den Abreisetag.',
      busy: 'Belegt', free: 'Frei', sel: 'Ihre Daten', night1: 'Nacht', nightN: 'Nächte',
      send: 'Anfrage per WhatsApp senden', conflict: 'Dieser Zeitraum enthält belegte Tage. Bitte wählen Sie andere Daten.',
      note: 'Die Verfügbarkeit stammt von Airbnb und wird mehrmals täglich aktualisiert. Der Gastgeber bestätigt jede Buchung.',
      demo: 'Beispiel: Die belegten Tage sind noch nicht echt.', prev: 'Vorheriger Monat', next: 'Nächster Monat',
      msg: 'Hallo! Ich möchte {villa} buchen: {ci} bis {co} ({n} {nw}), {g} Gäste. Name: {name}'
    },
    no: {
      title: 'Bestillingsforespørsel', villa: 'Villa', arrive: 'Innsjekking', leave: 'Utsjekking', guests: 'Gjester', name: 'Navnet ditt',
      pick: 'Velg innsjekking og utsjekking i kalenderen.', pickOut: 'Velg nå dagen for utsjekking.',
      busy: 'Opptatt', free: 'Ledig', sel: 'Dine datoer', night1: 'natt', nightN: 'netter',
      send: 'Send forespørsel på WhatsApp', conflict: 'Datoene inkluderer opptatte dager. Velg andre datoer.',
      note: 'Tilgjengeligheten hentes fra Airbnb og oppdateres flere ganger om dagen. Verten bekrefter hver bestilling.',
      demo: 'Eksempel: de opptatte dagene er ikke ekte ennå.', prev: 'Forrige måned', next: 'Neste måned',
      msg: 'Hei! Jeg vil gjerne bestille {villa}: {ci} til {co} ({n} {nw}), {g} gjester. Navn: {name}'
    },
    pl: {
      title: 'Zapytanie o rezerwację', villa: 'Willa', arrive: 'Przyjazd', leave: 'Wyjazd', guests: 'Goście', name: 'Twoje imię',
      pick: 'Wybierz przyjazd i wyjazd w kalendarzu.', pickOut: 'Teraz wybierz dzień wyjazdu.',
      busy: 'Zajęte', free: 'Wolne', sel: 'Twój termin', night1: 'noc', nightN: 'noce', nightM: 'nocy',
      send: 'Wyślij zapytanie na WhatsAppie', conflict: 'W tym terminie są zajęte dni. Wybierz inne daty.',
      note: 'Dostępność pochodzi z Airbnb i odświeża się kilka razy dziennie. Gospodarz potwierdza każdą rezerwację.',
      demo: 'Przykład: zajęte dni nie są jeszcze prawdziwe.', prev: 'Poprzedni miesiąc', next: 'Następny miesiąc',
      msg: 'Dzień dobry! Chciałbym zarezerwować {villa}: od {ci} do {co} ({n} {nw}), liczba gości: {g}. Imię: {name}'
    }
  };

  var CSS = '.sv-bk{background:#fff;color:#14253A;border-radius:0;padding:clamp(18px,3vw,30px);margin-top:28px;box-shadow:0 20px 50px rgba(6,34,76,.25)}' +
    '.sv-bk h3{margin:0 0 14px;font-size:clamp(24px,3vw,32px);color:#0A3570}' +
    '.sv-bk .sv-demo{background:#FFF4D6;color:#6B4E00;font-size:13px;padding:7px 12px;margin:0 0 14px}' +
    '.sv-bk .sv-villas{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px}' +
    '.sv-bk .sv-villas button{flex:1 1 160px;border:1.5px solid #0E4A94;background:#fff;color:#0E4A94;padding:11px 14px;font:600 15px Manrope,sans-serif;cursor:pointer}' +
    '.sv-bk .sv-villas button.on{background:#0E4A94;color:#fff}' +
    '.sv-bk .sv-cal-head{display:flex;justify-content:space-between;align-items:center;margin-bottom:6px}' +
    '.sv-bk .sv-cal-head button{border:0;background:#EAF3FC;color:#0E4A94;width:40px;height:40px;font-size:20px;cursor:pointer}' +
    '.sv-bk .sv-cal-head button:disabled{opacity:.35;cursor:default}' +
    '.sv-bk .sv-months{display:grid;grid-template-columns:1fr 1fr;gap:26px}' +
    '.sv-bk .sv-month b{display:block;text-align:center;font:600 15px Manrope,sans-serif;margin-bottom:8px;text-transform:capitalize}' +
    '.sv-bk .sv-grid{display:grid;grid-template-columns:repeat(7,1fr);gap:3px}' +
    '.sv-bk .sv-grid span{font:600 11px Manrope,sans-serif;text-align:center;color:#4B5E75;padding:4px 0;text-transform:uppercase}' +
    '.sv-bk .sv-grid button{aspect-ratio:1/1;border:0;background:#EAF3FC;color:#0A3570;font:500 14px Manrope,sans-serif;cursor:pointer;padding:0;min-width:0}' +
    '.sv-bk .sv-grid button:hover:not(:disabled){outline:2px solid #1F78D1}' +
    '.sv-bk .sv-grid button.busy{background:#F1F1F1;color:#9AA5B1;text-decoration:line-through}' +
    '.sv-bk .sv-grid button.past{background:transparent;color:#C3CBD5}' +
    '.sv-bk .sv-grid button.in{background:#BFE0FF}' +
    '.sv-bk .sv-grid button.ci,.sv-bk .sv-grid button.co{background:#0E4A94;color:#fff;text-decoration:none}' +
    '.sv-bk .sv-grid button:disabled{cursor:default}' +
    '.sv-bk .sv-legend{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;margin:12px 0 0;color:#4B5E75}' +
    '.sv-bk .sv-legend i{display:inline-block;width:14px;height:14px;vertical-align:-2px;margin-right:6px}' +
    '.sv-bk .sv-row{display:grid;grid-template-columns:1fr 1fr 1fr 1.4fr;gap:10px;margin-top:18px}' +
    '.sv-bk label{display:block;font:600 12px Manrope,sans-serif;text-transform:uppercase;letter-spacing:.06em;color:#4B5E75}' +
    '.sv-bk .sv-val,.sv-bk select,.sv-bk input{display:block;width:100%;box-sizing:border-box;margin-top:5px;border:1px solid #D2E4F6;background:#FAFCFF;padding:11px 12px;font:500 15px Manrope,sans-serif;color:#14253A;min-height:46px}' +
    '.sv-bk .sv-info{margin:14px 0 0;font-size:14px;min-height:1.4em;color:#0A3570}' +
    '.sv-bk .sv-info.err{color:#B42318}' +
    '.sv-bk .sv-send{margin-top:14px;width:100%;border:0;background:#1F78D1;color:#fff;padding:15px 18px;font:700 16px Manrope,sans-serif;cursor:pointer}' +
    '.sv-bk .sv-fallback{display:flex;flex-wrap:wrap;gap:12px;align-items:center;margin-top:12px}' +
    '.sv-bk .sv-fallback a{font-weight:700;color:#0A3570}' +
    '.sv-bk .sv-fallback .sv-send{width:auto;margin:0;text-decoration:none;background:#0E4A94;color:white}' +
    '.sv-bk .sv-send:disabled{background:#AFC4DC;cursor:default}' +
    '.sv-bk .sv-note{font-size:13px;color:#4B5E75;margin:12px 0 0}' +
    '.book #sv-booking .sv-bk{max-width:920px;margin:8px auto 0}' +
    '.sv-bk select,.sv-bk input{border-radius:0;-webkit-appearance:none;appearance:none}' +
    '.sv-bk select{background:#FAFCFF url("data:image/svg+xml,%3Csvg xmlns=%27http://www.w3.org/2000/svg%27 width=%2712%27 height=%278%27%3E%3Cpath d=%27M1 1l5 5 5-5%27 fill=%27none%27 stroke=%27%230E4A94%27 stroke-width=%272%27/%3E%3C/svg%3E") no-repeat right 14px center;padding-right:36px}' +
    '@media(max-width:700px){.sv-bk .sv-months{grid-template-columns:1fr}.sv-bk .sv-month+.sv-month{display:none}.sv-bk .sv-row{grid-template-columns:1fr 1fr}}';

  var fallbackCopy = {
    "el": [
      "Δείτε τις διαθέσιμες ημερομηνίες στο Airbnb ή ρωτήστε τον οικοδεσπότη στο WhatsApp.",
      "Δείτε ημερομηνίες στο Airbnb",
      "Ρωτήστε στο WhatsApp"
    ],
    "en": [
      "Check available dates on Airbnb or ask the host on WhatsApp.",
      "Check dates on Airbnb",
      "Ask on WhatsApp"
    ],
    "fr": [
      "Consultez les dates disponibles sur Airbnb ou contactez votre hôte sur WhatsApp.",
      "Voir les dates sur Airbnb",
      "Écrire sur WhatsApp"
    ],
    "de": [
      "Prüfen Sie die verfügbaren Termine auf Airbnb oder fragen Sie den Gastgeber per WhatsApp.",
      "Termine auf Airbnb prüfen",
      "Per WhatsApp fragen"
    ],
    "no": [
      "Sjekk ledige datoer på Airbnb eller spør verten på WhatsApp.",
      "Sjekk datoer på Airbnb",
      "Spør på WhatsApp"
    ],
    "pl": [
      "Sprawdź wolne terminy na Airbnb lub zapytaj gospodarza na WhatsAppie.",
      "Sprawdź terminy na Airbnb",
      "Zapytaj na WhatsAppie"
    ]
  };

  var host = document.getElementById('sv-booking');
  if (!host) return;
  var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);

  var A = window.SV_AVAIL;
  var DAY = 864e5;
  var today = new Date(); var T0 = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
  var iso = function (t) { return new Date(t).toISOString().slice(0, 10); };
  var parse = function (s) { var p = s.split('-'); return Date.UTC(+p[0], +p[1] - 1, +p[2]); };
  var busySets = {};
  var lastSync = Date.parse(A && A.updated);
  var now = Date.now();
  // Older exports use a UTC date without a time.
  var fresh = A && A.demo === false && lastSync <= now && now - lastSync < 2 * DAY;

  Object.keys(VILLAS).forEach(function (k) {
    var ranges = fresh && A.villas && A.villas[k];
    if (!Array.isArray(ranges)) return;
    var valid = ranges.every(function (r) {
      return Array.isArray(r) && r.length === 2 && r.every(function (d) {
        return typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && Number.isFinite(parse(d)) && iso(parse(d)) === d;
      }) && parse(r[0]) < parse(r[1]) && parse(r[1]) - parse(r[0]) <= 3660 * DAY;
    });
    if (!valid) return;
    var set = {};
    ranges.forEach(function (r) {
      for (var t = Math.max(T0, parse(r[0])); t < parse(r[1]); t += DAY) set[iso(t)] = 1;
    });
    busySets[k] = set;
  });

  var S = { villa: 'sylvia', ci: null, co: null, month: Date.UTC(today.getFullYear(), today.getMonth(), 1), err: '' };
  var lang = function () { var l = document.documentElement.lang; return T[l] ? l : 'en'; };
  var t = function (k) { return T[lang()][k]; };
  var isBusy = function (d) { return !!busySets[S.villa][iso(d)]; };
  var rangeFree = function (a, b) { for (var d = a; d < b; d += DAY) if (isBusy(d)) return false; return true; };
  var nights = function () { return S.ci && S.co ? Math.round((S.co - S.ci) / DAY) : 0; };
  var nightWord = function (n) {
    var L = lang();
    if (L === 'pl') { if (n === 1) return t('night1'); var m10 = n % 10, m100 = n % 100; return (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) ? t('nightN') : t('nightM'); }
    return n === 1 ? t('night1') : t('nightN');
  };
  var fmt = function (d) { return d ? new Intl.DateTimeFormat(lang(), { day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC' }).format(new Date(d)) : '—'; };
  var addMonths = function (m, n) { var d = new Date(m); return Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1); };

  function monthHTML(m) {
    var d0 = new Date(m), y = d0.getUTCFullYear(), mo = d0.getUTCMonth();
    var title = new Intl.DateTimeFormat(lang(), { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(d0);
    var h = '<div class="sv-month"><b>' + title + '</b><div class="sv-grid">';
    var wd = new Intl.DateTimeFormat(lang(), { weekday: 'short', timeZone: 'UTC' });
    for (var i = 0; i < 7; i++) h += '<span>' + wd.format(new Date(Date.UTC(2024, 0, 1 + i))).replace('.', '') + '</span>';
    var lead = (d0.getUTCDay() + 6) % 7;
    for (i = 0; i < lead; i++) h += '<i></i>';
    var days = new Date(Date.UTC(y, mo + 1, 0)).getUTCDate();
    for (var dn = 1; dn <= days; dn++) {
      var d = Date.UTC(y, mo, dn), c = [], dis = false;
      if (d < T0) { c.push('past'); dis = true; }
      else if (isBusy(d)) {
        c.push('busy');
        var okOut = S.ci && !S.co && d > S.ci && rangeFree(S.ci, d);
        if (!okOut) dis = true;
      }
      if (S.ci === d) c.push('ci'); if (S.co === d) c.push('co');
      if (S.ci && S.co && d > S.ci && d < S.co) c.push('in');
      h += '<button type="button" data-d="' + d + '" class="' + c.join(' ') + '"' + (dis ? ' disabled' : '') + ' aria-label="' + fmt(d) + (c.indexOf('busy') > -1 ? ' · ' + t('busy') : '') + '">' + dn + '</button>';
    }
    return h + '</div></div>';
  }

  function render() {
    var v = VILLAS[S.villa], n = nights();
    var guestsSel = host.querySelector('#sv-g'), prevG = guestsSel ? +guestsSel.value : 2, prevName = host.querySelector('#sv-n') ? host.querySelector('#sv-n').value : '';
    var opts = ''; for (var g = 1; g <= v.max; g++) opts += '<option' + (g === Math.min(prevG, v.max) ? ' selected' : '') + '>' + g + '</option>';
    var info = S.err ? '<p class="sv-info err">' + S.err + '</p>' :
      '<p class="sv-info">' + (n ? t('sel') + ': ' + fmt(S.ci) + ' – ' + fmt(S.co) + ' · ' + n + ' ' + nightWord(n) : (S.ci ? t('pickOut') : t('pick'))) + '</p>';
    var heading = '<div class="sv-bk"><h3>' + t('title') + '</h3>' +
      '<div class="sv-villas" role="group" aria-label="' + t('villa') + '">' + Object.keys(VILLAS).map(function (k) { return '<button type="button" data-v="' + k + '" class="' + (k === S.villa ? 'on' : '') + '" aria-pressed="' + (k === S.villa) + '">' + VILLAS[k].name + '</button>'; }).join('') + '</div>';
    if (!busySets[S.villa]) {
      var copy = fallbackCopy[lang()];
      host.innerHTML = heading + '<p class="sv-note">' + copy[0] + '</p>' +
        '<div class="sv-fallback"><a class="sv-send" href="' + v.airbnb + '">' + copy[1] + '</a>' +
        '<a href="https://wa.me/' + HOST_WA + '">' + copy[2] + '</a></div></div>';
      return;
    }

    host.innerHTML = heading +
      '<div class="sv-cal-head"><button type="button" data-m="-1" aria-label="' + t('prev') + '"' + (S.month <= Date.UTC(today.getFullYear(), today.getMonth(), 1) ? ' disabled' : '') + '>‹</button><button type="button" data-m="1" aria-label="' + t('next') + '">›</button></div>' +
      '<div class="sv-months">' + monthHTML(S.month) + monthHTML(addMonths(S.month, 1)) + '</div>' +
      '<div class="sv-legend"><span><i style="background:#EAF3FC"></i>' + t('free') + '</span><span><i style="background:#F1F1F1"></i>' + t('busy') + '</span><span><i style="background:#0E4A94"></i>' + t('sel') + '</span></div>' +
      '<div class="sv-row"><div><label>' + t('arrive') + '</label><div class="sv-val">' + fmt(S.ci) + '</div></div><div><label>' + t('leave') + '</label><div class="sv-val">' + fmt(S.co) + '</div></div>' +
      '<div><label for="sv-g">' + t('guests') + '</label><select id="sv-g">' + opts + '</select></div><div><label for="sv-n">' + t('name') + '</label><input id="sv-n" autocomplete="name"></div></div>' +
      info + '<button type="button" class="sv-send"' + (n ? '' : ' disabled') + '>' + t('send') + '</button><p class="sv-note">' + t('note') + '</p></div>';
    host.querySelector('#sv-n').value = prevName;
  }

  host.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return;
    if (b.dataset.v) { S.villa = b.dataset.v; S.ci = S.co = null; S.err = ''; render(); return; }
    if (!busySets[S.villa]) return;
    if (b.dataset.m) { S.month = addMonths(S.month, +b.dataset.m); render(); return; }
    if (b.dataset.d) {
      var d = +b.dataset.d; S.err = '';
      if (!S.ci || S.co || d <= S.ci) { if (isBusy(d)) return; S.ci = d; S.co = null; }
      else if (rangeFree(S.ci, d)) S.co = d;
      else { S.err = t('conflict'); S.ci = isBusy(d) ? null : d; S.co = null; }
      render(); return;
    }
    if (b.classList.contains('sv-send')) {
      var n = nights(); if (!n) return;
      var msg = t('msg').replace('{villa}', VILLAS[S.villa].name).replace('{ci}', iso(S.ci)).replace('{co}', iso(S.co))
        .replace('{n}', n).replace('{nw}', nightWord(n)).replace('{g}', host.querySelector('#sv-g').value)
        .replace('{name}', host.querySelector('#sv-n').value.trim() || '—');
      window.open('https://wa.me/' + HOST_WA + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
    }
  });
  function fromHash() {
    var match = location.hash.match(/^#rezerwacja-(sylvia|christina)$/);
    if (!match) return;
    S.villa = match[1];
    S.ci = S.co = null;
    S.err = '';
    render();
    var nav = document.querySelector('.nav');
    var offset = nav ? Math.ceil(nav.getBoundingClientRect().bottom) : 0;
    host.style.scrollMarginTop = (offset + 12) + 'px';
    host.scrollIntoView({ block: 'start' });
  }
  addEventListener('hashchange', fromHash);
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[href^="#rezerwacja-"]');
    if (link && link.hash === location.hash) fromHash();
  });
  document.addEventListener('langchange', function () { S.err = ''; render(); });
  render(); fromHash();
})();
