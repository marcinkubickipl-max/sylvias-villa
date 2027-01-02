(function () {
  'use strict';
  const labels = { el: 'Απόρρητο', en: 'Privacy', fr: 'Confidentialité', de: 'Datenschutz', no: 'Personvern', pl: 'Prywatność' };
  const notices = {
    el: 'Το αίτημα δεν αποτελεί κράτηση ούτε συνεπάγεται πληρωμή.',
    en: 'Sending an inquiry does not reserve the villa or create a payment obligation.',
    fr: 'L’envoi de la demande ne réserve pas la villa et ne vous engage à aucun paiement.',
    de: 'Mit der Anfrage wird die Villa nicht reserviert. Es entsteht keine Zahlungspflicht.',
    no: 'En forespørsel reserverer ikke villaen og medfører ingen betalingsplikt.',
    pl: 'Wysłanie zapytania nie rezerwuje willi i nie zobowiązuje do zapłaty.'
  };
  const keys = ['title', 'inquiryTitle', 'inquiry', 'booking', 'servicesTitle', 'services', 'analytics', 'rightsTitle', 'rights', 'authority'];
  const translations = {
    el: ['Απόρρητο και αιτήματα διαμονής', 'Όταν στέλνετε αίτημα',
      'Ζητάμε το όνομά σας, το email, τη βίλα, τις ημερομηνίες και τον αριθμό επισκεπτών για να απαντήσουμε σχετικά με διαθεσιμότητα και τιμές. Το μήνυμα είναι προαιρετικό. Μην συμπεριλάβετε στοιχεία πληρωμής, αριθμούς ταυτότητας ή ευαίσθητα δεδομένα.',
      'Το αίτημα δεν αποτελεί κράτηση ούτε συνεπάγεται πληρωμή. Ο οικοδεσπότης θα απαντήσει με email.', 'Υπηρεσίες του ιστοτόπου',
      'Το αίτημα αποθηκεύεται σε ιδιωτική βάση Cloudflare στην Ευρωπαϊκή Ένωση και στέλνεται στον οικοδεσπότη με email μέσω υπηρεσιών Google. Αν επιλέξετε σύνδεσμο WhatsApp, η συνομιλία γίνεται στο WhatsApp.',
      'Ο ιστότοπος αποθηκεύει την επιλογή γλώσσας στον περιηγητή σας και χρησιμοποιεί το Cloudflare Web Analytics για στατιστικά και απόδοση. Η Cloudflare αναφέρει ότι η υπηρεσία δεν χρησιμοποιεί cookies παρακολούθησης. Οι γραμματοσειρές φορτώνονται από το Google Fonts.',
      'Ερωτήσεις για τα δεδομένα σας', 'Στη διεύθυνση παρακάτω μπορείτε να ζητήσετε πρόσβαση, διόρθωση ή διαγραφή δεδομένων ή να κάνετε άλλη ερώτηση για το απόρρητο.', 'Αρχή Προστασίας Δεδομένων Προσωπικού Χαρακτήρα'],
    fr: ['Confidentialité et demandes de séjour', 'Lorsque vous envoyez une demande',
      'Nous demandons votre nom, votre e-mail, la villa, les dates et le nombre de voyageurs pour vous répondre sur les disponibilités et les tarifs. Le message est facultatif. Évitez les données sensibles, les numéros de pièce d’identité et les informations de paiement.',
      'L’envoi de la demande ne réserve pas la villa et ne vous engage à aucun paiement. Votre hôte vous répondra par e-mail.', 'Services utilisés par le site',
      'La demande est enregistrée dans une base Cloudflare privée située dans l’Union européenne et envoyée à l’hôte par e-mail via des services Google. Si vous choisissez un lien WhatsApp, la conversation se déroule sur WhatsApp.',
      'Le site mémorise votre langue dans votre navigateur et mesure les visites et les performances via Cloudflare Web Analytics. Cloudflare indique que ce service ne dépose pas de cookies de suivi. Les polices sont chargées depuis Google Fonts.',
      'Questions sur vos données', 'Écrivez à l’adresse ci-dessous pour demander l’accès à vos données, leur rectification ou leur effacement, ou pour toute autre question sur la confidentialité.', 'Autorité grecque de protection des données'],
    de: ['Datenschutz und Buchungsanfragen', 'Wenn Sie eine Anfrage senden',
      'Wir fragen nach Name, E-Mail, Villa, Reisedaten und Gästezahl, um Ihnen zu Verfügbarkeit und Preisen zu antworten. Eine Nachricht ist freiwillig. Geben Sie keine Zahlungsdaten, Ausweisnummern oder sensiblen Daten an.',
      'Mit der Anfrage wird die Villa nicht reserviert. Es entsteht keine Zahlungspflicht. Der Gastgeber antwortet per E-Mail.', 'Dienste auf dieser Website',
      'Die Anfrage wird in einer privaten Cloudflare-Datenbank in der EU gespeichert und über Google-Dienste per E-Mail an den Gastgeber gesendet. Wenn Sie einen WhatsApp-Link wählen, findet das Gespräch auf WhatsApp statt.',
      'Die Website speichert Ihre Sprachwahl im Browser und nutzt Cloudflare Web Analytics für Besuchs- und Leistungsstatistiken. Laut Cloudflare nutzt der Dienst keine Tracking-Cookies. Schriftarten werden über Google Fonts geladen.',
      'Fragen zu Ihren Daten', 'Über die unten stehende Adresse können Sie Auskunft, Berichtigung oder Löschung Ihrer Daten anfragen oder eine andere Datenschutzfrage stellen.', 'Griechische Datenschutzbehörde'],
    no: ['Personvern og forespørsler om opphold', 'Når du sender en forespørsel',
      'Vi ber om navn, e-post, ønsket villa, datoer og antall gjester for å svare om tilgjengelighet og priser. Meldingen er valgfri. Unngå betalingsopplysninger, ID-numre og sensitive opplysninger.',
      'En forespørsel reserverer ikke villaen og medfører ingen betalingsplikt. Verten svarer på e-post.', 'Tjenester nettstedet bruker',
      'Forespørselen lagres i en privat Cloudflare-database i EU og sendes til verten på e-post via Google-tjenester. Velger du en WhatsApp-lenke, foregår samtalen på WhatsApp.',
      'Nettstedet lagrer språkvalget ditt i nettleseren og bruker Cloudflare Web Analytics til besøks- og ytelsesstatistikk. Cloudflare oppgir at tjenesten ikke bruker sporingscookies. Skrifttyper lastes fra Google Fonts.',
      'Spørsmål om opplysningene dine', 'Bruk adressen nedenfor for å be om innsyn, retting eller sletting eller for å stille andre personvernspørsmål.', 'Det greske datatilsynet'],
    pl: ['Prywatność i zapytania o pobyt', 'Gdy wysyłasz zapytanie',
      'Prosimy o imię, e-mail, nazwę willi, daty i liczbę gości, żeby odpowiedzieć o dostępności i cenie. Wiadomość jest opcjonalna. Nie wpisuj danych płatniczych, numerów dokumentów ani informacji wrażliwych.',
      'Wysłanie zapytania nie rezerwuje willi i nie zobowiązuje do zapłaty. Gospodarz odpowie e-mailem.', 'Usługi używane na stronie',
      'Zapytanie zapisuje się w prywatnej bazie Cloudflare na terenie Unii Europejskiej i trafia do gospodarza e-mailem przez usługi Google. Gdy wybierzesz link WhatsApp, rozmowa odbywa się w tej usłudze.',
      'Strona zapamiętuje wybrany język w przeglądarce i korzysta z Cloudflare Web Analytics do statystyk odwiedzin i wydajności. Cloudflare podaje, że ta usługa nie używa śledzących plików cookie. Czcionki wczytują się z Google Fonts.',
      'Pytania o dane', 'Napisz na adres poniżej, jeśli chcesz uzyskać dostęp do danych, poprawić je, poprosić o usunięcie lub zadać inne pytanie o prywatność.', 'Grecki urząd ochrony danych osobowych']
  };

  function updateLinks() {
    const lang = document.documentElement.lang;
    document.querySelectorAll('[data-privacy-link]').forEach(link => {
      link.href = '/privacy?lang=' + (labels[lang] ? lang : 'en');
      link.textContent = labels[lang] || labels.en;
    });
    document.querySelectorAll('[data-inquiry-notice]').forEach(node => {
      node.textContent = notices[lang] || notices.en;
    });
  }

  const page = document.querySelector('[data-privacy-copy]');
  if (page) {
    const lang = new URLSearchParams(location.search).get('lang');
    if (translations[lang]) {
      document.documentElement.lang = lang;
      document.querySelectorAll('[data-privacy-copy]').forEach(node => {
        node.textContent = translations[lang][keys.indexOf(node.dataset.privacyCopy)];
      });
      document.title = translations[lang][0] + ' · Imerovigli Villas';
    }
    if (labels[lang]) document.getElementById('privacy-home').href = lang === 'pl' ? '/pl' : '/?lang=' + lang;
  }
  updateLinks();
  new MutationObserver(updateLinks).observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['lang']
  });
}());
