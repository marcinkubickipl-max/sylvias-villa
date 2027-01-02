(function () {
  'use strict';
  const host = document.getElementById('sv-booking');
  if (!host) return;

  const villas = { sylvia: 4, christina: 5 };
  const translation = {
  "el": [
    "Ζητήστε διαθεσιμότητα και τιμή",
    "Στείλτε μας τις ημερομηνίες σας. Θα σας απαντήσουμε με τη διαθεσιμότητα και την τιμή.",
    "Βίλα",
    "Άφιξη",
    "Αναχώρηση",
    "Επισκέπτες",
    "Όνομα",
    "Email",
    "Μήνυμα (προαιρετικό)",
    "Αποστολή αιτήματος",
    "Λάβαμε το αίτημά σας. Θα σας απαντήσουμε με email.",
    "Δεν μπορέσαμε να στείλουμε το αίτημα. Δοκιμάστε ξανά ή γράψτε μας με email.",
    "Η αναχώρηση πρέπει να είναι μετά την άφιξη.",
    "Τα στοιχεία σας χρησιμοποιούνται για να σας απαντήσουμε."
  ],
  "en": [
    "Ask about availability and rates",
    "Send us your dates and we’ll reply with availability and rates.",
    "Villa",
    "Check-in",
    "Check-out",
    "Guests",
    "Name",
    "Email",
    "Message (optional)",
    "Send inquiry",
    "We received your inquiry and will reply by email.",
    "We couldn’t send your inquiry. Try again or email us directly.",
    "Check-out must be after check-in.",
    "We use your details to respond to your inquiry."
  ],
  "fr": [
    "Demander les disponibilités et les tarifs",
    "Envoyez-nous vos dates. Nous vous répondrons avec les disponibilités et les tarifs.",
    "Villa",
    "Arrivée",
    "Départ",
    "Voyageurs",
    "Nom",
    "E-mail",
    "Message (facultatif)",
    "Envoyer la demande",
    "Nous avons reçu votre demande. Nous vous répondrons par e-mail.",
    "Impossible d’envoyer la demande. Réessayez ou écrivez-nous par e-mail.",
    "Le départ doit être après l’arrivée.",
    "Vos coordonnées servent à répondre à votre demande."
  ],
  "de": [
    "Verfügbarkeit und Preise anfragen",
    "Senden Sie uns Ihre Reisedaten. Wir antworten Ihnen mit Verfügbarkeit und Preisen.",
    "Villa",
    "Anreise",
    "Abreise",
    "Gäste",
    "Name",
    "E-Mail",
    "Nachricht (optional)",
    "Anfrage senden",
    "Wir haben Ihre Anfrage erhalten und antworten per E-Mail.",
    "Die Anfrage konnte nicht gesendet werden. Versuchen Sie es erneut oder schreiben Sie uns eine E-Mail.",
    "Die Abreise muss nach der Anreise liegen.",
    "Wir verwenden Ihre Angaben, um Ihre Anfrage zu beantworten."
  ],
  "no": [
    "Spør om ledige datoer og priser",
    "Send oss datoene dine. Vi svarer med tilgjengelighet og priser.",
    "Villa",
    "Innsjekking",
    "Utsjekking",
    "Gjester",
    "Navn",
    "E-post",
    "Melding (valgfritt)",
    "Send forespørsel",
    "Vi har mottatt forespørselen din og svarer på e-post.",
    "Vi kunne ikke sende forespørselen. Prøv igjen eller send oss en e-post.",
    "Utsjekking må være etter innsjekking.",
    "Vi bruker opplysningene dine til å svare på forespørselen."
  ],
  "pl": [
    "Zapytaj o termin i cenę",
    "Podaj daty pobytu. Odpiszemy z informacją o dostępności i cenie.",
    "Willa",
    "Przyjazd",
    "Wyjazd",
    "Liczba gości",
    "Imię",
    "E-mail",
    "Wiadomość (opcjonalnie)",
    "Wyślij zapytanie",
    "Otrzymaliśmy Twoje zapytanie. Odpowiemy e-mailem.",
    "Nie udało się wysłać zapytania. Spróbuj ponownie lub napisz do nas e-mailem.",
    "Data wyjazdu musi być późniejsza niż data przyjazdu.",
    "Użyjemy Twoich danych, żeby odpowiedzieć na zapytanie."
  ]
};
  const keys = ['title', 'intro', 'villa', 'arrival', 'departure', 'guests', 'name',
    'email', 'message', 'submit', 'success', 'failure', 'dateError', 'privacy'];

  host.innerHTML = `
    <div class="inquiry-card">
      <h3 data-label="title"></h3>
      <p data-label="intro"></p>
      <form class="inquiry-form">
        <label><span data-label="villa"></span><select name="villa" required>
          <option value="sylvia">Sylvia’s Villa</option><option value="christina">Christina’s Villa</option>
        </select></label>
        <label><span data-label="guests"></span><select name="guests" required></select></label>
        <label><span data-label="arrival"></span><input type="date" name="arrival" required></label>
        <label><span data-label="departure"></span><input type="date" name="departure" required></label>
        <label><span data-label="name"></span><input name="name" autocomplete="name" maxlength="100" required></label>
        <label><span data-label="email"></span><input name="email" type="email" autocomplete="email" maxlength="254" required></label>
        <label class="inquiry-wide"><span data-label="message"></span><textarea name="message" rows="4" maxlength="2000"></textarea></label>
        <input type="text" name="website" hidden autocomplete="off" tabindex="-1">
        <div class="inquiry-wide inquiry-privacy">
          <p data-inquiry-notice>Sending an inquiry does not reserve the villa or create a payment obligation.</p>
          <p><span data-label="privacy"></span> <a href="/privacy" data-privacy-link>Privacy</a></p>
        </div>
        <div class="inquiry-wide"><button type="submit" class="btn btn-primary" data-label="submit"></button>
        <p class="inquiry-status" role="status" hidden></p></div>
      </form>
    </div>`;
  const form = host.querySelector('form');
  const fields = form.elements;
  const status = host.querySelector('.inquiry-status');
  const submit = form.querySelector('button');
  let result;
  const lang = () => translation[document.documentElement.lang] ? document.documentElement.lang : 'en';
  const label = key => translation[lang()][keys.indexOf(key)];

  function updateCopy() {
    host.querySelectorAll('[data-label]').forEach(node => { node.textContent = label(node.dataset.label); });
    if (result) status.textContent = label(result);
    validateDates();
  }

  function updateGuests() {
    const guests = Number(fields.guests.value) || 2;
    const maximum = villas[fields.villa.value];
    fields.guests.replaceChildren(...Array.from({ length: maximum }, (_, i) => new Option(i + 1, i + 1)));
    fields.guests.value = Math.min(guests, maximum);
  }

  function santoriniToday() {
    return new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Athens' }).format();
  }
  function validateDates() {
    const arrival = fields.arrival.value;
    fields.arrival.min = santoriniToday();
    fields.departure.min = arrival || fields.arrival.min;
    fields.departure.setCustomValidity(arrival && fields.departure.value && fields.departure.value <= arrival
      ? label('dateError') : '');
  }

  function goToInquiry(hash, scroll) {
    const match = /^#rezerwacja-(sylvia|christina)$/.exec(hash);
    if (!match) return;
    fields.villa.value = match[1];
    updateGuests();
    if (scroll) host.scrollIntoView({ block: 'start' });
  }

  fields.villa.addEventListener('change', updateGuests);
  fields.arrival.addEventListener('change', validateDates);
  fields.departure.addEventListener('change', validateDates);
  document.addEventListener('langchange', updateCopy);
  window.addEventListener('hashchange', () => goToInquiry(location.hash, true));
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#rezerwacja-"]');
    if (link && link.hash === location.hash) goToInquiry(link.hash, true);
  });
  form.addEventListener('submit', async event => {
    event.preventDefault();
    validateDates();
    if (!form.reportValidity() || submit.disabled) return;
    const data = Object.fromEntries(new FormData(form));
    data.language = lang();
    submit.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.hidden = true;
    result = null;
    try {
      const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        redirect: 'error'
      };
      let response = await fetch('/api/inquiries', options);
      // Some networks still resolve the old static host during a DNS transition.
      if ((response.status === 404 || response.status === 405) && location.hostname !== 'sylvias-villa.pages.dev') {
        response = await fetch('https://sylvias-villa.pages.dev/api/inquiries', options);
      }
      const reply = await response.json();
      if (!response.ok || reply.ok !== true) throw new Error('inquiry_not_accepted');
      result = 'success';
      const villa = fields.villa.value;
      form.reset();
      fields.villa.value = villa;
      updateGuests();
      validateDates();
    } catch (error) {
      result = 'failure';
    } finally {
      submit.disabled = false;
      form.removeAttribute('aria-busy');
      status.textContent = label(result);
      status.hidden = false;
    }
  });

  updateGuests();
  updateCopy();
  goToInquiry(location.hash, Boolean(location.hash));
}());
